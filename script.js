// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
```

---

## 📦 Cara Upload ke Hosting:

1. **Buat 3 file** dengan nama:
   - `index.html`
   - `style.css`
   - `script.js`

2. **Upload ke hosting** (3 file ini dalam 1 folder yang sama)

3. **Struktur folder** di hosting:
```
   public_html/
   ├── index.html
   ├── style.css
   └── script.js