import { getServerCookie } from "@/lib/server.cookies";
import { CURRENCIES } from "@/lib/currency";
import DropDownSelector, { CURRENCY_VAL } from "../dropdowns/DropDownSelector";


const Header = async () => {   
    let currency: any = await getServerCookie(CURRENCY_VAL); 

    console.log("currency", currency)
    
    return (
        <div className="p-1 md:p-3 flex justify-end md:justify-between shadow-lg ">         
           <h1 className="font-bold hidden md:block xl:block md:text-lg xl:text-2xl">Недвижимость Тайланда</h1>
           <div className="flex items-center">
              {/* <CurrencySelector defaultCurrency={CURRENCIES[0]} currencies={CURRENCIES}/> */}
              <DropDownSelector defaultCurrency={CURRENCIES[0]} currencies={CURRENCIES}/>
           </div>
        </div>
    );
}

export default Header;