import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";

// Date-time with the Quintana Roo offset written out, e.g. 2026-12-15T18:30:00-05:00
const dateTime = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/, "Use YYYY-MM-DDTHH:MM:SS-05:00");

const link = z.object({ label: z.string().min(1), url: z.url() });

export const CHAPTERS = ["Playa del Carmen", "Tulum", "Puerto Morelos", "Cancún"] as const;
export const EVENT_TYPES = ["coworking", "built-in-paradise", "social", "workshop", "hackathon", "other"] as const;

// src/data/events.json: one entry per dated meetup
const events = defineCollection({
  loader: file("src/data/events.json"),
  schema: z
    .object({
      id: z.string().min(1),
      type: z.enum(EVENT_TYPES),
      title: z.string().min(1),
      chapter: z.enum(CHAPTERS),
      headline: z.string().min(1),
      note: z.string(),
      start: dateTime,
      end: dateTime,
      time: z.string().min(1),
      timeShort: z.string().min(1),
      timeNote: z.string(),
      venue: z.string().min(1),
      address: z.string().min(1),
      price: z.string().min(1),
      priceNote: z.string(),
      description: z.string().min(1),
      bring: z.array(z.string()).default([]),
      rsvp: z.url(),
      also: z.array(link).default([]),
      recap: z.string().default("/events#past-events"),
    })
    .refine((e) => Date.parse(e.end) > Date.parse(e.start), {
      message: "end must be after start",
      path: ["end"],
    }),
});

// src/data/coming-soon.json: chapters or events with no date yet
const comingSoon = defineCollection({
  loader: file("src/data/coming-soon.json"),
  schema: z.object({
    id: z.string().min(1),
    kind: z.enum(["meetup", "event"]).optional(),
    title: z.string().min(1),
    chapter: z.string().min(1),
    headline: z.string().optional(),
    badge: z.string().optional(),
    mon: z.string().optional(),
    year: z.string().optional(),
    when: z.string().optional(),
    meta: z.string().optional(),
    text: z.string().optional(),
    cta: link.optional(),
    // mailto: links are allowed here
    alt: z.object({ label: z.string().min(1), url: z.string().min(1) }).optional(),
  }),
});

export const collections = { events, comingSoon };
