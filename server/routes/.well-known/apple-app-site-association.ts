// Lets iOS open shared offer links in the app (Universal Links, task E10).
// Claim `/job/*` only: `/app` and the site must keep opening in the browser.
export default defineEventHandler(() => ({
  applinks: {
    details: [
      {
        appIDs: ['TX8A7DW68G.com.worketapp.app'],
        components: [{ '/': '/job/*' }],
      },
    ],
  },
}))
