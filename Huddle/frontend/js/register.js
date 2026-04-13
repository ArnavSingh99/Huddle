let generatedOTP;

function register() {
  let name = document.getElementById("name").value.trim();
  let dob = document.getElementById("dob").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (name === "" || dob === "" || email === "" || password === "") {
    document.getElementById("msg").innerText = "Fill all fields!";
    return;
  }

  generatedOTP = Math.floor(1000 + Math.random() * 9000);

  alert("Your OTP is: " + generatedOTP);

  let userOTP = prompt("Enter OTP:");

  if (parseInt(userOTP) === generatedOTP) {
    // Save temp data
    localStorage.setItem('tempRegisterData', JSON.stringify({
      name: name,
      dob: dob,
      email: email,
      password: password
    }));

    // Init currentUser with name
    localStorage.setItem('currentUser', JSON.stringify({
      name: name,
      photo: 'https://via.placeholder.com/150/667eea/ffffff?text=👤',
      bio: ''
    }));

    document.getElementById("msg").innerText = "Account Created! Redirecting...";
    
    // Go to about
    setTimeout(() => {
      window.location.href = "about.html";
    }, 1000);
  } else {
    document.getElementById("msg").innerText = "Invalid OTP!";
    document.getElementById("msg").style.color = "red";
  }
}
