"use client"

import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { CURRENCIES } from "@/lib/currency";
import { Property } from "@/types";
import { ComboboxRoot } from "@base-ui/react/combobox";



interface CurrencySelectorProps {
    items: Property[];
}

const CurrencySelector = ({items}: CurrencySelectorProps) => {
    const onInputValueChange = (inputValue: string, eventDetails: ComboboxRoot.ChangeEventDetails) => {
       console.log(inputValue)
    }

    return (
      <div className="flex items-center gap-2">
       <Combobox items={CURRENCIES} onInputValueChange={onInputValueChange}>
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