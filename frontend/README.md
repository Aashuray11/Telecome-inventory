# Telecom Inventory Frontend

React (Vite) + MUI dashboard for Telecom Inventory Management System.

## Pages
- Landing (Login + Sign Up tabs)
- Dashboard (KPIs + category JSON now; can extend to charts)
- Inventory (CRUD + CSV export + low stock highlighting)
- Suppliers (CRUD)
- Reports (Charts: bar + pie)
- Alerts (low stock list)

## Theming
Light/Dark toggle stored in localStorage.

## Auth
JWT stored in localStorage; attached via Axios interceptor.

## Run
```bash
npm install
npm run dev
```

Proxy to backend at `http://localhost:5000` for `/api`.

## Future Scope
- AI demand forecasting panel
- Pagination, column filters, advanced search
- Bulk import (CSV upload)

---
MIT License
