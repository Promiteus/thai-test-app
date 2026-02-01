import { CURRENCIES } from "@/lib/currency";
import DropDownSelector from "../dropdowns/DropDownSelector";


const Header = async () => {   
    return (
        <div className="p-1 md:p-3 flex justify-end md:justify-between shadow-lg ">         
           <h1 className="font-bold hidden md:block xl:block md:text-lg xl:text-2xl">Недвижимость Тайланда</h1>
           <div className="flex items-center">
              <DropDownSelector defaultCurrency={CURRENCIES[0]} currencies={CURRENCIES}/>
           </div>
        </div>
    );
}

export default Header;