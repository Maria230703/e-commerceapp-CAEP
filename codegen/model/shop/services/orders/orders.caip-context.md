---
c4Id: 5bda9bff-28ed-a89d-8759-2d99f6f45fef
name: Orders
---

## Orders service

Holds the business rules the old app kept in browser and server code: shipping 4,90 EUR (free from 79,00 subtotal), coupon FirstPurchase = 10% only when subtotal > 50,00 (exclusive), shipping decided on the undiscounted subtotal, simulated payment (only 4242 4242 4242 4242 approved; 4000 0000 0000 0002 refused; expiry check), statuses Confirmed / AwaitingPayment (bank transfer, test IBAN IT00 X000 0000 0000 0000 0000 000). Amounts are integer euro cents. Order number ORD-YYYYMMDD-8 hex. Card data is never stored. Returns (phase 2) will be added here: new entity, GET/POST by number+email, never returning personal data.
