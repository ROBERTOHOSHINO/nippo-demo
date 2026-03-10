import { useState } from "react";

const PROJECTS = [
  { id:1, kanji:"映", color:"#8e44ad", name:"映像リブランディング", budget:800000, extCost:170000 },
  { id:2, kanji:"策", color:"#c0392b", name:"マーケ戦略策定",       budget:600000, extCost:100000 },
  { id:3, kanji:"設", color:"#1a6fa8", name:"システム設計・開発",   budget:1200000, extCost:180000 },
  { id:4, kanji:"研", color:"#d4ac0d", name:"社員研修プログラム",   budget:400000, extCost:60000  },
];

const STAFF = [
  { id:1, kanji:"田", color:"#27ae60", name:"田中 誠",   rate:5000 },
  { id:2, kanji:"佐", color:"#e67e22", name:"佐藤 花",   rate:6000 },
  { id:3, kanji:"山", color:"#2980b9", name:"山本 健",   rate:4500 },
  { id:4, kanji:"鈴", color:"#c0392b", name:"鈴木 あい", rate:5500 },
  { id:5, kanji:"中", color:"#7d3c98", name:"中村 司",   rate:7000 },
];

const DATES = ["3/04(火)","3/05(水)","3/06(木)","3/07(金)","3/10(月)"];

type Log = {
  id: number;
  date: string;
  staffId: number;
  projId: number;
  hours: number;
};

type FormState = {
  date: string;
  staffId: number;
  projId: number;
  hours: number;
};

const Badge = ({ kanji, color, size=36 }: { kanji: string; color: string; size?: number }) => (
  <div style={{
    width:size, height:size, borderRadius:Math.round(size*0.2),
    background:color, color:"#fff",
    display:"flex", alignItems:"center", justifyContent:"center",
    fontSize:size*0.48, fontWeight:"bold", flexShrink:0,
    boxShadow:"0 2px 5px rgba(0,0,0,0.22)"
  }}>{kanji}</div>
);

const fmt = (n: number) => "¥" + Math.round(n).toLocaleString();
const pct = (a: number, b: number) => b>0 ? Math.round(a/b*100) : 0;

const initLogs: Log[] = [
  { id:1, date:"3/04(火)", staffId:1, projId:1, hours:4 },
  { id:2, date:"3/04(火)", staffId:2, projId:2, hours:6 },
  { id:3, date:"3/05(水)", staffId:1, projId:1, hours:3 },
  { id:4, date:"3/05(水)", staffId:3, projId:3, hours:8 },
  { id:5, date:"3/06(木)", staffId:4, projId:1, hours:5 },
  { id:6, date:"3/06(木)", staffId:5, projId:2, hours:4 },
  { id:7, date:"3/07(金)", staffId:2, projId:3, hours:7 },
  { id:8, date:"3/07(金)", staffId:3, projId:4, hours:6 },
  { id:9, date:"3/10(月)", staffId:1, projId:2, hours:3 },
  {id:10, date:"3/10(月)", staffId:4, projId:3, hours:5 },
];

export default function App() {
  const [logs, setLogs] = useState<Log[]>(initLogs);
  const [tab, setTab] = useState("nippo");
  const [form, setForm] = useState<FormState>({ date:"3/10(月)", staffId:1, projId:1, hours:4 });
  const [filterProj, setFilterProj] = useState(0);

  const addLog = () => {
    setLogs(l => [...l, { id: Date.now(), ...form }]);
  };

  const projSummary = PROJECTS.map(p => {
    const pLogs = logs.filter(l => l.projId === p.id);
    const laborCost = pLogs.reduce((s, l) => {
      const st = STAFF.find(s => s.id === l.staffId);
      return s + (st ? st.rate * l.hours : 0);
    }, 0);
    const totalCost = laborCost + p.extCost;
    const profit = p.budget - totalCost;
    return { ...p, laborCost, totalCost, profit, margin: pct(profit, p.budget), logs: pLogs };
  });

  const visibleLogs = filterProj === 0 ? logs : logs.filter(l => l.projId === filterProj);

  return (
    <div style={{fontFamily:"'Noto Sans JP',sans-serif", background:"#eef2f7", minHeight:"100vh", padding:"16px"}}>
      <div style={{maxWidth:980, margin:"0 auto"}}>

        <div style={{background:"#0d1b4b", borderRadius:14, padding:"13px 22px", marginBottom:16, display:"flex", alignItems:"center", gap:12}}>
          <span style={{color:"#fff", fontSize:18, fontWeight:"bold", letterSpacing:2}}>未来かんり</span>
          <span style={{color:"#ffffff40"}}>|</span>
          <span style={{color:"#90caf9", fontSize:13}}>日報 → PROJECT原価 デモ</span>
          <span style={{marginLeft:"auto", background:"#ffffff18", borderRadius:6, padding:"3px 10px", color:"#ffd54f", fontSize:11}}>※ 人名・会社名はすべて架空です</span>
        </div>

        <div style={{display:"flex", gap:6, marginBottom:14}}>
          {([["nippo","📋 日報かんり"],["project","📊 PROJECT原価"]] as [string,string][]).map(([k,v])=>(
            <button key={k} onClick={()=>setTab(k)}
              style={{padding:"8px 20px", borderRadius:8, border:"none", cursor:"pointer",
                background: tab===k?"#0d1b4b":"#fff",
                color: tab===k?"#fff":"#555",
                fontWeight: tab===k?"bold":"normal",
                fontSize:13, fontFamily:"inherit",
                boxShadow:"0 1px 4px rgba(0,0,0,0.1)"}}>
              {v}
            </button>
          ))}
        </div>

        {tab==="nippo" && (
          <div style={{display:"grid", gridTemplateColumns:"1fr 1.6fr", gap:14}}>
            <div style={{background:"#fff", borderRadius:12, padding:"16px 18px", boxShadow:"0 2px 8px rgba(0,0,0,0.07)"}}>
              <div style={{fontSize:12, color:"#888", marginBottom:12, fontWeight:"bold", letterSpacing:1}}>日報を入力する</div>

              <div style={{marginBottom:10}}>
                <div style={{fontSize:11, color:"#aaa", marginBottom:4}}>日付</div>
                <div style={{display:"flex", gap:4, flexWrap:"wrap"}}>
                  {DATES.map(d=>(
                    <button key={d} onClick={()=>setForm(f=>({...f,date:d}))}
                      style={{padding:"4px 8px", borderRadius:6, border:"1.5px solid",
                        borderColor: form.date===d?"#0d1b4b":"#e0e0e0",
                        background: form.date===d?"#0d1b4b":"#fff",
                        color: form.date===d?"#fff":"#555",
                        fontSize:11, cursor:"pointer", fontFamily:"inherit"}}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{marginBottom:10}}>
                <div style={{fontSize:11, color:"#aaa", marginBottom:4}}>スタッフ（人件費単価）</div>
                <div style={{display:"flex", gap:6, flexWrap:"wrap"}}>
                  {STAFF.map(s=>(
                    <div key={s.id} onClick={()=>setForm(f=>({...f,staffId:s.id}))}
                      style={{display:"flex", alignItems:"center", gap:5, padding:"5px 9px",
                        borderRadius:8, border:"1.5px solid",
                        borderColor: form.staffId===s.id ? s.color:"#e0e0e0",
                        background: form.staffId===s.id ? s.color+"18":"#fafafa",
                        cursor:"pointer"}}>
                      <Badge kanji={s.kanji} color={s.color} size={26}/>
                      <div>
                        <div style={{fontSize:11, fontWeight:"bold", color:"#333"}}>{s.name}</div>
                        <div style={{fontSize:10, color:"#999"}}>{fmt(s.rate)}/h</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{marginBottom:10}}>
                <div style={{fontSize:11, color:"#aaa", marginBottom:4}}>PROJECT</div>
                <div style={{display:"flex", gap:6, flexWrap:"wrap"}}>
                  {PROJECTS.map(p=>(
                    <div key={p.id} onClick={()=>setForm(f=>({...f,projId:p.id}))}
                      style={{display:"flex", alignItems:"center", gap:5, padding:"5px 9px",
                        borderRadius:8, border:"1.5px solid",
                        borderColor: form.projId===p.id ? p.color:"#e0e0e0",
                        background: form.projId===p.id ? p.color+"18":"#fafafa",
                        cursor:"pointer"}}>
                      <Badge kanji={p.kanji} color={p.color} size={26}/>
                      <span style={{fontSize:11, fontWeight:"bold", color:"#333"}}>{p.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{marginBottom:14}}>
                <div style={{fontSize:11, color:"#aaa", marginBottom:4}}>作業時間</div>
                <div style={{display:"flex", gap:4}}>
                  {[1,2,3,4,5,6,7,8].map(h=>(
                    <button key={h} onClick={()=>setForm(f=>({...f,hours:h}))}
                      style={{width:32, height:32, borderRadius:6, border:"1.5px solid",
                        borderColor: form.hours===h?"#0d1b4b":"#e0e0e0",
                        background: form.hours===h?"#0d1b4b":"#fff",
                        color: form.hours===h?"#fff":"#555",
                        fontSize:12, cursor:"pointer", fontFamily:"inherit"}}>
                      {h}h
                    </button>
                  ))}
                </div>
              </div>

              {(() => {
                const st = STAFF.find(s=>s.id===form.staffId);
                const pj = PROJECTS.find(p=>p.id===form.projId);
                if (!st || !pj) return null;
                const cost = st.rate * form.hours;
                return (
                  <div style={{background:"#f0f4ff", borderRadius:8, padding:"10px 12px", marginBottom:12}}>
                    <div style={{fontSize:11, color:"#888", marginBottom:6}}>入力プレビュー（買掛として計上）</div>
                    <div style={{display:"flex", alignItems:"center", gap:6}}>
                      <Badge kanji={st.kanji} color={st.color} size={28}/>
                      <span style={{fontSize:12, color:"#555"}}>{form.date}</span>
                      <span style={{fontSize:12, color:"#555"}}>{form.hours}h</span>
                      <span style={{fontSize:12, color:"#555"}}>×</span>
                      <span style={{fontSize:12, color:"#555"}}>{fmt(st.rate)}</span>
                      <span style={{fontSize:12, color:"#555"}}>=</span>
                      <span style={{fontSize:14, fontWeight:"bold", color:"#c87941"}}>{fmt(cost)}</span>
                      <span style={{marginLeft:4}}><Badge kanji={pj.kanji} color={pj.color} size={28}/></span>
                      <span style={{fontSize:11, color:"#888"}}>{pj.name}</span>
                    </div>
                  </div>
                );
              })()}

              <button onClick={addLog}
                style={{width:"100%", padding:"10px", borderRadius:8, border:"none",
                  background:"#0d1b4b", color:"#fff", fontSize:13, fontWeight:"bold",
                  cursor:"pointer", fontFamily:"inherit"}}>
                ＋ 日報を追加（原価に計上）
              </button>
            </div>

            <div style={{background:"#fff", borderRadius:12, padding:"16px 18px", boxShadow:"0 2px 8px rgba(0,0,0,0.07)"}}>
              <div style={{display:"flex", alignItems:"center", gap:8, marginBottom:10}}>
                <div style={{fontSize:12, color:"#888", fontWeight:"bold", letterSpacing:1}}>日報ログ</div>
                <div style={{marginLeft:"auto", display:"flex", gap:4}}>
                  <button onClick={()=>setFilterProj(0)}
                    style={{padding:"3px 8px", borderRadius:6, border:"1.5px solid",
                      borderColor: filterProj===0?"#0d1b4b":"#e0e0e0",
                      background: filterProj===0?"#0d1b4b":"#fff",
                      color: filterProj===0?"#fff":"#555",
                      fontSize:10, cursor:"pointer", fontFamily:"inherit"}}>全て</button>
                  {PROJECTS.map(p=>(
                    <button key={p.id} onClick={()=>setFilterProj(p.id)}
                      style={{padding:"3px 6px", borderRadius:6, border:"1.5px solid",
                        borderColor: filterProj===p.id ? p.color:"#e0e0e0",
                        background: filterProj===p.id ? p.color:"#fff",
                        color: filterProj===p.id?"#fff":"#555",
                        fontSize:10, cursor:"pointer", fontFamily:"inherit"}}>
                      {p.kanji}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{display:"grid", gridTemplateColumns:"60px 50px 1fr 40px 1fr 1fr", gap:3, marginBottom:4}}>
                {["日付","担当","スタッフ","時間","PROJECT","人件費"].map((h,i)=>(
                  <div key={i} style={{fontSize:10, color:"#999", padding:"3px 5px", background:"#f5f5f5", borderRadius:3, textAlign:i>=3?"right":"left"}}>{h}</div>
                ))}
              </div>

              <div style={{maxHeight:340, overflowY:"auto"}}>
                {[...visibleLogs].reverse().map(log => {
                  const st = STAFF.find(s=>s.id===log.staffId);
                  const pj = PROJECTS.find(p=>p.id===log.projId);
                  if (!st || !pj) return null;
                  const cost = st.rate * log.hours;
                  return (
                    <div key={log.id} style={{display:"grid", gridTemplateColumns:"60px 50px 1fr 40px 1fr 1fr", gap:3, marginBottom:3, alignItems:"center"}}>
                      <div style={{fontSize:11, color:"#666", padding:"4px 5px", background:"#fafafa", borderRadius:4}}>{log.date}</div>
                      <div style={{display:"flex", justifyContent:"center"}}><Badge kanji={st.kanji} color={st.color} size={26}/></div>
                      <div style={{fontSize:11, padding:"4px 5px", background:"#fafafa", borderRadius:4}}>{st.name}</div>
                      <div style={{textAlign:"right", fontSize:12, fontWeight:"bold", padding:"4px 5px", background:"#fafafa", borderRadius:4}}>{log.hours}h</div>
                      <div style={{display:"flex", alignItems:"center", gap:4, padding:"3px 5px", background:pj.color+"12", borderRadius:4}}>
                        <Badge kanji={pj.kanji} color={pj.color} size={20}/>
                        <span style={{fontSize:10, color:"#555"}}>{pj.name}</span>
                      </div>
                      <div style={{textAlign:"right", fontSize:12, fontWeight:"bold", color:"#c87941", padding:"4px 5px", background:"#fff7ee", borderRadius:4}}>{fmt(cost)}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {tab==="project" && (
          <div style={{display:"flex", flexDirection:"column", gap:12}}>
            {projSummary.map(p => (
              <div key={p.id} style={{background:"#fff", borderRadius:12, padding:"16px 20px", boxShadow:"0 2px 8px rgba(0,0,0,0.07)"}}>
                <div style={{display:"flex", alignItems:"center", gap:10, marginBottom:12}}>
                  <Badge kanji={p.kanji} color={p.color} size={44}/>
                  <div>
                    <div style={{fontSize:16, fontWeight:"bold", color:"#222"}}>{p.name}</div>
                    <div style={{fontSize:12, color:"#aaa"}}>受注金額　{fmt(p.budget)}</div>
                  </div>
                  <div style={{marginLeft:"auto", textAlign:"right",
                    background: p.profit>=0?"#e9f7ef":"#fdedec",
                    padding:"8px 16px", borderRadius:10}}>
                    <div style={{fontSize:11, color:"#aaa"}}>粗利（利益率）</div>
                    <div style={{fontSize:20, fontWeight:"bold", color: p.profit>=0?"#1e8449":"#c0392b"}}>
                      {fmt(p.profit)} <span style={{fontSize:13}}>({p.margin}%)</span>
                    </div>
                  </div>
                </div>

                <div style={{marginBottom:10}}>
                  <div style={{display:"flex", justifyContent:"space-between", fontSize:11, color:"#888", marginBottom:4}}>
                    <span>原価進捗</span>
                    <span>{fmt(p.totalCost)} / {fmt(p.budget)}</span>
                  </div>
                  <div style={{height:10, background:"#f0f0f0", borderRadius:10, overflow:"hidden", display:"flex"}}>
                    <div style={{width:`${pct(p.laborCost,p.budget)}%`, background:"#e67e22", transition:"width 0.5s"}}/>
                    <div style={{width:`${pct(p.extCost,p.budget)}%`, background:"#2980b9", transition:"width 0.5s"}}/>
                  </div>
                  <div style={{display:"flex", gap:12, marginTop:4}}>
                    <div style={{display:"flex", alignItems:"center", gap:4, fontSize:11}}>
                      <div style={{width:10,height:10,background:"#e67e22",borderRadius:2}}/>
                      <span style={{color:"#888"}}>人件費</span>
                      <span style={{fontWeight:"bold",color:"#e67e22"}}>{fmt(p.laborCost)}</span>
                    </div>
                    <div style={{display:"flex", alignItems:"center", gap:4, fontSize:11}}>
                      <div style={{width:10,height:10,background:"#2980b9",borderRadius:2}}/>
                      <span style={{color:"#888"}}>外部仕入</span>
                      <span style={{fontWeight:"bold",color:"#2980b9"}}>{fmt(p.extCost)}</span>
                    </div>
                  </div>
                </div>

                {p.logs.length > 0 && (
                  <div style={{borderTop:"1px solid #f0f0f0", paddingTop:8}}>
                    <div style={{fontSize:10, color:"#bbb", marginBottom:6}}>スタッフ別 工数内訳</div>
                    <div style={{display:"flex", gap:6, flexWrap:"wrap"}}>
                      {STAFF.map(st => {
                        const stLogs = p.logs.filter(l=>l.staffId===st.id);
                        if(!stLogs.length) return null;
                        const h = stLogs.reduce((s,l)=>s+l.hours,0);
                        const c = st.rate * h;
                        return (
                          <div key={st.id} style={{display:"flex", alignItems:"center", gap:5,
                            padding:"4px 10px", background:"#fafafa", borderRadius:8,
                            border:"1px solid #eee"}}>
                            <Badge kanji={st.kanji} color={st.color} size={24}/>
                            <div>
                              <div style={{fontSize:10, color:"#666"}}>{h}h</div>
                              <div style={{fontSize:11, fontWeight:"bold", color:"#c87941"}}>{fmt(c)}</div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}