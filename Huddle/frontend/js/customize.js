let count = 0;

function addInterest() {
  let input = document.getElementById("customInput").value.trim();

  if (input === "" || count >= 50) return;

  let div = document.getElementById("list");

  div.innerHTML += "<p>• " + input + "</p>";

  count++;
  document.getElementById("customInput").value = "";
  updateContinue();
}

function updateContinue() {
  if (count > 0) {
    document.getElementById('continueBtn').style.display = 'block';
  } else {
    document.getElementById('continueBtn').style.display = 'none';
  }
}

function next() {
  // Save custom interests
  const customInterests = Array.from(document.querySelectorAll('#list p')).map(p => p.textContent.replace('• ', '')).join(',');
  
  let tempData = JSON.parse(localStorage.getItem('tempRegisterData') || '{}');
  tempData.customInterests = customInterests;
  
  // Finalize currentUser (merge all)
  let currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  Object.assign(currentUser, {
    dob: tempData.dob || '',
    gender: tempData.gender || '',
    interests: (tempData.interests || '') + ',' + customInterests,
    email: tempData.email || ''
  });
  
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  
  // Save to users list for login
  let users = JSON.parse(localStorage.getItem('users') || '[]');
  users.push(currentUser);
  localStorage.setItem('users', JSON.stringify(users));
  
  localStorage.removeItem('tempRegisterData'); // Cleanup
  
  window.location.href = "home.html";
}

function skip() {
  let tempData = JSON.parse(localStorage.getItem('tempRegisterData') || '{}');
  
  let currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  Object.assign(currentUser, {
    dob: tempData.dob || '',
    gender: tempData.gender || '',
    interests: tempData.interests || '',
    email: tempData.email || ''
  });
  
  localStorage.setItem('currentUser', JSON.stringify(currentUser));
  
  // Save to users list for login
  let users = JSON.parse(localStorage.getItem('users') || '[]');
  users.push(currentUser);
  localStorage.setItem('users', JSON.stringify(users));
  
  localStorage.removeItem('tempRegisterData');
  
  window.location.href = "home.html";
}
