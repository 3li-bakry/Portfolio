project_form = document.getElementById("p_form")

const projects = [];

project_form.addEventListener("submit", (event) => {
    event.preventDefault();

    
    let project = {
        title: document.getElementById("projectTitle").value,
        link: document.getElementById("projectLink").value,
        image: document.getElementById("projectImage").value,
        technologies: document.getElementById("projectTechnologies").value,
        description: document.getElementById("projectDescription").value
    };
    
    projects.push(project);
    localStorage.setItem("portfolio_projects", JSON.stringify(projects));

    project_form.reset();
        


});


cf_form = document.getElementById("cf-form")

cf_form.addEventListener( "submit" ,(event) => {
    event.preventDefault();

    let certificates = JSON.parse(localStorage.getItem("portfolio_certificates")) || [];

    let certificate = {
        title: document.getElementById("certificateTitle").value,
        issuer: document.getElementById("certificateIssuer").value,
        year: document.getElementById("certificateYear").value,
        image: document.getElementById("certificateImage").value
    };

    certificates.push(certificate);
    localStorage.setItem("portfolio_certificates", JSON.stringify(certificates));

    this.reset();
    document.getElementById("certificateMessage").textContent = "Certificate added successfully!";

}); 


