import { Component, input, model, output } from '@angular/core';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.scss'
})
export class Card {
  play = output<void>();
  discard = output<void>();

  color = input<string>('red');
  value = input<string>('1');
  index = input<number>(0);
  owner = input<number>(0);
  isSelected = model<boolean>(false);

  selectedCard = output<void>();

  constructor() {
    this.play.subscribe(() => {
      console.log('Card played');
    });
    this.discard.subscribe(() => {
      console.log('Card discarded');
    });
  }

  onCardSelect() {
    this.isSelected.set(!this.isSelected());
    this.selectedCard.emit();
  }

  playCard() {
    this.play.emit();
  }

  discardCard() {
    this.discard.emit();
  }
}
