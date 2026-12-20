# Keep this laptop awake while it is plugged in, so the Braintube WhatsApp bot can post
# during the day. Only the plugged-in (AC) settings change; battery settings stay as they are.
#   .\power-settings.ps1            save the current AC values, then: never sleep, never hibernate,
#                                   closing the lid does nothing (all while plugged in)
#   .\power-settings.ps1 -Restore   put back the values saved the first time
param([switch]$Restore)

$saved = Join-Path $PSScriptRoot 'power-settings-before.txt'
$items = @(
    @{ Sub = 'SUB_SLEEP';   Setting = 'STANDBYIDLE';   Name = 'Sleep after (plugged in), seconds' },
    @{ Sub = 'SUB_SLEEP';   Setting = 'HIBERNATEIDLE'; Name = 'Hibernate after (plugged in), seconds' },
    @{ Sub = 'SUB_BUTTONS'; Setting = 'LIDACTION';     Name = 'Lid close action (plugged in): 0 nothing, 1 sleep, 2 hibernate, 3 shut down' }
)

function Get-AcValue($sub, $setting) {
    $line = powercfg /qh SCHEME_CURRENT $sub $setting | Select-String 'Current AC Power Setting Index'
    if (-not $line) { return $null }
    return [Convert]::ToInt32(($line.ToString() -split ':')[-1].Trim(), 16)
}

if ($Restore) {
    if (-not (Test-Path $saved)) { Write-Host "Nothing to restore: $saved not found."; exit 1 }
    foreach ($l in Get-Content $saved) {
        $sub, $setting, $value = $l -split ' '
        powercfg /setacvalueindex SCHEME_CURRENT $sub $setting $value
        Write-Host "Restored $sub $setting = $value"
    }
    powercfg /setactive SCHEME_CURRENT
    exit 0
}

if (-not (Test-Path $saved)) {
    $lines = foreach ($i in $items) { '{0} {1} {2}' -f $i.Sub, $i.Setting, (Get-AcValue $i.Sub $i.Setting) }
    Set-Content -Path $saved -Value $lines -Encoding ascii
    Write-Host "Saved the current values to $saved"
}

Write-Host 'Before:'
foreach ($i in $items) { Write-Host ('  {0}: {1}' -f $i.Name, (Get-AcValue $i.Sub $i.Setting)) }

powercfg /setacvalueindex SCHEME_CURRENT SUB_SLEEP STANDBYIDLE 0
powercfg /setacvalueindex SCHEME_CURRENT SUB_SLEEP HIBERNATEIDLE 0
powercfg /setacvalueindex SCHEME_CURRENT SUB_BUTTONS LIDACTION 0
powercfg /setactive SCHEME_CURRENT

Write-Host 'After (0 = never / do nothing):'
foreach ($i in $items) { Write-Host ('  {0}: {1}' -f $i.Name, (Get-AcValue $i.Sub $i.Setting)) }
Write-Host 'Sleep states on this PC:'
powercfg /a
