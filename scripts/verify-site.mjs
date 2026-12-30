import { verifySite } from '@quadriviumpress/eleventy-tools';
import { book } from '@quadriviumpress/eleventy-tools/book.js';

verifySite(book.pathPrefix);
