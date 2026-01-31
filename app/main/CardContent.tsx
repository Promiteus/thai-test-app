import { BuilderParamsItem } from "@/types";
import GridLayout from "../layouts/GridLayout";

interface CardContentProps {
    content: BuilderParamsItem[];
}

const CardContent = ({content}: CardContentProps) => {
    return (
      <GridLayout className="h-full w-full">
        <>22</>
        <>33</>
        <>44</>
      </GridLayout>
    );
}

export default CardContent;