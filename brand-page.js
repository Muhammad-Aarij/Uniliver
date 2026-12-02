const brands = ['CLEAR','Comfort','Domex','Dove','Glaxose-D','Glow & Lovely',"Hellmann's",'Knorr','LUX','Lifebuoy',"Pond's",'Rafhan','Sunlight','Sunsilk','Surf Excel','TRESemmé Professional®','Vim'];
const productImages = [
  'products/WhatsApp Image 2026-10-23 at 01.05.31.jpeg', 'products/WhatsApp Image 2026-10-23 at 01.05.32.jpeg',
  'products/WhatsApp Image 2026-10-23 at 01.05.33 (1).jpeg', 'products/WhatsApp Image 2026-10-23 at 01.05.33.jpeg',
  'products/WhatsApp Image 2026-10-23 at 01.05.34.jpeg', 'products/WhatsApp Image 2026-10-23 at 01.05.35 (1).jpeg',
  'products/WhatsApp Image 2026-10-23 at 01.05.35.jpeg', 'products/WhatsApp Image 2026-10-23 at 01.05.36.jpeg',
  'products/WhatsApp Image 2026-10-23 at 01.05.37.jpeg', 'products/WhatsApp Image 2026-10-23 at 01.05.38 (1).jpeg',
  'products/WhatsApp Image 2026-10-23 at 01.05.38.jpeg', 'products/WhatsApp Image 2026-10-23 at 01.05.39.jpeg',
  'products/WhatsApp Image 2026-10-23 at 01.05.40 (1).jpeg', 'products/WhatsApp Image 2026-10-23 at 01.05.40.jpeg',
  'products/WhatsApp Image 2026-10-23 at 01.05.41.jpeg', 'products/WhatsApp Image 2026-10-23 at 01.05.42.jpeg',
  'products/WhatsApp Image 2026-10-23 at 01.05.43.jpeg'
];
const categories = ['Personal Care','Home Care','Beauty & Wellbeing','Foods'];
const grid = document.querySelector('#brandGrid');
const search = document.querySelector('#brandSearch input');
const count = document.querySelector('#resultCount');
const sort = document.querySelector('#sortBrands');
function render(){let query=search.value.toLowerCase();let active=[...document.querySelectorAll('.brand-filters input:checked')].map(x=>x.value);let list=brands.map((name,index)=>({name,index})).filter(item=>item.name.toLowerCase().includes(query)&&(!active.length||active.includes(categories[item.index%4])));if(sort.value==='Z-A') list.reverse();count.textContent=list.length;grid.innerHTML=list.map(item=>`<article class="catalog-card" data-category="${categories[item.index%4]}"><div class="product-art art-${(item.index%8)+1}"><img src="${productImages[item.index]}" alt="${item.name} product"><span>${item.name}</span></div><a href="#">${item.name}</a></article>`).join('');}
search.addEventListener('input',render);sort.addEventListener('change',render);document.querySelectorAll('.brand-filters input').forEach(input=>input.addEventListener('change',render));document.querySelector('#clearFilters').addEventListener('click',()=>{document.querySelectorAll('.brand-filters input').forEach(x=>x.checked=false);render()});document.querySelector('#filterToggle').addEventListener('click',()=>document.querySelector('#brandFilters').classList.toggle('open'));render();
