import {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
} from "aws-lambda";

import { OrderService } from "../services/order-service";
import { MockOrderRepository } from "../repositories/mock-order-repository";
import { CreateOrderRequest } from "../models/create-order-request";

const orderService = new OrderService(
  new MockOrderRepository()
);

export const handler = async (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> => {
  const request: CreateOrderRequest = JSON.parse(
    event.body ?? "{}"
  );

  const order = await orderService.createOrder(
    request.customerName,
    request.amount
  );

  return {
    statusCode: 201,
    body: JSON.stringify({
      success: true,
      data: order,
    }),
  };
};