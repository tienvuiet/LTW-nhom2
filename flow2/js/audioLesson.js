document.addEventListener('DOMContentLoaded', () => {
    // Lấy lessonId từ localStorage
    const lessonId = parseInt(localStorage.getItem('idLesson'));

    // Kiểm tra lessonId hợp lệ
    if (isNaN(lessonId)) {
        console.error('Không tìm thấy hoặc lessonId không hợp lệ trong localStorage:', localStorage.getItem('idLesson'));
        return;
    }

    // Hàm tải dữ liệu từ localStorage
    function loadFromLocalStorage(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    }

    // Tải dữ liệu lessons
    const lessons = loadFromLocalStorage('lessons');

    // Tìm bài học với idLesson khớp lessonId
    const targetLesson = lessons.find(lesson => lesson.idLesson === lessonId);

    // Kiểm tra xem bài học có tồn tại không
    if (!targetLesson || !targetLesson.audioLesson || targetLesson.audioLesson.length === 0) {
        console.error('Không tìm thấy bài học hoặc audioLesson với idLesson:', lessonId);
        return;
    }

    // Lấy audioLesson đầu tiên
    const targetAudioLesson = targetLesson.audioLesson[0];
    const questions = targetAudioLesson.questionAudioLesson;
    const totalQuestions = questions.length;

    // Tìm phần tử chứa câu hỏi
    const textListenContainer = document.querySelector('.textListen');
    if (!textListenContainer) {
        console.error('Không tìm thấy phần tử .textListen');
        return;
    }

    // Biến theo dõi trạng thái
    let currentQuestionIndex = 0;
    let score = 0;

    // Lấy các phần tử cần thao tác
    const audioCorrect = document.querySelector('.audioCorrect');
    const audioFalse = document.querySelector('.audioFalse');
    const functionListen = document.querySelector('.functionListen');
    const explain = document.querySelector('.explain');
    const answerExplain = document.getElementById('answerExpain');

    // Hàm hiển thị câu hỏi hiện tại
    function renderQuestion(index) {
        const question = questions[index];

        // Cập nhật nội dung trong .textListen
        textListenContainer.innerHTML = `
            <p class="numberSentence">Câu <span id="numberQuestion">${question.idOrderAudio}</span>/<span id="numberQuestion2">${totalQuestions}</span></p>
            <p class="titleWord">Nghe và trả lời câu hỏi</p>
            <audio controls src="${question.fileAudioQuestion}" id="urlAudioQuestionLesson" style="margin-top: 24px;"></audio>
            <div class="textListen1">
                <p class="textListen">
                    <span id="firstClause">${question.firstClause}</span>
                    <span><input type="text" id="answerListen" placeholder="Đáp án của bạn"></span>
                    <span id="latter">${question.latter}</span>
                </p>
            </div>
        `;

        // Tải lại audio
        const audioElement = textListenContainer.querySelector('audio');
        if (audioElement) {
            audioElement.load();
        }

        // Reset trạng thái giao diện
        audioCorrect.style.display = 'none'; // Ẩn thông báo đúng
        audioFalse.style.display = 'none'; // Ẩn thông báo sai
        functionListen.style.display = 'flex'; // Hiện nút chức năng
        explain.style.visibility = 'hidden'; // Ẩn giải thích
    }

    // Hiển thị câu hỏi đầu tiên
    if (totalQuestions > 0) {
        renderQuestion(currentQuestionIndex);
    } else {
        console.error('Không có câu hỏi audio nào trong questionAudioLesson:', lessonId);
        return;
    }

    // Xử lý nút "Câu trước" và "Kiểm tra"
    const prevButton = document.querySelector('.functionListen div:first-child');
    const checkButton = document.querySelector('.functionListen div:last-child');

    if (prevButton) {
        prevButton.addEventListener('click', () => {
            // Quay lại câu trước nếu không phải câu đầu tiên
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                renderQuestion(currentQuestionIndex);
            }
        });
    }

    if (checkButton) {
        checkButton.addEventListener('click', () => {
            const answerInput = document.getElementById('answerListen');
            if (!answerInput) {
                console.error('Không tìm thấy input #answerListen');
                return;
            }

            const userAnswer = answerInput.value.trim().toLowerCase();
            const correctAnswer = questions[currentQuestionIndex].answerQuestionLesson.toLowerCase();

            // Kiểm tra nếu người dùng chưa nhập đáp án
            if (userAnswer === '') {
                // Hiện thông báo lỗi trong .audioFalse
                audioFalse.style.display = 'flex';
                audioCorrect.style.display = 'none';
                functionListen.style.display = 'none';
                explain.style.visibility = 'visible';
                answerExplain.textContent = 'Vui lòng nhập đáp án trước khi kiểm tra!';
                return;
            }

            // Ẩn functionListen trong cả hai trường hợp
            functionListen.style.display = 'none';

            if (userAnswer === correctAnswer) {
                // Trường hợp trả lời đúng
                score++;
                audioCorrect.style.display = 'flex'; // Hiện thông báo đúng
                audioFalse.style.display = 'none'; // Ẩn thông báo sai
                explain.style.visibility = 'hidden'; // Ẩn giải thích
            } else {
                // Trường hợp trả lời sai
                audioFalse.style.display = 'flex'; // Hiện thông báo sai
                audioCorrect.style.display = 'none'; // Ẩn thông báo đúng
                explain.style.visibility = 'visible'; // Hiện giải thích
                answerExplain.textContent = questions[currentQuestionIndex].answerQuestionLesson; // Cập nhật đáp án đúng
            }
        });
    }

    // Xử lý nút "Tiếp tục" cho cả đúng và sai
    const nextQuestion = document.getElementById('nextQuestion');
    const nextQuestion2 = document.getElementById('nextQuestion2');

    if (nextQuestion) {
        nextQuestion.addEventListener('click', () => {
            // Chuyển sang câu hỏi tiếp theo
            moveToNextQuestion();
        });
    }

    if (nextQuestion2) {
        nextQuestion2.addEventListener('click', () => {
            // Chuyển sang câu hỏi tiếp theo
            moveToNextQuestion();
        });
    }

    // Hàm chuyển sang câu hỏi tiếp theo hoặc hiển thị hoàn thành
    function moveToNextQuestion() {
        currentQuestionIndex++;
        if (currentQuestionIndex < totalQuestions) {
            renderQuestion(currentQuestionIndex);
        } else {
            showCompleteLesson();
        }
    }

    // Hàm hiển thị giao diện hoàn thành bài học
    function showCompleteLesson() {
        const completeLesson = document.querySelector('.completeLesson');
        const overlay = document.getElementById('overlay');

        if (!completeLesson || !overlay) {
            console.error('Không tìm thấy phần tử .completeLesson hoặc #overlay');
            return;
        }

        // Cập nhật điểm số
        const scoreDisplay = completeLesson.querySelector('.numberScoreboard p');
        scoreDisplay.innerHTML = `<span>${score}</span><span>/</span><span>${totalQuestions}</span>`;

        // Tính điểm thưởng (18 điểm mỗi câu đúng)
        const rewardPoints = score * 18;
        completeLesson.querySelector('.completeLesson2RightInside p').textContent = rewardPoints;

        // Hiển thị overlay và completeLesson
        overlay.style.display = 'block';
        completeLesson.style.display = 'block';

        // Xử lý nút "Làm lại" và "Học tiếp"
        const retryButton = completeLesson.querySelector('.completeLesson3 div:first-child');
        const continueButton = document.getElementById('continueLesson');

        if (retryButton) {
            retryButton.addEventListener('click', () => {
                // Làm lại bài học
                currentQuestionIndex = 0;
                score = 0;
                renderQuestion(currentQuestionIndex);
                overlay.style.display = 'none';
                completeLesson.style.display = 'none';
            });
        }

        if (continueButton) {
            continueButton.addEventListener('click', () => {
                // Chuyển hướng đến trang danh sách bài học của khóa học với idCourseLesson
                window.location.href = `../courseDetail.html?courseId=${targetLesson.idCourseLesson}`;
            });
        }
    }
});