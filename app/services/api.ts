import axios from "axios";

// Instance axios partagée dans toute l'app
const api = axios.create({
    // baseURL: "https://api.sonabel.bf", // ← ton URL backend
    // baseURL: "https://69f9e271c509a40d3aa37a84.mockapi.io", // ← ton URL backend
    baseURL: "http://192.168.11.137:8080", // ← ton URL backend
    timeout: 10000,                    // 10 secondes max
    headers: {
        "Content-Type": "application/json",
    },
});

export default api;