import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PawPrint, Plus } from "lucide-react";

export default function ShelterPetsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Pets Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage your shelter's animals, profiles, medical status, and availability.
          </p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="h-4 w-4" />
          Add Pet
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Shelter Pets Directory</CardTitle>
          <CardDescription>All animals currently registered under this shelter</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
            <PawPrint className="h-12 w-12 text-muted-foreground/40 mb-3" />
            <h3 className="text-base font-semibold text-foreground">Pets Inventory</h3>
            <p className="text-sm mt-1 max-w-sm">
              View, edit, filter, and add new pets to your shelter's public catalog.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
