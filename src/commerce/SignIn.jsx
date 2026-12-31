import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Mail,
  KeyRound,
  Check,
  LoaderCircle,
} from "lucide-react";
import { createAccountApi, validatePasswords } from "./account";
import { post } from "./store";
import "./signin.css";

const api = createAccountApi(post, location.origin + "/admin");
const titles = {
  login: "Sign In",
  link: "Sign in by email",
  sent: "Check your email",
  reset: "Reset password",
  check: "Check your email",
  code: "Enter your code",
  change: "Change password",
  new: "Choose a password",
  done: "Password saved",
};
function Secret({ label, name, newPassword = false, onReset }) {
  const [visible, show] = useState(false);
  return (
    <div className="sa-field">
      <div className="sa-label">
        <label htmlFor={name}>{label}</label>
        {onReset && (
          <button type="button" className="sa-reset" onClick={onReset}>
            Forgot password?
          </button>
        )}
      </div>
      <div className="sa-secret">
        <input
          id={name}
          name={name}
          required
          type={visible ? "text" : "password"}
          minLength={newPassword ? 12 : undefined}
          maxLength={newPassword ? 128 : undefined}
          autoComplete={newPassword ? "new-password" : "current-password"}
        />
        <button
          type="button"
          aria-label={(visible ? "Hide " : "Show ") + label.toLowerCase()}
          aria-pressed={visible}
          onClick={() => show(!visible)}
        >
          {visible ? <EyeOff /> : <Eye />}
        </button>
      </div>
    </div>
  );
}

export default function SignIn({
  session,
  callback = {},
  onSignIn,
  onBack,
  onChanged,
}) {
  const [step, setStep] = useState(
    callback.recovery ? "new" : session ? "change" : "login",
  );
  const [email, setEmail] = useState("");
  const [busy, lock] = useState(false);
  const [error, report] = useState(callback.error || "");
  const [remaining, count] = useState(0);
  const proof = useRef(callback.recovery);
  const heading = useRef();
  const moving = useRef(false);
  useEffect(() => {
    if (moving.current) heading.current?.focus();
  }, [step]);
  useEffect(() => {
    if (!remaining) return;
    const timer = setTimeout(() => count((t) => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [remaining]);
  const go = (next) => {
    report("");
    moving.current = true;
    setStep(next);
  };
  const login = step === "login";
  const entry = ["login", "link", "reset"].includes(step);
  const checking = step === "check" || step === "sent";
  const recovering = ["reset", "change", "check"].includes(step);
  const address = email.trim();
  function exit() {
    proof.current = undefined;
    if (session) onBack();
    else go("login");
  }
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const password = data.get("password");
    lock(true);
    report("");
    try {
      if (login) {
        const result = await api.password(address, password);
        if (!result?.access_token)
          throw Error("Sign-in could not be confirmed.");
        onSignIn(result.access_token);
      } else if (step === "new") {
        const issue = validatePasswords(password, data.get("confirm"));
        if (issue) throw Error(issue);
        const result = await api.update(proof.current, password);
        if (!result?.id) throw Error("Password update could not be confirmed.");
        proof.current = undefined;
        setEmail(result.email || address);
        onChanged();
        go("done");
      } else if (step === "code") {
        const result = await api.verify(address, data.get("code"));
        if (!result?.access_token)
          throw Error("Request a fresh recovery code.");
        proof.current = result.access_token;
        go("new");
      } else {
        if (remaining) return;
        let recipient = address;
        if (session) {
          const account = await api.current(session);
          if (!account?.email)
            throw Error("Sign in again to change your password.");
          recipient = account.email;
          setEmail(recipient);
        }
        if (recovering) await api.recover(recipient);
        else await api.link(recipient);
        count(60);
        go(recovering ? "check" : "sent");
      }
    } catch (e) {
      report(
        e.message === "Invalid login credentials"
          ? "Check your email and password, or sign in by email."
          : e.message,
      );
    } finally {
      lock(false);
    }
  }
  const button = {
    login: "Sign In",
    link: "Send sign-in link",
    reset: "Send reset email",
    change: "Send verification email",
    code: "Verify code",
    new: "Save password",
    check: "Resend email",
    sent: "Resend email",
  }[step];
  const cooldown =
    remaining > 0 &&
    (checking || step === "link" || step === "reset" || step === "change");
  return (
    <main className="sa-shell">
      <div className="sa-layout">
        <picture className="sa-art" aria-hidden="true">
          <source
            media="(max-width: 760px)"
            srcSet="/assets/signal/fibre-small.webp"
          />
          <img
            src="/assets/signal/fibre.webp"
            width="920"
            height="1150"
            alt=""
          />
        </picture>
        <section className="sa-pane" aria-labelledby="sign-title">
          <a className="sa-logo" href="/" aria-label="Scantop home">
            <img
              src="/assets/brand/scantop-logo.png"
              alt="Scantop IT Solutions"
            />
          </a>
          {step === "done" && (
            <span className="sa-icon">
              <Check />
            </span>
          )}
          {checking && (
            <span className="sa-icon">
              <Mail />
            </span>
          )}
          <h1 id="sign-title" ref={heading} tabIndex={-1}>
            {titles[step]}
          </h1>
          {step === "link" && (
            <p>Use a one-time link to open your workspace.</p>
          )}
          {step === "reset" && (
            <p>Enter your account email to verify it and choose a password.</p>
          )}
          {step === "change" && (
            <p>
              We’ll send a verification email to your signed-in address before
              you choose a new password.
            </p>
          )}
          {step === "new" && (
            <p>
              Use at least 12 characters and a password unique to this account.
            </p>
          )}
          {checking && (
            <p>
              If <strong>{address}</strong> is eligible, open the{" "}
              {step === "check" ? "password reset" : "sign-in"} link in your
              email. Check your spam folder too.
            </p>
          )}
          {step === "code" && (
            <p>
              Enter the recovery code sent to <strong>{address}</strong>.
            </p>
          )}
          {step === "done" && (
            <p>Sign in with your new password to continue.</p>
          )}
          {step === "done" ? (
            <button className="sa-main" onClick={exit}>
              Back to sign in
            </button>
          ) : (
            <form onSubmit={submit} key={step}>
              <fieldset disabled={busy}>
                {entry && (
                  <div className="sa-field">
                    <label htmlFor="sa-email">Email address</label>
                    <input
                      id="sa-email"
                      type="email"
                      autoComplete="username"
                      name="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="you@company.com"
                      maxLength={254}
                    />
                  </div>
                )}
                {login && (
                  <Secret
                    name="password"
                    label="Password"
                    onReset={() => go("reset")}
                  />
                )}
                {step === "new" && (
                  <>
                    <Secret name="password" label="New password" newPassword />
                    <Secret
                      name="confirm"
                      label="Confirm password"
                      newPassword
                    />
                  </>
                )}
                {step === "code" && (
                  <div className="sa-field">
                    <label htmlFor="sa-code">Email code</label>
                    <input
                      id="sa-code"
                      inputMode="numeric"
                      pattern="[0-9]{6,10}"
                      name="code"
                      autoComplete="one-time-code"
                      required
                    />
                  </div>
                )}
                {error && <p role="alert">{error}</p>}
                {step === "check" && (
                  <button
                    type="button"
                    className="sa-quiet"
                    onClick={() => go("code")}
                  >
                    <KeyRound />I received a code
                  </button>
                )}
                <button
                  disabled={cooldown}
                  className={checking ? "sa-quiet" : "sa-main"}
                  type="submit"
                >
                  {busy ? (
                    <>
                      <LoaderCircle className="motion-safe:animate-spin" />
                      Please wait…
                    </>
                  ) : cooldown ? (
                    "Resend in " + remaining + "s"
                  ) : (
                    button
                  )}
                </button>
                {login ? (
                  <>
                    <button
                      className="sa-quiet sa-email-link"
                      type="button"
                      onClick={() => go("link")}
                    >
                      <Mail />
                      Sign in by email
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="sa-back"
                    onClick={() => (step === "code" ? go("check") : exit())}
                  >
                    <ArrowLeft />
                    {step === "code"
                      ? "Back"
                      : session
                        ? "Back to workspace"
                        : "Back to sign in"}
                  </button>
                )}
              </fieldset>
            </form>
          )}
        </section>
      </div>
      <footer>
        <a href="/">Back to Scantop</a>
        <a href="/privacy">Privacy notice</a>
      </footer>
    </main>
  );
}
