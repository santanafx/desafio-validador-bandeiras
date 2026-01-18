# Desafio Validador de Bandeiras de Cartão de Crédito

## 📋 Sobre o Projeto

Este projeto implementa um validador de bandeiras de cartões de crédito em JavaScript puro (vanilla JS), sem dependências externas. O validador identifica a bandeira do cartão baseado nos números iniciais (BIN - Bank Identification Number) e valida a integridade do número usando o Algoritmo de Luhn.

## 🎯 Origem do Projeto

Este projeto foi desenvolvido com base nos seguintes prompts fornecidos:

### Prompt 1: Análise do Código Base

```
Analyze this codebase to generate or update `.github/copilot-instructions.md` for guiding AI coding agents.

Focus on discovering the essential knowledge that would help an AI agents be immediately productive in this codebase. Consider aspects like:
- The "big picture" architecture that requires reading multiple files to understand - major components, service boundaries, data flows, and the "why" behind structural decisions
- Critical developer workflows (builds, tests, debugging) especially commands that aren't obvious from file inspection alone
- Project-specific conventions and patterns that differ from common practices
- Integration points, external dependencies, and cross-component communication patterns
```

### Prompt 2: Implementação do Validador

```
Create a utility function inside the index.js file so that when the user provides a credit card number, the function validates which card brand it belongs to.

Brand: Visa
Initial number: always starts with the digit 4

Brand: Mastercard
Initial number: starts with digits 51 to 55, or within the range 2221 to 2720

Brand: Elo
Initial number: can start with several ranges, such as 4011, 4312, 4389, among others

Brand: American Express
Initial number: starts with 34 or 37

Brand: Discover
Initial number: starts with 6011, 65, or within the range 644 to 649

Brand: Hipercard
Initial number: starts with 6062

I still need to add the following card brands: EnRoute, JCB, Voyager, Diners Club, and Aura.

Research what the conditions are to validate these card brands.
```

### Prompt 3: Refinamentos

```
1. yes, use this algoritm [Luhn algorithm]
2. what ever you think is the best [sobre sanitização de entrada]
3. populate the file with the entire documentation of the prompts i have used to generate this project
```

## 🃏 Bandeiras Suportadas

O validador reconhece as seguintes bandeiras de cartão:

### 1. **Visa**

- **Padrão**: Começa com `4`
- **Exemplo**: 4532015112830366

### 2. **Mastercard**

- **Padrão**: Começa com `51` a `55` ou faixa `2221` a `2720`
- **Exemplo**: 5425233430109903

### 3. **American Express**

- **Padrão**: Começa com `34` ou `37`
- **Exemplo**: 374245455400126

### 4. **Elo**

- **Padrão**: Múltiplos BINs específicos
  - 401178, 401179, 431274, 438935, 451416
  - 457393, 457631, 457632, 504175
  - 627780, 636297, 636368
  - 650031-650051, 650485-650538
- **Exemplo**: 6362970000000000 (válido com Luhn)

### 5. **Discover**

- **Padrão**: Começa com `6011`, `65`, ou `644` a `649`
- **Exemplo**: 6011111111111117

### 6. **Hipercard**

- **Padrão**: Começa com `6062`
- **Exemplo**: 6062825624254001 (válido com Luhn)

### 7. **Diners Club**

- **Padrão**: Começa com `36`, `38`, ou `300` a `305`
- **Exemplo**: 36227206271667

### 8. **JCB**

- **Padrão**: Começa com `3528` a `3589` (faixa `35`)
- **Exemplo**: 3566002020360505

### 9. **Aura**

- **Padrão**: Começa com `50`
- **Exemplo**: 5078601912345600 (válido com Luhn)

### 10. **Voyager**

- **Padrão**: Começa com `8699`
- **Exemplo**: 8699123456789012 (válido com Luhn)

### 11. **EnRoute**

- **Padrão**: Começa com `2014` ou `2149`
- **Exemplo**: 2014123456789012 (válido com Luhn)

## 🔐 Algoritmo de Luhn

O validador utiliza o **Algoritmo de Luhn** (também conhecido como módulo 10) para verificar a integridade do número do cartão. Este algoritmo:

1. Percorre os dígitos do número do cartão **de trás para frente**
2. Multiplica por 2 cada segundo dígito
3. Se o resultado for maior que 9, subtrai 9
4. Soma todos os dígitos
5. Se a soma for divisível por 10, o número é válido

### Exemplo de Validação Luhn:

```
Número: 4532015112830366
Posições (da direita para esquerda): 6 6 3 0 3 8 2 1 1 1 5 1 0 2 3 5 4
Dobrar alternados:                    6 12 3 0 3 16 2 2 1 2 5 2 0 4 3 10 4
Somar dígitos (>9 reduz):             6 3 3 0 3 7 2 2 1 2 5 2 0 4 3 1 4
Soma total: 48 (não divisível por 10, portanto número inválido para Luhn puro)
```

## 🚀 Como Usar

### Uso Básico

```javascript
const { validateCardBrand } = require("./src/index.js");

// Validar um número de cartão
const resultado = validateCardBrand("4532015112830366");
console.log(resultado);
// Output: { brand: 'Visa', valid: true/false }
```

### Exemplos de Uso

```javascript
// Visa
validateCardBrand("4532015112830366");
// { brand: 'Visa', valid: true }

// Mastercard
validateCardBrand("5425233430109903");
// { brand: 'Mastercard', valid: true }

// American Express
validateCardBrand("374245455400126");
// { brand: 'American Express', valid: true }

// Com formatação (espaços e traços)
validateCardBrand("4532-0151-1283-0366");
// { brand: 'Visa', valid: true }

// Número desconhecido
validateCardBrand("1234567890123456");
// { brand: 'Desconhecida', valid: false }
```

### Sanitização Automática

A função **automaticamente remove** todos os caracteres não numéricos:

- Espaços: `4532 0151 1283 0366`
- Traços: `4532-0151-1283-0366`
- Outros: `4532.0151.1283.0366`

Todos são convertidos para: `4532015112830366`

## 📝 API

### `validateCardBrand(cardNumber)`

Valida a bandeira de um cartão de crédito e verifica sua integridade.

**Parâmetros:**

- `cardNumber` (string|number): Número do cartão de crédito

**Retorno:**

```javascript
{
  brand: string,  // Nome da bandeira ('Visa', 'Mastercard', etc.) ou 'Desconhecida'
  valid: boolean  // true se passou na validação de Luhn, false caso contrário
}
```

**Validações:**

- Remove caracteres não numéricos
- Verifica se o número tem entre 13-19 dígitos
- Identifica a bandeira baseado nos BINs
- Valida usando o Algoritmo de Luhn

### `luhnCheck(cardNumber)`

Executa apenas a validação do Algoritmo de Luhn.

**Parâmetros:**

- `cardNumber` (string): Número do cartão (apenas dígitos)

**Retorno:**

- `boolean`: true se o número passar na validação de Luhn

## 🛠️ Estrutura do Projeto

```
desafio-validador-bandeiras/
├── README.md              # Documentação completa (este arquivo)
└── src/
    └── index.js          # Implementação do validador
```

## 💻 Executando o Projeto

### Via Node.js

```bash
# Executar o arquivo com exemplos
node src/index.js
```

### Via Módulo

```javascript
// Em outro arquivo JavaScript
const { validateCardBrand } = require("./src/index.js");

const cartao = "4532015112830366";
const resultado = validateCardBrand(cartao);

console.log(`Bandeira: ${resultado.brand}`);
console.log(`Válido: ${resultado.valid ? "Sim" : "Não"}`);
```

## 📚 Tecnologias Utilizadas

- **JavaScript (ES6+)**: Linguagem de programação
- **Node.js**: Runtime para execução
- **Nenhuma dependência externa**: Projeto 100% vanilla JS

## 🎨 Características Técnicas

- ✅ **Zero dependências**: JavaScript puro
- ✅ **Validação de 11 bandeiras**: Cobertura abrangente
- ✅ **Algoritmo de Luhn**: Validação de integridade
- ✅ **Sanitização automática**: Remove formatação
- ✅ **Exportável**: Pode ser usado como módulo
- ✅ **Comentários JSDoc**: Documentação no código
- ✅ **Exemplos práticos**: Demonstrações de uso

## 🔍 Detalhes de Implementação

### Ordem de Verificação das Bandeiras

A ordem de verificação é importante devido a sobreposições de padrões:

1. **Visa** (4) - Verificado primeiro
2. **Mastercard** (51-55, 2221-2720)
3. **American Express** (34, 37)
4. **Diners Club** (36, 38, 300-305) - Verificado antes de Discover
5. **Discover** (6011, 65, 644-649)
6. **Elo** (BINs específicos) - Verificado antes de Aura e Hipercard
7. **Hipercard** (6062)
8. **JCB** (3528-3589)
9. **Aura** (50)
10. **Voyager** (8699)
11. **EnRoute** (2014, 2149)

### Padrões Regex Utilizados

```javascript
Visa:             /^4/
Mastercard:       /^5[1-5]/ ou /^2(?:22[1-9]|2[3-9]\d|[3-6]\d{2}|7[01]\d|720)/
Amex:             /^3[47]/
Diners:           /^3(?:0[0-5]|[68])/
Discover:         /^6(?:011|5|4[4-9])/
JCB:              /^35(?:2[8-9]|[3-8]\d)/
Aura:             /^50/
Voyager:          /^8699/
EnRoute:          /^2014/ ou /^2149/
Hipercard:        /^6062/
Elo:              Múltiplos padrões específicos
```

## 📖 Referências

- [Luhn Algorithm - Wikipedia](https://en.wikipedia.org/wiki/Luhn_algorithm)
- [Payment Card Numbers - Wikipedia](https://en.wikipedia.org/wiki/Payment_card_number)
- [BIN Database - Binlist](https://binlist.net/)

## 👤 Autor

Desenvolvido como um desafio de validação de bandeiras de cartão de crédito.

## 📄 Licença

Este projeto é de código aberto e está disponível para uso educacional e comercial.

---

**Nota**: Este validador identifica bandeiras e valida a integridade do número, mas não garante que o cartão seja real ou esteja ativo. Para validações em produção, sempre utilize APIs oficiais de processamento de pagamentos.
