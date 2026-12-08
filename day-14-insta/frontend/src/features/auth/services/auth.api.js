import axios from "axios";

const api = axios.create({
    baseURL:"http://localhost:3000/api/auth",
    withCredentials:true
})

/* register */
export async function register(username,email,password) {

    try {
        const response = await api.post("/register",{
        username,email,password
    })

    return response.data
    } catch (err) {
        throw err
    }
}

/* login */
export async function login(username,password) {
    
    try {
        const response = await api.post("/login",{
        username,password
    })
    } catch (err) {
        throw err
    }
}

/* get me  */
export async function getMe() {
    
    try {
        const response = await api.get("/get-me")
        return response.data
    } catch (err) {
        throw err
    }
}