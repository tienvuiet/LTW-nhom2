// Load dữ liệu
let studentList = JSON.parse(localStorage.getItem("studentsList")) || [];
let data = JSON.parse(localStorage.getItem("clickedStudentId"));

const inputSearch = document.getElementById("inputSearch");
const containerSection = document.getElementById("container-section");

// Hàm hiển thị chi tiết sinh viên
function displayStudentDetail(studentId) {
    const student = studentList.find(item => item.id === studentId);
    if (!student) {
        containerSection.innerHTML = "<p>Không tìm thấy sinh viên.</p>";
        return;
    }

    let html = `
           <!-- thông tin sinh viên -->
                <div class="section-child01">
                    <img src="${student.avatar || '../../flow4/asset/avatar/avatar.jpg'}" alt="Student Avatar">
                    <div class="section-info">
                        <h3>${student.name}</h3>
                        <div class="student-id">Student ID: <span>STU${student.id}</span></div>

                        <div class="section-class">
                            <p class="class-child01">${student.grade}</p>
                            <p class="class-child02">${student.section}</p>
                        </div>
                    </div>
                </div>

                <!-- Phần thông số của sinh viên -->
                <div class="section-child02">
                    <div class="container-box-students">
                        <div class="child01-box">
                            <p class="overview">Attendance Rate</p>
                            <h2>50%</h2>
                            <p class="parameter">
                                <i class="fa-solid fa-arrow-up"></i>
                                <span>2.5% vs last month</span>
                            </p>
                        </div>

                        <i class="fa-solid fa-calendar" id="overview1"></i>
                    </div>

                    <div class="container-box-students">
                        <div class="child01-box">
                            <p class="overview">Average Score</p>
                            <h2>87,5</h2>
                            <p class="parameter">
                                <i class="fa-solid fa-arrow-up"></i>
                                <span>3.2 points</span>
                            </p>
                        </div>

                        <i class="fa-solid fa-star" id="overview2"></i>
                    </div>

                    <div class="container-box-students">
                        <div class="child01-box">
                            <p class="overview">Completed Tasks</p>
                            <h2>45/50</h2>
                            <p class="parameter2">90% completion rate</p>
                        </div>

                        <i class="fa-solid fa-list-check" id="overview3"></i>
                    </div>

                    <div class="container-box-students">
                        <div class="child01-box">
                            <p class="overview">Class Rank</p>
                            <h2>#5</h2>
                            <p class="parameter3">Top 10%</p>
                        </div>

                        <i class="fa-solid fa-ranking-star" id="overview4"></i>
                    </div>
                </div>

                <!-- Phần chủ đề -->
                <div class="section-child03">
                    <!-- Phần Current -->
                    <div class="content-section-3">
                        <ul class="container-ul">
                            <li class="content-title">Current Subjects</li>

                            <li class="content-li">
                                <div>
                                    <i class="fa-solid fa-flask" id="icon-li-1"></i>
                                    <p>Chemistry</p>
                                </div>

                                <span>92%</span>
                            </li>

                            <li class="content-li">
                                <div>
                                    <i class="fa-solid fa-calculator" id="icon-li-2"></i>
                                    <p>Mathematics</p>
                                </div>

                                <span>88%</span>
                            </li>

                            <li class="content-li">
                                <div>
                                    <i class="fa-solid fa-atom" id="icon-li-3"></i>
                                    <p>English</p>
                                </div>

                                <span>85%</span>
                            </li>

                            <li class="content-li">
                                <div>
                                    <i class="fa-solid fa-flask" id="icon-li-4"></i>
                                    <p>Physics</p>
                                </div>

                                <span>90%</span>
                            </li>

                        </ul>
                    </div>

                    <!-- Phần Attendance Overview -->
                    <div class="content-section-3">
                        <ul class="container-ul">
                            <li class="content-title">Attendance Overview</li>
                            <li>
                                <div class="content-li-right">
                                    <p>Present</p>
                                    <p>95%</p>
                                </div>

                                <div id="chart1">
                                    <div id="progress-bar1">
                                        <div class="progress-fill1" id="progressFill1"></div>
                                    </div>
                                </div>
                            </li>

                            <li>
                                <div class="content-li-right">
                                    <p>Present</p>
                                    <p>33%</p>
                                </div>

                                <div id="chart2">
                                    <div id="progress-bar2">
                                        <div class="progress-fill2" id="progressFill2"></div>
                                    </div>
                                </div>
                            </li>

                            <li>
                                <div class="content-li-right">
                                    <p>Present</p>
                                    <p>2%</p>
                                </div>

                                <div id="chart3">
                                    <div id="progress-bar3">
                                        <div class="progress-fill3" id="progressFill3"></div>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
    `;

    containerSection.innerHTML = html;
}

// Hiển thị sinh viên theo ID từ localStorage nếu có
if (data) {
    displayStudentDetail(data);
}

// Tìm kiếm sinh viên theo tên
inputSearch.addEventListener("input", function () {
    const keyword = this.value.trim().toLowerCase();
    const matchedStudent = studentList.find(student =>
        student.name.toLowerCase().includes(keyword)
    );

    if (matchedStudent) {
        displayStudentDetail(matchedStudent.id);
    } else {
        containerSection.innerHTML = "<p>Không tìm thấy sinh viên phù hợp.</p>";
    }
});
