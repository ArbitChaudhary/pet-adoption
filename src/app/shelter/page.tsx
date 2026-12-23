import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PawPrint, HeartHandshake, Calendar, DollarSign, TrendingUp, Users } from "lucide-react";

export default function ShelterDashboardPage() {
  const stats = [
    {
      title: "Total Pets",
      value: "24",
      description: "+2 added this week",
      icon: PawPrint,
    },
    {
      title: "Adoption Requests",
      value: "12",
      description: "4 awaiting review",
      icon: HeartHandshake,
    },
    {
      title: "Appointments",
      value: "8",
      description: "Scheduled for today",
      icon: Calendar,
    },
    {
      title: "Stripe Donations",
      value: "$2,850",
      description: "+18.2% from last month",
      icon: DollarSign,
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Shelter Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome back! Here is a summary of your shelter operations and metrics.
        </p>
      </div>

      {/* Metric Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center text-primary">
                  <Icon className="h-4 w-4" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                  <TrendingUp className="h-3 w-3 text-emerald-500" />
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Sections / Placeholders */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Adoption Applications</CardTitle>
            <CardDescription>Latest pending adoption submissions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
              <HeartHandshake className="h-10 w-10 text-muted-foreground/50 mb-2" />
              <p className="text-sm font-medium">Applications list will appear here</p>
              <p className="text-xs">Manage all requests in the Adoptions tab</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upcoming Visits</CardTitle>
            <CardDescription>Scheduled appointments with potential adopters</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
              <Calendar className="h-10 w-10 text-muted-foreground/50 mb-2" />
              <p className="text-sm font-medium">No appointments scheduled for the next hour</p>
              <p className="text-xs">Manage bookings in the Appointment tab</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
