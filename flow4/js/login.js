document.addEventListener("DOMContentLoaded", function () {
    // Load dữ liệu
    let studentList = JSON.parse(localStorage.getItem("studentsList"));
    // Phần submit
    const btnLogin = document.getElementById("btnLogin");
    // Phần hiển thị mật khẩu 
    const eye01 = document.getElementById("icon-eye1");
    const eye02 = document.getElementById("icon-eye2");
    const passwordInput = document.getElementById("password-login");

    // Phần login và quên mật khẩu
    const forgetPassword = document.getElementById("forgetPasswordPage");
    const btnForgotPassword = document.getElementById("btnForgotPassword");
    const btnBackToLogin = document.getElementById("btnBackToLogin");
    // Thiết lập ban đầu
    eye01.style.display = "flex";
    eye02.style.display = "none";

    document.getElementById("toggle-password").addEventListener("click", function () {
        // Kiểm tra trạng thái hiện tại của icon
        if (eye01.style.display === "flex") {
            // Chuyển sang trạng thái hiện mật khẩu
            eye01.style.display = "none";
            eye02.style.display = "flex";
            passwordInput.type = "text";
        } else {
            // Chuyển sang trạng thái ẩn mật khẩu
            eye01.style.display = "flex";
            eye02.style.display = "none";
            passwordInput.type = "password";
        }
    });

    // Phần login và quên mật khẩu
    loginPage.style.display = "block";
    forgetPassword.style.display = "none";

    btnForgotPassword.addEventListener("click", function () {
        // Kiểm tra trạng thái hiện tại của trang đăng nhập
        if (loginPage.style.display === "block") {
            // Chuyển trạng thái sang quên mật khẩu
            loginPage.style.display = "none";
            forgetPassword.style.display = "block";
        } else {
            loginPage.style.display = "block";
            forgetPassword.style.display = "none";
        }
    });

    btnBackToLogin.addEventListener("click", function () {
        // Kiểm tra trạng thái của trang quên mật khẩu
        if (forgetPassword.style.display = "block") {
            loginPage.style.display = "block";
            forgetPassword.style.display = "none";
        } else {
            loginPage.style.display = "none";
            forgetPassword.style.display = "block";
        }
    });

    // validate login 
    btnLogin.onclick = function () {
        const inputEmail = document.getElementById("username").value.trim();
        const inputPassword = document.getElementById("password-login").value.trim();
        let checkEmail = true;
        let checkPassword = true;

        // Validate password
        if (inputPassword === "") {
            checkPassword = false;
            Swal.fire({
                icon: "error",
                title: "Lỗi Password",
                text: "Password không được để trống. Vui lòng nhập Password của bạn.",
            });
        } else if (inputPassword.length < 8) {
            checkPassword = false;
            Swal.fire({
                icon: "error",
                title: "Lỗi Password",
                text: "Mật khẩu tối thiểu trên 8 ký tự. Vui lòng kiểm tra lại.",
            });
        }

        // Validate email
        if (inputEmail === "") {
            checkEmail = false;
            Swal.fire({
                icon: "error",
                title: "Lỗi Email",
                text: "Email không được để trống. Vui lòng nhập email của bạn.",
            });
        } else if (!inputEmail.includes("@")) {
            checkEmail = false;
            Swal.fire({
                icon: "error",
                title: "Lỗi Email",
                text: "Email không hợp lệ. Vui lòng kiểm tra lại định dạng.",
            });
        }

        // Nếu email hoặc password không hợp lệ, dừng lại
        if (!checkEmail || !checkPassword) return;

        // Kiểm tra tài khoản
        const user = studentList.find(item => item.email === inputEmail && item.password === inputPassword);

        if (user) {
            // Đăng nhập thành công
            Swal.fire({
                title: "Đăng nhập thành công",
                icon: "success",
                draggable: true
            });

            // Lưu thông tin đăng nhập vào localStorage
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("role", "student");
            // Chuyển hướng người dùng sau 2 giây
            setTimeout(() => {
                window.location.href = "../../flow5/html_flow5/Homepage.html";
            }, 2000);
        }
        else {
            Swal.fire({
                icon: "error",
                title: "Email hoặc mật khẩu Sai!",
                text: "Kiểm tra lại Email và Mật khẩu.",
            });
        }
    };

    // Phàn forgot Pass
    document.getElementById("btnForgotLogin").onclick = function () {
        const random = Math.floor(100000 + Math.random() * 90000000); // Mật khẩu mới
        const usernameForgot = document.getElementById("usernameForgot").value.trim();

        // Kiểm tra rỗng và định dạng email
        if (usernameForgot === "") {
            Swal.fire({
                icon: "error",
                title: "Lỗi Email",
                text: "Email không được để trống. Vui lòng nhập email của bạn.",
            });

            return;
        }
        if (!usernameForgot.includes("@")) {
            Swal.fire({
                icon: "error",
                title: "Lỗi Email",
                text: "Email không hợp lệ. Vui lòng kiểm tra lại định dạng.",
            });
            return;
        }

        // Tìm user trong danh sách
        const foundUser = studentList.find(item => item.email === usernameForgot);

        if (foundUser) {
            // Gán lại mật khẩu mới
            foundUser.password = String(random);

            // Cập nhật lại localStorage
            localStorage.setItem("studentsList", JSON.stringify(studentList));

            // Hiển thị mật khẩu và cho phép click để sao chép
            Swal.fire({
                icon: "success",
                title: "Mật khẩu mới của bạn là:",
                html: `<span id="copyPass" style="font-weight:bold; font-size:20px; color:#2563eb; cursor:pointer;">${random}</span><br><small>Nhấn để sao chép</small>`,
                didOpen: () => {
                    document.getElementById("copyPass").addEventListener("click", () => {
                        navigator.clipboard.writeText(random.toString()).then(() => {
                            Swal.fire({
                                icon: "success",
                                title: "Đã sao chép mật khẩu!",
                                timer: 1500,
                                showConfirmButton: false,
                            });
                        });
                    });
                }
            });
        } else {
            Swal.fire({
                icon: "error",
                title: "Không tìm thấy email",
                text: "Không có tài khoản nào khớp với email đã nhập.",
            });
        }
    };



});