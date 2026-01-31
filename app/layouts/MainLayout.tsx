
import { ReactNode } from "react";
import { useTest } from "../hooks/useTest";

interface MainLayoutProps {
    children: ReactNode;
}

const MainLayout = ({children}: MainLayoutProps) => {
    const test = useTest()

    return (
        <div className="flex flex-col min-h-screen from-gray-50 to-white container w-full">
            {children}
        </div>
    )
}

export default MainLayout;