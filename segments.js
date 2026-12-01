/* Segment model: five dimensions. Users can pick one value per dimension (or none). */
window.SEGMENTS = [
 {k:'exp', label:'Experience', vals:[
  {v:'never', l:'Never invested', d:'Has savings but no market exposure. Intimidated by jargon; may confuse investing with gambling or with saving.'},
  {v:'beginner', l:'Beginner', d:'A few investments so far (a fund, a pension, one app trade). Knows some words and often over- or under-rates own knowledge.'},
  {v:'intermediate', l:'Intermediate', d:'Invests regularly, understands diversification and fees, compares products, has lived through a downturn.'},
  {v:'advanced', l:'Advanced', d:'Uses several instruments, reads factsheets and filings, wants control and data. Usually still a retail client.'}
 ]},
 {k:'goal', label:'Goal', vals:[
  {v:'safety', l:'Safety net', d:'Money that must be there when needed. Capital stability matters more than growth.'},
  {v:'wealth', l:'Long-term wealth', d:'Ten-plus year horizon, wants growth, will face volatility on the way.'},
  {v:'retire', l:'Retirement', d:'Anchored on a date and a target income. Mixes risk need with risk tolerance.'},
  {v:'income', l:'Income', d:'Wants regular payouts. Often equates yield with safety.'},
  {v:'spec', l:'Speculation', d:'Seeks high returns and excitement; accepts large swings; may overrate skill.'}
 ]},
 {k:'approach', label:'Approach', vals:[
  {v:'passive', l:'Passive / index', d:'Low-cost diversified funds, few decisions, long holding periods.'},
  {v:'picker', l:'Stock picker', d:'Chooses individual shares or funds; concentration and conviction are the risks.'},
  {v:'trader', l:'Active trader', d:'Short horizons, frequent trades, sometimes leverage or derivatives.'},
  {v:'thematic', l:'Thematic / values-led', d:'Invests by theme or values (AI, clean energy, ESG). Concentration and label confusion are the risks.'},
  {v:'delegated', l:'Delegated / hands-off', d:'Wants someone or something else to decide: robo, manager, target-date fund.'}
 ]},
 {k:'behavior', label:'Behavior', vals:[
  {v:'anxious', l:'Anxious', d:'Watches balances, fear of loss dominates, at risk of selling at the bottom.'},
  {v:'impulsive', l:'Impulsive / overconfident', d:'Quick decisions, chases trends, underestimates risk.'},
  {v:'handsoff', l:'Hands-off', d:'Sets up once, ignores messages, relies on defaults.'},
  {v:'researcher', l:'Researcher', d:'Reads factsheets and forums, wants depth and control.'}
 ]},
 {k:'stage', label:'Life stage', vals:[
  {v:'young', l:'Early career', d:'Long horizon, low assets, volatile income, thin buffer.'},
  {v:'family', l:'Building a family', d:'Competing goals (home, education), dependants, limited slack.'},
  {v:'preret', l:'Approaching retirement', d:'Sequence risk, pending income change, tempted to catch up.'},
  {v:'retired', l:'Retired', d:'Draws income, health and cognition may change, a more vulnerable client group.'}
 ]}
];
