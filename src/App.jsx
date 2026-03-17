import { useState } from "react";

const phases = [
  {
    phase: 1,
    title: "Foundation & Volume",
    weeks: "Weeks 1–4",
    goal: "Build work capacity, establish progressive overload base",
    targetGain: "1.5–2 kg",
    accent: "#4caf50",
    schedule: {
      Mon: { label: "Push (Chest/Shoulder/Tricep)", exercises: [
        { name: "Barbell Bench Press", sets: "4×8", note: "Gym" },
        { name: "Incline DB Press", sets: "3×10", note: "Gym" },
        { name: "Overhead Press", sets: "4×8", note: "Gym/Home DB" },
        { name: "Lateral Raises", sets: "3×15", note: "Home/Gym" },
        { name: "Tricep Dips", sets: "3×12", note: "Home" },
        { name: "Cable/Band Pushdown", sets: "3×15", note: "" },
      ]},
      Tue: { label: "Pull (Back/Bicep)", exercises: [
        { name: "Pull-Ups / Weighted Pull-Ups", sets: "4×6-8", note: "Home bar/Gym" },
        { name: "Barbell Row", sets: "4×8", note: "Gym" },
        { name: "Seated Cable Row", sets: "3×10", note: "Gym" },
        { name: "Face Pulls", sets: "3×15", note: "" },
        { name: "Barbell/DB Curl", sets: "3×10", note: "" },
        { name: "Hammer Curl", sets: "3×12", note: "" },
      ]},
      Wed: { label: "Legs", exercises: [
        { name: "Barbell Back Squat", sets: "4×8", note: "Gym" },
        { name: "Romanian Deadlift", sets: "3×10", note: "Gym" },
        { name: "Leg Press", sets: "3×12", note: "Gym" },
        { name: "Walking Lunges", sets: "3×12/leg", note: "Home/Gym" },
        { name: "Calf Raises", sets: "4×20", note: "" },
      ]},
      Thu: { label: "Active Rest / Core", exercises: [
        { name: "Plank", sets: "3×60s", note: "" },
        { name: "Hanging Knee Raises", sets: "3×15", note: "" },
        { name: "Russian Twist", sets: "3×20", note: "" },
        { name: "Light Walk / Yoga", sets: "20–30 min", note: "" },
      ]},
      Fri: { label: "Push (Hypertrophy focus)", exercises: [
        { name: "Incline Barbell Press", sets: "4×10", note: "Gym" },
        { name: "DB Flyes", sets: "3×12", note: "" },
        { name: "Arnold Press", sets: "3×12", note: "" },
        { name: "Cable Lateral Raise", sets: "3×15", note: "" },
        { name: "Close-Grip Bench", sets: "3×10", note: "Gym" },
        { name: "Overhead Tricep Ext", sets: "3×12", note: "" },
      ]},
      Sat: { label: "Pull (Hypertrophy focus)", exercises: [
        { name: "Deadlift", sets: "4×5", note: "Gym" },
        { name: "Single-Arm DB Row", sets: "3×12", note: "" },
        { name: "Lat Pulldown", sets: "3×12", note: "Gym" },
        { name: "Chest-Supported Row", sets: "3×12", note: "" },
        { name: "Concentration Curl", sets: "3×12", note: "" },
        { name: "Reverse Curl", sets: "3×12", note: "" },
      ]},
      Sun: { label: "Full Rest", exercises: [
        { name: "Complete rest & recovery", sets: "", note: "Eat well, sleep 8h" },
      ]},
    },
  },
  {
    phase: 2,
    title: "Intensity & Overload",
    weeks: "Weeks 5–8",
    goal: "Increase load, introduce advanced techniques",
    targetGain: "2–2.5 kg",
    accent: "#ff7043",
    schedule: {
      Mon: { label: "Heavy Push", exercises: [
        { name: "Bench Press (heavy)", sets: "5×5", note: "Gym — increase weight" },
        { name: "Weighted Dips", sets: "4×8", note: "" },
        { name: "DB Shoulder Press", sets: "4×10", note: "" },
        { name: "Cable Crossover", sets: "3×15", note: "" },
        { name: "Skull Crushers", sets: "4×10", note: "Gym" },
      ]},
      Tue: { label: "Heavy Pull", exercises: [
        { name: "Weighted Pull-Ups", sets: "5×5", note: "" },
        { name: "Pendlay Row", sets: "4×6", note: "Gym" },
        { name: "Rack Pulls", sets: "3×6", note: "Gym" },
        { name: "EZ Bar Curl", sets: "4×10", note: "" },
        { name: "Incline DB Curl", sets: "3×12", note: "" },
      ]},
      Wed: { label: "Heavy Legs", exercises: [
        { name: "Squat (heavy)", sets: "5×5", note: "Gym" },
        { name: "Bulgarian Split Squat", sets: "3×10/leg", note: "" },
        { name: "Leg Curl", sets: "3×12", note: "Gym" },
        { name: "Leg Extension", sets: "3×15", note: "Gym" },
        { name: "Seated Calf Raise", sets: "4×20", note: "" },
      ]},
      Thu: { label: "Active Rest / Mobility", exercises: [
        { name: "Foam rolling", sets: "15 min", note: "" },
        { name: "Hip flexor & chest stretch", sets: "10 min", note: "" },
        { name: "Core circuit", sets: "3 rounds", note: "" },
      ]},
      Fri: { label: "Upper Body Volume", exercises: [
        { name: "Push Press", sets: "4×8", note: "Gym" },
        { name: "Cable Row + superset Pulldown", sets: "4×12", note: "" },
        { name: "Incline Curl", sets: "3×12", note: "" },
        { name: "Lateral + Front Raise Combo", sets: "3×12", note: "" },
        { name: "Tricep Circuit (3 moves)", sets: "3×15ea", note: "" },
      ]},
      Sat: { label: "Leg Volume + Deadlift", exercises: [
        { name: "Conventional Deadlift", sets: "4×6", note: "Gym" },
        { name: "Hack Squat", sets: "3×12", note: "Gym" },
        { name: "Stiff-Leg Deadlift", sets: "3×12", note: "" },
        { name: "Glute Bridge", sets: "3×15", note: "Home" },
        { name: "Calf Raises (heavy)", sets: "5×15", note: "" },
      ]},
      Sun: { label: "Rest", exercises: [
        { name: "Complete rest, sleep 8h, eat at surplus", sets: "", note: "" },
      ]},
    },
  },
  {
    phase: 3,
    title: "Peak & Consolidate",
    weeks: "Weeks 9–12",
    goal: "Maximise muscle retention, hit peak strength",
    targetGain: "2–2.5 kg",
    accent: "#5c6bc0",
    schedule: {
      Mon: { label: "Max Effort Upper Push", exercises: [
        { name: "Bench Press — work to heavy triple", sets: "Ramp to 3RM", note: "Gym" },
        { name: "Incline DB Press", sets: "4×8", note: "" },
        { name: "Machine Chest Fly", sets: "3×15", note: "" },
        { name: "Seated DB Press", sets: "4×10", note: "" },
        { name: "Lateral Raise drop set", sets: "3×failure", note: "" },
      ]},
      Tue: { label: "Max Effort Upper Pull", exercises: [
        { name: "Weighted Pull-Up — 3RM", sets: "Ramp to 3RM", note: "" },
        { name: "Barbell Row", sets: "4×6", note: "" },
        { name: "Cable Row + Pulldown superset", sets: "3×10+10", note: "" },
        { name: "DB Curl — 21s technique", sets: "3 sets", note: "" },
        { name: "Hammer + Reverse Curl superset", sets: "3×12", note: "" },
      ]},
      Wed: { label: "Max Effort Legs", exercises: [
        { name: "Squat — ramp to 3RM", sets: "Ramp to 3RM", note: "Gym" },
        { name: "Pause Squat", sets: "3×5", note: "" },
        { name: "Nordic Hamstring Curl", sets: "3×8", note: "" },
        { name: "Bulgarian Split Squat", sets: "3×8/leg", note: "" },
        { name: "Calf Raises", sets: "5×20", note: "" },
      ]},
      Thu: { label: "Active Rest", exercises: [
        { name: "Swimming / light jog", sets: "20 min", note: "" },
        { name: "Full body stretch", sets: "20 min", note: "" },
      ]},
      Fri: { label: "Volume Upper (Pump)", exercises: [
        { name: "Push-Pull superset ×4", sets: "4 rounds", note: "DB Press + Row" },
        { name: "Bicep + Tricep superset", sets: "4×12", note: "" },
        { name: "Face Pull", sets: "3×20", note: "" },
        { name: "Rear delt fly", sets: "3×15", note: "" },
      ]},
      Sat: { label: "Deadlift + Posterior", exercises: [
        { name: "Deadlift — ramp to 3RM", sets: "Ramp to 3RM", note: "Gym" },
        { name: "Good Mornings", sets: "3×12", note: "" },
        { name: "Glute-Ham Raise", sets: "3×10", note: "Gym" },
        { name: "Leg Press (high foot)", sets: "3×15", note: "" },
        { name: "Calf Raises", sets: "4×20", note: "" },
      ]},
      Sun: { label: "Rest", exercises: [
        { name: "Full rest. Meal prep for the week.", sets: "", note: "" },
      ]},
    },
  },
];

const proteinFoods = [
  { name: "Soya Chunks (Meal Maker)", protein: "52g/100g", cost: "₹80–100/kg", note: "Best value protein in Kerala" },
  { name: "Whole Eggs", protein: "6g/egg", cost: "₹7–8/egg", note: "6 eggs = ₹45, 36g protein" },
  { name: "Sardines (Mathi)", protein: "25g/100g", cost: "₹80–120/kg", note: "Kerala staple, very affordable" },
  { name: "Mackerel (Ayala)", protein: "22g/100g", cost: "₹150–200/kg", note: "High omega-3 + protein" },
  { name: "Chicken Breast", protein: "31g/100g", cost: "₹180–220/kg", note: "250g = ₹50, 75g protein" },
  { name: "Toor Dal", protein: "22g/100g", cost: "₹100–130/kg", note: "100g dry = ₹12, 22g protein" },
  { name: "Moong Dal", protein: "24g/100g", cost: "₹100–120/kg", note: "Cheapest complete protein combo" },
  { name: "Kadala (Black Chana)", protein: "20g/100g", cost: "₹80–100/kg", note: "Kerala kadala curry staple" },
  { name: "Groundnuts (Peanuts)", protein: "26g/100g", cost: "₹100–130/kg", note: "100g = ₹12, 26g protein" },
  { name: "Paneer", protein: "18g/100g", cost: "₹50–60/100g", note: "Make from ₹40 milk packet" },
  { name: "Cow's Milk (full fat)", protein: "3.4g/100ml", cost: "₹55–65/litre", note: "500ml = ₹30, 17g protein" },
  { name: "Curd / Yogurt", protein: "3.5g/100g", cost: "₹40–50/500g", note: "Probiotic + protein" },
  { name: "Peanut Butter", protein: "25g/100g", cost: "₹150–200/250g", note: "2tbsp = ₹15, 8g protein" },
  { name: "Canned Tuna", protein: "30g/100g", cost: "₹40–60/can", note: "Available at most stores" },
  { name: "Roasted Black Chana", protein: "19g/100g", cost: "₹90–110/kg", note: "Easy protein snack" },
];

const meals = [
  { time: "5:30 AM", icon: "🌅", label: "Pre-Workout", food: "2 boiled eggs + 1 banana", note: "Optional — fast fuel" },
  { time: "7–8 AM", icon: "☀️", label: "Breakfast", food: "Oats (50g) + full-fat milk (250ml) + 1 tbsp peanut butter + 1 banana", note: "Biggest carb meal" },
  { time: "10:30 AM", icon: "🕙", label: "Mid-Morning", food: "50g roasted chana + 1 glass buttermilk", note: "Protein snack" },
  { time: "1 PM", icon: "🍱", label: "Lunch", food: "3 cups rice + kadala/dal curry + ayala/mathi fish curry + curd", note: "Kerala staple — heaviest meal" },
  { time: "4 PM", icon: "💪", label: "Pre-Workout 2", food: "50g soya chunks sauté + 2 eggs", note: "Solid protein 1.5h before training" },
  { time: "7–8 PM", icon: "🏋️", label: "Post-Workout", food: "Milk (300ml) + 50g soya OR 2 eggs OR curd (200g)", note: "Within 45 min of workout" },
  { time: "9 PM", icon: "🌙", label: "Dinner", food: "2 chapati/rice + dal + curd + any sabzi", note: "Moderate carbs" },
  { time: "10:30 PM", icon: "😴", label: "Before Bed", food: "1 glass warm milk + peanut butter (1 tbsp)", note: "Slow protein for overnight recovery" },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function FitnessPlan() {
  const [activePhase, setActivePhase] = useState(0);
  const [activeDay, setActiveDay] = useState("Mon");
  const [activeTab, setActiveTab] = useState("workout");

  const phase = phases[activePhase];
  const dayData = phase.schedule[activeDay];

  return (
    <div style={{ minHeight: "100vh", background: "#0c0c0c", fontFamily: "'Georgia', serif", color: "#f0ede6" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0c0c0c; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
        .phasebtn { cursor: pointer; border: none; transition: all 0.25s; }
        .phasebtn:hover { filter: brightness(1.15); }
        .daybtn { cursor: pointer; border: none; transition: all 0.2s; }
        .daybtn:hover { transform: translateY(-1px); }
        .tabbtn { cursor: pointer; border: none; background: none; transition: all 0.2s; }
        .exrow { transition: background 0.15s; border-radius: 4px; }
        .exrow:hover { background: rgba(255,255,255,0.04); }
        .foodrow { transition: background 0.15s; }
        .foodrow:hover { background: rgba(255,255,255,0.04) !important; }
        @keyframes fadeUp { from { opacity:0; transform: translateY(10px); } to { opacity:1; transform:translateY(0); } }
        .fadeup { animation: fadeUp 0.35s ease forwards; }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.6; } }
      `}</style>

      {/* HERO */}
      <div style={{
        background: "linear-gradient(160deg, #141414 0%, #0c0c0c 60%)",
        padding: "36px 20px 28px",
        textAlign: "center",
        borderBottom: "1px solid #1e1e1e",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: `radial-gradient(ellipse at 50% 0%, ${phase.accent}15 0%, transparent 70%)`,
          transition: "background 0.5s",
          pointerEvents: "none",
        }} />
        <div style={{ fontFamily: "'DM Sans'", fontSize: 10, letterSpacing: 5, color: "#555", textTransform: "uppercase", marginBottom: 10 }}>
          Kerala Muscle Building Program
        </div>
        <h1 style={{ fontFamily: "'Playfair Display'", fontSize: "clamp(36px, 8vw, 64px)", fontWeight: 900, letterSpacing: -1, color: "#f0ede6", lineHeight: 1 }}>
          53 → 60 kg
        </h1>
        <div style={{ fontFamily: "'DM Sans'", color: "#555", fontSize: 13, marginTop: 8, marginBottom: 24 }}>
          3 Months · Advanced Lifter · Home + Gym · ₹100/day Budget
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 0, flexWrap: "wrap", maxWidth: 480, margin: "0 auto" }}>
          {[["Target", "+6–7 kg"], ["Protein", "130–150g"], ["Calories", "2800–3000"], ["Budget", "< ₹100/day"]].map(([l, v], i) => (
            <div key={l} style={{
              flex: "1 1 100px",
              padding: "12px 8px",
              borderRight: i < 3 ? "1px solid #222" : "none",
            }}>
              <div style={{ fontFamily: "'DM Sans'", fontSize: 10, color: "#555", letterSpacing: 2, textTransform: "uppercase" }}>{l}</div>
              <div style={{ fontFamily: "'Playfair Display'", fontSize: 20, fontWeight: 700, color: phase.accent, marginTop: 4, transition: "color 0.3s" }}>{v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* PHASE TABS */}
      <div style={{ display: "flex", borderBottom: "1px solid #1a1a1a" }}>
        {phases.map((p, i) => (
          <button key={i} className="phasebtn" onClick={() => { setActivePhase(i); setActiveDay("Mon"); }}
            style={{
              flex: 1, padding: "14px 6px",
              background: activePhase === i ? p.accent + "22" : "transparent",
              borderBottom: activePhase === i ? `2px solid ${p.accent}` : "2px solid transparent",
              color: activePhase === i ? p.accent : "#444",
              fontFamily: "'DM Sans'", fontSize: 12, fontWeight: activePhase === i ? 600 : 400,
              transition: "all 0.25s",
            }}>
            <div style={{ fontSize: 10, opacity: 0.7, marginBottom: 3 }}>Phase {p.phase}</div>
            <div>{p.title}</div>
            <div style={{ fontSize: 10, opacity: 0.5, marginTop: 2 }}>{p.weeks}</div>
          </button>
        ))}
      </div>

      {/* PHASE GOAL */}
      <div style={{
        background: phase.accent + "12", borderBottom: `1px solid ${phase.accent}25`,
        padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 6, transition: "all 0.3s",
      }}>
        <span style={{ fontFamily: "'DM Sans'", fontSize: 12, color: "#999" }}>🎯 {phase.goal}</span>
        <span style={{ fontFamily: "'Playfair Display'", fontSize: 14, fontWeight: 700, color: phase.accent }}>+{phase.targetGain} target</span>
      </div>

      {/* CONTENT TABS */}
      <div style={{ display: "flex", padding: "0 16px", borderBottom: "1px solid #1a1a1a", gap: 4 }}>
        {[["workout","💪 Workout"],["nutrition","🍛 Nutrition"],["protein","🥚 Proteins"]].map(([id,label]) => (
          <button key={id} className="tabbtn" onClick={() => setActiveTab(id)}
            style={{
              padding: "12px 14px", fontSize: 13, fontFamily: "'DM Sans'",
              fontWeight: activeTab === id ? 600 : 400,
              color: activeTab === id ? phase.accent : "#555",
              borderBottom: activeTab === id ? `2px solid ${phase.accent}` : "2px solid transparent",
              marginBottom: -1, transition: "all 0.2s",
            }}>
            {label}
          </button>
        ))}
      </div>

      <div style={{ padding: "20px 16px 60px", maxWidth: 680, margin: "0 auto" }}>

        {/* ── WORKOUT TAB ── */}
        {activeTab === "workout" && (
          <div className="fadeup">
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 18 }}>
              {days.map(d => (
                <button key={d} className="daybtn" onClick={() => setActiveDay(d)}
                  style={{
                    padding: "7px 13px", borderRadius: 20,
                    background: activeDay === d ? phase.accent : "#181818",
                    color: activeDay === d ? "#fff" : "#666",
                    fontFamily: "'DM Sans'", fontSize: 12,
                    fontWeight: activeDay === d ? 600 : 400,
                    border: `1px solid ${activeDay === d ? phase.accent : "#252525"}`,
                    transition: "all 0.2s",
                  }}>
                  {d}
                </button>
              ))}
            </div>

            <div style={{ background: "#141414", borderRadius: 10, overflow: "hidden", border: `1px solid ${phase.accent}25` }}>
              <div style={{ background: phase.accent + "18", padding: "16px 20px", borderBottom: `1px solid ${phase.accent}20` }}>
                <div style={{ fontFamily: "'DM Sans'", fontSize: 10, color: phase.accent, letterSpacing: 3, textTransform: "uppercase", marginBottom: 5 }}>{activeDay}</div>
                <div style={{ fontFamily: "'Playfair Display'", fontSize: 22, fontWeight: 700 }}>{dayData.label}</div>
              </div>
              <div style={{ padding: "6px 0" }}>
                {dayData.exercises.map((ex, i) => (
                  <div key={i} className="exrow" style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "12px 20px",
                    borderBottom: i < dayData.exercises.length - 1 ? "1px solid #1c1c1c" : "none",
                  }}>
                    <div>
                      <div style={{ fontFamily: "'DM Sans'", fontSize: 14, fontWeight: 500, color: "#e8e3da" }}>{ex.name}</div>
                      {ex.note && <div style={{ fontFamily: "'DM Sans'", fontSize: 11, color: "#444", marginTop: 2 }}>{ex.note}</div>}
                    </div>
                    {ex.sets && (
                      <div style={{ fontFamily: "'Playfair Display'", fontSize: 15, fontWeight: 700, color: phase.accent, minWidth: 80, textAlign: "right" }}>
                        {ex.sets}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 14, padding: 16, background: "#141414", borderRadius: 8, border: "1px solid #1e1e1e" }}>
              <div style={{ fontFamily: "'DM Sans'", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "#555", marginBottom: 10 }}>Progressive Overload Rules</div>
              {["Add 2.5–5 kg when you hit top rep range on all sets", "Log every session — write weights in a notebook", "Sleep 7.5–8h minimum; muscle is built at rest", "If lift stalls 2 weeks, deload 10% then rebuild"].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                  <span style={{ color: phase.accent, fontSize: 14, lineHeight: 1.4 }}>→</span>
                  <span style={{ fontFamily: "'DM Sans'", fontSize: 13, color: "#888", lineHeight: 1.5 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── NUTRITION TAB ── */}
        {activeTab === "nutrition" && (
          <div className="fadeup">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
              {[["Daily Calories","2800–3000 kcal","300–400 kcal surplus"],["Daily Protein","130–150g","Across 6 meals"],["Carb Timing","High pre/post","Lower at dinner"],["Daily Budget","₹80–100","Protein foods only"]].map(([l,v,s]) => (
                <div key={l} style={{ background: "#141414", border: `1px solid ${phase.accent}20`, borderRadius: 8, padding: "14px 16px" }}>
                  <div style={{ fontFamily: "'DM Sans'", fontSize: 10, color: "#555", textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 6 }}>{l}</div>
                  <div style={{ fontFamily: "'Playfair Display'", fontSize: 18, fontWeight: 700, color: phase.accent }}>{v}</div>
                  <div style={{ fontFamily: "'DM Sans'", fontSize: 11, color: "#444", marginTop: 4 }}>{s}</div>
                </div>
              ))}
            </div>

            <div style={{ fontFamily: "'DM Sans'", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "#555", marginBottom: 12 }}>Daily Meal Schedule</div>

            {meals.map((m, i) => (
              <div key={i} style={{
                display: "flex", gap: 14, padding: "13px 16px",
                background: "#141414", borderRadius: 6, marginBottom: 6, border: "1px solid #1c1c1c",
              }}>
                <div style={{ minWidth: 76, flexShrink: 0 }}>
                  <div style={{ fontSize: 18 }}>{m.icon}</div>
                  <div style={{ fontFamily: "'DM Sans'", fontSize: 10, color: phase.accent, marginTop: 3 }}>{m.time}</div>
                  <div style={{ fontFamily: "'DM Sans'", fontSize: 10, color: "#555", fontWeight: 600, marginTop: 1 }}>{m.label}</div>
                </div>
                <div>
                  <div style={{ fontFamily: "'DM Sans'", fontSize: 13, color: "#ddd", lineHeight: 1.5 }}>{m.food}</div>
                  <div style={{ fontFamily: "'DM Sans'", fontSize: 11, color: "#4a4a4a", marginTop: 4 }}>{m.note}</div>
                </div>
              </div>
            ))}

            <div style={{ marginTop: 14, padding: 16, background: phase.accent + "0e", borderRadius: 8, border: `1px solid ${phase.accent}25` }}>
              <div style={{ fontFamily: "'Playfair Display'", fontSize: 16, fontWeight: 700, marginBottom: 10 }}>Kerala Budget Tips</div>
              {["Soya chunks (meal maker) — best protein-per-rupee ratio in any Kerala market","Mathi (sardine) + Ayala (mackerel) — buy fresh, ~₹80–120/kg","Kadala curry = Kerala's natural pre-workout: carbs + protein + iron","6 eggs/day covers 36g protein for just ₹45–50","Groundnuts roasted at home: 26g protein per 100g for ₹12"].map((t, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                  <span style={{ color: phase.accent }}>✓</span>
                  <span style={{ fontFamily: "'DM Sans'", fontSize: 13, color: "#999", lineHeight: 1.5 }}>{t}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── PROTEIN FOODS TAB ── */}
        {activeTab === "protein" && (
          <div className="fadeup">
            <div style={{ fontFamily: "'DM Sans'", fontSize: 13, color: "#666", marginBottom: 16, lineHeight: 1.7 }}>
              All available across Kerala markets. Goal: <span style={{ color: phase.accent, fontWeight: 600 }}>130–150g protein/day</span> for under <span style={{ color: phase.accent, fontWeight: 600 }}>₹100</span>.
            </div>

            <div style={{ background: "#141414", borderRadius: 10, overflow: "hidden", border: "1px solid #1e1e1e", marginBottom: 16 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr auto auto", padding: "10px 16px", background: "#1a1a1a", gap: 8 }}>
                {["Food", "Protein", "Cost"].map(h => (
                  <div key={h} style={{ fontFamily: "'DM Sans'", fontSize: 10, letterSpacing: 2, textTransform: "uppercase", color: "#555" }}>{h}</div>
                ))}
              </div>
              {proteinFoods.map((f, i) => (
                <div key={i} className="foodrow" style={{
                  display: "grid", gridTemplateColumns: "1fr auto auto",
                  padding: "13px 16px", gap: 8, alignItems: "center",
                  borderBottom: i < proteinFoods.length - 1 ? "1px solid #181818" : "none",
                  background: "transparent",
                }}>
                  <div>
                    <div style={{ fontFamily: "'DM Sans'", fontSize: 13, fontWeight: 500, color: "#e0dbd2" }}>{f.name}</div>
                    <div style={{ fontFamily: "'DM Sans'", fontSize: 11, color: "#444", marginTop: 2 }}>{f.note}</div>
                  </div>
                  <div style={{ fontFamily: "'Playfair Display'", fontSize: 13, fontWeight: 700, color: phase.accent, textAlign: "right", whiteSpace: "nowrap" }}>{f.protein}</div>
                  <div style={{ fontFamily: "'DM Sans'", fontSize: 11, color: "#555", textAlign: "right", whiteSpace: "nowrap", minWidth: 80 }}>{f.cost}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "#141414", borderRadius: 10, border: `1px solid ${phase.accent}25`, overflow: "hidden" }}>
              <div style={{ padding: "14px 18px", background: phase.accent + "14", borderBottom: `1px solid ${phase.accent}20` }}>
                <div style={{ fontFamily: "'Playfair Display'", fontSize: 16, fontWeight: 700 }}>Sample ₹100 Day → 168g Protein</div>
              </div>
              <div style={{ padding: "8px 0" }}>
                {[["6 Eggs","₹45","36g"],["100g Soya Chunks","₹10","52g"],["200g Mathi Fish","₹30","50g"],["500ml Milk","₹32","17g"],["50g Groundnuts","₹6","13g"]].map(([item, cost, prot], i) => (
                  <div key={i} style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "11px 18px", borderBottom: i < 4 ? "1px solid #1c1c1c" : "none",
                  }}>
                    <span style={{ fontFamily: "'DM Sans'", fontSize: 13, color: "#ccc" }}>{item}</span>
                    <span style={{ fontFamily: "'DM Sans'", fontSize: 13, color: "#555" }}>{cost}</span>
                    <span style={{ fontFamily: "'Playfair Display'", fontSize: 14, fontWeight: 700, color: phase.accent }}>{prot}</span>
                  </div>
                ))}
                <div style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: "13px 18px", background: phase.accent + "10",
                }}>
                  <span style={{ fontFamily: "'Playfair Display'", fontSize: 15, fontWeight: 900, color: "#f0ede6" }}>Total</span>
                  <span style={{ fontFamily: "'DM Sans'", fontSize: 13, color: "#888" }}>~₹123*</span>
                  <span style={{ fontFamily: "'Playfair Display'", fontSize: 15, fontWeight: 900, color: phase.accent }}>168g protein</span>
                </div>
              </div>
              <div style={{ padding: "10px 18px", background: "#111" }}>
                <div style={{ fontFamily: "'DM Sans'", fontSize: 11, color: "#444" }}>*Skip fish 2 days/week, use extra eggs + soya to stay under ₹100</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
