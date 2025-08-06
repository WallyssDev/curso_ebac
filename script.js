// Inicia animações AOS
AOS.init();

// Validação do formulário Bootstrap
(() => {
  'use strict';
  const forms = document.querySelectorAll('.needs-validation');
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    }, false);
  });
})();

// Máscaras com Inputmask
window.addEventListener('DOMContentLoaded', () => {
  Inputmask({"mask": "999.999.999-99"}).mask(document.getElementById("cpf"));
  Inputmask({"mask": "99999999"}).mask(document.getElementById("numeroConselho"));
});
