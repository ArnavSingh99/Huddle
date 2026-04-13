let selectedGender = "";

function selectGender(g) {
  selectedGender = g;

  document.getElementById("continueBtn").style.display = "block";
}

function next() {
  // Load temp data, append gender
  let tempData = JSON.parse(localStorage.getItem('tempRegisterData') || '{}');
  tempData.gender = selectedGender;
  localStorage.setItem('tempRegisterData', JSON.stringify(tempData));

  window.location.href = "interests.html";
}
