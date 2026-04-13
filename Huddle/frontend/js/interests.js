function toggle(btn) {
  btn.classList.toggle("selected");
  updateContinue();
}

function updateContinue() {
  const selectedCount = document.querySelectorAll('.options button.selected').length;
  if (selectedCount > 0) {
    document.getElementById('continueBtn').style.display = 'block';
  } else {
    document.getElementById('continueBtn').style.display = 'none';
  }
}

function next() {
  // Save selected interests
  const selectedBtns = document.querySelectorAll('.options button.selected');
  const interests = Array.from(selectedBtns).map(btn => btn.textContent).join(',');
  
  let tempData = JSON.parse(localStorage.getItem('tempRegisterData') || '{}');
  tempData.interests = interests;
  localStorage.setItem('tempRegisterData', JSON.stringify(tempData));

  window.location.href = "customize.html";
}

function skip() {
  let tempData = JSON.parse(localStorage.getItem('tempRegisterData') || '{}');
  tempData.interests = '';
  localStorage.setItem('tempRegisterData', JSON.stringify(tempData));
  window.location.href = "customize.html";
}
