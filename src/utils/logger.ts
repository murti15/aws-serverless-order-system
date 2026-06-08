export class Logger {
  static info(message: string): void {
    console.log(
      JSON.stringify({
        level: "INFO",
        message,
        timestamp: new Date().toISOString(),
      })
    );
  }
}