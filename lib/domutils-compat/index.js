// cheerio-select 2 and css-select 5 expect isTag on their domutils adapter.
// domutils 4 dropped this re-export. Remove the adapter when Cheerio upgrades.
export * from 'domutils';
export { isTag } from 'domhandler';
