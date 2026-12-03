/**
 * The upcoming live session. Update this file (not the ZOOM_WEBINAR_ID env
 * var) when a new webinar is scheduled: the ID is not secret, and keeping it
 * in code means the copy and the Zoom registration always move together.
 */
export const NEXT_WEBINAR = {
  /** Numeric Zoom webinar ID used by /api/register. */
  zoomWebinarId: "85921129839",
  /** Zoom's own registration page, as a fallback link. */
  registrationUrl: "https://us06web.zoom.us/webinar/register/WN_FQ-ebFtKR0eVWoHnTafATg",
  title: "How to Win the AI Search Game in 2027",
  date: "Thursday, December 17, 2026",
  time: "3:00 PM GST",
} as const;
