(function () {
  const href = (text, url) => {
    const link = document.createElement("a");
    link.className = "link";
    link.textContent = text;
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  };

  function videoPlayer(project) {
    const block = document.createElement("div");
    block.className = "project-video-proof";
    const videoId = encodeURIComponent(project.video);
    const frame = document.createElement("iframe");

    frame.title = "Démonstration de " + project.titre;
    frame.loading = "lazy";
    frame.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.src = "https://www.youtube-nocookie.com/embed/" + videoId;
    block.append(frame);
    return block;
  }

  function renderDescription(root, project) {
    const content = root.querySelector("#projectDescription");
    content.replaceChildren();
    const headingTag = root.id === "projectModalContent" ? "h4" : "h3";

    function addSection(title, text) {
      if (!text || (Array.isArray(text) && !text.length)) return;
      const section = document.createElement("div");
      section.className = "project-detail-block";
      const heading = document.createElement(headingTag);
      heading.textContent = title;
      section.append(heading);
      if (Array.isArray(text)) {
        const list = document.createElement("ul");
        text.forEach((value) => {
          const item = document.createElement("li");
          item.textContent = value;
          list.append(item);
        });
        section.append(list);
      } else {
        const paragraph = document.createElement("p");
        paragraph.textContent = text;
        section.append(paragraph);
      }
      content.append(section);
    }

    const fiche = project.fiche;
    if (!fiche) {
      const paragraph = document.createElement("p");
      paragraph.textContent = project.resume;
      content.append(paragraph);
      return;
    }
    addSection("Contexte et objectifs", fiche.contexte);
    addSection("Ma contribution", fiche.contribution);
    addSection(fiche.titreApprentissages || "Compétences développées", fiche.apprentissages);
    addSection(fiche.titreBilan || "Résultats et livrables", fiche.bilan);
  }

  function render(root, project) {
    const byId = (id) => root.querySelector("#" + id);
    byId("projectTitle").textContent = project.titre;
    byId("projectMeta").textContent = [project.type, project.date].filter(Boolean).join(" · ");
    byId("projectSummary").textContent = project.apercu || project.resume;
    renderDescription(root, project);
    byId("projectDetails").hidden = false;

    const tags = byId("projectTags");
    tags.replaceChildren();
    project.tags.forEach((text) => {
      const item = document.createElement("li");
      item.className = "chip";
      item.textContent = text;
      tags.append(item);
    });
    tags.hidden = !tags.children.length;
    const stackSection = root.querySelector(".project-info-stack");
    if (stackSection) stackSection.hidden = tags.hidden;

    const media = byId("projectMedia");
    media.replaceChildren();
    byId("projectLinks").replaceChildren();
    const images = [
      ...(project.image ? [{ image: project.image, alt: project.alt }] : []),
      ...(project.imagesSupplementaires || [])
    ];
    images.forEach((capture) => {
      const figure = document.createElement("figure");
      figure.className = "project-capture";
      const preview = href("", capture.image);
      preview.className = "project-capture-image";
      preview.setAttribute("aria-label", "Agrandir : " + (capture.alt || project.titre) + " (nouvel onglet)");
      const image = document.createElement("img");
      image.src = capture.image;
      image.alt = capture.alt || project.titre;
      image.loading = "lazy";
      preview.append(image);
      const caption = document.createElement("figcaption");
      const label = document.createElement("span");
      label.textContent = image.alt;
      caption.append(label, href("Agrandir", capture.image));
      figure.append(preview, caption);
      media.append(figure);
    });

    if (project.video) media.append(videoPlayer(project));

    project.liens.forEach((item) => {
      const link = href(item.texte, item.url);
      if (item.preuve) {
        media.append(link);
        return;
      }
      const row = document.createElement("li");
      row.append(link);
      byId("projectLinks").append(row);
    });
    byId("projectEvidence").hidden = !media.children.length;
    // Le titre du panneau reflète les supports réellement disponibles.
    if (root.id === "projectModalContent") {
      byId("evidenceTitle").textContent = images.length && project.video
        ? "Captures et démonstration" : images.length
          ? "Captures du projet" : project.video ? "Démonstration" : "Documents du projet";
    }
  }

  window.ProjectView = { render, videoPlayer };
  const page = document.getElementById("projectPage");
  if (!page) return;
  const slug = new URLSearchParams(location.search).get("id");
  const project = window.PORTFOLIO.projets.find((item) => item.id === slug);
  if (!project) return;
  document.title = project.titre + " — Mouhammad Hassani Hamadi";
  render(page, project);
})();
