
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
    entityType,
    listingStatus: "—",
    state: "—",
    year: "—",
    companyType: "—",
    industryCode: "—",
    registrationNumber: "—",
    errors,
    message: errors.length
      ? "Invalid identifier format. Please check the errors below."
      : "Valid identifier format. MCA record not verified.",
  };
}

export function validateIdentifier(input: string): CheckResult {
  const normalized = input.trim().toUpperCase();

  if (!normalized) {
    return createResult(input, normalized, ["Input is empty."]);
  }

  // LLPIN: three letters followed by four digits.
  // Accepts AAA1234 and AAA-1234.
  const llpinMatch = normalized.match(/^([A-Z]{3})-?(\d{4})$/);

  if (llpinMatch) {
    const formattedLLPIN = `${llpinMatch[1]}-${llpinMatch[2]}`;

    return {
      ...createResult(input, formattedLLPIN, [], "LLP"),
      message: "Valid LLPIN format. MCA record not verified.",
    };
  }

  // Inputs beginning with three letters are checked as LLPINs.
  if (/^[A-Z]{3}/.test(normalized)) {
    const errors: string[] = [];

    if (normalized.length !== 7 && normalized.length !== 8) {
      errors.push(
        `LLPIN must contain 7 characters, or 8 including the hyphen. Found ${normalized.length}.`,
      );
    } else if (!/^[A-Z]{3}-?\d{4}$/.test(normalized)) {
      errors.push(
        "LLPIN must contain 3 letters followed by 4 digits (AAA-1234).",
      );
    }

    if (!errors.length) {
      errors.push("Invalid LLPIN format.");
    }

    return createResult(input, normalized, errors, "LLP");
  }

  const errors: string[] = [];

  // CIN must contain exactly 21 characters.
  if (normalized.length !== 21) {
    errors.push(
      `CIN must contain exactly 21 characters. Found ${normalized.length}.`,
    );
  }

  // First character: L = listed, U = unlisted.
  if (!/^[LU]/.test(normalized)) {
    errors.push(
      "First character must be L (listed) or U (unlisted).",
    );
  }

  // Characters 2–6: industry code.
  const industryCode = normalized.slice(1, 6);

  if (!/^\d{5}$/.test(industryCode)) {
    errors.push(
      "Characters 2–6 must be a five-digit industry code.",
    );
  }

  // Characters 7–8: state code.
  const stateCode = normalized.slice(6, 8);

  if (!states[stateCode]) {
    errors.push(`Unknown state code '${stateCode}'.`);
  }

  // Characters 9–12: incorporation year.
  const yearText = normalized.slice(8, 12);
  const currentYear = new Date().getFullYear();

  if (!/^\d{4}$/.test(yearText)) {
    errors.push(
      "Characters 9–12 must be a four-digit incorporation year.",
    );
  } else if (
    Number(yearText) < 1850 ||
    Number(yearText) > currentYear
  ) {
    errors.push(
      `Incorporation year must be between 1850 and ${currentYear}.`,
    );
  }

  // Characters 13–15: company type code.
  const typeCode = normalized.slice(12, 15);

  if (!companyTypes[typeCode]) {
    errors.push(
      `Unrecognized company type code '${typeCode}'.`,
    );
  }

  // Characters 16–21: registration number.
  const registrationNumber = normalized.slice(15, 21);

  if (!/^\d{6}$/.test(registrationNumber)) {
    errors.push(
      "Characters 16–21 must be a six-digit registration number.",
    );
  }

  const result = createResult(
    input,
    normalized,
    errors,
    "Company",
  );

  result.listingStatus =
    normalized[0] === "L" ? "Listed" : "Unlisted";

  result.state = states[stateCode] ?? "Unknown";
  result.year = /^\d{4}$/.test(yearText) ? yearText : "—";
  result.companyType = companyTypes[typeCode] ?? "Unknown";
  result.industryCode = industryCode || "—";
  result.registrationNumber = registrationNumber || "—";

  if (!errors.length) {
    result.message =
      "Valid CIN format. MCA record not verified.";
  }

  return result;
}


