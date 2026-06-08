import { Order } from "../models/order";
import { DatabaseClient } from "../utils/database-client";

export class OrderRepository {
  private readonly db = new DatabaseClient();

  async create(order: Order): Promise<Order> {
    await this.db.put(order);

    return order;
  }

  async getAll(): Promise<Order[]> {
    return this.db.scan<Order>();
  }
}