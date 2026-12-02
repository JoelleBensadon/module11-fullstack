import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

export function useApi<T>(endpoint: string) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const { token } = useAuth();

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `${import.meta.env.VITE_API_URL}${endpoint}`,
                    {
                        headers: token
                            ? { Authorization: `Bearer ${token}` }
                            : {}
                    }
                );

                if (!response.ok) {
                    throw new Error("Unable to load data.");
                }

                const result = await response.json();
                setData(result);
            } catch {
                setError("Unable to load data.");
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [endpoint, token]);

    return { data, loading, error };
}