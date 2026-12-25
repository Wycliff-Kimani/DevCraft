(function () {
  "use strict";
  // Add a screenshot later by changing img:false to img:true and saving assets/img/projects/<id>.jpg
  const P = (id, title, cats, type, summary, features, stack, url, img, status) =>
    ({ id, title, cats, type, summary, features, stack, url, img, status });
  const C = "Client work", O = "Our product";
  const list = [
    P("jsmartshop","JSmart Online Shop",["web"],C,"Online home decor store with M-Pesa checkout for JSmart Interior Decor.",["Browse by room, search and filters","M-Pesa STK push checkout and order tracking","Shopping assistant and admin panel"],"Next.js, TypeScript, Supabase","https://jsmartdecor.com",true),
    P("bynde","Bynde",["business"],O,"ERP, POS and custom orders system for jua kali manufacturers.",["Point of sale and stock","Custom orders","Built for small manufacturers"],"Next.js, Supabase","https://bynde.vercel.app",true,"In development"),
    P("stride","Stride",["business","mobile"],O,"HR and operations management platform for African businesses.",["Geofenced clock in and out","Leave, tasks, announcements and reports","Company branding and web dashboard"],"Kotlin, Jetpack Compose, Supabase","",true),
    P("jsmarterp","JSmart ERP and POS",["business"],C,"In house ERP and point of sale built around how JSmart works.",["Stock across branches","Cashier shifts, split payments and receipts","Purchasing, invoicing and dashboards"],"","",true),
    P("africartrackwebsite","AfricarTrack Website",["web"],C,"Official website for AfricarTrack.",[],"","https://africartrack.vercel.app",true),
    P("agroai","AgroAI",["ai","mobile"],O,"Mobile app that uses image recognition to identify crop diseases.",["Crop disease detection from photos"],"Kotlin, Jetpack Compose, FastAPI, TensorFlow","",true),
    P("farmerlifeline","Farmer Lifeline Website",["web"],C,"Website rebuild for Farmer Lifeline Technologies, an agritech company.",[],"Next.js, TypeScript, Tailwind CSS","",true),
    P("ringflow","RingFlow Website",["web"],C,"Website design and development for RingFlow Technologies.",[],"","",true),
    P("sosalaw","Sosa Law Firm Website",["web"],C,"Website for Sosa Law Firm.",[],"","",true),
    P("jsmartorders","JSmart Custom Orders",["business"],C,"Takes made to order work from first request to dispatch.",["Measurements, fabric and photos per item","Finance approval and payment records","Workshop production stages and fabric stock"],"","",true),
    P("jsmartdeliveries","JSmart Deliveries",["business","mobile"],C,"Delivery booking portal with an Android app for the rider.",["Role based access","Proof of delivery","Live status updates"],"Next.js, Kotlin, Supabase","",true),
    P("jsmartvoting","JSmart Voting",["web"],C,"Internal voting system for staff awards.",["One vote per person and no self voting","Results view for management"],"","",true),
    P("africartrackinventory","AfricarTrack Inventory",["business"],C,"Manages GPS trackers from stock to installation and payment.",["Customers, vehicles and devices","Installations, quotations and payments"],"Next.js, TypeScript, Supabase","",true),
    P("africartrackcompliance","AfricarTrack Compliance",["web","business"],C,"Generates compliance certificates, invoices, quotations and receipts.",["PDF document generation"],"HTML, CSS, JavaScript","https://africartrack-compliance.vercel.app",true),
    P("ecorich","EcoRich Solutions",["business","mobile"],C,"Dashboard and apps for EcoRich Solutions.",["Admin dashboard","Farm and supplier apps"],"","",true),
    P("farmerdashboard","Farm Management Dashboard",["business","web"],C,"Farm management dashboard for Farmer Lifeline Technologies.",[],"Next.js, TypeScript, Recharts","",true),
    P("convyr","Convyr",["business","web"],O,"WhatsApp business automation for African small businesses.",["Built on the Meta Cloud API"],"FastAPI, Next.js, Supabase","https://convyr.vercel.app",true),
    P("payprompt","PayPrompt",["business","web"],O,"M-Pesa payments for businesses through STK push and payment links.",["Payment links and PDF receipts","Works inside online shops and at front desks"],"FastAPI, React, Supabase","",false),
    P("rugano","Rugano",["business","web"],C,"Prepaid rent based door access system for rental properties.",["Landlord dashboard","M-Pesa STK push","PIN access with a web door simulator"],"Python, FastAPI, Supabase","",false),
    P("pceaimani","PCEA Imani App",["mobile"],C,"Church mobile app with sermons and Bible reading.",["Sermon videos, search and language filters"],"Kotlin, Jetpack Compose, Firebase","",false),
    P("pytechtutors","PyTech Tutors",["training","web"],O,"One on one online tutoring in Python, data analytics, AI and machine learning.",["Python and data analysis","Data visualisation and machine learning","Project building and interview preparation"],"","https://pytechtutors.vercel.app",false)
  ];
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };
  const picture = (p, cls) => {
    if (!p.img) return el("div", cls + " dc-blank", p.title);
    const i = el("img", cls);
    i.src = "assets/img/projects/" + p.id + ".jpg";
    i.alt = p.title + " screenshot";
    i.loading = "lazy";
    return i;
  };
  const tag = (p) => p.type + (p.status ? " · " + p.status : "");

  const grid = document.getElementById("dc-grid");
  if (grid) {
    const more = document.getElementById("dc-more");
    const buttons = document.querySelectorAll("#dc-filters button");
    let filter = "all", all = false;
    const draw = () => {
      const found = list.filter((p) => filter === "all" || p.cats.includes(filter));
      grid.replaceChildren(...(all ? found : found.slice(0, 9)).map((p) => {
        const col = el("div", "col-lg-4 col-md-6");
        const a = el("a", "dc-card");
        a.href = "portfolio-details.html?project=" + p.id;
        a.append(picture(p, "dc-shot"), el("span", "dc-tag", tag(p)), el("h3", "", p.title), el("p", "", p.summary));
        col.append(a);
        return col;
      }));
      more.hidden = all || found.length <= 9;
    };
    buttons.forEach((b) => b.addEventListener("click", () => {
      buttons.forEach((x) => x.classList.toggle("active", x === b));
      filter = b.dataset.filter;
      all = false;
      draw();
    }));
    more.addEventListener("click", () => { all = true; draw(); });
    draw();
  }

  const detail = document.getElementById("dc-detail");
  if (detail) {
    const id = new URLSearchParams(location.search).get("project");
    const p = list.find((x) => x.id === id);
    const back = el("a", "dc-button", "Back to all projects");
    back.href = "index.html#portfolio";
    if (!p) {
      detail.append(el("p", "", "Project not found."), back);
      return;
    }
    document.title = p.title + " | DevCraft Technologies";
    detail.append(el("span", "dc-tag", tag(p)), el("h2", "", p.title), el("p", "", p.summary), picture(p, "dc-large"));
    if (p.features.length) {
      const ul = el("ul");
      p.features.forEach((f) => ul.append(el("li", "", f)));
      detail.append(el("h3", "", "What it does"), ul);
    }
    if (p.stack) detail.append(el("h3", "", "Built with"), el("p", "", p.stack));
    if (p.url) {
      const a = el("a", "dc-button", "Visit website");
      a.href = p.url;
      a.target = "_blank";
      a.rel = "noopener";
      detail.append(a);
    }
    detail.append(back);
  }
})();
