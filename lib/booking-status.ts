export type SavedBookingStatus = "pending" | "approved" | "rejected" | "rescheduled" | "cancelled";
export type BookingPresentationState = SavedBookingStatus | "draft";

export function getBookingPresentation(status: SavedBookingStatus | null) {
  if (!status) {
    return { state: "draft" as const, canSubmit: true, canStartAnother: false };
  }

  return {
    state: status,
    canSubmit: false,
    canStartAnother: status === "approved" || status === "rejected" || status === "cancelled",
  };
}
