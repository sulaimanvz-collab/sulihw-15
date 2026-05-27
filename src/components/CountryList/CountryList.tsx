import "./CountryList.css";

import type { CountryShort } from "../../types";

interface Props {
  countries: CountryShort[];
  onSelectCountry: (code: string) => void;
}

const CountryList = ({ countries, onSelectCountry }: Props) => {
  return (
    <div className="CountryList">
      {countries.map((country) => (
        <div
          className="CountryItem"
          key={country.alpha3Code}
          onClick={() => onSelectCountry(country.alpha3Code)}
        >
          {country.name}
        </div>
      ))}
    </div>
  );
};

export default CountryList;
