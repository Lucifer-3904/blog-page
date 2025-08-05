
document.getElementById('blogForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const title = document.getElementById('blogTitle').value;
  const content = document.getElementById('blogContent').value;
  const display = document.getElementById('postedBlogs');
  const post = document.createElement('div');
  post.innerHTML = `<h4>${title}</h4><p>${content}</p>`;
  display.appendChild(post);
  this.reset();
});

document.getElementById('contactForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('contactStatus').textContent = "Thanks! We'll get back to you.";
  this.reset();
});

document.getElementById('loginForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const pass = document.getElementById('loginPassword').value;
  document.getElementById('loginStatus').textContent = (email && pass) ? "Login successful (mock)" : "Enter valid credentials";
});

document.getElementById('signupForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('signupStatus').textContent = "You are now signed up (mock)!";
  this.reset();
});
