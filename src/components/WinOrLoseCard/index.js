// Write your code here.
import {Component} from 'react'
import './index.css'

class WinOrLoseCard extends Component {
  render() {
    const {isWon, score, totalScore, onClickPlayAgain} = this.props
    const resultImg = isWon
      ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

    const resultText = isWon ? 'You Won' : 'You Lose'
    const scoreLabel = isWon ? 'Best Score' : 'Score'
    return (
      <div className="win-or-lose-card">
        <div className="details-section">
          <h1 className="game-status">{resultText}</h1>
          <p className="current-score-label">{scoreLabel}</p>
          <p className="current-score-value">
            {score}/{totalScore}
          </p>
          <button className="play-again-button" onClick={onClickPlayAgain}>
            Play Again
          </button>
        </div>
        <div className="image-section">
          <img
            src={resultImg}
            alt="win or lose"
            className="win-or-lose-image"
          />
        </div>
      </div>
    )
  }
}

export default WinOrLoseCard
