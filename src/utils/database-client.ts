export class DatabaseClient {
  async put<T>(item: T): Promise<void> {
    console.log("Saving item", item);
  }

  async get<T>(id: string): Promise<T | null> {
    console.log("Fetching item", id);

    return null;
  }

  async scan<T>(): Promise<T[]> {
    return [];
  }
}