import {useState} from "react";
import "./App.css"

function App() { 
  const [city,setCity] = useState('');
  const [weather,setWeather] = useState(null);
  const [loading,setLoading] = useState(false);

  const getWeather = async () => {
    setLoading(true);
    const apiKey = 'b633a3a172c8c284b61cb72bd8041204';

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    )

    const data = await res.json();

    if (data.cod === "404") {
      alert("都市が見つかりません");
      return;
    }

    setWeather(data);
    setLoading(false);
  };

  return (
    <div className='App'>
      <div className='container'>
        <h1>天気アプリ</h1>
        <input
          type='text'
          placeholder='都市名'
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              getWeather();
            }
          }}
        />
        <button onClick={getWeather}>取得</button>
        {loading && <p className='loading'>読み込み中...</p>}
        {weather && (
          <div className='weather-box'>
            <h2>{weather.name}
              <img
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt="weather"
              />
            </h2>
            <p>{weather.main.temp}℃</p>
            <p>{weather.weather[0].main}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;