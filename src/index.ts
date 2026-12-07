import { findIpaReleases, type GitHubRelease } from "./catalog";

interface AppConfig {
  bundleIdentifier: string;
  category: string;
  developerName: string;
  iconKey: string;
  iconURL: string;
  localizedDescription: string;
  minOSVersion: string;
  name: string;
  repo: string;
  subtitle: string;
  tintColor: string;
}

interface IconConfig {
  key: string;
  url: string;
}

interface AppVersion {
  buildVersion: string;
  date: string;
  downloadURL: string;
  localizedDescription: string;
  marketingVersion: string;
  minOSVersion: string;
  sha256?: string;
  size: number;
  version: string;
}

interface Env {
  GITHUB_TOKEN?: string;
}

const APP_ICON =
  "https://raw.githubusercontent.com/pxx917144686/APP/3.0.9/APP/Resources/AppIcons/AppIcon1024x1024.png";
const BANGUMI_ICON =
  "https://raw.githubusercontent.com/czy0729/Bangumi/master/ios/Bangumi/Images.xcassets/AppIcon.appiconset/ItunesArtwork%402x.png";
const FLUXDO_ICON =
  "https://raw.githubusercontent.com/Lingyan000/fluxdo/main/ios/Runner/Assets.xcassets/AppIcon.appiconset/AppIcon-Light-1024x1024.png";
const HAN1ME_PLUS_ICON =
  "https://raw.githubusercontent.com/1wc10086/Han1mePlus/main/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-1024x1024%401x.png";
const HANA_ICON = "https://raw.githubusercontent.com/celia-sh/Hana/main/Hana/AppIcon.icon/Assets/hana.png";
const JOYCOMIC_ICON = "https://raw.githubusercontent.com/xiaoqi419/JoyComic/main/assets/app.jpg";
const LOVEIWARA_ICON =
  "https://raw.githubusercontent.com/FoxSensei001/LoveIwara/master/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-1024x1024%401x.png";
const MELOX_ICON =
  "https://raw.githubusercontent.com/youshen2/MeloX/main/MeloX/Assets.xcassets/AppIcon.appiconset/AppIcon-1024.png";
const NOVELLA_ICON =
  "https://raw.githubusercontent.com/celia-sh/Novella/main/apps/mobile/assets/Novella.icon/Assets/Novella.png";
const OLIVER_ICON = "https://github.com/Ovler-Young.png";
const ONEANIME_ICON =
  "https://raw.githubusercontent.com/Predidit/oneAnime/main/ios/Runner/Assets.xcassets/AppIcon.appiconset/Icon-App-1024x1024%401x.png";
const PASEO_ICON =
  "https://raw.githubusercontent.com/ovlerfork/paseo/v0.10.3-source-3e8cc098c-prerelease/packages/app/assets/images/icon.png";
const PICACOMIC_ICON =
  "https://raw.githubusercontent.com/ccbkv/PicaComic/4.8.8/ios/Runner/Assets.xcassets/AppIcon.appiconset/AppIcon~ios-marketing.png";
const QYSG_ICON = "https://github.com/autobcb.png";
const LOON_ICON = "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/92/4e/35/924e359d-e682-7b80-372b-920fdb8c6d6c/AppIcon-0-0-1x_U007emarketing-0-8-0-85-220.png/512x512bb.jpg";
const EGERN_ICON = "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/42/12/5d/42125db1-6a4f-de58-cf03-72bf8e2e4354/AppIcon-0-0-1x_U007epad-0-1-85-220.png/512x512bb.jpg";
const SURGE_ICON = "https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/1c/f1/78/1cf1787e-2c50-5a38-390c-6de0bd5d0ef8/AppIconClassic-0-0-1x_U007emarketing-0-7-0-sRGB-85-220.png/512x512bb.jpg";
const ZHIHU_ICON = "https://github.com/Amadeus1P048596.png";

const ICONS: IconConfig[] = [
  { key: "app", url: APP_ICON },
  { key: "bangumi", url: BANGUMI_ICON },
  { key: "fluxdo", url: FLUXDO_ICON },
  { key: "han1me-plus", url: HAN1ME_PLUS_ICON },
  { key: "hana", url: HANA_ICON },
  { key: "joycomic", url: JOYCOMIC_ICON },
  { key: "loveiwara", url: LOVEIWARA_ICON },
  { key: "melox", url: MELOX_ICON },
  { key: "novella", url: NOVELLA_ICON },
  { key: "oliver", url: OLIVER_ICON },
  { key: "oneanime", url: ONEANIME_ICON },
  { key: "paseo", url: PASEO_ICON },
  { key: "picacomic", url: PICACOMIC_ICON },
  { key: "qysg", url: QYSG_ICON },
  { key: "loon", url: LOON_ICON },
  { key: "egern", url: EGERN_ICON },
  { key: "surge", url: SURGE_ICON },
  { key: "zhihu-plus-plus-swift", url: ZHIHU_ICON },
];

const APPS: AppConfig[] = [
  {
    name: "Loon", bundleIdentifier: "com.ruikq.decar", developerName: "Loon Lab Limited",
    iconKey: "loon", iconURL: LOON_ICON, subtitle: "Network toolbox",
    localizedDescription: "Network toolbox for iOS.", tintColor: "#007AFF", category: "utilities",
    repo: "pxx917144686/Surge_iOS", minOSVersion: "15.0",
  },
  {
    name: "Egern", bundleIdentifier: "com.bytecrossing.Egern", developerName: "Byte Crossing",
    iconKey: "egern", iconURL: EGERN_ICON, subtitle: "Network toolbox",
    localizedDescription: "Network toolbox for iOS.", tintColor: "#007AFF", category: "utilities",
    repo: "pxx917144686/Surge_iOS", minOSVersion: "18.0",
  },
  {
    name: "Surge",
    bundleIdentifier: "com.nssurge.inc.surge-ios",
    developerName: "NSSurge Inc.",
    iconKey: "surge",
    iconURL: SURGE_ICON,
    subtitle: "Network toolbox",
    localizedDescription: "Network toolbox for iOS.",
    tintColor: "#007AFF",
    category: "utilities",
    repo: "pxx917144686/Surge_iOS",
    minOSVersion: "17.0",
  },
  {
    name: "APP",
    bundleIdentifier: "com.pxx917144686.App",
    developerName: "pxx917144686",
    iconKey: "app",
    subtitle: "iOS 应用签名工具",
    localizedDescription: "在 iOS 设备上下载和签名 IPA 文件。",
    iconURL: APP_ICON,
    tintColor: "#4274B7",
    category: "utilities",
    repo: "pxx917144686/APP",
    minOSVersion: "16.4",
  },
  {
    name: "Bangumi",
    bundleIdentifier: "tv.bangumi.czy0729",
    developerName: "czy0729",
    iconKey: "bangumi",
    subtitle: "Bangumi 番组计划第三方客户端",
    localizedDescription:
      ":electron: An unofficial https://bgm.tv ui first app client for Android and iOS, built with React Native. 一个无广告、以爱好为驱动、不以盈利为目的、专门做 ACG 的类似豆瓣的追番记录，bgm.tv 第三方客户端。为移动端重新设计，内置大量加强的网页端难以实现的功能，且提供了相当的自定义选项。 目前已适配 iOS / Android。",
    iconURL: BANGUMI_ICON,
    tintColor: "#F09199",
    category: "entertainment",
    repo: "czy0729/Bangumi",
    minOSVersion: "15.1",
  },
  {
    name: "FluxDO",
    bundleIdentifier: "com.github.lingyan000.fluxdo",
    developerName: "Lingyan000",
    iconKey: "fluxdo",
    subtitle: "一个 Linux.do 第三方客户端",
    localizedDescription: "一个 Linux.do 第三方客户端",
    iconURL: FLUXDO_ICON,
    tintColor: "#FFB30C",
    category: "social",
    repo: "Lingyan000/fluxdo",
    minOSVersion: "14.0",
  },
  {
    name: "Han1me+",
    bundleIdentifier: "com.liar.han1mePlus",
    developerName: "1wc10086",
    iconKey: "han1me-plus",
    subtitle: "跨平台 Hanime1 第三方客户端",
    localizedDescription:
      "​一款基于 Flutter & Dart 构建的跨平台 Hanime1 第三方客户端，支持 Android、iOS、macOS 及 Windows。",
    iconURL: HAN1ME_PLUS_ICON,
    tintColor: "#D75078",
    category: "entertainment",
    repo: "1wc10086/Han1mePlus",
    minOSVersion: "13.0",
  },
  {
    name: "Hana",
    bundleIdentifier: "sh.celia.hana",
    developerName: "celia-sh",
    iconKey: "hana",
    subtitle: "Hanime1 第三方客户端",
    localizedDescription: "Hanime1 第三方客户端",
    iconURL: HANA_ICON,
    tintColor: "#D76354",
    category: "entertainment",
    repo: "celia-sh/Hana",
    minOSVersion: "26.0",
  },
  {
    name: "JoyComic",
    bundleIdentifier: "com.example.joycomic",
    developerName: "xiaoqi419",
    iconKey: "joycomic",
    subtitle: "聚合哔咔与禁漫双源的 iOS 漫画阅读器",
    localizedDescription: "",
    iconURL: JOYCOMIC_ICON,
    tintColor: "#F33686",
    category: "books",
    repo: "xiaoqi419/JoyComic",
    minOSVersion: "13.0",
  },
  {
    name: "Love Iwara",
    bundleIdentifier: "m.c.g.a.i-iwara",
    developerName: "FoxSensei001",
    iconKey: "loveiwara",
    subtitle: "unofficial Flutter Iwara client supporting iOS and other platforms",
    localizedDescription: "unofficial Flutter Iwara client supporting iOS and other platforms",
    iconURL: LOVEIWARA_ICON,
    tintColor: "#F89032",
    category: "entertainment",
    repo: "FoxSensei001/LoveIwara",
    minOSVersion: "15.0",
  },
  {
    name: "MeloX",
    bundleIdentifier: "moye.MeloX",
    developerName: "youshen2",
    iconKey: "melox",
    subtitle: "第三方网易云音乐播放器",
    localizedDescription:
      "专为 iOS 原生开发的第三方网易云客户端，使用 SwiftUI 并使用液体玻璃设计规范，参考 Apple Music 的 UI 并提供特色功能。",
    iconURL: MELOX_ICON,
    tintColor: "#F0202A",
    category: "music",
    repo: "youshen2/MeloX",
    minOSVersion: "26.0",
  },
  {
    name: "Novella",
    bundleIdentifier: "sh.celia.novella",
    developerName: "celia-sh",
    iconKey: "novella",
    subtitle: "轻书架第三方客户端",
    localizedDescription: "轻书架第三方客户端",
    iconURL: NOVELLA_ICON,
    tintColor: "#6E8BB7",
    category: "books",
    repo: "celia-sh/Novella",
    minOSVersion: "16.4",
  },
  {
    name: "Oneanime",
    bundleIdentifier: "com.example.oneanime",
    developerName: "Predidit",
    iconKey: "oneanime",
    subtitle: "支持弹幕的 Anime1 第三方客户端",
    localizedDescription:
      "一款简洁清爽无广告的看番软件。 一款带弹幕的 anime1 第三方客户端，界面符合 Material You 规范。",
    iconURL: ONEANIME_ICON,
    tintColor: "#3A9BD8",
    category: "entertainment",
    repo: "Predidit/oneAnime",
    minOSVersion: "12.0",
  },
  {
    name: "Paseo",
    bundleIdentifier: "sh.paseo",
    developerName: "ovlerfork",
    iconKey: "paseo",
    subtitle: "Mobile controller for remote AI coding agents",
    localizedDescription:
      "Control remote AI coding agents from your phone with Paseo. Connect to your development machine to manage coding sessions and review agent activity on the go.",
    iconURL: PASEO_ICON,
    tintColor: "#000000",
    category: "utilities",
    repo: "ovlerfork/paseo",
    minOSVersion: "15.1",
  },
  {
    name: "Pica Comic",
    bundleIdentifier: "com.github.pacalini.picaComic",
    developerName: "ccbkv",
    iconKey: "picacomic",
    subtitle: "A comic app built with Flutter",
    localizedDescription: "A comic app built with Flutter, supporting multiple comic sources.",
    iconURL: PICACOMIC_ICON,
    tintColor: "#F33686",
    category: "books",
    repo: "ccbkv/PicaComic",
    minOSVersion: "12.0",
  },
  {
    name: "轻悦时光",
    bundleIdentifier: "com.autobcb.qysg",
    developerName: "autobcb",
    iconKey: "qysg",
    subtitle: "多平台阅读软件",
    localizedDescription: "轻悦时光发布仓库",
    iconURL: QYSG_ICON,
    tintColor: "#4C9A8B",
    category: "books",
    repo: "autobcb/qysg",
    minOSVersion: "15.0",
  },
  {
    name: "Zhihu++ Swift",
    bundleIdentifier: "com.kangyun1994.zhihu-plus-plus-swift",
    developerName: "kangyun1994",
    iconKey: "zhihu-plus-plus-swift",
    subtitle: "原生 Swift/SwiftUI 知乎客户端",
    localizedDescription:
      "Zhihu++ 原生 Swift/SwiftUI iOS 客户端，基于 zly2006/zhihu-plus-plus，AGPL-3.0-only。",
    iconURL: ZHIHU_ICON,
    tintColor: "#3D79B6",
    category: "social",
    repo: "Amadeus1P048596/zhihu-plus-plus-swift",
    minOSVersion: "16.0",
  },
];

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/") return source(undefined, env.GITHUB_TOKEN);
    if (isProxySourcePath(url.pathname)) return source(url.origin, env.GITHUB_TOKEN);
    if (url.pathname.startsWith("/proxy/icon/")) return proxyIcon(request, url.pathname);
    if (url.pathname.startsWith("/proxy/")) return proxyDownload(request, url.pathname);

    return json({ error: "Not found" }, 404, 0);
  },
};

async function source(proxyOrigin?: string, githubToken?: string): Promise<Response> {
  try {
    const releaseRequests = new Map<string, Promise<GitHubRelease[]>>();
    const appResults = await Promise.allSettled(
      APPS.map((app) => toApp(app, releaseRequests, proxyOrigin, githubToken)),
    );
    const apps = appResults.flatMap((result) => (result.status === "fulfilled" ? [result.value] : []));

    if (apps.length === 0) {
      const failure = appResults.find((result) => result.status === "rejected");
      throw failure?.reason ?? new Error("No configured app sources could be loaded");
    }

    const sourceIconURL = proxyOrigin
      ? createProxyIconURL(proxyOrigin, "oliver")
      : OLIVER_ICON;

    return json(
      {
        name: "Oliver's Apps Pick",
        subtitle: "Curated unsigned IPA releases",
        description: "Oliver的Apps Pick",
        iconURL: sourceIconURL,
        headerURL: sourceIconURL,
        website: "https://github.com/Ovler-Young/apps-pick",
        tintColor: "#F09199",
        featuredApps: apps.map((app) => app.bundleIdentifier),
        apps,
        news: [],
      },
      200,
      0,
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return json({ error: message }, 502, 0);
  }
}

async function toApp(app: AppConfig, releaseRequests: Map<string, Promise<GitHubRelease[]>>, proxyOrigin?: string, githubToken?: string) {
  return {
    name: app.name,
    bundleIdentifier: app.bundleIdentifier,
    developerName: app.developerName,
    subtitle: app.subtitle,
    localizedDescription: app.localizedDescription,
    iconURL: proxyOrigin
      ? createProxyIconURL(proxyOrigin, app.iconKey)
      : app.iconURL,
    tintColor: app.tintColor,
    category: app.category,
    versions: await getVersions(app, releaseRequests, proxyOrigin, githubToken),
  };
}

async function getVersions(
  app: AppConfig,
  releaseRequests: Map<string, Promise<GitHubRelease[]>>,
  proxyOrigin?: string,
  githubToken?: string,
): Promise<AppVersion[]> {
  let request = releaseRequests.get(app.repo);
  if (!request) {
    request = fetchJSON<GitHubRelease[]>(`https://api.github.com/repos/${app.repo}/releases?per_page=30`, githubToken);
    releaseRequests.set(app.repo, request);
  }
  const releases = await request;
  let ipaReleases;
  if (app.repo === "pxx917144686/Surge_iOS") {
    const prefix = app.name.toLowerCase();
    const candidates = releases
      .filter((release) => !release.draft && !release.prerelease && new RegExp(`^${prefix}(?:[_.(-]|$)`, "i").test(release.tag_name))
      .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));
    ipaReleases = [];
    for (const release of candidates) {
      const assetPattern = app.name === "Surge" ? /^(?:surge[._-]|com\.nssurge\.inc\.surge-ios)/i : new RegExp(`^${prefix}[._-]`, "i");
      const assets = release.assets.filter((asset) => assetPattern.test(asset.name) && /\.ipa$/i.test(asset.name))
        .sort((a, b) => b.name.localeCompare(a.name, undefined, { numeric: true }));
      const ipa = assets.find((asset) => /\d+(?:\.\d+){1,3}/.test(asset.name));
      if (!ipa) continue;
      const version = release.tag_name.match(/\d+(?:\.\d+){1,3}/)?.[0] ?? ipa.name.match(/\d+(?:\.\d+){1,3}/)![0];
      ipaReleases.push({ ipa, release, version, shaFile: release.assets.find((asset) => asset.name === `${ipa.name}.sha256`) });
      break;
    }
  } else {
    ipaReleases = findIpaReleases(releases);
  }

  if (ipaReleases.length === 0) {
    throw new Error(`No IPA releases found for ${app.repo}`);
  }

  return Promise.all(
    ipaReleases.map(async ({ ipa, release, shaFile, version }) => ({
      version,
      buildVersion: "1",
      marketingVersion: version,
      date: release.published_at,
      localizedDescription: `Release ${version} from ${app.repo}.`,
      downloadURL: proxyOrigin
        ? createProxyURL(proxyOrigin, ipa.browser_download_url)
        : ipa.browser_download_url,
      size: ipa.size,
      sha256: getDigest(ipa.digest) ?? (shaFile ? await fetchSHA256(shaFile.browser_download_url) : undefined),
      minOSVersion: app.minOSVersion,
    })),
  );
}

export function createProxyURL(origin: string, githubDownloadURL: string): string {
  const downloadURL = new URL(githubDownloadURL);
  return `${origin}/proxy${downloadURL.pathname}`;
}

export function createProxyIconURL(origin: string, iconKey: string): string {
  return `${origin}/proxy/icon/${iconKey}`;
}

export function isProxySourcePath(pathname: string): boolean {
  return pathname === "/proxy" || pathname === "/proxy/";
}

function proxyDownload(request: Request, pathname: string): Promise<Response> {
  const target = getProxyTarget(pathname);
  if (!target) return Promise.resolve(json({ error: "Not found" }, 404, 0));

  if (request.method !== "GET" && request.method !== "HEAD") {
    return Promise.resolve(json({ error: "Method not allowed" }, 405, 0));
  }

  return fetchUpstream(request, target);
}

function proxyIcon(request: Request, pathname: string): Promise<Response> {
  const target = getProxyIconTarget(pathname);
  if (!target) return Promise.resolve(json({ error: "Not found" }, 404, 0));

  if (request.method !== "GET" && request.method !== "HEAD") {
    return Promise.resolve(json({ error: "Method not allowed" }, 405, 0));
  }

  return fetchUpstream(request, target);
}

export function getProxyTarget(pathname: string): URL | undefined {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length !== 7) return undefined;

  const [proxy, owner, repository, releases, download, tag, asset] = segments;
  const repo = `${owner}/${repository}`;

  if (
    proxy !== "proxy" ||
    releases !== "releases" ||
    download !== "download" ||
    !APPS.some((app) => app.repo === repo) ||
    !/\.ipa(?:\.sha256)?$/i.test(asset)
  ) {
    return undefined;
  }

  return new URL(`https://github.com/${owner}/${repository}/releases/download/${tag}/${asset}`);
}

export function getProxyIconTarget(pathname: string): URL | undefined {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length !== 3 || segments[0] !== "proxy" || segments[1] !== "icon") {
    return undefined;
  }

  const icon = ICONS.find((candidate) => candidate.key === segments[2]);
  return icon ? new URL(icon.url) : undefined;
}

async function fetchUpstream(request: Request, target: URL): Promise<Response> {
  const headers = new Headers({ "User-Agent": "oliver-apps-pick-worker" });
  const range = request.headers.get("range");

  if (range) headers.set("range", range);

  const upstream = await fetch(target, {
    method: request.method,
    headers,
    redirect: "follow",
  });
  const responseHeaders = new Headers(upstream.headers);
  responseHeaders.set("access-control-allow-origin", "*");

  return new Response(upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });
}

function getDigest(digest: string | null | undefined): string | undefined {
  const hash = digest?.match(/^sha256:([a-f0-9]{64})$/i)?.[1];
  return hash?.toLowerCase();
}

async function fetchJSON<T>(url: string, githubToken?: string): Promise<T> {
  const cache = caches.default;
  const cacheKey = new Request(url);
  const cached = await cache.match(cacheKey);

  if (cached) return cached.json() as Promise<T>;

  const requestHeaders = new Headers({
    Accept: "application/vnd.github+json",
    "User-Agent": "oliver-apps-pick-worker",
  });

  if (githubToken) requestHeaders.set("Authorization", `Bearer ${githubToken}`);

  const response = await fetch(cacheKey, {
    headers: requestHeaders,
    cf: {
      cacheEverything: true,
      cacheTtl: 900,
    },
  });

  if (!response.ok) throw new Error(`GitHub API failed: ${response.status}`);

  const headers = new Headers(response.headers);
  headers.set("cache-control", "public, max-age=900");
  const cacheable = new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });

  await cache.put(cacheKey, cacheable.clone());
  return cacheable.json() as Promise<T>;
}

async function fetchSHA256(url: string): Promise<string> {
  const response = await fetch(url);

  if (!response.ok) throw new Error(`SHA256 download failed: ${response.status}`);

  const hash = (await response.text()).match(/[a-f0-9]{64}/i)?.[0];
  if (!hash) throw new Error("Invalid SHA256 file");

  return hash.toLowerCase();
}

function json(data: unknown, status = 200, maxAge = 900): Response {
  return new Response(JSON.stringify(data, null, 2), {
    status,
    headers: {
      "access-control-allow-origin": "*",
      "cache-control": maxAge > 0 ? `public, max-age=${maxAge}` : "no-store",
      "content-type": "application/json; charset=utf-8",
    },
  });
}
