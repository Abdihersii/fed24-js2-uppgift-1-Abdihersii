
export interface BasePerson {
    name: string;
    birth_year: string;
    eye_color: string;
    hair_color: string;
    image_url: string;
  }
  
  // Typ för listan i PeoplePage (inkluderar id)
  export interface PersonListItem extends BasePerson {
    id: number;
  }
  
  // Typ för (PersonDetails)
  export interface PersonDetails extends BasePerson {
    height: string;
    mass: string;
    skin_color: string;
    films_count: number;
  }