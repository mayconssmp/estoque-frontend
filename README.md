# Estoque Frontend

Interface web para o sistema de controle de estoque, construída com **React** e **Vite**.

##  Sobre o projeto

Este repositório contém o frontend da aplicação de gerenciamento de estoque, responsável por oferecer uma interface para cadastro, consulta e controle de produtos, entradas e saídas do estoque.

##  Tecnologias utilizadas

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [ESLint](https://eslint.org/) — padronização e qualidade de código
- JavaScript
- CSS

##  Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
- npm ou yarn

##  Instalação

Clone o repositório:

```bash
git clone https://github.com/mayconssmp/estoque-frontend.git
cd estoque-frontend
```

Instale as dependências:

```bash
npm install
```

##  Executando o projeto

Para rodar em modo de desenvolvimento:

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:5173` (porta padrão do Vite).

Para gerar a build de produção:

```bash
npm run build
```

Para pré-visualizar a build de produção localmente:

```bash
npm run preview
```

##  Estrutura do projeto

```
estoque-frontend/
├── public/          # Arquivos estáticos
├── src/             # Código-fonte da aplicação
├── index.html        # HTML principal
├── vite.config.js    # Configuração do Vite
├── eslint.config.js  # Configuração do ESLint
└── package.json       # Dependências e scripts
```

##  Backend

Este frontend consome uma API de backend (estoque-backend). Configure a URL da API conforme necessário nas variáveis de ambiente do projeto.

##  Contribuindo

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas alterações (`git commit -m 'feat: adiciona nova funcionalidade'`)
4. Envie para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

##  Licença

Este projeto está sob a licença especificada no repositório. Consulte o arquivo LICENSE para mais detalhes.
