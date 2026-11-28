 import axios from "axios"

 export async function register({username,email,password }) {

 
 axios.post("http://localhost:3003/api/auth/register" ), {
    username,email,password
 }, {
    withCredentia ls": true
 }
 }