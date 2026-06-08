import { randomUUID } from "crypto";

import { Order } from "../models/order";
import { IOrderRepository } from "../repositories/interfaces/order-repository.interface";

export class OrderService {
  constructor(
    private readonly repository: IOrderRepository
  ) {}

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