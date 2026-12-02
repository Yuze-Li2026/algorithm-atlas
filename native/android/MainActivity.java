package io.github.yuzeli2026.divcon;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Collections;
import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public final class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private static final String HOME = "https://" + HOST + "/index.html";
    private static final int OPEN_FILE = 10;
    private static final int SAVE_FILE = 11;
    private static final Map<String, String> CONTENT_TYPES = new HashMap<>();
    static {
        CONTENT_TYPES.put("index.html", "text/html");
        CONTENT_TYPES.put("styles.css", "text/css");
        for (String name : new String[] {"marked", "data", "tree", "app", "pwa"}) {
            CONTENT_TYPES.put(name + ".js", "text/javascript");
        }
        CONTENT_TYPES.put("icon.svg", "image/svg+xml");
        for (String name : new String[] {"icon-192", "icon-512", "icon-maskable-512", "learning-tree"}) {
            CONTENT_TYPES.put(name + ".png", "image/png");
        }
        CONTENT_TYPES.put("manifest.webmanifest", "application/manifest+json");
    }

    private final ExecutorService fileWriter = Executors.newSingleThreadExecutor();
    private WebView web;
    private ValueCallback<Uri[]> openCallback;
    private String saveContent;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(246, 247, 252));
        setContentView(root);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((view, windowInsets) -> {
                Insets bars = windowInsets.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout());
                Insets keyboard = windowInsets.getInsets(WindowInsets.Type.ime());
                view.setPadding(bars.left, bars.top, bars.right, Math.max(bars.bottom, keyboard.bottom));
                return WindowInsets.CONSUMED;
            });
        }
        getWindow().getDecorView().setSystemUiVisibility(
            View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        web = new WebView(this);
        root.addView(web, new FrameLayout.LayoutParams(-1, -1));
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        web.addJavascriptInterface(new FileBridge(), "DivConAndroid");
        if ((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0) {
            WebView.setWebContentsDebuggingEnabled(true);
        }
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String path = uri.getEncodedPath();
                String name = path == null || path.length() < 2 ? "" : path.substring(1);
                String mime = CONTENT_TYPES.get(name);
                if (trusted(uri) && "GET".equals(request.getMethod()) && mime != null) {
                    try {
                        return new WebResourceResponse(mime, mime.equals("image/png") ? null : "UTF-8", getAssets().open(name));
                    } catch (IOException error) {
                        return rejected(404, "Not Found");
                    }
                }
                if ("content".equals(uri.getScheme()) && !request.isForMainFrame()) return null;
                return rejected(403, "Forbidden");
            }

            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (trusted(uri) && "/index.html".equals(uri.getPath())) return false;
                if (request.isForMainFrame() && request.hasGesture()) openExternal(uri);
                return true;
            }
        });
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (openCallback != null) openCallback.onReceiveValue(null);
                openCallback = callback;
                Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT).setType("*/*");
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                try {
                    startActivityForResult(intent, OPEN_FILE);
                } catch (ActivityNotFoundException error) {
                    finishOpen(null);
                    Toast.makeText(MainActivity.this, "找不到系统文件选择器。", Toast.LENGTH_SHORT).show();
                }
                return true;
            }
        });
        if (state == null || web.restoreState(state) == null) web.loadUrl(HOME);
    }

    private static boolean trusted(Uri uri) {
        return "https".equals(uri.getScheme()) && HOST.equals(uri.getHost())
            && uri.getPort() == -1 && uri.getUserInfo() == null;
    }

    private static WebResourceResponse rejected(int status, String reason) {
        return new WebResourceResponse("text/plain", "UTF-8", status, reason, Collections.emptyMap(),
            new ByteArrayInputStream(new byte[0]));
    }

    private void openExternal(Uri uri) {
        String scheme = uri.getScheme();
        if (!"https".equals(scheme) && !"http".equals(scheme) && !"mailto".equals(scheme)) return;
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri).addCategory(Intent.CATEGORY_BROWSABLE));
        } catch (ActivityNotFoundException error) {
            Toast.makeText(this, "找不到可打开链接的应用。", Toast.LENGTH_SHORT).show();
        }
    }

    public final class FileBridge {
        @JavascriptInterface public void saveFile(String name, String type, String content) {
            runOnUiThread(() -> {
                if (saveContent != null || name == null || content == null || content.length() > 8_000_000
                    || !name.matches("[^\\\\/:*?\"<>|\\p{Cntrl}]{1,160}\\.(?:json|md)")) {
                    notifySave("error");
                    return;
                }
                String mime = name.endsWith(".json") ? "application/json" : "text/markdown";
                saveContent = content;
                Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT).setType(mime);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.putExtra(Intent.EXTRA_TITLE, name);
                try {
                    startActivityForResult(intent, SAVE_FILE);
                } catch (ActivityNotFoundException error) {
                    saveContent = null;
                    notifySave("error");
                }
            });
        }
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
        if (request == OPEN_FILE) {
            finishOpen(uri != null && "content".equals(uri.getScheme()) ? uri : null);
        } else if (request == SAVE_FILE) {
            String content = saveContent;
            saveContent = null;
            if (uri == null || !"content".equals(uri.getScheme()) || content == null) {
                notifySave(uri == null ? "cancelled" : "error");
                return;
            }
            fileWriter.execute(() -> {
                try (OutputStream stream = getContentResolver().openOutputStream(uri, "wt")) {
                    if (stream == null) throw new IOException("Output stream unavailable");
                    stream.write(content.getBytes(StandardCharsets.UTF_8));
                } catch (IOException | SecurityException error) {
                    runOnUiThread(() -> notifySave("error"));
                    return;
                }
                runOnUiThread(() -> notifySave("saved"));
            });
        }
    }

    private void finishOpen(Uri uri) {
        if (openCallback == null) return;
        openCallback.onReceiveValue(uri == null ? null : new Uri[] {uri});
        openCallback = null;
    }

    private void notifySave(String status) {
        if (!isFinishing() && !isDestroyed()) {
            web.evaluateJavascript("window.dispatchEvent(new CustomEvent('divcon-save-result',{detail:'" + status + "'}))", null);
        }
    }

    @Override public void onBackPressed() {
        web.evaluateJavascript("(function(){var d=document.querySelector('dialog[open]');if(!d)return false;d.close();return true;})()", closed -> {
            if (isFinishing() || "true".equals(closed)) return;
            if (web.canGoBack()) web.goBack();
            else super.onBackPressed();
        });
    }

    @Override protected void onSaveInstanceState(Bundle state) {
        super.onSaveInstanceState(state);
        web.saveState(state);
    }

    @Override protected void onDestroy() {
        finishOpen(null);
        fileWriter.shutdown();
        web.destroy();
        super.onDestroy();
    }
}
