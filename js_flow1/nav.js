document.addEventListener("DOMContentLoaded", function () {
    const btnLogin = document.getElementById("login");
    const loginMenu = document.getElementById("loginMenu");
    const imgLogin = document.getElementById("imgLogin");
    // Ẩn menu ban đầu
    loginMenu.style.display = "none";
    imgLogin.style.display = "none";
    // Hiện menu khi di chuột vào nút
    btnLogin.addEventListener("mouseenter", function () {
        loginMenu.style.display = "flex";
    });

    // Ẩn menu khi rời chuột khỏi nút hoặc khỏi menu
    btnLogin.addEventListener("mouseleave", function () {
        setTimeout(() => {
            if (!loginMenu.matches(":hover")) {
                loginMenu.style.display = "none";
            }
        }, 200);
    });

    loginMenu.addEventListener("mouseleave", function () {
        loginMenu.style.display = "none";
    });

    loginMenu.addEventListener("mouseenter", function () {
        loginMenu.style.display = "flex";
    });
}); 
