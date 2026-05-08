import api from "./api";
import { RegisterPayload, RegisterResponse } from "../types/auth";

export const register = async (
    payload: RegisterPayload
): Promise<RegisterResponse> => {
    try {
        const response = await api.post<RegisterResponse>(
            "/users",
            payload
        );
        return response.data;

    } catch (error: any) {
        // Axios met l'erreur serveur dans error.response.data
        const message =
            error.response?.data?.message ?? "Erreur réseau. Réessaie.";
        throw new Error(message);
    }
};

export const login = async (
    email: string, password: string
): Promise<void> => {
    try {
        const response = await api.get(
            "/user/auth",{
                params: {
                    email: email,
                    password: password
                }
            }
        );
        // return response.data;

    } catch (error: any) {
        // Axios met l'erreur serveur dans error.response.data
        const message =
            error.response?.data?.message ?? "Erreur réseau. Réessaie.";
        throw new Error(message);
    }
};