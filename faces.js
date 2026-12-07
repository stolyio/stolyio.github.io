/* Round, two-eyed characters for the standalone pages. Two colors only: var(--bg) and var(--ink). */
(function () {
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(s) { var a = hash(String(s)); return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function f(v) { return Math.round(v * 10) / 10; }
  function blob(R, rand) {
    var n = 9, pts = [], i, d;
    for (i = 0; i < n; i++) { var a = i / n * 6.2832, r = R * (1 + (rand() - .5) * .1); pts.push([Math.cos(a) * r, Math.sin(a) * r]); }
    d = "M" + f(pts[0][0]) + " " + f(pts[0][1]);
    for (i = 0; i < n; i++) {
      var p0 = pts[(i + n - 1) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += "C" + f(p1[0] + (p2[0] - p0[0]) / 6) + " " + f(p1[1] + (p2[1] - p0[1]) / 6) + " " + f(p2[0] - (p3[0] - p1[0]) / 6) + " " + f(p2[1] - (p3[1] - p1[1]) / 6) + " " + f(p2[0]) + " " + f(p2[1]);
    }
    return d + "Z";
  }
  var ACCS = ["none", "cap", "crown", "phones", "glasses", "sprout"];
  var MOUTHS = [
    '<path d="M-11 12Q0 24 11 12" class="l"/>',
    '<path d="M-8 16L8 16" class="l"/>',
    '<path d="M-11 11Q0 28 11 11Z" class="k"/>',
    '<circle cx="0" cy="16" r="4.5" class="l"/>',
    '<path d="M-12 15Q-6 9 0 15T12 15" class="l"/>'
  ];
  function acc(a) {
    switch (a) {
      case "cap": return '<path class="k" d="M-32 -30L0 -43L32 -30L0 -21Z"/><path class="l" d="M25 -29L28 -14"/><circle class="k" cx="28" cy="-12" r="2.6"/>';
      case "crown": return '<path class="k" d="M-16 -33L-19 -47L-8 -40L0 -51L8 -40L19 -47L16 -33Z"/>';
      case "phones": return '<path class="l" d="M-35 2Q-37 -45 0 -45Q37 -45 35 2"/><rect class="k" x="-42" y="-8" width="10" height="20" rx="4"/><rect class="k" x="32" y="-8" width="10" height="20" rx="4"/>';
      case "glasses": return '<circle class="l" cx="-14" cy="-6" r="11"/><circle class="l" cx="14" cy="-6" r="11"/><path class="l" d="M-3 -6L3 -6"/>';
      case "sprout": return '<path class="l" d="M0 -34Q3 -42 0 -48"/><path class="k" d="M0 -47Q-12 -55 -17 -45Q-6 -40 0 -47Z"/><path class="k" d="M0 -47Q12 -55 17 -45Q6 -40 0 -47Z"/>';
      case "beret": return '<ellipse class="k" cx="-3" cy="-34" rx="23" ry="8"/><circle class="k" cx="-1" cy="-43" r="2.8"/>';
      default: return "";
    }
  }
  function svg(seed, o) {
    o = o || {};
    var rand = rng(seed), body = blob(36, rand), mouth = o.mouth != null && o.mouth !== "" ? +o.mouth : Math.floor(rand() * MOUTHS.length);
    var a = o.acc || ACCS[Math.floor(rand() * ACCS.length)];
    var lx = f((rand() - .5) * 3), ly = f((rand() - .5) * 2);
    var spots = Math.floor(rand() * 3), sp = "", i;
    for (i = 0; i < spots; i++) sp += '<circle class="k" cx="' + f((rand() - .5) * 46) + '" cy="' + f(8 + rand() * 14) + '" r="2"/>';
    return '<svg viewBox="-52 -56 104 106" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<style>.l{fill:none;stroke:var(--ink);stroke-width:2.8;stroke-linecap:round}.k{fill:var(--ink);stroke:var(--ink);stroke-width:2.4;stroke-linejoin:round}.b{fill:var(--bg);stroke:var(--ink);stroke-width:2.8}</style>' +
      (a === "phones" || a === "sprout" ? acc(a) : "") +
      '<path class="b" d="' + body + '"/>' + sp +
      '<circle class="b" cx="-14" cy="-6" r="7.5"/><circle class="b" cx="14" cy="-6" r="7.5"/>' +
      '<circle class="k" cx="' + f(-14 + lx) + '" cy="' + f(-6 + ly) + '" r="3.6"/><circle class="k" cx="' + f(14 + lx) + '" cy="' + f(-6 + ly) + '" r="3.6"/>' +
      MOUTHS[mouth % MOUTHS.length] +
      (a === "phones" || a === "sprout" ? "" : acc(a)) + '</svg>';
  }
  function hub(id) {
    var rand = rng("hub" + id), body = blob(36, rand), c = "hc" + hash(String(id));
    var sm = "M-13 12Q0 27 13 12";
    return '<svg viewBox="-52 -56 104 106" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<style>.l{fill:none;stroke:var(--ink);stroke-width:2.8;stroke-linecap:round}.k{fill:var(--ink);stroke:var(--ink);stroke-width:2.4;stroke-linejoin:round}.b{fill:var(--bg);stroke:var(--ink);stroke-width:2.8}.m{fill:none;stroke-width:3.2;stroke-linecap:round}</style>' +
      '<defs><clipPath id="' + c + 'l"><rect x="-60" y="-60" width="60" height="120"/></clipPath><clipPath id="' + c + 'r"><rect x="0" y="-60" width="60" height="120"/></clipPath></defs>' +
      acc("sprout") + '<path class="b" d="' + body + '"/><path class="k" d="' + body + '" clip-path="url(#' + c + 'l)"/>' +
      '<circle cx="-14" cy="-6" r="7.5" style="fill:var(--ink);stroke:var(--bg);stroke-width:2.8"/><circle cx="-14" cy="-6" r="3.6" style="fill:var(--bg)"/>' +
      '<circle class="b" cx="14" cy="-6" r="7.5"/><circle class="k" cx="14" cy="-6" r="3.6"/>' +
      '<path class="m" style="stroke:var(--bg)" d="' + sm + '" clip-path="url(#' + c + 'l)"/><path class="m" style="stroke:var(--ink)" d="' + sm + '" clip-path="url(#' + c + 'r)"/></svg>';
  }
  function mount(root) {
    var els = (root || document).querySelectorAll("[data-face]");
    for (var i = 0; i < els.length; i++) { var e = els[i]; e.innerHTML = e.getAttribute("data-face") === "hub" ? hub(e.getAttribute("data-id") || "a") : svg(e.getAttribute("data-face"), { acc: e.getAttribute("data-acc"), mouth: e.getAttribute("data-mouth") }); }
  }
  window.faces = { svg: svg, hub: hub, mount: mount };
})();
