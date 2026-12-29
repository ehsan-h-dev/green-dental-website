import type { ImageMetadata } from 'astro';
import cleaning from './assets/cleaning.jpg';
import xray from './assets/xray.jpg';
import bridge from './assets/bridge-diagram.jpg';
import shade from './assets/shade-match.jpg';
import braces from './assets/clear-braces.jpg';
import child from './assets/child-checkup.jpg';

export interface Service {
  slug: string;
  /** Page heading and menu label. */
  name: string;
  /** A few of its treatments, shown under the name on the homepage. */
  includes: string;
  img: ImageMetadata;
  alt: string;
  /** One or two sentences for the services page. */
  short: string;
  lead: string;
  treatments: { name: string; text: string }[];
  steps?: { title: string; items: { name: string; text: string }[] };
  note?: { title: string; text: string };
  showResults?: boolean;
}

/**
 * The list of services comes from the clinic's old site. The one-line explanations
 * are general dental information: Dr. Hosseini should read them before launch.
 */
export const services: Service[] = [
  {
    slug: 'checkups',
    name: 'Checkups and gum care',
    includes: 'Cleanings and exams',
    img: cleaning,
    alt: 'A patient having her teeth examined',
    short: 'Regular visits every six months keep small problems small. We examine, clean and talk you through what we see.',
    lead: 'Regular visits every six months keep small problems small. We examine, clean and talk you through what we see.',
    treatments: [
      { name: 'Exams and consultations', text: 'We check your teeth and gums, explain what we find and answer your questions before planning any treatment.' },
      { name: 'Cleanings', text: 'A cleaning removes the plaque and hardened tartar that brushing and flossing leave behind.' },
      { name: 'Digital X-rays', text: 'X-rays show what an exam cannot, such as decay between two teeth.' },
      { name: 'Gum care (periodontics)', text: 'Bleeding or swollen gums can be a sign of gum disease. We treat it and show you how to look after your gums at home.' },
      { name: 'Night guards', text: 'A guard worn while you sleep protects your teeth if you grind or clench them.' },
      { name: 'Desensitization', text: 'Treatment for teeth that hurt when you have something hot, cold or sweet.' },
    ],
  },
  {
    slug: 'damaged-teeth',
    name: 'Damaged teeth',
    includes: 'Fillings, crowns, root canals',
    img: xray,
    alt: 'X-ray showing teeth with crowns',
    short: 'A small cavity may only need a filling. A broken or badly decayed tooth can often be rebuilt with a crown.',
    lead: 'Broken, cracked or decayed: there is usually more than one way to repair a tooth. We explain the choices, then you decide.',
    treatments: [
      { name: 'Tooth-coloured fillings', text: 'We remove the decay and fill the space with a material matched to the colour of your tooth.' },
      { name: 'Root canal therapy', text: 'When the inside of a tooth is infected, we clean it out and seal it so the tooth can stay in place.' },
      { name: 'Crowns', text: 'A crown covers what is left of a damaged tooth to make it whole again. Crowns are made of dental porcelain or a metal alloy such as gold.' },
      { name: 'Extractions', text: 'If a tooth cannot be saved, we remove it and talk with you about how to fill the gap.' },
    ],
    steps: {
      title: 'Getting a crown takes two visits',
      items: [
        { name: 'First visit', text: 'We remove the damaged parts of the tooth, shape what remains and take an impression for the dental lab.' },
        { name: 'While you wait', text: 'You wear a temporary crown while the lab makes your permanent one.' },
        { name: 'Second visit', text: 'We cement the new crown to your tooth.' },
      ],
    },
    note: { title: 'Looking after a crown', text: 'With good care, crowns can last 10 years or more. Brush and floss thoroughly, and come in for a cleaning every six months.' },
  },
  {
    slug: 'missing-teeth',
    name: 'Missing teeth',
    includes: 'Bridges, implants, dentures',
    img: bridge,
    alt: 'Diagram of a dental bridge fitting over two neighbouring teeth',
    short: 'Bridges, implants and dentures can fill a gap. They also help stop the teeth beside it from drifting.',
    lead: 'A gap affects more than your smile: the teeth beside it can start to drift. Bridges, implants and dentures are all ways to fill it.',
    treatments: [
      { name: 'Bridges', text: 'A bridge replaces a missing tooth by joining permanently to the teeth or implants on either side.' },
      { name: 'Implants', text: 'An implant is a small post placed in the jaw. It holds a new tooth where the root used to be.' },
      { name: 'Complete dentures', text: 'A removable set that replaces all of the upper teeth, all of the lower teeth, or both.' },
      { name: 'Partial dentures', text: 'A removable denture that fills the gaps when you still have some of your own teeth.' },
      { name: 'Immediate dentures', text: 'Dentures made ahead of time and fitted the same day your teeth are removed, so you do not go without.' },
    ],
    steps: {
      title: 'How a bridge is made',
      items: [
        { name: 'Impression', text: 'We take a mould of your teeth that shows the space to fill.' },
        { name: 'Dental lab', text: 'The lab makes your new teeth from that mould.' },
        { name: 'Fitting', text: 'We join the bridge to the teeth or implants beside the gap.' },
      ],
    },
    note: { title: 'Looking after a bridge', text: 'With good care, bridges can last 10 years or more. Brush and floss thoroughly, and come in for a cleaning every six months.' },
  },
  {
    slug: 'brighter-smile',
    name: 'Brighter smile',
    includes: 'Whitening and veneers',
    img: shade,
    alt: 'A shade guide held beside a patient’s teeth',
    short: 'From whitening to veneers, we start with how you would like your teeth to look, then match the shade to you.',
    lead: 'We start with how you would like your teeth to look, then talk through what would get you there.',
    treatments: [
      { name: 'Whitening', text: 'Bleaching lightens the natural colour of your teeth. It does not change the colour of fillings, crowns or veneers.' },
      { name: 'Veneers and laminates', text: 'Thin coverings bonded to the front of your teeth to change their colour or shape.' },
      { name: 'White fillings', text: 'Fillings matched to the colour of your teeth, so they are hard to notice.' },
      { name: 'Ceramic crowns and bridges', text: 'Tooth-coloured crowns and bridges that repair a tooth or fill a gap.' },
    ],
    showResults: true,
  },
  {
    slug: 'straighter-teeth',
    name: 'Straighter teeth',
    includes: 'Clear braces, orthodontics',
    img: braces,
    alt: 'A smile with clear braces',
    short: 'Clear braces are a quieter option for adults who never wanted to wear metal ones.',
    lead: 'Many adults cover their mouths when they laugh or talk. If that is you, it is not too late to ask about braces.',
    treatments: [
      { name: 'Clear braces for adults', text: 'Specialized clear braces gently straighten and align your teeth, and are harder to notice than metal ones.' },
      { name: 'Orthodontics', text: 'Treatment that moves crowded, crooked or widely spaced teeth into a better position.' },
    ],
    note: { title: 'How long will it take?', text: 'That depends on your teeth. We will look at them, tell you what we would suggest and give you a time and cost before you decide.' },
    showResults: true,
  },
  {
    slug: 'children',
    name: 'Children',
    includes: 'Checkups, fluoride, sealants',
    img: child,
    alt: 'A boy having his teeth checked with a small mirror',
    short: 'Checkups, prevention and repairs, from staff trained to help children stay calm and comfortable.',
    lead: 'Children get cavities and broken teeth just like adults do. Our staff are trained to care for them while helping them stay calm and comfortable.',
    treatments: [
      { name: 'Exams and X-rays', text: 'We check how your child’s teeth are growing and look for early signs of decay.' },
      { name: 'Cleaning', text: 'A gentle cleaning, and a chance for your child to get used to the chair.' },
      { name: 'Fluoride therapy', text: 'Fluoride strengthens the surface of the teeth and helps protect them from cavities.' },
      { name: 'Pit and fissure sealants', text: 'A thin coating over the grooves of the back teeth, where food is easily trapped.' },
      { name: 'Fillings', text: 'We repair cavities and broken teeth in children too.' },
      { name: 'Learning to brush and floss', text: 'We show your child how to do it well, and show you how to help.' },
    ],
    note: { title: 'Is your child nervous?', text: 'Tell us when you book so we can take our time.' },
  },
];

export const servicePath = (slug: string) => `/services/${slug}/`;
