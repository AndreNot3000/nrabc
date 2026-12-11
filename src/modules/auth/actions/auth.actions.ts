"use server";

import {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  LoginFormValues,
  RegisterFormValues,
} from "../validation/auth.schema";
import {
  authenticateUser,
  registerUser,
  requestPasswordReset,
} from "../services/auth.service";
import {
  createSessionToken,
  setSessionCookie,
  clearSessionCookie,
  getSessionUser,
  AuthUser,
} from "../services/session.service";

export interface AuthActionResult {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
  user?: AuthUser;
  redirectTo?: string;
}

/**
 * Handles user login and establishes session cookie
 */
export async function loginUserAction(
  values: unknown
): Promise<AuthActionResult> {
  const parsed = loginSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please provide valid login credentials.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const { email, password, rememberMe } = parsed.data;

  const user = await authenticateUser(email, password);

  if (!user) {
    return {
      success: false,
      message: "Invalid email or password. Please check your credentials.",
      errors: {
        email: ["Invalid credentials"],
      },
    };
  }

  // Duration: 14 days if rememberMe, otherwise 1 day
  const duration = rememberMe ? 60 * 60 * 24 * 14 : 60 * 60 * 24;
  const token = createSessionToken(user, duration);
  await setSessionCookie(token);

  // Determine smart redirect based on RBAC role
  let redirectTo = "/portal";
  if (user.role === "SUPER_ADMIN" || user.role === "PASTOR") {
    redirectTo = "/admin";
  }

  return {
    success: true,
    message: `Welcome back, ${user.firstName}!`,
    user,
    redirectTo,
  };
}

/**
 * Handles new member registration and automatic sign-in
 */
export async function registerUserAction(
  values: unknown
): Promise<AuthActionResult> {
  const parsed = registerSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please resolve the errors below to complete your registration.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const data: RegisterFormValues = parsed.data;

  try {
    const user = await registerUser({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      password: data.password,
    });

    const token = createSessionToken(user, 60 * 60 * 24 * 7);
    await setSessionCookie(token);

    return {
      success: true,
      message: `Welcome to the family, ${user.firstName}! Your account has been established.`,
      user,
      redirectTo: "/portal",
    };
  } catch (err: any) {
    return {
      success: false,
      message: err?.message || "Failed to create account. Please try again.",
      errors: {
        email: [err?.message || "Email registration error"],
      },
    };
  }
}

/**
 * Destroys active user session (Logout)
 */
export async function logoutUserAction(): Promise<{ success: boolean; redirectTo: string }> {
  await clearSessionCookie();
  return {
    success: true,
    redirectTo: "/login",
  };
}

/**
 * Requests a password reset link
 */
export async function forgotPasswordAction(
  values: unknown
): Promise<{ success: boolean; message: string; errors?: Record<string, string[]> }> {
  const parsed = forgotPasswordSchema.safeParse(values);

  if (!parsed.success) {
    return {
      success: false,
      message: "Please enter a valid email address.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const res = await requestPasswordReset(parsed.data.email);
  return res;
}

/**
 * Retrieves the currently logged-in user from the active session
 */
export async function getCurrentUserAction(): Promise<AuthUser | null> {
  return await getSessionUser();
}
