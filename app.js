/* =====================================================================
   WINJO DIGITAL — RESTAURANT & GASTROPUB TEMPLATE · app.js
   Renders the page from window.SITE_CONFIG. You shouldn't need to edit this.
   ===================================================================== */
(function () {
  "use strict";

  var C = window.SITE_CONFIG || {};
  var B = C.business || {};
  var F = C.features || {};

  /* ---------- helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function featureOn(name) { return F[name] !== false; }

  /* ---------- theme ---------- */
  function applyTheme() {
    var t = C.theme || {};
    var r = document.documentElement.style;
    if (t.ink) r.setProperty("--ink", t.ink);
    if (t.cream) r.setProperty("--cream", t.cream);
    if (t.copper) r.setProperty("--copper", t.copper);
    if (t.fontHeading) r.setProperty("--font-heading", t.fontHeading);
    if (t.fontBody) r.setProperty("--font-body", t.fontBody);
    var meta = $('meta[name="theme-color"]');
    if (meta && t.ink) meta.setAttribute("content", t.ink);
  }

  /* ---------- simple text bindings & links ---------- */
  function bindText() {
    $$("[data-bind]").forEach(function (el) {
      var v = get(el.getAttribute("data-bind"));
      if (v != null && v !== "") el.textContent = v;
    });
    $$("[data-tel]").forEach(function (a) { if (B.phoneDial) a.href = "tel:" + B.phoneDial; });
    $$("[data-mail]").forEach(function (a) { if (B.email) a.href = "mailto:" + B.email; });
    $$("[data-social]").forEach(function (a) {
      var url = B[a.getAttribute("data-social")];
      if (url) a.href = url; else a.remove();
    });
    var credit = $("[data-credit]");
    if (credit && C.footer && C.footer.creditUrl) credit.href = C.footer.creditUrl;
    var maps = $("#maps-link");
    if (maps && B.mapsUrl) maps.href = B.mapsUrl;

    var addr = [B.street, B.locality, B.county, B.postcode].filter(Boolean).map(esc).join("<br>");
    if ($("#address")) $("#address").innerHTML = addr;
    if ($("#footer-address")) $("#footer-address").innerHTML = addr;
    if ($("#loc-parking")) { if (C.location && C.location.parking) $("#loc-parking").textContent = C.location.parking; else $("#loc-parking").remove(); }
    if ($("#loc-access")) { if (C.location && C.location.access) $("#loc-access").textContent = C.location.access; else $("#loc-access").remove(); }
    var year = $("#year"); if (year) year.textContent = new Date().getFullYear();
    if (B.name) document.title = B.name + " | " + (B.category || "Restaurant") + (B.locality ? " in " + B.locality : "");
  }

  /* ---------- feature switches ---------- */
  function applyFeatures() {
    $$("[data-feature]").forEach(function (el) {
      if (!featureOn(el.getAttribute("data-feature"))) el.remove();
    });
    var notice = $("#template-notice");
    if (notice && C.templateNotice && C.templateNotice.show) {
      notice.textContent = C.templateNotice.text || "";
      notice.hidden = false;
    }
  }

  /* ---------- mobile nav ---------- */
  function initNav() {
    var btn = $("#nav-toggle"), nav = $("#mobile-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      btn.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      nav.hidden = open;
    });
    $$("a", nav).forEach(function (a) {
      a.addEventListener("click", function () {
        nav.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- opening hours & status ---------- */
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function toMin(hhmm) { var p = String(hhmm).split(":"); return (+p[0]) * 60 + (+p[1] || 0); }
  function fmt12(hhmm) {
    var m = toMin(hhmm), h = Math.floor(m / 60), mm = m % 60;
    var suffix = h >= 12 ? "pm" : "am";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + (mm ? ":" + String(mm).padStart(2, "0") : "") + suffix;
  }
  // Current UK (Europe/London) day index + minutes, independent of visitor timezone
  function londonNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false }).formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { map[p.type] = p.value; });
      var idx = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(map.weekday);
      var h = (+map.hour) % 24;
      return { day: idx, mins: h * 60 + (+map.minute) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), mins: d.getHours() * 60 + d.getMinutes() };
    }
  }
  function hoursFor(dayIdx) {
    var list = C.hours || [];
    return list.filter(function (h) { return h.day === DAYS[dayIdx]; })[0] || null;
  }
  function openStatus() {
    var now = londonNow();
    var today = hoursFor(now.day);
    if (today && today.open && today.close) {
      var o = toMin(today.open), c = toMin(today.close);
      if (c <= o) c += 1440; // closes after midnight
      if (now.mins >= o && now.mins < c) return { open: true, text: "Open now · until " + fmt12(today.close) };
      if (now.mins < o) return { open: false, text: "Closed now · opens today at " + fmt12(today.open) };
    }
    for (var i = 1; i <= 7; i++) {
      var d = (now.day + i) % 7, h = hoursFor(d);
      if (h && h.open) return { open: false, text: "Closed now · opens " + (i === 1 ? "tomorrow" : DAYS[d]) + " at " + fmt12(h.open) };
    }
    return { open: false, text: "See opening hours" };
  }
  function renderStatus() {
    var s = openStatus();
    var badge = $("#status-badge");
    if (badge) {
      $("#status-text").textContent = s.text;
      badge.classList.toggle("is-open", s.open);
      badge.classList.toggle("is-closed", !s.open);
    }
    $$(".js-status-text").forEach(function (el) {
      el.textContent = s.text;
      var wrap = el.parentElement;
      wrap.classList.toggle("is-open", s.open);
      wrap.classList.toggle("is-closed", !s.open);
    });
  }
  function renderHours() {
    var tbody = $("#hours-table tbody");
    if (!tbody) return;
    var todayIdx = londonNow().day;
    // Monday-first order, UK style
    var order = [1, 2, 3, 4, 5, 6, 0];
    tbody.innerHTML = order.map(function (i) {
      var h = hoursFor(i);
      var open = h && h.open && h.close;
      return '<tr' + (i === todayIdx ? ' class="is-today"' : "") + ">" +
        '<th scope="row">' + DAYS[i] + "</th>" +
        "<td" + (open ? "" : ' class="closed"') + ">" + (open ? fmt12(h.open) + " – " + fmt12(h.close) : "Closed") +
        (h && h.kitchen && open ? "<small>" + esc(h.kitchen) + "</small>" : "") + "</td></tr>";
    }).join("");
  }

  /* ---------- photos (from config) ---------- */
  function setImg(sel, img) {
    var el = $(sel);
    if (!el) return;
    if (img && img.src) {
      el.src = img.src;
      el.alt = img.alt || "";
    } else {
      var fig = el.closest("figure");
      (fig || el).remove();
    }
  }
  function renderPhotos() {
    setImg("#hero-photo-img", C.hero && C.hero.image);
    setImg("#location-photo-img", C.location && C.location.image);
    var pc = $("#photo-credits");
    if (pc) {
      var t = C.footer && C.footer.photoCredits;
      if (t) pc.textContent = t; else pc.remove();
    }
  }

  /* ---------- hero stats ---------- */
  function renderStats() {
    var ul = $("#hero-stats");
    if (!ul) return;
    var stats = (C.hero && C.hero.stats) || [];
    ul.innerHTML = stats.map(function (s) { return "<li><strong>" + esc(s.value) + "</strong><span>" + esc(s.label) + "</span></li>"; }).join("");
    if (!stats.length) ul.remove();
  }

  /* ---------- menu ---------- */
  var menuState = { cat: null, diet: "all" };
  function initMenu() {
    var tabsEl = $("#menu-tabs"), chipsEl = $("#diet-chips"), panel = $("#menu-panel");
    if (!tabsEl || !panel || !C.menu) return;
    var cats = C.menu.categories || [];
    if (!cats.length) return;
    menuState.cat = cats[0].id;

    tabsEl.innerHTML = cats.map(function (c, i) {
      return '<button type="button" class="tab" role="tab" id="tab-' + esc(c.id) + '" data-cat="' + esc(c.id) + '" aria-controls="menu-panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(c.label) + "</button>";
    }).join("");

    chipsEl.innerHTML = (C.menu.dietaryFilters || []).map(function (f) {
      return '<button type="button" class="chip" data-diet="' + esc(f.id) + '" aria-pressed="' + (f.id === "all") + '">' + esc(f.label) + (f.short ? '<span class="abbr">' + esc(f.short) + "</span>" : "") + "</button>";
    }).join("");

    function selectCat(id, focus) {
      menuState.cat = id;
      $$(".tab", tabsEl).forEach(function (t) {
        var on = t.dataset.cat === id;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        if (on) {
          panel.setAttribute("aria-labelledby", t.id);
          if (focus) t.focus();
          if (t.scrollIntoView) t.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
      });
      renderMenu();
    }

    tabsEl.addEventListener("click", function (e) {
      var t = e.target.closest(".tab");
      if (t) selectCat(t.dataset.cat);
    });
    tabsEl.addEventListener("keydown", function (e) {
      var tabs = $$(".tab", tabsEl);
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var n = null;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); selectCat(tabs[n].dataset.cat, true); }
    });
    chipsEl.addEventListener("click", function (e) {
      var c = e.target.closest(".chip");
      if (!c) return;
      menuState.diet = c.dataset.diet;
      $$(".chip", chipsEl).forEach(function (x) { x.setAttribute("aria-pressed", String(x === c)); });
      renderMenu();
    });
    selectCat(menuState.cat);
  }
  function renderMenu() {
    var panel = $("#menu-panel");
    var cat = (C.menu.categories || []).filter(function (c) { return c.id === menuState.cat; })[0];
    if (!panel || !cat) return;
    var diet = menuState.diet;
    var items = (cat.items || []).filter(function (it) {
      if (diet === "all") return true;
      var tags = it.tags || [];
      if (diet === "V") return tags.indexOf("V") > -1 || tags.indexOf("VG") > -1; // vegans are vegetarian too
      return tags.indexOf(diet) > -1;
    });
    var html = cat.note ? '<p class="menu-note">' + esc(cat.note) + "</p>" : "";
    if (!items.length) {
      html += '<p class="menu-empty">No ' + esc(cat.label.toLowerCase()) + ' match this filter. Try another filter or ask our team.</p>';
    } else {
      html += '<ul class="menu-list">' + items.map(function (it) {
        var tags = (it.tags || []).map(function (t) { return '<span class="tag tag-' + esc(t) + '">' + esc(t) + "</span>"; }).join("");
        return '<li class="menu-item"><div class="menu-item-top"><h3>' + esc(it.name) + "</h3>" +
          (tags ? '<span class="tags">' + tags + "</span>" : "") +
          '<span class="menu-dots" aria-hidden="true"></span><span class="menu-price">' + esc(it.price) + "</span></div>" +
          (it.desc ? "<p>" + esc(it.desc) + "</p>" : "") + "</li>";
      }).join("") + "</ul>";
    }
    panel.innerHTML = html;
  }

  /* ---------- booking ---------- */
  function initBooking() {
    var form = $("#booking-form");
    if (!form || !C.booking) return;
    var BK = C.booking;
    var state = { step: 1, guests: 2, date: "", time: "", sitting: "", occasion: "", notes: "", name: "", phone: "", email: "" };
    var min = BK.minGuests || 1, max = BK.maxGuests || 12;

    var out = $("#guests-output"), minus = $("#guests-minus"), plus = $("#guests-plus");
    function setGuests(n) {
      state.guests = Math.max(min, Math.min(max, n));
      out.textContent = state.guests;
      minus.disabled = state.guests <= min;
      plus.disabled = state.guests >= max;
      $$("#guest-quick .pill").forEach(function (p) { p.setAttribute("aria-pressed", String(+p.dataset.n === state.guests)); });
    }
    var quick = $("#guest-quick");
    var quickNums = [];
    for (var n = min; n <= Math.min(max, min + 7); n++) quickNums.push(n);
    quick.innerHTML = quickNums.map(function (n) { return '<button type="button" class="pill" data-n="' + n + '" aria-pressed="false" aria-label="' + n + (n === 1 ? " guest" : " guests") + '">' + n + "</button>"; }).join("");
    quick.addEventListener("click", function (e) { var p = e.target.closest(".pill"); if (p) setGuests(+p.dataset.n); });
    minus.addEventListener("click", function () { setGuests(state.guests - 1); });
    plus.addEventListener("click", function () { setGuests(state.guests + 1); });
    setGuests(2 >= min && 2 <= max ? 2 : min);

    // Dates (local date, ISO yyyy-mm-dd)
    var dateInput = $("#booking-date");
    function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
    function parseIso(s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var maxDate = new Date(today); maxDate.setDate(maxDate.getDate() + (BK.maxDaysAhead || 90));
    dateInput.min = iso(today);
    dateInput.max = iso(maxDate);

    function isClosedDate(s) {
      if (!s) return false;
      var h = hoursFor(parseIso(s).getDay());
      return !h || !h.open;
    }
    function longDate(s) {
      return parseIso(s).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    }
    var dq = $("#date-quick");
    var labels = ["Today", "Tomorrow"];
    var dqHtml = "";
    for (var i = 0; i < 5; i++) {
      var d = new Date(today); d.setDate(d.getDate() + i);
      var s = iso(d);
      var lab = labels[i] || d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
      var closed = isClosedDate(s);
      dqHtml += '<button type="button" class="pill" data-date="' + s + '" aria-pressed="false"' + (closed ? ' disabled title="Closed"' : "") + ">" + esc(lab) + (closed ? " (closed)" : "") + "</button>";
    }
    dq.innerHTML = dqHtml;
    function setDate(s) {
      state.date = s;
      dateInput.value = s;
      $$(".pill", dq).forEach(function (p) { p.setAttribute("aria-pressed", String(p.dataset.date === s)); });
      state.time = ""; state.sitting = "";
    }
    dq.addEventListener("click", function (e) { var p = e.target.closest(".pill"); if (p && !p.disabled) { setDate(p.dataset.date); hideErr("date-error"); } });
    dateInput.addEventListener("change", function () { setDate(dateInput.value); hideErr("date-error"); });
    // preselect first open day
    var firstOpen = $$(".pill", dq).filter(function (p) { return !p.disabled; })[0];
    if (firstOpen) setDate(firstOpen.dataset.date);

    // Occasions
    var occ = $("#booking-occasion");
    occ.innerHTML = (BK.occasions || []).map(function (o) { return '<option value="' + esc(o) + '">' + esc(o) + "</option>"; }).join("");

    function hideErr(id) { var e = $("#" + id); if (e) e.hidden = true; }
    function showErr(id, msg) { var e = $("#" + id); if (e) { if (msg) e.textContent = msg; e.hidden = false; } }

    function renderSlots() {
      var wrap = $("#slot-groups");
      var dayIdx = state.date ? parseIso(state.date).getDay() : null;
      var h = dayIdx == null ? null : hoursFor(dayIdx);
      var nowL = londonNow();
      var isToday = state.date === iso(new Date());
      wrap.innerHTML = (BK.sittings || []).map(function (sit) {
        var btns = sit.times.map(function (t) {
          var m = toMin(t);
          var disabled = false;
          if (h && h.open && h.close) {
            var o = toMin(h.open), c = toMin(h.close);
            if (c <= o) c += 1440;
            if (m < o || m >= c) disabled = true;
          }
          if (isToday && m <= nowL.mins) disabled = true;
          return '<button type="button" class="pill slot" role="radio" data-time="' + t + '" data-sitting="' + esc(sit.label) + '" aria-checked="' + (state.time === t) + '"' + (disabled ? " disabled" : "") + ">" + t + "</button>";
        }).join("");
        return '<div class="slot-group" role="radiogroup" aria-label="' + esc(sit.label) + '"><h4>' + esc(sit.label) + '</h4><div class="slots">' + btns + "</div></div>";
      }).join("");
    }
    $("#slot-groups").addEventListener("click", function (e) {
      var b = e.target.closest(".slot");
      if (!b || b.disabled) return;
      state.time = b.dataset.time; state.sitting = b.dataset.sitting;
      $$(".slot").forEach(function (x) { x.setAttribute("aria-checked", String(x === b)); });
      hideErr("time-error");
    });

    function summaryText() {
      return state.guests + (state.guests === 1 ? " guest" : " guests") + " · " + longDate(state.date) + " · " + state.time + " (" + state.sitting + ")";
    }

    function showStep(step) {
      state.step = step;
      $$(".step", form).forEach(function (f) { f.hidden = +f.dataset.step !== step; });
      $$("#booking-steps li").forEach(function (li) {
        var s = +li.dataset.step;
        li.classList.toggle("is-active", s === step);
        li.classList.toggle("is-done", s < step);
        if (s === step) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
      });
      var nav = $("#step-nav");
      nav.hidden = step === 6;
      $("#step-back").hidden = step <= 1;
      $("#step-next").textContent = step === 5 ? "Confirm Booking" : "Continue";
      $("#booking-steps").hidden = step === 6;
      if (step === 3) renderSlots();
      if (step === 5) $("#booking-summary").textContent = summaryText();
      if (step === 6) $("#booking-confirmation").focus({ preventScroll: true });
    }

    function validate(step) {
      if (step === 2) {
        if (!state.date) { showErr("date-error", "Please choose a date."); return false; }
        if (state.date < iso(today)) { showErr("date-error", "Please choose today or a future date."); return false; }
        if (state.date > iso(maxDate)) { showErr("date-error", "Please choose a date within the next " + (BK.maxDaysAhead || 90) + " days."); return false; }
        if (isClosedDate(state.date)) { showErr("date-error", "Sorry, we're closed on " + DAYS[parseIso(state.date).getDay()] + "s. Please choose another day."); return false; }
      }
      if (step === 3 && !state.time) { showErr("time-error"); return false; }
      if (step === 5) {
        state.name = $("#booking-name").value.trim();
        state.phone = $("#booking-phone").value.trim();
        state.email = $("#booking-email").value.trim();
        if (state.name.length < 2) { showErr("contact-error", "Please enter your name."); $("#booking-name").focus(); return false; }
        if (state.phone.replace(/\D/g, "").length < 10) { showErr("contact-error", "Please enter a valid phone number."); $("#booking-phone").focus(); return false; }
        if (state.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email)) { showErr("contact-error", "Please check your email address."); $("#booking-email").focus(); return false; }
        hideErr("contact-error");
      }
      return true;
    }

    function finish() {
      state.occasion = occ.value;
      state.notes = $("#booking-notes").value.trim();
      var rows = [
        ["Name", state.name],
        ["Guests", state.guests + (state.guests === 1 ? " guest" : " guests")],
        ["Date", longDate(state.date)],
        ["Time", state.time + " (" + state.sitting + ")"],
        ["Occasion", state.occasion],
        ["Notes", state.notes || "—"],
        ["Phone", state.phone]
      ];
      if (state.email) rows.push(["Email", state.email]);
      $("#confirm-details").innerHTML = rows.map(function (r) { return "<dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd>"; }).join("");
      var wa = $("#whatsapp-booking");
      if (wa && B.whatsappIntl) {
        var msg = "Hello " + (B.name || "") + ", I'd like to request a table:\n" +
          "Name: " + state.name + "\nGuests: " + state.guests + "\nDate: " + longDate(state.date) +
          "\nTime: " + state.time + " (" + state.sitting + ")" +
          (state.occasion ? "\nOccasion: " + state.occasion : "") +
          (state.notes ? "\nNotes: " + state.notes : "") +
          "\nPhone: " + state.phone;
        wa.href = "https://wa.me/" + B.whatsappIntl + "?text=" + encodeURIComponent(msg);
      }
      showStep(6);
      sendBooking();
    }

    function setConfirm(note, status, kind) {
      var n = $("#confirm-note"), st = $("#confirm-status");
      if (n) n.textContent = note;
      if (st) { st.textContent = status || ""; st.className = "confirm-status" + (kind ? " is-" + kind : ""); }
    }

    function sendBooking() {
      setConfirm("Sending your booking request…", "");
      var payload = {
        name: state.name,
        phone: state.phone,
        email: state.email,
        guests: state.guests,
        date: longDate(state.date),
        time: state.time,
        sitting: state.sitting,
        occasion: state.occasion,
        notes: state.notes,
        business: B.name || "",
        _hp: ($("#booking-hp") || {}).value || ""
      };
      var fallback = "If you prefer, you can also send it via WhatsApp or call " + (B.phone || "us") + ".";
      if (typeof fetch !== "function") {
        setConfirm("Your booking request is ready.", fallback);
        return;
      }
      fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, body: j }; });
      }).then(function (res) {
        if (res.ok && res.body && res.body.ok) {
          if (res.body.mode === "demo") {
            setConfirm("This is a template preview, so nothing has been sent. On a live site this request is emailed straight to the restaurant.", "Demo mode", "demo");
          } else {
            setConfirm("Your booking request has been sent to " + (B.shortName || B.name || "the restaurant") + ". We'll be in touch to confirm your table.", "Request sent", "ok");
          }
        } else {
          setConfirm("Sorry, your booking request could not be sent.", fallback, "error");
        }
      }).catch(function () {
        setConfirm("Sorry, your booking request could not be sent.", fallback, "error");
      });
    }

    $("#step-next").addEventListener("click", function () {
      if (!validate(state.step)) return;
      if (state.step === 4) { state.occasion = occ.value; state.notes = $("#booking-notes").value.trim(); }
      if (state.step === 5) { finish(); return; }
      showStep(state.step + 1);
    });
    $("#step-back").addEventListener("click", function () { if (state.step > 1) showStep(state.step - 1); });
    form.addEventListener("submit", function (e) { e.preventDefault(); $("#step-next").click(); });
    form.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.tagName === "INPUT") { e.preventDefault(); $("#step-next").click(); }
    });
    $("#booking-reset").addEventListener("click", function () {
      form.reset();
      setGuests(2 >= min && 2 <= max ? 2 : min);
      if (firstOpen) setDate(firstOpen.dataset.date);
      showStep(1);
    });

    // Highlights CTA "Book Sunday Lunch": preselect next Sunday
    $$('a[href="#book"]').forEach(function (a) {
      if (/sunday/i.test(a.textContent)) {
        a.addEventListener("click", function () {
          var d = new Date(today);
          d.setDate(d.getDate() + ((7 - d.getDay()) % 7 || 7));
          if (state.step !== 6) { setDate(iso(d)); }
        });
      }
    });
    showStep(1);
  }

  /* ---------- highlights ---------- */
  var ART = {
    roast: '<svg viewBox="0 0 120 120" focusable="false"><ellipse cx="60" cy="70" rx="52" ry="34" fill="#FAF6F0" opacity="0.12"/><ellipse cx="60" cy="68" rx="40" ry="25" fill="#FAF6F0" opacity="0.18"/><circle cx="50" cy="66" r="14" fill="#B8744A"/><circle cx="72" cy="62" r="10" fill="#D9A441"/><circle cx="66" cy="78" r="8" fill="#7C9A4E"/><path d="M36 60c6-10 20-12 28-6" stroke="#5E2A1B" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
    dining: '<svg viewBox="0 0 120 120" focusable="false"><path d="M60 14v22" stroke="#D9A441" stroke-width="2"/><path d="M42 36h36l-6 14H48z" fill="#D9A441" opacity="0.85"/><circle cx="60" cy="56" r="4" fill="#F3E3CC"/><ellipse cx="60" cy="86" rx="46" ry="16" fill="#FAF6F0" opacity="0.14"/><circle cx="44" cy="84" r="7" fill="#FAF6F0" opacity="0.5"/><circle cx="60" cy="88" r="7" fill="#FAF6F0" opacity="0.5"/><circle cx="76" cy="84" r="7" fill="#FAF6F0" opacity="0.5"/></svg>'
  };
  function renderHighlights() {
    var grid = $("#highlight-grid");
    if (!grid) return;
    grid.innerHTML = (C.highlights || []).map(function (h, i) {
      return '<article class="highlight' + (i % 2 ? " alt" : "") + (h.image && h.image.src ? " has-photo" : "") + '" id="' + esc(h.id || "highlight-" + i) + '">' +
        (h.image && h.image.src
          ? '<div class="highlight-photo"><img src="' + esc(h.image.src) + '" alt="' + esc(h.image.alt || h.title) + '" loading="lazy" decoding="async"></div>'
          : '<div class="highlight-art" aria-hidden="true">' + (i % 2 ? ART.dining : ART.roast) + "</div>") +
        (h.image && h.image.src ? '<div class="highlight-shade" aria-hidden="true"></div>' : "") +
        '<p class="eyebrow">' + esc(h.eyebrow) + "</p><h3>" + esc(h.title) + "</h3><p>" + esc(h.text) + "</p>" +
        ((h.points || []).length ? "<ul>" + h.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" : "") +
        (h.cta ? '<a class="btn ' + (i % 2 ? "btn-ghost" : "btn-copper") + '" href="' + esc(h.ctaTarget || "#book") + '">' + esc(h.cta) + "</a>" : "") +
        "</article>";
    }).join("");
  }

  /* ---------- reviews ---------- */
  function renderReviews() {
    var grid = $("#review-grid");
    if (!grid || !C.reviews) return;
    grid.innerHTML = (C.reviews.items || []).map(function (r) {
      var n = Math.max(0, Math.min(5, r.rating || 5));
      return '<figure class="review"><div class="stars" aria-label="' + n + ' out of 5 stars">' + "★".repeat(n) + "☆".repeat(5 - n) + "</div>" +
        "<blockquote>“" + esc(r.text) + "”</blockquote>" +
        "<footer><strong>" + esc(r.name) + "</strong>" + (r.town ? " · " + esc(r.town) : "") + "</footer></figure>";
    }).join("");
  }

  /* ---------- FAQ ---------- */
  function renderFaq() {
    var acc = $("#faq-accordion");
    if (!acc || !C.faq) return;
    acc.innerHTML = (C.faq.items || []).map(function (f, i) {
      return '<div class="faq-item"><h3 style="margin:0"><button type="button" class="faq-q" id="faq-q-' + i + '" aria-expanded="false" aria-controls="faq-a-' + i + '"><span>' + esc(f.q) + '</span><span class="icon" aria-hidden="true"></span></button></h3>' +
        '<div class="faq-a" id="faq-a-' + i + '" role="region" aria-labelledby="faq-q-' + i + '" hidden><p>' + esc(f.a) + "</p></div></div>";
    }).join("");
    acc.addEventListener("click", function (e) {
      var b = e.target.closest(".faq-q");
      if (!b) return;
      var open = b.getAttribute("aria-expanded") === "true";
      b.setAttribute("aria-expanded", String(!open));
      document.getElementById(b.getAttribute("aria-controls")).hidden = open;
    });
  }

  /* ---------- structured data ---------- */
  function renderSchema() {
    var dayMap = { Monday: "Monday", Tuesday: "Tuesday", Wednesday: "Wednesday", Thursday: "Thursday", Friday: "Friday", Saturday: "Saturday", Sunday: "Sunday" };
    var rest = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": B.name,
      "description": B.tagline,
      "url": B.siteUrl,
      "telephone": B.phoneDial,
      "email": B.email,
      "servesCuisine": B.cuisine,
      "priceRange": B.priceRange,
      "acceptsReservations": true,
      "hasMenu": (B.siteUrl || "") + "/#menu",
      "address": { "@type": "PostalAddress", "streetAddress": B.street, "addressLocality": B.locality, "addressRegion": B.county, "postalCode": B.postcode, "addressCountry": "GB" },
      "openingHoursSpecification": (C.hours || []).filter(function (h) { return h.open && h.close; }).map(function (h) {
        return { "@type": "OpeningHoursSpecification", "dayOfWeek": "https://schema.org/" + dayMap[h.day], "opens": h.open, "closes": h.close };
      }),
      "sameAs": [B.instagram, B.facebook].filter(Boolean)
    };
    var el = $("#ld-restaurant");
    if (el) el.textContent = JSON.stringify(rest, null, 2);
    var faqEl = $("#ld-faq");
    if (faqEl && C.faq && featureOn("faq")) {
      faqEl.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": (C.faq.items || []).map(function (f) {
          return { "@type": "Question", "name": f.q, "acceptedAnswer": { "@type": "Answer", "text": f.a } };
        })
      }, null, 2);
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme();
    applyFeatures();
    bindText();
    initNav();
    renderStatus();
    renderHours();
    renderStats();
    renderPhotos();
    initMenu();
    initBooking();
    renderHighlights();
    renderReviews();
    renderFaq();
    renderSchema();
    setInterval(renderStatus, 60000);
  });
})();
