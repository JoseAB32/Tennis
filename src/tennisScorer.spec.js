import TennisScorer from "./tennisScorer.js";

describe("TennisScorer", () => {
  //Empieza sin puntos     --> "Love - Love"
  it("game empieza con ambos en cero", () => {
    const scorer = new TennisScorer();
    expect(scorer.showScore()).toEqual("Love - Love");
  });

  it("Jugador 1 marca un punto y el jugador en cero", () => {
    const scorer = new TennisScorer();
    scorer.player1Scores();
    expect(scorer.showScore()).toEqual("15 - Love");
  });

  it("Jugador 1 marca 2 puntos y jugador 2 en cero", () => {
    const scorer = new TennisScorer();
    scorer.player1Scores();
    scorer.player1Scores();
    expect(scorer.showScore()).toEqual("30 - Love");
  });
  it("El Jugador 1 marca 3 puntos y jugador 2 en 0", () => {
    const scorer = new TennisScorer();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player1Scores();
    expect(scorer.showScore()).toEqual("40 - Love");
  });

  //Jugador 1 marca 4 puntos y gana el juego
  it("El Jugador 1 marca 4 puntos y gana el juego", () => {
    const scorer = new TennisScorer();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player1Scores();
    expect(scorer.showScore()).toEqual("Game for Player 1");
  });

  //Jugador 2 marca 1 punto y jugador 1 en cero --> "Love - 15"
  it("Jugador 2 marca un punto y el jugador en cero", () => {
    const scorer = new TennisScorer();
    scorer.player2Scores();
    expect(scorer.showScore()).toEqual("Love - 15");
  });

  //Jugador 2 marca 2 puntos y jugador 1 en cero --> "Love - 30"
  it("Jugador 2 marca 2 puntos y jugador 1 en cero", () => {
    const scorer = new TennisScorer();
    scorer.player2Scores();
    scorer.player2Scores();
    expect(scorer.showScore()).toEqual("Love - 30");
  });

  //Jugador 2 marca 3 puntos y jugador 1 en cero --> "Love - 40"  
  it("Jugador 2 marca 3 puntos y jugador 1 en cero", () => {
    const scorer = new TennisScorer();
    scorer.player2Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    expect(scorer.showScore()).toEqual("Love - 40");
  });

  //Jugador 2 marca 4 puntos y gana el juego
  it("El Jugador 2 marca 4 puntos y gana el juego", () => {
    const scorer = new TennisScorer();
    scorer.player2Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    expect(scorer.showScore()).toEqual("Game for Player 2");
  });

  //empate 1-1 --> "15 - 15"
  it("empate 1-1", () => {
    const scorer = new TennisScorer();
    scorer.player1Scores();
    scorer.player2Scores();
    expect(scorer.showScore()).toEqual("15 - 15");
  });

  //empate 2-2 --> "30 - 30"
  it("empate 2-2", () => {
    const scorer = new TennisScorer();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    expect(scorer.showScore()).toEqual("30 - 30");
  });

  //empate 3-3 --> "Deuce"
  it("empate 3-3", () => {
    const scorer = new TennisScorer();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    expect(scorer.showScore()).toEqual("Deuce");
  });

  //Jugador 1 ventaja 4-3 --> "Advantage Player 1"
  it("Jugador 1 ventaja 4-3", () => {
    const scorer = new TennisScorer();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    expect(scorer.showScore()).toEqual("Advantage Player 1");
  });

  //Jugador 2 ventaja 3-4 --> "Advantage Player 2"  
  it("Jugador 2 ventaja 3-4", () => {
    const scorer = new TennisScorer();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    expect(scorer.showScore()).toEqual("Advantage Player 2");
  } );

  //Jugador 1 gana el juego desde ventaja 5-3 --> "Game for Player 1"
  it("Jugador 1 gana el juego desde ventaja 5-3", () => {
    const scorer = new TennisScorer();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    expect(scorer.showScore()).toEqual("Game for Player 1");
  } );

  //Jugador 2 gana el juego desde ventaja 3-5 --> "Game for Player 2"
  it("Jugador 2 gana el juego desde ventaja 3-5", () => {
    const scorer = new TennisScorer();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player1Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    scorer.player2Scores();
    expect(scorer.showScore()).toEqual("Game for Player 2");
  } );

});
