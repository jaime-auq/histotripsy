// Knowledge Base topics and questions (Figma Knowledge Base 173:1659).
//
// Answers: all six sections use the final answers from Figma:
//   01 Histotripsy basics 286:41, 02 The Edison System 286:189, 03 For patients & families 286:239,
//   04 For hospitals & partners 287:479, 05 Hope Centers 286:289, 06 Financing & coverage 286:339.
// Nothing is invented. Claims that need the client's sign-off carry a TODO(client) comment.
//
// Figma fixes:
// - "What is the Edison Histotripsy System?" -> "Edison System" (content rules).
// - Topic cards say "5 / 3 / 4 / 3 / 2 / 4 articles"; counts are now taken from the data.
import { CONTACT_EMAIL, HISTOSONICS_URL } from './navigation';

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

// Section 01 (Histotripsy basics) answers come from Figma 286:41. Same wording as the Home FAQ
// (src/components/sections/FAQ.astro).
// TODO(client): Figma says HistoSonics is "the maker of the Edison System". Our content rules
// say "developed". Confirm the wording is approved.
const WHAT_IS_HISTOTRIPSY = `Histotripsy is a novel therapeutic ultrasound technique that uses focused acoustic energy to mechanically destroy targeted tissue through controlled cavitation, without incisions, heat or radiation. To learn more about the technology, visit <a href="${HISTOSONICS_URL}" target="_blank" rel="noopener noreferrer">HistoSonics</a>, the maker of the Edison System.`;
// Section 02 (The Edison System), from Figma 286:189.
// TODO(client): Figma says "HistoSonics makes the Edison System". Our content rules say "developed".
// Confirm the wording is approved.
const RELATIONSHIP = `HistoSonics makes the Edison System. Histotripsy Enterprises helps hospitals and surgery centers get access to it, and builds the Hope Centers network that offers it to patients. Visit <a href="${HISTOSONICS_URL}" target="_blank" rel="noopener noreferrer">HistoSonics</a> to learn more about the system.`;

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
        answer:
          'Histotripsy uses sound, not heat, radiation or surgery. It works from outside the body, so there are no cuts. Because it is mechanical, it helps protect nearby structures like blood vessels and ducts.',
      },
      {
        question: 'How does it work?',
        answer:
          'Short, strong pulses of sound create a tiny cloud of bubbles inside the target. As the bubbles grow and collapse, they break down the tumor tissue. The body then clears the debris naturally.',
      },
      {
        question: 'Where did histotripsy come from?',
        // TODO(client): confirm the University of Michigan research claim is approved.
        answer:
          'It came from decades of research at the University of Michigan. HistoSonics later turned that research into the Edison System. Learn more on our <a href="/blog">Blog</a>.',
      },
      {
        question: 'Is histotripsy right for me?',
        answer:
          'Only your doctor can answer this. Talk with your care team about your options, or <a href="/contact">contact us</a> to find a Hope Center near you.',
      },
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
        // Figma: "What is the Edison Histotripsy System?" -> "Edison System" (content rules).
        question: 'What is the Edison System?',
        // TODO(client): Figma says partner centers already use the system to treat patients.
        // Confirm that is accurate and approved.
        answer:
          'The Edison System is the histotripsy platform developed and made by HistoSonics. It is the system our partner centers use to treat patients.',
      },
      { question: 'What is the relationship between Histotripsy Enterprises and HistoSonics?', answer: RELATIONSHIP },
      {
        question: 'Where is the Edison System approved?',
        // TODO(client): confirm the approvals named here (Europe, Taiwan, Singapore) are current and
        // approved for use. Regulatory claims are not stated anywhere else on the site yet.
        answer:
          'Approvals keep growing around the world, including Europe, Taiwan and Singapore. See the latest updates on our <a href="/blog">Blog</a>.',
      },
    ],
  },
  {
    id: 'patients-families',
    title: 'For patients & families',
    subtitle: 'What to expect, from first call to recovery.',
    cardText: 'Finding care, hope centers, resources and your first visit and recovery.',
    icon: 'users-teal',
    questions: [
      // Section 03 answers are from Figma 286:239.
      {
        question: 'How do I find a Hope Center?',
        answer:
          'You can use the location finder on our <a href="/hope-centers">Hope Centers page</a>. Search by city or ZIP code to see the closest center.',
      },
      {
        question: 'What happens at my first visit?',
        // TODO(client): confirm this description of the first visit is approved.
        answer:
          'Your care team will review your history and medical images, explain the treatment and answer your questions. Each Hope Center will share its own steps with you.',
      },
      {
        question: 'What is recovery like?',
        // TODO(client): medical claim ("often outpatient", "usually quick"). Confirm it is approved.
        answer:
          'Histotripsy is often done as an outpatient treatment, and recovery is usually quick. Your doctor will tell you what to expect in your case.',
      },
      {
        question: 'Can my family come with me?',
        answer:
          'Yes. Family members are welcome to support you during your visit. Ask your Hope Center about its visitor guidelines.',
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
      // Section 04 answers are from Figma 287:479.
      {
        question: 'Who can partner with Histotripsy Enterprises?',
        answer:
          'We work with hospitals, ambulatory surgery centers, medical practices and physician groups. See <a href="/partners">Partner With Us</a>.',
      },
      {
        question: 'What partnership models are available?',
        answer:
          'There are three: Pay Per Case, FMV Lease and Joint Venture. Compare them on our <a href="/partnership-models">Partnership Models page</a>.',
      },
      {
        question: 'Do we need a large upfront investment?',
        // TODO(client): confirm the "without a large upfront cost" claim is approved (same open
        // question as on the Partner With Us page).
        answer:
          'No. Our models are designed to lower your risk, so your facility can offer histotripsy without a large upfront cost for the equipment.',
      },
      {
        question: 'What support do partners get?',
        answer:
          'Depending on the model, support can include equipment, maintenance, consumables, marketing, patient coordination and technical help.',
      },
      {
        question: 'How do we get started?',
        answer: `Email us at <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>. Our team will walk you through the options.`,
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
      // Section 05 answers are from Figma 286:289.
      {
        question: 'What is a Hope Center?',
        answer:
          'A Hope Center is a partner treatment center that offers histotripsy with the Edison System, with support for patients from consultation to recovery.',
      },
      {
        // Figma colors only "Hope Center" teal and leaves the "s" plain (a styling slip); the whole
        // word "Hope Centers" is the link here.
        question: 'Where can I find a Hope Center?',
        answer:
          'We are actively growing our network of Hope Centers. Visit our <a href="/hope-centers">Hope Centers</a> page to see current locations.',
      },
      {
        question: 'Can my facility become a Hope Center?',
        answer: 'Yes. Hospitals and surgery centers can join the network through one of our partnership models.',
      },
    ],
  },
  {
    id: 'financing-coverage',
    title: 'Financing & coverage',
    subtitle: 'Paying for treatment and for equipment.',
    cardText: 'Insurance, payment options and equipment financing and legal aspects.',
    icon: 'shield-check',
    questions: [
      // Section 06 answers are from Figma 286:339.
      {
        question: 'Does insurance cover histotripsy?',
        // TODO(client): confirm the coverage statement and the named insurers (Elevance Health and
        // Highmark Blue Cross Blue Shield) are approved and current. Same open item as the
        // Financing page.
        answer:
          'It depends on your medical plan. Coverage is growing. For example, HistoSonics has announced coverage with Elevance Health and Highmark Blue Cross Blue Shield. Check with your insurance company to confirm.',
      },
      {
        question: 'Are payment options available for patients?',
        answer:
          "Options can vary by Hope Center. See our <a href=\"/financing\">Financing</a> page, or ask your Hope Center's patient coordinator to know more about it.",
      },
      {
        question: 'How can a facility finance the Edison System?',
        // Figma shows the second sentence on its own line.
        answer:
          'Our partnership models are built to make access easier, from pay per case to leasing.<br />See <a href="/financing#facilities">Financing for facilities</a>.',
      },
    ],
  },
];
