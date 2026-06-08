# API Documentation

## Create Order

POST /orders

Request

```json
{
  "customerName": "Murti Singh",
  "amount": 100
}
```

Response

```json
{
  "success": true,
  "data": {
    "orderId": "uuid"
  }
}
```

---

## Get Orders

GET /orders

Response

```json
{
  "success": true,
  "data": []
}
```