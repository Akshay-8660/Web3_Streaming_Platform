import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Lock,
  Mail,
  Smartphone,
  ArrowRight,
  QrCode,
  CheckCircle,
} from "lucide-react";
import * as OTPAuth from "otpauth";

export const Login = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState<"creds" | "setup-mfa" | "verify-mfa">(
    "creds"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");

  // 🔐 Fixed demo secret (Base32)
  const SECRET = "JBSWY3DPEHPK3PXP";

  // Build TOTP instance
  const totp = new OTPAuth.TOTP({
    issuer: "StreamChain",
    label: email || "DemoUser",
    algorithm: "SHA1",
    digits: 6,
    period: 30,
    secret: OTPAuth.Secret.fromBase32(SECRET),
  });

  // QR Code for Authenticator apps
  const QR_CODE_URL = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
    totp.toString()
  )}`;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      setStep("setup-mfa");
    }
  };

  const handleSetupComplete = () => {
    setStep("verify-mfa");
  };

  const handleMFAVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const isValid = totp.validate({
      token: otp,
      window: 1, // allow ±30s time drift
    });

    if (isValid !== null) {
      navigate("/home");
    } else {
      setError("Invalid authentication code. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <div className="bg-brand-panel w-full max-w-md p-8 rounded-2xl border border-gray-800 shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-brand-orange mb-2">
            StreamChain
          </h1>
          <p className="text-gray-400">Web3 Video Platform</p>
        </div>

        {/* STEP 1: LOGIN */}
        {step === "creds" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-500 mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black border border-gray-700 rounded-lg py-3 pl-10 text-white focus:border-brand-orange focus:outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-500 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black border border-gray-700 rounded-lg py-3 pl-10 text-white focus:border-brand-orange focus:outline-none"
                  required
                />
              </div>
            </div>

            <button className="w-full bg-brand-orange hover:bg-brand-hover text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2">
              Continue <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* STEP 2: SETUP MFA */}
        {step === "setup-mfa" && (
          <div className="space-y-6 text-center">
            <div className="w-16 h-16 bg-brand-orange/20 text-brand-orange rounded-full flex items-center justify-center mx-auto">
              <QrCode className="w-8 h-8" />
            </div>

            <h2 className="text-xl font-bold">Setup Authenticator</h2>
            <p className="text-sm text-gray-400">
              Scan this QR code using Google Authenticator or Authy.
            </p>

            <div className="flex justify-center">
              <div className="p-2 bg-white rounded-xl">
                <img src={QR_CODE_URL} className="w-40 h-40" />
              </div>
            </div>

            <button
              onClick={handleSetupComplete}
              className="w-full bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <CheckCircle className="w-4 h-4" /> I've Scanned It
            </button>
          </div>
        )}

        {/* STEP 3: VERIFY MFA */}
        {step === "verify-mfa" && (
          <form onSubmit={handleMFAVerify} className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-orange/20 text-brand-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-8 h-8" />
              </div>

              <h2 className="text-xl font-bold">Two-Factor Verification</h2>
              <p className="text-sm text-gray-500">
                Enter the 6-digit code from your authenticator app
              </p>
            </div>

            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              maxLength={6}
              className="w-full bg-black border border-gray-700 rounded-lg py-3 text-center text-2xl tracking-widest font-mono text-white focus:border-brand-orange focus:outline-none"
              placeholder="000000"
              autoFocus
            />

            {error && (
              <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <button className="w-full bg-brand-orange hover:bg-brand-hover text-white font-bold py-3 rounded-lg">
              Verify & Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
