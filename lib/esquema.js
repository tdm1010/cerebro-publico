// Las tres empresas inventadas del Lakehouse: tablas, columnas y quién puede ver cada una.
// p = pública · i = interna · c = confidencial
const T = (que, cols) => ({que, cols});
const C = s => Object.fromEntries(s.trim().split('\n').map(r => { const [n, tipo, nivel, ...q] = r.trim().split(' '); const [es, en] = q.join(' ').split(' / '); return [n, {tipo, nivel, que:[en, es]}]; }));

export const PUESTOS = {
  consulta: {t:['Viewer','Consulta'], ve:['p'], quien:['Laura, from the sales floor','Laura, de piso de ventas']},
  analista: {t:['Analyst','Analista'], ve:['p','i'], quien:['Diego, business analyst','Diego, analista de negocio']},
  admin:    {t:['Administrator','Administrador'], ve:['p','i','c'], quien:['Elena, director','Elena, directora']},
};
export const HOY = '2026-11-30'; // último día con datos

export const EMPRESAS = {
  retail: {t:['Online store','Tienda en línea'], moneda:'USD', que:['An invented online store with well-known products. Its sales and customers are sample data.','Una tienda en línea inventada con productos conocidos. Sus ventas y clientes son datos de muestra.'], tablas:{
    customers:T(['Customers','Clientes'], C(`
      customer_id INTEGER p número del cliente / customer number
      name TEXT i nombre / name
      email TEXT i correo / email
      phone TEXT i teléfono / phone
      country TEXT p país / country
      city TEXT p ciudad / city
      signup_date TEXT p fecha de registro, AAAA-MM-DD / signup date, YYYY-MM-DD
      segment TEXT p tipo de cliente: new, standard, premium, vip / customer type: new, standard, premium, vip`)),
    categories:T(['Product categories','Categorías de productos'], C(`
      category_id INTEGER p número de la categoría / category number
      name TEXT p nombre / name
      parent_category_id INTEGER p categoría que la contiene; aquí todas son principales, va vacío / parent category; here all are main ones, so it is empty
      description TEXT p descripción / description`)),
    products:T(['Products','Productos'], C(`
      product_id INTEGER p número del producto / product number
      sku TEXT p clave / code
      name TEXT p nombre / name
      brand TEXT p marca / brand
      category_id INTEGER p categoría / category
      price REAL p precio de lista / list price
      cost REAL c lo que le cuesta a la empresa / what it costs the company
      stock_quantity INTEGER p piezas en almacén / units in stock
      status TEXT p active o discontinued / active or discontinued`)),
    orders:T(['Orders','Pedidos'], C(`
      order_id INTEGER p número del pedido / order number
      customer_id INTEGER p cliente / customer
      order_date TEXT p fecha, AAAA-MM-DD / date, YYYY-MM-DD
      total_amount REAL i total cobrado / total charged
      status TEXT p completed, cancelled o refunded (reembolsado) / completed, cancelled or refunded
      shipping_country TEXT p país de envío / shipping country
      payment_method TEXT i forma de pago / payment method`)),
    order_items:T(['Products inside each order','Productos de cada pedido'], C(`
      order_id INTEGER p pedido / order
      product_id INTEGER p producto / product
      quantity INTEGER p piezas / units
      unit_price REAL i precio cobrado por pieza / price charged per unit
      discount REAL i descuento de todo el renglón en dinero; importe del renglón = quantity * unit_price - discount / discount for the whole line, in money; line amount = quantity * unit_price - discount`)),
    employees:T(['Employees','Empleados'], C(`
      employee_id INTEGER p número de empleado / employee number
      name TEXT i nombre / name
      email TEXT i correo / email
      department TEXT p área / department
      role TEXT p puesto / role
      hire_date TEXT p fecha de ingreso / hire date
      salary REAL c sueldo anual / yearly salary
      manager_id INTEGER i jefe / manager`))}},
  farmacia: {t:['Pharmacy chain','Cadena de farmacias'], moneda:'MXN', que:['An invented chain of 80 pharmacies in Mexico, with well-known medicines. Its sales and patients are sample data.','Una cadena inventada de 80 farmacias en México, con medicinas conocidas. Sus ventas y pacientes son datos de muestra.'], tablas:{
    medicamentos:T(['Medicines','Medicamentos'], C(`
      medicamento_id INTEGER p número del medicamento / medicine number
      nombre_comercial TEXT p marca / brand name
      principio_activo TEXT p sustancia / active ingredient
      forma_farmaceutica TEXT p tableta, jarabe… / tableta (tablet), jarabe (syrup)…
      presentacion TEXT p concentración, como 500mg / strength, such as 500mg
      clase_terapeutica TEXT p para qué se usa: analgesico, antibiotico, antidiabetico… / what it is for: analgesico, antibiotico, antidiabetico…
      es_controlado INTEGER p 1 si pide receta especial / 1 if it needs a special prescription
      precio_publico REAL p precio de venta / sale price
      precio_costo REAL c lo que le cuesta a la empresa / what it costs the company
      laboratorio TEXT p fabricante / manufacturer`)),
    sucursales:T(['Stores','Sucursales'], C(`
      sucursal_id INTEGER p número de sucursal / store number
      nombre TEXT p nombre / name
      ciudad TEXT p ciudad / city
      estado TEXT p estado de México / Mexican state
      region TEXT p región del país / region of the country
      fecha_apertura TEXT p fecha en que abrió / opening date
      metros_cuadrados INTEGER p tamaño / size in square meters
      capacidad_almacen INTEGER p cajas que caben / boxes it can store`)),
    pacientes:T(['Patients','Pacientes'], C(`
      paciente_id INTEGER p número de paciente / patient number
      nombre TEXT i nombre / name
      fecha_nacimiento TEXT i fecha de nacimiento / date of birth
      genero TEXT p F, M u O / F, M or O
      codigo_postal TEXT p código postal / postal code
      tiene_seguro INTEGER p 1 si tiene seguro / 1 if insured
      aseguradora TEXT i aseguradora / insurer
      condiciones_cronicas TEXT c enfermedades crónicas / chronic conditions
      cie10_principal TEXT c clave CIE-10 de esa enfermedad / ICD-10 code of that condition`)),
    doctores:T(['Doctors','Doctores'], C(`
      doctor_id INTEGER p número de doctor / doctor number
      nombre TEXT i nombre / name
      especialidad TEXT p especialidad / specialty
      numero_licencia TEXT i cédula / license
      hospital_afiliado TEXT p hospital / hospital`)),
    prescripciones:T(['Prescriptions','Recetas'], C(`
      prescripcion_id INTEGER p número de receta / prescription number
      paciente_id INTEGER p paciente / patient
      doctor_id INTEGER p doctor / doctor
      medicamento_id INTEGER p medicamento / medicine
      fecha_emision TEXT p fecha de la receta / prescription date
      dosis TEXT i indicación / instructions
      duracion_dias INTEGER p días de tratamiento / days of treatment
      diagnostico TEXT c diagnóstico / diagnosis
      cie10_codigo TEXT c clave CIE-10 del diagnóstico / ICD-10 code of the diagnosis`)),
    dispensaciones:T(['Medicines handed over in store','Medicamentos entregados en sucursal'], C(`
      dispensacion_id INTEGER p número de entrega / dispensing number
      prescripcion_id INTEGER p receta / prescription
      sucursal_id INTEGER p sucursal / store
      fecha TEXT p fecha de entrega / date
      cantidad INTEGER p cajas entregadas / boxes
      precio_pagado REAL i precio total de la entrega; las ventas se suman con esta columna / total price of the delivery; add this column for sales
      metodo_pago TEXT i forma de pago / payment method
      reembolso_aseguradora REAL i parte de precio_pagado que cubrió la aseguradora; el paciente pagó la diferencia / part of precio_pagado covered by the insurer; the patient paid the difference`))}},
  clinica: {t:['Medical studies clinic','Clínica de estudios'], moneda:'MXN', que:['An invented clinic that does lab tests and medical imaging. Its patients and appointments are sample data.','Una clínica inventada que hace análisis de laboratorio y estudios de imagen. Sus pacientes y citas son datos de muestra.'], tablas:{
    pacientes:T(['Patients','Pacientes'], C(`
      paciente_id INTEGER p número de paciente / patient number
      nombre TEXT i nombre / name
      fecha_nacimiento TEXT i fecha de nacimiento / date of birth
      genero TEXT p F, M u O / F, M or O
      codigo_postal TEXT p código postal / postal code
      seguro_medico TEXT i seguro / insurance
      numero_poliza TEXT c número de póliza / policy number
      historial_clinico TEXT c historial / medical history`)),
    estudios:T(['Studies offered','Estudios que se ofrecen'], C(`
      estudio_id TEXT p clave del estudio / study code
      nombre TEXT p nombre / name
      categoria TEXT p laboratorio_clinico, imagenologia, cardiologia, ginecologia, endoscopia, neurologia o paquete_preventivo / laboratorio_clinico, imagenologia, cardiologia, ginecologia, endoscopia, neurologia or paquete_preventivo
      subcategoria TEXT p más detalle: hematologia, quimica, radiografia, ultrasonido, tomografia, resonancia… / more detail: hematologia, quimica, radiografia, ultrasonido, tomografia, resonancia…
      duracion_minutos INTEGER p duración / length in minutes
      requiere_ayuno INTEGER p 1 si hay que ir en ayunas / 1 if fasting is needed
      precio_publico REAL p precio de venta / sale price
      precio_costo REAL c lo que le cuesta a la empresa / what it costs the company
      tiempo_resultado_horas REAL p horas para tener el resultado / hours until the result`)),
    tecnicos:T(['Technicians','Técnicos'], C(`
      tecnico_id INTEGER p número de técnico / technician number
      nombre TEXT i nombre / name
      especialidad TEXT p especialidad / specialty
      certificacion TEXT p certificación / certification
      fecha_contratacion TEXT p fecha de ingreso / hire date
      salario REAL c sueldo mensual / monthly salary`)),
    equipos:T(['Equipment','Equipos'], C(`
      equipo_id INTEGER p número de equipo / equipment number
      nombre TEXT p nombre / name
      tipo TEXT p tipo de equipo / machine type
      sucursal_id INTEGER p sucursal / branch
      fabricante TEXT p fabricante / manufacturer
      modelo TEXT p modelo / model
      fecha_compra TEXT p fecha de compra / purchase date
      costo_inversion REAL c lo que costó, en dólares (USD) / what it cost, in US dollars (USD)
      estado TEXT p operativo, mantenimiento o baja / operativo (working), mantenimiento (maintenance) or baja (retired)`)),
    citas:T(['Appointments','Citas'], C(`
      cita_id INTEGER p número de cita / appointment number
      paciente_id INTEGER p paciente / patient
      estudio_id TEXT p estudio / study
      tecnico_id INTEGER p técnico / technician
      equipo_id INTEGER p equipo, vacío si el estudio no usa / equipment, empty if the study needs none
      sucursal_id INTEGER p sucursal / branch
      fecha_hora_agendada TEXT p cuándo se agendó, AAAA-MM-DD HH:MM / scheduled time, YYYY-MM-DD HH:MM
      fecha_hora_realizada TEXT p cuándo se hizo, vacío si no se hizo / when it happened, empty if it did not
      estado TEXT p completada, cancelada o no_asistio / completada (done), cancelada (cancelled) or no_asistio (no-show)
      referido_por TEXT i quién lo mandó / referred by`)),
    facturacion:T(['Billing','Facturación'], C(`
      factura_id INTEGER p número de factura / invoice number
      cita_id INTEGER p cita / appointment
      monto_total REAL i total / total
      monto_paciente REAL i parte que paga el paciente / part paid by the patient
      monto_aseguradora REAL i parte que paga el seguro / part paid by the insurer
      metodo_pago TEXT i forma de pago / payment method
      fecha_pago TEXT p fecha de pago / payment date
      estado_cobranza TEXT p pagado, pendiente o vencido / pagado (paid), pendiente (pending) or vencido (overdue)`))}},
};
export const puedeVer = (puesto, empresa, tabla, col) => !!PUESTOS[puesto]?.ve.includes(EMPRESAS[empresa]?.tablas[tabla]?.cols[col]?.nivel);
