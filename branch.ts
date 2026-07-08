import Customer from "./customer";

class Branch {
    name: string;
    customers: Customer[];

    constructor(name: string){
        this.name = name;
        this.customers = [];
    }

    getName(): string {
        return this.name;
    }

    getCustomers(): Customer[] {
        return this.customers;
    }

    addCustomer(customer: Customer): boolean {
        const alreadyExists = this.customers.some((existingCustomer) => existingCustomer.getId() === customer.getId());

        if(alreadyExists){
            return false;
        }

        this.customers.push(customer);
        return true;
    }

    addCustomerTransaction(customerId: string, amount: number): boolean {
        const customer = this.customers.find((existingCustomer) => existingCustomer.getId() === customerId);
        if (!customer){
            return false;
        }
        return customer.addTransaction(amount);
    }

    getTotalBalance(): number {
        return this.customers.reduce((total, customer) => total + customer.getBalance(), 0);
    }
}
export default Branch;