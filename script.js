// loging button funcionality

document.getElementById("loginButton").addEventListener("click", function (e) {
  e.preventDefault();
  const mobileNumber = 12345678910;
  const pinNumber = 1234;
  const mobileNumerValue = document.getElementById("mobile-Number").value;
  const mobNumConvt = parseInt(mobileNumerValue);
  const pinNumberValue = document.getElementById("pin-Number").value;
  const pinNumConvt = parseInt(pinNumberValue);

  if (mobNumConvt === mobileNumber && pinNumConvt === pinNumber) {
    window.location.href = "main.html";
  } else {
    alert("ivalid credentials");
  }
});
