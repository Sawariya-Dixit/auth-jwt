\# JWT Authentication with Refresh Token



\## Tech Stack

\- Node.js

\- Express.js

\- MongoDB

\- JWT

\- bcrypt



\## Features

\- User Registration

\- User Login

\- Access Token (1 minute expiry)

\- Refresh Token (7 days expiry)

\- Secure password hashing

\- Refresh token stored in DB



\## API Routes



\### Register

POST /api/v1/auth/register



\### Login

POST /api/v1/auth/login



\### Refresh Token

POST /api/v1/auth/refresh-token



\## Setup

```bash

npm install

npm run start



