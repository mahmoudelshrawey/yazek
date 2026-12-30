const form = document.getElementById("signupForm");
const message = document.getElementById("message");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.])[A-Za-z\d@$!%*?&.]{8,}$/;

function showMessage(text, isSuccess) {
  message.textContent = text;
  message.className = isSuccess ? "success" : "error";
}

document.getElementById("showPassword").addEventListener("change", (event) => {
  const type = event.target.checked ? "text" : "password";
  form.password.type = type;
  form.confirmPassword.type = type;
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = {
    fullName: form.fullName.value.trim(),
    email: form.email.value.trim(),
    password: form.password.value,
    confirmPassword: form.confirmPassword.value
  };

  if (data.fullName.length < 2) return showMessage("Ad Soyad en az 2 karakter olmalıdır.");
  if (!emailPattern.test(data.email)) return showMessage("Geçerli bir e-posta adresi girin.");
  if (!passwordPattern.test(data.password)) {
    return showMessage("Şifre en az 8 karakter olmalı; büyük harf, küçük harf, rakam ve sembol (@$!%*?&.) içermelidir.");
  }
  if (data.password !== data.confirmPassword) return showMessage("Şifreler uyuşmuyor.");

  try {
    const response = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    showMessage(result.message, result.success);
    if (result.success) {
      form.reset();
      // Başarı mesajı görünsün diye kısa bir süre bekleyip giriş sayfasına git
      form.querySelector("button[type=submit]").disabled = true;
      setTimeout(() => (window.location.href = "signin.html"), 1500);
    }
  } catch (error) {
    showMessage("Sunucuya bağlanılamadı.");
  }
});
