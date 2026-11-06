import axios from "axios";
export const getTeachers = async()=>{
    const response = await axios.get(
        "http://87.107.2.216:3001/Home/GetTeachers"
    )
    return response.data;
}