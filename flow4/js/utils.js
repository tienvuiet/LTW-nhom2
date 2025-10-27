fetch("../../flow4/html/header_edu_admin.html")
    .then(respone => respone.text())
    .then(data => {
        const header = document.getElementById("header");
        if (header) {
            header.innerHTML = data;
        }
    })
    .catch(error => console.error("Lỗi khi tải header:", error));

    