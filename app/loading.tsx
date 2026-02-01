import { Fragment } from "react/jsx-runtime";
import GridLayout from "./layouts/GridLayout";
import CardImageSkeleton from "./components/cards/skeleton/CardImageSkeleton";

export default function Loading() {
  const data: number[] = new Array(10).fill(0);

  return (
    <GridLayout className="w-full h-fit p-3">
        {data.map((item, index) => (
            <Fragment key={index}>
                <CardImageSkeleton/>
            </Fragment>
        ))}
    </GridLayout>
  );
}