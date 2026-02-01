import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const CardImageSkeleton = () => {
    return (
     <Card className="w-full">
      <CardContent className="p-0">
        <Skeleton className="aspect-video w-full bg-gray-300 p-0" />
      </CardContent>
      <CardHeader>
        <Skeleton className="h-4 w-2/3 bg-gray-300" />
        <Skeleton className="h-4 w-1/2 bg-gray-300" />
      </CardHeader>      
    </Card>
    );
}

export default CardImageSkeleton;