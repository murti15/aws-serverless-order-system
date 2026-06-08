import { OrderService } from "../src/services/order-service";

describe("OrderService", () => {
  it("should create order", async () => {
    const service = new OrderService();

    const order = await service.createOrder(
      "Murti Singh",
      100
    );

    expect(order.customerName).toBe(
      "Murti Singh"
    );

    expect(order.amount).toBe(100);
  });
});