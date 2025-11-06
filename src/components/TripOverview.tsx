import { Card, CardContent } from "./ui/card";
import { Calendar, Wallet, MapPin } from "lucide-react";

interface TripOverviewProps {
  totalBudget: number;
  totalDays: number;
}

export function TripOverview({ totalBudget, totalDays }: TripOverviewProps) {
  const avgPerDay = totalBudget / totalDays;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="bg-gradient-to-br from-rose-500 to-orange-500 text-white border-0">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <Calendar className="h-8 w-8 opacity-90" />
            <div>
              <div className="text-sm opacity-90">Trip Duration</div>
              <div className="text-white mt-1">{totalDays} Days</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white border-0">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <Wallet className="h-8 w-8 opacity-90" />
            <div>
              <div className="text-sm opacity-90">Total Budget</div>
              <div className="text-white mt-1">¥{totalBudget.toLocaleString()}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white border-0">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <MapPin className="h-8 w-8 opacity-90" />
            <div>
              <div className="text-sm opacity-90">Avg. Per Day</div>
              <div className="text-white mt-1">¥{avgPerDay.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
