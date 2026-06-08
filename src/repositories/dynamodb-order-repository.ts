import { Order } from "../models/order";
import { IOrderRepository } from "./interfaces/order-repository.interface";

export class DynamoDbOrderRepository
  implements IOrderRepository
{
  async create(order: Order): Promise<Order> {
    return order;
  }

  async getAll(): Promise<Order[]> {
    return [];
  }
}