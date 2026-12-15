/* =====================================================
   PECE FEE CALCULATOR
   Fees: IECEP TDC "PECE Professional Service Fees –
   Electronics Permit Sign & Seal" (June 19, 2021).

   To change a price, edit its line below. Each system is one of:
     flat:   each = price per unit
     excess: base price covers "upto" units, then "rate" for every
             "step" units above it (step is 1 unless stated)
     tiers:  [largest size, price] pairs; the first one that fits is used
   Optional:
     max     above this, the visitor is told to ask for a quotation
     extras  add-ons: count (number box), check (tick box),
             over (number box, charged only above "over")
     note    shown under the system
   ===================================================== */
const SYSTEMS = {
  "Building Construction": [
    { id: "A.1", name: "CCTV System", unit: "cameras", base: 3000, upto: 8, rate: 300 },
    { id: "A.2", name: "Access Control System", unit: "doors", base: 5000, upto: 3, rate: 1400 },
    { id: "A.3", name: "Intrusion Detection System", unit: "detectors", base: 8000, upto: 8, rate: 2400, step: 8 },
    { id: "A.4", name: "FDAS (Addressable)", unit: "devices", base: 6000, upto: 30, rate: 100, note: "Base fee includes 1 control panel.", extras: [{ label: "Additional control panels", rate: 1000, type: "count" }] },
    { id: "A.5", name: "FDAS (Conventional)", unit: "devices", base: 6000, upto: 30, rate: 100, note: "Base fee includes 1 control panel.", extras: [{ label: "Additional control panels", rate: 1000, type: "count" }] },
    { id: "A.6", name: "PAVA System", unit: "watts", base: 6000, upto: 100, rate: 2000, step: 100 },
    { id: "A.7", name: "PABX System", unit: "extension lines", base: 6000, upto: 32, rate: 100 },
    { id: "A.8", name: "IP PBX System", unit: "extension lines", base: 10000, upto: 32, rate: 200 },
    { id: "A.9", name: "LED Screen / Billboard", unit: "sq.m", decimal: true, base: 6000, upto: 6, rate: 500, note: "Base fee includes 1 video processor, 2 transmission cards and 1 media player.", extras: [
      { label: "Additional video processors", rate: 2000, type: "count" },
      { label: "Additional transmission cards", rate: 2000, type: "count" },
      { label: "Additional media players", rate: 1000, type: "count" },
      { label: "Optional digital signage players", rate: 2000, type: "count" },
      { label: "Distance from transmission to screen (meters)", rate: 50, type: "over", over: 50 },
      { label: "Integrated to NOC / playout center", rate: 3000, type: "check" }] },
    { id: "A.10", name: "Command Center Video Wall", unit: "sq.m", decimal: true, base: 10000, upto: 6, rate: 500, note: "Base fee includes 1 6x6 video matrix processor/controller and a stereo sound system.", extras: [
      { label: "Additional input/output video channels", rate: 1000, type: "count" },
      { label: "Optional digital signage players", rate: 2000, type: "count" },
      { label: "Wall/ceiling speakers", rate: 500, type: "count" },
      { label: "Optional microphones", rate: 500, type: "count" },
      { label: "Integrated to NOC / playout center", rate: 3000, type: "check" }] },
    { id: "A.11", name: "Digital / Electronic Signage", unit: "displays", base: 2000, upto: 1, rate: 1000 },
    { id: "A.12", name: "AV System – Boardroom", unit: "pax/units", base: 6000, upto: 12, rate: 1000 },
    { id: "A.13", name: "AV System – Conference Room", unit: "sq.m", decimal: true, base: 8000, upto: 40, rate: 100, extras: [{ label: "Room divisions", rate: 3000, type: "count" }] },
    { id: "A.14", name: "AV System – Speech Laboratory", unit: "stations", base: 5000, upto: 30, rate: 500 },
    { id: "A.15", name: "Sound System (Indoor / Outdoor)", unit: "watts RMS", base: 9000, upto: 1500, rate: 500, step: 100 },
    { id: "A.16", name: "Wi-Fi System (Indoor)", unit: "access points", base: 6000, upto: 8, rate: 1500, step: 8 },
    { id: "A.17", name: "Structured Cabling (Copper / Fiber Optic)", unit: "ports", base: 6000, upto: 100, rate: 50 },
    { id: "A.18", name: "Retail / Small Office", unit: "devices", tiers: [[4, 5000]], max: 4, note: "Convenience store, kiosk, studio type or small office with fewer than 5 devices." },
    { id: "A.19", name: "Home Automation / IBS", unit: "DDC controllers", tiers: [[10, 5000]], max: 10, note: "Covers up to 10 DDC controllers or up to 100 I/O points." },
    { id: "A.20", name: "Building Automation System", unit: "points", base: 15000, upto: 10, rate: 250 },
    { id: "A.21", name: "Intercom System", unit: "devices", base: 4500, upto: 32, rate: 100 },
    { id: "A.22", name: "Nurse Call System", unit: "stations", base: 10000, upto: 10, rate: 100 },
    { id: "A.23", name: "Master Clock System", unit: "clocks", base: 5000, upto: 10, rate: 50 },
    { id: "A.24", name: "Queuing System", unit: "displays", base: 2000, upto: 1, rate: 1000 },
    { id: "A.25", name: "ATM Machines", unit: "machines", base: 3000, upto: 10, rate: 250 },
    { id: "A.26", name: "MATV with Head End", unit: "setups / locations", each: 5000 },
    { id: "A.27", name: "IPTV with Head End", unit: "setups / locations", each: 5000 }
  ],
  "Broadcast & Telecom": [
    { id: "B.1", name: "Macro Cell Site", unit: "sites", each: 30000 },
    { id: "B.2", name: "In-Building DAS", unit: "antennas", tiers: [[60, 20000], [100, 25000], [200, 30000], [300, 35000]], max: 300 },
    { id: "B.3", name: "Cellular Repeater System", unit: "bands", each: 6000 },
    { id: "B.4", name: "Data Center / ISP / Control System", unit: "network racks/cabinets", base: 15000, upto: 20, rate: 600 },
    { id: "B.5", name: "Telephone System (Local Exchange)", unit: "COs", each: 30000 },
    { id: "B.6", name: "FM Broadcast Station", unit: "stations", each: 35000 },
    { id: "B.7", name: "AM Broadcast Station", unit: "stations", each: 55000 },
    { id: "B.8", name: "Digital TV Broadcast Station", unit: "stations", each: 35000 },
    { id: "B.9", name: "STL / TSL System", unit: "links", each: 10000 },
    { id: "B.10", name: "Cable TV Station (TVRO)", unit: "sites", each: 10000 },
    { id: "B.11", name: "Cable TV Station (Headend)", unit: "sites", each: 10000 },
    { id: "B.12", name: "Microwave System", unit: "hops", each: 10000 },
    { id: "B.13", name: "VSAT – NOC Station", unit: "units", each: 50000 },
    { id: "B.14", name: "VSAT – Receiving Station", unit: "units", each: 10000 },
    { id: "B.15", name: "Broadcast / Cable TV Retainership", unit: "months", each: 10000 }
  ],
  "Industrial Control": [
    { id: "C.1", name: "Industrial Electronics Instrumentation", unit: "process lines", each: 25000 },
    { id: "C.2", name: "Hatchery Control Station", unit: "stations", each: 9000 },
    { id: "C.3", name: "SCADA & DCS", unit: "process lines", each: 25000 }
  ],
  "Outside Plant (OSP)": [
    { id: "D.1", name: "OSP Fiber – Aerial Distribution", unit: "sites", each: 15000 },
    { id: "D.2", name: "OSP Fiber – Underground Distribution", unit: "sites", each: 15000 },
    { id: "D.3", name: "Cable TV Outside Plant", unit: "nodes", each: 2000 },
    { id: "D.4", name: "Hybrid Fiber Coaxial", unit: "nodes", each: 5000 },
    { id: "D.5", name: "FTTH Network", unit: "nodes", each: 5000 },
    { id: "D.6", name: "Backbone Fiber (HDD / Trenching)", unit: "km", decimal: true, base: 10000, upto: 5, rate: 1000 },
    { id: "D.7", name: "Manhole / Handhole", unit: "locations", each: 200 },
    { id: "D.8", name: "Backbone Fiber (Aerial)", unit: "km", decimal: true, base: 5000, upto: 5, rate: 500 },
    { id: "D.9", name: "Backbone Splice Box", unit: "locations", each: 100 }
  ],
  "Solar PV": [
    { id: "E.1–E.5", name: "Solar PV System", unit: "kWp", decimal: true, tiers: [[1, 1500], [5, 5000], [100, 10000], [1000, 15000], [Infinity, 20000]], note: "Off-grid, grid-tie or hybrid. The tariff covers single-phase systems up to 5 kWp and 3-phase systems above that. 1 MW = 1,000 kWp." }
  ],
  "Medical": [
    { id: "F.1", name: "High-End Medical Systems", unit: "systems", each: 30000, note: "Radiology (MRI, CT scan, X-ray, ultrasound and similar), laboratory analyzers, operating room hybrid systems." },
    { id: "F.2", name: "Medium-End Medical Systems", unit: "systems", each: 15000, note: "ICU monitoring, telemetry, life support, nurse call, hospital information systems and similar." },
    { id: "F.3", name: "Low-End Medical Systems", unit: "units", each: 10000, note: "Stand-alone units: ventilator, incubator, infant warmer and similar." },
    { id: "F.4", name: "Hospital / Clinic – Level 3", unit: "facilities", each: 20000 },
    { id: "F.5", name: "Hospital / Clinic – Level 2", unit: "facilities", each: 15000 },
    { id: "F.6", name: "Hospital / Clinic – Level 1", unit: "facilities", each: 10000 },
    { id: "F.7", name: "Other Health Facilities", unit: "facilities", each: 5000 }
  ],
  "Subsea": [
    { id: "G.1", name: "International Backbone / Exchange", unit: "Tbps", decimal: true, base: 35000, upto: 4, rate: 10000 },
    { id: "G.2", name: "Regional / Local Backbone or Exchange", unit: "Tbps", decimal: true, base: 20000, upto: 2, rate: 5000 },
    { id: "G.3", name: "Submarine Backbone Fiber", unit: "km", decimal: true, base: 20000, upto: 10, rate: 2000 },
    { id: "G.4", name: "Beach Manhole / Earthing", unit: "sites", each: 10000 }
  ],
  "NTC Requirements": [
    { id: "H.1", name: "Radio Base Station (VHF / UHF)", unit: "handheld portables", base: 9000, upto: 20, rate: 500 },
    { id: "H.2", name: "Radio Repeater Station (VHF / UHF)", unit: "handheld portables", base: 15000, upto: 20, rate: 500 },
    { id: "H.3", name: "P2P & Multipoint Wireless (Outdoor)", unit: "links", base: 9000, upto: 3, rate: 3000 },
    { id: "H.4", name: "TVRO Renewal", unit: "stations", each: 10000 },
    { id: "H.5", name: "AM / FM Miscellaneous Permit", unit: "permits", each: 5000 },
    { id: "H.6", name: "RCE Manufacturer Permit", unit: "years", each: 50000 },
    { id: "H.7", name: "RCE Dealership Permit", unit: "years", each: 20000 },
    { id: "H.8", name: "RCE Service Center Permit", unit: "years", each: 15000 },
    { id: "H.9", name: "CPE Supplier / Dealership Permit", unit: "years", each: 20000 },
    { id: "H.10", name: "Monthly Inventory Report", unit: "monthly reports", each: 5000 },
    { id: "H.11", name: "Maintenance & Repair Permit Renewal", unit: "years", each: 20000 }
  ],
  "Other Services": [
    { id: "I.1", name: "Coast Watch Station / Vessel Tracking", unit: "stations", each: 30000 },
    { id: "I.2", name: "PCAB Technical Employee", unit: "months", each: 50000 },
    { id: "I.3", name: "Bidding – Minimum Acceptance Fee", unit: "bids", each: 5000 },
    { id: "I.4", name: "Site Visit", unit: "visits", each: 1500, note: "Excludes transportation and accommodation." },
    { id: "I.5", name: "Retainership (per month)", unit: "stations", each: 30000, note: "Amount shown is for one month." },
    { id: "I.6", name: "PEZA Certificate of Safety and Reliability", unit: "lots", each: 30000 }
  ]
};

const peso = n => "₱" + n.toLocaleString("en-PH");
const num = n => n.toLocaleString("en-PH");

/* Returns { lines: [[label, amount]], total } or { custom: true } when the tariff has no fee for that size. */
function estimate(sys, qty, extras) {
  if (sys.max && qty > sys.max) return { custom: true };
  const lines = [];
  if (sys.each) {
    const n = Math.ceil(qty);
    lines.push([`${num(n)} ${sys.unit} × ${peso(sys.each)}`, n * sys.each]);
  } else if (sys.tiers) {
    lines.push([`Fee for ${num(qty)} ${sys.unit}`, sys.tiers.find(t => qty <= t[0])[1]]);
  } else {
    const step = sys.step || 1;
    lines.push([`Base fee (up to ${num(sys.upto)} ${sys.unit})`, sys.base]);
    // a partial unit or block counts as a whole one; the tiny offset absorbs decimal rounding noise
    const n = Math.ceil((qty - sys.upto) / step - 1e-9);
    if (n > 0) lines.push([step > 1
      ? `Excess: ${num(n)} × ${peso(sys.rate)} per ${num(step)} ${sys.unit}`
      : `Excess: ${num(n)} ${sys.unit} × ${peso(sys.rate)}`, n * sys.rate]);
  }
  (sys.extras || []).forEach((x, i) => {
    const v = Math.ceil(Math.max(0, (extras[i] || 0) - (x.over || 0)));
    if (!v) return;
    if (x.type === "check") lines.push([x.label, x.rate]);
    else if (x.type === "over") lines.push([`Distance above ${x.over} m: ${num(v)} m × ${peso(x.rate)}`, v * x.rate]);
    else lines.push([`${x.label}: ${num(v)} × ${peso(x.rate)}`, v * x.rate]);
  });
  return { lines, total: lines.reduce((sum, l) => sum + l[1], 0) };
}

(() => {
  const $ = id => document.getElementById(id);
  const pick = $("calcSystem"), qty = $("calcQty"), extrasBox = $("calcExtras");
  const all = Object.values(SYSTEMS).flat();
  const add = (parent, tag, text, cls) => {
    const el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    parent.appendChild(el);
    return el;
  };

  for (const [cat, list] of Object.entries(SYSTEMS)) {
    const group = add(pick, "optgroup");
    group.label = cat;
    list.forEach(s => { add(group, "option", s.name).value = s.id; });
  }

  const current = () => all.find(s => s.id === pick.value);

  function chooseSystem() {
    const sys = current();
    $("calcInputs").hidden = !sys;
    extrasBox.replaceChildren();
    if (sys) {
      $("calcUnit").textContent = `How many ${sys.unit}?`;
      qty.value = sys.upto || 1;
      qty.step = sys.decimal ? "any" : "1";
      qty.min = sys.decimal ? "0" : "1";
      $("calcNote").textContent = sys.note || "";
      $("calcNote").hidden = !sys.note;
      (sys.extras || []).forEach(x => {
        const label = add(extrasBox, "label", "", x.type === "check" ? "calc-check" : "");
        if (x.type !== "check") label.append(x.label);
        const input = add(label, "input");
        input.type = x.type === "check" ? "checkbox" : "number";
        if (x.type === "check") label.append(x.label);
        else { input.min = "0"; input.step = "1"; input.value = "0"; input.inputMode = "numeric"; }
      });
    }
    update();
  }

  function update() {
    const sys = current(), n = Number(qty.value);
    const extras = [...extrasBox.querySelectorAll("input")].map(i => i.type === "checkbox" ? +i.checked : Number(i.value));
    const ready = sys && n > 0;
    const res = ready ? estimate(sys, n, extras) : null;
    const lines = $("calcLines");
    lines.replaceChildren();
    $("calcRequest").hidden = !ready;

    if (!ready) {
      $("calcName").textContent = sys ? sys.name : "No system selected";
      $("calcTotal").textContent = "₱0";
      $("calcMsg").textContent = sys ? "Enter a quantity greater than zero." : "Choose a system to see the estimated fee.";
      return;
    }
    $("calcName").textContent = sys.name;
    $("calcTotal").textContent = res.custom ? "Custom quote" : peso(res.total);
    $("calcMsg").textContent = res.custom
      ? `The tariff only covers up to ${num(sys.max)} ${sys.unit} for this system. Send us the details and we'll quote it for you.`
      : "";
    if (!res.custom) res.lines.forEach(([label, amount]) => {
      const li = add(lines, "li");
      add(li, "span", label);
      add(li, "b", peso(amount));
    });

    // sent along with the request form
    $("reqService").value = `${sys.name} (${sys.id})`;
    $("reqEstimate").value = `Quantity: ${num(n)} ${sys.unit}\n` + (res.custom
      ? "Outside tariff range: needs a custom quotation"
      : res.lines.map(([l, a]) => `${l} = ${peso(a)}`).join("\n") + `\nESTIMATED TOTAL: ${peso(res.total)}`);
  }

  pick.addEventListener("change", chooseSystem);
  $("calcInputs").addEventListener("input", update);
  chooseSystem();
})();
