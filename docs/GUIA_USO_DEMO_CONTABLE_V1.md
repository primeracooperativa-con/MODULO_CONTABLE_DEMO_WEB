# Guía de uso — Demo Módulo Contable V1

## Para qué sirve

Esta demo permite recorrer y validar con datos ficticios los circuitos de compras, comprobantes, proveedores, artículos, servicios/gastos e imputaciones. No registra operaciones reales ni reemplaza el sistema contable institucional.

## Cómo abrirla

La página principal de la demo es `demo-contable/index.html`. Debe servirse desde un sitio web (HTTP/HTTPS), no abrirse como archivo local `file://`, para que el lector embebido pueda cargar correctamente sus recursos.

## Recorrido de comprobantes

1. Entrar a **Comprobantes**.
2. En computadora, usar el selector de archivos del lector V16.1.
3. En celular, tocar **Fotografiar con la cámara**. El navegador solicitará abrir la cámara o el selector de captura, preferentemente la cámara trasera.
4. Confirmar la foto. La imagen debe aparecer dentro del lector.
5. Tocar **Leer automáticamente**.
6. Revisar y corregir los campos y renglones detectados.
7. Exportar JSON desde el lector.
8. Volver a la sección de comprobantes y usar **Importar lectura JSON**.
9. El documento ingresa a la bandeja como **Por revisar**. La lectura no equivale a validación contable ni genera stock.

La captura actual transfiere una fotografía por lectura. Si un comprobante tiene varias páginas, procesarlas por separado por ahora y conservar el original completo en el archivo documental.

## Recorrido de servicios y gastos

1. Entrar a **Servicios y Gastos**.
2. Seleccionar **Registrar servicio/gasto**.
3. Completar concepto general, proveedor, fecha e importe total.
4. Si el comprobante ya está cargado, vincularlo desde el selector.
5. Para cada concepto utilizado, completar categoría, sector e importe; centro de costos es opcional.
6. Verificar que la suma de los conceptos coincida exactamente con el total del gasto.
7. Guardar. Para corregir un registro existente, usar **Editar**.

Los conceptos no generan artículos ni movimientos de stock.

## Recorrido de imputaciones

1. Entrar a **Imputaciones**.
2. Crear una imputación seleccionando operación y modalidad: porcentajes, importes o cantidades.
3. Elegir los destinos y completar los valores.
4. La suma debe coincidir con la base elegida. Si no coincide, el sistema no guarda.
5. Para corregir una imputación, usar **Editar**.
6. Para guardar un criterio reutilizable, usar **Guardar criterio** en la imputación.
7. Los centros de costos y categorías pueden administrarse en esta sección. Los valores iniciales son ejemplos y deben reemplazarse por los catálogos reales cuando se valide el diseño.

## Datos y limitaciones

- La demo usa `localStorage`: los datos quedan en el navegador y perfil donde se utiliza.
- No sincroniza entre computadoras ni usuarios.
- Los datos de ejemplo son ficticios.
- No cargar facturas reales, datos personales ni documentación sensible.
- No se conecta a SharePoint, API ERP, maestros reales, pagos ni stock.
- La importación del JSON del lector conserva los datos interpretados y el nombre del archivo; no incorpora el PDF/foto original a la demo.
- Si se usa la opción de restablecer datos de demostración, se reemplazan los datos locales del navegador por los datos ficticios iniciales. Exportar o registrar por separado cualquier prueba que se quiera conservar.

## Pruebas automatizadas

El repositorio incluye pruebas E2E con Playwright para imputaciones, servicios/gastos, catálogos, persistencia local y transferencia de imagen al lector. El estado vigente debe consultarse en la ejecución de GitHub Actions vinculada al pull request de cierre; no tomar una ejecución anterior como resultado de la última versión.
