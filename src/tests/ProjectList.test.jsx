import { render, screen } from "@testing-library/react";
import ProjectList from "../components/ProjectList";

const projects = [
  { id: "1", title: "React App", description: "React project" },
  { id: "2", title: "Vue App", description: "Vue project" },
];

test("renders all projects", () => {
  render(
    <ProjectList
      projects={projects}
      searchQuery=""
    />
  );

  expect(screen.getByText("React App")).toBeInTheDocument();
  expect(screen.getByText("Vue App")).toBeInTheDocument();
});

test("filters projects based on search", () => {
  render(
    <ProjectList
      projects={projects}
      searchQuery="React"
    />
  );

  expect(screen.getByText("React App")).toBeInTheDocument();

  expect(screen.queryByText("Vue App")).not.toBeInTheDocument();
});