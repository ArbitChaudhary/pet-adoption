import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Save } from "lucide-react";

export default function ShelterSettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Shelter Settings</h1>
          <p className="text-muted-foreground mt-1">
            Configure your shelter's profile, contact details, operating hours, and preferences.
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Save className="h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Organization Profile</CardTitle>
            <CardDescription>Public details displayed on your shelter listing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-10 text-center text-muted-foreground">
              <Settings className="h-10 w-10 text-muted-foreground/40 mb-2" />
              <p className="text-sm font-medium">General Shelter Preferences</p>
              <p className="text-xs text-muted-foreground mt-1">
                Customize shelter name, address, phone number, and operating hours.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
