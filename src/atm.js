class ATM {
  constructor(accounts, currentAccount) {
    this.accounts = accounts;
    this.currentAccount = currentAccount;
  }

  setCurrentAccount(account) {
    this.currentAccount = account;
  }

  getBalance() {
    return this.accounts[this.currentAccount].balance;
  }

  validatePin(inputPin) {
    return inputPin === this.accounts[this.currentAccount].pin;
  }

  withdraw(amount) {
    if (amount > this.getBalance()) {
      return { success: false, message: 'Insufficient funds' };
    }
    if (amount <= 0) {
      return { success: false, message: 'Invalid amount' };
    }

    this.accounts[this.currentAccount].balance -= amount;

    return { success: true, balance: this.getBalance() };
  }

  deposit(amount) {
    if (amount <= 0) {
      return { success: false, message: 'Invalid amount' };
    }

    this.accounts[this.currentAccount].balance += amount;

    return { success: true, balance: this.getBalance() };
  }

  transfer(amount, targetAccount) {
    if (!this.accounts[targetAccount]) {
      return { success: false, message: 'Target account does not exist' };
    }
    if (amount > this.getBalance()) {
      return { success: false, message: 'Insufficient funds' };
    }
    if (amount <= 0 || typeof amount !== 'number' || isNaN(amount)) {
      return { success: false, message: 'Invalid amount' };
    }

    this.accounts[this.currentAccount].balance -= amount;
    this.accounts[targetAccount].balance += amount;

    return { success: true, balance: this.getBalance() };
  }
}

module.exports = ATM;
