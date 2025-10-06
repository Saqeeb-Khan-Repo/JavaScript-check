const Mycheckbox = document.getElementById("Mycheckbox");

const visabtn = document.getElementById("visabtn");

const Mcardbtn = document.getElementById("Mcardbtn");

const btnResult = document.getElementById("btnResult");
const paypal = document.getElementById("paypal");
const payment = document.getElementById("payment");

const Submit = document.getElementById("Submit");

Submit.onclick = function () {
  if (Mycheckbox.checked) {
    btnResult.textContent = " Congrates 🥳  Your are Subscibed ";
  } else {
    btnResult.textContent = "Your are 🤨 not Subscibed ";
  }

  if (visabtn.checked) {
    payment.textContent = `your paying with visa`;
  } else if (Mcardbtn.checked) {
    payment.textContent = `your paying with MasterCard`;
  } else if (paypal.checked) {
    payment.textContent = `your paying with paypal`;
  } else {
    payment.textContent = `please select payment type`;
  }
};
