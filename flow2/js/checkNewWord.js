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











// Danh sách toàn bộ câu hỏi
const allQuizData = [
    {
        question: "愛", // Ai
        answers: ["Tình yêu", "Gia đình", "Hòa bình", "Tự do"],
        correctAnswer: "Tình yêu"
    },
    {
        question: "水", // Mizu
        answers: ["Lửa", "Đất", "Gió", "Nước"],
        correctAnswer: "Nước"
    },
    {
        question: "学校", // Gakkou
        answers: ["Trường học", "Cửa hàng", "Nhà ga", "Thư viện"],
        correctAnswer: "Trường học"
    },
    {
        question: "医者", // Isha
        answers: ["Bác sĩ", "Giáo viên", "Kỹ sư", "Nông dân"],
        correctAnswer: "Bác sĩ"
    },
    {
        question: "猫", // Neko
        answers: ["Chó", "Mèo", "Chuột", "Thỏ"],
        correctAnswer: "Mèo"
    },
    {
        question: "山", // Yama
        answers: ["Sông", "Biển", "Núi", "Đồng bằng"],
        correctAnswer: "Núi"
    },
    {
        question: "食べ物", // Tabemono
        answers: ["Đồ uống", "Thức ăn", "Bánh ngọt", "Trái cây"],
        correctAnswer: "Thức ăn"
    },
    {
        question: "音楽", // Ongaku
        answers: ["Âm nhạc", "Hội họa", "Văn học", "Kịch"],
        correctAnswer: "Âm nhạc"
    },
    {
        question: "家族", // Kazoku
        answers: ["Bạn bè", "Gia đình", "Đồng nghiệp", "Người yêu"],
        correctAnswer: "Gia đình"
    },
    {
        question: "時間", // Jikan
        answers: ["Tiền", "Thời gian", "Không gian", "Tốc độ"],
        correctAnswer: "Thời gian"
    }
];



let currentQuestionIndex = 0;
// Gán tổng số câu hỏi vào localStorage nếu chưa có
if (!localStorage.getItem("TotalQuestions")) {
    localStorage.setItem("TotalQuestions", allQuizData.length.toString());
}

let totalQuestions = parseInt(localStorage.getItem("TotalQuestions") || "21");
let progress = 0; // số lượng câu đúng đã được trả lời
const quizQuestion = document.getElementById("quizQuestion");
const optionsGrid = document.getElementById("optionsGrid");
const labels = ["A", "B", "C", "D"];

function loadQuestion(index) {
    const quizData = allQuizData[index];
    quizQuestion.textContent = quizData.question;
    optionsGrid.innerHTML = "";

    quizData.answers.forEach((answer, i) => {
        const div = document.createElement("div");
        div.className = "chooseChoice1";

        div.innerHTML = `
            <div class="sentence"><button class="Kytu">${labels[i]}</button></div>
            <div class="sentenceContent"><p>${answer}</p></div>
        `;

        const button = div.querySelector(".Kytu");
        div.addEventListener("click", (e) => {
            e.stopPropagation();
            document.querySelectorAll('.chooseChoice1').forEach(c => c.classList.remove('active'));
            div.classList.add('active');
        });

        optionsGrid.appendChild(div);
    });
}
loadQuestion(currentQuestionIndex);


document.getElementById("backBtn").addEventListener("click", () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion(currentQuestionIndex);
        document.getElementById("CheckBox").style.display = "flex";
    }
});

document.getElementById("checkBtn").addEventListener("click", () => {
    const selected = document.querySelector('.chooseChoice1.active');
    if (!selected) return;
    const selectedAnswer = selected.querySelector('.sentenceContent p').textContent;
    const quizData = allQuizData[currentQuestionIndex];
    const correct = selectedAnswer === quizData.correctAnswer;

    // Đổi màu
    selected.classList.remove("active");
    selected.classList.add(correct ? "correct" : "wrong");

    // Khóa chọn lại
    document.querySelectorAll(".chooseChoice1").forEach(choice => {
        choice.style.pointerEvents = "none";
    });
    document.getElementById("CheckBox").style.display = "none";
    // Xử lý điểm
    if (correct) {
        let scored = JSON.parse(localStorage.getItem("ScoredWords")) || [];
        let exp = JSON.parse(localStorage.getItem("ExpWords")) || [];

        if (!scored.includes(quizData.question)) {
            scored.push(quizData.question);
            exp.push(9);
            progress++; // Tăng tiến trình nếu đúng
            updateProgressBar(); // Cập nhật thanh tiến trình
        }
        localStorage.setItem("ScoredWords", JSON.stringify(scored));
        localStorage.setItem("ExpWords", JSON.stringify(exp));

        // Cập nhật hiển thị số điểm nếu đang có sẵn
        const scoredCount = document.getElementById("ScoredCount");
        const expCount = document.getElementById("ExpCount");
        if (scoredCount) scoredCount.textContent = `${scored.length}/${allQuizData.length}`;
        if (expCount) expCount.textContent = exp.reduce((a, b) => a + b, 0);
        document.getElementById("resultCorrect").style.display = "block";
    } else {
        document.getElementById("resultWrong").style.display = "block";
    }
});
document.getElementById("nextBtnCorrect").addEventListener("click", goToNextQuestion);
document.getElementById("nextBtnWrong").addEventListener("click", goToNextQuestion);

function goToNextQuestion() {
    currentQuestionIndex++;

    const totalQuestions = allQuizData.length;

    if (currentQuestionIndex < totalQuestions) {
        loadQuestion(currentQuestionIndex);

        // Ẩn kết quả và hiện lại nút check
        document.getElementById("resultCorrect").style.display = "none";
        document.getElementById("resultWrong").style.display = "none";
        document.getElementById("CheckBox").style.display = "flex";
    } else {
        document.getElementById("submit").click();
    }
}

function updateProgressBar() {
    const progressBar = document.getElementById("progressBar");
    const percent = (progress / totalQuestions) * 100;
    progressBar.style.width = `${percent}%`;
}










// Xử lý các sự kiện overlay và nút học lại
let resetBtn = document.getElementById("resetBtn");
let overlay = document.getElementById("overlay");
let submit = document.getElementById("submit");

let overlayFinish = document.getElementsByClassName("overlay-finish")[0];
let btnBack = document.getElementsByClassName("btn-back")[0];
let btnRetry = document.getElementsByClassName("btn-retry")[0];

const ScoredCount = document.getElementById("ScoredCount");
const ExpCount = document.getElementById("ExpCount");

submit.onclick = function () {
    overlayFinish.style.display = "flex";
    overlay.style.display = "block";

    const scored = JSON.parse(localStorage.getItem("ScoredWords")) || [];
    const exp = JSON.parse(localStorage.getItem("ExpWords")) || [];
    const total = localStorage.getItem("TotalQuestions") || "0";

    ScoredCount.textContent = `${scored.length} / ${total}`;
    ExpCount.textContent = exp.reduce((a, b) => a + b, 0);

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
    localStorage.removeItem("ScoredWords");
    localStorage.removeItem("ExpWords");
    localStorage.removeItem("flashCardData");
    overlayFinish.style.display = "none";
    overlay.style.display = "none";
    location.href = "../../pages/flashCardLesson/flashCard.html";
};

btnRetry.onclick = function () {
    localStorage.removeItem("ScoredWords");
    localStorage.removeItem("ExpWords");
    localStorage.removeItem("flashCardData");
    overlayFinish.style.display = "none";
    overlay.style.display = "none";
    location.href = "../../pages/flashCardLesson/checkNewWord.html";
};
