// ======================================
// 1. DATABASE / LOCAL STORAGE
// ======================================

function loadData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function initializeData() {

    if (!localStorage.getItem("buildTrackProjects")) {
        saveData("buildTrackProjects", [
            {
                name: "Skyline Residency",
                location: "Bengaluru",
                manager: "Rahul",
                progress: 75,
                status: "On Track"
            },
            {
                name: "Metro Complex",
                location: "Hubballi",
                manager: "Priya",
                progress: 45,
                status: "Delayed"
            },
            {
                name: "Greenfield Villas",
                location: "Dharwad",
                manager: "Arjun",
                progress: 90,
                status: "On Track"
            }
        ]);
    }

    if (!localStorage.getItem("buildTrackTasks")) {
        saveData("buildTrackTasks", [
            {
                name: "Foundation Work",
                assigned: "Rahul",
                due: "2026-12-20",
                status: "Pending"
            },
            {
                name: "Site Inspection",
                assigned: "Priya",
                due: "2026-12-25",
                status: "Completed"
            }
        ]);
    }

    if (!localStorage.getItem("buildTrackMaterials")) {
        saveData("buildTrackMaterials", [
            { name: "Cement", quantity: 500, unit: "Bags" },
            { name: "Steel", quantity: 200, unit: "Kg" },
            { name: "Bricks", quantity: 1000, unit: "Pieces" }
        ]);
    }

    if (!localStorage.getItem("buildTrackEmployees")) {
        saveData("buildTrackEmployees", [
            {
                name: "Rahul Sharma",
                role: "Site Engineer",
                email: "rahul@example.com"
            },
            {
                name: "Priya Patil",
                role: "Project Manager",
                email: "priya@example.com"
            },
            {
                name: "Arjun Kumar",
                role: "Supervisor",
                email: "arjun@example.com"
            }
        ]);
    }
}


// ======================================
// 2. PAGE NAVIGATION
// ======================================

function openLogin() {
    document.getElementById("homePage").classList.add("hidden");
    document.getElementById("loginScreen").classList.remove("hidden");
}

function closeLogin() {
    document.getElementById("loginScreen").classList.add("hidden");
    document.getElementById("homePage").classList.remove("hidden");
}

function showPage(pageId, clickedButton) {

    document.querySelectorAll(".page-section").forEach(page => {
        page.classList.add("hidden");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.remove("hidden");
    }

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.remove("active");
    });

    if (clickedButton) {
        clickedButton.classList.add("active");
    } else {
        const buttons = document.querySelectorAll(".nav-link");

        buttons.forEach(button => {
            if (button.getAttribute("onclick").includes(pageId)) {
                button.classList.add("active");
            }
        });
    }

    renderAll();
}


// ======================================
// 3. LOGIN AND LOGOUT
// ======================================

function loginAdmin() {

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const error = document.getElementById("loginError");

    if (email === "admin@buildtrack.com" && password === "Admin123") {

        document.getElementById("homePage").classList.add("hidden");
        document.getElementById("loginScreen").classList.add("hidden");
        document.getElementById("app").classList.remove("hidden");

        error.textContent = "";

        renderAll();
        showPage("dashboard");

        alert("Welcome to BuildTrack!");

    } else {
        error.textContent = "Invalid email or password. Please try again.";
    }
}

function logout() {

    document.getElementById("app").classList.add("hidden");
    document.getElementById("homePage").classList.remove("hidden");

    document.getElementById("loginEmail").value = "";
    document.getElementById("loginPassword").value = "";
}


// ======================================
// 4. DASHBOARD
// ======================================

function updateDashboardStats() {

    const projects = loadData("buildTrackProjects");
    const tasks = loadData("buildTrackTasks");
    const materials = loadData("buildTrackMaterials");
    const employees = loadData("buildTrackEmployees");

    document.getElementById("totalProjects").textContent = projects.length;
    document.getElementById("totalEmployees").textContent = employees.length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => task.status !== "Completed").length;

    document.getElementById("totalMaterials").textContent = materials.length;

    document.getElementById("reportProjects").textContent = projects.length;
    document.getElementById("reportTasks").textContent = tasks.length;
    document.getElementById("reportEmployees").textContent = employees.length;
    document.getElementById("reportMaterials").textContent = materials.length;
}

function renderProjectProgress() {

    const projects = loadData("buildTrackProjects");

    const dashboard = document.getElementById("projectProgressList");
    const report = document.getElementById("reportProgress");

    const html = projects.map(project => `
        <div class="progress-item">
            <div class="progress-heading">
                <strong>${escapeHTML(project.name)}</strong>
                <span>${project.progress}%</span>
            </div>
            <div class="progress-track">
                <div class="progress-fill"
                     style="width:${project.progress}%"></div>
            </div>
        </div>
    `).join("");

    dashboard.innerHTML = html || "<p>No projects available.</p>";
    report.innerHTML = html || "<p>No projects available.</p>";
}


// ======================================
// 5. PROJECT MANAGEMENT
// ======================================

function addProject() {

    const name = prompt("Enter Project Name:");
    if (!name || !name.trim()) return;

    const location = prompt("Enter Project Location:");
    if (!location || !location.trim()) return;

    const manager = prompt("Enter Project Manager:");
    if (!manager || !manager.trim()) return;

    const projects = loadData("buildTrackProjects");

    projects.push({
        name: name.trim(),
        location: location.trim(),
        manager: manager.trim(),
        progress: 0,
        status: "On Track"
    });

    saveData("buildTrackProjects", projects);

    renderAll();
    alert("Project added successfully!");
}


function editProject(index) {

    const projects = loadData("buildTrackProjects");
    const project = projects[index];

    const name = prompt("Edit Project Name:", project.name);
    if (!name || !name.trim()) return;

    const location = prompt("Edit Location:", project.location);
    if (!location || !location.trim()) return;

    const manager = prompt("Edit Manager:", project.manager);
    if (!manager || !manager.trim()) return;

    const progressInput = prompt("Enter Progress (0-100):", project.progress);

    if (progressInput === null) return;

    const progress = Number(progressInput);

    if (!Number.isInteger(progress) || progress < 0 || progress > 100) {
        alert("Enter a valid progress between 0 and 100.");
        return;
    }

    project.name = name.trim();
    project.location = location.trim();
    project.manager = manager.trim();
    project.progress = progress;
    project.status = progress === 100 ? "Completed" : project.status;

    projects[index] = project;

    saveData("buildTrackProjects", projects);
    renderAll();

    alert("Project updated successfully!");
}


function deleteProject(index) {

    if (!confirm("Are you sure you want to delete this project?")) return;

    const projects = loadData("buildTrackProjects");

    projects.splice(index, 1);

    saveData("buildTrackProjects", projects);

    renderAll();
}


function renderProjects() {

    const projects = loadData("buildTrackProjects");
    const table = document.getElementById("projectTable");

    table.innerHTML = projects.map((project, index) => `
        <tr>
            <td><strong>${escapeHTML(project.name)}</strong></td>
            <td>${escapeHTML(project.location)}</td>
            <td>${escapeHTML(project.manager)}</td>
            <td>${project.progress}%</td>
            <td>
                <span class="status ${project.status === "Delayed" ? "delayed" : ""}">
                    ${escapeHTML(project.status)}
                </span>
            </td>
            <td>
                <button class="action-btn edit-btn"
                    onclick="editProject(${index})">Edit</button>

                <button class="action-btn delete-btn"
                    onclick="deleteProject(${index})">Delete</button>
            </td>
        </tr>
    `).join("") || `<tr><td colspan="6">No projects found.</td></tr>`;
}


// ======================================
// 6. TASK MANAGEMENT
// ======================================

function addTask() {

    const name = prompt("Enter Task Name:");
    if (!name || !name.trim()) return;

    const assigned = prompt("Enter Assigned Employee:");
    if (!assigned || !assigned.trim()) return;

    const due = prompt("Enter Due Date (YYYY-MM-DD):");
    if (!due || !due.trim()) return;

    const tasks = loadData("buildTrackTasks");

    tasks.push({
        name: name.trim(),
        assigned: assigned.trim(),
        due: due.trim(),
        status: "Pending"
    });

    saveData("buildTrackTasks", tasks);

    renderAll();
    alert("Task added successfully!");
}


function editTask(index) {

    const tasks = loadData("buildTrackTasks");
    const task = tasks[index];

    const name = prompt("Edit Task Name:", task.name);
    if (!name || !name.trim()) return;

    const assigned = prompt("Edit Assigned Employee:", task.assigned);
    if (!assigned || !assigned.trim()) return;

    const due = prompt("Edit Due Date:", task.due);
    if (!due || !due.trim()) return;

    const status = prompt(
        "Enter Status: Pending / In Progress / Completed",
        task.status
    );

    if (!status) return;

    const allowed = ["Pending", "In Progress", "Completed"];

    if (!allowed.includes(status)) {
        alert("Please enter Pending, In Progress or Completed.");
        return;
    }

    tasks[index] = {
        name: name.trim(),
        assigned: assigned.trim(),
        due: due.trim(),
        status: status
    };

    saveData("buildTrackTasks", tasks);
    renderAll();
}


function deleteTask(index) {

    if (!confirm("Delete this task?")) return;

    const tasks = loadData("buildTrackTasks");

    tasks.splice(index, 1);

    saveData("buildTrackTasks", tasks);
    renderAll();
}


function renderTasks() {

    const tasks = loadData("buildTrackTasks");
    const table = document.getElementById("taskList");

    table.innerHTML = tasks.map((task, index) => `
        <tr>
            <td>${escapeHTML(task.name)}</td>
            <td>${escapeHTML(task.assigned)}</td>
            <td>${escapeHTML(task.due)}</td>
            <td><span class="status">${escapeHTML(task.status)}</span></td>
            <td>
                <button class="action-btn edit-btn"
                    onclick="editTask(${index})">Edit</button>

                <button class="action-btn delete-btn"
                    onclick="deleteTask(${index})">Delete</button>
            </td>
        </tr>
    `).join("") || `<tr><td colspan="5">No tasks found.</td></tr>`;
}


// ======================================
// 7. MATERIAL MANAGEMENT
// ======================================

function addMaterial() {

    const name = prompt("Enter Material Name:");
    if (!name || !name.trim()) return;

    const quantity = Number(prompt("Enter Quantity:"));

    if (!Number.isFinite(quantity) || quantity < 0) {
        alert("Enter a valid quantity.");
        return;
    }

    const unit = prompt("Enter Unit (Bags, Kg, Pieces etc.):");
    if (!unit || !unit.trim()) return;

    const materials = loadData("buildTrackMaterials");

    materials.push({
        name: name.trim(),
        quantity: quantity,
        unit: unit.trim()
    });

    saveData("buildTrackMaterials", materials);

    renderAll();
    alert("Material added successfully!");
}


function editMaterial(index) {

    const materials = loadData("buildTrackMaterials");
    const material = materials[index];

    const name = prompt("Edit Material Name:", material.name);
    if (!name || !name.trim()) return;

    const quantityInput = prompt("Edit Quantity:", material.quantity);
    if (quantityInput === null) return;

    const quantity = Number(quantityInput);

    if (!Number.isFinite(quantity) || quantity < 0) {
        alert("Enter a valid quantity.");
        return;
    }

    const unit = prompt("Edit Unit:", material.unit);
    if (!unit || !unit.trim()) return;

    materials[index] = {
        name: name.trim(),
        quantity: quantity,
        unit: unit.trim()
    };

    saveData("buildTrackMaterials", materials);
    renderAll();
}


function deleteMaterial(index) {

    if (!confirm("Delete this material?")) return;

    const materials = loadData("buildTrackMaterials");

    materials.splice(index, 1);

    saveData("buildTrackMaterials", materials);
    renderAll();
}


function renderMaterials() {

    const materials = loadData("buildTrackMaterials");
    const table = document.getElementById("materialList");

    table.innerHTML = materials.map((material, index) => `
        <tr>
            <td>${escapeHTML(material.name)}</td>
            <td>${material.quantity}</td>
            <td>${escapeHTML(material.unit)}</td>
            <td>
                <button class="action-btn edit-btn"
                    onclick="editMaterial(${index})">Edit</button>

                <button class="action-btn delete-btn"
                    onclick="deleteMaterial(${index})">Delete</button>
            </td>
        </tr>
    `).join("") || `<tr><td colspan="4">No materials found.</td></tr>`;
}


// ======================================
// 8. EMPLOYEE MANAGEMENT
// ======================================

function addEmployee() {

    const name = prompt("Enter Employee Name:");
    if (!name || !name.trim()) return;

    const role = prompt("Enter Employee Role:");
    if (!role || !role.trim()) return;

    const email = prompt("Enter Employee Email:");
    if (!email || !email.trim()) return;

    const employees = loadData("buildTrackEmployees");

    employees.push({
        name: name.trim(),
        role: role.trim(),
        email: email.trim()
    });

    saveData("buildTrackEmployees", employees);

    renderAll();
    alert("Employee added successfully!");
}


function editEmployee(index) {

    const employees = loadData("buildTrackEmployees");
    const employee = employees[index];

    const name = prompt("Edit Employee Name:", employee.name);
    if (!name || !name.trim()) return;

    const role = prompt("Edit Employee Role:", employee.role);
    if (!role || !role.trim()) return;

    const email = prompt("Edit Employee Email:", employee.email);
    if (!email || !email.trim()) return;

    employees[index] = {
        name: name.trim(),
        role: role.trim(),
        email: email.trim()
    };

    saveData("buildTrackEmployees", employees);
    renderAll();
}


function deleteEmployee(index) {

    if (!confirm("Delete this employee?")) return;

    const employees = loadData("buildTrackEmployees");

    employees.splice(index, 1);

    saveData("buildTrackEmployees", employees);
    renderAll();
}


function renderEmployees() {

    const employees = loadData("buildTrackEmployees");
    const table = document.getElementById("employeeTable");

    table.innerHTML = employees.map((employee, index) => `
        <tr>
            <td>${escapeHTML(employee.name)}</td>
            <td>${escapeHTML(employee.role)}</td>
            <td>${escapeHTML(employee.email)}</td>
            <td>
                <button class="action-btn edit-btn"
                    onclick="editEmployee(${index})">Edit</button>

                <button class="action-btn delete-btn"
                    onclick="deleteEmployee(${index})">Delete</button>
            </td>
        </tr>
    `).join("") || `<tr><td colspan="4">No employees found.</td></tr>`;
}


// ======================================
// 9. RENDER ALL SECTIONS
// ======================================

function renderAll() {

    renderProjects();
    renderTasks();
    renderMaterials();
    renderEmployees();
    updateDashboardStats();
    renderProjectProgress();
}


// ======================================
// 10. RESET DATA
// ======================================

function resetData() {

    if (!confirm("Reset all data to original demo records?")) return;

    localStorage.removeItem("buildTrackProjects");
    localStorage.removeItem("buildTrackTasks");
    localStorage.removeItem("buildTrackMaterials");
    localStorage.removeItem("buildTrackEmployees");

    initializeData();
    renderAll();

    alert("Demo data has been restored!");
}


// ======================================
// 11. HTML TEXT SAFETY
// ======================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}


// ======================================
// 12. START APPLICATION
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    initializeData();
    renderAll();

    document.getElementById("loginPassword").addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            loginAdmin();
        }
    });

});