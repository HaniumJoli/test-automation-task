let sequence = 0;

export function buildUserData(overrides = {}) {
  sequence += 1;
  const uniqueSuffix = `${Date.now()}${sequence}`;

  return {
    role: "ESS",
    status: "Enabled",
    username: `qa_user_${uniqueSuffix}`,
    password: `Qa@${uniqueSuffix}`,
    employeeSearchTerm: "a",
    ...overrides,
  };
}