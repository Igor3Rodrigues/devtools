export const tools = [
  ['json','JSON Formatter','Formate e valide JSON','Format and validate JSON','format','{ }'],
  ['base64','Base64','Codifique e decodifique texto','Encode and decode text','encode','64'],
  ['uuid','UUID Generator','Gere identificadores únicos','Generate unique identifiers','generate','#'],
  ['password','Password Generator','Gere senhas seguras','Generate secure passwords','generate','***'],
  ['color','Color Converter','Converta HEX, RGB e HSL','Convert HEX, RGB and HSL','convert','◉'],
  ['timestamp','Timestamp Converter','Converta datas e horários','Convert dates and times','convert','◷'],
  ['markdown','Markdown Editor','Edite documentos Markdown','Edit Markdown documents','format','M↓'],
  ['qr','QR Code','Gere códigos QR','Generate QR codes','generate','▦'],
  ['url','URL Encoder','Codifique endereços URL','Encode URL addresses','encode','%'],
] as const

export type Tool = (typeof tools)[number]
export type ToolId = Tool[0]
export const availableTools = new Set<string>(tools.map(tool => tool[0]))
export const categories = [['all','Todas','All'],['favorites','Favoritos','Favorites'],['format','Formatadores','Formatters'],['encode','Codificadores','Encoders'],['generate','Geradores','Generators'],['convert','Conversores','Converters']] as const
export function isToolId(id: string): id is ToolId { return availableTools.has(id) }
export function filterTools(category: string, query: string, favorites: readonly string[]) {
  return tools.filter(t => (category === 'all' || (category === 'favorites' ? favorites.includes(t[0]) : t[4] === category)) && t.slice(1,4).join(' ').toLowerCase().includes(query.toLowerCase().trim()))
}
