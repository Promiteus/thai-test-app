'use client'

import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Currency } from "@/lib/currency";
import { useSelectCurrency } from "./hooks/useSelectCurrency";

interface DropDownSelectorProps {
    currencies: Currency[];
    defaultCurrency: Currency;
}

const DropDownSelector = ({currencies, defaultCurrency}: DropDownSelectorProps) => {
    const selectCurrency = useSelectCurrency(defaultCurrency);
    return (
     <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="select-none" variant="outline">{defaultCurrency?.label}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="select-none">
          {currencies.map((item: Currency) => (<DropdownMenuItem onClick={() => selectCurrency.onSelect(item)} key={item?.code}>{item?.label}</DropdownMenuItem>))}
      </DropdownMenuContent>
     </DropdownMenu>
    )
}

export default DropDownSelector;