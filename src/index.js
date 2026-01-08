const ATM = require('./atm');
const {
  showMenu,
  promptLogin,
  promptAmount,
  chooseAccount
} = require('./menu');

async function main() {
  console.log("[================ Welcome to the ATM Application ================]");
  
  const accounts = {
    "1001": { balance: 10_000_000, pin: "111111", locked: false },
    "1002": { balance: 5_000_000, pin: "222222", locked: false },
    "1003": { balance: 7_500_000, pin: "333333", locked: false }
  };
  let appRunning = true;
  let sessionActive = true;
  let atm;

  const actions = {
    "Check Balance": async () => {
      console.log(`Your current balance is: ${atm.getBalance()}\n`);
    },
    "Withdraw": async () => {
      const amount = await promptAmount();
      const result = atm.withdraw(amount);

      if (!result.success) {
        console.log(`Withdrawal failed: ${result.message}\n`);
      } else {
        console.log(`Withdrawal successful! New balance: ${result.balance}\n`);
      }
    },
    "Deposit": async () => {
      const amount = await promptAmount();
      const result = atm.deposit(amount);

      if (!result.success) {
        console.log(`Deposit failed: ${result.message}\n`);
      } else {
        console.log(`Deposit successful! New balance: ${result.balance}\n`);
      }
    },
    "Transfer": async () => {
      const targetAccount = await chooseAccount(accounts);
      const amount = await promptAmount();
      const result = atm.transfer(amount, targetAccount);

      if (!result.success) {
        console.log(`Transfer failed: ${result.message}\n`);
      } else {
        console.log(`Transfer successful! New balance: ${result.balance}\n`);
      }
    },
    "Logout": async () => {
      console.log("Logging out...\n");
      sessionActive = false;
    },
    "Exit": async () => {
      sessionActive = false;
      appRunning = false;
      console.log("Thank you for using the ATM. Goodbye!");
    }
  };

  while (appRunning) {
    const currentAccount = await chooseAccount(accounts);
    atm = new ATM(accounts, currentAccount);

    const MAX_ATTEMPTS = 3;
    let authenticated = false;
    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      const pin = await promptLogin();
      if (atm.validatePin(pin)) {
        authenticated = true;
        break;
      }

      console.log("Invalid PIN. Please try again.\n");
    }

    if (!authenticated) {
      accounts[currentAccount].locked = true;
      console.log("Too many failed attempts. Exiting application.\n");
      continue;
    }

    console.log("Login successful!\n");

    sessionActive = true;
    while (sessionActive) {
      const selectedMenu = await showMenu();
      console.log(`You selected: ${selectedMenu}\n`);

      await actions[selectedMenu]();
    }
  }
}

main();
