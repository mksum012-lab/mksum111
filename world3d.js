(() => {
  'use strict';

  if (typeof THREE === 'undefined') {
    window.ArcticWorld3D = null;
    return;
  }

  const SCALE = 30; // 30 world px === 1 3D meter unit
  const to3D = (v) => v / SCALE;

  // Shared materials cache for low draw-call & Chromebook efficiency
  const mat = (color, opts = {}) =>
    new THREE.MeshStandardMaterial({
      color,
      roughness: opts.roughness ?? 0.8,
      metalness: opts.metalness ?? 0.04,
      flatShading: opts.flatShading ?? true,
      ...opts,
    });

  const smoothMat = (color, opts = {}) =>
    mat(color, { flatShading: false, roughness: opts.roughness ?? 0.68, ...opts });

  const makeCanvasTexture = (w, h, drawFn, repeatX = 1, repeatY = 1) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    drawFn(g, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    if (repeatX !== 1 || repeatY !== 1) {
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
    }
    return tex;
  };

  function makeLabFloorTexture() {
    return makeCanvasTexture(
      128,
      128,
      (g, w, h) => {
        g.fillStyle = '#DAE8F2';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#CFE0EC';
        g.fillRect(0, 0, w / 2, h / 2);
        g.fillRect(w / 2, h / 2, w / 2, h / 2);
        g.strokeStyle = '#B7CDDC';
        g.lineWidth = 2;
        g.strokeRect(0, 0, w, h);
        g.beginPath();
        g.moveTo(w / 2, 0);
        g.lineTo(w / 2, h);
        g.moveTo(0, h / 2);
        g.lineTo(w, h / 2);
        g.stroke();
      },
      10,
      4
    );
  }

  function makeWoodPlankTexture(repeatX = 8, repeatY = 3) {
    return makeCanvasTexture(
      128,
      128,
      (g, w, h) => {
        g.fillStyle = '#DFC39A';
        g.fillRect(0, 0, w, h);
        const rows = 4;
        for (let r = 0; r < rows; r++) {
          const y = r * (h / rows);
          g.fillStyle = r % 2 === 0 ? '#D8BA8E' : '#E5CCA6';
          g.fillRect(0, y, w, h / rows);
          g.strokeStyle = '#B49164';
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(0, y);
          g.lineTo(w, y);
          const seam = ((r * 47 + 28) % (w - 20)) + 10;
          g.moveTo(seam, y);
          g.lineTo(seam, y + h / rows);
          g.stroke();
        }
      },
      repeatX,
      repeatY
    );
  }

  function makeSnowGroundTexture() {
    return makeCanvasTexture(
      256,
      256,
      (g, w, h) => {
        g.fillStyle = '#ECF4FA';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#E1EDF6';
        for (let i = 0; i < 18; i++) {
          const x = (i * 53) % w;
          const y = (i * 89) % h;
          g.beginPath();
          g.ellipse(x, y, 24, 9, 0.1, 0, Math.PI * 2);
          g.fill();
        }
      },
      12,
      5
    );
  }

  function makeFreezerFrontTexture() {
    return makeCanvasTexture(160, 140, (g, w, h) => {
      g.fillStyle = '#DCE8F2';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#6D859B';
      g.lineWidth = 6;
      g.strokeRect(3, 3, w - 6, h - 6);
      // Digital LED panel
      g.fillStyle = '#24374A';
      g.fillRect(22, 16, 116, 40);
      g.fillStyle = '#6CE6FF';
      g.font = 'bold 26px sans-serif';
      g.textAlign = 'center';
      g.fillText('-80°C', 80, 46);
      // Frost door handle & snow badge
      g.fillStyle = '#7AA7C7';
      g.fillRect(50, 74, 60, 14);
      g.fillStyle = '#4B6B88';
      g.font = 'bold 15px sans-serif';
      g.fillText('초저온 시료고', 80, 114);
    });
  }

  function makeDualClockTexture() {
    return makeCanvasTexture(256, 144, (g, w, h) => {
      g.fillStyle = '#DFC49B';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#73573A';
      g.lineWidth = 6;
      g.strokeRect(3, 3, w - 6, h - 6);
      const drawClock = (cx, label, hrAngle) => {
        g.fillStyle = '#FFFDF7';
        g.beginPath();
        g.arc(cx, 58, 36, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = '#57554B';
        g.lineWidth = 4;
        g.stroke();
        g.strokeStyle = '#3B4248';
        g.lineWidth = 3.5;
        g.beginPath();
        g.moveTo(cx, 58);
        g.lineTo(cx + Math.cos(hrAngle) * 18, 58 + Math.sin(hrAngle) * 18);
        g.moveTo(cx, 58);
        g.lineTo(cx, 32);
        g.stroke();
        g.fillStyle = '#4A4338';
        g.font = 'bold 18px "Noto Sans KR", sans-serif';
        g.textAlign = 'center';
        g.fillText(label, cx, 122);
      };
      drawClock(68, '서울 KST', -0.5);
      drawClock(188, '스발바르', 2.4);
    });
  }

  function makeSeaIceScreenTexture() {
    return makeCanvasTexture(220, 140, (g, w, h) => {
      g.fillStyle = '#193C5A';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#5BA2CC';
      g.lineWidth = 5;
      g.strokeRect(3, 3, w - 6, h - 6);
      // North Pole circle & sea ice pack
      g.fillStyle = '#29608A';
      g.beginPath();
      g.arc(110, 68, 52, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#E6F5FC';
      g.beginPath();
      g.arc(110, 66, 30, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#FFD75E';
      g.lineWidth = 2;
      g.setLineDash([4, 4]);
      g.beginPath();
      g.arc(110, 66, 40, 0, Math.PI * 2);
      g.stroke();
      g.setLineDash([]);
      g.fillStyle = '#FFF7D6';
      g.font = 'bold 14px "Noto Sans KR", sans-serif';
      g.textAlign = 'center';
      g.fillText('북극해 해빙 위성', 110, 131);
    });
  }

  function makeGasGraphTexture() {
    return makeCanvasTexture(200, 130, (g, w, h) => {
      g.fillStyle = '#1E313D';
      g.fillRect(0, 0, w, h);
      g.strokeStyle = '#78A387';
      g.lineWidth = 5;
      g.strokeRect(3, 3, w - 6, h - 6);
      // Bar 1 (280ppm) vs Bar 2 (420ppm)
      g.fillStyle = '#75C98E';
      g.fillRect(42, 62, 34, 46);
      g.fillStyle = '#E6685C';
      g.fillRect(120, 30, 34, 78);
      g.fillStyle = '#F7FBF9';
      g.font = 'bold 13px sans-serif';
      g.textAlign = 'center';
      g.fillText('280', 59, 55);
      g.fillText('420 ppm', 137, 23);
      g.fillText('CO₂ 비교 분석', 100, 122);
    });
  }

  function traceRoundedPill(g, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    g.beginPath();
    g.moveTo(x + rr, y);
    g.lineTo(x + w - rr, y);
    g.quadraticCurveTo(x + w, y, x + w, y + rr);
    g.lineTo(x + w, y + h - rr);
    g.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    g.lineTo(x + rr, y + h);
    g.quadraticCurveTo(x, y + h, x, y + h - rr);
    g.lineTo(x, y + rr);
    g.quadraticCurveTo(x, y, x + rr, y);
    g.closePath();
  }

  const labelSpriteCache = new Map();
  function makeLabelSprite(text, bg = '#FFFDF5', border = '#6B6256', ink = '#3A3630') {
    const key = `${text}|${bg}|${border}|${ink}`;
    let tex = labelSpriteCache.get(key);
    if (!tex) {
      const c = document.createElement('canvas');
      c.width = 420;
      c.height = 84;
      const g = c.getContext('2d');
      g.font = 'bold 31px "Noto Sans KR", "Apple SD Gothic Neo", sans-serif';
      const tw = Math.min(372, Math.max(100, g.measureText(text).width + 38));
      const rx = (c.width - tw) / 2;
      const ry = 10;
      const rh = 62;
      // Soft drop shadow
      g.fillStyle = 'rgba(42, 49, 58, 0.22)';
      traceRoundedPill(g, rx + 2, ry + 4, tw, rh, 28);
      g.fill();
      // Pill fill & crisp outline
      g.fillStyle = bg;
      traceRoundedPill(g, rx, ry, tw, rh, 28);
      g.fill();
      g.strokeStyle = border;
      g.lineWidth = 4.5;
      g.stroke();
      // Text
      g.fillStyle = ink;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(text, c.width / 2, ry + rh / 2 + 1);
      tex = new THREE.CanvasTexture(c);
      tex.encoding = THREE.sRGBEncoding;
      labelSpriteCache.set(key, tex);
    }
    const sm = new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false });
    const sp = new THREE.Sprite(sm);
    sp.scale.set(2.9, 0.58, 1);
    sp.userData.isLabelSprite = true;
    return sp;
  }

  const M = {
    outlineInk: mat(0x57554b),
    snow: new THREE.MeshStandardMaterial({ map: makeSnowGroundTexture(), color: 0xeef5fa, roughness: 0.88, metalness: 0.02 }),
    snowSlope: mat(0xd5e6f2, { roughness: 0.88 }),
    iceSea: mat(0xbcdff0, { roughness: 0.45, metalness: 0.06 }),
    glacierBlue: mat(0x88c9e8, { roughness: 0.36, metalness: 0.08 }),
    glacierDeep: mat(0x5da4ca, { roughness: 0.36 }),
    oceanBlue: mat(0x4b8eb5, { roughness: 0.26, metalness: 0.08 }),
    oceanIntro: mat(0x5498be, { roughness: 0.26, metalness: 0.08 }),
    tundraMoss: mat(0x9cb16b, { roughness: 0.9 }),
    tundraDark: mat(0x809651, { roughness: 0.9 }),
    woodPier: new THREE.MeshStandardMaterial({ map: makeWoodPlankTexture(4, 3), color: 0xe2c79d, roughness: 0.84 }),
    woodDark: mat(0x7c5c3b, { roughness: 0.85 }),
    dasanRed: mat(0xd35143, { roughness: 0.65 }),
    dasanWall: mat(0xf6ecd8, { roughness: 0.82 }),
    containerBlue: mat(0x467fa3, { roughness: 0.62 }),
    parkaRed: mat(0xdc443f, { roughness: 0.72 }),
    parkaCaptain: mat(0xce423b, { roughness: 0.72 }),
    furTrim: mat(0xf7efe2, { roughness: 0.95 }),
    skin: mat(0xf8d4b8, { roughness: 0.72 }),
    charDark: mat(0x363940, { roughness: 0.8 }),
    stoneGray: mat(0x8f928b, { roughness: 0.88 }),
    whiteFluff: mat(0xfafcff, { roughness: 0.9 }),
    goldYellow: mat(0xe6cf86, { roughness: 0.52 }),
    orangeAccent: mat(0xeb8044, { roughness: 0.65 }),
    yellowTent: mat(0xe2be5b, { roughness: 0.7 }),
    purpleFlower: mat(0xb082df, { roughness: 0.7 }),
    tealPond: mat(0x6bb8cf, { roughness: 0.24, metalness: 0.1 }),
    hematiteRed: mat(0xc45e45, { roughness: 0.38, metalness: 0.06 }),
    labFloor: new THREE.MeshStandardMaterial({ map: makeLabFloorTexture(), color: 0xe6f0f7, roughness: 0.62 }),
    supportFloor: new THREE.MeshStandardMaterial({ map: makeWoodPlankTexture(8, 3), color: 0xe6cda6, roughness: 0.78 }),
    wallBeige: mat(0xe8d7ba, { roughness: 0.84 }),
    wallTrim: mat(0x786552, { roughness: 0.8 }),
  };

  function makeTaegeukTexture() {
    const c = document.createElement('canvas');
    c.width = 160;
    c.height = 108;
    const g = c.getContext('2d');
    g.fillStyle = '#FFFFFF';
    g.fillRect(0, 0, 160, 108);
    g.strokeStyle = '#6A655C';
    g.lineWidth = 3;
    g.strokeRect(1.5, 1.5, 157, 105);

    // Central Taegeuk rotated
    g.save();
    g.translate(80, 54);
    g.rotate(0.46);
    g.fillStyle = '#CD2E3A';
    g.beginPath();
    g.arc(0, 0, 22, Math.PI, 0);
    g.fill();
    g.fillStyle = '#0047A0';
    g.beginPath();
    g.arc(0, 0, 22, 0, Math.PI);
    g.fill();
    g.fillStyle = '#CD2E3A';
    g.beginPath();
    g.arc(-11, 0, 11, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#0047A0';
    g.beginPath();
    g.arc(11, 0, 11, 0, Math.PI * 2);
    g.fill();
    g.restore();

    // 4 Trigrams (Geon, Gon, Gam, Ri)
    const drawTrig = (tx, ty, rot, bars) => {
      g.save();
      g.translate(tx, ty);
      g.rotate(rot);
      g.fillStyle = '#1D1D1B';
      bars.forEach((split, idx) => {
        const y = (idx - 1) * 6;
        if (!split) g.fillRect(-10, y - 1.8, 20, 3.6);
        else {
          g.fillRect(-10, y - 1.8, 8.5, 3.6);
          g.fillRect(1.5, y - 1.8, 8.5, 3.6);
        }
      });
      g.restore();
    };
    drawTrig(38, 26, -0.58, [0, 0, 0]);
    drawTrig(122, 82, -0.58, [1, 1, 1]);
    drawTrig(122, 26, 0.58, [1, 0, 1]);
    drawTrig(38, 82, 0.58, [0, 1, 0]);

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeHelipadTexture() {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#4A5560';
    g.fillRect(0, 0, 128, 128);
    g.strokeStyle = '#FFFFFF';
    g.lineWidth = 6;
    g.beginPath();
    g.arc(64, 64, 46, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = '#FFE484';
    g.font = 'bold 54px sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('H', 64, 67);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function makeSignTexture(topText, bottomText, topBg = '#3B5C78') {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#FFFDF7';
    g.fillRect(0, 0, 256, 128);
    g.fillStyle = topBg;
    g.fillRect(0, 0, 256, 46);
    g.strokeStyle = '#57554B';
    g.lineWidth = 8;
    g.strokeRect(4, 4, 248, 120);
    g.fillStyle = '#FFFFFF';
    g.font = 'bold 22px "Noto Sans KR", sans-serif';
    g.textAlign = 'center';
    g.fillText(topText, 128, 31);
    g.fillStyle = '#C94D3E';
    g.font = 'bold 24px "Noto Sans KR", sans-serif';
    g.fillText(bottomText, 128, 92);
    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  }

  function buildAraonShip3D(shipScale = 1) {
    const g = new THREE.Group();
    const hullMat = mat(0xd94b43, { roughness: 0.55 });
    const deckMat = mat(0x526370, { roughness: 0.7 });
    const whiteMat = mat(0xfbfcfd, { roughness: 0.65 });
    const craneMat = mat(0xf0b840, { roughness: 0.5 });

    // Main Hull
    const hull = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.72, 4.6), hullMat);
    hull.position.set(0, 0.25, 0.4);
    hull.castShadow = true;
    g.add(hull);

    // Tapered Icebreaking Bow (front points -Z)
    const bowGeo = new THREE.ConeGeometry(1.12, 1.8, 4);
    bowGeo.rotateY(Math.PI / 4);
    bowGeo.rotateX(-Math.PI / 2);
    const bow = new THREE.Mesh(bowGeo, hullMat);
    bow.scale.set(1.0, 0.52, 1.0);
    bow.position.set(0, 0.28, -2.5);
    bow.castShadow = true;
    g.add(bow);

    // Deck plate
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.14, 4.1), deckMat);
    deck.position.set(0, 0.64, 0.45);
    g.add(deck);

    // Helipad (H) aft
    const heli = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.75, 0.08, 20),
      new THREE.MeshStandardMaterial({ map: makeHelipadTexture(), roughness: 0.7 })
    );
    heli.position.set(0, 0.73, 1.82);
    g.add(heli);

    // White Bridge Superstructure
    const bridge1 = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.85, 1.65), whiteMat);
    bridge1.position.set(0, 1.12, -0.35);
    bridge1.castShadow = true;
    g.add(bridge1);

    const bridge2 = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.55, 1.05), whiteMat);
    bridge2.position.set(0, 1.8, -0.45);
    bridge2.castShadow = true;
    g.add(bridge2);

    // Blue Bridge Windows
    const win = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.26, 0.2), mat(0x7cc4e6, { roughness: 0.2 }));
    win.position.set(0, 1.82, -0.94);
    g.add(win);

    // Mast & Radar Dome
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.9, 8), whiteMat);
    mast.position.set(0, 2.45, -0.45);
    g.add(mast);
    const radome = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 10), whiteMat);
    radome.position.set(0, 2.9, -0.45);
    g.add(radome);

    // Yellow Bow Crane
    const cranePost = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.65, 0.24), craneMat);
    cranePost.position.set(-0.45, 0.98, -1.65);
    g.add(cranePost);
    const craneBoom = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 1.1), craneMat);
    craneBoom.position.set(-0.22, 1.35, -2.1);
    craneBoom.rotation.x = 0.28;
    craneBoom.rotation.y = -0.3;
    g.add(craneBoom);

    g.scale.setScalar(shipScale);
    return g;
  }

  function buildHumanoidNPC(isPlayer, coatMat, hatMat, hasBeard = false) {
    const g = new THREE.Group();
    const parts = {};

    // Legs
    const legGeo = new THREE.BoxGeometry(0.24, 0.42, 0.24);
    parts.legL = new THREE.Mesh(legGeo, M.charDark);
    parts.legL.position.set(-0.16, 0.22, 0);
    parts.legL.castShadow = true;
    g.add(parts.legL);

    parts.legR = new THREE.Mesh(legGeo, M.charDark);
    parts.legR.position.set(0.16, 0.22, 0);
    parts.legR.castShadow = true;
    g.add(parts.legR);

    // Body Group (bounces gently on step)
    parts.body = new THREE.Group();
    g.add(parts.body);

    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.68, 10), coatMat);
    torso.position.y = 0.72;
    torso.castShadow = true;
    parts.body.add(torso);

    // KOPRI Blue Patch
    const patch = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.04), mat(0x52a1cf));
    patch.position.set(0.15, 0.78, 0.35);
    parts.body.add(patch);

    // Fur Neck Collar
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.08, 7, 14), M.furTrim);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 1.07;
    parts.body.add(collar);

    // Arms
    const armGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.48, 8);
    parts.armL = new THREE.Mesh(armGeo, coatMat);
    parts.armL.position.set(-0.44, 0.76, 0);
    parts.armL.rotation.z = 0.22;
    parts.body.add(parts.armL);

    parts.armR = new THREE.Mesh(armGeo, coatMat);
    parts.armR.position.set(0.44, 0.76, 0);
    parts.armR.rotation.z = -0.22;
    parts.body.add(parts.armR);

    // Cute Chibi SD Head (smooth Animal Crossing shading!)
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.39, 18, 14), smoothMat(0xf8d4b8, { roughness: 0.65 }));
    head.position.y = 1.42;
    head.castShadow = true;
    parts.body.add(head);

    // Hood / Hat (plush rounded ACNH finish)
    const hoodMat = smoothMat(hatMat.color ? hatMat.color.getHex() : 0xdc443f, { roughness: 0.72 });
    const hood = new THREE.Mesh(new THREE.SphereGeometry(0.44, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), hoodMat);
    hood.position.set(0, 1.44, -0.04);
    hood.rotation.x = -0.25;
    hood.castShadow = true;
    parts.body.add(hood);

    if (isPlayer) {
      // Cozy Explorer Backpack (visible when rotating 360° behind the character!)
      const pack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.24), smoothMat(0x3e7191));
      pack.position.set(0, 0.78, -0.34);
      pack.castShadow = true;
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.06), M.goldYellow);
      buckle.position.set(0, 0.82, -0.46);
      parts.body.add(pack, buckle);

      // Polar Night Headlamp Mesh + SpotLight
      const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.12), mat(0xfff49c, { emissive: 0xffdf66, emissiveIntensity: 0 }));
      lamp.position.set(0, 1.66, 0.38);
      parts.body.add(lamp);
      parts.headlampMesh = lamp;

      const spot = new THREE.SpotLight(0xfff2ba, 0, 13, Math.PI * 0.28, 0.55, 1.2);
      spot.position.set(0, 1.66, 0.42);
      const spotTarget = new THREE.Object3D();
      spotTarget.position.set(0, 0.2, 5.2);
      parts.body.add(spotTarget);
      spot.target = spotTarget;
      parts.body.add(spot);
      parts.headlampSpot = spot;
    } else {
      const capBand = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.12), M.goldYellow);
      capBand.position.set(0, 1.68, 0.34);
      parts.body.add(capBand);
    }

    // Expressive Eyes & Rosy ACNH Blush Cheeks
    const eyeGeo = new THREE.SphereGeometry(0.046, 8, 8);
    const eyeL = new THREE.Mesh(eyeGeo, M.charDark);
    eyeL.position.set(-0.13, 1.43, 0.35);
    const eyeR = new THREE.Mesh(eyeGeo, M.charDark);
    eyeR.position.set(0.13, 1.43, 0.35);
    const blushM = smoothMat(0xf5998e, { roughness: 0.7 });
    const blushGeo = new THREE.SphereGeometry(0.065, 8, 6);
    const blushL = new THREE.Mesh(blushGeo, blushM);
    blushL.scale.set(1.2, 0.65, 0.45);
    blushL.position.set(-0.22, 1.34, 0.31);
    const blushR = blushL.clone();
    blushR.position.set(0.22, 1.34, 0.31);
    parts.body.add(eyeL, eyeR, blushL, blushR);

    if (hasBeard) {
      const beard = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), mat(0xefeae2));
      beard.scale.set(1.2, 0.6, 0.6);
      beard.position.set(0, 1.22, 0.26);
      parts.body.add(beard);
    }

    g.userData.parts = parts;
    return g;
  }

  function buildQuadrupedAnimal3D(kind) {
    const g = new THREE.Group();
    const isReindeer = kind === 'reindeer';
    const coatM = mat(isReindeer ? 0xc9b192 : 0xfffdf8);
    const maneM = mat(isReindeer ? 0xefe7d6 : 0xfffdf8);
    const pawM = mat(isReindeer ? 0x4d4339 : 0x57554b);

    const parts = { coatMat: coatM, maneMat: maneM, legs: [] };
    const body = new THREE.Group();
    g.add(body);
    parts.body = body;

    // 4 Articulated Legs (front/back + left/right!)
    const legH = isReindeer ? 0.56 : 0.42;
    const legR = isReindeer ? 0.08 : 0.075;
    const legGeo = new THREE.CylinderGeometry(legR, legR * 0.85, legH, 8);
    const hoofGeo = new THREE.CylinderGeometry(legR * 1.1, legR * 1.15, 0.1, 8);
    const hipY = legH + 0.04;
    const legPos = isReindeer
      ? [[-0.22, 0.36], [0.22, 0.36], [-0.22, -0.34], [0.22, -0.34]]
      : [[-0.18, 0.28], [0.18, 0.28], [-0.18, -0.26], [0.18, -0.26]];

    legPos.forEach(([lx, lz], idx) => {
      const pivot = new THREE.Group();
      pivot.position.set(lx, hipY, lz);
      const legMesh = new THREE.Mesh(legGeo, coatM);
      legMesh.position.y = -legH / 2;
      legMesh.castShadow = true;
      pivot.add(legMesh);
      const paw = new THREE.Mesh(hoofGeo, pawM);
      paw.position.y = -legH + 0.04;
      pivot.add(paw);
      g.add(pivot);
      parts.legs.push({ pivot, sign: idx === 0 || idx === 3 ? 1 : -1 });
    });

    // Torso
    const torso = new THREE.Mesh(new THREE.SphereGeometry(isReindeer ? 0.46 : 0.34, 12, 10), coatM);
    torso.scale.set(0.86, 0.85, isReindeer ? 1.45 : 1.35);
    torso.position.set(0, hipY + 0.14, 0);
    torso.castShadow = true;
    body.add(torso);

    // Head
    const head = new THREE.Mesh(new THREE.SphereGeometry(isReindeer ? 0.28 : 0.27, 12, 10), coatM);
    head.position.set(0, hipY + (isReindeer ? 0.62 : 0.44), isReindeer ? 0.56 : 0.42);
    head.castShadow = true;
    body.add(head);

    // Eyes & Nose
    const eyeGeo = new THREE.SphereGeometry(0.038, 6, 6);
    const eL = new THREE.Mesh(eyeGeo, M.charDark);
    eL.position.set(-0.12, head.position.y + 0.06, head.position.z + 0.2);
    const eR = new THREE.Mesh(eyeGeo, M.charDark);
    eR.position.set(0.12, head.position.y + 0.06, head.position.z + 0.2);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), M.charDark);
    nose.position.set(0, head.position.y - 0.02, head.position.z + 0.26);
    body.add(eL, eR, nose);

    if (isReindeer) {
      const chest = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), maneM);
      chest.position.set(0, hipY + 0.26, 0.36);
      body.add(chest);
      const antMat = mat(0x8c6d46);
      for (const side of [-1, 1]) {
        const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.48, 6), antMat);
        ant.position.set(side * 0.16, head.position.y + 0.36, head.position.z - 0.04);
        ant.rotation.z = side * -0.35;
        ant.rotation.x = -0.25;
        body.add(ant);
      }
    } else {
      // Fox Ears & Bushy Tail
      const earGeo = new THREE.ConeGeometry(0.1, 0.24, 5);
      const earL = new THREE.Mesh(earGeo, coatM);
      earL.position.set(-0.15, head.position.y + 0.24, head.position.z);
      const earR = new THREE.Mesh(earGeo, coatM);
      earR.position.set(0.15, head.position.y + 0.24, head.position.z);
      const tail = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), coatM);
      tail.scale.set(0.75, 0.75, 1.65);
      tail.position.set(0, hipY + 0.18, -0.58);
      tail.rotation.x = 0.35;
      body.add(earL, earR, tail);
    }

    g.userData.parts = parts;
    return g;
  }

  function buildPolarBear3D() {
    const g = new THREE.Group();
    const bearM = mat(0xf6fafe);
    const makeBear = (sc) => {
      const b = new THREE.Group();
      const torso = new THREE.Mesh(new THREE.SphereGeometry(0.65, 14, 12), bearM);
      torso.scale.set(0.95, 0.88, 1.35);
      torso.position.y = 0.72;
      torso.castShadow = true;
      b.add(torso);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 10), bearM);
      head.position.set(0, 1.05, 0.78);
      head.castShadow = true;
      b.add(head);
      const snout = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), bearM);
      snout.position.set(0, 0.98, 1.12);
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), M.charDark);
      nose.position.set(0, 1.02, 1.28);
      const earGeo = new THREE.SphereGeometry(0.11, 8, 8);
      const eL = new THREE.Mesh(earGeo, bearM);
      eL.position.set(-0.26, 1.36, 0.72);
      const eR = new THREE.Mesh(earGeo, bearM);
      eR.position.set(0.26, 1.36, 0.72);
      b.add(snout, nose, eL, eR);
      for (const [lx, lz] of [[-0.36, 0.48], [0.36, 0.48], [-0.36, -0.46], [0.36, -0.46]]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.56, 8), bearM);
        leg.position.set(lx, 0.28, lz);
        leg.castShadow = true;
        b.add(leg);
      }
      b.scale.setScalar(sc);
      return b;
    };
    const mom = makeBear(1.0);
    const cub = makeBear(0.55);
    cub.position.set(-1.35, 0, 0.55);
    cub.rotation.y = 0.4;
    g.add(mom, cub);
    g.rotation.y = -0.7;
    return g;
  }

  function buildSeal3D() {
    const g = new THREE.Group();
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.16, 8, 20), M.iceSea);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.08;
    const pool = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.12, 18), M.oceanBlue);
    pool.position.y = 0.04;
    g.add(rim, pool);

    const sealBody = new THREE.Group();
    const sealM = mat(0x9fb0bc);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), sealM);
    head.position.y = 0.34;
    head.castShadow = true;
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), mat(0xe6edf2));
    muzzle.position.set(0, 0.28, 0.34);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), M.charDark);
    nose.position.set(0, 0.33, 0.54);
    const eyeGeo = new THREE.SphereGeometry(0.055, 6, 6);
    const eL = new THREE.Mesh(eyeGeo, M.charDark);
    eL.position.set(-0.18, 0.42, 0.34);
    const eR = new THREE.Mesh(eyeGeo, M.charDark);
    eR.position.set(0.18, 0.42, 0.34);
    sealBody.add(head, muzzle, nose, eL, eR);
    g.add(sealBody);
    g.userData.sealBody = sealBody;
    return g;
  }

  function buildTern3D() {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), M.whiteFluff);
    body.scale.set(0.85, 0.85, 1.4);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), M.whiteFluff);
    head.position.set(0, 0.22, 0.36);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.23, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), M.charDark);
    cap.position.copy(head.position);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.28, 6), M.dasanRed);
    beak.rotation.x = Math.PI / 2;
    beak.position.set(0, 0.2, 0.64);

    const wingGeo = new THREE.BoxGeometry(0.85, 0.05, 0.28);
    const wingL = new THREE.Mesh(wingGeo, M.whiteFluff);
    wingL.position.set(-0.55, 0.1, 0);
    const wingR = new THREE.Mesh(wingGeo, M.whiteFluff);
    wingR.position.set(0.55, 0.1, 0);
    g.add(body, head, cap, beak, wingL, wingR);
    g.position.y = 2.0;
    g.userData.wings = [wingL, wingR];
    return g;
  }

  function buildDasanStationProp() {
    const g = new THREE.Group();
    // 2-story cozy red/white Dasan Station building
    const base = new THREE.Mesh(new THREE.BoxGeometry(7.6, 2.9, 4.4), M.dasanWall);
    base.position.set(0, 1.45, 0);
    base.castShadow = true;
    base.receiveShadow = true;
    g.add(base);

    // Dark brown wall foundation & trim frame
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(7.76, 0.24, 4.56), M.wallTrim);
    plinth.position.set(0, 0.12, 0);
    g.add(plinth);

    // Red vertical cladding panels
    const sideL = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.86, 4.48), M.dasanRed);
    sideL.position.set(-2.6, 1.45, 0);
    const sideR = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.86, 4.48), M.dasanRed);
    sideR.position.set(2.6, 1.45, 0);
    g.add(sideL, sideR);

    // Snow-topped Gable Roof
    const roof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 1.9, 4), M.snowSlope);
    roof.rotation.y = Math.PI / 4;
    roof.scale.set(1.06, 1, 0.65);
    roof.position.set(0, 3.85, 0);
    roof.castShadow = true;
    g.add(roof);

    // Cozy Chimney Vent on Roof
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.9, 0.45), M.wallTrim);
    chimney.position.set(-1.9, 4.1, -0.4);
    g.add(chimney);

    // Front Door + Stairs Porch
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.78, 0.14), M.wallTrim);
    doorFrame.position.set(0, 0.9, 2.21);
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.62, 0.18), M.woodDark);
    door.position.set(0, 0.86, 2.24);
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.18, 0.65), M.woodPier);
    step.position.set(0, 0.09, 2.52);
    g.add(doorFrame, door, step);

    // Station Name Plaque above door
    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(2.2, 0.56, 0.08),
      new THREE.MeshStandardMaterial({ map: makeSignTexture('대한민국 극지연구소', '다산과학기지', '#C9443A'), roughness: 0.65 })
    );
    plaque.position.set(0, 2.25, 2.26);
    g.add(plaque);

    // Framed Glowing Windows
    const winMat = mat(0xbbe3f5, { emissive: 0xffd27a, emissiveIntensity: 0.22 });
    for (const wx of [-2.5, 2.5]) {
      for (const wy of [1.15, 2.25]) {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.78, 0.12), M.wallTrim);
        frame.position.set(wx, wy, 2.24);
        const wMesh = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.62, 0.16), winMat);
        wMesh.position.set(wx, wy, 2.26);
        g.add(frame, wMesh);
      }
    }
    g.userData.winMat = winMat;

    // Korean Taegeukgi Flag on Roof Pole
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.0, 8), M.stoneGray);
    pole.position.set(2.2, 4.7, 0.8);
    const flag = new THREE.Mesh(
      new THREE.PlaneGeometry(1.3, 0.88, 6, 2),
      new THREE.MeshStandardMaterial({ map: makeTaegeukTexture(), side: THREE.DoubleSide, roughness: 0.68 })
    );
    flag.position.set(2.88, 5.2, 0.8);
    g.add(pole, flag);
    g.userData.flag = flag;
    return g;
  }

  class ArcticWorld3D {
    constructor(canvas) {
      this.canvas = canvas;
      this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      this.renderer.outputEncoding = THREE.sRGBEncoding;

      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color(0xcce7f4);
      this.scene.fog = new THREE.FogExp2(0xd8eef9, 0.0085);

      this.camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.3, 340);
      this.camTarget = new THREE.Vector3(20, 0, 17);
      this.camZoom = 1.0;
      this.camTargetZoom = 1.0;
      this.camYaw = 0;
      this.camTargetYaw = 0;
      this.camPitch = 0.62;
      this.camTargetPitch = 0.62;
      this.stepPuffs = [];
      this.stepPuffTimer = 0;
      this.lanternEmissives = [];
      this.windFlowers = [];
      this.starPoints = null;
      this.skyDome = null;

      // Global Cozy Lighting
      this.hemiLight = new THREE.HemisphereLight(0xf6fbff, 0x9cb9cb, 0.92);
      this.scene.add(this.hemiLight);

      this.sunLight = new THREE.DirectionalLight(0xfff6e5, 0.95);
      this.sunLight.position.set(40, 52, 34);
      this.sunLight.castShadow = true;
      this.sunLight.shadow.mapSize.set(1024, 1024);
      this.sunLight.shadow.camera.near = 5;
      this.sunLight.shadow.camera.far = 150;
      const d = 36;
      this.sunLight.shadow.camera.left = -d;
      this.sunLight.shadow.camera.right = d;
      this.sunLight.shadow.camera.top = d;
      this.sunLight.shadow.camera.bottom = -d;
      this.sunLight.shadow.bias = -0.0008;
      this.scene.add(this.sunLight);
      this.scene.add(this.sunLight.target);

      this.raycaster = new THREE.Raycaster();
      this.pointerNDC = new THREE.Vector2();
      this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

      this.hoveredNpcId = null;
      this.interactMeshes = []; // Outdoor interactive root groups
      this.indoorMeshes = [];   // Indoor interactive root groups
      this.interactLabels = []; // Outdoor label sprites for click pass-through
      this.indoorLabels = [];   // Indoor label sprites for click pass-through
      this.npcMap = new Map();
      this.indoorMap = new Map();
      this.labelMap = new Map();
      this.markerMap = new Map();
      this.rippleMesh = null;

      this.prologueGroup = new THREE.Group();
      this.introGroup = new THREE.Group();
      this.exploreGroup = new THREE.Group();
      this.indoorGroup = new THREE.Group();
      this.scene.add(this.prologueGroup, this.introGroup, this.exploreGroup, this.indoorGroup);

      this.auroraRibbons = [];
      this.clouds = [];
      this.snowPoints = null;
      this.diamondPoints = null;
      this.calvingMeshes = [];
      this.calvingBlockMesh = null;
      this.introBarrierMeshes = [];
      this.introFloeMeshes = [];
      this.introShardMeshes = [];
      this.lastMode = null;

      this.buildPrologueScene();
      this.buildIntroScene();
      this.buildExploreEnvironment();
      this.buildIndoorEnvironment();
      this.buildParticlesAndSky();
      this.handleResize();
    }

    handleResize() {
      const w = this.canvas.clientWidth || window.innerWidth;
      const h = this.canvas.clientHeight || window.innerHeight;
      this.renderer.setSize(w, h, false);
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
    }

    buildPrologueScene() {
      const pg = this.prologueGroup;
      // Cozy stylized Northern Hemisphere 3D Globe
      const oceanGlobe = new THREE.Mesh(new THREE.SphereGeometry(7.2, 28, 20), mat(0x7ac4e0, { roughness: 0.45 }));
      pg.add(oceanGlobe);

      // Polar Ice Cap (top of sphere)
      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(7.26, 24, 12, 0, Math.PI * 2, 0, 0.42),
        mat(0xf7fbff, { roughness: 0.65 })
      );
      pg.add(cap);

      // Helper to convert lat/lon -> 3D point on globe
      const latLonToVec = (latDeg, lonDeg, r = 7.36) => {
        const phi = ((90 - latDeg) * Math.PI) / 180;
        const theta = ((lonDeg + 180) * Math.PI) / 180;
        return new THREE.Vector3(
          -r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta)
        );
      };
      this.globeLatLon = latLonToVec;

      // Continents blobs (simplified cozy pastel blocks on sphere)
      const continentSpots = [
        [37, 127, 0.9, 0xf2aa88], // Korea
        [54, 102, 2.9, 0xcfdcbf], // Siberia / Asia
        [52, 24, 2.2, 0xc3d4ac],  // Europe
        [63, -152, 2.0, 0xe0dec0],// Alaska
        [74, -42, 1.4, 0xf2f7fa], // Greenland
      ];
      continentSpots.forEach(([lat, lon, sz, col]) => {
        const blob = new THREE.Mesh(new THREE.SphereGeometry(sz, 10, 8), mat(col, { roughness: 0.9 }));
        blob.position.copy(latLonToVec(lat, lon, 6.7));
        pg.add(blob);
      });

      // Arctic Circle 66.5°N glowing ring
      const circleR = 7.38 * Math.cos((66.55 * Math.PI) / 180);
      const circleY = 7.38 * Math.sin((66.55 * Math.PI) / 180);
      const arcticRing = new THREE.Mesh(new THREE.TorusGeometry(circleR, 0.07, 8, 48), mat(0x7f6cb8, { emissive: 0x5c4b96, emissiveIntensity: 0.3 }));
      arcticRing.rotation.x = Math.PI / 2;
      arcticRing.position.y = circleY;
      pg.add(arcticRing);

      // Arctic Route Ribbon: Busan -> Bering -> Siberia Coast -> Svalbard
      const routePts = [
        latLonToVec(35.1, 129.0, 7.45),
        latLonToVec(50.0, 156.0, 7.48),
        latLonToVec(66.2, -169.0, 7.48),
        latLonToVec(74.0, 110.0, 7.48),
        latLonToVec(78.9, 11.9, 7.45),
      ];
      const routeCurve = new THREE.CatmullRomCurve3(routePts);
      this.prologueRouteCurve = routeCurve;
      const tube = new THREE.Mesh(new THREE.TubeGeometry(routeCurve, 44, 0.1, 6, false), mat(0xd94b43, { emissive: 0xf7ce65, emissiveIntensity: 0.25 }));
      pg.add(tube);

      // Waypoint beacons
      for (const wp of [routePts[0], routePts[2], routePts[4]]) {
        const pin = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 10), mat(0xffd75e, { emissive: 0xd96b27, emissiveIntensity: 0.35 }));
        pin.position.copy(wp);
        pg.add(pin);
      }

      // Tiny 3D Araon sailing along the globe curve
      this.prologueShip = buildAraonShip3D(0.28);
      pg.add(this.prologueShip);
      this.prologueShipT = 0.02;
      this.prologueTargetT = 0.02;
    }

    setPrologueStop(stopIdx) {
      const targets = [0.02, 0.48, 0.96];
      this.prologueTargetT = targets[Math.min(2, Math.max(0, stopIdx))];
    }

    buildIntroScene() {
      const ig = this.introGroup;
      // Wide Arctic Sea Floor
      const sea = new THREE.Mesh(new THREE.PlaneGeometry(90, 120, 18, 22), M.oceanIntro);
      sea.rotation.x = -Math.PI / 2;
      sea.receiveShadow = true;
      ig.add(sea);
      this.introSeaGeo = sea.geometry;

      // 3D RV Araon Ship
      this.introShip = buildAraonShip3D(1.1);
      ig.add(this.introShip);

      // Arrival Pier at far northern end (-Z)
      const arrivalPier = new THREE.Group();
      const snowCoast = new THREE.Mesh(new THREE.BoxGeometry(50, 1.4, 8), M.snow);
      snowCoast.position.set(0, 0.5, -36);
      const woodDock = new THREE.Mesh(new THREE.BoxGeometry(8, 0.45, 4.2), M.woodPier);
      woodDock.position.set(0, 0.35, -30.5);
      arrivalPier.add(snowCoast, woodDock);
      ig.add(arrivalPier);
      this.introArrivalPier = arrivalPier;
    }

    buildExploreEnvironment() {
      const eg = this.exploreGroup;
      // Wide Ocean Base (full 360° surrounding Arctic sea!)
      const ocean = new THREE.Mesh(new THREE.CircleGeometry(150, 48), M.oceanBlue);
      ocean.rotation.x = -Math.PI / 2;
      ocean.position.set(46, -0.32, 17);
      ocean.receiveShadow = true;
      eg.add(ocean);

      // 360° Gradient Sky Dome + Starfield (so looking at horizon from any 360° angle looks rich!)
      const skyGeo = new THREE.SphereGeometry(165, 24, 14);
      const posAttr = skyGeo.attributes.position;
      const cols = new Float32Array(posAttr.count * 3);
      skyGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
      this.skyDome = new THREE.Mesh(
        skyGeo,
        new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false })
      );
      this.skyDome.position.set(46, 0, 17);
      eg.add(this.skyDome);

      const starCount = 160;
      const sPos = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = 0.12 + Math.random() * 1.05;
        const sr = 148;
        sPos[i * 3] = 46 + Math.cos(theta) * Math.cos(phi) * sr;
        sPos[i * 3 + 1] = Math.sin(phi) * sr;
        sPos[i * 3 + 2] = 17 + Math.sin(theta) * Math.cos(phi) * sr;
      }
      const starGeo = new THREE.BufferGeometry();
      starGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
      this.starPoints = new THREE.Points(
        starGeo,
        new THREE.PointsMaterial({ color: 0xfff8d6, size: 1.05, transparent: true, opacity: 0.9, fog: false })
      );
      this.starPoints.visible = false;
      eg.add(this.starPoints);

      // 360° Distant Svalbard Fjord Mountains & Icebergs around Horizon
      const fjordPeakMat = smoothMat(0xdbeaf4, { roughness: 0.9 });
      const fjordRockMat = mat(0x93a8b8, { roughness: 0.88 });
      const ringAngles = 14;
      for (let i = 0; i < ringAngles; i++) {
        const ang = (i / ringAngles) * Math.PI * 2;
        const rx = 46 + Math.cos(ang) * 74;
        const rz = 17 + Math.sin(ang) * 44;
        // Skip direct front harbor approach slightly so pier sea lane stays open, add smaller icebergs there instead
        if (Math.sin(ang) > 0.65 && Math.cos(ang) < 0.25) {
          const berg = new THREE.Mesh(new THREE.ConeGeometry(2.2 + (i % 2), 2.8, 5), M.glacierBlue);
          berg.position.set(rx, 0.9, rz);
          eg.add(berg);
          continue;
        }
        const h = 7.5 + (i % 3) * 3.8;
        const w = 8.5 + (i % 4) * 2.2;
        const mtnBase = new THREE.Mesh(new THREE.ConeGeometry(w, h, 7), i % 2 === 0 ? fjordPeakMat : fjordRockMat);
        mtnBase.position.set(rx, h * 0.38 - 0.5, rz);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(w * 0.52, h * 0.45, 7), M.whiteFluff);
        cap.position.set(rx, h * 0.66 - 0.5, rz);
        eg.add(mtnBase, cap);
      }

      // Zone 1 Wood Plank Pier + Pilings, Bollards & Safety Fence/Buoy
      const pier = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.52, 6.4), M.woodPier);
      pier.position.set(to3D(430), -0.05, to3D(528));
      pier.receiveShadow = true;
      eg.add(pier);
      for (const [bx, bz] of [[340, 445], [340, 610], [520, 445], [520, 610]]) {
        const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.55, 8), M.woodDark);
        bollard.position.set(to3D(bx), 0.35, to3D(bz));
        bollard.castShadow = true;
        eg.add(bollard);
      }
      const buoy = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.08, 8, 16), M.orangeAccent);
      buoy.position.set(to3D(525), 0.52, to3D(585));
      eg.add(buoy);

      // Docked 3D Araon on the left of Zone 1 Pier!
      this.dockedAraon = buildAraonShip3D(1.55);
      this.dockedAraon.position.set(to3D(270), -0.08, to3D(335));
      this.dockedAraon.rotation.y = Math.PI * 0.88;
      eg.add(this.dockedAraon);

      // Main Snow Landmass (Zones 1-3 upper & middle plateau)
      const snowLand = new THREE.Mesh(new THREE.BoxGeometry(72, 0.6, 23.2), M.snow);
      snowLand.position.set(to3D(1570), -0.28, to3D(480));
      snowLand.receiveShadow = true;
      eg.add(snowLand);

      // Subtle Snow Coastline Rim & Gentle Path connecting Pier -> Basecamp -> Tundra
      const coastRim = new THREE.Mesh(new THREE.BoxGeometry(72.2, 0.16, 0.5), M.snowSlope);
      coastRim.position.set(to3D(1570), -0.02, to3D(826));
      eg.add(coastRim);
      const pathBoard = new THREE.Mesh(new THREE.BoxGeometry(40, 0.09, 2.5), M.snowSlope);
      pathBoard.position.set(to3D(1080), 0.04, to3D(535));
      pathBoard.receiveShadow = true;
      eg.add(pathBoard);

      // Zone Ground Title Plaques (matching 2D cozy readability!)
      const addZonePlaque = (wx, wz, title) => {
        const sp = makeLabelSprite(title, 'rgba(244, 249, 253, 0.9)', '#7FA2B8', '#4A6274');
        sp.scale.set(4.1, 0.72, 1);
        sp.position.set(to3D(wx), 0.36, to3D(wz));
        eg.add(sp);
      };
      addZonePlaque(430, 622, '⚓ 뉘올레순 연구 항구');
      addZonePlaque(1320, 622, '🇰🇷 다산과학기지 광장');
      addZonePlaque(2050, 665, '🏔️ 툰드라 · 해빙 · 빙하 필드');

      // Zone 2 Container Research Lab (Ribbed Metal Container + Door + Window + KOPRI Sign)
      const containerLab = new THREE.Group();
      const cBox = new THREE.Mesh(new THREE.BoxGeometry(7.4, 2.15, 4.0), M.dasanRed);
      cBox.position.y = 1.075;
      cBox.castShadow = true;
      cBox.receiveShadow = true;
      containerLab.add(cBox);
      for (let rx = -3.2; rx <= 3.2; rx += 0.65) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.05, 4.06), M.parkaCaptain);
        rib.position.set(rx, 1.075, 0);
        containerLab.add(rib);
      }
      const containerRoof = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.25, 4.2), M.snowSlope);
      containerRoof.position.y = 2.22;
      const cDoor = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.6, 0.14), M.containerBlue);
      cDoor.position.set(-1.9, 0.85, 2.02);
      const cWinFrame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.85, 0.14), M.wallTrim);
      cWinFrame.position.set(1.6, 1.2, 2.02);
      const cWin = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.66, 0.18), mat(0xaee1f7, { emissive: 0xffd27a, emissiveIntensity: 0.22 }));
      cWin.position.set(1.6, 1.2, 2.03);
      const cSign = new THREE.Mesh(
        new THREE.BoxGeometry(2.1, 0.56, 0.08),
        new THREE.MeshStandardMaterial({ map: makeSignTexture('KOPRI 연구 컨테이너', '장비·분석 지원동', '#3A6B8C'), roughness: 0.65 })
      );
      cSign.position.set(-0.1, 1.55, 2.05);
      containerLab.add(containerRoof, cDoor, cWinFrame, cWin, cSign);
      containerLab.position.set(to3D(1078), 0, to3D(268));
      eg.add(containerLab);

      this.dasanBuilding = buildDasanStationProp();
      this.dasanBuilding.position.set(to3D(1345), 0, to3D(248));
      eg.add(this.dasanBuilding);

      // Cozy Snowman
      const smBase = new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 10), smoothMat(0xfafcff));
      smBase.position.set(to3D(1495), 0.45, to3D(380));
      const smHead = new THREE.Mesh(new THREE.SphereGeometry(0.38, 14, 10), smoothMat(0xfafcff));
      smHead.position.set(to3D(1495), 1.15, to3D(380));
      const smScarf = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.08, 8, 16), smoothMat(0xd35143));
      smScarf.rotation.x = Math.PI / 2;
      smScarf.position.set(to3D(1495), 0.88, to3D(380));
      eg.add(smBase, smHead, smScarf);

      // ACNH-Style Cozy Polar Cedar Trees, Snow Hills & Warm Camp Lanterns!
      const buildCozyTree = (tx, tz, sc = 1.0) => {
        const tg = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.9, 8), M.woodDark);
        trunk.position.y = 0.45;
        trunk.castShadow = true;
        const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.3, 10), smoothMat(0x5f8f69));
        c1.position.y = 1.35;
        c1.castShadow = true;
        const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.72, 1.05, 10), smoothMat(0x74a379));
        c2.position.y = 2.05;
        const snowCap = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.6, 10), smoothMat(0xf4f9fd));
        snowCap.position.y = 2.5;
        tg.add(trunk, c1, c2, snowCap);
        tg.position.set(to3D(tx), 0, to3D(tz));
        tg.scale.setScalar(sc);
        eg.add(tg);
      };
      for (const [tx, tz, sc] of [[860, 210, 1.05], [1640, 190, 1.15], [1780, 240, 0.92], [2240, 210, 1.0], [720, 260, 0.9]]) {
        buildCozyTree(tx, tz, sc);
      }

      // Warm Wooden Supply Crates next to KOPRI Container
      for (const [cx, cz, s] of [[935, 315, 0.62], [958, 330, 0.45]]) {
        const crate = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), M.woodPier);
        crate.position.set(to3D(cx), s / 2, to3D(cz));
        crate.castShadow = true;
        eg.add(crate);
      }

      // Warm Glowing Camp Lanterns along Zone 1 -> Zone 2 -> Zone 3 path!
      const lanternMat = mat(0xffe799, { emissive: 0xffc65c, emissiveIntensity: 0.45 });
      this.lanternEmissives.push(lanternMat);
      for (const [lx, lz] of [[575, 485], [900, 485], [1245, 485], [1485, 485], [1740, 485]]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.45, 7), M.woodDark);
        post.position.set(to3D(lx), 0.72, to3D(lz));
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.08), M.woodDark);
        arm.position.set(to3D(lx) + 0.14, 1.4, to3D(lz));
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), lanternMat);
        bulb.position.set(to3D(lx) + 0.25, 1.25, to3D(lz));
        eg.add(post, arm, bulb);
      }

      // Zone 3 Tundra Hills (Warm pastel green/ochre mounds)
      const tundraDisc = new THREE.Mesh(new THREE.CylinderGeometry(7.2, 7.6, 0.22, 24), smoothMat(0x9cb16b));
      tundraDisc.scale.set(1.32, 1, 0.92);
      tundraDisc.position.set(to3D(2050), 0.02, to3D(410));
      tundraDisc.receiveShadow = true;
      eg.add(tundraDisc);

      // Decorative Swaying 3D Arctic Wildflowers across the Tundra
      for (const [fx, fz, col] of [[1900, 460, 0xb88be6], [2090, 470, 0xf7db6d], [2180, 385, 0xb88be6], [1980, 355, 0xf7db6d], [2255, 445, 0xb88be6]]) {
        const fg = new THREE.Group();
        const leaf = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.06, 8), M.tundraDark);
        const bud = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), smoothMat(col));
        bud.position.y = 0.14;
        fg.add(leaf, bud);
        fg.position.set(to3D(fx), 0.14, to3D(fz));
        eg.add(fg);
        this.windFlowers.push({ mesh: fg, phase: fx * 0.05 });
      }

      // 3D Snow Footstep Puff Pool
      for (let i = 0; i < 16; i++) {
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(0.15, 8, 6),
          new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 })
        );
        puff.visible = false;
        eg.add(puff);
        this.stepPuffs.push({ mesh: puff, age: 1, maxAge: 0.55 });
      }

      // Boulders
      for (const [bx, bz, br] of [[1890, 248, 0.9], [2325, 228, 1.0]]) {
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(br, 0), M.stoneGray);
        rock.scale.set(1.2, 0.72, 1);
        rock.position.set(to3D(bx), br * 0.45, to3D(bz));
        rock.castShadow = true;
        eg.add(rock);
      }

      // Zone 3 Southern Sea Ice Shelf with Teal Base Rim
      const seaIceRim = new THREE.Mesh(new THREE.BoxGeometry(17.1, 0.28, 9.1), M.glacierDeep);
      seaIceRim.position.set(to3D(2180), -0.22, to3D(800));
      const seaIce = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.48, 8.8), M.iceSea);
      seaIce.position.set(to3D(2180), -0.05, to3D(800));
      seaIce.receiveShadow = true;
      eg.add(seaIceRim, seaIce);

      // Zone 3 Eastern Towering Faceted Blue Glaciers!
      const glacierSpecs = [
        [2620, 260, 4.2, 5.2],
        [2680, 420, 4.8, 6.4],
        [2640, 590, 4.5, 5.6],
        [2540, 200, 3.4, 3.8],
      ];
      glacierSpecs.forEach(([gx, gz, gw, gh], idx) => {
        const gMesh = new THREE.Mesh(new THREE.ConeGeometry(gw, gh, 5), idx % 2 === 0 ? M.glacierBlue : M.glacierDeep);
        gMesh.position.set(to3D(gx), gh * 0.42, to3D(gz));
        gMesh.rotation.y = idx * 0.6;
        gMesh.castShadow = true;
        gMesh.receiveShadow = true;
        eg.add(gMesh);
      });

      // Calving Ice Block that shakes & splashes down
      this.calvingBlockMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 0), M.glacierBlue);
      this.calvingBlockMesh.position.set(to3D(2530), 2.4, to3D(610));
      this.calvingBlockMesh.visible = false;
      eg.add(this.calvingBlockMesh);

      // Click target ground ripple ring
      this.rippleMesh = new THREE.Mesh(
        new THREE.RingGeometry(0.25, 0.42, 20),
        new THREE.MeshBasicMaterial({ color: 0xffd75e, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
      );
      this.rippleMesh.rotation.x = -Math.PI / 2;
      this.rippleMesh.position.y = 0.08;
      this.rippleMesh.visible = false;
      eg.add(this.rippleMesh);
    }

    buildIndoorEnvironment() {
      const ig = this.indoorGroup;
      // 1F Lab Floor (tiled blue lab base + warm research area rug + trim border)
      const floor1Rim = new THREE.Mesh(new THREE.BoxGeometry(31.5, 0.44, 12.0), M.wallTrim);
      floor1Rim.position.set(to3D(580), -0.24, to3D(575));
      const floor1 = new THREE.Mesh(new THREE.BoxGeometry(31, 0.4, 11.5), M.labFloor);
      floor1.position.set(to3D(580), -0.18, to3D(575));
      floor1.receiveShadow = true;
      const labRug = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.05, 5.2), mat(0xf6eab9, { roughness: 0.9 }));
      labRug.position.set(to3D(610), 0.03, to3D(575));
      labRug.receiveShadow = true;
      ig.add(floor1Rim, floor1, labRug);

      // 2F Warm Wood Research Support Floor (raised for clear 3D dollhouse split!)
      const floor2Rim = new THREE.Mesh(new THREE.BoxGeometry(31.5, 0.44, 8.1), M.wallTrim);
      floor2Rim.position.set(to3D(580), 0.72, to3D(275));
      const floor2 = new THREE.Mesh(new THREE.BoxGeometry(31, 0.4, 7.6), M.supportFloor);
      floor2.position.set(to3D(580), 0.77, to3D(275));
      floor2.receiveShadow = true;
      const loungeRug = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.05, 3.8), mat(0xebd4b0, { roughness: 0.92 }));
      loungeRug.position.set(to3D(410), 0.98, to3D(285));
      ig.add(floor2Rim, floor2, loungeRug);

      // 2F Front Glass/Wood Railing overlooking 1F Lab
      const railBar = new THREE.Mesh(new THREE.BoxGeometry(24.2, 0.14, 0.16), M.woodDark);
      railBar.position.set(to3D(490), 1.5, to3D(398));
      ig.add(railBar);
      for (let px = -11.5; px <= 11.5; px += 2.3) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.56, 0.14), M.woodDark);
        post.position.set(to3D(490) + px, 1.24, to3D(398));
        ig.add(post);
      }

      // Back Wall + Side Walls + Crisp Dark Wood Top Trim (grouped for 360° cutaway view!)
      this.indoorBackGroup = new THREE.Group();
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(31.4, 4.4, 0.5), M.wallBeige);
      backWall.position.set(to3D(580), 2.0, to3D(145));
      backWall.receiveShadow = true;
      const backTrim = new THREE.Mesh(new THREE.BoxGeometry(31.6, 0.24, 0.62), M.wallTrim);
      backTrim.position.set(to3D(580), 4.28, to3D(145));
      this.indoorBackGroup.add(backWall, backTrim);

      // 2F Arctic Sky Decorative Windows on Back Wall
      for (const wx of [220, 955]) {
        const wFrame = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.35, 0.14), M.wallTrim);
        wFrame.position.set(to3D(wx), 2.65, to3D(153));
        const wGlass = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.05, 0.18), mat(0x98d4ef, { emissive: 0x86c8e8, emissiveIntensity: 0.2 }));
        wGlass.position.set(to3D(wx), 2.65, to3D(154));
        this.indoorBackGroup.add(wFrame, wGlass);
      }
      ig.add(this.indoorBackGroup);

      this.indoorLeftGroup = new THREE.Group();
      const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.5, 4.4, 20), M.wallBeige);
      sideL.position.set(to3D(120), 2.0, to3D(435));
      const sideLTrim = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.24, 20.2), M.wallTrim);
      sideLTrim.position.set(to3D(120), 4.28, to3D(435));
      this.indoorLeftGroup.add(sideL, sideLTrim);

      this.indoorRightGroup = new THREE.Group();
      const sideR = sideL.clone();
      sideR.position.set(to3D(1045), 2.0, to3D(435));
      const sideRTrim = sideLTrim.clone();
      sideRTrim.position.set(to3D(1045), 4.28, to3D(435));
      this.indoorRightGroup.add(sideR, sideRTrim);
      ig.add(this.indoorLeftGroup, this.indoorRightGroup);

      // Wooden Staircase connecting 1F <-> 2F cleanly on right side
      for (let s = 0; s < 7; s++) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 0.95), M.woodPier);
        step.position.set(to3D(965), 0.1 + s * 0.13, to3D(445 - s * 22));
        step.castShadow = true;
        ig.add(step);
      }

      // Plush L-Red Sofa + Cream Cushion on 2F
      const sofaGroup = new THREE.Group();
      const sofaBase = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.65, 1.35), M.dasanRed);
      sofaBase.position.y = 0.34;
      const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.65, 0.34), M.dasanRed);
      sofaBack.position.set(0, 0.72, -0.5);
      const cushion = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 0.9), mat(0xfff5de));
      cushion.position.set(0, 0.7, 0.08);
      sofaGroup.add(sofaBase, sofaBack, cushion);
      sofaGroup.position.set(to3D(222), 0.97, to3D(228));
      sofaGroup.castShadow = true;
      ig.add(sofaGroup);

      // Floor Section Plaques Indoors
      const sign1F = makeLabelSprite('🔬 1층 습식 · 건식 실험실', '#EAF4FA', '#5E8CA8', '#2C4B60');
      sign1F.scale.set(4.6, 0.72, 1);
      sign1F.position.set(to3D(235), 0.32, to3D(695));
      const sign2F = makeLabelSprite('🧭 2층 연구 지원실 · 생활 공간', '#FBF4E4', '#9A7D56', '#564126');
      sign2F.scale.set(4.8, 0.72, 1);
      sign2F.position.set(to3D(245), 1.35, to3D(355));
      ig.add(sign1F, sign2F);

      // Indoor ripple
      this.indoorRipple = this.rippleMesh.clone();
      ig.add(this.indoorRipple);
    }

    buildParticlesAndSky() {
      // Fluffy Low-Poly 3D Clouds drifting across Zone 1-3
      for (let i = 0; i < 8; i++) {
        const cg = new THREE.Group();
        const cM = mat(0xffffff, { roughness: 0.95 });
        for (const [ox, oy, r] of [[-0.9, 0, 0.9], [0, 0.3, 1.2], [1.0, 0, 0.85]]) {
          const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 1), cM);
          puff.position.set(ox, oy, 0);
          cg.add(puff);
        }
        cg.position.set(6 + i * 11, 14.5 + (i % 3) * 1.4, 4 + (i % 4) * 5.5);
        this.exploreGroup.add(cg);
        this.clouds.push({ mesh: cg, speed: 0.35 + (i % 3) * 0.12 });
      }

      // Lightweight Snow Particles (shared buffer geometry)
      const count = 180;
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = Math.random() * 94;
        pos[i * 3 + 1] = Math.random() * 14;
        pos[i * 3 + 2] = Math.random() * 35;
      }
      const sGeo = new THREE.BufferGeometry();
      sGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      this.snowPoints = new THREE.Points(
        sGeo,
        new THREE.PointsMaterial({ color: 0xffffff, size: 0.26, transparent: true, opacity: 0.82 })
      );
      this.exploreGroup.add(this.snowPoints);

      // Diamond Dust Sparkling Ice Crystals ('normal' freezing clear weather)
      const dCount = 70;
      const dPos = new Float32Array(dCount * 3);
      for (let i = 0; i < dCount; i++) {
        dPos[i * 3] = 56 + Math.random() * 36;
        dPos[i * 3 + 1] = 0.6 + Math.random() * 6;
        dPos[i * 3 + 2] = 4 + Math.random() * 28;
      }
      const dGeo = new THREE.BufferGeometry();
      dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
      this.diamondPoints = new THREE.Points(
        dGeo,
        new THREE.PointsMaterial({ color: 0xdff8ff, size: 0.36, transparent: true, opacity: 0.9 })
      );
      this.exploreGroup.add(this.diamondPoints);

      // 3D Northern Sky Aurora Ribbons (visible in Polar Night!)
      const aurColors = [0x45f5b0, 0x8d7aff, 0x42e2d4];
      for (let i = 0; i < 3; i++) {
        const aGeo = new THREE.PlaneGeometry(54, 7.5, 24, 2);
        const aMat = new THREE.MeshBasicMaterial({
          color: aurColors[i],
          transparent: true,
          opacity: 0.34,
          side: THREE.DoubleSide,
          depthWrite: false,
        });
        const ribbon = new THREE.Mesh(aGeo, aMat);
        ribbon.position.set(46, 15.5 + i * 2.1, -6 - i * 3);
        ribbon.visible = false;
        this.exploreGroup.add(ribbon);
        this.auroraRibbons.push({ mesh: ribbon, baseGeo: aGeo, phase: i * 1.4 });
      }
    }

    syncEntities(npcs, indoorObjects, playerState) {
      // Build Player 3D Rig once
      if (!this.player3D) {
        this.player3D = buildHumanoidNPC(true, M.parkaRed, M.parkaRed, false);
        this.exploreGroup.add(this.player3D);
      }

      const SHORT_LABELS = {
        captain: '다산기지 대장님',
        tern: '북극제비갈매기',
        fox: '북극여우',
        saxifrage: '자주범의귀',
        willow: '북극버들',
        lichen: '지의류 이끼',
        seal: '고리무늬물범',
        bear: '북극곰 (100m 안전)',
        araonSign: '아라온호 안내판',
        drillSpot: '빙하 코어 시추',
        marineSpot: '해양 생물 채집 구멍',
        soilSpot: '영구동토층 시추',
        dasanDoor: '입장 ↑ 다산과학기지',
        radioSign: '라디오 사일런스',
        patternedGround: '툰드라 구조토',
        polarTentOrange: '극지 돔 텐트',
        polarTentYellow: '극지 돔 텐트',
        snowmobileSpot: '스노우모빌 (설상차)',
        vlbiDish: 'VLBI 전파망원경',
        radiosondeSpot: '라디오존데',
        triopsPool: '트리옵스 웅덩이',
        fossilStream: '적철석 · 화석 지대',
        reindeer: '스발바르 순록',
        freezer: '초저온 냉동고 (-80℃)',
        safetyGear: '안전 장비 거치대',
        microscopeBench: '실체 현미경 (미션 A)',
        gasAnalyzerBench: '온실가스 분석대 (미션 B)',
        dualClock: '서울 · 스발바르 시계',
        bedroomWindow: '침실 창문 (암막 커튼)',
        seaIceMonitor: '해빙 위성 지도 모니터',
        rooftopDome: '옥상 관측 돔',
        exitDoor: '🚪 기지 밖으로 나가기',
      };

      const attachLabel = (id, wx, baseY, wz, parentGroup, isDoor, isIndoor) => {
        const text = SHORT_LABELS[id];
        if (!text) return;
        const bg = isDoor ? '#F5DFC2' : isIndoor ? '#FFFDF6' : '#FFFDF7';
        const border = isDoor ? '#8A673F' : '#6A6256';
        const ink = isDoor ? '#543A1C' : '#35322C';
        const sp = makeLabelSprite(text, bg, border, ink);
        const offsetZ = id === 'polarTentOrange' || id === 'polarTentYellow' ? 1.68 : isDoor ? 0.52 : 1.08;
        sp.position.set(wx, baseY + (isDoor ? 0.38 : 0.36), wz + offsetZ);
        sp.userData.npcId = id;
        sp.userData.baseY = baseY + (isDoor ? 0.38 : 0.36);
        sp.userData.offsetZ = offsetZ;
        parentGroup.add(sp);
        this.labelMap.set(id, sp);
        if (isIndoor) this.indoorLabels.push(sp);
        else this.interactLabels.push(sp);
      };

      // Build Outdoor NPCs & Props
      if (this.npcMap.size === 0) {
        npcs.forEach((npc) => {
          const obj = this.createPropOrNpcMesh(npc, false);
          obj.position.set(to3D(npc.x), 0, to3D(npc.y));
          obj.userData.npcId = npc.id;
          this.exploreGroup.add(obj);
          this.npcMap.set(npc.id, obj);
          this.interactMeshes.push(obj);
          attachLabel(npc.id, to3D(npc.x), 0, to3D(npc.y), this.exploreGroup, !!npc.isDoor, false);

          if (!npc.isDoor) {
            const marker = this.createMarkerSphere();
            marker.position.set(to3D(npc.x), obj.userData.markerHeight || 2.3, to3D(npc.y));
            this.exploreGroup.add(marker);
            this.markerMap.set(npc.id, marker);
          }
        });
      }

      // Build Indoor Objects
      if (this.indoorMap.size === 0) {
        indoorObjects.forEach((objData) => {
          const obj = this.createPropOrNpcMesh(objData, true);
          const floorY = objData.y < 360 ? 0.98 : 0.02;
          obj.position.set(to3D(objData.x), floorY, to3D(objData.y));
          obj.userData.npcId = objData.id;
          this.indoorGroup.add(obj);
          this.indoorMap.set(objData.id, obj);
          this.indoorMeshes.push(obj);
          attachLabel(objData.id, to3D(objData.x), floorY, to3D(objData.y), this.indoorGroup, !!objData.isExitDoor, true);

          if (!objData.isExitDoor) {
            const marker = this.createMarkerSphere();
            marker.position.set(to3D(objData.x), floorY + (obj.userData.markerHeight || 2.1), to3D(objData.y));
            this.indoorGroup.add(marker);
            this.markerMap.set(objData.id, marker);
          }
        });
      }

      // Sync Player Position & Walk Animation
      const p3 = this.player3D;
      const targetParent = playerState.isIndoor ? this.indoorGroup : this.exploreGroup;
      if (p3.parent !== targetParent) targetParent.add(p3);
      const py = playerState.isIndoor && playerState.y < 380 ? 0.98 : playerState.isIndoor ? 0.02 : 0;
      p3.position.set(to3D(playerState.x), py, to3D(playerState.y));
      const targetYaw =
        playerState.facingAngle !== undefined
          ? playerState.facingAngle
          : { down: 0, right: Math.PI / 2, up: Math.PI, left: -Math.PI / 2 }[playerState.dir] ?? 0;
      let diff = ((targetYaw - p3.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      p3.rotation.y += diff * 0.24;

      const pp = p3.userData.parts;
      if (pp) {
        const swing = playerState.moving ? Math.sin(playerState.walkCycle) * 0.55 : 0;
        pp.legL.rotation.x = swing;
        pp.legR.rotation.x = -swing;
        pp.armL.rotation.x = -swing * 0.7;
        pp.armR.rotation.x = swing * 0.7;
        pp.body.position.y = playerState.moving ? Math.abs(Math.sin(playerState.walkCycle)) * 0.08 : 0;
        if (pp.headlampSpot) {
          const night = playerState.season === 'polarNight';
          pp.headlampSpot.intensity = night ? 2.4 : 0;
          pp.headlampMesh.material.emissiveIntensity = night ? 1.0 : 0;
        }
      }

      // Cozy ACNH Snow Puff Footstep Trails while walking outdoors
      if (!playerState.isIndoor && playerState.moving && this.stepPuffs.length > 0) {
        this.stepPuffTimer += 0.016;
        if (this.stepPuffTimer >= 0.16) {
          this.stepPuffTimer = 0;
          const slot = this.stepPuffs.find((p) => p.age >= p.maxAge) || this.stepPuffs[0];
          slot.age = 0;
          slot.mesh.visible = true;
          slot.mesh.position.set(
            p3.position.x + (Math.random() - 0.5) * 0.25,
            0.12,
            p3.position.z + (Math.random() - 0.5) * 0.25
          );
          slot.mesh.scale.setScalar(0.8);
          slot.mesh.material.opacity = 0.65;
        }
      }
    }

    createMarkerSphere() {
      const m = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 12, 10),
        new THREE.MeshStandardMaterial({ color: 0xedd99a, emissive: 0xd9a838, emissiveIntensity: 0.3, roughness: 0.4 })
      );
      m.visible = false;
      return m;
    }

    createPropOrNpcMesh(npc, isIndoor) {
      const id = npc.id;
      if (id === 'captain') {
        const m = buildHumanoidNPC(false, M.parkaCaptain, M.containerBlue, true);
        m.userData.markerHeight = 2.4;
        return m;
      }
      if (id === 'tern') {
        const m = buildTern3D();
        m.userData.markerHeight = 2.9;
        return m;
      }
      if (id === 'fox') {
        const m = buildQuadrupedAnimal3D('fox');
        m.userData.markerHeight = 1.8;
        return m;
      }
      if (id === 'reindeer') {
        const m = buildQuadrupedAnimal3D('reindeer');
        m.userData.markerHeight = 2.2;
        return m;
      }
      if (id === 'seal') {
        const m = buildSeal3D();
        m.userData.markerHeight = 1.6;
        return m;
      }
      if (id === 'bear') {
        const m = buildPolarBear3D();
        m.userData.markerHeight = 2.6;
        return m;
      }
      if (id === 'saxifrage') {
        const g = new THREE.Group();
        const mound = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), M.tundraDark);
        mound.scale.set(1.2, 0.35, 1.1);
        g.add(mound);
        for (const [fx, fz] of [[-0.22, -0.1], [0.22, -0.14], [0, 0.2]]) {
          const fl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), M.purpleFlower);
          fl.position.set(fx, 0.28, fz);
          g.add(fl);
        }
        g.userData.markerHeight = 1.4;
        return g;
      }
      if (id === 'willow') {
        const g = new THREE.Group();
        const bush = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 6), M.tundraMoss);
        bush.scale.set(1.4, 0.35, 1.0);
        g.add(bush);
        const fluff1 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), M.whiteFluff);
        fluff1.position.set(-0.15, 0.26, 0);
        const fluff2 = fluff1.clone();
        fluff2.position.set(0.18, 0.24, 0.1);
        g.add(fluff1, fluff2);
        g.userData.markerHeight = 1.4;
        return g;
      }
      if (id === 'lichen') {
        const g = new THREE.Group();
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.65, 0), M.stoneGray);
        rock.scale.set(1.2, 0.45, 1.0);
        const patch = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), mat(0xc0d17b));
        patch.scale.set(1.3, 0.3, 1.1);
        patch.position.set(0, 0.28, 0);
        g.add(rock, patch);
        g.userData.markerHeight = 1.4;
        return g;
      }
      if (id === 'drillSpot') {
        const g = new THREE.Group();
        const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.12, 12), M.glacierDeep);
        g.add(hole);
        for (let a = 0; a < 3; a++) {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 6), M.orangeAccent);
          const ang = (a / 3) * Math.PI * 2;
          leg.position.set(Math.cos(ang) * 0.32, 0.65, Math.sin(ang) * 0.32);
          leg.rotation.z = Math.cos(ang) * 0.35;
          leg.rotation.x = -Math.sin(ang) * 0.35;
          g.add(leg);
        }
        const motor = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.42, 0.45), M.containerBlue);
        motor.position.y = 0.85;
        g.add(motor);
        g.userData.markerHeight = 1.9;
        return g;
      }
      if (id === 'marineSpot') {
        const g = new THREE.Group();
        const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.12, 16), M.oceanBlue);
        const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.38, 10), M.goldYellow);
        bucket.position.set(-0.7, 0.2, 0);
        g.add(hole, bucket);
        g.userData.markerHeight = 1.6;
        return g;
      }
      if (id === 'soilSpot') {
        const g = new THREE.Group();
        const mound = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.72, 0.14, 12), mat(0x9b7d61));
        const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.0, 6), M.woodDark);
        handle.position.set(0.1, 0.5, 0);
        handle.rotation.z = -0.35;
        g.add(mound, handle);
        g.userData.markerHeight = 1.7;
        return g;
      }
      if (id === 'vlbiDish') {
        const g = new THREE.Group();
        const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.5, 0.95, 10), M.stoneGray);
        ped.position.y = 0.48;
        ped.castShadow = true;
        const dishGroup = new THREE.Group();
        dishGroup.position.y = 1.1;
        const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.92, 14, 8, 0, Math.PI * 2, Math.PI * 0.65, Math.PI * 0.35), M.whiteFluff);
        bowl.rotation.x = -0.5;
        bowl.castShadow = true;
        const feed = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.8, 6), M.dasanRed);
        feed.position.set(0, 0.4, 0.25);
        feed.rotation.x = 0.5;
        dishGroup.add(bowl, feed);
        g.add(ped, dishGroup);
        g.userData.dish = dishGroup;
        g.userData.markerHeight = 2.4;
        return g;
      }
      if (id === 'radiosondeSpot') {
        const g = new THREE.Group();
        const pad = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 0.95), M.stoneGray);
        pad.position.y = 0.09;
        const balloonGroup = new THREE.Group();
        const balloon = new THREE.Mesh(new THREE.SphereGeometry(0.45, 12, 10), M.whiteFluff);
        balloon.position.y = 1.85;
        const box = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.22), M.orangeAccent);
        box.position.y = 0.95;
        const string = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 5), M.outlineInk);
        string.position.y = 1.05;
        balloonGroup.add(balloon, box, string);
        g.add(pad, balloonGroup);
        g.userData.balloon = balloonGroup;
        g.userData.markerHeight = 2.8;
        return g;
      }
      if (id === 'triopsPool') {
        const g = new THREE.Group();
        const pond = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.08, 16), M.tealPond);
        pond.scale.set(1.25, 1, 0.85);
        g.add(pond);
        g.userData.markerHeight = 1.4;
        return g;
      }
      if (id === 'fossilStream') {
        const g = new THREE.Group();
        const stream = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.08, 14), M.hematiteRed);
        stream.scale.set(1.3, 1, 0.72);
        const slab = new THREE.Mesh(new THREE.DodecahedronGeometry(0.58, 0), M.stoneGray);
        slab.scale.set(1.2, 0.45, 1);
        slab.position.set(0.65, 0.28, -0.25);
        g.add(stream, slab);
        g.userData.markerHeight = 1.5;
        return g;
      }
      if (id === 'patternedGround') {
        const g = new THREE.Group();
        for (const [ox, oz] of [[-0.5, 0], [0.5, 0.15], [0, -0.45]]) {
          const hex = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.5, 0.1, 6), M.tundraMoss);
          hex.position.set(ox, 0.05, oz);
          g.add(hex);
        }
        g.userData.markerHeight = 1.3;
        return g;
      }
      if (id === 'araonSign' || id === 'radioSign') {
        const g = new THREE.Group();
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.1, 8), M.woodDark);
        post.position.y = 0.55;
        const tex =
          id === 'araonSign'
            ? makeSignTexture('아라온호 정박지', '78° 55′ N 뉘올레순', '#D66558')
            : makeSignTexture('라디오 사일런스', 'Wi-Fi / BT OFF', '#3B5C78');
        const board = new THREE.Mesh(
          new THREE.BoxGeometry(1.65, 0.85, 0.1),
          new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })
        );
        board.position.y = 1.15;
        board.castShadow = true;
        g.add(post, board);
        g.userData.markerHeight = 2.1;
        return g;
      }
      if (id === 'snowmobileSpot') {
        const g = new THREE.Group();
        // Twin Yellow-Tipped Front Skis
        for (const sz of [-0.36, 0.36]) {
          const ski = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.07, 0.16), M.yellowTent);
          ski.position.set(0.75, 0.05, sz);
          const tip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.16), M.yellowTent);
          tip.position.set(1.22, 0.12, sz);
          tip.rotation.z = 0.5;
          g.add(ski, tip);
        }
        // Dark Rubber Caterpillar Track
        const track = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.28, 0.68), M.charDark);
        track.position.set(-0.25, 0.16, 0);
        // Sculpted Orange Hood & Padded Seat
        const hood = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.52, 0.86), M.orangeAccent);
        hood.position.set(0.32, 0.5, 0);
        hood.castShadow = true;
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.26, 0.64), M.charDark);
        seat.position.set(-0.35, 0.68, 0);
        // Handlebars & Blue Windshield
        const glass = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.44, 0.7), mat(0x9bd7f2, { roughness: 0.2 }));
        glass.position.set(0.55, 0.92, 0);
        glass.rotation.z = 0.35;
        const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.78, 8), M.stoneGray);
        bar.rotation.x = Math.PI / 2;
        bar.position.set(0.3, 0.9, 0);
        g.add(track, hood, seat, glass, bar);
        g.userData.markerHeight = 1.95;
        return g;
      }
      if (id === 'polarTentOrange' || id === 'polarTentYellow') {
        const g = new THREE.Group();
        const tentColor = id === 'polarTentOrange' ? M.orangeAccent : M.yellowTent;
        const r = id === 'polarTentOrange' ? 1.38 : 1.28;
        const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.02, r * 1.05, 0.14, 16), M.charDark);
        baseRing.position.y = 0.07;
        const dome = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), tentColor);
        dome.castShadow = true;
        // Arched Vestibule Doorway facing front (+Z)
        const doorArch = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.72, 10, 1, false, -Math.PI * 0.5, Math.PI), M.furTrim);
        doorArch.position.set(0, 0.36, r * 0.72);
        const stripe = new THREE.Mesh(new THREE.TorusGeometry(r * 0.99, 0.05, 6, 20, Math.PI), M.outlineInk);
        g.add(baseRing, dome, doorArch, stripe);
        g.userData.markerHeight = r + 0.9;
        return g;
      }
      if (id === 'dasanDoor') {
        const g = new THREE.Group();
        const hit = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.2, 12), new THREE.MeshBasicMaterial({ visible: false }));
        hit.position.y = 0.6;
        const matPad = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.1, 0.85), M.woodPier);
        matPad.position.y = 0.05;
        g.add(hit, matPad);
        g.userData.markerHeight = 1.5;
        return g;
      }

      // Rich Multi-Part Indoor Interactive Props!
      if (isIndoor) {
        const g = new THREE.Group();
        if (id === 'freezer') {
          const cabinet = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.5, 1.2), mat(0xe6eff6));
          cabinet.position.y = 0.75;
          cabinet.castShadow = true;
          const front = new THREE.Mesh(
            new THREE.PlaneGeometry(1.55, 1.3),
            new THREE.MeshStandardMaterial({ map: makeFreezerFrontTexture(), roughness: 0.5 })
          );
          front.position.set(0, 0.76, 0.61);
          const cap = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.16, 1.26), M.containerBlue);
          cap.position.y = 1.54;
          g.add(cabinet, front, cap);
          g.userData.markerHeight = 2.3;
          return g;
        }
        if (id === 'safetyGear') {
          const rack = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.65, 0.32), M.woodPier);
          rack.position.set(0, 0.86, -0.25);
          rack.castShadow = true;
          // Hanging Red Polar Parka + Fur Trim
          const parka = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.88, 0.24), M.parkaRed);
          parka.position.set(-0.45, 0.95, 0.02);
          const hood = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), M.furTrim);
          hood.position.set(-0.45, 1.44, 0.04);
          // Orange Flare Gun + Blue Crampon Boots on shelf
          const flare = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.18), M.orangeAccent);
          flare.position.set(0.45, 1.15, 0.05);
          const bootL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.32), M.whiteFluff);
          bootL.position.set(0.28, 0.25, 0.15);
          const bootR = bootL.clone();
          bootR.position.set(0.62, 0.25, 0.15);
          g.add(rack, parka, hood, flare, bootL, bootR);
          g.userData.markerHeight = 2.65;
          return g;
        }
        if (id === 'microscopeBench') {
          const top = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 1.35), M.woodPier);
          top.position.y = 0.88;
          top.castShadow = true;
          const body = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.8, 1.15), mat(0xeaf2f7));
          body.position.y = 0.42;
          const blueMat = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.04, 0.88), mat(0x4b93ba));
          blueMat.position.y = 0.97;
          // Detailed Binocular Microscope
          const mBase = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.1, 0.56), M.charDark);
          mBase.position.y = 1.03;
          const mStage = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 12), mat(0x7be0ff, { emissive: 0x55c4f0, emissiveIntensity: 0.4 }));
          mStage.position.set(0, 1.18, 0.08);
          const mArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 0.16), mat(0xf4f7fa));
          mArm.position.set(0, 1.38, -0.14);
          const mTube = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.44, 10), M.charDark);
          mTube.position.set(0, 1.62, 0.02);
          mTube.rotation.x = 0.42;
          g.add(top, body, blueMat, mBase, mStage, mArm, mTube);
          g.userData.markerHeight = 2.45;
          return g;
        }
        if (id === 'gasAnalyzerBench') {
          const top = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 1.35), M.woodPier);
          top.position.y = 0.88;
          top.castShadow = true;
          const body = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.8, 1.15), mat(0xe3ede2));
          body.position.y = 0.42;
          // CO2 Comparison Bar-Chart Monitor
          const monFrame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.68, 0.1), M.charDark);
          monFrame.position.set(-0.45, 1.34, -0.18);
          const monScr = new THREE.Mesh(
            new THREE.PlaneGeometry(0.84, 0.54),
            new THREE.MeshStandardMaterial({ map: makeGasGraphTexture(), roughness: 0.35 })
          );
          monScr.position.set(-0.45, 1.34, -0.12);
          // Glass Vacuum Thaw Chamber + Ice Core inside!
          const chBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.14, 14), M.stoneGray);
          chBase.position.set(0.5, 1.04, 0.08);
          const core = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.38, 10), M.glacierBlue);
          core.position.set(0.5, 1.28, 0.08);
          const dome = new THREE.Mesh(
            new THREE.CylinderGeometry(0.28, 0.28, 0.56, 14),
            new THREE.MeshStandardMaterial({ color: 0xcbeeff, transparent: true, opacity: 0.45, roughness: 0.15 })
          );
          dome.position.set(0.5, 1.36, 0.08);
          g.add(top, body, monFrame, monScr, chBase, core, dome);
          g.userData.markerHeight = 2.4;
          return g;
        }
        if (id === 'dualClock') {
          const table = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.65, 0.8), M.woodPier);
          table.position.set(0, 0.325, 0.1);
          const board = new THREE.Mesh(new THREE.BoxGeometry(1.95, 1.15, 0.14), M.wallTrim);
          board.position.set(0, 1.48, -0.35);
          const face = new THREE.Mesh(
            new THREE.PlaneGeometry(1.82, 1.02),
            new THREE.MeshStandardMaterial({ map: makeDualClockTexture(), roughness: 0.6 })
          );
          face.position.set(0, 1.48, -0.27);
          g.add(table, board, face);
          g.userData.markerHeight = 2.6;
          return g;
        }
        if (id === 'bedroomWindow') {
          // Cozy Bed below Midnight-Sun Window + Closable Curtains!
          const bedFrame = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.42, 1.45), M.woodDark);
          bedFrame.position.set(0, 0.21, 0.22);
          const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.22, 1.28), M.whiteFluff);
          mattress.position.set(0, 0.48, 0.22);
          const blanket = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.24, 0.82), M.orangeAccent);
          blanket.position.set(0, 0.5, 0.45);
          const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 0.34), mat(0xfff4d6));
          pillow.position.set(0, 0.62, -0.2);

          const winFrame = new THREE.Mesh(new THREE.BoxGeometry(1.85, 1.18, 0.16), M.wallTrim);
          winFrame.position.set(0, 1.52, -0.45);
          const winGlass = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.96, 0.2), mat(0xa8dff5, { emissive: 0xffd085, emissiveIntensity: 0.25 }));
          winGlass.position.set(0, 1.52, -0.44);
          const curtain = new THREE.Mesh(new THREE.BoxGeometry(1.72, 1.02, 0.24), mat(0x27354d));
          curtain.position.set(0, 1.52, -0.38);
          curtain.visible = false;
          g.add(bedFrame, mattress, blanket, pillow, winFrame, winGlass, curtain);
          g.userData.curtainMesh = curtain;
          g.userData.markerHeight = 2.65;
          return g;
        }
        if (id === 'seaIceMonitor') {
          const desk = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.78, 1.15), M.woodPier);
          desk.position.y = 0.39;
          desk.castShadow = true;
          const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.16, 0.32, 8), M.charDark);
          stand.position.set(0, 0.92, -0.15);
          const monFrame = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.96, 0.12), M.charDark);
          monFrame.position.set(0, 1.38, -0.16);
          const scr = new THREE.Mesh(
            new THREE.PlaneGeometry(1.38, 0.84),
            new THREE.MeshStandardMaterial({ map: makeSeaIceScreenTexture(), roughness: 0.3 })
          );
          scr.position.set(0, 1.38, -0.09);
          const kb = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.05, 0.26), M.charDark);
          kb.position.set(0, 0.81, 0.22);
          g.add(desk, stand, monFrame, scr, kb);
          g.userData.markerHeight = 2.45;
          return g;
        }
        if (id === 'rooftopDome') {
          // Upright Wooden Ladder up to Starry All-Sky Observatory Dome
          for (const lx of [-0.36, 0.36]) {
            const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.45, 0.09), M.woodDark);
            rail.position.set(lx, 0.72, 0.2);
            g.add(rail);
          }
          for (let r = 0; r < 4; r++) {
            const rung = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.07, 0.07), M.woodPier);
            rung.position.set(0, 0.25 + r * 0.3, 0.2);
            g.add(rung);
          }
          const base = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.94, 0.5, 16), mat(0x433b6e));
          base.position.y = 1.45;
          const dome = new THREE.Mesh(new THREE.SphereGeometry(0.84, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), mat(0x5b4a8c));
          dome.position.y = 1.68;
          const slit = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.55, 0.45), mat(0x231d3d));
          slit.position.set(0, 1.98, 0.56);
          g.add(base, dome, slit);
          g.userData.markerHeight = 2.95;
          return g;
        }
        if (id === 'exitDoor') {
          const matPad = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.14, 0.95), M.dasanRed);
          matPad.position.y = 0.07;
          const frame = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.22, 0.14), M.woodDark);
          frame.position.set(0, 0.16, 0.42);
          g.add(matPad, frame);
          g.userData.markerHeight = 1.2;
          return g;
        }
      }
      return new THREE.Group();
    }

    updateSkyColors(topHex, horizHex) {
      if (!this.skyDome) return;
      const g = this.skyDome.geometry;
      const pos = g.attributes.position;
      const col = g.attributes.color;
      const cTop = new THREE.Color(topHex);
      const cHoriz = new THREE.Color(horizHex);
      const tmp = new THREE.Color();
      for (let i = 0; i < pos.count; i++) {
        const y = pos.getY(i) / 165;
        const t = Math.min(1, Math.max(0, y * 1.45));
        tmp.copy(cHoriz).lerp(cTop, t);
        col.setXYZ(i, tmp.r, tmp.g, tmp.b);
      }
      col.needsUpdate = true;
    }

    applySeasonLighting(season) {
      if (season === 'midnightSun') {
        this.scene.background.setHex(0xe8a57e);
        this.scene.fog.color.setHex(0xeba982);
        this.hemiLight.color.setHex(0xffdfc2);
        this.hemiLight.groundColor.setHex(0x9a7b72);
        this.hemiLight.intensity = 0.66;
        this.sunLight.color.setHex(0xffad6e);
        this.sunLight.intensity = 0.78;
        this.sunLight.position.set(15, 18, 48);
        this.auroraRibbons.forEach((a) => (a.mesh.visible = false));
        if (this.diamondPoints) this.diamondPoints.visible = false;
        if (this.starPoints) this.starPoints.visible = false;
        this.lanternEmissives.forEach((m) => (m.emissiveIntensity = 0.95));
        if (this.lastSkySeason !== season) this.updateSkyColors(0x7c97c4, 0xf2ab82);
        if (this.dasanBuilding?.userData?.winMat) this.dasanBuilding.userData.winMat.emissiveIntensity = 0.35;
      } else if (season === 'polarNight') {
        this.scene.background.setHex(0x13223b);
        this.scene.fog.color.setHex(0x162947);
        this.hemiLight.color.setHex(0x5273a8);
        this.hemiLight.groundColor.setHex(0x1d2b3e);
        this.hemiLight.intensity = 0.58;
        this.sunLight.color.setHex(0x9fc2f5);
        this.sunLight.intensity = 0.42;
        this.sunLight.position.set(42, 48, 22);
        this.auroraRibbons.forEach((a) => (a.mesh.visible = true));
        if (this.diamondPoints) this.diamondPoints.visible = false;
        if (this.starPoints) this.starPoints.visible = true;
        this.lanternEmissives.forEach((m) => (m.emissiveIntensity = 1.45));
        if (this.lastSkySeason !== season) this.updateSkyColors(0x0b162b, 0x223b63);
        if (this.dasanBuilding?.userData?.winMat) this.dasanBuilding.userData.winMat.emissiveIntensity = 0.95;
      } else {
        // Balanced Animal-Crossing Daylight (no washed-out glare!)
        this.scene.background.setHex(0xb8ddf0);
        this.scene.fog.color.setHex(0xcbe6f5);
        this.hemiLight.color.setHex(0xf0f8ff);
        this.hemiLight.groundColor.setHex(0x7c9cb3);
        this.hemiLight.intensity = 0.56;
        this.sunLight.color.setHex(0xfff2db);
        this.sunLight.intensity = 0.72;
        this.sunLight.position.set(40, 52, 34);
        this.auroraRibbons.forEach((a) => (a.mesh.visible = false));
        if (this.diamondPoints) this.diamondPoints.visible = true;
        if (this.starPoints) this.starPoints.visible = false;
        this.lanternEmissives.forEach((m) => (m.emissiveIntensity = 0.35));
        if (this.lastSkySeason !== season) this.updateSkyColors(0x7fc4ea, 0xd8eef9);
        if (this.dasanBuilding?.userData?.winMat) this.dasanBuilding.userData.winMat.emissiveIntensity = 0.16;
      }
      this.lastSkySeason = season;
    }

    syncIntroState(intro, time) {
      // Animate sea waves subtly
      if (this.introSeaGeo) {
        const pos = this.introSeaGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i);
          const z = pos.getY(i);
          pos.setZ(i, Math.sin(x * 0.35 + time * 2.1) * 0.14 + Math.cos(z * 0.25 + time * 1.7) * 0.1);
        }
        pos.needsUpdate = true;
      }

      // Sync Araon Ship X & 3-Stage Icebreaking Pitch/Dip!
      const sx = intro.shipX / 24;
      let pitch = Math.sin(time * 2.2) * 0.02;
      let shipY = 0;
      let shakeX = 0;
      if (intro.breakAnim) {
        const bt = intro.breakAnim.timer;
        if (bt < 1.55) {
          const p = bt / 1.55;
          pitch = p * 0.28; // Bow rides UP onto thin sea ice!
          shipY = p * 0.45;
        } else if (bt < 3.25) {
          const p = (bt - 1.55) / 1.7;
          pitch = 0.28 - p * 0.42; // Ship weight presses DOWN!
          shipY = 0.45 - p * 0.38;
          shakeX = Math.sin(bt * 45) * 0.08;
        } else {
          pitch = -0.04;
        }
      }
      if (intro.shakeTimer > 0) shakeX += Math.sin(time * 60) * 0.12;
      this.introShip.position.set(sx + shakeX, shipY, 6.2);
      this.introShip.rotation.set(pitch, 0, -intro.shipTilt * 0.35);

      // Sync Barriers (2 per break step: wide thick perennial ice + thin breakable sea ice)
      while (this.introBarrierMeshes.length < intro.barriers.length) {
        const grp = new THREE.Group();
        const thickL = new THREE.Mesh(new THREE.BoxGeometry(10, 1.3, 1.8), M.snow);
        const thickR = new THREE.Mesh(new THREE.BoxGeometry(10, 1.3, 1.8), M.snow);
        const thin = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.35, 1.4), M.glacierBlue);
        grp.add(thickL, thickR, thin);
        grp.userData = { thickL, thickR, thin };
        this.introGroup.add(grp);
        this.introBarrierMeshes.push(grp);
      }

      const viewH = this.canvas.clientHeight || 720;
      const shipScreenY = viewH * 0.7;
      intro.barriers.forEach((b, i) => {
        const m = this.introBarrierMeshes[i];
        m.visible = !b.broken || b.split > 0;
        const z3d = 6.2 + (b.y - shipScreenY) / 34;
        m.position.set(0, 0.15, z3d);
        const tx = b.targetXOff / 24;
        const tw = b.targetW / 24;
        const { thickL, thickR, thin } = m.userData;
        const gapSplit = (b.split || 0) * 0.08;
        thickL.position.set(tx - tw / 2 - 5.2, 0.35, 0);
        thickR.position.set(tx + tw / 2 + 5.2, 0.35, 0);
        thin.visible = !b.broken;
        thin.position.set(tx, -0.04, 0);
        thin.scale.x = tw / 4.2 + gapSplit;
      });

      // Sync Floating Perennial Ice Floes
      while (this.introFloeMeshes.length < intro.floes.length) {
        const fl = new THREE.Mesh(new THREE.DodecahedronGeometry(1.15, 0), M.snowSlope);
        fl.scale.set(1.2, 0.45, 0.9);
        this.introGroup.add(fl);
        this.introFloeMeshes.push(fl);
      }
      this.introFloeMeshes.forEach((m, i) => {
        const f = intro.floes[i];
        if (!f) { m.visible = false; return; }
        m.visible = true;
        m.position.set(f.xOff / 24, 0.22, 6.2 + (f.y - shipScreenY) / 34);
        m.rotation.y = i * 0.8 + time * 0.2;
      });

      this.introArrivalPier.visible = intro.arriving;
      if (intro.arriving) {
        this.introArrivalPier.position.z = Math.min(28, intro.arriveTimer * 5.2);
      }
    }

    pickAtScreen(clientX, clientY, mode) {
      const rect = this.canvas.getBoundingClientRect();
      this.pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointerNDC, this.camera);

      const list = mode === 'indoor' ? [...this.indoorMeshes, ...this.indoorLabels] : [...this.interactMeshes, ...this.interactLabels];
      const hits = this.raycaster.intersectObjects(list, true);
      if (hits.length > 0) {
        let cur = hits[0].object;
        while (cur && !cur.userData.npcId) cur = cur.parent;
        if (cur && cur.userData.npcId) {
          return { npcId: cur.userData.npcId };
        }
      }

      const pt = new THREE.Vector3();
      if (this.raycaster.ray.intersectPlane(this.groundPlane, pt)) {
        return { x: pt.x * SCALE, y: pt.z * SCALE };
      }
      return null;
    }

    updateHoverAtScreen(clientX, clientY, mode) {
      if (mode !== 'explore' && mode !== 'indoor') {
        this.hoveredNpcId = null;
        return null;
      }
      const res = this.pickAtScreen(clientX, clientY, mode);
      this.hoveredNpcId = res?.npcId || null;
      this.canvas.style.cursor = this.hoveredNpcId ? 'pointer' : 'default';
      return this.hoveredNpcId;
    }

    adjustZoom(delta) {
      this.camTargetZoom = Math.min(1.55, Math.max(0.58, this.camTargetZoom + delta));
    }

    adjustYaw(delta) {
      // Unrestricted smooth 360-degree orbit!
      this.camTargetYaw += delta;
    }

    adjustPitch(delta) {
      this.camTargetPitch = Math.min(1.08, Math.max(0.24, this.camTargetPitch + delta));
    }

    resetCamera() {
      // Snap to nearest equivalent of 0 deg so 360° spins never unwind awkwardly
      this.camTargetYaw = Math.round(this.camYaw / (Math.PI * 2)) * (Math.PI * 2);
      this.camTargetPitch = 0.62;
      this.camTargetZoom = 1.0;
    }

    renderFrame(ctxData, dt) {
      const {
        mode,
        time,
        season,
        playerState,
        npcs,
        indoorObjects,
        nearestNpc,
        clickRipple,
        intro,
        fieldEvents,
        curtainClosed,
        modalOpen,
        research,
        phenomena,
      } = ctxData;

      this.prologueGroup.visible = mode === 'prologue';
      this.introGroup.visible = mode === 'intro';
      this.exploreGroup.visible = mode === 'explore' || mode === 'welcome';
      this.indoorGroup.visible = mode === 'indoor';

      if (mode === 'prologue') {
        this.scene.background.setHex(0xbbe0f2);
        this.scene.fog.color.setHex(0xbbe0f2);
        this.hemiLight.intensity = 1.05;
        this.sunLight.intensity = 0.85;
        this.sunLight.position.set(20, 26, 24);

        this.prologueShipT += (this.prologueTargetT - this.prologueShipT) * Math.min(1, dt * 2.5);
        if (this.prologueRouteCurve && this.prologueShip) {
          const p = this.prologueRouteCurve.getPointAt(this.prologueShipT);
          const nextP = this.prologueRouteCurve.getPointAt(Math.min(1, this.prologueShipT + 0.02));
          this.prologueShip.position.copy(p);
          const up = p.clone().normalize();
          this.prologueShip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), up);
          this.prologueShip.lookAt(nextP);
        }
        this.prologueGroup.rotation.y = Math.sin(time * 0.3) * 0.14 - 0.55;
        // Shift globe slightly left so right-hand Voyager Log card sits beside it cleanly!
        this.camera.position.set(4.5, 11.5, 15.5);
        this.camera.lookAt(3.4, 2.2, 0);
        this.renderer.render(this.scene, this.camera);
        return;
      }

      if (mode === 'intro') {
        this.applySeasonLighting('normal');
        this.syncIntroState(intro, time);
        this.camera.position.set(0, 14.5, 22.5);
        this.camera.lookAt(0, 0.2, 1.5);
        this.renderer.render(this.scene, this.camera);
        return;
      }

      // Explore / Welcome / Indoor
      this.applySeasonLighting(season);
      this.syncEntities(npcs, indoorObjects, { ...playerState, season, isIndoor: mode === 'indoor' });

      // Update dynamic NPC animations & hover spring scale
      if (mode === 'explore' || mode === 'welcome') {
        npcs.forEach((npc) => {
          const obj = this.npcMap.get(npc.id);
          if (!obj) return;
          obj.position.set(to3D(npc.x), 0, to3D(npc.y));
          if (npc.facing !== undefined) {
            obj.rotation.y = npc.facing >= 0 ? Math.PI / 2 : -Math.PI / 2;
          }
          // Articulated animations
          if (npc.id === 'tern' && obj.userData.wings) {
            const ang = time * 0.85;
            npc.x = npc.baseX + Math.cos(ang) * 76;
            npc.y = npc.baseY + Math.sin(ang) * 34;
            obj.position.set(to3D(npc.x), 2.0 + Math.sin(time * 3) * 0.22, to3D(npc.y));
            obj.rotation.y = Math.atan2(-Math.cos(ang) * 76, -Math.sin(ang) * 34);
            const fl = Math.sin(time * 11) * 0.52;
            obj.userData.wings[0].rotation.z = fl;
            obj.userData.wings[1].rotation.z = -fl;
          } else if (npc.id === 'vlbiDish' && obj.userData.dish) {
            obj.userData.dish.rotation.y = Math.sin(time * 0.55) * 0.4;
          } else if (npc.id === 'radiosondeSpot' && obj.userData.balloon) {
            obj.userData.balloon.position.y = Math.sin(time * 2.2) * 0.16;
          } else if (npc.id === 'seal' && obj.userData.sealBody) {
            obj.userData.sealBody.position.y = Math.sin(time * 2.4) * 0.07;
          } else if ((npc.id === 'fox' || npc.id === 'reindeer') && obj.userData.parts) {
            const p = obj.userData.parts;
            const stride = npc.isMoving ? Math.sin(npc.walkCycle || 0) * 0.45 : 0;
            p.legs.forEach((l) => {
              l.pivot.rotation.x = stride * l.sign;
            });
            p.body.position.y = npc.isMoving ? Math.abs(Math.sin(npc.walkCycle || 0)) * 0.06 : 0;
            if (npc.id === 'fox') {
              p.coatMat.color.setHex(season === 'midnightSun' ? 0xbfb29b : 0xfffdf8);
            } else {
              const winter = season === 'polarNight';
              p.coatMat.color.setHex(winter ? 0xf4f1ea : 0xc9b192);
              p.maneMat.color.setHex(winter ? 0xffffff : 0xefe7d6);
            }
          }

          // Hover/near elastic bounce!
          const isFocus = this.hoveredNpcId === npc.id || (nearestNpc && nearestNpc.id === npc.id);
          const targetSc = isFocus ? 1.12 + Math.sin(time * 6) * 0.03 : 1.0;
          obj.scale.lerp(new THREE.Vector3(targetSc, targetSc, targetSc), 0.18);

          const sp = this.labelMap.get(npc.id);
          if (sp) {
            const off = sp.userData.offsetZ || 1.08;
            sp.position.x = obj.position.x + Math.sin(this.camYaw) * off;
            sp.position.z = obj.position.z + Math.cos(this.camYaw) * off;
            sp.position.y = npc.id === 'tern' ? obj.position.y - 0.55 : sp.userData.baseY || 0.36;
          }

          const m = this.markerMap.get(npc.id);
          if (m) {
            m.position.x = obj.position.x;
            m.position.z = obj.position.z;
            m.position.y = (obj.userData.markerHeight || 2.2) + Math.sin(time * 3.5 + npc.baseX) * 0.14;
            const pendingYellow =
              (npc.isSpot &&
                (npc.missionId === 'vlbiObservatory'
                  ? !research.dasanJunior.vlbi && research.indoorItems.radioSign
                  : npc.missionId === 'radiosondeLaunch'
                    ? !research.dasanJunior.radiosonde
                    : npc.missionId === 'triopsInspect'
                      ? !research.dasanJunior.triops
                      : npc.missionId === 'fossilInspect'
                        ? !research.dasanJunior.fossilStream
                        : Boolean(research[npc.missionId] && !research[npc.missionId].done))) ||
              (npc.plantKey && !research.tundraPlants.plants[npc.plantKey]) ||
              (npc.dasanJuniorKey && !research.dasanJunior[npc.dasanJuniorKey]);
            const pendingBlue = Boolean(npc.indoorItemKey && !research.indoorItems[npc.indoorItemKey]);
            const pendingPurple = Boolean(npc.phenomenonKey && !phenomena[npc.phenomenonKey]);
            m.visible = !modalOpen && (pendingYellow || pendingBlue || pendingPurple);
            if (pendingYellow) m.material.color.setHex(0xedd99a);
            else if (pendingBlue) m.material.color.setHex(0x9bd7ee);
            else if (pendingPurple) m.material.color.setHex(0xd4bcf5);
          }
        });

        // Roof flag gentle wave + clouds + snow/diamond dust + calving + aurora
        if (this.dasanBuilding?.userData?.flag) {
          this.dasanBuilding.userData.flag.rotation.y = Math.sin(time * 3.8) * 0.18;
        }
        this.clouds.forEach((c) => {
          c.mesh.position.x += c.speed * dt;
          if (c.mesh.position.x > 96) c.mesh.position.x = -4;
        });
        if (this.snowPoints) {
          const arr = this.snowPoints.geometry.attributes.position.array;
          for (let i = 0; i < arr.length; i += 3) {
            arr[i + 1] -= dt * 1.4;
            arr[i] += Math.sin(time + i) * dt * 0.3;
            if (arr[i + 1] < 0.2) arr[i + 1] = 13.5;
          }
          this.snowPoints.geometry.attributes.position.needsUpdate = true;
        }
        if (this.diamondPoints && this.diamondPoints.visible) {
          this.diamondPoints.material.opacity = 0.55 + Math.sin(time * 4) * 0.35;
        }
        if (this.calvingBlockMesh) {
          if (fieldEvents.calvingShards.length > 0) {
            this.calvingBlockMesh.visible = true;
            this.calvingBlockMesh.position.y = Math.max(0.2, 2.4 - (2.2 - fieldEvents.calvingTimer) * 0.15);
            this.calvingBlockMesh.rotation.x += dt * 1.5;
          } else {
            this.calvingBlockMesh.visible = false;
          }
        }
        this.windFlowers.forEach((wf) => {
          wf.mesh.rotation.z = Math.sin(time * 2.3 + wf.phase) * 0.14;
        });
        this.stepPuffs.forEach((sp) => {
          if (!sp.mesh.visible) return;
          sp.age += dt;
          if (sp.age >= sp.maxAge) {
            sp.mesh.visible = false;
            return;
          }
          const t = sp.age / sp.maxAge;
          sp.mesh.position.y = 0.12 + t * 0.25;
          sp.mesh.scale.setScalar(0.8 + t * 0.9);
          sp.mesh.material.opacity = (1 - t) * 0.55;
        });
        if (season === 'polarNight') {
          this.auroraRibbons.forEach((a) => {
            const p = a.baseGeo.attributes.position;
            for (let i = 0; i < p.count; i++) {
              const x = p.getX(i);
              p.setZ(i, Math.sin(x * 0.22 + time * 1.6 + a.phase) * 2.2);
            }
            p.needsUpdate = true;
          });
        }
      } else if (mode === 'indoor') {
        // 360° Smart Cutaway Walls: hide whichever wall sits between camera and interior!
        if (this.indoorBackGroup) this.indoorBackGroup.visible = Math.cos(this.camYaw) > -0.18;
        if (this.indoorLeftGroup) this.indoorLeftGroup.visible = Math.sin(this.camYaw) > -0.35;
        if (this.indoorRightGroup) this.indoorRightGroup.visible = Math.sin(this.camYaw) < 0.35;

        indoorObjects.forEach((objData) => {
          const obj = this.indoorMap.get(objData.id);
          if (!obj) return;
          const isFocus = this.hoveredNpcId === objData.id || (nearestNpc && nearestNpc.id === objData.id);
          const targetSc = isFocus ? 1.1 : 1.0;
          obj.scale.lerp(new THREE.Vector3(targetSc, targetSc, targetSc), 0.2);
          if (objData.id === 'bedroomWindow' && obj.userData.curtainMesh) {
            obj.userData.curtainMesh.visible = !!curtainClosed;
          }
          const sp = this.labelMap.get(objData.id);
          if (sp) {
            const off = sp.userData.offsetZ || 1.08;
            sp.position.x = obj.position.x + Math.sin(this.camYaw) * off;
            sp.position.z = obj.position.z + Math.cos(this.camYaw) * off;
            sp.position.y = sp.userData.baseY || 0.38;
          }
          const m = this.markerMap.get(objData.id);
          if (m) {
            const pendingYellow =
              objData.isSpot &&
              (objData.missionId === 'curtainQuiz'
                ? !phenomena.midnightSun
                : objData.missionId === 'auroraQuiz'
                  ? !phenomena.aurora
                  : objData.missionId === 'seaIceViewer'
                    ? !research.indoorItems.seaIceMonitor
                    : Boolean(research[objData.missionId] && !research[objData.missionId].done));
            const pendingBlue = Boolean(objData.indoorItemKey && !research.indoorItems[objData.indoorItemKey]);
            m.visible = !modalOpen && (pendingYellow || pendingBlue);
            if (pendingYellow) m.material.color.setHex(0xedd99a);
            else if (pendingBlue) m.material.color.setHex(0x9bd7ee);
          }
        });
      }

      // Click target ground ripple
      const activeRipple = mode === 'indoor' ? this.indoorRipple : this.rippleMesh;
      if (activeRipple) {
        if (clickRipple && clickRipple.age < 0.7) {
          activeRipple.visible = true;
          activeRipple.position.set(to3D(clickRipple.x), 0.08, to3D(clickRipple.y));
          const s = 0.6 + clickRipple.age * 2.4;
          activeRipple.scale.set(s, s, 1);
          activeRipple.material.opacity = Math.max(0, 1 - clickRipple.age / 0.7);
        } else {
          activeRipple.visible = false;
        }
      }

      // Smooth 360° Oblique / Spherical Orbit Camera + Pitch + Zoom + Modal Focus
      const camLerp = Math.min(1, dt * 9);
      this.camYaw += (this.camTargetYaw - this.camYaw) * camLerp;
      this.camPitch += (this.camTargetPitch - this.camPitch) * camLerp;
      this.camZoom += (this.camTargetZoom - this.camZoom) * camLerp;

      const desiredTarget = new THREE.Vector3(
        to3D(playerState.x),
        mode === 'indoor' ? 1.0 : 0.65,
        to3D(playerState.y)
      );
      if (mode === 'welcome') {
        desiredTarget.set(to3D(1345), 1.4, to3D(360));
      } else if (modalOpen && nearestNpc) {
        desiredTarget.set(to3D(nearestNpc.x), 0.9, to3D(nearestNpc.y));
      }
      this.camTarget.lerp(desiredTarget, Math.min(1, dt * 6));

      const zoom = modalOpen ? Math.max(0.68, this.camZoom * 0.84) : this.camZoom;
      const radius = (mode === 'indoor' ? 19.6 : 21.0) * zoom;
      const horiz = Math.cos(this.camPitch) * radius;
      const elev = Math.sin(this.camPitch) * radius;
      const shake = fieldEvents.calvingShake > 0 ? Math.sin(time * 55) * 0.25 : 0;

      const camX = this.camTarget.x + Math.sin(this.camYaw) * horiz + shake;
      const camZ = this.camTarget.z + Math.cos(this.camYaw) * horiz;
      this.camera.position.lerp(new THREE.Vector3(camX, this.camTarget.y + elev, camZ), Math.min(1, dt * 10));
      this.camera.lookAt(this.camTarget);
      this.sunLight.target.position.copy(this.camTarget);

      this.renderer.render(this.scene, this.camera);
    }
  }

  window.ArcticWorld3D = ArcticWorld3D;
})();
