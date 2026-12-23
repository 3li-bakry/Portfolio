const pForm = document.getElementById("pForm");
const cfForm = document.getElementById("cfForm");
const messageBox = document.getElementById("message");
const draftProjectsList = document.getElementById("draftProjectsList");
const draftCertificatesList = document.getElementById("draftCertificatesList");
const noDraftProjects = document.getElementById("noDraftProjects");
const noDraftCertificates = document.getElementById("noDraftCertificates");

const PROJECTS_KEY = "portfolio_projects";
const CERTIFICATES_KEY = "portfolio_certificates";

let hideTimer;

function getList(key) {
    try {
        const parsed = JSON.parse(localStorage.getItem(key));
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function saveList(key, list) {
    localStorage.setItem(key, JSON.stringify(list));
}

function showMessage(text, variant = "success") {
    clearTimeout(hideTimer);
    messageBox.textContent = text;
    messageBox.className = `alert alert-${variant}`;
    hideTimer = setTimeout(() => {
        messageBox.className = "alert d-none";
    }, 3500);
}

function isValidExternalUrl(raw) {
    if (!raw) return true;
    try {
        const url = new URL(raw);
        return url.protocol === "https:" || url.protocol === "http:";
    } catch {
        return false;
    }
}

function isValidImageRef(raw) {
    if (!raw) return true;
    if (/^images\/[a-zA-Z0-9._/-]+$/.test(raw) && !raw.includes("..")) {
        return true;
    }
    return isValidExternalUrl(raw);
}

function renderDrafts() {
    const projects = getList(PROJECTS_KEY);
    draftProjectsList.replaceChildren();
    noDraftProjects.classList.toggle("d-none", projects.length > 0);

    projects.forEach((p, idx) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex flex-wrap align-items-center justify-content-between gap-2 px-0";

        const info = document.createElement("div");
        const title = document.createElement("div");
        title.className = "fw-semibold";
        title.textContent = p.title || "Untitled Project";
        info.appendChild(title);

        if (p.description) {
            const desc = document.createElement("div");
            desc.className = "text-secondary small";
            desc.textContent = p.description;
            info.appendChild(desc);
        }

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn btn-outline-danger btn-sm";
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", () => {
            const updated = getList(PROJECTS_KEY);
            updated.splice(idx, 1);
            saveList(PROJECTS_KEY, updated);
            renderDrafts();
            showMessage("Draft project removed.");
        });

        li.append(info, delBtn);
        draftProjectsList.appendChild(li);
    });

    const certificates = getList(CERTIFICATES_KEY);
    draftCertificatesList.replaceChildren();
    noDraftCertificates.classList.toggle("d-none", certificates.length > 0);

    certificates.forEach((c, idx) => {
        const li = document.createElement("li");
        li.className = "list-group-item d-flex flex-wrap align-items-center justify-content-between gap-2 px-0";

        const info = document.createElement("div");
        const title = document.createElement("div");
        title.className = "fw-semibold";
        title.textContent = c.title || "Certificate";
        info.appendChild(title);

        const meta = document.createElement("div");
        meta.className = "text-secondary small";
        meta.textContent = [c.issuer, c.year].filter(Boolean).join(" • ");
        info.appendChild(meta);

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "btn btn-outline-danger btn-sm";
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", () => {
            const updated = getList(CERTIFICATES_KEY);
            updated.splice(idx, 1);
            saveList(CERTIFICATES_KEY, updated);
            renderDrafts();
            showMessage("Draft certificate removed.");
        });

        li.append(info, delBtn);
        draftCertificatesList.appendChild(li);
    });
}

// ---------- Projects ----------
pForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.getElementById("projectTitle").value.trim();
    const link = document.getElementById("projectLink").value.trim();
    const image = document.getElementById("projectImage").value.trim();
    const technologies = document.getElementById("projectTechnologies").value
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);
    const description = document.getElementById("projectDescription").value.trim();

    if (!title || !description) {
        showMessage("Project title and description are required.", "danger");
        return;
    }
    if (!isValidExternalUrl(link)) {
        showMessage("Project link must start with http:// or https://.", "danger");
        return;
    }
    if (!isValidImageRef(image)) {
        showMessage("Image path must be under images/ or start with http:// or https://.", "danger");
        return;
    }

    const projects = getList(PROJECTS_KEY);
    projects.push({ title, link, image, technologies, description });
    saveList(PROJECTS_KEY, projects);

    pForm.reset();
    renderDrafts();
    showMessage("Project saved as local draft!");
});

// ---------- Certificates ----------
cfForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = document.getElementById("certificateTitle").value.trim();
    const issuer = document.getElementById("certificateIssuer").value.trim();
    const year = document.getElementById("certificateYear").value;
    const image = document.getElementById("certificateImage").value.trim();

    if (!title) {
        showMessage("Certificate title is required.", "danger");
        return;
    }
    if (!isValidImageRef(image)) {
        showMessage("Image path must be under images/ or start with http:// or https://.", "danger");
        return;
    }

    const certificates = getList(CERTIFICATES_KEY);
    certificates.push({ title, issuer, year, image });
    saveList(CERTIFICATES_KEY, certificates);

    cfForm.reset();
    renderDrafts();
    showMessage("Certificate saved as local draft!");
});

// ---------- Clear drafts ----------
document.getElementById("clearProjects").addEventListener("click", () => {
    if (confirm("Delete all local draft projects?")) {
        localStorage.removeItem(PROJECTS_KEY);
        renderDrafts();
        showMessage("Draft projects cleared.");
    }
});

document.getElementById("clearCertificates").addEventListener("click", () => {
    if (confirm("Delete all local draft certificates?")) {
        localStorage.removeItem(CERTIFICATES_KEY);
        renderDrafts();
        showMessage("Draft certificates cleared.");
    }
});

// ---------- Export combined data.json ----------
document.getElementById("exportJson").addEventListener("click", async () => {
    let base = { projects: [], certificates: [] };
    try {
        const res = await fetch("data.json", { cache: "no-store" });
        if (res.ok) {
            const loaded = await res.json();
            base = {
                projects: Array.isArray(loaded.projects) ? loaded.projects : [],
                certificates: Array.isArray(loaded.certificates) ? loaded.certificates : []
            };
        }
    } catch {
        // If opened via file://, export local drafts only.
    }

    const combined = {
        projects: [...base.projects, ...getList(PROJECTS_KEY)],
        certificates: [...base.certificates, ...getList(CERTIFICATES_KEY)]
    };

    const blob = new Blob([JSON.stringify(combined, null, 2) + "\n"], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    showMessage("Exported data.json! Replace data.json in your repo to publish.");
});

renderDrafts();
