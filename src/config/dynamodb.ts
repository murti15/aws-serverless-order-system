import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { environment } from "./environment";

export const dynamoClient = new DynamoDBClient({
  region: environment.region,
});