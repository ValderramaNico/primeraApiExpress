let items = [
  { id: 1, name: "Item 1" },
  { id: 2, name: "Item 2" },
];

// GET
function welcome(req, res) {
  res.json({ msg: "¡Bienvenido a la primera API de Nicolás" });
}

function getItems(req, res) {
  res.json(items);
}

// GET items

function getItemById(req, res) {
  res.status(200).json({
    msg: "item encontrado",
    data: {
      id: req.params.id,
    },
  });
}

// POST post un nuevo item

function createItem(req, res) {
  const { name } = req.body;
  const newItem = {
    id: items.length + 1,
    name
  }

  items.push(newItem);
  res.status(201).json(newItem)
}

module.exports = {
  welcome,
  getItems,
  getItemById,
  createItem
};