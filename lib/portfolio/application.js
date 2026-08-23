import { appConfig } from "../../config/config.js";

export const start = () => ({
  ok: true,
  app: appConfig.appName
});
