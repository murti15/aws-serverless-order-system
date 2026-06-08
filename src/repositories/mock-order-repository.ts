import { Order } from "../../models/order";

export interface IOrderRepository {
  create(order: Order): Promise<Order>;
  getAll(): Promise<Order[]>;
}