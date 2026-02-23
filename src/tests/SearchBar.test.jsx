import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SearchBar from "../components/SearchBar";

test("updates search query on typing", async () => {
  const user = userEvent.setup();

  const mockSetSearch = jest.fn();

  render(
    <SearchBar
      searchQuery=""
      setSearchQuery={mockSetSearch}
    />
  );

  const input = screen.getByPlaceholderText(/search projects/i);

  await user.type(input, "React");

  expect(mockSetSearch).toHaveBeenCalled();
});