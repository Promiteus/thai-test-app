import { cardsData } from "@/lib/constants";
import CardContent from "./main/CardContent";


export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams

  return (
    <div className="flex grow h-dvh md:p-6 p-3">
      <p>{params?.code}</p>
      <CardContent content={cardsData}/>
    </div>
  );
}
