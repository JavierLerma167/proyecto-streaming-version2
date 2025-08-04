// auth.js - Versión Supabase
let currentUser = null;

// Escuchar cambios en la autenticación
supabase.auth.onAuthStateChange((event, session) => {
    currentUser = session?.user || null;
    if (currentUser) {
        console.log("Usuario logueado:", currentUser.email);
        updateUIForLoggedInUser(currentUser);
    } else {
        console.log("No hay usuario logueado");
        updateUIForLoggedOutUser();
    }
});

// Registro
async function register(email, password, name) {
    try {
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    name: name
                }
            }
        });
        
        if (error) throw error;
        
        // Redirigir después de registro exitoso
        window.location.href = 'index.html';
        return data;
    } catch (error) {
        console.error("Error en registro:", error.message);
        throw error;
    }
}

// Inicio de sesión
async function login(email, password) {
    try {
        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        });
        
        if (error) throw error;
        
        // Redirigir después de login exitoso
        window.location.href = 'index.html';
        return data;
    } catch (error) {
        console.error("Error en login:", error.message);
        throw error;
    }
}

// Cerrar sesión
async function logout() {
    try {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        
        // Actualizar UI después de logout
        updateUIForLoggedOutUser();
    } catch (error) {
        console.error("Error en logout:", error.message);
        throw error;
    }
}

// Actualizar perfil de usuario
async function updateProfile(name, avatarUrl) {
    try {
        const { error } = await supabase.auth.updateUser({
            data: { name, avatar: avatarUrl }
        });
        if (error) throw error;
        
        // Actualizar UI con los nuevos datos
        if (currentUser) {
            currentUser.user_metadata = { ...currentUser.user_metadata, name, avatar: avatarUrl };
            updateUIForLoggedInUser(currentUser);
        }
    } catch (error) {
        console.error("Error actualizando perfil:", error.message);
        throw error;
    }
}

// Actualizar UI para usuario logueado
function updateUIForLoggedInUser(user) {
    // Aquí implementas la lógica para actualizar tu interfaz de usuario
    // Ejemplo:
    const authElements = document.querySelectorAll('.auth-only');
    const unauthElements = document.querySelectorAll('.unauth-only');
    
    authElements.forEach(el => el.style.display = 'block');
    unauthElements.forEach(el => el.style.display = 'none');
    
    // Mostrar información del usuario si hay elementos para ello
    const userDisplayElements = document.querySelectorAll('.user-name, .user-email, .user-avatar');
    if (userDisplayElements.length > 0) {
        const userName = user.user_metadata?.name || user.email;
        const userEmail = user.email;
        const userAvatar = user.user_metadata?.avatar || 'default-avatar.png';
        
        userDisplayElements.forEach(el => {
            if (el.classList.contains('user-name')) {
                el.textContent = userName;
            } else if (el.classList.contains('user-email')) {
                el.textContent = userEmail;
            } else if (el.classList.contains('user-avatar')) {
                el.src = userAvatar;
            }
        });
    }
}

// Actualizar UI para usuario no logueado
function updateUIForLoggedOutUser() {
    // Aquí implementas la lógica para actualizar tu interfaz de usuario
    // Ejemplo:
    const authElements = document.querySelectorAll('.auth-only');
    const unauthElements = document.querySelectorAll('.unauth-only');
    
    authElements.forEach(el => el.style.display = 'none');
    unauthElements.forEach(el => el.style.display = 'block');
    
    // Limpiar información de usuario si hay elementos para ello
    const userDisplayElements = document.querySelectorAll('.user-name, .user-email, .user-avatar');
    userDisplayElements.forEach(el => {
        if (el.classList.contains('user-name') || el.classList.contains('user-email')) {
            el.textContent = '';
        } else if (el.classList.contains('user-avatar')) {
            el.src = 'default-avatar.png';
        }
    });
}

// Opcional: Función para verificar el estado de autenticación al cargar la página
async function checkAuthState() {
    const { data: { user } } = await supabase.auth.getUser();
    currentUser = user || null;
    if (currentUser) {
        updateUIForLoggedInUser(currentUser);
    } else {
        updateUIForLoggedOutUser();
    }
}

// Llamar a checkAuthState cuando se carga el script
checkAuthState();

// Exportar funciones si es necesario (dependiendo de tu configuración de módulos)
export { 
    currentUser, 
    register, 
    login, 
    logout, 
    updateProfile, 
    updateUIForLoggedInUser, 
    updateUIForLoggedOutUser 
};