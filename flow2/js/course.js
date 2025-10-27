document.addEventListener('DOMContentLoaded', () => {
    // Hàm hiển thị danh sách khóa học
    function renderCourses() {
        const courseContainer = document.querySelector('.course');
        if (!courseContainer) {
            console.error('Không tìm thấy container .course!');
            return;
        }

        // Lấy dữ liệu từ localStorage
        const courses = JSON.parse(localStorage.getItem('courses')) || [];
        const lessons = JSON.parse(localStorage.getItem('lessons')) || [];

        // Xóa nội dung hiện tại
        courseContainer.innerHTML = '';

        // Duyệt qua danh sách khóa học
        courses.forEach(course => {
            // Đếm số bài học cho khóa học này
            const lessonCount = lessons.filter(lesson => lesson.idCourseLesson === course.courseId).length;

            // Tạo phần tử course_item
            const courseItem = document.createElement('div');
            courseItem.className = 'course_item';
            courseItem.innerHTML = `
                <div class="course_item_img">
                    <img src="${course.imgCourse || 'https://via.placeholder.com/346x168'}" alt="${course.courseName}" style="width: 346px; height: 168px;" class="imgCourse">
                    <div class="course_item_img_text">
                        <p>Khóa học</p>
                        <p class="nameCourse">${course.courseName}</p>
                    </div>
                </div>
                <div class="course_item_text">
                    <p>Khóa học</p>
                    <h3 class="nameCourse">${course.courseName}</h3>
                    <p class="numberLesson">${lessonCount} bài học</p>
                    <a href="../pages/courseDetail.html?courseId=${course.courseId}" class="course_item_text1"><img src="../asset/Button (3).png" alt=""></a>
                </div>
            `;


            const linkBtn = courseItem.querySelector('.course_item_text1');
            linkBtn.addEventListener('click', (e) => {
                localStorage.setItem('idCourseLesson', course.courseId);
            });
            // Thêm course_item vào container
            courseContainer.appendChild(courseItem);
        });
    }

    // Gọi hàm renderCourses khi trang tải
    renderCourses();
});