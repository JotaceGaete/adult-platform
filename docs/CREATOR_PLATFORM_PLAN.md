# Creator Platform Plan

Este proyecto fue separado de Walinka para iniciar una plataforma nueva orientada a creadores, perfiles publicos, contenido privado y membresias.

## Principios de separacion

- La base actual se conserva solo como punto de partida tecnico y de UI.
- El proyecto usara un Supabase nuevo para el dominio definitivo de creadores.
- No se debe reutilizar `wa_businesses`, `wa_products` ni `wa_orders` como modelo principal del producto nuevo.
- La fase actual es de limpieza, aislamiento y preparacion de rutas, sin introducir pagos ni flujos comerciales definitivos.

## Modulos futuros

Los modulos de dominio esperados para la siguiente fase son:

- `creator_profiles`
- `creator_posts`
- `creator_products`
- `creator_purchases`
- `creator_subscriptions`
- `creator_wallets`
- `creator_payouts`

## Alcance de esta fase

- Mantener login, auth, layouts y componentes reutilizables.
- Agregar rutas placeholder para creadores sin depender todavia de tablas reales.
- Crear servicios temporales para desacoplar el nuevo dominio del legado Walinka.
- Dejar el proyecto listo para la siguiente fase: migraciones Supabase + politicas RLS.

## Fase actual: migracion core + RLS

Se agrego una migracion base para el dominio creator-platform:

- `supabase/migrations/20260502162609_creator_platform_core.sql`

Incluye:

- tablas `creator_profiles`, `creator_posts`, `creator_products`, `creator_product_media`, `creator_purchases` y `creator_subscriptions`
- UUIDs con `gen_random_uuid()`
- indices utiles para lectura publica, ownership y acceso por membresia/compra
- RLS activado en todas las tablas
- helpers SQL para ownership y acceso:
  - `is_creator_owner`
  - `has_active_creator_subscription`
  - `has_paid_creator_purchase`
  - `has_paid_creator_access_to_creator`

### Reglas de seguridad implementadas

- Los perfiles activos se pueden leer publicamente.
- El creador dueno puede administrar su propio perfil, posts, productos y media.
- Los posts `public` activos se leen publicamente.
- Los posts `subscribers` requieren suscripcion activa vigente.
- Los posts `paid` requieren compras pagadas dentro de ese creator.
- Los productos activos se muestran como vitrina publica.
- La media privada de productos solo se expone si el fan compro el producto correspondiente o tiene una suscripcion activa, segun el tipo de producto.
- Las compras y suscripciones creadas desde frontend autenticado solo pueden nacer en estado `pending`.
- No existen politicas de frontend normal para marcar compras como `paid` ni suscripciones como `active`.

### Como probar esta fase

1. Ejecutar la migracion con el flujo habitual de Supabase del proyecto.
2. Verificar que las tablas nuevas existan y que RLS quede activo.
3. Probar como anon:
   - leer `creator_profiles` activos
   - leer `creator_posts` publicos activos
   - leer `creator_products` activos
   - confirmar rechazo en `creator_product_media`, `creator_purchases` y `creator_subscriptions`
4. Probar como usuario autenticado fan:
   - crear `creator_purchases` con `status = 'pending'`
   - crear `creator_subscriptions` con `status = 'pending'`
   - confirmar que no puede actualizar a `paid` ni `active`
5. Probar como creador autenticado:
   - crear y administrar su `creator_profile`
   - crear y administrar sus `creator_posts`, `creator_products` y `creator_product_media`
   - leer compras y suscripciones asociadas a su propio perfil

La siguiente fase sigue siendo: migraciones adicionales de Supabase + politicas RLS mas finas + integracion real del dominio creator.
