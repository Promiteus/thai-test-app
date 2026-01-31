"use client"

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { CURRENCIES } from "@/lib/currency";
import { Property } from "@/types";
import { ComboboxRoot } from "@base-ui/react/combobox";



interface CurrencySelectorProps {
    items: Property[];
}

const CurrencySelector = ({items}: CurrencySelectorProps) => {
    const onInputValueChange = (value: any, eventDetails: any) => {
       console.log(value)
    }

    return (
      <div className="w-48">
       <Combobox defaultValue={CURRENCIES[0]} items={CURRENCIES} onValueChange={onInputValueChange}>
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