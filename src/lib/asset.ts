/** URL of a file in public/, prefixed with the base path the site is served under (e.g. /Oinking-Acres on GitHub Pages). */
export const asset = (path: `/${string}`) => `${process.env.BASE_PATH}${path}`;
