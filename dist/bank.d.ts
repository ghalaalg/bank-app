import Branch from "./branch";
import Customer from "./customer";
declare class Bank {
    name: string;
    branches: Branch[];
    constructor(name: string);
    addBranch(branch: Branch): boolean;
    checkBranch(branch: Branch): boolean;
    addCustomer(branch: Branch, customer: Customer): boolean;
    addCustomerTransaction(branch: Branch, customerId: string, amount: number): boolean;
    findBranchByName(branchName: string): Branch[] | null;
    listCustomers(branch: Branch, includeTransactions: boolean): void;
}
export default Bank;
