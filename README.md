# App de Registro de Consumo de Energia

## Descrição

Site para o Registro do Consumo de Energia utilizando as ferramentas pré-estudadas no SENAI, como resulução de uma situação da aula 10 de pbe.

## Diagramas de Classe

![alt text](img/der_energia_der.png)

![alt text](img/mer_energia_mer.png)

## Tecnologias Utilizadas

- node.js
- VsCode
- JavaScript
- MVC
- MySQL2

## Passo a Passo

- Clonar este repositório
- Abrir com o VsCode e em um terminal digitar os seguintes comandos
```
npm init
npm install express cors mysql2
npm run dev
```
- Copiar e colar o Banco de Dados em um programa capaz de lê-lo, como o "*PHPMyAdmin*"
- Instale o Thunder Client e simule o programa nele "lembre-se de definir o 'dev' nas configurações 'sripts' no 'pakage-json'"

OBS.: Caso queira atualizar alguma informação o código ou alterar algo, você deve, após salvar as alterações com "ctrl" + "S", reiniciar o programa do terminal apertando "ctrl" + "c", digitar "S" e digitar "npm run dev" novamente. Para encerrar o terminal, digite "exit" e aperte em "enter".

## Testes

### Usuários



### Usos

![alt text](img/consumo_atualizar_1.png)

![alt text](img/consumo_atualizar_2.png)

![alt text](img/consumo_buscar.png)

![alt text](img/consumo_cadastrar.png)

![alt text](img/consumo_deletar_1.png)

![alt text](img/consumo_deletar_2.png)

![alt text](img/consumo_listar.png)