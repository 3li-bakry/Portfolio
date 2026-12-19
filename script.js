const cards = document.querySelector('.cards1');
const b_left = document.querySelector('#btn_left');
const b_right = document.querySelector('#btn_right');

let position = 0;
const step = 120;

// أقصى مسافة ينفع نسحبها حسب عدد الكروت الفعلي
function maxScroll() {
    return Math.max(0, cards.scrollWidth - cards.parentElement.clientWidth);
}

b_left.addEventListener("click", () => {
    position = Math.min(position + step, 0);
    cards.style.transform = `translateX(${position}px)`;
});

b_right.addEventListener("click", () => {
    position = Math.max(position - step, -maxScroll());
    cards.style.transform = `translateX(${position}px)`;
});

function getList(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (e) {
        return [];
    }
}

// ---------- Projects ----------
const projectsList = document.getElementById("projects");

getList("portfolio_projects").forEach((p) => {
    const card = document.createElement("div");
    card.className = "card project-card";

    const img = document.createElement("img");
    img.src = p.image || "";
    img.alt = "picture";
    img.className = "card-img";
    card.appendChild(img);

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h6");
    title.className = "card-title text-center";
    title.textContent = p.title;
    body.appendChild(title);

    const desc = document.createElement("p");
    desc.className = "card-text p-card";
    desc.textContent = p.description;
    body.appendChild(desc);

    if (p.technologies && p.technologies.length) {
        const techs = document.createElement("div");
        techs.className = "mb-2";
        p.technologies.forEach((t) => {
            const badge = document.createElement("span");
            badge.className = "badge bg-secondary me-1";
            badge.textContent = t;
            techs.appendChild(badge);
        });
        body.appendChild(techs);
    }

    const btn = document.createElement("button");
    btn.className = "btn btn-primary view";
    const link = document.createElement("a");
    link.href = p.link || "#";
    link.target = "_blank";
    link.className = "view";
    link.textContent = "View";
    btn.appendChild(link);
    body.appendChild(btn);

    card.appendChild(body);
    projectsList.appendChild(card);
});

// ---------- Certificates ----------
const certificatesList = document.getElementById("certificateList");

getList("portfolio_certificates").forEach((c) => {
    const card = document.createElement("div");
    card.className = "card-cf";

    const img = document.createElement("img");
    img.src = c.image || "";
    img.alt = "Certificate logo";
    img.className = "me-3 ms-2 rounded-circle logo";
    card.appendChild(img);

    const info = document.createElement("div");

    const h5 = document.createElement("h5");
    h5.className = "text-black";
    h5.textContent = c.title;
    info.appendChild(h5);

    const p = document.createElement("p");
    p.className = "text-black";
    p.textContent = c.issuer;
    info.appendChild(p);

    const badge = document.createElement("div");
    badge.className = "badge bg-primary";
    badge.textContent = c.year;
    info.appendChild(badge);

    card.appendChild(info);
    certificatesList.appendChild(card);
});
