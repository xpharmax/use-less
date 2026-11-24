export type Preferences = { state: string; city: string; household: number; budget: number; diet: 'any'|'vegetarian'|'pescatarian'; allergies: string[]; disliked: string[] };
export type Ingredient = { id: string; name: string; category: string; unit: string; basePrice: number; packSize: number; freshness: 'Working estimate' };
export type Meal = { id: string; name: string; note: string; icon: string; tone: string; tier: 1 | 2 | 3; diet: 'vegetarian'|'pescatarian'|'omnivore'; allergens: string[]; ingredients: Record<string, number>; instructions: string[] };
export type GroceryItem = Ingredient & { quantity: number; packs: number; price: number; usedBy: number };

export const ingredients: Record<string, Ingredient> = Object.fromEntries(([
  ['rice','Long-grain rice','Staples & swallow','paint bucket',8400,1],
  ['yam','Yam','Staples & swallow','medium tuber',4500,1],
  ['beans','Brown beans','Staples & swallow','derica',750,1],
  ['garri','Garri','Staples & swallow','derica',600,1],
  ['spaghetti','Spaghetti','Staples & swallow','500 g pack',1200,1],
  ['eggs','Eggs','Meat, fish & eggs','piece',300,1],
  ['chicken','Chicken','Meat, fish & eggs','whole chicken',8000,1],
  ['fish','Frozen fish','Meat, fish & eggs','cut',1200,1],
  ['crayfish','Ground crayfish','Meat, fish & eggs','milk-cup',1500,1],
  ['egusi','Ground egusi','Soup & produce','milk-cup',1600,1],
  ['plantain','Ripe plantain','Soup & produce','finger',450,1],
  ['peppermix','Tomato, pepper & onion','Soup & produce','stew portion',2200,1],
  ['greens','Ugu / leafy greens','Soup & produce','bunch',700,1],
  ['gardenegg','Garden eggs','Soup & produce','piece',250,1],
  ['oil','Palm / vegetable oil','Pantry top-ups','litre',3500,1],
  ['seasoning','Seasoning & spices','Pantry top-ups','weekly top-up',1800,1],
  ['cabbage','Cabbage & carrot','Soup & produce','slaw portion',1300,1],
] as const).map(([id,name,category,unit,basePrice,packSize]) => [id,{id,name,category,unit,basePrice,packSize,freshness:'Working estimate'}]));

export const mealLibrary: Meal[] = [
  {id:'rice-stew-egg',name:'Rice, stew & boiled egg',note:'Cook extra stew for another day',icon:'🍛',tone:'tomato',tier:1,diet:'vegetarian',allergens:['eggs'],ingredients:{rice:.32,peppermix:1,eggs:1,oil:.12,seasoning:.15},instructions:['Rinse and cook the measured rice until tender.','Blend or chop the pepper mix, then fry it in oil for 12–15 minutes.','Season the stew, boil the eggs and serve one portion per person.']},
  {id:'beans-plantain',name:'Beans & ripe plantain',note:'Filling and budget-friendly',icon:'🍌',tone:'beans',tier:1,diet:'vegetarian',allergens:[],ingredients:{beans:1.1,plantain:1.5,peppermix:.35,oil:.1,seasoning:.1},instructions:['Pick, rinse and simmer the beans until soft.','Stir in pepper mix, oil and seasoning; cook until thick.','Boil or lightly fry the plantain and divide evenly.']},
  {id:'yam-egg',name:'Yam & egg sauce',note:'Simple after-work meal',icon:'🍠',tone:'yam',tier:1,diet:'vegetarian',allergens:['eggs'],ingredients:{yam:.25,eggs:1.2,peppermix:.5,oil:.08,seasoning:.08},instructions:['Peel, portion and boil the yam with a little salt.','Fry the pepper mix for 8–10 minutes.','Whisk in the eggs, cook gently and serve with yam.']},
  {id:'spag-stew',name:'Spaghetti with pepper stew',note:'Uses the same pepper base',icon:'🍝',tone:'green',tier:1,diet:'vegetarian',allergens:['wheat'],ingredients:{spaghetti:.55,peppermix:.55,oil:.08,seasoning:.08},instructions:['Boil spaghetti until just tender and drain.','Fry the pepper mix with oil and seasoning.','Toss the spaghetti through the sauce and portion.']},
  {id:'yam-porridge',name:'Yam porridge with ugu',note:'One pot, less washing up',icon:'🥘',tone:'yam',tier:1,diet:'vegetarian',allergens:[],ingredients:{yam:.3,peppermix:.4,greens:.2,oil:.1,seasoning:.08},instructions:['Cut yam into even cubes and place in a pot.','Add pepper mix, seasoning and enough water to cover halfway.','Simmer until soft, stir in oil and greens, then cook 3 minutes.']},
  {id:'veg-jollof',name:'Vegetable jollof rice',note:'Big flavour without meat',icon:'🍚',tone:'tomato',tier:1,diet:'vegetarian',allergens:[],ingredients:{rice:.34,peppermix:.75,cabbage:.3,oil:.1,seasoning:.1},instructions:['Fry the pepper base with oil and seasoning.','Add washed rice and enough water to cook.','Fold in sliced vegetables for the final 5 minutes.']},
  {id:'egusi-eba',name:'Egusi soup & eba',note:'Batch soup for two servings',icon:'🥣',tone:'egusi',tier:2,diet:'pescatarian',allergens:['fish'],ingredients:{egusi:.28,garri:1.1,greens:.35,crayfish:.12,fish:.35,oil:.14,peppermix:.25,seasoning:.1},instructions:['Cook pepper mix, oil and ground egusi until the oil begins to rise.','Add fish, crayfish, seasoning and a little water; simmer gently.','Fold in greens, then make eba with hot water and measured garri.']},
  {id:'fried-rice',name:'Nigerian fried rice & chicken',note:'A bigger weekend meal',icon:'🍗',tone:'coconut',tier:3,diet:'omnivore',allergens:[],ingredients:{rice:.35,chicken:.28,cabbage:.35,oil:.1,seasoning:.12},instructions:['Season and cook the chicken; reserve a little stock.','Parboil rice, then finish it with stock until just tender.','Stir-fry vegetables, add rice and serve with portioned chicken.']},
  {id:'jollof-chicken',name:'Jollof rice & chicken',note:'Cook rice once, portion well',icon:'🍲',tone:'tomato',tier:3,diet:'omnivore',allergens:[],ingredients:{rice:.35,chicken:.25,peppermix:.8,oil:.12,seasoning:.12},instructions:['Season and cook or roast the chicken.','Fry the pepper base until reduced, then season.','Add rice and stock, cover and steam until tender.']},
  {id:'rice-fish-stew',name:'Rice & fish stew',note:'Pepper base works twice',icon:'🐟',tone:'tomato',tier:2,diet:'pescatarian',allergens:['fish'],ingredients:{rice:.32,fish:.7,peppermix:.65,oil:.1,seasoning:.1},instructions:['Cook the rice until tender.','Season and grill or shallow-fry the fish.','Cook the pepper stew until reduced, add fish briefly and serve.']},
  {id:'garden-egg-yam',name:'Yam & garden egg sauce',note:'Local, familiar and satisfying',icon:'🍆',tone:'green',tier:2,diet:'pescatarian',allergens:['fish'],ingredients:{yam:.28,gardenegg:2,peppermix:.25,fish:.25,oil:.08,seasoning:.08},instructions:['Boil the yam in even pieces.','Cook and mash garden eggs, then combine with pepper mix and oil.','Flake in cooked fish, season and serve over yam.']},
];

const cityFactors: Record<string, number> = { Lagos:1.08, Abuja:1.12, 'Port Harcourt':1.07, Ibadan:.94, Enugu:.98 };
const dayNames=['MON','TUE','WED','THU','FRI','SAT','SUN'];

export function createPlan(prefs: Preferences, weekOffset: number): Meal[] {
  const disliked=prefs.disliked.map(value=>value.toLowerCase().trim()).filter(Boolean);
  const pool=mealLibrary.filter(meal=>{
    const dietOk=prefs.diet==='any'||(prefs.diet==='pescatarian'&&meal.diet!=='omnivore')||(prefs.diet==='vegetarian'&&meal.diet==='vegetarian');
    const allergyOk=!meal.allergens.some(item=>prefs.allergies.includes(item));
    const dislikeOk=!disliked.some(term=>meal.name.toLowerCase().includes(term)||Object.keys(meal.ingredients).some(id=>ingredients[id].name.toLowerCase().includes(term)));
    return dietOk&&allergyOk&&dislikeOk;
  });
  const safePool=pool.length?pool:mealLibrary.filter(meal=>meal.diet==='vegetarian'&&!meal.allergens.length);
  let best:Meal[]=[]; let bestTotal=Number.POSITIVE_INFINITY;
  for(let attempt=0;attempt<Math.max(24,safePool.length*7);attempt++){
    const candidate:Meal[]=[]; const start=Math.abs(weekOffset*5+prefs.household+prefs.city.length+prefs.state.length+attempt)%safePool.length;
    for(let day=0;day<7;day++)candidate.push(safePool[(start+day*(attempt%3+1))%safePool.length]);
    if(candidate.length>5&&attempt%2===0)candidate[5]=candidate[4];
    const cost=planTotal(candidate,prefs,{});
    if(cost<bestTotal){best=candidate;bestTotal=cost}
    if(cost<=prefs.budget&&new Set(candidate.map(meal=>meal.id)).size>=Math.min(4,safePool.length))return candidate;
  }
  return best;
}

export function groceriesFor(plan: Meal[], prefs: Preferences, overrides: Record<string,number>): GroceryItem[] {
  const totals:Record<string,{quantity:number;days:Set<number>}>= {};
  plan.forEach((meal,day)=>Object.entries(meal.ingredients).forEach(([id,perPerson])=>{
    totals[id]??={quantity:0,days:new Set()}; totals[id].quantity+=perPerson*prefs.household; totals[id].days.add(day);
  }));
  const factor=cityFactors[prefs.city]??1;
  return Object.entries(totals).map(([id,value])=>{
    const item=ingredients[id]; const packs=Math.max(1,Math.ceil(value.quantity/item.packSize));
    const unitPrice=overrides[id]??Math.round(item.basePrice*factor/50)*50;
    return {...item,quantity:value.quantity,packs,price:unitPrice*packs,usedBy:value.days.size};
  });
}

export function swapMeal(current: Meal, prefs: Preferences): Meal {
  const pool=createPlan(prefs,0).concat(mealLibrary).filter((meal,index,all)=>all.findIndex(item=>item.id===meal.id)===index); const index=pool.findIndex(meal=>meal.id===current.id);
  return pool[(index+1)%pool.length];
}

export function planTotal(plan:Meal[],prefs:Preferences,overrides:Record<string,number>){return groceriesFor(plan,prefs,overrides).reduce((sum,item)=>sum+item.price,0)}
export function budgetStatus(plan:Meal[],prefs:Preferences,overrides:Record<string,number>={}){const total=planTotal(plan,prefs,overrides);return{total,withinBudget:total<=prefs.budget,difference:prefs.budget-total}}

export function weekLabel(offset:number){ const base=new Date(2026,10,24); base.setDate(base.getDate()+offset*7); const end=new Date(base); end.setDate(end.getDate()+6); const fmt=(d:Date)=>`${d.getDate()} ${d.toLocaleString('en-NG',{month:'short'})}`; return `${fmt(base)} – ${fmt(end)}`; }
export { dayNames };
