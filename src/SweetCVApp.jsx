import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Sparkles,
  User,
  Briefcase,
  GraduationCap,
  Languages,
  Image as ImageIcon,
  Settings,
  Palette,
  Shield,
  Lock,
  FileText,
  Wand2,
  Linkedin,
  Globe2,
  Smartphone,
  Monitor,
  LayoutTemplate,
  Save,
  Menu,
} from "lucide-react";

const mainLanguages = ["English", "Ελληνικά", "Deutsch", "Français", "Español"];
const worldLanguages = [
  "Italiano", "Português", "Nederlands", "Shqip", "Türkçe", "العربية", "中文", "日本語", "한국어",
  "Polski", "Română", "Українська", "Русский", "हिन्दी", "Svenska", "Norsk", "Dansk", "Suomi",
];

const templates = [
  "Simple", "Professional", "Creative", "Friendly", "Corporate", "Luxury", "Student", "Tech", "Healthcare", "Hospitality", "Minimal", "Modern",
];

const jobModes = ["Any Job", "Corporate", "Healthcare", "Fashion", "Student", "Tech", "Hospitality", "Warehouse", "Sales", "Ausbildung"];

export default function SweetCVApp() {
  const [activeTab, setActiveTab] = useState("editor");
  const [template, setTemplate] = useState("Professional");
  const [jobMode, setJobMode] = useState("Any Job");
  const [appLanguage, setAppLanguage] = useState("English");
  const [cvLanguage, setCvLanguage] = useState("English");
  const [accent, setAccent] = useState("#8E7CC3");
  const [photo, setPhoto] = useState(null);
  const [showPhoto, setShowPhoto] = useState(true);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [form, setForm] = useState({
    fullName: "Andi Zika",
    title: "Motivated Candidate",
    email: "andizika933@gmail.com",
    phone: "0123456789",
    location: "Heidenheim an der Brenz, Germany",
    summary: "Reliable and motivated person with experience in service and care. I enjoy teamwork, communication and learning new skills.",
    experience: "Service / Care Assistant\n- Customer support and communication\n- Daily support tasks\n- Teamwork and responsibility",
    education: "School Education\nCompleted school education",
    skills: "Teamwork, Reliability, Communication, Organization, Motivation",
    languages: "Greek: Native\nAlbanian: Native\nGerman: A2/B1\nEnglish: Good",
    links: "LinkedIn: linkedin.com/in/your-profile\nPortfolio: yourwebsite.com",
  });

  const skillList = useMemo(() => form.skills.split(",").map((s) => s.trim()).filter(Boolean), [form.skills]);

  function updateField(field, value) { setForm((prev) => ({ ...prev, [field]: value })); }
  function handlePhoto(e) { const file = e.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => setPhoto(reader.result); reader.readAsDataURL(file); }
  function downloadPDF() { window.print(); }

  const navItems = [["editor", "CV Editor", FileText], ["templates", "Templates", LayoutTemplate], ["settings", "Settings", Settings], ["ai", "AI Tools", Wand2], ["privacy", "Privacy", Shield], ["account", "Account", Save]];

  return <div className="min-h-screen bg-[#FBFAFF] text-[#2C2A36]"><style>{`@media print { .no-print { display: none !important; } body { background: white; } }`}</style><header className="sticky top-0 z-30 border-b border-purple-100 bg-white/80 backdrop-blur-xl no-print"><div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8"><div className="flex items-center gap-3"><SweetLogo compact /><div><h1 className="text-xl font-bold tracking-tight">Sweet CV</h1><p className="hidden text-xs text-zinc-500 sm:block">Create your future</p></div></div><nav className="hidden items-center gap-2 lg:flex">{navItems.map(([id, label]) => <button key={id} onClick={() => setActiveTab(id)} className={`rounded-2xl px-4 py-2 text-sm transition ${activeTab === id ? "bg-purple-100 text-purple-800" : "hover:bg-zinc-100"}`}>{label}</button>)}</nav><div className="flex items-center gap-2"><button onClick={downloadPDF} className="hidden items-center rounded-2xl bg-[#8E7CC3] px-4 py-2 text-white hover:bg-[#7E6CB5] md:flex"><Download className="mr-2" size={16} /> Export PDF</button><button onClick={() => setMobileMenu(!mobileMenu)} className="rounded-xl p-2 lg:hidden"><Menu /></button></div></div>{mobileMenu && <div className="grid gap-2 border-t border-purple-100 bg-white p-3 lg:hidden">{navItems.map(([id, label, Icon]) => <button key={id} onClick={() => { setActiveTab(id); setMobileMenu(false); }} className="flex items-center gap-2 rounded-xl p-3 text-left hover:bg-purple-50"><Icon size={17} /> {label}</button>)}</div>}</header><main className="mx-auto max-w-7xl px-4 py-6 md:px-8"><section className="mb-6 grid gap-4 lg:grid-cols-[1fr_360px] no-print"><motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl bg-gradient-to-br from-white to-purple-50 p-6 shadow-sm ring-1 ring-purple-100"><div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between"><div><div className="mb-3"><SweetLogo /></div><h2 className="text-3xl font-bold md:text-5xl">Build a CV that feels sweet, clean and professional.</h2><p className="mt-3 max-w-2xl text-zinc-600">A global CV builder for desktop, mobile and browser with templates, AI tools, privacy options and worldwide language support.</p></div></div></motion.div><Card className="rounded-3xl shadow-sm"><CardContent className="space-y-3 p-5"><Feature icon={<Monitor />} title="Desktop & Browser" text="Responsive web app layout." /><Feature icon={<Smartphone />} title="Mobile Ready" text="Works cleanly on small screens." /><Feature icon={<Globe2 />} title="Global Languages" text="5 main languages + worldwide language list." /></CardContent></Card></section>{activeTab === "editor" && <div className="grid gap-6 lg:grid-cols-[420px_1fr]"><Card className="rounded-3xl shadow-sm no-print"><CardContent className="space-y-5 p-5"><PanelTitle icon={<FileText />} title="CV Editor" text="Fill the form and preview your CV instantly." /><Select label="Template" value={template} options={templates} onChange={setTemplate} /><Select label="Job mode" value={jobMode} options={jobModes} onChange={setJobMode} /><Select label="CV language" value={cvLanguage} options={[...mainLanguages, ...worldLanguages]} onChange={setCvLanguage} /><ColorInput label="Accent color" value={accent} onChange={setAccent} /><label className="flex cursor-pointer items-center gap-3 rounded-2xl border border-dashed border-purple-200 bg-white p-4 hover:bg-purple-50"><ImageIcon size={20} /><div><div className="font-medium">Add photo</div><div className="text-xs text-zinc-500">Optional profile photo</div></div><input type="file" accept="image/*" onChange={handlePhoto} className="hidden" /></label><Toggle label="Show photo on CV" checked={showPhoto} onChange={setShowPhoto} /><Input label="Full name" value={form.fullName} onChange={(v) => updateField("fullName", v)} /><Input label="Professional title" value={form.title} onChange={(v) => updateField("title", v)} /><Input label="Email" value={form.email} onChange={(v) => updateField("email", v)} /><Input label="Phone" value={form.phone} onChange={(v) => updateField("phone", v)} /><Input label="Location" value={form.location} onChange={(v) => updateField("location", v)} /><Textarea label="Profile summary" value={form.summary} onChange={(v) => updateField("summary", v)} /><Textarea label="Experience" value={form.experience} onChange={(v) => updateField("experience", v)} /><Textarea label="Education" value={form.education} onChange={(v) => updateField("education", v)} /><Textarea label="Skills, separated by commas" value={form.skills} onChange={(v) => updateField("skills", v)} /><Textarea label="Languages" value={form.languages} onChange={(v) => updateField("languages", v)} /><Textarea label="Links" value={form.links} onChange={(v) => updateField("links", v)} /></CardContent></Card><CVPreview form={form} photo={photo} showPhoto={showPhoto} accent={accent} skillList={skillList} template={template} jobMode={jobMode} cvLanguage={cvLanguage} /></div>}{activeTab === "templates" && <TemplatesPage template={template} setTemplate={setTemplate} accent={accent} />}{activeTab === "settings" && <SettingsPage appLanguage={appLanguage} setAppLanguage={setAppLanguage} cvLanguage={cvLanguage} setCvLanguage={setCvLanguage} accent={accent} setAccent={setAccent} />}{activeTab === "ai" && <AIToolsPage />}{activeTab === "privacy" && <PrivacyPage />}{activeTab === "account" && <AccountPage />}</main><div className="fixed bottom-4 left-4 right-4 z-40 md:hidden no-print"><button onClick={downloadPDF} className="flex w-full items-center justify-center rounded-2xl bg-[#8E7CC3] py-4 text-white hover:bg-[#7E6CB5]"><Download className="mr-2" /> Export PDF</button></div></div>;
}

function SweetLogo({ compact = false }) { return <div className={`flex items-center ${compact ? "gap-2" : "gap-3"}`}><svg width={compact ? 48 : 78} height={compact ? 34 : 54} viewBox="0 0 120 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-sm"><path d="M25 28C15 18 7 24 9 39C7 56 16 62 25 52" stroke="#8E7CC3" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/><path d="M95 28C105 18 113 24 111 39C113 56 104 62 95 52" stroke="#8E7CC3" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="60" cy="40" r="27" fill="#FBFAFF" stroke="#8E7CC3" strokeWidth="5"/><text x="42" y="50" fontFamily="Georgia, serif" fontSize="27" fill="#2C2A36">CV</text><path d="M101 10L105 18L113 22L105 26L101 34L97 26L89 22L97 18L101 10Z" fill="#8E7CC3"/></svg>{!compact && <div><div className="text-2xl font-bold tracking-tight"><span className="text-[#8E7CC3]">Sweet</span> CV</div><div className="text-xs uppercase tracking-[0.35em] text-zinc-500">Create your future</div></div>}</div>; }
function CVPreview({ form, photo, showPhoto, accent, skillList, template, jobMode, cvLanguage }) { return <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-3xl bg-zinc-200 p-3 md:p-6 print:bg-white print:p-0"><div className="mx-auto max-w-[850px] overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-zinc-200 print:rounded-none print:shadow-none print:ring-0"><div className="p-8" style={{ background: `linear-gradient(135deg, ${accent}22, #ffffff)` }}><div className="flex flex-col gap-5 sm:flex-row sm:items-center">{showPhoto && (photo ? <img src={photo} alt="Profile" className="h-28 w-28 rounded-3xl object-cover ring-4 ring-white" /> : <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-white/70 ring-4 ring-white"><User size={42} style={{ color: accent }} /></div>)}<div><div className="mb-2 inline-flex rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-600 ring-1 ring-zinc-200">{template} · {jobMode} · {cvLanguage}</div><h2 className="text-4xl font-bold tracking-tight text-zinc-900">{form.fullName}</h2><p className="mt-2 text-lg" style={{ color: accent }}>{form.title}</p><p className="mt-4 text-sm text-zinc-600">{form.email} · {form.phone} · {form.location}</p></div></div></div><div className="grid gap-8 p-8 md:grid-cols-[1fr_280px]"><main className="space-y-7"><Section title="Profile" icon={<User size={18} />} accent={accent}><p className="leading-relaxed text-zinc-700">{form.summary}</p></Section><Section title="Experience" icon={<Briefcase size={18} />} accent={accent}><TextBlock text={form.experience} /></Section><Section title="Education" icon={<GraduationCap size={18} />} accent={accent}><TextBlock text={form.education} /></Section></main><aside className="space-y-7"><Section title="Skills" icon={<Sparkles size={18} />} accent={accent}><div className="flex flex-wrap gap-2">{skillList.map((skill, index) => <span key={index} className="rounded-full px-3 py-1 text-sm" style={{ backgroundColor: `${accent}18`, color: accent }}>{skill}</span>)}</div></Section><Section title="Languages" icon={<Languages size={18} />} accent={accent}><TextBlock text={form.languages} /></Section><Section title="Links" icon={<Linkedin size={18} />} accent={accent}><TextBlock text={form.links} /></Section></aside></div></div></motion.div>; }
function TemplatesPage({ template, setTemplate, accent }) { return <CardGrid title="Templates" subtitle="Choose a style and customize it with any color, photo and layout you want.">{templates.map((t) => <button key={t} onClick={() => setTemplate(t)} className={`rounded-3xl bg-white p-5 text-left shadow-sm ring-1 transition hover:-translate-y-1 hover:shadow-md ${template === t ? "ring-2" : "ring-zinc-200"}`} style={{ borderColor: template === t ? accent : undefined }}><LayoutTemplate style={{ color: accent }} /><h3 className="mt-4 text-lg font-bold">{t}</h3><p className="mt-1 text-sm text-zinc-500">Editable colors, sections, photo and typography.</p></button>)}</CardGrid>; }
function SettingsPage({ appLanguage, setAppLanguage, cvLanguage, setCvLanguage, accent, setAccent }) { return <div className="grid gap-6 lg:grid-cols-2"><CardPanel icon={<User />} title="Profile Settings"><Input label="Display name" value="Andi Zika" onChange={() => { }} /><Input label="Email" value="andizika933@gmail.com" onChange={() => { }} /><Select label="App language" value={appLanguage} options={[...mainLanguages, ...worldLanguages]} onChange={setAppLanguage} /></CardPanel><CardPanel icon={<Palette />} title="CV Customization"><Select label="CV language" value={cvLanguage} options={[...mainLanguages, ...worldLanguages]} onChange={setCvLanguage} /><ColorInput label="Brand accent" value={accent} onChange={setAccent} /><Toggle label="Allow photos in templates" checked onChange={() => { }} /></CardPanel></div>; }
function AIToolsPage(){return <div />;} function PrivacyPage(){return <div />;} function AccountPage(){return <div />;}
function Card({ className = "", children }) { return <div className={`bg-white ring-1 ring-purple-100 ${className}`}>{children}</div>; }
function CardContent({ className = "", children }) { return <div className={className}>{children}</div>; }
function CardGrid({ title, subtitle, children }) { return <div><PanelTitle icon={<Sparkles />} title={title} text={subtitle} /><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div></div>; }
function Feature({ icon, title, text }) { return <div className="flex gap-3 rounded-2xl bg-purple-50 p-3"><div className="text-[#8E7CC3]">{icon}</div><div><div className="font-semibold">{title}</div><div className="text-sm text-zinc-500">{text}</div></div></div>; }
function CardPanel({ icon, title, children }) { return <div className="rounded-3xl bg-white shadow-sm ring-1 ring-purple-100"><div className="space-y-4 p-5"><PanelTitle icon={icon} title={title} />{children}</div></div>; }
function PanelTitle({ icon, title, text }) { return <div className="flex items-start gap-3"><div className="rounded-2xl bg-purple-100 p-2 text-[#8E7CC3]">{icon}</div><div><h2 className="text-xl font-bold">{title}</h2>{text && <p className="text-sm text-zinc-500">{text}</p>}</div></div>; }
function Input({ label, value, onChange }) { return <label className="block space-y-1"><span className="text-sm font-medium text-zinc-700">{label}</span><input value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-purple-400" /></label>; }
function Textarea({ label, value, onChange }) { return <label className="block space-y-1"><span className="text-sm font-medium text-zinc-700">{label}</span><textarea value={value} onChange={(e) => onChange(e.target.value)} rows={4} className="w-full resize-none rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-purple-400" /></label>; }
function Select({ label, value, options, onChange }) { return <label className="block space-y-1"><span className="text-sm font-medium text-zinc-700">{label}</span><select value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-purple-400">{options.map((o) => <option key={o} value={o}>{o}</option>)}</select></label>; }
function ColorInput({ label, value, onChange }) { return <label className="block space-y-1"><span className="text-sm font-medium text-zinc-700">{label}</span><div className="flex gap-2"><input type="color" value={value} onChange={(e) => onChange(e.target.value)} className="h-12 w-16 rounded-xl border border-zinc-200 bg-white p-1" /><input value={value} onChange={(e) => onChange(e.target.value)} className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none focus:border-purple-400" /></div></label>; }
function Toggle({ label, checked, onChange }) { return <label className="flex items-center justify-between rounded-2xl bg-zinc-50 p-3"><span className="text-sm font-medium">{label}</span><input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-5 w-5 accent-[#8E7CC3]" /></label>; }
function Section({ title, icon, accent, children }) { return <section><div className="mb-3 flex items-center gap-2 font-bold uppercase tracking-wide" style={{ color: accent }}>{icon}<h3>{title}</h3></div>{children}</section>; }
function TextBlock({ text }) { return <div className="space-y-1 whitespace-pre-line leading-relaxed text-zinc-700">{text}</div>; }
