import CurrencySelector from "../dropdowns/CurrencySelector";
import { CURRENCIES } from "@/lib/currency";


const Header = () => {    
    return (
        <div className="p-1 md:p-3 flex justify-end md:justify-between shadow-lg ">
           <h1 className="font-bold hidden md:block xl:block md:text-lg xl:text-2xl">Недвижимость Тайланда</h1>
           <CurrencySelector defaultCurrency={CURRENCIES[0]} currencies={CURRENCIES}/>
        </div>
    );
}

export default Header;