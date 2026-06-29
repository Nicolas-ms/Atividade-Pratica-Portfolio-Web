// =============================================
// 1. MENU RESPONSIVO (aparece/desaparece)
// =============================================
// Seleciona o botão de menu e a lista de navegação
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

// Quando o botão for clicado, mostra ou esconde o menu
menuToggle.addEventListener('click', function () {
  navMenu.classList.toggle('mostrar');
});

// Fecha o menu ao clicar em qualquer link (em mobile)
document.querySelectorAll('#nav-menu a').forEach(function (link) {
  link.addEventListener('click', function () {
    navMenu.classList.remove('mostrar');
  });
});

// =============================================
// 2. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
// =============================================
const form = document.getElementById('form-contato');
const feedback = document.getElementById('mensagem-feedback');

form.addEventListener('submit', function (event) {
  event.preventDefault(); // Impede o envio padrão do formulário

  // Pega os valores dos campos
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  // Limpa mensagens de feedback anteriores
  feedback.textContent = '';
  feedback.style.color = '';

  // Validação: campos vazios
  if (nome === '' || email === '' || mensagem === '') {
    feedback.textContent = 'Por favor, preencha todos os campos.';
    feedback.style.color = '#d32f2f'; // Vermelho para erro
    return;
  }

  // Validação: formato do e-mail (expressão regular simples)
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) {
    feedback.textContent = 'Por favor, insira um e-mail válido (ex: usuario@dominio.com).';
    feedback.style.color = '#d32f2f';
    return;
  }

  // Se passou por todas as validações, exibe sucesso e limpa o formulário
  feedback.textContent = 'Mensagem enviada com sucesso!';
  feedback.style.color = '#2e7d32'; // Verde para sucesso
  form.reset(); // Limpa todos os campos do formulário
});

// =============================================
// 3. ALTERNAR TEMA (claro/escuro)
// =============================================
const botaoTema = document.getElementById('toggle-tema');

botaoTema.addEventListener('click', function () {
  // Alterna a classe 'dark-mode' no body
  document.body.classList.toggle('dark-mode');

  // Muda o ícone do botão conforme o tema ativo
  if (document.body.classList.contains('dark-mode')) {
    botaoTema.textContent = '\u2600'; // Símbolo de sol (tema escuro -> clicar volta pro claro)
  } else {
    botaoTema.textContent = '\u263E'; // Símbolo de lua (tema claro -> clicar vai pro escuro)
  }
});
