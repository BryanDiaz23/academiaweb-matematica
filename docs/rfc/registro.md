# Registro de solicitudes de cambio (RFC)

Cada RFC se gestiona como issue de GitHub con las plantillas de `.github/ISSUE_TEMPLATE/`. Este registro resume los
cambios de la versión 2.0.0 (APF3). Al crear los issues en GitHub, reemplazar el identificador por el número del issue.

| RFC | Título | Tipo | Componentes | Riesgo (P × I) | Aprobación | Estado |
|-----|--------|------|-------------|----------------|------------|--------|
| [RFC-2026-001](RFC-2026-001-mesa-de-ayuda.md) | Mesa de ayuda para solicitudes de servicio | Normal | Back-end, front-end, BD (V6) | Medio (2 × 2 = 4) | CAB | Aprobado · programado 25-oct 23:00 |
| RFC-2026-002 | Endpoint de versión desplegada y versión 2.0.0 | Normal | Back-end (build-info) | Bajo (1 × 2 = 2) | CAB | Aprobado · programado 25-oct 23:00 |
| RFC-2026-003 | Plantillas RFC, PR y workflows de control de cambios | Normal | Infraestructura CI/CD, documentación | Bajo (1 × 1 = 1) | CAB | Aprobado |
| RFC-2026-004 | Prueba de carga y plan de capacidad | Estándar | Documentación, script | Bajo (1 × 1 = 1) | Preaprobado | Aprobado |

### Versión 2.1.0

| RFC | Título | Tipo | Componentes | Riesgo (P × I) | Aprobación | Estado |
|-----|--------|------|-------------|----------------|------------|--------|
| RFC-2026-005 | Índices de rendimiento V7 (portable) y V8 (PostgreSQL, `upper(username)`) | Normal | BD (V7, V8), configuración `prod` | Bajo (1 × 2 = 2) | CAB | Implementado en la rama · pendiente de ventana |
| RFC-2026-006 | Centro de ayuda, página `/estado` y pie de página con estado del servicio | Normal | Front-end | Bajo (1 × 1 = 1) | CAB | Implementado en la rama · pendiente de ventana |

Backout de la 2.1.0: `scripts/rollback.sh v2.0.0`. V7 y V8 solo agregan índices (expand), así que la 2.0.0 funciona sobre el
esquema nuevo y no hace falta restaurar la base de datos; si se quisiera quitar los índices, basta con `DROP INDEX` de cada uno.
