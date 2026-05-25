# Fashion Design Portfolio

Elegant fashion design portfolio web application dengan sistem login username/password custom. Dibangun dengan HTML, CSS, dan JavaScript vanilla - tidak memerlukan build tools atau dependencies.

## 🎨 Fitur Utama

- **Public Gallery**: Galeri publik yang dapat dilihat semua orang tanpa login
- **Authentication**: Sistem login dengan username/password (demo: admin/password123)
- **Upload Designs**: User yang login dapat mengunggah desain fashion dengan title dan description
- **Portfolio Management**: Dashboard untuk mengelola desain yang sudah diupload
- **Image Lightbox**: Viewer gambar dengan fitur zoom (1x-4x), pan, dan keyboard navigation
- **Responsive Design**: Desain responsive untuk desktop, tablet, dan mobile
- **Local Storage**: Data disimpan di browser (tidak perlu server)

## 🚀 Quick Start

### Menggunakan VSCode

1. **Clone atau download repository ini**
   ```bash
   git clone https://github.com/username/fashion-portfolio.git
   cd fashion-portfolio
   ```

2. **Buka di VSCode**
   ```bash
   code .
   ```

3. **Install Live Server Extension** (optional tapi recommended)
   - Buka Extensions di VSCode (Ctrl+Shift+X)
   - Cari "Live Server"
   - Klik Install

4. **Run dengan Live Server**
   - Klik kanan pada `index.html`
   - Pilih "Open with Live Server"
   - Browser akan otomatis membuka aplikasi

### Atau buka langsung di browser
   - Cukup buka file `index.html` di browser Anda

## 📝 Login Credentials

**Demo Account:**
- Username: `admin`
- Password: `password123`

## 📁 Struktur File

```
fashion-portfolio/
├── index.html           # Main HTML file
├── css/
│   └── style.css        # Stylesheet
├── js/
│   └── app.js           # Main JavaScript application
├── README.md            # Documentation
└── .gitignore           # Git ignore file
```

## 🎯 Cara Menggunakan

### 1. Melihat Gallery (Tanpa Login)
- Halaman utama menampilkan semua design yang sudah diupload
- Klik pada gambar untuk membuka lightbox viewer
- Gunakan tombol zoom (+/-) atau scroll untuk zoom
- Drag gambar untuk pan (saat zoom > 1x)
- Tekan ESC untuk menutup lightbox

### 2. Login
- Klik tombol "Login" di navbar
- Masukkan username: `admin` dan password: `password123`
- Klik "Login"

### 3. Upload Design (Setelah Login)
- Klik "My Works" di navbar
- Isi form dengan:
  - **Title**: Nama design (max 255 karakter)
  - **Description**: Deskripsi design (max 2000 karakter)
  - **Image**: Upload gambar (max 10MB)
- Klik "Upload Design"

### 4. Manage Portfolio (Setelah Login)
- Lihat semua design yang sudah diupload
- Klik "View" untuk melihat detail dengan zoom
- Klik "Delete" untuk menghapus design
- Hanya design Anda sendiri yang bisa dihapus

### 5. Logout
- Klik "Logout" di navbar
- Akan kembali ke halaman Gallery

## 🔐 Security Notes

- Data disimpan di **Local Storage** browser (bukan cloud)
- Setiap browser/device memiliki data terpisah
- Untuk production, gunakan backend server dengan database
- Password demo hanya untuk testing

## 💾 Data Storage

Aplikasi menggunakan **Browser Local Storage** untuk menyimpan:
- Data user yang login
- Semua portfolio items (termasuk gambar dalam format base64)

**Catatan**: Data akan hilang jika:
- Menghapus browser cache/cookies
- Membuka di browser/device berbeda
- Menggunakan private/incognito mode

## 🎨 Customization

### Mengubah Warna
Edit file `css/style.css` bagian `:root`:
```css
:root {
    --primary-color: #2c2c2c;
    --secondary-color: #8b7355;
    --accent-color: #d4a574;
    /* ... */
}
```

### Mengubah Credentials
Edit file `js/app.js` bagian `DEMO_CREDENTIALS`:
```javascript
const DEMO_CREDENTIALS = {
    username: 'admin',
    password: 'password123'
};
```

### Menambah Demo Items
Edit file `js/app.js` di fungsi `loadFromLocalStorage()`:
```javascript
portfolioItems = [
    {
        id: 1,
        title: 'Your Design Title',
        description: 'Your design description',
        image: 'image-url-or-base64',
        owner: 'admin',
        date: new Date().toISOString()
    },
    // ... tambah lebih banyak items
];
```

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## 🚀 Deploy ke GitHub Pages

1. **Push ke GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Enable GitHub Pages**
   - Buka Settings repository
   - Scroll ke "GitHub Pages"
   - Pilih branch "main" dan folder "root"
   - Klik Save

3. **Akses aplikasi**
   - URL: `https://username.github.io/fashion-portfolio`

## 🔧 Troubleshooting

### Gambar tidak muncul di lightbox
- Pastikan format gambar didukung (JPG, PNG, GIF, WebP)
- Cek ukuran file (max 10MB)

### Data hilang setelah refresh
- Cek apakah browser menggunakan private/incognito mode
- Cek apakah Local Storage diaktifkan di browser

### Tidak bisa login
- Pastikan username dan password sesuai (case-sensitive)
- Demo: username `admin`, password `password123`

## 📄 License

MIT License - Bebas digunakan untuk personal dan commercial projects

## 👨‍💻 Author

Created with ❤️ for fashion designers

---

**Catatan**: Ini adalah versi client-side. Untuk production dengan multiple users dan persistent database, gunakan backend server seperti Node.js, Laravel, atau Django.
