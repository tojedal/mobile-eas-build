# VitalFit Mobile App

Aplicación móvil de VitalFit desarrollada con React Native y Expo.

## 🚀 Inicio Rápido

### Prerrequisitos
- Node.js 18+
- npm o yarn
- Expo CLI: `npm install -g @expo/cli`
- Para desarrollo Android: Android Studio
- Para desarrollo iOS: Xcode (solo macOS)

### Instalación

1. **Instalar dependencias:**
   ```bash
   cd mobile
   npm install
   ```

2. **Iniciar el servidor de desarrollo:**
   ```bash
   npx expo start
   ```

3. **Ejecutar en dispositivo/emulador:**
   - **Android:** Presiona `a` en la terminal
   - **iOS:** Presiona `i` en la terminal
   - **Web:** Presiona `w` en la terminal

## 📱 Generar APK para Android

### Opción 1: Expo Build (Recomendado)
```bash
# Construir para producción
npx expo build:android

# O usar EAS Build (más moderno)
npx eas build --platform android
```

### Opción 2: Build local con Android Studio
```bash
# Generar proyecto nativo
npx expo run:android

# Abrir Android Studio y build APK
```

## 🛠️ Estructura del Proyecto

```
mobile/
├── src/
│   ├── screens/          # Pantallas principales
│   ├── components/       # Componentes reutilizables
│   ├── navigation/       # Configuración de navegación
│   ├── services/         # Servicios API
│   ├── types/           # Definiciones TypeScript
│   └── utils/           # Utilidades
├── assets/              # Imágenes y recursos
├── App.tsx             # Componente principal
├── app.json            # Configuración Expo
└── package.json        # Dependencias
```

## 🔧 Características

- ✅ Navegación por pestañas
- ✅ Interfaz moderna con gradientes
- ✅ Seguimiento de ejercicios
- ✅ Perfil de usuario
- ✅ Estadísticas de progreso
- ✅ Diseño responsive

## 📊 Conexión con Backend

La app está configurada para conectarse al backend de VitalFit en:
- **Desarrollo:** `http://localhost:3001/api`
- **Producción:** Configurar en `app.json`

## 🎨 Personalización

### Colores
- **Primary:** `#00D9FF` (Azul VitalFit)
- **Background:** `#0A0E27` (Negro VitalFit)
- **Light:** `#F9FAFB` (Gris claro)

### Fuentes
- **Principal:** Inter (desde Google Fonts)

## 🚀 Despliegue

### Para Google Play Store
1. Generar APK/AAB con `eas build`
2. Crear cuenta de desarrollador en Google Play
3. Subir el bundle y completar el proceso de revisión

### Para App Store (iOS)
1. Generar IPA con `eas build --platform ios`
2. Crear cuenta de desarrollador Apple
3. Subir a App Store Connect

## 📝 Notas Importantes

- La app requiere permisos de red para conectarse al backend
- Para desarrollo local, asegúrate de que el backend esté corriendo
- Las builds de producción requieren configuración adicional de Expo

## 🆘 Solución de Problemas

### Error de permisos en Windows
```bash
# Ejecutar PowerShell como administrador
Set-ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Problemas con Expo
```bash
# Limpiar cache
npx expo install --fix
```

### Error de red
- Verificar que el backend esté corriendo en el puerto correcto
- Revisar configuración de red/firewall