(function () {
  'use strict';

  const VIDAS_INICIAIS = 3;
  const TEMPO_INICIAL = 15;
  const TEMPO_MINIMO = 6;
  const REDUZIR_TEMPO_A_CADA_ACERTOS = 10;
  const LIMITE_HISTORICO = 10;
  const LIMITE_RANKING = 10;
  const CHAVE_RANKING = 'tabuadaRunRankingV1';
  const PAUSA_FEEDBACK_MS = 800;

  const estado = {
    jogador: '',
    emJogo: false,
    aguardandoFeedback: false,
    vidas: VIDAS_INICIAIS,
    pontuacao: 0,
    acertos: 0,
    numeroA: 0,
    numeroB: 0,
    respostaCorreta: 0,
    tempoAtual: TEMPO_INICIAL,
    tempoRestante: TEMPO_INICIAL,
    historico: [],
    intervaloTimer: null
  };

  let elementos = {};

  function sortearNumeroTabuada() {
    return Math.floor(Math.random() * 9) + 1;
  }

  function gerarConta() {
    const numeroA = sortearNumeroTabuada();
    const numeroB = sortearNumeroTabuada();

    return {
      numeroA,
      numeroB,
      respostaCorreta: numeroA * numeroB
    };
  }

  function calcularTempoPorPergunta(acertos) {
    const reducao = Math.floor(acertos / REDUZIR_TEMPO_A_CADA_ACERTOS);
    return Math.max(TEMPO_MINIMO, TEMPO_INICIAL - reducao);
  }

  function normalizarResposta(valor) {
    const texto = String(valor).trim();

    if (texto === '' || !/^\d+$/.test(texto)) {
      return null;
    }

    return Number(texto);
  }

  function ehRespostaCorreta(resposta, respostaCorreta) {
    return resposta === respostaCorreta;
  }

  function adicionarAcertoAoHistorico(historico, conta) {
    return [
      {
        numeroA: conta.numeroA,
        numeroB: conta.numeroB,
        resultado: conta.respostaCorreta
      },
      ...historico
    ].slice(0, LIMITE_HISTORICO);
  }

  function ordenarRanking(ranking) {
    return [...ranking].sort((a, b) => {
      if (b.pontuacao !== a.pontuacao) {
        return b.pontuacao - a.pontuacao;
      }

      if (b.acertos !== a.acertos) {
        return b.acertos - a.acertos;
      }

      return new Date(b.data) - new Date(a.data);
    });
  }

  function limitarLista(lista, limite) {
    return lista.slice(0, limite);
  }

  function criarEstadoInicial(jogador) {
    return {
      jogador,
      emJogo: true,
      aguardandoFeedback: false,
      vidas: VIDAS_INICIAIS,
      pontuacao: 0,
      acertos: 0,
      numeroA: 0,
      numeroB: 0,
      respostaCorreta: 0,
      tempoAtual: TEMPO_INICIAL,
      tempoRestante: TEMPO_INICIAL,
      historico: [],
      intervaloTimer: null
    };
  }

  function criarResultadoRanking(estadoAtual) {
    return {
      apelido: estadoAtual.jogador,
      pontuacao: estadoAtual.pontuacao,
      acertos: estadoAtual.acertos,
      data: new Date().toISOString()
    };
  }

  function selecionarElementos() {
    elementos = {
      telaInicial: document.getElementById('tela-inicial'),
      telaJogo: document.getElementById('tela-jogo'),
      telaFinal: document.getElementById('tela-final'),
      formInicio: document.getElementById('form-inicio'),
      apelido: document.getElementById('apelido'),
      erroApelido: document.getElementById('erro-apelido'),
      formResposta: document.getElementById('form-resposta'),
      resposta: document.getElementById('resposta'),
      botaoResponder: document.getElementById('botao-responder'),
      pergunta: document.getElementById('pergunta'),
      feedback: document.getElementById('feedback'),
      personagem: document.getElementById('personagem'),
      obstaculo: document.getElementById('obstaculo'),
      barraTempo: document.getElementById('barra-tempo-preenchida'),
      pontuacao: document.getElementById('pontuacao'),
      acertos: document.getElementById('acertos'),
      vidas: document.getElementById('vidas'),
      historico: document.getElementById('historico'),
      rankingInicial: document.getElementById('ranking-inicial'),
      rankingFinal: document.getElementById('ranking-final'),
      finalJogador: document.getElementById('final-jogador'),
      finalPontuacao: document.getElementById('final-pontuacao'),
      finalAcertos: document.getElementById('final-acertos'),
      botaoJogarNovamente: document.getElementById('botao-jogar-novamente'),
      botaoFinalInicio: document.getElementById('botao-final-inicio'),
      botaoVoltarInicio: document.getElementById('botao-voltar-inicio')
    };
  }

  function temElementosDaAplicacao() {
    return Boolean(elementos.telaInicial && elementos.formInicio && elementos.formResposta);
  }

  function trocarTela(telaAtiva) {
    [elementos.telaInicial, elementos.telaJogo, elementos.telaFinal].forEach((tela) => {
      const ativa = tela === telaAtiva;
      tela.hidden = !ativa;
      tela.classList.toggle('tela-ativa', ativa);
    });
  }

  function resetarEstado(jogador) {
    pararTimer();
    Object.assign(estado, criarEstadoInicial(jogador));
  }

  function iniciarJogo() {
    const jogador = elementos.apelido.value.trim();

    if (!jogador) {
      elementos.erroApelido.textContent = 'Digite um apelido para comecar.';
      elementos.apelido.focus();
      return;
    }

    elementos.erroApelido.textContent = '';
    resetarEstado(jogador.slice(0, 20));
    trocarTela(elementos.telaJogo);
    atualizarPlacar();
    atualizarHistorico();
    mostrarFeedback('', '');
    gerarNovaConta();
  }

  function gerarNovaConta() {
    const conta = gerarConta();
    estado.numeroA = conta.numeroA;
    estado.numeroB = conta.numeroB;
    estado.respostaCorreta = conta.respostaCorreta;
    estado.tempoAtual = calcularTempoPorPergunta(estado.acertos);
    estado.tempoRestante = estado.tempoAtual;
    estado.aguardandoFeedback = false;

    elementos.pergunta.textContent = `${estado.numeroA} x ${estado.numeroB} = ?`;
    elementos.resposta.value = '';
    elementos.resposta.disabled = false;
    elementos.botaoResponder.disabled = false;
    atualizarTimerVisual();
    reiniciarObstaculo();
    iniciarTimer();
    focarResposta();
  }

  function iniciarTimer() {
    pararTimer();
    atualizarVelocidadeObstaculo();

    estado.intervaloTimer = window.setInterval(() => {
      estado.tempoRestante -= 1;
      atualizarTimerVisual();

      if (estado.tempoRestante <= 0) {
        registrarTempoEsgotado();
      }
    }, 1000);
  }

  function pararTimer() {
    if (estado.intervaloTimer) {
      window.clearInterval(estado.intervaloTimer);
      estado.intervaloTimer = null;
    }
  }

  function verificarResposta() {
    if (!estado.emJogo || estado.aguardandoFeedback) {
      return;
    }

    const resposta = normalizarResposta(elementos.resposta.value);

    if (ehRespostaCorreta(resposta, estado.respostaCorreta)) {
      registrarAcerto();
    } else {
      registrarErro();
    }
  }

  function registrarAcerto() {
    pararTimer();
    bloquearResposta();

    estado.pontuacao += estado.respostaCorreta;
    estado.acertos += 1;
    estado.historico = adicionarAcertoAoHistorico(estado.historico, {
      numeroA: estado.numeroA,
      numeroB: estado.numeroB,
      respostaCorreta: estado.respostaCorreta
    });

    atualizarPlacar();
    atualizarHistorico();
    mostrarFeedback(`Acertou! +${estado.respostaCorreta} pontos`, 'acerto');
    executarPulo();
    proximaRodadaDepoisDaPausa();
  }

  function registrarErro() {
    pararTimer();
    bloquearResposta();

    estado.vidas -= 1;
    atualizarPlacar();
    mostrarFeedback(`Ops! A resposta era ${estado.respostaCorreta}.`, 'erro');
    executarColisao();

    if (estado.vidas <= 0) {
      finalizarJogoDepoisDaPausa();
      return;
    }

    proximaRodadaDepoisDaPausa();
  }

  function registrarTempoEsgotado() {
    if (!estado.emJogo || estado.aguardandoFeedback) {
      return;
    }

    pararTimer();
    bloquearResposta();

    estado.vidas -= 1;
    atualizarPlacar();
    mostrarFeedback(`Tempo esgotado! A resposta era ${estado.respostaCorreta}.`, 'tempo');
    executarColisao();

    if (estado.vidas <= 0) {
      finalizarJogoDepoisDaPausa();
      return;
    }

    proximaRodadaDepoisDaPausa();
  }

  function bloquearResposta() {
    estado.aguardandoFeedback = true;
    elementos.resposta.disabled = true;
    elementos.botaoResponder.disabled = true;
  }

  function proximaRodadaDepoisDaPausa() {
    window.setTimeout(() => {
      if (estado.emJogo) {
        gerarNovaConta();
      }
    }, PAUSA_FEEDBACK_MS);
  }

  function finalizarJogoDepoisDaPausa() {
    window.setTimeout(finalizarJogo, PAUSA_FEEDBACK_MS);
  }

  function finalizarJogo() {
    estado.emJogo = false;
    pararTimer();
    elementos.resposta.disabled = true;
    elementos.botaoResponder.disabled = true;

    salvarResultadoNoRanking();
    elementos.finalJogador.textContent = estado.jogador;
    elementos.finalPontuacao.textContent = String(estado.pontuacao);
    elementos.finalAcertos.textContent = String(estado.acertos);
    renderizarRanking(elementos.rankingFinal);
    trocarTela(elementos.telaFinal);
  }

  function atualizarPlacar() {
    elementos.pontuacao.textContent = String(estado.pontuacao);
    elementos.acertos.textContent = String(estado.acertos);
    elementos.vidas.textContent = String(estado.vidas);
  }

  function atualizarHistorico() {
    elementos.historico.innerHTML = '';

    if (estado.historico.length === 0) {
      const item = document.createElement('li');
      item.className = 'lista-vazia';
      item.textContent = 'Nenhuma conta acertada ainda.';
      elementos.historico.appendChild(item);
      return;
    }

    estado.historico.forEach((conta) => {
      const item = document.createElement('li');
      item.textContent = `${conta.numeroA} x ${conta.numeroB} = ${conta.resultado}`;
      elementos.historico.appendChild(item);
    });
  }

  function atualizarTimerVisual() {
    const percentual = estado.tempoAtual > 0
      ? Math.max(0, (estado.tempoRestante / estado.tempoAtual) * 100)
      : 0;

    elementos.barraTempo.style.width = `${percentual}%`;
    elementos.barraTempo.style.backgroundColor = percentual <= 30 ? '#c73535' : '#1f8a54';
  }

  function atualizarVelocidadeObstaculo() {
    elementos.obstaculo.style.animationDuration = `${estado.tempoAtual}s`;
  }

  function reiniciarObstaculo() {
    atualizarVelocidadeObstaculo();
    elementos.obstaculo.classList.remove('obstaculo-correndo');
    void elementos.obstaculo.offsetWidth;
    elementos.obstaculo.classList.add('obstaculo-correndo');
  }

  function mostrarFeedback(mensagem, tipo) {
    elementos.feedback.textContent = mensagem;
    elementos.feedback.className = `feedback ${tipo || ''}`.trim();
  }

  function executarPulo() {
    reiniciarAnimacao(elementos.personagem, 'pulando');
  }

  function executarColisao() {
    reiniciarAnimacao(elementos.personagem, 'colisao');
  }

  function reiniciarAnimacao(elemento, classe) {
    elemento.classList.remove(classe);
    void elemento.offsetWidth;
    elemento.classList.add(classe);
  }

  function focarResposta() {
    window.setTimeout(() => elementos.resposta.focus(), 0);
  }

  function carregarRanking() {
    try {
      const bruto = window.localStorage.getItem(CHAVE_RANKING);
      const ranking = bruto ? JSON.parse(bruto) : [];
      return Array.isArray(ranking) ? ranking : [];
    } catch (erro) {
      return [];
    }
  }

  function salvarRanking(ranking) {
    window.localStorage.setItem(CHAVE_RANKING, JSON.stringify(ranking));
  }

  function salvarResultadoNoRanking() {
    const rankingAtual = carregarRanking();
    const atualizado = limitarLista(
      ordenarRanking([...rankingAtual, criarResultadoRanking(estado)]),
      LIMITE_RANKING
    );

    salvarRanking(atualizado);
  }

  function renderizarRanking(listaElemento) {
    const ranking = carregarRanking();
    listaElemento.innerHTML = '';

    if (ranking.length === 0) {
      const item = document.createElement('li');
      item.className = 'lista-vazia';
      item.textContent = 'Ainda nao ha resultados.';
      listaElemento.appendChild(item);
      return;
    }

    ranking.forEach((resultado) => {
      const item = document.createElement('li');
      item.textContent = `${resultado.apelido} - ${resultado.pontuacao} pontos - ${resultado.acertos} acertos`;
      listaElemento.appendChild(item);
    });
  }

  function voltarAoInicio() {
    pararTimer();
    estado.emJogo = false;
    renderizarRanking(elementos.rankingInicial);
    trocarTela(elementos.telaInicial);
    elementos.apelido.focus();
  }

  function registrarEventos() {
    elementos.formInicio.addEventListener('submit', (evento) => {
      evento.preventDefault();
      iniciarJogo();
    });

    elementos.formResposta.addEventListener('submit', (evento) => {
      evento.preventDefault();
      verificarResposta();
    });

    elementos.botaoJogarNovamente.addEventListener('click', () => {
      resetarEstado(estado.jogador);
      trocarTela(elementos.telaJogo);
      atualizarPlacar();
      atualizarHistorico();
      mostrarFeedback('', '');
      gerarNovaConta();
    });

    elementos.botaoFinalInicio.addEventListener('click', voltarAoInicio);
    elementos.botaoVoltarInicio.addEventListener('click', voltarAoInicio);
  }

  function inicializarAplicacao() {
    selecionarElementos();

    if (!temElementosDaAplicacao()) {
      return;
    }

    registrarEventos();
    renderizarRanking(elementos.rankingInicial);
    trocarTela(elementos.telaInicial);
  }

  window.TabuadaRun = {
    constantes: {
      VIDAS_INICIAIS,
      TEMPO_INICIAL,
      TEMPO_MINIMO,
      LIMITE_HISTORICO,
      LIMITE_RANKING,
      CHAVE_RANKING
    },
    funcoes: {
      sortearNumeroTabuada,
      gerarConta,
      calcularTempoPorPergunta,
      normalizarResposta,
      ehRespostaCorreta,
      adicionarAcertoAoHistorico,
      ordenarRanking,
      limitarLista,
      criarEstadoInicial,
      criarResultadoRanking
    }
  };

  document.addEventListener('DOMContentLoaded', inicializarAplicacao);
})();
