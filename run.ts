import { fetch } from "undici";
import fs from "fs";
import { z } from "zod";
import { TestCase } from "./schema/testcase.ts";

// const prompt = fs.readFileSync("prompt.txt", "utf8");
const story = fs.readFileSync("story.txt", "utf8");
// TODO: Add Jira call to retrive the test cases
const existing = fs.readFileSync("testcases.json", "utf8");

// TODO: Add API call to receive the prompt
const promptRaw = fs.readFileSync("prompt.txt", "utf8");
const prompt = promptRaw
    .replace("{{USER_STORY}}", story)
    .replace("{{EXISTING_JSON_ARRAY}}", existing);

// This can be replaced with API call to the desired LLM
const res = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        model: "qwen2.5:7b-instruct",
        format: "json",
        options: { temperature: 0.2 },
        prompt
    })
});

const lines = (await res.text()).trim().split("\n");
const full = lines.map((l) => {
    try {
        return JSON.parse(l).response || "";
    } catch { return ""; }
}).join("").trim();

try {
    let parsedData = JSON.parse(full);

    if (!Array.isArray(parsedData)) {
        // if there are multiple test cases
        if (Array.isArray(parsedData.testCases)) {
            parsedData = parsedData.testCases;
        }
        // if there is only one test case
        else if (parsedData.title && parsedData.steps) {
            parsedData = [parsedData];
        }
        // If there are no new test cases
        else if (parsedData.length === 0) {
            console.log("✅ No new test cases needed. All scenarios already covered.");
            process.exit(0);
        }
        else {
            throw new Error("Invalid response: expected array or single test case object");
        }
    }

    // Ensure test cases follow the right format
    const parsed = z.array(TestCase).parse(parsedData);

    // TODO: Add Jira call to send the new test cases to JIRA
    fs.writeFileSync("output.json", JSON.stringify(parsed, null, 2));
    console.log("✅ JSON saved in output.json");
} catch (err) {
    console.error("❌ Invalid JSON:", err);
}