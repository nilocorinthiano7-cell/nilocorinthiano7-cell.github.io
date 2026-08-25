/* =============================================================
   script.js
   Todas as interações do site: tema claro/escuro, menu mobile
   e validação/envio simulado do formulário de contato.
   Nenhuma biblioteca externa é usada (JavaScript puro).
============================================================= */

/* -------------------------------------------------------------
   1) TEMA CLARO / ESCURO
   Alterna o atributo data-theme na tag <html> e guarda a
   preferência do usuário no localStorage para persistir entre
   visitas.
---------------------------------------------------------------*/
(function temaClaroEscuro() {
  const html = document.documentElement;
  const botao = document.getElementById('themeToggle');
  const iconeSol = document.getElementById('iconSun');
  const iconeLua = document.getElementById('iconMoon');

  // Recupera o tema salvo (se existir); caso contrário mantém o padrão escuro
  const temaSalvo = localStorage.getItem('tema');
  if (temaSalvo) {
    html.setAttribute('data-theme', temaSalvo);
  }

  function atualizarIcone() {
    const temaAtual = html.getAttribute('data-theme');
    // No tema escuro mostramos o ícone de sol (ação: mudar para claro) e vice-versa
    iconeSol.hidden = temaAtual === 'light';
    iconeLua.hidden = temaAtual !== 'light';
  }

  botao.addEventListener('click', function () {
    const temaAtual = html.getAttribute('data-theme');
    const novoTema = temaAtual === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', novoTema);
    localStorage.setItem('tema', novoTema);
    atualizarIcone();
  });

  atualizarIcone();
})();

/* -------------------------------------------------------------
   2) MENU RESPONSIVO (mobile)
   Mostra/esconde a navegação em telas pequenas ao clicar no
   ícone de "hambúrguer".
---------------------------------------------------------------*/
(function menuMobile() {
  const botaoMenu = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');

  botaoMenu.addEventListener('click', function () {
    const aberto = nav.classList.toggle('is-open');
    botaoMenu.setAttribute('aria-expanded', String(aberto));
  });

  // Fecha o menu automaticamente ao clicar em um link (melhora a navegação no celular)
  nav.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('is-open');
      botaoMenu.setAttribute('aria-expanded', 'false');
    });
  });
})();

/* -------------------------------------------------------------
   3) FORMULÁRIO DE CONTATO
   Valida nome, e-mail e mensagem antes do "envio". Como não há
   backend, o envio é simulado: limpamos os campos e exibimos
   uma mensagem de confirmação em um modal.
---------------------------------------------------------------*/
(function formularioContato() {
  const form = document.getElementById('contactForm');
  const campoNome = document.getElementById('nome');
  const campoEmail = document.getElementById('email');
  const campoMensagem = document.getElementById('mensagem');

  const erroNome = document.getElementById('erroNome');
  const erroEmail = document.getElementById('erroEmail');
  const erroMensagem = document.getElementById('erroMensagem');

  // Expressão regular simples para validar o formato "usuario@dominio.com"
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function marcarInvalido(campo, mensagemErro, elementoErro) {
    campo.closest('.field').classList.add('invalid');
    elementoErro.textContent = mensagemErro;
  }

  function marcarValido(campo, elementoErro) {
    campo.closest('.field').classList.remove('invalid');
    elementoErro.textContent = '';
  }

  function validarFormulario() {
    let valido = true;

    // Nome: não pode estar vazio
    if (campoNome.value.trim() === '') {
      marcarInvalido(campoNome, 'Informe seu nome.', erroNome);
      valido = false;
    } else {
      marcarValido(campoNome, erroNome);
    }

    // E-mail: não pode estar vazio e precisa ter um formato válido
    if (campoEmail.value.trim() === '') {
      marcarInvalido(campoEmail, 'Informe seu e-mail.', erroEmail);
      valido = false;
    } else if (!regexEmail.test(campoEmail.value.trim())) {
      marcarInvalido(campoEmail, 'Informe um e-mail válido (ex: usuario@dominio.com).', erroEmail);
      valido = false;
    } else {
      marcarValido(campoEmail, erroEmail);
    }

    // Mensagem: não pode estar vazia
    if (campoMensagem.value.trim() === '') {
      marcarInvalido(campoMensagem, 'Escreva uma mensagem.', erroMensagem);
      valido = false;
    } else {
      marcarValido(campoMensagem, erroMensagem);
    }

    return valido;
  }

  form.addEventListener('submit', function (evento) {
    evento.preventDefault(); // impede o recarregamento da página

    if (!validarFormulario()) {
      return; // interrompe o envio se algum campo estiver inválido
    }

    // Simulação de envio: não existe backend, então apenas
    // limpamos o formulário e exibimos a confirmação.
    form.reset();
    abrirModal();
  });
})();

/* -------------------------------------------------------------
   4) MODAL DE CONFIRMAÇÃO
   Funções auxiliares para abrir/fechar a caixa de mensagem
   "Mensagem enviada com sucesso!".
---------------------------------------------------------------*/
const modalOverlay = document.getElementById('modalOverlay');
const modalFechar = document.getElementById('modalFechar');

function abrirModal() {
  modalOverlay.classList.add('is-open');
}
function fecharModal() {
  modalOverlay.classList.remove('is-open');
}

modalFechar.addEventListener('click', fecharModal);
// Fecha também ao clicar fora da caixa de mensagem
modalOverlay.addEventListener('click', function (evento) {
  if (evento.target === modalOverlay) fecharModal();
});

/* -------------------------------------------------------------
   5) ANO ATUAL NO RODAPÉ
---------------------------------------------------------------*/
document.getElementById('anoAtual').textContent = new Date().getFullYear();
