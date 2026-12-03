# Gajo Verdulería API documentation and agent tools

Official Gajo Verdulería API documentation, CLI and MCP connectors for grocery orders in the covered neighborhoods of Mendoza, Argentina. Public catalog, quotes and draft preparation need no account or API key; the customer reviews the order and pays in Mercado Pago.

Instrucciones públicas para consultar frutas y verduras y preparar una bolsa de Gajo en Mendoza. Este repositorio contiene documentación; el código privado de la tienda permanece separado.

- Web oficial: https://www.gajoverduleria.com
- API y documentación: https://www.gajoverduleria.com/docs
- MCP Streamable HTTP: https://www.gajoverduleria.com/mcp
- Contrato: https://www.gajoverduleria.com/openapi.json

## Instalar la habilidad

```sh
npx skills add dev-operar-ai/gajo-agent-skills --skill gajo-pedidos
```

La habilidad se usa cuando el usuario quiere consultar precios o preparar un pedido de frutas y verduras en las zonas cubiertas. El cliente revisa la bolsa y paga en Mercado Pago. Preparar un borrador no cobra, no reserva stock ni confirma una compra.

## Desarrollo

Consultar [skills/gajo-pedidos/SKILL.md](skills/gajo-pedidos/SKILL.md). El catálogo, la cotización y los borradores no crean pedidos. No usar datos personales ni tarjetas reales en pruebas.

## CLI

Node.js 22 o superior. No requiere cuenta ni API key:

```sh
npx --package github:dev-operar-ai/gajo-agent-skills#v1.1.0 gajo --help
npx --package github:dev-operar-ai/gajo-agent-skills#v1.1.0 gajo catalog --query tomate
npx --package github:dev-operar-ai/gajo-agent-skills#v1.1.0 gajo quote --file bolsa.json
npx --package github:dev-operar-ai/gajo-agent-skills#v1.1.0 gajo prepare --file pedido.json
npx --package github:dev-operar-ai/gajo-agent-skills#v1.1.0 gajo sandbox catalog
```

El CLI usa la API oficial y solo prepara borradores: no realiza pagos ni confirma compras. Guardá el JSON de entrega en un archivo privado y no publiques los enlaces de revisión. `--file -` permite leer el JSON desde la entrada estándar. Para probar con un servidor local, se admite `GAJO_API_ORIGIN=http://localhost:puerto`.

Los dos servidores están publicados en el registro oficial MCP como `io.github.dev-operar-ai/gajo` e `io.github.dev-operar-ai/gajo-docs`.


## Verified MCP publisher

The primary domain-verified MCP Registry records are `com.gajoverduleria.www/pedidos` and `com.gajoverduleria.www/docs`, version 1.2.0. The earlier GitHub-verified entries remain available.

Private order-status access is optional and uses a customer-approved, 15-minute OAuth PKCE grant. See https://www.gajoverduleria.com/auth.md. The public MCP tools never require that token and must never receive it as a tool argument.
