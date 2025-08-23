const validPin = 1234;

const transactionData = [];

// function getInputValueNumber(id) {
//   const inputFiedl = document.getElementById(id);
//   const inputFiedlValue = inputFiedl.value;
//   const inputFieldValueConvt = parent(inputFiedlValue);
//   return inputFieldValueConvt;
// }

// function to get input values
function getInputValueNumber(id) {
  const inputFiedl = parseInt(document.getElementById(id).value);
  return inputFiedl;
}
function getIputValue(id) {
  const inputField = document.getElementById(id).value;
  return inputField;
}
// function to get inner text
function getInnerText(id) {
  const element = parseInt(document.getElementById(id).innerText);
  return element;
}
// function to get/set inner Text
function setInnerText(value) {
  const availableBalance = document.getElementById("availble-bal");
  availableBalance.innerText = value;
}

// add money features

document.getElementById("addMnyBtn").addEventListener("click", function (e) {
  e.preventDefault();

  const bank = getIputValue("bank");
  const acountNmber = getInputValueNumber("acount-Number");
  const amtToadd = getInputValueNumber("amunt-to-add");
  const pin = getInputValueNumber("digit4-pin");
  const availbleBalce = getInnerText("availble-bal");

  if (acountNmber.length < 11) {
    alert("please prove a valid account number");
    return;
  }

  if (pin !== validPin) {
    alert("please enter valid PIN number");
    return;
  }
  console.log(amtToadd, availbleBalce);
  const totalavlBal = amtToadd + availbleBalce;
  setInnerText(totalavlBal);

  const data = {
    name: "Add Money",
    date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);
  console.log(transactionData);
});

// withdraw money features

document.getElementById("withDraw").addEventListener("click", function (e) {
  e.preventDefault();
  console.log("withdraw request");
  const agtNum = getInputValueNumber("agent-Number");
  const amntToOut = getInputValueNumber("amunt-to-out");
  const pins = getInputValueNumber("digit4-pins");
  const availbleBalce = getInnerText("availble-bal");
  if (agtNum.length < 11) {
    alert("please prove a valid account number");
    return;
  }

  if (pins !== validPin) {
    alert("please enter valid PIN number");
    return;
  }
  const totalavlBals = availbleBalce - amntToOut;
  setInnerText(totalavlBals);

  const data = {
    name: "Withdraw Money",
    date: new Date().toLocaleTimeString(),
  };
  transactionData.push(data);
  console.log(transactionData);
});
// transaction features

document
  .getElementById("transaction-btn")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const transactionContainers = document.getElementById(
      "transaction-container"
    );
    transactionContainers.innerText = "";

    for (const data of transactionData) {
      const div = document.createElement("div");
      div.innerHTML = `
            <div class="flex justify-between items-center bg-white rounded-xl p-5 mb-5">
            <div class="flex items-center" >
              <div class=" bg-gray-100 p-3 rounded-full mr-5">
                <img class="mx-auto" src="assets/wallet1.png" alt="">
              </div>
              <div>
                <h1 class="font-bold text-gray-700">${data.name}</h1>
                <p class="text-gray-600">${data.date}</p>
              </div>
            </div>
          <i class="fa-solid fa-ellipsis-vertical"></i>
          </div>
      `;
      transactionContainers.appendChild(div);
    }
  });

// toggling feature

function hideAllForms(id) {
  const forms = document.getElementsByClassName("forms");
  for (const form of forms) {
    form.style.display = "none";
  }
  const sDValue = (document.getElementById(id).style.display = "block");
  return sDValue;
}

// button active toggle

function activeButton(id) {
  const btn = document.getElementsByClassName("active-btn");
  for (const btns of btn) {
    btns.classList.remove("border-[#0874f2]", "bg-[#0874f20d]");
    btns.classList.add("border-gray-300");
  }
  document.getElementById(id).classList.remove("border-gray-300");
  document
    .getElementById(id)
    .classList.add("border-[#0874f2]", "bg-[#0874f20d]");
}

document.getElementById("add-money-btn").addEventListener("click", function () {
  hideAllForms("add-money");
  activeButton("add-money-btn");
});

document.getElementById("cash-out-btn").addEventListener("click", function () {
  hideAllForms("cash-out");
  activeButton("cash-out-btn");
});

document.getElementById("transfer-btn").addEventListener("click", function () {
  hideAllForms("transfer-money");
  activeButton("transfer-btn");
});

document.getElementById("get-bonus-btn").addEventListener("click", function () {
  hideAllForms("bonus-cupon");
  activeButton("get-bonus-btn");
});

document.getElementById("pay-bill-btn").addEventListener("click", function () {
  hideAllForms("pay-bill");
  activeButton("pay-bill-btn");
});
document
  .getElementById("transaction-btn")
  .addEventListener("click", function () {
    hideAllForms("transaction");
    activeButton("transaction-btn");
  });
