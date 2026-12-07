export interface GitHubAsset {
  browser_download_url: string;
  digest?: string | null;
  name: string;
  size: number;
}

export interface GitHubRelease {
  assets: GitHubAsset[];
  draft: boolean;
  name: string | null;
  prerelease: boolean;
  published_at: string;
  tag_name: string;
}

export interface IpaRelease {
  ipa: GitHubAsset;
  release: GitHubRelease;
  shaFile?: GitHubAsset;
  version: string;
}

export function findIpaReleases(
  releases: GitHubRelease[],
  maxVersions = 5,
): IpaRelease[] {
  const ipaReleases: IpaRelease[] = [];

  for (const release of releases) {
    if (release.draft || release.prerelease) continue;

    const ipa = release.assets.find((asset) => /\.ipa$/i.test(asset.name));
    const version = findVersion(release);

    if (!ipa || !version) continue;

    ipaReleases.push({
      ipa,
      release,
      shaFile: release.assets.find((asset) => /\.ipa\.sha256$/i.test(asset.name)),
      version,
    });

    if (ipaReleases.length === maxVersions) break;
  }

  return ipaReleases;
}

function findVersion(release: GitHubRelease): string | undefined {
  const versionPattern = /\d+(?:\.\d+){1,3}/;

  return release.name?.match(versionPattern)?.[0] ?? release.tag_name.match(versionPattern)?.[0];
}

export function findMixedRepoIpa(releases: GitHubRelease[], app: string): IpaRelease[] {
  const tagPattern = new RegExp(`^${app}(?:[_.(-]|$)`, "i");
  const assetPattern = app === "Surge"
    ? /^(?:surge[._-]|com\.nssurge\.inc\.surge-ios)/i
    : app === "Egern" ? /^(?:egern[._-]|com\.bytecrossing\.egern[._-])/i
    : /^loon[._-]/i;
  const candidates = releases
    .filter((release) => !release.draft && !release.prerelease && tagPattern.test(release.tag_name))
    .sort((a, b) => Date.parse(b.published_at) - Date.parse(a.published_at));

  for (const release of candidates) {
    const assets = release.assets.flatMap((ipa) => {
      if (!assetPattern.test(ipa.name) || !/\.ipa$/i.test(ipa.name)) return [];
      const match = ipa.name.match(/\d+(?:\.\d+){1,3}/);
      if (!match) return [];
      const suffix = ipa.name.slice(match.index! + match[0].length);
      const build = Number(suffix.match(/^[._-](?:TF)?(\d+)(?:[._-]|$)/i)?.[1] ?? 0);
      return [{ ipa, version: match[0], build }];
    });
    assets.sort((a, b) => b.version.localeCompare(a.version, undefined, { numeric: true }) || b.build - a.build);
    const selected = assets[0];
    if (selected) return [{ ...selected, release, shaFile: release.assets.find((asset) => asset.name === `${selected.ipa.name}.sha256`) }];
  }
  return [];
}
