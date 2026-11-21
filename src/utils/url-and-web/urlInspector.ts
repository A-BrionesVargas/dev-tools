export function inspectUrl(value: string) {
  const url = new URL(value);
  return {
    href: url.href,
    protocol: url.protocol,
    hostname: url.hostname,
    port: url.port,
    pathname: url.pathname,
    hash: url.hash,
    query: Array.from(url.searchParams.entries(), ([name, value]) => ({
      name,
      value,
    })),
  };
}
