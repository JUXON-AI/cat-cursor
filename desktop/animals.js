(function (UA) {
  "use strict";
  const Kq = typeof require < "u" && typeof module < "u",
    aV = UA.CatRig || (Kq ? require("./rig.js") : null),
    B = UA.CatClips || (Kq ? require("./clips.js") : null),
    {
      sin: VA,
      cos: z,
      sqrt: rA,
      abs: aq,
      min: qq,
      max: QA,
      atan2: lA,
      asin: $A,
      hypot: JA,
      PI: OA,
    } = Math,
    jA = [0, -1, 0],
    Gq = ["legFL", "legFR", "legBL", "legBR"],
    Iq = {
      F: [
        6.4,
        [
          [6.4, 0],
          [0.4, 0.2],
          [0.1, 10.3],
        ],
        [
          [-0.2, 5.2],
          [5, 4.7],
        ],
      ],
      A: [
        8.6,
        [
          [-0.2, 10.2],
          [4.4, -0.3],
          [8.7, 9.9],
        ],
        [
          [1.9, 6.7],
          [6.9, 6.3],
        ],
      ],
      R: [
        7,
        [
          [0.3, 10.3],
          [0.2, 0.1],
        ],
        [
          [-0.3, 0.3],
          [4.4, -0.2],
          [6.4, 2.4],
          [4.2, 5.1],
          [0.4, 5.5],
        ],
        [
          [2.9, 5.4],
          [7.1, 10.2],
        ],
      ],
    };
  function IV(s) {
    let t = 0,
      l = -1,
      q = 0,
      V;
    const r = (g) => {
      let C = z(g.yaw),
        w = VA(g.yaw);
      ((V = t * C - q * w),
        (q = t * w + q * C),
        (t = V),
        (C = z(g.pitch)),
        (w = VA(g.pitch)),
        (V = l * C + q * w),
        (q = -l * w + q * C),
        (l = V),
        (C = z(g.roll)),
        (w = VA(g.roll)),
        (V = t * C + l * w),
        (l = -t * w + l * C),
        (t = V));
    };
    return (r(s.root), r(s.head), [t, l, q]);
  }
  const yq = (s, t, l, q, V, r) => ({ x: s, y: t, z: l, r: [q, V, r] }),
    DV = (s) => Math.max(0, qq(1.1, (s.mouth && s.mouth.open) || 0)),
    Fq = (s, t) => {
      const l = QA(0, qq(1, (t - 0.12) / 0.3)),
        q = 1 - QA(0, qq(1, (s.fx.meow || 0) * 10));
      return l * l * (3 - 2 * l) * q;
    },
    gq = 24,
    Eq = [],
    fA = [];
  for (let s = 0; s < gq; s++)
    (Eq.push(z((s / gq) * 2 * OA)), fA.push(VA((s / gq) * 2 * OA)));
  function eq(s, t, l, q, V = 1) {
    const r = s.headAxes.x,
      g = s.headAxes.y,
      C = s.headAxes.z,
      w = t.project(t.hp(s, l.x, l.y, l.z)),
      L = l.r || [l.hw, l.hh, l.th],
      P = z(l.a || 0),
      EA = VA(l.a || 0),
      Z = z(l.b || 0),
      IA = VA(l.b || 0);
    let zA = 0,
      rq = 0,
      nA = 0;
    for (const [YA, vq, hq, oq] of [
      [Z, IA, 0, L[0]],
      [-P * IA, P * Z, EA, L[1]],
      [EA * IA, -EA * Z, P, L[2]],
    ]) {
      const XA = r.x * YA + g.x * vq + C.x * hq,
        Sq = r.y * YA + g.y * vq + C.y * hq,
        FA = r.z * YA + g.z * vq + C.z * hq,
        pA = XA * oq * V,
        mq = (FA * t.SE - Sq * t.CE) * oq * V;
      ((zA += pA * pA), (rq += pA * mq), (nA += mq * mq));
    }
    const vA = [],
      WA = [],
      jq = [];
    for (let YA = 0; YA < gq; YA++) {
      const vq = Eq[YA],
        hq = fA[YA],
        oq = zA * vq + rq * hq,
        XA = rq * vq + nA * hq,
        Sq = rA(oq * vq + XA * hq) || 1e-6;
      (vA.push(w.x + oq / Sq + q * vq),
        WA.push(w.y + XA / Sq + q * hq),
        jq.push(vA[YA] * vq + WA[YA] * hq));
    }
    return { PX: vA, PY: WA, H: jq };
  }
  function iq(s, t, l) {
    const q = l.project(s),
      V = [],
      r = [],
      g = [];
    for (let C = 0; C < gq; C++)
      (V.push(q.x + t * Eq[C]),
        r.push(q.y + t * fA[C]),
        g.push(V[C] * Eq[C] + r[C] * fA[C]));
    return { PX: V, PY: r, H: g };
  }
  function cq(s, t) {
    for (let l = 0; l < QA(1, t.length - 1); l++) {
      const q = t[l],
        V = t[l + 1] || q;
      let r = q.H[gq - 1] >= V.H[gq - 1] ? q : V,
        g = r.PX[gq - 1],
        C = r.PY[gq - 1];
      for (let w = 0; w <= gq; w++) {
        const L = w % gq,
          P = q.H[L] >= V.H[L] ? q : V,
          EA = P.PX[L],
          Z = P.PY[L];
        (w
          ? s.quadraticCurveTo(g, C, (g + EA) / 2, (C + Z) / 2)
          : s.moveTo((g + EA) / 2, (C + Z) / 2),
          (g = EA),
          (C = Z));
      }
      s.closePath();
    }
  }
  const HA = (s, t, ...l) => {
    ((s.fillStyle = t), s.beginPath());
    for (const q of l) cq(s, q);
    s.fill();
  };
  function LA(s, t, l, q, V, r, g, C) {
    const w = t.V(0, t.SE, t.CE),
      L = [q, V, r].map((oq) => t.dot(oq, w) / t.dot(oq, oq)),
      P = JA(...L),
      EA = L.map((oq) => oq / P),
      Z = JA(...g),
      IA = g.map((oq) => oq / Z),
      zA = aq(IA[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0],
      rq = (oq, XA) => [
        oq[1] * XA[2] - oq[2] * XA[1],
        oq[2] * XA[0] - oq[0] * XA[2],
        oq[0] * XA[1] - oq[1] * XA[0],
      ];
    let nA = rq(IA, zA);
    {
      const oq = JA(...nA);
      nA = nA.map((XA) => XA / oq);
    }
    const vA = rq(IA, nA),
      WA = z(C),
      jq = VA(C),
      YA = [];
    let vq = IA[0] * EA[0] + IA[1] * EA[1] + IA[2] * EA[2] > 0;
    for (let oq = 0; oq < 28; oq++) {
      const XA = VA((oq / 28) * 2 * OA) * jq,
        Sq = z((oq / 28) * 2 * OA) * jq;
      let FA = [0, 1, 2].map((mq) => IA[mq] * WA + nA[mq] * Sq + vA[mq] * XA);
      const pA = FA[0] * EA[0] + FA[1] * EA[1] + FA[2] * EA[2];
      if (pA > 0) vq = !0;
      else {
        FA = FA.map((qV, uq) => qV - pA * EA[uq]);
        const mq = JA(...FA) || 1;
        FA = FA.map((qV) => (qV / mq) * 1.05);
      }
      YA.push(
        t.project(
          t.V(
            l.x + q.x * FA[0] + V.x * FA[1] + r.x * FA[2],
            l.y + q.y * FA[0] + V.y * FA[1] + r.y * FA[2],
            l.z + q.z * FA[0] + V.z * FA[1] + r.z * FA[2],
          ),
        ),
      );
    }
    if (!vq) return ((YA.length = 0), YA);
    let hq = YA[27];
    return (
      s.moveTo((hq.x + YA[0].x) / 2, (hq.y + YA[0].y) / 2),
      YA.forEach((oq, XA) => {
        const Sq = YA[(XA + 1) % 28];
        s.quadraticCurveTo(oq.x, oq.y, (oq.x + Sq.x) / 2, (oq.y + Sq.y) / 2);
      }),
      s.closePath(),
      YA
    );
  }
  function tA(s, t) {
    const {
        HEAD: l,
        SK: q,
        BODY: V,
        EAR: r,
        UPPER: g,
        NOSE: C,
        CORNER: w,
        LIP: L,
        JAW: P,
        MARKS: EA,
        SICKLE: Z = 0,
        TIP: IA = !0,
        LOW: zA = 0,
        LONG: rq = 0,
        SWIRL: nA,
        SOCKS: vA,
        MASK: WA,
      } = t,
      jq = 0.12;
    function YA(j, xA, eA, yA) {
      const tq = eA ? 17 : 8,
        mA = 20,
        bA = xA.g || jA,
        Xq = (xA.floor == null ? 99 : xA.floor) - 2.6,
        zq = 1.5 * (xA.splay || 0),
        Nq = 1.1 * (xA.pitch || 0);
      let Zq = bA[0] + j * (zq + r.flare),
        Aq = bA[1] - 0.25,
        dq = yA.clamp(bA[2], -0.8, 0.4) - Nq;
      {
        const AV = JA(Zq, Aq, dq) || 1;
        ((Zq /= AV), (Aq /= AV), (dq /= AV));
      }
      const Lq = [[j * r.x, r.y, r.z]];
      let nV = Lq[0][0],
        SV = Lq[0][1],
        EV = Lq[0][2];
      for (let AV = 1; AV <= mA; AV++) {
        const oV = yA.smooth(AV / mA, 0, 0.45);
        let pV = j * 0.5 * (1 - oV) + Zq * oV,
          Rq = -0.8 * (1 - oV) + Aq * oV,
          BV = dq * oV,
          kV = nV * bA[0] + SV * bA[1] + EV * bA[2] - Xq;
        if (kV > -3) {
          const YV = yA.smooth(kV, -3, 0),
            nq = QA(0, pV * bA[0] + Rq * bA[1] + BV * bA[2]) * YV;
          ((pV += j * 0.35 * YV - nq * bA[0]),
            (Rq -= nq * bA[1]),
            (BV -= nq * bA[2]));
        }
        const VV = r.len / mA / (JA(pV, Rq, BV) || 1);
        ((nV += pV * VV),
          (SV += Rq * VV),
          (EV += BV * VV),
          (kV = nV * bA[0] + SV * bA[1] + EV * bA[2] - Xq),
          kV > 0 &&
            ((nV -= kV * bA[0]), (SV -= kV * bA[1]), (EV -= kV * bA[2])));
        const xV = JA(nV / (q[0] + 1.6), SV / (q[1] + 1.6), EV / (q[2] + 1.6));
        (xV < 1 && ((nV /= xV), (SV /= xV), (EV /= xV)), Lq.push([nV, SV, EV]));
      }
      for (let AV = 0; AV < 14; AV++)
        for (let oV = 1, pV = Lq[0]; oV < mA; oV++) {
          const Rq = Lq[oV],
            BV = Lq[oV + 1];
          ((Lq[oV] = [
            (pV[0] + 2 * Rq[0] + BV[0]) / 4,
            (pV[1] + 2 * Rq[1] + BV[1]) / 4,
            (pV[2] + 2 * Rq[2] + BV[2]) / 4,
          ]),
            (pV = Rq));
        }
      const mV = [];
      for (let AV = 0; AV < tq; AV++) {
        const oV = 1 - AV / (tq - 1),
          pV = qq(mA - 1, Math.floor(oV * mA)),
          Rq = oV * mA - pV,
          BV = Lq[pV],
          kV = Lq[pV + 1],
          VV = Lq[QA(0, pV - 1)],
          xV = Lq[qq(mA, pV + 2)];
        let YV = xV[0] - VV[0],
          nq = xV[1] - VV[1],
          kq = xV[2] - VV[2];
        const Hq = JA(YV, nq, kq) || 1;
        ((YV /= Hq), (nq /= Hq), (kq /= Hq));
        const o = oV * 4,
          Q = qq(3, Math.floor(o)),
          y = (F) => yA.mix(F[Q], F[Q + 1], yA.smooth(o - Q, 0, 1));
        mV.push({
          x: BV[0] + (kV[0] - BV[0]) * Rq,
          y: BV[1] + (kV[1] - BV[1]) * Rq,
          z: BV[2] + (kV[2] - BV[2]) * Rq,
          hw: y(r.thick),
          hh: 3.6,
          th: y(r.wide),
          a: $A(yA.clamp(-kq, -0.96, 0.96)),
          b: lA(YV, -nq),
        });
      }
      return mV;
    }
    function vq(j) {
      const xA = 0.95 * j,
        eA = z(xA),
        yA = VA(xA),
        { hy: tq, hz: mA, y: bA, z: Xq, r: zq } = P;
      return [
        g[1],
        yq(0, tq + bA * eA - Xq * yA, mA + bA * yA + Xq * eA, zq, 3.5, 5),
      ];
    }
    function hq(j, xA) {
      const eA = vq(j)[1];
      return [
        yq(0, eA.y + 2.2, eA.z - 3, 4.4, 2, 4),
        yq(0, eA.y + 1.4 - 0.6 * xA, eA.z + 3.4, 4.5, 1.9, 2.6),
        yq(0, eA.y - 1 - 5.6 * xA, eA.z + 3.6 + 1.5 * xA, 4.1, 2.6, 1.7),
      ];
    }
    function oq(j) {
      const xA = vq(j)[1];
      return [w, L, yq(0, xA.y + 2.7, xA.z + 0.2, P.lip, 1.8, 3.8), w];
    }
    function XA(j) {
      const xA = DV(j),
        eA = [g, [g[2], C]];
      if (xA > 0.02) {
        const yA = vq(xA),
          tq = Fq(j, xA);
        (eA.push(yA, oq(xA)), tq > 0.02 && eA.push(hq(xA, tq).slice(1)));
      }
      return eA;
    }
    function Sq(j, xA, eA, yA, tq, mA) {
      const bA = xA.headAxes.x,
        Xq = xA.headAxes.y,
        zq = xA.headAxes.z,
        Nq = (Aq, dq) => eA.V(Aq.x * dq, Aq.y * dq, Aq.z * dq),
        Zq = [];
      ((j.fillStyle = yA.tan), j.beginPath());
      for (const [Aq, dq, Lq] of EA)
        for (const nV of Aq ? [1, -1] : [1])
          Zq.push(
            ...LA(
              j,
              eA,
              xA.head,
              Nq(bA, q[0]),
              Nq(Xq, q[1]),
              Nq(zq, q[2]),
              [nV * VA(Aq) * z(dq), VA(dq), z(Aq) * z(dq)],
              Lq,
            ).filter((SV, EV) => EV % 4 === 0),
          );
      (j.fill(),
        Zq.forEach((Aq) => {
          Aq.depth += 1.5;
        }),
        tq(Zq, mA));
    }
    function FA(j, xA, eA, yA, tq, mA) {
      const bA = xA.tail,
        Xq = eA.DIM.tailN,
        zq = [],
        Nq = eA.nrm(eA.cross(eA.sub(bA[1], bA[0]), eA.sub(bA[4], bA[3]))),
        Zq = 1.5 * eA.smooth(aq(Nq.y * eA.SE + Nq.z * eA.CE), 0.2, 0.5);
      if (!(Zq < 0.1)) {
        for (let Aq = nA; Aq < Xq; Aq++) {
          const dq = eA.sub(bA[Aq], bA[Aq - 1]),
            Lq = eA.sub(bA[Aq + 1], bA[Aq]),
            nV = eA.sub(Lq, dq),
            SV = JA(nV.x, nV.y, nV.z) || 1,
            EV =
              eA.mix(eA.DIM.tailR0, eA.DIM.tailR1, Math.pow(Aq / Xq, 0.9)) *
              eA.mix(0.4, 0.95, Aq / Xq);
          zq.push(
            eA.project(
              eA.V(
                bA[Aq].x + (nV.x / SV) * EV,
                bA[Aq].y + (nV.y / SV) * EV,
                bA[Aq].z + (nV.z / SV) * EV,
              ),
            ),
          );
        }
        ((j.strokeStyle = yA.rim),
          (j.lineWidth = Zq),
          (j.lineCap = j.lineJoin = "round"),
          j.beginPath(),
          j.moveTo(zq[0].x, zq[0].y));
        for (let Aq = 1; Aq < zq.length - 1; Aq++)
          j.quadraticCurveTo(
            zq[Aq].x,
            zq[Aq].y,
            (zq[Aq].x + zq[Aq + 1].x) / 2,
            (zq[Aq].y + zq[Aq + 1].y) / 2,
          );
        (j.stroke(),
          zq.forEach((Aq) => {
            Aq.depth += 8;
          }),
          tq(zq, [eA.BODY, 1, 2, 3, 4]),
          !mA &&
            zq.some((Aq) => eA.depthAt(Aq.x, Aq.y, 1 << eA.SKULL) > Aq.depth) &&
            HA(j, yA.fur, [eq(xA, eA, yq(0, 0, 0, ...q), 1.2)]));
      }
    }
    function pA(j, xA, eA, yA, tq) {
      const mA = (Nq, Zq) => {
          const Aq = eA.sub(Nq, Zq);
          return (Aq.y * eA.SE + Aq.z * eA.CE) / (JA(Aq.x, Aq.y, Aq.z) || 1);
        },
        bA = mA(xA.chest, xA.pelvis),
        Xq = mA(xA.legFL.hip, xA.legFR.hip);
      mq.map((Nq, Zq) => {
        const Aq = xA[Nq],
          dq = QA(0, Zq < 2 ? -bA : bA) + QA(0, Zq % 2 ? Xq : -Xq),
          Lq = 1 - eA.smooth(dq, 0.68, 0.86),
          nV = eA.project(Aq.paw);
        return (
          (nV.depth += 12),
          {
            i: Zq,
            q: nV,
            w: Lq,
            foot: (EV) => [
              iq(eA.lerpV(Aq.paw, Aq.knee, vA), 6.6 * Lq + EV, eA),
              iq(Aq.paw, 7.2 * Lq + EV, eA),
              iq(Aq.foot, 7 * Lq + EV, eA),
            ],
          }
        );
      })
        .sort((Nq, Zq) => Nq.q.depth - Zq.q.depth)
        .forEach(({ i: Nq, q: Zq, w: Aq, foot: dq }) => {
          Aq < 0.05 ||
            (HA(j, yA.fur, dq(1.3 * Aq)),
            HA(j, yA.tan, dq(0)),
            tq(
              [Zq],
              [eA.BODY, 1, 2, 3, 4].filter((Lq) => Lq !== Nq + 1),
            ));
        });
    }
    const mq = ["legFL", "legFR", "legBL", "legBR"];
    function qV(j, xA, eA, yA, tq) {
      const mA = tq.coat,
        bA = DV(eA),
        Xq = yA.V(0, yA.SE, yA.CE),
        zq = yA.up(xA),
        Nq = 511,
        Zq = (...nq) => nq.reduce((kq, Hq) => kq & ~(1 << Hq), Nq),
        Aq = (nq, kq = 0.5, Hq = 1) => eq(xA, yA, nq, kq, Hq),
        dq = (nq) => {
          if (nq === yA.TAIL)
            return xA.tail.map((G, X) =>
              iq(
                G,
                yA.mix(
                  yA.DIM.tailR0,
                  yA.DIM.tailR1,
                  Math.pow(X / yA.DIM.tailN, 0.9),
                ),
                yA,
              ),
            );
          if (nq === yA.BODY)
            return [0, 0.25, 0.5, 0.75, 1].map((G) => {
              const X = (1 - G) * (1 - G),
                A = 2 * G * (1 - G),
                e = G * G,
                a = (c) => yA.mix(V[c][0], V[c][1], zq);
              return iq(
                yA.spine(xA, G),
                (X * a("pelvis") + A * a("mid") + e * a("chest")) * 0.96,
                yA,
              );
            });
          const kq = xA[mq[nq - 1]],
            Hq = yA.lerpV(kq.hip, kq._front ? xA.chest : xA.pelvis, 0.22),
            o = (G) => kq.knee[G] * 1.7 - (kq.hip[G] + kq.paw[G]) * 0.35,
            Q = yA.V(o("x"), o("y"), o("z")),
            y = aV.ANIMALS[s].body,
            F = kq._front ? y.front[0] : yA.mix(...y.back[0], zq),
            J = kq._front ? y.front[1] : yA.mix(...y.back[1], zq);
          return [0, 0.25, 0.5, 0.75, 1]
            .map((G) =>
              iq(
                yA.bez(Hq, Q, kq.paw, G),
                (1 - G) * (1 - G) * F + 2 * G * (1 - G) * J + G * G * y.paw,
                yA,
              ),
            )
            .concat([iq(kq.foot, 5, yA)]);
        },
        Lq = (nq, kq) => {
          const Hq = Zq(...kq);
          let o = kq.slice(),
            Q = [];
          for (const y of nq)
            if (o.length && yA.depthAt(y.x, y.y, Hq) > y.depth + 1)
              for (const F of o.slice())
                yA.depthAt(y.x, y.y, Zq(F)) > y.depth + 1 &&
                  (Q.push(F), (o = o.filter((J) => J !== F)));
          Q.length && HA(j, mA.fur, ...Q.map(dq));
        },
        nV = [yA.BODY, 1, 2, 3, 4, yA.TAIL],
        SV = (nq) => {
          const kq = yA.mix(0.74, 1, yA.smooth(-nq, -jq, 0.38 - jq));
          nq < jq && HA(j, mA.fur, [Aq(yq(0, 0, 0, ...q), 0, kq)]);
        },
        EV = () => {
          if (!IA) return;
          const nq = xA.tail,
            kq = yA.DIM.tailN,
            Hq = yA.project(nq[kq]);
          if (yA.depthAt(Hq.x, Hq.y, 1 << yA.TAIL) > Hq.depth + 14) return;
          const o = [0.72, 0.8, 0.88, 0.94, 1].map((Q) => {
            const y = qq(kq - 1, Math.floor(Q * kq));
            return yA.lerpV(nq[y], nq[y + 1], Q * kq - y);
          });
          (HA(
            j,
            mA.tan,
            o.map((Q, y) => iq(Q, 4.6 + (0.4 * (y + 1)) / 5, yA)),
          ),
            Lq(o.map(yA.project), [yA.BODY, 1, 2, 3, 4]),
            o.some((Q) => {
              const y = yA.project(Q);
              return yA.depthAt(y.x, y.y, Zq(yA.SKULL)) > y.depth;
            }) && HA(j, mA.fur, [Aq(yq(0, 0, 0, ...q), 1.2)]));
        },
        mV =
          xA.tail[yA.DIM.tailN].z * yA.CE + xA.tail[yA.DIM.tailN].y * yA.SE >
          xA.head.z * yA.CE + xA.head.y * yA.SE;
      (mV || EV(), nA && !mV && FA(j, xA, yA, mA, Lq, !1));
      const AV = [1, -1]
          .map((nq) => {
            const kq = YA(nq, nq > 0 ? eA.earL : eA.earR, tq.hi, yA),
              Hq = xA.headAxes,
              o = (kq.length >> 1) + 1;
            let Q = 0,
              y = 0,
              F = 0;
            for (let G = 0; G < o; G++)
              ((Q += kq[G].x / q[0]),
                (y += kq[G].y / q[1]),
                (F += kq[G].z / q[2]));
            const J =
              yA.dot(
                yA.V(
                  Hq.x.x * Q + Hq.y.x * y + Hq.z.x * F,
                  Hq.x.y * Q + Hq.y.y * y + Hq.z.y * F,
                  Hq.x.z * Q + Hq.y.z * y + Hq.z.z * F,
                ),
                Xq,
              ) /
              l /
              (JA(Q, y, F) || 1);
            return { L: kq, f: J };
          })
          .sort((nq, kq) => nq.f - kq.f),
        oV = (nq) =>
          mA.ear &&
          HA(
            j,
            mA.ear,
            nq.L.map((kq) => Aq(kq, 0.6)),
          ),
        pV = (nq) => {
          if (!mA.ear) return;
          const kq = [],
            Hq = xA.headAxes.z;
          (nq.L.forEach((o, Q) => {
            if (Q % 2 === 0)
              for (const y of [-0.75, 0, 0.75]) {
                const F = yA.project(
                  yA.add(yA.hp(xA, o.x, o.y, o.z), Hq, o.th * y),
                );
                ((F.depth += 2), kq.push(F));
              }
          }),
            Lq(kq, nV));
        },
        Rq = yA.dot(xA.headAxes.z, Xq) / l,
        BV = bA > 0.02 ? vq(bA) : null,
        kV = BV ? Fq(eA, bA) : 0,
        VV = () => {
          const nq = [];
          if (
            (BV &&
              (nq.push([mA.tan, BV], [mA.mouth, oq(bA)]),
              kV > 0.02 && nq.push([mA.tongue, hq(bA, kV)])),
            nq.push([mA.tan, g.slice(1)], [mA.nose, [C]]),
            Rq < -0.1)
          ) {
            const kq = nq.pop(),
              Hq = nq[2] && nq[2][0] === mA.tongue ? nq.splice(2, 1) : [];
            nq.unshift(kq, ...Hq);
          }
          vA &&
            HA(
              j,
              mA.fur,
              g.slice(1).map((kq) => Aq(kq, 2.2)),
              ...(BV ? [[Aq(BV, 2.2)]] : []),
            );
          for (const [kq, Hq] of nq)
            HA(
              j,
              kq,
              Hq.map((o) => Aq(o, kq === mA.tan ? 0.7 : 0.2)),
            );
        },
        xV = () =>
          Lq(
            g
              .slice(1)
              .concat(C)
              .map((nq) => {
                const kq = yA.project(yA.hp(xA, nq.x, nq.y, nq.z));
                return ((kq.depth += nq.r[2] * 0.6), kq);
              }),
            nV,
          ),
        YV = () => {
          WA &&
            Rq < 0.3 &&
            HA(j, mA.fur, [
              Aq(
                yq(0, 0, 0, ...q),
                0,
                yA.mix(0.05, 1, yA.smooth(-Rq, -0.3, 0.12)),
              ),
            ]);
        };
      Rq < 0 && (VV(), WA ? YV() : SV(Rq));
      for (const nq of AV) nq.f < jq && (oV(nq), pV(nq), SV(nq.f));
      (vA && pA(j, xA, yA, mA, Lq),
        EA && Sq(j, xA, yA, mA, Lq, nV),
        Rq >= 0 && (VV(), YV()),
        xV());
      for (const nq of AV)
        nq.f >= jq &&
          (mA.ear === mA.tan &&
            HA(
              j,
              mA.fur,
              nq.L.map((kq) => Aq(kq, 2.4)),
            ),
          oV(nq),
          pV(nq));
      (mV && EV(), nA && mV && FA(j, xA, yA, mA, Lq, !0));
    }
    function uq(j) {
      const xA = QA(0, qq(1, (j.pelvis.y - 12) / 10)),
        eA = xA * xA * (3 - 2 * xA),
        yA = (tq, mA) =>
          Object.assign({}, tq, { y: tq.y - zA * eA, z: tq.z + mA * eA });
      return Object.assign({}, j, {
        pelvis: yA(j.pelvis, -rq),
        chest: yA(j.chest, rq),
        head: yA(j.head, rq),
      });
    }
    function yV(j, xA) {
      for (const mV in Iq) xA.LETTERS[mV] || (xA.LETTERS[mV] = Iq[mV]);
      zA && (j = uq(j));
      const eA = Object.assign({}, j),
        yA = IV(j),
        tq = j.tail,
        mA = QA(0, qq(1, (tq.lift - 0.2) / 0.5)),
        bA = j.root,
        Xq = bA.squash || 1,
        zq = bA.pivotY || 0,
        Nq = 1 / rA(Xq),
        Zq = (mV, AV, oV) =>
          (mV * Nq * VA(bA.roll) + (AV * Xq - zq) * z(bA.roll)) * z(bA.pitch) -
          oV * Nq * VA(bA.pitch) +
          zq,
        Aq = j.pelvis,
        dq = j.chest,
        Lq = j.head,
        nV = aV.ANIMALS[s].headPull,
        SV = QA(0, 8 - qq(Zq(Aq.x, Aq.y, Aq.z), Zq(dq.x, dq.y, dq.z))),
        EV =
          QA(
            Zq(
              xA.mix(dq.x, Lq.x, nV),
              xA.mix(dq.y, Lq.y, nV),
              xA.mix(dq.z, Lq.z, nV),
            ) + SV,
            JA(yA[0] * q[0], yA[1] * q[1], yA[2] * q[2]) * l,
          ) / l;
      return (
        (eA.earL = Object.assign({}, j.earL, { g: yA, floor: EV })),
        (eA.earR = Object.assign({}, j.earR, { g: yA, floor: EV })),
        (eA.tail = Object.assign({}, tq, { curlUp: tq.curlUp + Z * mA })),
        eA
      );
    }
    return {
      kind: "dog",
      head: l,
      mouth: !1,
      ears: YA,
      skull: XA,
      paint: qV,
      pose: yV,
      body: V,
      dim: Object.assign({ skull: q }, t.dim),
      earLoose: !0,
      earMelt: 3,
    };
  }
  const Qq = {
    eye: "#FFE9C6",
    lid: "#2B1509",
    pupil: "#1D0D04",
    mouth: "#701B27",
    tongue: "#F08C91",
    nose: "#17100D",
  };
  if (
    (aV.addAnimal(
      "dog",
      Object.assign(
        tA("dog", {
          HEAD: 0.88,
          SK: [25.2, 21.3, 21],
          BODY: {
            pelvis: [14.2, 18.4],
            mid: [13.6, 18.4],
            chest: [15.6, 17.4],
            neck: [11.6, 13.4],
          },
          SICKLE: 0.45,
          EAR: {
            x: 18.6,
            y: 12.6,
            z: -3,
            len: 27.5,
            flare: 0.16,
            thick: [2.6, 3.5, 4.1, 3.9, 3],
            wide: [6.6, 8.4, 9, 8.5, 5.4],
          },
          UPPER: [
            yq(0, -6.8, 11, 13, 8.4, 9),
            yq(0, -7.2, 20.5, 10.6, 7.6, 8),
            yq(0, -7.4, 27.8, 8.8, 6.4, 6.4),
          ],
          NOSE: yq(0, -3.6, 32.2, 4.4, 3.4, 3.1),
          CORNER: yq(0, -9.2, 18, 5.4, 1.6, 2.6),
          LIP: yq(0, -9.6, 27, 6.9, 2.8, 5),
          JAW: { hy: -8.5, hz: 11, y: -2, z: 14, r: 7.4, lip: 5.6 },
          dim: {
            tailLen: 36,
            tailR0: 5.3,
            tailR1: 3.3,
            eyeAz: 0.44,
            eyeEl: 0.24,
            eyeR: 5.3,
            spinEl: 1.14,
            spinR: 7,
          },
        }),
        {
          scale: 1,
          badge: [25, 55.5, 0.66],
          word: "WOOF",
          coats: {
            dog: Object.assign({}, Qq, {
              label: "Brown dog",
              fur: "#93603C",
              rim: "#56331E",
              ear: "#56331E",
              tan: "#EFCB99",
              spin: [
                [255, 255, 255],
                [84, 48, 25],
              ],
            }),
          },
        },
      ),
    ),
    aV.addAnimal(
      "pug",
      Object.assign(
        tA("pug", {
          HEAD: 0.95,
          SK: [27, 20.8, 19.6],
          BODY: {
            pelvis: [14, 19],
            mid: [14.8, 19.4],
            chest: [17, 18.8],
            neck: [13.6, 15.4],
          },
          TIP: 0,
          LOW: 3,
          SWIRL: 2,
          MASK: !0,
          EAR: {
            x: 20,
            y: 14.6,
            z: -1,
            len: 14,
            flare: 0.45,
            thick: [2.4, 3, 3.2, 3, 2.4],
            wide: [6, 7, 6.6, 5.4, 3.2],
          },
          UPPER: [
            yq(0, -5.8, 9, 13.6, 9, 8.5),
            yq(0, -6.8, 11.8, 15.4, 9.4, 8.6),
            yq(0, -7, 19.6, 11.4, 8, 6.2),
          ],
          NOSE: yq(0, -1.6, 24.8, 4.4, 3, 2.4),
          CORNER: yq(0, -9.6, 13, 6, 1.6, 2.6),
          LIP: yq(0, -9.8, 18.8, 8.4, 2.6, 5),
          JAW: { hy: -9, hz: 6, y: -2, z: 12.4, r: 8.8, lip: 6.8 },
          dim: {
            tailLen: 45,
            tailR0: 5.5,
            tailR1: 5,
            eyeAz: 0.55,
            eyeEl: 0.17,
            eyeR: 5.8,
            spinEl: 1.12,
            spinR: 7,
          },
        }),
        {
          scale: 0.95,
          badge: [25, 55.5, 0.66],
          word: "ARF",
          coats: {
            pug: Object.assign({}, Qq, {
              label: "Pug",
              fur: "#D8C2A0",
              rim: "#46362F",
              tan: "#46362F",
              ear: "#46362F",
              mouth: "#B4384A",
              nose: "#120C0B",
              spin: [
                [255, 255, 255],
                [128, 102, 68],
              ],
            }),
          },
        },
      ),
    ),
    aV.addAnimal(
      "dachshund",
      Object.assign(
        tA("dachshund", {
          HEAD: 0.8,
          SK: [22.2, 19.4, 21.6],
          BODY: {
            pelvis: [12, 16.4],
            mid: [11.6, 16.4],
            chest: [13.4, 15.6],
            neck: [10, 12],
          },
          TIP: 0,
          LOW: 10,
          LONG: 8,
          MARKS: [[0.34, 0.64, 0.18]],
          SOCKS: 0.2,
          EAR: {
            x: 17,
            y: 11.4,
            z: -4,
            len: 31,
            flare: 0.12,
            thick: [2.6, 3.4, 4, 3.8, 3],
            wide: [6, 7.6, 9, 9, 6],
          },
          UPPER: [
            yq(0, -5.8, 11, 11, 8, 9),
            yq(0, -6.8, 25, 8.4, 6.6, 9),
            yq(0, -7.4, 38, 6.6, 5.2, 6),
          ],
          NOSE: yq(0, -4.4, 42.4, 3.9, 3.1, 2.8),
          CORNER: yq(0, -8.6, 21, 4.4, 1.6, 2.6),
          LIP: yq(0, -9, 36, 5.4, 2.4, 5),
          JAW: { hy: -8, hz: 12, y: -2, z: 22, r: 5.8, lip: 4.3 },
          dim: {
            tailLen: 40,
            tailR0: 4.2,
            tailR1: 1.9,
            eyeAz: 0.44,
            eyeEl: 0.26,
            eyeR: 4.9,
            spinEl: 1.14,
            spinR: 6.6,
          },
        }),
        {
          scale: 1,
          badge: [25, 55.5, 0.66],
          word: "WOOF",
          coats: {
            dachshund: Object.assign({}, Qq, {
              label: "Dachshund",
              lid: "#F0CB98",
              fur: "#2D221E",
              rim: "#584336",
              ear: "#584336",
              tan: "#CB8742",
              spin: [
                [255, 255, 255],
                [90, 76, 70],
              ],
            }),
          },
        },
      ),
    ),
    !B)
  )
    return;
  const {
      sin: wA,
      cos: Wq,
      clamp: tV,
      mix: fq,
      ss: Oq,
      frac: wV,
      bump: _q,
      win: iV,
      clone: Tq,
      over: gV,
      seq: uV,
      DEG: cA,
      TAU: lq,
    } = B.tools,
    _A = B.clips,
    SA = (() => {
      const s = B.animal;
      B.animal = "cat";
      const t = [_A.idle.pose(0), _A.sit.pose(0)];
      return ((B.animal = s), t);
    })(),
    ZA = SA[0],
    oA = SA[1],
    GA = (s, t, l, q) => {
      ((s.tail.side += q * wA(l * t)),
        (s.tail.curlSide += q * 1.1 * (wA(l * t - 0.16) + wA(0.16))));
    },
    kA = (s, t, l, q) => {
      s.mouth.open = QA(s.mouth.open, t * (0.5 + 0.1 * wA(q * l)));
    },
    PA = (s, t, l, q = 0) => {
      ((s.earL.splay += t),
        (s.earR.splay += l),
        (s.earL.pitch += q),
        (s.earR.pitch += q));
    },
    Uq = { legFL: 0, legBR: 0.04, legFR: 0.5, legBL: 0.54 };
  function pq(s, t, l, q, V, r) {
    for (const g in Uq) {
      const C = wV(t / l - Uq[g]),
        w = s[g];
      let L,
        P = 0,
        EA = 0;
      if (C < q) L = l * (q / 2 - C);
      else {
        const zA = (C - q) / (1 - q);
        ((L = l * q * (Oq(0, 1, zA) - 0.5)), (P = VA(OA * zA)), (EA = P * P));
      }
      L *= r;
      const Z = w.x,
        IA = w.z;
      ((w.x = Z * z(L) + IA * VA(L)),
        (w.z = IA * z(L) - Z * VA(L)),
        (w.y += V * r * P),
        (w.curl = QA(w.curl, 0.9 * r * EA)));
    }
  }
  function Pq(s, t, l, q, V) {
    if (t <= l || t >= q) return;
    const r = (t - l) / (q - l),
      g = Math.pow(VA(OA * r), 1.2),
      C = wA(V * r),
      w = wA(V * r - 0.17);
    ((s.head.roll += 17 * cA * g * C),
      (s.head.yaw += 14 * cA * g * C),
      (s.chest.roll += 6 * cA * g * wA(V * r - 0.1)),
      (s.pelvis.roll += 5 * cA * g * wA(V * r - 0.22)),
      PA(s, g * (0.55 - 0.5 * w), g * (0.55 + 0.5 * w)),
      (s.tail.side -= 0.3 * g * wA(V * r - 0.3)),
      (s.eyes.open *= 1 - 0.95 * Oq(0, 0.2, r) * (1 - Oq(0.8, 1, r))));
  }
  const wq = gV(ZA, {
    pelvis: { x: 0, y: 11.5, z: -15, roll: 0 },
    chest: { x: 0, y: 12, z: 6, roll: 0 },
    head: {
      x: 3,
      y: 21.8,
      z: 21,
      yaw: 20 * cA,
      pitch: 9 * cA,
      roll: 7 * cA,
    },
    earL: { pitch: 0, splay: 0 },
    earR: { pitch: 0, splay: 0 },
    legFL: { x: 13, y: 0, z: 45, curl: 0 },
    legFR: { x: -9, y: 0, z: 43, curl: 0 },
    legBL: { x: 21, y: 0, z: -9, curl: 0 },
    legBR: { x: -20, y: 0, z: -10, curl: 0 },
    tail: { lift: -8 * cA, side: 66 * cA, curlUp: 0, curlSide: 62 * cA },
    eyes: { open: 0 },
    shadow: { scale: 1.05 },
  });
  function Bq(s) {
    const t = Tq(wq),
      l = 0.5 - 0.5 * Wq(s);
    ((t.root.squash = 1 + 0.035 * l),
      (t.chest.y += 1.4 * l),
      (t.pelvis.y += l),
      (t.head.y += 0.6 * (0.5 - 0.5 * Wq(s - 0.08))));
    const q = _q(s, 0.7, 0.03) + 0.7 * _q(s, 0.77, 0.03);
    return (
      (t.earL.splay += 0.25 * q),
      (t.tail.curlSide += 16 * cA * q),
      (t.fx.zzz = 1),
      (t.fx.phase = s),
      t
    );
  }
  const $q = Bq(0),
    xq = (() => {
      const s = gV(oA, { head: { pitch: 3 * cA } }),
        t = gV(ZA, {
          pelvis: { y: 21, z: -14 },
          chest: { y: 21, z: 11 },
          head: { y: 38, z: 21, yaw: 16 * cA, pitch: 17 * cA },
          tail: { lift: 34 * cA, curlUp: 40 * cA },
        }),
        l = gV($q, {
          pelvis: { y: 13 },
          chest: { y: 13.5, z: 6 },
          head: {
            x: 1,
            y: 33,
            z: 23,
            yaw: 12 * cA,
            pitch: 4 * cA,
            roll: 2 * cA,
          },
          eyes: { open: 0.6 },
          fx: { zzz: 0 },
        }),
        q = gV($q, {
          root: { squash: 0.95 },
          head: { y: 20.5 },
          fx: { zzz: 0 },
        });
      return uV(
        [
          [0, ZA],
          [0.15, s],
          [0.19, s],
          [0.29, t],
          [0.6, t],
          [0.75, l],
          [0.81, gV(l, { head: { y: 32 } })],
          [0.92, q],
          [1, $q],
        ],
        { tail: 0.03, earL: 0.02, earR: 0.02, head: 0.015 },
      );
    })();
  function RA(s) {
    const t = xq(s),
      l = Oq(0.22, 0.68, s) * 0.45 + tV((s - 0.22) / 0.46) * 0.55,
      q = lq * l,
      V = iV(s, 0.21, 0.69, 0.08);
    ((t.root.yaw = q), pq(t, q, lq / 4, 0.56, 8, V));
    const r = (q / lq) * 4;
    return (
      (t.chest.y += 1.2 * V * Wq(2 * r)),
      (t.pelvis.y += 1.1 * V * Wq(2 * r - 0.2)),
      (t.head.y += 1.5 * V * Wq(2 * r - 0.15)),
      (t.pelvis.roll += 4 * cA * V * wA(r)),
      PA(t, 0.12 * V * (1 + Wq(2 * r - 0.3)), 0.12 * V * (1 + Wq(2 * r - 0.3))),
      PA(t, 0.35 * _q(s, 0.91, 0.06), 0.35 * _q(s, 0.91, 0.06)),
      (t.tail.side += 0.3 * iV(s, 0.02, 0.26, 0.06) * wA(s * 14)),
      (t.fx.zzz = Oq(0.93, 1, s)),
      (t.fx.phase = 0),
      t
    );
  }
  const rV = (() => {
    const s = gV($q, {
        head: { y: 30, z: 25, yaw: 10 * cA, pitch: 2 * cA, roll: 8 * cA },
        eyes: { open: 0.6 },
        fx: { zzz: 0 },
      }),
      t = gV(ZA, {
        pelvis: { y: 22, z: -15 },
        chest: { y: 17, z: 7 },
        head: { y: 37, z: 20, pitch: 4 * cA },
        legFL: { z: 24 },
        legFR: { z: 24 },
        eyes: { open: 0.7 },
      }),
      l = gV(ZA, {
        pelvis: { y: 32, z: -18 },
        chest: { y: 13, z: 7 },
        head: { y: 30, z: 20, pitch: -8 * cA },
        legFL: { x: 11, z: 38 },
        legFR: { x: -11, z: 38 },
        legBL: { x: 11, z: -18 },
        legBR: { x: -11, z: -18 },
        tail: { lift: 70 * cA },
        eyes: { open: 0 },
      }),
      q = gV(l, {
        pelvis: { y: 33.5, z: -19 },
        chest: { y: 11.5 },
        head: { y: 28.5, pitch: -15 * cA },
        legFL: { z: 40 },
        legFR: { z: 40 },
        mouth: { open: 0.75 },
      }),
      V = gV(ZA, {
        chest: { y: 30.5, z: 15 },
        head: { y: 54, z: 24 },
        eyes: { open: 0.8 },
      });
    return uV(
      [
        [0, $q],
        [0.13, s],
        [0.2, gV(s, { head: { y: 31, roll: -4 * cA } })],
        [0.34, t],
        [0.46, l],
        [0.59, q],
        [0.72, V],
        [0.92, ZA],
        [1, ZA],
      ],
      { tail: 0.03, earL: 0.02, earR: 0.02 },
    );
  })();
  function lV(s) {
    const t = rV(s);
    return (
      (t.fx.zzz = 1 - Oq(0, 0.09, s)),
      (t.fx.phase = 0),
      (t.legFL.y +=
        4 * _q(s, 0.27, 0.05) + 3 * _q(s, 0.4, 0.05) + 5 * _q(s, 0.66, 0.05)),
      (t.legFR.y +=
        4 * _q(s, 0.31, 0.05) + 3 * _q(s, 0.43, 0.05) + 5 * _q(s, 0.7, 0.05)),
      (t.eyes.open *= 1 - _q(s, 0.17, 0.03)),
      Pq(t, s, 0.71, 0.9, 4),
      (t.tail.side +=
        0.45 * iV(s, 0.46, 0.7, 0.06) * wA(s * 20) +
        0.4 * iV(s, 0.88, 1, 0.05) * wA(s * 20)),
      t
    );
  }
  function RV(s, t, l) {
    const q = l(s, t),
      V = tV(t / 34);
    return (
      (q.head.y += 3.5 - 2 * V),
      (q.head.pitch -= 9 * cA),
      (q.head.roll += 5 * cA * wA(s)),
      (q.pelvis.y += 1.2 * (0.5 - 0.5 * Wq(4 * s))),
      (q.earL.pitch = q.earR.pitch = 0.04),
      (q.earL.splay = q.earR.splay = 0.08 + 0.06 * Wq(4 * s - 0.2)),
      (q.tail.side = 0),
      (q.tail.curlSide = 0),
      GA(q, s, 8, 34 * cA),
      (q.pelvis.x += 1.5 * wA(8 * s - 0.1)),
      kA(q, 1, s, 8),
      q
    );
  }
  function eV(s, t, l, q, V) {
    const r = q / 0.36,
      g = Math.pow(0.5 - 0.5 * Wq(r - 0.02), 0.7),
      C = tV(t),
      w = s.mouth.open,
      L = s.eyes.happy;
    ((s.mouth.open = 0),
      V(s, t * (0.3 + 0.7 * g), l, q),
      (s.mouth.open = fq(
        w,
        C * (0.3 + 0.75 * g) * (0.7 + 0.3 * l),
        Oq(0, 0.3, C),
      )),
      (s.fx.meow = QA(s.fx.meow, C)),
      (s.eyes.happy = QA(L, Oq(0.3, 0.7, C))));
    const P = C * (0.55 + 0.45 * l);
    return (
      (s.head.pitch -= 5 * cA * P * g),
      (s.head.z += 2.5 * P * g),
      (s.chest.y += 1.5 * P * g),
      (s.pelvis.y -= P * g),
      (s.earL.pitch = s.earR.pitch =
        fq((s.earL.pitch + s.earR.pitch) / 2, 0.15, C)),
      (s.earL.splay = s.earR.splay =
        fq(
          (s.earL.splay + s.earR.splay) / 2,
          0.1 + 0.6 * Math.pow(0.5 - 0.5 * Wq(r - 0.2), 0.7),
          C,
        )),
      s
    );
  }
  const MV = B.scream,
    M = B.stretchAt,
    _ = () => (aV.ANIMALS[B.animal] || {}).kind === "dog";
  ((B.scream = (s, t, l, q) => (_() ? eV(s, t, l, q, MV) : MV(s, t, l, q))),
    (B.stretchAt = (s, t) => (_() ? n(RV(s, t, M), "stretch", s) : M(s, t))),
    (B.own.dog = {
      idle(s, t, l) {
        const q = l(s);
        return (
          GA(q, s, 9, 24 * cA),
          (q.head.roll += 12 * cA * iV(s, 0.4, 0.8, 0.09)),
          (q.head.y -= iV(s, 0.4, 0.8, 0.09)),
          (q.pelvis.x += 0.8 * wA(9 * s)),
          q
        );
      },
      walk(s, t, l) {
        const q = l(s);
        GA(q, s, 2, 26 * cA);
        const V = 0.5 + 0.5 * Wq(2 * s - 0.55);
        return (
          (q.earL.pitch = q.earR.pitch = 0.05),
          PA(q, 0.05 + 0.2 * V, 0.05 + 0.2 * V),
          (q.pelvis.roll += 2 * cA * wA(2 * s)),
          q
        );
      },
      run(s, t, l) {
        const q = l(s),
          V = 0.5 + 0.5 * Wq(s - 0.72);
        return (
          (q.earL.pitch = q.earR.pitch = 0.75 - 0.35 * V),
          (q.earL.splay = q.earR.splay = 0.15 + 0.75 * V),
          (q.tail.lift += 12 * cA),
          (q.tail.curlUp += 10 * cA),
          kA(q, 1, s, 1),
          q
        );
      },
      sit(s, t, l) {
        const q = l(s),
          V = iV(s, 0.05, 0.93, 0.05);
        return (
          (q.earR.splay = q.earR.pitch = 0),
          (q.tail.curlSide = -100 * cA),
          (q.tail.side = 128 * cA),
          (q.tail.curlUp = 0),
          GA(q, s, 10, 17 * cA),
          (q.chest.y += 0.5 * V * (0.5 - 0.5 * Wq(16 * s))),
          kA(q, V, s, 16),
          (q.head.pitch -= 4 * cA * V),
          q
        );
      },
      loading(s, t, l) {
        const q = l(s),
          V = iV(s, 0.1, 0.48, 0.08),
          r = iV(s, 0.56, 0.94, 0.08);
        return (
          (q.head.roll += 3 * cA * V - 17 * cA * r),
          (q.head.pitch += 7 * cA),
          (q.head.x += 1.5 * V - 2 * r),
          (q.head.yaw -= 8 * cA * r),
          (q.earL.splay = q.earR.splay = 0),
          PA(
            q,
            0.14 * (_q(s, 0.19, 0.07) + _q(s, 0.65, 0.07)),
            0.14 * (_q(s, 0.19, 0.07) + _q(s, 0.65, 0.07)),
          ),
          (q.tail.curlSide = -100 * cA),
          (q.tail.side = 128 * cA),
          GA(q, s, 5, 13 * cA),
          q
        );
      },
      lieDown: RA,
      sleep: Bq,
      wake: lV,
      purr360(s, t, l) {
        const q = l(s),
          V = iV(s, 0.05, 0.97, 0.09),
          r = 0.5 + 0.5 * Wq(12 * s - 0.2);
        ((q.fx.purr = 0),
          (q.tail.wave = 0),
          (q.tail.curlSide = 0),
          (q.tail.lift = fq(q.tail.lift, 62 * cA, V)),
          (q.tail.curlUp = fq(q.tail.curlUp, 45 * cA, V)),
          (q.tail.side = 0));
        const g = V * wA(12 * s);
        return (
          (q.tail.side += 42 * cA * g),
          (q.tail.curlSide +=
            50 * cA * V * wA(12 * s - 0.15) + ZA.tail.curlSide * (1 - V)),
          (q.pelvis.x += 2.6 * g),
          (q.pelvis.roll -= 6 * cA * g),
          (q.chest.x -= 1.2 * g),
          PA(q, 0.1 * V + 0.4 * V * r, 0.1 * V + 0.4 * V * r),
          kA(q, iV(s, 0.1, 0.92, 0.07), s, 9),
          q
        );
      },
      spinFall(s, t, l) {
        const q = l(s),
          V = iV(s, 0.07, 0.46, 0.06);
        return (
          PA(q, 0.75 * V, 0.75 * V),
          (q.earL.pitch *= 1 - V),
          (q.earR.pitch *= 1 - V),
          kA(q, iV(s, 0.6, 0.87, 0.04), s, 14),
          q
        );
      },
      stretch: (s) => B.stretchAt(s, 0),
      meow: (s) => B.scream(Tq(ZA), B.meowAt(s), 1, s * 1.1),
      roll(s, t, l) {
        const q = l(s),
          V = Math.pow(0.5 + 0.5 * z(lq * s - 130 * cA), 1.5);
        return (
          (q.root.y = 2 * V),
          (q.shadow.scale = 1 - 0.06 * V),
          (q.earL.pitch = q.earR.pitch = 2),
          (q.earL.splay = q.earR.splay = -0.1),
          q
        );
      },
    }));
  const hA = {},
    d = { dog: {} },
    DA = {
      idle: [9, 0.34],
      walk: [2, 0.3],
      run: [2, 0.2],
      sit: [10, 0.36],
      loading: [5, 0.26],
      stretch: [8, 0.5],
      purr360: [12, 0.6, 0.05, 0.97],
      wake: [20, 0.4, 0.46, 1],
      lieDown: [14, 0.3, 0.02, 0.26],
    };
  function n(s, t, l) {
    const q = d[B.animal];
    if (!q) return s;
    if (!q.curl) return (q.trait && q.trait(s, t, l)) || s;
    const V = DA[t],
      r = V ? V[1] * (V[2] == null ? 1 : iV(l, V[2], V[3], 0.06)) : 0,
      g = V ? wA(V[0] * l) * r : 0,
      C = V ? (wA(V[0] * l - 0.12) - (V[2] == null ? wA(-0.12) : 0)) * r : 0;
    return (
      Object.assign(s.tail, {
        lift: q.curl.lift,
        curlUp: q.curl.up,
        side: q.curl.side + g,
        curlSide: q.curl.out + 0.5 * C,
        wave: 0,
        phase: 0,
        ground: 0,
      }),
      (q.trait && q.trait(s, t, l)) || s
    );
  }
  function Y(s, t) {
    d[s] = t;
    const l = B.own.dog,
      q = (B.own[s] = {});
    for (const V of B.names)
      q[V] =
        V === "stretch"
          ? l.stretch
          : V === "meow"
            ? (r) =>
                B.scream(
                  q.idle(0, 0, () => Tq(ZA)),
                  B.meowAt(r),
                  1,
                  r * 1.1,
                )
            : (r, g, C) => n(l[V] ? l[V](r, g, C) : C(r, g), V, r);
  }
  (Y("pug", {
    curl: { lift: 0.05, up: 5.5, side: 0, out: 0.12 },
    trait(s, t, l) {
      if (
        ((t === "sit" || t === "loading") &&
          ((s.tail.lift = 0), (s.tail.curlUp = 4.4)),
        t === "roll" && ((s.tail.lift = 1.4), (s.tail.curlUp = 6)),
        t === "sit" &&
          (s.head.roll +=
            17 * cA * iV(l, 0.2, 0.44, 0.05) -
            15 * cA * iV(l, 0.58, 0.8, 0.05)),
        t === "walk" || t === "run")
      ) {
        const q = wA(l - 0.1) * (t === "walk" ? 1 : 0.5);
        ((s.pelvis.roll += 6 * cA * q),
          (s.pelvis.x += 1.6 * q),
          (s.chest.roll += 4 * cA * q));
      }
    },
  }),
    Y("dachshund", {
      trait(s, t, l) {
        if (t === "idle") {
          const q = iV(l, 0.28, 0.92, 0.25);
          ((s.head.roll -= 12 * cA * q),
            (s.head.y -= 7 * q),
            (s.head.z += 2 * q),
            (s.head.pitch += cA * q * (17 + 4 * wA(9 * l))),
            (s.head.yaw += 14 * cA * q * wA(4 * l)));
        }
        if (t === "roll") {
          for (const q of ["pelvis", "chest", "head"])
            ((s[q].y += 10), (s[q].z += q === "pelvis" ? 8 : -8));
          ((s.head.z -= 4), (s.head.pitch += 0.25));
        }
      },
    }));
})(engine);
(function (UA) {
  "use strict";
  const Kq = typeof require < "u",
    aV = UA.CatRig || (Kq ? require("./rig.js") : null),
    B = UA.CatClips || (Kq ? require("./clips.js") : null),
    {
      sin: VA,
      cos: z,
      sqrt: rA,
      max: aq,
      min: qq,
      abs: QA,
      PI: lA,
      hypot: $A,
    } = Math,
    JA = lA * 2,
    OA = B.tools,
    {
      clamp: jA,
      mix: Gq,
      ss: Iq,
      bump: IV,
      win: yq,
      clone: DV,
      over: Fq,
      add: gq,
      seq: Eq,
      DEG: fA,
    } = OA,
    eq = {
      head: 0.92,
      skull: [24.5, 20.5, 21],
      cheek: [12, 10, 11],
      cx: 15,
      cy: -8.5,
      cz: 6,
      bodyR: 18,
      earX: 19,
      earY: 16,
      earR: 7.2,
      bz: 0.55,
      hy: 0.62,
      hz: 0.6,
      hz0: 4,
      by: 10.5,
      tl: -40,
      tlen: 11.5,
      tr: [3, 2.6],
    };
  function iq(M, _, hA) {
    const d = { x: 0, y: M.SE, z: M.CE },
      DA = M.nrm(M.V(...hA.map((l) => M.dot(l, d) / M.dot(l, l)))),
      n = M.nrm(M.cross(QA(DA.y) < 0.9 ? M.V(0, 1, 0) : M.V(1, 0, 0), DA)),
      Y = M.cross(DA, n),
      s = M.project(_),
      t = hA.map(M.project);
    return {
      q: DA,
      e1: n,
      e2: Y,
      at: (l, q, V) => [
        s.x + t[0].x * l + t[1].x * q + t[2].x * V,
        s.y + t[0].y * l + t[1].y * q + t[2].y * V,
      ],
      depth: s.depth,
      rim(l) {
        const q = z(l),
          V = VA(l);
        return this.at(n.x * q + Y.x * V, n.y * q + Y.y * V, n.z * q + Y.z * V);
      },
    };
  }
  const cq = (M, _) => {
      (_.forEach((hA, d) =>
        d ? M.lineTo(hA[0], hA[1]) : M.moveTo(hA[0], hA[1]),
      ),
        M.closePath());
    },
    HA = (M, _, hA, d, DA) => {
      const n = $A(d.x - _.x, d.y - _.y),
        Y = Math.atan2(d.y - _.y, d.x - _.x),
        s = Math.acos(aq(-1, qq(1, (hA - DA) / aq(n, 0.001))));
      if (n <= QA(hA - DA)) {
        const [t, l] = hA > DA ? [_, hA] : [d, DA];
        (M.moveTo(t.x + l, t.y), M.arc(t.x, t.y, l, 0, JA));
        return;
      }
      (M.arc(_.x, _.y, hA, Y + s, Y - s + JA),
        M.arc(d.x, d.y, DA, Y - s, Y + s),
        M.closePath());
    },
    LA = (M, _, hA = 28) =>
      cq(
        M,
        Array.from({ length: hA }, (d, DA) => _.rim((DA / hA) * JA)),
      );
  function tA(M, _, hA, d, DA, n, Y = 24) {
    d = _.nrm(d);
    const s = hA.q,
      t = _.dot(d, s),
      l = rA(1 - DA * DA),
      q = _.sub(s, _.V(d.x * t, d.y * t, d.z * t)),
      V = _.len(q),
      r = _.nrm(q, QA(d.y) < 0.9 ? _.nrm(_.V(d.z, 0, -d.x)) : _.V(1, 0, 0)),
      g = _.cross(d, r),
      C = V < 1e-5 ? (t > 0 ? -2 : 2) : (-DA * t) / (l * V);
    if (C >= 1 && t < DA) return;
    const w = [],
      L = C >= 1 ? 0 : C <= -1 ? lA : Math.acos(C),
      P = (EA) => {
        const Z = l * z(EA),
          IA = l * VA(EA);
        return _.V(
          d.x * DA + r.x * Z + g.x * IA,
          d.y * DA + r.y * Z + g.y * IA,
          d.z * DA + r.z * Z + g.z * IA,
        );
      };
    if (((M.fillStyle = n), M.beginPath(), !L)) LA(M, hA, 40);
    else {
      const EA = aq(6, Math.ceil((Y * L) / lA));
      for (let Z = 0; Z <= EA; Z++) {
        const IA = P(L * ((2 * Z) / EA - 1));
        w.push(hA.at(IA.x, IA.y, IA.z));
      }
      if (L < lA) {
        const Z = P(L),
          IA = Math.atan2(_.dot(Z, hA.e2), _.dot(Z, hA.e1)),
          zA = Math.atan2(_.dot(d, hA.e2), _.dot(d, hA.e1)) - IA,
          rq = Math.atan2(VA(zA), z(zA)),
          nA = Math.ceil(QA(rq) * 6);
        for (let vA = 1; vA < 2 * nA; vA++) w.push(hA.rim(IA + (rq * vA) / nA));
      }
      cq(M, w);
    }
    M.fill();
  }
  const Qq = (() => {
    const M = (l) => {
        const q = $A(...l);
        return l.map((V) => V / q);
      },
      _ = (l, q) => l[0] * q[0] + l[1] * q[1] + l[2] * q[2],
      d = [],
      DA = [
        [M([0.62, -0.5, 0.62]), 0.79],
        [M([-0.62, -0.5, 0.62]), 0.79],
        [M([0, -0.6, 1]), 0.82],
      ],
      n = M([0, -0.62, 1]),
      Y = [1, 0, 0],
      s = [0, n[2], -n[1]],
      t = (l, q) =>
        [0, 1, 2].map(
          (V) => n[V] * z(q) + (Y[V] * z(l) + s[V] * VA(l)) * VA(q),
        );
    for (let l = 0; l < 64; l++) {
      let q = 1.6;
      for (; q > 0.1 && !DA.some(([V, r]) => _(t((l / 64) * JA, q), V) > r); )
        q -= 0.005;
      d.push(q);
    }
    for (let l = 0; l < 5; l++) {
      const q = d.slice();
      for (let V = 0; V < 64; V++)
        d[V] = (q[(V + 64 - 1) % 64] + 2 * q[V] + q[(V + 1) % 64]) / 4;
    }
    return d.map((l, q) => {
      const V = t((q / 64) * JA, l);
      return { x: V[0], y: V[1], z: V[2] };
    });
  })();
  function wA(M, _, hA, d) {
    const DA = Qq,
      n = DA.length,
      Y = DA.map((g) => _.dot(g, hA.q));
    let s = 0;
    for (; s < n && Y[s] > 0; ) s++;
    if (s < n) {
      let g = 0;
      for (; g < n && Y[(s + g) % n] <= 0; ) g++;
      if (g === n) return;
    }
    const t = [],
      l = (g, C) => {
        const w = Y[g] / (Y[g] - Y[C]),
          L = _.lerpV(DA[g], DA[C], w);
        return Math.atan2(_.dot(L, hA.e2), _.dot(L, hA.e1));
      };
    let q = null,
      V = null;
    const r = (g, C) => {
      let w = (C - g) % JA;
      (w < 0 && (w += JA), w > lA * 1.5 && (w -= JA));
      const L = Math.ceil(QA(w) * 6);
      for (let P = 1; P < L; P++) t.push(hA.rim(g + (w * P) / L));
    };
    for (let g = 0; g < n; g++) {
      const C = (s + g) % n,
        w = (C + 1) % n;
      if (
        (Y[C] > 0 && t.push(hA.at(DA[C].x, DA[C].y, DA[C].z)),
        Y[C] > 0 != Y[w] > 0)
      ) {
        const L = l(C, w);
        (Y[w] > 0 ? (q != null ? r(q, L) : (V = L)) : (q = L),
          t.push(hA.rim(L)));
      }
    }
    (q != null && V != null && r(q, V),
      (M.fillStyle = d),
      M.beginPath(),
      cq(M, t),
      M.fill());
  }
  const Wq = (M, _) => ({ x: M.x * _, y: M.y * _, z: M.z * _ }),
    tV = (M) => {
      const _ = (M.ham || {}).cheek || 0;
      return {
        x: eq.cx + 2.5 * _,
        y: eq.cy,
        z: eq.cz,
        r: [eq.cheek[0] + 3.4 * _, eq.cheek[1] + 2.6 * _, eq.cheek[2] + 2 * _],
      };
    };
  function fq(M) {
    const _ = tV(M);
    return [[Object.assign({}, _), Object.assign({}, _, { x: -_.x })]];
  }
  const Oq = (M, _) => {
    const hA = -jA(_.pitch, -0.5, 1.7) * 0.8,
      d = -0.52 - 0.5 * jA(_.splay, -0.6, 1),
      DA = eq.earR,
      n = eq.earX - 4,
      Y = eq.earY - 5,
      s = -2,
      t = DA * 0.95 * z(hA),
      l = DA * 0.95 * VA(hA);
    return {
      x: M * (n - t * VA(d)),
      y: Y + t * z(d),
      z: s + l,
      a: hA,
      b: M * d,
      r: DA,
    };
  };
  function wV(M, _) {
    const hA = Oq(M, _),
      d = [];
    for (let DA = 0; DA < 3; DA++) {
      const n = 1 - DA * 0.18;
      d.push({
        x: hA.x * n + M * (eq.earX - 6) * (1 - n),
        y: hA.y * n + (eq.earY - 7) * (1 - n),
        z: hA.z * n - 2 * (1 - n),
        hw: hA.r,
        hh: hA.r,
        th: hA.r,
        a: hA.a,
        b: hA.b,
      });
    }
    return d;
  }
  const _q = {
    S: [
      7,
      [
        [6.9, 1.6],
        [5.4, 0.1],
        [2.6, -0.1],
        [0.5, 1.7],
        [1.1, 3.9],
        [3.6, 5],
        [6.1, 6.3],
        [6.6, 8.3],
        [4.7, 10],
        [2, 10],
        [-0.2, 8.3],
      ],
    ],
    Q: [
      10.2,
      [
        [5.4, -0.2],
        [2.3, 0.4],
        [0.3, 2.8],
        [0, 6],
        [1.5, 9],
        [4.4, 10.2],
        [7.4, 9],
        [9.1, 6.2],
        [9, 3],
        [7.1, 0.6],
        [4.2, -0.1],
      ],
      [
        [5.4, 6.9],
        [9.8, 10.9],
      ],
    ],
    U: [
      8.4,
      [
        [0.1, -0.2],
        [0, 4.2],
        [0.5, 7.6],
        [1.9, 9.6],
        [4.1, 10.2],
        [6.3, 9.6],
        [7.8, 7.5],
        [8.2, 4],
        [8.3, -0.4],
      ],
    ],
    A: [
      8.8,
      [
        [-0.2, 10.2],
        [4.3, -0.4],
        [8.9, 10],
      ],
      [
        [1.7, 6.8],
        [7.2, 6.5],
      ],
    ],
    K: [
      7.4,
      [
        [0.4, -0.3],
        [0.2, 10.2],
      ],
      [
        [7, -0.2],
        [0.6, 5.6],
      ],
      [
        [2.5, 4.2],
        [7.6, 10.2],
      ],
    ],
  };
  function iV(M, _) {
    for (const g in _q) _.LETTERS[g] || (_.LETTERS[g] = _q[g]);
    M = DV(M);
    const hA = M.pelvis,
      d = M.chest,
      DA = M.head,
      n = DA.x - d.x,
      Y = DA.y - d.y,
      s = DA.z - d.z,
      t = d.y - hA.y;
    ((hA.y = eq.by + 1 + 0.36 * hA.y),
      (d.y = hA.y - 1 + 0.62 * t),
      (hA.z *= eq.bz),
      (d.z *= eq.bz),
      (DA.x = d.x + 0.75 * n),
      (DA.y = d.y + eq.hy * Y),
      (DA.z = d.z + eq.hz * s + eq.hz0));
    const l = M.legFL,
      q = M.legFR,
      V = Iq(0, 34, qq(l.y, q.y)) * Iq(28, 38, qq(l.z, q.z));
    ((d.y += 11 * V), (d.z += 4 * V), (DA.y += 11 * V), (DA.z += 3 * V));
    for (const g of [M.legBL, M.legBR]) g.y > 0 && (g.y *= 0.5);
    const r = M.eyes.open;
    return (
      (M.eyes.open =
        r < 0.42 ? 0.1 * r : Gq(0.042, aq(r, 0.6), Iq(0.42, 0.5, r))),
      (M.ham = {
        cheek: jA(
          aq(
            M.tail.wave,
            M.spinner.alpha * (0.72 + 0.28 * OA.sin(M.spinner.phase)),
          ),
        ),
        nose: VA(M.tail.phase),
      }),
      (M.tail = Object.assign(M.tail, {
        lift: Gq(180, Gq(eq.tl, 35, Iq(4, 16, t)), jA(M.tail.ground)) * fA,
        curlUp: 0.6,
        side: 0.4 * jA(M.tail.side, -0.6, 0.6),
        curlSide: 0,
        wave: 0,
        phase: 0,
      })),
      M
    );
  }
  function Tq(M, _, hA, d, DA) {
    const n = hA.headAxes,
      Y = [n.x, n.y, n.z].map(_.project),
      s = _.project(_.hp(hA, 0, d.y * DA, d.z * DA)),
      t = Y[0].x * d.x * DA,
      l = Y[0].y * d.x * DA,
      q = [];
    for (let V = 0; V < 40; V++) {
      const r = (V / 40) * JA,
        g = z(r),
        C = VA(r),
        w = Y.map((IA, zA) => (IA.x * g + IA.y * C) * d.r[zA] * DA),
        L = $A(...w) || 1,
        P = t * g + l * C > 0 ? 1 : -1;
      let EA = s.x + P * t,
        Z = s.y + P * l;
      (Y.forEach((IA, zA) => {
        ((EA += (IA.x * d.r[zA] * DA * w[zA]) / L),
          (Z += (IA.y * d.r[zA] * DA * w[zA]) / L));
      }),
        q.push([EA, Z]));
    }
    cq(M, q);
  }
  function gV(M, _, hA, d, { coat: DA }) {
    const { V: n, project: Y, smooth: s } = d,
      t = _.headAxes,
      l = d.DIM.skull,
      q = Y(_.head).depth,
      V = d.nrm(d.sub(_.chest, _.pelvis), n(0, 1, 0)),
      r = d.back(_),
      g = d.cross(r, V),
      C = d.len(d.sub(_.chest, _.pelvis)) / 2,
      w = eq.bodyR + 1.5,
      L = d.up(_),
      P = iq(d, d.lerpV(_.pelvis, _.chest, 0.5), [
        Wq(g, w),
        Wq(r, w),
        Wq(V, C + w),
      ]),
      EA = ["legFL", "legFR", "legBL", "legBR"]
        .map((vA) => {
          const WA = _[vA],
            jq = Y(WA._front ? d.lerpV(WA.hip, _.chest, 0.22) : WA.knee),
            YA = Y(WA.paw),
            vq = WA.dir,
            hq = d.nrm(d.cross(n(0, 1, 0), vq), n(1, 0, 0)),
            oq = iq(d, WA.foot, [
              Wq(hq, 5.4),
              Wq(d.cross(vq, hq), 4.8),
              Wq(vq, 7.2),
            ]),
            XA = Y(WA.foot),
            Sq = WA._front ? s(WA.paw.y - hA.root.y, 12, 26) : 1,
            FA = s(oq.depth - P.depth, -7, -1),
            pA = qq(FA, s(oq.depth - q, 3, 9)),
            mq = (uq) => {
              uq > 0 &&
                Sq > 0 &&
                ((M.fillStyle = DA.fur),
                M.beginPath(),
                WA._front
                  ? HA(M, jq, 5 * Sq * uq, YA, 4.6 * Sq * uq)
                  : HA(M, jq, 8.2 * uq, YA, 5 * uq),
                M.fill());
            },
            qV = (uq) => {
              uq <= 0 ||
                ((M.fillStyle = DA.pink),
                M.beginPath(),
                cq(
                  M,
                  Array.from({ length: 20 }, (yV, j) => {
                    const xA = oq.rim((j / 20) * JA);
                    return [
                      XA.x + (xA[0] - XA.x) * uq,
                      XA.y + (xA[1] - XA.y) * uq,
                    ];
                  }),
                ),
                M.fill());
            };
          return {
            depth: oq.depth,
            overBody: FA,
            overHead: pA,
            fur: mq,
            paw: qV,
          };
        })
        .sort((vA, WA) => vA.depth - WA.depth),
      Z = (vA) => {
        for (const WA of EA) WA.fur(vA(WA));
        for (const WA of EA) WA.paw(vA(WA));
      },
      IA = tV(hA),
      zA = iq(d, _.head, [
        Wq(t.x, l[0] * 1.14),
        Wq(t.y, l[1] * 1.06),
        Wq(t.z, l[2] * 1.05),
      ]),
      rq = (vA) => {
        vA <= 0 ||
          (M.save(),
          M.beginPath(),
          d.lump(M, _, 0, 0, 0, l[0] * vA, l[1] * vA, l[2] * vA),
          Tq(M, d, _, IA, vA),
          (M.fillStyle = DA.fur),
          M.fill(),
          M.clip(),
          wA(M, d, zA, DA.cream),
          M.restore());
      },
      nA = s(q - P.depth, -8, 0);
    (Z((vA) => (vA.overBody < 1 ? 1 : 0)),
      nA < 1 && rq(1),
      (M.fillStyle = DA.fur),
      M.beginPath(),
      LA(M, P),
      M.fill(),
      tA(M, d, P, n(0, -1, Gq(0.35, 0.1, L)), Gq(0.56, 0.42, L), DA.cream),
      Z((vA) => (vA.overHead < 1 ? vA.overBody : 0)),
      rq(nA));
    for (const vA of [1, -1]) {
      const WA = Oq(vA, vA > 0 ? hA.earL : hA.earR),
        jq = z(WA.a),
        YA = VA(WA.a),
        vq = z(WA.b),
        hq = VA(WA.b),
        oq = (pA, mq, qV) => {
          const uq = mq * jq - qV * YA,
            yV = mq * YA + qV * jq,
            j = pA * vq - uq * hq,
            xA = pA * hq + uq * vq;
          return n(
            t.x.x * j + t.y.x * xA + t.z.x * yV,
            t.x.y * j + t.y.y * xA + t.z.y * yV,
            t.x.z * j + t.y.z * xA + t.z.z * yV,
          );
        },
        XA = iq(d, d.hp(_, WA.x, WA.y, WA.z), [
          oq(WA.r, 0, 0),
          oq(0, WA.r, 0),
          oq(0, 0, WA.r),
        ]),
        Sq = Y((vA > 0 ? _.earL : _.earR).tip),
        FA =
          s(
            Sq.depth +
              WA.r -
              d.depthAt(
                Sq.x,
                Sq.y,
                (1 << d.EARL) | (1 << d.EARR) | (1 << d.SKULL),
              ),
            2,
            7,
          ) * s(XA.depth - q, -16, -9);
      FA <= 0 ||
        tA(M, d, XA, n(vA * 0.6, 0.05, 1), Gq(1, 0.72, FA), DA.pink, 16);
    }
    for (const vA of EA) vA.fur(vA.overHead ** 4);
    for (const vA of EA) vA.paw(vA.overHead);
  }
  function uV(M, _, hA, d, { hi: DA, coat: n }) {
    const Y = jA(hA.mouth.open, 0, 1.15),
      s = M.globalAlpha,
      t = (hA.ham || {}).nose || 0,
      l = d.decal(_, 0, -0.2, 0.4),
      q = d.smooth(l(0, 0).f, 0.05, 0.22);
    if (q <= 0) return;
    M.globalAlpha = s * q;
    const V = (r, g) => {
      const C = r.map((w) => l(w[0], w[1])).filter((w) => w.ok);
      C.length < 3 ||
        ((M.fillStyle = g),
        M.beginPath(),
        cq(
          M,
          C.map((w) => [w.u, w.v]),
        ),
        M.fill());
    };
    if (Y > 0.03) {
      const r = Gq(2, 6, rA(qq(1, Y))),
        g = 10.5 * Y,
        C = -3.2;
      V(
        Array.from({ length: 24 }, (L, P) => {
          const EA = (P / 24) * JA,
            Z = VA(EA);
          return [
            z(EA) * r * (Z > 0 ? 1 : 1 - 0.12 * Z * Z),
            C + Z * (Z > 0 ? 1.6 : g),
          ];
        }),
        n.mouth,
      );
      const w = 3.4 * qq(1, Y * 1.5);
      V(
        [
          [-2.3, C + 1.4],
          [2.3, C + 1.4],
          [2, C - w],
          [-2, C - w],
        ],
        "#FFFFFF",
      );
    }
    V(
      Array.from({ length: 16 }, (r, g) => {
        const C = (g / 16) * JA,
          w = VA(C);
        return [
          z(C) * (2.7 + 0.25 * t) * (w < 0 ? 1 + 0.45 * w : 1),
          0.7 * t + w * (w > 0 ? 1.5 : 2.1),
        ];
      }),
      n.nose,
    );
  }
  aV.addAnimal("hamster", {
    coats: {
      hamster: {
        label: "Golden hamster",
        fur: "#EDBB72",
        rim: "#D99F52",
        eye: "#FFF6E2",
        lid: "#5A3512",
        pupil: "#1D0D04",
        spin: [
          [255, 255, 255],
          [176, 112, 42],
        ],
        mouth: "#7A1E2A",
        cream: "#FFF3DC",
        pink: "#F2A79B",
        nose: "#D9695F",
      },
    },
    dim: {
      skull: eq.skull,
      thigh: 9,
      shin: 8.5,
      upper: 10,
      fore: 10,
      tailN: 12,
      tailLen: eq.tlen,
      tailR0: eq.tr[0],
      tailR1: eq.tr[1],
      eyeAz: 0.45,
      eyeEl: 0.16,
      eyeR: 5.7,
      eyeW: 1.5,
      spinEl: 0.92,
      spinR: 6.6,
      spokeL: 4.8,
      spokeW: 3.1,
    },
    head: eq.head,
    headPull: 1,
    scale: 0.94,
    badge: [23, 52, 0.68],
    body: {
      pelvis: [eq.bodyR + 2, eq.bodyR + 2.5],
      mid: [eq.bodyR + 1, eq.bodyR + 1],
      chest: [eq.bodyR - 1.5, eq.bodyR - 1],
      neck: [eq.bodyR - 2, eq.bodyR - 0.5],
      front: [6.4, 5.4],
      back: [
        [8, 10],
        [6.6, 8],
      ],
      paw: 4.5,
      foot: [4.2, 6.4, 4.8],
    },
    earMelt: 3,
    earLoose: !0,
    word: "SQUEAK",
    mouth: !1,
    skull: fq,
    ears: wV,
    pose: iV,
    paint: gV,
    face: uV,
  });
  const cA = (M, _, hA, d, DA) => (
      (M.tail.phase =
        1.5 *
        yq(_, hA, d, (d - hA) * 0.25) *
        OA.sin((DA * (_ - hA)) / (d - hA))),
      M
    ),
    lq = (M, _, hA) => {
      if (hA)
        for (const d in _) for (const DA in _[d]) M[d][DA] += _[d][DA] * hA;
      return M;
    },
    _A = (M, _) => {
      const hA = {};
      for (const d in M) {
        hA[d] = {};
        for (const DA in M[d]) hA[d][DA] = M[d][DA] - _[d][DA];
      }
      return hA;
    },
    SA = (M) => {
      const _ = B.animal;
      B.animal = "cat";
      const hA = B.clips[M].pose(0);
      return ((B.animal = _), hA);
    },
    ZA = (M) => (
      gq(M, {
        pelvis: { y: 2 },
        chest: { y: 6 },
        head: { y: 5, roll: -0.05 },
      }),
      Object.assign(M.legFL, { x: 5.4, y: 21, z: 20.5, curl: 0.4 }),
      Object.assign(M.legFR, { x: -5.4, y: 21, z: 20.5, curl: 0.4 }),
      M
    ),
    oA = (M, _, hA) => {
      const d = cA(hA(M), M, 0.08, 0.26, 5);
      return (
        M > 0.6 && cA(d, M, 0.76, 0.96, 6),
        (d.tail.wave =
          0.75 * yq(M, 0.36, 0.72, 0.08) * (0.85 + 0.15 * OA.cos(8 * M))),
        d
      );
    },
    GA = (M, _, hA) => {
      const d = cA(ZA(hA(M)), M, 0.06, 0.34, 9);
      M > 0.5 && cA(d, M, 0.62, 0.94, 10);
      const DA = yq(M, 0.62, 0.94, 0.08) * OA.sin(5 * M),
        n = yq(M, 0.08, 0.36, 0.08);
      return (
        (d.legFL.y += 1.5 * DA),
        (d.legFR.y -= 1.5 * DA),
        (d.head.y += 1.5 * n),
        (d.head.pitch -= 7 * fA * n),
        d
      );
    },
    kA = (M, _, hA) => {
      const d = ZA(hA(M)),
        DA = OA.sin(4 * M);
      return (
        (d.legFL.y += 0.8 * DA),
        (d.legFR.y += 0.8 * DA),
        (d.head.y += 0.5 * DA),
        cA(d, M, 0, 1, 16)
      );
    },
    PA = (M) => (
      Object.assign(M.pelvis, { x: 2, y: 22, z: -7 }),
      Object.assign(M.chest, { x: 0, y: 19, z: 3 }),
      Object.assign(M.head, {
        x: 3,
        y: 8,
        z: 7,
        yaw: 38 * fA,
        pitch: 20 * fA,
        roll: 8 * fA,
      }),
      Object.assign(M.legFL, { x: 12, z: 6, curl: 0 }),
      Object.assign(M.legFR, { x: -5, z: 9, curl: 0 }),
      (M.tail.ground = 0),
      Object.assign(M.legBL, { x: 11, z: 2 }),
      Object.assign(M.legBR, { x: -9, z: -6 }),
      M
    ),
    Uq = (M, _, hA) => {
      const d = hA(M),
        DA = 0.5 - 0.5 * OA.cos(M);
      return (
        PA(d),
        (d.pelvis.y += 3 * DA),
        (d.chest.y += 3 * DA),
        (d.head.y += 1.2 * DA),
        d
      );
    },
    pq = _A(PA(SA("sleep")), SA("sleep")),
    Pq = _A(ZA(SA("sit")), SA("sit")),
    wq = (M, _, hA) =>
      lq(
        lq(hA(M), Pq, Iq(0.05, 0.24, M) * (1 - Iq(0.36, 0.56, M))),
        pq,
        Iq(0.56, 0.9, M),
      ),
    Bq = (M, _, hA) => lq(hA(M), pq, 1 - Iq(0.06, 0.32, M)),
    $q = (M, _, hA) => {
      const d = hA(M);
      return (
        (d.pelvis.x += 1.2 * OA.cos(M - 0.31)),
        (d.pelvis.y += 1.6 * OA.cos(4 * M)),
        (d.chest.y += 1.6 * OA.cos(4 * M - 0.3)),
        (d.head.y -= 1.5),
        d
      );
    },
    xq = (M, _, hA) => {
      const d = hA(M),
        DA = 0.35;
      for (const Y of ["pelvis", "chest", "head"])
        for (const s of ["y", "z"])
          d[Y][s] = Gq(
            {
              pelvis: { y: 27, z: -16.5 },
              chest: { y: 26, z: 15 },
              head: { y: 46, z: 29 },
            }[Y][s],
            d[Y][s],
            DA,
          );
      const n = 1.6 * OA.cos(4 * M);
      return (
        (d.pelvis.y += n),
        (d.chest.y += n),
        (d.head.y += 0.6 * n),
        (d.earL.pitch += 0.2),
        (d.earR.pitch += 0.2),
        d
      );
    },
    RA = (M) => Math.atan2(VA(M), z(M)),
    rV = (() => {
      const M = SA("idle"),
        _ = ZA(
          Fq(SA("sit"), {
            head: { x: 0, z: 13, yaw: 0, roll: 0, pitch: 6 * fA },
            legBL: { x: 13, z: 8 },
            legBR: { x: -13, z: 8 },
            tail: M.tail,
          }),
        ),
        hA = Fq(M, {
          pelvis: { y: 20 },
          chest: { y: 24 },
          head: { y: 44 },
        });
      return Eq([
        [0, M],
        [0.06, hA],
        [0.2, _],
        [0.84, _],
        [1, M],
      ]);
    })(),
    lV = (M, _, hA) => {
      const d = rV(M),
        DA = hA(M),
        n = -0.9 * RA(_ ?? -lA / 4),
        Y = yq(M, 0.2, 0.86, 0.08),
        s = (6 * (M - 0.2)) / 0.66;
      d.root.yaw = n * Iq(0.06, 0.2, M) * (1 - Iq(0.86, 0.98, M));
      const t = (IV(M, 0.13, 0.07) + IV(M, 0.92, 0.06)) * qq(1, 0.35 + QA(n));
      ((d.root.y = 9 * t), (d.shadow.scale = 1 - 0.1 * t));
      for (const l of [1, -1]) {
        const q = l > 0 ? d.legFL : d.legFR,
          V = OA.sin(s + (l > 0 ? 0 : 0.08));
        ((q.x += l * (7.5 - 1.5 * V) * Y),
          (q.y += (10 + 6 * V) * Y),
          (q.z += (8 + 2 * V) * Y),
          (q.curl = Gq(q.curl, 0.3, Y)));
      }
      return (
        (d.head.pitch += (7 + 6 * OA.sin(s - 0.1)) * fA * Y),
        (d.head.roll = 5 * fA * Y * OA.sin(s / 2)),
        (d.head.y -= 1.5 * Y * OA.sin(s)),
        (d.eyes.happy = DA.eyes.happy),
        Object.assign(d.fx, DA.fx),
        d
      );
    },
    RV = Fq(SA("roll"), {
      root: { pivotY: 20.5, pitch: 0, y: 0 },
      pelvis: { y: 26, z: -2 },
      chest: { y: 26, z: 2 },
      head: { y: 20, z: 3, pitch: 20 * fA },
      earL: { pitch: 1.5, splay: 0 },
      earR: { pitch: 1.5, splay: 0 },
      shadow: { scale: 1 },
      legFL: { x: 7.5, y: 10, z: 11 },
      legFR: { x: -7.5, y: 10, z: 11 },
      legBL: { x: 10, y: 8, z: -3 },
      legBR: { x: -10, y: 8, z: -3 },
    }),
    eV = (M) => {
      const _ = DV(RV);
      return ((_.root.pitch = JA * M), _);
    },
    MV = (M, _, hA) => {
      const d = hA(M),
        DA = Iq(0.5, 0.57, M) * (1 - Iq(0.86, 0.91, M));
      ((d.root.pivotY = 20.5 * Iq(0, 0.05, M) * (1 - Iq(0.95, 1, M))),
        (d.root.y *= 1 - DA),
        (d.tail.ground = 1 - DA));
      for (const n of ["legFL", "legFR", "legBL", "legBR"]) {
        const Y = d[n];
        ((Y.y = Y.y < 0 ? 0.45 * Y.y : Y.y),
          (Y.x *= 1 - 0.35 * DA),
          (Y.z *= 1 - 0.2 * DA));
      }
      return d;
    };
  ((B.own.hamster = {
    idle: oA,
    walk: $q,
    run: xq,
    sit: GA,
    loading: kA,
    lieDown: wq,
    sleep: Uq,
    wake: Bq,
    purr360: lV,
    roll: eV,
    spinFall: MV,
  }),
    typeof module < "u" && (module.exports = UA.CatRig));
})(engine);
(function (UA) {
  "use strict";
  const Kq = typeof require < "u",
    aV = UA.CatRig || (Kq ? require("./rig.js") : null),
    B = UA.CatClips || (Kq ? require("./clips.js") : null),
    {
      sin: VA,
      cos: z,
      sqrt: rA,
      max: aq,
      min: qq,
      abs: QA,
      PI: lA,
      hypot: $A,
    } = Math,
    JA = lA * 2,
    OA = B.tools,
    {
      clamp: jA,
      mix: Gq,
      ss: Iq,
      bump: IV,
      win: yq,
      clone: DV,
      over: Fq,
      add: gq,
      seq: Eq,
      frac: fA,
      DEG: eq,
    } = OA,
    iq = {
      head: 0.84,
      skull: [22.5, 20.5, 21.5],
      cheek: [9, 8.5, 9.5],
      cx: 12,
      cy: -8,
      cz: 8,
      earLen: 35,
      earW: 6.6,
      earT: 4,
      earX: 8.5,
      earY: 12,
      earZ: -3,
      splay: 0.2,
      fold: [0, 0],
    };
  function cq(n, Y, s) {
    const t = { x: 0, y: n.SE, z: n.CE },
      l = n.nrm(n.V(...s.map((C) => n.dot(C, t) / n.dot(C, C)))),
      q = n.nrm(n.cross(QA(l.y) < 0.9 ? n.V(0, 1, 0) : n.V(1, 0, 0), l)),
      V = n.cross(l, q),
      r = n.project(Y),
      g = s.map(n.project);
    return {
      q: l,
      e1: q,
      e2: V,
      at: (C, w, L) => [
        r.x + g[0].x * C + g[1].x * w + g[2].x * L,
        r.y + g[0].y * C + g[1].y * w + g[2].y * L,
      ],
      depth: r.depth,
      rim(C) {
        const w = z(C),
          L = VA(C);
        return this.at(q.x * w + V.x * L, q.y * w + V.y * L, q.z * w + V.z * L);
      },
    };
  }
  const HA = (n, Y) => {
      (Y.forEach((s, t) => (t ? n.lineTo(s[0], s[1]) : n.moveTo(s[0], s[1]))),
        n.closePath());
    },
    LA = (n, Y, s, t, l) => {
      const q = $A(t.x - Y.x, t.y - Y.y),
        V = Math.atan2(t.y - Y.y, t.x - Y.x),
        r = Math.acos(aq(-1, qq(1, (s - l) / aq(q, 0.001))));
      if (q <= QA(s - l)) {
        const [g, C] = s > l ? [Y, s] : [t, l];
        (n.moveTo(g.x + C, g.y), n.arc(g.x, g.y, C, 0, JA));
        return;
      }
      (n.arc(Y.x, Y.y, s, V + r, V - r + JA),
        n.arc(t.x, t.y, l, V - r, V + r),
        n.closePath());
    },
    tA = (n, Y, s = 28) =>
      HA(
        n,
        Array.from({ length: s }, (t, l) => Y.rim((l / s) * JA)),
      );
  function Qq(n, Y, s, t, l, q, V = 24) {
    t = Y.nrm(t);
    const r = s.q,
      g = Y.dot(t, r),
      C = rA(1 - l * l),
      w = Y.sub(r, Y.V(t.x * g, t.y * g, t.z * g)),
      L = Y.len(w),
      P = Y.nrm(w, QA(t.y) < 0.9 ? Y.nrm(Y.V(t.z, 0, -t.x)) : Y.V(1, 0, 0)),
      EA = Y.cross(t, P),
      Z = L < 1e-5 ? (g > 0 ? -2 : 2) : (-l * g) / (C * L);
    if (Z >= 1 && g < l) return;
    const IA = [],
      zA = Z >= 1 ? 0 : Z <= -1 ? lA : Math.acos(Z),
      rq = (nA) => {
        const vA = C * z(nA),
          WA = C * VA(nA);
        return Y.V(
          t.x * l + P.x * vA + EA.x * WA,
          t.y * l + P.y * vA + EA.y * WA,
          t.z * l + P.z * vA + EA.z * WA,
        );
      };
    if (((n.fillStyle = q), n.beginPath(), !zA)) tA(n, s, 40);
    else {
      const nA = aq(6, Math.ceil((V * zA) / lA));
      for (let vA = 0; vA <= nA; vA++) {
        const WA = rq(zA * ((2 * vA) / nA - 1));
        IA.push(s.at(WA.x, WA.y, WA.z));
      }
      if (zA < lA) {
        const vA = rq(zA),
          WA = Math.atan2(Y.dot(vA, s.e2), Y.dot(vA, s.e1)),
          jq = Math.atan2(Y.dot(t, s.e2), Y.dot(t, s.e1)) - WA,
          YA = Math.atan2(VA(jq), z(jq)),
          vq = Math.ceil(QA(YA) * 6);
        for (let hq = 1; hq < 2 * vq; hq++) IA.push(s.rim(WA + (YA * hq) / vq));
      }
      HA(n, IA);
    }
    n.fill();
  }
  const wA = (() => {
    const n = (C) => {
        const w = $A(...C);
        return C.map((L) => L / w);
      },
      Y = (C, w) => C[0] * w[0] + C[1] * w[1] + C[2] * w[2],
      t = [],
      l = [
        [n([0.3, -0.52, 0.85]), 0.86],
        [n([-0.3, -0.52, 0.85]), 0.86],
      ],
      q = n([0, -0.55, 0.9]),
      V = [1, 0, 0],
      r = [0, q[2], -q[1]],
      g = (C, w) =>
        [0, 1, 2].map(
          (L) => q[L] * z(w) + (V[L] * z(C) + r[L] * VA(C)) * VA(w),
        );
    for (let C = 0; C < 64; C++) {
      let w = 1.6;
      for (; w > 0.1 && !l.some(([L, P]) => Y(g((C / 64) * JA, w), L) > P); )
        w -= 0.005;
      t.push(w);
    }
    for (let C = 0; C < 6; C++) {
      const w = t.slice();
      for (let L = 0; L < 64; L++)
        t[L] = (w[(L + 64 - 1) % 64] + 2 * w[L] + w[(L + 1) % 64]) / 4;
    }
    return t.map((C, w) => {
      const L = g((w / 64) * JA, C);
      return { x: L[0], y: L[1], z: L[2] };
    });
  })();
  function Wq(n, Y, s, t) {
    const l = wA,
      q = l.length,
      V = l.map((EA) => Y.dot(EA, s.q));
    let r = 0;
    for (; r < q && V[r] > 0; ) r++;
    if (r < q) {
      let EA = 0;
      for (; EA < q && V[(r + EA) % q] <= 0; ) EA++;
      if (EA === q) return;
    }
    const g = [],
      C = (EA, Z) => {
        const IA = V[EA] / (V[EA] - V[Z]),
          zA = Y.lerpV(l[EA], l[Z], IA);
        return Math.atan2(Y.dot(zA, s.e2), Y.dot(zA, s.e1));
      };
    let w = null,
      L = null;
    const P = (EA, Z) => {
      let IA = (Z - EA) % JA;
      (IA < 0 && (IA += JA), IA > lA * 1.5 && (IA -= JA));
      const zA = Math.ceil(QA(IA) * 6);
      for (let rq = 1; rq < zA; rq++) g.push(s.rim(EA + (IA * rq) / zA));
    };
    for (let EA = 0; EA < q; EA++) {
      const Z = (r + EA) % q,
        IA = (Z + 1) % q;
      if (
        (V[Z] > 0 && g.push(s.at(l[Z].x, l[Z].y, l[Z].z)),
        V[Z] > 0 != V[IA] > 0)
      ) {
        const zA = C(Z, IA);
        (V[IA] > 0 ? (w != null ? P(w, zA) : (L = zA)) : (w = zA),
          g.push(s.rim(zA)));
      }
    }
    (w != null && L != null && P(w, L),
      (n.fillStyle = t),
      n.beginPath(),
      HA(n, g),
      n.fill());
  }
  const tV = (n, Y) => ({ x: n.x * Y, y: n.y * Y, z: n.z * Y }),
    fq = { x: iq.cx, y: iq.cy, z: iq.cz, r: iq.cheek },
    Oq = () => [[Object.assign({}, fq), Object.assign({}, fq, { x: -fq.x })]],
    wV = (n) =>
      0.62 +
      0.38 * Math.sin((Math.min(1, n / 0.62) * lA) / 2) -
      0.5 * Math.pow(jA((n - 0.62) / 0.38), 2);
  function _q(n, Y, s, t) {
    const l = [],
      q = { x: n * iq.earX, y: iq.earY, z: iq.earZ },
      V = iq.earLen / t,
      r = iq.fold[n > 0 ? 0 : 1];
    for (let g = 0; g <= t; g++) {
      const C = g / t,
        w = -(jA(Y.pitch, -0.6, 2.4) * Gq(0.8, 1.06, C) + (0.12 + s) * C * C),
        L =
          -(
            iq.splay +
            jA(Y.splay, -0.7, 2.2) -
            0.16 * C +
            r * Iq(0.3, 0.62, C)
          ) * n,
        P = wV(C);
      (l.push({
        x: q.x,
        y: q.y,
        z: q.z,
        a: w,
        b: L,
        hw: iq.earW * P,
        hh: 2.6 + 0.6 * P,
        th: iq.earT * P,
      }),
        (q.x += -Math.sin(L) * z(w) * V),
        (q.y += z(L) * z(w) * V),
        (q.z += VA(w) * V));
    }
    return l;
  }
  let iV = 0;
  const Tq = (n, Y, s) => _q(n, Y, iV, s ? 12 : 7).reverse(),
    gV = {
      T: [
        8,
        [
          [-0.2, 0.3],
          [8.3, -0.1],
        ],
        [
          [4.2, 0.2],
          [3.9, 10.3],
        ],
      ],
      H: [
        8.2,
        [
          [0.3, -0.3],
          [0.1, 10.2],
        ],
        [
          [8, -0.2],
          [8.1, 10],
        ],
        [
          [0.2, 5.2],
          [8, 4.8],
        ],
      ],
      U: [
        8.4,
        [
          [0.1, -0.2],
          [0, 4.2],
          [0.5, 7.6],
          [1.9, 9.6],
          [4.1, 10.2],
          [6.3, 9.6],
          [7.8, 7.5],
          [8.2, 4],
          [8.3, -0.4],
        ],
      ],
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
      P: [
        7,
        [
          [0.4, 10.3],
          [0.2, 0],
        ],
        [
          [0.1, 0.2],
          [4.4, -0.1],
          [6.6, 1.2],
          [6.8, 3.4],
          [5.2, 5.2],
          [0.4, 5.8],
        ],
      ],
    };
  function uV(n, Y) {
    for (const Z in gV) Y.LETTERS[Z] || (Y.LETTERS[Z] = gV[Z]);
    n = DV(n);
    const s = n.pelvis,
      t = n.chest,
      l = n.head,
      q = l.x - t.x,
      V = l.y - t.y,
      r = l.z - t.z,
      g = t.y - s.y;
    ((s.y = 3.5 + 0.74 * s.y),
      (t.y = s.y - 2 + 0.86 * g),
      (s.z *= 0.72),
      (t.z *= 0.74),
      (l.x = t.x + 0.85 * q),
      (l.y = t.y + 0.76 * V),
      (l.z = t.z + 0.66 * r + 2.5));
    const C = n.legFL,
      w = n.legFR,
      L = Iq(8, 34, qq(C.y, w.y)) * Iq(28, 38, qq(C.z, w.z));
    ((t.y += 7 * L), (t.z += 5 * L), (l.y += 7 * L), (l.z += 4 * L));
    const P = n.eyes.open;
    ((n.eyes.open =
      P < 0.42 ? 0.1 * P : Gq(0.042, aq(P, 0.6), Iq(0.42, 0.5, P))),
      (n.rab = {
        tip: jA(n.tail.wave, -1.6, 2.2),
        nose: VA(n.tail.phase),
      }));
    const EA =
      jA(Math.atan2(t.y - s.y, aq(4, $A(t.x - s.x, t.z - s.z))), -0.6, 0.5) *
      (1 - Iq(8, 18, g));
    return (
      Object.assign(n.tail, {
        lift:
          Gq(180, Gq(-42 - 22 * EA, 12, Iq(8, 18, g)), jA(n.tail.ground)) * eq,
        curlUp: 0,
        side: 0,
        curlSide: 0,
        wave: 0,
        phase: 0,
        ground: 0,
      }),
      n
    );
  }
  const cA = (n, Y, s) =>
    ["legBL", "legBR"].map((t) => {
      const l = n[t];
      return [
        { p: s.add(l.foot, l.dir, -1), r: 4.4 },
        { p: s.add(l.foot, l.dir, 7), r: 3.9 },
      ];
    });
  function lq(n, Y, s, t, l) {
    const q = s.headAxes,
      V = [q.x, q.y, q.z].map(Y.project),
      r = Y.project(Y.hp(s, 0, t.y * l, t.z * l)),
      g = V[0].x * t.x * l,
      C = V[0].y * t.x * l,
      w = [];
    for (let L = 0; L < 40; L++) {
      const P = (L / 40) * JA,
        EA = z(P),
        Z = VA(P),
        IA = V.map((WA, jq) => (WA.x * EA + WA.y * Z) * t.r[jq] * l),
        zA = $A(...IA) || 1,
        rq = g * EA + C * Z > 0 ? 1 : -1;
      let nA = r.x + rq * g,
        vA = r.y + rq * C;
      (V.forEach((WA, jq) => {
        ((nA += (WA.x * t.r[jq] * l * IA[jq]) / zA),
          (vA += (WA.y * t.r[jq] * l * IA[jq]) / zA));
      }),
        w.push([nA, vA]));
    }
    (w.reduce((L, P, EA) => {
      const Z = w[(EA + 1) % w.length];
      return L + P[0] * Z[1] - Z[0] * P[1];
    }, 0) < 0 && w.reverse(),
      HA(n, w));
  }
  function _A(n, Y, s, t, { hi: l, coat: q }) {
    const { V, project: r, smooth: g } = t,
      C = Y.headAxes,
      w = t.DIM.skull,
      L = r(Y.head).depth,
      P = t.up(Y),
      EA = t.nrm(t.sub(Y.chest, Y.pelvis), V(0, 1, 0)),
      Z = t.back(Y),
      IA = t.cross(Z, EA),
      zA = t.len(t.sub(Y.chest, Y.pelvis)) / 2,
      rq = 17.5,
      nA = cq(t, t.lerpV(Y.pelvis, Y.chest, 0.55), [
        tV(IA, rq),
        tV(Z, rq),
        tV(EA, zA + rq),
      ]),
      vA = 1 - g(s.rab.tip, 0.75, 1.15),
      WA = vA * aq(g(P, 0.5, 0.9), g(t.dot(nA.q, V(0, -1, 0.35)), 0.3, 0.6));
    WA > 0 && Qq(n, t, nA, V(0, -1, 0.35), Gq(1, 0.5, WA), q.light);
    const jq = ["legFL", "legFR", "legBL", "legBR"].map((hq) => {
      const oq = Y[hq],
        XA = r(oq._front ? t.lerpV(oq.hip, Y.chest, 0.22) : oq.knee),
        Sq = r(oq.paw),
        FA = r(oq.foot),
        pA = oq._front
          ? aq(g(oq.paw.y - s.root.y, 12, 24), 1 - g(P, 0.35, 0.55))
          : 1,
        mq = vA * pA * g(FA.depth - nA.depth, -16, -8);
      return {
        over: mq,
        top: qq(mq, g(FA.depth - L, 6, 12)),
        draw(qV) {
          qV <= 0 ||
            ((n.fillStyle = q.fur),
            n.beginPath(),
            oq._front
              ? LA(n, XA, 5.2 * qV, Sq, 4.8 * qV)
              : LA(n, XA, 9.5 * qV, Sq, 5 * qV),
            n.fill(),
            n.beginPath(),
            LA(n, Sq, 4.8 * qV, FA, 5 * qV),
            n.fill());
        },
      };
    });
    for (const hq of jq) hq.draw(hq.over);
    const YA = g(L - nA.depth, -8, 0);
    if (YA > 0) {
      const hq = cq(t, Y.head, [
        tV(C.x, w[0] * 1.08),
        tV(C.y, w[1] * 1.06),
        tV(C.z, w[2] * 1.05),
      ]);
      (n.save(),
        n.beginPath(),
        t.lump(n, Y, 0, 0, 0, w[0] * YA, w[1] * YA, w[2] * YA),
        lq(n, t, Y, fq, YA),
        (n.fillStyle = q.fur),
        n.fill(),
        n.clip(),
        Wq(n, t, hq, q.light),
        n.restore());
    }
    const vq = [1, -1]
      .map((hq) => {
        const oq = hq > 0 ? s.earL : s.earR,
          XA = _q(hq, oq, s.rab.tip, 12),
          Sq = [],
          FA = [];
        let pA = 0;
        return (
          XA.forEach((mq, qV) => {
            const uq = z(mq.a),
              yV = VA(mq.a),
              j = z(mq.b),
              xA = VA(mq.b),
              eA = t.hp(Y, mq.x, mq.y, mq.z),
              yA = (Nq, Zq, Aq) =>
                V(
                  C.x.x * Nq + C.y.x * Zq + C.z.x * Aq,
                  C.x.y * Nq + C.y.y * Zq + C.z.y * Aq,
                  C.x.z * Nq + C.y.z * Zq + C.z.z * Aq,
                ),
              tq = yA(j, xA, 0),
              mA = yA(xA * yV, -j * yV, uq),
              bA = 0.5 * hq,
              Xq = t.nrm(t.add(tV(mA, z(bA)), tq, VA(bA))),
              zq = Xq.y * t.SE + Xq.z * t.CE;
            if ((FA.push([r(eA), mq.hw * iq.head]), qV > 1 && qV < 12)) {
              const Nq =
                Math.sin(lA * jA((qV - 1) / 11.4)) ** 0.7 *
                0.56 *
                g(zq, 0.02, 0.4);
              pA = aq(pA, Nq);
              const Zq = t.add(
                  t.add(eA, mA, mq.th * z(bA)),
                  tq,
                  mq.hw * VA(bA) * 0.7,
                ),
                Aq = tV(tq, z(bA)),
                dq = tV(mA, -VA(bA)),
                Lq = t.add(Aq, dq);
              Sq.push([
                r(t.add(Zq, Lq, mq.hw * Nq)),
                r(t.add(Zq, Lq, -mq.hw * Nq)),
              ]);
            }
          }),
          { depth: FA[8][0].depth, P: Sq, F: FA, face: pA }
        );
      })
      .sort((hq, oq) => hq.depth - oq.depth);
    vq.forEach((hq, oq) => {
      if (oq && vq[0].face >= 0.05) {
        const FA = (pA) => hq.F[pA][1] * g(hq.F[pA][0].depth - L, -12, -4);
        n.fillStyle = q.fur;
        for (let pA = 3; pA < 12; pA++)
          FA(pA) > 0 &&
            FA(pA + 1) > 0 &&
            (n.beginPath(),
            LA(n, hq.F[pA][0], FA(pA), hq.F[pA + 1][0], FA(pA + 1)),
            n.fill());
      }
      if (hq.face < 0.05) return;
      const XA = hq.P.map((FA) => FA[0]).concat(
          hq.P.map((FA) => FA[1]).reverse(),
        ),
        Sq = XA.length;
      ((n.fillStyle = q.pink),
        n.beginPath(),
        n.moveTo((XA[Sq - 1].x + XA[0].x) / 2, (XA[Sq - 1].y + XA[0].y) / 2),
        XA.forEach((FA, pA) => {
          const mq = XA[(pA + 1) % Sq];
          n.quadraticCurveTo(FA.x, FA.y, (FA.x + mq.x) / 2, (FA.y + mq.y) / 2);
        }),
        n.closePath(),
        n.fill());
    });
    for (const hq of jq) hq.draw(hq.top);
    {
      const hq = Y.tail[Y.tail.length - 1],
        oq = r(hq),
        XA =
          g(oq.depth + 11 - t.depthAt(oq.x, oq.y, 1 << t.TAIL), 0, 5) *
          g(oq.depth - r(Y.pelvis).depth, -17.5, -14);
      XA > 0 &&
        ((n.fillStyle = q.light),
        n.beginPath(),
        n.arc(oq.x, oq.y, 5 * XA, 0, JA),
        n.fill());
    }
  }
  function SA(n, Y, s, t, { coat: l }) {
    const q = s.rab.nose,
      V = t.decal(Y, 0, -0.17, 0.4),
      r = t.smooth(V(0, 0).f, 0.05, 0.22);
    if (r <= 0) return;
    n.globalAlpha *= r;
    const g = Array.from({ length: 16 }, (C, w) => {
      const L = (w / 16) * JA,
        P = VA(L);
      return V(
        z(L) * (2.8 + 0.3 * q) * (P < 0 ? 1 + 0.6 * P : 1),
        0.6 * q + P * (P > 0 ? 1.4 : 2.3),
      );
    }).filter((C) => C.ok);
    g.length > 2 &&
      ((n.fillStyle = l.nose),
      n.beginPath(),
      HA(
        n,
        g.map((C) => [C.u, C.v]),
      ),
      n.fill());
  }
  aV.addAnimal("rabbit", {
    kind: "rabbit",
    bubble: 18,
    coats: {
      rabbit: {
        label: "Grey rabbit",
        fur: "#98A2AF",
        rim: "#78828F",
        eye: "#FFFFFF",
        lid: "#2E343C",
        pupil: "#14171B",
        spin: [
          [255, 255, 255],
          [92, 101, 112],
        ],
        mouth: "#7A1E2A",
        light: "#EDEFF2",
        pink: "#F0A9AC",
        nose: "#E07C86",
      },
    },
    dim: {
      skull: iq.skull,
      thigh: 11,
      shin: 10,
      upper: 10.5,
      fore: 10.5,
      tailN: 12,
      tailLen: 13,
      tailR0: 5.6,
      tailR1: 6,
      eyeAz: 0.52,
      eyeEl: 0.12,
      eyeR: 5.5,
      eyeW: 1.5,
      spinEl: 0.86,
      spinR: 6.4,
      spokeL: 4.7,
      spokeW: 3,
    },
    head: iq.head,
    headPull: 1,
    scale: 1,
    badge: [24, 54, 0.6],
    body: {
      pelvis: [18.5, 19.5],
      mid: [19.5, 18],
      chest: [13.8, 14.5],
      neck: [11.5, 13],
      front: [6.6, 5.4],
      back: [
        [10.5, 13],
        [8.5, 10.5],
      ],
      paw: 4.6,
      foot: [4.3, 6.8, 4.9],
    },
    earMelt: 3,
    earLoose: !0,
    word: "THUMP",
    mouth: !1,
    skull: (n) => ((iV = n.rab ? n.rab.tip : 0), Oq()),
    ears: Tq,
    lumps: cA,
    pose: uV,
    paint: _A,
    face: SA,
  });
  const ZA = OA.sin,
    oA = OA.cos,
    GA = (n, Y, s) => {
      if (s) for (const t in Y) for (const l in Y[t]) n[t][l] += Y[t][l] * s;
      return n;
    },
    kA = (n, Y) => {
      const s = {};
      for (const t in n) {
        s[t] = {};
        for (const l in n[t]) s[t][l] = n[t][l] - Y[t][l];
      }
      return s;
    },
    PA = (n) => {
      const Y = B.animal;
      B.animal = "cat";
      const s = B.clips[n].pose(0);
      return ((B.animal = Y), s);
    },
    Uq = {},
    pq = (n, Y, s = 0) => (
      (n.earL.pitch += Y),
      (n.earR.pitch += Y),
      (n.earL.splay += s),
      (n.earR.splay += s),
      n
    ),
    Pq = (n, Y, s) => ((n.tail.wave = 0), (n.tail.phase = JA * s * Y), n);
  Uq.idle = (n, Y, s) => {
    const t = Pq(s(n), n, 14),
      l = yq(n, 0.66, 0.92, 0.06);
    return (
      (t.earR.splay += 0.3 * l),
      (t.earR.pitch += 0.2 * l),
      pq(t, 0.04 * (1 - oA(n))),
      t
    );
  };
  const wq = B.strideLength.walk,
    Bq = {
      legBL: [0, 0.44],
      legBR: [0.02, 0.44],
      legFL: [0.52, 0.4],
      legFR: [0.6, 0.4],
    };
  function $q(n, Y, s) {
    n = fA(n);
    const t = (wq * Y) / 2;
    if (n < Y) return { z: t - wq * n, y: 0, curl: 0 };
    const l = 1 - Y,
      q = (n - Y) / l,
      V = -wq * l,
      r = q * q,
      g = r * q;
    return {
      z:
        (2 * g - 3 * r + 1) * -t +
        (g - 2 * r + q) * V +
        (3 * r - 2 * g) * t +
        (g - r) * V,
      y: s * Math.pow(VA(lA * Math.pow(q, 0.85)), 1.25),
      curl: Math.pow(VA(lA * Math.pow(q, 0.7)), 2),
    };
  }
  ((Uq.walk = (n, Y, s) => {
    const t = Pq(s(n), n, 2),
      l = PA("idle");
    for (const V in Bq) {
      const r = $q(n - Bq[V][0], Bq[V][1], V[3] === "F" ? 9 : 10),
        g = t[V];
      ((g.x = (V[4] === "L" ? 1 : -1) * 8.6),
        (g.z = (V[3] === "F" ? 17 : -17) + r.z),
        (g.y = r.y),
        (g.curl = 0.6 * r.curl));
    }
    const q = oA(n - 0.46);
    return (
      Object.assign(t.pelvis, {
        x: 0,
        y: 27.5 + 5.5 * oA(n - 0.72),
        z: -15.5 - 3 * q,
        roll: 0,
      }),
      Object.assign(t.chest, {
        x: 0,
        y: 28.5 + 5 * oA(n - 0.28),
        z: 13.5 + 3 * q,
        roll: 0,
      }),
      Object.assign(t.head, {
        x: 0,
        y: 53 + 5.5 * oA(n - 0.33),
        z: 24 + 3 * q,
        yaw: 0,
        roll: 0,
        pitch: 3 * eq - 7 * eq * oA(n - 0.24),
      }),
      pq(t, 0.3 + 0.26 * oA(n - 0.4) - t.earL.pitch),
      (t.earL.splay = t.earR.splay = -0.16),
      (t.tail.wave = 0.15 + 0.4 * oA(n - 0.52)),
      (t.shadow.scale = 1 - 0.05 * (0.5 + 0.5 * q)),
      t
    );
  }),
    (Uq.run = (n, Y, s) => {
      const t = Pq(s(n), n, 2),
        l = oA(n - 0.36),
        q = 0.5 + 0.5 * oA(2 * n - 0.74);
      return (
        (t.pelvis.y = 25 + 5 * q + 6 * oA(n - 0.74)),
        (t.chest.y = 26 + 5 * q + 6 * oA(n - 0.22)),
        (t.pelvis.z = -16 - 5 * l),
        (t.chest.z = 14 + 6 * l),
        (t.head.y = 47 + 5 * q + 6 * oA(n - 0.27)),
        (t.head.z = 27 + 5 * l),
        (t.head.pitch = 5 * eq - 9 * eq * oA(n - 0.2)),
        (t.earL.pitch = t.earR.pitch = 0.95 + 0.25 * oA(n - 0.36)),
        (t.earL.splay = t.earR.splay = 0.02),
        (t.tail.wave = 0.25 + 0.35 * oA(n - 0.5)),
        t
      );
    }));
  const xq = (n) =>
    gq(n, {
      pelvis: { y: 1 },
      chest: { y: 1 },
      head: { y: 1, roll: -0.06 },
    });
  ((Uq.sit = (n, Y, s) => {
    const t = Pq(xq(s(n)), n, 14),
      l = yq(n, 0.14, 0.36, 0.05),
      q = yq(n, 0.58, 0.86, 0.05);
    return (
      (t.earL.splay += 0.45 * l),
      (t.earL.pitch += 0.25 * l),
      (t.earR.splay += 0.45 * q),
      (t.earR.pitch += 0.3 * q),
      (t.head.yaw += 5 * eq * (l - q)),
      t
    );
  }),
    (Uq.loading = (n, Y, s) => {
      const t = Pq(xq(s(n)), n, 12);
      for (const l of [1, -1]) {
        const q = l > 0 ? t.earL : t.earR,
          V = 2 * n + (l > 0 ? 0 : 0.5);
        ((q.pitch += 0.38 - 0.38 * oA(V)),
          (q.splay += 0.1 - 0.1 * oA(V - 0.08)));
      }
      return ((t.tail.wave = 0), t);
    }));
  const RA = (n) => (
    Object.assign(n.pelvis, { x: 1, y: 20, z: -11 }),
    Object.assign(n.chest, { x: 0, y: 14.5, z: 7 }),
    Object.assign(n.head, {
      x: 1,
      y: 26,
      z: 17,
      yaw: 14 * eq,
      pitch: 7 * eq,
      roll: 4 * eq,
    }),
    Object.assign(n.legFL, { x: 7, z: 14, curl: 0.4 }),
    Object.assign(n.legFR, { x: -6, z: 15, curl: 0.4 }),
    Object.assign(n.legBL, { x: 11, z: -1, curl: 0 }),
    Object.assign(n.legBR, { x: -11, z: -1, curl: 0 }),
    Object.assign(n.earL, { pitch: 1.42, splay: -0.1 }),
    Object.assign(n.earR, { pitch: 1.42, splay: -0.1 }),
    (n.tail.wave = 0.45),
    (n.tail.phase = 0),
    n
  );
  Uq.sleep = (n, Y, s) => {
    const t = s(n),
      l = 0.5 - 0.5 * oA(n),
      q = IV(n, 0.72, 0.03) + 0.6 * IV(n, 0.79, 0.03);
    return (
      RA(t),
      (t.pelvis.y += 2 * l),
      (t.chest.y += 2 * l),
      (t.head.y += 1.6 * (0.5 - 0.5 * oA(n - 0.08))),
      (t.earL.pitch -= 0.25 * q),
      t
    );
  };
  const rV = kA(
      Uq.sleep(0, 0, () => PA("sleep")),
      PA("sleep"),
    ),
    lV = kA(xq(PA("sit")), PA("sit"));
  ((Uq.lieDown = (n, Y, s) => {
    const t = GA(
      GA(s(n), lV, Iq(0.05, 0.24, n) * (1 - Iq(0.36, 0.56, n))),
      rV,
      Iq(0.5, 0.88, n),
    );
    return (
      (t.tail.phase = JA * 6 * qq(1, n / 0.8)),
      (t.tail.wave = 0.45 * Iq(0.5, 0.88, n)),
      t
    );
  }),
    (Uq.wake = (n, Y, s) => {
      const t = GA(s(n), rV, 1 - Iq(0.04, 0.3, n));
      return (
        (t.tail.phase = JA * 9 * n),
        (t.tail.wave =
          0.45 * (1 - Iq(0.04, 0.3, n)) + 0.3 * yq(n, 0.4, 0.68, 0.1)),
        pq(t, 0.6 * yq(n, 0.4, 0.68, 0.1)),
        t
      );
    }));
  const RV = (n, Y, s) => {
    const t = s(n, Y);
    ((t.tail.wave = 0), (t.tail.phase = JA * 2 * n));
    const l = 0.35 * IV(n, 0.3, 0.14) - 0.3 * IV(n, 0.47, 0.1);
    return (pq(t, l), (t.tail.wave = 0.9 * l), t);
  };
  Uq.pawLeft = Uq.pawRight = Uq.pawBoth = RV;
  const eV = (() => {
    const n = PA("idle"),
      Y = Fq(n, {
        pelvis: { y: 19 },
        chest: { y: 20 },
        head: { y: 41, pitch: 5 * eq },
      }),
      s = Fq(n, {
        pelvis: { y: 31, z: -19 },
        chest: { y: 33, z: 17 },
        head: { y: 58, z: 26, pitch: -10 * eq },
        legFL: { y: 7, z: 24, curl: 0.5 },
        legFR: { y: 7, z: 24, curl: 0.5 },
        legBL: { y: 3, z: -27 },
        legBR: { y: 3, z: -27 },
      }),
      t = Fq(xq(PA("sit")), {
        head: { x: 0, yaw: 0.1, roll: 0 },
        legBL: { x: 11, z: -10 },
        legBR: { x: -11, z: -10 },
        legFL: { x: 8.6, z: 17 },
        legFR: { x: -8.6, z: 17 },
        pelvis: { y: 17, z: -11 },
      });
    return Eq([
      [0, n],
      [0.09, Y],
      [0.2, s],
      [0.36, Y],
      [0.42, Y],
      [0.53, s],
      [0.69, Y],
      [0.77, t],
      [0.88, t],
      [1, n],
    ]);
  })();
  ((Uq.purr360 = (n, Y, s) => {
    const t = eV(n),
      l = s(n),
      q = s(n).fx;
    let V = 0,
      r = 0,
      g = 0;
    for (const w of [0.12, 0.45]) {
      const L = jA((n - w) / 0.23);
      ((V += 4 * L * (1 - L)),
        (r += lA * Iq(0, 1, L)),
        (g +=
          (w < 0.3 ? 1 : -1) *
          VA(JA * L) *
          (L > 0 && L < 1 ? 1 : 0) *
          VA(lA * L)));
    }
    ((t.root.yaw = r),
      (t.root.y = 27 * V),
      (t.shadow.scale = 1 - 0.3 * V),
      (t.shadow.alpha = 1 - 0.45 * V),
      (t.pelvis.roll = 0.5 * g),
      (t.chest.roll = -0.3 * g),
      (t.root.roll = 0.26 * g),
      (t.head.roll += 0.35 * g),
      (t.legBL.x += 7 * g),
      (t.legBR.x += 7 * g));
    const C = (w) => {
      let L = 0;
      for (const P of [0.12, 0.45])
        L +=
          0.55 * IV(w, P + 0.05, 0.07) -
          0.35 * IV(w, P + 0.18, 0.07) +
          0.45 * IV(w, P + 0.27, 0.05);
      return L;
    };
    return (
      pq(t, C(n) + 0.12 * yq(n, 0.74, 0.95, 0.06), 0.25 * V),
      (t.tail.wave = 1.2 * C(n - 0.02) * yq(n, 0.02, 0.98, 0.04)),
      (t.tail.phase = JA * 8 * n),
      (t.eyes.happy = l.eyes.happy),
      Object.assign(t.fx, q),
      t
    );
  }),
    (Uq.spinFall = (n, Y, s) => {
      const t = s(n),
        l = Iq(0.5, 0.57, n) * (1 - Iq(0.86, 0.91, n)),
        q = yq(n, 0.07, 0.46, 0.08),
        V = 0.3 * ZA((n - 0.64) / 0.115) * yq(n, 0.62, 0.86, 0.05);
      ((t.root.pivotY = 20 * Iq(0, 0.05, n) * (1 - Iq(0.95, 1, n))),
        (t.root.y *= 1 - l));
      for (const r of ["legFL", "legFR", "legBL", "legBR"]) {
        const g = t[r];
        ((g.y = g.y < 0 ? 0.6 * g.y : g.y),
          (g.x *= 1 - 0.3 * l),
          (g.z *= 1 - 0.15 * l));
      }
      return (
        pq(t, 0.35 * q + 0.5 * l + V, 1 * q + 0.25 * l),
        (t.tail.wave = 0.2 * q + V),
        (t.tail.phase = 0),
        (t.tail.ground = 1),
        t
      );
    }));
  const MV = Fq(PA("roll"), {
    root: { pivotY: 21, pitch: 0, y: 0 },
    pelvis: { y: 23.5, z: -4 },
    chest: { y: 25.5, z: 3 },
    head: { y: 24, z: 5, pitch: 22 * eq },
    earL: { pitch: 1.95, splay: -0.05 },
    earR: { pitch: 1.95, splay: -0.05 },
    shadow: { scale: 1 },
    tail: { wave: 1.3, phase: 0, ground: 0 },
    legFL: { x: 7, y: 9, z: 10 },
    legFR: { x: -7, y: 9, z: 10 },
    legBL: { x: 9, y: 8, z: 0 },
    legBR: { x: -9, y: 8, z: 0 },
  });
  Uq.roll = (n) => {
    const Y = DV(MV);
    return ((Y.root.pitch = JA * n), Y);
  };
  const M = (n) => {
    let Y = 0,
      s = 0;
    const t = Math.round((n - 0.12) / 0.36);
    for (let l = aq(0, t - 1); l <= t + 1; l++) {
      if (l % 3 === 2) continue;
      const q = n - 0.12 - 0.36 * l;
      (q > -0.12 &&
        q < 0 &&
        (Y += q < -0.05 ? Iq(-0.12, -0.05, q) : 1 - ((q + 0.05) / 0.05) ** 2),
        q >= 0 &&
          q < 0.24 &&
          (s += Iq(0, 0.03, q) * (1 - q / 0.24) ** 2 * z(q * 26)));
    }
    return [Y, s];
  };
  function _(n, Y, s, t) {
    const l = jA(Y),
      q = Iq(0, 0.1, Y) * (0.6 + 0.4 * s),
      [V, r] = M(t);
    ((n.pelvis.y += (-2.5 * l + 7 * V - 3.5 * r) * q),
      (n.pelvis.roll += 0.14 * V * q),
      (n.chest.y += (2.5 * l - 1.6 * r) * q),
      (n.head.y += (3.5 * l - 2.4 * r) * q),
      (n.head.pitch -= 5 * eq * l * q),
      (n.legBL.y += 22 * V * q),
      (n.legBL.z -= 5 * V * q),
      (n.legBL.x += 3 * V * q));
    for (const g of [n.earL, n.earR])
      ((g.pitch = Gq(g.pitch, 0.02 + 0.16 * r * s, l)),
        (g.splay = Gq(g.splay, -0.06 + 0.05 * r, l)));
    return (
      (n.tail.wave = Gq(n.tail.wave, 0.35 * r * s, l)),
      (n.eyes.open = aq(n.eyes.open, Gq(n.eyes.open, 1.12, l))),
      (n.fx.meow = aq(n.fx.meow, l)),
      (n.fx.loud = s),
      (n.fx.boil = Math.floor(t * 7) % 3),
      n
    );
  }
  const hA = B.scream;
  B.scream = (n, Y, s, t) =>
    B.animal === "rabbit" ? _(n, Y, s, t) : hA(n, Y, s, t);
  const d = PA("idle");
  Uq.meow = (n) => {
    const Y = _(DV(d), B.meowAt(n), 1, n * 1.1);
    return ((Y.tail.phase = JA * 3 * n), Y);
  };
  const DA = B.stretchAt;
  ((B.stretchAt = (n, Y) => {
    const s = DA(n, Y);
    return (
      B.animal !== "rabbit" ||
        ((s.pelvis.y -= 3 - 2.4 * jA(Y / 32)),
        pq(s, 1.05 - 0.4 * jA(Y / 34) + 0.05 * ZA(n)),
        (s.tail.wave = 0.15),
        (s.tail.phase = JA * 10 * n)),
      s
    );
  }),
    (Uq.stretch = (n) => B.stretchAt(n, 0)),
    (B.own.rabbit = Uq),
    typeof module < "u" && (module.exports = UA.CatRig));
})(engine);
