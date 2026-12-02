using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Text;
using System.Threading.Tasks;
using System.Web.Script.Serialization;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace DivCon
{
    internal static class Program
    {
        [STAThread]
        private static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            Application.Run(new StudyWindow());
        }
    }

    internal sealed class StudyWindow : Form
    {
        private const string Host = "divcon.local";
        private const string Home = "https://" + Host + "/index.html";
        private readonly WebView2 web = new WebView2 { Dock = DockStyle.Fill };
        private readonly JavaScriptSerializer json = new JavaScriptSerializer { MaxJsonLength = 24000000 };
        private bool saving;

        public StudyWindow()
        {
            Text = "DivCon";
            Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath);
            AutoScaleMode = AutoScaleMode.Dpi;
            ClientSize = new Size(1180, 770);
            MinimumSize = new Size(430, 470);
            StartPosition = FormStartPosition.CenterScreen;
            Controls.Add(web);
            Shown += OpenStudyView;
        }

        private async void OpenStudyView(object sender, EventArgs args)
        {
            try
            {
                string profile = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "DivCon", "WebView2");
                string assets = Path.Combine(AppDomain.CurrentDomain.BaseDirectory, "assets");
                if (!File.Exists(Path.Combine(assets, "index.html"))) throw new FileNotFoundException("DivCon assets are missing.");

                var engine = await CoreWebView2Environment.CreateAsync(null, profile);
                if (IsDisposed) return;
                await web.EnsureCoreWebView2Async(engine);
                CoreWebView2 core = web.CoreWebView2;
                core.SetVirtualHostNameToFolderMapping(Host, assets, CoreWebView2HostResourceAccessKind.Deny);
                core.Settings.AreDevToolsEnabled = false;
                core.Settings.AreHostObjectsAllowed = false;
                core.Settings.IsStatusBarEnabled = false;
                core.NavigationStarting += HandleNavigation;
                core.NewWindowRequested += HandleNewWindow;
                core.WebMessageReceived += HandleMessage;
                core.Navigate(Home);
            }
            catch (WebView2RuntimeNotFoundException)
            {
                MessageBox.Show(this, "需要 Microsoft Edge WebView2 Runtime 才能打开 DivCon。", "DivCon", MessageBoxButtons.OK, MessageBoxIcon.Error);
                Close();
            }
            catch (Exception)
            {
                MessageBox.Show(this, "DivCon 无法启动。请检查安装目录和本机数据目录是否可读写。", "DivCon", MessageBoxButtons.OK, MessageBoxIcon.Error);
                Close();
            }
        }

        private static bool IsStudyPage(Uri uri)
        {
            return uri != null && uri.Scheme == "https" && uri.Host == Host && uri.IsDefaultPort
                && uri.UserInfo.Length == 0 && uri.AbsolutePath == "/index.html";
        }

        private static Uri Parse(string value)
        {
            Uri uri;
            return Uri.TryCreate(value, UriKind.Absolute, out uri) ? uri : null;
        }

        private void HandleNavigation(object sender, CoreWebView2NavigationStartingEventArgs args)
        {
            Uri target = Parse(args.Uri);
            if (IsStudyPage(target)) return;
            args.Cancel = true;
            if (args.IsUserInitiated) OpenExternal(target);
        }

        private void HandleNewWindow(object sender, CoreWebView2NewWindowRequestedEventArgs args)
        {
            args.Handled = true;
            if (!args.IsUserInitiated) return;
            Uri target = Parse(args.Uri);
            if (IsStudyPage(target)) web.CoreWebView2.Navigate(target.AbsoluteUri);
            else OpenExternal(target);
        }

        private void OpenExternal(Uri uri)
        {
            if (uri == null || (uri.Scheme != "https" && uri.Scheme != "http" && uri.Scheme != "mailto")) return;
            try
            {
                Process.Start(new ProcessStartInfo(uri.AbsoluteUri) { UseShellExecute = true });
            }
            catch (System.ComponentModel.Win32Exception)
            {
                MessageBox.Show(this, "找不到可打开该链接的应用。", "DivCon", MessageBoxButtons.OK, MessageBoxIcon.Information);
            }
        }

        private async void HandleMessage(object sender, CoreWebView2WebMessageReceivedEventArgs args)
        {
            if (!IsStudyPage(Parse(args.Source)) || saving) return;
            saving = true;
            string result = "error";
            try
            {
                var request = json.Deserialize<SaveRequest>(args.WebMessageAsJson);
                if (IsValidSave(request))
                {
                    var extension = Path.GetExtension(request.name);
                    using (var picker = new SaveFileDialog())
                    {
                        picker.Title = "保存 DivCon 文件";
                        picker.FileName = request.name;
                        picker.Filter = extension == ".json" ? "JSON (*.json)|*.json" : "Markdown (*.md)|*.md";
                        picker.DefaultExt = extension.TrimStart('.');
                        picker.AddExtension = true;
                        picker.OverwritePrompt = true;
                        if (picker.ShowDialog(this) == DialogResult.OK)
                        {
                            string target = picker.FileName;
                            await Task.Run(() => WriteFile(target, request.content));
                            result = "saved";
                        }
                        else result = "cancelled";
                    }
                }
            }
            catch (Exception)
            {
                // The web app keeps the user's data and reports a failed export.
            }
            finally
            {
                saving = false;
            }
            if (!IsDisposed && web.CoreWebView2 != null)
            {
                await web.CoreWebView2.ExecuteScriptAsync("window.dispatchEvent(new CustomEvent('divcon-save-result',{detail:'" + result + "'}))");
            }
        }

        private static bool IsValidSave(SaveRequest request)
        {
            if (request == null || request.action != "save" || String.IsNullOrWhiteSpace(request.name)
                || request.name.Length > 180 || request.name.IndexOfAny(Path.GetInvalidFileNameChars()) != -1
                || request.content == null || request.content.Length > 8000000) return false;
            string extension = Path.GetExtension(request.name);
            return extension == ".json" || extension == ".md";
        }

        private static void WriteFile(string target, string content)
        {
            string temporary = Path.Combine(Path.GetDirectoryName(target), ".divcon-" + Guid.NewGuid().ToString("N") + ".tmp");
            try
            {
                File.WriteAllText(temporary, content, new UTF8Encoding(false));
                if (File.Exists(target)) File.Replace(temporary, target, null);
                else File.Move(temporary, target);
            }
            finally
            {
                if (File.Exists(temporary)) File.Delete(temporary);
            }
        }

        public sealed class SaveRequest
        {
            public string action { get; set; }
            public string name { get; set; }
            public string content { get; set; }
        }
    }
}
