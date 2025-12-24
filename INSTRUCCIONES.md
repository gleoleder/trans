# 🚌 FlotaExpress - Instrucciones de Configuración
## Sistema de Facturación POS
### Elaborado por GLEO

---

## 📁 ARCHIVOS DEL SISTEMA

1. **`config.js`** - Archivo de configuración (aquí pones tus credenciales)
2. **`index.html`** - Aplicación web completa

---

## 🚀 PASOS DE INSTALACIÓN

### PASO 1: Crear la Hoja de Google Sheets

1. Ve a [sheets.google.com](https://sheets.google.com)
2. Crea una hoja nueva llamada **"FlotaExpress_DB"**
3. Crea estas **6 pestañas** (hojas) con los nombres exactos:

#### Pestaña: `Config`
| clave | valor |
|-------|-------|
| empresa | TU EMPRESA S.A. |
| direccion | Tu dirección |
| nit | Tu NIT |
| telefono | Tu teléfono |

#### Pestaña: `Buses`
| id_bus | placa | marca | modelo | tipo | capacidad_piso | estado |
|--------|-------|-------|--------|------|----------------|--------|
| BUS001 | ABC-123 | Mercedes | O500 | 2_PISOS | 24 | ACTIVO |
| BUS002 | DEF-456 | Volvo | B12R | 1_PISO | 45 | ACTIVO |

> **tipo**: `1_PISO` o `2_PISOS`
> **capacidad_piso**: Asientos por piso

#### Pestaña: `Rutas`
| id_ruta | origen | destino | precio | duracion_hrs |
|---------|--------|---------|--------|--------------|
| RUTA001 | La Paz | Cochabamba | 80 | 7 |
| RUTA002 | La Paz | Santa Cruz | 150 | 16 |

#### Pestaña: `Programacion`
| id_viaje | id_ruta | id_bus | fecha | hora_salida | conductor | ayudante | estado |
|----------|---------|--------|-------|-------------|-----------|----------|--------|
| VJ001 | RUTA001 | BUS001 | 2025-12-30 | 08:00 | Juan Pérez | Pedro López | ACTIVO |

> **fecha**: Formato YYYY-MM-DD
> **estado**: ACTIVO o CANCELADO

#### Pestaña: `Ventas`
| id_boleto | id_viaje | nit_cliente | asiento | fecha_venta | precio | estado |
|-----------|----------|-------------|---------|-------------|--------|--------|
| (se llena automático) | | | | | | |

#### Pestaña: `Clientes`
| nit | nombre | telefono | email | direccion |
|-----|--------|----------|-------|-----------|
| 12345678 | Juan García | 71234567 | juan@email.com | |

4. **Copia el ID de tu hoja** desde la URL:
   ```
   https://docs.google.com/spreadsheets/d/[ESTE_ES_TU_ID]/edit
   ```

---

### PASO 2: Crear Proyecto en Google Cloud

1. Ve a [console.cloud.google.com](https://console.cloud.google.com)
2. Crea un **proyecto nuevo** (o usa uno existente)
3. En el menú lateral, ve a **"APIs y servicios" → "Biblioteca"**
4. Busca y habilita: **"Google Sheets API"**

---

### PASO 3: Crear Credenciales

#### A) Crear API Key:
1. Ve a **"APIs y servicios" → "Credenciales"**
2. Click en **"+ CREAR CREDENCIALES" → "Clave de API"**
3. **Copia la clave** (algo como: `AIzaSyA...`)
4. Click en "Restringir clave" (opcional pero recomendado):
   - Restricciones de API → Google Sheets API

#### B) Crear OAuth Client ID:
1. Ve a **"APIs y servicios" → "Credenciales"**
2. Click en **"+ CREAR CREDENCIALES" → "ID de cliente de OAuth"**
3. Si pide configurar pantalla de consentimiento:
   - Tipo de usuario: **Externo**
   - Nombre de app: **FlotaExpress**
   - Email de soporte: Tu email
   - Guardar y continuar
4. Tipo de aplicación: **Aplicación web**
5. Nombre: **FlotaExpress Web**
6. En **"Orígenes de JavaScript autorizados"** agrega:
   ```
   http://localhost
   http://127.0.0.1
   ```
   (Y la URL donde hospedes la app si usas hosting)
7. Click en **Crear**
8. **Copia el ID de cliente** (algo como: `814005655098-xxx.apps.googleusercontent.com`)

---

### PASO 4: Configurar el Sistema

1. Abre el archivo **`config.js`**
2. Pega tus datos:

```javascript
const CONFIG = {
    GOOGLE_SHEET_ID: 'TU_ID_DE_GOOGLE_SHEETS',
    CLIENT_ID: 'TU_CLIENT_ID.apps.googleusercontent.com',
    API_KEY: 'TU_API_KEY',
    // ... resto igual
};
```

---

### PASO 5: Ejecutar el Sistema

#### Opción A: Localmente
1. Coloca `index.html` y `config.js` en la misma carpeta
2. Usa un servidor local:
   - Con Python: `python -m http.server 8000`
   - Con Node: `npx serve`
   - Con VS Code: Extensión "Live Server"
3. Abre `http://localhost:8000`

#### Opción B: Hosting (Netlify, GitHub Pages, etc.)
1. Sube ambos archivos
2. Asegúrate de agregar el dominio en los "Orígenes autorizados" de OAuth

---

## 📊 CÓMO USAR EL SISTEMA

### Para agregar viajes:
1. Abre tu Google Sheets
2. Ve a la pestaña **Programacion**
3. Agrega una fila con:
   - `id_viaje`: Único (ej: VJ002)
   - `id_ruta`: Debe existir en Rutas
   - `id_bus`: Debe existir en Buses
   - `fecha`: YYYY-MM-DD (debe ser hoy o futuro)
   - `hora_salida`: HH:MM
   - `conductor` y `ayudante`: Nombres
   - `estado`: ACTIVO

### Para agregar buses:
1. Ve a la pestaña **Buses**
2. Agrega con un `id_bus` único

### Para agregar rutas:
1. Ve a la pestaña **Rutas**
2. Agrega con un `id_ruta` único

### Para cancelar un viaje:
1. Cambia el campo `estado` a CANCELADO

### Para cancelar una venta:
1. Ve a **Ventas** y cambia `estado` a CANCELADO

---

## ✨ CARACTERÍSTICAS

- ✅ Selección múltiple de asientos (familias)
- ✅ Buses de 1 y 2 pisos
- ✅ Placa del bus visible
- ✅ Nombre de conductor y ayudante
- ✅ Vista previa de factura antes de imprimir
- ✅ Código QR en la factura
- ✅ Todo controlable desde Google Sheets
- ✅ Login con Google
- ✅ Elaborado por GLEO

---

## 🔧 SOLUCIÓN DE PROBLEMAS

### "Error de autenticación"
- Verifica que el CLIENT_ID sea correcto
- Verifica los orígenes autorizados en Google Cloud

### "No se cargan los datos"
- Verifica el GOOGLE_SHEET_ID
- Verifica que la API Key sea válida
- Asegúrate de que los nombres de las hojas sean exactos

### "No aparecen viajes"
- Verifica que la fecha sea hoy o futura
- Verifica que el estado sea ACTIVO
- Verifica que id_ruta e id_bus existan

---

**Versión 2.0 | Elaborado por GLEO | 2025**
