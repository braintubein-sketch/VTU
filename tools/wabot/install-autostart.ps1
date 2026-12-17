# Registers the Braintube WhatsApp bot to start (hidden) whenever this user logs in to Windows,
# also on battery, and starts it now. Remove with:  Unregister-ScheduledTask -TaskName "Braintube WhatsApp bot"
$vbs = Join-Path $PSScriptRoot 'start-hidden.vbs'
$action = New-ScheduledTaskAction -Execute 'wscript.exe' -Argument ('"' + $vbs + '"') -WorkingDirectory $PSScriptRoot
$trigger = New-ScheduledTaskTrigger -AtLogOn -User $env:USERNAME
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName 'Braintube WhatsApp bot' -Action $action -Trigger $trigger -Settings $settings -Description 'Posts VTU updates, time tables, exam alerts and Fixed Questions into the Braintube WhatsApp channel (tools/wabot/bot.mjs).' -Force | Out-Null
Start-ScheduledTask -TaskName 'Braintube WhatsApp bot'
Get-ScheduledTask -TaskName 'Braintube WhatsApp bot' | Select-Object TaskName, State | Format-Table -AutoSize
