// ======= FUNÇÃO PARA SCROLL SUAVE =======
function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
}

// ======= FUNÇÃO PARA RESULTADO DO QUIZ =======
function showQuizResult() {
  const form = document.getElementById('quizForm');
  const q1 = form.q1.value;
  const q2 = form.q2.value;
  const q3 = form.q3.value;
  const q4 = form.q4.value;

  let score = 0;
  [q1, q2, q3, q4].forEach(ans => {
    if(ans === "sim" || ans === "depois" || ans === "ambos") score += 1;
  });

  const resultDiv = document.getElementById('quizResult');
  let message = "";

  if(score >= 3) {
    message = "⚠️ Você provavelmente sofre de gastrite. O Chá CuraGastro pode ajudar!";
  } else if(score === 2) {
    message = "ℹ️ Atenção! Você apresenta alguns sinais de gastrite. O Chá CuraGastro pode prevenir.";
  } else {
    message = "✅ Ótimo! Você não apresenta sinais fortes de gastrite, mas o chá ajuda na prevenção.";
  }

  resultDiv.innerHTML = message;

  // Scroll para formulário de pedido automaticamente
  scrollToSection('order');
}

// ======= FUNÇÃO PARA ENVIAR PEDIDO VIA WHATSAPP =======
function sendOrder() {
  const name = document.getElementById('name').value.trim();
  const city = document.getElementById('city').value.trim();
  const phone = document.getElementById('phone').value.trim();

  if(!name || !city || !phone) {
    alert("Por favor, preencha todos os campos antes de enviar!");
    return;
  }

  // Mensagem personalizada
  const message = `Ai estão os meus dados de entrega, como vai funcionar a entrega do produto?\n\nNome: ${name}\nCidade: ${city}\nCelular: ${phone}`;

  // Número do WhatsApp (com código do país +258)
  const whatsappNumber = "258849666538";

  // Abrir WhatsApp Web ou app mobile
  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}
// Seleciona todos os links da navbar que apontam para uma seção
const navLinks = document.querySelectorAll('.site-nav a');

navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault(); // Evita o comportamento padrão do link

    const targetId = this.getAttribute('href').substring(1); // Pega o id da seção
    const targetSection = document.getElementById(targetId);

    if(targetSection) {
      // Scroll suave
      targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

