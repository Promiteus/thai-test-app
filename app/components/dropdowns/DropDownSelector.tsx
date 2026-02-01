'use client'

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Currency } from "@/lib/currency";
import { getSessionStorageData, storeSessionStorageData } from "@/lib/storage";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

interface DropDownSelectorProps {
    currencies: Currency[];
    defaultCurrency: Currency;
}

export const CURRENCY_VAL = 'CURRENCY_VAL';

const DropDownSelector = ({currencies, defaultCurrency}: DropDownSelectorProps) => {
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


    return (
     <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="select-none" variant="outline">{defaultCurrency?.label}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="select-none">
          {currencies.map((item: Currency) => (<DropdownMenuItem onClick={() => onSelect(item)} key={item?.code}>{item?.label}</DropdownMenuItem>))}
      </DropdownMenuContent>
     </DropdownMenu>
    )
}

export default DropDownSelector;