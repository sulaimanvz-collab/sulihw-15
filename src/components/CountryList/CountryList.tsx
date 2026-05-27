import type { CountryShort } from "../../types";

interface Props {
  countries: CountryShort[];
  onSelectCountry: (code: string) => void;
}

const CountryList = ({ countries, onSelectCountry }: Props) => {
  return (
    <div>
      {countries.map((country) => (
        <div
          key={country.alpha3Code}
          onClick={() => onSelectCountry(country.alpha3Code)}
          style={{
            cursor: "pointer",
            marginBottom: "10px",
          }}
        >
          {country.name}
        </div>
      ))}
    </div>
  );
};

export default CountryList;
