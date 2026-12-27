import {
  BoxGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshStandardMaterial,
  PlaneGeometry,
  SphereGeometry,
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { BASE, HOUSE } from '../config';
import { addBox } from './geoUtils';
import { addMilkBottle } from './Interior';
import type { MaterialLibrary } from './materials';

function addSnowCap(group: Group, mats: MaterialLibrary, w: number, h: number, d: number, x: number, y: number, z: number, rot?: [number, number, number]): Mesh {
  // 薄雪只落在朝上的顶面；用圆角盒稍微表现雪的厚度
  const mesh = new Mesh(new RoundedBoxGeometry(w, h, d, 2, Math.min(h * 0.45, 0.025)), mats.snowPlainMat);
  mesh.position.set(x, y, z);
  if (rot) mesh.rotation.set(rot[0], rot[1], rot[2]);
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.name = 'snow-cap';
  group.add(mesh);
  return mesh;
}

export function buildProps(mats: MaterialLibrary): Group {
  const group = new Group();
  group.name = 'front-props';

  // ---------- 左侧公告板 ----------
  {
    const B = HOUSE.bulletin;
    const g = new Group();
    g.name = 'bulletin-board';
    addBox(g, mats.woodTrimMat, [B.width + 0.14, 0.075, 0.09], [B.x, B.y + B.height / 2 + 0.04, B.z + 0.035], { name: 'board-frame-top' });
    addBox(g, mats.woodTrimMat, [B.width + 0.14, 0.075, 0.09], [B.x, B.y - B.height / 2 - 0.04, B.z + 0.035], { name: 'board-frame-bottom' });
    addBox(g, mats.woodTrimMat, [0.075, B.height + 0.02, 0.09], [B.x - B.width / 2 - 0.04, B.y, B.z + 0.035], { name: 'board-frame-left' });
    addBox(g, mats.woodTrimMat, [0.075, B.height + 0.02, 0.09], [B.x + B.width / 2 + 0.04, B.y, B.z + 0.035], { name: 'board-frame-right' });
    // 深色底板防止漏缝
    addBox(g, mats.woodDarkMat, [B.width + 0.07, B.height, 0.03], [B.x, B.y, B.z + 0.005], { cast: false });
    const plane = new Mesh(new PlaneGeometry(B.width, B.height), mats.bulletinMat);
    plane.name = 'bulletin-map';
    plane.position.set(B.x, B.y, B.z + 0.024);
    g.add(plane);
    // 顶部遮雨小板
    addBox(g, mats.woodDarkMat, [B.width + 0.22, 0.035, 0.16], [B.x, B.y + B.height / 2 + 0.12, B.z + 0.07], { cast: true });
    addSnowCap(g, mats, B.width + 0.16, 0.035, 0.11, B.x, B.y + B.height / 2 + 0.155, B.z + 0.07);
    group.add(g);
  }

  // ---------- 入口旁营业小木牌 ----------
  {
    const g = new Group();
    g.name = 'door-plaque';
    const x = -1.76;
    const y = 1.84;
    const z = 4.085;
    addBox(g, mats.woodDarkMat, [0.27, 0.52, 0.035], [x, y, z + 0.012], { cast: false });
    const plate = new Mesh(new PlaneGeometry(0.22, 0.44), mats.doorPlaqueMat);
    plate.position.set(x, y, z + 0.032);
    g.add(plate);
    group.add(g);
  }

  // ---------- 红色邮筒/立箱 ----------
  {
    const g = new Group();
    g.name = 'red-mailbox';
    const mx = HOUSE.mailbox.x;
    const mz = HOUSE.mailbox.z;
    const baseY = BASE.sidewalk.topY;
    // 底座
    addBox(g, mats.ironMat, [0.44, 0.07, 0.41], [mx, baseY + 0.035, mz], { name: 'mailbox-base' });
    // 下半段箱体
    const bodyW = 0.38;
    const bodyH = 0.98;
    const bodyD = 0.35;
    const bodyY = baseY + 0.07 + bodyH / 2;
    const body = addBox(g, mats.mailboxMat, [bodyW, bodyH, bodyD], [mx, bodyY, mz], { name: 'mailbox-body' });
    body.castShadow = true;
    // 顶部圆拱
    const hood = new Mesh(new CylinderGeometry(bodyW / 2, bodyW / 2, bodyD, 18, 1, false, 0, Math.PI), mats.mailboxMat);
    hood.rotation.x = Math.PI / 2;
    hood.rotation.z = Math.PI / 2;
    // Cylinder 半圆的平面朝向：旋转后拱顶朝上
    hood.position.set(mx, baseY + 0.07 + bodyH, mz);
    hood.castShadow = true;
    hood.receiveShadow = true;
    g.add(hood);
    // 投信口
    addBox(g, mats.ironMat, [0.25, 0.035, 0.025], [mx, bodyY + 0.35, mz + bodyD / 2 + 0.006], { cast: false, name: 'mailbox-slot' });
    addBox(g, mats.ironMat, [0.275, 0.022, 0.035], [mx, bodyY + 0.39, mz + bodyD / 2 + 0.014], { cast: false });
    // 白色竖排标牌
    const plate = new Mesh(new PlaneGeometry(0.23, 0.59), mats.mailboxPlateMat);
    plate.name = 'mailbox-plate';
    plate.position.set(mx, bodyY - 0.14, mz + bodyD / 2 + 0.009);
    g.add(plate);
    // 正面板金压条
    addBox(g, mats.mailboxMat, [0.03, bodyH - 0.06, 0.02], [mx - bodyW / 2 + 0.025, bodyY, mz + bodyD / 2 + 0.008], { cast: false });
    addBox(g, mats.mailboxMat, [0.03, bodyH - 0.06, 0.02], [mx + bodyW / 2 - 0.025, bodyY, mz + bodyD / 2 + 0.008], { cast: false });
    // 取件小门拉手
    addBox(g, mats.galvanizedMat, [0.025, 0.12, 0.025], [mx + 0.12, bodyY - 0.31, mz + bodyD / 2 + 0.02], { cast: false });
    // 顶部薄雪
    const snow = new Mesh(new RoundedBoxGeometry(0.31, 0.055, 0.29, 3, 0.025), mats.snowPlainMat);
    snow.position.set(mx, baseY + 0.07 + bodyH + bodyW / 2 + 0.012, mz);
    snow.castShadow = false;
    g.add(snow);
    group.add(g);
  }

  // ---------- 白色蓝条冰柜 ----------
  {
    const g = new Group();
    g.name = 'ice-cream-freezer';
    const F = HOUSE.freezer;
    const baseY = BASE.sidewalk.topY;
    const bodyY0 = baseY + 0.075;
    const bodyH = 0.7;
    const bodyD = F.depth;
    // 底脚
    addBox(g, mats.darkMetalMat, [F.width - 0.08, 0.075, bodyD - 0.08], [F.x, baseY + 0.0375, F.z], { cast: false });
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = new Mesh(new CylinderGeometry(0.035, 0.035, 0.05, 10), mats.ironMat);
        foot.position.set(F.x + sx * (F.width / 2 - 0.09), baseY + 0.025, F.z + sz * (bodyD / 2 - 0.09));
        g.add(foot);
      }
    }
    // 箱体：+Z 面用正面贴图，其余奶白漆面
    const bodyMats: MeshStandardMaterial[] = [
      mats.freezerBodyMat,
      mats.freezerBodyMat,
      mats.freezerBodyMat,
      mats.freezerBodyMat,
      mats.freezerFrontMat,
      mats.freezerBodyMat,
    ];
    const body = new Mesh(new BoxGeometry(F.width, bodyH, bodyD), bodyMats);
    body.name = 'freezer-body';
    body.position.set(F.x, bodyY0 + bodyH / 2, F.z);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);
    // 顶盖与贴图
    const topMats: MeshStandardMaterial[] = [
      mats.freezerBodyMat,
      mats.freezerBodyMat,
      mats.freezerTopMat,
      mats.freezerBodyMat,
      mats.freezerBodyMat,
      mats.freezerBodyMat,
    ];
    const lid = new Mesh(new BoxGeometry(F.width + 0.025, 0.055, bodyD + 0.025), topMats);
    lid.name = 'freezer-lid';
    lid.position.set(F.x, bodyY0 + bodyH + 0.0275, F.z);
    lid.castShadow = true;
    lid.receiveShadow = true;
    g.add(lid);
    // 侧面与背面的蓝色腰线
    const stripeY = bodyY0 + bodyH * 0.63;
    addBox(g, mats.blueMetalMat, [0.012, 0.052, bodyD - 0.04], [F.x + F.width / 2 + 0.004, stripeY, F.z], { cast: false });
    addBox(g, mats.blueMetalMat, [0.012, 0.052, bodyD - 0.04], [F.x - F.width / 2 - 0.004, stripeY, F.z], { cast: false });
    addBox(g, mats.blueMetalMat, [F.width - 0.04, 0.052, 0.012], [F.x, stripeY, F.z - bodyD / 2 - 0.004], { cast: false });
    // 侧面把手
    for (const side of [-1, 1]) {
      addBox(g, mats.darkMetalMat, [0.028, 0.028, 0.2], [F.x + side * (F.width / 2 + 0.022), bodyY0 + bodyH * 0.82, F.z - 0.08], { cast: false });
      addBox(g, mats.darkMetalMat, [0.06, 0.024, 0.024], [F.x + side * (F.width / 2 + 0.012), bodyY0 + bodyH * 0.82, F.z - 0.17], { cast: false });
      addBox(g, mats.darkMetalMat, [0.06, 0.024, 0.024], [F.x + side * (F.width / 2 + 0.012), bodyY0 + bodyH * 0.82, F.z + 0.01], { cast: false });
    }
    // 顶部滑盖小把手
    addBox(g, mats.darkMetalMat, [0.25, 0.025, 0.03], [F.x, bodyY0 + bodyH + 0.067, F.z - 0.16], { cast: false });
    // 顶部薄雪
    addSnowCap(g, mats, F.width - 0.06, 0.04, bodyD - 0.05, F.x, bodyY0 + bodyH + 0.078, F.z);
    // 正面边角防撞条
    addBox(g, mats.galvanizedMat, [0.025, bodyH, 0.02], [F.x - F.width / 2 + 0.012, bodyY0 + bodyH / 2, F.z + bodyD / 2 + 0.01], { cast: false });
    addBox(g, mats.galvanizedMat, [0.025, bodyH, 0.02], [F.x + F.width / 2 - 0.012, bodyY0 + bodyH / 2, F.z + bodyD / 2 + 0.01], { cast: false });
    group.add(g);
  }

  // ---------- 木长凳 ----------
  {
    const g = new Group();
    g.name = 'wooden-bench';
    const B = HOUSE.bench;
    const baseY = BASE.sidewalk.topY;
    const legH = 0.4;
    const seatY = baseY + legH;
    const wood = mats.woodTrimMat;
    const seat = addBox(g, wood, [B.width, 0.055, B.depth], [B.x, seatY + 0.0275, B.z], { name: 'bench-seat' });
    seat.castShadow = true;
    // 两端的交叉腿
    for (const sx of [-1, 1]) {
      const lx = B.x + sx * (B.width / 2 - 0.11);
      addBox(g, wood, [0.06, legH, 0.06], [lx, baseY + legH / 2, B.z - B.depth / 2 + 0.08], {});
      addBox(g, wood, [0.06, legH, 0.06], [lx, baseY + legH / 2, B.z + B.depth / 2 - 0.08], {});
      // 斜撑
      addBox(g, wood, [0.045, legH * 0.9, 0.045], [lx, baseY + legH * 0.47, B.z], { rot: [0.62, 0, 0] });
    }
    // 横档
    addBox(g, wood, [B.width - 0.15, 0.045, 0.045], [B.x, baseY + legH * 0.42, B.z], {});
    addBox(g, wood, [B.width - 0.16, 0.05, 0.05], [B.x, seatY - 0.02, B.z - B.depth / 2 + 0.08], {});
    addBox(g, wood, [B.width - 0.16, 0.05, 0.05], [B.x, seatY - 0.02, B.z + B.depth / 2 - 0.08], {});
    // 座面木条缝
    for (const dz of [-0.09, 0.0, 0.09]) {
      addBox(g, mats.woodDarkMat, [B.width - 0.05, 0.006, 0.012], [B.x, seatY + 0.058, B.z + dz], { cast: false });
    }
    // 座面积雪
    addSnowCap(g, mats, B.width - 0.03, 0.045, B.depth - 0.02, B.x, seatY + 0.083, B.z);
    group.add(g);
  }

  // ---------- 门旁牛奶箱与地面玩具 ----------
  {
    const g = new Group();
    g.name = 'milk-crate';
    const C = HOUSE.crate;
    const baseY = BASE.sidewalk.topY;
    const cw = 0.36;
    const cd = 0.29;
    const wallH = 0.18;
    // 木条箱四壁
    addBox(g, mats.woodLightMat, [cw, 0.025, cd], [C.x, baseY + 0.0125, C.z], { cast: false });
    for (const dy of [0.045, 0.125]) {
      addBox(g, mats.woodLightMat, [cw, 0.055, 0.022], [C.x, baseY + dy + 0.03, C.z + cd / 2 - 0.011], {});
      addBox(g, mats.woodLightMat, [cw, 0.055, 0.022], [C.x, baseY + dy + 0.03, C.z - cd / 2 + 0.011], {});
      addBox(g, mats.woodLightMat, [0.022, 0.055, cd], [C.x - cw / 2 + 0.011, baseY + dy + 0.03, C.z], {});
      addBox(g, mats.woodLightMat, [0.022, 0.055, cd], [C.x + cw / 2 - 0.011, baseY + dy + 0.03, C.z], {});
    }
    // 四角立柱
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addBox(g, mats.woodTrimMat, [0.035, wallH + 0.03, 0.035], [C.x + sx * (cw / 2 - 0.0175), baseY + (wallH + 0.03) / 2, C.z + sz * (cd / 2 - 0.0175)], {});
      }
    }
    // 5 只牛奶瓶：后排 3 只、前排 2 只
    const positions: [number, number][] = [
      [-0.1, -0.055],
      [0.0, -0.055],
      [0.1, -0.055],
      [-0.05, 0.05],
      [0.055, 0.05],
    ];
    for (const [dx, dz] of positions) {
      addMilkBottle(g, mats, C.x + dx, baseY + 0.03, C.z + dz, 0.92);
    }
    // 箱边搭布（小蓝布块）
    addBox(g, mats.toyBlueMat, [0.1, 0.012, 0.16], [C.x + cw / 2 - 0.085, baseY + wallH + 0.022, C.z + 0.04], { cast: false, rot: [0, 0.2, 0.06] });
    group.add(g);
  }

  // ---------- 门前其他小物：空瓶与木凳旁的小盆 ----------
  {
    const g = new Group();
    g.name = 'small-details';
    // 台阶旁掉落的瓶盖/石子
    const cap = new Mesh(new SphereGeometry(0.018, 8, 6), mats.goldMat);
    cap.position.set(0.4, BASE.sidewalk.topY + 0.018, 4.95);
    cap.scale.y = 0.35;
    g.add(cap);
    group.add(g);
  }

  return group;
}
