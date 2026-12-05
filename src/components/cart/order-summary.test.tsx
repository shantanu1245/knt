import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { CouponForm } from "./order-summary";

describe("CouponForm", () => {
  it("shows an error for an unknown code and applies a valid demo code", async () => {
    const user = userEvent.setup();
    render(<CouponForm />);
    await user.type(screen.getByLabelText("Coupon code"), "WRONG");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByRole("alert")).toHaveTextContent("isn't valid");

    await user.clear(screen.getByLabelText("Coupon code"));
    await user.type(screen.getByLabelText("Coupon code"), "demo10");
    await user.click(screen.getByRole("button", { name: "Apply" }));
    expect(screen.getByText("DEMO10")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Remove coupon DEMO10" })).toBeInTheDocument();
  });
});
