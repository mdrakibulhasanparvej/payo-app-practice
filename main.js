// add money features
const validPin = 1234;

document.getElementById("addMnyBtn").addEventListener("click", function (e) {
  e.preventDefault();

  const bank = document.getElementById("bank").value;
  const acountNmber = document.getElementById("acount-Number").value;
  const amtToadd = parseInt(document.getElementById("amunt-to-add").value);
  const pin = parseInt(document.getElementById("digit4-pin").value);
  const availbleBalce = parseInt(
    document.getElementById("availble-bal").innerText
  );

  if (acountNmber.length < 11) {
    alert("please prove a valid account number");
    return;
  }

  if (pin !== validPin) {
    alert("please enter valid PIN number");
    return;
  }
  const totalavlBal = amtToadd + availbleBalce;
  document.getElementById("availble-bal").innerText = totalavlBal;
});

// withdraw money features

document.getElementById("withDraw").addEventListener("click", function (e) {
  e.preventDefault();
  console.log("withdraw request");
  const agtNum = document.getElementById("agent-Number").value;
  const amntToOut = parseInt(document.getElementById("amunt-to-out").value);
  const pins = parseInt(document.getElementById("digit4-pins").value);
  const availbleBalce = parseInt(
    document.getElementById("availble-bal").innerText
  );
  if (agtNum.length < 11) {
    alert("please prove a valid account number");
    return;
  }

  if (pins !== validPin) {
    alert("please enter valid PIN number");
    return;
  }
  const totalavlBals = availbleBalce - amntToOut;
  document.getElementById("availble-bal").innerText = totalavlBals;
});

// toggling feature

document.getElementById("add-money-btn").addEventListener("click", function () {
  document.getElementById("cash-out").style.display = "none";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("bonus-cupon").style.display = "none";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("add-money").style.display = "block";
});

document.getElementById("cash-out-btn").addEventListener("click", function () {
  document.getElementById("add-money").style.display = "none";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("bonus-cupon").style.display = "none";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("cash-out").style.display = "block";
});

document.getElementById("transfer-btn").addEventListener("click", function () {
  document.getElementById("cash-out").style.display = "none";
  document.getElementById("add-money").style.display = "none";
  document.getElementById("bonus-cupon").style.display = "none";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("transfer-money").style.display = "block";
});

document.getElementById("get-bonus-btn").addEventListener("click", function () {
  document.getElementById("cash-out").style.display = "none";
  document.getElementById("add-money").style.display = "none";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("pay-bill").style.display = "none";
  document.getElementById("bonus-cupon").style.display = "block";
});

document.getElementById("pay-bill-btn").addEventListener("click", function () {
  document.getElementById("cash-out").style.display = "none";
  document.getElementById("add-money").style.display = "none";
  document.getElementById("transfer-money").style.display = "none";
  document.getElementById("bonus-cupon").style.display = "none";
  document.getElementById("pay-bill").style.display = "block";
});
