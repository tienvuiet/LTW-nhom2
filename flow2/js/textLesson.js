// Chờ DOM được tải hoàn toàn
document.addEventListener('DOMContentLoaded', () => {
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

    // Lấy lessonId từ localStorage hoặc URL
    let lessonId = parseInt(localStorage.getItem('idLesson'));
    if (isNaN(lessonId)) {
        const urlParams = new URLSearchParams(window.location.search);
        lessonId = parseInt(urlParams.get('lessonId'));
    }

    // Kiểm tra lessonId hợp lệ
    if (isNaN(lessonId)) {
        console.error('lessonId không hợp lệ:', lessonId);
        Swal.fire({
            icon: 'error',
            title: 'Lỗi',
            text: 'Không tìm thấy ID bài học. Vui lòng thử lại!',
        });
        return;
    }

    // Tải dữ liệu lessons từ localStorage
    const lessons = loadFromLocalStorage('lessons');
    console.log('Dữ liệu lessons:', lessons);

    // Tìm bài học tương ứng với lessonId
    const targetLesson = lessons.find(lesson => lesson.idLesson === lessonId);

    // Kiểm tra bài học tồn tại và có contentTextLesson
    if (!targetLesson || !targetLesson.contentTextLesson || targetLesson.contentTextLesson.length === 0) {
        console.error('Không tìm thấy bài học hoặc contentTextLesson với lessonId:', lessonId);
        Swal.fire({
            icon: 'warning',
            title: 'Cảnh báo',
            text: 'Không tìm thấy nội dung văn bản cho bài học này!',
        });
        return;
    }

    // Tìm phần tử myList
    const myListContainer = document.querySelector('.myList');
    if (!myListContainer) {
        console.error('Không tìm thấy phần tử .myList');
        Swal.fire({
            icon: 'error',
            title: 'Lỗi',
            text: 'Giao diện không tải đúng. Vui lòng thử lại!',
        });
        return;
    }

    // Xóa nội dung hiện tại của myList
    myListContainer.innerHTML = '';

    // Chèn trực tiếp nội dung contentTextLesson vào myList
    myListContainer.innerHTML = targetLesson.contentTextLesson
        .map(content => content.contentTextLesson)
        .join('');
});