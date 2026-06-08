import dotenv from "dotenv";

dotenv.config();

export const environment = {
  region: process.env.AWS_REGION ?? "ap-south-1",
  ordersTable: process.env.ORDERS_TABLE ?? "orders",
  nodeEnv: process.env.NODE_ENV ?? "development",
};