import { render, screen } from "@testing-library/react";
import RecipeCard from "../components/RecipeCard";

const recipe = {
  id: 1,
  title: "Tomato Soup",
  image: "https://example.com/tomato.jpg",
  usedIngredientCount: 2,
  missedIngredientCount: 1,
};

test("renders recipe card with title and image", () => {
  render(<RecipeCard recipe={recipe} />);
  expect(screen.getByText(/Tomato Soup/i)).toBeInTheDocument();
  expect(screen.getByRole("img")).toHaveAttribute("src", recipe.image);
});
