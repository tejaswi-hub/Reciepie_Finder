import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";
import axios from "axios";

jest.mock("axios");

test("fetches and displays recipes", async () => {
  axios.get.mockResolvedValue({
    data: [
      { id: 1, title: "Tomato Soup", image: "tomato.jpg", usedIngredientCount: 2, missedIngredientCount: 1 },
    ],
  });

  render(<App />);
  
  fireEvent.change(screen.getByPlaceholderText(/Enter ingredient/i), {
    target: { value: "tomato" },
  });
  fireEvent.click(screen.getByRole("button", { name: /search/i }));

  const recipeTitle = await screen.findByText(/Tomato Soup/i);
  expect(recipeTitle).toBeInTheDocument();
});
