import { ConeGeometry, Group, Mesh, MeshStandardMaterial, PlaneGeometry } from 'three';
import { BASE } from '../config';
import { sphere } from './geoUtils';
import type { MaterialLibrary } from './materials';

/** 局部 X 轴朝前。按走过的距离驱动步态和转弯。 */
export class ShopCat {
  readonly group = new Group();
  private body = new Group();
  private head = new Group();
  private tail: Group[] = [];
  private legs: Group[] = [];
  private blink = new Group();

  constructor(mats: MaterialLibrary) {
    this.group.name = 'shop-cat';
    this.group.userData.noCameraFit = true;
    this.group.add(this.body);
    const coat = (color: number) => new MeshStandardMaterial({color, roughness: 0.87});
    const ginger = coat(0xe58b39), cream = coat(0xfff4dd), stripe = coat(0x984121);
    const pink = coat(0xdf8476), black = coat(0x201912);
    const shadow = new Mesh(new PlaneGeometry(0.94,0.49), mats.contactShadowMat);
    shadow.rotation.x = -Math.PI/2;
    shadow.position.y = 0.003;
    this.group.add(shadow);
    sphere(this.body,ginger,0.115,[0,0.228,0],[2,0.93,0.88]);
    sphere(this.body,cream,0.09,[0.05,0.19,0],[1.78,0.87,1]);
    sphere(this.body,cream,0.097,[0.17,0.256,0],[0.88,1.1,0.96]);
    for (const x of [-0.105,-0.043,0.022]) {
      sphere(this.body,stripe,0.09,[x,0.256,0],[0.16,0.93,1.06]);
    }
    this.body.add(this.head);
    this.head.position.set(0.224,0.344,0);
    sphere(this.head,ginger,0.114,[0,0,0],[0.91,0.94,1.04]);
    this.head.add(this.blink);
    this.blink.position.set(0,0.013,0);
    for (const s of [-1,1]) {
      const ear = new Mesh(new ConeGeometry(0.058,0.118,4),ginger);
      ear.position.set(-0.018,0.099,s*0.07);
      ear.rotation.set(s*0.26,Math.PI/4,-0.08);
      ear.castShadow = true;
      this.head.add(ear);
      sphere(this.head,pink,0.024,[0.014,0.099,s*0.07],[0.45,1.45,0.77]);
      sphere(this.head,cream,0.046,[0.077,-0.036,s*0.03],[0.9,0.84,1.08]);
      sphere(this.blink,black,0.016,[0.091,0,s*0.052],[0.79,1.25,1]);
      sphere(this.blink,cream,0.005,[0.103,0.006,s*0.052]);
      for (const x of [-0.142,0.14]) {
        const leg = new Group();
        leg.position.set(x,0.218,s*0.055);
        this.group.add(leg);
        this.legs.push(leg);
        sphere(leg,ginger,0.05,[0,-0.036,0],[1,1.62,0.94]);
        sphere(leg,cream,0.034,[0,-0.137,0],[0.88,2.18,0.87]);
        sphere(leg,cream,0.035,[0.013,-0.191,0],[1.22,0.78,0.94]);
      }
    }
    sphere(this.head,pink,0.015,[0.12,-0.019,0],[0.75,0.72,1]);
    let parent = this.body;
    for(let i=0;i<9;i++){
      const joint = new Group();
      parent.add(joint);
      if(i===0) joint.position.set(-0.177,0.251,0);
      else joint.position.y=0.048;
      sphere(joint,i>6?cream:i%2?stripe:ginger,0.032-i*0.001,[0,0.024,0],[1,1.55,1]);
      this.tail.push(joint);
      parent=joint;
    }
  }

  update(time: number, snow: number): void {
    const half=1.35, radius=0.28, lap=4*half+2*Math.PI*radius;
    const distance=time*0.53+half;
    const d=distance%lap;
    const side=d<lap/2?1:-1;
    const u=d%(lap/2);
    const angle=Math.max(0,u-2*half)/radius;
    const x=Math.min(u,2*half)-half+radius*Math.sin(angle);
    this.group.position.set(side*x,BASE.sidewalk.topY+snow*0.018,5.81-side*radius*Math.cos(angle));
    this.group.rotation.y=-(angle+(side===1?0:Math.PI));
    const stride=distance/lap*17;
    const phase=stride*2*Math.PI;
    this.legs.forEach((leg,i)=>{
      const f=(stride+[0,0.36,0.5,0.86][i])%1;
      const swing=Math.max(0,(f-0.6)/0.4);
      leg.rotation.z=f<0.6?0.56*(1-2*f/0.6):-0.56*Math.cos(Math.PI*swing);
      leg.position.y=0.027+0.191*Math.cos(leg.rotation.z)+0.048*Math.sin(Math.PI*swing);
    });
    this.body.position.y=0.007*Math.sin(2*phase);
    this.head.rotation.y=-0.18*Math.sin(time*1.7)-0.26*Math.sin(angle);
    this.head.rotation.z=0.055*Math.sin(phase)-0.07;
    this.blink.scale.y=1-0.94*Math.pow(Math.max(0,Math.cos(time*1.6)),160);
    this.tail.forEach((part,i)=>{
      part.rotation.z=i===0?1.15:-0.19+0.04*Math.sin(time*2-i*0.4);
      part.rotation.x=0.105*Math.sin(time*2.3-i*0.38);
    });
  }
}
