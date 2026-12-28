import { describe, expect, it } from "vitest";
import { getBookingPresentation } from "../lib/booking-status";

describe("customer booking status presentation", () => {
  it("keeps pending requests locked while the center reviews them", () => {
    expect(getBookingPresentation("pending")).toEqual({ state: "pending", canSubmit: false, canStartAnother: false });
  });

  it("shows approved bookings and allows a new request", () => {
    expect(getBookingPresentation("approved")).toEqual({ state: "approved", canSubmit: false, canStartAnother: true });
  });

  it("shows rejected bookings and allows the customer to submit a replacement request", () => {
    expect(getBookingPresentation("rejected")).toEqual({ state: "rejected", canSubmit: false, canStartAnother: true });
  });

  it("allows a new request after a cancelled booking", () => {
    expect(getBookingPresentation("cancelled")).toEqual({ state: "cancelled", canSubmit: false, canStartAnother: true });
  });

  it("keeps rescheduled bookings visible as awaiting customer follow-up, not as pending approval", () => {
    expect(getBookingPresentation("rescheduled")).toEqual({ state: "rescheduled", canSubmit: false, canStartAnother: true });
  });

  it("allows a first request when there is no saved booking", () => {
    expect(getBookingPresentation(null)).toEqual({ state: "draft", canSubmit: true, canStartAnother: false });
  });
});
