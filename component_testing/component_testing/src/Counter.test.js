import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Counter from "./Counter";

describe("Counter Component Test", () => {
  it("Check Initial Value", () => {
    render(<Counter />);
    expect(screen.getByTestId("count")).toHaveTextContent("0");
  });

  it("Btn Increment Test", () => {
    render(<Counter />);
    const btn = screen.getByText("Increment");
    fireEvent.click(btn);
    expect(screen.getByTestId("count")).toHaveTextContent("1");
  });

  it("Btn Decrement Test", () => {
    render(<Counter />);
    const btn = screen.getByText("Decrement");
    fireEvent.click(btn);
    expect(screen.getByTestId("count")).toHaveTextContent("-1");
  });

  it("Btn Mix Test", () => {
    render(<Counter />);
    const btnDe = screen.getByText("Decrement");
    const btnIn = screen.getByText("Increment");
    fireEvent.click(btnIn);
    fireEvent.click(btnDe);
    fireEvent.click(btnDe);
    fireEvent.click(btnIn);
    fireEvent.click(btnIn);
    fireEvent.click(btnDe);
    expect(screen.getByTestId("count")).toHaveTextContent("0");
  });
});