
const links = `
  <li><a href="Gündem.html">Gündem</a></li>
  <li><a href="Hakkımızda.html">Hakkımızda</a></li>
  <li><a href="Etkinliklerimiz.html">Etkinliklerimiz</a></li>
  <li><a href="signin.html">Giriş yap</a></li>`;

class SiteHeader extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <header class="container">
        <div class="mo">
          <a class="a d" href="index.html"><img src="img/ortakoy.jpg" alt="YAZEK"></a>
          <h1 class="a w">Topkapı Üniversitesi Yapay Zeka Kulübü</h1>
          <a class="a v" href="signup.html"><button>Kayıt ol</button></a>
        </div>
      </header>
      <nav class="container"><div class="mo"><ul class="m">${links}</ul></div></nav>`;

    if (localStorage.getItem("userName")) this.showUser();
  }

 
  showUser() {
    const signinItem = this.querySelector('.m a[href="signin.html"]').parentElement;
    signinItem.textContent = localStorage.getItem("userName");
    signinItem.className = "user-name";

    const logoutItem = document.createElement("li");
    logoutItem.innerHTML = `<button type="button" class="logout">Çıkış yap</button>`;
    logoutItem.querySelector("button").addEventListener("click", () => {
      localStorage.removeItem("userName");
      window.location.href = "signin.html";
    });
    signinItem.after(logoutItem);

    // Giriş yapan kullanıcıya "Kayıt ol" düğmesi gösterilmez
    this.querySelector(".v").style.visibility = "hidden";
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
<footer class="site-footer">
  <div class="footer-container">
    <div class="footer-col">
      <h3>YAZEK</h3>
      <p>
        Topkapı Üniversitesi Yapay Zeka Kulübü. Yapay zeka, veri bilimi ve yazılım teknolojileri alanında üreten öğrenci topluluğu.
      </p>
    </div>

    <div class="footer-col">
      <h3>Hızlı Bağlantılar</h3>
      <ul class="footer-links">
        <li><a href="Gündem.html">Gündem</a></li>
        <li><a href="Hakkımızda.html">Hakkımızda</a></li>
        <li><a href="Etkinliklerimiz.html">Etkinliklerimiz</a></li>
        <li><a href="signup.html">Kayıt ol</a></li>
      </ul>
    </div>

    <div class="footer-col">
      <h3>İletişim</h3>
      <ul class="footer-links">
        <li>E-posta: <a href="mailto:yazek@topkapi.edu.tr">yazek@topkapi.edu.tr</a></li>
        <li>Konum: İstanbul Topkapı Üniversitesi</li>
      </ul>
    </div>

    <div class="footer-col">
      <h3>Sosyal Medya</h3>
      <ul class="footer-links">
        <li><a href="#" target="_blank" rel="noopener">Instagram</a></li>
        <li><a href="#" target="_blank" rel="noopener">LinkedIn</a></li>
        <li><a href="#" target="_blank" rel="noopener">GitHub</a></li>
      </ul>
    </div>
  </div>

  <div class="footer-bottom">
    &copy; 2026 Topkapı Üniversitesi Yapay Zeka Kulübü (YAZEK). Tüm hakları saklıdır.
  </div>
</footer>`;
  }
}

customElements.define("site-header", SiteHeader);
customElements.define("site-footer", SiteFooter);
