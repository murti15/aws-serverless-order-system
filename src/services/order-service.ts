import { randomUUID } from "crypto";

import { Order } from "../models/order";
import { OrderRepository } from "../repositories/order-repository";

export class OrderService {
  private readonly repository =
    new OrderRepository();

  async createOrder(
    customerName: string,
    amount: number
  ): Promise<Order> {
    const order: Order = {
      orderId: randomUUID(),
      customerName,
      amount,

      status: "CREATED",

      createdAt: new Date().toISOString(),
    };

    return this.repository.create(order);
  }

  async getOrders(): Promise<Order[]> {
    return this.repository.getAll();
  }
}