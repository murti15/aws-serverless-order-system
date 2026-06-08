import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
} from "aws-lambda";

import { OrderService } from "../services/order-service";
import { MockOrderRepository } from "../repositories/mock-order-repository";

const orderService = new OrderService(
  new MockOrderRepository()
);

export const handler = async (
  _event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  const orders = await orderService.getOrders();

  return {
    statusCode: 200,
    body: JSON.stringify({
      success: true,
      data: orders,
    }),
  };
};