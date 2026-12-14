# Teardowns

Before we build a feature that another product does well, we study how that product does it. One file per teardown, named `<feature>.md`.

We study behaviour, published engineering writing and research papers. We never copy names, artwork, text or code.

## Template

```markdown
# Teardown: <feature> (reference: <product>)

## 1. Observed behaviour
Step by step, what the user sees and does. Screenshots in docs/teardowns/img/.

## 2. Published evidence
Links to engineering blogs, papers, talks, with one line on what each says.

## 3. The mechanism
Why it works, in one paragraph.

## 4. Take / reject
- Take: ...
- Reject: ... (which anti-goal it breaks)

## 5. Ahun spec
What we build, the data it needs, edge cases.

## 6. Success metric
The number that tells us it works, and the target.
```
