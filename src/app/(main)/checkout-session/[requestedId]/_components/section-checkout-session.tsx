"use client";
import React, { useState, useEffect } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  XCircle,
  Copy,
  Download,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Heart,
  Calendar,
  FileText,
  Home,
  ArrowRight,
  MessageSquare,
  Info,
  X,
  Send,
  Sparkles,
  PawPrint,
  CreditCard,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

// =============================================================================
// MOCK BACKEND DATA (Structured to mirror a verified NestJS API response)
// Do not trust frontend URL parameters as proof of payment in production.
// =============================================================================
const BASE_ADOPTION_DATA = {
  adoptionId: "ADP-2026-0491",
  paymentReference: "PAY-2026-88492A",
  paymentDate: "December 29, 2026 · 10:54 AM",
  currency: "Rs.",
  pricing: {
    adoptionFee: 5000,
    platformFee: 0,
    tax: 0,
    discount: 0,
    totalPaid: 5000,
  },
  paymentMethod: {
    brand: "Visa",
    last4: "4242",
  },
  pet: {
    name: "Buddy",
    breed: "Golden Retriever",
    age: "8 months",
    gender: "Male",
    size: "Medium",
    photoUrl:
      "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?auto=format&fit=crop&w=900&q=85",
    shelterName: "Happy Paws Shelter",
  },
  shelter: {
    name: "Happy Paws Shelter",
    verified: true,
    location: "Jawalakhel, Lalitpur, Bagmati Province, Nepal",
    phone: "+977-1-5523410",
    email: "adopt@happypawsshelter.org",
    responseTime: "Usually responds within 4 hours",
  },
};

const formatCurrency = (amount, currency = "Rs.") => {
  return `${currency} ${amount.toLocaleString("en-NP")}`;
};

// =============================================================================
// 1. PAYMENT SUCCESS HERO COMPONENT
// =============================================================================
const PaymentSuccessHero = ({ status, data, onCopyRef, copied }) => {
  const configs = {
    success: {
      iconBg: "bg-[#25834B]/10",
      iconColor: "text-[#25834B]",
      ringColor: "ring-[#25834B]/20",
      badgeBg: "bg-[#25834B]/10 text-[#25834B] border-[#25834B]/20",
      badgeLabel: "Paid",
      heading: "Payment Successful!",
      subtitle:
        "Your adoption fee has been successfully received. You're one step closer to welcoming your new companion!",
      Icon: Check,
      animateClass: "animate-pop-in",
    },
    processing: {
      iconBg: "bg-[#C58B35]/10",
      iconColor: "text-[#C58B35]",
      ringColor: "ring-[#C58B35]/20",
      badgeBg: "bg-[#C58B35]/10 text-[#C58B35] border-[#C58B35]/20",
      badgeLabel: "Processing",
      heading: "Payment is Processing",
      subtitle:
        "We are confirming your adoption fee with your payment provider. This usually takes just a few moments.",
      Icon: Clock,
      animateClass: "animate-pulse",
    },
    failed: {
      iconBg: "bg-[#B94C4C]/10",
      iconColor: "text-[#B94C4C]",
      ringColor: "ring-[#B94C4C]/20",
      badgeBg: "bg-[#B94C4C]/10 text-[#B94C4C] border-[#B94C4C]/20",
      badgeLabel: "Failed",
      heading: "Payment Could Not Be Completed",
      subtitle:
        "No funds were captured for this transaction. Please review your payment method and try again to reserve Buddy.",
      Icon: XCircle,
      animateClass: "animate-pop-in",
    },
  };

  const current = configs[status];
  const StatusIcon = current.Icon;

  return (
    <section className="text-center pt-6 pb-8 sm:pt-10 sm:pb-12 px-4 animate-fade-in">
      {/* Status Icon */}
      <div className="flex justify-center mb-6">
        <div
          className={`w-20 h-20 rounded-full flex items-center justify-center ring-8 ${current.iconBg} ${current.ringColor} ${current.animateClass}`}
        >
          <StatusIcon
            className={`w-10 h-10 ${current.iconColor}`}
            strokeWidth={2.2}
          />
        </div>
      </div>

      {/* Heading & Subtitle */}
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#202C28] mb-3">
        {current.heading}
      </h1>
      <p className="text-base sm:text-lg text-[#78817B] max-w-xl mx-auto leading-relaxed mb-7">
        {current.subtitle}
      </p>

      {/* Reference, Date & Status Pill Bar */}
      <div className="inline-flex flex-wrap items-center justify-center gap-3 sm:gap-5 bg-white border border-[#E8E9E1] rounded-2xl px-5 py-3 shadow-[0_1px_2px_rgba(32,44,40,0.03)]">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-[#78817B]">Ref:</span>
          <span className="font-mono font-medium text-[#202C28] tracking-wide">
            {data.paymentReference}
          </span>
          <button
            onClick={onCopyRef}
            title="Copy payment reference"
            className="p-1 rounded-md text-[#78817B] hover:text-[#202C28] hover:bg-[#F7F6F0] transition-colors focus:outline-none focus:ring-2 focus:ring-[#25834B]/30"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-[#25834B]" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#E8E9E1]" />

        <div className="text-sm text-[#78817B]">{data.paymentDate}</div>

        <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-[#E8E9E1]" />

        <span
          className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border ${current.badgeBg}`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              status === "success"
                ? "bg-[#25834B]"
                : status === "processing"
                  ? "bg-[#C58B35]"
                  : "bg-[#B94C4C]"
            }`}
          />
          {current.badgeLabel}
        </span>
      </div>
    </section>
  );
};

// =============================================================================
// 2. ADOPTED PET CARD COMPONENT
// =============================================================================
const AdoptedPetCard = ({ pet, paymentStatus }) => {
  const statusStyles = {
    success: "bg-[#25834B]/10 text-[#25834B] border-[#25834B]/20",
    processing: "bg-[#C58B35]/10 text-[#C58B35] border-[#C58B35]/20",
    failed: "bg-[#B94C4C]/10 text-[#B94C4C] border-[#B94C4C]/20",
  };

  const statusText = {
    success: "Adoption Fee Paid",
    processing: "Payment Verifying",
    failed: "Payment Pending",
  };

  const attributes = [
    { label: "Breed", value: pet.breed },
    { label: "Age", value: pet.age },
    { label: "Gender", value: pet.gender },
    { label: "Size", value: pet.size },
  ];

  return (
    <section className="bg-white border border-[#E8E9E1] rounded-2xl overflow-hidden shadow-[0_2px_8px_rgba(32,44,40,0.03)] animate-fade-in-up">
      <div className="flex flex-col md:flex-row">
        {/* Prominent Pet Photograph */}
        <div className="md:w-[44%] relative bg-[#F7F6F0] min-h-[260px] md:min-h-[300px]">
          <img
            src={pet.photoUrl}
            alt={`${pet.name}, a ${pet.age} old ${pet.breed}`}
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-[#202C28] text-xs font-medium px-3 py-1.5 rounded-full shadow-sm">
              <Heart className="w-3.5 h-3.5 text-[#25834B] fill-[#25834B]/15" />
              Your Future Companion
            </span>
          </div>
        </div>

        {/* Pet Details */}
        <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
              <div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#202C28] tracking-tight">
                  {pet.name}
                </h2>
                <p className="text-sm text-[#78817B] mt-1 flex items-center gap-1.5">
                  <PawPrint className="w-3.5 h-3.5 text-[#78817B]" />
                  {pet.shelterName}
                </p>
              </div>
              <span
                className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusStyles[paymentStatus]}`}
              >
                {statusText[paymentStatus]}
              </span>
            </div>

            {/* Attributes Grid */}
            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-[#E8E9E1]">
              {attributes.map((attr) => (
                <div key={attr.label}>
                  <p className="text-xs uppercase tracking-wider text-[#78817B] font-medium mb-1">
                    {attr.label}
                  </p>
                  <p className="text-sm sm:text-base font-medium text-[#202C28]">
                    {attr.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[#E8E9E1] flex items-center justify-between text-xs text-[#78817B]">
            <span>Adoption ID:</span>
            <span className="font-mono font-medium text-[#202C28]">
              {BASE_ADOPTION_DATA.adoptionId}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

// =============================================================================
// 3. PAYMENT SUMMARY CARD COMPONENT
// =============================================================================
const PaymentSummaryCard = ({ data, paymentStatus, onDownloadReceipt }) => {
  const { pricing, paymentMethod, currency } = data;

  const statusLabel = {
    success: { text: "Successful", color: "text-[#25834B]" },
    processing: { text: "Processing", color: "text-[#C58B35]" },
    failed: { text: "Failed", color: "text-[#B94C4C]" },
  }[paymentStatus];

  return (
    <section className="bg-white border border-[#E8E9E1] rounded-2xl p-6 sm:p-7 shadow-[0_2px_8px_rgba(32,44,40,0.03)] flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-semibold text-[#202C28]">
            Payment Summary
          </h3>
          <CreditCard className="w-5 h-5 text-[#78817B]" />
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-[#78817B]">Adoption fee</span>
            <span className="font-medium text-[#202C28]">
              {formatCurrency(pricing.adoptionFee, currency)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#78817B]">Platform fee</span>
            <span className="font-medium text-[#202C28]">
              {formatCurrency(pricing.platformFee, currency)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#78817B]">Tax</span>
            <span className="font-medium text-[#202C28]">
              {formatCurrency(pricing.tax, currency)}
            </span>
          </div>
          {pricing.discount > 0 && (
            <div className="flex items-center justify-between text-[#25834B]">
              <span>Discount</span>
              <span className="font-medium">
                -{formatCurrency(pricing.discount, currency)}
              </span>
            </div>
          )}
        </div>

        {/* Total Paid */}
        <div className="my-5 py-4 border-y border-[#E8E9E1] flex items-center justify-between">
          <span className="text-base font-semibold text-[#202C28]">
            {paymentStatus === "success" ? "Total paid" : "Total amount"}
          </span>
          <span className="text-2xl font-semibold text-[#202C28] tracking-tight">
            {formatCurrency(pricing.totalPaid, currency)}
          </span>
        </div>

        {/* Method & Status */}
        <div className="space-y-2.5 text-sm mb-6">
          <div className="flex items-center justify-between">
            <span className="text-[#78817B]">Payment method</span>
            <span className="font-medium text-[#202C28]">
              {paymentMethod.brand} •••• {paymentMethod.last4}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#78817B]">Transaction status</span>
            <span className={`font-semibold ${statusLabel.color}`}>
              {statusLabel.text}
            </span>
          </div>
        </div>
      </div>

      <button
        onClick={onDownloadReceipt}
        disabled={paymentStatus === "failed"}
        className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
          paymentStatus === "failed"
            ? "border-[#E8E9E1] text-[#78817B]/60 bg-[#F7F6F0] cursor-not-allowed"
            : "border-[#E8E9E1] text-[#202C28] bg-white hover:bg-[#F7F6F0] hover:border-[#202C28]/20"
        }`}
      >
        <Download className="w-4 h-4" />
        Download Payment Receipt
      </button>
    </section>
  );
};

// =============================================================================
// 4. ADOPTION JOURNEY TIMELINE COMPONENT
// =============================================================================
const AdoptionJourneyTimeline = ({ petName, paymentStatus }) => {
  const getSteps = () => {
    const paymentState =
      paymentStatus === "success"
        ? "completed"
        : paymentStatus === "processing"
          ? "current"
          : "failed";

    return [
      {
        id: 1,
        title: "Payment Completed",
        description:
          paymentStatus === "success"
            ? "Adoption fee successfully received and verified."
            : paymentStatus === "processing"
              ? "Verifying your payment with the payment provider."
              : "Payment failed. Please retry to begin the adoption process.",
        status: paymentState,
        statusLabel:
          paymentStatus === "success"
            ? "Completed"
            : paymentStatus === "processing"
              ? "In Progress"
              : "Action Needed",
      },
      {
        id: 2,
        title: "Shelter Confirmation",
        description: "Shelter reviews and confirms the adoption request.",
        status: paymentStatus === "success" ? "current" : "upcoming",
        statusLabel: paymentStatus === "success" ? "Pending" : "Upcoming",
      },
      {
        id: 3,
        title: "Schedule a Meeting",
        description: `Coordinate with the shelter to meet ${petName} in person.`,
        status: "upcoming",
        statusLabel: "Upcoming",
      },
      {
        id: 4,
        title: "Complete Adoption",
        description:
          "Complete necessary adoption documentation and formalities.",
        status: "upcoming",
        statusLabel: "Upcoming",
      },
      {
        id: 5,
        title: "Welcome Your New Companion!",
        description: `Finalize pickup and welcome ${petName} home.`,
        status: "upcoming",
        statusLabel: "Upcoming",
      },
    ];
  };

  const steps = getSteps();

  return (
    <section className="bg-white border border-[#E8E9E1] rounded-2xl p-6 sm:p-7 shadow-[0_2px_8px_rgba(32,44,40,0.03)]">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-[#202C28]">
          Adoption Journey
        </h3>
        <p className="text-sm text-[#78817B] mt-1">
          Payment initiates your adoption request. Here is what happens next.
        </p>
      </div>

      <div className="relative">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const isCompleted = step.status === "completed";
          const isCurrent = step.status === "current";
          const isFailed = step.status === "failed";

          return (
            <div key={step.id} className="relative flex gap-4 pb-6 last:pb-0">
              {/* Connecting Line */}
              {!isLast && (
                <div
                  className={`absolute left-[13px] top-7 bottom-0 w-[2px] transition-colors ${
                    isCompleted ? "bg-[#25834B]/40" : "bg-[#E8E9E1]"
                  }`}
                />
              )}

              {/* Step Indicator */}
              <div className="relative z-10 flex-shrink-0 mt-0.5">
                {isCompleted && (
                  <div className="w-7 h-7 rounded-full bg-[#25834B] text-white flex items-center justify-center shadow-sm">
                    <Check className="w-4 h-4" strokeWidth={2.5} />
                  </div>
                )}
                {isCurrent && (
                  <div className="w-7 h-7 rounded-full bg-[#C58B35]/15 border-2 border-[#C58B35] flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#C58B35] animate-pulse" />
                  </div>
                )}
                {isFailed && (
                  <div className="w-7 h-7 rounded-full bg-[#B94C4C]/15 border-2 border-[#B94C4C] text-[#B94C4C] flex items-center justify-center">
                    <X className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </div>
                )}
                {step.status === "upcoming" && (
                  <div className="w-7 h-7 rounded-full bg-[#F7F6F0] border-2 border-[#E8E9E1] flex items-center justify-center">
                    <span className="text-[11px] font-semibold text-[#78817B]">
                      {step.id}
                    </span>
                  </div>
                )}
              </div>

              {/* Step Content */}
              <div className="flex-1 min-w-0 pt-0.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4
                    className={`text-sm font-semibold ${
                      step.status === "upcoming"
                        ? "text-[#78817B]"
                        : "text-[#202C28]"
                    }`}
                  >
                    {step.title}
                  </h4>
                  <span
                    className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                      isCompleted
                        ? "bg-[#25834B]/10 text-[#25834B]"
                        : isCurrent
                          ? "bg-[#C58B35]/10 text-[#C58B35]"
                          : isFailed
                            ? "bg-[#B94C4C]/10 text-[#B94C4C]"
                            : "bg-[#F7F6F0] text-[#78817B]"
                    }`}
                  >
                    {step.statusLabel}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#78817B] mt-1 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

// =============================================================================
// 5. SHELTER INFORMATION CARD COMPONENT
// =============================================================================
const ShelterInformationCard = ({ shelter, onContactShelter }) => {
  return (
    <section className="bg-white border border-[#E8E9E1] rounded-2xl p-6 sm:p-7 shadow-[0_2px_8px_rgba(32,44,40,0.03)]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-start gap-4">
          {/* Shelter Logo / Monogram */}
          <div className="w-14 h-14 rounded-2xl bg-[#F7F6F0] border border-[#E8E9E1] flex items-center justify-center flex-shrink-0">
            <PawPrint className="w-7 h-7 text-[#202C28]" strokeWidth={1.75} />
          </div>

          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-lg font-semibold text-[#202C28]">
                {shelter.name}
              </h3>
              {shelter.verified && (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-[#25834B]/10 text-[#25834B] px-2 py-0.5 rounded-full">
                  <ShieldCheck className="w-3 h-3" />
                  Verified Shelter
                </span>
              )}
            </div>

            <div className="flex flex-col gap-1 text-sm text-[#78817B]">
              <p className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{shelter.location}</span>
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <a
                  href={`tel:${shelter.phone}`}
                  className="flex items-center gap-1.5 hover:text-[#202C28] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  {shelter.phone}
                </a>
                <a
                  href={`mailto:${shelter.email}`}
                  className="flex items-center gap-1.5 hover:text-[#202C28] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  {shelter.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onContactShelter}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border border-[#202C28]/15 bg-white text-[#202C28] hover:bg-[#F7F6F0] hover:border-[#202C28]/30 transition-colors flex-shrink-0"
        >
          <MessageSquare className="w-4 h-4" />
          Contact Shelter
        </button>
      </div>
    </section>
  );
};

// =============================================================================
// 6. ADOPTION INFORMATION ("What happens next?")
// =============================================================================
const AdoptionInformation = () => {
  const reminders = [
    "The shelter may contact you for additional information.",
    "Keep your payment receipt for future reference.",
    "Follow the shelter's instructions regarding meetings and pickup.",
    "Adoption may require additional documentation.",
    "Contact platform support if you need assistance.",
  ];

  return (
    <section className="bg-[#FFFFFF] border border-[#E8E9E1] border-l-4 border-l-[#25834B] rounded-2xl p-6 sm:p-7">
      <div className="flex items-center gap-2.5 mb-4">
        <Info className="w-5 h-5 text-[#25834B]" />
        <h3 className="text-base font-semibold text-[#202C28]">
          What happens next?
        </h3>
      </div>

      <ul className="space-y-2.5 mb-5">
        {reminders.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2.5 text-sm text-[#78817B] leading-relaxed"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#25834B]/60 mt-2 flex-shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="pt-4 border-t border-[#E8E9E1] flex items-start gap-2.5">
        <Heart className="w-4 h-4 text-[#25834B] mt-0.5 flex-shrink-0" />
        <p className="text-sm font-medium text-[#202C28] leading-relaxed">
          Every adoption makes a difference. Thank you for giving a pet the
          opportunity to find a loving home!
        </p>
      </div>
    </section>
  );
};

// =============================================================================
// 7. PRIMARY ACTIONS COMPONENT
// =============================================================================
const PaymentSuccessActions = ({
  paymentStatus,
  onDownloadReceipt,
  onRetry,
  onShowToast,
}) => {
  return (
    <section className="pt-2 pb-12 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
      {paymentStatus === "failed" ? (
        <button
          onClick={onRetry}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold bg-[#202C28] text-white hover:bg-[#202C28]/90 transition-colors shadow-sm"
        >
          <RefreshCw className="w-4 h-4" />
          Retry Payment
        </button>
      ) : (
        <button
          onClick={() => onShowToast("Navigating to My Adoptions...")}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-sm font-semibold bg-[#202C28] text-white hover:bg-[#202C28]/90 transition-colors shadow-sm"
        >
          Go to My Adoptions
          <ArrowRight className="w-4 h-4" />
        </button>
      )}

      {paymentStatus !== "failed" && (
        <button
          onClick={onDownloadReceipt}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium border border-[#E8E9E1] bg-white text-[#202C28] hover:bg-[#F7F6F0] transition-colors"
        >
          <Download className="w-4 h-4" />
          Download Payment Receipt
        </button>
      )}

      <button
        onClick={() => onShowToast("Returning to pet listings...")}
        className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-[#78817B] hover:text-[#202C28] transition-colors"
      >
        Continue Exploring Pets
      </button>
    </section>
  );
};

// =============================================================================
// SUPPORTING MODALS (Receipt Preview & Contact Shelter)
// =============================================================================
const ReceiptModal = ({ isOpen, onClose, data }) => {
  if (!isOpen) return null;

  const handlePrintDownload = () => {
    const content = `
PET ADOPTION PAYMENT RECEIPT
========================================
Reference: ${data.paymentReference}
Adoption ID: ${data.adoptionId}
Date: ${data.paymentDate}
Status: Paid

PET DETAILS
----------------------------------------
Name: ${data.pet.name}
Breed: ${data.pet.breed}
Shelter: ${data.shelter.name}

PAYMENT SUMMARY
----------------------------------------
Adoption fee: ${formatCurrency(data.pricing.adoptionFee, data.currency)}
Platform fee: ${formatCurrency(data.pricing.platformFee, data.currency)}
Tax: ${formatCurrency(data.pricing.tax, data.currency)}
Total Paid: ${formatCurrency(data.pricing.totalPaid, data.currency)}
Method: ${data.paymentMethod.brand} •••• ${data.paymentMethod.last4}

Thank you for giving a pet a loving home!
    `.trim();

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Receipt-${data.paymentReference}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202C28]/40 backdrop-blur-[2px] animate-fade-in">
      <div className="bg-white border border-[#E8E9E1] rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E9E1]">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#25834B]" />
            <h3 className="text-base font-semibold text-[#202C28]">
              Payment Receipt
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#78817B] hover:text-[#202C28] hover:bg-[#F7F6F0]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm">
          <div className="text-center pb-4 border-b border-dashed border-[#E8E9E1]">
            <p className="text-xs uppercase tracking-wider text-[#78817B] mb-1">
              Total Paid
            </p>
            <p className="text-3xl font-semibold text-[#202C28]">
              {formatCurrency(data.pricing.totalPaid, data.currency)}
            </p>
            <p className="text-xs text-[#25834B] font-medium mt-1">
              Paid via {data.paymentMethod.brand} ••••{" "}
              {data.paymentMethod.last4}
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="flex justify-between">
              <span className="text-[#78817B]">Reference</span>
              <span className="font-mono text-[#202C28]">
                {data.paymentReference}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#78817B]">Date</span>
              <span className="text-[#202C28]">{data.paymentDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#78817B]">Companion</span>
              <span className="text-[#202C28] font-medium">
                {data.pet.name} ({data.pet.breed})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#78817B]">Shelter</span>
              <span className="text-[#202C28]">{data.shelter.name}</span>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button
              onClick={handlePrintDownload}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#202C28] text-white hover:bg-[#202C28]/90 transition-colors"
            >
              <Download className="w-4 h-4" />
              Save Receipt
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-medium border border-[#E8E9E1] text-[#202C28] hover:bg-[#F7F6F0]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ContactShelterModal = ({ isOpen, onClose, shelter, petName, onSent }) => {
  const [message, setMessage] = useState(
    `Hi ${shelter.name} team! I just completed the adoption fee payment for ${petName} (Ref: ${BASE_ADOPTION_DATA.paymentReference}). I'd love to coordinate a meeting!`,
  );

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSent(`Message sent to ${shelter.name}`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#202C28]/40 backdrop-blur-[2px] animate-fade-in">
      <div className="bg-white border border-[#E8E9E1] rounded-2xl w-full max-w-md shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E9E1]">
          <div>
            <h3 className="text-base font-semibold text-[#202C28]">
              Message {shelter.name}
            </h3>
            <p className="text-xs text-[#78817B]">{shelter.responseTime}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#78817B] hover:text-[#202C28] hover:bg-[#F7F6F0]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#78817B] mb-1.5">
              Your Message
            </label>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-[#E8E9E1] bg-[#F7F6F0]/50 px-3.5 py-2.5 text-sm text-[#202C28] focus:outline-none focus:ring-2 focus:ring-[#25834B]/30 focus:border-[#25834B]"
              required
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#202C28] text-white hover:bg-[#202C28]/90 transition-colors"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-sm font-medium border border-[#E8E9E1] text-[#202C28] hover:bg-[#F7F6F0]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// =============================================================================
// MAIN APP COMPONENT
// =============================================================================
export default function SectionCheckoutSession() {
  const [paymentStatus, setPaymentStatus] = useState("success"); // 'success' | 'processing' | 'failed'
  const [copied, setCopied] = useState(false);
  const [showReceipt, setShowReceipt] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleCopyRef = () => {
    navigator.clipboard?.writeText(BASE_ADOPTION_DATA.paymentReference);
    setCopied(true);
    showToast("Payment reference copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F0] text-[#202C28] font-sans antialiased selection:bg-[#25834B]/15">
      {/* Custom subtle keyframe animations & font setup */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700&display=swap');
        body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; }
        h1, h2, h3, h4 { font-family: 'Manrope', 'Inter', sans-serif; }
        @keyframes popIn {
          0% { transform: scale(0.8); opacity: 0; }
          70% { transform: scale(1.06); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-pop-in { animation: popIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in { animation: fadeIn 0.35s ease-out forwards; }
        .animate-fade-in-up { animation: fadeInUp 0.45s ease-out forwards; }
      `}</style>

      {/* Subtle Top Header + Demo State Switcher */}
      <header className="border-b border-[#E8E9E1] bg-[#F7F6F0]/90 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-[960px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#202C28] text-white flex items-center justify-center">
              <PawPrint className="w-4 h-4" />
            </div>
            <span className="font-semibold text-sm text-[#202C28] tracking-tight hidden sm:inline">
              PawsConnect
            </span>
          </div>

          {/* Unobtrusive State Switcher Pill Bar */}
          <div className="inline-flex items-center p-1 bg-white border border-[#E8E9E1] rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            {[
              { id: "success", label: "Paid", dot: "bg-[#25834B]" },
              { id: "processing", label: "Processing", dot: "bg-[#C58B35]" },
              { id: "failed", label: "Failed", dot: "bg-[#B94C4C]" },
            ].map((state) => (
              <button
                key={state.id}
                onClick={() => setPaymentStatus(state.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                  paymentStatus === state.id
                    ? "bg-[#F7F6F0] text-[#202C28] shadow-sm"
                    : "text-[#78817B] hover:text-[#202C28]"
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${state.dot}`} />
                {state.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Centered Container (~960px max width) */}
      <main className="max-w-[960px] mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6">
        {/* 1. Payment Success Hero */}
        <PaymentSuccessHero
          status={paymentStatus}
          data={BASE_ADOPTION_DATA}
          onCopyRef={handleCopyRef}
          copied={copied}
        />

        {/* 2. Adopted Pet Information */}
        <AdoptedPetCard
          pet={BASE_ADOPTION_DATA.pet}
          paymentStatus={paymentStatus}
        />

        {/* 3 & 4. Two-Column Layout: Payment Summary & Adoption Journey */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            <PaymentSummaryCard
              data={BASE_ADOPTION_DATA}
              paymentStatus={paymentStatus}
              onDownloadReceipt={() => setShowReceipt(true)}
            />
          </div>
          <div className="lg:col-span-7">
            <AdoptionJourneyTimeline
              petName={BASE_ADOPTION_DATA.pet.name}
              paymentStatus={paymentStatus}
            />
          </div>
        </div>

        {/* 5. Shelter Information */}
        <ShelterInformationCard
          shelter={BASE_ADOPTION_DATA.shelter}
          onContactShelter={() => setShowContact(true)}
        />

        {/* 6. Important Information ("What happens next?") */}
        <AdoptionInformation />

        {/* 7. Primary Actions */}
        <PaymentSuccessActions
          paymentStatus={paymentStatus}
          onDownloadReceipt={() => setShowReceipt(true)}
          onRetry={() => {
            setPaymentStatus("processing");
            setTimeout(() => setPaymentStatus("success"), 1500);
          }}
          onShowToast={showToast}
        />
      </main>

      {/* Modals */}
      <ReceiptModal
        isOpen={showReceipt}
        onClose={() => setShowReceipt(false)}
        data={BASE_ADOPTION_DATA}
      />
      <ContactShelterModal
        isOpen={showContact}
        onClose={() => setShowContact(false)}
        shelter={BASE_ADOPTION_DATA.shelter}
        petName={BASE_ADOPTION_DATA.pet.name}
        onSent={showToast}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 animate-fade-in-up">
          <div className="bg-[#202C28] text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />
            {toast}
          </div>
        </div>
      )}
    </div>
  );
}
