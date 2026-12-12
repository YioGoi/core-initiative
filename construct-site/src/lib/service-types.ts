export interface ServiceCopy {
  meta: { title: string; description: string };
  labels: { home: string; scope: string; process: string; work: string; family: string; faq: string; contact: string; service: string; core: string; openStudio: string; studies: string; contactEyebrow: string; breadcrumb: string };
  hero: { eyebrow: string; title: string; text: string; primary: string; secondary: string; signature: string };
  audience: { title: string; paragraphs: string[] };
  scope: { title: string; items: { title: string; text: string }[] };
  process: { title: string; items: { title: string; text: string }[] };
  work: { title: string; text: string; note: string; links: string[] };
  family: { title: string; paragraphs: string[] };
  faq: { title: string; items: { question: string; answer: string }[] };
  contact: { title: string; text: string; name: string; email: string; business: string; message: string; placeholder: string };
}
