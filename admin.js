const p_form = document.getElementById("p_form");
const cf_form = document.getElementById("cf-form");
const messageBox = document.getElementById("message");

// قراءة قائمة من localStorage بأمان
function getList(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (e) {
        return [];
    }
}

function showMessage(text) {
    messageBox.textContent = text;
    messageBox.style.display = "block";
    setTimeout(() => { messageBox.style.display = "none"; }, 3000);
}

// ---------- Projects ----------
p_form.addEventListener("submit", (event) => {
    event.preventDefault();

    // نقرأ المشاريع القديمة الأول عشان ما نمسحهاش
    const projects = getList("portfolio_projects");

    const project = {
        title: document.getElementById("projectTitle").value.trim(),
        link: document.getElementById("projectLink").value.trim(),
        image: document.getElementById("projectImage").value.trim(),
        technologies: document.getElementById("projectTechnologies").value
            .split(",").map(t => t.trim()).filter(Boolean),
        description: document.getElementById("projectDescription").value.trim()
    };

    projects.push(project);
    localStorage.setItem("portfolio_projects", JSON.stringify(projects));

    p_form.reset();
    showMessage("Project added successfully!");
});

// ---------- Certificates ----------
cf_form.addEventListener("submit", (event) => {
    event.preventDefault();

    const certificates = getList("portfolio_certificates");

    const certificate = {
        title: document.getElementById("certificateTitle").value.trim(),
        issuer: document.getElementById("certificateIssuer").value.trim(),
        year: document.getElementById("certificateYear").value,
        image: document.getElementById("certificateImage").value.trim()
    };

    certificates.push(certificate);
    localStorage.setItem("portfolio_certificates", JSON.stringify(certificates));

    cf_form.reset();
    showMessage("Certificate added successfully!");
});

// ---------- Clear data ----------
document.getElementById("clearProjects").addEventListener("click", () => {
    if (confirm("Delete all projects added from the admin?")) {
        localStorage.removeItem("portfolio_projects");
        showMessage("Projects cleared.");
    }
});

document.getElementById("clearCertificates").addEventListener("click", () => {
    if (confirm("Delete all certificates added from the admin?")) {
        localStorage.removeItem("portfolio_certificates");
        showMessage("Certificates cleared.");
    }
});
