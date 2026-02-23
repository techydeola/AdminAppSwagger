
const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config();
const swaggerUi = require('swagger-ui-express');
const swaggerJSDoc = require('swagger-jsdoc');
const { checkUser } = require('./middleware/authMiddleware')
const cookieParser = require('cookie-parser');

const adminRoutes = require('./routes/adminRoutes');
const protectedRoutes = require('./routes/protectedRoutes');

const app = express();

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: "AdminApp API Project for MongoDB",
      version: "1.0.0"
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3000}`
      }

    ]
  },
  apis: ['./routes/adminRoutes.js', './routes/protectedRoutes.js']
}

const swaggerSpec = swaggerJSDoc(options);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const username = encodeURIComponent(process.env.MONGO_USERNAME);
const password = encodeURIComponent(process.env.MONGO_PASSWORD);
const host = process.env.MONGO_HOST;
const dbName = process.env.MONGO_DB;

const dbURI = `mongodb+srv://${username}:${password}@${host}/${dbName}`;

mongoose.connect(dbURI)
  .then(() => {
    app.listen(process.env.PORT || 3000, () => console.log("server up and running"));
  })
  .catch(err => console.log(err));

// middleware
app.use(express.json());
app.use(cookieParser())

// routes
app.use(checkUser);
app.use('/admin', adminRoutes);
app.use('/admin', protectedRoutes);
