
// =====================================
// 1. PAGE NAVIGATION
// =====================================



function showPage(pageId) {

    document.querySelectorAll(".page-section").forEach(page => {
        page.style.display = "none";
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.style.display = "block";
    }
}

function addTask() {

    const input = document.getElementById("taskInput");
    const taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskName;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}


function addTask() {

    const input = document.getElementById("taskInput");
    const taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskName;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}



// =====================================
// 2. ADD NEW PROJECT
// =====================================

function addProject() {

    let name = prompt("Enter Project Name:");
    if (!name || !name.trim()) return;

    let location = prompt("Enter Project Location:");
    if (!location || !location.trim()) return;

    let manager = prompt("Enter Project Manager:");
    if (!manager || !manager.trim()) return;

    let table = document.getElementById("projectTable");

    if (!table) {
        alert("Project table not found!");
        return;
    }

    let row = table.insertRow();

    row.innerHTML = `
        <td>${escapeHTML(name.trim())}</td>
        <td>${escapeHTML(location.trim())}</td>
        <td>${escapeHTML(manager.trim())}</td>
        <td>0%</td>
        <td><span class="status green">New</span></td>
    `;

    alert("Project added successfully!");
}


// =====================================
// 3. ADD NEW TASK
// =====================================

function addTask() {

    let taskName = prompt("Enter Task Name:");

    if (!taskName || !taskName.trim()) return;

    let taskList = document.getElementById("taskList");

    if (!taskList) {
        alert("Task list not found!");
        return;
    }

    let li = document.createElement("li");

    li.textContent = taskName.trim();

    taskList.appendChild(li);

    alert("Task added successfully!");
}


// =====================================
// 4. ADD NEW MATERIAL
// =====================================

function addMaterial() {

    let materialName = prompt("Enter Material Name:");

    if (!materialName || !materialName.trim()) return;

    let quantity = prompt("Enter Material Quantity:");

    if (!quantity || !quantity.trim()) return;

    if (!/^\d+(\.\d+)?$/.test(quantity.trim()) ||
        Number(quantity) <= 0) {
        alert("Please enter a valid positive quantity!");
        return;
    }

    let materialList = document.getElementById("materialList");

    if (!materialList) {
        alert("Material list not found!");
        return;
    }

    let li = document.createElement("li");

    li.textContent = materialName.trim() + " - " + quantity.trim();

    materialList.appendChild(li);

    alert("Material added successfully!");
}


// =====================================
// 5. SAFE HTML TEXT
// =====================================

function escapeHTML(value) {

    return value.replace(/[&<>"']/g, function(char) {

        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];

    });
}


function addEmployee() {

    let name = prompt("Enter Employee Name:");
    if (!name || !name.trim()) return;

    let role = prompt("Enter Employee Role:");
    if (!role || !role.trim()) return;

    let phone = prompt("Enter Phone Number:");
    if (!phone || !phone.trim()) return;

    let project = prompt("Enter Project Name:");
    if (!project || !project.trim()) return;

    let table = document.getElementById("employeeTable");

    let row = table.insertRow();

    [name, role, phone, project].forEach(value => {
        let cell = row.insertCell();
        cell.textContent = value.trim();
    });

    alert("Employee added successfully!");
}


function saveSettings() {

    const name = document.getElementById("adminName").value.trim();
    const email = document.getElementById("adminEmail").value.trim();
    const location = document.getElementById("projectLocation").value.trim();
    const company = document.getElementById("companyName").value.trim();

    if (name === "") {
        alert("Please enter Admin Name!");
        return;
    }

    alert("Settings saved successfully!");

    document.querySelector(".admin").textContent = "👤 " + name;
}
