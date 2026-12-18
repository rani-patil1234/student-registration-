
const form = document.getElementById("registrationForm");
const studentList = document.getElementById("studentList");
const successMessage = document.getElementById("successMessage");

// Select event from event cards
function selectEvent(eventName) {
    document.getElementById("event").value = eventName;

    document.getElementById("register").scrollIntoView({
        behavior: "smooth"
    });
}

// Get saved registrations
let students = JSON.parse(localStorage.getItem("students")) || [];

// Display registered students
function displayStudents() {
    studentList.innerHTML = "";

    students.forEach(student => {
        const row = document.createElement("tr");

        [student.name, student.usn, student.department, student.event]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        studentList.appendChild(row);
    });
}

// Submit registration
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        usn: document.getElementById("usn").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        department: document.getElementById("department").value,
        year: document.getElementById("year").value,
        event: document.getElementById("event").value
    };

    // Check duplicate USN and event
    const duplicate = students.some(s =>
        s.usn.toLowerCase() === student.usn.toLowerCase() &&
        s.event === student.event
    );

    if (duplicate) {
        successMessage.style.color = "red";
        successMessage.textContent =
            "You are already registered for this event!";
        return;
    }

    // Save registration
    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    successMessage.style.color = "green";
    successMessage.textContent =
        "Registration Successful! Welcome to College Fest 2026.";

    form.reset();

    displayStudents();
});

// Display saved data when page loads
displayStudents();
