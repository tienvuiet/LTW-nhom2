// Dữ liệu khởi tạo
let courses = [
    {
        courseId: 1,
        courseName: "Tiếng Nhật Sơ Cấp",
        imgCourse: "https://honya.vn/uploads/images/nhung-khoa-hoc-tieng-nhat-nen-hoc-nhat-hien-nay-1.jpg",
    },
    {
        courseId: 2,
        courseName: "Tiếng Nhật N1",
        imgCourse: "https://honya.vn/uploads/images/nhung-khoa-hoc-tieng-nhat-nen-hoc-nhat-hien-nay-1.jpg",
    }
];

// Khởi tạo dữ liệu và render khi tải trang
document.addEventListener('DOMContentLoaded', () => {
    // Kiểm tra và khởi tạo dữ liệu trong localStorage nếu chưa có
    if (!localStorage.getItem('courses')) {
        localStorage.setItem('courses', JSON.stringify(courses));
    }
    renderCourses(); // Gọi hàm renderCourses để hiển thị dữ liệu khi tải trang

    // Xử lý tìm kiếm
    const searchInput = document.getElementById('searchCourse');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.trim();
            renderCourses(searchTerm);
        });
    }

    // Xử lý hiển thị form thêm khóa học
    const btnAddCourse = document.getElementById('btn-add-course');
    const overlay = document.getElementById('editForm');
    const formTitle = document.querySelector('.totalCourse h3');
    const form = document.getElementById('courseForm');
    const courseNameInput = document.getElementById('courseNameInput');
    const imgCourseInput = document.getElementById('imgCourse');
    const submitButton = form.querySelector('.add-btn');
    const cancelButton = document.getElementById('edit-cancel');

    if (btnAddCourse && overlay && form && cancelButton) {
        btnAddCourse.addEventListener('click', () => {
            // Cấu hình form để thêm khóa học
            formTitle.textContent = 'Thêm Khóa Học';
            courseNameInput.value = '';
            imgCourseInput.value = '';
            submitButton.textContent = 'Lưu';
            form.dataset.mode = 'add';
            overlay.style.display = 'flex'; // Hiển thị overlay
        });

        cancelButton.addEventListener('click', () => {
            overlay.style.display = 'none'; // Ẩn overlay khi nhấp Hủy
        });

        // Xử lý submit form
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const courseName = courseNameInput.value.trim();
            const imgCourse = imgCourseInput.value.trim();

            if (!courseName || !imgCourse) {
                Swal.fire({
                    icon: 'error',
                    title: 'Lỗi!',
                    text: 'Vui lòng điền đầy đủ thông tin.',
                    timer: 1500,
                    showConfirmButton: false
                });
                return;
            }

            let courses = JSON.parse(localStorage.getItem('courses')) || [];

            if (form.dataset.mode === 'add') {
                const newCourseId = courses.length > 0 ? Math.max(...courses.map(c => c.courseId)) + 1 : 1;
                const newCourse = {
                    courseId: newCourseId,
                    courseName: courseName,
                    imgCourse: imgCourse
                };
                courses.push(newCourse);

                Swal.fire({
                    icon: 'success',
                    title: 'Thành công!',
                    text: 'Khóa học đã được thêm.',
                    timer: 1500,
                    showConfirmButton: false
                });
            } else {
                const courseId = parseInt(form.dataset.courseId);
                courses = courses.map(c => {
                    if (c.courseId === courseId) {
                        return { ...c, courseName: courseName, imgCourse: imgCourse };
                    }
                    return c;
                });

                Swal.fire({
                    icon: 'success',
                    title: 'Thành công!',
                    text: 'Khóa học đã được cập nhật.',
                    timer: 1500,
                    showConfirmButton: false
                });
            }

            localStorage.setItem('courses', JSON.stringify(courses));
            overlay.style.display = 'none';
            renderCourses();
        });
    }
});

// Hàm hiển thị danh sách khóa học
function renderCourses(searchTerm = '') {
    const tbody = document.getElementById('tbody');
    if (!tbody) {
        console.error('Không tìm thấy tbody!');
        return;
    }

    let courses = JSON.parse(localStorage.getItem('courses')) || [];

    // Lọc khóa học theo từ khóa tìm kiếm
    if (searchTerm) {
        courses = courses.filter(course =>
            course.courseName.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }

    tbody.innerHTML = '';
    courses.forEach(course => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${course.courseId}</td>
            <td>${course.courseName}</td>
            <td class="actionsCourse">
                <button class="action-btn" onclick="editCourse(${course.courseId})"><i class="fa-solid fa-pen-to-square"></i></button>
                <button class="btn-delete" onclick="deleteCourse(${course.courseId})"><i class="fa-solid fa-trash"></i></button>
                <a href="../html/courseDetailManagement.html?courseId=${course.courseId}"><button class="courseDetails"><i class="fa-solid fa-list"></i></button></a>
            </td>
        `;
        tbody.appendChild(row);
    });
}

// Hàm xóa khóa học
function deleteCourse(courseId) {
    Swal.fire({
        title: 'Bạn có chắc chắn?',
        text: 'Khóa học sẽ bị xóa vĩnh viễn!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Xóa',
        cancelButtonText: 'Hủy'
    }).then((result) => {
        if (result.isConfirmed) {
            let courses = JSON.parse(localStorage.getItem('courses')) || [];
            courses = courses.filter(course => course.courseId !== courseId);
            localStorage.setItem('courses', JSON.stringify(courses));

            // Xóa các bài học liên quan trong lessons (tùy chọn, nếu cần)
            let lessons = JSON.parse(localStorage.getItem('lessons')) || [];
            lessons = lessons.filter(lesson => lesson.idCourseLesson !== courseId);
            localStorage.setItem('lessons', JSON.stringify(lessons));

            Swal.fire({
                icon: 'success',
                title: 'Đã xóa!',
                text: 'Khóa học và các bài học liên quan đã được xóa.',
                timer: 1500,
                showConfirmButton: false
            });

            renderCourses();
        }
    });
}

// Hàm chỉnh sửa khóa học
function editCourse(courseId) {
    const courses = JSON.parse(localStorage.getItem('courses')) || [];
    const course = courses.find(c => c.courseId === courseId);

    if (course) {
        const overlay = document.getElementById('editForm');
        const formTitle = document.querySelector('.totalCourse h3');
        const courseNameInput = document.getElementById('courseNameInput');
        const imgCourseInput = document.getElementById('imgCourse');
        const submitButton = document.querySelector('.add-btn');
        const form = document.getElementById('courseForm');

        formTitle.textContent = 'Chỉnh Sửa Khóa Học';
        courseNameInput.value = course.courseName;
        imgCourseInput.value = course.imgCourse;
        submitButton.textContent = 'Cập Nhật';
        form.dataset.mode = 'edit';
        form.dataset.courseId = courseId;
        overlay.style.display = 'flex';
    }
}