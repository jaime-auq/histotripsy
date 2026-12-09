// Team members for the About page. Copy from Figma (About > 117:628).

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  /** Omit when there is no approved photo yet: an empty placeholder tile is shown (as in Figma). */
  photo?: {
    src: string;
    width: number;
    height: number;
    /** Size and offset of the photo inside the 231x224 tile, from Figma. */
    class: string;
  };
}

export const team: TeamMember[] = [
  {
    name: 'Dr. James Sylora, MD',
    role: 'Founder, Histotripsy Enterprises LLC',
    bio: 'Dr. James Sylora is a board-certified urologist in private practice and the founder of Histotripsy Enterprises LLC. Based in Evergreen Park, Illinois, he has dedicated his career to advancing patient care through the thoughtful integration of emerging medical technologies.',
    photo: {
      src: '/images/about/team-james-sylora.webp',
      width: 600,
      height: 900,
      class: 'top-[-19px] left-[-1px] h-[346px] w-[231px]',
    },
  },
  {
    name: 'Jack Rovner',
    role: 'Attorney and Co-Founder, Health Law Consultancy',
    bio: 'Attorney Jack Rovner is a founding member of Health Law Consultancy, a Chicago-based boutique health law firm. For decades, Rovner has counseled clients on business strategies, fraud and abuse compliance, antitrust, and government programs relating to the business of health care.',
    photo: {
      src: '/images/about/team-jack-rovner.webp',
      width: 600,
      height: 900,
      class: 'top-[-14px] left-0 h-[346px] w-[231px]',
    },
  },
  {
    name: 'DJ Lord',
    role: 'Director of Operations',
    bio: 'DJ Lord brings nearly a decade of engineering, supply chain, and operations experience across aerospace and advanced manufacturing. Most recently, he spent five years at SpaceX, where he led the acquisition of Hexagon Masterworks.',
    photo: {
      src: '/images/about/team-dj-lord.webp',
      width: 640,
      height: 640,
      class: 'top-[-22px] left-[-8px] size-[246px]',
    },
  },
  {
    name: 'Dean Vo',
    role: 'Global Operations',
    bio: "Dean Vo brings 15+ years of leadership in global operations, sales, and supply chain across medical, raw materials, and aerospace industries. Most recently spent 5 years starting up and scaling out SpaceX and Relativity Space's raw material supply chain and operations.",
    // TODO(client): no photo for Dean Vo in Figma (empty tile). Send an approved headshot.
  },
];
