import { ConeGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three';
import { BASE, HOUSE } from '../config';
import { mod, smoothstep } from '../utils/math';
import { cylinderBetween, sphere } from './geoUtils';

const roof = HOUSE.roof;
const roofX = 2.94;
const pitch = (roof.ridgeY - roof.eaveY) / roof.halfWidth;
const signTop = HOUSE.sign.yMax + 0.0575;
const signZ = HOUSE.sign.z - 0.005;
const perches = [
  { at: new Vector3(-0.24, signTop, signZ), side: -1, delay: 0, stay: 6.5 },
  { at: new Vector3(roofX, roof.ridgeY - pitch * roofX, roof.zMax - 0.4), side: 1, delay: 0.56, stay: 7.35 },
  { at: new Vector3(1.78, signTop, signZ), side: 1, delay: 1.18, stay: 5.8 },
  { at: new Vector3(HOUSE.bench.x + 0.06, BASE.sidewalk.topY + 0.455, HOUSE.bench.z + 0.045), side: 1, delay: 1.92, stay: 7.5 },
];

function makeSparrow(index: number) {
  const root = new Group(), body = new Group(), head = new Group(), tail = new Group();
  root.name = 'spring-sparrow-' + index;
  root.add(body);
  body.add(head, tail);
  const plumage = (color: number) => new MeshStandardMaterial({ color, roughness: 0.86 });
  const chestnut = plumage([0xa75b2f,0x875337,0xb97038,0x925233][index]);
  const dark = plumage(0x432f28), cream = plumage(0xffe5bc), black = plumage(0x18110d);
  const feet = plumage(0xb5774d);
  sphere(body, chestnut, 0.09, [0,0.14,0], [1.43,1,0.94]);
  sphere(body, cream, 0.078, [0.03,0.117,0], [1.32,0.94,1]);
  head.position.set(0.088,0.218,0);
  sphere(head, chestnut, 0.079, [0,0,0]);
  const bill = new Mesh(new ConeGeometry(0.021,0.059,8),black);
  bill.rotation.z = -Math.PI/2;
  bill.position.set(0.097,-0.006,0);
  head.add(bill);
  tail.position.set(-0.089,0.15,0);
  sphere(tail, dark, 0.041, [-0.078,0,0], [2.55,0.39,1.1]);
  const wings = [-1,1].map(s => {
    sphere(head,cream,0.041,[0.018,-0.021,s*0.051],[1.19,0.87,0.69]);
    sphere(head,dark,0.014,[-0.002,-0.02,s*0.077]);
    sphere(head,black,0.012,[0.045,0.011,s*0.063]);
    sphere(head,cream,0.0035,[0.05,0.016,s*0.071]);
    cylinderBetween(root,feet,new Vector3(0,0.073,s*0.027),new Vector3(0,0.006,s*0.027),0.005);
    cylinderBetween(root,feet,new Vector3(-0.014,0.005,s*0.027),new Vector3(0.031,0.005,s*0.027),0.005);
    const wing = new Group();
    wing.position.set(0.025,0.16,s*0.067);
    body.add(wing);
    sphere(wing,chestnut,0.07,[-0.01,0,s*0.092],[1,0.35,1.7]);
    for(let i=0;i<4;i++) {
      const feather = sphere(wing,dark,0.025,[-0.078+i*0.035,0,s*(0.176+i*0.014)],[0.96,0.46,4]);
      feather.rotation.y = s*(i-2)*0.14;
    }
    sphere(wing,cream,0.014,[0,0.017,s*0.123],[4,0.55,0.75]);
    return wing;
  });
  return { root, body, head, tail, wings };
}

export class SpringBirds {
  readonly group = new Group();
  private birds = perches.map((_,i) => makeSparrow(i));
  private start: number | undefined;

  constructor() {
    this.group.name = 'spring-sparrows';
    this.group.userData.noCameraFit = true;
    for(const bird of this.birds) this.group.add(bird.root);
  }

  update(time: number, spring: number): void {
    if (spring < 0.01) this.start = undefined;
    if (this.start === undefined && spring > 0.45) this.start = time;
    const elapsed = time - (this.start ?? time);
    this.birds.forEach(({root,body,head,tail,wings},i) => {
      const { at, side, delay, stay } = perches[i];
      const t = mod(elapsed - delay, 22);
      const landing = 2.3, launch = landing + stay;
      root.visible = this.start !== undefined && t < launch + 2;
      if (!root.visible) return;
      const inbound = Math.max(0,1-t/landing);
      const outbound = Math.max(0,(t-launch)/2);
      const flight = inbound + outbound;
      const spread = smoothstep(0,0.115,flight);
      const beat = t*(32+i*1.8);
      // 进场减速，离场先向上蹬跳再加速。低处的小鸟沿店面外侧进出。
      const travel = flight*(0.24+0.76*flight);
      root.position.copy(at);
      root.position.x += side*travel*(inbound ? 8 : 6);
      root.position.z += travel*(inbound ? 4 : 6);
      root.position.y += 4.7*flight*flight + 1.5*outbound + spread*0.045*Math.sin(beat);
      root.scale.setScalar((1-0.09*(i%2))*(1-smoothstep(0.78,1,flight))*smoothstep(0.01,0.32,spring));
      const facing = side > 0 ? Math.PI : 0;
      const turn = smoothstep(launch-0.6,launch,t);
      root.rotation.y = facing - side*(0.45*inbound + turn*2.36);
      const idle = 1-spread;
      body.rotation.z = 0.04 + 0.17*spread + idle*0.035*Math.sin(t*4);
      body.position.y = idle*(0.003*Math.sin(t*6)-0.017*Math.exp(-((t-landing-0.07)**2)/0.012));
      head.rotation.y = idle*0.7*Math.tanh(3*Math.sin(t*2.45+i));
      head.rotation.z = -idle*0.5*Math.pow(Math.max(0,Math.cos(t*3.2+i)),12);
      tail.rotation.z = -0.22 + 0.11*Math.sin(t*5+i);
      wings.forEach((wing,k) => {
        const s = k ? 1 : -1;
        wing.rotation.order = 'YXZ';
        wing.rotation.y = -s*(1.5-1.32*spread);
        wing.rotation.x = -s*(0.18+0.97*Math.sin(beat))*spread;
        wing.rotation.z = s*1.32*idle;
        wing.scale.z = 0.54+0.46*spread;
      });
    });
  }
}
