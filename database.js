const fs = require('fs');
const path = require('path');

const dbFilePath = path.resolve(__dirname, 'database.json');
const usePostgres = Boolean(process.env.DATABASE_URL);

const initialProducts = [
  { name: 'Chá de Camomila e Lavanda', category: 'sabonetes', description: 'Sabonete em barra puro vegetal que perfuma e cuida da sua pele. Caixa com 5 unidades de 90 g.', price: 34.90, stock: 4, image: '/images/camomila-lavanda.jpg' },
  { name: 'Alecrim e Sálvia', category: 'sabonetes', description: 'Sabonete em barra puro vegetal, livre de gordura animal. Caixa com 5 unidades de 90 g.', price: 34.90, stock: 3, image: '/images/alecrim-salvia.jpg' },
  { name: 'Flor de Gengibre e Tangerina', category: 'sabonetes', description: 'Sabonete em barra energizante cremoso. Caixa com 5 unidades de 90 g.', price: 34.90, stock: 2, image: '/images/gengibre-tangerina.jpg' },
  { name: 'Manga e Água de Coco', category: 'sabonetes', description: 'Sabonete em barra puro vegetal. Caixa com 5 unidades de 90 g.', price: 34.90, stock: 2, image: '/images/manga-agua-de-coco.jpg' },
  { name: 'Acerola e Hibisco', category: 'sabonetes', description: 'Sabonete em barra puro vegetal. Caixa com 5 unidades de 90 g.', price: 34.90, stock: 2, image: '/images/acerola-hibisco.jpg' },
  { name: 'Algodão', category: 'sabonetes', description: 'Sabonete em barra da linha Natura Tododia.', price: 34.90, stock: 2, image: '/images/algodao.jpg' },
  { name: 'Néctar de Mel', category: 'sabonetes', description: 'Sabonete em barra da linha Natura Tododia.', price: 34.90, stock: 1, image: '/images/nectar-de-mel.jpg' },
  { name: 'Caramelo Salgado', category: 'sabonetes', description: 'Edição especial. Sabonete em barra puro vegetal. Caixa com 5 un.', price: 34.90, stock: 1, image: '/images/caramelo-salgado.jpg' },
  { name: 'Pistache em Creme', category: 'sabonetes', description: 'Edição especial. Sabonete em barra puro vegetal. Caixa com 5 un.', price: 34.90, stock: 1, image: '/images/pistache-em-creme.jpg' },
  { name: 'Macadâmia', category: 'sabonetes', description: 'Sabonete em barra da linha Natura Tododia.', price: 34.90, stock: 1, image: '/images/macadamia.jpg' },
  { name: 'Body Splash Algodão', category: 'bodysplash', description: 'Body splash suave e confortável com notas florais. Frasco de 200 ml.', price: 96.90, stock: 3, image: '/images/body-splash-algodao.jpg' },
  { name: 'Body Splash Macadâmia', category: 'bodysplash', description: 'Body splash marcante e envolvente com toque cítrico. 200 ml.', price: 96.90, stock: 2, image: '/images/body-splash-macadamia.jpg' },
  { name: 'Body Splash Morango e Baunilha Dourada', category: 'bodysplash', description: 'Body splash irresistível com notas adocicadas. 200 ml.', price: 96.90, stock: 1, image: '/images/body-splash-morango-baunilha.jpg' },
  { name: 'Sabonete Líquido Manga Rosa e Água de Coco', category: 'liquido', description: 'Sabonete líquido em gel para o corpo. 300 ml.', price: 50.90, stock: 2, image: '/images/sab-liq-manga-rosa.jpg' },
  { name: 'Sabonete Líquido Cereja e Avelã', category: 'liquido', description: 'Sabonete líquido em gel para o corpo. 300 ml.', price: 50.90, stock: 1, image: '/images/sab-liq-cereja-avela.jpg' },
  { name: 'Desodorante Roll-on Pele Uniforme', category: 'desodorantes', description: 'Desodorante antitranspirante roll-on 72h. 70 ml.', price: 29.90, stock: 3, image: '/images/desod-pele-uniforme.jpg' },
  { name: 'Desodorante Roll-on Erva Doce', category: 'desodorantes', description: 'Desodorante antitranspirante roll-on 72h. 70 ml.', price: 29.90, stock: 10, image: '/images/desod-erva-doce.jpg' },
  { name: 'Hidratante Macadâmia', category: 'hidratantes', description: 'Creme para o corpo com nutrição prebiótica. 400 ml.', price: 78.90, stock: 3, image: '/images/hidr-macadamia.jpg' },
  { name: 'Hidratante Morango e Baunilha Dourada', category: 'hidratantes', description: 'Creme para o corpo com nutrição prebiótica. 400 ml.', price: 78.90, stock: 2, image: '/images/hidr-morango-baunilha.jpg' },
  { name: 'Águas Lavanda', category: 'aguas', description: 'Desodorante colônia Natura Águas Lavanda. 170 ml.', price: 119.90, stock: 2, image: '/images/aguas-lavanda.jpg' },
  { name: 'Águas Lírio', category: 'aguas', description: 'Desodorante colônia Natura Águas Lírio. 170 ml.', price: 119.90, stock: 2, image: '/images/aguas-lirio.jpg' },
  { name: 'Ekos Frescor Maracujá', category: 'perfumaria', description: 'Frescor com aromático de maracujá. 150 ml.', price: 129.90, stock: 2, image: '/images/ekos-maracuja.jpg' },
  { name: 'Kaiak Tradicional Masculino', category: 'perfumaria', description: 'Desodorante colônia masculino Kaiak Tradicional. 100 ml.', price: 189.90, stock: 3, image: '/images/kaiak-tradicional.jpg' },
  { name: 'Colônia Natura Homem', category: 'perfumaria', description: 'Desodorante colônia masculino Natura Homem. 100 ml.', price: 214.90, stock: 1, image: '/images/natura-homem.jpg' },
  { name: 'Hidratante Ekos Castanha 200 ml', category: 'hidratantes', description: 'Creme para o corpo. Potência antirressecamento. 200 ml.', price: 69.90, stock: 1, image: '/images/ekos-hidr-castanha.jpg' },
  { name: 'Aqua Vibe Lavanda', category: 'bodysplash', description: 'Body splash / colônia Avon Aqua Vibe Lavanda. 250 ml.', price: 49.99, stock: 1, image: '/images/aquavibe-lavanda.jpg' },
  { name: 'Body Splash Néctar de Mel', category: 'bodysplash', description: 'Edição especial. Body splash quente e delicada com notas adocicadas florais. 200 ml.', price: 96.90, stock: 1, image: '/images/body-splash-nectar-de-mel.jpg' },
  { name: 'Sabonete Líquido Chá de Camomila e Lavanda', category: 'liquido', description: 'Sabonete líquido cremoso banho nas nuvens com fragrância relaxante. 290 g / 300 ml.', price: 50.90, stock: 1, image: '/images/sab-liq-camomila-lavanda.jpg' },
  { name: 'Sabonete Líquido Macadâmia', category: 'liquido', description: 'Sabonete líquido cremoso para o corpo. Mantém a pele hidratada e perfumada. 300 ml.', price: 50.90, stock: 1, image: '/images/sab-liq-macadamia.jpg' },
  { name: 'Sabonete Líquido Romã e Flor de Amora', category: 'liquido', description: 'Sabonete líquido em gel para o corpo. Mantém a pele hidratada e perfumada. 290 g / 300 ml.', price: 50.90, stock: 1, image: '/images/sab-liq-roma-amora.jpg' },
  { name: 'Hidratante Amora e Flor de Pêssego', category: 'hidratantes', description: 'Creme sorbet para o corpo com nutrição prebiótica. Frasco de 400 ml.', price: 78.90, stock: 1, image: '/images/hidr-amora-pessego.jpg' },
  { name: 'Hidratante Ameixa e Flor de Baunilha', category: 'hidratantes', description: 'Creme para o corpo com nutrição prebiótica. Frasco de 400 ml.', price: 78.90, stock: 1, image: '/images/hidr-ameixa-baunilha.jpg' },
  { name: 'Hidratante Chá de Camomila e Lavanda', category: 'hidratantes', description: 'Creme noturno para o corpo com nutrição prebiótica + B5. Frasco de 400 ml.', price: 78.90, stock: 1, image: '/images/hidr-camomila-lavanda.jpg' },
  { name: 'Águas Violeta (antigo Limiar)', category: 'aguas', description: 'Desodorante colônia Natura Águas Violeta (antigo Limiar). Frasco de 170 ml.', price: 119.90, stock: 2, image: '/images/aguas-violeta.jpg' },
  { name: 'Ekos Frescor Madeira em Flor', category: 'perfumaria', description: 'Frescor com óleo essencial de copaíba. Frasco de 150 ml.', price: 129.90, stock: 1, image: '/images/ekos-madeira-em-flor.jpg' },
  { name: 'Ekos Frescor Hortelã Pimenta (Banho de Cheiro)', category: 'perfumaria', description: 'Banho de cheiro. Frescor com óleo essencial de hortelã pimenta. Frasco de 150 ml.', price: 129.90, stock: 1, image: '/images/ekos-hortela-pimenta.jpg' },
  { name: 'Kaiak Aventura Masculino', category: 'perfumaria', description: 'Desodorante colônia masculino Kaiak Aventura. Frasco de 100 ml.', price: 189.90, stock: 2, image: '/images/kaiak-aventura.jpg' },
  { name: 'Kaiak Urbe Masculino', category: 'perfumaria', description: 'Desodorante colônia masculino Kaiak Urbe. Frasco de 100 ml.', price: 189.90, stock: 2, image: '/images/kaiak-urbe.jpg' },
  { name: 'Kaiak Pulso Masculino', category: 'perfumaria', description: 'Desodorante colônia masculino Kaiak Pulso. Frasco de 100 ml.', price: 189.90, stock: 1, image: '/images/kaiak-pulso.jpg' },
  { name: 'Biografia Assinatura Feminino', category: 'perfumaria', description: 'Desodorante colônia feminino Natura Biografia Assinatura. Frasco de 100 ml.', price: 209.90, stock: 1, image: '/images/biografia-assinatura.jpg' },
  { name: 'Luna', category: 'perfumaria', description: 'Desodorante colônia feminino Natura Luna. Frasco de 75 ml.', price: 189.90, stock: 2, image: '/images/luna.jpg' },
  { name: 'Ilía Secreto', category: 'perfumaria', description: 'Deo parfum feminino Natura Ilía Secreto. Frasco de 50 ml.', price: 199.90, stock: 1, image: '/images/ilia-secreto.jpg' },
  { name: 'Polpa Ekos Andiroba 200 ml', category: 'hidratantes', description: 'Polpa para o corpo. Potência anticansaço, restaura a pele. Frasco de 200 ml.', price: 69.90, stock: 1, image: '/images/ekos-hidr-andiroba.jpg' },
  { name: 'Hidratante Ekos Maracujá 200 ml', category: 'hidratantes', description: 'Creme para o corpo. Potência antiestresse, acalma a pele. Frasco de 200 ml.', price: 69.90, stock: 1, image: '/images/ekos-hidr-maracuja.jpg' },
  { name: 'Hidratante Ekos Cupuaçu 400 ml', category: 'hidratantes', description: 'Creme firmador para o corpo. Potência antiflacidez, revigora a pele. Frasco de 400 ml.', price: 89.90, stock: 2, image: '/images/ekos-hidr-cupuacu.jpg' },
  { name: 'Creme para Mãos Algodão 50 ml', category: 'hidratantes', description: 'Creme para mãos. Nutre com prebiótico, manteiga de cacau e óleo de linhaça. 50 ml.', price: 39.90, stock: 2, image: '/images/maos-algodao.jpg' },
  { name: 'Creme para Mãos Cereja e Avelã 50 ml', category: 'hidratantes', description: 'Creme para mãos. Nutre com prebiótico, manteiga de cacau e óleo de linhaça. 50 ml.', price: 39.90, stock: 1, image: '/images/maos-cereja-avela.jpg' },
  { name: 'Desodorante Spray Kaiak Oceano', category: 'desodorantes', description: 'Deo corporal masculino em spray. Fragrância Kaiak Oceano. 100 ml.', price: 56.90, stock: 1, image: '/images/desod-spray-kaiak-oceano.jpg' },
  { name: 'Desodorante Spray Natura Homem', category: 'desodorantes', description: 'Deo corporal masculino em spray. Fragrância Natura Homem. 100 ml.', price: 56.90, stock: 1, image: '/images/desod-spray-natura-homem.jpg' },
  { name: 'Sabonete Ekos Cupuaçu', category: 'sabonetes', description: 'Caixa de sabonete em barra Natura Ekos Cupuaçu.', price: 45.90, stock: 1, image: '/images/sab-ekos-cupuacu.jpg' },
  { name: 'Sabonete Facial Esfoliante Natura Homem', category: 'perfumaria', description: 'Limpa e esfolia estimulando a renovação da pele. 75 ml.', price: 63.90, stock: 1, image: '/images/sab-facial-natura-homem.jpg' },
  { name: 'Aqua Vibe Jabuticaba', category: 'bodysplash', description: 'Body splash / colônia Avon Aqua Vibe Jabuticaba. Frasco de 250 ml.', price: 49.99, stock: 1, image: '/images/aquavibe-jabuticaba.jpg' },
  { name: 'Aqua Vibe Alfazema', category: 'bodysplash', description: 'Body splash / colônia Avon Aqua Vibe Alfazema. Frasco de 250 ml.', price: 49.99, stock: 1, image: '/images/aquavibe-alfazema.jpg' }
];

const legacyImagePaths = [
  '/images/sabonete.jpg',
  '/images/bodysplash.jpg',
  '/images/liquido.jpg',
  '/images/rollon.jpg',
  '/images/hidratante.jpg',
  '/images/aguas.jpg',
  '/images/perfume.jpg'
];

function normalizeProduct(row) {
  return {
    id: Number(row.id),
    name: row.name,
    category: row.category,
    description: row.description || '',
    price: Number(row.price),
    stock: Number(row.stock),
    image: row.image || '/images/sabonete.jpg'
  };
}

let pool = null;

if (usePostgres) {
  const { Pool } = require('pg');
  const isLocal = /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL);
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: isLocal ? false : { rejectUnauthorized: false }
  });
}

function readJsonData() {
  if (!fs.existsSync(dbFilePath)) {
    const seeded = initialProducts.map((p, idx) => ({ id: idx + 1, ...p }));
    fs.writeFileSync(dbFilePath, JSON.stringify({ products: seeded }, null, 2));
  }
  return JSON.parse(fs.readFileSync(dbFilePath, 'utf8'));
}

function writeJsonData(data) {
  fs.writeFileSync(dbFilePath, JSON.stringify(data, null, 2));
}

const db = {
  async init() {
    if (!usePostgres) {
      readJsonData();
      console.log('Banco de dados: modo local (database.json)');
      return;
    }

    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT DEFAULT '',
        price NUMERIC(10, 2) NOT NULL DEFAULT 0,
        stock INTEGER NOT NULL DEFAULT 0,
        image TEXT DEFAULT '/images/sabonete.jpg'
      )
    `);

    const countResult = await pool.query('SELECT COUNT(*)::int AS count FROM products');
    if (countResult.rows[0].count === 0) {
      for (const p of initialProducts) {
        await pool.query(
          'INSERT INTO products (name, category, description, price, stock, image) VALUES ($1, $2, $3, $4, $5, $6)',
          [p.name, p.category, p.description, p.price, p.stock, p.image]
        );
      }
      console.log(`Neon Postgres inicializado com ${initialProducts.length} produtos.`);
    } else {
      let updatedImages = 0;
      let insertedProducts = 0;
      for (const p of initialProducts) {
        const res = await pool.query(
          'UPDATE products SET image = $1 WHERE name = $2 AND (image IS NULL OR image = ANY($3::text[]))',
          [p.image, p.name, legacyImagePaths]
        );
        updatedImages += res.rowCount || 0;

        const exists = await pool.query('SELECT 1 FROM products WHERE name = $1 LIMIT 1', [p.name]);
        if (exists.rowCount === 0) {
          await pool.query(
            'INSERT INTO products (name, category, description, price, stock, image) VALUES ($1, $2, $3, $4, $5, $6)',
            [p.name, p.category, p.description, p.price, p.stock, p.image]
          );
          insertedProducts++;
        }
      }
      if (updatedImages > 0) {
        console.log(`Neon Postgres: ${updatedImages} fotos de produtos atualizadas.`);
      }
      if (insertedProducts > 0) {
        console.log(`Neon Postgres: ${insertedProducts} novos produtos adicionados.`);
      }
      console.log(`Neon Postgres conectado (${countResult.rows[0].count + insertedProducts} produtos).`);
    }
  },

  async getAllProducts({ category = 'all', orderByDesc = false } = {}) {
    if (!usePostgres) {
      const data = readJsonData();
      let results = data.products.map(normalizeProduct);
      if (category !== 'all') {
        results = results.filter(p => p.category === category);
      }
      if (orderByDesc) {
        results.sort((a, b) => b.id - a.id);
      } else {
        results.sort((a, b) => a.id - b.id);
      }
      return results;
    }

    const params = [];
    let query = 'SELECT id, name, category, description, price, stock, image FROM products';
    if (category !== 'all') {
      query += ' WHERE category = $1';
      params.push(category);
    }
    query += orderByDesc ? ' ORDER BY id DESC' : ' ORDER BY id ASC';

    const { rows } = await pool.query(query, params);
    return rows.map(normalizeProduct);
  },

  async addProduct({ name, category, description, price, stock, image }) {
    const safeImage = image || '/images/sabonete.jpg';
    const safePrice = parseFloat(price);
    const safeStock = parseInt(stock, 10);

    if (!usePostgres) {
      const data = readJsonData();
      const newId = data.products.length > 0 ? Math.max(...data.products.map(p => p.id)) + 1 : 1;
      data.products.push({
        id: newId,
        name,
        category,
        description: description || '',
        price: safePrice,
        stock: safeStock,
        image: safeImage
      });
      writeJsonData(data);
      return;
    }

    await pool.query(
      'INSERT INTO products (name, category, description, price, stock, image) VALUES ($1, $2, $3, $4, $5, $6)',
      [name, category, description || '', safePrice, safeStock, safeImage]
    );
  },

  async updateProduct(id, { price, stock }) {
    const safePrice = parseFloat(price);
    const safeStock = parseInt(stock, 10);

    if (!usePostgres) {
      const data = readJsonData();
      const prod = data.products.find(p => p.id == id);
      if (prod) {
        prod.price = safePrice;
        prod.stock = safeStock;
        writeJsonData(data);
      }
      return;
    }

    await pool.query(
      'UPDATE products SET price = $1, stock = $2 WHERE id = $3',
      [safePrice, safeStock, parseInt(id, 10)]
    );
  },

  async deleteProduct(id) {
    if (!usePostgres) {
      const data = readJsonData();
      data.products = data.products.filter(p => p.id != id);
      writeJsonData(data);
      return;
    }

    await pool.query('DELETE FROM products WHERE id = $1', [parseInt(id, 10)]);
  }
};

module.exports = db;
