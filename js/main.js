(function () {
  var root = document.documentElement;
  var textNodes = Array.prototype.slice.call(document.querySelectorAll("[data-es]"));
  var altNodes = Array.prototype.slice.call(document.querySelectorAll("[data-es-alt]"));
  var ariaNodes = Array.prototype.slice.call(document.querySelectorAll("[data-es-aria]"));
  var desc = document.querySelector('meta[name="description"]');
  var status = document.getElementById("lang-status");
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var dialog = document.getElementById("lightbox");
  var lightImg = document.getElementById("lightbox-img");
  var lightCap = document.getElementById("lightbox-caption");

  var LANGS = ["en", "es", "fr"];
  var titles = {
    en: "Mobile massage & osteopathy in Marbella | Zenera",
    es: "Masaje y osteopatía a domicilio en Marbella | Zenera",
    fr: "Massage et ostéopathie à domicile à Marbella | Zenera"
  };
  var descriptions = {
    en: desc ? desc.getAttribute("content") : "",
    es: "Masaje y osteopatía de lujo a domicilio en Marbella. Anyelin Carrasco, con más de 6 años de experiencia, va a tu casa, a una villa, a un hotel o a un yate. Reserva por WhatsApp.",
    fr: "Massage et ostéopathie de luxe à domicile à Marbella. Anyelin Carrasco, avec plus de 6 ans d’expérience, se déplace chez vous, dans une villa, un hôtel ou sur un yacht. Réservez par WhatsApp."
  };
  var statusText = {
    en: "Language: English",
    es: "Idioma: español",
    fr: "Langue : français"
  };
  var whatsappText = {
    en: "Hello! I'd love to book a home treatment with Zenera Wellness. Could you share your availability?",
    es: "¡Hola! Me gustaría reservar un tratamiento a domicilio con Zenera Wellness. ¿Me podríais indicar disponibilidad?",
    fr: "Bonjour ! J'aimerais réserver un soin à domicile avec Zenera Wellness. Pourriez-vous m'indiquer vos disponibilités ?"
  };
  var waLinks = Array.prototype.slice.call(document.querySelectorAll('a[href*="wa.me/34657359951"]:not([data-wa-service])'));
  var waServiceLinks = Array.prototype.slice.call(document.querySelectorAll('a[data-wa-service]'));
  var bookingText = {
    en: { hello: "Hello! I'd love to book a home treatment with Zenera Wellness.", name: "Name", treatment: "Treatment", duration: "Duration", date: "Date", time: "Time", address: "Address", phone: "Phone", notes: "Notes" },
    es: { hello: "¡Hola! Me gustaría reservar un tratamiento a domicilio con Zenera Wellness.", name: "Nombre", treatment: "Tratamiento", duration: "Duración", date: "Fecha", time: "Hora", address: "Dirección", phone: "Teléfono", notes: "Notas" },
    fr: { hello: "Bonjour ! J'aimerais réserver un soin à domicile avec Zenera Wellness.", name: "Nom", treatment: "Soin", duration: "Durée", date: "Date", time: "Heure", address: "Adresse", phone: "Téléphone", notes: "Remarques" }
  };

  function currentLang() {
    return LANGS.indexOf(root.lang) > -1 ? root.lang : "en";
  }

  textNodes.forEach(function (el) {
    el.dataset.en = el.textContent.trim();
  });
  altNodes.forEach(function (el) {
    el.dataset.enAlt = el.getAttribute("alt") || "";
  });
  ariaNodes.forEach(function (el) {
    el.dataset.enAria = el.getAttribute("aria-label") || "";
  });

  function menuLabel(lang, expanded) {
    if (lang === "es") return expanded ? "Cerrar menú" : "Abrir menú";
    if (lang === "fr") return expanded ? "Fermer le menu" : "Ouvrir le menu";
    return expanded ? "Close menu" : "Open menu";
  }

  function apply(lang, announce) {
    var code = lang === "es" || lang === "fr" ? lang : "en";
    root.lang = code;
    textNodes.forEach(function (el) {
      el.textContent = code === "es" ? el.dataset.es : code === "fr" ? el.dataset.fr : el.dataset.en;
    });
    altNodes.forEach(function (el) {
      el.alt = code === "es" ? el.dataset.esAlt : code === "fr" ? el.dataset.frAlt : el.dataset.enAlt;
    });
    ariaNodes.forEach(function (el) {
      el.setAttribute("aria-label", code === "es" ? el.dataset.esAria : code === "fr" ? el.dataset.frAria : el.dataset.enAria);
    });
    if (dialog && dialog.open && lightboxSource) {
      lightCap.textContent = lightboxSource.alt;
    }
    if (toggle && nav) {
      var expanded = nav.classList.contains("is-open");
      toggle.setAttribute("aria-label", menuLabel(code, expanded));
    }
    var waHref = "https://wa.me/34657359951?text=" + encodeURIComponent(whatsappText[code]);
    waLinks.forEach(function (link) {
      link.setAttribute("href", waHref);
    });
    waServiceLinks.forEach(function (link) {
      var msg = link.getAttribute("data-wa-" + code);
      if (msg) link.setAttribute("href", "https://wa.me/34657359951?text=" + encodeURIComponent(msg));
    });
    document.title = titles[code];
    if (desc) desc.setAttribute("content", descriptions[code]);
    Array.prototype.forEach.call(document.querySelectorAll("[data-set-lang]"), function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-set-lang") === code ? "true" : "false");
    });
    if (announce && status) {
      status.textContent = statusText[code];
    }
    try {
      localStorage.setItem("zenera-lang", code);
    } catch (err) {}
    root.classList.remove("i18n-es");
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-set-lang]"), function (btn) {
    btn.addEventListener("click", function () {
      apply(btn.getAttribute("data-set-lang"), true);
    });
  });

  var initial = "en";
  try {
    var saved = localStorage.getItem("zenera-lang");
    if (saved === "es" || saved === "fr") initial = saved;
  } catch (err) {}
  apply(initial, false);

  function setNav(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    root.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-label", menuLabel(currentLang(), open));
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      setNav(open);
      if (open) {
        var first = nav.querySelector("a");
        if (first) first.focus();
      }
    });
    Array.prototype.forEach.call(nav.querySelectorAll("a"), function (link) {
      link.addEventListener("click", function () {
        setNav(false);
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setNav(false);
        toggle.focus();
      }
    });
  }

  var sectionLinks = Array.prototype.slice.call(document.querySelectorAll('#site-nav a[href^="#"]'));
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = "#" + entry.target.id;
          sectionLinks.forEach(function (link) {
            if (link.getAttribute("href") === id) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -48% 0px", threshold: 0.01 }
    );
    sectionLinks.forEach(function (link) {
      var section = document.querySelector(link.getAttribute("href"));
      if (section) observer.observe(section);
    });
  }

  var lightboxSource = null;
  if (dialog && lightImg && typeof dialog.showModal === "function") {
    Array.prototype.forEach.call(document.querySelectorAll(".shot"), function (shot) {
      shot.addEventListener("click", function () {
        var img = shot.querySelector("img");
        lightboxSource = img;
        var full = shot.getAttribute("data-full");
        var fallback = shot.getAttribute("data-full-fallback");
        lightCap.textContent = img ? img.alt : "";
        lightImg.alt = "";
        lightImg.onerror = function () {
          lightImg.onerror = null;
          if (fallback) lightImg.src = fallback;
        };
        lightImg.src = full;
        dialog.showModal();
      });
    });
    dialog.querySelector(".lightbox-close").addEventListener("click", function () {
      dialog.close();
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      lightImg.removeAttribute("src");
      lightCap.textContent = "";
    });
  }

  var bookForm = document.getElementById("book-form");
  var treatmentSelect = bookForm ? bookForm.querySelector("[name=treatment]") : null;

  if (bookForm) {
    bookForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var data = new FormData(bookForm);
      var t = bookingText[currentLang()];
      var treatment = treatmentSelect.options[treatmentSelect.selectedIndex].text;
      var duration = data.get("duration") + " min";
      var lines = [
        t.hello,
        "",
        t.name + ": " + data.get("name"),
        t.treatment + ": " + treatment,
        t.duration + ": " + duration,
        t.date + ": " + data.get("date"),
        t.time + ": " + data.get("time"),
        t.address + ": " + data.get("address")
      ];
      var phone = (data.get("phone") || "").trim();
      var notes = (data.get("notes") || "").trim();
      if (phone) lines.push(t.phone + ": " + phone);
      if (notes) lines.push(t.notes + ": " + notes);
      if (typeof window.fbq === "function") {
        window.fbq("track", "Contact");
        window.fbq("track", "Lead");
      }
      var url = "https://wa.me/34657359951?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  }

  var clips = Array.prototype.slice.call(document.querySelectorAll(".gallery-videos video"));
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function armVideo(video) {
    var source = video.querySelector("source");
    if (source && source.dataset.src && !source.getAttribute("src")) {
      source.setAttribute("src", source.dataset.src);
      video.load();
    }
    if (!reduceMotion) {
      var play = video.play();
      if (play && play.catch) play.catch(function () {});
    }
  }
  if (clips.length && "IntersectionObserver" in window) {
    var videoObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        armVideo(entry.target);
        videoObserver.unobserve(entry.target);
      });
    }, { rootMargin: "240px 0px" });
    clips.forEach(function (video) { videoObserver.observe(video); });
  } else {
    clips.forEach(armVideo);
  }

  /* Floating contact buttons on phones/tablets: fade them out only while they
     would touch the hero buttons (Book now / WhatsApp), so they never cover
     them, and keep them available the rest of the time. */
  var heroSection = document.querySelector(".hero");
  var floatButtons = Array.prototype.slice.call(document.querySelectorAll(".float-call, .float-wa"));
  if (heroSection && floatButtons.length) {
    var heroButtons = Array.prototype.slice.call(heroSection.querySelectorAll(".hero-actions .btn"));
    var GAP = 14;
    var ticking = false;
    var updateFloats = function () {
      ticking = false;
      var hide = false;
      if (window.innerWidth < 960 && heroButtons.length) {
        floatButtons.forEach(function (fb) {
          /* Measure where the button sits when shown (fixed position). */
          var f = fb.getBoundingClientRect();
          var cs = window.getComputedStyle(fb);
          if (!f.width) {
            f = { left: parseFloat(cs.left) || 0, right: 0, top: 0, bottom: 0 };
          }
          heroButtons.forEach(function (hb) {
            var b = hb.getBoundingClientRect();
            var overlapX = b.left < f.right + GAP && b.right > f.left - GAP;
            var overlapY = b.top < f.bottom + GAP && b.bottom > f.top - GAP;
            if (overlapX && overlapY) hide = true;
          });
        });
      }
      root.classList.toggle("hero-cta-near", hide);
    };
    var requestUpdate = function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateFloats);
    };
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("load", requestUpdate);
    Array.prototype.forEach.call(document.querySelectorAll("[data-set-lang]"), function (btn) {
      btn.addEventListener("click", function () { window.setTimeout(updateFloats, 0); });
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(updateFloats);
    updateFloats();
  }

  document.addEventListener("click", function (event) {
    var link = event.target && event.target.closest ? event.target.closest("a[href]") : null;
    if (!link) return;
    var href = link.getAttribute("href") || "";
    if (href.indexOf("sumupbookings.com") !== -1) {
      if (typeof window.gtag === "function") {
        window.gtag("event", "conversion", {
          send_to: "AW-16634587055/VEbCCLju39EdEK_P_vs9",
          value: 1.0,
          currency: "EUR"
        });
      }
      if (typeof window.fbq === "function") {
        window.fbq("track", "Schedule");
        window.fbq("track", "Lead");
      }
    } else if (href.indexOf("wa.me") !== -1) {
      if (typeof window.gtag === "function") {
        window.gtag("event", "conversion", {
          send_to: "AW-16634587055/xzcFCLvu39EdEK_P_vs9",
          value: 1.0,
          currency: "EUR"
        });
      }
      if (typeof window.fbq === "function") {
        window.fbq("track", "Contact");
        window.fbq("track", "Lead");
      }
    } else if (href.indexOf("buy.stripe.com") !== -1 || href.indexOf("pay.sumup.com") !== -1) {
      if (typeof window.fbq === "function") {
        window.fbq("track", "InitiateCheckout");
        window.fbq("track", "Lead");
      }
    }
  });
})();
