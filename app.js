(function () {
  var header = document.getElementById("site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 32);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Live countdown to May 13, 2027 (Waikiki HST UTC-10)
  var targetTime = new Date("2027-05-13T17:00:00-10:00").getTime();
  var dEl = document.getElementById("cd-days");
  var hEl = document.getElementById("cd-hrs");
  var mEl = document.getElementById("cd-min");
  var sEl = document.getElementById("cd-sec");
  if (dEl && hEl && mEl && sEl) {
    var tick = function () {
      var diff = Math.max(0, targetTime - Date.now());
      var d = Math.floor(diff / 86400000);
      var h = Math.floor((diff % 86400000) / 3600000);
      var m = Math.floor((diff % 3600000) / 60000);
      var s = Math.floor((diff % 60000) / 1000);
      dEl.textContent = String(d);
      hEl.textContent = String(h).padStart(2, "0");
      mEl.textContent = String(m).padStart(2, "0");
      sEl.textContent = String(s).padStart(2, "0");
    };
    tick();
    setInterval(tick, 1000);
  }

  // 36-Photo Gallery
  var photos = [
    ["ASF_6639_1781255373970.jpg", "ESF Dancers"],
    ["ASF_4733_1781254139284.jpg", "Battle at ESF"],
    ["ASF_4862_1781254139285.jpg", "Breaking at ESF"],
    ["ASF_4992_1781254139285.jpg", "ESF Main Stage"],
    ["ASF_5177_1781254139286.jpg", "ESF Airflare"],
    ["ASF_4923_1781254139285.jpg", "The Crowd"],
    ["ASF_5110_1781254139285.jpg", "Footwork Battle"],
    ["ASF_5450_1781254139290.jpg", "Finals Floor"],
    ["ASF_5566_1781255333872.jpg", "Backflip"],
    ["ASF_5578_1781255333872.jpg", "Handstand"],
    ["ASF_5905_1781255333872.jpg", "Facing Off"],
    ["ASF_6001_1781255333872.jpg", "Respect"],
    ["ASF_6004_1781255333872.jpg", "The Handshake"],
    ["ASF_6179_1781255333873.jpg", "On the Mic"],
    ["ASF_6199_1781255333873.jpg", "Packed House"],
    ["ASF_6631_1781255373970.jpg", "Crew Performance"],
    ["ASF_6680_1781255373970.jpg", "Sync"],
    ["ASF_6685_1781255373970.jpg", "The Set"],
    ["ASF_6753_1781255373971.jpg", "Group Shot"],
    ["ASF_6757_1781255373971.jpg", "Together"],
    ["ASF_6992_1781255373971.jpg", "Headstand"],
    ["ASF_7023_1781255517232.jpg", "On Your Head"],
    ["ASF_7114_1781255517235.jpg", "Air Time"],
    ["ASF_7244_1781255517235.jpg", "Belt Ceremony"],
    ["ASF_7264_1781255517235.jpg", "Champion"],
    ["ASF_7305_1781255517235.jpg", "White Tees"],
    ["ASF_7346_1781255517235.jpg", "Formation"],
    ["ASF_7589_1781255517235.jpg", "Holding It Down"],
    ["ASF_7659_1781255620030.jpg", "Raise It Up"],
    ["ASF_7663_1781255620033.jpg", "Winner"],
    ["ASF_7674_1781255620033.jpg", "Hand Raised"],
    ["ASF_7703_1781255620034.jpg", "Good Vibes"],
    ["ASF_7742_1781255620034.jpg", "Pure Joy"],
    ["ASF_7787_1781255620034.jpg", "Freeze"],
    ["ASF_7838_1781255620034.jpg", "Colorblock"],
    ["ASF_8021_1781255765076.jpg", "Jams World Duo"]
  ];

  var idx = 0;
  var mainImg = document.getElementById("gal-main");
  var capEl = document.getElementById("gal-caption");
  var cntEl = document.getElementById("gal-counter");
  var thumbsEl = document.getElementById("gal-thumbs");

  if (mainImg && thumbsEl) {
    var thumbBtns = photos.map(function (item, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", item[1]);
      var im = document.createElement("img");
      im.src = "/photos/" + item[0];
      im.alt = item[1];
      im.loading = "lazy";
      b.appendChild(im);
      b.addEventListener("click", function () { showPhoto(i); });
      thumbsEl.appendChild(b);
      return b;
    });

    var showPhoto = function (i) {
      idx = (i + photos.length) % photos.length;
      mainImg.src = "/photos/" + photos[idx][0];
      mainImg.alt = photos[idx][1];
      capEl.textContent = photos[idx][1];
      cntEl.textContent = (idx + 1) + " / " + photos.length;
      thumbBtns.forEach(function (b, bi) {
        b.classList.toggle("is-active", bi === idx);
      });
    };

    document.getElementById("gal-prev").addEventListener("click", function () { showPhoto(idx - 1); });
    document.getElementById("gal-next").addEventListener("click", function () { showPhoto(idx + 1); });
    showPhoto(0);
  }

  // Schedule Day Filter
  var dayButtons = document.querySelectorAll(".segmented-item[data-day]");
  var dayRows = document.querySelectorAll("[data-day-panel]");
  dayButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var day = btn.getAttribute("data-day");
      dayButtons.forEach(function (b) {
        var active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      dayRows.forEach(function (row) {
        var match = day === "all" || row.getAttribute("data-day-panel") === day;
        row.classList.toggle("is-hidden", !match);
      });
    });
  });
})();
