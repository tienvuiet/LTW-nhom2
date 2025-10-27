document.addEventListener('DOMContentLoaded', () => {
    // Hàm hiển thị thông báo lỗi
    const showError = (title, text) => {
        Swal.fire({
            icon: 'error',
            title: title,
            text: text,
        });
    };

    // Lấy lessonId từ localStorage hoặc URL
    let lessonId = parseInt(localStorage.getItem('idLesson'));
    if (isNaN(lessonId)) {
        const urlParams = new URLSearchParams(window.location.search);
        lessonId = parseInt(urlParams.get('lessonId'));
    }

    // Kiểm tra lessonId hợp lệ
    if (isNaN(lessonId)) {
        console.error('Không tìm thấy hoặc lessonId không hợp lệ:', localStorage.getItem('idLesson'));
        showError('Lỗi', 'ID bài học không hợp lệ!');
        return;
    }

    // Tải dữ liệu lessons từ localStorage
    let lessons;
    try {
        lessons = JSON.parse(localStorage.getItem('lessons') || '[]');
        console.log('Dữ liệu lessons:', lessons);
    } catch (error) {
        console.error('Lỗi khi parse lessons từ localStorage:', error);
        showError('Lỗi', 'Dữ liệu bài học không hợp lệ!');
        return;
    }

    // Tìm bài học với idLesson khớp lessonId
    const targetLesson = lessons.find(lesson => lesson.idLesson === lessonId);
    if (!targetLesson) {
        console.error('Không tìm thấy bài học với idLesson:', lessonId);
        showError('Lỗi', 'Không tìm thấy bài học!');
        return;
    }
    console.log('targetLesson:', targetLesson);

    // Kiểm tra xem testLesson có tồn tại không
    const targetTestLesson = targetLesson.testLesson && targetLesson.testLesson.length > 0 ? targetLesson.testLesson[0] : null;
    if (!targetTestLesson) {
        console.error('Không tìm thấy testLesson trong bài học:', targetLesson);
        showError('Lỗi', 'Không tìm thấy bài kiểm tra!');
        return;
    }
    console.log('targetTestLesson:', targetTestLesson);

    // Lấy danh sách câu hỏi
    const questions = targetTestLesson.questionTestLesson || [];
    if (questions.length === 0) {
        console.error('Không tìm thấy câu hỏi trong questionTestLesson');
        showError('Lỗi', 'Không tìm thấy câu hỏi nào!');
        return;
    }
    console.log('questions:', questions);

    // Biến trạng thái
    let currentQuestionIndex = 0;
    let score = 0;
    const totalQuestions = questions.length;

    // Tìm các phần tử cần thao tác
    const navVideoLeftTextElement = document.querySelector('.navVideo_left_text');
    const textListenElement = document.querySelector('.textListen');
    const overCheckLineElement = document.getElementById('checkLine'); // overCheckLine
    const checkLineElement = document.querySelector('.checkLine'); // checkLine bên trong
    const functionListenElement = document.querySelector('.functionListen');
    const explainElement = document.querySelector('.explain');
    const answerExplainElement = document.getElementById('answerExpain');
    const audioCorrectElement = document.querySelector('.audioCorrect');
    const audioFalseElement = document.querySelector('.audioFalse');
    const completeLessonElement = document.querySelector('.completeLesson');
    const overlayElement = document.getElementById('overlay');

    // Kiểm tra sự tồn tại của các phần tử
    if (!navVideoLeftTextElement || !textListenElement || !overCheckLineElement || !checkLineElement || !functionListenElement || !explainElement || !answerExplainElement || !audioCorrectElement || !audioFalseElement || !completeLessonElement || !overlayElement) {
        console.error('Thiếu một hoặc nhiều phần tử cần thiết trong DOM:', {
            navVideoLeftTextElement,
            textListenElement,
            overCheckLineElement,
            checkLineElement,
            functionListenElement,
            explainElement,
            answerExplainElement,
            audioCorrectElement,
            audioFalseElement,
            completeLessonElement,
            overlayElement
        });
        showError('Lỗi', 'Giao diện không tải đầy đủ. Vui lòng thử lại!');
        return;
    }

    // Trạng thái ban đầu: Hiển thị overCheckLine và checkLine, ẩn các phần tử khác
    overCheckLineElement.style.display = 'flex';
    checkLineElement.style.display = 'block'; // Đảm bảo checkLine bên trong hiển thị
    console.log('Hiển thị overCheckLine:', overCheckLineElement.style.display);
    console.log('Hiển thị checkLine:', checkLineElement.style.display);
    textListenElement.style.display = 'none';
    functionListenElement.style.display = 'none';
    explainElement.style.visibility = 'hidden';
    audioCorrectElement.style.display = 'none';
    audioFalseElement.style.display = 'none';
    completeLessonElement.style.display = 'none';
    overlayElement.style.display = 'none';

    // Chèn tiêu đề bài học
    navVideoLeftTextElement.innerHTML = `
        <h3 id="nameTestLesson">${targetTestLesson.nameTestLesson || 'Tên bài học'}</h3>
        <p id="descriptionTestLesson">${targetTestLesson.descriptionTestLesson || 'Đánh giá mức độ hiểu bài qua các bài kiểm tra tương tác'}</p>
    `;

    // Xử lý nút trong checkLine
    const confirmButton = document.querySelector('.buttonCheckLineConfirm');
    const outButton = document.querySelector('.buttonCheckLineOut');

    if (confirmButton) {
        confirmButton.addEventListener('click', () => {
            // Bắt đầu làm bài: ẩn overCheckLine, hiển thị câu hỏi
            overCheckLineElement.style.display = 'none';
            textListenElement.style.display = 'block';
            functionListenElement.style.display = 'flex';
            renderQuestion(currentQuestionIndex);
        });
    }

    if (outButton) {
        outButton.addEventListener('click', () => {
            // Thoát về trang slidePdfLesson.html
            window.location.href = `../slidePdfLesson/slidePdfLesson.html`;
        });
    }

    // Hàm hiển thị câu hỏi hiện tại
    function renderQuestion(index) {
        const question = questions[index];
        const answers = question.answerQuestion || [];
        if (answers.length < 4) {
            console.error('Không đủ 4 đáp án trong answerQuestion:', answers);
            showError('Lỗi', 'Không đủ đáp án cho câu hỏi!');
            return;
        }

        // Chèn HTML vào textListen
        textListenElement.innerHTML = `
            <p class="numberSentence">Câu <span id="numberQuestion">${question.idOrderTest || (index + 1)}</span>/<span id="numberQuestion2">${totalQuestions}</span></p>
            <p class="titleWord">Nội dung đề bài</p>
            <p class="questionContent" id="questionContent">${question.contentQuestion || ''}</p>
            <div class="chooseChoice">
                <div class="chooseChoice1" id="choiceA">
                    <div class="sentence">A</div>
                    <div class="sentenceContent"><p id="answerA" class="answer">${answers[0].contentAnswer || ''}</p></div>
                </div>
                <div class="chooseChoice1" id="choiceB">
                    <div class="sentence">B</div>
                    <div class="sentenceContent"><p id="answerB" class="answer">${answers[1].contentAnswer || ''}</p></div>
                </div>
                <div class="chooseChoice1" id="choiceC">
                    <div class="sentence">C</div>
                    <div class="sentenceContent"><p id="answerC" class="answer">${answers[2].contentAnswer || ''}</p></div>
                </div>
                <div class="chooseChoice1" id="choiceD">
                    <div class="sentence">D</div>
                    <div class="sentenceContent"><p id="answerD" class="answer">${answers[3].contentAnswer || ''}</p></div>
                </div>
            </div>
        `;

        // Reset trạng thái giao diện
        audioCorrectElement.style.display = 'none';
        audioFalseElement.style.display = 'none';
        functionListenElement.style.display = 'flex';
        explainElement.style.visibility = 'hidden';
        answerExplainElement.textContent = '';

        // Thêm sự kiện click cho các lựa chọn
        const choices = document.querySelectorAll('.chooseChoice1');
        choices.forEach(choice => {
            choice.addEventListener('click', handleChoiceClick, { once: true });
        });
    }

    // Hàm xử lý khi người dùng chọn đáp án
    function handleChoiceClick(event) {
        const selectedChoice = event.currentTarget;
        const selectedAnswerElement = selectedChoice.querySelector('p');
        const selectedSentenceElement = selectedChoice.querySelector('.sentence');
        if (!selectedAnswerElement || !selectedSentenceElement) {
            console.error('Không tìm thấy phần tử đáp án hoặc sentence trong lựa chọn:', selectedChoice);
            return;
        }

        // Áp dụng kiểu CSS cho lựa chọn được chọn
        selectedAnswerElement.style.color = '#0BA5EC';
        selectedSentenceElement.style.color = '#0BA5EC';
        selectedSentenceElement.style.border = '1px solid #0BA5EC';
        selectedChoice.style.border = '1px solid #0BA5EC';
        selectedChoice.style.borderBottom = '5px solid #0BA5EC';
        selectedChoice.style.backgroundColor = '#E6F7FF';
        selectedChoice.style.color = '#0BA5EC';

        const selectedAnswer = selectedAnswerElement.textContent.trim();
        const correctAnswer = questions[currentQuestionIndex].answerQuestion.find(answer => answer.isCorrect)?.contentAnswer || '';

        // Ẩn nút kiểm tra và các lựa chọn
        functionListenElement.style.display = 'none';
        const choices = document.querySelectorAll('.chooseChoice1');
        choices.forEach(choice => {
            choice.style.pointerEvents = 'none'; // Vô hiệu hóa click sau khi chọn
        });

        // Kiểm tra đáp án
        if (selectedAnswer === correctAnswer) {
            score++;
            audioCorrectElement.style.display = 'flex';
            audioFalseElement.style.display = 'none';
            explainElement.style.visibility = 'hidden';
        } else {
            audioFalseElement.style.display = 'flex';
            audioCorrectElement.style.display = 'none';
            explainElement.style.visibility = 'visible';
            answerExplainElement.textContent = correctAnswer;
        }
    }

    // Xử lý nút "Câu trước"
    const prevButton = document.querySelector('.functionListen div:first-child');
    if (prevButton) {
        prevButton.addEventListener('click', () => {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                renderQuestion(currentQuestionIndex);
            }
        });
    }

    // Xử lý nút "Tiếp tục" (cả đúng và sai)
    const nextQuestionButton = document.getElementById('nextQuestion');
    const nextQuestion2Button = document.getElementById('nextQuestion2');

    if (nextQuestionButton) {
        nextQuestionButton.addEventListener('click', moveToNextQuestion);
    }

    if (nextQuestion2Button) {
        nextQuestion2Button.addEventListener('click', moveToNextQuestion);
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
        const scoreDisplay = completeLessonElement.querySelector('.numberScoreboard p');
        scoreDisplay.innerHTML = `<span>${score}</span><span>/</span><span>${totalQuestions}</span>`;

        // Tính điểm thưởng (18 điểm mỗi câu đúng)
        const rewardPoints = score * 18;
        completeLessonElement.querySelector('.completeLesson2RightInside p').textContent = rewardPoints;

        // Hiển thị overlay và completeLesson
        overlayElement.style.display = 'block';
        completeLessonElement.style.display = 'block';

        // Xử lý nút "Làm lại" và "Học tiếp"
        const retryButton = completeLessonElement.querySelector('.completeLesson3 div:first-child');
        const continueButton = document.querySelector('.completeLesson3 div:last-child');

        if (retryButton) {
            retryButton.addEventListener('click', () => {
                currentQuestionIndex = 0;
                score = 0;
                renderQuestion(currentQuestionIndex);
                overlayElement.style.display = 'none';
                completeLessonElement.style.display = 'none';
            });
        }

        if (continueButton) {
            continueButton.addEventListener('click', () => {
                window.location.href = `../courseDetail/courseDetail.html?courseId=${targetLesson.idCourseLesson}`;
            });
        }
    }
});