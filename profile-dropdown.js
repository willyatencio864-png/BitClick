// profile-dropdown.js - maneja la UI del perfil y persiste estado en localStorage
(function(){
    function updateAuthStateProfile(){
        console.log('[profile-dropdown] updateAuthStateProfile running');
        const loginLink = document.getElementById('loginLink');
        const profileDropdown = document.getElementById('profileDropdown');
        const dropdownName = document.getElementById('dropdownName');
        const profileAvatarSmall = document.getElementById('profileAvatar');
        const profileAvatarLarge = document.getElementById('profileAvatarLarge');
        const profileRole = document.getElementById('profileRole');

        // Preferencia: localStorage, pero fallback a sessionStorage por seguridad
        let nombre = localStorage.getItem('nombre');
        let nombreSource = 'localStorage';
        if (!nombre) {
            nombre = sessionStorage.getItem('nombre');
            if (nombre) nombreSource = 'sessionStorage';
        }
        console.log('[profile-dropdown] nombre =', nombre, ' (source:', nombreSource + ')');

        let esVendedor = null;
        if (localStorage.getItem('esVendedor') !== null) {
            esVendedor = localStorage.getItem('esVendedor') === 'true';
        } else if (sessionStorage.getItem('esVendedor') !== null) {
            esVendedor = sessionStorage.getItem('esVendedor') === 'true';
        } else {
            esVendedor = false;
        }

        if (nombre) {
            if (loginLink) loginLink.style.display = 'none';
            if (profileDropdown) {
                profileDropdown.classList.remove('profile-dropdown-hidden');
                profileDropdown.setAttribute('aria-hidden','false');
            }
            if (dropdownName) dropdownName.textContent = nombre;
            if (profileRole) profileRole.textContent = esVendedor ? 'Vendedor' : 'Comprador';

            const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(nombre)}&background=8b5cf6&color=fff&rounded=true`;
            if (profileAvatarSmall) profileAvatarSmall.src = avatarUrl;
            if (profileAvatarLarge) profileAvatarLarge.src = avatarUrl;
        } else {
            if (loginLink) loginLink.style.display = '';
            if (profileDropdown) {
                profileDropdown.classList.add('profile-dropdown-hidden');
                profileDropdown.setAttribute('aria-hidden','true');
            }
        }
    }

    function initProfileDropdown(){
        const profileToggle = document.getElementById('profileToggle');
        const profileDropdown = document.getElementById('profileDropdown');
        const logoutDropdown = document.getElementById('logoutDropdown');
        const sellerToggle = document.getElementById('sellerToggle');

        if (!profileDropdown) return;

        // toggle
        if (profileToggle){
            profileToggle.addEventListener('click',(e)=>{
                e.stopPropagation();
                profileDropdown.classList.toggle('active');
                // update aria-expanded
                const expanded = profileDropdown.classList.contains('active');
                profileToggle.setAttribute('aria-expanded', expanded ? 'true' : 'false');
            });
        }

        // close on outside click
        document.addEventListener('click',(e)=>{
            if (!profileDropdown.contains(e.target)) profileDropdown.classList.remove('active');
        });

        // logout
        if (logoutDropdown){
            logoutDropdown.addEventListener('click',(e)=>{
                e.preventDefault();
                localStorage.removeItem('token');
                localStorage.removeItem('nombre');
                localStorage.removeItem('esVendedor');
                updateAuthStateProfile();
                // redirect to login page
                window.location.href = 'Untitled-1.html';
            });
        }

        // seller toggle
        if (sellerToggle){
            sellerToggle.addEventListener('click',(e)=>{
                e.preventDefault();
                const es = localStorage.getItem('esVendedor') === 'true';
                localStorage.setItem('esVendedor', es ? 'false' : 'true');
                updateAuthStateProfile();
                alert(es ? 'Has vuelto a modo Comprador' : 'Has cambiado a modo Vendedor');
            });
        }
    }

    // Inicializar tanto si DOM ya listo como si no
    if (document.readyState === 'loading'){
        document.addEventListener('DOMContentLoaded', ()=>{ updateAuthStateProfile(); initProfileDropdown(); });
    } else {
        updateAuthStateProfile(); initProfileDropdown();
    }

    // también actualizar en load y pageshow (para navegación back/forward)
    window.addEventListener('load', ()=>{ updateAuthStateProfile(); });
    window.addEventListener('pageshow', ()=>{ updateAuthStateProfile(); });
})();
