// "Base de datos" en memoria para videojuegos
const videojuegos = [
  {
    id: 1,
    nombre: "The Legend of Zelda: Breath of the Wild",
    plataforma: "Nintendo Switch",
    genero: "Aventura",
    año: 2017,
    puntuacion: 9.7
  },
  {
    id: 2,
    nombre: "God of War",
    plataforma: "PlayStation 4",
    genero: "Acción",
    año: 2018,
    puntuacion: 9.5
  }
];

let nextId = 3;

const listVideojuegos = (req, res) => {
  res.render("videojuegos/index", { videojuegos });
};

const createVideojuego = (req, res) => {
  const { nombre, plataforma, genero, año, puntuacion } = req.body;
  
  const nuevoVideojuego = {
    id: nextId++,
    nombre,
    plataforma,
    genero,
    año: parseInt(año),
    puntuacion: parseFloat(puntuacion)
  };
  
  videojuegos.push(nuevoVideojuego);
  res.redirect('/videojuegos');
};

const deleteVideojuego = (req, res) => {
  const id = parseInt(req.params.id);
  const index = videojuegos.findIndex(v => v.id === id);
  
  if (index !== -1) {
    videojuegos.splice(index, 1);
  }
  
  res.redirect('/videojuegos');
};

const videojuegosController = {
  listVideojuegos,
  createVideojuego,
  deleteVideojuego
};

module.exports = videojuegosController;
