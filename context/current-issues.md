When I click the logout button, the following error appears: 

[browser] Failed to fetch RSC payload for http://localhost:3000/. Falling back to browser navigation. TypeError: Failed to fetch

## Resolution

The root `/` route is a session-aware redirect to `/editor` or `/sign-in`, so it now bypasses Clerk proxy protection. The server-rendered root page still checks the Clerk session, and all other non-auth routes remain protected. This avoids having the proxy intercept Clerk's post-sign-out RSC navigation while the session is being cleared.

Verified with `npm run build`.
