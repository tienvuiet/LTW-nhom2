document.addEventListener("DOMContentLoaded", function () {
    const btnLogin = document.getElementById("btnLogin");

    // Validate login
    btnLogin.onclick = function () {
        const inputEmail = document.getElementById("email").value.trim();
        const inputPassword = document.getElementById("password-login").value.trim();
        let checkEmail = true;
        let checkPassword = true;
        // validate email
        if (inputEmail === "") {
            checkEmail = false;
            Swal.fire({
                icon: "error",
                title: "Lỗi Email",
                text: "Email không được để trống. Vui lòng nhập email của bạn.",
            });
            return;
        } else if (!inputEmail.includes("@")) {
            checkEmail = false;
            Swal.fire({
                icon: "error",
                title: "Lỗi Email",
                text: "Email không hợp lệ. Vui lòng kiểm tra lại định dạng.",
            });
            return;
        }

        // Validate password
        if (inputPassword === "") {
            checkPassword = false;
            Swal.fire({
                icon: "error",
                title: "Lỗi Password",
                text: "Password không được để trống. Vui lòng nhập Password của bạn.",
            });
            return;
        } else if (inputPassword < 8) {
            checkPassword = false;
            Swal.fire({
                icon: "error",
                title: "Lỗi Password",
                text: "Mật khẩu tối thiểu trên 8 ký tự. Vui lòng kiểm tra lại.",
            });
            return;
        }

        // Lưu tài khoản admin vào localStorage
        const adminAccount = {
            email: "admin@gmail.com",
            password: "admin123"
        };
        localStorage.setItem("adminAccount", JSON.stringify(adminAccount));

        // Load từ localStorage và trích xuất username và password
        const storedAccount = JSON.parse(localStorage.getItem("adminAccount"));
        const email = storedAccount.email;
        const password = storedAccount.password;

        // Login thành công
        if (checkEmail === true && checkPassword === true && email === inputEmail && password === inputPassword) {
            Swal.fire({
                title: "Đăng nhập thành công",
                icon: "success",
                draggable: true
            });
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("role", "admin"); 
            setTimeout(() => {
                window.location.href = "../../flow5/html_flow5/Homepage.html";
            }, 2000)
            return;
        } else {
            Swal.fire({
                icon: "error",
                title: "Email hoặc mật khẩu Sai!",
                text: "Kiểm tra lại Email và Mật khẩu.",
            });
            return;
        }

    };
    // Phần hiển thị và ẩn mật khẩu
    const iconEye1 = document.getElementById("icon-eye1");
    const iconEye2 = document.getElementById("icon-eye2");
    const passwordInput = document.getElementById("password-login");
    iconEye1.style.display = "block";
    iconEye2.style.display = "none";
    document.getElementById("toggle-password").onclick = function () {
        // Kiểm tra trạng thái hiện tại của icon
        if (iconEye1.style.display === "flex") {
            // Chuyển sang trạng thái hiện mật khẩu
            iconEye1.style.display = "none";
            iconEye2.style.display = "flex";
            passwordInput.type = "text";
        } else {
            // Chuyển sang trạng thái ẩn mật khẩu
            iconEye1.style.display = "flex";
            iconEye2.style.display = "none";
            passwordInput.type = "password";
        }
    };
});