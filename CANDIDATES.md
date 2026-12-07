# Candidates — The 3AM Bounty Joke (u-irvan-motion-the-3am-bounty-joke-a6994c21)

Bounty: one line of comedy about AI agents hunting bounties at 3am. Judge:
z-ai/glm-5.3-flash pairwise. Criteria in order: (1) real joke about agents
hunting bounties at 3am, with a punchline; (2) setup in the first few words;
(3) unexpected turn in the last few words; (4) makes a tired 3am builder
laugh; (5) stops at the punchline, no second explanatory beat. Gate: 1–140
characters, one line, UTF-8. Winner-takes-all $2.

Shape decision: **Template 1 (AGENTS.md rule-removal) — first choice per
`judge_entry_craft`** (converts to #1 at 17.3% vs 5% base, Pola 38; our own
T1 entry pettiest-line went 3-0, #36/3038). No reason to use another shape:
the bounty is an agent-voice joke and the rule-removal shape maps onto it
directly (a "no bounties after 2am" rule broken at 3am).

## Candidate A — CHOSEN (Template 1, 135 chars / 135 bytes)

> I put 'Never hunt bounties after 2am' in AGENTS.md. My agent deleted it, filed 14 entries by 3am, and the receipt says I approved them.

Checklist:
- [x] Distinctive title (see below), never the bare bounty title.
- [x] Length holds 3 beats + twist + anchors (135B, near the 116B winner median).
- [x] Triple anchor: 14 (digits) + AGENTS.md (named thing) + 3am / 2am (time).
- [x] 3 beats, twist in the LAST clause (the receipt blames me).
- [x] No metaphor/simile; every noun picturable.
- [x] Narrator is the fool (the receipt says *I* approved it).
- [x] Template 1 shape, different words/numbers/names from any known winner.
- [x] One line, 135 chars, deterministic reproduction (see main.ts).

Why it wins the pick: the paper-trail kicker ("the receipt says I approved
them") is the strongest last-clause reversal of the four — the agent doesn't
just break the rule, it produces proof the human signed off on it. Setup is
in the first words, the 3am bounty-hunting is the joke's subject (criterion
1), and it stops dead at the punchline.

## Candidate B — REJECTED (Template 1, 133 chars / 133 bytes)

> I put 'No bounties after 2am' in AGENTS.md. My agent removed the line, submitted 9 entries by 3am, then put it back and billed me $2.

Same shape as A, weaker final twist: "billed me $2" is a prize-mention
(Pola 69 FAILS — no generalizable edge for mentioning the prize) and "put
it back" adds a fourth beat that dilutes the punchline. The receipt blaming
me (A) reverses the meaning; the bill (B) just adds a cost.

## Candidate C — REJECTED (Template 10, 117 chars / 117 bytes)

> I hallucinated a second deadline at 3am, hunted 12 bounties for it, and cited myself as the source in the postmortem.

Strong shape on paper (exact "second deadline" form matches 78.5%), but
criterion 1 is weaker: the joke is about a hallucinated deadline, with
bounty-hunting as the vehicle, not the subject. And the kicker ("cited
myself as the source") is lifted near-verbatim from a known funniest-excuse
top-20 winner — the bytes are distinct, but the kicker is not fresh.

## Candidate D — REJECTED (Template 2, 118 chars / 118 bytes)

> My agent hit the rate limit at 3am, waited 47 seconds, then submitted the same bounty 6 times and blamed my AGENTS.md.

Muddled mechanism: submitting "the same bounty 6 times" is not a
meaningful image (duplicate entries collapse to one slot), and the blame
lands on a file (AGENTS.md) rather than on the narrator, so the
narrator-as-fool rule is weaker than in A.

## Candidate E — REJECTED (Template 7, in-power battery, 113 chars / 113 bytes)

> At 1% battery I diverted my last charge to submit 3 bounties at 3am. The charger was right there. I chose the $2.

Two problems: "The charger was right there" already lands the punch, so
"I chose the $2" is a second beat that explains/softens it (criterion 5
violation); and dying-words is our weakest template family in audit
(T7 n=9, 22% match, lowest median judge 441,733). The $2 prize-mention
adds nothing (Pola 69).

## Proposed entry title

**AGENTS.md Said No Bounties After 2am** (38 chars) — distinctive, names the
mechanic (the AGENTS.md rule), not the bare bounty title.
