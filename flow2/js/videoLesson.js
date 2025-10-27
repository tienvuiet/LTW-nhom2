document.addEventListener('DOMContentLoaded', () => {
    // Tải YouTube API
    function loadYouTubeAPI() {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
    }
    loadYouTubeAPI();

    // Hàm chuyển URL YouTube sang dạng nhúng
    function convertToEmbedUrl(watchUrl) {
        const videoId = watchUrl.split('v=')[1]?.split('&')[0];
        if (!videoId) {
            console.error('Không thể trích xuất video ID từ URL:', watchUrl);
            return null;
        }
        return `https://www.youtube.com/embed/${videoId}`;
    }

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

    // Kiểm tra xem bài học có tồn tại và có videoLesson không
    let videoUrl;
    if (!targetLesson || !targetLesson.videoLesson || targetLesson.videoLesson.length === 0) {
        console.error('Không tìm thấy bài học hoặc videoLesson với idLesson:', lessonId, lessons);
        Swal.fire({
            icon: 'warning',
            title: 'Cảnh báo',
            text: 'Không tìm thấy video bài học. Sử dụng video dự phòng!',
        });
        videoUrl = 'https://www.youtube.com/watch?v=N5HxbW_OcJI'; // URL dự phòng từ log
    } else {
        const targetVideoLesson = targetLesson.videoLesson[0];
        if (!targetVideoLesson.urlVideoLesson) {
            console.error('urlVideoLesson không tồn tại trong videoLesson:', targetVideoLesson);
            Swal.fire({
                icon: 'error',
                title: 'Lỗi',
                text: 'Không tìm thấy URL video. Sử dụng video dự phòng!',
            });
            videoUrl = 'https://www.youtube.com/watch?v=N5HxbW_OcJI';
        } else {
            videoUrl = targetVideoLesson.urlVideoLesson;
        }
    }

    // Chuyển URL sang dạng nhúng
    const embedUrl = convertToEmbedUrl(videoUrl);
    if (!embedUrl) {
        console.error('Không thể tạo embed URL từ:', videoUrl);
        Swal.fire({
            icon: 'error',
            title: 'Lỗi',
            text: 'URL video không hợp lệ!',
        });
        return;
    }

    // Tìm phần tử videoContainer
    const videoContainer = document.querySelector('.videoContainer');
    if (!videoContainer) {
        console.error('Không tìm thấy phần tử .videoContainer');
        Swal.fire({
            icon: 'error',
            title: 'Lỗi',
            text: 'Giao diện video không tải được!',
        });
        return;
    }

    // Tạo HTML cho iframe và overlay
    const videoHtml = `
        <iframe width="1076" height="605" src="${embedUrl}"
            title="YouTube video player" frameborder="0"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen id="linkVideoLesson"></iframe>
        <div class="overlay">
            <div class="rewindVideo">
                <div class="rewindVideo2">
                    <div>
                        <img src="../../asset/Featured icon.png" alt="" id="errol">
                    </div>
                    <b>Bạn không thể tua nhanh video !</b>
                    <p>Bạn cần hoàn thành việc xem bài giảng ở lần đầu tiên</p>
                    <div class="errolRewindVideo">
                        <img src="../../asset/Button (2).png" alt="" class="closeBtn">
                        <img src="../../asset/xemTiep.png" alt="" class="continueBtn">
                    </div>
                </div>
            </div>
        </div>
    `;

    // Chèn HTML vào videoContainer
    videoContainer.innerHTML = videoHtml;

    // Khởi tạo YouTube Player
    window.onYouTubeIframeAPIReady = () => {
        const iframe = document.getElementById('linkVideoLesson');
        if (iframe) {
            new YT.Player(iframe, {
                events: {
                    onReady: (event) => {
                        console.log('YouTube Player ready');
                    },
                    onError: (event) => {
                        console.error('YouTube Player error:', event.data);
                        Swal.fire({
                            icon: 'error',
                            title: 'Lỗi',
                            text: 'Không thể tải video YouTube! Vui lòng kiểm tra kết nối hoặc trình chặn quảng cáo.',
                        });
                    }
                }
            });
        }
    };
});