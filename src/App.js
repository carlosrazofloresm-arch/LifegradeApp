import React, { useState, useEffect } from 'react';
import { 
  Trophy, Calendar, Plus, TrendingUp, CheckCircle2, Clock, Star, 
  Trash2, History, Save, AlertCircle, X, Settings, ArrowUp, 
  ArrowDown, Sparkles, Bot, Loader2, Cat, Award, Heart, Flower, Edit3,
  Download, Upload, Lock, HelpCircle
} from 'lucide-react';

// --- CONFIGURACIÓN DE IMÁGENES (IMGUR) ---
const getImgurImg = (id) => `https://i.imgur.com/${id}.png`;

const CAT_IMAGES = {
  rey_mago: 'k6Qtozp',
  cupido: 'oMKMEag',
  flor: 'LnCTh9Z',
  nino: 'jvp6BaM',
  chambeador: 'rE5JVyK',
  veraniego: 'RSBllwA',
  gato_julio: 'RLkWwDp',
  abuelo: 'zCwEUeD',
  mexa: 'Y938VW3',
  calabaza: 'YzhUuTC',
  morido: 'xKEb2U0',
  santa: 'F0g3Uql',
  rana: 'XXJPDaW',
  principe: 'EkacHBP',
  rey: 'hsIP9fD',
  mimido: 'LHGwcbw',
  noob: 'OnkjGLP',
  nerd: '6clPHSk',
  hacker: '5hbDnrk',
  einstein: 'iJSktHy',
  galleta: 'nFhaqLb',
  mangato: 'VZP872O',
  gatorta: '1Tg7U0b',
  jocho: 'sDgWE4F',
  gymcat: 'fsUOlqx',
  gatozen: 'hhXgWtj',
  bibliogato: 'bNY9cu7',
  chef: 'ODYH5OR',
  feli: 'UstMWDn',
  esperancito: 'aGPWFdH',
  bill: 'IrJ7sTi',
  uv: 'cWcDBjR',
  astral: 'foX8OGf',
  incognito: 'sPUnuk2'
};

const HABIT_TAGS = [
  { id: 'exercise', label: 'Ejercicio' },
  { id: 'meditation', label: 'Meditación' },
  { id: 'reading', label: 'Lectura' },
  { id: 'cooking', label: 'Cocina/Comer Sano' },
  { id: 'teeth', label: 'Lavar Dientes' },
  { id: 'chores', label: 'Pendientes/Limpieza' },
  { id: 'savings', label: 'Ahorro' },
  { id: 'sunscreen', label: 'Protector Solar' },
  { id: 'other', label: 'Otro' }
];

const CAT_DB = [
  { id: 'cat_jan', name: 'Gato Rey Mago', desc: '>9 en Enero', img: CAT_IMAGES.rey_mago, type: 'month', monthIndex: 0 },
  { id: 'cat_feb', name: 'Gato Cupido', desc: '>9 en Febrero', img: CAT_IMAGES.cupido, type: 'month', monthIndex: 1 },
  { id: 'cat_mar', name: 'Gato Flor', desc: '>9 en Marzo', img: CAT_IMAGES.flor, type: 'month', monthIndex: 2 },
  { id: 'cat_apr', name: 'Gato Niño', desc: '>9 en Abril', img: CAT_IMAGES.nino, type: 'month', monthIndex: 3 },
  { id: 'cat_may', name: 'Gato Chambeador', desc: '>9 en Mayo', img: CAT_IMAGES.chambeador, type: 'month', monthIndex: 4 },
  { id: 'cat_jun', name: 'Gato Veraniego', desc: '>9 en Junio', img: CAT_IMAGES.veraniego, type: 'month', monthIndex: 5 },
  { id: 'cat_jul', name: '¿Gato?', desc: '>9 en Julio', img: CAT_IMAGES.gato_julio, type: 'month', monthIndex: 6 },
  { id: 'cat_aug', name: 'Gato Abuelo', desc: '>9 en Agosto', img: CAT_IMAGES.abuelo, type: 'month', monthIndex: 7 },
  { id: 'cat_sep', name: 'Gato Mexa', desc: '>9 en Septiembre', img: CAT_IMAGES.mexa, type: 'month', monthIndex: 8 },
  { id: 'cat_oct', name: 'Gato Calabaza', desc: '>9 en Octubre', img: CAT_IMAGES.calabaza, type: 'month', monthIndex: 9 },
  { id: 'cat_nov', name: 'Gato Morido', desc: '>9 en Noviembre', img: CAT_IMAGES.morido, type: 'month', monthIndex: 10 },
  { id: 'cat_dec', name: 'Santa Gato', desc: '>9 en Diciembre', img: CAT_IMAGES.santa, type: 'month', monthIndex: 11 },
  { id: 'cat_noob', name: 'Gato Noob', desc: 'Termina una semana', img: CAT_IMAGES.noob },
  { id: 'cat_mimido', name: 'Gato Mimido', desc: 'Semana < 7', img: CAT_IMAGES.mimido },
  { id: 'cat_nerd', name: 'Gato Nerd', desc: 'Semana Perfecta (10)', img: CAT_IMAGES.nerd },
  { id: 'cat_hacker', name: 'Gato Hacker', desc: 'Mes perfecto (10)', img: CAT_IMAGES.hacker },
  { id: 'cat_einstein', name: 'Gato Einstein', desc: '3 Meses perfectos', img: CAT_IMAGES.einstein },
  { id: 'cat_galleta', name: 'Gato Galleta', desc: '4 semanas seguidas >9', img: CAT_IMAGES.galleta },
  { id: 'cat_mangato', name: 'ManGato', desc: '8 semanas seguidas >9', img: CAT_IMAGES.mangato },
  { id: 'cat_gatorta', name: 'GaTorta', desc: '16 semanas seguidas >9', img: CAT_IMAGES.gatorta },
  { id: 'cat_jocho', name: 'Gato Jocho', desc: '32 semanas seguidas >9', img: CAT_IMAGES.jocho },
  { id: 'cat_rana', name: 'Gato Rana', desc: '3 meses >8', img: CAT_IMAGES.rana },
  { id: 'cat_principe', name: 'Gato Príncipe', desc: '6 meses >8', img: CAT_IMAGES.principe },
  { id: 'cat_rey', name: 'Gato Rey', desc: '12 meses >8', img: CAT_IMAGES.rey },
  { id: 'gymcat', name: 'GymCat', desc: 'Ejercicio Constante', img: CAT_IMAGES.gymcat, requiredTag: 'exercise' },
  { id: 'gatozen', name: 'GatoZen', desc: 'Mente Zen', img: CAT_IMAGES.gatozen, requiredTag: 'meditation' },
  { id: 'bibliogato', name: 'BiblioGato', desc: 'Lector Voraz', img: CAT_IMAGES.bibliogato, requiredTag: 'reading' },
  { id: 'chef', name: 'Gato Chef', desc: 'Chef Saludable', img: CAT_IMAGES.chef, requiredTag: 'cooking' },
  { id: 'feli', name: 'Gato Felí', desc: 'Sonrisa Brillante', img: CAT_IMAGES.feli, requiredTag: 'teeth' },
  { id: 'esperancito', name: 'Esperancito', desc: 'Todo Limpio', img: CAT_IMAGES.esperancito, requiredTag: 'chores' },
  { id: 'bill', name: 'Bill Gatos', desc: 'Finanzas Sanas', img: CAT_IMAGES.bill, requiredTag: 'savings' },
  { id: 'uv', name: 'Gato UV', desc: 'Piel Protegida', img: CAT_IMAGES.uv, requiredTag: 'sunscreen' },
  { id: 'astral', name: 'Gato Astral', desc: 'Consigue las 32 insignias', img: CAT_IMAGES.astral }
];

// --- CONFIGURACIÓN API GEMINI ---
const callGemini = async (prompt) => {
  const apiKey = ""; 
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      }
    );
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text;
  } catch (e) {
    console.error("Error Gemini:", e);
    throw new Error("No se pudo conectar con la IA.");
  }
};

// --- UTILIDADES ---
const getMonday = (d) => {
  const date = new Date(d);
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1); 
  return new Date(date.setDate(diff));
};
const formatDate = (date) => date.toLocaleDateString('es-ES', { day: 'numeric', month: 'numeric' });
const getMonthName = (date) => date.toLocaleDateString('es-ES', { month: 'long' });
const addDays = (date, days) => { const result = new Date(date); result.setDate(result.getDate() + days); return result; };
const getMonthFromDateStr = (dateStr) => {
  const parts = dateStr.split('/');
  if(parts.length < 2) return 0;
  return parseInt(parts[1]) - 1; 
};

// --- COMPONENTES VISUALES ---

const CatAvatar = ({ cat, locked }) => {
  return (
    <div className={`w-24 h-24 rounded-2xl bg-white flex items-center justify-center border-2 ${locked ? 'border-dashed border-slate-300' : 'border-indigo-100 shadow-sm'} relative overflow-hidden group-hover:scale-105 transition-transform`}>
      {locked ? (
        <img src={getImgurImg(CAT_IMAGES.incognito)} alt="Locked" className="w-full h-full object-cover opacity-50 grayscale" referrerPolicy="no-referrer" />
      ) : (
        <img src={getImgurImg(cat.img)} alt={cat.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      )}
      {locked && <div className="absolute inset-0 flex items-center justify-center"><Lock className="text-slate-400 opacity-50" size={24}/></div>}
    </div>
  );
};

const HistoryChart = ({ history }) => {
  if (history.length < 2) return null;
  const data = [...history].reverse();
  const height = 120;
  const maxScore = 10;
  // Corrección gráfica: viewBox 0-100 en X, 0-120 en Y
  const points = data.map((h, i) => {
    const x = data.length === 1 ? 50 : (i / (data.length - 1)) * 100;
    const y = height - (h.grade / maxScore) * height;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="w-full bg-white rounded-2xl p-4 border border-slate-100 shadow-sm mb-6">
      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Progreso</h4>
      <div className="relative h-[120px] w-full pr-2">
        {[0, 5, 10].map(val => (
           <div key={val} className="absolute w-full border-t border-slate-100 text-[9px] text-slate-300" style={{ bottom: `${(val/10)*100}%` }}><span className="-mt-4 block">{val}</span></div>
        ))}
        {/* SVG con viewBox fijo para alinear puntos y línea */}
        <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox={`0 0 100 ${height}`}>
           <polyline fill="none" stroke="#6366f1" strokeWidth="3" points={points} vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
           {data.map((h, i) => {
              const x = data.length === 1 ? 50 : (i / (data.length - 1)) * 100;
              const y = height - (h.grade / maxScore) * height;
              return <circle key={i} cx={x} cy={y} r="4" className="fill-white stroke-indigo-600 stroke-2" vectorEffect="non-scaling-stroke" />;
           })}
        </svg>
      </div>
    </div>
  );
};

// --- MODALES (UI Reusable) ---

// Modal de Confirmación Genérico
const ConfirmModal = ({ isOpen, title, message, onConfirm, onClose, isDestructive }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${isDestructive ? 'bg-red-100 text-red-500' : 'bg-indigo-100 text-indigo-500'}`}>
          <AlertCircle size={24} />
        </div>
        <h3 className="text-lg font-black text-slate-800 mb-2">{title}</h3>
        <p className="text-sm text-slate-500 mb-6">{message}</p>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={onClose} className="py-2.5 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200">Cancelar</button>
          <button onClick={onConfirm} className={`py-2.5 rounded-xl text-white font-bold shadow-lg ${isDestructive ? 'bg-red-500 hover:bg-red-600' : 'bg-indigo-600 hover:bg-indigo-700'}`}>Confirmar</button>
        </div>
      </div>
    </div>
  );
};

const DataBackupModal = ({ isOpen, onClose }) => {
  const [jsonStr, setJsonStr] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [importStep, setImportStep] = useState(0); // 0: input, 1: confirm
  
  useEffect(() => {
    if(isOpen) {
      const data = {
        activities: JSON.parse(localStorage.getItem('lg_activities') || '[]'),
        logs: JSON.parse(localStorage.getItem('lg_logs') || '{}'),
        history: JSON.parse(localStorage.getItem('lg_history') || '[]'),
        cats: JSON.parse(localStorage.getItem('lg_cats') || '[]'),
        meta: JSON.parse(localStorage.getItem('lg_meta') || '{}')
      };
      setJsonStr(JSON.stringify(data));
      setStatusMsg('');
      setImportStep(0);
    }
  }, [isOpen]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonStr);
      setStatusMsg('¡Copiado al portapapeles!');
    } catch (err) {
      // Fallback para iframes bloqueados
      const textArea = document.getElementById('backup-textarea');
      if (textArea) {
        textArea.select();
        document.execCommand('copy');
        setStatusMsg('Texto seleccionado. Presiona Ctrl+C');
      }
    }
  };

  const handleImportClick = () => {
    setImportStep(1); // Pedir confirmación visual en el botón
  };

  const executeImport = () => {
    try {
      const data = JSON.parse(jsonStr);
      if(!data.activities || !data.history) throw new Error("Formato inválido");
      
      localStorage.setItem('lg_activities', JSON.stringify(data.activities));
      localStorage.setItem('lg_logs', JSON.stringify(data.logs));
      localStorage.setItem('lg_history', JSON.stringify(data.history));
      localStorage.setItem('lg_cats', JSON.stringify(data.cats));
      if(data.meta) localStorage.setItem('lg_meta', JSON.stringify(data.meta));
      
      setStatusMsg('¡Importado! Recargando...');
      setTimeout(() => window.location.reload(), 1000);
    } catch(e) {
      setStatusMsg('Error: JSON inválido');
      setImportStep(0);
    }
  };

  if(!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-lg">
        <div className="flex justify-between mb-4">
           <h3 className="font-bold text-lg">Respaldo de Datos</h3>
           <button onClick={onClose}><X/></button>
        </div>
        <p className="text-xs text-slate-500 mb-2">Copia este texto para guardar tu progreso, o pega uno aquí para restaurarlo.</p>
        <textarea 
          id="backup-textarea"
          className="w-full h-48 bg-slate-50 border border-slate-200 rounded-xl p-3 text-[10px] font-mono mb-2"
          value={jsonStr}
          onChange={e => { setJsonStr(e.target.value); setImportStep(0); }}
        />
        {statusMsg && <div className="text-center text-xs font-bold text-emerald-600 mb-3">{statusMsg}</div>}
        
        <div className="flex gap-3">
          <button onClick={handleCopy} className="flex-1 py-3 bg-indigo-50 text-indigo-600 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-indigo-100">
            <Download size={16}/> Copiar
          </button>
          
          {importStep === 0 ? (
            <button onClick={handleImportClick} className="flex-1 py-3 bg-slate-800 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-slate-900">
              <Upload size={16}/> Importar
            </button>
          ) : (
            <button onClick={executeImport} className="flex-1 py-3 bg-red-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-red-600">
              ¿Seguro? Reemplazar todo
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const AddActivityModal = ({ isOpen, onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState('boolean');
  const [targetVal, setTargetVal] = useState('');
  const [frequency, setFrequency] = useState(7);
  const [color, setColor] = useState('bg-indigo-500');
  const [tag, setTag] = useState('other');

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!name.trim()) return;
    onAdd({
      name, type, tag,
      target: type === 'boolean' ? frequency : Number(targetVal),
      frequency: Number(frequency),
      color
    });
    setName(''); setTargetVal(''); setFrequency(7); setTag('other'); onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-black text-slate-800">Nuevo Hábito</h2>
          <button onClick={onClose}><X size={20}/></button>
        </div>
        <div className="space-y-4">
          <div>
             <label className="text-xs font-bold text-slate-400 block mb-1">Nombre</label>
             <input className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-medium" placeholder="Ej. Leer" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 block mb-1">Categoría (Para insignias)</label>
            <select value={tag} onChange={e => setTag(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-medium">
              {HABIT_TAGS.map(t => <option key={t.id} value={t.id}>{t.label}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 block mb-1">Tipo de Medición</label>
            <div className="grid grid-cols-3 gap-2">
              {[{id:'boolean',l:'Check'}, {id:'time',l:'Tiempo'}, {id:'rating',l:'Calif.'}].map(t => (
                <button key={t.id} onClick={() => setType(t.id)} className={`p-2 rounded-xl border-2 text-xs font-bold ${type === t.id ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-100 text-slate-400'}`}>{t.l}</button>
              ))}
            </div>
          </div>
          {type !== 'boolean' && (
             <input type="number" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 font-medium" placeholder={type === 'time' ? "Minutos diarios" : "Meta (1-10)"} value={targetVal} onChange={e => setTargetVal(e.target.value)} />
          )}
          <div>
            <label className="text-xs font-bold text-slate-400 block mb-1">Frecuencia: {frequency} días/sem</label>
            <input type="range" min="1" max="7" value={frequency} onChange={(e) => setFrequency(e.target.value)} className="w-full accent-indigo-600" />
          </div>
          <div className="flex justify-between">
            {['bg-indigo-500', 'bg-emerald-500', 'bg-rose-500', 'bg-amber-500', 'bg-violet-500'].map(c => (
              <button key={c} onClick={() => setColor(c)} className={`w-8 h-8 rounded-full ${c} ${color === c ? 'ring-2 ring-offset-2 ring-slate-400' : ''}`} />
            ))}
          </div>
          <button onClick={handleSubmit} className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg mt-2">Crear</button>
        </div>
      </div>
    </div>
  );
};

const ValueInputModal = ({ isOpen, onClose, onSave, type, title, target }) => {
  const [val, setVal] = useState('');
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-xs text-center">
        <h3 className="font-bold mb-1">{title}</h3>
        <p className="text-xs text-slate-400 mb-4">Meta: {target}</p>
        <input type="number" autoFocus className="w-full text-4xl font-black text-center border-b-2 border-indigo-100 focus:outline-none mb-6 text-indigo-600" value={val} onChange={e => setVal(e.target.value)} />
        <div className="flex gap-2"><button onClick={onClose} className="flex-1 py-2 bg-slate-100 rounded-xl font-bold">Cancelar</button><button onClick={() => {onSave(val); setVal('')}} className="flex-1 py-2 bg-indigo-600 text-white rounded-xl font-bold">Guardar</button></div>
      </div>
    </div>
  );
};

const EditHistoryModal = ({ isOpen, onClose, weekData, onSave }) => {
  const [localLogs, setLocalLogs] = useState({});
  const [inputModal, setInputModal] = useState({ isOpen: false, act: null, dayIdx: null });
  const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

  useEffect(() => {
    if(isOpen && weekData) {
      setLocalLogs(JSON.parse(JSON.stringify(weekData.logs)));
    }
  }, [isOpen, weekData]);

  if(!isOpen || !weekData) return null;

  const handleCellClick = (act, dayIdx) => {
    if (act.type === 'boolean') {
      const currentVal = localLogs[act.id]?.[dayIdx];
      setLocalLogs(prev => ({ ...prev, [act.id]: { ...prev[act.id], [dayIdx]: !currentVal } }));
    } else {
      setInputModal({ isOpen: true, act, dayIdx });
    }
  };

  const handleInputSave = (val) => {
    const { act, dayIdx } = inputModal;
    setLocalLogs(prev => ({ ...prev, [act.id]: { ...prev[act.id], [dayIdx]: val } }));
    setInputModal({ isOpen: false, act: null, dayIdx: null });
  };

  const handleSave = () => {
    onSave(weekData.id, localLogs);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[60] p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
             <h2 className="text-xl font-black text-slate-800">Editando Semana {weekData.weekNum}</h2>
             <p className="text-xs text-slate-500">{weekData.range}</p>
          </div>
          <button onClick={onClose}><X size={20}/></button>
        </div>

        <div className="space-y-4 mb-8">
           {weekData.activities.map(act => (
             <div key={act.id} className="flex items-center gap-2">
                <div className="w-32 text-xs font-bold text-slate-600 truncate">{act.name}</div>
                <div className="flex-1 grid grid-cols-7 gap-1">
                  {days.map((d, i) => (
                    <button key={i} onClick={() => handleCellClick(act, i)} className={`aspect-square rounded border flex items-center justify-center text-[10px] ${localLogs[act.id]?.[i] ? 'bg-indigo-500 text-white border-transparent' : 'border-slate-200'}`}>
                      {act.type==='boolean' && localLogs[act.id]?.[i] ? <CheckCircle2 size={12}/> : localLogs[act.id]?.[i]}
                    </button>
                  ))}
                </div>
             </div>
           ))}
        </div>
        
        <button onClick={handleSave} className="w-full py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg">Guardar Cambios</button>
      </div>

      <ValueInputModal isOpen={inputModal.isOpen} onClose={() => setInputModal({...inputModal, isOpen: false})} onSave={handleInputSave} type={inputModal.act?.type} title={inputModal.act?.name} target={inputModal.act?.target} />
    </div>
  );
};

// Modal mejorado para evitar bloqueos
const CatUnlockModal = ({ cats, onClose }) => {
  if (!cats || cats.length === 0) return null;
  
  return (
    // Z-index muy alto y scroll para pantallas pequeñas
    <div className="fixed inset-0 z-[100] overflow-y-auto">
      {/* Fondo clickeable para cerrar también */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div className="relative w-full max-w-sm animate-in zoom-in-95 duration-500">
            {/* Botón X visible y accesible */}
            <button 
              onClick={onClose} 
              className="absolute -top-12 right-0 md:-right-10 bg-white/20 p-2 rounded-full text-white hover:bg-white/40 z-50 pointer-events-auto"
            >
               <X size={24} />
            </button>

            <Sparkles className="mx-auto text-yellow-400 animate-spin-slow mb-4" size={48} />
            <h2 className="text-3xl font-black text-white mb-6 drop-shadow-lg">¡GATO DESBLOQUEADO!</h2>
            
            {/* Grid de gatos con scroll si son muchos */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {cats.map(catId => {
                const cat = CAT_DB.find(c => c.id === catId);
                return (
                  <div key={catId} className="flex flex-col items-center animate-in slide-in-from-bottom duration-700 bg-white/10 p-4 rounded-3xl backdrop-blur-sm border border-white/20">
                    <div className="w-24 h-24 rounded-2xl bg-white p-1 shadow-lg rotate-3 mb-3">
                       <img src={getImgurImg(cat.img)} className="w-full h-full object-cover rounded-xl" alt={cat.name} />
                    </div>
                    <span className="text-sm font-black text-white leading-tight">{cat.name}</span>
                  </div>
                );
              })}
            </div>
            
            <button 
              onClick={onClose} 
              className="w-full py-4 bg-white text-indigo-600 font-black text-lg rounded-2xl shadow-xl hover:scale-105 transition-transform active:scale-95 pointer-events-auto"
            >
              ¡INCREÍBLE!
            </button>
        </div>
      </div>
    </div>
  );
};


// --- APP PRINCIPAL ---
export default function App() {
  const [currentTab, setCurrentTab] = useState('active'); 
  const [weekNumber, setWeekNumber] = useState(1);
  const [currentDate, setCurrentDate] = useState(getMonday(new Date())); 
  const [isEditing, setIsEditing] = useState(false);
  const days = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

  // Estados persistentes
  const [activities, setActivities] = useState(() => JSON.parse(localStorage.getItem('lg_activities')) || [
    { id: '1', name: 'Ejercicio', type: 'time', target: 45, frequency: 5, color: 'bg-emerald-500', tag: 'exercise' },
    { id: '2', name: 'Lavar Dientes', type: 'boolean', target: 7, frequency: 7, color: 'bg-blue-500', tag: 'teeth' },
  ]);
  const [logs, setLogs] = useState(() => JSON.parse(localStorage.getItem('lg_logs')) || {});
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem('lg_history')) || []);
  const [unlockedCats, setUnlockedCats] = useState(() => JSON.parse(localStorage.getItem('lg_cats')) || []);

  // Effect Loop
  useEffect(() => { localStorage.setItem('lg_activities', JSON.stringify(activities)); }, [activities]);
  useEffect(() => { localStorage.setItem('lg_logs', JSON.stringify(logs)); }, [logs]);
  useEffect(() => { localStorage.setItem('lg_history', JSON.stringify(history)); }, [history]);
  useEffect(() => { localStorage.setItem('lg_cats', JSON.stringify(unlockedCats)); }, [unlockedCats]);
  useEffect(() => { localStorage.setItem('lg_meta', JSON.stringify({ weekNumber, currentDate })); }, [weekNumber, currentDate]);

  useEffect(() => {
    const savedMeta = localStorage.getItem('lg_meta');
    if (savedMeta) {
      const { weekNumber: w, currentDate: d } = JSON.parse(savedMeta);
      setWeekNumber(w); setCurrentDate(new Date(d));
    }
  }, []);

  // UI State
  const [inputModal, setInputModal] = useState({ isOpen: false, act: null, dayIdx: null });
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editHistoryModal, setEditHistoryModal] = useState({ isOpen: false, data: null });
  const [backupModalOpen, setBackupModalOpen] = useState(false);
  const [newCatsUnlocked, setNewCatsUnlocked] = useState([]);
  
  // Estado para el Modal de Confirmación
  const [confirmConfig, setConfirmConfig] = useState({ isOpen: false, title: '', message: '', action: null, data: null, isDestructive: false });

  // --- LÓGICA DE CÁLCULO ---
  const currentWeekStart = currentDate;
  const currentWeekEnd = addDays(currentDate, 6);
  const currentRangeStr = `${formatDate(currentWeekStart)} - ${formatDate(currentWeekEnd)}`;
  const currentMonthName = getMonthName(currentWeekStart);

  const calculateActivityScore = (act, actLogs = {}) => {
    const entries = Object.values(actLogs);
    const daysLogged = entries.filter(v => v !== false && v !== 0 && v !== undefined && v !== '').length;
    if (daysLogged === 0) return 0;
    let points = 0;
    if (act.type === 'boolean') points = daysLogged;
    else Object.values(actLogs).forEach(val => points += Math.min(Number(val) / act.target, 1));
    const rawScore = (points / act.frequency) * 10;
    return Math.min(rawScore, 10).toFixed(1);
  };

  const getWeeklyAverage = (acts, currentLogs) => {
    if (acts.length === 0) return "0.0";
    let total = 0;
    acts.forEach(act => total += parseFloat(calculateActivityScore(act, currentLogs[act.id])));
    return (total / acts.length).toFixed(1);
  };
  
  const currentGrade = getWeeklyAverage(activities, logs);

  // --- LÓGICA MAESTRA DE INSIGNIAS ---
  const checkUnlockCats = (fullHistory) => {
    const sortedHistory = [...fullHistory].sort((a, b) => a.id - b.id);
    const newCats = [];
    const currentUnlocked = [...unlockedCats]; 

    const addCat = (id) => {
      if (!currentUnlocked.includes(id) && !newCats.includes(id)) {
        newCats.push(id);
      }
    };

    // 1. REGLAS SIMPLES
    sortedHistory.forEach(week => {
       const g = parseFloat(week.grade);
       if (true) addCat('cat_noob'); 
       if (g < 7.0) addCat('cat_mimido');
       if (g === 10) addCat('cat_nerd');
       const monthIdx = getMonthFromDateStr(week.range.split('-')[0].trim());
       if (g >= 9.0) {
         if (monthIdx === 0) addCat('cat_jan');
         if (monthIdx === 1) addCat('cat_feb');
         if (monthIdx === 2) addCat('cat_mar');
         if (monthIdx === 3) addCat('cat_apr');
         if (monthIdx === 4) addCat('cat_may');
         if (monthIdx === 5) addCat('cat_jun');
         if (monthIdx === 6) addCat('cat_jul');
         if (monthIdx === 7) addCat('cat_aug');
         if (monthIdx === 8) addCat('cat_sep');
         if (monthIdx === 9) addCat('cat_oct');
         if (monthIdx === 10) addCat('cat_nov');
         if (monthIdx === 11) addCat('cat_dec');
       }
    });

    // 2. RACHAS SEMANAS
    let streak9 = 0;
    sortedHistory.forEach(week => {
       if (parseFloat(week.grade) > 9) streak9++;
       else streak9 = 0;
       if (streak9 >= 4) addCat('cat_galleta');
       if (streak9 >= 8) addCat('cat_mangato');
       if (streak9 >= 16) addCat('cat_gatorta');
       if (streak9 >= 32) addCat('cat_jocho');
    });

    // 3. RACHAS MESES
    const monthGroups = {};
    sortedHistory.forEach(week => {
       if(!monthGroups[week.month]) monthGroups[week.month] = [];
       monthGroups[week.month].push(week);
    });
    
    const monthlyAverages = Object.keys(monthGroups).map(m => {
       const weeks = monthGroups[m];
       const sum = weeks.reduce((a, b) => a + parseFloat(b.grade), 0);
       return { month: m, avg: sum / weeks.length, weeks: weeks };
    });

    if (monthlyAverages.some(m => m.avg === 10)) addCat('cat_hacker');
    if (monthlyAverages.filter(m => m.avg === 10).length >= 3) addCat('cat_einstein');
    
    let monthStreak8 = 0;
    monthlyAverages.forEach(m => {
       if(m.avg > 8) monthStreak8++;
       else monthStreak8 = 0;
       if(monthStreak8 >= 3) addCat('cat_rana');
       if(monthStreak8 >= 6) addCat('cat_principe');
       if(monthStreak8 >= 12) addCat('cat_rey');
    });

    // 4. HÁBITOS ESPECÍFICOS
    const checkHabitStreak = (tagId, catId) => {
       let streak = 0;
       monthlyAverages.forEach(m => {
          let tagSum = 0;
          let tagCount = 0;
          m.weeks.forEach(w => {
             w.activities.filter(a => a.tag === tagId).forEach(act => {
                tagSum += parseFloat(calculateActivityScore(act, w.logs[act.id]));
                tagCount++;
             });
          });
          if (tagCount > 0 && (tagSum/tagCount) > 9) streak++;
          else streak = 0;
          if (streak >= 2) addCat(catId);
       });
    };

    checkHabitStreak('exercise', 'gymcat');
    checkHabitStreak('meditation', 'gatozen');
    checkHabitStreak('reading', 'bibliogato');
    checkHabitStreak('cooking', 'chef');
    checkHabitStreak('teeth', 'feli');
    checkHabitStreak('chores', 'esperancito');
    checkHabitStreak('savings', 'bill');
    checkHabitStreak('sunscreen', 'uv');

    const totalUnique = new Set([...currentUnlocked, ...newCats]).size;
    if (totalUnique >= 32) addCat('astral');

    if (newCats.length > 0) {
      setUnlockedCats(prev => [...prev, ...newCats]);
      setNewCatsUnlocked(newCats);
    }
  };

  // --- ACTIONS (HANDLERS CON MODAL) ---

  const requestConcludeWeek = () => {
    setConfirmConfig({
      isOpen: true,
      title: `Cerrar Semana ${weekNumber}`,
      message: '¿Estás listo para guardar tu progreso y avanzar?',
      action: 'CONCLUDE_WEEK',
      data: null,
      isDestructive: false
    });
  };

  const requestDeleteActivity = (id, e) => {
    e.stopPropagation();
    setConfirmConfig({
      isOpen: true,
      title: 'Eliminar Hábito',
      message: '¿Estás seguro? Se borrará de tu lista actual.',
      action: 'DELETE_ACTIVITY',
      data: id,
      isDestructive: true
    });
  };

  const executeConfirmAction = () => {
    const { action, data } = confirmConfig;
    
    if (action === 'DELETE_ACTIVITY') {
      setActivities(activities.filter(a => a.id !== data));
      const newLogs = { ...logs };
      delete newLogs[data];
      setLogs(newLogs);
    } 
    else if (action === 'CONCLUDE_WEEK') {
      const weekSnapshot = {
        id: Date.now(),
        weekNum: weekNumber,
        range: currentRangeStr,
        month: currentMonthName,
        grade: currentGrade,
        activities: [...activities],
        logs: JSON.parse(JSON.stringify(logs))
      };
      const newHistory = [weekSnapshot, ...history];
      setHistory(newHistory);
      checkUnlockCats(newHistory);
      setLogs({});
      setWeekNumber(prev => prev + 1);
      setCurrentDate(addDays(currentDate, 7));
    }

    setConfirmConfig({ ...confirmConfig, isOpen: false });
  };

  // Handlers normales
  const handleSaveEditedWeek = (id, newLogs) => {
    const updatedHistory = history.map(h => {
      if (h.id === id) {
        const newGrade = getWeeklyAverage(h.activities, newLogs);
        return { ...h, logs: newLogs, grade: newGrade };
      }
      return h;
    });
    setHistory(updatedHistory);
    checkUnlockCats(updatedHistory); 
  };

  const handleAddActivity = (newAct) => {
    setActivities([...activities, { ...newAct, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const handleMoveActivity = (index, direction) => {
    const newActivities = [...activities];
    if (direction === 'up' && index > 0) {
      [newActivities[index], newActivities[index - 1]] = [newActivities[index - 1], newActivities[index]];
    } else if (direction === 'down' && index < activities.length - 1) {
      [newActivities[index], newActivities[index + 1]] = [newActivities[index + 1], newActivities[index]];
    }
    setActivities(newActivities);
  };

  const handleCellClick = (act, dayIdx) => {
    if (isEditing) return; 
    if (act.type === 'boolean') {
      const currentVal = logs[act.id]?.[dayIdx];
      setLogs(prev => ({ ...prev, [act.id]: { ...prev[act.id], [dayIdx]: !currentVal } }));
    } else {
      setInputModal({ isOpen: true, act, dayIdx });
    }
  };

  const handleInputSave = (val) => {
    const { act, dayIdx } = inputModal;
    setLogs(prev => ({ ...prev, [act.id]: { ...prev[act.id], [dayIdx]: val } }));
    setInputModal({ isOpen: false, act: null, dayIdx: null });
  };

  const getMonthStats = (targetMonth) => {
    const monthWeeks = history.filter(h => h.month === targetMonth);
    if (monthWeeks.length === 0) return null;
    const sum = monthWeeks.reduce((acc, curr) => acc + parseFloat(curr.grade), 0);
    return (sum / monthWeeks.length).toFixed(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-24 selection:bg-indigo-100">
      
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-2">
                Life Grade <Cat size={18} className="text-indigo-500"/>
              </h1>
              <div className="flex items-center text-xs text-slate-400 font-medium mt-0.5 space-x-2">
                <span className="font-bold text-slate-600">Semana {weekNumber}</span>
                <span>•</span>
                <span className="uppercase">{currentMonthName}</span>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
               <button onClick={() => setBackupModalOpen(true)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-full">
                 <Settings size={20} />
               </button>
               <div className={`px-3 py-1.5 rounded-xl border flex items-center space-x-3 shadow-sm ${Number(currentGrade) >= 8 ? 'bg-emerald-50 border-emerald-100' : 'bg-slate-50 border-slate-100'}`}>
                <div className="text-right">
                  <div className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-0.5">Semanal</div>
                  <div className={`text-2xl font-black leading-none ${Number(currentGrade) >= 8 ? 'text-emerald-600' : Number(currentGrade) >= 6 ? 'text-amber-500' : 'text-red-500'}`}>{currentGrade}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex p-1 bg-slate-100 rounded-xl">
             <button onClick={() => setCurrentTab('active')} className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${currentTab === 'active' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>Registro</button>
             <button onClick={() => setCurrentTab('history')} className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${currentTab === 'history' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>Historial</button>
             <button onClick={() => setCurrentTab('collection')} className={`flex-1 py-2 rounded-lg text-xs font-bold uppercase tracking-wide transition-all ${currentTab === 'collection' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>Santuario</button>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6">
        
        {/* --- PESTAÑA REGISTRO --- */}
        {currentTab === 'active' && (
          <>
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden mb-8 relative">
              <div className="absolute top-2 right-2 z-10">
                 <button onClick={() => setIsEditing(!isEditing)} className={`p-2 rounded-full transition-colors ${isEditing ? 'bg-indigo-100 text-indigo-600' : 'text-slate-300 hover:bg-slate-50'}`}>
                   <Edit3 size={18} />
                 </button>
              </div>

              <div className="grid grid-cols-[1.5fr_repeat(7,1fr)] gap-1 p-4 border-b border-slate-100 bg-slate-50/80">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider self-end pb-1">{isEditing ? 'Editar' : 'Hábito'}</div>
                {days.map((d, i) => <div key={i} className="text-center"><div className="text-[10px] font-bold text-slate-400 mb-1">{d}</div></div>)}
              </div>

              {activities.length === 0 ? (
                <div className="py-12 text-center text-slate-400">
                  <p className="text-sm font-medium">Añade hábitos para comenzar.</p>
                </div>
              ) : (
                <div className="divide-y divide-slate-50">
                  {activities.map((act, idx) => (
                    <div key={act.id} className={`grid grid-cols-[1.5fr_repeat(7,1fr)] gap-1 p-3 items-center transition-colors relative ${isEditing ? 'bg-indigo-50/30' : 'hover:bg-slate-50/50'}`}>
                      <div className="pr-2 min-w-0">
                        <div className="flex items-center space-x-1.5 mb-1">
                          <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${act.color}`}></div>
                          <h3 className="font-bold text-slate-700 text-xs leading-tight truncate">{act.name}</h3>
                        </div>
                        {isEditing ? (
                          <div className="flex items-center space-x-1 mt-1">
                            <button onClick={(e) => { e.stopPropagation(); handleMoveActivity(idx, 'up'); }} disabled={idx === 0} className="p-1 rounded bg-white border border-slate-200 text-slate-500 disabled:opacity-30 hover:text-indigo-600"><ArrowUp size={12}/></button>
                            <button onClick={(e) => { e.stopPropagation(); handleMoveActivity(idx, 'down'); }} disabled={idx === activities.length - 1} className="p-1 rounded bg-white border border-slate-200 text-slate-500 disabled:opacity-30 hover:text-indigo-600"><ArrowDown size={12}/></button>
                            <button onClick={(e) => requestDeleteActivity(act.id, e)} className="p-1 rounded bg-white border border-red-200 text-red-500 hover:bg-red-50 ml-1"><Trash2 size={12}/></button>
                          </div>
                        ) : (
                          <span className={`text-[9px] font-bold px-1.5 rounded ${Number(calculateActivityScore(act, logs[act.id])) >= 8 ? 'text-emerald-600 bg-emerald-50' : 'text-slate-500 bg-slate-100'}`}>
                             {calculateActivityScore(act, logs[act.id])} pts
                          </span>
                        )}
                      </div>
                      {days.map((_, i) => (
                        <button key={i} disabled={isEditing} onClick={() => handleCellClick(act, i)} className={`aspect-square rounded-xl flex items-center justify-center transition-all border-2 ${logs[act.id]?.[i] ? `${act.color} border-transparent text-white` : 'bg-white border-slate-100 hover:border-slate-300 text-transparent'}`}>
                           {act.type === 'boolean' && logs[act.id]?.[i] ? <CheckCircle2 size={16}/> : <span className="text-[10px] font-black">{logs[act.id]?.[i]}</span>}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
              )}
              {!isEditing && (
                <button onClick={() => setAddModalOpen(true)} className="w-full py-4 bg-slate-50 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 border-t border-slate-100">
                  <Plus size={16} /><span>Nuevo Hábito</span>
                </button>
              )}
            </div>
            <div className="flex justify-end">
               <button onClick={requestConcludeWeek} className="flex items-center space-x-2 px-6 py-3 bg-slate-800 text-white rounded-xl font-bold shadow-lg hover:bg-slate-900 transition-transform active:scale-95 text-sm">
                 <Save size={18} /><span>Cerrar Semana</span>
               </button>
            </div>
          </>
        )}

        {/* --- PESTAÑA HISTORIAL --- */}
        {currentTab === 'history' && (
          <div className="space-y-6">
            <HistoryChart history={history} />
            <div className="space-y-4">
              {history.length === 0 ? (
                 <div className="text-center py-12 text-slate-400"><History size={48} className="mx-auto mb-4 opacity-20" /><p className="text-sm">Historial vacío.</p></div>
              ) : (
                history.map((h, idx) => {
                  const showSeparator = idx === 0 || history[idx-1].month !== h.month;
                  const monthAvg = getMonthStats(h.month);
                  return (
                    <React.Fragment key={h.id || idx}>
                      {showSeparator && (
                         <div className="sticky top-20 z-20 py-3 bg-slate-50/95 backdrop-blur-sm">
                           <div className="flex items-center justify-between">
                             <div className="h-px bg-slate-200 flex-1"></div>
                             <div className="px-4 flex items-center gap-2">
                               <span className="text-xs font-black text-slate-500 uppercase tracking-widest">{h.month}</span>
                               <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${Number(monthAvg)>=9 ? 'bg-amber-100 text-amber-600' : 'bg-slate-200 text-slate-600'}`}>Avg: {monthAvg}</span>
                             </div>
                             <div className="h-px bg-slate-200 flex-1"></div>
                           </div>
                         </div>
                      )}
                      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm relative group">
                         <button onClick={() => setEditHistoryModal({ isOpen: true, data: h })} className="absolute top-2 right-2 p-2 bg-slate-50 text-slate-400 hover:text-indigo-600 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                           <Edit3 size={14}/> <span className="text-xs font-bold ml-1">Editar</span>
                         </button>
                         <div className="flex justify-between items-start mb-4 border-b border-slate-50 pb-4">
                            <div>
                              <div className="flex items-center space-x-2">
                                <h4 className="font-black text-slate-800 text-lg">Semana {h.weekNum}</h4>
                                <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2 rounded-full">{h.range}</span>
                              </div>
                            </div>
                            <div className={`px-3 py-1 rounded-lg text-lg font-black ${Number(h.grade) >= 8 ? 'bg-emerald-100 text-emerald-600' : Number(h.grade) >= 6 ? 'bg-amber-100 text-amber-600' : 'bg-red-100 text-red-600'}`}>{h.grade}</div>
                         </div>
                         <div className="space-y-2 opacity-80 mb-4">
                           {h.activities.map((act, i) => {
                              const score = calculateActivityScore(act, h.logs[act.id]);
                              return <div key={i} className="flex justify-between items-center text-sm"><span className="text-slate-600 font-medium">{act.name}</span><span className="font-bold text-slate-400 text-xs">{score}/10</span></div>;
                           })}
                         </div>
                      </div>
                    </React.Fragment>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* --- PESTAÑA SANTUARIO (COLECCIÓN) --- */}
        {currentTab === 'collection' && (
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm min-h-[500px]">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-black text-slate-800 mb-2">Santuario de Gatos</h2>
              <p className="text-slate-400 text-sm">Colecciona los {CAT_DB.length} gatos.</p>
              <div className="mt-2 text-xs font-bold text-indigo-500 bg-indigo-50 inline-block px-3 py-1 rounded-full">
                {unlockedCats.length} / {CAT_DB.length} Desbloqueados
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              {CAT_DB.map(cat => {
                const isUnlocked = unlockedCats.includes(cat.id);
                return (
                  <div key={cat.id} className={`flex flex-col items-center text-center p-4 rounded-2xl transition-all ${isUnlocked ? 'bg-white border border-slate-100 shadow-lg' : 'bg-slate-50 opacity-60'}`}>
                    <div className="mb-4"><CatAvatar cat={cat} locked={!isUnlocked} /></div>
                    <h3 className={`font-bold text-sm mb-1 ${isUnlocked ? 'text-slate-800' : 'text-slate-400'}`}>{isUnlocked ? cat.name : '???'}</h3>
                    <p className="text-[10px] text-slate-400 font-medium leading-tight px-2">{cat.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

      </div>

      <ValueInputModal isOpen={inputModal.isOpen} onClose={() => setInputModal({...inputModal, isOpen: false})} onSave={handleInputSave} type={inputModal.act?.type} title={inputModal.act?.name} target={inputModal.act?.target} />
      <AddActivityModal isOpen={addModalOpen} onClose={() => setAddModalOpen(false)} onAdd={handleAddActivity} />
      <CatUnlockModal cats={newCatsUnlocked} onClose={() => setNewCatsUnlocked([])} />
      <EditHistoryModal isOpen={editHistoryModal.isOpen} weekData={editHistoryModal.data} onClose={() => setEditHistoryModal({...editHistoryModal, isOpen: false})} onSave={handleSaveEditedWeek} />
      <DataBackupModal isOpen={backupModalOpen} onClose={() => setBackupModalOpen(false)} />
      
      {/* Modal Confirmación Reintegrado */}
      <ConfirmModal 
        isOpen={confirmConfig.isOpen} 
        title={confirmConfig.title} 
        message={confirmConfig.message} 
        onClose={() => setConfirmConfig({ ...confirmConfig, isOpen: false })} 
        onConfirm={executeConfirmAction} 
        isDestructive={confirmConfig.isDestructive} 
      />
    
    </div>
  );
}