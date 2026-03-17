# #02 Connect Wallet UI — TASKS.md

## Мета
Standalone Next.js додаток який підключається до Solana гаманця
та відображає інформацію про нього. Без смарт-контрактів.

---

## Стек
- Next.js 14+ (App Router)
- `@solana/web3.js`
- `@solana/wallet-adapter-react`
- `@solana/wallet-adapter-react-ui`
- TypeScript

---

## Архітектура

```
app/
├── layout.tsx          ← WalletProvider обгортка (один раз)
├── page.tsx            ← головна сторінка
└── components/
    └── WalletPanel.tsx ← вся логіка гаманця тут
```

**Правило:** вся логіка роботи з гаманцем — тільки в `WalletPanel`.
`page.tsx` лише рендерить компоненти.

---

## Tasks

### Task 1 — Scaffold
- [x] `npx create-next-app@latest wallet-ui --typescript`
- [x] Встановити залежності wallet-adapter
- [x] Налаштувати `layout.tsx` з провайдерами
- [x] Перевірити що `WalletMultiButton` рендериться

> Підказка: потрібно 4 пакети — `wallet-adapter-react`,
> `wallet-adapter-react-ui`, `wallet-adapter-wallets`, `web3.js`

---

### Task 2 — Відображення адреси
- [x] Отримати `publicKey` з `useWallet()`
- [x] Показати скорочену адресу формату `7xKX...f3Qp`
- [x] Кнопка копіювання повної адреси в буфер
- [x] Стан "не підключено" — показати заглушку

> Підказка: `publicKey.toBase58()` повертає рядок,
> `.slice()` для скорочення

---

### Task 3 — Баланс SOL
- [x] Отримати баланс через `connection.getBalance(publicKey)`
- [x] Конвертувати lamports → SOL (`LAMPORTS_PER_SOL` з `web3.js`)
- [x] Показати з 4 знаками після крапки
- [x] Кнопка ручного оновлення балансу

> Підказка: `getBalance()` повертає lamports (1 SOL = 1_000_000_000)

---

### Task 4 — Автооновлення балансу
- [x] Підписатись на зміни акаунта через `connection.onAccountChange()`
- [x] Баланс оновлюється автоматично без перезавантаження
- [x] Відписатись при анмаунті компонента (повернути з `useEffect`)

> Підказка: `onAccountChange` повертає id підписки,
> `removeAccountChangeListener(id)` для cleanup

---

### Task 5 — Індикатор мережі
- [x] Визначити мережу з `connection.rpcEndpoint`
- [x] Показати: Devnet / Mainnet / Testnet / Localnet
- [x] Зелена крапка якщо підключено

---

### Task 6 — UX стани
- [x] `connecting` — показати лоадер
- [x] `connected` — показати панель
- [x] `disconnected` — показати кнопку підключення
- [x] Зависання при підключенні — кнопка скидання стану

> Підказка: всі стани є в `useWallet()` —
> `{ connecting, connected, disconnect }`

---

## Definition of Done
- [x] Phantom підключається і відключається без перезавантаження
- [x] Баланс оновлюється автоматично після будь-якої транзакції
- [x] Адреса копіюється в буфер
- [x] Мережа визначається правильно
- [x] Немає memory leak (підписки очищені)
- [x] Немає `any` типів у TypeScript

---

## Що закріплюємо
| Концепт | Де використовується |
|---------|-------------------|
| `useWallet()` | стан підключення, publicKey |
| `useConnection()` | доступ до RPC |
| `getBalance()` | читання даних з мережі |
| `onAccountChange()` | WebSocket підписка |
| `useEffect` cleanup | запобігання memory leak |