import { cp, mkdir, rm, writeFile } from "node:fs/promises";

const outputDirectory = ".open-next";
const assetsDirectory = `${outputDirectory}/assets`;

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(assetsDirectory, { recursive: true });
await cp("out", assetsDirectory, { recursive: true });

const worker = `
const securityHeaders = {
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "SAMEORIGIN",
};

function secure(response) {
  const headers = new Headers(response.headers);
  for (const [name, value] of Object.entries(securityHeaders)) {
    headers.set(name, value);
  }
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    let response = await env.ASSETS.fetch(request);

    if (response.status === 404 && !url.pathname.split("/").pop().includes(".")) {
      const fallbackUrl = new URL("/index.html", url);
      response = await env.ASSETS.fetch(new Request(fallbackUrl, { method: "GET", headers: request.headers }));
    }

    return secure(response);
  },
};
`;

await writeFile(`${outputDirectory}/worker.js`, worker.trimStart());
