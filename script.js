
// Initial student records
let students = [
    {
        id: 101,
        name: "Arun",
        department: "AI&DS",
        marks: 90
    },
    {
        id: 102,
        name: "Priya",
        department: "CSE",
        marks: 85
    },
    {
        id: 103,
        name: "Kavin",
        department: "IT",
        marks: 88
    }
];

// Track which student is being edited
let editingId = null;

// Get HTML elements
const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");

// Display student records
function displayStudents() {

    studentTable.innerHTML = "";

    students.forEach(student => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.department}</td>
            <td>${student.marks}</td>
            <td>
                <button class="edit-btn"
                    onclick="editStudent(${student.id})">
                    Edit
                </button>

                <button class="delete-btn"
                    onclick="deleteStudent(${student.id})">
                    Delete
                </button>
            </td>
        `;

        studentTable.appendChild(row);
    });

    updateStatistics();
}

// Update dashboard statistics
function updateStatistics() {

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("aiCount").textContent =
        students.filter(s => s.department === "AI&DS").length;

    document.getElementById("cseCount").textContent =
        students.filter(s => s.department === "CSE").length;

    document.getElementById("itCount").textContent =
        students.filter(s => s.department === "IT").length;
}

// Add or update a student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = Number(document.getElementById("studentId").value);
    const name = document.getElementById("studentName").value.trim();
    const department = document.getElementById("department").value;
    const marks = Number(document.getElementById("marks").value);

    if (!name || !department || marks < 0 || marks > 100) {
        alert("Please enter valid student details.");
        return;
    }

    if (editingId === null) {

        const exists = students.some(s => s.id === id);

        if (exists) {
            alert("Student ID already exists!");
            return;
        }

        students.push({
            id,
            name,
            department,
            marks
        });

        alert("Student added successfully!");

    } else {

        const student = students.find(s => s.id === editingId);

        student.id = id;
        student.name = name;
        student.department = department;
        student.marks = marks;

        editingId = null;

        document.getElementById("submitButton").textContent =
            "Add Student";

        alert("Student updated successfully!");
    }

    studentForm.reset();
    displayStudents();
});

// Edit a student
function editStudent(id) {

    const student = students.find(s => s.id === id);

    document.getElementById("studentId").value = student.id;
    document.getElementById("studentName").value = student.name;
    document.getElementById("department").value = student.department;
    document.getElementById("marks").value = student.marks;

    editingId = id;

    document.getElementById("submitButton").textContent =
        "Update Student";
}

// Delete a student
function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students = students.filter(s => s.id !== id);

        displayStudents();

        alert("Student deleted successfully!");
    }
}

// Show records when page loads
displayStudents();
