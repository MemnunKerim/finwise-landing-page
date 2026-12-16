import { BsBarChartFill, BsFillStarFill,BsFillBox2Fill } from "react-icons/bs";


import { IStats } from "@/types";

export const stats: IStats[] = [
    {
        title: "100.000+",
        icon: <BsBarChartFill size={34} className="text-blue-500" />,
        description: 'Müşterilerimizin bugüne dek bize emanet ettiği palet'
    },
    {
        title: "100+",
        icon: <BsFillStarFill size={34} className="text-yellow-500" />,
        description: "Kurumsal müşteri"
    },
    {
        title: "5.000+",
        icon: <BsFillBox2Fill className="w-8 h-8 text-accent" />,
        description: "Palet kapasitesi"
    }
    
];