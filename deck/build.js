const pptxgen = require("pptxgenjs");
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "Swiggy Budget Mode: Food for Thought 2.0";
pres.theme = { headFontFace: "Arial", bodyFontFace: "Arial" };
const DK="1E2130", LT="F4F5F7", OR="FC8019", MUT="5C6176", MUTD="A9AEC0", CARD="FBFBFC", CARDD="2A2E42", ORT="C2510A";
const bg=(s,c)=>{s.background={color:c}};
const title=(s,t,c)=>s.addText(t,{x:0.7,y:0.6,w:11.9,h:1.0,fontSize:34,bold:true,color:c,margin:0,isTextBox:true,valign:"top"});
function card(s,x,y,w,h,head,body,dark,isList){
  s.addShape(pres.ShapeType.roundRect,{x,y,w,h,fill:{color:dark?CARDD:CARD},rectRadius:0.15,line:{color:dark?CARDD:"E4E6EB",width:0.75}});
  s.addText(head,{x:x+0.3,y:y+0.3,w:w-0.6,h:0.8,fontSize:20,bold:true,color:dark?LT:DK,margin:0,valign:"top",isTextBox:true});
  const col=dark?LT:DK;
  if(isList) s.addText(body.map((t,i)=>({text:t,options:{bullet:true,breakLine:i<body.length-1}})),{x:x+0.3,y:y+1.2,w:w-0.6,h:h-1.5,fontSize:17,color:col,margin:0,valign:"top",paraSpaceAfter:8,isTextBox:true});
  else s.addText(body,{x:x+0.3,y:y+1.2,w:w-0.6,h:h-1.5,fontSize:17,color:col,margin:0,valign:"top",isTextBox:true});
}
// 1 cover
let s=pres.addSlide(); bg(s,DK);
s.addText("Swiggy Budget Mode",{x:0.7,y:0.7,w:8,h:0.5,fontSize:18,color:MUTD,margin:0,isTextBox:true});
s.addText("Students don’t stop being hungry in week 3. They stop ordering.",{x:0.7,y:1.9,w:11.6,h:3.2,fontSize:46,bold:true,color:LT,margin:0,valign:"middle",isTextBox:true});
s.addText("Food for Thought 2.0 · [Team name] · [College]",{x:0.7,y:6.6,w:11.9,h:0.4,fontSize:14,color:MUTD,margin:0,isTextBox:true});
// 2 insight
s=pres.addSlide(); bg(s,LT); title(s,"The allowance arrives once. Hunger doesn’t wait.",DK);
[["Week 1",3.0],["Week 2",2.5],["Week 3",1.5],["Week 4",0.85]].forEach(([l,h],i)=>{
  const x=0.9+i*1.6; s.addShape(pres.ShapeType.rect,{x,y:6.1-h,w:1.3,h,fill:{color:OR},line:{color:OR,width:0}});
  s.addText(l,{x,y:6.15,w:1.3,h:0.35,fontSize:14,color:MUT,align:"center",margin:0,isTextBox:true});});
s.addText("Illustrative. To be validated in the pilot.",{x:0.9,y:6.6,w:6,h:0.35,fontSize:13,italic:true,color:MUT,margin:0,isTextBox:true});
s.addText("Spending is front-loaded after the allowance. By weeks 3 and 4, many students skip meals, fall back on the mess, or stop ordering.",{x:7.6,y:2.6,w:5.0,h:2.0,fontSize:22,color:DK,margin:0,valign:"top",isTextBox:true});
s.addText("Swiggy loses frequent customers exactly when they still want to order.",{x:7.6,y:4.8,w:5.0,h:1.2,fontSize:18,color:MUT,margin:0,valign:"top",isTextBox:true});
// 3 why
s=pres.addSlide(); bg(s,DK); title(s,"Why Swiggy should solve this",LT);
const cw=3.85,gp=0.19;
[["A habit-forming segment","Students build ordering habits in college."],["Retention in weeks 3 and 4","Keeping students ordering late in the month protects frequency and loyalty."],["Existing strengths","Wallet, restaurant partners and delivery network are already in place."]].forEach((c,i)=>card(s,0.7+i*(cw+gp),2.2,cw,3.6,c[0],c[1],true));
// 4 solution
s=pres.addSlide(); bg(s,LT); title(s,"Four parts, one budget",DK);
[["Safe to spend today","Wallet balance divided by days until the next allowance."],["AI weekly planner","Meals that fit the budget, with one-tap swaps."],["Parent wallet","Parents add money, set a weekly limit and approve requests."],["Student combos","Meals under ₹100 from partner restaurants."]].forEach((c,i)=>card(s,0.7+i*(2.8+0.24),2.2,2.8,3.8,c[0],c[1],false));
// 5 demo
s=pres.addSlide(); bg(s,DK); title(s,"Working prototype",LT);
s.addText("Follow the demo path:",{x:0.7,y:2.0,w:6,h:0.5,fontSize:22,color:LT,margin:0,isTextBox:true});
s.addText(["Check the safe amount for today","Plan the week","Swap a meal","Request and approve a top-up","Order from the wallet"].map((t,i,a)=>({text:t,options:{bullet:{type:"number"},breakLine:i<a.length-1}})),{x:0.7,y:2.7,w:6,h:3.2,fontSize:22,color:LT,margin:0,valign:"top",paraSpaceAfter:10,isTextBox:true});
s.addText([{text:"Open the clickable prototype",options:{hyperlink:{url:"https://claude.ai/artifact/BuXFoPA9BH7q5vycgJ6KSR"},color:OR,bold:true,underline:{style:"sng"}}}],{x:7.6,y:2.7,w:5.0,h:0.8,fontSize:22,margin:0,valign:"top",isTextBox:true});
s.addText("Built for mobile. Use the Parent view switch in the Wallet tab.",{x:7.6,y:3.6,w:5.0,h:1.0,fontSize:18,color:MUTD,margin:0,valign:"top",isTextBox:true});
// 6 value
s=pres.addSlide(); bg(s,LT); title(s,"Value for students and parents",DK);
card(s,0.7,2.2,5.85,3.6,"Students",["Know what you can spend each day","Plan meals before the money runs out","Student prices under ₹100"],false,true);
card(s,6.75,2.2,5.85,3.6,"Parents",["Set a weekly spending limit","Approve extra money in one tap","Money goes to food"],false,true);
// 7 impact
s=pres.addSlide(); bg(s,DK); title(s,"Business impact",LT);
const bd=[{type:"none"},{type:"none"},{type:"solid",pt:1,color:"3A3F57"},{type:"none"}];
const cell=(t,o={})=>({text:t,options:Object.assign({color:LT,fontSize:18,border:bd,align:"right"},o)});
const lab=(t,o={})=>cell(t,Object.assign({align:"left"},o));
s.addTable([[lab("",{bold:true}),cell("Pilot",{bold:true}),cell("Year 1",{bold:true}),cell("Year 2",{bold:true})],
[lab("Campuses"),cell("1"),cell("20"),cell("100")],
[lab("Incremental orders"),cell("900"),cell("1.08 lakh"),cell("7.2 lakh")],
[lab("Contribution"),cell("₹6.5k"),cell("₹7.8 lakh"),cell("₹52 lakh")],
[lab("Fixed costs"),cell("₹40k"),cell("₹5 lakh"),cell("₹25 lakh")],
[lab("Net result",{bold:true,color:OR}),cell("−₹33k",{bold:true,color:OR}),cell("₹2.8 lakh",{bold:true,color:OR}),cell("₹27 lakh",{bold:true,color:OR})]],
{x:0.7,y:2.0,w:11.9,colW:[4.4,2.5,2.5,2.5],rowH:0.6});
s.addText("Illustrative assumptions: about ₹7 contribution per order on a ₹150 order. Replace with Swiggy figures.",{x:0.7,y:6.6,w:11.9,h:0.4,fontSize:13,color:MUTD,margin:0,isTextBox:true});
// 8 pilot
s=pres.addSlide(); bg(s,LT); title(s,"Pilot plan",DK);
card(s,0.7,2.2,5.85,3.8,"Set-up",["1 campus, about 500 students","6 weeks","10-15 partner restaurants","A control group for comparison"],false,true);
card(s,6.75,2.2,5.85,3.8,"Success metrics",["Orders per student per month","Share of orders in weeks 3 and 4","Wallet top-up rate","Repeat rate"],false,true);
// 9 scale
s=pres.addSlide(); bg(s,DK); title(s,"Scale and risks",LT);
s.addText("Replicate to campuses with similar layouts and restaurant coverage.",{x:0.7,y:1.6,w:11.9,h:0.5,fontSize:18,color:MUTD,margin:0,isTextBox:true});
const lc=(t,o={})=>({text:t,options:Object.assign({color:LT,fontSize:18,border:bd,valign:"middle"},o)});
s.addTable([[lc("Risk",{bold:true}),lc("Mitigation",{bold:true})],
[lc("Thin margin on low-priced combos"),lc("Restaurants fund most of the discount; test prices in the pilot")],
[lc("Parents don’t adopt the wallet"),lc("Students can top up themselves; test parent invites")],
[lc("Delivery cost per order"),lc("Batch campus orders over short trips")]],
{x:0.7,y:2.4,w:11.9,colW:[4.6,7.3],rowH:0.8});
// 10 ask
s=pres.addSlide(); bg(s,OR);
s.addText("The ask",{x:0.7,y:1.6,w:11.9,h:0.6,fontSize:24,bold:true,color:DK,margin:0,isTextBox:true});
s.addText("Approve a 6-week pilot on one campus.",{x:0.7,y:2.4,w:11.6,h:2.4,fontSize:48,bold:true,color:DK,margin:0,valign:"top",isTextBox:true});
s.addText("Budget mode turns the weakest weeks of the month into ordering weeks.",{x:0.7,y:6.4,w:11.9,h:0.5,fontSize:18,color:DK,margin:0,isTextBox:true});
pres.writeFile({fileName:"budget-mode-pitch.pptx"}).then(()=>console.log("ok"));
