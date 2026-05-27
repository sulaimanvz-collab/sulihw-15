import "./CountryInfo.css";

import type { Country } from "../../types";

interface Props {
  country: Country | null;
  borders: string[];
}

const CountryInfo = ({ country, borders }: Props) => {
  if (!country) {
    return <h2>Выберите страну</h2>;
  }

  return (
    <div className="CountryInfo">
      <h1>{country.name}</h1>

      <img src={country.flags.png} alt={country.name} width="200" />

      <p>
        <strong>Capital:</strong> {country.capital}
      </p>

      <p>
        <strong>Population:</strong> {country.population.toLocaleString()}
      </p>

      <h3>Borders with:</h3>

      {borders.length > 0 ? (
        <ul className="BordersList">
          {borders.map((border) => (
            <li key={border}>{border}</li>
          ))}
        </ul>
      ) : (
        <p>No borders</p>
      )}
    </div>
  );
};

export default CountryInfo;
