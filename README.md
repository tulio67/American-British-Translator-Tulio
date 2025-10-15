# American British English Translator

## Descripción
Proyecto final para obtener el **Certificado de Quality Assurance** de FreeCodeCamp. Este es el 5to y último proyecto del módulo final, que implementa un traductor bidireccional entre inglés americano e inglés británico.

## Funcionalidades Principales
- ✅ Traducción de inglés americano a británico
- ✅ Traducción de inglés británico a americano  
- ✅ Manejo de diferentes tipos de vocabulario:
  - Palabras específicas americanas/británicas
  - Diferentes grafías (-ize/-ise, -or/-our, etc.)
  - Títulos (Mr./Mr, Dr./Dr, etc.)
  - Formato de tiempo (12:15/12.15)
- ✅ Resaltado de palabras traducidas con `<span class="highlight">`
- ✅ API REST completa con validación de errores
- ✅ Interfaz web funcional

## Requerimientos Técnicos Completados
- ✅ **30 Tests Pasando**:
  - 24 Unit Tests (validación de traducción)
  - 6 Functional Tests (validación de API)
- ✅ **API Endpoint**: `POST /api/translate`
- ✅ **Validación de Errores**: Campos faltantes, valores inválidos, texto vacío
- ✅ **Highlighting**: Palabras traducidas resaltadas automáticamente

## Instalación y Uso

### Prerequisitos
- Node.js v14 o superior
- npm

### Instalación
```bash
# Clonar el repositorio
git clone https://github.com/tulio67/American-British-Translator-Tulio.git
cd American-British-Translator-Tulio

# Instalar dependencias
npm install

# Crear archivo .env (ya incluido)
NODE_ENV=test
PORT=3000
```

### Ejecutar la Aplicación
```bash
# Modo desarrollo
npm start

# Ejecutar tests
npm test
```

### Uso de la API

#### Endpoint Principal
**POST** `/api/translate`

#### Parámetros
```json
{
  "text": "Texto a traducir",
  "locale": "american-to-british" | "british-to-american"
}
```

#### Respuestas
**Traducción exitosa:**
```json
{
  "translation": "Texto traducido con <span class=\"highlight\">palabras</span> resaltadas"
}
```

**Sin traducción necesaria:**
```json
{
  "translation": "Everything looks good to me!"
}
```

**Errores posibles:**
```json
{ "error": "Required field(s) missing" }
{ "error": "No text to translate" }
{ "error": "Invalid value for locale field" }
```

## Ejemplos de Traducción

### Americano → Británico
- `"favorite"` → `"favourite"`
- `"color"` → `"colour"` 
- `"Mr. Smith"` → `"Mr Smith"`
- `"12:15"` → `"12.15"`
- `"parking lot"` → `"car park"`

### Británico → Americano
- `"favourite"` → `"favorite"`
- `"colour"` → `"color"`
- `"Mr Smith"` → `"Mr. Smith"`
- `"12.15"` → `"12:15"`
- `"car park"` → `"parking lot"`

## Arquitectura del Proyecto

```
├── components/
│   ├── translator.js           # Lógica principal de traducción
│   ├── american-only.js        # Vocabulario específico americano
│   ├── british-only.js         # Vocabulario específico británico
│   ├── american-to-british-spelling.js  # Cambios de grafía
│   └── american-to-british-titles.js    # Títulos y tratamientos
├── routes/
│   └── api.js                  # Endpoint de la API
├── tests/
│   ├── 1_unit-tests.js         # 24 tests unitarios
│   └── 2_functional-tests.js   # 6 tests funcionales
├── views/
│   └── index.html              # Interfaz web
└── public/
    ├── style.css               # Estilos
    └── index.js                # JavaScript del frontend
```

## Tecnologías Utilizadas
- **Backend**: Node.js, Express.js
- **Testing**: Mocha, Chai, Chai-HTTP
- **Frontend**: HTML5, CSS3, JavaScript vanilla
- **Herramientas**: Babel, dotenv

## Tests y Validación

### Unit Tests (24 tests)
- Traducción American → British (10 tests)
- Traducción British → American (10 tests)  
- Validación de highlighting (4 tests)

### Functional Tests (6 tests)
- API con campos válidos
- API con locale inválido
- API con campo text faltante
- API con campo locale faltante
- API con texto vacío
- API con texto que no necesita traducción

## Desarrollo y Testing

```bash
# Ejecutar todos los tests
npm test

# Verificar que pasan los 30 tests requeridos
✓ 30 passing

# Iniciar servidor en modo desarrollo
npm start
# Acceder a http://localhost:3000
```

## Proyecto de Certificación
Este proyecto forma parte de la certificación **Quality Assurance** de FreeCodeCamp:

1. ✅ **Issue Tracker** - [Repositorio](https://github.com/tulio67/Issue-Tracker-Freecodecamp-Tulio.git)
2. ✅ **Personal Library** - [Repositorio](https://github.com/tulio67/Personal-Librery-Freedocecamp-Tulio.git)  
3. ✅ **Sudoku Solver** - [Repositorio](https://github.com/tulio67/Sodoku-Solver-Tulio.git)
4. ✅ **American British Translator** - Este proyecto

## Licencia
MIT License - Proyecto educativo para FreeCodeCamp

## Autor
**Tulio** - Estudiante de Quality Assurance en FreeCodeCamp

---
*Proyecto completado como parte del programa de certificación en Quality Assurance de FreeCodeCamp*
