"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const handler = async () => {
    return {
        statusCode: 200,
        body: JSON.stringify({
            success: true,
            message: "Order created successfully"
        })
    };
};
exports.handler = handler;
//# sourceMappingURL=create-order.js.map