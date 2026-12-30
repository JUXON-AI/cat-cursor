const pn = (Ye) => document.getElementById(Ye),
  Hn = CatClips.clips,
  Gn = -Math.PI / 4,
  ho = 0.3746,
  Zn = matchMedia("(prefers-reduced-motion: reduce)"),
  po = matchMedia("(hover: none)"),
  $n = (Ye, _e, lt) => Math.min(lt, Math.max(_e, Ye));
function so(Ye) {
  const _e = Math.min(devicePixelRatio || 1, 2),
    lt = Ye.clientWidth,
    l = Ye.clientHeight,
    ve = Math.round(lt * _e),
    S = Math.round(l * _e),
    q = Ye.getContext("2d");
  return (
    (Ye.width !== ve || Ye.height !== S) && ((Ye.width = ve), (Ye.height = S)),
    q.setTransform(_e, 0, 0, _e, 0, 0),
    q.clearRect(0, 0, lt, l),
    [q, lt, l]
  );
}
function yo(Ye, _e) {
  const lt = Hn[Ye].pose(_e, Gn);
  return ((lt.root.yaw += Gn), lt);
}
const Jn = [
  [
    ["pawLeft", 1],
    ["pawRight", 1],
  ],
  [["pawBoth", 1]],
  [["roll", 3]],
  [["purr360", 1]],
  [["spinFall", 1]],
  [["stretch", 1]],
  [["meow", 1]],
  [
    ["lieDown", 1],
    ["sleep", 1],
    ["wake", 1],
  ],
];
let nn = { clip: "sit", t: 0, times: 0.3 },
  Qn = [],
  _n = -1,
  eo = null,
  io = null,
  Tn = 1,
  to = 1,
  mn = null,
  jn = [0, 0, 0];
function zo() {
  !Qn.length &&
    nn.clip === "sit" &&
    ((_n =
      (_n + 1 + Math.floor(Math.random() * (Jn.length - (_n < 0 ? 0 : 1)))) %
      Jn.length),
    (Qn = [...Jn[_n]]));
  const [Ye, _e] = Qn.shift() || [
    "sit",
    (1.5 + Math.random() * 2) / Hn.sit.duration,
  ];
  ((eo = io), (Tn = 0), (nn = { clip: Ye, t: 0, times: _e }));
}
function no(Ye) {
  const [_e, lt, l] = so(pn("big")),
    ve = Math.min(l / 156, lt / 200, 5),
    S = lt / 2,
    q = l / 2 + 34 * ve,
    Ze = 1 - Math.exp(-Ye / 0.1);
  ((nn.t += Ye / Hn[nn.clip].duration), nn.t >= nn.times && zo());
  let ge = yo(nn.clip, Hn[nn.clip].loop ? nn.t % 1 : nn.t);
  ((Tn = Math.min(1, Tn + Ye / 0.2)),
    eo && Tn < 1 && (ge = CatPose.lerp(eo, ge, Tn * Tn * (3 - 2 * Tn))),
    (io = structuredClone(ge)));
  const ee = pn("big").getBoundingClientRect(),
    H = mn
      ? [
          $n((mn[0] - ee.left - S) / 320, -1, 1),
          $n((mn[1] - ee.top - q + 62 * ve) / 260, -1, 1),
          1,
        ]
      : [jn[0], jn[1], 0];
  ((jn = jn.map((ze, rt) => ze + (H[rt] - ze) * Ze)),
    (to += ((nn.clip === "sit") - to) * Ze));
  const [ye, Ne] = jn,
    we = jn[2] * to;
  ((ge.head.yaw += we * $n(ye * 0.95 - Gn * 0.75, -0.35, 1.1)),
    (ge.head.pitch += we * Ne * 0.22),
    (ge.eyes.lookX += we * ye * 0.8),
    (ge.eyes.lookY -= we * Ne * 0.6),
    (_e.fillStyle = "#e9b53a"),
    _e.beginPath(),
    _e.ellipse(S, q, 88 * ve, 88 * ve * ho, 0, 0, 7),
    _e.fill(),
    CatRig.draw(_e, ge, { x: S, y: q, scale: ve, view: [0, 0, lt, l] }));
}
let bn = null,
  ro = 0;
const ao = (Ye) => {
  for (const _e of ["cursor", "dot"]) pn(_e).classList.toggle("shy", Ye);
};
function xo(Ye, _e) {
  ((bn = CatController.create({
    x: Ye,
    y: _e,
    scale: 0.95,
    reducedMotion: !1,
  })),
    bn.setBounds(innerWidth, innerHeight),
    bn.attach(window),
    (pn("cursor").hidden = pn("dot").hidden = !1),
    document.documentElement.classList.add("live"));
}
function go(Ye, _e) {
  pn("cursor").style.opacity = document.querySelector("a:hover") ? 0 : "";
  const lt = bn.update(Ye, _e),
    [l] = so(pn("cursor")),
    ve = Math.round(lt.x) - 220,
    S = Math.round(lt.y) - 300;
  ((pn("cursor").style.transform = `translate3d(${ve}px,${S}px,0)`),
    CatRig.draw(l, lt.pose, { x: lt.x - ve, y: lt.y - S, scale: lt.scale }));
}
(addEventListener(
  "pointermove",
  (Ye) => {
    Ye.pointerType !== "mouse" ||
      po.matches ||
      Zn.matches ||
      ((mn = [Ye.clientX, Ye.clientY]),
      bn || xo(...mn),
      ao(!1),
      (pn("dot").style.transform = `translate3d(${mn[0]}px,${mn[1]}px,0)`));
  },
  { passive: !0 },
),
  document.documentElement.addEventListener("pointerleave", () => {
    ((mn = null), ao(!0));
  }));
function co(Ye) {
  const _e = Math.min(0.05, (Ye - ro) / 1e3 || 0.016);
  ((ro = Ye), no(_e), bn && go(_e, Ye), requestAnimationFrame(co));
}
(addEventListener("resize", () => {
  (bn && bn.setBounds(innerWidth, innerHeight), Zn.matches && no(0));
}),
  Zn.matches ? no(0) : requestAnimationFrame(co));
