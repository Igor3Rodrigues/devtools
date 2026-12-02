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

export const availableTools = new Set<string>(["json", "base64", "url", "uuid", "password", "color", "timestamp", "markdown", "qr"])
