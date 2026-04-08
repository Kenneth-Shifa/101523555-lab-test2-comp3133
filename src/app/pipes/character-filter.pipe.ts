import { Pipe, PipeTransform } from '@angular/core';
import { HpCharacter } from '../models/hp-character.model';

@Pipe({
  name: 'characterFilter',
  standalone: true
})
export class CharacterFilterPipe implements PipeTransform {
  transform(
    characters: HpCharacter[],
    searchText: string,
    house: string,
    aliveOnly: boolean
  ): HpCharacter[] {
    const search = searchText.trim().toLowerCase();

    return characters.filter((character) => {
      const matchesSearch =
        !search ||
        character.name.toLowerCase().includes(search) ||
        character.actor.toLowerCase().includes(search);
      const matchesHouse = !house || character.house === house;
      const matchesAlive = !aliveOnly || character.alive;

      return matchesSearch && matchesHouse && matchesAlive;
    });
  }
}
