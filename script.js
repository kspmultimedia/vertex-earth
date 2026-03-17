//guide to do corresponding countries and/or continents: 
//https://dev.to/shreyvijayvargiya/working-with-react-globegl-getting-started-to-advance-in-200-lines-of-code-3oi3

let isRotating = true;

const playBtn = document.getElementById('playBtn');  
function initializeController() {
  playBtn.style.border = "1px solid #F15526";
  playBtn.addEventListener('click', playPause);
}

function playPause() {
  isRotating = !isRotating;
  playBtn.innerHTML = isRotating ? "STOP ROTATION" : "ROTATE EARTH";
  window.toggleRotation();
}

window.onload = initializeController;