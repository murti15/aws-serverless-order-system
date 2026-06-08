import { OrderService } from "../services/order-service";

const orderService = new OrderService();

export const handler = async () => {
  const order = await orderService.createOrder(
    "Murti Singh",
    100
  );

  return {
    statusCode: 201,
    body: JSON.stringify(order),
  };
};