{
  const $ = (s, r = document) => r.querySelector(s),
    $$ = (s, r = document) => [...r.querySelectorAll(s)],
    calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const press = (l, i) => l.forEach((b, k) => b.setAttribute("aria-pressed", k === i)),
    show = (l, i) => l.forEach((b, k) => b.classList.toggle("on", k === i));
  // comparison sliders: move once on their own, so it is clear they can be dragged
  $$(".ba").forEach((ba) => {
    const r = $("input", ba),
      set = (v) => ba.style.setProperty("--x", v + "%");
    let touched = calm;
    r.oninput = () => {
      touched = true;
      set(r.value);
    };
    r.onpointerdown = () => (touched = true);
    new IntersectionObserver(
      ([e], o) => {
        if (!e.isIntersecting) return;
        o.disconnect();
        if (touched) return;
        const t0 = performance.now(),
          f = (t) => {
            if (touched) return;
            const k = Math.min(1, (t - t0) / 2600),
              v = 50 + 28 * Math.sin(k * Math.PI * 2);
            set(v);
            r.value = v;
            if (k < 1) requestAnimationFrame(f);
          };
        requestAnimationFrame(f);
      },
      { threshold: 0.6 },
    ).observe(ba);
  });
  // background of the cut-outs
  const bg = $$(".bgs button"),
    ck = $$(".ck");
  bg.forEach(
    (b, i) =>
      (b.onclick = () => {
        press(bg, i);
        ck.forEach((c) => (b.dataset.b ? c.setAttribute("style", "--b:" + b.dataset.b) : c.removeAttribute("style")));
      }),
  );
  // Amazon gallery: six doubts, four colors
  const shop = $(".shop"),
    at = $$(".tabs button", shop),
    th = $$(".th button"),
    pi = $$(".ph6 img"),
    ex = $$(".exp>div"),
    im = $(".pdp .im"),
    cb = $$(".cl button"),
    pk = $$(".pick button"),
    gd = $$(".gd button"),
    gi = $$(".gg img");
  let n = 0,
    co = 0;
  const shot = (i) => {
      n = (i + 6) % 6;
      press(at, n);
      press(th, n);
      show(pi, co * 6 + n);
      show(ex, n);
      $(".ct", im).textContent = n + 1 + " / 6";
    },
    paint = (c) => {
      co = c;
      press(cb, c);
      press(pk, c);
      press(gd, c);
      gi.forEach((m, i) => (m.src = pi[c * 6 + i].src));
      th.forEach((b, i) => ($("img", b).src = pi[c * 6 + i].src));
      $$(".cn").forEach((e) => (e.textContent = cb[c].dataset.n));
      shot(n);
    };
  paint(0);
  cb.forEach((b, i) => (b.onclick = () => paint(i)));
  [pk, gd].forEach((l) => l.forEach((b, i) => (b.onclick = () => paint(i))));
  [at, th].forEach((l) => l.forEach((b, i) => (b.onclick = () => shot(i))));
  $(".pv", im).onclick = () => shot(n - 1);
  $(".nx", im).onclick = () => shot(n + 1);
  let sx = 0;
  const ph = $(".ph6");
  ph.style.touchAction = "pan-y";
  ph.onpointerdown = (e) => (sx = e.clientX);
  ph.onpointerup = (e) => {
    const d = e.clientX - sx;
    if (Math.abs(d) > 40) shot(n + (d < 0 ? 1 : -1));
  };
  pi.forEach((m) => (m.draggable = false));
  // A+ page and list follow each other
  const pt = $(".pt"),
    mods = $$(".pt picture"),
    li = $$(".apl li");
  let lock = 0;
  const mark = (i) =>
      li.forEach((l, k) => {
        l.classList.toggle("on", k === i);
        $("button", l).setAttribute("aria-expanded", k === i);
      }),
    top = (i) => mods[i].offsetTop - pt.offsetTop - (i ? 70 : 60);
  li.forEach(
    (l, i) =>
      ($("button", l).onclick = () => {
        mark(i);
        lock = Date.now() + 900;
        pt.scrollTo({ top: top(i), behavior: calm ? "auto" : "smooth" });
      }),
  );
  pt.addEventListener(
    "scroll",
    () => {
      if (Date.now() < lock) return;
      let c = 0;
      const end = pt.scrollTop + pt.clientHeight >= pt.scrollHeight - 4;
      mods.forEach((m, i) => {
        if (m.offsetTop - pt.offsetTop < pt.scrollTop + pt.clientHeight * 0.4) c = i;
      });
      mark(end ? mods.length - 1 : c);
    },
    { passive: true },
  );
  // wall of generated images: columns drift up and down, with a pause button
  const wall = $(".wall"),
    pz = $(".pz");
  if (!calm) {
    $$(".gt", wall).forEach((g) => [...g.children].forEach((i) => g.append(i.cloneNode())));
    wall.classList.add("go");
    new IntersectionObserver(([e]) => wall.classList.toggle("off", !e.isIntersecting)).observe(wall);
  } else pz.hidden = true;
  pz.onclick = () => {
    const p = wall.classList.toggle("hold");
    pz.setAttribute("aria-pressed", p);
    pz.textContent = p ? "Play" : "Pause";
  };
  // ads
  const ab = $$(".fun button"),
    fe = $$(".scr:not(.s) .po"),
    so = $$(".scr.s .po"),
    tx = $$(".stage .txs>div"),
    ps = $(".phs");
  let a = 0;
  const ad = (i) => {
    a = (i + 6) % 6;
    press(ab, a);
    show(fe, a);
    show(so, a);
    show(tx, a);
    $(".ct", ps).textContent = a + 1 + " / 6";
  };
  ab.forEach((b, i) => (b.onclick = () => ad(i)));
  $(".pv", ps).onclick = () => ad(a - 1);
  $(".nx", ps).onclick = () => ad(a + 1);
  // emails
  const et = $$(".em button"),
    desk = $(".desk"),
    ep = $$(".cel img"),
    ed = $$(".sc img"),
    xt = $$(".txs>div", desk),
    vb = $$(".vw button");
  et.forEach(
    (b, i) =>
      (b.onclick = () => {
        press(et, i);
        show(ep, i);
        show(ed, i);
        show(xt, i);
        $(".cel").scrollTop = $(".sc").scrollTop = 0;
      }),
  );
  vb.forEach(
    (b, i) =>
      (b.onclick = () => {
        press(vb, i);
        desk.dataset.v = i;
        $(".cel").scrollTop = $(".sc").scrollTop = 0;
      }),
  );
  // page position and soft entrances
  const nav = $(".nav"),
    ch = $$(".ln a").map((x) => ({ x, el: $(x.getAttribute("href")) }));
  if (!calm)
    $$(
      ".hd2,.hd3,.side,.beds,.brand,.duo .card,.dem,.fin,.del a,.pngs figure,.scs figure,.how figure,.four figure,.tech>div",
    ).forEach((e) => e.classList.add("up"));
  let up = $$(".up"),
    t = 0;
  const mln = $(".ln");
  const run = () => {
    t = 0;
    const vh = innerHeight;
    nav.style.setProperty("--read", scrollY / Math.max(1, document.documentElement.scrollHeight - vh));
    let c = null;
    ch.forEach((k) => {
      if (k.el.getBoundingClientRect().top < vh * 0.4) c = k;
    });
    ch.forEach((k) => k.x.setAttribute("aria-current", k === c));
    if (c && c !== run.c && mln.scrollWidth > mln.clientWidth) mln.scrollTo({ left: c.x.offsetLeft - 60 });
    run.c = c;
    up = up.filter((e) => {
      const v = e.getBoundingClientRect().top < vh * 0.94;
      if (v) e.classList.add("seen");
      return !v;
    });
  };
  const ask = () => {
    if (!t) t = requestAnimationFrame(run);
  };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  addEventListener("load", run);
  run();
  // research charts draw themselves once, when most of the chart is on screen
  if (!calm) {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("dn");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -18% 0px", threshold: 0.15 },
    );
    $$(".beds,.bars,.st,.nums,.fin tbody,.sws,.tl,.rows").forEach((e) => {
      [...e.children].forEach((c, i) => c.style.setProperty("--n", i));
      e.classList.add("dr");
      io.observe(e);
    });
  }
  // listing images open large
  const big = $(".big"),
    bi = $("img", big),
    zo = $$(".zo");
  let z = 0;
  const zoom = (i) => {
    z = (i + 6) % 6;
    const m = $("img", zo[z]);
    bi.src = m.src;
    bi.alt = m.alt;
    $(".ct", big).textContent = z + 1 + " / 6";
  };
  zo.forEach(
    (b, i) =>
      (b.onclick = () => {
        zoom(i);
        big.showModal();
      }),
  );
  $(".cx", big).onclick = () => big.close();
  $(".pv", big).onclick = () => zoom(z - 1);
  $(".nx", big).onclick = () => zoom(z + 1);
  big.onclick = (e) => {
    if (e.target === big) big.close();
  };
  big.onkeydown = (e) => {
    if (e.key === "ArrowRight") zoom(z + 1);
    if (e.key === "ArrowLeft") zoom(z - 1);
  };
  let bx = 0;
  bi.draggable = false;
  bi.onpointerdown = (e) => (bx = e.clientX);
  bi.onpointerup = (e) => {
    const d = e.clientX - bx;
    if (Math.abs(d) > 40) zoom(z + (d < 0 ? 1 : -1));
  };
}
// custom pointer: mouse only, native cursor stays until the first move
if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
  const root = document.documentElement,
    cu = document.createElement("div");
  cu.className = "cur";
  cu.setAttribute("aria-hidden", "true");
  cu.innerHTML = "<i></i><b></b>";
  document.body.append(cu);
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches,
    ring = cu.firstChild,
    dot = cu.lastChild;
  let x = 0,
    y = 0,
    rx = 0,
    ry = 0,
    raf = 0,
    on = false;
  const state = (t) => {
    if (!t || !t.closest) return;
    let s = "",
      l = "";
    if (t.closest(".ba")) l = "Drag";
    else if (t.closest(".zo")) l = "Zoom";
    else if (t.closest("a,button,input,label,summary,[role=button]")) s = "hot";
    else if (t.closest(".cel,.sc,[role=region][tabindex]")) l = "Scroll";
    cu.dataset.s = l ? "label" : s;
    ring.textContent = l;
  };
  const tick = () => {
    rx += (x - rx) * (calm ? 1 : 0.22);
    ry += (y - ry) * (calm ? 1 : 0.22);
    ring.style.translate = rx + "px " + ry + "px";
    raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.3 ? requestAnimationFrame(tick) : 0;
  };
  const off = () => {
    on = false;
    root.classList.remove("cur-on");
  };
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return off();
      const host = document.querySelector("dialog[open]") || document.body;
      if (cu.parentNode !== host) host.append(cu);
      x = e.clientX;
      y = e.clientY;
      if (!on) {
        on = true;
        rx = x;
        ry = y;
        root.classList.add("cur-on");
      }
      dot.style.translate = x + "px " + y + "px";
      state(e.target);
      if (!raf) raf = requestAnimationFrame(tick);
    },
    { passive: true },
  );
  addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") off();
    else cu.classList.add("down");
  });
  addEventListener("pointerup", () => cu.classList.remove("down"));
  root.addEventListener("mouseleave", off);
  addEventListener("blur", off);
  addEventListener(
    "scroll",
    () => {
      if (on) state(document.elementFromPoint(x, y));
    },
    { passive: true },
  );
  addEventListener("click", () =>
    requestAnimationFrame(() => {
      if (!on) return;
      const host = document.querySelector("dialog[open]") || document.body;
      if (cu.parentNode !== host) host.append(cu);
      state(document.elementFromPoint(x, y));
    }),
  );
}
// screen recordings start by themselves as the reader gets close; no buttons
{
  const vs = [...document.querySelectorAll(".vplay")];
  if (matchMedia("(prefers-reduced-motion:reduce)").matches)
    vs.forEach((v) => (v.controls = true)); // reduced motion: the reader decides
  else {
    const go = (v) => {
        v.muted = true;
        v.play().catch(() => {});
      },
      vo = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            const v = e.target;
            v.dataset.near = e.isIntersecting ? 1 : "";
            e.isIntersecting ? go(v) : v.pause();
          }),
        { rootMargin: "300px 0px" },
      );
    vs.forEach((v) => {
      vo.observe(v);
      v.addEventListener("click", () => go(v));
    });
    // phones that block autoplay (low power mode) start on the first touch
    addEventListener(
      "touchend",
      () =>
        vs.forEach((v) => {
          if (v.dataset.near && v.paused) go(v);
        }),
      { passive: true },
    );
  }
}
// phone: position dots under the listing gallery (replaces the scrollbar)
document.querySelectorAll(".gg").forEach((g) => {
  const figs = [...g.children],
    d = document.createElement("div");
  d.className = "gdots";
  d.setAttribute("aria-hidden", "true");
  d.innerHTML = "<i></i>".repeat(figs.length);
  g.after(d);
  const mark = () => {
    const max = g.scrollWidth - g.clientWidth,
      i = max > 0 ? Math.round((g.scrollLeft / max) * (figs.length - 1)) : 0;
    [...d.children].forEach((x, n) => x.classList.toggle("on", n === i));
  };
  g.addEventListener("scroll", mark, { passive: true });
  mark();
});
// stacked layout: choose between the feed and the story version
document.querySelectorAll(".fmt").forEach((f) => {
  const b = [...f.children];
  b.forEach(
    (x, i) =>
      (x.onclick = () => {
        f.parentNode.classList.toggle("sty", i === 1);
        b.forEach((y, n) => y.setAttribute("aria-pressed", n === i));
      }),
  );
});
