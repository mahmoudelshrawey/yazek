const express = require('express');
const path = require('path');
const bcrypt = require('bcryptjs');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'web')));


function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

app.post('/api/signup', async (req, res) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;


    if (!fullName || !email || !password || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Lütfen tüm alanları doldurun.'
      });
    }

    const cleanName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanName.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Ad Soyad en az 2 karakter olmalıdır.'
      });
    }

    if (!isValidEmail(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: 'Geçerli bir e-posta adresi girin.'
      });
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.])[A-Za-z\d@$!%*?&.]{8,}$/.test(password)) {
      return res.status(400).json({
        success: false,
        message: 'Şifre en az 8 karakter olmalı; büyük harf, küçük harf, rakam ve sembol içermelidir.'
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Şifreler birbiriyle uyuşmuyor.'
      });
    }

    
    const passwordHash = await bcrypt.hash(password, 10);

    const sql = `
      INSERT INTO members (full_name, email, password_hash)
      VALUES (?, ?, ?)
    `;

    db.run(sql, [cleanName, cleanEmail, passwordHash], function (err) {
      if (err) {
        
        if (err.message && err.message.includes('UNIQUE constraint failed: members.email')) {
          return res.status(409).json({
            success: false,
            message: 'Bu e-posta adresi zaten kayıtlı.'
          });
        }
        console.error('prplem while logen in', err.message);
        return res.status(500).json({
          success: false,
          message: 'Sunucu hatası oluştu. Lütfen tekrar deneyin.'
        });
      }

      return res.status(201).json({
        success: true,
        message: 'Kayıt başarıyla tamamlandı!',
        memberId: this.lastID
      });
    });
  } catch (error) {
    console.error('unexpected proplem in /api/signup:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Beklenmeyen bir hata oluştu.'
    });
  }
});


app.post('/api/signin', (req, res) => {
  const { email, password } = req.body || {};

  if (typeof email !== 'string' || typeof password !== 'string' || !email || !password) {
    return res.status(400).json({ success: false, message: 'E-posta ve şifre gereklidir.' });
  }

  const sql = `SELECT full_name, password_hash FROM members WHERE email = ?`;

  db.get(sql, [email.trim().toLowerCase()], async (err, member) => {
    if (err) {
      console.error('Giriş hatası:', err.message);
      return res.status(500).json({ success: false, message: 'Sunucu hatası oluştu.' });
    }

    const isValid = member && await bcrypt.compare(password, member.password_hash);
    if (!isValid) {
      return res.status(401).json({ success: false, message: 'E-posta veya şifre hatalı.' });
    }

    return res.json({ success: true, message: `Hoş geldin, ${member.full_name}!`, fullName: member.full_name });
  });
});





app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'İstenen sayfa veya kaynak bulunamadı (404).'
  });
});


app.use((err, req, res, next) => {
  console.error('Global Error Handler:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Dahili sunucu hatası (500).'
  });
});

app.listen(PORT, () => {
  console.log(`Sunucu çalışıyor: http://localhost:${PORT}`);
});