
document.addEventListener("DOMContentLoaded", function () {
    const vocabularyList = [
        { id: 1, jp: 'こんにちは', romaji: 'konnichiwa', meaning: 'Xin chào' },
        { id: 2, jp: 'おはようございます', romaji: 'ohayou gozaimasu', meaning: 'Chào buổi sáng' },
        { id: 3, jp: 'こんばんは', romaji: 'konbanwa', meaning: 'Chào buổi tối' },
        { id: 4, jp: 'さようなら', romaji: 'sayounara', meaning: 'Tạm biệt' },
        { id: 5, jp: 'おやすみなさい', romaji: 'oyasuminasai', meaning: 'Chúc ngủ ngon' },
        { id: 6, jp: 'ありがとうございます', romaji: 'arigatou gozaimasu', meaning: 'Cảm ơn' },
        { id: 7, jp: 'すみません', romaji: 'sumimasen', meaning: 'Xin lỗi / Làm phiền chút' },
        { id: 8, jp: 'どういたしまして', romaji: 'dou itashimashite', meaning: 'Không có chi' },
        { id: 9, jp: 'はい', romaji: 'hai', meaning: 'Vâng / Có' },
        { id: 10, jp: 'いいえ', romaji: 'iie', meaning: 'Không' },
        { id: 11, jp: 'わかりました', romaji: 'wakarimashita', meaning: 'Tôi đã hiểu' },
        { id: 12, jp: 'もういちどおねがいします', romaji: 'mou ichido onegaishimasu', meaning: 'Làm ơn nhắc lại lần nữa' },
        { id: 13, jp: 'ゆっくりいってください', romaji: 'yukkuri itte kudasai', meaning: 'Làm ơn nói chậm lại' }
      ];
      
  
    // Hiển thị danh sách từ vựng
    function displaylist() {
      const content = document.getElementById("content-list");
      let html = '';
      vocabularyList.forEach((item, index) => {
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
      });
      content.innerHTML = html;
    }
  
    displaylist();
  
    const overlay = document.getElementById("overlay");
  
    // Đóng popup khi ấn ra ngoài
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) {
        overlay.style.display = 'none';
        overlay.innerHTML = ''; // clear nội dung popup
      }
    });
  
    // Phát âm từ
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
                <img src="../assets_flow1/images/maxresdefault.jpg" alt="" id="img02" style="display:none;">
              </a>
              <a onclick="playVoice('${vocab.jp}')"><img src="../assets_flow1/images/Frame 1000007182.png" alt=""></a>
            </div>
          </div>
  
          <div class="card-title">${vocab.jp}</div>
          <div class="card-content">${vocab.romaji}</div>
          <div class="card-content">${vocab.meaning}</div>
        </div>`;
  
      overlay.style.display = 'flex';
    };
  
    window.playVoice = function (text) {
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "ja-JP";
      window.speechSynthesis.speak(utter);
    };
  
    window.startRecognition = function (id) {
      const img01 = document.getElementById("img01");
      const img02 = document.getElementById("img02");
      img01.style.display = 'none';
      img02.style.display = 'inline';
  
      const listeningBtn = document.getElementById("listeningBtn");
      const ratingSection = document.getElementById("ratingSection");
  
      listeningBtn.classList.add("active");
  
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRec) {
        alert("Trình duyệt không hỗ trợ nhận diện giọng nói.");
        listeningBtn.classList.remove("active");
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
  
        listeningBtn.classList.remove("active");
        ratingSection.style.display = 'block';
        img01.style.display = 'inline';
        img02.style.display = 'none';
  
        const starsEl = document.getElementById("starsDisplay");
        const ratingEl = document.getElementById("ratingMessage");
        const vocab = vocabularyList.find(v => v.id === id);
  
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
        listeningBtn.classList.remove("active");
        alert("Có lỗi khi nhận diện giọng nói.");
      };
    };
  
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
  
    window.startRecording = function () {
      console.log("Đang ghi âm...");

    };
  });
  
