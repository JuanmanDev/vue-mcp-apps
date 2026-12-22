/**
 * Load dist/cards.json (built by `npm run build:cards`) via static JSON import
 * so bundlers and `bun build --compile --aot` embed it into the binary with zero
 * runtime disk dependency.
 */
import cardsBundle from '../../dist/cards.json' with { type: 'json' }

export function readCardBundle(): unknown {
  return cardsBundle
}
