const express = require("express");
const app = express();
const port = 3000;

const routes = require("./src/routes/routes")
// Middleware para leer JSON en el body
app.use(express.json());

app.use("/", routes);


app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
