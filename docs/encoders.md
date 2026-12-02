# Encoders / Decoders

Routes: `#/base64` and `#/url`. Both tools process text locally and do not persist inputs. Base64 supports UTF-8 text, not arbitrary binary files or Base64URL. URL encoding uses encodeURIComponent/decodeURIComponent; literal plus signs are not converted to spaces. Encoding is not encryption.

PT-BR: as ferramentas processam texto localmente. Base64 aceita texto UTF-8; URL codifica componentes individuais. O botão de reutilizar resultado permite inverter a operação.

Run `pnpm test` for transformation tests.
