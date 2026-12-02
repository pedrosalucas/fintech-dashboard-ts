import React from "react";
import useFetch from "../Hooks/useFetch";

type TDataContext = {
    data: TVenda[] | null;
    loading: boolean;
    error: string | null;
    inicio: string;
    setInicio: React.Dispatch<React.SetStateAction<string>>;
    final: string;
    setFinal: React.Dispatch<React.SetStateAction<string>>;
};

export type TVenda = {
    id: string;
    nome: string;
    preco: number;
    status: 'pago' | 'processando' | 'falha';
    pagamento: 'pix' | 'boleto' | 'cartao';
    parcelas: number | null;
    data: string;
};

export const DataContext = React.createContext<TDataContext>({
    data: null,
    loading: false,
    error: null,
    inicio: '',
    setInicio: () => {},
    final: '',
    setFinal: () => {},
});

function getDate(backDays: number) {
    const date = new Date();
    date.setDate(date.getDate() - backDays);

    const ano = date.getFullYear();
    const mes = String(date.getMonth() + 1).padStart(2, '0');
    const dia = String(date.getDate()).padStart(2, '0');
    
    return `${ano}-${mes}-${dia}`;
};

export const DataContextProvider = (
    {children}: React.PropsWithChildren
) => {
    const [inicio, setInicio] = React.useState(getDate(30));
    const [final, setFinal] = React.useState(getDate(0));

    const { data, loading, error } = useFetch<TVenda[]>(
        `https://data.origamid.dev/vendas/?inicio=${inicio}&final=${final}`
    );

    console.log(data);

    return (
        <DataContext.Provider value={{
            data, loading, error, inicio, setInicio, final, setFinal
        }}>
            {children}
        </DataContext.Provider>
    );
};
