// Modal İşlemleri
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');
const loginModal = document.getElementById('loginModal');
const registerModal = document.getElementById('registerModal');
const closeLogin = document.getElementById('closeLogin');
const closeRegister = document.getElementById('closeRegister');
const showRegister = document.getElementById('showRegister');
const showLogin = document.getElementById('showLogin');

if (loginBtn) {
  loginBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
}

if (registerBtn) {
  registerBtn.addEventListener('click', () => {
    registerModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
}

if (closeLogin) {
  closeLogin.addEventListener('click', () => {
    loginModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  });
}

if (closeRegister) {
  closeRegister.addEventListener('click', () => {
    registerModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  });
}

if (showRegister) {
  showRegister.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.remove('active');
    registerModal.classList.add('active');
  });
}

if (showLogin) {
  showLogin.addEventListener('click', (e) => {
    e.preventDefault();
    registerModal.classList.remove('active');
    loginModal.classList.add('active');
  });
}

// Modal dışına tıklanınca kapatma
window.addEventListener('click', (e) => {
  if (e.target === loginModal) {
    loginModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
  if (e.target === registerModal) {
    registerModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }
});
