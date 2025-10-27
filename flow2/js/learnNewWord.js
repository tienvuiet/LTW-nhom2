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







function saveWordStatus(word, statusKey) {
    // Lấy danh sách từ vựng đã lưu
    let wordList = JSON.parse(localStorage.getItem(statusKey)) || [];

    // Thêm từ vựng vào danh sách nếu chưa có
    if (!wordList.includes(word)) {
        wordList.push(word);
    }

    // Lưu lại vào localStorage
    localStorage.setItem(statusKey, JSON.stringify(wordList));
}

// Đảm bảo reset lại khi vào trang học từ vựng
let characters = [];
let audioPaths = [];
let currentIndex = 0;

// Lấy dữ liệu từ localStorage nếu có, nếu không sẽ sử dụng mặc định
const flashCardData = JSON.parse(localStorage.getItem("flashCardData"));
if (flashCardData) {
    characters = flashCardData.characters || [];
    audioPaths = flashCardData.audioPaths || [];
    // currentIndex = flashCardData.id || 0;
} else {
    // Dữ liệu mặc định
    characters = [
        "私は", "あなた", "先生", "学生", "日本", "友達", "水", "食べる", "飲む", "行く",
        "来る", "見る", "聞く", "書く", "読む", "買う", "話す", "働く", "休む", "住む", "勉強する"
    ];
}

// Khởi tạo các phần tử DOM
const textElement = document.getElementById("japaneseText");
const progressText = document.getElementById("progressText");
const nextBtn = document.getElementById("VBtn");
const prevBtn = document.getElementById("XBtn");

// Cập nhật hiển thị văn bản và tiến trình
function updateDisplay() {
    textElement.textContent = characters[currentIndex];
    progressText.textContent = `${currentIndex + 1}/${characters.length}`;
}

// Khi bấm nút "tiến", ghi nhận từ đã học và chuyển sang từ tiếp theo
nextBtn.addEventListener("click", () => {
    // Ghi nhận "đã thuộc"
    saveWordStatus(characters[currentIndex], "learnedWords");

    if (currentIndex < characters.length - 1) {
        currentIndex++;
        updateDisplay();
    }
});

// Khi bấm nút "lùi", ghi nhận từ chưa học và quay lại từ trước
prevBtn.addEventListener("click", () => {
    // Ghi nhận "chưa thuộc"
    saveWordStatus(characters[currentIndex], "notLearnedWords");

    if (currentIndex < characters.length - 1) {
        currentIndex++;
        updateDisplay();
    }
});

// Khởi tạo ban đầu (bắt đầu từ đầu)
updateDisplay();

// Nút phát âm thanh cho từ hiện tại
const soundBtn = document.getElementById("soundBtn");

soundBtn.addEventListener("click", () => {
    const currentWord = characters[currentIndex];

    // Hủy phát âm thanh cũ (nếu có)
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(currentWord);
    utterance.lang = "ja-JP"; // Đọc bằng tiếng Nhật

    // Cố gắng chọn đúng giọng Nhật (nếu có nhiều giọng)
    const voices = speechSynthesis.getVoices();
    const japaneseVoice = voices.find(voice => voice.lang === "ja-JP");
    if (japaneseVoice) {
        utterance.voice = japaneseVoice;
    }

    speechSynthesis.speak(utterance);
});


// Xử lý các sự kiện overlay và nút học lại
let resetBtn = document.getElementById("resetBtn");
let overlay = document.getElementById("overlay");
let submit = document.getElementById("submit");

let overlayFinish = document.getElementsByClassName("overlay-finish")[0];
let btnBack = document.getElementsByClassName("btn-back")[0];
let btnRetry = document.getElementsByClassName("btn-retry")[0];

const learnedCount = document.getElementById("learnedCount");
const notLearnedCount = document.getElementById("notLearnedCount");

// Khi bấm nút submit => hiện overlay
submit.onclick = function () {
    overlayFinish.style.display = "flex";
    overlay.style.display = "block";

    const learned = JSON.parse(localStorage.getItem("learnedWords")) || [];
    const notLearned = JSON.parse(localStorage.getItem("notLearnedWords")) || [];

    learnedCount.textContent = learned.length;
    notLearnedCount.textContent = notLearned.length;
};

// Ẩn overlay khi bấm ra ngoài content
overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
        overlayFinish.style.display = "none";
        overlay.style.display = "none";
    }
});

// Nút quay về trang chủ
btnBack.onclick = function () {
    localStorage.removeItem("learnedWords");
    localStorage.removeItem("notLearnedWords");
    localStorage.removeItem("flashCardData");
    overlayFinish.style.display = "none";
    overlay.style.display = "none";
    location.href = "../../pages/flashCardLesson/flashCard.html";
};

// Nút học lại
btnRetry.onclick = function () {
    // Xóa tất cả từ vựng đã học và chưa học
    localStorage.removeItem("learnedWords");
    localStorage.removeItem("notLearnedWords");
    localStorage.removeItem("flashCardData");
    overlayFinish.style.display = "none";
    overlay.style.display = "none";
    location.href = "../../pages/flashCardLesson/learnNewWord.html";  // Reload lại trang học từ vựng
};