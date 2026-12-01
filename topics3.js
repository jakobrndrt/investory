/* Topics 5-8: costs, engage, complex, esg. */
window.TOPICS.push(
{
 id:'costs', title:'Costs, charges and value', verified:'1 Dec 2026',
 summary:'Every way an investment costs money, how to show it honestly, and why percentages alone fail people.',
 overview:`<p>Costs are the one return component investors can control and the one least understood. They come as <b>fund costs</b> (ongoing charges, performance fees), <b>transaction costs</b> (commissions, spread, FX), <b>platform and custody fees</b>, <b>advice fees</b> and <b>taxes</b>. A product can look cheap on one line and expensive on the total.</p>
 <div class="callout"><b class="t">The one idea to keep</b><p>People compare what they can see. Show <b>total cost in euros per year and over the holding period</b>, in the same place and the same form for every product, so that comparison is possible and the cheapest option is not hidden.</p></div>
 <p>Estonian: <i>kulud ja tasud</i>, <i>kogukulu</i> (TER/ongoing charges), <i>tehingutasu</i> (transaction fee), <i>valuutavahetuse marginaal</i> (FX margin).</p>`,
 mechanics:`<h2>The cost stack</h2><div class="tablewrap"><table><tr><th>Layer</th><th>Examples</th><th>Visible?</th></tr>
 <tr><td>Product</td><td>Ongoing charges (TER), performance fee, entry/exit fee</td><td>KID and factsheet</td></tr>
 <tr><td>Trading</td><td>Commission, spread, market impact, FX conversion</td><td>Often partly hidden</td></tr>
 <tr><td>Platform</td><td>Account, custody, inactivity, withdrawal fees</td><td>Fee schedule</td></tr>
 <tr><td>Advice</td><td>Percentage of assets or flat fee</td><td>Contract</td></tr>
 <tr><td>Tax</td><td>Withholding, capital gains, wrapper effects</td><td>Rarely at point of sale</td></tr></table></div>
 <h2>Why percentages fail</h2><p>1% a year sounds like nothing. On a long horizon it removes a large share of the final pot, and it compounds against the investor. Fees in euros, cumulative and compared with a cheaper alternative, are easier to grasp. Use the <a href="#t-fees">fee drag tool</a> to see magnitudes.</p>
 <h2>Cost vs value</h2><p>Lowest cost is not always best, but cost must be weighed against value delivered. Regulators now ask firms to show value for money, not just disclose charges. Design implication: say what the user gets for each fee.</p>`,
 user:{
  general:`Most users cannot map a percentage onto their own money and rarely compare totals. A few notice only the headline fee (commission) and miss spread and FX.`,
  seg:{
   never:{m:`“Is it free?” Fees are an unknown unknown.`,d:`Show one total figure per year in euros with a simple breakdown. Say what the money pays for.`,p:`Fee tables with six percentages and no total.`},
   beginner:{m:`Sees commission, misses fund costs and spread.`,d:`Show cost in euros before purchase and a comparison to a cheaper, similar option.`,p:`Free-trade marketing that hides spread and FX.`},
   intermediate:{m:`Compares TER; may ignore tracking difference and trading costs.`,d:`Show all-in cost and, where available, tracking difference; link to the KID.`,p:`Surfacing only the headline ongoing charge.`},
   advanced:{m:`Reads the cost sections; wants precise methodology.`,d:`Provide the detailed cost breakdown including transaction costs and method notes.`,p:`Hiding methodology behind a single number.`},
   passive:{m:`Chose index funds for cost reasons.`,d:`Make cost the first-class comparison dimension and show cumulative savings.`,p:`Promoting expensive thematic products next to core funds.`},
   wealth:{m:`Long horizon where costs compound.`,d:`Show the lifetime cost in euros and the difference between cheap and expensive routes.`,p:`Treating small percentages as small.`},
   retire:{m:`Fees drag on a shrinking pot.`,d:`Show cost against expected income and what a lower-cost route would add.`,p:`Hidden advice fees on top of fund costs.`},
   trader:{m:`Thinks in commissions and spreads per trade.`,d:`Show cumulative trading costs over a period and net result after costs.`,p:`Showing only gross P&L.`},
   handsoff:{m:`Never reviews fees.`,d:`An annual one-page cost statement in euros with a plain “this is what you paid”.`,p:`No ex-post cost reporting that the user sees.`}
  }},
 patterns:[
  {k:'protect',t:'Total cost in euros, always',h:`<p>Annual and cumulative, at the same place for every product, before purchase and again in periodic statements.</p>`},
  {k:'protect',t:'Include the hidden layers',h:`<p>Spread, FX margin and transaction costs belong in the total, not in a footnote.</p>`},
  {k:'protect',t:'Show a cheaper comparable',h:`<p>Where a similar, cheaper product exists, show it. This is the intent behind EU cost-and-complexity assessment, and it is also good practice in non-advised flows.</p>`},
  {k:'protect',t:'Explain what each fee pays for',h:`<p>One plain line per fee: custody, management, advice, platform. Value must be visible.</p>`},
  {k:'protect',t:'Cumulative effect visual',h:`<p>A simple chart of value with and without costs over the horizon, tied to the user’s amount.</p>`},
  {k:'option',t:'Layered disclosure',h:`<p>Summary figure first, breakdown on tap, methodology below. Regulators favour layering as long as nothing is misleading. Decide what sits on top.</p>`},
  {k:'option',t:'Flat vs percentage pricing',h:`<p>Flat fees help big balances, percentage fees help small ones. Segment or let the user choose.</p>`},
  {k:'option',t:'Cost labels',h:`<p>Traffic-light labels for cost simplify choice but risk oversimplification. Test with the weakest segment.</p>`}
 ],
 reg:[
  {r:'EU',verified:'1 Dec 2026',h:`<p>MiFID II requires ex-ante and ex-post disclosure of costs and charges, including a total expressed in money. The PRIIPs KID shows costs for packaged products. The ESMA suitability guidelines require cost and complexity of alternatives to be assessed. The Retail Investment Strategy aimed at standardising cost information; the 12 November 2026 vote advanced the PRIIPs part and rejected the Directive part.</p>`,src:['ris-ac','ris-cms','pwc-gl']},
  {r:'EE',verified:'1 Dec 2026',h:`<p>EU cost disclosure rules apply via the Securities Market Act.</p>`,src:['sma-ee']},
  {r:'LV',verified:'1 Dec 2026',h:`<div class="warn"><b class="t">Lighter coverage</b><p>EU rules via national law. Confirm with counsel.</p></div>`,src:['lv-law']},
  {r:'LT',verified:'1 Dec 2026',h:`<div class="warn"><b class="t">Lighter coverage</b><p>EU rules via national law. Confirm with counsel.</p></div>`,src:['lt-bol']},
  {r:'UK',verified:'1 Dec 2026',h:`<p>The Consumer Duty includes a price and value outcome and a consumer understanding outcome. COBS requires disclosure of costs and charges.</p>`,src:['fca-cd','fca-cobs']},
  {r:'US',verified:'1 Dec 2026',h:`<p>Regulation Best Interest and the adviser fiduciary duty cover conflicts and fees; Form CRS gives a short relationship summary. These are well-established but were not re-checked today.</p>`,src:['sec-bi']}
 ],
 pitfalls:[
  {t:'Commission-free as a claim',h:`<p>Marketing zero commission while earning through spreads, FX or fund inducements. Say where the money comes from.</p>`,seg:{exp:['never','beginner']}},
  {t:'Percentages without euros',h:`<p>Users cannot map them to their own money.</p>`,seg:{}},
  {t:'Dark pattern: fee on exit',h:`<p>Burying withdrawal or transfer fees. Show them before commitment.</p>`,seg:{}},
  {t:'Hidden FX markup',h:`<p>Buying foreign shares and funds with an embedded exchange-rate margin. Disclose it per trade.</p>`,seg:{approach:['picker','trader']}},
  {t:'Comparing different cost bases',h:`<p>Showing TER for one product and all-in cost for another. Use the same basis.</p>`,seg:{}},
  {t:'Gross-only performance',h:`<p>Showing returns before costs. Show net.</p>`,seg:{approach:['trader']}}
 ],
 sources:['ris-ac','ris-cms','pwc-gl','sma-ee','lv-law','lt-bol','fca-cd','fca-cobs','sec-bi']
},
{
 id:'engage', title:'Digital engagement, gamification and influence', verified:'1 Dec 2026',
 summary:'How interface features change investor behaviour, what regulators found, and where design crosses from helping to steering.',
 overview:`<p><b>Digital engagement practices</b> (DEPs) are features that influence how often and how users trade or invest: notifications, streaks, points, prize draws, confetti, leaderboards, social feeds, copy-trading and influencer content. They can support learning and habit, or push risk-taking.</p>
 <div class="callout"><b class="t">The one idea to keep</b><p>Ask of every engagement feature: <b>does it increase the user’s outcome or only the firm’s activity?</b> Regulators increasingly treat design that raises trading and risk without improving outcomes as a conduct issue.</p></div>
 <p>Estonian: <i>mängustamine</i> (gamification), <i>teavitused</i> (notifications), <i>finfluentser</i>.</p>`,
 mechanics:`<h2>What the evidence says</h2><p>The UK FCA ran an online experiment with over 9,000 consumers. Push notifications raised the number of trades by 11% and points and prize draws by 12%; the share of trades in risky investments rose by 8% and 6% respectively. This is behaviour change at scale from small design elements.</p>
 <h2>Common features</h2><div class="tablewrap"><table><tr><th>Feature</th><th>Intended effect</th><th>Risk</th></tr>
 <tr><td>Push notifications on price moves</td><td>Return visits</td><td>Trading frequency, anxiety</td></tr>
 <tr><td>Streaks, badges, points</td><td>Habit</td><td>Activity for its own sake</td></tr>
 <tr><td>Prize draws, free stock</td><td>Acquisition, activity</td><td>Risk-taking, poor product choice</td></tr>
 <tr><td>Leaderboards, social feeds</td><td>Community</td><td>Herding, performance chasing</td></tr>
 <tr><td>Copy-trading</td><td>Delegated skill</td><td>Survivorship bias, concentration</td></tr>
 <tr><td>Influencer content</td><td>Reach</td><td>Undisclosed incentives</td></tr></table></div>
 <h2>Helpful engagement</h2><p>Goal progress, learning milestones, contribution reminders and calendar-based review prompts engage without rewarding trading.</p>`,
 user:{
  general:`Engagement works because it uses normal human tendencies: loss aversion, social proof, streaks, variable rewards. The same features help a saver build a habit and a speculator trade more.`,
  seg:{
   never:{m:`Intimidated; welcomes friendly prompts and rewards.`,d:`Use engagement for education and first steps, not for trades. Celebrate setting up a plan, not buying a product.`,p:`Welcome bonuses that encourage buying a risky asset first.`},
   beginner:{m:`Easily swayed by social proof and recent winners.`,d:`Show diversified examples and make social features less performance-oriented.`,p:`Leaderboards of top returns.`},
   intermediate:{m:`Wants control over alerts.`,d:`Granular notification settings, off by default for price moves.`,p:`Notification fatigue leading to muting everything, including important messages.`},
   advanced:{m:`Uses alerts as tools.`,d:`Rich, configurable alerts the user sets themselves.`,p:`Treating them as needing the same nudges as novices.`},
   impulsive:{m:`Reacts quickly, seeks stimulation and recognition.`,d:`No rewards tied to trading, a visible activity summary and optional cool-off limits.`,p:`Streaks, confetti, daily rewards.`},
   spec:{m:`Looking for excitement and big outcomes.`,d:`Neutral confirmations, loss information alongside gains and exposure summaries.`,p:`Highlighting best performers and meme names.`},
   trader:{m:`High activity, may enjoy features that speed trading.`,d:`Speed with sobriety: display realised costs and results, and cap risk features.`,p:`Rewards for trade counts.`},
   anxious:{m:`Notifications amplify worry.`,d:`Scheduled summaries rather than live alerts; calm language.`,p:`Red-and-down alerts on every drop.`},
   handsoff:{m:`Ignores most messages.`,d:`Few, important, scheduled messages that matter.`,p:`Nudges that suddenly encourage activity.`},
   passive:{m:`Wants the opposite of engagement: leave me alone.`,d:`Quiet by default, with a yearly review.`,p:`Treating low activity as a problem to fix.`},
   young:{m:`Mobile-native, influenced by social media and peers.`,d:`Careful on finfluencer content, clear sponsorship labels and no pressure for quick wins.`,p:`Social-driven FOMO.`}
  }},
 patterns:[
  {k:'protect',t:'No rewards tied to trading',h:`<p>No points, prize draws, streaks or celebratory screens for placing trades. If you reward anything, reward goal progress and learning.</p>`},
  {k:'protect',t:'Notifications off by default for price moves',h:`<p>Let users opt in. Keep important service messages (changes to terms, margin, fees) separate and clear.</p>`},
  {k:'protect',t:'Neutral execution feedback',h:`<p>Confirmation shows what was bought and what it cost, with no animation that rewards the act.</p>`},
  {k:'protect',t:'Label sponsored and incentivised content',h:`<p>Clear, prominent labels on paid or incentivised influencer posts, in the format where it is seen (including short video).</p>`},
  {k:'protect',t:'Do not steer toward higher-revenue products',h:`<p>Choice architecture must not favour products that earn more for the firm. Keep a written policy for nudges.</p>`},
  {k:'protect',t:'Activity mirror',h:`<p>Show the user how often they trade, the costs it created and the net result. Visibility alone changes behaviour.</p>`},
  {k:'option',t:'Educational engagement',h:`<p>Learning progress and goal milestones are defensible alternatives to trading-linked mechanics. Decide where your brand draws the line.</p>`},
  {k:'option',t:'Social features',h:`<p>Peer discussion can support learning; performance leaderboards invite herding. Offer discussion without ranking.</p>`},
  {k:'option',t:'Cooling-off and limits',h:`<p>Optional daily trade limits and pause tools. Opt-in respects autonomy; defaults for new risky users protect more.</p>`}
 ],
 reg:[
  {r:'EU',verified:'1 Dec 2026',h:`<p>ESMA’s digitalisation discussion paper proposes that engagement practices should not steer clients toward costlier or more profitable products for the firm, and that firms should keep written policies. The 2026 retail journey work points to better, layered, mobile-friendly information. MiFID II already requires information to be fair, clear and not misleading.</p>`,src:['esma-dep','esma-journey']},
  {r:'EE',verified:'1 Dec 2026',h:`<p>Finantsinspektsioon has flagged online promotion and finfluencers as a supervisory topic, so promotion and influencer content get attention beyond the product itself.</p>`,src:['fi-ee-ar']},
  {r:'LV',verified:'1 Dec 2026',h:`<div class="warn"><b class="t">Lighter coverage</b><p>EU rules apply; local supervisory attention not researched.</p></div>`,src:['lv-lb']},
  {r:'LT',verified:'1 Dec 2026',h:`<div class="warn"><b class="t">Lighter coverage</b><p>EU rules apply; local supervisory attention not researched.</p></div>`,src:['lt-bol']},
  {r:'UK',verified:'1 Dec 2026',h:`<p>The FCA experiment found push notifications and points/prize draws raise trading and risk-taking. The Consumer Duty and the financial promotions regime (including rules on high-risk investments) apply to engagement features and to influencer promotions.</p>`,src:['fca-dep','fca-cd','fca-ps2210']},
  {r:'US',verified:'1 Dec 2026',h:`<p>The SEC proposed rules on predictive data analytics and conflicts in 2023; the proposal was later withdrawn (this was not re-checked today). Reg BI conflicts and marketing-rule duties still apply to digital features that influence recommendations.</p>`,src:['sec-bi']}
 ],
 pitfalls:[
  {t:'Dark pattern: confetti and streaks',h:`<p>Variable rewards on trade placement raise frequency. Remove them.</p>`,seg:{behavior:['impulsive'],approach:['trader'],goal:['spec']}},
  {t:'Dark pattern: notification flood',h:`<p>Price alerts push users back in at the worst moments. Keep them opt-in.</p>`,seg:{behavior:['anxious']}},
  {t:'Finfluencer without disclosure',h:`<p>Paid posts that read like advice. Label and review.</p>`,seg:{exp:['never','beginner'],stage:['young']}},
  {t:'Leaderboards that rank returns',h:`<p>Reward risk-taking and survivorship bias.</p>`,seg:{exp:['beginner'],goal:['spec']}},
  {t:'Copy-trading as proven skill',h:`<p>Past results shown without risk and sample size.</p>`,seg:{exp:['never','beginner'],approach:['delegated']}},
  {t:'Engagement as a retention KPI',h:`<p>Optimising daily active use rewards the wrong behaviours in an investing app. Track outcomes.</p>`,seg:{}}
 ],
 sources:['esma-dep','esma-journey','fi-ee-ar','fca-dep','fca-cd','fca-ps2210','sec-bi']
},
{
 id:'complex', title:'Complex and high-risk products', verified:'1 Dec 2026',
 summary:'Leverage, derivatives, structured products and crypto: how risk is hidden and what rules and design stop harm.',
 overview:`<p>A product is <b>complex</b> when its risk, cost or payoff is hard for a retail investor to understand: leverage, embedded derivatives, path-dependent payoffs, unusual liquidity. <b>High-risk</b> is related but not identical: a plain share can be high-risk yet non-complex. Regulators treat both with extra friction.</p>
 <div class="callout"><b class="t">The one idea to keep</b><p>Where losses can exceed what the user expects, the interface must make <b>maximum loss</b> and <b>how often people lose</b> visible before commitment, not after.</p></div>
 <p>Estonian: <i>keerukas toode</i>, <i>finantsvõimendus</i> (leverage), <i>hinnavahelepingud</i> (CFDs), <i>krüptovara</i>.</p>`,
 mechanics:`<h2>Main groups</h2><div class="tablewrap"><table><tr><th>Group</th><th>Why it is risky</th></tr>
 <tr><td>CFDs and margin FX</td><td>High leverage, fast losses; most retail accounts lose money</td></tr>
 <tr><td>Options and futures</td><td>Leverage, time decay, unlimited loss on some strategies</td></tr>
 <tr><td>Leveraged and inverse ETPs</td><td>Daily reset: long-run result differs from a multiple of the index</td></tr>
 <tr><td>Structured notes</td><td>Issuer credit risk, capped upside, opaque costs</td></tr>
 <tr><td>Crypto-assets</td><td>Extreme volatility, custody risk, fraud, limited recourse</td></tr>
 <tr><td>Private and illiquid assets</td><td>Cannot sell quickly; valuation uncertainty</td></tr></table></div>
 <h2>What the evidence says about CFDs</h2><p>ESMA’s analysis of national data found that 74–89% of retail CFD accounts typically lose money, with average losses per client in the thousands of euros. Its 2018 measures cap retail leverage between 30:1 and 2:1 depending on the underlying, require a 50% margin close-out per account, negative balance protection, a ban on trading incentives and a standardised risk warning.</p>
 <h2>Crypto in the EU</h2><p>Under MiCA, crypto-asset service providers must be authorised; the transitional period for providers under national regimes ended across the EU on 1 July 2026. Estonia used the full transition, Latvia chose a shorter one and Lithuania ended it earlier, with a deadline of 31 December 2025.</p>`,
 user:{
  general:`Users meet these products via ads, friends and social media, usually with a story of someone who made money. The experienced ones know the risks; the new ones do not.`,
  seg:{
   never:{m:`Hears about crypto or “daily trading” from social media; sees it as a way to catch up.`,d:`Gate access: appropriateness check, plain loss statistics, cooling-off. Offer simpler alternatives first.`,p:`One-tap access to leveraged products from the home screen.`},
   beginner:{m:`Overestimates skill after small wins.`,d:`Show product-class loss statistics and a maximum-loss line for this trade. Cap exposure initially.`,p:`Demo accounts that are easier than live markets.`},
   intermediate:{m:`Knows leverage in theory; underestimates fast moves.`,d:`Margin and liquidation levels shown live; clear close-out rules.`,p:`Margin calls that arrive without warning.`},
   advanced:{m:`Uses options or futures for hedging or strategy.`,d:`Provide tools for risk analysis, greeks and scenarios. Keep disclosures.`,p:`Assuming appropriateness once is enough.`},
   spec:{m:`Wants asymmetric bets.`,d:`Separate speculation from core money; ask what share of net worth the sleeve is. Limit and warn.`,p:`Treating high risk as a feature.`},
   trader:{m:`Leverage is a tool.`,d:`Per-session risk summaries, negative balance protection and a daily loss limit option.`,p:`Rewards for volume.`},
   impulsive:{m:`Chases hot assets and moves fast.`,d:`Friction at order entry, cooling-off periods and a visible total exposure screen.`,p:`FOMO alerts on rising assets.`},
   thematic:{m:`Likes themes like AI or clean energy; leveraged ETPs look like a bigger bet on the same idea.`,d:`Explain daily reset and compounding, with a worked example.`,p:`Treating a 3x product as 3x the return over years.`},
   retired:{m:`Wants income; may be lured by high yields on structured products.`,d:`Keep complex products out of default flows and add a human check for large amounts.`,p:`High-yield structured notes sold as safe.`}
  }},
 patterns:[
  {k:'protect',t:'Appropriateness gate with real teeth',h:`<p>Questions that test understanding of leverage and loss, a clear result, and a firm warning when the product does not fit. Do not let users retake until they pass.</p>`},
  {k:'protect',t:'Product-class loss statistics',h:`<p>Show the percentage of retail accounts that lose money on this product class, in the same place as the risk warning. For CFDs in the EU the standardised warning includes this figure.</p>`},
  {k:'protect',t:'Maximum loss before confirm',h:`<p>Show the maximum loss for this exact order, in euros, and whether it can exceed the deposit.</p>`},
  {k:'protect',t:'Margin and liquidation transparency',h:`<p>Live margin level, the price at which positions will be closed, and a warning before it is reached.</p>`},
  {k:'protect',t:'Crypto custody and authorisation clarity',h:`<p>State who holds the assets, whether the provider is MiCA-authorised and what recourse exists.</p>`},
  {k:'protect',t:'No incentives on risky products',h:`<p>No bonuses, referral rewards or free stock tied to opening high-risk positions. This mirrors the EU CFD incentive ban.</p>`},
  {k:'option',t:'Offer or do not offer',h:`<p>Whether to serve complex products at all is a business and brand decision. Many mainstream providers do not.</p>`},
  {k:'option',t:'Demo mode',h:`<p>Demo accounts teach mechanics but can inflate confidence. If offered, show realistic costs and a prominent reminder of the live loss rate.</p>`},
  {k:'option',t:'Position size caps',h:`<p>Caps as a share of account value for new users reduce harm; they also reduce revenue.</p>`}
 ],
 reg:[
  {r:'EU',verified:'1 Dec 2026',h:`<p><b>CFDs and binary options</b>: ESMA measures (from 2018) cap retail leverage from 30:1 to 2:1, require a 50% margin close-out and negative balance protection, ban incentives and mandate a standard risk warning; binary options are banned for retail clients. <b>Complex products</b> trigger appropriateness checks for non-advised sales. <b>Crypto</b>: MiCA applies to service providers; the transitional period ended on 1 July 2026.</p>`,src:['esma-cfd','mica-esma','mica-baltics']},
  {r:'EE',verified:'1 Dec 2026',h:`<p>MiCA applies; Estonia used the full 18-month transition, so providers had until 1 July 2026 to be authorised. Many historically Estonia-registered crypto firms had to obtain MiCA authorisation or stop serving EU clients.</p>`,src:['mica-baltics']},
  {r:'LV',verified:'1 Dec 2026',h:`<p>Latvia chose a six-month MiCA transition; providers had to apply to Latvijas Banka by 30 June 2025 to continue pending a decision. CFD rules follow ESMA.</p>`,src:['mica-baltics','esma-cfd']},
  {r:'LT',verified:'1 Dec 2026',h:`<p>Lithuania closed its MiCA window early: providers without a licence by 31 December 2025 could not serve from 1 January 2026. CFD rules follow ESMA.</p>`,src:['mica-baltics','esma-cfd']},
  {r:'UK',verified:'1 Dec 2026',h:`<p>The FCA’s promotions rules for high-risk investments require prominent risk warnings, and has criticised late and truncated warnings. The UK retail CFD restrictions mirror the ESMA approach. UK crypto rules were not re-checked today.</p>`,src:['fca-hri','fca-ps2210']},
  {r:'US',verified:'1 Dec 2026',h:`<p>Options carry broker approval levels and risk disclosures (not re-checked today). Following FINRA’s intraday margin reform, day-trading margin rules changed from 4 June 2026. Crypto oversight is fragmented across agencies.</p>`,src:['finra-pdt']}
 ],
 pitfalls:[
  {t:'Leverage hidden as convenience',h:`<p>A margin toggle at onboarding. Make it a separate, gated, explained step.</p>`,seg:{approach:['trader'],behavior:['impulsive']}},
  {t:'Daily reset misunderstood',h:`<p>Leveraged ETPs held for months behave unlike their label. Show a worked example.</p>`,seg:{approach:['thematic'],exp:['beginner']}},
  {t:'Risk warning in a footer',h:`<p>The FCA criticised late and truncated warnings. Place the warning where the decision happens.</p>`,seg:{}},
  {t:'Dark pattern: bonus for opening a risky position',h:`<p>Incentives tied to risky products are banned for CFDs in the EU and are poor practice elsewhere.</p>`,seg:{behavior:['impulsive'],goal:['spec']}},
  {t:'Crypto custody ambiguity',h:`<p>Users believe they hold the asset when the firm does. Say who holds it and who is liable.</p>`,seg:{exp:['never','beginner']}},
  {t:'High yield as safe income',h:`<p>Structured and high-yield products pitched to income seekers. Use the appropriateness gate and a human check.</p>`,seg:{goal:['income'],stage:['retired','preret']}}
 ],
 sources:['esma-cfd','mica-esma','mica-baltics','fca-hri','fca-ps2210','finra-pdt']
},
{
 id:'esg', title:'Sustainable and ESG investing', verified:'1 Dec 2026',
 summary:'What ESG labels mean, what users believe they mean, and how the EU rules are changing.',
 overview:`<p><b>ESG</b> (environmental, social, governance) covers several different things: <b>risk integration</b> (ESG factors treated as financial risks), <b>exclusions</b> (avoid sectors), <b>best-in-class</b> selection, <b>transition</b> funds, <b>sustainable</b> investments and <b>impact</b> investing with measurable outcomes. Users usually treat them as one idea.</p>
 <div class="callout"><b class="t">The one idea to keep</b><p>An ESG label describes <b>how a fund is built</b>, not how safe or how profitable it is, and not always what the user imagines. Separate the label from risk, and say plainly what the label does and does not promise.</p></div>
 <p>Estonian: <i>jätkusuutlik investeerimine</i>, <i>ESG-fond</i>, <i>rohepesu</i> (greenwashing).</p>`,
 mechanics:`<h2>Vocabulary that matters</h2><div class="tablewrap"><table><tr><th>Term</th><th>Plain meaning</th></tr>
 <tr><td>ESG integration</td><td>Manager considers ESG factors as part of normal analysis</td></tr>
 <tr><td>Exclusions / screening</td><td>Avoid defined sectors (e.g. tobacco, weapons, coal)</td></tr>
 <tr><td>Best in class</td><td>Pick the better-scoring companies even in unpopular sectors</td></tr>
 <tr><td>Transition</td><td>Invest in companies moving toward lower impact</td></tr>
 <tr><td>Sustainable investment</td><td>Investment contributing to an environmental or social objective</td></tr>
 <tr><td>Impact</td><td>Intends measurable positive outcomes alongside return</td></tr></table></div>
 <h2>The EU framework today</h2><p><b>SFDR</b> currently sorts funds into Article 6 (no sustainability claims), Article 8 (promotes characteristics) and Article 9 (sustainable objective). These were disclosure categories, but many users read them as quality labels. <b>ESMA fund-name guidelines</b> require at least 80% of investments to meet the stated characteristics or objective before ESG or sustainability terms can be used in a fund name, with exclusions for some terms; funds had to comply by 21 May 2025.</p>
 <h2>What is changing</h2><p>The Commission proposed <b>SFDR 2.0</b> on 20 November 2025: three voluntary categories (Transition, ESG Basics, Sustainable) with a 70% investment threshold, replacing Articles 8 and 9. The Council agreed its mandate on 24 June 2026 and Parliament endorsed its position on 5 October 2026, so trilogue negotiations are next. Legal commentary suggests the new framework is unlikely to apply before early or mid-2029.</p>
 <h2>In advice</h2><p>Under MiFID II, advisers ask about sustainability preferences after the core suitability assessment, and until preferences are updated the client is treated as sustainability-neutral.</p>`,
 user:{
  general:`Many users want to “do good” and assume a label guarantees it. Others want returns first and treat ESG as a risk filter. Both can be disappointed by what a fund actually holds.`,
  seg:{
   never:{m:`“It means ethical and safe.”`,d:`Explain the label in one sentence and show what the fund excludes and holds. Do not imply lower risk.`,p:`A green leaf icon with no explanation.`},
   beginner:{m:`Wants a values fund; may not know what exclusions it applies.`,d:`Show top holdings, exclusions and a plain description of what “sustainable” means for this fund.`,p:`Assuming an Article 9 fund contains only green companies.`},
   intermediate:{m:`Knows labels differ; wants methodology.`,d:`Link to the disclosure documents and show the share meeting the criteria.`,p:`Marketing the label while hiding holdings.`},
   advanced:{m:`Reads SFDR disclosures; wants data like PAIs and carbon.`,d:`Provide the data layer and benchmark comparisons.`,p:`Over-simplifying detail they want.`},
   thematic:{m:`Invests by theme (clean energy, impact).`,d:`Show concentration risk separate from sustainability claims; explain theme overlap.`,p:`Treating theme exposure as diversification.`},
   passive:{m:`Wants a broad index with an ESG tilt.`,d:`Show tracking difference versus the standard index and what the tilt changes.`,p:`Promising lower costs and better returns together.`},
   wealth:{m:`Long-term, wants sustainability and growth.`,d:`Be neutral on return impact; show historic differences with caveats.`,p:`Claiming outperformance.`},
   retire:{m:`Wants stability; may add values.`,d:`Show risk first, label second.`,p:`Reading the label as risk reduction.`},
   delegated:{m:`Asks the robo for a sustainable portfolio.`,d:`Capture preferences after suitability and map them to the portfolio, with an explanation.`,p:`Letting the preference override risk limits.`}
  }},
 patterns:[
  {k:'protect',t:'Say what the label means and does not mean',h:`<p>One line: “This fund promotes environmental characteristics. It does not guarantee a particular outcome and is not lower risk.”</p>`},
  {k:'protect',t:'Show holdings and exclusions',h:`<p>Top holdings, excluded sectors and the share meeting the criteria. Let the user verify the claim against what they own.</p>`},
  {k:'protect',t:'Sequence: suitability first',h:`<p>Apply sustainability preferences after the risk and objective assessment, as in the EU guidelines. A values filter must not override risk fit.</p>`},
  {k:'protect',t:'Plain-language preference questions',h:`<p>Avoid unexplained jargon. Explain terms like “principal adverse impacts” and “sustainable investment” neutrally and without steering.</p>`},
  {k:'protect',t:'No performance claims from the label',h:`<p>Do not imply better returns or lower risk because the fund is labelled sustainable.</p>`},
  {k:'option',t:'Ask upfront or at recommendation',h:`<p>Asking at onboarding captures values early; asking at recommendation keeps the flow shorter. EU simplification of this step is signalled, so keep the module swappable.</p>`},
  {k:'option',t:'Values-first vs risk-first flow',h:`<p>Starting with values engages some users, but risk-first is safer. A hybrid can capture values early and apply them late.</p>`},
  {k:'option',t:'Label simplification',h:`<p>A simple badge helps scanning but invites misreading. Use it with the explanation in the same view.</p>`}
 ],
 reg:[
  {r:'EU',verified:'1 Dec 2026',h:`<p>SFDR disclosures (Articles 6, 8 and 9) remain in force. The Commission’s SFDR 2.0 proposal (20 November 2025) would introduce three categories; the Council mandate (24 June 2026) and Parliament endorsement (5 October 2026) lead into trilogues. ESMA fund-name guidelines apply with an 80% threshold; ESMA reported in December 2025 that they improved consistency and reduced greenwashing risk.</p><div class="warn"><b class="t">Unsettled</b><p>Categories, thresholds and dates may change in trilogue. Design for flexible labels.</p></div>`,src:['sfdr-ac','sfdr-ts','esma-names','esma-names-impact','pwc-gl']},
  {r:'EE',verified:'1 Dec 2026',h:`<p>EU rules apply directly or through national law. No separate Estonian ESG label regime was found.</p>`,src:['sma-ee']},
  {r:'LV',verified:'1 Dec 2026',h:`<div class="warn"><b class="t">Lighter coverage</b><p>EU rules apply; not researched separately.</p></div>`,src:['lv-lb']},
  {r:'LT',verified:'1 Dec 2026',h:`<div class="warn"><b class="t">Lighter coverage</b><p>EU rules apply; not researched separately.</p></div>`,src:['lt-bol']},
  {r:'UK',verified:'1 Dec 2026',h:`<p>The UK has its own Sustainability Disclosure Requirements and investment labels, plus anti-greenwashing rules. These were not re-checked today.</p>`,src:['fca-cd']},
  {r:'US',verified:'1 Dec 2026',h:`<p>No federal ESG label regime; fund-name and marketing rules and anti-fraud law apply. Politically contested; not re-checked today.</p>`,src:['sec-bi']}
 ],
 pitfalls:[
  {t:'Label read as quality or safety',h:`<p>Article 8 and 9 were disclosure categories, not ratings. Say what they are.</p>`,seg:{exp:['never','beginner']}},
  {t:'Greenwashing by name',h:`<p>A fund name implying more than the portfolio delivers. ESMA’s guidelines target this; your copy should not reintroduce it.</p>`,seg:{approach:['thematic']}},
  {t:'Preference overrides risk',h:`<p>A sustainable preference that pushes a cautious client into a concentrated theme.</p>`,seg:{approach:['thematic','delegated'],goal:['safety']}},
  {t:'Unexplained jargon in preference questions',h:`<p>Clients tick boxes they do not understand. Explain in plain terms, neutrally.</p>`,seg:{exp:['never','beginner']}},
  {t:'Performance promises',h:`<p>Implying higher returns for sustainable funds. Evidence is mixed; stay neutral.</p>`,seg:{goal:['wealth']}}
 ],
 sources:['sfdr-ac','sfdr-ts','esma-names','esma-names-impact','pwc-gl','sma-ee','lv-lb','lt-bol','fca-cd','sec-bi']
}
);
