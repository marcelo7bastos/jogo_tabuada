(function () {
  'use strict';

  const resultados = document.getElementById('resultados');
  const resumo = document.getElementById('resumo');
  const funcoes = window.TabuadaRun.funcoes;
  let total = 0;
  let falhas = 0;

  function testar(nome, verificacao) {
    total += 1;
    const item = document.createElement('li');

    try {
      verificacao();
      item.className = 'ok';
      item.textContent = `OK - ${nome}`;
    } catch (erro) {
      falhas += 1;
      item.className = 'falha';
      item.textContent = `FALHA - ${nome}: ${erro.message}`;
    }

    resultados.appendChild(item);
  }

  function afirmar(condicao, mensagem) {
    if (!condicao) {
      throw new Error(mensagem);
    }
  }

  testar('calcula tempo inicial com 0 acertos', () => {
    afirmar(funcoes.calcularTempoPorPergunta(0) === 15, 'tempo deveria ser 15');
  });

  testar('reduz tempo ao chegar em 10 acertos', () => {
    afirmar(funcoes.calcularTempoPorPergunta(10) === 14, 'tempo deveria ser 14');
  });

  testar('reduz tempo ao chegar em 20 acertos', () => {
    afirmar(funcoes.calcularTempoPorPergunta(20) === 13, 'tempo deveria ser 13');
  });

  testar('mantem tempo minimo de 6 segundos', () => {
    afirmar(funcoes.calcularTempoPorPergunta(90) === 6, 'tempo deveria ser 6');
    afirmar(funcoes.calcularTempoPorPergunta(200) === 6, 'tempo deveria continuar 6');
  });

  testar('gera contas com fatores entre 1 e 9', () => {
    for (let i = 0; i < 300; i += 1) {
      const conta = funcoes.gerarConta();
      afirmar(conta.numeroA >= 1 && conta.numeroA <= 9, 'numeroA fora da faixa');
      afirmar(conta.numeroB >= 1 && conta.numeroB <= 9, 'numeroB fora da faixa');
      afirmar(conta.respostaCorreta === conta.numeroA * conta.numeroB, 'produto incorreto');
    }
  });

  testar('normaliza resposta numerica valida', () => {
    afirmar(funcoes.normalizarResposta(' 56 ') === 56, 'deveria retornar 56');
  });

  testar('trata resposta vazia e texto como invalida', () => {
    afirmar(funcoes.normalizarResposta('') === null, 'vazio deveria ser null');
    afirmar(funcoes.normalizarResposta('abc') === null, 'texto deveria ser null');
    afirmar(funcoes.normalizarResposta('4,2') === null, 'virgula deveria ser null');
  });

  testar('verifica resposta correta', () => {
    afirmar(funcoes.ehRespostaCorreta(42, 42), '42 deveria estar correto');
    afirmar(!funcoes.ehRespostaCorreta(null, 42), 'null deveria estar errado');
    afirmar(!funcoes.ehRespostaCorreta(40, 42), '40 deveria estar errado');
  });

  testar('historico guarda somente os 10 acertos mais recentes', () => {
    let historico = [];

    for (let i = 1; i <= 12; i += 1) {
      historico = funcoes.adicionarAcertoAoHistorico(historico, {
        numeroA: i,
        numeroB: 1,
        respostaCorreta: i
      });
    }

    afirmar(historico.length === 10, 'historico deveria ter 10 itens');
    afirmar(historico[0].numeroA === 12, 'mais recente deveria estar no topo');
    afirmar(historico[9].numeroA === 3, 'mais antigo exibido deveria ser 3');
  });

  testar('ranking ordena por pontuacao, acertos e data recente', () => {
    const ranking = funcoes.ordenarRanking([
      { apelido: 'A', pontuacao: 100, acertos: 5, data: '2026-06-03T10:00:00.000Z' },
      { apelido: 'B', pontuacao: 200, acertos: 4, data: '2026-06-03T09:00:00.000Z' },
      { apelido: 'C', pontuacao: 200, acertos: 6, data: '2026-06-03T08:00:00.000Z' },
      { apelido: 'D', pontuacao: 200, acertos: 6, data: '2026-06-03T11:00:00.000Z' }
    ]);

    afirmar(ranking[0].apelido === 'D', 'D deveria ficar em primeiro');
    afirmar(ranking[1].apelido === 'C', 'C deveria ficar em segundo');
    afirmar(ranking[2].apelido === 'B', 'B deveria ficar em terceiro');
    afirmar(ranking[3].apelido === 'A', 'A deveria ficar em quarto');
  });

  testar('limita listas ao tamanho informado', () => {
    const lista = funcoes.limitarLista([1, 2, 3, 4], 2);
    afirmar(lista.length === 2, 'lista deveria ter 2 itens');
    afirmar(lista[0] === 1 && lista[1] === 2, 'deveria manter os primeiros itens');
  });

  if (falhas === 0) {
    resumo.className = 'ok';
    resumo.textContent = `${total} testes passaram.`;
  } else {
    resumo.className = 'falha';
    resumo.textContent = `${falhas} de ${total} testes falharam.`;
  }
})();
