let replyDrop1 = document.getElementsByClassName("replyDrop1");
let drop = document.getElementById("drop");
let answer = document.getElementById("answer");
let selected = null; // Biến toàn cục để lưu phần tử đang được kéo

// Thêm sự kiện dragstart cho từng phần tử replyDrop1
for (let reply of replyDrop1) {
    reply.addEventListener("dragstart", function (e) {
        selected = e.target; // Lưu phần tử được kéo
    });
}

// Thêm sự kiện dragover và drop cho khu vực drop
drop.addEventListener("dragover", function (e) {
    e.preventDefault(); // Cho phép thả
});

drop.addEventListener("drop", function (e) {
    if (selected) {
        // Kiểm tra xem drop đã chứa phần tử replyDrop1 nào chưa
        const currentReply = drop.querySelector(".replyDrop1");
        if (currentReply) {
            // Nếu có, đẩy phần tử hiện tại về answer
            answer.appendChild(currentReply);
        }
        // Thêm phần tử được kéo vào drop
        drop.appendChild(selected);
        selected = null; // Đặt lại selected
    }
});

// Thêm sự kiện dragover và drop cho khu vực answer (để trả lại phần tử)
answer.addEventListener("dragover", function (e) {
    e.preventDefault(); // Cho phép thả
});

answer.addEventListener("drop", function (e) {
    if (selected) {
        answer.appendChild(selected); // Thêm phần tử được kéo vào answer
        selected = null; // Đặt lại selected
    }
});