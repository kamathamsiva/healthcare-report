const AUTH_KEY = "Basic Y29hbGl0aW9uOnNraWxscy10ZXN0";

// ✅ API URL
const API_URL = "https://fedskillstest.coalitiontechnologies.workers.dev";

let bpChart = null; // global chart variable



// ✅ Fetch Patients Data
async function loadPatients() {
    try {
        const res = await fetch(API_URL, {
            headers: { "Authorization": AUTH_KEY }
        });

        const data = await res.json();

        renderPatientList(data);

        // ✅ Find Jessica Taylor
        const jessica = data.find(p => p.name === "Jessica Taylor");

        // ✅ If found, load her
        if (jessica) {
            loadPatient(jessica);
            renderBPChart(jessica.diagnosis_history);

            // ✅ Highlight Jessica in sidebar
            setTimeout(() => {
                document.querySelectorAll(".patient-item").forEach((item, index) => {
                    if (data[index].name === "Jessica Taylor") {
                        item.classList.add("active");
                    } else {
                        item.classList.remove("active");
                    }
                });
            }, 50);
        } else {
            // ✅ If not found, load first patient
            loadPatient(data[0]);
            renderBPChart(data[0].diagnosis_history);
        }

    } catch (e) {
        console.error("API Error:", e);
    }
}



// ✅ Render Patient List in Sidebar
function renderPatientList(data) {
    const list = document.getElementById("patientList");
    list.innerHTML = "";

    data.forEach((p, index) => {
        const li = document.createElement("li");
        li.className = "patient-item";
        if (index === 0) li.classList.add("active");

        li.innerHTML = `
            <img src="${p.profile_picture}">
            <div class="patient-info">
                <h4>${p.name}</h4>
                <p>${p.gender}, ${p.age}</p>
            </div>

            <h1>...</h1>
            
        `;

        li.addEventListener("click", () => {
            document.querySelectorAll(".patient-item")
                .forEach(x => x.classList.remove("active"));

            li.classList.add("active");

            loadPatient(p);
            renderBPChart(p.diagnosis_history);
        });

        list.appendChild(li);
    });
}



// ✅ Load selected patient details
function loadPatient(p) {
    document.getElementById("pname").textContent = p.name;
    document.getElementById("gender").textContent = p.gender;
    document.getElementById("dob").textContent = p.date_of_birth;
    document.getElementById("phone").textContent = p.phone_number;
    document.getElementById("emergency").textContent = p.emergency_contact;
    document.getElementById("insurance").textContent = p.insurance_type;
    document.getElementById("profilePic").src = p.profile_picture;

    // ✅ Load vitals (latest history)
    const last = p.diagnosis_history[0];

    document.getElementById("respRate").textContent = last.respiratory_rate.value;
    document.getElementById("respStatus").textContent = last.respiratory_rate.levels;

    document.getElementById("temperature").textContent = last.temperature.value;
    document.getElementById("tempStatus").textContent = last.temperature.levels;

    document.getElementById("heartRate").textContent = last.heart_rate.value;
    document.getElementById("heartStatus").textContent = last.heart_rate.levels;

    renderDiagnosisTable(p.diagnostic_list);
    renderLabResults(p.lab_results);
}



// ✅ Render Diagnosis List Table
function renderDiagnosisTable(list) {
    const table = document.getElementById("diagnosisTable");
    table.innerHTML = "";

    list.forEach(item => {
        table.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.description}</td>
                <td>${item.status}</td>
            </tr>
        `;
    });
}



// ✅ Render Lab Results (Right-side)
function renderLabResults(results) {
    const ul = document.getElementById("labResultsList");
    ul.innerHTML = "";

    results.forEach((item, index) => {
        ul.innerHTML += 
        `<li class="lab-item ${index === 1 ? "active-lab" : ""}">
        <span class="lab-name">${item}</span>
        <img src="assets/download.png" class="download-icon">
        </li>`;
    });
}



// ✅ Render Blood Pressure Chart (Diagnosis History)
// function renderBPChart(history) {

//     if (bpChart) bpChart.destroy(); // clear old chart

//     const ctx = document.getElementById("bpChart").getContext("2d");

//     const labels = history.map(h => `${h.month} ${h.year}`);
//     const systolic = history.map(h => h.blood_pressure.systolic.value);
//     const diastolic = history.map(h => h.blood_pressure.diastolic.value);

//     bpChart = new Chart(ctx, {
//         type: "line",
//         data: {
//             labels: labels,
//             datasets: [
//                 {
//                     // label: "Systolic (mmHg)",
//                     data: systolic,
//                     borderWidth: 3,
//                     tension: 0.4
//                 },
//                 {
//                     // label: "Diastolic (mmHg)",
//                     // data: diastolic,
//                     borderWidth: 3,
//                     borderDash: [5, 5],
//                     tension: 0.4
//                 }
//             ]
//         },
//         options: {
//             responsive: true,
//             plugins: { legend: { display: true } },
//             scales: {
//                 y: {
//                     suggestedMin: 60,
//                     suggestedMax: 200
//                 }
//             }
//         }
//     });
// }

function renderBPChart(history) {

    if (bpChart) bpChart.destroy();

    const ctx = document.getElementById("bpChart").getContext("2d");

    const labels = history.map(h => `${h.month} ${h.year}`);
    const systolic = history.map(h => h.blood_pressure.systolic.value);
    const diastolic = history.map(h => h.blood_pressure.diastolic.value);

    // ✅ Update right side values
    document.getElementById("sysValue").textContent = systolic[0];
    document.getElementById("diaValue").textContent = diastolic[0];
    document.getElementById("sysStatus").textContent = history[0].blood_pressure.systolic.levels;
    document.getElementById("diaStatus").textContent = history[0].blood_pressure.diastolic.levels;

    bpChart = new Chart(ctx, {
        type: "line",
        data: {
            labels,
            datasets: [
                {
                    label: "Systolic",
                    data: systolic,
                    borderColor: "#e56ad3",
                    backgroundColor: "rgba(229,106,211,0.15)",
                    borderWidth: 3,
                    tension: 0.55,      // ✅ smooth wave
                    pointRadius: 7,     // ✅ round dot
                    pointBackgroundColor: "#e56ad3",
                    pointBorderColor: "#fff",
                    pointBorderWidth: 2
                },
                {
                    label: "Diastolic",
                    data: diastolic,
                    borderColor: "#6c63ff",
                    backgroundColor: "rgba(108,99,255,0.15)",
                    borderWidth: 3,
                    tension: 0.55,
                    pointRadius: 7,
                    pointBackgroundColor: "#6c63ff",
                    pointBorderColor: "#fff",
                    pointBorderWidth: 2
                }
            ]
        },

        options: {
            plugins: {
                legend: { display: false },
                tooltip: { enabled: false }  // ✅ no popup
            },
            scales: {
                y: {
                    min: 60,
                    max: 200,
                    grid: {
                        color: "#eadffd",
                        drawBorder: false
                    },
                    ticks: {
                        color: "#777",
                        font: { size: 12 }
                    }
                },
                x: {
                    grid: { display: false },
                    ticks: {
                        color: "#777",
                        font: { size: 12 }
                    }
                }
            }
        }
    });
}





// ✅ Navbar Active Tab Change
document.querySelectorAll(".nav-item").forEach(btn => {
    btn.addEventListener("click", function () {
        document.querySelectorAll(".nav-item")
            .forEach(x => x.classList.remove("active"));
        this.classList.add("active");
    });
});


// ✅ INITIAL CALL
loadPatients();
