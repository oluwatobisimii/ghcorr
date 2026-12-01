import { z } from 'astro/zod';
import raw from '../data/settings.json';

const settingsSchema = z.object({
  churchName: z.string(),
  slogan: z.string(),
  address: z.string(),
  mapQuery: z.string(),
  phone: z.string(),
  email: z.string(),
  youtube: z.string(),
  instagram: z.string(),
  facebook: z.string(),
  telegram: z.string(),
  givingUrl: z.string().default(''),
  officeHours: z.string(),
  services: z.array(
    z.object({
      name: z.string(),
      weekday: z.enum(['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']),
      time: z.string().regex(/^\d{2}:\d{2}$/),
      label: z.string(),
    }),
  ),
  anniversaryEvent: z.string(),
  podcast: z.object({ name: z.string(), url: z.string(), channelId: z.string().default('') }),
  morningPrayer: z.object({ when: z.string(), time: z.string(), link: z.string() }),
  /** Church affirmation; the About section hides while blank. One line per paragraph. */
  affirmation: z.string().default(''),
  /** Bible reading plan PDF (e.g. /media/resources/reading-plan.pdf) */
  readingPlan: z.string().default(''),
  giving: z.object({
    bank: z.string(),
    accountName: z.string().default(''),
    swift: z.string().default(''),
    accounts: z.array(z.object({ label: z.string(), number: z.string(), currency: z.string().default(''), note: z.string().default('') })),
    projectTitle: z.string().default(''),
    projectText: z.string().default(''),
  }),
  /** Links to the Google Forms / booking pages. Blank = fall back to email or WhatsApp. */
  forms: z.object({
    prayer: z.string().default(''),
    counselling: z.string().default(''),
    discipleship: z.string().default(''),
    baptism: z.string().default(''),
    findMc: z.string().default(''),
  }),
  discipleshipPhone: z.string().default(''),
  navHighlight: z.object({ label: z.string(), event: z.string() }).optional(),
});

export type Settings = z.infer<typeof settingsSchema>;
export const settings: Settings = settingsSchema.parse(raw);
export const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(settings.mapQuery)}`;
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(settings.mapQuery)}&output=embed`;

/** WhatsApp link for a Nigerian number like "0705 557 5911" */
export const whatsapp = (phone: string, text = '') =>
  `https://wa.me/234${phone.replace(/\D/g, '').replace(/^0/, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
/** A form link if set, otherwise an email to the church with that subject */
export const formOr = (url: string, subject: string) => url || `mailto:${settings.email}?subject=${encodeURIComponent(subject)}`;

/** Where "Register for the School of Discipleship" goes: the form if set, otherwise WhatsApp. */
export const discipleshipPhone = settings.discipleshipPhone || settings.phone;
export const sodRegister = settings.forms.discipleship ||
  whatsapp(discipleshipPhone, "Hello, I'd like to register for the next diet of the GHC School of Discipleship.");
