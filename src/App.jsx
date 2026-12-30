import React, { useMemo, useState } from "react";
import { Clapperboard, WandSparkles, Download, Plus, Trash2, Film, Settings2, FileText, Sparkles } from "lucide-react";

const initialProject = {
  title: "Proyek Animasi Baru",
  genre: "Petualangan",
  style: "Animasi 3D sinematik",
  duration: 90,
  ratio: "9:16",
  language: "Indonesia",
  story: "Seorang tokoh utama menghadapi ancaman besar dan harus menyelamatkan orang-orang yang ia sayangi."
};

function createScenes(duration) {
  const total = Math.max(1, Math.min(40, Math.ceil(Number(duration || 90) / 15)));
  return Array.from({ length: total }, (_, i) => ({
    id: i + 1,
    seconds: Math.min(15, Number(duration || 90) - i * 15),
    beat: ["Pembuka dan pengenalan dunia", "Pemicu konflik", "Ancaman mulai terlihat", "Tokoh mengambil keputusan", "Konflik memuncak", "Penyelesaian dan penutup"][i % 6],
    visual: "Wide cinematic shot, expressive character animation, detailed environment, consistent character design.",
    dialogue: ""
  }));
}

export default function App() {
  const [project, setProject] = useState(initialProject);
  const [scenes, setScenes] = useState(createScenes(90));
  const [active, setActive] = useState("project");
  const update = (key, value) => setProject(p => ({ ...p, [key]: value }));

  const production = useMemo(() => ({
    project,
    scenes: scenes.map(scene => ({
      ...scene,
      prompt: `Create a ${scene.seconds}-second ${project.style} animation in ${project.ratio}. Genre: ${project.genre}. Scene: ${scene.beat}. Visual direction: ${scene.visual} Story context: ${project.story} Keep character appearance, clothing, proportions, lighting and environment consistent across all scenes. Dialogue language: ${project.language}. No text, no watermark.`
    })),
    continuity: [
      "Pertahankan desain karakter, pakaian, warna, dan proporsi di semua adegan.",
      "Pertahankan lokasi, waktu, arah cahaya, dan palet warna kecuali cerita menyatakan perubahan.",
      "Gunakan transisi yang menyambungkan gerakan dan arah pandang antaradegan."
    ]
  }), [project, scenes]);

  const download = () => {
    const blob = new Blob([JSON.stringify(production, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai-animation-production.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const regenerate = () => setScenes(createScenes(project.duration));

  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-icon"><Clapperboard size={22}/></span><div><b>ANIMATION</b><small>STUDIO / AI WORKSPACE</small></div></div>
      <nav>
        <button className={active === "project" ? "selected" : ""} onClick={() => setActive("project")}><Film size={18}/> Produksi</button>
        <button className={active === "scenes" ? "selected" : ""} onClick={() => setActive("scenes")}><WandSparkles size={18}/> Storyboard</button>
        <button className={active === "export" ? "selected" : ""} onClick={() => setActive("export")}><FileText size={18}/> Ekspor</button>
      </nav>
      <div className="side-note"><Sparkles size={17}/><b>AI production workflow</b><p>Rancang cerita, pecah adegan, lalu ekspor prompt untuk model video pilihanmu.</p></div>
      <small className="version">VERSION 1.0 · WEB</small>
    </aside>

    <main>
      <header><div><span className="eyebrow">WORKSPACE / PROJECT 001</span><h1>{project.title}</h1></div><button className="primary" onClick={download}><Download size={17}/> Unduh paket</button></header>

      {active === "project" && <>
        <section className="hero">
          <div><span className="eyebrow">PRODUCTION CONTROL</span><h2>Ubah ide menjadi<br/><em>rencana produksi.</em></h2><p>Atur fondasi cerita dan format. Studio akan menyusun storyboard awal yang bisa kamu edit.</p></div>
          <div className="hero-art"><div className="orb">AI</div><span>STORY → SCENE → PROMPT</span></div>
        </section>
        <section className="panel">
          <div className="panel-head"><div><span className="eyebrow">01 / PROJECT SETUP</span><h3>Pengaturan proyek</h3></div><Settings2 size={20}/></div>
          <div className="form-grid">
            <label>Judul proyek<input value={project.title} onChange={e => update("title", e.target.value)}/></label>
            <label>Genre<select value={project.genre} onChange={e => update("genre", e.target.value)}>{["Petualangan","Aksi","Komedi","Fantasi","Horor","Sci-fi","Drama","Bebas"].map(x => <option key={x}>{x}</option>)}</select></label>
            <label>Gaya visual<select value={project.style} onChange={e => update("style", e.target.value)}>{["Animasi 3D sinematik","Roblox animation","Minecraft cinematic","Anime 2D","Stop motion","Kartun 3D"].map(x => <option key={x}>{x}</option>)}</select></label>
            <label>Durasi (detik)<input type="number" min="15" max="600" step="15" value={project.duration} onChange={e => update("duration", e.target.value)}/></label>
            <label>Rasio video<select value={project.ratio} onChange={e => update("ratio", e.target.value)}><option>9:16</option><option>16:9</option><option>1:1</option></select></label>
            <label>Bahasa dialog<select value={project.language} onChange={e => update("language", e.target.value)}><option>Indonesia</option><option>English</option></select></label>
            <label className="wide">Premis cerita<textarea rows="4" value={project.story} onChange={e => update("story", e.target.value)}/></label>
          </div>
          <div className="actions"><button className="primary" onClick={() => { regenerate(); setActive("scenes"); }}><WandSparkles size={17}/> Buat storyboard</button></div>
        </section>
      </>}

      {active === "scenes" && <section className="panel">
        <div className="panel-head"><div><span className="eyebrow">02 / STORYBOARD</span><h3>Daftar adegan</h3></div><button className="secondary" onClick={() => setScenes(s => [...s, { id: Date.now(), seconds: 15, beat: "Adegan baru", visual: "Cinematic animation shot.", dialogue: "" }])}><Plus size={16}/> Tambah</button></div>
        <div className="scene-list">{scenes.map((scene, i) => <article className="scene" key={scene.id}>
          <div className="scene-no">{String(i + 1).padStart(2, "0")}</div>
          <div className="scene-body">
            <input className="scene-title" value={scene.beat} onChange={e => setScenes(a => a.map(x => x.id === scene.id ? { ...x, beat: e.target.value } : x))}/>
            <textarea value={scene.visual} onChange={e => setScenes(a => a.map(x => x.id === scene.id ? { ...x, visual: e.target.value } : x))}/>
            <input placeholder="Dialog (opsional)" value={scene.dialogue} onChange={e => setScenes(a => a.map(x => x.id === scene.id ? { ...x, dialogue: e.target.value } : x))}/>
          </div>
          <div className="scene-side"><span>{scene.seconds}s</span><button className="icon-btn" aria-label="Hapus adegan" onClick={() => setScenes(a => a.filter(x => x.id !== scene.id))}><Trash2 size={16}/></button></div>
        </article>)}</div>
        <div className="actions"><button className="primary" onClick={() => setActive("export")}>Lanjut ke ekspor <Download size={16}/></button></div>
      </section>}

      {active === "export" && <section className="panel">
        <div className="panel-head"><div><span className="eyebrow">03 / EXPORT</span><h3>Paket produksi</h3></div><Download size={20}/></div>
        <p className="muted">File JSON berisi konfigurasi proyek, daftar adegan, instruksi kontinuitas, dan prompt dasar untuk tiap adegan. Gunakan prompt ini di layanan generasi video pilihanmu.</p>
        <div className="stats"><div><strong>{scenes.length}</strong><span>Adegan</span></div><div><strong>{project.duration}s</strong><span>Target durasi</span></div><div><strong>{project.ratio}</strong><span>Rasio</span></div></div>
        <div className="export-preview"><b>Isi paket</b><p>project settings · storyboard · scene prompts · continuity instructions</p></div>
        <button className="primary" onClick={download}><Download size={17}/> Unduh JSON produksi</button>
      </section>}

      <footer>AI ANIMATION STUDIO <span>Prototype · Generasi video memerlukan provider/API eksternal.</span></footer>
    </main>
  </div>;
}