// "Base de datos" en memoria
const messages = [];

const home =  (req, res) => {
    res.render("home", { title: "Inicio" });
  };

const about = (req, res) => {
    res.render("about", { title: "Acerca de" });
  };

const contact = (req, res) => {
    res.render("contact", { messages });
}

const saveContact = (req, res) => {
  const { nombre, email, mensaje } = req.body;

  // Guardar en memoria
  messages.push({ nombre, email, mensaje });

  // Redirigir a la misma página de contacto
  res.redirect('/contact');
};

const admin  = (req, res) => {
    res.render("admin", { messages });
  };

const mainController = {
  home, 
  about, 
  contact,
  saveContact,
  admin
};

module.exports = mainController;
