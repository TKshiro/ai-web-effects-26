/* count — standalone interaction. Analytics and the consult popup are omitted. */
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
    if (id === "count") {
      stage.querySelector("button").addEventListener("click", function () {
        var el = stage.querySelector(".num");
        var to = 1280;
        mark();
        if (reduce) { el.textContent = String(to); return; }
        var t0 = performance.now();
        function frame(now) {
          var p = Math.min(1, (now - t0) / 700);
          el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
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
