// Themed poster backgrounds, one scene per lesson. Called by makePoster() in each lesson page.
// The seed is fixed so a scene looks the same every time the poster is made.
function drawPosterScene(g, W, H, key) {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const sky = stops => {
    const s = g.createLinearGradient(0, 0, 0, H);
    stops.forEach(([offset, color]) => s.addColorStop(offset, color));
    g.fillStyle = s;
    g.fillRect(0, 0, W, H);
  };
  const stars = (maxY, count) => {
    g.fillStyle = "#ffffff";
    for (let i = 0; i < count; i++) {
      g.globalAlpha = 0.25 + rnd() * 0.75;
      g.beginPath();
      g.arc(rnd() * W, rnd() * maxY, rnd() * 2.4 + 0.6, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
  };
  const glow = (x, y, r, color) => {
    const gr = g.createRadialGradient(x, y, 10, x, y, r);
    gr.addColorStop(0, color);
    gr.addColorStop(1, "rgba(0, 0, 0, 0)");
    g.fillStyle = gr;
    g.fillRect(x - r, y - r, r * 2, r * 2);
  };
  const circle = (x, y, r, color) => {
    g.fillStyle = color;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
  };
  const poly = (points, color) => {
    g.beginPath();
    points.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.closePath();
    g.fillStyle = color;
    g.fill();
  };
  // Fills everything below a wavy line.
  const wave = (baseY, amp, wavelength, color) => {
    const pts = [];
    for (let x = 0; x <= W; x += 20) pts.push([x, baseY + Math.sin((x * 2 * Math.PI) / wavelength) * amp]);
    pts.push([W, H], [0, H]);
    poly(pts, color);
  };

  const scenes = {
    // Lesson 1: a falling star over the blue Earth.
    fallingStar() {
      sky([[0, "#1a0b2e"], [0.6, "#2a1b5e"], [1, "#0b1026"]]);
      stars(1000, 170);
      glow(930, 120, 260, "rgba(255, 209, 102, 0.55)");
      g.strokeStyle = "#ffd166";
      g.lineWidth = 6;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(930, 120);
      g.lineTo(600, 400);
      g.stroke();
      circle(930, 120, 10, "#ffd166");
      circle(W / 2, H + 560, 900, "#2b7bb9");
    },

    // Lesson 2: a golden cross of love above the stone tablets of the law.
    tablets() {
      sky([[0, "#0b1026"], [1, "#2a1b6e"]]);
      stars(700, 180);
      glow(W / 2, 720, 380, "rgba(255, 209, 102, 0.6)");
      g.fillStyle = "#ffd166";
      g.fillRect(W / 2 - 14, 560, 28, 300);
      g.fillRect(W / 2 - 110, 660, 220, 28);
      g.fillStyle = "#e7dcc3";
      g.fillRect(W / 2 - 230, 960, 200, 260);
      g.fillRect(W / 2 + 30, 960, 200, 260);
      g.strokeStyle = "#8d7b5a";
      g.lineWidth = 5;
      for (let i = 0; i < 4; i++) {
        const y = 1000 + i * 55;
        g.beginPath();
        g.moveTo(W / 2 - 205, y);
        g.lineTo(W / 2 - 55, y);
        g.moveTo(W / 2 + 55, y);
        g.lineTo(W / 2 + 205, y);
        g.stroke();
      }
    },

    // Lesson 3: embers and flames, anger that needs to be controlled.
    embers() {
      sky([[0, "#1d0503"], [0.5, "#7a1f0c"], [1, "#ff7a2f"]]);
      glow(W / 2, H + 80, 800, "rgba(255, 160, 60, 0.8)");
      g.fillStyle = "#ffd166";
      for (let i = 0; i < 90; i++) {
        g.globalAlpha = 0.3 + rnd() * 0.7;
        circle(rnd() * W, 300 + rnd() * 1000, rnd() * 4 + 1, "#ffd166");
      }
      g.globalAlpha = 1;
      for (let x = -40; x < W; x += 110) {
        const h = 180 + rnd() * 160;
        poly([[x, H], [x + 55, H - h], [x + 110, H]], "#ff8c42");
        poly([[x + 25, H], [x + 55, H - h * 0.55], [x + 85, H]], "#ffd166");
      }
    },

    // Lesson 4: a road climbing toward the stars, with footprints walking up it.
    path() {
      sky([[0, "#0b1a3a"], [0.55, "#3b2a6b"], [1, "#f7b267"]]);
      stars(820, 260);
      glow(W / 2, 900, 420, "rgba(255, 230, 160, 0.7)");
      poly([[0, 900], [260, 760], [520, 880], [760, 740], [W, 900], [W, H], [0, H]], "#120b2e");
      poly([[W / 2 - 40, H], [W / 2 + 40, H], [W / 2 + 14, 905], [W / 2 - 14, 905]], "rgba(255, 240, 200, 0.55)");
      g.fillStyle = "rgba(18, 11, 46, 0.6)";
      for (let i = 0; i < 10; i++) {
        const t = i / 10;
        const y = H - 40 - t * (H - 940);
        const sway = (i % 2 ? 1 : -1) * (30 - t * 22);
        const w = 14 - t * 8;
        g.beginPath();
        g.ellipse(W / 2 + sway, y, w, w * 1.8, 0, 0, Math.PI * 2);
        g.fill();
      }
    },

    // Lesson 5: storm clouds, rain, and Noah's ark floating on the flood.
    flood() {
      sky([[0, "#0a2a3d"], [0.6, "#1b4f6e"], [1, "#2a6f8f"]]);
      g.fillStyle = "#33506b";
      for (let i = 0; i < 7; i++) {
        g.beginPath();
        g.ellipse(rnd() * W, 120 + rnd() * 260, 160 + rnd() * 120, 60 + rnd() * 40, 0, 0, Math.PI * 2);
        g.fill();
      }
      g.strokeStyle = "rgba(200, 230, 255, 0.35)";
      g.lineWidth = 2;
      for (let i = 0; i < 220; i++) {
        const x = rnd() * W, y = rnd() * H;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x - 18, y + 42);
        g.stroke();
      }
      wave(1000, 18, 300, "#124058");
      poly([[W / 2 - 200, 1010], [W / 2 + 200, 1010], [W / 2 + 160, 1080], [W / 2 - 160, 1080]], "#7a4a1f");
      g.fillStyle = "#9a6330";
      g.fillRect(W / 2 - 110, 930, 220, 80);
      g.fillStyle = "#ffd166";
      g.fillRect(W / 2 - 70, 950, 40, 30);
      g.fillRect(W / 2 + 30, 950, 40, 30);
    },

    // Lesson 6: a stepped tower under a dusky sky, with scattered birds (confusion at Babel).
    tower() {
      sky([[0, "#2b2a4a"], [0.6, "#6b4f3a"], [1, "#d9a25f"]]);
      g.strokeStyle = "rgba(255, 240, 220, 0.25)";
      g.lineWidth = 10;
      for (let i = 0; i < 8; i++) {
        const x = rnd() * W, y = 200 + rnd() * 500;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + 200 + rnd() * 200, y);
        g.stroke();
      }
      g.fillStyle = "#1a1020";
      [[1150, 600, 200], [1000, 460, 150], [860, 320, 140], [760, 180, 100], [680, 80, 80]].forEach(([y, w, h]) => {
        g.fillRect(W / 2 - w / 2, y, w, h);
      });
      g.strokeStyle = "#1a1020";
      g.lineWidth = 4;
      for (let i = 0; i < 14; i++) {
        const x = rnd() * W, y = 300 + rnd() * 700, s = 14 + rnd() * 8;
        g.beginPath();
        g.moveTo(x - s, y - s * 0.5);
        g.lineTo(x, y);
        g.lineTo(x + s, y - s * 0.5);
        g.stroke();
      }
    },

    // Lesson 7: a desert sun over rolling dunes and a winding trail.
    dunes() {
      sky([[0, "#3a1f5c"], [0.6, "#e07a5f"], [1, "#f2cc8f"]]);
      glow(W * 0.7, 620, 420, "rgba(255, 232, 163, 0.6)");
      circle(W * 0.7, 620, 130, "#ffe8a3");
      wave(930, 50, 540, "#c9825b");
      wave(1060, 60, 460, "#a8583f");
      wave(1210, 45, 380, "#7a3b2e");
      g.fillStyle = "rgba(255, 255, 255, 0.6)";
      for (let i = 0; i < 16; i++) {
        const t = i / 16;
        circle(W * 0.3 + t * W * 0.4 + Math.sin(t * 6) * 60, 1300 - t * 330, 5, "rgba(255, 255, 255, 0.6)");
      }
    },

    // Lesson 8: a mountain with a thicket on top, and a ram caught by its horns.
    mountain() {
      sky([[0, "#1b2a4a"], [0.6, "#4b3b72"], [1, "#ffd27a"]]);
      stars(560, 300);
      poly([[0, H], [W * 0.5, 520], [W, H]], "#2a1f47");
      poly([[-100, H], [W * 0.18, 800], [W * 0.42, H]], "#1f1638");
      g.fillStyle = "#3f7d4f";
      [[W / 2 - 60, 560, 55], [W / 2 - 10, 540, 62], [W / 2 + 45, 575, 50], [W / 2 - 35, 600, 48]].forEach(([x, y, r]) => {
        circle(x, y, r, "#3f7d4f");
      });
      g.beginPath();
      g.ellipse(W / 2 + 70, 600, 70, 42, 0, 0, Math.PI * 2);
      g.fillStyle = "#f1e6cc";
      g.fill();
      circle(W / 2 + 135, 565, 30, "#f1e6cc");
      g.strokeStyle = "#8d7b5a";
      g.lineWidth = 8;
      g.beginPath();
      g.arc(W / 2 + 150, 535, 20, Math.PI * 0.6, Math.PI * 1.9);
      g.stroke();
      glow(W * 0.85, 900, 300, "rgba(255, 240, 180, 0.5)");
    },

    // Lesson 9: a desert tent under the stars, with sparkles of laughter.
    tent() {
      sky([[0, "#1b1446"], [0.6, "#5a1f4f"], [1, "#ffb36b"]]);
      stars(780, 420);
      poly([[W / 2 - 320, 1220], [W / 2, 780], [W / 2 + 320, 1220]], "#f3e5c0");
      poly([[W / 2 - 70, 1220], [W / 2, 1000], [W / 2 + 70, 1220]], "#3a1f2e");
      glow(W / 2, 1110, 150, "rgba(255, 210, 122, 0.6)");
      g.fillStyle = "#2b1020";
      g.fillRect(0, 1220, W, 130);
      g.strokeStyle = "#ffd166";
      g.lineWidth = 4;
      for (let i = 0; i < 9; i++) {
        const x = rnd() * W, y = 350 + rnd() * 450, s = 10 + rnd() * 10;
        g.beginPath();
        g.moveTo(x - s, y);
        g.lineTo(x + s, y);
        g.moveTo(x, y - s);
        g.lineTo(x, y + s);
        g.stroke();
      }
    },

    // Lesson 10: a stone well with a rope and bucket at sunset.
    well() {
      sky([[0, "#2a1b6e"], [0.6, "#d9785a"], [1, "#f7b267"]]);
      glow(W / 2, 1040, 260, "rgba(255, 229, 154, 0.8)");
      circle(W / 2, 1040, 150, "#ffe59a");
      g.fillStyle = "#3a2a1c";
      g.fillRect(0, 1080, W, 270);
      g.fillStyle = "#8a7f70";
      g.fillRect(W / 2 - 170, 960, 340, 130);
      g.strokeStyle = "#6b6157";
      g.lineWidth = 4;
      for (let i = 0; i < 3; i++) {
        const y = 1000 + i * 40;
        g.beginPath();
        g.moveTo(W / 2 - 170, y);
        g.lineTo(W / 2 + 170, y);
        g.stroke();
      }
      g.fillStyle = "#5a3b22";
      g.fillRect(W / 2 - 165, 800, 24, 170);
      g.fillRect(W / 2 + 141, 800, 24, 170);
      g.fillRect(W / 2 - 200, 780, 400, 28);
      g.strokeStyle = "#c9a66b";
      g.beginPath();
      g.moveTo(W / 2, 808);
      g.lineTo(W / 2, 1000);
      g.stroke();
      poly([[W / 2 - 22, 1000], [W / 2 + 22, 1000], [W / 2 + 16, 1040], [W / 2 - 16, 1040]], "#7a4a1f");
      for (let i = 0; i < 12; i++) {
        circle(W / 2 - 260 + rnd() * 520, 1120 + rnd() * 200, 6, "#7fd3ff");
      }
    },

    // Lesson 11: a dark forest at night under a pale moon. Hiding and disguise.
    forest() {
      sky([[0, "#0b1a1f"], [0.6, "#1d2b3a"], [1, "#2e3f2a"]]);
      stars(500, 200);
      glow(W * 0.8, 300, 300, "rgba(244, 241, 222, 0.25)");
      circle(W * 0.8, 300, 90, "#f4f1de");
      g.fillStyle = "rgba(200, 220, 210, 0.08)";
      g.fillRect(0, 880, W, 260);
      for (let x = -40; x < W + 80; x += 95) {
        const h = 520 + rnd() * 380;
        poly([[x - 80, H], [x, H - h], [x + 80, H]], "#0b1a12");
      }
    },

    // Lesson 12: dawn over a river with rocks on the bank, the night struggle by the stream.
    stream() {
      sky([[0, "#2b2d6e"], [0.55, "#c86b85"], [1, "#ffd27a"]]);
      glow(W / 2, 980, 420, "rgba(255, 210, 122, 0.7)");
      g.fillStyle = "#ffd27a";
      g.beginPath();
      g.arc(W / 2, 1000, 120, Math.PI, Math.PI * 2);
      g.fill();
      poly([[0, 1060], [W, 1160], [W, 1260], [0, 1160]], "#2e6f8f");
      g.strokeStyle = "rgba(255, 255, 255, 0.35)";
      g.lineWidth = 3;
      for (let i = 0; i < 8; i++) {
        const x = rnd() * W, y = 1080 + rnd() * 150;
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + 60, y);
        g.stroke();
      }
      g.fillStyle = "#3a2c3e";
      g.beginPath();
      g.ellipse(200, 1090, 130, 55, 0, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.ellipse(860, 1160, 160, 60, 0, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#2a1d2e";
      g.fillRect(0, 1260, W, 90);
    },

    // Lesson 13: a family campfire with tents, warm light and rising sparks.
    campfire() {
      sky([[0, "#0b0b1f"], [0.6, "#3a1d3a"], [1, "#6a2c3a"]]);
      stars(600, 380);
      glow(W / 2, 1120, 560, "rgba(255, 160, 60, 0.75)");
      poly([[W * 0.22 - 200, 1240], [W * 0.22, 960], [W * 0.22 + 200, 1240]], "#1a0f22");
      poly([[W * 0.78 - 200, 1240], [W * 0.78, 960], [W * 0.78 + 200, 1240]], "#1a0f22");
      g.fillStyle = "#120818";
      g.fillRect(0, 1240, W, 110);
      g.strokeStyle = "#4a2a1a";
      g.lineWidth = 22;
      g.lineCap = "round";
      g.beginPath();
      g.moveTo(W / 2 - 90, 1250);
      g.lineTo(W / 2 + 90, 1200);
      g.moveTo(W / 2 + 90, 1250);
      g.lineTo(W / 2 - 90, 1200);
      g.stroke();
      for (let i = 0; i < 3; i++) {
        const x = W / 2 - 60 + i * 60;
        const h = 140 + rnd() * 80;
        poly([[x - 40, 1220], [x, 1220 - h], [x + 40, 1220]], i === 1 ? "#ffd166" : "#ff8c42");
      }
      for (let i = 0; i < 30; i++) {
        circle(W / 2 + (rnd() - 0.5) * 400, 700 + rnd() * 500, 2 + rnd() * 2, "#ffd166");
      }
    },
  };

  (scenes[key] || scenes.fallingStar)();

  // Soft dark band behind the quote so the text stays readable.
  g.fillStyle = "rgba(8, 4, 20, 0.35)";
  g.fillRect(0, 400, W, 700);
}
