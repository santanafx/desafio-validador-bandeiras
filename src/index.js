/**
 * Valida o dígito verificador de um cartão de crédito usando o Algoritmo de Luhn
 * @param {string} cardNumber - Número do cartão (apenas dígitos)
 * @returns {boolean} - true se o número passar na validação de Luhn
 */
function luhnCheck(cardNumber) {
  let sum = 0;
  let isEven = false;

  // Percorre o número do cartão de trás para frente
  for (let i = cardNumber.length - 1; i >= 0; i--) {
    let digit = parseInt(cardNumber[i]);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

/**
 * Valida a bandeira de um cartão de crédito
 * @param {string} cardNumber - Número do cartão de crédito
 * @returns {Object} - Objeto contendo a bandeira e se o cartão é válido
 * @property {string} brand - Nome da bandeira do cartão
 * @property {boolean} valid - Se o cartão passou na validação de Luhn
 */
function validateCardBrand(cardNumber) {
  // Remove todos os caracteres não numéricos (espaços, traços, etc.)
  const cleanNumber = cardNumber.toString().replace(/\D/g, '');

  // Verifica se o número tem tamanho válido (13-19 dígitos)
  if (cleanNumber.length < 13 || cleanNumber.length > 19) {
    return { brand: 'Desconhecida', valid: false };
  }

  // Valida usando o Algoritmo de Luhn
  const isValidLuhn = luhnCheck(cleanNumber);

  // Define os padrões de validação para cada bandeira
  let brand = 'Desconhecida';

  // Visa: começa com 4
  if (/^4/.test(cleanNumber)) {
    brand = 'Visa';
  }
  // Mastercard: começa com 51-55 ou 2221-2720
  else if (/^5[1-5]/.test(cleanNumber) || /^2(?:22[1-9]|2[3-9]\d|[3-6]\d{2}|7[01]\d|720)/.test(cleanNumber)) {
    brand = 'Mastercard';
  }
  // American Express: começa com 34 ou 37
  else if (/^3[47]/.test(cleanNumber)) {
    brand = 'American Express';
  }
  // Diners Club: começa com 36, 38, ou 300-305
  else if (/^3(?:0[0-5]|[68])/.test(cleanNumber)) {
    brand = 'Diners Club';
  }
  // Discover: começa com 6011, 65, ou 644-649
  else if (/^6(?:011|5|4[4-9])/.test(cleanNumber)) {
    brand = 'Discover';
  }
  // Elo: múltiplos BINs
  else if (
    /^401178/.test(cleanNumber) ||
    /^401179/.test(cleanNumber) ||
    /^431274/.test(cleanNumber) ||
    /^438935/.test(cleanNumber) ||
    /^451416/.test(cleanNumber) ||
    /^457393/.test(cleanNumber) ||
    /^457631/.test(cleanNumber) ||
    /^457632/.test(cleanNumber) ||
    /^504175/.test(cleanNumber) ||
    /^627780/.test(cleanNumber) ||
    /^636297/.test(cleanNumber) ||
    /^636368/.test(cleanNumber) ||
    /^65003[1-9]/.test(cleanNumber) ||
    /^6500[4-5]\d/.test(cleanNumber) ||
    /^65048[5-9]/.test(cleanNumber) ||
    /^6504[9]\d/.test(cleanNumber) ||
    /^65050/.test(cleanNumber) ||
    /^6505[1-3]\d/.test(cleanNumber)
  ) {
    brand = 'Elo';
  }
  // Hipercard: começa com 6062
  else if (/^6062/.test(cleanNumber)) {
    brand = 'Hipercard';
  }
  // JCB: começa com 3528-3589 (ou seja, 35)
  else if (/^35(?:2[8-9]|[3-8]\d)/.test(cleanNumber)) {
    brand = 'JCB';
  }
  // Aura: começa com 50
  else if (/^50/.test(cleanNumber)) {
    brand = 'Aura';
  }
  // Voyager: começa com 8699
  else if (/^8699/.test(cleanNumber)) {
    brand = 'Voyager';
  }
  // EnRoute: começa com 2014 ou 2149
  else if (/^2014/.test(cleanNumber) || /^2149/.test(cleanNumber)) {
    brand = 'EnRoute';
  }

  return {
    brand: brand,
    valid: isValidLuhn
  };
}

// Exemplos de uso
console.log('\n=== Exemplos de Validação de Cartões ===\n');

// Visa
console.log('Visa:', validateCardBrand('4532015112830366'));

// Mastercard
console.log('Mastercard:', validateCardBrand('5425233430109903'));

// American Express
console.log('American Express:', validateCardBrand('374245455400126'));

// Discover
console.log('Discover:', validateCardBrand('6011111111111117'));

// Diners Club
console.log('Diners Club:', validateCardBrand('36227206271667'));

// JCB
console.log('JCB:', validateCardBrand('3566002020360505'));

// Teste com número inválido
console.log('Número inválido:', validateCardBrand('1234567890123456'));

// Teste com número contendo espaços e traços
console.log('Com formatação:', validateCardBrand('4532-0151-1283-0366'));

// Exporta a função para uso em outros módulos
module.exports = { validateCardBrand, luhnCheck };
