const showToast = (type) => {
  const container = document.getElementById("toast-container");

  const messages = {
    success: "Thành công!",
    error: "Có lỗi xảy ra!",
    info: "Thông tin!",
    warning: "Cảnh báo!"
  };

  const icons = {
    success: "✔",
    error: "✖",
    info: "ℹ",
    warning: "⚠"
  };

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;

  toast.innerHTML = `
    <strong>${icons[type]}</strong> ${messages[type]}
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
};