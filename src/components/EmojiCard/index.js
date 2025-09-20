// Write your code here.
import {Component} from 'react'
import './index.css'

class EmojiCard extends Component {
  render() {
    const {eachEmoji, onClickEmoji} = this.props
    const {id, emojiName, emojiUrl} = eachEmoji
    const onEmojiClick = () => {
      onClickEmoji(id)
    }
    return (
      <li className="emoji-item">
        <button className="emoji-btn" onClick={onEmojiClick}>
          <img src={emojiUrl} alt={emojiName} className="emoji-icon" />
        </button>
      </li>
    )
  }
}

export default EmojiCard
