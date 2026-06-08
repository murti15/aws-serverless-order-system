export const handler = async () => {
  return {
    statusCode: 200,
    body: JSON.stringify({
      success: true,
      message: "Order created successfully"
    })
  };
};