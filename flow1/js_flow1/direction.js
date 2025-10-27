document.addEventListener("DOMContentLoaded", function () {
  // Lấy danh sách từ vựng từ localStorage
  const vocabularyList = JSON.parse(localStorage.getItem("vocabularies")) || [];

  const overlay = document.getElementById("overlay");

  // Hàm hiển thị danh sách từ vựng thuộc phần "Phương hướng & Địa điểm"
  function displayList() {
    const content = document.getElementById("content-list");
    let html = '';

    vocabularyList.forEach((item, index) => {
      if (item.section === "Phương hướng & Địa điểm") {
        html += `
          <div class="card" data-index="${index}">
            <div class="card-header">
              <span>Từ vựng:</span>
              <div class="actions">
                <a style="border: none;" data-id="${item.id}" onclick="speakJapanese(this)">
                  <img src="../assets_flow1/images/Frame 1000007180.png" alt="Mic">
                </a>
                <a style="border: none;" onclick="playVoice('${item.jp}')">
                  <img src="../assets_flow1/images/Frame 1000007182.png" alt="Speaker">
                </a>
              </div>
            </div>
            <div class="card-title">${item.jp}</div>
            <div class="card-content">${item.romaji}</div>
            <div class="card-content">${item.meaning}</div>
          </div>`;
      }
    });

    content.innerHTML = html;
  }

  // Gọi khi trang tải
  displayList();

  // Đóng overlay khi bấm ra ngoài popup
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) {
      overlay.style.display = 'none';
      overlay.innerHTML = '';
    }
  });

  // Hiển thị popup khi nhấn mic
  window.speakJapanese = function (buttonElement) {
    const id = +buttonElement.dataset.id;
    const vocab = vocabularyList.find(v => v.id === id);
    if (!vocab) return;

    overlay.innerHTML = `
      <div class="popup-box">
        <button id="listeningBtn" class="listening-box">Đang nghe bạn nói...</button>
        <div id="ratingSection" class="speech-result" style="display:none;">
          <p class="label">Kết quả giọng nói:</p>
          <div class="spoken-text" id="spokenText">...</div>
          <div class="stars" id="starsDisplay"></div>
          <p class="message" id="ratingMessage"></p>
        </div>

        <div class="card-header">
          <span>Từ vựng:</span>
          <div class="actions">
            <a onclick="startRecognition(${id})">
              <img src="../assets_flow1/images/Frame 1000007180.png" alt="" id="img01">
              <img src="../js_flow1/Frame 1000007180 (1).png" alt="" id="img02" style="display:none;">
            </a>
            <a onclick="playVoice('${vocab.jp}')">
              <img src="../assets_flow1/images/Frame 1000007182.png" alt="">
            </a>
          </div>
        </div>
        <div class="card-title">${vocab.jp}</div>
        <div class="card-content">${vocab.romaji}</div>
        <div class="card-content">${vocab.meaning}</div>
      </div>
    `;
    overlay.style.display = 'flex';
  };

  // Phát âm tiếng Nhật
  window.playVoice = function (text) {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ja-JP";
    window.speechSynthesis.speak(utter);
  };

  // Nhận diện giọng nói
  window.startRecognition = function (id) {
    const img01 = document.getElementById("img01");
    const img02 = document.getElementById("img02");
    const listeningBtn = document.getElementById("listeningBtn");
    const ratingSection = document.getElementById("ratingSection");

    img01.style.display = 'none';
    img02.style.display = 'inline';
    listeningBtn.classList.add("active");

    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      listeningBtn.textContent = "Trình duyệt không hỗ trợ!";
      img01.style.display = 'inline';
      img02.style.display = 'none';
      return;
    }

    const recognition = new SpeechRec();
    recognition.lang = 'ja-JP';
    recognition.start();

    recognition.onresult = function (e) {
      const spokenText = e.results[0][0].transcript.trim();
      document.getElementById("spokenText").textContent = spokenText;

      listeningBtn.style.display = 'none';
      ratingSection.style.display = 'block';
      listeningBtn.classList.remove("active");
      img01.style.display = 'inline';
      img02.style.display = 'none';

      const starsEl = document.getElementById("starsDisplay");
      const ratingEl = document.getElementById("ratingMessage");
      const vocab = vocabularyList.find(v => v.id === id);

      if (!vocab) return;

      if (spokenText === vocab.jp) {
        showStars(5, starsEl);
        ratingEl.textContent = 'Phát âm chính xác!';
      } else if (spokenText.includes(vocab.jp.slice(0, 2))) {
        showStars(3, starsEl);
        ratingEl.textContent = 'Tạm ổn, cần cải thiện!';
      } else {
        showStars(1, starsEl);
        ratingEl.textContent = 'Cần luyện tập thêm.';
      }
    };

    recognition.onerror = function () {
      listeningBtn.textContent = "Không nghe được. Thử lại nhé!";
      listeningBtn.classList.remove("active");
      img01.style.display = 'inline';
      img02.style.display = 'none';
    };
  };

  // Hiển thị đánh giá bằng sao
  function showStars(rating, starsEl) {
    starsEl.innerHTML = '';
    for (let i = 0; i < 5; i++) {
      const s = document.createElement("span");
      s.textContent = '★';
      s.style.color = i < rating ? 'gold' : 'gray';
      s.style.fontSize = '24px';
      s.style.marginRight = '2px';
      starsEl.appendChild(s);
    }
  }
});
