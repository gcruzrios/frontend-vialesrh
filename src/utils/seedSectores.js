import axios from "axios";

const descripciones = {
  "Tecnología":               "Desarrollo de software, hardware y soluciones digitales innovadoras.",
  "Tecnología de la Información": "Sistemas, redes, soporte técnico y transformación digital empresarial.",
  "TI":                       "Infraestructura tecnológica, desarrollo y soporte de sistemas informáticos.",
  "Salud":                    "Servicios médicos, clínicas, hospitales y atención al paciente.",
  "Educación":                "Formación académica, capacitación profesional y desarrollo del conocimiento.",
  "Finanzas":                 "Banca, seguros, inversiones y gestión financiera empresarial.",
  "Banca":                    "Servicios bancarios, crédito, ahorro y productos financieros.",
  "Manufactura":              "Producción industrial y transformación de materias primas en productos.",
  "Construcción":             "Edificación, infraestructura, obra civil y desarrollo inmobiliario.",
  "Comercio":                 "Compraventa de bienes y servicios al detalle y por mayor.",
  "Retail":                   "Venta al por menor, supermercados y tiendas especializadas.",
  "Logística":                "Transporte, distribución y gestión eficiente de cadena de suministro.",
  "Transporte":               "Movilidad de personas y mercancías a nivel nacional e internacional.",
  "Turismo":                  "Hospedaje, viajes, entretenimiento y servicios al turista.",
  "Agroindustria":            "Producción agrícola, procesamiento y exportación de alimentos.",
  "Agricultura":              "Cultivo, ganadería y aprovechamiento sostenible de recursos naturales.",
  "Energía":                  "Generación, distribución y comercialización de energía eléctrica.",
  "Telecomunicaciones":       "Comunicación, redes móviles, internet y servicios de conectividad.",
  "Gobierno":                 "Administración pública, instituciones estatales y servicios ciudadanos.",
  "Sector Público":           "Entidades gubernamentales, regulación y políticas de estado.",
  "Servicios Profesionales":  "Consultoría, asesoría legal, contable y estratégica empresarial.",
  "Legal":                    "Servicios jurídicos, asesoría legal y cumplimiento normativo.",
  "Marketing":                "Publicidad, branding, comunicación y estrategias comerciales digitales.",
  "Recursos Humanos":         "Gestión del talento, reclutamiento y desarrollo organizacional.",
  "Farmacéutico":             "Investigación, producción y distribución de medicamentos y salud.",
  "Minería":                  "Extracción y procesamiento de minerales y recursos del subsuelo.",
  "Seguros":                  "Cobertura de riesgos personales, empresariales y patrimoniales.",
  "Inmobiliario":             "Compraventa, arrendamiento y gestión de propiedades y bienes raíces.",
  "Alimentación":             "Producción, procesamiento y distribución de alimentos y bebidas.",
  "Automotriz":               "Fabricación, venta y mantenimiento de vehículos y autopartes.",
  "Media":                    "Producción de contenidos, prensa, radio, televisión y medios digitales.",
  "Entretenimiento":          "Producción audiovisual, eventos, cultura y servicios de ocio.",
  "Consultoría":              "Asesoría estratégica, operativa y de gestión para empresas.",
  "ONG":                      "Organizaciones sin fines de lucro y desarrollo social comunitario.",
  "Aeronáutica":              "Transporte aéreo, mantenimiento de aeronaves y logística aérea.",
  "Químico":                  "Producción y distribución de sustancias químicas industriales y especializadas.",
  "Textil":                   "Diseño, confección y comercialización de prendas y materiales textiles.",
  "Pesca":                    "Captura, procesamiento y exportación de productos del mar.",
  "Hotelería":                "Alojamiento, restauración y servicios de hospitalidad al huésped.",
};

export const seedSectores = async () => {
  try {
    const { data: sectores } = await axios.get("/api/sector/obtenersectores");

    const resultados = { actualizados: 0, sinDescripcion: [] };

    for (const sector of sectores) {
      const descripcion = descripciones[sector.nombre];

      if (descripcion && !sector.descripcion) {
        await axios.put(`/api/sector/actualizarsector/${sector._id}`, {
          nombre: sector.nombre,
          descripcion,
        });
        resultados.actualizados++;
      } else if (!descripcion) {
        resultados.sinDescripcion.push(sector.nombre);
      }
    }

    console.log(`[seedSectores] Actualizados: ${resultados.actualizados}`);
    if (resultados.sinDescripcion.length > 0) {
      console.warn("[seedSectores] Sin descripción definida para:", resultados.sinDescripcion);
    }

    return resultados;
  } catch (error) {
    console.error("[seedSectores] Error:", error);
    throw error;
  }
};
