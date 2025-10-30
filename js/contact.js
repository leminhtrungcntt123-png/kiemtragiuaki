document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value.trim();
    const errorMsg = document.getElementById("error-message");

    if (name === "" || email === "" || subject === "" || message === "") {
        errorMsg.textContent = "Vui lòng nhập đầy đủ các trường bắt buộc.";
        errorMsg.style.color = "red";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        errorMsg.textContent = "Email không hợp lệ. Vui lòng nhập đúng định dạng.";
        errorMsg.style.color = "red";
        return;
    }

    errorMsg.textContent = "Gửi thành công!";
    errorMsg.style.color = "green";
    this.reset();
});