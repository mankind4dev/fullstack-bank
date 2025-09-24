const accountNumberInput = document.querySelector("#AccNmus");
const accountPinInput = document.querySelector("#AccPin");
const atmForm = document.querySelector("form");
const errorDBMgs = document.querySelector("#errorDBMgs");

const loginBox = document.querySelector(".box");
const bankDisplay = document.querySelector(".bankDisplay");

const imgCard = document.querySelector(".imgCard img");
const currencyEl = document.querySelector("#currency");
const accountBalEl = document.querySelector("#accountBal");
const marquee = document.querySelector("marquee");
const recentTransferBox = document.querySelector(".recentTransferBox");

const transferBtn = document.querySelector(".transferBtn");
const transferModal = document.querySelector("#transferModal");
const closeModal = document.querySelector("#closeModal");
const transferForm = document.querySelector("#transferForm");
const transferError = document.querySelector("#transferError");
const accountList = document.querySelector("#accountList");

const okayModal = document.querySelector("#okayModal");

const accountDB = [
  {
    name: "Ogbor Isreal Akeem",
    accountNum: 123456781,
    accountPin: 1234,
    accountBalance: 5000000,
    currency: "$",
    image:
      "https://ui-avatars.com/api/?name=Ogbor+Isreal+Akeem&background=random",
  },
  {
    name: "Ogbor Akeem",
    accountNum: 123456782,
    accountPin: 1234,
    accountBalance: 50009000,
    currency: "$",
    image: "https://ui-avatars.com/api/?name=Ogbor+Akeem&background=random",
  },
  {
    name: "Osasana Oluwafemi Bankole",
    accountNum: 123456783,
    accountPin: 1234,
    accountBalance: 200000,
    currency: "$",
    image:
      "https://ui-avatars.com/api/?name=Osasana+Oluwafemi+Bankole&background=random",
  },
  {
    name: "Ogunmakin Sunday",
    accountNum: 123456784,
    accountPin: 1234,
    accountBalance: 350000,
    currency: "$",
    image:
      "https://ui-avatars.com/api/?name=Ogunmakin+Sunday&background=random",
  },
  {
    name: "Adewumi Oriola Isreal",
    accountNum: 123456785,
    accountPin: 1234,
    accountBalance: 150000,
    currency: "$",
    image:
      "https://ui-avatars.com/api/?name=Adewumi+Oriola+Isreal&background=random",
  },
  {
    name: "Babatunde Oluwasola Oluwaseun",
    accountNum: 123456786,
    accountPin: 1234,
    accountBalance: 270000,
    currency: "$",
    image:
      "https://ui-avatars.com/api/?name=Babatunde+Oluwasola+Oluwaseun&background=random",
  },
  {
    name: "Adeomi Daramola Emmanuel",
    accountNum: 123456787,
    accountPin: 1234,
    accountBalance: 440000,
    currency: "$",
    image:
      "https://ui-avatars.com/api/?name=Adeomi+Daramola+Emmanuel&background=random",
  },
  {
    name: "Omonijo Akintomiwa James",
    accountNum: 123456788,
    accountPin: 1234,
    accountBalance: 700000,
    currency: "$",
    image:
      "https://ui-avatars.com/api/?name=Omonijo+Akintomiwa+James&background=random",
  },
  {
    name: "Onasanya Solomon",
    accountNum: 123456789,
    accountPin: 1234,
    accountBalance: 120000,
    currency: "$",
    image:
      "https://ui-avatars.com/api/?name=Onasanya+Solomon&background=random",
  },
  {
    name: "Adewumi Bello Emmanuelah",
    accountNum: 123456790,
    accountPin: 1234,
    accountBalance: 260000,
    currency: "$",
    image:
      "https://ui-avatars.com/api/?name=Adewumi+Bello+Emmanuelah&background=random",
  },
  {
    name: "Esther Royalty Akinfolahan",
    accountNum: 123456791,
    accountPin: 1234,
    accountBalance: 260000,
    currency: "$",
    image:
      "https://ui-avatars.com/api/?name=Adewumi+Bello+Emmanuelah&background=random",
  },
];

let currentUser = null;

//Button to login user and validate user b4 login
//
atmForm.addEventListener("submit", (e) => {
  e.preventDefault();
  errorDBMgs.textContent = "";

  const acctNumber = parseInt(accountNumberInput.value);
  const acctPin = parseInt(accountPinInput.value);

  const user = accountDB.find(
    (u) => u.accountNum === acctNumber && u.accountPin === acctPin
  );


  //check if the user exist in the database before access to the bank dashboard 
  if (!user) {
    errorDBMgs.textContent = "Account number or PIN not found our database!";
    return;
  }

  // make the user boolean
  //check for user credentials before access
  currentUser = user;

  // Display in UI
  imgCard.src = user.image;
  currencyEl.textContent = user.currency;
  accountBalEl.textContent = user.accountBalance.toLocaleString();
  marquee.textContent = `Welcome back ${user.name}. Enjoy your bank`;

  // the styling to hide the login and switch to bank darshboard immediately
  //   must style in the css has display none
  loginBox.classList.add("hidden");
  bankDisplay.classList.remove("hidden");
});

// Open & Close moadl function when user click on the transfer button
transferBtn.addEventListener("click", () => {
  if (!currentUser) {
    alert("Please login first");
    return;
  }
  transferModal.classList.remove("hidden");

  // Fill datalist with accounts except current user
  accountList.innerHTML = "";
  accountDB
    .filter((acc) => acc.accountNum !== currentUser.accountNum)
    .forEach((acc) => {
      const option = document.createElement("option");
      option.value = acc.accountNum;
      accountList.appendChild(option);
    });

  //err message when the user want to send money themself
  const transferInput = document.getElementById("transferAccount");
  const errorTransferMgs = document.getElementById("errorMgs");
  transferInput.addEventListener("change", () => {
    errorTransferMgs.textContent = "";
    if (parseInt(transferInput.value) === currentUser.accountNum) {
      errorTransferMgs.textContent =
        "You can not send money to your self. Thanks";
      transferInput.value = "";
    }
  });
});


//this function will close the modal 
// when the user click on the close button
closeModal.addEventListener("click", () => {
  transferModal.classList.add("hidden");
});

//Transfer Form Submit
transferForm.addEventListener("submit", (e) => {
  e.preventDefault();
  transferError.textContent = "";

  const transferAccount = parseInt(
    document.querySelector("#transferAccount").value
  );
  const transferAmount = parseFloat(
    document.querySelector("#transferAmount").value
  );
  // const transferReason = document.querySelector("#transferReason").value;

  // Validate the input before submisssion. user must fill in all the form input b4 proceeding
  if (!transferAccount || !transferAmount) {
    transferError.textContent = "All fields are required!";
    return;
  }

  //Insufficient balance when the user want to transfer above the current amount
  if (transferAmount > currentUser.accountBalance) {
    transferError.textContent = "Insufficient balance!";
    return;
  }

  //when the user account details is not found/registered in with FullStack Bank 
  const receiver = accountDB.find((acc) => acc.accountNum === transferAccount);
  if (!receiver) {
    transferError.textContent = "Account number not found in database!";
    return;
  }

  // when the user transfer to another account, this function deduct from the account balance
  currentUser.accountBalance -= transferAmount;

  // when the user transfer to another account, this function deduct from the account balance
  receiver.accountBalance += transferAmount;

  //Update UI
  accountBalEl.textContent = currentUser.accountBalance.toLocaleString();

  //Add to recent the recent transfers lists of the user you have send or any transaction
  const card = document.createElement("div");
  card.classList.add("recentTransferCard");
  card.innerHTML = `
    <div class="infomation">
      <img src="${receiver.image}" alt="${receiver.firstName}" />
      <div class="info">
        <p>${receiver.name}</p>
        <span>${new Date().toLocaleDateString()}</span>
      </div>
    </div>
    <div class="acctInfo">
      <p class="">-${currentUser.currency}${transferAmount.toLocaleString()}</p>
      <span>Money out</span>
    </div>
  `;
  recentTransferBox.prepend(card);

  let testModal = document.getElementById("testModal");
  let transferModalMsg = document.getElementById("transferModalMsg");

  testModal.textContent = `Transfer successful to ${receiver.name}`;
  transferModalMsg.classList.remove("hidden");

  okayModal.addEventListener("click", () => {
    transferModalMsg.classList.add("hidden")
  });

  transferForm.reset();
  transferModal.classList.add("hidden");
});
