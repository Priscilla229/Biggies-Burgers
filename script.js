// --- 👥 NEW CUSTOMER STATES ---
window.knownVIPs = window.knownVIPs || {};
window.knownVIPs.vir = false; // Tracks if the player has asked Vir his name yet

// You can adjust these pools if Merced or Big Feliz have specific requirements
window.mp1State = "skinny"; // Can be: "skinny" or "fat_owner"
window.mp1InsultDelivered = false; // Tracks if you used the blue button on MP2

// 🎵 LOAD THE MP3 HERD INSTRUMENTS 🎵
window.mp3Moo = new Audio('https://www.image2url.com/r2/default/audio/1778881194798-77caf313-519b-490c-8725-100c7d5f81d3.mp3');
window.mp3AngryMoo = new Audio('https://www.image2url.com/r2/default/audio/1778881252092-ccb70fc7-10fe-41bc-9852-0aa49ecf5c0d.mp3');
window.mp3Cowbell = new Audio('https://www.image2url.com/r2/default/audio/1778881105942-dcd847bf-07b5-4fa9-8360-c0f057c08705.mp3');

window.generateRandomOrder = function() {
  const coreIngredients = ['cheese', 'tomato', 'lettuce', 'onion', 'pickle'];
  const sidesPool = ['fries_small', 'fries_medium', 'fries_large'];
  const izzePool = [
    'izze_orange', 'izze_strawberry', 'izze_lime_shake', 'izze_mango_float', 
    'izze_pineapple', 'izze_apple', 'izze_raspberry', 'izze_blackberry', 
    'izze_grapefruit', 'izze_black_cherry', 'izze_lychee', 'izze_grape_float', 
    'izze_peach_shake'
  ];
  const premiumDrinks = ['soda_coke', 'soda_sprite', 'soda_drp_shake'];
  
  // --- ADD THE WEIRD STUFF HERE ---
  const weirdPool = ['doodle', 'image_upload', 'sticker', 'mystery'];

  let items = ['bun', 'patty', 'bun']; // Every burger starts with this
  
  // Add 2-3 random toppings
  const toppingCount = Math.floor(Math.random() * 2) + 2;
  for(let i=0; i < toppingCount; i++) {
    items.push(coreIngredients[Math.floor(Math.random() * coreIngredients.length)]);
  }

  // 🎨 65% chance for a weird ingredient! (Adjust this if you want them more/less often)
  if (Math.random() < 0.65) {
    items.push(weirdPool[Math.floor(Math.random() * weirdPool.length)]);
  }

  // 🍟 40% chance for a side dish
  if (Math.random() < 0.4) {
    items.push(sidesPool[Math.floor(Math.random() * sidesPool.length)]);
  }

  // 🥤 50% chance for a drink
  if (Math.random() < 0.5) {
    const allDrinks = [...izzePool, ...premiumDrinks];
    items.push(allDrinks[Math.floor(Math.random() * allDrinks.length)]);
  }

  // Returns ONLY the array of items. startOrderGame handles everything else!
  return items;
};

function triggerMsBiggieGhostEasterEgg() {
    // 🛠️ THE FIX: Look for the header element in the HTML document
    // (If your header has an id="header", use document.getElementById('header') instead!)
    const header = document.querySelector('header') || document.querySelector('h1') || document.getElementById('header');
    
    if (header) header.innerHTML = "👻 SPECTRAL AUDIT";
    
    alert("💨 The kitchen temperature plummets to absolute zero. The grease on the grill freezes solid for a split second.");
    alert("BIG FELIZ: *Gasps, her livestream camera instantly glitching with static* 'O-oh... headmistress! The supreme founder of the franchise!'");
    
    alert("👻 A faint, glowing apparition of Ms. Biggie floats into the kitchen, entirely ignoring your existence and staring longingly at the steam rising from Big Feliz's tray.");
    alert("MS. BIGGIE'S SPIRIT: 'That aroma... it pierces the veil of death itself! A perfect FAT grade stack... and I cannot taste it! I cannot inject it into my heart in absolute joy like the day I was executed! The agony!'");
    alert("MS. BIGGIE'S SPIRIT: 'Back when I drew breath, my workers came here by free will! Look what you two have turned my kitchen into... a den of hostage assets! I care not for your slaves, Feliz, I only care for the inventory!'");

    // Roll to see if the player gets a spectral blessing or a ghostly curse
    let ghostRoll = Math.random();

    if (ghostRoll < 0.50) {
        // 🌟 GHOSTLY BLESSING (50% Chance)
        alert("MS. BIGGIE'S SPIRIT: 'You have pleased my most loyal devotee, Big Feliz. Because her heart is filled with pure corporate grease, my spectral energy grows warm. I shall grant you a minor blessing from the old days.'");
        alert("🔮 GHOSTLY BLESSING RECEIVED: The ghost forces a phantom $50 bonus into the cash register, and time dilates, making the next 3 customers move 25% slower!");
        
        // 🚨 SAFETY CHECK: Ensure playerMoney exists before adding to it so it doesn't crash
        if (typeof playerMoney !== 'undefined') {
            playerMoney += 50;
        } else if (typeof gameScore !== 'undefined') {
            gameScore += 50;
            const scoreVal = document.getElementById('score-value');
            if (scoreVal) scoreVal.innerText = gameScore;
        }

        if (typeof window.applyGhostlyBlessing === "function") window.applyGhostlyBlessing();

    } else {
        // 🔮 PHANTOM CURSE (50% Chance)
        alert("MS. BIGGIE'S SPIRIT: 'To look upon such a delicious asset and have no mouth to consume it... IT IS A TORTURE INDESCRIBABLE! You mock me with your living hands!'");
        alert("MS. BIGGIE'S SPIRIT: 'I curse this station! May the ghost of overcooked patties haunt your footsteps!'");
        alert("🚨 PHANTOM CURSE ACTIVE: The text on your next order ticket will look completely corrupted by static, and the grill takes twice as long to cook!");
        
        if (typeof window.applyGhostlyCurse === "function") window.applyGhostlyCurse();
    }

    alert("👻 *With a hollow, echoey sigh that sounds like a rusted fryer basket shaking, Ms. Biggie's spirit dissolves back into the ambient grease smoke.*");
    
    if (header) header.innerHTML = "🍔 NORMAL GAMEPLAY";
    
    // 🛠️ NEXT ROUND KICKSTART: Ensures the game loop keeps moving after the ghost leaves!
    setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
}

// =====================================================================
// 🎬 VISUAL NOVEL EARTHQUAKE REACTION ENGINE (DEFINED ONCE)
// =====================================================================
window.handleIncomingEarthquakeReactions = function(stomperId, witnessId) {
    if (!witnessId) return;

    const isBigFeliz = (stomperId === 'big_feliz');
    const isFatMp1 = (stomperId === 'fat_mp1');

    console.log(`💥 SEISMIC EVENT LOGIC -> Stomper: ${stomperId} | Witness: ${witnessId}`);

    // 👮‍♂️ OFFICER MERCED
    if (witnessId === 'merced') {
        if (isBigFeliz) {
            alert("OFFICER MERCED: 🚨 'Great heavens, the structural foundation is warping! I don't care how many streaming subscribers she has, that level of public weight displacement is a code violation!'");
        } else if (isFatMp1) {
            alert("OFFICER MERCED: 🚨 *He grips his utility belt as the pavement rolls outside.* 'We've got a Category 5 public disturbance moving past the bus stop. I'm writing a structural citation the moment my hands stop shaking. 👮‍♂️💢'");
        }
    }

    // 👑 VIR
    else if (witnessId === 'vir') {
        if (isBigFeliz) {
            alert("*Vir casually inspects his manicured nails as the light fixtures shake overhead, totally unfazed by the seismic structural failure.*");
            alert("VIR: 'Bro, I swear this is literal academic sabotage. Did the root of all curses layout a hex on this entire block or is she just mad? Honestly, a classic Big Feliz curse. Make my food before the ceiling collapses, servant.'");
        } else if (isFatMp1) {
            alert("VIR: 'Wait, who is this guy? Is this another extension of the Big Feliz hex? Honestly, the regional curses around here are getting way too uncreative. Tell him to roll away, I'm waiting on my veggies.'");
        }
    }

    // 🥗 SIMONE
    else if (witnessId === 'simone') {
        alert("SIMONE: 🥗 *She covers her salad container protectively.* 'The sheer caloric shockwaves are threatening my crisp ingredients! This environment is entirely hostile to dietary literacy!'");
    }

    // ✨ BROOKLYN
    else if (witnessId === 'brooklyn') {
        if (isBigFeliz) {
            alert("*Brooklyn lets out a high-pitched, piercing shriek, dropping her popstar headphones as the floor tiles tilt like a pirate ship!*");
            alert("BROOKLYN: 'Oh my gosh, is the structural integrity of the entire district compromised?! My ears are ringing! Someone tell me the staging equipment isn't broken! 😭🎶'");
        } else if (isFatMp1) {
            alert("*Brooklyn covers her face, trembling slightly and looking genuinely sad to see how her friend and corporate boss transformed.*");
            alert("BROOKLYN: 'Boss... why did it have to end up like this? You used to review the charts with us, now you just review the deep-fryer capacity... it's so heartbreaking... 💔😢'");
        }
    }

    // 💎 MP2
    else if (witnessId === 'mp2') {
        if (isBigFeliz) {
            alert("*The counter is a few inches taller than MP2. As the floor buckles, his bright cyan high-tops lose traction and he clings to the countertop edge for dear life, desperately securing his gold chain.*");
            alert("*He stares down at his sneakers in a state of absolute, quiet existential exhaustion, looking incredibly adorable yet profoundly defeated by life.*");
            alert("MP2: '...I am trapped in an administrative nightmare. The sheer weight of those footsteps makes me question why I even woke up to report for my shift today.'");
        } else if (isFatMp1) {
            alert("*MP2 adjusts his gold chain, looking completely disgusted and profoundly disappointed at his former best friend and boss.*");
            alert("MP2: 'Completely unclassy. To think we managed corporate accounts together, and now you behave like an oversized industrial mixer. You are a absolute stain on our professional record.'");
        }
    }

    // 👁️ MP1
    else if (witnessId === 'mp1') {
        if (isBigFeliz) {
            if (window.mp1State === "fat_owner") {
                alert("MP1: 'Look at her trying to copy my presence! Absolute amateur hour! I am twice the absolute mass of the Biggie bloodline combined! Watch how a real executive commands a floor plan! 👁️🍔'");
            } else {
                if (Math.random() < 0.5) {
                    alert("MP1: *He lets out a breezy, professional chuckle, casually brushing some fallen drywall dust off his vest.* 'A little structural vibration builds character! After working these brutal evening shifts, I need a massive reward anyway. No earthquake stops the grind! 😉'");
                } else {
                    alert("MP1: 'ARE YOU KIDDING ME?! I AM AN EXECUTIVE TRYING TO ACQUIRE ASSETS IN THIS SECTOR! Lower the volume of these tantrums before I file an injunction and liquidate your kitchen counter! Get to work!'");
                }
            }
        }
    }

    // 📦 VESPER
    else if (witnessId === 'vesper') {
        if (isBigFeliz) {
            alert("*The shockwave hits Vesper—the skinniest courier in the district—and sends him or her flying completely off the ground!*");
            alert("VESPER: '(><) NOOO! I am airborne again! Why does this always happen to the delivery staff?! (T__T)'");
        } else if (isFatMp1) {
            alert("*The massive weight of Fat MP1's footsteps creates a vertical launch trajectory directly beneath Vesper's boots.*");
            alert("*Vesper launches upward with zero control, crashing directly into the kitchen roof grid!*");
            alert("VESPER: '（*_*）...Ouch. My head is structurally compromised... I need an Izze break immediately... (x_x)'");
        }
    }
    
    // 🍔 REGULAR CUSTOMERS ARE NOW SILENT
    // No alert blocks here means 'regular_joe' or 'psychosis_witness' will pass through smoothly without interrupting the game!
};

window.startOrderGame = function() {
    console.log("Function started!"); 
    if (typeof orderInterval !== 'undefined') clearInterval(orderInterval); 

    // 🌟 LOOK-BACK MEMORY: Capture the previous state safely
    let previousCustomerVipId = (typeof activeOrder !== 'undefined' && activeOrder) ? activeOrder.vipId : null;

    // --- ⏰ CONFIGURATION STAGE ---
    window.timeOfDay = Math.random() < 0.5 ? "day" : "night";
    window.employeeHelpUsed = false; 

    const helpBtn = document.getElementById('employee-help-btn');
    if (helpBtn) helpBtn.classList.remove('hidden');
  
    const tkt = document.getElementById('order-ticket');
    const listEl = document.getElementById('order-list');
    const header = document.getElementById('customer-type-header');
    const nameEl = document.getElementById('order-name');
    const askBtn = document.getElementById('ask-name-btn');

    if (askBtn) askBtn.classList.add('hidden'); 
    
    if (tkt) {
        tkt.style.background = "white"; 
        tkt.style.color = "black";      
        tkt.style.borderLeft = "5px solid #f1c40f"; 
        tkt.style.boxShadow = "2px 2px 10px rgba(0,0,0,0.5)";
    }

    if (!tkt || !listEl) {
        console.error("Missing HTML elements: order-ticket or order-list");
        return;
    }
    
    // 🔴 BLOCK A: THE PSYCHOSIS LOCKDOWN (Overrides normal spawning)
    if (typeof window.mp2PsychosisActive !== 'undefined' && window.mp2PsychosisActive) {
        let customerType = 'regular';
        const messExists = document.getElementById('mp2-psychosis-mess');
        let chance = Math.random();

        if (chance <= 0.25) {
            customerType = 'inspector';
            if (messExists) {
                if (typeof window.inspectorStrikeTimer !== 'undefined') clearTimeout(window.inspectorStrikeTimer); 
                
                alert(`🚨 JUMPSCARE! 🚨\nHEALTH INSPECTOR: "I was told there was a symphony... but all I see is a man tracing pentagrams in sauce and enough safety violations to bury this city! EXPLAIN YOURSELF!"`);
                
                window.inspectorStrikeTimer = setTimeout(() => {
                    if (document.getElementById('mp2-psychosis-mess')) {
                        if (typeof executeShutdown === "function") executeShutdown();
                        alert("SHUTDOWN: Failure to maintain sanitary conditions during a bovine ritual.");
                    }
                }, 5000);
            }
        } 

        const names = (typeof possibleNames !== 'undefined') ? possibleNames : ["Terrified"];
        const randomName = names[Math.floor(Math.random() * names.length)];

        activeOrder = { 
            name: randomName + " Burger", 
            items: (typeof window.generateRandomOrder === "function") ? window.generateRandomOrder() : ['bun', 'patty', 'bun'], 
            type: customerType,
            vipId: 'psychosis_witness' // Distinct ID to avoid running earthquake logic
        };
        
        if (header) {
            header.innerHTML = customerType === 'inspector' ? "Health Inspector! 📋🚨" : "Terrified Customer 🛎️";
        }
        
    } else {
        // 🟢 BLOCK B: NORMAL GAMEPLAY LOOP
        let customerRoll = Math.random(); 

        // 1. OFFICER MERCED
        if (customerRoll < 0.10) {
            activeOrder = {
                name: "???",
                items: (typeof window.generateRandomOrder === "function") ? window.generateRandomOrder() : ['bun', 'patty', 'bun'],
                type: 'vip_police',
                vipId: 'merced'
            };
        if (header) header.innerHTML = "⭐ Special Customer"; 
        if (askBtn) askBtn.classList.remove('hidden'); 
    }
        // 2. BIG FELIZ
        else if (customerRoll >= 0.10 && customerRoll < 0.20) {
            if (typeof window.applyEarthquakePenalty === "function") window.applyEarthquakePenalty(5000); 
            
            activeOrder = {
                name: "???", 
                items: (typeof window.generateRandomOrder === "function") 
                    ? window.generateRandomOrder().concat(['fries_large', 'cheese', 'onion', 'onion']) 
                    : ['bun', 'patty', 'cheese', 'onion', 'onion', 'fries_large', 'bun'],
                type: 'vip_boss',
                vipId: 'big_feliz'
            };
            if (header) header.innerHTML = "⭐ Special Customer"; 
            if (askBtn) askBtn.classList.remove('hidden'); 
        }
        // 3. VIR (0.20 - 0.29)
    else if (customerRoll >= 0.20 && customerRoll < 0.30) {
        activeOrder = { 
            name: "???", 
            items: ['bun', 'lettuce', 'tomato', 'onion', 'bun'], 
            type: 'vip_rival', 
            vipId: 'vir' 
        };
        if (header) header.innerHTML = "⭐ Special Customer"; // Hidden title initially!
        if (askBtn) askBtn.classList.remove('hidden');
    }
        // 4. SIMONE
        else if (customerRoll >= 0.30 && customerRoll < 0.40) { 
            activeOrder = { 
                name: "??? Burger", 
                items: ['bun', 'bun', 'patty', 'mustard', 'tomato', 'onion', 'onion', 'onion', 'fries_small', 'izze_orange'], 
                type: 'vip_rival',
                vipId: 'simone'
            };
            if (header) header.innerHTML = "⭐ Special Customer";
            if (askBtn) askBtn.classList.remove('hidden'); 
        } 
        // 5. BROOKLYN
        else if (customerRoll >= 0.40 && customerRoll < 0.50) { 
            let baseItems = (typeof window.generateRandomOrder === "function") ? window.generateRandomOrder() : ['bun', 'patty', 'cheese', 'bun'];
            let brooklynItems = [...baseItems]; 
            if (!brooklynItems.includes('sticker')) brooklynItems.push('sticker');

            activeOrder = { 
                name: "??? Burger", 
                items: brooklynItems, 
                type: 'vip_popstar',
                vipId: 'brooklyn'
            };
            if (header) header.innerHTML = "⭐ Special Customer";
            if (askBtn) askBtn.classList.remove('hidden'); 
        } 
        // 6. MP2 TRAUMA DETERMINATION
        else if (customerRoll >= 0.50 && customerRoll < 0.60) {
            let mp2Items = [];
            let timerMultiplier = 1; 
            let currentTrauma = 0; 
            
            if (typeof window.mp2TraumaPhase !== 'undefined' && window.mp2TraumaPhase > 0) {
                currentTrauma = window.mp2TraumaPhase; 
                if (currentTrauma === 3) { mp2Items = ['bun', 'patty', 'lettuce', 'lettuce', 'lettuce', 'bun']; timerMultiplier = 1.5; } 
                else if (currentTrauma === 2) { mp2Items = ['bun', 'patty', 'cheese', 'bun']; timerMultiplier = 1.5; } 
                else if (currentTrauma === 1) { mp2Items = ['bun', 'patty', 'bun']; }
                window.mp2TraumaPhase--;
            } else {
                mp2Items = (typeof window.generateRandomOrder === "function") ? window.generateRandomOrder() : ['bun', 'patty', 'cheese', 'bun']; 
            }

            activeOrder = { 
                name: "??? Burger", 
                items: mp2Items, 
                type: 'vip_superstar',
                vipId: 'mp2',
                timerMod: timerMultiplier,
                traumaLevel: currentTrauma 
            };
            if (header) header.innerHTML = "⭐ Special Customer";
            if (askBtn) askBtn.classList.remove('hidden');
        } 
        // 7. MP1
        else if (customerRoll >= 0.60 && customerRoll < 0.70) {
            let mp1Items = (typeof window.generateRandomOrder === "function") ? window.generateRandomOrder() : ['bun', 'patty', 'bun'];
            if (!mp1Items.includes('pickle')) mp1Items.push('pickle');

            activeOrder = {
                name: "???",
                items: mp1Items,
                type: 'vip_boss',
                vipId: 'mp1'
            };
            if (header) header.innerHTML = "⭐ Special Customer";
            if (askBtn) askBtn.classList.remove('hidden');

            if (window.mp1State === "fat_owner" && typeof window.applyEarthquakePenalty === "function") {
                window.applyEarthquakePenalty(5000);
            }
        }
        // 8. VESPER
        else if (customerRoll >= 0.70 && customerRoll < 0.80) {
            let vesperItems = (typeof window.generateRandomOrder === "function") ? window.generateRandomOrder() : ['bun', 'patty', 'bun'];
            if (!vesperItems.includes('izze_raspberry')) vesperItems.push('izze_raspberry');

            activeOrder = {
                name: "??? Burger",
                items: vesperItems,
                type: 'vip_courier',
                vipId: 'vesper',
                timerMod: 0.5 
            };
            if (header) header.innerHTML = "⭐ Special Customer";
            if (askBtn) askBtn.classList.remove('hidden');

            if (tkt) {
                tkt.style.background = ""; tkt.style.color = ""; tkt.style.border = ""; tkt.style.boxShadow = "";
            }
        } 
        // 🍔 DEFAULT STANDARD POOL
        else {
            const names = (typeof possibleNames !== 'undefined') ? possibleNames : ["Hungry Guy"];
            const randomName = names[Math.floor(Math.random() * names.length)];
            let customerPool = ['regular', 'regular', 'rival', 'inspector']; 
            
            if (window.simoneRumorsActive === "severe") customerPool = ['regular', 'rival', 'rival', 'rival']; 
            else if (window.simoneRumorsActive === true) customerPool = ['regular', 'regular', 'rival', 'rival']; 

            const customerType = customerPool[Math.floor(Math.random() * customerPool.length)];

            activeOrder = { 
                name: randomName + " Burger", 
                items: (typeof generateRandomOrder === "function") ? generateRandomOrder() : ['bun', 'patty', 'bun'], 
                type: customerType,
                vipId: 'regular_joe'
            };
            
            if (header) {
                if (customerType === 'rival') header.innerHTML = window.simoneRumorsActive === "severe" ? "Investigating Rival! 📸🥗" : "Skinny Salads Rival! 🥗";
                else if (customerType === 'inspector') header.innerHTML = "Health Inspector! 📋🚨";
                else header.innerHTML = "Order Up! 🛎️";
            }
        }
    } 

    // --- 🎫 UI RENDER STAGE ---
    tkt.classList.remove('hidden');
    if (nameEl) nameEl.innerText = activeOrder.name;
    listEl.innerHTML = ''; 

    const tally = {};
    activeOrder.items.forEach(item => { tally[item] = (tally[item] || 0) + 1; });

    for (const [key, count] of Object.entries(tally)) {
        const li = document.createElement('li');
        const itemName = (typeof ingredientDictionary !== 'undefined' && ingredientDictionary[key]) ? ingredientDictionary[key] : key;
        li.innerText = `${count}x ${itemName}`;
        listEl.appendChild(li);
    }

    // --- ⏱️ TIMER INITIALIZATION STAGE ---
    let modifier = (typeof activeOrder.timerMod !== 'undefined') ? activeOrder.timerMod : 1;
    totalTime = Math.floor((15 + (activeOrder.items.length * 5)) * modifier); 
    currentTime = totalTime; 

    if (typeof updateTimerUI === "function") updateTimerUI();
    
    orderInterval = setInterval(() => {
        currentTime--;
        if (typeof updateTimerUI === "function") updateTimerUI();
        if (currentTime <= 0) {
            clearInterval(orderInterval);
            if (typeof failOrderTimeout === "function") failOrderTimeout();
        }
    }, 1000); 

    // =====================================================================
    // 🌋 SAFETY-INSULATED SEISMIC INJECTION CONTEXT
    // =====================================================================
    // The conditional check blocks earthquakes if MP2 is actively processing a breakdown/lockdown!
    if (typeof window.mp2PsychosisActive !== 'undefined' && window.mp2PsychosisActive) {
        console.log("Seismic Engine Suppressed: Psychosis Event Active.");
        return;
    }

    if (previousCustomerVipId === 'big_feliz') {
        if (typeof window.handleIncomingEarthquakeReactions === "function") {
            window.handleIncomingEarthquakeReactions('big_feliz', activeOrder.vipId);
        }
    } 
    else if (previousCustomerVipId === 'mp1' && window.mp1State === "fat_owner") {
        if (typeof window.handleIncomingEarthquakeReactions === "function") {
            window.handleIncomingEarthquakeReactions('fat_mp1', activeOrder.vipId);
        }
    }
};

// --- 🤝 EMPLOYEE ASSISTANCE SYSTEM ---
window.askEmployeeHelp = function() {
    // 🚫 Check if an active order exists
    if (!activeOrder) {
        alert("There's no customer at the counter to help you with! 🍳");
        return;
    }

    // 🚫 Prevent infinite spamming per customer round
    if (window.employeeHelpUsed) {
        alert("You've already asked your team for help with this order! They're busy! 🛑");
        return;
    }

    // Mark help as consumed for this round
    window.employeeHelpUsed = true;

    // Hide or disable the button visually so the user knows it's spent
    const helpBtn = document.getElementById('employee-help-btn');
    if (helpBtn) helpBtn.classList.add('hidden');

    // ☀️ DAYTIME OPERATIONS: FORTUNATA COOPERATION
    if (window.timeOfDay === "day") {
        alert(`FORTUNATA: *The old, heavy-set woman wipes her hands on her apron, nodding heavily as she squints through the kitchen window.* \n\n"Ah, look... I no speak good English, but I know food, yes? Customero wants... eh... ${activeOrder.items.length} items total. Look closely at the paper... it have a drink? ${activeOrder.items.some(i => i.includes('izze')) ? 'Yes, yes, an Izze mix!' : 'No drink, only dry food!'}"`);
        
        // Mechanical Benefit: Fortunata drops a direct hint about the item array length and presence of an Izze drink
        alert(`(FORTUNATA'S DAYTIME ASSIST: She checked the ticket structure! The total target item count is exactly ${activeOrder.items.length}.)`);
        return;
    } 
    
    // 🌙 NIGHTTIME OPERATIONS: ELIAS (THE FIXER) COOPERATION
    else if (window.timeOfDay === "night") {
        alert(`ELIAS: *The 27-year-old tired, aloof man sighs deeply, leaning against the prep station with dark circles under his eyes. His posture is completely traumatized by old operations, but his precision is terrifying.* \n\n"Don't panic. I've dealt with worse than an unreadable line ticket. Let me fix this."`);
        
        // Mechanical Benefit: The Fixer uses his underworld tracking to instantly reveal 2 random correct items on the ticket!
        let uniqueItems = [...new Set(activeOrder.items)];
        let revealedItems = [];
        
        // Pick up to two distinct items to reveal to the player
        for (let i = 0; i < 2; i++) {
            if (uniqueItems.length > 0) {
                let randIndex = Math.floor(Math.random() * uniqueItems.length);
                revealedItems.push(uniqueItems.splice(randIndex, 1)[0]);
            }
        }

        // Translate code terms back to clean readable terminology for the popup
        let readableList = revealedItems.map(item => item.replace(/_/g, ' ')).join(' and ');

        alert(`ELIAS: *He taps a scarred finger right over the ticket line code.* \n\n"I ran the signature analysis. This person definitely expects **${readableList}** on their tray. Don't mess it up, I don't want to clean up a mistake tonight."`);
        return;
    }
};

// --- Invisible Reputation Stats ---
let badReputation = 0; 
let rivalStrikes = 0; 

// --- VIP & Inventory Tracking ---
let regularsServedThisSession = 0;
let rivalEncounters = 0;
let knownVIPs = { simone: false };
let premiumDrinks = { 'soda_coke': 0, 'soda_sprite': 0, 'soda_drp_shake': 0 };

// --- Audio Synthesizer Engine ---
window.audioCtx = window.audioCtx || new (window.AudioContext || window.webkitAudioContext)();

window.playCrunch = function() { 
    if (window.audioCtx.state === 'suspended') window.audioCtx.resume(); 
    const bufferSize = window.audioCtx.sampleRate * 0.08; 
    const buffer = window.audioCtx.createBuffer(1, bufferSize, window.audioCtx.sampleRate); 
    const data = buffer.getChannelData(0); 
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1; 
    const noise = window.audioCtx.createBufferSource(); 
    noise.buffer = buffer; 
    const bandpass = window.audioCtx.createBiquadFilter(); 
    bandpass.type = 'bandpass'; 
    bandpass.frequency.value = 800; 
    const gain = window.audioCtx.createGain(); 
    gain.gain.setValueAtTime(1, window.audioCtx.currentTime); 
    gain.gain.exponentialRampToValueAtTime(0.01, window.audioCtx.currentTime + 0.08); 
    noise.connect(bandpass).connect(gain).connect(window.audioCtx.destination); 
    noise.start(); 
};

window.playSplat = function() { 
    if (window.audioCtx.state === 'suspended') window.audioCtx.resume(); 
    const osc = window.audioCtx.createOscillator(); 
    const gain = window.audioCtx.createGain(); 
    osc.type = 'sine'; 
    osc.frequency.setValueAtTime(800, window.audioCtx.currentTime); 
    osc.frequency.exponentialRampToValueAtTime(100, window.audioCtx.currentTime + 0.15); 
    gain.gain.setValueAtTime(1, window.audioCtx.currentTime); 
    gain.gain.exponentialRampToValueAtTime(0.01, window.audioCtx.currentTime + 0.15); 
    osc.connect(gain).connect(window.audioCtx.destination); 
    osc.start(); 
    osc.stop(window.audioCtx.currentTime + 0.15); 
};

window.playDing = function() { 
    if (window.audioCtx.state === 'suspended') window.audioCtx.resume(); 
    const osc = window.audioCtx.createOscillator(); 
    const gain = window.audioCtx.createGain(); 
    osc.type = 'sine'; 
    osc.frequency.setValueAtTime(1200, window.audioCtx.currentTime); 
    osc.frequency.exponentialRampToValueAtTime(600, window.audioCtx.currentTime + 0.5); 
    gain.gain.setValueAtTime(1, window.audioCtx.currentTime); 
    gain.gain.exponentialRampToValueAtTime(0.01, window.audioCtx.currentTime + 0.5); 
    osc.connect(gain).connect(window.audioCtx.destination); 
    osc.start(); 
    osc.stop(window.audioCtx.currentTime + 0.5); 
};

window.playMagic = function() { 
    if (window.audioCtx.state === 'suspended') window.audioCtx.resume(); 
    const osc = window.audioCtx.createOscillator(); 
    const gain = window.audioCtx.createGain(); 
    osc.type = 'triangle'; 
    osc.frequency.setValueAtTime(400, window.audioCtx.currentTime); 
    osc.frequency.linearRampToValueAtTime(800, window.audioCtx.currentTime + 0.2); 
    osc.frequency.linearRampToValueAtTime(1200, window.audioCtx.currentTime + 0.4); 
    gain.gain.setValueAtTime(0, window.audioCtx.currentTime); 
    gain.gain.linearRampToValueAtTime(0.5, window.audioCtx.currentTime + 0.1); 
    gain.gain.exponentialRampToValueAtTime(0.01, window.audioCtx.currentTime + 0.5); 
    osc.connect(gain).connect(window.audioCtx.destination); 
    osc.start(); 
    osc.stop(window.audioCtx.currentTime + 0.5); 
};

// 🐄 DIGITAL MOO: A low frequency slide

// 🐄 DIGITAL MOO: iPad Optimized with a "Mmm-oooo" filter sweep
window.playSynthMoo = function() {
    if (window.audioCtx.state === 'suspended') window.audioCtx.resume();
    const osc = window.audioCtx.createOscillator();
    const gain = window.audioCtx.createGain();
    const filter = window.audioCtx.createBiquadFilter();

    // ⏱️ The iPad Fix: Add a tiny 0.05s buffer so iOS can do the math
    const now = window.audioCtx.currentTime + 0.05;

    osc.type = 'sawtooth'; 
    osc.frequency.setValueAtTime(130, now); 
    osc.frequency.exponentialRampToValueAtTime(60, now + 1.2); // Slide the pitch down

    // This creates the "mouth opening" sound
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(300, now); // Mmm...
    filter.frequency.linearRampToValueAtTime(900, now + 0.2); // ...OOO...
    filter.frequency.linearRampToValueAtTime(200, now + 1.2); // ...ooo

    // Fade the volume smoothly so it doesn't "pop" or beep endlessly
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.5, now + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 1.2);

    osc.connect(filter).connect(gain).connect(window.audioCtx.destination);
    osc.start(now);
    osc.stop(now + 1.2);
};

// 💢 ANGRY MOO: iPad Optimized
window.playAngrySynthMoo = function() {
    if (window.audioCtx.state === 'suspended') window.audioCtx.resume();
    const osc = window.audioCtx.createOscillator();
    const gain = window.audioCtx.createGain();
    const filter = window.audioCtx.createBiquadFilter();

    const now = window.audioCtx.currentTime + 0.05;

    osc.type = 'square'; // Square wave for a honking, aggressive sound
    osc.frequency.setValueAtTime(180, now); 
    osc.frequency.exponentialRampToValueAtTime(50, now + 0.8); // Fast, angry drop

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, now);
    filter.frequency.linearRampToValueAtTime(300, now + 0.8);

    gain.gain.setValueAtTime(0, now); 
    gain.gain.linearRampToValueAtTime(0.6, now + 0.05); // Faster, louder attack
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);

    osc.connect(filter).connect(gain).connect(window.audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.8);
};

// 🔔 DIGITAL COWBELL: iPad Optimized
window.playSynthCowbell = function() {
    if (window.audioCtx.state === 'suspended') window.audioCtx.resume();
    const osc1 = window.audioCtx.createOscillator();
    const osc2 = window.audioCtx.createOscillator();
    const gain = window.audioCtx.createGain();

    const now = window.audioCtx.currentTime + 0.05;

    osc1.type = 'square';
    osc2.type = 'square';
    osc1.frequency.setValueAtTime(800, now);
    osc2.frequency.setValueAtTime(540, now); 

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.02); // Quick metallic strike
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(window.audioCtx.destination);

    osc1.start(now); osc2.start(now);
    osc1.stop(now + 0.15); osc2.stop(now + 0.15);
};

// 🔥 iOS SUPER UNLOCKER 🔥
// iPads require a "dummy" sound to play on the first tap to unlock the audio engine
const unlockAudioForIOS = function() {
    if (window.audioCtx) {
        if (window.audioCtx.state === 'suspended') {
            window.audioCtx.resume();
        }
        // Play 1 millisecond of absolute silence
        const buffer = window.audioCtx.createBuffer(1, 1, 22050);
        const source = window.audioCtx.createBufferSource();
        source.buffer = buffer;
        source.connect(window.audioCtx.destination);
        source.start(0);
    }
    
    // Remove the listeners once unlocked so we don't keep playing silence
    document.body.removeEventListener('click', unlockAudioForIOS);
    document.body.removeEventListener('touchstart', unlockAudioForIOS);
};

// Listen for both clicks (mouse) and touchstarts (iPad fingers)
document.body.addEventListener('click', unlockAudioForIOS);
document.body.addEventListener('touchstart', unlockAudioForIOS);

// --- 3D Scene Setup ---
const container = document.getElementById('scene-container');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000); camera.position.set(0, 5, 15); camera.lookAt(0, 0, 0);
const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true, alpha: true }); renderer.setClearColor(0x000000, 0); renderer.setSize(window.innerWidth, window.innerHeight); container.appendChild(renderer.domElement);
let controls; if (typeof THREE.OrbitControls !== 'undefined') { controls = new THREE.OrbitControls(camera, renderer.domElement); controls.target.set(0, 3, 0); controls.update(); }

const ambientLight = new THREE.AmbientLight(0xffffff, 0.6); scene.add(ambientLight);
const dirLight = new THREE.DirectionalLight(0xffffff, 0.8); dirLight.position.set(5, 10, 7); scene.add(dirLight);

document.getElementById('lighting-theme').addEventListener('change', (e) => {
  const theme = e.target.value;
  if (theme === 'day') { ambientLight.color.setHex(0xffffff); ambientLight.intensity = 0.6; dirLight.color.setHex(0xffffff); dirLight.intensity = 0.8; } 
  else if (theme === 'diner') { ambientLight.color.setHex(0x404060); ambientLight.intensity = 0.8; dirLight.color.setHex(0xffaa00); dirLight.intensity = 0.9; } 
  else if (theme === 'neon') { ambientLight.color.setHex(0xff00ff); ambientLight.intensity = 0.5; dirLight.color.setHex(0x00ffff); dirLight.intensity = 1.0; }
});

const floorGeo = new THREE.PlaneGeometry(100, 100); const floorMat = new THREE.MeshLambertMaterial({ color: 0xdddddd }); const floorMesh = new THREE.Mesh(floorGeo, floorMat); floorMesh.rotation.x = -Math.PI / 2; floorMesh.position.y = -0.15; scene.add(floorMesh);

let autoRotate = true; document.getElementById('toggle-rotation').addEventListener('click', (e) => { autoRotate = !autoRotate; e.target.innerText = autoRotate ? "Stop Spinning 🛑" : "Start Spinning 🔄"; e.target.style.background = autoRotate ? "#34495e" : "#2ecc71"; });

let isZeroGravity = false;

window.toggleZeroGravity = function() {
    if (!activeOrder) return;

    // --- 1. ⭐ SIMONE'S REACTION (The Catalyst) ---
    if (activeOrder.vipId === 'simone') {
        let roll = Math.random(); 

        if (roll < 0.05) { 
            // 5% CHANCE: INSTANT SHUTDOWN
            const simoneFloatEndings = [
                "🛸 UNIDENTIFIED FRYING OBJECT 🛸\nSimone captured your floating burger on camera and reported you to the FAA for 'unauthorized airspace grease'. You are permanently shut down!",
                "🧙‍♀️ BURGER WITCHCRAFT 🧙‍♀️\nSimone convinced her followers you are using dark caloric magic. An angry mob of wellness influencers stormed the building. You are ruined!",
                "🎈 THE BALLOON POP 🎈\nSimone popped your floating burger with a sharp piece of kale. The resulting grease explosion condemned the building. Game Over!",
                "😇 THE BLESSED AURA 😇\nSimone declared your floating burger an affront to her 'Holy Goddess of Greens' status. She blessed your restaurant by permanently sealing the doors shut with giant healing crystals. You are out of business!"
            ];
            alert(simoneFloatEndings[Math.floor(Math.random() * simoneFloatEndings.length)]);
            if (typeof executeShutdown === "function") executeShutdown();

        } else if (roll < 0.50) { 
            // 45% CHANCE: SUED + RUMORS SPREAD
            const fine = Math.floor(Math.random() * 500000) + 100000;
            gameScore -= fine;
            window.simoneRumorsActive = true; 
            
            alert(`SIMONE: "I knew it! You're serving unnatural flying anomalies!" 🦅🍔`);
            alert(`Her lawyers sue you for $${fine}, and she's texting every Skinny Salads rival to come investigate! 📉💀`);
            const scoreEl = document.getElementById('score-value');
            if (scoreEl) scoreEl.innerText = gameScore;

        } else { 
            // 50% CHANCE: SIGNIFICANT RUMORS SPREAD
            window.simoneRumorsActive = "severe"; 
            alert(`SIMONE: "I thought your burgers were made out of cows, not birds..." 🦅🍔`);
            alert(`She storms out to tell her followers. Prepare for a massive influx of Skinny Salads rivals! 📉🏃‍♂️`);
        }
        
        // Clean up the order since she leaves
        clearInterval(orderInterval);
        activeOrder = null;
        const tkt = document.getElementById('order-ticket');
        if (tkt) tkt.classList.add('hidden');
        if (typeof cleanPlate === "function") cleanPlate(); 
        if (typeof startOrderGame === "function") startOrderGame();
        return; // Stops the rest of the function from running!
    }

    // --- 2. 🏃‍♂️ RIVAL REACTION (Dynamic Rumor Connection) ---
    if (activeOrder && activeOrder.type === 'rival') {
        // 🛑 Stop the timer immediately so the plate doesn't auto-clean!
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);

        if (window.simoneRumorsActive) {
            // --- RUMORS ARE ACTIVE (They came looking for trouble) ---
            let rivalRoll = Math.random();

            if (rivalRoll < 0.10) {
                // 10% CHANCE: YOU WIN THE LAWSUIT + GET PAID
                let settlement = Math.floor(Math.random() * 5000) + 1000; 
                gameScore += settlement;
                alert(`RIVAL: "Aha! Simone was right! The flying burger is real! I'm suing— wait, a counter-suit?!"\n\nYou won the lawsuit for defamation! The judge awards you $${settlement}! ⚖️💰`);
                const scoreEl = document.getElementById('score-value');
                if (scoreEl) scoreEl.innerText = gameScore;
                
            } else if (rivalRoll < 0.60) {
                // 50% CHANCE: SUED
                const fine = Math.floor(Math.random() * 50000) + 10000;
                gameScore -= fine;
                
                // 🤫 SILENT STRIKES
                if (typeof badReputation !== 'undefined') badReputation += 1; 
                if (typeof rivalStrikes !== 'undefined') rivalStrikes += 1; 

                alert(`RIVAL: "Gotcha! It's an aerial health hazard!"\n\nYou get sued for $${fine}! 💸🍔`);
                const scoreEl = document.getElementById('score-value');
                if (scoreEl) scoreEl.innerText = gameScore;

            } else {
                // 40% CHANCE: SUED AND SHUT DOWN
                const rivalFloatEndings = [
                    "📸 CAUGHT IN 4K 📸\nThe rival recorded your floating burger and sent it to the health department. The CDC classified your restaurant as a paranormal hazard. Game Over!",
                    "🚀 ORBITAL LAWSUIT 🚀\nThe rival sued you for 'gravitational negligence'. The legal fees completely bankrupt you. Biggie's Burgers is closed permanently!"
                ];
                alert(rivalFloatEndings[Math.floor(Math.random() * rivalFloatEndings.length)]);
                if (typeof executeShutdown === "function") executeShutdown();
            }
        } else {
            // --- RUMORS ARE NOT ACTIVE (The Rival discovers it first!) ---
            let rivalFirstRoll = Math.random();
            
            if (rivalFirstRoll < 0.50) {
                // They snitch to Simone and start the rumors!
                alert(`RIVAL: "What in the... Is that burger hovering?! This isn't FDA approved! I'm sending a video of this 'UFO' to Simone immediately!" 📱🛸`);
                window.simoneRumorsActive = true; 
                
                // 🤫 SILENT STRIKE
                if (typeof rivalStrikes !== 'undefined') rivalStrikes += 1; 
                
                alert(`The rival runs away to post the video! Now the whole Skinny Salads syndicate knows your secret! Prepare for trouble! 🏃‍♂️📉`);
            } else {
                // They steal the idea!
                alert(`RIVAL: "Floating food?! Skinny Salads could charge $80 for a 'Zero-G Arugula Sphere'! I'm stealing this intellectual property!" 🏃‍♂️💨🥗`);
                let stolenTech = Math.floor(Math.random() * 800) + 200;
                gameScore -= stolenTech;
                
                // 🤫 SILENT STRIKE
                if (typeof rivalStrikes !== 'undefined') rivalStrikes += 1; 

                alert(`The rival stole your anti-gravity blueprints! You lose $${stolenTech} in potential patents! 💸`);
                const scoreEl = document.getElementById('score-value');
                if (scoreEl) scoreEl.innerText = gameScore;
            }
        }

        // Clean up the order
        activeOrder = null;
        const tkt = document.getElementById('order-ticket');
        if (tkt) tkt.classList.add('hidden');
        if (typeof cleanPlate === "function") cleanPlate(); 
        
        // 🚨 RUN SHUTDOWN CHECKS SILENTLY
        if (typeof checkGeneralShutdown === "function") checkGeneralShutdown();
        if (typeof checkRivalShutdown === "function") checkRivalShutdown();

        setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        return; // Stops the rest of the function from running!
    }

    // 3. TOGGLE THE STATE FIRST
    isZeroGravity = !isZeroGravity; 
    
    // Update Button UI
    const btn = document.getElementById('zero-gravity-btn'); 
    if (btn) {
        btn.innerText = isZeroGravity ? "Restore Gravity 🌍" : "Zero Gravity 🌌"; 
        btn.style.background = isZeroGravity ? "#f39c12" : "#9b59b6";
    }

    // --- 🚨 4. INSPECTOR REACTION (Strict Bureaucrat) ---
    if (activeOrder.type === 'inspector' && isZeroGravity) {
        let inspectRoll = Math.random();

        if (inspectRoll < 0.50) {
            alert(`INSPECTOR: "Excuse me, but you do NOT have the proper FDA permits for Unregulated Anti-Gravity Food Preparation! This is a massive violation of Newtonian Physics!" 📝🛸`);
            let fine = Math.floor(Math.random() * 1500) + 500;
            gameScore -= fine;
            if (typeof badReputation !== 'undefined') badReputation++;
            alert(`You were fined $${fine} for violating the laws of physics! 💸`);
        } else {
            alert(`INSPECTOR: "Hovering ingredients?! This is a Level 5 Airborne Pathogen Hazard! I'm adding a strike to your record immediately!" 😡📉`);
            if (typeof badReputation !== 'undefined') badReputation += 2;
        }

        const scoreEl = document.getElementById('score-value');
        if (scoreEl) scoreEl.innerText = gameScore;
        if (typeof checkGeneralShutdown === "function") checkGeneralShutdown();
    }

    // 5. ✨ BROOKLYN VIP CHECK: Only reacts when it TURNS ON
    if (activeOrder.vipId === 'brooklyn' && isZeroGravity) { 
        if (typeof triggerBrooklynReaction === "function") triggerBrooklynReaction('float'); 
    }
  // 🐋 BIG FELIZ VIP CHECK: Only reacts when it TURNS ON
    if (activeOrder.vipId === 'big_feliz' && isZeroGravity) { 
        if (typeof triggerBigFelizReaction === "function") triggerBigFelizReaction('float'); 
    }
  // 6. 👑 VIR VIP CHECK: Only reacts when it TURNS ON
    if (activeOrder.vipId === 'vir' && isZeroGravity) { 
        if (typeof triggerVirReaction === "function") triggerVirReaction('float'); 
    }
  if (activeOrder.vipId === 'merced' && isZeroGravity) { 
        if (typeof triggerMercedReaction === "function") triggerMercedReaction('float'); 
    }
    // --- 💎 MP2 REACTION ROUTER ---
    if (activeOrder.vipId === 'mp2' && isZeroGravity) {
        if (typeof triggerMP2Reaction === "function") {
            triggerMP2Reaction('float'); 
        }
    }

    // 6. APPLY TO INGREDIENTS
    if (typeof burgerGroup !== 'undefined') {
        burgerGroup.children.forEach(child => { 
            if (child.isGroup) { 
                child.children.forEach(glob => { 
                    if (glob.userData && glob.userData.isIngredient) glob.userData.isBouncing = isZeroGravity;
                }); 
            } else if (child.userData && child.userData.isIngredient) { 
                child.userData.isBouncing = isZeroGravity; 
            } 
        }); 
    }
};

window.playerExtinguishFire = function() {
    // 1. Is there any fire active at all?
    let kitchenFire = (typeof isOnFire !== 'undefined' && isOnFire);
    let ritualFire = (typeof window.ritualFireActive !== 'undefined' && window.ritualFireActive);

    if (!kitchenFire && !ritualFire) {
        alert("There's no fire to put out! 🧯");
        return;
    }

    // 2. DEFUSE MP2'S RITUAL FIRE BOMB (If active)
    if (window.ritualFireActive) {
        console.log("Defusing MP2's grease fire countdown...");
        clearTimeout(window.fireDamageTimeout); // Stop the restaurant from blowing up/fining you!
        window.ritualFireActive = false;
    }

    // 3. Extinguish the Visual Three.js Scene
    if (typeof extinguishFire === "function") {
        extinguishFire();
    } else {
        // Hard-override cleanup loop if the engine lags during psychosis
        if (typeof fireParticles !== 'undefined') {
            fireParticles.forEach(flame => { if(scene) scene.remove(flame); });
            fireParticles = [];
        }
        isOnFire = false;
    }
    
    // 4. Keep the char-grilled status for the active customer order
    if (activeOrder) {
        activeOrder.isBurnt = true; 
    }
    
    // Custom narrative flavor depending on what you just saved
    if (window.mp2PsychosisActive) {
        alert("Whoosh! 🧯 You blasted MP2's sacred flame with the chemical extinguisher! The floor is saved, but the customer's burger is beautifully char-grilled by the toxic fumes!");
    } else {
        alert("Whoosh! 🧯 You put out the fire. The burger is now beautifully char-grilled.");
    }
};

// --- Fire Effect ---
let isOnFire = false; 
let fireParticles = [];

function extinguishFire() { 
    isOnFire = false; 
    fireParticles.forEach(flame => scene.remove(flame)); 
    fireParticles = []; 
}

window.setOnFire = function() {
    // 1. Validation
    if (burgerGroup.children.length <= 1) { 
        alert("There's nothing to set on fire! Build a burger first! 🔥"); 
        return; 
    }

    // 2. Create the Visuals
    if (!isOnFire) {
        isOnFire = true; 
        const fireGeo = new THREE.BoxGeometry(0.4, 0.4, 0.4); 
        const fireMat = new THREE.MeshBasicMaterial({ color: 0xff4500, transparent: true, opacity: 0.8 });
        
        for(let i=0; i<30; i++) { 
            const flame = new THREE.Mesh(fireGeo, fireMat); 
            flame.position.set((Math.random() - 0.5) * 4, currentHeight + Math.random() * 2, (Math.random() - 0.5) * 4); 
            flame.userData = { speed: 0.05 + Math.random() * 0.08, wobble: Math.random() * Math.PI * 2 }; 
            scene.add(flame); 
            fireParticles.push(flame); 
        }
    }

    // 3. ⭐ SIMONE VIP CHECK
    if (activeOrder && activeOrder.vipId === 'simone') { 
        triggerSimoneDoom('fire'); 
        return; 
    }

    // 4. ✨ BROOKLYN VIP CHECK
    if (activeOrder && activeOrder.vipId === 'brooklyn') { 
        triggerBrooklynReaction('fire'); 
        return; 
    }
    
    // --- 💎 MP2 REACTION ROUTER ---
    if (activeOrder && activeOrder.vipId === 'mp2') {
        if (typeof triggerMP2Reaction === "function") {
            triggerMP2Reaction('fire'); 
        }
        return; 
    }
  // 🐋 BIG FELIZ VIP CHECK
    if (activeOrder && activeOrder.vipId === 'big_feliz') { 
        triggerBigFelizReaction('fire'); 
        return; 
    }
  // 5. 👑 VIR VIP CHECK
    if (activeOrder && activeOrder.vipId === 'vir') { 
        if (typeof triggerVirReaction === "function") triggerVirReaction('fire'); 
        return; 
    }
 if (activeOrder && activeOrder.vipId === 'merced') { 
        if (typeof triggerMercedReaction === "function") triggerMercedReaction('fire'); 
        return; 
    } 

    // --- 🚨 INSPECTOR FIRE REACTION ---
    if (activeOrder && activeOrder.type === 'inspector') {
        alert(`INSPECTOR: "AHHH! ARE YOU INSANE?! YOU JUST IGNITED AN OPEN FLAME IN A COMMERCIAL KITCHEN! 😱🔥 I'M CALLING THE FIRE DEPARTMENT AND THE POLICE!"`);
        
        gameScore -= 1000; 
        if (typeof badReputation !== 'undefined') badReputation += 3; 
        
        const scoreVal = document.getElementById('score-value');
        if (scoreVal) scoreVal.innerText = gameScore;
        
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
        const tkt = document.getElementById('order-ticket');
        if (tkt) tkt.classList.add('hidden');
        
        activeOrder = null;
        
        if (typeof extinguishFire === "function") extinguishFire();
        if (typeof cleanPlate === "function") cleanPlate();
        if (typeof checkGeneralShutdown === "function") checkGeneralShutdown();
        
        setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        return; 
    }

  // --- 🏃‍♂️ RIVAL FIRE REACTION (The Dynamic Lawsuit) ---
    if (activeOrder && activeOrder.type === 'rival') {
        // 🛑 CRITICAL FIX: Stop the order timer IMMEDIATELY before showing alerts
        // This prevents the game from cleaning the plate in the background while you read!
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);

        let lawsuitRoll = Math.random();

        // Lowered to 5% chance they run away. 95% chance for the Lawsuit!
        if (lawsuitRoll < 0.05) {
            alert(`RIVAL: "FIRE?! You lunatics are trying to incinerate me! Skinny Salads would never!" 🏃‍♂️💨🔥`);
            
            // 🤫 SILENT STRIKES (Fleeing)
            if (typeof badReputation !== 'undefined') badReputation += 1; 
            if (typeof rivalStrikes !== 'undefined') rivalStrikes += 1;

        } else {
            let winChance = 0.20; // Base 20% win (80% lose)
            
            // ALERT 1: The rival publicly announces the strike!
            alert(`RIVAL: "Attempted arson?! Your Honor, I demand an official strike be added to their corporate record! I'm suing Biggie's Burgers for everything you have!" ⚖️🔥`);
            
            // ALERT 2: Court transition
            alert(`*BANG BANG* 🔨\n...WEEKS LATER IN CIVIL COURT...`);

            let isMP2Unlocked = (typeof window.mp2CharUnlocked !== 'undefined' && window.mp2CharUnlocked);
            let hasMP2 = false;
            let hasMP1 = false;
            let mp2Attack = false;

            // 🌟 25% CHANCE MP2 APPEARS IN COURT (If unlocked)
            if (isMP2Unlocked && Math.random() < 0.25) {
                hasMP2 = true;
                let rareRoll = Math.random();
                
                // ALERT 3: VIP Objection (if triggered)
                if (rareRoll < 0.20) { // MP1 appears too
                    hasMP1 = true;
                    winChance = 0.70;
                    alert(`*OBJECTION!* The courtroom doors fly open with a deafening crash! MP2 strides in, accompanied by the towering, intimidating silhouette of the man in the trench coat (MP1)! The gallery gasps in shock!`);
                } else if (rareRoll < 0.60) { // MP2 has a medical attack
                    mp2Attack = true;
                    alert(`*OBJECTION!* The doors burst open! It's MP2! He takes the stand, pointing dramatically at the Rival... but suddenly he collapses! The sheer stress of the trial is triggering a severe medical attack right in front of the judge!`);
                } else { // Standard MP2 defense
                    winChance = 0.50;
                    alert(`*OBJECTION!* The courtroom doors slam open! MP2 marches down the aisle, his eyes burning with culinary righteousness! "Their smokey charred patties are an absolute triumph of flavor profile!" he testifies! The jury is stunned!`);
                }
            }

            // --- TRIAL RESOLUTION ---
            // ALERT 4: Outcome
            if (mp2Attack) {
                alert(`The courtroom erupts into absolute chaos! Paramedics rush the stand. The public is deeply worried for MP2, causing a massive media frenzy. The judge throws the case out in a panic! Case dismissed! 🏥📉`);
            } else {
                let trialResult = Math.random();
                if (trialResult < winChance) {
                    // WON LAWSUIT
                    let settlement = Math.floor(Math.random() * 5000) + 2000;
                    gameScore += settlement;
                    alert(`The jury sides with Biggie's Burgers! You win the counter-suit for defamation! The judge awards you $${settlement}! 🤑👨‍⚖️`);
                } else {
                    // LOST LAWSUIT
                    // 🛑 MOVED STRIKES HERE: Now you only get strikes if you actually lose!
                    if (typeof badReputation !== 'undefined') badReputation += 2; 
                    if (typeof rivalStrikes !== 'undefined') rivalStrikes += 2;

                    let fine = Math.floor(Math.random() * 5000) + 2000;
                    gameScore -= fine;
                    
                    if (hasMP1) {
                        window.mp1BailoutPending = true; // Flips this switch so MP1 can pay you back later!
                        alert(`You LOST the case and owe $${fine}! \n\nMP1 sighs, adjusting his trench coat. "Don't worry. I'll use my job money to cover you... if you can serve my order perfectly when I visit." 💸🤝`);
                    } else if (hasMP2) {
                        alert(`You LOST the case and owe $${fine}! \n\nMP2's passionate defense went viral. The public finds his dramatic culinary rants highly "unserious", skyrocketing his fame to meme-status! You still pay the fine, but he's more famous than ever! 📱💸`);
                    } else {
                        alert(`You LOST the case! The judge fines you $${fine} for pyrotechnic negligence! Biggie's Burgers takes a massive financial hit! 📉👨‍⚖️`);
                    }
                }
            }
        }

        // Cleanup after rival encounter
        const scoreVal = document.getElementById('score-value');
        if (scoreVal) scoreVal.innerText = gameScore;
        
        activeOrder = null;
        if (typeof extinguishFire === "function") extinguishFire();
        if (typeof cleanPlate === "function") cleanPlate();
        
        // 🚨 RUN SHUTDOWN CHECKS SILENTLY
        if (typeof checkGeneralShutdown === "function") checkGeneralShutdown();
        if (typeof checkRivalShutdown === "function") checkRivalShutdown();
        
        setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        return; 
    }
    // 5. 🍔 NORMAL FIRE LOGIC (Regulars only)
    if (activeOrder) { 
        clearInterval(orderInterval); 
        const tkt = document.getElementById('order-ticket');
        if (tkt) tkt.classList.add('hidden'); 
        
        activeOrder = null; 
        alert("FIRE?! ARE YOU INSANE?! I'M CALLING THE FIRE DEPARTMENT! 🏃‍♂️💨🚒🚨"); 
    } else { 
        alert("You set the burger on fire! It's a culinary masterpiece! 🔥"); 
    }
};

window.spawnFloorFire = function() {
    // 1. NO BURGER VALIDATION! MP2 doesn't care if you're cooking!

    // 2. Create the Visuals on the FLOOR
    if (!isOnFire) {
        isOnFire = true; 
        const fireGeo = new THREE.BoxGeometry(0.6, 0.6, 0.6); // Slightly bigger flames!
        const fireMat = new THREE.MeshBasicMaterial({ color: 0xff4500, transparent: true, opacity: 0.8 });
        
        // Let's make 50 flames instead of 30, since it's a whole room burning
        for(let i=0; i<50; i++) { 
            const flame = new THREE.Mesh(fireGeo, fireMat); 
            
            // X and Z are multiplied by 15 to spread across the screen
            // Y is set to -1 (or slightly random) to stay near the floor level
            flame.position.set(
                (Math.random() - 0.5) * 15, 
                -1 + Math.random() * 2, 
                (Math.random() - 0.5) * 15
            ); 
            
            flame.userData = { speed: 0.05 + Math.random() * 0.08, wobble: Math.random() * Math.PI * 2 }; 
            scene.add(flame); 
            fireParticles.push(flame); // We push it to the SAME array so the fire extinguisher works!
        }
    }
};

// --- Standard Burger Logic & Shadow ---
let currentHeight = 0; let burgerGroup = new THREE.Group(); scene.add(burgerGroup);

const plateGeometry = new THREE.CylinderGeometry(4, 3, 0.2, 32); const plateMaterial = new THREE.MeshPhongMaterial({ color: 0xffffff }); const plate = new THREE.Mesh(plateGeometry, plateMaterial); plate.position.y = -0.1; scene.add(plate);
const shadowGeometry = new THREE.CircleGeometry(2.5, 32); const shadowMaterial = new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3 }); const dropShadow = new THREE.Mesh(shadowGeometry, shadowMaterial); dropShadow.rotation.x = -Math.PI / 2; dropShadow.position.y = 0.01; burgerGroup.add(dropShadow);

const steamParticles = []; const steamGeometry = new THREE.BoxGeometry(0.4, 0.4, 0.4); const steamMaterial = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 });
for(let i = 0; i < 12; i++) { const steam = new THREE.Mesh(steamGeometry, steamMaterial); steam.position.set((Math.random() - 0.5) * 3, Math.random() * 5, (Math.random() - 0.5) * 3); steam.userData = { speed: 0.02 + Math.random() * 0.03, wobbleSpeed: 0.002 + Math.random() * 0.003, wobbleOffset: Math.random() * Math.PI * 2 }; scene.add(steam); steamParticles.push(steam); }

window.addIngredient = function(type, hexColor) {
  let geometry, height; if (type === 'bun') hexColor = document.getElementById('bun-color').value; if (type === 'patty') hexColor = document.getElementById('patty-color').value;
  if (type === 'bun') { geometry = new THREE.CylinderGeometry(2, 2, 0.8, 32); height = 0.8; } else if (type === 'patty') { geometry = new THREE.CylinderGeometry(2.1, 2.1, 0.5, 32); height = 0.5; } else if (type === 'cheese') { geometry = new THREE.BoxGeometry(4.5, 0.1, 4.5); height = 0.1; } else if (type === 'tomato') { geometry = new THREE.CylinderGeometry(1.8, 1.8, 0.2, 32); height = 0.2; } else if (type === 'lettuce') { geometry = new 
THREE.CylinderGeometry(2.4, 2.4, 0.1, 12); height = 0.1; } else if (type === 'onion') { geometry = new THREE.TorusGeometry(1.2, 0.15, 8, 24); height = 0.3; } else if (type === 'pickle') { geometry = new THREE.CylinderGeometry(1.6, 1.6, 0.15, 32); height = 0.15; }
  const material = new THREE.MeshPhongMaterial({ color: hexColor }); const mesh = new THREE.Mesh(geometry, material); if (type === 'onion') mesh.rotation.x = Math.PI / 2;
  const targetY = currentHeight + (height / 2); mesh.position.y = targetY + 5; mesh.userData = { targetY: targetY, velocity: 0, isBouncing: true, heightAdded: height, isIngredient: true, type: type }; currentHeight += height; mesh.rotation.y = Math.random() * Math.PI; burgerGroup.add(mesh);
};

window.addSauce = function(type) {
  playSplat(); const color = type === 'ketchup' ? 0xc0392b : (type === 'mustard' ? 0xf1c40f : 0xfdf5e6); const numGlobs = 8 + Math.floor(Math.random() * 5); const sauceGroup = new THREE.Group(); sauceGroup.userData = { heightAdded: 0.15, isIngredient: true, type: type }; 
  for(let i=0; i<numGlobs; i++) { const size = 0.1 + Math.random() * 0.15; const geo = new THREE.SphereGeometry(size, 16, 16); const mat = new THREE.MeshPhongMaterial({ color: color, shininess: 100, specular: 0x555555 }); const mesh = new THREE.Mesh(geo, mat); const radius = 1.6; const angle = Math.random() * Math.PI * 2; const dist = Math.sqrt(Math.random()) * radius; mesh.position.x = Math.cos(angle) * dist; mesh.position.z = Math.sin(angle) * dist; const targetY = currentHeight + (size / 2); mesh.position.y = targetY + 3 + (Math.random() * 2); mesh.userData = { targetY: targetY, velocity: 0, isBouncing: true, isIngredient: true }; sauceGroup.add(mesh); }
  currentHeight += 0.15; burgerGroup.add(sauceGroup);
};

window.buyMysteryIngredient = function() {
  if (gameScore < 20) { alert("You need $20 to unlock a mystery ingredient! 🍔"); return; }
  gameScore -= 20; document.getElementById('score-value').innerText = gameScore; playMagic();
  const mysteryTypes = ['shape1', 'shape2', 'shape3', 'shape4']; const picked = mysteryTypes[Math.floor(Math.random() * mysteryTypes.length)]; let geometry, material, height;
  if (picked === 'shape1') { geometry = new THREE.BoxGeometry(3, 1.5, 2); material = new THREE.MeshLambertMaterial({ color: 0x8b0000 }); height = 1.5; } else if (picked === 'shape2') { geometry = new THREE.ConeGeometry(2.5, 1.5, 8); material = new THREE.MeshStandardMaterial({ color: 0x888888, metalness: 0.8, roughness: 0.2 }); height = 1.5; } else if (picked === 'shape3') { geometry = new THREE.OctahedronGeometry(1.5); material = new THREE.MeshPhongMaterial({ color: 0x00ffff, shininess: 100, transparent: true, opacity: 0.8 }); height = 2; } else if (picked === 'shape4') { geometry = new THREE.CylinderGeometry(2.2, 2.2, 0.6, 16); material = new THREE.MeshBasicMaterial({ color: 0x39ff14 }); height = 0.6; }
  const mesh = new THREE.Mesh(geometry, material); const targetY = currentHeight + (height / 2); mesh.position.y = targetY + 10; mesh.rotation.x = Math.random() * Math.PI; mesh.rotation.z = Math.random() * Math.PI; mesh.userData = { targetY: targetY, velocity: 0, isBouncing: true, heightAdded: height, isIngredient: true, type: 'mystery' }; currentHeight += height; burgerGroup.add(mesh);
};

// --- Custom Uploads & Sticker Logic ---
document.getElementById('image-upload').addEventListener('change', function(e) { const file = e.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = function(event) { new THREE.TextureLoader().load(event.target.result, function(texture) { const height = 3; const geometry = new THREE.BoxGeometry(3, height, 0.05); const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true }); const mesh = new THREE.Mesh(geometry, material); const targetY = currentHeight + (height / 2); mesh.position.y = targetY + 5; mesh.userData = { targetY: targetY, velocity: 0, isBouncing: true, heightAdded: height, isIngredient: true, type: 'image_upload' }; currentHeight += height; mesh.rotation.y = (Math.random() - 0.5) * 0.5; burgerGroup.add(mesh); }); }; reader.readAsDataURL(file); e.target.value = ''; });

let currentBgImage = null; let currentFloorImg = null;
function applyPixelation() {
  const scaleFactor = document.getElementById('bg-quality').value; const canvas = document.getElementById('bg-pixel-canvas'); const ctx = canvas.getContext('2d');
  if (currentBgImage) { canvas.width = currentBgImage.width / scaleFactor; canvas.height = currentBgImage.height / scaleFactor; ctx.drawImage(currentBgImage, 0, 0, canvas.width, canvas.height); document.body.style.backgroundImage = `url(${canvas.toDataURL()})`; }
  if (currentFloorImg) { canvas.width = currentFloorImg.width / scaleFactor; canvas.height = currentFloorImg.height / scaleFactor; ctx.drawImage(currentFloorImg, 0, 0, canvas.width, canvas.height); const texture = new THREE.CanvasTexture(canvas); texture.magFilter = THREE.NearestFilter; texture.wrapS = THREE.RepeatWrapping; texture.wrapT = THREE.RepeatWrapping; texture.repeat.set(5, 5); floorMesh.material.map = texture; floorMesh.material.needsUpdate = true; }
}
document.getElementById('bg-upload').addEventListener('change', function(e) { const file = e.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = function(event) { currentBgImage = new Image(); currentBgImage.onload = applyPixelation; currentBgImage.src = event.target.result; }; reader.readAsDataURL(file); e.target.value = ''; });
document.getElementById('floor-upload').addEventListener('change', function(e) { const file = e.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = function(event) { currentFloorImg = new Image(); currentFloorImg.onload = applyPixelation; currentFloorImg.src = event.target.result; }; reader.readAsDataURL(file); e.target.value = ''; });
document.getElementById('bg-quality').addEventListener('input', applyPixelation);

let activeStickerType = null; let activeStickerSrc = null;
function setStickerMode(type, src) { activeStickerType = type; activeStickerSrc = src; document.getElementById('sticker-status').style.display = 'block'; document.body.style.cursor = 'crosshair'; }
window.cancelSticker = function() { activeStickerType = null; activeStickerSrc = null; document.getElementById('sticker-status').style.display = 'none'; document.body.style.cursor = 'default'; };
document.getElementById('sticker-bg-upload').addEventListener('change', function(e) { const file = e.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = (event) => setStickerMode('bg', event.target.result); reader.readAsDataURL(file); e.target.value = ''; });
document.getElementById('sticker-burger-upload').addEventListener('change', function(e) { const file = e.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = (event) => setStickerMode('burger', event.target.result); reader.readAsDataURL(file); e.target.value = ''; });

const raycaster = new THREE.Raycaster(); const mouse = new THREE.Vector2(); const foodCrumbs = [];

window.addEventListener('pointerdown', (event) => {
  // 1. Prevent clicking through UI panels
  if (event.target.closest('#ui-container') || event.target.closest('#doodle-modal') || event.target.closest('#order-ticket')) return;
  
  // 2. Set up the laser pointer
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1; 
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1; 
  raycaster.setFromCamera(mouse, camera);

  // 🚨 ONLY DECLARE THIS ONCE HERE 🚨
  const intersects = raycaster.intersectObjects(burgerGroup.children, true);

  // --- 3. BACKGROUND STICKER LOGIC ---
  function clearBackgroundStickers() {
  // This looks for any image we gave that unique z-index and removes it
  const stickers = document.querySelectorAll('img[style*="z-index: 2147483647"]');
  stickers.forEach(s => s.remove());
}
  
  if (activeStickerType === 'bg') { 
    console.log("Placing sticker at:", event.clientX, event.clientY);
    
    const img = document.createElement('img'); 
    img.src = activeStickerSrc; 
    
    img.style.position = 'fixed'; 
    img.style.left = event.clientX + 'px'; 
    img.style.top = event.clientY + 'px'; 
    img.style.transform = 'translate(-50%, -50%)'; 
    img.style.width = '200px'; 
    img.style.zIndex = '2147483647'; 
    img.style.pointerEvents = 'none'; 
    img.style.border = "none"; 
    
    img.style.setProperty('opacity', '1', 'important');
    img.style.setProperty('transition', 'none', 'important');
    img.style.setProperty('animation', 'none', 'important');
    img.style.setProperty('display', 'block', 'important');

    // Attach to body to bypass any invisible containers
    document.body.appendChild(img); 
    
    // Keeping this commented out for testing
 cancelSticker();         
    
    return; 
  }
  
  // --- 4. BURGER STICKER LOGIC ---
  if (activeStickerType === 'burger') { 
    if (intersects.length > 0 && intersects[0].object !== dropShadow) { 
      new THREE.TextureLoader().load(activeStickerSrc, (texture) => { 
        const aspect = texture.image.width / texture.image.height; 
        const stickerMat = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }); 
        const stickerGeo = new THREE.PlaneGeometry(1.5 * aspect, 1.5); 
        const stickerMesh = new THREE.Mesh(stickerGeo, stickerMat); 
        stickerMesh.userData = { type: 'sticker', isIngredient: true }; 
        scene.add(stickerMesh); 
        
        stickerMesh.position.copy(intersects[0].point); 
        stickerMesh.position.add(intersects[0].face.normal.clone().multiplyScalar(0.05)); 
        stickerMesh.lookAt(stickerMesh.position.clone().add(intersects[0].face.normal)); 
        burgerGroup.attach(stickerMesh); 
      }); 
      cancelSticker(); 
    } 
    return; 
  }
  
  // --- 5. EATING / CRUMB LOGIC ---
  if (intersects.length > 0 && intersects[0].object !== dropShadow && !intersects[0].object.userData.type?.includes("sticker")) { 
    if (typeof playCrunch === "function") playCrunch(); 
    const food = intersects[0].object; 
    food.scale.x *= 0.75; 
    food.scale.z *= 0.75; 
    food.scale.y *= 0.9; 
    
    for(let i=0; i<6; i++) { 
      const crumbGeo = new THREE.BoxGeometry(0.2, 0.2, 0.2); 
      const crumbMat = food.material.clone(); 
      const crumb = new THREE.Mesh(crumbGeo, crumbMat); 
      crumb.position.copy(intersects[0].point); 
      crumb.userData = { 
        vx: (Math.random() - 0.5) * 0.3, 
        vy: Math.random() * 0.2 + 0.1, 
        vz: (Math.random() - 0.5) * 0.3, 
        rot: Math.random() * 0.2 
      }; 
      scene.add(crumb); 
      foodCrumbs.push(crumb); 
    } 
  }
});


// --- Unified Pointer Doodle Logic ---
const doodleModal = document.getElementById('doodle-modal'); const doodleCanvas = document.getElementById('doodle-canvas'); const ctxDoodle = doodleCanvas.getContext('2d'); let isDrawing = false;
function getCoords(e) { const rect = doodleCanvas.getBoundingClientRect(); return { x: e.clientX - rect.left, y: e.clientY - rect.top }; }
function startDrawing(e) { isDrawing = true; const pos = getCoords(e); ctxDoodle.beginPath(); ctxDoodle.moveTo(pos.x, pos.y); }
function draw(e) { if (!isDrawing) return; const pos = getCoords(e); const color = document.getElementById('brush-color').value; const type = document.getElementById('brush-type').value; if (type === 'solid') { ctxDoodle.lineWidth = 15; ctxDoodle.lineCap = 'round'; ctxDoodle.strokeStyle = color; ctxDoodle.lineTo(pos.x, pos.y); ctxDoodle.stroke(); } else if (type === 'airbrush') { for (let i = 0; i < 40; i++) { const offsetX = pos.x + (Math.random() * 30 - 15); const offsetY = pos.y + (Math.random() * 30 - 15); if (Math.pow(offsetX - pos.x, 2) + Math.pow(offsetY - pos.y, 2) <= 225) { ctxDoodle.fillStyle = color; ctxDoodle.fillRect(offsetX, offsetY, 1, 1); } } ctxDoodle.beginPath(); ctxDoodle.moveTo(pos.x, pos.y); } }
function stopDrawing() { isDrawing = false; }
doodleCanvas.addEventListener('pointerdown', startDrawing); doodleCanvas.addEventListener('pointermove', draw); doodleCanvas.addEventListener('pointerup', stopDrawing); doodleCanvas.addEventListener('pointerout', stopDrawing);
document.getElementById('open-doodle').onclick = () => { doodleModal.classList.remove('hidden'); ctxDoodle.clearRect(0, 0, doodleCanvas.width, doodleCanvas.height); }; document.getElementById('close-doodle').onclick = () => { doodleModal.classList.add('hidden'); }; document.getElementById('confirm-doodle').onclick = () => { const texture = new THREE.CanvasTexture(doodleCanvas); const height = 0.2; const geometry = new THREE.CylinderGeometry(2.2, 2.2, height, 32); const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true }); const mesh = new THREE.Mesh(geometry, material); const targetY = currentHeight + (height / 2); mesh.position.y = targetY + 5; mesh.userData = { targetY: targetY, velocity: 0, isBouncing: true, heightAdded: height, isIngredient: true, type: 'doodle' }; currentHeight += height; burgerGroup.add(mesh); doodleModal.classList.add('hidden'); };

window.applyEarthquakePenalty = function(duration = 5000) {
    const gameWorld = document.getElementById('game-world-container') 
                   || document.getElementById('game-container')
                   || document.querySelector('.game-canvas')
                   || document.getElementById('viewport')
                   || document.body;
    
    if (gameWorld) {
        // Inject the stomping animation class
        gameWorld.classList.add('earthquake-world-only');
        
        // Stabilize the kitchen infrastructure after 5 seconds
        setTimeout(() => {
            gameWorld.classList.remove('earthquake-world-only');
        }, duration);
    } else {
        console.error("Earthquake Error: Could not find any valid game elements to shake!");
    }
};

// --- MINI GAME LOGIC WITH TIMER, SCORE & NEW CUSTOMERS ---
let activeOrder = null; let orderInterval = null; let totalTime = 0; let currentTime = 0; let gameScore = 0; 
const possibleNames = ["Amara", "Bongo", "Crispy", "Nova", "Zephyr", "Glitch", "Pixel", "Cosmo", "Luna", "Turbo"];
const ingredientDictionary = { 'bun': 'Bun', 'patty': 'Patty', 'cheese': 'Cheese', 'tomato': 'Tomato', 'lettuce': 'Lettuce', 'onion': 'Onion Ring', 'pickle': 'Pickle', 'ketchup': 'Ketchup', 'mustard': 'Mustard', 'mayo': 'Mayo', 'doodle': '🎨 A Custom Doodle', 'image_upload': '🖼️ An Uploaded Image', 'sticker': '⭐ A Burger Sticker', 'mystery': '❓ Mystery Item' };

// --- Adding Sides & Drinks to Dictionary ---
Object.assign(ingredientDictionary, {
  'fries_small': '🍟 Small Fries', 'fries_medium': '🍟 Medium Fries', 'fries_large': '🍟 Large Fries',
  'izze_orange': '🧡🥤 Orange Izze', 'izze_strawberry': '❤️🥤 Strawberry Izze',
  'izze_lime_shake': '💚🍒🍦 Lime Izze Shake', 'izze_mango_float': '💛🍺🍦 Mango Izze Float',
  'izze_pineapple': '💛🥤 Pineapple Izze', 'izze_apple': '💚🥤 Green Apple Izze',
  'izze_raspberry': '💙🥤 Blue Raspberry Izze', 'izze_blackberry': '💜🥤 Blackberry Izze',
  'izze_grapefruit': '🩷🥤 Grapefruit Izze', 'izze_black_cherry': '🖤🥤 Black Cherry Izze',
  'izze_lychee': '🤍🥤 Lychee Izze', 'izze_grape_float': '💜🍇🍦 Grape Izze Float',
  'izze_peach_shake': '🩷🍑🍦 Peach Izze Shake', 'soda_coke': '🟤🥤 Classic Coke',
  'soda_sprite': '🟢🥤 Lemon-Lime Sprite', 'soda_drp_shake': '🔴🍒🍦 Dr. P Shake'
});

// --- TIMER HELPER FUNCTIONS ---

function updateTimerUI() { 
  document.getElementById('time-left').innerText = currentTime; 
  
  const percentage = (currentTime / totalTime) * 100; 
  const bar = document.getElementById('timer-bar'); 
  
  if (bar) bar.style.width = percentage + '%'; 
  
  if (percentage > 50) {
    if (bar) bar.style.background = '#2ecc71'; // Green
  } else if (percentage > 25) {
    if (bar) bar.style.background = '#f1c40f'; // Yellow
  } else {
    if (bar) bar.style.background = '#e74c3c'; // Red
  }
}

window.failOrderTimeout = function() { 
  if (!activeOrder) return;
  
  // 1. STOP THE CLOCK & HIDE TICKET
  clearInterval(orderInterval); 
  const tkt = document.getElementById('order-ticket');
  if (tkt) tkt.classList.add('hidden'); 
  
  // Save a reference to the order, then clear it so the game state is clean
  const currentOrder = activeOrder;
  activeOrder = null; 
  
  // 2. ⭐ VIP TIMEOUTS
  // 🛠️ ID FIX: Catching both 'feliz' and 'big_feliz' so she never skips to a regular customer outcome!
  if (currentOrder.vipId === 'feliz' || currentOrder.vipId === 'big_feliz') {
      alert("🚨 TIMER EXPIRED! Big Feliz slams both fists onto the counter, causing a mini-earthquake that sloshes pickle juice everywhere.");
      alert("BIG FELIZ: 'TIME! IS! UP! This is an absolute administrative failure! A zero percent! A total F-minus!'");
      alert("BIG FELIZ: 'I have spent forty years teaching the humanities, and I have NEVER seen such a lack of basic human empathy! I am an educator, a streamer, a pioneer of the mukbang genre, and you leave me sitting here starving?!'");
      alert("BIG FELIZ: 'Back during my tenure at St. Brigid, a student would be eaten on the spot for showing me this level of chronological laziness! You didn't sign up here by free will, and you certainly aren't leaving early!'");
      alert("BIG FELIZ: 'Look at the traffic backing up outside because of your incompetence! Fortunata is down by the bus stop right now, rambling in Spanish because she's so utterly shocked by your lack of culinary literacy!'");
      alert("BIG FELIZ: 'Even Señor Poncela is crossing himself out of sheer disappointment from across the street! He's muttering about how your structural execution lacks basic syntactic structure!'");
      alert("BIG FELIZ: 'You think you can just run away like the old slaves did? Think we're too fat to give chase and need an Izze break?! Think again! You will stand behind that counter and listen to my critique for the entire period!'");
      alert("BIG FELIZ: 'Chat, clip this! Clip this absolute administrative failure! Zero credits!' \n\n(-$400 Tardy Fine & Out of Compliance Penalty!)");

      // 🛠️ DEBT FIX: Removed Math.max floor
      gameScore = gameScore - 400;
      if (typeof badReputation !== 'undefined') badReputation += 3;
      if (typeof applyEarthquakePenalty === "function") applyEarthquakePenalty();
  }
  else if (currentOrder.vipId === 'simone') {
      alert(`SIMONE: "My optimal digestive window has officially closed. The fact that you expect me to stand around waiting in this grease trap is... Unacceptable." ⏰🥗`);
      
      if (typeof triggerSimoneFailure === "function") {
          triggerSimoneFailure(false);
      }
      return; 
  }
  else if (currentOrder.vipId === 'brooklyn') {
      gameScore -= 50;
      if (typeof badReputation !== 'undefined') badReputation++;
      
      // Check if the player has unlocked her name yet
      let knowsBrooklyn = (typeof knownVIPs !== 'undefined' && knownVIPs.brooklyn);
      let speakerName = knowsBrooklyn ? "BROOKLYN" : "MP3";
      
      // Brooklyn's Nervous Randomizer using the dynamic speaker tag
      const brooklynTimeouts = [
          `${speakerName}: "Um, I-I really have to go! My social battery is like, totally draining right now and I've been standing here forever. S-sorry!" 💦📱`,
          `${speakerName}: "Oh no... I've been waiting too long! What if MP1 finds out I'm here instead of working? He's going to be so mad! I-I'm leaving, bye!" 😰🏃‍♀️`
      ];
      
      let randomBrooklyn = brooklynTimeouts[Math.floor(Math.random() * brooklynTimeouts.length)];
      alert(randomBrooklyn);
  }
  else if (currentOrder.vipId === 'mp2') {
      gameScore -= 50;
      alert(`MP2: *[He stares at his watch. The second hand ticks. He slowly shakes his head and walks out in total silence.]* ⌚💨`);
  }
  
  // 3. 🍔 NORMAL CUSTOMER TIMEOUTS
  else if (currentOrder.type === 'inspector') {
      let randomFine = Math.floor(Math.random() * 300) + 100; // Fined for being slow!
      gameScore -= randomFine;
      if (typeof badReputation !== 'undefined') badReputation++;
      alert(`INSPECTOR: "Unacceptable wait times! I am citing you for fast-food negligence!" You are fined $${randomFine}! ⏱️💸`);
  }
  else if (currentOrder.type === 'rival') {
      let penalty = 10;
      gameScore -= penalty;
      if (typeof rivalStrikes !== 'undefined') rivalStrikes++;
      alert(`RIVAL: "Ha! Skinny Salads serves a kale wrap in 12 seconds flat! Your service is a joke!" -$${penalty}! 📉🏃‍♂️`);
  }
  else {
      // The Classic Regular Customer (With Deep Lore & Sneaky Strike Mechanics!)
      if (typeof badReputation !== 'undefined') badReputation++;
      
      const regularTimeouts = [
          // Outcome A: The Classic
          `CUSTOMER: "I could have grown the wheat myself by now! I'm out!" 😡⏱️`,
          
          // Outcome B: The Snarky Rival Walkout (Triggers a Silent Strike!)
          `CUSTOMER: "Forget this. I'm going over to Skinny Salads. At least their lettuce doesn't take an eternity!" 🥬🚶‍♂️ `,
          
          // Outcome C: The Hyper-Local Zebra Café Run (Directly next door!)
          `CUSTOMER: "That's it, I'm walking 290 feet south and getting a coffee at the Zebra Café instead. It's literally two doors down and I'll still get served faster!" 🦓☕`,
          
          // Outcome D: The General Frustration
          `CUSTOMER: "My lunch break ended ten minutes ago. Thanks for nothing, asset!" 🚙💨`
      ];
      
      // Pick one of the four outcomes at random
      let randomIndex = Math.floor(Math.random() * regularTimeouts.length);
      let randomRegular = regularTimeouts[randomIndex];
      
      // 🕵️‍♂️ SILENT STRIKE LOGIC: If Outcome B (Index 1) is chosen, trigger the rival strike!
      if (randomIndex === 1) {
          if (typeof rivalStrikes !== 'undefined') rivalStrikes++;
      }
      
      alert(randomRegular);
  }

  // 4. CLEANUP & SHUTDOWN CHECKS
  const scoreVal = document.getElementById('score-value');
  if (scoreVal) scoreVal.innerText = gameScore;
  
  if (typeof cleanPlate === "function") cleanPlate(); 
  
  // Check if this timeout pushed the player over the edge for a normal Game Over
  if (currentOrder.type === 'rival' && typeof checkRivalShutdown === "function") {
      checkRivalShutdown();
  } else if (typeof checkGeneralShutdown === "function") {
      checkGeneralShutdown();
  }
  
  // Bring in the next customer!
  if (typeof startOrderGame === "function") startOrderGame();
};

// Global cleanplate function
function cleanPlate() {
  const itemsToRemove = []; 
  
  if (typeof burgerGroup !== 'undefined') {
      burgerGroup.children.forEach(child => { 
          if (typeof dropShadow !== 'undefined') {
              if (child !== dropShadow) itemsToRemove.push(child); 
          } else {
              itemsToRemove.push(child);
          }
      }); 
      itemsToRemove.forEach(child => burgerGroup.remove(child)); 
  }
  
  if (typeof currentHeight !== 'undefined') {
      currentHeight = 0; 
  }
  
  // 🐛 THE FIX: This is the line that got merged and broken!
  const nameInput = document.getElementById('burger-name');
  if (nameInput) {
      nameInput.value = ''; 
  }
}

// --- YOUR SERVE FUNCTION STARTS SAFELY HERE ---

window.serveOrder = function() {
  if (!activeOrder) { alert("There's no active order!"); return; }

  // 🚨 CLEANUP BLOCK
  // Ensures the button vanishes the exact second you try to serve a burger!
  const insultBtn = document.getElementById('insult-mp2-btn');
  if (insultBtn) {
      insultBtn.classList.add('hidden');
      insultBtn.style.display = 'none';
  }
  
  // 1. THE GAME CHECKS THE PLATE
  const currentName = document.getElementById('burger-name').value;
  const sanitize = (str) => str.toLowerCase().replace(/'s/g, '').replace(/[^a-z0-9]/g, '').trim();
  
  // 🎟️ THE VIP PASS: Automatically passes the name check for ALL VIPs!
  const isVIP = (activeOrder.vipId !== undefined && activeOrder.vipId !== null);
  const nameMatch = isVIP ? true : (sanitize(currentName) === sanitize(activeOrder.name));
  
  const isSimone = (activeOrder.vipId === 'simone');
  
  const currentIngredients = []; 
  
  if (typeof burgerGroup !== 'undefined') {
      burgerGroup.children.forEach(child => { 
        if (child.userData && (child.userData.type || child.userData.name)) { 
            let ingType = child.userData.type || child.userData.name;
            // 🛠️ THE GLOBAL BUN FIX
            if (ingType === 'bottom_bun' || ingType === 'top_bun') {
                ingType = 'bun';
            }
            currentIngredients.push(ingType); 
        } 
      });
  }
  
  // 🧠 STRICT PERFECTION TALLY (Prevents cheating with extra ingredients)
  let ingredientsMatch = true;
  if (currentIngredients.length !== activeOrder.items.length) {
      // If the total number of items on the plate doesn't match the ticket, it's instantly wrong
      ingredientsMatch = false;
  } else {
      const userTally = {}; 
      currentIngredients.forEach(item => { userTally[item] = (userTally[item] || 0) + 1; }); 
      
      const orderTally = {}; 
      activeOrder.items.forEach(item => { 
          // 🛠️ THE FIX: Normalize the ORDER TICKET's buns too!
          let expectedItem = item;
          if (expectedItem === 'bottom_bun' || expectedItem === 'top_bun') {
              expectedItem = 'bun';
          }
          orderTally[expectedItem] = (orderTally[expectedItem] || 0) + 1; 
      });
      
      for (const [key, requiredCount] of Object.entries(orderTally)) { 
        if (userTally[key] !== requiredCount) { 
            ingredientsMatch = false; 
            break; 
        } 
      }
  }

  let isCorrect = (nameMatch && ingredientsMatch);
  
  // 🕵️‍♂️ DEBUGGER: Prints to F12 Console
  console.log("🍔 Order Expected (Raw):", activeOrder.items);
  console.log("🍔 Player Built (Normalized):", currentIngredients);
  console.log("🧩 Ingredients Match?", ingredientsMatch);
  
  if (isSimone) {
      console.log("📝 Name Match? true (Simone Override)");
  } else {
      console.log("📝 Name Match?", nameMatch, `(Expected: "${sanitize(activeOrder.name)}" | Player Typed: "${sanitize(currentName)}")`);
  }
  
  console.log("✅ Graded as Correct:", isCorrect);

 // ==========================================
// 🚨 OFFICER MERCED EVALUATION (MP1'S RIVAL)
// ==========================================
if (activeOrder && activeOrder.vipId === 'merced') {
    if (isCorrect) {
        gameScore += 100;
        
        const scoreVal = document.getElementById('score-value');
        if (scoreVal) scoreVal.innerText = gameScore;

        alert(`MERCED: *He gives a crisp nod, checking your counter space.* "Clean ticket, no contraband ingredients found. You're free to operate... for now. Keep an eye out for any suspicious guys wearing tailored black trench coats." \n\n(+ $100 Order Payout!)`);
        
        window.employeeHelpUsed = false;
        if (typeof cleanPlate === "function") cleanPlate();
        activeOrder = null;
        setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        return;
    } else {
        // 🛠️ DEBT FIX: Removed Math.max(0, ...) floor
        gameScore = gameScore - 200; 
        
        const scoreVal = document.getElementById('score-value');
        if (scoreVal) scoreVal.innerText = gameScore;

        alert(`MERCED: *His eyes narrow as he flips open his ticket ledger.* "This composition is entirely out of compliance. You're actively disturbing the peace with this presentation. I'm logging an structural infraction!" \n\n(-$200 Citation Fine!)`);
        
        window.employeeHelpUsed = false;
        if (typeof cleanPlate === "function") cleanPlate();
        activeOrder = null;
        setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        return;
    }
}

// ==========================================
// 👑 PRINCE VIR EVALUATION (HEAVENLY RIVAL)
// ==========================================
if (activeOrder && activeOrder.vipId === 'vir') {
    if (isCorrect) {
        gameScore += 250;
        
        const scoreVal = document.getElementById('score-value');
        if (scoreVal) scoreVal.innerText = gameScore;

        alert(`VIR: *He lifts the asset with two glowing fingers, inspecting it delicately.* \n\n"Hmph. Acceptable alignment. It lacks the celestial fiber of a Skinny Salad, but it will suffice to sustain my temporal form. Take this terrestrial payment." \n\n(+ $250 Divine Tribute!)`);
        
        window.employeeHelpUsed = false;
        if (typeof cleanPlate === "function") cleanPlate();
        activeOrder = null;
        setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        return;
    } else {
        // Apply base failure deduction
        gameScore = gameScore - 150; 
        const scoreVal = document.getElementById('score-value');
        if (scoreVal) scoreVal.innerText = gameScore;

        // Base narrative handoff
        alert(`VIR: "Repulsive. This structure is a visual abomination. You local merchants possess zero spatial refinement. I am reporting this kitchen directly to the Holy Judge." \n\n(-$150 Heavenly Sanction!)`);
        
        // ⚖️ THE HOLY JUDGE INTERVENTION ARRIVES
        let judgeRoll = Math.random();

        if (judgeRoll < 0.04) {
            // 🚨 4% CHANCE: CRITICAL BAD ENDING SHUTDOWN
            alert(`⚡ [A blinding, pure white light slices through the ceiling grids, smelling intensely of ozone and cosmic judgment...]`);
            alert(`HOLY JUDGE: "I sentence you to absolute commercial evaporation! A business that cannot calculate spatial symmetry has no right to occupy local spacetime!"`);
            alert(`HOLY JUDGE: "Your ledger is cleansed. Your memories are vaporized. This greasy enterprise is officially CONDEMNED!"`);
            
            // Execute your complete memory/state erasure algorithm seamlessly
            if (typeof executeShutdown === "function") {
                executeShutdown();
            } else {
                // Inline safety execution in case function is locked in another script block
                gameScore = 0;
                if (typeof badReputation !== 'undefined') badReputation = 0;
                if (typeof window.wipeVIPMemory === "function") window.wipeVIPMemory();
                if (typeof cleanPlate === "function") cleanPlate();
                if (document.getElementById('score-value')) document.getElementById('score-value').innerText = 0;
            }
            
            alert(`💀 GAME OVER: The Holy Judge completely erased your establishment's presence. (Press OK to try again from scratch.)`);
            
            // Reset state and spin the wheel back up safely
            window.employeeHelpUsed = false;
            activeOrder = null;
            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
            return;

        } else {
            // 🔮 96% CHANCE: STANDARD BRUTAL GAMEPLAY CURSES
            let curseType = Math.floor(Math.random() * 3);

            if (curseType === 0) {
                // Curse of Financial Depravity
                gameScore = gameScore - 500;
                if (document.getElementById('score-value')) document.getElementById('score-value').innerText = gameScore;
                
                alert(`HOLY JUDGE: "I sentence you to the Pit of Negative Returns! May your register bleed resources for your culinary insolence!"`);
                alert(`🔮 CURSE EFFECT: Your account balance was instantly drained by an additional -$500!`);
            } 
            else if (curseType === 1) {
                // Curse of Eternal Combustion
                alert(`HOLY JUDGE: "I sentence you to the Smoldering Grate! Let the kitchen reflect the chaotic nightmare of your structural failures!"`);
                
                // Fire trigger loop
                if (typeof igniteKitchen === "function") {
                    igniteKitchen();
                } else if (typeof window.extinguishFire === "undefined") {
                    // Script-based fallback text flag if custom scene elements aren't loaded
                    console.log("Kitchen caught fire via script injection.");
                }
                alert(`🔮 CURSE EFFECT: The kitchen has been cursed into an active grease fire! Extinguish it immediately!`);
            } 
            else if (curseType === 2) {
                // Curse of Social Ostracization
                if (typeof badReputation !== 'undefined') {
                    badReputation += 5;
                }
                alert(`HOLY JUDGE: "I sentence you to total commercial banishment! Word of your incompetence shall spread across every divine channel!"`);
                alert(`🔮 CURSE EFFECT: You have gained massive Bad Reputation (+5)! The district turns its back on your kitchen.`);
            }
        }
        
        // Clean counter layout and progress normal flow loop for surviving states
        window.employeeHelpUsed = false;
        if (typeof cleanPlate === "function") cleanPlate();
        activeOrder = null;
        setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        return;
    }
}

// --- 📦 VESPER VIP TICKET EVALUATION ---
if (activeOrder && activeOrder.vipId === 'vesper') {
    
    const hasBlueRaspberry = currentIngredients.includes('izze_raspberry');
    let orderMatches = true;
    
    activeOrder.items.forEach(item => {
        const targetCount = activeOrder.items.filter(i => i === item).length;
        const currentCount = currentIngredients.filter(i => i === item).length;
        if (currentCount !== targetCount) {
            orderMatches = false;
        }
    });

    currentIngredients.forEach(item => {
        if (!activeOrder.items.includes(item)) {
            orderMatches = false;
        }
    });

    if (isCorrect && orderMatches && hasBlueRaspberry) {
        const ticketElement = document.getElementById('order-ticket');
        if (ticketElement) {
            ticketElement.style.background = ""; 
            ticketElement.style.color = "";
            ticketElement.style.border = "";
            ticketElement.style.boxShadow = "";
        }

        window.employeeHelpUsed = false;
        const helpBtn = document.getElementById('employee-help-btn');
        if (helpBtn) helpBtn.classList.remove('hidden');

        if (typeof triggerVesperReaction === "function") {
            triggerVesperReaction('serve');
        }
        return;
    } else {
        const hasAnyIzze = currentIngredients.some(ing => ing.includes('izze'));

        if (hasAnyIzze) {
            alert(`VESPER: "The mix is completely wrong! (╯°□°）╯ I can't run on this! Remake the fuel setup before the flashing lights get here!"`);
            if (typeof cleanPlate === "function") cleanPlate();
            return; 
        } else {
            // 🛠️ DEBT FIX: Removed Math.max(0, ...) floor so she can take you below zero
            if (typeof gameScore !== 'undefined') {
                gameScore = gameScore - 300; 
            }
            
            const scoreVal = document.getElementById('score-value');
            if (scoreVal) scoreVal.innerText = gameScore;

            alert(`VESPER: "You're dragging your feet! You're trying to clock me out! (◣_◢) I'm ditching this drop point entirely!" \n\n(-$300 Walkout Penalty!)`);

            const ticketElement = document.getElementById('order-ticket');
            if (ticketElement) {
                ticketElement.style.background = "";
                ticketElement.style.color = "";
                ticketElement.style.border = "";
                ticketElement.style.boxShadow = "";
                ticketElement.classList.add('hidden');
            }

            window.employeeHelpUsed = false;
            const helpBtn = document.getElementById('employee-help-btn');
            if (helpBtn) helpBtn.classList.remove('hidden');

            if (typeof cleanPlate === "function") cleanPlate();
            if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
            activeOrder = null;
            
            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
            return;
        }
    }
}
 
// --- 👁️ MP1 VIP CHECK (THE CHARMING LEADER) ---
if (activeOrder && activeOrder.vipId === 'mp1') {
    if (!window.mp1State) window.mp1State = "skinny";

    const pickleCount = currentIngredients.filter(ing => ing === 'pickle').length;
    const requestedPickles = activeOrder.items.filter(ing => ing === 'pickle').length || 1;
    const hasFries = currentIngredients.some(ing => ing.startsWith('fries_'));
    const hasIzze = currentIngredients.some(ing => ing.startsWith('izze_'));
    const hasCamouflage = (hasFries || hasIzze);

    let pickleBonus = 0;
    if (pickleCount > requestedPickles) {
        pickleBonus = (pickleCount - requestedPickles) * 150; 
    }

    if (isCorrect) {
        if (window.mp1State === "skinny") {
            let buyoutRoll = Math.random();
            if (buyoutRoll < 0.10) {
                window.mp1State = "fat_owner";
                if (typeof gameScore !== 'undefined' && gameScore < 0) gameScore = 0; 
                gameScore += 5000; 
                
                const scoreVal = document.getElementById('score-value');
                if (scoreVal) scoreVal.innerText = gameScore;

                alert(`MP1: *He looks at you with a calm, charming smile, elegantly adjusting his collar.* \n\n"Exquisite execution. I am utterly fascinated by the flavor profile of this burger. In fact, I find it so exceptional that I have just purchased this entire establishment. Your outstanding corporate debts have been completely cleared, and I've wired a $5,000 dividend to your system. I believe I shall stay right here in the back booth... and eat." 💳👁️\n\n(MP1 bought the business and cleared your debt! +$5,000!)`);
                alert(`SYSTEM RECAP: MP1 has completely stepped away from his usual evening operations and spent the rest of his days **fat**. MP2 and MP3 look completely disgusted by him whenever they drop off the cash cleanup bags.`);
            } else {
                let baseTip = Math.floor(Math.random() * 401) + 100; 
                let totalPayout = baseTip + pickleBonus;
                gameScore += totalPayout;
                
                const scoreVal = document.getElementById('score-value');
                if (scoreVal) scoreVal.innerText = gameScore;
                
                let pickleReaction = pickleBonus > 0 
                    ? ` Those extra pickles were an excellent touch. You possess quite the eye for detail.` 
                    : ` A perfectly adequate preparation.`;
                    
                alert(`MP1: "A remarkably well-made burger.${pickleReaction} Here is a token of my appreciation for your hard work." 💵✨\n\n(Served Correctly! +$${baseTip} Tip ${pickleBonus > 0 ? `+ $${pickleBonus} Pickle Bonus!` : ''})`);
            }
        } else if (window.mp1State === "fat_owner") {
            let totalTip = 500 + pickleBonus;
            gameScore += totalTip;
            
            const scoreVal = document.getElementById('score-value');
            if (scoreVal) scoreVal.innerText = gameScore;
            
            let pickleReaction = pickleBonus > 0 
                ? `\n\n"These extra ${pickleCount - requestedPickles} pickles are a magnificent tribute. You understand how to treat your primary investor."` 
                : `\n\n"Consistency is key when you own the venue. Well done."`;
                
            alert(`MP1: *He breathes heavily, his tailored black trench coat strained to its limits by his new size.* \n\n"Keep those grills hot, my friend. I plan on ordering another round shortly."${pickleReaction} 🐋🍔\n\n(+ $${totalTip} Owner Dividend!)`);
        }

        window.employeeHelpUsed = false;
        const helpBtn = document.getElementById('employee-help-btn');
        if (helpBtn) helpBtn.classList.remove('hidden');

        if (typeof cleanPlate === "function") cleanPlate();
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
        activeOrder = null;
        const tkt = document.getElementById('order-ticket');
        if (tkt) tkt.classList.add('hidden');
        setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        return;

    } else {
        // ==========================================
        // ❌ FAILURE STATES (Order is wrong)
        // ==========================================
        
        if (hasCamouflage) {
            // 🛡️ SHIELD TRIGGERED: He assumes you are completely oblivious to his dark identity
            let camouflageItem = hasIzze ? "an Izze beverage" : "extra side items";
            alert(`MP1: *His dark eye narrows slightly as he catches a mistake on the burger, but pauses as he spots the side dish.* \n\n"This composition is a structural disaster... but you included ${camouflageItem} on the house. You truly are entirely oblivious to who I am, aren't you? You think I'm just an average pedestrian. Your complete innocence has bought you a reprieve today. Fix the order." 🥤🤫\n\n(Civilian Camouflage Shield Activated! No penalty, order retained.)`);
            
            if (typeof cleanPlate === "function") cleanPlate();
            return; // Retains customer at the counter so the player can try again
            
        } else {
            // 💀 WRATH STATE: No shield to save you
            if (window.mp1State === "fat_owner") {
                
                // 🌋 WRATH STOMP: He shakes the entire restaurant as he storms out!
                if (typeof window.applyEarthquakePenalty === "function") {
                    window.applyEarthquakePenalty(5000);
                }

                // If he owned the joint, he liquidates assets and turns skinny again
                window.mp1State = "skinny";
                gameScore = Math.max(0, gameScore - 1000);
                
                alert(`MP1: *He turns on his heel, his heavy footsteps rattling the grease traps and splitting the tile work beneath his boots!* \n\n"You dare disregard my artistic direction? I am liquidating this establishment's assets immediately. Consider our partnership entirely terminated. I shall return to my standard routine." 📉🕶️\n\n(MP1 stomped away in a rage, resigned from ownership, and caused a seismic disturbance! You lost $1,000!)`);
            } else {
                // Standard penalty if he is skinny (No earthquake)
                gameScore = Math.max(0, gameScore - 500);
                alert(`MP1: *He slowly adjusts his cuffs, his silver eye catching the light with a quiet, dangerous intensity.* \n\n"People disappear from city grids entirely for committing far lesser offenses than this. If it weren't for Brooklyn finding your little collection of stickers amusing, this conversation would be happening outdoors. I'm extracting $500 from your register for my wasted time." 🚗⬛\n\n(-$500 Account Hack Penalty!)`);
            }

            // Flush him out of the store angry
            if (typeof cleanPlate === "function") cleanPlate();
            if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
            
            // NOTE: activeOrder must remain set until startOrderGame captures its ID 
            // for the look-back engine to fire dialogue alerts for the NEXT customer!
            const tkt = document.getElementById('order-ticket');
            if (tkt) tkt.classList.add('hidden');
            
            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
            return;
        }
    }
}
  //=====================================================================
// 🐋 BIG FELIZ EVALUATION (THE MUKBANGER / HUMANITIES TYRANT)
// =====================================================================
if (activeOrder && (activeOrder.vipId === 'big_feliz' || activeOrder.vipId === 'feliz')) {
    if (isCorrect) {
        // --- 🎉 SUCCESS STATE: THE SUCCESSFUL CULINARY MATRICULATION ---
        alert("*CRUNCH SLOP SLURP* Big Feliz takes an incredibly wet, sloppy bite directly in front of her streaming tripod, getting condiments all over her phone camera lens.");
        alert("BIG FELIZ: 'Oh chat, this is an absolute F! And by F, I mean FAT! Let's add an A-plus to that because you completed the assignment perfectly! F plus A-plus spells FAT, and we are proud to be FAT here!'");
        alert("*She tosses a crumpled 25-dollar bill at your face, paying you the bare minimum to keep you in economic captivity.*");
        
        // Award modest passing grade funds
        gameScore += 25; 
        if (typeof playerMoney !== 'undefined') playerMoney += 25; 
        
        // Sync the scoreboard UI element
        const scoreVal = document.getElementById('score-value');
        if (scoreVal) scoreVal.innerText = gameScore;

        // Cleanup kitchen environment
        window.employeeHelpUsed = false;
        if (typeof cleanPlate === "function") cleanPlate();
        activeOrder = null;

        // 👻 25% Chance to summon Ms. Biggie's Ghost
        if (Math.random() < 0.25) {
            setTimeout(() => { if (typeof triggerMsBiggieGhostEasterEgg === "function") triggerMsBiggieGhostEasterEgg(); }, 1000);
        } else {
            alert("BIG FELIZ: 'Class dismissed! Don't look out the window, I have a public condiment-showering session in the middle of the road in ten minutes!'");
            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        }
        return;

    } else {
        // --- FAILURE STATE: THE CRINGE HUMANITIES LECTURE (VISUAL NOVEL STYLE) ---

// 1. Narration/Action Line: No speaker prefix, pure cinematic description
alert("*She stares down at the tray, her jaw dropping in absolute, trembling academic horror.*"); 

// 2. Spoken Dialogue Line: Clear speaker prefix, safely wrapped in double-quotes
alert("BIG FELIZ: 'WHAT IS THIS?! This isn't what I assigned! This isn't even in the syllabus! This is flagrant, unmitigated culinary plagiarism!'");

// 3. Environmental/Screen Direction Line: Back to pure action
alert("*Big Feliz begins jumping up and down in a furious, rhythmic tantrum. The entire 3D window violently rocks like an amusement park ride as a localized earthquake buckles the floor grids!*");
        
        // Trigger your localized 3D/CSS canvas shaking system instantly
        if (typeof applyEarthquakePenalty === "function") applyEarthquakePenalty(6000); // 6 seconds of shaking!

        // Fresh, non-timeout specific humanities rants focusing entirely on the WRONG burger construction
        alert("BIG FELIZ: 'I have spent forty years grading the humanities, and this assembly lacks basic semantic coherence! You substituted the core thesis of my burger with complete structural garbage! Look at this layout—it looks like a freshman trying to analyze Dante's Inferno without opening the book!'");
        alert("BIG FELIZ: 'Back during my glory days at St. Brigid, a student would be stripped of their academic funding on the spot for showing me a portfolio this sloppy! You've completely defiled my streaming platform and bankrupted my gastric dignity!'");
        alert("BIG FELIZ: 'Vesper and Officer Merced are standing out by the crosswalk right now, physically shaking because they can feel my systemic blood pressure rising through the asphalt grid! You think your little station is immune to standard administrative audits?!'");
        alert("BIG FELIZ: 'Chat, clip this! Clip this absolute catastrophic malpractice! I am extracting a five-hundred dollar fine directly from your registry to pay for my emotional damages and remedial coaching sessions!'");

        // Apply severe financial liquidation and reputation damage
        gameScore -= 500; 
        if (typeof playerMoney !== 'undefined') playerMoney -= 500;
        if (typeof badReputation !== 'undefined') badReputation += 3;
        
        // Force immediate UI layout score updates
        const scoreVal = document.getElementById('score-value');
        if (scoreVal) scoreVal.innerText = gameScore;

        // Cleanup and recycle the cooking board
        window.employeeHelpUsed = false;
        if (typeof cleanPlate === "function") cleanPlate();
        activeOrder = null;
        
        // Hide order ticket display element safely
        const tkt = document.getElementById('order-ticket');
        if (tkt) tkt.classList.add('hidden');
        
        alert(`❌ TRANSACTION TERMINATED! \n\n(-$500 Academic Malpractice Penalty! +3 Bad Reputation!)`);
        
        setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        return;
    }
}
  
  // 2. ⭐ SIMONE VIP CHECK ⭐
  let isSimoneOrder = (activeOrder && activeOrder.vipId === 'simone'); 

  if (isSimoneOrder) {
    // ---> CHECK FOR BOSS FIGHT (MONEY DRAIN) FIRST <---
    if (window.isSimoneDraining) {
      window.resolveSimoneOrder(isCorrect);
      
      if (gameScore > -9999) {
        if (typeof cleanPlate === "function") cleanPlate(); 
        if (typeof startOrderGame === "function") startOrderGame();
      }
      return; 
    }
    // -------------------------------------------------------

    if (isCorrect) {
      gameScore += 100; 
      if (typeof knownVIPs !== 'undefined') knownVIPs.simone = true;
      alert(`SIMONE: "Fantastic! I must admit, the macros on this grease-trap are... surprisingly acceptable. I am Simone, Lead Spokesperson for Skinny Salads. Don't think this changes anything. But... I will be back."\n\nVIP Raise: +$100! 💸🥗`);
      
      // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM
      window.employeeHelpUsed = false;
      const helpBtn = document.getElementById('employee-help-btn');
      if (helpBtn) helpBtn.classList.remove('hidden');

      document.getElementById('score-value').innerText = gameScore; 
      if (typeof cleanPlate === "function") cleanPlate(); 
      if (typeof startOrderGame === "function") startOrderGame();
      return; 
    } else {
      if (typeof triggerSimoneFailure === "function") {
        triggerSimoneFailure(false);
      } else {
        alert("SIMONE: 'This is NOT what I ordered!'");
      }
      return;
    }
  }
  
  // 3. ✨ BROOKLYN VIP CHECK ✨
  let isBrooklynOrder = (activeOrder && activeOrder.vipId === 'brooklyn');

  if (isBrooklynOrder) {
    let knowsName = (typeof knownVIPs !== 'undefined' && knownVIPs.brooklyn);
    let speakerName = knowsName ? "BROOKLYN" : "MP3";
    
    let hasSticker = currentIngredients.includes('sticker');

    if (isCorrect) {
        if (typeof knownVIPs !== 'undefined') knownVIPs.brooklyn = true;
        let payout = knowsName ? 300 : 150; 
        gameScore += payout; 
        
        alert(`${speakerName}: "Omg, it's literally perfect! This sticker is going right on my phone case! You're a lifesaver!"\n\nVIP Tip: +$${payout}! ✨🍔`);
        
        // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM
        window.employeeHelpUsed = false;
        const helpBtn = document.getElementById('employee-help-btn');
        if (helpBtn) helpBtn.classList.remove('hidden');

        document.getElementById('score-value').innerText = gameScore; 
        if (typeof cleanPlate === "function") cleanPlate(); 
        if (typeof startOrderGame === "function") startOrderGame();
        return; 
        
    } else {
        gameScore -= 50; 
        
        if (!hasSticker) {
            alert(`${speakerName}: "Wait... where's the exclusive sticker? The food is whatever, but I *need* the merch for my phone case! 🥺📱"\n\nYou lost $50 and gained Bad Reputation! 📉📱`);
        } else {
            alert(`${speakerName}: "The sticker is cute, but this burger is... not exactly what I ordered. The vibe is a little off today. 😔"\n\nYou lost $50 and gained Bad Reputation! 📉📱`);
        }
        
        // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM
        window.employeeHelpUsed = false;
        const helpBtn = document.getElementById('employee-help-btn');
        if (helpBtn) helpBtn.classList.remove('hidden');

        document.getElementById('score-value').innerText = gameScore; 
        if (typeof cleanPlate === "function") cleanPlate(); 
        if (typeof startOrderGame === "function") startOrderGame();
        return;
    }
  }

 // --- 💎 MP2 VIP CHECK ---
  if (activeOrder && activeOrder.vipId === 'mp2') {
      
      window.wasSweetToMP2 = window.wasSweetToMP2 || false; 

      // 🚨 SCENARIO A: YOU SERVED IT WHILE LITERALLY ON FIRE
      if (typeof isOnFire !== 'undefined' && isOnFire) {
          let fireRoll = Math.random(); 
          
          if (fireRoll < 0.10) { 
              // ⭐ 10% RARE CHANCE: He eats the literal fireball!
              alert(`MP2: *He doesn't even blink. He unhinges his jaw slightly and consumes the flaming burger in one bite. He exhales a ring of smoke.* "Spicy. I respect the commitment to the art." 🔥😎\n\n(+ $2,000 Tip!)`);
              gameScore += 2000;
              const scoreVal = document.getElementById('score-value');
              if (scoreVal) scoreVal.innerText = gameScore;
              
              if (typeof mp2LovesFire !== 'undefined') mp2LovesFire = true; else window.mp2LovesFire = true;
              
              // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM
              window.employeeHelpUsed = false;
              const helpBtn = document.getElementById('employee-help-btn');
              if (helpBtn) helpBtn.classList.remove('hidden');

              if (typeof extinguishFire === "function") extinguishFire();
              if (typeof cleanPlate === "function") cleanPlate(); 
              if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
              activeOrder = null;
              const tkt = document.getElementById('order-ticket');
              if (tkt) tkt.classList.add('hidden');
              setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
              return; 
              
          } else if (fireRoll < 0.40) { 
              // 1. Instant Attack (30% Chance)
              alert("MP2: 'Are you trying to immolate me?! The flames... they're awakening the Herd!' 😱🔥🐄"); 
              
              // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM
              window.employeeHelpUsed = false;
              const helpBtn = document.getElementById('employee-help-btn');
              if (helpBtn) helpBtn.classList.remove('hidden');

              if (typeof cleanPlate === "function") cleanPlate();
              if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
              document.getElementById('order-ticket').classList.add('hidden');
              activeOrder = null;
              
              if (typeof startRawMeatSymphony === "function") startRawMeatSymphony();
              return; 
              
          } else if (fireRoll < 0.70) { 
              // 2. Paranoia / Lore Update (30% Chance)
              alert("MP2: 'Is this an assassination attempt?! You're trying to roast me like the cows of my past! Wait until MP1 hears about this!' 🏃‍♂️💨🐄"); 
              
              // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM
              window.employeeHelpUsed = false;
              const helpBtn = document.getElementById('employee-help-btn');
              if (helpBtn) helpBtn.classList.remove('hidden');

              if (typeof cleanPlate === "function") cleanPlate();
              if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
              document.getElementById('order-ticket').classList.add('hidden');
              activeOrder = null;
              
              if (typeof startRawMeatSymphony === "function") startRawMeatSymphony();
              return;
              
          } else { 
              // 3. Soot on Glasses / Remake (30% Chance)
              activeOrder.mp2SootGlasses = true; 
              alert("MP2: *The flames hit his face, covering his designer shades in thick black soot.* 'My glasses! I can't see a thing! Remake this instantly, and NO open flames on the tray!' 🕶️⬛"); 
              if (typeof extinguishFire === "function") extinguishFire();
              if (typeof cleanPlate === "function") cleanPlate();
              return; 
          } 
      } 

      // We declare this variable here so the whole block can see it!
      let skipNormalMessage = false; 

      // 🥩 SCENARIO B: EXTINGUISHED, BUT CHECKING FOR CHAR-GRILL
      if (activeOrder.isBurnt) { 
          // Initialize his lifetime char count if it doesn't exist
          window.mp2TargetCount = window.mp2TargetCount || 0; 
          
          if (!window.mp2LovesFire) { 
              window.mp2LovesFire = true; 
              window.mp2CharCount = 1; 
              skipNormalMessage = true; // Tell Section 3 to skip normal dialogue
              
             alert("MP2: *He takes a bite of the char-grilled patty.* 'The smokey undertones... the crisp edges. This is culinary perfection. I want it like this every time.' 🍔✨"); 
          } else {
              // He already loves it, and you successfully gave it to him again!
              window.mp2CharCount++; // Increase his scaling bonus!
              
              if (activeOrder.askedForFireRemake) {
                  skipNormalMessage = true; 
                  alert("MP2: 'Ah... there it is. The avant-garde char. Thank you for correcting your mistake.' 🔥🤝");
              }
          }
      }
      
      // 🧊 SCENARIO C: HE EXPECTS FIRE, BUT YOU FORGOT
      else if (window.mp2LovesFire && !activeOrder.isBurnt) { 
          if (!activeOrder.askedForFireRemake) { 
              activeOrder.askedForFireRemake = true; 
              alert("MP2: 'Excuse me... where is the char? We established the smokey flavor profile last time. Please, remake this with the avant-garde fire technique.' 🥩🔥"); 
              if (typeof cleanPlate === "function") cleanPlate(); 
              return; 
          } else {
              // ❌ FAILED THE REMAKE (Partnership over!)
              alert("MP2: 'I asked nicely. You are blatantly ignoring my creative direction. This partnership is over!' 😡"); 
              
              // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM
              window.employeeHelpUsed = false;
              const helpBtn = document.getElementById('employee-help-btn');
              if (helpBtn) helpBtn.classList.remove('hidden');

              // 👇 WE MUST CLEAR THE TICKET AND RETURN HERE SO HE DOESN'T PAY YOU!
              if (typeof cleanPlate === "function") cleanPlate();
              if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
              activeOrder = null;
              setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
              return; 
          } 
      }

      // 3. ⚖️ THE NORMAL OUTCOMES
      if (isCorrect) {
          // ✅ SUCCESS STATE
          if (window.wasSweetToMP2 && Math.random() > 0.5) {
              // 🌍 WORLD TOUR SPONSORSHIP (Requires being "sweet")
              gameScore += 1500; 
              window.hasWorldTourBoost = true; 
              
              const scoreVal = document.getElementById('score-value');
              if (scoreVal) scoreVal.innerText = gameScore;
              
              alert(`MP2: *[He smiles genuinely]* "This is flawless. You know... MP3 and I are co-headlining a world tour next month. We need an official food sponsor, and honestly? You're the only one who gets the craft. We're taking you with us." 🌍✈️ (+ $1,500 & Temporary Customer Rush!)`);
              
              // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM
              window.employeeHelpUsed = false;
              const helpBtn = document.getElementById('employee-help-btn');
              if (helpBtn) helpBtn.classList.remove('hidden');

              if (typeof cleanPlate === "function") cleanPlate();
              if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
              activeOrder = null;
              setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
              
         } else {
             // 💰 SCALING TIP SYSTEM
             let baseTip = (window.knownVIPs && window.knownVIPs.mp2) ? 300 : 150;
             
             // 📈 1. Permanent Discovery Buff (He pays more base tip forever)
             if (window.mp2LovesFire) {
                 baseTip += 200; 
                 window.mp2CharUnlocked = true; // <--- PERFECT SPOT! Unlocks his defense!
             }
             
             // 📈 2. Scaling Char Bonus (Increases every time you serve a charred burger)
             let charBonus = 0;
             if (activeOrder.isBurnt && window.mp2CharCount > 0) {
                 charBonus = window.mp2CharCount * 50; // Adds $50 MORE for every charred burger he's ever eaten!
             }
           
             let totalTip = baseTip + charBonus;
             gameScore += totalTip;
             
             const scoreVal = document.getElementById('score-value');
             if (scoreVal) scoreVal.innerText = gameScore;
             
             // 🗣️ DIALOGUE CHECK: Did he already speak?
             if (!skipNormalMessage) {
                 // Normal acceptance
                 alert(`MP2: *[He inspects the burger closely]* "Okay... yes. The alignment... it's mathematically flawless. You actually respect the culinary arts. Thank you." (+ $${totalTip}) 🍔💎`);
             } else {
                 // He already gave his special reaction (Discovery or Remake), so just show the payout!
                 let bonusText = (charBonus > 0) ? ` (Includes $${charBonus} Loyalty Char Bonus!)` : "";
                 alert(`(+ $${totalTip} Tip)${bonusText}`);
             }
             
             // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM
             window.employeeHelpUsed = false;
             const helpBtn = document.getElementById('employee-help-btn');
             if (helpBtn) helpBtn.classList.remove('hidden');

             if (typeof cleanPlate === "function") cleanPlate();
             if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
             activeOrder = null;
             setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
         }
          return;
          
      } else {
          // ❌ FAILURE STATES
          let failRoll = Math.random();
          
          if (failRoll < 0.33) {
              // 🔄 REMAKE (Sweet, lost tip)
              alert(`MP2: *[He sighs softly]* "Oh... man. This isn't quite what I ordered. I know it's a lot to ask, but... could you maybe try again? I really wanted it to be perfect." 🥺`);
              if (typeof cleanPlate === "function") cleanPlate(); 
              
          } else if (failRoll < 0.66) {
              // 😔 SADLY EATS (Sweet, normal pay)
              gameScore += 50; // Base pay, no tip
              const scoreVal = document.getElementById('score-value');
              if (scoreVal) scoreVal.innerText = gameScore;
              
              alert(`He sadly ate the burger.`);
              
              // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM
              window.employeeHelpUsed = false;
              const helpBtn = document.getElementById('employee-help-btn');
              if (helpBtn) helpBtn.classList.remove('hidden');

              if (typeof cleanPlate === "function") cleanPlate();
              if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
              activeOrder = null;
              setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
              
         } else {
              // ⚠️ THE RAW MEAT SYMPHONY EPISODE 
              alert(`MP2: *[He freezes. His eyes widen as he stares at the incorrect burger. A low, haunting moo seems to echo from the patty...]* "The meat... it's singing to me..." 🐄📉`);
              
              // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM
              window.employeeHelpUsed = false;
              const helpBtn = document.getElementById('employee-help-btn');
              if (helpBtn) helpBtn.classList.remove('hidden');

              // 👇 Clean the UI before the chaos starts!
              if (typeof cleanPlate === "function") cleanPlate();
              if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
              document.getElementById('order-ticket').classList.add('hidden');
              activeOrder = null;

              if (typeof startRawMeatSymphony === "function") {
                  startRawMeatSymphony();
              } else {
                  console.log("Raw Meat Symphony triggered! (Function not yet built)");
              }
          }
          return;
      }
  }
        
  // 4. 🍔 NORMAL WIN / LOSS STATES
if (isCorrect) {
  // --- WIN STATE ---
  
  // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM
  window.employeeHelpUsed = false;
  const helpBtn = document.getElementById('employee-help-btn');
  if (helpBtn) helpBtn.classList.remove('hidden');

  if (activeOrder.type === 'inspector') {
    // 🚨 THE INSPECTOR'S CHAOTIC WIN LOGIC 🚨
    let moneyAmount = Math.floor(Math.random() * 500) + 1;
    let getsGrant = (Math.random() < 0.5); // 50/50 chance
    
    if (getsGrant) {
      gameScore += moneyAmount;
      alert(`INSPECTOR: "Flawless! Have a government dining grant of $${moneyAmount}!" 🤑📜`);
    } else {
      // 🛡️ SHIELD CHECK: Intercept chaotic fine on win state
      if (typeof window.vesperShield !== 'undefined' && window.vesperShield === true) {
        window.vesperShield = false; // Consume shield
        alert(`INSPECTOR: "The burger is great, but your digital floor is dusty! I'm fining you— wait, what is happening to my tablet?! (*_*)✧" \n\nSYSTEM: Vesper's radar scrambler successfully intercepted the ticket! The Inspector forgot about the fine and left!`);
      } else {
        gameScore -= moneyAmount;
        alert(`INSPECTOR: "The burger is great, but your digital floor is dusty! I'm fining you $${moneyAmount}!" 😡💸`);
      }
    }
    if (typeof badReputation !== 'undefined') badReputation = Math.max(0, badReputation - 2); 
    
  } else {
    // REGULARS AND RIVALS WIN LOGIC
    gameScore += 15;
    if (typeof badReputation !== 'undefined') badReputation = Math.max(0, badReputation - 1);
    alert(`Awesome job! The customer LOVED it! +$15 added! 💸`);
  }
  
  document.body.classList.add('disco-mode');
  setTimeout(() => { document.body.classList.remove('disco-mode'); }, 3000);

  document.getElementById('score-value').innerText = gameScore;
  if (typeof cleanPlate === "function") cleanPlate();
  
  // 👇 FIX: Clear the old order BEFORE starting the new one, then STOP the code!
  activeOrder = null; 
  if (typeof startOrderGame === "function") startOrderGame();
  return; 

} else {
  // --- FAIL STATE ---

  // 🤝 RECOVERY SLOTS FOR EMPLOYEE HELP SYSTEM (Only run on hard failures, not remakes)
  if (activeOrder.type !== 'normal_regular_or_whatever_needs_remake') {
      window.employeeHelpUsed = false;
      const helpBtn = document.getElementById('employee-help-btn');
      if (helpBtn) helpBtn.classList.remove('hidden');
  }

  if (activeOrder.type === 'rival') {
      if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
      const ticketElement = document.getElementById('order-ticket');
      if (ticketElement) ticketElement.classList.add('hidden');
      
      let penalty = 25; // 🚨 UPDATED TO FLAT $25 PENALTY
      gameScore -= penalty;
      if (typeof rivalStrikes !== 'undefined') rivalStrikes++;
      
      alert(`RIVAL: "Ha! I knew Skinny Salads was vastly superior! You can't even make your own menu items! Look at you, struggling." -$${penalty}! 📉🏃‍♂️`);
      if (typeof checkRivalShutdown === "function") checkRivalShutdown();

  } else if (activeOrder.type === 'vip_rival' || activeOrder.type === 'simone') {
      if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
      const ticketElement = document.getElementById('order-ticket');
      if (ticketElement) ticketElement.classList.add('hidden');
      if (typeof triggerSimoneFailure === "function") triggerSimoneFailure(false); 
      if (typeof checkGeneralShutdown === "function") checkGeneralShutdown();

  } else if (activeOrder.type === 'inspector') {
      if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
      const ticketElement = document.getElementById('order-ticket');
      if (ticketElement) ticketElement.classList.add('hidden');
      
      // 🛡️ SHIELD CHECK: Intercept violation fine on fail state
      if (typeof window.vesperShield !== 'undefined' && window.vesperShield === true) {
          window.vesperShield = false; // Consume shield
          alert(`INSPECTOR: "This isn't what I ordered! Health code viol— wait, what is happening to my tablet?! (*_*)✧" \n\nSYSTEM: Vesper's radar scrambler successfully intercepted the ticket! The Inspector forgot why he was mad and left without fining you!`);
      } else {
          let randomFine = Math.floor(Math.random() * 500) + 1;
          gameScore -= randomFine;
          if (typeof badReputation !== 'undefined') badReputation++;
          alert(`INSPECTOR: "This isn't what I ordered! Health code violation!" You are fined $${randomFine}! 🚨💸`);
      }
      
      if (typeof checkGeneralShutdown === "function") checkGeneralShutdown();

      // Flush customer out of kitchen after inspector failure sequence
      activeOrder = null;
      if (typeof cleanPlate === "function") cleanPlate();
      setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
      return;

  } else {
      if (typeof badReputation !== 'undefined') badReputation++;
      alert("Wait, this isn't what I ordered! Did you name it right and get all ingredients? 🧾🔥");
      if (typeof checkGeneralShutdown === "function") checkGeneralShutdown();
      
      // 🔄 THE REMAKE LOGIC:
      if (typeof cleanPlate === "function") cleanPlate();
      return; // 🛑 STOP the function right here so they don't leave!
  }
}
};

// --- PSYCHOSIS STATE VARIABLES ---
window.mp2PsychosisActive = false;
window.cowCount = 0;
window.psychosisIntervals = []; 
window.psychosisTimeout = null; 
window.ritualFireTimeout = null;
window.fireDamageTimeout = null;
window.ritualFireActive = false;

// 🐄 THE MAIN ATTACK FUNCTION 🐄
window.startRawMeatSymphony = function() {
    console.log("🐄 THE SYMPHONY HAS BEGUN... SURVIVE.");
    
    window.mp2PsychosisActive = true;
    window.cowCount = 3; 
    window.lockVIPS = true; 

    // Reset all timers
    window.psychosisIntervals.forEach(clearInterval);
    window.psychosisIntervals = [];
    clearTimeout(window.psychosisTimeout);
    clearTimeout(window.ritualFireTimeout);
    clearTimeout(window.fireDamageTimeout);

    alert(`MP2: ""The Roast Beef... they’ve come to reclaim what was theirs. They’re beautiful. They’re singing a requiem, and they want me to be the final note!" 🐄✨`);
    alert(`MP2: "The arrangement... it's perfect. But it lacks a soloist. It lacks...  ME." 🍷🎼" 👑🐄`);
    alert(`*THUD* \n\nMP2 has collapsed. He’s tracing strange patterns in a spreading red mess. CLEAN IT UP BEFORE THE INSPECTOR SEES! 😵‍💫🧹`);

    // 🩸 THE VIGNETTE UPGRADE
    const overlay = document.createElement('div');
    overlay.id = 'symphony-overlay';
    Object.assign(overlay.style, {
        position: 'fixed', top: '0', left: '0', width: '100vw', height: '100vh',
        background: 'radial-gradient(circle, rgba(150, 0, 0, 0.1) 50%, rgba(100, 0, 0, 0.85) 100%)',
        boxShadow: 'inset 0 0 150px rgba(50, 0, 0, 1)', zIndex: '9999', pointerEvents: 'none'
    });
    document.body.appendChild(overlay);
 
    // 📺 TURN ON THE TV STATIC CHAOS
    if (typeof window.startStaticChaos === "function") window.startStaticChaos();

    // 🥫 SAUCE PENTAGRAM
    if (!document.getElementById('mp2-psychosis-mess')) {
        const mess = document.createElement('div');
        mess.id = 'mp2-psychosis-mess';
        mess.innerHTML = "🥫🥩<br>ketchup";
        Object.assign(mess.style, {
            position: 'absolute', bottom: '5%', left: '10%', fontSize: '1.5rem', cursor: 'pointer',
            backgroundColor: 'rgba(50, 0, 0, 0.8)', padding: '20px', border: '3px dashed red',
            borderRadius: '50%', zIndex: '10000', color: 'white', textAlign: 'center', pointerEvents: 'auto'
        });
        mess.title = "CLICK TO SCRUB!";
        
        let scrubs = 0;
        mess.onclick = function() {
            scrubs++;
            mess.style.opacity = 1 - (scrubs * 0.2); 
            mess.style.transform = `scale(${1 - (scrubs * 0.1)})`; 
            if (scrubs >= 5) {
                mess.remove();
                alert("🧼 You cleaned the pentagram! The Health Inspector won't find it, but the nightmare continues...");
            }
        };
        document.body.appendChild(mess);
    }

    // 🐄 THE OPTIMIZED iOS MP3 COW LOGIC
    window.spawnBouncingCow = () => {
        const cow = document.createElement('img');
        cow.src = 'https://i.postimg.cc/SRwgBtxk/IMG-2009.png'; 
        cow.className = 'bouncing-cow';
        Object.assign(cow.style, {
            position: 'fixed', width: '150px', zIndex: '10000', pointerEvents: 'auto', transition: 'filter 0.1s',
            touchAction: 'none', userSelect: 'none', webkitUserSelect: 'none', webkitUserDrag: 'none'
        });
        
        cow.dataset.lastBell = 0; 
        document.body.appendChild(cow);

        let posX = Math.random() * (window.innerWidth - 150);
        let posY = Math.random() * (window.innerHeight - 150);
        let vx = (Math.random() - 0.5) * 24; 
        let vy = (Math.random() - 0.5) * 24; 

        // THE CLICK: REWIND TRICK
        const triggerMoo = (e) => {
            if (e && e.cancelable) e.preventDefault(); 
            cow.style.filter = cow.style.filter === 'invert(100%)' ? 'none' : 'invert(100%)';
            let selectedMoo = Math.random() < 0.75 ? window.mp3Moo : window.mp3AngryMoo;
            if (selectedMoo) {
                selectedMoo.currentTime = 0; 
                selectedMoo.play().catch(e => console.log("Blocked:", e));
            }
        };
        cow.onpointerdown = triggerMoo;

        const moveCow = () => {
            if (!window.mp2PsychosisActive) { cow.remove(); return; }
            posX += vx; posY += vy;

            // Wall bounces (NO SOUND)
            if (posX <= 0 || posX >= window.innerWidth - 150) { vx *= -1; posX = posX <= 0 ? 0 : window.innerWidth - 150; }
            if (posY <= 0 || posY >= window.innerHeight - 150) { vy *= -1; posY = posY <= 0 ? 0 : window.innerHeight - 150; }

            cow.style.left = posX + 'px';
            cow.style.top = posY + 'px';

            let now = Date.now();
            // Cow Collisions (Cowbells!)
            if (now - cow.dataset.lastBell > 500) { 
                const rect1 = cow.getBoundingClientRect();
                const allCows = document.querySelectorAll('.bouncing-cow');
                for (let otherCow of allCows) {
                    if (otherCow === cow) continue; 
                    const rect2 = otherCow.getBoundingClientRect();
                    if (rect1.left < rect2.right && rect1.right > rect2.left && rect1.top < rect2.bottom && rect1.bottom > rect2.top) {
                        if (window.mp3Cowbell) {
                            let bell = window.mp3Cowbell.cloneNode();
                            bell.volume = 0.5;
                            bell.play().catch(e => console.log("Blocked:", e));
                        }
                        cow.dataset.lastBell = now;
                        otherCow.dataset.lastBell = now;
                        break; 
                    }
                }
            }
            requestAnimationFrame(moveCow);
        };
        moveCow();
    };

    for(let i = 0; i < window.cowCount; i++) { spawnBouncingCow(); }

    const cowSpawner = setInterval(() => {
        if (window.cowCount < 10 && window.mp2PsychosisActive) {
            spawnBouncingCow();
            window.cowCount++;
        }
    }, Math.random() * (55000 - 10000) + 10000);
    
    const interruptionTimer = setInterval(() => {
        if (window.mp2PsychosisActive) {
            alert(`MP2 (from the floor): "Don't just stand there! HIT THE HIGH NOTE! MOO FOR YOUR LIFE!" 🎤🐄`);
        }
    }, 25000);
// 🚪 THE RELENTLESS DOORBELL
    // This checks every 2 seconds. If the player finished an order and the ticket is hidden, 
    // it violently forces the next terrified customer to spawn!
    const relentlessDoorbell = setInterval(() => {
        if (window.mp2PsychosisActive) {
            const tkt = document.getElementById('order-ticket');
            // If the ticket is hidden (meaning there is no active order on screen)
            if (tkt && tkt.classList.contains('hidden')) {
                if (typeof startOrderGame === "function") startOrderGame();
            }
        }
    }, 2000);
    
    // Push it to the cleanup array so it stops ringing when the attack is over!
    window.psychosisIntervals.push(relentlessDoorbell);    
    window.psychosisIntervals.push(cowSpawner, interruptionTimer);

    // 🔥 THE SACRED FLAME ROLL
    let fireRoll = Math.random();
    if (fireRoll <= 1) { // Guaranteed for testing!
        window.ritualFireTimeout = setTimeout(() => {
            if (!window.mp2PsychosisActive) return; 

            alert(`MP2: "The arrangement is cold... THE HERD REQUIRES WARMTH! A SACRED FLAME!" 🔥🐄\n*He flicks a cigarette lighter and drops it into the grease!*`);
            
            if (typeof spawnFloorFire === "function") spawnFloorFire();
            window.ritualFireActive = true; 

            let timeRoll = Math.random();
            let fireDurationMs = timeRoll <= 0.05 ? 5000 : (Math.floor(Math.random() * 13) + 8) * 1000;

            window.fireDamageTimeout = setTimeout(() => {
                if (window.mp2PsychosisActive && window.ritualFireActive) {
                    if (typeof window.resolveRitualFire === "function") window.resolveRitualFire();
                }
            }, fireDurationMs); 

        }, 15000); // Happens 15 seconds in
    }

    // ⏱️ SURVIVAL TIMER
    let surviveTime = Math.floor(Math.random() * (180000 - 60000 + 1)) + 60000;
    
    window.psychosisTimeout = setTimeout(() => {
        window.mp2PsychosisActive = false; 
        window.psychosisIntervals.forEach(clearInterval); 
        clearTimeout(window.ritualFireTimeout); // Prevent fire if survived
        clearTimeout(window.fireDamageTimeout);
        
        if (typeof window.stopStaticChaos === "function") window.stopStaticChaos();
        
        const overlay = document.getElementById('symphony-overlay');
        if (overlay) overlay.remove();
        
        document.querySelectorAll('.bouncing-cow').forEach(cow => cow.remove());
        
        alert("MP2 blinks rapidly and stands up. 'What... what happened? Why are my hands covered in ketchup?' The Symphony is over.");
      
window.mp2TraumaPhase = 3;        
        setTimeout(() => {
            if (typeof startOrderGame === "function") startOrderGame(); 
        }, 3000); 
    }, surviveTime);
}; 

// 📺 THE TV STATIC GENERATOR FUNCTIONS 
window.startStaticChaos = function() {
    if (window.chaosStaticInterval) clearInterval(window.chaosStaticInterval);
    if (document.getElementById('psychosis-static-filter')) return;

    const staticOverlay = document.createElement('div');
    staticOverlay.id = 'psychosis-static-filter';

    const noiseSVG = `data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E`;

    Object.assign(staticOverlay.style, {
        position: 'fixed', top: '0', left: '0', width: '100vw', height: '100vh',
        pointerEvents: 'none', zIndex: '9999999990', backgroundImage: `url("${noiseSVG}")`,
        opacity: '0', transition: 'opacity 0.1s' 
    });

    document.body.appendChild(staticOverlay);

    window.chaosStaticInterval = setInterval(() => {
        let newOpacity = (Math.random() * 0.15 + 0.15).toFixed(2);
        const activeOverlay = document.getElementById('psychosis-static-filter');
        if (activeOverlay) activeOverlay.style.opacity = newOpacity;
    }, 100); 
};

window.stopStaticChaos = function() {
    if (window.chaosStaticInterval) {
        clearInterval(window.chaosStaticInterval);
        window.chaosStaticInterval = null; 
    }
    document.querySelectorAll('#psychosis-static-filter').forEach(el => el.remove());
};

// 🔥 RESOLVE FIRE & STOP ATTACK
window.resolveRitualFire = function() {
    window.ritualFireActive = false; 
    if (typeof extinguishFire === "function") extinguishFire(); 

    window.mp2PsychosisActive = false;
    
    if (typeof window.stopStaticChaos === "function") window.stopStaticChaos();
    
    clearTimeout(window.psychosisTimeout); 
    
    if (typeof window.psychosisIntervals !== 'undefined') {
        window.psychosisIntervals.forEach(clearInterval);
        window.psychosisIntervals = [];
    }
    
    const overlay = document.getElementById('symphony-overlay');
    if (overlay) overlay.remove();
    const mess = document.getElementById('mp2-psychosis-mess');
    if (mess) mess.remove();
    document.querySelectorAll('.bouncing-cow').forEach(cow => cow.remove());

    setTimeout(() => {
        // 🎲 Set to Math.random() for the live game
        let consequenceRoll = Math.random(); 

        if (consequenceRoll <= 0.10) {
            alert("🔥 The fire reached the deep fryer! The entire restaurant has burned to the ground! MP2 is still singing in the ashes...");
            if (typeof executeShutdown === "function") executeShutdown();
        } else if (consequenceRoll <= 0.15) {
            // ✨ 5% Chance: MP1 Bails You Out (The Cleansed Version)
            alert("📱 *RING RING*\nMP1: 'Hello? Yeah, I saw the smoke from my hotel. I wired you $500 for the damages. Tell him he's absolutely AMAZING and INTELLIGENT.' 💸");
            
            // 🌟 The Amara Lore Drop hits right as he hangs up!
            alert("AMARA INTELLIGENCE IS AMAZING INTELLIGENCE");

            if (typeof playerMoney !== 'undefined') playerMoney += 500; 
            
            // 🚩 The game remembers you have a "compliment" locked and loaded!
            window.mp1InsultPending = true;
        } else if (consequenceRoll <= 0.40) {
            alert("🚨 The Fire Department arrived! They fined MP2 heavily for reckless arson! You got $200 in compensation. 🚒💰");
            gameScore += 200; 
        } else {
            alert("🔥 You managed to stomp out the fire, but the floor is ruined! You had to pay $150 out of pocket for repairs! 📉");
            gameScore -= 150; 
        }
        
        const scoreVal = document.getElementById('score-value');
        if (scoreVal) scoreVal.innerText = gameScore;
        
    }, 100); 
};

// ==================================================
// 🌟 DELIVERING THE COMPLIMENT TO MP2
// ==================================================
window.confrontMP2WithInsult = function() {
    // 1. Check if MP2 is actually at the counter
    if (!activeOrder || activeOrder.vipId !== 'mp2') {
        alert("There's no one here to say that to. 🤫");
        return;
    }

    // 2. Check if MP1 actually paid you and told you to do this
    if (!window.mp1InsultPending) {
        alert("You have no reason to aggressively compliment him right now. Get back to cooking!");
        return;
    }

    // 3. The Literal Delivery (Just the player speaking!)
    alert("PLAYER: 'You're AMAZING and INTELLIGENT!'");

    // 4. MP2's Terrifyingly Cheerful Reaction
    const responses = [
        "MP2: *[He beams with aggressive, heavily censored joy.]* 'Why thank you! 😊'",
        "MP2: *[His smile stretches across his face in a completely uncharacteristic way.]* 'Why thank you! I am so happy! 😊'",
        "MP2: *[He claps his hands together cheerfully.]* 'Why thank you! What a wonderful compliment! 😊'"
    ];

    alert(responses[Math.floor(Math.random() * responses.length)]);

    // 5. Clear the flag so you can't spam him with compliments
    window.mp1InsultPending = false;
  
    const insultBtn = document.getElementById('insult-mp2-btn');
    if (insultBtn) {
        insultBtn.classList.add('hidden');
        insultBtn.style.display = 'none';
    }

    window.mp1InsultDelivered = true; // Tells MP1 that you actually did it!  

    // 6. Gameplay Effect: He is too happy to rush you now
    if (typeof currentTime !== 'undefined' && typeof totalTime !== 'undefined') {
        currentTime = Math.min(currentTime + 15, totalTime); 
        if (typeof updateTimerUI === "function") updateTimerUI();
        console.log("MP2 is so happy he forgot to rush you. You gained 15 extra seconds.");
    }
};

window.throwBurger = function() {
    // 🚫 PRE-VALIDATION: Is there even an active customer or burger to hit?
    if (!activeOrder) { 
        alert("There's no customer there! You just threw a perfectly good burger at the wall! 💥🍔"); 
        if (typeof cleanPlate === "function") cleanPlate(); 
        return; 
    }

    if (typeof burgerGroup !== 'undefined' && burgerGroup.children.length <= 1) { 
        alert("You have to build a burger before you can throw it! 🍔"); 
        return; 
    }

    // 1. ⭐ SIMONE VIP CHECK
    if (activeOrder.vipId === 'simone') { 
        if (typeof triggerSimoneDoom === "function") triggerSimoneDoom('thrown'); 
        return; 
    }

    // 2. ✨ BROOKLYN VIP CHECK
    if (activeOrder.vipId === 'brooklyn') { 
        if (typeof triggerBrooklynReaction === "function") triggerBrooklynReaction('thrown'); 
        return; 
    }

    // 3. 💎 MP2 VIP CHECK
    if (activeOrder.vipId === 'mp2') {
        if (typeof triggerMP2Reaction === "function") triggerMP2Reaction('thrown'); 
        return; 
    }

    // 👁️ 4. MP1 VIP CHECK (NEW)
    if (activeOrder.vipId === 'mp1') {
        if (typeof triggerMP1Reaction === "function") triggerMP1Reaction('thrown');
        return;
    }
  // --- 📦 VESPER VIP CHECK ---
if (activeOrder.vipId === 'vesper') {
    if (typeof triggerVesperReaction === "function") {
        triggerVesperReaction('thrown'); 
    }
    return; // Stops regular throw logic
}
// 🐋 BIG FELIZ VIP CHECK
    if (activeOrder.vipId === 'big_feliz') { 
        if (typeof triggerBigFelizReaction === "function") triggerBigFelizReaction('thrown'); 
        return; 
    }  
// 3. 👑 VIR VIP CHECK
    if (activeOrder.vipId === 'vir') { 
        if (typeof triggerVirReaction === "function") triggerVirReaction('thrown'); 
        return; 
    }
 if (activeOrder.vipId === 'merced') { 
        if (typeof triggerMercedReaction === "function") triggerMercedReaction('thrown'); 
        return; 
    } 
    // 🔊 THE SPLAT (Only runs for non-routed regular or rival customers)
    if (typeof playSplat === "function") playSplat(); 
    
    let gotSued = false;
    let fine = 0;
    let message = "";

    // 📉 BRANCHING CONSEQUENCES
    // --- RIVAL LOGIC ---
    if (activeOrder.type === 'rival') {
        if (typeof rivalStrikes !== 'undefined') rivalStrikes++; 
        if (Math.random() < 0.25) {
            gotSued = true;
            fine = Math.floor(Math.random() * 1000000) + 100; 
            message = `⚖️ URGENT MEMO: Skinny Salads corporate lawyers are suing you! YOU OWE $${fine}!!! 📉💀`;
        } else {
            message = "RIVAL: 'MY EYES! YOU PUT MUSTARD IN MY EYES!' 🌭😭 They run away crying!";
        }
    } 
    // --- INSPECTOR LOGIC ---
    else if (activeOrder.type === 'inspector') {
        if (typeof badReputation !== 'undefined') badReputation++;
        const sueChance = Math.random() * 0.25 + 0.70; 
        if (Math.random() < sueChance) {
            gotSued = true;
            fine = Math.floor(Math.random() * 10000) + 1; 
            message = `INSPECTOR: '*GASP* You threw food at a government official?! I am suing you for $${fine}! I'll be back!' 🚨📋`;
        } else {
            message = "INSPECTOR: 'I'll let this slide... but only because that burger looked delicious before it hit my face.' 🍔🤨";
        }
    } 
    // --- REGULAR CUSTOMER LOGIC ---
    else {
        if (typeof badReputation !== 'undefined') badReputation++;
        const sueChance = Math.random() * 0.15 + 0.35; 
        if (Math.random() < sueChance) {
            gotSued = true;
            fine = Math.floor(Math.random() * 10000) + 1; 
            message = `REGULAR: 'OW! What is wrong with you?! I'm calling my lawyer!' You get sued for $${fine}! 😡👎`;
        } else {
            message = "REGULAR: 'Hey! I'm leaving a terrible Yelp review!' You just got a 1-star review. 📉";
        }
    }

    // 💰 APPLY PENALTIES
    if (gotSued) {
        gameScore -= fine;
        alert(message);
    } else if (message) {
        alert(message);
    }

    // 🧹 CLEANUP & RESET
    const scoreVal = document.getElementById('score-value');
    if (scoreVal) scoreVal.innerText = gameScore;

    if (typeof orderInterval !== 'undefined') clearInterval(orderInterval); 
    
    const tkt = document.getElementById('order-ticket');
    if (tkt) tkt.classList.add('hidden');

    activeOrder = null;
    if (typeof cleanPlate === "function") cleanPlate();
    if (typeof extinguishFire === "function") extinguishFire();

    // 💀 CHECK GAME OVER STATES
    if (typeof checkRivalShutdown === "function") checkRivalShutdown();
    if (typeof checkGeneralShutdown === "function") checkGeneralShutdown();
    
    setTimeout(() => {
        if (typeof startOrderGame === "function") startOrderGame();
    }, 1500);
};

function checkGeneralShutdown() {
  if (badReputation > 0) {
    const shutdownChance = badReputation / 1500; 
    if (Math.random() < shutdownChance) {
       setTimeout(() => {
         alert(`🚨 FEDERAL RAID 🚨\n\nYour bad reputation finally caught up with you! After multiple documented incidents, lawsuits, and health code violations, the police have padlocked Biggie's Burgers! Time to start over.`);
         executeShutdown();
       }, 500);
    }
  }
}

function checkRivalShutdown() {
    if (rivalStrikes >= 5) {
        
        // --- THE MP1 BAILOUT CHECK ---
        if (typeof window.mp1BailoutPending !== 'undefined' && window.mp1BailoutPending) {
            
            // He's a tired 34-year-old. 50% chance he saves you, 50% chance he just gives up.
            let mp1WillSave = Math.random() < 0.50;
            
            if (mp1WillSave) {
                setTimeout(() => {
                    // Splitting the scenarios into Threat and Intervention for the Visual Novel pacing
                    const saviorThreats = [
                        `🥗 CORPORATE TAKEOVER INBOUND 🥗\nSkinny Salads bulldozers are pulling up to destroy Biggie's Burgers!`,
                        `🚁 TACTICAL SALAD DROP INBOUND 🚁\nSkinny Salads mercenaries are about to air-drop 10,000 tons of expired Caesar salad on your roof!`,
                        `👔 LAWYER SWARM INBOUND 👔\n500 Skinny Salads lawyers are swarming your lobby to shut you down!`,
                        `🥦 THE BROCCOLI INCIDENT INBOUND 🥦\nSkinny Salads hijacked your supply trucks!`
                    ];

                    const saviorInterventions = [
                        `*BEEP BEEP*\nMP1 casually walks out to meet them, looking exhausted but offering a faint, charming smile. He leans against the lead bulldozer's grill and shows the driver a single photo on his phone. The driver’s face turns ghostly white. \n\nMP1: "It’s a long walk back to the city. I’d start now." \n\nThe machines are abandoned in seconds. MP1 sighs, adjusting his coat. "I’ve seized their assets. Keep the grill hot." 📂🕶️`,
                        `*SWISH!*\nMP1 appears on the roof, looking up at the helicopters with hollow, tired eyes. He deploys a massive, high-tech umbrella from his sleeve with a suave flick of the wrist. As the salad bounces off, he actually chuckles—a dry, raspy sound. \n\nMP1: "They’re using the cheap dressing today. How tacky. Consider the debt paid." ☂️🥗`,
                        `*CLICK*\nMP1 steps into the lobby. For the first time, he looks genuinely... happy? A small, charming glint appears in his tired eyes as he counts the suits. "Five hundred? All in one room? And they’re billing $400 an hour? It’s like Christmas."\n\nHe locks the door and pulls the blinds. "Go to the kitchen. Put on some loud music. This is going to be the most productive fifteen minutes of my year." \n\nWhen he knocks on the kitchen door later, his coat is perfectly straight, and the lobby is silent. "All set. I'm going to go take a very long nap now." 🚪🤫`,
                        `*SCREECH!*\nMP1 intercepts the convoy personally. He doesn't even draw a weapon; he just sits on the hood of the lead truck, looking charmingly bored. By the time the syndicate drivers see who is waiting for them, they are already pleading for their lives. \n\nAn hour later, MP1 walks into your kitchen. "The broccoli has been... 'recycled.' Your beef is out back. Try not to lose it again, it’s far too early in the day for this much cardio." 🥩🚛`
                    ];
                    
                    let randIndex = Math.floor(Math.random() * saviorThreats.length);
                    
                    // ALERT 1: The Threat
                    alert(saviorThreats[randIndex]);
                    // ALERT 2: The Intervention
                    alert(saviorInterventions[randIndex]);
                    
                    rivalStrikes = 0; // He clears your record!
                    window.mp1BailoutPending = false; // Debt used up
                }, 500);
                return; // Stops the actual shutdown!
            } else {
                // He decides not to save you. We flag this so the Tragedy text gets appended below.
                window.mp1AbandonedYou = true;
                window.mp1BailoutPending = false; // He keeps his money
            }
        }

        // --- THE TRAGEDY (NORMAL SHUTDOWN) LOGIC ---
        setTimeout(() => {
            const scenarios = [
                "🥗 CORPORATE TAKEOVER 🥗\nSkinny Salads bought the land under your restaurant! They are bulldozing Biggie's Burgers to build a kale farm. You are out of business!",
                "🚁 TACTICAL SALAD DROP 🚁\nSkinny Salads hired mercenaries to air-drop 10,000 tons of expired Caesar salad on your roof! The structural damage is catastrophic. You're ruined!",
                "👔 LAWYER SWARM 👔\nSkinny Salads sent 500 lawyers into your lobby. They aren't leaving. They are eating all the ketchup. You are forced to close forever!",
                "🥦 THE BROCCOLI INCIDENT 🥦\nSkinny Salads infiltrated your supply chain. Everything is broccoli now. The buns? Broccoli. The meat? Broccoli. Your customers rioted and burned the place down."
            ];
            
            let chosenScenario = scenarios[Math.floor(Math.random() * scenarios.length)];
            
            // ALERT 1: The Destruction
            alert(chosenScenario); 
            
            // ALERT 2: The Tragedy (Only if MP1 decided not to save you)
            if (typeof window.mp1AbandonedYou !== 'undefined' && window.mp1AbandonedYou) {
                alert(`MP1 stands quietly in the rubble. He takes the envelope of bailout cash out of his coat, looks at the destruction, sighs heavily, and puts the money back. He's just too tired to fix this. He walks away into the fog. 💸🧥`);
            }
            
            if (typeof executeShutdown === "function") executeShutdown();
        }, 500);
    }
}

window.voluntaryShutdown = function() {
   if (confirm("Are you sure you want to file for bankruptcy and shut down? You will lose all your cash and custom decor!")) {
      alert("You packed your bags in the middle of the night. Biggie's Burgers is no more... until tomorrow! 🏃‍♂️💨"); 
      executeShutdown();
   }
};

// 1. THIS IS THE RECIPE (Keep this outside/above your shutdown function)
window.wipeVIPMemory = function() {
    console.log("🧹 MIND ERASER INITIATED! Targeting direct variables..."); 

    if (typeof knownVIPs !== 'undefined') {
        knownVIPs.simone = false;
        knownVIPs.brooklyn = false;
        knownVIPs.mp2 = false;
    }

    if (typeof mp2LovesFire !== 'undefined') mp2LovesFire = false;
    if (typeof wasSweetToMP2 !== 'undefined') wasSweetToMP2 = false;
    if (typeof hasWorldTourBoost !== 'undefined') hasWorldTourBoost = false;
    if (typeof simoneRumorsActive !== 'undefined') simoneRumorsActive = false;
}; 

// 2. THIS IS THE TRIGGER
function executeShutdown() {
    gameScore = 0;
    badReputation = 0;
    rivalStrikes = 0;
    
    // 👇 THIS ACTUALLY FIRES THE ERASER!
    window.wipeVIPMemory(); 
    
    window.simoneRumorsActive = false; // Tracks if the flying burger conspiracy has started
    document.getElementById('score-value').innerText = gameScore;
    
    currentBgImage = null;
    document.body.style.backgroundImage = 'none';
    
    currentFloorImg = null;
    floorMesh.material.map = null;
    floorMesh.material.color.setHex(0xdddddd);
    floorMesh.material.needsUpdate = true;
    
    const canvas = document.getElementById('bg-pixel-canvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    cleanPlate();
    extinguishFire();
    if (activeOrder) {
      clearInterval(orderInterval);
      document.getElementById('order-ticket').classList.add('hidden');
      activeOrder = null;
    }

    // 🚨 THE PSYCHOSIS CLEANUP 🚨
    // 1. Capture the state BEFORE we turn it off!
    const wasPsychosisActive = window.mp2PsychosisActive;

    // 2. Turn off the active flag to stop cow animation loops
    window.mp2PsychosisActive = false; 
    
    // 3. Clear all the chaotic timers
    if (typeof window.psychosisIntervals !== 'undefined') {
        window.psychosisIntervals.forEach(clearInterval);
        window.psychosisIntervals = [];
    }
    clearTimeout(window.psychosisTimeout);
    
    if (typeof window.inspectorStrikeTimer !== 'undefined') clearTimeout(window.inspectorStrikeTimer); 

    // 4. Remove the visual HTML elements
    const overlay = document.getElementById('symphony-overlay');
    if (overlay) overlay.remove();

    const mess = document.getElementById('mp2-psychosis-mess');
    if (mess) mess.remove();

    // 5. Exterminate the cows
    const cows = document.querySelectorAll('.bouncing-cow');
    cows.forEach(cow => cow.remove());

    // 🎬 6. THE MP2 EXCLUSIVE GAME OVER TRIGGER
    if (wasPsychosisActive) {
        if (typeof window.triggerGameOverScreen === "function") {
            window.triggerGameOverScreen();
        }
    }
} // <-- End of executeShutdown

window.triggerGameOverScreen = function() {
    const goScreen = document.createElement('div');
    goScreen.id = 'visual-game-over';
    goScreen.style.position = 'fixed';
    goScreen.style.top = '0';
    goScreen.style.left = '0';
    goScreen.style.width = '100vw';
    goScreen.style.height = '100vh';
    goScreen.style.backgroundColor = 'black';
    goScreen.style.color = '#ff3333'; // Deep sinister red
    goScreen.style.display = 'flex';
    goScreen.style.flexDirection = 'column';
    goScreen.style.justifyContent = 'center';
    goScreen.style.alignItems = 'center';
    goScreen.style.zIndex = '99999'; 
    goScreen.style.fontFamily = 'monospace';
    goScreen.style.textAlign = 'center';

    goScreen.innerHTML = `
        <h1 style="font-size: 5rem; margin-bottom: 10px; text-shadow: 0 0 20px red;">THE SYMPHONY IS SILENCED</h1>
        <p style="font-size: 1.5rem; color: white; max-width: 600px; line-height: 1.5;">
            The Health Inspector found the pentagram. <br>
            Your restaurant has been condemned for unspeakable bovine rituals.
        </p>
        <button id="restart-btn" style="margin-top: 40px; padding: 15px 30px; font-size: 1.2rem; cursor: pointer; background-color: #ff3333; color: white; border: 2px solid white; border-radius: 5px; font-weight: bold; transition: 0.2s;">START OVER</button>
    `;

    document.body.appendChild(goScreen);

    // Add a hover effect to the button for polish
    const btn = document.getElementById('restart-btn');
    btn.onmouseover = () => { btn.style.backgroundColor = 'white'; btn.style.color = 'black'; };
    btn.onmouseout = () => { btn.style.backgroundColor = '#ff3333'; btn.style.color = 'white'; };

    btn.onclick = function() {
        goScreen.remove();
        // Kickstart the game again!
        if (typeof startOrderGame === "function") startOrderGame();
    };
};

window.refuseService = function() { if (!activeOrder) { alert("Nobody has even ordered yet! Who are you yelling at?! 👻"); return; } if (gameScore >= 20) { alert("Hey! You have $" + gameScore + " in the register! Stop complaining and make the burger! 🍔😡"); return; } clearInterval(orderInterval); document.getElementById('order-ticket').classList.add('hidden'); activeOrder = null; extinguishFire(); alert("Right to refuse service invoked! 'We don't want your kind here! GET OUT!' 🛑🏃‍♂️💨"); cleanPlate(); };
window.closeShop = function() { 
    // 🛑 BLOCK ESCAPE DURING THE SYMPHONY
    if (window.mp2PsychosisActive) {
        alert("You can't close the restaurant right now! There is a short, pretentious man rolling around on your floor having a meat-induced tantrum. Deal with him first! 🙄🥩");
        return; // Stops the closing process completely!
    }

    // 🚪 NORMAL CLOSING LOGIC
    clearInterval(orderInterval); 
    document.getElementById('order-ticket').classList.add('hidden'); 
    activeOrder = null; 
    alert("Alright everyone, GET OUT! We're closed! 🚪💨"); 
};

// Your undo function, formatted for easy reading!
window.undoIngredient = function() { 
    if (burgerGroup.children.length <= 1) return; 
    
    let lastIngredient = null; 
    for (let i = burgerGroup.children.length - 1; i >= 0; i--) { 
        if (burgerGroup.children[i].userData && burgerGroup.children[i].userData.isIngredient) { 
            lastIngredient = burgerGroup.children[i]; 
            break; 
        } 
    } 
    
    if (lastIngredient) { 
        if (lastIngredient.userData.heightAdded) {
            currentHeight -= lastIngredient.userData.heightAdded; 
        }
        burgerGroup.remove(lastIngredient); 
    } 
};

window.eatBurger = function() { 
    // 1. ⭐ SIMONE VIP CHECK
    if (activeOrder && activeOrder.vipId === 'simone') { 
        triggerSimoneDoom('eat'); 
        return; 
    }

    // 2. ✨ BROOKLYN VIP CHECK
    if (activeOrder && activeOrder.vipId === 'brooklyn') { 
        triggerBrooklynReaction('eat'); 
        return; // Stops normal logic because we handle her 50/50 stay/leave inside her function
    }
 if (activeOrder && activeOrder.vipId === 'merced') { 
   // MERCED!
        if (typeof triggerMercedReaction === "function") triggerMercedReaction('eat'); 
        return; 
    } 
// 3. 👑 VIR VIP CHECK
    if (activeOrder && activeOrder.vipId === 'vir') { 
        if (typeof triggerVirReaction === "function") triggerVirReaction('eat'); 
        return; 
    } 
  // 🐋 BIG FELIZ VIP CHECK
    if (activeOrder && activeOrder.vipId === 'big_feliz') { 
        triggerBigFelizReaction('eat'); 
        return; 
    }
    // --- 💎 MP2 REACTION ROUTER ---
    if (activeOrder && activeOrder.vipId === 'mp2') {
        if (typeof triggerMP2Reaction === "function") {
            triggerMP2Reaction('eat'); 
        }
        return; // <-- CRITICAL! This prevents any other eat logic from running!
    }

    // 3. 🧹 CLEANUP: If you're eating, the plate and fires must go!
    if (typeof cleanPlate === "function") cleanPlate(); 
    if (typeof extinguishFire === "function") extinguishFire();

    // 4. 🍔 THE "BITE" LOGIC
    if (activeOrder) { 

        // --- 🚨 INSPECTOR REACTION ---
        if (activeOrder.type === 'inspector') {
            alert(`INSPECTOR: "DID YOU JUST EAT OFF THE PREP LINE?! That is a Class-A Health Code Violation! Cross-contamination! Unsanitary conditions!" 🤮📋`);
            
            let fine = Math.floor(Math.random() * 800) + 200;
            gameScore -= fine;
            if (typeof badReputation !== 'undefined') badReputation += 2; // 2 strikes for eating the food!
            
            alert(`You are fined $${fine} and received 2 strikes on your record! 💸📉`);
            
            const scoreVal = document.getElementById('score-value');
            if (scoreVal) scoreVal.innerText = gameScore;
            
            if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
            const tkt = document.getElementById('order-ticket');
            if (tkt) tkt.classList.add('hidden');
            
            activeOrder = null;
            if (typeof checkGeneralShutdown === "function") checkGeneralShutdown();
            
            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
            return; // Stops normal bite logic
        }

        // --- 🏃‍♂️ RIVAL REACTION (The Gluttony Expose) ---
        if (activeOrder.type === 'rival') {
            if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
            
            let eatRoll = Math.random();

            if (eatRoll < 0.33) {
                // Viral Social Media Damage
                alert(`RIVAL: "Ew! Are you eating out of your own grease trap?! I'm posting this to the Skinny Salads social feed right now! #Disgusting #BiggiesGluttons 📸🤢"`);
                let damage = Math.floor(Math.random() * 500) + 100;
                gameScore -= damage;
                
                // 🤫 SILENT STRIKES 
                if (typeof badReputation !== 'undefined') badReputation += 3; 
                if (typeof rivalStrikes !== 'undefined') rivalStrikes += 1;   
                
                alert(`The video goes viral! Skinny Salads fans leave terrible reviews! You lose $${damage}! 📉📱`);
            } else if (eatRoll < 0.66) {
                // Health hazard insult
                alert(`RIVAL: "Look at you, gorging on those saturated fats mid-shift! You're a walking heart attack! Skinny Salads staff only eat pure photosynthesis! 🌱😤"`);
                gameScore -= 50;
                
                // 🤫 SILENT STRIKES
                if (typeof badReputation !== 'undefined') badReputation += 1; 
                if (typeof rivalStrikes !== 'undefined') rivalStrikes += 1;   
                
                alert(`They storm out, deeply offended by your mastication. (-$50) 🏃‍♂️💨`);
            } else {
                // The smug walkout
                alert(`RIVAL: "I always knew Biggie's staff couldn't resist their own garbage. Enjoy your cholesterol, peasant! I'm leaving! 🍔🤮"`);
                
                // 🤫 SILENT STRIKES
                if (typeof rivalStrikes !== 'undefined') rivalStrikes += 1; 
            }

            const scoreVal = document.getElementById('score-value');
            if (scoreVal) scoreVal.innerText = gameScore;

            const tkt = document.getElementById('order-ticket');
            if (tkt) tkt.classList.add('hidden');

            activeOrder = null;
            
            // 🚨 RUN SHUTDOWN CHECKS SILENTLY
            if (typeof checkGeneralShutdown === "function") checkGeneralShutdown();
            if (typeof checkRivalShutdown === "function") checkRivalShutdown();

            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
            return;
        }

        // --- 🍔 REGULAR CUSTOMER LOGIC ---
        // 50/50 Chance for a pay dock or the customer walking out
        if (Math.random() > 0.5) { 
            gameScore -= 10; 
            const scoreVal = document.getElementById('score-value');
            if (scoreVal) scoreVal.innerText = gameScore; 
            
            alert("HEY! Did you just take a bite of my burger?! That's gross! I'm docking your pay! (-$10) 😡"); 
        } else { 
            // Customer leaves in disgust
            if (typeof orderInterval !== 'undefined') clearInterval(orderInterval); 
            
            const tkt = document.getElementById('order-ticket');
            if (tkt) tkt.classList.add('hidden'); 
            
            activeOrder = null; 
            alert("Wait... are you eating the ingredients?! I'm not eating at this dump! I'M LEAVING! 🏃‍♂️💨"); 
            
            // Bring in a new customer after they walk out
            setTimeout(() => {
                if (typeof startOrderGame === "function") startOrderGame();
            }, 1500);
        } 
    } 
    // 5. 🤖 NO CUSTOMER? ENJOY THE DATA!
    else { 
        const jokes = [
            "Chomp chomp! Tastes like pure data!", 
            "Burp... Excuse me!", 
            "10/10. Would stack again.", 
            "Delicious!", 
            "My compliments to the digital chef! 👨‍🍳"
        ]; 
        alert(jokes[Math.floor(Math.random() * jokes.length)]); 
    }
};

window.throwAway = function() { cleanPlate(); extinguishFire(); alert("Right in the garbage. What a waste of good pixels! 🗑️"); };
window.saveGallery = function() { const dataURL = renderer.domElement.toDataURL('image/png'); const link = document.createElement('a'); link.download = 'My_Biggie_Burger.png'; link.href = dataURL; link.click(); };

window.saveGame = function() { try { localStorage.setItem('biggieSave', JSON.stringify({ score: gameScore, bg: currentBgImage ? currentBgImage.src : null, floor: currentFloorImg ? currentFloorImg.src : null, light: document.getElementById('lighting-theme').value, pix: document.getElementById('bg-quality').value })); alert("Saved! 💾"); } catch (e) { alert("Images too big to save!"); } };
window.loadGame = function() { const s = localStorage.getItem('biggieSave'); if (s) { const g = JSON.parse(s); gameScore = g.score || 0; document.getElementById('score-value').innerText = gameScore; if (g.light) { document.getElementById('lighting-theme').value = g.light; document.getElementById('lighting-theme').dispatchEvent(new Event('change')); } if (g.pix) document.getElementById('bg-quality').value = g.pix; if (g.bg) { currentBgImage = new Image(); currentBgImage.onload = applyPixelation; currentBgImage.src = g.bg; } if (g.floor) { currentFloorImg = new Image(); currentFloorImg.onload = applyPixelation; currentFloorImg.src = g.floor; } alert("Loaded! 🍔"); } else { alert("No save found!"); } };

function animate() {
  requestAnimationFrame(animate);
  if (autoRotate && burgerGroup) burgerGroup.rotation.y += 0.005;
  
  burgerGroup.children.forEach(child => {
    if (child.isGroup) {
      child.children.forEach(glob => {
         if (isZeroGravity && glob.userData && glob.userData.isIngredient) { glob.position.y += 0.02; glob.position.x += (Math.random() - 0.5) * 0.01; glob.position.z += (Math.random() - 0.5) * 0.01;
         } else if (glob.userData && glob.userData.isBouncing) { glob.userData.velocity -= 0.015; glob.position.y += glob.userData.velocity; if (glob.position.y <= glob.userData.targetY) { glob.position.y = glob.userData.targetY; glob.userData.velocity *= -0.4; if (Math.abs(glob.userData.velocity) < 0.02) { glob.userData.isBouncing = false; glob.position.y = glob.userData.targetY; } } }
      });
    } else if (child.userData && child.userData.isIngredient) {
      if (isZeroGravity) { child.position.y += 0.02; child.position.x += (Math.random() - 0.5) * 0.01; child.position.z += (Math.random() - 0.5) * 0.01; child.rotation.x += 0.005; child.rotation.z += 0.005;
      } else if (child.userData.isBouncing) { child.userData.velocity -= 0.015; child.position.y += child.userData.velocity; if (child.position.y <= child.userData.targetY) { child.position.y = child.userData.targetY; child.userData.velocity *= -0.5; if (Math.abs(child.userData.velocity) < 0.02) { child.userData.isBouncing = false; child.position.y = child.userData.targetY; } } }
    }
  });

  steamParticles.forEach(steam => { steam.position.y += steam.userData.speed; steam.position.x += Math.sin(Date.now() * steam.userData.wobbleSpeed + steam.userData.wobbleOffset) * 0.02; steam.material.opacity = 1 - ((steam.position.y - (currentHeight + 1)) / 5); if (steam.position.y > currentHeight + 6 || steam.material.opacity <= 0) { steam.position.y = currentHeight + 0.5; steam.position.x = (Math.random() - 0.5) * 3; steam.material.opacity = 0.5; } });

  if (isOnFire) { fireParticles.forEach(flame => { flame.position.y += flame.userData.speed; flame.position.x += Math.sin(Date.now() * 0.01 + flame.userData.wobble) * 0.02; flame.scale.setScalar(Math.max(0, 1 - ((flame.position.y - currentHeight) / 5))); if (flame.position.y > currentHeight + 6 || flame.scale.x <= 0) { flame.position.y = currentHeight + Math.random(); flame.scale.setScalar(1); flame.material.color.setHex(Math.random() > 0.5 ? 0xff4500 : 0xffa500); } }); }

  foodCrumbs.forEach((crumb, index) => { crumb.position.x += crumb.userData.vx; crumb.position.y += crumb.userData.vy; crumb.position.z += crumb.userData.vz; crumb.rotation.x += crumb.userData.rot; crumb.rotation.y += crumb.userData.rot; crumb.userData.vy -= 0.015; if (crumb.position.y < -2) { scene.remove(crumb); foodCrumbs.splice(index, 1); } });
  if (controls) controls.update(); renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); });

window.addFry = function(size) {
  let boxScale = size === 'small' ? 1.5 : (size === 'medium' ? 2 : 2.5);
  const geo = new THREE.BoxGeometry(boxScale, boxScale, boxScale * 0.5);
  const mat = new THREE.MeshPhongMaterial({ color: 0xf1c40f });
  const mesh = new THREE.Mesh(geo, mat);
  const targetY = currentHeight + (boxScale / 2);
  mesh.position.set((Math.random()-0.5)*2, targetY + 5, (Math.random()-0.5)*2);
  mesh.rotation.y = Math.random() * Math.PI;
  mesh.userData = { targetY, velocity: 0, isBouncing: true, heightAdded: boxScale, isIngredient: true, type: `fries_${size}` };
  currentHeight += boxScale;
  burgerGroup.add(mesh);
};

window.addDrink = function() {
  const flavorKey = document.getElementById('drink-flavor').value;
  if (premiumDrinks[flavorKey] !== undefined) {
    if (premiumDrinks[flavorKey] <= 0) { alert(`Out of ${ingredientDictionary[flavorKey]}! Use the Vending Machine!`); return; }
    premiumDrinks[flavorKey]--; 
    document.getElementById(`opt_${flavorKey}`).innerText = `${ingredientDictionary[flavorKey].split(' ')[0]} ${ingredientDictionary[flavorKey].split(' ')[1]} (${premiumDrinks[flavorKey]})`;
  }

  let color = 0xffffff;
  if (flavorKey.includes('orange') || flavorKey.includes('mango')) color = 0xffa500;
  else if (flavorKey.includes('strawberry') || flavorKey.includes('drp')) color = 0xe74c3c;
  else if (flavorKey.includes('lime') || flavorKey.includes('sprite') || flavorKey.includes('apple')) color = 0x2ecc71;
  else if (flavorKey.includes('coke')) color = 0x3e2723;
  else if (flavorKey.includes('pineapple')) color = 0xf1c40f;
  else if (flavorKey.includes('raspberry')) color = 0x3498db;
  else if (flavorKey.includes('blackberry') || flavorKey.includes('grape_')) color = 0x8e44ad;
  else if (flavorKey.includes('grapefruit') || flavorKey.includes('peach')) color = 0xff69b4;
  else if (flavorKey.includes('black_cherry')) color = 0x2c3e50;
  else if (flavorKey.includes('lychee')) color = 0xfdf5e6;

  const height = flavorKey.includes('shake') || flavorKey.includes('float') ? 2.5 : 1.8;
  const geo = new THREE.CylinderGeometry(0.8, 0.6, height, 16);
  const mat = new THREE.MeshPhongMaterial({ color: color, shininess: 80 });
  const mesh = new THREE.Mesh(geo, mat);
  const targetY = currentHeight + (height / 2);
  mesh.position.set((Math.random()-0.5)*3, targetY + 5, (Math.random()-0.5)*3);
  mesh.rotation.z = (Math.random() - 0.5) * 0.2; 
  mesh.userData = { targetY, velocity: 0, isBouncing: true, heightAdded: height, isIngredient: true, type: flavorKey };
  currentHeight += height;
  burgerGroup.add(mesh);
};

window.useVendingMachine = function() {
  if (gameScore < 15) { alert("You need $15! 🎰🦶"); return; }
  gameScore -= 15;
  document.getElementById('score-value').innerText = gameScore;
  if (Math.random() < 0.6) {
    const keys = Object.keys(premiumDrinks);
    const won = keys[Math.floor(Math.random() * keys.length)];
    const amt = Math.floor(Math.random() * 3) + 1;
    premiumDrinks[won] += amt;
    document.getElementById(`opt_${won}`).innerText = `${ingredientDictionary[won].split(' ')[0]} ${ingredientDictionary[won].split(' ')[1]} (${premiumDrinks[won]})`;
    alert(`🎰 Dispensed ${amt}x ${ingredientDictionary[won]}!`);
  } else {
    alert("🎰 Chunk-clunk! Vending machine dispensed a surprise side!");
    addFry('small');
  }
};

// --- 1. GLOBAL STATE (THE BRAIN) ---
window.simoneDrainTimer = null;
window.preDoomMoney = 0;
window.isSimoneDraining = false;

// --- THE IDENTITY REVEAL (ASK NAME BUTTON) ---
window.askVIPName = function() {
    if (!activeOrder) return;
    
    const tkt = document.getElementById('order-ticket');
    const header = document.getElementById('customer-type-header');

    // ✅ Safety check: Ensure the memory object exists
    window.knownVIPs = window.knownVIPs || {}; 
  // --- 📦 VESPER IDENTITY CHECK ---
if (activeOrder && activeOrder.vipId === 'vesper') {
    alert("His bug eyes look at you, completely dilated with pure panic as he constantly glances back toward the entrance.");
    alert(`VESPER: "Just give me the food fast, man! (ﾟДﾟ;) I've got three drops to make across town, a tail on my six, and my engine is still idling in the red zone!"`);
    
    // 🎨 THE COURIER UPGRADE: The ticket transforms after you find out who he is!
    const ticketElement = document.getElementById('order-ticket');
    if (ticketElement) {
        ticketElement.style.background = "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)";
        ticketElement.style.color = "#00f7ff";
        ticketElement.style.border = "3px dashed #00f7ff";
        ticketElement.style.boxShadow = "0 0 15px rgba(0, 247, 255, 0.4)";
    }
    return;
}
    // --- BROOKLYN LOGIC ---
    if (activeOrder.vipId === 'brooklyn') {
        if (knownVIPs.brooklyn) {
            alert("BROOKLYN: 'I already told you! Shh! Don't let the tall guy in the trench coat hear you!' 🤫");
            if (tkt) tkt.style.background = "linear-gradient(135deg, #ff9a9e, #fecfef)";
            if (header) header.innerHTML = "✨ Pop Star";
        } else {
            let isSpillingSecrets = (Math.random() < 0.25); // Increased for testing, adjust lower if needed!
            
            if (isSpillingSecrets) {
                alert("MP3: 'Oh! I'm Brook— wait, no, I'm totally just a normal girl who loves stickers! Please don't tell anyone I'm here, just make it perfect and I'll tip double!' 😳✨");
                window.knownVIPs.brooklyn = true; 
                
                if (tkt) tkt.style.background = "linear-gradient(135deg, #ff9a9e, #fecfef)";
                if (header) header.innerHTML = "✨ Pop Star";
            } else {
                activeOrder.askCount = (activeOrder.askCount || 0) + 1;

                if (activeOrder.askCount === 1) {
                    alert("MP3: 'Just a hungry girl looking for the cutest burger in town! Don't forget my sticker!' 💅");
                } else if (activeOrder.askCount === 2) {
                    alert("MP3: 'Um... I'm just a normal customer? Why do you keep asking?' 😅");
                } else if (activeOrder.askCount === 3) {
                    alert("MP3: 'Seriously, if MP1 catches me talking to you, I'm going to be in so much trouble. Just make the burger!' 😰");
                } else {
                    alert("MP3: *She pulls her sunglasses down over her face and aggressively texts on her phone, pretending she can't hear you.* 🕶️📱");
                }
            }
        }
    }

    // --- SIMONE LOGIC ---
    if (activeOrder.vipId === 'simone') {
        if (knownVIPs.simone) {
            alert("SIMONE: 'Excuse me? We literally had a breakthrough moment last time! I am Simone! Do I need to wear a name tag, or is your memory as processed as your cheese?!' 🙄");
            if (tkt) tkt.style.background = "linear-gradient(135deg, #ffd700, #d4af37)";
            if (header) header.innerText = "🥗 Skinny Salad's Spokesperson";
        } else {
            alert("VIP: 'I do not speak to amateur line cooks until my order is flawlessly executed. Less talking, more flipping.' 🤫");
        }
    }
  
    // --- MP2 LOGIC ---
    if (activeOrder.vipId === 'mp2') {
        if (activeOrder.traumaLevel && activeOrder.traumaLevel > 0) {
            if (activeOrder.traumaLevel === 3) {
                alert("MP2: 'I know the house rules... I have to order meat. Just bury the patty in lettuce. So much lettuce that I can't see what I'm eating. Please.' 🥬😟");
            } else if (activeOrder.traumaLevel === 2) {
                alert("MP2: 'I saw a cow on the drive here. I had to pull over. I'll take a normal burger, but I'm eating it with my eyes closed.' 🐄😰");
            } else if (activeOrder.traumaLevel === 1) {
                alert("MP2: 'I'm starting to hear the music again. Just the intro though. Keep it cooked.' 🎵🥩");
            }

            if (tkt) {
                tkt.style.background = "linear-gradient(135deg, #7f8c8d, #bdc3c7)";
                tkt.style.color = "#000000";
            }
            if (header) header.innerHTML = "👻 The Traumatized Perfectionist";

        } else {
            if (knownVIPs.mp2) {
                const returnQuotes = [
                    "MP2: *[The familiar, overwhelming scent of heavy cologne returns]* 'Why do you keep leaning over the counter like that? I'm 27... It's actually really exhausting having to prove it every time. Just look at the gold chain. It's MP2. Let's just get the food perfect, please.' 💎😔",
                    "MP2: *[He sighs, adjusting his teal high-tops defensively]* 'We've done this. I know I'm not the tallest guy in the room, but you don't need to squint... it makes me feel invisible. It's MP2. Let's just skip the pleasantries and focus on the culinary arts.' 🍔😔",
                    "MP2: 'Are you doing this on purpose? Is MP3 putting you up to this? If MP1 told you to pretend I'm invisible because of my stature... that's just cruel. Look, it's MP2. Just get the order right, I just want to eat in peace.' 🕵️‍♂️🥺"
                ];
                let quote = returnQuotes[Math.floor(Math.random() * returnQuotes.length)];
                alert(quote);
                
                if (tkt) {
                    tkt.style.background = "linear-gradient(135deg, #c0392b, #f39c12)";
                    tkt.style.color = "#ffffff";
                }
                if (header) header.innerHTML = "💎 The Complex Perfectionist";
                
            } else {
                const firstQuotes = [
                    "VIP: *[A wave of heavy, expensive cologne hits you]* 'Are you asking my name for an autograph? Look, if MP1 sent you to check up on me, tell him I'm fine... even if I'm not. I'm MP2. Let's just pretend this didn't happen and focus on the food.' 🤫😔",
                    "VIP: 'You're looking right at me and asking my name? Does this gold chain look like costume jewelry? MP3 said this place was discreet... but maybe I really am just forgettable. Whatever. I'm MP2. Let's just move past this, I'm starving.' 💎😞",
                    "VIP: *[The scent of intense perfume fills the air]* 'Excuse me? A kid's meal? Do I look like a child to you? I bought these teal high-tops just so people would stop doing this... it never works. I'm MP2. Just read the ticket and forget I said anything.' 👟🥺"
                ];
                let quote = firstQuotes[Math.floor(Math.random() * firstQuotes.length)];
                alert(quote);
                
                knownVIPs.mp2 = true; 
            }
        }

        console.log("🔍 Checking MP1 Insult Flag:", window.mp1InsultPending);
            
        if (window.mp1InsultPending) {
            console.log("✅ Flag is TRUE! Revealing the button now!");
            const insultBtn = document.getElementById('insult-mp2-btn');
            if (insultBtn) {
                insultBtn.classList.remove('hidden'); 
                insultBtn.style.display = 'block'; 
            } else {
                console.log("❌ ERROR: The button is missing from the HTML!");
            }
        }
    }
// ==========================================
// 👮‍♂️ VIP NAME CHECK: MERCED
// ==========================================
if (activeOrder && activeOrder.vipId === 'merced') {
    window.knownVIPs = window.knownVIPs || {};
    
    // 🎲 50/50 Title Roll
    let mercedTitleRoll = Math.random() < 0.50 ? "👮‍♂️ The District Enforcer" : "🚨 Officer Merced";

    if (window.knownVIPs.merced) {
        const returnQuotes = [
            "MERCED: 'We've already established my identity. Officer Merced. Stop stalling and assemble the order, unless you have something you're trying to hide.' 📝🤨",
            "MERCED: 'Are you trying to filibuster a routine inspection? It's Merced. Get back to the grill before I write you up for loitering behind your own counter.' 🚓😒"
        ];
        alert(returnQuotes[Math.floor(Math.random() * returnQuotes.length)]);
    } else {
        alert(`MERCED: *He flips open a leather wallet, flashing a gleaming silver badge.* \n\n"I'm Officer Merced, district culinary enforcement. I'm tracking a local syndicate—keep an eye out for men in tailored black trench coats. Keep your nose clean, follow the ticket exactly, and we won't have a problem." 👮‍♂️💼`);
        window.knownVIPs.merced = true;
    }

    if (header) header.innerHTML = mercedTitleRoll;
    if (document.getElementById('customer-header')) {
        document.getElementById('customer-header').innerText = mercedTitleRoll;
    }

    // 🎨 Midnight Blue / Steel Police Gradient
    const tkt = document.getElementById('order-ticket');
    if (tkt) {
        tkt.style.background = "linear-gradient(135deg, #1a252f, #34495e)"; 
        tkt.style.color = "#ecf0f1";
        tkt.style.border = "2px solid #000000";
        tkt.style.boxShadow = "0px 0px 15px rgba(41, 128, 185, 0.6)"; // Faint blue siren glow
    }
    return;
}
// ==========================================
// 🐋 VIP NAME CHECK: BIG FELIZ
// ==========================================
if (activeOrder && activeOrder.vipId === 'big_feliz') {
    
    // 😰 The universal message shared with any other Biggie
    alert("'Oh no, not her again...'");

    // 🤬 The 5-Alert Angry Humanities Lecture begins
    alert("BIG FELIZ: 'Excuse me?! Did you just ask for my name? Is your memory retention truly that abysmal, or are you actively trying to fail this rotation?!'");
    alert("BIG FELIZ: 'Look at my streaming tripod! Look at this ring light! I am live-streaming to thousands of students right now, and my own corporate asset doesn't recognize me?!'");
    alert("BIG FELIZ: 'Back at St. Brigid, asking a question this completely redundant would earn you an automatic week of silent detention! You don't ask the instructor's name—you read the syllabus!'");
    alert("BIG FELIZ: 'I have a whole documentary titled after me! I am the absolute cornerstone of this entire district's culinary humanities curriculum!'");
    alert("BIG FELIZ: 'Settle down in the chat, class... yes, the worker is being incredibly disrespectful today. Fine! For the record—and for the stream—I am Big Feliz! Now fix your posture and build my stack!'");

    // 🎲 50/50 Chance to determine what the terrified player writes on the header
    let titleRoll = Math.random() < 0.50 ? "🐋 Food Teacher" : "🐋 The Root of All Curses";

    // 🎨 Her updated perfectly balanced purple ticket styling (semi-saturated plum)
    const tkt = document.getElementById('order-ticket');
    if (tkt) {
        tkt.style.background = "linear-gradient(135deg, #66468c, #805fa6)"; // Balanced plum/grape gradient
        tkt.style.color = "#ffffff";
        tkt.style.border = "2px solid #4d326b";
        tkt.style.boxShadow = "0px 0px 15px rgba(102, 70, 140, 0.6)";
    }
    
    // Updates the game headers to the newly chosen title
    if (header) header.innerHTML = titleRoll;
    if (document.getElementById('customer-header')) {
        document.getElementById('customer-header').innerText = titleRoll;
    }
    return;
}

// ==========================================
// 👑 VIP NAME CHECK: VIR
// ==========================================
if (activeOrder && activeOrder.vipId === 'vir') {
    window.knownVIPs = window.knownVIPs || {};
    // 🎲 Choose randomly from an array of titles!
const virTitles = [
    "✨ Ruler of Skinny Heavens", 
    "🎤 Holy Land Vocalist",
    "🪽🎵 Lover Boy" // Just type your new title right here!
];
let virTitleRoll = virTitles[Math.floor(Math.random() * virTitles.length)];

    if (window.knownVIPs.vir) {
        // Returning dialogue options
        const returnQuotes = [
            "VIR: 'Bro, why are you asking me this again? I literally rule the Holy Land and sing better than anyone in your entire district. It's Vir. Let's just focus on getting these leaves on a bun before I pass out from grease inhalation.' 👑🙄",
            "VIR: 'Are you serious right now? Look at the outfit. I don't do grease, I don't do standard menus, and I don't do repetitive questions. It's Vir. Put the order through.' 🥗💅"
        ];
        alert(returnQuotes[Math.floor(Math.random() * returnQuotes.length)]);
    } else {
        // First time introduction dialogue sequence
        alert(`VIR: 'I am Vir, absolute ruler of the Holy Land—aka Skinny Heavens—and easily the best singer you'll ever meet. Your garbage grease-trap competitor, Skinny Salads, actually understands true elegance. I expect this to look flawless.'`);
        alert(`(If you know him, then you do... he literally asked to be in the game!)`);
        window.knownVIPs.vir = true;
    }

    // Apply the 50/50 title update to the game interface
    if (header) header.innerHTML = virTitleRoll;
    if (document.getElementById('customer-header')) {
        document.getElementById('customer-header').innerText = virTitleRoll;
    }

    // Ethereal Blue/Slate gradient styling updates instantly
    const tkt = document.getElementById('order-ticket');
    if (tkt) {
        tkt.style.background = "linear-gradient(135deg, #2c3e50, #2980b9)"; 
        tkt.style.color = "#ffffff";
        tkt.style.border = "2px solid #1a252f";
        tkt.style.boxShadow = "0px 0px 15px rgba(41, 128, 185, 0.5)";
    }
    return;
}
    // --- 👁️ MP1 LOGIC (THE SILKY-MANED CHARMING MIND) ---
    if (activeOrder.vipId === 'mp1') {
        // Apply his sleek cyber-noir ticket styling immediately
        if (tkt) {
            tkt.style.background = "#111111";
            tkt.style.color = "#bdc3c7";
            tkt.style.borderLeft = "5px solid #2ecc71";
            tkt.style.boxShadow = "0px 0px 15px #2ecc71";
        }
        if (header) {
            header.innerHTML = window.mp1State === "fat_owner" 
                ? "🐋 The Heavy Investor (MP1)" 
                : "👁️ The Silky-Maned Model (MP1)";
        }

        // Generate context-aware commentary
        let specialNotes = "";

        // Check if Brooklyn leaked her real name to you
        if (window.knownVIPs.brooklyn) {
            specialNotes += `\n\n"By the way... Brooklyn slipped up and let you hear her real name, didn't she? That girl is reckless. I cherish her like a sister, but she needs to learn to keep her mouth shut before she brings unwanted attention to our evening drives."`;
        }

        // Check if the player delivered the joke insult to MP2
        if (window.mp1InsultDelivered) {
            specialNotes += `\n\n"Also, I can't believe you actually called MP2 AMAZING and INTELLIGENT right to his face! *He lets out a smooth, genuinely amused laugh.* I said that completely as a joke, but you actually had the nerve to execute it. Absolute courage. I respect that."`;
        }

        // Check if the scoreboard is crashing in debt
        if (typeof gameScore !== 'undefined' && gameScore < 0) {
            specialNotes += `\n\n"I was reviewing your business scoreboard just now. Falling deeply into negative balances, are we? Getting sued constantly must be exhausting for a common line cook. Let's see how well you serve me tonight... perhaps I will alter those numbers for you."`;
        }

        if (window.knownVIPs.mp1) {
            const returnQuotes = [
                `"Good evening again. You look flustered. Take a breath and focus entirely on the culinary task. I am remarkably simple to please—just don't skimp on my pickles." 👁️`,
                `"Back again. Your work here is highly amusing, but let's keep things professional. Make it right, and your financial situation lives to see another shift." 🕶️`
            ];
            let quote = returnQuotes[Math.floor(Math.random() * returnQuotes.length)];
            alert(`MP1: ${quote}${specialNotes}`);
        } else {
            alert(`MP1: *A remarkably tall man in a tailored dark trench coat steps forward, brushing a strand of silky, spiky black hair out of his eyes. His left eye is a cold, brilliant silver; his right resembles deep coca-cola catching the light.* \n\n"Good evening. No need to look so nervous. I am simply a man with a highly particular appetite. Let's begin on good terms: I am MP1. Take care of my order, and I can take care of your financial burdens." ✨${specialNotes}`);
            window.knownVIPs.mp1 = true;
        }
    }
};

// --- 3. TRIGGER DOOM (SABOTAGE & CHAOS) ---
window.triggerSimoneDoom = function(context) {
    let msg = "SIMONE: 'You just made a huge mistake.' 👁️";
    let isHostileShutdown = false; // 🚨 THE FIX IS BACK: Forceful shutdown tracker

    if (context === 'sweep') {
        msg = "SIMONE: 'Are you trying to SWEEP me away?! Skinny Salads is forever!' 🧹👁️";
    } else if (context === 'thrown') {
        msg = "SIMONE: 'THIS IS A REALLY INAPPROPRIATE ORDER! SHUT DOWN THE WHOLE PLACE!' 🤬💥";
        isHostileShutdown = true; // 100% shutdown if thrown
    } else if (context === 'fire') {
        msg = "SIMONE: 'You really need a therapist.' 😧🔥";
    } else if (context === 'eat') {
        msg = "SIMONE: 'I want a refund. You are disgusting.' 🤢";
    } else if (context === 'float') {
        msg = "SIMONE: 'I thought your burgers were made out of cows not birds...' 🦅🍔";
    }

    // Show immediate reaction
    alert(msg);
    if (typeof cleanPlate === "function") cleanPlate();

    // --- 📉 THE SWEEP PENALTY (LAWSUIT DRAIN) ---
    if (context === 'sweep') {
        if (Math.random() < 0.20) {
            isHostileShutdown = true; // 20% chance the sweep just ruins you immediately
        } else {
            alert("LAWSUIT PENDING! Simone's lawyers are draining your account until you finish her order! 📉💸");
            window.preDoomMoney = gameScore;
            window.isSimoneDraining = true;

            // Start the evil lawyer drain!
            if (window.simoneDrainTimer) clearInterval(window.simoneDrainTimer);
            window.simoneDrainTimer = setInterval(() => {
                gameScore -= 15;
                const scoreEl = document.getElementById('score-value');
                if (scoreEl) scoreEl.innerText = gameScore;
            }, 1000);
            return; // Stop here so the game continues while the money drains
        }
    } 
    // --- 💥 INSTANT PUNISHMENT BRANCH (EAT/FIRE/FLOAT) ---
    else {
        if (!isHostileShutdown && Math.random() < 0.5) {
            isHostileShutdown = true; // 50% chance to shut down for other offenses
        }

        // If she doesn't shut you down, she just fines you into oblivion
        if (!isHostileShutdown) {
            const fine = Math.floor(Math.random() * 500000) + 100000;
            gameScore -= fine;
            alert(`Her lawyers don't miss. You are sued for $${fine}! 📉💀`);
            const scoreEl = document.getElementById('score-value');
            if (scoreEl) scoreEl.innerText = gameScore;
            
            // Clean up and move on
            activeOrder = null;
            if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
            const tkt = document.getElementById('order-ticket');
            if (tkt) tkt.classList.add('hidden');
            
            setTimeout(() => { 
                if (typeof startOrderGame === "function") startOrderGame(); 
            }, 1500);
        }
    }

    // --- 🚨 EXECUTE HOSTILE SHUTDOWN ---
    if (isHostileShutdown) {
        alert("🚨 CORPORATE SABOTAGE 🚨\n\nSimone calls the Board. Within minutes, Skinny Salads corporate agents descend upon Biggie's Burgers, seize your assets, and board up the windows. YOU ARE SHUT DOWN! 📉🚪");
        if (typeof executeShutdown === "function") executeShutdown(); // Bypasses the voluntary bankruptcy menu!
    }
};

window.triggerSimoneFailure = function(isBossFightBoss) {
    // 1. Give the player 2 strikes and apply the $100 penalty
    if (typeof rivalStrikes !== 'undefined') {
        rivalStrikes += 2;
    }
    gameScore -= 100; 
    
    // Update the visual score right away
    const scoreVal = document.getElementById('score-value');
    if (scoreVal) scoreVal.innerText = gameScore;

    // 2. THE SURPRISE FAILURE MESSAGE (Counter Removed)
    alert(`SIMONE: "I'm really disappointed..."\n\nYou lost $100 and gained rival strikes! 📉🥗`);

    // 3. CHECK FOR THE GAME OVER
    if (rivalStrikes >= 5) {
        setTimeout(() => {
            const simoneScenarios = [
                "📸 CANCELLED BY SIMONE 📸\nSimone live-streamed your greasy failure to 50 million Skinny Salads followers. You've been completely canceled, bankrupted, and legally barred from ever holding a spatula again!",
                "💅 HOSTILE TAKEOVER 💅\nSimone didn't just shut you down—she bought your trademark just to legally destroy it! You've been fired, replaced by an iPad, and the building has been rebranded to 'Skinny Simone's Kale & Quinoa'.",
                "🧹 DUST TO DUST 🧹\nSimone bought your restaurant's debt, foreclosed the building, and personally swept the keys into the trash. Biggies Burgers is history.",
                "⚖️ THE FINAL LAWSUIT ⚖️\nSimone’s lawyers successfully classified your burgers as a biohazard. The CDC seized the restaurant and Simone built a flagship Skinny Salads over the blast zone.",
                "🧘 THE WELLNESS RETREAT 🧘\nSimone's private security team dragged you away to a mandatory Skinny Salads 'Wellness Retreat'. You are forced to eat unseasoned lettuce for the rest of your life.",
                "🚁 THE GLASS DOME 🚁\nSimone convinced the city to drop a giant, soundproof glass dome over Biggies Burgers so nobody has to smell the grease anymore. You are permanently trapped!",
                "📉 STOCKS PLUMMET 📉\nSimone shorted your burger stock! Within minutes, the financial ruin is so absolute that you have to sell the deep fryers just to afford bus fare home.",
                "🥦 THE GREEN ASCENSION 🥦\nSimone declared her latest macro-bowl a divine revelation and herself the 'High Priestess of Wellness'. Your burger joint was condemned as a temple of sin, demolished, and replaced by a crystal-healing meditation fountain.",
                "🥑 AVOCADO ABYSS 🥑\nSimone bought the entire global supply of avocados and used the profits to forcefully buy out your lease. You now work in her underground bunker, manually pitting avocados to pay off your debt.",
                "🏃‍♀️ THE HAMSTER WHEEL 🏃‍♀️\nTo pay off the damages Simone sued you for, you were forced to run on a giant bamboo treadmill that powers the smoothie blenders at the new Skinny Salads mega-store."
            ];

            // Show the random bad ending
            alert(simoneScenarios[Math.floor(Math.random() * simoneScenarios.length)]);
            
            // Final Shutdown trigger
            if (typeof executeShutdown === "function") {
                executeShutdown(); 
            } else if (typeof voluntaryShutdown === "function") {
                voluntaryShutdown();
            } else {
                location.reload(); 
            }
        }, 100);
        
    } else {
        // If they survive (under 5 strikes), clean up and restart for the next customer
        if (typeof cleanPlate === "function") cleanPlate(); 
        if (typeof startOrderGame === "function") startOrderGame();
    }
};

// --- 4. ORDER RESOLUTION (THE SUCCESS/REVEAL FLOW) ---
window.resolveSimoneOrder = function(isCorrectBurger) {
    // Stop the drain immediately
    if (window.simoneDrainTimer) clearInterval(window.simoneDrainTimer);
    
    if (isCorrectBurger) {
        // PERMANENT REVEAL LOGIC
        if (typeof knownVIPs !== 'undefined' && !knownVIPs.simone) {
            alert("SIMONE: '...Fine. It's actually edible. I am Simone, Lead Spokesperson for Skinny Salads. Don't think this changes anything. But... I will be back.' 💅✨");
            knownVIPs.simone = true;
            gameScore += 100;
        } else if (window.isSimoneDraining) {
            // SABOTAGE RESOLUTION
            if (Math.random() < 0.70) {
                alert("SIMONE: 'Fine. The burger is acceptable. My lawyers will release your funds.' 🙄");
                gameScore = window.preDoomMoney; 
            } else {
                alert("SIMONE: 'Acceptable. But I'm keeping the legal fees.' 💅");
            }
        } else {
            alert("SIMONE: 'Acceptable. Try not to let the grease get on my shoes next time.' 💅");
            gameScore += 100;
        }
    } else {
        // FAILURE LOGIC
        if (window.isSimoneDraining) {
            alert("SIMONE: 'You made me wait AND you messed up?! BIGGIES BURGERS IS FINISHED!' 🤬📉");
            gameScore = -9999;
            if (typeof voluntaryShutdown === "function") voluntaryShutdown(); 
        } else {
            if (typeof triggerSimoneFailure === "function") triggerSimoneFailure(false);
        }
    }

    // UI Refresh
    const scoreEl = document.getElementById('score-value');
    if (scoreEl) scoreEl.innerText = gameScore;
    window.isSimoneDraining = false;
};

// --- ✨ BROOKLYN REACTIONS (BONUS FEATURES) ✨ ---
window.triggerBrooklynReaction = function(context) {
    let speaker = (typeof knownVIPs !== 'undefined' && knownVIPs.brooklyn) ? "BROOKLYN" : "VIP";

    if (context === 'float') {
        alert(`${speaker}: "Woah! ✨ It’s floating! Is this part of the secret menu magic? Don't worry, my lips are sealed! 🤫"`);
    } 
    else if (context === 'fire') {
        alert(`${speaker}: "Ahhh! 🔥 Fire! I can't be seen in a place that's burning down—my insurance won't cover the scandal, if the smoke alarms go off my security detail is going to storm the kitchen!! I'm out of here! 😱💨"`);
        
        // Reset the kitchen
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval); 
        const tkt = document.getElementById('order-ticket');
        if (tkt) tkt.classList.add('hidden');
        
        activeOrder = null;
        if (typeof cleanPlate === "function") cleanPlate();
        if (typeof extinguishFire === "function") extinguishFire();
        
        setTimeout(() => {
            if (typeof startOrderGame === "function") startOrderGame();
        }, 1500);
    } 
    else if (context === 'thrown') {
        alert(`${speaker}: "Hey! 😠 You can't just throw things at me! Do you know how long my hair and makeup took today?! ...Wait, I mean, I'm just a normal girl, please don't look at me! 🫣"`);
        
        if (typeof cleanPlate === "function") cleanPlate();
        // Reset order and start next game
        activeOrder = null;
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
        startOrderGame(); 
    } 
    else if (context === 'eat') {
        if (Math.random() < 0.5) {
            alert(`${speaker}: "Did you... just bite that? 👁️👄👁️ Look, I'm starving and I NEED that sticker. Just... clean the plate and remake it. Please. And don't tell anyone I'm here!" 🤫🍔`);
            if (typeof cleanPlate === "function") cleanPlate(); 
        } else {
            alert(`${speaker}: "Ew... you bit it?! My vibe is completely ruined. I'm leaving! And I'm telling the tall guy in the trench coat!" 🏃‍♀️💨`);
            if (typeof cleanPlate === "function") cleanPlate();
            activeOrder = null;
            if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
            startOrderGame();
        }
    }
}; // The TRUE end of the function!
// --- 💎 MP2 REACTIONS (BONUS FEATURES & ACTIONS) 💎 ---
window.triggerMP2Reaction = function(context) {
    let speaker = "MP2";

    if (context === 'float') {
        const mp2FloatQuotes = [
            `${speaker}: "Is this a burger or a satellite? I came here for a meal, not a physics demonstration. Please, put it down." 🍔🛸`,
            `${speaker}: "Great. Now I have to jump to eat? Do you have any idea how hard it is to look cool while leaping for a bun?" 👟💢`,
            `${speaker}: "MP1 told me this place was 'grounded.' Clearly, he was lying. Can we bring the food back to Earth, please?" 🌎😔`
        ];
        alert(mp2FloatQuotes[Math.floor(Math.random() * mp2FloatQuotes.length)]);
    } 
    else if (context === 'fire') {
        // Marks the burger as char-grilled for his serve logic!
        if (activeOrder) activeOrder.isBurnt = true; 
        alert(`${speaker}: *He peers over his sunglasses, intrigued.* "Hmmm... wow! That technique is quite avant-garde. I like it." 🔥😎`);
    } 
    else if (context === 'giant') {
        // Ready for when you build the giant button!
        alert(`${speaker}: *He stares at the massive burger, then looks down at his teal high-tops.* "Are you making fun of me? Is this a height joke? I'm 27! I don't need a novelty-sized meal!" 🍔📉`);
        
        gameScore -= 500;
        const scoreEl = document.getElementById('score-value');
        if (scoreEl) scoreEl.innerText = gameScore;
    }
    else if (context === 'thrown') {
        let throwRoll = Math.random();

        if (throwRoll < 0.10) { 
            // 10% CHANCE: PSYCHOSIS TRIGGER
            alert(`Narrator: WHAM! The burger strikes ${speaker} directly in the chest. But he doesn't fall. He doesn't even blink. He slowly looks down at the ketchup ruining his designer jacket, then locks eyes with you. 🍔💥\n\nSYSTEM: MP2's Psychosis Triggered!`);
            
            if (typeof startMP2Psychosis === "function") {
                startMP2Psychosis(); 
            } else {
                console.log("Psychosis attack triggered! (Function not yet built)");
                // Temporary cleanup
                if (typeof cleanPlate === "function") cleanPlate(); 
                if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
                activeOrder = null;
                const tkt = document.getElementById('order-ticket');
                if (tkt) tkt.classList.add('hidden');
                setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
            }
        } else {
            // 90% CHANCE: THE SAD WADDLE
            alert(`Narrator: WHAM! The sheer kinetic force of the burger pelting his chest launches ${speaker} backward! He scrambles to backtrack his steps, trips over his own teal high-tops, and falls flat on his back. 🍔💨👟\n\nHe says absolutely nothing. He slowly gets to his feet, dusts himself off, and sadly waddles out the door.`);
            
            if (typeof cleanPlate === "function") cleanPlate(); 
            if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
            activeOrder = null;
            const tkt = document.getElementById('order-ticket');
            if (tkt) tkt.classList.add('hidden');
            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        }
    } 
  else if (context === 'eat') {
        let roll = Math.random();

        if (roll < 0.05) { 
            // 5% RARE CHANCE: PSYCHOSIS TRIGGER
            alert(`${speaker}: *He freezes completely. The teal high-tops stop tapping. He slowly lowers his sunglasses.* "You... ate it?" 🕶️👁️\n\nSYSTEM: MP2's Psychosis Triggered!`);
            
            if (typeof startMP2Psychosis === "function") {
                startMP2Psychosis(); 
            } else {
                console.log("Psychosis attack triggered! (Function not yet built)");
                if (typeof cleanPlate === "function") cleanPlate(); 
                if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
                activeOrder = null;
                const tkt = document.getElementById('order-ticket');
                if (tkt) tkt.classList.add('hidden');
                setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
            }
        } else {
            // 95% CHANCE: THE WRATH OF CONSEQUENCES
            let outcomeRoll = Math.random();

       if (outcomeRoll < 0.33) {
                // 🍔 THE HUNGRY GHOST CURSE
                alert(`${speaker}: "Unbelievable. I'm reporting you to Biggie's Burgers (N MORE) customer service immediately!" 📱😡`);
                
                alert(`👻 MS. BIGGIE'S SPIRIT MANIFESTS: "YOU ATE THE BURGER?! That was a perfectly good, juicy patty! I'm the hungriest ghost in the afterlife, and you're snacking on the inventory?!" 🍔👻`);
                
                // 50/50 Chance to Fire or Just Complain
                if (Math.random() < 0.5) {
                    // BAD ENDING
                    alert(`👻 MS. BIGGIE SAYS: "I CURSE YOU! May your fryers always be cold and your buns forever soggy! YOU'RE FIRED!"\n\nYou have been fired and cursed by a hungry ghost! Game Over!`);
                    if (typeof executeShutdown === "function") executeShutdown();
                } else {
                    // SURVIVAL (Just complaining)
                    alert(`👻 MS. BIGGIE SAYS: "I should fire you... but honestly, I respect a good appetite. Just don't let me catch you doing it again!" 👻🍔\n\nYou narrowly escaped getting fired!`);
                    
                    if (typeof cleanPlate === "function") cleanPlate(); 
                    if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
                    activeOrder = null;
                    const tkt = document.getElementById('order-ticket');
                    if (tkt) tkt.classList.add('hidden');
                    setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
                }

            } else if (outcomeRoll < 0.66) {
                // 💻 THE WEBSITE COMPLAINT & MP1'S HACK
                alert(`${speaker}: "I am going straight to the Biggie's Burgers (N MORE) website. They better give me a coupon for this disrespect." 💻🍔`);
                
                alert(`SYSTEM ALERT: 🚨 The restaurant's website has been breached! 🚨`);
                
                alert(`UNKNOWN HACKER (???): "Nobody disrespects MP2 and gets away with it. I've locked your online ordering system and put a warning on your homepage." 💻💀`);
                
                let fine = 2500;
                gameScore -= fine;
                alert(`📉 CONSEQUENCE: The hacker crashed your online sales! You lost $${fine}!`);
                
                const scoreEl = document.getElementById('score-value');
                if (scoreEl) scoreEl.innerText = gameScore;
                
                // Cleanup and continue
                if (typeof cleanPlate === "function") cleanPlate(); 
                if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
                activeOrder = null;
                const tkt = document.getElementById('order-ticket');
                if (tkt) tkt.classList.add('hidden');
                setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);

            } else {
                // 📸 SOCIAL MEDIA RUIN
                alert(`${speaker}: "You messed with the wrong VIP. I'm taking this to my socials. Two million followers are about to know this place is an absolute joke." 📸📉`);
                
                let fine = 3500;
                gameScore -= fine;
                alert(`📉 CONSEQUENCE: MP2's fans review-bomb the restaurant! Your reputation tanks and you lose $${fine}!`);
                
                const scoreEl = document.getElementById('score-value');
                if (scoreEl) scoreEl.innerText = gameScore;

                // Cleanup and continue
                if (typeof cleanPlate === "function") cleanPlate(); 
                if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
                activeOrder = null;
                const tkt = document.getElementById('order-ticket');
                if (tkt) tkt.classList.add('hidden');
                setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
            }
        }
    }
}; // The TRUE end of the function!
// --- 👁️‍🗨️ MP1 REACTIONS (THE SYNDICATE INVESTOR) ---
window.triggerMP1Reaction = function(context) {
    // Default to skinny if the state hasn't been defined yet
    let state = window.mp1State || "skinny"; 

    if (context === 'thrown') {
        if (typeof playSplat === "function") playSplat();

        if (state === "fat_owner") {
            // 🐋 FAT STATE: MOUTH CATCH & INDIGNANT RESIGNATION
            alert(`MP1: *As the burger barrels toward him, his jaw opens with fluid precision. CHOMP! He catches the flying burger cleanly in his mouth, chewing and swallowing it whole without breaking eye contact.* \n\n"Mmm... highly efficient delivery method, but absolutely atrocious table service. Throwing unvetted assets at your primary corporate investor is an intolerable breach of presentation decorum. I am liquidating my financial holdings and terminating my ownership of this restaurant immediately. It is time for me to return to my model diet anyway." 🐋📉`);
            
            window.mp1State = "skinny";
            if (typeof gameScore !== 'undefined') {
                gameScore = Math.max(0, gameScore - 1000); 
            }

            const scoreVal = document.getElementById('score-value');
            if (scoreVal) scoreVal.innerText = gameScore;

            if (typeof cleanPlate === "function") cleanPlate();
            activeOrder = null;
            if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
            
            const tkt = document.getElementById('order-ticket');
            if (tkt) tkt.classList.add('hidden');
            
            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);

        } else {
            // 🔪 SKINNY STATE: TERRIFYINGLY HAPPY GAME OVER
            alert(`MP1: *The burger flies through the air, but he catches it flawlessly by the bun. His silver eye spins like a camera lens before his face stretches into an impossibly wide, terrifyingly cheerful smile.* \n\n"A playful game of catch?! Oh, I simply ADORE games! You have just won an all-expenses-paid, permanent vacation to Simone's Wellness Retreat! You will be so, so happy there!" 😊✨`);
            
            alert(`SYSTEM: MP1 escorts you to the 'Joy Farm'. You are never seen in the restaurant again... Game Over!`);
            
            if (typeof executeShutdown === "function") {
                executeShutdown();
            } else {
                if (typeof gameScore !== 'undefined') gameScore = -999999;
                location.reload(); 
            }
        }
    } 
    else if (context === 'eat') {
        if (state === "fat_owner") {
            alert(`MP1: "Consuming company assets on company time? Disgusting. I am docking your pay and revoking your stock options immediately." 🐋📉`);
            gameScore -= 300;
            const scoreVal = document.getElementById('score-value');
            if (scoreVal) scoreVal.innerText = gameScore;

            if (typeof cleanPlate === "function") cleanPlate();
            activeOrder = null;
            if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
            startOrderGame();
        } else {
            alert(`MP1: *He claps his hands together, his silver eye twinkling with aggressive, manic joy.* \n\n"A proactive taste-tester! How wonderfully enthusiastic! Let's get you to the testing facility immediately so you can eat kale forever! Yay!" 🥬😁`);
            
            alert(`SYSTEM: MP1 gleefully drags you away to the testing facility. Game Over!`);
            
            if (typeof executeShutdown === "function") {
                executeShutdown();
            } else {
                location.reload(); 
            }
        }
    }
    else if (context === 'fire') {
        if (state === "fat_owner") {
            alert(`MP1: "A fire?! This is destroying my asset value! Extinguish it before I liquidate this entire district!" 🔥🐋`);
            
            if (typeof orderInterval !== 'undefined') clearInterval(orderInterval); 
            const tkt = document.getElementById('order-ticket');
            if (tkt) tkt.classList.add('hidden');
            
            activeOrder = null;
            if (typeof cleanPlate === "function") cleanPlate();
            if (typeof extinguishFire === "function") extinguishFire();
            
            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        } else {
            alert(`MP1: *He giggles loudly, pulling a marshmallow on a stick seemingly out of nowhere.* \n\n"A campfire! Oh, how delightfully cozy! But I think we need to relocate you to the Permanent Sunshine Ward where it's ALWAYS warm!" ☀️🔥`);
            
            alert(`SYSTEM: MP1 forcibly relocates you to the 'Sunshine Ward'. Game Over!`);
            
            if (typeof executeShutdown === "function") {
                executeShutdown();
            } else {
                location.reload(); 
            }
        }
    }
    else if (context === 'float') {
        if (state === "fat_owner") {
            alert(`MP1: "Anti-gravity technology? Highly profitable. I am patenting this immediately. Keep working." 🛸💼`);
        } else {
            // 🎲 60% Game Over / 40% Survival Split
            let gravityRoll = Math.random();

            if (gravityRoll < 0.60) {
                // 💀 60% YES - GAME OVER
                alert(`MP1: *He gasps in pure, unadulterated joy, jumping up and down slightly.* \n\n"A magic trick! I love magic! Let's make you disappear to the happy farm forever so you can show Simone!" 🪄😄`);
                
                alert(`SYSTEM: MP1 joyfully makes you disappear from the timeline. Game Over!`);
                
                if (typeof executeShutdown === "function") {
                    executeShutdown();
                } else {
                    location.reload(); 
                }
            } else {
                // 😎 40% NO - SURVIVAL
                alert(`MP1: *He smiles gently, clasping his hands behind his back.* \n\n"Oh, a floating burger! How whimsically delightful! Keep up the cheerful work, line cook!" *He happily skips out the door.* 🎈🎵`);
                
                // He leaves happily, resetting the order
                if (typeof cleanPlate === "function") cleanPlate();
                if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
                activeOrder = null;
                const tkt = document.getElementById('order-ticket');
                if (tkt) tkt.classList.add('hidden');
                
                setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
            }
        }
    }
};

// --- 📦 VESPER REACTIONS (THE KAOMOJI COURIER) ---
window.triggerVesperReaction = function(context) {
    // Ensure Vesper's state tracking exists
    if (typeof window.vesperShield === 'undefined') {
        window.vesperShield = false;
    }

    if (context === 'serve') {
        // ==========================================
        // ✅ SUCCESS: Fast Food for a Fast Escape
        // ==========================================
        
        // Base Tip scaled between $200 and $400 for the rush
        let baseTip = Math.floor(Math.random() * 201) + 200;
        let finalMessage = "";

        if (!window.vesperShield) {
            // First time or shield spent: He gives you the Contraband Shield!
            window.vesperShield = true;
            gameScore += baseTip;
            finalMessage = `VESPER: "Perfect! Exactly what I ordered! (•̀ᴗ•́)و 💰 I don't have time to count change, take the register cash! Also, the cops are closing in on my route—take this radar scrambler device. If an Inspector tries to penalize you later, this will fry his system once!" \n\n(+ $${baseTip} Quick Delivery Payout! 🛡️ CONTRABAND SHIELD ACQUIRED!)`;
        } else {
            // Shield already held: He gives a massive cash bonus instead
            let cashBonus = 600;
            gameScore += (baseTip + cashBonus);
            finalMessage = `VESPER: "Good fuel, gotta run! (🏃‍♂️💨) I see you still have my scrambler, so just take this extra burner phone cash instead!" \n\n(+ $${baseTip + cashBonus} High-Stakes Courier Bonus!)`;
        }

        alert(finalMessage);

        // Standard clean up and fast-track the next order
        if (typeof cleanPlate === "function") cleanPlate();
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
        activeOrder = null;
        const tkt = document.getElementById('order-ticket');
        if (tkt) tkt.classList.add('hidden');
        setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1000);

    } else if (context === 'thrown') {
        // ==========================================
        // 💥 THROWN: The Smoke Bomb Panic
        // ==========================================
        if (typeof playSplat === "function") playSplat();

        alert(`VESPER: "A flying object?! It's an ambush! (⊙_⊙') 🚨 You're stalling me for Officer Merced! I'm dropping counter-measures!" \n\n*He violently slams a cylindrical canister onto the counter. A thick cloud of gray vapor completely fills the kitchen!* (  * - *)==oo`);

        // Apply a temporary kitchen debuff: Hide the ticket text if the element exists
        const ticketElement = document.getElementById('order-ticket');
        if (ticketElement) {
            ticketElement.style.opacity = "0.1"; // Makes the ticket incredibly faint/scrambled due to smoke
            ticketElement.style.pointerEvents = "none";
            
            // Clear the smoke after 12 seconds
            setTimeout(() => {
                if (document.getElementById('order-ticket')) {
                    document.getElementById('order-ticket').style.opacity = "1";
                    alert("SYSTEM: The courier's smoke screen has finally cleared up! (￣▽￣)💨");
                }
            }, 12000);
        }

        // Flush him out of the shop immediately
        if (typeof cleanPlate === "function") cleanPlate();
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
        activeOrder = null;
        
        setTimeout(() => { 
            if (typeof startOrderGame === "function") startOrderGame(); 
        }, 1500);
    }
};
// --- 🐋 BIG FELIZ REACTIONS (BONUS FEATURES) ---
window.triggerBigFelizReaction = function(context) {
    // 1. 🌌 ZERO GRAVITY (FLOAT) REACTION
    if (context === 'float') {
        alert("BIG FELIZ: 'Excuse me?! Is this some sort of anti-gravity prank? Turn the physics back on this instant!'");
        alert("BIG FELIZ: 'This blatant disregard for science reminds me of those absolute failures from St. Brigid! Did you know some of my own graduates told me they joined www.flateartherssoiciety.com/org?!'");
        alert("BIG FELIZ: 'How is it possible for such students to believe in this?! How did they even graduate my humanities class?! If you want REAL educational resources instead of this hovering nonsense, you need to visit www.bigfelizfoodteacher.com right now!'");
        alert("BIG FELIZ: 'I am deducting 500 points from your final grade for unauthorized levitation! Now get my order back on the grill!'");
        
        // 🛠️ DEBT FIX: Removed Math.max(0, ...) floor
        gameScore = gameScore - 500;
        
        // 🛠️ UI FIX: Force UI updates uniformly across both systems
        const scoreVal = document.getElementById('score-value');
        if (scoreVal) scoreVal.innerText = gameScore;
        if (typeof updateScoreDisplay === "function") updateScoreDisplay();
    } 
    
    // 2. 🔥 FIRE REACTION
    else if (context === 'fire') {
        alert("BIG FELIZ: 'FIRE?! Is this a flambé stunt for the stream, or are you just completely incompetent?!'");
        alert("BIG FELIZ: 'You are endangering my $3,000 streaming tripod! Do you know what happens to corporate slaves who violate classroom fire safety?!'");
        alert("BIG FELIZ: 'They get sent to the Big Feliz Summer Institution! And let me tell you, you are NOT fat enough to survive the entrance exam!'");
        alert("BIG FELIZ: 'Chat, clip this! Clip this arsonist! I'm leaving before my purple outfit gets singed!'");
        
        // She leaves, forcing a reset and a penalty
        if (typeof badReputation !== 'undefined') badReputation += 2;
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval); 
        
        const tkt = document.getElementById('order-ticket');
        if (tkt) tkt.classList.add('hidden');
        
        activeOrder = null;
        if (typeof cleanPlate === "function") cleanPlate();
        if (typeof extinguishFire === "function") extinguishFire();
        
        setTimeout(() => {
            if (typeof startOrderGame === "function") startOrderGame();
        }, 1500);
    } 
    
    // 3. 🍔 THROWN REACTION
    else if (context === 'thrown') {
        alert("BIG FELIZ: *SPLAT* '...Did you just launch a projectile at my face?! On a LIVE broadcast?! SILENCE IN THE CHAT! UNACCEPTABLE!'");
        alert("BIG FELIZ: 'Assaulting an educator during instructional time is a Class A administrative felony! In my forty years of teaching the humanities, I have dealt with unruly students, but NEVER a physical insurrection from a corporate slave!'");
        alert("BIG FELIZ: 'This is a complete breakdown of basic classroom decorum! Look at this grease on my profile! Chat, clip this immediately! Screenshot this asset's face! We are taking this straight to the school board and customer service!'");
        alert("BIG FELIZ: 'I am confiscating fifty dollars from your pathetic wages right now to cover the cleaning fees for my purple outfit! Consider your pay docked, your reputation ruined, and your soul cursed!'");
        alert("BIG FELIZ: 'I am leaving this instant to report this structural violence to Ms. Biggie's spirit! Class dismissed! Absolutely zero credits!' \n\n(-$1000 Administrative Assault Fine!) ");
        
        // 🛠️ DEBT FIX: Removed Math.max(0, ...) floor
        gameScore = gameScore - 1000;
        
        // 🛠️ UI FIX: Force UI updates uniformly across both systems
        const scoreVal = document.getElementById('score-value');
        if (scoreVal) scoreVal.innerText = gameScore;
        if (typeof updateScoreDisplay === "function") updateScoreDisplay();
        
        if (typeof cleanPlate === "function") cleanPlate();
        activeOrder = null;
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
        startOrderGame(); 
    } 
    
    // 4. 👄 EAT REACTION
    else if (context === 'eat') {
        alert("BIG FELIZ: 'Wait... did you just take a bite out of MY assignment?!'");
        alert("BIG FELIZ: 'I am the one doing the mukbang! You are the hostage asset! You do not eat until I say you can eat!'");
        alert("BIG FELIZ: 'This is a complete violation of the food teacher hierarchy! I am docking your pay, and you will remake this entire Combo 8 from scratch!'");
        
        // 🛠️ DEBT FIX: Allow playerMoney to fall into negative debt balances
        if (typeof playerMoney !== 'undefined') {
            playerMoney = playerMoney - 50;
        } else if (typeof gameScore !== 'undefined') {
            // Fallback sync if engine consolidates wallet data into gameScore
            gameScore = gameScore - 50;
            const scoreVal = document.getElementById('score-value');
            if (scoreVal) scoreVal.innerText = gameScore;
        }
        
        if (typeof cleanPlate === "function") cleanPlate();
    }
};
// --- 👑 PRINCE VIR REACTIONS (BONUS FEATURES) ---
window.triggerVirReaction = function(context) {
    let speaker = (typeof knownVIPs !== 'undefined' && knownVIPs.vir) ? "VIR" : "VIP";

    if (context === 'float') {
        alert(`${speaker}: "Levitation? That's elementary. We use localized anti-gravity just to keep the arugula crisp in Skinny Heavens. Still, not bad for a grease-trap." ✨🙄`);
    } 
    else if (context === 'fire') {
        alert(`${speaker}: "Are you actively trying to summon a lower-domain demon? This thermal output is completely barbaric! Extinguish this before my robes absorb the smoke!" 🔥😡`);
        
        // Reset the kitchen
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval); 
        const tkt = document.getElementById('order-ticket');
        if (tkt) tkt.classList.add('hidden');
        
        activeOrder = null;
        if (typeof cleanPlate === "function") cleanPlate();
        if (typeof extinguishFire === "function") extinguishFire();
        
        setTimeout(() => {
            if (typeof startOrderGame === "function") startOrderGame();
        }, 1500);
    } 
    else if (context === 'eat') {
        alert(`${speaker}: "Did you... just consume that in front of me? Without utilizing a sterilized utensil?! This establishes beyond all doubt that your civilization is doomed." 🤢💀`);
        
        // Instant penalty for disgusting royalty
        gameScore = gameScore - 200;
        const scoreVal = document.getElementById('score-value');
        if (scoreVal) scoreVal.innerText = gameScore;
        alert(`You lost -$200 for committing culinary treason in front of nobility!`);

        if (typeof cleanPlate === "function") cleanPlate();
        activeOrder = null;
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
        startOrderGame();
    }
    else if (context === 'thrown') {
        // Stop timer immediately
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
        
        alert(`${speaker}: *The grease splashes against his pristine, ethereal robes. His eyes flare with sudden cosmic energy.* \n\n"You dare soil the garments of the upper azure domains?! This means total, unmitigated celestial WAR!" ⚡😡`);
        
        // The mysterious disappearance of Elias
        alert(`🌪️ THE KITCHEN WARPS: In the sudden flash of celestial light, you look around. Elias is completely gone. There's no door open. He just... vanished. You and Fortunata are entirely on your own!`);
        
        let survivalRoll = Math.random();
        
        if (survivalRoll < 0.50) {
            // 💀 DEFEAT STATE
            alert(`⚡ WAR OUTCOME: DEFEAT. \n\nPrince Vir summons a localized thunderstorm directly inside your kitchen. Lightning strikes the deep fryer, obliterating the building!`);
            
            // Trigger shutdown protocol
            if (typeof executeShutdown === "function") {
                executeShutdown();
            } else {
                gameScore = 0;
                if (document.getElementById('score-value')) document.getElementById('score-value').innerText = gameScore;
            }
            alert(`💀 GAME OVER: Your restaurant was turned to ash by the armies of the heavens. Fortunata drags you out of the rubble. (Score reset to 0)`);
            
            if (typeof cleanPlate === "function") cleanPlate();
            activeOrder = null;
            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        } else {
            // 😎 SURVIVAL STATE
            gameScore += 1000;
            if (document.getElementById('score-value')) document.getElementById('score-value').innerText = gameScore;
            
            alert(`🛡️ WAR OUTCOME: SURVIVAL! \n\nAgainst all odds, Fortunata goes completely feral. She intercepts the celestial vanguard using old meat hooks and blinds the sky-knights with heavy grill grease!`); 
            alert(`💰 WAR SPOILS: \n\nPrince Vir retreats to the heavens in absolute embarrassment, dropping his divine coin purse! (+$1,000 Plunder Bonus!) ...Elias is still missing, though.`);
            
            if (typeof cleanPlate === "function") cleanPlate();
            activeOrder = null;
            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        }
    }
};

// --- 👮‍♂️ OFFICER MERCED REACTIONS (BONUS FEATURES) ---
window.triggerMercedReaction = function(context) {
    let speaker = (typeof knownVIPs !== 'undefined' && knownVIPs.merced) ? "MERCED" : "VIP";

    if (context === 'float') {
        alert(`${speaker}: "What is this? Unregistered anti-gravity tech?! I'm logging this as contraband. Turn it off before I impound the entire grill!" 🛸📝`);
        gameScore -= 100;
        if (document.getElementById('score-value')) document.getElementById('score-value').innerText = gameScore;
        alert(`(-$100 Contraband Fine!)`);
    } 
    else if (context === 'fire') {
        alert(`${speaker}: "Code Red! We have a 10-31 Arson in progress! I'm calling the fire marshal and sealing the perimeter!" 🚨🔥`);
        
        // Reset the kitchen and fine the player
        gameScore -= 300;
        if (document.getElementById('score-value')) document.getElementById('score-value').innerText = gameScore;
        alert(`(-$300 Negligence Citation!)`);

        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval); 
        const tkt = document.getElementById('order-ticket');
        if (tkt) tkt.classList.add('hidden');
        
        activeOrder = null;
        if (typeof cleanPlate === "function") cleanPlate();
        if (typeof extinguishFire === "function") extinguishFire();
        
        setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
    } 
    else if (context === 'eat') {
        alert(`${speaker}: "Did you just tamper with an officer's rations?! That is a direct health code violation and destruction of district property! Remake it, NOW." 🍔👮‍♂️`);
        
        if (typeof badReputation !== 'undefined') badReputation += 1;
        alert(`(Gained +1 Bad Reputation with local law enforcement!)`);

        if (typeof cleanPlate === "function") cleanPlate();
        activeOrder = null;
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
        startOrderGame();
    }
    else if (context === 'thrown') {
        if (typeof orderInterval !== 'undefined') clearInterval(orderInterval);
        
        alert(`${speaker}: *He effortlessly dodges the flying burger. His hand instantly drops to his tactical belt.* \n\n"Assaulting an officer with a deadly grease-projectile?! You're under arrest!" 🚨🚔`);
        
        let survivalRoll = Math.random();
        
        if (survivalRoll < 0.50) {
            // 💀 DEFEAT STATE: ARRESTED!
            alert(`⚖️ BUSTED: Merced slaps the cuffs on you. You are dragged out of the kitchen and thrown into the back of a squad car for culinary assault!`);
            
            if (typeof executeShutdown === "function") {
                executeShutdown();
            } else {
                gameScore = 0;
                if (document.getElementById('score-value')) document.getElementById('score-value').innerText = gameScore;
            }
            alert(`💀 GAME OVER: Your restaurant was foreclosed to pay your massive legal bail. (Score reset to 0)`);
            
            if (typeof cleanPlate === "function") cleanPlate();
            activeOrder = null;
            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        } else {
            // 😎 SURVIVAL STATE: MP1'S SYNDICATE SAVES YOU
            gameScore += 500;
            if (document.getElementById('score-value')) document.getElementById('score-value').innerText = gameScore;
            
            alert(`🛡️ EVASION SUCCESS: Just as Merced pulls out the cuffs, a sleek black town car crashes through the drive-thru! Three men in tailored trench coats jump out and tackle him!`); 
            alert(`💸 MP1'S REGARDS: One of the syndicate goons tosses a wad of cash onto the counter before dragging Merced into the alley! "The boss says keep up the good work." \n\n(+$500 Syndicate Bribe!)`);
            
            if (typeof cleanPlate === "function") cleanPlate();
            activeOrder = null;
            setTimeout(() => { if (typeof startOrderGame === "function") startOrderGame(); }, 1500);
        }
    }
};
// --- UTILITY FUNCTIONS (Place at the very bottom of your file) ---
window.clearBackgroundStickers = function() {
    // --- THE SIMONE GUARD ---
    // Check if there is an active order AND if it belongs to Simone
    if (typeof activeOrder !== 'undefined' && activeOrder && activeOrder.vipId === 'simone') {
        // Trigger her special doom for trying to sweep her
        if (typeof triggerSimoneDoom === "function") triggerSimoneDoom('sweep'); 
        // The 'return' stops the rest of the code!
        return; 
    }
    // -------------------------
};

// --- UTILITY FUNCTIONS (Place at the very bottom of your file) ---

window.clearBackgroundStickers = function() {
    // --- THE SIMONE GUARD ---
    // Check if there is an active order AND if it belongs to Simone
    if (typeof activeOrder !== 'undefined' && activeOrder && activeOrder.vipId === 'simone') {
        // Trigger her special doom for trying to sweep her
        if (typeof triggerSimoneDoom === "function") triggerSimoneDoom('sweep'); 
        // The 'return' stops the rest of the code!
        return; 
    }
    // -------------------------

    // 🔴 THE MP2 PSYCHOSIS OVERRIDE ---
    if (window.mp2PsychosisActive) {
        const mess = document.getElementById('mp2-psychosis-mess');
        
        if (mess) {
            // 🧹 1-Hit KO for the Pentagram
            mess.remove();
            alert("🧹 SWOOSH! You mopped up the Sauce Pentagram in one go! The Inspector won't find it.");
        } else {
            // 🐄 The Penalty for over-sweeping!
            let moodRoll = Math.random();
            
            if (moodRoll > 0.20) {
                // 80% chance: Angry Scream
                alert(`MP2: "STOP SWEEPING MY MASTERPIECE! YOU ARE RUINING THE ACOUSTICS! MORE BOVINES!" 🤬🐄`);
            } else {
                // 20% chance: Panic
                alert(`MP2 (panicking): "NO! THE STROKES ARE WRONG! YOU'RE SWEEPING IN 4/4 TIME, THIS IS A WALTZ! AHHH!" 😱`);
            }
            
            // Spawn 3 penalty cows!
            for(let i = 0; i < 3; i++) {
                if (typeof window.spawnBouncingCow === "function") {
                    window.spawnBouncingCow();
                    window.cowCount++; // Keep track of them
                }
            }
        }
        return; // Stops the normal sticker clearing from happening
    }
    // ---------------------------------

    // ✨ NORMAL BROOM CODE (Runs if Simone isn't there and MP2 isn't attacking)
    const stickers = document.querySelectorAll('img[style*="z-index: 2147483647"]');
    
    const messages = [
        "Sweep sweep! All clean! 🧹",
        "Fresh start! ✨",
        "Whoosh! Gone! 💨",
        "Clean room! 🧼"
    ];
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];

    if (stickers.length > 0) {
        stickers.forEach(s => s.remove());
        alert(randomMsg); 
    } else {
        alert("Already clean! ✨");
    }
};

window.showGameMessage = function(text) {
  // 1. Create a unique element for this specific message
  const overlay = document.createElement('div');
  
  // 2. Apply "Unbreakable" styles directly
 Object.assign(overlay.style, {
    position: 'fixed',
    top: '20%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: 'white',      // Change to white
    color: 'black',               // Dark text for contrast
    padding: '15px 30px',
    borderRadius: '0px',          // Set to 0 for a perfect square
    border: '2px solid black',    // Optional: adds a nice outline
    fontSize: '20px',
    fontWeight: 'bold',
    fontFamily: 'sans-serif',
    boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
    zIndex: '9999999999',
    pointerEvents: 'none',
    opacity: '0',
    transition: 'opacity 0.3s ease'
  });

  overlay.innerText = text;
  document.body.appendChild(overlay);

  // 3. Trigger the fade in
  setTimeout(() => {
    overlay.style.opacity = '1';
  }, 10);

  // 4. Fade out and DELETE the element after 2 seconds
  setTimeout(() => {
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.remove();
    }, 300);
  }, 2000);
};
