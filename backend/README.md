# Telecom Inventory Management Backend

Express + MongoDB API providing authentication, role-based access, inventory CRUD, supplier management, and reporting.

## Features
- JWT Auth (login/register/me)
- Roles: admin, manager, staff
- Products CRUD (with low-stock logic)
- Suppliers CRUD
- Report endpoints (summary + low stock)
- Modular MVC structure
- Security: Helmet, rate limiting, CORS

## Scripts
```bash
npm install
npm run dev   # nodemon
npm start     # production start
```

## Environment Variables
See `.env.example`.

## Folder Structure
```
backend/
  server.js
  src/
    config/
    controllers/
    middleware/
    models/
    routes/
    utils/
```

## Future Scope
- AI demand forecasting module placeholder
- Audit logging, pagination, soft delete

---
MIT License
