// ╔════════════════════════════════════════════════════════════════════════════╗
// ║                    ARCHIVO DE CONFIGURACIÓN - config.js                      ║
// ║                    Sistema de Facturación FlotaExpress v2.0                  ║
// ║                              Elaborado por GLEO                              ║
// ║                                                                              ║
// ║  Este archivo contiene todas las configuraciones necesarias para conectar   ║
// ║  el sistema con Google Sheets. Aquí se definen:                             ║
// ║  - ID del documento de Google Sheets                                        ║
// ║  - Credenciales de la API de Google                                         ║
// ║  - Nombres de las hojas que componen la base de datos                       ║
// ╚════════════════════════════════════════════════════════════════════════════╝

const CONFIG = {
    
    // ══════════════════════════════════════════════════════════════════════════
    // ID DEL DOCUMENTO DE GOOGLE SHEETS
    // ══════════════════════════════════════════════════════════════════════════
    // Este ID se encuentra en la URL de tu Google Sheet:
    // https://docs.google.com/spreadsheets/d/[ESTE_ES_EL_ID]/edit
    // ══════════════════════════════════════════════════════════════════════════
    GOOGLE_SHEET_ID: '1OCc9-l0BvikTl7afFFDCBFH8uSEC15-pAvI23fKbeG4',
    
    // ══════════════════════════════════════════════════════════════════════════
    // CREDENCIALES DE GOOGLE API
    // ══════════════════════════════════════════════════════════════════════════
    // Estas credenciales se obtienen desde la consola de Google Cloud Platform.
    // CLIENT_ID: Identifica la aplicación ante Google (OAuth 2.0)
    // API_KEY: Clave para acceder a la API de Google Sheets
    // 
    // Para obtenerlas:
    // 1. Ve a https://console.cloud.google.com/
    // 2. Crea un proyecto nuevo o usa uno existente
    // 3. Habilita "Google Sheets API"
    // 4. Ve a "Credenciales" y crea:
    //    - Una "Clave de API" (API_KEY)
    //    - Un "ID de cliente OAuth 2.0" (CLIENT_ID) tipo "Aplicación web"
    // ══════════════════════════════════════════════════════════════════════════
    CLIENT_ID: '814005655098-8csk41qts3okv4b2fjnq7ls4qc2kq0vc.apps.googleusercontent.com',
    API_KEY: 'AIzaSyAOhGTjJXHhuUhqf1g2DPCla59xNzftb-Q',
    
    // ══════════════════════════════════════════════════════════════════════════
    // NOMBRES DE LAS HOJAS DE LA BASE DE DATOS
    // ══════════════════════════════════════════════════════════════════════════
    // Estos nombres deben coincidir EXACTAMENTE con los nombres de las hojas
    // en tu documento de Google Sheets (incluyendo mayúsculas/minúsculas)
    // ══════════════════════════════════════════════════════════════════════════
    SHEETS: {
        // CONFIG: Datos de la empresa (nombre, NIT, dirección, teléfono)
        CONFIG: 'Config',
        
        // BUSES: Lista de buses de la flota
        // Estructura: id_bus | placa | marca | modelo | tipo | capacidad_piso | estado
        BUSES: 'Buses',
        
        // RUTAS: Rutas disponibles con precios
        // Estructura: id_ruta | origen | destino | precio | duracion_hrs
        RUTAS: 'Rutas',
        
        // PROGRAMACION: Viajes programados
        // Estructura: id_viaje | id_ruta | id_bus | fecha | hora_salida | conductor | ayudante | estado
        PROGRAMACION: 'Programacion',
        
        // VENTAS: Registro de boletos vendidos
        // Estructura: id_boleto | id_viaje | nit_cliente | asiento | fecha_venta | precio | estado
        VENTAS: 'Ventas',
        
        // CLIENTES: Base de datos de clientes
        // Estructura: nit | nombre | telefono | email | direccion
        CLIENTES: 'Clientes'
    },

    // ══════════════════════════════════════════════════════════════════════════
    // CONFIGURACIÓN DE LA EMPRESA (valores por defecto)
    // ══════════════════════════════════════════════════════════════════════════
    EMPRESA: {
        nombre: 'FLOTA EXPRESS S.A.',
        direccion: 'Av. Principal #123',
        nit: '1234567890',
        telefono: '(2) 2123456'
    },

    // ══════════════════════════════════════════════════════════════════════════
    // SCOPES DE GOOGLE API
    // ══════════════════════════════════════════════════════════════════════════
    SCOPES: 'https://www.googleapis.com/auth/spreadsheets',
    DISCOVERY_DOC: 'https://sheets.googleapis.com/$discovery/rest?version=v4'
};
