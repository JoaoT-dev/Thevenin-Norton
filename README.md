# Thévenin e Norton — Guia Interativo

Projeto educativo em HTML, CSS e JavaScript para ensinar os teoremas de Thévenin e Norton de forma prática e visual.

## Objetivo

O site foi desenvolvido para ajudar estudantes a entender:

- o conceito de equivalência de circuitos;
- como reduzir redes complexas em circuitos equivalentes;
- a relação entre Thévenin e Norton;
- a aplicação de fórmulas de tensão, corrente e potência;
- a condição de máxima transferência de potência.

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
├── TheveninNorton.html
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
