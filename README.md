
# AdminAppSwagger

This is the same structure and writing style as your BlogAppSwagger, but refactored into an Admin auth app.

## Setup
1) Copy env
- cp .env.example .env

2) Add your MongoDB Atlas env values
- MONGO_USERNAME
- MONGO_PASSWORD
- MONGO_HOST
- MONGO_DB

3) Run
- npm install
- npm start

## Swagger
- http://localhost:3000/api-docs

## Flow
1) POST /admin/register
2) POST /admin/login  -> returns token
3) GET /admin/dashboard with header:
   Authorization: Bearer <token>
