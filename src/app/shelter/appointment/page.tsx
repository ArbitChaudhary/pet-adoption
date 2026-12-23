import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Plus } from "lucide-react";

export default function ShelterAppointmentPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Appointments</h1>
          <p className="text-muted-foreground mt-1">
            Manage meet-and-greets, vet checkups, and adoption visits.
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Schedule Visit
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Schedule & Visits</CardTitle>
          <CardDescription>Calendar view and scheduled appointments with adopters</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
            <Calendar className="h-12 w-12 text-muted-foreground/40 mb-3" />
            <h3 className="text-base font-semibold text-foreground">Appointment Calendar</h3>
            <p className="text-sm mt-1 max-w-sm">
              View and coordinate visiting hours, volunteer shifts, and pet meet-and-greets.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
