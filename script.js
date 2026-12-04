let students = [];

function addStudent() {
    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let course = document.getElementById("course").value;

    if (name === "" || roll === "" || course === "") {
        alert("Please fill all fields!");
        return;
    }

    students.push({ name, roll, course });

    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("course").value = "";
}

function displayStudents(data = students) {
    let list = document.getElementById("studentList");
    list.innerHTML = "";

    data.forEach((student, index) => {
        let row = list.insertRow();

        [student.name, student.roll, student.course].forEach(value => {
            row.insertCell().textContent = value;
        });

        let action = row.insertCell();
        let button = document.createElement("button");
        button.textContent = "Delete";
        button.onclick = () => {
            students.splice(students.indexOf(student), 1);
            displayStudents();
        };
        action.appendChild(button);
    });
}

function searchStudent() {
    let query = document.getElementById("search").value.toLowerCase();

    let filtered = students.filter(student =>
        student.name.toLowerCase().includes(query) ||
        student.roll.toLowerCase().includes(query) ||
        student.course.toLowerCase().includes(query)
    );

    displayStudents(filtered);
}