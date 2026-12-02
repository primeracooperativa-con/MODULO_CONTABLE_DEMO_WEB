# Contrato conceptual de datos — Módulo Contable V1

**Estado:** propuesta técnica derivada de decisiones funcionales aprobadas. No constituye un contrato API existente ni autoriza crear endpoints sin coordinación con el ERP.

## 1. Principios de integración

1. El ERP/servicio central es la fuente de verdad para identidad de usuarios, permisos, proveedores, artículos, documentos y persistencia compartida.
2. La demo web no es fuente de verdad: sus datos ficticios y `localStorage` se reemplazan en producción.
3. Contabilidad no crea un segundo circuito de pagos. El comprobante y el sistema contable existente siguen siendo el origen del dato.
4. La imputación sectorial no modifica por sí misma el asiento contable.
5. Una factura o comprobante se registra una vez. Sus renglones e imputaciones se relacionan por identificadores estables.
6. Los catálogos se deshabilitan, no se borran si tienen referencias históricas.
7. La confirmación de operaciones sensibles se valida en backend; ocultar botones no es autorización.

## 2. Entidades conceptuales

### DocumentoContable
Identifica el comprobante de origen. Debe referenciar el documento original almacenado en el repositorio documental institucional.

Campos funcionales mínimos:
- identificador estable;
- tipo y número;
- proveedor relacionado;
- fecha del comprobante;
- moneda;
- total del comprobante;
- estado de revisión documental/contable;
- referencia al archivo original;
- origen de captura (manual/lector/importación);
- fecha y usuario de creación/modificación.

No se define aquí la nomenclatura final de campos ni tipos físicos: debe respetar los contratos vigentes del ERP.

### RenglonDocumento
Pertenece a un DocumentoContable.
- identificador estable;
- descripción;
- artículo relacionado, si corresponde;
- cantidad y unidad, si están presentes;
- importe del renglón;
- detalle de impuestos cuando corresponda;
- categoría contable/gestión asociada;
- estado de revisión del dato extraído.

Un documento sin renglones discriminados puede imputarse desde su encabezado. No se deben inventar renglones para completar una factura global.

### Imputacion
Representa la distribución de un importe de documento o renglón.
- identificador estable;
- referencia al documento y, opcionalmente, al renglón;
- modalidad (total, dividida, automática);
- base y moneda de cálculo;
- estado de revisión/aprobación;
- motivo de excepción, si aplica;
- versión e historial.

### DetalleImputacion
- categoría;
- sector;
- centro de costos/subsector, cuando corresponda;
- importe;
- porcentaje;
- cantidad/base y unidad, cuando la modalidad lo requiera;
- referencia a la regla aplicada, si existe.

La suma de importes debe conciliar con el importe distribuible definido por Contabilidad. El tratamiento de impuestos incluidos/no incluidos debe ajustarse al contrato contable vigente, no inferirse desde la UI.

### CategoriaGasto
Catálogo administrable por Contabilidad, con identificador estable, nombre, estado y vigencia. Debe conservar las referencias de movimientos históricos.

### Sector y CentroCosto
El sector identifica el área principal. El centro de costos depende de un sector. Ambos deben tener identificador estable y estado; un centro no puede seleccionarse para un sector distinto.

### ReglaDistribucion
Plantilla reutilizable:
- identificador y nombre;
- modalidad;
- detalle de destinos y valores;
- vigencia/estado;
- creador y fechas.
Aplicar una regla a una operación genera una copia/versión aplicada a esa operación. Editar una distribución puntual no altera la regla maestra.

### ServicioGasto
Registro de gestión vinculado al DocumentoContable cuando corresponda. Puede contener conceptos/renglones de gasto. No genera stock ni duplica el documento original.

### EventoAuditoria
Registra creación, modificación, deshabilitación, aprobación/revisión y aplicación de regla:
- entidad e identificador;
- acción;
- usuario;
- fecha/hora;
- valores anteriores y nuevos o referencia de versión;
- motivo cuando corresponda.

## 3. Relaciones

- Proveedor 1 — N DocumentoContable.
- DocumentoContable 1 — N RenglonDocumento.
- DocumentoContable 1 — N Imputacion.
- RenglonDocumento 1 — N Imputacion (cuando la imputación se realiza por renglón).
- Imputacion 1 — N DetalleImputacion.
- Sector 1 — N CentroCosto.
- CategoriaGasto 1 — N DetalleImputacion.
- ReglaDistribucion 1 — N aplicaciones/versiones de imputación.
- DocumentoContable y entidades relacionadas 1 — N EventoAuditoria.

## 4. Operaciones de servicio que la API deberá soportar

No se asignan rutas ni verbos HTTP hasta revisar la API existente. Funcionalmente se necesitan operaciones equivalentes a:

- consultar/buscar proveedores y solicitar alta provisional u homologación según permisos;
- consultar artículos y unidades disponibles;
- crear/consultar/actualizar documento contable respetando su identidad;
- vincular documento con operación/documentación relacionada;
- registrar y consultar renglones;
- consultar y administrar categorías, sectores y centros de costos;
- crear, editar, revisar y consultar imputaciones;
- administrar reglas reutilizables y registrar su aplicación;
- consultar informes desde datos confirmados;
- recuperar historial/auditoría;
- asociar el archivo original mediante el servicio documental institucional.

## 5. Validaciones obligatorias del servidor

- Permiso para cada acción, independientemente de la interfaz.
- Idempotencia para importación/vinculación de comprobantes y prevención de duplicados.
- Concurrencia/versionado al editar la misma imputación desde más de una sesión.
- Sumas y porcentajes conciliados con la base.
- Sector/centro coherentes.
- Categorías y destinos activos para nuevas imputaciones.
- Referencias históricas preservadas al deshabilitar catálogos.
- Auditoría inmutable de cambios.
- Revisión humana ante campos críticos inciertos del lector.
- No crear movimientos de stock ni pagos desde el circuito de gastos/imputaciones.

## 6. Datos que debe aportar el backend antes de implementación

- Identidad del servicio/API institucional y versión vigente.
- Esquemas reales de proveedor, artículo, documento, cuenta contable, sector y usuario.
- Contrato de autenticación/autorización.
- Servicio de almacenamiento documental y permisos de archivo.
- Convenciones de identificadores, fechas, moneda, importes e impuestos.
- Reglas de contabilización y tratamiento fiscal que ya aplica el sistema contable.
- Estrategia de versionado, concurrencia y auditoría.

Hasta recibir esos contratos, los nombres anteriores son un modelo conceptual de integración, no campos definitivos ni endpoints implementados.
