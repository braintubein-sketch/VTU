' Starts the Braintube WhatsApp bot with no window. Used by the "Braintube WhatsApp bot" task
' in Task Scheduler (install-autostart.ps1). Output goes to %USERPROFILE%\.braintube-wabot\bot.log.
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
sh.CurrentDirectory = fso.GetParentFolderName(WScript.ScriptFullName)
sh.Run """C:\Program Files\nodejs\node.exe"" bot.mjs", 0, False
