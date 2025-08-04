// nav.js - Controlador de navegación y auth
document.addEventListener('DOMContentLoaded', async () => {
  // Elementos comunes
  const authButton = document.getElementById('authButton');
  const profileLink = document.querySelector('a[href="profile.html"]');
  
  // Verificar estado de autenticación
  const { data: { user } } = await supabase.auth.getUser();
  
  if (user) {
    // Usuario logueado
    authButton.textContent = 'Cerrar Sesión';
    authButton.href = '#';
    authButton.onclick = () => supabase.auth.signOut();
    
    if (profileLink) {
      profileLink.style.display = 'block';
    }
  } else {
    // Usuario no logueado
    authButton.textContent = 'Iniciar Sesión';
    authButton.href = 'login.html';
    
    if (profileLink) {
      profileLink.style.display = 'none';
    }
  }
});