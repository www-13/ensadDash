// ======================
// Password Protection
// ======================
const correctPassword = "es2025Nad";
const loginBtn = document.getElementById("login-btn");

loginBtn.addEventListener("click", () => {
    const enteredPassword = document.getElementById("password-input").value;
    const errorMsg = document.getElementById("error-message");

    if (enteredPassword === correctPassword) {
        document.getElementById("password-overlay").style.display = "none";
        document.querySelector(".container").style.display = "flex"; // show cards row
        document.querySelector(".summary-section").style.display = "block";
        document.querySelector(".workers-section").style.display = "block";

        initDashboard();
    } else {
        errorMsg.style.display = "block";
    }
});

// ======================
// Dashboard Data (with localStorage + defaults)
// ======================
const sources = ["Website", "Shop", "Donations", "Social Media", "Ads"];

// Default data (you change this every new month before sharing)
const defaultDashboard = {
    books: 14,
    users: 0,
    month: [0, 0, 0, 0, 0.04],
    allTime: [0, 0, 0, 0, 0.04]
};

// Load from localStorage or set defaults if empty
let dashboard = /* JSON.parse(localStorage.getItem("dashboard")) || */ defaultDashboard;

function saveDashboard() {
    localStorage.setItem("dashboard", JSON.stringify(dashboard));
}

saveDashboard()

// ======================
// Update Cards
// ======================
function updateDashboard() {
    document.getElementById("completed-projects").innerText = dashboard.books;
    document.getElementById("total-clients").innerText = dashboard.users;

    const total = dashboard.allTime.reduce((a, b) => a + b, 0);
    document.getElementById("money-earned").innerText = `$${total}`;
    saveDashboard();
}

// ======================
// Charts
// ======================
let monthChart, allTimeChart;

function initDashboard() {
    updateDashboard();

    monthChart = new Chart(document.getElementById("monthChart"), {
        type: "pie",
        data: {
            labels: sources,
            datasets: [{
                data: dashboard.month,
                backgroundColor: [
                    "#4CAF50", "#2196F3", "#FFC107", "#FF5722", "#9C27B0"
                ]
            }]
        }
    });

    allTimeChart = new Chart(document.getElementById("allTimeChart"), {
        type: "bar",
        data: {
            labels: sources,
            datasets: [{
                label: "All Time Earnings",
                data: dashboard.allTime,
                backgroundColor: [
                    "#4CAF50", "#2196F3", "#FFC107", "#FF5722", "#9C27B0"
                ]
            }]
        },
        options: {
            responsive: true,
            scales: { y: { beginAtZero: true } }
        }
    });
}

// ======================
// Chart Editing
// ======================
function editChart(chartType) {
    console.log("Editing chart:", chartType);

    const currentData = dashboard[chartType];
    const newData = [];

    for (let i = 0; i < sources.length; i++) {
        const value = prompt(
            `Enter new value for ${sources[i]} (${chartType})`,
            currentData[i]
        );
        if (value === null) return; // user cancelled
        newData.push(Number(value) || 0);
    }

    if (chartType === "month") {
        // Add this month's data into allTime
        for (let i = 0; i < sources.length; i++) {
            dashboard.allTime[i] += newData[i];
        }
    }

    dashboard[chartType] = newData;

    if (chartType === "month") {
        monthChart.data.datasets[0].data = newData;
        monthChart.update();

        allTimeChart.data.datasets[0].data = dashboard.allTime;
        allTimeChart.update();
    } else {
        allTimeChart.data.datasets[0].data = newData;
        allTimeChart.update();
    }

    updateDashboard();
}

// Attach edit buttons
document.querySelectorAll(".edit-chart").forEach(btn => {
    btn.addEventListener("click", () => {
        editChart(btn.dataset.chart);
    });
});

// ======================
// Plus Buttons for Books/Users
// ======================
document.querySelectorAll(".plus-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const key = btn.dataset.key;
        const value = prompt(`Enter new value to add to ${key}:`, 1);
        if (value === null) return;
        dashboard[key] += Number(value) || 0;
        updateDashboard();
    });
});

