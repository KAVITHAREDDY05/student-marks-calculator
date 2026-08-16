function calculateResult() {

    const name = document.getElementById("studentName").value.trim();
    const errorMessage = document.getElementById("errorMessage");

    // Clear previous error
    errorMessage.style.display = "none";
    errorMessage.textContent = "";

    // Check student name
    if (name === "") {
        showError("Please enter the student's name.");
        return;
    }

    // Subjects and Labs
    const subjects = {
        "NLP": document.getElementById("nlp"),
        "SSP": document.getElementById("ssp"),
        "CV & IP": document.getElementById("cvip"),
        "IQTA": document.getElementById("iqta"),
        "SC": document.getElementById("sc"),
        "English": document.getElementById("english"),
        "CV & ML Lab": document.getElementById("cvml"),
        "AI & SP Lab": document.getElementById("aisp"),
        "FSD-2": document.getElementById("fsd2"),
        "Tinkering Lab": document.getElementById("tinkering")
    };

    // Validate all marks
    for (const subject in subjects) {

        const input = subjects[subject];
        const value = input.value.trim();

        if (value === "") {
            showError(`Please enter marks for ${subject}.`);
            input.focus();
            return;
        }

        const mark = Number(value);

        if (!Number.isInteger(mark) || mark < 0 || mark > 100) {
            showError(`${subject} marks must be between 0 and 100.`);
            input.focus();
            return;
        }
    }

    // Store marks
    const marks = {};

    for (const subject in subjects) {
        marks[subject] = Number(subjects[subject].value);
    }

    // Calculate total
    const total = Object.values(marks).reduce(
        (sum, mark) => sum + mark,
        0
    );

    // Total is out of 1000
    const percentage = total / 10;

    // Calculate grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    } else if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 70) {
        grade = "B";
    } else if (percentage >= 60) {
        grade = "C";
    } else if (percentage >= 50) {
        grade = "D";
    } else {
        grade = "F";
    }

    // Pass only if every subject is 35 or above
    const passed = Object.values(marks).every(mark => mark >= 35);

    const status = passed ? "PASS ✅" : "FAIL ❌";
    const statusClass = passed ? "pass" : "fail";

    // Theory subjects
    const theorySubjects = [
        "NLP",
        "SSP",
        "CV & IP",
        "IQTA",
        "SC",
        "English"
    ];

    // Labs
    const labs = [
        "CV & ML Lab",
        "AI & SP Lab",
        "FSD-2",
        "Tinkering Lab"
    ];

    // Create theory result
    let theoryHTML = "";

    theorySubjects.forEach(subject => {
        theoryHTML += `
            <div class="subject">
                <span>${subject}</span>
                <strong>${marks[subject]} / 100</strong>
            </div>
        `;
    });

    // Create lab result
    let labsHTML = "";

    labs.forEach(subject => {
        labsHTML += `
            <div class="subject">
                <span>${subject}</span>
                <strong>${marks[subject]} / 100</strong>
            </div>
        `;
    });

    // Display result
    const result = document.getElementById("result");

    result.innerHTML = `
        <h2 class="result-title">📊 Student Result</h2>

        <div class="student-name">
            ${name}
        </div>

        <h3>📚 Theory Subjects</h3>

        <div class="marks-list">
            ${theoryHTML}
        </div>

        <h3>🧪 Labs</h3>

        <div class="marks-list">
            ${labsHTML}
        </div>

        <div class="summary">

            <div class="summary-box">
                <span>Total Marks</span>
                <strong>${total} / 1000</strong>
            </div>

            <div class="summary-box">
                <span>Percentage</span>
                <strong>${percentage.toFixed(2)}%</strong>
            </div>

        </div>

        <div class="grade">
            <p>Overall Grade</p>
            <strong>${grade}</strong>
        </div>

        <div class="status ${statusClass}">
            Status: ${status}
        </div>
    `;

    result.style.display = "block";
}


// Show validation error
function showError(message) {

    const errorMessage = document.getElementById("errorMessage");

    errorMessage.textContent = "⚠️ " + message;
    errorMessage.style.display = "block";
}


// Reset everything
function resetForm() {

    document.getElementById("studentName").value = "";

    const inputIds = [
        "nlp",
        "ssp",
        "cvip",
        "iqta",
        "sc",
        "english",
        "cvml",
        "aisp",
        "fsd2",
        "tinkering"
    ];

    inputIds.forEach(id => {
        document.getElementById(id).value = "";
    });

    document.getElementById("errorMessage").style.display = "none";

    const result = document.getElementById("result");

    result.style.display = "none";
    result.innerHTML = "";
}
function printResult() {
    const result = document.getElementById("result");

    if (result.style.display === "none" || result.innerHTML === "") {
        alert("Please calculate the result first.");
        return;
    }

    const printWindow = window.open("", "", "width=800,height=600");

    printWindow.document.write(`
        <html>
        <head>
            <title>Student Result</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    padding: 30px;
                }

                h1, h2 {
                    text-align: center;
                }

                .result-card {
                    max-width: 700px;
                    margin: auto;
                }

                .subject {
                    display: flex;
                    justify-content: space-between;
                    padding: 10px;
                    border-bottom: 1px solid #ddd;
                }

                .summary {
                    margin-top: 20px;
                    padding: 15px;
                    border: 1px solid #ddd;
                }
            </style>
        </head>

        <body>
            <div class="result-card">
                <h1>🎓 Student Result</h1>
                ${result.innerHTML}
            </div>
        </body>
        </html>
    `);

    printWindow.document.close();
    printWindow.print();
}


function downloadResult() {

    const result = document.getElementById("result");

    if (result.style.display === "none" || result.innerHTML === "") {
        alert("Please calculate the result first.");
        return;
    }

    const studentName =
        document.getElementById("studentName").value.trim();

    const text = `
STUDENT MARKS REPORT
====================

Student Name: ${studentName}

THEORY SUBJECTS
---------------
NLP: ${document.getElementById("nlp").value}/100
SSP: ${document.getElementById("ssp").value}/100
CV & IP: ${document.getElementById("cvip").value}/100
IQTA: ${document.getElementById("iqta").value}/100
SC: ${document.getElementById("sc").value}/100
English: ${document.getElementById("english").value}/100

LABS
----
CV & ML Lab: ${document.getElementById("cvml").value}/100
AI & SP Lab: ${document.getElementById("aisp").value}/100
FSD-2: ${document.getElementById("fsd2").value}/100
Tinkering Lab: ${document.getElementById("tinkering").value}/100

====================
Generated by Student Marks Calculator
`;

    const blob = new Blob([text], {
        type: "text/plain"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = `${studentName}_Result.txt`;

    link.click();

    URL.revokeObjectURL(link.href);
}