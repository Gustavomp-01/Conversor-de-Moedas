# 💰 Conversor de Moedas — Chiconversor

Um conversor de moedas desenvolvido em **React + Vite**, que consome uma API de cotações em tempo real para converter valores entre diferentes moedas do mundo.

🔗 **Acesse o projeto online:** [conversor-de-moedas-gold-ten.vercel.app](https://conversor-de-moedas-gold-ten.vercel.app/)

---

## 📋 Sobre o projeto

Este projeto foi desenvolvido como exercício de aprendizado em React, com foco em:

- Consumo de APIs externas com `fetch`
- Gerenciamento de estado com os hooks `useState` e `useEffect`
- Renderização dinâmica de listas (`.map()`)
- Formatação de valores monetários no padrão brasileiro

O usuário digita um valor, escolhe a moeda de origem e a de destino, e o sistema retorna o valor convertido com base nas cotações atuais.

---

## 🚀 Tecnologias utilizadas

- **React** — biblioteca para construção da interface
- **Vite** — ferramenta de build e ambiente de desenvolvimento
- **JavaScript (ES6+)**
- **CSS** — estilização da interface
- **[react-currency-input-field](https://www.npmjs.com/package/react-currency-input-field)** — máscara de formatação monetária no input
- **[fawazahmed0/currency-api](https://github.com/fawazahmed0/exchange-api)** — API gratuita de cotações via jsDelivr

---

## ⚙️ Funcionalidades

- ✅ Input com máscara de moeda (formato brasileiro)
- ✅ Seleção dinâmica de moedas (lista carregada direto da API)
- ✅ Conversão entre quaisquer moedas disponíveis
- ✅ Resultado formatado com separador de milhar e casas decimais

---

## 💻 Como rodar localmente

Clone o repositório e instale as dependências:

```bash
# Clonar o projeto
git clone https://github.com/Gustavomp-01/Conversor-de-Moedas.git

# Entrar na pasta
cd Conversor-de-Moedas

# Instalar as dependências
npm install

# Rodar o projeto em modo de desenvolvimento
npm run dev
```

O projeto ficará disponível em `http://localhost:5173`.

---

## 🌐 API utilizada

As cotações são obtidas a partir da **fawazahmed0/currency-api**, gratuita e sem necessidade de chave de acesso:

```
https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies.json
```

---

## 📦 Deploy

O deploy foi feito na **[Vercel](https://vercel.com/)**, com publicação automática a cada novo `push` na branch `main`.

---

## 👤 Autor

Desenvolvido por **Gustavo** 🚀