import { useEffect, useState } from 'react'

// Types a word, holds it, deletes it, then moves to the next one.
export function useTypedRoles(words, enabled) {
  const [state, setState] = useState({ word: 0, length: words[0].length, deleting: false })

  useEffect(() => {
    if (!enabled) return
    const { word, length, deleting } = state
    const full = length === words[word].length
    const delay = full && !deleting ? 1900 : deleting ? 28 : 62
    const timer = setTimeout(() => {
      if (full && !deleting) setState({ word, length, deleting: true })
      else if (deleting && length === 0)
        setState({ word: (word + 1) % words.length, length: 0, deleting: false })
      else setState({ word, length: length + (deleting ? -1 : 1), deleting })
    }, delay)
    return () => clearTimeout(timer)
  }, [state, words, enabled])

  return words[state.word].slice(0, state.length)
}
