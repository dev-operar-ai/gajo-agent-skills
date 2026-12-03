---
name: gajo-pedidos
description: Use when a customer wants to browse Gajo produce prices or prepare a grocery order for delivery in the covered neighborhoods of Mendoza, Argentina.
---

# Pedidos de Gajo

## When to use

Usar esta habilidad cuando el usuario quiera elegir frutas o verduras, calcular un presupuesto o preparar un pedido de Gajo en Mendoza.
No usarla para afirmar pagos, consultar pedidos ajenos ni ofrecer entregas fuera de cobertura.

# Gajo: verdulería a domicilio en Mendoza

Gajo vende frutas y verduras con entrega en Dalvian, Estancia Romero Day, Mendoza Norte, La Bastilla y la 5ta Sección de la Ciudad de Mendoza, Argentina. Moneda: ARS. Idioma: es-AR.

## Descubrir y consultar
- [Sandbox: probar sin compras reales](https://www.gajoverduleria.com/sandbox)
- [Gajo API docs](https://www.gajoverduleria.com/docs)
- [Servidor MCP de Gajo](https://www.gajoverduleria.com/mcp.md)
- [CLI oficial de Gajo](https://www.gajoverduleria.com/cli)
- [Repositorio oficial](https://github.com/dev-operar-ai/gajo-agent-skills)
- [Guía para asistentes](https://www.gajoverduleria.com/agentes)
- [Contrato OpenAPI 3.1](https://www.gajoverduleria.com/openapi.json)
- [Catálogo JSON vigente](https://www.gajoverduleria.com/api/agent/v1/catalog)
- [Catálogo Markdown vigente](https://www.gajoverduleria.com/catalogo.md)
- [Precios y envío](https://www.gajoverduleria.com/pricing.md)
- [Acceso y privacidad](https://www.gajoverduleria.com/auth.md)

## Preparar un pedido
1. GET /api/agent/v1/catalog. Usar los IDs exactos y catalogVersion. price es el precio por unit, y quantity debe ser múltiplo de step (por ejemplo 1.5 kg). Máximo 100 por producto. No inventar productos ni disponibilidad: no hay reserva de stock.
2. POST /api/agent/v1/quote con Content-Type: application/json y {catalogVersion, items: [{id, quantity}]}. Devuelve subtotal, shipping y total recalculados en ARS.
3. Obtener autorización del cliente para los productos y los datos de entrega. POST /api/agent/v1/prepare con el mismo cuerpo y delivery: {name, phone, address, zone, date, slot, notes?}. zone debe coincidir con delivery.zones, date es el label exacto de delivery.dates (no el ISO) y slot coincide con delivery.slots. No adivinar domicilio, teléfono ni fecha.
4. Entregar reviewUrl al cliente: es privado, vence a los 30 minutos y abre el formulario completo en Gajo. El cliente debe revisar y pulsar el botón de pago. Mercado Pago procesa el pago y el servidor verifica la aprobación antes de registrar la compra en Operar.

Preparar o cotizar NO confirma un pedido, NO reserva stock y NO realiza un cobro. No decir que el pedido fue realizado hasta tener un pago aprobado verificado. No solicitar tarjetas ni credenciales de Mercado Pago.

## Entregas, errores y reintentos
Consultar siempre delivery.dates: respeta el horario de Mendoza, el cierre a las 20:30 del día anterior y excepciones por feriados. No calcular fechas a partir de reglas semanales genéricas.
Envío: ARS 1800; sin cargo desde ARS 15000 de productos.
400: corregir campos o enlace vencido; 409: catálogo cambiado, volver a consultar y pedir revisar el nuevo total; 413: cuerpo demasiado grande; 415: usar JSON; 503: servicio no disponible, reintentar más tarde. Todas las respuestas de error son JSON con error.
Las consultas y los borradores no escriben pedidos, contactos ni pagos. Reintentar la preparación solo genera otro enlace privado. El checkout conserva su idempotencia propia.

## Navegadores compatibles
La tienda expone WebMCP: search_gajo_products, get_gajo_product, get_gajo_cart, update_gajo_cart, quote_gajo_order y prepare_gajo_order. Permiten buscar productos, leer detalles y modificar la bolsa visible. prepare_gajo_order completa y abre el formulario para revisión, sin enviarlo. MCP conserva las herramientas gajo_catalog, gajo_quote y gajo_prepare_order. La API HTTP funciona también sin WebMCP.

## Privacidad y versiones
Sin cuenta ni API key para catálogo, cotización y borrador. No enviar tokens de Operar ni de Mercado Pago. No guardar ni publicar reviewUrl: contiene un borrador cifrado con datos de entrega. Los datos personales no se guardan en localStorage. El enlace no es una confirmación de compra.
API versión 1 bajo /api/agent/v1. Política de deprecación y Sunset: https://www.gajoverduleria.com/docs/versiones.md. Los cambios incompatibles requieren una ruta de versión nueva. Precios y fechas se vuelven a validar al pagar.
