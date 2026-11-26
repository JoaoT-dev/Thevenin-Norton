# Thévenin e Norton — Guia Interativo

Projeto de faculdade desenvolvido com HTML, CSS e JavaScript para explicar e calcular circuitos equivalentes de Thévenin e Norton.

## Visão geral

O projeto apresenta conceitos de circuitos elétricos em uma interface didática, com explicações, exemplos, conversão entre equivalentes e exercícios interativos. Foi desenvolvido como um projeto acadêmico da faculdade.

## Problema

O estudo de circuitos pode exigir muitas simplificações repetidas. A aplicação organiza esses conceitos em uma interface visual que permite comparar os teoremas e aplicar fórmulas.

## Objetivos

O site foi desenvolvido para ajudar estudantes a entender:

- Explicar o conceito de equivalência de circuitos;
- Demonstrar a redução de redes complexas;
- Relacionar os circuitos equivalentes de Thévenin e Norton;
- Calcular tensão, corrente e potência em cargas;
- Reforçar o aprendizado por meio de quiz e exemplos.

## Funcionalidades

- explicações didáticas com linguagem acessível;
- seções separadas para Thévenin e Norton;
- exemplo resolvido passo a passo;
- conversão entre equivalente Thévenin e Norton;
- cálculo de corrente, tensão e potência em carga;
- calculadora interativa para simulação rápida;
- quiz de prática para reforçar o aprendizado;
- modo claro/escuro;
- progresso salvo no navegador.

## Estrutura do projeto

```text
Thevenin-Norton/
├── index.html
├── css/
│   ├── main.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── calculations.js
│   ├── examples.js
│   ├── quiz.js
│   ├── calculator.js
│   └── app.js
└── README.md
```

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript puro
- Visualização estática em navegador

## Como executar localmente

### Opção 1: servidor Python

No diretório do projeto, execute:

```bash
python -m http.server 8000
```

Depois abra no navegador:

```text
http://localhost:8000
```

### Opção 2: qualquer servidor estático

Você também pode abrir o arquivo `index.html` diretamente em um navegador, mas usar um servidor local é recomendado para garantir melhor comportamento e consistência.

## Observações

- O projeto é totalmente frontend e não depende de bibliotecas externas.
- A lógica matemática está concentrada em arquivos JavaScript separados para facilitar manutenção.
- O objetivo principal é didático, priorizando clareza e aprendizado em vez de simulação complexa de circuitos.

## Licença

Este projeto foi criado para fins educacionais.

## Autor

Desenvolvido como material de estudo e apresentação de conceitos de circuitos elétricos.
