"use client"

import { setSelectedCurrency } from "@/app/redux/immovablesSlice";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { Currency } from "@/lib/currency";
import { useDispatch } from "react-redux";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";


interface CurrencySelectorProps {
    currencies: Currency[];
    defaultCurrency: Currency;
}

const CurrencySelector = ({currencies, defaultCurrency}: CurrencySelectorProps) => {   
    const dispatch = useDispatch();
    const router = useRouter();
    const searchParams = useSearchParams();

    const setQueryParams = (value: Currency) => {
       const params = new URLSearchParams(searchParams.toString());
       params.set('currency', value.code); 
       params.set('rate', ( value.value)?.toString());       
       router.push(`?${params.toString()}`, { scroll: false });
    }

    const onInputValueChange = (value: Currency|any, eventDetails: any) => {
       setQueryParams(value);
       dispatch(setSelectedCurrency(value));
    }

    useEffect(() => {
       setQueryParams(defaultCurrency); 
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