import { EventPublisher } from "./event-publisher";

export class SnsPublisher
  implements EventPublisher
{
  async publish(): Promise<void> {
    console.log("Publishing event");
  }
}