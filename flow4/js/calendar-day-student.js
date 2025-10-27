document.addEventListener("DOMContentLoaded", function () {
    const classList = JSON.parse(localStorage.getItem("studentsList")) || [];
    const tbody = document.getElementById("tbody");
    const btnPrev = document.getElementById("btnPrev");
    const btnNext = document.getElementById("btnNext");
    let btnPages = document.querySelector(".btnPages");
    // khai báo phần lọc
    const selectChoice = document.getElementById("select-choice");
    selectChoice.addEventListener("change", function () {
        const value = this.value;
        // Lưu lựa chọn vào localStorage
        localStorage.setItem("selectedChoice", value);
        if(value === "Thông tin sinh viên"){
            window.location.href = "../../flow4/html/students.html";
        }
    });
    const inputGrade = document.getElementById("input-grade");
    const inputSection = document.getElementById("input-section");

    const saveClass = [];

    classList.forEach((item) => {
        const grade = item.grade;
        const section = item.section;
        const isExist = saveClass.some(c => c.grade === grade && c.section === section);
        if (!isExist) {
            saveClass.push({ grade, section });
        }
    });

    const totalPerPage = 5;
    let currentPage = 1;
    let totalPage = Math.ceil(saveClass.length / totalPerPage);
    let currentList = [...saveClass]; // danh sách hiện tại hiển thị

    function renderPage() {
        btnPages.innerHTML = "";
        const maxVisible = 5;
        const half = Math.floor(maxVisible / 2);
        totalPage = Math.ceil(currentList.length / totalPerPage);

        let start = Math.max(1, currentPage - half);
        let end = Math.min(totalPage, currentPage + half);

        if (end - start + 1 < maxVisible) {
            if (start === 1) {
                end = Math.min(totalPage, start + maxVisible - 1);
            } else if (end === totalPage) {
                start = Math.max(1, end - maxVisible + 1);
            }
        }

        for (let i = start; i <= end; i++) {
            const btn = document.createElement("button");
            btn.textContent = i;
            btn.classList.add("btn-page");
            if (i === currentPage) btn.classList.add("active");
            btn.addEventListener("click", () => {
                currentPage = i;
                displayClass();
            });
            btnPages.appendChild(btn);
        }

        btnPrev.disabled = currentPage === 1;
        btnPrev.style.cursor = currentPage === 1 ? "default" : "pointer";
        btnNext.disabled = currentPage === totalPage;
        btnNext.style.cursor = currentPage === totalPage ? "default" : "pointer";
    }

    btnPrev.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            displayClass();
        }
    });

    btnNext.addEventListener("click", () => {
        if (currentPage < totalPage) {
            currentPage++;
            displayClass();
        }
    });

    function displayClass(list = currentList) {
        const startIndex = (currentPage - 1) * totalPerPage;
        const endIndex = startIndex + totalPerPage;
        const pageData = list.slice(startIndex, endIndex);
        tbody.innerHTML = "";

        pageData.forEach((item, index) => {
            const globalIndex = startIndex + index + 1;
            const html = `
                <td>${globalIndex}</td>
                <td>Grade ${item.grade}</td>
                <td>${item.section}</td>
                <td>
                    <button class="action-btn" data-id="${item.grade}-${item.section}">
                        <i class="fa-solid fa-list"></i>
                    </button>
                </td>
            `;
            tbody.innerHTML += `<tr>${html}</tr>`;
        });

        renderPage();
        localStorage.setItem("totalClass", JSON.stringify(saveClass));
    }

    document.addEventListener("click", function (btn) {
        const btnclick = btn.target.closest(".action-btn");
        if (btnclick) {
            const listID = btnclick.getAttribute("data-id");
            const [grade, section] = listID.split("-");
            const classFilter = saveClass.filter((item) => item.grade == grade && item.section === section);
            if (classFilter.length > 0) {
                localStorage.setItem("clickedClass", JSON.stringify(classFilter));

                const check = localStorage.getItem("selectedChoice"); // KHÔNG parse

                if (check === "Điểm danh") {
                    // Chuyển đến trang điểm danh
                    window.location.href = "../../flow4/html/calendar-day-student-Management.html";
                } else if (check === "Bảng điểm") {
                    // Chuyển đến trang bảng điểm
                    window.location.href = "../../flow4/html/point.html";
                } else {
                    Swal.fire({
                        icon: "error",
                        title: "Kiểm tra lại",
                        text: "Kiểm tra lại lựa chọn của bạn!",
                    });
                }
            }
        }
    });

    inputGrade.addEventListener("change", filterStudents);
    inputSection.addEventListener("change", filterStudents);

    function filterStudents() {
        const selectGrade = inputGrade.value;
        const selectSection = inputSection.value;

        currentList = saveClass.filter(item => {
            const gradeMatch = selectGrade === "All Grades" || item.grade === parseInt(selectGrade);
            const sectionMatch = selectSection === "All Sections" || item.section === selectSection;
            return gradeMatch && sectionMatch;
        });

        currentPage = 1;

        if (currentList.length === 0) {
            let message = "Không tìm thấy học sinh";
            if (selectGrade !== "All Grades") message += ` ở khối "${selectGrade}"`;
            if (selectSection !== "All Sections") {
                if (selectGrade !== "All Grades") message += " và";
                message += ` lớp "${selectSection}"`;
            }
            message += "!";
            tbody.innerHTML = `<tr><td colspan="7" style="padding: 2rem; font-weight: bold; text-align: center">${message}</td></tr>`;
            btnPages.innerHTML = "";
            return;
        }

        displayClass();
    }

    window.onload = function () {
        displayClass();
    };
});