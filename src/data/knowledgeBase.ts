// Knowledge Base topics and questions (Figma Knowledge Base 173:1659).
//
// Answers: Figma only has placeholder answers copied from the Home FAQ, mostly under the wrong
// questions. Agreed approach: reuse answers that already exist on the site (Home FAQ, Technology,
// Partner and Partnership Models pages) where the question matches, and use PENDING for the rest.
// Nothing medical or financial is invented.
// TODO(client): write and approve every answer marked PENDING.
//
// Figma fixes:
// - "How does it work?" appears twice under Histotripsy basics; kept once.
// - Two sections are numbered "05"; Financing & coverage is 06.
// - "What is the Edison Histotripsy System?" -> "Edison System" (content rules).
// - Topic cards say "5 / 3 / 4 / 3 / 2 / 4 articles", which doesn't match the questions;
//   counts are now taken from the data.
import { CONTACT_EMAIL } from './navigation';

export interface KbQuestion {
  question: string;
  /** May contain simple inline HTML (links). */
  answer: string;
}

export interface KbTopic {
  id: string;
  title: string;
  subtitle: string;
  /** Text on the topic card in "Start with a topic". */
  cardText: string;
  icon: string;
  questions: KbQuestion[];
}

const PENDING = `We’re preparing this answer. In the meantime, our team is happy to help: <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`;

// Same wording as the Home FAQ (src/components/sections/FAQ.astro).
const WHAT_IS_HISTOTRIPSY =
  'Histotripsy is a novel therapeutic ultrasound technique that uses focused acoustic energy to mechanically destroy targeted tissue through controlled cavitation, without incisions, heat or radiation.';
const RELATIONSHIP =
  'HistoSonics developed and manufactures the Edison System. Histotripsy Enterprises helps hospitals and surgical centers access the Edison System and builds the Hope Centers network that offers it to patients.';
const WHAT_IS_HOPE_CENTER =
  'A Hope Center is more than a treatment site. It combines state-of-the-art histotripsy systems with a warm, home-like atmosphere and concierge-style patient support, from consultation to recovery.';
// TODO(client): Home FAQ already flags "through 2028" for approval.
const WHERE_HOPE_CENTER =
  'Hope Centers are being rolled out in phases through 2028. See our <a href="/hope-centers">Hope Centers</a> page for the current status of each phase.';
const WHO_CAN_PARTNER =
  'We partner with hospitals, ambulatory surgical centers and healthcare organizations to help them acquire an Edison System. Visit our <a href="/partners">Partner With Us</a> page or contact our team to start the conversation.';
// From the Partnership Models page.
const MODELS =
  'There are three partnership models: Pay Per Case, FMV Lease and Joint Venture. See what each one includes on our <a href="/partnership-models">Partnership Models</a> page.';

export const kbTopics: KbTopic[] = [
  {
    id: 'histotripsy-basics',
    title: 'Histotripsy basics',
    subtitle: 'The essentials, in plain words.',
    cardText: 'About the treatment, how it works and where it came from.',
    icon: 'book-marked',
    questions: [
      { question: 'What is histotripsy?', answer: WHAT_IS_HISTOTRIPSY },
      {
        question: 'How is it different from other treatments?',
        // From the Technology & Science page (Vision).
        answer:
          'Unlike thermal ablation, radiofrequency, or ionizing radiation, histotripsy uses short, high-amplitude sound pulses. Its purely mechanical mechanism of action eliminates collateral thermal damage and preserves vital structures such as vessels and ducts. See the comparison on our <a href="/technology-science">Technology &amp; Science</a> page.',
      },
      {
        question: 'How does it work?',
        // From the Technology & Science page (Vision).
        answer:
          'Short, high-amplitude sound pulses generate a precise “bubble cloud” within the treatment zone. The rapid expansion and collapse of these microbubbles mechanically disintegrate cellular structures, turning tumor tissue into acellular debris that is naturally cleared by the body.',
      },
      { question: 'Is histotripsy right for me?', answer: PENDING },
    ],
  },
  {
    id: 'edison-system',
    title: 'The Edison System',
    subtitle: 'The technology behind the treatment.',
    cardText: 'The technology, features, who makes it and where it is approved.',
    icon: 'container',
    questions: [
      {
        question: 'What is the Edison System?',
        answer:
          'The Edison System is the histotripsy platform developed by HistoSonics. Learn more on our <a href="/technology-science">Technology &amp; Science</a> page.',
      },
      { question: 'What is the relationship between Histotripsy Enterprises and HistoSonics?', answer: RELATIONSHIP },
      // Regulatory claims on the Technology page are still pending approval, so not reused here.
      { question: 'Where is the Edison System approved?', answer: PENDING },
    ],
  },
  {
    id: 'patients-families',
    title: 'For patients & families',
    subtitle: 'What to expect, from first call to recovery.',
    cardText: 'Finding care, hope centers, resources and your first visit and recovery.',
    icon: 'users-teal',
    questions: [
      { question: 'How do I find a Hope Center?', answer: WHERE_HOPE_CENTER },
      { question: 'What happens at my first visit?', answer: PENDING },
      { question: 'What is recovery like?', answer: PENDING },
      {
        question: 'Can my family come with me?',
        // From Patient Support (Home / Hope Centers).
        answer:
          'Every Hope Center will offer comfortable recovery and family waiting spaces designed for warmth and dignity, plus transportation assistance for patients and caregivers.',
      },
    ],
  },
  {
    id: 'hospitals-partners',
    title: 'For hospitals & partners',
    subtitle: 'How your facility can offer histotripsy.',
    cardText: 'What is partnership, who can partner, the models and the support.',
    icon: 'building',
    questions: [
      { question: 'Who can partner with Histotripsy Enterprises?', answer: WHO_CAN_PARTNER },
      { question: 'What partnership models are available?', answer: MODELS },
      {
        question: 'Do we need a large upfront investment?',
        // From the Partner With Us page.
        answer:
          'Our partnership models are designed to lower that barrier, with options that have no upfront cost for the equipment. See the <a href="/partnership-models">Partnership Models</a> page for details.',
      },
      {
        question: 'What support do partners get?',
        // From the Partner With Us page.
        answer:
          'Depending on the model, support can include equipment and maintenance, consumables, marketing and patient coordination, and engineering and software support. The support you get depends on the model you choose.',
      },
      {
        question: 'How do we get started?',
        // From the Partner With Us page (How it works).
        answer: `Talk to our team about your facility and what you want to offer your patients. We walk you through each option, help you pick the one that fits, and work with you to bring the Edison System to your facility. Email <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`,
      },
    ],
  },
  {
    id: 'hope-centers',
    title: 'Hope Centers',
    subtitle: 'Our network of partner treatment centers.',
    cardText: 'What are they and network of partner treatment centers in the country',
    icon: 'building-2',
    questions: [
      { question: 'What is a Hope Center?', answer: WHAT_IS_HOPE_CENTER },
      { question: 'Where can I find a Hope Center?', answer: WHERE_HOPE_CENTER },
      { question: 'Can my facility become a Hope Center?', answer: PENDING },
    ],
  },
  {
    id: 'financing-coverage',
    title: 'Financing & coverage',
    subtitle: 'Paying for treatment and for equipment.',
    cardText: 'Insurance, payment options and equipment financing and legal aspects.',
    icon: 'shield-check',
    questions: [
      { question: 'Does insurance cover histotripsy?', answer: PENDING },
      { question: 'Are payment options available for patients?', answer: PENDING },
      { question: 'How can a facility finance the Edison System?', answer: MODELS },
    ],
  },
];
