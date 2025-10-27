document.addEventListener('DOMContentLoaded', () => {
    // Lấy courseId từ URL
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get('courseId'));

    // Kiểm tra courseId hợp lệ
    if (isNaN(courseId)) {
        console.error('courseId không hợp lệ:', courseId);
        Swal.fire({
            icon: 'error',
            title: 'Lỗi',
            text: 'Không tìm thấy ID khóa học. Vui lòng thử lại!',
        });
        return;
    }

    // Hàm tải dữ liệu từ localStorage
    function loadFromLocalStorage(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : [];
        } catch (error) {
            console.error(`Lỗi khi parse ${key} từ localStorage:`, error);
            return [];
        }
    }

    // Tải dữ liệu courses và lessons
    const courses = loadFromLocalStorage('courses');
    const lessons = loadFromLocalStorage('lessons');
    console.log('Dữ liệu courses:', courses);
    console.log('Dữ liệu lessons:', lessons);

    // Tìm khóa học tương ứng với courseId
    const course = courses.find(c => c.courseId === courseId);

    // Gán courseName vào các phần tử HTML
    if (course) {
        const titleElements = [
            document.getElementById('aTitleChangeCoursePage'),
            document.getElementById('titleChangeCoursePage')
        ];
        titleElements.forEach(el => {
            if (el) el.textContent = course.courseName;
        });
    } else {
        console.error('Không tìm thấy khóa học với courseId:', courseId);
        Swal.fire({
            icon: 'error',
            title: 'Lỗi',
            text: 'Không tìm thấy khóa học. Vui lòng thử lại!',
        });
        return;
    }

    // Lọc các bài học liên quan đến courseId
    const relatedLessons = lessons.filter(lesson => lesson.idCourseLesson === courseId);
    console.log('Related lessons:', relatedLessons);

    // Tìm phần tử chứa danh sách bài học
    const postContainer = document.querySelector('.post');
    if (!postContainer) {
        console.error('Không tìm thấy phần tử .post');
        Swal.fire({
            icon: 'error',
            title: 'Lỗi',
            text: 'Giao diện không tải đúng. Vui lòng thử lại!',
        });
        return;
    }

    // Xóa nội dung hiện tại
    postContainer.innerHTML = '';

    // Hiển thị danh sách bài học
    relatedLessons.forEach(lesson => {
        // Tính số video, audio, bài test và slide
        const videoCount = lesson.videoLesson ? lesson.videoLesson.length : 0;
        const audioCount = lesson.audioLesson && lesson.audioLesson[0]?.questionAudioLesson 
            ? lesson.audioLesson[0].questionAudioLesson.length : 0;
        const testCount = lesson.testLesson && lesson.testLesson[0]?.questionTestLesson 
            ? lesson.testLesson[0].questionTestLesson.length : 0;
        const slideCount = lesson.slideLesson ? lesson.slideLesson.length : 0;

        // Tạo phần tử bài học
        const lessonElement = document.createElement('div');
        lessonElement.className = 'component';
        lessonElement.innerHTML = `
            <p id="titleHeaderComponent">${course.courseName}</p>
            <h3 id="titleHeaderComponent2">${lesson.nameLesson}</h3>
            <div>
                <p>${videoCount} videos <img src="../asset/Ellipse 1 (1).png" alt=""> 
                ${audioCount} audio <img src="../asset/Ellipse 1 (1).png" alt=""> 
                ${slideCount} slides <img src="../asset/Ellipse 1 (1).png" alt=""> 
                <span id="numberOfMinutes">${lesson.totalMinutes} phút</span> <img src="../asset/Ellipse 1 (1).png" alt=""> 
                ${testCount} bài Test</p>
            </div>
            <div class="progress">
                <div class="unfinished">
                    <div class="finished" style="width: ${lesson.progressLesson}%"></div>
                </div>
                <p>${lesson.progressLesson}% Hoàn thành</p>
            </div>
        `;

        // Thêm sự kiện click để lưu idLesson và chuyển hướng
        lessonElement.addEventListener('click', () => {
            localStorage.setItem('idLesson', lesson.idLesson);
            console.log('Nhấn vào lesson:', lesson.idLesson);
            console.log('Nội dung lesson:', { 
                videoLesson: lesson.videoLesson, 
                slideLesson: lesson.slideLesson, 
                testLesson: lesson.testLesson, 
                audioLesson: lesson.audioLesson 
            });
            
            // Chuyển hướng dựa trên loại bài học, ưu tiên videoLesson
            if (lesson.videoLesson && lesson.videoLesson.length > 0) {
                console.log('Chuyển hướng đến videoLesson.html với lessonId:', lesson.idLesson);
                window.location.href = `../../flow2/pages/videoLesson/videoLesson.html?lessonId=${lesson.idLesson}`;
            } else if (lesson.slideLesson && lesson.slideLesson.length > 0) {
                console.log('Chuyển hướng đến slidePdfLesson.html với lessonId:', lesson.idLesson);
                window.location.href = `../../flow2/pages/slidePdfLesson/slidePdfLesson.html?lessonId=${lesson.idLesson}`;
            } else if (lesson.testLesson && lesson.testLesson.length > 0) {
                console.log('Chuyển hướng đến multipleChoice1.html với lessonId:', lesson.idLesson);
                window.location.href = `../../flow2/pages/multipleChoice1/multipleChoice1.html?lessonId=${lesson.idLesson}`;
            } else if (lesson.audioLesson && lesson.audioLesson.length > 0) {
                console.log('Chuyển hướng đến audioLesson.html với lessonId:', lesson.idLesson);
                window.location.href = `../../flow2/pages/audioLesson/audioLesson.html?lessonId=${lesson.idLesson}`;
            } else {
                console.error('Không có nội dung cho lesson:', lesson.idLesson);
                Swal.fire({
                    icon: 'info',
                    title: 'Không có nội dung',
                    text: 'Bài học này hiện không có video, slide, audio hoặc bài kiểm tra!',
                });
            }
        });

        postContainer.appendChild(lessonElement);
    });
});