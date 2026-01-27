import { CurrencyCode } from "@/lib/currency";
import { useState } from "react";


const CurrencySelector = () => {
    const [selectedCurrency, setSelectedCurrency] = useState<CurrencyCode>('THB')
    const [isClient, setIsClient] = useState<boolean>(false);


    return (
      <div className="flex items-center gap-2">
        <span>Валюта:</span>
        
      </div>
    );
}

export default CurrencySelector;