import "server-only";

import { getAdminDb } from "@/lib/firebase-admin";

export interface PublicReview {
    id: string;
    reviewerName: string;
    company?: string;
    rating: number;
    content: string;
    createdAt: string;
}

const REVIEW_TIMEOUT_MS = 5_000;

export async function getApprovedReviews(limit = 12): Promise<PublicReview[]> {
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    try {
        const readPromise = Promise.resolve()
            .then(() =>
                getAdminDb()
                    .collection("reviews")
                    .where("isApproved", "==", true)
                    .orderBy("createdAt", "desc")
                    .limit(limit)
                    .get()
            )
            .then((snapshot) =>
                snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }) as PublicReview)
            )
            .catch(() => [] as PublicReview[]);

        const timeoutPromise = new Promise<PublicReview[]>((resolve) => {
            timeoutId = setTimeout(() => resolve([]), REVIEW_TIMEOUT_MS);
        });

        return await Promise.race([readPromise, timeoutPromise]);
    } catch {
        return [];
    } finally {
        if (timeoutId) clearTimeout(timeoutId);
    }
}
