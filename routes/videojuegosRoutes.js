const express = require("express");
const router = express.Router();
const videojuegosController = require("../controllers/videojuegosController");

// Rutas para videojuegos
router.get("/", videojuegosController.listVideojuegos);
router.post("/", videojuegosController.createVideojuego);
router.post("/:id/delete", videojuegosController.deleteVideojuego);

module.exports = router;
