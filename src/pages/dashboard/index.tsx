import Sidebar from "../../components/Headers/sidebar";
import Topbar from "../../components/Headers/topnavbar";
import CustomerSatisfaction from "../../components/sections/customer-satisfaction";
import VisitorInsights from "../../components/sections/insights";
import TotalRevenue from "../../components/sections/revenue";
import TodaysSales from "../../components/sections/sales";
import SalesMap from "../../components/sections/salesmap";
import TargetVsReality from "../../components/sections/target";
import TopProducts from "../../components/sections/top-products";
import VolumeVsService from "../../components/sections/volumeservices";


function Dashboard() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-white-50 via-white-50 to-purple-50 p-5 font-sans">
            <div className="flex gap-5 max-w-screen-xl mx-auto">
                <Sidebar />

                <div className="flex-1 min-w-0">
                    <Topbar />

                    <div className="grid grid-cols-6 gap-4 mb-4">
                        <div className="col-span-4"><TodaysSales /></div>
                        <div className="col-span-2"><VisitorInsights /></div>
                    </div>

                    <div className="grid grid-cols-12 gap-4 mb-4">
                         <div className="col-span-6">
                        <TotalRevenue />

                         </div>
                          <div className="col-span-3">

                        <CustomerSatisfaction />
                          </div>
                         <div className="col-span-3">
                            <TargetVsReality />
                            </div>
                    </div>

                    <div className="grid grid-cols-12 gap-4 mb-4">
                    <div className="col-span-6 ">
                        <TopProducts />
                    </div>
                        <div className="col-span-3"><SalesMap /></div>
                        <div className="col-span-3"><VolumeVsService /></div>
                    </div>
                </div>
            </div>
        </div>  
    )
}


export default Dashboard;