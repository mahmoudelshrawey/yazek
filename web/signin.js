const form = document.getElementById("signinForm");
const message = document.getElementById("message");

function showMessage(text, isSuccess) {
  message.textContent = text;
  message.className = isSuccess ? "success" : "error";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = {
    email: form.email.value.trim(),
    password: form.password.value
  };

  if (!data.email || !data.password) return showMessage("E-posta ve şifre gereklidir.");

  try {
    const response = await fetch("/api/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    showMessage(result.message, result.success);
    if (result.success) {
      // Kullanıcının adını tarayıcıda sakla ve ana sayfaya git
      localStorage.setItem("userName", result.fullName);
      window.location.href = "index.html";
    }
  } catch (error) {
    showMessage("Sunucuya bağlanılamadı.");
  }
});
