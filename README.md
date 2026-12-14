# Conviene

App web (instalable en el celular) que te dice **con qué medio de pago te conviene pagar** para ahorrar más, según el día, el rubro y tus bancos y billeteras. Pensada para Buenos Aires (CABA y Provincia).

## Cómo se usa
Abrí el link en el celular y elegí **"Agregar a pantalla de inicio"** (Android: menú ⋮ · iPhone: botón Compartir). Queda como una app más.

## Qué hace
- **Hoy y Semana:** promos vigentes para tus medios, día por día.
- **Consultar:** escribís lo que necesitás ("tengo que comprar leche y pañales", "qué día me conviene cargar nafta") y te dice a qué cadena ir, la sucursal más cercana dentro de 1, 2 o 5 km, con qué pagar y cuánto ahorrás.
- **Registrar pago:** importe a mano o foto del ticket (se lee en el celular). El rubro se detecta solo y aprende de tus correcciones. Descuenta los topes ya usados.
- **Mi ahorro:** gasto y ahorro por rubro, filtro de fechas, reintegros por cobrar y exportación a Excel.
- **Mis medios:** tus tarjetas y billeteras con apodo, color y pausa.

## Privacidad
- Los datos de cada persona quedan **solo en su celular** (almacenamiento del navegador). No hay cuentas ni servidores.
- Nunca se piden números de tarjeta, CVV, claves ni datos bancarios.
- En Ajustes se puede descargar una copia para pasar los datos a otro celular.
- **Ubicación:** solo si el usuario la activa. Se redondea a ~100 m y se usa para consultar sucursales cercanas en OpenStreetMap; no se guarda en ningún servidor propio.
- **Tickets:** se leen en el celular con Tesseract (incluido en `ocr/`). La foto se guarda solo si el usuario lo elige, y solo en su celular.

## Promos
`promos.json` se actualiza automáticamente todos los días con promociones públicas publicadas por bancos, billeteras y medios. Siempre conviene confirmar en la app del banco antes de pagar.

### Formato de cada promo
| Campo | Qué es |
|---|---|
| `id` | identificador único |
| `comercio` | cadena o tipo de comercio |
| `rubro` | `super`, `nafta`, `farmacia`, `cercania`, `comer` |
| `dias` | días de la semana (0 = domingo … 6 = sábado) |
| `entidad` | banco o billetera (`Cuenta DNI`, `Mercado Pago`, `MODO`, `Banco Nación`, …) |
| `medio` | cómo hay que pagar |
| `tipos` | `credito`, `debito`, `billetera`, `efectivo` |
| `pct`, `tipo` | porcentaje y `descuento`, `reintegro` o `cuotas` (con `cuotas`) |
| `tope`, `periodo` | tope de reintegro y si es por `compra`, `dia`, `semana` o `mes` |
| `minimo` | compra mínima |
| `zona` | `TODAS` o `PBA` (solo Provincia) |
| `hasta` | vigencia (AAAA-MM-DD) |
| `fuente` | link de la fuente |
