import { OrderService } from "../services/order-service";

const orderService = new OrderService();

export const handler = async () => {
  const orders = await orderService.getOrders();

  return {
    statusCode: 200,
    body: JSON.stringify(orders),
  };
};