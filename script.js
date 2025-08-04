const form = document.getElementById("studentForm");
const studentDiv = document.getElementById("students");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    fetch("http://localhost:8080/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, course })
    }).then(() => loadStudents());
});

function loadStudents() {
    fetch("http://localhost:8080/api/students")
        .then(res => res.json())
        .then(data => {
            studentDiv.innerHTML = "";
            data.forEach(s => {
                studentDiv.innerHTML += `<p>${s.name} | ${s.email} | ${s.course}</p>`;
            });
        });
}

loadStudents();
