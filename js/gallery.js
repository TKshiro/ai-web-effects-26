/* Gallery behavior from the PROTECH web-effects demo.
   Analytics and the consult popup are omitted. Copy works from a local file. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var seen = {};

  function track() {}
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
    copyText(pre ? pre.textContent.trim() : "", btn.getAttribute("data-copy-prompt"));
  });
  var allBtn = document.querySelector("[data-copy-all]");
  if (allBtn) {
    allBtn.addEventListener("click", function () {
      var blocks = [];
      document.querySelectorAll(".fx-row").forEach(function (row) {
        var name = row.querySelector("h3");
        var pre = row.querySelector("pre");
        if (name && pre) blocks.push(name.innerText.replace(/\s+/g, " ") + "\n" + pre.textContent.trim());
      });
      copyText(blocks.join("\n\n"), "all");
    });
  }

  var tocLinks = Array.prototype.slice.call(document.querySelectorAll(".fx-toc a"));
  if ("IntersectionObserver" in window) {
    var byId = {};
    tocLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        tocLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
        var link = byId[en.target.id];
        if (link) link.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    document.querySelectorAll(".fx-sec").forEach(function (sec) { io.observe(sec); });
  }

  function bind(stage) {
    var id = stage.getAttribute("data-demo");
    if (stage.dataset.ready) return;
    stage.dataset.ready = "1";
    var mark = function () { once(id); };
    if (id === "underline") {
      stage.querySelector("a").addEventListener("mouseenter", mark);
      stage.querySelector("a").addEventListener("focus", mark);
    }
    if (id === "dropdown") {
      var btn = stage.querySelector("button");
      var menu = stage.querySelector(".menu");
      btn.addEventListener("click", function () {
        var open = menu.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        mark();
      });
    }
    if (id === "magnet" && fine && !reduce) {
      var b = stage.querySelector("button");
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.25).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + "px)";
        mark();
      });
      b.addEventListener("mouseleave", function () { b.style.transform = ""; });
    }
    if (id === "spin" && fine && !reduce) {
      var card = stage.querySelector(".spin-card");
      stage.addEventListener("mousemove", function (e) {
        var r = stage.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "rotateX(" + (-y * 18).toFixed(1) + "deg) rotateY(" + (x * 22).toFixed(1) + "deg)";
        mark();
      });
      stage.addEventListener("mouseleave", function () { card.style.transform = ""; });
    }
    if (id === "cursor" || id === "trail") stage.classList.add("stage--cursor");
    if (id === "cursor") {
      var dot = stage.querySelector(".cursor-dot");
      var move = function (e) {
        var r = stage.getBoundingClientRect();
        dot.style.left = (e.clientX - r.left) + "px";
        dot.style.top = (e.clientY - r.top) + "px";
        mark();
      };
      stage.addEventListener("mousemove", move);
      stage.addEventListener("touchstart", function (e) { if (e.touches[0]) move(e.touches[0]); }, { passive: true });
      stage.addEventListener("touchmove", function (e) { if (e.touches[0]) move(e.touches[0]); }, { passive: true });
    }
    if (id === "dots" && !reduce) {
      stage.addEventListener("mousemove", function (e) {
        var dots = stage.querySelectorAll("i");
        dots.forEach(function (dot) {
          var r = dot.getBoundingClientRect();
          var dx = e.clientX - (r.left + r.width / 2);
          var dy = e.clientY - (r.top + r.height / 2);
          var dist = Math.sqrt(dx * dx + dy * dy);
          var s = Math.max(0.6, 2.2 - dist / 40);
          dot.style.transform = "scale(" + s.toFixed(2) + ")";
        });
        mark();
      });
    }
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
    if (id === "tilt" && fine && !reduce) {
      var t = stage.querySelector(".tilt-card");
      stage.addEventListener("mousemove", function (e) {
        var r = t.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        t.style.transform = "perspective(700px) rotateX(" + (-y * 10).toFixed(1) + "deg) rotateY(" + (x * 12).toFixed(1) + "deg) translateY(-4px)";
        mark();
      });
      stage.addEventListener("mouseleave", function () { t.style.transform = ""; });
    }
    if (id === "reveal") {
      var rc = stage.querySelector(".reveal-card");
      rc.addEventListener("mouseenter", function (e) {
        var r = rc.getBoundingClientRect();
        rc.style.setProperty("--enter", e.clientX - r.left < r.width / 2 ? "left center" : "right center");
        mark();
      });
      rc.addEventListener("touchstart", function () { rc.classList.add("is-hot"); mark(); }, { passive: true });
    }
    if (id === "tip") {
      var tip = stage.querySelector(".tipbox");
      var term = stage.querySelector(".term");
      var show = function () { tip.hidden = false; mark(); };
      term.addEventListener("mouseenter", show);
      term.addEventListener("focus", show);
      term.addEventListener("click", function (e) { e.preventDefault(); tip.hidden = !tip.hidden; mark(); });
      term.addEventListener("mouseleave", function () { tip.hidden = true; });
      term.addEventListener("blur", function () { tip.hidden = true; });
    }
    if (id === "spot" && fine) {
      var plans = stage.querySelector(".plans");
      plans.addEventListener("mousemove", function (e) {
        var r = plans.getBoundingClientRect();
        plans.style.setProperty("--sx", (e.clientX - r.left) + "px");
        plans.style.setProperty("--sy", (e.clientY - r.top) + "px");
        mark();
      });
    }
    if (id === "shared") {
      var bean = stage.querySelector(".bean");
      bean.addEventListener("click", function () {
        mark();
        var go = function () { bean.classList.toggle("is-open"); bean.querySelector(".more").hidden = !bean.classList.contains("is-open"); };
        if (!reduce && document.startViewTransition) {
          bean.style.viewTransitionName = "bean-card";
          document.startViewTransition(go);
        } else go();
      });
    }
    if (id === "hero") {
      var cards = stage.querySelectorAll(".pcard");
      var shelf = stage.querySelector(".shelf");
      stage.addEventListener("mousemove", function (e) {
        var r = stage.getBoundingClientRect();
        stage.style.setProperty("--sx", (e.clientX - r.left) + "px");
        stage.style.setProperty("--sy", (e.clientY - r.top) + "px");
        stage.classList.add("is-lit");
        if (fine && !reduce) {
          cards.forEach(function (card) {
            if (card.classList.contains("is-open")) return;
            var cr = card.getBoundingClientRect();
            var x = (e.clientX - cr.left) / cr.width - 0.5;
            var y = (e.clientY - cr.top) / cr.height - 0.5;
            card.style.transform = "perspective(800px) rotateX(" + (-y * 8).toFixed(2) + "deg) rotateY(" + (x * 10).toFixed(2) + "deg) translateY(-4px)";
          });
        }
        mark();
      });
      stage.addEventListener("mouseleave", function () {
        stage.classList.remove("is-lit");
        cards.forEach(function (card) { if (!card.classList.contains("is-open")) card.style.transform = ""; });
      });
      cards.forEach(function (card) {
        card.addEventListener("click", function () {
          mark();
          var open = card.classList.contains("is-open");
          var go = function () {
            cards.forEach(function (c) {
              c.classList.remove("is-open");
              c.style.transform = "";
              var more = c.querySelector(".more");
              if (more) more.hidden = true;
            });
            shelf.classList.toggle("has-open", !open);
            if (!open) {
              card.classList.add("is-open");
              card.querySelector(".more").hidden = false;
            }
          };
          if (!reduce && document.startViewTransition) {
            card.style.viewTransitionName = "hero-bean";
            document.startViewTransition(go);
          } else go();
        });
      });
    }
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
    if (id === "tabs") {
      var tabs = stage.querySelectorAll("[role=tab]");
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          tabs.forEach(function (t) {
            var on = t === tab;
            t.setAttribute("aria-selected", on ? "true" : "false");
            stage.querySelector("#" + t.getAttribute("aria-controls")).hidden = !on;
          });
          mark();
        });
      });
    }
    if (id === "morph") {
      var ico = stage.querySelector(".ico");
      ico.addEventListener("click", function () {
        var play = ico.classList.toggle("play");
        ico.classList.toggle("pause", !play);
        ico.setAttribute("aria-label", play ? "再生" : "一時停止");
        mark();
      });
      var heart = stage.querySelector(".heart");
      heart.addEventListener("click", function () {
        heart.classList.remove("pop");
        void heart.offsetWidth;
        heart.classList.add("pop");
        mark();
      });
    }
    if (id === "ripple") {
      var rb = stage.querySelector("button");
      rb.addEventListener("click", function (e) {
        if (reduce) { mark(); return; }
        var r = rb.getBoundingClientRect();
        var s = document.createElement("span");
        s.className = "ripple";
        var size = Math.max(r.width, r.height);
        s.style.cssText = "position:absolute;border-radius:50%;background:rgba(255,255,255,.45);width:" + size + "px;height:" + size + "px;left:" + (e.clientX - r.left - size / 2) + "px;top:" + (e.clientY - r.top - size / 2) + "px;transform:scale(0);animation:fx-rip .6s ease-out forwards;pointer-events:none";
        rb.appendChild(s);
        s.addEventListener("animationend", function () { s.remove(); });
        mark();
      });
    }
    if (id === "success") {
      var sb = stage.querySelector("button");
      sb.addEventListener("click", function () {
        if (sb.dataset.state === "busy") return;
        sb.dataset.state = "busy";
        sb.textContent = "送信しています";
        mark();
        setTimeout(function () { sb.dataset.state = "done"; sb.textContent = "受け付けました"; }, reduce ? 0 : 700);
      });
    }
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
    if (id === "toast") {
      stage.querySelector("button").addEventListener("click", function () { toast("カートに入れました"); mark(); });
    }
    if (id === "drawer") {
      var open = stage.querySelector("[data-open]");
      var panel = stage.querySelector(".drawer");
      open.addEventListener("click", function () { panel.classList.add("is-open"); mark(); });
      panel.querySelector("button").addEventListener("click", function () { panel.classList.remove("is-open"); });
    }
    if (id === "layout") {
      stage.querySelector("button").addEventListener("click", function () {
        var wrap = stage.querySelector(".bags");
        var first = wrap.children[0].getBoundingClientRect();
        wrap.appendChild(wrap.children[0]);
        if (!reduce) {
          var node = wrap.children[wrap.children.length - 1];
          var last = node.getBoundingClientRect();
          node.style.transform = "translate(" + (first.left - last.left) + "px," + (first.top - last.top) + "px)";
          requestAnimationFrame(function () { node.style.transition = "transform .4s ease"; node.style.transform = ""; });
        }
        mark();
      });
    }
    if (id === "accordion") {
      stage.querySelector("summary").addEventListener("click", mark);
    }
    if (id === "skeleton") {
      var box = stage.querySelector(".skel-demo");
      stage.querySelector("button").addEventListener("click", function () {
        box.innerHTML = "<span></span><span></span><span style=\"height:48px\"></span>";
        mark();
        setTimeout(function () { box.innerHTML = "<strong>エチオピア ライト</strong><p style=\"margin:0\">今朝のオフィス便です。</p>"; }, reduce ? 0 : 900);
      });
    }
    if (id === "modal") {
      var modal = stage.querySelector(".modal");
      stage.querySelector("[data-open-modal]").addEventListener("click", function () { modal.hidden = false; mark(); });
      modal.querySelector("[data-close]").addEventListener("click", function () { modal.hidden = true; });
    }
    if (id === "error") {
      var form = stage.querySelector("form");
      var input = form.querySelector("input");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (!input.value.trim() || input.value.indexOf("@") === -1) {
          input.classList.remove("is-shake");
          void input.offsetWidth;
          input.classList.add("is-bad", "is-shake");
          form.querySelector(".err").hidden = false;
        } else {
          input.classList.remove("is-bad", "is-shake");
          form.querySelector(".err").hidden = true;
        }
        mark();
      });
    }
    if (id === "curtain") {
      var curtain = stage.querySelector(".curtain");
      var label = stage.querySelector(".screens p");
      stage.querySelector("[data-next]").addEventListener("click", function () {
        mark();
        var swap = function () { label.textContent = label.textContent.indexOf("メニュー") === -1 ? "注文の確認" : "豆のメニュー"; };
        if (reduce) { swap(); return; }
        curtain.classList.add("is-on");
        setTimeout(function () { swap(); curtain.classList.remove("is-on"); }, 450);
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
  } else stages.forEach(bind);
})();
