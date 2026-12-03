# JSU Sparks

Website for **JSU Sparks** — a Chabad initiative partnering with the Jewish Student Unions
across the Howard County public school system to bring Jewish activities to teens.

A program alongside The Kindness Hub / Chabad of Ellicott City.

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## Deploy

Push to `main` → Netlify builds and publishes automatically (GitHub → Netlify CD).

## Editing content (admin)

Go to `/admin`, sign in with the admin password, then use the **Edit Tool** button in the
bottom-right of any page to annotate changes and export a prompt for Claude Code.

Set a custom password with the `NEXT_PUBLIC_ADMIN_PASSWORD` environment variable in Netlify.

See `CLAUDE.md` for the full site guide.
