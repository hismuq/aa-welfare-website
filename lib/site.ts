// All of the Society's details live here. Edit this one file to update the website.

export const site = {
  name: "A & A Welfare Society",
  registeredName: "A AND A WELFARE SOCIETY",
  mainAction: "Send a WhatsApp message",
  motto: "Serving our neighbourhood, together.",
  intro:
    "A & A Welfare Society is a registered society of families working on education, elder care and community welfare.",
  tagline: "Education, elder care and community welfare.",
  about:
    "Neighbouring families founded the Society in 2023 to keep its members united, help poor and needy people get an education, and solve problems in the community on social grounds.",
  funding: "Its own members and their families. The Society takes no public donations.",
  membersNote: {
    title: "Members only",
    text: "contributions are accepted from members and their families by bank transfer to the Society’s account. Ask the Treasurer for details.",
  },
  url: "https://aa-welfare-website.hismuq.workers.dev", // replace with the eu.org domain once nic.eu.org approves it

  registration: {
    number: "316 of 2023",
    date: "19 September 2023",
    dateIso: "2023-09-19", // same date as above, in the YYYY-MM-DD form search engines read
    act: "Telangana Societies Registration Act, 2001",
    darpanId: "TS/2023/0373333",
    fcra: false,
  },

  contact: {
    whatsappHref: "https://wa.me/917032370071",
    email: "aandawelfaresociety@gmail.com",
  },

  darpanHref: "https://ngodarpan.gov.in",
};

export type FocusArea = { title: string; text: string };

export const focusAreas: FocusArea[] = [
  {
    title: "Education and literacy",
    text: "Helping poor and needy people learn, so they can stand on their own as responsible citizens.",
  },
  {
    title: "Elder care",
    text: "Looking after the elderly in our community with support, company and help when it is needed.",
  },
  {
    title: "Community welfare",
    text: "Keeping our community united and solving its problems on social grounds, together.",
  },
];

export const principles: string[] = [
  "Formed with no profit motive; no commercial activity is involved in its work.",
  "Office bearers are not paid from the funds of the Society.",
  "Funds are spent only on the objects of the Society, never passed to members.",
  "The Society does not take part in agitational activities.",
];

export const nav = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
];
