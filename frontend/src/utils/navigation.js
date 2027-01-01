export function getTargetIdFromHref(href) {
  if (typeof href !== "string") {
    return "";
  }
  if (!href.startsWith("#")) {
    return "";
  }
  return href.slice(1);
}
