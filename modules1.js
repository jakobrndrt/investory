window.MODULES = window.MODULES || [];
window.MODULES.push(

/* ───────────────────────── 1 ───────────────────────── */
{
id:"basics", title:"The big picture", time:"25 min",
summary:"What investing is, why inflation matters, how compounding and risk really work.",
sections:[
{h:"What investing actually is", html:`
<p>Investing means giving up money today in exchange for the <i>expected</i> chance of having more money later. Everything in finance, however exotic it looks, is a variation on just two ideas:</p>
<ul>
<li><b>Lending</b>: you hand money to someone and they promise to pay it back with interest. Bank deposits, government bonds and corporate bonds all work this way. Your upside is capped (the interest), and your main risk is that the borrower can't pay.</li>
<li><b>Owning</b>: you buy a piece of something that produces profits or rent, or that others may later pay more for. Shares, property and (arguably) gold work this way. Your upside is open-ended, and so is your risk.</li>
</ul>
<p>Almost every other product is a wrapper around those two: funds hold bonds and shares, ETFs are funds that trade on an exchange, derivatives are contracts whose value depends on them.</p>
<div class="callout"><b class="t">The one rule that never breaks</b><p>Higher expected return always comes with higher risk, or higher cost, or both. Anyone promising high returns with no risk is either mistaken or selling something. We'll come back to this in the scams section at the end.</p></div>`},

{h:"Inflation: the silent tax on cash", html:`
<p>Prices rise over time. If your savings earn 2% while prices rise 3%, you can buy <i>less</i> next year even though your balance went up. What matters is the <b>real return</b>:</p>
<div class="formula">real return = (1 + nominal) ÷ (1 + inflation) − 1</div>
<p>Example: a deposit pays 3.0% and inflation is 2.5%. Real return = 1.030 ÷ 1.025 − 1 ≈ <b>0.49%</b>. Close to the shortcut "3.0 − 2.5 = 0.5", and the shortcut is fine for small numbers.</p>
<p>The euro-area central bank (ECB) aims for inflation of about 2% a year over the medium term. That sounds small, but at 2% the purchasing power of a euro halves in roughly 35 years. Holding only cash for decades is therefore not "safe". It is a guaranteed, slow loss against prices, in exchange for stability in the short run.</p>
<div class="callout"><b class="t">Rule of 72</b><p>Divide 72 by a yearly percentage to estimate years to double. 2% inflation: 36 years for prices to double. 7% return: about 10 years for money to double.</p></div>`},

{h:"Compounding: why time beats almost everything", html:`
<p>Compounding means you earn returns on your earlier returns. It starts slowly and then dominates. Play with the numbers below: change the years first, then the return, and notice which one moves the result more.</p>
<div class="widget" data-widget="compound"></div>
<p>Two things to notice. First, the later years contribute far more than the early ones, so <b>starting early and not interrupting the process</b> matter more than finding a slightly higher return. Second, set the annual cost to 1.5% and watch the final number drop sharply: small yearly costs compound against you just as returns compound for you. We explore that in the funds module.</p>`},

{h:"Risk is more than 'ups and downs'", html:`
<p>People often equate risk with volatility, meaning how much prices wiggle. That's one measure, but the real question is: <i>what could go wrong, and could I live with it?</i> Here are the main risks you'll meet, and which assets carry them.</p>
<div class="tablewrap"><table>
<tr><th>Risk</th><th>What it means</th><th>Where it bites</th></tr>
<tr><td>Market risk</td><td>Prices fall broadly, e.g. a recession or panic</td><td>Shares, most funds, crypto</td></tr>
<tr><td>Inflation risk</td><td>Returns don't keep up with prices</td><td>Cash, fixed-rate bonds</td></tr>
<tr><td>Interest-rate risk</td><td>Rising rates push existing bond prices down</td><td>Bonds, property, growth stocks</td></tr>
<tr><td>Credit risk</td><td>Borrower can't pay</td><td>Corporate bonds, weak governments, crowdfunding loans</td></tr>
<tr><td>Liquidity risk</td><td>You can't sell quickly at a fair price</td><td>Property, small-cap stocks, private assets, some bonds</td></tr>
<tr><td>Currency risk</td><td>Your asset is in USD but your bills are in EUR</td><td>Any non-euro asset</td></tr>
<tr><td>Concentration risk</td><td>Too much in one company, sector or country</td><td>Single stocks, themed funds, home bias</td></tr>
<tr><td>Behavioural risk</td><td>You panic-sell or chase hype</td><td>Everyone, always</td></tr>
</table></div>
<p>What does history say? The most-cited long-run dataset (Dimson, Marsh and Staunton, now published by UBS) covers markets since 1900. Its 2023 edition reported global shares delivering about <b>5% a year after inflation</b>, versus about <b>1.7%</b> for bonds. Shares paid more precisely <i>because</i> they were scarier: big, long drawdowns happened along the way. Past returns are not a promise, but the pattern (you are paid for bearing risk, and the payment is lumpy) has held across many countries and eras.</p>`},

{h:"Before you invest a euro", html:`
<p>Professionals sequence things in a particular order. Investing is step four, not step one.</p>
<ol>
<li><b>Emergency fund.</b> Typically three to six months of essential spending in an easy-access account. This is what stops you from selling investments at the worst time.</li>
<li><b>Expensive debt.</b> Paying off a 12% consumer loan is a guaranteed 12% return. No investment can promise that.</li>
<li><b>Protection.</b> Health, income and (if relevant) home or dependants insurance, sized sensibly.</li>
<li><b>Match money to time.</b> The shorter the time until you need it, the less risk it should carry.</li>
</ol>
<div class="tablewrap"><table>
<tr><th>Needed in…</th><th>Sensible home</th><th>Why</th></tr>
<tr><td>Under 2–3 years</td><td>Deposits, money-market funds, short-term government bonds</td><td>Shares can fall 30–50% and take years to recover</td></tr>
<tr><td>3–10 years</td><td>Mix of bonds and shares, leaning on the horizon</td><td>Some growth, with a cushion</td></tr>
<tr><td>10+ years</td><td>Mostly diversified shares, some bonds</td><td>Time absorbs volatility; inflation is the bigger enemy</td></tr>
</table></div>`},

{h:"Investing vs speculating vs gambling", html:`
<p>These aren't moral categories, just different bets. <b>Investing</b> relies on assets that produce cash flows or growth, bought at reasonable prices and diversified. <b>Speculating</b> bets on price moves alone (most day trading, most crypto trading, leveraged products). <b>Gambling</b> has negative expected value after costs and no underlying cash flows (casinos; most short-term derivatives for retail). If you speculate, ring-fence a small amount you can afford to lose entirely and never mix it with money you need.</p>`}
],
takeaways:[
"Investing = lending or owning. Everything else is packaging.",
"Judge returns after inflation. Cash is safe in the short run and a slow loser in the long run.",
"Time and low costs beat clever timing. Compounding is back-loaded, so don't interrupt it.",
"Risk is paid for. Higher expected return means higher risk, cost or both.",
"Emergency fund and expensive debt come first. Match risk to time horizon."],
quiz:[
{q:"Your savings earn 3% interest while inflation is 4%. What happened to your purchasing power?", o:["It grew by 3%","It fell by roughly 1%","It stayed the same","It grew by 1%"], a:1, w:"Real return ≈ nominal − inflation = −1%. Your balance rose, but prices rose faster."},
{q:"Using the Rule of 72, about how long does it take money to double at 6% a year?", o:["6 years","12 years","18 years","36 years"], a:1, w:"72 ÷ 6 = 12 years."},
{q:"Which is the better first move: invest €5,000 or pay off a 12% consumer loan?", o:["Invest, shares return 12% on average","Pay off the loan, it is a guaranteed 12% 'return'","Split evenly regardless of rates","Neither, hold cash"], a:1, w:"Debt repayment is a risk-free return equal to the loan rate. No investment can reliably match that."},
{q:"Money you will need for a house deposit in 18 months is best kept…", o:["Fully in a global stock ETF","In crypto for higher growth","In low-risk short-term holdings","In a single high-growth stock"], a:2, w:"With a short horizon, a drawdown may not have time to recover, so capital stability matters more than expected return."},
{q:"Long-run global data since 1900 suggest shares beat bonds mainly because…", o:["They never fall","Investors are paid for bearing larger, lumpier risks","Governments guarantee them","Bonds always lose money"], a:1, w:"Higher expected return compensates for higher risk, including big drawdowns along the way."}
]
},

/* ───────────────────────── 2 ───────────────────────── */
{
id:"rates", title:"Money, rates and the economy", time:"25 min",
summary:"Central banks, inflation, yield curves, and why interest rates move every asset price.",
sections:[
{h:"The central bank and the policy rate", html:`
<p>The European Central Bank (ECB) steers the cost of money across the euro area. Its main lever is the <b>deposit facility rate</b>, the interest banks earn on cash parked overnight with the ECB. That rate anchors short-term market rates such as Euribor, and indirectly the rates banks pay savers and charge borrowers.</p>
<p>The ECB tries to keep inflation near 2%. When inflation runs hot, it raises rates to cool demand; when the economy weakens and inflation falls short, it cuts. This push and pull is the heartbeat of financial markets.</p>
<div class="nowbox"><b class="t">Snapshot (checked Nov 2026)</b><p>The ECB's deposit rate was 2.00% through 2025, and the ECB's own table shows it at <b>2.25% from 17 June 2026</b>, a hike. In late October, press reports said markets were pricing possible further hikes by both the ECB and the Fed in December. Rates change; check <a href="https://www.ecb.europa.eu/stats/monetary/html/index.en.html" target="_blank" rel="noopener">the ECB's page</a> for today's figure.</p></div>`},

{h:"Rates move every price: present value", html:`
<p>An asset is worth the cash it will pay you, discounted for waiting and risk. A euro in ten years is worth less than a euro today, and the higher interest rates are, the less it is worth. The mathematics is simple:</p>
<div class="formula">present value = cash flow ÷ (1 + rate)<sup>years</sup></div>
<p>€1,000 due in 10 years is worth about €744 today at a 3% discount rate, but only about €614 at 5%. When market rates rise, the present value of <i>every</i> future payment shrinks. That is why:</p>
<ul>
<li>existing <b>bond prices fall</b> when yields rise (their fixed payments are now less attractive);</li>
<li><b>shares fall</b>, especially fast-growth companies whose profits are far in the future;</li>
<li><b>property</b> gets pressured, since mortgages cost more and rental yields look less attractive than bonds.</li>
</ul>
<p>The reverse holds when rates fall. If you remember one idea from this module, remember this one: <b>interest rates are gravity for asset prices</b>.</p>`},

{h:"Inflation and what it does", html:`
<p>Central banks track an index such as the euro-area HICP (harmonised consumer prices). Inflation comes from two broad sources: <b>demand-pull</b> (too much money chasing too few goods) and <b>cost-push</b> (energy, supply shocks, wages). An oil spike, for instance, can raise inflation while hurting growth at the same time, which is a nasty combination for policymakers.</p>
<p>For investors, the key distinction is <b>expected</b> versus <b>unexpected</b> inflation. Expected inflation is already built into prices and yields. Surprises are what move markets: an upside surprise can hit bonds and shares together, as happened in 2022 when both fell sharply because inflation and rates jumped at once.</p>`},

{h:"The yield curve", html:`
<p>Plot government bond yields against maturity (3 months, 2 years, 10 years, 30 years) and you get the yield curve. Its shape tells a story:</p>
<div class="tablewrap"><table>
<tr><th>Shape</th><th>What it means</th></tr>
<tr><td>Upward sloping (normal)</td><td>Longer lending pays more: compensation for time and inflation uncertainty</td></tr>
<tr><td>Flat</td><td>Markets are unsure; often a late-cycle transition</td></tr>
<tr><td>Inverted</td><td>Short rates above long rates: markets expect rate cuts ahead, often due to slowdown. In the US it has preceded most recessions, but with variable and long lags</td></tr>
</table></div>
<p>Policy rates set the <b>short end</b>. The <b>long end</b> is set by markets, which weigh expected inflation, expected future policy rates, and a "term premium" for tying money up (and for worries about government debt). That is why long yields can rise even when a central bank is cutting, as happened in several episodes when investors fretted about deficits.</p>`},

{h:"The cycle, and why markets look ahead", html:`
<p>Economies move through expansion, slowdown, recession and recovery. Markets, however, are <i>forward-looking</i>: share prices typically fall before the bad news shows up in the data and recover before the data turn. This is why "waiting until things look better" usually means buying after a big part of the recovery has already happened.</p>
<p>A rough map of what tends to do relatively well (this is a tendency, never a rule):</p>
<div class="tablewrap"><table>
<tr><th>Environment</th><th>Often favoured</th><th>Often hurt</th></tr>
<tr><td>Growth up, inflation low</td><td>Shares, credit</td><td>Cash (opportunity cost)</td></tr>
<tr><td>Growth down, inflation low</td><td>Government bonds, quality shares</td><td>Cyclical shares, junk bonds</td></tr>
<tr><td>Growth up, inflation high</td><td>Commodities, value, inflation-linked bonds</td><td>Long nominal bonds, long-duration growth</td></tr>
<tr><td>Growth down, inflation high (stagflation)</td><td>Cash, commodities, real assets</td><td>Almost everything financial</td></tr>
</table></div>
<p>The practical lesson is not to forecast regimes (professionals mostly fail at that), but to <b>hold a mix that can survive any of them</b>.</p>`},

{h:"Currencies: the hidden second bet", html:`
<p>Estonia uses the euro. If you buy a US share, you make two bets: on the company, and on the dollar against the euro. If the share rises 10% but the dollar falls 8% against the euro, your euro return is only about 1%. Over long periods currency effects often wash out, but over years they can be large. Some funds <b>hedge</b> currency, which removes the effect at a cost. For long-term equity investors, hedging is a debate rather than a necessity; for bonds it matters more, since bond returns are smaller and currency moves can swamp them.</p>`},

{h:"Right now: a reading of late 2026", html:`
<div class="nowbox"><b class="t">Market context, as of mid/late Nov 2026 (not advice)</b>
<p>• <b>Rates:</b> the ECB hiked to 2.25% in June 2026. The German 10-year Bund yield was reported near 3.4% in late October; France's 10-year was around 4.7% in late September, a visible gap that reflects investors' views on fiscal risk.</p>
<p>• <b>Bonds had a rough autumn:</b> in September, US long yields pushed to multi-decade highs (the 30-year near 5.5%) and the 10-year touched about 5%. Rising yields mean falling bond prices, exactly the mechanism above.</p>
<p>• <b>Shares:</b> a pullback tied to worries about AI spending hit US tech hardest in October and early November; by 13 November the S&P 500 was still about +10% for the year, and Europe's STOXX 600 had touched a record.</p>
<p>These snapshots go stale fast. Use them as a worked example of how rates, bonds and shares interact, not as a forecast. Sources are listed at the end of the course.</p></div>`}
],
takeaways:[
"The ECB's deposit rate anchors short-term rates; markets set long-term yields.",
"Higher rates reduce the present value of future cash flows, so bond, share and property prices tend to fall; the reverse when rates fall.",
"Surprises move markets, not expected inflation.",
"Markets look ahead, so timing the cycle is notoriously hard. Build a portfolio that survives several regimes.",
"Non-euro assets add a currency bet on top of the asset bet."],
quiz:[
{q:"Market interest rates rise sharply. What typically happens to the price of an existing fixed-rate bond?", o:["It rises","It falls","It stays fixed at par","It depends only on the issuer's profits"], a:1, w:"New bonds pay more, so older, lower-coupon bonds must trade at lower prices to compete."},
{q:"What does an inverted yield curve mean?", o:["Long-term yields are below short-term yields","All yields are negative","The central bank stopped setting rates","Stock prices will fall within a month"], a:0, w:"Inversion means short rates exceed long rates. It often signals expected slowdown and rate cuts, though timing is unreliable."},
{q:"A US share you own rises 10% in USD while USD falls 8% versus EUR. Roughly, what is your EUR return?", o:["+10%","+2%","+1%","−8%"], a:2, w:"1.10 × 0.92 ≈ 1.012, about +1%."},
{q:"Why is 'wait until the economy looks better' often a poor strategy?", o:["Markets only move on rumours","Markets are forward-looking and often recover before the data do","The economy never improves","Central banks forbid it"], a:1, w:"Prices move on expectations, so a large part of recoveries tends to happen before the news looks good."},
{q:"Which discount rate gives the larger present value for €1,000 due in 10 years?", o:["3%","5%","They are equal","Cannot be known"], a:0, w:"A lower discount rate shrinks future cash less. €1,000/1.03^10 ≈ €744; at 5% ≈ €614."}
]
},

/* ───────────────────────── 3 ───────────────────────── */
{
id:"bonds", title:"Bonds in depth", time:"35 min",
summary:"Government and corporate bonds: price vs yield, duration, credit risk, Estonian bonds, and how to buy.",
sections:[
{h:"What a bond is", html:`
<p>A bond is a loan you make to a government or company, packaged as a tradeable security. The key terms:</p>
<ul>
<li><b>Face value (par)</b>: what the issuer repays at the end, e.g. €1,000.</li>
<li><b>Coupon</b>: the yearly interest, quoted as a percentage of face value. A 3.5% coupon on €1,000 pays €35 a year.</li>
<li><b>Maturity</b>: when the principal is repaid.</li>
<li><b>Price</b>: bonds trade in the market, quoted as a percentage of face value. 98.5 means €985 per €1,000.</li>
<li><b>Yield</b>: the return you earn if you buy at today's price and hold to maturity. This, not the coupon, is the number that matters when comparing bonds.</li>
</ul>
<p>Example from the real world: in May 2026 the Republic of Estonia issued €1 billion of 10-year bonds with a 3.5% coupon, maturing 14 May 2036. They were priced at 99.098% of face value, so buyers paid slightly less than par and earned a yield a touch above 3.5%.</p>`},

{h:"The see-saw: price and yield", html:`
<p>Because the coupon is fixed, the only way a bond's return can adjust to changing market rates is through its price. When market yields rise, the price falls until the bond's yield matches; when yields fall, the price rises. <b>Price and yield move in opposite directions.</b></p>
<p>Try it. Set coupon 3.5% and yield 3.5% (price = 100). Now push the yield to 5.5% and watch the price. Then switch maturity to 30 years and repeat. Long bonds swing far more.</p>
<div class="widget" data-widget="bond"></div>`},

{h:"Duration: how sensitive is a bond?", html:`
<p><b>Duration</b> measures a bond's sensitivity to yield changes, in years. A handy approximation: if modified duration is 8, then a 1 percentage-point rise in yields cuts the price by about 8%. Duration grows with maturity and shrinks with higher coupons.</p>
<p>This is not a theoretical nicety. In 2022 and again in autumn 2026, long-dated government bonds posted heavy losses when yields jumped: bonds are "safe" from default but not from price swings. If you need the money at a fixed date, one trick is to match duration to your horizon: a bond held to maturity pays its face value regardless of what happened in between (assuming no default).</p>
<div class="callout"><b class="t">Rule of thumb</b><p>Short bonds (1–3 years): stable, low yield. Intermediate (5–7 years): balanced. Long (15–30 years): high yield, high price risk, and the biggest reaction to rates and inflation surprises.</p></div>`},

{h:"Credit risk, ratings and spreads", html:`
<p>Will the borrower pay you back? Rating agencies (S&P, Moody's, Fitch) grade this. <b>Investment grade</b> is BBB−/Baa3 and above; below that is <b>high yield</b> (also called "junk"). The extra yield over a safe government bond is the <b>credit spread</b>, and it is what you are paid for taking default risk.</p>
<div class="tablewrap"><table>
<tr><th>Rating band</th><th>Typical meaning</th></tr>
<tr><td>AAA to AA</td><td>Very strong; default rare</td></tr>
<tr><td>A to BBB</td><td>Solid, more sensitive to downturns</td></tr>
<tr><td>BB to B</td><td>High yield; meaningful default risk</td></tr>
<tr><td>CCC and below</td><td>Distressed</td></tr>
</table></div>
<p>Government bonds are not all alike either. Germany's Bund is the euro area's safest benchmark. Other euro members, such as France or Italy, pay more because investors demand compensation for fiscal risk. In late September 2026 France's 10-year yield was around 4.7% while Germany's was around 3.6%. The gap is the market's price for that difference in perceived risk. And a government that borrows in a currency it can print (the US) faces a different risk than a euro member that cannot.</p>
<div class="warn"><b class="t">Subordinated bonds can go to zero</b><p>Some bonds rank low in the payout queue and can be written off entirely if a bank is in trouble (so-called AT1 or "contingent convertible" bonds). In 2023 Credit Suisse's AT1 bonds were wiped out while shareholders received something. A higher coupon is a warning label on these.</p></div>`},

{h:"The menu of bond types", html:`
<div class="tablewrap"><table>
<tr><th>Type</th><th>What it is</th><th>Key risk</th></tr>
<tr><td>Treasury bills / short govt notes</td><td>Under ~1–2 years, near-cash</td><td>Reinvestment (rates may fall)</td></tr>
<tr><td>Government bonds</td><td>US Treasuries, German Bunds, French OATs, Italian BTPs, etc.</td><td>Interest-rate risk; credit for weaker issuers</td></tr>
<tr><td>Supranational / agency</td><td>EU, EIB, KfW: government-backed</td><td>Low credit risk; rate risk</td></tr>
<tr><td>Investment-grade corporate</td><td>Companies with solid ratings</td><td>Rate + moderate credit risk</td></tr>
<tr><td>High yield</td><td>Weaker companies, higher coupons</td><td>Default; behaves partly like shares</td></tr>
<tr><td>Inflation-linked</td><td>Principal adjusts with inflation</td><td>Real-yield changes; sometimes lower liquidity</td></tr>
<tr><td>Floating-rate notes</td><td>Coupon resets with short rates</td><td>Credit; income falls if rates fall</td></tr>
<tr><td>Zero-coupon</td><td>No coupon: bought at a discount</td><td>Very high duration</td></tr>
<tr><td>Convertibles</td><td>Bond that can convert into shares</td><td>Complexity; hybrid risk</td></tr>
</table></div>`},

{h:"Estonia and the Baltics", html:`
<p>For years, Estonian retail investors had no way to buy their own government's bonds. That changed in 2024: the Ministry of Finance offered a public retail bond with €100 units, a 3.3% fixed coupon, paid yearly, maturing 16 September 2026. Retail investors subscribed about €29 million; the bonds were listed on Nasdaq Tallinn, so they could be sold before maturity. It matured in September 2026.</p>
<p>The 10-year €1bn issue from May 2026 (3.5% coupon, due 2036) came in €1,000 denominations and was placed mostly with international institutional investors (Baltic buyers took only a small slice). It is listed, so brokers that support it can trade it. Check with yours for the minimum size.</p>
<p><b>Corporate bonds on Nasdaq Baltic First North</b> are mostly issued by real-estate developers and consumer-finance companies, in the €5–15 million range, often with coupons of 8–12%. That yield is the market telling you something: these are small, illiquid, often unsecured issuers, so bond-by-bond credit analysis matters, and concentration is the main danger. A few €1,000 positions across many issuers is very different from €20,000 in one.</p>
<div class="callout"><b class="t">Deposit insurance is not bond insurance</b><p>Bank deposits in the EU are protected up to €100,000 per person per bank. Bonds, funds and shares are not covered by that scheme. (Investor compensation schemes exist for broker failure but not for market losses.)</p></div>`},

{h:"How to hold bonds", html:`
<ul>
<li><b>Individual bonds, held to maturity.</b> You know the cash flows if the issuer pays. Pros: predictable. Cons: large minimums on many bonds (often €1,000+), concentration, and dealing spreads that can be wide for retail.</li>
<li><b>Bond ETFs/funds.</b> Instant diversification across hundreds of bonds, daily liquidity, low cost. They don't mature: the fund keeps replacing bonds, so it has a roughly constant duration rather than a fixed end date. Many have maturity-targeted versions ("2030 target maturity") that behave more like a single bond.</li>
<li><b>Ladders.</b> Buy bonds that mature in successive years; as each matures, reinvest at the long end. Smooths reinvestment risk.</li>
<li><b>Deposits and money-market funds.</b> For short horizons and the emergency fund these can beat bonds on simplicity.</li>
</ul>`},

{h:"What bonds do in a portfolio", html:`
<p>Bonds provide income, stability, and in many recessions a cushion when shares fall (because central banks cut rates). But the stock-bond relationship isn't constant: in 2022, when inflation was the shock, shares <i>and</i> bonds fell together. Don't expect bonds to protect against inflation scares. For that, short duration, inflation-linked bonds, cash or real assets matter.</p>`}
],
takeaways:[
"Price and yield move opposite. Duration tells you by how much.",
"Longer maturity = higher yield and bigger swings. Match bond duration to your horizon.",
"Credit spread is the payment for default risk. Very high coupons are a warning, not a gift.",
"Subordinated and AT1 bonds can lose everything. Deposit guarantees don't cover bonds.",
"Baltic corporate bonds: small issuers, illiquid, concentrated risk. Diversify or avoid.",
"Bond funds give diversification but no maturity date; in a rate shock they can lose double digits."],
quiz:[
{q:"A bond pays a 4% coupon. Market yields for similar bonds jump to 6%. What happens to its price?", o:["Rises above par","Falls below par","Stays at par","Becomes zero"], a:1, w:"Buyers can get 6% elsewhere, so this bond must trade at a discount to offer a competitive yield."},
{q:"Modified duration of 7. Yields rise 1 percentage point. The price falls roughly…", o:["1%","3.5%","7%","14%"], a:2, w:"Duration of 7 means about −7% for +1pp in yield."},
{q:"A small developer's bond pays 11% while a government bond pays 3.5%. The extra yield mainly reflects…", o:["Free money","Higher credit and liquidity risk","Tax treatment","Lower inflation"], a:1, w:"The credit spread compensates for the real chance of default and for being hard to sell."},
{q:"Are Estonian bank deposits and bonds both covered by the EU €100,000 deposit guarantee?", o:["Both","Only bonds","Only deposits","Neither"], a:2, w:"The guarantee covers deposits only. Bonds, shares and funds can lose value."},
{q:"A bond ETF differs from a single bond mainly because…", o:["It has no risk","It has no fixed maturity date and holds many bonds","It cannot lose money","It always pays more"], a:1, w:"The fund constantly replaces maturing bonds, so there's no date at which you are guaranteed par back."}
]
},

/* ───────────────────────── 4 ───────────────────────── */
{
id:"stocks", title:"Stocks in depth", time:"35 min",
summary:"What shares are, where returns come from, valuation, indices, factors and why diversification matters.",
sections:[
{h:"What a share is", html:`
<p>A share is a slice of ownership in a company. You are last in line when profits are paid out (after employees, suppliers, lenders and taxes), which is both why shares carry more risk than bonds and why they can capture all the upside. Key rights: a claim on <b>residual profits</b>, a vote on major decisions, and <b>limited liability</b>: you can lose what you paid but never more (unless you borrowed to buy).</p>
<p>If a company goes bankrupt, lenders are paid first; shareholders often get nothing. If it thrives, bondholders still only get their fixed interest while shareholders keep the surplus.</p>`},

{h:"Where share returns come from", html:`
<p>The return on a share has only three sources:</p>
<div class="formula">return ≈ dividend yield + earnings growth + change in valuation (P/E)</div>
<ul>
<li><b>Dividends and buybacks</b>: cash returned to shareholders.</li>
<li><b>Earnings growth</b>: the company makes more profit per share over time.</li>
<li><b>Valuation change</b>: the market pays a higher or lower price per euro of earnings. This is the volatile, unpredictable part, and the one that drives most one-year results.</li>
</ul>
<p>Over decades, dividends and earnings growth dominate. Over months, valuation swings dominate, and those swings are mostly sentiment and interest rates (see module 2).</p>`},

{h:"Valuation basics", html:`
<div class="tablewrap"><table>
<tr><th>Metric</th><th>Formula</th><th>Read as</th></tr>
<tr><td>P/E</td><td>Price ÷ earnings per share</td><td>How many years of profit you're paying for. 15 = cheapish, 25+ = expensive, depends on growth</td></tr>
<tr><td>Forward P/E</td><td>Price ÷ expected earnings</td><td>Uses analyst forecasts; optimistic by habit</td></tr>
<tr><td>CAPE (Shiller)</td><td>Price ÷ 10-year average inflation-adjusted earnings</td><td>Smooths the cycle; high CAPE has historically meant lower returns over the next 10+ years, but is useless for timing</td></tr>
<tr><td>P/B</td><td>Price ÷ book value per share</td><td>Useful for banks, insurers, asset-heavy firms</td></tr>
<tr><td>EV/EBITDA</td><td>(Market cap + net debt) ÷ operating profit</td><td>Compares companies with different debt levels</td></tr>
<tr><td>Dividend yield</td><td>Annual dividend ÷ price</td><td>Income, but high yield can signal trouble</td></tr>
<tr><td>Earnings yield</td><td>Earnings ÷ price (inverse P/E)</td><td>Compare with bond yields: the gap is the equity risk premium</td></tr>
</table></div>
<p>Cheap does not mean good (it may be cheap because the business is dying) and expensive does not mean bad (growth may justify it). Valuation is best used as a rough long-term guide: high valuations lower expected future returns, but markets can stay expensive for years.</p>`},

{h:"Indices and market capitalisation", html:`
<p><b>Market capitalisation</b> = share price × number of shares. Most major indices are <b>cap-weighted</b>: a company worth ten times another has ten times the weight. That makes index funds a passive bet on "the market as it is", and also means they get more concentrated as the winners grow. By late 2026 a handful of US technology companies account for an unusually large share of the S&P 500, and the October–November 2026 pullback showed what that concentration feels like: a few AI-related stocks dragged the whole index.</p>
<p>Alternatives: <b>equal-weight</b> (more small caps), <b>price-weighted</b> (the Dow, a quirk of history), and <b>factor or smart-beta</b> indices (value, quality, momentum, low volatility). Each has a case; none is free of trade-offs.</p>
<div class="callout"><b class="t">Fun fact worth knowing</b><p>Research on the full US stock universe has found that a small minority of stocks account for most of the long-run gains of the market; the typical single stock does worse than the index and sometimes worse than Treasury bills. That is the strongest argument for owning the whole market instead of picking.</p></div>`},

{h:"Styles, sectors and factors", html:`
<ul>
<li><b>Size</b>: large, mid, small caps. Small caps are more volatile and historically earned a premium that has been inconsistent.</li>
<li><b>Style</b>: <i>growth</i> (fast-growing, high P/E) vs <i>value</i> (cheaper relative to fundamentals). They take turns leading, sometimes for a decade.</li>
<li><b>Sectors</b>: 11 standard sectors (technology, health care, financials, energy, utilities, etc.). <i>Cyclical</i> sectors follow the economy; <i>defensive</i> ones (utilities, staples, health care) hold up better in downturns.</li>
<li><b>Factors</b>: persistent traits such as value, momentum, quality and low volatility. Evidence for them is real but modest, uneven, and eroded once costs and crowding are accounted for.</li>
</ul>`},

{h:"Things companies do that affect you", html:`
<ul>
<li><b>Dividends</b>: cash payouts. The price drops by about the dividend on the ex-date, so dividends are not "free money".</li>
<li><b>Buybacks</b>: the company repurchases its own shares, raising each remaining share's claim.</li>
<li><b>Stock splits</b>: more shares at a lower price each: cosmetic, no change in value.</li>
<li><b>Rights issues and share offerings</b>: new shares are sold, diluting existing holders unless they participate.</li>
<li><b>IPOs</b>: first public listings. Hype is the norm; research on IPOs often finds weak long-run returns for buyers who pile in at listing. Treat them as speculation, not as a bargain.</li>
<li><b>Mergers and takeovers</b>: the target's price usually jumps, the acquirer's often falls.</li>
</ul>`},

{h:"Active versus passive", html:`
<p>An <b>index fund</b> tries to match the market at minimal cost. An <b>active fund</b> tries to beat it. After fees, the majority of active funds fail to beat their benchmark over long periods, and the ones that do are hard to identify in advance. Because every active euro that outperforms must be matched by one that underperforms, and active funds charge more, the arithmetic favours passive on average. This does not mean markets are perfectly efficient. It means the hurdle is high and most people don't clear it.</p>`},

{h:"A quick method for looking at a company", html:`
<ol>
<li><b>What does it sell, and to whom?</b> Can you explain it in two sentences?</li>
<li><b>Is revenue growing?</b> Faster or slower than the industry?</li>
<li><b>Margins and cash flow.</b> Profit on paper is not cash in the bank.</li>
<li><b>Debt.</b> Can it survive a downturn and higher rates?</li>
<li><b>Moat.</b> Brand, network effects, cost advantage, switching costs: what stops competitors?</li>
<li><b>Valuation.</b> What growth is already priced in?</li>
<li><b>What would prove me wrong?</b> Write it down before you buy.</li>
</ol>
<p>If you hold individual shares, keep them as a minority "satellite" around a diversified core (see module 8).</p>`}
],
takeaways:[
"Shares are residual claims: highest upside and highest risk on a company's capital structure.",
"Returns = dividends + earnings growth + change in valuation. The last is the noisy one.",
"High valuations lower long-run expected returns but are poor timing tools.",
"Cap-weighted indices concentrate in winners; know what you really own.",
"A small share of stocks creates most of the market's gains. Diversify rather than pick.",
"After fees, most active funds underperform their benchmark."],
quiz:[
{q:"A company's P/E rises from 15 to 20 while earnings stay flat. What happens to the share price?", o:["Falls 25%","Stays the same","Rises about 33%","Cannot tell"], a:2, w:"Price = EPS × P/E, so price rises from 15× to 20× the same earnings, about +33%."},
{q:"Why can a dividend not be considered 'free money'?", o:["It is always taxed at 50%","The share price typically drops by about the dividend on the ex-date","Dividends are optional","Dividends are paid only by banks"], a:1, w:"Cash leaves the company, so the shares are worth less by roughly that amount."},
{q:"What is the strongest argument for holding the whole market over picking stocks?", o:["Stocks never fall","A small minority of stocks produce most of the gains, and picking them in advance is hard","Index funds are free","Brokers require it"], a:1, w:"If you miss the few big winners you may badly lag the index."},
{q:"In a cap-weighted index, a company that doubles in value…", o:["Keeps the same weight","Gets a larger weight","Is removed","Must be split"], a:1, w:"Weights follow market value, so winners take up more of the index."},
{q:"Your shareholder liability is limited to…", o:["Nothing, you cannot lose","The amount you invested (unless you borrowed)","Twice your investment","The company's total debt"], a:1, w:"That is limited liability: you can lose your stake but not more of your own money."}
]
},

/* ───────────────────────── 5 ───────────────────────── */
{
id:"markets", title:"Stock markets around the world", time:"35 min",
summary:"How exchanges work, the major markets and indices, Nasdaq Tallinn, trading mechanics, and what history teaches about crashes.",
sections:[
{h:"How an exchange works", html:`
<p>Exchanges match buyers and sellers. Each stock has an <b>order book</b>: bids (what buyers offer) and asks (what sellers want). The gap between the best bid and best ask is the <b>spread</b>, a real cost, and it is tiny for giant companies and wide for small ones.</p>
<div class="tablewrap"><table>
<tr><th>Order type</th><th>What it does</th><th>Watch out for</th></tr>
<tr><td>Market</td><td>Buy/sell now at best available price</td><td>On thin stocks you may pay far more than you expect</td></tr>
<tr><td>Limit</td><td>Buy/sell only at your price or better</td><td>May never fill. Default for illiquid names</td></tr>
<tr><td>Stop / stop-limit</td><td>Triggers when price hits a level</td><td>In a gap or crash it can fill far below the stop</td></tr>
</table></div>
<p><b>Market makers</b> quote both sides and earn the spread; opening and closing <b>auctions</b> concentrate liquidity at the start and end of the day. <b>Circuit breakers</b> pause trading in extreme moves. After you trade, <b>settlement</b> transfers cash and shares: US stocks settle the next business day (T+1 since 2024); the EU is scheduled to move from T+2 to T+1 in October 2027.</p>`},

{h:"Primary, secondary, and where trades happen", html:`
<p>In the <b>primary market</b> a company sells new shares to raise capital (IPOs, offerings). Almost all your trading happens in the <b>secondary market</b>, where investors trade existing shares among themselves. Trading venues include regulated exchanges (Nasdaq, Euronext, Deutsche Börse), multilateral trading facilities (MTFs), and over-the-counter markets. Your <b>broker</b> routes orders; your <b>custodian</b> and a <b>central securities depository</b> hold the legal records. That plumbing matters for one reason: know that your assets are held separately from your broker's own money (client-asset segregation).</p>`},

{h:"The map of major markets", html:`
<div class="tablewrap"><table>
<tr><th>Market</th><th>Main venues & indices</th><th>Character</th></tr>
<tr><td>United States</td><td>NYSE, Nasdaq · S&P 500, Nasdaq-100, Dow, Russell 2000</td><td>Largest and most liquid; well over half of global stock value; heavy in technology</td></tr>
<tr><td>Europe</td><td>Euronext, London, Xetra, SIX · STOXX Europe 600, Euro STOXX 50, DAX, FTSE 100</td><td>More banks, industrials, health care, luxury; lower tech weight; many global companies in non-euro currencies</td></tr>
<tr><td>Nordics & Baltics</td><td>Nasdaq Stockholm, Helsinki, Copenhagen, Tallinn, Riga, Vilnius</td><td>Strong industrial and financial names in the Nordics; Baltics are small and retail-dominated</td></tr>
<tr><td>Japan</td><td>Tokyo SE · Nikkei 225 (price-weighted), TOPIX</td><td>Large, mature; yen risk</td></tr>
<tr><td>China & Hong Kong</td><td>Shanghai, Shenzhen, HKEX · CSI 300, Hang Seng</td><td>Large but with capital controls, state influence and regulatory shifts; A-shares vs H-shares</td></tr>
<tr><td>India</td><td>NSE, BSE · Nifty 50, Sensex</td><td>Growth story, high valuations, strong domestic investor base</td></tr>
<tr><td>Other emerging markets</td><td>Taiwan, Korea, Brazil, Saudi Arabia…</td><td>Tech-hardware heavy in Asia; commodity-heavy elsewhere; political and currency risk</td></tr>
</table></div>
<p><b>Developed vs emerging vs frontier</b> is an index-provider classification based on size, openness and liquidity. Emerging markets have often grown faster than their stock markets rewarded investors, so don't confuse economic growth with share returns.</p>`},

{h:"Index cheat-sheet", html:`
<div class="tablewrap"><table>
<tr><th>Index</th><th>Covers</th></tr>
<tr><td>S&P 500</td><td>~500 large US companies, cap-weighted</td></tr>
<tr><td>Nasdaq-100</td><td>100 largest non-financial Nasdaq companies, tech-heavy</td></tr>
<tr><td>Dow Jones Industrial</td><td>30 US blue chips, price-weighted</td></tr>
<tr><td>Russell 2000</td><td>US small caps</td></tr>
<tr><td>STOXX Europe 600</td><td>600 companies across 17 European countries</td></tr>
<tr><td>Euro STOXX 50</td><td>50 leading euro-area companies</td></tr>
<tr><td>MSCI World</td><td>~1,400 large and mid-cap stocks in developed markets (no emerging)</td></tr>
<tr><td>MSCI ACWI / FTSE All-World</td><td>Developed + emerging, thousands of stocks: the "whole world" benchmarks</td></tr>
<tr><td>MSCI Emerging Markets</td><td>Large and mid-cap stocks in emerging markets</td></tr>
<tr><td>OMX Tallinn (OMXT)</td><td>Companies on Nasdaq Tallinn's main market</td></tr>
</table></div>
<p>The exact number of constituents and the regional weights shift over time, but the pattern holds: world-market indices are dominated by the US, so a "global" fund is typically majority American.</p>`},

{h:"Nasdaq Tallinn and the Baltics", html:`
<p>Nasdaq Tallinn celebrated its 30th anniversary in June 2026. It lists 17 Estonian companies on the Baltic Main List, 9 on the First North growth market and 2 on the Secondary List, a very small universe by global standards. Over 100,000 local investors participate, and retail investors account for a lion's share of the trading, which is unusual compared with Nordic neighbours. The 2021 Enefit Green IPO drew over 60,000 local subscribers.</p>
<p>What this means for you:</p>
<ul>
<li><b>Home bias is the default risk.</b> Estonia is a tiny part of the world economy (well under 0.1% of global market value); a portfolio that is mostly Baltic is a concentrated bet on a few firms and one small economy.</li>
<li><b>Liquidity is thin.</b> Spreads can be wide, and a large order can move the price. Use limit orders.</li>
<li><b>Understand what you gain by owning local:</b> familiarity, ability to follow companies, and dividends from firms that are already taxed at corporate level. It is a reasonable satellite, not a foundation.</li>
</ul>`},

{h:"Trading hours from Tallinn", html:`
<p>Tallinn is on EET (UTC+2, +3 in summer). Rough local-time windows: <b>Nasdaq Tallinn</b> mid-morning to mid-afternoon (check nasdaqbaltic.com for exact hours); <b>European exchanges</b> roughly 09:00–17:30 CET, which is 10:00–18:30 in Tallinn; <b>New York</b> opens 09:30 ET, which is usually <b>16:30</b> in Tallinn and closes at 23:00. For a few weeks each spring and autumn the US and Europe change clocks on different dates, so the offset is briefly one hour off. Pre-market and after-hours sessions exist but have thin liquidity and wider spreads.</p>`},

{h:"What history teaches about crashes", html:`
<p>Every decade has a "this time is different" crash. The patterns are what matter:</p>
<div class="tablewrap"><table>
<tr><th>Episode</th><th>Approx. S&P 500 fall</th><th>Time to regain old peak (price)</th></tr>
<tr><td>1929–32 Great Depression</td><td>about −85%</td><td>decades (1950s)</td></tr>
<tr><td>Oct 1987 (one day: about −20%)</td><td>about −34% peak to trough</td><td>about 2 years</td></tr>
<tr><td>2000–02 Dot-com</td><td>about −49%</td><td>about 7 years</td></tr>
<tr><td>2007–09 Financial crisis</td><td>about −57%</td><td>about 5.5 years</td></tr>
<tr><td>Feb–Mar 2020 Covid</td><td>about −34% in 5 weeks</td><td>about 6 months</td></tr>
<tr><td>2022 Inflation and rates</td><td>about −25%</td><td>about 2 years</td></tr>
</table></div>
<p>Figures are approximate and price-only (dividends shorten recovery). Three lessons: drawdowns of 30–50% <i>will</i> happen to equity investors; recoveries vary hugely in length; and no one reliably times either end. Use the drawdown tool to see why losses are asymmetric.</p>
<div class="widget" data-widget="drawdown"></div>`},

{h:"Bubbles and how they end", html:`
<p>Bubbles share a script: a real innovation (railways, internet, housing finance, AI, crypto), a story that "valuations no longer matter", easy credit, and widespread participation including people who've never invested before. Valuations stretch far beyond fundamentals, then something small breaks sentiment. You cannot know the date, and bubbles can inflate for years. Two practical defences: <b>diversify</b> so no single theme can wreck you, and <b>rebalance</b> mechanically, which makes you sell some of what soared.</p>`}
],
takeaways:[
"Limit orders protect you on thin stocks. Market orders do not.",
"The US dominates global indices; Europe and emerging markets differ in sector mix and risk.",
"Baltic markets are tiny and retail-heavy: a satellite at most, never a foundation.",
"Equity drawdowns of 30–50% happen about once a decade or two; recovery time varies from months to a decade.",
"A −50% loss needs a +100% gain to recover. Losses are asymmetric.",
"Rebalancing mechanically beats guessing when the bubble ends."],
quiz:[
{q:"Why is a limit order usually wiser than a market order on a small, thinly traded stock?", o:["It is cheaper","It prevents paying a much worse price than the last trade","It guarantees a fill","Brokers require it"], a:1, w:"On thin stocks the spread can be wide; a limit caps the price you pay, though it may not fill."},
{q:"A portfolio falls 50%. What gain is needed to get back to even?", o:["+50%","+75%","+100%","+150%"], a:2, w:"0.5 × 2.0 = 1.0, so the remaining half must double."},
{q:"A 'global' ETF tracking MSCI ACWI is most heavily weighted toward…", o:["Europe","The United States","Emerging markets","Japan"], a:1, w:"The US makes up the majority of global equity market value, so cap-weighted global indices are US-heavy."},
{q:"What is the main risk of holding mostly Baltic stocks?", o:["Currency risk","Concentration in a very small market and few companies","Settlement takes a week","They cannot be sold"], a:1, w:"The universe is small, illiquid and tied to one economy; a few bad outcomes can dominate."},
{q:"Which is NOT a common feature of bubbles?", o:["A compelling new story","Easy credit and broad public participation","Valuations anchored to cash flows","Claims that old valuation rules no longer apply"], a:2, w:"Bubbles detach from cash-flow fundamentals."}
]
}

);
