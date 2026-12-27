import { CylinderGeometry, Group, Mesh, MeshStandardMaterial, SphereGeometry, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { BASE } from '../config';
import { createRng } from '../utils/math';
import { addBox, cylinderBetween } from './geoUtils';
import type { MaterialLibrary } from './materials';

export function buildBackyard(parent: Group, mats: MaterialLibrary): void {
  const yard = new Group();
  yard.name = 'backyard-props';
  yard.position.y = BASE.backTop;
  parent.add(yard);
  const rng = createRng(1094);
  const finish = (color: number) => new MeshStandardMaterial({
    map: mats.textures.plaster, color, roughness: 0.76, bumpMap: mats.textures.plaster, bumpScale: 0.002,
  });
  const clay = finish(0xb26543), glaze = finish(0x38544b);
  const greens = [0x304b21,0x55712e,0x829d42,0xa0b855].map(finish);
  const leafGeo = new SphereGeometry(1,6,4);
  function plant(x: number, y: number, z: number, size: number, pot: MeshStandardMaterial) {
    const g = new Group();
    yard.add(g);
    g.position.set(x,y,z);
    g.scale.setScalar(size);
    const potPart = (rt:number, rb:number, h:number, cy:number, m:MeshStandardMaterial) => {
      const mesh = new Mesh(new CylinderGeometry(rt,rb,h,24),m);
      mesh.position.y = cy;
      mesh.castShadow = mesh.receiveShadow = true;
      g.add(mesh);
    };
    potPart(0.21,0.145,0.286,0.143,pot);
    potPart(0.228,0.225,0.048,0.272,pot);
    potPart(0.2,0.2,0.012,0.293,mats.soilMat);
    const fork = new Vector3(0.035,0.55,0);
    cylinderBetween(g,mats.barkMat,new Vector3(0,0.29,0),fork,0.036,0.025);
    for(let i=0;i<8;i++) {
      const a = i*2.4;
      const r = 0.23-i*0.028;
      const tip = new Vector3(Math.cos(a)*r,0.64+i*0.063,Math.sin(a)*r);
      cylinderBetween(g,mats.barkMat,fork,tip,0.016,0.006);
      for(let j=0;j<26;j++) {
        const angle = j*2.4;
        const radial = 0.145*Math.sqrt(rng());
        const leaf = new Mesh(leafGeo,greens[Math.floor(rng()*greens.length)]);
        leaf.position.copy(tip);
        leaf.position.x += radial*Math.cos(angle);
        leaf.position.z += radial*Math.sin(angle);
        leaf.position.y += 0.15*rng()-0.055;
        leaf.scale.set(0.092,0.018,0.044);
        leaf.rotation.set(rng(),-angle,0.95-rng()*1.6,'YZX');
        leaf.castShadow = leaf.receiveShadow = true;
        g.add(leaf);
      }
      if(i%2===1) {
        const snow = new Mesh(leafGeo,mats.snowPlainMat);
        snow.position.copy(tip);
        snow.position.y += 0.105;
        snow.scale.set(0.166,0.047,0.14);
        g.add(snow);
      }
    }
  }

  // 靠墙高、朝外低的双层花架。
  for(const [z,h] of [[-4.43,0.48],[-4.84,0.22]]) {
    for(const x of [-2.44,-1.46]) {
      for(const dz of [-0.13,0.13]) addBox(yard,mats.woodDarkMat,[0.052,h,0.052],[x,h/2,z+dz]);
      addBox(yard,mats.woodTrimMat,[0.064,0.056,0.39],[x,h-0.047,z]);
    }
    for(let j=-1;j<=1;j++) addBox(yard,mats.fenceWoodMat,[1.16,0.04,0.116],[-1.95,h-0.02,z+j*0.126]);
  }
  plant(-2.23,0.48,-4.43,0.73,glaze);
  plant(-1.62,0.48,-4.43,0.56,clay);
  plant(-1.94,0.22,-4.84,0.58,glaze);
  plant(-3.02,0,-4.62,1.14,clay);
  plant(2.95,0,-4.57,0.92,glaze);
  plant(2.42,0,-4.8,0.53,clay);

  // 带翻盖、铰链、踏板和分类色条的旧式塑料桶，正面朝后巷。
  const enamel = finish(0xe1dfcd);
  [0x587769,0x526578,0x954835].forEach((color,i)=>{
    const bin = new Group();
    bin.name = 'pedal-bin-' + i;
    bin.position.set(0.52+i*0.62,0,-4.57-(i===1?0.085:0));
    bin.rotation.y = [0.08,-0.05,0.13][i];
    yard.add(bin);
    const h = [0.73,0.87,0.69][i], accent = finish(color);
    const shell = new RoundedBoxGeometry(0.52,h,0.53,2,0.04);
    const p = shell.attributes.position;
    for(let k=0;k<p.count;k++){
      const scale = 0.93+0.14*p.getY(k)/h;
      p.setXYZ(k,p.getX(k)*scale,p.getY(k),p.getZ(k)*scale);
    }
    shell.computeVertexNormals();
    const tub = new Mesh(shell,enamel);
    tub.position.y=h/2;
    const lid = new Mesh(new RoundedBoxGeometry(0.566,0.085,0.58,2,0.032),accent);
    lid.position.y=h+0.042;
    for(const part of [lid,tub]) {
      part.castShadow=part.receiveShadow=true;
      bin.add(part);
    }
    addBox(bin,mats.ironMat,[0.34,0.055,0.07],[0,h,0.27]);
    addBox(bin,mats.ironMat,[0.2,0.108,0.04],[0,0.096,-0.23]);
    addBox(bin,mats.galvanizedMat,[0.17,0.036,0.12],[0,0.08,-0.295]);
    addBox(bin,accent,[0.23,0.095,0.01],[0,h*0.73,-0.257]);
    addBox(bin,mats.warmWhiteMat,[0.135,0.019,0.01],[0,h*0.73,-0.264]);
    addBox(bin,mats.snowPlainMat,[0.51,0.038,0.52],[0,h+0.101,0],{cast:false,name:'bin-snow'});
  });
}
