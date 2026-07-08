import Branch from "./branch";
import Customer from "./customer";

class Bank {
    name: string;
    branches: Branch[];

    constructor(name: string) {
        this.name = name;
        this.branches = [];
    }

    addBranch(branch: Branch): boolean {
        if(this.branches.includes(branch)){
            return false;
        }
        this.branches.push(branch);
        return true;
    }

    checkBranch(branch: Branch): boolean {
        return this.branches.includes(branch);
    }

    addCustomer(branch: Branch, customer: Customer): boolean {
        if(!this.checkBranch(branch)){
            return false;
        }
        return branch.addCustomer(customer);
    }

    addCustomerTransaction(branch: Branch, customerId: string, amount: number): boolean {
        if(!this.checkBranch(branch)){
            return false;
        }
        return branch.addCustomerTransaction(customerId, amount);
    }

    findBranchByName(branchName: string): Branch[] | null {
        const matches = this.branches.filter((branch) => branch.getName().toLowerCase().includes(branchName.toLowerCase()));
        return matches.length > 0 ? matches : null;
    }

    listCustomers(branch: Branch, includeTransactions: boolean): void {
        if(!this.checkBranch(branch)){
            console.log("Branch not found in this bank.");
            return;
        }

        const customers = branch.getCustomers();

        customers.forEach((customer) => {
            console.log(`${customer.getName()} (ID: ${customer.getId()})`);
            if(includeTransactions){
                customer.getTransactions().forEach((transaction) => {
                    console.log(`  - Amount: ${transaction.amount}, Date: ${transaction.date}`);
                });
            }
        });
    }
}

export default Bank;