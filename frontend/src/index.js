import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
// import Counter from './Components/Counter;
// import {First} from './Components/JavaScripts';
// import Register from './Components/Register';
// import Login from './Components/Login';
import Main from './Components/Main';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    {/* <First/> */}
    {/* <Counter/> */}
    {/* <Register/> */}
    {/* <Login/> */}
    <Main/>

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
