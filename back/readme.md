# Mini Query Builder (Node.js + MySQL)

A lightweight, chainable **query builder** for Node.js using `mysql2/promise`.
Designed to avoid repetitive SQL while staying **simple, explicit, and safe**.

This is **NOT an ORM**. You still understand and control the SQL.

---

## ✨ Features

* Chainable API (`table → where → get`)
* Safe parameter binding (`?` placeholders)
* Identifier validation (table/column names)
* Supports:

    * `SELECT`
    * `INSERT`
    * `UPDATE`
    * `DELETE`
    * `where / orWhere`
    * pagination (`limit`, `offset`)
    * ordering (`orderBy`)

---

## 📦 Installation

```bash
npm install mysql2
```

---

## 🧱 Setup

### 1️⃣ Create MySQL pool

```js
import mysql from "mysql2/promise";

export const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "password",
  database: "todoApp",
  waitForConnections: true,
  connectionLimit: 10
});
```

---

### 2️⃣ Create query builder instance

```js
import { createQueryBuilder } from "./queryBuilder.js";
import { pool } from "./db.js";

export const db = createQueryBuilder(pool);
```

---

## 🚀 Usage Examples

---

## 🔹 SELECT

### Get all rows

```js
const rows = await db.table("tasks").get();
```

SQL:

```sql
SELECT * FROM tasks
```

---

### WHERE condition

```js
const rows = await db
  .table("tasks")
  .where("status", "done")
  .get();
```

SQL:

```sql
SELECT * FROM tasks WHERE status = ?
```

---

### Multiple WHERE (AND)

```js
const rows = await db
  .table("tasks")
  .where("status", "done")
  .where("user_id", 5)
  .get();
```

---

### OR condition

```js
const rows = await db
  .table("tasks")
  .where("status", "todo")
  .orWhere("status", "in_progress")
  .get();
```

SQL:

```sql
SELECT * FROM tasks WHERE status = ? OR status = ?
```

---

### First row only

```js
const task = await db
  .table("tasks")
  .where("id", 1)
  .first();
```

---

## ✍️ INSERT

```js
const result = await db
  .table("tasks")
  .insert({ title: "Learn Node", status: "todo" })
  .execInsert();
```

Returns:

```js
{ insertId, affectedRows }
```

SQL:

```sql
INSERT INTO tasks (title, status) VALUES (?, ?)
```

---

## 🔄 UPDATE

```js
const result = await db
  .table("tasks")
  .update({ status: "done" })
  .where("id", 1)
  .execUpdate();
```

Returns:

```js
{ affectedRows, changedRows }
```

SQL:

```sql
UPDATE tasks SET status = ? WHERE id = ?
```

⚠️ **Always use `where()` with update**

---

## ❌ DELETE

```js
const result = await db
  .table("tasks")
  .delete()
  .where("id", 5)
  .execDelete();
```

Returns:

```js
{ affectedRows }
```

SQL:

```sql
DELETE FROM tasks WHERE id = ?
```

⚠️ **Never call delete() without where()**

---

## 📄 Pagination

```js
const page = 2;
const perPage = 10;

const rows = await db
  .table("tasks")
  .orderBy("id", "DESC")
  .limit(perPage)
  .offset((page - 1) * perPage)
  .get();
```

SQL:

```sql
SELECT * FROM tasks ORDER BY id DESC LIMIT 10 OFFSET 10
```

---

## 🔐 Security Notes

* Values use placeholders (`?`) → SQL injection safe
* Table & column names are validated:

    * Allowed: `a-z A-Z 0-9 _`
    * Must start with letter or `_`

❌ Invalid identifiers will throw an error

---

## 🧠 Design Philosophy

* No magic
* No hidden SQL
* Easy to debug
* Easy to extend
* Backend-interview friendly

---

## 🛠 Possible Extensions

* `exec()` unified method
* `count()`
* `between()`
* `like()`
* transactions

---

## 📌 Summary

This query builder is ideal when you:

* want control over SQL
* hate repeating queries
* don’t want a heavy ORM
* want readable backend code

---

**Author:** Narek

🔥 Clean code. Full control. No ORM headaches.
