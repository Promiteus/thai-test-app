import { CURRENCIES, Currency } from "@/lib/currency";
import { getSessionStorageData, storeSessionStorageData } from "@/lib/storage";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";


export const CURRENCY_VAL = 'CURRENCY_VAL';

export function useSelectCurrency() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [currency, setCurrency] = useState<Currency>();

    const setQueryParams = (value: Currency) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('code', value?.code); 
        params.set('value', ( value?.value)?.toString());       
        router.push(`?${params.toString()}`, { scroll: false });
    }

    const onSelect = (data: Currency) => {
       setQueryParams(data);
       storeSessionStorageData(CURRENCY_VAL, data);
       setCurrency(data)
    }

    useEffect(() => {
       const data = getSessionStorageData(CURRENCY_VAL) ?? CURRENCIES[0]; 
       console.log("data", data)
       setQueryParams(data);
       storeSessionStorageData(CURRENCY_VAL, data);
       setCurrency(data)
    }, [])

    return {
        onSelect,
        currency,
    }
}