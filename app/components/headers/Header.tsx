import { getServerCookie } from "@/lib/server.cookies";
import CurrencySelector, { CURRENCY_VAL } from "../dropdowns/CurrencySelector";
import { CURRENCIES } from "@/lib/currency";


const Header = async () => {   
    let currency: any = await getServerCookie(CURRENCY_VAL); 

    console.log("currency", currency)
    
    return (
        <div className="p-1 md:p-3 flex justify-end md:justify-between shadow-lg ">
           <p className="text-black">{currency?.label ?? ''}</p> 
           <h1 className="font-bold hidden md:block xl:block md:text-lg xl:text-2xl">Недвижимость Тайланда</h1>
           <CurrencySelector defaultCurrency={CURRENCIES[0]} currencies={CURRENCIES}/>
        </div>
    );
}

export default Header;