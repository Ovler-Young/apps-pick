import { afterEach, describe, expect, it, vi } from "vitest";

import worker from "../src/index";

const releases = [
  {
    name: "1.0.0",
    tag_name: "1.0.0",
    draft: false,
    prerelease: false,
    published_at: "2026-07-16T00:00:00Z",
    assets: [
      {
        name: "app.ipa",
        browser_download_url: "https://github.com/example/app/releases/download/1.0.0/app.ipa",
        size: 123,
        digest: "sha256:aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      },
    ],
  },
];

function mockGitHubReleases(responseForRepo: (url: string) => Response) {
  vi.stubGlobal("caches", {
    default: {
      match: vi.fn().mockResolvedValue(undefined),
      put: vi.fn().mockResolvedValue(undefined),
    },
  });
  const fetch = vi.fn((input: Request | string) =>
    Promise.resolve(responseForRepo(input instanceof Request ? input.url : input)),
  );
  vi.stubGlobal("fetch", fetch);

  return fetch;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("source endpoint", () => {
  it("returns the available apps when one configured source fails", async () => {
    mockGitHubReleases((url) =>
      url.includes("czy0729/Bangumi")
        ? new Response("Unavailable", { status: 503 })
        : Response.json(releases),
    );

    const response = await worker.fetch(new Request("https://apps-pick.example/"), {});
    const source = (await response.json()) as {
      apps: { bundleIdentifier: string }[];
      featuredApps: string[];
    };

    expect(response.status).toBe(200);
    expect(source.apps).toHaveLength(13);
    expect(source.apps.map((app) => app.bundleIdentifier)).not.toContain("tv.bangumi.czy0729");
    expect(source.featuredApps).toEqual(source.apps.map((app) => app.bundleIdentifier));
  });

  it("selects the newest Surge IPA by publication date", async () => {
    const surgeRelease = (tag: string, date: string, asset: string) => ({
      ...releases[0], name: tag, tag_name: tag, published_at: date,
      assets: [{ ...releases[0].assets[0], name: asset, browser_download_url: `https://github.com/pxx917144686/Surge_iOS/releases/download/${tag}/${asset}` }],
    });
    const fetch = mockGitHubReleases((url) => Response.json(url.includes("pxx917144686/Surge_iOS") ? [
      surgeRelease("surge_5.22.1", "2026-09-14T00:00:00Z", "com.nssurge.inc.surge-ios-5.22.1.ipa"),
      surgeRelease("Egern-2.22.0", "2026-11-21T00:00:00Z", "com.bytecrossing.Egern-2.21.0_798_patched.ipa"),
      { ...surgeRelease("loon", "2026-10-02T00:00:00Z", "Loon_3.5.1.ipa"), assets: [
        { ...releases[0].assets[0], name: "Loon_3.5.1.ipa", browser_download_url: "https://github.com/pxx917144686/Surge_iOS/releases/download/loon/Loon_3.5.1.ipa" },
        { ...releases[0].assets[0], name: "Loon_3.5.2.ipa", browser_download_url: "https://github.com/pxx917144686/Surge_iOS/releases/download/loon/Loon_3.5.2.ipa" },
      ] },
      surgeRelease("Surge_6.100.0", "2026-11-14T00:00:00Z", "Surge_6.100.0.ipa"),
      surgeRelease("Surge_ios_6.0.1", "2026-11-20T00:00:00Z", "Surge_6.0.1._.ipa"),
    ] : releases));
    const response = await worker.fetch(new Request("https://apps-pick.example/"), {});
    const source = await response.json() as { apps: { bundleIdentifier: string; versions: { version: string; downloadURL: string }[] }[] };
    const surge = source.apps.find((app) => app.bundleIdentifier === "com.nssurge.inc.surge-ios");
    expect(surge?.versions).toHaveLength(1);
    expect(surge?.versions[0].version).toBe("6.0.1");
    expect(surge?.versions[0].downloadURL).toContain("Surge_6.0.1._.ipa");
    expect(source.apps.find((app) => app.bundleIdentifier === "com.ruikq.decar")?.versions[0].version).toBe("3.5.2");
    expect(source.apps.find((app) => app.bundleIdentifier === "com.bytecrossing.Egern")?.versions[0].version).toBe("2.21.0");
    expect(fetch.mock.calls.filter(([input]) => (input instanceof Request ? input.url : input).includes("pxx917144686/Surge_iOS"))).toHaveLength(1);
  });

  it("loads later pages of the mixed repository", async () => {
    const filler = { ...releases[0], tag_name: "unrelated" };
    const fetch = mockGitHubReleases((url) => {
      if (!url.includes("pxx917144686/Surge_iOS")) return Response.json(releases);
      if (new URL(url).searchParams.get("page") === "1") return Response.json(Array(100).fill(filler));
      return Response.json([{ ...filler, tag_name: "Surge_5.22.0", assets: [{
        ...releases[0].assets[0], name: "Surge.5_5.23.0_patched.ipa",
        browser_download_url: "https://github.com/pxx917144686/Surge_iOS/releases/download/Surge_5.22.0/Surge.5_5.23.0_patched.ipa",
      }] }]);
    });
    const response = await worker.fetch(new Request("https://apps-pick.example/"), {});
    const source = await response.json() as { apps: { bundleIdentifier: string; versions: { version: string }[] }[] };
    expect(source.apps.find((app) => app.bundleIdentifier === "com.nssurge.inc.surge-ios")?.versions[0].version).toBe("5.23.0");
    expect(fetch.mock.calls.filter(([input]) => (input instanceof Request ? input.url : input).includes("pxx917144686/Surge_iOS"))).toHaveLength(2);
  });

  it("returns 502 when no configured source can be loaded", async () => {
    mockGitHubReleases(() => new Response("Unavailable", { status: 503 }));

    const response = await worker.fetch(new Request("https://apps-pick.example/"), {});

    expect(response.status).toBe(502);
  });

  it("authenticates GitHub Releases API requests when a token is configured", async () => {
    const fetch = mockGitHubReleases(() => Response.json(releases));

    const response = await worker.fetch(new Request("https://apps-pick.example/"), {
      GITHUB_TOKEN: "test-token",
    });

    expect(response.status).toBe(200);
    expect(await response.text()).not.toContain("test-token");
    expect(fetch).toHaveBeenCalledTimes(15);
    for (const [, init] of fetch.mock.calls) {
      expect(new Headers(init?.headers).get("Authorization")).toBe("Bearer test-token");
    }
  });
});
