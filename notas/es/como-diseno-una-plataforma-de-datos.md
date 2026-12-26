---
id: como-diseno-una-plataforma-de-datos
tipo: ideas
titulo: Cómo diseño una plataforma de datos
resumen: Mis decisiones técnicas en datos
claves: cómo diseñas una plataforma de datos, cómo diseñas un lakehouse, cómo diseñas un data lake, arquitectura medallion, medallion, bronze silver gold, calidad de datos, cómo validas los datos, cómo migras, migrar pipelines, estrategia de migración, data warehouse o lakehouse
origen: a mano
---

# Cómo diseño una plataforma de datos

Esto es lo que hago en general, aprendido de varios proyectos:

- **Capas.** Crudo, limpio y listo para usar (bronze, silver y gold). El original se guarda sin tocar, para poder rehacer todo lo demás.
- **Que un número signifique lo mismo.** Todas las capas agregan con las mismas funciones. Cuando cada capa calcula a su manera, los totales dejan de cuadrar.
- **Cargar sin duplicar.** Con merge y upsert: lo que existe se actualiza y lo nuevo se agrega, así una carga se puede repetir sin miedo.
- **Calidad.** Las reglas corren en cada carga y dejan registro. Cargar, revisar y publicar son pasos separados, para detener un problema antes de que llegue al negocio.
- **De dónde viene cada fila.** Cada una dice de qué archivo y de qué corrida salió, y una prueba falla si se pierde una sola.
- **Publicar por versiones.** Quien consume los datos pasa a la versión nueva solo cuando está completa.
- **Migrar.** El proceso de antes y el nuevo corren con los mismos datos hasta que dan idéntico. Hasta entonces no se apaga el viejo.
- **Muchos mercados o clientes.** Un solo proceso que lee los ajustes de cada uno, en vez de copiar código.
- **Menos herramientas.** Una sola para transformar se mantiene mejor que tres.
- **Que se encuentre.** Un catálogo, porque los datos buenos no bastan si el negocio no los encuentra.

Ver también:
- [[global-financial-lakehouse|Lakehouse financiero global]]
- [[smart-meter-lakehouse|Lakehouse de medidores inteligentes]]
- [[pharmacy-data-platform|Plataforma de datos para farmacias]]
- [[data-governance-for-a-fintech|Gobierno de datos para una fintech]]
