import assert from "node:assert/strict";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import type { Project } from "../shared/schema";
import { resolveProjectLiveUrl } from "../shared/project-url";

// PortfolioSection is compiled with classic JSX and expects the React runtime global.
(globalThis as typeof globalThis & { React: typeof React }).React = React;
const { ProjectInfo } = await import("../client/src/components/PortfolioSection");

function project(overrides: Partial<Project> = {}): Project {
  return {
    id: 1,
    title: "Demo project",
    description: "A demo project",
    imageUrl: null,
    technologies: ["TypeScript"],
    liveUrl: null,
    githubUrl: null,
    isVisible: true,
    createdAt: null,
    ...overrides,
  };
}

test("resolveProjectLiveUrl only applies the canonical fallback to the verified legacy row", () => {
  assert.equal(
    resolveProjectLiveUrl(project({ id: 23, title: "Bmo", description: "ADVENTURE TIME PORTFOLIO 3D MODEL", liveUrl: "bmo" })),
    "https://bmo.iammo.dev/",
  );
  assert.equal(resolveProjectLiveUrl(project({ id: 3, title: "BMO 3D", liveUrl: "bmo" })), null);
  assert.equal(
    resolveProjectLiveUrl(project({ id: 23, title: "Bmo", description: "ADVENTURE TIME PORTFOLIO 3D MODEL", liveUrl: "bmo.iammo.dev/edited?x=1#h" })),
    "https://bmo.iammo.dev/edited?x=1#h",
  );
});

test("ProjectInfo resolves the verified legacy BMO row to its canonical URL", () => {
  const markup = renderToStaticMarkup(
    <ProjectInfo
      project={project({
        id: 23,
        title: "Bmo",
        description: "ADVENTURE TIME PORTFOLIO\n3D MODEL\n",
        liveUrl: "bmo",
      })}
      visible
    />,
  );

  assert.match(markup, /href="https:\/\/bmo\.iammo\.dev\/"/);
  assert.match(markup, /data-testid="link-live-23"/);
});

test("ProjectInfo does not resolve raw bmo for a different project row", () => {
  const markup = renderToStaticMarkup(
    <ProjectInfo project={project({ id: 3, title: "BMO 3D", liveUrl: "bmo" })} visible />,
  );

  assert.doesNotMatch(markup, /href=/);
  assert.doesNotMatch(markup, /link-live-3/);
});

test("ProjectInfo gives an edited complete BMO URL precedence and retains GitHub path, query, and hash", () => {
  const markup = renderToStaticMarkup(
    <ProjectInfo
      project={project({
        id: 4,
        title: "BMO 3D",
        liveUrl: "bmo.iammo.dev/path?x=1#h",
        githubUrl: "https://github.com/iammo/bmo-3d/tree/main?tab=readme#install",
      })}
      visible
    />,
  );

  assert.match(markup, /href="https:\/\/bmo\.iammo\.dev\/path\?x=1#h"/);
  assert.match(markup, /data-testid="link-live-4"/);
  assert.match(markup, /href="https:\/\/github\.com\/iammo\/bmo-3d\/tree\/main\?tab=readme#install"/);
  assert.match(markup, /data-testid="link-github-4"/);
});
