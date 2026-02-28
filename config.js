var config = {
   style: 'mapbox://styles/juanodo/cmm5cqrh8001e01qz8an0fux7',
  // style: 'mapbox://styles/mapbox/standard',
  // leave commented to use Mapbox Standard Style
    accessToken: 'pk.eyJ1IjoianVhbm9kbyIsImEiOiJjbW0zYXk3aGUwZHloMnFzZW1jOHEyZ3V1In0.6rMAO5OpL58h3XvhA61D-A',
    showMarkers: false,
    markerColor: '#3FB1CE',
    //projection: 'equirectangular',
    //Read more about available projections here
    //https://docs.mapbox.com/mapbox-gl-js/example/projections/
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: false, //set true for enabling 3D maps.
    auto: false,
    title: 'Especies Invasoras indentificadas por la Confederación Hidrográfica del Guadalquivir ',
    subtitle: 'Storymap creada como desafío 2 en el curso de RTVE',
    byline: 'por Juan Antonio Domínguez. 27 de febrero de 2026',
    footer: 'Fuente: Confederación Hidrográfica del Guadalquivir: <a href="https://www.chguadalquivir.es/especies">Textos</a> | <a href="https://datos.gob.es/es/catalogo/ea0043519-distribucion-de-especies-invasoras-en-la-demarcacion-hidrografica-del-guadalquivir">Datos geoespaciales</a> <br> Mapa completo <a href="https://api.mapbox.com/styles/v1/juanodo/cmm3c9kd9000k01s216sw6i91.html?title=copy&access_token=pk.eyJ1IjoianVhbm9kbyIsImEiOiJjbW0zYXk3aGUwZHloMnFzZW1jOHEyZ3V1In0.6rMAO5OpL58h3XvhA61D-A&zoomwheel=true&fresh=true#7.79/37.562/-4.284">aquí</a> <br> Created using <a href="https://github.com/mapbox/storytelling" target="_blank">Mapbox Storytelling</a> template.',
    chapters: [
    {
        id: 'slug-style-id',
        alignment: 'left',
        hidden: false,
        title: 'Mejillón Cebra',
        image: 'https://www.chguadalquivir.es/documents/10182/1321851/MC1mejillon.gif',
        description: 'El mejillón cebra, originario de los mares Caspio, Aral y Negro, es un molusco bivalvo de forma triangular con un borde externo completamente romo. Posee habitualmente un dibujo de bandas irregulares blancas y oscuras en zigzag.',
        location: {
            center: [-5.18251, 38.20087],
            zoom: 6,
            pitch: 0,
            bearing: 0
        },
        mapAnimation: 'flyTo',
        rotateAnimation: false,
        callback: '',
        onChapterEnter: [
            {
                layer: 'layer-name',
                opacity: 1,
                duration: 5000
            }
        ],
        onChapterExit: []
    },
    {
        id: '2slug-style-id',
        alignment: 'right',
        hidden: false,
        title: 'Impactos del Mejillon cebra',
        image: 'https://www.chguadalquivir.es/documents/10182/1319868/redSAICA.jpg',
        description: '<li>Ocasiona graves daños a las infraestructuras; taponan tuberías de captación subterránea y obstruyen filtros y enrejados, donde su control supone un gran coste económico. <li>Por su poder de filtración (10-100 ml/h)  provoca un aumento de la penetración de luz en el agua, por lo que se producen cambios en las comunidades acuáticas, favoreciendo la aparición de macrófitos. <li>Afecta a otras especies de moluscos y crustáceos, a los que se adhiere ocupando además, sus hábitat. <li>Afecta a algunos peces que los usan como fuente de alimento...',
        location: {
            center: [-5.0154257, 37.9015068],
            zoom: 9.8,
            pitch: 45,
            bearing: 0
        },
        mapAnimation: 'flyTo',
        rotateAnimation: false,
        callback: '',
        onChapterEnter: [
            {
                layer: 'layer-name',
                opacity: 1,
                duration: 5000
            }
        ],
        onChapterExit: []
    },
     {
        id: '3slug-style-id',
        alignment: 'left',
        hidden: false,
        title: 'Métodos de control del Mejillon cebra',
        image: 'https://www.chguadalquivir.es/documents/10182/1319868/RampaIzn%C3%A1jar.jpg',
        description: '<li><b>Métodos físicos</b>: Limpieza mecánica, Recubrimiento con antiincrustantes, Desecación/congelación ...<li><b>Métodos químicos</b>: Cloración y derivados, Ozonificación, Peróxido de hidrógeno y ácido peracético',
        location: {
            center: [-3.8993444, 37.0009975],
            zoom: 11,
            pitch: 40,
            bearing: 0
        },
        mapAnimation: 'flyTo',
        rotateAnimation: false,
        callback: '',
        onChapterEnter: [
            {
                layer: 'layer-name',
                opacity: 1,
                duration: 5000
            }
        ],
        onChapterExit: []
    },
    {
        id: 'second-identifier',
        alignment: 'right',
        hidden: false,
        title: 'Cangrejo Rojo Americano',
        image: 'https://www.chguadalquivir.es/documents/10182/1320395/MC1cangrejo.gif',
        description: 'Es un crustáceo, cangrejo de río, que puede llegar a alcanzar los 12 cm de tamaño. El caparazón presenta una pigmentación blanquecino-amarillenta hasta alcanzar la madurez, la fase adulta, fase donde se caracteriza por presentar un color rojizo. Sobrevive a periodos temporales de desecación de estos medios, permaneciendo enterrado durante el tiempo de sequía en agujeros que excava como refugio. Los puntos más susceptibles de invasión son Ríos, arrozales y zonas de marisma.',
        location: {
            center: [-3.837271, 37.283641],
            zoom: 8.2,
            pitch: 0,
            bearing: 0
        },
        mapAnimation: 'flyTo',
        rotateAnimation: true,
        callback: '',
        onChapterEnter: [],
        onChapterExit: []
    },
        {
        id: '2second-identifier',
        alignment: 'right',
        hidden: false,
        title: 'Impactos y métodos de control del Cangrejo Rojo Americano',
        image: 'https://www.chguadalquivir.es/documents/10182/1320395/Cangrejo_densidad.jpg',
        description: '---<b>Impactos</b>---<li>Destruye los sistemas de irrigación de los arrozales.<li>Puede afectar al cauce hidrológico debido a sus costumbres de escarbador.<li>Deteriora la vegetación acuática, conllevando un aumento de la turbidez del agua debido al aumento del fitoplancton.<li>Es vector sano de propagación de la afanomicosis, letal para el cangrejo de río autóctono.<br><b>---Métodos de control---</b><li>Métodos físicos: Pesca eléctrica o manual<li>Métodos preventivos: Divulgación para evitar traslocaciones y Fomentar la desinfección del material que ha estado en contacto con algunas población',
        location: {
            center: [-5.7613331, 37.3171148],
            zoom: 10,
            pitch: 0,
            bearing: 0
        },
        mapAnimation: 'flyTo',
        rotateAnimation: true,
        callback: '',
        onChapterEnter: [],
        onChapterExit: []
    },
    {
        id: 'third-identifier',
        alignment: 'left',
        hidden: false,
        title: 'Briozoos',
        image: 'https://www.chguadalquivir.es/documents/10182/1320228/MC1briozoos.gif',
        description: 'Se trata de organismos coloniales , sésiles (fijados a un sustrato) generalmente incrustados en rocas, plantas o conchas. Son de pequeño tamaño (0,5micras) y normalmente están cubiertos por una estructura protectora que deja un orificio por el que sale el LOFÓFORO, un órgano especial del grupo (corona de tentáculos ciliados huecos que rodean la boca y que le sirve para capturar el alimento).',
        location: {
            center: [-2.7745016, 37.5801077],
            zoom: 11,
            pitch: 10,
            bearing: 0
        },
        mapAnimation: 'flyTo',
        rotateAnimation: false,
        callback: '',
        onChapterEnter: [],
        onChapterExit: []
    },
    {
        id: '2third-identifier',
        alignment: 'right',
        hidden: false,
        title: 'Impactos y métodos de control de Briozoos',
        image: 'https://www.chguadalquivir.es/documents/10182/1320228/diseno+MANUAL+DE+BUENAS+PRACTICAS+BRIOZOO-6.jpg',
        description: '---<b>Impactos</b>---<li>Produce grandes cambios en la composición y estructura de los ecosistemas naturales, poniendo en peligro la diversidad biológica de los mismos.<li>Compite por el espacio y recursos con las especies autóctonas.<li>Alcanza una elevada densidad de población, acumulándose y tapizando la superficie de los lugares donde se reproducen.<li>Obstrucción de instalaciones hidráulicas y centrales energéticas.<li>Obstrucción de tipo de instalaciones que utilizan el agua como recurso.<li>Obstrucción de conductos de riego y drenaje.<li>Obturación de filtros y rejillas<br>---<b>Métodos de control</b>---<li>Métodos físicos: Eliminación manual de ejemplares mediante rascado, limpieza, etc. Utilización de filtros para impedir el acceso de fragmentos de las colonias. Térmicos. Desecación. Anoxia (ausencia de oxígeno).<li>Métodos químicos: Hipoclorito sódico, Permanganato potásico, Exposición breves de altos niveles de amoniaco',
        location: {
            center: [-5.240122, 37.7005188],
            zoom: 10,
            pitch: 10,
            bearing: 0
        },
        mapAnimation: 'flyTo',
        rotateAnimation: false,
        callback: '',
        onChapterEnter: [],
        onChapterExit: []
    },
    {
        id: 'fourth-chapter',
        alignment: 'right',
        hidden: false,
        title: 'Helecho de Agua',
        image: 'https://www.chguadalquivir.es/documents/10182/1321599/MC1helecho.gif',
        description: 'El helecho de agua es un pequeño helecho acuático y flotante, del tamaño de una moneda de 10 céntimos. Los ejemplares jóvenes son verdes grisáceos y más adelante adoptan tonos más oscuros, rosados. Los tallos apenas se ven ya que están cubiertos por las hojas. Éstas son alternas y bilobuladas.',
        location: {
            center: [-6.3060713, 36.8478139],
            zoom: 11,
            pitch: 0,
            bearing: 0
        },
        mapAnimation: 'flyTo',
        rotateAnimation: false,
        callback: '',
        onChapterEnter: [],
        onChapterExit: []
    },
    {
        id: '2fourth-chapter',
        alignment: 'right',
        hidden: false,
        title: 'Impactos y métodos de control delHelecho de Agua',
        image: 'https://www.chguadalquivir.es/documents/10182/1321599/Cartel_azolla.jpg',
        description: '---<b>Impactos</b>---<li>Tapona filtros y puede llegar a obstruir tuberías y otras estructuras hidráulicas<li>Provoca interferencias en el uso de embarcaciones<li>Dificulta la actividad pesquera<li>Desplazamiento de la flora acuática autóctona<li>Deterioro de la calidad de las aguas, disminuyendo la intensidad lumínica<li>Disminuye la concentracion de O2 en el agua<br>---<b>Métodos de control</b>---<li>Métodos físicos: Uso de redes grandes desde orilla o embarcación, Uso de redes pequeñas desde la orilla para zonas de difícil acceso<li>Métodos químicos: Unicamente en campos de cultivo',
        location: {
            center: [-6.1823734, 37.9349644],
            zoom: 11,
            pitch: 0,
            bearing: 0
        },
        mapAnimation: 'flyTo',
        rotateAnimation: false,
        callback: '',
        onChapterEnter: [],
        onChapterExit: []
    }
]
};
