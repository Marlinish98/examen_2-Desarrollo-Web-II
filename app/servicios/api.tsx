import axios from "axios";

const API_URL = 'http://localhost:8080';

export const promedioCategoria = async () => {
    const response = await axios.get(`${API_URL}/promedioCategoria`);
    return response.data;
} 

export const productoXmarca = async () => {
    const response = await axios.get(`${API_URL}/productos_marcas`);
    return response.data;
}   