Send it by 

Friday, 1 January at 11:59 pm India time 

1 day left 

CIN checker 

Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours. 

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available. 

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it. 

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Friday, 1 January at 11:59 pm India time. 

The task: build a CIN checker 

Every Indian company has a 21-character Corporate Identity Number (CIN), for example L17110MH1973PLC019786. Every LLP has an LLPIN, for example AAA-1234. Build a web page where someone pastes a list of CINs and LLPINs, one per line, and gets back what each one means: 

Valid or not (and if not, exactly what is wrong) 

Company or LLP 

Listed or unlisted 

State 

Year of incorporation 

Company type (public, private, one-person company, government company, …) 

Research the CIN format yourself. Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …). 

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge: 

How clear and pleasant it is to use, the first time, with no instructions 

Layout, typography, spacing and colour 

How it looks and works on a phone as well as on a laptop 

What it shows when the input is empty, wrong, or very long 

What to send 

Live link to the page. It must open for anyone, without signing in. 

Code repository. A public GitHub link, with all your code pushed. 

Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder. 

A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below. 

Without the AI chats and the video, the project is not reviewed. 

The video: show us your project, as you would in a live interview 

Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most. 

We’d like to hear the story of your project: 

What you built. Open the page and use it, the way a customer would. 

How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code. 

The decisions you made. What did you choose, and why? What did you decide against? 

How you steered the AI. What did you ask for, and where did you have to change its direction? 

What the AI got wrong. Show us a real example. 

How you fixed it. How did you notice, and what did you do? 

Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you. 

If you read from a script, we can’t take your project forward, because we can’t tell what you understand. 

The next round: live, with your AI tools 

If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it. 

What we look at 

Does it work? We’ll paste in tricky numbers. 

Is it well designed? Would a first-time visitor understand it and enjoy it? 

How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer. 

Do you understand what you built? Can you explain it simply? 

You have a **FileSure CIN Checker take-home project due tomorrow, 1 January 2027, at 11:59 PM IST.** 

This is a 3-hour project, but the assessment focuses heavily on **AI steering (35/100 points)** , so the goal isn't just to make it work. You need a polished, reliable tool and be able to explain how you built it using AI. 

I can help you build a complete submission with: 

- A premium, professional, responsive UI suitable for FileSure. 

- CIN and LLPIN validation with precise error messages. 

- Company details extraction: state, incorporation year, listing status, company type. 

- Bulk input handling, copyable results, CSV export, empty and malformed input states. 

- Clean architecture, tested edge cases, and a public GitHub repository. 

- Free deployment on Vercel. 

- Genuine AI conversation records in Markdown. 

- A demo preparation checklist to help you explain your actual decisions and fixes without reading an AI-written script. 

**One important point:** We should research the official CIN format and verify the logic rather than blindly trusting AI-generated validation. 

Would you like me to **start building the entire project with you from scratch, step by step, using React + TypeScript + Tailwind CSS, aiming for a submission-ready result today?** 

Yeah 

We'll build the **FileSure CIN Checker** as a polished, mobile-friendly web application with React, TypeScript and Tailwind CSS, aiming for a production-quality feel rather than a basic college assignment. 

We'll prioritize the assessment criteria: 

**Area What we'll deliver** AI steering – 35 Iterative prompts, testing, correction of AI mistakes Architecture – 20 Clean validation logic, modular code, clear data flow Functionality – CIN/LLPIN checks, bulk input, exact errors, extracted 20 details Presentation – 15 Clear results, polished layout, responsive design Design – 10 Professional FileSure-inspired visual identity 

We'll use **Vite + React + TypeScript + Tailwind CSS** , with no backend required for the initial version. The checker can parse company identifiers locally, so it remains fast, private and easy to deploy free. 

## **Step 1 — Set up the project** 

Open your terminal on Windows and run: 

```
npm create vite@latest filesure-cin-checker -- --template react-ts
```

```
cd filesure-cin-checker
```

```
npm install
```

```
npm install lucide-react
```

```
npm install -D tailwindcss @tailwindcss/vite
```

```
npm run dev
```

Open the local URL Vite provides, usually `http://localhost:5173` . 

For the current Tailwind Vite setup, use the official Tailwind CSS installation guide. 

## **Step 2 — Understand the CIN format** 

The CIN is structured into six parts. 

mcacdm.nic.in+1 

|**Positio**<br>**n**|**L**|**engt**<br>**h**|**Meaning**|
|---|---|---|---|
|1|1||L = Listed, U =<br>Unlisted|
|2–6|5||Industry / NIC code|
|7–8|2||State code|
|9–12|4||Incorporation year|
|13–15|3||Company type|



##### 16–21 6 Registration number 

Example: `L17110MH1973PLC019786` 

- L: Listed 

- 17110: Industry code 

- MH: Maharashtra 

- 1973: Incorporation year 

- PLC: Public limited company 

- 019786: Registration number 

An LLPIN is different. It follows a pattern such as `AAA-1234` and does not encode state, year or listing status. 

CS Pratik K Shah+1 

**Important architecture decision:** Our tool will distinguish a structurally valid identifier from a verified official company record. A format checker cannot guarantee that an identifier actually exists in MCA records or that its current listing status is unchanged. 

## **Step 3 — Build the validation engine** 

Create this file: 

```
src/validator.ts
```

```
export type CheckResult = {
  input: string;
  normalized: string;
  valid: boolean;
  entityType: "Company" | "LLP" | "Unknown";
  listingStatus?: string;
  state?: string;
  year?: number;
  companyType?: string;
  industryCode?: string;
  registrationNumber?: string;
  errors: string[];
  message: string;
};
const states: Record<string, string> = {
  AN: "Andaman and Nicobar Islands",
```

```
  AP: "Andhra Pradesh",
```

```
  AR: "Arunachal Pradesh",
```

```
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
```

```
  DD: "Dadra and Nagar Haveli and Daman and Diu",
```

```
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
```

```
  HP: "Himachal Pradesh",
```

```
  HR: "Haryana",
```

```
  JH: "Jharkhand",
```

```
  JK: "Jammu and Kashmir",
```

```
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
```

```
  LD: "Lakshadweep",
```

```
  MH: "Maharashtra",
```

```
  ML: "Meghalaya",
```

```
  MN: "Manipur",
```

```
  MP: "Madhya Pradesh",
```

```
  MZ: "Mizoram",
```

```
  NL: "Nagaland",
  OD: "Odisha",
  PB: "Punjab",
```

```
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
```

```
  UK: "Uttarakhand",
```

```
  WB: "West Bengal",
```

```
};
```

```
const companyTypes: Record<string, string> = {
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
  OPC: "One Person Company",
  GOI: "Union Government Company",
  SGC: "State Government Company",
  FLC: "Foreign Public Company",
  FTC: "Foreign Private Company",
  NPL: "Section 8 / Non-profit Company",
  ULL: "Unlimited Liability Public Company",
  ULT: "Unlimited Liability Private Company",
  GAP: "Guarantee and Association Public Company",
  GAT: "Guarantee and Association Private Company",
};
export function validateIdentifier(raw: string): CheckResult {
  const normalized = raw.trim().toUpperCase();
  const errors: string[] = [];
  const base: CheckResult = {
    input: raw,
    normalized,
    valid: false,
    entityType: "Unknown",
    errors,
    message: "",
  };
  if (!normalized) {
    return { ...base, message: "Enter a CIN or LLPIN." };
  }
```

```
  if (/^[A-Z]{3}-?\d{4}$/.test(normalized)) {
```

```
    return {
```

```
      ...base,
      normalized: normalized.replace(/([A-Z]{3})(\d{4})/, "$1-$2"),
      valid: true,
      entityType: "LLP",
      message: "Valid LLPIN format. Official registration not verified.",
    };
  }
```

```
  if (/^[A-Z]{3}/.test(normalized) && !/^[A-Z]{3}-?
\d{4}$/.test(normalized)) {
```

```
    errors.push("LLPIN must contain 3 letters followed by 4 digits.");
    return { ...base, entityType: "LLP", errors, message: errors[0] };
  }
```

```
  if (normalized.length !== 21) {
```

```
    errors.push(`Expected 21 characters for a CIN; received $
{normalized.length}.`);
  }
```

```
  if (!/^[LU]/.test(normalized)) {
```

```
    errors.push("Character 1 must be L (listed) or U (unlisted).");
  }
```

```
  if (!/^\d{5}$/.test(normalized.slice(1, 6))) {
```

```
    errors.push("Characters 2–6 must be a five-digit industry code.");
  }
```

```
  const stateCode = normalized.slice(6, 8);
```

```
  if (!states[stateCode]) {
```

```
    errors.push(`Unknown state code: ${stateCode || "missing"}.`);
  }
```

```
  const yearText = normalized.slice(8, 12);
  const year = Number(yearText);
```

```
  if (!/^\d{4}$/.test(yearText) || year < 1850 || year > new
Date().getFullYear()) {
    errors.push("Incorporation year is missing or outside the supported
range.");
  }
  const typeCode = normalized.slice(12, 15);
  if (!companyTypes[typeCode]) {
    errors.push(`Unknown company type code: ${typeCode || "missing"}.`);
  }
  if (!/^\d{6}$/.test(normalized.slice(15, 21))) {
    errors.push("Characters 16–21 must be a six-digit registration
number.");
  }
  return {
    ...base,
    entityType: "Company",
    valid: errors.length === 0,
    listingStatus:
      normalized[0] === "L" ? "Listed" : "Unlisted",
    state: states[stateCode],
    year,
    companyType: companyTypes[typeCode],
    industryCode: normalized.slice(1, 6),
    registrationNumber: normalized.slice(15, 21),
    errors,
    message:
      errors.length === 0
        ? "Valid CIN format. Official registration not verified."
```

```
        : "Invalid CIN format.",
```

```
  };
```

```
}
```

This is our first version. Later we'll test edge cases and refine it. Notice the distinction between format validation and official verification. 

## **Step 4 — Build the UI** 

Next, we'll create a dashboard with: 

- FileSure branding and clean typography 

- Large multiline input with one identifier per line 

- Example CIN and LLPIN buttons 

- A Check Identifiers button 

- Results cards showing validity, company type, state and year 

- Specific validation errors 

- Summary counts and CSV export 

- Loading, empty and error states 

- Mobile-friendly layout 

## **Step 5 — Deploy** 

Once the project is working: 

- Push it to GitHub 

- Deploy on Vercel 

- Test the live URL in incognito mode 

- Record your 5-minute walkthrough 

- Export the actual AI conversations to `ai-chats/` as Markdown 

**Let's do this interactively:** Run the setup commands first. If Vite starts successfully, tell me and I'll give you the complete premium UI implementation, including the responsive results table and CSV export. 

C:\Users\OMKAR>npm create vite@latest filesure-cin-checker -- --template react-ts 

'npm' is not recognized as an internal or external command, 

operable program or batch file. 

C:\Users\OMKAR>cd filesure-cin-checker 

The system cannot find the path specified. 

C:\Users\OMKAR>npm install 

'npm' is not recognized as an internal or external command, 

operable program or batch file. 

###### C:\Users\OMKAR>npm install lucide-react 

'npm' is not recognized as an internal or external command, 

operable program or batch file. 

C:\Users\OMKAR>npm install -D tailwindcss @tailwindcss/vite 

'npm' is not recognized as an internal or external command, 

operable program or batch file. 

###### C:\Users\OMKAR>npm run dev 

'npm' is not recognized as an internal or external command, 

operable program or batch file. 

The error means **Node.js and npm are either not installed on your Windows PC or Node.js isn't added to PATH.** Your project hasn't been created yet, so the later commands also failed. 

Let's fix it first. 

## **Step 1: Install Node.js** 

<u>What Exactly is Node.js? A Guide for Beginners</u> 

freecodecamp.org 

1. Open the official website: https://nodejs.org/ 

2. Download the **LTS version for Windows** . 

3. Run the `.msi` installer. 

4. Keep the default settings. 

5. Make sure the option to add Node.js to PATH is enabled, if shown. 

6. Complete installation. 

## **Step 2: Restart CMD** 

Close your existing Command Prompt completely. 

Open a new CMD window and run: 

```
node -v
```

```
npm -v
```

You should see version numbers, for example: 

```
v22.x.x
```

```
10.x.x
```

The exact versions may differ. 

## **Step 3: Create the project** 

Once both commands work, run these one by one: 

```
cd C:\Users\OMKAR
```

```
npm create vite@latest filesure-cin-checker -- --template react-ts
```

```
cd filesure-cin-checker
```

```
npm install
npm install lucide-react
```

```
npm install -D tailwindcss @tailwindcss/vite
```

Then: 

```
npm run dev
```

Open the local URL shown in CMD. 

**Do Step 1 and Step 2 first.** Send me the output of `node -v` and `npm -v` if you encounter another issue. I'll guide you from there until your FileSure checker is running. 

normal or arm 

Choose **Normal (x64)** — not ARM. 

Your Windows PC is using a standard Intel/AMD processor architecture. 

Download the **Windows x64 LTS installer (.msi)** from Node.js official website. 



<!-- Start of picture text -->
Node.js Setup ×<br>Custom Setup node<br>Select the way you want features to be installed.<br>S<br>Click the icons in the tree below to change the way features will be installed.<br>Node.js runtime Install the core Node.js runtime<br>-npm package manager (node.exe).<br>Online documentation shortcuts<br>+ Add to PATH<br>This feature requires 95MB on your<br>hard drive.<br>Browse...<br>Reset Disk Usage Back Next Cancel<br><!-- End of picture text -->

###### which one should i select 

Keep all the default options selected as shown in your screenshot. 

Make sure these are enabled: 

- Node.js runtime 

- npm package manager 

- Add to PATH 

##### **Click Next → Install.** 

After installation, reopen CMD and run `node -v` and `npm -v` . 



<!-- Start of picture text -->
×<br>Node.js Setup<br>Tools for Native Modules nod<br>Optionally install the tools necessary to compile native modules.<br>S<br>Some npm modules need to be compiled from C/C++ when installing. If you want to be able<br>to install such modules, some tools (Python and Visual Studio Build Tools) need to be<br>installed.<br>Automatically install the necessary tools. Note that this will also install Chocolatey. The<br>script will pop-up in a new window after the installation completes.<br>Alternatively, follow the instructions at https://github.com/nodejs/node-gyp#on-windows to<br>install the dependencies yourself.<br>Back Next Cancel<br><!-- End of picture text -->

should i tick the checkbox or not 

**Untick the checkbox.** It's not required for our React + TypeScript project. 

It installs extra tools like Python, Visual Studio Build Tools, and Chocolatey. 

Just click **Next → Install** and finish Node.js setup. 

Which linter to use? Oxlint ESLint 

##### Choose **ESLint** . 

It's widely used, well-supported with React and TypeScript, and a good choice for this project. 

###### Add Vite DevTools? No Yes 

Choose **No** . We don't need Vite DevTools for this project. 

Install with npm and start now? Yes/No 

Choose **Yes** . It will install the dependencies and start the project automatically. 



<!-- Start of picture text -->
C:\Windows\system32\cmd.exe<br>Add Vite DevTools?<br>No<br>Install with npm and start now?<br>Yes<br>Scaffolding project in C:\Users\OMKAR\filesure-cin-checker...<br>Installing dependencies with npm...<br>added 161 packages, and audited 162 packages in 42s<br>42 packages are looking for funding<br>run npm fund' for details<br>found 0 vulnerabilities<br>Starting dev server...<br>filesure-cin-checker@0.0.0 dev<br>vite<br>VITE v8.4.6 ready in 335 ms<br>Local: http://localhost:5173/<br>团 Network: use --host to expose<br>press h + enter to show help<br>filesure-cin-checker<br><!-- End of picture text -->

Perfect! **Your Vite project is successfully created and running.** No installation errors, and 0 vulnerabilities reported. 

Open this in your browser: 

Development server running 

http://localhost:5173/ 

#### **Next step** 

1. Open VS Code. 

2. Click **File → Open Folder** . 

3. Select `C:\Users\OMKAR\filesure-cin-checker` . 

4. Open the project. 

Keep CMD running while developing. 

**Tell me when you've opened the project in VS Code.** I'll give you the complete premium FileSure UI and working CIN/LLPIN checker implementation next. 



<!-- Start of picture text -->
Edfit Terminal の 08   0<br>Welcome×<br>Visual Studio Code<br>Start Walkthroughs<br>New lle.<br>Open File<br>Open Folder.<br>Recent<br>LastYear-Project<br><!-- End of picture text -->

Great! Your project folder is open in VS Code. Now let's build the actual FileSure CIN Checker. 

## **Step 1: Install Tailwind CSS** 

In VS Code, click **Terminal → New Terminal** . 

##### Run: 

```
npm install tailwindcss @tailwindcss/vite lucide-react
```

## **Step 2: Tell me when it's installed** 

Next, I'll give you the complete code for: 

- Premium FileSure dashboard UI 

- CIN and LLPIN bulk checker 

- State, year, listing status and company type extraction 

- Detailed validation errors 

- Results table with status indicators 

- CSV export and copy functionality 

- Responsive desktop and mobile layout 

We'll build it file by file and test it before deployment. 

##### **Keep your existing Vite terminal running.** 

PS C:\Users\OMKAR\filesure-cin-checker> npm install tailwindcss @tailwindcss/vite lucide-react npm : File C:\Program Files\nodejs\npm.ps1 cannot be loaded because running scripts is disabled on this system. For more information, see 

about_Execution_Policies at https:/go.microsoft.com/fwlink/?LinkID=135170. 

At line:1 char:1 

+ npm install tailwindcss @tailwindcss/vite lucide-react 

+ ~~~ 

- + CategoryInfo          : SecurityError: (:) [], PSSecurityException 

- + FullyQualifiedErrorId : UnauthorizedAccess 

This is a **Windows PowerShell execution policy issue** , not an npm installation problem. Node.js is installed correctly. 

#### **Fix 1 — Easiest (recommended)** 

In your VS Code terminal, run: 

```
npm.cmd install tailwindcss @tailwindcss/vite lucide-react
```

Using `npm.cmd` bypasses the PowerShell script restriction without changing your system security settings. 

#### **Fix 2 — If you prefer normal npm commands** 

Open PowerShell as your normal user and run: 

```
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Press `Y` and Enter if prompted. 

Then restart your VS Code terminal and run: 

```
npm install tailwindcss @tailwindcss/vite lucide-react
```

**Try Fix 1 first.** Send me the output when it finishes, and we'll proceed with the UI implementation. 

Done 

Now let's build the actual FileSure CIN Checker. We'll replace the starter Vite page with a polished professional interface and working bulk validation. 

**First, we'll create the validation engine, then connect it to the UI.** This keeps the code organized and makes it easier to explain during the interview. 

## **1. Configure Tailwind** 

In VS Code Explorer, open `vite.config.ts` and replace its contents with: 

```
import { defineConfig } from "vite";
```

```
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
```

`export default defineConfig({ plugins: [react(), tailwindcss()], });` Open `src/index.css` and replace everything with: `@import "tailwindcss"; :root { font-family: Inter, "Segoe UI", sans-serif; color: #182230; background: #f6f8fb; font-synthesis: none; text-rendering: optimizeLegibility; -webkit-font-smoothing: antialiased; } * { box-sizing: border-box; } body { margin: 0; min-width: 320px; } button, textarea { font: inherit; } button { cursor: pointer; }` 

```
::selection {
  background: #c8ddff;
  color: #142d50;
}
```

## **2. Create the CIN/LLPIN validation engine** 

Right-click `src` → New File → `validator.ts` . Paste this: 

```
export type CheckResult = {
  input: string;
  normalized: string;
  valid: boolean;
  entityType: "Company" | "LLP" | "Unknown";
  listingStatus: string;
  state: string;
  year: string;
  companyType: string;
  industryCode: string;
  registrationNumber: string;
  errors: string[];
  message: string;
};
const states: Record<string, string> = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Dadra and Nagar Haveli and Daman and Diu",
  DL: "Delhi",
  GA: "Goa",
```

```
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UK: "Uttarakhand",
  WB: "West Bengal",
};
```

```
const companyTypes: Record<string, string> = {
```

```
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
  OPC: "One Person Company",
  GOI: "Union Government Company",
  SGC: "State Government Company",
```

```
  FLC: "Foreign Public Company",
  FTC: "Foreign Private Company",
  NPL: "Section 8 / Non-profit Company",
  ULL: "Unlimited Liability Public Company",
  ULT: "Unlimited Liability Private Company",
  GAP: "Guarantee and Association Public Company",
  GAT: "Guarantee and Association Private Company",
};
function createResult(
  input: string,
  normalized: string,
  errors: string[],
  entityType: CheckResult["entityType"] = "Unknown",
): CheckResult {
  return {
    input,
    normalized,
    valid: errors.length === 0,
    entityType,
    listingStatus: "—",
    state: "—",
    year: "—",
    companyType: "—",
    industryCode: "—",
    registrationNumber: "—",
    errors,
    message: errors.length
      ? "Invalid identifier format"
      : "Valid identifier format. MCA record not verified.",
  };
}
```

```
export function validateIdentifier(input: string): CheckResult {
```

```
  const normalized = input.trim().toUpperCase();
```

```
  if (!normalized) {
    return createResult(input, normalized, ["Input is empty."]);
  }
  // LLPIN: three letters followed by four digits.
  const llp = normalized.replace("-", "");
```

```
  if (/^[A-Z]{3}\d{4}$/.test(llp)) {
    return {
      ...createResult(input, `${llp.slice(0, 3)}-${llp.slice(3)}`, [],
"LLP"),
      message: "Valid LLPIN format. MCA record not verified.",
    };
  }
```

```
  if (/^[A-Z]{3}/.test(normalized)) {
    return createResult(input, normalized, [
      "LLPIN must contain 3 letters followed by 4 digits (AAA-1234).",
    ], "LLP");
  }
```

```
  const errors: string[] = [];
```

```
  if (normalized.length !== 21) {
    errors.push(
      `CIN must contain exactly 21 characters. Found $
{normalized.length}.`,
    );
  }
```

```
  if (!/^[LU]/.test(normalized)) {
```

```
    errors.push("First character must be L (listed) or U (unlisted).");
```

```
  }
```

```
  const industry = normalized.slice(1, 6);
```

```
  if (!/^\d{5}$/.test(industry)) {
    errors.push("Characters 2–6 must be a five-digit industry code.");
  }
```

```
  const stateCode = normalized.slice(6, 8);
```

```
  if (!states[stateCode]) {
    errors.push(`Unknown state code '${stateCode}'.`);
  }
```

```
  const yearText = normalized.slice(8, 12);
```

```
  const currentYear = new Date().getFullYear();
```

```
  if (!/^\d{4}$/.test(yearText)) {
    errors.push("Characters 9–12 must be a four-digit incorporation
year.");
```

```
  } else if (Number(yearText) < 1850 || Number(yearText) > currentYear) {
    errors.push(`Incorporation year must be between 1850 and $
{currentYear}.`);
```

```
  }
```

```
  const typeCode = normalized.slice(12, 15);
```

```
  if (!companyTypes[typeCode]) {
    errors.push(`Unrecognized company type code '${typeCode}'.`);
```

```
  }
```

```
  const registration = normalized.slice(15, 21);
```

```
  if (!/^\d{6}$/.test(registration)) {
```

```
    errors.push("Characters 16–21 must be a six-digit registration
number.");
```

```
  }
```

```
  const result = createResult(input, normalized, errors, "Company");
```

```
  result.listingStatus = normalized[0] === "L" ? "Listed" : "Unlisted";
  result.state = states[stateCode] ?? "Unknown";
  result.year = yearText || "—";
  result.companyType = companyTypes[typeCode] ?? "Unknown";
  result.industryCode = industry || "—";
  result.registrationNumber = registration || "—";
```

```
  if (!errors.length) {
    result.message = "Valid CIN format. MCA record not verified.";
  }
```

```
  return result;
}
```

This validator checks the identifier's structure and known fields. It does not claim to verify the company against live MCA records. 

## **3. Build the complete application** 

Open `src/App.tsx` and replace everything with this code. 

```
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  CircleHelp,
  Clipboard,
  Download,
  FileCheck2,
  FileSpreadsheet,
  Landmark,
  RotateCcw,
  ShieldCheck,
  Sparkles,
```

```
  XCircle,
```

```
} from "lucide-react";
import { validateIdentifier, type CheckResult } from "./validator";
```

```
const example = [
  "L17110MH1973PLC019786",
  "U74999MH2015PTC123456",
  "AAA-1234",
  "INVALID123",
].join("\n");
```

```
function downloadCSV(results: CheckResult[]) {
  const headers = [
    "Input",
    "Normalized",
    "Status",
    "Entity",
    "Listing",
    "State",
    "Year",
    "Company Type",
    "Industry Code",
    "Registration Number",
    "Errors",
  ];
  const rows = results.map((r) => [
    r.input,
    r.normalized,
    r.valid ? "Valid format" : "Invalid",
    r.entityType,
    r.listingStatus,
    r.state,
    r.year,
```

```
    r.companyType,
    r.industryCode,
    r.registrationNumber,
    r.errors.join("; "),
  ]);
  const csv = [headers, ...rows]
    .map((row) =>
      row.map((value) => `"${String(value).replace(/"/g,
'""')}"`).join(","),
    )
    .join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "filesure-cin-results.csv";
  link.click();
  URL.revokeObjectURL(url);
}
function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<CheckResult[]>([]);
  const [copied, setCopied] = useState(false);
  const total = results.length;
  const validCount = results.filter((r) => r.valid).length;
  const invalidCount = total - validCount;
```

```
  const lines = useMemo(
```

```
    () => input.split(/\r?\n/).map((line) => line.trim()).filter(Boolean),
    [input],
  );
```

```
  function checkIdentifiers() {
```

```
    const unique = [...new Set(lines)];
```

```
    setResults(unique.map(validateIdentifier));
  }
```

```
  function copyResults() {
```

```
    const text = results
```

```
      .map(
        (r) =>
```

```
          `${r.normalized}: ${r.valid ? "Valid format" : "Invalid"}\n$
{r.errors.join("\n")}`,
      )
      .join("\n\n");
```

```
    navigator.clipboard.writeText(text);
```

```
    setCopied(true);
```

```
    setTimeout(() => setCopied(false), 1800);
```

```
  }
```

```
  return (
```

```
    <div className="min-h-screen bg-[#f6f8fb] text-slate-800">
```

```
      <header className="border-b border-slate-200 bg-white">
```

```
        <div className="mx-auto flex max-w-7xl items-center justify-between
px-5 py-4 lg:px-8">
```

```
          <a href="#" className="flex items-center gap-3">
```

```
            <div className="flex h-10 w-10 items-center justify-center
rounded-xl bg-blue-700 text-white">
```

```
              <Landmark size={22} />
```

```
            </div>
```

```
            <div>
```

```
              <div className="text-lg font-bold tracking-tight text-
```

```
slate-900">
```

```
                File<span className="text-blue-700">Sure</span>
              </div>
```

```
              <div className="text-[11px] font-medium tracking-wider text-
```

```
slate-500">
```

```
                COMPANY INTELLIGENCE
```

```
              </div>
```

```
            </div>
```

```
          </a>
```

```
          <div className="hidden items-center gap-2 rounded-full border
border-slate-200 px-3 py-1.5 text-xs text-slate-600 sm:flex">
```

```
            <ShieldCheck size={15} className="text-emerald-600" />
```

```
            Local format validation
```

```
          </div>
```

```
        </div>
```

```
      </header>
```

```
      <main className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-12">
```

```
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-
row md:items-end">
```

```
          <div>
```

```
            <div className="mb-3 inline-flex items-center gap-2 rounded-
full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
```

```
              <Sparkles size={14} />
```

```
              Free verification utility
```

```
            </div>
```

```
            <h1 className="text-3xl font-bold tracking-tight text-slate-950
md:text-4xl">
```

```
              CIN & LLPIN Checker
```

```
            </h1>
```

```
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500
md:text-base">
```

```
              Validate Indian company identifiers in bulk. Understand the
              structure, decode key details and spot formatting errors in
seconds.
```

```
            </p>
          </div>
```

```
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Building2 size={17} />
            Companies & LLPs
          </div>
        </div>
```

```
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="overflow-hidden rounded-2xl border border-
slate-200 bg-white shadow-sm">
```

```
            <div className="border-b border-slate-100 px-6 py-5">
```

```
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center
rounded-lg bg-blue-50 text-blue-700">
```

```
                  <FileSpreadsheet size={19} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">Enter
identifiers</h2>
```

```
                  <p className="mt-0.5 text-xs text-slate-500">
                    One CIN or LLPIN per line
                  </p>
                </div>
              </div>
            </div>
```

```
            <div className="p-6">
```

```
              <div className="mb-2 flex items-center justify-between">
```

```
                <label htmlFor="identifierInput" className="text-sm font-
medium">
```

```
                  Identifier list
```

```
                </label>
```

```
                <span className="text-xs text-slate-400">{lines.length}
entries</span>
```

```
              </div>
              <textarea
                id="identifierInput"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={"L17110MH1973PLC019786\nAAA-1234"}
                className="h-64 w-full resize-y rounded-xl border border-
slate-200 bg-slate-50 p-4 font-mono text-sm leading-7 text-slate-800
outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4
focus:ring-blue-50"
```

```
              />
              <div className="mt-3 flex flex-wrap items-center justify-
between gap-3">
                <button
                  onClick={() => setInput(example)}
                  className="text-sm font-medium text-blue-700 hover:text-
blue-900"
                >
                  Try sample data
                </button>
                <button
                  onClick={() => {
                    setInput("");
                    setResults([]);
                  }}
                  className="flex items-center gap-1.5 text-sm text-
slate-500 hover:text-slate-800"
                >
                  <RotateCcw size={14} />
                  Clear all
                </button>
              </div>
              <button
```

```
                onClick={checkIdentifiers}
```

```
                disabled={!lines.length}
```

```
                className="mt-6 flex w-full items-center justify-center
gap-2 rounded-xl bg-blue-700 px-5 py-3.5 text-sm font-semibold text-white
shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed
disabled:bg-slate-300"
```

```
              >
                Check identifiers
                <ArrowRight size={17} />
              </button>
```

```
              <div className="mt-4 flex items-start gap-2 rounded-lg bg-
amber-50 p-3 text-xs leading-5 text-amber-800">
```

```
                <CircleHelp size={15} className="mt-0.5 shrink-0" />
                This tool checks identifier format. It does not confirm
live MCA
```

```
                registration or current listing status.
              </div>
            </div>
          </section>
```

```
          <section className="overflow-hidden rounded-2xl border border-
slate-200 bg-white shadow-sm">
```

```
            <div className="flex items-center justify-between border-b
border-slate-100 px-6 py-5">
```

```
              <div className="flex items-center gap-3">
```

```
                <div className="flex h-9 w-9 items-center justify-center
rounded-lg bg-emerald-50 text-emerald-700">
                  <FileCheck2 size={19} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">Validation
results</h2>
```

```
                  <p className="mt-0.5 text-xs text-slate-500">
                    Detailed format analysis
                  </p>
                </div>
              </div>
```

```
              {total > 0 && (
                <button
```

```
                  onClick={copyResults}
                  className="flex items-center gap-1.5 rounded-lg border
border-slate-200 px-3 py-2 text-xs font-medium hover:bg-slate-50"
                >
                  <Clipboard size={14} />
                  {copied ? "Copied!" : "Copy"}
                </button>
              )}
            </div>
            {total === 0 ? (
              <div className="flex min-h-[400px] flex-col items-center
justify-center px-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-
center rounded-2xl bg-slate-100 text-slate-400">
                  <FileCheck2 size={28} />
                </div>
                <h3 className="font-semibold text-slate-800">Ready to
check</h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-
slate-500">
                  Paste your CINs and LLPINs on the left and click Check
identifiers
                  to see the results here.
                </p>
              </div>
            ) : (
              <div className="p-6">
                <div className="mb-5 grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">Total</p>
                    <p className="mt-1 text-2xl font-bold">{total}</p>
                  </div>
                  <div className="rounded-xl bg-emerald-50 p-3">
```

```
                    <p className="text-xs text-emerald-700">Valid
format</p>
                    <p className="mt-1 text-2xl font-bold text-
emerald-800">
                      {validCount}
                    </p>
                  </div>
                  <div className="rounded-xl bg-red-50 p-3">
                    <p className="text-xs text-red-700">Invalid</p>
                    <p className="mt-1 text-2xl font-bold text-red-800">
                      {invalidCount}
                    </p>
                  </div>
                </div>
```

```
                <div className="max-h-[520px] space-y-3 overflow-y-auto
pr-1">
```

```
                  {results.map((result, index) => (
                    <article
                      key={`${result.normalized}-${index}`}
                      className="rounded-xl border border-slate-200 p-4"
                    >
                      <div className="flex items-start justify-between
gap-3">
```

```
                        <div className="min-w-0">
```

```
                          <p className="break-all font-mono text-sm font-
semibold text-slate-900">
```

```
                            {result.normalized || "(empty)"}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
```

```
                            {result.entityType}
                          </p>
                        </div>
```

```
                        <span
```

```
                          className={`flex shrink-0 items-center gap-1
rounded-full px-2.5 py-1 text-xs font-semibold ${
```

```
                            result.valid
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {result.valid ? (
                            <CheckCircle2 size={13} />
                          ) : (
                            <XCircle size={13} />
                          )}
                          {result.valid ? "Valid format" : "Invalid"}
                        </span>
                      </div>
                      {result.valid && result.entityType === "Company" && (
                        <div className="mt-4 grid grid-cols-2 gap-3 border-
t border-slate-100 pt-3 text-xs">
                          <div>
                            <p className="text-slate-400">Listing</p>
                            <p className="mt-1 font-
medium">{result.listingStatus}</p>
                          </div>
                          <div>
                            <p className="text-slate-400">State</p>
                            <p className="mt-1 font-medium">{result.state}
</p>
                          </div>
                          <div>
                            <p className="text-slate-400">Year</p>
                            <p className="mt-1 font-medium">{result.year}
</p>
                          </div>
                          <div>
                            <p className="text-slate-400">Company type</p>
                            <p className="mt-1 font-
medium">{result.companyType}</p>
```

```
                          </div>
                          <div>
                            <p className="text-slate-400">Industry code</p>
                            <p className="mt-1 font-
medium">{result.industryCode}</p>
```

```
                          </div>
```

```
                          <div>
                            <p className="text-slate-400">Registration
no.</p>
```

```
                            <p className="mt-1 font-
medium">{result.registrationNumber}</p>
                          </div>
                        </div>
                      )}
```

```
                      {result.errors.length > 0 && (
```

```
                        <div className="mt-3 rounded-lg bg-red-50 p-3">
                          <p className="mb-1.5 text-xs font-semibold text-
red-800">
```

```
                            Issues found
```

```
                          </p>
```

```
                          <ul className="space-y-1">
```

```
                            {result.errors.map((error, i) => (
                              <li
                                key={i}
                                className="text-xs leading-5 text-red-700"
                              >
```

```
                                • {error}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <p className="mt-3 text-xs leading-5 text-slate-500">
                        {result.message}
```

```
                      </p>
```

```
                    </article>
```

```
                  ))}
```

```
                </div>
```

```
                  onClick={() => downloadCSV(results)}
```

```
                  className="mt-5 flex w-full items-center justify-center
gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold
text-slate-700 transition hover:bg-slate-50"
```

```
                  <Download size={16} />
```

```
                  Export results to CSV
```

```
              </div>
```

```
            )}
```

```
          </section>
```

```
        </div>
```

```
        <footer className="mt-8 flex flex-col justify-between gap-3 border-
t border-slate-200 pt-5 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 FileSure CIN Checker · Independent format validation
utility</p>
```

```
          <p className="flex items-center gap-1.5">
```

```
            <ShieldCheck size={14} className="text-emerald-600" />
```

```
            Your input stays in your browser
```

```
          </p>
```

```
        </footer>
```

```
      </main>
```

```
    </div>
```

```
  );
```

```
}
```

```
export default App;
```

## **4. Check** **`src/main.tsx`** 

Make sure it contains: 

```
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
```

```
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
```

## **5. Run the application** 

Save all files using `Ctrl + Shift + S` . 

In the VS Code terminal, run: 

```
npm run dev
```

Open: 

http://localhost:5173/ 

Click **Try sample data** and then **Check identifiers** . 

You should see: 

- Valid-format and invalid counts 

- Company and LLP classification 

- State and year extraction 

- Listing and company type 

- Specific validation errors 

- CSV export 

## **6. Verify before deployment** 

Try these test cases: 

**Input Expected** `L17110MH1973PLC019` Valid CIN format `786 AAA-1234` Valid LLPIN format Valid LLPIN format after `ABC1234` normalization 

`12345` Invalid CIN `X17110MH1973PLC019 786` Invalid listing character `L17110ZZ1973PLC019` Invalid state code `786` Empty input No results until check 

One key point for your interview: the tool validates the identifier format, not the actual live MCA company record. That distinction is important for a professional compliance-oriented product. 

**Send me a screenshot of the running page after you paste the code.** Then we'll improve any UI issues, refine the validation rules, and prepare the GitHub + Vercel deployment. 

'Check' is declared but its value is never read.ts(6133) (alias) const Check: LucideIcon import Check _@component_ 

_@name_ — Check 

_@description_ — Lucide SVG icon component, renders SVG Element with children. 

_@preview_ — img - <u>https://lucide.dev/icons/check</u> 

_@see_ — <u>https://lucide.dev/guide/packages/lucide-react</u> - Documentation 

_@param_ `props` — Lucide icons props and any valid SVG attribute 

That's just a **TypeScript warning** , not an error. In `App.tsx` , you imported the `Check` icon but never used it. 

#### **Fix** 

At the top of `src/App.tsx` , find: 

```
import {
  ArrowRight,
  Check,
```

```
  CheckCircle2,
```

Remove `Check,` so it becomes: 

```
import {
  ArrowRight,
  CheckCircle2,
```

Save with `Ctrl + S` . 

##### **Warning gone.** No need to change anything else. 



<!-- Start of picture text -->
©PS C:\Users\OMKAR\filesure-cin-checker> npm run dev<br>filesure-cin-checken@0.0.0 dev<br>> vite<br>error when starting dev server:<br>Plugin: vite:command-lock<br>Error: Found another Vite dev process for this project at http://localhost:5173/ (PID 11020).<br>at scanCommandLocks (file:///C:/Users/OMKAR/filesure-cin-checker/node_modules/vite/dist/node/cli.js:751:9)<br>at async Object.publish (file:///C:/Users/OMKAR/filesure-cin-checker/node_modules/vite/dist/node/cli.js:818:4)<br>at async BasicMinimalPluginContext.configureServer (file:///C:/Users/OMKAR/filesure-cin-checker/node_modules/vite/dist/node/cli.js:862:3)<br>at async applyMiddlewares (file:///C:/Users/OMKAR/filesure-cin-checker/node_modules/vite/dist/node/chunks/node.js:26939:84)<br>at async _createServer (file:///C:/Users/OMKAR/filesure-cin-checker/node_modules/vite/dist/node/chunks/node.js:26851:3)<br>at async CAC.<anonymous> (file:///C:/Users/OMKAR/filesure-cin-checker/node_modules/vite/dist/node/cli.js:975:18) {<br>plugin: 'vite:comnand-lock',<br>hook: "configureServer<br><!-- End of picture text -->

This is **not a code error** . Your Vite development server is already running at `http://localhost:5173/` with PID `11020` . You tried to start a second instance of the same project. 

#### **Fix (recommended)** 

1. Go back to the first CMD/terminal window where Vite was running. 

2. Keep that terminal open. 

3. Open your browser at: 

4. http://localhost:5173/ 

#### **If you want to restart the server** 

In the terminal running Vite, press: 

```
Ctrl + C
```

Then run: 

```
npm.cmd run dev
```

**For now, just open localhost:5173 and check your FileSure UI.** Send me a screenshot of what appears in the browser. 



<!-- Start of picture text -->
☆☆<br>CIN & LLPIN Checker<br>Validation results<br>1973PLC019786<br>AAA-1234<br>Ready to check<br><!-- End of picture text -->

Your FileSure page is running successfully! The layout looks clean and professional, and the two-panel interface is working as intended. 

Now let's test the functionality before adding more features. 

## **1. Test the checker** 

Click **Try sample data** , then click **Check identifiers** . 

You should see the results panel populate with: 

- Total identifiers 

- Valid and invalid format counts 

- CIN company details 

- LLP classification 

- Specific validation errors 

## **2. Check these things** 

- Does the sample data produce 4 results? 

- Does `AAA-1234` show as LLP? 

- Does the invalid entry show a precise error? 

- Does CSV export download a file? 

- Does Clear All reset the input and results? 

**Next, click Try sample data → Check identifiers and send me a screenshot of the results.** We'll catch validation bugs before deploying. 



<!-- Start of picture text -->
① loclhest5173/% Q☆☆…<br>CIN & LLPIN Checker<br>L17110MH1573PLC019786<br>AAA 1234<br>3 CIN Tonmnat. MCA record not ventied<br>Try sample data<br>AAA-1234 ©vald format<br>Check identifiers → ULP<br>Valid LLPIN format, MCA record not verified.<br>This tool checles i<br>listing stahus. INVALID123 © Invalld<br>stain 3 letters followed by 4 digits (A-1234)<br>Export results to CSV<br><!-- End of picture text -->

Your checker is running and the results panel is displaying decoded CIN details correctly. The UI looks clean and professional. 

However, **I spotted an important validation bug in your screenshot that we should fix before deployment.** 

## **1. The LLPIN validation bug** 

Your sample includes `AAA-1234` , which is displayed as valid in the input screenshot but the second results screenshot shows `INVALID123` as an LLP entry with an LLPIN-specific error. 

The current validation is not properly classifying malformed identifiers as unknown or invalid. We should make sure the checker distinguishes: 

- Correctly formatted CIN 

- Correctly formatted LLPIN 

- Invalid CIN or LLPIN 

- Unknown identifier format 

## **2. Fix the classification logic** 

Open `src/validator.ts` . 

The checker should classify input before validating it: 

```
const cinPattern = /^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/;
```

```
const llpinPattern = /^[A-Z]{3}-?\d{4}$/;
```

```
if (cinPattern.test(value)) {
```

- `// Validate and decode CIN` 

- `} else if (llpinPattern.test(value)) {` 

- `// Validate LLPIN` 

- `} else {` 

- `// Unknown or invalid identifier` 

```
}
```

This prevents an arbitrary invalid string from being automatically labeled an LLP. 

**Send me your current** `src/validator.ts` **code.** I'll correct the validation rules, including exact error messages and edge cases, without breaking your existing UI. 

export type CheckResult = { 

input: string; normalized: string; valid: boolean; 

entityType: "Company" | "LLP" | "Unknown"; listingStatus: string; state: string; year: string; companyType: string; industryCode: string; registrationNumber: string; errors: string[]; message: string; }; const states: Record<string, string> = { AN: "Andaman and Nicobar Islands", AP: "Andhra Pradesh", AR: "Arunachal Pradesh", AS: "Assam", BR: "Bihar", CH: "Chandigarh", CG: "Chhattisgarh", DD: "Dadra and Nagar Haveli and Daman and Diu", DL: "Delhi", GA: "Goa", GJ: "Gujarat", HP: "Himachal Pradesh", HR: "Haryana", JH: "Jharkhand", JK: "Jammu and Kashmir", KA: "Karnataka", KL: "Kerala", LA: "Ladakh", LD: "Lakshadweep", 

MH: "Maharashtra", ML: "Meghalaya", MN: "Manipur", MP: "Madhya Pradesh", MZ: "Mizoram", NL: "Nagaland", OD: "Odisha", PB: "Punjab", PY: "Puducherry", RJ: "Rajasthan", SK: "Sikkim", TN: "Tamil Nadu", TS: "Telangana", TR: "Tripura", UP: "Uttar Pradesh", UK: "Uttarakhand", WB: "West Bengal", }; const companyTypes: Record<string, string> = { PLC: "Public Limited Company", PTC: "Private Limited Company", OPC: "One Person Company", GOI: "Union Government Company", SGC: "State Government Company", FLC: "Foreign Public Company", FTC: "Foreign Private Company", NPL: "Section 8 / Non-profit Company", ULL: "Unlimited Liability Public Company", ULT: "Unlimited Liability Private Company", GAP: "Guarantee and Association Public Company", 

GAT: "Guarantee and Association Private Company", }; function createResult( input: string, normalized: string, errors: string[], entityType: CheckResult["entityType"] = "Unknown", ): CheckResult { return { input, normalized, valid: errors.length === 0, entityType, listingStatus: "—", state: "—", year: "—", companyType: "—", industryCode: "—", registrationNumber: "—", errors, message: errors.length ? "Invalid identifier format" : "Valid identifier format. MCA record not verified.", }; } export function validateIdentifier(input: string): CheckResult { const normalized = input.trim().toUpperCase(); 

if (!normalized) { 

return createResult(input, normalized, ["Input is empty."]); } // LLPIN: three letters followed by four digits. const llp = normalized.replace("-", ""); if (/^[A-Z]{3}\d{4}$/.test(llp)) { return { ...createResult(input, `${llp.slice(0, 3)}-${llp.slice(3)}`, [], "LLP"), message: "Valid LLPIN format. MCA record not verified.", }; } if (/^[A-Z]{3}/.test(normalized)) { return createResult(input, normalized, [ "LLPIN must contain 3 letters followed by 4 digits (AAA-1234).", ], "LLP"); } 

const errors: string[] = []; 

if (normalized.length !== 21) { errors.push( `CIN must contain exactly 21 characters. Found ${normalized.length}.`, ); } 

if (!/^[LU]/.test(normalized)) { 

errors.push("First character must be L (listed) or U (unlisted)."); } 

const industry = normalized.slice(1, 6); if (!/^\d{5}$/.test(industry)) { errors.push("Characters 2–6 must be a five-digit industry code."); } const stateCode = normalized.slice(6, 8); if (!states[stateCode]) { errors.push(`Unknown state code '${stateCode}'.`); } 

const yearText = normalized.slice(8, 12); const currentYear = new Date().getFullYear(); 

if (!/^\d{4}$/.test(yearText)) { errors.push("Characters 9–12 must be a four-digit incorporation year."); } else if (Number(yearText) < 1850 || Number(yearText) > currentYear) { errors.push(`Incorporation year must be between 1850 and ${currentYear}.`); } 

const typeCode = normalized.slice(12, 15); if (!companyTypes[typeCode]) { errors.push(`Unrecognized company type code '${typeCode}'.`); } 

const registration = normalized.slice(15, 21); if (!/^\d{6}$/.test(registration)) { 

errors.push("Characters 16–21 must be a six-digit registration number."); } 

const result = createResult(input, normalized, errors, "Company"); 

result.listingStatus = normalized[0] === "L" ? "Listed" : "Unlisted"; result.state = states[stateCode] ?? "Unknown"; result.year = yearText || "—"; result.companyType = companyTypes[typeCode] ?? "Unknown"; result.industryCode = industry || "—"; result.registrationNumber = registration || "—"; 

if (!errors.length) { result.message = "Valid CIN format. MCA record not verified."; } 

return result; } Your `validator.ts` is mostly well structured, but there's a real classification issue: `if (/^[A-Z]{3}/.test(normalized))` 

This treats **any input starting with three letters as an LLP** , even if it's an invalid identifier. For example, `INVALID123` gets incorrectly classified as an LLP. 

We'll fix that and improve a few validation details while preserving your existing UI and `CheckResult` interface. 

## **Replace your entire** **`src/validator.ts`** 

```
export type CheckResult = {
  input: string;
  normalized: string;
  valid: boolean;
  entityType: "Company" | "LLP" | "Unknown";
  listingStatus: string;
  state: string;
  year: string;
  companyType: string;
  industryCode: string;
  registrationNumber: string;
```

```
  errors: string[];
  message: string;
};
```

```
const states: Record<string, string> = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Dadra and Nagar Haveli and Daman and Diu",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
```

```
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UK: "Uttarakhand",
  WB: "West Bengal",
};
const companyTypes: Record<string, string> = {
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
  OPC: "One Person Company",
  GOI: "Union Government Company",
  SGC: "State Government Company",
  FLC: "Foreign Public Company",
  FTC: "Foreign Private Company",
  NPL: "Section 8 / Non-profit Company",
  ULL: "Unlimited Liability Public Company",
  ULT: "Unlimited Liability Private Company",
  GAP: "Guarantee and Association Public Company",
  GAT: "Guarantee and Association Private Company",
};
function createResult(
  input: string,
  normalized: string,
  errors: string[],
  entityType: CheckResult["entityType"] = "Unknown",
): CheckResult {
  return {
    input,
    normalized,
    valid: errors.length === 0,
```

```
    entityType,
    listingStatus: "—",
    state: "—",
    year: "—",
    companyType: "—",
    industryCode: "—",
    registrationNumber: "—",
    errors,
    message: errors.length
```

- `? "Invalid identifier. Please check the errors below."` 

```
      : "Valid identifier format. MCA record not verified.",
  };
}
export function validateIdentifier(input: string): CheckResult {
  const normalized = input.trim().toUpperCase();
```

```
  if (!normalized) {
```

```
    return createResult(input, normalized, ["Input is empty."]);
  }
```

```
  // LLPIN: exactly 3 letters and 4 digits.
  // A single optional hyphen is accepted.
  const llpinPattern = /^[A-Z]{3}-?\d{4}$/;
```

```
  if (llpinPattern.test(normalized)) {
    const cleanLLPIN = normalized.replace("-", "");
```

```
    return {
```

```
      ...createResult(
```

```
        input,
        `${cleanLLPIN.slice(0, 3)}-${cleanLLPIN.slice(3)}`,
        [],
        "LLP",
```

```
      ),
```

```
      message: "Valid LLPIN format. MCA record not verified.",
    };
  }
```

```
  // Identify malformed LLPIN candidates without classifying
```

```
  // arbitrary alphabetic strings as LLPs.
```

```
  const looksLikeLLPIN =
```

```
    /^[A-Z]{3}[-]?\d{0,4}$/.test(normalized) ||
```

```
    /^[A-Z]{3}-\d+$/.test(normalized);
```

```
  if (looksLikeLLPIN) {
```

```
    return createResult(
      input,
      normalized,
      ["LLPIN must contain exactly 3 letters followed by 4 digits
(AAA-1234)."],
      "LLP",
    );
  }
```

```
  // If it doesn't resemble a CIN, report an unknown identifier
```

```
  // instead of incorrectly labeling it a Company.
  if (!/^[LU]/.test(normalized)) {
```

```
    return createResult(input, normalized, [
```

```
      "Unknown identifier format. CIN must start with L or U, and LLPIN
must contain 3 letters followed by 4 digits.",
    ]);
  }
```

```
  const errors: string[] = [];
```

```
  if (normalized.length !== 21) {
```

```
    errors.push(
```

```
      `CIN must contain exactly 21 characters. Found $
{normalized.length}.`,
```

```
    );
```

```
  }
```

```
  if (!/^[LU]/.test(normalized)) {
```

```
    errors.push("First character must be L (listed) or U (unlisted).");
  }
```

```
  const industry = normalized.slice(1, 6);
```

```
  if (!/^\d{5}$/.test(industry)) {
```

```
    errors.push("Characters 2–6 must be a five-digit industry code.");
  }
```

```
  const stateCode = normalized.slice(6, 8);
```

```
  if (!states[stateCode]) {
```

```
    errors.push(`Unknown state code '${stateCode}'.`);
  }
```

```
  const yearText = normalized.slice(8, 12);
```

```
  const currentYear = new Date().getFullYear();
```

```
  if (!/^\d{4}$/.test(yearText)) {
```

```
    errors.push(
```

```
      "Characters 9–12 must be a four-digit incorporation year.",
```

```
    );
```

```
  } else if (
```

```
    Number(yearText) < 1850 ||
```

```
    Number(yearText) > currentYear
```

```
  ) {
```

```
    errors.push(
```

```
      `Incorporation year must be between 1850 and ${currentYear}.`,
```

```
    );
  }
  const typeCode = normalized.slice(12, 15);
  if (!companyTypes[typeCode]) {
    errors.push(`Unrecognized company type code '${typeCode}'.`);
  }
```

```
  const registration = normalized.slice(15, 21);
```

```
  if (!/^\d{6}$/.test(registration)) {
    errors.push(
      "Characters 16–21 must be a six-digit registration number.",
    );
  }
```

```
  const result = createResult(
    input,
    normalized,
    errors,
    "Company",
  );
```

```
  result.listingStatus =
    normalized[0] === "L" ? "Listed" : "Unlisted";
```

```
  result.state = states[stateCode] ?? "Unknown";
  result.year = /^\d{4}$/.test(yearText) ? yearText : "—";
  result.companyType = companyTypes[typeCode] ?? "Unknown";
  result.industryCode = industry || "—";
  result.registrationNumber = registration || "—";
```

```
  if (!errors.length) {
```

```
    result.message = "Valid CIN format. MCA record not verified.";
```

```
  }
```

```
  return result;
```

```
}
```

## **Test these cases** 

**Input Expected** `L17110MH1973PLC019 786` Valid Company `U74999MH2015PTC123 456` Valid Company format `AAA-1234` Valid LLP `AAA1234` Valid LLP `AAA-123` Invalid LLP `INVALID123` Unknown, not LLP `X17110MH1973PLC019` Unknown identifier `786 L17110ZZ1973PLC019` Invalid CIN, unknown `786` state Empty string Input is empty 

**Important:** This is still structural validation, not a check against the live Ministry of Corporate Affairs database. Also, the company type mapping should be verified against official CIN guidance before presenting it as exhaustive. 

After saving, Vite should hot-reload automatically. 

Next, we should add automated test cases for the validator so you can demonstrate to FileSure that you used AI but independently verified its output. 



<!-- Start of picture text -->
① localhost5173/?utm_source=chatgpt.com Q☆Chat<br>FileSureCOMPANY INTELLIGENCE uoprs jrwoy rxo] ②<br>d tree veificatio utiity<br>CIN & LLPIN Checker<br>Validate Indlian company Identifiers in bulk. Understand the structure, decode key details and<br>spot formatting errors in seconds. Companies & LLPs<br>国 Enter identifiers One OIN or UPIN per line Validation results  Copy<br>Identifier list Valid format<br>L17110MH1973PLC019786<br>U74999MH2015PTC123456<br>AAA-1234<br>AAA1234AAA-123 L1711091973PLC019786 U7499992015PTC123456 AAA-1234 AAA1234AAA-123 INVALID123 X17110MN1973PLC019786 L17110ZZ1973PLC0197 ⑥irvalild<br>INVALID123<br>X17110MH1973PLC019786<br>L17110ZZ1973PLC019786<br>Try sample data 0 Clear all<br>Check identifiers →  Export results to CSV<br><!-- End of picture text -->

I spotted a new issue in your screenshot. **Your validator is working, but your input handling is broken.** 

#### **What went wrong** 

You pasted 9 identifiers, but the results show: 

- Total: 1 

- Invalid: 1 

- CIN length: 512 characters 

This means your checker is treating the entire textarea as a single identifier instead of splitting it into separate lines. 

**Fix in** **`src/App.tsx`** 

Find this code: 

```
const lines = useMemo(
  () => input.split(/\r?\n/).map((line) => line.trim()).filter(Boolean),
  [input],
);
```

Replace it with: 

`const lines = useMemo( () => input .split(/\r?\n/) .map((line) => line.trim()) .filter((line) => line.length > 0), [input], );` Then find: `function checkIdentifiers() { const unique = [...new Set(lines)]; setResults(unique.map(validateIdentifier)); }` Replace with: `function checkIdentifiers() { const unique = [...new Set(lines)]; const checked = unique.map((line) => validateIdentifier(line));` 

```
  setResults(checked);
```

```
}
```

Save with `Ctrl + S` . 

#### **Expected result** 

**Input Expected** Valid CIN Valid Company Valid LLPIN Valid LLP Invalid LLPIN<sup>Specific LLPIN</sup> error Invalid CIN Specific CIN error Unknown Unknown identifier format 

**One important correction:** The original `lines` logic you shared was already correct. So if this exact code is still present, don't change it blindly. Check whether you accidentally pasted all sample values into one line or modified the input handling. 

Send another screenshot after testing. 



<!-- Start of picture text -->
localhost:5173/7utm_source=chatgpt.com Q☆☆ Chat<br>FileSure  tocal format validation<br>COMPANY INTELLIGINCE<br>Free verification utility<br>CIN & LLPIN Checker<br>Validate Indian company identifiers in bulk, Understand the structure, decode key details and<br>spot formatting errors in seconds. Companios &: LLPs<br>Enter identifiersOne CIN or LLPIN per line Validation resultsDetailed format analysis  Copy<br>Identifier list Total Valid format Invalid<br>L17110MH1973PLC019786<br>U74999MH2015PTC123456<br>AAA-1234<br>AAA1234AAA-123 L17110MH1973PLC019786 U74999MH2015PTC123456 AAA-1234 AAA1234AAA-123 INVALID123 X17110PH1973PLC019786 L17110ZZ1973PLC0197<br>X17110MH1973PLC019786INVALID123 Company<br>L17110ZZ1973PLC019786 Issues found<br>• CIN moust contain ecactly 21 characters. Found 512.<br>Invalid identifier. Please check the errors below.<br>Try sample data<br>Check identifiers → Export results to CSV<br>listing status.<br> Your input stays in your browser<br><!-- End of picture text -->

Your CIN checker is working, and the UI looks clean and professional. But **there is one critical bug you need to fix before submitting.** 

#### **Critical issue in your latest screenshot** 

- Input contains 9 identifiers. 

- Results show only 1 entry. 

- The entire input list is being treated as a single identifier. 

This means your bulk validation is broken. 

#### **Fix this first** 

Open `src/App.tsx` in VS Code and check the function that processes the textarea input. It should split the input into separate lines, trim whitespace, and validate each identifier independently. 

```
const results = input
```

```
  .split(/\r?\n/)
```

```
  .map((line) => line.trim())
```

```
  .filter(Boolean)
```

```
  .map(validateIdentifier);
```

Make sure: 

- `input` is the textarea value. 

- `validateIdentifier` is your existing validation function. 

- The results UI renders every item in `results` . 

#### **Then test these 9 inputs** 

```
L17110MH1973PLC019786
```

```
U74999MH2015PTC123456
```

```
AAA-1234
AAA1234
AAA-123
```

```
INVALID123
```

```
X17110MH1973PLC019786
```

```
L17110ZZ1973PLC019786
```

Expected: 

- 2 valid-format CINs 

- 1 valid-format LLPIN 

- 5 invalid identifiers 

**Important:** Your current code validates the identifier's structure, not its actual MCA registration. Keep that disclaimer visible. 

Next, we should fix the bulk results and then prepare your GitHub repository, free deployment, AI chat exports, and 5-minute demo before the deadline. 

import { useMemo, useState } from "react"; import { ArrowRight, Building2, CheckCircle2, CircleHelp, Clipboard, Download, FileCheck2, FileSpreadsheet, Landmark, RotateCcw, ShieldCheck, Sparkles, XCircle, } from "lucide-react"; 

import { validateIdentifier, type CheckResult } from "./validator"; 

const example = [ "L17110MH1973PLC019786", "U74999MH2015PTC123456", "AAA-1234", "INVALID123", ].join("\n"); 

function downloadCSV(results: CheckResult[]) { const headers = [ "Input", "Normalized", "Status", 

"Entity", "Listing", "State", "Year", "Company Type", "Industry Code", "Registration Number", "Errors", ]; const rows = results.map((r) => [ r.input, r.normalized, r.valid ? "Valid format" : "Invalid", r.entityType, r.listingStatus, r.state, r.year, r.companyType, r.industryCode, r.registrationNumber, r.errors.join("; "), ]); const csv = [headers, ...rows] .map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(","), ) .join("\r\n"); const blob = new Blob(["\uFEFF" + csv], { 

type: "text/csv;charset=utf-8;", }); const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = "filesure-cin-results.csv"; link.click(); URL.revokeObjectURL(url); } function App() { const [input, setInput] = useState(""); const [results, setResults] = useState<CheckResult[]>([]); const [copied, setCopied] = useState(false); const total = results.length; const validCount = results.filter((r) => r.valid).length; const invalidCount = total - validCount; 

const lines = useMemo( () => input .split(/\r?\n/) .map((line) => line.trim()) .filter((line) => line.length > 0), [input], ); function checkIdentifiers() { const unique = [...new Set(lines)]; 

const checked = unique.map((line) => validateIdentifier(line)); setResults(checked); } 

function copyResults() { const text = results .map( (r) => `${r.normalized}: ${r.valid ? "Valid format" : "Invalid"}\n${r.errors.join("\n")}`, ) .join("\n\n"); 

navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 1800); } 

return ( 

<div className="min-h-screen bg-[#f6f8fb] text-slate-800"> <header className="border-b border-slate-200 bg-white"> <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8"> <a href="#" className="flex items-center gap-3"> <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 textwhite"> <Landmark size={22} /> </div> <div> <div className="text-lg font-bold tracking-tight text-slate-900"> File<span className="text-blue-700">Sure</span> </div> <div className="text-[11px] font-medium tracking-wider text-slate-500"> 

COMPANY INTELLIGENCE 

</div> 

</div> </a> 

<div className="hidden items-center gap-2 rounded-full border border-slate-200 px-3 py-1.5 text-xs text-slate-600 sm:flex"> 

<ShieldCheck size={15} className="text-emerald-600" /> 

Local format validation </div> </div> </header> 

<main className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-12"> 

<div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end"> 

<div> 

<div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1.5 textxs font-semibold text-blue-700"> 

<Sparkles size={14} /> 

Free verification utility </div> 

<h1 className="text-3xl font-bold tracking-tight text-slate-950 md:text-4xl"> 

CIN & LLPIN Checker 

</h1> 

<p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500 md:text-base"> Validate Indian company identifiers in bulk. Understand the structure, decode key details and spot formatting errors in seconds. </p> </div> 

<div className="flex items-center gap-2 text-sm text-slate-500"> 

<Building2 size={17} /> 

Companies & LLPs </div> </div> 

<div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]"> <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadowsm"> 

<div className="border-b border-slate-100 px-6 py-5"> <div className="flex items-center gap-3"> <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 textblue-700"> <FileSpreadsheet size={19} /> </div> <div> <h2 className="font-semibold text-slate-900">Enter identifiers</h2> <p className="mt-0.5 text-xs text-slate-500"> One CIN or LLPIN per line </p> </div> </div> </div> 

<div className="p-6"> <div className="mb-2 flex items-center justify-between"> <label htmlFor="identifierInput" className="text-sm font-medium"> Identifier list </label> <span className="text-xs text-slate-400">{lines.length} entries</span> </div> 

<textarea id="identifierInput" 

value={input} 

onChange={(e) => setInput(e.target.value)} placeholder={"L17110MH1973PLC019786\nAAA-1234"} 

className="h-64 w-full resize-y rounded-xl border border-slate-200 bg-slate-50 p-4 fontmono text-sm leading-7 text-slate-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-50" /> 

<div className="mt-3 flex flex-wrap items-center justify-between gap-3"> <button onClick={() => setInput(example)} className="text-sm font-medium text-blue-700 hover:text-blue-900" > Try sample data </button> <button onClick={() => { setInput(""); setResults([]); }} className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800" > <RotateCcw size={14} /> Clear all </button> </div> <button onClick={checkIdentifiers} disabled={!lines.length} 

className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 disabled:cursornot-allowed disabled:bg-slate-300" 

> Check identifiers <ArrowRight size={17} /> </button> 

<div className="mt-4 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800"> 

<CircleHelp size={15} className="mt-0.5 shrink-0" /> 

This tool checks identifier format. It does not confirm live MCA registration or current listing status. </div> </div> </section> 

<section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadowsm"> <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5"> <div className="flex items-center gap-3"> 

<div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 textemerald-700"> 

<FileCheck2 size={19} /> </div> <div> <h2 className="font-semibold text-slate-900">Validation results</h2> 

<p className="mt-0.5 text-xs text-slate-500"> 

Detailed format analysis </p> </div> </div> 

{total > 0 && ( <button onClick={copyResults} className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 textxs font-medium hover:bg-slate-50" > <Clipboard size={14} /> {copied ? "Copied!" : "Copy"} </button> )} </div> 

{total === 0 ? ( <div className="flex min-h-[400px] flex-col items-center justify-center px-6 text-center"> <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400"> <FileCheck2 size={28} /> </div> <h3 className="font-semibold text-slate-800">Ready to check</h3> <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500"> Paste your CINs and LLPINs on the left and click Check identifiers to see the results here. </p> </div> ) : ( <div className="p-6"> <div className="mb-5 grid grid-cols-3 gap-3"> <div className="rounded-xl bg-slate-50 p-3"> <p className="text-xs text-slate-500">Total</p> <p className="mt-1 text-2xl font-bold">{total}</p> </div> <div className="rounded-xl bg-emerald-50 p-3"> 

<p className="text-xs text-emerald-700">Valid format</p> <p className="mt-1 text-2xl font-bold text-emerald-800"> {validCount} </p> </div> <div className="rounded-xl bg-red-50 p-3"> <p className="text-xs text-red-700">Invalid</p> <p className="mt-1 text-2xl font-bold text-red-800"> {invalidCount} </p> </div> </div> <div className="max-h-[520px] space-y-3 overflow-y-auto pr-1"> {results.map((result, index) => ( <article key={`${result.normalized}-${index}`} className="rounded-xl border border-slate-200 p-4" > <div className="flex items-start justify-between gap-3"> <div className="min-w-0"> <p className="break-all font-mono text-sm font-semibold text-slate-900"> {result.normalized || "(empty)"} </p> <p className="mt-1 text-xs text-slate-500"> {result.entityType} </p> </div> 

<span 

className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs fontsemibold ${ 

result.valid ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-700" }`} > {result.valid ? ( <CheckCircle2 size={13} /> ) : ( <XCircle size={13} /> )} {result.valid ? "Valid format" : "Invalid"} </span> </div> {result.valid && result.entityType === "Company" && ( <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-3 text-xs"> <div> <p className="text-slate-400">Listing</p> <p className="mt-1 font-medium">{result.listingStatus}</p> </div> <div> <p className="text-slate-400">State</p> <p className="mt-1 font-medium">{result.state}</p> </div> <div> <p className="text-slate-400">Year</p> <p className="mt-1 font-medium">{result.year}</p> </div> <div> 

<p className="text-slate-400">Company type</p> <p className="mt-1 font-medium">{result.companyType}</p> </div> <div> <p className="text-slate-400">Industry code</p> <p className="mt-1 font-medium">{result.industryCode}</p> </div> <div> <p className="text-slate-400">Registration no.</p> <p className="mt-1 font-medium">{result.registrationNumber}</p> </div> </div> )} {result.errors.length > 0 && ( <div className="mt-3 rounded-lg bg-red-50 p-3"> <p className="mb-1.5 text-xs font-semibold text-red-800"> Issues found </p> <ul className="space-y-1"> {result.errors.map((error, i) => ( <li key={i} className="text-xs leading-5 text-red-700" > • {error} </li> ))} </ul> </div> )} 

<p className="mt-3 text-xs leading-5 text-slate-500"> {result.message} </p> </article> ))} </div> <button 

onClick={() => downloadCSV(results)} 

className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border borderslate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50" 

> <Download size={16} /> Export results to CSV </button> </div> )} </section> </div> 

<footer className="mt-8 flex flex-col justify-between gap-3 border-t border-slate-200 pt-5 textxs text-slate-500 sm:flex-row"> 

<p>© 2026 FileSure CIN Checker · Independent format validation utility</p> 

<p className="flex items-center gap-1.5"> 

<ShieldCheck size={14} className="text-emerald-600" /> 

Your input stays in your browser 

</p> </footer> </main> </div> ); 

} 

###### export default App; 

###### this is the whole code 

Your CIN checker is now built with **React + TypeScript + Vite + Tailwind CSS** . The UI looks professional, and you've implemented bulk validation, detailed errors, decoded CIN fields, copy results, and CSV export. 

But before submitting to FileSure, there are some important things to fix. 

## **1. Current status** 

|**Requirement**|**Status**|
|---|---|
|Professional UI|Done|
|CIN format validation|Implemented|
|LLPIN validation|Implemented|
|Listed / unlisted<br>decoding|Implemented|
|State and year decoding|Implemented|
|Company type decoding|Implemented|
|Multiple identifiers|Implemented|
|CSV export|Implemented|
|Live MCA verification|Not<br>implemented|
|Public deployment|Pending|
|GitHub repository|Pending|
|AI chat exports|Pending|
|5-minute demo video|Pending|



## **2. Important issues to fix** 

##### **A. Duplicate identifiers are silently removed** 

In `App.tsx` : 

```
const unique = [...new Set(lines)];
```

```
const checked = unique.map((line) => validateIdentifier(line));
```

##### Replace with: 

```
const checked = lines.map((line) => validateIdentifier(line));
```

This preserves every input line and its corresponding result. 

##### **B. The app validates format, not actual registration** 

Your disclaimer is correct. Don't claim that a CIN exists in MCA records just because its structure is valid. 

##### **C. LLP results need a clearer display** 

Currently, LLP results only show valid format and a message. Consider displaying: 

- Entity type: LLP 

- LLPIN format: Valid 

- MCA registration: Not verified 

##### **D. Test large inputs** 

Try 100, 500, and 1,000 identifiers. Ensure the page remains usable and results don't overflow or become unreadable. 

## **3. What you should do next** 

Since your project is already running in VS Code, I recommend this order: 

1. Fix validation logic and edge cases. 

2. Test invalid and valid CINs and LLPINs. 

3. Check the mobile layout. 

4. Deploy to Vercel. 

5. Push all source code to GitHub. 

6. Export your actual AI conversations into `ai-chats/` . 

7. Record your 5-minute demo. 

**One important thing:** Your deadline is January 1, 2027, at 11:59 PM IST. 

I can help you review and improve the actual `validator.ts` next, especially its CIN decoding and error handling, without rebuilding your existing UI. 

you only give me whole corrected code 

Below is the complete corrected code for both files. Keep your existing design and replace the contents of `src/App.tsx` and `src/validator.ts` . 

## **1.** **`src/validator.ts`** 

```
export type CheckResult = {
  input: string;
  normalized: string;
  valid: boolean;
  entityType: "Company" | "LLP" | "Unknown";
  listingStatus: string;
  state: string;
  year: string;
  companyType: string;
```

```
  industryCode: string;
  registrationNumber: string;
  errors: string[];
  message: string;
};
const states: Record<string, string> = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CH: "Chandigarh",
  CG: "Chhattisgarh",
  DD: "Dadra and Nagar Haveli and Daman and Diu",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HP: "Himachal Pradesh",
  HR: "Haryana",
  JH: "Jharkhand",
  JK: "Jammu and Kashmir",
  KA: "Karnataka",
  KL: "Kerala",
  LA: "Ladakh",
  LD: "Lakshadweep",
  MH: "Maharashtra",
  ML: "Meghalaya",
  MN: "Manipur",
  MP: "Madhya Pradesh",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  PB: "Punjab",
```

```
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TS: "Telangana",
  TR: "Tripura",
  UP: "Uttar Pradesh",
  UK: "Uttarakhand",
  WB: "West Bengal",
};
```

```
const companyTypes: Record<string, string> = {
  PLC: "Public Limited Company",
  PTC: "Private Limited Company",
  OPC: "One Person Company",
  GOI: "Union Government Company",
  SGC: "State Government Company",
  FLC: "Foreign Public Company",
  FTC: "Foreign Private Company",
  NPL: "Section 8 / Non-profit Company",
  ULL: "Unlimited Liability Public Company",
  ULT: "Unlimited Liability Private Company",
  GAP: "Guarantee and Association Public Company",
  GAT: "Guarantee and Association Private Company",
};
```

```
function createResult(
  input: string,
  normalized: string,
  errors: string[],
  entityType: CheckResult["entityType"] = "Unknown",
): CheckResult {
  return {
    input,
```

```
    normalized,
    valid: errors.length === 0,
    entityType,
    listingStatus: "—",
    state: "—",
    year: "—",
    companyType: "—",
    industryCode: "—",
    registrationNumber: "—",
    errors,
    message: errors.length
```

- `? "Invalid identifier format. Please check the errors below."` 

```
      : "Valid identifier format. MCA record not verified.",
  };
}
```

```
export function validateIdentifier(input: string): CheckResult {
  const normalized = input.trim().toUpperCase();
```

```
  if (!normalized) {
    return createResult(input, normalized, ["Input is empty."]);
  }
  // LLPIN: three letters followed by four digits.
  // Accepts AAA1234 and AAA-1234.
  const llpinMatch = normalized.match(/^([A-Z]{3})-?(\d{4})$/);
```

```
  if (llpinMatch) {
    const formattedLLPIN = `${llpinMatch[1]}-${llpinMatch[2]}`;
```

```
    return {
```

```
      ...createResult(input, formattedLLPIN, [], "LLP"),
```

```
      message: "Valid LLPIN format. MCA record not verified.",
    };
```

```
  }
```

```
  // Inputs beginning with three letters are checked as LLPINs.
  if (/^[A-Z]{3}/.test(normalized)) {
    const errors: string[] = [];
```

```
    if (normalized.length !== 7 && normalized.length !== 8) {
```

```
      errors.push(
```

```
        `LLPIN must contain 7 characters, or 8 including the hyphen. Found
${normalized.length}.`,
```

```
      );
```

```
    } else if (!/^[A-Z]{3}-?\d{4}$/.test(normalized)) {
```

```
      errors.push(
```

```
        "LLPIN must contain 3 letters followed by 4 digits (AAA-1234).",
      );
    }
```

```
    if (!errors.length) {
```

```
      errors.push("Invalid LLPIN format.");
    }
```

```
    return createResult(input, normalized, errors, "LLP");
  }
```

```
  const errors: string[] = [];
```

```
  // CIN must contain exactly 21 characters.
```

```
  if (normalized.length !== 21) {
```

```
    errors.push(
```

```
      `CIN must contain exactly 21 characters. Found $
{normalized.length}.`,
```

```
    );
```

```
  }
```

```
  // First character: L = listed, U = unlisted.
  if (!/^[LU]/.test(normalized)) {
    errors.push(
      "First character must be L (listed) or U (unlisted).",
    );
  }
  // Characters 2–6: industry code.
  const industryCode = normalized.slice(1, 6);
```

```
  if (!/^\d{5}$/.test(industryCode)) {
```

```
    errors.push(
      "Characters 2–6 must be a five-digit industry code.",
    );
  }
```

```
  // Characters 7–8: state code.
  const stateCode = normalized.slice(6, 8);
```

```
  if (!states[stateCode]) {
    errors.push(`Unknown state code '${stateCode}'.`);
  }
```

```
  // Characters 9–12: incorporation year.
  const yearText = normalized.slice(8, 12);
  const currentYear = new Date().getFullYear();
```

```
  if (!/^\d{4}$/.test(yearText)) {
    errors.push(
      "Characters 9–12 must be a four-digit incorporation year.",
    );
  } else if (
    Number(yearText) < 1850 ||
    Number(yearText) > currentYear
```

```
  ) {
    errors.push(
      `Incorporation year must be between 1850 and ${currentYear}.`,
    );
  }
  // Characters 13–15: company type code.
  const typeCode = normalized.slice(12, 15);
```

```
  if (!companyTypes[typeCode]) {
    errors.push(
      `Unrecognized company type code '${typeCode}'.`,
    );
  }
  // Characters 16–21: registration number.
  const registrationNumber = normalized.slice(15, 21);
```

```
  if (!/^\d{6}$/.test(registrationNumber)) {
    errors.push(
      "Characters 16–21 must be a six-digit registration number.",
    );
  }
```

```
  const result = createResult(
    input,
    normalized,
    errors,
    "Company",
  );
```

```
  result.listingStatus =
    normalized[0] === "L" ? "Listed" : "Unlisted";
```

```
  result.state = states[stateCode] ?? "Unknown";
  result.year = /^\d{4}$/.test(yearText) ? yearText : "—";
  result.companyType = companyTypes[typeCode] ?? "Unknown";
  result.industryCode = industryCode || "—";
  result.registrationNumber = registrationNumber || "—";
  if (!errors.length) {
    result.message =
      "Valid CIN format. MCA record not verified.";
  }
```

`return result; }` **2.** **`src/App.tsx`** 

```
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  CircleHelp,
  Clipboard,
  Download,
  FileCheck2,
  FileSpreadsheet,
  Landmark,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  XCircle,
} from "lucide-react";
```

```
import {
  validateIdentifier,
```

```
  type CheckResult,
} from "./validator";
```

```
const MAX_ENTRIES = 1000;
```

```
const example = [
  "L17110MH1973PLC019786",
  "U74999MH2015PTC123456",
  "AAA-1234",
  "INVALID123",
].join("\n");
```

```
function downloadCSV(results: CheckResult[]) {
```

```
  const headers = [
    "Input",
    "Normalized",
    "Status",
    "Entity",
    "Listing",
    "State",
    "Year",
    "Company Type",
    "Industry Code",
    "Registration Number",
    "Errors",
  ];
  const rows = results.map((r) => [
    r.input,
    r.normalized,
    r.valid ? "Valid format" : "Invalid",
    r.entityType,
    r.listingStatus,
    r.state,
```

```
    r.year,
    r.companyType,
    r.industryCode,
    r.registrationNumber,
    r.errors.join("; "),
  ]);
  const csv = [headers, ...rows]
    .map((row) =>
      row
        .map(
          (value) =>
            `"${String(value).replace(/"/g, '""')}"`,
        )
        .join(","),
    )
    .join("\r\n");
  const blob = new Blob(["\uFEFF" + csv], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "filesure-cin-results.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
```

```
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
```

```
function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<CheckResult[]>([]);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
```

```
  const lines = useMemo(
    () =>
      input
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter((line) => line.length > 0),
    [input],
  );
```

```
  const total = results.length;
  const validCount = results.filter((r) => r.valid).length;
  const invalidCount = total - validCount;
```

```
  function checkIdentifiers() {
    if (!lines.length) {
      setError("Please enter at least one CIN or LLPIN.");
      setResults([]);
      return;
    }
    if (lines.length > MAX_ENTRIES) {
      setError(
        `You can check up to ${MAX_ENTRIES} identifiers at a time. You
entered ${lines.length}.`,
      );
      setResults([]);
      return;
    }
```

```
    setError("");
```

```
    // Preserve duplicates so each input line gets its own result.
    const checked = lines.map((line) =>
      validateIdentifier(line),
    );
    setResults(checked);
  }
```

```
  async function copyResults() {
    const text = results
      .map(
        (r) =>
          `${r.normalized}: ${r.valid ? "Valid format" : "Invalid"}\n` +
          `Entity: ${r.entityType}\n` +
          `Listing: ${r.listingStatus}\n` +
          `State: ${r.state}\n` +
          `Year: ${r.year}\n` +
          `Company Type: ${r.companyType}\n` +
          `Errors: ${r.errors.join("; ")}`,
      )
      .join("\n\n");
```

```
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setError(
        "Unable to copy results. Please check your browser permissions.",
      );
    }
```

```
  }
```

```
  function clearAll() {
    setInput("");
    setResults([]);
    setError("");
    setCopied(false);
  }
```

```
  return (
```

```
    <div className="min-h-screen bg-[#f6f8fb] text-slate-800">
```

```
      <header className="border-b border-slate-200 bg-white">
```

```
        <div className="mx-auto flex max-w-7xl items-center justify-between
px-5 py-4 lg:px-8">
```

```
          <a href="#" className="flex items-center gap-3">
```

```
            <div className="flex h-10 w-10 items-center justify-center
rounded-xl bg-blue-700 text-white">
```

```
              <Landmark size={22} />
```

```
            </div>
```

```
            <div>
```

```
              <div className="text-lg font-bold tracking-tight text-
slate-900">
```

```
                File<span className="text-blue-700">Sure</span>
```

```
              </div>
```

```
              <div className="text-[11px] font-medium tracking-wider text-
```

```
slate-500">
```

```
                COMPANY INTELLIGENCE
```

```
              </div>
```

```
            </div>
```

```
          </a>
```

```
          <div className="hidden items-center gap-2 rounded-full border
border-slate-200 px-3 py-1.5 text-xs text-slate-600 sm:flex">
```

```
            <ShieldCheck size={15} className="text-emerald-600" />
```

```
            Local format validation
          </div>
        </div>
      </header>
```

```
      <main className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-12">
```

```
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-
row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-
full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              <Sparkles size={14} />
              Free verification utility
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950
md:text-4xl">
              CIN & LLPIN Checker
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500
md:text-base">
```

```
              Validate Indian company identifiers in bulk.
              Understand the structure, decode key details and
              spot formatting errors in seconds.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Building2 size={17} />
            Companies & LLPs
          </div>
        </div>
```

```
        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
```

```
          <section className="overflow-hidden rounded-2xl border border-
slate-200 bg-white shadow-sm">
```

```
            <div className="border-b border-slate-100 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center
rounded-lg bg-blue-50 text-blue-700">
                  <FileSpreadsheet size={19} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">
                    Enter identifiers
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    One CIN or LLPIN per line
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="identifierInput"
                  className="text-sm font-medium"
                >
                  Identifier list
                </label>
                <span className="text-xs text-slate-400">
                  {lines.length} entries
                </span>
              </div>
```

```
              <textarea
                id="identifierInput"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  setError("");
                }}
                placeholder={"L17110MH1973PLC019786\nAAA-1234"}
                aria-describedby="inputHelp"
                className="h-64 w-full resize-y rounded-xl border border-
slate-200 bg-slate-50 p-4 font-mono text-sm leading-7 text-slate-800
outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4
focus:ring-blue-50"
              />
```

```
              <p id="inputHelp" className="mt-2 text-xs text-slate-400">
                Maximum {MAX_ENTRIES} non-empty identifiers per check.
              </p>
```

```
              <div className="mt-3 flex flex-wrap items-center justify-
between gap-3">
```

```
                <button
                  onClick={() => {
                    setInput(example);
                    setError("");
                  }}
                  className="text-sm font-medium text-blue-700 hover:text-
blue-900"
                >
                  Try sample data
                </button>
```

```
                <button
```

```
                  onClick={clearAll}
```

```
                  className="flex items-center gap-1.5 text-sm text-
slate-500 hover:text-slate-800"
```

```
                >
                  <RotateCcw size={14} />
                  Clear all
                </button>
              </div>
              <button
                onClick={checkIdentifiers}
                disabled={!lines.length}
                className="mt-6 flex w-full items-center justify-center
gap-2 rounded-xl bg-blue-700 px-5 py-3.5 text-sm font-semibold text-white
shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed
disabled:bg-slate-300"
```

```
              >
                Check identifiers
                <ArrowRight size={17} />
              </button>
              {error && (
                <div
                  role="alert"
                  className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-
red-700"
                >
                  {error}
                </div>
              )}
              <div className="mt-4 flex items-start gap-2 rounded-lg bg-
amber-50 p-3 text-xs leading-5 text-amber-800">
                <CircleHelp size={15} className="mt-0.5 shrink-0" />
```

```
                This tool checks identifier format. It does not
```

```
                confirm live MCA registration or current listing status.
              </div>
            </div>
```

```
          </section>
```

```
          <section className="overflow-hidden rounded-2xl border border-
slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b
border-slate-100 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center
rounded-lg bg-emerald-50 text-emerald-700">
                  <FileCheck2 size={19} />
                </div>
                <div>
                  <h2 className="font-semibold text-slate-900">
                    Validation results
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    Detailed format analysis
                  </p>
                </div>
              </div>
              {total > 0 && (
                <button
                  onClick={copyResults}
                  className="flex items-center gap-1.5 rounded-lg border
border-slate-200 px-3 py-2 text-xs font-medium hover:bg-slate-50"
                >
                  <Clipboard size={14} />
                  {copied ? "Copied!" : "Copy"}
                </button>
              )}
            </div>
```

```
            {total === 0 ? (
              <div className="flex min-h-[400px] flex-col items-center
justify-center px-6 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-
center rounded-2xl bg-slate-100 text-slate-400">
                  <FileCheck2 size={28} />
                </div>
                <h3 className="font-semibold text-slate-800">
                  Ready to check
                </h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-
slate-500">
                  Paste your CINs and LLPINs on the left and click
                  Check identifiers to see the results here.
                </p>
              </div>
            ) : (
              <div className="p-6">
                <div className="mb-5 grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xs text-slate-500">Total</p>
                    <p className="mt-1 text-2xl font-bold">{total}</p>
                  </div>
                  <div className="rounded-xl bg-emerald-50 p-3">
                    <p className="text-xs text-emerald-700">Valid
format</p>
                    <p className="mt-1 text-2xl font-bold text-
emerald-800">
                      {validCount}
                    </p>
                  </div>
```

```
                  <div className="rounded-xl bg-red-50 p-3">
```

```
                    <p className="text-xs text-red-700">Invalid</p>
```

```
                    <p className="mt-1 text-2xl font-bold text-red-800">
```

```
                      {invalidCount}
```

```
                    </p>
```

```
                  </div>
```

```
                </div>
```

```
                <div className="max-h-[520px] space-y-3 overflow-y-auto
pr-1">
```

```
                  {results.map((result, index) => (
```

```
                    <article
```

```
                      key={`${result.input}-${index}`}
```

```
                      className="rounded-xl border border-slate-200 p-4"
```

```
                    >
```

```
                      <div className="flex items-start justify-between
gap-3">
```

```
                        <div className="min-w-0">
```

```
                          <p className="break-all font-mono text-sm font-
semibold text-slate-900">
```

```
                            {result.normalized || "(empty)"}
```

```
                          </p>
```

```
                          <p className="mt-1 text-xs text-slate-500">
```

```
                            {result.entityType}
```

```
                          </p>
```

```
                        </div>
```

```
                        <span
```

```
                          className={`flex shrink-0 items-center gap-1
rounded-full px-2.5 py-1 text-xs font-semibold ${
```

```
                            result.valid
```

```
                              ? "bg-emerald-50 text-emerald-700"
```

```
                              : "bg-red-50 text-red-700"
```

```
                          }`}
```

```
                        >
```

```
                          {result.valid ? (
```

```
                            <CheckCircle2 size={13} />
```

```
                          ) : (
                            <XCircle size={13} />
                          )}
```

```
                          {result.valid ? "Valid format" : "Invalid"}
                        </span>
```

```
                      </div>
```

```
                      {result.valid && (
```

```
                        <div className="mt-4 grid grid-cols-2 gap-3 border-
t border-slate-100 pt-3 text-xs">
```

```
                          <div>
```

```
                            <p className="text-slate-400">Entity type</p>
```

```
                            <p className="mt-1 font-medium">
```

```
                              {result.entityType}
                            </p>
                          </div>
```

```
                          {result.entityType === "Company" && (
```

```
                            <>
```

```
                              <div>
```

```
                                <p className="text-slate-400">Listing</p>
```

```
                                <p className="mt-1 font-medium">
```

```
                                  {result.listingStatus}
                                </p>
                              </div>
```

```
                              <div>
```

```
                                <p className="text-slate-400">State</p>
```

```
                                <p className="mt-1 font-medium">
```

```
                                  {result.state}
```

```
                                </p>
```

```
                              </div>
```

```
                              <div>
                                <p className="text-slate-400">Year</p>
                                <p className="mt-1 font-medium">
                                  {result.year}
                                </p>
                              </div>
                              <div>
                                <p className="text-slate-400">Company
type</p>
                                <p className="mt-1 font-medium">
                                  {result.companyType}
                                </p>
                              </div>
                              <div>
                                <p className="text-slate-400">Industry
code</p>
                                <p className="mt-1 font-medium">
                                  {result.industryCode}
                                </p>
                              </div>
                              <div>
                                <p className="text-slate-400">
                                  Registration no.
                                </p>
                                <p className="mt-1 font-medium">
                                  {result.registrationNumber}
                                </p>
                              </div>
                            </>
                          )}
                        </div>
```

```
                      )}
                      {result.errors.length > 0 && (
                        <div className="mt-3 rounded-lg bg-red-50 p-3">
                          <p className="mb-1.5 text-xs font-semibold text-
red-800">
                            Issues found
                          </p>
                          <ul className="space-y-1">
                            {result.errors.map((error, i) => (
                              <li
                                key={i}
                                className="text-xs leading-5 text-red-700"
                              >
                                • {error}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <p className="mt-3 text-xs leading-5 text-slate-500">
                        {result.message}
                      </p>
                    </article>
                  ))}
                </div>
                <button
                  onClick={() => downloadCSV(results)}
                  className="mt-5 flex w-full items-center justify-center
gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold
text-slate-700 transition hover:bg-slate-50"
                >
```

```
                  <Download size={16} />
                  Export results to CSV
                </button>
              </div>
            )}
          </section>
        </div>
```

```
        <footer className="mt-8 flex flex-col justify-between gap-3 border-
t border-slate-200 pt-5 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 FileSure CIN Checker · Independent format validation
utility
          </p>
          <p className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-emerald-600" />
            Your input stays in your browser
          </p>
        </footer>
      </main>
    </div>
  );
}
```

```
export default App;
```

After replacing both files, save them and run: 

```
npm run dev
```

**Important:** This is a format checker, not an MCA database lookup. For submission, you should describe its validation accurately. 

PS C:\Users\OMKAR\filesure-cin-checker> npm run dev 

> filesure-cin-checker@0.0.0 dev 

> vite 

error when starting dev server: 

Plugin: vite:command-lock 

Error: Found another Vite dev process for this project at http://localhost:5173/ (PID 11020). 

Pass --bypass-lock to bypass this check. 

at scanCommandLocks (file:///C:/Users/OMKAR/filesure-cin-checker/node_modules/vite/dist/ node/cli.js:751:9) 

at async Object.publish (file:///C:/Users/OMKAR/filesure-cin-checker/node_modules/vite/dist/ node/cli.js:818:4) 

at async BasicMinimalPluginContext.configureServer (file:///C:/Users/OMKAR/filesure-cinchecker/node_modules/vite/dist/node/cli.js:862:3) 

at async applyMiddlewares (file:///C:/Users/OMKAR/filesure-cin-checker/node_modules/vite/dist/node/chunks/ node.js:26939:84) 

at async _createServer (file:///C:/Users/OMKAR/filesure-cin-checker/node_modules/vite/dist/ node/chunks/node.js:26851:3) 

at async CAC.<anonymous> 

(file:///C:/Users/OMKAR/filesure-cin-checker/node_modules/vite/dist/node/cli.js:975:18) { 

plugin: 'vite:command-lock', 

hook: 'configureServer' 

} 

Your Vite server is already running at **http://localhost:5173/** (PID 11020). 

**You don't need to run** `npm run dev` **again.** 

1. Open Edge or Chrome. 

2. Go to `http://localhost:5173/` 

3. Continue working in VS Code. 

If you want to restart the server, press `Ctrl + C` in the terminal where it is currently running, then execute: 

```
npm run dev
```

If you want, I can guide you through the next steps to **finish your FileSure CIN Checker and deploy it to Vercel before the deadline.** 

C ① localhost:5173 

###### ① localhost:5173 



<!-- Start of picture text -->
Q☆☆ Chat<br>FileSure<br>CIN & LLPIN Checker<br>Companies & IPs<br>Vilidation results  Copy<br>Identifier list<br>L17110MH1973PtC019786 8<br>U74999MH2015PTC123456<br>AAA-1234<br>AAA1234 L17110FH1973PLC819786<br>AAA-123<br>INVALID123<br>X1710110116<br>L17110ZZ1973PLC019786<br>n73<br>Tey sample data 0 Clear all<br>Check identifiers →<br>U74999H2015PTC123456<br>& Export results to CSV<br><!-- End of picture text -->

Q☆ 



<!-- Start of picture text -->
CIN & LLPIN Checker<br>Validate Indian<br>Companies & LLPs<br>Enter Identifiers Validation results  Copy<br>Identifier lit<br>L17110MH1973PLC019786<br>U74999MH2015PTC123456<br>AAA-1234AAA1234 74999<br>AAA-123<br>INVALID123<br>X17110MH1973PLC019786<br>L17110ZZ1973PtC019786<br>AAA-1234<br>lry sample data  Clear all<br>Check identifiers<br>AAA-1234<br>& Export results to CSV<br><!-- End of picture text -->



<!-- Start of picture text -->
C ① localhost:5173 Q☆☆ Chat<br>FileSure<br>CIN & LLPIN Checker<br>spot forn Companies & 11Ps<br>Vilidation results © Copy<br>Identifier list<br>L17110MH1973PtC019786<br>U74999MH2015PTC123456<br>AAA-1234 AAA-123<br>AAA1234<br>AAA-123<br>INVALID123<br>X17110MH1973PLC019786<br>L17110ZZ1973PLC019786<br>MAL10123<br>Tey sample data  Clear all<br>Check identifiers<br>X17130FH1973PLC819786 © iewald<br>& Export results to CSV<br>C ① localhost:5173 Q☆ 3 Chat<br>CIN & LLPIN Checker<br>Comparies & LLPS<br>Enter identifiers Validation results<br> Copy<br>Identifier lit<br>L17110MH1973PtC019786 8<br>U74999MH2015PTC123456<br>AAA-1234<br>AAA1234<br>AAA-123<br>INVALD123<br>L17110ZZ1973PtC019786<br>X17138FH1973PLC819786<br>Try sample data  Clear all<br>L37138221973PL0809786<br> Export results to CSV<br><!-- End of picture text -->

What would you like me to do with these screenshots and your CIN/LLPIN checker code? 

I spotted a new issue in your screenshot. **Your validator is working, but your input handling is broken.** 

#### **What went wrong** 

You pasted 9 identifiers, but the results show: 

- Total: 1 

- Invalid: 1 

- CIN length: 512 characters 

This means your checker is treating the entire textarea as a single identifier instead of splitting it into separate lines. is this fixed from the 4 above screenshots 

**Yes, the issue appears to be fixed in your latest screenshots.** 

Evidence from screenshot 1: 

- Total: 8 

- Valid format: 4 

- Invalid: 4 

Each identifier is displayed as a separate validation result. 

**The textarea is now being split into individual identifiers instead of treating the entire input as one CIN.** 

Your bulk input handling is working correctly. 

next step 

Next step: **Test your CIN & LLPIN Checker thoroughly before deploying it.** 

## **Step 1: Test all validation cases** 

Use these 8 identifiers in your textarea: 

```
L17110MH1973PLC019786
```

```
U74999MH2015PTC123456
```

```
AAA-1234
```

```
AAA1234
```

```
AAA-123
```

```
INVALID123
```

```
X17110MH1973PLC019786
```

```
L17110ZZ1973PLC019786
```

Expected result: 

- Total: 8 

- Valid format: 4 

- Invalid: 4 

## **Step 2: Verify functionality** 

- Each identifier gets a separate result card. 

- Correct CIN fields are decoded. 

- Invalid identifiers show specific errors. 

- Copy results button works. 

- CSV export downloads correctly. 

- Clear All resets the form. 

- Sample Data loads correctly. 

- Responsive layout works on mobile. 

## **Step 3: Deploy your project** 

Once testing is complete, the next milestone is **deploying FileSure online using Vercel** , so you can share a public URL instead of localhost. 

We can proceed with deployment step by step. 

yeah 

Let's deploy your **FileSure CIN & LLPIN Checker** online using Vercel. You'll get a public website link that you can share. 

## **Step 1: Test your production build** 

In your existing PowerShell terminal, run: 

```
npm run build
```

This checks whether your project can compile for production. 

- If it succeeds, proceed to Step 2. 

- If it shows errors, send me the error output first. 

## **Step 2: Deploy using Vercel** 

Open the official website: 

Create a free Vercel account 

1. Sign up or log in. 

2. Open your project terminal in VS Code. 

3. Run: 

```
npm install -g vercel
```

##### 4. Then run: 

```
vercel
```

4. Follow the prompts in the terminal and log in when asked. 

5. Vercel will detect your Vite project and build it automatically. 

6. Vercel Documentation+1 

## **Step 3: Publish** 

After the preview deployment works, run: 

```
vercel --prod
```

Vercel will give you a public URL similar to: 

```
https://filesure-cin-checker.vercel.app
```

##### Live website 

**First, run** `npm run build` **and send me the output.** We'll fix any errors before publishing. in vs code or normal powershell 

You can use **either VS Code Terminal or normal PowerShell.** 

##### **Recommended: VS Code Terminal** 

1. Open your `filesure-cin-checker` project in VS Code. 

2. Click **Terminal → New Terminal** . 

3. Make sure the terminal path is your project folder: 

4. `C:\Users\OMKAR\filesure-cin-checker` 

5. Run: 

6. `npm run build` 

##### Send me the output. 



<!-- Start of picture text -->
File EditSelection TerminalHelp filesure-cin-checker の<br>Explorer  App.tsx X  maintsx Chat<br>> node_modules<br>public5TC<br>assets<br>田  main tor# App.css#index.cssApp.tsx 526528527 export default App;<br>TS validator.ts 529<br> gitignore<br>@eslint.config is<br>indexchtml<br>1 package-lock json<br>1 package.json Problems Output Debug Console Terminal Ports<br>11 tsconfig app jsontscorfig json① README.md PS C:\Users\OMKAR\filesure-cin-checker>PS C:\Users\OMKAR\filesure-cin-checker> npm run dev<br>vite.config.ts1 tsconfig.nodejson > filesure-cin-checker@e.0.0 dev> vite<br>PS C:\Users\OMKAR\filesure-cin-checker> npm run build<br>> filesure-cin-checkergo.0.0 build> tsc -b && vite build<br>/ 2259 sodules transforsed.vite v8.4.6 building client production.<br>computing gzip size...dist/index.html 0.47 kB 0.<br>dist/assets/index-BXX6fitJ.cssdist/assets/index-VPqtIdS1.js 239.26 k818.37 kBgzip: 75.55 k8gzip:gzip:4.65 kB<br>√/ built in 455ms Chat with Copilot<br>PS C:\Users\OMKAR\filesure-cin-checker><br>> Outline 88<br>章 > Timeline<br>⑧。Δ。 Q In 528, Col 1 Spaces 2UTF-8 LF<br><!-- End of picture text -->

**Your production build succeeded.** ✅ 

The screenshot confirms: 

- 2,259 modules transformed 

- TypeScript and Vite build completed 

- `dist` folder generated 

- No build errors 

#### **Next step: Deploy to Vercel** 

In the same VS Code terminal, run: 

```
npm install -g vercel
```

After installation, run: 

```
vercel
```

Follow the prompts and send me a screenshot of what appears next. I'll guide you through publishing FileSure online. 

PS C:\Users\OMKAR\filesure-cin-checker> npm install -g vercel 

added 2 packages in 47s 

PS C:\Users\OMKAR\filesure-cin-checker> vercel 

Vercel CLI 69.12.0 

Directory       ~\filesure-cin-checker 

? Upload and deploy this directory? All future `vercel` invocations will cause a deployment. (y/N) 

Type `y` and press **Enter** . 

This confirms you want to upload and deploy your FileSure project to Vercel. 

Send me the next terminal output, and I'll guide you through the remaining prompts. 

PS C:\Users\OMKAR\filesure-cin-checker> vercel 

Vercel CLI 69.12.0 

Directory       ~\filesure-cin-checker 

? Upload and deploy this directory? All future `vercel` invocations will cause a deployment. (y/N) y 

> Saved. The `vercel` command can now be used for deploying. 

To change this, run `vercel version deploy-without-command disable`. 

Error: No existing credentials found. Run `vercel deploy --temporary` to create a temporary deployment you can claim later, or `vercel login` to log in. 

Learn More: <u>https://err.sh/vercel/no-credentials-found</u> 

You need to log in to Vercel first. Your project setup is saved. 

#### **Step 1: Run this command in the same VS Code terminal** 

```
vercel login
```

#### **Step 2:** 

- Enter your email address when prompted. 

- Open the verification email from Vercel. 

- Complete the login verification. 

#### **Step 3: Deploy your project** 

After login succeeds, run: 

```
vercel
```

Follow the prompts. 

**Send me the next terminal output.** I'll guide you until FileSure is live on the internet. 

they are asking about the plan 

Choose **Hobby (Free)** on Vercel. 

It's suitable for your FileSure student project and personal portfolio deployment. 

If they show you plan options, select Hobby and continue. 

Send me the next screen if you're unsure what to select. 

### Choose a Plan 

- svg 

I'm working on commercial projects 

##### **pro** 

- svg 

I'm working on personal projects 

##### **hobby** 

Team Name 

Select **Hobby — I'm working on personal projects.** 

For your FileSure CIN & LLPIN Checker student project, Hobby is the appropriate choice. 

**Team Name:** Enter `FileSure` if it asks for one. 

Continue and send me the next screen. 

onboard your agent 

Click **Onboard your Agent** to continue. 

If it asks you to configure an AI agent, send me a screenshot of that screen. I'll guide you through the correct options for deploying FileSure. 

##### <mark>Continued from</mark> <u><mark>your past chat</mark></u> 

i can't send screenshot limit is reached 

No problem. We can continue without screenshots. 

If Vercel is showing **“Onboard your agent”** , it may be an optional AI agent setup, not something your FileSure project needs. 

Try this: 

1. Look for **Skip** , **Continue** , **Back** , or **Go to Dashboard** . 

2. If it asks you to configure an AI agent, skip that setup for now. 

3. Go to your Vercel dashboard. 

4. We can deploy your existing React + Vite project from there. 

**Tell me the exact text or options currently visible on your screen.** I'll guide you button by button without screenshots. 

###### Find 

###### F 

###### Projects 

###### Deployments 

CI 

Logs 

Traces 

Analytics 

Speed Insights 

Observability 

###### Firewall 

CDN 

###### Environment Variables 

Domains 

Connect 

Integrations Storage Flags Agent Scans Vulnerabilities AI Gateway Sandboxes Workflows Images Drives Daemons Usage Support Settings Enable 2FA 

Set up an authenticator app to protect your Vercel account. 

Avatar for aryangaikwad745-5144 

aryangaikwad745-5144 

Overview 

Search Projects 

Press slash to focus search 

/ 

grid 

list Usage 

Last 30 days 

Save 60% 

Your usage will appear here 

Alerts 

Get notified when usage or errors spike across your projects. 

Recent Previews 

Preview deployments that you have recently visited or created will appear here. Projects 

Deploy your first project 

You can also drag and drop your project, or choose a file or a folder. 

Waiting for your agent to log in 

Import Project 

Frontends, backends or agents from a repository 

Agent 

Build and deploy an AI agent 

Domain 

Set up or purchase a custom domain 

AI Gateway Key 

One API Key, 400+ models 

Browse Templates 

Jumpstart AI projects, ecommerce, and more 

You're now on the **Vercel Dashboard** . Your account is ready, but FileSure hasn't been deployed yet. 

You do **not** need to set up an AI agent. Your project is a React + Vite website. 

## **Deploy FileSure now** 

#### **Step 1: Choose Import Project** 

Click **Import Project** on your dashboard. 

#### **Step 2: Connect GitHub** 

If it asks you to connect GitHub: 

- Sign in to GitHub. 

- Authorize Vercel. 

- Import your `filesure-cin-checker` repository. 

**If your project isn't on GitHub yet** , tell me. I'll guide you to deploy it directly from your existing local folder instead. 

#### **Step 3: Configure deployment** 

For a React + Vite project, use these settings: 

**Setting Value** Framework Vite Preset Build Command<sup>`npm run`</sup> `build` Output Directory<sup>`dist`</sup> Install Command<sup>`npm install`</sup> Click **Deploy** . 

Once deployment finishes, Vercel will give you a public website URL. 

**First, is your FileSure project already uploaded to GitHub, or is it still only on your PC?** 

it is not on github till 

Then we'll upload your existing FileSure project to GitHub first, and then connect it to Vercel for deployment. 

**Don't create a new project or rewrite your code.** We'll use your existing folder: 

```
C:\Users\OMKAR\filesure-cin-checker
```

## **Step 1: Create a GitHub repository** 

1. Open https://github.com/new 

2. Repository name: `filesure-cin-checker` 

3. Description: `FileSure CIN and LLPIN Validator` 

4. Select **Public** (required for a public repo submission). 

5. Leave **Add a README** , `.gitignore` , and License unchecked because your local project already exists. 

6. Click **Create repository** . 

## **Step 2: Upload your project from VS Code** 

Open PowerShell terminal in VS Code at your project folder: 

```
cd C:\Users\OMKAR\filesure-cin-checker
```

Check whether `.gitignore` exists. If it doesn't, create one: 

```
@"
node_modules
dist
.env
.env.local
.vercel
```

```
"@ | Out-File -Encoding utf8 .gitignore
```

Now run these commands **one by one** : 

```
git init
git add .
git commit -m "Initial FileSure CIN LLPIN validator"
git branch -M main
```

Then connect your GitHub repository. Replace `YOUR_GITHUB_USERNAME` with your actual GitHub username: 

```
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/filesure-cin-
checker.git
```

```
git push -u origin main
```

If GitHub asks you to sign in, complete the authentication in your browser. 

## **Step 3: Deploy on Vercel** 

7. Return to your Vercel dashboard. 

8. Click **Import Project** . 

9. Connect GitHub if prompted. 

10. Select `filesure-cin-checker` . 

11. Framework: Vite. 

12. Build command: `npm run build` . 

13. Output directory: `dist` . 

14. Click **Deploy** . 

Once deployed, you'll get a public URL. 

**Start with Step 1.** If any PowerShell command gives an error, paste the exact error text here and I'll help you fix it. 

#### **New Project** 

1. importing from GitHub 

<u>github</u> **<u>Aryangaikwad562/filesure-cin-checker</u>** 

- <u>svgmain</u> 

Choose where you want to create the project and give it a name. 

Vercel Team 

##### **Hobby** 

Project Name 

Root Directory 

svg./ 

Application Preset 

svg 

svg 

svg 

Key 

Value 

svg 

Environments 

svgProduction and PreviewProductionPreviewDevelopmentsvg 

or paste the .env contents <u>Learn moresvg</u> 

##### **Automatic code and security reviews** 

##### **Recommended** 

Vercel Agent reviews every pull request and push, and suggests tested fixes. 

##### **Pro** 

Available on Pro and Enterprise plans. 

You're on the correct Vercel **New Project** page. Your GitHub repository is connected successfully. 

Set the options like this: 

**Setting Choose** Vercel Team Hobby `filesure-cin-` Project Name `checker` Root Directory `./` Application Vite Preset Build Command `npm run build` Output Directory<sup>`dist`</sup> Install Command<sup>`npm install`</sup> 

#### **Automatic code and security reviews** 

Leave this disabled or untouched. It's a Pro feature and not needed for your project. 

#### **Next** 

Scroll down and click **Deploy** . 

Vercel will install dependencies, build your React app, and deploy it. 

**If the build fails, copy the error text here. If it succeeds, send me your deployed URL.** We'll verify the website and move on to the submission checklist. 

Root directory public or src 

Choose `./` **(root directory)** — not `public` or `src` . 

Your project root contains `package.json` , which Vercel needs to build your Vite app. Then click **Deploy** . 

Find 

F 

Overview Deployments CI Logs Traces Analytics Speed Insights Observability Firewall CDN Environment Variables 

Domains Connect Integrations Storage Flags Agent Scans Vulnerabilities AI Gateway Sandboxes Workflows Images Drives Daemons Usage Support 

Settings 

Enable 2FA 

Set up an authenticator app to protect your Vercel account. 

Avatar for aryangaikwad745-5144 aryangaikwad745-5144 

###### Overview 

Production Deployment 

Deployment 

filesure-cin-checker-mf7ockwjj-file-sure8.vercel.app 

Domains 

filesure-cin-checker-ecru.vercel.app 

Status 

Ready 

Created 

1m ago by aryangaikwad745-5144 

aryangaikwad745-5144 Avatar 

Source 

main 

###### Import 

Initial FileSure CIN LLPIN validator 

Deployment Settings 

3 Recommendations 

To update your Production Deployment, push to the main branch. Recommendations 

1/6 

Connect Git Repository Add Custom Domain Preview Deployment Enable Web Analytics Upgrade to Speed Insights Plus Set Up Bot Management Observability 

6h CDN Requests 10 Function Invocations 0 Error Rate 0% Analytics 

Track Visitors and Page Views 

See real-time traffic, top pages, and audience trends. 

AI Gateway 

No AI Requests Detected 

Track tokens, spend, and cache usage for AI calls. 

Add Domain 

filesure-cin-chec 

ker 

.app 

Free with Pro 

cinchec ker .dev Free with Pro 

cinchec ker .com Integrations 

No Integrations Detected 

##### **Your FileSure website is successfully deployed!** 

Ready 

## **Live website** 

##### **Production URL** 

https://filesure-cin-checker-ecru.vercel.app 

Open 

- Deployment status: Ready 

- Branch: `main` 

- Build: Successful 

- Error rate: 0% 

## **Next steps for your FileSure submission** 

1. Open the website and test multiple CIN/LLPIN entries. 

2. Make sure the GitHub repository is public. 

3. Prepare the AI conversation logs in Markdown. 

4. Record your 5-minute demo video. 

5. Submit the GitHub repository and live website URL. 

**Important:** Your current validator checks CIN/LLPIN formats; it does not verify live company records against the MCA database. 

Your deployment is done. Next, we should make sure the GitHub repo and submission files are ready. 

Yeah 

Let's finish your FileSure submission checklist before the deadline. 

## **1. GitHub repository** 

Created 

Open FileSure GitHub Repository 

Verify: 

- Repository is Public 

- Source code is present 

- `README.md` exists 

- No `.env` secrets or credentials are uploaded 

## **2. Live deployment** 

Deployed 

Open FileSure Website 

## **3. Remaining submission requirements** 

- Test multiple CIN/LLPIN inputs 

- Add project README with architecture and setup instructions 

- Save your actual AI chats as Markdown inside `ai-chats/` 

- Record a 5-minute demo video 

- Explain one AI mistake and how you corrected it 

- Prepare final GitHub and live website links 

##### **I'd recommend doing the README and AI chat logs next, then recording the demo.** 

I can create a complete, submission-ready `README.md` for your FileSure project with architecture, features, validation logic, limitations, setup, and deployment details. 

###### Yeah 

Here's a professional, submission-ready `README.md` for your FileSure CIN/LLPIN Checker project. 

Create a file named `README.md` in your project root: 

```
C:\Users\OMKAR\filesure-cin-checker\README.md
```

# **FileSure – CIN & LLPIN Checker** 

A web-based bulk validation tool that helps users check Corporate Identification Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN) in a simple and efficient way. 

## **Live Demo** 

https://filesure-cin-checker-ecru.vercel.app 

## **GitHub Repository** 

https://github.com/Aryangaikwad562/filesure-cin-checker 

## **Overview** 

FileSure allows users to enter multiple CIN or LLPIN values at once and validate their formats. It identifies the entity type and extracts relevant registration details wherever possible. 

The goal is to make company identification number checking faster, clearer, and easier by displaying validation results with specific error messages. 

## **Features** 

- Bulk validation of multiple CIN and LLPIN values 

- One identifier per line input 

- Valid and invalid status detection 

- CIN and LLPIN entity type identification 

- Company listing status classification 

- State code extraction 

- Incorporation year extraction 

- Company type identification 

- Clear validation error messages 

- Results displayed separately for each input 

- Copy results and CSV export 

- Responsive user interface 

## **Tech Stack** 

- React 

- TypeScript 

- Vite 

- Tailwind CSS 

- Lucide React 

- Vercel 

## **How It Works** 

1. The user enters multiple CIN or LLPIN values into the input area. 

2. The application separates each line into an individual identifier. 

3. Each identifier is passed to the validation function. 

4. The validator checks its structure and expected format. 

5. Relevant registration information is extracted from valid-looking identifiers. 

6. The application displays the result, including validation status and detected issues. 

## **CIN Structure** 

A Corporate Identification Number generally follows this structure: 

```
L/U + 5-digit industry code + 2-letter state code + 4-digit year + 3-
character company type + 6-digit registration number
```

Example: 

```
L17110MH1973PLC019786
```

## **LLPIN Structure** 

A Limited Liability Partnership Identification Number generally follows this structure: 

```
3 alphabetic characters + 4 digits
```

Example: 

```
AAA-1234
```

## **Project Structure** 

```
filesure-cin-checker/
```

```
├── public/
├── src/
│   ├── App.tsx
```

- `│   ├── validator.ts` 

```
│   ├── main.tsx
│   └── ...
├── ai-chats/
├── .gitignore
├── package.json
├── README.md
└── vite.config.ts
```

## **Installation and Local Setup** 

Clone the repository: 

```
git clone https://github.com/Aryangaikwad562/filesure-cin-checker.git
cd filesure-cin-checker
```

Install dependencies: 

```
npm install
```

Start the development server: 

```
npm run dev
```

Create a production build: 

```
npm run build
```

## **Deployment** 

The application is deployed using Vercel. 

The production build is generated using Vite and served as a web application. 

## **Validation Limitations** 

FileSure performs format-based validation using predefined structural rules. 

It does not currently query the Ministry of Corporate Affairs (MCA) database or verify the live registration status of a company or LLP. 

A structurally valid identifier should not be interpreted as confirmation that the entity is officially registered, active, or listed. 

## **Future Improvements** 

- Integration with official MCA data sources where permitted 

- Verification of actual registration records 

- Improved validation rules based on official identifier formats 

- Additional downloadable reports 

- Enhanced bulk processing and filtering 

## **Disclaimer** 

This tool is intended for preliminary identifier format checking and educational or informational use. It is not a substitute for official company or LLP registration verification. 

Developed as a FileSure project. 

**After saving it, push the README to GitHub** using: 

```
git add README.md
```

```
git commit -m "Add project documentation"
```

```
git push
```

Next, we should prepare your required `ai-chats/` Markdown logs using your actual AI conversations, without fabricating or rewriting them as if they were original transcripts. 

in the vs code when i put this code in read.md then on this on the right hand side there is M 

The `M` **beside** `README.md` **in VS Code means Modified** . 

It indicates that Git detects changes in the file that haven't been committed yet. 

Since you just added the README content, this is normal. 

#### **What to do next** 

In the VS Code terminal, run: 

```
git add README.md
git commit -m "Add project documentation"
git push
```

After pushing, the README will be updated on GitHub. 

##### **Git status symbols:** 

- `M` = Modified 

- `U` = Untracked (new file) 

- `A` = Added 

- `D` = Deleted 

No issue with your project. 

next 

Next, let's prepare the **required** `ai-chats/` **folder** for your FileSure submission. 

The assignment requires the complete, unedited AI conversations in Markdown. We should preserve the actual conversation rather than create a fake transcript. 

## **Step 1: Create the folder in VS Code** 

Inside your project folder `filesure-cin-checker` : 

1. Right-click the project root in Explorer. 

2. Select **New Folder** . 

3. Name it `ai-chats` . 

Then create a file inside it named: 

```
project-development.md
```

## **Step 2: Add your AI conversation logs** 

Inside `project-development.md` , document the actual conversations you used while building FileSure. 

Include: 

- Original project requirements prompt 

- AI-assisted code generation 

- CIN/LLPIN validation fixes 

- Bulk input bug and correction 

- UI improvements 

- Build and deployment troubleshooting 

**Important:** The assignment asks for full, unedited AI chats, so preserve the original prompts and responses. Don't replace them with a summary or invented transcript. 

## **Step 3: Save and push to GitHub** 

```
git add ai-chats
```

```
git commit -m "Add AI development conversation logs"
```

```
git push
```

## **Next: Demo video** 

Your video needs to show the actual website, explain the architecture and data flow, discuss your technical choices, demonstrate prompting, and explain an AI mistake you caught and corrected. 

I can prepare a **natural 5-minute demo script with exact screen actions and what to say** , so you can record it without sounding like you're reading a bot-generated script. 

- Original project requirements prompt 

- AI-assisted code generation 

- CIN/LLPIN validation fixes 

- Bulk input bug and correction 

- UI improvements 

- Build and deployment troubleshooting where is it you only have made it know 

You're right. I only gave you a list of topics, not the actual complete AI chat logs. I shouldn't have told you to save them as if I'd already prepared them. 

The conversations about FileSure's code, validation fixes, bulk input bug, UI, build, and deployment happened here, but I haven't compiled the full transcripts into a Markdown file yet. 

**We need to do this properly:** 

- Recover the actual FileSure development conversations from our chat history. 

- Preserve your original prompts and my responses without inventing missing messages. 

- Organize them into Markdown files inside `ai-chats/` . 

- Clearly identify any unavailable portions rather than fabricating transcripts. 

I can help compile the available conversation history, but I can't guarantee a complete verbatim export of every earlier message from the context alone. 

**Do you want me to prepare the available actual FileSure AI chat logs as Markdown files for your GitHub repository now?** 

you only go to previous and prepare this for me 

- Original project requirements prompt 

- AI-assisted code generation 

- CIN/LLPIN validation fixes 

- Bulk input bug and correction 

- UI improvements 

- Build and deployment troubleshooting where is it you only have made it know 

I searched the previous FileSure project conversations and recovered the details of the code generation, validation fixes, bulk-input bug, UI changes, and deployment troubleshooting. 

I've prepared a Markdown file for you: 

##### **Download the recovered FileSure AI chat history** 

**Important:** This is a recovered project history, not the full verbatim transcript. The exact original prompts and complete code responses weren't available in the retrieved history, so I've marked those sections honestly rather than inventing them. 

Save it inside your `ai-chats` folder. 

should i put this whole file to ai-chats folder 

Yes, put the downloaded `project-development-recovered.md` file inside your project's `ai-chats/` folder. 

##### **Path:** 

```
C:\Users\OMKAR\filesure-cin-checker\ai-chats\project-development-
recovered.md
```

**But important:** This is a recovered summary, not the complete unedited AI chat transcript required by FileSure. Don't submit it as a full transcript. 

Once placed, run: 

```
git add ai-chats
```

```
git commit -m "Add recovered AI project history"
git push
```

then you only give me full transcript 

I checked the previous FileSure conversation history again. 

I can recover details about the code generation, validation corrections, UI, and deployment, but **I cannot retrieve every previous message word-for-word from the available history.** 

I don't want to fabricate a transcript and mislead you into submitting it as an unedited AI chat. 

The file I gave you earlier is a summary, not the full transcript. Sorry about that. 

what should i do now you are confusing me 

You're right. I made this more confusing than it needed to be. Let's simplify. 

## **What you should do now** 

Your FileSure project is already: 

- Deployed 

- Live Website 

- Uploaded 

- GitHub Repository 

- Documented 

- README.md added 

#### **For the AI chat requirement** 

1. Keep the `ai-chats` folder in your project. 

2. Keep the recovered Markdown file I gave you. 

3. **Don't claim it's a full transcript.** 

4. If possible, export or copy the original FileSure ChatGPT conversation into Markdown to meet the requirement properly. 

#### **What's left** 

- Test the live website 

- AI chat logs 

- 5-minute demo video 

- Final submission 

##### **My recommendation: Let's do your 5-minute demo video script next, because your website and GitHub are already ready.** 

<u>https://chatgpt.com/share/6b36641f-73e8-83ee-91e7-0ab68477818a</u> 

I opened your shared ChatGPT conversation, but the page only exposes the share title—not the actual chat messages. 

I found the recovered project history and some saved code in your ChatGPT files. 

- **Recovered project history:** 

- project-development-recovered.md 

- **Saved app code:** 

- Pasted text.txt 

- **GitHub repo:** filesure-cin-checker 

- **Live deployment:** Open FileSure CIN Checker 

The recovered history is **not the complete verbatim transcript** . The shared link didn't expose the original messages, so I won't pretend it does. 

If you want, I can help you extract the original chat from your ChatGPT data export and put it into `ai-chats/` without making up missing messages. 

#### Continued from <u>your past chat</u> 

<u>https://chatgpt.com/share/6b36641f-73e8-83ee-91e7-0ab68477818a</u> 

yeah 

I opened your shared FileSure CIN Checker chat. 

I can see the shared link, but its page isn't exposing the full conversation text to me directly. 

I found a recovered project-history file in your ChatGPT Library and some of the original code in another file. 

- Recovered project history — summary, not full verbatim chat. 

- Your shared conversation 

- GitHub repository 

- Live deployed project 

**I can compile the recovered messages and code into a single Markdown file, but I won't label missing conversation parts as a full transcript.** 

Couldn't load this file 

The file is available now. Try this new link: 

Download FileSure recovered project history (Markdown) 

If it still doesn't load, tell me and I'll paste the entire file content directly into this chat so you can save it manually. 

