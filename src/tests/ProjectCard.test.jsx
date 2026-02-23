import { render, screen } from "@testing-library/react";
import ProjectCard from "../components/ProjectCard";

test("renders project title and description", () => {
  const mockProject = {
    id: "1",
    title: "Test Project",
    description: "Test Description",
  };

  render(<ProjectCard project={mockProject} />);

  expect(screen.getByText("Test Project")).toBeInTheDocument();

  expect(screen.getByText("Test Description")).toBeInTheDocument();
});