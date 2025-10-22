// Variables globales
let users = JSON.parse(localStorage.getItem('users')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Funciones globales
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

function toggleDropdown() {
    const dropdown = document.getElementById('dropdown');
    if (dropdown) {
        dropdown.classList.toggle('active');
    }
}

// Cerrar dropdown al hacer clic fuera
document.addEventListener('click', function(e) {
    if (!e.target.closest('.user-menu')) {
        const dropdowns = document.querySelectorAll('.dropdown');
        dropdowns.forEach(d => d.classList.remove('active'));
    }
});

function showError(elementId, message) {
    const el = document.getElementById(elementId);
    el.innerHTML = `<div class="error">${message}</div>`;
    setTimeout(() => el.innerHTML = '', 5000);
}

function showSuccess(elementId, message) {
    const el = document.getElementById(elementId);
    el.innerHTML = `<div class="success">${message}</div>`;
}
```

---

## 🎉 ¡Características del Foro!

✅ **Publicar posts** con texto
✅ **Me gusta** en publicaciones
✅ **Comentarios** en tiempo real
✅ **Eliminar** tus propios posts y comentarios
✅ **Ver perfil** de cada usuario
✅ **Timestamps** (hace 5m, hace 2h, etc.)
✅ **Diseño tipo Facebook/Twitter**
✅ **100% funcional** sin backend

## 📂 Estructura final:
```
tu-repositorio/
├── index.html      ← FORO (página principal)
├── login.html      ← Login
├── register.html   ← Registro
├── perfil.html     ← Perfil
├── styles.css      ← Estilos (actualizado)
└── app.js          ← JavaScript común
