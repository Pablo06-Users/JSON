const btnSalvar = document.getElementById('btn-salvar');

btnSalvar.addEventListener('click', function() {
  const inputNome = document.getElementById('nome').value;
  const inputEmail = document.getElementById('email').value;

  const novoUsuario = { nome: inputNome, email: inputEmail };

  let lista = JSON.parse(localStorage.getItem('bancoUsuarios')) || [];

  lista.push(novoUsuario);

  localStorage.setItem('bancoUsuarios', JSON.stringify(lista));

  alert("Usuário salvo com sucesso!");

  document.getElementById('nome').value = '';
  document.getElementById('email').value = '';
});