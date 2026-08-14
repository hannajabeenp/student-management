let students = [
    {
        id: 1,
        name: "Hanna",
        age: 22,
        course: "Physics",
        mark: 85,
        status: "Active"
    },
    {
        id: 2,
        name: "Anu",
        age: 21,
        course: "Computer Science",
        mark: 92,
        status: "Active"

    },
    {
        id: 3,
        name: "Rahul",
        age: 23,
        course: "Data Analytics",
        mark: 68,
        status: "Inactive"

    },
    {
        id: 4,
        name: "Aisha",
        age: 20,
        course: "Physics",
        mark: 45,
        status: "Active"

    },
    {
        id: 5,
        name: "Arjun",
        age: 24,
        course: "Computer Science",
        mark: 78,
        status: "Inactive"
    }
];

function displayStudents(studentList) {

    let tableBody = document.getElementById("studentTableBody");

    tableBody.innerHTML = "";

    studentList.forEach(function(student) {

        let row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>${student.mark}</td>
            <td>${getGrade(student.mark)}</td>
            <td>${student.status}</td>
            <td>
                <button onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });
} 
function getGrade(mark) {

    if (mark >= 90) {
        return "A";
    } else if (mark >= 75) {
        return "B";
    } else if (mark >= 50) {
        return "C";
    } else {
        return "Fail";
    }
}
displayStudents(students);

let searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {

    let searchText = searchInput.value.toLowerCase();

    let filteredStudents = students.filter(function(student) {
        return student.name.toLowerCase().includes(searchText);
    });

    displayStudents(filteredStudents);
});

let filterStatus = document.getElementById("filterStatus");

filterStatus.addEventListener("change", function () {

    let selectedStatus = filterStatus.value;

    if (selectedStatus === "all") {
        displayStudents(students);
    } else {
        let filteredStudents = students.filter(function(student) {
            return student.status === selectedStatus;
        });

        displayStudents(filteredStudents);
    }
});
let filterCourse = document.getElementById("filterCourse");

filterCourse.addEventListener("change", function () {

    let selectedCourse = filterCourse.value;

    if (selectedCourse === "all") {
        displayStudents(students);
    } else {
        let filteredStudents = students.filter(function(student) {
            return student.course === selectedCourse;
        });

        displayStudents(filteredStudents);
    }
});

function updateStatistics() {

    let total = students.length;

    let active = students.filter(function(student) {
        return student.status === "Active";
    }).length;

    let marks = students.map(function(student) {
        return student.mark;
    });

    let totalMarks = marks.reduce(function(sum, mark) {
        return sum + mark;
    }, 0);

    let average = totalMarks / marks.length;

    let highest = Math.max(...marks);

    let lowest = Math.min(...marks);

    document.getElementById("totalStudents").textContent = total;

    document.getElementById("activeStudents").textContent = active;

    document.getElementById("averageMark").textContent = average.toFixed(2);

    document.getElementById("highestMark").textContent = highest;

    document.getElementById("lowestMark").textContent = lowest;
}
displayStudents(students);
updateStatistics();

let studentForm = document.getElementById("studentForm");

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();
    let name = document.getElementById("studentName").value;
    let age = Number(document.getElementById("studentAge").value);
    let course = document.getElementById("studentCourse").value;
    let mark = Number(document.getElementById("studentMark").value);
    let status = document.getElementById("studentStatus").value;

    if (name === "") {
        alert("Name should not be empty");
        return;
    }

    if (age <= 0) {
        alert("Please enter a valid age");
        return;
    }

    if (mark < 0 || mark > 100) {
        alert("Mark should be between 0 and 100");
        return;
    }

    if (course === "") {
        alert("Please select a course");
        return;
    }

    let newStudent = {
    id: students.length + 1,
    name: name,
    age: age,
    course: course,
    mark: mark,
    status: status
    };

    students.push(newStudent);
    displayStudents(students);
    updateStatistics();
    studentForm.reset();
});

function deleteStudent(id) {

    students = students.filter(function(student) {
        return student.id !== id;
    });

    displayStudents(students);
    updateStatistics();
}

