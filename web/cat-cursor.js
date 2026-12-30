/*! Local adaptation of Cat cursor by @bitan_builds. https://www.catcursor.space/ · https://cat-cursor-xi.vercel.app/ — see NOTICE.md */
(() => {
  "use strict";
  function makeEngine(module, require) {
    const engine = Object.create(null);
    (function (UA) {
  const Kq = Math.PI / 180,
    aV = () => ({
      root: {
        x: 0,
        y: 0,
        z: 0,
        yaw: 0,
        pitch: 0,
        roll: 0,
        pivotY: 0,
        squash: 1,
      },
      pelvis: { x: 0, y: 25, z: -15, roll: 0 },
      chest: { x: 0, y: 27, z: 13, roll: 0 },
      head: { x: 0, y: 50, z: 22, yaw: 0, pitch: 0, roll: 0 },
      earL: { pitch: 0, splay: 0 },
      earR: { pitch: 0, splay: 0 },
      legFL: { x: 10, y: 0, z: 17, curl: 0 },
      legFR: { x: -10, y: 0, z: 17, curl: 0 },
      legBL: { x: 10, y: 0, z: -17, curl: 0 },
      legBR: { x: -10, y: 0, z: -17, curl: 0 },
      tail: {
        lift: 35 * Kq,
        side: 0,
        curlUp: 40 * Kq,
        curlSide: 0,
        wave: 0,
        phase: 0,
        ground: 1,
      },
      eyes: { open: 1, lookX: 0, lookY: 0, happy: 0, dizzy: 0, phase: 0 },
      mouth: { open: 0 },
      spinner: { alpha: 0, phase: 0 },
      shadow: { alpha: 1, scale: 1 },
      fx: {
        zzz: 0,
        hearts: 0,
        stars: 0,
        impactL: 0,
        impactR: 0,
        purr: 0,
        meow: 0,
        loud: 1,
        boil: 0,
        phase: 0,
      },
    }),
    B = new Set([
      "root.yaw",
      "root.roll",
      "root.pitch",
      "head.yaw",
      "tail.phase",
    ]),
    VA = (qq, QA) => {
      for (const lA in QA) qq[lA] && Object.assign(qq[lA], QA[lA]);
      return qq;
    },
    z = (qq) => VA(aV(), qq || {}),
    rA = (qq) => Math.atan2(Math.sin(qq), Math.cos(qq)),
    aq = (qq, QA, lA) => {
      const $A = {};
      for (const JA in qq) {
        $A[JA] = {};
        for (const OA in qq[JA]) {
          const jA = qq[JA][OA],
            Gq = QA[JA][OA];
          $A[JA][OA] = B.has(JA + "." + OA)
            ? jA + rA(Gq - jA) * lA
            : jA + (Gq - jA) * lA;
        }
      }
      return $A;
    };
  ((UA.CatPose = {
    rest: aV,
    make: z,
    merge: VA,
    lerp: aq,
    wrap: rA,
    DEG: Kq,
  }),
    typeof module < "u" && (module.exports = UA.CatPose));
})(engine);
(function (UA) {
  "use strict";
  const Kq = { elev: 22, head: 0.8, headPull: 0.85 },
    aV = (Kq.elev * Math.PI) / 180,
    B = Math.sin(aV),
    VA = Math.cos(aV),
    {
      sin: z,
      cos: rA,
      sqrt: aq,
      abs: qq,
      min: QA,
      max: lA,
      PI: $A,
      hypot: JA,
      atan2: OA,
    } = Math,
    jA = $A * 2,
    Gq = {
      ink: "#050505",
      sticker: "#F6F6F3",
      rim: "#414141",
      amber: "#EAB73C",
      grey: "#8d8d8d",
      shadow: "0,0,0",
    },
    Iq = {
      skull: [26, 20, 21.5],
      thigh: 11.5,
      shin: 11,
      upper: 10.5,
      fore: 10.5,
      tailN: 12,
      tailLen: 52,
      tailR0: 4.5,
      tailR1: 1.7,
      outline: 3.1,
      eyeAz: 0.485,
      eyeEl: 0.12,
      eyeR: 5.6,
      eyeW: 1.5,
      spinEl: 0.99,
      spinR: 7.4,
      spokeL: 5.4,
      spokeW: 3.5,
    },
    IV = {
      black: {
        label: "Black cat",
        fur: Gq.ink,
        rim: Gq.rim,
        eye: Gq.amber,
        lid: Gq.amber,
        pupil: null,
        spin: [
          [255, 255, 255],
          [62, 62, 62],
        ],
        stripe: null,
        mouth: "#A32A38",
      },
      orange: {
        label: "Orange striped cat",
        fur: "#EE8E35",
        rim: "#B4520F",
        eye: "#FFF3D6",
        lid: "#4A1F06",
        pupil: "#1D0D04",
        spin: [
          [255, 255, 255],
          [190, 92, 20],
        ],
        stripe: "#C55F14",
        mouth: "#6B1420",
      },
    },
    yq = {
      dim: Iq,
      head: Kq.head,
      headPull: Kq.headPull,
      scale: 1,
      body: {
        pelvis: [14.8, 19],
        mid: [14.4, 19],
        chest: [14.6, 16.4],
        neck: [10.6, 12.6],
        front: [7.4, 6.4],
        back: [
          [8.6, 12],
          [7.2, 9.5],
        ],
        paw: 5.1,
        foot: [4.5, 7, 5.2],
      },
      earMelt: 2,
      word: "MEOW",
      eyes: !0,
      mouth: !0,
    },
    DV = { cat: yq };
  let Fq = "black",
    gq = IV.black,
    Eq = yq,
    fA = Iq;
  function eq(o) {
    ((gq = IV[o] || IV[Fq]), (Eq = DV[gq.animal || "cat"]), (fA = Eq.dim));
  }
  function iq(o, Q) {
    const y = (DV[o] = Object.assign({}, yq, Q, {
      dim: Object.assign({}, Iq, Q.dim),
      body: Object.assign({}, yq.body, Q.body),
    }));
    for (const F in Q.coats)
      IV[F] = Object.assign({ animal: o, stripe: null }, Q.coats[F]);
    return y;
  }
  const cq = (o, Q, y) => (o < Q ? Q : o > y ? y : o),
    HA = (o, Q, y) => {
      const F = cq((o - Q) / (y - Q), 0, 1);
      return F * F * (3 - 2 * F);
    },
    LA = (o, Q, y) => o + (Q - o) * y,
    tA = (o, Q, y) => ({ x: o, y: Q, z: y }),
    Qq = (o, Q, y = 1) => tA(o.x + Q.x * y, o.y + Q.y * y, o.z + Q.z * y),
    wA = (o, Q) => tA(o.x - Q.x, o.y - Q.y, o.z - Q.z),
    Wq = (o, Q) => o.x * Q.x + o.y * Q.y + o.z * Q.z,
    tV = (o) => JA(o.x, o.y, o.z),
    fq = (o, Q) => {
      const y = tV(o);
      return y > 1e-6 ? tA(o.x / y, o.y / y, o.z / y) : Q || tA(0, 0, 1);
    },
    Oq = (o, Q, y) => tA(LA(o.x, Q.x, y), LA(o.y, Q.y, y), LA(o.z, Q.z, y)),
    wV = (o, Q) =>
      tA(o.y * Q.z - o.z * Q.y, o.z * Q.x - o.x * Q.z, o.x * Q.y - o.y * Q.x),
    _q = (o, Q, y, F) => {
      const J = 1 - F,
        G = J * J,
        X = 2 * J * F,
        A = F * F;
      return tA(
        o.x * G + Q.x * X + y.x * A,
        o.y * G + Q.y * X + y.y * A,
        o.z * G + Q.z * X + y.z * A,
      );
    },
    iV = (o, Q, y) => {
      const F = rA(y),
        J = z(y),
        G = Wq(o, Q) * (1 - F),
        X = wV(Q, o);
      return tA(
        o.x * F + X.x * J + Q.x * G,
        o.y * F + X.y * J + Q.y * G,
        o.z * F + X.z * J + Q.z * G,
      );
    },
    Tq = (o) => ({
      x: o.x,
      y: o.z * B - o.y * VA,
      depth: o.z * VA + o.y * B,
    });
  function gV(o) {
    const Q = cq(o.squash == null ? 1 : o.squash, 0.4, 2),
      y = 1 / aq(Q),
      F = o.pivotY || 0,
      J = rA(o.yaw),
      G = z(o.yaw),
      X = rA(o.pitch),
      A = z(o.pitch),
      e = rA(o.roll),
      a = z(o.roll),
      c = (p, T, R) => {
        const iA = p * e - T * a,
          W = p * a + T * e,
          b = W * X - R * A,
          qA = W * A + R * X;
        return tA(iA * J + qA * G, b, -iA * G + qA * J);
      },
      h = {
        lift: 0,
        kx: y,
        sq: Q,
        dir: (p) => c(p.x, p.y, p.z),
        vec: (p) => c(p.x * y, p.y * Q, p.z * y),
        pt: (p) => {
          const T = c(p.x * y, p.y * Q - F, p.z * y);
          return tA(T.x + o.x, T.y + F + o.y + h.lift, T.z + o.z);
        },
      };
    return h;
  }
  function uV(o, Q, y, F, J) {
    let G = wA(Q, o),
      X = tV(G);
    const A = (y + F) * 0.985;
    let e = Q;
    if (X > A) {
      const R = QA(X / A, 1.7);
      ((y *= R),
        (F *= R),
        X > A * 1.7 &&
          ((e = Qq(o, G, (A * 1.7) / X)), (G = wA(e, o)), (X = A * 1.7)));
    }
    const a = fq(G, tA(0, -1, 0)),
      c = lA(X, qq(y - F) + 0.5);
    let h = Qq(J, a, -Wq(J, a));
    (tV(h) < 0.05 && (h = Qq(tA(0, 1, 0), a, -a.y)), (h = fq(h, tA(0, 1, 0))));
    const p = cq((y * y - F * F + c * c) / (2 * c), -y, y),
      T = aq(lA(0, y * y - p * p));
    return { knee: Qq(Qq(o, a, p), h, T), paw: e };
  }
  function cA(o) {
    const Q = o,
      y = gV(Q.root),
      F = tA(Q.pelvis.x, Q.pelvis.y, Q.pelvis.z),
      J = tA(Q.chest.x, Q.chest.y, Q.chest.z),
      G = wA(J, F),
      X = fq(G),
      A = tV(G),
      e = HA(X.y, 0.05, 0.85),
      a = fq(tA(G.x, 0, lA(G.z, -6) + 9 + 6 * e)),
      c = tA(a.z, 0, -a.x),
      h = (Yq, CA, sq, Vq, Mq, Jq) => {
        const sV = rA(Jq),
          CV = z(Jq),
          cV = CA * sq,
          UV = -Vq,
          dV = cV * sV - UV * CV,
          GV = cV * CV + UV * sV;
        return Qq(Qq(tA(Yq.x, Yq.y + GV, Yq.z), c, dV), a, Mq);
      };
    let p = tA(-a.x * e, 1 - e, -a.z * e);
    p = fq(Qq(p, X, -Wq(p, X)), tA(0, 1, 0));
    const T = cq(1.5 + (28 - A) * 0.35, -2, 7),
      R = Qq(Oq(F, J, 0.5), p, T),
      iA = 8 - QA(y.pt(F).y - Q.root.y, y.pt(J).y - Q.root.y);
    y.lift = lA(0, iA);
    const W = Q.head,
      b = rA(W.yaw),
      qA = z(W.yaw),
      i = rA(W.pitch),
      I = z(W.pitch),
      E = rA(W.roll),
      S = z(W.roll),
      U = (Yq, CA, sq) => {
        const Vq = Yq * E - CA * S,
          Mq = Yq * S + CA * E,
          Jq = Mq * i - sq * I,
          sV = Mq * I + sq * i;
        return tA(Vq * b + sV * qA, Jq, -Vq * qA + sV * b);
      },
      m = Eq.head,
      D = y.vec(U(m, 0, 0)),
      u = y.vec(U(0, m, 0)),
      k = y.vec(U(0, 0, m)),
      f = y.pt(Oq(J, tA(W.x, W.y, W.z), Eq.headPull)),
      v = fA.skull,
      BA = JA(D.y * v[0], u.y * v[1], k.y * v[2]);
    f.y += lA(0, BA - (f.y - Q.root.y));
    const uA = (Yq, CA, sq) =>
        tA(
          f.x + D.x * Yq + u.x * CA + k.x * sq,
          f.y + D.y * Yq + u.y * CA + k.y * sq,
          f.z + D.z * Yq + u.z * CA + k.z * sq,
        ),
      AA = {},
      N = (Yq, CA, sq, Vq) => {
        const Mq = sq
            ? h(J, CA, 8.6, 5 + 1 * e, 1 + 9.5 * e, Q.chest.roll || 0)
            : h(F, CA, 9.2 + 2 * e, 5 - 4 * e, 2.5 * e, Q.pelvis.roll || 0),
          Jq = HA(Vq.y, 4, 16),
          sV = cq(Vq.curl || 0, 0, 1),
          CV = fq(Qq(tA(0.1 * CA, 0, 1), a, 0.6)),
          cV = tA(Vq.x, Vq.y + 4.6, Vq.z),
          UV = fq(wA(cV, Mq), tA(0, -1, 0)),
          dV = wV(UV, c),
          GV = sq ? -1 : 1,
          FV = Qq(
            Qq(
              tA(dV.x * GV, dV.y * GV, dV.z * GV),
              sq ? tA(0, 1, 0) : a,
              0.7 * GV * Wq(UV, c) ** 2,
            ),
            c,
            0.28 * CA,
          ),
          KV = sq
            ? uV(Mq, cV, fA.upper, fA.fore, FV)
            : uV(Mq, cV, fA.thigh, fA.shin, FV),
          LV = fq(Qq(fq(wA(KV.paw, KV.knee), tA(0, -1, 0)), a, sq ? 0.9 : 0));
        let fV = fq(Oq(CV, LV, Jq * 0.85), CV);
        fV = fq(Oq(fV, tA(0, -1, -0.25), sV * 0.8), CV);
        const TV = Qq(KV.paw, fV, 1.8);
        ((TV.y -= 0.2),
          (AA[Yq] = {
            hip: y.pt(Mq),
            knee: y.pt(KV.knee),
            paw: y.pt(KV.paw),
            foot: y.pt(TV),
            toe: y.pt(Qq(TV, fV, 6.5)),
            dir: fV,
            _side: CA,
            _front: sq,
            floor: y.pt(tA(Vq.x, Vq.y, Vq.z)),
          }));
      };
    (N("legFL", 1, !0, Q.legFL),
      N("legFR", -1, !0, Q.legFR),
      N("legBL", 1, !1, Q.legBL),
      N("legBR", -1, !1, Q.legBR));
    const O = Q.tail,
      H = fA.tailN,
      aA = fA.tailLen / H;
    let MA = tA(-a.x * rA(O.lift), z(O.lift), -a.z * rA(O.lift)),
      x = tA(a.x * z(O.lift), rA(O.lift), a.z * z(O.lift));
    ((MA = iV(MA, tA(0, 1, 0), -O.side)), (x = iV(x, tA(0, 1, 0), -O.side)));
    let gA = Qq(Qq(Qq(F, X, -9 - 1 * e), a, -3 - 7 * e), p, 3 * (1 - e));
    ((MA = y.dir(MA)), (x = y.dir(x)));
    const TA = [y.pt(gA)],
      NA = Q.root.y,
      Cq = cq(O.ground == null ? 1 : O.ground, 0, 1),
      K = (Yq) => LA(fA.tailR0, fA.tailR1, Math.pow(Yq / H, 0.9));
    Cq && (TA[0].y = lA(TA[0].y, LA(TA[0].y, NA + K(0), Cq)));
    let sA = 0,
      dA = y.dir(tA(-a.x, 0, -a.z));
    {
      const Yq = y.dir(iV(tA(-a.x, 0, -a.z), tA(0, 1, 0), -O.side)),
        CA = JA(Yq.x, Yq.z);
      dA = CA > 0.05 ? { x: Yq.x / CA, z: Yq.z / CA } : { x: 0, z: 1 };
    }
    for (let Yq = 1; Yq <= H; Yq++) {
      const CA = wV(x, MA),
        sq = Yq / H,
        Vq = (O.wave || 0) * z((O.phase || 0) - 3.6 * sq) * (0.15 + 0.85 * sq),
        Mq = (O.curlSide || 0) / H + (Vq - sA),
        Jq = (O.curlUp || 0) / H;
      sA = Vq;
      const sV = fq(Qq(Qq(MA, CA, -Math.tan(cq(Mq, -1.2, 1.2))), x, 0)),
        CV = Qq(tA(sV.x * rA(Jq), sV.y * rA(Jq), sV.z * rA(Jq)), x, z(Jq));
      ((x = fq(Qq(x, sV, -z(Jq) / lA(0.2, rA(Jq))))),
        (MA = fq(CV)),
        (x = fq(Qq(x, MA, -Wq(x, MA)))));
      const cV = TA[Yq - 1];
      let UV = Qq(cV, MA, aA);
      const dV = NA + K(Yq);
      if (Cq && UV.y < dV) {
        const GV = UV,
          FV = x,
          KV = QA(1, (dV - UV.y) / aA),
          LV = LA(UV.y, dV, Cq),
          fV = cq(LV - cV.y, -aA, aA),
          TV = aq(lA(0.05, aA * aA - fV * fV)),
          ZV = lA(0, 0.45 - (MA.x * dA.x + MA.z * dA.z));
        let zV = MA.x + dA.x * ZV,
          WV = MA.z + dA.z * ZV;
        const jV = JA(zV, WV);
        ((zV /= jV),
          (WV /= jV),
          (UV = tA(cV.x + zV * TV, LV, cV.z + WV * TV)),
          (MA = fq(wA(UV, cV))),
          (x = Qq(x, tA(0, 1, 0), 3 * KV * Cq)),
          (x = fq(Qq(x, MA, -Wq(x, MA)), tA(0, 1, 0))),
          Cq < 1 &&
            ((UV = Oq(GV, UV, Cq)),
            (MA = fq(wA(UV, cV))),
            (x = Oq(FV, x, Cq)),
            (x = fq(Qq(x, MA, -Wq(x, MA)), FV))));
      }
      {
        const GV = JA(MA.x, MA.z),
          FV = dA.x * (1 - GV) + MA.x,
          KV = dA.z * (1 - GV) + MA.z,
          LV = JA(FV, KV) || 1;
        dA = { x: FV / LV, z: KV / LV };
      }
      TA.push(UV);
    }
    const $ = {
        pelvis: y.pt(F),
        chest: y.pt(J),
        spine: y.pt(Oq(Oq(F, J, 0.5), R, 0.5)),
      },
      KA = Qq(J, X, 6),
      Dq = tA(KA.x, KA.y, KA.z),
      bq = Oq(y.pt(Dq), f, 0.45),
      QV = (Yq, CA) => {
        if (Eq.ears) {
          const Mq = Eq.ears(Yq, CA, !1, nq),
            Jq = Mq[0],
            sV = Mq[Mq.length - 1];
          return { tip: uA(Jq.x, Jq.y, Jq.z), base: uA(sV.x, sV.y, sV.z) };
        }
        const sq = ZA(Yq, CA, 0),
          Vq = ZA(Yq, CA, lq.H);
        return { base: uA(Vq.x, Vq.y, Vq.z), tip: uA(sq.x, sq.y, sq.z) };
      },
      hV = {
        root: tA(Q.root.x, Q.root.y, Q.root.z),
        pelvis: $.pelvis,
        spine: $.spine,
        chest: $.chest,
        neck: bq,
        head: f,
        earL: QV(1, Q.earL),
        earR: QV(-1, Q.earR),
        legFL: AA.legFL,
        legFR: AA.legFR,
        legBL: AA.legBL,
        legBR: AA.legBR,
        tail: TA,
        headAxes: { x: D, y: u, z: k },
      };
    return (
      hV.tail.forEach((Yq, CA) => {
        hV["tail" + CA] = Yq;
      }),
      Object.defineProperty(hV, "_", {
        value: {
          F: y,
          mid: y.pt(R),
          neckCtl: y.pt(Dq),
          back: y.dir(p),
          up: e,
          sl: A,
          tr: K,
          hp: uA,
        },
        enumerable: !1,
      }),
      hV
    );
  }
  const lq = { tipX: 15.5, tipY: 41, tipZ: -2.5, H: 25 },
    _A = (o, Q, y) => Q * Math.pow(1 - Math.pow(1 - QA(o / 34, 1), y), 0.86),
    SA = (o) => ({
      o: 1 + _A(o, 10.4, 1.9),
      i: 1 + _A(o, 12.5, 1.6),
      th: 1 + _A(o, 9.5, 1.5),
    });
  function ZA(o, Q, y) {
    const F = SA(y),
      J = HA(-y, -34, -10);
    let G = lq.tipX + (F.o - F.i) / 2,
      X = lq.tipY - y,
      A = lq.tipZ + 0.06 * y;
    const e = 15,
      a = 13,
      c = -2,
      h = -(Q.pitch || 0) * J,
      p = -(Q.splay || 0) * J;
    let T = G - e,
      R = X - a,
      iA = A - c,
      W;
    return (
      (W = R * rA(h) - iA * z(h)),
      (iA = R * z(h) + iA * rA(h)),
      (R = W),
      (W = T * rA(p) - R * z(p)),
      (R = T * z(p) + R * rA(p)),
      (T = W),
      {
        x: o * (e + T),
        y: a + R,
        z: c + iA,
        hw: (F.o + F.i) / 2,
        th: F.th,
        a: h,
        b: o * p,
      }
    );
  }
  const oA = 150,
    GA = Float64Array,
    kA = new GA(oA),
    PA = new GA(oA),
    Uq = new GA(oA),
    pq = new GA(oA),
    Pq = new GA(oA),
    wq = new GA(oA),
    Bq = new GA(oA),
    $q = new GA(oA),
    xq = new GA(oA),
    RA = new GA(oA),
    rV = new GA(oA),
    lV = new GA(oA),
    RV = new GA(oA),
    eV = new GA(oA),
    MV = new GA(oA),
    M = new GA(oA),
    _ = new GA(oA),
    hA = new GA(oA),
    d = new GA(oA),
    DA = new GA(oA),
    n = new GA(oA),
    Y = new GA(oA),
    s = new GA(oA),
    t = new Uint8Array(oA),
    l = 48,
    q = new GA(l),
    V = new GA(l);
  for (let o = 0; o < l; o++)
    ((q[o] = rA((o / l) * jA)), (V[o] = z((o / l) * jA)));
  const r = new GA(oA * l),
    g = new GA(oA * l),
    C = new GA(oA * l),
    w = new GA(oA * l),
    L = 0.34,
    P = 0.13,
    EA = 34;
  let Z = 0,
    IA = [];
  const zA = 0,
    rq = 5,
    nA = 6,
    vA = 7,
    WA = 8;
  function jq(o, Q, y, F, J, G, X, A, e) {
    const a = Z++;
    if (e != null) {
      const E = aq(G),
        S = Q.y - e;
      if (S < E) {
        const U = lA(0.3, S / E),
          m = Math.pow(U, -0.22);
        ((F *= U * m),
          (X *= U * m),
          (G *= U * U),
          (y *= m * m),
          (J *= m * m),
          (A *= m * m));
      }
    }
    ((t[a] = o),
      (pq[a] = Q.y),
      (kA[a] = Q.x),
      (PA[a] = Q.z * B - Q.y * VA),
      (Uq[a] = Q.z * VA + Q.y * B));
    const c = y,
      h = J * B - F * VA,
      p = A * B * B - 2 * X * B * VA + G * VA * VA,
      T = J * VA + F * B,
      R = A * B * VA + X * (B * B - VA * VA) - G * B * VA,
      iA = A * VA * VA + 2 * X * B * VA + G * B * B;
    ((Bq[a] = c), ($q[a] = h), (xq[a] = p), (RA[a] = T), (rV[a] = R));
    const W = lA(c * p - h * h, 1e-6);
    ((lV[a] = p / W),
      (RV[a] = -h / W),
      (eV[a] = c / W),
      (MV[a] = lV[a] * T + RV[a] * R),
      (M[a] = RV[a] * T + eV[a] * R),
      (_[a] = lA(0, iA - (MV[a] * T + M[a] * R))),
      (Pq[a] = lA(c, p) * 1.001 + 0.001),
      (Pq[a] = c + p),
      (wq[a] = aq((c + p) / 2)));
    const b = Math.exp(-lA(0, Q.y) / EA),
      qA = L * b,
      i = P * b,
      I = EA * (1 - b);
    ((hA[a] = Q.x + L * I),
      (d[a] = Q.z + P * I),
      (DA[a] = y + 2 * qA * F + qA * qA * G),
      (n[a] = J + qA * X + i * F + qA * i * G),
      (Y[a] = A + 2 * i * X + i * i * G));
    {
      const E = (DA[a] + Y[a]) / 2,
        S = JA((DA[a] - Y[a]) / 2, n[a]);
      s[a] = aq(lA(0, o >= vA ? E + S : E - S));
    }
    return a;
  }
  function YA(o, Q, y) {
    ((Z = 0), (IA = []));
    const F = o._,
      J = F.F,
      G = F.up,
      X = Q.root.y,
      A = J.vec(tA(1, 0, 0)),
      e = J.vec(tA(0, 1, 0)),
      a = J.vec(tA(0, 0, 1)),
      c = [A, e, a],
      h = (N, O) => c[0][N] * c[0][O] + c[1][N] * c[1][O] + c[2][N] * c[2][O],
      p = [
        h("x", "x"),
        h("x", "y"),
        h("x", "z"),
        h("y", "y"),
        h("y", "z"),
        h("z", "z"),
      ],
      T = (N, O, H, aA) => {
        const MA = H * H;
        return jq(
          N,
          O,
          p[0] * MA,
          p[1] * MA,
          p[2] * MA,
          p[3] * MA,
          p[4] * MA,
          p[5] * MA,
          aA,
        );
      },
      R = (N, O, H) => IA.push({ part: N, a: O, b: Z - 1, rim: H });
    let iA = 0;
    const W = (N) => {
      R(nA, N, iA++ ? 0 : 2);
    };
    let b = Z;
    const qA = cq(Math.pow(28 / lA(F.sl, 8), 0.25), 0.93, 1.13),
      i = Eq.body,
      I = LA(...i.pelvis, G) * qA,
      E = LA(...i.mid, G) * qA,
      S = LA(...i.chest, G) * qA,
      U = LA(...i.neck, G),
      m = y ? 10 : 5,
      D = y ? 8 : 3;
    for (let N = 0; N <= m; N++) {
      const O = N / m,
        H = (1 - O) * (1 - O) * I + 2 * O * (1 - O) * E + O * O * S;
      T(zA, _q(o.pelvis, F.mid, o.chest, O), H, X);
    }
    for (let N = 1; N <= D; N++) {
      const O = N / D;
      T(zA, _q(o.chest, F.neckCtl, o.head, O), LA(S, U, aq(O)), X);
    }
    (R(zA, b, 0),
      (F.chestAt = b + m),
      ["legFL", "legFR", "legBL", "legBR"].forEach((N, O) => {
        const H = o[N],
          aA = Oq(H.hip, H._front ? o.chest : o.pelvis, 0.22);
        b = Z;
        const MA = tA(
            H.knee.x * 1.7 - (H.hip.x + H.paw.x) * 0.35,
            H.knee.y * 1.7 - (H.hip.y + H.paw.y) * 0.35,
            H.knee.z * 1.7 - (H.hip.z + H.paw.z) * 0.35,
          ),
          x = H._front ? i.front[0] : LA(...i.back[0], G),
          gA = H._front ? i.front[1] : LA(...i.back[1], G),
          TA = i.paw,
          NA = y ? 8 : 4;
        for (let Dq = 0; Dq <= NA; Dq++) {
          const bq = Dq / NA;
          T(
            1 + O,
            _q(aA, MA, H.paw, bq),
            (1 - bq) * (1 - bq) * x + 2 * bq * (1 - bq) * gA + bq * bq * TA,
            X,
          );
        }
        const Cq = J.vec(H.dir),
          K = i.foot[0] ** 2,
          sA = i.foot[1] ** 2 - K,
          dA = fq(wV(tA(0, 1, 0), H.dir), tA(1, 0, 0)),
          $ = J.vec(dA),
          KA = i.foot[2] ** 2 - K;
        (jq(
          1 + O,
          H.foot,
          p[0] * K + Cq.x * Cq.x * sA + $.x * $.x * KA,
          p[1] * K + Cq.x * Cq.y * sA + $.x * $.y * KA,
          p[2] * K + Cq.x * Cq.z * sA + $.x * $.z * KA,
          p[3] * K + Cq.y * Cq.y * sA + $.y * $.y * KA,
          p[4] * K + Cq.y * Cq.z * sA + $.y * $.z * KA,
          p[5] * K + Cq.z * Cq.z * sA + $.z * $.z * KA,
          X,
        ),
          R(1 + O, b, 1));
      }),
      (b = Z));
    const u = fA.tailN;
    for (let N = 0; N <= u; N++)
      if ((T(rq, o.tail[N], F.tr(N)), y && N < u)) {
        const O = o.tail[lA(0, N - 1)],
          H = o.tail[N],
          aA = o.tail[N + 1],
          MA = o.tail[QA(u, N + 2)];
        T(
          rq,
          tA(
            (9 * (H.x + aA.x) - O.x - MA.x) / 16,
            (9 * (H.y + aA.y) - O.y - MA.y) / 16,
            (9 * (H.z + aA.z) - O.z - MA.z) / 16,
          ),
          F.tr(N + 0.5),
        );
      }
    R(rq, b, 1);
    const k = o.headAxes,
      f = fA.skull,
      v = k.x,
      BA = k.y,
      uA = k.z,
      AA = (N, O, H, aA, MA, x, gA, TA) => {
        const NA = x * x,
          Cq = gA * gA,
          K = TA * TA;
        return jq(
          N,
          O,
          H.x * H.x * NA + aA.x * aA.x * Cq + MA.x * MA.x * K,
          H.x * H.y * NA + aA.x * aA.y * Cq + MA.x * MA.y * K,
          H.x * H.z * NA + aA.x * aA.z * Cq + MA.x * MA.z * K,
          H.y * H.y * NA + aA.y * aA.y * Cq + MA.y * MA.y * K,
          H.y * H.z * NA + aA.y * aA.z * Cq + MA.y * MA.z * K,
          H.z * H.z * NA + aA.z * aA.z * Cq + MA.z * MA.z * K,
        );
      };
    if (((b = Z), AA(nA, o.head, v, BA, uA, f[0], f[1], f[2]), Eq.skull))
      for (const N of Eq.skull(Q, nq)) {
        (W(b), (b = Z));
        for (const O of N) AA(nA, F.hp(O.x, O.y, O.z), v, BA, uA, ...O.r);
      }
    if ((W(b), Eq.lumps))
      for (const N of Eq.lumps(o, Q, nq)) {
        b = Z;
        for (const O of N) T(zA, O.p, O.r, O.free ? null : X);
        R(zA, b, 0);
      }
    [
      [vA, 1, Q.earL],
      [WA, -1, Q.earR],
    ].forEach(([N, O, H]) => {
      b = Z;
      const aA = Eq.ears && Eq.ears(O, H, y, nq),
        MA = aA ? aA.length : y ? 12 : 6;
      for (let x = 0; x < MA; x++) {
        const gA = x / (MA - 1),
          TA = lq.H * (0.4 * gA + 0.6 * gA * gA),
          NA = aA ? aA[x] : ZA(O, H, TA),
          Cq = rA(NA.a),
          K = z(NA.a),
          sA = rA(NA.b),
          dA = z(NA.b),
          $ = (KA, Dq, bq) => {
            const QV = Dq * Cq - bq * K,
              hV = Dq * K + bq * Cq,
              Yq = KA * sA - QV * dA,
              CA = KA * dA + QV * sA;
            return tA(
              v.x * Yq + BA.x * CA + uA.x * hV,
              v.y * Yq + BA.y * CA + uA.y * hV,
              v.z * Yq + BA.z * CA + uA.z * hV,
            );
          };
        AA(
          N,
          F.hp(NA.x, NA.y, NA.z),
          $(1, 0, 0),
          $(0, 1, 0),
          $(0, 0, 1),
          NA.hw,
          aA ? NA.hh : 1 + 0.03 * TA,
          NA.th,
        );
      }
      (R(N, b, 3),
        !(aA && Eq.earLoose) &&
          ((b = Z - 1),
          AA(nA, o.head, v, BA, uA, f[0] * 0.995, f[1] * 0.995, f[2] * 0.995),
          R(N, b, 0)));
    });
  }
  function vq(o) {
    for (let Q = 0; Q < Z; Q++) {
      const y = Bq[Q],
        F = $q[Q],
        J = xq[Q],
        G = kA[Q],
        X = PA[Q],
        A = Q * l;
      for (let e = 0; e < l; e += o) {
        const a = q[e],
          c = V[e],
          h = y * a + F * c,
          p = F * a + J * c,
          T = aq(h * a + p * c);
        ((r[A + e] = G + h / T),
          (g[A + e] = X + p / T),
          (C[A + e] = G * a + X * c + T));
      }
    }
  }
  function hq(o, Q, y) {
    let F = -1e9;
    for (let J = 0; J < Z; J++) {
      if ((y >> t[J]) & 1) continue;
      const G = o - kA[J],
        X = Q - PA[J];
      if (G * G + X * X > Pq[J]) continue;
      const A = 1 - (G * G * lV[J] + 2 * G * X * RV[J] + X * X * eV[J]);
      if (A <= 0) continue;
      const e = Uq[J] + MV[J] * G + M[J] * X + aq(A * _[J]);
      e > F && (F = e);
    }
    return F;
  }
  function oq(o, Q, y) {
    const F = cq(Q.shadow.alpha, 0, 1) * 0.16;
    if (F <= 0.002) return;
    const J = Q.shadow.scale == null ? 1 : Q.shadow.scale,
      G = y ? 11 : 8,
      X = Q.root.x,
      A = Q.root.z,
      e = 4;
    (o.save(), o.transform(1, 0, 0, B, 0, 0));
    for (let a = 0; a < Z; a++) {
      const c = a * l,
        h = X + (hA[a] - X) * J,
        p = A + (d[a] - A) * J,
        T = DA[a] * J * J,
        R = n[a] * J * J,
        iA = Y[a] * J * J;
      for (let W = 0; W < l; W += e) {
        const b = q[W],
          qA = V[W],
          i = T * b + R * qA,
          I = R * b + iA * qA,
          E = aq(i * b + I * qA);
        ((r[c + W] = h + i / E),
          (g[c + W] = p + I / E),
          (C[c + W] = h * b + p * qA + E),
          (w[c + W] = E * 0.95));
      }
    }
    o.fillStyle =
      "rgba(" + Gq.shadow + "," + (1 - Math.pow(1 - F, 1 / G)).toFixed(5) + ")";
    for (let a = 0; a < G; a++) {
      const c = LA(-4.5, 4.5, a / (G - 1));
      o.beginPath();
      for (const h of IA) {
        const p =
            h.part >= vA && h.b > h.a
              ? h.b - h.a
              : h.a === h.b
                ? 1
                : h.part === rq
                  ? 2
                  : 1,
          T = lA(h.b, h.a + 1);
        for (let R = h.a; R < T; R += p) {
          const iA = QA(R + p, h.b),
            W = R * l,
            b = iA * l,
            qA = c * (0.55 + lA(0, pq[R]) / 38),
            i = c * (0.55 + lA(0, pq[iA]) / 38);
          if (!(qA < -s[R] && i < -s[iA])) {
            for (let I = 0; I < l; I += e) {
              const E = q[I],
                S = V[I],
                U = C[W + I],
                m = C[b + I],
                D = lA(qA, -w[W + I]),
                u = lA(i, -w[b + I]),
                k = U + D >= m + u,
                f = (k ? W : b) + I,
                v = k ? D : u;
              I
                ? o.lineTo(r[f] + E * v, g[f] + S * v)
                : o.moveTo(r[f] + E * v, g[f] + S * v);
            }
            o.closePath();
          }
        }
      }
      o.fill();
    }
    o.restore();
  }
  const XA = 7,
    Sq = 30;
  let FA = 0,
    pA = 0,
    mq = 0,
    qV = 0,
    uq = 1,
    yV = 0,
    j = [],
    xA = null,
    eA = null,
    yA = null,
    tq = null;
  function mA(o) {
    let Q = 1e9,
      y = 1e9,
      F = -1e9,
      J = -1e9;
    for (let X = 0; X < Z; X++) {
      const A = aq(Bq[X]),
        e = aq(xq[X]);
      ((Q = QA(Q, kA[X] - A)),
        (F = lA(F, kA[X] + A)),
        (y = QA(y, PA[X] - e)),
        (J = lA(J, PA[X] + e)));
    }
    ((uq = o > 3 ? 0.55 : cq(3.2 / o, 1, 1.25)),
      (mq = Math.floor((Q - XA) / uq) * uq),
      (qV = Math.floor((y - XA) / uq) * uq),
      (FA = Math.ceil((F + XA - mq) / uq) + 1),
      (pA = Math.ceil((J + XA - qV) / uq) + 1));
    const G = FA * pA;
    G > yV &&
      ((yV = Math.ceil(G * 1.3)),
      (j = Array.from({ length: 9 }, () => new Float32Array(yV))),
      (xA = new Float32Array(yV)),
      (eA = new Float32Array(yV)),
      (yA = new Float32Array(yV)),
      (tq = new Int32Array(yV * 2)));
  }
  function bA(o, Q, y, F, J, G = 0) {
    const X = Q * l,
      A = y * l,
      e = w,
      a = l / 8;
    for (let D = 0; D < l; D += F) e[D] = lA(C[X + D], C[A + D]) - G;
    const c = lA(0, Math.floor((-e[l / 2] - XA - mq) / uq)),
      h = QA(FA - 1, Math.ceil((e[0] + XA - mq) / uq)),
      p = lA(0, Math.floor((-e[(l * 3) / 4] - XA - qV) / uq)),
      T = QA(pA - 1, Math.ceil((e[l / 4] + XA - qV) / uq)),
      R = e[0],
      iA = e[a],
      W = e[2 * a],
      b = e[3 * a],
      qA = e[4 * a],
      i = e[5 * a],
      I = e[6 * a],
      E = e[7 * a],
      S = (kA[Q] + kA[y]) / 2,
      U = (PA[Q] + PA[y]) / 2,
      m =
        lA(
          aq(lA(Bq[Q], xq[Q]) * 1 + qq($q[Q])),
          aq(lA(Bq[y], xq[y]) + qq($q[y])),
        ) +
        JA(kA[Q] - kA[y], PA[Q] - PA[y]) / 2 -
        G;
    for (let D = p; D <= T; D++) {
      const u = qV + D * uq,
        k = (u - U) * (u - U);
      for (let f = c; f <= h; f++) {
        const v = mq + f * uq,
          BA = D * FA + f,
          uA = o[BA];
        if (uA < -7) continue;
        const AA = m + (uA + J < XA ? uA + J : XA);
        if (AA < 0 || (v - S) * (v - S) + k > AA * AA) continue;
        const N = (v + u) * Math.SQRT1_2,
          O = (u - v) * Math.SQRT1_2;
        let H = v - R,
          aA = 0,
          MA = N - iA;
        if (
          (MA > H && ((H = MA), (aA = a)),
          (MA = u - W),
          MA > H && ((H = MA), (aA = 2 * a)),
          (MA = O - b),
          MA > H && ((H = MA), (aA = 3 * a)),
          (MA = -v - qA),
          MA > H && ((H = MA), (aA = 4 * a)),
          (MA = -N - i),
          MA > H && ((H = MA), (aA = 5 * a)),
          (MA = -u - I),
          MA > H && ((H = MA), (aA = 6 * a)),
          (MA = -O - E),
          MA > H && ((H = MA), (aA = 7 * a)),
          H > uA + J || H > XA)
        )
          continue;
        let x = aA + F;
        x === l && (x = 0);
        let gA = v * q[x] + u * V[x] - e[x],
          TA;
        if (
          ((x = aA ? aA - F : l - F), (TA = v * q[x] + u * V[x] - e[x]), gA > H)
        )
          do
            ((TA = H),
              (H = gA),
              (aA = aA + F === l ? 0 : aA + F),
              (x = aA + F === l ? 0 : aA + F),
              (gA = v * q[x] + u * V[x] - e[x]));
          while (gA > H);
        else
          for (; TA > H; )
            ((gA = H),
              (H = TA),
              (aA = aA ? aA - F : l - F),
              (x = aA ? aA - F : l - F),
              (TA = v * q[x] + u * V[x] - e[x]));
        const NA = 2 * H - TA - gA;
        if ((NA > 1e-6 && (H += ((gA - TA) * (gA - TA)) / (8 * NA)), J)) {
          const Cq = lA(J - qq(H - uA), 0) / J;
          o[BA] = QA(H, uA) - (Cq * Cq * J) / 4;
        } else H < uA && (o[BA] = H);
      }
    }
  }
  function Xq(o, Q, y) {
    for (; Q > 0; Q--) {
      const [F, J, G, X] = y || [0, 0, FA - 1, pA - 1];
      for (let A = J; A <= X; A++) {
        const e = A * FA + F,
          a = A * FA + G;
        ((yA[e] = o[e]), (yA[a] = o[a]));
        for (let c = e + 1; c < a; c++)
          yA[c] = (o[c - 1] + 2 * o[c] + o[c + 1]) * 0.25;
      }
      for (let A = J + 1; A < X; A++)
        for (let e = A * FA + F, a = A * FA + G; e <= a; e++)
          o[e] = (yA[e - FA] + 2 * yA[e] + yA[e + FA]) * 0.25;
    }
  }
  function zq(o, Q, y, F) {
    const J = FA * pA,
      G = [];
    tq.fill(-1, 0, J * 2);
    const [X, A, e, a] = F || [0, 0, FA - 1, pA - 1];
    for (let c = A; c < a; c++)
      for (let h = c * FA + X, p = c * FA + e; h < p; h++) {
        const T =
          (o[h] < Q ? 1 : 0) |
          (o[h + 1] < Q ? 2 : 0) |
          (o[h + FA + 1] < Q ? 4 : 0) |
          (o[h + FA] < Q ? 8 : 0);
        if (T === 0 || T === 15) continue;
        const R = h * 2,
          iA = (h + 1) * 2 + 1,
          W = (h + FA) * 2,
          b = h * 2 + 1;
        switch (T) {
          case 1:
            tq[b] = R;
            break;
          case 2:
            tq[R] = iA;
            break;
          case 3:
            tq[b] = iA;
            break;
          case 4:
            tq[iA] = W;
            break;
          case 6:
            tq[R] = W;
            break;
          case 7:
            tq[b] = W;
            break;
          case 8:
            tq[W] = b;
            break;
          case 9:
            tq[W] = R;
            break;
          case 11:
            tq[W] = iA;
            break;
          case 12:
            tq[iA] = b;
            break;
          case 13:
            tq[iA] = R;
            break;
          case 14:
            tq[R] = b;
            break;
          case 5:
            ((tq[b] = R), (tq[iA] = W));
            break;
          case 10:
            ((tq[R] = iA), (tq[W] = b));
            break;
        }
      }
    for (let c = A * FA * 2, h = QA(J, (a + 1) * FA) * 2; c < h; c++) {
      if (tq[c] < 0) continue;
      let p = [];
      for (let T = c; T >= 0 && tq[T] >= 0; ) {
        const R = T >> 1,
          iA = T & 1,
          W = o[R],
          b = o[iA ? R + FA : R + 1],
          qA = cq((Q - W) / (b - W), 0, 1),
          i = R % FA,
          I = (R - i) / FA;
        p.push(mq + (i + (iA ? 0 : qA)) * uq, qV + (I + (iA ? qA : 0)) * uq);
        const E = tq[T];
        ((tq[T] = -1), (T = E));
      }
      if (!(p.length < 12)) {
        for (let T = 0; T < y; T++) {
          const R = p.length,
            iA = new Array(R);
          for (let W = 0; W < R; W++)
            iA[W] = (p[(W - 2 + R) % R] + 2 * p[W] + p[(W + 2) % R]) / 4;
          p = iA;
        }
        G.push(p);
      }
    }
    return G;
  }
  function Nq(o, Q) {
    o.beginPath();
    for (const y of Q) {
      const F = y.length;
      o.moveTo((y[F - 2] + y[0]) / 2, (y[F - 1] + y[1]) / 2);
      for (let J = 0; J < F; J += 2) {
        const G = (J + 2) % F;
        o.quadraticCurveTo(
          y[J],
          y[J + 1],
          (y[J] + y[G]) / 2,
          (y[J + 1] + y[G + 1]) / 2,
        );
      }
      o.closePath();
    }
  }
  const Zq = (o) => {
    let Q = 1e9,
      y = 1e9,
      F = -1e9,
      J = -1e9;
    for (let G = 0; G < Z; G++)
      if (t[G] === o || (o >= vA && t[G] === nA)) {
        const X = wq[G] * 1.5 + 4;
        ((Q = QA(Q, kA[G] - X)),
          (F = lA(F, kA[G] + X)),
          (y = QA(y, PA[G] - X)),
          (J = lA(J, PA[G] + X)));
      }
    return [
      lA(0, Math.floor((Q - mq) / uq)),
      lA(0, Math.floor((y - qV) / uq)),
      QA(FA - 1, Math.ceil((F - mq) / uq)),
      QA(pA - 1, Math.ceil((J - qV) / uq)),
    ];
  };
  function Aq(o, Q, y, F) {
    mA(o);
    const J = FA * pA,
      G = [];
    for (const i of IA) {
      const I = j[i.part];
      G[i.part] || ((G[i.part] = !0), I.fill(Sq, 0, J));
      const E = lA(i.b, i.a + 1),
        S = i.rim === 1 && i.part !== rq;
      for (let U = i.a; U < E; U++)
        bA(I, U, QA(U + 1, i.b), Q, S && U === E - 1 ? 2.5 : 0);
    }
    const X = F.root.y,
      A = y._.up,
      e =
        (1 - HA(y.pelvis.y - X, 17, 24)) * (1 - HA(qq(F.root.roll), 0.2, 0.6));
    if (e > 0.02) {
      const i = IA.filter((I) => I.rim === 1 && I.part !== rq).map((I) => ({
        i: I.b,
        up: lA(0, pq[I.b] - X - 5),
      }));
      for (let I = 0; I < 4; I++) {
        for (let E = I + 1; E < 4; E++)
          bA(
            j[zA],
            i[I].i,
            i[E].i,
            Q,
            0,
            14 * (1 - e) + 1.2 * lA(i[I].up, i[E].up),
          );
        I < 2 &&
          A > 0.05 &&
          bA(
            j[zA],
            y._.chestAt,
            i[I].i,
            Q,
            0,
            14 * (1 - e * A) + 1.2 * i[I].up,
          );
      }
    }
    const a = 0.5 + 4.5 * (1 - e),
      c = j[zA],
      h = (i, I, E) => {
        const S = E - qq(i - I);
        return (i < I ? i : I) - (S > 0 ? (S * S) / E / 4 : 0);
      },
      p = (i) => Math.round((2 * i * i) / (uq * uq));
    for (let i = 1; i <= 4; i++) G[i] && Xq(j[i], p(1.1), Zq(i));
    const T = j[nA],
      R = j[vA],
      iA = j[WA],
      W = j[rq];
    for (let i = 0; i < J; i++) {
      const I = c[i];
      let E = h(I, T[i], 4);
      for (let S = 1; S <= 4; S++) {
        const U = h(I, j[S][i], a);
        U < E && (E = U);
      }
      xA[i] = QA(E, h(T[i], QA(R[i], iA[i]), Eq.earMelt));
    }
    (eA.set(xA.subarray(0, J)), Xq(xA, p(1.7)));
    const b = Tq(y.earL.tip),
      qA = Tq(y.earR.tip);
    for (let i = 0, I = 0; i < pA; i++)
      for (let E = 0; E < FA; E++, I++) {
        const S = mq + E * uq,
          U = qV + i * uq,
          m = (S - b.x) * (S - b.x) + (U - b.y) * (U - b.y),
          D = (S - qA.x) * (S - qA.x) + (U - qA.y) * (U - qA.y),
          u = m < D ? m : D;
        (u < 144 && (xA[I] = LA(eA[I], xA[I], HA(aq(u), 4, 12))),
          (xA[I] = h(xA[I], W[I], 5)));
      }
    Xq(xA, 1);
  }
  function dq(o, Q, y) {
    const F = lA(0.85, 1 / Q);
    ((o.fillStyle = gq.rim), o.beginPath());
    for (const J of IA) {
      if (!J.rim) continue;
      const G = J.rim,
        X = 1 << J.part,
        A = G === 1 ? X : G === 2 ? X | (1 << vA) | (1 << WA) : X | (1 << nA),
        e = G === 3 ? 5 : G === 2 ? 0.8 : 0.6,
        a = G === 3 ? 14 : G === 2 ? 5 : 3.6,
        c = G === 3 ? Tq((J.part === vA ? y.earL : y.earR).tip) : null;
      for (const h of zq(j[J.part], 0, 3, Zq(J.part))) {
        const p = h.length / 2;
        let T = new Float32Array(p),
          R = new Float32Array(p),
          iA = new Float32Array(p),
          W = !1;
        for (let I = 0; I < p; I++) {
          const E = (I - 2 + p) % p,
            S = (I + 2) % p,
            U = h[S * 2] - h[E * 2],
            m = h[S * 2 + 1] - h[E * 2 + 1],
            D = JA(U, m) || 1;
          ((R[I] = m / D), (iA[I] = -U / D));
          const u = h[I * 2],
            k = h[I * 2 + 1];
          let f = 0,
            v = 0;
          for (let AA = J.a; AA <= J.b; AA++) {
            const N = u - kA[AA],
              O = k - PA[AA],
              H = aq(N * N + O * O) - wq[AA];
            if (H > 12) continue;
            const aA = H > 0 ? Math.exp(-H / 1.5) : 1;
            ((f += aA * (Uq[AA] + MV[AA] * N + M[AA] * O)), (v += aA));
          }
          if (v < 1e-9) continue;
          f /= v;
          const BA = hq(u + R[I] * 0.6, k + iA[I] * 0.6, A),
            uA =
              -xA[
                cq(Math.round((k - qV) / uq), 0, pA - 1) * FA +
                  cq(Math.round((u - mq) / uq), 0, FA - 1)
              ];
          BA > -1e8 &&
            BA < f + 0.4 &&
            ((T[I] =
              HA(f - BA, e, a) *
              HA(uA, 0.8, 2.6) *
              (c ? 1 - HA(JA(u - c.x, k - c.y), 7, 15) : 1)),
            T[I] > 0 && (W = !0));
        }
        if (!W) continue;
        const b = lA(1, Math.round(2.6 / uq)),
          qA = (I) => {
            const E = new Float32Array(p);
            for (let S = 0; S < p; S++) {
              let U = T[S];
              for (let m = -b; m <= b; m++) U = I(U, T[(S + m + p) % p]);
              E[S] = U;
            }
            T = E;
          };
        (qA(lA), qA(QA), qA(QA), qA(lA));
        for (let I = 0; I < 2; I++) {
          const E = new Float32Array(p);
          for (let S = 0; S < p; S++) {
            let U = 0;
            for (let m = -b; m <= b; m++) U += T[(S + m + p) % p];
            E[S] = U / (2 * b + 1);
          }
          T = E;
        }
        let i = 0;
        for (; i < p && T[i] > 0.04; ) i++;
        i === p && (i = 0);
        for (let I = 0; I < p; ) {
          if (T[(i + I) % p] <= 0.04) {
            I++;
            continue;
          }
          let E = I,
            S = 0,
            U = 0;
          for (; E < p && T[(i + E) % p] > 0.04; ) {
            const m = (i + E) % p,
              D = (m + 1) % p;
            ((S += JA(h[D * 2] - h[m * 2], h[D * 2 + 1] - h[m * 2 + 1])),
              (U = lA(U, T[m])),
              E++);
          }
          if (S > 9 && U > 0.45) {
            for (let m = I; m < E; m++) {
              const D = (i + m) % p;
              m === I
                ? o.moveTo(h[D * 2], h[D * 2 + 1])
                : o.lineTo(h[D * 2], h[D * 2 + 1]);
            }
            for (let m = E - 1; m >= I; m--) {
              const D = (i + m) % p,
                u = T[D] * F;
              o.lineTo(h[D * 2] - R[D] * u, h[D * 2 + 1] - iA[D] * u);
            }
            o.closePath();
          }
          I = E;
        }
      }
    }
    o.fill();
  }
  function Lq(o, Q, y, F, J, G = 1) {
    let X = [],
      A = !1;
    const e = (p) => {
        const T = Q(p),
          R = Tq(T.p);
        return {
          k: p,
          s: T,
          q: R,
          no:
            T.n.y * B + T.n.z * VA < -0.12
              ? 1
              : hq(R.x, R.y, 0) > R.depth + J
                ? 2
                : 0,
        };
      },
      a = (p, T) => {
        let R = p,
          iA = T;
        for (let W = 0; W < 4; W++) {
          const b = e((R.k + iA.k) / 2);
          b.no ? (iA = b) : (R = b);
        }
        return { p: R, cut: iA.no === 2 };
      },
      c = (p) => {
        const T = X.length;
        if (T < 2) {
          X = [];
          return;
        }
        const R = [0];
        for (let qA = 1; qA < T; qA++)
          R.push(
            R[qA - 1] +
              JA(X[qA].q.x - X[qA - 1].q.x, X[qA].q.y - X[qA - 1].q.y),
          );
        const iA = R[T - 1],
          W = HA(iA, y * 1.4, y * 4),
          b = y * 4;
        if (W > 0.05) {
          const qA = [],
            i = [];
          X.forEach((E, S) => {
            let U = y * W * (G ? Math.pow(lA(0, 1 - E.k * E.k), 0.6) : 1);
            (G && A && (U *= aq(QA(1, R[S] / b))),
              G && p && (U *= aq(QA(1, (iA - R[S]) / b))),
              qA.push(Tq(Qq(E.s.p, E.s.t, U))),
              i.push(Tq(Qq(E.s.p, E.s.t, -U))));
          });
          const I = (E) => {
            for (let S = 1; S < T; S++)
              o.quadraticCurveTo(
                E[S - 1].x,
                E[S - 1].y,
                (E[S - 1].x + E[S].x) / 2,
                (E[S - 1].y + E[S].y) / 2,
              );
            o.lineTo(E[T - 1].x, E[T - 1].y);
          };
          (o.moveTo(qA[0].x, qA[0].y),
            I(qA),
            i.reverse(),
            o.lineTo(i[0].x, i[0].y),
            I(i),
            o.closePath());
        }
        X = [];
      };
    let h = null;
    for (let p = 0; p <= F; p++) {
      const T = e((p / F) * 2 - 1);
      if (T.no) {
        if (h && !h.no) {
          const R = a(h, T);
          (R.p !== h && X.push(R.p), c(R.cut));
        }
      } else {
        if (h && h.no) {
          const R = a(T, h);
          ((A = R.cut), R.p !== T && X.push(R.p));
        } else h || (A = !1);
        X.push(T);
      }
      h = T;
    }
    c(!1);
  }
  function nV(o, Q, y, F) {
    const J = Q._,
      G = J.F,
      X = F ? 28 : 16;
    ((o.fillStyle = gq.stripe), o.beginPath());
    const A = (m, D, u, k, f) => {
        const v = fq(Qq(u, D, -Wq(u, D)), tA(0, 1, 0)),
          BA = wV(D, v);
        return (uA) => {
          const AA = uA * f,
            N = Qq(tA(v.x * rA(AA), v.y * rA(AA), v.z * rA(AA)), BA, z(AA));
          return { p: Qq(m, N, k), n: N, t: D };
        };
      },
      e = (m, D, u, k) =>
        fq(
          wA(_q(m, D, u, QA(1, k + 0.05)), _q(m, D, u, lA(0, k - 0.05))),
          tA(0, 0, 1),
        ),
      a = J.up,
      c = cq(Math.pow(28 / lA(J.sl, 8), 0.25), 0.93, 1.13),
      h = LA(14.8, 19, a) * c,
      p = LA(14.4, 19, a) * c,
      T = LA(14.6, 16.4, a) * c;
    [
      [-0.02, 1.5, 1.9],
      [0.24, 1.95, 2.1],
      [0.49, 1.5, 2.1],
      [0.74, 1.95, 2.1],
      [0.98, 1.45, 1.9],
    ].forEach(([m, D, u]) => {
      const k = _q(Q.pelvis, J.mid, Q.chest, m),
        f = (1 - m) * (1 - m) * h + 2 * m * (1 - m) * p + m * m * T;
      Lq(
        o,
        A(k, e(Q.pelvis, J.mid, Q.chest, cq(m, 0, 1)), J.back, f, D),
        u,
        X,
        4,
      );
    });
    for (const m of ["legFL", "legFR", "legBL", "legBR"]) {
      const D = Q[m],
        u = Oq(D.hip, D._front ? Q.chest : Q.pelvis, 0.22),
        k = G.dir(tA(D._side, 0, 0.35)),
        f = tA(
          D.knee.x * 1.7 - (D.hip.x + D.paw.x) * 0.35,
          D.knee.y * 1.7 - (D.hip.y + D.paw.y) * 0.35,
          D.knee.z * 1.7 - (D.hip.z + D.paw.z) * 0.35,
        ),
        v = D._front ? 7.4 : LA(8.6, 12, a),
        BA = D._front ? 6.4 : LA(7.2, 9.5, a);
      for (const uA of [0.56, 0.86])
        Lq(
          o,
          A(
            _q(u, f, D.paw, uA),
            e(u, f, D.paw, uA),
            k,
            (1 - uA) * (1 - uA) * v + 2 * uA * (1 - uA) * BA + uA * uA * 5.1,
            1.35,
          ),
          1.35,
          10,
          2.5,
        );
    }
    const R = Q.tail,
      iA = fA.tailN;
    for (const m of [2.5, 4.7, 6.9, 9.1]) {
      const D = Math.floor(m),
        u = Oq(R[D], R[D + 1], m - D),
        k = fq(wA(R[D + 1], R[D]), tA(0, 1, 0)),
        f = tA(0, B, VA);
      Lq(o, A(u, k, f, J.tr(m), 1.75), 1.25, 10, 2, 0);
    }
    o.fill();
    {
      const m = (u, k) => hq(u.x, u.y, 1 << rq) < k + 1,
        D = Tq(R[iA]);
      if (m(D, D.depth)) {
        o.beginPath();
        for (const u of [10.9, 11.4, 12]) {
          const k = QA(iA - 1, Math.floor(u)),
            f = Tq(Oq(R[k], R[k + 1], u - k));
          (o.moveTo(f.x + 3.2, f.y), o.arc(f.x, f.y, J.tr(u) + 0.9, 0, jA));
        }
        o.fill();
      }
    }
    const W = fA.skull,
      b = J.hp,
      qA = Q.headAxes,
      i = [fq(qA.x), fq(qA.y), fq(qA.z)],
      I = (m, D) => {
        const u = W[0] * z(m),
          k = W[1] * rA(m) * z(D),
          f = W[2] * rA(m) * rA(D),
          v = u / W[0] ** 2,
          BA = k / W[1] ** 2,
          uA = f / W[2] ** 2;
        return {
          p: b(u, k, f),
          n: fq(
            Qq(Qq(tA(i[0].x * v, i[0].y * v, i[0].z * v), i[1], BA), i[2], uA),
          ),
        };
      },
      E = (m, D, u, k, f, v) =>
        Lq(
          o,
          (BA) => {
            const uA = (BA + 1) / 2,
              AA = I(LA(m, u, uA), LA(D, k, uA)),
              N = I(LA(m, u, uA + 0.03), LA(D, k, uA + 0.03));
            return { p: AA.p, n: AA.n, t: fq(wV(wA(N.p, AA.p), AA.n)) };
          },
          f,
          v,
          1.2,
        ),
      S = 1 - cq(y.spinner.alpha || 0, 0, 1),
      U = o.globalAlpha;
    o.beginPath();
    for (const m of [1, -1])
      (E(m * 0.98, 0.02, m * 1.5, -0.25, 1.25, 8),
        E(m * 0.94, -0.42, m * 1.42, -0.95, 1.2, 8),
        E(m * 0.36, 1.85, m * 0.42, 2.75, 1.5, 10));
    if ((E(0, 1.75, 0, 2.95, 1.7, 12), o.fill(), S > 0.01)) {
      ((o.globalAlpha = U * S), o.beginPath(), E(0, 0.62, 0, 1.6, 1.7, 12));
      for (const m of [1, -1]) E(m * 0.27, 0.68, m * 0.3, 1.5, 1.5, 12);
      (o.fill(), (o.globalAlpha = U));
    }
  }
  function SV(o, Q, y, F = 0.3) {
    const J = fA.skull,
      G = o._.hp,
      X = o.headAxes,
      A = z(Q) * rA(y),
      e = z(y),
      a = rA(Q) * rA(y),
      c = 1 / aq((A / J[0]) ** 2 + (e / J[1]) ** 2 + (a / J[2]) ** 2),
      h = A * c,
      p = e * c,
      T = a * c;
    let R = fq(tA(h / J[0] ** 2, p / J[1] ** 2, T / J[2] ** 2));
    const iA = fq(tA(R.z, 0, -R.x), tA(1, 0, 0)),
      W = wV(R, iA);
    return (b, qA) => {
      let i = h + iA.x * b + W.x * qA,
        I = p + iA.y * b + W.y * qA,
        E = T + iA.z * b + W.z * qA;
      const S = 1 / aq((i / J[0]) ** 2 + (I / J[1]) ** 2 + (E / J[2]) ** 2);
      ((i *= S), (I *= S), (E *= S));
      const U = i / J[0] ** 2,
        m = I / J[1] ** 2,
        D = E / J[2] ** 2,
        u = JA(U, m, D),
        k = X.x.y * U + X.y.y * m + X.z.y * D,
        f = X.x.z * U + X.y.z * m + X.z.z * D,
        v = G(i, I, E),
        BA = (k * B + f * VA) / u / Eq.head,
        uA = v.x,
        AA = v.z * B - v.y * VA,
        N = v.z * VA + v.y * B;
      return {
        u: uA,
        v: AA,
        f: BA,
        ok: BA > 0.06 && hq(uA, AA, 1 << nA) < N + F,
      };
    };
  }
  function EV(o, Q, y, F, J) {
    const G = Q.length;
    let X = 0,
      A = 0;
    for (const e of Q) e.ok && ((X += e.f), A++);
    if (!(A < 2)) {
      if (
        ((o.lineWidth = lA(J, F * (0.45 + 0.55 * cq((X / A) * 1.15, 0, 1)))),
        o.beginPath(),
        y && A === G)
      )
        (Q.forEach((e, a) => (a ? o.lineTo(e.u, e.v) : o.moveTo(e.u, e.v))),
          o.closePath());
      else {
        let e = 0;
        if (y) for (; Q[e].ok; ) e++;
        let a = !1;
        for (let c = 0; c < G; c++) {
          const h = Q[(e + c) % G];
          h.ok
            ? (a ? o.lineTo(h.u, h.v) : o.moveTo(h.u, h.v), (a = !0))
            : (a = !1);
        }
      }
      o.stroke();
    }
  }
  function mV(o, Q, y, F, J) {
    const G = y.eyes,
      X = fA.eyeAz,
      A = 0.95 / F;
    (Eq.faceUnder &&
      (o.save(),
      Eq.faceUnder(o, Q, y, nq, { hi: J, minW: A, coat: gq }),
      o.restore()),
      (o.lineCap = "round"),
      (o.lineJoin = "round"));
    const e = o.globalAlpha,
      a = cq(G.open, 0, 1.25),
      c = cq(G.happy || 0, 0, 1),
      h = cq(G.dizzy || 0, 0, 1);
    if (Eq.eyes)
      for (const iA of [1, -1]) {
        const W = SV(
            Q,
            iA * X + cq(G.lookX || 0, -1, 1) * 0.09,
            fA.eyeEl + cq(G.lookY || 0, -1, 1) * 0.09,
          ),
          b = HA(W(0, 0).f, 0.08, 0.26);
        if (b <= 0) continue;
        o.globalAlpha = e * b;
        const qA = [],
          i = lA(c, 1 - HA(a, 0.3, 0.55));
        if (((o.strokeStyle = h > 0.5 || i > 0.5 ? gq.lid : gq.eye), h > 0.5)) {
          const k = J ? 44 : 30,
            f = (G.phase || 0) * iA,
            v = fA.eyeR + 0.5;
          for (let BA = 0; BA <= k; BA++) {
            const uA = BA / k,
              AA = uA * jA * 2.15 + f,
              N = v * (0.06 + 0.94 * uA);
            qA.push(W(rA(AA) * N * iA, z(AA) * N));
          }
          EV(o, qA, !1, fA.eyeW * 0.92, A);
          continue;
        }
        const I = fA.eyeR * LA(1, 0.75, h * 2),
          E = J ? 40 : 26,
          S = QA(a, 1);
        let U =
            S > 0.12 ? LA(0.3, 1, (S - 0.12) / 0.88) : LA(-0.5, 0.3, S / 0.12),
          m = LA(-0.5, -1, QA(1, S / 0.3));
        const D = 0.16 * HA(S, 0, 0.3) * (1 - HA(S, 0.45, 0.95)) * (1 - c) * iA;
        (a > 1 && ((U = a), (m = -a)),
          (U = LA(U, 0.62, c)),
          (m = LA(m, 0.62, c)));
        const u = LA(LA(1.2, 0, S), -2, c);
        for (let k = 0; k < E; k++) {
          const f = (k / E) * jA,
            v = z(f);
          qA.push(
            W(
              rA(f) * I * LA(1, 1.04, lA(c, 1 - S)),
              u + I * ((v > 0 ? U * v : -m * v) - (v > 0 ? D * rA(f) * v : 0)),
            ),
          );
        }
        if (gq.pupil && i <= 0.5) {
          const k = qA.filter((f) => f.ok);
          k.length > 5 &&
            ((o.fillStyle = gq.pupil),
            o.beginPath(),
            k.forEach((f, v) => (v ? o.lineTo(f.u, f.v) : o.moveTo(f.u, f.v))),
            o.closePath(),
            o.fill());
        }
        EV(o, qA, !0, fA.eyeW * LA(1, 1.12, c), A);
      }
    o.globalAlpha = e;
    const p = cq((y.mouth && y.mouth.open) || 0, 0, 1.15);
    if (
      (Eq.face &&
        (o.save(),
        Eq.face(o, Q, y, nq, { hi: J, minW: A, coat: gq }),
        o.restore()),
      Eq.mouth && p > 0.03)
    ) {
      const iA = SV(Q, 0, -0.3, 0.6),
        W = HA(iA(0, 0).f, 0.06, 0.24),
        b = LA(2.8, 8, Math.sqrt(QA(1, p))),
        qA = 12.5 * p,
        i = (m, D) => {
          const u = m.map((k) => iA(k[0], k[1])).filter((k) => k.ok);
          u.length < 3 ||
            ((o.fillStyle = D),
            o.beginPath(),
            u.forEach((k, f) => (f ? o.lineTo(k.u, k.v) : o.moveTo(k.u, k.v))),
            o.closePath(),
            o.fill());
        },
        I = 3.2,
        E = (m, D) => {
          const u = z(m);
          return [
            rA(m) * b * D * (u < 0 ? 1 - 0.1 * u * u : 1),
            I - 1.6 * p + u * (u > 0 ? 2.2 * p : qA) * D,
          ];
        },
        S = J ? 36 : 22,
        U = Array.from({ length: S }, (m, D) => (D / S) * jA);
      if (W > 0) {
        if (
          ((o.globalAlpha = e * W),
          i(
            U.map((m) => E(m, 1)),
            gq.mouth,
          ),
          i(
            U.map((m) => {
              const D = z(m),
                u = I - 1.6 * p - qA * 0.72 + D * qA * (D > 0 ? 0.26 : 0.2);
              return [rA(m) * b * 0.62, u];
            }),
            "#F2878C",
          ),
          p > 0.35)
        )
          for (const m of [1, -1])
            i(
              [
                [m * b * 0.74, I - 0.5 * p],
                [m * b * 0.34, I + 0.3 * p],
                [m * b * 0.52, I - 4.2 * p],
              ],
              "#FFFFFF",
            );
        o.globalAlpha = e;
      }
    }
    const T = y.spinner,
      R =
        cq(T.alpha || 0, 0, 1) *
        HA(Q.headAxes.z.y * B + Q.headAxes.z.z * VA, -0.5, -0.15);
    if (R > 0.01) {
      const iA = SV(Q, 0, fA.spinEl, 5),
        W = fA.spinR,
        b = (fA.spokeL - fA.spokeW) / 2,
        qA = fA.spokeW / 2,
        i = (((T.phase || 0) % 1) + 1) % 1;
      for (let I = 0; I < 8; I++) {
        const E = (I / 8) * jA,
          S = z(E),
          U = rA(E),
          m = (BA, uA) => iA(-(S * BA) - U * uA, U * BA - S * uA),
          D = m(W, 0),
          u = D.ok ? HA(D.f, 0.16, 0.42) : 0;
        if (u < 0.02) continue;
        const k = (((i - I / 8) % 1) + 1) % 1,
          f = HA(k, 0.12, 0.98),
          v = [0, 1, 2].map((BA) =>
            Math.round(LA(gq.spin[0][BA], gq.spin[1][BA], f)),
          );
        ((o.fillStyle = "rgba(" + v + "," + R * u + ")"), o.beginPath());
        for (let BA = 0; BA < 14; BA++) {
          const uA = BA < 7 ? 1 : -1,
            AA = ((BA % 7) / 6) * $A - $A / 2 + (uA < 0 ? $A : 0),
            N = m(W + uA * b + rA(AA) * qA, z(AA) * qA);
          BA ? o.lineTo(N.u, N.v) : o.moveTo(N.u, N.v);
        }
        (o.closePath(), o.fill());
      }
    }
  }
  function AV(o, Q, y, F, J, G) {
    ((o.lineJoin = o.lineCap = "round"),
      (o.strokeStyle = Gq.sticker),
      (o.lineWidth = (F ? J : 0) + 2.6),
      Q(),
      o.stroke(),
      y && ((o.fillStyle = y), Q(), o.fill()),
      F && ((o.strokeStyle = F), (o.lineWidth = J), Q(), o.stroke()));
  }
  const oV = {
      M: [
        10.6,
        [
          [0.2, 10.3],
          [0.9, 0.1],
          [4.7, 6.6],
          [8.5, -0.3],
          [9.5, 10],
        ],
      ],
      E: [
        6.6,
        [
          [6.3, 0.2],
          [0.5, 0],
          [0, 9.8],
          [6.6, 10.1],
        ],
        [
          [-0.3, 5.1],
          [5.3, 4.6],
        ],
      ],
      O: [
        9.4,
        [
          [5.4, -0.2],
          [1.5, 0.9],
          [-0.1, 5.2],
          [1.8, 9.4],
          [5.2, 10.1],
          [8.8, 8],
          [9.3, 4],
          [7.3, 0.6],
          [4, 0.1],
        ],
      ],
      W: [
        12,
        [
          [0, -0.2],
          [2.8, 10.1],
          [6, 2.6],
          [8.9, 9.8],
          [12.1, -0.6],
        ],
      ],
      "!": [
        1.2,
        [
          [0.9, -0.9],
          [0.4, 6.3],
        ],
        [
          [0.1, 9.7],
          [0.4, 10],
        ],
      ],
    },
    pV = [
      [-7, 0.7],
      [4, -0.8],
      [-3, 0.5],
      [6, -0.3],
      [9, -0.9],
    ],
    Rq = (o) => {
      const Q = Math.sin(o * 127.1 + 3.7) * 43758.5453;
      return (Q - Math.floor(Q)) * 2 - 1;
    };
  function BV(o, Q, y) {
    const F = Q.length,
      J = [],
      G = [];
    (Q.forEach((X, A) => {
      const e = Q[lA(0, A - 1)],
        a = Q[QA(F - 1, A + 1)],
        c = JA(a[0] - e[0], a[1] - e[1]) || 1,
        h = y(A / (F - 1)) / 2,
        p = (-(a[1] - e[1]) / c) * h,
        T = ((a[0] - e[0]) / c) * h;
      (J.push([X[0] + p, X[1] + T]), G.push([X[0] - p, X[1] - T]));
    }),
      o.beginPath(),
      J.concat(G.reverse()).forEach((X, A) =>
        A ? o.lineTo(X[0], X[1]) : o.moveTo(X[0], X[1]),
      ),
      o.closePath(),
      o.fill());
    for (const [X, A] of [
      [Q[0], 0],
      [Q[F - 1], 1],
    ])
      (o.beginPath(), o.arc(X[0], X[1], y(A) / 2, 0, jA), o.fill());
  }
  function kV(o, Q, y, F, J) {
    const G = y.loud == null ? 1 : cq(y.loud, 0, 1),
      X = cq(y.meow, 0, 1),
      A = Eq.word + (G > 0.5 ? "!" : ""),
      e = 3.1,
      a = (y.boil || 0) * 31,
      c = LA(0.72, 1, G) * LA(0.35, 1, X),
      h = [...A].reduce((D, u) => D + oV[u][0] + e, -e),
      p = (h / 2 + 10.5) * c,
      T = 13.6 * c,
      R = Tq(Q.head),
      iA = cq((Q.headAxes.z.x / Eq.head) * 1.5, -1, 1);
    let W = R.x + iA * 24,
      b = R.y - 53.5 - 4 * G - (Eq.bubble || 0);
    F.view &&
      ((W = cq(W, F.view[0] + p + 5, F.view[2] - p - 5)),
      (b = cq(b, F.view[1] + T + 4.5, F.view[3])));
    const qA = (D, u, k, f, v, BA, uA) => {
        const AA = rA(v),
          N = z(v),
          O =
            1 +
            uA *
              (z(2 * v + BA) * 0.5 +
                z(3 * v + BA * 1.7) * 0.35 +
                z(5 * v + BA * 2.3) * 0.18),
          H = k > 9 * c ? 0.86 : 1;
        return [
          D + Math.sign(AA) * Math.pow(qq(AA), H) * k * O,
          u + Math.sign(N) * Math.pow(qq(N), H) * f * O,
        ];
      },
      i = (D, u, k, f, v, BA, uA, AA) => {
        const N = (MA) => qA(D, u, k, f, MA, v, BA),
          O = k > 9 * c ? 64 : 24,
          H = -2.2;
        ((o.fillStyle = "#FFFFFF"), o.beginPath());
        for (let MA = 0; MA < O; MA++) {
          const x = N(H + (MA / O) * jA);
          MA ? o.lineTo(x[0], x[1]) : o.moveTo(x[0], x[1]);
        }
        (o.closePath(), o.fill());
        const aA = [];
        for (let MA = 0; MA <= O; MA++) {
          const x = MA / O,
            gA = H + x * (jA + uA),
            TA = N(gA),
            NA = 1 + BA * 1.5 * (HA(x, 0.8, 1) - HA(1 - x, 0.86, 1) * 0.5);
          aA.push([D + (TA[0] - D) * NA, u + (TA[1] - u) * NA]);
        }
        (k < 9 * c &&
          ((o.strokeStyle = "#FFFFFF"), (o.lineWidth = AA + 3 * c), o.stroke()),
          (o.fillStyle = Gq.ink),
          BV(
            o,
            aA,
            (MA) =>
              AA *
              (0.8 + 0.3 * z(MA * 9 + v) * z(MA * 4 + 1)) *
              (0.45 + 0.55 * HA(QA(MA, 1 - MA), 0, 0.09)),
          ));
      };
    ((o.globalAlpha = J * HA(X, 0.05, 0.4)),
      (o.lineJoin = o.lineCap = "round"));
    const I = R.x + iA * 5,
      E = W + cq((I - W) * 0.55, -p * 0.62, p * 0.62),
      S = T * Math.sqrt(1 - Math.pow((E - W) / p, 2)) + 1.2 * c,
      U = cq(I - E, -8, 8) * c;
    (i(
      E + U * 0.35,
      b + S + 4.6 * c,
      3.9 * c,
      3 * c,
      1.3 + a,
      0.1,
      0.4,
      1.7 * c,
    ),
      i(E + U, b + S + 11.2 * c, 2.2 * c, 1.8 * c, 4.1 + a, 0.1, 0.4, 1.4 * c),
      i(W, b, p, T, 0.6 + a * 0.4, 0.045, 0.3, 3 * c),
      (o.strokeStyle = Gq.ink));
    let m = W - (h / 2) * c;
    [...A].forEach((D, u) => {
      const [k, ...f] = oV[D],
        v = pV[u % pV.length],
        BA = ((v[0] + 1.6 * Rq(u + a)) * $A) / 180,
        uA = rA(BA),
        AA = z(BA);
      (f.forEach((N, O) => {
        const H = N.map(([aA, MA], x) => {
          const gA = u * 40 + O * 9 + x + a,
            TA = (aA - k / 2 + Rq(gA) * 0.32) * c,
            NA = (MA - 5 + Rq(gA + 0.5) * 0.32) * c;
          return [
            m + (k / 2) * c + TA * uA - NA * AA,
            b + v[1] * c + TA * AA + NA * uA,
          ];
        });
        ((o.lineWidth = (2.45 + 0.35 * Rq(u * 3 + O)) * c),
          o.beginPath(),
          o.moveTo(H[0][0], H[0][1]));
        for (let aA = 1; aA < H.length; aA++) {
          const MA = H[aA - 1],
            x = H[aA];
          if (D === "O") {
            const gA = H[aA + 1];
            gA
              ? o.quadraticCurveTo(
                  x[0],
                  x[1],
                  (x[0] + gA[0]) / 2,
                  (x[1] + gA[1]) / 2,
                )
              : o.lineTo(x[0], x[1]);
          } else {
            const gA = 0.045 * Rq(u * 7 + O * 3 + aA);
            o.quadraticCurveTo(
              (MA[0] + x[0]) / 2 - (x[1] - MA[1]) * gA,
              (MA[1] + x[1]) / 2 + (x[0] - MA[0]) * gA,
              x[0],
              x[1],
            );
          }
        }
        o.stroke();
      }),
        (m += (k + e) * c));
    });
  }
  function VV(o, Q, y, F) {
    const J = y || {},
      G = Q.fx || {},
      X = J.layer;
    if (
      !(
        (G.zzz || 0) > 0.01 ||
        (G.hearts || 0) > 0.01 ||
        (G.stars || 0) > 0.01 ||
        (G.impactL || 0) > 0.01 ||
        (G.impactR || 0) > 0.01 ||
        (G.purr || 0) > 0.01 ||
        (G.meow || 0) > 0.01
      )
    )
      return;
    const A = F || cA(Q),
      e = (((G.phase || 0) % 1) + 1) % 1,
      a = X !== "back",
      c = X !== "front";
    (o.save(),
      F ||
        (o.translate(J.x || 0, J.y || 0), o.scale(J.scale || 1, J.scale || 1)));
    const h = Tq(A.head),
      p = o.globalAlpha;
    if (G.stars > 0.01) {
      const qA = 24 * (0.7 + 0.3 * G.stars),
        i = A.head.y + 40,
        I = [];
      for (let E = 0; E < 5; E++) {
        const S = (E / 5 + e) * jA;
        I.push(
          tA(A.head.x + rA(S) * qA, i + 1.5 * z(S * 2), A.head.z + z(S) * qA),
        );
      }
      I.sort((E, S) => E.z - S.z);
      for (const E of I) {
        if (E.z < A.head.z ? !c : !a) continue;
        const U = Tq(E),
          m =
            4.1 * (0.85 + (0.15 * (E.z - A.head.z)) / qA) * LA(0.4, 1, G.stars);
        ((o.globalAlpha = p * cq(G.stars * 1.5, 0, 1)),
          AV(
            o,
            () => {
              o.beginPath();
              for (let D = 0; D < 10; D++) {
                const u = -$A / 2 + (D * $A) / 5,
                  k = D & 1 ? m * 0.52 : m;
                D
                  ? o.lineTo(U.x + rA(u) * k, U.y + z(u) * k)
                  : o.moveTo(U.x + rA(u) * k, U.y + z(u) * k);
              }
              o.closePath();
            },
            Gq.amber,
            null,
            0,
          ));
      }
    }
    if (a && G.zzz > 0.01)
      for (let b = 0; b < 3; b++) {
        const qA = (e + b / 3) % 1,
          i = HA(qA, 0, 0.18) * (1 - HA(qA, 0.72, 1)) * G.zzz;
        if (i < 0.02) continue;
        const I = LA(2.4, 5.4, qA),
          E = h.x + 17 + qA * 17 + z(qA * 7) * 2.2,
          S = h.y - 20 - qA * 30,
          U = -0.14 + 0.1 * z(qA * 6);
        ((o.globalAlpha = p * i),
          o.save(),
          o.translate(E, S),
          o.rotate(U),
          AV(
            o,
            () => {
              (o.beginPath(),
                o.moveTo(-I * 0.8, -I),
                o.lineTo(I * 0.8, -I),
                o.lineTo(-I * 0.8, I),
                o.lineTo(I * 0.8, I));
            },
            null,
            "#3a3a3a",
            LA(1.5, 2.2, qA),
          ),
          o.restore());
      }
    if (a && G.hearts > 0.01)
      for (let b = 0; b < 3; b++) {
        const qA = (e + b / 3) % 1,
          i = HA(qA, 0, 0.15) * (1 - HA(qA, 0.7, 1)) * G.hearts;
        if (i < 0.02) continue;
        const I = b === 1 ? -1 : 1,
          E = LA(2.6, 4.8, HA(qA, 0, 0.5)),
          S = h.x + I * (22 + 9 * qA + 2.5 * z(qA * 9 + b)),
          U = h.y - 14 - qA * 32;
        ((o.globalAlpha = p * i),
          o.save(),
          o.translate(S, U),
          o.rotate(0.16 * z(qA * 8 + b)),
          o.scale(E, E));
        const m = () => {
          (o.beginPath(),
            o.moveTo(0, 1),
            o.bezierCurveTo(-1.5, -0.05, -1.15, -1.15, -0.5, -1.05),
            o.bezierCurveTo(-0.2, -1, 0, -0.75, 0, -0.5),
            o.bezierCurveTo(0, -0.75, 0.2, -1, 0.5, -1.05),
            o.bezierCurveTo(1.15, -1.15, 1.5, -0.05, 0, 1),
            o.closePath());
        };
        ((o.lineJoin = "round"),
          (o.strokeStyle = Gq.sticker),
          (o.lineWidth = 2.6 / E),
          m(),
          o.stroke(),
          (o.fillStyle = Gq.amber),
          o.fill(),
          o.restore());
      }
    if ((a && G.meow > 0.01 && kV(o, A, G, J, p), c && G.purr > 0.01)) {
      const b = Tq(Oq(A.chest, A.head, 0.15)),
        qA = A.pelvis.x,
        i = A.chest.x,
        I = QA(qA - 17, i - 18, h.x - 24),
        E = lA(qA + 17, i + 18, h.x + 24);
      o.lineCap = "round";
      for (const S of [-1, 1])
        for (let U = 0; U < 3; U++) {
          const m = (e * 2 + U / 3) % 1,
            D = 29 + m * 11,
            u = HA(m, 0, 0.25) * (1 - HA(m, 0.55, 1)) * G.purr;
          if (u < 0.02) continue;
          ((o.globalAlpha = p * u),
            (o.strokeStyle = Gq.grey),
            (o.lineWidth = 1.5));
          const k = 0.3;
          (o.beginPath(),
            o.arc(
              S > 0 ? E - 24 : I + 24,
              b.y,
              D,
              S > 0 ? -k : $A - k,
              S > 0 ? k : $A + k,
            ),
            o.stroke());
        }
    }
    const T = A._.F.dir(tA(0, 0, 1)),
      R = G.impactL || 0,
      iA = G.impactR || 0,
      W = R > 0.01 && iA > 0.01;
    if (T.z > 0.1 ? a : c)
      for (const [b, qA] of W
        ? [[lA(R, iA), Oq(A.legFL.foot, A.legFR.foot, 0.5)]]
        : [
            [R, A.legFL.foot],
            [iA, A.legFR.foot],
          ]) {
        if (b < 0.01) continue;
        const i = qA,
          I = Q.root.y,
          E = (W ? 17 : 11) + (1 - b) * 7,
          S = (3 + 5 * b) * (W ? 1.15 : 1),
          U = OA(T.x, T.z);
        ((o.globalAlpha = p * cq(b * 1.8, 0, 1)), (o.lineCap = "round"));
        for (const m of [0, 1]) {
          o.beginPath();
          for (let D = -2; D <= 2; D++) {
            const u = U + D * 0.62,
              k = D & 1 ? 0.6 : 1,
              f = z(u),
              v = rA(u);
            (o.moveTo(i.x + f * E, (i.z + v * E) * B - I * VA),
              o.lineTo(
                i.x + f * (E + S * k),
                (i.z + v * (E + S * k)) * B - I * VA,
              ));
          }
          ((o.strokeStyle = m ? "#2b2b2b" : Gq.sticker),
            (o.lineWidth = m ? 2 : 4.4),
            o.stroke());
        }
      }
    o.restore();
  }
  function xV(o, Q, y) {
    const F = 1 / y,
      J = (G, X) => {
        ((o.strokeStyle = X),
          (o.lineWidth = lA(1.1, 1.4 * F)),
          o.beginPath(),
          G.forEach((A, e) => {
            const a = Tq(A);
            e ? o.lineTo(a.x, a.y) : o.moveTo(a.x, a.y);
          }),
          o.stroke(),
          (o.fillStyle = "#fff"),
          G.forEach((A) => {
            const e = Tq(A);
            (o.beginPath(),
              o.arc(e.x, e.y, lA(1.15, 1.5 * F), 0, jA),
              o.fill(),
              (o.lineWidth = lA(0.5, 0.7 * F)),
              o.stroke());
          }));
      };
    ((o.lineCap = o.lineJoin = "round"),
      J(
        [Q.chest, Q.legFL.hip, Q.legFL.knee, Q.legFL.paw, Q.legFL.toe],
        "#33b5e5",
      ),
      J(
        [Q.pelvis, Q.legBL.hip, Q.legBL.knee, Q.legBL.paw, Q.legBL.toe],
        "#33b5e5",
      ),
      J(
        [Q.chest, Q.legFR.hip, Q.legFR.knee, Q.legFR.paw, Q.legFR.toe],
        "#ff5d73",
      ),
      J(
        [Q.pelvis, Q.legBR.hip, Q.legBR.knee, Q.legBR.paw, Q.legBR.toe],
        "#ff5d73",
      ),
      J([Q.pelvis].concat(Q.tail), "#b07cff"),
      J([Q.head, Q.earL.base, Q.earL.tip], "#5fd38d"),
      J([Q.head, Q.earR.base, Q.earR.tip], "#5fd38d"),
      J([Q.pelvis, Q.spine, Q.chest, Q.neck, Q.head], "#EAB73C"));
  }
  function YV(o, Q, y) {
    const F = y || {},
      J = F.scale || 1;
    (eq(F.coat), Eq.pose && (Q = Eq.pose(Q, nq)));
    let G = J;
    if (o.getTransform) {
      const a = o.getTransform();
      G *= JA(a.a, a.b) || 1;
    }
    const X = G > 3,
      A = X ? 1 : 2,
      e = cA(Q);
    return (
      YA(e, Q, !1),
      o.save(),
      o.translate(F.x || 0, F.y || 0),
      o.scale(J, J),
      F.shadow !== !1 && oq(o, Q, X),
      F.fx !== !1 && VV(o, Q, { layer: "back" }, e),
      X && YA(e, Q, !0),
      vq(A),
      Aq(G, A, e, Q),
      F.outline !== !1 &&
        ((o.fillStyle = Gq.sticker), Nq(o, zq(xA, fA.outline, 6)), o.fill()),
      (o.fillStyle = gq.fur),
      Nq(o, zq(xA, 0, 1)),
      o.fill(),
      Eq.paint &&
        (o.save(),
        o.clip(),
        Eq.paint(o, e, Q, nq, { hi: X, coat: gq }),
        o.restore(),
        Nq(o, zq(xA, 0, 1))),
      gq.stripe && (o.save(), o.clip(), nV(o, e, Q, X), o.restore()),
      mV(o, e, Q, G / 1, X),
      F.rim !== !1 && dq(o, G, e),
      F.fx !== !1 &&
        VV(
          o,
          Q,
          {
            layer: "front",
            view: F.view && [
              (F.view[0] - (F.x || 0)) / J,
              (F.view[1] - (F.y || 0)) / J,
              (F.view[2] - (F.x || 0)) / J,
              (F.view[3] - (F.y || 0)) / J,
            ],
          },
          e,
        ),
      F.debug && xV(o, e, J),
      o.restore(),
      e
    );
  }
  const nq = {
      V: tA,
      add: Qq,
      sub: wA,
      dot: Wq,
      len: tV,
      nrm: fq,
      lerpV: Oq,
      cross: wV,
      bez: _q,
      rot: iV,
      mix: LA,
      clamp: cq,
      smooth: HA,
      project: Tq,
      decal: SV,
      strokeDecal: EV,
      band: Lq,
      inkLine: BV,
      sticker: AV,
      LETTERS: oV,
      COL: Gq,
      SE: B,
      CE: VA,
      TAU: jA,
      depthAt: hq,
      BODY: zA,
      TAIL: rq,
      SKULL: nA,
      EARL: vA,
      EARR: WA,
      get DIM() {
        return fA;
      },
      hp: (o, Q, y, F) => o._.hp(Q, y, F),
      dir: (o, Q) => o._.F.dir(Q),
      up: (o) => o._.up,
      back: (o) => o._.back,
      spine: (o, Q) => _q(o.pelvis, o._.mid, o.chest, Q),
      lump: (o, Q, y, F, J, G, X, A) => {
        const e = Q.headAxes,
          a = Tq(Q._.hp(y, F, J)),
          c = [Tq(e.x), Tq(e.y), Tq(e.z)],
          h = [G, X, A];
        for (let p = 0; p < 40; p++) {
          const T = (p / 40) * jA,
            R = rA(T),
            iA = z(T);
          let W = 0,
            b = 0,
            qA = 0;
          const i = c.map((I, E) => {
            const S = (I.x * R + I.y * iA) * h[E];
            return ((qA += S * S), S);
          });
          ((qA = aq(qA) || 1),
            c.forEach((I, E) => {
              ((W += (I.x * h[E] * i[E]) / qA),
                (b += (I.y * h[E] * i[E]) / qA));
            }),
            p ? o.lineTo(a.x + W, a.y + b) : o.moveTo(a.x + W, a.y + b));
        }
        o.closePath();
      },
    },
    Hq = {
      solve: (
        (o) =>
        (Q, ...y) => (eq(), o(Eq.pose ? Eq.pose(Q, nq) : Q, ...y))
      )(cA),
      draw: YV,
      drawFx: VV,
      project: Tq,
      addAnimal: iq,
      ANIMALS: DV,
      get animal() {
        return IV[Fq].animal || "cat";
      },
      get DIM() {
        return fA;
      },
      COLORS: Gq,
      COATS: IV,
      ELEVATION: aV,
      get coat() {
        return Fq;
      },
      set coat(o) {
        IV[o] && (Fq = o);
      },
    };
  ((UA.CatRig = Hq), typeof module < "u" && (module.exports = Hq));
})(engine);
(function (UA) {
  const Kq = UA.CatPose || (typeof require < "u" ? require("./pose.js") : null),
    { make: aV, DEG: B } = Kq,
    VA = Math.PI * 2,
    z = (q) => Math.sin(q * VA),
    rA = (q) => Math.cos(q * VA),
    aq = (q, V = 0, r = 1) => (q < V ? V : q > r ? r : q),
    qq = (q, V, r) => q + (V - q) * r,
    QA = (q, V, r) => ((r = aq((r - q) / (V - q))), r * r * (3 - 2 * r)),
    lA = (q) => q - Math.floor(q),
    $A = (q, V, r) => {
      const g = Math.abs(q - V) / r;
      return g >= 1 ? 0 : (1 + Math.cos(g * Math.PI)) / 2;
    },
    JA = (q, V, r, g) => QA(V, V + g, q) * (1 - QA(r - g, r, q)),
    OA = (q) => {
      const V = {};
      for (const r in q) V[r] = Object.assign({}, q[r]);
      return V;
    },
    jA = (q, V) => Kq.merge(OA(q), V),
    Gq = (q, V) => {
      for (const r in V) for (const g in V[r]) q[r][g] += V[r][g];
      return q;
    };
  function Iq(q, V = {}) {
    const r = q.length,
      g = q.map((P) => P[0]),
      C = Object.keys(q[0][1]),
      w = {};
    for (const P of C) {
      w[P] = {};
      for (const EA in q[0][1][P]) {
        const Z = q.map((nA) => nA[1][P][EA]),
          IA = [],
          zA = new Array(r).fill(0),
          rq = new Array(r).fill(0);
        for (let nA = 0; nA < r - 1; nA++)
          IA.push((Z[nA + 1] - Z[nA]) / (g[nA + 1] - g[nA]));
        for (let nA = 1; nA < r - 1; nA++) {
          if (q[nA][2] === "hit") {
            ((zA[nA] = 2 * IA[nA - 1]), (rq[nA] = 0));
            continue;
          }
          if (IA[nA - 1] * IA[nA] > 0) {
            const vA = g[nA] - g[nA - 1],
              WA = g[nA + 1] - g[nA],
              jq = 2 * WA + vA,
              YA = WA + 2 * vA;
            zA[nA] = rq[nA] = (jq + YA) / (jq / IA[nA - 1] + YA / IA[nA]);
          }
        }
        w[P][EA] = { v: Z, mi: zA, mo: rq };
      }
    }
    const L = (P, EA) => {
      let Z = 0;
      for (; Z < r - 2 && EA >= g[Z + 1]; ) Z++;
      const IA = g[Z + 1] - g[Z],
        zA = aq((EA - g[Z]) / IA),
        rq = zA * zA,
        nA = rq * zA;
      return (
        (2 * nA - 3 * rq + 1) * P.v[Z] +
        (nA - 2 * rq + zA) * IA * P.mo[Z] +
        (3 * rq - 2 * nA) * P.v[Z + 1] +
        (nA - rq) * IA * P.mi[Z + 1]
      );
    };
    return (P) => {
      const EA = {};
      for (const Z of C) {
        const IA = V[Z] || 0,
          zA = IA
            ? aq(P - IA * QA(0, 3 * IA, P) * (1 - QA(1 - 3 * IA, 1, P)))
            : P;
        EA[Z] = {};
        for (const rq in w[Z]) EA[Z][rq] = L(w[Z][rq], zA);
      }
      return EA;
    };
  }
  const IV = (q) =>
      Kq.merge(
        aV({
          pelvis: { y: 28, z: -16.5 },
          chest: { y: 29.5, z: 14 },
          head: { y: 53, z: 23 },
        }),
        q || {},
      ),
    yq = IV({
      tail: { lift: 50 * B, curlUp: 55 * B, side: 0, curlSide: 0 },
    });
  function DV(q) {
    const V = OA(yq),
      r = 0.5 - 0.5 * rA(2 * q);
    ((V.chest.y += 0.9 * r),
      (V.pelvis.y += 0.5 * r),
      (V.head.y += 1.4 * (0.5 - 0.5 * rA(2 * q - 0.08))),
      (V.head.x += 0.9 * z(q)),
      (V.head.yaw += 6 * B * $A(q, 0.62, 0.2)),
      (V.head.roll += 4 * B * $A(q, 0.62, 0.22)),
      (V.pelvis.x += 0.7 * z(q)),
      (V.chest.x += 0.7 * z(q)),
      (V.tail.side += 14 * B * z(q)),
      (V.tail.curlSide += 30 * B * z(q - 0.14)),
      (V.tail.curlUp += 8 * B * z(2 * q - 0.2)),
      (V.eyes.open = 1 - $A(q, 0.3, 0.035) - 0));
    const g = $A(q, 0.545, 0.022) + 0.7 * $A(q, 0.6, 0.022);
    return ((V.earL.splay += 24 * B * g), (V.earL.pitch += 14 * B * g), V);
  }
  const Fq = DV(0),
    gq = { stride: 40, duty: 0.62 },
    Eq = { legBL: 0, legFL: 0.25, legBR: 0.5, legFR: 0.75 };
  function fA(q, V, r, g) {
    q = lA(q);
    const C = (V * r) / 2;
    if (q < r) return { z: C - V * q, y: 0, curl: 0, swing: 0 };
    const w = (q - r) / (1 - r),
      L = 1 - r,
      P = -V * L,
      EA = w * w,
      Z = EA * w,
      IA =
        (2 * Z - 3 * EA + 1) * -C +
        (Z - 2 * EA + w) * P +
        (3 * EA - 2 * Z) * C +
        (Z - EA) * P,
      zA = g * Math.pow(Math.sin(Math.PI * Math.pow(w, 0.85)), 1.25);
    return {
      z: IA,
      y: zA,
      curl: Math.pow(Math.sin(Math.PI * Math.pow(w, 0.7)), 2),
      swing: Math.sin(Math.PI * w),
    };
  }
  function eq(q) {
    const V = IV();
    for (const r in Eq) {
      const g = fA(q - Eq[r], gq.stride, gq.duty, r[3] === "F" ? 10.5 : 9),
        C = r[4] === "L" ? 1 : -1,
        w = V[r];
      ((w.z += g.z),
        (w.y = g.y),
        (w.curl = 0.8 * g.curl),
        (w.x = C * (8.6 - 1.4 * g.swing)));
    }
    return (
      (V.pelvis.y = 27.4 + 1.3 * rA(2 * q - 0.62)),
      (V.chest.y = 29 + 1.3 * rA(2 * q - 0.62 - 0.5)),
      (V.pelvis.x = 1.6 * rA(q - 0.31)),
      (V.chest.x = 1.4 * rA(q - 0.56)),
      (V.pelvis.roll = 6 * B * rA(q - 0.31)),
      (V.chest.roll = 5 * B * rA(q - 0.56)),
      (V.head.y = 52 + 1.2 * rA(2 * q - 1.28)),
      (V.head.z = 24.5 + 0.8 * rA(2 * q - 0.3)),
      (V.head.x = 1 * rA(q - 0.62)),
      (V.head.pitch = 3 * B + 2.2 * B * rA(2 * q - 0.2)),
      (V.head.roll = -2 * B * rA(q - 0.6)),
      (V.earL.pitch = V.earR.pitch = 5 * B + 3 * B * rA(2 * q - 0.45)),
      Object.assign(V.tail, {
        lift: 48 * B + 4 * B * rA(2 * q - 0.8),
        curlUp: 62 * B + 9 * B * rA(2 * q - 1.05),
        side: 12 * B * rA(q - 0.45),
        curlSide: 30 * B * rA(q - 0.68),
      }),
      V
    );
  }
  const iq = { stride: 100, duty: 0.27 },
    cq = { legBL: 0, legBR: 0.07, legFR: 0.43, legFL: 0.51 };
  function HA(q) {
    const V = IV(),
      r = rA(q - 0.36),
      g = 0.5 + 0.5 * rA(2 * q - 0.74);
    for (const C in cq) {
      const w = C[3] === "F",
        L = C[4] === "L" ? 1 : -1,
        P = fA(q - cq[C], iq.stride, iq.duty, w ? 13 : 12),
        EA = V[C];
      ((EA.z = (w ? 22 : -16) + P.z),
        (EA.y = P.y),
        (EA.curl = 0.9 * P.curl),
        (EA.x = L * (w ? 7.5 : 9)));
    }
    return (
      (V.pelvis.y = 26 + 4 * g + 4.5 * rA(q - 0.86)),
      (V.chest.y = 27 + 4 * g + 4 * rA(q - 0.3)),
      (V.pelvis.z = -16 - 4.5 * r),
      (V.chest.z = 14 + 5 * r),
      (V.head.y = 47 + 4 * g + 2.6 * rA(q - 0.36)),
      (V.head.z = 27 + 5 * r),
      (V.head.pitch = 7 * B - 6 * B * rA(q - 0.42)),
      (V.earL.pitch = V.earR.pitch = 18 * B + 7 * B * rA(q - 0.62)),
      (V.earL.splay = V.earR.splay = 6 * B),
      Object.assign(V.tail, {
        lift: 20 * B + 13 * B * rA(q - 0.16),
        curlUp: 12 * B + 28 * B * rA(q - 0.42),
        side: 5 * B * z(q),
        curlSide: 10 * B * z(q - 0.15),
        wave: 0.1,
        phase: -VA * q,
      }),
      (V.shadow.scale = 1 - 0.1 * g),
      (V.shadow.alpha = 1 - 0.15 * g),
      V
    );
  }
  const LA = aV({
    pelvis: { y: 14, z: -6 },
    chest: { y: 33, z: 3.5 },
    head: { y: 62.5, z: 12, yaw: 0.47, roll: 0.15, pitch: -0.04 },
    legFL: { x: 7.5, z: 18 },
    legFR: { x: -7.5, z: 18 },
    legBL: { x: 16, z: 8 },
    legBR: { x: -16, z: 8 },
    tail: { lift: 0, side: 2.35, curlUp: 0, curlSide: -2.1 },
  });
  function tA(q) {
    const V = OA(LA),
      r = 0.5 - 0.5 * rA(2 * q);
    ((V.chest.y += 0.9 * r),
      (V.head.y += 1.3 * (0.5 - 0.5 * rA(2 * q - 0.08))),
      (V.head.x += 0.5 * z(q)),
      (V.head.roll += 3 * B * z(q)),
      (V.tail.curlSide += 16 * B * z(q - 0.1)),
      (V.tail.side += 4 * B * z(q)),
      (V.tail.curlUp += 14 * B * $A(q, 0.55, 0.13)),
      (V.eyes.open = 1 - $A(q, 0.4, 0.035)));
    const g = $A(q, 0.7, 0.025);
    return ((V.earR.splay += 22 * B * g), (V.earR.pitch += 12 * B * g), V);
  }
  function Qq(q) {
    const V = OA(LA),
      r = 0.5 - 0.5 * rA(2 * q);
    ((V.chest.y += 0.8 * r),
      (V.head.y += 1.3 * (0.5 - 0.5 * rA(2 * q - 0.08))));
    const g = JA(q, 0.12, 0.46, 0.09),
      C = JA(q, 0.58, 0.92, 0.09);
    return (
      (V.head.roll += 9 * B * g - 8 * B * C),
      (V.head.x += 1.6 * g - 1.4 * C),
      (V.earL.splay += 5 * B * g),
      (V.earR.splay += 5 * B * C),
      (V.eyes.lookX = 0),
      (V.eyes.open = 1 - $A(q, 0.53, 0.03)),
      (V.tail.curlSide += 16 * B * z(q - 0.1)),
      (V.tail.side += 4 * B * z(q)),
      (V.spinner.alpha = 1),
      (V.spinner.phase = lA(0.75 + 4 * q)),
      V
    );
  }
  const wA = aV({
    pelvis: { x: 6, y: 12, z: -15 },
    chest: { x: -2, y: 12, z: 5 },
    head: { x: 4, y: 14, z: 22, yaw: 52 * B, pitch: 10 * B, roll: 14 * B },
    earL: { pitch: 8 * B, splay: 6 * B },
    earR: { pitch: 8 * B, splay: 4 * B },
    legFL: { x: 13, z: 9, curl: 1 },
    legFR: { x: -4, z: 16, curl: 1 },
    legBL: { x: 17, z: 1, curl: 0.6 },
    legBR: { x: -9, z: -10, curl: 0.6 },
    tail: { lift: -10 * B, side: 84 * B, curlUp: 0, curlSide: 140 * B },
    eyes: { open: 0 },
    shadow: { scale: 1.05 },
  });
  function Wq(q) {
    const V = OA(wA),
      r = 0.5 - 0.5 * rA(q);
    ((V.root.squash = 1 + 0.035 * r),
      (V.chest.y += 1.3 * r),
      (V.pelvis.y += 1 * r),
      (V.head.y += 0.7 * (0.5 - 0.5 * rA(q - 0.08))),
      (V.tail.curlSide += 5 * B * r));
    const g = $A(q, 0.72, 0.03) + 0.6 * $A(q, 0.79, 0.03);
    return ((V.earL.splay += 14 * B * g), (V.fx.zzz = 1), (V.fx.phase = q), V);
  }
  const tV = Wq(0),
    fq = (() => {
      const q = jA(LA, { eyes: { open: 1 }, head: { pitch: 3 * B } }),
        V = jA(LA, {
          pelvis: { y: 11, z: -12 },
          chest: { y: 12, z: 6 },
          head: { y: 32, z: 16, pitch: 6 * B, yaw: 8 * B },
          legFL: { x: 8, z: 24 },
          legFR: { x: -8, z: 24 },
          legBL: { x: 13, z: -5 },
          legBR: { x: -12, z: -6 },
          tail: { side: 112 * B, curlSide: 0 },
          eyes: { open: 0.78 },
        }),
        r = jA(wA, {
          pelvis: { y: 13 },
          head: {
            y: 22,
            x: 5,
            z: 21,
            yaw: 36 * B,
            roll: 5 * B,
            pitch: 2 * B,
          },
          chest: { y: 13 },
          legFL: { z: 19, curl: 0.6 },
          legFR: { z: 19, curl: 0.6 },
          tail: { curlSide: 100 * B },
          eyes: { open: 0.08 },
        }),
        g = jA(tV, {
          root: { squash: 0.95 },
          head: { y: 13.2 },
          fx: { zzz: 0 },
        });
      return Iq(
        [
          [0, Fq],
          [0.26, q],
          [0.36, jA(q, { head: { y: 61 } })],
          [0.58, V],
          [0.78, r],
          [0.9, g],
          [1, tV],
        ],
        { tail: 0.05, earL: 0.03, earR: 0.03, head: 0.02 },
      );
    })();
  function Oq(q) {
    const V = fq(q);
    return (
      (V.eyes.open *= 1 - $A(q, 0.33, 0.045)),
      (V.legBL.y += 3.5 * $A(q, 0.12, 0.07)),
      (V.legBR.y += 3.5 * $A(q, 0.19, 0.07)),
      (V.legFL.y += 3 * $A(q, 0.43, 0.05)),
      (V.legFR.y += 3 * $A(q, 0.5, 0.05)),
      (V.fx.zzz = QA(0.92, 1, q)),
      (V.fx.phase = 0),
      V
    );
  }
  const wV = (() => {
    const q = jA(wA, {
        head: { y: 24, x: 8, yaw: 26 * B, roll: 4 * B, pitch: 0 },
        eyes: { open: 0.55 },
        fx: { zzz: 0 },
      }),
      V = jA(Fq, {
        pelvis: { y: 21, z: -14 },
        chest: { y: 19, z: 7 },
        head: { y: 40, z: 18, pitch: 4 * B },
        legFL: { z: 20 },
        legFR: { z: 20 },
        tail: { lift: 30 * B, side: 20 * B, curlSide: 30 * B },
        eyes: { open: 0.6 },
      }),
      r = jA(Fq, {
        pelvis: { y: 32, z: -18 },
        chest: { y: 13, z: 7 },
        head: { y: 27, z: 21, pitch: -8 * B },
        legFL: { x: 11, z: 38 },
        legFR: { x: -11, z: 38 },
        legBL: { x: 11, z: -18 },
        legBR: { x: -11, z: -18 },
        earL: { pitch: 13 * B, splay: 10 * B },
        earR: { pitch: 13 * B, splay: 10 * B },
        tail: { lift: 88 * B, curlUp: 55 * B },
        eyes: { open: 0 },
      }),
      g = jA(r, {
        pelvis: { y: 33.5, z: -19 },
        chest: { y: 11.5 },
        head: { y: 25, pitch: -14 * B },
        legFL: { z: 40 },
        legFR: { z: 40 },
        tail: { lift: 96 * B, curlUp: 40 * B },
      }),
      C = jA(Fq, {
        pelvis: { y: 27 },
        chest: { y: 31, z: 15 },
        head: { y: 55, z: 24, pitch: -3 * B },
        eyes: { open: 0.35 },
      });
    return Iq(
      [
        [0, tV],
        [0.13, q],
        [0.2, jA(q, { head: { y: 24.6 } })],
        [0.34, V],
        [0.46, r],
        [0.6, g],
        [0.74, C],
        [0.9, jA(Fq, {})],
        [1, Fq],
      ],
      { tail: 0.035, earL: 0.025, earR: 0.025 },
    );
  })();
  function _q(q) {
    const V = wV(q);
    ((V.fx.zzz = 1 - QA(0, 0.09, q)),
      (V.fx.phase = 0),
      (V.legFL.y +=
        4 * $A(q, 0.27, 0.05) + 3 * $A(q, 0.4, 0.05) + 5 * $A(q, 0.66, 0.05)),
      (V.legFR.y +=
        4 * $A(q, 0.31, 0.05) + 3 * $A(q, 0.43, 0.05) + 5 * $A(q, 0.7, 0.05)));
    const r = JA(q, 0.44, 0.62, 0.05) * Math.sin(q * 230);
    return (
      (V.tail.curlSide += 8 * B * r),
      iV(V, q, 0.76, 0.93, 3.5),
      (V.eyes.open *= 1 - $A(q, 0.17, 0.03)),
      V
    );
  }
  function iV(q, V, r, g, C) {
    if (V <= r || V >= g) return;
    const w = (V - r) / (g - r),
      L = Math.pow(Math.sin(Math.PI * w), 1.2),
      P = z(C * w),
      EA = z(C * w - 0.16);
    ((q.head.roll += 15 * B * L * P),
      (q.head.yaw += 13 * B * L * P),
      (q.earL.splay += 20 * B * L * (0.6 - EA)),
      (q.earR.splay += 20 * B * L * (0.6 + EA)),
      (q.chest.roll += 4 * B * L * z(C * w - 0.1)),
      (q.tail.curlSide -= 14 * B * L * z(C * w - 0.3)),
      (q.eyes.open *= 1 - 0.95 * QA(0, 0.2, w) * (1 - QA(0.8, 1, w))));
  }
  const Tq = 0.4,
    gV = { x: 5, z: 40 };
  function uV(q) {
    const V = OA(q);
    for (const g of ["ear", "leg"])
      for (const C in q)
        if (C.startsWith(g) && C.endsWith("L")) {
          const w = C.slice(0, -1) + "R";
          ((V[C] = Object.assign({}, q[w])), (V[w] = Object.assign({}, q[C])));
        }
    for (const g in V)
      for (const C of ["x", "yaw", "roll", "side", "curlSide", "lookX"])
        C in V[g] && (V[g][C] = -V[g][C] || 0);
    const r = V.fx.impactL;
    return ((V.fx.impactL = V.fx.impactR), (V.fx.impactR = r), V);
  }
  const cA = (q, V) => {
      const r = V
        ? jA(q, {
            root: { yaw: 24 * B },
            pelvis: { x: 0, y: 21, z: -13 },
            chest: { x: -4, y: 36, z: 7, roll: 10 * B },
            head: {
              x: -9,
              y: 57,
              z: 14,
              yaw: 2 * B,
              pitch: 2 * B,
              roll: -16 * B,
            },
            legFL: { x: 38, y: 55, z: 10, curl: 0.1 },
          })
        : jA(q, {
            root: { yaw: 0 },
            pelvis: { x: 0, y: 21, z: -15 },
            chest: { x: -4, y: 36, z: 2, roll: 10 * B },
            head: {
              x: -9,
              y: 57,
              z: 6,
              yaw: 4 * B,
              pitch: 2 * B,
              roll: -14 * B,
            },
            legFL: { x: 27, y: 47, z: 26, curl: 0.15 },
          });
      Kq.merge(r, {
        legFR: { z: 16 },
        earL: { pitch: 10 * B },
        earR: { pitch: 10 * B },
        tail: { side: -10 * B, curlSide: -24 * B },
      });
      const g = jA(q, {
          pelvis: { x: 0, y: 26.5, z: -12 },
          chest: { x: 2, y: 20.5, z: 18, roll: 7 * B },
          head: {
            x: 0,
            y: 39,
            z: 25,
            yaw: 6 * B,
            pitch: 14 * B,
            roll: 5 * B,
          },
          legFL: { x: gV.x, y: 0, z: gV.z, curl: 0 },
          legFR: { z: 16 },
          earL: { pitch: 24 * B, splay: 6 * B },
          earR: { pitch: 24 * B, splay: 6 * B },
          tail: { lift: 60 * B, side: 4 * B, curlSide: 4 * B },
        }),
        C = jA(g, {
          chest: { y: 19.8 },
          head: { y: 38 },
          legFL: { z: gV.z + 0.6 },
        }),
        w = jA(q, {
          chest: { y: 28, z: 14.5 },
          head: { y: 50, z: 23.5, pitch: 4 * B },
          legFL: { x: 9, y: 7, z: 25, curl: 0.5 },
        });
      return Iq(
        [
          [0, q],
          [0.24, r],
          [Tq, g, "hit"],
          [0.55, C],
          [0.76, w],
          [1, q],
        ],
        { tail: 0.07, earL: 0.03, earR: 0.03 },
      );
    },
    lq = (q) => {
      const V = cA(q, !0),
        r = cA(q, !1);
      return (g, C) => Kq.lerp(r(g), V(g), C);
    },
    _A = lq(Fq),
    SA = lq(uV(Fq)),
    ZA = -45 * B;
  function oA(q, V, r) {
    let g = (r > 0 ? _A : SA)(q, V);
    const C = Math.cos(g.root.yaw),
      w = Math.sin(g.root.yaw);
    for (const L of ["legFR", "legBL", "legBR"]) {
      const P = g[L],
        EA = P.x,
        Z = P.z;
      ((P.x = EA * C - Z * w), (P.z = Z * C + EA * w));
    }
    return (
      (g.fx.impactL = q < Tq ? 0 : Math.pow(aq(1 - (q - Tq) / 0.36), 1.4)),
      q >= Tq && (g.fx.phase = q < 1 ? aq((q - Tq) / 0.36) : 0),
      r > 0 ? g : uV(g)
    );
  }
  const GA = (q, V) =>
      Math.max(QA(-0.6, 0.6, -V * Math.sin(q)), QA(-0.1, 0.6, -Math.cos(q))),
    kA = (q, V = ZA) => oA(q, GA(V, 1), 1),
    PA = (q, V = ZA) => oA(q, GA(V, -1), -1),
    Uq = (() => {
      const q = (L, P) =>
          jA(
            Fq,
            Object.assign(L, {
              legFL: P,
              legFR: Object.assign({}, P, { x: -P.x }),
            }),
          ),
        V = q(
          {
            pelvis: { y: 22, z: -15 },
            chest: { y: 25, z: 9 },
            head: { x: 0, y: 46, z: 19, pitch: 6 * B },
            earL: { pitch: 8 * B },
            earR: { pitch: 8 * B },
          },
          { x: 11, y: 4, z: 19, curl: 0.5 },
        ),
        r = q(
          {
            pelvis: { x: 0, y: 21, z: -13 },
            chest: { x: 0, y: 43, z: 0 },
            head: { x: 0, y: 65, z: 6, yaw: 0, pitch: -4 * B, roll: 0 },
            earL: { pitch: 10 * B, splay: 8 * B },
            earR: { pitch: 10 * B, splay: 8 * B },
            tail: { lift: 25 * B, curlUp: 50 * B, side: 0, curlSide: 0 },
            eyes: { open: 1.12 },
          },
          { x: 39, y: 58, z: 9, curl: 0.1 },
        ),
        g = q(
          {
            pelvis: { x: 0, y: 28, z: -11 },
            chest: { x: 0, y: 19.5, z: 18 },
            head: { x: 0, y: 37, z: 26, yaw: 0, pitch: 16 * B, roll: 0 },
            earL: { pitch: 28 * B, splay: 10 * B },
            earR: { pitch: 28 * B, splay: 10 * B },
            tail: { lift: 72 * B, side: 0, curlSide: 0 },
          },
          { x: 7.5, y: 0, z: gV.z, curl: 0 },
        ),
        C = jA(g, { chest: { y: 18.6 }, head: { y: 35.5 } }),
        w = q(
          {
            chest: { y: 28, z: 14.5 },
            head: { x: 0, y: 50, z: 23.5, pitch: 4 * B },
          },
          { x: 9.5, y: 6, z: 25, curl: 0.5 },
        );
      return Iq(
        [
          [0, Fq],
          [0.07, V],
          [0.27, r],
          [Tq, g, "hit"],
          [0.56, C],
          [0.78, w],
          [1, Fq],
        ],
        { tail: 0.07, earL: 0.03, earR: 0.03 },
      );
    })();
  function pq(q, V = ZA) {
    const r = Uq(q),
      g = -38 * B * Math.sin(V) * QA(0.04, 0.24, q) * (1 - QA(0.28, Tq, q));
    r.root.yaw += g;
    for (const C of ["legBL", "legBR"]) {
      const w = r[C],
        L = w.x,
        P = w.z;
      ((w.x = L * Math.cos(g) - P * Math.sin(g)),
        (w.z = P * Math.cos(g) + L * Math.sin(g)));
    }
    return (
      (r.fx.impactL = r.fx.impactR =
        q < Tq ? 0 : Math.pow(aq(1 - (q - Tq) / 0.36), 1.4)),
      q >= Tq && (r.fx.phase = q < 1 ? aq((q - Tq) / 0.36) : 0),
      r
    );
  }
  function Pq(q, V, r, g, C, w, L) {
    for (const P in L) {
      const EA = lA(V / r - L[P]),
        Z = q[P];
      let IA,
        zA = 0,
        rq = 0;
      if (EA < g) IA = r * (g / 2 - EA);
      else {
        const WA = (EA - g) / (1 - g);
        ((IA = r * g * (QA(0, 1, WA) - 0.5)),
          (zA = Math.sin(Math.PI * WA)),
          (rq = zA * zA));
      }
      IA *= w;
      const nA = Z.x,
        vA = Z.z;
      ((Z.x = nA * Math.cos(IA) + vA * Math.sin(IA)),
        (Z.z = vA * Math.cos(IA) - nA * Math.sin(IA)),
        (Z.y += C * w * zA),
        (Z.curl = Math.max(Z.curl, 0.9 * w * rq)));
    }
  }
  const wq = { legFL: 0, legBR: 0.04, legFR: 0.5, legBL: 0.54 },
    Bq = (() => {
      const q = jA(Fq, {
          chest: { y: 27 },
          head: { y: 49, pitch: 6 * B },
          pelvis: { y: 26 },
          tail: { lift: 60 * B },
        }),
        V = jA(Fq, {
          chest: { y: 32, z: 14 },
          pelvis: { y: 29.5 },
          head: { y: 57, z: 22, pitch: -7 * B },
          tail: { lift: 90 * B, curlUp: 6 * B },
        });
      return Iq(
        [
          [0, Fq],
          [0.07, q],
          [0.17, V],
          [0.84, V],
          [0.93, jA(Fq, { chest: { y: 28.5 }, head: { y: 51 } })],
          [1, Fq],
        ],
        { tail: 0.03, earL: 0.02, earR: 0.02 },
      );
    })();
  function $q(q) {
    const V = Bq(q),
      r = JA(q, 0.07, 0.95, 0.1),
      g = aq((q - 0.09) / 0.8),
      C = 0.16,
      w =
        (VA *
          (g < C
            ? (g * g) / (2 * C)
            : g > 1 - C
              ? 1 - C - ((1 - g) * (1 - g)) / (2 * C)
              : g - C / 2)) /
        (1 - C);
    V.root.yaw = q >= 0.89 ? VA : w;
    const L = 6,
      P = (V.root.yaw / VA) * L;
    Pq(V, V.root.yaw, VA / L, 0.56, 12, JA(q, 0.08, 0.92, 0.07), wq);
    const EA = 0.5 - 0.5 * rA(2 * P - 0.05);
    return (
      (V.chest.y += 1.9 * r * EA),
      (V.pelvis.y += 1.6 * r * (0.5 - 0.5 * rA(2 * P - 0.12))),
      (V.head.y += 2 * r * (0.5 - 0.5 * rA(2 * P - 0.16))),
      (V.head.roll += 7 * B * r * z(P - 0.1)),
      (V.head.yaw += 14 * B * r),
      (V.chest.roll += 4 * B * r * z(P)),
      (V.pelvis.roll -= 4 * B * r * z(P)),
      (V.tail.wave += 0.1 * r),
      (V.tail.phase = -VA * 9 * q),
      (V.tail.curlSide +=
        9 * B * r * Math.sin(VA * 17 * q) - 10 * B * r * JA(q, 0.1, 0.9, 0.15)),
      (V.eyes.happy = QA(0.09, 0.14, q) * (1 - QA(0.9, 0.95, q))),
      (V.fx.purr = r),
      (V.fx.hearts = JA(q, 0.16, 0.97, 0.1)),
      (V.fx.phase = q < 1 ? lA(q * 2) : 0),
      V
    );
  }
  const xq = { a: 0.05, b: 0.4, turns: 3 },
    RA = (() => {
      const V = (g) => Math.min(1, g / 0.14) * Math.pow(1 - g, 0.75),
        r = [0];
      for (let g = 0; g < 200; g++) r.push(r[g] + V((g + 0.5) / 200));
      return (g) => {
        const C = aq((g - xq.a) / (xq.b - xq.a)) * 200,
          w = Math.min(199, Math.floor(C));
        return (xq.turns * VA * qq(r[w], r[w + 1], C - w)) / r[200];
      };
    })(),
    rV = (() => {
      const q = {
          legFL: { x: 14, z: 19 },
          legFR: { x: -14, z: 19 },
          legBL: { x: 14, z: -19 },
          legBR: { x: -14, z: -19 },
        },
        V = jA(Fq, {
          root: { yaw: -26 * B },
          chest: { y: 22 },
          pelvis: { y: 21 },
          head: { y: 42, yaw: -14 * B },
          tail: { side: 20 * B, curlSide: 40 * B },
          earL: { pitch: 8 * B },
          earR: { pitch: 8 * B },
        }),
        r = jA(jA(Fq, q), {
          chest: { y: 26 },
          pelvis: { y: 24 },
          head: { y: 48, pitch: -2 * B },
          earL: { pitch: 8 * B, splay: 14 * B },
          earR: { pitch: 8 * B, splay: 14 * B },
          tail: {
            lift: 30 * B,
            curlUp: 10 * B,
            side: -25 * B,
            curlSide: -95 * B,
          },
          eyes: { dizzy: 0.7 },
        }),
        g = jA(jA(Fq, q), {
          root: { roll: -10 * B },
          chest: { x: 6, y: 24 },
          pelvis: { x: 3, y: 22 },
          head: { x: 12, y: 44, roll: -18 * B, pitch: 4 * B },
          tail: { lift: 45 * B, side: 25 * B, curlSide: 60 * B },
          eyes: { dizzy: 1 },
          legFR: { y: 9, x: -14, z: 21, curl: 0.3 },
          legBR: { y: 4 },
        }),
        C = jA(jA(Fq, q), {
          root: { roll: 13 * B, yaw: -10 * B },
          chest: { x: -6, y: 25 },
          pelvis: { x: -4, y: 22 },
          head: { x: -14, y: 45, roll: 20 * B, pitch: -6 * B },
          tail: { lift: 60 * B, side: -20 * B, curlSide: -50 * B },
          eyes: { dizzy: 1 },
          legFL: { y: 17, x: 18, z: 22, curl: 0.2 },
          legBL: { y: 9, x: 17 },
        }),
        w = jA(Fq, {
          root: { roll: 90 * B, yaw: -30 * B, x: 24, z: 6, y: 7 },
          chest: { y: 25, z: 11 },
          pelvis: { y: 25 },
          head: { x: -2, y: 38, z: 27, yaw: 8 * B, pitch: 40 * B },
          legFL: { x: 12, y: -6, z: 18 },
          legFR: { x: -6, y: -8, z: 23 },
          legBL: { x: 12, y: -6, z: -18 },
          legBR: { x: -6, y: -8, z: -23 },
          tail: {
            lift: 25 * B,
            side: -10 * B,
            curlUp: 25 * B,
            curlSide: 0,
          },
          eyes: { dizzy: 1 },
        }),
        L = jA(w, {
          root: { roll: 150 * B, yaw: -35 * B, x: 12, z: 9, y: 9 },
          head: { y: 34, yaw: -25 * B, pitch: 62 * B },
          legFL: { x: 24, y: -13, z: 13 },
          legFR: { x: -24, y: -9, z: 12 },
          legBL: { x: 26, y: -8, z: -22 },
          legBR: { x: -18, y: -13, z: -22 },
          tail: { side: 0, curlUp: -20 * B, curlSide: -55 * B },
        }),
        P = jA(L, {
          root: { roll: 162 * B, y: 13 },
          head: { pitch: 50 * B },
          legFL: { x: 28, y: -14, z: 18 },
          legBL: { x: 30, y: -8, z: -28 },
          legFR: { x: -23, y: -10 },
          legBR: { x: -21, y: -14 },
          tail: { curlUp: 20 * B },
        }),
        EA = jA(Fq, {
          root: { roll: 34 * B, yaw: -14 * B, x: 8, y: 3 },
          chest: { y: 18 },
          pelvis: { y: 17 },
          head: { x: 5, y: 37, z: 21, pitch: 14 * B, roll: -16 * B },
          eyes: { dizzy: 0.5 },
          legFL: { x: 15, z: 20 },
          legFR: { x: -6, z: 17 },
          legBL: { x: 14 },
          legBR: { x: -7 },
        }),
        Z = jA(jA(Fq, q), {
          chest: { y: 25 },
          pelvis: { y: 23.5 },
          head: { y: 46, pitch: 5 * B },
        });
      return Iq(
        [
          [0, Fq],
          [0.05, V],
          [0.13, r],
          [0.34, r],
          [0.43, g],
          [0.51, C],
          [0.57, w, "hit"],
          [0.61, P],
          [0.65, L],
          [0.82, L],
          [0.885, EA],
          [0.925, Z],
          [1, Fq],
        ],
        { tail: 0.02, earL: 0.012, earR: 0.012 },
      );
    })();
  function lV(q) {
    const V = q.root.x,
      r = q.root.z,
      g = Math.cos(q.root.roll),
      C = Math.sin(q.root.roll);
    q.root.x = q.root.z = 0;
    for (const w of [
      "pelvis",
      "chest",
      "head",
      "legFL",
      "legFR",
      "legBL",
      "legBR",
    ])
      ((q[w].x += V * g), (q[w].y -= V * C), (q[w].z += r));
    return q;
  }
  function RV(q) {
    const V = lV(rV(q)),
      r = aq((q - xq.a) / (xq.b - xq.a)),
      g = RA(q),
      C = JA(q, 0.07, 0.43, 0.05);
    ((V.root.yaw += g),
      Pq(V, g, VA * 0.42, 0.5, 12, C, wq),
      (V.root.x += 3.5 * C * z(g / VA)),
      (V.root.z += 3.5 * C * rA(g / VA)),
      (V.root.roll += 6 * B * C * z(r * 3)),
      (V.head.roll += 9 * B * C * z(r * 3 - 0.12)));
    const w = JA(q, 0.64, 0.85, 0.05),
      L = (q - 0.64) / 0.115;
    return (
      (V.legFL.z += 3.5 * w * z(L)),
      (V.legBL.z += 3 * w * z(L - 0.3)),
      (V.legFR.z += 2 * w * z(L - 0.5)),
      (V.legBR.y += 2 * w * z(L - 0.2)),
      (V.head.roll += 7 * B * w * z(L * 0.5)),
      (V.tail.curlUp += 40 * B * $A(q, 0.745, 0.05)),
      (V.eyes.dizzy = QA(0.12, 0.2, q) * (1 - QA(0.885, 0.9, q))),
      iV(V, q, 0.885, 0.985, 3),
      (V.eyes.phase = q < 0.92 ? 3 * q * VA : 0),
      (V.fx.stars = QA(0.52, 0.6, q) * (1 - QA(0.85, 0.9, q))),
      (V.fx.phase = q < 0.95 ? lA(q * 3) : 0),
      V
    );
  }
  function eV(q, V) {
    const r = aq(V / 34),
      g = 0.5 - 0.5 * rA(2 * q),
      C = 0.5 - 0.5 * rA(q),
      w = jA(Fq, {
        pelvis: { x: 0, y: 32 - 2 * r, z: -20 - 1.5 * C },
        chest: { x: 0, y: 15.5 + 8 * r + 0.6 * g, z: 11 - C },
        head: {
          x: 0,
          y: 32 + 27 * r + 0.8 * g,
          z: 21 - 9 * r - C,
          yaw: 0,
          roll: 3 * B * z(q),
          pitch: (4 - 2 * r) * B,
        },
        earL: { pitch: 14 * B, splay: 8 * B },
        earR: { pitch: 14 * B, splay: 8 * B },
        tail: {
          lift: 74 * B,
          curlUp: 34 * B,
          side: 12 * B * z(q),
          curlSide: 34 * B * z(q - 0.14),
        },
      });
    for (const L of [1, -1]) {
      const P = w[L > 0 ? "legFL" : "legFR"],
        EA = w[L > 0 ? "legBL" : "legBR"];
      ((P.x = L * (6.5 - r)),
        (P.y = V),
        (P.z = gV.z),
        (P.curl = 0),
        (EA.z = -22));
    }
    return ((w.eyes.open = 1 - $A(q, 0.5, 0.05)), w);
  }
  const MV = (q) => eV(q, 0),
    M = {
      pelvis: { y: -1.5 },
      chest: { y: 3, z: 1.5 },
      head: { y: 6, z: 3, pitch: -19 * B },
      earL: { pitch: 20 * B, splay: 16 * B },
      earR: { pitch: 20 * B, splay: 16 * B },
      tail: { lift: 16 * B, curlUp: -22 * B },
    },
    _ = { up: 0.17, down: 0.72, end: 0.95 },
    hA = (q) =>
      QA(0.03, _.up, q) * (1 - QA(_.down, _.end, q)) - 0.16 * $A(q, 0.03, 0.05);
  function d(q, V, r, g) {
    const C = V * (0.6 + 0.4 * r),
      w = aq(V),
      L = Math.max(0, V) * r;
    for (const P in M) for (const EA in M[P]) q[P][EA] += M[P][EA] * C;
    return (
      (q.mouth.open = Math.max(
        q.mouth.open,
        w * (0.62 + 0.38 * r) * (1 + 0.07 * Math.sin(g * 41)),
      )),
      (q.head.x += 0.5 * L * Math.sin(g * 67)),
      (q.head.roll += 1.6 * B * L * Math.sin(g * 53)),
      (q.eyes.happy = Math.max(q.eyes.happy, QA(0.3, 0.7, V))),
      (q.fx.meow = Math.max(q.fx.meow, w)),
      (q.fx.loud = r),
      (q.fx.boil = Math.floor(g * 7) % 3),
      q
    );
  }
  function DA(q) {
    return d(OA(Fq), hA(q), 1, q * 1.1);
  }
  const n = aV({
    root: { pivotY: 22 },
    pelvis: { y: 18, z: -10 },
    chest: { y: 26, z: 0 },
    head: { y: 21, z: 14, pitch: 32 * B },
    legFL: { x: 7, y: 3, z: 6, curl: 1 },
    legFR: { x: -7, y: 3, z: 6, curl: 1 },
    legBL: { x: 9, y: 2, z: -2, curl: 1 },
    legBR: { x: -9, y: 2, z: -2, curl: 1 },
    tail: { lift: -115 * B, curlUp: -120 * B, ground: 0 },
  });
  function Y(q) {
    const V = OA(n),
      r = VA * q;
    V.root.pitch = r;
    const g = Math.pow(0.5 + 0.5 * Math.cos(r - 130 * B), 1.5);
    return (
      (V.earL.pitch = V.earR.pitch = (10 + 85 * g) * B),
      (V.root.y = 2 * g),
      (V.shadow.scale = 1 - 0.06 * g),
      V
    );
  }
  const s = {
      idle: { label: "Idle", duration: 4, loop: !0, frames: 32, pose: DV },
      walk: {
        label: "Walk",
        duration: 0.72,
        loop: !0,
        frames: 16,
        pose: eq,
        strideLength: gq.stride,
      },
      run: {
        label: "Run",
        duration: 0.44,
        loop: !0,
        frames: 12,
        pose: HA,
        strideLength: iq.stride,
      },
      sit: { label: "Sit", duration: 4, loop: !0, frames: 32, pose: tA },
      loading: {
        label: "Loading",
        duration: 3.2,
        loop: !0,
        frames: 32,
        pose: Qq,
      },
      lieDown: {
        label: "Lie down",
        duration: 2.1,
        loop: !1,
        frames: 32,
        pose: Oq,
        next: "sleep",
      },
      sleep: {
        label: "Sleep",
        duration: 3.6,
        loop: !0,
        frames: 32,
        pose: Wq,
      },
      wake: {
        label: "Wake up",
        duration: 2.8,
        loop: !1,
        frames: 42,
        pose: _q,
        next: "idle",
      },
      pawLeft: {
        label: "Left paw",
        duration: 0.42,
        loop: !1,
        frames: 16,
        pose: kA,
        next: "idle",
        hit: Tq,
        reach: { x: gV.x, z: gV.z },
      },
      pawRight: {
        label: "Right paw",
        duration: 0.42,
        loop: !1,
        frames: 16,
        pose: PA,
        next: "idle",
        hit: Tq,
        reach: { x: -gV.x, z: gV.z },
      },
      pawBoth: {
        label: "Both paws",
        duration: 0.52,
        loop: !1,
        frames: 20,
        pose: pq,
        next: "idle",
        hit: Tq,
        reach: { x: 0, z: gV.z },
      },
      spinFall: {
        label: "Spin and fall",
        duration: 3.6,
        loop: !1,
        frames: 48,
        pose: RV,
        next: "idle",
      },
      purr360: {
        label: "Purr and turn",
        duration: 2.6,
        loop: !1,
        frames: 40,
        pose: $q,
        next: "idle",
      },
      stretch: {
        label: "Stretch",
        duration: 2.8,
        loop: !0,
        frames: 24,
        pose: MV,
      },
      meow: {
        label: "Meow",
        duration: 1.1,
        loop: !1,
        frames: 28,
        pose: DA,
        next: "idle",
      },
      roll: {
        label: "Roll",
        duration: 0.64,
        loop: !0,
        frames: 24,
        pose: Y,
      },
    },
    t = {};
  let l = "cat";
  for (const q in s) {
    const V = s[q].pose;
    s[q].pose = (r, g) => {
      const C = t[l] && t[l][q];
      return C ? C(r, g, V) : V(r, g);
    };
  }
  ((UA.CatClips = {
    own: t,
    get animal() {
      return l;
    },
    set animal(q) {
      l = q;
    },
    tools: {
      sin: z,
      cos: rA,
      clamp: aq,
      mix: qq,
      ss: QA,
      frac: lA,
      bump: $A,
      win: JA,
      clone: OA,
      over: jA,
      add: Gq,
      seq: Iq,
      DEG: B,
      TAU: VA,
    },
    clips: s,
    scream: d,
    meowAt: hA,
    MEOW: _,
    stretchAt: eV,
    names: Object.keys(s),
    strideLength: { walk: gq.stride, run: iq.stride },
  }),
    typeof module < "u" && (module.exports = UA.CatClips));
})(engine);
(function (UA) {
  "use strict";
  const Kq = typeof require < "u" ? require : null,
    aV = UA.CatPose || Kq("./pose.js"),
    B = () => UA.CatClips || Kq("./clips.js"),
    VA = () => UA.CatClips || Kq("./clips.js"),
    {
      sin: z,
      cos: rA,
      sqrt: aq,
      abs: qq,
      min: QA,
      max: lA,
      exp: $A,
      PI: JA,
      hypot: OA,
      atan2: jA,
      sign: Gq,
      floor: Iq,
    } = Math,
    IV = () => {
      let lq = UA.CatRig;
      if (!lq && Kq)
        try {
          lq = Kq("./rig.js");
        } catch {}
      return (lq && lq.ELEVATION) || (22 * JA) / 180;
    },
    yq = JA * 2,
    DV = z(IV()),
    Fq = Math.pow(DV, 0.62),
    gq = (lq, _A, SA) => (lq < _A ? _A : lq > SA ? SA : lq),
    Eq = (lq, _A, SA) => (
      (SA = gq((SA - lq) / (_A - lq), 0, 1)),
      SA * SA * (3 - 2 * SA)
    ),
    fA = (lq, _A, SA) => lq + (_A - lq) * SA,
    eq = (lq) => lq - Iq(lq),
    iq = aV.wrap,
    cq = (lq, _A) => _A * Math.tanh(lq / _A),
    HA = -JA / 4,
    LA = { left: "pawLeft", right: "pawRight", both: "pawBoth" },
    tA = { left: ["legFL"], right: ["legFR"], both: ["legFL", "legFR"] },
    Qq = ["legFL", "legFR", "legBL", "legBR"],
    wA = {
      tow: 0.026,
      towMax: 34,
      back: 200,
      backLag: 0.06,
      lead: [0.045, 0.115],
      look: 0.12,
      turn: 21,
      turnMax: 17,
      dash: 0.3,
      jumpPx: 150,
      walkOn: 20,
      walkOff: 9,
      runOn: 185,
      runOff: 130,
      walkRate: 3.5,
      runRate: 4.6,
      stretch: [1.32, 1.8],
      ease: { walk: 2.4, run: 2.9 },
      stepAt: 9,
      stepMax: 17,
      settleAt: 2.2,
      sitAfter: 1,
      sleepAfter: 2.2,
      faceAfter: 0.5,
      wakePx: 5,
      runWakePx: 26,
      fastWake: 0.26,
      hard: {
        strokes: 4,
        within: 1,
        len: 55,
        speed: 1100,
        each: 420,
        even: 0.25,
      },
      soft: {
        strokes: 3,
        min: 0.45,
        within: 2.6,
        lenMin: 7,
        lenMax: 200,
        durMin: 0.06,
        dur: 0.36,
        speedMin: 40,
        speed: 1100,
        even: 0.3,
        grow: 1.5,
      },
      straight: 1.27,
      cooldown: 1.2,
      quiet: 0.35,
      roll: {
        rate: [1.15, 3],
        px: [250, 4500],
        quiet: 0.16,
        finish: 3.3,
        up: 0.9,
        demo: 1.6,
      },
      touchLift: 44,
      tapMs: 260,
      longPressMs: 480,
      slop: 10,
    };
  class Wq {
    constructor() {
      this.reset();
    }
    reset() {
      ((this.S = []), (this.L = null), (this.k = null));
    }
    add(_A, SA, ZA) {
      const oA = this.L;
      if (!oA)
        return (
          (this.L = { x: _A, y: SA, t: ZA }),
          (this.k = {
            px: _A,
            py: SA,
            pt: ZA,
            ex: _A,
            ey: SA,
            et: ZA,
            path: 0,
            pathE: 0,
          }),
          !1
        );
      const GA = OA(_A - oA.x, SA - oA.y),
        kA = this.k;
      if (GA < 2.5)
        return (OA(kA.ex - kA.px, kA.ey - kA.py) < 4 && (kA.pt = ZA), !1);
      ((this.L = { x: _A, y: SA, t: ZA }), (kA.path += GA));
      const PA = kA.ex - kA.px,
        Uq = kA.ey - kA.py,
        pq = OA(PA, Uq);
      if (pq < 4)
        return (
          (kA.ex = _A),
          (kA.ey = SA),
          (kA.et = ZA),
          (kA.pathE = kA.path),
          !1
        );
      const Pq = ((_A - kA.ex) * PA + (SA - kA.ey) * Uq) / pq;
      return Pq >= 0
        ? ((kA.ex = _A), (kA.ey = SA), (kA.et = ZA), (kA.pathE = kA.path), !1)
        : -Pq < lA(5, 0.1 * pq)
          ? !1
          : (this.S.push({
              len: pq,
              dur: lA(0.004, (kA.et - kA.pt) / 1e3),
              path: kA.pathE,
              ux: PA / pq,
              uy: Uq / pq,
              t0: kA.pt,
              t: kA.et,
              mx: (kA.ex + kA.px) / 2,
              my: (kA.ey + kA.py) / 2,
            }),
            this.S.length > 24 && this.S.shift(),
            (this.k = {
              px: kA.ex,
              py: kA.ey,
              pt: kA.et,
              ex: _A,
              ey: SA,
              et: ZA,
              path: OA(_A - kA.ex, SA - kA.ey),
              pathE: OA(_A - kA.ex, SA - kA.ey),
            }),
            !0);
    }
    chain(_A, SA) {
      const ZA = [];
      for (let oA = this.S.length - 1; oA >= 0; oA--) {
        const GA = this.S[oA],
          kA = ZA[ZA.length - 1];
        if (
          GA.len < _A ||
          GA.dur > SA ||
          GA.path / GA.len > wA.straight + (GA.len < 32 ? 4.5 : 1.5) / GA.len ||
          (kA && (GA.ux * kA.ux + GA.uy * kA.uy > -0.78 || kA.t0 - GA.t > 60))
        )
          break;
        ZA.push(GA);
      }
      return ZA;
    }
    read(_A) {
      const SA = wA.hard,
        ZA = wA.soft,
        oA = this.chain(ZA.lenMin, 0.6),
        GA = this.k,
        kA = oA.length && _A - oA[0].t < 420 ? oA : [],
        PA = { kind: null, n: kA.length, x: 0, y: 0, len: 0 };
      if (!kA.length) return PA;
      const Uq = kA.slice(0, 2);
      for (const Bq of Uq)
        ((PA.x += Bq.mx / Uq.length),
          (PA.y += Bq.my / Uq.length),
          (PA.len = lA(PA.len, Bq.len)));
      const pq = (Bq, $q) => Bq.reduce((xq, RA) => xq + $q(RA), 0),
        Pq = (Bq) =>
          QA(...Bq.map(($q) => $q.len)) / lA(...Bq.map(($q) => $q.len));
      if (kA.length >= SA.strokes) {
        const Bq = kA.slice(0, SA.strokes),
          $q = pq(Bq, (RA) => RA.len),
          xq = pq(Bq, (RA) => RA.dur);
        if (
          xq <= SA.within &&
          $q / Bq.length >= SA.len &&
          $q / xq >= SA.speed &&
          Bq.every((RA) => RA.len / RA.dur >= SA.each) &&
          Pq(Bq) >= SA.even
        )
          return ((PA.kind = "hard"), PA);
      }
      const wq = kA.filter(
        (Bq) =>
          _A - Bq.t0 < ZA.within * 1e3 &&
          Bq.len <= ZA.lenMax &&
          Bq.dur >= ZA.durMin,
      );
      if (
        wq.length >= ZA.strokes &&
        wq.length === kA.slice(0, wq.length).length &&
        wq[wq.length - 1] === kA[wq.length - 1]
      ) {
        const Bq = pq(wq, (M) => M.len),
          $q = pq(wq, (M) => M.dur),
          xq = wq.length,
          RA = (M) => pq(M, (_) => _.len) / pq(M, (_) => _.dur),
          rV = wq.slice(0, ZA.strokes),
          lV = OA(
            rV[0].mx - rV[rV.length - 1].mx,
            rV[0].my - rV[rV.length - 1].my,
          ),
          RV = lA(0.03, (GA.et - GA.pt) / 1e3),
          eV = OA(GA.ex - GA.px, GA.ey - GA.py),
          MV =
            RA(wq.slice(0, 2)) > ZA.grow * RA(wq.slice(2)) ||
            (eV > 0.6 * wq[0].len && eV / RV > (ZA.grow * 1.25 * Bq) / $q);
        (_A - wq[xq - 1].t0) / 1e3 >= ZA.min &&
          $q / xq <= ZA.dur &&
          Bq / $q >= ZA.speedMin &&
          Bq / $q < ZA.speed &&
          RA(wq.slice(0, 2)) < ZA.speed &&
          Pq(rV) >= ZA.even &&
          lV < (1.1 * Bq) / xq &&
          !MV &&
          (PA.kind = "soft");
      }
      return PA;
    }
  }
  const tV = {
      "root.yaw": 1,
      "root.roll": 1,
      "root.pitch": 1,
      "head.yaw": 1,
      "tail.phase": 1,
    },
    fq = {
      "eyes.phase": 1,
      "fx.phase": 1,
      "spinner.phase": 1,
      "spinner.alpha": 1,
    },
    Oq = [];
  {
    const lq = aV.rest();
    for (const _A in lq)
      for (const SA in lq[_A])
        fq[_A + "." + SA] || Oq.push([_A, SA, !!tV[_A + "." + SA]]);
  }
  const wV = Oq.length,
    _q = (lq, _A) => {
      for (let SA = 0; SA < wV; SA++) _A[SA] = lq[Oq[SA][0]][Oq[SA][1]];
      return _A;
    },
    iV = (lq, _A) => {
      const SA = QA(1, _A / lq),
        ZA = SA * SA * SA,
        oA = ZA * SA,
        GA = oA * SA;
      return [
        1 - 10 * ZA + 15 * oA - 6 * GA,
        (SA - 6 * ZA + 8 * oA - 3 * GA) * lq,
      ];
    },
    Tq = (lq, _A) => {
      for (const SA of _A) lq[SA] = gq(lq[SA], 0, 1);
    };
  function gV() {
    const lq = VA().clips,
      _A = { C: lq },
      SA = (GA, kA, PA, Uq) => {
        let pq = kA,
          Pq = 1e9;
        for (let wq = 0; wq <= 80; wq++) {
          const Bq = fA(kA, PA, wq / 80),
            $q = lq[GA].pose(Bq);
          let xq = 0;
          for (const RA of ["pelvis", "chest", "head"])
            for (const rV of ["x", "y", "z"])
              xq += ($q[RA][rV] - Uq[RA][rV]) ** 2;
          xq < Pq && ((Pq = xq), (pq = Bq));
        }
        return pq;
      };
    _A.sitAt = SA("lieDown", 0, 0.6, lq.sit.pose(0));
    const ZA = lq.idle.pose(0);
    _A.riseAt = 0.35;
    for (let GA = 0; GA <= 100; GA++)
      if (lq.wake.pose(GA / 100).pelvis.y > 0.8 * ZA.pelvis.y) {
        _A.riseAt = GA / 100;
        break;
      }
    _A.gait = {};
    for (const GA of ["walk", "run"]) {
      const PA = {
        stride: lq[GA].strideLength || (VA().strideLength || {})[GA] || 60,
        mid: {},
        air: [],
        down: {},
      };
      for (const pq of Qq) PA.mid[pq] = [1e9, -1e9];
      const Uq = [];
      for (let pq = 0; pq < 72; pq++) {
        const Pq = lq[GA].pose(pq / 72);
        let wq = 1e9;
        for (const Bq of Qq)
          ((wq = QA(wq, Pq[Bq].y)),
            (PA.mid[Bq][0] = QA(PA.mid[Bq][0], Pq[Bq].z)),
            (PA.mid[Bq][1] = lA(PA.mid[Bq][1], Pq[Bq].z)));
        Uq.push(wq > 0.4);
      }
      for (const pq of Qq) PA.mid[pq] = (PA.mid[pq][0] + PA.mid[pq][1]) / 2;
      for (let pq = 0; pq < 72; pq++) {
        if (!Uq[pq]) {
          PA.air.push(-1);
          continue;
        }
        let Pq = 0,
          wq = 0;
        for (; Pq < 72 && Uq[(pq - Pq - 1 + 72) % 72]; ) Pq++;
        for (; wq < 72 && Uq[(pq + wq + 1) % 72]; ) wq++;
        PA.air.push((Pq + 0.5) / (Pq + wq + 1));
      }
      ((PA.airAt = (pq) => PA.air[Iq(eq(pq) * 72) % 72]), (_A.gait[GA] = PA));
    }
    const oA = lq.pawLeft;
    return (
      (_A.hit = oA.hit || 0.4),
      (_A.reach =
        ((oA.reach && oA.reach.z) || lq.pawLeft.pose(_A.hit).legFL.z) + 1.8),
      (_A.spin =
        ((lq.loading.pose(0.02).spinner.phase -
          lq.loading.pose(0).spinner.phase +
          1) %
          1) /
        0.02 /
        lq.loading.duration),
      (_A.spin0 = lq.loading.pose(0).spinner.phase),
      _A
    );
  }
  function uV(lq) {
    const _A = Object.assign(
        { x: 0, y: 0, scale: 1, reducedMotion: !1, heading: HA },
        lq,
      ),
      SA = gV(),
      ZA = SA.C,
      oA = SA.reach;
    let GA = _A.scale,
      kA = !!_A.reducedMotion,
      PA = 1 / 0,
      Uq = 1 / 0;
    const pq = { state: new Set(), hit: new Set(), meow: new Set() },
      Pq = (i, I) => {
        for (const E of [...pq[i]]) E(I);
      },
      wq = (i) => i / GA,
      Bq = (i) => i / (GA * DV),
      $q = (i) => i * GA,
      xq = (i) => i * GA * DV,
      RA = { x: _A.x, y: _A.y, t: null, hist: [], seen: !1 },
      rV = new Wq();
    let lV = 0,
      RV = null,
      eV = 0,
      MV = 0,
      M = 0,
      _ = { n: 0, kind: null },
      hA = !0,
      d = -1e9,
      DA = -1e9,
      n = -1e9,
      Y = null,
      s = !1,
      t = { x: 0, z: 0 },
      l = { x: 0, z: 0 },
      q = _A.heading,
      V = 0,
      r = 0,
      g = _A.heading;
    ((t.x = wq(RA.x) - oA * z(q)), (t.z = Bq(RA.y) - oA * rA(q)));
    let C = { x: wq(RA.x), z: Bq(RA.y) },
      w = null,
      L = 0,
      P = !1,
      EA = 0,
      Z = null,
      IA = null,
      zA = null,
      rq = 0,
      nA = "idle",
      vA = 0,
      WA = 0,
      jq = 0,
      YA = 0,
      vq = 0,
      hq = 0,
      oq = 0,
      XA = 0,
      Sq = { x: RA.x, y: RA.y },
      FA = 0,
      pA = { name: "idle", t: 0 },
      mq = !1,
      qV = 0,
      uq = 0,
      yV = 0,
      j = null,
      xA = [],
      eA = null,
      yA = "idle",
      tq = null,
      mA = null;
    const bA = { d: 0, dir: 1, rate: 0, until: -1e9, demo: -1e9 },
      Xq = new Float64Array(wV),
      zq = new Float64Array(wV),
      Nq = new Float64Array(wV),
      Zq = new Float64Array(wV),
      Aq = new Float64Array(wV);
    let dq = null,
      Lq = 1 / 60,
      nV = 0,
      SV = 0;
    const EV = { vx: 0, vz: 0, tx: 0, tz: 0, ax: 0, az: 0 },
      mV = { x: 0, v: 0 },
      AV = { yaw: 0, ex: 0, ey: 0, w: 1 },
      oV = {};
    let pV = null;
    const Rq = (i) => i === "spinFall" || i === "purr360",
      BV = (i) => i === "sit" || i === "lieDown" || i === "sleep";
    function kV(i) {
      dq = { dur: i, t: 0, fresh: !0 };
    }
    function VV(i, I, E) {
      if (Rq(pA.name) || pA.name === "lieDown") {
        const S = Xq[xV];
        ((q = iq(q + S)),
          (g = iq(g + S)),
          (zq[xV] -= S),
          (Xq[xV] = 0),
          (V = 0));
      }
      ((pA = { name: i, t: E || 0 }), kV(I));
    }
    const xV = Oq.findIndex((i) => i[0] === "root" && i[1] === "yaw");
    function YV(i, I, E) {
      if (!isFinite(i) || !isFinite(I)) return;
      ((E == null || !isFinite(E)) && (E = lV),
        (i = gq(i, 0, PA)),
        (I = gq(I, 0, Uq)));
      const S = OA(i - RA.x, I - RA.y),
        U = RA.t == null ? 1e9 : E - RA.t;
      U < 0 && (E = RA.t);
      const m = S > wA.jumpPx && (U > 70 || !RA.seen);
      ((RA.x = i),
        (RA.y = I),
        (RA.t = E),
        (RA.seen = !0),
        m && (kq(), rV.reset(), (RA.hist.length = 0)),
        RA.hist.push({ x: i, y: I, t: E }),
        RA.hist.length > 400 && RA.hist.splice(0, 200),
        IA && OA(i - IA.px, I - IA.py) > 18 && (IA = null),
        !(m || IA) && rV.add(i, I, E) && nq(E));
    }
    function nq(i) {
      const I = (_ = rV.read(i));
      (I.n >= 2 && (d = i),
        I.kind &&
          (pA.name === "spinFall" ||
            mA ||
            !hA ||
            i < DA ||
            (I.kind === "soft" && (s || i < n || pA.name === "purr360")) ||
            ((Y = I.kind === "hard" ? "spinFall" : "purr360"), (hA = !1))));
    }
    function kq() {
      const i = OA(wq(RA.x) - t.x, Bq(RA.y) - t.z) - oA;
      w = { v: 0, max: gq(i / wA.dash, 500, 9e3) };
    }
    function Hq(i, I, E) {
      const S = qq(I) >= qq(i) ? +I : +i;
      !S ||
        !isFinite(S) ||
        ((bA.d += gq(S, -600, 600)),
        (bA.dir = Gq(S)),
        (bA.until = lA(
          bA.until,
          (E != null && isFinite(E) ? QA(E, lV + 100) : lV) +
            wA.roll.quiet * 1e3,
        )));
    }
    function o() {
      (rV.reset(), (_ = { n: 0, kind: null }), (RA.seen = !1));
    }
    function Q(i, I, E, S) {
      if (
        (LA[i] || (i = "left"),
        isFinite(I) && isFinite(E) && I != null && E != null && YV(I, E, S),
        (IA = null),
        (zA = null),
        (XA = 0),
        (Sq.x = RA.x),
        (Sq.y = RA.y),
        (FA = 0),
        !(pA.name === "spinFall" || (mA && mA.on)))
      ) {
        if (eA) {
          (eA.push(i), eA.length > 3 && eA.shift());
          return;
        }
        if (w) {
          (y(!0), (eA = [i]));
          return;
        }
        F(i);
      }
    }
    function y(i) {
      const I = pA.name,
        E = (S) => {
          (VV("idle", S), (nA = "idle"), (WA = 0));
        };
      I === "sit" ||
      I === "loading" ||
      I === "roll" ||
      (I === "lieDown" && pA.t < SA.sitAt + 0.12)
        ? E(0.17)
        : I === "purr360"
          ? E(0.14)
          : I === "lieDown" || I === "sleep"
            ? (VV("wake", I === "sleep" ? 0.05 : 0.12),
              (pA.full = !i),
              i && !kA && (hq = 1))
            : I === "wake" &&
              i &&
              pA.full &&
              (pA.t > SA.riseAt ? E(0.16) : (pA.full = !1));
    }
    function F(i) {
      if (
        (pA.name === "purr360" && VV("idle", 0.12),
        (BV(pA.name) ||
          pA.name === "wake" ||
          pA.name === "loading" ||
          pA.name === "roll") &&
          (VV("idle", 0.13), (WA = 0), (nA = "idle")),
        !j)
      ) {
        ((j = { side: i, t: 0, hit: !1 }), (xA = []));
        return;
      }
      xA.length < 3 ? xA.push(i) : (xA[2] = i);
    }
    function J(i) {
      if (pA.name === "spinFall") return;
      if (
        ((i = i == null || !isFinite(i) ? 1 : gq(+i, 0, 1)),
        (XA = 0),
        (FA = 0),
        (Sq.x = RA.x),
        (Sq.y = RA.y),
        Pq("meow", { loud: i }),
        (pA.name === "lieDown" || pA.name === "sleep" || pA.name === "wake") &&
          (VV("idle", 0.16), (WA = 0), (nA = "idle")),
        !tq)
      ) {
        tq = { t: 0, clock: 0, loud: i, to: i };
        return;
      }
      const I = B().MEOW,
        E = B().meowAt;
      if (((tq.to = i), tq.t > I.down)) {
        const S = E(tq.t);
        let U = 0.05,
          m = I.up;
        for (let D = 0; D < 12; D++) {
          const u = (U + m) / 2;
          E(u) < S ? (U = u) : (m = u);
        }
        tq.t = U;
      } else tq.t > I.up && (tq.t = I.up);
    }
    function G(i) {
      if (pA.name === "spinFall") return !1;
      ((i = i || {}),
        (IA = null),
        (Z = null),
        (zA = null),
        (eA = null),
        (j = null),
        (xA = []),
        (FA = 0),
        pA.name !== "idle" && (VV("idle", 0.16), (WA = 0), (nA = "idle")));
      const I = mA;
      return (
        (mA = {
          on: !0,
          g: I ? I.g : 0,
          h: i.height || 0,
          dy: i.dy || 0,
          off: I ? I.off : 0,
          t: I ? I.t : 0,
          until: i.until || 1 / 0,
          x: 0,
          z: 0,
          c: 0,
          s: 0,
        }),
        !0
      );
    }
    function X() {
      mA && (mA.on = !1);
    }
    function A(i) {
      if ((mA && mA.until < 1 / 0 && X(), !ZA[i])) return;
      ((IA = null), (w = null), (Z = null), (zA = null));
      const I = () => {
          ((XA = 0), (Sq.x = RA.x), (Sq.y = RA.y), (FA = 24));
        },
        E = Object.keys(LA).find((S) => LA[S] === i);
      if (E) {
        pA.name !== "spinFall" && (F(E), (XA = 0));
        return;
      }
      if (((j = null), (xA = []), (eA = null), Rq(i))) {
        ((Y = i), (hA = !1), I());
        return;
      }
      if (i === "meow") {
        J(1);
        return;
      }
      if (i === "stretch") {
        (I(), G({ until: lV + 2400 }));
        return;
      }
      if (i === "roll") {
        ((bA.dir = 1),
          (bA.rate = 1800),
          (bA.demo = lV + wA.roll.demo * 1e3),
          (bA.until = bA.demo),
          I());
        return;
      }
      if (i === "loading") {
        ((qV = lV + 4e3), I());
        return;
      }
      if (i === "walk" || i === "run") {
        const S = i === "run" && !kA,
          U = S ? 135 : 46,
          m = S ? 340 : 105,
          D = isFinite(PA) ? wq(PA / 2) - t.x : 1,
          u = isFinite(Uq) ? Bq(Uq / 2) - t.z : 0,
          k = D * rA(q) - u * z(q) >= 0 ? 1 : -1;
        if ((y(!0), pA.name === "spinFall")) return;
        ((IA = {
          t: 0,
          dur: (yq * U) / m,
          r: U,
          s: k,
          yaw: q,
          x: wq(RA.x),
          z: Bq(RA.y),
          px: RA.x,
          py: RA.y,
        }),
          I());
        return;
      }
      if ((I(), BV(i))) {
        if (qq(iq(c() - q)) > 0.05 || pA.name === "spinFall") {
          (pA.name !== "idle" && (VV("idle", 0.16), (WA = 0)),
            (nA = "idle"),
            (zA = i));
          return;
        }
        e(i);
      } else
        i === "idle"
          ? (VV("idle", 0.16), (WA = 0), (nA = "idle"))
          : (VV(i, 0.32), (pA.full = !0));
    }
    function e(i) {
      ((zA = null),
        (XA = i === "sleep" ? wA.sleepAfter : wA.sitAfter),
        VV(i, i === "lieDown" ? 0.16 : 0.32));
    }
    function a() {
      const i = RA.hist;
      if (i.length < 2) return { x: 0, y: 0 };
      const I = lA(lV, i[i.length - 1].t),
        E = I - 50;
      let S = i.length - 1;
      for (; S > 0 && i[S].t > E; ) S--;
      let U = i[S];
      if (U.t < E && S + 1 < i.length) {
        const D = i[S + 1],
          u = gq((E - U.t) / lA(1, D.t - U.t), 0, 1);
        U = D.t - U.t > 120 ? D : { x: fA(U.x, D.x, u), y: fA(U.y, D.y, u) };
      }
      const m = i[i.length - 1];
      return { x: (m.x - U.x) / 0.05, y: (m.y - U.y) / 0.05 };
    }
    function c() {
      const i = iq(q),
        I = -1.35,
        E = -0.5,
        S = (D) => {
          const u = $q(wq(RA.x) - oA * z(D)),
            k = xq(Bq(RA.y) - oA * rA(D));
          return (
            0.06 * lA(0, 20 - u / GA, u / GA - (PA / GA - 20)) +
            (k > 60 * GA && k < Uq ? 0 : 50)
          );
        };
      if (i > I && i < E && !S(i)) return i;
      let U = null,
        m = 1e9;
      for (let D = -20; D <= 20; D++) {
        const u = (D * JA) / 20,
          k = qq(iq(u - i)) + 3 * qq(iq(u - gq(u, I + 0.25, E - 0.25))) + S(u);
        k < m && ((m = k), (U = u));
      }
      return U;
    }
    function h(i, I, E) {
      let S = I.x - t.x,
        U = I.z - t.z,
        m = OA(S, U) || 1e-6;
      const D = OA(E.x, E.z * Fq);
      (!P && L > 7 && D > 110 && !eV && !Z && (P = !0),
        P &&
          (D < 70 || eV || S * E.x + U * E.z > 0.3 * oA * OA(E.x, E.z)) &&
          (P = !1));
      const u = fA(wA.lead[0], wA.lead[1], Eq(150, 420, D)) * (1 - eV);
      let k = E.x * u,
        f = E.z * u;
      const v = OA(k, f),
        BA = 1.6 * oA;
      v > BA && ((k *= BA / v), (f *= BA / v));
      const uA = S + k,
        AA = U + f;
      Z
        ? (g = iq(g + gq(iq(Z.to - g), -Z.w * i, Z.w * i)))
        : P
          ? (g = jA(E.x, E.z))
          : eV < 0.3 &&
            OA(uA, AA) > fA(0.45, 0.2, Eq(150, 420, D)) * oA &&
            (g = jA(uA, AA));
      let N = iq(g - q);
      (qq(N) > 2.6 && !r && (r = z(q) > 0 ? -1 : 1),
        qq(N) > 2.4 && r && Gq(N) !== r
          ? (N += yq * r)
          : (r = qq(N) > 0.6 ? Gq(N) : 0));
      const O = wA.turn,
        H = O * O * N - 2 * O * V;
      ((V = gq(V + H * i, -wA.turnMax, wA.turnMax)), (q = iq(q + V * i)));
      const aA = t.x,
        MA = t.z;
      if (Z) {
        const x = I.x - oA * z(q) - t.x,
          gA = I.z - oA * rA(q) - t.z,
          TA = QA(1, (700 * i) / (OA(x, gA) || 1));
        ((t.x += x * TA), (t.z += gA * TA));
      } else if (m > oA) {
        let x = m - oA,
          gA;
        (w
          ? ((w.max = lA(w.max, x / 0.35)),
            (w.v = QA(w.v + (w.max / 0.07) * i, w.max, x / 0.055 + 40)),
            (gA = lA(0, x - w.v * i)),
            gA < 5 && (w = null))
          : (gA = QA(x * $A(-i / wA.tow), wA.towMax)),
          (t.x += (S / m) * (x - gA)),
          (t.z += (U / m) * (x - gA)));
      } else w = null;
      if (!Z && !w) {
        ((S = I.x - t.x), (U = I.z - t.z), (m = OA(S, U) || 1e-6));
        const x = z(q),
          gA = rA(q),
          TA = m < 0.45 * oA ? 1 : Eq(-0.1, 0.7, (S * x + U * gA) / m),
          NA = S - oA * x,
          Cq = U - oA * gA,
          K = OA(NA, Cq),
          sA =
            wA.back *
            (K / (OA(NA, Cq * Fq) || 1)) *
            TA *
            (1 - 0.92 * Eq(260, 700, D)) *
            (m < oA + 0.5 ? 1 : 0.4) *
            (P ? 0.15 : 1),
          dA = Eq(4, 13, L) * (1 - Eq(95, 125, D)),
          $ = E.x * x + E.z * gA,
          KA =
            (1 - 0.85 * dA * Eq(4, 25, -$)) *
            QA(K * (1 - $A(-i / wA.backLag)), sA * i);
        if (
          (K > 1e-6 && ((t.x += (NA / K) * KA), (t.z += (Cq / K) * KA)), $ < -4)
        ) {
          L = QA(60, L - $ * i * OA(x, gA * Fq));
          const Dq = E.x * gA - E.z * x;
          (qq(Dq) > 0.3 * D ? L < 10 : !EA) &&
            (EA = qq(Dq) > 0.3 * D ? (Dq > 0 ? -1 : 1) : x > 0 ? 1 : -1);
          const bq = QA(5.5 * dA * -$, 430) * i;
          ((t.x += gA * bq * EA), (t.z -= x * bq * EA));
        } else ((L = lA(0, L - 40 * i - lA(0, $) * i)), L || (EA = 0));
      }
      ((l.x = (t.x - aA) / i), (l.z = (t.z - MA) / i));
    }
    function p(i) {
      let I = 0,
        E = 1e9;
      const S = rA(q),
        U = z(q);
      for (let m = 0; m < 24; m++) {
        const D = ZA[i].pose(m / 24);
        let u = 0;
        for (const k of Qq) {
          const f = oV[k];
          if (!f) return 0;
          const v = f.x - t.x,
            BA = f.z - t.z,
            uA = v * U + BA * S;
          u += (uA - D[k].z) ** 2 + 2 * (f.y - D[k].y) ** 2;
        }
        u < E && ((E = u), (I = m / 24));
      }
      return I;
    }
    function T(i, I) {
      if (
        ((i = gq(+i || 0, 0, 0.05)),
        (lV = I != null && isFinite(I) ? I : lV + i * 1e3),
        i < 1e-4)
      ) {
        if (pV) return pV;
        i = 1e-4;
      }
      const E = a(),
        S = OA(E.x, E.y),
        U = OA(RA.x - Sq.x, RA.y - Sq.y);
      XA += i;
      const m = lA(
          FA,
          pA.name === "sleep" || pA.name === "lieDown"
            ? wA.wakePx
            : BV(pA.name)
              ? 3.5
              : 2.5,
        ),
        D = U > m;
      if (
        (_.n && lV - d > wA.quiet * 1e3 && (_ = { n: 0, kind: null }),
        lV - d > wA.quiet * 1e3 &&
          lV > DA &&
          !Rq(pA.name) &&
          ((hA = !0), (s = !1)),
        mA && ((XA = 0), lV > mA.until && X()),
        Y)
      ) {
        const CA = Y;
        ((Y = null),
          (CA === "purr360" && pA.name === "spinFall") ||
            ((j = null),
            (xA = []),
            (eA = null),
            (Z = null),
            (IA = null),
            (w = null),
            VV(CA, 0.1),
            (pA.hx = eV > 0 ? MV : C.x),
            (pA.hz = eV > 0 ? M : C.z),
            (pA.len = wq(_.len || 40)),
            CA === "purr360" && ((hA = !0), (pA.far = 0)),
            (s = !0)));
      }
      (i > 0 &&
        (bA.rate +=
          ((lV < bA.demo ? 1800 : qq(bA.d) / i) - bA.rate) *
          (1 - $A(-i / 0.14))),
        (bA.d = 0));
      const u = lV < bA.until;
      if (
        u &&
        pA.name !== "roll" &&
        pA.name !== "spinFall" &&
        !j &&
        !eA &&
        !mA
      ) {
        ((IA = null),
          (Z = null),
          (zA = null),
          VV("roll", 0.15),
          (pA.v = 0),
          (pA.sum = 0));
        const CA = ((65 * JA) / 180) * (z(q) > 0 ? 1 : -1);
        !w && rq < wA.walkOn && (Z = { to: CA, w: 260 / oA });
      }
      const k = pA,
        f = ZA[k.name],
        v = kA && Rq(k.name) ? 1.5 : f.duration;
      if (k.name === "spinFall")
        ((k.t += i / v),
          (XA = 0),
          (Sq.x = RA.x),
          (Sq.y = RA.y),
          k.t >= 1 &&
            (VV("idle", 0.12),
            (nA = "idle"),
            (WA = 0),
            (DA = lV + wA.cooldown * 1e3),
            (hA = !1),
            OA(wq(RA.x) - t.x, Bq(RA.y) - t.z) > oA + 30 && kq()));
      else if (k.name === "purr360") {
        ((k.t += i / v),
          (XA = 0),
          (Sq.x = RA.x),
          (Sq.y = RA.y),
          (k.far =
            OA(wq(RA.x) - k.hx, Bq(RA.y) - k.hz) > lA(80, k.len * 1.2)
              ? k.far + i
              : 0));
        const CA = k.far > 0.14;
        (k.t >= 1 || CA) &&
          (VV("idle", CA ? 0.14 : 0.1),
          (nA = "idle"),
          (WA = 0),
          (n = lV + wA.cooldown * 1e3));
      } else if (k.name === "wake") {
        const CA = !k.full;
        ((k.t += i / (CA ? wA.fastWake / SA.riseAt : f.duration)),
          k.full &&
            (U > lA(wA.runWakePx, FA) || (S > 260 && U > FA + 8)) &&
            y(!0),
          (CA ? k.t >= SA.riseAt : k.t >= 1) &&
            (VV("idle", CA ? 0.18 : 0.05),
            (nA = "idle"),
            (WA = 0),
            (XA = 0),
            (Sq.x = RA.x),
            (Sq.y = RA.y),
            (FA = 0)));
      } else if (BV(k.name))
        ((k.t += i / f.duration),
          D || (mq && !j)
            ? y(U > wA.runWakePx || S > 260 || mq)
            : k.name === "lieDown" && k.t >= 1
              ? VV("sleep", 0.05)
              : k.name === "sit" &&
                XA > wA.sleepAfter &&
                VV("lieDown", 0.12, SA.sitAt));
      else if (k.name === "loading") k.t += i / f.duration;
      else if (k.name === "roll") {
        const CA = wA.roll;
        XA = 0;
        const sq = u
          ? bA.dir * fA(CA.rate[0], CA.rate[1], Eq(CA.px[0], CA.px[1], bA.rate))
          : (Gq(k.v) || 1) * lA(qq(k.v), CA.finish);
        k.v += (sq - k.v) * (1 - $A(-i / 0.07));
        const Vq = k.t - CA.up;
        ((k.t += k.v * i), (k.sum += qq(k.v) * i));
        const Mq = k.t - CA.up,
          Jq = Iq(Vq) !== Iq(Mq) || kA;
        !u &&
          Jq &&
          (k.sum > 0.6 || kA) &&
          ((k.t = kA ? k.t : CA.up),
          VV("idle", 0.26),
          (nA = "idle"),
          (WA = 0),
          (Sq.x = RA.x),
          (Sq.y = RA.y),
          (FA = 0));
      }
      const BA = XA;
      (D &&
        pA.name !== "wake" &&
        ((XA = 0),
        (Sq.x = RA.x),
        (Sq.y = RA.y),
        (FA = 0),
        Z && U > 0 && (Z = null)),
        (j || w || IA) && (XA = QA(XA, 0.05)));
      const uA = mq || lV < qV,
        AA = !mA && _.n >= 2 && !Rq(pA.name) && !IA;
      mA && (mA.off += ((mA.on ? mA.dy : 0) - mA.off) * (1 - $A(-i / 0.06)));
      const N = wq(RA.x),
        O = Bq(RA.y + (mA ? mA.off : 0));
      let H = { x: E.x / GA, z: E.y / (GA * DV) },
        aA = { x: N, z: O };
      if (AA) {
        const CA = wq(_.x),
          sq = Bq(_.y);
        (eV < 0.02 && ((MV = CA), (M = sq)),
          (MV += (CA - MV) * (1 - $A(-i / 0.1))),
          (M += (sq - M) * (1 - $A(-i / 0.1))),
          OA(N - MV, O - M) > wq(_.len) * 1.25 + 40 &&
            (_ = { n: 0, kind: null }));
      }
      if (
        ((eV += ((AA ? 1 : 0) - eV) * (1 - $A(-i / 0.05))),
        eV < 0.003 && (eV = 0),
        eV &&
          ((aA.x = fA(aA.x, MV, eV)),
          (aA.z = fA(aA.z, M, eV)),
          (H.x *= 1 - eV),
          (H.z *= 1 - eV)),
        pA.name === "purr360" &&
          ((aA.x = pA.hx), (aA.z = pA.hz), (H.x = H.z = 0)),
        IA)
      ) {
        IA.t += i;
        const CA = QA(1, IA.t / IA.dur),
          sq = (CA - (z(yq * CA) / yq) * 0.35) * yq,
          Vq = IA,
          Mq = Vq.x + Vq.s * Vq.r * rA(Vq.yaw),
          Jq = Vq.z - Vq.s * Vq.r * z(Vq.yaw),
          sV = Vq.yaw - (Vq.s * JA) / 2,
          CV = sV + Vq.s * sq,
          cV = { x: Mq + Vq.r * z(CV), z: Jq + Vq.r * rA(CV) };
        ((H = { x: (cV.x - C.x) / i, z: (cV.z - C.z) / i }),
          (aA = cV),
          CA >= 1 && (IA = null));
      }
      if (
        (zA && (D || pA.name !== "idle") && (zA = null),
        zA && !Z && OA(N - t.x - oA * z(q), O - t.z - oA * rA(q)) < 6)
      ) {
        const CA = c();
        qq(iq(CA - q)) > 0.05 ? (Z = { to: CA, w: 150 / oA }) : e(zA);
      }
      const MA =
        pA.name === "idle" && !mA && !j && !w && !eV && nA === "idle" && !zA;
      if (MA && !Z && !Rq(pA.name) && XA > (uA ? 0.2 : wA.faceAfter)) {
        const CA = c();
        qq(iq(CA - q)) > 0.25 && (Z = { to: CA, w: 95 / oA });
      }
      if (
        (MA &&
          !Z &&
          tq &&
          tq.t < 0.5 &&
          rA(q) < 0.45 &&
          (Z = { to: c(), w: 330 / oA }),
        Z && (qq(iq(Z.to - q)) < 0.03 || j) && (Z = null),
        pA.name === "spinFall" &&
          pA.t > 0.05 &&
          pA.t < 0.4 &&
          ((q = iq(
            q + iq(HA - q) * QA(1, i / (0.4 - pA.t) / ZA.spinFall.duration),
          )),
          (g = q)),
        pA.name !== "spinFall" &&
          !BV(pA.name) &&
          !(pA.name === "wake" && pA.full))
      ) {
        const CA = lA(1, Math.ceil(i / 0.006)),
          sq = i / CA;
        let Vq = 0,
          Mq = 0;
        for (let Jq = 1; Jq <= CA; Jq++)
          (h(sq, { x: fA(C.x, aA.x, Jq / CA), z: fA(C.z, aA.z, Jq / CA) }, H),
            (Vq += l.x / CA),
            (Mq += l.z / CA));
        ((l.x = Vq), (l.z = Mq));
      } else ((l.x = l.z = 0), (V *= $A(-i / 0.05)));
      C = aA;
      const x = rA(q),
        gA = z(q),
        TA = OA(gA, x * 0.72),
        NA = l.x * gA + l.z * x,
        Cq = OA(l.x, l.z);
      if (
        ((rq +=
          (OA(NA, 0.45 * (l.x * x - l.z * gA)) - rq) * (1 - $A(-i / 0.045))),
        eA)
      ) {
        const CA = OA(N - t.x, O - t.z) - oA,
          sq = w ? CA / lA(w.v, 1) : 0;
        if (!w || sq < 0.07) {
          const Vq = eA;
          eA = null;
          for (const Mq of Vq) F(Mq);
        }
      }
      const K = rq * TA;
      if (pA.name === "idle") {
        const CA = nA;
        (mA && nA === "run" && (nA = "walk"),
          (jq = K < wA.walkOff ? jq + i : 0),
          kA
            ? (nA = K > wA.walkOn ? "walk" : jq > 0.05 ? "idle" : nA)
            : nA === "run"
              ? K < wA.runOff && (nA = K < wA.walkOn ? "idle" : "walk")
              : K > wA.runOn && !mA && (YA += i) > 0.07 * (1 - Eq(190, 290, K))
                ? (nA = "run")
                : nA === "walk"
                  ? jq > 0.05 && (nA = "idle")
                  : K > wA.walkOn && !Z && (nA = "walk"),
          K <= wA.runOn && (YA = 0),
          nA !== CA &&
            (nA === "idle"
              ? ((WA = 0), kV(0.17))
              : ((vA = p(nA)), kV(CA === "idle" ? 0.13 : 0.11))),
          nA === "idle" && (WA += i / ZA.idle.duration));
      }
      let sA = 1;
      vq = 0;
      let dA = 0;
      if (pA.name === "idle" && nA !== "idle") {
        const CA = SA.gait[nA],
          sq = nA === "walk" ? wA.walkRate : wA.runRate,
          Vq = fA(wA.stretch[0], wA.stretch[1], x ** 4);
        sA = gq(rq / (CA.stride * wA.ease[nA]), 1, Vq);
        let Mq = (qq(NA) > 0.4 * Cq ? NA : 0) / (CA.stride * sA);
        const Jq = sq * 1.02;
        if (
          ((vq = nA === "run" || kA ? Eq(1, 1.25, qq(Mq) / Jq) : 0),
          nA === "run" && vq > 0)
        ) {
          const sV = gq(qq(Mq) / Jq, 1, 4),
            CV = CA.airAt(vA);
          ((Mq =
            Gq(Mq) *
            (CV >= 0
              ? fA(Jq, 2.7, Eq(1, 2, sV))
              : Jq * fA(1, 1.45, Eq(1, 2, sV)))),
            (dA = CV >= 0 ? z(JA * CV) * 9 * Eq(1, 2.4, sV) : 0));
        } else Mq = gq(Mq, -Jq, Jq);
        (nA === "run" && qq(Mq) < 1.6 && (Mq = Mq < -0.3 ? Mq : 1.6),
          (vA = eq(vA + Mq * i)));
      }
      if (
        ((oq += (dA - oq) * (1 - $A(-i / 0.03))),
        pA.name === "idle" &&
          !j &&
          !eA &&
          !w &&
          !IA &&
          !Z &&
          !eV &&
          nA === "idle" &&
          !zA &&
          (MA || kA) &&
          (uA
            ? XA > 0.22 && VV("loading", 0.3)
            : XA > wA.sitAfter && VV("sit", 0.34)),
        pA.name === "loading")
      ) {
        if (D) (VV("idle", 0.16), (nA = "idle"), (WA = 0));
        else if (!uA) {
          const CA = pA.t;
          (VV("sit", 0.2, CA % 1), (XA = lA(XA, wA.sitAfter)));
        }
      }
      let $;
      const KA = pA.name;
      if (KA === "idle") {
        if (nA === "idle") $ = ZA.idle.pose(kA ? 0 : eq(WA));
        else if (kA && vq > 0) $ = ZA.idle.pose(0);
        else if ((($ = ZA[nA].pose(vA)), sA > 1))
          for (const CA of Qq)
            $[CA].z =
              SA.gait[nA].mid[CA] + ($[CA].z - SA.gait[nA].mid[CA]) * sA;
      } else
        kA && KA === "roll"
          ? ($ = ZA.roll.pose(0.86))
          : kA && Rq(KA)
            ? (($ = ZA[KA].pose(KA === "spinFall" ? 0.74 : 0.5)),
              KA === "purr360" && ($.root.yaw = 0))
            : ($ = ZA[KA].pose(ZA[KA].loop ? eq(pA.t) : QA(1, pA.t), q));
      if ((j && R($, i), mA)) {
        const CA = !w && OA(N - t.x, O - t.z) < oA + 34;
        if (
          ((mA.t += i),
          (mA.g +=
            ((mA.on && CA && KA === "idle" ? 1 : 0) - mA.g) *
            (1 - $A(-i / 0.075))),
          KA === "spinFall" || (!mA.on && mA.g < 0.01))
        )
          mA = null;
        else {
          const sq = B().stretchAt(
              kA ? 0 : eq(mA.t / ZA.stretch.duration),
              mA.h,
            ),
            Vq = mA.g;
          for (const [Mq, Jq] of [
            ["pelvis", 0.85],
            ["chest", 0.9],
            ["head", 0.9],
            ["earL", 1],
            ["earR", 1],
            ["tail", 0.9],
          ])
            for (const sV in $[Mq])
              $[Mq][sV] = fA($[Mq][sV], sq[Mq][sV], Vq * Jq);
          for (const Mq of ["legBL", "legBR"]) $[Mq].z += -5 * Vq;
          for (const Mq of ["legFL", "legFR"])
            for (const Jq in $[Mq]) $[Mq][Jq] = fA($[Mq][Jq], sq[Mq][Jq], Vq);
        }
      }
      tq &&
        ((tq.t += i / ZA.meow.duration),
        (tq.clock += i),
        (tq.loud += (tq.to - tq.loud) * (1 - $A(-i / 0.05))),
        (XA = QA(XA, 0.1)),
        tq.t >= 1 || KA === "spinFall"
          ? (tq = null)
          : B().scream($, B().meowAt(tq.t), tq.loud, kA ? 0 : tq.clock));
      const Dq = j ? tA[j.side] : mA && mA.g > 0.02 ? tA.both : [];
      if ((_q($, Nq), dq)) {
        if (dq.fresh) {
          dq.fresh = !1;
          for (let Vq = 0; Vq < wV; Vq++) {
            let Mq = Xq[Vq] - Nq[Vq],
              Jq = Xq[Vq] - zq[Vq];
            (Oq[Vq][2] && ((Mq = iq(Mq)), (Jq = iq(Jq))), (Jq /= Lq));
            const sV = (3 * qq(Mq)) / dq.dur;
            ((Zq[Vq] = Mq),
              (Aq[Vq] =
                Jq * Mq > 0
                  ? Gq(Jq) * QA(qq(Jq), sV * 0.5)
                  : Gq(Jq) * QA(qq(Jq), sV)));
          }
        }
        dq.t += i;
        const CA = iV(dq.dur, dq.t),
          sq = iV(dq.dur * 1.6, dq.t);
        for (let Vq = 0; Vq < wV; Vq++) {
          const Mq = Oq[Vq][0] === "tail" ? sq : CA;
          Nq[Vq] += Zq[Vq] * Mq[0] + Aq[Vq] * Mq[1];
        }
        for (let Vq = 0; Vq < wV; Vq++) $[Oq[Vq][0]][Oq[Vq][1]] = Nq[Vq];
        (Tq($.fx, [
          "zzz",
          "hearts",
          "stars",
          "impactL",
          "impactR",
          "purr",
          "meow",
          "loud",
        ]),
          Tq($.eyes, ["open", "happy", "dizzy"]));
        for (const Vq of Qq)
          (($[Vq].curl = gq($[Vq].curl, 0, 1)),
            $.root.roll || ($[Vq].y = lA($[Vq].y, 0)));
        dq.t >= dq.dur * 1.6 && (dq = null);
      }
      (zq.set(Xq),
        Xq.set(Nq),
        (Lq = i),
        (nV = { sleep: 1, spinFall: 1, purr360: 1 }[KA]
          ? $.fx.phase
          : eq(nV + i * 0.35)),
        ($.fx.phase = nV),
        KA === "spinFall" ? (SV = $.eyes.phase) : ($.eyes.phase = SV),
        (yV += ((uA ? 1 : 0) - yV) * (1 - $A(-i / 0.06))),
        yV < 0.004 ? ((yV = 0), (uq = 0)) : (uq += i * SA.spin),
        ($.spinner.alpha = QA(1, yV * 1.02)),
        ($.spinner.phase = eq(SA.spin0 + uq)),
        iA($, i, H, N, O, S),
        (hq = lA(0, hq - i / 0.3)));
      const QV = kA ? 0 : 4.5 * Eq(9, 15, qq(V)) * (KA === "idle" ? 1 : 0),
        hV = kA ? 0 : oq + 11 * z(JA * hq) + QV;
      (hV > 0 &&
        (($.root.y += hV),
        ($.shadow.scale *= 1 - 0.012 * hV),
        ($.shadow.alpha *= 1 - 0.015 * hV)),
        W($, i, KA, Dq, hV),
        ($.root.yaw += q));
      const Yq =
        KA === "spinFall"
          ? KA
          : j
            ? LA[j.side]
            : mA && mA.on
              ? "stretch"
              : tq
                ? "meow"
                : KA === "purr360" || KA === "roll"
                  ? KA
                  : uA
                    ? "loading"
                    : KA === "idle"
                      ? Z
                        ? "walk"
                        : nA
                      : KA;
      if (
        ((pV = {
          pose: $,
          x: $q(t.x),
          y: xq(t.z),
          scale: GA,
          state: Yq,
          hotspot: { x: RA.x, y: RA.y },
          grip:
            mA && mA.g > 0.02
              ? { x: $q(mA.x), y: xq(mA.z), g: mA.g, on: mA.on }
              : null,
          away: OA($q(t.x + oA * z(q)) - RA.x, xq(t.z + oA * rA(q)) - RA.y),
        }),
        Yq !== yA)
      ) {
        const CA = yA;
        ((yA = Yq), Pq("state", { state: Yq, prev: CA }));
      }
      return (
        j &&
          j.now &&
          ((j.now = !1), Pq("hit", { side: j.side, x: RA.x, y: RA.y })),
        pV
      );
    }
    function R(i, I) {
      const E = () => LA[j.side],
        S = xA.length ? 1.7 : 1;
      if (
        ((j.t += (I / ZA[E()].duration) * (j.t < SA.hit ? S : S * 1.25)),
        j.t >= SA.hit &&
          !j.hit &&
          ((j.hit = !0), (j.now = !0), (j.hx = C.x), (j.hz = C.z)),
        xA.length &&
          j.hit &&
          !j.now &&
          j.t > SA.hit + 0.08 &&
          ((j = { side: xA.shift(), t: 0.1, hit: !1, chained: !0 }), kV(0.07)),
        j.t >= 1)
      ) {
        ((j = null), (XA = 0));
        return;
      }
      const U = ZA[E()],
        m = U.pose(j.t, q),
        D = U.pose(0, q),
        u = tA[j.side],
        k = nA === "idle" ? 0 : 1;
      j.mv = j.mv == null ? k : j.mv + (k - j.mv) * (1 - $A(-I / 0.05));
      const f = (j.chained ? 1 : Eq(0, 0.1, j.t)) * (1 - Eq(0.76, 1, j.t)),
        v = j.mv;
      for (const BA in m) {
        if (BA === "spinner" || BA === "shadow") continue;
        if (u.includes(BA)) {
          for (const AA in m[BA]) i[BA][AA] = fA(i[BA][AA], m[BA][AA], f);
          continue;
        }
        const uA =
          BA === "fx"
            ? 1
            : Qq.includes(BA)
              ? 1 - v
              : BA === "pelvis"
                ? 1 - 0.55 * v
                : BA === "root"
                  ? 1 - 0.6 * v
                  : BA === "chest"
                    ? 1 - 0.3 * v
                    : 1 - 0.15 * v;
        for (const AA in m[BA])
          (BA === "fx" && AA === "phase") ||
            (i[BA][AA] += (m[BA][AA] - D[BA][AA]) * uA);
      }
    }
    function iA(i, I, E, S, U, m) {
      const D = pA.name,
        u = D === "idle" && !kA,
        k = EV;
      AV.w +=
        ((u ? 1 : D === "sit" || D === "loading" ? 0.25 : 0) - AV.w) *
        (1 - $A(-I / 0.09));
      const f = I / 4;
      for (let sA = 0; sA < 4; sA++)
        ((k.vx += (l.x - k.vx) * (1 - $A(-f / 0.03))),
          (k.vz += (l.z - k.vz) * (1 - $A(-f / 0.03))),
          (k.ax += ((k.vx - k.tx) * 300 - k.ax * 17) * f),
          (k.az += ((k.vz - k.tz) * 300 - k.az * 17) * f),
          (k.tx += k.ax * f),
          (k.tz += k.az * f),
          (mV.v += ((gq(V, -9, 9) * 0.075 - mV.x) * 210 - mV.v * 13) * f),
          (mV.x += mV.v * f));
      if (kA) return;
      const v = rA(q),
        BA = z(q),
        uA = k.tx - k.vx,
        AA = k.tz - k.vz,
        N = AV.w,
        O = cq((uA * BA + AA * v) * 0.02, 6) * N,
        H = cq((uA * v - AA * BA) * 0.016, 4) * N;
      ((i.pelvis.z += O * 0.4),
        (i.chest.z += O * 0.8),
        (i.head.z += O * 1.35),
        (i.head.y -= qq(O) * 0.3),
        (i.chest.y -= qq(O) * 0.15),
        (i.head.pitch += O * 0.022),
        (i.pelvis.x += H * 0.3),
        (i.chest.x += H * 0.6),
        (i.head.x += H * 1.1),
        (i.head.roll -= H * 0.02),
        (i.earL.pitch += lA(0, -O) * 0.02),
        (i.earR.pitch += lA(0, -O) * 0.02));
      const aA = cq(mV.x, 0.75) * N;
      ((i.tail.side -= aA * 0.6),
        (i.tail.curlSide -= aA * 1.5),
        (i.tail.curlUp += cq(O * 0.05, 0.3)));
      const MA = S + E.x * wA.look - t.x,
        x = U + E.z * wA.look - t.z,
        gA = OA(MA, x);
      let TA = 0,
        NA = 0,
        Cq = 0;
      if (u && gA > 0.5 * oA) {
        const sA = iq(jA(MA, x) - q);
        ((TA = gq(sA, -0.85, 0.85) * (qq(sA) > 2.6 ? 0.3 : 1)),
          (NA = gq(sA * 1.4, -1, 1)),
          (Cq = -gq((oA - gA) / oA, 0, 0.6) + 0.35 * (j ? 1 : 0) * -1));
      }
      const K = 1 - $A(-I / 0.055);
      ((AV.yaw += (TA * 0.8 - AV.yaw) * K),
        (AV.ex += (NA - AV.ex) * K),
        (AV.ey += (Cq - AV.ey) * K),
        (i.head.yaw += AV.yaw * N),
        (i.head.roll -= AV.yaw * 0.12 * N),
        (i.eyes.lookX = gq(i.eyes.lookX + AV.ex * N, -1, 1)),
        (i.eyes.lookY = gq(i.eyes.lookY + AV.ey * N, -1, 1)));
    }
    function W(i, I, E, S, U) {
      const m = q + i.root.yaw,
        D = rA(m),
        u = z(m),
        k = t.x + i.root.x,
        f = t.z + i.root.z,
        v = E === "idle" || E === "sit" || E === "loading",
        BA = U > 1.2 || !v,
        uA = Qq.filter((TA) => oV[TA] && oV[TA].step),
        AA = rq < 14 && qq(V) < 0.6,
        N = OA(l.x, l.z * Fq) + qq(V) * 20,
        O = gq(0.17 - N * 2e-4, 0.09, 0.17),
        H = [];
      for (const TA of Qq) {
        const NA = i[TA],
          Cq = k + NA.x * D + NA.z * u,
          K = f - NA.x * u + NA.z * D,
          sA =
            oV[TA] ||
            (oV[TA] = {
              x: Cq,
              z: K,
              y: NA.y,
              rx: 0,
              rz: 0,
              h: 0,
              step: null,
              down: !0,
            });
        if (
          ((sA.bx = Cq),
          (sA.bz = K),
          (sA.curl = NA.curl),
          (sA.by = NA.y),
          BA || NA.y > 0.9 || S.includes(TA))
        ) {
          ((sA.step = null), (sA.down = !1));
          const $ = $A(-I / (S.includes(TA) ? 0.03 : BA ? 0.05 : 0.04));
          ((sA.rx *= $), (sA.rz *= $), (sA.h *= $));
        } else if (sA.step) {
          const $ = sA.step;
          $.u = QA(1, $.u + I / $.dur);
          const KA = Eq(0, 1, $.u),
            Dq = $.tx == null ? 1 : 1 - Eq(0.35, 0.7, $.u),
            bq = Cq + gq(l.x * $.dur * 0.6, -14, 14),
            QV = K + gq(l.z * $.dur * 0.6, -14, 14);
          (($.tx = Dq === 1 ? bq : fA($.tx, bq, Dq)),
            ($.tz = Dq === 1 ? QV : fA($.tz, QV, Dq)),
            (sA.rx = fA($.x, $.tx, KA) - Cq),
            (sA.rz = fA($.z, $.tz, KA) - K),
            (sA.h = $.h * z(JA * $.u)),
            (sA.curl = lA(sA.curl, 0.5 * z(JA * $.u))),
            $.u >= 1 && ((sA.step = null), (sA.down = !0), (sA.h = 0)));
        } else {
          if (
            (sA.down
              ? ((sA.rx = sA.x - Cq), (sA.rz = sA.z - K))
              : (sA.down = !0),
            (sA.h *= $A(-I / 0.03)),
            vq > 0 && nA !== "idle")
          ) {
            const $ = $A((-I / 0.05) * vq);
            ((sA.rx *= $), (sA.rz *= $));
          }
          H.push([OA(sA.rx, sA.rz * Fq), TA, sA]);
        }
      }
      H.sort((TA, NA) => NA[0] - TA[0]);
      const aA = {
          legFL: "legFR",
          legFR: "legFL",
          legBL: "legBR",
          legBR: "legBL",
        },
        MA = AA && nA === "idle" ? wA.settleAt : wA.stepAt,
        x = wA.stepMax * (nA === "run" ? 1.4 : 1);
      let gA = uA.length;
      for (const [TA, NA, Cq] of H)
        (TA > x || (TA > MA && gA < 2 && !oV[aA[NA]].step)) &&
          ((Cq.step = {
            u: 0,
            dur: TA > x ? O * 0.75 : O,
            x: Cq.x,
            z: Cq.z,
            h: gq(3 + TA * 0.35, 3, 9),
          }),
          gA++);
      for (const TA of Qq) {
        const NA = oV[TA],
          Cq = i[TA];
        let K = NA.bx + NA.rx,
          sA = NA.bz + NA.rz,
          dA = 0;
        if (mA && !j && S.includes(TA)) {
          const Dq = rA(q),
            bq = z(q),
            QV = mA.g;
          let hV = C.x - (t.x + oA * bq),
            Yq = C.z - (t.z + oA * Dq);
          const CA = OA(hV, Yq),
            sq = 26;
          (CA > sq && ((hV *= sq / CA), (Yq *= sq / CA)),
            (mA.x = t.x + oA * bq + hV),
            (mA.z = t.z + oA * Dq + Yq),
            (K += hV * QV),
            (sA += Yq * QV),
            (i.chest.x += (hV * Dq - Yq * bq) * 0.15 * QV),
            (i.chest.z += (hV * bq + Yq * Dq) * 0.15 * QV));
        } else if (S.includes(TA)) {
          const Dq = ZA[LA[j.side]],
            bq = Dq.pose(SA.hit, q)[TA],
            QV = { x: S.length > 1 ? 0 : bq.x, z: bq.z },
            hV = 0.25 / S.length,
            Yq = Eq(0.12, SA.hit, j.t) * (1 - Eq(0.56, 0.86, j.t)),
            CA = rA(q),
            sq = z(q),
            Vq = QV.z + 1.8,
            Mq = j.hit ? j.hx : C.x,
            Jq = j.hit ? j.hz : C.z;
          let sV = Mq - (t.x + QV.x * CA + Vq * sq),
            CV = Jq - (t.z - QV.x * sq + Vq * CA);
          const cV = OA(sV, CV),
            UV = 26;
          (cV > UV && ((sV *= UV / cV), (CV *= UV / cV)),
            (j.cx = sV * Yq),
            (j.cz = CV * Yq),
            (K += j.cx),
            (sA += j.cz),
            (dA = 0),
            (i.chest.x += (j.cx * CA - j.cz * sq) * hV),
            (i.chest.z += (j.cx * sq + j.cz * CA) * hV),
            (NA.lx = K),
            (NA.lz = sA),
            (NA.wasHit = !0));
        } else NA.wasHit && (NA.wasHit = !1);
        ((NA.x = K), (NA.z = sA), (NA.y = Cq.y + NA.h + dA));
        const $ = K - k,
          KA = sA - f;
        ((Cq.x = $ * D - KA * u),
          (Cq.z = $ * u + KA * D),
          (Cq.y = NA.y),
          (Cq.curl = NA.curl));
      }
    }
    const b = {
      pointerMove: YV,
      press: Q,
      scroll: Hq,
      meow: J,
      grab: G,
      drop: X,
      trigger: A,
      update: T,
      pointerLeave: o,
      setLoading(i) {
        ((mq = !!i), i || (qV = 0));
      },
      setBounds(i, I) {
        ((PA = i > 0 ? i : 1 / 0), (Uq = I > 0 ? I : 1 / 0));
        const E = gq(RA.x, 0, PA),
          S = gq(RA.y, 0, Uq);
        (E !== RA.x || S !== RA.y) &&
          ((RA.x = E), (RA.y = S), (RA.hist.length = 0), rV.reset(), kq());
      },
      setScale(i) {
        if (!(i > 0) || i === GA) return;
        const I = wq(RA.x),
          E = Bq(RA.y);
        GA = i;
        const S = wq(RA.x) - I,
          U = Bq(RA.y) - E;
        ((t.x += S),
          (t.z += U),
          (C.x += S),
          (C.z += U),
          (MV += S),
          (M += U),
          pA.hx != null && ((pA.hx += S), (pA.hz += U)),
          mA && ((mA.x += S), (mA.z += U)),
          IA && ((IA.x += S), (IA.z += U)),
          j && j.hx != null && ((j.hx += S), (j.hz += U)));
        for (const m in oV) {
          const D = oV[m];
          ((D.x += S),
            (D.z += U),
            D.step &&
              ((D.step.x += S),
              (D.step.z += U),
              D.step.tx != null && ((D.step.tx += S), (D.step.tz += U))));
        }
      },
      setReducedMotion(i) {
        kA !== !!i && ((kA = !!i), kV(0.15));
      },
      on(i, I) {
        return pq[i] ? (pq[i].add(I), () => pq[i].delete(I)) : () => {};
      },
      attach: qA,
      get state() {
        return yA;
      },
      _: {
        TUNE: wA,
        facts: SA,
        get feet() {
          return oV;
        },
        get root() {
          return t;
        },
        get yaw() {
          return q;
        },
        get gait() {
          return nA;
        },
        get hold() {
          return eV;
        },
        get speed() {
          return rq;
        },
      },
    };
    return (_q(ZA.idle.pose(0), Xq), zq.set(Xq), b);
    function qA(i, I) {
      const E = i || window,
        S = E.document || E.ownerDocument || E,
        U = [],
        m = Object.assign({ touchLift: wA.touchLift }, I),
        D = (x, gA, TA, NA) => {
          (x.addEventListener(gA, TA, NA),
            U.push(() => x.removeEventListener(gA, TA, NA)));
        },
        u = (x) => (x.timeStamp > 0 ? x.timeStamp : performance.now()),
        k = new Map();
      let f = null,
        v = null,
        BA = 0,
        uA = -1e9;
      const AA = (x, gA, TA) => {
          TA - uA < 60 || ((uA = TA), Q("right", x, gA, TA));
        },
        N = (x, gA) => {
          const TA = x.getCoalescedEvents ? x.getCoalescedEvents() : null;
          if (TA && TA.length) for (const NA of TA) gA(NA);
          else gA(x);
        };
      (D(
        E,
        "pointermove",
        (x) => {
          if (x.pointerType !== "touch") {
            N(x, (TA) => YV(TA.clientX, TA.clientY, u(TA)));
            return;
          }
          const gA = k.get(x.pointerId);
          if (gA) {
            if (v) {
              const TA = gA.x - x.clientX,
                NA = gA.y - x.clientY;
              ((gA.x = x.clientX),
                (gA.y = x.clientY),
                !v.moved &&
                  OA(gA.x - gA.x0, gA.y - gA.y0) > wA.slop &&
                  (v.moved = !0),
                v.moved && Hq(TA, NA, u(x)));
              return;
            }
            gA === f &&
              ((gA.x = x.clientX),
              (gA.y = x.clientY),
              !gA.drag &&
                OA(gA.x - gA.x0, gA.y - gA.y0) > wA.slop &&
                ((gA.drag = !0), clearTimeout(BA)),
              gA.drag &&
                N(x, (TA) => YV(TA.clientX, TA.clientY - m.touchLift, u(TA))));
          }
        },
        { passive: !0 },
      ),
        D(E, "pointerdown", (x) => {
          if (x.pointerType !== "touch") {
            x.button === 2 || (x.button === 0 && x.ctrlKey)
              ? AA(x.clientX, x.clientY, u(x))
              : x.button === 1
                ? Q("both", x.clientX, x.clientY, u(x))
                : x.button === 0 && Q("left", x.clientX, x.clientY, u(x));
            return;
          }
          const gA = {
            x0: x.clientX,
            y0: x.clientY,
            x: x.clientX,
            y: x.clientY,
            t: u(x),
            drag: !1,
            done: !1,
          };
          (k.set(x.pointerId, gA),
            clearTimeout(BA),
            k.size === 1
              ? ((f = gA),
                (BA = setTimeout(() => {
                  f !== gA ||
                    gA.drag ||
                    (YV(gA.x, gA.y - m.touchLift, performance.now()),
                    (BA = setTimeout(() => {
                      f === gA &&
                        !gA.drag &&
                        !gA.done &&
                        ((gA.done = !0),
                        AA(gA.x, gA.y - m.touchLift, performance.now()));
                    }, wA.longPressMs - 160)));
                }, 160)))
              : k.size === 2 && f && !f.drag && !f.done && gA.t - f.t < 300
                ? ((f.done = gA.done = !0), (v = { x: f.x, y: f.y, moved: !1 }))
                : k.size === 3 && v && !v.moved && (v.three = !0));
        }),
        D(S, "keydown", (x) => {
          const gA =
            /Volume(Up|Down|Mute)$/.exec(x.key || "") ||
            /Volume(Up|Down|Mute)$/.exec(x.code || "");
          gA && J(gA[1] === "Up" ? 1 : 0);
        }),
        D(E, "mousedown", (x) => {
          !m.nativeButtons && x.button === 1 && x.preventDefault();
        }),
        D(E, "pointerup", (x) => {
          const gA = k.get(x.pointerId);
          if (gA) {
            if ((k.delete(x.pointerId), v)) {
              (v.moved ||
                ((v.moved = !0),
                v.three ? Q("both", v.x, v.y, u(x)) : AA(v.x, v.y, u(x))),
                k.size || (v = f = null));
              return;
            }
            gA === f &&
              (clearTimeout(BA),
              (f = null),
              !gA.drag &&
                !gA.done &&
                u(x) - gA.t < wA.longPressMs &&
                Q("left", gA.x, gA.y, u(x)));
          }
        }),
        D(E, "pointercancel", (x) => {
          (k.delete(x.pointerId) && (clearTimeout(BA), (f = v = null)), o());
        }),
        D(
          E,
          "wheel",
          (x) => {
            if (x.ctrlKey) return;
            const gA = x.deltaMode === 1 ? 16 : x.deltaMode === 2 ? 800 : 1;
            Hq(x.deltaX * gA, x.deltaY * gA, u(x));
          },
          { passive: !0 },
        ));
      const O = () => (S.defaultView || window).scrollY || 0;
      let H = O(),
        aA = -1e9;
      (D(
        S,
        "scroll",
        (x) => {
          const gA = O(),
            TA = u(x),
            NA = gA - H,
            Cq = TA - aA < 150;
          ((H = gA), (aA = TA), Cq && Hq(0, NA, TA));
        },
        { passive: !0 },
      ),
        D(E, "contextmenu", (x) => {
          if (!m.nativeButtons) x.preventDefault();
        }),
        D(S.documentElement || S, "pointerleave", (x) => {
          x.pointerType !== "touch" && o();
        }));
      const MA = S.defaultView || window;
      return (
        D(MA, "blur", () => {
          (k.clear(), (f = v = null), clearTimeout(BA), o());
        }),
        D(S, "visibilitychange", () => {
          S.hidden && (k.clear(), (f = v = null), clearTimeout(BA), o());
        }),
        () => {
          (clearTimeout(BA), U.forEach((x) => x()));
        }
      );
    }
  }
  const cA = { create: uV, Shake: Wq, TUNE: wA };
  ((UA.CatController = cA), typeof module < "u" && (module.exports = cA));
})(engine);
    return engine;
  }
  const catSounds = {
  "meow1": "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IrFKCtIAAAAA5//Uh5YzD2kQ83Z9wQcRIGlMujUqu00SetASEBrAg6NI1P/7YMR7gAzBJVXgYQHBoZ0nrZSiWBbLIwSSkDCZnt/P7ORYltGmq0J9kSJLakxKqaQVGc8t1UvbYv6q/2qo0OieCjUm1WGQCgoe9rizWyM8PcR76AACgAAFqwwE4CJs/IKbgmRgnD5HsjMX1KsUdxTzY5svWeFMgw4US2GL4xqqmFAVjKsARMZgIyhf+u3rxjwxH6rGNurGP/woCAhrJLdK89zvZ/4//ooAAABez0Kk6uyWQSBYcx8IxNKx2WRCDoVh4BoESEdrG4WL8fsFpNSZZbD/yaOTXMmnm3VWMt83/qisYpgZI8Agkf4VJfvFSQVxQPP1/5JQFQFHrLNFRlsitVVMQf/7YMSMAQzI+TWMGHNBVRykNCeNKE1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7YsSmA8skxuZmDFTAAAA0gAAABFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",
  "meow2": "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yVGc3PWq7T7SuCk0ECTX3JehkDOJEKNFg3JGAcGB9htNpUviyOJL3KuhglpxzUiIga5tuMcMyljEmUdSIlQPQmgKCx1iuIgW//tgxMoAjPj7R6ywswGgICh1l45QKl4GCyJGoqdY/6WQAEAAAElFKfyVAxOCJraqDOkxKUtheBraPrXq1F3GWICovVkMaJAxtgWwWVpyMsxM3UdNhEjB6NcdrcGl+ZVb/CHpEhEDwTkQzNSOB7eWmRsYg5aSt+ghLkNJ880WdZSd/+36vx626YAAAP8cqZW5AohKAmENTWRgKmwkARSPVCJPAcMYtpfBCgDo8iWmiotsJdlEX5HHKzK8pXKAQZHJ2rIIibxzJ5FFKyI1S2yt0ermqsypZE0KhVJnCIbSbWVZXbhJJqMtlkMTDMizKxlUgm58j8obFvFMOgSTKGtEzhCJFgsq//tgxNoBjUT/P6wkWEGSmScZhI5Yq8P/9Mr/+pWAAEACQAH/fTaaLKSkvgapDA1SrPYsT1ZqSTbMRCAES0shiq5Z+JgimcDUmlmlYQ2KFyLcpVVUKAlIqM3D//OlAysYUBEwwp7fxm41VUAgLsZjoUBZmoCJVYFASw1Wd8s8q9Mt9UFd/+CrpVB/N7hGhrJpE9KIwj3XC5P43TCKsoDAQ9ZwzJ1FJlIKRpTqkS5eR6hHQ2hTBxlYWI0UUp2R28tTHag2PToul80LRimO1BaJJdSL3I6zMzaFheiJwNQWB4cyYgqVy1qFmCGCGBul2oKBRQsgmi+bJxrWzPn/2aKHBJUSlhqk//tgxOqBDQD/O6wYctIRIKRZh6Vwr//8t/t0KkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//tgxOwADXz/F0ekbYIJH9jA9hsZqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",
  "meow3": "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VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2DEx4PP+NrIDCTUAAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",
  "meow4": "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",
  "mew1": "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",
  "mew2": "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",
  "pat": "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",
  "pats": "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",
  "rub": "SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tgwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAASAAATYwAaGhoaGigoKCgoKDU1NTU1Q0NDQ0NDUFBQUFBeXl5eXl5ra2tra3l5eXl5eYaGhoaGlJSUlJSUoaGhoaGhr6+vr6+8vLy8vLzKysrKytfX19fX1+Xl5eXl8vLy8vLy//////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAMKAAAAAAAAE2OWzW9VAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tgxAAACmxM8HTGAAI/JWS3MzAAAALcVEgwPKlcEwJiO0CYjvLIjsSyekAmB9Wws5te/09O3v7C9eBAwD76gQxO8gUOfWH6jmD7y4P8EHBhYPyiPLvlAQDEoH//0YgOS4PvxACDpcPoBoFBE1FqSNOEsAgAATTONINbhS6GnJyplAUs9DGsOI9zT+mcMLeWS+QgGQACGCcy2HIDcHPFSA7AEIwvwLgGTxcxigTQqg2wLoDIk+mmapkgQUZUiZHDTIIFwAfkUbJunJp0ieuJzJoVkhwlAbt9Pro6I9pOXxtkUI//q1/ZjepnQQ///80DA9JAV//4+McqCBERAAAUi5HJPxPC//tixAYADvElPfz0ACHREGb0HCQwGLk8laSw9U+TM00suYaLu1B2wL7cVxOaHoiCQOkGh6pdCYRSKQ2hz3P60jjRqiiUW6G0uIwuceKMYU9OjR2Nm7eWt7tEMzh7w0VU6r30MiZd3G55Ly8XFj3Ipbt4eC8GxdpIJFiQwXLL1UaFQAAAAACSlLJrRCVDFO0umj8iAhmIDzyVyw9dpbpxeyMIgQOgKRi+jAgJ1yXgnKCjaRQKAgwRk7q3IJQ2U9SU+MIIJYo6AwuLiAuaD4gDC0GGihgmQnzALqVBAaQN1tRfFCBQ2sHwONtw+ybL4neXB+/gf6JAABVV/DORSF8LiEHBaEoEJP/7YMQIgQ9E3T7HpNbB2SYqKJSN+BvCYlgURkKeMS2c02aKlJEej0sVaMXk6f7xJL8cqDRCBQ2qOqR5xtwrXm+VdH6i9hZOWmWwThBh01l011lEuKPc+208xGHrXk1dT7xJ5LLGlhsQgISQw0cMUXLKaYWgohzSlb9Ct8nFt5AABNklv9kAUChUjHgoKwHZEzLAJ0WOiiIr5QZbKIBApaOHcv1wufIIwYgmu9PegMf3s0fhiPZzE6grIzcyMLkwEMl24giOeHcXXKBLuLvEzfxbwQiwq7pxETLPSnXREhc4LQOZFhzU8J1MKYeAhxcEDjUPZ7k1lyAAEAAAAASnYK8wiKHeVf/7YMQIAI7lXU/nsGnBwpHpsPYaSRKCtQ1KCGMUpSEkKBJUEAwXHINrnjR5CcH2GbqI9PUN08s2hsLfChWg5KQFUGJj66XNCNeM5cxRzMqS18qWZnJI5kWRn86+fkcLz7/Jc/1LhLP89pnn13P/uRuDHAGXAhs3uemOQMRgAAAABb+LEoLsXoHWCMl/AfYHgvKsN0b5Ql4L6rlskaoRrMrjQA4DyhcmaOSw+nOh4tZ4AaoB0zdT0ykzZrbSqtlrf0Y0p/X6Kc7h8DiqhnI4RvU//ozVHdmfbjg9+FZaSsy/PvfkikMPU54B7///zZUQEAAAABFNy7GXguRznixFhXRx6WYh5P/7YMQMAQ+5bVnnmHOJ2ydqvPSNsak/GuIyKlcUkeM6cSHLNLKAuWqoMyydXxRIALAQYpCLoqEE+tw+pY0pZ0z11m4V9c7dyT7zSyyn+safaw+TZF3jry+I32ykQ3pJkdJSLIw+jcz7E4ZKZkr6RXgugBsz7v22K/d17hUEAAAAKdxtqKsXQviVPlIl4SBxl5UR2hYCkKIGhTREIj4YNQNsTgIUJ8oHz2PKlFZ5cMSfFxDa0DQWPaBWtYqDxahrvPeGeyBvIt6Tf5T9js/h5xapGplMiiu2fPKiss1X44kva9TttZ5VgaH5R62sn+29a92FlhAAAAAAABezCzDOFgHASg4C3P/7YsQJgY5or1PHpHTB4a7rPPSKoDhG4RksUdxOFPlhfMzapS9qNcoipvvoqjVRoGwLCk0BIIiMjRzVYeiHPcU2FDKdduczFQm2igiRIERJ/ZiwYCIgNFDh9GHhMkrWIBOIHqw2BKulQIef7ibiE+bgIVdU664EgAgqMqFkoE+KgEMLKI6hatF+rZ1aiR/MCmmRSMjHQtMLMxoFXTKcgMIBOZAhNoRO3BnEdyolWUYEOJK5Bh+bCT4GEqnOcrUVuqxWKg0QS7EzmW7v93o2l23Iud5CenvOfYyJcr107pntyPi6Gd47zggiDkEb1UrCIgARAAAAKTts24LMzBZyeERWK5vwFkP/+2DEDAAMcHNh57DFCaaSbDzDDllKkLikowD0zEj4OJsCBilVHSlJBfYnrIaYhlNa2AO831o6NZqR37kwea6+NmSPn2kqz/UfN/5fH9rn8B7v3dlez+ccs8s51WW1Pd/LQBARAAAABFN3KpwDiQCgB2xIOQWJIeqywE5fQyePhZo6ysJn4oUsjqdaYGZfQ0swXEvuy24Z9sYvOLVIFQANuFc1vVW5PgBfl5eocvem9hh//dnrVu7eopdzudwt+kGmJLuGD2//96bL1dAAAAAAAASp8TEtOQd4fClJAwmgfRuIxcCcJRIigaOjYUNEQ/I6ImnL6RiRbOKpJs9My27SuMa1uBH/+2DEHQGNNKFfp6RtgZmabH2GDTDHBGOV83I4RrfYEhA4HpSlhwVI1InxFJFnqprkbciwTGZU6imyHlCpNTllB71ll35ICApuW3DDLgg7RWevG80eZ8HITiaIbA7nTBIcTOGd1Zmx7ynU8evv24LIAGJ0vUIspCef+fXufCIy67qyOLa7drWkMcRCoN5iTUWNE9wq9Sk01NMKGj0LWfYXoe4VW0QBilxRe+q1ACAQAABJTkureQVxEpVWkpFuQhHPl2cJYjglKRZ0Ti6FWKTEm1U61tDsGoqO4QKJyUc9qVN9U1L4yEmY9OIZgjR3dC6eVZtGh7BqrAv/d/rn/d8u9e7eO3n/+2DELQANXNVn56RtCaamrbzDDcmnBfK+/fb7koD14CEFv1z+M8xkRoYiCCTdv7QntBEWxzEI6ElKJRJOCoThFPiSHmES8kqOBwHQ4VpJ8kIIZgDdDj7JxO+mVZTSkrdljuv+hmfGKF8OS9ZNyiU7NyOnkfC8/SkeR38lleKK+UMRn6r4pd1B+f8X7f4G3aXYUTITEQACTcvzg+S3jNS64L+vHkn5ZF/Z0Ku0erK5PY0j6RgcMEwn1cJCxGfm7WdDsTIHqzfb/efbobp9zskN9+by527HTfLnT2md7NY/W/7q6s6tdubdnRf3NUyGBlTRQa2yrIo59EdsCRAQAAAAIpup03j/+2LEOoANJY1t54xTwagrrLzxiyFIRYHZIS7x0+X9Wox8b967XL5ks5w4DNeeS7t/GhRXut1mbp6fXkkfHKRcYT0vPUaR0XpRiMr2erGpfVv0l2Y+KVjGZTP5aIVrqlKI8lq77I3v3/7AnoPvLNSbvd8eqtsREjIAAAEpyeQ7ziH2ujtJOtN5vqctg/U2pBUWdok7JWb8J6d3kIJoHgYHKSpTIsPUXvc1w2n7XI+tEOUt841392f7ne5f3X/TO+XMlt3/25jf2ac/qvvvXMmnFT9Oerug0r9xNWEBgImAAACE1K+N2U+TpLaLCxvkWoU43GmaJOXafZEVJHUQJCwsLABpxHbg//tgxEkADMR/Z+ekbMmhFOx88w4YhnGUjuMadk4o5qIRmrEZ5SetL850xRAAvi6T40CD1DCDGhdhiF5Hf9kH4TOIrEhtxEVMICS3khRoYvltFZYQAAEQAAAEly2U4JiX8k6oHQK5ODF0rOCAWeK1Fq0h7h4ZHSyx6VbQskTjDUqSFTEolJoJCVp6f6zl2WAAVEBgeqbPFgbUCLRjLVuSwABDTTGGcUuYmoMBAaxDXpHD2qrsBMFASUhNjcxakAiIAAJq6uD+IcWFCzwL6nFYby6dMi7cLuL2O9XLparHZcWrMBAzOiy7uDXCVB6dyI3VptBbmdqSc2KEZkXeIR35GPIfnE6M//tgxFmAjUR/X+ewyUGPJ2x88Yqoz9EN+zM6f//UlYOz3GPqXFzrKzpQ0QXdreWQxCMQMCAAAinJ2ashcAoCpMBQT3NKQDyyToTXIj9DWWXMa1Axr0MRWtrE7np4p0zGbgG2FtIR0GM8xKmWiCfQFmsaGiKKLGZGpPlSiK04mx+rV3l1VWev0X19djOrl7hUcRZcRUvzrbuyxAJEAAAAKTc91BYEAdCcvj2HlhEIqAal4xLgMOUirTCk7SCj5XckWt7OIQ7dHJ6H296sOK1yoz9QiBglY7C3l9KK9IBjC/3tnJk3/oMrX/1f3//dz9zOv+7Y93zGDCc6Dsh94bsqHfvdBBAA//tgxGqADQ1vZeYEWQmikCw8FhgxgABJO/DAIwJ8kzca0MJSlE6qUidUdcqlVq9yVxJwtaxZ3JnHkaSIr4hoSvfqJtxpZvqSw35mR/pDP72N7gRI4wiHBwFPEhyyIc6l7WNUaLoTRInkPUg6O5EMpKm5J4ANyu12+nERIjEQAJUkusyEwGDgEjEJw4OgRfWh9AYk8dBExk3PyqJDDFoKy1ge3YDxxONtGeCDRF3KHXvCKklNmKRzmCQHJLvhz61qQQ+bb5ryDp2vWXOMbd1//0sZ9M3v//21OP2vYRVJJK/72+SEEEAAAAAlOfMAv0EwDzISVY/kLO8wzePN3HTStePEkfy+//tgxHoADPCtW6eYcQGqF2v8ww5JTlQksnljqE6hJhDqJyK6zIAJcSxDF20SJYAmxMaPbGuDRaWKhoAtDQGi4lqj3KpjGpF3P4FiJmWSVUtyVMuWCue1p9BAABJScru5bjqNM8DLN9SlxUyfRKmTagJmXhMfXmqZAIlV50WC6O77R3bt9b7/QuxgmlgIkMRTaAxjFwvtESRrnyUmtlU2t9sjUGIkHlprVM62D1kDrJoMywXEzC6fQXa54nJNRT9VGACIAAAAKbn7wSRTmQgkmPUTllJ8JAEToTBeuPR1ScIJJLJiPgkiKcrrupmySZPsrFp9ZdTmaNWZr2/DCnmW+52KzUFJ//tixIkBDJh/U6ekUoGfman09g3go8hyI5ql9tgpcFSTWVWFgo+VOi7h1CKq0D2KktDXPiIGrjutyelAAOf+TppiJXjACaaoXdVTYcii/rtrVh131x5SqVLHAOmofDkyPzxfEBUeHStwgpj9EfqToE3NEH2G7L9GscirnJY1fKxcmA+DfgYnBz7qt6iPZWr9z59b3Rj/ft71qT8Waf2AqZ/8VTiAAAALvhjAkStGScpwn8+BUIRKXAJH3Icd4xElEfFUm2OT1bMD56Xlp0nLLOWXLs0SNbzzkSRaLVs03NkjhIqsBYNQKAgZlQ0s1JLEJF3iI6Bh62KMukp48IipUYFAZGhoiP/7YMSbAI1gx0mnsEvBnhLnGYYaGVeWqPUwAAgQSCk59bP2iQFlXCMhLzEcQMpEEVEYxFw+4qOiq6SOOCqSZLgpeHjXyjSuRit9VUJd8vPhERESICKnT14VBUBVKPdnaDQ92dK8rX8jlsjLPkw77VuurQACZJrFePOi7oyQ3ghQCiwP1TlQSn+uZCkfBGLpqdLwkuEvNOolFG4DKQmZwWZFXPvcFfa7FdFTcXfvYqK79q//rb+VUxqXC4AgLwk4dgVwR0RYc5JDGZl0AmCpw2JREIHApSyJyyJsLNK1Gn2W2WuTiISApEJmQkBWDyISAooBSISApIelto9ISS0ekJgJo/tf2v/7YMSpgAzsizMnsMnBYZAjKPYY6D0f/tdqIjEcYhaGDEBQ0x3/UkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7YMTBgwkEUPxsMMdBcgtaBPSZEKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==",
  "drop": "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",
  "fall": "SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tgwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAABgAABi+wAFBwoNDxIVFxodHyIkJyosLzI0Nzo8P0FEREdJTE9RVFdZXF9hZGZpbG5xdHZ5fH6Bg4OGiYuOkZOWmZueoKOmqKuusLO2uLu+wMPDxcjLzdDT1djb3eDi5ejq7fDy9fj6/f8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAKJAAAAAAAAYvus69FDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tgxAADCagexECxgAmEC1ZBnTBYAFaAS+AOAGB86Eg8M169evXh4YAAAAAB4eHh4YAAAAAB4eHh6QAM/3+Hh4YAAAAIDw8PD0hn/7//9f//4eHh6QAAAAQHh4efr//3//6eFQEEEm9iNxzQQgO6L/I/LlYiuUEQag1EUSRJMjIyMjIyMjI6WrVq1atWrVq5cuXLly56wKgqCoKgsDQNA0DQKgqCoKgsDQNA0DRUFQVO///////////1+zlSOWCoaiUFVTW68N/QEwcsIKMdmRBjjyxh4x1LgwNBXHPjBkAfEzOkNgDTvVI/z5MxFxIyWbA1FbLGo28aWuJgh4awYq5OPG8o//tixCCDxiwkcA5/YKkThM3Bz/AQkRRjlvx8bNQQtGEchRJyypG2lgcBQZyrEGORcGD9Ph14pL6c5Z//9n///////////2af//oVMpsQyXoTAmBFYwET1WNCBJFjTRZfI+vAW0MVZCKzkJpDRZVjN1VTMjsDBckjAkEUqGlwxG6ex2z//7P/////9P//0+zp+z///QaEEH28Jg3AaMYwP1DGkjB5hp6eD6fMsK0mKegYxvMWBjwjRhwppljzhhMSBggCKJzgxK728+7f//u///////+//f//u///qTVEs6cOMFeA7jFzXX414wLDMeX7pTTHB2kwbkHeMlJEymHDWhdOAyQxsP/7YMRdg8ksKmoOf6CBHYUNQb/0EHg4aqSeWesBH///////////////7jSGc3uGMEoAvTGAy8I23wSxMWS7xzWOR7UwcwIyN3xc1mizbRkOH08xoIw4cKTdSLyyoft//+3///////////7f//9KMghTWfgwPwJbMdPW4TlIhk00ty+bP5xGozFZAkY45aE0VVEzoVYzr+UwWJswQBJHtlDtxiktjV///X//////3f/r93+716v+//eZiVmJUxAEpmHIyeprPAS6aRVORHxJiHxidgEGbflOY4oCYOpsZBcSYXkeYDgclS6Udqcv8////////////9H/+n///J1MQU1FMy4xMP/7YMSNA8fgJHAN/4ChDoTOAb/wEDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVOKAOQwMBvBiTA/ILcxEwIwMlK/tDY5R9IwjYHvM5ooyYNTXZ+OIYcySNwcPk+XWkNsW///////////////+///1m5RHEBmBAgaZhhDIaZTmGtGGU++BpSg/cYKmEYmyoQamOhtsinFoUY5BA0P1QPPFJfXOWf//Z///////////9mn//6ExBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVf/7YMTDg8lEKGoN/6CBEgVNgb/0EFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVTexjNVzApQBExgxUDNeZEujQ+fiQ/zAigMVBCvTjpxDSpUjRlTTTb6jAEjjCMES8C73If+nsds//+z//////T//9P+n7Nv+j/QpkdFyYBWBmGJREexo74M4aKqrbnyXAsJiiID2bvHgZQIsYVp+YH8sYsEcMAiqk9Mcp7d7v////////////p/////+QTMMwXjMAoBBjCbEugx7sGjM0V7zTgHh18w5sGUNGv/7YsTJg8gsJHANf4ChDoTOQa/wEALGScMkjdM+YUMiBkMFgFTCd2XBIN///////////////+j//7CZKwFN4cCzCTAoaDTdkwU2MkLx6jNREzJhJq4NGxAjGFNJqLwdIvn1jZ+7KdpLGbvpkpUaIQGRspjrwcEqnhjJ36ib4vGUnJgAoZVmiRj6O4CIiYAMsCCEKRkhdkrCmYpukOgwhiRCDiFs0ZFKVvMfeVtmKK7XY0uCp2k5nfPDtMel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z1bVyrlhL6lxONig3AsI5NYce2aUclZ49TumaTWtrqHOp7OWotbF//tgxOqAGhGFMzmsAAMLLeizMvAA+50zLtrW1udDnJOd/Nf5sePNSrLWAzDuVBUFTq9izZMPA1SIl4KnCgV1u+VQYAAUmk5/Je7iT5nWi1gADHTM06i2TA1ut8nUyxM8dwRAcAkMgYqX41saxPBCyhQmJsppDS3YaryYfqIf76GneyRE5FV0adNT519h4TIBrUvKK2v2ttaWb+lVLTuJdrjc/3Lb/zuNn7eejTteJjpo2nQ3M/tpKFhWOeFTorpcZlKY2lcJQCy5nGRAdMo9OQdReC7MepmKJkJIs0AQhkRSb4wATzcZQJpz6LlcRdT/OK385LmDOk6R9xIKSyVkGkCGdLyo//tgxJiBDbzFM12VgAIMKCUplhnoTI0xk8hGVgbng8fiQtjGoatOONaZJNNOYpHq6aN7hXpuKiGhr4lDpquNuJdUqUYR1mi6qyhW6SDrHUs61ZcnzzsqtXlfUcpOOSNqb5Xhu5XuoOFECh9Z5VeqABpVXxyxfZsTZTYNli5SocFVA2p9t12xV4obgKNs1doewallKWSSRCcdBUfFwnA2WCFrAklRBd9WTROHZDtq0SSVpFGSKC51rUSnHnvvytevzv+1d8pyMyRbN7Ha75yRaLdR2/tcoy8nL7NUYi7BWotzUH9JUlR5Gms2LItTJG9Kf/MzPotSTXLJOa2s5EBiy21ZuNfS//tixJgBEzmNEE0xFIJXsCDlhhohAHmqGZay3SMv03whGNuQ53DRIARSAJYzlOUpcHoCQHi0dGS6pWEoQicZCETvZPVta5OYAgKkx+2f6l31XjasalD9WNmaMzKVX4zbMzN+uzHVVWYCFMBAQEBLVLpMyqq1SUsvqr+vxvZVL/L2AmjN/7NP/2FGyJXCIO//4lDQBKTbkAtVCosCRscrntZWhIGhgNQVGgrBpZGGocUHYKw1PWLDSjqg6s6s6oO38NKDq2LOqPKPLOrO+t2o8s7q+txZ5V5VxZ5Z5Vy5aqpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/7YMR4gw+1hvQssG8RMoOczDSwCKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqg==",
  "roll": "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qZjJPZhVyG4TyLyzDPH/+2LEgAEUaN0WTWWNQnUdpZ2XsqAkCUkUfiUVrIX1WRzrLkbiN8UjgcGJ30Z0VT5cTGnj+NdEzFz62lra9GucpnugqCw9BokgupIlnRqiakfdp7qe5QAW5WPlbcE0zRhRqGxTbTBVwKVMlA4MCyQAXHD2xALsFcBYpjYAtkiCjqvAYIztDKDCQhaaQCwrkeECmCA0KYgge9wFeXyGoOdDbNmDuGyt13HhE419o0Ll9DNw+3SZh+bffKnvuJPQI/8DxNl8FOa28xY7yQtj3TBydUEWedPJnJGIEIqIkICDgApNVYECxCsPC0+QUOIAZyiDgAYX0wceoCSVWbvLbHsI8L7cwZsA//tgxFgDFeExLGzgz8oalGYJrLFwAY+Sv07ZgghlghpEwZBMAXMAQNxQYiosY5YIVEAQOdCPACeaY4WPUCFxoSTAK2AgVhxd8FKhhhCKmoTEq+U2HAGnF/lrQuGnpWtedXh8lNrk5CBqS2iyXSq7J4tSNsuMvUcnK52zA94PmTI2fNJIDTCGn1qNsmmPl8gWDs8QRU+VlyJxEMKAAAAAryvH54AjoYrtEf4AvYOdcQGpTOEgzIOHFRAiTEKBpOJWAQSIyEh2i+yYBacKPZco6zZsDMXhWCXhFV6u7I3/YK78rh9nGEtht17krs0VFevy/tnHkvos7ev3rmu95+sf/9V3kdGx//tgxDUAEKinNzWcAAr5pOaLNZAAzwIHPRbzfJf/D6fj+0z9oDgDqSAR+89uf/ziAEOvWAFHTUVHbBrilrG2MGTNHZcGbUPDKQS9O2pMiCMOWosgCALKGlmaTHKYR4Ao0VUP+YFBRKIym8BoiQRWaEDAcFxhATnV5lH1boYf532ZMPXBFH61u5l1Rd/LECx/OROVKn/t4Y71vfIah+Hbs7B95+X5o5ZNPrWrZb1/ca9WUR+xdsW78/FIDqxqknZXO7///X/9TPfMOc5zuOVmbu3OWbdjTfrYeFdpcCAU0IyIDFv///MhAmBBKBAikB0qAUMsBYDQmKgi8KhlgLAkaIQRbAKC//tgxAsDy7SM1hyUgAAAADSAAAAELAWA0JioIvCoZcRCommha8YxjSyKiIm1CKWaRRqUt9xjarOLIpCUKgq4seBoCgqWOqBoqdBUYHeCqjwi+IrfU8S/3f/tnvyKTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq",
  "purr": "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",
  "sleep": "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"
};
  // Standalone integration. All rig objects are private to the instance.
const script = document.currentScript;
const settings = script?.dataset || {};
let instance;

function effects(controller, rig, signal, initial) {
  let audio, master, enabled = initial, sleepEnd = 0;
  const buffers = new Map(), loops = new Map(), cooldown = new Map();
  const pitch = () => rig.coat === 'orange' ? 0.88 : 1.06;
  function unlock() {
    if (!enabled || document.hidden || !window.AudioContext) return;
    if (!audio) {
      audio = new AudioContext();
      master = audio.createGain();
      master.connect(audio.destination);
      for (const [name, raw] of Object.entries(catSounds)) {
        const data = Uint8Array.from(atob(raw), byte => byte.charCodeAt(0));
        audio.decodeAudioData(data.buffer).then(b => buffers.set(name, b)).catch(() => {});
      }
    }
    if (audio.state === 'suspended') audio.resume().catch(() => {});
  }
  for (const event of ['pointerdown', 'pointerup', 'keydown', 'touchend']) {
    window.addEventListener(event, unlock, {capture: true, passive: true, signal});
  }
  function play(key, rate=1, loop, group=key, gap=0.04) {
    if (!enabled || document.hidden || audio?.state !== 'running' || !buffers.has(key)) return;
    const time = audio.currentTime;
    if (time - (cooldown.get(group) ?? -1) < gap) return;
    cooldown.set(group, time);
    const input = audio.createBufferSource(), gain = audio.createGain();
    input.buffer = buffers.get(key);
    input.playbackRate.value = rate;
    input.connect(gain).connect(master);
    if (loop) {
      input.loop = true;
      input.loopStart = 0.1;
      input.loopEnd = 0.1 + loop[0];
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(1, time + loop[1]);
      loops.set(key, () => {
        gain.gain.cancelScheduledValues(audio.currentTime);
        gain.gain.setTargetAtTime(0, audio.currentTime, loop[2] / 3);
        input.stop(audio.currentTime + 2 * loop[2]);
        loops.delete(key);
      });
    }
    input.start(0, loop ? 0.1 : 0);
  }
  controller.on('hit', ({side}) => play(side === 'both' ? 'pats' : 'pat', 0.92 + Math.random() * 0.16));
  controller.on('meow', ({loud}) => {
    const high = loud > 0.5;
    const index = 1 + Math.floor(Math.random() * (high ? 4 : 2));
    play((high ? 'meow' : 'mew') + index, pitch(), null, 'voice', high ? 0.7 : 0.35);
  });
  controller.on('state', ({state, prev}) => {
    if (state === 'sleep') sleepEnd = performance.now() + 14000;
    if (state === 'stretch') play('rub');
    if (state === 'spinFall') play('fall');
    else if (prev === 'stretch') play('drop');
  });
  const samples = { purr: [8.03263, 0.35, 0.6], roll: [0.46, 0.08, 0.12], sleep: [5.37363, 1.2, 1.6] };
  function update(state) {
    let name = state === 'purr360' ? 'purr' : state;
    if (!enabled || (name === 'sleep' && performance.now() > sleepEnd)) name = '';
    for (const [key, stop] of loops) if (key !== name) stop();
    if (samples[name] && !loops.has(name)) play(name, name === 'roll' ? 1 : pitch(), samples[name]);
  }
  signal.addEventListener('abort', () => { if (audio) audio.close().catch(() => {}); });
  return {update, toggle(next) {
    enabled = Boolean(next);
    if (master) master.gain.value = +enabled;
    if (!enabled) update('');
    else unlock();
  }};
}

function mount(options = {}) {
  instance?.destroy();
  const {CatController, CatRig} = makeEngine();
  const mode = options.mode === 'home' ? 'home' : 'play';
  const home = mode === 'home';
  const clampSize = n => Math.max(0.35, Math.min(3, Number(n) || (home ? 0.95 : 1.16)));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ctl = CatController.create({x:innerWidth/2, y:innerHeight/2, scale:clampSize(options.scale), reducedMotion:reduced.matches});
  CatRig.coat = options.coat === 'orange' ? 'orange' : 'black';
  const lifecycle = new AbortController(), {signal} = lifecycle;
  const audio = effects(ctl, CatRig, signal, options.sound ?? !home);
  const root = document.documentElement;
  const style = document.createElement('style');
  style.textContent = 'html[data-cat-pointer],html[data-cat-pointer] * {cursor:none!important}';
  const layer = document.createElement('canvas');
  layer.setAttribute('aria-hidden', 'true');
  layer.setAttribute('data-cat-layer', '');
  layer.style.cssText = 'position:fixed;inset:0;display:block;width:100vw;height:100vh;max-width:none;max-height:none;pointer-events:none;z-index:2147483647;margin:0;padding:0;border:0;background:transparent';
  const ctx = layer.getContext('2d');
  const ripples = [];
  let frame = 0, last = 0, pointer = false, paused = false, detached = false, detach;
  let previous, dot = 0, alpha = 1;
  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 2);
    layer.width = Math.round(innerWidth * ratio);
    layer.height = Math.round(innerHeight * ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctl.setBounds(innerWidth, innerHeight);
    previous = null;
  }
  function clear() {
    if (previous) ctx.clearRect(...previous);
    previous = null;
  }
  function draw(now) {
    frame = 0;
    if (paused || detached || document.hidden || !pointer) return;
    const dt = last ? Math.min(0.05, (now-last)/1000) : 0.016;
    last = now;
    const cat = ctl.update(dt, now);
    audio.update(cat.state);
    clear();
    const {x,y,scale,hotspot:h} = cat;
    const extent = scale * 180;
    let x0 = Math.min(x - extent, h.x - 12), x1 = Math.max(x + extent, h.x + 12);
    let y0 = Math.min(y - extent, h.y - 12), y1 = Math.max(y + extent, h.y + 12);
    if (home) {
      ctx.fillStyle = '#050505';
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(h.x, h.y, 6.5, 0, 2*Math.PI); ctx.fill(); ctx.stroke();
      alpha += ((document.querySelector('a:hover') ? 0 : 1)-alpha)*(1-Math.exp(-dt/0.04));
    } else {
      const far = cat.away > (['spinFall','purr360'].includes(cat.state) ? 16 : 70);
      dot += (Number(far)-dot) * (1-Math.exp(-dt/(far ? 0.1 : 0.06)));
      if (dot > 0.02) for (const [r,a] of [[7.5,0.1],[6,0.18],[4.5,0.32]]) {
        ctx.fillStyle = 'rgba(60,60,58,' + a*dot + ')';
        ctx.beginPath(); ctx.arc(h.x,h.y,r,0,2*Math.PI); ctx.fill();
      }
      for (let i=ripples.length-1;i>=0;i--) {
        const ring = ripples[i], t = Math.max(0, (now - ring.time)/500);
        if (t >= 1) { ripples.splice(i,1); continue; }
        const radius = ring.size * (42-34*Math.pow(1-t,3));
        ctx.beginPath(); ctx.ellipse(ring.x,ring.y,radius,radius*Math.sin(CatRig.ELEVATION),0,0,2*Math.PI);
        ctx.fillStyle = 'rgba(0,0,0,'+0.07*(1-t)+')';ctx.fill();
        ctx.lineWidth = 3-2.5*t; ctx.strokeStyle = 'rgba(246,246,243,'+(1-t)+')';ctx.stroke();
        x0=Math.min(x0,ring.x-radius);x1=Math.max(x1,ring.x+radius);
        y0=Math.min(y0,ring.y-radius);y1=Math.max(y1,ring.y+radius);
      }
    }
    previous = [Math.floor(x0)-4,Math.floor(y0)-4,Math.ceil(x1-x0)+10,Math.ceil(y1-y0)+10];
    ctx.save();
    ctx.globalAlpha = alpha;
    CatRig.draw(ctx, cat.pose, {x,y,scale,view:[0,0,innerWidth,innerHeight]});
    ctx.restore();
    frame = requestAnimationFrame(draw);
  }
  function show(e) {
    if (paused || detached || document.hidden || e.pointerType === 'touch') return;
    if (!pointer) {
      pointer = true;
      root.setAttribute('data-cat-pointer','');
      if (!frame) frame = requestAnimationFrame(draw);
    }
  }
  function hide() {
    pointer = false;
    root.removeAttribute('data-cat-pointer');
    cancelAnimationFrame(frame);
    frame = last = dot = 0;
    ripples.length = 0;
    clear();
    audio.update('');
  }
  function attach() {
    detach = ctl.attach(window, {nativeButtons: options.nativeButtons !== false});
  }
  ctl.on('hit', ({x,y,side}) => {
    if (!home && !reduced.matches) ripples.push({x,y,time:performance.now(),size:clampSize(options.scale)*(side==='both'?1.4:1)});
  });
  document.head.append(style);
  document.body.append(layer);
  resize();
  for (const name of ['pointermove','pointerdown']) window.addEventListener(name,show,{signal,passive:true,capture:true});
  window.addEventListener('blur',hide,{signal});
  root.addEventListener('pointerleave',hide,{signal});
  document.addEventListener('visibilitychange',() => {if (document.hidden) hide();},{signal});
  window.addEventListener('resize',resize,{signal});
  reduced.addEventListener('change',() => ctl.setReducedMotion(reduced.matches),{signal});
  attach();
  instance = {
    get state() {return ctl.state;},
    setCoat(value) { if (['black','orange'].includes(value)) CatRig.coat = value; },
    setScale(value) {options.scale = clampSize(value);ctl.setScale(options.scale);},
    setLoading(value) {ctl.setLoading(Boolean(value));},
    setSound(value) {audio.toggle(value);},
    trigger(clip) {ctl.trigger(clip);},
    pause() {
      if (paused || detached) return;
      paused = true; hide(); detach(); ctl.pointerLeave();
    },
    resume() {
      if (!paused || detached) return;
      paused = false; attach();
    },
    destroy() {
      if (detached) return;
      this.pause(); detached=true; lifecycle.abort(); layer.remove(); style.remove();
    }
  };
  return instance;
}

function start() {
  const mode = settings.mode || 'play';
  const sound = settings.sound == null ? mode !== 'home' : settings.sound === 'true';
  window.CatCursor = mount({mode, sound, scale:settings.scale, coat:settings.coat, nativeButtons:settings.nativeButtons !== 'false'});
}
if (document.body) start();
else document.addEventListener('DOMContentLoaded', start, {once:true});
})();
