/* Optional visuals for the expanded term card: a one-line summary, a zone bar, a worked example and a do/don't pair. Keys are lower-case term names. Numbers are illustrative. */
window.TERMVIS = {
'yield':{one:'Income compared with price. It says nothing about safety.',
 zone:{val:'4%',pos:44,title:'Where 4% sits',note:'Illustrative ranges for high-rated bonds. A high yield is often a warning.',z:[['Low','under 2%',2,0],['Typical','2–6%',4,1],['High','over 6%',3,0]]},
 eq:'[[€40]] paid a year ÷ [[€1,000]] price = [[4%]]',rows:[['Price','€1,000'],['Paid each year','€40'],['Yield','4%']],
 dont:'A bare “7.9%” in a column. Which yield? What did it lose last year?',
 do:'“7.9% yield to maturity” with “−2.3% total return, 1 yr” beside it.'},
'dividend yield':{one:'The yearly dividend as a share of the price.',
 eq:'[[€2]] dividend a year ÷ [[€50]] share price = [[4%]]',rows:[['Share price','€50'],['Dividend per year','€2'],['Dividend yield','4%']]},
'p/e ratio':{one:'The price in years of profit.',
 eq:'[[€60]] share price ÷ [[€3]] profit per share = [[20]]',rows:[['Share price','€60'],['Profit per share','€3'],['P/E ratio','20']]},
'expense ratio / ter':{one:'The yearly cost of owning a fund, as a percent.',
 eq:'[[1.5%]] of [[€10,000]] = [[€150]] a year',rows:[['Fund A, 0.2%','€20 a year'],['Fund B, 1.5%','€150 a year'],['Gap','€130 a year']]},
'compounding':{one:'Returns that earn their own returns.',
 eq:'[[€1,000]] at [[5%]] for 10 years = [[€1,629]]',rows:[['Simple interest','€1,500'],['Compounded','€1,629'],['Extra from compounding','€129']]},
'real return':{one:'What you gained in buying power.',
 eq:'[[5%]] return, [[3%]] inflation = about [[1.9%]]',rows:[['Nominal return','5%'],['Inflation','3%'],['Real return','1.9%']]}
};
