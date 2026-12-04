# 📄 Sistema de Consulta e Visualização de Faturas

Solução ponta a ponta (*Full Stack*) para consulta e gerenciamento visual de faturas de clientes. O projeto é composto por uma **API Mock** desenvolvida em Node.js e um **aplicativo Android nativo** desenvolvido em Kotlin com Jetpack Compose.

> **Desenvolvido por:** Livia Karoliny

---

## 📋 Visão Geral

O objetivo deste projeto é simular o fluxo real de consulta financeira de um cliente:
1. Identificação e validação de dados na tela inicial (via **CPF** ou **Código do Cliente**).
2. Consumo de dados via API REST.
3. Listagem resumida de faturas com cálculo dinâmico de status e seleção múltipla.
4. Exibição detalhada dos documentos selecionados.

---

## 🛠️ Tecnologias Utilizadas

### Backend (API Mock)
* **Node.js** & **Express.js** — Criação do servidor e gerenciamento de rotas HTTP.
* **JSON** — Base de dados estática (*mock*) simulando registros de faturas.

### Frontend Mobile (Android)
* **Kotlin** — Linguagem principal.
* **Jetpack Compose** — Construção da interface declarativa.
* **Arquitetura MVVM** — Separação de responsabilidades (`Model`, `View`, `ViewModel`).
* **Retrofit** — Cliente HTTP para consumo da API.
* **GSON** — Serialização e desserialização de objetos JSON/Kotlin.
* **Jetpack DataStore** — Persistência local de dados.

---

## ⚙️ Backend: API Mock

A API simula o fornecimento de faturas vinculadas a clientes específicos.

### Modelo de Dados (`Invoice`)
```json
{
  "id": 1,
  "customerName": "Ana Maria Silva",
  "customerCode": "1234567890",
  "cpf": "000.000.000-00",
  "email": "email@example.com",
  "value": 150.00,
  "documentDescription": "Fatura De Março",
  "expiration": "2027-10-10",
  "formPayment": "D",
  "parcel": 1
}
```

### Endpoints

#### `GET /invoice`
Retorna a lista de faturas correspondentes ao identificador informado.

* **Query Parameters:** `customerCode` ou `cpf`
* **Respostas:**
  * `200 OK`: Retorna o array de faturas encontradas.
  * `404 Not Found`: Retorna mensagem informando que nenhuma fatura foi encontrada para o identificador informado.

---

## 📱 Frontend: Aplicação Android

O aplicativo segue o padrão arquitetural **MVVM** e divide-se em três fluxos principais:

### 1. Tela de Consulta do Cliente
* Card centralizado para inserção do **CPF** (com máscara de formatação e validação) ou **Código do Cliente**.
* Indicador visual de carregamento (*Loading*) durante a requisição.
* Tratamento de erros e feedback ao usuário via `Snackbar` caso o cliente não possua faturas ou ocorra falha na rede.
* Persistência de dados locais utilizando **DataStore** + **GSON**.

### 2. Tela de Listagem de Faturas
* Exibição resumida das faturas com **formatação monetária (R$)**.
* Identificação automática de **faturas vencidas** com base na data atual vs. campo `expiration`.
* **Filtro dinâmico por status:** `Todas` (padrão), `Em Aberto` e `Atrasada`.
* **Seleção Múltipla (Desafio):** Checkboxes nos itens da lista que habilitam um rodapé/componente flutuante exibindo a soma total das faturas marcadas e um botão para visualizar os detalhes em lote.

### 3. Tela de Resumo da Fatura
* Exibição completa dos metadados do documento (nome, identificação, valor, parcela, forma de pagamento, data de vencimento e alerta visual caso esteja vencida).

---

## 🚀 Como Executar o Projeto

### Pré-requisitos
* [Node.js](https://nodejs.org) instalado (v18+ recomendado).
* [Android Studio](https://android.com) atualizado.
* Emulador Android ou dispositivo físico conectado.

### Passo 1: Rodando a API
```bash
# Acesse a pasta do backend
cd api

# Instale as dependências
npm install

# Inicie o servidor
npm start
```
*A API estará disponível em `http://localhost:3000` (ou na porta configurada).*

### Passo 2: Rodando o App Android
1. Abra a pasta do projeto Android no **Android Studio**.
2. Certifique-se de configurar a URL base do Retrofit:
   * Se estiver usando o **Emulador Android**, utilize `http://10.0.2`.
   * Se estiver usando um **dispositivo físico**, utilize o IP local da sua máquina na rede Wi-Fi.
3. Verifique se o arquivo `network_security_config.xml` está configurado para permitir tráfego HTTP (*cleartextTraffic*) em ambiente de desenvolvimento.
4. Execute o aplicativo (`Shift + F10`).

---

## 📚 Documentações e Referências de Estudo

* [Métodos de Requisição HTTP (MDN)](https://mozilla.org)
* [Status de Respostas HTTP (MDN)](https://mozilla.org)
* [Documentação Oficial Node.js](https://nodejs.orgen/docs)
* [Documentação Express.js](https://expressjs.com)
* [Retrofit - Square](https://github.io)
* [Layouts no Jetpack Compose](https://android.com)
* [Arquitetura MVVM no Compose](https://android.com)
* [Jetpack DataStore](https://android.com)
* [Network Security Config - Android](https://android.com)
