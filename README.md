# CEREBRO: strona i polityka prywatności

Publiczna strona narzędzia CEREBRO firmy Bare Minimum. Jest potrzebna do wniosku o LinkedIn Community Management API, w którym trzeba podać adres polityki prywatności i strony WWW.

Strona jest wdrażana w trybie GitOps. Dane firmy są w `site.json`, a szablony stron w `src/`. Po pushu na `main` GitHub Actions uruchamia `node build.mjs` i publikuje wynik na GitHub Pages. Jeśli w `site.json` brakuje wymaganej wartości, budowanie się nie udaje i nic nie zostaje opublikowane.

Lokalny podgląd:

```bash
node build.mjs && open _site/index.html
```

- `src/index.html`: opis narzędzia i sposobu działania.
- `src/privacy.html`: polityka prywatności.
- `src/terms.html`: warunki użycia.

Treść to szkic na czas PoC, nie porada prawna. Przed użyciem produkcyjnym powinna ją przejrzeć osoba odpowiedzialna za RODO w firmie.
