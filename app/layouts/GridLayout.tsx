import { visibleByFlag } from "@/lib/constants";

export interface IGridLayout {
    visible?: boolean;
    children: React.ReactNode;
    className?: string;
    gridClass?: string;
}

const GridLayout = (args: IGridLayout) => {
    const gridClass = args.gridClass ?? 'grid md:grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'
    return (
        <div className={`${visibleByFlag(args.visible)} ${args.className} ${gridClass} gap-3`}>
          {args.children}
        </div>      
    );
}

export default GridLayout;