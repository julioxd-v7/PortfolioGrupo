// js/script.js
// Preenche ano atual no footer
document.getElementById('anoAtual').textContent = new Date().getFullYear();

// Atualiza modal com dados do botão do card
var detailModal = document.getElementById('detailModal');
detailModal.addEventListener('show.bs.modal', function (event) {
  var button = event.relatedTarget;
  var title = button.getAttribute('data-title') || 'Detalhe';
  var body = button.getAttribute('data-body') || 'Descrição';
  detailModal.querySelector('.modal-title').textContent = title;
  detailModal.querySelector('#modalBody').textContent = body;
});

