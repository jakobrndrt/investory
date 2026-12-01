/* Asset-type tags for Terms. c=cash & deposits, b=bonds, s=shares, f=funds & ETFs, d=derivatives & leveraged, x=crypto, r=property, p=pensions & wrappers, g=general (applies to everything) */
window.ASSET_TYPES = [
 {k:'c',l:'Cash & deposits'},{k:'b',l:'Bonds'},{k:'s',l:'Shares'},{k:'f',l:'Funds & ETFs'},
 {k:'d',l:'Derivatives & leverage'},{k:'x',l:'Crypto'},{k:'r',l:'Property'},{k:'p',l:'Pensions & wrappers'}
];
(function(){
 var raw = {
 'accumulating (acc) fund':'f','active management':'sf','asset allocation':'g','asset class':'g','at1 bond':'b','authorised participant':'f',
 'bear market':'s','benchmark':'fsb','bid-ask spread':'sfbdx','bond':'b','bull market':'s','buyback':'s','cape':'s','capital gain':'sfrx',
 'cfd':'d','circuit breaker':'s','compounding':'g','correlation':'g','coupon':'b','credit rating':'b','credit spread':'b','currency hedging':'fbs',
 'custodian':'g','deposit facility rate':'c','derivative':'d','distributing (dist) fund':'f','diversification':'g','dividend':'sf','dividend yield':'s',
 'dollar-cost averaging':'g','drawdown':'g','duration':'b','earnings per share (eps)':'s','ecb':'cb','emerging market':'sbf','equity':'s',
 'equity risk premium':'s','etf':'f','etc / etn':'fd','euribor':'cb','ex-dividend date':'s','expense ratio / ter':'f','face value (par)':'b',
 'free float':'s','futures':'d','growth stock':'s','hicp':'cb','high yield':'b','index fund':'f','inflation':'g','inflation-linked bond':'b',
 'investeerimiskonto':'psf','investment grade':'b','ipo':'s','isin':'g','kid':'fd','leverage':'d','limit order':'sfdx','liquidity':'g',
 'market capitalisation':'s','market order':'sfdx','maturity':'b','mica':'x','money-market fund':'cf','nav':'f','nominal return':'g','options':'d',
 'p/e ratio':'s','passive investing':'f','pillar ii / iii':'p','policy rate':'cb','present value':'bg','rebalancing':'g','real return':'g',
 'reit':'rs','risk tolerance':'g','sequence risk':'pg','settlement':'sfb','sharpe ratio':'g','short selling':'sd','spread (credit)':'b',
 'stock split':'s','synthetic etf':'fd','tracking difference':'f','ucits':'f','value stock':'s','volatility':'g','withholding tax':'sfb',
 'yield':'bs','yield curve':'b','yield to maturity (ytm)':'b','zero-coupon bond':'b',
 'suitability':'g','appropriateness':'g','capital at risk':'g','complex product':'df','capacity for loss':'g','robo-advice':'g','nudge':'g',
 'accumulating fund':'f','dark pattern':'g','digital engagement practice':'g','consumer duty':'g','regulation best interest (reg bi)':'sfb',
 'priips':'fd','execution-only':'sf','targeted support':'pf','finfluencer':'g',
 'stop order':'sfdx','stablecoin':'x','annuity':'p','decumulation':'p','tax wrapper':'p','isa (uk)':'p','401(k) / ira (us)':'p','margin':'ds','margin call':'d',
 'crypto-asset service provider (casp)':'x','self-custody':'x','mortgage':'r','rental yield':'r','loan-to-value (ltv)':'r'
 };
 window.TERMTAGS = {};
 Object.keys(raw).forEach(function(k){ window.TERMTAGS[k] = raw[k].split(''); });
})();
window.TERMS_EXTRA = [
 ['Stop order','An order that becomes a market order when a trigger price trades. The fill can be worse than the trigger in a fast fall or gap.','stoppkorraldus'],
 ['Stablecoin','A crypto-asset designed to hold a stable value, usually against a currency. Reserve quality and redemption rights decide how stable it really is.','stabiilne kassamünt'],
 ['Annuity','A contract that pays a regular income, often for life, in exchange for a lump sum. Transfers longevity risk to the insurer.','eluiga rent'],
 ['Decumulation','The phase of turning savings into income. The main risks are sequence risk, longevity and inflation.','kogutud vara kasutamine'],
 ['Tax wrapper','An account with its own tax and access rules, such as a pension pillar, ISA or investment account.','maksusoodne konto'],
 ['ISA (UK)','A UK tax-free savings or investing account with an annual contribution limit.',''],
 ['401(k) / IRA (US)','US tax-advantaged retirement accounts: employer plan and individual account.',''],
 ['Margin','Collateral deposited to support a leveraged position, or a loan from a broker secured by your holdings.','tagatisraha'],
 ['Margin call','A demand to add funds when losses reduce collateral below a required level; if unmet, positions can be closed.','tagatisnõue'],
 ['Crypto-asset service provider (CASP)','A firm that provides services such as custody, exchange or trading in crypto-assets. In the EU it must be authorised under MiCA.',''],
 ['Self-custody','Holding crypto-assets in your own wallet with your own keys, so no provider can freeze or lose them, and nobody can recover them for you.',''],
 ['Mortgage','A loan secured on property.','kodulaen'],
 ['Rental yield','Annual rent as a percentage of the property’s value, before costs and tax.','üüritootlus'],
 ['Loan-to-value (LTV)','Loan amount as a percentage of the property’s value; a higher LTV means more risk for borrower and lender.','laenu ja tagatise suhe']
];
