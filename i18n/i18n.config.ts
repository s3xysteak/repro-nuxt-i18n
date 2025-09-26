export default defineI18nConfig(() => {
  const modules = import.meta.glob('./locales/*.json', { eager: true, import: 'default' })
  const messages = Object.fromEntries(
      Object.entries(modules).map(([key, val]) => [key.split('/')[2]!.replace('.json',''),val])
  ) as any

  return {
    messages,
  }
})
