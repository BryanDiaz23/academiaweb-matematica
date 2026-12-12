-- =====================================================================
--  V7 · Índices de rendimiento (RFC-2026-005, Plan de Capacidad - Semana 12)
--  Portable (PostgreSQL y H2). Solo agrega índices: compatible con la
--  versión anterior (patrón expand/contract), no hace falta restaurar datos
--  para revertir la aplicación.
-- =====================================================================

-- Panel del administrador: intentos fallidos y eventos de las últimas 24 h.
CREATE INDEX idx_auditoria_evento_fecha ON auditoria_accesos (evento, creado_en);

-- Llaves foráneas que aún no tenían índice (joins y ON DELETE sin recorrer toda la tabla).
CREATE INDEX idx_matriculas_horario  ON matriculas (horario_id);
CREATE INDEX idx_clases_creador      ON clases_grabadas (creado_por);
CREATE INDEX idx_solicitudes_nivel   ON solicitudes_informacion (nivel_id);
CREATE INDEX idx_auditoria_usuario   ON auditoria_accesos (usuario_id);
CREATE INDEX idx_solserv_atendido    ON solicitudes_servicio (atendido_por);
CREATE INDEX idx_vinculos_creador    ON vinculos_apoderado (creado_por);
