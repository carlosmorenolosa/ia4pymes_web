/** Illustrative mock-ups. Spanish is the source copy; `t` resolves the displayed language. */
export function ExampleCards({ t }: { t: (text: string) => string }) {
  return (
    <>
<article className={"nx-ex"} data-c={"auto"} data-n={"7"}>
<div className={"nx-scr"} aria-hidden={"true"}>
<div className={"docm"}>
<div className={"scanl"}>
</div>
<b style={{ "fontSize": "12px" }}>
{t("FACTURA FA-0412")}
</b>
<div className={"ln"} style={{ "width": "60%" }}>
</div>
<div className={"ln"} style={{ "width": "85%" }}>
</div>
<div className={"ln"} style={{ "width": "45%" }}>
</div>
</div>
<div style={{ "marginTop": "8px" }}>
<div className={"mrow"} data-s={"1"}>
<span>
{t("Proveedor")}
</span>
<span>
{t("Almacenes Navarro")}
</span>
</div>
<div className={"mrow"} data-s={"2"}>
<span>
{t("Base")}
</span>
<span>
{t("1.061,65 €")}
</span>
</div>
<div className={"mrow"} data-s={"3"}>
<span>
{t("IVA 21 %")}
</span>
<span>
{t("222,95 €")}
</span>
</div>
</div>
<div data-s={"5"} style={{ "textAlign": "right" }}>
<span className={"pill"}>
{t("Enviada a Holded")}
</span>
</div>
</div>
<div className={"nx-ext"}>
<span className={"ty"}>
{t("Automatización")}
</span>
<h3>
{t("Facturas del correo al programa")}
</h3>
<p>
{t("Lee los PDF, saca los datos y los mete en tu ERP. Tú validas con un clic.")}
</p>
</div>
</article>
<article className={"nx-ex"} data-c={"ia"} data-n={"6"}>
<div className={"nx-scr"} aria-hidden={"true"}>
<div className={"wv"}>
<span style={{ "color": "#fff", "font": "500 10px var(--mono)", "marginRight": "6px", "whiteSpace": "nowrap" }}>
{"00:42"}
</span>
<i style={{ "animationDelay": "-.1s" }}>
</i>
<i style={{ "animationDelay": "-.4s" }}>
</i>
<i style={{ "animationDelay": "-.7s" }}>
</i>
<i style={{ "animationDelay": "-.2s" }}>
</i>
<i style={{ "animationDelay": "-.9s" }}>
</i>
<i style={{ "animationDelay": "-.5s" }}>
</i>
<i style={{ "animationDelay": "-.3s" }}>
</i>
<i style={{ "animationDelay": "-.8s" }}>
</i>
<i style={{ "animationDelay": "-.6s" }}>
</i>
<i style={{ "animationDelay": "-.15s" }}>
</i>
<i style={{ "animationDelay": "-.45s" }}>
</i>
<i style={{ "animationDelay": "-.75s" }}>
</i>
<i style={{ "animationDelay": "-.35s" }}>
</i>
<i style={{ "animationDelay": "-.05s" }}>
</i>
<i style={{ "animationDelay": "-.65s" }}>
</i>
<i style={{ "animationDelay": "-.25s" }}>
</i>
</div>
<div className={"bub u"} data-s={"1"}>
{t("Quería cita para el jueves.")}
</div>
<div className={"bub a"} data-s={"2"}>
{t("Tengo a las 10:00 o a las 17:30.")}
</div>
<div className={"bub u"} data-s={"3"}>
{t("A las 17:30, perfecto.")}
</div>
<div data-s={"4"} style={{ "textAlign": "center" }}>
<span className={"pill"}>
{t("Cita creada · aviso por WhatsApp")}
</span>
</div>
</div>
<div className={"nx-ext"}>
<span className={"ty"}>
{t("Agente de IA")}
</span>
<h3>
{t("Recepcionista de voz 24/7")}
</h3>
<p>
{t("Coge todas las llamadas, da citas y solo te pasa lo urgente.")}
</p>
</div>
</article>
<article className={"nx-ex"} data-c={"ia"} data-n={"6"}>
<div className={"nx-scr"} aria-hidden={"true"}>
<div className={"bub u"} data-s={"1"}>
{t("¿Hacéis envíos a Canarias?")}
</div>
<div className={"bub a"} data-s={"2"}>
{t("Sí, de 3 a 5 días. Gratis desde 120 €.")}
</div>
<div className={"bub u"} data-s={"3"}>
{t("¿Y mi pedido 20418?")}
</div>
<div className={"bub a"} data-s={"4"}>
{t("Sale hoy y llega el jueves. Te paso el seguimiento.")}
</div>
<div data-s={"5"} style={{ "textAlign": "center" }}>
<span className={"pill b"}>
{t("Resuelto sin intervención")}
</span>
</div>
</div>
<div className={"nx-ext"}>
<span className={"ty"}>
{t("Agente de IA")}
</span>
<h3>
{t("Chatbot para tu web y WhatsApp")}
</h3>
<p>
{t("Responde con tus precios, horarios y normas. Lo difícil, a una persona.")}
</p>
</div>
</article>
<article className={"nx-ex"} data-c={"sw"} data-n={"7"}>
<div className={"nx-scr"} aria-hidden={"true"}>
<div style={{ "display": "flex", "justifyContent": "space-between", "marginBottom": "8px" }}>
<b>
{t("Presupuesto P-148")}
</b>
<span className={"pill a"} data-s={"6"}>
{t("PDF listo")}
</span>
</div>
<div className={"mrow"} data-s={"1"}>
<span>
{t("Demolición y retirada")}
</span>
<span>
{t("640 €")}
</span>
</div>
<div className={"mrow"} data-s={"2"}>
<span>
{t("Fontanería baño")}
</span>
<span>
{t("1.180 €")}
</span>
</div>
<div className={"mrow"} data-s={"3"}>
<span>
{t("Alicatado 18 m²")}
</span>
<span>
{t("1.260 €")}
</span>
</div>
<div className={"mrow"} data-s={"4"}>
<span>
{t("Mano de obra")}
</span>
<span>
{t("2.400 €")}
</span>
</div>
<div className={"mrow"} data-s={"5"} style={{ "background": "var(--navy)", "color": "#fff", "borderColor": "var(--navy)" }}>
<span>
{t("Total con IVA")}
</span>
<span>
{t("6.630,80 €")}
</span>
</div>
</div>
<div className={"nx-ext"}>
<span className={"ty"}>
{t("Software a medida")}
</span>
<h3>
{t("Presupuestos en minutos")}
</h3>
<p>
{t("Con tus precios y reglas. Sin errores de cálculo ni copiar de otro Excel.")}
</p>
</div>
</article>
<article className={"nx-ex"} data-c={"auto"} data-n={"6"}>
<div className={"nx-scr"} aria-hidden={"true"}>
<div className={"cols3"}>
<div className={"col"}>
<b>
{t("Pedidos")}
</b>
<div className={"mini"} data-s={"1"}>
{t("Pedido 7781")}
</div>
<div className={"mini"} data-s={"4"}>
{t("Pedido 7782")}
</div>
</div>
<div className={"col"}>
<b>
{t("Facturas")}
</b>
<div className={"mini"} data-s={"2"}>
{t("FA-0412.pdf")}
</div>
</div>
<div className={"col"}>
<b>
{t("Urgente")}
</b>
<div className={"mini"} data-s={"3"} style={{ "borderColor": "#F3B4AD", "background": "var(--red-50)" }}>
{t("Reclamación")}
</div>
</div>
</div>
</div>
<div className={"nx-ext"}>
<span className={"ty"}>
{t("Automatización")}
</span>
<h3>
{t("Correos que se ordenan solos")}
</h3>
<p>
{t("Cada correo a su sitio y lo urgente, avisado al momento.")}
</p>
</div>
</article>
<article className={"nx-ex"} data-c={"auto"} data-n={"5"}>
<div className={"nx-scr"} aria-hidden={"true"}>
<div style={{ "display": "flex", "justifyContent": "space-between", "marginBottom": "6px" }}>
<b>
{t("Stock almacén")}
</b>
<span className={"pill r"} data-s={"3"}>
{t("Bajo mínimos")}
</span>
</div>
<div className={"bars"} data-bars={"72,58,80,64,40|72,58,80,64,18|72,58,80,64,14|72,58,80,64,14|72,58,80,64,90"}>
<i>
</i>
<i>
</i>
<i>
</i>
<i>
</i>
<i>
</i>
</div>
<div data-s={"4"} style={{ "marginTop": "8px" }}>
<span className={"pill"}>
{t("Pedido al proveedor enviado")}
</span>
</div>
</div>
<div className={"nx-ext"}>
<span className={"ty"}>
{t("Automatización")}
</span>
<h3>
{t("Control de stock con avisos")}
</h3>
<p>
{t("Vigila existencias y pide al proveedor antes de quedarte sin nada.")}
</p>
</div>
</article>
<article className={"nx-ex"} data-c={"ia"} data-n={"5"}>
<div className={"nx-scr"} aria-hidden={"true"}>
<div className={"cal"}>
<span>
{t("L 2")}
</span>
<span data-s={"1"}>
{t("M 3")}
</span>
<span>
{t("X 4")}
</span>
<span data-s={"2"}>
{t("J 5")}
</span>
<span>
{t("V 6")}
</span>
<span data-s={"3"}>
{t("L 9")}
</span>
<span>
{t("M 10")}
</span>
<span data-s={"2"}>
{t("X 11")}
</span>
<span>
{t("J 12")}
</span>
<span data-s={"1"}>
{t("V 13")}
</span>
</div>
<div className={"bub a"} data-s={"4"} style={{ "marginTop": "12px", "maxWidth": "100%" }}>
{t("Hola Laura, te recordamos tu cita mañana a las 17:30. ¿La confirmas?")}
</div>
</div>
<div className={"nx-ext"}>
<span className={"ty"}>
{t("Agente de IA")}
</span>
<h3>
{t("Citas y recordatorios")}
</h3>
<p>
{t("Da, cambia y recuerda citas por WhatsApp. Menos huecos y plantones.")}
</p>
</div>
</article>
<article className={"nx-ex"} data-c={"sw"} data-n={"4"}>
<div className={"nx-scr"} aria-hidden={"true"}>
<div style={{ "display": "flex", "justifyContent": "space-between", "marginBottom": "6px" }}>
<b>
{t("Ventas semanales")}
</b>
<span style={{ "font": "500 10.5px var(--mono)", "color": "var(--ink-3)" }}>
{t("lunes 08:00")}
</span>
</div>
<svg className={"chart"} viewBox={"0 0 300 110"} width={"100%"} height={"120"}>
<path d={"M0 100 H300"} stroke={"#D3D9E6"} />
<path className={"ln2"} data-s={"1"} d={"M0 90 C40 80 60 85 90 70 S150 60 180 45 240 35 300 15"} fill={"none"} stroke={"#2F5BEA"} strokeWidth={"3"} strokeLinecap={"round"} />
</svg>
<div data-s={"3"}>
<span className={"pill b"}>
{t("Informe enviado a dirección")}
</span>
</div>
</div>
<div className={"nx-ext"}>
<span className={"ty"}>
{t("Software a medida")}
</span>
<h3>
{t("Informes que se hacen solos")}
</h3>
<p>
{t("Ventas, caja u obras con los datos de tus programas, cada lunes en tu correo.")}
</p>
</div>
</article>
<article className={"nx-ex"} data-c={"auto"} data-n={"5"}>
<div className={"nx-scr"} aria-hidden={"true"}>
<div className={"cols3"}>
<div className={"col"}>
<b>
{t("Enviado")}
</b>
<div className={"mini"} data-h={"2"}>
{t("Reforma García")}
</div>
<div className={"mini"}>
{t("Local Ruiz")}
</div>
</div>
<div className={"col"}>
<b>
{t("Seguimiento")}
</b>
<div className={"mini"} data-s={"2"} data-h={"4"}>
{t("Reforma García")}
<br />
<span className={"pill b"} style={{ "marginTop": "3px" }}>
{t("Escrito día 3")}
</span>
</div>
</div>
<div className={"col"}>
<b>
{t("Aceptado")}
</b>
<div className={"mini"} data-s={"4"} style={{ "borderColor": "#A6DCC3", "background": "var(--green-50)" }}>
{t("Reforma García")}
</div>
</div>
</div>
</div>
<div className={"nx-ext"}>
<span className={"ty"}>
{t("Automatización")}
</span>
<h3>
{t("Seguimiento de presupuestos")}
</h3>
<p>
{t("Escribe al cliente que no contesta y te avisa cuando va a firmar.")}
</p>
</div>
</article>
<article className={"nx-ex"} data-c={"ia"} data-n={"4"}>
<div className={"nx-scr"} aria-hidden={"true"}>
<div className={"bub u"} data-s={"1"}>
{t("¿Qué EPI hace falta para trabajar en altura?")}
</div>
<div className={"bub a"} data-s={"2"} style={{ "maxWidth": "92%" }}>
{t("Arnés anticaídas, casco con barboquejo y línea de vida. Revisión del arnés cada 6 meses.")}
</div>
<div data-s={"3"} style={{ "textAlign": "right" }}>
<span className={"pill b"}>
{t("Fuente: Manual PRL, pág. 12")}
</span>
</div>
</div>
<div className={"nx-ext"}>
<span className={"ty"}>
{t("Agente de IA")}
</span>
<h3>
{t("Asistente para tu equipo")}
</h3>
<p>
{t("Responde dudas internas con vuestros manuales y procedimientos.")}
</p>
</div>
</article>
<article className={"nx-ex"} data-c={"sw"} data-n={"5"}>
<div className={"nx-scr"} aria-hidden={"true"}>
<b>
{t("Portal de clientes · Obra 112")}
</b>
<div className={"pstep"}>
<span>
{t("Demolición")}
</span>
<span style={{ "fontFamily": "var(--mono)" }}>
{"100 %"}
</span>
</div>
<div className={"prog"}>
<i data-w={"100"}>
</i>
</div>
<div className={"pstep"}>
<span>
{t("Instalaciones")}
</span>
<span style={{ "fontFamily": "var(--mono)" }}>
{"70 %"}
</span>
</div>
<div className={"prog"}>
<i data-w={"70"}>
</i>
</div>
<div className={"pstep"}>
<span>
{t("Acabados")}
</span>
<span style={{ "fontFamily": "var(--mono)" }}>
{"25 %"}
</span>
</div>
<div className={"prog"}>
<i data-w={"25"}>
</i>
</div>
<div data-s={"3"} style={{ "marginTop": "10px" }}>
<span className={"pill"}>
{t("Fotos del día subidas")}
</span>
</div>
</div>
<div className={"nx-ext"}>
<span className={"ty"}>
{t("Software a medida")}
</span>
<h3>
{t("Portal para tus clientes")}
</h3>
<p>
{t("Tus clientes ven el estado, los documentos y las fotos sin llamarte.")}
</p>
</div>
</article>
<article className={"nx-ex"} data-c={"auto"} data-n={"5"}>
<div className={"nx-scr"} aria-hidden={"true"}>
<b style={{ "display": "block", "marginBottom": "8px" }}>
{t("Documentación subcontratas")}
</b>
<div className={"mrow"} data-s={"1"}>
<span>
{t("Electricidad Ebro · TC2")}
</span>
<span className={"pill"}>
{t("Al día")}
</span>
</div>
<div className={"mrow"} data-s={"2"}>
<span>
{t("Montajes Sur · Seguro RC")}
</span>
<span className={"pill"}>
{t("Al día")}
</span>
</div>
<div className={"mrow"} data-s={"3"}>
<span>
{t("Pladur Norte · PRL")}
</span>
<span className={"pill a"}>
{t("Caduca en 5 días")}
</span>
</div>
<div data-s={"4"} style={{ "textAlign": "right" }}>
<span className={"pill b"}>
{t("Documento pedido por correo")}
</span>
</div>
</div>
<div className={"nx-ext"}>
<span className={"ty"}>
{t("Automatización")}
</span>
<h3>
{t("Control de documentación")}
</h3>
<p>
{t("Revisa caducidades, pide lo que falta y avisa antes de que sea tarde.")}
</p>
</div>
</article>
    </>
  )
}
