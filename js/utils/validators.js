/**
 * Utilitários de validação
 * Centraliza todas as funções de validação da aplicação
 */

/**
 * Valida se um CEP está no formato correto (8 dígitos numéricos)
 * @param {string} cep - CEP a ser validado
 * @returns {boolean} true se o CEP é válido, false caso contrário
 */
export function validateCEP(cep) {
  const cepPattern = /^\d{8}$/;
  return cepPattern.test(cep);
}

/**
 * Remove caracteres não numéricos de uma string
 * @param {string} value - String a ser limpa
 * @returns {string} String contendo apenas dígitos
 */
export function onlyNumbers(value) {
  return value.replace(/\D/g, '');
}

/**
 * Formata um CEP no padrão XXXXX-XXX
 * @param {string} cep - CEP sem formatação
 * @returns {string} CEP formatado
 */
export function formatCEP(cep) {
  const cleanCep = onlyNumbers(cep);
  if (cleanCep.length === 8) {
    return `${cleanCep.slice(0, 5)}-${cleanCep.slice(5)}`;
  }
  return cep;
}

/**
 * Valida se um campo de entrada está vazio
 * @param {string} value - Valor a ser verificado
 * @returns {boolean} true se vazio, false caso contrário
 */
export function isEmpty(value) {
  return value.trim() === '';
}
