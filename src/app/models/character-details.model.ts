import { HpCharacter, Wand } from './hp-character.model';

/**
 * Shape of character detail fields required for the lab (detail view / API mapping).
 */
export interface CharacterDetailsData {
  id: string;
  name: string;
  species: string;
  house: string;
  wizard: boolean;
  ancestry: string;
  wand: Wand;
  actor: string;
  image: string;
}

/**
 * Class representing a Harry Potter character for the details screen.
 * Built from API responses via {@link CharacterDetails.fromApi}.
 */
export class CharacterDetails implements CharacterDetailsData {
  id: string;
  name: string;
  species: string;
  house: string;
  wizard: boolean;
  ancestry: string;
  wand: Wand;
  actor: string;
  image: string;

  constructor(data: CharacterDetailsData) {
    this.id = data.id;
    this.name = data.name;
    this.species = data.species;
    this.house = data.house;
    this.wizard = data.wizard;
    this.ancestry = data.ancestry;
    this.wand = { ...data.wand };
    this.actor = data.actor;
    this.image = data.image;
  }

  static fromApi(raw: HpCharacter): CharacterDetails {
    return new CharacterDetails({
      id: raw.id,
      name: raw.name,
      species: raw.species,
      house: raw.house,
      wizard: raw.wizard,
      ancestry: raw.ancestry,
      wand: {
        wood: raw.wand?.wood ?? '',
        core: raw.wand?.core ?? '',
        length: raw.wand?.length ?? null
      },
      actor: raw.actor,
      image: raw.image
    });
  }
}
