
// ==========================================
// CONSTRUCTION MANAGEMENT SYSTEM
// ==========================================

// Initial demo data based on your ER diagram
const defaultData = {
    company: [
        {
            id: 1,
            name: "BuildSpace Construction",
            address: "Hubballi, Karnataka"
        }
    ],

    workers: [
        { id: 101, name: "Rahul Sharma", role: "Site Engineer", phone: "9876543210" },
        { id: 102, name: "Priya Patil", role: "Architect", phone: "9876543211" },
        { id: 103, name: "Arjun Kumar", role: "Supervisor", phone: "9876543212" },
        { id: 104, name: "Sneha Rao", role: "Civil Engineer", phone: "9876543213" }
    ],

    projects: [
        { id: 201, name: "Skyline Residency", location: "Bengaluru", budget: 4500000 },
        { id: 202, name: "Green Valley Complex", location: "Hubballi", budget: 3200000 },
        { id: 203, name: "Modern City Mall", location: "Dharwad", budget: 6000000 }
    ],

    materials: [
        { id: 301, name: "Cement", quantity: "500 Bags", cost: 200000 },
        { id: 302, name: "Steel", quantity: "2000 Kg", cost: 350000 },
        { id: 303, name: "Bricks", quantity: "5000 Pieces", cost: 75000 },
        { id: 304, name: "Sand", quantity: "100 Tonnes", cost: 90000 }
    ],
    suppliers: [
        { id: 501, name: "Shree Cement Traders", phone: "9876543214", material: "Cement", location: "Hubballi" },
        { id: 502, name: "Patil Steel Suppliers", phone: "9876543215", material: "Steel", location: "Dharwad" },
        { id: 503, name: "National Building Materials", phone: "9876543216", material: "Bricks and Sand", location: "Belagavi" }
    ],
    reports: [
        { id: 401, type: "Project Progress", date: "2026-12-10", details: "Monthly construction progress" },
        { id: 402, type: "Material Report", date: "2026-12-15", details: "Material inventory summary" }
    ]
};


// ==========================================
// LOAD AND SAVE DATA
// ==========================================

function loadData(key) {
    const saved = localStorage.getItem("cms_" + key);

    if (saved === null) {
        return defaultData[key].map(item => ({ ...item }));
    }

    try {
        return JSON.parse(saved);
    } catch (error) {
        return defaultData[key].map(item => ({ ...item }));
    }
}

function saveData(key, data) {
    localStorage.setItem("cms_" + key, JSON.stringify(data));
}


// ==========================================
// PAGE NAVIGATION
// ==========================================

function showPage(pageId, clickedLink) {

    document.querySelectorAll(".page-section").forEach(page => {
        page.classList.add("hidden");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.remove("hidden");
    }

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    if (clickedLink) {
        clickedLink.classList.add("active");
    } else {
        const links = document.querySelectorAll(".nav-link");
        const index = ["dashboard", "company", "workers", "projects",
                       "materials", "reports", "settings"].indexOf(pageId);

        if (index !== -1) {
            links[index].classList.add("active");
        }
    }

    const headings = {
        dashboard: "Dashboard Overview",
        company: "Company Management",
        workers: "Worker Management",
        projects: "Project Management",
        materials: "Material Management",
        reports: "Reports & Analytics",
        settings: "Settings"
    };

    document.getElementById("pageHeading").textContent =
        headings[pageId] || "Construction Management System";
}


// ==========================================
// SAFE HTML TEXT
// ==========================================

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


// ==========================================
// RENDER COMPANY
// ==========================================

function renderCompany() {

    const companies = loadData("company");

    const container = document.getElementById("companyList");

    container.innerHTML = "";

    if (companies.length === 0) {
        container.innerHTML = "<p>No company records available.</p>";
        return;
    }

    companies.forEach(company => {

        container.innerHTML += `
            <div class="company-item">
                <h3>🏢 ${escapeHTML(company.name)}</h3>

                <p><strong>Company ID:</strong> ${escapeHTML(company.id)}</p>

                <p><strong>Address:</strong> ${escapeHTML(company.address)}</p>

                <button class="action-btn"
                    onclick="deleteRecord('company', ${Number(company.id)})">
                    Delete
                </button>
            </div>
        `;
    });
}


// ==========================================
// RENDER WORKERS
// ==========================================

function renderWorkers() {

    const workers = loadData("workers");

    const table = document.getElementById("workersTable");

    table.innerHTML = "";

    if (workers.length === 0) {
        table.innerHTML = `<tr><td colspan="5">No workers available.</td></tr>`;
        return;
    }

    workers.forEach(worker => {

        table.innerHTML += `
            <tr>
                <td>W-${escapeHTML(worker.id)}</td>
                <td>${escapeHTML(worker.name)}</td>
                <td>${escapeHTML(worker.role)}</td>
                <td>${escapeHTML(worker.phone)}</td>
                <td>
                    <button class="action-btn"
                    onclick="deleteRecord('workers', ${Number(worker.id)})">
                    Delete
                    </button>
                </td>
            </tr>
        `;
    });
}


// ==========================================
// RENDER PROJECTS
// ==========================================

function renderProjects() {

    const projects = loadData("projects");

    const table = document.getElementById("projectsTable");

    table.innerHTML = "";

    if (projects.length === 0) {
        table.innerHTML = `<tr><td colspan="5">No projects available.</td></tr>`;
        return;
    }

    projects.forEach(project => {

        table.innerHTML += `
            <tr>
                <td>P-${escapeHTML(project.id)}</td>
                <td><strong>${escapeHTML(project.name)}</strong></td>
                <td>${escapeHTML(project.location)}</td>
                <td>₹${Number(project.budget).toLocaleString("en-IN")}</td>
                <td>
                    <button class="action-btn"
                    onclick="deleteRecord('projects', ${Number(project.id)})">
                    Delete
                    </button>
                </td>
            </tr>
        `;
    });

    renderDashboard();
}


// ==========================================
// RENDER MATERIALS
// ==========================================

function renderMaterials() {

    const materials = loadData("materials");

    const table = document.getElementById("materialsTable");

    table.innerHTML = "";

    if (materials.length === 0) {
        table.innerHTML = `<tr><td colspan="5">No materials available.</td></tr>`;
        return;
    }

    materials.forEach(material => {

        table.innerHTML += `
            <tr>
                <td>M-${escapeHTML(material.id)}</td>
                <td>${escapeHTML(material.name)}</td>
                <td>${escapeHTML(material.quantity)}</td>
                <td>₹${Number(material.cost).toLocaleString("en-IN")}</td>
                <td>
                    <button class="action-btn"
                    onclick="deleteRecord('materials', ${Number(material.id)})">
                    Delete
                    </button>
                </td>
            </tr>
        `;
    });
}


// ==========================================
// RENDER REPORTS
// ==========================================

function renderReports() {

    const reports = loadData("reports");

    const table = document.getElementById("reportsTable");

    table.innerHTML = "";

    if (reports.length === 0) {
        table.innerHTML = `<tr><td colspan="5">No reports available.</td></tr>`;
        return;
    }

    reports.forEach(report => {

        table.innerHTML += `
            <tr>
                <td>R-${escapeHTML(report.id)}</td>
                <td>${escapeHTML(report.type)}</td>
                <td>${escapeHTML(report.date)}</td>
                <td>${escapeHTML(report.details)}</td>
                <td>
                    <button class="action-btn"
                    onclick="deleteRecord('reports', ${Number(report.id)})">
                    Delete
                    </button>
                </td>
            </tr>
        `;
    });
}


// ==========================================
// ADD RECORDS
// ==========================================

function addRecord(type) {

    let data = loadData(type);

    let newRecord = {};

    const id = Date.now();

    if (type === "company") {

        const name = prompt("Enter Company Name:");

        if (!name || !name.trim()) return;

        const address = prompt("Enter Company Address:");

        if (!address || !address.trim()) return;

        newRecord = {
            id,
            name: name.trim(),
            address: address.trim()
        };
    }

    else if (type === "workers") {

        const name = prompt("Enter Worker Name:");

        if (!name || !name.trim()) return;

        const role = prompt("Enter Worker Role:");

        if (!role || !role.trim()) return;

        const phone = prompt("Enter Worker Phone Number:");

        if (!phone || !phone.trim()) return;

        newRecord = {
            id,
            name: name.trim(),
            role: role.trim(),
            phone: phone.trim()
        };
    }

    else if (type === "projects") {

        const name = prompt("Enter Project Name:");

        if (!name || !name.trim()) return;

        const location = prompt("Enter Project Location:");

        if (!location || !location.trim()) return;

        const budget = prompt("Enter Project Budget:");

        if (budget === null || budget.trim() === "" ||
            !Number.isFinite(Number(budget)) || Number(budget) < 0) {
            alert("Please enter a valid budget.");
            return;
        }

        newRecord = {
            id,
            name: name.trim(),
            location: location.trim(),
            budget: Number(budget)
        };
    }

    else if (type === "materials") {

        const name = prompt("Enter Material Name:");

        if (!name || !name.trim()) return;

        const quantity = prompt("Enter Material Quantity:");

        if (!quantity || !quantity.trim()) return;

        const cost = prompt("Enter Material Cost:");

        if (cost === null || cost.trim() === "" ||
            !Number.isFinite(Number(cost)) || Number(cost) < 0) {
            alert("Please enter a valid cost.");
            return;
        }

        newRecord = {
            id,
            name: name.trim(),
            quantity: quantity.trim(),
            cost: Number(cost)
        };
    }
    else if (type === "suppliers") {

        const name = prompt("Enter Supplier Name:");

        if (!name || !name.trim()) return;

        const phone = prompt("Enter Supplier Contact Number:");

        if (!phone || !phone.trim()) return;

        const material = prompt("Enter Material Supplied:");

        if (!material || !material.trim()) return;

        const location = prompt("Enter Supplier Location:");

        if (!location || !location.trim()) return;

        newRecord = {
            id,
            name: name.trim(),
            phone: phone.trim(),
            material: material.trim(),
            location: location.trim()
        };
    }
    else if (type === "reports") {

        const reportType = prompt("Enter Report Type:");

        if (!reportType || !reportType.trim()) return;

        const details = prompt("Enter Report Details:");

        if (!details || !details.trim()) return;

        newRecord = {
            id,
            type: reportType.trim(),
            date: new Date().toISOString().slice(0, 10),
            details: details.trim()
        };
    }

    else {
        return;
    }

    data.push(newRecord);

    saveData(type, data);

    renderAll();

    alert("Record added successfully!");
}


// ==========================================
// DELETE RECORDS
// ==========================================

function deleteRecord(type, id) {

    if (!confirm("Are you sure you want to delete this record?")) {
        return;
    }

    const data = loadData(type);

    const updatedData = data.filter(item => item.id !== id);

    saveData(type, updatedData);

    renderAll();

    alert("Record deleted successfully!");
}


// ==========================================
// DASHBOARD
// ==========================================

function renderDashboard() {

    const projects = loadData("projects");
    const workers = loadData("workers");
    const materials = loadData("materials");
    const reports = loadData("reports");

    document.getElementById("totalProjects").textContent = projects.length;

    document.getElementById("totalWorkers").textContent = workers.length;

    document.getElementById("totalMaterials").textContent = materials.length;

    document.getElementById("totalReports").textContent = reports.length;

    const table = document.getElementById("dashboardProjects");

    table.innerHTML = "";

    if (projects.length === 0) {
        table.innerHTML = `<tr><td colspan="4">No projects available.</td></tr>`;
        return;
    }

    projects.slice(0, 5).forEach(project => {

        table.innerHTML += `
            <tr>
                <td>P-${escapeHTML(project.id)}</td>
                <td><strong>${escapeHTML(project.name)}</strong></td>
                <td>${escapeHTML(project.location)}</td>
                <td>₹${Number(project.budget).toLocaleString("en-IN")}</td>
            </tr>
        `;
    });

    // PROJECT PROGRESS CARDS

    const progressContainer = document.getElementById("projectProgressList");

    if (progressContainer) {

        progressContainer.innerHTML = "";

        const sampleProgress = [75, 45, 60];

        if (projects.length === 0) {
            progressContainer.innerHTML =
                "<p>No projects available.</p>";
        }

        projects.forEach((project, index) => {

            const progress = Math.min(100, Math.max(0,
                Number(project.progress ?? sampleProgress[index % 3])
            ));

            const status = progress === 100
                ? "Completed"
                : progress < 40
                ? "Delayed"
                : "Ongoing";

            const statusClass = progress === 100
                ? "completed"
                : progress < 40
                ? "delayed"
                : "ongoing";

            progressContainer.innerHTML += `
                <div class="progress-card">

                    <div class="progress-heading">
                        <h3>${escapeHTML(project.name)}</h3>
                        <span class="progress-percent">${progress}%</span>
                    </div>

                    <div class="progress-track">
                        <div class="progress-fill"
                             style="width:${progress}%">
                        </div>
                    </div>

                    <div class="progress-bottom">
                        <small>${escapeHTML(project.location)}</small>
                        <span class="progress-status ${statusClass}">
                            ${status}
                        </span>
                    </div>

                </div>
            `;
        });
    }

    // PROJECT BUDGET ANALYTICS

    const budgetChart = document.getElementById("projectBudgetChart");

    if (budgetChart) {

        budgetChart.innerHTML = "";

        if (projects.length === 0) {

            budgetChart.innerHTML = "<p>No project budget data available.</p>";

        } else {

            const maxBudget = Math.max(
                ...projects.map(project => Number(project.budget) || 0),
                1
            );

            projects.forEach(project => {

                const budget = Number(project.budget) || 0;

                const percentage = (budget / maxBudget) * 100;

                budgetChart.innerHTML += `
                    <div class="budget-item">

                        <div class="budget-name">
                            ${escapeHTML(project.name)}
                        </div>

                        <div class="budget-bar-area">

                            <div class="budget-track">
                                <div class="budget-fill"
                                     style="width:${percentage}%">
                                </div>
                            </div>

                            <span class="budget-value">
                                ₹${budget.toLocaleString("en-IN")}
                            </span>

                        </div>

                    </div>
                `;
            });
        }
    }

}


// ==========================================
// RENDER EVERYTHING
// ==========================================
// ==========================================
// RENDER SUPPLIERS
// ==========================================

function renderSuppliers() {

    const suppliers = loadData("suppliers");

    const table = document.getElementById("suppliersTable");

    if (!table) return;

    table.innerHTML = "";

    if (suppliers.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="5">No suppliers available.</td>
            </tr>
        `;
        return;
    }

    suppliers.forEach(supplier => {

        table.innerHTML += `
            <tr>
                <td><strong>${escapeHTML(supplier.name)}</strong></td>
                <td>${escapeHTML(supplier.phone)}</td>
                <td>${escapeHTML(supplier.material)}</td>
                <td>${escapeHTML(supplier.location)}</td>
                <td>
                    <button onclick="deleteRecord('suppliers', ${Number(supplier.id)})">
                        🗑️ Delete
                    </button>
                </td>
            </tr>
        `;
    });
}
function renderAll() {

    renderCompany();
    renderWorkers();
    renderProjects();
    renderMaterials();
    renderReports();
    renderSuppliers();
    renderDashboard();
}


// ==========================================
// EXPORT DATA
// ==========================================

function exportData() {

    const allData = {
        company: loadData("company"),
        workers: loadData("workers"),
        projects: loadData("projects"),
        materials: loadData("materials"),
        reports: loadData("reports")
    };

    const file = new Blob(
        [JSON.stringify(allData, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(file);

    const link = document.createElement("a");

    link.href = url;
    link.download = "construction-management-data.json";

    link.click();

    URL.revokeObjectURL(url);
}


// ==========================================
// RESET DEMO DATA
// ==========================================

function resetData() {

    if (!confirm("Reset all records to the original demo data?")) {
        return;
    }

    Object.keys(defaultData).forEach(key => {
        localStorage.removeItem("cms_" + key);
    });

    renderAll();

    alert("Demo data restored successfully!");
}


// ==========================================
// INITIALIZE APPLICATION
// ==========================================

document.addEventListener("DOMContentLoaded", function() {

    renderAll();

    showPage("dashboard");

});
