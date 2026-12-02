export const spanishMarketLandingPages = [
  {
    slug: 'chile',
    name: 'Chile',
    title: 'Ropa deportiva al por mayor y marca privada para Chile | Fitclo',
    headline: 'Ropa deportiva al por mayor para marcas y tiendas de Chile',
    description: 'Compra conjuntos de yoga y gimnasio para Chile desde China. Revisa modelos en stock, tallas, muestras, marca privada y condiciones de envío.',
    lead: 'Fitclo fabrica en Guangzhou, China. Para una primera colección en Chile, parte de referencias con SKU, confirma el stock por talla y color, y compara el coste de añadir tu marca con el de desarrollar una prenda propia.',
    message: 'Hola Fitclo, estoy preparando un pedido para Chile. Quiero cotizar modelos, cantidades por talla y color, personalización y entrega a mi comuna.',
    sections: [
      ['Prepara un surtido para tu tienda en Chile', 'Empieza con un conjunto principal y una prenda que pueda venderse por separado, por ejemplo un legging o un top. Pide la tabla de medidas de cada modelo y comprueba el ajuste con una muestra antes de publicar tu guía de tallas. Si el conjunto necesita tallas diferentes arriba y abajo, consulta si se pueden combinar para esos SKU.'],
      ['Define el precio con la entrega cotizada', 'Indica la ciudad, comuna y código postal de recepción. Pide que la oferta separe prendas, personalización y transporte, e indique el Incoterm y el lugar convenido. Confirma con tu agente quién tramita la importación y qué conceptos quedan fuera de la oferta.'],
      ['Asegura que tu catálogo refleje lo que puedes reponer', 'Registra los SKU y el reparto aprobado por color y talla antes de lanzar la colección. Para una reposición, pide una nueva comprobación de disponibilidad y revisa cualquier cambio de tejido o acabado antes de publicar otra preventa.'],
    ],
    questions: [
      ['¿Puedo pedir un conjunto con tallas distintas de top y legging?', 'Depende de cómo se comercialice la referencia y del stock de cada prenda. Envía los SKU y el reparto deseado para confirmar cómo se puede preparar el pedido.'],
      ['¿Qué datos debo enviar para recibir una cotización para Chile?', 'Incluye SKU, total por color y talla, necesidades de marca, fecha objetivo, ciudad, comuna y código postal. Si ya tienes un agente de carga, indica el lugar de entrega y las condiciones que necesitas comparar.'],
    ],
    guide: ['/es/guias/moq-ropa-deportiva/', 'Consulta la guía de pedido mínimo'],
  },
  {
    slug: 'venezuela',
    name: 'Venezuela',
    title: 'Ropa deportiva de marca privada y stock para Venezuela | Fitclo',
    headline: 'Ropa deportiva de marca privada para compradores de Venezuela',
    description: 'Selecciona ropa deportiva en stock, consulta personalización y prepara una cotización de envío directo o entrega a un agente de carga para Venezuela.',
    lead: 'Fitclo fabrica en Guangzhou, China. Si compras para Venezuela, confirma el stock y la personalización de cada modelo antes de comparar opciones logísticas. Indica desde la primera consulta si necesitas cotizar hasta Venezuela o si ya trabajas con un agente de carga.',
    message: 'Hola Fitclo, estoy preparando un pedido para Venezuela. Quiero consultar modelos, cantidades, logo y transporte. Mi destino final o dirección del agente es:',
    sections: [
      ['Aclara dónde debe entregarse el pedido', 'Para comparar alternativas, facilita el destino final en Venezuela y, si corresponde, la dirección completa e instrucciones de recepción de tu agente. Pide que la cotización indique el lugar exacto donde acaba la entrega y quién organiza cada tramo.'],
      ['Prepara la recepción con tu agente de carga', 'Antes del despacho, confirma si el agente requiere un código de cliente, marcas en las cajas, una cita de entrega o datos concretos en la factura y la lista de empaque. Solicita número de cajas, medidas y peso para que el operador pueda cotizar el tramo siguiente.'],
      ['Aprueba el producto antes de cotizar el lote final', 'Envía el reparto por modelo, color y talla, el archivo de tu logo y las posiciones deseadas. Si la colección debe mantener un color de marca, compara la muestra física antes de aprobar el pedido. Deja por escrito qué componentes de marca y embalaje están incluidos.'],
    ],
    questions: [
      ['¿Puedo usar mi propio agente de carga?', 'Comparte su dirección, instrucciones de entrega y datos de contacto. La posibilidad de entrega al agente y el alcance del presupuesto se comprueban para cada pedido.'],
      ['¿La entrega a un agente incluye el transporte hasta Venezuela?', 'La cotización indica el lugar de entrega y los tramos incluidos. Si termina en el almacén del agente, confirma por separado el transporte posterior, el despacho y la entrega final con ese operador.'],
    ],
    guide: ['/blogs/latin-america-logistics-miami/', 'Lee la guía sobre consolidación por Miami (en inglés)'],
  },
] as const;

export const spanishMarketLandingPaths = spanishMarketLandingPages.map(({ slug }) => `/es/wholesale-to/${slug}/`);
