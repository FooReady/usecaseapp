export type TaskItem = {
  id: string;
  label: string;
  description: string;
};

export type RoleTaskMap = Record<string, TaskItem[]>;

export const roleTaskLibrary: RoleTaskMap = {
  finance: [
    {
      id: "fin-reconciliation",
      label: "Reconciliation",
      description: "Matching transactions across systems and ledgers",
    },
    {
      id: "fin-client-followups",
      label: "Client Follow-ups",
      description: "Chasing invoices, payments, and outstanding balances",
    },
    {
      id: "fin-reporting",
      label: "Reporting",
      description: "Building financial reports, dashboards, and summaries",
    },
    {
      id: "fin-approvals",
      label: "Approvals",
      description: "Reviewing and approving purchase orders, expenses, budgets",
    },
    {
      id: "fin-data-entry",
      label: "Data Entry",
      description: "Entering data into ERP, spreadsheets, or accounting tools",
    },
  ],
  operations: [
    {
      id: "ops-scheduling",
      label: "Scheduling",
      description: "Coordinating shifts, meetings, and resource allocation",
    },
    {
      id: "ops-vendor-mgmt",
      label: "Vendor Management",
      description: "Tracking vendor contracts, renewals, and communications",
    },
    {
      id: "ops-inventory",
      label: "Inventory Tracking",
      description: "Monitoring stock levels, reordering, and logistics",
    },
    {
      id: "ops-compliance",
      label: "Compliance Checks",
      description: "Ensuring processes meet regulatory and policy standards",
    },
    {
      id: "ops-incident-mgmt",
      label: "Incident Management",
      description: "Logging, tracking, and resolving operational issues",
    },
  ],
  hr: [
    {
      id: "hr-onboarding",
      label: "Onboarding",
      description: "Setting up new hires with systems, docs, and orientation",
    },
    {
      id: "hr-leave-mgmt",
      label: "Leave Management",
      description: "Processing time-off requests and tracking balances",
    },
    {
      id: "hr-recruitment",
      label: "Recruitment",
      description: "Screening resumes, scheduling interviews, follow-ups",
    },
    {
      id: "hr-performance",
      label: "Performance Reviews",
      description: "Collecting feedback, scheduling reviews, generating reports",
    },
    {
      id: "hr-policy-questions",
      label: "Policy Questions",
      description: "Answering employee questions about benefits, policies, etc.",
    },
  ],
};

const roleAliases: Record<string, string> = {
  "finance manager": "finance",
  "financial analyst": "finance",
  accountant: "finance",
  cfo: "finance",
  controller: "finance",
  "operations manager": "operations",
  "ops manager": "operations",
  "operations director": "operations",
  "supply chain": "operations",
  logistics: "operations",
  "hr manager": "hr",
  "human resources": "hr",
  recruiter: "hr",
  "people ops": "hr",
  "talent acquisition": "hr",
};

export function getTasksForRole(role: string): TaskItem[] {
  const normalized = role.toLowerCase().trim();

  // Direct match
  if (roleTaskLibrary[normalized]) {
    return roleTaskLibrary[normalized];
  }

  // Alias match
  if (roleAliases[normalized]) {
    return roleTaskLibrary[roleAliases[normalized]];
  }

  // Partial match - check if role contains a known key
  for (const [alias, key] of Object.entries(roleAliases)) {
    if (normalized.includes(alias) || alias.includes(normalized)) {
      return roleTaskLibrary[key];
    }
  }

  // Check category names
  for (const key of Object.keys(roleTaskLibrary)) {
    if (normalized.includes(key)) {
      return roleTaskLibrary[key];
    }
  }

  // Default to operations as a general fallback
  return roleTaskLibrary.operations;
}
