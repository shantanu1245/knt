import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ContactForms } from "./contact-forms";

vi.mock("next/navigation", () => ({ useSearchParams: () => new URLSearchParams() }));

describe("ContactForms", () => {
  it("shows validation errors when submitted empty", async () => {
    const user = userEvent.setup();
    render(<ContactForms />);
    await user.click(screen.getByRole("button", { name: /send message/i }));
    expect(await screen.findByText("Please enter a valid email address")).toBeInTheDocument();
    expect(screen.getByText("Please agree so we can contact you")).toBeInTheDocument();
  });
});
