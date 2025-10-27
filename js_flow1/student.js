// Dữ liệu từ vựng lưu trữ trong mảng này
let vocabularyList = [
    { id: 1, word: 'おねがいします', romaji: 'onegaishimasu', meaning: 'làm ơn',section:'Chào hỏi' },
    { id: 2,word: 'じょうずですね', romaji: 'jouzudesune', meaning: 'giỏi quá' ,section:'Hội thoại' },
   { id: 3,word: 'もしもし', romaji: 'moshimoshi', meaning: 'alo alo',section:'Chào hỏi'  },
   { id: 4,word: '気をつけて!', romaji: 'kiwotsukete', meaning: 'giữ gìn sức khỏe nhé',section:'Chào hỏi'  },
   { id: 5,word: 'はい、わかります', romaji: 'hai, wakarimasu', meaning: 'Tôi hiểu' ,section:'Chào hỏi' },
   { id: 6,word: 'べつ に かわんあい。。', romaji: 'betsu ni kawanai.', meaning: 'Không có gì đặc biệt.',section:'Chào hỏi'  },
   { id: 7,word: 'すみません', romaji: 'sumimasen', meaning: 'xin lỗi',section:'Chào hỏi'  },
   { id: 8,word: 'ほんき？', romaji: 'honki?', meaning: 'Bạn nói nghiêm túc đấy chứ?',section:'Chào hỏi'  },
   { id: 9,word: 'じゃ、また', romaji: 'ja, mata', meaning: 'gặp lại sau nhé',section:'Chào hỏi' },
   { id: 10,word: 'ほっといて！', romaji: 'hottoite!', meaning: 'Để tôi yên!',section:'Chào hỏi' },
    { id: 11,word: 'ほんと？', romaji: 'honto?', meaning: 'Thật không?',section:'Chào hỏi'},
   { id: 12,word: 'なに か ちがう の？', romaji: 'nani ka chigau no?', meaning: 'Có gì sai khác không?',section:'Chào hỏi' },
   { id: 13,word: 'そう？', romaji: 'sou?', meaning: 'Vậy hả?',section:'Chào hỏi' },
    { id: 14, word: 'こんにちは', romaji: 'konnichiwa', meaning: 'Xin chào',section:'Hội thoại' },
               { id: 203, word: '喘息', romaji: 'zensoku', meaning: 'Hen suyễn' ,section:'Bệnh tật'},

];

// Số lượng từ hiển thị mỗi trang
const ITEMS_PER_PAGE = 3;

// Trang hiện tại đang được hiển thị
let currentPage = 1;

// Khi người dùng nhấn nút "Add" (thêm từ)
document.getElementById('btn-add-students').addEventListener('click', () => {
  // Hiện overlay form thêm từ mới
  document.getElementById('overlay-toggle').style.display = 'flex';
});

// Nút "Huỷ" trong form thêm
document.getElementById('cancelBtn').addEventListener('click', () => {
  // Ẩn form thêm và reset dữ liệu trong form
  document.getElementById('overlay-toggle').style.display = 'none';
  document.getElementById('addStudentForm').reset();
});

// Xử lý khi submit form thêm từ mới
document.getElementById('addStudentForm').addEventListener('submit', function (e) {
  e.preventDefault(); // Ngăn trang web load lại khi submit form

  // Lấy dữ liệu từ form
  const word = document.getElementById('VocabularyWord').value;
  const meaning = document.getElementById('VocabularyMeaning').value;
  const romaji = document.getElementById('VocabularyRomaji').value;
  const section = document.getElementById('studentSection').value;

  // Tạo đối tượng từ mới vs gtri duy nhất, tránh trùng
  const newWord = { id: Date.now(), word, meaning, romaji, section };

  // Thêm vào danh sách
  vocabularyList.push(newWord);

  // Ẩn form và reset form
  document.getElementById('overlay-toggle').style.display = 'none';
  this.reset();

  // Hiển thị lại bảng
  renderTable();
});

// Nút "Huỷ" trong form sửa
document.getElementById('edit-cancel').addEventListener('click', () => {
  document.getElementById('edit-Form').style.display = 'none';
});

// Hàm hiển thị bảng từ vựng
function renderTable() {
  const tbody = document.getElementById('tbody');
  tbody.innerHTML = ''; // Xoá bảng cũ trước khi 

  // Xác định từ vị trí nào đến vị trí nào sẽ hiển thị dựa trên trang hiện tại
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentData = vocabularyList.slice(startIndex, endIndex); // Dữ liệu trang hiện tại

  // Duyệt qua từng từ để tạo hàng trong bảng
  currentData.forEach((item, index) => {
    const row = document.createElement('tr');

    // Gán nội dung cho từng cột trong hàng
    row.innerHTML = `
      <td>${startIndex + index + 1}</td>
      <td>${item.word}</td>
      <td>${item.meaning}</td>
      <td>${item.romaji}</td>
      <td>${item.section}</td>
      <td>
        <button onclick="editItem(${item.id})"><i class="fa-regular fa-pen-to-square"></i></button>
        <button onclick="deleteItem(${item.id})"><i class="fa-solid fa-trash"></i></button>
      </td>
    `;

    tbody.appendChild(row); // Thêm hàng vào bảng
  });

  renderPagination(); // Cập nhật nút phân trang
}






// ID của từ đang được sửa
let currentEditId = null;

// Khi nhấn nút sửa ở từng dòng
function editItem(id) {
  const item = vocabularyList.find((v) => v.id === id); // Tìm từ cần sửa
  if (!item) return;

  // Gán dữ liệu cũ vào form sửa
  document.getElementById('editName').value = item.word;
  document.getElementById('editMeaning').value = item.meaning;
  document.getElementById('editRomaji').value = item.romaji;
  document.getElementById('editSection').value = item.section;

  currentEditId = id; // Ghi lại id đang sửa
  document.getElementById('edit-Form').style.display = 'flex'; // Hiện form sửa
}
// Xử lý khi submit form sửa
document.getElementById('editStudentForm').addEventListener('submit', function (e) {
  e.preventDefault(); // Ngăn reload

  // Lấy dữ liệu mới từ form sửa
  const word = document.getElementById('editName').value;
  const meaning = document.getElementById('editMeaning').value;
  const romaji = document.getElementById('editRomaji').value;
  const section = document.getElementById('editSection').value;

  // Tìm vị trí phần tử cần sửa trong mảng
  const index = vocabularyList.findIndex((v) => v.id === currentEditId);
  if (index !== -1) {
    // Gán lại thông tin mới
    vocabularyList[index] = { id: currentEditId, word, meaning, romaji, section };
  }

  // Ẩn form sửa
  document.getElementById('edit-Form').style.display = 'none';
  renderTable(); // Cập nhật bảng
});

// Hàm xoá từ vựng (với SweetAlert xác nhận)
function deleteItem(id) {
  Swal.fire({
    title: 'Bạn chắc chắn muốn xoá?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Xoá',
    cancelButtonText: 'Huỷ',
  }).then((result) => {
    if (result.isConfirmed) {
      // Xoá phần tử khỏi mảng
      vocabularyList = vocabularyList.filter((v) => v.id !== id);
      renderTable(); // Cập nhật bảng
      Swal.fire('Đã xoá!', '', 'success');
    }
  });
}

// Tạo các nút phân trang
function renderPagination() {
  const totalPages = Math.ceil(vocabularyList.length / ITEMS_PER_PAGE); // Tổng số trang
  const container = document.querySelector('.btnPages');
  container.innerHTML = ''; // Xoá các nút cũ

  // Tạo nút từng trang
  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement('button');
    btn.textContent = i;

    if (i === currentPage) btn.style.fontWeight = 'bold'; // Trang hiện tại tô đậm

    // Gán sự kiện khi nhấn nút số trang
    btn.addEventListener('click', () => {
      currentPage = i;
      renderTable();
    });

    container.appendChild(btn);
  }

  // Bật/tắt nút Prev và Next
  document.getElementById('btnPrev').disabled = currentPage === 1;
  document.getElementById('btnNext').disabled = currentPage === totalPages;

  // Cập nhật dòng thông báo số lượng hiển thị
  const updateText = document.querySelector('.updateStudent p');
  const start = vocabularyList.length === 0 ? 0 : (currentPage - 1) * ITEMS_PER_PAGE + 1;
  const end = Math.min(currentPage * ITEMS_PER_PAGE, vocabularyList.length);
  updateText.textContent = `Showing ${start} to ${end} of ${vocabularyList.length} entries`;
}

// Xử lý nút "Prev" – lùi 1 trang
document.getElementById('btnPrev').addEventListener('click', () => {
  if (currentPage > 1) {
    currentPage--;
    renderTable();
  }
});

// Xử lý nút "Next" – tiến 1 trang
document.getElementById('btnNext').addEventListener('click', () => {
  const totalPages = Math.ceil(vocabularyList.length / ITEMS_PER_PAGE);
  if (currentPage < totalPages) {
    currentPage++;
    renderTable();
  }
});

// Lần đầu load trang sẽ hiển thị bảng
renderTable();