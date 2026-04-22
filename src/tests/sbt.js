import { render, screen, fireEvent } from "@testing-library/react";
import SearchBar from "../components/SearchBar";

test("renders input and button", () => {
  render(<SearchBar onSearch={() => {}} />);
  expect(screen.getByPlaceholderText(/Enter ingredient/i)).toBeInTheDocument();
  expect(screen.getByRole("button", { name: /search/i })).toBeInTheDocument();
});

test("calls onSearch with input value", () => {
  const mockSearch = jest.fn();
  render(<SearchBar onSearch={mockSearch} />);
  
  fireEvent.change(screen.getByPlaceholderText(/Enter ingredient/i), {
    target: { value: "tomato" },
  });
  fireEvent.click(screen.getByRole("button", { name: /search/i }));
  
  expect(mockSearch).toHaveBeenCalledWith("tomato");
});
