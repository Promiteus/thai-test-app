import { cardsData } from "@/lib/constants";
import CurrencySelector from "../dropdowns/CurrencySelector";


const Header = () => {
    return (
        <div className="p-1 md:p-2 flex justify-between">
           <>Logo</>
           <><CurrencySelector items={cardsData}/></>
        </div>
    );
}

export default Header;