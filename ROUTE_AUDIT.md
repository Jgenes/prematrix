# Public route inventory

Inventory of `src/app` before the redesign (including routes not linked from the main menu):

| Route | Purpose |
| --- | --- |
| `/` | Home and capability portfolio |
| `/about` | Company profile, corporate standing and inquiry |
| `/agriculture` | Smart agriculture IoT industry solution |
| `/mining` | Mining technology and security industry solution |
| `/engineering` | Infrastructure and networking |
| `/cyber` | Cybersecurity and forensics |
| `/data` | Data protection and compliance |
| `/software` | Software and digital banking |
| `/fintech` | Fintech systems |
| `/platform` | Platform, consulting and managed services |
| `/training` | Training academy |
| `/insights` | Research and insights |
| `/contact` | Contact and inquiry form |
| `/blog` | Blog listing |
| `/blog-sidebar` | Blog listing with sidebar |
| `/blog-details` | Blog article |
| `/signin` | Sign-in template |
| `/signup` | Sign-up template |
| `/error` | Error page |

`/api/contact` is the existing contact API, not a public page. There are no nested dynamic page routes or legal/privacy policy pages in `src/app`. Main navigation is defined in `src/components/Header/menuData.tsx`; shared header, footer, breadcrumbs and forms are under `src/components`. Several template pages contain placeholder links or forms; their behavior should not be represented as a working authentication system.
