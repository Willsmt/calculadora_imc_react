
# 🧮 Calculadora de IMC (ReactJS)

Este projeto é uma calculadora de **IMC (Índice de Massa Corporal)** desenvolvida em **ReactJS**.  
O usuário informa sua **altura** e **peso**, e o sistema retorna o valor do IMC junto com a classificação de acordo com a tabela da OMS.

---

## 🚀 Tecnologias utilizadas
- [ReactJS](https://react.dev/)
- [CSS Modules](https://github.com/css-modules/css-modules) para estilização
- [react-number-format](https://www.npmjs.com/package/react-number-format) para máscara de inputs



## 📂 Estrutura do projeto
```
src/
 ├── App.jsx
 ├── App.css
 ├── components/
 │    ├── FormImc.jsx
 │    ├── FormImc.module.css
 │    ├── ResultadoIMC.jsx
 │    ├── ResultadoIMC.module.css
 │    ├── TabelaIMC.jsx
 │    └── TabelaIMC.module.css
```

---

## ⚙️ Instalação e execução

1. Clone este repositório:
   ```bash
   git clone https://github.com/seu-usuario/calculadora-imc.git
   ```

2. Acesse a pasta do projeto:
   ```bash
   cd calculadora-imc
   ```

3. Instale as dependências:
   ```bash
   npm install
   ```
   ou
   ```bash
   yarn install
   ```

4. Execute o projeto:
   ```bash
   npm start
   ```
   ou
   ```bash
   yarn start
   ```

---

## 🧾 Funcionalidades
- Entrada de altura e peso com máscara de input (aceita vírgula ou ponto).
- Cálculo automático do IMC.
- Exibição da classificação conforme tabela da OMS.
- Interface estilizada com **CSS Modules**.

---

## 📊 Tabela de classificação
| IMC              | Classificação        |
|------------------|----------------------|
| Menor que 18.5   | Abaixo do peso       |
| 18.5 - 24.9      | Peso normal          |
| 25 - 29.9        | Sobrepeso            |
| 30 - 34.9        | Obesidade grau I     |
| 35 - 39.9        | Obesidade grau II    |
| Maior ou igual a 40 | Obesidade grau III |

---

## 📸 Preview
![calculadoraimc](./public/demo.png)

---

## 📌 Autor
Desenvolvido por **Willians** ✨  
