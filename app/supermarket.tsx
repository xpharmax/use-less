'use client';

import { useMemo, useState } from 'react';
import { ArrowLeft, Search, ShoppingBasket, Plus, Minus, Trash2, Store, SlidersHorizontal, X, Info } from 'lucide-react';

type Product = { id:string; name:string; category:string; size:string; price:number; source:'listed'|'estimate'; image?:string };
type Line = { product:Product; quantity:number };
const products:Product[] = [
{id:'5alive',name:'5 Alive Pulpy',category:'Dry groceries',size:'85cl PET',price:990,source:'listed',image:'https://res.cloudinary.com/djzgvd4br/image/upload/iud9q0aeidqpejnxpy3q.png'},
{id:'coke1l',name:'Coca-Cola',category:'Dry groceries',size:'1 litre PET',price:560,source:'listed',image:'https://res.cloudinary.com/djzgvd4br/image/upload/rivtfxjktanmnqe5ahao.png'},
{id:'coke35',name:'Coca-Cola',category:'Dry groceries',size:'35cl PET',price:239,source:'listed'},
{id:'maltina',name:'Maltina',category:'Dry groceries',size:'33cl can',price:544,source:'listed',image:'https://res.cloudinary.com/djzgvd4br/image/upload/opxewdrmpau5jivpptms.png'},
{id:'schweppes',name:'Schweppes Tonic',category:'Dry groceries',size:'33cl can',price:452,source:'listed',image:'https://res.cloudinary.com/djzgvd4br/image/upload/rqlzdzh7fstvdlmhqjmd.png'},
{id:'betamalt',name:'Beta Malt',category:'Dry groceries',size:'33cl PET',price:512,source:'listed'},
{id:'berry',name:'5 Alive Berry Blast',category:'Dry groceries',size:'780ml',price:1126,source:'listed'},
{id:'milo',name:'Nestlé Milo Active-Go',category:'Dry groceries',size:'400g pouch',price:2876,source:'listed'},
{id:'dano',name:'Dano Cool Cow Milk',category:'Dry groceries',size:'380g sachet',price:3034,source:'listed'},
{id:'oats',name:'Quaker Quick Cooking White Oats',category:'Dry groceries',size:'500g tin',price:3650,source:'listed'},
{id:'cadbury',name:'Cadbury Hot Chocolate 3 in 1',category:'Dry groceries',size:'30g sachet',price:295,source:'listed'},
{id:'mcvities',name:'McVitie’s Crackers',category:'Dry groceries',size:'68g pack',price:330,source:'listed'},
{id:'vitals',name:'Vitals Ginger Garlic Powder',category:'Wet groceries',size:'5g sachet',price:50,source:'listed'},
{id:'goat',name:'MSQ Goat Meat Pepper Sauce',category:'Wet groceries',size:'1 portion',price:2500,source:'listed'},
{id:'rice-stew',name:'MSQ White Rice and Stew',category:'Wet groceries',size:'1 portion',price:1300,source:'listed'},
{id:'egg',name:'MSQ Boiled Egg',category:'Wet groceries',size:'1 piece',price:400,source:'listed'},
{id:'asun',name:'MSQ Asun Rice',category:'Wet groceries',size:'1 portion',price:4350,source:'listed'},
{id:'oil',name:'Golden Penny Vegetable Oil',category:'Wet groceries',size:'2.75 litres',price:10310,source:'listed'},
{id:'chicken',name:'Fiesta Whole Chicken',category:'Fresh food',size:'1 whole pack',price:5980,source:'listed'},
{id:'mango',name:'Fresh Mango',category:'Fresh food',size:'1 piece',price:745,source:'listed'},
{id:'rice5',name:'Premium Long Grain Rice',category:'Dry groceries',size:'5kg bag',price:12500,source:'estimate'},
{id:'beans',name:'Honey Beans',category:'Dry groceries',size:'1kg pack',price:2300,source:'estimate'},
{id:'spag',name:'Golden Penny Spaghetti',category:'Dry groceries',size:'500g pack',price:1250,source:'estimate'},
{id:'noodles',name:'Indomie Chicken Noodles',category:'Dry groceries',size:'70g pack',price:180,source:'estimate'},
{id:'sugar',name:'Granulated Sugar',category:'Dry groceries',size:'1kg pack',price:1900,source:'estimate'},
{id:'paste',name:'Gino Tomato Paste',category:'Wet groceries',size:'70g sachet',price:250,source:'estimate'},
{id:'eggs',name:'Medium Eggs',category:'Fresh food',size:'1 crate (30 pieces)',price:6500,source:'estimate'},
{id:'tomato',name:'Fresh Tomatoes',category:'Fresh food',size:'1kg basket',price:2800,source:'estimate'},
{id:'onion',name:'Fresh Onions',category:'Fresh food',size:'1kg',price:1800,source:'estimate'},
{id:'potato',name:'Irish Potatoes',category:'Fresh food',size:'1kg',price:2200,source:'estimate'},
{id:'bread',name:'Sliced Sandwich Bread',category:'Fresh food',size:'1 loaf',price:1800,source:'estimate'},
{id:'butter',name:'Butter',category:'Fresh food',size:'200g block',price:4200,source:'estimate'},
{id:'yoghurt',name:'Drinking Yoghurt',category:'Fresh food',size:'1 litre',price:2800,source:'estimate'},
{id:'detergent',name:'Detergent Powder',category:'Non-food',size:'1kg pack',price:3500,source:'estimate'},
{id:'bleach',name:'Household Bleach',category:'Non-food',size:'1 litre',price:1300,source:'estimate'},
{id:'tissue',name:'Toilet Tissue',category:'Non-food',size:'4 rolls',price:1800,source:'estimate'},
{id:'dishwash',name:'Dishwashing Liquid',category:'Non-food',size:'750ml',price:2200,source:'estimate'},
{id:'soap',name:'Bathing Soap',category:'Body care',size:'100g bar',price:850,source:'estimate'},
{id:'toothpaste',name:'Pepsodent Toothpaste',category:'Body care',size:'140g tube',price:1800,source:'estimate'},
{id:'lotion',name:'Body Lotion',category:'Body care',size:'400ml bottle',price:4200,source:'estimate'},
{id:'diapers',name:'Baby Diapers',category:'Non-food',size:'small pack',price:6500,source:'estimate'},
{id:'kettle',name:'Electric Kettle',category:'Appliance & tools',size:'1.7 litre',price:18500,source:'estimate'},
{id:'blender',name:'Countertop Blender',category:'Appliance & tools',size:'1.5 litre jar',price:28500,source:'estimate'},
{id:'cookingpot',name:'Cooking Pot Set',category:'Appliance & tools',size:'3 piece set',price:24500,source:'estimate'},
{id:'bucket',name:'Plastic Bucket',category:'Non-food',size:'20 litre',price:3500,source:'estimate'},
{id:'foil',name:'Aluminium Foil',category:'Non-food',size:'standard roll',price:1800,source:'estimate'},
{id:'sponge',name:'Kitchen Cleaning Sponge',category:'Non-food',size:'pack of 3',price:900,source:'estimate'},
];
const categories=['All products','Fresh food','Wet groceries','Dry groceries','Appliance & tools','Non-food','Body care'];
const money=(n:number)=>'₦'+Math.round(n).toLocaleString('en-NG');
export default function Supermarket({onBack}:{onBack:()=>void}) {
 const [category,setCategory]=useState('All products'),[query,setQuery]=useState(''),[cart,setCart]=useState<Record<string,Line>>({}),[budget,setBudget]=useState('50000'),[showCart,setShowCart]=useState(false),[sort,setSort]=useState('featured');
 const items=useMemo(()=>products.filter(p=>(category==='All products'||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>sort==='low'?a.price-b.price:sort==='high'?b.price-a.price:a.name.localeCompare(b.name)),[category,query,sort]);
 const lines=Object.values(cart),total=lines.reduce((s,l)=>s+l.product.price*l.quantity,0),count=lines.reduce((s,l)=>s+l.quantity,0),limit=Number(budget)||0;
 const add=(p:Product)=>setCart(c=>({...c,[p.id]:{product:p,quantity:(c[p.id]?.quantity??0)+1}}));
 const change=(id:string,d:number)=>setCart(c=>{const line=c[id];if(!line)return c;const q=line.quantity+d;if(q<=0){const n={...c};delete n[id];return n}return{...c,[id]:{...line,quantity:q}}});
 return <main className="supermarket-shell">
 <header className="supermarket-header"><div className="supermarket-brand"><span className="supermarket-brand-mark">u/</span><b>use-less</b><small>SUPERMARKET</small></div><button className="market-switch" onClick={onBack}><ArrowLeft size={16}/> Change shopping type</button><button className="supermarket-cart-button" onClick={()=>setShowCart(true)}><ShoppingBasket size={18}/> Basket <b>{count}</b><strong>{money(total)}</strong></button></header>
 <section className="supermarket-hero"><div><span className="supermarket-eyebrow"><Store size={14}/> MARKET SQUARE CATALOGUE</span><h1>Your supermarket shop,<br/>planned in one place.</h1><p>Browse groceries, fresh food and household essentials. Build your list and see the total before you shop.</p></div><div className="supermarket-budget"><label htmlFor="shop-budget">Your shopping budget</label><div><span>₦</span><input id="shop-budget" inputMode="numeric" value={budget} onChange={e=>setBudget(e.target.value.replace(/[^0-9]/g,''))}/></div><small>{limit?money(Math.max(0,limit-total))+' remaining':'Add a budget to track your spend'}</small><div className="budget-track"><i style={{width:(limit?Math.min(100,total/limit*100):0)+'%'}}/></div></div></section>
 <div className="supermarket-toolbar"><div className="supermarket-search"><Search size={18}/><input placeholder="Search rice, milk, detergent..." value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X size={15}/></button>}</div><label className="supermarket-sort"><SlidersHorizontal size={15}/><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Sort: Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></label></div>
 <div className="supermarket-layout"><aside className="supermarket-categories"><b>SHOP BY CATEGORY</b>{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}<span>{c==='All products'?products.length:products.filter(p=>p.category===c).length}</span></button>)}</aside>
 <section className="supermarket-products-section"><div className="supermarket-section-heading"><div><span>MARKET SQUARE INSPIRED CATALOGUE</span><h2>{category}</h2><p>{items.length} products to browse</p></div><button className="mobile-cart-link" onClick={()=>setShowCart(true)}><ShoppingBasket size={16}/> Basket ({count})</button></div>
 <div className="supermarket-product-grid">{items.map(p=><article className="supermarket-product" key={p.id}><div className="supermarket-product-art">{p.image?<img src={p.image} alt={p.name+' '+p.size} loading="lazy"/>:<span>{p.category==='Fresh food'?'🥬':p.category==='Dry groceries'?'🥫':p.category==='Body care'?'🧴':p.category==='Non-food'?'🧼':p.category==='Appliance & tools'?'🔌':p.category==='Wet groceries'?'🫙':'🛒'}</span>}<small>{p.source==='listed'?'MARKET SQUARE LISTING':'PRICE ESTIMATE'}</small></div><div className="supermarket-product-info"><span>{p.category}</span><h3>{p.name}</h3><p>{p.size}</p><div><strong>{money(p.price)}</strong><button onClick={()=>add(p)} aria-label={'Add '+p.name+' to basket'}><Plus size={16}/> Add</button></div></div></article>)}</div>
 {items.length===0&&<div className="supermarket-empty"><Search size={24}/><b>No matching products</b><p>Try another search or choose a different category.</p></div>}</section>
 <aside className="supermarket-basket-panel"><div className="basket-panel-title"><div><ShoppingBasket size={19}/><b>Your basket</b></div><span>{count} items</span></div>{!lines.length?<div className="basket-empty"><ShoppingBasket size={28}/><b>Your basket is empty</b><p>Add products to start building your supermarket list.</p></div>:<div className="basket-lines">{lines.map(l=><div className="basket-line" key={l.product.id}><div><b>{l.product.name}</b><small>{l.product.size}</small><strong>{money(l.product.price*l.quantity)}</strong></div><div className="basket-quantity"><button onClick={()=>change(l.product.id,-1)} aria-label="Reduce quantity"><Minus size={13}/></button><b>{l.quantity}</b><button onClick={()=>change(l.product.id,1)} aria-label="Increase quantity"><Plus size={13}/></button><button className="basket-remove" onClick={()=>change(l.product.id,-l.quantity)} aria-label="Remove item"><Trash2 size={13}/></button></div></div>)}</div>}<div className="basket-total"><div><span>Subtotal</span><b>{money(total)}</b></div><div><span>Budget</span><b>{limit?money(limit):'Not set'}</b></div><div className={limit&&total>limit?'basket-over':'basket-under'}><span>{limit&&total>limit?'Over budget':'Remaining'}</span><b>{limit?money(Math.abs(limit-total)):'—'}</b></div><small><Info size={13}/> Before delivery or checkout fees.</small><button onClick={()=>setCart({})} disabled={!lines.length}>Clear basket</button></div></aside></div>
 <footer className="supermarket-disclaimer"><Info size={15}/><p><b>Catalogue and pricing note:</b> Products marked “Market Square listing” were found in publicly visible MarketSquare listings. Other products and prices are planning estimates. Availability and prices vary by branch and date. This is a shopping planner, not MarketSquare checkout.</p></footer>
 {showCart&&<div className="supermarket-cart-overlay" onClick={()=>setShowCart(false)}><section className="supermarket-cart-drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><h2>Your basket</h2><button onClick={()=>setShowCart(false)} aria-label="Close basket"><X/></button></div>{!lines.length?<p>Your basket is empty.</p>:lines.map(l=><div className="basket-line" key={l.product.id}><div><b>{l.product.name}</b><small>{l.product.size}</small><strong>{money(l.product.price*l.quantity)}</strong></div><div className="basket-quantity"><button onClick={()=>change(l.product.id,-1)}><Minus size={13}/></button><b>{l.quantity}</b><button onClick={()=>change(l.product.id,1)}><Plus size={13}/></button></div></div>)}<div className="drawer-total"><span>Subtotal</span><b>{money(total)}</b></div><button className="drawer-done" onClick={()=>setShowCart(false)}>Continue shopping</button></section></div>}
 </main>;
}
