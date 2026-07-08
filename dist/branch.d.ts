import Customer from "./customer";
declare class Branch {
    name: string;
    customers: Customer[];
    constructor(name: string);
    getName(): string;
    getCustomers(): Customer[];
    addCustomer(customer: Customer): boolean;
    addCustomerTransaction(customerId: string, amount: number): boolean;
}
export default Branch;
