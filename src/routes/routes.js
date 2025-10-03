const router = require("express").Router();
const itemsController = require("../controllers/itemsController");

//Rutas para acceder a servicios

router.get("/checkhealth", (req, res, next) => {
  res.send("Todo ok");
  next()
});

// Ruta raíz
router.get("/", itemsController.welcome);

// GET /items
router.get("/items", itemsController.getItems);

// GET /items/:id
router.get("/items/:id", itemsController.getItemById);

// POST /items
router.post("/items", itemsController.createItem);


module.exports = router;