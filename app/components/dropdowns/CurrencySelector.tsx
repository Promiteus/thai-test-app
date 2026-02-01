"use client"

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { setClientCookie } from "@/lib/client.cookies";
import { Currency } from "@/lib/currency";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export const CURRENCY_VAL = 'CURRENCY_VAL';

interface CurrencySelectorProps {
    currencies: Currency[];
    defaultCurrency: Currency;
}

const CurrencySelector = ({currencies, defaultCurrency}: CurrencySelectorProps) => {   
    const router = useRouter();
    const searchParams = useSearchParams();

    const setQueryParams = (value: Currency) => {
       const params = new URLSearchParams(searchParams.toString());
       params.set('code', value?.code); 
       params.set('value', ( value?.value)?.toString());       
       router.push(`?${params.toString()}`, { scroll: false });
    }

    const onInputValueChange = (value: Currency|any, eventDetails: any) => {
       setQueryParams(value);
       setClientCookie(CURRENCY_VAL, JSON.stringify(value));
    }

    useEffect(() => {
       setQueryParams(defaultCurrency);
       setClientCookie(CURRENCY_VAL, JSON.stringify(defaultCurrency)); 
    }, [defaultCurrency])

    return (
      <div className="w-48">
       <Combobox defaultValue={defaultCurrency} items={currencies} onValueChange={onInputValueChange}>
        <ComboboxInput placeholder="Выбрать валюту" />
        <ComboboxContent>
            <ComboboxEmpty>Валюты не представлены</ComboboxEmpty>
            <ComboboxList>
            {(item) => (
                <ComboboxItem key={item?.code} value={item}>
                  {item?.label}
                </ComboboxItem>
            )}
            </ComboboxList>
        </ComboboxContent>
       </Combobox>   
      </div>
    );
}

export default CurrencySelector;