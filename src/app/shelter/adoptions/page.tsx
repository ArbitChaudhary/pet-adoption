import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { HeartHandshake } from "lucide-react";

export default function ShelterAdoptionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Adoptions</h1>
        <p className="text-muted-foreground mt-1">
          Review, approve, and track pet adoption applications and processes.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Adoption Applications</CardTitle>
          <CardDescription>Applications submitted by prospective pet parents</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
            <HeartHandshake className="h-12 w-12 text-muted-foreground/40 mb-3" />
            <h3 className="text-base font-semibold text-foreground">No Pending Applications</h3>
            <p className="text-sm mt-1 max-w-sm">
              Incoming adoption requests and applicant screening details will be listed here.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
