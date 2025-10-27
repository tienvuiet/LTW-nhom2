let replyDrop41 = document.getElementsByClassName("replyDrop41");
let sentenceBox = document.getElementById("drop4");
let answer4 = document.getElementsByClassName("replyDrop4");
let selected = null; // Biến toàn cục để lưu phần tử đang được kéo

// Thêm sự kiện dragstart cho từng phần tử replyDrop41
for (let reply of replyDrop41) {
    reply.addEventListener("dragstart", function (e) {
        selected = e.target; // Lưu phần tử được kéo
    });
}

// Thêm sự kiện dragover và drop cho khu vực sentenceBox
sentenceBox.addEventListener("dragover", function (e) {
    e.preventDefault(); // Cho phép thả
});

sentenceBox.addEventListener("drop", function (e) {
    e.preventDefault();
    if (selected) {
        // Thêm phần tử được kéo vào sentenceBox
        sentenceBox.appendChild(selected);
        selected = null; // Đặt lại selected
    }
});

// Thêm sự kiện dragover và drop cho các khu vực answer4 (để trả lại phần tử)
for (let answer of answer4) {
    answer.addEventListener("dragover", function (e) {
        e.preventDefault(); // Cho phép thả
    });

    answer.addEventListener("drop", function (e) {
        e.preventDefault();
        if (selected) {
            answer.appendChild(selected); // Thêm phần tử được kéo vào answer4
            selected = null; // Đặt lại selected
        }
    });
}
// Trong mã JavaScript của bạn
sentenceBox.addEventListener("drop", function (e) {
    e.preventDefault();
    if (selected) {
        // Thêm phần tử vào sentenceBox
        sentenceBox.appendChild(selected);

        // Tạo placeholder để giữ bố cục trong replyDrop4
        const placeholder = document.createElement("div");
        placeholder.className = "replyDrop41 placeholder";
        placeholder.style.visibility = "hidden"; // Ẩn nhưng vẫn chiếm không gian
        selected.parentElement.appendChild(placeholder);

        selected = null;
    }
});

// Thêm CSS cho placeholder
const style = document.createElement("style");
style.innerHTML = `
    .placeholder {
        padding: 12px 20px;
        border-radius: 16px;
        border: 1px solid transparent;
        width: auto;
        height: auto;
    }
`;
document.head.appendChild(style);