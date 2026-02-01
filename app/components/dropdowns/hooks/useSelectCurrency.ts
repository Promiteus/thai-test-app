import { Currency } from "@/lib/currency";
import { getSessionStorageData, storeSessionStorageData } from "@/lib/storage";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";


export const CURRENCY_VAL = 'CURRENCY_VAL';

export function useSelectCurrency(defaultCurrency: Currency) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const setQueryParams = (value: Currency) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('code', value?.code); 
        params.set('value', ( value?.value)?.toString());       
        router.push(`?${params.toString()}`, { scroll: false });
    }

    const onSelect = (data: Currency) => {
       setQueryParams(data);
       storeSessionStorageData(CURRENCY_VAL, data);
    }

    useEffect(() => {
       const data = getSessionStorageData(CURRENCY_VAL); 
       setQueryParams(data ?? defaultCurrency);
       storeSessionStorageData(CURRENCY_VAL, defaultCurrency);
    }, [defaultCurrency])

    return {
        onSelect,
    }
}