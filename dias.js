/**
 * ============================================================================
 * ARCHIVO DE DATOS DEL CALENDARIO: "Nuestro Diciembre"
 * ============================================================================
 * Aquí puedes editar fácilmente el contenido de cada uno de los 25 días.
 *
 * INSTRUCCIONES:
 * 1. Si quieres usar 24 días en lugar de 25, cambia TOTAL_DIAS a 24.
 * 2. Para cada día, edita:
 *    - titulo: El título emotivo que aparece en la carta.
 *    - mensaje: Tu nota o recuerdo. Puedes usar saltos de línea normales
 *      usando comillas invertidas (` `) como en los ejemplos de abajo.
 *    - imagen: Ruta de la foto dentro de la carpeta "imagenes/"
 *      Ejemplo: "imagenes/dia-01.jpg"
 *      Si ese día solo lleva texto, déjalo vacío: ""
 * ============================================================================
 */

const TOTAL_DIAS = 25;

const DIAS_ADVIENTO = [
  {
    dia: 1,
    titulo: "El comienzo de nuestro diciembre",
    mensaje: `Hoy empieza la cuenta regresiva más bonita del año.

Quise hacer este pequeño rincón para ti, para que cada mañana tengas un recordatorio de lo mucho que te quiero y de todo lo que hemos construido juntos.

Abre una puerta cada día. Esto apenas comienza.`,
    imagen: ""
  },
  {
    dia: 2,
    titulo: "Tu risa en mis días largos",
    mensaje: `A veces el día se vuelve pesado, pero basta un mensaje tuyo o escuchar tu risa para que todo vuelva a su lugar.

Gracias por ser mi calma y mi lugar favorito sin importar dónde estemos.`,
    imagen: ""
  },
  {
    dia: 3,
    titulo: "Un café y nosotros",
    mensaje: `Me encanta cómo los planes más simples contigo se sienten especiales.

No hace falta nada extraordinario cuando estoy a tu lado; hasta compartir un café en silencio se vuelve un recuerdo que guardo con cariño.`,
    imagen: ""
  },
  {
    dia: 4,
    titulo: "Pequeños detalles",
    mensaje: `Hoy solo quería recordarte lo mucho que admiro tu forma de ver la vida, tu paciencia y la luz que le pones a todo lo que haces.`,
    imagen: ""
  },
  {
    dia: 5,
    titulo: "Nuestras canciones",
    mensaje: `Cada vez que suena esa canción que tanto nos gusta, es imposible no sonreír y pensar en ti.`,
    imagen: ""
  },
  {
    dia: 6,
    titulo: "Lo que viene",
    mensaje: `Me emociona todo lo que nos falta por vivir, los lugares por conocer y los diciembres que todavía nos quedan por celebrar juntos.`,
    imagen: ""
  },
  {
    dia: 7,
    titulo: "Motivos para agradecer",
    mensaje: `Si hiciera una lista de las mejores cosas que me han pasado, tú estarías en los primeros lugares sin dudarlo.`,
    imagen: ""
  },
  {
    dia: 8,
    titulo: "Tu mirada",
    mensaje: `Hay miradas que dicen más que mil palabras, y la tuya siempre me hace sentir en casa.`,
    imagen: ""
  },
  {
    dia: 9,
    titulo: "A mitad de camino",
    mensaje: `Ya llevamos nueve días abriendo puertitas, y cada una tiene un pedacito de lo que siento por ti.`,
    imagen: ""
  },
  {
    dia: 10,
    titulo: "Día 10",
    mensaje: `Escribe aquí tu mensaje especial para el 10 de diciembre.`,
    imagen: ""
  },
  {
    dia: 11,
    titulo: "Día 11",
    mensaje: `Escribe aquí tu mensaje especial para el 11 de diciembre.`,
    imagen: ""
  },
  {
    dia: 12,
    titulo: "Día 12",
    mensaje: `Escribe aquí tu mensaje especial para el 12 de diciembre.`,
    imagen: ""
  },
  {
    dia: 13,
    titulo: "Día 13",
    mensaje: `Escribe aquí tu mensaje especial para el 13 de diciembre.`,
    imagen: ""
  },
  {
    dia: 14,
    titulo: "Nuevo día, nuevo orgullo",
    mensaje: `Hoy quiero detenerme a decirte lo orgulloso que estoy de ti. No solo por lo linda que eres y lo bien que la pasamos juntos, sino por la persona que vas siendo cada día, por cómo avanzas, por tu forma de ser y por lo que logras incluso en los días más pesados. A veces uno se queda en las ideas normalitas (como en vernos en el parque, reírnos, jugar o coincidir en un rato tranquilo), pero cuando miro todo lo que haces y cómo sigues adelante, me da muchísima admiración ver tu esfuerzo y tu luz propia 
Que sepas que aquí tienes a alguien que celebra cada paso tuyo y que se siente genuinamente orgulloso de caminar a tu lado`,
    imagen: ""
  },
  {
    dia: 15,
    titulo: "Día 15",
    mensaje: `Escribe aquí tu mensaje especial para el 15 de diciembre.`,
    imagen: ""
  },
  {
    dia: 16,
    titulo: "Día 16",
    mensaje: `Escribe aquí tu mensaje especial para el 16 de diciembre.`,
    imagen: ""
  },
  {
    dia: 17,
    titulo: "Día 17",
    mensaje: `Escribe aquí tu mensaje especial para el 17 de diciembre.`,
    imagen: ""
  },
  {
    dia: 18,
    titulo: "Día 18",
    mensaje: `Escribe aquí tu mensaje especial para el 18 de diciembre.`,
    imagen: ""
  },
  {
    dia: 19,
    titulo: "Día 19",
    mensaje: `Escribe aquí tu mensaje especial para el 19 de diciembre.`,
    imagen: ""
  },
  {
    dia: 20,
    titulo: "Día 20",
    mensaje: `Escribe aquí tu mensaje especial para el 20 de diciembre.`,
    imagen: ""
  },
  {
    dia: 21,
    titulo: "Día 21",
    mensaje: `Escribe aquí tu mensaje especial para el 21 de diciembre.`,
    imagen: ""
  },
  {
    dia: 22,
    titulo: "Día 22",
    mensaje: `Escribe aquí tu mensaje especial para el 22 de diciembre.`,
    imagen: ""
  },
  {
    dia: 23,
    titulo: "Día 23",
    mensaje: `Escribe aquí tu mensaje especial para el 23 de diciembre.`,
    imagen: ""
  },
  {
    dia: 24,
    titulo: "Nochebuena contigo",
    mensaje: `Llegó la Nochebuena. Gracias por hacer de este año uno de los más bonitos de mi vida. Feliz Navidad, mi amor.`,
    imagen: ""
  },
  {
    dia: 25,
    titulo: "Feliz Navidad",
    mensaje: `El mejor regalo de este diciembre eres tú. Te quiero hoy y siempre.`,
    imagen: ""
  }
];
