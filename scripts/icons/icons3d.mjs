// BridgeOne semi-3D feature icon family — original artwork on a 64-unit grid.
// Material tokens: f="P" primary blue, "Q" shaded blue side, "S" light face,
// "A" cyan accent, "W" white detail, "D" deep navy detail. k="X" = stroke.
const cube = (cx, cy, s, top = "S", left = "P", right = "Q") => {
  const w = s * 0.87, h = s * 0.5;
  return `<path f="${left}" d="M${cx - w} ${cy}L${cx} ${cy + h}V${cy + h + s}L${cx - w} ${cy + s}Z"/>` +
    `<path f="${right}" d="M${cx + w} ${cy}L${cx} ${cy + h}V${cy + h + s}L${cx + w} ${cy + s}Z"/>` +
    `<path f="${top}" d="M${cx} ${cy - h}L${cx + w} ${cy}L${cx} ${cy + h}L${cx - w} ${cy}Z"/>`;
};
const lines = (x, y, w, n, gap = 6, f = "W", hgt = 2.4) =>
  Array.from({ length: n }, (_, i) => `<rect f="${f}" x="${x}" y="${y + i * gap}" width="${i === n - 1 ? w * 0.6 : w}" height="${hgt}" rx="1.2"/>`).join("");
const check = (cx, cy, s = 1, k = "W") =>
  `<path k="${k}" sw="${3.2 * s}" fill="none" d="M${cx - 5 * s} ${cy}l${3.5 * s} ${3.5 * s}l${6.5 * s} ${-7 * s}"/>`;

export const ICONS3D = {
  erp: {
    overview: `<rect f="S" x="8" y="12" width="48" height="40" rx="5"/><rect f="P" x="8" y="12" width="48" height="9" rx="4"/><rect f="P" x="15" y="36" width="6" height="10" rx="1.5"/><rect f="P" x="24" y="30" width="6" height="16" rx="1.5"/><rect f="Q" x="33" y="25" width="6" height="21" rx="1.5"/><circle f="A" cx="47" cy="33" r="5.5"/>`,
    finance: `<rect f="S" x="26" y="10" width="28" height="36" rx="4"/>${lines(31, 17, 18, 4, 6, "Q")}<rect f="P" x="9" y="36" width="26" height="12"/><ellipse f="Q" cx="22" cy="48" rx="13" ry="5"/><rect f="P" x="9" y="36" width="26" height="12"/><ellipse f="A" cx="22" cy="36" rx="13" ry="5"/><ellipse f="W" cx="22" cy="36" rx="7" ry="2.2" o=".55"/>`,
    hr: `<circle f="S" cx="42" cy="22" r="7"/><path f="S" d="M30 46c0-7.5 5.4-12 12-12s12 4.5 12 12v2H30z"/><circle f="P" cx="24" cy="24" r="8.5"/><path f="P" d="M9 50c0-9 6.7-14 15-14s15 5 15 14v2H9z"/>`,
    attendance: `<circle f="P" cx="29" cy="31" r="19"/><circle f="S" cx="29" cy="31" r="14"/><path k="D" sw="3" fill="none" d="M29 22v9l6 4"/><circle f="A" cx="46" cy="46" r="10"/>${check(46, 46, 0.9)}`,
    payroll: `<rect f="S" x="10" y="14" width="36" height="12" rx="3"/><rect f="P" x="8" y="20" width="48" height="32" rx="5"/><rect f="Q" x="40" y="30" width="16" height="12" rx="3"/><circle f="A" cx="46" cy="36" r="3.2"/>${lines(15, 30, 16, 2, 7, "W")}`,
    inventory: `${cube(22, 34, 12)}${cube(42, 34, 12)}${cube(32, 18, 12, "S", "P", "Q")}`,
    warehouse: `<path f="P" d="M6 28L32 12l26 16v26H6z"/><path f="Q" d="M6 28L32 12l26 16-4 2L32 17 10 30z"/><rect f="S" x="18" y="32" width="28" height="22" rx="1"/>${lines(21, 37, 22, 3, 6, "Q", 3)}<rect f="A" x="28" y="20" width="8" height="5" rx="1"/>`,
    procurement: `<rect f="S" x="13" y="11" width="34" height="44" rx="5"/><rect f="P" x="23" y="7" width="14" height="9" rx="3"/>${lines(19, 24, 22, 4, 7, "Q")}<circle f="A" cx="45" cy="46" r="10"/>${check(45, 46, 0.9)}`,
    "supply-chain": `<path k="Q" sw="4" fill="none" d="M15 44L32 19L49 44H15"/><circle f="P" cx="15" cy="44" r="8"/><circle f="P" cx="49" cy="44" r="8"/><circle f="A" cx="32" cy="19" r="8"/><circle f="W" cx="15" cy="44" r="3" o=".7"/><circle f="W" cx="49" cy="44" r="3" o=".7"/><circle f="W" cx="32" cy="19" r="3" o=".8"/>`,
    manufacturing: `<path f="P" d="M7 54V30l12 8v-8l12 8v-8l12 8V14h12v40z"/><rect f="Q" x="43" y="14" width="12" height="6"/>${[14, 26, 38].map((x) => `<rect f="S" x="${x}" y="44" width="6" height="5" rx="1"/>`).join("")}<rect f="A" x="47" y="44" width="5" height="10" rx="1"/>`,
    sales: `<rect f="P" x="5" y="18" width="34" height="26" rx="3"/><path f="S" d="M39 26h11l7 9v9H39z"/><rect f="A" x="42" y="29" width="8" height="5" rx="1"/><circle f="D" cx="16" cy="46" r="6"/><circle f="D" cx="47" cy="46" r="6"/><circle f="S" cx="16" cy="46" r="2.4"/><circle f="S" cx="47" cy="46" r="2.4"/>${lines(10, 25, 18, 2, 6, "W")}`,
    assets: `<rect f="S" x="11" y="12" width="42" height="29" rx="3"/><rect f="P" x="15" y="16" width="34" height="21" rx="1.5"/><path f="Q" d="M5 43h54l-3 7H8z"/><path f="A" d="M40 4l12 0 4 4v8L44 28l-12-12z"/><circle f="W" cx="50" cy="10" r="2.2"/>`,
    analytics: `<circle f="S" cx="30" cy="34" r="19"/><path f="P" d="M30 34V15a19 19 0 0 1 19 19z"/><path f="A" d="M34 30V9a21 21 0 0 1 21 21z"/><circle f="W" cx="30" cy="34" r="6" o=".85"/>`,
    reporting: `<rect f="S" x="13" y="8" width="38" height="48" rx="5"/><rect f="P" x="20" y="34" width="6" height="14" rx="1.5"/><rect f="Q" x="29" y="26" width="6" height="22" rx="1.5"/><rect f="A" x="38" y="30" width="6" height="18" rx="1.5"/>${lines(20, 15, 24, 2, 6, "Q")}`,
    approvals: `<path f="P" d="M32 7l21 8v15c0 14-9 22-21 27C20 52 11 44 11 30V15z"/><path f="Q" d="M32 7l21 8v15c0 14-9 22-21 27z" o=".55"/>${check(32, 31, 1.4)}`,
    branches: `<path k="A" sw="3.5" fill="none" d="M32 24v8M16 40v-8h32v8"/><rect f="P" x="23" y="9" width="18" height="15" rx="3"/><rect f="S" x="7" y="40" width="18" height="15" rx="3"/><rect f="S" x="39" y="40" width="18" height="15" rx="3"/><rect f="Q" x="12" y="45" width="8" height="2.5" rx="1"/><rect f="Q" x="44" y="45" width="8" height="2.5" rx="1"/>`,
    workspace: `<rect f="S" x="7" y="11" width="50" height="34" rx="4"/><path f="P" d="M18 38a14 14 0 0 1 28 0z"/><path k="A" sw="3.5" fill="none" d="M32 38l8-9"/><circle f="D" cx="32" cy="38" r="3"/><rect f="Q" x="24" y="48" width="16" height="6" rx="2"/>`,
  },
  crm: {
    leads: `<path f="P" d="M9 11h46L38 32v18l-12 6V32z"/><path f="Q" d="M32 11h23L38 32v18l-6 3z" o=".6"/><circle f="A" cx="32" cy="7" r="4"/>`,
    customers: `<rect f="S" x="7" y="13" width="50" height="38" rx="5"/><circle f="P" cx="22" cy="28" r="6.5"/><path f="P" d="M12 44c0-6 4.5-9 10-9s10 3 10 9z"/>${lines(37, 25, 14, 3, 6, "Q")}`,
    pipeline: `${[8, 25, 42].map((x) => `<rect f="S" x="${x}" y="10" width="14" height="44" rx="3"/>`).join("")}<rect f="P" x="10" y="16" width="10" height="9" rx="2"/><rect f="P" x="10" y="28" width="10" height="9" rx="2"/><rect f="P" x="27" y="16" width="10" height="9" rx="2"/><rect f="A" x="44" y="16" width="10" height="9" rx="2"/>`,
    opportunity: `<circle f="P" cx="30" cy="34" r="20"/><circle f="S" cx="30" cy="34" r="14"/><circle f="P" cx="30" cy="34" r="8"/><circle f="A" cx="30" cy="34" r="3.2"/><path k="D" sw="3.2" fill="none" d="M30 34L52 12M45 11h7v7"/>`,
    "follow-up": `<rect f="S" x="9" y="13" width="44" height="40" rx="5"/><rect f="P" x="9" y="13" width="44" height="11" rx="4"/>${[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => `<rect f="Q" x="${15 + c * 8}" y="${29 + r * 7}" width="4" height="4" rx="1" o=".7"/>`).join("")).join("")}<circle f="A" cx="47" cy="47" r="10"/><path k="W" sw="2.8" fill="none" d="M47 41v6l4 2.5"/>`,
    tasks: `<rect f="S" x="11" y="9" width="42" height="46" rx="5"/>${[17, 29, 41].map((y, i) => `<rect f="${i < 2 ? "P" : "Q"}" x="17" y="${y}" width="8" height="8" rx="2"/><rect f="Q" x="29" y="${y + 2.5}" width="18" height="3" rx="1.5" o=".7"/>`).join("")}${check(21, 21, 0.55)}${check(21, 33, 0.55)}`,
    "sales-analytics": `<rect f="S" x="7" y="11" width="50" height="42" rx="5"/><path k="P" sw="4" fill="none" d="M14 42l10-10 8 6 16-17"/><circle f="A" cx="48" cy="21" r="5"/><rect f="Q" x="14" y="46" width="36" height="2.5" rx="1.2" o=".5"/>`,
    communication: `<path f="S" d="M28 22h26a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3h-4v7l-8-7H28a3 3 0 0 1-3-3V25a3 3 0 0 1 3-3z"/><path f="P" d="M10 10h28a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H20l-9 8v-8h-1a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z"/>${[16, 24, 32].map((x) => `<circle f="W" cx="${x}" cy="22.5" r="2.4"/>`).join("")}`,
    relationships: `<circle k="P" sw="7" fill="none" cx="24" cy="32" r="13"/><circle k="A" sw="7" fill="none" cx="40" cy="32" r="13"/><path k="P" sw="7" fill="none" d="M32.3 21.5a13 13 0 0 1 0 21"/>`,
    deals: `<rect f="S" x="23" y="9" width="18" height="12" rx="3"/><rect f="D" x="27" y="13" width="10" height="8" rx="1" o=".35"/><rect f="P" x="7" y="19" width="50" height="34" rx="5"/><rect f="Q" x="7" y="32" width="50" height="5"/><rect f="A" x="27" y="29" width="10" height="10" rx="2"/>`,
  },
  services: {
    web: `<rect f="S" x="6" y="11" width="52" height="42" rx="5"/><rect f="P" x="6" y="11" width="52" height="9" rx="4"/>${[11, 16, 21].map((x) => `<circle f="W" cx="${x}" cy="15.5" r="1.6"/>`).join("")}<rect f="Q" x="12" y="26" width="24" height="16" rx="2" o=".8"/>${lines(40, 27, 12, 3, 5, "Q")}<path f="A" d="M42 38l13 5-5.5 2-2 5.5z"/>`,
    mobile: `<rect f="P" x="19" y="5" width="26" height="54" rx="6"/><rect f="S" x="22.5" y="11" width="19" height="40" rx="2"/><rect f="A" x="26" y="16" width="12" height="9" rx="1.5"/>${lines(26, 29, 12, 3, 5, "Q")}<rect f="W" x="28" y="54" width="8" height="2" rx="1"/>`,
    software: `<rect f="S" x="6" y="11" width="52" height="42" rx="5"/><path k="P" sw="4.5" fill="none" d="M22 23l-9 9 9 9M42 23l9 9-9 9"/><path k="A" sw="4.5" fill="none" d="M35 19l-6 26"/>`,
    ecommerce: `<path f="P" d="M12 20h45l-6 22H18z"/><path k="Q" sw="4" fill="none" d="M4 12h8l6 30h33"/><circle f="D" cx="22" cy="51" r="4.5"/><circle f="D" cx="47" cy="51" r="4.5"/><rect f="A" x="27" y="26" width="10" height="9" rx="2"/>`,
    cloud: `<path f="P" d="M18 50a12 12 0 0 1-1.5-23.9A16 16 0 0 1 47 28.5 10.8 10.8 0 0 1 46 50z"/><path f="S" d="M18 50a12 12 0 0 1-8.5-3.5h44a10.7 10.7 0 0 1-7.5 3.5z" o=".5"/><path k="W" sw="3.5" fill="none" d="M32 45V31M26 37l6-6 6 6"/>`,
    api: `<path k="Q" sw="3.5" fill="none" d="M32 32L15 18M32 32l17-14M32 32v18"/><circle f="A" cx="32" cy="32" r="9"/><circle f="P" cx="15" cy="17" r="7"/><circle f="P" cx="49" cy="17" r="7"/><circle f="S" cx="32" cy="51" r="7"/><circle f="W" cx="32" cy="32" r="3.5"/>`,
    automation: `<path f="P" d="M27 8h10l1.5 6 4.6 2.6 6-1.8 5 8.6-4.4 4.4v5.4l4.4 4.4-5 8.6-6-1.8-4.6 2.6-1.5 6H27l-1.5-6-4.6-2.6-6 1.8-5-8.6 4.4-4.4v-5.4L10 23.4l5-8.6 6 1.8 4.6-2.6z"/><circle f="S" cx="32" cy="32" r="9"/><circle f="A" cx="32" cy="32" r="4"/>`,
    transformation: `<path f="A" d="M32 38l24 10-24 10L8 48z" o=".9"/><path f="Q" d="M32 26l24 10-24 10L8 36z"/><path f="P" d="M32 14l24 10-24 10L8 24z"/><path f="S" d="M32 14l24 10-24 10z" o=".35"/>`,
    design: `<path f="P" d="M32 7C17 7 7 18 7 31c0 13 10 25 22 25 5 0 6-3 4-6s0-7 4-7h7c7 0 13-5 13-12C57 17 46 7 32 7z"/>${[[19, 26, "A"], [28, 17, "S"], [40, 17, "W"], [47, 28, "S"]].map(([x, y, f]) => `<circle f="${f}" cx="${x}" cy="${y}" r="4.2"/>`).join("")}`,
    video: `<rect f="S" x="6" y="12" width="52" height="34" rx="5"/><path f="P" d="M27 20v18l15-9z"/><rect f="Q" x="18" y="50" width="28" height="4" rx="2"/><circle f="A" cx="50" cy="19" r="3"/>`,
    pos: `<rect f="P" x="12" y="7" width="40" height="30" rx="4"/><rect f="S" x="16" y="11" width="32" height="20" rx="2"/>${lines(20, 15, 18, 2, 6, "Q")}<path f="Q" d="M8 41h48l-3 15H11z"/><rect f="A" x="38" y="44" width="10" height="5" rx="1.5"/>`,
  },
  integrations: {
    payments: `<rect f="P" x="6" y="15" width="46" height="31" rx="5"/><rect f="D" x="6" y="22" width="46" height="6" o=".55"/><rect f="S" x="12" y="35" width="14" height="4" rx="2"/><rect f="S" x="14" y="23" width="44" height="29" rx="5" o=".0"/><circle f="A" cx="50" cy="45" r="9"/><circle f="W" cx="50" cy="45" r="3.5" o=".7"/>`,
    messaging: `<path f="P" d="M10 12h44a3 3 0 0 1 3 3v24a3 3 0 0 1-3 3H26l-11 9v-9h-5a3 3 0 0 1-3-3V15a3 3 0 0 1 3-3z"/>${lines(15, 20, 30, 3, 7, "W")}`,
    identity: `<rect f="S" x="6" y="13" width="52" height="38" rx="5"/><circle f="P" cx="22" cy="29" r="6.5"/><path f="P" d="M12 44c0-6 4.5-9 10-9s10 3 10 9z"/>${lines(37, 25, 15, 3, 6, "Q")}<circle f="A" cx="52" cy="15" r="7"/>${check(52, 15, 0.6)}`,
    spreadsheet: `<rect f="S" x="9" y="9" width="46" height="46" rx="5"/><rect f="P" x="9" y="9" width="46" height="11" rx="4"/>${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<rect f="${r === 1 && c === 1 ? "A" : "Q"}" x="${14 + c * 13.5}" y="${25 + r * 9.5}" width="10" height="6" rx="1" o="${r === 1 && c === 1 ? 1 : 0.55}"/>`).join("")).join("")}`,
    workflow: `<rect f="P" x="7" y="9" width="18" height="16" rx="3"/><rect f="S" x="39" y="24" width="18" height="16" rx="3"/><rect f="A" x="7" y="40" width="18" height="16" rx="3"/><path k="Q" sw="3.5" fill="none" d="M25 17h8a6 6 0 0 1 6 6v9M39 32h-8a6 6 0 0 0-6 6v10"/>`,
    database: `<ellipse f="S" cx="32" cy="14" rx="20" ry="7"/><path f="P" d="M12 14v36c0 4 9 7 20 7s20-3 20-7V14c0 4-9 7-20 7s-20-3-20-7z"/><path f="Q" d="M12 26c0 4 9 7 20 7s20-3 20-7v3c0 4-9 7-20 7s-20-3-20-7zM12 38c0 4 9 7 20 7s20-3 20-7v3c0 4-9 7-20 7s-20-3-20-7z"/><circle f="A" cx="44" cy="44" r="2.5"/>`,
  },
  industries: {
    manufacturing: `<path f="P" d="M7 54V30l12 8v-8l12 8v-8l12 8V14h12v40z"/><rect f="Q" x="43" y="14" width="12" height="6"/>${[14, 26, 38].map((x) => `<rect f="S" x="${x}" y="44" width="6" height="5" rx="1"/>`).join("")}<rect f="A" x="47" y="44" width="5" height="10" rx="1"/>`,
    retail: `<path f="P" d="M8 24l4-13h40l4 13z"/><path f="S" d="M8 24a6 6 0 0 0 12 0 6 6 0 0 0 12 0 6 6 0 0 0 12 0 6 6 0 0 0 12 0z"/><rect f="S" x="11" y="30" width="42" height="24" rx="2"/><rect f="Q" x="27" y="38" width="10" height="16" rx="1"/><rect f="A" x="16" y="36" width="8" height="7" rx="1"/>`,
    distribution: `<rect f="P" x="5" y="18" width="34" height="26" rx="3"/><path f="S" d="M39 26h11l7 9v9H39z"/><rect f="A" x="42" y="29" width="8" height="5" rx="1"/><circle f="D" cx="16" cy="46" r="6"/><circle f="D" cx="47" cy="46" r="6"/><circle f="S" cx="16" cy="46" r="2.4"/><circle f="S" cx="47" cy="46" r="2.4"/>`,
    corporate: `<rect f="P" x="13" y="8" width="26" height="48" rx="2"/><rect f="S" x="39" y="24" width="14" height="32" rx="2"/>${[0, 1, 2, 3, 4].map((r) => `<rect f="W" x="18" y="${14 + r * 8}" width="5" height="4" rx="1" o=".8"/><rect f="W" x="29" y="${14 + r * 8}" width="5" height="4" rx="1" o=".8"/>`).join("")}<rect f="A" x="43" y="30" width="6" height="4" rx="1"/>`,
    logistics: `<path f="P" d="M6 38h52l-6 14H12z"/><rect f="S" x="14" y="24" width="30" height="14" rx="2"/><rect f="A" x="18" y="28" width="8" height="6" rx="1"/><rect f="Q" x="30" y="28" width="10" height="6" rx="1"/><path k="Q" sw="3" fill="none" d="M29 24V12h9"/>`,
    professional: `<rect f="S" x="23" y="9" width="18" height="12" rx="3"/><rect f="D" x="27" y="13" width="10" height="8" rx="1" o=".35"/><rect f="P" x="7" y="19" width="50" height="34" rx="5"/><rect f="Q" x="7" y="32" width="50" height="5"/><rect f="A" x="27" y="29" width="10" height="10" rx="2"/>`,
  },
  general: {
    security: `<path f="P" d="M32 7l21 8v15c0 14-9 22-21 27C20 52 11 44 11 30V15z"/><rect f="S" x="23" y="29" width="18" height="14" rx="2"/><path k="S" sw="3.5" fill="none" d="M26.5 29v-4a5.5 5.5 0 0 1 11 0v4"/><circle f="Q" cx="32" cy="36" r="2.4"/>`,
    language: `<circle f="P" cx="30" cy="32" r="21"/><path k="S" sw="2.6" fill="none" d="M9 32h42M30 11c6 6 8.5 13 8.5 21s-2.5 15-8.5 21c-6-6-8.5-13-8.5-21s2.5-15 8.5-21"/><circle f="A" cx="49" cy="15" r="7"/>`,
    scale: `<rect f="Q" x="8" y="40" width="12" height="14" rx="2"/><rect f="P" x="26" y="28" width="12" height="26" rx="2"/><rect f="A" x="44" y="14" width="12" height="40" rx="2"/>`,
    support: `<circle f="S" cx="32" cy="30" r="18"/><path k="P" sw="5" fill="none" d="M14 32v-2a18 18 0 0 1 36 0v2"/><rect f="P" x="9" y="30" width="10" height="16" rx="3"/><rect f="P" x="45" y="30" width="10" height="16" rx="3"/><path k="A" sw="3" fill="none" d="M50 46c0 6-6 9-14 9"/><circle f="A" cx="34" cy="55" r="3"/>`,
    lifecycle: `<path k="P" sw="6" fill="none" d="M50 26A20 20 0 1 0 52 38"/><path f="P" d="M44 22l10 2 1-10z"/><circle f="A" cx="32" cy="32" r="7"/>`,
    privacy: `<rect f="P" x="12" y="27" width="40" height="29" rx="5"/><path k="S" sw="5" fill="none" d="M20 27v-6a12 12 0 0 1 24 0v6"/><circle f="A" cx="32" cy="40" r="4.5"/><rect f="A" x="30.5" y="42" width="3" height="7" rx="1.5"/>`,
  },
};
