import "server-only";

import { DEFAULT_CONTENT, type SiteContent } from "@/lib/default-content";
import { getAdminDb } from "@/lib/firebase-admin";

const DOC_PATH = "config/site";

export async function getSiteContent(): Promise<SiteContent> {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    try {
        const readPromise = Promise.resolve()
            .then(() => getAdminDb().doc(DOC_PATH).get())
            .catch(() => null);
        const timeoutPromise = new Promise<null>((resolve) => {
            timeoutId = setTimeout(() => resolve(null), 2_000);
        });
        const snapshot = await Promise.race([readPromise, timeoutPromise]);

        if (snapshot?.exists) {
            return { ...DEFAULT_CONTENT, ...snapshot.data() } as SiteContent;
        }
    } catch {
        if (process.env.NODE_ENV !== "production") {
            console.warn("Site content could not be loaded; using defaults.");
        }
    } finally {
        if (timeoutId) clearTimeout(timeoutId);
    }

    return DEFAULT_CONTENT;
}

export { DOC_PATH };
