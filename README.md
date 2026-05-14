# ♻ EcoTrack – De la Web al Dispositiu Mòbil

> Projecte Final del Mòdul · Ginebró Formació

---

## 📋 Descripció

**EcoTrack** és una aplicació Angular 17 per a l'empresa *EcoSolutions* que permet als operaris registrar la recollida de residus en plantes industrials. Funciona **offline** (PWA) i pot exportar-se com a **APK Android** (Capacitor).

---

## 🚀 Posada en marxa

### 1. Instal·la les dependències

```bash
npm install
```

### 2. Arrenca en mode desenvolupament

```bash
npm start
# o bé: ng serve
```

Obre `http://localhost:4200`

---

## 🌐 Fase PWA

### Build de producció + servidor local

```bash
npm run build
npm run serve:dist
```

Obre `http://localhost:8080` a Chrome.

Per verificar el Service Worker: **DevTools (F12) → Application → Service Workers**

---

## 📱 Fase APK (Capacitor)

### Pas 1 – Inicialitza Capacitor (només la primera vegada)

```bash
npx cap init EcoTrack com.ecotrack.app --web-dir dist/ecotrack/browser
```

### Pas 2 – Afegeix la plataforma Android (només la primera vegada)

```bash
npx cap add android
```

### Pas 3 – Build + Sincronitza (cada vegada que facis canvis)

```bash
npm run cap:sync
# equivalent a: ng build && npx cap copy
```

### Pas 4 – Genera l'APK amb Android Studio

```bash
npx cap open android
```

A Android Studio:
1. Espera que **Gradle** sincronitzi
2. Menú: **Build → Build Bundle(s)/APK(s) → Build APK(s)**
3. El fitxer `app-debug.apk` apareixerà a `android/app/build/outputs/apk/debug/`

---

## 🧪 Provar l'APK

- **Mòbil físic**: Activa "Opcions de Desenvolupador" + "Depuració USB", connecta per USB i prem ▶ Run
- **Emulador Android Studio**: Device Manager → crea Pixel 7 → Run
- **BlueStacks/LDPlayer**: Arrossega el fitxer `.apk` a la finestra

Per veure logs de consola: `chrome://inspect/#devices`

---

## 🗂 Estructura del projecte

```
src/
├── app/
│   ├── models/
│   │   └── residu.model.ts          ← Interfície Residu + tipus
│   ├── services/
│   │   └── residus.service.ts       ← Lògica de negoci (signals)
│   └── components/
│       ├── residu-list/             ← Llista + filtres + estadístiques
│       └── residu-form/             ← Modal formulari d'alta
├── styles.scss                      ← Design tokens + reset global
├── manifest.webmanifest             ← Configuració PWA
└── index.html
ngsw-config.json                     ← Service Worker (cache)
capacitor.config.ts                  ← Configuració Capacitor/Android
```

---

## 🎨 Disseny

- **Tema**: Industrial Eco Dark
- **Fonts**: Syne (display) + JetBrains Mono (dades)
- **Colors**: `#0a0f0a` base · `#00d46a` primary · `#ff4757` danger

---

## ✅ Conceptes implementats

| Concepte | On |
|---|---|
| Arquitectura de Components standalone | `app/components/` |
| Servei + Injecció de Dependències | `residus.service.ts` |
| Signals + Computed | `ResidusService` |
| `@for` / `@if` (nova sintaxi) | Templates HTML |
| ReactiveFormsModule + validació | `residu-form` |
| Service Worker (Offline) | `ngsw-config.json` + `main.ts` |
| PWA manifest | `manifest.webmanifest` |
| Capacitor Android | `capacitor.config.ts` |
| LocalStorage (persistència) | `residus.service.ts` |

---

*Ànim! Queda l'últim esprint 🚀*
