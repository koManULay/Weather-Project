import axios from 'axios'

export const api = axios.create(
    {
        baseURL : "https://api.openweathermap.org"
    }
)

export const myApiKey = "642659e86da085dc6990a499025b4c59"