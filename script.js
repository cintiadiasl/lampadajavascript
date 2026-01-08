const turnOn = document.getElementById('turnOn');
const turnOff = document.getElementById('turnOff');
const lampada = document.getElementById('lampada');

function isLampadaBroken() {
  return lampada.src.indexOf ('quebrada') > -1;
}

function lampadaOn() {
  if (!isLampadaBroken ()) {
    lampada.src = './img/ligada_II.png';
  }
}

function lampadaOff() {
  if (!isLampadaBroken ()) {
    lampada.src = './img/desligada_II.png';
  }
}

function lampadaBroken() {
  lampada.src = './img/quebrada_II.png';
}
 

turnOn.addEventListener('click', lampadaOn);
turnOff.addEventListener('click', lampadaOff);
lampada.addEventListener('mouseover', lampadaOn);
lampada.addEventListener('mouseleave', lampadaOff);
lampada.addEventListener('dblclick', lampadaBroken);