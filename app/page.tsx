import { cardsData } from "@/lib/constants";
import CardContent from "./main/CardContent";

export default function Home() {
  return (
    <div className="flex grow h-dvh md:p-6 p-3">
      <CardContent content={cardsData}/>
    </div>
  );
}
