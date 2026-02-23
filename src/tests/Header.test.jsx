import { render, screen } from "@testing-library/react";
import Header from "../components/Header";

test("renders app title", () => {
  render(<Header />);

  const title = screen.getByText(/personal project showcase app/i);

  expect(title).toBeInTheDocument();
});