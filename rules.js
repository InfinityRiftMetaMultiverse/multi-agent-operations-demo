// A supervisor and its team of agents
// The decision rules and invented sample data for this demo. No real customer data.
// decide(item, limit, seen) returns what happens to one item and why.
//   item  = one entry from samples
//   limit = the value of the slider on the page
//   seen  = an object kept for one run, used to spot repeats

const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const done = (out, why) => ({ result: "done", out, why });
const review = (out, why) => ({ result: "review", out, why });
const stop = (out, why) => ({ result: "stop", out, why });

const project = {
  title: "A supervisor and its team of agents",
  technology: "LangGraph",
  steps: [
    "Task arrives",
    "Supervisor picks",
    "Agent works",
    "Checker reviews",
    "Person approves",
    "State saved",
  ],
  setting: {
    label: "Agents may spend without asking up to",
    min: 0,
    max: 500,
    step: 25,
    value: 50,
    unit: " dollars",
  },
};

const samples = [
  { id: "A-131", in: "Research three suppliers for copper pipe" },
  { id: "A-132", in: "Pay invoice 771", m: 640 },
  { id: "A-133", in: "Pay software renewal", m: 30 },
  { id: "A-134", in: 'Follow up with a lead who replied "stop"' },
  { id: "A-135", in: "Research a supplier; machine restarted at step 3", res: 3 },
];

const decide = (r, k) => {
  const g = /pay|invoice/i.test(r.in)
    ? "Finance"
    : /lead|follow/i.test(r.in)
      ? "Sales"
      : "Research";
  if (/"stop"/.test(r.in))
    return stop(g + " agent stopped", "The person opted out, so nothing is sent");
  if (r.res)
    return done(
      g + " agent resumed at step " + r.res,
      "Saved state means steps 1 and 2 did not run twice",
    );
  if (r.m)
    return r.m <= k
      ? done(g + " agent paid " + money(r.m), "Within the " + money(k) + " limit")
      : review(
          g + " agent prepared " + money(r.m),
          "Over the " + money(k) + " limit, so a person approves",
        );
  return done(g + " agent finished, sources checked", "The checker found a source for each claim");
};

const run = (limit = project.setting.value) => {
  const seen = {};
  return samples.map((item) => ({ id: item.id, ...decide(item, limit, seen) }));
};

if (typeof module !== "undefined") module.exports = { project, samples, decide, run };
