'use client'

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { CURRENCIES, Currency } from "@/lib/currency";
import { useSelectCurrency } from "./hooks/useSelectCurrency";
import { useEffect, useState } from "react";
import DropDownSelectorPreview from "./previews/DropDownSelectorPreview";

interface DropDownSelectorProps {
    currencies: Currency[];
}

const DropDownSelector = ({currencies}: DropDownSelectorProps) => {
    const [isClient, setIsClient] = useState(false);
    const selectCurrency = useSelectCurrency();


    useEffect(() => {
       setIsClient(true);
    }, []);
 
    if (!isClient) {
       return <DropDownSelectorPreview label={CURRENCIES[0]?.label}/>;
    }

    return (
     <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="select-none" variant="outline">{selectCurrency.currency?.label}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="select-none">
          {currencies.map((item: Currency) => (<DropdownMenuItem onClick={() => selectCurrency.onSelect(item)} key={item?.code}>{item?.label}</DropdownMenuItem>))}
      </DropdownMenuContent>
     </DropdownMenu>
    )
}

export default DropDownSelector;