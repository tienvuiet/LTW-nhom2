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




// JavaScript
const data = [
    { kanji: "私は", meaning: "Tôi" },
    { kanji: "あなた", meaning: "Bạn" },
    { kanji: "先生", meaning: "Thầy/Cô" },
    { kanji: "学生", meaning: "Học sinh" },
    { kanji: "日本", meaning: "Nhật Bản" },
    { kanji: "友達", meaning: "Bạn bè" },
];

// Tạo mảng chứa cả Kanji và Nghĩa
let cards = [];
data.forEach(item => {
    cards.push({ type: "kanji", content: item.kanji, pair: item.meaning });
    cards.push({ type: "meaning", content: item.meaning, pair: item.kanji });
});

// Trộn ngẫu nhiên
cards = cards.sort(() => Math.random() - 0.5);

// Tạo bảng
const table = document.getElementById("cardTable");
let columns = 4;
let row;

cards.forEach((card, index) => {
    if (index % columns === 0) {
        row = table.insertRow();
    }
    const cell = row.insertCell();
    const button = document.createElement("button");
    button.className = "card";
    button.textContent = card.content;
    button.dataset.type = card.type;
    button.dataset.content = card.content;
    button.dataset.pair = card.pair;
    button.addEventListener("click", () => handleCardClick(button));
    cell.appendChild(button);
});

// Logic xử lý ghép thẻ
let firstCard = null;
const timerSpan = document.getElementById("timer");
const scoredCount = document.getElementById("ScoredCount");
const recordCount = document.getElementById("RecordCount");
let matchCount = 0; // Đếm số cặp đã đúng
let score = 0;

let totalTime = 34; // 50 giây
let timeLeft = totalTime;
let timerInterval = null;
let timerStarted = false;
// Xử lý các sự kiện overlay và nút học lại
let resetBtn = document.getElementById("resetBtn");
let overlay = document.getElementById("overlay");
let submit = document.getElementById("submit");

let overlayFinish = document.getElementsByClassName("overlay-finish")[0];
let btnBack = document.getElementsByClassName("btn-back")[0];
let btnRetry = document.getElementsByClassName("btn-retry")[0];


// Khi bấm nút submit => hiện overlay
submit.onclick = function () {
    overlayFinish.style.display = "flex";
    overlay.style.display = "block";

    timeLeft = totalTime;
    updateTimerDisplay();
    timerStarted = false;
    clearInterval(timerInterval);
    score = 0;
    // Lấy điểm record hiện tại
    const currentRecord = parseInt(localStorage.getItem("matchRecord") || "0");

    // Nếu điểm hiện tại cao hơn record thì lưu lại
    if (score > currentRecord) {
        localStorage.setItem("matchRecord", score);
        recordCount.textContent = score;
    } else {
        recordCount.textContent = currentRecord;
    }
};

// Hàm hiện overlay khi hết giờ
function showOverlay() {
    overlayFinish.style.display = "flex";
    overlay.style.display = "block";

    // Lấy record điểm hiện tại
    const currentRecord = parseInt(localStorage.getItem("matchRecord") || "0");

    // So sánh và lưu record mới nếu điểm cao hơn
    if (score > currentRecord) {
        localStorage.setItem("matchRecord", score);
        recordCount.textContent = score;
    } else {
        recordCount.textContent = currentRecord;
    }

    scoredCount.textContent = score;
}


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
    overlayFinish.style.display = "none";
    overlay.style.display = "none";
    location.href = "../../pages/flashCardLesson/matchCard.html";  // Reload lại trang học từ vựng
};

function updateTimerDisplay() {
    timerSpan.textContent = timeLeft + " giây";
}

// Hàm chạy đếm ngược thời gian
function startTimer() {
    if (timerStarted) return; // chỉ chạy 1 lần
    timerStarted = true;

    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            showOverlay();
        }
    }, 1000);
}

const card = document.querySelectorAll("button.card");
card.forEach(card => {
    card.addEventListener("click", () => {
        // Khi người dùng bấm thẻ lần đầu thì bắt đầu đếm giờ
        startTimer();

        // TODO: Xử lý logic chọn thẻ, điểm số, v.v ở đây
        // Ví dụ:
        // Nếu ghép đúng thì score++;
    });
});
updateTimerDisplay();
function handleCardClick(card) {
    // Nếu là thẻ đã matched rồi thì bỏ qua
    if (card.classList.contains("matched")) return;

    // Nếu người dùng nhấn lại vào thẻ đang active (bỏ chọn)
    if (card.classList.contains("active")) {
        card.classList.remove("active");
        if (card === firstCard) {
            firstCard = null;
        }
        return;
    }

    // Đánh dấu thẻ được chọn
    card.classList.add("active");

    // Nếu chưa chọn thẻ đầu tiên
    if (!firstCard) {
        firstCard = card;
        return;
    }

    // Nếu đã chọn thẻ đầu tiên, tiến hành so sánh
    const isMatch =
        firstCard.dataset.pair === card.dataset.content &&
        card.dataset.pair === firstCard.dataset.content;

    if (isMatch) {
        firstCard.classList.add("matched");
        card.classList.add("matched");
        firstCard.disabled = true;
        card.disabled = true;
        firstCard = null;
        score += 10;
        matchCount++;
        // Tổng số cặp là 1/2 số thẻ
        if (matchCount === cards.length / 2) {
            // Hiện overlay
            scoredCount.textContent = score;
            const currentRecord = parseInt(localStorage.getItem("matchRecord") || "0");
            if (score > currentRecord) {
                localStorage.setItem("matchRecord", score);
                recordCount.textContent = score;
            } else {
                recordCount.textContent = currentRecord;
            }

            overlayFinish.style.display = "flex";
            overlay.style.display = "block";
        }
    } else {
        // Nếu sai, thêm hiệu ứng "wrong"
        firstCard.classList.add("wrong");
        card.classList.add("wrong");

        setTimeout(() => {
            firstCard.classList.remove("active", "wrong");
            card.classList.remove("active", "wrong");
            firstCard = null;
        }, 400);
    }
}
