-- =====================================================================
--  V8 · Índices funcionales (solo PostgreSQL) - RFC-2026-005
--  Se cargan únicamente en el perfil prod (application-prod.yml agrega
--  classpath:db/vendor/postgresql). H2 no admite índices sobre expresiones.
--
--  Hallazgo de la Semana 12: Spring Data (findByUsernameIgnoreCase) genera
--  upper(username) = upper(?), que no puede usar el índice único sobre
--  username y hacía un Seq Scan en usuarios en CADA petición autenticada
--  (filtro JWT) y en el login. EXPLAIN ANALYZE con 10 000 usuarios
--  sintéticos en PostgreSQL 16 local: 6.8 ms -> 0.07 ms.
-- =====================================================================
CREATE INDEX idx_usuarios_username_upper ON usuarios (upper(username));
CREATE INDEX idx_usuarios_email_upper    ON usuarios (upper(email));
