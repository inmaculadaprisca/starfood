const express = require("express");
const app = express();
const routes = require("./routes");
const db = require("./database");

app.use(express.json());
app.use(routes);

app.listen(3000, () => console.log("Servidor en http://localhost:3000"));
