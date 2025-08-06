# Cadastro - Meu Consultório

---

## Descrição

Este projeto é um formulário de cadastro responsivo e estilizado para um sistema de gerenciamento de consultórios. Utiliza o framework **Bootstrap 5** para garantir layout moderno e responsivo, a biblioteca **AOS** para animações suaves e o **Inputmask** para aplicar máscaras em campos de entrada, facilitando a validação de dados como CPF e número do conselho.

---

## Tecnologias Utilizadas

- [Bootstrap 5.3](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [AOS - Animate On Scroll](https://michalsnik.github.io/aos/)
- [Inputmask](https://github.com/RobinHerbots/Inputmask)
- HTML5, CSS3 e JavaScript

---

## Funcionalidades

- **Layout Responsivo:** Utiliza o grid system do Bootstrap para adaptar-se a diferentes tamanhos de tela, mantendo usabilidade em dispositivos móveis.
- **Validação de Formulário:** Integra a validação nativa do Bootstrap com feedback visual, impedindo o envio de dados incompletos ou inválidos.
- **Máscaras de Input:** Campos de CPF e Número do Conselho possuem máscaras que orientam o usuário e evitam erros de digitação.
- **Animações:** Elementos ganham efeitos de fade ao entrar na tela, proporcionando uma experiência visual agradável.

---

## Estrutura do Formulário

| Campo               | Tipo             | Máscara / Validação            | Descrição                              |
|---------------------|------------------|-------------------------------|--------------------------------------|
| Nome                | Texto            | Obrigatório                   | Nome completo do usuário              |
| CPF                 | Texto            | `999.999.999-99`              | Cadastro de Pessoa Física             |
| E-mail              | Email            | Obrigatório e formato email   | Endereço de email válido              |
| Senha               | Password         | Obrigatório                   | Senha para acesso                     |
| Sigla do Conselho   | Select           | Obrigatório                   | CRM, CRO, CRP, COREN, etc             |
| UF                  | Select           | Obrigatório                   | Unidade Federativa do Conselho        |
| Número do Conselho   | Texto            | `99999999`                    | Número de registro no conselho        |
| Especialidade       | Texto            | Obrigatório                   | Especialidade profissional            |

---

## Demonstração do Código

```html
<form class="needs-validation w-100" novalidate action="processa.php" method="POST">
  <div class="row g-2">
    <div class="col-md-6">
      <label class="form-label">Nome</label>
      <input type="text" class="form-control form-control-sm" name="nome" placeholder="Informe seu nome completo" required>
    </div>
    <div class="col-md-6">
      <label class="form-label">CPF</label>
      <input type="text" class="form-control form-control-sm" name="cpf" id="cpf" placeholder="000.000.000-00" required>
    </div>
    <!-- demais campos... -->
  </div>
  <button type="submit" class="btn btn-primary btn-sm w-100 mt-4">Cadastrar</button>
</form>
