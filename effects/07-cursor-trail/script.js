/* trail — standalone interaction. Analytics and the consult popup are omitted. */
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
    if (id === "cursor" || id === "trail") stage.classList.add("stage--cursor");
    if (id === "trail" && !reduce) {
      stage.addEventListener("mousemove", function (e) {
        var r = stage.getBoundingClientRect();
        var d = document.createElement("span");
        d.className = "trail-dot";
        d.style.left = (e.clientX - r.left) + "px";
        d.style.top = (e.clientY - r.top) + "px";
        stage.appendChild(d);
        requestAnimationFrame(function () { d.style.transform = "scale(0.2)"; d.style.opacity = "0"; });
        setTimeout(function () { d.remove(); }, 400);
        mark();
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
