const express = require('express');
const bodyParser = require('body-parser');
const viewEngine = require('./config/viewEngine');
const connectdb = require('./config/configdb');
const webRoutes = require('./routes/web');
const db = require('./models/index');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
viewEngine(app);
webRoutes(app);
connectdb();

db.sequelize.sync()
  .then(() => {
    console.log('Database synced!');
  })
  .catch((err) => {
    console.error('Error syncing database:', err);
});

app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});
