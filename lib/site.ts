// All of the Society's details live here. Edit this one file to update the website.

export const site = {
  name: "A & A Welfare Society",
  registeredName: "A AND A WELFARE SOCIETY",
  mainAction: "Send a WhatsApp message",
  motto: "Serving our neighbourhood, together.",
  intro:
    "A & A Welfare Society is a registered society of families in Tolichowki, Hyderabad, working on education, elder care and community welfare.",
  tagline: "Education, elder care and community welfare in Tolichowki, Hyderabad.",
  about:
    "Neighbours in Tolichowki founded the Society in 2023 to keep its members united, help poor and needy people get an education, and solve problems in the community on social grounds.",
  funding: "Its own members and their families. The Society takes no public donations.",
  membersNote: {
    title: "Members only",
    text: "contributions are accepted from members and their families by bank transfer to the Society’s account. Ask the Treasurer for details.",
  },
  url: "https://aandawelfare.org", // TODO: replace with your real domain once bought

  registration: {
    number: "316 of 2023",
    date: "19 September 2023",
    act: "Telangana Societies Registration Act, 2001",
    darpanId: "TS/2023/0373333",
    fcra: false,
  },

  contact: {
    phone: "+91 70323 70071",
    phoneHref: "tel:+917032370071",
    whatsappHref: "https://wa.me/917032370071",
    email: "aandawelfaresociety@gmail.com",
    area: "Owaisi Colony, Tolichowki",
    directions: "H.No. 9-4-87/59-1, Second Floor, MD Lines Road, beside One More Bakers and Sweets, Hyderabad 500008.",
    addressLines: [
      "H.No. 9-4-87/59-1, Second Floor",
      "Beside One More Bakers and Sweets",
      "Owaisi Colony, MD Lines Road",
      "Tolichowki, Hyderabad 500008, Telangana",
    ],
    locality: "Hyderabad",
    postalCode: "500008",
    region: "Telangana",
    country: "IN",
    mapsHref:
      "https://maps.google.com/?q=Owaisi+Colony+MD+Lines+Road+Tolichowki+Hyderabad+500008",
  },

  darpanHref: "https://ngodarpan.gov.in",

  membership: {
    eligibility: "Above 21 years of age",
    category: "General",
    admissionFee: "₹100",
    subscription: "₹100",
  },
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

// Governing body as registered (NGO Darpan, last updated 29-11-2023).
// TODO: update this list once the change in office bearers is approved and filed with the Registrar.
export const committeeFiled = "November 2023";

export const committee: { name: string; role: string }[] = [
  { name: "Mirza Akram Ali Baig", role: "President" },
  { name: "Amatul Hai Husna", role: "Vice President" },
  { name: "Mirza Hasan Ali Baig", role: "General Secretary" },
  { name: "Syed Idris Ahmed", role: "Joint Secretary" },
  { name: "Syed Muqeet Ahmed", role: "Treasurer" },
  { name: "Syeda Ayman Idris", role: "Executive Member" },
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
  { href: "#committee", label: "Committee" },
  { href: "#membership", label: "Membership" },
];
