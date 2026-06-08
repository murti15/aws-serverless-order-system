import { Order } from "../models/order";
import { IOrderRepository } from "./interfaces/order-repository.interface";

export class MockOrderRepository
  implements IOrderRepository
{
  private readonly orders: Order[] = [];

  async create(order: Order): Promise<Order> {
    this.orders.push(order);
    return order;
  }

  async getAll(): Promise<Order[]> {
    return this.orders;
  }
}