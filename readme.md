# 🧠 Test Case Generator AI

A local AI-powered tool to generate and update test cases from user stories using LLMs like Qwen, Deepseek, or others running via [Ollama](https://ollama.com/). Built with TypeScript, Zod, and `undici`.

---

## 📦 Features

- ✅ Generates test cases from a user story and guidelines
- ✅ Automatically parses and validates JSON using Zod schema
- ✅ Supports local LLMs (Ollama-compatible)
- ✅ Filters/updates existing test cases to avoid duplicates
- ✅ Supports single test case, wrapped arrays, or `testCases` object
- ✅ Extensible for Jira integration or test review (WIP)

---

## 🛠️ Tech Stack

- **TypeScript** (strict mode)
- **Zod** – schema validation
- **Undici** – lightweight HTTP client
- **Ollama** – runs LLMs locally (e.g. `qwen`, `deepseek`)
- **Yarn** – package manager

---

## 🚀 Setup

```bash
git clone https://github.com/your-username/test-case-generator-AI.git
cd test-case-generator-AI

yarn install
````

Make sure you have [Ollama installed](https://ollama.com/download) and a model pulled:

```bash
ollama pull qwen:7b
```

Start the Ollama server (optional, some models do this automatically):

```bash
ollama run qwen:7b
```

---

## 🧪 Usage

### 1. Create input files:

* `story.txt` – your user story
* `prompt.txt` – contains LLM instructions (default version included)
* `output.json` – optional, list of existing test cases to compare against

### 2. Run the script

```bash
yarn ts-node run.ts
```

### 3. Output

* Parsed and validated test cases will be written to `output.json`

---

## 📁 Project Structure

```bash
.
├── run.ts              # Main runner script
├── prompt.txt          # LLM prompt for generation
├── story.txt           # User story input
├── output.json         # Resulting valid test cases
├── schema/
│   └── testcase.ts     # Zod schema for validation
├── utils/
│   └── filter.ts       # Keyword/fuzzy filter (optional)
├── tsconfig.json
└── package.json
```

---

## 📋 JSON Test Case Schema

Each test case looks like:

```json
{
  "title": "Verify payment success",
  "priority": "P1",
  "steps": [
    {
      "kind": "action",
      "action": "Click Pay",
      "expected": "Payment is processed"
    }
  ]
}
```

---

## 🔁 Advanced: Test Case Augmentation

If `output.json` contains existing test cases, LLM will:

* Avoid duplicates
* Suggest only new or uncovered scenarios
* Return `[]` if everything is already covered

Make sure your `prompt.txt` contains:

```txt
If all scenarios are already covered by the provided test cases, return an empty array: []
```

---

## 🧩 Future Add-ons

* Jira integration for auto-creation of test cases
* Review & scoring of manually written tests
* CLI input with options for generation/update
* UI frontend for test case management
```
