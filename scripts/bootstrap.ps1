param(
  [ValidateSet('init', 'sync', 'doctor')]
  [string]$Command = 'doctor'
)

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
node (Join-Path $ScriptDir 'camveloper.mjs') $Command
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
