import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard, ExternalLink, CheckCircle2 } from "lucide-react";

export default function ShelterStripePage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Stripe Payments & Payouts</h1>
          <p className="text-muted-foreground mt-1">
            Connect Stripe to accept donations, adoption fees, and manage payouts.
          </p>
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <ExternalLink className="h-4 w-4" />
          Stripe Dashboard
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              Stripe Connect Status
            </CardTitle>
            <CardDescription>Your payment processing integration status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg bg-emerald-500/10 p-4 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400">
              <p className="text-sm font-semibold">Account Active & Connected</p>
              <p className="text-xs mt-0.5">Payouts are automatically deposited to your connected bank account.</p>
            </div>
            <div className="text-sm text-muted-foreground">
              Direct charges and application fees will be routed through your verified Stripe Connect account.
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payout Preferences</CardTitle>
            <CardDescription>Configure payout intervals and fee handling</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center py-6 text-center text-muted-foreground">
              <CreditCard className="h-10 w-10 text-muted-foreground/40 mb-2" />
              <p className="text-sm font-medium">Standard Daily Rolling Schedule</p>
              <p className="text-xs text-muted-foreground mt-1">Funds available in 2-3 business days</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
