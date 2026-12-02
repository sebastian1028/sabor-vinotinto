/* Catálogo de Sabor Vinotinto.
   Es el catálogo base (nombres, fotos, categorías y precio de respaldo). El
   precio y el stock DE VERDAD los lee la página de la base de datos de contaduría
   (vista stock_publico); estos precios solo se usan si la base no responde.
   Los nombres coinciden EXACTO con la base de datos para poder emparejar el
   stock y el precio. Si un producto se debe MOSTRAR con otro nombre (p. ej. la
   base dice "500 kg" pero es "500 g"), se pone el nombre bonito en "nombre" y el
   de la base en "match".
   La foto de cada producto es img/productos/<id>.jpg (mismo nombre que el id). */
window.SV_PRODUCTS = [
  // ── Lácteos y Grasas ──
  { id: 'mayonesa-mavesa-910', nombre: 'Mayonesa Mavesa 910 g', categoria: 'Salsas y Aderezos', precio: 27500, emoji: '🫙', img: 'img/productos/mayonesa-mavesa-910.jpg', desc: 'La mayonesa favorita de Venezuela. Suave, cremosa y con ese sabor que tanto se extraña.' },
  { id: 'mayonesa-mavesa-445', nombre: 'Mayonesa Mavesa 445 g', match: 'Mavesa Mayonesa 445g', categoria: 'Salsas y Aderezos', precio: 14000, emoji: '🫙', img: 'img/productos/mayonesa-mavesa-445.jpg', desc: 'La mayonesa favorita de Venezuela, en presentación de 445 g.' },
  { id: 'margarina-mavesa-500', nombre: 'Margarina Mavesa 500 g', categoria: 'Lácteos y Grasas', precio: 10300, emoji: '🧈', img: 'img/productos/margarina-mavesa-500.jpg', desc: 'La margarina más cremosa de Venezuela. Perfecta para arepas y cachapas.' },
  { id: 'margarina-mavesa-250', nombre: 'Margarina Mavesa 250 g', categoria: 'Lácteos y Grasas', precio: 5800, emoji: '🧈', img: 'img/productos/margarina-mavesa-250.jpg', desc: 'Margarina Mavesa en presentación de 250 g. El rico sabor de siempre.' },
  { id: 'leche-campina-400', nombre: 'Leche La Campiña 400 g', match: 'Leche La Campiña 400g', categoria: 'Lácteos y Grasas', precio: 25000, emoji: '🥛', img: 'img/productos/leche-campina-400.jpg', desc: 'Leche en polvo completa La Campiña, enriquecida con vitaminas A y D.' },
  { id: 'margarina-mavesa-1kilo', nombre: 'Margarina Mavesa 1 kilo', categoria: 'Lácteos y Grasas', precio: 24200, emoji: '🧈', img: 'img/productos/margarina-mavesa-1kilo.jpg', desc: 'Margarina Mavesa en presentación familiar de 1 kilo.' },
  { id: 'rikesa-cheddar-300', nombre: 'Rikesa Cheddar 300 g', categoria: 'Lácteos y Grasas', precio: 20900, emoji: '🧀', img: 'img/productos/rikesa-cheddar-300.jpg', desc: 'Queso cheddar para untar, con vitaminas A, B2, D y calcio. Delicioso en tostadas.' },
  { id: 'rikesa-cheddar-200', nombre: 'Rikesa Cheddar 200 g', categoria: 'Lácteos y Grasas', precio: 13900, emoji: '🧀', img: 'img/productos/rikesa-cheddar-200.jpg', desc: 'Queso cheddar para untar Rikesa, presentación de 200 g.' },
  { id: 'queso-blanco-500', nombre: 'Queso Blanco doble crema 500 g', categoria: 'Lácteos y Grasas', precio: 15900, emoji: '🧀', img: 'img/productos/queso-blanco-500.jpg', desc: 'Queso blanco doble crema, suave y fresco. Ideal para las arepas.' },
  { id: 'jamon-plumrose-500', nombre: 'Jamón Plumrose 500 g', categoria: 'Lácteos y Grasas', precio: 26500, emoji: '🍖', img: 'img/productos/jamon-plumrose-500.jpg', desc: 'Jamón Plumrose, perfecto para sándwiches, tequeños y picadas.' },
  { id: 'ovomaltina-35', nombre: 'Chocolate Ovomaltina 35 g', categoria: 'Lácteos y Grasas', precio: 4800, emoji: '🍫', img: 'img/productos/ovomaltina-35.jpg', desc: 'Chocolate Ovomaltina en presentación individual de 35 g.' },
  { id: 'queso-guayanes-500', nombre: 'Queso Guayanés 500 g', categoria: 'Lácteos y Grasas', precio: 15900, emoji: '🧀', img: 'img/productos/queso-guayanes-500.jpg', desc: 'Queso Guayanés fresco, suave y salado. El favorito para las arepas.' },
  { id: 'cerelac-400', nombre: 'Cerelac 400 g', categoria: 'Lácteos y Grasas', precio: 27800, emoji: '🍼', img: 'img/productos/cerelac-400.jpg', desc: 'Cerelac Nestlé, alimento vitaminado de trigo para los más pequeños.' },
  { id: 'nestum-270', nombre: 'Nestum 270 g', categoria: 'Lácteos y Grasas', precio: 19200, emoji: '🥣', img: 'img/productos/nestum-270.jpg', desc: 'Cereal infantil Nestum 5 cereales, ideal desde los 7 meses.' },
  { id: 'rikesa-tocineta-300', nombre: 'Rikesa Tocineta 300 g', match: 'Rikesa Tocineta 300g', categoria: 'Lácteos y Grasas', precio: 20900, emoji: '🧀', img: 'img/productos/rikesa-tocineta-300.jpg', desc: 'Queso cheddar para untar Rikesa sabor tocineta, cremoso y con vitaminas.' },
  { id: 'crema-leche-500', nombre: 'Crema de Leche Táchira 500 g', categoria: 'Lácteos y Grasas', precio: 36700, emoji: '🥛', img: 'img/productos/crema-leche-500.jpg', desc: 'Crema de leche Paisa Táchira pasteurizada. Para tus recetas y postres.' },
  { id: 'crema-arroz-900', nombre: 'Crema de Arroz Polly 900 g', categoria: 'Lácteos y Grasas', precio: 8200, emoji: '🍚', img: 'img/productos/crema-arroz-900.jpg', desc: 'Crema de arroz Polly enriquecida, sabor vainilla. Ideal desde los 6 meses.' },
  { id: 'crema-arroz-450', nombre: 'Crema de Arroz Polly 450 g', match: 'Crema de arroz polly 450g', categoria: 'Lácteos y Grasas', precio: 5600, emoji: '🍚', img: 'img/productos/crema-arroz-450.jpg', desc: 'Crema de arroz Polly enriquecida, sabor vainilla. Presentación de 450 g.' },
  { id: 'riko-malt-500', nombre: 'Riko Malt 500 ml', categoria: 'Lácteos y Grasas', precio: 8000, emoji: '🍫', img: 'img/productos/riko-malt-500.jpg', desc: 'Bebida malteada chocolatada Parmalat, esterilizada. Un clásico venezolano.' },

  // ── Salsas y Aderezos ──
  { id: 'heinz-ketchup-397', nombre: 'Ketchup Heinz 397 g', categoria: 'Salsas y Aderezos', precio: 7900, emoji: '🍅', img: 'img/productos/heinz-ketchup-397.jpg', desc: 'Salsa de tomate Heinz original. El acompañante clásico de toda comida.' },
  { id: 'heinz-mostaza-195', nombre: 'Heinz Mostaza 195 g', categoria: 'Salsas y Aderezos', precio: 8700, emoji: '🌭', img: 'img/productos/heinz-mostaza-195.jpg', desc: 'Mostaza Heinz original. Ideal para perros calientes y hamburguesas.' },
  { id: 'salsa-fritz-maiz-145', nombre: 'Salsa Fritz sabor a Maíz 145 g', categoria: 'Salsas y Aderezos', precio: 7900, emoji: '🌽', img: 'img/productos/salsa-fritz-maiz-145.jpg', desc: 'Salsa Fritz con sabor a maíz. Ese toque único que solo se consigue allá.' },
  { id: 'mayonesa-kraft-445', nombre: 'Mayonesa Kraft Premium 445 g', match: 'Mayonesa Kraft Premium 445g', categoria: 'Salsas y Aderezos', precio: 14700, emoji: '🫙', img: 'img/productos/mayonesa-kraft-445.jpg', desc: 'Mayonesa Kraft Premium, la auténtica. Cremosa para tus sándwiches y ensaladas.' },

  // ── Snacks ──
  { id: 'diablito-115', nombre: 'Diablitos 115 g', categoria: 'Snacks', precio: 10100, emoji: '🥫', img: 'img/productos/diablito-115.jpg', desc: 'Jamón endiablado Underwood. El clásico infaltable para las meriendas.' },
  { id: 'diablito-54', nombre: 'Diablitos 54 g', categoria: 'Snacks', precio: 6100, emoji: '🥫', img: 'img/productos/diablito-54.jpg', desc: 'Diablitos en lata pequeña de 54 g. Perfecto para untar en una arepa.' },
  { id: 'pepitonas-margarita-140', nombre: 'Pepitonas Margarita 140 g', categoria: 'Snacks', precio: 7400, emoji: '🦪', img: 'img/productos/pepitonas-margarita-140.jpg', desc: 'Pepitonas de la Isla de Margarita en lata. El sabor del mar venezolano.' },
  { id: 'galletas-maria-250', nombre: 'Galletas maria 250 g', categoria: 'Snacks', precio: 6300, emoji: '🍪', img: 'img/productos/galletas-maria-250.jpg', desc: 'Galletas María, las de siempre para el café o la merienda.' },
  { id: 'pepito-80', nombre: 'Pepito el original 80 g frito lay', categoria: 'Snacks', precio: 5900, emoji: '🧁', img: 'img/productos/pepito-80.jpg', desc: 'Pepito el original, el ponqué relleno de chocolate de toda la vida.' },
  { id: 'samba-fresa-32', nombre: 'Samba Fresa Savoy 32 g', match: 'Samba Fresa Savoy 32g', categoria: 'Snacks', precio: 3000, emoji: '🍫', img: 'img/productos/samba-fresa-32.jpg', desc: 'Galleta cubierta rellena sabor a fresa Savoy. Un clásico de las loncheras.' },
  { id: 'galletas-marilu-216', nombre: 'Galletas Marilu Chocolate 216 g', match: 'Galletas Marilu  Chocolate 216g', categoria: 'Snacks', precio: 7500, emoji: '🍪', img: 'img/productos/galletas-marilu-216.jpg', desc: 'Galletas Marilu rellenas con crema de chocolate, en 6 paquetes individuales.' },
  { id: 'galletas-marilu-fresa-216', nombre: 'Galletas Marilu Fresa 216 g', match: 'Galletas Marilu Fresa 216g', categoria: 'Snacks', precio: 8000, emoji: '🍪', img: 'img/productos/galletas-marilu-fresa-216.jpg', desc: 'Galletas Marilu rellenas con crema sabor a fresa, en 6 paquetes individuales.' },
  { id: 'galletas-marilu-vainilla-216', nombre: 'Galletas Marilu Vainilla 216 g', match: 'Galletas Marilu Vainilla 216g', categoria: 'Snacks', precio: 8000, emoji: '🍪', img: 'img/productos/galletas-marilu-vainilla-216.jpg', desc: 'Galletas Marilu rellenas con crema sabor a vainilla, en 6 paquetes individuales.' },

  // ── Bebidas ──
  { id: 'maltin-355', nombre: 'Malta Maltín Polar lata 355 ml', categoria: 'Bebidas', precio: 4000, emoji: '🍺', img: 'img/productos/maltin-355.jpg', desc: 'La malta venezolana por excelencia, rica en vitaminas del grupo B.' },
  { id: 'maltin-vidrio-250', nombre: 'Malta Maltín Polar Vidrio 250 ml', categoria: 'Bebidas', precio: 3500, emoji: '🍺', img: 'img/productos/maltin-vidrio-250.jpg', desc: 'Maltín Polar en su clásica botellita de vidrio de 250 ml. Malta sin alcohol.' },
  { id: 'chichero-500', nombre: 'Chicha 500 ml', categoria: 'Bebidas', precio: 9200, emoji: '🥛', img: 'img/productos/chichero-500.jpg', desc: 'Chicha venezolana esterilizada. Refrescante, nutritiva e inconfundible.' },
  { id: 'chichero-1l', nombre: 'Chicha 1 litro', categoria: 'Bebidas', precio: 16100, emoji: '🥛', img: 'img/productos/chichero-1l.jpg', desc: 'El Chichero en presentación de 1 litro para compartir en familia.' },
  { id: 'toddy-200', nombre: 'Toddy 200 g', categoria: 'Bebidas', precio: 11000, emoji: '🍫', img: 'img/productos/toddy-200.jpg', desc: 'El chocolate en polvo de la infancia venezolana. Presentación de 200 g.' },
  { id: 'toddy-400', nombre: 'Toddy 400 g', categoria: 'Bebidas', precio: 20600, emoji: '🍫', img: 'img/productos/toddy-400.jpg', desc: 'Toddy en presentación familiar de 400 g. Rinde el doble, sabe igual de rico.' },
  { id: 'maltin-15l', nombre: 'Maltín Polar 1.5 L', match: 'Maltin Polar 1.5L', categoria: 'Bebidas', precio: 8300, emoji: '🍺', img: 'img/productos/maltin-15l.jpg', desc: 'Maltín Polar en botella familiar de 1.5 litros. Energía y sabor para compartir.' },

  // ── Compotas ──
  { id: 'compota-manzana-186', nombre: 'Compota Heinz Manzana 186 g', categoria: 'Compotas', precio: 3700, emoji: '🍎', img: 'img/productos/compota-manzana-186.jpg', desc: 'Compota Heinz colada de manzana. Suavecita para los más pequeños.' },
  { id: 'compota-pera-186', nombre: 'Compota Heinz Pera 186 g', categoria: 'Compotas', precio: 3700, emoji: '🍐', img: 'img/productos/compota-pera-186.jpg', desc: 'Compota Heinz colada de pera. Suavecita para los más pequeños.' },
  { id: 'compota-ciruela-186', nombre: 'Compota Heinz Ciruela pasa 186 g', match: 'Compota Heinz Ciruela pasas 186g', categoria: 'Compotas', precio: 3700, emoji: '🍇', img: 'img/productos/compota-ciruela-186.jpg', desc: 'Compota Heinz colada de ciruela pasa. Suavecita para los más pequeños.' },
  { id: 'compota-frutas-mixtas-186', nombre: 'Compota Heinz Frutas Mixtas 186 g', categoria: 'Compotas', precio: 4000, emoji: '🍍', img: 'img/productos/compota-frutas-mixtas-186.jpg', desc: 'Compota Heinz colada de frutas mixtas. Suavecita para los más pequeños.' }
];
