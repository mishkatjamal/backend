import axios from "axios"

const api = axios.create({
     baseURL:"http://localhost:3000",
    withCredentials:true
})

/* get followers */
export async  function getFollowers(){
    const response = await api.get("/api/user/followers")

    return response.data
}

/* get followee */
export async  function getFollowing(){
    const response = await api.get("/api/user/following")

    return response.data
}