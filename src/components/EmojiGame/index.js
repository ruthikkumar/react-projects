/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.

import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {
    clickedEmojis: [],
    isGameOver: false,
    score: 0,
    topScore: 0,
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  onClickEmoji = id => {
    const {clickedEmojis, score} = this.state
    const {emojisList} = this.props

    if (clickedEmojis.includes(id)) {
      // already clicked → lose game
      this.setState({isGameOver: true})
    } else {
      const newScore = score + 1
      const updatedClicked = [...clickedEmojis, id]

      if (newScore === emojisList.length) {
        // all clicked → win
        this.setState({
          score: newScore,
          isGameOver: true,
          clickedEmojis: updatedClicked,
        })
      } else {
        this.setState({
          score: newScore,
          clickedEmojis: updatedClicked,
        })
      }
    }
  }

  onClickPlayAgain = () => {
    this.setState(prevState => ({
      clickedEmojis: [],
      isGameOver: false,
      topScore:
        prevState.score > prevState.topScore
          ? prevState.score
          : prevState.topScore,
      score: 0,
    }))
  }

  render() {
    const {score, topScore, isGameOver} = this.state
    const {emojisList} = this.props
    const shuffledList = this.shuffledEmojisList()
    return (
      <div className="app-container">
        <NavBar score={score} topScore={topScore} isGameOver={isGameOver} />
        <div className="emoji-game-body">
          {isGameOver ? (
            <WinOrLoseCard
              isWon={score === emojisList.length}
              score={score}
              totalScore={emojisList.length}
              onClickPlayAgain={this.onClickPlayAgain}
            />
          ) : (
            <ul className="emojis-list-container">
              {shuffledList.map(eachEmoji => (
                <EmojiCard
                  key={eachEmoji.id}
                  eachEmoji={eachEmoji}
                  onClickEmoji={this.onClickEmoji}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default EmojiGame
