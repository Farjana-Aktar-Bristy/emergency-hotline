const state = {
  heartCount: 0,
  coinCount: 100,
  copyCount: 0,
};

// var callHistory = [];

const heartButtons = document.getElementsByClassName("card-heart-icon");

for (const heartBtn of heartButtons) {
  heartBtn.addEventListener("click", function (event) {
    state.heartCount = state.heartCount + 1;
    updateUi();
  });
}

const copyButtons = document.getElementsByClassName("card-copy-btn");

for (const copyBtn of copyButtons) {
  copyBtn.addEventListener("click", function (event) {
    state.copyCount = state.copyCount + 1;
    const textToCopy =
      event.target.parentElement.previousElementSibling.children[2].innerText;
    navigator.clipboard.writeText(textToCopy).then(function () {
      alert("Number copied : " + textToCopy);
    });
    updateUi();
  });
}

const callButtons = document.getElementsByClassName("card-call-btn");

for (const callBtn of callButtons) {
  callBtn.addEventListener("click", function (event) {
    if (state.coinCount <= 0) {
      alert(
        "You don't have sufficient coin, to make a call you need at least 20 coins."
      );
      return;
    }

    const cardElement = event.target.parentElement.previousElementSibling;
    const childElements = cardElement.children;
    const title = childElements[0].innerText;
    const phone = childElements[2].innerText;

    let userConfirmed = confirm(title + " : " + phone);
    if (userConfirmed) {
      if (state.coinCount > 0) {
        const callData = {
          title: "",
          phone: "",
          time: undefined,
        };
        state.coinCount = state.coinCount - 20;
        updateUi();
        callData.title = title;
        callData.phone = phone;
        callData.time = new Date().toLocaleTimeString();
        // callHistory.push(callData);
        updateCallHistory(callData);
      }
    }
  });
}

document
  .getElementById("clear-btn")
  .addEventListener("click", function (event) {
    document.getElementById("history-info-div").innerHTML = "";
  });

function updateUi() {
  document.getElementById("heart-count").innerText = state.heartCount;
  document.getElementById("coin-count").innerText = state.coinCount;
  document.getElementById("copy-count").innerText = state.copyCount;
}

function updateCallHistory(callData) {
  var historyElement = `<div
            class="flex flex-row gap-4 justify-between bg-[#fafafa] rounded-lg p-4 mb-2"
          >
            <div class="flex flex-col gap-2">
              <div class="text-base font-semibold">${callData.title}</div>
              <div class="text-sm text-gray-600">${callData.phone}</div>
            </div>
            <div class="flex items-center text-sm text-gray-500">${callData.time}</div>
          </div>`;
  var divElement = document.createElement("div");
  divElement.innerHTML = historyElement;
  document.getElementById("history-info-div").innerHTML =
    document.getElementById("history-info-div").innerHTML +
    divElement.innerHTML;
}
