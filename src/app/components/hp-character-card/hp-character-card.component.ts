import { Component, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { MatChip, MatChipSet } from '@angular/material/chips';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { HpCharacter } from '../../models/hp-character.model';

@Component({
  selector: 'app-hp-character-card',
  standalone: true,
  imports: [
    RouterLink,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardActions,
    MatButton,
    MatChipSet,
    MatChip,
    MatIcon
  ],
  templateUrl: './hp-character-card.component.html',
  styleUrl: './hp-character-card.component.css'
})
export class HpCharacterCardComponent {
  readonly character = input.required<HpCharacter>();
}
