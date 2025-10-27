document.addEventListener('DOMContentLoaded', () => {
    // Lấy lessonId từ localStorage hoặc URL
    let lessonId = parseInt(localStorage.getItem('idLesson'));
    if (isNaN(lessonId)) {
        const urlParams = new URLSearchParams(window.location.search);
        lessonId = parseInt(urlParams.get('lessonId'));
    }

    // Kiểm tra lessonId hợp lệ
    if (isNaN(lessonId)) {
        console.error('Không tìm thấy hoặc lessonId không hợp lệ:', localStorage.getItem('idLesson'));
        Swal.fire({
            icon: 'error',
            title: 'Lỗi',
            text: 'ID bài học không hợp lệ!',
        });
        return;
    }

    // Tải dữ liệu lessons từ localStorage
    const lessons = JSON.parse(localStorage.getItem('lessons') || '[]');

    // Tìm bài học với idLesson khớp lessonId
    const targetLesson = lessons.find(lesson => lesson.idLesson === lessonId);

    // Kiểm tra xem bài học có tồn tại và có slideLesson không
    let slideUrl, slideDescription;
    if (!targetLesson || !targetLesson.slideLesson || targetLesson.slideLesson.length === 0) {
        console.error('Không tìm thấy bài học hoặc slideLesson với idLesson:', lessonId, lessons);
        Swal.fire({
            icon: 'warning',
            title: 'Cảnh báo',
            text: 'Không tìm thấy slide bài học. Sử dụng slide dự phòng!',
        });
        slideUrl = 'https://drive.google.com/file/d/1Lmw__KYH1yhaGALM2aBqRUCXEURthcRu/preview'; // URL dự phòng
        slideDescription = 'Chậm dãi, từ tốn hiểu nắm chắc kiến thức theo cách của bạn.'; // Mô tả dự phòng
    } else {
        const targetSlideLesson = targetLesson.slideLesson[0];
        if (!targetSlideLesson.urlSlideLesson || !targetSlideLesson.descriptionSlideLesson) {
            console.error('urlSlideLesson hoặc descriptionSlideLesson không tồn tại trong slideLesson:', targetSlideLesson);
            Swal.fire({
                icon: 'error',
                title: 'Lỗi',
                text: 'Không tìm thấy URL hoặc mô tả slide. Sử dụng slide dự phòng!',
            });
            slideUrl = 'https://drive.google.com/file/d/1Lmw__KYH1yhaGALM2aBqRUCXEURthcRu/preview';
            slideDescription = 'Chậm dãi, từ tốn hiểu nắm chắc kiến thức theo cách của bạn.';
        } else {
            slideUrl = targetSlideLesson.urlSlideLesson;
            slideDescription = targetSlideLesson.descriptionSlideLesson;
        }
    }

    // Tìm phần tử navVideo_left_text
    const navVideoLeftText = document.querySelector('.navVideo_left_text');
    if (!navVideoLeftText) {
        console.error('Không tìm thấy phần tử .navVideo_left_text');
        Swal.fire({
            icon: 'error',
            title: 'Lỗi',
            text: 'Giao diện slide không tải được!',
        });
        return;
    }

    // Cập nhật nội dung HTML cho navVideo_left_text
    navVideoLeftText.innerHTML = `
        <h3>Slide-PDF</h3>
        <p id="titlePdf">${slideDescription}</p>
    `;

    // Tìm phần tử iframe linkSrcPdf
    const linkSrcPdf = document.getElementById('linkSrcPdf');
    if (!linkSrcPdf) {
        console.error('Không tìm thấy phần tử #linkSrcPdf');
        Swal.fire({
            icon: 'error',
            title: 'Lỗi',
            text: 'Giao diện slide không tải được!',
        });
        return;
    }

    // Cập nhật src cho iframe
    linkSrcPdf.src = slideUrl;
});