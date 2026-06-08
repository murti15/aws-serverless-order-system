import { Order } from "../models/order";

export class OrderRepository {
  private readonly orders: Order[] = [];

  async create(order: Order): Promise<Order> {
    this.orders.push(order);

    return order;
  }

  async getById(orderId: string): Promise<Order | undefined> {
    return this.orders.find(
      (order) => order.orderId === orderId
    );
  }

  async getAll(): Promise<Order[]> {
    return this.orders;
  }
}