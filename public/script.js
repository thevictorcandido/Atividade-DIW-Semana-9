const data = {
    produtos: [
        {
            "id": 1,
            "nome": "iPhone 14",
            "preco": 4999.99,
            "categoria": "Celulares",
            "imagem": "img/iphone14.jpg",
            "descricao": "Smartphone Apple iPhone 14 com câmera avançada e processador A15 Bionic.",
            "emEstoque": true
        },
        {
            "id": 2,
            "nome": "Samsung Galaxy S23",
            "preco": 3999.99,
            "categoria": "Celulares",
            "imagem": "img/samsungs23.jpg",
            "descricao": "Smartphone Samsung Galaxy S23 com tela AMOLED e bateria de longa duração.",
            "emEstoque": true
        },
        {
            "id": 3,
            "nome": "MacBook Air M2",
            "preco": 8999.99,
            "categoria": "Notebooks",
            "imagem": "img/macbookm2.jpg",
            "descricao": "Notebook Apple MacBook Air com chip M2, ideal para produtividade.",
            "emEstoque": false
        },
        {
            "id": 4,
            "nome": "Dell XPS 13",
            "preco": 6999.99,
            "categoria": "Notebooks",
            "imagem": "img/dellxps.jpg",
            "descricao": "Notebook Dell XPS 13 ultraportátil com processador Intel Core i7.",
            "emEstoque": true
        },
        {
            "id": 5,
            "nome": "Fone de Ouvido Bluetooth",
            "preco": 299.99,
            "categoria": "Acessórios",
            "imagem": "img/gm2pro.jpg",
            "descricao": "Fone de ouvido sem fio com cancelamento de ruído ativo.",
            "emEstoque": true
        },
        {
            "id": 6,
            "nome": "Mouse Gamer RGB",
            "preco": 149.99,
            "categoria": "Acessórios",
            "imagem": "img/g703.jpg",
            "descricao": "Mouse óptico gamer com iluminação RGB e DPI ajustável.",
            "emEstoque": true
        },
        {
            "id": 7,
            "nome": "PlayStation 5",
            "preco": 3999.99,
            "categoria": "Games",
            "imagem": "img/ps5.png",
            "descricao": "Console de videogame PlayStation 5 com SSD ultra-rápido.",
            "emEstoque": false
        },
        {
            "id": 8,
            "nome": "Xbox Series X",
            "preco": 3499.99,
            "categoria": "Games",
            "imagem": "img/xboxx.jpg",
            "descricao": "Console Xbox Series X com gráficos 4K e jogos exclusivos.",
            "emEstoque": true
        }
    ]
};

// B.2: Seleção de elementos do DOM
const searchInput = document.querySelector('#search');
const categorySelect = document.querySelector('#category');
const btnRender = document.getElementById('btnRender');
const productListDiv = document.getElementById('product-list');
const productDetailsDiv = document.getElementById('product-details');

// B.3.1: Formatar preço
function formatPrice(preco) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(preco);
}

// B.3.2: Criar card do produto
function createProductCard(produto) {
    const card = document.createElement('div');
    card.setAttribute('data-id', produto.id);
    card.classList.add('card', 'product-card');
    card.style.border = '2px solid #ddd';
    card.style.borderRadius = '8px';
    card.style.padding = '15px';
    card.style.margin = '10px';
    card.style.backgroundColor = '#f9f9f9';
    card.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    card.style.transition = 'all 0.3s ease';
    card.style.maxWidth = '250px';
    card.style.display = 'inline-block';

    // Imagem
    const img = document.createElement('img');
    img.setAttribute('src', produto.imagem);
    img.setAttribute('alt', produto.nome);
    img.style.width = '100%';
    img.style.height = '150px';
    img.style.objectFit = 'cover';
    img.style.borderRadius = '4px';

    // Título
    const titleEl = document.createElement('h3');
    titleEl.classList.add('card-title');
    titleEl.textContent = produto.nome;
    titleEl.style.marginTop = '10px';
    titleEl.style.marginBottom = '5px';

    // Categoria
    const categoryEl = document.createElement('p');
    categoryEl.textContent = `Categoria: ${produto.categoria}`;
    categoryEl.style.fontSize = '0.9em';
    categoryEl.style.color = '#666';
    categoryEl.style.margin = '5px 0';

    // Preço
    const priceEl = document.createElement('p');
    priceEl.textContent = formatPrice(produto.preco);
    priceEl.style.fontSize = '1.2em';
    priceEl.style.color = '#27ae60';
    priceEl.style.fontWeight = 'bold';
    priceEl.style.margin = '10px 0';

    // Status de estoque
    const stockEl = document.createElement('p');
    stockEl.textContent = produto.emEstoque ? '✓ Em estoque' : '✗ Fora de estoque';
    stockEl.style.fontSize = '0.9em';
    stockEl.style.color = produto.emEstoque ? '#27ae60' : '#e74c3c';
    stockEl.style.margin = '5px 0';

    // Botão Ver Detalhes
    const btnDetails = document.createElement('button');
    btnDetails.textContent = 'Ver Detalhes';
    btnDetails.style.padding = '8px 12px';
    btnDetails.style.marginRight = '5px';
    btnDetails.style.marginTop = '10px';
    btnDetails.style.backgroundColor = '#3498db';
    btnDetails.style.color = 'white';
    btnDetails.style.border = 'none';
    btnDetails.style.borderRadius = '4px';
    btnDetails.style.cursor = 'pointer';
    btnDetails.style.fontSize = '0.9em';
    btnDetails.addEventListener('click', () => showProductDetails(produto));

    // Botão Destacar
    const btnHighlight = document.createElement('button');
    btnHighlight.textContent = 'Destacar';
    btnHighlight.style.padding = '8px 12px';
    btnHighlight.style.marginTop = '10px';
    btnHighlight.style.backgroundColor = '#f39c12';
    btnHighlight.style.color = 'white';
    btnHighlight.style.border = 'none';
    btnHighlight.style.borderRadius = '4px';
    btnHighlight.style.cursor = 'pointer';
    btnHighlight.style.fontSize = '0.9em';
    btnHighlight.addEventListener('click', () => {
        card.classList.toggle('highlight');
        if (card.classList.contains('highlight')) {
            card.style.border = '3px solid #f39c12';
            card.style.boxShadow = '0 0 15px rgba(243, 156, 18, 0.5)';
            card.style.backgroundColor = '#fffbe6';
        } else {
            card.style.border = '2px solid #ddd';
            card.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
            card.style.backgroundColor = '#f9f9f9';
        }
    });

    // Montar o card
    card.appendChild(img);
    card.appendChild(titleEl);
    card.appendChild(categoryEl);
    card.appendChild(priceEl);
    card.appendChild(stockEl);
    card.appendChild(btnDetails);
    card.appendChild(btnHighlight);

    return card;
}

// B.3.3: Renderizar produtos
function renderProducts(produtos) {
    productListDiv.innerHTML = '';
    
    if (produtos.length === 0) {
        productListDiv.innerHTML = '<p style="padding: 20px; text-align: center; color: #999;">Nenhum produto encontrado.</p>';
        return;
    }

    produtos.forEach(produto => {
        const card = createProductCard(produto);
        productListDiv.appendChild(card);
    });

    // B.5: Usar querySelectorAll para fazer algo em cada card
    const allCards = document.querySelectorAll('.product-card');
    console.log(`Total de ${allCards.length} cards renderizados:`, allCards);
    allCards.forEach((card, index) => {
        console.log(`Card ${index + 1} - ID: ${card.getAttribute('data-id')}`);
    });
}

// B.3.4: Renderizar categorias dinamicamente
function renderCategories() {
    // Obter categorias únicas
    const categoriasUnicas = [...new Set(data.produtos.map(p => p.categoria))];
    
    // Limpar options existentes (exceto a primeira "Todas")
    while (categorySelect.options.length > 1) {
        categorySelect.remove(1);
    }
    
    // Adicionar categorias
    categoriasUnicas.forEach(categoria => {
        const option = document.createElement('option');
        option.setAttribute('value', categoria);
        option.textContent = categoria;
        categorySelect.appendChild(option);
    });
}

// B.3.5: Mostrar detalhes do produto
function showProductDetails(produto) {
    productDetailsDiv.innerHTML = '';
    
    const details = document.createElement('div');
    details.style.border = '1px solid #ddd';
    details.style.borderRadius = '8px';
    details.style.padding = '20px';
    details.style.backgroundColor = '#f0f8ff';
    details.style.maxWidth = '400px';
    details.style.margin = '20px 0';

    // Imagem
    const img = document.createElement('img');
    img.setAttribute('src', produto.imagem);
    img.setAttribute('alt', produto.nome);
    img.style.width = '100%';
    img.style.maxHeight = '200px';
    img.style.objectFit = 'cover';
    img.style.borderRadius = '4px';
    img.style.marginBottom = '15px';

    // Nome
    const nameEl = document.createElement('h2');
    nameEl.textContent = produto.nome;
    nameEl.style.marginBottom = '10px';

    // Descrição
    const descEl = document.createElement('p');
    descEl.textContent = produto.descricao;
    descEl.style.marginBottom = '10px';
    descEl.style.color = '#333';

    // Categoria
    const categoryEl = document.createElement('p');
    categoryEl.innerHTML = `<strong>Categoria:</strong> ${produto.categoria}`;
    categoryEl.style.marginBottom = '8px';

    // Preço
    const priceEl = document.createElement('p');
    priceEl.innerHTML = `<strong>Preço:</strong> ${formatPrice(produto.preco)}`;
    priceEl.style.marginBottom = '8px';
    priceEl.style.fontSize = '1.1em';
    priceEl.style.color = '#27ae60';

    // Status
    const stockEl = document.createElement('p');
    stockEl.innerHTML = `<strong>Status:</strong> ${produto.emEstoque ? '✓ Em estoque' : '✗ Fora de estoque'}`;
    stockEl.style.marginBottom = '10px';
    stockEl.style.color = produto.emEstoque ? '#27ae60' : '#e74c3c';

    // Botão fechar
    const btnClose = document.createElement('button');
    btnClose.textContent = 'Fechar';
    btnClose.style.padding = '8px 15px';
    btnClose.style.backgroundColor = '#95a5a6';
    btnClose.style.color = 'white';
    btnClose.style.border = 'none';
    btnClose.style.borderRadius = '4px';
    btnClose.style.cursor = 'pointer';
    btnClose.addEventListener('click', () => {
        productDetailsDiv.innerHTML = '';
    });

    details.appendChild(img);
    details.appendChild(nameEl);
    details.appendChild(descEl);
    details.appendChild(categoryEl);
    details.appendChild(priceEl);
    details.appendChild(stockEl);
    details.appendChild(btnClose);

    productDetailsDiv.appendChild(details);
}

// B.3.6: Filtrar produtos
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categorySelect.value;

    const filtered = data.produtos.filter(produto => {
        const matchesSearch = produto.nome.toLowerCase().includes(searchTerm) ||
                             produto.descricao.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === '' || produto.categoria === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    return filtered;
}

// B.4: Eventos
// Evento de digitação na busca
searchInput.addEventListener('input', () => {
    const filtered = filterProducts();
    renderProducts(filtered);
});

// Evento de mudança de categoria
categorySelect.addEventListener('change', () => {
    const filtered = filterProducts();
    renderProducts(filtered);
});

// Evento do botão Renderizar
btnRender.addEventListener('click', () => {
    const filtered = filterProducts();
    renderProducts(filtered);
});

// Inicializar a página
window.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    renderProducts(data.produtos);
});