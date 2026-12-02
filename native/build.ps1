[CmdletBinding()]
param(
    [Parameter(Mandatory)][ValidateSet('Android','Windows')][string] $Platform,
    [ValidatePattern('^\d+\.\d+\.\d+$')][string] $Version = '1.0.0',
    [ValidateRange(1,2100000000)][int] $VersionCode = 2,
    [string] $AndroidJar,
    [string] $AndroidTools,
    [string] $AndroidKey,
    [string] $AndroidAlias = 'divcon-release',
    [string] $WebView2Sdk,
    [string] $Wix,
    [switch] $DebugAndroid
)

$ErrorActionPreference = 'Stop'
$repo = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$dist = [IO.Directory]::CreateDirectory((Join-Path $repo 'out/dist')).FullName
$stage = [IO.Directory]::CreateDirectory((Join-Path $repo ('out/native-build-' + [Guid]::NewGuid().ToString('N')))).FullName
$bundle = [IO.Directory]::CreateDirectory((Join-Path $stage 'bundle')).FullName
$assets = [IO.Directory]::CreateDirectory((Join-Path $bundle 'assets')).FullName

function Invoke-BuildTool {
    param([string] $Tool, [string[]] $Arguments)
    & $Tool @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$([IO.Path]::GetFileName($Tool)) failed with exit $LASTEXITCODE" }
}

function Resolve-Required {
    param([string] $Path, [string] $Label)
    if (!$Path -or !(Test-Path -LiteralPath $Path)) { throw "Missing $Label" }
    return (Resolve-Path -LiteralPath $Path).Path
}

Push-Location -LiteralPath $repo
try { Invoke-BuildTool 'node' @('build.mjs') }
finally { Pop-Location }
$webFiles = @('index.html','styles.css','app.js','data.js','tree.js','pwa.js','marked.js',
    'marked-LICENSE.md','learning-tree.png','icon.svg','icon-192.png','icon-512.png','icon-maskable-512.png','manifest.webmanifest')
foreach ($file in $webFiles) { Copy-Item -LiteralPath (Join-Path $repo "docs/$file") -Destination $assets }
Copy-Item -LiteralPath (Join-Path $repo 'LICENSE') -Destination $bundle

if ($Platform -eq 'Android') {
    $AndroidJar = Resolve-Required $AndroidJar 'Android platform android.jar'
    $AndroidTools = Resolve-Required $AndroidTools 'Android SDK Build-Tools directory'
    $AndroidKey = Resolve-Required $AndroidKey 'Android signing keystore'
    if (!$env:DIVCON_ANDROID_KEYSTORE_PASSWORD) { throw 'Set DIVCON_ANDROID_KEYSTORE_PASSWORD for the signing keystore' }
    $java = (Get-Command java.exe -ErrorAction Stop).Source
    $javac = Join-Path (Split-Path $java -Parent) 'javac.exe'
    $jar = Join-Path (Split-Path $java -Parent) 'jar.exe'
    $env:JAVA_HOME = Split-Path (Split-Path $java -Parent) -Parent
    $resources = [IO.Directory]::CreateDirectory((Join-Path $stage 'res/drawable-nodpi')).FullName
    Copy-Item -LiteralPath (Join-Path $assets 'icon-192.png') -Destination (Join-Path $resources 'divcon.png')
    Copy-Item -LiteralPath (Join-Path $repo 'LICENSE') -Destination (Join-Path $assets 'LICENSE')
    $compiled = Join-Path $stage 'resources.zip'
    $aapt = Join-Path $AndroidTools 'aapt2.exe'
    Invoke-BuildTool $aapt @('compile','--dir',(Split-Path $resources -Parent),'-o',$compiled)
    $unaligned = Join-Path $stage 'unaligned.apk'
    $link = @('link','-o',$unaligned,'-I',$AndroidJar,'--manifest',(Join-Path $repo 'native/android/AndroidManifest.xml'),
        '--min-sdk-version','26','--target-sdk-version','35','--version-code',[string]$VersionCode,'--version-name',$Version,'-A',$assets)
    if ($DebugAndroid) { $link += '--debug-mode' }
    Invoke-BuildTool $aapt ($link + $compiled)

    $classes = [IO.Directory]::CreateDirectory((Join-Path $stage 'classes')).FullName
    Invoke-BuildTool $javac @('-encoding','UTF-8','--release','8','-classpath',$AndroidJar,'-d',$classes,
        (Join-Path $repo 'native/android/MainActivity.java'))
    $classJar = Join-Path $stage 'compiled.jar'
    Invoke-BuildTool $jar @('--create','--file',$classJar,'-C',$classes,'.')
    $dex = [IO.Directory]::CreateDirectory((Join-Path $stage 'dex')).FullName
    $d8 = Join-Path $AndroidTools 'd8.bat'
    Invoke-BuildTool $d8 @('--lib',$AndroidJar,'--min-api','26','--output',$dex,$classJar)
    Invoke-BuildTool $jar @('--update','--file',$unaligned,'-C',$dex,'classes.dex')
    $aligned = Join-Path $stage 'aligned.apk'
    $zipalign = Join-Path $AndroidTools 'zipalign.exe'
    Invoke-BuildTool $zipalign @('-f','-p','4',$unaligned,$aligned)
    $flavor = if ($DebugAndroid) { '-debug' } else { '' }
    $apk = Join-Path $dist "DivCon-$Version-Android$flavor.apk"
    $signer = Join-Path $AndroidTools 'lib/apksigner.jar'
    Invoke-BuildTool $java @('-jar',$signer,'sign','--ks',$AndroidKey,'--ks-key-alias',$AndroidAlias,
        '--ks-pass','env:DIVCON_ANDROID_KEYSTORE_PASSWORD','--v4-signing-enabled','false','--out',$apk,$aligned)
    Invoke-BuildTool $zipalign @('-c','-p','4',$apk)
    Invoke-BuildTool $java @('-jar',$signer,'verify','--verbose','--print-certs',$apk)
    Get-FileHash -LiteralPath $apk -Algorithm SHA256
    return
}

$WebView2Sdk = Resolve-Required $WebView2Sdk 'extracted Microsoft.Web.WebView2 NuGet package'
$Wix = Resolve-Required $Wix 'WiX tool directory'
$framework = Join-Path $env:WINDIR 'Microsoft.NET/Framework64/v4.0.30319'
$csc = Join-Path $framework 'csc.exe'
$lib = Join-Path $WebView2Sdk 'lib/net462'
$hostLibraries = @('Microsoft.Web.WebView2.Core.dll','Microsoft.Web.WebView2.WinForms.dll')
foreach ($file in $hostLibraries) { Copy-Item -LiteralPath (Join-Path $lib $file) -Destination $bundle }
Copy-Item -LiteralPath (Join-Path $WebView2Sdk 'runtimes/win-x64/native/WebView2Loader.dll') -Destination $bundle
Copy-Item -LiteralPath (Join-Path $WebView2Sdk 'LICENSE.txt') -Destination (Join-Path $bundle 'WEBVIEW2-LICENSE.txt')

$ico = Join-Path $stage 'DivCon.ico'
$image = [IO.File]::ReadAllBytes((Join-Path $assets 'icon-192.png'))
$writer = [IO.BinaryWriter]::new([IO.File]::Create($ico))
try {
    $writer.Write([uint16]0); $writer.Write([uint16]1); $writer.Write([uint16]1)
    $writer.Write([byte]192); $writer.Write([byte]192); $writer.Write([byte]0); $writer.Write([byte]0)
    $writer.Write([uint16]1); $writer.Write([uint16]32)
    $writer.Write([uint32]$image.Length); $writer.Write([uint32]22); $writer.Write($image)
} finally { $writer.Dispose() }

$metadata = Join-Path $stage 'AssemblyInfo.cs'
@"
using System.Reflection;
[assembly: AssemblyTitle("DivCon")]
[assembly: AssemblyProduct("DivCon")]
[assembly: AssemblyVersion("$Version.0")]
[assembly: AssemblyFileVersion("$Version.0")]
"@ | Set-Content -LiteralPath $metadata -Encoding UTF8
$references = @('System.dll','System.Core.dll','System.Drawing.dll','System.Windows.Forms.dll','System.Web.Extensions.dll') +
    @($hostLibraries | ForEach-Object { Join-Path $bundle $_ })
$exe = Join-Path $bundle 'DivCon.exe'
$compilerArgs = @('/nologo','/target:winexe','/platform:x64','/optimize+','/codepage:65001',
    "/out:$exe","/win32icon:$ico",('/win32manifest:' + (Join-Path $repo 'native/windows/DivCon.manifest'))) +
    @($references | ForEach-Object { '/reference:' + $_ }) + @($metadata,(Join-Path $repo 'native/windows/Program.cs'))
Invoke-BuildTool $csc $compilerArgs

$object = Join-Path $stage 'DivCon.wixobj'
$installer = Join-Path $dist "DivCon-$Version-Windows-x64.msi"
Invoke-BuildTool (Join-Path $Wix 'candle.exe') @('-nologo','-arch','x64',"-dBundle=$bundle","-dDivConVersion=$Version",
    '-out',$object,(Join-Path $repo 'native/windows/DivCon.wxs'))
Invoke-BuildTool (Join-Path $Wix 'light.exe') @('-nologo','-out',$installer,$object)
Get-FileHash -LiteralPath $installer -Algorithm SHA256
Write-Output "Windows application: $exe"
