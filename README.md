# MediaFresh client portal

A self-hosted copy of [Pages CMS](https://pagescms.org/docs/self-hosting/cloudflare/) at https://edit.mediafreshdev.co.uk.
Clients sign in with an email code and see only the sites they were invited to.

- Repository `mfresh1969/edit`, Cloudflare Worker `client-portal`, database D1 `client-portal`. Pushes to `main` build and deploy.
- mediafreshdev.co.uk DNS stays at Krystal: `edit` is a CNAME to the Cloudflare Pages project `mediafresh-portal`, which only passes requests on to the Worker.
- Secrets live on the Worker, never here. Do not change `BETTER_AUTH_SECRET` or `CRYPTO_KEY`: that signs everyone out and breaks stored credentials.
- To update: raise the `pagescms` version, run `npm install`, `npm run build`, `npm run migrate:remote`, then push.
