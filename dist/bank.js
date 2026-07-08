"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Bank {
    constructor(name) {
        this.name = name;
        this.branches = [];
    }
    addBranch(branch) {
        if (this.branches.includes(branch)) {
            return false;
        }
        this.branches.push(branch);
        return true;
    }
    checkBranch(branch) {
        return this.branches.includes(branch);
    }
    addCustomer(branch, customer) {
        if (!this.checkBranch(branch)) {
            return false;
        }
        return branch.addCustomer(customer);
    }
    addCustomerTransaction(branch, customerId, amount) {
        if (!this.checkBranch(branch)) {
            return false;
        }
        return branch.addCustomerTransaction(customerId, amount);
    }
    findBranchByName(branchName) {
        const matches = this.branches.filter((branch) => branch.getName().toLowerCase().includes(branchName.toLowerCase()));
        return matches.length > 0 ? matches : null;
    }
    listCustomers(branch, includeTransactions) {
        if (!this.checkBranch(branch)) {
            console.log("Branch not found in this bank.");
            return;
        }
        const customers = branch.getCustomers();
        customers.forEach((customer) => {
            console.log(`${customer.getName()} (ID: ${customer.getId()})`);
            if (includeTransactions) {
                customer.getTransactions().forEach((transaction) => {
                    console.log(`  - Amount: ${transaction.amount}, Date: ${transaction.date}`);
                });
            }
        });
    }
}
exports.default = Bank;
//# sourceMappingURL=bank.js.map