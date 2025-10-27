// Hiển thị nội dung bảng hiragana
function showContent(contentId, button) {
    // Ẩn tất cả nội dung
    const contents = document.querySelectorAll('.content');
    contents.forEach(content => content.style.display = 'none');

    // Hiển thị phần tử tương ứng
    const selectedContent = document.getElementById(contentId);

    if (selectedContent) {
        selectedContent.style.display = 'block';

        // Nếu là 1 trong 3 ID giống nhau -> thêm cùng 1 nội dung
        if (contentId === 'bang-chu-cai' || contentId === 'bien-am' || contentId === 'am-ghep') {
            selectedContent.innerHTML = `
                <ul>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <li onclick="handleClick()"><h3>ん</h3><p>a</p></li>
                    <!-- Thêm các mục khác nếu cần -->
                </ul>
            `;
        }

        if (contentId === 'truong-am' || contentId === 'am-ngat') {
            selectedContent.innerHTML = `
                <h4 class="title-truong-am">I. Khái niệm</h4>
                    <div class="content-truong-am">
                        <p>1. Mẫu câu:</p>
                        <p>&#8226; Danh từ 1 は Danh từ 2 です</p>
                        <p>&#8226; Danh từ 1 là danh từ 2</p>
                    </div>

                    <h4 class="title-truong-am">II. Cách ghi</h4>
                    <div class="content-truong-am">
                        <p>a. Trợ từ 「は</p>
                        <p>Trợ từ 「は」 biểu thị rằng danh từ đứng trước nó là chủ đề của câu.</p>
                        <p>Người nói đặt 「は」 sau chủ đề mà mình muốn nói đến và lập thành câu bằng cách thêm
                            phía sau「は」những thông tin trần thuật vị ngữ</p>
                        <p>Chú ý: 「は」 đọc là 「わ」trong trường hợp 「は」 là trợ từ.</p>
                    </div>

                    <h4 class="title-truong-am">III. Cách viết</h4>
                    <div class="content-truong-am">
                        <p>a. Trợ từ 「は</p>
                        <p>Trợ từ 「は」 biểu thị rằng danh từ đứng trước nó là chủ đề của câu.</p>
                        <p>Người nói đặt 「は」 sau chủ đề mà mình muốn nói đến và lập thành câu bằng cách thêm
                            phía sau「は」những thông tin trần thuật vị ngữ</p>
                        <p>Chú ý: 「は」 đọc là 「わ」trong trường hợp 「は」 là trợ từ.</p>
                    </div> 
                 `;
        }

        // Cập nhật nút đang được chọn
        const buttons = document.querySelectorAll('.menu-content button');
        buttons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
    }
}

document.getElementById('popupOverlay').addEventListener('click', function (e) {
    const popup = document.querySelector('.container-topup');
    if (!popup.contains(e.target)) {
        this.style.display = 'none';
    }
});

// load trang khi mở trang hiển thị nội dung đầu tiên
window.onload = function () {
    const bangChuCai = document.getElementById("bang-chu-cai");
    bangChuCai.style.display = 'block';
    bangChuCai.innerHTML = `
        <ul>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <li onclick="handleClick(this)"><h3>ん</h3><p>a</p></li>
            <!-- Thêm các mục khác nếu cần -->
        </ul>
    `;

    // Kích hoạt mục đầu tiên
    const firstItem = bangChuCai.querySelector("ul li");
    if (firstItem) {
        handleClick(firstItem);
    }
    // Nếu có các button menu khác
    const buttons = document.querySelectorAll('.menu-content button');
    if (buttons.length > 0) {
        buttons.forEach(btn => btn.classList.remove('active'));
        buttons[0].classList.add('active'); // Bật nút đầu tiên
    }

    const popupOverlay = document.getElementById("popupOverlay");
    popupOverlay.style.display = "none";  // Đảm bảo popup ẩn khi trang được 
    const defaultButton = document.querySelector('.item-hiragana button[data-target="hiragana"]');
    if (defaultButton) {
        defaultButton.click();
    }
}

// âm thanh phát âm chữ cái
function voice(text) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ja-JP'; // Chọn tiếng Nhật
    speechSynthesis.speak(utterance);
}


// Hàm toggle để hiển thị/ẩn popup khi nhấn vào phần tử
function handleClick() {
    const popupOverlay = document.getElementById("popupOverlay");

    // Kiểm tra trạng thái hiển thị và thay đổi
    if (popupOverlay.style.display === "flex") {
        popupOverlay.style.display = "none";  // Ẩn khi đang hiển thị
    } else {
        popupOverlay.style.display = "flex";  // Hiển thị khi đang ẩn
    }
}


// Nút bấm chuyển trang 
const buttons = document.querySelectorAll('.item-hiragana button');
const contentSections = document.querySelectorAll('.content-section');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        // Xóa active khỏi tất cả nút
        buttons.forEach(btn => btn.classList.remove('active'));
        // Ẩn toàn bộ nội dung
        contentSections.forEach(section => section.style.display = 'none');

        // Gán active vào nút được click
        button.classList.add('active');

        // Hiển thị phần nội dung tương ứng
        const targetId = button.getAttribute('data-target');
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.style.display = 'block';
        }
    });
});

