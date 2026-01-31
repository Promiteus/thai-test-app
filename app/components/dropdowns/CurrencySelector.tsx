"use client"

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { Currency } from "@/lib/currency";


interface CurrencySelectorProps {
    currencies: Currency[];
    defaultCurrency?: Currency;
}

const CurrencySelector = ({currencies, defaultCurrency}: CurrencySelectorProps) => {
    const onInputValueChange = (value: any, eventDetails: any) => {
       console.log(value)
    }

    return (
      <div className="w-48">
       <Combobox defaultValue={defaultCurrency ?? currencies[0]} items={currencies} onValueChange={onInputValueChange}>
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