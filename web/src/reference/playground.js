{
  let $A = function (A, e, a, c, h) {
      const p = CatClips.animal;
      h && h.coat && (CatClips.animal = CatRig.COATS[h.coat].animal || "cat");
      const T = Kq[e].pose(a, c);
      ((CatClips.animal = p), (T.root.yaw += c), CatRig.draw(A, T, h));
    },
    JA = function (A, e, a) {
      const c = Math.min(devicePixelRatio || 1, 2),
        h = A.getContext("2d"),
        p = Math.round(e * c),
        T = Math.round(a * c);
      return (
        (A.width !== p || A.height !== T) && ((A.width = p), (A.height = T)),
        h.setTransform(c, 0, 0, c, 0, 0),
        h
      );
    },
    IV = function () {
      for (const A of UA("cats").children) {
        const e = JA(A.firstChild, 44, 44);
        (A.setAttribute("aria-pressed", String(A.dataset.coat === CatRig.coat)),
          e.clearRect(0, 0, 44, 44),
          e.save(),
          e.beginPath(),
          e.arc(22, 22, 21, 0, B),
          e.clip());
        const a = CatRig.ANIMALS[CatRig.COATS[A.dataset.coat].animal || "cat"]
          .badge || [25, 61, 0.66];
        ($A(e, "sit", 0, rA, {
          x: a[0],
          y: a[1],
          scale: a[2],
          shadow: !1,
          coat: A.dataset.coat,
        }),
          e.restore());
      }
    },
    DV = function () {
      (clearTimeout(yq), UA("soon").classList.remove("on"));
    },
    Fq = function (A) {
      const e = UA("soon"),
        a = UA("cats").querySelector(`[data-coat="${A}"]`),
        c = UA("pick").getBoundingClientRect(),
        h = a.getBoundingClientRect();
      (DV(),
        (e.innerHTML = `<b>Coming soon</b>The ${CatRig.COATS[A].label.toLowerCase()} is on its way`),
        (e.style.right =
          Math.max(
            0,
            h.width ? c.right - (h.left + h.right) / 2 - e.offsetWidth / 2 : 0,
          ) + "px"),
        e.classList.add("on"),
        (yq = setTimeout(DV, 2600)));
    },
    gq = function (A) {
      (UA("cats").classList.toggle("open", A),
        UA("cats")
          .querySelector("[aria-pressed=true]")
          .setAttribute("aria-expanded", A));
    },
    kA = function (A, e) {
      const a = A.scale,
        c = oA.b,
        h = A.pose.root.yaw,
        p = A.y / VA,
        T = A.x + Math.sin(h) * 6 * a,
        R = p + Math.cos(h) * 6 * a,
        iA = _A ? (A.x - _A.x) / e : 0,
        W = _A ? (p - _A.z) / e : 0;
      if (((_A = { x: A.x, z: p }), c.y > c.r * 1.5)) return;
      const b = c.x - T,
        qA = c.z - R,
        i = Math.hypot(b, qA) || 1,
        I = 13 * a + c.r;
      if (i >= I) return;
      const E = b / i,
        S = qA / i,
        U = (iA - c.vx) * E + (W - c.vz) * S;
      ((c.x += E * (I - i)),
        (c.z += S * (I - i)),
        U > 0 && oA.push(E * U * 1.12, S * U * 1.12, U > 500 ? 90 : 0));
    },
    Pq = function () {
      const A = Uq.querySelector("canvas"),
        e = A.clientWidth,
        a = A.clientHeight,
        c = pq();
      if (!e) return;
      const h = JA(A, e, a),
        p = a / 132;
      (h.clearRect(0, 0, e, a),
        $A(h, "idle", 0, rA, {
          x: e / 2,
          y: a * 0.805,
          scale:
            p * (CatRig.ANIMALS[CatRig.COATS[c].animal || "cat"].scale || 1),
          coat: c,
        }),
        (Uq.querySelector("span").textContent = CatRig.COATS[c].label
          .replace(/striped |Golden (?=h)/, "")
          .replace(/^h/, "H")));
    },
    wq = function () {
      for (const A of PA) {
        const e = cq
          ? (A.id === "meow" &&
              { dog: "Bark", hamster: "Squeak", rabbit: "Thump" }[Gq()]) ||
            A.touch
          : A.mouse;
        A.text.textContent !== e && (A.text.textContent = e);
      }
    },
    lV = function (A) {
      if (A === "load") {
        (mq(), (xq = xq > 0 ? 0 : Bq), cA.setLoading(xq > 0));
        return;
      }
      if (
        (xq > 0 && ((xq = 0), cA.setLoading(!1)), A === "drag" && HA === "play")
      ) {
        FA();
        return;
      }
      (mq(),
        A === "meow" && DA(),
        cA.trigger(
          {
            move: "walk",
            left: "pawLeft",
            right: "pawRight",
            both: "pawBoth",
            gentle: "purr360",
            hard: "spinFall",
            scroll: "roll",
            meow: "meow",
            drag: "stretch",
            rest: "lieDown",
          }[A],
        ));
    },
    RV = function (A, e) {
      const a = A.cv.clientWidth,
        c = A.cv.clientHeight;
      if (!a) return;
      const h = JA(A.cv, a, c),
        p = (c / 132) * A.s;
      (h.clearRect(0, 0, a, c),
        $A(h, A.clip, e, rA, {
          x: a / 2 + (A.clip === "loading" ? -6 * p : 0),
          y: c * 0.805,
          scale: p,
        }));
    },
    eV = function (A) {
      ((RA += A), ($q = !$q));
      const e = PA.find((h) =>
        xq > 0 ? h.id === "load" : h.states.includes(lq),
      );
      !lA.matches &&
        RA > 2.6 &&
        ((RA = -1.2), (rV = (rV + 1) % PA.length), (PA[rV].solo = 0));
      for (const h of PA) {
        const p = h === e,
          T =
            h.hover ||
            (h.el === document.activeElement && h.el.matches(":focus-visible"));
        p !== h.on &&
          ((h.on = p),
          h.el.classList.toggle("on", p),
          h.id !== "load" &&
            (p
              ? h.el.setAttribute("aria-current", "true")
              : h.el.removeAttribute("aria-current")));
        const R = Kq[h.clip],
          iA = p || T;
        let W = h.still;
        if (iA && !lA.matches) {
          ((h.clock = (h.clock || 0) + A), (h.solo = null));
          const b = R.loop ? 0 : 0.5,
            qA = R.duration + b,
            i = h.clock % qA;
          W = R.loop ? i / R.duration : Math.min(1, i / R.duration);
        } else if (h.solo != null) {
          ((h.clock = 0), (h.solo += A));
          const b = R.loop
            ? Math.max(1, Math.round(2.2 / R.duration)) * R.duration
            : R.duration;
          (h.solo < b
            ? (W = (h.still + h.solo / R.duration) % 1)
            : (h.solo = null),
            (RA = Math.min(RA, 0)));
        } else h.clock = 0;
        W !== h.shown && (W === h.still || $q) && ((h.shown = W), RV(h, W));
      }
      const a = xq > 0 ? 1 - xq / Bq : 0,
        c = PA.find((h) => h.id === "load");
      a !== c.p &&
        ((c.p = a),
        c.el.setAttribute("aria-pressed", String(a > 0)),
        (c.disc.style.background =
          a > 0 ? `conic-gradient(var(--amber) ${a * 100}%, #d0d0cd 0)` : ""));
    },
    _ = function (A) {
      const e = M.mute || A <= 0,
        a = M.el;
      ((M.shown = A),
        a.classList.toggle("mute", M.mute),
        a.setAttribute("aria-valuenow", Math.round(A)),
        a.setAttribute(
          "aria-valuetext",
          M.mute ? "Muted" : Math.round(A) + "%",
        ),
        (a.firstElementChild.style.transform = `scaleY(${A / 100})`));
      for (const [c, h] of [
        ["w1", !e],
        ["w2", !e && A > 50],
        ["x", e],
      ])
        a.querySelector("." + c).style.display = h ? "" : "none";
    },
    hA = function () {
      (clearTimeout(M.hide),
        M.el.classList.toggle("on", HA === "play"),
        (M.hide = setTimeout(() => {
          M.id == null && M.el.classList.remove("on");
        }, 1600)));
    },
    d = function (A) {
      (clearTimeout(M.back), (M.level = aq(A, 0, 100)), _(M.level), hA());
      try {
        localStorage.setItem("cat-cursor-volume", M.level);
      } catch {}
    },
    DA = function () {
      (clearTimeout(M.back),
        _(M.level > 80 ? M.level - 20 : M.level + 20),
        hA(),
        (M.back = setTimeout(() => {
          (_(M.level), hA());
        }, 800)));
    },
    n = function () {
      const A = q(),
        e = V() - A,
        a = LA ? Math.max(28, tA.q * 0.042) : Qq() ? 32 : 40,
        c = Math.min(LA ? tA.q * 0.32 : Qq() ? 200 : 230, e - 28),
        h = LA ? tA.x + Math.max(10, tA.q * 0.071 - a / 2) : Qq() ? 14 : 28,
        p = LA ? A + e - Math.min(tA.q * 0.29, e / 2) - c / 2 : A + (e - c) / 2;
      Object.assign(M.el.style, {
        left: h + "px",
        top: p + "px",
        width: a + "px",
        height: c + "px",
      });
    },
    Y = function (A) {
      const e = M.el.getBoundingClientRect(),
        a = M.level,
        c = aq(Math.round(((e.bottom - A.clientY) / e.height) * 100), 0, 100);
      ((M.mute = !1), d(c), c !== a && cA.meow(c > a ? 1 : 0));
    },
    r = function (A) {
      const e = A.scale;
      return [A.x - 118 * e, A.y - 168 * e, A.x + 118 * e, A.y + 74 * e];
    },
    g = function () {
      for (const [A, e, a, c] of t) {
        const h = Math.floor(A),
          p = Math.floor(e);
        iq.clearRect(h, p, Math.ceil(a) - h, Math.ceil(c) - p);
      }
      if (((t = []), w)) {
        const [A, e, a, c] = w;
        (C.clearRect(
          Math.floor(A),
          Math.floor(e),
          Math.ceil(a - A) + 2,
          Math.ceil(c - e) + 2,
        ),
          (w = null));
      }
    },
    P = function (A) {
      const e = A.t / 0.5,
        a = 1 - Math.pow(1 - e, 3),
        c = A.s * (8 + 34 * a);
      (iq.beginPath(),
        iq.ellipse(A.x, A.y, c, c * VA, 0, 0, B),
        (iq.fillStyle = `rgba(0,0,0,${0.07 * (1 - e)})`),
        iq.fill(),
        (iq.lineWidth = 2.5 * (1 - e) + 0.5),
        (iq.strokeStyle = `rgba(246,246,243,${1 - e})`),
        iq.stroke(),
        t.push([A.x - c - 3, A.y - c, A.x + c + 3, A.y + c]));
    },
    IA = function (A, e) {
      const a =
        SA &&
        !cq &&
        !l.on &&
        A.away > (lq === "spinFall" || lq === "purr360" ? 16 : 70);
      if (
        ((Z += ((a ? 1 : 0) - Z) * (1 - Math.exp(-e / (a ? 0.1 : 0.06)))),
        Z < 0.02)
      ) {
        Z = 0;
        return;
      }
      const { x: c, y: h } = A.hotspot;
      for (const [p, T] of [
        [7.5, 0.1],
        [6, 0.18],
        [4.5, 0.32],
      ])
        (iq.beginPath(),
          iq.arc(c, h, p, 0, B),
          (iq.fillStyle = `rgba(60,60,58,${T * Z})`),
          iq.fill());
      t.push([c - 9, h - 9, c + 9, h + 9]);
    },
    zA = function (A) {
      l.t += A;
      const e = Oq(),
        a = tV();
      l.t > 1.6 && xq === 0 && !l.faded && ((l.faded = !0), cA.setLoading(!1));
      const c = qq((l.t - 1.8) / 0.75);
      ((l.k = lA.matches ? (c > 0.5 ? 1 : 0) : c),
        cA.setScale(e + (a - e) * l.k),
        l.t > 1.8 && vA(),
        l.t > 2.55 && ((l.on = !1), cA.setScale(a)));
    },
    rq = function (A, e) {
      const a =
        HA === "play" || (!cq && (SA || (!LA && fA >= 760 && scrollY < 30)));
      if (
        (l.on && zA(A),
        xq > 0 && ((xq = Math.max(0, xq - A)), xq || cA.setLoading(!1)),
        g(),
        !a)
      ) {
        ((ZA = null), MV.frame(""));
        return;
      }
      if (!l.on && !(YA && YA.on)) {
        const R = s.on(SA) ? 1 : 0;
        L !== R &&
          ((L =
            Math.abs(R - L) < 0.01
              ? R
              : L + (R - L) * (1 - Math.exp(-A / 0.07))),
          cA.setScale(tV() * (1 - 0.42 * L)));
      }
      const c = (ZA = cA.update(A, e));
      if ((MV.frame(lq), l.on)) {
        const R = l.k || 0,
          iA = Oq();
        ((c.x = fA / 2 - 14 * iA * (1 - R) + (c.x - fA / 2) * R),
          (c.y = ((q() + V()) / 2) * (1 - R) + 48 * iA * (1 - R) + c.y * R));
      }
      if (HA === "play") {
        Sq && pA(c, A);
        const R = YA && YA.on && YA.what === "yarn",
          iA = oA.b;
        if (R) {
          YA.t += A;
          const W = c.grip ? c.grip.g : 0,
            b = c.hotspot.x,
            qA = c.hotspot.y + iA.r * z,
            i = Math.max(1 - Math.exp(-A / 0.035), Math.min(1, YA.t / 0.3)),
            I = c.pose.root.yaw,
            E = c.grip ? c.grip.x + Math.sin(I) * iA.r * 0.85 : 0,
            S = c.grip ? c.grip.y + Math.cos(I) * iA.r * 0.85 * VA : 0,
            U = b + (E - b) * W,
            m = qA + (S - qA) * W;
          (oA.carry(iA.x + (U - iA.x) * i, iA.z + (m / VA - iA.z) * i, A),
            (_A = null));
        } else
          !l.on &&
          !(
            SA &&
            !cq &&
            !Sq &&
            vq({ clientX: SA.x, clientY: SA.y, pointerType: "aim" })
          )
            ? kA(c, A)
            : (_A = null);
        ((EA =
          (R && !!c.grip) ||
          (EA && !!c.grip) ||
          (EA &&
            Math.hypot(iA.x - c.x, iA.z - c.y / VA) < 30 * c.scale + iA.r)),
          oA.step(A, !!(YA && YA.on && YA.what === "yarn")));
        for (let W = GA.length; W--; )
          ((GA[W].t += A), GA[W].t >= 0.5 ? GA.splice(W, 1) : P(GA[W]));
      }
      const h = HA === "play" && s.busy;
      (UA("over").hidden === h &&
        ((UA("over").hidden = !h), h && (C = JA(UA("over"), fA, eq))),
        h || IA(c, A));
      const p = HA === "play" && !EA && oA.b.z * VA > c.y;
      HA === "play" && !p && oA.draw(iq);
      const T =
        LA &&
        c.x > tA.x &&
        c.x < tA.x + tA.q &&
        c.y > tA.y &&
        c.y < tA.y + tA.q;
      (CatRig.draw(h ? C : iq, c.pose, {
        x: c.x,
        y: c.y,
        scale: c.scale,
        view: T ? [tA.x, tA.y, tA.x + tA.q, tA.y + tA.q] : [0, 0, fA, eq],
      }),
        p && oA.draw(iq),
        h ? (w = r(c)) : t.push(r(c)),
        HA === "play" && t.push(oA.box2()));
    },
    vA = function () {
      nA ||
        (l.on && l.t < 1.8) ||
        ((nA = !0),
        cA.attach(window),
        SA && !cq && cA.pointerMove(SA.x, SA.y, performance.now()));
    },
    jq = function (A) {
      const e = A.pointerType !== "mouse";
      if (
        !e &&
        (!WA.matches ||
          (!SA && A.type === "pointermove" && !A.clientX && !A.clientY))
      ) {
        A.stopImmediatePropagation();
        return;
      }
      (e !== cq && ((cq = e), wq()),
        e &&
          (HA !== "play" ||
            (A.target.closest && A.target.closest("header, #tabs"))) &&
          A.stopPropagation(),
        e || (SA = { x: A.clientX, y: A.clientY }),
        A.type === "pointerdown" && l.on && (l.t = Math.max(l.t, 1.6)));
    },
    vq = function (A) {
      const e = oA.center(),
        a = oA.b,
        c = Math.hypot(A.clientX - e.x, A.clientY - e.y);
      return A.pointerType === "aim"
        ? c < a.r + 34
        : Math.hypot(a.vx, a.vz) > 25 && c < a.r + 130
          ? !0
          : c < a.r + (A.pointerType === "mouse" ? 14 : 20) ||
            a.tail.some(
              (h) => Math.hypot(A.clientX - h.x, A.clientY - h.z * VA) < 12,
            );
    },
    hq = function (A) {
      if ((Sq && mq(), YA || A.button !== 0 || A.ctrlKey)) return;
      const e = A.pointerType !== "mouse",
        a = A.target.closest && A.target.closest(".mm, .mw, .file input"),
        c = A.target.closest && A.target.closest(".file"),
        h = a
          ? ""
          : HA === "play" &&
              !(A.target.closest && A.target.closest("button, a")) &&
              vq(A)
            ? "yarn"
            : c
              ? "file"
              : !e && A.target === UA("scrub")
                ? "slider"
                : "";
      if (
        h &&
        (A.stopPropagation(),
        (YA = {
          id: A.pointerId,
          what: h,
          x: A.clientX,
          y: A.clientY,
          px: A.clientX,
          py: A.clientY,
          touch: e,
          on: !1,
          t: 0,
          late: setTimeout(oq, 220),
        }),
        h === "file")
      ) {
        const p = c.getBoundingClientRect();
        ((YA.file = c.file),
          (YA.dx = p.left - A.clientX),
          (YA.dy = p.top - A.clientY));
      }
    },
    oq = function () {
      if (!YA || YA.on) return;
      if ((clearTimeout(YA.late), !nA || l.on)) {
        YA.late = setTimeout(oq, 50);
        return;
      }
      const A = YA,
        e = oA.b.r;
      (A.touch && cA.pointerMove(A.px, A.py - XA, performance.now()),
        (
          A.what === "yarn"
            ? cA.grab({ height: (e * 1.45) / tV(), dy: e * z })
            : cA.grab({ height: 2, dy: 0 })
        )
          ? (A.on = !0)
          : A.what !== "file" && (YA = null));
    },
    FA = function () {
      if (Sq || (YA && YA.on)) return;
      if (!nA || l.on) {
        cA.trigger("stretch");
        return;
      }
      const A = oA.center(),
        e = A.x > fA / 2 ? -1 : 1;
      ((Sq = {
        t: 0,
        wait: 0,
        x: A.x,
        y: A.y,
        dir: e,
        w: LA ? tA.q * 0.4 : Math.min(300, fA * 0.5),
        h: Math.min(110, (A.y - q()) * 0.4),
        from: SA && !cq ? { x: SA.x, y: SA.y } : null,
      }),
        cA.pointerMove(A.x, A.y, performance.now()));
    },
    pA = function (A, e) {
      const a = Sq,
        c = oA.center();
      if (!YA) {
        if (
          ((a.wait += e),
          (a.x = c.x),
          (a.y = c.y),
          cA.pointerMove(c.x, c.y, performance.now()),
          A.away > 40 && a.wait < 2.5)
        )
          return;
        if (!cA.grab({ height: (oA.b.r * 1.45) / tV(), dy: oA.b.r * z })) {
          mq();
          return;
        }
        YA = { id: -1, what: "yarn", on: !0, t: 0 };
      }
      a.t += e;
      const h = aq((a.t - 0.35) / 2.9, 0, 1),
        p = h * h * (3 - 2 * h) * B;
      (cA.pointerMove(
        a.x + (a.dir * a.w * (1 - Math.cos(p))) / 2,
        a.y - (a.h * (1 - Math.cos(p))) / 2 - a.h * 0.35 * Math.sin(p),
        performance.now(),
      ),
        a.t > 3.6 && mq());
    },
    mq = function () {
      Sq &&
        ((Sq = null),
        YA && YA.id === -1 && ((YA = null), cA.drop(), (oA.b.vx = oA.b.vz = 0)),
        SA && !cq && cA.pointerMove(SA.x, SA.y, performance.now()));
    },
    qV = function (A) {
      if (Sq) {
        A.pointerType === "mouse" &&
          ((SA = { x: A.clientX, y: A.clientY }), A.stopPropagation());
        return;
      }
      if (!(!YA || A.pointerId !== YA.id)) {
        if (!YA.touch && !(A.buttons & 1)) {
          uq(A);
          return;
        }
        ((YA.px = A.clientX),
          (YA.py = A.clientY),
          YA.file &&
            (YA.moved ||
              Math.hypot(A.clientX - YA.x, A.clientY - YA.y) >
                (YA.touch ? 9 : 4)) &&
            ((YA.moved = !0),
            YA.file.el.classList.add("drag"),
            s.move(YA.file, A.clientX + YA.dx, A.clientY + YA.dy)),
          !YA.on &&
            Math.hypot(A.clientX - YA.x, A.clientY - YA.y) >
              (YA.touch ? 9 : 4) &&
            oq(),
          YA &&
            YA.on &&
            YA.touch &&
            cA.pointerMove(A.clientX, A.clientY - XA, performance.now()));
      }
    },
    uq = function (A) {
      if (!YA || A.pointerId !== YA.id) return;
      const e = YA,
        a = oA.b;
      if (
        ((YA = null),
        clearTimeout(e.late),
        e.file &&
          (e.file.el.classList.remove("drag"),
          !e.moved && A.type === "pointerup" && s.open(e.file, e.x, e.y)),
        e.on)
      ) {
        if ((cA.drop(), e.what === "yarn")) {
          const c = Math.hypot(a.vx, a.vz),
            h = c < 60 ? 0 : Math.min(1, 1100 / c);
          ((a.vx *= h), (a.vz *= h));
        }
      } else
        A.type === "pointerup" &&
          nA &&
          cA.press("left", e.x, e.y, performance.now());
    },
    zq = function () {
      const A = Kq[eA.clip];
      (bA("clips", "clip", eA.clip),
        bA("dirs", "dir", eA.dir),
        bA("speed", "speed", eA.speed),
        UA("bones").setAttribute("aria-pressed", String(eA.bones)),
        (UA("scrub").max = A.frames - 1),
        UA("run").setAttribute("aria-label", eA.on ? "Pause" : "Play"),
        UA("run")
          .querySelector("path")
          .setAttribute(
            "d",
            eA.on
              ? "M5.5 4h2.500v12H5.500zM12 4h2.500v12H12z"
              : "M6 4l10 6-10 6z",
          ),
        (Xq = ""));
    },
    Nq = function (A, e) {
      ((eA.clip = A),
        (eA.frame = e || 0),
        (eA.clock = tq(Kq[A], eA.frame) * Kq[A].duration),
        zq());
    },
    Zq = function (A) {
      const e = Kq[eA.clip].frames;
      ((eA.on = !1), Nq(eA.clip, (A + e) % e));
    },
    Aq = function (A) {
      const e = Kq[eA.clip];
      if (eA.on) {
        eA.clock += A * eA.speed;
        const qA = e.duration + (e.loop ? 0 : 0.6);
        eA.clock >= qA && (eA.clock %= qA);
        const i = Math.min(eA.clock / e.duration, 1);
        eA.frame = Math.min(
          e.frames - 1,
          e.loop ? Math.floor(i * e.frames) : Math.round(i * (e.frames - 1)),
        );
      }
      const a = Math.min(eA.clock / e.duration, 1),
        c = eA.clip + a + eA.dir + eA.bones;
      if (
        c === Xq ||
        ((Xq = c),
        (UA("frame").textContent = `Frame ${eA.frame + 1} of ${e.frames}`),
        (UA("scrub").value = eA.frame),
        AV(),
        !eA.seen)
      )
        return;
      const h = UA("view"),
        p = h.clientWidth,
        T = h.clientHeight,
        R = JA(h, p, T),
        iA = Math.min(p / 158, T / 146),
        W = T * 0.79,
        b = 66 * iA;
      (R.clearRect(0, 0, p, T),
        (R.fillStyle = "#e0e0dd"),
        R.beginPath(),
        R.ellipse(p / 2, W, b, b * VA, 0, 0, B),
        R.fill());
      for (let qA = 0; qA < 8; qA++) {
        const i = (qA * Math.PI) / 4,
          I = b * 0.9,
          E = qA === eA.dir;
        ((R.fillStyle = E ? "#E9B53A" : "#bdbdba"),
          R.beginPath(),
          R.ellipse(
            p / 2 + Math.sin(i) * I,
            W + Math.cos(i) * I * VA,
            E ? 9 : 4,
            (E ? 9 : 4) * VA,
            0,
            0,
            B,
          ),
          R.fill());
      }
      $A(R, eA.clip, a, yA(), {
        x: p / 2,
        y: W,
        scale: iA,
        debug: eA.bones,
        view: [0, 0, p, T],
      });
    },
    nV = function () {
      const A = UA("rows").clientWidth;
      if (A) {
        for (const e of dq) {
          const a = Kq[e.name];
          ((e.cols = A >= 1100 ? 16 : A >= 640 ? 8 : 4),
            (e.n = Math.min(a.frames, A >= 640 ? 16 : 8)),
            (e.w = A),
            (e.cw = A / e.cols),
            (e.s = e.cw / (Lq[e.name] || [118])[0]),
            (e.dx = (Lq[e.name] || [0, 0])[1] * e.s),
            (e.ch = Math.round((e.cw / 118) * 132)),
            (e.h = e.ch * Math.ceil(e.n / e.cols)),
            (e.frames = Array.from({ length: e.n }, (c, h) =>
              a.loop
                ? Math.floor((h * a.frames) / e.n)
                : Math.round((h * (a.frames - 1)) / (e.n - 1)),
            )),
            (e.cv.style.height = e.h + "px"),
            (e.meta.textContent = `${e.n < a.frames ? e.n + " of " : ""}${a.frames} frames, ${+a.duration.toFixed(2)} s`));
        }
        EV();
      }
    },
    SV = function () {
      Rq.done = 0;
    },
    EV = function () {
      for (const A of dq) A.done = !1;
      Xq = "";
    },
    mV = function (A) {
      const e = JA(A.cv, A.w, A.h),
        a = Kq[A.name];
      (e.clearRect(0, 0, A.w, A.h),
        A.frames.forEach((c, h) =>
          $A(e, A.name, tq(a, c), yA(), {
            x: ((h % A.cols) + 0.5) * A.cw + A.dx * Math.sin(yA()),
            y: Math.floor(h / A.cols) * A.ch + A.ch * 0.81,
            scale: A.s,
            debug: eA.bones,
          }),
        ),
        (A.done = !0));
    },
    AV = function () {
      for (const A of dq) {
        const e = A.name === eA.clip;
        if ((A.now.hidden === e && (A.now.hidden = !e), !e || !A.frames))
          continue;
        let a = A.n - 1;
        for (; a > 0 && A.frames[a] > eA.frame; ) a--;
        oV(A, A.now, a);
      }
    },
    oV = function (A, e, a) {
      const c = A.s * 88;
      Object.assign(e.style, {
        width: c + "px",
        height: c * VA + "px",
        left:
          ((a % A.cols) + 0.5) * A.cw + A.dx * Math.sin(yA()) - c / 2 + "px",
        top: Math.floor(a / A.cols) * A.ch + A.ch * 0.81 - (c * VA) / 2 + "px",
      });
    },
    xV = function () {
      for (const A of ["meow", "purr360"]) {
        const e = (Kq[A].label = (kV[Gq()] || VV)[A]),
          a = dq.find((h) => h.name === A);
        ((UA("clips").querySelector(`[data-clip="${A}"]`).textContent = e),
          (a.el.querySelector("h3").firstChild.data = e),
          a.cv.setAttribute("aria-label", e + ", frame by frame"));
        const c = UA("sq-clips").querySelector(`[data-clip="${A}"]`);
        ((c.lastChild.data = e),
          c.setAttribute("aria-label", e + ", all frames"));
      }
      Rq.one &&
        (UA("sq-one").querySelector("h2").textContent = Kq[Rq.one].label);
    },
    YV = function (A) {
      ((Rq.one = A),
        (Rq.t = 0),
        (UA("sq-clips").hidden = !!A),
        (UA("sq-one").hidden = !A),
        A && (UA("sq-one").querySelector("h2").textContent = Kq[A].label),
        nq());
    },
    nq = function () {
      const A = tA.q,
        e = (Rq.cells = []),
        a = 64 * wA(),
        c = (A * 0.985 - a) / 8,
        h = (A * 0.985 - a - 48 * wA()) / 4;
      Rq.done = 0;
      const p = (R, iA, W) => {
          const b = Kq[R];
          return b.loop
            ? Math.floor((iA * b.frames) / W)
            : Math.round(
                ((iA + (W < 9 ? 0.5 : 0)) * (b.frames - 1)) /
                  (W < 9 ? W : W - 1),
              );
        },
        T = (R, iA, W, b, qA, i, I) => {
          const E = qA * (BV[R] || 1),
            S = Lq[R] || [118, 0];
          e.push({
            n: R,
            f: iA,
            x: W + S[1] * E * Math.sin(rA),
            y: b,
            s: E,
            box: [W - i / 2, b - I, W + i / 2, b + I * 0.3],
          });
        };
      if (Rq.one)
        for (let R = 0; R < 16; R++)
          T(
            Rq.one,
            p(Rq.one, R, 16),
            A * (0.14 + 0.24 * (R % 4)),
            a + 48 * wA() + h * ((R >> 2) + 0.83),
            Math.min(1.16, h / 122),
            A * 0.24,
            h * 0.83,
          );
      else
        aV.forEach((R, iA) => {
          for (let W = 0; W < 4; W++)
            T(
              R,
              p(R, W, 4),
              A * (0.02 + 0.48 * (iA % 2) + 0.12 * (W + 0.5)),
              a + c * ((iA >> 1) + 0.83),
              Math.min(0.75, c / 150),
              A * 0.13,
              c * 0.74,
            );
        });
    },
    kq = function (A) {
      const e = JA(Rq.cv, tA.q, tA.q),
        a = Rq.cells;
      Rq.done || e.clearRect(0, 0, tA.q, tA.q);
      for (let h = 0; h < 6 && Rq.done < a.length; h++) {
        const p = a[Rq.done++];
        $A(e, p.n, tq(Kq[p.n], p.f), rA, {
          x: p.x,
          y: p.y,
          scale: p.s,
          view: p.box,
        });
      }
      lA.matches || (Rq.t += A);
      const c = (h, p) => {
        const T = p.s * 88,
          R = h.parentNode,
          iA = p.x - R.offsetLeft - T / 2,
          W = p.y - R.offsetTop - (T * VA) / 2;
        h.style.cssText = `width:${T}px;height:${T * VA}px;left:${iA}px;top:${W}px`;
      };
      if (Rq.one) {
        let h = UA("sq-one").querySelector("i");
        h || UA("sq-one").prepend((h = document.createElement("i")));
        const p = Kq[Rq.one];
        c(h, a[Math.floor((Rq.t / Math.max(p.duration, 1.2)) * 16) % 16]);
      } else
        for (const [h, p] of [...UA("sq-clips").children].entries()) {
          const T = a[h * 4 + (Math.floor(Rq.t / 0.42 + (h >> 1) * 0.5) % 4)];
          if (p.at !== T) {
            p.at = T;
            const R = UA("sq-clips"),
              iA = T.s * 80;
            p.firstChild.style.cssText = `width:${iA}px;height:${iA * VA}px;left:${T.x - R.offsetLeft - p.offsetLeft - iA / 2}px;top:${T.y - R.offsetTop - p.offsetTop - (iA * VA) / 2}px`;
          }
        }
    },
    Hq = function ([A, e]) {
      if (A === HA && e === LA) return;
      const a = !HA,
        c = HA === "play" && LA === e;
      ((HA = A),
        (LA = e),
        QA.classList.toggle("play", A === "play" || e),
        QA.classList.toggle("post", e),
        (UA("square").hidden = !e),
        (UA("view-play").hidden = A !== "play"),
        (UA("view-sheet").hidden = A !== "sheet" || e),
        (UA("sq-sheet").hidden = A !== "sheet" || !e),
        (UA("sq-rig").hidden = A !== "rig"));
      for (const h of document.querySelectorAll("nav a"))
        h.getAttribute("href").startsWith("#") &&
          ((e ? h.hash === "#x" : h.hash === "#" + A)
            ? h.setAttribute("aria-current", "page")
            : h.removeAttribute("aria-current"));
      for (const h of UA("tabs").children)
        h.setAttribute("aria-pressed", String(h.dataset.tab === A));
      (A === "rig"
        ? UA("sq-rig").append(UA("player"))
        : UA("view-sheet").prepend(UA("player")),
        scrollTo(0, 0),
        (GA.length = 0),
        (o = !c),
        a && A === "play"
          ? (Q(), (l.on = !0), cA.setLoading(!0), cA.setScale(Oq()))
          : ((l.on = !1), (xq = 0), cA.setLoading(!1)),
        mq(),
        YA && uq({ pointerId: YA.id, type: "view" }),
        vA(),
        y(),
        A === "sheet" && !e && !SA && !a
          ? cA.pointerMove(Tq(), uV, performance.now())
          : A === "play" &&
            !SA &&
            !a &&
            cA.pointerMove(
              fA / 2 - 20 * tV(),
              (q() + V()) / 2 + 20,
              performance.now(),
            ));
    },
    Q = function () {
      const A = innerHeight < 480 ? 52 : innerWidth <= 720 ? 60 : 72,
        e = innerHeight - A - 16;
      ((tA.q = Math.max(240, Math.floor(Math.min(innerWidth - 16, e) / 2) * 2)),
        (tA.x = Math.round((innerWidth - tA.q) / 2)),
        (tA.y = Math.round(A + Math.max(0, e - tA.q) / 2)),
        QA.style.setProperty("--q", tA.q + "px"),
        QA.style.setProperty("--u", wA() + "px"),
        QA.style.setProperty("--pad", Wq() + "px"),
        QA.style.setProperty(
          "--m",
          Math.max(tA.q / 771, Math.min(1, (tA.q - 40) / 540)) + "px",
        ),
        QA.style.setProperty("--qx", tA.x + "px"),
        QA.style.setProperty("--qy", tA.y + "px"));
    },
    y = function () {
      (Q(),
        (fA = innerWidth),
        (eq = innerHeight),
        (iq = JA(Eq, fA, eq)),
        iq.clearRect(0, 0, fA, eq),
        (t = []),
        cA.setBounds(fA, eq),
        l.on || cA.setScale(tV()),
        (L = 0),
        (UA("over").hidden = !0),
        HA === "play" &&
          (oA.bounds(
            LA ? tA.x : 0,
            LA ? tA.q : fA,
            q(),
            V(),
            LA ? fq() : Qq() ? 1.2 : 1.15,
            o,
          ),
          (o = !1)),
        (_A = null),
        wq(),
        IV());
      for (const A of PA) A.shown = null;
      (HA === "play" ? n() : M.el.classList.remove("on"),
        s.leave(),
        s.any ? s.put() : HA === "play" && s.add("meow.txt", "txt"),
        HA === "rig"
          ? zq()
          : LA
            ? (Pq(), nq())
            : HA === "sheet" && (nV(), zq()));
    },
    J = function (A) {
      if (!(A[0] === HA && A[1] === LA)) {
        try {
          history.pushState(null, "", iV(...A));
        } catch {
          location.hash = iV(...A);
        }
        Hq(A);
      }
    },
    X = function (A) {
      requestAnimationFrame(X);
      const e = Math.min((A - (G || A - 16)) / 1e3, 0.05);
      if (((G = A), !(e <= 0)))
        if ((rq(e, performance.now()), HA === "play")) eV(e);
        else if (HA === "rig") Aq(e);
        else if (LA) kq(e);
        else {
          Aq(e);
          const a = dq.find((c) => c.near && !c.done);
          a && (mV(a), AV());
        }
    };
  const UA = (A) => document.getElementById(A),
    { clips: Kq, names: aV } = CatClips,
    B = Math.PI * 2,
    VA = Math.sin(CatRig.ELEVATION),
    z = Math.cos(CatRig.ELEVATION),
    rA = -Math.PI / 4,
    aq = (A, e, a) => (A < e ? e : A > a ? a : A),
    qq = (A) => ((A = aq(A, 0, 1)), A * A * (3 - 2 * A)),
    QA = document.documentElement,
    lA = matchMedia("(prefers-reduced-motion: reduce)");
  (QA.classList.add("live"), QA.style.setProperty("--tilt", VA));
  const OA = "cat-cursor-coat",
    jA = () => CatRig.ANIMALS[CatRig.animal],
    Gq = () => jA().kind || CatRig.animal,
    Iq = (A) => !!CatRig.COATS[A].animal;
  try {
    const A = localStorage.getItem(OA);
    CatRig.COATS[A] && !Iq(A) && (CatRig.coat = A);
  } catch {}
  ((CatClips.animal = CatRig.animal),
    (UA("cats").innerHTML = Object.entries(CatRig.COATS)
      .map(
        ([A, e]) =>
          `<button type="button" data-coat="${A}" ${Iq(A) ? 'aria-disabled="true" ' : ""}aria-label="${e.label}${Iq(A) ? ", coming soon" : ""}" title="${e.label}${Iq(A) ? ", coming soon" : ""}"><canvas aria-hidden="true"></canvas></button>`,
      )
      .join("")),
    UA("cats").addEventListener("click", (A) => {
      const e = A.target.closest("button");
      if (!e) return;
      const a = UA("cats").classList.contains("open");
      if (
        (gq(!a && getComputedStyle(UA("pick")).width === "44px"),
        Iq(e.dataset.coat))
      ) {
        Fq(e.dataset.coat);
        return;
      }
      if ((DV(), e.dataset.coat !== CatRig.coat)) {
        ((CatRig.coat = e.dataset.coat), (CatClips.animal = CatRig.animal));
        try {
          localStorage.setItem(OA, CatRig.coat);
        } catch {}
        (IV(), wq(), xV(), EV(), Pq(), SV());
        for (const c of PA) c.shown = null;
        (l.on || cA.setScale(tV()), MV.swap());
      }
    }));
  let yq = 0;
  (addEventListener(
    "pointerdown",
    (A) => {
      UA("cats").classList.contains("open") &&
        !A.target.closest("#cats") &&
        gq(!1);
    },
    !0,
  ),
    addEventListener("keydown", (A) => {
      A.key === "Escape" && UA("cats").classList.contains("open") && gq(!1);
    }));
  const Eq = UA("cat");
  let fA = innerWidth,
    eq = innerHeight,
    iq = JA(Eq, fA, eq),
    cq = matchMedia("(hover: none)").matches,
    HA = "",
    LA = !1;
  const tA = { x: 0, y: 0, q: 0 },
    Qq = () => Math.min(fA, eq) < 560,
    wA = () => Math.min(1, tA.q / 600),
    Wq = () => Math.max(16 * wA(), tA.q * 0.055),
    tV = () => fq() * (jA().scale || 1),
    fq = () =>
      LA && HA === "play"
        ? 1.16 * Math.max(0.8, wA())
        : HA !== "play" && HA
          ? 0.85
          : Qq()
            ? 1.3
            : 1.16,
    Oq = () =>
      LA
        ? Math.min(tA.q / 200, (V() - q()) / 150, 3.9)
        : Math.min(fA / 185, (eq - 220) / 138, 3.9),
    wV = {
      "#sheet": ["sheet", !1],
      "#x": ["play", !0],
      "#x-sheet": ["sheet", !0],
      "#x-mechanism": ["rig", !0],
    },
    _q = () => wV[location.hash] || ["play", !1],
    iV = (A, e) =>
      e ? { play: "#x", sheet: "#x-sheet", rig: "#x-mechanism" }[A] : "#" + A,
    Tq = () => fA / 2 - 34,
    gV = () => eq * 0.54,
    uV = 98,
    cA = CatController.create({
      x: Tq(),
      y: _q()[0] === "sheet" ? uV : gV(),
      scale: tV(),
      reducedMotion: lA.matches,
    });
  cA.setBounds(fA, eq);
  let lq = "idle",
    _A = null,
    SA = null,
    ZA = null;
  cA.on("state", (A) => {
    lq = A.state;
  });
  const oA = (() => {
      const A = {
          x: 0,
          z: 0,
          y: 0,
          vx: 0,
          vz: 0,
          vy: 0,
          r: 20,
          tail: [],
          m: [0.8, 0.36, 0.48, -0.6, 0.48, 0.64, 0, -0.8, 0.6],
        },
        e = { x0: 0, x1: 1, z0: 0, z1: 1 };
      let a = !1;
      const c = [];
      for (let E = 0; E < 3; E++)
        for (const S of [1, -1])
          for (let U = -2; U <= 2; U++) {
            const m = (E + 1) % 3,
              D = U * 0.27,
              u = Math.sqrt(1 - D * D),
              k = [];
            for (let f = -9; f <= 9; f++) {
              const v = (f / 9) * 0.86,
                BA = [0, 0, 0];
              ((BA[m] = D),
                (BA[E] = S * u * Math.cos(v)),
                (BA[3 - E - m] = u * Math.sin(v)),
                Math.abs(BA[E]) >=
                  Math.max(Math.abs(BA[m]), Math.abs(BA[3 - E - m])) - 0.03 &&
                  k.push(BA));
            }
            k.length > 1 && c.push(k);
          }
      function h(E, S, U, m, D, u) {
        ((A.r = 17 * D),
          u && ((a = !1), (A.tail = []), (A.vx = A.vz = A.vy = A.y = 0)));
        const k = A.r + 8;
        if (
          ((e.x0 = E + k),
          (e.x1 = E + S - k - A.r * 0.4),
          (e.z0 = (U + k * 1.2) / VA),
          (e.z1 = (m - A.r * 0.6) / VA),
          !a)
        ) {
          ((a = !0),
            (A.x = E + S * (S < 560 ? 0.8 : 0.74)),
            (A.z = (U + (m - U) * (S < 560 ? 0.88 : 0.78)) / VA));
          for (let f = 0; f < 15; f++)
            A.tail.push({
              x: A.x + A.r * 0.2 + f * A.r * 0.2,
              z: A.z + A.r * 0.5 + Math.sin(f * 0.62) * A.r * 0.42,
            });
        }
        ((A.x = aq(A.x, e.x0, e.x1)), (A.z = aq(A.z, e.z0, e.z1)));
      }
      function p(E, S) {
        const U = Math.hypot(E, S);
        if (U < 1e-4) return;
        const m = U / A.r,
          D = S / U,
          u = -E / U,
          k = Math.cos(m),
          f = Math.sin(m),
          v = 1 - k,
          BA = [
            v * D * D + k,
            -f * u,
            v * D * u,
            f * u,
            k,
            -f * D,
            v * D * u,
            f * D,
            v * u * u + k,
          ],
          uA = A.m,
          AA = [];
        for (let N = 0; N < 3; N++)
          for (let O = 0; O < 3; O++)
            AA.push(
              BA[N * 3] * uA[O] +
                BA[N * 3 + 1] * uA[3 + O] +
                BA[N * 3 + 2] * uA[6 + O],
            );
        A.m = AA;
      }
      function T(E, S, U) {
        ((A.vx += E), (A.vz += S), (A.vy = Math.max(A.vy, U || 0)));
        const m = Math.hypot(A.vx, A.vz),
          D = 1500;
        m > D && ((A.vx *= D / m), (A.vz *= D / m));
      }
      function R(E, S, U) {
        const m = E - A.x,
          D = S - A.z,
          u = 1 - Math.exp(-U / 0.06),
          k = 1 / Math.max(U, 0.004);
        ((A.x = E),
          (A.z = S),
          (A.y = A.vy = 0),
          p(m, D),
          (A.vx += (m * k - A.vx) * u),
          (A.vz += (D * k - A.vz) * u));
      }
      function iA(E, S) {
        const U = S ? 0 : Math.hypot(A.vx, A.vz),
          m = 1 - Math.exp(-E / 0.09);
        if (!S)
          for (const [f, v, BA] of [
            ["x", e.x0, e.x1],
            ["z", e.z0, e.z1],
          ]) {
            const uA = A[f] < v ? v - A[f] : A[f] > BA ? BA - A[f] : 0;
            uA &&
              ((A[f] += Math.abs(uA) < 0.5 ? uA : uA * m), (A["v" + f] = 0));
          }
        if (U > 0) {
          const f = Math.max(0, U * Math.exp(-1.05 * E) - 46 * E),
            v = f / U;
          ((A.vx *= v), (A.vz *= v));
          const BA = A.vx * E,
            uA = A.vz * E;
          ((A.x += BA),
            (A.z += uA),
            p(BA, uA),
            A.x < e.x0 &&
              A.vx < 0 &&
              ((A.x = e.x0), (A.vx = Math.abs(A.vx) * 0.72)),
            A.x > e.x1 &&
              A.vx > 0 &&
              ((A.x = e.x1), (A.vx = -Math.abs(A.vx) * 0.72)),
            A.z < e.z0 &&
              A.vz < 0 &&
              ((A.z = e.z0), (A.vz = Math.abs(A.vz) * 0.72)),
            A.z > e.z1 &&
              A.vz > 0 &&
              ((A.z = e.z1), (A.vz = -Math.abs(A.vz) * 0.72)));
        }
        (A.y > 0 || A.vy > 0) &&
          ((A.vy -= 1500 * E),
          (A.y += A.vy * E),
          A.y <= 0 && ((A.y = 0), (A.vy = A.vy < -90 ? -A.vy * 0.42 : 0)));
        let D = A.x,
          u = A.z,
          k = A.r * 0.55;
        for (let f = 0; f < A.tail.length; f++) {
          const v = A.tail[f],
            BA = v.x - D,
            uA = v.z - u,
            AA = Math.hypot(BA, uA) || 1;
          if (AA > k) {
            const N = BA / AA,
              O = uA / AA,
              H = Math.min(AA - k, k) * 0.5 * Math.sin(f * 0.75);
            ((v.x = D + N * k - O * H), (v.z = u + O * k + N * H));
          }
          ((D = v.x), (u = v.z), (k = A.r * 0.24));
        }
      }
      function W(E, S) {
        (E.beginPath(), E.moveTo(S[0].x, S[0].y));
        for (let m = 1; m < S.length - 1; m++)
          E.quadraticCurveTo(
            S[m].x,
            S[m].y,
            (S[m].x + S[m + 1].x) / 2,
            (S[m].y + S[m + 1].y) / 2,
          );
        const U = S[S.length - 1];
        E.lineTo(U.x, U.y);
      }
      const b = () => ({ x: A.x, y: A.z * VA - (A.y + A.r) * z });
      function qA(E) {
        const S = A.r,
          U = A.x + S * 0.5 + A.y * 0.34,
          m = A.z * VA + S * 0.1 + A.y * 0.08;
        E.fillStyle = "rgba(0,0,0,.03)";
        for (let D = 0; D < 6; D++) {
          const u = S * (1.22 - D * 0.12);
          (E.beginPath(), E.ellipse(U, m, u, u * VA, 0, 0, B), E.fill());
        }
      }
      function i(E) {
        const S = A.r,
          U = b();
        (E.save(), (E.lineCap = E.lineJoin = "round"), qA(E));
        const m = [{ x: A.x, y: A.z * VA - 2 }].concat(
          A.tail.map((u) => ({ x: u.x, y: u.z * VA - 1.5 })),
        );
        (W(E, m),
          (E.strokeStyle = "#F6F6F3"),
          (E.lineWidth = S * 0.135 + 5),
          E.stroke(),
          E.beginPath(),
          E.arc(U.x, U.y, S + 3.4, 0, B),
          (E.fillStyle = "#F6F6F3"),
          E.fill(),
          W(E, m),
          (E.strokeStyle = "#E9B53A"),
          (E.lineWidth = S * 0.135),
          E.stroke(),
          E.beginPath(),
          E.arc(U.x, U.y, S, 0, B),
          (E.fillStyle = "#E9B53A"),
          E.fill(),
          E.clip(),
          (E.strokeStyle = "#B98717"),
          (E.lineWidth = Math.max(1.3, S * 0.085)),
          E.beginPath());
        const D = A.m;
        for (const u of c) {
          let k = !1;
          for (const f of u) {
            const v = D[0] * f[0] + D[1] * f[1] + D[2] * f[2],
              BA = D[3] * f[0] + D[4] * f[1] + D[5] * f[2],
              uA = D[6] * f[0] + D[7] * f[1] + D[8] * f[2];
            if (uA * z + BA * VA < 0) {
              k = !1;
              continue;
            }
            const AA = U.x + v * S,
              N = U.y + (uA * VA - BA * z) * S;
            (k ? E.lineTo(AA, N) : E.moveTo(AA, N), (k = !0));
          }
        }
        (E.stroke(), E.restore());
      }
      function I() {
        let E = A.x - A.r * 1.5,
          S = A.x + A.r * 2 + A.y * 0.4,
          U = A.z * VA - (A.y + A.r * 2) * z - 8,
          m = A.z * VA + A.r * 1.3;
        for (const D of A.tail)
          ((E = Math.min(E, D.x)),
            (S = Math.max(S, D.x)),
            (U = Math.min(U, D.z * VA)),
            (m = Math.max(m, D.z * VA)));
        return [E - 8, U - 8, S + 8, m + 8];
      }
      return {
        b: A,
        box: e,
        bounds: h,
        push: T,
        step: iA,
        carry: R,
        center: b,
        draw: i,
        box2: I,
      };
    })(),
    GA = [];
  cA.on("hit", ({ side: A, x: e, y: a }) => {
    if (HA !== "play") return;
    const c = tV(),
      h = oA.b,
      p = ZA ? ZA.pose.root.yaw : rA;
    lA.matches || GA.push({ x: e, y: a, t: 0, s: A === "both" ? c * 1.4 : c });
    const T = h.x - e,
      R = h.z - a / VA,
      iA = Math.hypot(T, R);
    if (iA > h.r + 26 * c) return;
    const W = A === "both" ? 0 : A === "left" ? -0.22 : 0.22,
      b = p + W,
      qA = iA > 4 ? 0.45 / iA : 0;
    let i = Math.sin(b) + T * qA,
      I = Math.cos(b) + R * qA;
    const E = Math.hypot(i, I) || 1,
      S = (760 + 160 * c) * (A === "both" ? 1.4 : 1);
    ((h.vx *= 0.2), (h.vz *= 0.2), oA.push((i / E) * S, (I / E) * S, 210));
  });
  const PA = [
    {
      id: "move",
      mouse: "Move",
      touch: "Walk",
      clip: "walk",
      still: 0.3,
      s: 1,
      states: ["walk", "run"],
    },
    {
      id: "left",
      mouse: "Left click",
      touch: "Tap",
      clip: "pawLeft",
      still: 0.27,
      s: 1,
      states: ["pawLeft"],
    },
    {
      id: "right",
      mouse: "Right click",
      touch: "Long press",
      clip: "pawRight",
      still: 0.27,
      s: 1,
      states: ["pawRight"],
    },
    {
      id: "both",
      mouse: "Middle click",
      touch: "Three fingers",
      clip: "pawBoth",
      still: 0.27,
      s: 0.94,
      states: ["pawBoth"],
    },
    {
      id: "drag",
      mouse: "Drag yarn",
      touch: "Drag yarn",
      clip: "stretch",
      still: 0.2,
      s: 0.94,
      states: ["stretch"],
    },
    {
      id: "load",
      mouse: "Load",
      touch: "Load",
      clip: "loading",
      still: 0,
      s: 1,
      states: ["loading"],
    },
    {
      id: "scroll",
      mouse: "Scroll",
      touch: "Two fingers",
      clip: "roll",
      still: 0.86,
      s: 1,
      states: ["roll"],
    },
    {
      id: "meow",
      mouse: "Volume",
      touch: "Meow",
      clip: "meow",
      still: 0.4,
      s: 0.84,
      states: ["meow"],
    },
    {
      id: "gentle",
      mouse: "Shake gently",
      touch: "Shake gently",
      clip: "purr360",
      still: 0.18,
      s: 0.94,
      states: ["purr360"],
    },
    {
      id: "hard",
      mouse: "Shake hard",
      touch: "Shake hard",
      clip: "spinFall",
      still: 0.74,
      s: 0.84,
      states: ["spinFall"],
    },
    {
      id: "rest",
      mouse: "Rest",
      touch: "Rest",
      clip: "sleep",
      still: 0.4,
      s: 1,
      states: ["sit", "lieDown", "sleep"],
    },
  ];
  UA("moves").innerHTML =
    PA.map(
      (A) =>
        `<button type="button" id="move-${A.id}"><i></i><canvas aria-hidden="true"></canvas><span></span></button>`,
    ).join("") +
    '<button type="button" id="swap"><i></i><canvas aria-hidden="true"></canvas><span></span></button>';
  const Uq = UA("swap");
  Uq.onclick = () => {
    const A = pq();
    document.querySelector(`#cats [data-coat="${A}"]`).click();
  };
  for (const A of ["pointerdown", "pointerup"])
    Uq.addEventListener(A, (e) => e.stopPropagation());
  const pq = () => {
    const A = Object.keys(CatRig.COATS).filter((e) => !Iq(e));
    return A[(A.indexOf(CatRig.coat) + 1) % A.length];
  };
  for (const A of PA) {
    ((A.el = UA("move-" + A.id)),
      (A.cv = A.el.querySelector("canvas")),
      (A.text = A.el.querySelector("span")),
      (A.disc = A.el.querySelector("i")),
      A.el.addEventListener("click", () => lV(A.id)),
      A.el.addEventListener("pointerenter", (e) => {
        e.pointerType === "mouse" && (A.hover = !0);
      }),
      A.el.addEventListener("pointerleave", () => {
        A.hover = !1;
      }));
    for (const e of ["pointerdown", "pointerup"])
      A.el.addEventListener(e, (a) => a.stopPropagation());
  }
  const Bq = 4;
  let $q = !1,
    xq = 0,
    RA = 0,
    rV = -1;
  (addEventListener("keydown", (A) => {
    (A.key || "").toLowerCase() !== "l" ||
      A.repeat ||
      A.ctrlKey ||
      A.metaKey ||
      A.altKey ||
      l.on ||
      (A.target.closest && A.target.closest("input[type=text]")) ||
      lV("load");
  }),
    UA("move-load").setAttribute("aria-keyshortcuts", "L"));
  const MV = (() => {
    const A = "cat-cursor-sound",
      e = {},
      a = {},
      c = {};
    let h = !0,
      p = null,
      T = null,
      R = -1e9;
    try {
      h = localStorage.getItem(A) !== "off";
    } catch {}
    function iA() {
      if (!(!h || document.hidden)) {
        if (!p) {
          const AA = window.AudioContext || window.webkitAudioContext;
          if (!AA) return;
          ((p = new AA()), (T = p.createGain()), T.connect(p.destination));
          for (const N in JV)
            if (typeof JV[N] == "string") {
              const O = atob(JV[N]),
                H = new Uint8Array(O.length);
              for (let aA = 0; aA < O.length; aA++) H[aA] = O.charCodeAt(aA);
              p.decodeAudioData(
                H.buffer,
                (aA) => {
                  e[N] = aA;
                },
                () => {},
              );
            }
        }
        if (p.state !== "running") {
          const AA = p.resume();
          AA && AA.catch(() => {});
        }
      }
    }
    const W = (AA) =>
        h && p && p.state === "running" && !document.hidden && e[AA],
      b = () =>
        CatRig.coat === "orange" ? 0.88 : CatRig.coat === "black" ? 1.06 : 1,
      qA = () => JV.voices[CatRig.animal] || JV.voices[Gq()] || JV.voices.cat;
    function i(AA, N, O) {
      const H = p.createBufferSource(),
        aA = p.createGain();
      return (
        (H.buffer = e[AA]),
        (H.playbackRate.value = N),
        (aA.gain.value = O),
        H.connect(aA),
        aA.connect(T),
        { s: H, g: aA }
      );
    }
    function I(AA, N) {
      if (((N = N || {}), !W(AA))) return null;
      const O = p.currentTime,
        H = N.group || AA;
      if (O - (c[H] == null ? -9 : c[H]) < (N.gap || 0.04)) return null;
      c[H] = O;
      const aA = i(
        AA,
        (N.rate || 1) *
          (1 + (Math.random() - 0.5) * (N.vary == null ? 0.1 : N.vary)),
        N.gain || 1,
      );
      return (aA.s.start(), aA);
    }
    function E(AA, N, O) {
      O = O || {};
      const H = a[AA];
      if (N && !H) {
        if (!W(AA)) return;
        const aA = i(AA, O.rate || 1, 0),
          [MA, x] = JV.loops[AA],
          gA = p.currentTime;
        ((aA.s.loop = !0),
          (aA.s.loopStart = MA),
          (aA.s.loopEnd = MA + x),
          aA.g.gain.setValueAtTime(1e-4, gA),
          aA.g.gain.linearRampToValueAtTime(O.gain || 1, gA + (O.fade || 0.2)),
          aA.s.start(gA, MA),
          (a[AA] = aA));
      } else if (!N && H) {
        const aA = p.currentTime;
        (H.g.gain.cancelScheduledValues(aA),
          H.g.gain.setTargetAtTime(0, aA, (O.out || 0.2) / 3),
          H.s.stop(aA + (O.out || 0.2) * 2),
          delete a[AA]);
      }
    }
    function S() {
      for (const AA in a) E(AA, !1, { out: 0.05 });
      if (U) {
        try {
          U.s.stop();
        } catch {}
        U = null;
      }
    }
    let U = null,
      m = 0;
    function D(AA) {
      const N = qA().wait;
      N ? setTimeout(() => u(AA), N * 1e3) : u(AA);
    }
    function u(AA) {
      const N = qA(),
        O = N.loud,
        H =
          AA > 0.5
            ? O[(m = (m + 1 + Math.floor(Math.random() * 2)) % O.length)]
            : N.soft[Math.floor(Math.random() * N.soft.length)];
      if (
        !I(H, { rate: b(), gap: AA > 0.5 ? 0.7 : 0.35, group: "meow" }) ||
        !N.again
      )
        return;
      const aA = O[(m + 1) % O.length],
        MA = CatRig.animal;
      AA > 0.5 &&
        setTimeout(() => {
          CatRig.animal === MA && I(aA, { gain: 0.8 });
        }, N.again * 1e3);
    }
    function k(AA) {
      I(AA === "both" ? "pats" : "pat", { vary: 0.16 });
    }
    function f(AA, N) {
      (AA === "stretch"
        ? I("rub")
        : N === "stretch" && AA !== "spinFall" && I("drop"),
        AA === "spinFall"
          ? (U = I("fall", { vary: 0 }))
          : N === "spinFall" && (U = null),
        AA === "sleep" && (R = performance.now()));
    }
    function v(AA) {
      if (!p) return;
      const N = qA();
      (E(N.happy, AA === "purr360", { rate: b(), fade: 0.35, out: 0.6 }),
        E("roll", AA === "roll", { fade: 0.08, out: 0.12 }),
        E(N.sleep, AA === "sleep" && performance.now() - R < 14e3, {
          rate: b(),
          fade: 1.2,
          out: 1.6,
        }));
    }
    function BA() {
      for (const AA in JV.voices)
        for (const N of ["happy", "sleep"]) {
          const O = JV.voices[AA][N];
          O !== qA()[N] && E(O, !1, { out: 0.15 });
        }
    }
    function uA() {
      const AA = UA("sound");
      (AA.setAttribute("aria-pressed", h),
        (AA.title = h ? "Sound on" : "Sound off"));
    }
    UA("sound").addEventListener("click", () => {
      ((h = !h), uA());
      try {
        localStorage.setItem(A, h ? "on" : "off");
      } catch {}
      h ? iA() : S();
    });
    for (const AA of ["pointerdown", "pointerup", "keydown", "touchend"])
      addEventListener(AA, iA, { capture: !0, passive: !0 });
    return (
      document.addEventListener("visibilitychange", () => {
        p && (document.hidden ? (S(), p.suspend()) : h && iA());
      }),
      uA(),
      { meow: D, paw: k, change: f, frame: v, swap: BA }
    );
  })();
  (cA.on("hit", (A) => MV.paw(A.side)),
    cA.on("meow", (A) => MV.meow(A.loud)),
    cA.on("state", (A) => MV.change(A.state, A.prev)));
  const M = {
    el: UA("vol"),
    level: 50,
    mute: !1,
    shown: 50,
    id: null,
    hide: 0,
    back: 0,
  };
  try {
    const A = localStorage.getItem("cat-cursor-volume");
    A != null && A >= 0 && A <= 100 && (M.level = +A);
  } catch {}
  (addEventListener(
    "keydown",
    (A) => {
      const e =
        /Volume(Up|Down|Mute)$/.exec(A.key || "") ||
        /Volume(Up|Down|Mute)$/.exec(A.code || "");
      e &&
        (e[1] === "Mute"
          ? (A.repeat || (M.mute = !M.mute), d(M.level))
          : ((M.mute = !1), d(M.level + (e[1] === "Up" ? 2 : -2))));
    },
    !0,
  ),
    M.el.addEventListener("pointerdown", (A) => {
      if ((A.stopPropagation(), !(A.button || M.id != null))) {
        ((M.id = A.pointerId), M.el.classList.add("held"));
        try {
          M.el.setPointerCapture(A.pointerId);
        } catch {}
        Y(A);
      }
    }),
    M.el.addEventListener("pointermove", (A) => {
      A.pointerId === M.id ? Y(A) : hA();
    }));
  for (const A of ["pointerup", "pointercancel", "lostpointercapture"])
    M.el.addEventListener(A, (e) => {
      (e.stopPropagation(),
        e.pointerId === M.id &&
          ((M.id = null), M.el.classList.remove("held"), hA()));
    });
  (M.el.addEventListener("keydown", (A) => {
    const e = { ArrowUp: 2, ArrowRight: 2, ArrowDown: -2, ArrowLeft: -2 }[
      A.key
    ];
    e &&
      (A.preventDefault(),
      (M.mute = !1),
      d(M.level + e),
      cA.meow(e > 0 ? 1 : 0));
  }),
    _(M.level));
  const s = (() => {
    const A = [],
      e = [],
      a = {
        Red: "#ff5147",
        Orange: "#ff9f0a",
        Yellow: "#ffd012",
        Green: "#32d058",
        Blue: "#2f8cff",
        Purple: "#bf5af2",
        Gray: "#98989d",
      },
      c =
        "M13 3.5h25.5L53 18v40.5a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2v-53a2 2 0 0 1 2-2z",
      h =
        '<path d="M18 25h28M18 30h24M18 35h27M18 40h16" stroke="#c9c9ce" stroke-width="1.6" stroke-linecap="round"/>',
      p =
        '<path d="M31 4v32" stroke="#a9a9ae" stroke-width="4" stroke-dasharray="2.4 2.4"/><rect x="28" y="35" width="6" height="9" rx="1.6" fill="#a9a9ae"/>',
      T = (K) =>
        `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="${c}" fill="#fdfdfd" stroke="rgba(0,0,0,.2)" stroke-width=".7"/>${K.kind === "zip" ? p : h}<path d="M38.500 3.500V16a2 2 0 0 0 2 2H53z" fill="#e9e9ec" stroke="rgba(0,0,0,.18)" stroke-width=".7" stroke-linejoin="round"/><text x="32" y="54.500" text-anchor="middle" font-size="9.500" font-weight="600" fill="#8c8c91">${K.kind === "zip" ? "ZIP" : "TXT"}</text>${K.kind === "alias" ? '<rect x="6" y="46" width="16" height="16" rx="3" fill="#fff" stroke="rgba(0,0,0,.25)" stroke-width=".7"/><path d="M10 58.500c0-5 2.500-7 7-7M14 48.700l3.500 2.800-3.500 2.800" fill="none" stroke="#111" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/>' : ""}</svg>`,
      R = (K) =>
        K.replace(
          /[&<>"]/g,
          (sA) =>
            ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[sA],
        ),
      iA = () => {
        const K = LA ? Math.max(0.72, wA()) : Qq() ? 0.86 : 1,
          sA = LA ? tA.x : 0,
          dA = LA ? tA.q : fA,
          $ = q();
        return {
          k: K,
          x: sA,
          y: $,
          w: dA - 92 * K,
          h: Math.max(0, V() - $ - 100 * K),
        };
      };
    function W(K) {
      const sA = iA();
      (K.el.style.setProperty("--k", sA.k),
        (K.el.style.left = sA.x + K.x * sA.w + "px"),
        (K.el.style.top = sA.y + K.y * sA.h + "px"));
    }
    function b(K, sA, dA) {
      const $ = iA();
      ((K.x = aq((sA - $.x) / $.w, 0, 1)),
        (K.y = $.h ? aq((dA - $.y) / $.h, 0, 1) : 0),
        W(K));
    }
    function qA(K) {
      ((K.el.querySelector(".pic").innerHTML = T(K)),
        (K.el.querySelector(".name").innerHTML =
          (K.tag ? `<u style="background:${a[K.tag]}"></u>` : "") + R(K.name)),
        K.el.setAttribute("aria-label", K.name));
    }
    function i(K) {
      const sA = iA(),
        dA = 96 * sA.k,
        $ = 104 * sA.k;
      for (let KA = 0; KA < 9; KA++)
        for (let Dq = 0; Dq * $ <= sA.h + 1; Dq++) {
          const bq = sA.x + sA.w - 10 * sA.k - KA * dA,
            QV = sA.y + 6 * sA.k + Dq * $;
          if (bq < sA.x) break;
          if (
            A.every(
              (hV) =>
                hV === K ||
                Math.abs(parseFloat(hV.el.style.left) - bq) > dA * 0.7 ||
                Math.abs(parseFloat(hV.el.style.top) - QV) > $ * 0.7,
            )
          ) {
            b(K, bq, Math.min(QV, sA.y + sA.h));
            return;
          }
        }
      ((K.x = Math.random()), (K.y = Math.random()), W(K));
    }
    function I(K, sA) {
      const dA = document.createElement("div"),
        $ = { el: dA, name: K, kind: sA, tag: "", x: 1, y: 0 };
      return (
        (dA.className = "file"),
        (dA.tabIndex = 0),
        dA.setAttribute("role", "button"),
        dA.setAttribute("aria-haspopup", "menu"),
        (dA.innerHTML = '<span class="pic"></span><span class="name"></span>'),
        (dA.file = $),
        dA.addEventListener("contextmenu", (KA) => {
          (KA.preventDefault(),
            KA.target.closest("input") || NA($, KA.clientX, KA.clientY));
        }),
        dA.addEventListener("keydown", (KA) => {
          if (KA.target !== dA || (KA.key !== "Enter" && KA.key !== " "))
            return;
          KA.preventDefault();
          const Dq = dA.getBoundingClientRect();
          NA($, Dq.left + Dq.width / 2, Dq.top + Dq.height / 2, !0);
        }),
        UA("view-play").append(dA),
        qA($),
        A.push($),
        i($),
        $
      );
    }
    const E = (K) => {
        const [, sA, dA] = /^(.*?)(\.[^.]*)?$/.exec(K);
        let $ = K,
          KA = 2;
        for (; A.some((Dq) => Dq.name === $); ) $ = `${sA} ${KA++}${dA || ""}`;
        return $;
      },
      S = (K) => {
        const [, sA, dA] = /^(.*?)(\.[^.]*)?$/.exec(K);
        return E(sA.replace(/ copy( \d+)?$/, "") + " copy" + (dA || ""));
      },
      U = (K) => {
        for (const sA of A) sA.el.classList.toggle("sel", sA === K);
      },
      m = (K, sA) => {
        A.length < 12 && U(I(K, sA));
      };
    function D(K) {
      (K.el.classList.add("gone"),
        A.splice(A.indexOf(K), 1),
        e.push(K),
        A.length ||
          setTimeout(() => {
            A.length || u(!0);
          }, 4e3));
    }
    function u(K) {
      const sA = K ? e.findIndex(($) => $.kind === "txt") : e.length - 1,
        dA = e.splice(Math.max(0, sA), 1)[0];
      dA &&
        (A.push(dA),
        W(dA),
        dA.el.offsetWidth,
        dA.el.classList.remove("gone", "sel"));
    }
    function k(K) {
      const sA = K.el.querySelector(".name"),
        dA = document.createElement("input");
      ((dA.type = "text"),
        (dA.value = K.name),
        (dA.spellcheck = !1),
        (dA.autocomplete = "off"),
        dA.setAttribute("aria-label", "File name"),
        (sA.style.display = "none"),
        K.el.append(dA),
        dA.focus());
      const $ = K.name.lastIndexOf(".");
      dA.setSelectionRange(0, $ > 0 ? $ : K.name.length);
      let KA = !1;
      const Dq = (bq) => {
        if (KA) return;
        KA = !0;
        const QV = dA.value.trim();
        (bq && QV && QV !== K.name && (K.name = E(QV)),
          dA.remove(),
          (sA.style.display = ""),
          qA(K));
      };
      (dA.addEventListener("keydown", (bq) => {
        (bq.stopPropagation(),
          bq.key === "Enter" ? Dq(!0) : bq.key === "Escape" && Dq(!1));
      }),
        dA.addEventListener("blur", () => Dq(!0)));
    }
    let f = null;
    function v() {
      (f && f.remove(), (f = null));
    }
    function BA(K, sA, dA, $) {
      (v(),
        (f = document.createElement("section")),
        (f.className = "mw"),
        f.setAttribute("role", "dialog"),
        f.setAttribute("aria-label", K),
        (f.innerHTML = `<header><button type="button" aria-label="Close"></button><i></i><i></i><b>${R(K)}</b></header>${sA}`));
      const KA = iA(),
        Dq = LA ? { x: tA.x, w: tA.q } : { x: 0, w: fA };
      ((dA = Math.min(dA, Dq.w - 24)),
        (f.style.width = dA + "px"),
        $ && (f.style.height = $ + "px"),
        document.body.append(f),
        (f.style.left = Dq.x + (Dq.w - dA) / 2 + "px"),
        (f.style.top =
          Math.max(KA.y + 4, (KA.y + V() - f.offsetHeight) / 2) + "px"),
        (f.querySelector("button").onclick = v));
    }
    const uA = (K) =>
        K.kind === "zip"
          ? `meow.txt
(squeezed, but still a cat)`
          : `meow
meow meow
meow meow meow

To do
1. Nap
2. Catch the yarn
3. Nap again`,
      AA = (K) => BA(K.name, `<div class="txt">${uA(K)}</div>`, 340, 220);
    function N(K) {
      const sA = {
          txt: "Plain Text Document",
          zip: "ZIP archive",
          alias: "Alias",
        }[K.kind],
        dA = K.kind === "zip" ? 214 : uA(K).length,
        $ = new Date().toLocaleDateString("en-US", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        });
      BA(
        K.name + " Info",
        `<dl><dt>Kind:</dt><dd>${sA}</dd><dt>Size:</dt><dd>${dA} bytes (4 KB on disk)</dd><dt>Where:</dt><dd>Macintosh HD · Users · cat · Desktop</dd><dt>Created:</dt><dd>${$}</dd><dt>Tags:</dt><dd>${K.tag || "None"}</dd></dl>`,
        290,
      );
    }
    let O = [],
      H = !1,
      aA = 0;
    const MA = (K) => [
      ["Open", () => AA(K)],
      [
        "Open With",
        [["TextEdit (default)", () => AA(K)], "-", ["App Store…"], ["Other…"]],
      ],
      "-",
      ["Move to Trash", () => D(K)],
      "-",
      ["Get Info", () => N(K)],
      ["Rename", () => k(K)],
      [
        `Compress “${K.name}”`,
        () => m(E(K.name.replace(/\.zip$/, "") + ".zip"), "zip"),
      ],
      ["Duplicate", () => m(S(K.name), K.kind)],
      ["Make Alias", () => m(E(K.name + " alias"), "alias")],
      ["Quick Look", () => AA(K)],
      "-",
      ["Copy"],
      ["Share…"],
      "-",
      { tags: K },
      ["Tags…"],
      "-",
      ["Quick Actions", [["Customize…"]]],
      ["Services", [["New TextEdit Window Containing Selection", () => AA(K)]]],
    ];
    function x(K) {
      clearTimeout(aA);
      for (const sA of O.splice(K || 0)) sA.remove();
      K || (H = !1);
    }
    function gA(K, sA) {
      if (H) return;
      ((H = !0), clearTimeout(aA));
      const dA = O;
      (sA.classList.remove("on"),
        setTimeout(() => sA.classList.add("on"), 60),
        setTimeout(() => {
          if (!(O !== dA && O.length)) {
            for (const $ of dA) $.classList.add("out");
            ((O = []),
              (H = !1),
              K && K(),
              setTimeout(() => {
                for (const $ of dA) $.remove();
              }, 220));
          }
        }, 130));
    }
    function TA(K, sA, dA, $) {
      const KA = document.createElement("div"),
        Dq = O.length;
      ((KA.className = "mm"),
        KA.setAttribute("role", "menu"),
        (KA.tabIndex = -1));
      const bq = (CA) => {
        for (const sq of KA.querySelectorAll(".on"))
          sq !== CA && sq.classList.remove("on");
        CA && CA.classList.add("on");
      };
      for (const CA of K) {
        if (CA === "-") {
          KA.append(document.createElement("hr"));
          continue;
        }
        const sq = document.createElement("div");
        if (CA.tags) {
          sq.className = "tags";
          for (const CV in a) {
            const cV = document.createElement("b");
            ((cV.style.backgroundColor = a[CV]),
              cV.setAttribute("role", "menuitemradio"),
              cV.setAttribute("aria-label", CV + " tag"),
              cV.setAttribute("aria-checked", CA.tags.tag === CV),
              CA.tags.tag === CV && (cV.className = "has"),
              (cV.onpointerenter = () => bq(cV)),
              (cV.onclick = () =>
                gA(() => {
                  ((CA.tags.tag = CA.tags.tag === CV ? "" : CV), qA(CA.tags));
                }, cV)),
              sq.append(cV));
          }
          ((sq.onpointerenter = () => {
            (bq(null), x(Dq + 1));
          }),
            KA.append(sq));
          continue;
        }
        const [Vq, Mq] = CA,
          Jq = Array.isArray(Mq);
        (sq.setAttribute("role", "menuitem"),
          (sq.textContent = Vq),
          Jq &&
            (sq.setAttribute("aria-haspopup", "menu"),
            sq.insertAdjacentHTML(
              "beforeend",
              '<svg viewBox="0 0 6 9"><path d="M1.200 1l3.600 3.500L1.200 8"/></svg>',
            )));
        const sV = () => {
          if (O[Dq + 1] && O[Dq + 1].from === sq) return;
          x(Dq + 1);
          const CV = sq.getBoundingClientRect();
          TA(Mq, CV.right + 1, CV.top - 5, CV.left - 1).from = sq;
        };
        ((sq.onpointerenter = () => {
          H ||
            (bq(sq),
            clearTimeout(aA),
            Jq ? (aA = setTimeout(sV, 120)) : x(Dq + 1));
        }),
          (sq.onclick = () => (Jq ? sV() : gA(Mq, sq))),
          (sq.act = () => (Jq ? sV() : gA(Mq, sq))),
          KA.append(sq));
      }
      KA.onpointerleave = () => {
        !H && !O[Dq + 1] && bq(null);
      };
      for (const CA of ["pointerdown", "pointerup"])
        KA.addEventListener(CA, (sq) => {
          sq.button === 2 && sq.preventDefault();
        });
      (document.body.append(KA), O.push(KA));
      const QV = KA.offsetWidth,
        hV = KA.offsetHeight,
        Yq =
          LA && tA.q >= hV + 8
            ? [tA.x, tA.y, tA.x + tA.q, tA.y + tA.q]
            : [0, 0, innerWidth, innerHeight];
      return (
        sA + QV > Yq[2] - 4 && (sA = $ != null ? $ - QV : sA - QV),
        (sA = aq(sA, Yq[0] + 4, Math.max(Yq[0] + 4, Yq[2] - QV - 4))),
        (dA = aq(dA, Yq[1] + 4, Math.max(Yq[1] + 4, Yq[3] - hV - 4))),
        (KA.style.left = Math.round(sA) + "px"),
        (KA.style.top = Math.round(dA) + "px"),
        (KA.light = bq),
        KA
      );
    }
    function NA(K, sA, dA, $) {
      if (!nA || l.on) return;
      (x(), U(K));
      const KA = TA(MA(K), sA + 1, dA + 1);
      ((KA.owner = K), $ && KA.light(KA.querySelector("[role=menuitem]")));
    }
    addEventListener(
      "keydown",
      (K) => {
        if (
          (K.metaKey || K.ctrlKey) &&
          K.key === "z" &&
          e.length &&
          Cq() &&
          !K.target.closest("input")
        ) {
          (K.preventDefault(), u());
          return;
        }
        if (!O.length) {
          K.key === "Escape" && v();
          return;
        }
        const sA = O[O.length - 1],
          dA = [...sA.querySelectorAll("[role=menuitem]")],
          $ = dA.findIndex((Dq) => Dq.classList.contains("on")),
          KA = dA[$];
        if (K.key === "Escape") {
          const Dq = O[0].owner;
          (x(), Dq.el.focus({ preventScroll: !0 }));
        } else if (K.key === "ArrowDown" || K.key === "ArrowUp")
          sA.light(
            dA[
              ($ + (K.key === "ArrowDown" ? 1 : $ < 0 ? 0 : -1) + dA.length) %
                dA.length
            ],
          );
        else if (
          K.key === "ArrowRight" &&
          KA &&
          KA.getAttribute("aria-haspopup")
        ) {
          KA.act();
          const Dq = O[O.length - 1];
          Dq !== sA && Dq.light(Dq.querySelector("[role=menuitem]"));
        } else if (K.key === "ArrowLeft" && O.length > 1) x(O.length - 1);
        else if ((K.key === "Enter" || K.key === " ") && KA) KA.act();
        else return;
        (K.preventDefault(), K.stopPropagation());
      },
      !0,
    );
    const Cq = () => document.documentElement.classList.contains("play");
    return (
      addEventListener(
        "pointerdown",
        (K) => {
          if (K.target.closest && K.target.closest(".mm, .mw")) return;
          const sA = K.target.closest && K.target.closest(".file");
          (O.length && x(), U(sA ? sA.file : null));
        },
        !0,
      ),
      {
        add: I,
        move: b,
        open: NA,
        put() {
          for (const K of A) W(K);
        },
        leave() {
          (x(), v(), U(null));
        },
        get any() {
          return A.length;
        },
        get busy() {
          return !!(O.length || f);
        },
        on: (K) =>
          !!K &&
          !cq &&
          O.some((sA) => {
            const dA = sA.getBoundingClientRect();
            return (
              K.x > dA.left && K.x < dA.right && K.y > dA.top && K.y < dA.bottom
            );
          }),
      }
    );
  })();
  let t = [];
  const l = { t: 0, on: !1 },
    q = () => (LA ? tA.y + 62 * wA() : Qq() ? 62 : 74),
    V = () =>
      LA
        ? tA.y + tA.q - 246 * wA() - Wq()
        : (UA("moves").offsetTop || eq - 144) - 16;
  let C = null,
    w = null,
    L = 0,
    EA = !1,
    Z = 0,
    nA = !1;
  const WA = matchMedia("(any-hover: hover)");
  for (const A of ["pointermove", "pointerdown"])
    addEventListener(A, jq, { capture: !0, passive: !0 });
  let YA = null;
  const XA = 44;
  let Sq = null;
  (addEventListener("pointerdown", hq, { capture: !0 }),
    addEventListener("pointermove", qV, { capture: !0, passive: !0 }),
    addEventListener("pointerup", uq, { capture: !0 }),
    addEventListener("pointercancel", uq, { capture: !0 }),
    addEventListener("blur", () => {
      YA && uq({ pointerId: YA.id, type: "blur" });
    }),
    addEventListener("contextmenu", (A) => A.preventDefault()),
    lA.addEventListener("change", () => cA.setReducedMotion(lA.matches)));
  const yV = [
      "down",
      "down right",
      "right",
      "up right",
      "up",
      "up left",
      "left",
      "down left",
    ],
    j = [5, 4, 3, 6, null, 2, 7, 0, 1],
    xA = [0.25, 0.5, 1],
    eA = {
      clip: "walk",
      dir: 6,
      on: !lA.matches,
      speed: 1,
      bones: !1,
      clock: 0,
      frame: 0,
      seen: !0,
    },
    yA = () => (eA.dir * Math.PI) / 4,
    tq = (A, e) => (A.loop ? e / A.frames : e / (A.frames - 1)),
    mA = (A, e, a) =>
      `<button type="button" class="b" ${A} aria-pressed="${!!a}">${e}</button>`;
  ((UA("clips").innerHTML = aV
    .map(
      (A) =>
        (A === "wake" || A === "spinFall" ? '<hr aria-hidden="true">' : "") +
        mA(`data-clip="${A}"`, Kq[A].label),
    )
    .join("")),
    (UA("dirs").innerHTML = j
      .map((A) =>
        A == null
          ? "<p></p>"
          : mA(
              `data-dir="${A}" aria-label="Facing ${yV[A]}"`,
              `<svg viewBox="0 0 20 20" style="transform:rotate(${180 - A * 45}deg)"><path d="M10 16V4M5 9l5-5 5 5"/></svg>`,
            ),
      )
      .join("")),
    (UA("speed").innerHTML = xA
      .map((A) => mA(`data-speed="${A}" aria-label="Speed ${A}"`, A + "x"))
      .join("")));
  const bA = (A, e, a) => {
    for (const c of UA(A).children)
      c.dataset[e] != null &&
        c.setAttribute("aria-pressed", String(c.dataset[e] === String(a)));
  };
  let Xq = "";
  ((UA("clips").onclick = (A) => {
    const e = A.target.closest("[data-clip]");
    e && (Nq(e.dataset.clip), lA.matches || ((eA.on = !0), zq()));
  }),
    (UA("dirs").onclick = (A) => {
      const e = A.target.closest("[data-dir]");
      e && ((eA.dir = +e.dataset.dir), zq(), EV());
    }),
    (UA("speed").onclick = (A) => {
      const e = A.target.closest("[data-speed]");
      e && ((eA.speed = +e.dataset.speed), zq());
    }),
    (UA("bones").onclick = () => {
      ((eA.bones = !eA.bones), zq(), EV());
    }),
    (UA("run").onclick = () => {
      ((eA.on = !eA.on), zq());
    }),
    (UA("prev").onclick = () => Zq(eA.frame - 1)),
    (UA("next").onclick = () => Zq(eA.frame + 1)),
    (UA("scrub").oninput = (A) => Zq(+A.target.value)));
  const dq = aV.map((A) => {
      const e = Kq[A],
        a = document.createElement("section");
      ((a.innerHTML = `<h3>${e.label}<span class="meta"></span></h3><div class="strip"><div class="over" hidden></div><div class="now" hidden></div><canvas role="img" aria-label="${e.label}, frame by frame"></canvas></div>`),
        UA("rows").append(a));
      const c = {
          name: A,
          el: a,
          cv: a.querySelector("canvas"),
          now: a.querySelector(".now"),
          over: a.querySelector(".over"),
          meta: a.querySelector(".meta"),
          done: !1,
          near: !1,
        },
        h = (p) => {
          const T = c.cv.getBoundingClientRect();
          return (
            Math.floor((p.clientX - T.left) / c.cw) +
            c.cols * Math.floor((p.clientY - T.top) / c.ch)
          );
        };
      return (
        c.cv.addEventListener("pointermove", (p) => {
          const T = h(p);
          ((c.over.hidden = p.pointerType !== "mouse" || !(T >= 0 && T < c.n)),
            c.over.hidden || oV(c, c.over, T));
        }),
        c.cv.addEventListener("pointerleave", () => {
          c.over.hidden = !0;
        }),
        c.cv.addEventListener("click", (p) => {
          const T = h(p);
          T >= 0 &&
            T < c.n &&
            ((eA.on = !1),
            Nq(A, c.frames[T]),
            scrollTo({ top: 0, behavior: lA.matches ? "auto" : "smooth" }));
        }),
        c
      );
    }),
    Lq = {
      run: [138, 13],
      spinFall: [138, 7],
      lieDown: [122, 11],
      sit: [118, 7],
      loading: [118, 7],
      pawLeft: [118, -8],
      pawRight: [118, -8],
      pawBoth: [118, -4],
    },
    pV = new IntersectionObserver(
      (A) => {
        for (const e of A)
          e.target === UA("view")
            ? ((eA.seen = e.isIntersecting), (Xq = ""))
            : (dq.find((a) => a.el === e.target).near = e.isIntersecting);
      },
      { rootMargin: "300px 0px" },
    );
  pV.observe(UA("view"));
  for (const A of dq) pV.observe(A.el);
  const Rq = {
      one: "",
      done: 0,
      cv: UA("sq-sheet").querySelector("canvas"),
      t: 0,
      cells: [],
    },
    BV = {
      stretch: 0.92,
      meow: 0.76,
      spinFall: 0.8,
      run: 0.92,
      purr360: 0.92,
      sleep: 0.95,
    };
  UA("sq-clips").innerHTML = aV
    .map(
      (A) =>
        `<button type="button" data-clip="${A}" aria-label="${Kq[A].label}, all frames"><i></i>${Kq[A].label}</button>`,
    )
    .join("");
  const kV = {
      dog: { meow: "Bark", purr360: "Wag and turn" },
      hamster: { meow: "Squeak", purr360: "Wash the face" },
      rabbit: { meow: "Thump", purr360: "Jump for joy" },
    },
    VV = Object.fromEntries(aV.map((A) => [A, Kq[A].label]));
  (xV(),
    (UA("sq-clips").onclick = (A) => {
      const e = A.target.closest("button");
      e && YV(e.dataset.clip);
    }),
    (UA("sq-one").querySelector("button").onclick = () => YV("")));
  let o = !1,
    F = 0;
  (addEventListener("resize", () => {
    (cancelAnimationFrame(F), (F = requestAnimationFrame(y)));
  }),
    addEventListener("hashchange", () => {
      if (location.hash !== "#home") Hq(_q());
    }),
    document.querySelector("nav").addEventListener("click", (A) => {
      const e = A.target.closest("a");
      !e ||
        !e.getAttribute("href").startsWith("#") ||
        A.ctrlKey ||
        A.metaKey ||
        A.shiftKey ||
        (A.preventDefault(), J(wV[e.hash] || [e.hash.slice(1), !1]));
    }),
    UA("tabs").addEventListener("click", (A) => {
      const e = A.target.closest("button");
      e && J([e.dataset.tab, !0]);
    }));
  let G = 0;
  (document.addEventListener("visibilitychange", () => {
    G = 0;
  }),
    Hq(_q()),
    requestAnimationFrame(X));
}
