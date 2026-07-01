const express = require("express");
const app = express();
const asyncHandler = require("express-async-handler");

app.get(
  "/",
  asyncHandler(async (req, res, next) => {
    throw new Error("erro de teste");
  }),
);

// Manipulador de erros do Express
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send("Ocorreu um erro no servidor!");
});

app.listen(3000, () => {
  console.log("Servidor iniciado na porta http://localhost:3000");
});
