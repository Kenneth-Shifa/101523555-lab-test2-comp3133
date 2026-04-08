export interface Wand {
  wood: string;
  core: string;
  length: number | null;
}

export interface HpCharacter {
  id: string;
  name: string;
  house: string;
  species: string;
  ancestry: string;
  actor: string;
  image: string;
  alive: boolean;
  wizard: boolean;
  wand: Wand;
}
