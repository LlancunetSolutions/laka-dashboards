# LAKA Dashboards · Llancunet Solutions

Consola de OLT y de radioenlaces dentro de Zabbix con el widget **Network** de **LAKA Soluciones Tecnológicas**
(autor: Willian Tola, licencia GPLv3), adaptado por Llancunet Solutions.

**Ver la demo:** https://llancunetsolutions.github.io/laka-dashboards/
(OLT: `#olt` · radioenlaces: `#radio`)

Los tableros de Grafana están en https://llancunetsolutions.github.io/grafana-zabbix/

Todos los datos son ficticios: nodos, abonados, direcciones IP (rango de documentación 192.0.2.0/24) y valores.
Ningún equipo real está conectado a esta página.

## Cómo está hecha

Se ejecuta el JavaScript y el CSS reales del widget (`vendor/laka-network/`, con su licencia); el HTML lo generó su
propio controlador PHP a partir de datos ficticios con las mismas claves que crean las plantillas. El entorno de
dashboard de Zabbix que el widget necesita está simulado en `widget/runtime.js`.

Para regenerarlo hace falta PHP 8.3 y la carpeta `ui/` del código fuente de Zabbix 7.4:

```
PHP_BIN=<php> ZABBIX_UI=<zabbix/ui> WIDGET_DIR=<laka-network-switch> node widget/build-widget.cjs
```

## Contacto

Llancunet Solutions · https://github.com/LlancunetSolutions
