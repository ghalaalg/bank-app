"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const transaction_1 = __importDefault(require("./transaction"));
class Customer {
    constructor(name, id) {
        this.name = name;
        this.id = id;
        this.transactions = [];
    }
    getName() {
        return this.name;
    }
    getId() {
        return this.id;
    }
    getTransactions() {
        return this.transactions;
    }
    getBalance() {
        return this.transactions.reduce((total, transaction) => total + transaction.amount, 0);
    }
    addTransaction(amount) {
        const newBalance = this.getBalance() + amount;
        if (newBalance < 0) {
            return false;
        }
        this.transactions.push(new transaction_1.default(amount, new Date()));
        return true;
    }
}
exports.default = Customer;
//# sourceMappingURL=customer.js.map