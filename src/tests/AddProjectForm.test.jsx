import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AddProjectForm from "../components/AddProjectForm";

test("adds new project when form is submitted", async () => {
  const user = userEvent.setup();

  const mockSetProjects = jest.fn();

  render(
    <AddProjectForm
      projects={[]}
      setProjects={mockSetProjects}
    />
  );

  const titleInput = screen.getByLabelText(/title/i);
  const descriptionInput = screen.getByLabelText(/description/i);

  await user.type(titleInput, "New Project");
  await user.type(descriptionInput, "New Description");

 await user.click(screen.getByRole("button", { name: /add/i }));

  expect(mockSetProjects).toHaveBeenCalled();
});