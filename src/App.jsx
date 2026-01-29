import { useState } from 'react'
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from '@tanstack/react-query';

import './App.css'

const queryClient = new QueryClient();

const CountryList = () => {
  const [cntry, setCntry] = useState('Countries');
  const [iso, setIso] = useState(0);

  const { isLoading, error, data } = useQuery({
    queryKey: ["Countries"],
    queryFn: () =>
      fetch(`https://openholidaysapi.org/Countries?languageIsoCode=en`).then(res => res.json()),
  })
  const countries = data || [];
  console.log(countries[0]);

  // if (isLoading) return <p>Loading...</p>;
  // if (error) return <p>Error loading countries</p>;

  return (
    <div className="container">
      <div className='dropdown'>
        <button className='dropbtn'>{cntry}</button>
        <div className='dropdown-content'>
          {isLoading && <p style={{ color: "blue" }}>Loading ...</p>}
          {error && <p style={{ color: "red" }}>{error.message}</p>}
          {countries.map(country =>
            <button
              key={country.isoCode}
              onClick={() => { setIso(country.isoCode); setCntry(country.name[0].text) }}>
              {country.name[0].text}
            </button>
          )}
        </div>
      </div>
      <div>
        <HolidayList country={iso} />
      </div>
    </div>
  );
}


const HolidayList = ({ country }) => {

  const { data } = useQuery({
    queryKey: ["fetchHolidays", country],
    queryFn: () =>
      fetch(`https://openholidaysapi.org/PublicHolidays?countryIsoCode=${country}&validFrom=2023-01-01&validTo=2023-12-31&languageIsoCode=EN`).then(res => res.json()),
  })

  const holidays = data || [];
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  return (
    <div className='holiday-list'>
      <ul>
        {holidays.map(holiday => {
          const date = new Date(holiday.startDate);
          const day = date.getDate();
          const month = monthNames[date.getMonth()];

          const name = holiday.name[0].text;
          return <li>{`${day} ${month} - ${name}`}</li>
        })}
      </ul>
    </div>
  );

};

function App() {

  return (
    <QueryClientProvider client={queryClient}>
      <h1 className='head-app'>PUBLIC HOLIDAYS</h1>
      <CountryList />
    </QueryClientProvider>
  )
}

export default App
