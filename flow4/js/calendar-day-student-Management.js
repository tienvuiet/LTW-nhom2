document.addEventListener("DOMContentLoaded", function () {
    const studentsList = JSON.parse(localStorage.getItem("studentsList")) || [];
    const clickedClass = JSON.parse(localStorage.getItem("clickedClass"));
    const classInfo = clickedClass[0];
    const navChild01 = document.getElementById("nav-child01");
    const tbody = document.getElementById("tbody");

    // Nút cancel và save
    const cancel = document.getElementById("cancel");
    const save = document.getElementById("save");
    let studentDay = JSON.parse(localStorage.getItem("studentDay")) || [];

    save.onclick = function () {
        const today = new Date();
        const dateStr = `Ngày ${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`; // Ví dụ: Ngày 14/5/2025

        const grade = classInfo.grade;
        const section = classInfo.section;
        const classKey = `${grade}-${section}`;

        const rows = document.querySelectorAll("#tbody tr");
        const students = [];

        rows.forEach((row, index) => {
            const name = row.children[1].textContent;
            const email = row.children[2].textContent;
            const grade = row.children[3].textContent;
            const section = row.children[4].textContent;
            const status = row.children[5].textContent.trim();
            const attendance = row.querySelector("select").value;

            students.push({
                name,
                email,
                grade,
                section,
                status,
                attendance
            });
        });

        // Kiểm tra xem đã có dữ liệu cho ngày này chưa
        let dayEntry = studentDay.find(entry => entry.date === dateStr);
        if (!dayEntry) {
            dayEntry = { date: dateStr, classes: [] };
            studentDay.push(dayEntry);
        }

        // Kiểm tra xem lớp này đã được thêm vào trong ngày chưa
        const classExists = dayEntry.classes.find(cls => cls.class === classKey);
        if (!classExists) {
            dayEntry.classes.push({
                class: classKey,
                students: students
            });
        } else {
            classExists.students = students;
        }

        // Lưu lại vào localStorage
        localStorage.setItem("studentDay", JSON.stringify(studentDay));

        Swal.fire({
            title: "Save thành công",
            icon: "success",
            draggable: true
        });
    };



    cancel.onclick = function () {
        window.location.href = "../../flow4/html/calendar-day-student.html";
    }
    function displayDate() {
        if (!classInfo) {
            navChild01.innerHTML = `<h3 style="color: red;">Không có thông tin lớp được chọn!</h3>`;
            return;
        }

        // Gán nội dung HTML trước
        let html = `
            <div>
                <h3 style="font-size: 24px;">Class: ${classInfo.grade}-${classInfo.section}</h3>
                <p id="current-date"></p>
            </div>
        `;
        navChild01.innerHTML = html;

        // Sau khi HTML đã render, mới truy cập phần tử và gán nội dung
        const date = new Date();
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        const formattedDate = `Ngày ${day}/${month}/${year}`;
        document.getElementById("current-date").textContent = formattedDate;
    }

    function displayStudents() {
        if (!classInfo) return;

        const filteredStudents = studentsList.filter(student =>
            student.grade == classInfo.grade && student.section === classInfo.section
        );

        if (filteredStudents.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding: 1rem;">Không có học sinh nào trong lớp này.</td></tr>`;
            return;
        }

        tbody.innerHTML = "";
        filteredStudents.forEach((student, index) => {
            const statusClass = student.status === "Active" ? "td-active" : "td-leave";
            const html = `
                <tr>
                    <td>${index + 1}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.grade}</td>
                    <td>${student.section}</td>
                    <td><div class="${statusClass}">${student.status}</div></td>
                    <td>
                        <select id="select-day">
                            <option value="Đi học đầy đủ">Đi học đầy đủ</option>
                            <option value="Đi học muộn">Đi học muộn</option>
                            <option value="Nghỉ học">Nghỉ học</option>
                        </select>
                    </td>
                </tr>
            `;
            tbody.innerHTML += html;
        });
    }

    // Gọi 2 hàm sau khi DOMContentLoaded
    window.onload = function () {
        displayDate();
        displayStudents();
    }
});
