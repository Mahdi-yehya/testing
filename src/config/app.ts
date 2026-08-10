
 export interface Order {
    id: number;
    item: string;
    price: number;
}


export class OrderManagment {
    //get orders, store orders ,add orders
    private orders: Order[] = [];
    getorders() {
        return this.orders;
    }
    
    
    addOrder(item: string, price: number) {
        validator.validateItem(item);
        validator.validatePrice(price);

         this.orders.push({ id: this.orders.length + 1, item, price });

    }
}

export class validator {

    private static possibleItems = [
        "Sponge",
        "Chocolate",
        "Fruit",
        "Red Velvet",
        "Birthday",
        "Carrot",
        "Marble",
        "Coffee",
    ];
    //validate item in possible items
    public static validateItem(newItem: string) {
        if (!this.possibleItems.includes(newItem)) {
            throw new Error(`Invalid item. Must be one of: ${this.possibleItems.join(", ")}`);
        }
    }

    //validate price positive, 
    public static validatePrice(newPrice: number) {
        if (newPrice <= 0) {
            throw new Error("Price must be greater than zero");
        }
    }


}

export class financeCalculator {
    //calculate total revenue, average buy power    
    public static getrevenue(orders: Order[]) {
        return orders.reduce((total, order) => total + order.price, 0);
    }
    public static getaverage(orders: Order[]) {
        const totalRevenue = this.getrevenue(orders);
        return orders.length === 0 ? 0 : totalRevenue / orders.length;
    }
}
