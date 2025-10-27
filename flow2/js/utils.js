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














const characters = [
    "私は", "あなた", "先生", "学生", "日本", "友達", "水", "食べる", "飲む", "行く",
    "来る", "見る", "聞く", "書く", "読む", "買う", "話す", "働く", "休む", "住む", "勉強する"
];

const audioPaths = [
    "audio/私は.mp3", "audio/あなた.mp3", "audio/先生.mp3", "audio/学生.mp3", "audio/日本.mp3",
    "audio/友達.mp3", "audio/水.mp3", "audio/食べる.mp3", "audio/飲む.mp3", "audio/行く.mp3",
    "audio/来る.mp3", "audio/見る.mp3", "audio/聞く.mp3", "audio/書く.mp3", "audio/読む.mp3",
    "audio/買う.mp3", "audio/話す.mp3", "audio/働く.mp3", "audio/休む.mp3", "audio/住む.mp3", "audio/勉強する.mp3"
];

// Tải dữ liệu từ localStorage nếu có
let currentIndex = 0;
const storedData = localStorage.getItem("flashCardData");

if (storedData) {
    const parsedData = JSON.parse(storedData);
    currentIndex = parsedData.id || 0;
    // characters = parsedData.characters; // Không cần vì cố định
    // audioPaths = parsedData.audioPaths;
}

const textElement = document.getElementById("japaneseText");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const soundBtn = document.getElementById("soundBtn");

// Cập nhật hiển thị
function updateDisplay() {
    textElement.textContent = characters[currentIndex];
    progressText.textContent = `${currentIndex + 1}/${characters.length}`;

    const progressPercent = ((currentIndex + 1) / characters.length) * 100;
    if (progressBar) {
        progressBar.style.width = progressPercent + "%";
    }
}

// Lưu dữ liệu vào localStorage
function saveProgressToLocalStorage() {
    const data = {
        id: currentIndex,
        characters: characters,
        audioPaths: audioPaths
    };
    localStorage.setItem("flashCardData", JSON.stringify(data));
}

// Các sự kiện nút
nextBtn.addEventListener("click", () => {
    if (currentIndex < characters.length - 1) {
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

soundBtn.addEventListener("click", () => {
    const currentWord = characters[currentIndex];
    const encodedName = encodeURIComponent(currentWord);
    const audio = new Audio(`../../audio/${encodedName}.mp3`);
    audio.play().catch(err => console.error("Lỗi phát âm thanh:", err));
});


// Gọi khi bắt đầu
updateDisplay();
