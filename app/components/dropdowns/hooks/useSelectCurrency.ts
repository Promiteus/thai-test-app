// hooks/useSelectCurrency.ts
'use client'

import { CURRENCIES, Currency } from "@/lib/currency";
import { getSessionStorageData, storeSessionStorageData } from "@/lib/storage";
import { useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";

export const CURRENCY_VAL = 'CURRENCY_VAL';

export function useSelectCurrency() {
    const router = useRouter();
    const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]);

    const setQueryParams = useCallback((value: Currency) => {
        const params = new URLSearchParams(window.location.search);
        params.set('code', value.code); 
        params.set('value', value.value.toString());       
        router.push(`?${params.toString()}`, { scroll: false });
    }, [router]);

    const onSelect = useCallback((data: Currency) => {
        setQueryParams(data);
        storeSessionStorageData(CURRENCY_VAL, data);
        setCurrency(data);
    }, [setQueryParams]);

    // Только клиентская инициализация
    useEffect(() => {
        const initializeCurrency = () => {
            // Получаем текущие параметры из URL
            const searchParams = new URLSearchParams(window.location.search);
            const urlCode = searchParams.get('code');
            const urlValue = searchParams.get('value');
            
            let selectedCurrency: Currency;
            
            if (urlCode && urlValue) {
                selectedCurrency = CURRENCIES.find(
                    c => c.code === urlCode && c.value.toString() === urlValue
                ) || CURRENCIES[0];
            } else {
                selectedCurrency = getSessionStorageData(CURRENCY_VAL) ?? CURRENCIES[0];
                // Обновляем URL если нет параметров
                if (selectedCurrency) {
                    setQueryParams(selectedCurrency);
                }
            }
            
            storeSessionStorageData(CURRENCY_VAL, selectedCurrency);
            setCurrency(selectedCurrency);
        };
        
        initializeCurrency();
    }, [setQueryParams]);

    return {
        onSelect,
        currency,
    };
}