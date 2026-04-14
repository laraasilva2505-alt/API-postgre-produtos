let produtoEditando = null;

// ================= LISTAR =================
async function carregar() {
  const res = await fetch('/produtos');
  const dados = await res.json();

  const div = document.getElementById('lista');
  div.innerHTML = '';

  dados.forEach(p => {
    div.innerHTML += `
      <div class="card">
        <p><b>ID:</b> ${p.id}</p>
        <p><b>Nome:</b> ${p.nome}</p>
        <p><b>Preço:</b> R$ ${p.preco}</p>
        <p><b>Estoque:</b> ${p.estoque}</p>
        <p><b>Categoria:</b> ${p.categoria}</p>

        <button onclick="editar(${p.id}, '${p.nome}', ${p.preco}, ${p.estoque}, '${p.categoria}')">Editar</button>
        <button onclick="deletar(${p.id})">Deletar</button>
      </div>
    `;
  });
}

// ================= CRIAR / EDITAR =================
document.getElementById('formProduto').addEventListener('submit', async (e) => {
  e.preventDefault();

  const produto = {
    nome: document.getElementById('nome').value,
    preco: parseFloat(document.getElementById('preco').value),
    estoque: parseInt(document.getElementById('estoque').value),
    categoria: document.getElementById('categoria').value
  };

  if (produtoEditando) {
    await fetch(`/produtos/${produtoEditando}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(produto)
    });
  } else {
    await fetch('/produtos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(produto)
    });
  }

  limpar();
  carregar();
});

// ================= EDITAR =================
function editar(id, nome, preco, estoque, categoria) {
  produtoEditando = id;

  document.getElementById('nome').value = nome;
  document.getElementById('preco').value = preco;
  document.getElementById('estoque').value = estoque;
  document.getElementById('categoria').value = categoria;
}

// ================= DELETAR =================
async function deletar(id) {
  if (!confirm('Deseja deletar?')) return;

  await fetch(`/produtos/${id}`, {
    method: 'DELETE'
  });

  carregar();
}

// ================= BUSCAR =================
async function buscar() {
  const valor = document.getElementById('busca').value;

  const res = await fetch(`/produtos/categoria/${valor}`);
  const dados = await res.json();

  const div = document.getElementById('lista');
  div.innerHTML = '';

  dados.forEach(p => {
    div.innerHTML += `
      <div class="card">
        <p>${p.nome} - ${p.categoria}</p>
      </div>
    `;
  });
}

// ================= LIMPAR =================
function limpar() {
  produtoEditando = null;
  document.getElementById('formProduto').reset();
}

// carregar ao abrir
carregar();