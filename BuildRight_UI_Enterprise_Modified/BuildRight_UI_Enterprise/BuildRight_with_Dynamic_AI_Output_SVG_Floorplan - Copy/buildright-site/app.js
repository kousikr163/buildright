
let rooms={
  bed:1,
  bath:1,
  kit:1,
  liv:1,
  din:1,
  ent:0,
  gar:0,
  lau:0,
};

function inc(k){rooms[k]++;document.getElementById(k).innerText=rooms[k];}
function dec(k){if(rooms[k]>0){rooms[k]--;document.getElementById(k).innerText=rooms[k];}}

let currentLang="en";

const LANG = {
 en:{
  gen:"Generate Plan",
  revTitle:"Revenue Model",
  aff:"Affiliate commissions",
  upg:"Paid upgrades",
  con:"Contractor partnerships"
 },
 hi:{
  gen:"योजना बनाएं",
  revTitle:"राजस्व मॉडल",
  aff:"एफिलिएट कमीशन",
  upg:"पेड अपग्रेड",
  con:"ठेकेदार साझेदारी"
 },
 ta:{
  gen:"திட்டம் உருவாக்கு",
  revTitle:"வருமான மாதிரி",
  aff:"இணைப்பு கமிஷன்",
  upg:"கட்டண மேம்படுத்தல்கள்",
  con:"ஒப்பந்ததாரர் கூட்டாண்மை"
 },
 kn:{
  gen:"ಯೋಜನೆ ರಚಿಸಿ",
  revTitle:"ಆದಾಯ ಮಾದರಿ",
  aff:"ಅಫಿಲಿಯೇಟ್ ಕಮಿಷನ್",
  upg:"ಪೇಡ್ ಅಪ್‌ಗ್ರೇಡ್‌ಗಳು",
  con:"ಗುತ್ತಿಗೆದಾರ ಪಾಲುದಾರಿಕೆ"
 },
 te:{
  gen:"ప్లాన్ రూపొందించు",
  revTitle:"ఆదాయ మోడల్",
  aff:"అఫిలియేట్ కమిషన్లు",
  upg:"చెల్లింపు అప్‌గ్రేడ్లు",
  con:"కాంట్రాక్టర్ భాగస్వామ్యాలు"
 }
};

let lastGenerated=false;
let bidList=[];


function setLanguage(){
 const l=document.getElementById("lang").value;
 currentLang=l;
 const t=LANG[l];
 document.getElementById("genBtn").innerText=t.gen;
 document.querySelector("h2:nth-of-type(5)").innerText=t.revTitle;
 if(lastGenerated) generate();
}

function login(){
 if(user.value && pass.value){
  loginBox.style.display="none";
  app.style.display="block";
  onLoginSuccess();
 }
}

//function drawFloorPlan(){
// const c=document.getElementById("floorCanvas");
//  const ctx=c.getContext("2d");
//  ctx.clearRect(0,0,c.width,c.height);
//  ctx.strokeRect(10,10,150,100);
//  ctx.strokeRect(170,10,150,100);
//  ctx.strokeRect(10,120,150,100);
//  ctx.strokeRect(170,120,150,100);
//  ctx.fillText("Living",40,60);
//  ctx.fillText("Bedroom",200,60);
//  ctx.fillText("Kitchen",40,180);
//  ctx.fillText("Bath",210,180);
// }

// function placeBid(){
//  const val=document.getElementById("bidAmount").value;
//  if(!val) return;
//  bidList.push(val);
//  document.getElementById("bids").innerHTML=bidList.map(b=>"₹"+b).join("<br>");
// }

function exportPDF(){
 const {jsPDF}=window.jspdf;
 const pdf=new jsPDF();
 pdf.text(document.body.innerText.substring(0,3500),10,10);
 pdf.save("buildright_report.pdf");
}

function exportExcel(){
 let csv="Metric,Value\nARPU,650\nCAC,250\nLTV,3500";
 const blob=new Blob([csv],{type:"text/csv"});
 const a=document.createElement("a");
 a.href=URL.createObjectURL(blob);
 a.download="financial_model.csv";
 a.click();
}
function generateAIOutput(location, soilType = "Medium", climate = "Warm") {

  const stateRules = {
    Karnataka: ["NBC 2016", "BBMP Bye-laws", "Fire NOC mandatory"],
    Maharashtra: ["NBC 2016", "Development Control Rules", "Parking norms"],
    TamilNadu: ["NBC 2016", "CMDA rules", "Rainwater harvesting mandatory"],
    Default: ["NBC 2016", "Local municipality bye-laws"]
  };

  const rules = stateRules[location] || stateRules["Default"];

  const foundationMap = {
    Soft: "Pile Foundation",
    Medium: "Isolated Footing",
    Hard: "Raft Foundation"
  };

  const constructionMap = {
    fast: "Precast + RCC",
    durable: "RCC Frame",
    sustainable: "CSEB + Fly-ash blocks"
  };

  const priority = document.getElementById("region").value || "durable";

  const confidence = Math.floor(85 + Math.random() * 10);

  return `
  <ul>
    <li>✅ <b>Mandatory Rules:</b> ${rules.join(", ")}</li>
    <li>🏗 <b>Foundation Type:</b> ${foundationMap[soilType]}</li>
    <li>🏢 <b>Construction Method:</b> ${constructionMap[priority]}</li>
    <li>💰 <b>Estimated Timeline:</b> ${Math.round(8 + Math.random()*4)} months</li>
    <li>⚠ <b>Future Risks:</b> ${climate === "Rainy" ? "Water logging" : "Thermal expansion cracks"}</li>
    <li>🧱 <b>Materials:</b> AAC blocks, Fly-ash bricks, Low-carbon cement</li>
    <li>📊 <b>Confidence Score:</b> ${confidence}%</li>
  </ul>
  `;
}

function calculateAreaFromRooms() {
  const roomSizes = {
    bed:120, bath:50, kit:80, liv:150, din:100,
    ent:40, gar:180, lau:60
  };

  let total = 0;
  for (const k in rooms) {
    total += (rooms[k] || 0) * (roomSizes[k] || 0);
  }

  return total;
}

function generate(){
let areaVal = parseInt(document.getElementById("area").value);

if (isNaN(areaVal) || areaVal <= 0) {
  areaVal = calculateAreaFromRooms();
  document.getElementById("area").value = areaVal; // auto-fill only if empty
}
 // keep UI in sync
const budgetVal = Number(document.getElementById("budget").value);


const roomsStr = encodeURIComponent(JSON.stringify(rooms));



document.getElementById("flowImg").src =
  `http://localhost:4000/planning-flow-img?t=${Date.now()}`;

 lastGenerated=true;
 
 const cost=areaVal*1500;
 const location = document.getElementById("locationInput").value || "Karnataka";

const aiHTML = generateAIOutput(location);

document.getElementById("aiOutputSummary").innerHTML = aiHTML;


 document.getElementById("report").innerHTML=`<div class='card'><h2>Project Summary</h2>
 <table>
 <tr><td>Area</td><td>${areaVal}</td></tr>
 <tr><td>Budget</td><td>${budgetVal}</td></tr>
 <tr><td>Estimated Cost</td><td>${cost}</td></tr>
 <tr><td>User Field 1</td><td>${custom1.value}</td></tr>
 <tr><td>User Field 2</td><td>${custom2.value}</td></tr>
 </table></div>`;
 document.getElementById("aiProcesses").innerHTML = `
<div style="border:2px solid #f4a300; background:#fff3d6; padding:12px; border-radius:6px;">
<b>AI Processes:</b>
<ul>
  <li>Location rules (NBC 2016 + Local Bye-laws)</li>
  <li>Soil recommendations (IS 1904)</li>
  <li>User priorities (fast / sustainable / durable)</li>
  <li>Climate considerations (IS 875 – heat, wind, rainfall)</li>
</ul>
</div>
`;


 document.getElementById("logicFlow").innerHTML=`
 <h3>Integrated Construction Planning Flowchart</h3>

 <svg viewBox="0 0 900 380" style="width:100%;border:1px solid #ccc">

 <!-- Architecture -->
 <rect x="40" y="40" width="200" height="50" fill="#74b9ff"/>
 <text x="50" y="70">Client Requirements</text>

 <rect x="40" y="120" width="200" height="50" fill="#74b9ff"/>
 <text x="50" y="150">Concept & Floor Planning</text>

 <rect x="40" y="200" width="200" height="50" fill="#74b9ff"/>
 <text x="50" y="230">3D Elevation & Approvals</text>

 <!-- Civil -->
 <rect x="350" y="40" width="220" height="50" fill="#55efc4"/>
 <text x="360" y="70">Soil Testing</text>

 <rect x="350" y="120" width="220" height="50" fill="#55efc4"/>
 <text x="360" y="150">Foundation & Structure</text>

 <rect x="350" y="200" width="220" height="50" fill="#55efc4"/>
 <text x="360" y="230">Slabs, Masonry & Finishing</text>

 <!-- Electrical -->
 <rect x="660" y="40" width="220" height="50" fill="#ffeaa7"/>
 <text x="670" y="70">Load Calculation</text>

 <rect x="660" y="120" width="220" height="50" fill="#ffeaa7"/>
 <text x="670" y="150">Wiring & DB Planning</text>

 <rect x="660" y="200" width="220" height="50" fill="#ffeaa7"/>
 <text x="670" y="230">Fixtures & Safety Testing</text>

 <!-- Arrows Architecture -->
 <line x1="140" y1="90" x2="140" y2="120" stroke="black"/>
 <line x1="140" y1="170" x2="140" y2="200" stroke="black"/>

 <!-- Arrows Civil -->
 <line x1="460" y1="90" x2="460" y2="120" stroke="black"/>
 <line x1="460" y1="170" x2="460" y2="200" stroke="black"/>

 <!-- Arrows Electrical -->
 <line x1="770" y1="90" x2="770" y2="120" stroke="black"/>
 <line x1="770" y1="170" x2="770" y2="200" stroke="black"/>

 <!-- Cross links -->
 <line x1="240" y1="145" x2="350" y2="145" stroke="black"/>
 <line x1="570" y1="145" x2="660" y2="145" stroke="black"/>

 </svg>

 <br>

 <p>
 <b>Explanation:</b><br><br>

 The planning process runs in <b>three parallel but synchronized streams</b>: Architecture, Civil Engineering, and Electrical Engineering.
 
 <ul>
   <li><b>Architecture</b> begins with understanding client needs, preparing conceptual layouts, optimizing room placement, and producing 3D elevations and approval drawings.</li>
   <li><b>Civil Engineering</b> starts once the layout is frozen, performing soil testing, designing foundations and structural systems, and executing slabs, brickwork, and finishing activities.</li>
   <li><b>Electrical Engineering</b> progresses alongside civil works, starting with electrical load estimation, planning wiring routes and distribution boards, and finalizing fixtures and safety compliance.</li>
 </ul>

 These three flows continuously exchange information (layout changes, structural constraints, electrical routing) to avoid rework, reduce delays, and optimize construction cost and safety.
 </p>
 `;

 /* ONLY REWRITTEN SECTIONS BELOW */

 document.getElementById("flowcharts").innerHTML=`
 <table>
 <tr><th>Architecture Track</th><th>Civil Track</th><th>Electrical Track</th></tr>
 <tr>
 <td>Client Requirements</td>
 <td>Soil Investigation</td>
 <td>Load Calculation</td>
 </tr>
 <tr>
 <td>Concept Design</td>
 <td>Foundation Construction</td>
 <td>DB Placement</td>
 </tr>
 <tr>
 <td>Floor Plan Finalization</td>
 <td>Structural Framework</td>
 <td>Wiring & Conduits</td>
 </tr>
 <tr>
 <td>Approval Drawings</td>
 <td>Brickwork & Slabs</td>
 <td>Lighting & Sockets</td>
 </tr>
 <tr>
 <td>Interior Coordination</td>
 <td>Finishing & QA</td>
 <td>Testing & Safety</td>
 </tr>
 </table>`;

 document.getElementById("gtmStrategy").innerHTML=`
 <table>
 <tr><th>Dimension</th><th>Urban Market</th><th>Semi‑Urban Market</th></tr>
 <tr><td>Target Users</td><td>Professionals, apartment buyers, developers</td><td>Plot owners, individual home builders</td></tr>
 <tr><td>Customer Acquisition</td><td>Google Ads, property portals, LinkedIn, referrals</td><td>Local agents, WhatsApp marketing, hardware stores</td></tr>
 <tr><td>Pricing Model</td><td>Subscription + premium AI reports</td><td>Freemium + low‑cost upgrades</td></tr>
 <tr><td>Partnerships</td><td>Architect firms, banks, builders</td><td>Contractors, material suppliers</td></tr>
 <tr><td>Trust Building</td><td>Certifications, online reviews, demos</td><td>Local references, site visits</td></tr>
 <tr><td>Sales Cycle</td><td>Short (digital onboarding)</td><td>Medium (assisted onboarding)</td></tr>
 </table>`;

 document.getElementById("economics").innerHTML=`
 <table>
 <tr><th>Metric</th><th>Value</th><th>Explanation</th></tr>
 <tr><td>ARPU</td><td>₹650</td><td>Average monthly revenue from one user</td></tr>
 <tr><td>CAC</td><td>₹250</td><td>Marketing + onboarding cost per user</td></tr>
 <tr><td>LTV</td><td>₹3,500</td><td>Total revenue expected from one user lifecycle</td></tr>
 <tr><td>Gross Margin</td><td>~80%</td><td>After infrastructure & API costs</td></tr>
 <tr><td>Break‑even Users</td><td>≈ 4,000</td><td>Monthly active users to cover fixed costs</td></tr>
 <tr><td>Monthly Burn</td><td>₹12 Lakhs</td><td>At ~10k active users scale</td></tr>
 <tr><td>Scalability Model</td><td>Cloud + automation</td><td>Horizontal scaling with low marginal cost</td></tr>
 </table>`;

 const t=LANG[currentLang]||LANG.en;
 document.getElementById("revenueModel").innerHTML=`
 <table>
 <tr><th>${t.aff}</th><th>Monthly Value (₹)</th></tr>
 <tr><td>${t.aff}</td><td><input placeholder="Enter amount"></td></tr>
 <tr><td>${t.upg}</td><td><input placeholder="Enter amount"></td></tr>
 <tr><td>${t.con}</td><td><input placeholder="Enter amount"></td></tr>
 </table>`;

 document.getElementById("adminPanel").innerHTML=`
 Users: 1200<br>Projects: 430<br>Revenue: ₹7.8L/month<br>Active Contractors: 86
 `;

 const loc=document.getElementById("locationInput").value||"India";
 document.getElementById("mapFrame").src=`https://maps.google.com/maps?q=${loc}&z=14&output=embed`;

 // drawFloorPlan();

// ===== Materials & Cost Breakdown =====
fetch("data/materials.json")
.then(r => r.json())
.then(data => {
  let total = 0;
  let rows = "";

  data.materials.forEach(m => {
    const qty = (m.per_sqft * areaVal).toFixed(1);
    const costMat = (qty * m.rate).toFixed(0);
    total += Number(costMat);

    rows += `
      <tr>
        <td>${m.name}</td>
        <td>${qty}</td>
        <td>₹${m.rate}</td>
        <td>₹${costMat}</td>
      </tr>`;
  });

  document.getElementById("materialsSection").innerHTML = `
    <div class="card">
      <h2>Materials & Estimated Cost</h2>
      <table>
        <tr><th>Material</th><th>Quantity</th><th>Rate</th><th>Cost</th></tr>
        ${rows}
        <tr><th colspan="3">Total Material Cost</th><th>₹${total}</th></tr>
      </table>
    </div>
  `;
});


// ===== Room-wise Material & Electricity =====
const roomData=[
 {name:"Bedroom",k:"bed",area:120,elec:2},
 {name:"Bathroom",k:"bath",area:50,elec:1.5},
 {name:"Kitchen",k:"kit",area:80,elec:2.5},
 {name:"Living Room",k:"liv",area:150,elec:3},
 {name:"Dining Room",k:"din",area:100,elec:2},
 {name:"Entry",k:"ent",area:40,elec:0.5},
 {name:"Garage",k:"gar",area:180,elec:2},
 {name:"Laundry Room",k:"lau",area:60,elec:1},
];


let roomRows="",totalRoomCost=0,totalElec=0;

roomData.forEach(r=>{
 const count=rooms[r.k];
 const area=count*r.area;
 const cost=Math.round(area*1200);
 const elec=(count*r.elec);
 totalRoomCost+=cost;
 totalElec+=elec;

 roomRows+=`<tr><td>${r.name}</td><td>${count}</td><td>${area}</td><td>₹${cost}</td><td>${elec.toFixed(1)} kW</td></tr>`;
});

document.getElementById("roomCostSection").innerHTML=`
<div class='card'>
<h2>Room-wise Material & Electrical Estimate</h2>
<table>
<tr><th>Room</th><th>Count</th><th>Area (sqft)</th><th>Cost</th><th>Electric Load</th></tr>
${roomRows}
<tr><th colspan="3">TOTAL</th><th>₹${totalRoomCost}</th><th>${totalElec.toFixed(1)} kW</th></tr>
</table>
</div>`;


 new Chart(document.getElementById("chart"),{
  type:"pie",
  data:{labels:["Cost","Remaining"],datasets:[{data:[cost,budgetVal-cost]}]},
  options:{responsive:false}
 });

 new Chart(document.getElementById("chart2"),{
  type:"bar",
  data:{labels:["Architecture","Civil","Electrical"],datasets:[{data:[0.35*cost,0.45*cost,0.2*cost]}]},
  options:{responsive:false}
 });
 generateGeminiFloorplan();
}


// ================= AI Dynamic Rules Engine =================

const STATE_RULES = {
  karnataka: {
    rules: "NBC 2016 + BBMP Bye-laws",
    soil: "Red soil (SBC ~180 kN/m²)",
    foundation: "Isolated footing",
    risks: ["Heat gain", "Minor settlement cracks"],
    materials: ["AAC Blocks", "Fly-ash bricks"]
  },
  tamilnadu: {
    rules: "NBC 2016 + CMDA rules",
    soil: "Clayey soil (Low SBC)",
    foundation: "Pile foundation",
    risks: ["Water logging", "Corrosion risk"],
    materials: ["Fly-ash bricks", "Waterproof cement"]
  },
  maharashtra: {
    rules: "NBC 2016 + DCR Mumbai",
    soil: "Mixed soil",
    foundation: "Raft foundation",
    risks: ["High humidity", "Structural corrosion"],
    materials: ["RCC blocks", "AAC blocks"]
  }
};

function detectState(location){
  location = location.toLowerCase();
  if(location.includes("chennai") || location.includes("tamil")) return "tamilnadu";
  if(location.includes("mumbai") || location.includes("pune")) return "maharashtra";
  return "karnataka";
}

function computeAIOutput(location, area, budget){
  const state = detectState(location);
  const data = STATE_RULES[state];

  const cost = area * 1500;
  const months = Math.ceil(area / 500);
  const method = budget > 15000000 ? "Steel + RCC Hybrid" : "RCC Framed Structure";
  const confidence = (0.75 + Math.random() * 0.2).toFixed(2);

  return {
    state,
    ...data,
    cost,
    months,
    method,
    confidence
  };
}

function renderAIOutput(result){
  const el = document.getElementById("aiOutputSummary");
  if(!el) return;

  el.innerHTML = `
  <ul style="line-height:1.8">
    <li>📍 <b>State Detected:</b> ${result.state.toUpperCase()}</li>
    <li>📜 <b>Mandatory Rules:</b> ${result.rules}</li>
    <li>🏗 <b>Foundation Type:</b> ${result.foundation} (${result.soil})</li>
    <li>🏢 <b>Construction Method:</b> ${result.method}</li>
    <li>💰 <b>Estimated Cost:</b> ₹${result.cost.toLocaleString()} | ⏱ ${result.months} months</li>
    <li>⚠ <b>Future Risks:</b> ${result.risks.join(", ")}</li>
    <li>🧱 <b>Materials:</b> ${result.materials.join(", ")}</li>
    <li>📊 <b>Confidence Score:</b> ${result.confidence}</li>
  </ul>
  `;
}


// ===== SVG FLOORPLAN ENGINE (AUTO ADDED) =====
function generateSVGFloorplan(rooms, totalArea) {
  const roomSizes = {
    bed: 120, bath: 50, kit: 80, liv: 150, din: 100,
    ent: 40, gar: 180, lau: 60
  };

  let roomList = [];
  for (let k in rooms) {
    for (let i = 0; i < rooms[k]; i++) {
      roomList.push({ key: k, area: roomSizes[k] || 80 });
    }
  }

  const scale = 3;
  let x = 10, y = 10, rowHeight = 0;
  let svgRooms = "";

  roomList.forEach((r, idx) => {
    const w = Math.sqrt(r.area) * scale;
    const h = Math.sqrt(r.area) * scale;

    if (x + w > 700) {
      x = 10;
      y += rowHeight + 20;
      rowHeight = 0;
    }

    svgRooms += `
      <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#e6f4ff" stroke="#333" stroke-width="2"/>
      <text x="${x + 10}" y="${y + 20}" font-size="12" fill="#000">${r.key.toUpperCase()}</text>
    `;

    x += w + 20;
    rowHeight = Math.max(rowHeight, h);
  });

  return `
  <svg width="750" height="${y + rowHeight + 50}" viewBox="0 0 750 ${y + rowHeight + 50}" xmlns="http://www.w3.org/2000/svg">
    <style>
      text { font-family: Arial, sans-serif; font-weight: bold; }
    </style>
    ${svgRooms}
  </svg>`;
}

function renderSVGFloorplan() {
  const svg = generateSVGFloorplan(rooms, parseFloat(area.value||0));
  const img = document.getElementById("floorPlanImg");
  if (img) {
    const encoded = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(svg)));
    img.src = encoded;
  }
}

const contractors = [
{
  id:"draft",
  name:"Draft homes construction – ₹1900/sqft (Incl.GST)",
  email:"drafthomeconstructions@gmail.com",
  sections:{
    "Structure":[
      "Steel- Kamadhenu or Primegold",
      "Cement - Dalmia or Bharathi of 43 or 53 grade",
      "Aggregates - 20mm & 40mm",
      "Blocks - Standard Solid Concrete blocks. 6 inch & 4 inch",
      "RCC Design Mix - M20 / M25 or As per the structural designer recommendation",
      "Ceiling Height - 10 feet (Finished Floor level to Finished Floor level)"
    ],
    "Kitchen":[
      "Ceramic Wall Dado - Upto Rs.40 per Sqft",
      "Main Sink Faucet - Upto Rs.1300",
      "Any other Faucet or Accessories - ISI Marked",
      "Kitchen Sink - Stainless Steel of Single Sink make worth Rs. 3,000"
    ],
    "Bathroom":[
      "Ceramic Wall Dado upto 7’ height - Upto Rs.40 per Sqft",
      "Sanitarywares & CP fittings upto Rs. 30,000 per 1000 Sqft of Cera make",
      "CPVC Pipe - Apollo or Astral Pipes",
      "Bathroom doors - Waterproof flush doors or WPC"
    ],
    "Doors & Windows":[
      "Windows - Aluminium Windows with glass shutters and mesh shutters (3 track with 1 mesh) of Jindal Profiles",
      "Main Door - Flush Door with Veneer. Sal wood frame of 5 inch by 3 inch, worth Rs.20,000 including fixtures.",
      "Internal Doors - Membrane doors / Flush Door with Laminates upto Rs.11,000 including fixtures. Door Frames of Sal Wood 4 inch by 2.5 inch."
    ],
    "Painting":[
      "Interior Painting - JK Putty + Tractor Emulsion Paint",
      "Exterior Painting - Asian Primer + Ace Exterior emulsion Paint"
    ],
    "Flooring":[
      "Living & Dining Flooring - Tiles of value upto Rs.50 per sqft",
      "Rooms & Kitchen Flooring - Tiles of value upto Rs.50 per sqft",
      "Balcony and Open Areas Flooring - Anti-skid tiles of value upto Rs.40 per sqft",
      "Staircase Flooring - Sadarahalli Granite of value upto ₹70 per sqft",
      "Parking Tiles - Anti-skid tiles of value upto ₹40 per sqft"
    ],
    "Electrical":[
      "All wiring shall be done with fire proof wires of Finolex or Anchor or Havells",
      "Switches & Sockets - Legrand Allzy or GM(9G) or Hi-Fi or Great White"
    ],
    "Miscellaneous":[
      "Overhead Tank - Double Layered tank of 1000 Ltrs of Apollo make",
      "Underground Sump - 4000 Ltrs",
      "Staircase Railing - MS Railing",
      "Window Grills - Basic MS Grill with enamel Paint at Rs. 195 per Sqft"
    ]
  }
},

{
  id:"alpha",
  name:"Alpha associates – ₹2030/sqft (Incl.GST)",
  email:"alphaassociates2023@gmail.com",
  sections:{
    "Structure":[
      "Steel-Indus or Jindal Panther",
      "Cement - Dalmia or Bharathi of 43 or 53 grade",
      "Aggregates - 20mm & 40mm",
      "Blocks - Standard Solid Concrete blocks. 6 inch & 4 inch",
      "RCC Design Mix - M20 / M25 or As per the structural designer recommendation",
      "Ceiling Height - 10 feet (Finished Floor level to Finished Floor level)"
    ],
    "Kitchen":[
      "Ceramic Wall Dado - Upto Rs.60 per Sqft",
      "Main Sink Faucet - Upto Rs.2000",
      "Any other Faucet or Accessories - ISI Marked",
      "Kitchen Sink - Stainless Steel of Single Sink make worth Rs. 6,000"
    ],
    "Bathroom":[
      "Ceramic Wall Dado upto 7’ height - Upto Rs.60 per Sqft",
      "Sanitarywares & CP fittings upto Rs. 50,000 per 1000 Sqft of Hindware or Parryware make",
      "CPVC Pipe - Apollo or Astral Pipes",
      "Bathroom doors - Waterproof flush doors or WPC"
    ],
    "Doors & Windows":[
      "Windows - UPVC Windows with glass and mesh shutters (3 track with 1 mesh) of Lutron or Plastore or Lesso eiti make",
      "Main Door - Teak Door with Teak frame of 5 inch by 3 inch, worth Rs.30,000 including fixtures.",
      "Internal Doors - Membrane doors / Flush Door with Laminates upto Rs.11,000 including fixtures. Door Frames of Sal Wood 4 inch by 2.5 inch."
    ],
    "Painting":[
      "Interior Painting - JK Putty + Tractor Shyne Emulsion Paint",
      "Exterior Painting - Asian Primer + Apex Exterior Emulsion Paint"
    ],
    "Flooring":[
      "Living & Dining Flooring - Tiles or Granite of value upto Rs.100 per sqft",
      "Rooms & Kitchen Flooring - Tiles of value upto Rs.80 per sqft",
      "Balcony and Open Areas Flooring - Anti-skid tiles of value upto Rs.60 per sqft",
      "Staircase Flooring - Sadarahalli Granite of value upto ₹80 per sqft",
      "Parking Tiles - Anti-skid tiles of value upto ₹50 per sqft"
    ],
    "Electrical":[
      "All wiring shall be done with fire proof wires of Finolex or Anchor or Havells",
      "Switches & Sockets - Roma or Lisha or Legrand Lynus or Havells Fabio",
      "UPS Wiring Provision"
    ],
    "Miscellaneous":[
      "Overhead Tank - Double Layered tank of 1500 Ltrs of Apollo make",
      "Underground Sump - 6000 Ltrs",
      "Staircase Railing - MS Railing",
      "Window Grills - Basic MS Grill with enamel Paint at Rs. 195 per Sqft"
    ]
  }
},

{
  id:"akshay",
  name:"Akshay enterprises – ₹2350/sqft (Incl.GST)",
  email:"akshayaenterprise.2022@gmail.com",
  sections:{
    "Structure":[
      "Steel - Indus or Jindal Panther",
      "Cement - Ultratech or Ramco Supercrete of 43 or 53 grade",
      "Aggregates - 20mm & 40mm",
      "Blocks - Standard Solid Concrete blocks. 6 inch & 4 inch",
      "RCC Design Mix - ACC or Ultratech M20 / M25 or As per the structural designer recommendation",
      "Ceiling Height - 10 feet (Finished Floor level to Finished Floor level)"
    ],
    "Kitchen":[
      "Ceramic Wall Dado - Upto Rs.80 per Sqft",
      "Main Sink Faucet - Upto Rs.3500",
      "Parryware / Hindware / Jaquar",
      "Kitchen Sink of Stainless Steel or granite Finish worth Rs. 8,000 (Futura, Carysil)"
    ],
    "Bathroom":[
      "Ceramic Wall Dado upto 7’ height - Upto Rs.80 per Sqft",
      "Sanitarywares & CP fittings upto Rs. 70,000 per 1000 Sqft of Jaquar make",
      "CPVC Pipe - Apollo or Astral",
      "Bathroom doors - Waterproof flush doors or WPC",
      "Mirror, Soap Dish, Towel Rail - Worth Rs. 7,000 till 1000 ft of Construction",
      "Solar water heater provision"
    ],
    "Doors & Windows":[
      "Windows - UPVC Windows with glass and mesh shutters (3 track with 1 mesh) of NCL Veka or Prominance or V-tech or Greentech Make",
      "Main Door - Teak Door With Teak frame of 5 inch by 3.5 inch, worth Rs.40,000 including fixtures.",
      "Internal Doors - Membrane doors / Flush Door with Laminates upto Rs.13,000 including fixtures. Door Frames of Sal Wood 4 inch by 3 inch.",
      "Pooja Room Door - Burma Teak along with Teak frame of 5inch by 2.5 inch, worth Rs. 28,000 for every 2,000 sft package area"
    ],
    "Painting":[
      "Interior Painting - JK Putty + Tractor Shyne Emulsion Paint",
      "Exterior Painting - Asian Primer + Apex Exterior Emulsion Paint"
    ],
    "Flooring":[
      "Living & Dining Flooring - Tiles or Granite of value upto Rs.140 per sqft",
      "Rooms & Kitchen Flooring - Tiles or Granite of value upto Rs.120 per sqft",
      "Balcony and Open Areas Flooring - Anti-skid tiles of value upto Rs.80 per sqft",
      "Staircase Flooring - Sadarahalli Granite of value upto ₹110 per sqft",
      "Parking Tiles - Anti-skid tiles of value upto ₹70 per sqft"
    ],
    "Electrical":[
      "All wiring shall be done with fire proof wires of Finolex or Anchor or Havells - Make",
      "Switches & Sockets - Legrand mylinc or Havells Coral or Roma - Make",
      "UPS Wiring Provision"
    ],
    "Miscellaneous":[
      "A Sintex Double layered overhead tank of - 2000L shall be provided. Any Additional capacity shall be chargeable at INR 9 per L. Platform for the OHT shall be charged additional based on the design and specifications",
      "Underground Sump - 7000 Ltrs",
      "Staircase Railing - SS (Stainless Railing of SS 304 grade profiles",
      "Window Grills - Basic MS Grill with enamel Paint at Rs. 195 per Sqft"
    ]
  }
},

{
  id:"v3",
  name:"V3 Intrix pvt Ltd – ₹2585/sqft (Incl.GST)",
  email:"v3intrix@gmail.com",
  sections:{
    "Structure":[
      "Steel - Indus or Jindal Panther",
      "Cement - Ultratech or Ramco Supercrete of 43 or 53 grade",
      "Aggregates - 20mm & 40mm",
      "Blocks - Standard Solid Concrete blocks. 6 inch & 4 inch",
      "RCC Design Mix - ACC or Ultratech M20 / M25 or As per the structural designer recommendation",
      "Ceiling Height - 10 feet (Finished Floor level to Finished Floor level)"
    ],
    "Kitchen":[
      "Ceramic Wall Dado - Upto Rs.90 per Sqft",
      "Main Sink Faucet - Upto Rs.3500",
      "Parryware / Hindware / Jaquar",
      "Kitchen Sink of Stainless Steel or granite Finish worth Rs. 8,000 (Futura, Carysil)"
    ],
    "Bathroom":[
      "Ceramic Wall Dado upto 7’ height - Upto Rs.90 per Sqft",
      "Sanitarywares & CP fittings upto Rs. 80,000 per 1000 Sqft of Kohler make",
      "CPVC Pipe - Apollo or Astral",
      "Bathroom doors - Waterproof flush doors or WPC",
      "Mirror, Soap Dish, Towel Rail - Worth Rs. 9,000 till 1000 ft of Construction",
      "Solar water heater provision"
    ],
    "Doors & Windows":[
      "Windows - UPVC Windows with glass and mesh shutters (3 track with 1 mesh) NCL Veka or Wintech or Karthik UPVC or Simta Astrix",
      "Main Door - Teak Door With Teak frame of 5 inch by 3.5 inch, worth Rs.50,000 including fixtures.",
      "Internal Doors - Membrane doors / Flush Door with Laminates upto Rs.15,000 including fixtures. Door Frames of Sal Wood 4 inch by 3 inch.",
      "Pooja Room Door - Burma Teak along with Teak frame of 5inch by 2.5 inch, worth Rs. 32,000 for every 2,000 sft package area"
    ],
    "Painting":[
      "Interior Painting - JK Putty + Tractor Shyne Emulsion Paint",
      "Exterior Painting - Asian Primer + Apex Exterior Emulsion Paint"
    ],
    "Flooring":[
      "Living & Dining Flooring - Tiles or Granite of value upto Rs.160 per sqft",
      "Rooms & Kitchen Flooring - Tiles or Granite of value upto Rs.140 per sqft",
      "Balcony and Open Areas Flooring - Anti-skid tiles of value upto Rs.90 per sqft",
      "Staircase Flooring - Sadarahalli Granite of value upto ₹140 per sqft",
      "Parking Tiles - Anti-skid tiles of value upto ₹70 per sqft"
    ],
    "Electrical":[
      "All wiring shall be done with fire proof wires of Finolex or Anchor or Havells",
      "Switches & Sockets - Schneider unica pure or legrand myrius or Jaquar",
      "UPS Wiring Provision",
      "1 EV Charging Point at Ground floor"
    ],
    "Miscellaneous":[
      "A Sintex Double layered overhead tank of - 2000L shall be provided. Any Additional capacity shall be chargeable at INR 9 per L. Platform for the OHT shall be charged additional based on the design and specifications",
      "Underground Sump - 8000 Ltrs",
      "Staircase Railing - SS (Stainless) Glass Railing of SS 304 grade profiles",
      "Window Grills - Basic MS Grill with enamel Paint at Rs. 195 per Sqft",
      "1 Copper gas connection for every dwelling unit of 1,500 sft package area"
    ]
  }
}
];

let selectedContractor = null;
const selectedFeatures = {};
function renderContractors(){
  const box = document.getElementById("contractorSection");
  box.innerHTML = "";

  contractors.forEach(c=>{
    const div = document.createElement("div");
    div.style.border="2px solid #9b59b6";
    div.style.padding="10px";
    div.style.marginBottom="15px";

    let html = `
<label>
  <input type="radio" name="contractor"
 ${selectedContractor === c.id ? "checked" : ""}
 onchange="selectContractor('${c.id}')">
  <b>${c.name}</b><br>${c.email}
</label>
<br><br>
`;


    for(const sec in c.sections){
  html += `<details>
    <summary><b>${sec}</b></summary>

    <button type="button" onclick="selectAllFeatures('${c.id}','${sec}')">Select All</button>

    <ul>

${c.sections[sec].map((x,i)=>`
<li>
<label>
<input type="checkbox"
 ${selectedFeatures[c.id]?.[sec]?.includes(x) ? "checked" : ""}
 onchange="toggleFeature('${c.id}','${sec}','${x.replace(/'/g,"")}', this.checked)">
 ${x}
</label>
</li>
`).join("")}
</ul>

      </details>`;
    }

    div.innerHTML = html;
    box.appendChild(div);
  });
}

function selectContractor(id){
  selectedContractor = id;
  document.getElementById("finishBtn").disabled = false;

  const contractor = contractors.find(c => c.id === id);

  selectedFeatures[id] = {};

  for(const sec in contractor.sections){
    selectedFeatures[id][sec] = [...contractor.sections[sec]];
  }

  renderContractors(); // refresh UI with all checked
}




function selectFeature(contractorId, section, value, checkbox){

  if(selectedContractor !== contractorId){
    alert("Please select this contractor first.");
    checkbox.checked = false;
    return;
  }

  if(!selectedFeatures[contractorId]){
    selectedFeatures[contractorId] = {};
  }

  if(!selectedFeatures[contractorId][section]){
    selectedFeatures[contractorId][section] = [];
  }

  if(checkbox.checked){
    selectedFeatures[contractorId][section].push(value);
  } else {
    selectedFeatures[contractorId][section] =
      selectedFeatures[contractorId][section].filter(v => v !== value);
  }
}

function toggleFeature(contractorId, section, value, checked){

  if(selectedContractor !== contractorId){
    alert("Please select this contractor first.");
    return;
  }

  if(!selectedFeatures[contractorId]){
    selectedFeatures[contractorId] = {};
  }

  if(!selectedFeatures[contractorId][section]){
    selectedFeatures[contractorId][section] = [];
  }

  if(checked){
    selectedFeatures[contractorId][section].push(value);
  } else {
    selectedFeatures[contractorId][section] =
      selectedFeatures[contractorId][section].filter(v => v !== value);
  }
}


function selectAllFeatures(contractorId, section){

  if(selectedContractor !== contractorId){
    alert("Please select this contractor first.");
    return;
  }

  const contractor = contractors.find(c => c.id === contractorId);

  selectedFeatures[contractorId] = selectedFeatures[contractorId] || {};
  selectedFeatures[contractorId][section] = [...contractor.sections[section]];

  renderContractors();
}


function finishSelection(){

  if(!selectedContractor){
    alert("Please select a contractor");
    return;
  }

  const contractor = contractors.find(c => c.id === selectedContractor);
if(!contractor){
  alert("Contractor not found. Please reselect.");
  return;
}

  const features = selectedFeatures[selectedContractor] || {};

  let featureRows = "";

  Object.keys(features).forEach(section=>{
    featureRows += `
      <tr>
        <td>${section}</td>
        <td>${features[section].join("<br>")}</td>
      </tr>
    `;
  });

  const summaryHTML = `
  <h2>Final Project Summary</h2>

  <h3>Contractor Selected</h3>
  <table>
    <tr><td><b>Name</b></td><td>${contractor.name}</td></tr>
    <tr><td><b>Email</b></td><td>${contractor.email}</td></tr>
  </table>

  <h3>Project Inputs</h3>
  <table>
    <tr><td>Area</td><td>${area.value} sqft</td></tr>
    <tr><td>Location</td><td>${locationInput.value}</td></tr>
    <tr><td>Budget</td><td>${budget.value}</td></tr>
    <tr><td>Region</td><td>${region.value}</td></tr>
    <tr><td>Custom Field 1</td><td>${custom1.value}</td></tr>
    <tr><td>Custom Field 2</td><td>${custom2.value}</td></tr>
  </table>

  <h3>Room Configuration</h3>
  <table>
    ${Object.keys(rooms).map(k=>`
      <tr><td>${k}</td><td>${rooms[k]}</td></tr>
    `).join("")}
  </table>

  <h3>Selected Contractor Specifications</h3>
  <table>
    <tr><th>Category</th><th>Selected Option</th></tr>
    ${featureRows}
  </table>
  `;

  const box = document.getElementById("finalSummary");
  box.innerHTML = summaryHTML;
  box.style.display = "block";

  box.scrollIntoView({behavior:"smooth"});
}

renderContractors();

async function generateGeminiFloorplan() {
  const res = await fetch("http://localhost:4000/generate-floorplan", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      area: area.value,
      rooms
    })
  });

  const data = await res.json();

  const img = document.getElementById("floorPlanImg");
  const svg64 = btoa(unescape(encodeURIComponent(data.svg)));
  img.src = "data:image/svg+xml;base64," + svg64;
}


// ===== END SVG FLOORPLAN ENGINE =====

function saveProject(){
  const project = {
    id: Date.now(),
    area: document.querySelector("input[placeholder='Area (sqft)']")?.value || "",
    location: document.querySelector("input[placeholder='Location (city/place)']")?.value || "",
    budget: document.querySelector("input[placeholder='Budget']")?.value || "",
    createdAt: new Date().toLocaleString()
  };

  const projects = JSON.parse(localStorage.getItem("savedProjects") || "[]");
  projects.push(project);
  localStorage.setItem("savedProjects", JSON.stringify(projects));

  alert("Project saved successfully");
}

function loadSavedProject(){
 const idx = localStorage.getItem("buildright_open_project");
 if(idx === null) return;

 const arr = JSON.parse(localStorage.getItem("buildright_projects") || "[]");
 const p = arr[idx];
 if(!p) return;

 area.value = p.area;
 locationInput.value = p.location;
 budget.value = p.budget;
 region.value = p.region;
 custom1.value = p.custom1;
 custom2.value = p.custom2;

 Object.assign(rooms, p.rooms);
 for(const k in rooms){
   const el = document.getElementById(k);
   if(el) el.innerText = rooms[k];
 }

 selectedContractor = p.selectedContractor;
 Object.assign(selectedFeatures, p.selectedFeatures || {});

 localStorage.removeItem("buildright_open_project");

 alert("Project loaded!");
}

document.addEventListener("DOMContentLoaded", loadSavedProject);


