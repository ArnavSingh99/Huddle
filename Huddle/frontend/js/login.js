function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  // Admin login
  if (email === "admin@huddle.com" && password === "admin123") {
    alert("Admin Login Successful");
    localStorage.setItem('currentUser', JSON.stringify({
      name: 'Admin',
      photo: 'https://via.placeholder.com/150/667eea/ffffff?text=👨‍💼',
      bio: 'Huddle Admin',
      dob: '', gender: '', interests: '', email: email
    }));
    window.location.href = "home.html";
    return;
  }

  // User login
  if (email !== "" && password !== "") {
    // Load existing user data
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      // Fallback mock
      localStorage.setItem('currentUser', JSON.stringify({
        name: email.split('@')[0],
        photo: 'https://via.placeholder.com/150/667eea/ffffff?text=👤',
        bio: '',
        dob: '', gender: '', interests: '', email: email
      }));
    }
    document.getElementById("msg").innerText = "Login Successful!";
    window.location.href = "home.html";
  } else {
    document.getElementById("msg").innerText = "Invalid Login!";
    document.getElementById("msg").style.color = "red";
  }
}
