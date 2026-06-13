/**
 * Lógica principal da aplicação de busca de CEP
 * Gerencia a interação com o usuário e coordena chamadas à API
 */

import { fetchAddressByCEP, fetchCEPsByAddress } from './api/viacep.js';
import {
  validateCEP,
  onlyNumbers,
  formatCEP,
  isEmpty,
} from './utils/validators.js';

// Elementos do DOM
const cepInput = document.getElementById('cepInput');
const searchButton = document.getElementById('searchButton');
const resultContainer = document.getElementById('resultContainer');
const errorContainer = document.getElementById('errorContainer');
const loadingSpinner = document.getElementById('loadingSpinner');

/**
 * Inicializa os event listeners da aplicação
 */
function initEventListeners() {
  if (searchButton) {
    searchButton.addEventListener('click', handleSearch);
  }

  if (cepInput) {
    cepInput.addEventListener('keypress', (event) => {
      if (event.key === 'Enter') {
        handleSearch();
      }
    });

    // Formata o CEP conforme o usuário digita
    cepInput.addEventListener('input', (event) => {
      event.target.value = formatCEP(event.target.value);
    });
  }
}

/**
 * Limpa as mensagens de erro e resultado
 */
function clearMessages() {
  if (resultContainer) {
    resultContainer.innerHTML = '';
    resultContainer.style.display = 'none';
  }
  if (errorContainer) {
    errorContainer.innerHTML = '';
    errorContainer.style.display = 'none';
  }
}

/**
 * Exibe uma mensagem de erro
 * @param {string} message - Mensagem de erro a ser exibida
 */
function showError(message) {
  if (errorContainer) {
    errorContainer.innerHTML = `<p>${message}</p>`;
    errorContainer.style.display = 'block';
  }
}

/**
 * Exibe um resultado de busca
 * @param {Object} data - Dados do endereço retornados pela API
 */
function displayResult(data) {
  if (resultContainer) {
    const html = `
      <div class="result-item">
        <p><strong>CEP:</strong> ${data.cep}</p>
        <p><strong>Logradouro:</strong> ${data.logradouro}</p>
        <p><strong>Bairro:</strong> ${data.bairro}</p>
        <p><strong>Cidade:</strong> ${data.localidade}</p>
        <p><strong>Estado:</strong> ${data.uf}</p>
        <p><strong>Complemento:</strong> ${data.complemento || 'N/A'}</p>
      </div>
    `;
    resultContainer.innerHTML = html;
    resultContainer.style.display = 'block';
  }
}

/**
 * Mostra o spinner de carregamento
 */
function showLoading() {
  if (loadingSpinner) {
    loadingSpinner.style.display = 'block';
  }
}

/**
 * Oculta o spinner de carregamento
 */
function hideLoading() {
  if (loadingSpinner) {
    loadingSpinner.style.display = 'none';
  }
}

/**
 * Trata o evento de busca de CEP
 */
async function handleSearch() {
  if (!cepInput) return;

  const cepValue = onlyNumbers(cepInput.value);

  clearMessages();

  // Validação do CEP
  if (isEmpty(cepValue)) {
    showError('Por favor, digite um CEP');
    return;
  }

  if (!validateCEP(cepValue)) {
    showError('CEP inválido. Digite 8 dígitos numéricos');
    return;
  }

  // Inicia a busca
  showLoading();

  try {
    const addressData = await fetchAddressByCEP(cepValue);
    displayResult(addressData);
  } catch (error) {
    showError(error.message);
  } finally {
    hideLoading();
  }
}

/**
 * Inicializa a aplicação quando o DOM está pronto
 */
document.addEventListener('DOMContentLoaded', () => {
  initEventListeners();
  console.log('Aplicação de busca de CEP iniciada');
});

// Exporta funções para testes ou uso externo (opcional)
export {
  handleSearch,
  displayResult,
  showError,
  clearMessages,
};
