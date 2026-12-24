const express = require('express');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Rota principal (Loja)
app.get('/', (req, res) => {
  const category = req.query.category || 'all';
  let query = "SELECT * FROM products";
  let params = [];

  if (category !== 'all') {
    query += " WHERE category = ?";
    params.push(category);
  }

  db.all(query, params, (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Erro interno ao carregar produtos.");
    }
    res.render('index', { products: rows, currentCategory: category });
  });
});

// Painel Administrativo (Dashboard)
app.get('/admin', (req, res) => {
  db.all("SELECT * FROM products ORDER BY id DESC", [], (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Erro ao carregar painel admin.");
    }
    res.render('admin', { products: rows });
  });
});

// Adicionar Produto
app.post('/admin/products', (req, res) => {
  const { name, category, description, price, stock, image } = req.body;
  const query = "INSERT INTO products (name, category, description, price, stock, image) VALUES (?, ?, ?, ?, ?, ?)";
  db.run(query, [name, category, description, price, stock, image || '/images/sabonete.jpg'], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Erro ao adicionar produto.");
    }
    res.redirect('/admin');
  });
});

// Atualizar Estoque / Produto
app.post('/admin/products/update/:id', (req, res) => {
  const { id } = req.params;
  const { price, stock } = req.body;
  const query = "UPDATE products SET price = ?, stock = ? WHERE id = ?";
  db.run(query, [price, stock, id], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Erro ao atualizar produto.");
    }
    res.redirect('/admin');
  });
});

// Deletar Produto
app.get('/admin/products/delete/:id', (req, res) => {
  const { id } = req.params;
  db.run("DELETE FROM products WHERE id = ?", [id], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).send("Erro ao deletar produto.");
    }
    res.redirect('/admin');
  });
});

app.listen(PORT, () => {
  console.log(`Loja Natura rodando na porta ${PORT}`);
});
