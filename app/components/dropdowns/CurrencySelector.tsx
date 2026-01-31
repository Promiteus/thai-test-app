"use client"

import { selectImmovables } from "@/app/redux/immovablesSlice";
import { Combobox, ComboboxContent, ComboboxEmpty, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/ui/combobox";
import { Currency } from "@/lib/currency";
import { useDispatch, useSelector } from "react-redux";


interface CurrencySelectorProps {
    currencies: Currency[];
    defaultCurrency?: Currency;
}

const CurrencySelector = ({currencies, defaultCurrency}: CurrencySelectorProps) => {   
    const {selectedCurency} = useSelector(selectImmovables); 
    const dispatch = useDispatch();
    const onInputValueChange = (value: Currency|any, eventDetails: any) => {
       
    }

    console.log("sss", selectedCurency, currencies[0])

    return (
      <div className="w-48">
       <Combobox defaultValue={selectedCurency} items={currencies} onValueChange={onInputValueChange}>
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