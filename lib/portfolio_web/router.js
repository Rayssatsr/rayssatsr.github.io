// Rotas equivalentes a router.ex.
export const routes = [
  { path: "/", to: "PageController.home", pipeline: "browser" },
  { path: "/api/health", to: "PageController.health", pipeline: "api" }
];
