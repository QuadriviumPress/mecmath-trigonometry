import process from 'node:process';
import { verifySite } from '@quadriviumpress/eleventy-tools';
verifySite(process.env.VERCEL ? '/' : '/mecmath-trigonometry/');
