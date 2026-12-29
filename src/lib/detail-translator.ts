export type SiteMessages = Readonly<Record<string, string>>;

export function makeTranslator(messages: SiteMessages = {}) {
  return (key: string, values?: Record<string, number | string>) => {
    const text = messages[key] ?? key;
    return values ? text.replace(/\{(\w+)\}/g, (token, name: string) => String(values[name] ?? token)) : text;
  };
}
