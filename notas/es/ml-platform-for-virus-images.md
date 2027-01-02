---
id: ml-platform-for-virus-images
tipo: proyecto
titulo: Plataforma de ML para imágenes de virus
resumen: Del microscopio al resultado
origen: pagina
---

# Plataforma de ML para imágenes de virus

## Qué es
Un laboratorio busca virus en fotos de microscopio de muestras de tejido. Dirigí al equipo que construyó en AWS la aplicación que conecta el software del laboratorio con los modelos de IA en Databricks: recibe cada foto, le pregunta al modelo, aplica las reglas del laboratorio y devuelve el resultado. Lo hice en EY.

## Ficha
- **Mercado**: Farmacéutica, laboratorio
- **Empresa**: Una farmacéutica global, en EY
- **Tipo de trabajo**: Construida y desplegada, 2025
- **Mi papel**: Líder técnico y arquitecto
- **Tamaño**: 3 desarrolladores, unos 8 meses
- **A quién le sirve**: Laboratorios y plantas que revisan imágenes una por una

## El reto
Para saber si una muestra tenía virus, el laboratorio la dejaba incubar 7 días como mínimo y después una persona la revisaba en el microscopio y la etiquetaba a mano. La empresa ya tenía modelos de IA que podían leer esas fotos, pero nada los conectaba con el software que el laboratorio usa todos los días.

## Qué hice
- Dirigí a un equipo de 3 desarrolladores durante unos 8 meses, en 2025.
- Diseñé la arquitectura y toda la solución, en módulos separados.
- Trabajé con el cliente para entender las reglas del laboratorio y convertirlas en pasos.
- Revisé todo el código, los despliegues y que cada parte funcionara.
- También llevé el plan de trabajo y las sesiones, y resolví lo que detenía al equipo.

## Arquitectura, paso a paso
1. **Laboratorio**
   - Software del laboratorio (Microscopios e inventario): Maneja los microscopios, toma las fotos y lleva el inventario de las muestras. Manda las fotos y lee los resultados. Sigue: Da permiso para subir, Fotos de cada plato.
2. **API Gateway**
   - Da permiso para subir (AWS Lambda): Crea un enlace temporal para subir una foto. Así la foto va directo a S3 y no pasa por la API. Sigue: Fotos de cada plato.
   - Contesta consultas (AWS Lambda): Una segunda API, hecha de la misma forma. Entrega los resultados y permite descargar las fotos. Sigue: Software del laboratorio.
3. **Amazon S3**
   - Fotos de cada plato (Con el ID del plato): Son fotos de microscopio de platos con muestras de tejido. De aquí las leen los modelos. Sigue: Llegó una foto, Ordena los datos.
4. **EventBridge**
   - Llegó una foto (Evento): Cuando una foto cae en S3, manda un aviso con el ID del plato. Así se controla qué arranca y para qué foto. Sigue: Prepara la pregunta.
5. **Step Functions**
   - Prepara la pregunta (AWS Lambda): Junta lo que el modelo necesita saber además de la foto: tipo de microscopio, zoom, virus y fecha. Esa lista la definió el equipo de ciencia de datos. Sigue: Llama al modelo.
   - Llama al modelo (AWS Lambda): Hace una llamada por cada foto y espera la respuesta. Sigue: Busca el virus, Aparta lo que falla.
   - Aparta lo que falla (DLQ): Una cola aparte para lo que no se pudo procesar. Lo demás sigue su camino. Sigue: Registro de cada corrida.
   - Aplica las reglas (AWS Lambda): Cuenta los positivos de cada cuadrante y decide si el cuadrante es positivo. Luego hace lo mismo con el plato completo, y lo etiqueta. Sigue: Resultados.
6. **Databricks**
   - Busca el virus (Model endpoints): El modelo divide la muestra en cuadrantes, como una matriz, se acerca a cada uno y busca señales del virus: partículas, cambios de color. Lo entrenaron los científicos de datos de la empresa. Sigue: Aplica las reglas.
   - Ordena los datos (Unity Catalog): Controla qué archivos y datos puede leer cada modelo. Sigue: Busca el virus.
7. **Amazon RDS**
   - Registro de cada corrida (Corridas y fallas): Qué corrió, qué falló y cuándo. Sirve para vigilar la plataforma.
   - Etiqueta manual (Para comparar): Lo que decidió una persona sobre la misma muestra. Se guarda junto al resultado del modelo, para compararlos.
   - Resultados (Por cuadrante y plato): La matriz de cada muestra como tabla, con la etiqueta de cada cuadrante y del plato completo. Sigue: Contesta consultas.
8. **Red y seguridad**
   - Red privada compartida (VPC): Une las cuentas donde viven la aplicación, Databricks y los servidores del laboratorio.
   - Cifra los datos (AWS KMS): Guarda las llaves con las que se cifran los datos.
9. **Despliegue**
   - Instala todo (Terraform): Toda la infraestructura está escrita como código, así se instala igual cada vez. Sigue: Da permiso para subir.

## En todo el sistema
- Todo como código (Terraform)
- Habla con Databricks por red privada (VPC)

## Por qué está hecha así
Recibir, procesar y consultar son partes separadas. El modelo puede cambiar sin tocar cómo manda sus fotos el laboratorio.

## Qué se decidió y por qué
- **Módulos separados**: Recibir fotos, procesarlas y consultar resultados son partes separadas. El modelo puede cambiar sin tocar cómo manda sus fotos el laboratorio.
- **Un enlace temporal para subir cada foto**: Es la forma segura de que un sistema externo suba y lea archivos en S3 por su cuenta. Cada enlace sirve para una sola foto y nosotros controlamos cuándo vence.
- **Una base propia para los resultados**: El laboratorio consulta los resultados muchas veces. Leerlos de una base transaccional es más eficiente que preguntarle a Databricks cada vez.
- **La etiqueta manual junto a la del modelo**: Guardar las dos permite compararlas y saber qué tanto acierta el modelo.

## Lo más difícil
La red. La aplicación tenía que hablar con los modelos de Databricks y con los servidores del laboratorio, y cada uno vivía en una cuenta distinta de la empresa, con una seguridad muy estricta. La conexión se hizo por redes privadas compartidas (VPC).

## Qué salió mal y cómo se resolvió
- **Las reglas del laboratorio todavía no eran pasos**: Cuántos positivos hacen positivo a un cuadrante, y cuántos cuadrantes a un plato. Lo definimos con el cliente y cada regla quedó como un paso del proceso.
- **Una foto puede fallar a medio camino**: Lo que falla se va a una cola aparte (DLQ) y queda anotado en la base, para revisarlo sin detener lo demás.

## Componentes
- **API Gateway**: Dos puertas para el software del laboratorio: una para mandar fotos y otra para leer resultados.
- **Amazon S3**: Guarda cada foto con el ID de su plato.
- **EventBridge**: Se entera de que llegó una foto y arranca el proceso.
- **Step Functions**: Cuida el orden de los pasos y lo que falla.
- **AWS Lambda**: Llama al modelo por cada foto y aplica las reglas del laboratorio.
- **Databricks**: Donde viven los modelos. Los entrenaron los científicos de datos de la empresa.
- **Amazon RDS**: Guarda los resultados, las etiquetas manuales y el registro de cada corrida.
- **Terraform**: Instala todo desde código.

## Resultado
El laboratorio puede mandar sus fotos desde el software que ya usa y recibir qué cuadrantes y qué platos salen positivos. El objetivo de todo el proyecto era pasar de 7 días o más a 4. Esa reducción viene de los modelos; mi equipo construyó lo que permite usarlos desde el laboratorio.

## Lo que aprendí
Tener las reglas bien definidas antes de empezar a construir. Las del laboratorio cambiaron mucho durante el proyecto, y cada cambio obligaba a rehacer trabajo.

## El camino de una foto
| Paso | Qué pasa | Dónde |
|---|---|---|
| Llega | El software del laboratorio la sube con un enlace temporal | Amazon S3 |
| Arranca el proceso | Su llegada manda un aviso, con el ID del plato | EventBridge |
| Se lee | El modelo busca el virus, cuadrante por cuadrante | Databricks |
| Se etiqueta | Las reglas del laboratorio deciden si el cuadrante y el plato son positivos | AWS Lambda |
| Se consulta | El laboratorio lee el resultado desde su propio software | API Gateway |

## Qué viaja con cada foto
| Dato | Para qué lo necesita el modelo |
|---|---|
| Tipo de microscopio | Cada uno toma la foto distinto |
| Zoom | Para saber el tamaño de lo que ve |
| Virus que se busca | Cada uno se nota a su manera: partículas, cambios de color |
| Fecha de la foto | Para ubicar la foto en el tiempo |

## A mano y con el modelo
|   | A mano | Objetivo con el modelo |
|---|---|---|
| Tiempo | 7 días o más | 4 días |
| Quién busca el virus | Una persona, en el microscopio | El modelo, en cada cuadrante |
| Cómo se decide | Etiqueta manual | La misma regla para todos los platos |

## Más a fondo
- **Mi papel**: líder técnico y arquitecto, con un equipo de 3 desarrolladores, durante unos 8 meses de 2025. El diseño de la arquitectura y de la solución fue mío, y revisé todo: código, despliegues y funcionamiento. También llevé el plan de trabajo y las sesiones con el cliente.
- **Qué hizo cada quién**: los científicos de datos de la empresa entrenaron los modelos. Mi equipo construyó la aplicación que los conecta con el laboratorio y la infraestructura donde corre.
- **Cómo era antes**: la muestra incubaba 7 días como mínimo, y después una persona la revisaba en el microscopio y la etiquetaba a mano.
- **El objetivo**: detectar la presencia de virus en 4 días en lugar de 7 o más. Así rota más rápido el inventario de muestras y se ahorra. Es la meta de todo el proyecto, no una medición. La reducción de tiempo viene de los modelos; mi equipo hizo la aplicación que permite usarlos desde el laboratorio.
- **Cómo lee el modelo una foto**: divide la muestra en cuadrantes, como una matriz, se acerca a cada uno y busca señales. Cada virus se nota a su manera: partículas, cambios de color y otras.
- **Qué recibe el modelo**: la foto y sus datos: tipo de microscopio, zoom, ID del virus y fecha de la foto. El equipo de ciencia de datos definió cuáles hacían falta.
- **Cómo sube una foto**: el software del laboratorio le pide permiso a una API (API Gateway y Lambda). La API contesta con un enlace temporal, una URL prefirmada, y la foto va directo a S3. Cada enlace sirve para un solo archivo y vence en el tiempo que se le fija. Es una forma segura de que un sistema externo suba y lea archivos sin darle acceso al almacén.
- **Qué arranca el proceso**: al caer la foto en S3, EventBridge manda un evento con el ID del plato y arranca Step Functions.
- **Qué hace Step Functions**: cuida el orden de las Lambdas: preparar los datos, llamar al modelo una vez por foto, recibir la respuesta, aplicar las reglas y guardar. Lo que falla se va a una cola aparte (DLQ).
- **Las reglas del laboratorio**: dicen cuántos positivos hacen positivo a un cuadrante y cuántos cuadrantes hacen positivo al plato. Se definieron con el cliente y viven en las Lambdas, no en el modelo.
- **Qué guarda Amazon RDS**: los resultados por cuadrante y por plato, las etiquetas manuales y el registro de cada corrida con sus fallas.
- **Por qué RDS y no consultar Databricks**: el laboratorio consulta resultados muchas veces, y una base transaccional contesta de forma más eficiente.
- **Cómo se leen los resultados**: con una segunda API, hecha igual que la primera. También permite descargar las fotos.
- **La red**: la aplicación, Databricks y los servidores del laboratorio estaban en cuentas distintas. Se unieron con VPC compartidas para que las Lambdas hablaran con los modelos. Fue uno de los retos más grandes, por la seguridad que piden empresas de este tamaño.
- **El otro reto grande**: entender las reglas del negocio y convertirlas en los pasos de Step Functions.
- **Cómo se compara con una persona**: la etiqueta manual se guarda junto a la del modelo. Eso permite calcular qué tanto acierta cada versión del modelo.
- **Qué haría distinto**: dejar las reglas del negocio bien definidas antes de empezar a construir. Cambiaron mucho durante el proyecto, y eso obliga a rehacer trabajo.
- **Cómo se instala**: toda la infraestructura está en Terraform.

## Herramientas
AWS · API Gateway · AWS Lambda · Step Functions · EventBridge · Amazon S3 · Amazon RDS · AWS KMS · Terraform · Databricks · Unity Catalog

## Ver también
- [[data-architecture-for-biopharma|Arquitectura de datos para biofarma]]
- [[data-lake-assessment-for-energy|Assessment de data lake para energía]]
- [[point-of-sale-that-works-offline|Punto de venta que funciona sin internet]]
- [[orderly-platform-shutdown|Cierre ordenado de una plataforma]]
- [[stock-referee|Árbitro del inventario]]
- [[every-channel-one-case|Todos los canales, un solo expediente]]
