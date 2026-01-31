import { Card, CardAction, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { BuilderParamsItem } from "@/types";

interface CardImageProps {
    item: BuilderParamsItem;
}

const CardImage = ({item}: CardImageProps) => {
  return (
    <Card className="h-fit shadow-xl transition duration-0 hover:duration-150 hover:opacity-85">      
      <img
        src={item?.ref}
        alt={item.name ?? ''}
        className="relative z-20 aspect-video w-full object-cover"
      />
      <CardHeader className="w-full text-sm p-2">        
        <CardTitle>{item?.name ?? ''}</CardTitle>        
      </CardHeader>
      <CardFooter className="flex justify-between p-2">
        <p className="text-green-700">{item?.area ?? 0}</p>  
        <p className="text-red-600">{item?.price ?? 0}</p>
      </CardFooter>
    </Card>
  )
}

export default CardImage;