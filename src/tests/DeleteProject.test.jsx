import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ProjectList from "../components/ProjectList";

test("deletes project when delete button is clicked", async () => {
  const user = userEvent.setup();

  const projects = [
    { id: "1", title: "React App", description: "React project" },
  ];

  const mockDelete = jest.fn();

  render(
    <ProjectList
      projects={projects}
      searchQuery=""
      onDelete={mockDelete}
    />
  );

  const deleteButton = screen.getByRole("button", {
    name: /delete react app/i,
  });

  await user.click(deleteButton);

  expect(mockDelete).toHaveBeenCalledWith("1");
});