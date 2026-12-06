/** Public site address, with a trailing slash. The English build lives under `en/`. */
export const SITE_URL = 'https://www.valentinvirot.fr/';

/** Public contacts and files: a single source for the whole site. */
export const PROFILE = {
  name: 'Valentin Virot',
  handle: 'LeadOn',
  email: 'contact@valentinvirot.fr',
  linkedin: 'https://www.linkedin.com/in/valentinvirot',
  github: 'https://github.com/LeadOn',
  youtube: 'https://www.youtube.com/@valentin_vir',
  cvFr: 'assets/files/CV_Valentin_Virot_2027_FR.pdf',
  cvEn: 'assets/files/CV_Valentin_Virot_2027_EN.pdf',
};

/** The CV in the language of the page (the English build translates this path). */
export const CV_LOCAL = $localize`:@@cv.localFile:assets/files/CV_Valentin_Virot_2027_FR.pdf`;
