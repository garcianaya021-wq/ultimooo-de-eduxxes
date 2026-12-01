/* EducSex PRO · HTML/CSS/JS + Supabase Auth + PostgreSQL */
const SUPABASE_URL = String(window.EDUCSEX_SUPABASE_URL || "").trim();
const SUPABASE_ANON_KEY = String(window.EDUCSEX_SUPABASE_ANON_KEY || "").trim();
const validSupabaseUrl = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(SUPABASE_URL);
const validSupabaseKey = SUPABASE_ANON_KEY.length > 30 && !/TU-PROYECTO|TU-ANON|PEGA-AQUI|CAMBIAR/i.test(SUPABASE_ANON_KEY);
const hasSupabaseConfig = Boolean(validSupabaseUrl && validSupabaseKey && window.supabase?.createClient);
let db = null;
let supabaseInitError = "";
if (hasSupabaseConfig) {
  try { db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true } }); }
  catch (err) { supabaseInitError = err.message || "No se pudo inicializar Supabase."; }
} else {
  supabaseInitError = !window.supabase?.createClient
    ? "No se cargó la librería de Supabase. Comprueba tu conexión a internet y que el CDN de supabase-js no esté bloqueado."
    : "Falta configurar una URL y una clave pública reales de Supabase en js/supabase-config.js.";
}

const viewTitles = {
 home:"Inicio",guide:"Guía integral ampliada",profile:"Mi perfil",about:"Acerca de EducSex",integral:"Educación sexual integral",body:"Anatomía y pubertad",
 reproductive:"Salud reproductiva",methods:"Métodos anticonceptivos",its:"ITS y prevención",pregnancy:"Embarazo adolescente",
 rights:"Derechos sexuales",consent:"Consentimiento y relaciones",violence:"Prevención de violencia",emotional:"Salud emocional",
 lifeplan:"Proyecto de vida",myths:"Mitos y realidades",quiz:"Evaluaciones",statistics:"Estadísticas locales",centers:"Centros de atención",
orientation:"Orientación anónima",survey:"Encuesta educativa",admin:"Centro de administración",
 manageContent:"Gestionar contenidos",manageCenters:"Gestionar centros",manageStats:"Gestionar estadísticas",
 manageInbox:"Bandeja de orientación",manageSurveys:"Respuestas de encuestas",manageSite:"Editor general de la página",manageFaq:"Preguntas del chat",manageUsers:"Usuarios y cuentas",manageAudit:"Registro de actividad"
};
const moduleCards = [
 ["guide","bi-journal-richtext","Guía integral ampliada","Explicaciones, herramientas prácticas y rutas de apoyo."],
 ["integral","bi-book-half","Educación sexual integral","Dimensiones, objetivos, derechos y habilidades."],
 ["body","bi-person-bounding-box","Anatomía y pubertad","Cambios físicos, emocionales e higiene."],
 ["reproductive","bi-heart-pulse","Salud sexual y reproductiva","Autocuidado, servicios y prevención."],
 ["methods","bi-shield-plus","Métodos anticonceptivos","Tipos, funcionamiento y consideraciones."],
 ["its","bi-virus","ITS y prevención","Transmisión, detección, vacunas y tratamiento."],
 ["pregnancy","bi-calendar-heart","Embarazo adolescente","Factores, prevención y acompañamiento."],
 ["rights","bi-shield-check","Derechos sexuales","Autonomía, privacidad e igualdad."],
 ["consent","bi-hand-thumbs-up","Consentimiento y relaciones","Límites, respeto y comunicación."],
 ["violence","bi-shield-exclamation","Prevención de violencia","Señales de alerta y redes de apoyo."],
 ["emotional","bi-emoji-smile","Salud emocional","Autocuidado y bienestar."],
 ["lifeplan","bi-signpost-split","Proyecto de vida","Metas y toma de decisiones."],
 ["myths","bi-lightbulb","Mitos y realidades","Aprende a distinguir creencias de información."],
 ["quiz","bi-ui-checks","Evaluaciones","Cuestionario y retroalimentación."],
 ["statistics","bi-bar-chart-line","Estadísticas locales","Datos municipales 2020 y 2023."],
 ["centers","bi-geo-alt","Centros de atención","Directorio de servicios verificados."],
 ["orientation","bi-chat-square-heart","Orientación anónima","Envía una pregunta sin identificarte."],
 ["survey","bi-clipboard-data","Encuesta educativa","Participa en la mejora del programa."]
];
const myths = [
 ["La educación sexual integral solo habla de reproducción.","MITO","Incluye cuerpo, emociones, relaciones, derechos, igualdad, consentimiento, prevención y bienestar."],
 ["El preservativo ayuda a reducir el riesgo de muchas ITS.","REALIDAD","El uso correcto y constante del preservativo reduce el riesgo de muchas infecciones y ayuda a prevenir embarazos."],
 ["Todas las personas viven la pubertad al mismo tiempo.","MITO","El desarrollo presenta variaciones individuales. No todas las personas cambian al mismo ritmo."],
 ["El consentimiento debe ser libre y puede retirarse.","REALIDAD","Debe existir sin presión ni coerción y puede retirarse en cualquier momento."],
 ["Si no hay síntomas, no puede existir una ITS.","MITO","Algunas infecciones pueden no presentar síntomas; las pruebas y la valoración profesional son importantes."],
 ["Pedir orientación en salud es una forma de autocuidado.","REALIDAD","Buscar información y atención profesional es una decisión responsable."],
 ["Todos los métodos anticonceptivos protegen contra ITS.","MITO","El preservativo ayuda a reducir el riesgo de ITS; otros métodos pueden prevenir embarazos, pero no protegen frente a infecciones."],
 ["El silencio equivale a consentimiento.","MITO","El consentimiento requiere una decisión afirmativa, libre e informada; no debe suponerse."],
 ["Una relación saludable respeta los límites personales.","REALIDAD","El respeto, la comunicación y la libertad son elementos fundamentales de un vínculo sano."],
 ["La anticoncepción de emergencia sustituye un método regular.","MITO","Se utiliza en situaciones de emergencia y no sustituye un método anticonceptivo regular."],
 ["Las personas adolescentes tienen derecho a recibir información de salud.","REALIDAD","La orientación debe ser respetuosa, adecuada y conforme a los derechos y normas aplicables."],
 ["Un embarazo adolescente tiene las mismas consecuencias para todas las personas.","MITO","Las experiencias y necesidades varían según condiciones de salud, apoyo, educación y contexto social."],
 ["La prevención del embarazo es responsabilidad exclusiva de las mujeres.","MITO","La prevención es compartida. Los hombres también deben informarse, usar preservativo, participar en acuerdos y respetar las decisiones de la otra persona."],
 ["La vasectomía provoca impotencia o elimina la masculinidad.","MITO","La vasectomía bloquea el paso de espermatozoides; no elimina la testosterona ni impide la erección o el deseo sexual."],
 ["El DIU o el implante pueden ser opciones para adolescentes.","REALIDAD","La edad por sí sola no impide valorar estos métodos. El personal de salud explica beneficios, duración, efectos y elegibilidad individual."],
 ["La anticoncepción de emergencia es lo mismo que un aborto.","MITO","Las píldoras de emergencia retrasan o evitan la ovulación; el DIU de cobre evita la fecundación. No interrumpen un embarazo establecido."],
 ["La pastilla anticonceptiva protege contra el VIH.","MITO","Las pastillas previenen embarazos, pero no protegen contra ITS ni VIH. El preservativo reduce el riesgo de muchas infecciones."],
 ["Se puede usar un condón nuevo en cada relación sexual.","REALIDAD","Debe utilizarse uno nuevo en cada acto sexual y desde el inicio hasta el final del contacto genital."],
 ["Si una persona tiene pareja estable ya no necesita hablar de ITS.","MITO","Hablar de pruebas, antecedentes y acuerdos de prevención es importante en cualquier relación. Algunas ITS no presentan síntomas."],
 ["Los hombres pueden acudir a orientación de salud sexual.","REALIDAD","La información, prevención de ITS, pruebas, vacunación y consejería son importantes para todos los géneros."],
 ["El implante anticonceptivo causa infertilidad permanente.","MITO","Es un método reversible. Tras retirarlo, la fertilidad suele regresar; el tiempo puede variar entre personas."],
 ["La menstruación siempre llega exactamente cada 28 días.","MITO","La duración del ciclo puede variar. Un calendario ayuda a observar patrones, pero no debe utilizarse como única protección anticonceptiva."],
 ["Hablar sobre consentimiento arruina una relación.","MITO","La comunicación sobre límites, deseos y acuerdos fortalece el respeto y permite que todas las personas decidan libremente."]
];
const questions = [
 ["¿Qué incluye la educación sexual integral?",["Únicamente reproducción","Cuerpo, emociones, derechos y prevención","Solo métodos anticonceptivos"],1,"La educación integral aborda varias dimensiones de la vida y el bienestar."],
 ["¿Todas las personas atraviesan la pubertad al mismo ritmo?",["Sí, exactamente igual","No, existen ritmos diferentes","Solo depende de la alimentación"],1,"El desarrollo presenta variaciones individuales."],
 ["¿Qué método ayuda también a reducir el riesgo de muchas ITS?",["Preservativo","Píldora anticonceptiva","Implante"],0,"El preservativo reduce el riesgo de muchas ITS cuando se utiliza correctamente."],
 ["¿Qué debe caracterizar al consentimiento?",["Presión","Silencio","Libertad y posibilidad de retirarlo"],2,"El consentimiento debe ser libre, informado y puede retirarse."],
 ["¿Qué debe hacerse ante dudas sobre anticoncepción?",["Automedicarse","Consultar personal de salud","Seguir rumores"],1,"El personal de salud puede ofrecer orientación individualizada."],
 ["¿La ausencia de síntomas descarta una ITS?",["Sí","No necesariamente","Siempre"],1,"Algunas ITS pueden no presentar síntomas."],
 ["¿Cuál es una señal de relación saludable?",["Control permanente","Respeto y comunicación","Aislamiento"],1,"El respeto, la confianza y la comunicación son fundamentales."],
 ["¿Qué hacer ante una situación de violencia?",["Aislarse","Buscar apoyo y protección","Culparse"],1,"Es importante buscar un lugar seguro y apoyo confiable."],
 ["¿Para qué sirve un proyecto de vida?",["Orientar metas y decisiones","Evitar cambiar de opinión","Cumplir metas ajenas"],0,"Ayuda a definir metas y acciones personales."],
 ["¿Esta plataforma sustituye una consulta médica?",["Sí","Solo algunas veces","No, ofrece información educativa"],2,"EducSex no diagnostica ni sustituye atención profesional."],
 ["¿Qué significa que un método anticonceptivo sea reversible?",["Que no necesita orientación","Que puede dejarse o retirarse y la fertilidad puede recuperarse","Que protege contra todas las ITS"],1,"La reversibilidad y los tiempos dependen del método y deben explicarse por personal de salud."],
 ["¿Qué dato debe acompañar una estadística para interpretarla?",["Solo un número","Fuente, año, territorio y definición del indicador","Una imagen decorativa"],1,"La fuente, periodo, territorio y definición permiten interpretar correctamente una cifra."]
];
let currentUser=null, currentView="home", viewHistory=[], quizIndex=0, quizAnswers={}, statsCharts=[];
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2800)}
function openAccess(mode="login"){ $("coverScreen").classList.add("hidden");$("appShell").classList.add("hidden");$("accessScreen").classList.remove("hidden");switchAccess(mode)}
// Comenzar siempre abre la plataforma sin reutilizar una sesión anterior.
async function beginEducSex(){
  if(db){ try{ await db.auth.signOut({scope:"local"}); }catch(err){ console.warn("No se pudo limpiar la sesión local:",err); } }
  currentUser=null; viewHistory=[];
  ["loginForm","adminLoginForm","registerForm","recoverForm"].forEach(id=>$(id)?.reset());
  ["loginMessage","adminLoginMessage","registerMessage","recoverMessage"].forEach(id=>showAuthMessage(id,""));
  openAccess("login");
}
function backToCover(){$("accessScreen").classList.add("hidden");$("coverScreen").classList.remove("hidden")}
function switchAccess(mode){const activeForm=mode==="admin"?"adminLogin":mode;["login","adminLogin","register","recover"].forEach(x=>$(x+"Form")?.classList.toggle("hidden",x!==activeForm));$("tabLogin").classList.toggle("active",mode==="login");$("tabAdmin")?.classList.toggle("active",mode==="admin");$("tabRegister").classList.toggle("active",mode==="register");}
function togglePassword(id,btn){const el=$(id);el.type=el.type==="password"?"text":"password";btn.innerHTML=el.type==="password"?'<i class="bi bi-eye"></i>':'<i class="bi bi-eye-slash"></i>'}
function enterApp(profile){currentUser=profile;$("accessScreen").classList.add("hidden");$("coverScreen").classList.add("hidden");$("appShell").classList.remove("hidden");setUserUI();showView("home",false);loadUserHistory();if(profile?.role==="administrador")toast("Bienvenido/a. Estás en el inicio; abre Centro de administración cuando quieras gestionar el sitio.")}
function setUserUI(){const n=currentUser?.full_name||currentUser?.email||"Usuario";const role=currentUser?.role||"usuario";$("sidebarUserName").textContent=n;$("sidebarUserRole").textContent=role==="administrador"?"Administrador":"Estudiante";$("topUserName").textContent=n;document.querySelectorAll(".admin-only,.admin-label").forEach(el=>el.classList.toggle("hidden",role!=="administrador"));$("connectionState").innerHTML=db?'<i class="bi bi-cloud-check"></i> Base de datos configurada':'<i class="bi bi-cloud-slash"></i> Modo sin conexión';}
function friendlyAuthError(err){
  const m=String(err?.message||err||"Error desconocido");
  if(/Invalid login credentials/i.test(m))return "Correo o contraseña incorrectos. Verifica los datos o usa ‘¿Olvidaste tu contraseña?’";
  if(/Email not confirmed/i.test(m))return "Tu correo todavía no está confirmado. Abre el mensaje de confirmación que envió Supabase y después inicia sesión.";
  if(/User already registered|already been registered/i.test(m))return "Ese correo ya tiene una cuenta. Regresa a Iniciar sesión o recupera tu contraseña.";
  if(/Password should be at least/i.test(m))return "La contraseña no cumple la longitud mínima configurada en Supabase.";
  if(/Failed to fetch|NetworkError|fetch/i.test(m))return "No se pudo contactar con Supabase. Comprueba tu conexión, la URL del proyecto y que el proyecto no esté pausado.";
  if(/Invalid API key|apikey/i.test(m))return "La clave pública de Supabase no es válida. Copia la anon/publishable key del proyecto correcto.";
  if(/relation .* does not exist|Could not find the table/i.test(m))return "Faltan tablas de EducSex. Ejecuta database/esquema_supabase.sql en el SQL Editor de Supabase.";
  if(/permission denied|row-level security|violates row-level/i.test(m))return "Supabase bloqueó la operación por permisos. Vuelve a ejecutar el SQL de EducSex para configurar las políticas RLS.";
  return m;
}
function showAuthMessage(id,message,type="error") { const el=$(id); if(!el)return; el.textContent=message; el.dataset.kind=type; }
async function login(e){
  e.preventDefault();
  const email=$("loginEmail").value.trim().toLowerCase(),password=$("loginPassword").value;
  const btn=$("loginSubmit"); btn.disabled=true; btn.textContent="Verificando...";
  try{
    if(!db)throw new Error(supabaseInitError||"Supabase no está configurado.");
    const {data,error}=await db.auth.signInWithPassword({email,password});
    if(error)throw error;
    const {data:roleRow,error:roleError}=await db.from("profiles").select("role").eq("id",data.user.id).maybeSingle();
    if(roleError)throw roleError;
    if(roleRow?.role==="administrador"){
      await db.auth.signOut();
      throw new Error("Esta cuenta tiene permisos de administrador. Selecciona la pestaña Administrador para entrar.");
    }
    const ok=await loadProfile(data.user,"loginMessage");
    if(!ok)throw new Error("La autenticación fue correcta, pero no se pudo preparar tu perfil. Ejecuta el SQL actualizado y vuelve a intentarlo.");
    showAuthMessage("loginMessage","", "success");
  }catch(err){if(db)await db.auth.signOut().catch(()=>{});showAuthMessage("loginMessage",friendlyAuthError(err));}
  finally{btn.disabled=false;btn.innerHTML='Entrar a EducSex <i class="bi bi-arrow-right"></i>';}
}
async function loginAdministrator(e){
  e.preventDefault();
  const email=$("adminLoginEmail").value.trim().toLowerCase();
  const password=$("adminLoginPassword").value;
  const btn=$("adminLoginSubmit");
  btn.disabled=true;btn.textContent="Verificando permisos...";
  try{
    if(!db)throw new Error(supabaseInitError||"Supabase no está configurado.");
    const {data,error}=await db.auth.signInWithPassword({email,password});
    if(error)throw error;
    const {data:profile,error:profileError}=await db.from("profiles").select("*").eq("id",data.user.id).maybeSingle();
    if(profileError)throw profileError;
    if(!profile || profile.role!=="administrador"){
      await db.auth.signOut();
      throw new Error("El correo o la contraseña no corresponden a una cuenta administradora autorizada.");
    }
    enterApp({...profile,email:data.user.email});
    showAuthMessage("adminLoginMessage","Acceso administrativo autorizado.","success");
  }catch(err){if(db)await db.auth.signOut().catch(()=>{});showAuthMessage("adminLoginMessage",friendlyAuthError(err));}
  finally{btn.disabled=false;btn.innerHTML='Entrar al panel administrativo <i class="bi bi-shield-lock"></i>';}
}
async function register(e){
  e.preventDefault();
  const name=$("registerName").value.trim(),email=$("registerEmail").value.trim().toLowerCase();
  const password=$("registerPassword").value;
  if(password.length<8){showAuthMessage("registerMessage","La contraseña debe tener al menos 8 caracteres.");return;}
  if(password!==$("registerConfirm").value){showAuthMessage("registerMessage","Las contraseñas no coinciden.");return;}
  const btn=document.querySelector('#registerForm button[type="submit"],#registerForm button:not([type])');
  if(btn){btn.disabled=true;btn.textContent="Creando cuenta...";}
  try{
    if(!db)throw new Error(supabaseInitError||"Supabase no está configurado.");
    const {data,error}=await db.auth.signUp({email,password,options:{data:{full_name:name}}});
    if(error)throw error;
    if(data.user && Array.isArray(data.user.identities) && data.user.identities.length===0)throw new Error("Ese correo ya está registrado. Inicia sesión o recupera tu contraseña.");
    if(data.session){
      const ok=await loadProfile(data.user,"registerMessage");
      if(!ok)throw new Error("La cuenta se creó, pero no se pudo crear el perfil. Ejecuta el SQL actualizado; después inicia sesión con esta misma cuenta.");
      showAuthMessage("registerMessage","Cuenta creada correctamente. ¡Bienvenido/a a EducSex!","success");
    }else{
      showAuthMessage("registerMessage","La cuenta se registró. Supabase requiere confirmar el correo: revisa tu bandeja de entrada y spam, abre el enlace y después inicia sesión. Si no llega el correo, revisa Authentication → Providers → Email y la configuración SMTP.","success");
      $("registerForm").reset();
      setTimeout(()=>switchAccess("login"),6500);
    }
  }catch(err){showAuthMessage("registerMessage",friendlyAuthError(err));}
  finally{if(btn){btn.disabled=false;btn.innerHTML='Crear mi cuenta <i class="bi bi-person-plus"></i>';}}
}
async function recoverPassword(e){
  e.preventDefault();
  try{
    if(!db)throw new Error(supabaseInitError||"Supabase no está configurado.");
    const {error}=await db.auth.resetPasswordForEmail($("recoverEmail").value.trim().toLowerCase(),{redirectTo:location.origin+location.pathname});
    if(error)throw error;
    showAuthMessage("recoverMessage","Si el correo está registrado, recibirás instrucciones para restablecer la contraseña.","success");
  }catch(err){showAuthMessage("recoverMessage",friendlyAuthError(err));}
}
async function loadProfile(authUser,messageTarget="loginMessage"){
  if(!db||!authUser)return false;
  let profile={id:authUser.id,email:authUser.email,full_name:authUser.user_metadata?.full_name||authUser.email,role:"usuario"};
  let result=await db.from("profiles").select("*").eq("id",authUser.id).maybeSingle();
  if(result.error){console.error("Error leyendo perfil EducSex:",result.error);showAuthMessage(messageTarget,friendlyAuthError(result.error));return false;}
  if(!result.data){
    // Repara cuentas creadas antes de instalar el trigger o perfiles que no llegaron a crearse.
    const repaired=await db.rpc("ensure_educsex_profile");
    if(repaired.error){console.error("Error reparando perfil EducSex:",repaired.error);showAuthMessage(messageTarget,"Tu cuenta existe, pero falta su perfil en la base de datos. Ejecuta el SQL actualizado de EducSex. Detalle: "+friendlyAuthError(repaired.error));return false;}
    const row=Array.isArray(repaired.data)?repaired.data[0]:repaired.data;
    if(row)result.data=row;
  }
  if(!result.data){showAuthMessage(messageTarget,"No se encontró tu perfil. Ejecuta el SQL actualizado de EducSex y vuelve a iniciar sesión.");return false;}
  profile={...profile,...result.data};
  enterApp(profile);
  return true;
}
async function logout(){if(siteEditMode)exitSiteEditMode();if(db)await db.auth.signOut();currentUser=null;viewHistory=[];$("appShell").classList.add("hidden");$("accessScreen").classList.remove("hidden");switchAccess("login");toast("Sesión cerrada correctamente.")}

// EDITOR GENERAL: los textos editables se guardan como sobrescrituras en Supabase.
let siteEditMode=false;
let siteOverrideCache={};
let siteOriginalValues=new Map();
const SITE_EDITABLE_SELECTOR="#coverScreen h1,#coverScreen h2,#coverScreen p,#coverScreen small,#coverScreen span,#accessScreen h1,#accessScreen h2,#accessScreen p,#accessScreen small,#accessScreen span,#accessScreen label,.view label,.view h1,.view h2,.view h3,.view h4,.view p,.view li,.view small,.view b,.view strong,.view span,.view em,.view blockquote,.view figcaption";
function getSiteEditableNodes(){
  const nodes=[...document.querySelectorAll(SITE_EDITABLE_SELECTOR)];
  const counts=new Map();
  return nodes.filter(el=>{
    if((el.children.length>0 && !el.dataset.siteEditKey) || !el.textContent.trim())return false;
    if(el.closest("#view-manageSite,#view-admin,button,a,.faq-category-list,.faq-question-list,.ai-chat-messages,.ai-chat-compose,.toast,#homeModules,#centerList,#mythGrid,#profileHistory,#surveyResults,#contentAdminList,#centerAdminList,#statsAdminList,#inboxList,#anonymousFaqCategories,#anonymousFaqQuestions"))return false;
    const view=el.closest(".view");
    if(!view)return false;
    const index=counts.get(view.id)||0;counts.set(view.id,index+1);
    el.dataset.siteEditKey=`${view.id}::${index}`;
    return true;
  });
}
function applySiteOverridesToDom(){
  if(siteEditMode)return;
  getSiteEditableNodes().forEach(el=>{
    const value=siteOverrideCache[el.dataset.siteEditKey];
    if(typeof value==="string")el.textContent=value;
  });
}
async function loadSiteOverrides(){
  if(!db)return;
  const {data,error}=await db.from("site_content_overrides").select("content_key,content_text");
  if(error){console.warn("No se pudieron cargar los textos personalizados:",error.message);return;}
  siteOverrideCache={};
  (data||[]).forEach(row=>{siteOverrideCache[row.content_key]=row.content_text;});
  applySiteOverridesToDom();
}
function setSiteEditorMessage(message,kind=""){
  const el=$("siteEditorMessage");if(el){el.textContent=message;el.dataset.kind=kind;}
}
function toggleSiteEditMode(){
  if(!guardAdmin())return;
  if(siteEditMode){exitSiteEditMode();return;}
  if(!db){setSiteEditorMessage("Conecta Supabase y ejecuta database/actualizacion_roles_administrador.sql antes de guardar cambios.","error");return;}
  siteEditMode=true;siteOriginalValues.clear();
  const nodes=getSiteEditableNodes();
  nodes.forEach(el=>{
    siteOriginalValues.set(el.dataset.siteEditKey,el.textContent);
    el.contentEditable="true";el.spellcheck=true;el.classList.add("site-editable-active");
  });
  $("siteEditToolbar")?.classList.remove("hidden");
  const toggle=$("siteEditToggle");
  if(toggle)toggle.innerHTML='<i class="bi bi-pencil-slash"></i> Desactivar modo edición';
  $("siteSaveChanges").disabled=false;
  setSiteEditorMessage(`Modo edición activado. Puedes modificar ${nodes.length} textos en las diferentes secciones. Navega por el menú sin salir del modo edición.`, "success");
}
function exitSiteEditMode(){
  siteEditMode=false;
  document.querySelectorAll(".site-editable-active").forEach(el=>{el.contentEditable="false";el.classList.remove("site-editable-active");});
  $("siteEditToolbar")?.classList.add("hidden");
  const toggle=$("siteEditToggle");
  if(toggle)toggle.innerHTML='<i class="bi bi-pencil"></i> Activar modo edición';
  if($("siteSaveChanges"))$("siteSaveChanges").disabled=true;
  setSiteEditorMessage("Modo edición desactivado.");
}
async function saveSiteTextChanges(){
  if(!guardAdmin()||!db||!siteEditMode)return;
  const rows=[];
  getSiteEditableNodes().forEach(el=>{
    const key=el.dataset.siteEditKey;
    const value=el.textContent.trim();
    if(value!==siteOriginalValues.get(key)){
      rows.push({content_key:key,content_text:value,updated_by:currentUser.id,updated_at:new Date().toISOString()});
    }
  });
  if(!rows.length){setSiteEditorMessage("No hay cambios nuevos por guardar.","success");return;}
  const button=$("siteSaveChanges");if(button)button.disabled=true;
  setSiteEditorMessage("Guardando cambios en la base de datos...");
  const {error}=await db.from("site_content_overrides").upsert(rows,{onConflict:"content_key"});
  if(error){
    setSiteEditorMessage("No se pudieron guardar los cambios: "+friendlyAuthError(error),"error");
    if(button)button.disabled=false;
    return;
  }
  rows.forEach(row=>{siteOverrideCache[row.content_key]=row.content_text;siteOriginalValues.set(row.content_key,row.content_text);});
  setSiteEditorMessage(`${rows.length} cambio(s) guardado(s). Los usuarios verán el contenido actualizado al cargar la página.`, "success");
  if(button)button.disabled=false;
}
function restoreSiteTextChanges(){
  if(!siteEditMode)return;
  getSiteEditableNodes().forEach(el=>{
    const original=siteOriginalValues.get(el.dataset.siteEditKey);
    if(typeof original==="string")el.textContent=original;
  });
  setSiteEditorMessage("Se descartaron los cambios que todavía no habías guardado. Los cambios anteriores de la base de datos permanecen.");
}

function showView(name,push=true){if((name==="admin"||name.startsWith("manage"))&&!isAdmin()){toast("Esta sección es exclusiva del administrador.");name="home";}if(!viewTitles[name])name="home";if(push&&currentView!==name)viewHistory.push(currentView);currentView=name;document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));$("view-"+name).classList.add("active");document.querySelectorAll(".nav-link[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===name));$("pageCrumb").textContent=viewTitles[name];$("viewCounter").textContent="Ventana · "+viewTitles[name];$("sidebar").classList.remove("open");$("view-"+name).scrollTop=0;applySiteOverridesToDom();if(siteEditMode)getSiteEditableNodes().forEach(el=>{if(!el.isContentEditable){siteOriginalValues.set(el.dataset.siteEditKey,el.textContent);el.contentEditable="true";el.classList.add("site-editable-active");}});
if(name==="manageFaq")loadFaqAdmin();if(name==="statistics")renderStatsCharts();if(name==="myths")renderMyths();if(name==="quiz")startQuiz();if(name==="profile")renderProfile();if(name==="centers")loadCenters();if(name==="admin")loadAdmin();if(name==="manageContent")loadContentAdmin();if(name==="manageCenters")loadCenterAdmin();if(name==="manageStats")loadStatsAdmin();if(name==="manageInbox")loadInbox();if(name==="manageSurveys")loadSurveyResults();if(name==="manageUsers")loadAdminUsers();if(name==="manageAudit")loadAdminAudit();}
function goBack(){showView(viewHistory.pop()||"home",false)}function toggleSidebar(){$("sidebar").classList.toggle("open")}
document.querySelectorAll(".nav-link[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
function renderHome(){ $("homeModules").innerHTML=moduleCards.map(m=>`<button class="module-tile" onclick="showView('${m[0]}')"><span class="tile-icon"><i class="bi ${m[1]}"></i></span><span><b>${m[2]}</b><small>${m[3]}</small></span></button>`).join("")}
function renderMyths(){$("mythGrid").innerHTML=myths.map((m,i)=>`<article class="myth-card" onclick="this.classList.toggle('open')"><span class="myth-tag">${m[1]} · PRESIONA PARA DESCUBRIR</span><b>${m[0]}</b><div class="myth-answer"><p>${m[2]}</p></div></article>`).join("")}
function startQuiz(){quizIndex=0;quizAnswers={};drawQuiz()}
function drawQuiz(){const q=questions[quizIndex];$("quizProgressText").textContent=`Pregunta ${quizIndex+1} de ${questions.length}`;$("quizProgressBar").style.width=((quizIndex+1)/questions.length*100)+"%";$("quizQuestion").textContent=q[0];$("quizOptions").innerHTML=q[1].map((v,i)=>`<label class="quiz-option ${quizAnswers[quizIndex]===i?"selected":""}"><input type="radio" name="quizAnswer" ${quizAnswers[quizIndex]===i?"checked":""} onchange="quizAnswers[quizIndex]=${i};drawQuiz()"> ${v}</label>`).join("");$("quizPrev").disabled=quizIndex===0;$("quizNext").innerHTML=quizIndex===questions.length-1?'Finalizar <i class="bi bi-check2"></i>':'Siguiente <i class="bi bi-arrow-right"></i>'}
function quizPrevious(){if(quizIndex>0){quizIndex--;drawQuiz()}}
async function quizNext(){if(quizAnswers[quizIndex]===undefined){toast("Selecciona una respuesta para continuar.");return}if(quizIndex<questions.length-1){quizIndex++;drawQuiz();return}const correct=questions.filter((q,i)=>quizAnswers[i]===q[2]).length,score=Math.round(correct/questions.length*100);if(db&&currentUser){const {error}=await db.from("quiz_attempts").insert({user_id:currentUser.id,quiz_title:"Evaluación general EducSex",score,correct_count:correct,total_questions:questions.length,answers:questions.map((q,i)=>({question:q[0],selected:q[1][quizAnswers[i]],correct:q[1][q[2]],is_correct:quizAnswers[i]===q[2]}))});if(error)console.warn(error)}$("quizBox").innerHTML=`<div class="text-center"><span class="eyebrow">EVALUACIÓN TERMINADA</span><h2 style="font-size:42px;color:#08763f;margin:10px">${score}%</h2><p>${correct} respuestas correctas de ${questions.length}.</p><p>${score>=80?"¡Excelente trabajo!":score>=60?"Buen avance. Repasa los temas señalados.":"Te recomendamos volver a revisar los módulos y repetir la evaluación."}</p></div>${questions.map((q,i)=>`<div class="content-panel"><b>${i+1}. ${quizAnswers[i]===q[2]?"Respuesta correcta":"Conviene repasar"}</b><p>${q[3]}</p></div>`).join("")}<button class="btn-main" onclick="resetQuizUI()">Volver a intentar</button>`}
function resetQuizUI(){$("quizBox").innerHTML='<div class="quiz-head"><span class="pill">EDUCSEX · EVALUACIÓN GENERAL</span><span id="quizProgressText">Pregunta 1 de 12</span></div><div class="progress-line"><div id="quizProgressBar"></div></div><h2 id="quizQuestion"></h2><div id="quizOptions" class="quiz-options"></div><div class="quiz-actions"><button class="btn-outline" id="quizPrev" onclick="quizPrevious()" disabled>Anterior</button><button class="btn-main" id="quizNext" onclick="quizNext()">Siguiente</button></div>';startQuiz()}
function renderStatsCharts(){if(!window.Chart)return;statsCharts.forEach(c=>c.destroy());statsCharts=[];const p=$("statsPercentChart"),n=$("statsCountChart");if(!p||!n)return;statsCharts.push(new Chart(p,{type:"bar",data:{labels:["2020","2023"],datasets:[{label:"Porcentaje",data:[18.56,17.75],backgroundColor:["#e6a1bf","#0a8549"],borderRadius:7}]},options:{responsive:true,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true,max:25,ticks:{callback:v=>v+"%"}}}}}));statsCharts.push(new Chart(n,{type:"bar",data:{labels:["2020","2023"],datasets:[{label:"Nacimientos registrados",data:[424,402],backgroundColor:["#e6a1bf","#0a8549"],borderRadius:7}]},options:{responsive:true,plugins:{legend:{display:false}},scales:{y:{beginAtZero:true}}}}))}

// Biblioteca local de orientación: respuestas editoriales incluidas en EducSex.
// No utiliza servicios externos ni almacenamiento de conversaciones.
const EDUCSEX_FAQ = [{"category": "Conceptos básicos", "items": [{"question": "¿Qué es la educación sexual integral?", "keywords": ["educación sexual integral", "esi", "educacion sexual"], "answer": "La educación sexual integral es un proceso educativo que brinda información adecuada a la edad sobre el cuerpo, la pubertad, las relaciones, el consentimiento, la prevención de embarazos e infecciones de transmisión sexual, los derechos y el bienestar. No se limita a hablar de relaciones sexuales: también enseña autocuidado, respeto, igualdad, toma de decisiones y búsqueda de ayuda. Su objetivo es que cada persona pueda comprender su cuerpo, reconocer situaciones seguras o de riesgo y tomar decisiones informadas, libres de presión y violencia."}, {"question": "¿Qué significa salud sexual y reproductiva?", "keywords": ["salud sexual", "salud reproductiva"], "answer": "La salud sexual y reproductiva es el bienestar físico, emocional y social relacionado con la sexualidad y el sistema reproductivo. Incluye recibir información confiable, acceder a servicios de salud respetuosos, decidir si se desea tener hijos y cuándo, prevenir infecciones y embarazos no planeados, y vivir sin violencia ni discriminación. No significa solamente ausencia de enfermedades."}, {"question": "¿Qué son los derechos sexuales?", "keywords": ["derechos sexuales", "derechos reproductivos"], "answer": "Los derechos sexuales reconocen que las personas deben recibir información, decidir sobre su cuerpo, expresar su identidad sin violencia, vivir relaciones consensuadas, acceder a servicios de salud y proteger su privacidad. Se relacionan con la dignidad, igualdad y libertad. Ninguna persona debe ser obligada, amenazada o discriminada por sus decisiones o características."}, {"question": "¿La sexualidad es solamente tener relaciones?", "keywords": ["sexualidad", "sexo"], "answer": "No. La sexualidad forma parte de la vida e incluye el cuerpo, emociones, afectos, identidad, orientación, vínculos, intimidad, placer, reproducción, valores y derechos. Se vive de distintas maneras y cambia a lo largo de la vida. Nadie debe sentirse presionado a iniciar una relación o actividad para demostrar algo."}]}, {"category": "Anatomía y pubertad", "items": [{"question": "¿Qué es la pubertad?", "keywords": ["pubertad", "cambios del cuerpo"], "answer": "La pubertad es una etapa en la que las hormonas producen cambios físicos y emocionales que preparan al cuerpo para la vida adulta. Puede comenzar a distintas edades y no ocurre igual para todas las personas. Entre los cambios están el crecimiento, aparición de vello, cambios en la piel y el olor corporal, desarrollo de mamas, crecimiento de genitales, menstruación, eyaculaciones y variaciones emocionales. Si algo causa preocupación, personal de salud puede orientar."}, {"question": "¿Qué es la menstruación y cuánto dura?", "keywords": ["menstruacion", "periodo", "regla", "ciclo menstrual"], "answer": "La menstruación es el sangrado que ocurre cuando el revestimiento interno del útero se desprende porque no hubo embarazo. El ciclo se cuenta desde el primer día de un sangrado hasta el día anterior al siguiente. La duración y regularidad pueden variar, especialmente durante los primeros años. Conviene llevar un registro. Si el sangrado es muy abundante, hay dolor incapacitante, desmayo o cambios repentinos importantes, se recomienda valoración médica."}, {"question": "¿Qué es la ovulación?", "keywords": ["ovulacion", "ovular"], "answer": "La ovulación es la liberación de un óvulo desde un ovario. Suele ocurrir una vez por ciclo, aunque el momento cambia entre personas y entre ciclos. Los espermatozoides pueden permanecer vivos varios días en el aparato reproductor, por lo que puede existir posibilidad de embarazo por relaciones sin protección en los días previos a la ovulación y alrededor de ella. Los cálculos de calendario no son una forma totalmente confiable de evitar un embarazo."}, {"question": "¿Qué son los espermatozoides y dónde se producen?", "keywords": ["espermatozoides", "semen", "testiculos"], "answer": "Los espermatozoides son células reproductivas que se producen en los testículos. Se mezclan con líquidos de glándulas reproductivas para formar el semen, que sale por la uretra durante la eyaculación. La producción de espermatozoides comienza durante la pubertad y continúa de manera constante. La apariencia del semen por sí sola no permite saber si una persona es fértil ni descartar una infección."}, {"question": "¿Es normal que los cuerpos se desarrollen a ritmos diferentes?", "keywords": ["desarrollo diferente", "cuerpos diferentes", "normalidad"], "answer": "Sí. La edad de inicio y el ritmo de la pubertad varían. La estatura, forma corporal, desarrollo de mamas, voz, vello y cambios genitales no son iguales para todas las personas. Compararse puede generar preocupación innecesaria. Si la pubertad parece comenzar muy temprano, no inicia cuando se espera o hay dolor o síntomas preocupantes, se puede consultar a personal de salud."}]}, {"category": "Consentimiento y relaciones saludables", "items": [{"question": "¿Qué es el consentimiento?", "keywords": ["consentimiento", "decir si", "permiso"], "answer": "El consentimiento es una decisión libre, informada, específica y reversible para participar en una actividad. Debe expresarse sin presión, miedo, amenazas, manipulación ni intoxicación. Puede retirarse en cualquier momento. Aceptar un beso no significa aceptar otras actividades; estar en una relación tampoco significa dar permiso automáticamente. El silencio o no resistirse no equivalen a consentimiento."}, {"question": "¿Cómo sé si una relación es saludable?", "keywords": ["relacion saludable", "noviazgo", "relacion sana"], "answer": "Una relación saludable se basa en respeto, confianza, comunicación, igualdad y libertad. Cada persona conserva amistades, actividades y privacidad. Se pueden expresar desacuerdos sin insultos ni amenazas. No es saludable controlar el teléfono, exigir contraseñas, aislar, humillar, vigilar, presionar para enviar imágenes o imponer actividades íntimas. Si hay miedo o violencia, busca apoyo de una persona de confianza o un servicio especializado."}, {"question": "¿Qué son los límites personales?", "keywords": ["limites personales", "poner limites", "decir no"], "answer": "Los límites personales son decisiones sobre lo que cada quien acepta o no en su cuerpo, tiempo, emociones, privacidad y relaciones. Se pueden comunicar con frases claras como “no quiero”, “detente” o “no me siento cómodo/a”. Los límites merecen respeto y no necesitan justificarse. También es importante escuchar los límites de otras personas sin insistir ni castigar."}, {"question": "¿Qué hago si alguien me presiona para tener relaciones o enviar fotos?", "keywords": ["presion", "fotos intimas", "nudes", "chantaje"], "answer": "No tienes obligación de hacerlo, aunque sea tu pareja o alguien cercano. Puedes decir que no, dejar de responder y buscar apoyo de una persona adulta de confianza, orientación escolar o servicios especializados. Si alguien amenaza con difundir imágenes, conserva evidencia de las amenazas sin reenviar el material y pide ayuda; no negocies a solas con quien te chantajea. Si existe peligro inmediato, busca ayuda urgente."}]}, {"category": "Métodos anticonceptivos", "items": [{"question": "¿Qué métodos anticonceptivos existen?", "keywords": ["metodos anticonceptivos", "anticonceptivos", "evitar embarazo"], "answer": "Existen métodos de barrera, hormonales, intrauterinos, permanentes y de conocimiento de la fertilidad. Entre ellos están el preservativo externo e interno, pastillas, parche, anillo vaginal, inyección, implante, DIU hormonal y DIU de cobre. La elección depende de la salud, preferencias, acceso y orientación profesional. El preservativo es el método que también ayuda a reducir el riesgo de muchas ITS. Ningún método es perfecto y la eficacia depende del uso correcto."}, {"question": "¿Cómo funciona el preservativo externo?", "keywords": ["condon", "preservativo externo", "condon masculino"], "answer": "El preservativo externo es una funda que se coloca sobre el pene erecto antes de cualquier contacto genital. Se revisa la fecha y el empaque, se abre con cuidado, se pellizca la punta para dejar espacio y se desenrolla hasta la base. Se utiliza uno nuevo en cada relación y se sostiene la base al retirarlo. No se usan dos a la vez ni se combina con preservativo interno. Los lubricantes a base de agua o silicona suelen ser compatibles con látex; aceites pueden dañarlo."}, {"question": "¿Cómo funciona el preservativo interno?", "keywords": ["condon femenino", "preservativo interno"], "answer": "El preservativo interno es una funda flexible que se coloca dentro de la vagina antes del contacto sexual. Tiene un anillo interno que ayuda a mantenerlo en posición y uno externo que queda fuera. Debe seguirse el instructivo del empaque, comprobar que el pene entre dentro de la funda y no entre la funda y la pared vaginal. Es de un solo uso y no debe usarse al mismo tiempo que el preservativo externo porque la fricción puede desplazarlos o romperlos."}, {"question": "¿Qué es el implante anticonceptivo?", "keywords": ["implante", "implante subdermico"], "answer": "El implante es una o varias varillas pequeñas que personal capacitado coloca debajo de la piel del brazo. Libera una hormona que principalmente evita la ovulación y espesa el moco cervical. Es un método de larga duración y muy eficaz, pero puede modificar el sangrado menstrual. No protege contra ITS. La duración depende del producto y de las indicaciones vigentes, por lo que se debe confirmar con el servicio de salud y acudir para colocación y retiro."}, {"question": "¿Qué es el DIU de cobre?", "keywords": ["diu de cobre", "dispositivo intrauterino cobre"], "answer": "El DIU de cobre es un pequeño dispositivo que coloca personal de salud dentro del útero. El cobre dificulta la movilidad y función de los espermatozoides, evitando la fecundación. Es un método de larga duración, no contiene hormonas y no protege contra ITS. Puede aumentar el sangrado o los cólicos, sobre todo al inicio. La colocación, revisión y retiro deben realizarse en un servicio de salud."}, {"question": "¿Qué es el DIU hormonal?", "keywords": ["diu hormonal", "sistema intrauterino"], "answer": "El DIU hormonal libera una progestina dentro del útero. Espesa el moco cervical y adelgaza el revestimiento uterino; en algunas personas también reduce la ovulación. Puede disminuir el sangrado y los cólicos, aunque al principio puede haber manchado irregular. Lo coloca y retira personal capacitado. No protege contra ITS."}, {"question": "¿Cómo funcionan las pastillas anticonceptivas?", "keywords": ["pastillas anticonceptivas", "pildora", "píldora"], "answer": "Las pastillas anticonceptivas contienen hormonas que, según el tipo, evitan la ovulación y producen cambios en el moco cervical. Deben tomarse siguiendo el esquema indicado y las instrucciones del producto. Olvidos, vómitos, algunos medicamentos y ciertas condiciones de salud pueden afectar su uso. No protegen contra ITS. Es recomendable recibir orientación de personal de salud para elegir el tipo adecuado."}, {"question": "¿Qué es la inyección anticonceptiva?", "keywords": ["inyeccion anticonceptiva", "inyeccion"], "answer": "La inyección anticonceptiva contiene una hormona que evita principalmente la ovulación. Se aplica en intervalos definidos según el producto. Puede cambiar el patrón de sangrado y, en algunas personas, tardar un tiempo en recuperar la fertilidad después de suspenderla. No protege contra ITS. El calendario de aplicación y posibles efectos deben revisarse con personal de salud."}, {"question": "¿Qué es la anticoncepción de emergencia?", "keywords": ["pastilla del dia siguiente", "anticoncepcion de emergencia", "emergencia"], "answer": "La anticoncepción de emergencia puede reducir la posibilidad de embarazo después de una relación sin protección o una falla del método. Algunas pastillas funcionan mejor cuanto antes se toman; el DIU de cobre también puede ser una opción de emergencia cuando lo coloca personal capacitado. No es un método para uso regular y no interrumpe un embarazo ya establecido. La disponibilidad y el tiempo de uso dependen del método; busca orientación en una unidad de salud cuanto antes."}, {"question": "¿La vasectomía afecta la erección o el deseo sexual?", "keywords": ["vasectomia", "esterilizacion masculina"], "answer": "La vasectomía es un método permanente que bloquea los conductos por donde pasan los espermatozoides. No suele afectar la producción de testosterona, la erección, el deseo ni el orgasmo. Después del procedimiento se necesita usar otro método hasta que un análisis confirme que ya no hay espermatozoides en el semen. No protege contra ITS y debe considerarse como una decisión permanente."}, {"question": "¿La salpingoclasia es reversible?", "keywords": ["salpingoclasia", "ligadura de trompas", "esterilizacion femenina"], "answer": "La salpingoclasia o ligadura de trompas es un método permanente que bloquea o interrumpe las trompas de Falopio para evitar que óvulo y espermatozoide se encuentren. No suele modificar las hormonas ni la menstruación. La reversión no está garantizada y puede no ser posible, por eso debe considerarse permanente. No protege contra ITS."}, {"question": "¿Se pueden combinar métodos anticonceptivos?", "keywords": ["doble proteccion", "combinar metodos", "dos metodos"], "answer": "En muchas situaciones se puede combinar un método anticonceptivo eficaz para prevenir embarazo con un preservativo para reducir el riesgo de ITS. A esto se le suele llamar doble protección. No se deben usar dos preservativos a la vez. Antes de combinar métodos hormonales o dispositivos, consulta a personal de salud para evitar interacciones o usos incorrectos."}]}, {"category": "Infecciones de transmisión sexual", "items": [{"question": "¿Qué son las ITS?", "keywords": ["its", "infecciones de transmision sexual", "enfermedades sexuales"], "answer": "Las infecciones de transmisión sexual son infecciones que pueden transmitirse principalmente por contacto sexual vaginal, anal u oral, y algunas también por contacto con sangre o durante el embarazo y parto. Entre ellas están VIH, sífilis, gonorrea, clamidia, herpes, VPH y hepatitis B. Muchas pueden no causar síntomas, por lo que las pruebas y la prevención son importantes."}, {"question": "¿Cómo se pueden prevenir las ITS?", "keywords": ["prevenir its", "prevencion its", "evitar infecciones"], "answer": "La prevención incluye usar preservativos externos o internos de manera correcta y constante, realizarse pruebas según las prácticas y recomendaciones de salud, vacunarse contra VPH y hepatitis B cuando corresponda, no compartir agujas y buscar atención ante síntomas o posible exposición. Hablar con las parejas y recibir información confiable también ayuda. El preservativo reduce mucho el riesgo, pero no elimina todos los riesgos de infecciones transmitidas por contacto de piel."}, {"question": "¿El VIH se transmite por abrazar o compartir vasos?", "keywords": ["vih abrazo", "vih saliva", "compartir vasos", "transmision vih"], "answer": "No. El VIH no se transmite por abrazar, dar la mano, compartir vasos, cubiertos, baños, albercas, alimentos ni por mosquitos. Se transmite cuando ciertos fluidos corporales de una persona con VIH entran al organismo de otra, por ejemplo mediante relaciones sexuales sin protección, compartir agujas o durante embarazo, parto o lactancia sin tratamiento preventivo. El tratamiento eficaz puede lograr una carga viral indetectable y evitar la transmisión sexual."}, {"question": "¿Qué es una prueba de ITS y cuándo debo hacerla?", "keywords": ["prueba its", "pruebas vih", "analisis its"], "answer": "Las pruebas detectan una infección específica mediante sangre, orina o muestras de la zona correspondiente. El momento adecuado depende de la infección y del tiempo transcurrido desde la exposición, porque existe un periodo ventana en el que la prueba aún puede no detectarla. Personal de salud puede recomendar qué pruebas y cuándo repetirlas. No tener síntomas no descarta una ITS."}, {"question": "¿Qué hago si tengo ardor, secreción, llagas o dolor?", "keywords": ["ardor", "secrecion", "llagas", "sintomas its"], "answer": "No es posible identificar la causa solo por los síntomas: pueden deberse a distintas infecciones u otros problemas. Evita automedicarte o usar antibióticos sin indicación. Acude a una unidad de salud para valoración y pruebas; evita las relaciones sexuales o utiliza barrera hasta recibir orientación. Si hay dolor intenso, fiebre, embarazo posible o empeoramiento, busca atención pronta."}, {"question": "¿El VPH tiene vacuna?", "keywords": ["vph", "vacuna vph", "papiloma"], "answer": "Sí. Existen vacunas que protegen contra los tipos de virus del papiloma humano que causan la mayoría de los cánceres relacionados con VPH y algunas verrugas genitales, según la vacuna. La edad, esquema y disponibilidad dependen de las recomendaciones sanitarias vigentes. La vacuna previene nuevas infecciones, pero no trata una infección ya adquirida. Consulta el esquema aplicable en tu unidad de salud."}]}, {"category": "Embarazo y prevención", "items": [{"question": "¿Cómo ocurre un embarazo?", "keywords": ["como ocurre embarazo", "fecundacion", "quedar embarazada"], "answer": "Un embarazo puede comenzar cuando un espermatozoide fecunda un óvulo y el embrión se implanta en el útero. La posibilidad existe cuando semen o espermatozoides llegan a la vagina o entran en contacto con ella, incluso si no hubo eyaculación completa en algunos casos. Los métodos anticonceptivos reducen el riesgo. Si hubo una relación sin protección o falla del método, consulta pronto sobre anticoncepción de emergencia."}, {"question": "¿Cuándo debo hacerme una prueba de embarazo?", "keywords": ["prueba embarazo", "test embarazo", "retraso menstrual"], "answer": "Las pruebas detectan la hormona hCG. Muchas pruebas de orina son más confiables desde el primer día de retraso menstrual; si no sabes cuándo debía llegar la menstruación, una orientación común es realizarla al menos 21 días después de la relación sin protección. Sigue las instrucciones del producto. Si sale negativa pero continúa el retraso, repítela o consulta a personal de salud."}, {"question": "¿Qué hago si creo que puedo estar embarazada?", "keywords": ["creo embarazada", "posible embarazo", "embarazo no planeado"], "answer": "Primero realiza una prueba en el momento adecuado y busca orientación en una unidad de salud para confirmar el resultado y conocer opciones. Mereces recibir información sin juicios ni presiones. Si hay dolor abdominal intenso, desmayo o sangrado abundante, busca atención urgente. No tomes medicamentos ni remedios para intentar resolverlo por tu cuenta."}, {"question": "¿La primera relación sexual puede causar embarazo?", "keywords": ["primera vez", "primera relacion", "primera relación sexual"], "answer": "Sí. Puede ocurrir un embarazo desde la primera relación vaginal si espermatozoides llegan a la vagina. También puede haber transmisión de ITS. La experiencia previa no protege. Si una persona decide tener actividad sexual, es importante que exista consentimiento libre, que conozca los métodos anticonceptivos y que considere el uso de preservativo."}]}, {"category": "Diversidad, identidad y respeto", "items": [{"question": "¿Qué diferencia hay entre sexo, género e identidad de género?", "keywords": ["sexo genero identidad", "identidad de genero"], "answer": "El sexo se relaciona con características biológicas como cromosomas, hormonas, órganos y anatomía, que pueden presentar variaciones. El género incluye normas, roles y expectativas sociales. La identidad de género es la vivencia interna de cada persona respecto a su género. No se debe asumir la identidad de alguien por su apariencia; el respeto y el trato digno son fundamentales."}, {"question": "¿Qué es la orientación sexual?", "keywords": ["orientacion sexual", "heterosexual", "homosexual", "bisexual"], "answer": "La orientación sexual describe hacia quién puede sentir una persona atracción afectiva, romántica o sexual. Algunas personas se identifican como heterosexuales, homosexuales, bisexuales, pansexuales, asexuales u otras formas. No es necesario etiquetarse ni compartirlo si no se desea. Todas las personas merecen respeto y no discriminación."}, {"question": "¿Cómo puedo apoyar a alguien que está descubriendo su identidad?", "keywords": ["apoyar identidad", "respeto diversidad"], "answer": "Escucha sin burlas ni presiones, utiliza el nombre y pronombres que la persona indique, respeta su privacidad y no compartas información sin permiso. Evita asumir que sabes lo que siente. Si enfrenta acoso o violencia, acompáñale a buscar apoyo seguro en una persona adulta de confianza o servicios adecuados."}]}, {"category": "Seguridad digital y violencia", "items": [{"question": "¿Qué es la violencia digital?", "keywords": ["violencia digital", "difundir fotos", "sextorsion", "ciberacoso"], "answer": "La violencia digital incluye amenazas, acoso, difusión de imágenes íntimas sin consentimiento, suplantación, chantaje, vigilancia y publicación de datos personales. No es culpa de quien recibe la agresión. No reenvíes contenido íntimo; conserva pruebas de amenazas, bloquea y reporta cuando sea seguro, y busca apoyo de una persona adulta de confianza o autoridades competentes. Si existe peligro inmediato, llama al 911."}, {"question": "¿Qué hago si comparten una foto íntima sin permiso?", "keywords": ["compartieron foto", "difundieron imagen", "imagen sin permiso"], "answer": "No es tu culpa. Evita reenviar la imagen o confrontar a la persona agresora a solas. Guarda evidencia de mensajes, enlaces, perfiles y amenazas sin distribuir el material. Reporta el contenido en la plataforma y busca apoyo de una persona adulta de confianza, orientación escolar o autoridades especializadas. Si eres menor de edad, es especialmente importante acudir pronto a una persona adulta segura."}, {"question": "¿Cómo reconocer el control o los celos como violencia?", "keywords": ["celos", "control pareja", "revisar celular"], "answer": "Revisar el celular sin permiso, exigir contraseñas, controlar ropa o amistades, vigilar ubicación, amenazar, humillar o aislar son señales de control y pueden formar parte de violencia. Los celos no justifican el maltrato. Habla con alguien de confianza y busca orientación. Si temes por tu seguridad, prioriza un plan para pedir ayuda sin exponerte."}]}, {"category": "Atención y autocuidado", "items": [{"question": "¿Cuándo debo acudir a un centro de salud?", "keywords": ["cuando acudir", "centro de salud", "consulta"], "answer": "Puedes acudir para orientación sobre anticoncepción, pruebas de ITS, menstruación, dolor, cambios corporales, vacunación, embarazo, salud emocional o dudas generales. No necesitas esperar a que el problema sea grave para pedir información. Pregunta qué servicios ofrecen, horarios y requisitos directamente al establecimiento, porque pueden cambiar."}, {"question": "¿Qué hago si no me siento seguro o segura para hablar con mi familia?", "keywords": ["no puedo hablar familia", "adulto confianza", "miedo contar"], "answer": "Busca una persona adulta que te trate con respeto, como un familiar de confianza, docente, orientador escolar o profesional de salud. Puedes comenzar diciendo que necesitas información o apoyo sin contar todo de inmediato. Si hay riesgo de violencia en casa, busca ayuda de una persona o institución segura. Si existe peligro inmediato, llama al 911."}, {"question": "¿Este chat puede diagnosticarme?", "keywords": ["diagnostico", "diagnosticar", "tratamiento"], "answer": "No. Este chat es una herramienta educativa con respuestas previamente preparadas. No puede evaluar síntomas, revisar estudios, diagnosticar, recetar ni sustituir una consulta. Si tienes síntomas, una exposición de riesgo o una preocupación de salud, consulta a personal profesional. Si se trata de una urgencia, acude a urgencias o llama al 911."}]}];
const EDUCSEX_FAQ_BASE = JSON.parse(JSON.stringify(EDUCSEX_FAQ));
let anonymousChatCategory = EDUCSEX_FAQ[0].category;
let anonymousChatBusy = false;

function normalizeFaqText(value) {
  return String(value || "").toLocaleLowerCase("es-MX")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[¿?¡!,.;:()[\]{}"'`]/g, " ")
    .replace(/\s+/g, " ").trim();
}

function faqKeyFor(category,index){
  return "base_"+normalizeFaqText(category).replace(/[^a-z0-9]+/g,"_")+"_"+index;
}
function initializeFaqKeys(){
  EDUCSEX_FAQ.forEach(group=>group.items.forEach((item,index)=>{
    if(!item._faqKey)item._faqKey=faqKeyFor(group.category,index);
    if(typeof item.published!=="boolean")item.published=true;
  }));
}
function allFaqItems() {
  return EDUCSEX_FAQ.flatMap(group => group.items.filter(item=>item.published!==false).map((item,index) => ({
    category: group.category, question: item.question, keywords: item.keywords||[],
    answer: item.answer, index, faqKey:item._faqKey
  })));
}
function renderFaqCategories() {
  const container = document.getElementById("anonymousFaqCategories");
  if (!container) return;
  container.innerHTML = "";
  const available=EDUCSEX_FAQ.filter(group=>group.items.some(item=>item.published!==false));
  available.forEach(group => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "faq-category-button" + (group.category === anonymousChatCategory ? " active" : "");
    button.textContent = group.category;
    button.addEventListener("click", () => {
      anonymousChatCategory = group.category;
      const search = document.getElementById("anonymousFaqSearch");
      if (search) search.value = "";
      renderFaqCategories();
      renderFaqQuestions(group.items.filter(item=>item.published!==false).map(item => ({
        category: group.category, question: item.question, answer: item.answer, keywords:item.keywords||[], faqKey:item._faqKey
      })));
    });
    container.appendChild(button);
  });
  if(!available.some(group=>group.category===anonymousChatCategory))anonymousChatCategory=available[0]?.category||"";
  const active = available.find(group => group.category === anonymousChatCategory);
  renderFaqQuestions(active?active.items.filter(item=>item.published!==false).map(item => ({
    category: active.category, question: item.question, answer: item.answer, keywords:item.keywords||[], faqKey:item._faqKey
  })):[]);
}
function renderFaqQuestions(items) {
  const container = document.getElementById("anonymousFaqQuestions");
  if (!container) return;
  container.innerHTML = "";
  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "faq-empty";
    empty.textContent = "No encontré una pregunta con esas palabras. Prueba con otro término o selecciona una categoría.";
    container.appendChild(empty);
    return;
  }
  items.forEach(item => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "faq-question-button";
    const title = document.createElement("span");
    title.textContent = item.question;
    const tag = document.createElement("small");
    tag.textContent = item.category;
    const arrow = document.createElement("i");
    arrow.className = "bi bi-arrow-up-right";
    button.append(title, tag, arrow);
    button.addEventListener("click", () => showFaqAnswer(item));
    container.appendChild(button);
  });
}

function searchAnonymousFaq(value) {
  const query = normalizeFaqText(value);
  const all = allFaqItems();
  if (!query) {
    renderFaqCategories();
    return;
  }
  const terms = query.split(" ").filter(word => word.length > 2);
  const matches = all.map(item => {
    const haystack = normalizeFaqText([item.question, item.category, ...item.keywords].join(" "));
    let score = 0;
    if (haystack.includes(query)) score += 8;
    terms.forEach(term => { if (haystack.includes(term)) score += 2; });
    return { ...item, score };
  }).filter(item => item.score > 0).sort((a,b) => b.score-a.score).slice(0,12);
  renderFaqQuestions(matches);
}


async function loadFaqOverrides(){
  initializeFaqKeys();
  if(!db){renderFaqCategories();return;}
  const {data,error}=await db.from("orientation_faq_entries").select("*");
  if(error){console.warn("No se pudieron cargar personalizaciones del chat:",error.message);renderFaqCategories();return;}
  // Reset to the original bundled FAQ set, then apply database overrides.
  EDUCSEX_FAQ.length=0;
  EDUCSEX_FAQ.push(...JSON.parse(JSON.stringify(EDUCSEX_FAQ_BASE)));
  initializeFaqKeys();
  (data||[]).forEach(row=>{
    let currentGroup=EDUCSEX_FAQ.find(group=>group.items.some(item=>item._faqKey===row.faq_key));
    let currentItem=currentGroup?.items.find(item=>item._faqKey===row.faq_key);
    if(!currentItem){
      currentGroup=EDUCSEX_FAQ.find(group=>group.category===row.category);
      if(!currentGroup){currentGroup={category:row.category,items:[]};EDUCSEX_FAQ.push(currentGroup);}
      currentItem={_faqKey:row.faq_key};
      currentGroup.items.push(currentItem);
    }else if(currentGroup.category!==row.category){
      currentGroup.items=currentGroup.items.filter(item=>item!==currentItem);
      let destination=EDUCSEX_FAQ.find(group=>group.category===row.category);
      if(!destination){destination={category:row.category,items:[]};EDUCSEX_FAQ.push(destination);}
      destination.items.push(currentItem);
    }
    currentItem.question=row.question;
    currentItem.keywords=row.keywords||[];
    currentItem.answer=row.answer;
    currentItem.published=row.published!==false;
    currentItem._faqKey=row.faq_key;
    currentItem._customized=true;
  });
  renderFaqCategories();
}
async function loadFaqAdmin(){
  if(!guardAdmin()||!db)return;
  await loadFaqOverrides();
  const list=$("faqAdminList");
  const datalist=$("faqAdminCategories");
  if(datalist)datalist.innerHTML=EDUCSEX_FAQ.map(group=>`<option value="${esc(group.category)}"></option>`).join("");
  if(!list)return;
  const entries=EDUCSEX_FAQ.flatMap(group=>group.items.map(item=>({...item,category:group.category})));
  list.innerHTML=entries.map(item=>`<div class="admin-record"><div><b>${esc(item.question)}</b><small>${esc(item.category)} · ${item.published===false?"Oculta":"Visible"}${item._customized?" · Personalizada":" · Original"}</small></div><div class="record-actions"><button onclick="editFaqEntry('${esc(item._faqKey)}')"><i class="bi bi-pencil"></i> Editar</button>${item._customized?`<button class="danger" onclick="deleteFaqEntry('${esc(item._faqKey)}')">Restaurar / eliminar</button>`:""}</div></div>`).join("")||'<div class="empty-state">No hay preguntas en la biblioteca.</div>';
}
function resetFaqAdminForm(){
  $("faqAdminForm")?.reset();$("faqAdminKey").value="";$("faqAdminPublished").checked=true;
  $("faqAdminMessage").textContent="Formulario listo para una nueva pregunta.";
}
function editFaqEntry(key){
  if(!guardAdmin())return;
  const group=EDUCSEX_FAQ.find(g=>g.items.some(item=>item._faqKey===key));
  const item=group?.items.find(x=>x._faqKey===key);
  if(!item)return;
  $("faqAdminKey").value=key;$("faqAdminCategory").value=group.category;
  $("faqAdminQuestion").value=item.question;$("faqAdminKeywords").value=(item.keywords||[]).join(", ");
  $("faqAdminAnswer").value=item.answer;$("faqAdminPublished").checked=item.published!==false;
  $("faqAdminMessage").textContent="Editando esta pregunta. Guarda para publicar los cambios.";
  $("faqAdminForm").scrollIntoView({behavior:"smooth",block:"start"});
}
async function saveFaqEntry(event){
  event.preventDefault();if(!guardAdmin()||!db)return;
  const key=$("faqAdminKey").value||("custom_"+Date.now());
  const row={
    faq_key:key,category:$("faqAdminCategory").value.trim(),
    question:$("faqAdminQuestion").value.trim(),
    keywords:$("faqAdminKeywords").value.split(",").map(x=>x.trim()).filter(Boolean),
    answer:$("faqAdminAnswer").value.trim(),published:$("faqAdminPublished").checked,
    updated_by:currentUser.id,updated_at:new Date().toISOString()
  };
  if(row.answer.length<30){$("faqAdminMessage").textContent="Escribe una respuesta educativa más completa (mínimo 30 caracteres).";return;}
  const {error}=await db.from("orientation_faq_entries").upsert(row,{onConflict:"faq_key"});
  if(error){$("faqAdminMessage").textContent=friendlyAuthError(error);return;}
  $("faqAdminMessage").textContent="Pregunta guardada. El chat de estudiantes utilizará esta versión.";
  await loadFaqAdmin();resetFaqAdminForm();renderFaqCategories();
}
async function deleteFaqEntry(key){
  if(!guardAdmin()||!db||!confirm("¿Deseas eliminar esta personalización? Si es una pregunta original, volverá a su versión incluida en el programa."))return;
  const {error}=await db.from("orientation_faq_entries").delete().eq("faq_key",key);
  if(error){toast(friendlyAuthError(error));return;}
  await loadFaqAdmin();renderFaqCategories();toast("Personalización eliminada.");
}

function appendAnonymousChatMessage(role, text) {
  const list = document.getElementById("anonymousChatMessages");
  if (!list) return;
  const item = document.createElement("div");
  item.className = `ai-message ${role === "assistant" ? "assistant" : "user"}`;
  const label = document.createElement("div");
  label.className = "ai-message-label";
  label.textContent = role === "assistant" ? "Guía EducSex" : "Tu pregunta";
  const bubble = document.createElement("div");
  bubble.className = "ai-bubble";
  bubble.textContent = text;
  item.append(label, bubble);
  list.appendChild(item);
  list.scrollTop = list.scrollHeight;
}

function setFaqStatus(message, kind="") {
  const status = document.getElementById("anonymousChatStatus");
  if (!status) return;
  status.textContent = message;
  status.dataset.kind = kind;
}

function showFaqAnswer(item) {
  appendAnonymousChatMessage("user", item.question);
  appendAnonymousChatMessage("assistant", `${item.answer}\n\nTema: ${item.category}\n\nRecuerda: esta es información educativa general. Para orientación personal, pruebas, síntomas o decisiones médicas, consulta a personal de salud.`);
  setFaqStatus("Respuesta consultada en la biblioteca educativa local de EducSex.", "success");
  const messages = document.getElementById("anonymousChatMessages");
  if (messages) messages.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function clearAnonymousChat() {
  const list = document.getElementById("anonymousChatMessages");
  if (list) list.innerHTML = "";
  appendAnonymousChatMessage("assistant", "La conversación de esta ventana se limpió. Puedes elegir una categoría, buscar una pregunta o escribir una nueva consulta.");
  setFaqStatus("Conversación limpiada. La biblioteca sigue disponible.", "success");
}

function useAnonymousSuggestion(text) {
  const input = document.getElementById("anonymousChatInput");
  if (!input) return;
  input.value = text;
  input.focus();
}

function findBestFaqMatch(query) {
  const normalized = normalizeFaqText(query);
  const terms = normalized.split(" ").filter(word => word.length > 2);
  return allFaqItems().map(item => {
    const question = normalizeFaqText(item.question);
    const haystack = normalizeFaqText([item.question, item.category, ...item.keywords, item.answer.slice(0,180)].join(" "));
    let score = 0;
    if (question === normalized) score += 20;
    if (question.includes(normalized) || normalized.includes(question)) score += 10;
    if (haystack.includes(normalized)) score += 8;
    terms.forEach(term => {
      if (normalizeFaqText(item.question).includes(term)) score += 3;
      else if (haystack.includes(term)) score += 1;
    });
    return { ...item, score };
  }).sort((a,b) => b.score-a.score)[0];
}

function sendAnonymousChat() {
  if (anonymousChatBusy) return;
  const input = document.getElementById("anonymousChatInput");
  if (!input) return;
  const question = input.value.trim();
  if (question.length < 3) {
    setFaqStatus("Escribe una pregunta de al menos tres caracteres.", "error");
    return;
  }
  if (question.length > 500) {
    setFaqStatus("La pregunta es demasiado larga. Resume tu duda en 500 caracteres.", "error");
    return;
  }

  anonymousChatBusy = true;
  const button = document.getElementById("anonymousChatSend");
  if (button) button.disabled = true;
  appendAnonymousChatMessage("user", question);

  const match = findBestFaqMatch(question);
  if (match && match.score >= 3) {
    appendAnonymousChatMessage("assistant", `${match.answer}\n\nTema relacionado: ${match.category}.\n\nSi tu duda es distinta, puedes reformularla o elegir otra pregunta de la biblioteca.`);
    setFaqStatus("Encontré una respuesta relacionada en la biblioteca de EducSex.", "success");
  } else {
    const suggestions = allFaqItems().slice(0, 6).map(item => `• ${item.question}`).join("\n");
    appendAnonymousChatMessage("assistant", "No encontré una respuesta suficientemente relacionada en mi biblioteca local. Para no darte información inventada, te comparto algunas preguntas que sí puedo responder. También puedes buscar por tema en las categorías.\n\n" + suggestions + "\n\nEsta guía es simulada y funciona con contenido preparado; no genera respuestas nuevas como una IA.");
    setFaqStatus("No hubo una coincidencia clara. Prueba con una pregunta de la biblioteca.", "error");
  }

  input.value = "";
  anonymousChatBusy = false;
  if (button) button.disabled = false;
  input.focus();
}

async function submitSurvey(e){
  e.preventDefault();
  const message=$("surveyMessage");
  if(!db){message.textContent="No hay conexión con la base de datos. Configura Supabase para guardar las respuestas.";return;}
  const data={
    topic_interest:$("surveyInterest").value,
    preferred_source:$("surveySource").value,
    importance:document.querySelector('input[name="surveyImportance"]:checked')?.value||null,
    knowledge_level:$("surveyKnowledge").value,
    confidence_level:$("surveyConfidence").value,
    preferred_format:$("surveyFormat").value,
    access_barrier:$("surveyBarrier").value,
    suggestion:$("surveySuggestion").value.trim()||null
  };
  const button=$('#surveyForm button[type="submit"]');
  if(button){button.disabled=true;button.innerHTML='<i class="bi bi-hourglass-split"></i> Guardando respuestas...';}
  try{
    const {error}=await db.from("educational_surveys").insert(data);
    if(error)throw error;
    $("surveyForm").reset();
    message.textContent="¡Gracias por participar! Tus respuestas se guardaron correctamente en la base de datos.";
    message.dataset.kind="success";
    toast("Cuestionario guardado correctamente");
  }catch(err){
    console.error("No se pudo guardar la encuesta:",err);
    message.textContent=friendlyAuthError(err);
    message.dataset.kind="error";
  }finally{
    if(button){button.disabled=false;button.innerHTML='<i class="bi bi-send-check"></i> Enviar mis respuestas';}
  }
}

const localCenters = [
 {official_name:"Hospital Municipal Guadalupe Victoria Bicentenario",institution:"Hospital municipal",address:"Villa Victoria, Estado de México",locality:"Villa Victoria",kind:"hospital",description:"Unidad hospitalaria para consultar directamente los servicios y la atención disponible.",google_maps_url:"https://maps.app.goo.gl/UAULPWLWYjAu9uEB7"},
 {official_name:"Centro Médico Villa Victoria",institution:"Centro médico",address:"Villa Victoria, Estado de México",locality:"Villa Victoria",kind:"clinic",description:"Centro médico local. Confirma directamente las especialidades, consultas y horarios.",google_maps_url:"https://maps.app.goo.gl/iKxSnxAX8yTWvyJs6"},
 {official_name:"Centro de Salud Rural Las Peñas",institution:"Centro de salud rural",address:"Las Peñas, Villa Victoria, Estado de México",locality:"Las Peñas",kind:"health",description:"Unidad de salud rural. Consulta directamente los servicios y días de atención.",google_maps_url:"https://maps.app.goo.gl/hrjTeVvcMPjjgBBf6"},
 {official_name:"IMSS Bienestar - Centro de Salud Los Cedros",institution:"Centro de salud · IMSS-Bienestar",address:"Los Cedros, Villa Victoria, Estado de México",locality:"Los Cedros",kind:"health",description:"Centro de salud de Los Cedros. Verifica directamente la cartera de servicios y horarios.",google_maps_url:"https://maps.app.goo.gl/wc36eJV4cJmo1fQC8"},
 {official_name:"Curie Laboratorios Sucursal Villa Victoria",institution:"Laboratorio clínico",address:"Villa Victoria, Estado de México",locality:"Villa Victoria",kind:"lab",description:"Laboratorio clínico. Confirma directamente los estudios disponibles, preparación y horarios.",google_maps_url:"https://maps.app.goo.gl/yUbBckuqv2doXUUD7"}
];

async function loadCenters(){
 let dynamic=[];
 if(db){
   const {data,error}=await db.from("health_centers").select("*").eq("published",true).order("official_name");
   if(error)console.warn("No se pudieron cargar centros adicionales:",error.message);
   dynamic=data||[];
 }
 const baseNames=new Set(localCenters.map(c=>c.official_name.toLowerCase()));
 const additional=dynamic.filter(c=>!baseNames.has((c.official_name||"").toLowerCase()));
 renderCenterCards([...localCenters,...additional]);
}


function centerImagePath(center){
 const name=String(center.official_name||"").toLowerCase();

 // Las fotografías reales del proyecto están guardadas en assets/img/metodos/.
 if(name.includes("guadalupe victoria")) return "assets/img/metodos/hospital-municipal.jpg";
 if(name.includes("centro médico") || name.includes("centro medico")) return "assets/img/metodos/centro-medico-villa-victoria.jpg";
 if(name.includes("las peñas") || name.includes("las penas")) return "assets/img/metodos/centro-salud-las-penas.jpg";
 if(name.includes("los cedros")) return "assets/img/metodos/centro-salud-los-cedros.jpg";
 if(name.includes("curie")) return "assets/img/metodos/curie-laboratorio.jpg";

 return "";
}

function renderCenterCards(data){
 $("centerList").innerHTML=data.map((c,i)=>{
   const kind=c.kind||(String(c.institution||"").toLowerCase().includes("hospital")?"hospital":String(c.institution||"").toLowerCase().includes("laboratorio")?"lab":String(c.institution||"").toLowerCase().includes("centro médico")?"clinic":"health");
   const detail=c.description||"Consulta directamente con la unidad para confirmar servicios, disponibilidad y horarios.";
   return `<article class="center-card center-card-${kind}" data-kind="${kind}">
     <div class="center-card-top"><span class="center-kind">${kind==="hospital"?"HOSPITAL":kind==="clinic"?"CENTRO MÉDICO":kind==="lab"?"LABORATORIO":"CENTRO DE SALUD"}</span><span class="center-number">0${i+1}</span></div>
     <div class="center-image-placeholder">
       <img class="center-photo" src="${centerImagePath(c)}" alt="Fotografía de ${esc(c.official_name)}" loading="lazy"
         onerror="this.remove();this.parentElement.classList.add('center-image-missing')">
       <div class="center-image-fallback"><i class="bi bi-image"></i><b>Fotografía pendiente</b><small>Agrega la imagen correspondiente en assets/img/centros-salud/</small></div>
     </div>
     <h3>${esc(c.official_name)}</h3><p class="center-institution">${esc(c.institution||"Unidad de atención")}</p>
     <div class="meta"><i class="bi bi-geo-alt-fill"></i> ${esc(c.address||c.locality||"Villa Victoria, Estado de México")}</div>
     <p class="center-description">${esc(detail)}</p>
     <div class="center-card-note"><i class="bi bi-info-circle"></i><span>Confirma directamente los servicios, horarios y requisitos antes de acudir.</span></div>
     ${c.phone?`<p><b>Teléfono:</b> ${esc(c.phone)}</p>`:""}
     <a class="btn-map-link" href="${esc(c.google_maps_url||"#")}" ${c.google_maps_url?'target="_blank" rel="noopener"':""}><i class="bi bi-geo-alt-fill"></i> Cómo llegar · Google Maps <i class="bi bi-arrow-up-right"></i></a>
   </article>`;
 }).join("");
 $("centerCount").textContent=`${data.length} lugares disponibles`;
 filterCenters();
}
let activeCenterFilter="all";
function setCenterFilter(kind,button){
 activeCenterFilter=kind;
 document.querySelectorAll(".center-filter").forEach(b=>b.classList.toggle("active",b===button));
 filterCenters();
}
function filterCenters(){
 const q=($("centerSearch")?.value||"").toLowerCase().trim();
 let visible=0;
 document.querySelectorAll(".center-card").forEach(c=>{
   const matchText=c.textContent.toLowerCase().includes(q);
   const matchKind=activeCenterFilter==="all"||c.dataset.kind===activeCenterFilter;
   const show=matchText&&matchKind;
   c.classList.toggle("hidden",!show);
   if(show)visible++;
 });
 const count=$("centerCount");
 if(count)count.textContent=`${visible} ${visible===1?"lugar visible":"lugares visibles"}`;
}
async function loadResources(){if(!db){$("resourceList").innerHTML='<div class="empty-state">Los recursos agregados por administración aparecerán aquí.</div>';return}const {data,error}=await db.from("library_resources").select("*").eq("published",true).order("created_at",{ascending:false});if(error){$("resourceList").textContent=error.message;return}$("resourceList").innerHTML=(data||[]).map(r=>`<article class="resource-card"><span class="pill">${esc(r.resource_type||"RECURSO")}</span><h3>${esc(r.title)}</h3><p>${esc(r.description||"")}</p><small>${esc(r.source_name||"Fuente no especificada")}</small>${r.url?`<p><a class="text-action" target="_blank" rel="noopener" href="${esc(r.url)}">Abrir recurso <i class="bi bi-box-arrow-up-right"></i></a></p>`:""}</article>`).join("")||'<div class="empty-state">No hay recursos publicados.</div>'}
async function renderProfile(){if(!currentUser)return;$("profileName").textContent=currentUser.full_name;$("profileEmail").textContent=currentUser.email;$("profileRole").textContent=currentUser.role==="administrador"?"Administrador":currentUser.role==="orientador"?"Orientación":"Estudiante";if(!db)return;const {data,error}=await db.from("quiz_attempts").select("*").eq("user_id",currentUser.id).order("created_at",{ascending:false});if(error)return;$("profileAttempts").textContent=(data||[]).length;$("profileScore").textContent=data?.length?data[0].score+"%":"—";$("profileHistory").innerHTML=data?.length?data.map(x=>`<div class="admin-record"><div><b>${esc(x.quiz_title)}</b><small>${new Date(x.created_at).toLocaleString("es-MX")}</small></div><span class="pill">${x.score}%</span></div>`).join(""):'<div class="empty-state">Todavía no hay evaluaciones registradas.</div>'}
async function loadUserHistory(){if(currentUser)renderProfile()}
function isAdmin(){return currentUser?.role==="administrador"}
function guardAdmin(){if(!isAdmin()){toast("No tienes permisos para esta sección.");showView("home");return false}return true}
async function loadAdmin(){if(!guardAdmin())return;}
async function saveContent(e){
  e.preventDefault();if(!guardAdmin()||!db)return;
  const editId=$("contentEditId").value;
  const row={title:$("contentTitle").value.trim(),category:$("contentCategory").value,summary:$("contentSummary").value.trim(),body:$("contentBody").value.trim(),published:$("contentPublished").checked};
  const result=editId?await db.from("educational_contents").update(row).eq("id",editId):await db.from("educational_contents").insert({...row,created_by:currentUser.id});
  $("contentMessage").textContent=result.error?friendlyAuthError(result.error):(editId?"Contenido actualizado correctamente.":"Contenido guardado correctamente.");
  if(!result.error){$("contentForm").reset();$("contentEditId").value="";$("contentCancelEdit").classList.add("hidden");loadContentAdmin();}
}
async function loadContentAdmin(){if(!guardAdmin()||!db)return;const {data,error}=await db.from("educational_contents").select("*").order("created_at",{ascending:false});$("contentAdminList").innerHTML=error?esc(error.message):(data||[]).map(x=>recordHTML(x.title,x.category+" · "+(x.published?"Publicado":"Borrador"),"educational_contents",x.id)).join("")||'<div class="empty-state">Sin contenidos registrados.</div>'}
function prefillCenter(name,institution,address,locality,mapsUrl){showView("manageCenters");$("centerName").value=name;$("centerInstitution").value=institution;$("centerAddress").value=address;$("centerLocality").value=locality;$("centerServices").value="Por confirmar con la unidad";$("centerHours").value="Por confirmar";$("centerMaps").value=mapsUrl||"";$("centerVerified").checked=false;$("centerPublished").checked=false;$("centerMessage").textContent="Completa y verifica los datos; pega el enlace de Google Maps antes de guardar.";window.scrollTo({top:0,behavior:"smooth"})}
function cleanGoogleMapsUrl(value){if(!value)return null;try{const u=new URL(value);const allowed=["www.google.com","google.com","maps.google.com","maps.app.goo.gl","goo.gl"];return u.protocol==="https:"&&allowed.includes(u.hostname)?u.href:null}catch{return null}}
async function saveCenter(e){
  e.preventDefault();if(!guardAdmin()||!db)return;
  const mapsValue=$("centerMaps").value.trim();
  if(mapsValue&&!cleanGoogleMapsUrl(mapsValue)){$("centerMessage").textContent="Pega un enlace HTTPS válido de Google Maps (maps.app.goo.gl o google.com/maps).";return}
  if(!$("centerVerified").checked){$("centerMessage").textContent="Confirma la verificación de los datos antes de guardar.";return}
  const editId=$("centerEditId").value;
  const row={official_name:$("centerName").value.trim(),institution:$("centerInstitution").value.trim()||null,address:$("centerAddress").value.trim(),locality:$("centerLocality").value.trim(),phone:$("centerPhone").value.trim()||null,services:$("centerServices").value.split(",").map(s=>s.trim()).filter(Boolean),opening_hours:$("centerHours").value.trim()||null,google_maps_url:cleanGoogleMapsUrl(mapsValue),latitude:$("centerLat").value?Number($("centerLat").value):null,longitude:$("centerLng").value?Number($("centerLng").value):null,verified:true,published:$("centerPublished").checked,verified_at:new Date().toISOString().slice(0,10)};
  const result=editId?await db.from("health_centers").update(row).eq("id",editId):await db.from("health_centers").insert({...row,created_by:currentUser.id});
  $("centerMessage").textContent=result.error?friendlyAuthError(result.error):(editId?"Centro actualizado.":"Centro guardado.");
  if(!result.error){$("centerForm").reset();$("centerEditId").value="";$("centerCancelEdit").classList.add("hidden");loadCenterAdmin();}
}
async function loadCenterAdmin(){if(!guardAdmin()||!db)return;const {data,error}=await db.from("health_centers").select("*").order("created_at",{ascending:false});$("centerAdminList").innerHTML=error?esc(error.message):(data||[]).map(x=>recordHTML(x.official_name,x.locality+" · "+(x.published?"Publicado":"No publicado"),"health_centers",x.id)).join("")||'<div class="empty-state">Sin centros registrados.</div>'}
async function saveStatistic(e){
  e.preventDefault();if(!guardAdmin()||!db)return;
  const editId=$("statEditId").value;
  const row={year:Number($("statYear").value),territory:$("statTerritory").value.trim(),indicator:$("statIndicator").value.trim(),value:Number($("statValue").value),unit:$("statUnit").value,age_group:$("statAge").value.trim()||null,source:$("statSource").value.trim(),source_url:$("statUrl").value.trim()||null,methodological_notes:$("statNotes").value.trim()||null};
  const result=editId?await db.from("local_statistics").update(row).eq("id",editId):await db.from("local_statistics").insert({...row,created_by:currentUser.id});
  $("statMessage").textContent=result.error?friendlyAuthError(result.error):(editId?"Indicador actualizado.":"Indicador guardado.");
  if(!result.error){$("statsForm").reset();$("statEditId").value="";$("statCancelEdit").classList.add("hidden");loadStatsAdmin();}
}
async function loadStatsAdmin(){if(!guardAdmin()||!db)return;const {data,error}=await db.from("local_statistics").select("*").order("year",{ascending:false});$("statsAdminList").innerHTML=error?esc(error.message):(data||[]).map(x=>recordHTML(x.indicator,`${x.year} · ${x.territory} · ${x.value} ${x.unit}`,"local_statistics",x.id)).join("")||'<div class="empty-state">Sin indicadores agregados.</div>'}
async function saveResource(e){e.preventDefault();if(!guardAdmin()||!db)return;const row={title:$("resourceTitle").value.trim(),resource_type:$("resourceType").value,description:$("resourceDescription").value.trim()||null,url:$("resourceUrl").value.trim()||null,source_name:$("resourceSource").value.trim()||null,published:$("resourcePublished").checked,created_by:currentUser.id};const {error}=await db.from("library_resources").insert(row);$("resourceMessage").textContent=error?error.message:"Recurso guardado.";if(!error){$("resourceForm").reset();loadResourceAdmin()}}
async function loadResourceAdmin(){if(!guardAdmin()||!db)return;const {data,error}=await db.from("library_resources").select("*").order("created_at",{ascending:false});$("resourceAdminList").innerHTML=error?esc(error.message):(data||[]).map(x=>recordHTML(x.title,x.resource_type+" · "+(x.published?"Publicado":"Borrador"),"library_resources",x.id)).join("")||'<div class="empty-state">Sin recursos registrados.</div>'}
function recordHTML(title,sub,table,id){
  const canEdit=["educational_contents","health_centers","local_statistics"].includes(table);
  const edit=canEdit?`<button onclick="editRecord('${table}','${id}')"><i class="bi bi-pencil"></i> Editar</button>`:"";
  const toggle=table==="local_statistics"?"":`<button onclick="togglePublish('${table}','${id}')">Cambiar publicación</button>`;
  return `<div class="admin-record"><div><b>${esc(title)}</b><small>${esc(sub)}</small></div><div class="record-actions">${edit}${toggle}<button class="danger" onclick="deleteRecord('${table}','${id}')">Eliminar</button></div></div>`;
}
function cancelRecordEdit(table){
  const map={
    educational_contents:["contentForm","contentEditId","contentCancelEdit"],
    health_centers:["centerForm","centerEditId","centerCancelEdit"],
    local_statistics:["statsForm","statEditId","statCancelEdit"]
  };
  const ids=map[table];if(!ids||!guardAdmin())return;
  $(ids[0]).reset();$(ids[1]).value="";$(ids[2]).classList.add("hidden");
  toast("Edición cancelada. No se modificó el registro.");
}
async function editRecord(table,id){
  if(!guardAdmin()||!allowedTables.includes(table)||!db)return;
  if(!["educational_contents","health_centers","local_statistics"].includes(table)){toast("Este tipo de registro no tiene formulario de edición en esta versión.");return;}
  const {data,error}=await db.from(table).select("*").eq("id",id).single();
  if(error||!data){toast(error?friendlyAuthError(error):"No se encontró el registro.");return;}
  if(table==="educational_contents"){
    $("contentEditId").value=data.id;$("contentTitle").value=data.title||"";
    $("contentCategory").value=data.category||"";$("contentSummary").value=data.summary||"";
    $("contentBody").value=data.body||"";$("contentPublished").checked=!!data.published;
    $("contentCancelEdit").classList.remove("hidden");
    showView("manageContent");$("contentMessage").textContent="Editando contenido existente. Guarda para actualizarlo.";
  }else if(table==="health_centers"){
    $("centerEditId").value=data.id;$("centerName").value=data.official_name||"";
    $("centerInstitution").value=data.institution||"";$("centerAddress").value=data.address||"";
    $("centerLocality").value=data.locality||"";$("centerPhone").value=data.phone||"";
    $("centerServices").value=Array.isArray(data.services)?data.services.join(", "):"";
    $("centerHours").value=data.opening_hours||"";$("centerMaps").value=data.google_maps_url||"";
    $("centerLat").value=data.latitude??"";$("centerLng").value=data.longitude??"";
    $("centerVerified").checked=!!data.verified;$("centerPublished").checked=!!data.published;
    $("centerCancelEdit").classList.remove("hidden");
    showView("manageCenters");$("centerMessage").textContent="Editando centro existente. Verifica los datos antes de guardar.";
  }else if(table==="local_statistics"){
    $("statEditId").value=data.id;$("statYear").value=data.year;
    $("statTerritory").value=data.territory||"";$("statIndicator").value=data.indicator||"";
    $("statValue").value=data.value;$("statUnit").value=data.unit||"";
    $("statAge").value=data.age_group||"";$("statSource").value=data.source||"";
    $("statUrl").value=data.source_url||"";$("statNotes").value=data.methodological_notes||"";
    $("statCancelEdit").classList.remove("hidden");
    showView("manageStats");$("statMessage").textContent="Editando indicador existente.";
  }
  window.scrollTo({top:0,behavior:"smooth"});
}

let adminUsersCache=[];
async function loadAdminUsers(){
  if(!guardAdmin()||!db)return;
  const host=$("adminUsersList");host.textContent="Cargando perfiles...";
  const {data,error}=await db.from("profiles").select("id,full_name,email,group_name,turno,role,created_at").order("created_at",{ascending:false});
  if(error){host.textContent=friendlyAuthError(error);return;}
  adminUsersCache=data||[];renderAdminUsers(adminUsersCache);
}
function renderAdminUsers(rows){
  const host=$("adminUsersList");if(!host)return;
  host.innerHTML=rows.map(u=>`<article class="admin-record admin-user-record"><div><b>${esc(u.full_name||"Sin nombre")}</b><small>${esc(u.email||"Sin correo")} · ${esc(u.group_name||"Sin grupo")} · ${esc(u.turno||"Sin turno")} · ${u.role==="administrador"?"Administrador":"Usuario"}</small><small>Registro: ${u.created_at?new Date(u.created_at).toLocaleDateString("es-MX"):"No disponible"}</small></div><div class="record-actions">${u.role==="administrador"?'<span class="pill">Cuenta protegida</span>':`<button onclick="editAdminProfile('${u.id}')"><i class="bi bi-pencil"></i> Editar perfil</button><button class="danger" onclick="deleteAdminUser('${u.id}')"><i class="bi bi-trash"></i> Eliminar cuenta</button>`}</div></article>`).join("")||'<div class="empty-state">No hay perfiles registrados.</div>';
}
function filterAdminUsers(){const q=($("adminUserSearch")?.value||"").toLocaleLowerCase("es-MX");renderAdminUsers(adminUsersCache.filter(u=>[u.full_name,u.email,u.group_name,u.turno].join(" ").toLocaleLowerCase("es-MX").includes(q)));}
async function editAdminProfile(id){
  if(!guardAdmin())return;const u=adminUsersCache.find(x=>x.id===id);if(!u)return;
  const full_name=prompt("Nombre completo:",u.full_name||"");if(full_name===null)return;
  const group_name=prompt("Grupo (deja vacío si no aplica):",u.group_name||"");if(group_name===null)return;
  const turno=prompt("Turno (deja vacío si no aplica):",u.turno||"");if(turno===null)return;
  const {error}=await db.from("profiles").update({full_name:full_name.trim(),group_name:group_name.trim()||null,turno:turno.trim()||null}).eq("id",id);
  $("adminUsersMessage").textContent=error?friendlyAuthError(error):"Perfil actualizado correctamente.";if(!error)loadAdminUsers();
}
async function deleteAdminUser(id){
  if(!guardAdmin()||!db)return;const u=adminUsersCache.find(x=>x.id===id);if(!u||u.role==="administrador"||id===currentUser.id)return;
  if(!confirm(`Se eliminará la cuenta de ${u.email||u.full_name}. Esta acción también puede eliminar sus datos asociados. ¿Deseas continuar?`))return;
  const {data,error}=await db.rpc("educsex_admin_delete_user",{target_user_id:id});
  $("adminUsersMessage").textContent=error?friendlyAuthError(error):(data||"Cuenta eliminada.");if(!error)loadAdminUsers();
}
async function loadAdminAudit(){
  if(!guardAdmin()||!db)return;const host=$("adminAuditList");host.textContent="Cargando historial...";
  let q=db.from("admin_audit_log").select("id,table_name,record_id,operation,actor_id,actor_email,created_at").order("created_at",{ascending:false}).limit(150);
  const filter=$("auditTableFilter")?.value;if(filter)q=q.eq("table_name",filter);
  const {data,error}=await q;if(error){host.textContent="No se pudo consultar el historial. Comprueba que aplicaste la migración 3.7.";return;}
  host.innerHTML=(data||[]).map(a=>`<article class="admin-record"><div><b>${esc(({INSERT:"Creación",UPDATE:"Modificación",DELETE:"Eliminación"})[a.operation]||a.operation)} · ${esc(a.table_name)}</b><small>Cuenta: ${esc(a.actor_email||a.actor_id||"Sistema")} · Registro: ${esc(a.record_id||"—")}</small></div><small>${new Date(a.created_at).toLocaleString("es-MX")}</small></article>`).join("")||'<div class="empty-state">Todavía no hay operaciones registradas.</div>';
}

const allowedTables=["educational_contents","health_centers","local_statistics","library_resources"];
async function togglePublish(table,id){if(!guardAdmin()||!allowedTables.includes(table)||!db)return;const {data,error}=await db.from(table).select("published").eq("id",id).single();if(error){toast(error.message);return}const {error:updateError}=await db.from(table).update({published:!data.published}).eq("id",id);if(updateError)toast(updateError.message);else({educational_contents:loadContentAdmin,health_centers:loadCenterAdmin,local_statistics:loadStatsAdmin,library_resources:loadResourceAdmin}[table])()}
async function deleteRecord(table,id){if(!guardAdmin()||!allowedTables.includes(table)||!db||!confirm("¿Deseas eliminar este registro?"))return;const {error}=await db.from(table).delete().eq("id",id);if(error)toast(error.message);else({educational_contents:loadContentAdmin,health_centers:loadCenterAdmin,local_statistics:loadStatsAdmin,library_resources:loadResourceAdmin}[table])()}
async function loadInbox(){if(!guardAdmin()||!db)return;const filter=$("inboxFilter").value;let query=db.from("anonymous_messages").select("*").order("created_at",{ascending:false});if(filter)query=query.eq("status",filter);const {data,error}=await query;$("inboxList").innerHTML=error?esc(error.message):(data||[]).map(m=>`<article class="content-panel"><div class="panel-title-row"><div><span class="pill">${esc(m.status)}</span><h2>${esc(m.topic)}</h2><small>${new Date(m.created_at).toLocaleString("es-MX")}</small></div><select onchange="updateMessageStatus('${m.id}',this.value)"><option value="new" ${m.status==="new"?"selected":""}>Nuevo</option><option value="reviewing" ${m.status==="reviewing"?"selected":""}>En revisión</option><option value="closed" ${m.status==="closed"?"selected":""}>Cerrado</option></select></div><p>${esc(m.message)}</p><small>Mensaje anónimo · no contiene cuenta asociada</small></article>`).join("")||'<div class="empty-state">No hay preguntas para mostrar.</div>'}
async function updateMessageStatus(id,status){if(!guardAdmin()||!db)return;const {error}=await db.from("anonymous_messages").update({status,reviewed_by:currentUser.id}).eq("id",id);if(error)toast(error.message);else toast("Estado actualizado.")}
async function loadProfileOnAuth(){if(!db)return;const {data,error}=await db.auth.getSession();if(error){console.error(error);return;}if(data.session){const ok=await loadProfile(data.session.user);if(!ok){await db.auth.signOut();openAccess("login");}}}
window.addEventListener("DOMContentLoaded",()=>{renderHome();renderFaqCategories();if(db){loadSiteOverrides();loadFaqOverrides();}if(!db){$("connectionState").innerHTML='<i class="bi bi-cloud-slash"></i> Supabase sin configurar'; showAuthMessage("loginMessage",supabaseInitError); showAuthMessage("registerMessage",supabaseInitError);}else{db.auth.onAuthStateChange((event,session)=>{if(event==="SIGNED_OUT"){currentUser=null;$("appShell").classList.add("hidden");} });
  // No se restaura una cuenta anterior al abrir EducSex; cada acceso inicia desde la portada.
  db.auth.getSession().then(({data})=>{if(data?.session)db.auth.signOut({scope:"local"}).catch(console.warn);});
}});

let surveyCache=[];
async function loadSurveyResults(){
  if(!guardAdmin()||!db)return;
  const {data,error}=await db.from("educational_surveys").select("*").order("created_at",{ascending:false}).limit(500);
  if(error){$("surveyResults").textContent=friendlyAuthError(error);return;}
  surveyCache=data||[];
  $("surveyResults").innerHTML=surveyCache.length?surveyCache.map(x=>`<article class="content-panel survey-result-card">
    <div class="panel-title-row"><div><span class="pill">${new Date(x.created_at).toLocaleString("es-MX")}</span><h2>${esc(x.topic_interest)}</h2></div></div>
    <div class="survey-result-grid">
      <p><b>Conocimiento:</b> ${esc(x.knowledge_level||"Sin respuesta")}</p>
      <p><b>Fuente preferida:</b> ${esc(x.preferred_source)}</p>
      <p><b>Importancia:</b> ${esc(x.importance||"Sin respuesta")}</p>
      <p><b>Confianza para preguntar:</b> ${esc(x.confidence_level||"Sin respuesta")}</p>
      <p><b>Formato preferido:</b> ${esc(x.preferred_format||"Sin respuesta")}</p>
      <p><b>Barrera de acceso:</b> ${esc(x.access_barrier||"Sin respuesta")}</p>
    </div><p><b>Recomendación:</b> ${esc(x.suggestion||"Sin recomendación")}</p></article>`).join(""):'<div class="empty-state">Todavía no hay respuestas registradas.</div>';
}
function exportSurveyResults(){if(!surveyCache.length){toast("Primero actualiza las respuestas.");return}const cols=["created_at","topic_interest","knowledge_level","preferred_source","importance","confidence_level","preferred_format","access_barrier","suggestion"];const csv=[cols.join(","),...surveyCache.map(row=>cols.map(k=>'"'+String(row[k]??"").replaceAll('"','""')+'"').join(","))].join("\\n");const blob=new Blob(["\\ufeff"+csv],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="educsex_respuestas_encuesta.csv";a.click();URL.revokeObjectURL(a.href)}

function filterMethodCards(group,button){
 const cards=document.querySelectorAll("#view-methods .method-card");
 cards.forEach(card=>{
   const audience=card.dataset.audience||"shared";
   card.classList.toggle("method-hidden",group!=="all"&&audience!==group);
 });
 document.querySelectorAll(".method-filter").forEach(b=>b.classList.toggle("active",b===button));
 const visible=[...cards].filter(c=>!c.classList.contains("method-hidden")).length;
 const counter=document.getElementById("methodVisibleCount");
 if(counter)counter.textContent=`${visible} opciones visibles`;
}

function toggleMethodDetails(button){
 const card=button.closest(".method-card");
 const details=card?.querySelector(".method-details");
 if(!details)return;
 const willOpen=details.classList.contains("hidden");
 document.querySelectorAll("#view-methods .method-details").forEach(panel=>panel.classList.add("hidden"));
 document.querySelectorAll("#view-methods .method-toggle").forEach(control=>{
   control.setAttribute("aria-expanded","false");
   control.querySelector("span").innerHTML='<i class="bi bi-chevron-down"></i> Ver información completa';
   control.querySelector(".toggle-symbol").className="bi bi-plus-lg toggle-symbol";
 });
 if(willOpen){
   details.classList.remove("hidden");
   button.setAttribute("aria-expanded","true");
   button.querySelector("span").innerHTML='<i class="bi bi-chevron-up"></i> Ocultar información';
   button.querySelector(".toggle-symbol").className="bi bi-dash-lg toggle-symbol";
 }
}

function slugifyImageName(value){
 return String(value||"centro-de-salud").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}
