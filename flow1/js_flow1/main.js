// hạy sau khi toàn bộ nội dung HTML đã được tải
document.addEventListener('DOMContentLoaded', () => {

  // Lấy dữ liệu từ localStorage với key là 'vocabularies', nếu không có thì dùng mảng rỗng
  const listvocab = JSON.parse(localStorage.getItem('vocabularies')) || [];
  

  //Danh sách các chủ đề học từ vựng, mỗi chủ đề có tên, ảnh đại diện và liên kết trang tương ứng
  const topics = [
    { name: 'Chào hỏi', img: 'handshake_3279296 1.png', url: 'hello.html' },
    { name: 'Hội thoại', img: 'chat_3911897 1.png', url: 'kaiwa.html' },
    { name: 'Con số', img: 'numbers_3279274 1.png', url: 'number.html' },
    { name: 'Ngày và Giờ', img: 'calendar_3279263 1.png', url: 'hour.html' },
    { name: 'Phương hướng & Địa điểm', img: 'map_3279922 1.png', url: 'direction.html' },
    { name: 'Phương tiện di lại', img: 'delivery-truck_4779956 1.png', url: 'transportation.html' },
    { name: 'Địa điểm nghỉ ngơi', img: 'home_4124417 1.png', url: 'restlocation.html' },
    { name: 'Ăn uống', img: 'cutlery_3651947 1.png', url: 'food.html' },
    { name: 'Mua sắm', img: 'shopping-cart_4779930 1.png', url: 'shopping.html' },
    { name: 'Thành phố & Tỉnh', img: 'buildings_5438465 1.png', url: 'city.html' },
    { name: 'Quốc gia', img: 'flag_5872945 1.png', url: 'nation.html' },
    { name: 'Danh lam thắng cảnh', img: 'hills_3901245 1.png', url: 'scenic spots.html' },
    { name: 'Gia đình', img: 'family_2992462 1.png', url: 'family.html' },
    { name: 'Hẹn hò', img: 'heart_2526141 1.png', url: 'date.html' },
    { name: 'Khẩn cấp', img: 'sos_3279167 1.png', url: 'sos.html' },
    { name: 'Bệnh tật', img: 'bandage_5877884 1.png', url: 'sick.html' },
    { name: 'Câu đồng âm, khác nghĩa', img: 'chat_3911897 1.png', url: 'different.html' }
  ];

  //Lấy phần tử HTML có id là 'container-grid', nơi chứa các thẻ chủ đề
  const containerGrid = document.getElementById('container-grid');
  containerGrid.innerHTML = ''; // Xóa nội dung cũ (nếu có)

  // Duyệt qua từng chủ đề trong danh sách
  topics.forEach((section, index) => {
    // Đếm số từ vựng thuộc về chủ đề hiện tại (dựa vào field `section` trong mỗi từ vựng)
    const count = listvocab.filter(word => word.section === section.name).length;

    // Tạo một thẻ div đại diện cho 1 chủ đề
    const card = document.createElement('div');
    card.className = 'card'; // Gán class 'card' để áp dụng CSS

    // Gán nội dung HTML cho thẻ card (bao gồm ảnh, tiêu đề, tên chủ đề, số lượng từ)
    card.innerHTML = `
      <img src="../assets_flow1/images/${section.img}" alt="${section.name}" />
      <div class="card-title">Chủ đề</div>
      <div>${section.name}</div>
      <div class="card-desc">${count} từ vựng</div>
    `;

    const topicList = document.getElementById("topic-list");

topics.forEach((topic) => {
  const div = document.createElement("div");
  div.className = "topic-card";
  div.innerHTML = `
    <img src="${topic.img}" alt="${topic.name}" style="width: 60px; height: 60px;"><br>
    <span>${topic.name}</span>
  `;

  div.addEventListener("click", () => {
    // 👉 Lưu URL vào localStorage
    localStorage.setItem("selectedTopicUrl", topic.url);

    // 👉 Chuyển hướng sang trang tương ứng (nếu muốn)
    window.location.href = topic.url;
  });

  topicList.appendChild(div);
});

    // Thêm card vào khu vực hiển thị trên giao diện
    containerGrid.appendChild(card);
  });
});

