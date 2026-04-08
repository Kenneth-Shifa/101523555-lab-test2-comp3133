import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatFormField, MatLabel, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption } from '@angular/material/core';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatSelect } from '@angular/material/select';
import { MatButtonToggle, MatButtonToggleGroup } from '@angular/material/button-toggle';
import { MatIcon } from '@angular/material/icon';
import { CharacterFilterPipe } from '../../pipes/character-filter.pipe';
import { HpCharacter } from '../../models/hp-character.model';
import { HpApiService } from '../../services/hp-api.service';
import { HpCharacterCardComponent } from '../hp-character-card/hp-character-card.component';

@Component({
  selector: 'app-hp-dashboard',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatFormField,
    MatLabel,
    MatPrefix,
    MatInput,
    MatSelect,
    MatOption,
    MatCheckbox,
    MatButtonToggleGroup,
    MatButtonToggle,
    MatIcon,
    MatProgressSpinner,
    HpCharacterCardComponent,
    CharacterFilterPipe
  ],
  templateUrl: './hp-dashboard.component.html',
  styleUrl: './hp-dashboard.component.css'
})
export class HpDashboardComponent implements OnInit {
  private readonly hpApiService = inject(HpApiService);
  private readonly fb = inject(FormBuilder);

  readonly characters = signal<HpCharacter[]>([]);
  readonly loading = signal(true);
  readonly error = signal('');
  readonly cardView = signal<'grid' | 'list'>('grid');

  readonly filterForm = this.fb.nonNullable.group({
    searchText: '',
    house: '',
    aliveOnly: false
  });

  readonly houses = computed(() => {
    const houseSet = new Set(
      this.characters()
        .map((character) => character.house)
        .filter((house) => !!house)
    );
    return Array.from(houseSet).sort();
  });

  ngOnInit(): void {
    this.hpApiService.getCharacters().subscribe({
      next: (data) => {
        this.characters.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load character data from the API.');
        this.loading.set(false);
      }
    });
  }
}
