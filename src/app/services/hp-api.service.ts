import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { CharacterDetails } from '../models/character-details.model';
import { HpCharacter } from '../models/hp-character.model';

/**
 * Fetches Harry Potter data from the public HP API.
 */
@Injectable({
  providedIn: 'root'
})
export class HpApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://hp-api.onrender.com/api';

  getCharacters(): Observable<HpCharacter[]> {
    return this.http.get<HpCharacter[]>(`${this.baseUrl}/characters`);
  }

  getCharacterById(id: string): Observable<CharacterDetails> {
    return this.http.get<HpCharacter[]>(`${this.baseUrl}/character/${id}`).pipe(
      map((characters) => {
        const raw = characters[0];
        if (!raw) {
          throw new Error('Character not found');
        }
        return CharacterDetails.fromApi(raw);
      })
    );
  }
}
