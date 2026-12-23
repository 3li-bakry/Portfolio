const projectList = document.getElementById("projectList");
const certificateList = document.getElementById("certificateList");
const btnLeft = document.getElementById("btnLeft");
const btnRight = document.getElementById("btnRight");

function getList(key) {
    try {
        const parsed = JSON.parse(localStorage.getItem(key));
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function safeExternalUrl(raw) {
    if (!raw || typeof raw !== "string") return "";
    try {
        const url = new URL(raw.trim());
        return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch {
        return "";
    }
}

function safeImageSrc(raw) {
    if (!raw || typeof raw !== "string") return "";
    const trimmed = raw.trim();
    if (/^images\/[a-zA-Z0-9._/-]+$/.test(trimmed) && !trimmed.includes("..")) {
        return trimmed;
    }
    return safeExternalUrl(trimmed);
}

// ---------- Carousel controls ----------
function getScrollStep() {
    const firstCard = projectList.querySelector(".project-card");
    if (!firstCard) return 320;
    return firstCard.getBoundingClientRect().width + 20;
}

function updateCarouselButtons() {
    const maxScrollLeft = Math.max(0, projectList.scrollWidth - projectList.clientWidth);
    btnLeft.disabled = projectList.scrollLeft <= 2;
    btnRight.disabled = projectList.scrollLeft >= maxScrollLeft - 2;
}

btnLeft.addEventListener("click", () => {
    projectList.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
});

btnRight.addEventListener("click", () => {
    projectList.scrollBy({ left: getScrollStep(), behavior: "smooth" });
});

projectList.addEventListener("scroll", updateCarouselButtons, { passive: true });
window.addEventListener("resize", updateCarouselButtons);

// ---------- Renderers ----------
function buildProjectCard(p) {
    const card = document.createElement("article");
    card.className = "card project-card";

    const imgSrc = safeImageSrc(p.image);
    if (imgSrc) {
        const img = document.createElement("img");
        img.src = imgSrc;
        img.alt = `${p.title || "Project"} screenshot`;
        img.className = "project-img";
        img.loading = "lazy";
        img.addEventListener("error", () => {
            img.remove();
        });
        card.appendChild(img);
    }

    const body = document.createElement("div");
    body.className = "card-body d-flex flex-column";

    const title = document.createElement("h4");
    title.className = "card-title h5 text-center";
    title.textContent = p.title || "Untitled Project";
    body.appendChild(title);

    const desc = document.createElement("p");
    desc.className = "card-text text-secondary small";
    desc.textContent = p.description || "";
    body.appendChild(desc);

    if (Array.isArray(p.technologies) && p.technologies.length > 0) {
        const techs = document.createElement("div");
        techs.className = "mb-3 d-flex flex-wrap gap-1";
        p.technologies.forEach((t) => {
            const badge = document.createElement("span");
            badge.className = "badge text-bg-secondary";
            badge.textContent = t;
            techs.appendChild(badge);
        });
        body.appendChild(techs);
    }

    const validLink = safeExternalUrl(p.link);
    if (validLink) {
        const link = document.createElement("a");
        link.href = validLink;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = "btn btn-accent btn-sm w-100 mt-auto";
        link.textContent = "View Project";
        body.appendChild(link);
    } else {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "btn btn-outline-secondary btn-sm w-100 mt-auto";
        btn.disabled = true;
        btn.textContent = "Link Coming Soon";
        body.appendChild(btn);
    }

    card.appendChild(body);
    return card;
}

function buildCertificateCard(c) {
    const card = document.createElement("article");
    card.className = "cert-card";

    const imgSrc = safeImageSrc(c.image);
    if (imgSrc) {
        const img = document.createElement("img");
        img.src = imgSrc;
        img.alt = `${c.issuer || c.title || "Certificate"} logo`;
        const isContain = /oracle/i.test(imgSrc) || c.logoFit === "contain";
        img.className = `cert-logo ${isContain ? "cert-logo-contain" : "cert-logo-cover"}`;
        img.loading = "lazy";
        img.addEventListener("error", () => {
            img.remove();
        });
        card.appendChild(img);
    }

    const info = document.createElement("div");

    const title = document.createElement("h4");
    title.className = "h6 fw-bold mb-1";
    title.textContent = c.title || "Certificate";
    info.appendChild(title);

    if (c.issuer) {
        const issuer = document.createElement("p");
        issuer.className = "text-secondary small mb-2";
        issuer.textContent = c.issuer;
        info.appendChild(issuer);
    }

    if (c.year) {
        const badge = document.createElement("span");
        badge.className = "badge badge-accent";
        badge.textContent = c.year;
        info.appendChild(badge);
    }

    card.appendChild(info);
    return card;
}

function appendLocalDrafts() {
    getList("portfolio_projects").forEach((p) => {
        projectList.appendChild(buildProjectCard(p));
    });
    getList("portfolio_certificates").forEach((c) => {
        certificateList.appendChild(buildCertificateCard(c));
    });
}

async function initPortfolio() {
    try {
        const response = await fetch("data.json", { cache: "no-store" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        if (Array.isArray(data.projects)) {
            projectList.replaceChildren(...data.projects.map(buildProjectCard));
        }
        if (Array.isArray(data.certificates)) {
            certificateList.replaceChildren(...data.certificates.map(buildCertificateCard));
        }
    } catch {
        // Fallback: keep static HTML cards (e.g. when opened directly via file://)
    }

    appendLocalDrafts();
    updateCarouselButtons();
}

initPortfolio();
