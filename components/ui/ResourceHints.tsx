"use client";

import ReactDOM from "react-dom";

const PRECONNECT_ORIGINS = [
    "https://www.google.com",
    "https://www.gstatic.com",
    "https://firestore.googleapis.com",
    "https://identitytoolkit.googleapis.com",
];

const DNS_PREFETCH_ORIGINS = ["https://firebasestorage.googleapis.com"];

export function ResourceHints() {
    PRECONNECT_ORIGINS.forEach((href) => ReactDOM.preconnect(href));
    DNS_PREFETCH_ORIGINS.forEach((href) => ReactDOM.prefetchDNS(href));

    return null;
}
