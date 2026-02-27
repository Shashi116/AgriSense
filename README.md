# Agrisense Analytics

Modern full-stack analytics platform built with Next.js, PostgreSQL, Tailwind CSS, and Material UI.

---

## 🚀 Tech Stack

* **Frontend:** Next.js (App Router) + TypeScript
* **Styling:** Tailwind CSS + Material UI
* **Backend:** Next.js API Routes
* **Database:** PostgreSQL
* **ORM (Optional):** Prisma

---

## 🛠️ Installation

Install dependencies:

```bash
npm install
```
---

## 🧪 Run Development Server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## 📡 API Health Check

Test backend:

```
GET /api/health
```

Expected response:

```json
{
  "status": "ok"
}
```

---

## 📈 Development Workflow

* `dev` branch → active development
* Feature branches → created from `dev`
* Pull requests → merged into `dev`

---

## 🧱 Architecture Principles

* Clean separation of API, services, and database layer
* No business logic inside UI components
* Environment variables for all secrets
* Scalable PostgreSQL schema design

---

## 📌 Future Roadmap

* Database schema design
* Large-scale data ingestion
* Query optimization
* Analytics dashboard
* Caching layer
