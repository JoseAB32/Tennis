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
    return `${this.ObtenerPuntos(this.player1Points)} - ${this.ObtenerPuntos(this.player2Points)}`; 
  }

  player1Scores() {
    this.player1Points++;
  }
  
  player2Scores() {
    this.player1Points++;
  }
}
export default TennisScorer;
