-- ============================================================
-- Diagnóstico: usuarios con múltiples negocios en wa_businesses
-- Ejecutar en: Supabase Dashboard → SQL Editor
-- NO modifica datos — solo lectura.
-- ============================================================

-- 1. Usuarios con más de un negocio
SELECT
  user_id,
  COUNT(*)           AS total_businesses,
  MIN(created_at)    AS first_created,
  MAX(created_at)    AS last_created
FROM public.wa_businesses
GROUP BY user_id
HAVING COUNT(*) > 1
ORDER BY total_businesses DESC;

-- 2. Detalle completo de negocios duplicados
--    (útil para decidir cuál conservar antes de limpiar)
SELECT
  b.id,
  b.user_id,
  b.name,
  b.slug,
  b.is_active,
  b.plan_slug,
  b.created_at,
  (SELECT COUNT(*) FROM public.wa_orders   o WHERE o.business_id = b.id) AS orders_count,
  (SELECT COUNT(*) FROM public.wa_products p WHERE p.business_id = b.id) AS products_count
FROM public.wa_businesses b
WHERE b.user_id IN (
  SELECT user_id
  FROM public.wa_businesses
  GROUP BY user_id
  HAVING COUNT(*) > 1
)
ORDER BY b.user_id, b.created_at;

-- 3. Conteo total de afectados
SELECT COUNT(DISTINCT user_id) AS users_with_duplicates
FROM public.wa_businesses
GROUP BY user_id
HAVING COUNT(*) > 1;
