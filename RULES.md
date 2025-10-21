# Hanabi Game Rules

## Objective

The objective of Hanabi is to collaboratively create a beautiful fireworks display by playing cards in the correct order. Players must work together to play cards of the same color in ascending order from 1 to 5.

## Actions

Players can take the following actions on their turn:

1. **Give Information**: Provide a clue to another player about the color or value of a card in their hand.
  In this moment, you have to select a player area and the options of hints will appear. And for the player receiving the hint, the cards that match the hint will be highlighted and it's value or color will be revealed.
2. **Discard Card**: Discard a card from their hand to gain a clue token.
  In this moment, you have to select a card from your hand to discard. The discarded card will be removed from your hand and a clue token will be added to the pool.
3. **Play Card**: Play a card from their hand onto the table in the correct position.
  In this moment, you have to select a card from your hand to play. If the card is played in the correct position, it will be added to the fireworks display. If not, a fuse token will be lost.
4. **Cancel Action**: Cancel the current action and return to the waiting state.
  In this moment, you have to confirm the cancellation of the action. All selected cards will be deselected and the game will return to the waiting state.

## Game States

The game has the following states:

- **Waiting**: The game is waiting for a player to take an action.
- **Informing**: A player is giving information to another player.
- **Discarding**: A player is discarding a card from their hand.
- **Playing**: A player is playing a card from their hand.
