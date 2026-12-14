# LAKA Dashboards · Llancunet Solutions

Demo de Network, el widget de LAKA Soluciones Tecnológicas (Willian Tola, GPLv3), adaptado por Llancunet Solutions. Ejecuta el CSS y JavaScript reales de LAKA 0.43.0, con HTML generado por su controlador y datos completamente ficticios.

Demo para el cliente: https://llancunetsolutions.github.io/laka-dashboards/

Sectoriales: resumen de acceso multipunto, clientes asociados y sin lectura reciente, filtros de señal, SNR derivado de señal menos ruido, airtime reportado, tráfico y detalle de CPE.

MikroTik: resumen de router, tráfico de interfaces, ópticas, tasas y acumulados FCS, sesiones BGP con nombre y estado.

OLTs: resumen actualizado, ONUs por estado y potencia, PONs y filtros por puerto, prioridades y salud del equipo.

Radioenlaces: enlaces AP/STA con calidad RF, tráfico, capacidad y detalle de sus extremos.

Accesos directos: #sector, #mikrotik, #olt y #radio.

Los datos y los nombres se inventan para mostrar funciones; ningún equipo real está conectado. La disponibilidad de métricas en producción depende del modelo, firmware y plantilla. La demo no recibe credenciales ni permite guardar cambios en un Zabbix.

## Generación y comprobación

Los escenarios están en widget/fake-zabbix.cjs. El generador utiliza PHP 8.3, el código fuente de la interfaz Zabbix 7.4 y el módulo LAKA mediante las variables PHP_BIN, ZABBIX_UI y WIDGET_DIR. Ejecutar node widget/build-widget.cjs para generar las vistas y copiar los recursos del módulo.

También se puede reutilizar un escenario ficticio y su render ya generado mediante DEMO_FAKE_JSON y DEMO_RENDER_JSON, conservando WIDGET_DIR. No utilizar capturas de producción para este sitio público.

Ejecutar node test-browser.cjs y abrir el documento local generado. La comprobación recorre las cuatro vistas, abre equipos, activa ópticas/FCS/BGP y los filtros de ONUs y clientes, y detecta errores JavaScript. Su resultado debe ser data-qa=PASS con las cuatro vistas en data-views.

El simulador de Zabbix se encuentra en widget/runtime.js. Los recursos del widget y su licencia se conservan en el directorio de distribución incluido en este repositorio.

El render del demo conserva la edad relativa de cada muestra ficticia y la ajusta al reloj de generación de la vista. Así, generar los escenarios y renderizarlos en momentos distintos no convierte lecturas válidas en datos antiguos. Las comprobaciones de navegador validan también las métricas de las tres sectoriales.
