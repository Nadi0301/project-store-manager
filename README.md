# Store Manager

API RESTful desenvolvida em **Node.js**, **Express** e **MySQL** para gerenciamento de produtos e vendas de um sistema comercial, estruturada em arquitetura em camadas.

## Sobre o Projeto

O **Store Manager** implementa operações completas de consulta, cadastro, atualização e remoção de produtos e vendas, separando responsabilidades entre rotas, controladores, serviços e camada de acesso ao banco de dados.

### Principais Recursos Implementados

- **Gerenciamento de Produtos**: Listagem de todos os produtos, busca por ID, criação, atualização e exclusão com validações de entrada.
- **Registro de Vendas**: Cadastro de vendas com múltiplos itens e quantidades, listagem geral e consulta detalhada por venda.
- **Arquitetura em Camadas**: Organização modular em camadas de rotas, controllers, services e models.
- **Validação e Tratamento de Erros**: Middlewares e regras de negócio para garantir integridade dos dados e códigos HTTP adequados.

## Tecnologias Utilizadas

- **Node.js**
- **Express**
- **MySQL**
- **JavaScript (ES6+)**
- **ESLint**

## Como Executar Localmente

1. Clone este repositório:
   ``bash
   git clone [https://github.com/Nadi0301/project-store-manager.git](https://github.com/Nadi0301/project-store-manager.git)
   ``

2. Acesse a pasta do projeto:
   ``bash
   cd project-store-manager
   ``

3. Instale as dependências:
   ``bash
   npm install
   ``

4. Configure as variáveis de ambiente e o banco MySQL, depois inicie a aplicação conforme os scripts do package.json.

---

Desenvolvido por **Nadijane Souza** — [GitHub](https://github.com/Nadi0301)
