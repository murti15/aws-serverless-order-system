export interface Order {
  orderId: string;
  customerName: string;
  amount: number;
  status: "CREATED" | "PROCESSING" | "COMPLETED";

  createdAt: string;
}