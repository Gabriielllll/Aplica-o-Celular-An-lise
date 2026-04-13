# App de Gestão de Vendas com React Native & Expo

## 📱 Sobre o Projeto

O **Aplicação de Vendas** é uma aplicação móvel híbrida desenvolvida com **React Native** e o ecossistema **Expo**. O objetivo principal é oferecer uma ferramenta simples e eficiente para o cadastro, visualização e análise gráfica de vendas.

A aplicação utiliza um banco de dados local **SQLite** para garantir a persistência dos dados diretamente no dispositivo do usuário, permitindo o funcionamento offline.

---

## 🚀 Funcionalidades e Regras de Negócio

A aplicação está estruturada em três áreas principais, acessíveis a partir da tela Home:

### 1. 📝 Cadastro de Vendas (Tela Vendas)

Esta tela permite o registro de novas transações, seguindo regras de negócio específicas para a integridade dos dados:

* **Chave Primária Composta:** O banco de dados utiliza uma chave primária composta pelos campos `id` e `telefone`. Isso garante que a combinação desses dois valores seja única no sistema.
* **ID Autoincrementável (Lógica i++):** O campo `id` é gerado automaticamente pela aplicação. A lógica consulta o último ID registrado no banco de dados e soma 1 para o novo registro.
* **Persistência de Dados:** Além da chave composta, são armazenados os campos: `nome` (texto), `valor` (decimal/real) e `data` (texto no formato YYYY-MM-DD gerado automaticamente).

### 2. 📋 Histórico de Vendas (Tela Acesso)

Esta tela apresenta uma listagem completa e ordenada de todas as vendas registradas no dispositivo.

* **Visualização Clara:** Cada item da lista exibe de forma organizada o ID, Nome do Cliente, Telefone, Valor da Venda e a Data em que foi realizada.
* **Ordenação:** A lista é apresentada em ordem decrescente (do mais recente para o mais antigo) baseada no ID da venda.

### 3. 📊 Análise Gráfica (Tela Gráfico) - **Operante**

Esta é a área de inteligência do app, permitindo uma análise visual do desempenho de vendas.

* **Gráfico de Linhas Interativo:** Utiliza a biblioteca `react-native-chart-kit` para gerar um gráfico de linhas (`Bezier`) que exibe o total de vendas (eixo Y) acumulado por dia (eixo X) de um determinado mês.
* **Filtro Dinâmico (Mês/Ano):** O usuário pode selecionar o mês desejado através de botões de estilo "Segmented Control" ("Jan", "Fev", "Mar"...) e alterar o ano através de setas (← e →).
* **Atualização em Tempo Real:** O gráfico se reconstrói automaticamente assim que um novo mês ou ano é selecionado, realizando uma consulta SQL dinâmica ao SQLite.

---

## 🛠️ Tecnologias Utilizadas

* **React Native** (v0.83.4)
* **Expo SDK** (v55.0.11)
* **expo-sqlite** (v15.0.13) - Banco de dados local.
* **react-native-chart-kit** - Geração de gráficos.
* **react-native-svg** - Dependência para os gráficos.
* **JavaScript (ES6+)**

---

## 📦 Pré-requisitos para Rodar o Projeto

Antes de começar, você precisará ter instalado em sua máquina:

1.  **Node.js** (Versão LTS recomendada).
2.  **Git** e **Git Bash** (Se estiver no Windows).
3.  **Expo Go** (Instalado no seu celular Android ou iOS).
4.  *(Opcional)* **Android Studio** ou **Xcode** para usar emuladores.

---

## 🔧 Instalação e Execução (Passo a Passo)

Siga estas instruções no seu terminal (Git Bash é recomendado no Windows) para rodar o projeto localmente:

### 1. Clonar o Repositório

```bash
# Clone o projeto para sua máquina
git clone [https://github.com/](https://github.com/)[SEU_USUARIO_GITHUB]/Modulo1.git

# Entre na pasta do projeto
cd Modulo1
