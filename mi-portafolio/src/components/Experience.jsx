const Experience = () => {
  const experiences = [
    {
      company: "ASSA STEEL S.A. de C.V.",
      location: "San Buenaventura, Coahuila",
      position: "Auxiliar de Sistemas / Desarrollador de Software",
      period: "Enero 2025 – Actualidad",
      tasks: [
        "Trazabilidad de Calidad y Documentos (MAN-IT): Diseñé e integré un sistema de trazabilidad documental conectado con la plataforma MAN-IT para operaciones de manufactura en planta, utilizando React, Django, PostgreSQL y Docker",
        "Hub Operativo Corporativo (Tickets y OEE): Desarrollé un Hub centralizado para ASSA STEEL integrando un sistema de gestión de tickets para las áreas de TI y Mantenimiento, así como módulos de medición y seguimiento de eficiencia operativa de planta (OEE)",
        "Desarrollo de Software y Sistemas Internos: Creé y di mantenimiento a sistemas internos corporativos (ERP y portales web como assamx.com) empleando arquitecturas en .NET (C#/Visual Basic), Python (Django, Flask) y React",
        "Integración de Sistemas (Portal EDI): Diseñé e implementé un portal EDI con Django y PostgreSQL para automatizar en tiempo real el intercambio de órdenes y embarques con proveedores",
        "Análisis de Datos y Gestión de Bases de Datos: Desarrollé dashboards de control de scrap que incrementaron la visibilidad de KPIs en un 20%. Administré bases de datos relacionales (SQL Server y PostgreSQL), ejecutando consultas complejas, migraciones y respaldos",
        "Automatización de Procesos y Reportes: Implementé scripts en Python para automatizar reportes de inventario, productividad y generación de documentación PDF con identidad corporativa",
        "Administración TI y Cumplimiento Normativo: Gestioné identidades y accesos mediante Active Directory y entornos Microsoft, soporte técnico de hardware/software, configuración de redes y cumplimiento técnico para auditorías IATF-16949 e ISO-9001"
      ],
      color: "from-tech-blue to-cyan-500"
    },
    {
      company: "Proyectos Independientes",
      location: "San Buenaventura, Coahuila",
      position: "Desarrollador de Software Full-Stack (Freelance)",
      period: "Julio 2023 – Actualidad",
      tasks: [
        "Desarrollo de Software a la Medida: Diseño, desarrollo y despliegue de aplicaciones web y móviles personalizadas para comercios y clientes locales, abarcando desde el levantamiento de requerimientos hasta la puesta en producción",
        "Plataforma de Logística y Reparto (DeliGo): Desarrollé DeliGo, una aplicación de logística y reparto para la región centro de Coahuila con capacidades geoespaciales, construida con React, Django, PostgreSQL/PostGIS y Docker",
        "Desarrollo de Aplicaciones Móviles y Videojuegos: Implementé aplicaciones móviles multiplataforma integrando React Native con servicios backend en Django, además del diseño y desarrollo de un videojuego interactivo en Godot Engine"
      ],
      color: "from-pink-500 to-rose-500"
    },
    {
      company: "Orden 66",
      location: "Proyecto Independiente",
      position: "Desarrollador Full-Stack | Proyecto E-commerce en Django",
      period: "Octubre 2024 – Diciembre 2025",
      tasks: [
        "Arquitectura de Marketplace Full-Stack: Desarrollé una plataforma de comercio electrónico integral en Django (Python), abarcando gestión segura de cuentas de usuario, catálogo, panel administrativo de productos y control de inventario/stock",
        "Integración de Pagos y Logística (APIs REST): Integré la API de PayPal para el procesamiento automatizado y seguro de transacciones, así como la API REST de DHL para habilitar el rastreo de envíos en tiempo real"
      ],
      color: "from-tech-purple to-purple-500"
    },
    {
      company: "Presidencia Municipal de San Buenaventura – Depto. de Tecnología",
      location: "San Buenaventura, Coahuila",
      position: "Desarrollador Móvil Android (Estancia Profesional)",
      period: "Julio 2024 – Diciembre 2024",
      tasks: [
        "Desarrollo Móvil Nativo (Android / Kotlin): Diseñé y programé una aplicación educativa nativa para Android utilizando Kotlin y Android Studio, creando interfaces (UI/UX) interactivas enfocadas en el aprendizaje digital",
        "Motor Educativo y Optimización: Implementé un motor de lectura de libros digitales y lógica de programación para minijuegos educativos; realicé pruebas, depuración (debugging) y optimización de rendimiento para asegurar fluidez en múltiples dispositivos"
      ],
      color: "from-green-400 to-emerald-500"
    }
  ];

  return (
    <section id="experiencia" className="section-container">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          <span className="gradient-text">Experiencia Profesional</span>
        </h2>
        <p className="text-gray-400 text-center mb-16 text-lg">
          Mi trayectoria en desarrollo de software y automatización
        </p>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <div 
              key={index}
              className="card-tech group hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div className="flex-1">
                  <h3 className={`text-2xl font-bold bg-gradient-to-r ${exp.color} bg-clip-text text-transparent mb-2`}>
                    {exp.company}
                  </h3>
                  <p className="text-xl text-gray-300 font-semibold mb-1">{exp.position}</p>
                  <p className="text-gray-500 text-sm">{exp.location}</p>
                </div>
                <div className="mt-4 md:mt-0">
                  <span className="px-4 py-2 bg-tech-blue/10 text-tech-blue rounded-full text-sm font-mono border border-tech-blue/30">
                    {exp.period}
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mt-6">
                {exp.tasks.map((task, taskIndex) => (
                  <li key={taskIndex} className="flex items-start gap-3 text-gray-300">
                    <span className="text-tech-blue mt-1.5 flex-shrink-0">▹</span>
                    <span className="leading-relaxed">{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
