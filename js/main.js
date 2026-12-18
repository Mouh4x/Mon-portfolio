(function () {
  var D = window.PORTFOLIO, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (t) { return String(t).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ic = function (n, st) { return '<i class="ic"' + (st ? ' style="' + st + '"' : '') + '>' + (ICONS[n] || "") + '</i>'; }, ui = function (n) { return ic(n); };
  var ext = function (u) { return /^https?:|\.pdf$/i.test(u) ? ' target="_blank" rel="noopener"' : /\.(pptx?|docx?|zip)$/i.test(u) ? " download" : ""; };
  var link = function (l) { return '<a class="link" href="' + esc(l.url) + '"' + ext(l.url) + '>' + esc(l.texte) + ui(/\.(pptx?|docx?|zip)$/i.test(l.url) ? "download" : "arrow-up-right") + '</a>'; };
  var chips = function (a) { return a.length ? '<div class="chips">' + a.map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join("") + '</div>' : ""; };
  var logo = function (src, alt) { return '<div class="logo">' + (src ? '<img src="' + src + '" alt="' + esc(alt) + '" loading="lazy">' : ui("graduation-cap")) + '</div>'; };

  /* Accueil */
  var I = D.identite;
  $("#brandName").textContent = I.marque;
  $(".brand").setAttribute("aria-label", I.prenom + " " + I.nomFamille + " — Accueil");
  $("#heroLocation").textContent = I.lieu;
  $("#dispo").textContent = I.disponibilite;
  $("#cv").href = I.cv;
  var hero = $(".hero-in");
  var motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
  var heroLines = ["Je suis,", I.prenom + " " + I.nomFamille, I.titre, I.presentation];
  $$(".type-line > span", hero).forEach(function (span, index) {
    span.textContent = heroLines[index];
  });

  function showPortraitTools() {
    var featured = ["Python", "Ansible", "NetBox", "Docker", "GitHub Actions", "Wireshark", "Cisco IOS"];
    var tools = D.competences.flatMap(function (category) { return category.outils; })
      .filter(function (tool) { return featured.includes(tool.nom); });
    var tray = $(".portrait-tools", hero);
    for (var index = 0; index < 3 && tools.length; index++) {
      var tool = tools.splice(Math.floor(Math.random() * tools.length), 1)[0];
      var image = document.createElement("img");
      image.className = "portrait-tool";
      image.src = tool.logo;
      image.alt = "";
      tray.append(image);
    }
  }

  function typeIntro() {
    if (motionPreference.matches || (location.hash && location.hash !== "#accueil")) return;

    var intro = Array.from("Bonjour !");
    var ink = $$(".type-line", hero).map(function (line) {
      var layer = document.createElement("span");
      layer.className = "type-ink";
      layer.setAttribute("aria-hidden", "true");
      line.append(layer);
      return layer;
    });
    var stages = [
      { layer: 0, text: intro, interval: 92 },
      { layer: 0, text: intro, interval: 55, erase: true, wait: 420 },
      { layer: 0, text: Array.from(heroLines[0]), interval: 72, wait: 130 },
      { layer: 1, text: Array.from(heroLines[1]), interval: 58, wait: 130, hold: 720 },
      { layer: 2, text: Array.from(heroLines[2]), interval: 37, wait: 1020 },
      { layer: 3, text: Array.from(heroLines[3]), interval: 25, wait: 200 }
    ];
    stages.forEach(function (step) {
      var duration = step.wait || 0;
      step.beats = step.text.map(function (character, index) {
        var variation = [0.88, 1.13, 0.75, 1.24, 1.04][index % 5];
        var pause = !step.erase && /[.!?]/.test(character) ? 110 : 0;
        duration += step.interval * variation + pause;
        return duration;
      });
      step.duration = duration + (step.hold || 0);
    });
    var frame, started, activeLayer, stageIndex = 0;
    function finish() {
      cancelAnimationFrame(frame);
      hero.classList.remove("intro-opening", "intro-writing");
      ink.forEach(function (layer) { layer.remove(); });
      hero.removeEventListener("focusin", skip);
      hero.removeEventListener("pointerdown", skip);
      removeEventListener("hashchange", skip);
      motionPreference.removeEventListener("change", skip);
    }
    function skip() { finish(); }

    function render(now) {
      if (started === undefined) started = now;
      var elapsed = now - started;
      var step = stages[stageIndex];
      var layer = ink[step.layer];
      var count = step.beats.filter(function (beat) { return beat <= elapsed; }).length;
      layer.textContent = step.text.slice(0, step.erase ? step.text.length - count : count).join("");
      if (elapsed >= (step.wait || 0) && activeLayer !== layer) {
        if (activeLayer) activeLayer.classList.remove("typing-active");
        layer.classList.add("typing-active");
        activeLayer = layer;
      }
      if (elapsed >= step.duration) {
        stageIndex++;
        if (stageIndex === stages.length) { finish(); return; }
        if (stages[stageIndex].layer === 2) {
          activeLayer.classList.remove("typing-active");
          hero.classList.add("intro-arriving", "intro-writing");
          hero.classList.remove("intro-opening");
        }
        started = now;
      }
      frame = requestAnimationFrame(render);
    }
    hero.classList.add("intro-opening");
    hero.addEventListener("focusin", skip);
    hero.addEventListener("pointerdown", skip);
    addEventListener("hashchange", skip);
    motionPreference.addEventListener("change", skip);
    frame = requestAnimationFrame(render);
  }
  showPortraitTools();
  typeIntro();
  document.documentElement.classList.remove("intro-en-attente");
  $("#langs").innerHTML = D.langues.map(function (l) {
    return '<li><img src="assets/flags/' + l.drapeau + '.svg" alt="" width="30" height="30"><div><b>' + esc(l.nom) + '</b><small>' + esc(l.niveau) + '</small></div></li>';
  }).join("");

  /* Expériences */
  const jobs = D.experiences;
  const currentJob = Math.max(0, jobs.findIndex(job => job.enCours));
  const tabsHost = $("#exp");
  tabsHost.innerHTML = '<div class="job-tabs" role="tablist" aria-orientation="vertical" aria-label="Entreprises">' +
    jobs.map((job, i) => '<button type="button" role="tab" id="job-tab-' + i + '" aria-controls="job-' + i + '" class="job-tab' + (job.enCours ? ' is-current' : '') + '">' +
      (job.logo ? '<img alt="" class="' + (job.logoCarre ? 'square-logo' : 'wide-logo') + '" src="' + esc(job.logo) + '">' : '') +
      '<span><strong>' + esc(job.entreprise) + '</strong>' +
      (job.enCours ? '<small class="job-now">En cours</small>' : '') +
      (job.periode ? '<small>' + esc(job.periode) + '</small>' : '') +
      '</span></button>').join('') + '</div><div class="job-panels">' +
    jobs.map((job, i) => '<article class="card exp" role="tabpanel" tabindex="0" id="job-' + i + '" aria-labelledby="job-tab-' + i + '">' +
      '<div class="job-kind">' + ui('briefcase') + esc(job.poste) + '</div>' +
      '<h3>' + esc(job.titre) + '</h3>' +
      '<dl class="job-facts">' +
        (job.lieu ? '<div><dt>' + ui('map-pin') + 'Lieu</dt><dd>' + esc(job.lieu) + '</dd></div>' : '') +
        '<div><dt>' + ui('calendar') + 'Durée</dt><dd>' + esc(job.duree) + '</dd></div></dl>' +
      (job.description ? '<p class="job-intro">' + esc(job.description) + '</p>' : '') +
      (job.gestion ? '<h4 class="job-management">Gestion</h4><p class="job-intro">' + esc(job.gestion) + '</p>' : '') +
      (job.projet ? '<h4 class="job-project"><span>Projet en cours</span>' + esc(job.projet) + '</h4>' : '') +
      (job.points.length ? '<ul class="pts exp-resume">' + job.points.map(p => '<li>' + esc(p) + '</li>').join('') + '</ul>' : '') +
      chips(job.tags) + (job.liens.length ? '<p class="exp-links">' + job.liens.map(link).join("") + '</p>' : '') +
      '</article>').join('') + '</div>';
  const jobTabs = $$(".job-tab", tabsHost);
  const jobPanels = $$(".exp", tabsHost);
  function selectJob(index) {
    jobTabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      jobPanels[i].hidden = i !== index;
    });
  }
  jobTabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectJob(i));
    tab.addEventListener("keydown", e => {
      const next = "ArrowDown";
      const prev = "ArrowUp";
      const n = jobTabs.length;
      const target = { Home:0, End:n-1, [prev]:(i+n-1)%n, [next]:(i+1)%n }[e.key];
      if (!Number.isInteger(target)) return;
      e.preventDefault();
      selectJob(target);
      jobTabs[target].focus();
    });
  });
  selectJob(currentJob);
  const jobsView = $("#jobsView");
  const tabList = $(".job-tabs", tabsHost);
  jobPanels.forEach((panel, i) => {
    const heading = document.createElement("div");
    heading.className = "job-company";
    heading.id = "job-company-" + i;
    heading.innerHTML = jobTabs[i].innerHTML;
    panel.prepend(heading);
  });
  jobsView.addEventListener("click", () => {
    const all = tabsHost.classList.toggle("show-all");
    const selected = jobTabs.findIndex(tab => tab.getAttribute("aria-selected") === "true");
    jobsView.textContent = all ? "Retour à la frise" : "Tout afficher";
    jobsView.setAttribute("aria-expanded", String(all));
    tabList.hidden = all;
    jobPanels.forEach((panel, i) => {
      panel.hidden = !all && i !== selected;
      panel.setAttribute("role", all ? "article" : "tabpanel");
      panel.setAttribute("aria-labelledby", (all ? "job-company-" : "job-tab-") + i);
      if (all) panel.removeAttribute("tabindex");
      else panel.tabIndex = 0;
    });
  });


  /* Projets */
  const projectGrid = $("#proj");
  const projectDialog = $("#projectDialog");
  // Montrer les réalisations illustrées avant les études en préparation.
  const hasPreview = p => Boolean(p.image || p.video);
  const projects = D.projets.slice().sort((a, b) => Number(hasPreview(b)) - Number(hasPreview(a)));
  projectGrid.innerHTML = projects.map(function (p, index) {
    var title = p.titreCourt || p.titre;
    var proofLink = p.liens.find(function (item) { return item.preuve; });
    var preview;
    if (p.video) {
      preview = '<div class="project-card-video" data-project-video="' + index + '"></div>';
    } else if (proofLink) {
      var proofArt = p.image
        ? '<img src="' + esc(p.image) + '" alt="" loading="lazy">'
        : '<span class="proof-icon" aria-hidden="true">' + ui("book-open") + '</span>';
      preview = '<a class="project-art project-proof-link' + (p.image ? ' has-image' : '') + '" href="' + esc(proofLink.url) + '"' + ext(proofLink.url) +
        ' aria-label="' + esc(proofLink.texte + ' — ' + title) + '">' + proofArt + '</a>';
    } else if (p.image) {
      preview = '<div class="project-art has-image" aria-hidden="true"><img src="' + esc(p.image) + '" alt="" loading="lazy"></div>';
    } else {
      preview = '<div class="project-art" aria-hidden="true"><span class="proof-icon">' + ui("images") + '</span></div>';
    }
    return '<article class="card pj rv">' +
      preview +
      '<div class="pj-b"><small>' + esc(p.date || p.type || "") + '</small><h3>' + esc(title) + '</h3>' +
      '<p class="project-summary">' + esc(p.apercu || p.resume) + '</p>' + chips(p.tags) +
      '<div class="project-actions"><button type="button" class="project-more" data-project="' + index + '" aria-haspopup="dialog" aria-controls="projectDialog" aria-label="Voir le projet ' + esc(title) + '">Voir le projet</button></div></div></article>';
  }).join("");

  $$("[data-project-video]", projectGrid).forEach(function (preview) {
    const player = ProjectView.videoPlayer(projects[Number(preview.dataset.projectVideo)]);
    preview.append(player);
    $(".project-actions", preview.closest(".pj")).append($("a", player));
  });

  projectGrid.addEventListener("click", function (event) {
    const opener = event.target.closest("[data-project]");
    if (!opener) return;
    const project = projects[Number(opener.dataset.project)];
    ProjectView.render($("#projectModalContent"), project);
    projectDialog.showModal();
    projectDialog.scrollTop = 0;
  });
  projectDialog.addEventListener("close", function () {
    $("#projectMedia", projectDialog).replaceChildren();
  });

  function outil(o) {
    var visuel = '<div class="skill-logo' + (o.neutre ? ' neutral' : ' brand-logo') + (o.large ? ' wide-logo' : '') + '" aria-hidden="true"><img src="' + esc(o.logo) + '" alt="" loading="lazy"></div>';
    return '<div class="tile' + (o.largeCarte ? ' tile-wide' : '') + '">' + visuel + '<span>' + esc(o.nom) + '</span></div>';
  }
  const domainPaths = [
    'M12 2 3 6v5q0 7 9 11 9-4 9-11V6Z M8 12l3 3 5-6',
    'M12 12 7 22m5-10 5 10M9 18h6 M8 6a5 5 0 0 0 0 7m8-7a5 5 0 0 1 0 7 M5 3a9 9 0 0 0 0 13M19 3a9 9 0 0 1 0 13 M11 9.5a1 1 0 1 0 2 0 1 1 0 1 0-2 0',
    'M9 2h6v6H9Z M2 16h6v6H2Z M16 16h6v6h-6Z M12 8v4m-7 4v-4h14v4',
    'M7 6 1 12l6 6m10-12 6 6-6 6M14 3l-4 18',
    'M6 19a5 5 0 0 1 0-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1-1 9Z',
    'M3 3v18h18M7 16l5-6 4 3 5-8M16 5h5v5',
    'M3 3h18v18H3Z M9 3v18M15 3v18M5.5 7h1m5 0h1m5 0h1M5.5 11h1m5 0h1'
  ];
  function domainIcon(index) {
    return '<svg class="domain-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + (domainPaths[index] || domainPaths[3]) + '"/></svg>';
  }
  $("#skills").innerHTML = D.competences.map(function (c, index) {
    var cartes = c.presentation === "cartes";
    var label = "skillCategory" + index;
    var railId = "skillRail" + index;
    return '<section class="cat rv" aria-labelledby="' + label + '"><div class="cat-h"><h3 id="' + label + '">' +
      domainIcon(index) + esc(c.categorie) + '</h3>' + (cartes ? "" :
      '<div class="arrows" hidden><button class="icon-btn" type="button" data-d="-1" aria-controls="' + railId +
      '" aria-label="Technologies précédentes">' + ui("chevron-left") + '</button><button class="icon-btn" type="button" data-d="1" aria-controls="' +
      railId + '" aria-label="Technologies suivantes">' + ui("chevron-right") + '</button></div>') + '</div>' +
      '<div class="' + (cartes ? "skill-cards" : "rail") + '" id="' + railId + '"' +
      (cartes ? "" : ' role="region" aria-labelledby="' + label + '"') + '>' + c.outils.map(outil).join("") + '</div>' +
      chips(c.notions) + '</section>';
  }).join("");

  const skillsArea = $("#skills");
  const allTools = document.createElement("button");
  allTools.type = "button";
  allTools.className = "skills-view";
  allTools.setAttribute("aria-controls", "skills");
  allTools.setAttribute("aria-expanded", "false");
  allTools.textContent = "Tout afficher";
  $(".skills-heading").append(allTools);

  var rails = $$("#skills .rail").map(function (rail) {
    var category = rail.closest(".cat");
    var arrows = $(".arrows", category);
    var state = { rail: rail, max: 0, pointer: null, direction: 1, resumeAt: 0, autoPosition: rail.scrollLeft };

    function deferAutoScroll() {
      state.resumeAt = performance.now() + 4000;
    }
    rail.addEventListener("pointerenter", deferAutoScroll);
    rail.addEventListener("focus", deferAutoScroll);
    rail.addEventListener("blur", deferAutoScroll);
    rail.addEventListener("scroll", function () {
      if (rail.scrollLeft !== state.autoPosition) deferAutoScroll();
    }, { passive: true });
    rail.addEventListener("wheel", function (event) {
      if (event.deltaX || event.shiftKey) deferAutoScroll();
    }, { passive: true });
    rail.addEventListener("keydown", function (event) {
      if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) deferAutoScroll();
    });

    function sync() {
      state.max = skillsArea.classList.contains("expanded") ? 0 : Math.max(0, rail.scrollWidth - rail.clientWidth);
      arrows.hidden = state.max < 4;
      rail.tabIndex = arrows.hidden ? -1 : 0;
    }
    $$("button", arrows).forEach(function (button) {
      button.addEventListener("click", function () {
        deferAutoScroll();
        rail.scrollBy({ left: Number(button.dataset.d) * rail.clientWidth * .76,
          behavior: motionPreference.matches ? "auto" : "smooth" });
      });
    });
    rail.addEventListener("pointerdown", function (event) {
      if (!state.max || event.button !== 0) return;
      deferAutoScroll();
      state.pointer = event.pointerId;
      if (event.pointerType !== "mouse") return;
      state.startX = event.clientX;
      state.startScroll = rail.scrollLeft;
      rail.setPointerCapture(event.pointerId);
      rail.classList.add("drag");
    });
    rail.addEventListener("pointermove", function (event) {
      if (event.pointerId === state.pointer && rail.classList.contains("drag")) {
        rail.scrollLeft = state.startScroll - (event.clientX - state.startX);
      }
    });
    function stopDragging(event) {
      if (state.pointer !== event.pointerId) return;
      state.pointer = null;
      deferAutoScroll();
      rail.classList.remove("drag");
    }
    addEventListener("pointerup", stopDragging);
    addEventListener("pointercancel", stopDragging);
    rail.addEventListener("lostpointercapture", stopDragging);
    state.sync = sync;
    addEventListener("resize", sync);
    sync();
    return state;
  });

  allTools.addEventListener("click", function () {
    const expanded = skillsArea.classList.toggle("expanded");
    allTools.setAttribute("aria-expanded", String(expanded));
    allTools.textContent = expanded ? "Vue défilante" : "Tout afficher";
    rails.forEach(function (state) {
      state.sync();
      state.rail.scrollLeft = state.autoPosition = 0;
      state.direction = 1;
      state.resumeAt = performance.now() + 4000;
    });
  });

  var skillInterval;
  var skillVisibility = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
      skillInterval = setInterval(function () {
        if (motionPreference.matches || document.hidden) return;
        var now = performance.now();
        rails.forEach(function (state) {
          if (state.max < 4 || state.pointer !== null) return;
          var rail = state.rail;
          var rect = rail.getBoundingClientRect();
          if (rect.bottom <= 72 || rect.top >= innerHeight) { state.visible = false; return; }
          if (!state.visible) {
            state.visible = true;
            state.resumeAt = Math.max(state.resumeAt, now + 2500);
          }
          if (now < state.resumeAt) return;
          if (rail.scrollLeft >= state.max - 1) state.direction = -1;
          else if (rail.scrollLeft <= 0) state.direction = 1;
          rail.scrollLeft += state.direction;
          state.autoPosition = rail.scrollLeft;
        });
      }, 52);
    } else {
      clearInterval(skillInterval);
      rails.forEach(function (state) { state.visible = false; });
    }
  });
  skillVisibility.observe($("#skills"));

  /* Frise */
  $("#tl").innerHTML = D.formations.map(function (f) {
    return '<div class="tl-i"><article class="card rv"><div class="tl-h">' + logo(f.logo, f.etablissement) + '<div><h3>' + esc(f.etablissement) + '</h3><small>' + esc(f.lieu) + '</small></div></div>' +
      '<p class="tl-d">' + esc(f.diplome) + '</p><p class="tag">' + esc(f.periode) + ' · ' + esc(f.duree) + '</p>' +
      (f.details.length ? '<ul>' + f.details.map(function (d) { return '<li>' + esc(d) + '</li>'; }).join("") + '</ul>' : "") + '</article></div>';
  }).join("");
  var tl = $("#tl");
  function prog() { var r = tl.getBoundingClientRect(), p = (innerHeight * .6 - r.top) / r.height; tl.style.setProperty("--p", Math.max(0, Math.min(1, p))); }
  if (reduce) tl.style.setProperty("--p", 1); else { addEventListener("scroll", function () { requestAnimationFrame(prog); }, { passive: true }); prog(); }

  /* Une seule vignette par certification ; toutes les images dans la visionneuse. */
  function imagesCert(c) { return [{ image: c.image, alt: c.alt }].concat(c.imagesSupplementaires || []); }
  $("#certs").innerHTML = D.certifications.map(function (c, i) {
    var images = imagesCert(c);
    var dates = '<ul class="meta cert-dates"><li>' + esc(c.date) + '</li>' +
      (c.validite ? '<li>' + esc(c.validite) + '</li>' : '') + '</ul>';
    return '<article class="card cert rv">' +
      '<div class="cert-images"><button type="button" data-i="' + i + '" aria-haspopup="dialog" aria-controls="lb" aria-label="Agrandir : ' + esc(c.alt || c.titre) + (images.length > 1 ? ' — ' + images.length + ' images disponibles' : '') + '"><img src="' + esc(c.image) + '" alt="' + esc(c.alt || c.titre) + '" loading="lazy">' +
      '</button></div><div class="cert-t"><div class="cert-heading"><h3>' + esc(c.titre) + '</h3>' +
      (images.length > 1 ? '<span class="cert-count" aria-hidden="true">' + ui("images") + '<span>' + images.length + '</span></span>' : '') +
      '</div><p class="cert-issuer">' + esc(c.organisme) +
      '</p>' + dates + '<p>' + esc(c.texte) + '</p>' +
      (c.identifiant ? '<small class="cert-id">ID : ' + esc(c.identifiant) + '</small>' : '') +
      (c.lien ? '<div class="cert-link">' + link(c.lien) + '</div>' : '') + '</div></article>';
  }).join("");
  var lb = $("#lb"), lbi = $("#lbi"), galleryIndex = 0, imageIndex = 0, lbOpener;
  function showGalleryImage(n) {
    var c = D.certifications[galleryIndex], images = imagesCert(c);
    imageIndex = (n + images.length) % images.length;
    var image = images[imageIndex];
    lbi.src = image.image; lbi.alt = image.alt || c.titre;
    $("#lbtitle").textContent = c.titre;
    $("#lbcount").textContent = (imageIndex + 1) + " / " + images.length;
    $("#lbcaption").textContent = lbi.alt;
    $("#lbprev").hidden = $("#lbnext").hidden = images.length < 2;
  }
  function openGallery(index, opener) {
    galleryIndex = index; lbOpener = opener; showGalleryImage(0);
    lb.showModal(); document.body.classList.add("viewer-open"); $("#lbx").focus();
  }
  $$(".cert button").forEach(function (b) { b.onclick = function () { openGallery(Number(b.dataset.i), b); }; });
  $("#lbx").onclick = function () { lb.close(); };
  $("#lbprev").onclick = function () { showGalleryImage(imageIndex - 1); };
  $("#lbnext").onclick = function () { showGalleryImage(imageIndex + 1); };
  lb.addEventListener("keydown", function (e) {
    if (e.key === "Tab") {
      var buttons = $$("button", lb).filter(function (b) { return !b.hidden && !b.disabled; });
      var current = buttons.indexOf(document.activeElement);
      if (current < 0) current = e.shiftKey ? 0 : -1;
      e.preventDefault(); buttons[(current + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
      return;
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); showGalleryImage(imageIndex + (e.key === "ArrowRight" ? 1 : -1)); }
  });
  lb.addEventListener("click", function (e) {
    if (e.target !== lb) return;
    var r = lb.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) lb.close();
  });
  lb.addEventListener("close", function () { document.body.classList.remove("viewer-open"); if (lbOpener) lbOpener.focus({ preventScroll: true }); });
  var touchX, touchY;
  lbi.addEventListener("touchstart", function (e) { if (e.touches.length === 1) { touchX = e.touches[0].clientX; touchY = e.touches[0].clientY; } else touchX = null; }, { passive: true });
  lbi.addEventListener("touchend", function (e) {
    if (touchX == null || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - touchX, dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) showGalleryImage(imageIndex + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  /* Centres d’intérêt */
  $("#likes").innerHTML = D.interets.map(function (i) {
    var contenu = ic(i.icone) + '<span>' + esc(i.nom) + '</span>' + (i.utilisateur ? '<small>' + esc(i.utilisateur) + '</small>' : '');
    return '<li class="card rv' + (i.url ? ' linked-interest' : '') + '">' + (i.url ? '<a href="' + esc(i.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(i.nom + ' — ' + i.utilisateur + ' sur Chess.com (nouvel onglet)') + '">' + contenu + '</a>' : contenu) + '</li>';
  }).join("");

  /* Contact */
  var C = D.contact;
  $("#contactInvitation").textContent = C.invitation;
  $("#footerName").textContent = I.prenom + " " + I.nomFamille;
  $("#footerRole").textContent = I.titre;
  $("#footerLinks").innerHTML = C.liens.slice().reverse().map(function (l) {
    return '<a class="icon-btn" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' +
      esc(l.nom) + '">' + ui(l.icone) + '</a>';
  }).join("") + '<a class="icon-btn" href="mailto:' + esc(C.email) + '" aria-label="Envoyer un e-mail">' +
    ui("mail") + '</a>';
  $("#mailLink").textContent = C.email; $("#mailLink").href = "mailto:" + C.email;
  $("#phoneLink").textContent = C.telephone; $("#phoneLink").href = "tel:" + C.telephone.replace(/[^+\d]/g, "");
  $("#postalAddress").textContent = C.adresse;
  $("#social").innerHTML = C.liens.map(function (l) { return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(l.nom) + '" title="' + esc(l.nom) + '">' + '<img src="' + esc(l.logo) + '" alt="" width="24" height="24" aria-hidden="true">' + '</a></li>'; }).join("");
  $("#copy").onclick = function () {
    var s = $("span", this), label = "Copier l’adresse";
    function say(text) { s.textContent = text; setTimeout(function () { s.textContent = label; }, 2200); }
    if (!navigator.clipboard) return say("Copie indisponible");
    navigator.clipboard.writeText(C.email).then(function () { say("Adresse copiée"); }, function () { say("Copie impossible"); });
  };
  var form = $("#form"), st = $("#status");
  var submitButton = $('button[type="submit"]', form), sending = false;
  form.addEventListener("input", function (e) {
    e.target.removeAttribute("aria-invalid");
    if (e.target.setCustomValidity) e.target.setCustomValidity("");
    if (!sending) st.textContent = "";
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (sending) return;
    $$("[required]", form).forEach(function (field) {
      field.value = field.value.trim();
      field.setCustomValidity(field.value ? "" : "Merci de renseigner ce champ.");
      field.setAttribute("aria-invalid", String(!field.checkValidity()));
    });
    if (!form.checkValidity()) {
      st.className = "status err"; st.textContent = "Merci de remplir les quatre champs avec une adresse email valide.";
      form.reportValidity(); return;
    }
    var d = new FormData(form); if (d.get("botcheck")) return;
    if (!C.web3formsKey) {
      st.className = "status";
      st.textContent = "Envoi direct non configuré : votre messagerie va s’ouvrir. Le message n’est pas encore envoyé ; validez son envoi dans votre messagerie.";
      location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent(d.get("subject")) + "&body=" + encodeURIComponent(d.get("message") + "\n\n" + d.get("name") + " (" + d.get("email") + ")");
      return;
    }
    d.set("access_key", C.web3formsKey);
    d.set("subject", d.get("subject")); // Le sujet saisi devient l’objet de l’email Web3Forms.
    d.set("replyto", d.get("email")); d.set("from_name", d.get("name"));
    sending = true; submitButton.disabled = true; form.setAttribute("aria-busy", "true");
    st.className = "status"; st.textContent = "Envoi en cours…";
    var controller = new AbortController(), timer = setTimeout(function () { controller.abort(); }, 20000);
    fetch("https://api.web3forms.com/submit", { method: "POST", body: d, signal: controller.signal }).then(function (r) {
      if (!r.ok) throw new Error("Envoi refusé"); return r.json();
    }).then(function (j) {
      if (!j.success) throw new Error("Envoi refusé");
      st.className = "status ok"; st.textContent = "Message envoyé. Merci !"; form.reset();
      $$("[aria-invalid]", form).forEach(function (field) { field.removeAttribute("aria-invalid"); });
    }).catch(function () {
      st.className = "status err"; st.textContent = "L’envoi n’a pas pu être confirmé. Vos champs sont conservés. Réessayez ou écrivez-moi directement à " + C.email + ".";
    }).finally(function () {
      clearTimeout(timer); sending = false; submitButton.disabled = false; form.removeAttribute("aria-busy");
    });
  });
  $("#year").textContent = new Date().getFullYear();

  /* Icônes d'interface du HTML statique */
  $$("[data-ui]").forEach(function (el) { el.innerHTML = ICONS[el.dataset.ui]; });

  /* Thème, menu, navigation active, apparitions */
  var root = document.documentElement, tb = $("#theme");
  function setIcon() { tb.firstChild.innerHTML = ICONS[root.dataset.theme === "dark" ? "sun" : "moon"]; document.querySelector('meta[name=theme-color]').content = getComputedStyle(root).getPropertyValue("--bg").trim(); }
  tb.onclick = function () { root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark"; try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {} setIcon(); }; setIcon();
  var menu = $("#menu"), bg = $("#burger");
  bg.onclick = function () { var o = menu.classList.toggle("open"); bg.setAttribute("aria-expanded", o); };
  $$("a", menu).forEach(function (a) { a.onclick = function () { menu.classList.remove("open"); bg.setAttribute("aria-expanded", false); }; });
  addEventListener("scroll", function () { $("#nav").classList.toggle("on", scrollY > 24); }, { passive: true });
  $$(".proj .pj, .certs .cert, .likes li, .tl-i .card, .contact > *").forEach(function (el, i) { el.style.setProperty("--rd", (i % 3) * 110 + "ms"); });
  $$(".cat").forEach(function (cat) { $$(".tile", cat).forEach(function (t, k) { t.style.setProperty("--k", Math.min(k, 9)); }); });
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) {
    if (!e.isIntersecting) return; var el = e.target; el.classList.add("in"); if (el.closest(".tl-i")) el.closest(".tl-i").classList.add("in"); io.unobserve(el);
    setTimeout(function () { el.classList.remove("rv", "in"); }, 2000); /* rend ensuite aux cartes leurs transitions de survol */
  }); }, { threshold: .15, rootMargin: "0px 0px -6% 0px" });
  document.addEventListener("touchstart", function () {}, { passive: true }); /* active l'état :active sur iOS */
  $$(".rv").forEach(function (el) { if (reduce) el.classList.add("in"); else io.observe(el); });
  var secs = $$("main section[id]"), links = $$("a", menu);
  var so = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) links.forEach(function (a) { a.classList.toggle("act", a.getAttribute("href") === "#" + e.target.id); }); }); }, { rootMargin: "-45% 0px -50% 0px" });
  secs.forEach(function (s) { so.observe(s); });
})();
