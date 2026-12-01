/* Endless Styles Festival: flash layer.
   Adds the photo wall (all 36 photos in one place), a lightbox, blurred
   gallery backdrops, and scroll pop. Changes no existing words or links. */
(function () {
  "use strict";
  var PHOTOS = ["/photos/ASF_4733_1781254139284.jpg","/photos/ASF_4862_1781254139285.jpg","/photos/ASF_4992_1781254139285.jpg","/photos/ASF_5177_1781254139286.jpg","/photos/ASF_4923_1781254139285.jpg","/photos/ASF_5110_1781254139285.jpg","/photos/ASF_5450_1781254139290.jpg","/photos/ASF_5566_1781255333872.jpg","/photos/ASF_5578_1781255333872.jpg","/photos/ASF_5905_1781255333872.jpg","/photos/ASF_6001_1781255333872.jpg","/photos/ASF_6004_1781255333872.jpg","/photos/ASF_6179_1781255333873.jpg","/photos/ASF_6199_1781255333873.jpg","/photos/ASF_6631_1781255373970.jpg","/photos/ASF_6639_1781255373970.jpg","/photos/ASF_6680_1781255373970.jpg","/photos/ASF_6685_1781255373970.jpg","/photos/ASF_6753_1781255373971.jpg","/photos/ASF_6757_1781255373971.jpg","/photos/ASF_6992_1781255373971.jpg","/photos/ASF_7023_1781255517232.jpg","/photos/ASF_7114_1781255517235.jpg","/photos/ASF_7244_1781255517235.jpg","/photos/ASF_7264_1781255517235.jpg","/photos/ASF_7305_1781255517235.jpg","/photos/ASF_7346_1781255517235.jpg","/photos/ASF_7589_1781255517235.jpg","/photos/ASF_7659_1781255620030.jpg","/photos/ASF_7663_1781255620033.jpg","/photos/ASF_7674_1781255620033.jpg","/photos/ASF_7703_1781255620034.jpg","/photos/ASF_7742_1781255620034.jpg","/photos/ASF_7787_1781255620034.jpg","/photos/ASF_7838_1781255620034.jpg","/photos/ASF_8021_1781255765076.jpg"];
  var ALTS = ["Battle at ESF","Breaking at ESF","ESF Main Stage","ESF Airflare","The Crowd","Footwork Battle","Finals Floor","Backflip","Handstand","Facing Off","Respect","The Handshake","On the Mic","Packed House","Crew Performance","All Styles","Sync","The Set","Group Shot","Together","Headstand","On Your Head","Air Time","Belt Ceremony","Champion","White Tees","Formation","Holding It Down","Raise It Up","Winner","Hand Raised","Good Vibes","Pure Joy","Freeze","Colorblock","Jams World Duo"];
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Lightbox ---------- */
  var lb = document.createElement("div");
  lb.className = "esf-lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-label", "Endless Styles Festival photo viewer");
  lb.innerHTML =
    '<button class="esf-lb-btn esf-lb-close" aria-label="Close photo viewer">&#10005;</button>' +
    '<button class="esf-lb-btn esf-lb-prev" aria-label="Previous photo">&#8592;</button>' +
    '<img alt="">' +
    '<button class="esf-lb-btn esf-lb-next" aria-label="Next photo">&#8594;</button>' +
    '<div class="esf-lb-cap"></div>' +
    '<div class="esf-lb-count"></div>' +
    '<div class="esf-lb-dots"></div>';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector("img");
  var lbCap = lb.querySelector(".esf-lb-cap");
  var lbCount = lb.querySelector(".esf-lb-count");
  var lbDots = lb.querySelector(".esf-lb-dots");
  var cur = 0;
  PHOTOS.forEach(function (_, i) {
    var d = document.createElement("button");
    d.setAttribute("aria-label", "Photo " + (i + 1) + " of 36");
    d.addEventListener("click", function () { show(i); });
    lbDots.appendChild(d);
  });
  function show(i) {
    cur = (i + PHOTOS.length) % PHOTOS.length;
    lbImg.src = PHOTOS[cur];
    lbImg.alt = ALTS[cur];
    lbCap.textContent = ALTS[cur];
    lbCount.textContent = (cur + 1) + " / 36";
    var dots = lbDots.children;
    for (var k = 0; k < dots.length; k++) dots[k].className = k === cur ? "on" : "";
    [ (cur + 1) % PHOTOS.length, (cur + PHOTOS.length - 1) % PHOTOS.length ].forEach(function (n) {
      var p = new Image(); p.src = PHOTOS[n];
    });
  }
  function openLb(i) {
    show(i);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
    lb.querySelector(".esf-lb-close").focus();
  }
  function closeLb() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }
  lb.querySelector(".esf-lb-close").addEventListener("click", closeLb);
  lb.querySelector(".esf-lb-prev").addEventListener("click", function () { show(cur - 1); });
  lb.querySelector(".esf-lb-next").addEventListener("click", function () { show(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
  var touchX = null;
  lb.addEventListener("touchstart", function (e) { touchX = e.changedTouches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 42) show(cur + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  /* ---------- Gallery: blurred backdrops, photo wall, click to open ---------- */
  function enhanceGallery() {
    var stage = document.querySelector(".gallery-stage");
    if (!stage || stage.dataset.esfDone) return false;
    stage.dataset.esfDone = "1";
    var slides = stage.querySelectorAll(".gallery-slide");
    slides.forEach(function (slide) {
      var img = slide.querySelector("img");
      if (img && img.getAttribute("src")) slide.style.backgroundImage = "url(" + img.getAttribute("src") + ")";
      slide.style.cursor = "zoom-in";
      slide.addEventListener("click", function () {
        var idx = Array.prototype.indexOf.call(slides, slide);
        if (idx >= 0) openLb(idx);
      });
    });
    var wall = document.createElement("div");
    wall.className = "esf-thumbs";
    wall.setAttribute("aria-label", "All festival photos");
    PHOTOS.forEach(function (src, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", "Open photo: " + ALTS[i]);
      var im = document.createElement("img");
      im.src = src; im.alt = ALTS[i]; im.loading = "lazy";
      b.appendChild(im);
      b.addEventListener("click", function () { openLb(i); });
      wall.appendChild(b);
    });
    stage.parentNode.insertBefore(wall, stage.nextSibling);
    return true;
  }

  /* ---------- Real Silverback logo (the file the site shipped was a fragment) ---------- */
  function swapSilverback() {
    var img = document.querySelector('img[alt="Silverback B-Boy"]');
    if (!img) return false;
    if (img.getAttribute("src") !== "/logos/silverback-real.svg") img.src = "/logos/silverback-real.svg";
    return true;
  }

  /* ---------- Scroll pop ---------- */
  function enhancePop() {
    if (reduced || !("IntersectionObserver" in window)) return;
    var els = document.querySelectorAll(".day-card");
    if (!els.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el, i) {
      el.classList.add("esf-pop");
      el.style.transitionDelay = (i % 5) * 70 + "ms";
      io.observe(el);
    });
    setTimeout(function () {
      document.querySelectorAll(".esf-pop").forEach(function (el) { el.classList.add("in"); });
    }, 2500);
  }

  function init() {
    if (!enhanceGallery()) {
      var tries = 0;
      var timer = setInterval(function () {
        if (enhanceGallery() || ++tries > 40) clearInterval(timer);
      }, 250);
    }
    if (!swapSilverback()) {
      var sTries = 0;
      var sTimer = setInterval(function () {
        if (swapSilverback() || ++sTries > 40) clearInterval(sTimer);
      }, 250);
    }
    enhancePop();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
