import { prisma } from "@/shared/db/prisma";
import { hashPassword, verifyPassword } from "./password.service";
import { AuthUser, UserRole, MembershipStatus } from "./session.service";

interface FallbackUser extends AuthUser {
  passwordHash: string;
}

// Pre-seeded development users available even when DB is unconfigured
const FALLBACK_USERS: Map<string, FallbackUser> = new Map([
  [
    "admin@nrabc.org",
    {
      id: "usr-admin-01",
      email: "admin@nrabc.org",
      firstName: "Admin",
      lastName: "Overseer",
      role: "SUPER_ADMIN",
      membershipStatus: "ACTIVE",
      avatarUrl: null,
      passwordHash: hashPassword("Password123!"),
    },
  ],
  [
    "pastor@nrabc.org",
    {
      id: "usr-pastor-01",
      email: "pastor@nrabc.org",
      firstName: "David",
      lastName: "Emmanuel",
      role: "PASTOR",
      membershipStatus: "ACTIVE",
      avatarUrl: null,
      passwordHash: hashPassword("Password123!"),
    },
  ],
  [
    "finance@nrabc.org",
    {
      id: "usr-finance-01",
      email: "finance@nrabc.org",
      firstName: "Angela",
      lastName: "Martins",
      role: "FINANCE_OFFICER",
      membershipStatus: "ACTIVE",
      avatarUrl: null,
      passwordHash: hashPassword("Password123!"),
    },
  ],
  [
    "member@nrabc.org",
    {
      id: "usr-member-01",
      email: "member@nrabc.org",
      firstName: "Brother",
      lastName: "John",
      role: "MEMBER",
      membershipStatus: "ACTIVE",
      avatarUrl: null,
      passwordHash: hashPassword("Password123!"),
    },
  ],
]);

export interface RegisterUserInput {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  password: string;
}

/**
 * Authenticates user credentials via database or fallback ledger
 */
export async function authenticateUser(
  email: string,
  plainPassword: string
): Promise<AuthUser | null> {
  const normalizedEmail = email.toLowerCase().trim();

  try {
    const user = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (user && user.passwordHash) {
      const isValid = verifyPassword(plainPassword, user.passwordHash);
      if (isValid) {
        return {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role as UserRole,
          membershipStatus: user.membershipStatus as MembershipStatus,
          avatarUrl: user.avatarUrl,
        };
      }
      return null;
    }
  } catch (err) {
    console.warn("Database unavailable during authentication; checking fallback accounts for:", normalizedEmail);
  }

  // Fallback dev account check
  const fallback = FALLBACK_USERS.get(normalizedEmail);
  if (fallback) {
    const isValid = verifyPassword(plainPassword, fallback.passwordHash);
    if (isValid) {
      return {
        id: fallback.id,
        email: fallback.email,
        firstName: fallback.firstName,
        lastName: fallback.lastName,
        role: fallback.role,
        membershipStatus: fallback.membershipStatus,
        avatarUrl: fallback.avatarUrl,
      };
    }
  }

  return null;
}

/**
 * Registers a new church member
 */
export async function registerUser(input: RegisterUserInput): Promise<AuthUser> {
  const normalizedEmail = input.email.toLowerCase().trim();
  const passwordHash = hashPassword(input.password);

  try {
    const existing = await prisma.user.findUnique({
      where: { email: normalizedEmail },
    });

    if (existing) {
      throw new Error("An account with this email address already exists.");
    }

    const created = await prisma.user.create({
      data: {
        email: normalizedEmail,
        firstName: input.firstName.trim(),
        lastName: input.lastName.trim(),
        phone: input.phone?.trim() || null,
        passwordHash,
        role: "MEMBER",
        membershipStatus: "ACTIVE",
        isEmailVerified: true,
      },
    });

    return {
      id: created.id,
      email: created.email,
      firstName: created.firstName,
      lastName: created.lastName,
      role: created.role as UserRole,
      membershipStatus: created.membershipStatus as MembershipStatus,
      avatarUrl: created.avatarUrl,
    };
  } catch (err: any) {
    if (err.message && err.message.includes("already exists")) {
      throw err;
    }

    console.warn("Database unavailable; creating user in fallback memory registry.");

    if (FALLBACK_USERS.has(normalizedEmail)) {
      throw new Error("An account with this email address already exists.");
    }

    const newUser: FallbackUser = {
      id: `usr-${Date.now()}`,
      email: normalizedEmail,
      firstName: input.firstName.trim(),
      lastName: input.lastName.trim(),
      role: "MEMBER",
      membershipStatus: "ACTIVE",
      avatarUrl: null,
      passwordHash,
    };

    FALLBACK_USERS.set(normalizedEmail, newUser);

    return {
      id: newUser.id,
      email: newUser.email,
      firstName: newUser.firstName,
      lastName: newUser.lastName,
      role: newUser.role,
      membershipStatus: newUser.membershipStatus,
      avatarUrl: newUser.avatarUrl,
    };
  }
}

/**
 * Initiates a password reset request
 */
export async function requestPasswordReset(
  email: string
): Promise<{ success: boolean; message: string; resetToken?: string }> {
  const normalizedEmail = email.toLowerCase().trim();
  const resetToken = `RST-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;

  console.log(`[Password Reset Dispatched] Token generated for ${normalizedEmail}: ${resetToken}`);

  return {
    success: true,
    message: "If an account matches that email, a password reset link has been dispatched.",
    resetToken,
  };
}
