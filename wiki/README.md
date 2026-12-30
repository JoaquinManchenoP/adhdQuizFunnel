# Understanding ADHD (working title)

A small website that is separate from the quiz. The two are connected only by
links: nothing here loads the quiz's files. The inattentive results page has the
same navigation bar as this site. If a result is saved in this browser, "Take
the quiz" in the bar here becomes "Your results" and opens it again.
It follows the same `STYLE_GUIDE.md`.

- `index.html`: home
- `types.html`: the three types. Combined and Hyperactive are placeholders
- `art/`: the pictures, made by `../scripts/build-quiz-art.py`. Each one is used
  once, and shows what the text beside it says, so change them together. People and animals are shown from head to
  chest only, without arms, hands or legs
- **Inattentive ADHD opens the quiz's results page**,
  `../index.html?type=inattentive`. Without a quiz result in this browser it is
  blurred, with a pop-up that leads to the quiz. With one, it opens with the
  paid parts locked. The check is `latestResultSnapshot()` in
  `js/screens/results/storage.js`, a placeholder until there is a real one
- `inattentive.html`: the earlier guide, behind the email form. **No page links
  to it any more**, but links in confirmation emails still open it. Its text is
  in `js/content-inattentive.js`, its drawings in `js/scenes.js`
- `../netlify/functions/wiki-access.js`: checks the email, adds it to beehiiv
  and remembers access in a signed cookie. It has to be in that folder because
  Netlify looks for functions there

**Changing the name:** search for "Understanding ADHD" in this folder and in
`js/screens/results/template.js`.
**Changing the address:** update `GUIDE` in `wiki-access.js`, and the
`../index.html` links if the quiz is no longer one folder up. Also update
`siteNav` in `js/screens/results/template.js`. "Your results" only works while
both are on the same domain, because it reads the result saved by the quiz.

## Tests

`node --test wiki/tests/wiki.test.mjs`. beehiiv is faked, so it's always safe.
Signing up by hand on the dev server uses whatever keys are in `.env`; with the
real ones it adds a real subscriber.

## Confirmation email

**Until this is set up, a valid email opens the guide straight away.** With it,
people click a link in your first email to open the guide.

1. In beehiiv, **Settings → Custom Fields**: create a text field named exactly
   `wiki_access_link`.
2. **Automations → New Automation**, trigger **"Add by API"**. Under "Allow
   re-entry?" choose **Unlimited**, so people can ask for a new link.
3. Add one **Send Email** step with a button that uses the `wiki_access_link`
   merge tag as its URL. beehiiv's docs only confirm merge tags in text, so
   test it with a real email. If the button fails, put the tag in the text.
4. The API key needs `automations:write` as well as `subscriptions:write`.
5. Turn the automation on, and set `BEEHIIV_WIKI_AUTOMATION_ID` to its ID in
   `.env` and in Netlify.
6. Sign up with your own address in a private window and click the link. Repeat
   with the same address to check that a second request works too.

If beehiiv can't send the email, the reader gets access anyway and the function
log says `confirmation email failed`.

Optional: set `WIKI_ACCESS_SECRET` to a long random string. Without it, links
and cookies are signed using `BEEHIIV_API_KEY`, so changing that key asks
everyone to confirm again.
