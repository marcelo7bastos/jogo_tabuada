# SPEC.md — Especificação do jogo Tabuada Run

## 1. Visão geral

**Tabuada Run** é um jogo educativo de corrida com obstáculos. A criança controla indiretamente o personagem resolvendo multiplicações. Para pular um obstáculo, ela precisa responder corretamente a conta exibida antes que o tempo acabe.

O jogo é inspirado na mecânica simples de jogos como o Dino do navegador, mas com foco pedagógico em tabuada.

A primeira versão deve ser simples, leve e publicável no GitHub Pages, usando apenas HTML, CSS e JavaScript puro.

---

## 2. Objetivo pedagógico

Estimular a prática de multiplicações de 1 a 9 de forma lúdica.

O jogo deve ajudar a criança a:

- praticar tabuada;
- ganhar fluência em multiplicação;
- associar resultado correto a progresso no jogo;
- perceber sua pontuação como soma dos resultados das contas resolvidas;
- manter motivação por meio de pontos, vidas, histórico e ranking local.

---

## 3. Público-alvo

Crianças em fase de aprendizagem ou fixação da tabuada.

A interface deve ser adequada para uso por criança, com:

- visual simples;
- fonte grande;
- comandos fáceis;
- linguagem direta;
- baixo ruído visual;
- feedback imediato.

---

## 4. Plataforma e tecnologia

### 4.1 Tecnologia obrigatória

- HTML puro;
- CSS puro;
- JavaScript puro;
- `localStorage` para ranking local;
- GitHub Pages para publicação.

### 4.2 Tecnologia proibida no MVP

Não usar:

- backend;
- banco de dados;
- login;
- autenticação;
- React;
- Vue;
- Angular;
- Next.js;
- Node.js como servidor da aplicação;
- bibliotecas externas;
- APIs externas;
- coleta de dados pessoais.

---

## 5. Estrutura de arquivos

A estrutura mínima esperada é:

```text
/tabuada-run
├── index.html
├── style.css
├── script.js
├── README.md
├── SPEC.md
└── AGENTS.md
```

### 5.1 Responsabilidade dos arquivos

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura da interface do jogo |
| `style.css` | Estilos, layout, responsividade e animações |
| `script.js` | Regras do jogo, eventos, timer, ranking e atualização da tela |
| `README.md` | Instruções para humanos: como abrir, jogar e publicar |
| `SPEC.md` | Especificação funcional e técnica |
| `AGENTS.md` | Instruções para agentes de programação |

---

## 6. Nome do produto

Nome sugerido para a primeira versão:

**Tabuada Run**

Outros nomes possíveis, fora do escopo de implementação inicial:

- Corrida da Tabuada;
- Dino da Tabuada;
- Pula Tabuada;
- Tabuada Dino.

No MVP, usar **Tabuada Run**.

---

## 7. Conceito do jogo

A criança vê uma multiplicação, digita a resposta e pressiona Enter ou clica em um botão.

Se acertar, o personagem pula o obstáculo.

Se errar ou deixar o tempo acabar, perde uma vida.

A partida termina quando as 3 vidas acabam.

---

## 8. Loop principal da partida

O fluxo principal é:

1. jogador informa apelido;
2. jogador clica em iniciar;
3. sistema reseta estado da partida;
4. sistema gera uma multiplicação aleatória;
5. sistema inicia o timer da pergunta;
6. jogador digita resposta;
7. jogador pressiona Enter ou clica em responder;
8. sistema verifica resposta;
9. se acertou, personagem pula, pontos são somados e nova pergunta é gerada;
10. se errou, perde vida e nova pergunta é gerada, se ainda houver vidas;
11. se o tempo acaba, perde vida e nova pergunta é gerada, se ainda houver vidas;
12. ao chegar a 0 vidas, jogo termina;
13. resultado final é salvo no ranking local;
14. tela final exibe pontuação, acertos e ranking.

---

## 9. Telas

## 9.1 Tela inicial

A tela inicial deve conter:

- título do jogo;
- breve explicação;
- campo para apelido;
- botão iniciar;
- ranking local, se houver resultados salvos;
- instruções curtas.

### Exemplo de conteúdo

```text
Tabuada Run

Resolva as multiplicações para fazer o personagem pular os obstáculos.

Seu apelido:
[ Ana ]

[ Iniciar jogo ]

Como jogar:
Digite a resposta e aperte Enter.
Você começa com 3 vidas.
```

### Regra do apelido

- O apelido é obrigatório.
- Deve ter no mínimo 1 caractere útil após remover espaços.
- Deve ter tamanho máximo recomendado de 20 caracteres.
- Se o campo estiver vazio, mostrar mensagem: `Digite um apelido para começar.`
- Não pedir nome completo.
- Não pedir e-mail.

---

## 9.2 Tela do jogo

A tela do jogo deve conter:

- área visual da corrida;
- personagem;
- chão;
- obstáculo;
- multiplicação atual;
- campo de resposta;
- botão responder;
- timer;
- vidas;
- pontuação total;
- quantidade de acertos;
- histórico das últimas 10 contas acertadas;
- feedback de acerto, erro ou tempo esgotado.

### Exemplo visual simplificado

```text
Pontuação: 100        Vidas: ❤️❤️❤️        Acertos: 3
Tempo: 8s

        3 x 5 = ?
        [ 15 ] [Responder]

────────────────────────────────────────
🦖                         🌵
────────────────────────────────────────

Últimas contas:
3 x 5 = 15
9 x 9 = 81
2 x 2 = 4
```

---

## 9.3 Tela final

A tela final deve aparecer quando as vidas chegam a zero.

Deve conter:

- mensagem de fim de jogo;
- apelido do jogador;
- pontuação final;
- total de acertos;
- ranking local atualizado;
- botão jogar novamente;
- botão voltar ao início, se necessário.

### Exemplo

```text
Fim de jogo!

Jogador: Ana
Pontuação final: 684
Acertos: 18

[ Jogar novamente ]
```

---

## 10. Regras da multiplicação

### 10.1 Geração dos números

Para cada pergunta:

- sortear `numeroA` de 1 a 9;
- sortear `numeroB` de 1 a 9;
- calcular `respostaCorreta = numeroA * numeroB`.

### 10.2 Código de referência

```javascript
const numeroA = Math.floor(Math.random() * 9) + 1;
const numeroB = Math.floor(Math.random() * 9) + 1;
const respostaCorreta = numeroA * numeroB;
```

### 10.3 Exibição

Mostrar a pergunta no formato:

```text
7 x 8 = ?
```

Pode usar `x` no lugar de `×` para simplicidade.

---

## 11. Regras de resposta

### 11.1 Entrada

A criança deve poder responder por:

- tecla Enter;
- clique ou toque no botão responder.

### 11.2 Validação

A resposta digitada deve ser convertida para número inteiro.

Regras:

- se o campo estiver vazio e o jogador tentar responder, tratar como erro;
- se o valor não for numérico, tratar como erro;
- se o número for igual à resposta correta, é acerto;
- caso contrário, é erro.

### 11.3 Após cada resposta

Depois de acerto ou erro:

- limpar campo de resposta;
- manter foco no campo de resposta;
- gerar nova pergunta se o jogo não tiver terminado.

---

## 12. Vidas

Cada partida começa com:

```text
3 vidas
```

Representação visual sugerida:

```text
❤️❤️❤️
```

ou:

```text
Vidas: 3
```

### 12.1 Perda de vida

Perde 1 vida quando:

- responde errado;
- tempo acaba.

### 12.2 Fim de jogo

Quando vidas chegar a 0:

- parar timer;
- bloquear campo de resposta;
- parar animação principal;
- mostrar tela final;
- salvar resultado no ranking local.

---

## 13. Tempo

### 13.1 Tempo inicial

Cada pergunta começa com 10 segundos no início da partida.

```text
Tempo inicial = 10 segundos
```

### 13.2 Aceleração

A cada 10 acertos totais, reduzir 1 segundo do tempo por pergunta.

```text
novo tempo = 10 - Math.floor(acertos / 10)
```

### 13.3 Tempo mínimo

O tempo mínimo por pergunta é 2 segundos.

```text
tempoPorPergunta = Math.max(2, 10 - Math.floor(acertos / 10))
```

### 13.4 Tabela de progressão

| Acertos totais | Tempo por pergunta |
|---:|---:|
| 0 a 9 | 10 segundos |
| 10 a 19 | 9 segundos |
| 20 a 29 | 8 segundos |
| 30 a 39 | 7 segundos |
| 40 a 49 | 6 segundos |
| 50 a 59 | 5 segundos |
| 60 a 69 | 4 segundos |
| 70 a 79 | 3 segundos |
| 80 ou mais | 2 segundos |

---

## 14. Pontuação

### 14.1 Regra principal

A pontuação é a soma dos resultados das multiplicações acertadas.

Não usar tempo como bônus.

Não subtrair pontos por erro.

### 14.2 Fórmula

```text
pontuacaoTotal = pontuacaoTotal + respostaCorreta
```

ou:

```javascript
pontuacao += respostaCorreta;
```

### 14.3 Exemplo

Sequência de acertos:

```text
2 x 2 = 4
9 x 9 = 81
3 x 5 = 15
```

Pontuação:

```text
4 + 81 + 15 = 100
```

Resultado exibido:

```text
Pontuação: 100
Acertos: 3
```

---

## 15. Histórico das últimas contas

### 15.1 Objetivo

Exibir para a criança e para o responsável quais contas foram acertadas recentemente.

### 15.2 Regra

- Mostrar apenas contas acertadas.
- Mostrar no máximo 10 contas.
- A conta mais recente aparece no topo.
- Ao passar de 10 contas, remover a mais antiga da tela.

### 15.3 Formato

```text
Últimas contas:
3 x 5 = 15
9 x 9 = 81
2 x 2 = 4
```

### 15.4 Estrutura sugerida

```javascript
historico.unshift({
  numeroA: 3,
  numeroB: 5,
  resultado: 15
});

historico = historico.slice(0, 10);
```

---

## 16. Ranking local

### 16.1 Objetivo

Registrar os melhores resultados no próprio navegador.

### 16.2 Tecnologia

Usar `localStorage`.

Chave sugerida:

```text
tabuadaRunRankingV1
```

### 16.3 Estrutura de cada registro

```javascript
{
  apelido: "Ana",
  pontuacao: 684,
  acertos: 18,
  data: "2026-06-03T12:00:00.000Z"
}
```

### 16.4 Regras

- Salvar resultado ao fim da partida.
- Ordenar por maior pontuação.
- Em caso de empate, ordenar por maior número de acertos.
- Em novo empate, partida mais recente fica acima.
- Manter apenas os 10 melhores registros.
- Exibir ranking na tela inicial e na tela final.

### 16.5 Exemplo visual

```text
Ranking local
1. Ana — 684 pontos — 18 acertos
2. Papai — 520 pontos — 14 acertos
3. Ana — 410 pontos — 11 acertos
```

### 16.6 Privacidade

Não enviar dados para servidor.

Não coletar dados pessoais.

Usar apenas apelido.

---

## 17. Comportamento ao acertar

Quando o jogador acerta:

1. parar o timer da pergunta atual;
2. exibir feedback positivo;
3. fazer o personagem pular;
4. somar `respostaCorreta` à pontuação;
5. incrementar `acertos` em 1;
6. adicionar a conta ao histórico;
7. recalcular tempo da próxima pergunta;
8. gerar nova multiplicação;
9. limpar campo de resposta;
10. focar novamente o campo de resposta;
11. reiniciar timer.

### Feedback sugerido

```text
Acertou! +56 pontos
```

---

## 18. Comportamento ao errar

Quando o jogador erra:

1. parar o timer da pergunta atual;
2. perder 1 vida;
3. exibir resposta correta;
4. não somar pontos;
5. não incrementar acertos;
6. não adicionar ao histórico de acertos;
7. se vidas > 0, gerar nova multiplicação;
8. se vidas = 0, finalizar jogo.

### Feedback sugerido

```text
Ops! A resposta era 56.
```

---

## 19. Comportamento ao acabar o tempo

Quando o tempo chega a zero:

1. parar timer;
2. perder 1 vida;
3. mostrar mensagem de tempo esgotado;
4. mostrar resposta correta;
5. não somar pontos;
6. não incrementar acertos;
7. não adicionar ao histórico;
8. se vidas > 0, gerar nova multiplicação;
9. se vidas = 0, finalizar jogo.

### Feedback sugerido

```text
Tempo esgotado! A resposta era 42.
```

---

## 20. Personagem e obstáculo

### 20.1 Personagem

O personagem pode ser simples no MVP.

Sugestões:

- emoji de dinossauro: `🦖`;
- bloco colorido;
- personagem feito com CSS.

Para simplificar, usar inicialmente:

```text
🦖
```

### 20.2 Obstáculo

O obstáculo pode ser:

- emoji de cacto: `🌵`;
- bloco CSS;
- pedra simples.

Para simplificar, usar inicialmente:

```text
🌵
```

### 20.3 Animação

A animação mínima desejada:

- obstáculo se move da direita para a esquerda;
- personagem executa pulo quando há acerto;
- em erro ou tempo esgotado, pode haver animação curta de colisão ou tremor.

### 20.4 Simplificação permitida

A lógica do jogo pode ser baseada no timer da pergunta, não em colisão física perfeita.

Ou seja: para o MVP, não é obrigatório calcular colisão real. A sensação de obstáculo pode ser visual. A regra principal é a resposta correta dentro do tempo.

---

## 21. Estado do jogo

Estrutura sugerida:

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
  historico: [],
  intervaloTimer: null
};
```

---

## 22. Funções sugeridas

### 22.1 Inicialização

```javascript
function iniciarJogo() {}
function resetarEstado() {}
```

### 22.2 Conta

```javascript
function gerarNovaConta() {}
function calcularTempoPorPergunta() {}
```

### 22.3 Timer

```javascript
function iniciarTimer() {}
function pararTimer() {}
function tratarTempoEsgotado() {}
```

### 22.4 Resposta

```javascript
function verificarResposta() {}
function registrarAcerto() {}
function registrarErro() {}
```

### 22.5 Interface

```javascript
function atualizarTela() {}
function atualizarPlacar() {}
function atualizarHistorico() {}
function mostrarFeedback(mensagem, tipo) {}
function executarPulo() {}
```

### 22.6 Ranking

```javascript
function carregarRanking() {}
function salvarResultadoNoRanking() {}
function renderizarRanking() {}
```

### 22.7 Fim de jogo

```javascript
function finalizarJogo() {}
function jogarNovamente() {}
```

---

## 23. Pseudocódigo principal

```text
Ao clicar em iniciar:
    validar apelido
    resetar pontuação, vidas, acertos e histórico
    gerar nova conta
    iniciar timer
    mostrar tela do jogo

Ao responder:
    se jogo não está ativo, ignorar
    obter resposta digitada
    se resposta == respostaCorreta:
        registrar acerto
    senão:
        registrar erro

Ao registrar acerto:
    parar timer
    pontuação += respostaCorreta
    acertos += 1
    adicionar conta no histórico
    manter só últimas 10 contas
    executar pulo
    atualizar tela
    aguardar breve intervalo visual
    gerar nova conta
    iniciar novo timer

Ao registrar erro:
    parar timer
    vidas -= 1
    mostrar resposta correta
    se vidas <= 0:
        finalizar jogo
    senão:
        gerar nova conta
        iniciar novo timer

Ao tempo acabar:
    vidas -= 1
    mostrar resposta correta
    se vidas <= 0:
        finalizar jogo
    senão:
        gerar nova conta
        iniciar novo timer

Ao finalizar jogo:
    parar timer
    salvar ranking local
    mostrar tela final
```

---

## 24. Layout sugerido

### 24.1 Desktop

Em telas largas:

```text
┌────────────────────────────────────────────┬──────────────────────┐
│                 JOGO                       │      PLACAR          │
│                                            │ Pontuação: 100       │
│        7 x 8 = ?                           │ Acertos: 3           │
│        [ 56 ] [Responder]                  │ Vidas: ❤️❤️❤️        │
│                                            │ Tempo: 8s            │
│ 🦖                            🌵           │                      │
│                                            │ Últimas contas       │
│                                            │ 3 x 5 = 15           │
│                                            │ 9 x 9 = 81           │
└────────────────────────────────────────────┴──────────────────────┘
```

### 24.2 Celular

Em telas pequenas:

```text
Tabuada Run

7 x 8 = ?
[ 56 ]
[Responder]

Tempo: 8s
Pontuação: 100
Vidas: ❤️❤️❤️
Acertos: 3

🦖                  🌵

Últimas contas:
3 x 5 = 15
9 x 9 = 81
2 x 2 = 4
```

---

## 25. Eventos de teclado e toque

### 25.1 Teclado

- A tecla Enter deve enviar a resposta.
- Durante a partida, o foco deve permanecer no campo de resposta sempre que possível.

### 25.2 Toque/click

- O botão responder deve funcionar em celular e desktop.
- O botão iniciar deve funcionar em celular e desktop.
- O botão jogar novamente deve funcionar em celular e desktop.

---

## 26. Mensagens de feedback

Mensagens recomendadas:

| Situação | Mensagem |
|---|---|
| Acerto | `Acertou! +56 pontos` |
| Erro | `Ops! A resposta era 56.` |
| Tempo esgotado | `Tempo esgotado! A resposta era 56.` |
| Sem apelido | `Digite um apelido para começar.` |
| Fim de jogo | `Fim de jogo!` |

---

## 27. Requisitos visuais

O visual deve ser:

- alegre;
- infantil, mas não poluído;
- limpo;
- com bom contraste;
- com elementos grandes;
- compatível com celular;
- sem excesso de texto durante a partida.

Sugestão de elementos:

- fundo claro;
- chão em linha simples;
- personagem com emoji ou CSS;
- obstáculo com emoji ou CSS;
- botões arredondados;
- feedback visual com ícones como `✅`, `❌`, `⏰`.

---

## 28. Acessibilidade mínima

Implementar:

- `label` associado aos campos;
- botões com texto claro;
- fonte legível;
- contraste adequado;
- feedback textual além da cor;
- foco visível no campo de resposta;
- região de feedback com `aria-live`, se possível.

Exemplo:

```html
<div id="feedback" aria-live="polite"></div>
```

---

## 29. Responsividade

A página deve se adaptar a:

- desktop;
- notebook;
- tablet;
- celular.

Breakpoint sugerido:

```css
@media (max-width: 768px) {
  /* layout em coluna */
}
```

---

## 30. Ranking: detalhes de implementação

### 30.1 Salvar

Ao finalizar jogo:

1. carregar ranking existente do `localStorage`;
2. adicionar novo resultado;
3. ordenar;
4. manter os 10 primeiros;
5. salvar novamente.

### 30.2 Ordenação

Critério:

1. maior pontuação;
2. maior número de acertos;
3. data mais recente.

### 30.3 Exemplo de função

```javascript
function ordenarRanking(ranking) {
  return ranking.sort((a, b) => {
    if (b.pontuacao !== a.pontuacao) {
      return b.pontuacao - a.pontuacao;
    }

    if (b.acertos !== a.acertos) {
      return b.acertos - a.acertos;
    }

    return new Date(b.data) - new Date(a.data);
  });
}
```

---

## 31. Casos de teste obrigatórios

### 31.1 Início

- abrir página;
- tentar iniciar sem apelido;
- verificar mensagem de erro;
- digitar apelido;
- iniciar jogo.

Resultado esperado:

- jogo inicia com 3 vidas, 0 pontos e 0 acertos.

### 31.2 Geração de conta

- verificar várias contas geradas.

Resultado esperado:

- `numeroA` sempre entre 1 e 9;
- `numeroB` sempre entre 1 e 9.

### 31.3 Acerto

- responder corretamente.

Resultado esperado:

- pontuação soma o resultado;
- acertos incrementa 1;
- conta entra no histórico;
- personagem pula;
- nova conta aparece.

### 31.4 Erro

- responder incorretamente.

Resultado esperado:

- perde 1 vida;
- pontuação não muda;
- acertos não muda;
- histórico não muda;
- mostra resposta correta.

### 31.5 Tempo esgotado

- deixar tempo acabar.

Resultado esperado:

- perde 1 vida;
- mostra resposta correta;
- não soma pontos;
- nova pergunta aparece se ainda houver vidas.

### 31.6 Fim de jogo

- errar ou deixar o tempo acabar até vidas chegar a 0.

Resultado esperado:

- jogo termina;
- tela final aparece;
- ranking é atualizado.

### 31.7 Progressão de tempo

- alcançar 10 acertos.

Resultado esperado:

- tempo por pergunta muda de 10 para 9 segundos.

- alcançar 20 acertos.

Resultado esperado:

- tempo por pergunta muda para 8 segundos.

- alcançar 80 acertos ou mais.

Resultado esperado:

- tempo por pergunta permanece em 2 segundos.

### 31.8 Histórico

- acertar mais de 10 contas.

Resultado esperado:

- histórico mostra somente as últimas 10 contas;
- a mais recente fica no topo.

### 31.9 Ranking local

- finalizar várias partidas.

Resultado esperado:

- ranking salva resultados;
- ranking ordena corretamente;
- ranking mantém no máximo 10 registros.

### 31.10 Responsividade

- testar em largura de celular.

Resultado esperado:

- conteúdo não fica cortado;
- botões continuam utilizáveis;
- campo de resposta continua visível;
- histórico não domina a tela.

---

## 32. Critérios de aceite do MVP

O MVP será considerado concluído quando:

- o jogo rodar apenas com HTML, CSS e JavaScript;
- o jogo funcionar no navegador sem instalação;
- for possível publicar no GitHub Pages;
- a criança conseguir iniciar uma partida com apelido;
- as contas forem geradas de 1 a 9;
- a resposta correta fizer o personagem pular;
- a pontuação for a soma dos resultados corretos;
- o jogo começar com 3 vidas;
- erro tirar 1 vida;
- tempo esgotado tirar 1 vida;
- tempo começar em 10 segundos;
- tempo reduzir 1 segundo a cada 10 acertos;
- tempo mínimo ser 2 segundos;
- histórico mostrar últimas 10 contas acertadas;
- ranking local salvar os 10 melhores resultados;
- a interface funcionar em desktop e celular.

---

## 33. Publicação no GitHub Pages

Para publicar:

1. criar repositório no GitHub;
2. enviar os arquivos para o repositório;
3. acessar configurações do repositório;
4. entrar em Pages;
5. selecionar branch principal;
6. selecionar pasta raiz, se os arquivos estiverem na raiz;
7. salvar;
8. acessar o endereço publicado pelo GitHub Pages.

A aplicação deve funcionar como site estático.

---

## 34. Melhorias futuras fora do MVP

Possíveis versões futuras:

- seleção de tabuadas específicas;
- modo treino sem perda de vida;
- modo desafio;
- sons;
- personagens desbloqueáveis;
- estatísticas de erros;
- painel para pais;
- painel para professores;
- ranking online;
- exportação de desempenho;
- fases por dificuldade;
- modo divisão, soma ou subtração;
- suporte a múltiplos perfis locais.

Não implementar essas melhorias no MVP sem solicitação explícita.

---

## 35. Observações finais

A prioridade do projeto é fazer um jogo educativo simples, funcional e agradável.

A primeira versão deve favorecer:

- clareza;
- estabilidade;
- baixa complexidade;
- facilidade de manutenção;
- facilidade de publicação;
- boa experiência para criança.

Evitar transformar o MVP em uma aplicação complexa.

