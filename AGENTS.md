# AGENTS.md — Tabuada Run

## Objetivo deste arquivo

Este arquivo orienta agentes de programação, como Codex/OpenAI no VS Code, a trabalhar neste projeto com consistência, simplicidade e foco no escopo definido.

O projeto é um jogo educativo chamado **Tabuada Run**, inspirado em jogos de corrida com obstáculos. A criança responde multiplicações para fazer o personagem pular obstáculos. O objetivo pedagógico é estimular a prática da tabuada de forma divertida, rápida e visual.

---

## Stack obrigatória

Use somente:

- HTML puro;
- CSS puro;
- JavaScript puro;
- `localStorage` para ranking local;
- GitHub Pages para publicação.

Não use nesta versão:

- React;
- Vue;
- Angular;
- Next.js;
- Node.js no runtime da aplicação;
- backend;
- banco de dados;
- Firebase;
- Supabase;
- login;
- autenticação;
- bibliotecas externas;
- bundler;
- TypeScript;
- canvas, salvo se solicitado depois.

A primeira versão deve funcionar apenas com arquivos estáticos.

---

## Estrutura esperada do projeto

A estrutura inicial recomendada é:

```text
/tabuada-run
├── index.html
├── style.css
├── script.js
├── README.md
├── SPEC.md
└── AGENTS.md
```

Não crie pastas, ferramentas ou dependências extras sem necessidade clara.

---

## Comandos de desenvolvimento

Como o projeto é estático, não há instalação de dependências.

Para testar localmente, pode abrir o `index.html` diretamente no navegador.

Preferencialmente, rode um servidor local simples a partir da pasta do projeto:

```bash
python3 -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000
```

No Windows, se `python3` não funcionar, tente:

```bash
python -m http.server 8000
```

---

## Regra principal para o agente

Antes de alterar código, leia:

1. `SPEC.md`;
2. este `AGENTS.md`;
3. os arquivos existentes do projeto.

Implemente somente o que foi solicitado. Não antecipe funcionalidades que não estejam no escopo.

---

## Escopo do MVP

O MVP deve conter:

- tela inicial;
- campo de nome/apelido da criança;
- botão para iniciar partida;
- personagem correndo;
- obstáculo visual;
- pergunta de multiplicação;
- campo para resposta;
- envio por tecla Enter e por botão;
- timer regressivo;
- 3 vidas;
- pontuação total;
- quantidade de acertos;
- histórico das últimas 10 contas acertadas;
- tela de fim de jogo;
- ranking local com `localStorage`;
- layout responsivo para desktop, tablet e celular.

---

## Fora do escopo da primeira versão

Não implemente nesta versão:

- ranking online;
- login;
- cadastro;
- coleta de e-mail;
- banco de dados;
- painel dos pais;
- painel do professor;
- multiplayer;
- compras;
- anúncios;
- fases complexas;
- seleção de avatar avançada;
- trilha sonora complexa;
- analytics;
- integração com APIs externas.

---

## Regras funcionais obrigatórias

### Multiplicações

- O primeiro número deve ir de 1 a 9.
- O segundo número deve ir de 1 a 9.
- A operação é sempre multiplicação.
- Exemplo: `7 x 8 = ?`.
- A resposta correta é `a * b`.

### Vidas

- Cada partida começa com 3 vidas.
- Ao errar uma resposta, perde 1 vida.
- Ao deixar o tempo acabar, perde 1 vida.
- Ao chegar a 0 vidas, a partida termina.

### Tempo

- Tempo inicial por pergunta: 10 segundos.
- A cada 10 acertos totais na partida, reduzir 1 segundo do tempo disponível.
- Tempo mínimo: 2 segundos.
- Exemplos:
  - 0 a 9 acertos: 10 segundos;
  - 10 a 19 acertos: 9 segundos;
  - 20 a 29 acertos: 8 segundos;
  - 30 a 39 acertos: 7 segundos;
  - 40 a 49 acertos: 6 segundos;
  - 50 a 59 acertos: 5 segundos;
  - 60 a 69 acertos: 4 segundos;
  - 70 a 79 acertos: 3 segundos;
  - 80 ou mais acertos: 2 segundos.

### Pontuação

- A pontuação é a soma dos resultados corretos das multiplicações acertadas.
- Não há bônus por velocidade.
- Não há penalidade de pontos por erro.
- Exemplo:
  - `2 x 2 = 4` → pontuação total: 4;
  - `9 x 9 = 81` → pontuação total: 85;
  - `3 x 5 = 15` → pontuação total: 100.

### Histórico

- Mostrar somente as últimas 10 contas acertadas.
- Cada item deve mostrar multiplicação e resultado.
- Exemplo: `7 x 8 = 56`.
- A conta mais recente deve aparecer no topo da lista.
- Quando houver mais de 10 contas, remover a mais antiga da exibição.

### Ranking local

- Usar `localStorage`.
- Salvar no máximo os 10 melhores resultados.
- Cada registro do ranking deve conter:
  - apelido;
  - pontuação final;
  - quantidade de acertos;
  - data/hora da partida.
- Ordenar por maior pontuação.
- Em caso de empate, ordenar por maior quantidade de acertos.
- Em novo empate, manter a partida mais recente acima.
- Não coletar nome completo, e-mail ou qualquer dado pessoal sensível.

---

## Comportamento ao acertar

Quando a criança responder corretamente:

1. parar o timer da pergunta atual;
2. somar o resultado da multiplicação à pontuação;
3. incrementar o número de acertos;
4. adicionar a conta ao histórico das últimas 10 contas;
5. mostrar feedback positivo curto;
6. fazer o personagem pular;
7. depois da animação, gerar nova multiplicação;
8. reiniciar o timer com o tempo calculado para o nível atual;
9. limpar o campo de resposta;
10. manter o foco no campo de resposta.

---

## Comportamento ao errar

Quando a criança responder incorretamente:

1. parar o timer da pergunta atual;
2. perder 1 vida;
3. mostrar feedback curto com a resposta correta;
4. não somar pontos;
5. não adicionar ao histórico de acertos;
6. se ainda houver vidas, gerar nova multiplicação;
7. se as vidas chegarem a 0, encerrar a partida.

---

## Comportamento quando o tempo acaba

Quando o timer chegar a zero:

1. perder 1 vida;
2. mostrar que o tempo acabou;
3. mostrar a resposta correta;
4. não somar pontos;
5. não adicionar ao histórico de acertos;
6. se ainda houver vidas, gerar nova multiplicação;
7. se as vidas chegarem a 0, encerrar a partida.

---

## Estilo de código

Use código simples, legível e comentado.

Preferências:

- nomes de variáveis em português;
- funções pequenas;
- uma responsabilidade por função;
- evitar lógica duplicada;
- evitar variáveis globais desnecessárias;
- centralizar o estado do jogo em um objeto ou em variáveis claramente nomeadas;
- comentar regras importantes do jogo;
- tratar entradas inválidas;
- manter o campo de resposta sempre focado durante a partida.

Evite:

- código excessivamente abstrato;
- classes complexas;
- padrões avançados desnecessários;
- dependências externas;
- otimizações prematuras;
- misturar regra de negócio com manipulação visual de forma confusa.

---

## Estado recomendado do jogo

Uma estrutura simples de estado pode ser:

```javascript
const estado = {
  jogador: '',
  emJogo: false,
  vidas: 3,
  pontuacao: 0,
  acertos: 0,
  numeroA: 0,
  numeroB: 0,
  respostaCorreta: 0,
  tempoAtual: 10,
  tempoRestante: 10,
  historico: []
};
```

---

## Funções recomendadas

Implemente funções com nomes claros, por exemplo:

```javascript
iniciarJogo()
gerarNovaConta()
calcularTempoPorPergunta()
iniciarTimer()
pararTimer()
verificarResposta()
registrarAcerto()
registrarErro()
registrarTempoEsgotado()
atualizarPlacar()
atualizarHistorico()
executarPulo()
finalizarJogo()
salvarRanking()
carregarRanking()
renderizarRanking()
resetarEstado()
```

---

## Interface e usabilidade

A interface deve ser simples para uma criança.

Prioridades:

- letras grandes;
- contraste adequado;
- botões grandes;
- linguagem curta;
- feedback visual claro;
- poucos elementos simultâneos;
- campo de resposta evidente;
- funcionamento com teclado;
- funcionamento com toque em celular/tablet.

---

## Responsividade

Em telas grandes:

- área do jogo no centro/esquerda;
- placar e histórico no canto direito.

Em telas pequenas:

- área do jogo no topo;
- pergunta e resposta logo abaixo;
- placar abaixo;
- histórico abaixo do placar.

Não permitir que o histórico quebre a experiência visual. Mostrar apenas as últimas 10 contas.

---

## Acessibilidade mínima

Implemente:

- textos legíveis;
- `label` para campo de nome e resposta;
- botões com texto claro;
- uso de `aria-live` para feedback de acerto/erro, se possível;
- não depender apenas de cor para comunicar acerto ou erro;
- foco automático no campo de resposta durante a partida.

---

## Critérios de aceite obrigatórios

Antes de considerar a tarefa concluída, verifique:

- o jogo inicia corretamente;
- a multiplicação aparece na tela;
- os números sorteados estão entre 1 e 9;
- resposta correta faz o personagem pular;
- resposta correta soma o resultado à pontuação;
- resposta correta incrementa acertos;
- resposta correta aparece no histórico;
- o histórico mostra no máximo 10 contas;
- resposta errada perde 1 vida;
- tempo esgotado perde 1 vida;
- a partida termina com 0 vidas;
- o ranking local salva o resultado final;
- o ranking mostra no máximo 10 resultados;
- a página funciona no GitHub Pages;
- a página funciona em desktop e celular.

---

## Como responder ao usuário/desenvolvedor

Ao concluir uma alteração, informe:

1. arquivos alterados;
2. resumo do que foi implementado;
3. como testar manualmente;
4. limitações conhecidas;
5. próximos passos sugeridos, se houver.

Não declare que algo foi testado se não foi realmente testado.

---

## Segurança e privacidade

Este jogo é para criança. Portanto:

- não coletar dados pessoais reais;
- não pedir e-mail;
- não pedir idade;
- não pedir nome completo;
- usar apenas apelido local;
- manter dados apenas no navegador via `localStorage`;
- não enviar dados para servidores externos.

---

## Publicação

O projeto deve ser compatível com GitHub Pages.

A página principal deve ser `index.html` na raiz do repositório ou na pasta configurada para publicação.

Não use rotas que dependam de servidor.

