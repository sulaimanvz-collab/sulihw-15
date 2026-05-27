import { useCallback, useEffect, useState } from "react";

import { api } from "./api";

import CountryList from "./components/CountryList/CountryList";
import CountryInfo from "./components/CountryInfo/CountryInfo";

import type { Country, CountryShort } from "./types";

const App = () => {
  const [countries, setCountries] = useState<CountryShort[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [countryData, setCountryData] = useState<Country | null>(null);
  const [borders, setBorders] = useState<string[]>([]);

  const fetchCountries = useCallback(async () => {
    const response = await api.get<CountryShort[]>(
      "all?fields=name,alpha3Code",
    );

    setCountries(response.data);
  }, []);

  const fetchCountry = useCallback(async () => {
    if (!selectedCountry) {
      return;
    }

    const response = await api.get<Country>(`alpha/${selectedCountry}`);

    setCountryData(response.data);

    if (response.data.borders.length > 0) {
      const promises = response.data.borders.map(async (border) => {
        const borderResponse = await api.get<Country>(`alpha/${border}`);

        return borderResponse.data.name;
      });

      const borderNames = await Promise.all(promises);

      setBorders(borderNames);
    } else {
      setBorders([]);
    }
  }, [selectedCountry]);

  useEffect(() => {
    fetchCountries().catch(console.error);
  }, [fetchCountries]);

  useEffect(() => {
    fetchCountry().catch(console.error);
  }, [fetchCountry]);

  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "300px",
          height: "90vh",
          overflowY: "scroll",
          border: "1px solid gray",
          padding: "10px",
        }}
      >
        <CountryList
          countries={countries}
          onSelectCountry={setSelectedCountry}
        />
      </div>

      <div style={{ flex: 1 }}>
        <CountryInfo country={countryData} borders={borders} />
      </div>
    </div>
  );
};

export default App;
