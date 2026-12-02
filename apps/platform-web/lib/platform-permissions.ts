import {
  DEVELOPER_TOKEN_SCOPES,
  type DeveloperTokenScope,
  type PlatformOrganizationRole,
} from "@curve-ai/platform-client";

export { DEVELOPER_TOKEN_SCOPES };
export type { PlatformOrganizationRole };

export const DEPLOYMENT_TOKEN_SCOPES: readonly DeveloperTokenScope[] = [
  "agent.read",
  "agent.write",
  "deployment.read",
  "deployment.write",
  "installation.read",
  "installation.write",
];

// The only scopes an agent token can hold. The Platform API enforces the same list.
export const AGENT_TOKEN_SCOPES: readonly DeveloperTokenScope[] = [
  "agent.read",
  "deployment.read",
  "deployment.write",
];

// How long a new developer token lasts: days (or "never") mapped to the label
// the form shows. The keys are the only values the server action accepts.
export const TOKEN_EXPIRY_CHOICES = {
  "1": "1 day",
  "7": "7 days",
  "30": "30 days",
  "90": "90 days",
  never: "Never",
} as const;
export type TokenExpiryChoice = keyof typeof TOKEN_EXPIRY_CHOICES;
// Organization tokens are for an agent's first push, so they expire quickly.
// Agent tokens live in CI and are rotated.
export const DEFAULT_ORGANIZATION_TOKEN_EXPIRY: TokenExpiryChoice = "1";
export const DEFAULT_AGENT_TOKEN_EXPIRY: TokenExpiryChoice = "90";

export function canManageDeveloperTokens(
  role: PlatformOrganizationRole,
): boolean {
  return role === "owner" || role === "admin";
}

export function canManageOrganizationMembers(
  role: PlatformOrganizationRole,
): boolean {
  return role === "owner";
}

export function canChangeDeployments(role: PlatformOrganizationRole): boolean {
  return role !== "viewer";
}

export function canViewInstallations(role: PlatformOrganizationRole): boolean {
  return role !== "viewer";
}

export function allowedDeveloperTokenScopes(
  role: PlatformOrganizationRole,
): readonly DeveloperTokenScope[] {
  if (role === "owner") return DEVELOPER_TOKEN_SCOPES;
  if (role === "admin") {
    return DEVELOPER_TOKEN_SCOPES.filter(
      (scope) => scope !== "organization.admin",
    );
  }
  return [];
}
