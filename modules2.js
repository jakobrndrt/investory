window.MODULES = window.MODULES || [];
window.MODULES.push(

/* ───────────────────────── 6 ───────────────────────── */
{
id:"funds", title:"Funds and ETFs", time:"35 min",
summary:"How funds and ETFs work, what they cost, UCITS and domicile, accumulating vs distributing, and how to choose.",
sections:[
{h:"Why funds exist", html:`
<p>A fund pools many investors' money and buys a basket of securities. For an ordinary investor this solves three problems at once: <b>diversification</b> (hundreds or thousands of holdings from one purchase), <b>convenience</b> (someone else handles the mechanics) and <b>access</b> (markets you couldn't easily buy directly).</p>
<div class="tablewrap"><table>
<tr><th>Wrapper</th><th>How it works</th><th>Notes</th></tr>
<tr><td>Mutual fund / UCITS fund</td><td>Bought and sold at the end-of-day price (NAV) via the manager or platform</td><td>Index or active; fees vary widely</td></tr>
<tr><td>ETF</td><td>A fund whose shares trade on an exchange all day</td><td>Usually passive; tiny fees; price may differ slightly from NAV</td></tr>
<tr><td>Index fund</td><td>Tracks a benchmark, either as mutual fund or ETF</td><td>The default core for most investors</td></tr>
<tr><td>Active fund</td><td>A manager picks holdings to beat a benchmark</td><td>Higher fees; majority lag after fees</td></tr>
<tr><td>Money-market fund</td><td>Very short-term debt; near-cash</td><td>Yield follows ECB rates; not guaranteed</td></tr>
<tr><td>Target-date / life-cycle fund</td><td>Automatically shifts from shares to bonds as retirement nears</td><td>Pension pillar II/III funds often work this way</td></tr>
<tr><td>ETC / ETN</td><td>Debt securities tracking gold, oil, crypto, etc.</td><td>Issuer risk: not a diversified fund</td></tr>
<tr><td>Closed-end fund / investment trust</td><td>Fixed number of shares, trades at premium or discount to NAV</td><td>Can use leverage; more complex</td></tr>
</table></div>`},

{h:"How an ETF really works", html:`
<p>An ETF issuer works with large <b>authorised participants</b> (banks and market makers). When demand for the ETF rises, they deliver the underlying shares to the issuer and receive new ETF shares to sell, and the reverse when demand falls. This <b>creation/redemption</b> mechanism keeps the ETF's price close to the value of what it holds. You, as a retail investor, only ever buy and sell on the exchange from other investors or market makers.</p>
<ul>
<li><b>Physical replication</b>: the ETF buys the actual securities (full replication or a representative sample). Simple and transparent.</li>
<li><b>Synthetic replication</b>: the ETF holds a basket plus a swap with a bank that pays the index return. Adds counterparty risk but can be tax-efficient for some markets.</li>
<li><b>Securities lending</b>: some ETFs lend holdings to short sellers for extra income. Fine if collateral is robust and income is shared.</li>
<li><b>Liquidity of an ETF</b> is only as good as what it holds. An ETF on illiquid bonds can trade at a discount in a panic.</li>
</ul>`},

{h:"Costs: the part you control", html:`
<p>The <b>total expense ratio (TER)</b> is the yearly fee taken from the fund. Broad global index ETFs typically charge roughly 0.07–0.25%; active funds often charge 1% or more. Add trading costs: brokerage fees, the bid-ask spread, and currency conversion. The difference looks small, yet compounds enormously:</p>
<div class="widget" data-widget="fees"></div>
<p>Beyond the TER, look at <b>tracking difference</b> (how far the fund's actual return lags its index, per year, net of everything). It is the real cost and sometimes beats the TER thanks to lending income.</p>`},

{h:"UCITS, KID and domicile", html:`
<p><b>UCITS</b> is the EU regulatory framework for retail-friendly funds: diversification limits, daily liquidity, segregated custody. EU retail investors are generally limited to UCITS products. In practice, US-listed ETFs (like SPY or VOO) aren't available to Estonian retail clients because they don't publish the EU's standardised <b>KID</b> (key information document), which shows costs and a 1–7 risk indicator. The European equivalent exists: for example, a UCITS S&P 500 ETF holds the same 500 companies.</p>
<p><b>Domicile</b> (where the fund is legally based) matters for tax at the fund level. Most European ETFs are domiciled in <b>Ireland</b> (ISIN starts with IE) or <b>Luxembourg</b> (LU). The reason is US dividend withholding: the US taxes dividends paid to foreign funds at 30% by default, but its treaty with Ireland lowers this to <b>15%</b>, while Luxembourg funds generally don't get the same treatment. For US-heavy exposure, an Irish-domiciled fund usually leaves you with more. Check the ISIN prefix on the fund's factsheet.</p>`},

{h:"Accumulating vs distributing", html:`
<p>Many funds come in two flavours of the same strategy. <b>Distributing (Dist)</b> pays dividends out to you as cash. <b>Accumulating (Acc)</b> reinvests them automatically inside the fund.</p>
<div class="tablewrap"><table>
<tr><th></th><th>Accumulating</th><th>Distributing</th></tr>
<tr><td>Dividends</td><td>Reinvested inside the fund</td><td>Paid to your account</td></tr>
<tr><td>Compounding</td><td>Automatic</td><td>You must reinvest (and pay for trades)</td></tr>
<tr><td>Tax timing outside special accounts</td><td>Deferred until you sell</td><td>Can be taxed when received</td></tr>
<tr><td>Suits</td><td>Long-term growth</td><td>Investors wanting regular income</td></tr>
</table></div>
<p>For an Estonian tax resident, an accumulating fund inside an investment account (investeerimiskonto) is a clean combination, because the account only triggers tax when you withdraw more than you put in (see module 9). Where tax rules differ by country, check yours rather than copying a foreign blog.</p>`},

{h:"Choosing a fund: a checklist", html:`
<ol>
<li><b>What index does it track</b> and is that what you want? MSCI World (developed only), MSCI ACWI or FTSE All-World (developed + emerging), S&P 500 (US only), STOXX 600 (Europe).</li>
<li><b>Domicile</b> (IE preferred for US-heavy exposure) and <b>UCITS</b> status.</li>
<li><b>TER</b> and tracking difference: lower is better, all else equal.</li>
<li><b>Size and age</b>: very small or new funds can close. Many investors prefer funds with at least ~€100 million in assets.</li>
<li><b>Replication</b>: physical is simpler.</li>
<li><b>Accumulating or distributing</b>, and the <b>currency</b> of the share class (EUR listing on Xetra or Euronext avoids extra FX).</li>
<li><b>Issuer</b>: large, established (e.g. Vanguard, iShares, Xtrackers, Amundi, SPDR).</li>
</ol>
<p>Example only, not a recommendation: Vanguard FTSE All-World UCITS ETF exists in an accumulating version (ticker VWCE, ISIN IE00BK5BQT80) and a distributing one (VWRL). A one-fund global portfolio like this is a legitimate, widely used approach.</p>
<p>Screening tools such as justETF or Morningstar let you filter by all of these criteria.</p>`},

{h:"Index vs active, and robo-advisors", html:`
<p>If you choose active funds, evaluate them by net performance versus their benchmark over at least five to ten years, and be aware that past outperformance rarely persists. <b>Robo-advisors</b> build and rebalance a portfolio of ETFs for you for a fee (often 0.2–0.8% on top of fund costs); useful if you want hands-off discipline, but compare the all-in cost against doing a simple index portfolio yourself.</p>`}
],
takeaways:[
"Funds give diversification in one purchase. ETFs are funds that trade like shares.",
"Costs compound: 1% a year can eat a quarter or more of final wealth over decades.",
"EU retail: UCITS products, with KID documents. Irish domicile usually beats Luxembourg for US-heavy funds.",
"Accumulating funds reinvest dividends and defer tax; distributing funds pay them out.",
"Check index, domicile, TER, tracking difference, size and issuer before buying."],
quiz:[
{q:"Why do many European ETFs hold US stocks through Irish domicile?", o:["Ireland has no taxes","The US–Ireland treaty cuts US dividend withholding from 30% to 15%","It is required by UCITS","Irish funds are guaranteed"], a:1, w:"Lower withholding tax at the fund level means more of the dividend stays in your return."},
{q:"What is the best measure of an ETF's true cost to track its index?", o:["The fund's marketing","Tracking difference","The ticker","Assets under management"], a:1, w:"Tracking difference captures all costs net of income such as securities lending."},
{q:"An accumulating ETF…", o:["Pays quarterly dividends to you","Reinvests dividends inside the fund","Always beats distributing","Cannot be sold"], a:1, w:"The dividends are automatically reinvested, compounding without you trading."},
{q:"Why can't Estonian retail investors usually buy US-listed ETFs like VOO?", o:["They are illegal everywhere","They lack the EU KID document required for retail sale","They cost too much","Estonia bans US stocks"], a:1, w:"PRIIPs rules require a KID for retail clients; EU-domiciled UCITS ETFs provide it."},
{q:"An ETC tracking gold differs from a diversified equity ETF mainly because…", o:["It has issuer/structure risk and no diversification","It pays high dividends","It is guaranteed","It holds many companies"], a:0, w:"ETCs are debt securities backed by the issuer's structure and track one commodity."}
]
},

/* ───────────────────────── 7 ───────────────────────── */
{
id:"other", title:"Other assets and derivatives", time:"30 min",
summary:"Real estate, gold and commodities, crypto, private markets, options, futures, CFDs, leverage and complex products.",
sections:[
{h:"Real estate", html:`
<ul>
<li><b>Direct ownership.</b> You get rent plus possible price growth, and leverage via a mortgage (which magnifies gains and losses). Costs: transaction costs, repairs, vacancy, taxes, management time. Risks: concentration in one property and city, illiquidity (selling takes months), and sensitivity to interest rates. Real estate has sometimes done well but is far less diversified than a stock fund.</li>
<li><b>REITs and listed property funds.</b> Shares in companies that own income-producing property. Liquid, diversified, pay high dividends, but they trade like shares and are rate-sensitive.</li>
<li><b>Real-estate crowdfunding and developer bonds.</b> Frequently <i>loans to developers</i>, not ownership of buildings. Your risk is the developer's credit, not property prices alone, and secondary markets can be thin. Read who ranks ahead of you in a default.</li>
</ul>`},

{h:"Gold and commodities", html:`
<p>Gold, oil, metals and crops produce no cash flows; their price depends on supply, demand and sentiment. Gold has acted as a crisis and inflation-scare hedge in some periods, but it has also gone nowhere for 15-year stretches. Commodity futures funds suffer from roll costs (the cost of replacing expiring contracts). Long-run research found balanced baskets of commodity futures offered some inflation protection but with large, long drawdowns. A common approach is a small allocation (0–10%) via a physically backed gold ETC if you want it at all.</p>`},

{h:"Crypto-assets", html:`
<p>Bitcoin and other crypto-assets have no earnings or coupons; their price rests on adoption, scarcity narratives and speculation. They have delivered extreme gains and drawdowns of 70–80% more than once. Additional risks: exchange failures and hacks, scams, and regulatory change. The EU's MiCA regulation now brings licensing rules for crypto service providers, but that doesn't protect you from price losses.</p>
<div class="warn"><b class="t">If you hold any</b><p>Treat it as speculation sized so that a 100% loss would not change your life, keep it separate from your core portfolio, and be aware that gains are generally taxable when realised; check EMTA's guidance for current treatment.</p></div>`},

{h:"Private markets", html:`
<p>Private equity, venture capital, private credit and infrastructure funds historically served institutions. New European vehicles (such as ELTIFs) are opening them to retail. Be sceptical: fees are high, valuations are model-based (which smooths reported volatility artificially), liquidity is limited or gated, and the best managers are rarely available to small investors.</p>`},

{h:"Derivatives: contracts, not ownership", html:`
<p>A <b>derivative</b> is a contract whose value depends on something else.</p>
<ul>
<li><b>Options.</b> A <i>call</i> gives the right to buy at a set price; a <i>put</i> gives the right to sell. You pay a <i>premium</i>, which decays as expiry nears ("time decay"). Buying options can lose 100% fast; selling them can lose far more than the premium collected.</li>
<li><b>Futures.</b> A commitment to buy/sell at a future date. Margin makes losses potentially larger than your deposit.</li>
<li><b>CFDs and spread bets.</b> Leveraged bets on price moves with no underlying asset. Regulators require brokers to publish the share of retail accounts that lose money, and it is typically around 70–80% or more.</li>
<li><b>Leveraged and inverse ETFs.</b> They reset daily, so over longer periods the result is not "2× the return". Example: a 2× fund on an index that goes +10% then −10% finishes at 1.2 × 0.8 = 0.96, down 4%, while the index itself is 1.1 × 0.9 = 0.99, down 1%. In choppy markets, the decay compounds.</li>
<li><b>Margin loans.</b> Borrowing to invest magnifies losses and can force a sale at the worst moment.</li>
</ul>
<p>Hedging with derivatives is a professional tool; for most individuals, derivatives are speculation. If you want to learn, use paper trading first.</p>`},

{h:"Complicated packages: structured products, unit-linked insurance", html:`
<p>Structured notes, endowment policies, unit-linked insurance and "capital-protected" products bundle a bond with an option or fund and wrap it in fees. The complexity often hides costs of 2–4% a year or more and issuer risk. A reliable test: if you cannot explain in two sentences exactly how the provider makes money, don't buy it.</p>`},

{h:"Overview table", html:`
<div class="tablewrap"><table>
<tr><th>Asset</th><th>Cash flow?</th><th>Liquidity</th><th>Main hazards</th></tr>
<tr><td>Deposits</td><td>Interest</td><td>High</td><td>Inflation, bank risk above guarantee</td></tr>
<tr><td>Govt bonds</td><td>Coupons</td><td>High</td><td>Rates, inflation, credit (weaker issuers)</td></tr>
<tr><td>Corporate bonds</td><td>Coupons</td><td>Medium–low</td><td>Credit, liquidity, rates</td></tr>
<tr><td>Shares</td><td>Dividends, growth</td><td>High</td><td>Market, concentration, valuation</td></tr>
<tr><td>Property (direct)</td><td>Rent</td><td>Low</td><td>Concentration, leverage, rates</td></tr>
<tr><td>REITs</td><td>Dividends</td><td>High</td><td>Rates, sector cycles</td></tr>
<tr><td>Gold</td><td>None</td><td>High</td><td>No yield, price swings</td></tr>
<tr><td>Crypto</td><td>None</td><td>High (24/7)</td><td>Extreme volatility, custody, scams</td></tr>
<tr><td>Private markets</td><td>Varies</td><td>Very low</td><td>Fees, valuation opacity, lock-ups</td></tr>
<tr><td>Derivatives</td><td>None</td><td>High</td><td>Leverage, time decay, total loss</td></tr>
</table></div>`}
],
takeaways:[
"Direct property concentrates risk and ties up money; REITs are liquid but rate-sensitive.",
"Gold and commodities pay no income; keep them small if used at all.",
"Crypto is speculation. Size it so that a total loss is survivable.",
"Leverage multiplies losses. Most retail CFD accounts lose money.",
"If you can't explain how a product makes money in two sentences, skip it."],
quiz:[
{q:"A 2× leveraged ETF on an index that goes +10% then −10% ends…", o:["Up 2%","Flat","Down 4%","Down 20%"], a:2, w:"1.20 × 0.80 = 0.96, so −4%, worse than the index's −1%."},
{q:"Real-estate crowdfunding often means you are…", o:["Owning a share of a building","Lending to a developer, so you take credit risk","Insured by the state","Earning guaranteed returns"], a:1, w:"Many platforms offer developer loans; your risk is whether the developer repays."},
{q:"Which is the main reason gold is not a 'cash-flow' investment?", o:["It pays dividends","It produces no income; the return depends on price changes","It is regulated like a bond","It is illegal"], a:1, w:"Gold has no coupon or earnings, so your return is price change alone."},
{q:"CFD brokers must disclose what about retail accounts?", o:["The share that lose money","The share that earn >50%","The brokers' revenue","Which stocks to buy"], a:0, w:"The disclosures typically show a large majority losing money."},
{q:"Time decay mainly hurts…", o:["Option buyers","Bondholders","Index fund holders","Savers"], a:0, w:"An option's time value shrinks toward expiry, so buyers lose value if the move doesn't happen in time."}
]
},

/* ───────────────────────── 8 ───────────────────────── */
{
id:"portfolio", title:"Risk, diversification and portfolios", time:"40 min",
summary:"Measuring risk, why diversification works, asset allocation, rebalancing, behaviour, and a simulator to see ranges of outcomes.",
sections:[
{h:"Measuring risk", html:`
<ul>
<li><b>Volatility</b> (standard deviation): the typical size of yearly swings. Global shares have run around 15–18% a year; bonds around 4–8%.</li>
<li><b>Maximum drawdown</b>: the biggest peak-to-trough fall. This tells you what you'd have to <i>endure</i>.</li>
<li><b>Correlation</b>: how two assets move together (+1 together, 0 unrelated, −1 opposite).</li>
<li><b>Sharpe ratio</b>: return above cash per unit of volatility. Useful for comparison, but misleading for assets with fat tails.</li>
<li><b>Sequence risk</b>: bad returns <i>early</i> in a withdrawal phase hurt far more than bad returns later, since you're selling at low prices.</li>
</ul>
<div class="callout"><b class="t">The risk that matters</b><p>Not whether prices wobble, but whether you will be forced to sell or tempted to bail at the bottom. Choose an allocation you can hold through a −35% year without touching it.</p></div>`},

{h:"Diversification: the closest thing to a free lunch", html:`
<p>When assets don't move in lockstep, combining them reduces the portfolio's swings more than it reduces its expected return. That is why a portfolio of 3,000 companies across 40 countries has a much smoother ride than any one of them. Layers of diversification: <b>companies</b>, <b>sectors</b>, <b>countries</b>, <b>asset classes</b> (shares, bonds, real assets) and <b>time</b> (investing regularly).</p>
<p>Two caveats. <b>False diversification</b>: owning five technology funds is not diversification. <b>Crisis correlation</b>: in panics, many risky assets fall together, so the protection comes mainly from the safe parts of the portfolio (high-quality bonds, cash).</p>`},

{h:"Asset allocation: the big decision", html:`
<p>How much you hold in shares versus bonds and cash explains most of the difference in portfolio outcomes between investors, far more than which individual funds you pick. Illustrative mixes (not advice):</p>
<div class="tablewrap"><table>
<tr><th>Mix (shares / bonds)</th><th>Character</th><th>Suitable for</th></tr>
<tr><td>100 / 0</td><td>Max growth, deep drawdowns (−50% possible)</td><td>Long horizon, high tolerance, stable income</td></tr>
<tr><td>80 / 20</td><td>Growth with a cushion</td><td>20+ year horizon</td></tr>
<tr><td>60 / 40</td><td>Classic balanced</td><td>10–15 years, moderate tolerance</td></tr>
<tr><td>40 / 60</td><td>Conservative</td><td>Near-term goals, low tolerance</td></tr>
<tr><td>20 / 80 or less</td><td>Capital stability</td><td>Close to spending the money</td></tr>
</table></div>
<p>Three things set your mix: <b>risk capacity</b> (can your finances absorb a loss?), <b>risk tolerance</b> (can your stomach?) and <b>risk need</b> (how much return do you need to reach the goal?). Rules of thumb like "bonds = your age" are starting points, not answers.</p>
<p>See what ranges of outcomes look like with the simulator. It uses <i>illustrative</i> assumptions that you can change:</p>
<div class="widget" data-widget="mc"></div>`},

{h:"Rebalancing", html:`
<p>Over time the winners grow and your mix drifts. <b>Rebalancing</b> returns it to target by selling a bit of what grew and buying what lagged, forcing a "buy low, sell high" discipline. Two simple methods: <b>calendar</b> (once a year) or <b>threshold</b> (when an asset class is 5 percentage points off target). The cheapest way is to direct <i>new contributions</i> to whatever is underweight. Inside an Estonian investment account, rebalancing creates no tax event, which makes it easier.</p>`},

{h:"Lump sum vs dollar-cost averaging", html:`
<p>If you have a lump sum, investing it all at once has historically beaten spreading it over months roughly two-thirds of the time, because markets rise more often than they fall. Phasing in lowers regret risk, since a crash right after you invest hurts less. Either is fine; the damage comes from waiting indefinitely. If you invest from salary, you are dollar-cost averaging automatically. Set up a standing order and don't touch it.</p>`},

{h:"Time horizon and withdrawals", html:`
<p>As a goal approaches, many investors shift gradually from shares to bonds and cash (a <b>glide path</b>), cutting the risk of a crash right before you need the money. In retirement, the oft-quoted "4% rule" came from US data: withdraw 4% of the starting portfolio in year one, then adjust for inflation, and it survived most 30-year periods. For Europeans or longer horizons, many planners use more conservative rates of 3–3.5% and flexible spending. Rules of thumb illustrate the idea; a real plan stress-tests several scenarios.</p>`},

{h:"The biggest risk: you", html:`
<div class="tablewrap"><table>
<tr><th>Bias</th><th>What it looks like</th><th>Antidote</th></tr>
<tr><td>Loss aversion</td><td>Losses hurt about twice as much as gains please, so you sell in panics</td><td>Pre-commit to rules; check less often</td></tr>
<tr><td>Recency</td><td>Assume whatever just happened will continue</td><td>Look at 30+ years of history</td></tr>
<tr><td>FOMO / herding</td><td>Buy because everyone is talking about it</td><td>Core-satellite with a hard cap on speculation</td></tr>
<tr><td>Overconfidence</td><td>Trade often, concentrate</td><td>Keep a decision journal</td></tr>
<tr><td>Home bias</td><td>Overweight your own country or employer</td><td>Own the global market</td></tr>
<tr><td>Disposition effect</td><td>Sell winners early, hold losers hoping to break even</td><td>Ask "would I buy this today?"</td></tr>
<tr><td>Anchoring</td><td>Fixate on your purchase price</td><td>The market doesn't know your cost</td></tr>
</table></div>
<p>Studies of fund investors (for example Morningstar's "investor return" research) consistently find that the typical investor earns less than the funds they hold, because they buy after rises and sell after falls. And "missing the best days" matters: the best days cluster right next to the worst, so those who flee also miss the bounce.</p>`},

{h:"A simple structure: core and satellite", html:`
<p>Put <b>80–95% in a low-cost, diversified core</b> (for example one global equity ETF plus a bond or cash component matching your risk), and cap anything exciting (single stocks, themes, crypto) at <b>5–20%</b> as a satellite. That gives you room to learn and scratch the itch without letting a mistake define your outcome.</p>
<div class="callout"><b class="t">Write an investment policy statement</b><p>One page: goal, horizon, target mix, rebalancing rule, what you will <i>not</i> do (e.g. "I won't sell during a drop of less than 40%"). Reading it in a crash is worth more than any forecast.</p></div>`}
],
takeaways:[
"Risk you need to survive is the drawdown you can hold through, not the standard deviation.",
"Diversification across companies, countries and asset classes reduces risk without proportionally reducing return.",
"Asset allocation drives outcomes. Pick a mix you can hold through −35%.",
"Rebalance with new money first, on a calendar or threshold.",
"Behaviour is the biggest risk. Automate, write rules, check rarely."],
quiz:[
{q:"Which of these is NOT genuine diversification?", o:["Global equity ETF","Shares plus government bonds","Five different technology sector funds","Equities across 40 countries"], a:2, w:"Five tech funds hold overlapping companies and move together."},
{q:"What does rebalancing do?", o:["Increases risk over time","Restores your target mix by trimming winners and adding to laggards","Guarantees higher returns","Avoids all taxes"], a:1, w:"It keeps risk aligned with your plan and enforces buy-low discipline."},
{q:"Sequence risk is most dangerous when…", o:["You are accumulating in your 20s","You begin withdrawals and markets fall early","Rates rise slowly","You hold bonds"], a:1, w:"Selling assets at low prices early in retirement locks in losses and drains the pot."},
{q:"Typical investor returns lag the funds they own mainly because of…", o:["High fees only","Poor timing: buying after rises and selling after drops","Taxes only","Index design"], a:1, w:"Behaviour gaps cost the typical investor a meaningful slice of return."},
{q:"A reasonable 'satellite' cap on speculative bets is about…", o:["50–60%","5–20%","90%","0%, never any"], a:1, w:"Small enough that a mistake won't ruin the plan, large enough to learn."}
]
},

/* ───────────────────────── 9 ───────────────────────── */
{
id:"estonia", title:"Costs, taxes and accounts in Estonia", time:"40 min",
summary:"Investment account (investeerimiskonto), tax rates, dividends, pension pillars II and III, brokers and declaring.",
sections:[
{h:"The cost stack", html:`
<p>Every layer takes a bite. Add them up before you buy: <b>fund TER</b> + <b>broker fees</b> + <b>bid-ask spreads</b> + <b>currency conversion</b> + <b>taxes</b>. A 0.2% fund bought for a flat €1 fee and held for 25 years is nothing; the same money in a 1.8% fund, or in a platform that charges 1% for FX each time, is a different outcome. Use the Tools tab to check.</p>`},

{h:"Tax basics for an Estonian resident", html:`
<div class="warn"><b class="t">Verify before you act</b><p>This is general education as of November 2026, not tax advice. Rates and rules change; confirm on emta.ee or with a tax professional.</p></div>
<ul>
<li><b>Personal income tax</b> is a flat <b>22%</b> in 2026. A planned rise to 24% was dropped, so it stays at 22%.</li>
<li>Under the <b>ordinary system</b>, gains from selling shares, funds or bonds are taxed in the year you sell, and losses can be offset against gains (declared in the annual tax return).</li>
<li>Estonia has no annual wealth tax on securities.</li>
<li>Declaration: file your income tax return via e-MTA; the deadline is <b>30 April</b> for the previous year.</li>
</ul>`},

{h:"The investment account (investeerimiskonto)", html:`
<p>This is Estonia's best-known tax tool for investors. According to the tax authority (EMTA):</p>
<ul>
<li>Only Estonian tax residents can use it to defer tax. It must be held with a bank, payment or e-money institution, or investment firm in a contracting state.</li>
<li>You buy financial assets <b>only with money held in the account</b>.</li>
<li>Income and gains inside are <b>not taxed as they arise</b>. Tax arises when <b>payments out of the account exceed total contributions</b>. The calculation is date-by-date, not by calendar year.</li>
<li>Buying and selling inside the account is <b>not declared</b>; you report contributions and payments (table 6.5 of the return, pre-filled if your bank sends the account report to EMTA).</li>
<li>Losses aren't deductible the usual way: they simply reduce the balance carried forward.</li>
<li>Foreign dividends are declared as contributions only if tax was withheld abroad; untaxed foreign dividends aren't declared.</li>
</ul>
<div class="callout"><b class="t">A simple example</b><p>You deposit €10,000 over time. It grows to €16,000. You withdraw €12,000. The excess over contributions is €2,000, taxed at 22% = €440. The remaining €4,000 inside the account keeps compounding with no tax until a later excess.</p></div>
<p>What it buys you: you can rebalance, switch funds and reinvest without paying tax each time, so more of your money compounds. The tool below shows how much that can be worth. It isn't a tax <i>exemption</i>: you still owe the tax when you take the gains out.</p>
<div class="widget" data-widget="eeacc"></div>`},

{h:"Dividends and withholding tax", html:`
<ul>
<li><b>Foreign dividends</b> are usually taxed at the source (e.g. 15% on US dividends under the treaty if the paperwork, such as W-8BEN, is in place); you may need to declare them and pay the difference to Estonia's rate, depending on the regime and treaty credits.</li>
<li><b>Funds</b>: the tax at fund level (see module 6) is built into the fund's returns. Accumulating funds don't pay you cash dividends.</li>
<li><b>Estonian companies</b> pay corporate income tax when they distribute profit, so shareholders who are resident individuals are generally not taxed again personally on those dividends. Inside an investment account, such dividends count as contributions.</li>
</ul>`},

{h:"Pensions: pillars II and III", html:`
<ul>
<li><b>Pillar I</b>: state pension, pay-as-you-go.</li>
<li><b>Pillar II</b>: funded, invested in funds you choose. The standard setup is 2% of your gross pay plus 4% from the social tax paid by your employer. You can raise your own part to 4% or 6%; more than 120,000 people had done so by 2026 according to LHV.</li>
<li><b>Pillar III</b>: voluntary. Contributions are deductible up to <b>15% of your taxable income, maximum €6,000 a year</b>, via an income-tax refund. Payouts are subject to tax at 22% or a reduced 10% depending on the circumstances; check conditions on pensionikeskus.ee.</li>
</ul>
<p><b>Recent reform.</b> In 2021 savers were allowed to withdraw their pillar II assets, and about a third did, a move the OECD considers harmful for retirement adequacy. A newer law, effective 1 November 2026, shortens the wait to rejoin from ten years to five and lets those who left in 2021–2022 re-enter; partial withdrawals and unrestricted resumption after a pause come from 1 January 2028. The OECD has also suggested reviewing the favourable tax treatment of pillar III payouts. Pension rules in Estonia have changed several times; check the Pension Centre before making a decision.</p>
<div class="callout"><b class="t">Is pillar II good value?</b><p>Compare after-fee returns of the funds you hold, the tax deduction on pillar III, and what you'd earn investing yourself. The state's matching contribution makes staying in pillar II hard to beat for most employees, but it's a personal call.</p></div>`},

{h:"Choosing a broker or platform", html:`
<p>Estonian options include the large banks (LHV, Swedbank, SEB, Luminor), and brokers like Lightyear, which offers an investeerimiskonto option. Evaluate by:</p>
<ul>
<li><b>Regulation</b>: authorised in the EU/EEA; assets held in your name or segregated. EU investor-compensation schemes generally cover broker failure up to a minimum of €20,000, not market losses.</li>
<li><b>Access</b>: UCITS ETFs you want, bonds, markets.</li>
<li><b>Costs</b>: commissions, custody, FX spread, inactivity fees.</li>
<li><b>Tax support</b>: investeerimiskonto availability and automatic reporting to EMTA.</li>
<li><b>Usability and exit</b>: how easy is it to transfer out?</li>
</ul>`},

{h:"A tax-aware routine", html:`
<ol>
<li>Open an investeerimiskonto with a provider that supports it and files the report with EMTA.</li>
<li>Set a monthly transfer from your salary account into it.</li>
<li>Buy a broad accumulating UCITS ETF (plus bonds or cash to match your risk).</li>
<li>Rebalance once a year using new contributions.</li>
<li>Only withdraw when you truly need the money, and keep an eye on the excess over contributions.</li>
<li>Each spring, check the pre-filled return and confirm the figures.</li>
</ol>`}
],
takeaways:[
"2026 personal income tax is a flat 22%; no wealth tax on securities.",
"The investment account defers tax until payouts exceed contributions: trades inside aren't declared.",
"Deferral isn't exemption. The tax is due when you take out the gain.",
"Pillar III contributions are deductible up to 15% of income, max €6,000; pillar II rules were reformed with effect 1 Nov 2026.",
"Pick a broker on regulation, access, costs and tax support."],
quiz:[
{q:"In the investeerimiskonto, when does tax arise?", o:["Every time you sell at a profit","When you withdraw more than you contributed","Every 31 December","Never"], a:1, w:"The tax is triggered by payments out exceeding total contributions."},
{q:"You deposit €8,000, it grows to €11,000, you withdraw €9,500. What is the excess over contributions?", o:["€0","€1,500","€3,000","€9,500"], a:1, w:"9,500 − 8,000 = €1,500, taxed at 22% = €330."},
{q:"The Estonian personal income tax rate for 2026 is…", o:["20%","22%","24%","Progressive up to 40%"], a:1, w:"The planned rise to 24% was cancelled; the rate stays at 22%."},
{q:"Pillar III contributions are deductible up to…", o:["5% of income, max €1,000","15% of taxable income, max €6,000","Unlimited","€10,000 flat"], a:1, w:"EMTA sets the limit at 15% of taxable income but no more than €6,000 per year."},
{q:"Which statement about the investment account is true?", o:["It makes investment gains tax-free forever","Trades inside the account are not declared","It is available to non-residents for tax deferral","Losses are fully deductible"], a:1, w:"Gains are deferred, not exempt; trades inside aren't declared; only residents can use the deferral."}
]
},

/* ───────────────────────── 10 ───────────────────────── */
{
id:"plan", title:"Your plan, and what can go wrong", time:"30 min",
summary:"A five-step plan, a checklist, how to spot scams, what to do in a crash, and where to learn more.",
sections:[
{h:"The five-step plan", html:`
<ol>
<li><b>Goal and horizon.</b> What is the money for and when do you need it? Separate buckets: emergency fund, short-term goals, long-term investing, retirement.</li>
<li><b>Buffer first.</b> 3–6 months of expenses in cash or a money-market fund; pay off expensive debt.</li>
<li><b>Allocation.</b> Pick a shares/bonds mix you can hold through −35% (module 8).</li>
<li><b>Vehicle.</b> Low-cost, diversified UCITS funds in a tax-efficient account (module 9). Use pillar II/III where it fits.</li>
<li><b>Automate and review.</b> Monthly standing order; rebalance annually; review the plan when life changes, not when markets move.</li>
</ol>`},

{h:"Your checklist (saved on this device)", html:`<div id="checklist"></div><p class="note">Ticks are stored in this browser only.</p>`},

{h:"Red flags and scams", html:`
<p>Investment fraud is common and increasingly sophisticated. Warning signs:</p>
<ul>
<li><b>Guaranteed or unusually high returns</b> ("10% a month", "risk-free arbitrage").</li>
<li><b>Pressure and urgency</b>: "offer ends today", "only 3 spots left".</li>
<li><b>Unsolicited contact</b> via WhatsApp, Telegram, Instagram or dating apps, followed by "a friend who trades crypto".</li>
<li><b>Fake platforms</b> that show growing profits but block withdrawals ("pay a fee/tax first").</li>
<li><b>Recovery scams</b> targeting victims of earlier fraud.</li>
<li><b>Impersonation</b>: deepfake videos of celebrities or politicians endorsing a platform.</li>
<li><b>Unlicensed firms</b>. Check the register of the Estonian Financial Supervision Authority (Finantsinspektsioon) and its warning lists, and your own country's regulator and ESMA registers.</li>
</ul>
<div class="warn"><b class="t">The test</b><p>If you can't verify the firm in an official register, if someone you've never met is pushing you, or if the return sounds unreal, stop. Real investing is boring.</p></div>`},

{h:"What to do in a crash", html:`
<ol>
<li><b>Don't act in the first 48 hours.</b> Most regret comes from panic selling.</li>
<li><b>Re-read your plan.</b> Is your horizon the same? If yes, nothing has changed except prices.</li>
<li><b>Keep contributing.</b> You're buying at lower prices.</li>
<li><b>Rebalance</b> if your thresholds are crossed: it makes you buy shares when they are cheap.</li>
<li><b>Check your buffer.</b> If you worry about job loss, top up cash, not by selling at a loss but via new savings.</li>
<li><b>Limit news.</b> Checking daily during a crash raises anxiety and impulsive trades.</li>
</ol>`},

{h:"When professional advice helps", html:`
<p>An adviser can be worth it for complex situations (business sale, inheritance, cross-border tax, early retirement) and for behavioural coaching. Prefer <b>fee-only</b> (flat or hourly) over commission-based, ask how they are paid, and be wary of products with high embedded fees. Compare the total cost with the plain index alternative.</p>`},

{h:"Keep learning", html:`
<p><b>Books</b></p>
<ul>
<li><i>The Little Book of Common Sense Investing</i> (John Bogle)</li>
<li><i>A Random Walk Down Wall Street</i> (Burton Malkiel)</li>
<li><i>The Intelligent Investor</i> (Benjamin Graham)</li>
<li><i>Triumph of the Optimists</i> (Dimson, Marsh, Staunton): the 100+ years of data behind this course's long-run numbers</li>
<li><i>The Psychology of Money</i> (Morgan Housel); <i>Thinking, Fast and Slow</i> (Daniel Kahneman)</li>
</ul>
<p><b>Official and data sources</b>: ECB (rates), EMTA (taxes), Pension Centre (pensionikeskus.ee), Nasdaq Baltic (market data), Finantsinspektsioon (regulation and warnings), justETF and Morningstar (fund screening).</p>
<div class="callout"><b class="t">Next steps</b><p>Play with the simulator using your own numbers, and write your one-page investment policy. Come back to the glossary any time a term trips you up.</p></div>
<p class="src">This course is educational and not personal investment, tax or legal advice. Past performance does not predict the future. You can lose money.</p>`}
],
takeaways:[
"Goal → buffer → allocation → vehicle → automate. In that order.",
"A written plan you'll re-read in a crash is worth more than any forecast.",
"Guaranteed returns, urgency and unsolicited contact are the three classic scam signs.",
"In a crash, do nothing for 48 hours, keep contributing, rebalance by rule.",
"Prefer fee-only advisers and low-cost, diversified funds."],
quiz:[
{q:"A new 'friend' on WhatsApp shows you a platform that doubles your money. Withdrawals need a 'tax' first. This is…", o:["A normal broker","A classic investment scam pattern","A bank product","A government scheme"], a:1, w:"Fake dashboards with blocked withdrawals and 'fee first' demands are textbook fraud."},
{q:"First step in a market crash?", o:["Sell everything","Pause and re-read your plan","Borrow to buy more","Check prices hourly"], a:1, w:"Most damage comes from impulsive action; the plan exists for exactly this moment."},
{q:"What is the proper order of priorities?", o:["Invest → emergency fund → debt","Emergency fund and expensive debt → then invest","Crypto → shares → bonds","Insurance last always"], a:1, w:"A buffer and clearing costly debt protect you from forced selling."},
{q:"How should you check whether a firm is licensed?", o:["Trust its website","Check the official regulator's register and warning lists","Ask the salesperson","Google reviews"], a:1, w:"Registers like Finantsinspektsioon's and ESMA's are the authoritative sources."},
{q:"Fee-only advisers are generally preferred because…", o:["They are cheaper always","Their pay doesn't depend on selling you products","They guarantee returns","They are government employees"], a:1, w:"That reduces conflicts of interest compared with commission-based advice."}
]
}

);
