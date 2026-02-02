"use client";

import { useState } from "react";
import {
  Button,
  Checkbox,
  FieldError,
  Form,
  Input,
  Label,
  Link,
  Separator,
  TextField,
} from "react-aria-components";
import { Loader2 } from "lucide-react";

// Logo Icon Component
function LogoIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <polyline points="10,17 15,12 10,7" />
      <line x1="15" y1="12" x2="3" y2="12" />
    </svg>
  );
}

// Google Icon Component
function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

// GitHub Icon Component
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

// Eye Icon Component
function EyeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

// Eye Off Icon Component
function EyeOffIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
      <line x1="2" x2="22" y1="2" y2="22" />
    </svg>
  );
}

// Loading Spinner Component
function LoadingSpinner({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

// Check Icon Component
function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20,6 9,17 4,12" />
    </svg>
  );
}

type FormState = "default" | "loading" | "error" | "success";

interface FormErrors {
  email?: string;
  password?: string;
  form?: string;
}

export function LoginForm() {
  const [formState, setFormState] = useState<FormState>("default");
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const validateEmail = (value: string): string | undefined => {
    if (!value) return "Email is required";
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(value)) return "Please enter a valid email address";
    return undefined;
  };

  const validatePassword = (value: string): string | undefined => {
    if (!value) return "Password is required";
    if (value.length < 8) return "Password must be at least 8 characters";
    return undefined;
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (errors.email && validateEmail(value) === undefined) {
      setErrors(prev => ({ ...prev, email: undefined }));
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    if (errors.password && validatePassword(value) === undefined) {
      setErrors(prev => ({ ...prev, password: undefined }));
    }
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});

    // Validate fields
    const emailError = validateEmail(email);
    const passwordError = validatePassword(password);

    if (emailError || passwordError) {
      setErrors({
        email: emailError,
        password: passwordError,
      });
      return;
    }

    setFormState("loading");

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simulate random error for demo
    if (email === "error@example.com") {
      setFormState("error");
      setErrors({ form: "Invalid email or password. Please try again." });
    } else {
      setFormState("success");
      // Reset after showing success
      setTimeout(() => {
        setFormState("default");
        setEmail("");
        setPassword("");
      }, 2000);
    }
  }

  const isLoading = formState === "loading";
  const isSuccess = formState === "success";

  return (
    <div className="min-h-screen flex items-center justify-center bg-stone-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {/* Card Container */}
        <div className="bg-white rounded-xl border border-stone-200 p-8 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="mx-auto h-10 w-10 rounded-lg bg-stone-800 flex items-center justify-center">
              <LogoIcon className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-stone-900">Welcome back</h1>
            <p className="text-sm text-stone-500">Enter your credentials to access your account</p>
          </div>

          {/* Form-level Error */}
          {errors.form && (
            <div 
              role="alert"
              aria-live="polite"
              className="rounded-lg bg-red-50 border border-red-200 p-4 flex items-start gap-3"
            >
              <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-medium text-red-800">Unable to sign in</h3>
                <p className="text-sm text-red-700 mt-1">{errors.form}</p>
              </div>
            </div>
          )}

          {/* Success Message */}
          {isSuccess && (
            <div 
              role="alert"
              aria-live="polite"
              className="rounded-lg bg-green-50 border border-green-200 p-4 flex items-center gap-3"
            >
              <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
              <span className="text-sm font-medium text-green-800">Success! Signing you in...</span>
            </div>
          )}

          {/* Form */}
          <Form 
            onSubmit={handleSubmit}
            className="space-y-5"
            aria-label="Sign in form"
          >
            {/* Email Field */}
            <TextField 
              name="email" 
              type="email" 
              isRequired 
              isDisabled={isLoading || isSuccess}
              className="space-y-1.5"
            >
              <Label className="text-sm font-medium text-stone-700">
                Email address
              </Label>
              <div className="relative">
                <Input
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  autoFocus
                  className={`w-full px-3 py-2.5 bg-white border rounded-lg 
                    text-stone-900 placeholder:text-stone-400
                    focus:outline-none focus:ring-2 focus:ring-stone-100
                    transition-colors duration-200
                    disabled:opacity-50 disabled:cursor-not-allowed
                    ${errors.email 
                      ? "border-red-300 focus:border-red-500 focus:ring-red-100" 
                      : "border-stone-200 focus:border-stone-400"
                    }`}
                  placeholder="you@example.com"
                />
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400 pointer-events-none" />
              </div>
              {errors.email && (
                <div className="text-sm font-medium text-red-600 flex items-center gap-1.5">
                  <AlertCircle className="h-4 w-4" />
                  {errors.email}
                </div>
              )}
            </TextField>

            {/* Password Field */}
            <TextField 
              name="password" 
              type={showPassword ? "text" : "password"}
              isRequired 
              isDisabled={isLoading || isSuccess}
              className="space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium text-stone-700">
                  Password
                </Label>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading || isSuccess}
                  className="text-sm text-stone-500 hover:text-stone-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <>
                      <EyeOffIcon className="h-4 w-4" />
                      Hide
                    </>
                  ) : (
                    <>
                      <EyeIcon className="h-4 w-4" />
                      Show
                    </>
                  )}
                </button>
              </div>
              <div className="relative">
                <Input
                  value={password}
                  onChange={(e) => handlePasswordChange(e.target.value)}
                  className={`w-full px-3 py-2.5 bg-white border rounded-lg 
                    text-stone-900 placeholder:text-stone-400
                    focus:outline-none focus:ring-2 focus:ring-stone-100
                    transition-colors duration-200
                    disabled:opacity-50 disabled:cursor-not-allowed
                    ${errors.password 
                      ? "border-red-300 focus:border-red-500 focus:ring-red-100" 
                      : "border-stone-200 focus:border-stone-400"
                    }`}
                  placeholder="Enter your password"
                />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400 pointer-events-none" />
              </div>
              {errors.password && (
                <div className="text-sm font-medium text-red-600 flex items-center gap-1.5">
                  <AlertCircle className="h-4 w-4" />
                  {errors.password}
                </div>
              )}
            </TextField>

            {/* Remember Me Checkbox */}
            <Checkbox 
              name="remember"
              isDisabled={isLoading || isSuccess}
              className="flex items-center gap-2.5 group cursor-pointer data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed"
            >
              <div className="flex items-center justify-center w-5 h-5 rounded border border-stone-300 
                              bg-white transition-colors duration-200
                              group-data-[selected]:bg-stone-800 group-data-[selected]:border-stone-800
                              group-data-[focus-visible]:ring-2 group-data-[focus-visible]:ring-stone-200">
                <svg 
                  className="w-3.5 h-3.5 text-white opacity-0 group-data-[selected]:opacity-100 transition-opacity" 
                  viewBox="0 0 14 14" 
                  fill="none"
                >
                  <path d="M3 7L6 10L11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <Label className="text-sm text-stone-600 select-none">
                Remember me for 30 days
              </Label>
            </Checkbox>

            {/* Submit Button */}
            <Button
              type="submit"
              isPending={isLoading}
              isDisabled={isLoading || isSuccess}
              className="w-full py-2.5 px-4 bg-stone-800 hover:bg-stone-900 
                         text-white text-sm font-semibold rounded-lg
                         focus:outline-none focus:ring-2 focus:ring-stone-400 focus:ring-offset-2
                         data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed
                         transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]
                         flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <LoadingSpinner className="h-4 w-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : isSuccess ? (
                <>
                  <CheckIcon className="h-4 w-4" />
                  <span>Signed in!</span>
                </>
              ) : (
                <span>Sign in</span>
              )}
            </Button>

            {/* Forgot Password */}
            <div className="text-center">
              <Link
                href="/forgot-password"
                className="text-sm font-medium text-stone-600 hover:text-stone-900 
                           underline-offset-4 hover:underline transition-colors"
              >
                Forgot your password?
              </Link>
            </div>
          </Form>

          {/* Separator */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator className="w-full border-t border-stone-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="bg-white px-4 text-stone-500">Or continue with</span>
            </div>
          </div>

          {/* Social Login Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <Button 
              className="flex items-center justify-center gap-2 py-2.5 px-4 
                         bg-white border border-stone-200 rounded-lg
                         text-stone-700 text-sm font-medium
                         hover:bg-stone-50 hover:border-stone-300
                         focus:outline-none focus:ring-2 focus:ring-stone-200
                         transition-colors duration-200"
            >
              <GoogleIcon className="h-5 w-5" />
              <span>Google</span>
            </Button>

            <Button 
              className="flex items-center justify-center gap-2 py-2.5 px-4 
                         bg-white border border-stone-200 rounded-lg
                         text-stone-700 text-sm font-medium
                         hover:bg-stone-50 hover:border-stone-300
                         focus:outline-none focus:ring-2 focus:ring-stone-200
                         transition-colors duration-200"
            >
              <GithubIcon className="h-5 w-5" />
              <span>GitHub</span>
            </Button>
          </div>
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-sm text-stone-500">
          Don&apos;t have an account?{" "}
          <Link 
            href="/signup"
            className="font-medium text-stone-800 hover:text-stone-900 
                       underline-offset-4 hover:underline transition-colors"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}

// Icons for form fields
function Mail({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function Lock({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  );
}

function AlertCircle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" x2="12" y1="8" y2="12" />
      <line x1="12" x2="12.01" y1="16" y2="16" />
    </svg>
  );
}

function CheckCircle2({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
