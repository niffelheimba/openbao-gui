!macro NSIS_HOOK_PREINSTALL
  IfFileExists "$INSTDIR\Northlake.Piv.exe" 0 helper_ready
  ClearErrors
  FileOpen $0 "$INSTDIR\Northlake.Piv.exe" a
  IfErrors helper_locked
  FileClose $0
  Goto helper_ready
helper_locked:
  SetErrorLevel 1
  IfSilent +2
  MessageBox MB_OK|MB_ICONEXCLAMATION "OpenBao could not replace its YubiKey helper. Finish or cancel any card prompt, exit OpenBao from the tray, and close any remaining Northlake.Piv.exe processes before running setup again."
  Abort
helper_ready:
!macroend
