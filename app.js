/* ============================================================
   ECHELON — app.js (vanilla JS, zero dependencies)
   ============================================================ */
(function(){
  "use strict";

  requestAnimationFrame(()=> document.documentElement.classList.add("is-ready"));

  /* ===========================================================
     FEATURE 1 — Matrix-driven pricing & isolated currency engine
  ----------------------------------------------------------- */
  const ANNUAL_DISCOUNT = 0.20; // flat 20% annual multiplier

  const pricingMatrix = {
    starter: {
      label: "Starter",
      features: ["3 active workflows","10k task runs / mo","Community support","Core integrations"],
      rates: { INR: 2499, USD: 29, EUR: 27 }
    },
    scale: {
      label: "Scale",
      features: ["Unlimited workflows","250k task runs / mo","Priority support","Advanced integrations","Audit logs & SSO"],
      rates: { INR: 8299, USD: 99, EUR: 92 },
      featured: true
    },
    enterprise: {
      label: "Enterprise",
      features: ["Dedicated capacity","Unlimited task runs","White-glove onboarding","Custom data residency","99.99% uptime SLA"],
      rates: { INR: 24999, USD: 299, EUR: 279 }
    }
  };

  const currencySymbols = { INR: "₹", USD: "$", EUR: "€" };

  function computePrice(tierKey, currency, cycle){
    const base = pricingMatrix[tierKey].rates[currency];
    if (cycle === "monthly") return Math.round(base);
    const annualTotal = base * 12 * (1 - ANNUAL_DISCOUNT);
    return Math.round(annualTotal / 12);
  }

  const pricingState = { cycle: "monthly", currency: "USD" };

  function renderPricingMarkup(){
    const grid = document.getElementById("pricingGrid");
    grid.innerHTML = Object.entries(pricingMatrix).map(([key, tier])=>{
      return `
      <article class="price-card ${tier.featured ? "is-featured" : ""}" data-tier="${key}">
        <h3>${tier.label}</h3>
        <div class="price-figure">
          <span class="amt" data-price-node>${currencySymbols[pricingState.currency]}${computePrice(key, pricingState.currency, pricingState.cycle)}</span>
          <span class="cyc" data-cycle-node>/ mo, billed ${pricingState.cycle}</span>
        </div>
        <div class="sub" data-sub-node>${pricingState.cycle === "annual" ? "20% off, billed yearly" : "billed monthly"}</div>
        <ul>
          ${tier.features.map(f=>`<li><svg class="icon" viewBox="0 0 24 24"><path d="m4.5 12.75 6 6 9-13.5"/></svg>${f}</li>`).join("")}
        </ul>
        <a href="#" class="btn ${tier.featured ? "btn-primary" : "btn-ghost"}">Choose ${tier.label}</a>
      </article>`;
    }).join("");
  }

  // Isolated update path — mutates only existing text nodes, never re-renders the grid.
  function updatePricesInPlace(){
    document.querySelectorAll(".price-card").forEach(card=>{
      const tierKey = card.getAttribute("data-tier");
      const priceNode = card.querySelector("[data-price-node]");
      const cycleNode = card.querySelector("[data-cycle-node]");
      const subNode = card.querySelector("[data-sub-node]");
      const value = computePrice(tierKey, pricingState.currency, pricingState.cycle);
      priceNode.textContent = `${currencySymbols[pricingState.currency]}${value}`;
      cycleNode.textContent = `/ mo, billed ${pricingState.cycle}`;
      subNode.textContent = pricingState.cycle === "annual" ? "20% off, billed yearly" : "billed monthly";
      priceNode.animate(
        [{ opacity:.35, transform:"translateY(2px)" }, { opacity:1, transform:"translateY(0)" }],
        { duration: 180, easing: "cubic-bezier(.16,1,.3,1)" }
      );
    });
  }

  function initPricingControls(){
    renderPricingMarkup();

    const toggle = document.getElementById("billingToggle");
    toggle.addEventListener("click", (e)=>{
      const btn = e.target.closest("button[data-cycle]");
      if(!btn) return;
      const cycle = btn.getAttribute("data-cycle");
      if (cycle === pricingState.cycle) return;
      pricingState.cycle = cycle;
      toggle.setAttribute("data-cycle", cycle);
      toggle.querySelectorAll("button").forEach(b=>b.classList.toggle("is-active", b===btn));
      updatePricesInPlace();
    });

    const currencySelect = document.getElementById("currencySelect");
    currencySelect.addEventListener("change", (e)=>{
      pricingState.currency = e.target.value;
      updatePricesInPlace();
    });
  }

  /* ===========================================================
     FEATURE 2 — Bento (desktop) <-> Accordion (mobile), Context Lock
  ----------------------------------------------------------- */
  const featureContent = [
    { icon:"cog",   size:"lg", title:"Autonomous Execution", body:"Agents plan, retry and self-correct across multi-step workflows without a human in the loop for every decision." },
    { icon:"chart", size:"sm", title:"Live Cost Telemetry",  body:"Every run is metered in real time so spend never drifts from forecast." },
    { icon:"trend", size:"sm", title:"Adaptive Scaling",     body:"Throughput scales with demand automatically, no manual capacity planning." },
    { icon:"link",  size:"md", title:"Native Integrations",  body:"Connect your stack in minutes with pre-built, secure connectors." },
    { icon:"cube",  size:"sm", title:"Sandboxed Runtime",    body:"Every agent executes inside an isolated, auditable environment." },
    { icon:"path",  size:"sm", title:"Versioned Pipelines",  body:"Roll forward or back through any workflow revision instantly." }
  ];

  const iconPaths = {
    cog:   `<path d="M10.34 3.94c.09-.54.56-.94 1.11-.94h1.09c.55 0 1.02.4 1.11.94l.15.9c.07.42.38.76.78.93.4.16.85.14 1.2-.11l.74-.53a1.13 1.13 0 0 1 1.45.12l.77.77c.39.39.44 1 .12 1.45l-.53.74c-.25.35-.27.8-.11 1.2.16.4.5.71.93.78l.89.15c.54.09.94.56.94 1.11v1.09c0 .55-.4 1.02-.94 1.11l-.89.15c-.42.07-.77.38-.93.78-.16.4-.14.85.11 1.2l.53.74c.32.45.27 1.06-.12 1.45l-.77.77a1.13 1.13 0 0 1-1.45.12l-.74-.53c-.35-.25-.8-.27-1.2-.11-.4.17-.71.51-.78.93l-.15.89c-.09.54-.56.94-1.11.94h-1.09c-.55 0-1.02-.4-1.11-.94l-.15-.89c-.07-.42-.38-.76-.78-.93-.4-.16-.85-.14-1.2.11l-.74.53c-.45.32-1.06.27-1.45-.12l-.77-.77a1.13 1.13 0 0 1-.12-1.45l.53-.74c.25-.35.27-.8.11-1.2-.16-.4-.51-.71-.93-.78l-.89-.15c-.54-.09-.94-.56-.94-1.11v-1.09c0-.55.4-1.02.94-1.11l.89-.15c.42-.07.77-.38.93-.78.16-.4.14-.85-.11-1.2l-.53-.74a1.13 1.13 0 0 1 .12-1.45l.77-.77a1.13 1.13 0 0 1 1.45-.12l.74.53c.35.25.8.27 1.2.11.4-.17.71-.51.78-.93l.15-.9Z"/><path d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>`,
    chart: `<path d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z"/><path d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z"/>`,
    trend: `<path d="M2.25 18 9 11.25l4.31 4.31a11.95 11.95 0 0 1 5.81-5.52l2.74-1.22m0 0-5.94-2.28m5.94 2.28-2.28 5.94"/>`,
    link:  `<path d="M13.19 8.69a4.5 4.5 0 0 1 1.24 7.24l-4.5 4.5a4.5 4.5 0 0 1-6.36-6.36l1.76-1.76m13.35-.62 1.76-1.76a4.5 4.5 0 0 0-6.36-6.36l-4.5 4.5a4.5 4.5 0 0 0 1.24 7.24"/>`,
    cube:  `<path d="M12 2.25 4.5 6.4 12 10.5l7.5-4.1L12 2.25ZM4.5 8.4v8.5l6.75 3.6V12L4.5 8.4Zm15 0L12.75 12v8.5l6.75-3.6V8.4Z"/>`,
    path:  `<path d="M16.02 9.35h5v0M2.99 19.64v-5h5M2.99 19.64l3.18 3.18a8.25 8.25 0 0 0 13.8-3.7M4.03 9.87a8.25 8.25 0 0 1 13.8-3.7l3.18 3.18m0-5v5"/>`
  };

  let activeIndex = null; // single shared state across bento + accordion

  function buildBento(){
    const bento = document.getElementById("bentoGrid");
    bento.innerHTML = featureContent.map((f,i)=>`
      <div class="bento-node" data-size="${f.size}" data-index="${i}" tabindex="0">
        <div class="ic"><svg class="icon" viewBox="0 0 24 24">${iconPaths[f.icon]}</svg></div>
        <div>
          <h3>${f.title}</h3>
          <p>${f.body}</p>
        </div>
      </div>`).join("");

    bento.querySelectorAll(".bento-node").forEach(node=>{
      node.addEventListener("pointerenter", ()=>setActive(+node.dataset.index));
      node.addEventListener("focus", ()=>setActive(+node.dataset.index));
      node.addEventListener("pointermove", e=>{
        const r = node.getBoundingClientRect();
        node.style.setProperty("--mx", `${e.clientX-r.left}px`);
        node.style.setProperty("--my", `${e.clientY-r.top}px`);
      });
    });
  }

  function buildAccordion(){
    const acc = document.getElementById("accordionList");
    acc.innerHTML = featureContent.map((f,i)=>`
      <div class="accordion-item" data-index="${i}">
        <button class="accordion-trigger" aria-expanded="false">
          <span class="ic"><svg class="icon" viewBox="0 0 24 24">${iconPaths[f.icon]}</svg></span>
          <span class="label">${f.title}</span>
          <svg class="icon chev" viewBox="0 0 24 24"><path d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>
        </button>
        <div class="accordion-panel"><p>${f.body}</p></div>
      </div>`).join("");

    acc.querySelectorAll(".accordion-trigger").forEach(trigger=>{
      trigger.addEventListener("click", ()=>{
        const item = trigger.closest(".accordion-item");
        const idx = +item.dataset.index;
        const willOpen = activeIndex !== idx;
        setActive(willOpen ? idx : null);
      });
    });
  }

  function setActive(index){
    activeIndex = index;

    document.querySelectorAll(".bento-node").forEach(node=>{
      node.classList.toggle("is-active", +node.dataset.index === index);
    });

    document.querySelectorAll(".accordion-item").forEach(item=>{
      const idx = +item.dataset.index;
      const isOpen = idx === index;
      const panel = item.querySelector(".accordion-panel");
      const trigger = item.querySelector(".accordion-trigger");
      item.classList.toggle("is-open", isOpen);
      trigger.setAttribute("aria-expanded", String(isOpen));
      panel.style.height = isOpen ? panel.scrollHeight + "px" : "0px";
    });
  }

  // Context Lock: active index survives the breakpoint crossing,
  // transferring smoothly between bento and accordion representations.
  const mq = window.matchMedia("(max-width: 980px)");
  function handleBreakpointChange(){
    if (activeIndex !== null) setActive(activeIndex);
  }
  mq.addEventListener("change", handleBreakpointChange);

  function initNavToggle(){
    const btn = document.getElementById("navToggle");
    const nav = document.getElementById("primaryNav");
    if(!btn || !nav) return;
    btn.addEventListener("click", ()=>{
      const open = nav.style.display === "flex";
      nav.style.display = open ? "none" : "flex";
    });
  }

  document.addEventListener("DOMContentLoaded", ()=>{
    buildBento();
    buildAccordion();
    initPricingControls();
    initNavToggle();
  });
})();
