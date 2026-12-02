# Módulo Contable — Demo Web V1

Demo funcional para validar con datos ficticios los circuitos del Módulo Contable de Primera Cooperativa.


## Demo en línea

[**Abrir Demo Módulo Contable V1**](https://primeracooperativa-con.github.io/MODULO_CONTABLE_DEMO_WEB/demo-contable/)

La demo se publica desde GitHub Pages. Para la captura desde cámara, abrir el enlace en el navegador del teléfono y autorizar el acceso a la cámara.

## Abrir la demo

El punto de entrada es [demo-contable/index.html](demo-contable/index.html).

Para ejecutarla localmente, descargar/clonar el repositorio y servir la carpeta raíz por HTTP. Por ejemplo, con Node.js instalado:

```bash
npx http-server . -p 4173
```

Luego abrir:

```
http://localhost:4173/demo-contable/
```

No abrir con `file://`: el lector V16.1 se carga dentro de un iframe y necesita un origen HTTP/HTTPS.

## Qué se puede validar

- Compras y comprobantes de demostración.
- Lector V16.1 y carga de JSON interpretado.
- Captura de fotografía desde el teléfono (requiere HTTPS y permiso de cámara).
- Servicios y gastos con distribución por conceptos.
- Imputaciones por porcentaje, importe o cantidad.
- Categorías, sectores, centros de costos y criterios reutilizables.
- Informes de demostración.

## Datos y seguridad

- Solo datos ficticios.
- Persistencia local en el navegador mediante localStorage.
- No sincroniza entre usuarios o dispositivos.
- No usar facturas reales ni documentación sensible.
- No conecta con ERP, SharePoint, maestros, stock ni pagos productivos.
- La captura desde cámara entrega una foto por lectura al lector; varias páginas se procesan por separado.

## Documentación

- [Guía de uso](docs/GUIA_USO_DEMO_CONTABLE_V1.md)
- [Auditoría funcional y estado de cierre](docs/CIERRE_V1_AUDITORIA_FUNCIONAL.md)
- [Contrato conceptual de datos](docs/CONTRATO_CONCEPTUAL_DATOS_CONTABLE_V1.md)

## Pruebas automatizadas

La suite Playwright se ejecuta mediante GitHub Actions en el pull request de cierre. Revisar la última ejecución vinculada al PR; no tomar resultados de commits anteriores como aceptación de la versión actual.
