import Transaction from "./transaction";

class Customer {
    name: string;
    id: string;
    transactions: Transaction[];

    constructor(name: string, id: string){
        this.name = name;
        this.id = id;
        this.transactions = [];
    }

    getName(): string {
        return this.name;
    }

    getId(): string {
        return this.id;
    }

    getTransactions(): Transaction[] {
        return this.transactions;
    }

    getBalance(): number {
        return this.transactions.reduce((total, transaction) => total + transaction.amount, 0);
    }

    addTransaction(amount: number): boolean {
        const newBalance = this.getBalance() + amount;
        if (newBalance < 0){
            return false;
        }
        this.transactions.push(new Transaction(amount, new Date()));
        return true;
    }

    //reduce method
}

export default Customer;