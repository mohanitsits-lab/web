
// Get students from Local Storage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Save students
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Change pages
function showPage(pageId) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    if (pageId === "records") {
        displayStudents();
    }

    updateDashboard();
}

// Update dashboard
function updateDashboard() {
    document.getElementById("totalStudents").textContent =
        students.length;
}

// Form submission
document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const editId = document.getElementById("editIndex").value;

    const student = {
        id: editId || Date.now().toString(),
        name: document.getElementById("name").value.trim(),
        father: document.getElementById("father").value.trim(),
        mobile: document.getElementById("mobile").value.trim(),
        email: document.getElementById("email").value.trim(),
        dob: document.getElementById("dob").value,
        gender: document.getElementById("gender").value,
        studentClass: document.getElementById("studentClass").value,
        address: document.getElementById("address").value.trim()
    };

    if (editId) {
        const index = students.findIndex(s => s.id === editId);

        if (index !== -1) {
            students[index] = student;
            alert("Student record updated successfully!");
        }
    } else {
        students.push(student);
        alert("New admission successful!");
    }

    saveStudents();
    resetForm();
    updateDashboard();
    showPage("records");
});

// Display student records
function displayStudents(searchText = "") {
    const table = document.getElementById("studentTable");
    const emptyMessage = document.getElementById("emptyMessage");

    table.replaceChildren();

    const filteredStudents = students.filter(student => {
        const text = searchText.toLowerCase();

        return (
            student.name.toLowerCase().includes(text) ||
            student.mobile.includes(text) ||
            student.studentClass.toLowerCase().includes(text)
        );
    });

    emptyMessage.style.display =
        filteredStudents.length === 0 ? "block" : "none";

    filteredStudents.forEach((student, index) => {
        const row = document.createElement("tr");

        const values = [
            index + 1,
            student.name,
            student.father,
            student.mobile,
            student.studentClass
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => editStudent(student.id));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteStudent(student.id));

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        table.appendChild(row);
    });
}

// Edit student
function editStudent(id) {
    const student = students.find(s => s.id === id);

    if (!student) return;

    document.getElementById("editIndex").value = student.id;
    document.getElementById("name").value = student.name;
    document.getElementById("father").value = student.father;
    document.getElementById("mobile").value = student.mobile;
    document.getElementById("email").value = student.email;
    document.getElementById("dob").value = student.dob;
    document.getElementById("gender").value = student.gender;
    document.getElementById("studentClass").value = student.studentClass;
    document.getElementById("address").value = student.address;

    document.getElementById("formTitle").textContent = "Edit Student Record";
    document.getElementById("submitBtn").textContent = "Update Student";

    showPage("admission");
}

// Delete student
function deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student?")) {
        students = students.filter(s => s.id !== id);

        saveStudents();
        displayStudents();
        updateDashboard();

        alert("Student deleted successfully!");
    }
}

// Reset form
function resetForm() {
    document.getElementById("studentForm").reset();
    document.getElementById("editIndex").value = "";
    document.getElementById("formTitle").textContent =
        "New Student Admission";
    document.getElementById("submitBtn").textContent =
        "Submit Admission";
}

// Search student
document.getElementById("search").addEventListener("input", function() {
    displayStudents(this.value);
});

// Initial dashboard
updateDashboard();
displayStudents();
