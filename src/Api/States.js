import axios from "axios";
export const getStats = async()=>{
    const response = await axios.get(
        "http://87.107.2.216:3001/Home/LandingReport"
 
    )
    return response.data;
}