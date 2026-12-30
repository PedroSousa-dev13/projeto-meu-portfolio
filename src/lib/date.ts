/** Data curta no idioma da página. */
export const formatDate = (date: string, locale: string) =>
  new Intl.DateTimeFormat(locale === 'en' ? 'en-US' : 'pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }).format(
    new Date(`${date}T12:00:00`)
  )
