import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:5001/api', //without creating instance, we'd have to add 'http://localhost:5001/api' to every api call manually 
});

instance.interceptors.request.use(config => { //interceptors are basically functions that run before every api call,they are like frontenc middleware 
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = 'Bearer ' + token;// config is like a request object that contains all the information about the request,we can modify it before sending it to the server
    //this adds the token to every api call manually 
  }
  return config;// returns modified config ,this config will then be sent to the server along with the request 
});

export default instance;
