import { getImmovables } from "@/lib/constants";
import CardContent from "./main/CardContent";
import { Currency } from "@/lib/currency";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<Currency>
}) {
  const params: Currency = await searchParams

  const immovables = await getImmovables();

  return (
    <div className="flex grow h-dvh md:p-6 p-3">
      <CardContent currencyParams={params} content={immovables}/>
    </div>
  );
}
