# 🧪 Test Case Generator AI – Local LLM (Ollama + TypeScript)

This is a local-first AI-powered tool to generate structured test cases (in JSON) from a user story, using a local Large Language Model (LLM) via [Ollama](https://ollama.com), entirely offline.

### ✅ Status
- ✔️ Runs locally (tested on Mac M4 Pro with 24GB)
- ✔️ Uses `qwen2.5:7b-instruct` as the main LLM
- ✔️ Generates test cases in structured JSON format
- ✔️ Saves results to file (`output.json`)
- ✔️ Written in TypeScript with `yarn` and `ts-node`
- ❌ (Coming soon) Test case review, diff/update, RAG with LanceDB

---

## 📦 Stack

| Component     | Technology             |
|---------------|------------------------|
| LLM runtime   | [Ollama](https://ollama.com) (local) |
| Scripting     | TypeScript + ts-node   |
| HTTP client   | node-fetch@2           |
| Output format | JSON                   |

---

## ⚙️ Setup

> Recommended: Mac with at least 16 GB RAM

### 1. Clone repo / create folder
```bash
mkdir ollama-tester && cd ollama-tester
yarn init -y
````

### 2. Install dependencies

```bash
yarn add node-fetch@2
yarn add --dev typescript ts-node @types/node @types/node-fetch@2
yarn tsc --init
```

### 3. Install and start Ollama

```bash
brew install ollama
ollama serve &
ollama pull qwen2.5:7b-instruct
```

> Optional: test with `phi3:mini`, `llama3`, or `deepseek` models

---

## 🧠 What it does

* Sends a structured prompt to the LLM (example: story + desired output format)
* Reconstructs streamed JSON output from Ollama
* Parses and validates the JSON
* Saves the result to `output.json`

---

## ▶️ Run the script

```bash
yarn ts-node run.ts
```

The output will look like:

```bash
⚙️  Trimit prompt la Ollama...
✅ JSON valid salvat în output.json
```

---

## 📝 File structure

```plaintext
.
├── run.ts          # Main script
├── output.json     # AI-generated test cases
├── prompt.txt      # (optional) Prompt source file
├── tsconfig.json   # TypeScript config
```

---

## ✍️ Example prompt used

```ts
Return ONLY valid JSON.
{
  "title": "Pay bill",
  "steps": [
    { "action": "click pay", "expected": "payment success" }
  ]
}
```

> Later this will be dynamically built from real user stories and style guides.

---

## 📈 Planned Next Steps

* [ ] Zod validation for full `TestCase` schema
* [ ] JSON patch/diff logic for updating test suites
* [ ] Review engine with LLM findings (score, suggestions)
* [ ] Embedding-based RAG search on test case rules/examples
* [ ] Next.js UI
* [ ] Send test case to JIRA after user review
[UI]
  Generate | Review | Update
      |        |        |
      └── Approve → POST /api/jira/push { testCaseId }
                          |
                    [server: find testCase]
                          |
                     createJiraIssue()
                          |
                 { key: "ENG-1234" } ← Jira
                          |
                save status + jiraKey in DB
