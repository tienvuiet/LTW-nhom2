document.addEventListener("DOMContentLoaded", function () {
  // Danh sách từ vựng chứa các từ tiếng Nhật, romaji (phiên âm La tinh) và nghĩa
  const vocabularyList = [
    { id: 1, jp: 'おねがいします', romaji: 'onegaishimasu', meaning: 'làm ơn' },
    { id: 2, jp: 'じょうずですね', romaji: 'jouzudesune', meaning: 'giỏi quá' },
    { id: 3, jp: 'もしもし', romaji: 'moshimoshi', meaning: 'alo alo' },
    { id: 4, jp: '気をつけて!', romaji: 'kiwotsukete', meaning: 'giữ gìn sức khỏe nhé' },
    { id: 5, jp: 'はい、わかります', romaji: 'hai, wakarimasu', meaning: 'Tôi hiểu' },
    { id: 6, jp: 'べつ に かわんあい。。', romaji: 'betsu ni kawanai.', meaning: 'Không có gì đặc biệt.' },
    { id: 7, jp: 'すみません', romaji: 'sumimasen', meaning: 'xin lỗi' },
    { id: 8, jp: 'ほんき？', romaji: 'honki?', meaning: 'Bạn nói nghiêm túc đấy chứ?' },
    { id: 9, jp: 'じゃ、また', romaji: 'ja, mata', meaning: 'gặp lại sau nhé' },
    { id: 10, jp: 'ほっといて！', romaji: 'hottoite!', meaning: 'Để tôi yên!' },
    { id: 11, jp: 'ほんと？', romaji: 'honto?', meaning: 'Thật không?' },
    { id: 12, jp: 'なに か ちがう の？', romaji: 'nani ka chigau no?', meaning: 'Có gì sai khác không?' },
    { id: 13, jp: 'そう？', romaji: 'sou?', meaning: 'Vậy hả?' }
  ];
const listeningBtn = document.getElementById("listeningBtn"); // Nút đang nghe giọng nói
  // Hàm hiển thị danh sách từ vựng lên trang web
  function displayList() {
    const content = document.getElementById("content-list"); // Lấy phần tử chứa danh sách từ vựng
    let html = ''; // Khởi tạo chuỗi HTML rỗng để xây dựng nội dung

    // Duyệt qua từng mục từ vựng và tạo HTML cho chúng
    vocabularyList.forEach((item, index) => {
      html += `
        <div class="card" data-index="${index}">
          <div class="card-header">
            <span>Từ vựng:</span>
            <div class="actions">
              <!-- Nút mic để bắt đầu nhận diện giọng nói -->
              <a style="border: none;" data-id="${item.id}" onclick="speakJapanese(this)">
                <img src="../assets_flow1/images/Frame 1000007180.png" alt="Mic">
              </a>
              <!-- Nút loa để phát âm từ -->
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

    // Gán HTML đã tạo vào phần tử chứa danh sách từ vựng
    content.innerHTML = html;
  }

  // Gọi hàm displayList để hiển thị danh sách từ vựng khi trang tải xong
  displayList();

  const overlay = document.getElementById("overlay"); // Overlay hiển thị khi chọn từ

  // Lắng nghe sự kiện đóng popup khi click ngoài nó
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) {
      overlay.style.display = 'none'; // Ẩn overlay
      overlay.innerHTML = ''; // Xóa nội dung của popup
    }
  });

  // Hàm khi nút mic được nhấn
  window.speakJapanese = function (buttonElement) {
    const id = +buttonElement.dataset.id; // Lấy ID từ thuộc tính data-id của nút
    const vocab = vocabularyList.find(v => v.id === id); // Tìm từ vựng tương ứng

    if (!vocab) return; // Nếu không tìm thấy từ vựng thì dừng lại
    // Hiển thị popup với chi tiết từ vựng đã chọn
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
      
            <a onclick="playVoice('${vocab.jp}')"><img src="../assets_flow1/images/Frame 1000007182.png" alt=""></a>
          </div>
        
        </div>
       <div class="card-title" >${vocab.jp}</div>
        <div class="card-content">${vocab.romaji}</div>
        <div class="card-content">${vocab.meaning}</div>

      </div>`;

    overlay.style.display = 'flex'; // Hiển thị overlay popup
  };

  // Hàm phát âm của từ vựng bằng SpeechSynthesis API
  window.playVoice = function (text) {
    const utter = new SpeechSynthesisUtterance(text); // Tạo đối tượng phát âm với từ cần phát
    utter.lang = "ja-JP"; // Cài đặt ngôn ngữ là Nhật Bản
    window.speechSynthesis.speak(utter); // Dùng SpeechSynthesis API để phát âm
  };

  // Hàm bắt đầu nhận diện giọng nói khi nhấn nút mic
  window.startRecognition = function (id) {
    const img01 = document.getElementById("img01"); // Ảnh biểu thị mic
    const img02 = document.getElementById("img02"); // Ảnh biểu thị trạng thái nói
    img01.style.display = 'none'; // Ẩn ảnh mic
    img02.style.display = 'inline'; // Hiển thị ảnh trạng thái nói

    const listeningBtn = document.getElementById("listeningBtn"); // Nút đang nghe giọng nói
    const ratingSection = document.getElementById("ratingSection"); // Phần hiển thị đánh giá kết quả

    listeningBtn.classList.add("active"); // Đánh dấu nút đang hoạt động khi đang nghe

    // Kiểm tra xem trình duyệt có hỗ trợ SpeechRecognition API không
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      listeningBtn.classList.remove("active"); // Hủy đánh dấu nút hoạt động
      img01.style.display = 'inline'; // Hiển thị lại ảnh mic
      img02.style.display = 'none'; // Ẩn ảnh trạng thái nói
      return;
    }

    // Tạo đối tượng nhận diện giọng nói mới
    const recognition = new SpeechRec();
    recognition.lang = 'ja-JP'; // Cài đặt ngôn ngữ nhận diện là Nhật Bản
    recognition.start(); // Bắt đầu nhận diện giọng nói

    // Xử lý kết quả khi nhận diện giọng nói thành công
    recognition.onresult = function (e) {
      const spokenText = e.results[0][0].transcript.trim(); // Lấy văn bản nhận diện được
      document.getElementById("spokenText").textContent = spokenText; // Hiển thị văn bản nhận diện

       listeningBtn.style.display = 'none'; // Ẩn nút "Đang nghe"
    ratingSection.style.display = 'block'; // Hiển thị kết quả

      listeningBtn.classList.remove("active"); // Hủy trạng thái hoạt động của nút
      ratingSection.style.display = 'block'; // Hiển thị phần đánh giá kết quả
      img01.style.display = 'inline'; // Hiển thị ảnh mic
      img02.style.display = 'none'; // Ẩn ảnh trạng thái nói

      const starsEl = document.getElementById("starsDisplay"); // Phần hiển thị sao đánh giá
      const ratingEl = document.getElementById("ratingMessage"); // Phần hiển thị thông báo đánh giá
      const vocab = vocabularyList.find(v => v.id === id); // Lấy từ vựng tương ứng

      // Kiểm tra xem văn bản nhận diện có khớp với từ vựng không và đánh giá phát âm
      if (spokenText === vocab.jp) {
        showStars(5, starsEl); // 5 sao nếu phát âm chính xác
        ratingEl.textContent = 'Phát âm chính xác!';
      } else if (spokenText.includes(vocab.jp.slice(0, 2))) {
        showStars(3, starsEl); // 3 sao nếu phát âm đúng phần nào
        ratingEl.textContent = 'Tạm ổn, cần cải thiện!';
      } else {
        showStars(1, starsEl); // 1 sao nếu phát âm sai
        ratingEl.textContent = 'Cần luyện tập thêm.';
      }
    };

    // Xử lý lỗi khi nhận diện giọng nói không thành công
    recognition.onerror = function () {
     if (listeningBtn.innerText === "Đang nghe bạn nói...") {
    listeningBtn.innerText = "Không nghe được. Thử lại nhé!";
} else {
    listeningBtn.innerText = "Đang nghe bạn nói...";
}

       a.style.display = 'flex'; // Hiển thị overlay popup

      listeningBtn.classList.remove("active"); // Hủy trạng thái hoạt động của nút
          overlay.style.display = 'flex'; // Hiển thị overlay popup
      img01.style.display = 'inline'; // Hiển thị lại ảnh mic
      img02.style.display = 'none'; // Ẩn ảnh trạng thái nói
    };
  };

  // Hàm hiển thị sao đánh giá
  function showStars(rating, starsEl) {
    starsEl.innerHTML = ''; // Xóa bất kỳ sao nào trước đó
    for (let i = 0; i < 5; i++) {
      const s = document.createElement("span"); // Tạo phần tử span cho mỗi sao
      s.textContent = '★'; // Đặt ký tự sao
      s.style.color = i < rating ? 'gold' : 'gray'; // Màu sao (vàng nếu đã đánh giá, xám nếu chưa)
      s.style.fontSize = '24px'; // Kích thước chữ sao
      s.style.marginRight = '2px'; // Khoảng cách giữa các sao
      starsEl.appendChild(s); // Thêm sao vào phần hiển thị sao
    }
  }

  
}); 
