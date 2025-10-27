document.addEventListener("DOMContentLoaded", function () {
    let studentsList = [];
    let filteredList = null; // null nghĩa là không có tìm kiếm hoặc lọc
    // Hàm load dữ liệu từ localStorage
    function getFromLocalStorage(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    }

    // Lấy dữ liệu khi mở trang
    const storedData = getFromLocalStorage("studentsList");
    if (storedData) {
        studentsList = storedData; // Sửa lỗi tên biến
    }

    // Id tự tăng
    let counterID = studentsList.length > 0
        ? Math.max(...studentsList.map(s => s.id)) + 1
        : 1;

    // ẩn form thêm
    const overlayToggle = document.getElementById("overlay-toggle");

    // Biến phân trang
    let currentPage = 1;
    let totalPerPage = 3;
    let totalPage = Math.ceil(studentsList.length / totalPerPage);

    // DOM phần tbody và phân trang
    const tbody = document.getElementById("tbody");
    const btnPrev = document.getElementById("btnPrev");
    const btnNext = document.getElementById("btnNext");
    const btnPages = document.querySelector(".btnPages");

    // Hàm tạo HTML cho 1 học sinh
    function renderStudentRow(item) {
        const statusClass = item.status === "Active" ? "td-active" : "td-leave";
        return `
        <tr data-id="${item.id}">
            <td>${item.id}</td>
            <td class="footer-name">
                <img src="${item.avatar || "../../flow4/asset/avatar/avatar.jpg"}">
                <p>${item.name}</p>
            </td>
            <td>${item.email}</td>
            <td>${item.grade}</td>
            <td>${item.section}</td>
            <td><div class="${statusClass}">${item.status}</div></td>
            <td>
                <button class="action-btn" data-id="${item.id}">
                    <i class="fa-solid fa-pen-to-square"></i>
                </button>
            </td>
        </tr>
    `;
    }

    // Hiển thị danh sách học sinh
    function displayStudentsList() {
        tbody.innerHTML = "";

        // Sử dụng filteredList nếu có lọc/tìm kiếm, nếu không thì dùng toàn bộ studentsList
        const listToDisplay = filteredList || studentsList;
        totalPage = Math.ceil(listToDisplay.length / totalPerPage);

        const startIndex = (currentPage - 1) * totalPerPage;
        const endIndex = startIndex + totalPerPage;
        const studentSlice = listToDisplay.slice(startIndex, endIndex);

        studentSlice.forEach(item => {
            tbody.innerHTML += renderStudentRow(item);
        });

        renderPage();
    }

    // Tạo nút phân trang
    function renderPage() {
        btnPages.innerHTML = "";

        // Lấy danh sách cần hiển thị (dựa vào filteredList hoặc studentsList)
        const listToDisplay = filteredList || studentsList;
        totalPage = Math.ceil(listToDisplay.length / totalPerPage);

        const maxVisible = 5;
        const half = Math.floor(maxVisible / 2);
        let start = Math.max(1, currentPage - half);
        let end = Math.min(totalPage, currentPage + half);

        if (end - start + 1 < maxVisible) {
            if (start === 1) {
                end = Math.min(totalPage, start + maxVisible - 1);
            } else if (end === totalPage) {
                start = Math.max(1, end - maxVisible + 1);
            }
        }

        // Tạo nút phân trang
        for (let i = start; i <= end; i++) {
            const btn = document.createElement("button");
            btn.textContent = i;
            btn.classList.add("btn-page");
            if (i === currentPage) btn.classList.add("active");

            btn.addEventListener("click", () => {
                currentPage = i;
                displayStudentsList();
            });

            btnPages.appendChild(btn);
        }

        // Cập nhật nút Prev/Next
        btnPrev.disabled = currentPage === 1;
        btnPrev.style.cursor = currentPage === 1 ? "default" : "pointer";
        btnNext.disabled = currentPage === totalPage;
        btnNext.style.cursor = currentPage === totalPage ? "default" : "pointer";
    }


    // Xử lý nút Prev/Next
    btnPrev.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            displayStudentsList();
        }
    });
    btnNext.addEventListener("click", () => {
        if (currentPage < totalPage) {
            currentPage++;
            displayStudentsList();
        }
    });

    // Xử lý form thêm học sinh
    document.getElementById('addStudentForm').addEventListener('submit', function (e) {
        e.preventDefault();

        let isValid = true;
        const errors = [];

        const name = document.getElementById("studentName").value.trim();
        const email = document.getElementById("studentEmail").value.trim();
        const password = document.getElementById("studentPassword").value.trim();
        const grade = document.getElementById("studentGrade").value.trim();
        const section = document.getElementById("studentSection").value.trim();
        if (!name) errors.push("Tên học sinh không được để trống");
        if (!email) errors.push("Email không được để trống");
        if (email && studentsList.some(s => s.email === email)) errors.push("Email đã tồn tại");
        if (!password) errors.push("Mật khẩu không được để trống");
        if (password && password.length < 8) errors.push("Mật khẩu phải có ít nhất 8 ký tự");
        if (!grade) errors.push("Vui lòng chọn lớp");
        if (!section) errors.push("Vui lòng chọn phân ban");

        isValid = errors.length === 0;

        if (!isValid) {
            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    icon: "error",
                    title: "Vui lòng kiểm tra lại thông tin",
                    html: errors.map(e => `- ${e}`).join('<br>')
                });
            }
            return;
        }

        const newStudent = {
            id: counterID++,
            avatar: "",
            name,
            email,
            password,
            grade: Number(grade),
            section,
            status: "Active"
        };

        studentsList.push(newStudent);
        localStorage.setItem("studentsList", JSON.stringify(studentsList));
        totalPage = Math.ceil(studentsList.length / totalPerPage);

        Swal?.fire({ title: "Thêm thành công", icon: "success" });
        overlayToggle.style.display = "none";
        this.reset();

        currentPage = totalPage;
        displayStudentsList();
    });

    // Hiển thị danh sách khi mở trang
    displayStudentsList();

    //*********************Sửa Thông tin Students***************************
    const overlayEdit = document.getElementById("edit-Form");
    const editForm = document.getElementById("editStudentForm");
    const cancelBtn = document.getElementById("edit-cancel");

    // Các input
    const editName = document.getElementById("editName");
    const editEmail = document.getElementById("editEmail");
    const editPassword = document.getElementById("editPassword");
    const editGrade = document.getElementById("editGrade");
    const editStatus = document.getElementById("editStatus");
    const editSection = document.getElementById("editSection");

    // Gán sự kiện click vào nút sửa (edit)
    document.addEventListener("click", function (e) {
        if (e.target.closest(".action-btn")) {
            const btn = e.target.closest(".action-btn");
            const studentId = btn.getAttribute("data-id");
            const student = studentsList.find(st => st.id == studentId);

            if (student) {
                // Gán dữ liệu vào form
                editName.value = student.name;
                editEmail.value = student.email;
                editPassword.value = student.password;
                editGrade.value = student.grade;
                editSection.value = student.section;
                // Mở form sửa
                overlayEdit.style.display = "flex";

                // Lưu ID để cập nhật
                editForm.setAttribute("data-id", student.id);
            }
        }
    });

    // Nút Cancel
    cancelBtn.addEventListener("click", () => {
        overlayEdit.style.display = "none";
        editForm.reset();
    });

    // Xử lý submit form update
    editForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const studentId = this.getAttribute("data-id");
        const index = studentsList.findIndex(st => st.id == studentId);

        // Kiểm tra mật khẩu
        const password = editPassword.value.trim();
        if (password === "" || password.length < 8) {
            Swal.fire({
                icon: "error",
                title: "Lỗi mật khẩu",
                text: "Mật khẩu không được để trống và phải từ 8 ký tự trở lên",
            });
            return;
        }
        if (index !== -1) {
            studentsList[index].name = editName.value;
            studentsList[index].email = editEmail.value;
            studentsList[index].password = editPassword.value;
            studentsList[index].grade = editGrade.value;
            studentsList[index].section = editSection.value;

            localStorage.setItem("studentsList", JSON.stringify(studentsList));
            Swal.fire({
                title: "Sửa thành công",
                icon: "success",
                draggable: true
            });
            overlayEdit.style.display = "none";
            renderPage(); // Cập nhật lại danh sách
            displayStudentsList();
        }
    });


    //********************* Phần tìm kiếm *********************
    const inputSearch = document.getElementById("input-search");
    const inputGrade = document.getElementById("input-grade");
    const inputSection = document.getElementById("input-section");

    inputSearch.addEventListener("input", function () {
        const keyword = this.value.trim().toLowerCase();
        currentPage = 1; // Reset về trang đầu
        tbody.innerHTML = "";

        if (!keyword) {
            filteredList = null; // Nếu không có từ khóa tìm kiếm, hiển thị lại toàn bộ
            totalPage = Math.ceil(studentsList.length / totalPerPage);
            displayStudentsList();
            return;
        }

        // Lọc danh sách học sinh theo tên
        filteredList = studentsList.filter(item =>
            item.name.toLowerCase().includes(keyword)
        );

        if (filteredList.length === 0) {
            tbody.innerHTML = `<p style="padding: 2rem; font-weight: bold">Sinh viên cần tìm không tồn tại!</p>`;
            btnPages.innerHTML = ""; // Xoá phân trang
            return;
        }

        // Tính vị trí phân trang
        totalPage = Math.ceil(filteredList.length / totalPerPage);
        displayStudentsList();
    });


    // Lọc Grade
    inputGrade.addEventListener("change", function () {
        filterStudents();
    });

    // Lọc Section
    inputSection.addEventListener("change", function () {
        filterStudents();
    });

    // Hàm lọc kết hợp các điều kiện
    function filterStudents() {
        const selectGrade = inputGrade.value;
        const selectSection = inputSection.value;
        const studentData = getFromLocalStorage("studentsList") || studentsList;

        // Áp dụng các điều kiện lọc
        filteredList = studentData.filter(item => {
            // Điều kiện lọc theo Grade
            const gradeMatch = selectGrade === "All Grades" || item.grade === parseInt(selectGrade);

            // Điều kiện lọc theo Section
            const sectionMatch = selectSection === "All Sections" || item.section === selectSection;

            // Kết hợp các điều kiện lọc (AND logic)
            return gradeMatch && sectionMatch;
        });

        // Reset về trang đầu tiên
        currentPage = 1;

        // Xử lý khi không có kết quả nào
        if (filteredList.length === 0) {
            // Tạo thông báo dựa vào các điều kiện lọc đã chọn
            let message = "Không tìm thấy học sinh";

            if (selectGrade !== "All Grades") {
                message += ` ở khối "${selectGrade}"`;
            }

            if (selectSection !== "All Sections") {
                if (selectGrade !== "All Grades") {
                    message += " và";
                }
                message += ` lớp "${selectSection}"`;
            }

            message += "!";

            tbody.innerHTML = `<tr><td colspan="7" style="padding: 2rem; font-weight: bold; text-align: center">${message}</td></tr>`;
            btnPages.innerHTML = "";
            return;
        }

        // Cập nhật phân trang và hiển thị danh sách
        totalPage = Math.ceil(filteredList.length / totalPerPage);
        displayStudentsList();
    }

    // Nút bấm update sinh viên
    document.getElementById("btnUpdateStudents").onclick = function () {
        Swal.fire({
            title: "Update thành công",
            icon: "success",
            draggable: true
        });
        localStorage.setItem("studentsListPresent", JSON.stringify(studentsList));
        const dataScore = localStorage.getItem("totalScore");
        localStorage.setItem("ScorePresent", dataScore);
    }


    // Nút bấm mở trang nhập Add Students
    document.getElementById("btn-add-students").onclick = function () {
        document.querySelector('.overlay').style.display = 'flex';
    }
    // Nút cancel
    document.getElementById('cancelBtn').addEventListener('click', function () {
        document.querySelector('.overlay').style.display = 'none';
    });

    // Ẩn Students Add
    overlayToggle.style.display = "none";
    displayStudentsList();
});