# Tabuada Run

Jogo educativo estatico para praticar multiplicacoes de 1 a 9. A crianca responde a conta para fazer o personagem pular o obstaculo.

## Como abrir

Abra `index.html` diretamente no navegador ou rode um servidor local simples:

```bash
python -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000
```

## Como jogar

1. Informe um apelido curto.
2. Clique em `Iniciar jogo`.
3. Digite a resposta da multiplicacao.
4. Envie com Enter ou com o botao `Responder`.
5. A partida termina quando as 3 vidas acabam.

## Regras do MVP

- Multiplicacoes de 1 a 9 por 1 a 9.
- Pontuacao igual a soma dos resultados corretos.
- 3 vidas por partida.
- Erro ou tempo esgotado tira 1 vida.
- Tempo inicial de 15 segundos.
- A cada 10 acertos, o tempo reduz 1 segundo.
- Tempo minimo de 6 segundos.
- Historico mostra as ultimas 10 contas acertadas.
- Ranking local salva os 10 melhores resultados no `localStorage`.

## Testes leves

Abra `testes.html` no navegador para executar os testes das regras puras do jogo.

Os testes cobrem:

- geracao de contas;
- progressao de tempo;
- validacao de resposta;
- historico limitado a 10 itens;
- ordenacao do ranking.

## Publicacao no GitHub Pages

Publique os arquivos na raiz do repositorio e configure o GitHub Pages para servir a branch principal pela pasta raiz.
