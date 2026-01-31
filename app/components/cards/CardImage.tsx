import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { BuilderParamsItem } from "@/types";
import { Badge } from "lucide-react";

interface CardImageProps {
    item: BuilderParamsItem;
}

const CardImage = ({item}: CardImageProps) => {
  return (
    <Card className="relative mx-auto w-full max-w-sm pt-0">
      <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
      <img
        src={item?.ref}
        alt={item.name}
        className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
      />
      <CardHeader>
        <CardAction>
          <Badge>{item?.price}</Badge>
        </CardAction>
        <CardTitle>{item.name}</CardTitle>        
      </CardHeader>
      <CardFooter>
        22
      </CardFooter>
    </Card>
  )
}

export default CardImage;