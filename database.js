const fs = require('fs');
const path = require('path');

const dbFilePath = path.resolve(__dirname, 'database.json');

function readData() {
  if (!fs.existsSync(dbFilePath)) {
    const initialProducts = [
      { id: 1, name: 'Chá de Camomila e Lavanda', category: 'sabonetes', description: 'Sabonete em barra puro vegetal que perfuma e cuida da sua pele. Caixa com 5 unidades de 90 g.', price: 34.90, stock: 4, image: '/images/sabonete.jpg' },
      { id: 2, name: 'Alecrim e Sálvia', category: 'sabonetes', description: 'Sabonete em barra puro vegetal, livre de gordura animal. Caixa com 5 unidades de 90 g.', price: 34.90, stock: 3, image: '/images/sabonete.jpg' },
      { id: 3, name: 'Flor de Gengibre e Tangerina', category: 'sabonetes', description: 'Sabonete em barra energizante cremoso. Caixa com 5 unidades de 90 g.', price: 34.90, stock: 2, image: '/images/sabonete.jpg' },
      { id: 4, name: 'Manga e Água de Coco', category: 'sabonetes', description: 'Sabonete em barra puro vegetal. Caixa com 5 unidades de 90 g.', price: 34.90, stock: 2, image: '/images/sabonete.jpg' },
      { id: 5, name: 'Acerola e Hibisco', category: 'sabonetes', description: 'Sabonete em barra puro vegetal. Caixa com 5 unidades de 90 g.', price: 34.90, stock: 2, image: '/images/sabonete.jpg' },
      { id: 6, name: 'Algodão', category: 'sabonetes', description: 'Sabonete em barra da linha Natura Tododia.', price: 34.90, stock: 2, image: '/images/sabonete.jpg' },
      { id: 7, name: 'Néctar de Mel', category: 'sabonetes', description: 'Sabonete em barra da linha Natura Tododia.', price: 34.90, stock: 1, image: '/images/sabonete.jpg' },
      { id: 8, name: 'Caramelo Salgado', category: 'sabonetes', description: 'Edição especial. Sabonete em barra puro vegetal. Caixa com 5 un.', price: 34.90, stock: 1, image: '/images/sabonete.jpg' },
      { id: 9, name: 'Pistache em Creme', category: 'sabonetes', description: 'Edição especial. Sabonete em barra puro vegetal. Caixa com 5 un.', price: 34.90, stock: 1, image: '/images/sabonete.jpg' },
      { id: 10, name: 'Macadâmia', category: 'sabonetes', description: 'Sabonete em barra da linha Natura Tododia.', price: 34.90, stock: 1, image: '/images/sabonete.jpg' },
      { id: 11, name: 'Body Splash Algodão', category: 'bodysplash', description: 'Body splash suave e confortável com notas florais. Frasco de 200 ml.', price: 96.90, stock: 3, image: '/images/bodysplash.jpg' },
      { id: 12, name: 'Body Splash Macadâmia', category: 'bodysplash', description: 'Body splash marcante e envolvente com toque cítrico. 200 ml.', price: 96.90, stock: 2, image: '/images/bodysplash.jpg' },
      { id: 13, name: 'Body Splash Morango e Baunilha Dourada', category: 'bodysplash', description: 'Body splash irresistível com notas adocicadas. 200 ml.', price: 96.90, stock: 1, image: '/images/bodysplash.jpg' },
      { id: 14, name: 'Sabonete Líquido Manga Rosa e Água de Coco', category: 'liquido', description: 'Sabonete líquido em gel para o corpo. 300 ml.', price: 50.90, stock: 2, image: '/images/liquido.jpg' },
      { id: 15, name: 'Sabonete Líquido Cereja e Avelã', category: 'liquido', description: 'Sabonete líquido em gel para o corpo. 300 ml.', price: 50.90, stock: 1, image: '/images/liquido.jpg' },
      { id: 16, name: 'Desodorante Roll-on Pele Uniforme', category: 'desodorantes', description: 'Desodorante antitranspirante roll-on 72h. 70 ml.', price: 29.90, stock: 3, image: '/images/rollon.jpg' },
      { id: 17, name: 'Desodorante Roll-on Erva Doce', category: 'desodorantes', description: 'Desodorante antitranspirante roll-on 72h. 70 ml.', price: 29.90, stock: 10, image: '/images/rollon.jpg' },
      { id: 18, name: 'Hidratante Macadâmia', category: 'hidratantes', description: 'Creme para o corpo com nutrição prebiótica. 400 ml.', price: 78.90, stock: 3, image: '/images/hidratante.jpg' },
      { id: 19, name: 'Hidratante Morango e Baunilha Dourada', category: 'hidratantes', description: 'Creme para o corpo com nutrição prebiótica. 400 ml.', price: 78.90, stock: 2, image: '/images/hidratante.jpg' },
      { id: 20, name: 'Águas Lavanda', category: 'aguas', description: 'Desodorante colônia Natura Águas Lavanda. 170 ml.', price: 119.90, stock: 2, image: '/images/aguas.jpg' },
      { id: 21, name: 'Águas Lírio', category: 'aguas', description: 'Desodorante colônia Natura Águas Lírio. 170 ml.', price: 119.90, stock: 2, image: '/images/aguas.jpg' },
      { id: 22, name: 'Ekos Frescor Maracujá', category: 'perfumaria', description: 'Frescor com aromático de maracujá. 150 ml.', price: 129.90, stock: 2, image: '/images/perfume.jpg' },
      { id: 23, name: 'Kaiak Tradicional Masculino', category: 'perfumaria', description: 'Desodorante colônia masculino Kaiak Tradicional. 100 ml.', price: 189.90, stock: 3, image: '/images/perfume.jpg' },
      { id: 24, name: 'Colônia Natura Homem', category: 'perfumaria', description: 'Desodorante colônia masculino Natura Homem. 100 ml.', price: 214.90, stock: 1, image: '/images/perfume.jpg' },
      { id: 25, name: 'Hidratante Ekos Castanha 200 ml', category: 'hidratantes', description: 'Creme para o corpo. Potência antirressecamento. 200 ml.', price: 69.90, stock: 1, image: '/images/hidratante.jpg' },
      { id: 26, name: 'Aqua Vibe Lavanda', category: 'bodysplash', description: 'Body splash / colônia Avon Aqua Vibe Lavanda. 250 ml.', price: 49.99, stock: 1, image: '/images/bodysplash.jpg' }
    ];
    fs.writeFileSync(dbFilePath, JSON.stringify({ products: initialProducts }, null, 2));
  }
  const data = JSON.parse(fs.readFileSync(dbFilePath, 'utf8'));
  return data;
}

function writeData(data) {
  fs.writeFileSync(dbFilePath, JSON.stringify(data, null, 2));
}

const db = {
  all(query, params, callback) {
    const data = readData();
    let results = data.products;
    
    if (query.includes('WHERE category = ?')) {
      const cat = params[0];
      results = results.filter(p => p.category === cat);
    }
    if (query.includes('ORDER BY id DESC')) {
      results = [...results].sort((a, b) => b.id - a.id);
    }
    callback(null, results);
  },
  get(query, callback) {
    const data = readData();
    callback(null, { count: data.products.length });
  },
  run(query, params, callback) {
    const data = readData();
    if (query.startsWith('INSERT')) {
      const [name, category, description, price, stock, image] = params;
      const newId = data.products.length > 0 ? Math.max(...data.products.map(p => p.id)) + 1 : 1;
      data.products.push({ id: newId, name, category, description, price: parseFloat(price), stock: parseInt(stock), image });
      writeData(data);
      callback(null);
    } else if (query.startsWith('UPDATE')) {
      const [price, stock, id] = params;
      const prod = data.products.find(p => p.id == id);
      if (prod) {
        prod.price = parseFloat(price);
        prod.stock = parseInt(stock);
        writeData(data);
      }
      callback(null);
    } else if (query.startsWith('DELETE')) {
      const id = params[0];
      data.products = data.products.filter(p => p.id != id);
      writeData(data);
      callback(null);
    }
  }
};

module.exports = db;
