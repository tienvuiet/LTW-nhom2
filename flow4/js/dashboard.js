document.addEventListener("DOMContentLoaded", function () {
    // Lấy tổng số lớp học 
    let totalClassLength = JSON.parse(localStorage.getItem("totalClass")) || [];
    let totalClass = totalClassLength.length;
    // Lấy các ID học sinh cũ từ localStorage, nếu không có thì mặc định là mảng rỗng
    let studentsListPresent = JSON.parse(localStorage.getItem("studentsListPresent")) || [];

    // Lấy danh sách học sinh mới từ localStorage
    let studentList = JSON.parse(localStorage.getItem("studentsList")) || [];

    // Tổng số học sinh mới
    let totalStudent = studentList.length;

    // Lấy ID học sinh cũ và học sinh mới
    let presentIds = studentsListPresent.map(student => student.id);
    let newStudents = studentList.filter(student => !presentIds.includes(student.id));

    // Tính số học sinh cũ
    let presentLength = studentsListPresent.length;
    let newStudentsCount = newStudents.length;

    // Tính % thay đổi
    let percentChange = 0;
    if (presentLength > 0) {
        percentChange = (newStudentsCount / presentLength) * 100;
    }

    let score = 0;
    let scorePrensent = 0;
    let increasePercent = 0;
    const rawData = localStorage.getItem("studentScore");
    if (!rawData) {
        console.log("Chưa có dữ liệu studentScore");
    } else {
        const dataScore = JSON.parse(rawData);

        let totalScore = 0;
        let totalCount = 0;
        const maxScore = 10; // điểm tối đa giả sử

        dataScore.forEach(classItem => {
            classItem.subjects.forEach(subject => {
                subject.students.forEach(student => {
                    const score = Number(student.score);
                    if (!isNaN(score)) {
                        totalScore += score;
                        totalCount++;
                    }
                });
            });
        });

        if (totalCount === 0) {
            console.log("Không có điểm để tính trung bình");
        } else {
            const average = totalScore / totalCount;
            const averagePercent = (average / maxScore) * 100;

            // Lấy điểm phần trăm trước đó (điểm cũ)
            let previousPercent = localStorage.getItem("ScorePresent");
            previousPercent = previousPercent ? Number(previousPercent) : 0;

            // Tính % tăng
            if (previousPercent > 0) {
                increasePercent = ((averagePercent - previousPercent) / previousPercent) * 100;
            }

            score = averagePercent.toFixed(2);
            scorePrensent = increasePercent.toFixed(2);
        }
    }





    const containerParameter = document.getElementById("nav-students02");
    const tbody = document.getElementById("tbody");

    function displayParameter() {
        let html = `
         <!-- Total Students -->
                <div class="container-box-students">
                    <div class="child01-box">
                        <p class="overview" id="overview1">
                            <i class="fa-solid fa-people-group"></i>
                        </p>
                        <h3>${totalStudent}</h3>
                        <p class="parameter">
                            <i class="fa-solid fa-arrow-up"></i>
                            <span>${percentChange}% tăng</span>
                        </p>
                    </div>
                    <div class="child02-box">Tổng số học sinh</div>
                </div>

                <!-- Active Classes -->
                <div class="container-box-students">
                    <div class="child01-box">
                        <p class="overview" id="overview2">
                            <i class="fa-solid fa-chalkboard-user"></i>
                        </p>
                        <h3>${totalClass}</h3>
                    </div>
                    <div>Lớp học đang hoạt động</div>
                </div>
                <!-- Average Grade -->
                <div class="container-box-students">
                    <div class="child01-box">
                        <p class="overview" id="overview3"><i class="fas fa-graduation-cap"></i>
                        </p>
                        <h3>${score}%</h3>
                        <p class="parameter">
                            <i class="fa-solid fa-arrow-up"></i>
                            <span>${scorePrensent}% tăng</span>
                        </p>
                    </div>
                    <div>Điểm trung bình</div>
                </div>
        `;
        containerParameter.innerHTML = html;
    }
    displayParameter();

    //********************* Phân trang*********************
    let currentPage = 1;
    const totalPerPage = 3; // số học sinh mỗi trang
    let totalPage = Math.ceil(studentList.length / totalPerPage); // tổng số trang

    const btnPrev = document.getElementById("btnPrev");
    const btnNext = document.getElementById("btnNext");
    const btnPages = document.querySelector(".btnPages");

    // Tạo nút phân trang
    const renderPage = () => {
        btnPages.innerHTML = "";

        const maxVisible = 5;
        const halfBtn = Math.floor(maxVisible / 2);
        let startBtn = Math.max(1, currentPage - halfBtn);
        let endBtn = Math.min(totalPage, currentPage + halfBtn);

        if (endBtn - startBtn + 1 < maxVisible) {
            if (startBtn === 1) {
                endBtn = Math.min(totalPage, startBtn + maxVisible - 1);
            } else if (endBtn === totalPage) {
                startBtn = Math.max(1, endBtn - maxVisible + 1);
            }
        }

        for (let i = startBtn; i <= endBtn; i++) {
            const btnElement = document.createElement("button");
            btnElement.textContent = i;

            if (currentPage === i) {
                btnElement.classList.add("active");
            }

            btnElement.addEventListener("click", function () {
                currentPage = i;
                renderPage();
                displayTbody();
            });

            btnPages.appendChild(btnElement);
        }

        // Cập nhật trạng thái nút Prev
        if (currentPage === 1) {
            btnPrev.setAttribute("disabled", true);
            btnPrev.style.cursor = "default";
        } else {
            btnPrev.removeAttribute("disabled");
            btnPrev.style.cursor = "pointer";
        }


        // Cập nhật trạng thái nút Next
        if (currentPage === totalPage) {
            btnNext.setAttribute("disabled", true);
            btnNext.style.cursor = "default";
        } else {
            btnNext.removeAttribute("disabled");
            btnNext.style.cursor = "pointer";
        }

    };
    //*********************Sự kiện nút Next và Prev*********************
    btnNext.addEventListener("click", function () {
        if (currentPage < totalPage) {
            currentPage++;
            renderPage();
            displayTbody();
        }
    });

    btnPrev.addEventListener("click", function () {
        if (currentPage > 1) {
            currentPage--;
            renderPage();
            displayTbody();
        }
    });

    // Hiển thị danh sách học sinh trong trang hiện tại
    const displayTbody = () => {
        let html = '';
        const startIndex = (currentPage - 1) * totalPerPage;
        const endIndex = Math.min(startIndex + totalPerPage, studentList.length);

        for (let i = startIndex; i < endIndex; i++) {
            let item = studentList[i];
            const statusClass = item.status === "Active" ? "td-active" : "td-leave";
            html += `
            <tr>
                <td>#STU${item.id}</td>
                <td class="footer-name">
                    <img src="${item.avatar || "../../flow4/asset/avatar/avatar.jpg"}" alt="">
                    <p>${item.name}</p>
                </td>
                <td>${item.grade}</td>
                <td>${item.section}</td>
                <td><div class="${statusClass}">${item.status}</div></td>
                <td>
                    <a href="../../flow4/html/students_detail.html" data-id="${item.id}">Xem thông tin</a>
                </td>
            </tr>
        `;
        }
        tbody.innerHTML = html;

        // Gán sự kiện sau khi render
        const links = document.querySelectorAll('a[data-id]');
        links.forEach(link => {
            link.addEventListener('click', function () {
                const studentId = this.getAttribute('data-id');
                localStorage.setItem("clickedStudentId", JSON.stringify(Number(studentId)));
            });
        });
    };


    // Gán sự kiện click sau khi tbody đã được render
    const links = document.querySelectorAll('a[data-id]');
    links.forEach(link => {
        link.addEventListener('click', function () {
            const studentId = this.getAttribute('data-id');
            localStorage.setItem("clickedStudentId", JSON.stringify(Number(studentId)));
        });
    });


    let data = JSON.parse(localStorage.getItem("clickedStudentId")) || null;
    if (data) {
        displayTbody(data);
    }

    // Hiển thị lần đầu tiên
    renderPage();
    displayTbody();
});
