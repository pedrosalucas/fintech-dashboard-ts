import React from "react";

interface FetchState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
}

const useFetch = <T,>(
    url: RequestInfo | URL,
    options?: RequestInit,
): FetchState<T> => {
    const [data, setData] = React.useState<T | null>(null);
    const [loading, setLoading] = React.useState<boolean>(false);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        const controller = new AbortController();

        async function fetchData() {
            try {
                setLoading(true);

                const response = await fetch(
                    url, { signal: controller.signal, ...options }
                );
                const responseJson = await response.json();

                if(!response.ok) throw new Error(`Error: ${response.status}`)
                if(controller.signal.aborted) return;

                setData(responseJson);
            } catch (err) {
                if (err instanceof Error && !controller.signal.aborted)
                    setError(err.message);
            } finally {
                if (!controller.signal.aborted)
                    setLoading(false);
            }
        };

        fetchData();

        return () => {
            controller.abort();
        };
    }, [url]);

    return {data, loading, error}
};

export default useFetch;
