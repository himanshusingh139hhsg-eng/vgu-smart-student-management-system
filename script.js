// ==================================================
// STUDENT MANAGEMENT SYSTEM - COMPLETE SCRIPT
// ==================================================


// ==================================================
// STUDENT DATA - LOCAL STORAGE
// ==================================================

let students =
    JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;


// ==================================================
// ADMIN LOGIN
// ==================================================

function adminLogin() {

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value.trim();

    const loginMessage =
        document.getElementById("loginMessage");

    if (
        username === "admin" &&
        password === "admin123"
    ) {

        document.getElementById("loginPage").style.display =
            "none";

        document.getElementById("dashboard").style.display =
            "block";

        loginMessage.innerText = "";

        displayStudents();
        updateDashboard();

    }

    else {

        loginMessage.innerText =
            "Invalid Username or Password";

        loginMessage.style.color = "red";

    }

}


// ==================================================
// ADMIN LOGOUT
// ==================================================

function adminLogout() {

    document.getElementById("dashboard").style.display =
        "none";

    document.getElementById("loginPage").style.display =
        "flex";

    document.getElementById("username").value = "";

    document.getElementById("password").value = "";

}


// ==================================================
// SAVE STUDENTS
// ==================================================

function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}


// ==================================================
// GRADE CALCULATION
// ==================================================

function calculateGrade(marks) {

    marks = Number(marks);

    if (marks >= 80) {
        return "A";
    }

    if (marks >= 60) {
        return "B";
    }

    if (marks >= 40) {
        return "C";
    }

    return "F";

}


// ==================================================
// RESULT CALCULATION
// ==================================================

function calculateResult(marks) {

    marks = Number(marks);

    if (marks >= 40) {
        return "PASS";
    }

    return "FAIL";

}


// ==================================================
// UPDATE DASHBOARD
// ==================================================

function updateDashboard() {

    const totalStudentsElement =
        document.getElementById("totalStudents");

    const cseElement =
        document.getElementById("cseStudents");

    const eceElement =
        document.getElementById("eceStudents");

    const meElement =
        document.getElementById("meStudents");

    const civilElement =
        document.getElementById("civilStudents");

    const eeeElement =
        document.getElementById("eeeStudents");

    const studentCount =
        document.getElementById("studentCount");


    let cse = 0;
    let ece = 0;
    let me = 0;
    let civil = 0;
    let eee = 0;


    students.forEach(function(student) {

        if (student.course === "B.TECH(CSE)") {
            cse++;
        }

        if (student.course === "B.TECH(ECE)") {
            ece++;
        }

        if (student.course === "B.TECH(ME)") {
            me++;
        }

        if (student.course === "B.TECH(CIVIL)") {
            civil++;
        }

        if (student.course === "B.TECH(EEE)") {
            eee++;
        }

    });


    if (totalStudentsElement) {
        totalStudentsElement.innerText =
            students.length;
    }


    if (cseElement) {
        cseElement.innerText = cse;
    }

    if (eceElement) {
        eceElement.innerText = ece;
    }

    if (meElement) {
        meElement.innerText = me;
    }

    if (civilElement) {
        civilElement.innerText = civil;
    }

    if (eeeElement) {
        eeeElement.innerText = eee;
    }


    if (studentCount) {

        studentCount.innerText =
            "Total Students: " + students.length;

    }


    updateResultSummary();

    updateOverallPerformance();

    drawResultChart();

    drawCourseChart();

}


// ==================================================
// RESULT SUMMARY
// ==================================================

function updateResultSummary() {

    const passedElement =
        document.getElementById("passedStudents");

    const failedElement =
        document.getElementById("failedStudents");

    const averageElement =
        document.getElementById("averageMarks");


    let passed = 0;

    let failed = 0;

    let totalMarks = 0;


    students.forEach(function(student) {

        const marks =
            Number(student.marks);

        totalMarks += marks;


        if (marks >= 40) {
            passed++;
        }

        else {
            failed++;
        }

    });


    let average = 0;


    if (students.length > 0) {

        average =
            totalMarks / students.length;

    }


    if (passedElement) {

        passedElement.innerText =
            passed;

    }


    if (failedElement) {

        failedElement.innerText =
            failed;

    }


    if (averageElement) {

        averageElement.innerText =
            average.toFixed(2);

    }

}


// ==================================================
// OVERALL PERFORMANCE
// ==================================================

function updateOverallPerformance() {

    const highestElement =
        document.getElementById("highestMarks");

    const lowestElement =
        document.getElementById("lowestMarks");

    const topStudentElement =
        document.getElementById("topStudent");

    const passPercentageElement =
        document.getElementById("passPercentage");


    if (students.length === 0) {

        if (highestElement) {
            highestElement.innerText = "0";
        }

        if (lowestElement) {
            lowestElement.innerText = "0";
        }

        if (topStudentElement) {
            topStudentElement.innerText = "-";
        }

        if (passPercentageElement) {
            passPercentageElement.innerText = "0%";
        }

        return;

    }


    const marksArray =
        students.map(function(student) {

            return Number(student.marks);

        });


    const highestMarks =
        Math.max(...marksArray);


    const lowestMarks =
        Math.min(...marksArray);


    const topStudent =
        students.reduce(function(top, student) {

            if (
                Number(student.marks) >
                Number(top.marks)
            ) {

                return student;

            }

            return top;

        });


    const passedStudents =
        students.filter(function(student) {

            return Number(student.marks) >= 40;

        }).length;


    const passPercentage =
        (passedStudents / students.length) * 100;


    if (highestElement) {

        highestElement.innerText =
            highestMarks;

    }


    if (lowestElement) {

        lowestElement.innerText =
            lowestMarks;

    }


    if (topStudentElement) {

        topStudentElement.innerText =
            topStudent.name;

    }


    if (passPercentageElement) {

        passPercentageElement.innerText =
            passPercentage.toFixed(2) + "%";

    }

}


// ==================================================
// ADD / EDIT STUDENT
// ==================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        const studentForm =
            document.getElementById("studentForm");


        if (!studentForm) {
            return;
        }


        studentForm.addEventListener(
            "submit",
            function(event) {

                event.preventDefault();


                const name =
                    document.getElementById("name")
                        .value.trim();


                const roll =
                    document.getElementById("roll")
                        .value.trim();


                const course =
                    document.getElementById("course")
                        .value;


                const email =
                    document.getElementById("email")
                        .value.trim();


                const phone =
                    document.getElementById("phone")
                        .value.trim();


                const marks =
                    Number(
                        document.getElementById("marks")
                            .value
                    );


                // ==================================================
                // VALIDATION
                // ==================================================

                if (name.length < 2) {

                    alert(
                        "Please enter a valid student name."
                    );

                    return;

                }


                if (roll.length === 0) {

                    alert(
                        "Please enter Roll Number."
                    );

                    return;

                }


                if (course === "") {

                    alert(
                        "Please select a course."
                    );

                    return;

                }


                if (
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                ) {

                    alert(
                        "Please enter a valid email address."
                    );

                    return;

                }


                if (!/^\d{10}$/.test(phone)) {

                    alert(
                        "Phone number must contain exactly 10 digits."
                    );

                    return;

                }


                if (
                    isNaN(marks) ||
                    marks < 0 ||
                    marks > 100
                ) {

                    alert(
                        "Marks must be between 0 and 100."
                    );

                    return;

                }


                // ==================================================
                // DUPLICATE ROLL NUMBER CHECK
                // ==================================================

                const duplicate =
                    students.some(
                        function(student, index) {

                            return (
                                String(student.roll)
                                    .toLowerCase() ===
                                roll.toLowerCase()
                                &&
                                index !== editIndex
                            );

                        }
                    );


                if (duplicate) {

                    alert(
                        "This Roll Number is already registered!"
                    );

                    return;

                }


                // ==================================================
                // STUDENT OBJECT
                // ==================================================

                const student = {

                    name: name,

                    roll: roll,

                    course: course,

                    email: email,

                    phone: phone,

                    marks: marks,

                    percentage: marks + "%",

                    grade: calculateGrade(marks),

                    result: calculateResult(marks)

                };


                // ==================================================
                // EDIT MODE
                // ==================================================

                if (editIndex !== -1) {

                    students[editIndex] =
                        student;

                    editIndex = -1;


                    const submitButton =
                        document.getElementById(
                            "submitButton"
                        );


                    if (submitButton) {

                        submitButton.innerText =
                            "Register Student";

                    }


                    alert(
                        "Student updated successfully!"
                    );

                }


                // ==================================================
                // ADD MODE
                // ==================================================

                else {

                    students.push(student);

                    alert(
                        "Student registered successfully!"
                    );

                }


                // ==================================================
                // SAVE
                // ==================================================

                saveStudents();


                // ==================================================
                // CLEAR FORM
                // ==================================================

                studentForm.reset();


                // ==================================================
                // UPDATE WEBSITE
                // ==================================================

                displayStudents();

                updateDashboard();

            }
        );

    }
);


// ==================================================
// DISPLAY STUDENTS
// ==================================================

function displayStudents(list = students) {

    const studentList =
        document.getElementById("studentList");


    if (!studentList) {
        return;
    }


    studentList.innerHTML = "";


    if (list.length === 0) {

        studentList.innerHTML = `

            <tr>

                <td colspan="10"
                    style="text-align:center; padding:25px;">

                    No Students Found

                </td>

            </tr>

        `;

        return;

    }


    list.forEach(function(student) {

        const originalIndex =
            students.indexOf(student);


        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>${student.name || ""}</td>

            <td>${student.roll || ""}</td>

            <td>${student.course || ""}</td>

            <td>${student.email || ""}</td>

            <td>${student.phone || ""}</td>

            <td>${student.marks ?? ""}</td>

            <td>${student.percentage || ""}</td>

            <td>${student.grade || ""}</td>

            <td>${student.result || ""}</td>

            <td>

                <button
                    type="button"
                    onclick="viewStudentReport(${originalIndex})"
                >
                    View Report
                </button>


                <button
                    type="button"
                    onclick="editStudent(${originalIndex})"
                >
                    Edit
                </button>


                <button
                    type="button"
                    onclick="deleteStudent(${originalIndex})"
                >
                    Delete
                </button>

            </td>

        `;


        studentList.appendChild(row);

    });

}


// ==================================================
// VIEW STUDENT REPORT
// ==================================================

function viewStudentReport(index) {

    const student =
        students[index];


    if (!student) {

        alert(
            "Student record not found!"
        );

        return;

    }


    localStorage.setItem(
        "selectedStudent",
        index
    );


    window.open(
        "student-report.html",
        "_blank"
    );

}


// ==================================================
// DOWNLOAD ALL STUDENT REPORT - PDF
// ==================================================

function downloadStudentReport() {

    if (students.length === 0) {

        alert(
            "No student data available!"
        );

        return;

    }


    if (
        typeof window.jspdf === "undefined"
    ) {

        alert(
            "PDF library is not loaded. Please check your internet connection and refresh the page."
        );

        return;

    }


    const { jsPDF } =
        window.jspdf;


    const doc =
        new jsPDF();


    doc.setFontSize(18);

    doc.text(
        "STUDENT MANAGEMENT SYSTEM",
        105,
        15,
        {
            align: "center"
        }
    );


    doc.setFontSize(14);

    doc.text(
        "Student Report",
        105,
        24,
        {
            align: "center"
        }
    );


    const today =
        new Date().toLocaleDateString();


    doc.setFontSize(10);

    doc.text(
        "Report Date: " + today,
        14,
        33
    );


    doc.text(
        "Total Students: " + students.length,
        14,
        40
    );


    const tableData =
        students.map(function(student, index) {

            return [

                index + 1,

                student.name || "",

                student.roll || "",

                student.course || "",

                student.email || "",

                student.phone || "",

                student.marks ?? "",

                student.percentage || "",

                student.grade || "",

                student.result || ""

            ];

        });


    if (typeof doc.autoTable === "function") {

        doc.autoTable({

            startY: 47,

            head: [[

                "S.No",

                "Name",

                "Roll No",

                "Course",

                "Email",

                "Phone",

                "Marks",

                "Percentage",

                "Grade",

                "Result"

            ]],

            body: tableData,

            theme: "grid",

            styles: {

                fontSize: 7,

                cellPadding: 2

            },

            headStyles: {

                fontSize: 7

            },

            margin: {

                left: 8,

                right: 8

            }

        });

    }


    const passed =
        students.filter(function(student) {

            return Number(student.marks) >= 40;

        }).length;


    const failed =
        students.length - passed;


    const totalMarks =
        students.reduce(
            function(total, student) {

                return total +
                    Number(student.marks);

            },
            0
        );


    const average =
        students.length > 0
            ? totalMarks / students.length
            : 0;


    const finalY =
        doc.lastAutoTable
            ? doc.lastAutoTable.finalY + 12
            : 60;


    doc.setFontSize(11);

    doc.text(
        "Report Summary",
        14,
        finalY
    );


    doc.setFontSize(9);

    doc.text(
        "Passed Students: " + passed,
        14,
        finalY + 8
    );


    doc.text(
        "Failed Students: " + failed,
        14,
        finalY + 15
    );


    doc.text(
        "Average Marks: " +
        average.toFixed(2),
        14,
        finalY + 22
    );


    doc.save(
        "Student_Report.pdf"
    );

}


// ==================================================
// EDIT STUDENT
// ==================================================

function editStudent(index) {

    const student =
        students[index];


    if (!student) {
        return;
    }


    document.getElementById("name").value =
        student.name || "";


    document.getElementById("roll").value =
        student.roll || "";


    document.getElementById("course").value =
        student.course || "";


    document.getElementById("email").value =
        student.email || "";


    document.getElementById("phone").value =
        student.phone || "";


    document.getElementById("marks").value =
        student.marks ?? "";


    editIndex = index;


    const submitButton =
        document.getElementById("submitButton");


    if (submitButton) {

        submitButton.innerText =
            "Update Student";

    }


    document.getElementById(
        "studentForm"
    ).scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


// ==================================================
// DELETE STUDENT
// ==================================================

function deleteStudent(index) {

    const student =
        students[index];


    if (!student) {
        return;
    }


    const confirmDelete =
        confirm(
            "Are you sure you want to delete " +
            student.name +
            "?"
        );


    if (!confirmDelete) {
        return;
    }


    students.splice(index, 1);


    saveStudents();

    displayStudents();

    updateDashboard();

}


// ==================================================
// CLEAR ALL STUDENTS
// ==================================================

function clearAllStudents() {

    if (students.length === 0) {

        alert(
            "There are no students to delete."
        );

        return;

    }


    const confirmClear =
        confirm(
            "Are you sure you want to delete ALL students?"
        );


    if (!confirmClear) {
        return;
    }


    students = [];


    saveStudents();

    displayStudents();

    updateDashboard();


    alert(
        "All student records have been deleted."
    );

}


// ==================================================
// SEARCH STUDENT
// ==================================================

function searchStudent() {

    const searchInput =
        document.getElementById(
            "searchStudent"
        );


    if (!searchInput) {
        return;
    }


    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();


    const filteredStudents =
        students.filter(function(student) {

            const name =
                String(student.name || "")
                    .toLowerCase();

            const roll =
                String(student.roll || "")
                    .toLowerCase();


            return (
                name.includes(searchText) ||
                roll.includes(searchText)
            );

        });


    displayStudents(
        filteredStudents
    );

}


// ==================================================
// FILTER BY COURSE
// ==================================================

function filterByCourse() {

    const courseFilter =
        document.getElementById(
            "courseFilter"
        );


    if (!courseFilter) {
        return;
    }


    const filter =
        courseFilter.value;


    if (filter === "ALL") {

        displayStudents();

        return;

    }


    const filteredStudents =
        students.filter(function(student) {

            return student.course === filter;

        });


    displayStudents(
        filteredStudents
    );

}


// ==================================================
// FILTER BY RESULT
// ==================================================

function filterByResult() {

    const resultFilter =
        document.getElementById(
            "resultFilter"
        );


    if (!resultFilter) {
        return;
    }


    const filter =
        resultFilter.value;


    if (filter === "ALL") {

        displayStudents();

        return;

    }


    const filteredStudents =
        students.filter(function(student) {

            return student.result === filter;

        });


    displayStudents(
        filteredStudents
    );

}


// ==================================================
// SORT STUDENTS
// ==================================================

function sortStudents() {

    const sortFilter =
        document.getElementById(
            "sortStudents"
        );


    if (!sortFilter) {
        return;
    }


    const sortValue =
        sortFilter.value;


    let sortedStudents =
        [...students];


    if (sortValue === "DEFAULT") {

        displayStudents();

        return;

    }


    if (sortValue === "nameAsc") {

        sortedStudents.sort(
            function(a, b) {

                return String(a.name || "")
                    .toLowerCase()
                    .localeCompare(
                        String(b.name || "")
                            .toLowerCase()
                    );

            }
        );

    }


    else if (sortValue === "nameDesc") {

        sortedStudents.sort(
            function(a, b) {

                return String(b.name || "")
                    .toLowerCase()
                    .localeCompare(
                        String(a.name || "")
                            .toLowerCase()
                    );

            }
        );

    }


    else if (sortValue === "marksHigh") {

        sortedStudents.sort(
            function(a, b) {

                return Number(b.marks) -
                       Number(a.marks);

            }
        );

    }


    else if (sortValue === "marksLow") {

        sortedStudents.sort(
            function(a, b) {

                return Number(a.marks) -
                       Number(b.marks);

            }
        );

    }


    displayStudents(
        sortedStudents
    );

}


// ==================================================
// RESET ALL FILTERS
// ==================================================

function resetStudentFilters() {

    const searchInput =
        document.getElementById(
            "searchStudent"
        );


    const courseFilter =
        document.getElementById(
            "courseFilter"
        );


    const resultFilter =
        document.getElementById(
            "resultFilter"
        );


    const sortFilter =
        document.getElementById(
            "sortStudents"
        );


    if (searchInput) {

        searchInput.value = "";

    }


    if (courseFilter) {

        courseFilter.value = "ALL";

    }


    if (resultFilter) {

        resultFilter.value = "ALL";

    }


    if (sortFilter) {

        sortFilter.value = "DEFAULT";

    }


    displayStudents();

}


// ==================================================
// EXPORT STUDENTS - CSV
// ==================================================

function exportStudents() {

    if (students.length === 0) {

        alert(
            "No student data available for export."
        );

        return;

    }


    let csv =
        "Name,Roll Number,Course,Email,Phone,Marks,Percentage,Grade,Result\n";


    students.forEach(function(student) {

        csv +=

            `"${student.name || ""}",` +

            `"${student.roll || ""}",` +

            `"${student.course || ""}",` +

            `"${student.email || ""}",` +

            `"${student.phone || ""}",` +

            `"${student.marks ?? ""}",` +

            `"${student.percentage || ""}",` +

            `"${student.grade || ""}",` +

            `"${student.result || ""}"\n`;

    });


    const blob =
        new Blob(
            [csv],
            {
                type: "text/csv;charset=utf-8;"
            }
        );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href = url;

    link.download =
        "student_records.csv";


    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);


    URL.revokeObjectURL(url);

}


// ==================================================
// PRINT STUDENTS
// ==================================================

function printStudents() {

    window.print();

}


// ==================================================
// RESULT CHART - PROFESSIONAL VERSION
// ==================================================

function drawResultChart() {

    const canvas =
        document.getElementById(
            "resultChart"
        );


    if (!canvas) {
        return;
    }


    const ctx =
        canvas.getContext("2d");


    const passed =
        students.filter(function(student) {

            return Number(student.marks) >= 40;

        }).length;


    const failed =
        students.filter(function(student) {

            return Number(student.marks) < 40;

        }).length;


    const values = [
        passed,
        failed
    ];


    const labels = [
        "Passed",
        "Failed"
    ];


    const width =
        canvas.width;


    const height =
        canvas.height;


    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    // --------------------------------------------------
    // BACKGROUND
    // --------------------------------------------------

    ctx.fillStyle =
        "#ffffff";

    ctx.fillRect(
        0,
        0,
        width,
        height
    );


    // --------------------------------------------------
    // CHART SETTINGS
    // --------------------------------------------------

    const left =
        80;

    const bottom =
        height - 60;

    const chartHeight =
        height - 120;

    const barWidth =
        130;

    const gap =
        100;


    const maxValue =
        Math.max(...values, 1);


    // --------------------------------------------------
    // GRID LINES
    // --------------------------------------------------

    ctx.strokeStyle =
        "#e5e7eb";

    ctx.lineWidth =
        1;


    for (
        let i = 0;
        i <= 5;
        i++
    ) {

        const y =
            bottom -
            (chartHeight / 5) * i;


        ctx.beginPath();

        ctx.moveTo(
            left,
            y
        );

        ctx.lineTo(
            width - 50,
            y
        );

        ctx.stroke();


        ctx.fillStyle =
            "#64748b";

        ctx.font =
            "13px Arial";

        ctx.textAlign =
            "right";


        const value =
            Math.round(
                (maxValue / 5) * i
            );


        ctx.fillText(
            value,
            left - 10,
            y + 5
        );

    }


    // --------------------------------------------------
    // AXIS
    // --------------------------------------------------

    ctx.strokeStyle =
        "#334155";

    ctx.lineWidth =
        2;


    ctx.beginPath();

    ctx.moveTo(
        left,
        40
    );

    ctx.lineTo(
        left,
        bottom
    );

    ctx.lineTo(
        width - 50,
        bottom
    );

    ctx.stroke();


    // --------------------------------------------------
    // BARS
    // --------------------------------------------------

    values.forEach(
        function(value, index) {

            const barHeight =
                maxValue > 0
                    ? (value / maxValue) *
                      chartHeight
                    : 0;


            const x =
                index === 0
                    ? 180
                    : 410;


            const y =
                bottom -
                barHeight;


            // BAR

            ctx.fillStyle =
                index === 0
                    ? "#2563eb"
                    : "#ef4444";


            ctx.fillRect(
                x,
                y,
                barWidth,
                barHeight
            );


            // VALUE

            ctx.fillStyle =
                "#111827";

            ctx.font =
                "bold 18px Arial";

            ctx.textAlign =
                "center";


            ctx.fillText(
                value,
                x + barWidth / 2,
                y - 10
            );


            // LABEL

            ctx.font =
                "bold 16px Arial";


            ctx.fillText(
                labels[index],
                x + barWidth / 2,
                bottom + 30
            );

        }
    );

}


// ==================================================
// COURSE WISE CHART - PROFESSIONAL VERSION
// ==================================================

function drawCourseChart() {

    const canvas =
        document.getElementById(
            "courseChart"
        );


    if (!canvas) {
        return;
    }


    const ctx =
        canvas.getContext("2d");


    // --------------------------------------------------
    // ALL COURSES
    // --------------------------------------------------

    const courses = [

        {
            name: "CSE",
            value: students.filter(function(student) {
                return student.course === "B.TECH(CSE)";
            }).length
        },

        {
            name: "ECE",
            value: students.filter(function(student) {
                return student.course === "B.TECH(ECE)";
            }).length
        },

        {
            name: "ME",
            value: students.filter(function(student) {
                return student.course === "B.TECH(ME)";
            }).length
        },

        {
            name: "Civil",
            value: students.filter(function(student) {
                return student.course === "B.TECH(CIVIL)";
            }).length
        },

        {
            name: "EEE",
            value: students.filter(function(student) {
                return student.course === "B.TECH(EEE)";
            }).length
        },

        {
            name: "MCA",
            value: students.filter(function(student) {
                return student.course === "MCA";
            }).length
        },

        {
            name: "BCA",
            value: students.filter(function(student) {
                return student.course === "BCA";
            }).length
        }

    ];


    // --------------------------------------------------
    // CANVAS
    // --------------------------------------------------

    const width =
        canvas.width;

    const height =
        canvas.height;


    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    // --------------------------------------------------
    // BACKGROUND
    // --------------------------------------------------

    ctx.fillStyle =
        "#ffffff";

    ctx.fillRect(
        0,
        0,
        width,
        height
    );


    // --------------------------------------------------
    // SETTINGS
    // --------------------------------------------------

    const left =
        75;

    const bottom =
        height - 65;

    const top =
        45;

    const chartHeight =
        bottom - top;


    const chartWidth =
        width - 120;


    const maxValue =
        Math.max(
            ...courses.map(function(course) {
                return course.value;
            }),
            1
        );


    // --------------------------------------------------
    // GRID
    // --------------------------------------------------

    ctx.strokeStyle =
        "#e5e7eb";

    ctx.lineWidth =
        1;


    for (
        let i = 0;
        i <= 5;
        i++
    ) {

        const y =
            bottom -
            (chartHeight / 5) * i;


        ctx.beginPath();

        ctx.moveTo(
            left,
            y
        );

        ctx.lineTo(
            width - 30,
            y
        );

        ctx.stroke();


        ctx.fillStyle =
            "#64748b";

        ctx.font =
            "12px Arial";

        ctx.textAlign =
            "right";


        const value =
            Math.round(
                (maxValue / 5) * i
            );


        ctx.fillText(
            value,
            left - 10,
            y + 4
        );

    }


    // --------------------------------------------------
    // AXIS
    // --------------------------------------------------

    ctx.strokeStyle =
        "#334155";

    ctx.lineWidth =
        2;


    ctx.beginPath();

    ctx.moveTo(
        left,
        top
    );

    ctx.lineTo(
        left,
        bottom
    );

    ctx.lineTo(
        width - 30,
        bottom
    );

    ctx.stroke();


    // --------------------------------------------------
    // BARS
    // --------------------------------------------------

    const totalBars =
        courses.length;


    const availableWidth =
        chartWidth;


    const barWidth =
        Math.min(
            65,
            availableWidth /
            (totalBars * 1.6)
        );


    const space =
        availableWidth /
        totalBars;


    courses.forEach(
        function(course, index) {

            const value =
                course.value;


            const barHeight =
                (value / maxValue) *
                chartHeight;


            const x =
                left +
                index * space +
                (space - barWidth) / 2;


            const y =
                bottom -
                barHeight;


            // BAR

            ctx.fillStyle =
                "#2563eb";


            ctx.fillRect(
                x,
                y,
                barWidth,
                barHeight
            );


            // VALUE

            ctx.fillStyle =
                "#111827";

            ctx.font =
                "bold 15px Arial";

            ctx.textAlign =
                "center";


            ctx.fillText(
                value,
                x + barWidth / 2,
                y - 8
            );


            // COURSE NAME

            ctx.font =
                "bold 13px Arial";


            ctx.fillText(
                course.name,
                x + barWidth / 2,
                bottom + 25
            );

        }
    );

}


// ==================================================
// NAVIGATION
// ==================================================

function goToSection(sectionId) {

    const section =
        document.getElementById(
            sectionId
        );


    if (!section) {
        return;
    }


    section.scrollIntoView({

        behavior: "smooth",

        block: "start"

    });

}


// ==================================================
// PAGE LOAD
// ==================================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        displayStudents();

        updateDashboard();

    }
);


// ==================================================
// WINDOW RESIZE - REDRAW CHARTS
// ==================================================

window.addEventListener(
    "resize",
    function() {

        drawResultChart();

        drawCourseChart();

    }
);