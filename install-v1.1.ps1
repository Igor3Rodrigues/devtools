$ErrorActionPreference = 'Stop'
if ((node -p "require('./package.json').version") -ne '1.0.0') { throw 'Apply after stable release' }
pnpm add prettier @prettier/plugin-xml sql-formatter yaml papaparse
if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed' }
pnpm add -D @types/papaparse
if ($LASTEXITCODE -ne 0) { throw 'Type installation failed' }
foreach ($cmd in @('lint','test:coverage','build')) {
  pnpm run $cmd
  if ($LASTEXITCODE -ne 0) { throw "Validation failed: $cmd" }
}
pnpm audit --prod
if ($LASTEXITCODE -ne 0) { throw 'Production audit requires review' }
git diff --check
