import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
} from "aws-lambda";

import { OrderService } from "../services/order-service";

const orderService = new OrderService();

export const handler = async (
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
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