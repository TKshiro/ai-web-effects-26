/* carousel — standalone interaction. Analytics and the consult popup are omitted. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  function once() {}
  function toast(message) {
    var el = document.querySelector(".fx-toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "fx-toast";
      el.setAttribute("role", "status");
      el.innerHTML = "<p></p><i></i>";
      document.body.appendChild(el);
    }
    el.querySelector("p").textContent = message;
    el.classList.remove("is-on");
    void el.offsetWidth;
    el.classList.add("is-on");
    clearTimeout(el._t);
    el._t = setTimeout(function () { el.classList.remove("is-on"); }, 2600);
  }
  function copyText(text) {
    var done = function () { toast("コピーしました"); };
    var fail = function () { toast("コピーできませんでした"); };
    function legacy() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "0";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      ta.remove();
      if (ok) done(); else fail();
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(legacy);
    } else {
      legacy();
    }
  }
  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest("[data-copy-prompt]");
    if (!btn) return;
    var pre = btn.parentElement.querySelector("pre");
    copyText(pre ? pre.textContent.trim() : "");
  });
  function bind(stage) {
    var id = stage.getAttribute("data-demo");
    if (stage.dataset.ready) return;
    stage.dataset.ready = "1";
    var mark = function () { once(id); };
    if (id === "carousel") {
      var viewport = stage.querySelector(".viewport");
      var track = stage.querySelector(".track");
      var slides = stage.querySelectorAll(".slide");
      var dots = stage.querySelectorAll(".dots button");
      var index = 0;
      var x = 0, startX = 0, drag = false, base = 0;
      function metrics() {
        var vw = viewport.clientWidth;
        var gap = 12;
        var slideW = Math.round(vw * 0.74);
        slides.forEach(function (s) { s.style.width = slideW + "px"; });
        return { vw: vw, gap: gap, slideW: slideW };
      }
      function offsetFor(i) {
        var m = metrics();
        return (m.vw - m.slideW) / 2 - i * (m.slideW + m.gap);
      }
      function go(i, animate) {
        var m = metrics();
        if (m.vw < 20) return;
        index = Math.max(0, Math.min(slides.length - 1, i));
        x = offsetFor(index);
        track.style.transition = animate && !reduce ? "transform .35s ease" : "none";
        track.style.transform = "translateX(" + x + "px)";
        dots.forEach(function (d, di) {
          if (di === index) d.setAttribute("aria-current", "true");
          else d.removeAttribute("aria-current");
        });
      }
      go(0, false);
      window.addEventListener("resize", function () { go(index, false); });
      track.addEventListener("pointerdown", function (e) {
        drag = true;
        startX = e.clientX;
        base = x;
        track.style.transition = "none";
        track.setPointerCapture(e.pointerId);
        mark();
      });
      track.addEventListener("pointermove", function (e) {
        if (!drag) return;
        x = base + e.clientX - startX;
        track.style.transform = "translateX(" + x + "px)";
      });
      var end = function () {
        if (!drag) return;
        drag = false;
        var m = metrics();
        var delta = x - base;
        var threshold = Math.min(48, m.slideW * 0.18);
        var steps = Math.round(-delta / (m.slideW + m.gap));
        if (steps === 0 && Math.abs(delta) >= threshold) steps = delta < 0 ? 1 : -1;
        go(index + steps, true);
      };
      track.addEventListener("pointerup", end);
      track.addEventListener("pointercancel", end);
      dots.forEach(function (d, di) {
        d.addEventListener("click", function () { mark(); go(di, true); });
      });
    }
  }
  var stages = Array.prototype.slice.call(document.querySelectorAll(".stage"));
  if ("IntersectionObserver" in window) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        bind(en.target);
        sio.unobserve(en.target);
      });
    }, { rootMargin: "80px" });
    stages.forEach(function (s) { sio.observe(s); });
  } else {
    stages.forEach(bind);
  }
})();
