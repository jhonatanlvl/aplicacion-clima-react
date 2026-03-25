import React from 'react'
import ReactDOM from 'react-dom/client'
import { WeatherApp } from './assets/weatherApp'
import './style.css'


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WeatherApp/>
  </React.StrictMode>, 
)

