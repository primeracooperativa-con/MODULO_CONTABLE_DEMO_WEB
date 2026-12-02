# Cierre funcional V1 — Auditoría de la demo y brechas de implementación

**Proyecto:** Primera Cooperativa — Módulo Contable  
**Base auditada:** rama `main`, archivo `demo-contable/index.html`  
**Commit base:** `97a6122667cb4bf49eba0ac527304b6a19ce833a`  
**Rama de trabajo:** `cierre-v1/auditoria-y-especificacion`  
**Fecha de revisión:** 02/12/2026

## 1. Propósito y alcance

Este documento registra la primera auditoría funcional de la demo existente y traduce las decisiones ya aprobadas en brechas verificables para el cierre del Módulo Contable V1.

No crea un módulo nuevo ni amplía el alcance. No incluye presupuestos, tesorería independiente, planificación financiera ni otros circuitos no solicitados.

La demo es la referencia de diseño y comportamiento existente; no debe confundirse con una implementación productiva ni con la especificación completa.

## 2. Estado de la demo encontrada

El archivo auditado contiene estas secciones navegables:

- Inicio
- Compras
- Comprobantes
- Artículos
- Proveedores
- Servicios y Gastos
- Imputaciones
- Costos y consumos
- Informes

Incluye datos ficticios, lector de comprobantes V16.1 integrado en la sección Comprobantes, sugerencias de vinculación documental y exportaciones CSV.

### 2.1 Capacidades que sí están presentes en la demo

| Área | Evidencia funcional en el código | Estado |
|---|---|---|
| Navegación y panel | Renderizado de páginas y resumen de pendientes | Demo navegable |
| Compras | Operaciones, detalle, documentos relacionados e historial | Demo navegable |
| Comprobantes | Alta manual, importación de JSON del lector, filtros y vínculos sugeridos | Parcial |
| Lector | Iframe del lector independiente y flujo de importación JSON | Integrado para demostración |
| Proveedores | Consulta y alta provisional local | Parcial / simulada |
| Artículos | Consulta y propuesta de alta local | Parcial / simulada |
| Servicios y gastos | Alta simple con proveedor, fecha, importe, sector y estado | Parcial |
| Imputaciones | Alta por porcentaje, importe o cantidad con control de suma | Parcial |
| Costos y consumos | Panel con cifras fijas ilustrativas | Visualización no operativa |
| Informes | Exportaciones CSV de documentos, artículos e imputaciones | Parcial |

## 3. Brechas funcionales verificadas

### 3.1 Imputaciones

La demo permite crear una distribución, pero:
- utiliza tres destinos fijos: Empaque, Frigorífico y Administración;
- no permite agregar libremente sectores o centros de costos;
- no dispone de subsectores/centros de costos configurables;
- no implementa criterios guardados y reutilizables;
- no implementa copia de una distribución previa;
- la acción “Ver / editar” no edita: muestra un aviso;
- la distribución no está vinculada al detalle de renglones de una factura;
- el formulario no permite distribuir un renglón de factura entre varios destinos.

**Cierre requerido:** imputación total, dividida o automática; por importes o porcentajes; criterios reutilizables; excepciones por operación sin alterar la regla original; centros de costos jerárquicos; imputación por renglón; control de suma y trazabilidad.

### 3.2 Servicios y gastos

La pantalla actual registra un gasto simple y un único sector. No ofrece:
- imputación por renglón o concepto;
- varias categorías en una misma factura;
- distribución entre varios sectores;
- centros de costos;
- criterios de distribución guardados;
- asociación documental completa con el comprobante de origen.

**Cierre requerido:** los servicios y gastos deben integrarse al comprobante/documento de origen y a la misma estructura de imputaciones, sin duplicar documentos ni generar stock.

### 3.3 Proveedores y artículos

La demo informa expresamente que las altas son locales/simuladas y que no modifica el Maestro Central.

**Cierre requerido:** definir y conectar el contrato real con el maestro central, respetando las decisiones aprobadas del Bloque A: CUIT opcional; homologación contable; documentación CUIT, IIBB y bancaria; edición recomendada; múltiples unidades; artículos bajo criterio contable. La creación provisional no debe equivaler a homologación definitiva.

### 3.4 Compras, recepción y documentación

La demo contiene operaciones, documentos asociados, cantidades documentadas/recibidas, historial y estados ilustrativos. Las reglas de recepción por sector figuran explícitamente como pendientes de definición en la propia demo.

**Cierre requerido:** contrastar las pantallas y reglas con las definiciones aprobadas del Bloque B: inicio y recepción con ambas modalidades; diferencias registradas; distribución con ambas modalidades; notas de crédito y débito vinculadas. No asumir que la demo ya satisface estas reglas por el solo hecho de mostrar pantallas relacionadas.

### 3.5 Comprobantes y lector

La importación del lector evita duplicar un comprobante ya existente y solicita revisión nuevamente si cambia fecha, importe o moneda de un documento validado/vinculado. La interfaz también aclara que importar la lectura no valida contablemente ni registra stock.

Limitaciones observadas:
- el alta manual indica que no procesa adjuntos;
- el JSON importado no sustituye el resguardo del comprobante original;
- la lectura no equivale a validación fiscal ni contable;
- el flujo de lectura/importación requiere revisión funcional y técnica antes de producción.

**Cierre requerido:** conservar el lector existente y su flujo aprobado; establecer claramente los estados de lectura, revisión, validación y vinculación; preservar el documento original mediante el repositorio documental que se defina para producción.

### 3.6 Persistencia, seguridad e integración

La demo usa `localStorage` y datos semilla en el navegador. La acción de restablecimiento reemplaza los datos locales por la semilla. No hay en este archivo una conexión a API, autenticación real, autorización de servidor ni persistencia multiusuario.

**Cierre requerido:** reemplazar la persistencia local por servicios y almacenamiento del ERP; definir identidad y permisos en backend; registrar auditoría de acciones; acordar contratos de API y tratamiento de archivos. No desplegar esta demo como si fuera una aplicación productiva.

### 3.7 Costos e informes

Las tarjetas y gráficos de Costos y consumos usan importes, porcentajes y variaciones fijas de ejemplo. Los informes exportan CSV desde los datos locales de la demo.

**Cierre requerido:** calcular los informes desde registros confirmados, aplicar filtros por período/proveedor/sector/categoría/cuenta cuando corresponda y separar datos confirmados de pendientes. No mostrar cifras ilustrativas como resultados reales.

## 4. Decisiones funcionales aprobadas que deben conservarse

### Bloque A — Datos maestros y configuración

- CUIT: opcional.
- Homologación: contable.
- Documentación: CUIT, IIBB y bancaria.
- Edición: recomendada.
- Unidades: múltiples.
- Artículos: criterio contable.

### Bloque B — Compras, recepción y documentación

- Inicio de operación: ambas modalidades.
- Recepción: ambas modalidades.
- Diferencias: registrar.
- Distribución: ambas modalidades.
- Notas de crédito/débito: vinculadas.

### Bloque C — Servicios, gastos, imputaciones y costos

- Inicio: ambas modalidades.
- Documentación: provisional.
- Categorías: editables.
- Recurrencia: sí.
- Impuestos: detalle.
- Distribución: completa.
- Destino: sector-contabilidad.
- Aprobación: Contabilidad.
- Informes: ambas modalidades.
- Catálogos: provisionales.

### Bloque D — Gastos y sectorización

- Imputación total a un sector, dividida manualmente o automática.
- Distribución manual por importes o porcentajes.
- Criterios automáticos reutilizables y modificables para una operación particular sin alterar la regla habitual.
- Sectores y centros de costos en dos niveles, administrables por Contabilidad.
- Categoría y cuenta contable diferenciadas del destino sectorial.
- Centro de costos Gastos Generales / Corporativos.
- Una factura puede contener varios renglones, cada uno con categoría, sector, centro de costos e importe propios.
- Una factura sin detalle de renglones puede distribuirse desde el encabezado.
- Control de sumas, pendientes, duplicados y excepciones.
- Historial de modificaciones y responsable.
- Informes trazables hasta el documento de origen.

### Pagos

Contabilidad ya dispone de un sistema para administrar pagos. No desarrollar un circuito paralelo de Tesorería ni convertir la demo en un segundo sistema de pagos. Las definiciones conversadas sobre pago dividido y medios de pago no deben ampliar este alcance; cualquier intercambio con el sistema existente se limitará a la integración estrictamente necesaria y a confirmar con Contabilidad qué dato requiere consultar.

## 5. Reglas transversales de aceptación

1. Un documento se registra una sola vez y mantiene su identidad durante todo el circuito.
2. Los renglones y distribuciones no deben duplicar el comprobante original.
3. La suma de importes imputados debe coincidir con el importe distribuible del documento o renglón, contemplando de forma explícita impuestos y componentes según la regla contable aprobada.
4. Una distribución automática incompleta o sin datos suficientes no se confirma silenciosamente.
5. Una excepción puntual no modifica el criterio reutilizable.
6. Las categorías, sectores y centros deshabilitados conservan sus referencias históricas.
7. Las sugerencias automáticas no se confirman sin la intervención requerida por el circuito.
8. Los estados pendientes no se mezclan con datos confirmados en los informes.
9. Las acciones de alta provisional, homologación, validación y aprobación son estados distintos.
10. Las correcciones conservan el antecedente, usuario, fecha y motivo.
11. Ninguna acción de demo puede presentarse como operación real en maestros, stock, contabilidad o pagos.
12. No se agregan módulos ni circuitos ajenos al alcance aprobado.

## 6. Matriz de trabajo para cerrar V1

| Paquete | Trabajo | Criterio de cierre |
|---|---|---|
| 1. Especificación A-C | Recuperar y consolidar reglas, campos, estados y excepciones aprobados | Documento funcional sin contradicciones |
| 2. Compras/documentos | Completar correspondencia de pantallas y reglas del Bloque B | Casos de recepción, diferencias, vínculos y notas de crédito/débito |
| 3. Gastos/imputaciones | Diseñar e implementar el Bloque D sobre la estructura existente | Imputación total/dividida/automática, renglones, centros y criterios |
| 4. Maestros | Integración con proveedor/artículo y homologación | Contratos reales y permisos |
| 5. Persistencia y seguridad | Sustituir almacenamiento local y acciones simuladas | API, persistencia compartida, autenticación, permisos y auditoría |
| 6. Informes | Reemplazar cifras ilustrativas por consultas reales | Totales verificables, filtros y trazabilidad |
| 7. Pruebas | Probar recorridos completos y excepciones | Evidencia reproducible y criterios de aceptación aprobados |

## 7. Casos mínimos de prueba

1. Alta de proveedor provisional con CUIT omitido.
2. Solicitud de homologación contable con documentación requerida.
3. Alta/propuesta de artículo con varias unidades y criterio contable.
4. Operación de compra con recepción completa.
5. Operación de compra con recepción parcial y diferencia registrada.
6. Vinculación de factura, remito y nota de crédito/débito.
7. Comprobante duplicado: conservar identidad y vínculos; solicitar nueva revisión si cambian datos críticos.
8. Factura de un solo renglón imputada al 100% a un sector.
9. Factura de varios renglones imputados a distintos sectores/categorías.
10. Renglón individual dividido entre varios centros de costos.
11. Factura sin renglones detallados distribuida desde encabezado.
12. Criterio guardado reutilizado en una operación y modificado solo para esa operación.
13. Distribución incompleta: impedir confirmación y señalar diferencia.
14. Gasto general mantenido como corporativo o distribuido con criterio explícito.
15. Informe que excluye pendientes y permite rastrear cada importe hasta su comprobante.
16. Usuario sin permiso: impedir la acción en backend, no solo ocultar el botón.
17. Dos usuarios consultan el mismo registro persistido y ven la misma versión.
18. Auditoría de corrección: conserva valor anterior, valor nuevo, usuario, fecha y motivo.

## 8. Límites de esta auditoría

- Esta revisión inspeccionó el código de la demo en `main`, no una instalación desplegada ni una base de datos productiva.
- No se verificó todavía la API real del ERP ni sus contratos. Por eso la compatibilidad técnica queda pendiente de contraste con el repositorio/API correspondiente.
- Las decisiones A-C se consignan conforme a las aprobaciones registradas en el relevamiento. Para completar el detalle campo por campo, se debe recuperar la especificación íntegra ya trabajada; no inventar campos que no estén en las fuentes.
- No se considera aprobada ninguna ampliación del alcance.

## 9. Dictamen

**Estado actual: DEMO FUNCIONAL PARCIAL — NO LISTA PARA PRODUCCIÓN.**

La demo es una base visual y de flujo reutilizable. El cierre principal no consiste en crear otro sistema, sino en completar el circuito de gastos/imputaciones aprobado, conectar los maestros y servicios reales, sustituir persistencia local y simulaciones, y verificar reglas y pruebas.

La rama de trabajo se mantiene separada de `main`. Este documento no modifica la demo ni declara implementadas las brechas.


## 10. Primer cambio funcional implementado en la rama de cierre

**Archivo:** `demo-contable/index.html`  
**Commit:** `28fc04cb0ce7f655dbedcb837b76af34a7983ce1`

Se corrigió una brecha concreta del flujo de imputaciones:

- El formulario deja de limitar los destinos a Empaque, Frigorífico y Administración.
- Permite seleccionar hasta seis destinos entre los sectores de demostración y Gastos Generales / Corporativos.
- Permite crear una imputación con destinos variables.
- La acción “Editar” abre el formulario con los datos existentes.
- Al editar, conserva el ID de la imputación y actualiza sus datos.
- Controla destinos repetidos, valores negativos, base nula/cero, ausencia de destinos y diferencias de suma.
- Mantiene el registro en estado “Pendiente de revisión” después de crear o modificar; no lo aprueba automáticamente.
- Guarda historial local de creación/modificación en la demo.

**Límite deliberado:** esto sigue siendo una mejora de demostración sobre `localStorage`. No equivale a centros de costos reales, reglas reutilizables, aprobación con permisos de servidor ni persistencia compartida. No se ha desplegado ni fusionado en `main`.

## 11. Verificación pendiente del cambio

Antes de considerar cerrada esta mejora se deben ejecutar pruebas de navegador para:
1. Crear distribución porcentual con dos y más destinos.
2. Crear distribución por importes.
3. Crear distribución por cantidades.
4. Rechazar suma incompleta o excedida.
5. Rechazar valores negativos, destinos duplicados y base cero.
6. Editar una imputación existente y verificar que conserva su ID.
7. Recargar la demo y comprobar persistencia local.
8. Confirmar que la imputación modificada vuelve a pendiente de revisión.

La rama contiene el cambio de código, pero estas pruebas de navegador todavía no están certificadas.


## 12. Segundo paquete de mejoras de la demo

**Commits:** `70a925e6a9994e04c44bbd39b98df1c4dfcd5a89`, `10f77a5b4d3e331fb0b0bbf169bd4eee8bb543a3`, `aee9d7539f67d075baf38fcea106901cc4eb0607`, `bb6562bafaa7c5fdd438ba9a9ffc024820940c63`.

Se incorporaron en la rama de cierre:

- Alta de servicios/gastos con hasta cinco conceptos imputables.
- Por cada concepto: categoría, sector, centro de costos e importe.
- Control de integridad: cada concepto utilizado requiere importe, categoría y sector; los centros deben pertenecer al sector elegido; la suma de conceptos debe coincidir con el total.
- Asociación opcional con un comprobante ya existente.
- Edición de servicios/gastos conservando su ID e historial de cambios.
- Catálogo inicial de categorías y centros de costos ficticios para demostrar la estructura, sin presentarlos como catálogo oficial aprobado.
- Alta de centros de costos y deshabilitación lógica conservando la referencia histórica.
- Catálogo de criterios de distribución reutilizables; el formulario de imputación permite precargar el criterio seleccionado.

**Límites:** el catálogo de categorías inicial y los centros son datos de demostración; no se deben tomar como lista definitiva de sectores, categorías contables o centros reales. Las reglas guardadas todavía deben verificarse en una prueba integral de aplicación, y la persistencia sigue siendo local.

## 13. Estado actualizado

Se completaron mejoras sustanciales en la demo para imputaciones y servicios/gastos, pero la V1 no puede declararse lista para producción ni para integración definitiva porque continúan pendientes:

- prueba automatizada/de navegador de los recorridos nuevos;
- definición y conexión de los catálogos oficiales;
- especificación detallada de campos y estados de los bloques A-C;
- contrato real con la API y el Maestro Central;
- almacenamiento compartido de datos y archivos;
- autenticación, permisos y auditoría de backend;
- validación del tratamiento contable de impuestos y totales;
- sustitución de informes ilustrativos por consultas reales.

No se fusionó la rama ni se modificó `main`.


## 14. Contraste con el repositorio fuente privado MODULO_CONTABLE

Se localizó y revisó también `primeracooperativa-con/MODULO_CONTABLE`, que contiene la fuente privada V0.2 y la documentación técnica del lector.

Hallazgos confirmados en sus fuentes:
- El README declara expresamente que la versión actual es un prototipo experimental, no productivo.
- La arquitectura documentada es HTML/CSS/JavaScript estático ejecutado en navegador.
- La documentación indica que no existe backend, autenticación ni conexión al Maestro Central, Stock o servicio de compras.
- El flujo del lector exporta JSON/CSV localmente; no crea asientos ni movimientos de stock.
- La evaluación registrada del parser informa 257/257 cotejos en campos evaluados sobre 10 comprobantes ficticios; el propio informe aclara que no fue una prueba de extremo a extremo en navegador.
- La integración V16.1/V0.2 mantiene el lector aislado, exige revisión humana y deja la importación como “Por revisar”.
- Las reglas de seguridad prohíben usar documentos reales hasta revisar dependencias externas, privacidad, CSP y alojamiento.

Se compararon los archivos `VERSION_ACTUAL/DEMO_CONTABLE_V0.2/index.html` del repositorio privado y `demo-contable/index.html` de la demo web pública. **No son idénticos** (62.597 y 63.372 caracteres respectivamente, con SHAs distintos). Por eso no se debe reemplazar una fuente por la otra ni sincronizarlas automáticamente. La rama de cierre continúa tomando como base el repositorio solicitado `MODULO_CONTABLE_DEMO_WEB`.

No se encontró en el árbol inspeccionado de `MODULO_CONTABLE` una API o backend del módulo: su contenido visible corresponde a prototipo web, lector, documentos de prueba y documentación. La integración con el ERP requiere el repositorio/contrato del servicio central correspondiente, que no está contenido en esos dos repositorios inspeccionados.

## 15. Verificación técnica realizada sobre la rama de cierre

Se obtuvo el HTML actualizado de `cierre-v1/auditoria-y-especificacion` y se extrajo el bloque JavaScript para análisis sintáctico en un entorno JavaScript V8.

**Resultado:** un bloque de script, sintaxis válida; no se detectaron errores de parseo.

Esta comprobación no simula DOM ni reemplaza las pruebas funcionales en Chrome. En particular, todavía deben verificarse visualmente los formularios dinámicos, las selecciones de sectores/centros, el alta/edición de servicios, la reutilización de criterios y la persistencia al recargar.

## 16. Dictamen actualizado

La rama contiene mejoras de demo y documentación, y el JavaScript supera una comprobación sintáctica. Sin embargo, **no es una entrega productiva ni una integración ERP lista**. El impedimento técnico no puede resolverse inventando endpoints o escribiendo un backend nuevo sin conocer la API institucional y sus permisos.

La entrega honesta posible con las fuentes actuales es una demo funcional de validación local más una especificación de integración y pruebas. Para pasar de allí a producción se requiere el contrato o repositorio del backend/ERP, y ejecutar las pruebas de navegador y de seguridad sobre el entorno autorizado.


## 17. Ajustes posteriores y última verificación

Se agregaron además a la demo:
- administración local de categorías de gastos (alta y deshabilitación lógica);
- acceso directo para guardar un criterio desde una imputación específica;
- el formulario de gastos filtra categorías deshabilitadas y conserva el nombre de las categorías históricas.

Último archivo verificado: `demo-contable/index.html`, blob `d80964739640eae8b293b66d9ebbfe77b4cae802`. El bloque JavaScript volvió a superar la comprobación sintáctica (1 bloque, sin error de parseo).

La verificación sigue siendo sintáctica. No se afirma prueba de interacción de navegador, persistencia multiusuario ni integración productiva.


## 18. Compatibilidad de datos locales de versiones anteriores de la demo

Se agregó una migración defensiva al cargar datos de demostración: si el navegador conserva un conjunto V1 anterior sin los nuevos catálogos `categories`, `costCenters` o `distributionRules`, se incorporan los valores semilla faltantes sin reemplazar los registros existentes de servicios, imputaciones, documentos, compras, proveedores o artículos.

El cambio también superó nuevamente el análisis sintáctico del bloque JavaScript. La conservación real de los datos debe verificarse en Chrome con una copia de datos locales previa; no se afirma haber ejecutado esa prueba de navegador.


## 19. Captura desde cámara del teléfono

Se incorporó en la sección Comprobantes una acción específica **“Fotografiar con la cámara”**:
- abre el selector/captura de imagen del dispositivo mediante `accept="image/*"` y `capture="environment"`, solicitando preferentemente la cámara trasera;
- toma la imagen elegida y la entrega al campo de archivo del lector V16.1 ya integrado, sin modificar el código ni las reglas internas del lector;
- el lector muestra la foto seleccionada, y la persona debe presionar “Leer automáticamente”, revisar/corregir los datos y exportar el JSON como en el circuito habitual;
- si el lector todavía no terminó de cargar o el navegador no permite acceder al iframe, se muestra un mensaje de error y queda disponible la carga habitual desde el propio lector.

**Alcance actual:** una fotografía por captura/lectura. Para varias páginas, se deben procesar las páginas como lecturas separadas por ahora; todavía no se construye un PDF multipágina desde una secuencia de fotos. El comportamiento exacto del selector/cámara depende del navegador y del dispositivo, y requiere prueba en un teléfono real con la demo servida por HTTPS.

Se agregó un caso Playwright que verifica la transferencia de un archivo de imagen al lector embebido y la habilitación de “Leer automáticamente”. El test automatizado simula la selección de archivo; no reemplaza la prueba física de la cámara del teléfono.


## 20. Corrección detectada por pruebas automatizadas

La prueba de edición encontró que el controlador enviaba el identificador del servicio en el segundo argumento, mientras que el formulario actualizado lo recibe en el primero. Se corrigió la llamada para que abra el registro seleccionado y mantenga su identificador. También se agregó concurrencia/cancelación de ejecuciones duplicadas y un límite de duración al workflow para evitar colas de pruebas superpuestas.

La siguiente ejecución del workflow sobre el commit corregido debe confirmar los ocho recorridos, incluido el caso nuevo de transferencia de imagen al lector. Hasta que termine, no se registra un resultado aprobado.
