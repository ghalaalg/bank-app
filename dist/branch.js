"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Branch {
    constructor(name) {
        this.name = name;
        this.customers = [];
    }
    getName() {
        return this.name;
    }
    getCustomers() {
        return this.customers;
    }
    addCustomer(customer) {
        const alreadyExists = this.customers.some((existingCustomer) => existingCustomer.getId() === customer.getId());
        if (alreadyExists) {
            return false;
        }
        this.customers.push(customer);
        return true;
    }
    addCustomerTransaction(customerId, amount) {
        const customer = this.customers.find((existingCustomer) => existingCustomer.getId() === customerId);
        if (!customer) {
            return false;
        }
        return customer.addTransaction(amount);
    }
}
exports.default = Branch;
//# sourceMappingURL=branch.js.map