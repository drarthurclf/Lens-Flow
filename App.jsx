import { useState, useEffect } from "react";

const C = {
  navy:"#0A1628", navyLight:"#112240", teal:"#00C9B1", gold:"#F4C542",
  white:"#F0F4FF", muted:"#8892A4", danger:"#FF5A5F", success:"#2ECC71",
  card:"#0D1F3C", border:"rgba(0,201,177,0.15)", purple:"#7C6FFF",
};

const fmt = v => `R$ ${Number(v).toLocaleString("pt-BR",{minimumFractionDigits:2})}`;
const TAX = {pix:0,debito:0.013,credito1x:0.029,credito2x:0.039,credito3x6x:0.05};
function calcNet(gross,pay,hasInvoice=true){
  const card=(TAX[pay]||0)*gross, afterCard=gross-card, ir=hasInvoice?afterCard*0.15:0;
  return {gross,card,ir,net:afterCard-ir};
}

// ── Data ──────────────────────────────────────────────────────────────────────
const ACCOUNTS = {
  "dr.mendes":{
    doctor:   {user:"dr.mendes",   pass:"med123",   name:"Dr. Carlos Mendes",   crm:"CRM-SP 98.432",specialty:"Oftalmologia",           phone:"11999001122",email:"carlos@mendesoftalmo.com.br",plan:"Pro",planRenew:"2026-05-14"},
    attendant:{user:"atend.mendes",pass:"atend123", name:"Juliana Ramos"},
  },
  "dra.figueiredo":{
    doctor:   {user:"dra.figueiredo",pass:"med456", name:"Dra. Ana Figueiredo",crm:"CRM-SP 77.210",specialty:"Oftalmologia — Catarata",phone:"11988002233",email:"ana@figueiredovision.com.br",plan:"Pro",planRenew:"2026-06-01"},
    attendant:{user:"atend.fig",    pass:"atend456",name:"Carla Souza"},
  },
};

const SEED = {
  "dr.mendes":[
    {id:1,name:"Maria Aparecida Silva",phone:"11999887766",cpf:"123.456.789-00",eye:"OD",modality:"particular",convenioName:"",convenioCard:"",lens:"TECNIS Symfony ZXR00V",lensStatus:"arrived",surgeryDate:"2026-04-22",surgeryPrice:3500,surgeryPayment:"credito3x6x",surgeryHasInvoice:true,surgeryInvoiceNumber:"NF-e 001233",surgeryInvoiceDate:"2026-04-10",surgeryInvoiceValue:3500,includeLens:true,lensPrice:4590,lensPayment:"credito3x6x",lensHasInvoice:true,lensInvoiceNumber:"NF-e 001234",lensInvoiceDate:"2026-04-10",lensInvoiceValue:4590,toricIncision:"",toricAxis:"",notes:"Miopia -4.5",funnelStatus:"confirmed",dropReason:"",createdBy:"Juliana Ramos",isPreRegistration:false},
    {id:2,name:"Sandra Melo Costa",    phone:"11977665544",cpf:"456.123.789-00",eye:"AO",modality:"social",    convenioName:"",convenioCard:"",lens:"HOYA iSert 251",          lensStatus:"arrived", surgeryDate:"2026-04-18",surgeryPrice:2690,surgeryPayment:"pix",         surgeryHasInvoice:false,surgeryInvoiceNumber:"",            surgeryInvoiceDate:"",           surgeryInvoiceValue:"",  includeLens:false,lensPrice:"",  lensPayment:"pix",  lensHasInvoice:false,lensInvoiceNumber:"",lensInvoiceDate:"",lensInvoiceValue:"",toricIncision:"",toricAxis:"",notes:"Bilateral",      funnelStatus:"whatsapp_sent",dropReason:"",createdBy:"Juliana Ramos",isPreRegistration:false},
    {id:3,name:"Roberto Alves Lima",   phone:"11966554433",cpf:"789.012.345-00",eye:"OE",modality:"convenio",  convenioName:"Unimed",convenioCard:"123456",lens:"TECNIS 1-Piece ZCB00",lensStatus:"ordered",surgeryDate:"2026-05-05",surgeryPrice:"",surgeryPayment:"pix",surgeryHasInvoice:false,surgeryInvoiceNumber:"",surgeryInvoiceDate:"",surgeryInvoiceValue:"",includeLens:true,lensPrice:4590,lensPayment:"pix",lensHasInvoice:false,lensInvoiceNumber:"",lensInvoiceDate:"",lensInvoiceValue:"",toricIncision:"",toricAxis:"",notes:"Catarata senil",funnelStatus:"attendant_registered",dropReason:"",createdBy:"Dr. Carlos Mendes",isPreRegistration:false},
    // Pre-registration examples (doctor only)
    {id:4,name:"Paulo Henrique Ramos", phone:"11955443322",cpf:"",              eye:"OD",modality:"",           convenioName:"",convenioCard:"",lens:"",              lensStatus:"pending_order",surgeryDate:"",   surgeryPrice:"",surgeryPayment:"pix",surgeryHasInvoice:false,surgeryInvoiceNumber:"",surgeryInvoiceDate:"",surgeryInvoiceValue:"",includeLens:true,lensPrice:"",lensPayment:"pix",lensHasInvoice:false,lensInvoiceNumber:"",lensInvoiceDate:"",lensInvoiceValue:"",toricIncision:"",toricAxis:"",notes:"Indicadas: TECNIS Synergy ou PureSee. Aguardando definição com atendente.",funnelStatus:"left_consultation",dropReason:"",createdBy:"Dr. Carlos Mendes",isPreRegistration:true},
    {id:5,name:"Fernanda Correia",     phone:"11944332211",cpf:"",              eye:"AO",modality:"",           convenioName:"",convenioCard:"",lens:"",              lensStatus:"pending_order",surgeryDate:"",   surgeryPrice:"",surgeryPayment:"pix",surgeryHasInvoice:false,surgeryInvoiceNumber:"",surgeryInvoiceDate:"",surgeryInvoiceValue:"",includeLens:true,lensPrice:"",lensPayment:"pix",lensHasInvoice:false,lensInvoiceNumber:"",lensInvoiceDate:"",lensInvoiceValue:"",toricIncision:"",toricAxis:"",notes:"Indicadas: AT LARA ou TECNIS Eyhance. Bilateral.",funnelStatus:"dropped_financial",dropReason:"Assustou com valor da lente premium",createdBy:"Dr. Carlos Mendes",isPreRegistration:false},
  ],
  "dra.figueiredo":[
    {id:1,name:"João Batista Ferreira",phone:"11988776655",cpf:"987.654.321-00",eye:"OE",modality:"particular",convenioName:"",convenioCard:"",lens:"TECNIS Synergy",lensStatus:"ordered",surgeryDate:"2026-04-30",surgeryPrice:3500,surgeryPayment:"pix",surgeryHasInvoice:false,surgeryInvoiceNumber:"",surgeryInvoiceDate:"",surgeryInvoiceValue:"",includeLens:true,lensPrice:4590,lensPayment:"pix",lensHasInvoice:false,lensInvoiceNumber:"",lensInvoiceDate:"",lensInvoiceValue:"",toricIncision:"",toricAxis:"",notes:"Catarata avançada",funnelStatus:"attendant_registered",dropReason:"",createdBy:"Carla Souza",isPreRegistration:false},
  ],
};

const DEFAULT_LENSES = [
  // ── Johnson & Johnson — TECNIS ────────────────────────────────────────────
  {id:1,  name:"TECNIS 1-Piece ZCB00",              brand:"Johnson & Johnson", type:"Monofocal", toric:false},
  {id:2,  name:"TECNIS Eyhance ICB00",               brand:"Johnson & Johnson", type:"Monofocal", toric:false},
  {id:3,  name:"TECNIS Eyhance Toric II",            brand:"Johnson & Johnson", type:"Monofocal", toric:true },
  {id:4,  name:"TECNIS Multifocal ZKB00 (+2,75)",    brand:"Johnson & Johnson", type:"Bifocal",   toric:false},
  {id:5,  name:"TECNIS Multifocal ZLB00 (+3,25)",    brand:"Johnson & Johnson", type:"Bifocal",   toric:false},
  {id:6,  name:"TECNIS Symfony ZXR00V",              brand:"Johnson & Johnson", type:"EDOF",      toric:false},
  {id:7,  name:"TECNIS Symfony Toric ZXT",           brand:"Johnson & Johnson", type:"EDOF",      toric:true },
  {id:8,  name:"TECNIS Synergy",                     brand:"Johnson & Johnson", type:"Trifocal",  toric:false},
  {id:9,  name:"TECNIS Synergy Toric II",            brand:"Johnson & Johnson", type:"Trifocal",  toric:true },
  {id:10, name:"TECNIS PureSee",                     brand:"Johnson & Johnson", type:"EDOF",      toric:false},
  {id:11, name:"TECNIS PureSee Toric II",            brand:"Johnson & Johnson", type:"EDOF",      toric:true },
  {id:12, name:"TECNIS Odyssey",                     brand:"Johnson & Johnson", type:"Trifocal",  toric:false},
  // ── Zeiss — AT Family ────────────────────────────────────────────────────
  {id:13, name:"AT ELANA 841",                       brand:"Zeiss",             type:"Monofocal", toric:false},
  {id:14, name:"AT TORBI 709",                       brand:"Zeiss",             type:"Monofocal", toric:true },
  {id:15, name:"AT LISA 809",                        brand:"Zeiss",             type:"Bifocal",   toric:false},
  {id:16, name:"AT LISA Toric 909",                  brand:"Zeiss",             type:"Bifocal",   toric:true },
  {id:17, name:"AT LISA tri 839",                    brand:"Zeiss",             type:"Trifocal",  toric:false},
  {id:18, name:"AT LISA tri toric 939",              brand:"Zeiss",             type:"Trifocal",  toric:true },
  {id:19, name:"AT LARA 829",                        brand:"Zeiss",             type:"EDOF",      toric:false},
  {id:20, name:"AT LARA Toric 929",                  brand:"Zeiss",             type:"EDOF",      toric:true },
  // ── Hanita Lenses ─────────────────────────────────────────────────────────
  {id:21, name:"Hanita Spheric",                     brand:"Hanita Lenses",     type:"Monofocal", toric:false},
  {id:22, name:"Hanita Aspheric AF",                 brand:"Hanita Lenses",     type:"Monofocal", toric:false},
  {id:23, name:"Hanita Aspheric HP",                 brand:"Hanita Lenses",     type:"Monofocal", toric:false},
  {id:24, name:"Hanita VisTor",                      brand:"Hanita Lenses",     type:"Monofocal", toric:true },
  {id:25, name:"Hanita PerfecTor",                   brand:"Hanita Lenses",     type:"Monofocal", toric:true },
  {id:26, name:"Hanita Active",                      brand:"Hanita Lenses",     type:"EDOF",      toric:false},
  {id:27, name:"Hanita EXtend",                      brand:"Hanita Lenses",     type:"EDOF",      toric:true },
  {id:28, name:"Hanita FullRange",                   brand:"Hanita Lenses",     type:"Trifocal",  toric:false},
  {id:29, name:"Hanita Intensity Pentafocal",        brand:"Hanita Lenses",     type:"Trifocal",  toric:false},
  {id:30, name:"Hanita Intensity Pentafocal Toric",  brand:"Hanita Lenses",     type:"Trifocal",  toric:true },
  // ── Biotech Healthcare ────────────────────────────────────────────────────
  {id:31, name:"Optiflex Genesis",                   brand:"Biotech Healthcare", type:"Monofocal", toric:false},
  {id:32, name:"Eyecryl Plus",                       brand:"Biotech Healthcare", type:"Monofocal", toric:false},
  {id:33, name:"Eyecryl Toric",                      brand:"Biotech Healthcare", type:"Monofocal", toric:true },
  {id:34, name:"Eyecryl Sert",                       brand:"Biotech Healthcare", type:"EDOF",      toric:false},
  {id:35, name:"Eyecryl Sert Toric",                 brand:"Biotech Healthcare", type:"EDOF",      toric:true },
  {id:36, name:"Optiflex Trio",                      brand:"Biotech Healthcare", type:"Trifocal",  toric:false},
  {id:37, name:"Optiflex Trio Toric",                brand:"Biotech Healthcare", type:"Trifocal",  toric:true },
  {id:38, name:"Optiflex Trio Plus",                 brand:"Biotech Healthcare", type:"Trifocal",  toric:false},
  {id:39, name:"Optiflex Trio Plus Toric",           brand:"Biotech Healthcare", type:"Trifocal",  toric:true },
  {id:40, name:"Optiflex Xtense Comfort Plus",       brand:"Biotech Healthcare", type:"EDOF",      toric:false},
];

const JJLENSES       = DEFAULT_LENSES.filter(l=>l.brand==="Johnson & Johnson").map(l=>l.name);
const ZEISSLENSES    = DEFAULT_LENSES.filter(l=>l.brand==="Zeiss").map(l=>l.name);
const HANITALENSES   = DEFAULT_LENSES.filter(l=>l.brand==="Hanita Lenses").map(l=>l.name);
const BIOTECHLENSES  = DEFAULT_LENSES.filter(l=>l.brand==="Biotech Healthcare").map(l=>l.name);

const DEFAULT_SUPPLIERS = [
  {id:1, name:"Johnson & Johnson Vision", contact:"", phone:"", lenses:JJLENSES,      notes:"Portfólio TECNIS completo. Cadastre o contato do seu representante."},
  {id:2, name:"Zeiss",                    contact:"", phone:"", lenses:ZEISSLENSES,   notes:"Família AT (ELANA · TORBI · LISA · LISA tri · LARA). Cadastre o contato do seu representante."},
  {id:3, name:"Hanita Lenses",            contact:"", phone:"", lenses:HANITALENSES,  notes:"Portfólio completo Hanita. Cadastre o contato do seu representante."},
  {id:4, name:"Biotech Healthcare",       contact:"", phone:"", lenses:BIOTECHLENSES, notes:"Optiflex · Eyecryl. Cadastre o contato do seu representante."},
];

const PAYMENTS = [
  {key:"pix",        label:"PIX (sem taxa)"},
  {key:"debito",     label:"Débito (1,3%)"},
  {key:"credito1x",  label:"Crédito 1x (2,9%)"},
  {key:"credito2x",  label:"Crédito 2x (3,9%)"},
  {key:"credito3x6x",label:"Crédito 3–6x (5,0%)"},
];

const LENS_BASE_TYPES = ["Monofocal","Bifocal","Trifocal","EDOF","Fácica"];
const TYPE_COLOR = {Monofocal:"#60A5FA",Bifocal:"#A78BFA",Trifocal:"#00C9B1",EDOF:"#F4C542",Fácica:"#34D399"};

// ── Primitives ────────────────────────────────────────────────────────────────
const Field = ({label,children,full}) => (
  <div style={{marginBottom:14,gridColumn:full?"1/-1":undefined}}>
    <label style={{display:"block",color:C.muted,fontSize:11,fontWeight:700,marginBottom:5,letterSpacing:.8,textTransform:"uppercase"}}>{label}</label>
    {children}
  </div>
);

const Input = props => (
  <input {...props} style={{width:"100%",background:C.navy,border:`1px solid ${C.border}`,borderRadius:8,padding:"9px 12px",color:C.white,fontSize:13,outline:"none",boxSizing:"border-box",...props.style}}/>
);

const Sel = ({children,...p}) => (
  <select {...p} style={{width:"100%",background:C.navy,border:`1px solid ${C.border}`,borderRadius:8,padding:"9px 12px",color:C.white,fontSize:13,outline:"none",boxSizing:"border-box"}}>{children}</select>
);

const Btn = ({children,variant="primary",...p}) => {
  const s = {
    primary:  {background:C.teal,  color:C.navy},
    secondary:{background:"transparent",color:C.teal,  border:`1px solid ${C.teal}`},
    ghost:    {background:"transparent",color:C.muted, border:`1px solid ${C.border}`},
    danger:   {background:C.danger,color:"#fff"},
    whatsapp: {background:"#25D366",color:"#fff"},
  };
  return <button {...p} style={{padding:"8px 16px",borderRadius:8,border:"none",fontWeight:700,fontSize:13,cursor:"pointer",display:"inline-flex",alignItems:"center",gap:6,...s[variant],...p.style}}>{children}</button>;
};

const Badge = ({type}) => {
  const m = {
    arrived:               {l:"Lente Chegou",       bg:"#1A3A2A",c:C.success},
    ordered:               {l:"Pedido Feito",        bg:"#2A2A0A",c:C.gold},
    pending_order:         {l:"Aguard. Pedido",      bg:"#2A1A1A",c:C.muted},
    confirmed:             {l:"Confirmado",          bg:"#0D2A1F",c:C.success},
    pending:               {l:"Pendente",            bg:"#2A1E0A",c:C.gold},
    whatsapp_sent:         {l:"WA Enviado",          bg:"#0A2A1A",c:"#25D366"},
    nf_sim:                {l:"📄 Com NF",           bg:"#0A1A2A",c:"#60A5FA"},
    nf_nao:                {l:"🚫 Sem NF",           bg:"#2A1A1A",c:"#F87171"},
    particular:            {l:"🏥 Particular",       bg:"#0A1A2A",c:"#60A5FA"},
    convenio:              {l:"📋 Convênio",         bg:"#0A2A1A",c:"#34D399"},
    social:                {l:"🤝 Social",           bg:"#1A0A2A",c:C.purple},
    // Funnel statuses
    left_consultation:     {l:"🚶 Saiu da Consulta", bg:"#1A1A2A",c:"#94A3B8"},
    attendant_registered:  {l:"📝 Atendente Cadastrou",bg:"#0A1A2A",c:"#60A5FA"},
    ordered_f:             {l:"📦 Pedido Feito",     bg:"#2A2A0A",c:C.gold},
    lens_arrived:          {l:"✅ Lente Chegou",     bg:"#1A3A2A",c:C.success},
    whatsapp_sent_f:       {l:"💬 WA Enviado",       bg:"#0A2A1A",c:"#25D366"},
    confirmed_f:           {l:"🎉 Cirurgia Confirmada",  bg:"#0D2A1F",c:C.success},
    payment_done:          {l:"💳 Pagamento Realizado",   bg:"#0A2A1A",c:"#34D399"},
    surgery_done:          {l:"🏆 1º Olho Realizado",     bg:"#0A1F2A",c:C.teal},
    eye2_waiting:          {l:"👁 Aguardando 2º Olho",    bg:"#1A1A2A",c:"#94A3B8"},
    eye2_ordered:          {l:"📦 2º Olho — Pedido",      bg:"#2A2A0A",c:C.gold},
    eye2_arrived:          {l:"✅ 2º Olho — Chegou",      bg:"#1A3A2A",c:C.success},
    eye2_whatsapp:         {l:"💬 2º Olho — WA",          bg:"#0A2A1A",c:"#25D366"},
    eye2_confirmed:        {l:"🎉 2º Olho Confirmado",    bg:"#0D2A1F",c:C.success},
    eye2_payment:          {l:"💳 2º Olho — Pagamento",   bg:"#0A2A1A",c:"#34D399"},
    eye2_done:             {l:"🏆 Ambos Olhos Concluídos",bg:"#0A1F2A",c:C.teal},
    dropped_financial:     {l:"💸 Desistiu — Financeiro",bg:"#2A1A1A",c:"#F87171"},
    dropped_no_show:       {l:"👻 Não Voltou",       bg:"#2A1A1A",c:"#F87171"},
    dropped_plan:          {l:"📋 Optou pelo Plano", bg:"#1A1A2A",c:C.muted},
    waiting_decision:      {l:"🤔 Aguardando Decisão",bg:"#1A1A2A",c:C.gold},
    pre_registration:      {l:"⚡ Pré-cadastro",     bg:"#1A0A2A",c:C.purple},
  };
  const s = m[type]||{l:type,bg:"#1A1A2A",c:C.muted};
  return <span style={{background:s.bg,color:s.c,padding:"3px 9px",borderRadius:20,fontSize:11,fontWeight:700,whiteSpace:"nowrap"}}>{s.l}</span>;
};

const Modal = ({title,onClose,children}) => (
  <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.75)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:1000,padding:20}}>
    <div style={{background:C.navyLight,border:`1px solid ${C.border}`,borderRadius:16,width:"100%",maxWidth:720,maxHeight:"92vh",overflow:"auto"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"18px 22px",borderBottom:`1px solid ${C.border}`}}>
        <h2 style={{margin:0,color:C.teal,fontSize:17,fontFamily:"'Syne',sans-serif"}}>{title}</h2>
        <button onClick={onClose} style={{background:"none",border:"none",color:C.muted,fontSize:20,cursor:"pointer"}}>✕</button>
      </div>
      <div style={{padding:22}}>{children}</div>
    </div>
  </div>
);

// ── Login + Register ──────────────────────────────────────────────────────────
function PassInput({value,onChange,placeholder,onKeyDown}){
  const [show,setShow]=useState(false);
  return(
    <div style={{position:"relative"}}>
      <Input type={show?"text":"password"} value={value} onChange={onChange} placeholder={placeholder||"••••••••"} onKeyDown={onKeyDown} style={{paddingRight:40}}/>
      <button onClick={()=>setShow(s=>!s)} style={{position:"absolute",right:10,top:"50%",transform:"translateY(-50%)",background:"none",border:"none",color:C.muted,cursor:"pointer",fontSize:16}}>{show?"🙈":"👁"}</button>
    </div>
  );
}

function LoginScreen({onLogin,onRegister}){
  const [user,setUser]=useState(""), [pass,setPass]=useState(""), [err,setErr]=useState("");
  const handle=()=>{
    setErr("");
    for(const [accountId,acc] of Object.entries(ACCOUNTS)){
      if(acc.doctor.user===user&&acc.doctor.pass===pass){onLogin({role:"doctor",accountId,...acc.doctor});return;}
      if(acc.attendant.user===user&&acc.attendant.pass===pass){onLogin({role:"attendant",accountId,...acc.attendant});return;}
    }
    setErr("Usuário ou senha inválidos.");
  };
  return(
    <div style={{minHeight:"100vh",background:`radial-gradient(ellipse at 30% 20%,#0D2A40 0%,${C.navy} 65%)`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans',sans-serif"}}>
      <div style={{width:"100%",maxWidth:420,padding:20}}>
        <div style={{textAlign:"center",marginBottom:36}}>
          <div style={{fontSize:52,marginBottom:8}}>👁</div>
          <div style={{fontFamily:"'Syne',sans-serif",fontSize:34,fontWeight:800,color:C.white,letterSpacing:-1}}>LensFlow</div>
          <div style={{color:C.muted,fontSize:14,marginTop:4}}>Gestão de Lentes Intraoculares</div>
          <div style={{display:"inline-block",background:"rgba(0,201,177,.1)",border:`1px solid ${C.border}`,borderRadius:20,padding:"3px 12px",marginTop:8,color:C.teal,fontSize:11,fontWeight:700}}>PLANO PRO · SaaS</div>
        </div>
        <div style={{background:C.navyLight,border:`1px solid ${C.border}`,borderRadius:18,padding:32}}>
          <h2 style={{fontFamily:"'Syne',sans-serif",color:C.white,fontSize:20,marginBottom:22,fontWeight:800}}>Entrar na conta</h2>
          <Field label="Usuário"><Input value={user} onChange={e=>setUser(e.target.value)} placeholder="seu usuário" onKeyDown={e=>e.key==="Enter"&&handle()} autoComplete="username"/></Field>
          <Field label="Senha"><PassInput value={pass} onChange={e=>setPass(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handle()}/></Field>
          {err&&<div style={{background:"rgba(255,90,95,.12)",border:`1px solid ${C.danger}40`,color:C.danger,borderRadius:8,padding:"10px 14px",fontSize:13,marginBottom:14}}>⚠️ {err}</div>}
          <Btn style={{width:"100%",justifyContent:"center",padding:"12px",fontSize:15,marginTop:4}} onClick={handle}>Entrar →</Btn>
          <div style={{marginTop:16,textAlign:"center"}}>
            <span style={{color:C.muted,fontSize:13}}>Ainda não tem conta? </span>
            <button onClick={onRegister} style={{background:"none",border:"none",color:C.teal,fontWeight:700,fontSize:13,cursor:"pointer",textDecoration:"underline"}}>Cadastrar-se</button>
          </div>
          <div style={{marginTop:18,padding:14,background:"rgba(0,0,0,.2)",borderRadius:10,fontSize:12,color:C.muted}}>
            <div style={{fontWeight:700,marginBottom:8,letterSpacing:.5}}>CONTAS DEMO</div>
            <div style={{marginBottom:4}}>👨‍⚕️ Médico: <span style={{color:C.white}}>dr.mendes</span> · <span style={{color:C.white}}>med123</span></div>
            <div>👩‍💼 Atendente: <span style={{color:C.white}}>atend.mendes</span> · <span style={{color:C.white}}>atend123</span></div>
          </div>
        </div>
        <div style={{textAlign:"center",color:C.muted,fontSize:12,marginTop:18}}>© 2026 LensFlow · Todos os direitos reservados</div>
      </div>
    </div>
  );
}

// ── Register ──────────────────────────────────────────────────────────────────
const STEPS=[
  {id:"doctor",   title:"Dados do Médico",    icon:"👨‍⚕️"},
  {id:"access",   title:"Acesso do Médico",   icon:"🔐"},
  {id:"attendant",title:"Conta da Atendente", icon:"👩‍💼"},
  {id:"done",     title:"Conta criada!",      icon:"✅"},
];

function RegisterScreen({onBack,onCreated}){
  const [step,setStep]=useState(0);
  const [err,setErr]=useState("");
  const [doc,setDoc]=useState({name:"",crm:"",specialty:"Oftalmologia",phone:"",email:""});
  const [acc,setAcc]=useState({user:"",pass:"",pass2:""});
  const [att,setAtt]=useState({name:"",user:"",pass:"",pass2:""});

  const setD=(k,v)=>setDoc(f=>({...f,[k]:v}));
  const setA=(k,v)=>setAcc(f=>({...f,[k]:v}));
  const setT=(k,v)=>setAtt(f=>({...f,[k]:v}));

  const next=()=>{
    setErr("");
    if(step===0){
      if(!doc.name.trim()||!doc.crm.trim()){setErr("Nome e CRM são obrigatórios.");return;}
    }
    if(step===1){
      if(!acc.user.trim()){setErr("Escolha um nome de usuário.");return;}
      if(acc.pass.length<6){setErr("A senha deve ter pelo menos 6 caracteres.");return;}
      if(acc.pass!==acc.pass2){setErr("As senhas não coincidem.");return;}
      // check duplicate username
      for(const a of Object.values(ACCOUNTS)){
        if(a.doctor.user===acc.user||a.attendant.user===acc.user){setErr("Este usuário já está em uso. Escolha outro.");return;}
      }
    }
    if(step===2){
      if(!att.name.trim()){setErr("Nome da atendente é obrigatório.");return;}
      if(!att.user.trim()){setErr("Escolha um usuário para a atendente.");return;}
      if(att.user===acc.user){setErr("O usuário da atendente deve ser diferente do médico.");return;}
      if(att.pass.length<6){setErr("A senha da atendente deve ter pelo menos 6 caracteres.");return;}
      if(att.pass!==att.pass2){setErr("As senhas da atendente não coincidem.");return;}
      // create account
      const accountId=acc.user;
      ACCOUNTS[accountId]={
        doctor:   {user:acc.user,pass:acc.pass,   name:doc.name,crm:doc.crm,specialty:doc.specialty,phone:doc.phone,email:doc.email,plan:"Pro",planRenew:"2027-04-14"},
        attendant:{user:att.user,pass:att.pass,   name:att.name},
      };
      setStep(3);
      return;
    }
    if(step<3)setStep(s=>s+1);
  };

  const login=()=>{
    const accountId=acc.user;
    onCreated({role:"doctor",accountId,...ACCOUNTS[accountId].doctor});
  };

  const progress=step<3?(step/2)*100:100;

  return(
    <div style={{minHeight:"100vh",background:`radial-gradient(ellipse at 30% 20%,#0D2A40 0%,${C.navy} 65%)`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'DM Sans',sans-serif"}}>
      <div style={{width:"100%",maxWidth:500,padding:20}}>

        {/* Header */}
        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{fontSize:44,marginBottom:6}}>👁</div>
          <div style={{fontFamily:"'Syne',sans-serif",fontSize:28,fontWeight:800,color:C.white,letterSpacing:-1}}>LensFlow</div>
          <div style={{color:C.muted,fontSize:13,marginTop:3}}>Criar nova conta</div>
        </div>

        {/* Step indicators */}
        {step<3&&(
          <div style={{display:"flex",alignItems:"center",marginBottom:24,gap:0}}>
            {STEPS.slice(0,3).map((s,i)=>(
              <div key={s.id} style={{display:"flex",alignItems:"center",flex:i<2?1:"auto"}}>
                <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                  <div style={{width:34,height:34,borderRadius:"50%",background:i<step?"rgba(0,201,177,.2)":i===step?C.teal:C.card,border:`2px solid ${i<=step?C.teal:C.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,transition:"all .3s"}}>
                    {i<step?"✓":s.icon}
                  </div>
                  <span style={{color:i===step?C.teal:C.muted,fontSize:10,fontWeight:i===step?700:400,whiteSpace:"nowrap"}}>{s.title}</span>
                </div>
                {i<2&&<div style={{flex:1,height:2,background:i<step?C.teal:C.border,marginBottom:18,transition:"background .3s"}}/>}
              </div>
            ))}
          </div>
        )}

        <div style={{background:C.navyLight,border:`1px solid ${C.border}`,borderRadius:18,padding:28}}>

          {/* Step 0 — Doctor info */}
          {step===0&&(
            <>
              <h2 style={{fontFamily:"'Syne',sans-serif",color:C.white,fontSize:18,marginBottom:20,fontWeight:800}}>👨‍⚕️ Dados do Médico</h2>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                <Field label="Nome completo" full><Input value={doc.name} onChange={e=>setD("name",e.target.value)} placeholder="Dr. João Silva"/></Field>
                <Field label="CRM"><Input value={doc.crm} onChange={e=>setD("crm",e.target.value)} placeholder="CRM-SP 12.345"/></Field>
                <Field label="Especialidade"><Input value={doc.specialty} onChange={e=>setD("specialty",e.target.value)} placeholder="Oftalmologia"/></Field>
                <Field label="Telefone"><Input value={doc.phone} onChange={e=>setD("phone",e.target.value)} placeholder="11999990000"/></Field>
                <Field label="E-mail" full><Input type="email" value={doc.email} onChange={e=>setD("email",e.target.value)} placeholder="dr@email.com"/></Field>
              </div>
            </>
          )}

          {/* Step 1 — Doctor access */}
          {step===1&&(
            <>
              <h2 style={{fontFamily:"'Syne',sans-serif",color:C.white,fontSize:18,marginBottom:8,fontWeight:800}}>🔐 Seu acesso</h2>
              <div style={{color:C.muted,fontSize:13,marginBottom:20}}>Defina o usuário e senha que você usará para entrar no sistema.</div>
              <Field label="Nome de usuário">
                <Input value={acc.user} onChange={e=>setA("user",e.target.value.toLowerCase().replace(/\s/g,""))} placeholder="ex: dr.joao"/>
                <div style={{color:C.muted,fontSize:11,marginTop:4}}>Sem espaços. Ex: dr.joaosilva</div>
              </Field>
              <Field label="Senha"><PassInput value={acc.pass} onChange={e=>setA("pass",e.target.value)} placeholder="Mínimo 6 caracteres"/></Field>
              <Field label="Confirmar senha"><PassInput value={acc.pass2} onChange={e=>setA("pass2",e.target.value)} placeholder="Repita a senha"/></Field>
              {acc.pass.length>0&&acc.pass2.length>0&&(
                <div style={{fontSize:12,marginTop:-8,marginBottom:8,color:acc.pass===acc.pass2?C.success:C.danger}}>
                  {acc.pass===acc.pass2?"✅ Senhas coincidem":"❌ Senhas não coincidem"}
                </div>
              )}
            </>
          )}

          {/* Step 2 — Attendant */}
          {step===2&&(
            <>
              <h2 style={{fontFamily:"'Syne',sans-serif",color:C.white,fontSize:18,marginBottom:8,fontWeight:800}}>👩‍💼 Conta da Atendente</h2>
              <div style={{color:C.muted,fontSize:13,marginBottom:20}}>Crie o acesso para sua atendente. Ela poderá cadastrar pacientes e ver a agenda, mas <strong style={{color:C.white}}>não verá o financeiro</strong>.</div>
              <Field label="Nome da atendente"><Input value={att.name} onChange={e=>setT("name",e.target.value)} placeholder="Ex: Ana Souza"/></Field>
              <Field label="Usuário da atendente">
                <Input value={att.user} onChange={e=>setT("user",e.target.value.toLowerCase().replace(/\s/g,""))} placeholder="ex: atend.ana"/>
              </Field>
              <Field label="Senha da atendente"><PassInput value={att.pass} onChange={e=>setT("pass",e.target.value)} placeholder="Mínimo 6 caracteres"/></Field>
              <Field label="Confirmar senha"><PassInput value={att.pass2} onChange={e=>setT("pass2",e.target.value)} placeholder="Repita a senha"/></Field>
              {att.pass.length>0&&att.pass2.length>0&&(
                <div style={{fontSize:12,marginTop:-8,marginBottom:8,color:att.pass===att.pass2?C.success:C.danger}}>
                  {att.pass===att.pass2?"✅ Senhas coincidem":"❌ Senhas não coincidem"}
                </div>
              )}
            </>
          )}

          {/* Step 3 — Done */}
          {step===3&&(
            <div style={{textAlign:"center",padding:"10px 0"}}>
              <div style={{fontSize:56,marginBottom:12}}>🎉</div>
              <h2 style={{fontFamily:"'Syne',sans-serif",color:C.teal,fontSize:22,marginBottom:8,fontWeight:800}}>Conta criada com sucesso!</h2>
              <div style={{color:C.muted,fontSize:14,marginBottom:24,lineHeight:1.7}}>
                Bem-vindo ao LensFlow, <strong style={{color:C.white}}>{doc.name}</strong>!<br/>
                Seu usuário: <strong style={{color:C.teal}}>{acc.user}</strong><br/>
                Atendente: <strong style={{color:C.white}}>{att.name}</strong> · <strong style={{color:C.purple}}>{att.user}</strong>
              </div>
              <Btn style={{width:"100%",justifyContent:"center",padding:"12px",fontSize:15}} onClick={login}>Entrar agora →</Btn>
            </div>
          )}

          {/* Error */}
          {err&&<div style={{background:"rgba(255,90,95,.12)",border:`1px solid ${C.danger}40`,color:C.danger,borderRadius:8,padding:"10px 14px",fontSize:13,marginBottom:14,marginTop:4}}>⚠️ {err}</div>}

          {/* Actions */}
          {step<3&&(
            <div style={{display:"flex",gap:10,marginTop:20,justifyContent:"space-between"}}>
              <Btn variant="ghost" onClick={step===0?onBack:()=>{setErr("");setStep(s=>s-1);}}>
                {step===0?"← Voltar ao login":"← Anterior"}
              </Btn>
              <Btn onClick={next} style={{minWidth:120,justifyContent:"center"}}>
                {step===2?"Criar conta ✓":"Próximo →"}
              </Btn>
            </div>
          )}
        </div>
        <div style={{textAlign:"center",color:C.muted,fontSize:12,marginTop:18}}>© 2026 LensFlow · Todos os direitos reservados</div>
      </div>
    </div>
  );
}

// ── Patient Form ──────────────────────────────────────────────────────────────

const MODALITIES = [
  {key:"particular",label:"🏥 Particular",color:"#60A5FA",desc:"Pagamento privado"},
  {key:"convenio",  label:"📋 Convênio",  color:"#34D399",desc:"Plano cobre cirurgia"},
  {key:"social",    label:"🤝 Social",    color:C.purple, desc:"Preço social"},
];

// Fixed costs deducted from surgery net
const SURGERY_COSTS = {
  particular:{clinic:1100,anesthesia:700},
  social:    {clinic:1100,anesthesia:350},
  convenio:  {clinic:0,   anesthesia:0  },
};

// Cálculo da CIRURGIA — deduz clínica + anestesia (com IR cada), sem comissão
function calcNetFull(gross, pay, hasInvoice, clinicGross=0, anesthesiaGross=0){
  const card      = (TAX[pay]||0) * gross;
  const afterCard = gross - card;
  const IR        = hasInvoice ? 0.15 : 0;

  const clinicNet     = clinicGross     * (1 - IR);
  const anesthesiaNet = anesthesiaGross * (1 - IR);
  const totalDeductions = clinicNet + anesthesiaNet;

  const doctorBase = afterCard - totalDeductions;
  const doctorIR   = hasInvoice ? doctorBase * 0.15 : 0;
  const doctorNet  = doctorBase - doctorIR;

  return {
    gross, card, afterCard,
    clinicGross, clinicNet,
    anesthesiaGross, anesthesiaNet,
    attendantGross: 0, attendantNet: 0, // sem comissão na cirurgia
    doctorIR, net: doctorNet,
    totalDeductions,
  };
}

// Cálculo da LENTE — deduz comissão da atendente (4% com IR)
function calcNetLens(gross, pay, hasInvoice){
  const card      = (TAX[pay]||0) * gross;
  const afterCard = gross - card;
  const IR        = hasInvoice ? 0.15 : 0;

  const attendantGross = gross * 0.04;
  const attendantNet   = attendantGross * (1 - IR);

  const doctorBase = afterCard - attendantNet;
  const doctorIR   = hasInvoice ? doctorBase * 0.15 : 0;
  const doctorNet  = doctorBase - doctorIR;

  return {
    gross, card, afterCard,
    clinicGross: 0, clinicNet: 0,
    anesthesiaGross: 0, anesthesiaNet: 0,
    attendantGross, attendantNet,
    doctorIR, net: doctorNet,
    totalDeductions: attendantNet,
  };
}

function Toggle({value,onChange,label}){
  return(
    <div style={{display:"flex",alignItems:"center",gap:8,cursor:"pointer"}} onClick={()=>onChange(!value)}>
      <div style={{width:40,height:22,borderRadius:11,background:value?"#60A5FA":C.border,position:"relative",transition:"background .2s",flexShrink:0}}>
        <div style={{position:"absolute",top:3,left:value?20:3,width:16,height:16,borderRadius:8,background:"#fff",transition:"left .2s"}}/>
      </div>
      <span style={{color:value?"#60A5FA":C.muted,fontSize:13,fontWeight:value?700:400}}>{label}</span>
    </div>
  );
}

function PatientForm({initial,onSave,onClose,currentUser,lenses}){
  const blank={
    // identity
    name:"",phone:"",cpf:"",eye:"",
    // modality
    modality:"particular",convenioName:"",convenioCard:"",
    // surgery (Particular / Social)
    surgeryPrice:"",surgeryPayment:"pix",
    surgeryHasInvoice:false,surgeryInvoiceNumber:"",surgeryInvoiceDate:"",surgeryInvoiceValue:"",
    // lens
    includeLens:true,
    lens:"",lensStatus:"pending_order",surgeryDate:"",
    lensPrice:"",lensPayment:"pix",
    lensHasInvoice:false,lensInvoiceNumber:"",lensInvoiceDate:"",lensInvoiceValue:"",
    // toric
    toricIncision:"",toricAxis:"",
    // misc
    notes:"",status:"pending",createdBy:"",
  };

  const [form,setForm]=useState(initial||blank);
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));

  const lensOpts=lenses||DEFAULT_LENSES;
  const selectedLensObj=lensOpts.find(l=>l.name===form.lens);
  const isToric=selectedLensObj?.toric===true||form.lens.toLowerCase().includes("toric")||form.lens.toLowerCase().includes("tóric");
  const modObj=MODALITIES.find(m=>m.key===form.modality)||MODALITIES[0];
  const costs=SURGERY_COSTS[form.modality];

  // Surgery net (Particular/Social only)
  const surgCal = form.modality!=="convenio" && form.surgeryPrice
    ? calcNetFull(Number(form.surgeryPrice), form.surgeryPayment, form.surgeryHasInvoice, costs.clinic, costs.anesthesia)
    : null;

  // Lens net (no clinic/anesthesia deductions on lens)
  const lensCal = (form.includeLens||form.modality==="convenio") && form.lensPrice
    ? calcNetLens(Number(form.lensPrice), form.lensPayment, form.lensHasInvoice)
    : null;

  // Grand total net
  const totalNet = (surgCal?.net||0) + (lensCal?.net||0);

  return(
    <>
      {/* ── Modalidade ── */}
      <div style={{marginBottom:16}}>
        <div style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase",marginBottom:10}}>Modalidade de Atendimento</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
          {MODALITIES.map(m=>(
            <div key={m.key} onClick={()=>set("modality",m.key)} style={{padding:"12px 14px",borderRadius:10,border:`2px solid ${form.modality===m.key?m.color:C.border}`,background:form.modality===m.key?`${m.color}12`:"transparent",cursor:"pointer",textAlign:"center",transition:"all .15s"}}>
              <div style={{fontSize:22,marginBottom:4}}>{m.label.split(" ")[0]}</div>
              <div style={{color:form.modality===m.key?m.color:C.white,fontWeight:700,fontSize:13}}>{m.label.split(" ").slice(1).join(" ")}</div>
              <div style={{color:C.muted,fontSize:11,marginTop:2}}>{m.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Dados convênio ── */}
      {form.modality==="convenio"&&(
        <div style={{background:"rgba(52,211,153,.06)",border:"1px solid rgba(52,211,153,.25)",borderRadius:10,padding:14,marginBottom:14}}>
          <div style={{color:"#34D399",fontWeight:700,fontSize:13,marginBottom:10}}>📋 Dados do Convênio</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <Field label="Nome do plano"><Input value={form.convenioName} onChange={e=>set("convenioName",e.target.value)} placeholder="ex: Unimed, Bradesco Saúde..."/></Field>
            <Field label="Nº carteirinha"><Input value={form.convenioCard} onChange={e=>set("convenioCard",e.target.value)} placeholder="opcional"/></Field>
          </div>
          <div style={{color:C.muted,fontSize:12,marginTop:6}}>💡 Clínica e anestesia cobertas pelo convênio. Apenas a lente será cobrada ao paciente.</div>
        </div>
      )}

      {/* ── Dados do paciente ── */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14}}>
        <Field label="Nome completo" full><Input value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Nome do paciente"/></Field>
        <Field label="Telefone (WhatsApp)"><Input value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="11999887766"/></Field>
        <Field label="CPF"><Input value={form.cpf} onChange={e=>set("cpf",e.target.value)} placeholder="000.000.000-00"/></Field>
        <Field label="Olho operado">
          <Sel value={form.eye} onChange={e=>set("eye",e.target.value)}>
            <option value="">Selecionar...</option>
            <option value="OD">OD — Olho Direito</option>
            <option value="OE">OE — Olho Esquerdo</option>
            <option value="AO">AO — Ambos os Olhos</option>
          </Sel>
        </Field>
        <Field label="Data da cirurgia" full><Input type="date" value={form.surgeryDate} onChange={e=>set("surgeryDate",e.target.value)}/></Field>
      </div>

      {/* ══ NOTA 1 — CIRURGIA (Particular/Social) ══ */}
      {form.modality!=="convenio"&&(
        <div style={{border:`1px solid ${modObj.color}40`,borderRadius:14,padding:18,marginBottom:16,background:`${modObj.color}06`}}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
            <span style={{fontSize:20}}>🏥</span>
            <div>
              <div style={{color:modObj.color,fontWeight:800,fontSize:14}}>Nota 1 — Cirurgia</div>
              <div style={{color:C.muted,fontSize:12}}>Clínica R$ {costs.clinic.toLocaleString("pt-BR")} + Anestesia R$ {costs.anesthesia.toLocaleString("pt-BR")} serão deduzidos do líquido</div>
            </div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
            <Field label="Valor cobrado da cirurgia (R$)">
              <Input type="number" value={form.surgeryPrice} onChange={e=>set("surgeryPrice",e.target.value)} placeholder="ex: 3500"/>
            </Field>
            <Field label="Forma de pagamento">
              <Sel value={form.surgeryPayment} onChange={e=>set("surgeryPayment",e.target.value)}>
                {PAYMENTS.map(p=><option key={p.key} value={p.key}>{p.label}</option>)}
              </Sel>
            </Field>
          </div>
          {/* Surgery NF */}
          <div style={{border:`1px solid ${form.surgeryHasInvoice?"rgba(96,165,250,.3)":"rgba(248,113,113,.2)"}`,borderRadius:10,padding:12,marginBottom:12,background:form.surgeryHasInvoice?"rgba(96,165,250,.04)":"rgba(248,113,113,.03)"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:form.surgeryHasInvoice?12:0}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <span style={{fontSize:16}}>{form.surgeryHasInvoice?"📄":"🚫"}</span>
                <span style={{color:C.white,fontWeight:700,fontSize:13}}>NF da Cirurgia — {form.surgeryHasInvoice?"Com nota (IR 15%)":"Sem nota (sem IR)"}</span>
              </div>
              <Toggle value={form.surgeryHasInvoice} onChange={v=>set("surgeryHasInvoice",v)} label="Com NF"/>
            </div>
            {form.surgeryHasInvoice&&(
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginTop:12}}>
                <Field label="Número da NF"><Input value={form.surgeryInvoiceNumber} onChange={e=>set("surgeryInvoiceNumber",e.target.value)} placeholder="NF-e 000000"/></Field>
                <Field label="Data de emissão"><Input type="date" value={form.surgeryInvoiceDate} onChange={e=>set("surgeryInvoiceDate",e.target.value)}/></Field>
                <Field label="Valor na NF (R$)"><Input type="number" value={form.surgeryInvoiceValue} onChange={e=>set("surgeryInvoiceValue",e.target.value)} placeholder={form.surgeryPrice||"0"}/></Field>
              </div>
            )}
          </div>
          {/* Surgery calc preview */}
          {surgCal&&(
            <div style={{background:C.navy,borderRadius:8,padding:14,fontSize:13}}>
              <div style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.6,textTransform:"uppercase",marginBottom:10}}>💰 Simulação — Cirurgia</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6px 0"}}>

                <span style={{color:C.muted}}>Valor bruto:</span>
                <span style={{color:C.white,textAlign:"right"}}>{fmt(surgCal.gross)}</span>

                <span style={{color:C.muted}}>Taxa cartão:</span>
                <span style={{color:C.danger,textAlign:"right"}}>− {fmt(surgCal.card)}</span>

                {/* Deductions with IR */}
                <span style={{color:C.muted,fontSize:11,gridColumn:"1/-1",marginTop:8,marginBottom:4,paddingTop:6,borderTop:`1px solid ${C.border}`}}>
                  {form.surgeryHasInvoice?"Terceiros (cada um paga IR 15%):":"Terceiros (sem IR — sem NF):"}
                </span>

                <span style={{color:C.muted}}>🏥 Clínica:</span>
                <span style={{color:C.danger,textAlign:"right"}}>
                  − {fmt(form.surgeryHasInvoice?surgCal.clinicNet:surgCal.clinicGross)}
                  {form.surgeryHasInvoice&&<span style={{color:C.muted,fontSize:11}}> (bruto {fmt(surgCal.clinicGross)})</span>}
                </span>

                <span style={{color:C.muted}}>💉 Anestesia:</span>
                <span style={{color:C.danger,textAlign:"right"}}>
                  − {fmt(form.surgeryHasInvoice?surgCal.anesthesiaNet:surgCal.anesthesiaGross)}
                  {form.surgeryHasInvoice&&<span style={{color:C.muted,fontSize:11}}> (bruto {fmt(surgCal.anesthesiaGross)})</span>}
                </span>

                {form.surgeryHasInvoice&&<>
                  <span style={{color:C.muted}}>IR médico (15%):</span>
                  <span style={{color:C.danger,textAlign:"right"}}>− {fmt(surgCal.doctorIR)}</span>
                </>}

                <span style={{color:C.teal,fontWeight:700,borderTop:`1px solid ${C.border}`,paddingTop:6,marginTop:4}}>
                  💊 Líquido médico:
                </span>
                <span style={{color:surgCal.net>=0?C.teal:C.danger,fontWeight:800,textAlign:"right",borderTop:`1px solid ${C.border}`,paddingTop:6,marginTop:4,fontFamily:"'Syne',sans-serif"}}>
                  {fmt(surgCal.net)}
                </span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ══ NOTA 2 — LENTE ══ */}
      <div style={{border:`1px solid rgba(0,201,177,.25)`,borderRadius:14,padding:18,marginBottom:16,background:"rgba(0,201,177,.04)"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}}>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{fontSize:20}}>🔬</span>
            <div>
              <div style={{color:C.teal,fontWeight:800,fontSize:14}}>
                {form.modality==="convenio"?"Nota — Lente (paga pelo paciente)":"Nota 2 — Lente (opcional)"}
              </div>
              <div style={{color:C.muted,fontSize:12}}>
                {form.modality==="convenio"?"Paciente paga a lente separado do convênio":"Paciente pode ou não pagar a lente nesta cirurgia"}
              </div>
            </div>
          </div>
          {form.modality!=="convenio"&&(
            <Toggle value={form.includeLens} onChange={v=>set("includeLens",v)} label="Incluir lente"/>
          )}
        </div>

        {(form.includeLens||form.modality==="convenio")&&(
          <>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
              <Field label="Modelo da lente" full>
                <Sel value={form.lens} onChange={e=>set("lens",e.target.value)}>
                  <option value="">Selecionar modelo...</option>
                  {lensOpts.map(l=><option key={l.id} value={l.name}>{l.name}{l.brand?` — ${l.brand}`:""}</option>)}
                </Sel>
              </Field>
              <Field label="Status da lente">
                <Sel value={form.lensStatus} onChange={e=>set("lensStatus",e.target.value)}>
                  <option value="pending_order">Aguardando Pedido</option>
                  <option value="ordered">Pedido Feito</option>
                  <option value="arrived">Lente Chegou</option>
                </Sel>
              </Field>
              <Field label="Valor da lente (R$)">
                <Input type="number" value={form.lensPrice} onChange={e=>set("lensPrice",e.target.value)} placeholder="ex: 4590"/>
              </Field>
              <Field label="Pagamento da lente">
                <Sel value={form.lensPayment} onChange={e=>set("lensPayment",e.target.value)}>
                  {PAYMENTS.map(p=><option key={p.key} value={p.key}>{p.label}</option>)}
                </Sel>
              </Field>
            </div>

            {/* Toric biometry */}
            {isToric&&(
              <div style={{border:"1px solid rgba(244,197,66,.35)",borderRadius:10,padding:14,marginBottom:12,background:"rgba(244,197,66,.04)"}}>
                <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:12}}>
                  <span style={{fontSize:18}}>📐</span>
                  <div>
                    <div style={{color:C.gold,fontWeight:700,fontSize:13}}>Biometria — Lente Tórica</div>
                    <div style={{color:C.muted,fontSize:12}}>Dados para implante correto</div>
                  </div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  <Field label="Local da incisão">
                    <Input value={form.toricIncision} onChange={e=>set("toricIncision",e.target.value)} placeholder="ex: 120°, temporal, 3h"/>
                  </Field>
                  <Field label="Eixo de alinhamento">
                    <Input value={form.toricAxis} onChange={e=>set("toricAxis",e.target.value)} placeholder="ex: 85°"/>
                  </Field>
                </div>
              </div>
            )}

            {/* Lens NF */}
            <div style={{border:`1px solid ${form.lensHasInvoice?"rgba(96,165,250,.3)":"rgba(248,113,113,.2)"}`,borderRadius:10,padding:12,marginBottom:12,background:form.lensHasInvoice?"rgba(96,165,250,.04)":"rgba(248,113,113,.03)"}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:form.lensHasInvoice?12:0}}>
                <div style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:16}}>{form.lensHasInvoice?"📄":"🚫"}</span>
                  <span style={{color:C.white,fontWeight:700,fontSize:13}}>NF da Lente — {form.lensHasInvoice?"Com nota (IR 15%)":"Sem nota (sem IR)"}</span>
                </div>
                <Toggle value={form.lensHasInvoice} onChange={v=>set("lensHasInvoice",v)} label="Com NF"/>
              </div>
              {form.lensHasInvoice&&(
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginTop:12}}>
                  <Field label="Número da NF"><Input value={form.lensInvoiceNumber} onChange={e=>set("lensInvoiceNumber",e.target.value)} placeholder="NF-e 000000"/></Field>
                  <Field label="Data de emissão"><Input type="date" value={form.lensInvoiceDate} onChange={e=>set("lensInvoiceDate",e.target.value)}/></Field>
                  <Field label="Valor na NF (R$)"><Input type="number" value={form.lensInvoiceValue} onChange={e=>set("lensInvoiceValue",e.target.value)} placeholder={form.lensPrice||"0"}/></Field>
                </div>
              )}
            </div>

            {/* Lens calc preview */}
            {lensCal&&(
              <div style={{background:C.navy,borderRadius:8,padding:12,fontSize:13}}>
                <div style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.6,textTransform:"uppercase",marginBottom:8}}>💰 Simulação — Lente</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"5px 0"}}>
                  <span style={{color:C.muted}}>Valor da lente:</span>
                  <span style={{color:C.white,textAlign:"right"}}>{fmt(lensCal.gross)}</span>

                  <span style={{color:C.muted}}>Taxa cartão:</span>
                  <span style={{color:C.danger,textAlign:"right"}}>− {fmt(lensCal.card)}</span>

                  <span style={{color:C.muted}}>👩‍💼 Comissão atendente (4%{form.lensHasInvoice?" × 85%":""}):</span>
                  <span style={{color:C.danger,textAlign:"right"}}>− {fmt(lensCal.attendantNet)}</span>

                  {form.lensHasInvoice
                    ?<><span style={{color:C.muted}}>IR médico (15%):</span><span style={{color:C.danger,textAlign:"right"}}>− {fmt(lensCal.doctorIR)}</span></>
                    :<><span style={{color:"#F87171"}}>IR:</span><span style={{color:"#F87171",textAlign:"right",fontSize:12}}>não aplicado</span></>
                  }

                  <span style={{color:C.teal,fontWeight:700,borderTop:`1px solid ${C.border}`,paddingTop:5,marginTop:3}}>💊 Líquido médico:</span>
                  <span style={{color:C.teal,fontWeight:700,textAlign:"right",borderTop:`1px solid ${C.border}`,paddingTop:5,marginTop:3}}>{fmt(lensCal.net)}</span>

                  <span style={{color:C.purple,fontSize:12,marginTop:3}}>👩‍💼 Atendente recebe:</span>
                  <span style={{color:C.purple,fontWeight:700,textAlign:"right",fontSize:12,marginTop:3}}>{fmt(lensCal.attendantNet)}</span>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* ══ TOTAL LÍQUIDO ══ */}
      {(surgCal||lensCal)&&(
        <div style={{background:`linear-gradient(135deg,rgba(0,201,177,.12),rgba(0,144,255,.08))`,border:`1px solid ${C.teal}40`,borderRadius:12,padding:16,marginBottom:14,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div>
            <div style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase"}}>Total Líquido do Médico</div>
            <div style={{color:C.muted,fontSize:12,marginTop:2}}>
              {[surgCal&&"cirurgia",lensCal&&"lente"].filter(Boolean).join(" + ")}
            </div>
          </div>
          <div style={{color:C.teal,fontWeight:800,fontSize:24,fontFamily:"'Syne',sans-serif"}}>{fmt(totalNet)}</div>
        </div>
      )}

      <Field label="Observações">
        <textarea value={form.notes} onChange={e=>set("notes",e.target.value)} rows={2} style={{width:"100%",background:C.navy,border:`1px solid ${C.border}`,borderRadius:8,padding:"9px 12px",color:C.white,fontSize:13,outline:"none",boxSizing:"border-box",resize:"vertical"}} placeholder="Observações clínicas, graduação..."/>
      </Field>

      <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
        <Btn variant="ghost" onClick={onClose}>Cancelar</Btn>
        <Btn onClick={()=>onSave({...form,createdBy:initial?.createdBy||currentUser.name})}>💾 Salvar</Btn>
      </div>
    </>
  );
}


// ── Pre-Registration Form (doctor only, quick) ────────────────────────────────
const FUNNEL_STATUSES = [
  {key:"left_consultation",    label:"🚶 Saiu da Consulta",        color:"#94A3B8"},
  {key:"attendant_registered", label:"📝 Atendente Cadastrou",     color:"#60A5FA"},
  {key:"waiting_decision",     label:"🤔 Aguardando Decisão",      color:C.gold},
  {key:"ordered_f",            label:"📦 Pedido Feito",            color:C.gold},
  {key:"lens_arrived",         label:"✅ Lente Chegou",            color:C.success},
  {key:"whatsapp_sent_f",      label:"💬 WA Enviado",              color:"#25D366"},
  {key:"confirmed_f",          label:"🎉 Cirurgia Confirmada",     color:C.success},
  {key:"payment_done",         label:"💳 Pagamento Realizado",     color:"#34D399"},
  {key:"surgery_done",         label:"🏆 1º Olho Realizado",       color:C.teal},
  // 2nd eye flow
  {key:"eye2_waiting",         label:"👁 Aguardando 2º Olho",      color:"#94A3B8"},
  {key:"eye2_ordered",         label:"📦 2º Olho — Pedido Feito",  color:C.gold},
  {key:"eye2_arrived",         label:"✅ 2º Olho — Lente Chegou",  color:C.success},
  {key:"eye2_whatsapp",        label:"💬 2º Olho — WA Enviado",    color:"#25D366"},
  {key:"eye2_confirmed",       label:"🎉 2º Olho Confirmado",      color:C.success},
  {key:"eye2_payment",         label:"💳 2º Olho — Pagamento",     color:"#34D399"},
  {key:"eye2_done",            label:"🏆 Concluído — Ambos Olhos", color:C.teal},
  // Drops
  {key:"dropped_financial",    label:"💸 Desistiu — Financeiro",   color:"#F87171"},
  {key:"dropped_no_show",      label:"👻 Não Voltou",              color:"#F87171"},
  {key:"dropped_plan",         label:"📋 Optou pelo Plano",        color:C.muted},
];

const DROP_REASONS = [
  "Assustou com o valor da lente premium",
  "Preferiu lente do convênio",
  "Decidiu adiar a cirurgia",
  "Não voltou sem explicação",
  "Foi a outro médico",
  "Outro motivo",
];

function PreRegistrationForm({onSave, onClose, currentUser}){
  const [name,    setName]    = useState("");
  const [phone,   setPhone]   = useState("");
  const [eye,     setEye]     = useState("");
  const [notes,   setNotes]   = useState("");
  const [err,     setErr]     = useState("");

  const save = () => {
    if(!name.trim()||!phone.trim()){setErr("Nome e telefone são obrigatórios.");return;}
    const preReg = {
      name, phone, cpf:"", eye,
      modality:"", convenioName:"", convenioCard:"",
      lens:"", lensStatus:"pending_order", surgeryDate:"",
      surgeryPrice:"", surgeryPayment:"pix",
      surgeryHasInvoice:false, surgeryInvoiceNumber:"", surgeryInvoiceDate:"", surgeryInvoiceValue:"",
      includeLens:true, lensPrice:"", lensPayment:"pix",
      lensHasInvoice:false, lensInvoiceNumber:"", lensInvoiceDate:"", lensInvoiceValue:"",
      toricIncision:"", toricAxis:"",
      notes,
      funnelStatus:"left_consultation",
      dropReason:"",
      isPreRegistration:true,
      createdBy:currentUser.name,
      status:"pending",
    };
    onSave(preReg);
  };

  return(
    <>
      <div style={{background:"rgba(124,111,255,.08)",border:"1px solid rgba(124,111,255,.25)",borderRadius:10,padding:14,marginBottom:18}}>
        <div style={{color:C.purple,fontWeight:700,fontSize:13,marginBottom:4}}>⚡ Pré-cadastro rápido</div>
        <div style={{color:C.muted,fontSize:12}}>Paciente saiu da consulta e foi encaminhado à atendente. Preencha só o essencial — a atendente completa depois.</div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        <Field label="Nome do paciente" full><Input value={name} onChange={e=>setName(e.target.value)} placeholder="Nome completo"/></Field>
        <Field label="Telefone (WhatsApp)"><Input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="11999887766"/></Field>
        <Field label="Olho indicado">
          <Sel value={eye} onChange={e=>setEye(e.target.value)}>
            <option value="">Selecionar...</option>
            <option value="OD">OD — Olho Direito</option>
            <option value="OE">OE — Olho Esquerdo</option>
            <option value="AO">AO — Ambos os Olhos</option>
          </Sel>
        </Field>
      </div>
      <Field label="Lentes indicadas e observações">
        <textarea value={notes} onChange={e=>setNotes(e.target.value)} rows={3}
          style={{width:"100%",background:C.navy,border:`1px solid ${C.border}`,borderRadius:8,padding:"9px 12px",color:C.white,fontSize:13,outline:"none",boxSizing:"border-box",resize:"vertical"}}
          placeholder="Ex: Indicadas TECNIS Synergy ou PureSee. Paciente tem astigmatismo moderado. Bilateral a avaliar custo..."/>
      </Field>
      {err&&<div style={{color:C.danger,fontSize:13,marginBottom:10}}>⚠️ {err}</div>}
      <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
        <Btn variant="ghost" onClick={onClose}>Cancelar</Btn>
        <Btn style={{background:C.purple}} onClick={save}>⚡ Salvar Pré-cadastro</Btn>
      </div>
    </>
  );
}

// ── Drop Reason Modal ─────────────────────────────────────────────────────────
function DropModal({patient, onSave, onClose}){
  const [reason,   setReason]   = useState(patient.dropReason||"");
  const [funnelSt, setFunnelSt] = useState(
    ["waiting_decision","dropped_financial","dropped_no_show","dropped_plan"].includes(patient.funnelStatus)
      ? patient.funnelStatus : "waiting_decision"
  );
  const isWaiting = funnelSt==="waiting_decision";
  return(
    <Modal title="📋 Registrar Situação do Paciente" onClose={onClose}>

      <div style={{marginBottom:14}}>
        <div style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase",marginBottom:10}}>O que aconteceu?</div>
        <div style={{display:"grid",gap:8}}>
          {[
            {key:"waiting_decision", label:"🤔 Ficou para pensar — aguardando retorno", color:C.gold},
            {key:"dropped_financial",label:"💸 Financeiro — valor da lente",            color:"#F87171"},
            {key:"dropped_no_show",  label:"👻 Não voltou / sumiu",                     color:"#F87171"},
            {key:"dropped_plan",     label:"📋 Optou pela lente do plano",              color:C.muted},
          ].map(o=>(
            <div key={o.key} onClick={()=>setFunnelSt(o.key)} style={{padding:"10px 14px",borderRadius:8,border:`2px solid ${funnelSt===o.key?o.color:C.border}`,background:funnelSt===o.key?`${o.color}12`:"transparent",cursor:"pointer",color:funnelSt===o.key?o.color:C.muted,fontWeight:funnelSt===o.key?700:400,fontSize:13}}>
              {o.label}
            </div>
          ))}
        </div>
      </div>
      <Field label={isWaiting?"Observação (opcional)":"Descrição (opcional)"}>
        <Input value={reason} onChange={e=>setReason(e.target.value)} placeholder={isWaiting?"Ex: Vai conversar com a família antes de decidir...":"Ex: Assustou com o valor da lente premium"}/>
      </Field>
      <div style={{display:"flex",gap:10,justifyContent:"flex-end",marginTop:8}}>
        <Btn variant="ghost" onClick={onClose}>Cancelar</Btn>
        <Btn
          style={{background:isWaiting?C.gold:C.danger}}
          onClick={()=>onSave(funnelSt,reason)}
        >
          💾 {isWaiting?"Salvar — Aguardando Decisão":"Registrar Desistência"}
        </Btn>
      </div>
    </Modal>
  );
}

// ── Funnel Dashboard ──────────────────────────────────────────────────────────
function FunnelView({patients}){
  const total     = patients.length;
  const steps = [
    {key:"left_consultation",    label:"Saiu da Consulta",        icon:"🚶", color:"#94A3B8"},
    {key:"attendant_registered", label:"Atendente Cadastrou",     icon:"📝", color:"#60A5FA"},
    {key:"waiting_decision",     label:"Aguardando Decisão",      icon:"🤔", color:C.gold},
    {key:"ordered_f",            label:"Pedido Feito",            icon:"📦", color:C.gold},
    {key:"lens_arrived",         label:"Lente Chegou",            icon:"✅", color:C.success},
    {key:"confirmed_f",          label:"Cirurgia Confirmada",     icon:"🎉", color:C.success},
    {key:"payment_done",         label:"Pagamento Realizado",     icon:"💳", color:"#34D399"},
    {key:"surgery_done",         label:"1º Olho Realizado",       icon:"🏆", color:C.teal},
    {key:"eye2_waiting",         label:"Aguardando 2º Olho",      icon:"👁", color:"#94A3B8"},
    {key:"eye2_done",            label:"Ambos Olhos Concluídos",  icon:"🏆", color:C.teal},
  ];
  const EYE2_STATUSES = ["eye2_waiting","eye2_ordered","eye2_arrived","eye2_whatsapp","eye2_confirmed","eye2_payment","eye2_done"];
  const dropped    = patients.filter(p=>p.funnelStatus?.startsWith("dropped"));
  const waiting    = patients.filter(p=>p.funnelStatus==="waiting_decision").length;
  const confirmed  = patients.filter(p=>p.funnelStatus==="surgery_done"||p.funnelStatus==="eye2_done").length;
  const paymentDone= patients.filter(p=>["payment_done","surgery_done",...EYE2_STATUSES].includes(p.funnelStatus)).length;
  const convRate = total>0 ? (confirmed/total*100).toFixed(1) : 0;
  const dropFinancial = patients.filter(p=>p.funnelStatus==="dropped_financial").length;
  const dropNoShow    = patients.filter(p=>p.funnelStatus==="dropped_no_show").length;
  const dropPlan      = patients.filter(p=>p.funnelStatus==="dropped_plan").length;

  return(
    <div>
      {/* KPI row */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:14,marginBottom:24}}>
        {[
          {l:"Total indicados",    v:total,          c:C.white,    i:"👥"},
          {l:"Pagamentos feitos",  v:paymentDone,    c:"#34D399",  i:"💳"},
          {l:"Cirurgias realizadas",v:confirmed,     c:C.teal,     i:"🏆"},
          {l:"Aguardando decisão", v:waiting,        c:C.gold,     i:"🤔"},
          {l:"Desistiram",         v:dropped.length, c:"#F87171",  i:"💸"},
        ].map(s=>(
          <div key={s.l} style={{background:C.card,borderRadius:12,padding:"16px 18px",border:`1px solid ${C.border}`}}>
            <div style={{fontSize:22,marginBottom:5}}>{s.i}</div>
            <div style={{color:s.c,fontWeight:800,fontSize:22,fontFamily:"'Syne',sans-serif"}}>{s.v}</div>
            <div style={{color:C.muted,fontSize:12,marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Funnel visual */}
      <div style={{background:C.card,borderRadius:14,padding:22,marginBottom:20,border:`1px solid ${C.border}`}}>
        <div style={{color:C.white,fontWeight:700,fontSize:15,marginBottom:18}}>📊 Funil de Conversão</div>
        {steps.map((s,i)=>{
          const count = patients.filter(p=>{
            // cumulative: count patients at this step OR beyond
            const idx = steps.findIndex(st=>st.key===p.funnelStatus);
            return idx>=i && !p.funnelStatus?.startsWith("dropped");
          }).length;
          const pct = total>0 ? count/total : 0;
          return(
            <div key={s.key} style={{marginBottom:14}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <span style={{color:C.white,fontSize:13}}>{s.icon} {s.label}</span>
                <div>
                  <span style={{color:s.color,fontWeight:700,fontSize:13}}>{count}</span>
                  <span style={{color:C.muted,fontSize:12,marginLeft:6}}>{(pct*100).toFixed(0)}%</span>
                </div>
              </div>
              <div style={{height:8,background:C.border,borderRadius:4,overflow:"hidden"}}>
                <div style={{height:"100%",width:`${pct*100}%`,background:s.color,borderRadius:4,transition:"width .5s"}}/>
              </div>
            </div>
          );
        })}
      </div>

      {/* Drop analysis */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <div style={{background:C.card,borderRadius:14,padding:22,border:`1px solid ${C.border}`}}>
          <div style={{color:"#F87171",fontWeight:700,fontSize:15,marginBottom:16}}>💸 Análise de Desistências</div>
          {[
            {l:"Financeiro — valor da lente", v:dropFinancial, c:"#F87171"},
            {l:"Não voltou / sumiu",           v:dropNoShow,    c:"#FB923C"},
            {l:"Optou pela lente do plano",   v:dropPlan,      c:C.muted},
            {l:"🤔 Aguardando decisão",        v:waiting,       c:C.gold},
          ].map(d=>(
            <div key={d.l} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <span style={{color:C.muted,fontSize:12}}>{d.l}</span>
                <span style={{color:d.c,fontWeight:700}}>{d.v}</span>
              </div>
              <div style={{height:5,background:C.border,borderRadius:3,overflow:"hidden"}}>
                <div style={{height:"100%",width:(dropped.length+waiting)>0?`${d.v/(dropped.length+waiting)*100}%`:"0%",background:d.c,borderRadius:3}}/>
              </div>
            </div>
          ))}
          {dropFinancial>0&&(
            <div style={{marginTop:14,padding:12,background:"rgba(248,113,113,.08)",borderRadius:8,border:"1px solid rgba(248,113,113,.2)",fontSize:12,color:"#F87171"}}>
              💡 {((dropFinancial/total)*100).toFixed(0)}% dos indicados desistiram por questão financeira. Considere avaliar o valor Social.
            </div>
          )}
        </div>

        {/* Patients who dropped */}
        <div style={{background:C.card,borderRadius:14,padding:22,border:`1px solid ${C.border}`}}>
          <div style={{color:C.white,fontWeight:700,fontSize:15,marginBottom:16}}>📋 Aguardando / Desistiram</div>
          {(dropped.length+waiting)===0
            ?<div style={{color:C.muted,fontSize:13,textAlign:"center",padding:20}}>Nenhum registro.</div>
            :[...patients.filter(p=>p.funnelStatus==="waiting_decision"),...dropped].map(p=>(
              <div key={p.id} style={{marginBottom:12,padding:"10px 12px",background:C.navy,borderRadius:8,border:`1px solid ${C.border}`}}>
                <div style={{color:C.white,fontWeight:600,fontSize:13}}>{p.name}</div>
                <div style={{display:"flex",alignItems:"center",gap:6,marginTop:4}}>
                  <Badge type={p.funnelStatus}/>
                </div>
                {p.dropReason&&<div style={{color:C.muted,fontSize:11,marginTop:4}}>"{p.dropReason}"</div>}
              </div>
            ))
          }
        </div>
      </div>
    </div>
  );
}

// ── Attendant Commissions View ────────────────────────────────────────────────
function AttendantCommissionsView({patients, attendantName}){
  const [year, setYear] = useState(new Date().getFullYear());
  const curMonth = new Date().getMonth();
  const curYear  = new Date().getFullYear();

  const EYE2_PAID = ["eye2_waiting","eye2_ordered","eye2_arrived","eye2_whatsapp","eye2_confirmed","eye2_payment","eye2_done"];

  // Commission = 4% of lensPrice (not surgeryPrice)
  const rows = patients
    .filter(p=>(p.lensPrice && Number(p.lensPrice)>0)
      && (p.funnelStatus==="payment_done"||p.funnelStatus==="surgery_done"||EYE2_PAID.includes(p.funnelStatus)))
    .flatMap(p=>{
      const entries = [];
      const lensGross1 = Number(p.lensPrice);
      const commGross1 = lensGross1 * 0.04;
      const commNet1   = p.lensHasInvoice ? commGross1 * 0.85 : commGross1;
      entries.push({...p, label:"1º olho", surgeryDate:p.surgeryDate, commGross:commGross1, commNet:commNet1, lensPrice:p.lensPrice, lensHasInvoice:p.lensHasInvoice});
      // 2nd eye lens commission
      if(p.eye2_lensPrice && EYE2_PAID.includes(p.funnelStatus)) {
        const lensGross2 = Number(p.eye2_lensPrice);
        const commGross2 = lensGross2 * 0.04;
        const commNet2   = p.eye2_lensHasInvoice ? commGross2 * 0.85 : commGross2;
        entries.push({...p, id:`${p.id}_eye2`, label:"2º olho", surgeryDate:p.eye2_surgeryDate||p.surgeryDate, commGross:commGross2, commNet:commNet2, lensPrice:p.eye2_lensPrice, lensHasInvoice:p.eye2_lensHasInvoice||false});
      }
      return entries;
    });

  const monthlyData = Array.from({length:12},(_,m)=>{
    const monthRows = rows.filter(p=>{
      if(!p.surgeryDate) return false;
      const d = new Date(p.surgeryDate+"T12:00:00");
      return d.getFullYear()===year && d.getMonth()===m;
    });
    return {
      label: MONTH_NAMES[m],
      commNet:  monthRows.reduce((s,r)=>s+r.commNet,0),
      commGross:monthRows.reduce((s,r)=>s+r.commGross,0),
      count:    monthRows.length,
      isCurrentMonth: m===curMonth && year===curYear,
    };
  });

  const totalGross = rows.reduce((s,r)=>s+r.commGross,0);
  const totalNet   = rows.reduce((s,r)=>s+r.commNet,0);
  const totalIR    = totalGross - totalNet;
  const fmtK = v => v>=1000 ? `R$${(v/1000).toFixed(1)}k` : `R$${Math.round(v)}`;

  // Projection
  const monthsWithData  = monthlyData.filter(m=>m.commNet>0);
  const avgNet          = monthsWithData.length ? monthsWithData.reduce((s,m)=>s+m.commNet,0)/monthsWithData.length : 0;
  const remainingMonths = year===curYear ? Math.max(0,11-curMonth) : 0;
  const projected       = monthlyData.reduce((s,m)=>s+m.commNet,0) + avgNet*remainingMonths;

  return(
    <div>
      {/* Header */}
      <div style={{background:"linear-gradient(135deg,rgba(124,111,255,.15),rgba(124,111,255,.05))",border:`1px solid rgba(124,111,255,.3)`,borderRadius:14,padding:20,marginBottom:24,display:"flex",alignItems:"center",gap:16}}>
        <div style={{width:52,height:52,borderRadius:"50%",background:`linear-gradient(135deg,${C.purple},#C06FFF)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>👩‍💼</div>
        <div>
          <div style={{color:C.white,fontWeight:800,fontSize:18,fontFamily:"'Syne',sans-serif"}}>{attendantName}</div>
          <div style={{color:C.purple,fontSize:13,marginTop:2}}>Comissões de vendas · 4% sobre cirurgias</div>
        </div>
      </div>

      {/* KPI cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:24}}>
        {[
          {l:"Comissão Bruta Total",  v:fmt(totalGross), c:C.white,  i:"💵"},
          {l:"IR descontado",         v:fmt(totalIR),    c:C.danger, i:"📋"},
          {l:"Comissão Líquida Total",v:fmt(totalNet),   c:C.purple, i:"💜"},
          {l:"Cirurgias comissionadas",v:`${rows.length}`,c:C.muted, i:"🔬"},
        ].map(s=>(
          <div key={s.l} style={{background:C.card,borderRadius:12,padding:"16px 18px",border:`1px solid ${C.border}`}}>
            <div style={{fontSize:20,marginBottom:5}}>{s.i}</div>
            <div style={{color:s.c,fontWeight:800,fontSize:18,fontFamily:"'Syne',sans-serif"}}>{s.v}</div>
            <div style={{color:C.muted,fontSize:12,marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Year selector */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
        <div style={{color:C.white,fontWeight:700,fontSize:15}}>Comissões mensais</div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <button onClick={()=>setYear(y=>y-1)} style={{background:"none",border:`1px solid ${C.border}`,color:C.purple,borderRadius:8,padding:"5px 12px",cursor:"pointer",fontSize:14}}>‹</button>
          <span style={{color:C.white,fontWeight:700,minWidth:40,textAlign:"center"}}>{year}</span>
          <button onClick={()=>setYear(y=>y+1)} style={{background:"none",border:`1px solid ${C.border}`,color:C.purple,borderRadius:8,padding:"5px 12px",cursor:"pointer",fontSize:14}}>›</button>
        </div>
      </div>

      {/* Monthly bar chart */}
      <div style={{background:C.card,borderRadius:14,padding:22,marginBottom:20,border:`1px solid ${C.border}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
          <div>
            <div style={{color:C.white,fontWeight:700,fontSize:15}}>Comissão Líquida por Mês</div>
            <div style={{color:C.muted,fontSize:12,marginTop:2}}>Após IR · {year}</div>
          </div>
          {year===curYear&&avgNet>0&&(
            <div style={{textAlign:"right"}}>
              <div style={{color:C.muted,fontSize:11,fontWeight:700}}>PROJEÇÃO {year}</div>
              <div style={{color:C.purple,fontWeight:800,fontSize:16,fontFamily:"'Syne',sans-serif"}}>{fmt(projected)}</div>
            </div>
          )}
        </div>
        <BarChart
          data={monthlyData.map(m=>({label:m.label,value:m.commNet,isCurrentMonth:m.isCurrentMonth}))}
          color={C.purple}
          height={160}
          formatY={fmtK}
        />
      </div>

      {/* Commissions table */}
      <div style={{background:C.card,borderRadius:14,padding:22,border:`1px solid ${C.border}`}}>
        <div style={{color:C.white,fontWeight:700,fontSize:15,marginBottom:16}}>Detalhamento por Cirurgia</div>
        {rows.length===0
          ?<div style={{color:C.muted,textAlign:"center",padding:24}}>Nenhuma comissão registrada ainda.</div>
          :<div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
              <thead><tr style={{borderBottom:`1px solid ${C.border}`}}>
                {["Paciente","Olho","Data","Valor Lente","Comissão Bruta (4%)","IR (15%)","Comissão Líquida"].map(h=>(
                  <th key={h} style={{color:C.muted,fontWeight:700,padding:"8px 12px",textAlign:"left",fontSize:11,textTransform:"uppercase",letterSpacing:.6,whiteSpace:"nowrap"}}>{h}</th>
                ))}
              </tr></thead>
              <tbody>{rows.sort((a,b)=>{
                if(!a.surgeryDate) return 1;
                if(!b.surgeryDate) return -1;
                return new Date(b.surgeryDate)-new Date(a.surgeryDate);
              }).map(r=>(
                <tr key={r.id} style={{borderBottom:`1px solid ${C.border}`}}>
                  <td style={{padding:"10px 12px",color:C.white,whiteSpace:"nowrap"}}>{r.name}</td>
                  <td style={{padding:"10px 12px"}}>
                    <span style={{background:r.label==="2º olho"?"rgba(124,111,255,.15)":"rgba(0,201,177,.1)",color:r.label==="2º olho"?C.purple:C.teal,padding:"2px 8px",borderRadius:10,fontSize:11,fontWeight:700}}>
                      👁 {r.label}
                    </span>
                  </td>
                  <td style={{padding:"10px 12px",color:C.muted,fontSize:12}}>{r.surgeryDate?new Date(r.surgeryDate+"T12:00:00").toLocaleDateString("pt-BR"):"—"}</td>
                  <td style={{padding:"10px 12px",color:C.white}}>{fmt(Number(r.lensPrice))}</td>
                  <td style={{padding:"10px 12px",color:C.muted}}>{fmt(r.commGross)}</td>
                  <td style={{padding:"10px 12px",color:r.lensHasInvoice?C.danger:C.muted}}>{r.lensHasInvoice?`− ${fmt(r.commGross*0.15)}`:"—"}</td>
                  <td style={{padding:"10px 12px",color:C.purple,fontWeight:700}}>{fmt(r.commNet)}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        }
      </div>
    </div>
  );
}

// ── Second Eye Modal ──────────────────────────────────────────────────────────
function SecondEyeModal({patient, onSave, onClose}){
  const costs = SURGERY_COSTS[patient.modality]||SURGERY_COSTS.particular;

  // Pre-fill from first eye — same lens model, same prices
  const [surgeryDate,       setSurgeryDate]       = useState("");
  const [surgeryPrice,      setSurgeryPrice]       = useState(patient.surgeryPrice||"");
  const [surgeryPayment,    setSurgeryPayment]     = useState(patient.surgeryPayment||"pix");
  const [surgeryHasInvoice, setSurgeryHasInvoice] = useState(patient.surgeryHasInvoice||false);
  const [surgeryInvoiceNumber, setSurgeryInvoiceNumber] = useState("");
  const [surgeryInvoiceDate,   setSurgeryInvoiceDate]   = useState("");
  const [lensPrice,         setLensPrice]         = useState(patient.lensPrice||"");
  const [lensPayment,       setLensPayment]        = useState(patient.lensPayment||"pix");
  const [lensHasInvoice,    setLensHasInvoice]    = useState(patient.lensHasInvoice||false);
  const [lensInvoiceNumber, setLensInvoiceNumber] = useState("");
  const [lensInvoiceDate,   setLensInvoiceDate]   = useState("");
  const [isToric2,          setIsToric2]           = useState(false);
  const [toricIncision,     setToricIncision]      = useState("");
  const [toricAxis,         setToricAxis]          = useState("");
  const [includeLens2,      setIncludeLens2]        = useState(!!patient.lensPrice);

  const surgCal2 = surgeryPrice
    ? calcNetFull(Number(surgeryPrice), surgeryPayment, surgeryHasInvoice, costs.clinic, costs.anesthesia)
    : null;
  const lensCal2 = includeLens2 && lensPrice
    ? calcNetLens(Number(lensPrice), lensPayment, lensHasInvoice)
    : null;
  const totalNet2 = (surgCal2?.net||0)+(lensCal2?.net||0);

  const eye1 = patient.eye==="OD"?"OD":"OE";
  const eye2 = eye1==="OD"?"OE":"OD";

  const save = () => {
    onSave({
      eye2_surgeryDate:surgeryDate, eye2_surgeryPrice:surgeryPrice,
      eye2_surgeryPayment:surgeryPayment, eye2_surgeryHasInvoice:surgeryHasInvoice,
      eye2_surgeryInvoiceNumber:surgeryInvoiceNumber, eye2_surgeryInvoiceDate:surgeryInvoiceDate,
      eye2_includeLens:includeLens2, eye2_lensPrice:lensPrice,
      eye2_lensPayment:lensPayment, eye2_lensHasInvoice:lensHasInvoice,
      eye2_lensInvoiceNumber:lensInvoiceNumber, eye2_lensInvoiceDate:lensInvoiceDate,
      eye2_isToric:isToric2, eye2_toricIncision:toricIncision, eye2_toricAxis:toricAxis,
      funnelStatus:"eye2_ordered",
    });
  };

  return(
    <Modal title={`👁 2º Olho — ${eye2} · ${patient.name}`} onClose={onClose}>
      <div style={{background:"rgba(0,201,177,.06)",border:`1px solid ${C.teal}30`,borderRadius:10,padding:14,marginBottom:18}}>
        <div style={{color:C.teal,fontWeight:700,fontSize:13,marginBottom:4}}>Informações do 1º olho ({eye1})</div>
        <div style={{color:C.muted,fontSize:12}}>
          Lente: <strong style={{color:C.white}}>{patient.lens}</strong>
          {patient.surgeryPrice&&<> · Cirurgia: <strong style={{color:C.white}}>{fmt(Number(patient.surgeryPrice))}</strong></>}
          {patient.lensPrice&&<> · Lente: <strong style={{color:C.white}}>{fmt(Number(patient.lensPrice))}</strong></>}
        </div>
      </div>

      <div style={{color:C.white,fontWeight:700,fontSize:14,marginBottom:14}}>👁 Dados do 2º olho ({eye2})</div>

      {/* Surgery note */}
      {patient.modality!=="convenio"&&(
        <div style={{border:`1px solid #60A5FA40`,borderRadius:12,padding:16,marginBottom:14,background:"rgba(96,165,250,.04)"}}>
          <div style={{color:"#60A5FA",fontWeight:700,fontSize:13,marginBottom:12}}>
            🏥 Nota 1 — Cirurgia · Clínica R$ {costs.clinic.toLocaleString("pt-BR")} + Anestesia R$ {costs.anesthesia.toLocaleString("pt-BR")} deduzidos
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
            <Field label="Data da cirurgia"><Input type="date" value={surgeryDate} onChange={e=>setSurgeryDate(e.target.value)}/></Field>
            <Field label="Valor cirurgia (R$)"><Input type="number" value={surgeryPrice} onChange={e=>setSurgeryPrice(e.target.value)} placeholder="Mesmo do 1º olho"/></Field>
            <Field label="Pagamento" full>
              <Sel value={surgeryPayment} onChange={e=>setSurgeryPayment(e.target.value)}>
                {PAYMENTS.map(p=><option key={p.key} value={p.key}>{p.label}</option>)}
              </Sel>
            </Field>
          </div>
          <Toggle value={surgeryHasInvoice} onChange={setSurgeryHasInvoice} label="Com NF da cirurgia"/>
          {surgeryHasInvoice&&(
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:12}}>
              <Field label="Número NF"><Input value={surgeryInvoiceNumber} onChange={e=>setSurgeryInvoiceNumber(e.target.value)} placeholder="NF-e 000000"/></Field>
              <Field label="Data emissão"><Input type="date" value={surgeryInvoiceDate} onChange={e=>setSurgeryInvoiceDate(e.target.value)}/></Field>
            </div>
          )}
          {surgCal2&&(
            <div style={{background:C.navy,borderRadius:8,padding:12,marginTop:12,fontSize:13}}>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4px 0"}}>
                <span style={{color:C.muted}}>Bruto:</span><span style={{color:C.white,textAlign:"right"}}>{fmt(surgCal2.gross)}</span>
                <span style={{color:C.muted}}>Taxa cartão:</span><span style={{color:C.danger,textAlign:"right"}}>− {fmt(surgCal2.card)}</span>
                {surgeryHasInvoice&&<><span style={{color:C.muted}}>IR (15%):</span><span style={{color:C.danger,textAlign:"right"}}>− {fmt(surgCal2.doctorIR)}</span></>}
                <span style={{color:C.muted}}>Clínica + Anestesia:</span><span style={{color:C.danger,textAlign:"right"}}>− {fmt(surgCal2.clinicNet+surgCal2.anesthesiaNet)}</span>
                <span style={{color:C.teal,fontWeight:700,borderTop:`1px solid ${C.border}`,paddingTop:4,marginTop:2}}>Líquido médico:</span>
                <span style={{color:C.teal,fontWeight:700,textAlign:"right",borderTop:`1px solid ${C.border}`,paddingTop:4,marginTop:2}}>{fmt(surgCal2.net)}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Lens note */}
      <div style={{border:`1px solid ${C.teal}30`,borderRadius:12,padding:16,marginBottom:14,background:"rgba(0,201,177,.04)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
          <div style={{color:C.teal,fontWeight:700,fontSize:13}}>
            🔬 {patient.modality==="convenio"?"Nota — Lente":"Nota 2 — Lente (opcional)"}
            <span style={{color:C.muted,fontWeight:400,fontSize:12,marginLeft:8}}>{patient.lens}</span>
          </div>
          {patient.modality!=="convenio"&&<Toggle value={includeLens2} onChange={setIncludeLens2} label="Incluir lente"/>}
        </div>

        {(includeLens2||patient.modality==="convenio")&&(
          <>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
              <Field label="Valor lente (R$)"><Input type="number" value={lensPrice} onChange={e=>setLensPrice(e.target.value)} placeholder="Mesmo do 1º olho"/></Field>
              <Field label="Pagamento">
                <Sel value={lensPayment} onChange={e=>setLensPayment(e.target.value)}>
                  {PAYMENTS.map(p=><option key={p.key} value={p.key}>{p.label}</option>)}
                </Sel>
              </Field>
            </div>

            {/* Toric option for 2nd eye */}
            <div style={{marginBottom:12}}>
              <Toggle value={isToric2} onChange={setIsToric2} label="Lente tórica no 2º olho"/>
            </div>
            {isToric2&&(
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12,background:"rgba(244,197,66,.04)",borderRadius:8,padding:12,border:"1px solid rgba(244,197,66,.2)"}}>
                <Field label="Incisão 2º olho"><Input value={toricIncision} onChange={e=>setToricIncision(e.target.value)} placeholder="ex: 90°"/></Field>
                <Field label="Eixo 2º olho"><Input value={toricAxis} onChange={e=>setToricAxis(e.target.value)} placeholder="ex: 45°"/></Field>
              </div>
            )}

            <Toggle value={lensHasInvoice} onChange={setLensHasInvoice} label="Com NF da lente"/>
            {lensHasInvoice&&(
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:12}}>
                <Field label="Número NF"><Input value={lensInvoiceNumber} onChange={e=>setLensInvoiceNumber(e.target.value)} placeholder="NF-e 000000"/></Field>
                <Field label="Data emissão"><Input type="date" value={lensInvoiceDate} onChange={e=>setLensInvoiceDate(e.target.value)}/></Field>
              </div>
            )}
            {lensCal2&&(
              <div style={{background:C.navy,borderRadius:8,padding:12,marginTop:12,fontSize:13}}>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"4px 0"}}>
                  <span style={{color:C.muted}}>Lente bruta:</span><span style={{color:C.white,textAlign:"right"}}>{fmt(lensCal2.gross)}</span>
                  <span style={{color:C.muted}}>Taxa cartão:</span><span style={{color:C.danger,textAlign:"right"}}>− {fmt(lensCal2.card)}</span>
                  {lensHasInvoice&&<><span style={{color:C.muted}}>IR (15%):</span><span style={{color:C.danger,textAlign:"right"}}>− {fmt(lensCal2.doctorIR)}</span></>}
                  <span style={{color:C.teal,fontWeight:700,borderTop:`1px solid ${C.border}`,paddingTop:4,marginTop:2}}>Líquido lente:</span>
                  <span style={{color:C.teal,fontWeight:700,textAlign:"right",borderTop:`1px solid ${C.border}`,paddingTop:4,marginTop:2}}>{fmt(lensCal2.net)}</span>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Total */}
      {(surgCal2||lensCal2)&&(
        <div style={{background:`linear-gradient(135deg,rgba(0,201,177,.12),rgba(0,144,255,.08))`,border:`1px solid ${C.teal}40`,borderRadius:12,padding:16,marginBottom:16,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase"}}>Total Líquido 2º Olho</div>
            <div style={{color:C.muted,fontSize:12,marginTop:2}}>{[surgCal2&&"cirurgia",lensCal2&&"lente"].filter(Boolean).join(" + ")}</div>
          </div>
          <div style={{color:C.teal,fontWeight:800,fontSize:22,fontFamily:"'Syne',sans-serif"}}>{fmt(totalNet2)}</div>
        </div>
      )}

      <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
        <Btn variant="ghost" onClick={onClose}>Cancelar</Btn>
        <Btn onClick={save}>👁 Iniciar 2º Olho</Btn>
      </div>
    </Modal>
  );
}

// ── Audit View — Detect attendant fraud/honesty ─────────────────────────────
function AuditView({patients}){
  const [period, setPeriod] = useState("all"); // all, 30, 90, 365

  // Filter by period
  const now = new Date();
  const filtered = patients.filter(p => {
    if(period==="all") return true;
    const days = period==="30"?30:period==="90"?90:365;
    const cutoff = new Date(now.getTime() - days*24*60*60*1000);
    // Use surgeryDate or "now" as proxy for when patient was added
    const date = p.surgeryDate ? new Date(p.surgeryDate+"T12:00:00") : now;
    return date >= cutoff;
  });

  // Group by attendant (createdBy)
  const byAttendant = {};
  filtered.forEach(p => {
    const att = p.createdBy || "Sem atendente";
    if(!byAttendant[att]) byAttendant[att] = [];
    byAttendant[att].push(p);
  });

  const attendantStats = Object.entries(byAttendant).map(([name, list]) => {
    const total       = list.length;
    const confirmed   = list.filter(p=>p.funnelStatus==="surgery_done"||p.funnelStatus==="eye2_done"||p.funnelStatus==="payment_done").length;
    const noShow      = list.filter(p=>p.funnelStatus==="dropped_no_show").length;
    const dropFin     = list.filter(p=>p.funnelStatus==="dropped_financial").length;
    const dropPlan    = list.filter(p=>p.funnelStatus==="dropped_plan").length;
    const waiting     = list.filter(p=>p.funnelStatus==="waiting_decision").length;
    const inProgress  = list.filter(p=>!["surgery_done","eye2_done","payment_done","dropped_no_show","dropped_financial","dropped_plan","waiting_decision"].includes(p.funnelStatus)).length;
    const noShowPct   = total>0 ? (noShow/total*100) : 0;
    const conversionPct = total>0 ? (confirmed/total*100) : 0;

    let status = "🟢"; let statusColor = C.success; let statusLabel = "Saudável";
    if(noShowPct > 30){ status = "🔴"; statusColor = C.danger; statusLabel = "ALERTA"; }
    else if(noShowPct > 15){ status = "🟡"; statusColor = C.gold; statusLabel = "Atenção"; }

    return {name, total, confirmed, noShow, dropFin, dropPlan, waiting, inProgress, noShowPct, conversionPct, status, statusColor, statusLabel, list};
  }).sort((a,b)=>b.total-a.total);

  const totalAll  = filtered.length;
  const noShowAll = filtered.filter(p=>p.funnelStatus==="dropped_no_show").length;
  const noShowPctAll = totalAll>0 ? (noShowAll/totalAll*100) : 0;

  return (
    <div>
      {/* Header info */}
      <div style={{background:"linear-gradient(135deg,rgba(244,90,95,.08),rgba(244,90,95,.02))",border:`1px solid ${C.danger}30`,borderRadius:14,padding:18,marginBottom:20,display:"flex",alignItems:"center",gap:14}}>
        <div style={{width:50,height:50,borderRadius:"50%",background:`${C.danger}20`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}}>🔍</div>
        <div>
          <div style={{color:C.white,fontWeight:800,fontSize:17,fontFamily:"'Syne',sans-serif"}}>Auditoria de Atendentes</div>
          <div style={{color:C.muted,fontSize:12,marginTop:3,lineHeight:1.4}}>
            Padrões anormais de "não voltaram" podem indicar vendas por fora.<br/>
            🟢 Saudável: até 15% · 🟡 Atenção: 15–30% · 🔴 Alerta: acima de 30%
          </div>
        </div>
      </div>

      {/* Period filter */}
      <div style={{display:"flex",gap:8,marginBottom:18,flexWrap:"wrap"}}>
        {[
          {id:"all", label:"Todo o histórico"},
          {id:"365",label:"Últimos 12 meses"},
          {id:"90", label:"Últimos 3 meses"},
          {id:"30", label:"Último mês"},
        ].map(f=>(
          <button key={f.id} onClick={()=>setPeriod(f.id)} style={{padding:"6px 14px",borderRadius:18,border:"none",background:period===f.id?C.teal:"rgba(255,255,255,.06)",color:period===f.id?C.navy:C.muted,fontWeight:period===f.id?700:500,fontSize:12,cursor:"pointer"}}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Global stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:14,marginBottom:24}}>
        {[
          {l:"Total de indicações", v:totalAll,                              c:C.white,    i:"👥"},
          {l:"Sumiram (não voltaram)",v:noShowAll,                            c:C.danger,   i:"👻"},
          {l:"Taxa global de sumiço",v:`${noShowPctAll.toFixed(1)}%`,         c:noShowPctAll>30?C.danger:noShowPctAll>15?C.gold:C.success, i:"📊"},
          {l:"Atendentes monitoradas",v:attendantStats.length,                c:C.purple,   i:"👩‍💼"},
        ].map(s=>(
          <div key={s.l} style={{background:C.card,borderRadius:12,padding:"14px 16px",border:`1px solid ${C.border}`}}>
            <div style={{fontSize:18,marginBottom:4}}>{s.i}</div>
            <div style={{color:s.c,fontWeight:800,fontSize:18,fontFamily:"'Syne',sans-serif"}}>{s.v}</div>
            <div style={{color:C.muted,fontSize:11,marginTop:2}}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Per attendant cards */}
      <div style={{color:C.white,fontWeight:700,fontSize:15,marginBottom:14}}>Análise por atendente</div>

      {attendantStats.length===0 && (
        <div style={{background:C.card,borderRadius:14,padding:30,border:`1px solid ${C.border}`,textAlign:"center",color:C.muted}}>
          Nenhum dado no período selecionado.
        </div>
      )}

      {attendantStats.map(a=>(
        <div key={a.name} style={{background:C.card,borderRadius:14,padding:18,marginBottom:14,border:`2px solid ${a.statusColor}40`}}>
          {/* Header */}
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
            <div>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                <span style={{fontSize:18}}>{a.status}</span>
                <span style={{color:C.white,fontWeight:800,fontSize:16,fontFamily:"'Syne',sans-serif"}}>{a.name}</span>
                <span style={{background:`${a.statusColor}20`,color:a.statusColor,padding:"2px 10px",borderRadius:12,fontSize:11,fontWeight:700}}>{a.statusLabel}</span>
              </div>
              <div style={{color:C.muted,fontSize:12}}>{a.total} pacientes indicados · {a.confirmed} cirurgias realizadas ({a.conversionPct.toFixed(0)}% conversão)</div>
            </div>
            <div style={{textAlign:"right"}}>
              <div style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.6,textTransform:"uppercase"}}>Taxa de sumiço</div>
              <div style={{color:a.statusColor,fontWeight:800,fontSize:24,fontFamily:"'Syne',sans-serif"}}>{a.noShowPct.toFixed(1)}%</div>
            </div>
          </div>

          {/* Status breakdown bar */}
          <div style={{height:24,borderRadius:6,overflow:"hidden",display:"flex",marginBottom:10,border:`1px solid ${C.border}`}}>
            {a.confirmed>0  && <div style={{width:`${(a.confirmed/a.total)*100}%`, background:C.success,display:"flex",alignItems:"center",justifyContent:"center",color:C.navy,fontSize:10,fontWeight:700}}>{a.confirmed>2&&"🎉 "+a.confirmed}</div>}
            {a.inProgress>0 && <div style={{width:`${(a.inProgress/a.total)*100}%`,background:"#60A5FA",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:10,fontWeight:700}}>{a.inProgress>2&&"⚙ "+a.inProgress}</div>}
            {a.waiting>0    && <div style={{width:`${(a.waiting/a.total)*100}%`,    background:C.gold, display:"flex",alignItems:"center",justifyContent:"center",color:C.navy,fontSize:10,fontWeight:700}}>{a.waiting>2&&"🤔 "+a.waiting}</div>}
            {a.dropFin>0    && <div style={{width:`${(a.dropFin/a.total)*100}%`,    background:"#FB923C",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:10,fontWeight:700}}>{a.dropFin>2&&"💸 "+a.dropFin}</div>}
            {a.dropPlan>0   && <div style={{width:`${(a.dropPlan/a.total)*100}%`,   background:C.muted, display:"flex",alignItems:"center",justifyContent:"center",color:C.navy,fontSize:10,fontWeight:700}}>{a.dropPlan>2&&"📋 "+a.dropPlan}</div>}
            {a.noShow>0     && <div style={{width:`${(a.noShow/a.total)*100}%`,     background:C.danger,display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:10,fontWeight:700}}>{a.noShow>2&&"👻 "+a.noShow}</div>}
          </div>

          {/* Legend */}
          <div style={{display:"flex",flexWrap:"wrap",gap:10,fontSize:11,color:C.muted,marginBottom:12}}>
            <span>🎉 {a.confirmed} realizadas</span>
            <span>⚙ {a.inProgress} em andamento</span>
            <span>🤔 {a.waiting} aguardando</span>
            <span>💸 {a.dropFin} financeiro</span>
            <span>📋 {a.dropPlan} optou plano</span>
            <span style={{color:a.noShow>0?C.danger:C.muted}}>👻 {a.noShow} sumiram</span>
          </div>

          {/* Alert message */}
          {a.statusLabel==="ALERTA" && (
            <div style={{background:`${C.danger}15`,border:`1px solid ${C.danger}40`,borderRadius:10,padding:12,marginBottom:12}}>
              <div style={{color:C.danger,fontWeight:700,fontSize:13,marginBottom:4}}>🚨 Padrão anormal detectado</div>
              <div style={{color:C.white,fontSize:12,lineHeight:1.5}}>Mais de 30% dos pacientes que você indicou para <strong>{a.name}</strong> "não voltaram". Isso é muito acima do esperado. Considere ligar para alguns desses pacientes pessoalmente para confirmar a história.</div>
            </div>
          )}
          {a.statusLabel==="Atenção" && (
            <div style={{background:`${C.gold}10`,border:`1px solid ${C.gold}40`,borderRadius:10,padding:12,marginBottom:12}}>
              <div style={{color:C.gold,fontWeight:700,fontSize:13,marginBottom:4}}>⚠️ Taxa de sumiço acima do esperado</div>
              <div style={{color:C.muted,fontSize:12,lineHeight:1.5}}>Acompanhe de perto e considere validar com 1-2 pacientes diretamente.</div>
            </div>
          )}

          {/* List of patients who "didn't come back" */}
          {a.noShow > 0 && (
            <details style={{marginTop:8}}>
              <summary style={{cursor:"pointer",color:C.danger,fontSize:12,fontWeight:700,padding:"6px 0"}}>
                👻 Ver os {a.noShow} pacientes que sumiram (clique para confirmar pessoalmente)
              </summary>
              <div style={{marginTop:10,display:"grid",gap:8}}>
                {a.list.filter(p=>p.funnelStatus==="dropped_no_show").map(p=>(
                  <div key={p.id} style={{background:C.navy,borderRadius:8,padding:"10px 12px",border:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between",alignItems:"center",gap:10}}>
                    <div style={{minWidth:0,flex:1}}>
                      <div style={{color:C.white,fontWeight:600,fontSize:13}}>{p.name}</div>
                      <div style={{color:C.muted,fontSize:11,marginTop:2}}>{p.phone||"sem telefone"} · {p.lens||"lente não informada"}</div>
                      {p.dropReason && <div style={{color:C.muted,fontSize:11,marginTop:2,fontStyle:"italic"}}>"{p.dropReason}"</div>}
                    </div>
                    {p.phone && (
                      <a href={`https://wa.me/55${p.phone.replace(/\D/g,"")}?text=${encodeURIComponent(`Olá ${p.name.split(" ")[0]}, aqui é o Dr. Você sumiu da gente! Tudo bem? Conseguiu definir sobre a cirurgia? Posso te ajudar com algo?`)}`} target="_blank" rel="noopener noreferrer" style={{background:"#25D366",color:"#fff",padding:"6px 12px",borderRadius:8,fontSize:11,fontWeight:700,textDecoration:"none",whiteSpace:"nowrap"}}>💬 Confirmar</a>
                    )}
                  </div>
                ))}
              </div>
            </details>
          )}
        </div>
      ))}
    </div>
  );
}

// ── Calendar ──────────────────────────────────────────────────────────────────
function CalendarView({patients}){
  const today=new Date();
  const [month,setMonth]=useState(today.getMonth());
  const [year,setYear]=useState(today.getFullYear());
  const MONTHS=["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
  const WDAYS=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
  const first=new Date(year,month,1).getDay(), total=new Date(year,month+1,0).getDate();
  const byDay={};
  patients.forEach(p=>{
    if(!p.surgeryDate)return;
    const d=new Date(p.surgeryDate+"T12:00:00");
    if(d.getFullYear()===year&&d.getMonth()===month){const k=d.getDate();byDay[k]=[...(byDay[k]||[]),p];}
  });
  const prev=()=>month===0?(setMonth(11),setYear(y=>y-1)):setMonth(m=>m-1);
  const next=()=>month===11?(setMonth(0),setYear(y=>y+1)):setMonth(m=>m+1);
  const cells=[...Array(first).fill(null),...Array.from({length:total},(_,i)=>i+1)];
  return (
    <div>
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
        <button onClick={prev} style={{background:"none",border:`1px solid ${C.border}`,color:C.teal,borderRadius:8,padding:"6px 14px",cursor:"pointer",fontSize:16}}>‹</button>
        <h3 style={{margin:0,color:C.white,fontFamily:"'Syne',sans-serif",fontSize:18}}>{MONTHS[month]} {year}</h3>
        <button onClick={next} style={{background:"none",border:`1px solid ${C.border}`,color:C.teal,borderRadius:8,padding:"6px 14px",cursor:"pointer",fontSize:16}}>›</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:4}}>
        {WDAYS.map(d=><div key={d} style={{textAlign:"center",color:C.muted,fontSize:11,fontWeight:700,padding:"6px 0"}}>{d}</div>)}
        {cells.map((day,i)=>{
          const isToday=day===today.getDate()&&month===today.getMonth()&&year===today.getFullYear();
          const evts=day?(byDay[day]||[]):[];
          return(
            <div key={i} style={{minHeight:72,background:day?(isToday?"rgba(0,201,177,.12)":C.card):"transparent",borderRadius:8,border:isToday?`1px solid ${C.teal}`:`1px solid ${day?C.border:"transparent"}`,padding:day?6:0}}>
              {day&&<span style={{fontSize:12,color:isToday?C.teal:C.muted,fontWeight:isToday?700:400}}>{day}</span>}
              {evts.map((e,j)=><div key={j} style={{background:C.teal,color:C.navy,fontSize:10,borderRadius:4,padding:"2px 4px",marginTop:2,fontWeight:700,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}} title={e.name}>{e.name.split(" ")[0]}</div>)}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Financial ─────────────────────────────────────────────────────────────────
const MONTH_NAMES = ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"];

function BarChart({data, color="#00C9B1", height=160, formatY=v=>v}){
  const max = Math.max(...data.map(d=>d.value), 1);
  return (
    <div style={{display:"flex",alignItems:"flex-end",gap:6,height,paddingBottom:28,position:"relative"}}>
      {/* Y-axis guide lines */}
      {[0,.5,1].map(f=>(
        <div key={f} style={{position:"absolute",left:0,right:0,bottom:28+f*(height-28),borderTop:`1px dashed rgba(255,255,255,.06)`,pointerEvents:"none"}}/>
      ))}
      {data.map((d,i)=>{
        const pct = max>0 ? d.value/max : 0;
        const barH = Math.max(pct*(height-28), d.value>0?4:2);
        return (
          <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:0,position:"relative"}}>
            {d.value>0&&(
              <div style={{fontSize:10,color:color,fontWeight:700,marginBottom:3,whiteSpace:"nowrap"}}>
                {formatY(d.value)}
              </div>
            )}
            <div
              style={{width:"100%",height:barH,background:d.isCurrentMonth?color:`${color}55`,borderRadius:"4px 4px 0 0",transition:"height .4s ease",position:"relative",cursor:"default"}}
              title={`${d.label}: ${formatY(d.value)}`}
            />
            <div style={{position:"absolute",bottom:-20,fontSize:10,color:d.isCurrentMonth?C.white:C.muted,fontWeight:d.isCurrentMonth?700:400,whiteSpace:"nowrap"}}>{d.label}</div>
          </div>
        );
      })}
    </div>
  );
}

function FinancialView({patients}){
  const [year, setYear] = useState(new Date().getFullYear());
  const [viewMode, setViewMode] = useState("charts");
  const curMonth = new Date().getMonth();
  const curYear  = new Date().getFullYear();

  // Enrich rows with new financial model (includes 2nd eye if applicable)
  const rows = patients.flatMap(p=>{
    const costs = SURGERY_COSTS[p.modality]||SURGERY_COSTS.particular;
    const surgCal = p.modality!=="convenio"&&p.surgeryPrice
      ? calcNetFull(Number(p.surgeryPrice),p.surgeryPayment,p.surgeryHasInvoice,costs.clinic,costs.anesthesia) : null;
    const lensCal = p.lensPrice
      ? calcNetLens(Number(p.lensPrice),p.lensPayment,p.lensHasInvoice) : null;
    const totalNet   = (surgCal?.net||0)+(lensCal?.net||0);
    const totalGross = (surgCal?.gross||0)+(lensCal?.gross||0);
    const entries = [];
    if(totalGross>0) entries.push({...p, surgCal, lensCal, totalNet, totalGross, net:totalNet, gross:totalGross, eyeLabel:"1º olho"});
    // Add 2nd eye as separate financial entry if it exists
    if(p.eye2_surgeryPrice||p.eye2_lensPrice){
      const surgCal2 = p.modality!=="convenio"&&p.eye2_surgeryPrice
        ? calcNetFull(Number(p.eye2_surgeryPrice),p.eye2_surgeryPayment||p.surgeryPayment,p.eye2_surgeryHasInvoice||false,costs.clinic,costs.anesthesia) : null;
      const lensCal2 = p.eye2_lensPrice
        ? calcNetLens(Number(p.eye2_lensPrice),p.eye2_lensPayment||p.lensPayment,p.eye2_lensHasInvoice||false) : null;
      const totalNet2   = (surgCal2?.net||0)+(lensCal2?.net||0);
      const totalGross2 = (surgCal2?.gross||0)+(lensCal2?.gross||0);
      if(totalGross2>0) entries.push({...p, id:`${p.id}_eye2`, surgeryDate:p.eye2_surgeryDate||p.surgeryDate, surgCal:surgCal2, lensCal:lensCal2, totalNet:totalNet2, totalGross:totalGross2, net:totalNet2, gross:totalGross2, eyeLabel:"2º olho"});
    }
    return entries;
  }).filter(p=>p.totalGross>0);

  // aggregate by month for selected year
  const monthlyData = Array.from({length:12},(_,m)=>{
    const monthRows = rows.filter(p=>{
      if(!p.surgeryDate) return false;
      const d = new Date(p.surgeryDate+"T12:00:00");
      return d.getFullYear()===year && d.getMonth()===m;
    });
    return {
      label: MONTH_NAMES[m],
      gross: monthRows.reduce((s,r)=>s+r.totalGross,0),
      net:   monthRows.reduce((s,r)=>s+r.totalNet,0),
      count: monthRows.length,
      isCurrentMonth: m===curMonth && year===curYear,
    };
  });

  const monthsWithData = monthlyData.filter(m=>m.net>0);
  const avgNet = monthsWithData.length ? monthsWithData.reduce((s,m)=>s+m.net,0)/monthsWithData.length : 0;
  const remainingMonths = year===curYear ? Math.max(0, 11-curMonth) : 0;
  const projectedTotal  = monthlyData.reduce((s,m)=>s+m.net,0) + avgNet*remainingMonths;

  const tG=rows.reduce((s,r)=>s+r.totalGross,0);
  const tN=rows.reduce((s,r)=>s+r.totalNet,0);
  const tT=tG-tN;
  const byMod = {
    particular: rows.filter(r=>r.modality==="particular").length,
    convenio:   rows.filter(r=>r.modality==="convenio").length,
    social:     rows.filter(r=>r.modality==="social").length,
  };

  // by lens brand
  const brandMap = {};
  rows.forEach(r=>{
    const b = r.lens?.split(" ")[0]||"Outros";
    if(!brandMap[b]) brandMap[b]={count:0,net:0};
    brandMap[b].count++; brandMap[b].net+=r.totalNet;
  });
  const brands = Object.entries(brandMap).sort((a,b)=>b[1].net-a[1].net).slice(0,5);
  const fmtK = v => v>=1000 ? `R$${(v/1000).toFixed(1)}k` : `R$${Math.round(v)}`;

  return(
    <div>
      {/* KPI cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:14,marginBottom:24}}>
        {[
          {l:"Total Bruto",    v:fmt(tG),                    c:C.white},
          {l:"Total Descontos",v:fmt(tT),                    c:C.danger},
          {l:"Total Líquido",  v:fmt(tN),                    c:C.teal},
          {l:"🏥 Particular",  v:`${byMod.particular} cir.`, c:"#60A5FA"},
          {l:"📋 Convênio",    v:`${byMod.convenio} cir.`,   c:"#34D399"},
        ].map(s=>(
          <div key={s.l} style={{background:C.card,borderRadius:12,padding:"16px 18px",border:`1px solid ${C.border}`}}>
            <div style={{color:C.muted,fontSize:11,fontWeight:700,marginBottom:6,textTransform:"uppercase",letterSpacing:.8}}>{s.l}</div>
            <div style={{color:s.c,fontSize:18,fontWeight:800,fontFamily:"'Syne',sans-serif"}}>{s.v}</div>
          </div>
        ))}
      </div>

      {/* View toggle + year selector */}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}}>
        <div style={{display:"flex",gap:8}}>
          {[{id:"charts",l:"📊 Gráficos"},{id:"table",l:"📋 Tabela"}].map(v=>(
            <button key={v.id} onClick={()=>setViewMode(v.id)} style={{padding:"7px 16px",borderRadius:20,border:viewMode===v.id?"none":`1px solid ${C.border}`,background:viewMode===v.id?C.teal:"transparent",color:viewMode===v.id?C.navy:C.muted,fontWeight:700,fontSize:13,cursor:"pointer"}}>
              {v.l}
            </button>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <button onClick={()=>setYear(y=>y-1)} style={{background:"none",border:`1px solid ${C.border}`,color:C.teal,borderRadius:8,padding:"5px 12px",cursor:"pointer",fontSize:14}}>‹</button>
          <span style={{color:C.white,fontWeight:700,minWidth:40,textAlign:"center"}}>{year}</span>
          <button onClick={()=>setYear(y=>y+1)} style={{background:"none",border:`1px solid ${C.border}`,color:C.teal,borderRadius:8,padding:"5px 12px",cursor:"pointer",fontSize:14}}>›</button>
        </div>
      </div>

      {viewMode==="charts"&&(
        <>
          {/* Main charts row */}
          <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16,marginBottom:16}}>

            {/* Monthly net revenue chart */}
            <div style={{background:C.card,borderRadius:14,padding:22,border:`1px solid ${C.border}`}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:16}}>
                <div>
                  <div style={{color:C.white,fontWeight:700,fontSize:15}}>Receita Líquida Mensal</div>
                  <div style={{color:C.muted,fontSize:12,marginTop:2}}>Valor após descontos · {year}</div>
                </div>
                {year===curYear&&avgNet>0&&(
                  <div style={{textAlign:"right"}}>
                    <div style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5}}>PROJEÇÃO {year}</div>
                    <div style={{color:C.gold,fontWeight:800,fontSize:16,fontFamily:"'Syne',sans-serif"}}>{fmt(projectedTotal)}</div>
                  </div>
                )}
              </div>
              <BarChart
                data={monthlyData.map(m=>({label:m.label,value:m.net,isCurrentMonth:m.isCurrentMonth}))}
                color={C.teal}
                height={180}
                formatY={fmtK}
              />
            </div>

            {/* Qty per month */}
            <div style={{background:C.card,borderRadius:14,padding:22,border:`1px solid ${C.border}`}}>
              <div style={{color:C.white,fontWeight:700,fontSize:15,marginBottom:4}}>Cirurgias por Mês</div>
              <div style={{color:C.muted,fontSize:12,marginBottom:16}}>Quantidade de lentes vendidas · {year}</div>
              <BarChart
                data={monthlyData.map(m=>({label:m.label,value:m.count,isCurrentMonth:m.isCurrentMonth}))}
                color={C.purple}
                height={180}
                formatY={v=>v}
              />
            </div>
          </div>

          {/* Bottom row */}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>

            {/* Projection card */}
            {year===curYear&&(
              <div style={{background:C.card,borderRadius:14,padding:22,border:`1px solid ${C.border}`}}>
                <div style={{color:C.white,fontWeight:700,fontSize:15,marginBottom:4}}>📈 Projeção Anual</div>
                <div style={{color:C.muted,fontSize:12,marginBottom:18}}>Baseada na média dos meses com vendas</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  {[
                    {l:"Realizado até agora",  v:fmt(monthlyData.reduce((s,m)=>s+m.net,0)),   c:C.teal},
                    {l:"Média mensal",          v:fmt(avgNet),                                  c:C.white},
                    {l:"Meses restantes",       v:`${remainingMonths} meses`,                   c:C.muted},
                    {l:"Projeção total",        v:fmt(projectedTotal),                          c:C.gold},
                  ].map(s=>(
                    <div key={s.l} style={{background:C.navy,borderRadius:10,padding:"14px 16px",border:`1px solid ${C.border}`}}>
                      <div style={{color:C.muted,fontSize:11,fontWeight:700,marginBottom:5,textTransform:"uppercase",letterSpacing:.6}}>{s.l}</div>
                      <div style={{color:s.c,fontWeight:800,fontSize:15,fontFamily:"'Syne',sans-serif"}}>{s.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Top lenses by brand */}
            <div style={{background:C.card,borderRadius:14,padding:22,border:`1px solid ${C.border}`}}>
              <div style={{color:C.white,fontWeight:700,fontSize:15,marginBottom:4}}>🏆 Top Fabricantes</div>
              <div style={{color:C.muted,fontSize:12,marginBottom:16}}>Por receita líquida total</div>
              {brands.length===0
                ? <div style={{color:C.muted,textAlign:"center",padding:24,fontSize:13}}>Nenhuma venda registrada.</div>
                : brands.map(([brand,data],i)=>{
                    const maxNet = brands[0][1].net;
                    const pct = maxNet>0 ? data.net/maxNet : 0;
                    const BRAND_COLORS = [C.teal,C.gold,C.purple,"#F87171","#34D399"];
                    const bc = BRAND_COLORS[i]||C.muted;
                    return(
                      <div key={brand} style={{marginBottom:14}}>
                        <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                          <span style={{color:C.white,fontSize:13,fontWeight:600}}>{brand}</span>
                          <div style={{textAlign:"right"}}>
                            <span style={{color:bc,fontWeight:700,fontSize:13}}>{fmt(data.net)}</span>
                            <span style={{color:C.muted,fontSize:11,marginLeft:6}}>{data.count} venda{data.count!==1?"s":""}</span>
                          </div>
                        </div>
                        <div style={{height:6,background:C.border,borderRadius:3,overflow:"hidden"}}>
                          <div style={{height:"100%",width:`${pct*100}%`,background:bc,borderRadius:3,transition:"width .5s ease"}}/>
                        </div>
                      </div>
                    );
                  })
              }
            </div>
          </div>
        </>
      )}

      {viewMode==="table"&&(
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
            <thead><tr style={{borderBottom:`1px solid ${C.border}`}}>
              {["Paciente","Olho","Modalidade","Lente","Data","Cirurgia bruta","Clínica+Anest.","Lente bruta","Líq. Cirurgia","Líq. Lente","Total Líquido"].map(h=>(
                <th key={h} style={{color:C.muted,fontWeight:700,padding:"10px 10px",textAlign:"left",fontSize:10,textTransform:"uppercase",letterSpacing:.6,whiteSpace:"nowrap"}}>{h}</th>
              ))}
            </tr></thead>
            <tbody>{rows.sort((a,b)=>{
              if(!a.surgeryDate) return 1;
              if(!b.surgeryDate) return -1;
              return new Date(b.surgeryDate)-new Date(a.surgeryDate);
            }).map(r=>{
              const costs=SURGERY_COSTS[r.modality]||SURGERY_COSTS.particular;
              return(
                <tr key={r.id} style={{borderBottom:`1px solid ${C.border}`}}>
                  <td style={{padding:"10px",color:C.white,whiteSpace:"nowrap"}}>{r.name}</td>
                  <td style={{padding:"10px"}}>
                    <span style={{background:r.eyeLabel==="2º olho"?"rgba(124,111,255,.15)":"rgba(0,201,177,.1)",color:r.eyeLabel==="2º olho"?C.purple:C.teal,padding:"2px 8px",borderRadius:10,fontSize:11,fontWeight:700}}>
                      {r.eyeLabel||"1º olho"}
                    </span>
                  </td>
                  <td style={{padding:"10px"}}><Badge type={r.modality||"particular"}/></td>
                  <td style={{padding:"10px",color:C.muted,fontSize:11,maxWidth:140,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.lens||"—"}</td>
                  <td style={{padding:"10px",color:C.muted,fontSize:12,whiteSpace:"nowrap"}}>{r.surgeryDate?new Date(r.surgeryDate+"T12:00:00").toLocaleDateString("pt-BR"):"—"}</td>
                  <td style={{padding:"10px",color:C.white}}>{r.surgCal?fmt(r.surgCal.gross):"—"}</td>
                  <td style={{padding:"10px",color:C.danger}}>{costs.clinic+costs.anesthesia>0?`− ${fmt(costs.clinic+costs.anesthesia)}`:"✅ coberto"}</td>
                  <td style={{padding:"10px",color:C.white}}>{r.lensCal?fmt(r.lensCal.gross):"—"}</td>
                  <td style={{padding:"10px",color:r.surgCal?.net>=0?C.teal:C.danger}}>{r.surgCal?fmt(r.surgCal.net):"—"}</td>
                  <td style={{padding:"10px",color:C.teal}}>{r.lensCal?fmt(r.lensCal.net):"—"}</td>
                  <td style={{padding:"10px",color:C.gold,fontWeight:700}}>{fmt(r.totalNet)}</td>
                </tr>
              );
            })}</tbody>
          </table>
        </div>
      )}
    </div>
  );
}

// ── Profile ───────────────────────────────────────────────────────────────────
function ProfileView({session,onUpdateProfile}){
  const [edit,setEdit]=useState(false);
  const [form,setForm]=useState({name:session.name,crm:session.crm,specialty:session.specialty,phone:session.phone,email:session.email});
  const set=(k,v)=>setForm(f=>({...f,[k]:v}));
  const acc=ACCOUNTS[session.accountId];
  return(
    <div style={{maxWidth:680}}>
      <div style={{background:"linear-gradient(135deg,#0D2A40,#0A1A30)",border:`1px solid ${C.teal}30`,borderRadius:16,padding:24,marginBottom:22,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",right:-20,top:-20,width:120,height:120,borderRadius:"50%",background:"rgba(0,201,177,.06)"}}/>
        <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
          <div>
            <div style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase",marginBottom:6}}>Plano Atual</div>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <span style={{fontFamily:"'Syne',sans-serif",fontSize:28,fontWeight:800,color:C.teal}}>PRO</span>
              <span style={{background:"rgba(0,201,177,.15)",color:C.teal,borderRadius:20,padding:"3px 10px",fontSize:11,fontWeight:700}}>ATIVO</span>
            </div>
            <div style={{color:C.muted,fontSize:13,marginTop:6}}>Renova em <span style={{color:C.white}}>{new Date(session.planRenew+"T12:00:00").toLocaleDateString("pt-BR")}</span></div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{color:C.muted,fontSize:11,marginBottom:6}}>INCLUSO NO PLANO</div>
            {["✅ 1 médico + 1 atendente","✅ Pacientes ilimitados","✅ WhatsApp integrado","✅ Relatório financeiro"].map(f=>(
              <div key={f} style={{color:C.white,fontSize:12,marginBottom:2}}>{f}</div>
            ))}
          </div>
        </div>
      </div>
      <div style={{background:C.card,borderRadius:14,padding:22,marginBottom:16,border:`1px solid ${C.border}`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:52,height:52,borderRadius:"50%",background:`linear-gradient(135deg,${C.teal},#0090FF)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:24}}>👨‍⚕️</div>
            <div>
              <div style={{color:C.white,fontWeight:800,fontSize:16,fontFamily:"'Syne',sans-serif"}}>{form.name}</div>
              <div style={{color:C.muted,fontSize:13}}>{form.crm} · {form.specialty}</div>
            </div>
          </div>
          <Btn variant="secondary" onClick={()=>setEdit(e=>!e)}>{edit?"✕ Cancelar":"✏️ Editar"}</Btn>
        </div>
        {edit?(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <Field label="Nome completo" full><Input value={form.name} onChange={e=>set("name",e.target.value)}/></Field>
            <Field label="CRM"><Input value={form.crm} onChange={e=>set("crm",e.target.value)}/></Field>
            <Field label="Especialidade"><Input value={form.specialty} onChange={e=>set("specialty",e.target.value)}/></Field>
            <Field label="Telefone"><Input value={form.phone} onChange={e=>set("phone",e.target.value)}/></Field>
            <Field label="E-mail" full><Input value={form.email} onChange={e=>set("email",e.target.value)}/></Field>
            <div style={{gridColumn:"1/-1",display:"flex",justifyContent:"flex-end",gap:10}}>
              <Btn variant="ghost" onClick={()=>setEdit(false)}>Cancelar</Btn>
              <Btn onClick={()=>{onUpdateProfile(form);setEdit(false);}}>💾 Salvar</Btn>
            </div>
          </div>
        ):(
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"8px 24px",fontSize:13}}>
            {[["📱",form.phone],["📧",form.email],["🏥",form.specialty],["🪪",form.crm]].map(([i,v])=>(
              <div key={i}><span style={{color:C.muted,marginRight:6}}>{i}</span><span style={{color:C.white}}>{v}</span></div>
            ))}
          </div>
        )}
      </div>
      <div style={{background:C.card,borderRadius:14,padding:22,border:`1px solid ${C.border}`}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
          <div style={{width:44,height:44,borderRadius:"50%",background:`linear-gradient(135deg,${C.purple},#C06FFF)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>👩‍💼</div>
          <div>
            <div style={{color:C.white,fontWeight:700,fontSize:15}}>{acc.attendant.name}</div>
            <div style={{color:C.muted,fontSize:12}}>Atendente · @{acc.attendant.user}</div>
          </div>
        </div>
        <div style={{background:C.navy,borderRadius:8,padding:12,fontSize:12,color:C.muted}}>
          🔒 A atendente acessa <strong style={{color:C.white}}>Pacientes</strong> e <strong style={{color:C.white}}>Agenda</strong> apenas. <strong style={{color:C.white}}>Financeiro</strong> e <strong style={{color:C.white}}>Configurações</strong> são exclusivos do médico.
        </div>
      </div>
    </div>
  );
}

// ── Settings ──────────────────────────────────────────────────────────────────
function SettingsView({lenses,setLenses,suppliers,setSuppliers}){
  const [stab,setStab]=useState("lenses");

  // lens state
  const [newLens,setNewLens]=useState({name:"",brand:"",type:"Monofocal",toric:false});
  const [eLensId,setELensId]=useState(null);
  const [eLensV,setELensV]=useState({});
  const addLens=()=>{if(!newLens.name.trim())return;setLenses(ls=>[...ls,{...newLens,id:Date.now()}]);setNewLens({name:"",brand:"",type:"Monofocal",toric:false});};
  const delLens=id=>setLenses(ls=>ls.filter(l=>l.id!==id));
  const startEL=l=>{setELensId(l.id);setELensV({name:l.name,brand:l.brand,type:l.type,toric:!!l.toric});};
  const saveEL=id=>{setLenses(ls=>ls.map(l=>l.id===id?{...l,...eLensV}:l));setELensId(null);};

  // supplier state
  const blank={name:"",contact:"",phone:"",lenses:[],notes:""};
  const [newS,setNewS]=useState(blank);
  const [eSId,setESId]=useState(null);
  const [eSV,setESV]=useState({});
  const setNF=(k,v)=>setNewS(s=>({...s,[k]:v}));
  const setEF=(k,v)=>setESV(s=>({...s,[k]:v}));
  const addS=()=>{if(!newS.name.trim()||!newS.phone.trim())return;setSuppliers(ss=>[...ss,{...newS,id:Date.now()}]);setNewS(blank);};
  const delS=id=>setSuppliers(ss=>ss.filter(s=>s.id!==id));
  const startES=s=>{setESId(s.id);setESV({...s});};
  const saveES=id=>{setSuppliers(ss=>ss.map(s=>s.id===id?{...s,...eSV}:s));setESId(null);};
  const waOrder=s=>{
    const msg=`Olá ${s.contact||s.name}! Gostaria de fazer um pedido de lente intraocular.\n\nPor favor, verifique disponibilidade e prazo de entrega.\n\nAguardo retorno. Obrigado!`;
    window.open(`https://wa.me/55${s.phone.replace(/\D/g,"")}?text=${encodeURIComponent(msg)}`,"_blank");
  };

  const STABS=[{id:"lenses",label:"🔬 Lentes IOL"},{id:"suppliers",label:"🏭 Fornecedores"}];

  return(
    <div style={{maxWidth:740}}>
      <div style={{display:"flex",gap:8,marginBottom:24}}>
        {STABS.map(t=>(
          <button key={t.id} onClick={()=>setStab(t.id)} style={{padding:"8px 20px",borderRadius:20,border:stab===t.id?"none":`1px solid ${C.border}`,background:stab===t.id?C.teal:"transparent",color:stab===t.id?C.navy:C.muted,fontWeight:700,fontSize:13,cursor:"pointer"}}>
            {t.label}
          </button>
        ))}
      </div>

      {stab==="lenses"&&(
        <>
          <div style={{background:C.card,borderRadius:14,padding:20,marginBottom:18,border:`1px solid ${C.border}`}}>
            <div style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase",marginBottom:14}}>Adicionar Nova Lente</div>
            <div style={{display:"grid",gridTemplateColumns:"2fr 1.5fr 1fr",gap:10,marginBottom:12}}>
              <Field label="Modelo"><Input value={newLens.name} onChange={e=>setNewLens(l=>({...l,name:e.target.value}))} placeholder="ex: TECNIS Eyhance ICB00" onKeyDown={e=>e.key==="Enter"&&addLens()}/></Field>
              <Field label="Fabricante"><Input value={newLens.brand} onChange={e=>setNewLens(l=>({...l,brand:e.target.value}))} placeholder="ex: Alcon"/></Field>
              <Field label="Tipo base"><Sel value={newLens.type} onChange={e=>setNewLens(l=>({...l,type:e.target.value}))}>{LENS_BASE_TYPES.map(t=><option key={t}>{t}</option>)}</Sel></Field>
            </div>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
              <div onClick={()=>setNewLens(l=>({...l,toric:!l.toric}))} style={{display:"flex",alignItems:"center",gap:10,cursor:"pointer",padding:"8px 14px",borderRadius:8,background:newLens.toric?"rgba(244,197,66,.12)":"rgba(255,255,255,.04)",border:`1px solid ${newLens.toric?"rgba(244,197,66,.4)":C.border}`,transition:"all .2s"}}>
                <div style={{width:36,height:20,borderRadius:10,background:newLens.toric?C.gold:C.border,position:"relative",transition:"background .2s",flexShrink:0}}>
                  <div style={{position:"absolute",top:2,left:newLens.toric?18:2,width:16,height:16,borderRadius:8,background:"#fff",transition:"left .2s"}}/>
                </div>
                <span style={{color:newLens.toric?C.gold:C.muted,fontWeight:700,fontSize:13}}>📐 Lente Tórica</span>
                <span style={{color:C.muted,fontSize:12}}>{newLens.toric?"Sim — campos de biometria serão exibidos no cadastro":"Não"}</span>
              </div>
              <Btn onClick={addLens}>+ Adicionar</Btn>
            </div>
          </div>
          <div style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,overflow:"hidden"}}>
            <div style={{padding:"13px 18px",borderBottom:`1px solid ${C.border}`,display:"flex",justifyContent:"space-between"}}>
              <span style={{color:C.white,fontWeight:700}}>Lentes Cadastradas</span>
              <span style={{color:C.muted,fontSize:12}}>{lenses.length} lentes</span>
            </div>
            {lenses.length===0&&<div style={{padding:32,textAlign:"center",color:C.muted}}>Nenhuma lente cadastrada.</div>}
            {lenses.map((l,i)=>(
              <div key={l.id} style={{padding:"12px 18px",borderBottom:i<lenses.length-1?`1px solid ${C.border}`:"none",display:"flex",alignItems:"center",gap:10}}>
                {eLensId===l.id?(
                  <>
                    <div style={{flex:1,display:"grid",gridTemplateColumns:"2fr 1.5fr 1fr",gap:8}}>
                      <Input value={eLensV.name}  onChange={e=>setELensV(v=>({...v,name:e.target.value}))}  style={{padding:"6px 10px",fontSize:12}}/>
                      <Input value={eLensV.brand} onChange={e=>setELensV(v=>({...v,brand:e.target.value}))} style={{padding:"6px 10px",fontSize:12}}/>
                      <Sel   value={eLensV.type}  onChange={e=>setELensV(v=>({...v,type:e.target.value}))}  style={{padding:"6px 10px",fontSize:12}}>{LENS_BASE_TYPES.map(t=><option key={t}>{t}</option>)}</Sel>
                    </div>
                    <div onClick={()=>setELensV(v=>({...v,toric:!v.toric}))} style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer",padding:"5px 10px",borderRadius:8,background:eLensV.toric?"rgba(244,197,66,.12)":"rgba(255,255,255,.04)",border:`1px solid ${eLensV.toric?"rgba(244,197,66,.4)":C.border}`,whiteSpace:"nowrap"}}>
                      <div style={{width:28,height:16,borderRadius:8,background:eLensV.toric?C.gold:C.border,position:"relative",flexShrink:0}}>
                        <div style={{position:"absolute",top:2,left:eLensV.toric?13:2,width:12,height:12,borderRadius:6,background:"#fff",transition:"left .15s"}}/>
                      </div>
                      <span style={{color:eLensV.toric?C.gold:C.muted,fontSize:12,fontWeight:700}}>Tórica</span>
                    </div>
                    <Btn onClick={()=>saveEL(l.id)} style={{padding:"6px 12px",fontSize:12}}>✓</Btn>
                    <Btn variant="ghost" onClick={()=>setELensId(null)} style={{padding:"6px 12px",fontSize:12}}>✕</Btn>
                  </>
                ):(
                  <>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{color:C.white,fontWeight:600,fontSize:14,display:"flex",alignItems:"center",gap:8}}>
                        {l.name}
                        {l.toric&&<span style={{background:"rgba(244,197,66,.15)",color:C.gold,fontSize:10,fontWeight:700,padding:"2px 7px",borderRadius:10,border:"1px solid rgba(244,197,66,.3)"}}>📐 TÓRICA</span>}
                      </div>
                      <div style={{color:C.muted,fontSize:12,marginTop:1}}>{l.brand}</div>
                    </div>
                    <span style={{background:`${TYPE_COLOR[l.type]||C.muted}22`,color:TYPE_COLOR[l.type]||C.muted,padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:700}}>{l.type}</span>
                    <Btn variant="ghost" onClick={()=>startEL(l)} style={{padding:"6px 10px",fontSize:12}}>✏️</Btn>
                    <Btn variant="ghost" onClick={()=>delLens(l.id)} style={{padding:"6px 10px",fontSize:12,color:C.danger}}>🗑</Btn>
                  </>
                )}
              </div>
            ))}
          </div>
        </>
      )}

      {stab==="suppliers"&&(
        <>
          <div style={{background:C.card,borderRadius:14,padding:20,marginBottom:18,border:`1px solid ${C.border}`}}>
            <div style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.8,textTransform:"uppercase",marginBottom:14}}>Adicionar Fornecedor</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
              <Field label="Nome da empresa"><Input value={newS.name}    onChange={e=>setNF("name",e.target.value)}    placeholder="ex: Alcon Brasil"/></Field>
              <Field label="Contato / Representante"><Input value={newS.contact} onChange={e=>setNF("contact",e.target.value)} placeholder="ex: João Silva"/></Field>
              <Field label="WhatsApp do fornecedor"><Input value={newS.phone}   onChange={e=>setNF("phone",e.target.value)}   placeholder="11999990000"/></Field>
              <Field label="Observações"><Input value={newS.notes} onChange={e=>setNF("notes",e.target.value)} placeholder="ex: Pedido mínimo 2 unid."/></Field>
            </div>
            <div style={{marginTop:4,display:"flex",justifyContent:"flex-end"}}>
              <Btn onClick={addS}>+ Adicionar Fornecedor</Btn>
            </div>
          </div>

          <div style={{display:"grid",gap:12}}>
            {suppliers.length===0&&(
              <div style={{background:C.card,borderRadius:14,padding:32,textAlign:"center",color:C.muted,border:`1px solid ${C.border}`}}>Nenhum fornecedor cadastrado.</div>
            )}
            {suppliers.map(s=>(
              <div key={s.id} style={{background:C.card,borderRadius:14,border:`1px solid ${C.border}`,overflow:"hidden"}}>
                {eSId===s.id?(
                  <div style={{padding:18}}>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:12}}>
                      <Field label="Nome da empresa"><Input value={eSV.name}    onChange={e=>setEF("name",e.target.value)}    style={{fontSize:13}}/></Field>
                      <Field label="Contato"><Input          value={eSV.contact} onChange={e=>setEF("contact",e.target.value)} style={{fontSize:13}}/></Field>
                      <Field label="WhatsApp"><Input         value={eSV.phone}   onChange={e=>setEF("phone",e.target.value)}   style={{fontSize:13}}/></Field>
                      <Field label="Observações"><Input      value={eSV.notes}   onChange={e=>setEF("notes",e.target.value)}   style={{fontSize:13}}/></Field>
                    </div>
                    <div style={{display:"flex",gap:8,justifyContent:"flex-end"}}>
                      <Btn variant="ghost" onClick={()=>setESId(null)}>Cancelar</Btn>
                      <Btn onClick={()=>saveES(s.id)}>💾 Salvar</Btn>
                    </div>
                  </div>
                ):(
                  <div style={{padding:18}}>
                    <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:12}}>
                      <div style={{display:"flex",alignItems:"center",gap:12}}>
                        <div style={{width:44,height:44,borderRadius:10,background:"rgba(0,201,177,.1)",border:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>🏭</div>
                        <div>
                          <div style={{color:C.white,fontWeight:700,fontSize:15}}>{s.name}</div>
                          {s.contact&&<div style={{color:C.muted,fontSize:12,marginTop:2}}>👤 {s.contact}</div>}
                        </div>
                      </div>
                      <div style={{display:"flex",gap:7,alignItems:"center"}}>
                        <Btn variant="whatsapp" onClick={()=>waOrder(s)} style={{fontSize:12,padding:"7px 14px"}}>💬 Fazer Pedido</Btn>
                        <Btn variant="ghost" onClick={()=>startES(s)} style={{padding:"7px 10px",fontSize:13}}>✏️</Btn>
                        <Btn variant="ghost" onClick={()=>delS(s.id)} style={{padding:"7px 10px",fontSize:13,color:C.danger}}>🗑</Btn>
                      </div>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:16,fontSize:13,flexWrap:"wrap"}}>
                      <span style={{color:"#25D366",fontWeight:700}}>📱 {s.phone}</span>
                      {s.notes&&<span style={{color:C.muted,fontSize:12}}>📝 {s.notes}</span>}
                    </div>
                    {s.lenses&&s.lenses.length>0&&(
                      <div style={{marginTop:12,paddingTop:12,borderTop:`1px solid ${C.border}`}}>
                        <div style={{color:C.muted,fontSize:11,fontWeight:700,letterSpacing:.5,marginBottom:8}}>LENTES DESTE FORNECEDOR</div>
                        <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                          {s.lenses.map(ln=><span key={ln} style={{background:"rgba(0,201,177,.08)",color:C.teal,border:`1px solid ${C.teal}30`,padding:"3px 10px",borderRadius:20,fontSize:11,fontWeight:600}}>{ln}</span>)}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ── WhatsApp ──────────────────────────────────────────────────────────────────
function WAModal({patient,doctorName,onClose,onSent}){
  const date=patient.surgeryDate?new Date(patient.surgeryDate+"T12:00:00").toLocaleDateString("pt-BR"):"a definir";
  const msg=`Olá ${patient.name.split(" ")[0]}! 👋\n\nSua lente *${patient.lens}* chegou ao consultório! ✅\n\n📅 Cirurgia agendada para *${date}* com *${doctorName}*.\n\nPor favor, responda *SIM* para confirmar ou *NÃO* para reagendar.\n\nQualquer dúvida, estamos à disposição! 🏥`;
  const url=`https://wa.me/55${patient.phone.replace(/\D/g,"")}?text=${encodeURIComponent(msg)}`;
  return(
    <Modal title="📲 Enviar confirmação via WhatsApp" onClose={onClose}>
      <div style={{background:"#0B3B21",borderRadius:12,padding:16,marginBottom:18,border:"1px solid #25D36640"}}>
        <div style={{color:"#25D366",fontSize:11,fontWeight:700,marginBottom:8}}>PRÉVIA DA MENSAGEM</div>
        <pre style={{margin:0,color:C.white,fontSize:13,whiteSpace:"pre-wrap",fontFamily:"inherit",lineHeight:1.6}}>{msg}</pre>
      </div>
      <div style={{display:"flex",gap:10,justifyContent:"flex-end"}}>
        <Btn variant="ghost" onClick={onClose}>Cancelar</Btn>
        <Btn variant="whatsapp" onClick={()=>{window.open(url,"_blank");onSent();onClose();}}>💬 Abrir no WhatsApp</Btn>
      </div>
    </Modal>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────

// localStorage helpers
const LS_VERSION = "v6"; // bump this to clear old cached data
const LS = {
  get: (k,fallback) => {
    try {
      if(localStorage.getItem("ls_ver")!==LS_VERSION){ localStorage.clear(); localStorage.setItem("ls_ver",LS_VERSION); }
      const v=localStorage.getItem(k); return v?JSON.parse(v):fallback;
    } catch{ return fallback; }
  },
  set: (k,v) => { try{ localStorage.setItem(k,JSON.stringify(v)); }catch{} },
};

export default function App(){
  const [screen,     setScreen]     =useState("login");
  const [session,    setSession]    =useState(()=>LS.get("lf_session",null));
  const [tab,        setTab]        =useState("patients");
  const [pMap,       setPMap]       =useState(()=>LS.get("lf_patients",SEED));
  const [lMap,       setLMap]       =useState(()=>LS.get("lf_lenses",{"dr.mendes":DEFAULT_LENSES,"dra.figueiredo":DEFAULT_LENSES}));
  const [sMap,       setSMap]       =useState(()=>LS.get("lf_suppliers",{"dr.mendes":DEFAULT_SUPPLIERS,"dra.figueiredo":DEFAULT_SUPPLIERS}));
  const [showForm,    setShowForm]   =useState(false);
  const [showPreReg,  setShowPreReg] =useState(false);
  const [dropModal,   setDropModal]  =useState(null);
  const [secondEye,   setSecondEye]  =useState(null);
  const [editPat,     setEditPat]    =useState(null);
  const [waPat,      setWaPat]      =useState(null);
  const [search,     setSearch]     =useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterLens,   setFilterLens]   = useState("all");
  const [toast,      setToast]      =useState(null);

  // persist to localStorage on every change
  useEffect(()=>{ LS.set("lf_session",session); },[session]);
  useEffect(()=>{ LS.set("lf_patients",pMap); },[pMap]);
  useEffect(()=>{ LS.set("lf_lenses",lMap); },[lMap]);
  useEffect(()=>{ LS.set("lf_suppliers",sMap); },[sMap]);

  const showToast=(msg,type="success")=>{setToast({msg,type});setTimeout(()=>setToast(null),3000);};

  const aid=session?.accountId;
  const patients  =pMap[aid]||[];
  const setP      =fn=>setPMap(m=>({...m,[aid]:typeof fn==="function"?fn(m[aid]||[]):fn}));
  const lenses    =lMap[aid]||DEFAULT_LENSES;
  const setL      =fn=>setLMap(m=>({...m,[aid]:typeof fn==="function"?fn(m[aid]||DEFAULT_LENSES):fn}));
  const suppliers =sMap[aid]||DEFAULT_SUPPLIERS;
  const setS      =fn=>setSMap(m=>({...m,[aid]:typeof fn==="function"?fn(m[aid]||DEFAULT_SUPPLIERS):fn}));
  const isDoc     =session?.role==="doctor";

  const savePat=form=>{
    if(editPat){setP(ps=>ps.map(p=>p.id===editPat.id?{...form,id:p.id}:p));showToast("Paciente atualizado!");}
    else       {setP(ps=>[...ps,{...form,id:Date.now()}]);showToast("Paciente cadastrado!");}
    setShowForm(false);setEditPat(null);
  };
  const savePreReg=form=>{
    setP(ps=>[...ps,{...form,id:Date.now()}]);
    showToast("Pré-cadastro salvo! ⚡","success");
    setShowPreReg(false);
  };
  const saveDrop=(id,funnelStatus,dropReason)=>{
    setP(ps=>ps.map(p=>p.id===id?{...p,funnelStatus,dropReason}:p));
    showToast("Desistência registrada.","warning");
    setDropModal(null);
  };
  const updateFunnel=(id,funnelStatus)=>{
    setP(ps=>ps.map(p=>p.id===id?{...p,funnelStatus}:p));
    showToast("Status atualizado!");
  };
  const saveSecondEye=(id, data)=>{
    setP(ps=>ps.map(p=>p.id===id?{...p,...data}:p));
    showToast("2º olho iniciado! 👁");
    setSecondEye(null);
  };
  const markWA=id=>{
    setP(ps=>ps.map(p=>p.id===id?{...p,funnelStatus:"whatsapp_sent_f"}:p));
    showToast("WhatsApp enviado! ✅");
  };
  const updProf=form=>{setSession(s=>({...s,...form}));showToast("Perfil atualizado!");};

  const filtered=patients.filter(p=>{
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())||(p.lens||"").toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus==="all"          ? true
      : filterStatus==="pre_reg"       ? p.isPreRegistration||p.funnelStatus==="left_consultation"
      : filterStatus==="waiting"       ? p.funnelStatus==="waiting_decision"
      : filterStatus==="arrived"       ? p.lensStatus==="arrived"
      : filterStatus==="wa_pending"    ? (p.lensStatus==="arrived"&&p.funnelStatus!=="whatsapp_sent_f"&&p.funnelStatus!=="confirmed_f")
      : filterStatus==="confirmed"     ? p.funnelStatus==="surgery_done"
      : filterStatus==="ordered"       ? p.lensStatus==="ordered"
      : filterStatus==="pending_order" ? p.lensStatus==="pending_order"
      : filterStatus==="dropped"       ? p.funnelStatus?.startsWith("dropped")
      : true;
    const matchLens = filterLens==="all" ? true : p.lens===filterLens;
    return matchSearch && matchStatus && matchLens;
  });

  const stats={
    total:    patients.length,
    arrived:  patients.filter(p=>p.lensStatus==="arrived").length,
    confirmed:patients.filter(p=>p.funnelStatus==="surgery_done").length,
    preReg:   patients.filter(p=>p.isPreRegistration||p.funnelStatus==="left_consultation").length,
    dropped:  patients.filter(p=>p.funnelStatus?.startsWith("dropped")).length,
    revenue:  patients.reduce((s,p)=>{
      const costs=SURGERY_COSTS[p.modality]||SURGERY_COSTS.particular;
      const sc=p.modality!=="convenio"&&p.surgeryPrice?calcNetFull(Number(p.surgeryPrice),p.surgeryPayment,p.surgeryHasInvoice,costs.clinic,costs.anesthesia):null;
      const lc=p.lensPrice?calcNetLens(Number(p.lensPrice),p.lensPayment,p.lensHasInvoice):null;
      const sc2=p.eye2_surgeryPrice&&p.modality!=="convenio"?calcNetFull(Number(p.eye2_surgeryPrice),p.eye2_surgeryPayment||p.surgeryPayment,p.eye2_surgeryHasInvoice||false,costs.clinic,costs.anesthesia):null;
      const lc2=p.eye2_lensPrice?calcNetLens(Number(p.eye2_lensPrice),p.eye2_lensPayment||p.lensPayment,p.eye2_lensHasInvoice||false):null;
      return s+(sc?.net||0)+(lc?.net||0)+(sc2?.net||0)+(lc2?.net||0);
    },0),
    waPending:patients.filter(p=>p.lensStatus==="arrived"&&p.funnelStatus!=="whatsapp_sent_f"&&p.funnelStatus!=="confirmed_f").length,
  };

  const NAV=[
    {id:"patients",icon:"👤",label:"Pacientes"},
    {id:"funnel",  icon:"📊",label:"Funil"},
    {id:"calendar",icon:"📅",label:"Agenda"},
    {id:"settings",icon:"🔬",label:"Configurações"},
    ...(isDoc?[
      {id:"audit",       icon:"🔍",label:"Auditoria"},
      {id:"financial",   icon:"💰",label:"Financeiro"},
      {id:"profile",     icon:"⚙️",label:"Meu Perfil"},
    ]:[
      {id:"commissions", icon:"💜",label:"Minhas Comissões"},
    ]),
  ];

  if(screen==="register")return <RegisterScreen onBack={()=>setScreen("login")} onCreated={s=>{setSession(s);setTab("patients");setScreen("login");}}/>;
  if(!session)return <LoginScreen onLogin={s=>{setSession(s);setTab("patients");}} onRegister={()=>setScreen("register")}/>;;

  const doctorName=isDoc?session.name:ACCOUNTS[aid].doctor.name;

  return(
    <>
      <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet"/>
      <style>{`*{box-sizing:border-box;margin:0;padding:0}body{background:${C.navy};font-family:'DM Sans',sans-serif;color:${C.white}}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:${C.border};border-radius:3px}input[type=date]::-webkit-calendar-picker-indicator{filter:invert(1) opacity(.4)}select option{background:${C.navyLight}}`}</style>

      <div style={{minHeight:"100vh",background:`radial-gradient(ellipse at top left,#0D2440 0%,${C.navy} 60%)`}}>

        {/* Sidebar */}
        <div style={{position:"fixed",left:0,top:0,bottom:0,width:220,background:C.navyLight,borderRight:`1px solid ${C.border}`,display:"flex",flexDirection:"column",zIndex:100}}>
          <div style={{padding:"20px 18px",borderBottom:`1px solid ${C.border}`}}>
            <div style={{color:C.teal,fontSize:20,fontFamily:"'Syne',sans-serif",fontWeight:800}}>👁 LensFlow</div>
            <div style={{color:C.muted,fontSize:10,marginTop:2,letterSpacing:.5}}>GESTÃO DE LENTES IOL</div>
          </div>
          <div style={{padding:"12px 14px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:36,height:36,borderRadius:"50%",background:isDoc?`linear-gradient(135deg,${C.teal},#0090FF)`:`linear-gradient(135deg,${C.purple},#C06FFF)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{isDoc?"👨‍⚕️":"👩‍💼"}</div>
            <div style={{minWidth:0}}>
              <div style={{color:C.white,fontWeight:700,fontSize:13,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{session.name}</div>
              <div style={{color:isDoc?C.teal:C.purple,fontSize:11,fontWeight:700}}>{isDoc?"Médico":"Atendente"}</div>
            </div>
          </div>
          <nav style={{flex:1,padding:"10px 8px"}}>
            {NAV.map(n=>(
              <button key={n.id} onClick={()=>setTab(n.id)} style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"10px 12px",borderRadius:10,border:"none",background:tab===n.id?"rgba(0,201,177,.12)":"transparent",color:tab===n.id?C.teal:C.muted,fontWeight:tab===n.id?700:500,fontSize:14,cursor:"pointer",marginBottom:3,textAlign:"left"}}>
                <span>{n.icon}</span>{n.label}
                {tab===n.id&&<span style={{marginLeft:"auto",width:3,height:14,background:C.teal,borderRadius:2}}/>}
              </button>
            ))}
          </nav>
          {!isDoc&&(
            <div style={{padding:"10px 12px",margin:"0 8px 8px",background:"rgba(124,111,255,.08)",border:`1px solid rgba(124,111,255,.2)`,borderRadius:10,fontSize:11}}>
              <div style={{color:C.purple,fontWeight:700,marginBottom:2}}>Modo Atendente</div>
              <div style={{color:C.muted}}>Financeiro visível só para o médico</div>
            </div>
          )}
          <div style={{padding:"10px 14px",borderTop:`1px solid ${C.border}`}}>
            <Btn variant="ghost" style={{width:"100%",justifyContent:"center",fontSize:12}} onClick={()=>{setSession(null);setTab("patients");}}>↩ Sair</Btn>
          </div>
        </div>

        {/* Main */}
        <div style={{marginLeft:220,minHeight:"100vh"}}>
          <div style={{padding:"16px 24px",borderBottom:`1px solid ${C.border}`,display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,background:"rgba(10,22,40,.92)",backdropFilter:"blur(10px)",zIndex:50}}>
            <div>
              <h1 style={{fontFamily:"'Syne',sans-serif",fontSize:20,fontWeight:800,color:C.white,margin:0}}>
                {tab==="patients"&&"Pacientes & Lentes"}{tab==="funnel"&&"Funil de Conversão"}{tab==="audit"&&"🔍 Auditoria"}{tab==="calendar"&&"Agenda Cirúrgica"}{tab==="financial"&&"Gestão Financeira"}{tab==="settings"&&"Configurações"}{tab==="profile"&&"Meu Perfil"}{tab==="commissions"&&"Minhas Comissões"}
              </h1>
              <div style={{color:C.muted,fontSize:12,marginTop:2}}>{new Date().toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long",year:"numeric"})}</div>
            </div>
            <div style={{display:"flex",gap:8}}>
              {tab==="patients"&&isDoc&&(
                <Btn style={{background:C.purple}} onClick={()=>setShowPreReg(true)}>⚡ Pré-cadastro</Btn>
              )}
              {tab==="patients"&&<Btn onClick={()=>{setEditPat(null);setShowForm(true);}}>+ Novo Paciente</Btn>}
            </div>
          </div>

          <div style={{padding:24}}>
            {tab==="patients"&&(
              <>
                <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:14,marginBottom:20}}>
                  {[
                    {l:"Total",          v:stats.total,    i:"👥",c:C.white},
                    {l:"Pré-cadastros",  v:stats.preReg,   i:"⚡",c:C.purple},
                    {l:"Lentes Chegaram",v:stats.arrived,  i:"📦",c:C.success},
                    {l:"Confirmados",    v:stats.confirmed,i:"🎉",c:C.teal},
                    isDoc?{l:"Receita Líquida",v:fmt(stats.revenue),i:"💎",c:C.gold}:{l:"WA Pendente",v:stats.waPending,i:"💬",c:"#25D366"},
                  ].map(s=>(
                    <div key={s.l} style={{background:C.card,borderRadius:12,padding:"16px 18px",border:`1px solid ${C.border}`}}>
                      <div style={{fontSize:20,marginBottom:5}}>{s.i}</div>
                      <div style={{color:s.c,fontWeight:800,fontSize:20,fontFamily:"'Syne',sans-serif"}}>{s.v}</div>
                      <div style={{color:C.muted,fontSize:12,marginTop:2}}>{s.l}</div>
                    </div>
                  ))}
                </div>
                {/* Search + filters */}
                <div style={{marginBottom:16}}>
                  <div style={{display:"flex",gap:10,alignItems:"center",marginBottom:10,flexWrap:"wrap"}}>
                    <Input value={search} onChange={e=>setSearch(e.target.value)} placeholder="🔍  Buscar por nome ou lente..." style={{maxWidth:320,flex:1}}/>
                    <Sel value={filterLens} onChange={e=>setFilterLens(e.target.value)} style={{maxWidth:220}}>
                      <option value="all">Todas as lentes</option>
                      {[...new Set(patients.map(p=>p.lens).filter(Boolean))].map(l=><option key={l} value={l}>{l}</option>)}
                    </Sel>
                  </div>
                  {/* Status chips */}
                  <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
                    {[
                      {id:"all",          label:"Todos",              count:patients.length},
                      {id:"pre_reg",      label:"⚡ Pré-cadastro",    count:stats.preReg},
                      {id:"waiting",      label:"🤔 Aguardando",      count:patients.filter(p=>p.funnelStatus==="waiting_decision").length},
                      {id:"wa_pending",   label:"💬 WA Pendente",     count:stats.waPending},
                      {id:"arrived",      label:"📦 Lente Chegou",    count:stats.arrived},
                      {id:"ordered",      label:"🔄 Pedido Feito",    count:patients.filter(p=>p.lensStatus==="ordered").length},
                      {id:"confirmed",    label:"🏆 Realizadas",      count:stats.confirmed},
                      {id:"dropped",      label:"💸 Desistiram",      count:stats.dropped},
                    ].map(f=>(
                      <button key={f.id} onClick={()=>setFilterStatus(f.id)} style={{padding:"5px 12px",borderRadius:20,border:"none",background:filterStatus===f.id?C.teal:"rgba(255,255,255,.06)",color:filterStatus===f.id?C.navy:C.muted,fontWeight:filterStatus===f.id?700:500,fontSize:12,cursor:"pointer",display:"flex",alignItems:"center",gap:5}}>
                        {f.label}
                        <span style={{background:filterStatus===f.id?"rgba(0,0,0,.15)":"rgba(255,255,255,.1)",borderRadius:10,padding:"1px 6px",fontSize:11}}>{f.count}</span>
                      </button>
                    ))}
                  </div>
                </div>
                <div style={{display:"grid",gap:12}}>
                  {filtered.map(p=>{
                    const costs = SURGERY_COSTS[p.modality]||SURGERY_COSTS.particular;
                    const surgCal = p.modality!=="convenio"&&p.surgeryPrice
                      ? calcNetFull(Number(p.surgeryPrice),p.surgeryPayment,p.surgeryHasInvoice,costs.clinic,costs.anesthesia) : null;
                    const lensCal = p.lensPrice
                      ? calcNetLens(Number(p.lensPrice),p.lensPayment,p.lensHasInvoice) : null;
                    const totalNet = (surgCal?.net||0)+(lensCal?.net||0);
                    return(
                      <div key={p.id} style={{background:C.card,border:`1px solid ${C.border}`,borderRadius:14,padding:18,display:"grid",gridTemplateColumns:"1fr auto",gap:14,alignItems:"start"}}>
                        <div>
                          <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap",marginBottom:8}}>
                            <span style={{color:C.white,fontWeight:700,fontSize:15}}>{p.name}</span>
                            {p.isPreRegistration&&<Badge type="pre_registration"/>}
                            {p.modality&&<Badge type={p.modality}/>}
                            <Badge type={p.funnelStatus||"left_consultation"}/>
                            {p.lensStatus&&!p.isPreRegistration&&<Badge type={p.lensStatus}/>}
                          </div>
                          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(165px,1fr))",gap:"5px 14px",fontSize:13}}>
                            {[
                              p.eye&&{i:"👁",v:p.eye,c:C.white},
                              p.lens&&{i:"🔬",v:p.lens},
                              {i:"📅",v:p.surgeryDate?new Date(p.surgeryDate+"T12:00:00").toLocaleDateString("pt-BR"):"—"},
                              {i:"📱",v:p.phone},
                              p.modality==="convenio"&&p.convenioName&&{i:"📋",v:p.convenioName,c:"#34D399"},
                              surgCal&&isDoc&&{i:"🏥",v:`Cirurgia: ${fmt(surgCal.net)}`,c:"#60A5FA"},
                              lensCal&&isDoc&&{i:"🔬",v:`Lente: ${fmt(lensCal.net)}`,c:C.teal},
                              (surgCal||lensCal)&&isDoc&&{i:"💰",v:`Total líq.: ${fmt(totalNet)}`,c:C.gold},
                              p.toricIncision&&{i:"📐",v:`Incisão 1º: ${p.toricIncision}`,c:C.gold},
                              p.toricAxis&&{i:"🎯",v:`Eixo 1º: ${p.toricAxis}`,c:C.gold},
                              p.eye2_surgeryDate&&{i:"📅",v:`2º olho: ${new Date(p.eye2_surgeryDate+"T12:00:00").toLocaleDateString("pt-BR")}`,c:C.purple},
                              p.eye2_isToric&&p.eye2_toricAxis&&{i:"🎯",v:`Eixo 2º: ${p.eye2_toricAxis}`,c:C.gold},
                              p.notes&&{i:"📝",v:p.notes},
                              {i:"🧑‍💼",v:`por ${p.createdBy||"—"}`},
                            ].filter(Boolean).map((item,idx)=>(
                              <div key={idx} style={{color:item.c||C.muted}}><span style={{marginRight:4}}>{item.i}</span>{item.v}</div>
                            ))}
                          </div>
                        </div>
                        <div style={{display:"flex",flexDirection:"column",gap:7,alignItems:"flex-end"}}>
                          {p.lensStatus==="arrived"&&!["whatsapp_sent_f","confirmed_f","payment_done","surgery_done","eye2_waiting","eye2_ordered","eye2_arrived","eye2_whatsapp","eye2_confirmed","eye2_payment","eye2_done"].includes(p.funnelStatus)&&<Btn variant="whatsapp" onClick={()=>setWaPat(p)}>💬 WhatsApp</Btn>}
                          {p.funnelStatus==="left_consultation"&&<Btn variant="secondary" style={{fontSize:12,padding:"5px 10px"}} onClick={()=>updateFunnel(p.id,"attendant_registered")}>📝 Atendente Cadastrou</Btn>}
                          {p.funnelStatus==="attendant_registered"&&<Btn variant="secondary" style={{fontSize:12,padding:"5px 10px"}} onClick={()=>updateFunnel(p.id,"ordered_f")}>📦 Pedido Feito</Btn>}
                          {p.funnelStatus==="waiting_decision"&&<Btn style={{background:C.gold,color:C.navy,fontSize:12,padding:"5px 10px"}} onClick={()=>updateFunnel(p.id,"ordered_f")}>✅ Confirmou! Pedido Feito</Btn>}
                          {p.funnelStatus==="ordered_f"&&<Btn variant="secondary" style={{fontSize:12,padding:"5px 10px"}} onClick={()=>updateFunnel(p.id,"lens_arrived")}>✅ Lente Chegou</Btn>}
                          {p.funnelStatus==="lens_arrived"&&<Btn variant="secondary" style={{fontSize:12,padding:"5px 10px"}} onClick={()=>updateFunnel(p.id,"whatsapp_sent_f")}>💬 WA Enviado</Btn>}
                          {p.funnelStatus==="whatsapp_sent_f"&&<Btn style={{fontSize:12,padding:"5px 10px"}} onClick={()=>updateFunnel(p.id,"confirmed_f")}>🎉 Confirmar</Btn>}
                          {p.funnelStatus==="confirmed_f"&&<Btn style={{background:"#34D399",color:C.navy,fontSize:12,padding:"5px 10px"}} onClick={()=>updateFunnel(p.id,"payment_done")}>💳 Pagamento Realizado</Btn>}
                          {p.funnelStatus==="payment_done"&&<Btn style={{background:C.teal,color:C.navy,fontSize:12,padding:"5px 10px"}} onClick={()=>updateFunnel(p.id,"surgery_done")}>🏆 Cirurgia Realizada</Btn>}
                          {/* 2nd eye — only show if bilateral */}
                          {p.funnelStatus==="surgery_done"&&p.eye==="AO"&&(
                            <Btn style={{background:C.purple,color:"#fff",fontSize:12,padding:"5px 10px"}} onClick={()=>setSecondEye(p)}>👁 Iniciar 2º Olho</Btn>
                          )}
                          {/* 2nd eye progression */}
                          {p.funnelStatus==="eye2_waiting"&&<Btn variant="whatsapp" style={{fontSize:12,padding:"5px 10px"}} onClick={()=>{setWaPat(p);updateFunnel(p.id,"eye2_whatsapp");}}>💬 WA 2º Olho</Btn>}
                          {p.funnelStatus==="eye2_ordered"&&<Btn variant="secondary" style={{fontSize:12,padding:"5px 10px"}} onClick={()=>updateFunnel(p.id,"eye2_arrived")}>✅ Lente 2º Olho Chegou</Btn>}
                          {p.funnelStatus==="eye2_arrived"&&<Btn variant="whatsapp" style={{fontSize:12,padding:"5px 10px"}} onClick={()=>setWaPat(p)}>💬 WA 2º Olho</Btn>}
                          {p.funnelStatus==="eye2_whatsapp"&&<Btn style={{fontSize:12,padding:"5px 10px"}} onClick={()=>updateFunnel(p.id,"eye2_confirmed")}>🎉 2º Olho Confirmado</Btn>}
                          {p.funnelStatus==="eye2_confirmed"&&<Btn style={{background:"#34D399",color:C.navy,fontSize:12,padding:"5px 10px"}} onClick={()=>updateFunnel(p.id,"eye2_payment")}>💳 Pagamento 2º Olho</Btn>}
                          {p.funnelStatus==="eye2_payment"&&<Btn style={{background:C.teal,color:C.navy,fontSize:12,padding:"5px 10px"}} onClick={()=>updateFunnel(p.id,"eye2_done")}>🏆 2º Olho Realizado</Btn>}
                          {(() => {
                            const doneStatuses = ["confirmed_f","payment_done","surgery_done","eye2_waiting","eye2_ordered","eye2_arrived","eye2_whatsapp","eye2_confirmed","eye2_payment","eye2_done"];
                            const isDropped = p.funnelStatus?.startsWith("dropped");
                            const isDone = doneStatuses.includes(p.funnelStatus);
                            const isWaiting = p.funnelStatus==="waiting_decision";
                            if(isDropped||isDone) return null;
                            if(isWaiting) return <Btn variant="ghost" style={{fontSize:12,padding:"5px 10px",color:"#F87171"}} onClick={()=>setDropModal(p)}>💸 Desistiu</Btn>;
                            return(
                              <>
                                <Btn variant="ghost" style={{fontSize:12,padding:"5px 10px",color:C.gold}} onClick={()=>setDropModal(p)}>📋 Situação</Btn>
                                <Btn variant="ghost" style={{fontSize:12,padding:"5px 10px",color:"#F87171"}} onClick={()=>setDropModal(p)}>💸 Desistiu</Btn>
                              </>
                            );
                          })()}
                          <Btn variant="secondary" onClick={()=>{setEditPat(p);setShowForm(true);}}>✏️ Editar</Btn>
                          <Btn variant="ghost" onClick={()=>delPat(p.id)} style={{color:C.danger}}>🗑</Btn>
                        </div>
                      </div>
                    );
                  })}
                  {filtered.length===0&&(
                    <div style={{textAlign:"center",color:C.muted,padding:40}}>
                      <div style={{fontSize:32,marginBottom:8}}>🔍</div>
                      <div style={{marginBottom:12}}>Nenhum paciente encontrado.</div>
                      {(filterStatus!=="all"||filterLens!=="all"||search)&&(
                        <Btn variant="ghost" onClick={()=>{setFilterStatus("all");setFilterLens("all");setSearch("");}}>Limpar filtros</Btn>
                      )}
                    </div>
                  )}
                </div>
              </>
            )}
            {tab==="funnel"      &&<FunnelView patients={patients}/>}
            {tab==="audit"       &&isDoc&&<AuditView patients={patients}/>}
            {tab==="calendar"    &&<CalendarView patients={patients}/>}
            {tab==="financial"   &&isDoc&&<FinancialView patients={patients}/>}
            {tab==="commissions" &&!isDoc&&<AttendantCommissionsView patients={patients} attendantName={session.name}/>}
            {tab==="settings"    &&<SettingsView lenses={lenses} setLenses={setL} suppliers={suppliers} setSuppliers={setS}/>}
            {tab==="profile"     &&isDoc&&<ProfileView session={session} onUpdateProfile={updProf}/>}
          </div>
        </div>
      </div>

      {(showForm||editPat)&&<Modal title={editPat?"Editar Paciente":"Novo Paciente"} onClose={()=>{setShowForm(false);setEditPat(null);}}><PatientForm initial={editPat} onSave={savePat} onClose={()=>{setShowForm(false);setEditPat(null);}} currentUser={session} lenses={lenses}/></Modal>}
      {showPreReg&&<Modal title="⚡ Pré-cadastro Rápido" onClose={()=>setShowPreReg(false)}><PreRegistrationForm onSave={savePreReg} onClose={()=>setShowPreReg(false)} currentUser={session}/></Modal>}
      {dropModal&&<DropModal patient={dropModal} onSave={(fs,dr)=>saveDrop(dropModal.id,fs,dr)} onClose={()=>setDropModal(null)}/>}
      {secondEye&&<SecondEyeModal patient={secondEye} onSave={(data)=>saveSecondEye(secondEye.id,data)} onClose={()=>setSecondEye(null)}/>}
      {waPat&&<WAModal patient={waPat} doctorName={doctorName} onClose={()=>setWaPat(null)} onSent={()=>markWA(waPat.id)}/>}
      {toast&&<div style={{position:"fixed",bottom:20,right:20,background:toast.type==="success"?C.success:C.gold,color:"#fff",padding:"10px 18px",borderRadius:10,fontWeight:700,fontSize:13,zIndex:9999,boxShadow:"0 8px 24px rgba(0,0,0,.4)",animation:"sI .25s ease"}}>{toast.msg}</div>}
      <style>{`@keyframes sI{from{transform:translateY(14px);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>
    </>
  );
}
