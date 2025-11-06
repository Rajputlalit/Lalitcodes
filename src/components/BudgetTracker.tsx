import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Hotel, Utensils, Train, Ticket, ShoppingBag } from "lucide-react";

interface Activity {
  time: string;
  title: string;
  description: string;
  cost: number;
  transport?: boolean;
}

interface DayData {
  day: number;
  title: string;
  location: string;
  imageUrl: string;
  activities: Activity[];
}

interface BudgetTrackerProps {
  itineraryData: DayData[];
  totalBudget: number;
}

export function BudgetTracker({ itineraryData, totalBudget }: BudgetTrackerProps) {
  // Categorize expenses
  let accommodation = 0;
  let food = 0;
  let transport = 0;
  let activities = 0;
  let shopping = 0;

  itineraryData.forEach((day) => {
    day.activities.forEach((activity) => {
      const title = activity.title.toLowerCase();
      const description = activity.description.toLowerCase();
      
      if (title.includes("hotel") || title.includes("check-in") || title.includes("ryokan")) {
        accommodation += activity.cost;
      } else if (activity.transport || title.includes("train") || title.includes("bus") || title.includes("express") || title.includes("shinkansen")) {
        transport += activity.cost;
      } else if (title.includes("lunch") || title.includes("dinner") || title.includes("breakfast") || title.includes("food") || title.includes("ramen") || description.includes("food")) {
        food += activity.cost;
      } else if (title.includes("shopping") || title.includes("souvenir")) {
        shopping += activity.cost;
      } else if (activity.cost > 0) {
        activities += activity.cost;
      }
    });
  });

  const categories = [
    { name: "Accommodation", amount: accommodation, icon: Hotel, color: "bg-purple-500" },
    { name: "Food & Dining", amount: food, icon: Utensils, color: "bg-orange-500" },
    { name: "Transportation", amount: transport, icon: Train, color: "bg-blue-500" },
    { name: "Activities", amount: activities, icon: Ticket, color: "bg-green-500" },
    { name: "Shopping", amount: shopping, icon: ShoppingBag, color: "bg-pink-500" },
  ];

  const usdEstimate = (totalBudget / 150).toFixed(2); // Rough JPY to USD conversion

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="text-gray-900">Budget Overview</CardTitle>
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-rose-600">¥{totalBudget.toLocaleString()}</span>
          <span className="text-gray-600">(≈ ${usdEstimate} USD)</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const percentage = totalBudget > 0 ? (category.amount / totalBudget * 100).toFixed(1) : 0;
            
            return (
              <div key={category.name} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`${category.color} p-2 rounded-lg`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <div className="text-sm text-gray-600">{category.name}</div>
                </div>
                <div className="text-gray-900">¥{category.amount.toLocaleString()}</div>
                <div className="text-sm text-gray-500 mt-1">{percentage}%</div>
                
                {/* Progress bar */}
                <div className="mt-2 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${category.color} rounded-full`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Budget breakdown by day */}
        <div className="mt-6 pt-6 border-t border-gray-200">
          <h4 className="mb-4 text-gray-900">Daily Spending</h4>
          <div className="grid grid-cols-7 gap-2">
            {itineraryData.map((day) => {
              const dayTotal = day.activities.reduce((sum, a) => sum + a.cost, 0);
              const dayPercentage = totalBudget > 0 ? (dayTotal / totalBudget * 100) : 0;
              
              return (
                <div key={day.day} className="text-center">
                  <div className="text-sm text-gray-600 mb-1">Day {day.day}</div>
                  <div className="bg-gray-200 rounded-full h-24 w-full relative overflow-hidden">
                    <div
                      className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-rose-500 to-orange-400 rounded-full transition-all"
                      style={{ height: `${Math.min(dayPercentage * 3, 100)}%` }}
                    />
                  </div>
                  <div className="text-xs text-gray-700 mt-2">¥{(dayTotal / 1000).toFixed(1)}k</div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
