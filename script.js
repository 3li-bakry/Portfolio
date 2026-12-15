const cards = document.querySelector('.cards1')
const b_left = document.querySelector('#btn_left')
const b_right = document.querySelector('#btn_right')

let position = 0;
const step = 120;


b_left.addEventListener("click" , () => {
    if (position == 0){
        return
    }
    position += step;
    cards.style.transform = `translateX(${position}px)`
    console.log(position)

    
});

// Touch Swipe Support

let touchStartX = 0;
let touchEndX = 0;

cards.addEventListener("touchstart", (e) => {
touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

cards.addEventListener("touchend", (e) => {
touchEndX = e.changedTouches[0].screenX;

let difference = touchStartX - touchEndX;

if (Math.abs(difference) < 40) {
    return;
}

if (difference > 0) {
    // Swipe Left
    if (position > -600) {
        position -= step;
    }
} else {
    // Swipe Right
    if (position < 0) {
        position += step;
    }
}

cards.style.transform = `translateX(${position}px)`;

}, { passive: true });

b_right.addEventListener("click" , () => {
    if(position == -600){
        return
    }
        position -= step;
        cards.style.transform = `translateX(${position}px)`
        console.log(position)
    

});



const project = JSON.parse(localStorage.getItem("portfolio_projects"));
console.log(project);

// localStorage.removeItem("portfolio_projects")



let projectsList = document.getElementById("projects");



project.forEach((p) => {
    const div_pro = document.createElement("div")
    div_pro.classList.add("card")
    div_pro.classList.add("project-card")
    

    const card_img = document.createElement("img")
    card_img.scr = p.image
    card_img.classList.add("card-img")
    card_img.alt = "picture"

    div_pro.appendChild(card_img)

    const sm_div = document.createElement("div")
    sm_div.classList.add("card-body")
    

    const title = document.createElement("h5")
    title.classList.add("card-title")
    title.classList.add("text-center")
    title.value = p.title
    sm_div.appendChild(title)

    const discription = document.createElement("p")
    discription.classList.add("card-text")
    discription.classList.add("p-card")
    discription.value = p.description
    sm_div.appendChild(discription)

    const pro_button = document.createElement("button")
    pro_button.innerHTML = `<a href="${p.link}" class="view" >View</a>`
    pro_button.classList.add("btn")
    pro_button.classList.add("btn-primary")
    pro_button.classList.add("view")
    sm_div.appendChild(pro_button)

    div_pro.appendChild(sm_div)

    projectsList.appendChild(div_pro)
});

console.log(projectsList)



let certificates = JSON.parse(localStorage.getItems("portfolio_certificates"));
let certificatesList = document.getElementById("certificatesList");

certificates.forEach((certificate) => {
    certificatesList.innerHTML += `
        <div class="card card-cf">
            <img src="${certificate.image}" alt="" class="me-3 ms-2 rounded-circle logos">
            <div class="div2">
                <h5>${certificate.title}</h5>
                <p>${certificate.issuer}</p>
                <div class="badge bg-dark">${certificate.year}</div>
            </div>
        </div>`;
});

