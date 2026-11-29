"use client";

import ReCAPTCHA from "react-google-recaptcha";

interface CaptchaProps {
    siteKey: string;
    theme: "dark" | "light";
    onChange: (token: string | null) => void;
    className?: string;
}

export function Captcha({ siteKey, theme, onChange, className }: CaptchaProps) {
    return <ReCAPTCHA sitekey={siteKey} theme={theme} onChange={onChange} className={className} />;
}
