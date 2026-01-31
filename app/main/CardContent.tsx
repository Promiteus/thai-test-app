import { BuilderParamsItem } from "@/types";
import GridLayout from "../layouts/GridLayout";
import CardImage from "../components/cards/CardImage";
import { Fragment } from "react/jsx-runtime";


interface CardContentProps {
    content: BuilderParamsItem[];
}

const CardContent = ({content}: CardContentProps) => {


    return (
      <GridLayout className="w-full h-fit">
        {content.map((item: BuilderParamsItem) => (
            <Fragment key={item.id}>
                <CardImage item={item}/>
            </Fragment>
        ))}
      </GridLayout>
    );
}

export default CardContent;