export interface CountryShort {
  name: string;
  alpha3Code: string;
}

export interface Country {
  name: string;
  capital: string;
  population: number;
  flags: {
    png: string;
  };
  borders: string[];
}
