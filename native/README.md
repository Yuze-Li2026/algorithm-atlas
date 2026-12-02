# 构建 DivCon 客户端

Android 和 Windows 客户端把构建后的站点资源放进安装包。外部题库和资料由系统浏览器打开。导出使用系统文件保存对话框，两个客户端均使用网页版的 JSON 备份格式。

## Windows

在 Windows PowerShell 7 中运行。准备 Node.js、系统 .NET Framework 4.8 编译器、解压的 Microsoft.Web.WebView2 1.0.3967.48 NuGet 包和 WiX 3.14.1 工具。

```powershell
./native/build.ps1 -Platform Windows -WebView2Sdk C:/tools/webview2 -Wix C:/tools/wix
```

输出为 `out/dist/DivCon-1.0.0-Windows-x64.msi`。安装需可用的 WebView2 Runtime，程序和笔记使用当前用户目录，安装程序只更新程序文件。发布 Windows 安装包前，验证离线启动、保存及覆盖升级。发布包的文件哈希见 GitHub Releases。

## Android

准备 Node.js、JDK、Android 35 平台的 `android.jar` 和 Android SDK Build-Tools 35.0.0。用项目专用密钥对 APK 签名，构建进程通过 `DIVCON_ANDROID_KEYSTORE_PASSWORD` 读取密码。

```powershell
./native/build.ps1 -Platform Android -AndroidJar C:/sdk/platforms/android-35/android.jar `
  -AndroidTools C:/sdk/build-tools/35.0.0 -AndroidKey C:/private/divcon-release.p12
```

输出为 `out/dist/DivCon-1.0.0-Android.apk`。脚本检查 ZIP 对齐和 APK 签名。覆盖升级使用固定的应用 ID、同一签名密钥和递增的 `-VersionCode`。密钥与密码由发行者保管。兼容的 Android 系统可运行 APK，HarmonyOS 5 及以上的原生客户端需要独立的 HAP 构建与签名。
