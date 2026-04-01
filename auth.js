// Simple client-side auth for demo purposes only (no real security)
(function(){
  const qs = new URLSearchParams(location.search);
  const next = qs.get('next') || 'index.html';

  function getUsers(){ return JSON.parse(localStorage.getItem('users'))||[] }
  function saveUsers(u){ localStorage.setItem('users', JSON.stringify(u)) }

  const tabLogin = document.getElementById('tabLogin');
  const tabSignup = document.getElementById('tabSignup');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  tabLogin.addEventListener('click', ()=>{ tabLogin.classList.add('active'); tabSignup.classList.remove('active'); loginForm.classList.add('active'); signupForm.classList.remove('active'); });
  tabSignup.addEventListener('click', ()=>{ tabSignup.classList.add('active'); tabLogin.classList.remove('active'); signupForm.classList.add('active'); loginForm.classList.remove('active'); });

  loginForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const users = getUsers();
    const user = users.find(u=>u.email===email && u.password===password);
    if(!user){ alert('Invalid credentials. Try signing up.'); return }
    localStorage.setItem('currentUser', user.id);
    location.href = next;
  });

  signupForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const users = getUsers();
    if(users.find(u=>u.email===email)){ alert('Email already registered. Please login.'); return }
    const id = 'u_' + Date.now();
    const newUser = { id, name, email, password, wishlist: [], enrolled: [] };
    users.push(newUser);
    saveUsers(users);
    localStorage.setItem('currentUser', id);
    location.href = next;
  });
})();
