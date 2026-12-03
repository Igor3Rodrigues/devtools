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
  ['xml', 'XML Formatter', 'Formate e valide XML', 'Format and validate XML', 'format', '<>'],
  ['html', 'HTML Formatter', 'Formate HTML', 'Format HTML', 'format', '<>'],
  ['css', 'CSS Formatter', 'Formate CSS', 'Format CSS', 'format', '<>'],
  ['sql', 'SQL Formatter', 'Formate consultas SQL', 'Format SQL queries', 'format', '<>'],
  ['yaml', 'JSON ↔ YAML', 'Converta JSON e YAML', 'Convert JSON and YAML', 'convert', '<>'],
  ['csv', 'JSON ↔ CSV', 'Converta JSON e CSV', 'Convert JSON and CSV', 'convert', '<>'],
  ['number-base', 'Number Base Converter', 'Converta bases numéricas', 'Convert number bases', 'convert', '<>'],
  ['data-size', 'Data Size Converter', 'Converta unidades de armazenamento', 'Convert storage units', 'convert', '<>'],
  ['hash','Hash Generator','Gere hashes de texto','Generate text hashes','security','#'],
  ['jwt','JWT Decoder','Decodifique tokens JWT','Decode JWT tokens','security','JWT'],
  ['aes','AES Encrypt / Decrypt','Criptografe textos','Encrypt text','security','AES'],
  ['password-strength','Password Strength Checker','Analise a força de uma senha','Check password strength','security','***'],
  ['checksum','File Checksum','Verifique integridade de arquivos','Check file integrity','security','#'],
  ['html-entity','HTML Entity Encoder / Decoder','Converta entidades HTML','Convert HTML entities','security','<>'],
  ["regex", "Regex Tester", "Teste expressões regulares", "Test regular expressions", "programming", "<>"],
  ["diff", "Text Diff Checker", "Compare textos", "Compare text", "programming", "<>"],
  ["case", "Case Converter", "Converta padrões de escrita", "Convert text case", "programming", "<>"],
  ["cron", "Cron Expression Generator", "Gere agendamentos Cron", "Generate Cron schedules", "programming", "<>"],
  ["schema", "JSON Schema Validator", "Valide documentos JSON", "Validate JSON documents", "programming", "<>"],
  ["json-ts", "JSON to TypeScript", "Gere tipos TypeScript", "Generate TypeScript types", "programming", "<>"],
  ["curl", "cURL Converter", "Converta requisições HTTP", "Convert HTTP requests", "programming", "<>"],
  ["git", "Git Command Generator", "Gere comandos Git", "Generate Git commands", "programming", "<>"],
  ["tree", "JSON Tree Viewer", "Explore estruturas JSON", "Explore JSON structures", "programming", "<>"],
  ["mock", "Mock Data Generator", "Gere dados fictícios", "Generate sample data", "programming", "<>"],
  ["subnet", "IP Subnet Calculator", "Calcule sub-redes IPv4", "Calculate IPv4 subnets", "network", "<>"],
  ["url-parser", "URL Parser", "Analise endereços web", "Analyze web addresses", "network", "<>"],
  ["compose", "Docker Compose Generator", "Gere configurações Compose", "Generate Compose configurations", "network", "<>"],
  ["http-status", "HTTP Status Codes", "Consulte códigos HTTP", "Look up HTTP status codes", "network", "<>"],
  ["env", "ENV Editor", "Valide variáveis de ambiente", "Validate environment variables", "network", "<>"],
  ["mac", "MAC Address Generator", "Gere endereços fictícios", "Generate sample addresses", "network", "<>"],
] as const

export type Tool = (typeof tools)[number]
export type ToolId = Tool[0]
export const availableTools = new Set<string>(tools.map(tool => tool[0]))
export const workspace = [['main','Principais','Main'],['all','Todas as ferramentas','All tools'],['favorites','Favoritos','Favorites']] as const
export const groups = [
 ['formatters','Formatadores e conversores','Formatters & converters','#3b82f6'],
 ['security','Segurança e codificação','Security & encoding','#059669'],
 ['programming','Ferramentas de programação','Programming tools','#8b5cf6'],
 ['network','Redes e infraestrutura','Network & infrastructure','#0891b2'],
 ['design','Design e imagens','Design & images','#db2777'],
 ['productivity','Produtividade','Productivity','#b45309'],
] as const
export const categories = [...workspace,...groups] as const
export function toolGroup(tool: Tool) {
 const id: string = tool[0]
 if (['base64','url','password','hash','jwt','aes','password-strength','checksum','html-entity'].includes(id)) return 'security'
 if (['color','qr'].includes(id)) return 'design'
 if (tool[4] === 'programming' || ['uuid','markdown'].includes(id)) return 'programming'
 if (tool[4] === 'network') return 'network'
 if (id === 'timestamp') return 'productivity'
 return 'formatters'
}
export function isToolId(id: string): id is ToolId { return availableTools.has(id) }
export function filterTools(category: string, query: string, favorites: readonly string[]) {
 return tools.filter(t => (category === 'all' || category === 'main' || (category === 'favorites' ? favorites.includes(t[0]) : toolGroup(t) === category || t[4] === category)) && t.slice(1,4).join(' ').toLowerCase().includes(query.toLowerCase().trim()))
}
