document.addEventListener("DOMContentLoaded", function () {
    const studentsList = JSON.parse(localStorage.getItem("studentsList")) || [];
    const clickedClass = JSON.parse(localStorage.getItem("clickedClass"));
    const classInfo = clickedClass[0];
    const navChild01 = document.getElementById("nav-child01");
    const tbody = document.getElementById("tbody");
    const cancel = document.getElementById("cancel");
    const save = document.getElementById("save");

    // Tìm kiếm sinh viên
    const inputSearch = document.getElementById("input-search");

    inputSearch.addEventListener("input", function () {
        const filterText = inputSearch.value;
        displayStudents(filterText);
    });

    let studentScore = JSON.parse(localStorage.getItem("studentScore")) || [];
    const selectChoice = document.getElementById("select-choice");

    selectChoice.addEventListener("change", function () {
        const value = this.value;
        localStorage.setItem("selectChoiceScore", value);
        displayStudents(); // Cập nhật lại bảng khi chọn môn
    });

    save.onclick = function () {
        const grade = classInfo.grade;
        const section = classInfo.section;
        const classKey = `${grade}-${section}`;
        const selectedSubject = localStorage.getItem("selectChoiceScore");

        if (!selectedSubject || selectedSubject.trim() === "") {
            Swal.fire({
                title: "Vui lòng chọn môn học trước khi lưu!",
                icon: "warning"
            });
            return; // Không tiếp tục lưu nếu chưa chọn môn
        }

        const rows = document.querySelectorAll("#tbody tr");
        const students = [];

        rows.forEach((row) => {
            const name = row.children[1].textContent;
            const email = row.children[2].textContent;
            const grade = row.children[3].textContent;
            const section = row.children[4].textContent;
            const status = row.children[5].textContent.trim();
            const scoreInput = row.querySelector(".input-score");
            const score = scoreInput ? scoreInput.value : "";

            students.push({
                name,
                email,
                grade,
                section,
                status,
                score
            });
        });

        // Tìm hoặc tạo lớp
        let classEntry = studentScore.find(cls => cls.class === classKey);
        if (!classEntry) {
            classEntry = { class: classKey, subjects: [] };
            studentScore.push(classEntry);
        }

        if (!Array.isArray(classEntry.subjects)) {
            classEntry.subjects = [];
        }

        // Tìm hoặc tạo môn
        let subjectEntry = classEntry.subjects.find(sub => sub.name === selectedSubject);
        if (!subjectEntry) {
            subjectEntry = { name: selectedSubject, students: [] };
            classEntry.subjects.push(subjectEntry);
        }

        // Ghi đè danh sách học sinh và điểm
        subjectEntry.students = students;

        // Lưu lại vào localStorage
        localStorage.setItem("studentScore", JSON.stringify(studentScore));

        Swal.fire({
            title: "Lưu điểm thành công!",
            icon: "success"
        });
    };

    cancel.onclick = function () {
        window.location.href = "../../flow4/html/calendar-day-student.html";
    };

    function displayDate() {
        if (!classInfo) {
            navChild01.innerHTML = `<h3 style="color: red;">Không có thông tin lớp được chọn!</h3>`;
            return;
        }

        let html = `
            <div>
                <h3 style="font-size: 24px;">Bảng điểm: ${classInfo.grade}-${classInfo.section}</h3>
            </div>
        `;
        navChild01.innerHTML = html;
    }

    function displayStudents(filterText = "") {
        if (!classInfo) return;

        const selectedSubject = localStorage.getItem("selectChoiceScore") || "";

        const filteredStudents = studentsList.filter(student =>
            student.grade == classInfo.grade &&
            student.section === classInfo.section &&
            (student.name.toLowerCase().includes(filterText.toLowerCase()) ||
                student.email.toLowerCase().includes(filterText.toLowerCase()))
        );

        if (filteredStudents.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" style="text-align:center; padding: 1rem;">Không có học sinh nào khớp với tìm kiếm.</td></tr>`;
            return;
        }

        tbody.innerHTML = "";

        filteredStudents.forEach((student, index) => {
            const statusClass = student.status === "Active" ? "td-active" : "td-leave";
            let scoreValue = "";

            const classKey = `${student.grade}-${student.section}`;
            const classEntry = studentScore.find(cls => cls.class === classKey);
            if (classEntry) {
                const subjectEntry = classEntry.subjects.find(sub => sub.name === selectedSubject);
                if (subjectEntry) {
                    const matchedStudent = subjectEntry.students.find(s => s.email === student.email);
                    if (matchedStudent) {
                        scoreValue = matchedStudent.score || "";
                    }
                }
            }

            const html = `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.grade}</td>
                <td>${student.section}</td>
                <td><div class="${statusClass}">${student.status}</div></td>
                <td>${selectedSubject}</td>
                <td><input type="text" placeholder="Nhập điểm" class="input-score" value="${scoreValue}" style="font-weight: 600; font-size: 15px;"></td>
            </tr>
        `;
            tbody.innerHTML += html;
        });
    }

    // thêm môn học
    const containerAdd = document.getElementById("container-add");
    const btnAddSubject = document.getElementById("add-subjects");
    const btnCancel = document.getElementById("add-cancel");
    const btnSave = document.getElementById("add-save");
    const inputAddSubject = document.getElementById("input-add-subject");

    // Ẩn khung thêm ngay từ đầu
    containerAdd.style.display = "none";

    // Sự kiện hiển thị khung thêm môn học
    btnAddSubject.addEventListener("click", function () {
        containerAdd.style.display = "flex";
    });

    // Sự kiện ẩn khung khi bấm huỷ
    btnCancel.addEventListener("click", function () {
        containerAdd.style.display = "none";
    });

    // (Tuỳ chọn) Sự kiện khi bấm nút lưu
    btnSave.addEventListener("click", function () {
        const subjectName = inputAddSubject.value.trim();

        if (subjectName === "") {
            Swal.fire({
                icon: "warning",
                title: "Thiếu thông tin",
                text: "Vui lòng nhập tên môn học!"
            });
        } else {
            // Thêm vào danh sách lưu trữ chuỗi cách nhau bởi dấu phẩy
            const existing = localStorage.getItem("subject");
            const updated = existing ? existing + "," + subjectName : subjectName;
            localStorage.setItem("subject", updated);

            Swal.fire({
                icon: "success",
                title: "Đã lưu",
                text: `Môn học "${subjectName}" đã được thêm!`,
                timer: 1500,
                showConfirmButton: false
            });

            // Cập nhật vào select ngay
            const option = document.createElement("option");
            option.value = subjectName;
            option.textContent = subjectName;
            selectChoice.appendChild(option);

            containerAdd.style.display = "none";
            inputAddSubject.value = "";
        }
    });

    function displaySubject() {
        const storedSubjects = localStorage.getItem("subject");

        if (storedSubjects) {
            const subjectsArray = storedSubjects.split(",");
            subjectsArray.forEach(subject => {
                const option = document.createElement("option");
                option.value = subject;
                option.textContent = subject;
                selectChoice.appendChild(option);
            });
        }
    }


    window.onload = function () {
        displayDate();
        displayStudents();
        displaySubject();
    };
});
