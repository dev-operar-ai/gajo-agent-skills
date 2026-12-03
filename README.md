# Gajo: pedidos con agentes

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
