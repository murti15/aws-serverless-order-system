console.log("AWS Serverless Order System Started");import { OrderService } from "./services/order-service";
import { MockOrderRepository } from "./repositories/mock-order-repository";
import { DynamoDbOrderRepository } from "./repositories/dynamodb-order-repository";

const isProd = process.env.NODE_ENV === "production";

const repository = isProd
  ? new DynamoDbOrderRepository()
  : new MockOrderRepository();

export const orderService = new OrderService(repository);