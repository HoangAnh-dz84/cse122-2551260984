document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registerForm");
  const alertContainer = document.getElementById("alertContainer");

  // Hàm tránh chèn mã HTML khi hiển thị dữ liệu người dùng nhập
  function escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    // Chuẩn hóa khoảng trắng ở các trường văn bản
    const textFields = [
      document.getElementById("fullName"),
      document.getElementById("studentId"),
      document.getElementById("email"),
      document.getElementById("goal"),
    ];

    textFields.forEach((field) => {
      field.value = field.value.trim();
    });

    if (!form.checkValidity()) {
      event.stopPropagation();
      form.classList.add("was-validated");
      alertContainer.className = "mb-3 d-none";
      alertContainer.innerHTML = "";

      const firstInvalid = form.querySelector(":invalid");
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    form.classList.add("was-validated");

    // Thu thập dữ liệu hợp lệ
    const fullName = document.getElementById("fullName").value;
    const studentId = document.getElementById("studentId").value;
    const email = document.getElementById("email").value;
    const className = document.getElementById("className").value;
    const checkedSkill = document.querySelector(
      'input[name="favoriteSkill"]:checked'
    );
    const selectedSkill = checkedSkill ? checkedSkill.value : "Chưa chọn";
    const goal = document.getElementById("goal").value;

    // Hiển thị thông báo .alert.alert-success xác nhận thông tin đăng ký
    alertContainer.className = "alert alert-success mb-3";
    alertContainer.innerHTML = `
      <h2 class="alert-heading h6 fw-bold mb-2">Đăng ký thành công!</h2>
      <ul class="mb-0 ps-3">
        <li><strong>Họ và tên:</strong> ${escapeHtml(fullName)}</li>
        <li><strong>Mã sinh viên:</strong> ${escapeHtml(studentId)}</li>
        <li><strong>Email:</strong> ${escapeHtml(email)}</li>
        <li><strong>Lớp:</strong> ${escapeHtml(className)}</li>
        <li><strong>Kỹ năng yêu thích:</strong> ${escapeHtml(selectedSkill)}</li>
        <li><strong>Mục tiêu tham gia:</strong> ${escapeHtml(goal)}</li>
      </ul>
    `;
  });

  // Xóa trạng thái báo lỗi và ẩn thông báo khi nhấn "Nhập lại"
  form.addEventListener("reset", function () {
    form.classList.remove("was-validated");
    alertContainer.className = "mb-3 d-none";
    alertContainer.innerHTML = "";
  });
});
