import { useState } from "react";
import { ChevronDown, ChevronUp, MapPin, Clock, DollarSign, Train } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface Activity {
  time: string;
  title: string;
  description: string;
  cost: number;
  transport?: boolean;
}

interface DayCardProps {
  day: number;
  title: string;
  location: string;
  imageUrl: string;
  activities: Activity[];
}

export function DayCard({ day, title, location, imageUrl, activities }: DayCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const dayTotal = activities.reduce((sum, activity) => sum + activity.cost, 0);

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <div className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm mb-2">
                Day {day}
              </div>
              <h3 className="text-white">{title}</h3>
              <div className="flex items-center gap-2 mt-1">
                <MapPin className="h-4 w-4" />
                <span>{location}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm opacity-90">Daily Total</div>
              <div className="text-white">¥{dayTotal.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>

      <CardHeader className="pb-3">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full text-left hover:opacity-70 transition-opacity"
        >
          <CardTitle className="text-gray-900">
            {activities.length} Activities Planned
          </CardTitle>
          {isExpanded ? (
            <ChevronUp className="h-5 w-5 text-gray-500" />
          ) : (
            <ChevronDown className="h-5 w-5 text-gray-500" />
          )}
        </button>
      </CardHeader>

      {isExpanded && (
        <CardContent className="pt-0">
          <div className="space-y-4">
            {activities.map((activity, index) => (
              <div
                key={index}
                className="flex gap-4 pb-4 border-b border-gray-100 last:border-0 last:pb-0"
              >
                <div className="flex-shrink-0 w-20 text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span className="text-sm">{activity.time}</span>
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-start gap-2">
                    {activity.transport && (
                      <Train className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <div className="text-gray-900">{activity.title}</div>
                      <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0 text-right">
                  <div className="flex items-center gap-1 text-gray-700">
                    {activity.cost > 0 && <DollarSign className="h-3 w-3" />}
                    <span className={activity.cost === 0 ? "text-green-600" : ""}>
                      {activity.cost === 0 ? "Free" : `¥${activity.cost.toLocaleString()}`}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
