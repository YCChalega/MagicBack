# MTG Card Backend API

Esta é uma API REST desenvolvida em Node.js e Express para gerenciar cartas de Magic: The Gathering (MTG). O projeto utiliza o padrão de arquitetura Routes-Controllers-Models e integra-se à API do Scryfall para busca automática de imagens.

## 🚀 Tecnologias Utilizadas

- **Node.js**
- **Express**: Framework web.
- **Axios**: Cliente HTTP para integração com a API Scryfall.
- **Dotenv**: Gerenciamento de variáveis de ambiente.
- **CORS**: Liberação de acessos externos (ideal para desenvolvimento com Expo/Mobile).
- **Nodemon**: Reinicialização automática do servidor em desenvolvimento.

## 📋 Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:
- [Node.js](https://nodejs.org/) (recomendado versão 18 ou superior)
- [npm](https://www.npmjs.com/) (instalado junto com o Node)

## 🔧 Instalação

1. Navegue até a pasta do projeto:
   ```bash
   cd "c:\Users\1\Desktop\PI 3\Back"
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

## ⚙️ Configuração

Certifique-se de que o arquivo `.env` na raiz do projeto contenha as seguintes definições:

```dotenv
PORT=3000
SCRYFALL_API_BASE_URL=https://api.scryfall.com
```

## 🏃 Execução

Para iniciar o servidor em modo de desenvolvimento (com auto-reload):
```bash
npm run dev
```
O servidor estará disponível em: `http://localhost:3000`

## 🛠️ Endpoints da API

| Método | Endpoint | Descrição |
| :--- | :--- | :--- |
| **GET** | `/cards` | Retorna todas as cartas cadastradas. |
| **GET** | `/cards/:id` | Retorna os detalhes de uma carta específica. |
| **POST** | `/cards` | Cria uma nova carta. Se `imageUrl` não for enviado, a API busca no Scryfall pelo `name`. |
| **PUT** | `/cards/:id` | Atualiza os dados de uma carta existente. |
| **DELETE** | `/cards/:id` | Remove uma carta do sistema. |

### Exemplo de Payload para Criação (POST):
```json
{
  "name": "Black Lotus",
  "type": "Artifact",
  "manaCost": "0",
  "rarity": "Rare"
}
```

## 📝 Notas

- **Persistência**: Atualmente, os dados são armazenados em memória (array). Ao reiniciar o servidor, os dados serão perdidos.
- **Integração Scryfall**: A busca de imagem é feita de forma assíncrona baseada no nome exato fornecido.