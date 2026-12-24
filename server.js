const crypto = require('crypto');
const express = require('express');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3001;

function safeEqual(a, b) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function requireAdminAuth(req, res, next) {
  const adminUser = process.env.ADMIN_USER;
  const adminPass = process.env.ADMIN_PASS;

  if (!adminUser || !adminPass) {
    return res.status(503).send('Painel admin desabilitado: configure ADMIN_USER e ADMIN_PASS nas variáveis de ambiente.');
  }

  const header = req.headers.authorization || '';
  if (!header.startsWith('Basic ')) {
    res.set('WWW-Authenticate', 'Basic realm="Admin Vitrine Natura & Cia"');
    return res.status(401).send('Autenticação necessária.');
  }

  const decoded = Buffer.from(header.slice(6), 'base64').toString('utf8');
  const sep = decoded.indexOf(':');
  const user = sep >= 0 ? decoded.slice(0, sep) : '';
  const pass = sep >= 0 ? decoded.slice(sep + 1) : '';

  if (!safeEqual(user, adminUser) || !safeEqual(pass, adminPass)) {
    res.set('WWW-Authenticate', 'Basic realm="Admin Vitrine Natura & Cia"');
    return res.status(401).send('Credenciais inválidas.');
  }

  return next();
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/adminNatura', requireAdminAuth);

// Rota principal (Loja)
app.get('/', async (req, res) => {
  try {
    const category = req.query.category || 'all';
    const products = await db.getAllProducts({ category });
    res.render('index', { products, currentCategory: category });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro interno ao carregar produtos.');
  }
});

// Painel Administrativo (Dashboard)
app.get('/adminNatura', async (req, res) => {
  try {
    const products = await db.getAllProducts({ orderByDesc: true });
    res.render('admin', { products });
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao carregar painel admin.');
  }
});

// Adicionar Produto
app.post('/adminNatura/products', async (req, res) => {
  try {
    await db.addProduct(req.body);
    res.redirect('/adminNatura');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao adicionar produto.');
  }
});

// Atualizar Estoque / Produto
app.post('/adminNatura/products/update/:id', async (req, res) => {
  try {
    await db.updateProduct(req.params.id, req.body);
    res.redirect('/adminNatura');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao atualizar produto.');
  }
});

// Deletar Produto
app.get('/adminNatura/products/delete/:id', async (req, res) => {
  try {
    await db.deleteProduct(req.params.id);
    res.redirect('/adminNatura');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao deletar produto.');
  }
});

db.init()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Vitrine Natura & Cia rodando na porta ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Erro ao inicializar banco de dados:', err);
    process.exit(1);
  });
