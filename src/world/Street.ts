import {
  BoxGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  DoubleSide,
  Group,
  Mesh,
  SphereGeometry,
  TubeGeometry,
  Vector3,
} from 'three';
import { BASE, HOUSE } from '../config';
import { createRng, randRange } from '../utils/math';
import { addBox, catenaryTube, cylinderBetween } from './geoUtils';
import type { MaterialLibrary } from './materials';

export interface StreetBuildResult {
  group: Group;
  lampPosition: Vector3;
}

function buildFence(mats: MaterialLibrary, group: Group): void {
  const F = HOUSE.fence;
  const rng = createRng(3001);
  const baseY = BASE.gardenTop;
  const timber = ['#907457','#79634f','#806147','#987f62'].map(color => {
    const material = mats.fenceWoodMat.clone();
    material.color.set(color);
    return material;
  });
  F.posts.forEach(([x,z],i) => {
    const postHeight = F.height + 0.14;
    addBox(group,mats.woodTrimMat,[0.13,postHeight,0.13],[x,baseY+postHeight/2,z]);
    addBox(group,mats.woodDarkMat,[0.17,0.05,0.17],[x,baseY+postHeight+0.025,z]);
    addBox(group,mats.snowPlainMat,[0.15,0.04,0.15],[x,baseY+postHeight+0.07,z],{cast:false,name:'fence-snow'});
    if (!i) return;
    const [ax,az] = F.posts[i-1];
    const len = Math.hypot(x-ax,z-az);
    const panel = new Group();
    panel.position.set((x+ax)/2,baseY,(z+az)/2);
    panel.rotation.y = Math.atan2(x-ax,z-az);
    group.add(panel);
    const n = Math.round((len-0.13)/0.152);
    const pitch = (len-0.13)/n;
    for(let j=0;j<n;j++) {
      const h = F.height - randRange(rng,0.025,0.065);
      addBox(panel,timber[Math.floor(rng()*timber.length)],[0.045,h,pitch-0.009],
        [0,F.height-h/2,(j-(n-1)/2)*pitch]);
    }
    for(const y of [0.28,0.93]) addBox(panel,mats.woodTrimMat,[0.055,0.077,len-0.1],[-0.05,y,0]);
    addBox(panel,mats.woodTrimMat,[0.115,0.055,len-0.1],[0,F.height+0.0275,0]);
    addBox(panel,mats.snowPlainMat,[0.11,0.04,len-0.14],[0,F.height+0.075,0],{cast:false,name:'fence-snow-rail'});
  });
}

function buildUtilityPole(mats: MaterialLibrary, group: Group): StreetBuildResult {
  const P = HOUSE.lampPole;
  const baseY = BASE.alleyTop;
  const poleMat = mats.woodTrimMat.clone();
  poleMat.color.set('#8a7662');
  poleMat.roughness = 0.93;
  const poleBase = new Vector3(P.x, baseY, P.z);
  const poleTop = new Vector3(P.x, baseY + P.height, P.z);
  cylinderBetween(group, poleMat, poleBase, poleTop, 0.17, 0.115, 14, true, true);
  // 底部混凝土包墩
  const collar = new Mesh(new CylinderGeometry(0.24, 0.28, 0.22, 18), mats.curbMat);
  collar.position.set(P.x, baseY + 0.11, P.z);
  collar.castShadow = true;
  collar.receiveShadow = true;
  group.add(collar);
  // 木纹箍带
  for (const y of [1.35, 2.8, 4.3, 5.55, 7.15]) {
    const band = new Mesh(new CylinderGeometry(0.175 - (y / P.height) * 0.045, 0.18 - (y / P.height) * 0.045, 0.055, 14, 1, true), mats.ironMat);
    band.position.set(P.x, baseY + y, P.z);
    band.castShadow = true;
    group.add(band);
  }
  // 横担与绝缘子
  const crossarmY = [baseY + P.height - 0.42, baseY + P.height - 0.08];
  for (let i = 0; i < crossarmY.length; i++) {
    const y = crossarmY[i];
    const isLong = i === 1;
    const len = isLong ? 1.72 : 1.3;
    addBox(group, mats.woodDarkMat, [len, 0.105, 0.11], [P.x, y, P.z], { name: 'pole-crossarm' });
    const count = isLong ? 4 : 3;
    for (let k = 0; k < count; k++) {
      const x = P.x - len / 2 + 0.16 + (k / (count - 1)) * (len - 0.32);
      const ins = new Mesh(new CylinderGeometry(0.032, 0.045, 0.11, 10), k % 2 === 0 ? mats.mintTrimMat : mats.warmWhiteMat);
      ins.position.set(x, y + 0.105, P.z);
      ins.castShadow = true;
      group.add(ins);
      const cap = new Mesh(new SphereGeometry(0.04, 10, 8), mats.mintTrimMat);
      cap.position.set(x, y + 0.17, P.z);
      cap.scale.y = 0.7;
      group.add(cap);
    }
  }
  // 顶部小横担（沿 Z，从正面看产生层次）
  addBox(group, mats.woodDarkMat, [0.085, 0.085, 1.0], [P.x, baseY + P.height - 0.78, P.z], { name: 'pole-crossarm-side' });
  for (const dz of [-0.34, 0, 0.34]) {
    const ins = new Mesh(new CylinderGeometry(0.03, 0.042, 0.1, 10), mats.warmWhiteMat);
    ins.position.set(P.x, baseY + P.height - 0.68, P.z + dz);
    group.add(ins);
  }
  // 踏上脚钉
  for (let i = 0; i < 11; i++) {
    const y = baseY + 1.9 + i * 0.42;
    const side = i % 2 === 0 ? 1 : -1;
    cylinderBetween(group, mats.galvanizedMat, new Vector3(P.x + side * 0.125, y, P.z), new Vector3(P.x + side * 0.34, y, P.z), 0.013, 0.013, 6, false, false);
  }
  // 接线盒与竖管
  addBox(group, mats.cabinetMat, [0.24, 0.4, 0.17], [P.x + 0.11, baseY + 6.45, P.z + 0.05], { name: 'pole-junction-box' });
  addBox(group, mats.darkMetalMat, [0.26, 0.03, 0.2], [P.x + 0.11, baseY + 6.67, P.z + 0.05], { cast: false });
  cylinderBetween(group, mats.galvanizedMat, new Vector3(P.x + 0.13, baseY + 6.25, P.z + 0.06), new Vector3(P.x + 0.1, baseY + 2.2, P.z + 0.06), 0.022, 0.022, 8, false, false);

  // ---------- 路灯弯臂与灯罩 ----------
  const armPoints = [
    new Vector3(P.x - 0.04, baseY + 6.28, P.z),
    new Vector3(P.x - 0.28, baseY + 6.54, P.z),
    new Vector3(P.x - 0.58, baseY + 6.53, P.z),
    new Vector3(P.lampX + 0.02, baseY + 6.34, P.z),
  ];
  const armCurve = new CatmullRomCurve3(armPoints);
  const arm = new Mesh(new TubeGeometry(armCurve, 26, 0.036, 8, false), mats.lampMetalMat);
  arm.name = 'street-lamp-arm';
  arm.castShadow = true;
  group.add(arm);
  // 卷曲装饰铁艺
  const scrollPts = [
    new Vector3(P.x - 0.08, baseY + 6.02, P.z),
    new Vector3(P.x - 0.33, baseY + 6.08, P.z),
    new Vector3(P.x - 0.44, baseY + 6.28, P.z),
    new Vector3(P.x - 0.28, baseY + 6.43, P.z),
    new Vector3(P.x - 0.2, baseY + 6.3, P.z),
  ];
  const scroll = new Mesh(new TubeGeometry(new CatmullRomCurve3(scrollPts), 20, 0.02, 6, false), mats.lampMetalMat);
  scroll.castShadow = true;
  group.add(scroll);
  // 灯罩
  const shadeY = baseY + 6.14;
  const shadeMat = mats.lampMetalMat.clone();
  shadeMat.side = DoubleSide;
  const shade = new Mesh(new CylinderGeometry(0.085, 0.22, 0.15, 16, 1, true), shadeMat);
  shade.name = 'street-lamp-shade';
  shade.position.set(P.lampX, shadeY, P.z);
  shade.castShadow = true;
  group.add(shade);
  const cap = new Mesh(new CylinderGeometry(0.05, 0.1, 0.08, 12), mats.lampMetalMat);
  cap.position.set(P.lampX, shadeY + 0.105, P.z);
  cap.castShadow = true;
  group.add(cap);
  const finial = new Mesh(new SphereGeometry(0.035, 10, 8), mats.lampMetalMat);
  finial.position.set(P.lampX, shadeY + 0.17, P.z);
  group.add(finial);
  // 灯泡（自发光）
  const bulb = new Mesh(new SphereGeometry(0.072, 16, 12), mats.lampGlassMat);
  bulb.name = 'street-lamp-bulb';
  bulb.position.set(P.lampX, shadeY - 0.065, P.z);
  bulb.castShadow = false;
  group.add(bulb);
  // 灯罩顶面薄雪
  const lampSnow = new Mesh(new CylinderGeometry(0.09, 0.16, 0.055, 14), mats.snowPlainMat);
  lampSnow.position.set(P.lampX, shadeY + 0.055, P.z);
  lampSnow.castShadow = false;
  group.add(lampSnow);
  // 横担与杆顶的薄雪
  for (let i = 0; i < crossarmY.length; i++) {
    const len = i === 1 ? 1.68 : 1.26;
    const snow = new Mesh(new BoxGeometry(len, 0.034, 0.09), mats.snowPlainMat);
    snow.position.set(P.x, crossarmY[i] + 0.07, P.z);
    snow.castShadow = false;
    group.add(snow);
  }
  const topSnow = new Mesh(new SphereGeometry(0.125, 12, 8), mats.snowPlainMat);
  topSnow.position.set(P.x, baseY + P.height + 0.02, P.z);
  topSnow.scale.set(1, 0.55, 1);
  topSnow.castShadow = false;
  group.add(topSnow);

  // ---------- 架空电线：杆顶到屋檐、墙面 ----------
  const R = HOUSE.roof;
  const anchorX = R.halfWidth - 0.35;
  const slope = (R.ridgeY-R.eaveY)/R.halfWidth;
  const roofY = R.ridgeY - anchorX*slope;
  const connections = [
    {from: new Vector3(P.x,baseY+P.height-0.64,P.z-0.34),z:0.46},
    {from: new Vector3(P.x-0.49,crossarmY[0]+0.17,P.z),z:1.61},
    {from: new Vector3(P.x-0.7,crossarmY[1]+0.17,P.z),z:3.18},
    {from: new Vector3(P.x,baseY+P.height-0.64,P.z+0.34),z:3.76},
  ];
  for (const {from,z} of connections) {
    const top = new Vector3(anchorX,roofY+0.46,z);
    addBox(group,mats.roofCapMat,[0.26,0.055,0.19],[anchorX,roofY+0.02,z],
      {rot:[0,0,-Math.atan(slope)],name:'roof-anchor-plate'});
    cylinderBetween(group,mats.galvanizedMat,new Vector3(anchorX,roofY,z),top,0.036,0.022);
    cylinderBetween(group,mats.darkMetalMat,new Vector3(anchorX+0.1,roofY-0.02,z),
      new Vector3(anchorX,roofY+0.23,z),0.014);
    for (const dy of [-0.07,-0.025,0.02]) {
      cylinderBetween(group,mats.mintTrimMat,new Vector3(anchorX,top.y+dy-0.02,z),
        new Vector3(anchorX,top.y+dy+0.02,z),0.061,0.04,12);
    }
    catenaryTube(group,mats.wireMat,from,top,0.38,0.012,32);
  }
  // 接线盒和线管共用入户端子，电缆两端均埋入端子。
  addBox(group,mats.cabinetMat,[0.16,0.24,0.19],[3.735,2.93,2.72],{name:'service-terminal'});
  addBox(group,mats.ironMat,[0.2,0.28,0.22],[P.x-0.1,baseY+5.77,P.z]);
  for(const s of [-1,1]) {
    catenaryTube(group,mats.wireMat,new Vector3(P.x-0.18,baseY+5.77+s*0.065,P.z),
      new Vector3(3.79,2.93+s*0.065,2.72),0.36,0.012,30);
  }

  return { group, lampPosition: new Vector3(P.lampX, shadeY - 0.06, P.z) };
}

export function buildStreet(mats: MaterialLibrary): StreetBuildResult {
  const group = new Group();
  group.name = 'street';
  buildFence(mats, group);
  const poleResult = buildUtilityPole(mats, group);
  return { group, lampPosition: poleResult.lampPosition };
}
