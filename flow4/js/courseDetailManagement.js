document.addEventListener('DOMContentLoaded', () => {

    let tempFlashCard = []
    let tempQuestions = [];
    let tempAudioQuestions = [];
    let tempContentText = []; // Mảng tạm để lưu nội dung văn bản
    let editorInstance = null; // Biến lưu instance CKEditor
    // Lấy courseId từ URL
    const urlParams = new URLSearchParams(window.location.search);
    const courseId = parseInt(urlParams.get('courseId'));

    // Kiểm tra courseId hợp lệ
    if (!courseId || isNaN(courseId)) {
        Swal.fire({
            icon: 'error',
            title: 'Lỗi!',
            text: 'Không tìm thấy khóa học.',
            timer: 2000,
            showConfirmButton: false
        });
        return;
    }

    // Dữ liệu mẫu cho lessons
    let lessons = [
        {
            idCourseLesson: 1,
            idLesson: 1,
            nameLesson: 'Bài 1',
            totalMinutes: 45,
            progressLesson: 72,
            videoLesson: [{ idVideoLesson: 1, urlVideoLesson: 'https://www.youtube.com/watch?v=example1', descriptionVideoLesson: 'Mô tả video 1' }],
            slideLesson: [{ idUrlSlideLesson: 1, urlSlideLesson: 'https://example.com/slide1', descriptionSlideLesson: 'Mô tả slide 1' }],
            contentTextLesson: [{ idContentLesson: 1, contentTextLesson: 'Nội dung văn bản 1', descriptionTextLesson: 'Mô tả văn bản 1' }],
            testLesson: [
                {
                    idTestLesson: 1,
                    nameTestLesson: 'Bài kiểm tra 1',
                    descriptionTestLesson: 'Mô tả bài kiểm tra 1',
                    questionTestLesson: [
                        {
                            idContentLesson: 1,
                            idOrderTest: 1,
                            contentQuestion: 'ありがとう',
                            audioQuestion: 'adssdf.mp3',
                            answerQuestion: [
                                { contentAnswer: 'Cảm ơn bạn', isCorrect: true },
                                { contentAnswer: 'Xin chào', isCorrect: false },
                                { contentAnswer: 'Tạm biệt', isCorrect: false },
                                { contentAnswer: 'Chào hỏi', isCorrect: false },
                            ],
                        },
                        {
                            idContentLesson: 1,
                            idOrderTest: 2,
                            contentQuestion: 'ありがとう',
                            audioQuestion: 'adssdf.mp3',
                            answerQuestion: [
                                { contentAnswer: 'Cảm ơn bạn', isCorrect: true },
                                { contentAnswer: 'Xin chào', isCorrect: false },
                                { contentAnswer: 'Tạm biệt', isCorrect: false },
                                { contentAnswer: 'Chào hỏi', isCorrect: false },
                            ],
                        },
                    ],
                },
            ],
            audioLesson: [
                {
                    idAudioLesson: 1,
                    nameAudioLesson: 'Bài nghe 1',
                    descriptionAudioLesson: 'Mô tả audio 1',
                    questionAudioLesson: [
                        {
                            idAudioQuestionLesson: 1,
                            idOrderAudio: 1,
                            fileAudioQuestion: 'audio1.mp3',
                            firstClause: '私はグエン・タイ・デュイです。',
                            latter: '大学の学生です。',
                            answerQuestionLesson: 'さかな',
                        },
                        {
                            idAudioQuestionLesson: 1,
                            idOrderAudio: 2,
                            fileAudioQuestion: 'audio1.mp3',
                            firstClause: '私はグエン・タイ・デュイです。',
                            latter: '大学の学生です。',
                            answerQuestionLesson: 'さかな',
                        },
                    ]
                }
            ],
            flashCardLesson: [
                {
                    idFlashCardLesson: 1,
                    descriptionCardLesson: 'Flashcard bài 1',
                    vocabs: [

                    ],
                }
            ],
        }
    ];

    // Hàm lưu lessons vào localStorage
    function saveLessonsToLocalStorage() {
        localStorage.setItem('lessons', JSON.stringify(lessons));
    }

    // Hàm tải lessons từ localStorage
    function loadLessonsFromLocalStorage() {
        const storedLessons = localStorage.getItem('lessons');
        return storedLessons ? JSON.parse(storedLessons) : lessons;
    }

    // Hàm hiển thị lessons trong bảng
    function displayLessons() {
        const tbody = document.getElementById('tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        const lessonsData = loadLessonsFromLocalStorage();
        const filteredLessons = lessonsData.filter(lesson => lesson.idCourseLesson === courseId);

        if (filteredLessons.length === 0) {
            tbody.innerHTML = '<tr><td colspan="5">Không có bài học nào.</td></tr>';
            return;
        }

        filteredLessons.forEach(lesson => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${lesson.idLesson}</td>
                <td>${lesson.nameLesson}</td>
                <td>${lesson.totalMinutes}</td>
                <td>${lesson.progressLesson}%</td>
                <td class="actionsCourse">
                    <button class="action-btn" id="editLesson" data-lesson-id="${lesson.idLesson}"><i class="fa-solid fa-pen-to-square"></i></button>
                    <button class="btn-delete" id="deleteLesson" data-lesson-id="${lesson.idLesson}"><i class="fa-solid fa-trash"></i></button>
                </td>
            `;
            tbody.appendChild(row);

            // Sự kiện chỉnh sửa bài học
            const editBtn = row.querySelector('#editLesson');
            editBtn.addEventListener('click', () => {
                showLessonDetailsForEdit(lesson);
            });

            // Sự kiện xóa bài học
            const deleteBtn = row.querySelector('#deleteLesson');
            deleteBtn.addEventListener('click', () => {
                Swal.fire({
                    title: 'Xác nhận xóa',
                    text: `Bạn có chắc chắn muốn xóa bài học "${lesson.nameLesson}"?`,
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'Xóa',
                    cancelButtonText: 'Hủy'
                }).then((result) => {
                    if (result.isConfirmed) {
                        let lessonsData = loadLessonsFromLocalStorage();
                        lessonsData = lessonsData.filter(l => l.idLesson !== lesson.idLesson);
                        lessons = lessonsData;
                        saveLessonsToLocalStorage();
                        displayLessons();

                        Swal.fire({
                            icon: 'success',
                            title: 'Đã xóa!',
                            text: 'Bài học đã được xóa thành công.',
                            timer: 1500,
                            showConfirmButton: false
                        });
                    }
                });
            });
        });
    }

    // Hàm hiển thị chi tiết bài học để chỉnh sửa
    // Hàm hiển thị chi tiết bài học để chỉnh sửa
    function showLessonDetailsForEdit(lesson) {
        const overlay = document.querySelector('.overlayTotalAddLesson');
        if (!overlay) return;

        overlay.classList.add('active');

        // Điền dữ liệu bài học vào form
        document.getElementById('lessonName').value = lesson.nameLesson || '';
        document.getElementById('totalMinutes').value = lesson.totalMinutes || '';

        // Video
        if (lesson.videoLesson && lesson.videoLesson.length > 0) {
            document.getElementById('videoUrl').value = lesson.videoLesson[0].urlVideoLesson || '';
            document.getElementById('descripVideo').value = lesson.videoLesson[0].descriptionVideoLesson || '';
        } else {
            document.getElementById('videoUrl').value = '';
            document.getElementById('descripVideo').value = '';
        }

        // Flashcard
        if (lesson.flashCardLesson && lesson.flashCardLesson.length > 0) {
            document.getElementById('descriptionCardLesson').value = lesson.flashCardLesson[0].descriptionCardLesson || '';
        } else {
            document.getElementById('descriptionCardLesson').value = '';
        }

        // Bài kiểm tra (Quiz)
        if (lesson.testLesson && lesson.testLesson.length > 0) {
            document.getElementById('quizName').value = lesson.testLesson[0].nameTestLesson || '';
            document.getElementById('descriptionTestLesson').value = lesson.testLesson[0].descriptionTestLesson || '';
        } else {
            document.getElementById('quizName').value = '';
            document.getElementById('descriptionTestLesson').value = '';
        }

        // Slide/PDF
        // Slide/PDF
        if (lesson.slideLesson && lesson.slideLesson.length > 0) {
            document.getElementById('documentFile').value = lesson.slideLesson[0].urlSlideLesson || '';
            document.getElementById('descriptionSlideLesson').value = lesson.slideLesson[0].descriptionSlideLesson || '';
        } else {
            document.getElementById('documentFile').value = '';
            document.getElementById('descriptionSlideLesson').value = '';
        }

        // Khi chỉnh sửa, lưu nội dung văn bản vào mảng tạm và hiển thị trong CKEditor
        if (lesson.contentTextLesson && lesson.contentTextLesson.length > 0) {
            tempContentText = [{
                idContentLesson: lesson.idLesson,
                contentTextLesson: lesson.contentTextLesson[0].contentTextLesson || '',
                descriptionTextLesson: lesson.contentTextLesson[0].descriptionTextLesson || ''
            }];
            document.getElementById('descriptionTextLesson').value = lesson.contentTextLesson[0].descriptionTextLesson || '';
            if (editorInstance) {
                editorInstance.setData(lesson.contentTextLesson[0].contentTextLesson || '');
            }
        } else {
            tempContentText = [];
            document.getElementById('descriptionTextLesson').value = '';
            if (editorInstance) {
                editorInstance.setData('');
            }
        }

        // Audio
        if (lesson.audioLesson && lesson.audioLesson.length > 0) {
            document.getElementById('nameAudioLesson').value = lesson.audioLesson[0].nameAudioLesson || '';
            document.getElementById('descriptionAudioLesson').value = lesson.audioLesson[0].descriptionAudioLesson || '';
        } else {
            document.getElementById('nameAudioLesson').value = '';
            document.getElementById('descriptionAudioLesson').value = '';
        }

        // Lưu idLesson vào form
        form.dataset.lessonId = lesson.idLesson;

        // Chuẩn bị dữ liệu câu hỏi
        showQuestionsForEdit(lesson);
        showAudioQuestionsForEdit(lesson);
    }

    // Hàm hiển thị câu hỏi văn bản để chỉnh sửa
    function showQuestionsForEdit(lesson) {
        const overlayTotalAddQuestion = document.querySelector('.overlayTotalAddQuestion');
        const totalAddQuestion = document.querySelector('.totalAddQuestion');
        if (!overlayTotalAddQuestion || !totalAddQuestion) return;

        totalAddQuestion.querySelectorAll('.addQuestion').forEach(q => q.remove());

        tempQuestions = lesson.testLesson && lesson.testLesson[0]?.questionTestLesson
            ? lesson.testLesson[0].questionTestLesson.map(q => ({ ...q }))
            : [];

        tempQuestions.forEach((q, index) => {
            const questionDiv = document.createElement('div');
            questionDiv.className = 'addQuestion';
            const questionIndex = index + 1;
            questionDiv.innerHTML = `
            <div class="question-item">
                <h2>Câu hỏi ${questionIndex}</h2>
                <div class="deleteQuestion"><i class="fa-solid fa-trash"></i></div>
            </div>
            <div class="contentQuestion">
                <label for="contentQuestion${questionIndex}">Nội dung câu hỏi:</label>
                <input type="text" id="contentQuestion${questionIndex}" name="contentQuestion${questionIndex}" value="${q.contentQuestion || ''}" class="contentQuestionInput">
                <label for="audioQuestion${questionIndex}">URL audio câu hỏi:</label>
                <input type="text" id="audioQuestion${questionIndex}" name="audioQuestion${questionIndex}" value="${q.audioQuestion || ''}" placeholder="https://res.cloudinary.com/...">
            </div>
            <div class="answerQuestion">
                ${q.answerQuestion.map((ans, ansIndex) => `
                    <div class="answerQuestion1">
                        <input type="text" id="answer${ansIndex + 1}${questionIndex}" name="answer${ansIndex + 1}${questionIndex}" value="${ans.contentAnswer || ''}" class="answer">
                        <label for="correctAnswer${ansIndex + 1}${questionIndex}" class="correctAnswer${ansIndex + 1}">Đúng: </label>
                        <input type="radio" id="correctAnswer${ansIndex + 1}${questionIndex}" name="correctAnswer${questionIndex}" value="answer${ansIndex + 1}" ${ans.isCorrect ? 'checked' : ''}>
                        <div class="deleteAnswer"><i class="fa-solid fa-delete-left"></i></div>
                    </div>
                `).join('')}
            </div>
        `;
            totalAddQuestion.insertBefore(questionDiv, totalAddQuestion.querySelector('.addQuestion2'));

            questionDiv.querySelectorAll('.deleteAnswer').forEach(btn => {
                btn.addEventListener('click', () => {
                    const answerInput = btn.closest('.answerQuestion1').querySelector('.answer');
                    if (answerInput) {
                        answerInput.value = '';
                    }
                });
            });
        });

        const addQuestionBtn = document.getElementById('addQuestionBtn');
        if (addQuestionBtn) {
            addQuestionBtn.classList.remove('addQuestionBtn-hidden');
        }
    }

    // Hàm hiển thị câu hỏi audio để chỉnh sửa
    function showAudioQuestionsForEdit(lesson) {
        const overlayAddQuestionAudio = document.querySelector('.overlayAddQuestionAudio');
        const totalAddQuestionAudio = document.querySelector('.totalAddQuestionAudio');
        if (!overlayAddQuestionAudio || !totalAddQuestionAudio) return;

        totalAddQuestionAudio.querySelectorAll('.addQuestionAudio').forEach(q => q.remove());

        tempAudioQuestions = lesson.audioLesson && lesson.audioLesson[0]?.questionAudioLesson
            ? lesson.audioLesson[0].questionAudioLesson.map(q => ({ ...q }))
            : [];

        tempAudioQuestions.forEach((q, index) => {
            const questionDiv = document.createElement('div');
            questionDiv.className = 'addQuestionAudio';
            questionDiv.dataset.index = index;
            questionDiv.dataset.url = q.fileAudioQuestion || ''; // Lưu URL hiện tại
            const questionIndex = index + 1;
            questionDiv.innerHTML = `
            <div class="question-item-audio">
                <h2>Câu hỏi ${questionIndex}</h2>
                <div class="deleteQuestionAudio"><i class="fa-solid fa-trash"></i></div>
            </div>
            <div class="contentQuestionAudio">
                <label for="audioQuestion${questionIndex}">URL audio câu hỏi:</label>
                <input type="text" id="audioQuestion${questionIndex}" name="audioQuestion${questionIndex}" value="${q.fileAudioQuestion || ''}" placeholder="https://res.cloudinary.com/...">
                ${q.fileAudioQuestion ? `<p style="margin-top: 5px; color: #555;">URL hiện tại: ${q.fileAudioQuestion}</p>` : ''}
                <label for="firstClause${questionIndex}">Vế đầu câu hỏi:</label>
                <input type="text" id="firstClause${questionIndex}" name="firstClause${questionIndex}" value="${q.firstClause || ''}" placeholder="Nhập vế đầu câu hỏi...">
                <label for="latter${questionIndex}">Vế sau câu hỏi:</label>
                <input type="text" id="latter${questionIndex}" name="latter${questionIndex}" value="${q.latter || ''}" placeholder="Nhập vế sau câu hỏi...">
                <label for="answerQuestionAudio${questionIndex}">Đáp án câu hỏi:</label>
                <input type="text" id="answerQuestionAudio${questionIndex}" name="answerQuestionAudio${questionIndex}" value="${q.answerQuestionLesson || ''}" placeholder="Nhập đáp án...">
            </div>
        `;
            totalAddQuestionAudio.insertBefore(questionDiv, totalAddQuestionAudio.querySelector('.addQuestion2'));
        });

        const addQuestionAudioBtn = document.getElementById('addQuestionBtnAudio');
        if (addQuestionAudioBtn) {
            addQuestionAudioBtn.classList.remove('addQuestionAudioBtn-hidden');
        }
    }


    // Khởi tạo CKEditor cho #editor
    ClassicEditor
        .create(document.querySelector('#editor'), {
            toolbar: ['heading', '|', 'bold', 'italic', 'link', 'bulletedList', 'numberedList', '|', 'undo', 'redo'],
            placeholder: 'Nhập nội dung văn bản...'
        })
        .then(editor => {
            editorInstance = editor; // Lưu instance CKEditor để sử dụng sau
        })
        .catch(error => {
            console.error('Lỗi khởi tạo CKEditor:', error);
        });


    // Khởi tạo dữ liệu và hiển thị lessons
    if (!localStorage.getItem('lessons')) {
        saveLessonsToLocalStorage();
    }
    displayLessons();

    // Xử lý hiển thị overlay khi nhấn "Thêm bài học"
    const btnAddLesson = document.getElementById('btnCourseLesson');
    const overlay = document.querySelector('.overlayTotalAddLesson');
    const cancelBtn = document.querySelector('.totalAddLesson button[type=""]');
    const form = document.querySelector('.totalAddLesson form');

    // Xử lý submit form thêm bài học
    if (btnAddLesson && overlay && cancelBtn && form) {
        btnAddLesson.addEventListener('click', () => {
            form.reset();
            delete form.dataset.lessonId;
            tempQuestions = []; // Xóa câu hỏi tạm khi mở form mới
            tempAudioQuestions = [];
            tempFlashCard = [];
            tempContentText = []; // Xóa nội dung văn bản tạm
            if (editorInstance) {
                editorInstance.setData(''); // Xóa nội dung CKEditor
            }
            overlay.classList.add('active');
            document.querySelector('.overlayTotalAddQuestion')?.classList.remove('active');
            document.querySelector('.overlayAddQuestionAudio')?.classList.remove('active');
        });

        cancelBtn.addEventListener('click', (e) => {
            e.preventDefault();
            overlay.classList.remove('active');
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const lessonName = document.getElementById('lessonName').value.trim();
            const totalMinutes = parseInt(document.getElementById('totalMinutes').value);

            if (!lessonName || isNaN(totalMinutes)) {
                Swal.fire({
                    icon: 'error',
                    title: 'Lỗi!',
                    text: 'Vui lòng điền đầy đủ thông tin bài học.',
                    timer: 1500,
                    showConfirmButton: false
                });
                return;
            }

            let lessonsData = loadLessonsFromLocalStorage();
            let lesson;

            if (form.dataset.lessonId) {
                lesson = lessonsData.find(l => l.idLesson === parseInt(form.dataset.lessonId));
                if (!lesson) return;

                lesson.nameLesson = lessonName;
                lesson.totalMinutes = totalMinutes;

                lesson.videoLesson = [];
                if (document.getElementById('videoUrl').value) {
                    lesson.videoLesson.push({
                        idVideoLesson: lesson.idLesson,
                        urlVideoLesson: document.getElementById('videoUrl').value,
                        descriptionVideoLesson: document.getElementById('descripVideo').value
                    });
                }

                lesson.flashCardLesson = [];
                if (document.getElementById('descriptionCardLesson').value) {
                    lesson.flashCardLesson.push({
                        idFlashCardLesson: lesson.idLesson,
                        descriptionCardLesson: document.getElementById('descriptionCardLesson').value,
                        vocabs: [...tempFlashCard] // Sao chép mảng tạm sang
                    });
                }

                lesson.testLesson = lesson.testLesson || [{ idTestLesson: lesson.idLesson, nameTestLesson: '', descriptionTestLesson: '', questionTestLesson: [] }];
                lesson.testLesson[0].nameTestLesson = document.getElementById('quizName').value;
                lesson.testLesson[0].descriptionTestLesson = document.getElementById('descriptionTestLesson').value;
                // Cập nhật câu hỏi văn bản từ tempQuestions
                lesson.testLesson[0].questionTestLesson = tempQuestions.map(q => ({
                    ...q,
                    idContentLesson: lesson.idLesson
                }));

                // Slide/PDF
                lesson.slideLesson = [];
                const documentFileValue = document.getElementById('documentFile').value.trim();
                const descriptionSlideLessonValue = document.getElementById('descriptionSlideLesson').value.trim();
                if (documentFileValue || descriptionSlideLessonValue) {
                    lesson.slideLesson.push({
                        idUrlSlideLesson: lesson.idLesson,
                        urlSlideLesson: documentFileValue,
                        descriptionSlideLesson: descriptionSlideLessonValue
                    });
                }

                // Nội dung văn bản (Text)
                lesson.contentTextLesson = [];
                if (tempContentText.length > 0) {
                    lesson.contentTextLesson = tempContentText.map(content => ({
                        idContentLesson: lesson.idLesson,
                        contentTextLesson: content.contentTextLesson,
                        descriptionTextLesson: document.getElementById('descriptionTextLesson').value
                    }));
                }

                lesson.audioLesson = lesson.audioLesson || [];
                if (document.getElementById('nameAudioLesson').value || document.getElementById('descriptionAudioLesson').value || tempAudioQuestions.length > 0) {
                    lesson.audioLesson = [{
                        idAudioLesson: lesson.idLesson,
                        nameAudioLesson: document.getElementById('nameAudioLesson').value,
                        descriptionAudioLesson: document.getElementById('descriptionAudioLesson').value,
                        questionAudioLesson: tempAudioQuestions.map(q => ({
                            ...q,
                            idAudioQuestionLesson: lesson.idLesson
                        }))
                    }];
                } else {
                    lesson.audioLesson = [];
                }
            } else {
                const newLessonId = lessonsData.length > 0 ? Math.max(...lessonsData.map(l => l.idLesson)) + 1 : 1;
                lesson = {
                    idCourseLesson: courseId,
                    idLesson: newLessonId,
                    nameLesson: lessonName,
                    totalMinutes: totalMinutes,
                    progressLesson: 0,
                    videoLesson: [],
                    testLesson: [{ idTestLesson: newLessonId, nameTestLesson: '', descriptionTestLesson: '', questionTestLesson: [] }],
                    slideLesson: [],
                    contentTextLesson: [],
                    audioLesson: [],
                    flashCardLesson: []
                };

                if (document.getElementById('videoUrl').value) {
                    lesson.videoLesson.push({
                        idVideoLesson: newLessonId,
                        urlVideoLesson: document.getElementById('videoUrl').value,
                        descriptionVideoLesson: document.getElementById('descripVideo').value
                    });
                }
                if (document.getElementById('descriptionCardLesson').value || tempFlashCard.length > 0) {
                    lesson.flashCardLesson.push({
                        idFlashCardLesson: lesson.idLesson,
                        descriptionCardLesson: document.getElementById('descriptionCardLesson').value,
                        vocabs: [...tempFlashCard] // ✅ CÓ dòng này → lưu vocab vào
                    });
                }
                lesson.testLesson[0].nameTestLesson = document.getElementById('quizName').value;
                lesson.testLesson[0].descriptionTestLesson = document.getElementById('descriptionTestLesson').value;
                // Thêm câu hỏi văn bản từ tempQuestions
                lesson.testLesson[0].questionTestLesson = tempQuestions.map(q => ({
                    ...q,
                    idContentLesson: newLessonId
                }));
                const documentFileValue = document.getElementById('documentFile').value.trim();
                const descriptionSlideLessonValue = document.getElementById('descriptionSlideLesson').value.trim();
                if (documentFileValue || descriptionSlideLessonValue) {
                    lesson.slideLesson.push({
                        idUrlSlideLesson: newLessonId,
                        urlSlideLesson: documentFileValue,
                        descriptionSlideLesson: descriptionSlideLessonValue
                    });
                }
                if (tempContentText.length > 0) {
                    lesson.contentTextLesson = tempContentText.map(content => ({
                        idContentLesson: newLessonId,
                        contentTextLesson: content.contentTextLesson,
                        descriptionTextLesson: document.getElementById('descriptionTextLesson').value
                    }));
                }
                if (document.getElementById('nameAudioLesson').value || document.getElementById('descriptionAudioLesson').value || tempAudioQuestions.length > 0) {
                    lesson.audioLesson.push({
                        idAudioLesson: newLessonId,
                        nameAudioLesson: document.getElementById('nameAudioLesson').value,
                        descriptionAudioLesson: document.getElementById('descriptionAudioLesson').value,
                        questionAudioLesson: tempAudioQuestions.map(q => ({
                            ...q,
                            idAudioQuestionLesson: newLessonId
                        }))
                    });
                }

                lessonsData.push(lesson);
            }

            lessons = lessonsData;
            saveLessonsToLocalStorage();
            overlay.classList.remove('active');
            displayLessons();

            Swal.fire({
                icon: 'success',
                title: 'Thành công!',
                text: form.dataset.lessonId ? 'Bài học đã được cập nhật.' : 'Bài học đã được thêm.',
                timer: 1500,
                showConfirmButton: false
            });
            tempFlashCard = [];

            // Xóa dữ liệu tạm sau khi lưu
            tempQuestions = [];
            tempAudioQuestions = [];
            tempContentText = [];
            if (editorInstance) {
                editorInstance.setData('');
            }
        });
    }

    // Xử lý hiển thị overlay khi nhấn "Thêm câu hỏi" (văn bản)
    const addQuestionBtn = document.getElementById('addQuestionBtn');
    const overlayTotalAddQuestion = document.querySelector('.overlayTotalAddQuestion');
    const cancelAddQuestionBtn = document.getElementById('cancelAddQuestion');
    const addFunctionAddQuestionBtn = document.getElementById('addFunctionAddQuestion');
    const saveAddQuestionBtn = document.getElementById('saveAddQuestion');

    if (addQuestionBtn && overlayTotalAddQuestion) {
        addQuestionBtn.addEventListener('click', () => {
            overlayTotalAddQuestion.classList.add('active');
            addQuestionBtn.classList.add('addQuestionBtn-hidden');
        });
    }

    if (cancelAddQuestionBtn && overlayTotalAddQuestion) {
        cancelAddQuestionBtn.addEventListener('click', () => {
            overlayTotalAddQuestion.classList.remove('active');
            addQuestionBtn.classList.remove('addQuestionBtn-hidden');
        });
    }

    // Hàm cập nhật tiêu đề câu hỏi văn bản
    function updateQuestionTitles() {
        const questions = document.querySelectorAll('.addQuestion');
        questions.forEach((q, index) => {
            q.querySelector('.question-item h2').textContent = `Câu hỏi ${index + 1}`;
        });
    }

    // Thêm câu hỏi văn bản mới
    if (addFunctionAddQuestionBtn) {
        addFunctionAddQuestionBtn.addEventListener('click', () => {
            const totalAddQuestion = document.querySelector('.totalAddQuestion');
            const questionCount = totalAddQuestion.querySelectorAll('.addQuestion').length + 1;

            const newQuestionDiv = document.createElement('div');
            newQuestionDiv.className = 'addQuestion';
            newQuestionDiv.dataset.new = 'true';
            newQuestionDiv.innerHTML = `
            <div class="question-item">
                <h2>Câu hỏi ${questionCount}</h2>
                <div class="deleteQuestion"><i class="fa-solid fa villagers"></i></div>
            </div>
            <div class="contentQuestion">
                <label for="contentQuestion${questionCount}">Nội dung câu hỏi:</label>
                <input type="text" id="contentQuestion${questionCount}" name="contentQuestion${questionCount}" placeholder="Nhập nội dung câu hỏi..." class="contentQuestionInput">
                <label for="audioQuestion${questionCount}">URL audio câu hỏi:</label>
                <input type="text" id="audioQuestion${questionCount}" name="audioQuestion${questionCount}" placeholder="https://res.cloudinary.com/...">
            </div>
            <div class="answerQuestion">
                <div class="answerQuestion1">
                    <input type="text" id="answer1${questionCount}" name="answer1${questionCount}" placeholder="Nhập đáp án 1..." class="answer">
                    <label for="correctAnswer1${questionCount}" class="correctAnswer1">Đúng: </label>
                    <input type="radio" id="correctAnswer1${questionCount}" name="correctAnswer${questionCount}" value="answer1">
                    <div class="deleteAnswer"><i class="fa-solid fa-delete-left"></i></div>
                </div>
                <div class="answerQuestion1">
                    <input type="text" id="answer2${questionCount}" name="answer2${questionCount}" placeholder="Nhập đáp án 2..." class="answer">
                    <label for="correctAnswer2${questionCount}" class="correctAnswer2">Đúng: </label>
                    <input type="radio" id="correctAnswer2${questionCount}" name="correctAnswer${questionCount}" value="answer2">
                    <div class="deleteAnswer"><i class="fa-solid fa-delete-left"></i></div>
                </div>
                <div class="answerQuestion1">
                    <input type="text" id="answer3${questionCount}" name="answer3${questionCount}" placeholder="Nhập đáp án 3..." class="answer">
                    <label for="correctAnswer3${questionCount}" class="correctAnswer3">Đúng: </label>
                    <input type="radio" id="correctAnswer3${questionCount}" name="correctAnswer${questionCount}" value="answer3">
                    <div class="deleteAnswer"><i class="fa-solid fa-delete-left"></i></div>
                </div>
                <div class="answerQuestion1">
                    <input type="text" id="answer4${questionCount}" name="answer4${questionCount}" placeholder="Nhập đáp án 4..." class="answer">
                    <label for="correctAnswer4${questionCount}" class="correctAnswer4">Đúng: </label>
                    <input type="radio" id="correctAnswer4${questionCount}" name="correctAnswer${questionCount}" value="answer4">
                    <div class="deleteAnswer"><i class="fa-solid fa-delete-left"></i></div>
                </div>
            </div>
        `;
            totalAddQuestion.insertBefore(newQuestionDiv, totalAddQuestion.querySelector('.addQuestion2'));

            newQuestionDiv.querySelectorAll('.deleteAnswer').forEach(btn => {
                btn.addEventListener('click', () => {
                    const answerInput = btn.closest('.answerQuestion1').querySelector('.answer');
                    if (answerInput) {
                        answerInput.value = '';
                    }
                });
            });
        });
    }


    const totalAddQuestion = document.querySelector('.totalAddQuestion');

    // Xử lý xóa câu hỏi văn bản bằng ủy quyền sự kiện
    if (totalAddQuestion) {
        totalAddQuestion.addEventListener('click', (event) => {
            const button = event.target.closest('.deleteQuestion');
            if (!button) return;

            const questionDiv = button.closest('.addQuestion');
            if (!questionDiv) return;

            Swal.fire({
                title: 'Xác nhận xóa',
                text: 'Bạn có chắc chắn muốn xóa câu hỏi này?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Xóa',
                cancelButtonText: 'Hủy'
            }).then((result) => {
                if (result.isConfirmed) {
                    const questionIndex = Array.from(document.querySelectorAll('.addQuestion')).indexOf(questionDiv);

                    if (questionIndex >= 0) {
                        // Xóa câu hỏi khỏi tempQuestions
                        tempQuestions.splice(questionIndex, 1);

                        // Cập nhật DOM
                        questionDiv.remove();
                        updateQuestionTitles();

                        // Nếu bài học đã tồn tại, cập nhật localStorage
                        if (form.dataset.lessonId) {
                            const lessonsData = loadLessonsFromLocalStorage();
                            const lesson = lessonsData.find(l => l.idLesson === parseInt(form.dataset.lessonId));
                            if (lesson && lesson.testLesson && lesson.testLesson[0]) {
                                // Chỉ cập nhật questionTestLesson
                                lesson.testLesson[0].questionTestLesson = tempQuestions.map(q => ({ ...q }));
                                lessons = lessonsData;
                                saveLessonsToLocalStorage();
                            }
                        }

                        Swal.fire({
                            icon: 'success',
                            title: 'Thành công!',
                            text: 'Câu hỏi đã được xóa.',
                            timer: 1500,
                            showConfirmButton: false
                        });
                    } else {
                        Swal.fire({
                            icon: 'error',
                            title: 'Lỗi!',
                            text: 'Không tìm thấy câu hỏi để xóa.',
                            timer: 1500,
                            showConfirmButton: false
                        });
                    }
                }
            });
        });
    }

    // Xử lý xóa nội dung đáp án ban đầu
    document.querySelectorAll('.deleteAnswer').forEach(btn => {
        btn.addEventListener('click', () => {
            const answerInput = btn.closest('.answerQuestion1').querySelector('.answer');
            if (answerInput) {
                answerInput.value = '';
            }
        });
    });

    // Xử lý lưu câu hỏi văn bản
    if (saveAddQuestionBtn) {
        saveAddQuestionBtn.addEventListener('click', () => {
            const addQuestions = document.querySelectorAll('.addQuestion');
            const newTempQuestions = [];
            let hasValidQuestion = false;

            addQuestions.forEach((questionDiv, index) => {
                const questionIndex = index + 1;

                const contentQuestionInput = questionDiv.querySelector(`[name="contentQuestion${questionIndex}"]`);
                const contentQuestion = contentQuestionInput ? contentQuestionInput.value.trim() : '';

                const audioQuestionInput = questionDiv.querySelector(`[name="audioQuestion${questionIndex}"]`);
                const audioQuestion = audioQuestionInput ? audioQuestionInput.value.trim() : '';

                const answers = [];
                let hasCorrectAnswer = false;
                const answerElements = questionDiv.querySelectorAll('.answerQuestion1');
                answerElements.forEach((answerDiv, ansIndex) => {
                    const answerInput = answerDiv.querySelector(`[name="answer${ansIndex + 1}${questionIndex}"]`);
                    const correctInput = answerDiv.querySelector(`[name="correctAnswer${questionIndex}"][value="answer${ansIndex + 1}"]`);
                    const contentAnswer = answerInput ? answerInput.value.trim() : '';

                    if (contentAnswer) {
                        const isCorrect = correctInput ? correctInput.checked : false;
                        answers.push({
                            contentAnswer,
                            isCorrect
                        });
                        if (isCorrect) hasCorrectAnswer = true;
                    }
                });

                if ((contentQuestion || audioQuestion) && answers.length >= 2 && hasCorrectAnswer) {
                    newTempQuestions.push({
                        idContentLesson: parseInt(form.dataset.lessonId) || 0,
                        idOrderTest: index + 1,
                        contentQuestion,
                        audioQuestion,
                        answerQuestion: answers
                    });
                    hasValidQuestion = true;
                }
            });

            if (!hasValidQuestion && addQuestions.length > 0) {
                Swal.fire({
                    icon: 'error',
                    title: 'Lỗi!',
                    text: 'Vui lòng thêm ít nhất một câu hỏi hợp lệ với nội dung hoặc URL audio, tối thiểu 2 đáp án, và ít nhất một đáp án đúng.',
                    timer: 2000,
                    showConfirmButton: false
                });
                return;
            }

            tempQuestions = newTempQuestions;
            overlayTotalAddQuestion.classList.remove('active');
            addQuestionBtn.classList.remove('addQuestionBtn-hidden');

            Swal.fire({
                icon: 'success',
                title: 'Thành công!',
                text: 'Câu hỏi đã được lưu tạm, vui lòng lưu bài học để xác nhận.',
                timer: 1500,
                showConfirmButton: false
            });
        });
    }
    // Xử lý hiển thị overlay khi nhấn "Thêm câu hỏi audio"
    const addQuestionAudioBtn = document.getElementById('addQuestionBtnAudio');
    const overlayAddQuestionAudio = document.querySelector('.overlayAddQuestionAudio');
    const cancelAddQuestionAudioBtn = document.getElementById('cancelAddQuestionAudio');
    const addFunctionAddQuestionAudioBtn = document.getElementById('addFunctionAddQuestionAudio');
    const saveAddQuestionAudioBtn = document.getElementById('saveAddQuestionAudio');

    if (addQuestionAudioBtn && overlayAddQuestionAudio) {
        addQuestionAudioBtn.addEventListener('click', () => {
            overlayAddQuestionAudio.classList.add('active');
            addQuestionAudioBtn.classList.add('addQuestionAudioBtn-hidden');
        });
    }

    if (cancelAddQuestionAudioBtn && overlayAddQuestionAudio) {
        cancelAddQuestionAudioBtn.addEventListener('click', () => {
            overlayAddQuestionAudio.classList.remove('active');
            addQuestionAudioBtn.classList.remove('addQuestionAudioBtn-hidden');
        });
    }

    // Hàm cập nhật tiêu đề câu hỏi audio
    function updateQuestionAudioTitles() {
        const questions = document.querySelectorAll('.addQuestionAudio');
        questions.forEach((q, index) => {
            q.querySelector('.question-item-audio h2').textContent = `Câu hỏi ${index + 1}`;
        });
    }

    // Thêm câu hỏi audio mới

    if (addFunctionAddQuestionAudioBtn) {
        addFunctionAddQuestionAudioBtn.addEventListener('click', () => {
            const totalAddQuestionAudio = document.querySelector('.totalAddQuestionAudio');
            const questionCount = totalAddQuestionAudio.querySelectorAll('.addQuestionAudio').length + 1;

            const newQuestionDiv = document.createElement('div');
            newQuestionDiv.className = 'addQuestionAudio';
            newQuestionDiv.dataset.new = 'true';
            newQuestionDiv.dataset.url = '';
            newQuestionDiv.innerHTML = `
            <div class="question-item-audio">
                <h2>Câu hỏi ${questionCount}</h2>
                <div class="deleteQuestionAudio"><i class="fa-solid fa-trash"></i></div>
            </div>
            <div class="contentQuestionAudio">
                <label for="audioQuestion${questionCount}">URL audio câu hỏi:</label>
                <input type="text" id="audioQuestion${questionCount}" name="audioQuestion${questionCount}" placeholder="https://res.cloudinary.com/...">
                <label for="firstClause${questionCount}">Vế đầu câu hỏi:</label>
                <input type="text" id="firstClause${questionCount}" name="firstClause${questionCount}" placeholder="Nhập vế đầu câu hỏi...">
                <label for="latter${questionCount}">Vế sau câu hỏi:</label>
                <input type="text" id="latter${questionCount}" name="latter${questionCount}" placeholder="Nhập vế sau câu hỏi...">
                <label for="answerQuestionAudio${questionCount}">Đáp án câu hỏi:</label>
                <input type="text" id="answerQuestionAudio${questionCount}" name="answerQuestionAudio${questionCount}" placeholder="Nhập đáp án...">
            </div>
        `;
            totalAddQuestionAudio.insertBefore(newQuestionDiv, totalAddQuestionAudio.querySelector('.addQuestion2'));
        });
    }

    // Xử lý xóa câu hỏi audio bằng ủy quyền sự kiện
    const totalAddQuestionAudio = document.querySelector('.totalAddQuestionAudio');
    // Xử lý xóa câu hỏi audio bằng ủy quyền sự kiện
    if (totalAddQuestionAudio) {
        totalAddQuestionAudio.addEventListener('click', (event) => {
            const button = event.target.closest('.deleteQuestionAudio');
            if (!button) return;

            const questionDiv = button.closest('.addQuestionAudio');
            if (!questionDiv) return;

            Swal.fire({
                title: 'Xác nhận xóa',
                text: 'Bạn có chắc chắn muốn xóa câu hỏi audio này?',
                icon: 'warning',
                showCancelButton: true,
                confirmButtonColor: '#3085d6',
                cancelButtonColor: '#d33',
                confirmButtonText: 'Xóa',
                cancelButtonText: 'Hủy'
            }).then((result) => {
                if (result.isConfirmed) {
                    const questionIndex = Array.from(document.querySelectorAll('.addQuestionAudio')).indexOf(questionDiv);

                    if (questionIndex >= 0) {
                        // Xóa câu hỏi khỏi tempAudioQuestions
                        tempAudioQuestions.splice(questionIndex, 1);

                        // Cập nhật DOM
                        questionDiv.remove();
                        updateQuestionAudioTitles();

                        // Nếu bài học đã tồn tại, cập nhật localStorage
                        if (form.dataset.lessonId) {
                            const lessonsData = loadLessonsFromLocalStorage();
                            const lesson = lessonsData.find(l => l.idLesson === parseInt(form.dataset.lessonId));
                            if (lesson && lesson.audioLesson && lesson.audioLesson[0]) {
                                // Chỉ cập nhật questionAudioLesson, không chạm đến testLesson
                                lesson.audioLesson[0].questionAudioLesson = tempAudioQuestions.map(q => ({ ...q }));
                                lessons = lessonsData;
                                saveLessonsToLocalStorage();
                            }
                        }

                        Swal.fire({
                            icon: 'success',
                            title: 'Thành công!',
                            text: 'Câu hỏi audio đã được xóa.',
                            timer: 1500,
                            showConfirmButton: false
                        });
                    } else {
                        Swal.fire({
                            icon: 'error',
                            title: 'Lỗi!',
                            text: 'Không tìm thấy câu hỏi audio để xóa.',
                            timer: 1500,
                            showConfirmButton: false
                        });
                    }
                }
            });
        });
    }

    // Lưu câu hỏi audio
    if (saveAddQuestionAudioBtn) {
        saveAddQuestionAudioBtn.addEventListener('click', () => {
            const addQuestionsAudio = document.querySelectorAll('.addQuestionAudio');
            const newTempAudioQuestions = [];
            let hasValidQuestion = false;

            addQuestionsAudio.forEach((questionDiv, index) => {
                const questionIndex = index + 1;
                const audioQuestionInput = questionDiv.querySelector(`[name="audioQuestion${questionIndex}"]`);
                const fileAudioQuestion = audioQuestionInput ? audioQuestionInput.value.trim() : (questionDiv.dataset.url || '');
                const firstClauseInput = questionDiv.querySelector(`[name="firstClause${questionIndex}"]`);
                const firstClause = firstClauseInput ? firstClauseInput.value.trim() : '';
                const latterInput = questionDiv.querySelector(`[name="latter${questionIndex}"]`);
                const latter = latterInput ? latterInput.value.trim() : '';
                const answerQuestionInput = questionDiv.querySelector(`[name="answerQuestionAudio${questionIndex}"]`);
                const answerQuestionLesson = answerQuestionInput ? answerQuestionInput.value.trim() : '';

                if ((fileAudioQuestion || firstClause || latter) && answerQuestionLesson) {
                    newTempAudioQuestions.push({
                        idAudioQuestionLesson: parseInt(form.dataset.lessonId) || 0,
                        idOrderAudio: index + 1,
                        fileAudioQuestion,
                        firstClause,
                        latter,
                        answerQuestionLesson
                    });
                    hasValidQuestion = true;
                }
            });

            if (!hasValidQuestion && addQuestionsAudio.length > 0) {
                Swal.fire({
                    icon: 'error',
                    title: 'Lỗi!',
                    text: 'Vui lòng thêm ít nhất một câu hỏi audio hợp lệ với đáp án và ít nhất một trong các trường: URL audio, vế đầu, hoặc vế sau.',
                    timer: 2000,
                    showConfirmButton: false
                });
                return;
            }

            tempAudioQuestions = newTempAudioQuestions;
            overlayAddQuestionAudio.classList.remove('active');
            addQuestionAudioBtn.classList.remove('addQuestionAudioBtn-hidden');

            Swal.fire({
                icon: 'success',
                title: 'Thành công!',
                text: 'Câu hỏi audio đã được lưu tạm, vui lòng lưu bài học để xác nhận.',
                timer: 1500,
                showConfirmButton: false
            });
        });
    }






    // Xử lý hiển thị overlay khi nhấn "Chi tiết nội dung" (văn bản)
    const addContentTextBtn = document.getElementById('addContentText');
    const overlayContentText = document.querySelector('.overlayContentText');
    const cancelContentTextBtn = document.getElementById('cancelContentText');
    const saveContentTextBtn = document.getElementById('saveContentText');

    // Hiển thị overlay khi nhấn nút "Chi tiết nội dung"
    if (addContentTextBtn && overlayContentText) {
        addContentTextBtn.addEventListener('click', () => {
            overlayContentText.classList.add('active'); // Thêm lớp active để hiển thị overlay
            addContentTextBtn.classList.add('addContentTextBtn-hidden'); // Ẩn nút "Chi tiết nội dung"
        });
    }

    // Ẩn overlay khi nhấn nút "Hủy"
    if (cancelContentTextBtn && overlayContentText) {
        cancelContentTextBtn.addEventListener('click', () => {
            overlayContentText.classList.remove('active'); // Xóa lớp active để ẩn overlay
            addContentTextBtn.classList.remove('addContentTextBtn-hidden'); // Hiện lại nút "Chi tiết nội dung"
        });
    }

    // Lưu nội dung văn bản vào mảng tạm khi nhấn "Lưu Nội Dung"
    if (saveContentTextBtn) {
        saveContentTextBtn.addEventListener('click', () => {
            if (!editorInstance) {
                Swal.fire({
                    icon: 'error',
                    title: 'Lỗi!',
                    text: 'Trình soạn thảo chưa sẵn sàng.',
                    timer: 1500,
                    showConfirmButton: false
                });
                return;
            }

            const contentText = editorInstance.getData().trim(); // Lấy nội dung từ CKEditor
            if (!contentText) {
                Swal.fire({
                    icon: 'error',
                    title: 'Lỗi!',
                    text: 'Vui lòng nhập nội dung văn bản.',
                    timer: 1500,
                    showConfirmButton: false
                });
                return;
            }

            // Lưu nội dung vào mảng tạm tempContentText (chỉ lưu một nội dung)
            tempContentText = [{
                idContentLesson: parseInt(form.dataset.lessonId) || 0,
                contentTextLesson: contentText,
                descriptionTextLesson: document.getElementById('descriptionTextLesson').value.trim()
            }];

            overlayContentText.classList.remove('active'); // Ẩn overlay
            addContentTextBtn.classList.remove('addContentTextBtn-hidden'); // Hiện lại nút

            Swal.fire({
                icon: 'success',
                title: 'Thành công!',
                text: 'Nội dung văn bản đã được lưu tạm, vui lòng lưu bài học để xác nhận.',
                timer: 1500,
                showConfirmButton: false
            });
        });
    }






    const detailBtn = document.getElementById("detailBtn");
    const overlay2 = document.getElementById("overlay");
    const menuCard = document.getElementById("menuCard");
    const vocabManager = document.getElementById("vocabManager");
    const openVocabBtn = document.getElementById("openVocabBtn");

    let currentLessonId = null; // hoặc gán động theo lesson đang chọn

    // Hiện overlay + menu khi bấm Chi tiết
    window.openLessonDetail = function (lessonId) {
        currentLessonId = lessonId;

        overlay2.style.display = "flex";
        menuCard.style.display = "flex";
        vocabManager.style.display = "none";
        overlay.classList.remove('active');
        // Lấy bài học từ localStorage
        const lessons = JSON.parse(localStorage.getItem("lessons") || "[]");
        const lesson = lessons.find(l => l.idLesson === currentLessonId);
        if (lesson && lesson.flashCardLesson) {
            const flashCard = lesson.flashCardLesson[0]; // Chọn flashcard đầu tiên nếu có
            tempFlashCard = flashCard.vocabs || []; // Lưu vocab của bài học vào tempFlashCard
        }
    }
    const addBtn = document.getElementById("addBtn");
    addBtn.addEventListener("click", () => {
        if (currentLessonId !== null) {
            addOrUpdateVocabToLesson(currentLessonId);
        } else {
            alert("Chưa chọn bài học nào.");
        }
    });
    document.querySelectorAll(".detailBtn").forEach(btn => {
        btn.addEventListener("click", () => {
            const lessonId = Number(btn.dataset.lessonId); // bạn gán id bằng data-lesson-id
            openLessonDetail(lessonId);
        });
    });
    // Nhấn "Từ vựng"
    openVocabBtn.addEventListener("click", () => {
        menuCard.style.display = "none";
        vocabManager.style.display = "block";
        renderVocabsFromTemp(); (currentLessonId);
    });

    let editingId = null; // để kiểm tra có đang sửa không

    const backBtn = document.getElementById("backBtn");
    backBtn.addEventListener("click", () => {
        vocabManager.style.display = "none";
        menuCard.style.display = "flex";
    });

    const back_Btn = document.getElementById("back_Btn");
    back_Btn.addEventListener("click", () => {
        overlay.classList.add('active');
        menuCard.style.display = "none";
        overlay2.style.display = "none";
    });

    window.addOrUpdateVocabToLesson = function () {
        const jp = document.getElementById("jpWord").value.trim();
        const vn = document.getElementById("vnMeaning").value.trim();
        if (!jp || !vn) return;

        const lessons = JSON.parse(localStorage.getItem("lessons") || "[]");
        const lesson = lessons.find(l => l.idLesson === currentLessonId);
        if (!lesson || !lesson.flashCardLesson) return;

        // Cập nhật vocab hoặc thêm mới
        if (editingId) {
            tempFlashCard = tempFlashCard.map(v => v.id === editingId ? { id: editingId, jp, vn } : v);
            editingId = null;
            document.getElementById("addBtn").innerText = "Thêm từ";
        } else {
            tempFlashCard.push({ id: Date.now(), jp, vn });
        }

        // Cập nhật vào flashCardLesson trong bài học
        const flashCard = lesson.flashCardLesson[0];
        flashCard.vocabs = tempFlashCard;

        // Lưu lại vào localStorage
        localStorage.setItem("lessons", JSON.stringify(lessons));

        // Reset form và render lại vocab
        document.getElementById("jpWord").value = "";
        document.getElementById("vnMeaning").value = "";
        renderVocabsFromTemp();
    }


    function renderVocabsFromTemp() {
        const container = document.getElementById("vocabList");

        let html = `
        <div class="vocab-header">
            <div>STT</div>
            <div>Tiếng Nhật</div>
            <div>Nghĩa tiếng Việt</div>
            <div>Hành động</div>
        </div>
    `;

        html += tempFlashCard.map((item, index) => `
        <div class="vocab-row">
            <div>${index + 1}</div>
            <div>${item.jp}</div>
            <div>${item.vn}</div>
            <div class="actions">
                <button class="edit-btn" onclick="editVocabFromTemp(${item.id})">✏️ Sửa</button>
                <button class="delete-btn" onclick="deleteVocabFromTemp(${item.id})">🗑️ Xóa</button>
            </div>
        </div>
    `).join("");

        container.innerHTML = html;
    }



    window.editVocabFromTemp = function (id) {
        const vocab = tempFlashCard.find(v => v.id === id);
        if (!vocab) return;

        document.getElementById("jpWord").value = vocab.jp;
        document.getElementById("vnMeaning").value = vocab.vn;
        editingId = id;
        document.getElementById("addBtn").innerText = "Cập nhật";
    };

    window.deleteVocabFromTemp = function (id) {
        tempFlashCard = tempFlashCard.filter(v => v.id !== id);

        // Cập nhật vào bài học
        const lessons = JSON.parse(localStorage.getItem("lessons") || "[]");
        const lesson = lessons.find(l => l.idLesson === currentLessonId);
        if (lesson && lesson.flashCardLesson) {
            const flashCard = lesson.flashCardLesson[0];
            flashCard.vocabs = tempFlashCard;
        }

        // Lưu lại vào localStorage
        localStorage.setItem("lessons", JSON.stringify(lessons));

        renderVocabsFromTemp();
    };
});