import axios from "axios";
export const getNews = async()=>{
    const response = await axios.get(
        "http://87.107.2.216:3001/News"
 
    )
    return response.data;
}