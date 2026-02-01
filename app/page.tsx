import { getImmovables } from "@/lib/constants";
import CardContent from "./main/CardContent";
import { Currency } from "@/lib/currency";
import { Suspense } from "react";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Currency>
}) {
   const [params, immovables] = await Promise.all([
    searchParams,
    getImmovables()
  ]);


  return (
    <>
     <div className="flex grow h-dvh md:p-6 p-3 w-full">      
          <CardContent currencyParams={params} content={immovables}/>           
    </div>
    </>
  );
}
