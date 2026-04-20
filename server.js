const express = require("express");

const app = express();
app.use(express.json());

// Datos de ejemplo para /lectura
let arregloLectura = [1, 2, 3, 4];

// Datos de ejemplo para /lecturaBD
let arregloLecturaBD = [1, 2, 3, 4];

// Cadena para errores
let errores = "";

// Endpoint GET /lectura
app.get("/lectura", (req, res) => {
  res.json(arregloLectura);
});

// Endpoint GET /lecturaBD
app.get("/lecturaBD", (req, res) => {
  res.json(arregloLecturaBD);
});

// Endpoint GET /Errores
app.get("/Errores", (req, res) => {
  if (errores === "") {
    res.json({ mensaje: "no hay errores" });
  } else {
    res.json({
      errores: errores,
      arregloLectura: arregloLectura,
      arregloLecturaBD: arregloLecturaBD
    });
  }
  // Borrar la cadena después de cada llamado
  errores = "";
});

// Endpoint POST /Errores
app.post("/Errores", (req, res) => {
  const nuevaCadena = req.body.cadena;
  if (nuevaCadena) {
    errores += nuevaCadena; // O puedes usar errores = nuevaCadena; si quieres reemplazar en lugar de concatenar
    res.status(200).send("Cadena guardada");
  } else {
    res.status(400).send("No se proporcionó una cadena");
  }
});

app.listen(3000, () => console.log("API corriendo en http://localhost:3000"));