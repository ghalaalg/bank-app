import Transaction from "./transaction";
declare class Customer {
    name: string;
    id: string;
    transactions: Transaction[];
    constructor(name: string, id: string);
    getName(): string;
    getId(): string;
    getTransactions(): Transaction[];
    getBalance(): number;
    addTransaction(amount: number): boolean;
}
export default Customer;
