function carregarDados() {
  const ul = document.getElementById('lista-tela');
  let lista = JSON.parse(localStorage.getItem('bancoUsuarios')) || [];

  ul.innerHTML = '';

  lista.forEach(function(usuario, index) {
    ul.innerHTML += `
      <li>
        <span><strong>${usuario.nome}</strong> — ${usuario.email}</span>
        <button class="btn-editar" onclick="editar(${index})">Editar</button>
        <button class="btn-excluir" onclick="deletar(${index})">Excluir</button>
      </li>
    `;
  });
}

function deletar(index) {
  if (confirm("Tem certeza que deseja apagar?")) {
    let lista = JSON.parse(localStorage.getItem('bancoUsuarios'));
    lista.splice(index, 1);
    localStorage.setItem('bancoUsuarios', JSON.stringify(lista));
    carregarDados();
  }
}

function editar(index) {
  let lista = JSON.parse(localStorage.getItem('bancoUsuarios'));

  const novoNome = prompt("Novo nome:", lista[index].nome);
  if (novoNome === null) return;

  const novoEmail = prompt("Novo e-mail:", lista[index].email);
  if (novoEmail === null) return;

  lista[index].nome = novoNome;
  lista[index].email = novoEmail;

  localStorage.setItem('bancoUsuarios', JSON.stringify(lista));
  carregarDados();
}

carregarDados();