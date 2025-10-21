import { Component, signal } from '@angular/core';
import { Card } from './card/card';

enum GameState {
  Waiting,
  Discarding,
  Informing,
  Playing
}

@Component({
  selector: 'app-root',
  imports: [Card],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {



  cards = signal<Array<{ color: string; value: string }>>([
    { color: 'red', value: '1' },
    { color: 'green', value: '2' },
    { color: 'blue', value: '3' },
    { color: 'yellow', value: '4' },
    { color: 'white', value: '5' }
  ]);

  mycards = signal<Array<{ color: string; value: string }>>([
    { color: 'unknown', value: 'unknown' },
    { color: 'unknown', value: 'unknown' },
    { color: 'unknown', value: 'unknown' },
    { color: 'unknown', value: 'unknown' },
    { color: 'unknown', value: 'unknown' }
  ]);

  selectedCardIndex = signal<number | null>(null);

  state = signal<GameState>(GameState.Waiting);

  players = signal<Array<{ hand: Array<{ color: string; value: string }> }>>([
    { hand: [
      { color: 'red', value: '1' },
      { color: 'green', value: '2' },
      { color: 'blue', value: '3' },
      { color: 'yellow', value: '4' },
      { color: 'white', value: '5' }
    ] },
    { hand: [
      { color: 'red', value: '2' },
      { color: 'green', value: '3' },
      { color: 'blue', value: '4' },
      { color: 'yellow', value: '5' },
      { color: 'white', value: '1' }
    ] }
  ]);

  constructor() {}

  giveInformation() {
    this.state.set(GameState.Informing);
    console.log('Giving information to a player');
  }

  discardCard() {
    this.state.set(GameState.Discarding);
    console.log('Card discarded from App component');
  }

  playCard() {
    this.state.set(GameState.Playing);
    console.log('Card played from App component');
  }

  cancelAction() {
    this.state.set(GameState.Waiting);
    console.log('Action cancelled');
  }
}
function Control(arg0: string, arg1: any[]) {
  throw new Error('Function not implemented.');
}

