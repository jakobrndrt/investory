/* Topics 2-4: trading, pensions, robo. Same lens format as topics.js. Not every segment has a note; missing ones fall back to the general text. */
window.TOPICS.push(
{
 id:'trade', title:'Trading and order mechanics', verified:'1 Dec 2026',
 summary:'What happens between tapping Buy and owning something: order types, price, execution, settlement and the rules around them.',
 overview:`<p>A trade is a chain: <b>order</b> → <b>routing</b> → <b>execution</b> → <b>confirmation</b> → <b>settlement</b>. Most user confusion and most regulatory attention sit in the gaps: the price shown is not the price paid, the order is not the fill, and the fill is not yet ownership.</p>
 <div class="callout"><b class="t">The one idea to keep</b><p>Every trade UI makes three promises, whether it says so or not: <b>price</b> (what I will pay), <b>certainty</b> (whether it will happen) and <b>speed</b> (when). An order type is a choice of which two to prefer. Market orders favour certainty and speed; limit orders favour price.</p></div>
 <p>Estonian: <i>korraldus</i> (order), <i>turuhinna korraldus</i>, <i>limiithinnaga korraldus</i>, <i>arveldus</i> (settlement), <i>ostu- ja müügihinna vahe</i> (spread).</p>`,
 mechanics:`<h2>Order types</h2><div class="tablewrap"><table><tr><th>Type</th><th>Does</th><th>Main risk</th></tr>
 <tr><td>Market</td><td>Fill now at the best available price</td><td>Price can differ from what was shown, worst in thin or fast markets</td></tr>
 <tr><td>Limit</td><td>Fill only at your price or better</td><td>May never fill; partial fills</td></tr>
 <tr><td>Stop (stop-loss)</td><td>Becomes a market order when a trigger price trades</td><td>Fills below the trigger in a gap; can trigger on a spike</td></tr>
 <tr><td>Stop-limit</td><td>Becomes a limit order at the trigger</td><td>May not fill at all in a fall</td></tr>
 <tr><td>Trailing stop</td><td>Trigger follows price at a distance</td><td>Whipsaw in volatile instruments</td></tr></table></div>
 <p><b>Time in force</b>: day, good-till-cancelled, immediate-or-cancel. <b>Auctions</b> at open and close set reference prices; many orders execute there.</p>
 <h2>Why the price moves under you</h2><p>The <b>bid-ask spread</b> is a cost on every round trip. In liquid index ETFs it is tiny; in small Baltic shares or thin bonds it can be large, so a market order can cost visibly more than a limit order. <b>Slippage</b> grows with order size and speed. Fractional shares and FX conversion add their own spreads, often not shown as a fee.</p>
 <h2>Settlement</h2><p>Ownership transfers at <b>settlement</b>, not at execution. In the EU it is T+2; the EU moves to T+1 on 11 October 2027 (the US moved to T+1 in 2024). Design consequence: show when cash is committed and when proceeds become withdrawable, and be clear about what can be reused before settlement.</p>
 <h2>Leverage and margin</h2><p>Margin lets a user trade more than their cash. Losses scale with it and a margin call can force sales at bad prices. Retail leverage products are separately restricted in the EU (see Complex products).</p>`,
 user:{
  general:`Most retail users treat the quote as a price and the Buy button as a purchase. They discover spreads, partial fills and settlement the first time something goes wrong. Teach through the flow, not through a glossary.`,
  seg:{
   never:{m:`“I press buy, I get it at that price.” No concept of order books, spreads or settlement.`,d:`Default to the simplest safe path: show estimated cost, total with fees and a one-line plain explanation. Hide advanced order types until asked.`,p:`Showing a live-flashing quote that implies a certain price.`},
   beginner:{m:`Knows “market” and “limit” as words; picks market for speed and does not see the cost.`,d:`Explain the choice in the order screen in one line each, with the effect in euros for this instrument.`,p:`Defaulting to market orders in thinly traded securities.`},
   intermediate:{m:`Uses limits, understands spread, wants cost transparency and clean confirmations.`,d:`Show spread, estimated total, order status and partial fills clearly; offer time in force and a review step.`,p:`Order status that updates too slowly or ambiguously.`},
   advanced:{m:`Uses stops, brackets and extended hours; cares about execution quality and latency.`,d:`Expose advanced order types and execution details on demand. Keep risk disclosure on stops (gap risk) and leveraged use.`,p:`Assuming expertise removes the need for clear warnings on stop behaviour.`},
   trader:{m:`High frequency, short horizon, may use margin. Speed and friction matter more than education.`,d:`Reliable, fast, honest. Show cumulative costs and realised results; keep margin and leverage warnings visible and per-session.`,p:`Rewards and streaks tied to trade counts.`},
   spec:{m:`Chasing big moves in small, volatile names and products. Stops feel like protection.`,d:`Show spread and volatility for thin names, gap risk on stops, and the maximum loss before confirming leveraged trades.`,p:`A stop-loss presented as a guarantee.`},
   passive:{m:`Wants to buy a fund monthly and be done.`,d:`Prefer recurring purchases and limit-style price protection; avoid pushing trading features at them.`,p:`Trading prompts and price alerts that turn a saver into a trader.`},
   anxious:{m:`Reacts to drops by selling at the worst time; stop-losses feel comforting.`,d:`Add a calm confirm step for sells in sharp falls, show what a sale locks in, and offer a scheduled-plan alternative to panic selling.`,p:`One-tap sell with no context in a crashing market.`},
   impulsive:{m:`Taps fast, follows tips and trends, underestimates cost.`,d:`Add a deliberate review screen with cost and a short pause on leveraged or illiquid products.`,p:`Confetti, haptics and instant success screens after a trade.`},
   retired:{m:`Needs reliable cash at known times; mistakes cost more because there is no time to recover.`,d:`Make settlement and cash availability very clear. Offer a plain-language explanation of what each order does.`,p:`Advanced order types shown by default.`}
  }},
 patterns:[
  {k:'protect',t:'Show the full cost before the confirm step',h:`<p>Estimated price, spread effect, fees, FX markup and total in euros on the review screen. If the quote is delayed or indicative, say so on the screen, not in a footer.</p>`},
  {k:'protect',t:'Price protection on market orders in thin markets',h:`<p>For illiquid instruments, default to a limit order or add a price collar and say what it does. Flag a wide spread before the user confirms.</p>`},
  {k:'protect',t:'Honest stop-loss language',h:`<p>A stop is a trigger, not a guarantee. Say that the fill can be below the stop price in a gap, in one sentence next to the field.</p>`},
  {k:'protect',t:'Clear order lifecycle',h:`<p>Show every state in plain words: submitted, partly filled, filled, cancelled, rejected, settled. Confirm cash committed and when funds are available.</p>`},
  {k:'protect',t:'No celebration at execution',h:`<p>Replace confetti and streaks with a neutral confirmation and the next-step information (what you now own, what it cost).</p>`},
  {k:'protect',t:'Extra friction for margin and leverage',h:`<p>Appropriateness gate, loss statistics for the product class, maximum-loss display and per-session reminders.</p>`},
  {k:'option',t:'One-tap vs review step',h:`<p>One-tap lowers friction for repeat investors; review improves comprehension and cuts errors. Segment it: one-tap for recurring plans, review for new instruments.</p>`},
  {k:'option',t:'Order types visible by default or on demand',h:`<p>Progressive disclosure fits novices; power users want direct access. A persistent toggle respects both.</p>`},
  {k:'option',t:'Fractional shares and extended hours',h:`<p>Fractions help small savers but add spread and execution complexity. Extended hours add thin-liquidity risk. Offer with plain warnings or not at all.</p>`}
 ],
 reg:[
  {r:'EU',verified:'1 Dec 2026',h:`<p><b>Best execution</b> duties apply to firms handling retail orders. <b>Payment for order flow (PFOF)</b> is prohibited under MiFIR Article 39a: it has applied across borders since 28 March 2024, and Germany’s transitional exemption for domestic business ended on 30 June 2026. <b>CFDs</b> are restricted for retail clients (see Complex products). <b>Settlement</b>: the EU moves to T+1 on 11 October 2027; the framework (delegated regulation and ESMA guidelines) was completed in October 2026.</p>`,src:['pfof-simmons','esma-cfd','t1-esma']},
  {r:'EE',verified:'1 Dec 2026',h:`<p>MiFID II best execution applies via the Securities Market Act. Settlement follows the EU timetable. Baltic order books are thin for many shares, which makes spread display and limit-order defaults especially relevant. No Estonian-specific trade-UI rule was found beyond the EU framework.</p>`,src:['sma-ee','t1-esma']},
  {r:'LV',verified:'1 Dec 2026',h:`<div class="warn"><b class="t">Lighter coverage</b><p>EU rules apply through national law and Latvijas Banka supervision. Confirm local detail with counsel.</p></div>`,src:['lv-law']},
  {r:'LT',verified:'1 Dec 2026',h:`<div class="warn"><b class="t">Lighter coverage</b><p>EU rules apply through national law and Bank of Lithuania supervision. Confirm local detail with counsel.</p></div>`,src:['lt-bol']},
  {r:'UK',verified:'1 Dec 2026',h:`<p>The UK banned PFOF in 2012; the FCA said it would review its position in 2026. Best execution is in COBS. T+1 settlement in the UK is planned for the same date as the EU, 11 October 2027 (industry reporting; check the FCA and HM Treasury).</p>`,src:['pfof-tradenews','fca-cobs']},
  {r:'US',verified:'1 Dec 2026',h:`<p>PFOF remains legal and common; brokers must still meet best-execution duties. In April 2026 the SEC approved FINRA’s replacement of the pattern day trader rules and the $25,000 minimum with intraday margin standards, effective 4 June 2026. T+1 settlement has applied since May 2024.</p>`,src:['finra-pdt']}
 ],
 pitfalls:[
  {t:'Quote treated as price',h:`<p>A flashing quote suggests a firm price. Show that the fill can differ and by how much, in thin markets especially.</p>`,seg:{exp:['never','beginner']}},
  {t:'Hidden spread and FX markup',h:`<p>“Zero commission” with wide spreads or FX markups is not zero cost. Show both in euros.</p>`,seg:{}},
  {t:'Market order in an illiquid name',h:`<p>The first large retail order in a thin share moves the price. Default to limit or warn.</p>`,seg:{approach:['picker','trader'],goal:['spec']}},
  {t:'Stop-loss as a safety promise',h:`<p>Users read a stop as insurance. It fails exactly when it is most wanted: gaps and halts.</p>`,seg:{behavior:['anxious'],goal:['spec']}},
  {t:'Dark pattern: celebratory execution',h:`<p>Rewards at the moment of trade reinforce frequency. See Digital engagement.</p>`,seg:{behavior:['impulsive'],approach:['trader']}},
  {t:'Settlement confusion',h:`<p>Users think proceeds are available instantly, or that cash is free after a buy. Show “available now” and “available on [date]”.</p>`,seg:{}},
  {t:'Margin by default',h:`<p>Enabling margin during onboarding because it is convenient. It should be a separate, explained, appropriateness-gated step.</p>`,seg:{approach:['trader'],behavior:['impulsive']}}
 ],
 sources:['pfof-simmons','pfof-tradenews','esma-cfd','finra-pdt','t1-esma','fca-cobs','sma-ee','lv-law','lt-bol']
},
{
 id:'pension', title:'Pensions, tax wrappers and decumulation', verified:'1 Dec 2026',
 summary:'Long-term saving containers, the rules that shape them, and the hard part: turning a pot into income.',
 overview:`<p>A <b>wrapper</b> is a container with its own tax and access rules (a pension pillar, an investment account, an ISA, a 401(k)). The investments inside can be identical; the outcomes differ because of <b>when tax is paid</b>, <b>who adds money</b> and <b>when you can take it out</b>. <b>Decumulation</b> is the second half of the journey: drawing an income that lasts.</p>
 <div class="callout"><b class="t">The one idea to keep</b><p>Accumulation is a savings problem; decumulation is a risk-management problem. The same person needs different designs for each, and most apps only serve the first.</p></div>
 <p>Estonian: <i>pensionisammas</i> (pillar), <i>II sammas</i>, <i>III sammas</i>, <i>investeerimiskonto</i>, <i>väljamakse</i> (payout), <i>pensioniiga</i> (pension age).</p>`,
 mechanics:`<h2>How wrappers differ</h2><div class="tablewrap"><table><tr><th>Question</th><th>What to ask of any wrapper</th></tr>
 <tr><td>Tax timing</td><td>Deductible going in and taxed coming out, or taxed going in and free coming out, or taxed when gains are realised?</td></tr>
 <tr><td>Contributions</td><td>Mandatory, automatic, voluntary? Does the employer or state add?</td></tr>
 <tr><td>Access</td><td>Locked until a given age? Partial or one-off withdrawal? Penalties?</td></tr>
 <tr><td>Investment choice</td><td>Default fund, lifecycle funds, free choice?</td></tr>
 <tr><td>Payout</td><td>Lump sum, scheduled drawdown, annuity?</td></tr></table></div>
 <h2>The Baltic picture</h2><ul>
 <li><b>Estonia</b>: three pillars (state pension, funded pillar II, voluntary pillar III) plus the investment account. Pillar II has been voluntary-to-leave since 2021; amendments in force from 1 November 2026 let people who left rejoin on easier terms, while rules for partial withdrawals and for resuming accumulation without restrictions apply from 1 January 2028.</li>
 <li><b>Latvia</b>: a state notional-account pillar I, a mandatory funded pillar II (about 5–6% of gross wage, depending on the source and year) and a voluntary pillar III with payouts from age 55.</li>
 <li><b>Lithuania</b>: pillar II is a private funded scheme (3% of salary plus a state top-up). From 2026 automatic enrolment ended and people could leave or withdraw part; reporting in April 2026 said about 40% of participants chose to withdraw all or part.</li></ul>
 <h2>Elsewhere</h2><p><b>UK</b>: workplace pensions with automatic enrolment, SIPPs, ISAs; pension freedoms allow flexible access from the minimum pension age. <b>US</b>: employer 401(k)s and IRAs (traditional and Roth) with required minimum distributions. These are well-known structures; details change with budgets, so check before building.</p>
 <h2>Decumulation mechanics</h2><p>Common income strategies: <b>annuity</b> (insurer pays for life, longevity risk transferred), <b>systematic withdrawal</b> (fixed percentage, flexible), <b>bucketing</b> (cash for near-term needs, growth for later), <b>guardrails</b> (cut spending after bad years). The risk that matters most is <b>sequence risk</b>: early losses plus withdrawals can cripple a pot even when average returns are fine. A fixed “4% rule” is a rule of thumb, not a guarantee.</p>`,
 user:{
  general:`Pensions feel distant, complex and boring until they feel urgent. People rarely know their balance, their fees or what income it will give. Designs that show <b>income, not balance</b> change the conversation.`,
  seg:{
   never:{m:`“Someone else handles that.” Does not know which pillars exist or what they hold.`,d:`Show a single, plain overview: what I have, what I will likely get per month, and one next step. Avoid jargon like “pillar” without a short explanation.`,p:`Dashboards that list pillars and funds without saying what it means for income.`},
   beginner:{m:`Knows there is a second pillar; unsure whether to stay in, top up or leave.`,d:`Offer a side-by-side of options with euro outcomes. State consequences of leaving (lost compounding, tax, state top-up) in plain language.`,p:`Framing withdrawal as free money.`},
   young:{m:`Pensions feel decades away; cash needs now compete.`,d:`Emphasise that small, regular contributions compound. Show the effect of starting five years earlier.`,p:`Making withdrawal the easiest, most prominent action.`},
   family:{m:`House, children and education compete with retirement.`,d:`Help weigh goals together; show effects of pausing contributions with a way to restart.`,p:`Treating pausing as permanent.`},
   preret:{m:`Wants to know “will I be okay?” Anxious about shortfalls.`,d:`Show income projection ranges, shortfall options (save more, work longer) and sequence-risk effect. Offer human guidance.`,p:`Catch-up risk via higher-risk funds.`},
   retired:{m:`Wants dependable income and to avoid mistakes. A target for scams.`,d:`Default to an income plan (drawdown schedule or annuity guidance), simple screens, scam warnings at payout and a human route.`,p:`Lump-sum default; complex multi-step withdrawal flows.`},
   retire:{m:`Anchored on a date and a number.`,d:`Show readiness and gaps. Separate need from risk capacity.`,p:`One number with false precision.`},
   handsoff:{m:`Defaults decide everything.`,d:`A safe, age-appropriate default; periodic one-page summaries; trigger a check when contributions stop or change.`,p:`Silent contribution pauses.`},
   anxious:{m:`Fears losing the pot, especially near retirement.`,d:`Show past drawdowns and recoveries, offer lifecycle de-risking explained plainly.`,p:`Alarming red balances.`},
   advanced:{m:`Optimises tax and wrapper placement.`,d:`Provide the full rules, contribution headroom and tax treatment on demand.`,p:`Hiding detail because “users don’t care”.`}
  }},
 patterns:[
  {k:'protect',t:'Show income, not only balance',h:`<p>Express the pot as a projected monthly amount with a range (good, typical, poor market), in today’s money. Balance alone is not meaningful to most people.</p>`},
  {k:'protect',t:'Make consequences of withdrawing explicit',h:`<p>Before any early withdrawal or exit: lost compounding in euros, tax due, loss of state top-up or employer match, and rejoining rules. Confirm after a pause, not on the same screen.</p>`},
  {k:'protect',t:'Default to continuing',h:`<p>For stopping or leaving flows, the default path should be to keep saving. Make leaving possible and easy to find, but never the highlighted action.</p>`},
  {k:'protect',t:'Cross-pillar overview',h:`<p>One view across state, funded and voluntary pillars and any wrapper accounts, so users see the total picture.</p>`},
  {k:'protect',t:'Scam protection at payout',h:`<p>At transfers and withdrawals, show a short scam check (unsolicited contact, guaranteed returns, pressure). The UK pensions regime has specific rules on this.</p>`},
  {k:'protect',t:'Decumulation defaults',h:`<p>Offer an income plan as the first path out: scheduled drawdown, guardrails or annuity guidance. Treat lump sum as one option with consequences shown.</p>`},
  {k:'option',t:'Auto-enrol with opt-out vs opt-in',h:`<p>Auto-enrolment raises participation but triggers opt-outs when the system feels coercive. Lithuania and Estonia show high withdrawal rates once exit became possible, so trust and clear value matter as much as the default.</p>`},
  {k:'option',t:'Guidance at the moment of choice',h:`<p>Human or guided support at withdrawal improves outcomes but costs money. Decide where it is mandatory, offered or on request.</p>`},
  {k:'option',t:'Lifecycle default vs choice menu',h:`<p>A lifecycle fund that de-risks with age is a strong default; a menu supports control but invites poor choices.</p>`}
 ],
 reg:[
  {r:'EU',verified:'1 Dec 2026',h:`<p>Pensions are mostly national. EU-level pieces include IORP rules for occupational schemes and the PEPP (pan-European personal pension) framework. <b>Automatic enrolment</b> was recommended by the Commission in its pension package. Investment advice around pensions falls under MiFID II suitability where it applies.</p><p class="note">EU-level pension rules were not re-checked today.</p>`,src:['esma-gl']},
  {r:'EE',verified:'1 Dec 2026',h:`<p>The Funded Pensions Act and Taxation Act amendments were adopted by the Riigikogu on 30 September 2026 and enter into force on 1 November 2026; changes to partial withdrawals and to resuming accumulation take effect on 1 January 2028. The investment account (<i>investeerimiskonto</i>) lets gains be taxed at withdrawal; the income tax rate stays at 22%.</p>`,src:['ee-p2-kpmg','ee-pens-fin','esma-cp17']},
  {r:'LV',verified:'1 Dec 2026',h:`<p>Three pillars: state notional accounts, mandatory funded pillar II (state-administered record keeping, privately managed investment) and voluntary pillar III with payouts from age 55. Pillar II contribution share has changed over time and sources differ (5% in the IMF 2025 paper, 6% in the OECD 2023 profile); confirm the current rate.</p><div class="warn"><b class="t">Lighter coverage</b><p>Check current rules with the State Social Insurance Agency or counsel.</p></div>`,src:['lv-p2']},
  {r:'LT',verified:'1 Dec 2026',h:`<p>Pillar II became voluntary from 2026: automatic enrolment ended, people receive invitations, and exit or part-withdrawal was allowed. By mid-April 2026 about 40% of participants (roughly 580,000) had chosen to withdraw all or part of their savings. The IMF has urged a comprehensive reassessment of the pension system.</p>`,src:['lt-p2','lt-p2-min','lt-imf']},
  {r:'UK',verified:'1 Dec 2026',h:`<p>Workplace pensions with automatic enrolment; pension freedoms allow flexible access. The FCA’s targeted support (live from 6 April 2026) and the proposed simplified advice (CP26/10) aim at pensions and investment decisions. The previously announced cut to the cash ISA limit from April 2027 was reported scrapped in October 2026; verify on gov.uk before designing around ISA limits.</p>`,src:['fca-ts','fca-cp2610','uk-isa']},
  {r:'US',verified:'1 Dec 2026',h:`<p>401(k) and IRA structures, with fiduciary and best-interest standards on advice (Regulation Best Interest for brokers, the fiduciary duty for advisers). Details of limits and required minimum distributions change often and were not re-checked today.</p>`,src:['sec-bi']}
 ],
 pitfalls:[
  {t:'Balance-only dashboards',h:`<p>A large number looks reassuring and means nothing. Show expected income and the shortfall to the goal.</p>`,seg:{}},
  {t:'Withdrawal as the main button',h:`<p>When exit is the most visible action, regret follows. Early withdrawals often hit young people hardest.</p>`,seg:{stage:['young'],behavior:['impulsive']}},
  {t:'Silent contribution pauses',h:`<p>A paused contribution that nobody notices can last years. Send a reminder at set intervals.</p>`,seg:{behavior:['handsoff']}},
  {t:'Lump sum as default',h:`<p>The pot feels like one big number to spend. Show what it supports per month first.</p>`,seg:{stage:['retired','preret']}},
  {t:'Fee compounding hidden',h:`<p>A small percentage fee over decades takes a large share of final value. Show it in euros over the horizon.</p>`,seg:{}},
  {t:'Scams at retirement',h:`<p>Pension pots attract fraud. Add friction and warnings at transfers to unfamiliar providers.</p>`,seg:{stage:['retired','preret']}},
  {t:'One-size lifecycle',h:`<p>A standard glide path ignores other assets, health and risk capacity. Let the user adjust within limits.</p>`,seg:{}}
 ],
 sources:['ee-p2-kpmg','ee-pens-fin','lv-p2','lt-p2','lt-p2-min','lt-imf','fca-ts','fca-cp2610','uk-isa','sec-bi']
},
{
 id:'robo', title:'Advice and robo-advice mechanics', verified:'1 Dec 2026',
 summary:'How automated and human advice are built: from questionnaire to portfolio, monitoring and the lines between information, guidance and advice.',
 overview:`<p><b>Advice</b> means a personal recommendation. <b>Robo-advice</b> automates it (or automates portfolio management) using a questionnaire, model portfolios and rules. The regulatory perimeter matters: the same screen can be <i>information</i>, <i>guidance</i> or <i>advice</i> depending on how personal it is and what the firm says.</p>
 <div class="callout"><b class="t">The one idea to keep</b><p>The algorithm is an adviser. If it recommends, it carries advisory duties: suitability, disclosure of how it works, monitoring, record-keeping, and a way for the client to understand and challenge the result.</p></div>
 <p>Estonian: <i>investeerimisnõustamine</i>, <i>robonõustamine</i>, <i>portfellihaldus</i> (portfolio management).</p>`,
 mechanics:`<h2>The pipeline</h2><ol><li><b>Profile</b> (see Risk profiling): knowledge, situation, objectives, tolerance.</li><li><b>Map</b> to a model portfolio from a limited menu (often 5–10 risk levels).</li><li><b>Implement</b>: buy low-cost funds or ETFs; fractional units; deposits split automatically.</li><li><b>Monitor</b>: drift, rebalancing triggers, cash flows.</li><li><b>Review</b>: re-profile on schedule and events; handle goals and life changes.</li><li><b>Report</b>: performance, costs, suitability statements, tax documents.</li></ol>
 <h2>Service models</h2><div class="tablewrap"><table><tr><th>Model</th><th>Who decides</th><th>Design burden</th></tr>
 <tr><td>Information / tools</td><td>User</td><td>Avoid personal recommendations without duties</td></tr>
 <tr><td>Guidance / nudges</td><td>User, steered</td><td>Fair and clear; avoid steering to firm products without basis</td></tr>
 <tr><td>Advice (human or robo)</td><td>Firm recommends, user decides</td><td>Full suitability, statements, records</td></tr>
 <tr><td>Portfolio management</td><td>Firm decides within a mandate</td><td>Suitability plus ongoing reports and mandate limits</td></tr></table></div>
 <h2>Typical features</h2><p>Automatic rebalancing, glide paths that lower risk as a goal approaches, tax-aware features where relevant (loss harvesting is mostly a US feature), fee models (percentage of assets, flat fee, fund cost only), and <b>hybrid</b> service with human access.</p>
 <h2>What can go wrong</h2><p>Hidden conflicts (own products preferred), stale profiles, mis-specified questionnaires, models that behave badly in stress, and a user who cannot tell what the robo actually does.</p>`,
 user:{
  general:`People hand judgement to the tool and later forget they did. Trust is high at the start and brittle in stress, so what the robo says during a fall matters as much as what it said at sign-up.`,
  seg:{
   never:{m:`“I don’t know anything, so tell me what to do.” High trust, low understanding.`,d:`Explain in one screen what the service does and does not do, what it costs, what can go wrong. Make the result understandable and the human route visible.`,p:`Skipping the explanation because the user clicks through.`},
   beginner:{m:`Likes the guidance and wants to learn gradually.`,d:`Show why each recommendation was made and offer short, in-context learning.`,p:`Using the questionnaire as a sales funnel.`},
   intermediate:{m:`Will compare to doing it themselves; wants cost clarity.`,d:`Show fees in euros versus self-directed alternatives and the portfolio’s exact holdings.`,p:`Over-selling automation to people who would prefer control.`},
   advanced:{m:`Distrusts black boxes; may use robo for one slice.`,d:`Provide transparency: holdings, methodology, rebalancing rules, and an easy way to carve out part of the money.`,p:`No access to underlying detail.`},
   delegated:{m:`Wants to outsource the decisions completely.`,d:`Be explicit about mandate, review cadence and limits. Make checking in effortless.`,p:`Assuming delegation means no communication.`},
   handsoff:{m:`Sets it and forgets it.`,d:`Scheduled check-ins, triggers for profile review, and clear alerts when the plan no longer fits.`,p:`Stale profile after years.`},
   anxious:{m:`Looks for reassurance in a fall.`,d:`Pre-written, calm messaging during drawdowns, with the plan and what it will do. Offer a human call.`,p:`Silence or alarming alerts at the worst moment.`},
   retired:{m:`Needs trust, simplicity and a human option.`,d:`Large type, plain words, a phone number, and clear statements.`,p:`App-only support.`},
   passive:{m:`Likes the index-fund logic; sensitive to fees.`,d:`Highlight low costs, broad diversification and the discipline of rebalancing.`,p:`Upselling thematic or active sleeves.`}
  }},
 patterns:[
  {k:'protect',t:'Explain how it works, in the flow',h:`<p>One screen before the questionnaire: what the tool is, what it uses, what it does not know about you, how often it updates. EU guidelines and SEC staff guidance both point at this.</p>`},
  {k:'protect',t:'Show reasoning for the result',h:`<p>“You answered X, so we limited equities to Y%.” Let the client see the effect of changing an answer, within suitability limits.</p>`},
  {k:'protect',t:'Cost transparency',h:`<p>Management fee, fund costs, transaction and FX costs, total in euros per year and over the horizon.</p>`},
  {k:'protect',t:'Conflict disclosure and neutral selection',h:`<p>If the model prefers the firm’s own funds, say so and justify it. Document cost and complexity alternatives.</p>`},
  {k:'protect',t:'Human fallback',h:`<p>A clear route to a person, especially in stress and at life events.</p>`},
  {k:'protect',t:'Stress-time communication plan',h:`<p>Draft the message for a 20% fall in advance: what happened, what the plan does, what the client does not need to do.</p>`},
  {k:'option',t:'Hybrid vs fully automated',h:`<p>Hybrid raises trust and cost; fully automated scales and lowers fees. Segment by balance size or complexity.</p>`},
  {k:'option',t:'Goal-based vs risk-based framing',h:`<p>Goal-based ties the money to purpose; risk-based is simpler to explain. Many services combine them.</p>`},
  {k:'option',t:'Number of risk levels',h:`<p>Fewer levels are easier to explain; more levels fit better. Five to ten is common.</p>`}
 ],
 reg:[
  {r:'EU',verified:'1 Dec 2026',h:`<p>MiFID II suitability applies to investment advice and portfolio management, including automated services. The ESMA guidelines (applying from 3 October 2023) expect extra client information about how automated tools work, plus regular monitoring and testing of them. Firms must assess cost and complexity of alternatives and document it.</p>`,src:['pwc-gl','esma-gl-apply','esma-cp17']},
  {r:'EE',verified:'1 Dec 2026',h:`<p>Providing investment advice or portfolio management requires an investment firm or credit institution licence under the Securities Market Act, with Finantsinspektsioon supervising.</p>`,src:['sma-ee','fi-ee']},
  {r:'LV',verified:'1 Dec 2026',h:`<div class="warn"><b class="t">Lighter coverage</b><p>Licensing sits with Latvijas Banka under national law implementing MiFID II. Confirm with counsel.</p></div>`,src:['lv-lb','lv-law']},
  {r:'LT',verified:'1 Dec 2026',h:`<div class="warn"><b class="t">Lighter coverage</b><p>The Bank of Lithuania supervises; confirm local detail with counsel.</p></div>`,src:['lt-bol','lt-cit']},
  {r:'UK',verified:'1 Dec 2026',h:`<p>Full advice follows COBS 9A suitability. Targeted support (live from 6 April 2026) allows suggestions to groups with common characteristics. CP26/10 proposes simplified advice. Where you sit on the spectrum is a design decision with legal consequences.</p>`,src:['fca-cobs','fca-ts','fca-cp2610']},
  {r:'US',verified:'1 Dec 2026',h:`<p>Robo-advisers are registered investment advisers owing a fiduciary duty. SEC staff guidance asks for clear disclosure of the service, how questionnaire inputs shape recommendations and the fees.</p>`,src:['sec-robo','sec-bi']}
 ],
 pitfalls:[
  {t:'Questionnaire as funnel',h:`<p>The flow is designed to conclude with a sale rather than a fit. Keep the result able to say “not now” or “more cash first”.</p>`,seg:{}},
  {t:'Black-box result',h:`<p>Trust built on opacity breaks in stress. Explain.</p>`,seg:{approach:['delegated'],exp:['never']}},
  {t:'Stale profile in a long relationship',h:`<p>Annual and trigger-based review, with reminders that find the user.</p>`,seg:{behavior:['handsoff']}},
  {t:'Silence in a downturn',h:`<p>The worst time to be quiet. Pre-plan messages and human outreach.</p>`,seg:{behavior:['anxious'],stage:['retired','preret']}},
  {t:'Own-product bias',h:`<p>Model portfolios made of in-house funds without justification. Cost and complexity alternatives must be assessed.</p>`,seg:{}},
  {t:'Calling advice “information”',h:`<p>Calling a personal recommendation “general information” does not change what it is. Match disclosures to the activity.</p>`,seg:{}},
  {t:'Over-promising automation',h:`<p>“Set it and forget it” with no review prompts, when life changes.</p>`,seg:{behavior:['handsoff']}}
 ],
 sources:['pwc-gl','esma-gl-apply','esma-cp17','sma-ee','fi-ee','lv-lb','lv-law','lt-bol','lt-cit','fca-cobs','fca-ts','fca-cp2610','sec-robo','sec-bi']
}
);
