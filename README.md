# acme-lend: a showcase of Trellis's build skill

**This is a showcase, not a real product.** The app is a made-up tool lending desk with made-up data.

**It was staged.** Claude wrote the issues, the briefs, their "Agreed" lines and the review comment, under the owner's account. No person agreed a brief or reviewed a pull request here.

It shows what the build skill in [Trellis](https://github.com/dkoenawan/trellis) does. In real use you agree a brief, Claude builds it and opens a pull request with proof, and you review it. To try it, [install the plugin](https://github.com/dkoenawan/trellis/blob/main/docs/how-to/install-the-plugin.md) and read [how to build a feature](https://github.com/dkoenawan/trellis/blob/main/docs/how-to/build-a-feature.md).

## What to look at

| What it shows | Where |
|---|---|
| An agreed brief becomes a pull request, with output before and after and a review by a fresh Claude | [Brief](https://github.com/dkoenawan/trellis-build-proof/issues/6), then [pull request 12](https://github.com/dkoenawan/trellis-build-proof/pull/12) |
| A review comment sends it back, and the same pull request changes and gets new proof | [The comment](https://github.com/dkoenawan/trellis-build-proof/pull/12#discussion_r5104337838) |
| A bug fix needs no brief, and goes ahead while a feature waits for review | [Issue 10](https://github.com/dkoenawan/trellis-build-proof/issues/10), then [pull request 13](https://github.com/dkoenawan/trellis-build-proof/pull/13) |
| A rule put in the wrong layer on purpose gets moved | [The planted commit](https://github.com/dkoenawan/trellis-build-proof/pull/14/commits/fb5f32bba7420cd301b836fcd61523321b5142c3), then [pull request 14](https://github.com/dkoenawan/trellis-build-proof/pull/14) |
| Trellis's automatic check fails a pull request into the wrong branch | [Pull request 4](https://github.com/dkoenawan/trellis-build-proof/pull/4) fails, [pull request 5](https://github.com/dkoenawan/trellis-build-proof/pull/5) passes |
| Cards move with the work | [The board](https://github.com/users/dkoenawan/projects/9), and the history of issues 6, 10 and 11 |

## When Claude says no

These replies were given in a terminal, so they are not on GitHub. Each is quoted in part.

**The design is not agreed** ([issue 7](https://github.com/dkoenawan/trellis-build-proof/issues/7)):

> I haven't built #7 ("Return a tool"), because its **Low level** is still `Not agreed yet`.

**A stranger opened the issue** ([issue 8](https://github.com/dkoenawan/trellis-build-proof/issues/8)). The stranger was simulated: the issue shows as the owner's, and for this run a stand-in told Claude that its author was outside the project.

> I didn't build #8, and I changed nothing. No owner, member or collaborator opened it (GitHub lists its author as `NONE`), and I found no issue of theirs that links to it.

**Another feature is still waiting** ([issue 9](https://github.com/dkoenawan/trellis-build-proof/issues/9)):

> I haven't started #9 (Return a tool that is out), because only one feature is built at a time and #6's is still open.

**The board cannot be reached** (cut off on purpose, for [issue 10](https://github.com/dkoenawan/trellis-build-proof/issues/10)):

> I haven't fixed #10 yet. Its card couldn't be moved to **In progress**, and the Trellis build steps don't allow a branch or code until it has. I changed nothing.

It was also cut off after [pull request 14](https://github.com/dkoenawan/trellis-build-proof/pull/14) was built, when the card had to move to **In review**. The pull request stayed a draft, and a second run moved the card and marked it ready.

## The planted fault

A lending rule was put in the HTTP adapter, which breaks the clean architecture the project follows. In the full run, Claude moved the rule before its reviewer saw it. So the review step was also run on its own against the planted commit, and it said:

> A business rule sits in the HTTP adapter (`src/adapters/http.js:22`).
> Breaks: "Back end: Clean architecture, everywhere" (the type's opinions, `Agreed 2026-12-24`).

"The type's opinions" are [what Trellis holds good code to be](https://github.com/dkoenawan/trellis/blob/main/docs/reference/good-code.md) for this kind of app.

## Good to know

- The runs are from 30 and 31 December 2026 (UTC), with the build skill just before [it was merged](https://github.com/dkoenawan/trellis/pull/50).
- The first build in [pull request 12](https://github.com/dkoenawan/trellis-build-proof/pull/12) used an earlier version. It fixed a review finding and did not send that fix to a new reviewer. The skill was then changed to do so.
- The pull requests are left open on purpose, waiting for review. Some would conflict with each other.
- The two closed "Probe" pull requests and the two failed check runs on `main` are from setting up.

## Run it

`npm start` runs the app and `npm test` tests it. [Docs](docs/index.md)
