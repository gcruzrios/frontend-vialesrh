import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// import './index.css'
import axios from 'axios';

axios.defaults.baseURL = 'https://nodejs-vialesrh-5262d04948b4.herokuapp.com/'
//axios.defaults.baseURL = 'http://localhost:8000/'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
