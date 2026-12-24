import { defineConfig } from "@playwright/test";
export default defineConfig({ testDir: "./tests", reporter: "html", use: { baseURL: "https://abhishektests-git.github.io/interview-preparation/testing-page/" }, projects: [{ name: "chromium", use: { browserName: "chromium" } }] });
