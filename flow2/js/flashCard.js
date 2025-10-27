fetch("../navTopLesson.html")
    .then(respone => respone.text())
    .then(data => {
        const header = document.getElementById("navTopLesson");
        if (header) {
            header.innerHTML = data;
        }
    })
    .catch(error => console.error("Lỗi khi tải navTopLesson:", error));




fetch("../navLeftLesson.html")
    .then(respone => respone.text())
    .then(data => {
        const header = document.getElementById("navLeftLesson");
        if (header) {
            header.innerHTML = data;
        }
    }).catch(error => console.error("Lỗi khi tải navLeftLesson:", error));













// Giả sử bạn có selectedLessonId để chỉ định bài học cần làm việc
const selectedLessonId = parseInt(localStorage.getItem("idLesson")) || null;
let currentIndex = 0;

// Giả sử bạn có selectedLessonId để chỉ định bài học cần làm việc
const selectedLessonId = parseInt(localStorage.getItem("idLesson")) || null;
const selectedCourseId = parseInt(localStorage.getItem("idCourseLesson")) || null;
let currentIndex = 0;

// Tải dữ liệu lessons từ localStorage
const lessons = JSON.parse(localStorage.getItem("lessons") || "[]");
const lesson = lessons.find(l => l.idLesson === selectedLessonId && l.idCourseLesson === selectedCourseId);

// Lấy danh sách từ vựng trong flashCardLesson của bài học
let vocabList = [];
if (lesson && Array.isArray(lesson.flashCardLesson)) {
    const flashCard = lesson.flashCardLesson[0]; // hoặc tìm theo ID nếu có nhiều flashCard
    vocabList = flashCard?.vocabs || [];
}

const japantextElement = document.getElementById("japaneseText");
const vietnamtextElement = document.getElementById("vietnamText");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const soundBtn = document.getElementById("soundBtn");

// Cập nhật hiển thị từ vựng và tiến độ
function updateDisplay() {
    if (vocabList.length === 0) {
        japantextElement.textContent = "Không có từ.";
        vietnamtextElement.textContent = "Không có từ.";
        progressText.textContent = "0/0";
        progressBar.style.width = "0%";
        return;
    }

    const currentVocab = vocabList[currentIndex];
    japantextElement.textContent = currentVocab?.jp || "";
    vietnamtextElement.textContent = currentVocab?.vn || "";
    progressText.textContent = `${currentIndex + 1}/${vocabList.length}`;

    const progressPercent = ((currentIndex + 1) / vocabList.length) * 100;
    progressBar.style.width = `${progressPercent}%`;
}

// Lưu tiến độ học từ vựng vào localStorage
function saveProgressToLocalStorage() {
    const data = { id: currentIndex };
    localStorage.setItem("flashCardData_" + selectedLessonId, JSON.stringify(data));
}

// Các nút điều hướng
nextBtn.addEventListener("click", () => {
    if (currentIndex < vocabList.length - 1) {
        currentIndex++;
        updateDisplay();
        saveProgressToLocalStorage();
    }
});

prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateDisplay();
        saveProgressToLocalStorage();
    }
});

// Phát âm thanh từ vựng sử dụng Web Speech API
soundBtn.addEventListener("click", () => {
    if (!vocabList[currentIndex]) return;

    const utterance = new SpeechSynthesisUtterance(vocabList[currentIndex].jp);
    utterance.lang = "ja-JP";

    const voices = speechSynthesis.getVoices();
    const japaneseVoice = voices.find(voice => voice.lang === "ja-JP");
    if (japaneseVoice) {
        utterance.voice = japaneseVoice;
    }

    speechSynthesis.speak(utterance);
});
// Khôi phục tiến độ nếu có
const savedProgress = JSON.parse(localStorage.getItem("flashCardData_" + selectedLessonId));
if (savedProgress && !isNaN(savedProgress.id)) {
    currentIndex = savedProgress.id;
}
// Khởi động hiển thị từ vựng ban đầu
updateDisplay();
