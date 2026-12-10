# Dark Matter Books

A small online bookshop that sells sci-fi books, with a space theme. It is built with plain HTML, CSS and JavaScript only: no server, no frameworks and no libraries. The payment is simulated.

## How to open it

Open `index.html` in a browser. Nothing needs to be installed.

## Files

| File | Contents |
|---|---|
| `index.html` | Catalog, cart and order form |
| `style.css` | The space theme (CSS only, no images) |
| `script.js` | All the behaviour, loaded with `defer` |
| `diario.md` | Development diary, one row per step |

## Features

1. **Catalog**: 6 books, each with an "Add" button and its id and price in `data-` attributes.
2. **Add to cart**: one click listener on the catalog (event delegation). Adding the same book again adds one unit instead of a new line. The counter shows the total units.
3. **Cart**: one function repaints the whole cart from the array. Each line has +, − and Remove buttons, with one listener on the cart list. Going down to 0 units removes the line. Prices are shown in euros with two decimals.
4. **Checkout**: the order section folds out under the cart. The form is processed on `submit` with `FormData` without reloading the page. The shipping cost and order total update when the shipping option changes.
5. **Typing helpers**:
   - The card number accepts only digits, grouped in blocks of 4, when typing and when pasting.
   - The slash in the expiry date (MM/YY) is added automatically.
   - CVV and mobile accept only digits, and phones show the numeric keyboard.
   - Notes have a character counter.
   - Pay stays disabled until the conditions are accepted.
6. **Validation**: `validate()` returns a list of errors. They are all shown at once next to their fields, with the `.error` class, and the focus moves to the first wrong field. A message disappears when its field is fixed. You can't pay with an empty cart.
7. **Formats**: regular expressions check the name, email, mobile, postal code, DNI letter, card number and expiry date.
8. **Saved cart and confirmation**: the cart is kept in `localStorage`. A valid payment shows a confirmation with an order number, then empties the cart and resets the form.

## Shipping costs

| Option | Cost |
|---|---|
| Standard | 3.95 € |
| Express | 7.95 € |
| Store pickup | 0.00 € |

## Validation rules

| Field | Rule | Valid | Invalid |
|---|---|---|---|
| Name | Letters (with accents, ü and ñ) and spaces | `María Núñez` | `Ana2` |
| Email | Text, @, text, a dot and text, with no spaces | `ana@example.com` | `ana@example` |
| Mobile | 9 digits starting with 6 or 7 | `612345678` | `812345678` |
| Postal code | Exactly 5 digits | `28013` | `2801` |
| DNI | 8 digits and the correct letter | `12345678Z` | `12345678A` |
| Card | 16 digits once the spaces are removed | `4111 1111 1111 1111` | `4111 1111 1111 111` |
| Expiry | MM/YY, month 01 to 12, not expired | `12/27` | `13/27` |

Address and CVV only need to be filled in. Province and shipping type must be chosen, and the conditions must be accepted.

The DNI letter is checked by dividing the number by 23. The remainder gives the letter's position in `TRWAGMYFPDXBNJZSQVHLCKE`.

A card stays valid until the end of the month printed on it.

## Storage

- Only the cart is saved, under the key `darkMatterCart`, as text with `JSON.stringify`. It is read back with `JSON.parse` when the page opens.
- If the saved data is missing or broken, the shop starts with an empty cart instead of crashing.
- The card number, expiry date and CVV are never saved anywhere.

## Main techniques

- Event delegation (one listener on the catalog and one on the cart list)
- `submit`, `input` and `change` events
- `FormData`, `:checked` and `options[selectedIndex].text`
- Regular expressions
- `localStorage` with `JSON.stringify` and `JSON.parse`
- `<script defer>` instead of `window.onload`
- CSS custom properties, grid and a starfield made with gradients
- Animations turned off with `prefers-reduced-motion`

## Limitations

- The payment is simulated: no money is charged and the order number isn't stored anywhere.
- NIE numbers and names with hyphens or apostrophes are not accepted.
- Editing the card number or expiry date in the middle moves the cursor to the end.
- Prices are saved with the cart, so an old cart keeps old prices if a price changes in the HTML.
- The "conditions not accepted" error can't appear in practice, because Pay is disabled until the box is ticked.

## Author

Oscar Sorensen, DWE-C, Tema 5.
