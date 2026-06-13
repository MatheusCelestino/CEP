/**
 * Módulo de integração com a API ViaCEP
 * Centraliza todas as chamadas à API de busca de CEP
 */

const VIACEP_API_URL = 'https://viacep.com.br/ws';

/**
 * Busca informações de endereço por CEP
 * @param {string} cep - CEP sem formatação (8 dígitos)
 * @returns {Promise<Object>} Promisse que resolve com os dados do endereço ou rejeita com erro
 * @throws {Error} Lança erro em caso de falha na requisição ou CEP não encontrado
 */
export async function fetchAddressByCEP(cep) {
  try {
    const response = await fetch(`${VIACEP_API_URL}/${cep}/json/`);

    if (!response.ok) {
      throw new Error(`Erro na requisição: ${response.status}`);
    }

    const data = await response.json();

    if (data.erro) {
      throw new Error('CEP não encontrado');
    }

    return data;
  } catch (error) {
    throw new Error(`Erro ao buscar CEP: ${error.message}`);
  }
}

/**
 * Busca uma lista de CEPs por endereço (logradouro, cidade, estado)
 * @param {string} logradouro - Nome da rua/avenida
 * @param {string} cidade - Nome da cidade
 * @param {string} uf - Sigla do estado (2 letras)
 * @returns {Promise<Array>} Promisse que resolve com a lista de CEPs encontrados
 */
export async function fetchCEPsByAddress(logradouro, cidade, uf) {
  try {
    const response = await fetch(
      `${VIACEP_API_URL}/${uf}/${cidade}/${logradouro}/json/`
    );

    if (!response.ok) {
      throw new Error(`Erro na requisição: ${response.status}`);
    }

    const data = await response.json();

    if (data.erro) {
      throw new Error('Nenhum resultado encontrado');
    }

    return Array.isArray(data) ? data : [];
  } catch (error) {
    throw new Error(`Erro ao buscar CEP: ${error.message}`);
  }
}
