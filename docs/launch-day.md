# Launch day

How we launch each product so it gets seen. The goal for a GitHub launch is to get as many real stars as possible **within the same 24 hours**, because GitHub Trending ranks repos by stars gained that day, not by total stars. One strong day beats five quiet ones.

## The day before

- [ ] The repo's README works on the first screen: what it does in one sentence, a picture or GIF of the result, one link to product.aifire.co with tracking.
- [ ] About box: description, website link with `utm_source=github&utm_medium=about`, 5 to 8 topics.
- [ ] Social preview image uploaded (Settings → Social preview, 1280×640). Template: [`social-previews/make.js`](social-previews/make.js).
- [ ] Pinned on the [aifiredotco profile](https://github.com/aifiredotco) and added to the profile README.
- [ ] Row added to the products table in this repo's README.
- [ ] Posts written and approved for every channel below, each with its own tracking link.

## Launch morning: everything in the same 2 hours

Send all of these in one window, starting when the newsletter goes out:

1. **Newsletter**: first item in "AI Sources from AI Fire". Link to the GitHub repo first, then to the page on product.aifire.co.
2. **X**: post with the social preview image and the GitHub link. Reply to your own post with one concrete example of the result.
3. **Facebook fanpage** and **LinkedIn**: same message, adapted. Image plus GitHub link.
4. **Communities where AI Fire is already active** (Facebook groups, Discord): only where the rules allow, written as sharing something useful, not as an ad.

A plain, honest line is fine everywhere: "If it's useful to you, a star helps other people find it."

## The first 24 hours

- Answer every issue, comment and reply within a few hours.
- Check [GitHub Trending](https://github.com/trending?since=daily) in the evening, and in the repo's main language.
- Screenshot Insights → Traffic at the end of the day.

## Day 2 to day 7

- If day 1 went well, post once in Reddit (r/ClaudeAI, r/ClaudeCode) or as a Show HN. Read each community's rules first, lead with what the tool does, and say plainly that we built it.
- After the repo is 14+ days old and has real users, submit it to the big lists by their own rules, one at a time (for example hesreallyhim/awesome-claude-code through its issue form).
- On day 7, write the result in the products table: stars, visits, emails, what we learned.

## Never

- Never buy stars, trade stars, or offer anything in return for a star. GitHub bans this.
- Never open issues or pull requests on other people's repos just to promote ours.
- Never post the same message in many communities at once.

## Message templates

**Newsletter**

```
[Title that says the result, plus "(Free)"](GITHUB_LINK). One or two sentences on what it does, with one real number. Who it is for. [Prefer it done for you? Join the waitlist](PAGE_LINK).
```

**X / LinkedIn / Facebook**

```
We just open-sourced PRODUCT: WHAT IT DOES IN ONE LINE.

- Result 1
- Result 2
- What you need to run it

Free on GitHub: GITHUB_LINK
```

Tracking: GitHub link as is, page link with `utm_source=<channel>&utm_medium=<post|email>&utm_campaign=<product-slug>`.
