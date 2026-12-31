# FileSure – CIN & LLPIN Checker

A web-based bulk validation tool that helps users check Corporate Identification Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN) in a simple and efficient way.

## Live Demo

https://filesure-cin-checker-ecru.vercel.app

## GitHub Repository

https://github.com/Aryangaikwad562/filesure-cin-checker

## Overview

FileSure allows users to enter multiple CIN or LLPIN values at once and validate their formats. It identifies the entity type and extracts relevant registration details wherever possible.

The goal is to make company identification number checking faster, clearer, and easier by displaying validation results with specific error messages.

## Features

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

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Lucide React
- Vercel

## How It Works

1. The user enters multiple CIN or LLPIN values into the input area.
2. The application separates each line into an individual identifier.
3. Each identifier is passed to the validation function.
4. The validator checks its structure and expected format.
5. Relevant registration information is extracted from valid-looking identifiers.
6. The application displays the result, including validation status and detected issues.

## CIN Structure

A Corporate Identification Number generally follows this structure:

`L/U + 5-digit industry code + 2-letter state code + 4-digit year + 3-character company type + 6-digit registration number`

Example:

`L17110MH1973PLC019786`

## LLPIN Structure

A Limited Liability Partnership Identification Number generally follows this structure:

`3 alphabetic characters + 4 digits`

Example:

`AAA-1234`

## Project Structure

```text
filesure-cin-checker/
├── public/
├── src/
│   ├── App.tsx
│   ├── validator.ts
│   ├── main.tsx
│   └── ...
├── ai-chats/
├── .gitignore
├── package.json
├── README.md
└── vite.config.ts
```

## Installation and Local Setup

Clone the repository:

```bash
git clone https://github.com/Aryangaikwad562/filesure-cin-checker.git
cd filesure-cin-checker
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

## Deployment

The application is deployed using Vercel.

The production build is generated using Vite and served as a web application.

## Validation Limitations

FileSure performs format-based validation using predefined structural rules.

It does not currently query the Ministry of Corporate Affairs (MCA) database or verify the live registration status of a company or LLP.

A structurally valid identifier should not be interpreted as confirmation that the entity is officially registered, active, or listed.

## Future Improvements

- Integration with official MCA data sources where permitted
- Verification of actual registration records
- Improved validation rules based on official identifier formats
- Additional downloadable reports
- Enhanced bulk processing and filtering

## Disclaimer

This tool is intended for preliminary identifier format checking and educational or informational use. It is not a substitute for official company or LLP registration verification.

---

Developed as a FileSure project.

