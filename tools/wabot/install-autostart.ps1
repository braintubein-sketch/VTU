# Registers the Braintube WhatsApp bot to start (no window) whenever this user logs in to Windows,
# also on battery, and starts it now. Remove with:  Unregister-ScheduledTask -TaskName "Braintube WhatsApp bot"
# conhost --headless runs node with no window (a .vbs launcher was held up by script scanning)
$node = (Get-Command node.exe).Source
$action = New-ScheduledTaskAction -Execute 'conhost.exe' -Argument ('--headless "' + $node + '" bot.mjs --quiet') -WorkingDirectory $PSScriptRoot
$trigger = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew -Priority 4   # normal priority: the default (7) also lowers disk priority, which stalled start-up after sleep
Register-ScheduledTask -TaskName 'Braintube WhatsApp bot' -Action $action -Trigger $trigger -Settings $settings -Description 'Posts VTU updates, time tables, exam alerts and Fixed Questions into the Braintube WhatsApp channel (tools/wabot/bot.mjs).' -Force | Out-Null
Start-ScheduledTask -TaskName 'Braintube WhatsApp bot'
Get-ScheduledTask -TaskName 'Braintube WhatsApp bot' | Select-Object TaskName, State | Format-Table -AutoSize
