const API_URL = "https://api.sheetbest.com/sheets/f5240e5b-c4d6-4f27-b6f6-c7488845521c";

// Inicialización de EmailJS
(function() { emailjs.init("f_BbceQ9uCaTFnNvc"); })();
let uSesion = null;

function navegar(seccion) {
    const vista = document.getElementById('app-viewport');
    const nav = document.getElementById('main-nav');
    
    // Control de visibilidad del menú
    if (seccion === 'login' || seccion === 'registro') {
        if(nav) nav.classList.add('hidden');
    } else {
        if(nav) nav.classList.remove('hidden');
    }

    if (seccion === 'login') {
        vista.innerHTML = `
            <div class="py-10 animate-fade text-center">
                <div class="bg-white rounded-[2.5rem] p-8 shadow-xl space-y-6">
                    <h2 class="text-2xl font-black text-[#0c1a4b] italic text-center">Capital Plus+</h2>
                    <input id="log-mail" type="email" placeholder="Correo electrónico" class="w-full p-5 bg-slate-50 rounded-2xl outline-none border">
                    <input id="log-pass" type="password" placeholder="Contraseña" class="w-full p-5 bg-slate-50 rounded-2xl outline-none border">
                    <button onclick="validarLogin()" class="w-full bg-[#0c1a4b] text-white py-5 rounded-2xl font-black shadow-lg uppercase italic tracking-widest">Entrar a mi banca</button>
                    <button onclick="recuperarContra()" class="text-[10px] font-bold text-slate-400 block mx-auto uppercase italic underline">¿Olvidaste tu contraseña?</button>
                </div>
                <button onclick="navegar('registro')" class="w-full mt-8 text-sm font-bold text-[#0c1a4b] underline italic text-center block">Crear cuenta nueva</button>
            </div>`;
    } 

    else if (seccion === 'inicio' && uSesion) {
        vista.innerHTML = `
            <div class="space-y-6 animate-fade">
                <h3 class="text-xl font-black text-[#0c1a4b] ml-2 italic tracking-tighter uppercase">Hola, ${uSesion.nombre}</h3>
                
                <div class="card-real mx-auto" style="width: 85%;">
                    <div class="flex justify-between items-start">
                        <div><h4 class="text-xl font-black italic">Banca +</h4><p class="text-[9px] font-bold opacity-70">Personal</p></div>
                        <i class="fa-solid fa-plus text-xl opacity-30"></i>
                    </div>
                    <div class="mt-2 text-center">
                        <p class="text-[9px] font-bold uppercase opacity-60 tracking-[0.2em] mb-1">Saldo Disponible</p>
                        <h2 class="saldo-txt" style="font-size: 3.2rem;">$ ${uSesion.saldo}</h2>
                    </div>
                    <div class="flex justify-between items-end mt-2">
                        <div>
                            <p class="titular-txt uppercase italic" style="font-size: 1.3rem;">${uSesion.nombre}</p>
                            <p class="font-mono text-xs opacity-60 tracking-widest">**** ${uSesion.tarjeta}</p>
                        </div>
                        <div class="text-right">
                            <i class="fa-brands fa-cc-visa text-4xl mb-1"></i>
                            <p class="text-[10px] font-bold tracking-widest opacity-80">02/27</p>
                        </div>
                    </div>
                </div>

                <div class="flex gap-4">
                    <button onclick="pantallaFondeo('honorarios')" class="flex-1 bg-amber-500 text-white py-8 rounded-[2rem] font-black shadow-xl flex flex-col items-center gap-1">
                        <i class="fa-solid fa-briefcase text-2xl"></i>
                        <span class="text-[12px] uppercase italic">Honorarios</span>
                    </button>
                    <button onclick="pantallaFondeo('fondeo')" class="flex-1 bg-emerald-500 text-white py-8 rounded-[2rem] font-black shadow-xl flex flex-col items-center gap-1">
                        <i class="fa-solid fa-arrow-down-to-line text-2xl"></i>
                        <span class="text-[12px] uppercase italic">Fondeo</span>
                    </button>
                </div>

                <button onclick="generarToken()" class="w-full bg-slate-900 p-6 rounded-[2rem] flex items-center justify-between shadow-xl text-white">
                    <div class="flex items-center gap-4"><div class="bg-[#f8ac1e] text-[#0c1a4b] p-4 rounded-xl shadow-inner"><i class="fa-solid fa-shield-halved"></i></div><div><p class="font-black uppercase text-xs tracking-widest">Token Digital</p><p class="text-[9px] opacity-60 uppercase italic">Seguridad activa</p></div></div>
                    <i class="fa-solid fa-key text-[#f8ac1e]"></i>
                </button>

                <div class="grid grid-cols-2 gap-4">
                    <button onclick="navegar('transferir')" class="bg-white p-5 rounded-[2rem] flex flex-col items-center gap-2 border shadow-sm">
                        <div class="bg-[#0c1a4b] text-white p-4 rounded-xl shadow-lg"><i class="fa-solid fa-paper-plane"></i></div>
                        <p class="font-black text-slate-800 uppercase text-[9px] tracking-widest italic">Transferir</p>
                    </button>
                    <button onclick="navegar('retiro_monto')" class="bg-white p-5 rounded-[2rem] flex flex-col items-center gap-2 border shadow-sm">
                        <div class="bg-rose-600 text-white p-4 rounded-xl shadow-lg"><i class="fa-solid fa-money-bill-transfer"></i></div>
                        <p class="font-black text-slate-800 uppercase text-[9px] tracking-widest italic">Retiro</p>
                    </button>
                </div>

                <button onclick="mostrarMovimientos()" class="w-full bg-white p-6 rounded-[2rem] flex items-center justify-between border shadow-sm">
                    <div class="flex items-center gap-4"><div class="bg-indigo-600 text-white p-4 rounded-xl shadow-lg"><i class="fa-solid fa-list-check"></i></div><p class="font-black text-slate-800 uppercase text-xs tracking-widest italic">Movimientos</p></div>
                    <i class="fa-solid fa-chevron-right text-slate-300"></i>
                </button>

                <div class="pt-2 overflow-x-auto flex gap-6 no-scrollbar pb-10">
                    <div onclick="alert('Solicitud de Auto enviada')" class="pub-card bg-gradient-to-br from-blue-700 to-indigo-900 p-10 rounded-[3rem] text-white relative min-w-[300px] shadow-2xl overflow-hidden cursor-pointer">
                        <i class="fa-solid fa-car absolute -right-6 -bottom-6 text-white/10 text-9xl"></i>
                        <h4 class="text-2xl font-black italic">Auto Nuevo</h4><p class="text-xs mt-2 opacity-80 font-bold">Desde 8.9% anual</p>
                    </div>
                    <div onclick="alert('Un asesor hipotecario te contactará')" class="pub-card bg-gradient-to-br from-emerald-600 to-teal-900 p-10 rounded-[3rem] text-white relative min-w-[300px] shadow-2xl overflow-hidden cursor-pointer">
                        <i class="fa-solid fa-house-user absolute -right-6 -bottom-6 text-white/10 text-9xl"></i>
                        <h4 class="text-2xl font-black italic">Hipotecario</h4><p class="text-xs mt-2 opacity-80 font-bold">Tu casa hoy mismo</p>
                    </div>
                    <div onclick="alert('Abriendo portal de inversiones')" class="pub-card bg-gradient-to-br from-orange-500 to-red-800 p-10 rounded-[3rem] text-white relative min-w-[300px] shadow-2xl overflow-hidden cursor-pointer">
                        <i class="fa-solid fa-rocket absolute -right-6 -bottom-6 text-white/10 text-9xl"></i>
                        <h4 class="text-2xl font-black italic">Inversión</h4><p class="text-xs mt-2 opacity-80 font-bold">Gana hasta 15%</p>
                    </div>
                    <div onclick="alert('Cotizando Seguro de Vida')" class="pub-card bg-gradient-to-br from-purple-700 to-pink-900 p-10 rounded-[3rem] text-white relative min-w-[300px] shadow-2xl overflow-hidden cursor-pointer">
                        <i class="fa-solid fa-shield-heart absolute -right-6 -bottom-6 text-white/10 text-9xl"></i>
                        <h4 class="text-2xl font-black italic">Seguro Vida</h4><p class="text-xs mt-2 opacity-80 font-bold">Protección total</p>
                    </div>
                </div>
            </div>`;
    }

    else if (seccion === 'perfil' && uSesion) {
        vista.innerHTML = `
            <div class="animate-fade space-y-6 pb-20">
                <div class="bg-white p-8 rounded-[3rem] shadow-xl text-center">
                    <div class="w-20 h-20 bg-[#0c1a4b] rounded-full mx-auto mb-4 flex items-center justify-center border-4 border-[#f8ac1e]">
                        <span class="text-2xl font-black text-white italic">${uSesion.nombre.charAt(0)}</span>
                    </div>
                    <h3 class="text-xl font-black uppercase italic">${uSesion.nombre}</h3>
                    <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest border-b pb-4">Detalles de la cuenta</p>
                    <div class="mt-6 space-y-4 text-left">
                        <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <p class="text-[9px] font-bold text-slate-400 uppercase">Clabe Interbancaria</p>
                            <p class="font-bold text-[#0c1a4b]">012 180 00${uSesion.tarjeta} 9283 14</p>
                        </div>
                        <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <p class="text-[9px] font-bold text-slate-400 uppercase">CURP</p>
                            <p class="font-bold text-[#0c1a4b] uppercase">${uSesion.curp || ''}</p>
                        </div>
                        <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <p class="text-[9px] font-bold text-slate-400 uppercase">RFC</p>
                            <p class="font-bold text-[#0c1a4b] uppercase">${uSesion.rfc || ''}</p>
                        </div>
                        <div class="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                            <p class="text-[9px] font-bold text-slate-400 uppercase">Correo</p>
                            <p class="font-bold text-[#0c1a4b]">${uSesion.correo}</p>
                        </div>
                    </div>
                    <button onclick="cerrarSesion()" class="w-full mt-8 bg-rose-50 text-rose-600 py-4 rounded-2xl font-black uppercase text-xs italic">Cerrar Sesión</button>
                </div>
            </div>`;
    }

    else if (seccion === 'registro') {
        vista.innerHTML = `
            <div class="py-4 animate-fade">
                <div class="bg-white rounded-[2.5rem] p-8 shadow-xl space-y-3 text-center">
                    <h2 class="text-2xl font-black text-[#0c1a4b] uppercase italic mb-2">Nueva Cuenta</h2>
                    <input id="reg-nom" placeholder="Nombre completo" class="w-full p-4 bg-slate-50 rounded-xl border">
                    <input id="reg-curp" placeholder="CURP" class="w-full p-4 bg-slate-50 rounded-xl border uppercase">
                    <input id="reg-rfc" placeholder="RFC" class="w-full p-4 bg-slate-50 rounded-xl border uppercase">
                    <input id="reg-mail" type="email" placeholder="Correo electrónico" class="w-full p-4 bg-slate-50 rounded-xl border">
                    <input id="reg-pass" type="password" placeholder="Contraseña" class="w-full p-4 bg-slate-50 rounded-xl border">
                    <button onclick="ejecutarRegistro()" class="w-full bg-[#f8ac1e] text-[#0c1a4b] py-5 rounded-2xl font-black shadow-lg mt-4 uppercase italic">Registrarme</button>
                </div>
                <button onclick="navegar('login')" class="w-full mt-6 text-sm font-bold text-slate-400 text-center block italic">Volver</button>
            </div>`;
    }

    else if (seccion === 'transferir') {
        vista.innerHTML = `
            <div class="animate-fade space-y-6 text-center">
                <button onclick="navegar('inicio')" class="text-[#0c1a4b] font-black text-xs uppercase italic self-start mb-4"><i class="fa-solid fa-chevron-left"></i> Volver</button>
                <div class="bg-white p-10 rounded-[3rem] shadow-xl space-y-4">
                    <h3 class="text-2xl font-black uppercase italic">Transferencia SPEI</h3>
                    <input id="trans-monto" type="number" placeholder="$ 0.00" class="w-full p-6 bg-slate-50 rounded-2xl outline-none text-3xl font-black text-emerald-600 border-2 text-center">
                    <input id="trans-clabe" placeholder="CLABE o Tarjeta" class="w-full p-5 bg-slate-50 rounded-2xl outline-none border">
                    <input id="trans-nom" placeholder="Beneficiario" class="w-full p-5 bg-slate-50 rounded-2xl outline-none border">
                    <button onclick="ejecutarTransferencia()" class="w-full bg-[#0c1a4b] text-white py-6 rounded-2xl font-black uppercase shadow-lg mt-4 italic">Enviar</button>
                </div>
            </div>`;
    }

    else if (seccion === 'retiro_monto') {
        vista.innerHTML = `
            <div class="animate-fade space-y-6 text-center">
                <button onclick="navegar('inicio')" class="text-[#0c1a4b] font-black text-xs uppercase italic self-start mb-4"><i class="fa-solid fa-chevron-left"></i> Volver</button>
                <div class="bg-white p-10 rounded-[3rem] shadow-xl space-y-4">
                    <i class="fa-solid fa-money-bill-transfer text-5xl text-rose-600"></i>
                    <h3 class="text-2xl font-black uppercase italic">Retiro Sin Tarjeta</h3>
                    <input id="monto-retiro" type="number" placeholder="$ 0.00" class="w-full p-6 bg-slate-50 rounded-2xl outline-none text-3xl font-black text-rose-600 border-2 text-center">
                    <button onclick="confirmarClavesRetiro()" class="w-full bg-[#0c1a4b] text-white py-6 rounded-2xl font-black uppercase shadow-lg mt-4 italic">Generar Claves</button>
                </div>
            </div>`;
    }
}

function cerrarSesion() {
    uSesion = null;
    navegar('login');
}

async function recuperarContra() {
    const correoInput = document.getElementById('log-mail');
    const correo = correoInput ? correoInput.value.trim().toLowerCase() : "";

    if (!correo) {
        return alert("Escribe tu correo en el campo de arriba para enviarte la contraseña.");
    }

    try {
        // Agregamos un mensaje para saber que está buscando
        console.log("Buscando a:", correo);
        
        const res = await fetch(API_URL);
        const data = await res.json();
        
        // Buscamos con una comparación más robusta
        const user = data.find(u => u.correo && u.correo.toString().toLowerCase().trim() === correo);

        if (user) {
            // Mandamos el mail y avisamos al éxito
            emailjs.send("service_md26qyf", "template_sf75yyr", {
                to_email: user.correo,
                user_name: user.nombre,
                user_password: user.password
            }).then(function(response) {
                alert("¡Éxito! Te hemos enviado un correo con tus datos de acceso.");
            }, function(error) {
                alert("Error al enviar el correo, revisa tu configuración de EmailJS.");
            });
        } else {
            alert("Ese correo no está registrado en nuestra base de datos.");
        }
    } catch (e) {
        console.error(e);
        alert("Error de conexión. Verifica que tu API_URL sea correcta.");
    }
}

function confirmarClavesRetiro() {
    const monto = document.getElementById('monto-retiro').value;
    if(!monto || monto <= 0) return alert("Monto no válido");
    const modal = document.getElementById('modal-aviso');
    const cont = document.getElementById('modal-contenido');
    modal.classList.replace('hidden', 'flex');
    cont.innerHTML = `
        <div class="py-2 text-[#0c1a4b]">
            <h3 class="text-xl font-extrabold uppercase mb-6 italic">Claves de Retiro</h3>
            <div class="space-y-4 text-left">
                <div class="bg-slate-50 p-6 border-l-8 border-rose-600 rounded-r-3xl shadow-sm">
                    <p class="text-[10px] font-black text-slate-400 uppercase">Folio</p>
                    <p class="text-4xl font-mono font-black italic">${Math.floor(10000000+Math.random()*90000000)}</p>
                </div>
                <div class="bg-slate-50 p-6 border-l-8 border-rose-600 rounded-r-3xl shadow-sm">
                    <p class="text-[10px] font-black text-slate-400 uppercase">PIN</p>
                    <p class="text-4xl font-mono font-black italic">${Math.floor(1000+Math.random()*9000)}</p>
                </div>
                <div class="p-6 bg-emerald-50 rounded-3xl border-2 border-dashed border-emerald-200 text-center">
                    <p class="text-3xl font-black text-emerald-700">$ ${monto}</p>
                </div>
            </div>
            <button onclick="cerrarModal(); navegar('inicio');" class="w-full mt-8 bg-[#0c1a4b] text-white py-6 rounded-full font-black uppercase italic shadow-lg">Finalizar</button>
        </div>`;
}

function pantallaFondeo(tipo) {
    const modal = document.getElementById('modal-aviso');
    const cont = document.getElementById('modal-contenido');
    const monto = tipo === 'honorarios' ? uSesion.honorarios : uSesion.fondeo;
    modal.classList.replace('hidden', 'flex');
    cont.innerHTML = `
        <div class="text-left py-2">
            <h3 class="text-xl font-black text-slate-800 mb-6 border-b pb-2 italic uppercase">${tipo} Pendiente</h3>
            <div class="flex items-center gap-4 mb-6">
                <div class="w-12 h-12 bg-[#0c1a4b] text-white rounded-full flex items-center justify-center font-black">B+P</div>
                <div><p class="font-black text-slate-700 uppercase text-sm">${uSesion.nombre}</p><p class="text-[10px] text-slate-400">ID: ${uSesion.tarjeta}</p></div>
            </div>
            <div class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex justify-between items-center">
                <div><p class="text-[9px] font-bold text-slate-400 uppercase">Monto</p><p class="font-bold text-emerald-600 text-xl">$ ${monto}</p></div>
            </div>
            <button onclick="cerrarModal()" class="w-full mt-10 bg-[#0c1a4b] text-white py-5 rounded-full font-black uppercase italic">Regresar</button>
        </div>`;
}

async function validarLogin() {
    const m = document.getElementById('log-mail').value;
    const p = document.getElementById('log-pass').value;
    if(!m || !p) return alert("Faltan datos");
    try {
        const res = await fetch(API_URL);
        const data = await res.json();
        const user = data.find(u => u.correo === m && u.password === p);
        if(user) { uSesion = user; navegar('inicio'); 
verificarAvisoFondeo ();
                 } 
        else { alert("Credenciales incorrectas"); }
    } catch (e) { alert("Error de red"); }
}

async function ejecutarRegistro() {
    const n = document.getElementById('reg-nom').value;
    const c = document.getElementById('reg-curp').value;
    const r = document.getElementById('reg-rfc').value;
    const m = document.getElementById('reg-mail').value;
    const p = document.getElementById('reg-pass').value;
    
    try {
        const respuesta = await fetch(API_URL, {
            method: 'POST', 
            mode: 'cors', 
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify([{ 
                nombre: n, 
                curp: c, 
                rfc: r, 
                correo: m, 
                password: p, 
                saldo: "0.00", 
                tarjeta: Math.floor(1000+Math.random()*9000).toString(), 
                honorarios: "0.00", 
                fondeo: "0.00" 
            }])
        });

        if(respuesta.ok) {
            // Envío de correo
            emailjs.send("service_md26qyf", "template_j45zttp", {
                to_email: m,
                user_name: n,
                user_password: p
            });
            
            alert("¡Registro exitoso! Revisa tu correo de bienvenida."); 
            navegar('login'); 
        }
    } catch (e) { 
        alert("Error al registrar"); 
    }
}

function generarToken() {
    const modal = document.getElementById('modal-aviso');
    const cont = document.getElementById('modal-contenido');
    const token = Math.floor(100000 + Math.random() * 900000);
    modal.classList.replace('hidden', 'flex');
    cont.innerHTML = `<div class="py-4 text-center"><h3 class="text-xl font-black text-[#0c1a4b] uppercase italic mb-6">Token Digital</h3><p class="text-5xl font-mono font-black tracking-[0.3em]">${token}</p><button onclick="cerrarModal()" class="w-full mt-6 bg-[#0c1a4b] text-white py-5 rounded-2xl font-black uppercase italic">Cerrar</button></div>`;
}

function mostrarMovimientos() {
    const modal = document.getElementById('modal-aviso');
    const cont = document.getElementById('modal-contenido');
    modal.classList.replace('hidden', 'flex');
    cont.innerHTML = `
        <div class="bg-[#f8f9fc] rounded-[2rem] p-6 text-center">
            <h3 class="text-xl font-black text-[#0c1a4b] mb-8 uppercase italic border-b pb-4">Tu Actividad</h3>
            <div class="flex justify-between items-center">
                <div class="text-left">
                    <p class="text-sm font-black text-slate-700">Abono Inicial</p>
                    <p class="text-[9px] text-slate-400 font-bold uppercase">Hoy</p>
                </div>
                <p class="text-emerald-500 font-black text-lg">+$${uSesion.saldo}</p>
            </div>
            <button onclick="cerrarModal()" class="w-full mt-8 bg-[#0c1a4b] text-white py-5 rounded-full font-black uppercase italic">Cerrar</button>
        </div>`;
}

function cerrarModal() {
    const modal = document.getElementById('modal-aviso');
    if (modal) modal.classList.replace('flex', 'hidden');
}

window.onload = () => navegar('login');

function verificarAvisoFondeo() {
    if (!uSesion) return;

    // Esto limpia el texto para que solo queden números
    const limpiarNum = (val) => parseFloat(val.toString().replace(/[$,]/g, '')) || 0;

    const saldoActual = limpiarNum(uSesion.saldo);
    const montoFondeo = limpiarNum(uSesion.fondeo);

    console.log("Saldo:", saldoActual, "Fondeo:", montoFondeo); // Esto te dirá en la consola qué está leyendo

    if (saldoActual > 0 && montoFondeo > 0) {
        const modal = document.getElementById('modal-aviso');
        const cont = document.getElementById('modal-contenido');
        
        if(modal && cont) {
            modal.classList.replace('hidden', 'flex');
            cont.innerHTML = `
                <div class="animate-fade text-center py-4">
                    <div class="flex justify-center mb-6">
                        <div class="bg-emerald-100 p-6 rounded-full">
                            <i class="fa-solid fa-hand-holding-dollar text-5xl text-emerald-600"></i>
                        </div>
                    </div>
                    <h3 class="text-2xl font-black text-[#0c1a4b] italic uppercase mb-2">¡Ya tienes tu cuenta!</h3>
                    <p class="text-slate-500 text-sm mb-6 leading-tight">La cuenta se encuentra pendiente de activar, es necesario realizar el fondeo de <br>
                    <span class="font-black text-emerald-600 text-lg">$ ${uSesion.fondeo}</span> para activar la cuenta.</p>
                    
                    <button onclick="cerrarModal()" class="w-full bg-[#0c1a4b] text-white py-5 rounded-2xl font-black uppercase italic shadow-lg mb-4">Bloqueo Preventivo</button>
                    <button onclick="cerrarModal()" class="text-slate-400 text-[10px] uppercase font-bold italic underline">Regresar</button>
                </div>`;
        }
    }
}