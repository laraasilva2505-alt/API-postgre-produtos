
let produtoEmEdicao = null;

function mostrarMensagem(mensagem, tipo = 'info') {
  const modal = document.getElementById('modalMessage');
  const modalText = document.getElementById('modalText');
  modalText.textContent = mensagem;
  modal.style.display = 'flex';
}

function fecharModal() {
  document.getElementById('modalMessage').style.display = 'none';
}

function limparFormulario() {
  document.getElementById('produtoForm').reset();
  produtoEmEdicao = null;
  document.querySelector('.form-section h2').textContent = 'Adicionar ou Editar Produto';
}

function formatarPreco(preco) {
  if (!preco) return 'R$ 0,00';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(preco);
}

function escaparAspa(valor) {
  if (!valor) return '';
  return String(valor).replace(/'/g, "\\'");
}

async function carregarProdutos() {
  const loadingMessage = document.getElementById('loadingMessage');
  const emptyMessage = document.getElementById('emptyMessage');
  const produtosList = document.getElementById('produtosList');

  loadingMessage.style.display = 'block';
  emptyMessage.style.display = 'none';
  produtosList.innerHTML = '';

  try {
    const resposta = await fetch('/produtos');
    if (!resposta.ok) throw new Error('Erro ao buscar produtos');

    const produtos = await resposta.json();
    loadingMessage.style.display = 'none';
    
    if (produtos.length === 0) {
      emptyMessage.style.display = 'block';
    } else {
      exibirTabela(produtos);
    }
  } catch (erro) {
    loadingMessage.style.display = 'none';
    emptyMessage.style.display = 'block';
    console.error('Erro ao carregar produtos:', erro);
    mostrarMensagem('Erro ao carregar produtos. Verifique se o servidor está rodando.', 'erro');
  }
}

async function criarProduto(dados) {
  try {
    const resposta = await fetch('/produtos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });

    if (!resposta.ok) {
      const erro = await resposta.json();
      throw new Error(erro.mensagem || 'Erro ao criar produto');
    }

    mostrarMensagem('Produto cadastrado com sucesso!', 'sucesso');
    limparFormulario();
    carregarProdutos();
  } catch (erro) {
    console.error('Erro ao criar produto:', erro);
    mostrarMensagem('Erro: ' + erro.message, 'erro');
  }
}

async function atualizarProduto(id, dados) {
  try {
    const resposta = await fetch(`/produtos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados)
    });

    if (!resposta.ok) {
      const erro = await resposta.json();
      throw new Error(erro.mensagem || 'Erro ao atualizar produto');
    }

    mostrarMensagem('Produto atualizado com sucesso!', 'sucesso');
    limparFormulario();
    carregarProdutos();
  } catch (erro) {
    console.error('Erro ao atualizar produto:', erro);
    mostrarMensagem('Erro: ' + erro.message, 'erro');
  }
}

async function deletarProduto(id) {
  if (!confirm('Tem certeza que deseja deletar este produto?')) return;

  try {
    const resposta = await fetch(`/produtos/${id}`, {
      method: 'DELETE'
    });

    if (!resposta.ok) {
      const erro = await resposta.json();
      throw new Error(erro.mensagem || 'Erro ao deletar produto');
    }

    mostrarMensagem('Produto removido com sucesso!', 'sucesso');
    carregarProdutos();
  } catch (erro) {
    console.error('Erro ao deletar produto:', erro);
    mostrarMensagem('Erro: ' + erro.message, 'erro');
  }
}


function exibirTabela(produtos) {
  const produtosList = document.getElementById('produtosList');
  
  let html = `
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Nome</th>
          <th>Preço</th>
          <th>Estoque</th>
          <th>Categoria</th>
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
  `;

  produtos.forEach(produto => {
    html += `
      <tr>
        <td>#${produto.id}</td>
        <td>${produto.nome}</td>
        <td>${formatarPreco(produto.preco)}</td>
        <td>${produto.estoque}</td>
        <td>${produto.categoria}</td>
        <td class="acoes">
          <button class="btn btn-edit"
            onclick="editarProduto(
              ${produto.id},
              '${escaparAspa(produto.nome)}',
              ${produto.preco},
              ${produto.estoque},
              '${escaparAspa(produto.categoria)}'
            )">
            ✏️ Editar
          </button>
          <button class="btn btn-danger"
            onclick="deletarProduto(${produto.id})">
            🗑 Deletar
          </button>
        </td>
      </tr>
    `;
  });

  html += '</tbody></table>';
  produtosList.innerHTML = html;
}

function editarProduto(id, nome, preco, estoque, categoria) {
  produtoEmEdicao = id;

  document.getElementById('nome').value = nome;
  document.getElementById('preco').value = preco;
  document.getElementById('estoque').value = estoque;
  document.getElementById('categoria').value = categoria;

  document.querySelector('.form-section h2').textContent = `Editando Produto #${id}`;
  document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });
}

async function buscarProdutos(tipo, valor) {
  const loadingMessage = document.getElementById('loadingMessage');
  const emptyMessage = document.getElementById('emptyMessage');
  const produtosList = document.getElementById('produtosList');

  loadingMessage.style.display = 'block';
  emptyMessage.style.display = 'none';
  produtosList.innerHTML = '';

  try {
    let url = '';
    if (tipo === 'nome') {
      url = `/produtos/nome/${encodeURIComponent(valor)}`;
    } else if (tipo === 'categoria') {
      url = `/produtos/categoria/${encodeURIComponent(valor)}`;
    } else if (tipo === 'id') {
      url = `/produtos/${valor}`;
    }

    const resposta = await fetch(url);
    if (!resposta.ok) throw new Error('Erro na busca');

    let produtos = await resposta.json();
    if (!Array.isArray(produtos)) {
      produtos = produtos ? [produtos] : [];
    }

    loadingMessage.style.display = 'none';

    if (produtos.length === 0) {
      emptyMessage.style.display = 'block';
      emptyMessage.textContent = 'Nenhum produto encontrado para essa busca.';
    } else {
      exibirTabela(produtos);
    }
  } catch (erro) {
    loadingMessage.style.display = 'none';
    emptyMessage.style.display = 'block';
    console.error('Erro na busca:', erro);
    mostrarMensagem('Erro ao buscar produtos.', 'erro');
  }
}

function filtrarProdutos() {
  const valor = document.getElementById('searchInput').value.trim();
  const tipo = document.getElementById('searchType').value;

  if (valor === '') {
    carregarProdutos();
  } else {
    buscarProdutos(tipo, valor);
  }
}


document.addEventListener('DOMContentLoaded', function () {
  carregarProdutos();

  document.getElementById('produtoForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const dados = {
      nome: document.getElementById('nome').value.trim(),
      preco: parseFloat(document.getElementById('preco').value),
      estoque: parseInt(document.getElementById('estoque').value),
      categoria: document.getElementById('categoria').value.trim()
    };

    if (produtoEmEdicao) {
      atualizarProduto(produtoEmEdicao, dados);
    } else {
      criarProduto(dados);
    }
  });

  document.getElementById('btnLimpar').addEventListener('click', limparFormulario);
  document.getElementById('btnRecarregar').addEventListener('click', carregarProdutos);
  document.getElementById('btnBuscar').addEventListener('click', filtrarProdutos);

  document.getElementById('searchInput').addEventListener('keyup', function (e) {
    if (e.key === 'Enter') filtrarProdutos();
  });

  document.getElementById('modalMessage').addEventListener('click', function (e) {
    if (e.target === this) fecharModal();
  });
});