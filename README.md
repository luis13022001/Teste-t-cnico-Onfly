# Teste-tecnico-Onfly

# utilizei um site de testes com url https://www.saucedemo.com/


1- CRIAÇÃO DOS CENARIOS DE TESTE
Cenários de teste:
Funcionalidade: Fluxo de compras no e-commerce
  Como um cliente do e-commerce
  Eu quero navegar pelos produtos e adicioná-los ao carrinho
  Para iniciar o processo de compra sem finalizar o pedido

  Cenário: Realizar login com usuário e senha válidos
    Dado que o usuário acessa o site SauceDemo
    Quando informa um usuário válido
    E informa uma senha válida
    E clica no botão de login
    Então o usuário deve ser autenticado com sucesso
    E deve ser redirecionado para a página de produtos

  Cenário: Visualizar lista de produtos disponíveis
    Dado que o usuário está logado no sistema
    Quando acessa a página de produtos
    Então a lista de produtos deve ser exibida
    E cada produto deve conter nome, preço e botão de adicionar ao carrinho

  Cenário: Adicionar um produto ao carrinho
    Dado que o usuário está na página de produtos
    Quando seleciona um produto disponível
    E clica no botão "Adicionar ao carrinho"
    Então o produto deve ser adicionado ao carrinho
    E o ícone do carrinho deve ser atualizado com a quantidade de itens colocados

  Cenário: Visualizar produtos no carrinho
    Dado que o usuário adicionou um produto ao carrinho
    Quando clica no ícone do carrinho
    Então o sistema deve exibir a página do carrinho
    E o produto selecionado deve ser exibido corretamente

  Cenário: Iniciar o processo de checkout
    Dado que o usuário está na página do carrinho
    Quando clica no botão "Checkout"
    Então o sistema deve redirecionar para a página de checkout
    E o formulário de informações do comprador deve ser exibido

  Cenário: Validar que a compra não é finalizada
    Dado que o usuário está na página de checkout
    Quando visualiza o formulário de dados do comprador
    Então o pedido não deve ser finalizado
    E o sistema deve aguardar o preenchimento dos dados obrigatórios


2- Rodar Automação de testes
comando para rodar a automação e abrir o chrome: npx playwright test --headed
comando para rodar a automação: npx playwright test
comando para validar o reporte da execução: npx playwright show-report


3- Testes Api
{
  "info": {
    "_postman_id": "b8a2c9f1-1234-4cde-9abc-987654321000",
    "name": "GoRest API - Testes Automatizados",
    "description": "Collection para testes de API na GoRest (GET Users)",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "GET - Listar usuários",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "https://gorest.co.in/public/v2/users",
          "protocol": "https",
          "host": ["gorest", "co", "in"],
          "path": ["public", "v2", "users"]
        }
      },
      "event": [
        {
          "listen": "test",
          "script": {
            "type": "text/javascript",
            "exec": [
              "pm.test(\"Status code é 200\", function () {",
              "    pm.response.to.have.status(200);",
              "});",
              "",
              "pm.test(\"Retorna lista de usuários\", function () {",
              "    var jsonData = pm.response.json();",
              "    pm.expect(jsonData.length).to.be.above(0);",
              "});",
              "",
              "pm.test(\"Cada usuário possui ID\", function () {",
              "    var jsonData = pm.response.json();",
              "    pm.expect(jsonData[0]).to.have.property('id');",
              "});"
            ]
          }
        }
      ]
    },
    {
      "name": "GET - Buscar usuário por ID",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "https://gorest.co.in/public/v2/users/8335812",
          "protocol": "https",
          "host": ["gorest", "co", "in"],
          "path": ["public", "v2", "users", "1"]
        }
      },
      "event": [
        {
          "listen": "test",
          "script": {
            "type": "text/javascript",
            "exec": [
              "pm.test(\"Status code é 200\", function () {",
              "    pm.response.to.have.status(200);",
              "});",
              "",
              "pm.test(\"Usuário retornado possui ID\", function () {",
              "    pm.expect(pm.response.json()).to.have.property('id');",
              "});",
              "",
              "pm.test(\"Usuário possui email\", function () {",
              "    pm.expect(pm.response.json()).to.have.property('email');",
              "});"
            ]
          }
        }
      ]
    }
  ]
}
