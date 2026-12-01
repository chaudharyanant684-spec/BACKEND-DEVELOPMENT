# Assignment 2 — PostgreSQL as SQL + NoSQL: Working with JSONB

## Part A — Conceptual Questions

---

### Q1. What is JSONB in PostgreSQL, and how does it differ from JSON?

#### Answer

JSONB is a PostgreSQL data type used to store JSON data in a binary,
decomposed format.

The main difference between JSON and JSONB is how the data is stored.
The `JSON` type stores the original JSON text, while `JSONB` converts
the JSON into a binary representation.

JSON preserves the original formatting and key order. JSONB does not
preserve the original formatting, but it is generally more efficient
for querying and indexing.

JSONB may require more processing during insertion because PostgreSQL
has to convert the JSON into its binary representation. However, it
is normally preferred when an application frequently searches,
filters, or indexes JSON data.

#### SQL Example

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    data JSONB
);

INSERT INTO users (data)
VALUES ('{"name": "Anant", "course": "CSE"}');

SELECT data ->> 'name' AS name
FROM users;






### Q2. How can PostgreSQL work as both a SQL and a NoSQL database in the same table?

#### Answer

PostgreSQL can work as both a SQL and a NoSQL-style database by combining traditional relational columns with a flexible `JSONB` column in the same table.

In a traditional SQL database, columns have predefined data types. For example, a product table may contain fixed columns such as `id`, `name`, `category`, and `price`.

However, different products can have different attributes. A book may have an author and number of pages, while a laptop may have RAM and CPU details.

Instead of creating separate columns for every possible attribute, PostgreSQL allows us to store these variable attributes in a `JSONB` column.

This combines the structured nature of SQL with the flexible document-style storage commonly associated with NoSQL databases.

#### SQL Example

```sql
CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10,2) NOT NULL,
    attributes JSONB
);
```

#### Example 1 — Book

```sql
INSERT INTO products (name, category, price, attributes)
VALUES (
    'Clean Code',
    'book',
    499.00,
    '{"author": "Robert C. Martin", "pages": 464}'
);
```

#### Example 2 — Laptop

```sql
INSERT INTO products (name, category, price, attributes)
VALUES (
    'HP Laptop',
    'laptop',
    55000.00,
    '{"ram_gb": 16, "cpu": "Intel i7"}'
);
```

#### Explanation

Both products are stored in the same SQL table, but their `JSONB` attributes are different.

- **SQL part:** `id`, `name`, `category`, and `price` have predefined data types.
- **NoSQL-style part:** `attributes` stores flexible JSONB documents.

Therefore, PostgreSQL provides both relational structure and document-style flexibility within a single database.

---









### Q3. Give an example of a JSONB query using each of these operators: `->`, `->>`, `@>`, and `?`.

#### Answer

PostgreSQL provides different operators to access and search data stored
inside a JSONB column.

For the following examples, assume we have this product:

```sql
INSERT INTO products (name, category, price, attributes)
VALUES
('Wireless Mouse', 'accessory', 799.00,
 '{"color": "black", "wireless": true}');











 ### Q4. How can a GIN index on a JSONB column change query performance?

#### Answer

GIN stands for **Generalized Inverted Index**. It is an index type
that can be created on a PostgreSQL JSONB column.

A GIN index helps PostgreSQL search inside JSONB data more efficiently.
It is especially useful when a table contains a large number of rows
and we frequently search for keys or key-value pairs inside the JSONB
column.

Without an index, PostgreSQL may need to examine many rows to find the
matching JSONB data. A GIN index can reduce the amount of data that
needs to be searched.

#### Creating a GIN Index

```sql
CREATE INDEX idx_products_attributes
ON products USING GIN (attributes);









### Q5. Where could PostgreSQL + JSONB replace a MongoDB deployment, and where would MongoDB still be the better fit?

#### Answer

PostgreSQL with JSONB can be used when an application needs both
traditional relational database features and flexible document-style
data.

PostgreSQL allows us to store fixed and structured information in
normal SQL columns while storing flexible or changing information in
a JSONB column.

For example, in an e-commerce application, common product information
such as `id`, `name`, `category`, and `price` can be stored in normal
columns, while different product attributes can be stored in JSONB.

---

### 1. Transactions

PostgreSQL provides strong transaction support. This is useful when
multiple database operations need to be completed together.

For example, in a banking application, transferring money may require
updating two accounts. Transactions help ensure that either all
required operations are completed or the changes are rolled back.

MongoDB also supports transactions, but PostgreSQL's relational
transaction model is a major reason to consider PostgreSQL when
transaction-heavy relational operations are central to the application.

---

### 2. Joins

PostgreSQL is a relational database and provides powerful SQL JOIN
operations.

For example:

```sql
SELECT orders.id, customers.name
FROM orders
JOIN customers
ON orders.customer_id = customers.id;