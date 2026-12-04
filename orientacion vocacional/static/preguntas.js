// Banco de preguntas (documento "Banco de preguntas y métrica").
// Los id coinciden con los hechos de motor.py. No los cambies.

const SECCIONES = {
  intereses: {
    instruccion: "Imagina que pudieras elegir. ¿Qué tanto te gustaría hacer cada una de estas actividades? No pienses si sabes hacerla o si ganarías dinero, solo si te gustaría.",
    encabezado: "¿Qué tanto te gustaría…?",
    etiquetas: ["Me disgustaría mucho", "Me disgustaría", "No estoy seguro(a)", "Me gustaría", "Me gustaría mucho"],
  },
  aptitudes: {
    instruccion: "Responde pensando en lo que realmente te pasa, no en lo que te gustaría que pasara.",
    encabezado: "En comparación con otros jóvenes de tu edad, ¿qué tan fácil se te hace…?",
    etiquetas: ["Mucho más difícil que a los demás", "Algo más difícil que a los demás", "Igual que a los demás", "Algo más fácil que a los demás", "Mucho más fácil que a los demás"],
  },
};

// 30 preguntas de intereses, en el orden de aparición (ciclo R-I-A-S-E-C)
const intereses = [
  {
    "id": "i_realista_1",
    "texto": "Construir muebles, como gabinetes de cocina."
  },
  {
    "id": "i_investigativo_1",
    "texto": "Desarrollar un medicamento nuevo."
  },
  {
    "id": "i_artistico_1",
    "texto": "Escribir libros u obras de teatro."
  },
  {
    "id": "i_social_1",
    "texto": "Ayudar a personas con problemas personales o emocionales."
  },
  {
    "id": "i_emprendedor_1",
    "texto": "Dirigir un departamento dentro de una empresa grande."
  },
  {
    "id": "i_convencional_1",
    "texto": "Instalar un programa en las computadoras de una red grande."
  },
  {
    "id": "i_realista_2",
    "texto": "Reparar aparatos del hogar."
  },
  {
    "id": "i_investigativo_2",
    "texto": "Estudiar formas de reducir la contaminación del agua."
  },
  {
    "id": "i_artistico_2",
    "texto": "Componer o arreglar música."
  },
  {
    "id": "i_social_2",
    "texto": "Orientar a otras personas sobre qué carrera o trabajo elegir."
  },
  {
    "id": "i_emprendedor_2",
    "texto": "Iniciar tu propio negocio."
  },
  {
    "id": "i_convencional_2",
    "texto": "Usar una calculadora para hacer cuentas."
  },
  {
    "id": "i_realista_3",
    "texto": "Armar piezas electrónicas."
  },
  {
    "id": "i_investigativo_3",
    "texto": "Hacer experimentos de química."
  },
  {
    "id": "i_artistico_3",
    "texto": "Crear efectos especiales para películas."
  },
  {
    "id": "i_social_3",
    "texto": "Dar terapia de rehabilitación física."
  },
  {
    "id": "i_emprendedor_3",
    "texto": "Negociar contratos comerciales."
  },
  {
    "id": "i_convencional_3",
    "texto": "Llevar registros de los envíos y recepciones de mercancía."
  },
  {
    "id": "i_realista_4",
    "texto": "Manejar un camión para repartir paquetes."
  },
  {
    "id": "i_investigativo_4",
    "texto": "Examinar muestras de sangre con un microscopio."
  },
  {
    "id": "i_artistico_4",
    "texto": "Pintar escenografías para obras de teatro."
  },
  {
    "id": "i_social_4",
    "texto": "Hacer trabajo voluntario en una organización sin fines de lucro."
  },
  {
    "id": "i_emprendedor_4",
    "texto": "Lanzar al mercado una nueva línea de ropa."
  },
  {
    "id": "i_convencional_4",
    "texto": "Hacer el inventario de materiales con una computadora de mano."
  },
  {
    "id": "i_realista_5",
    "texto": "Revisar la calidad de unas piezas antes de enviarlas."
  },
  {
    "id": "i_investigativo_5",
    "texto": "Crear una forma de predecir mejor el clima."
  },
  {
    "id": "i_artistico_5",
    "texto": "Escribir guiones para cine o televisión."
  },
  {
    "id": "i_social_5",
    "texto": "Dar clases a un grupo de preparatoria."
  },
  {
    "id": "i_emprendedor_5",
    "texto": "Vender mercancía en una tienda departamental."
  },
  {
    "id": "i_convencional_5",
    "texto": "Sellar, clasificar y repartir el correo de una organización."
  }
];

// 30 preguntas de aptitudes (la app las mezcla al azar)
const aptitudes = [
  {
    "id": "a_razonamiento_verbal_1",
    "texto": "Entender un texto desde la primera lectura."
  },
  {
    "id": "a_razonamiento_verbal_2",
    "texto": "Defender una idea con argumentos claros en un debate o discusión."
  },
  {
    "id": "a_razonamiento_verbal_3",
    "texto": "Escribir un texto, como un ensayo o un cuento, de forma clara."
  },
  {
    "id": "a_razonamiento_abstracto_1",
    "texto": "Descubrir qué sigue en una serie de figuras, símbolos o números."
  },
  {
    "id": "a_razonamiento_abstracto_2",
    "texto": "Encontrar la regla que relaciona un conjunto de datos."
  },
  {
    "id": "a_razonamiento_abstracto_3",
    "texto": "Predecir las consecuencias de una situación a partir de los datos que tienes."
  },
  {
    "id": "a_mecanica_1",
    "texto": "Descubrir cómo funciona un aparato al verlo o desarmarlo."
  },
  {
    "id": "a_mecanica_2",
    "texto": "Armar o reparar un objeto o un aparato."
  },
  {
    "id": "a_mecanica_3",
    "texto": "Comprender cómo funcionan palancas, poleas, engranes u otros mecanismos."
  },
  {
    "id": "a_memoria_1",
    "texto": "Recordar instrucciones o pasos sin consultarlos varias veces."
  },
  {
    "id": "a_memoria_2",
    "texto": "Aprenderte de memoria vocabulario, fórmulas o normas."
  },
  {
    "id": "a_memoria_3",
    "texto": "Retener nombres, datos o códigos."
  },
  {
    "id": "a_interpersonal_1",
    "texto": "Escuchar con atención a alguien y comprender cómo se siente."
  },
  {
    "id": "a_interpersonal_2",
    "texto": "Expresar lo que piensas de forma clara, sincera y respetuosa."
  },
  {
    "id": "a_interpersonal_3",
    "texto": "Resolver un desacuerdo con otra persona sin llegar a una pelea."
  },
  {
    "id": "a_destreza_manual_1",
    "texto": "Armar o ensamblar piezas pequeñas."
  },
  {
    "id": "a_destreza_manual_2",
    "texto": "Dibujar, recortar o construir con movimientos finos y precisos."
  },
  {
    "id": "a_destreza_manual_3",
    "texto": "Manejar herramientas o instrumentos con las manos con precisión."
  },
  {
    "id": "a_razonamiento_numerico_1",
    "texto": "Hacer sumas, restas, multiplicaciones y divisiones con rapidez y sin errores."
  },
  {
    "id": "a_razonamiento_numerico_2",
    "texto": "Calcular mentalmente, por ejemplo precios, descuentos o el cambio."
  },
  {
    "id": "a_razonamiento_numerico_3",
    "texto": "Elegir el método correcto para resolver un problema de matemáticas."
  },
  {
    "id": "a_espacial_1",
    "texto": "Imaginar cómo se ve un objeto desde otro ángulo."
  },
  {
    "id": "a_espacial_2",
    "texto": "Girar mentalmente una figura o un objeto."
  },
  {
    "id": "a_espacial_3",
    "texto": "Imaginar en tres dimensiones un objeto a partir de un dibujo o un plano."
  },
  {
    "id": "a_creatividad_1",
    "texto": "Inventar ideas originales para resolver un problema."
  },
  {
    "id": "a_creatividad_2",
    "texto": "Expresarte de forma original con palabras, imágenes, música, movimiento o diseño."
  },
  {
    "id": "a_creatividad_3",
    "texto": "Notar detalles que otras personas pasan por alto y convertirlos en ideas nuevas."
  },
  {
    "id": "a_pensamiento_computacional_1",
    "texto": "Dividir un problema grande en partes más pequeñas y manejables."
  },
  {
    "id": "a_pensamiento_computacional_2",
    "texto": "Notar que algo se repite y encontrar la manera de simplificarlo."
  },
  {
    "id": "a_pensamiento_computacional_3",
    "texto": "Escribir los pasos exactos para resolver una tarea, como una receta o un instructivo."
  }
];

// Preguntas de control: no puntúan. "esperado" es la opción que se debe marcar.
const controles = {
  intereses: { id: "c1", texto: "Para esta pregunta, selecciona la opción “Me gustaria mucho”.", esperado: 5 },
  aptitudes: { id: "c2", texto: "Para esta pregunta, selecciona la opción “Igual que a los demás”.", esperado: 3 },
};