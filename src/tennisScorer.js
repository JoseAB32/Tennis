class TennisScorer {
  constructor() {
    this.player1Points = 0;
    this.player2Points = 0;
  }

  ObtenerPuntos(puntos) {

    switch (puntos) {
      case 0: return "Love";
      case 1: return "15";
      case 2: return "30";
      case 3: return "40";
      default: return "Game";
    }
  } 

  showScore() {

    if (this.player1Points >= 3 && this.player2Points >= 3) {
      if (this.player1Points === this.player2Points) {
        return "Deuce";
      }
      if (this.player1Points === this.player2Points + 1) {
        return "Advantage Player 1";
      }
      if (this.player2Points === this.player1Points + 1) {
        return "Advantage Player 2";
      }
    }  

    if (this.player1Points >= 4 && this.player1Points - this.player2Points >= 2) {  
      return "Game for Player 1";
    }

    if (this.player2Points >= 4 && this.player2Points - this.player1Points >= 2) {  
      return "Game for Player 2";
    }

    return `${this.ObtenerPuntos(this.player1Points)} - ${this.ObtenerPuntos(this.player2Points)}`; 
  }

  player1Scores() {
    this.player1Points++;
  }
  
  player2Scores() {
    this.player2Points++;
  }
}
export default TennisScorer;
