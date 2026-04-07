# Zeerostock Inventory Project

## Features
- Search API with filters
- Case-insensitive search
- Category and price filtering
- SQLite database integration
- Supplier & Inventory APIs

## Search Logic
- Filters applied sequentially
- Used toLowerCase() for case-insensitive search

## Database Schema
- suppliers → inventory (one-to-many)

## Why SQL
- Structured data
- Easy relationships using foreign keys

## Optimization
- Add index on supplier_id
- Pagination for large data

## Run Project

### Backend
cd backend
npm install
node server.js

### Frontend
Open index.html in browser