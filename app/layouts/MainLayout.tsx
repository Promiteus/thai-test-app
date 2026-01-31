
import { ReactNode } from "react";


interface MainLayoutProps {
    children: ReactNode;
}

const MainLayout = ({children}: MainLayoutProps) => {
    return (
        <div className="flex flex-col min-h-screen from-gray-50 to-white container w-full">
            {children}
        </div>
    )
}

export default MainLayout;