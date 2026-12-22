
import {
    Card,
    CardContent,
} from "@/components/ui/card";

const statistics = [
    { title: "Today Total Sales", value: "LKR 0.00" },
    { title: "Total Products", value: "0" },
    { title: "Total Orders", value: "0" },
    { title: "Customers", value: "0" },
];

export default function Dashboard() {
    return (
        <div className="space-y-6">

            {/* Welcome Section */}
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    Welcome Back! 👋
                </h1>
                <p className="text-gray-500 mt-1">
                    Here's what's happening with your business today.
                </p>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-5">
                {statistics.map((item) => (
                    <Card key={item.title} className="border shadow-sm">
                        <CardContent>
                            <p className="text-gray-500 text-xs sm:text-sm">
                                {item.title}
                            </p>

                            <h2 className="text-lg sm:text-2xl font-bold text-green-800">
                                {item.value}
                            </h2>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Recent Activity */}
            <Card>
                <CardContent className="p-5">
                    <h2 className="text-lg font-semibold">
                        Recent Activity
                    </h2>

                    <p className="text-gray-400 text-sm mt-4">
                        No recent activities available.
                    </p>
                </CardContent>
            </Card>

        </div>
    );
}
