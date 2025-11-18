# 🌸 Parfumino - Magazin Online de Parfumuri

Site web de e-commerce pentru Parfumino - magazin de parfumuri în Moldova.

## ✨ Caracteristici

### Funcționalități Principale

- 🛍️ **Catalog de produse** - Grid modern cu carduri interactive
- 🔍 **Căutare și filtrare** - După brand, gen (masculin/feminin/unisex), și nume
- 🛒 **Coș de cumpărături** - Persistență în localStorage
- 🎁 **Promoții automate**:
  - **Oferta 3+1**: Cumpără 3 parfumuri și primești unul gratuit + Livrare gratuită
  - **Oferta 4+2**: Cumpără 4 parfumuri și primești 2 gratuite
- 💳 **Checkout simplu** - Formular de comandă cu validare
- 📧 **Procesare comenzi** - Salvare în JSON și pregătit pentru email
- 📱 **Design responsiv** - Optimizat pentru mobile, tablet și desktop

### Logica Promoțiilor

- Toate parfumurile costă **279 MDL**
- Când ai **3 produse** în coș → se aplică automat Oferta 3+1 (economisești 279 MDL)
- Când ai **4+ produse** în coș → se aplică automat Oferta 4+2 (economisești 558 MDL)
- Reducerea este calculată automat în coș și la checkout

## 🚀 Instalare și Configurare

### Cerințe

- Node.js 18+ (recomandat Node.js 20)
- npm sau yarn

### Pași de Instalare

1. **Clonează repository-ul**
   ```bash
   git clone <repository-url>
   cd parfumino
   ```

2. **Instalează dependențele**
   ```bash
   npm install
   ```

3. **Pornește serverul de dezvoltare**
   ```bash
   npm run dev
   ```

4. **Deschide browser-ul**

   Navighează la [http://localhost:3000](http://localhost:3000)

## 📁 Structura Proiectului

```
parfumino/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   └── orders/              # Endpoint pentru comenzi
│   ├── checkout/                # Pagina de checkout
│   ├── confirmation/            # Pagina de confirmare
│   ├── layout.tsx               # Layout principal
│   ├── page.tsx                 # Homepage
│   └── globals.css              # Stiluri globale
├── components/                   # Componente React
│   ├── Header.tsx               # Header cu coș
│   ├── Cart.tsx                 # Coș de cumpărături (slide-out)
│   ├── ProductCard.tsx          # Card individual produs
│   ├── ProductGrid.tsx          # Grid cu căutare/filtrare
│   └── PromotionBanners.tsx     # Bannere promoții
├── lib/                         # Utilități și context
│   ├── CartContext.tsx          # Context global pentru coș
│   └── products.ts              # Date produse
├── types/                       # TypeScript types
│   └── index.ts                 # Interfețe pentru Product, Order, etc.
├── public/                      # Fișiere statice
│   └── images/
│       └── perfumes/            # Imaginile parfumurilor
├── orders/                      # Comenzi salvate (generat automat)
└── README.md                    # Acest fișier
```

## 📸 Adăugarea Produselor

### Metoda 1: Manual

1. Adaugă fotografiile parfumurilor în `public/images/perfumes/`
2. Editează `lib/products.ts`
3. Adaugă produse noi în array-ul `products`:

```typescript
{
  id: 'unique-id',
  name: 'Numele Parfumului',
  brand: 'Marca',
  description: 'Un parfum [masculin/feminin/unisex] cu note [describe]. O esență [character].',
  gender: 'masculin' | 'feminin' | 'unisex',
  price: 279,
  image: '/images/perfumes/nume-fisier.jpg',
}
```

### Metoda 2: Analiză automată (viitor)

Sistemul poate fi extins pentru a analiza automat fotografiile și a genera descrieri folosind AI.

## 🛒 Gestionarea Comenzilor

### Salvare Comenzi

Comenzile sunt salvate automat în directorul `orders/`:
- Fiecare comandă are un fișier individual: `orders/ORD-[timestamp]-[id].json`
- Toate comenzile sunt listate în: `orders/all-orders.json`

### Structura unei Comenzi

```json
{
  "id": "ORD-1234567890-ABC123",
  "customerName": "Ion Popescu",
  "address": "Str. Principală 123, Chișinău, MD-2001",
  "phone": "+373 12 345 678",
  "items": [...],
  "promotion": {
    "type": "4+2",
    "discount": 558,
    "message": "..."
  },
  "originalTotal": 1116,
  "discount": 558,
  "finalTotal": 558,
  "orderDate": "2025-11-18T12:00:00.000Z"
}
```

## 📧 Configurare Email (Opțional)

Pentru a trimite comenzile prin email, adaugă următoarele:

1. **Instalează nodemailer**
   ```bash
   npm install nodemailer
   ```

2. **Creează fișier `.env.local`**
   ```env
   SMTP_HOST=smtp.example.com
   SMTP_PORT=587
   SMTP_USER=your-email@example.com
   SMTP_PASS=your-password
   NOTIFICATION_EMAIL=comenzi@parfumino.md
   ```

3. **Actualizează `app/api/orders/route.ts`**

   Decomentează și configurează secțiunea de trimitere email.

## 🎨 Personalizare Design

### Culori

Culorile sunt definite în `tailwind.config.js`:

```javascript
colors: {
  gold: {
    50: '#fdfbf7',
    // ...
    900: '#684420',
  },
}
```

### Stiluri Globale

Editează `app/globals.css` pentru a modifica stilurile generale.

## 🚀 Deployment

### Vercel (Recomandat)

1. **Push codul pe GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push
   ```

2. **Conectează la Vercel**
   - Mergi pe [vercel.com](https://vercel.com)
   - Importă repository-ul
   - Deploy automat!

3. **Configurează variabilele de mediu**
   - În dashboard-ul Vercel, adaugă variabilele SMTP dacă folosești email

### Alte Platforme

Aplicația este compatibilă cu:
- **Netlify** - Deploy static
- **Railway** - Full-stack hosting
- **VPS propriu** - Folosind `npm run build && npm start`

#### Build pentru Producție

```bash
npm run build
npm start
```

## 🔧 Comenzi Disponibile

```bash
npm run dev      # Pornește serverul de dezvoltare
npm run build    # Creează build de producție
npm start        # Pornește serverul de producție
npm run lint     # Verifică codul cu ESLint
```

## 📱 Browser Support

- ✅ Chrome/Edge (ultimele 2 versiuni)
- ✅ Firefox (ultimele 2 versiuni)
- ✅ Safari (ultimele 2 versiuni)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🛠️ Tehnologii Folosite

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Context** - State management
- **LocalStorage** - Cart persistence

## 📝 Licență

© 2025 Parfumino. Toate drepturile rezervate.

## 🆘 Suport

Pentru întrebări sau probleme:
1. Verifică documentația
2. Creează un issue pe GitHub
3. Contactează dezvoltatorul

---

**Dezvoltat cu ❤️ pentru Parfumino**
