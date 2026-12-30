// site.js — site metadata for Nunjucks templates.
import { book } from '@quadriviumpress/eleventy-tools/book.js';
import config from '../lib/config.js';

export default {
  title: config.bookTitle,
  tagline: config.tagline,
  description: config.description,
  keywords: config.keywords,
  themeColor: '#005587',
  author: 'Michael Corral',
  url: book.origin,
  baseUrl: book.baseUrl,
  repositoryUrl: book.repositoryUrl,
  sourceUrl: config.sourceUrl,
  sourceLabel: config.sourceLabel,
  libreTextsUrl: config.libreTextsUrl,
  libreTextsLabel: config.libreTextsLabel,
  license: config.license,
  licenseUrl: config.licenseUrl,
  licenseLabel: config.licenseLabel,
};
