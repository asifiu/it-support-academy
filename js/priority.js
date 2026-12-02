/* Ticket priority from impact and urgency (ITIL style priority matrix).

   impact:  1 = high (whole company / many users), 2 = medium (a team), 3 = low (one user)
   urgency: 1 = high (work stopped, deadline now), 2 = medium, 3 = low (can wait)

   Return a number 1-4 meaning P1 (critical) ... P4 (low).
   The Ticket trainer uses this to show the priority of every ticket you work.

   Every company draws its matrix a little differently. Example ideas:
   - high + high is always P1
   - one low value makes it at most P3?
   - should "one user, but CEO meeting in 5 minutes" (impact 3, urgency 1) be P2 or P3?

   The rule used here is the common ServiceNow-style matrix, the same one the Ticketing course and the
   Service desk simulator teach: turn both values into "how bad" points and add them.
     high + high = P1, high + medium = P2, medium + medium or high + low = P3, everything lower = P4.
   So "one user, CEO meeting in 5 minutes" (impact 3, urgency 1) is P3: urgent for one person, small impact. */
function calcPriority(impact, urgency) {
  const i = Number(impact), u = Number(urgency);
  if (![1, 2, 3].includes(i) || ![1, 2, 3].includes(u)) return null;
  const score = (4 - i) + (4 - u); // 2 (low + low) ... 6 (high + high)
  if (score >= 6) return 1;
  if (score === 5) return 2;
  if (score === 4) return 3;
  return 4;
}
