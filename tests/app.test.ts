import { OrderManagment } from "../src/util/app";
import { describe, it, expect } from "@jest/globals";

describe("OrderManagment", () => {
    it("should add a new order", () => {
        //arrange
        
        const orderManager = new OrderManagment();
        const item = "Sponge";
        const price = 15;
        
        //act
        orderManager.addOrder(item, price);

        //assert
        const orders = orderManager.getorders();
        expect(orders.length).toBe(1);
        expect(orders[0]).toEqual({ id: 1, item, price });
    });
});