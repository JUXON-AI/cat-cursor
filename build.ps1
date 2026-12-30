$ErrorActionPreference = 'Stop'
$compiler = "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe"
if (!(Test-Path -LiteralPath $compiler)) {
    throw 'Windows .NET Framework 4.x C# compiler was not found.'
}
$desktop = Join-Path $PSScriptRoot 'desktop'
& $compiler /nologo /optimize+ /target:exe /reference:System.Windows.Forms.dll "/out:$desktop\RedPoint.exe" "$desktop\RedPoint.cs"
if ($LASTEXITCODE -ne 0) {
    throw "C# compilation failed with exit code $LASTEXITCODE."
}
