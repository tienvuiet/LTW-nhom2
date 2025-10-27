document.addEventListener("DOMContentLoaded", function () {
    const btnLogin = document.getElementById("login");
    const loginMenu = document.getElementById("loginMenu");
    const avatarImage = document.getElementById("avatarImage");
    const avatarMenu = document.getElementById("avatarMenu");
    const btnLogout = document.getElementById("logout");

    // Kiểm tra trạng thái đăng nhập từ localStorage
    if (localStorage.getItem("isLoggedIn") === "true") {
        // Người dùng đã đăng nhập
        loginMenu.style.display = "none";
        avatarImage.style.display = "block";
        btnLogin.style.display = "none";

        // Ẩn menu tùy theo vai trò người dùng
        const role = localStorage.getItem("role");
        const adminLink = document.querySelector("#avatarMenu a[href*='dashboard.html']");
        const infoLink = document.querySelector("#avatarMenu a[href='#']");

        if (role === "admin") {
            if (infoLink) infoLink.style.display = "none"; // Ẩn "Thông tin cá nhân"
        } else if (role === "student") {
            if (adminLink) adminLink.style.display = "none"; // Ẩn "Quản lý admin"
        }
    } else {
        // Người dùng chưa đăng nhập
        loginMenu.style.display = "flex";
        avatarImage.style.display = "none";
        btnLogin.style.display = "block";
    }

    // Hiện menu đăng nhập khi di chuột vào nút đăng nhập
    btnLogin.addEventListener("mouseenter", function () {
        loginMenu.style.display = "flex";
    });

    // Ẩn menu đăng nhập khi rời chuột khỏi nút đăng nhập hoặc menu
    btnLogin.addEventListener("mouseleave", function () {
        setTimeout(() => {
            if (!loginMenu.matches(":hover")) {
                loginMenu.style.display = "none";
            }
        }, 200);
    });

    // Hiện menu avatar khi di chuột vào ảnh avatar
    avatarImage.addEventListener("mouseenter", function () {
        avatarMenu.style.display = "flex";
    });

    // Ẩn menu avatar khi rời chuột
    avatarImage.addEventListener("mouseleave", function () {
        setTimeout(() => {
            if (!avatarMenu.matches(":hover")) {
                avatarMenu.style.display = "none";
            }
        }, 200);
    });

    avatarMenu.addEventListener("mouseenter", function () {
        avatarMenu.style.display = "flex";
    });

    avatarMenu.addEventListener("mouseleave", function () {
        avatarMenu.style.display = "none";
    });

    // Xử lý đăng xuất
    btnLogout.addEventListener("click", function (event) {
        event.preventDefault();

        localStorage.setItem("isLoggedIn", "false");
        localStorage.removeItem("role");

        loginMenu.style.display = "flex";
        avatarImage.style.display = "none";
        avatarMenu.style.display = "none";
        btnLogin.style.display = "block";

        window.location.href = "../../flow5/html_flow5/Homepage.html";
    });

});
