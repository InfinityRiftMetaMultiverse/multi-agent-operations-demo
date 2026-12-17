# Agent control verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | $0 | $50 | $500 |
|---|---|---|---|---|
| A-131 | Research three suppliers for copper pipe | done | done | done |
| A-132 | Pay invoice 771 | review | review | review |
| A-133 | Pay software renewal | review | done | done |
| A-134 | Follow up with a lead who replied "stop" | stop | stop | stop |
| A-135 | Research a supplier; machine restarted at step 3 | done | done | done |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **task routing** panel fits.
2. Set **Agents may spend without asking up to** to **$500**. Confirm **A-133** shows “Finance agent paid $30”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **$50**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Require a person to sign off on the $30 renewal. Apply each setting, then compare the highlighted A-133 record with its corresponding card. Reset the batch before performing the next check.
