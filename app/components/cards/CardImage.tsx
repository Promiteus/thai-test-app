import { Card, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { BuilderParamsItem } from "@/types";

interface CardImageProps {
    item: BuilderParamsItem;
}

const CardImage = ({item}: CardImageProps) => {
  return (
    <Card className="h-fit min-h-[300px] shadow-xl transition duration-0 hover:duration-150 hover:opacity-85">      
      <img
        src={item?.ref}
        alt={item.name ?? ''}
        className="relative z-20 aspect-video w-full object-cover"
      />
    
      <CardHeader className="w-full text-sm px-2">        
        <CardTitle>{item?.name ?? ''}</CardTitle>        
      </CardHeader>
      <CardFooter className="flex justify-between px-2">
        <p className="text-green-700">{item?.area ?? 0} м²</p>  
        <p className="text-red-600">{item?.price}</p>
      </CardFooter>

    </Card>
  )
}

export default CardImage;