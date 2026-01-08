const inquirer = require('inquirer');

async function showMenu() {
  const { menu } = await inquirer.prompt([
    {
      type: 'list',
      name: 'menu',
      message: 'Please select an option:',
      choices: [
        "Check Balance",
        "Withdraw",
        "Deposit",
        "Transfer",
        "Logout",
        "Exit"
      ]
    }
  ]);

  return menu;
}

async function promptLogin() {
  const { pin } = await inquirer.prompt([
    {
      type: 'password',
      name: 'pin',
      message: 'Please enter your PIN:',
      mask: '*'
    }
  ]);

  return pin;
}

async function promptAmount() {
  const { amount } = await inquirer.prompt([
    {
      type: 'input',
      name: 'amount',
      message: 'Enter amount:',
      validate: function(value) {
        if (isNaN(value) || Number(value) <= 0) {
          return 'Please enter a valid number';
        }
        return true;
      }
    }
  ]);

  return Number(amount);
}

async function chooseAccount(accounts) {
  const availableAccounts = Object.keys(accounts).filter(acc => !accounts[acc].locked);

  if (availableAccounts.length === 0) {
    console.log('No available accounts to choose from.');
    process.exit(0);
  }

  const { account } = await inquirer.prompt([
    {
      type: 'list',
      name: 'account',
      message: 'Select account:',
      choices: availableAccounts
    }
  ]);

  return account;
}

async function promptTargetAccount(accounts, currentAccount) {
  const { targetAccount } = await inquirer.prompt([
    {
      type: 'list',
      name: 'targetAccount',
      message: 'Select target account:',
      choices: Object.keys(accounts).filter(acc => acc !== currentAccount)
    }
  ]);

  return targetAccount;
}

module.exports = {
  showMenu,
  promptLogin,
  promptAmount,
  promptTargetAccount,
  chooseAccount
};
