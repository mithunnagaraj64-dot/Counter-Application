import { render, screen, fireEvent } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import App from "./App.jsx";

describe("Counter App", () => {
  test("displays initial count of 0 and all three buttons", () => {
    render(<App />);

    expect(screen.getByTestId("count-value")).toHaveTextContent("0");
    expect(screen.getByRole("button", { name: "Increment" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Decrement" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Reset" })).toBeInTheDocument();
  });

  test("increments the count by 1 when Increment is clicked", () => {
    render(<App />);

    const incrementBtn = screen.getByRole("button", { name: "Increment" });
    fireEvent.click(incrementBtn);
    expect(screen.getByTestId("count-value")).toHaveTextContent("1");

    fireEvent.click(incrementBtn);
    expect(screen.getByTestId("count-value")).toHaveTextContent("2");
  });

  test("decrements the count by 1 when Decrement is clicked", () => {
    render(<App />);

    const decrementBtn = screen.getByRole("button", { name: "Decrement" });
    fireEvent.click(decrementBtn);
    expect(screen.getByTestId("count-value")).toHaveTextContent("-1");

    fireEvent.click(decrementBtn);
    expect(screen.getByTestId("count-value")).toHaveTextContent("-2");
  });

  test("resets the count back to 0 when Reset is clicked", () => {
    render(<App />);

    const incrementBtn = screen.getByRole("button", { name: "Increment" });
    const resetBtn = screen.getByRole("button", { name: "Reset" });

    fireEvent.click(incrementBtn);
    fireEvent.click(incrementBtn);
    expect(screen.getByTestId("count-value")).toHaveTextContent("2");

    fireEvent.click(resetBtn);
    expect(screen.getByTestId("count-value")).toHaveTextContent("0");
  });
});
