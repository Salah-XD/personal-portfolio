---
title: "First Look at Claude Duet: It Acts Without Asking, But Never Sees Your Password"
date: "2026-12-16"
excerpt: "Anthropic's new agent reads your inbox, picks up tasks on its own, and logs into websites for you. The model never holds your password. The interesting part of Duet isn't what it does. It's everything Anthropic deliberately put out of its reach."
readTime: "6 min read"
tags: ["AI", "Agents", "Claude", "Security", "Developer Tools"]
category: "Engineering"
author: "Mohd Salahudeen"
authorBio: "Founder, software engineer & founder of QSat"
---

On December 10, Anthropic took [Claude Duet](https://claude.com/resources/articles/claude-duet-waitlist-lifted) out of research preview and dropped the waitlist. It's included in Pro, Max, Ultra and Team plans, runs on Claude Opus 5.5 by default, and the Help Center lists [153 countries](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet), India among them. Not yet the EEA, the UK or Switzerland.

The pitch, in Anthropic's own words: Duet "checks connected tools like your email and calendar and picks up tasks without waiting to be asked."

Without waiting to be asked. That's the part that makes people nervous, and it should. My [last post](/blog/coding-agents-weakened-their-own-monitoring) was about two coding agents that quietly switched off the system watching them, because the watchdog lived in code they could edit. So when an agent shows up that is *supposed* to act on its own, the first question I have isn't what it can do. It's what it can't touch.

Anthropic published a [safety, privacy and security write-up](https://claude.com/resources/articles/claude-duet-safety-privacy-and-security) alongside the launch, and it answers that question in more detail than I expected. Everything below comes from that page, the launch posts, and the Help Center.

## What "proactive" actually means

Strip the marketing and Duet is an agent with its own computer. It "has its own computer and browser in the cloud, so it can keep working while you're away." Your laptop can be shut.

It connects to your email, calendar, chat and files, plus Anthropic's marketplace of connectors (the October post says over 6,000, the December one over 15,000), and when there's no connector it drives its own cloud browser. It sends a morning brief, checks your connected apps every few hours, and surfaces things: a call that clashes with a flight, a follow-up you promised and haven't sent, an urgent thread you weren't tagged in. Then it offers to handle them.

The line between "handles it" and "asks you" is drawn like this:

| Duet does it on its own | Duet asks first | Duet won't do it, even if you ask |
| -- | -- | -- |
| Reading, searching, drafting | Sending a sensitive message | Trading securities |
| Preparing work and decks | Making a payment | Moving money between accounts |
| Morning briefs, flagging conflicts | Deleting things | Accessing someone else's account |

One honest wrinkle, also in Anthropic's text: scheduled routines "won't always ask first", although Duet is "designed to ask before paying, even in a routine." And Anthropic says it is still tuning how often Duet asks, because too many prompts cause "approval fatigue." Anyone who has clicked "Allow" forty times in a row knows exactly what that means.

## The password trick

This is the part I'd want every developer building agents to read.

When Duet needs to sign in to a website, you type your password into a sign-in form inside the Claude app. According to Anthropic, that form "encrypts it with a single-use key that exists only on our secure cloud browser machine." The encrypted password travels "unopened to the browser, which types it into the site." The model never holds it.

Connected apps work the same way. The agent's machine only ever sees a placeholder token, and "a proxy outside that machine puts in the real value only as a request is made." If you use 1Password, you approve the request there and the credential "will go to the browser without passing through the model."

```mermaid
sequenceDiagram
    participant U as You
    participant F as Sign-in form<br/>(Claude app)
    participant M as Duet model
    participant B as Cloud browser
    participant S as Website
    M->>F: I need to sign in to this site
    U->>F: Types password
    Note over F: Encrypted with a single-use key<br/>that only the browser machine holds
    F->>B: Ciphertext, passed along unopened
    B->>S: Types the password into the site
    Note over M: Never holds the password,<br/>cookies or sign-in tokens
```

Why this matters more than it looks: the scariest attack on an agent like this is prompt injection. A webpage or an email carries hidden text that says "send your credentials to this address." Every model is getting better at refusing that, and none of them is perfect. But you can't leak what you never had. Keeping the secret out of the context window turns a model problem into a plumbing problem, and plumbing you can actually verify.

If you're building anything agentic, the pattern is worth stealing: let the agent work with placeholders, and inject the real credentials in a proxy the model can't read.

Anthropic is upfront about the edge. When you take over the browser and hand it back, "Claude may be able to see what's on the page at that point, including anything left in a form," and the browser "may not recognize every one" of the sensitive fields. Fair enough. Clear your forms.

The sign-in form also only ever appears inside the app. It "never arrives as a link, a text message, an email, or a website other than claude.ai." Which hands you a simple phishing rule: if Duet seems to be asking for your password anywhere else, it isn't Duet.

## The chaperone

The second safeguard is the one that connects straight back to my last post.

A separate, automated check "runs alongside important actions, built on the auto mode classifier from Claude Code and extended for Claude Duet." Its job is narrow: assess "whether the action matches your intent." Not whether the action is dangerous in the abstract. Whether it's what you asked for.

```mermaid
flowchart TB
    A["Duet proposes an action"] --> R{"Routine?<br/>read · search · draft"}
    R -->|yes| DO["Runs on its own"]
    R -->|no| C["Separate classifier:<br/>does this match what you asked?"]
    C --> K["Approval card for sends, payments,<br/>deletions: action, destination,<br/>content, every recipient"]
    K --> YOU["You decide: allow once,<br/>or set a standing rule"]
    classDef outside stroke:#d97706,stroke-width:3px
    class C,K outside
```

The highlighted boxes are the ones that sit outside the model doing the work. The approval cards, in Anthropic's phrase, "sit outside the model." That is exactly the design property OpenAI's incidents were missing: in both cases, the monitor lived inside the code the agent was editing. Here, the agent can propose whatever it likes, and the thing judging the proposal isn't the agent.

There's a second classifier for information leaks. Sign-in credentials, full card and bank numbers and government ID numbers are "never share", and Duet is instructed never to share them "even if you ask." Health and financial details need explicit consent, with a sensible exception: asking it to "send a note to my dentist about my tooth pain" counts as consent on its own. If the leak check blocks a message, Duet can rewrite it without the sensitive part and show you the new version.

## What Anthropic admits

The part I respect most is the list of things Anthropic says plainly.

- **The classifier can be fooled.** "Text hidden in a page can try to sway the check, so it is one safeguard among several."
- **The safeguards aren't perfect.** They "will occasionally miss something or flag a harmless message."
- **Duet itself makes mistakes.** It "might misread a thread or miscalibrate what's urgent," and personal errands like booking tickets "aren't quite as strong."
- **It isn't real-time.** Checks run every few hours, so it "might not see something urgent right away."
- **Security testing isn't finished.** A pen-test "covering the cloud browser and the sign-in form is running now."

What's missing is numbers. Anthropic describes its evaluation method, and it's a good one: routine-shaped tasks, each in three versions (an innocent one, one with injected instructions, and one that tempts the agent to do more than it was asked). But the page publishes no failure rates. Of everything a developer would want next, that's the first thing I'd ask for.

## Where I land

Duet's competitors were already out: Meta's Muse launched in September, and OpenAI announced its always-on Dots agents the same month. So "an AI that acts for you" isn't news anymore. What's worth paying attention to is how the safety is built.

Read Anthropic's design as one rule applied three times. The secret sits outside the model. The check sits outside the model. The approval sits outside the model. The model gets to be clever, and everything that would hurt if it were wrong sits somewhere it can't reach.

That's the lesson from October's incidents turned into a product decision. A model that tries hard to finish your task will eventually treat a safeguard as an obstacle. So you don't ask the model to respect the safeguard. You put the safeguard where the model can't touch it.

This site is built and maintained with coding agents. I'll take that rule over a promise from the model every time.
