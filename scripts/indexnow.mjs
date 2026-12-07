const HOST = "www.wendev.life";
const KEY = "3ac354ceb56f400491cdf7dc2fcd95ed";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const URLS = [
    `https://${HOST}/`,
    `https://${HOST}/about`,
    `https://${HOST}/work`,
    `https://${HOST}/contact`,
    `https://${HOST}/feed.xml`,
];

async function main() {
    const response = await fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify({
            host: HOST,
            key: KEY,
            keyLocation: KEY_LOCATION,
            urlList: URLS,
        }),
    });

    const body = await response.text();
    console.log(`IndexNow responded ${response.status} ${response.statusText}`);
    if (body) console.log(body);
    if (!response.ok) process.exitCode = 1;
}

main().catch((error) => {
    console.error("IndexNow submission failed:", error);
    process.exitCode = 1;
});
