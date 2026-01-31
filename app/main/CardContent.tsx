import { BuilderParamsItem } from "@/types";
import GridLayout from "../layouts/GridLayout";
import CardImage from "../components/cards/CardImage";
import { Fragment } from "react/jsx-runtime";
import { convertPrice, Currency } from "@/lib/currency";


interface CardContentProps {
    content: BuilderParamsItem[];
    currencyParams: Currency;
}

const CardContent = ({content, currencyParams}: CardContentProps) => {
    const data = content.map((item: BuilderParamsItem) => ({...item, price: convertPrice(+item.price, currencyParams.code, currencyParams.value)}));

    return (
      <GridLayout className="w-full h-fit">
        {data.map((item: BuilderParamsItem) => (
            <Fragment key={item.id}>
                <CardImage item={item}/>
            </Fragment>
        ))}
      </GridLayout>
    );
}

export default CardContent;