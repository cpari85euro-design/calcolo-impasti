package it.impasti.topping;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Insets;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.window.OnBackInvokedDispatcher;

/** Mostra l'app, tutta contenuta in assets. Nessuna pagina esterna viene mai caricata. */
public class MainActivity extends Activity {
    private WebView web;
    private FrameLayout root;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        root = new FrameLayout(this);
        web = new WebView(this);
        web.setBackgroundColor(Color.TRANSPARENT);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowContentAccess(false);
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                return true;
            }
        });
        web.addJavascriptInterface(new Ponte(), "Android");
        root.addView(web);
        setContentView(root);

        // Da Android 15 l'app disegna sotto le barre di sistema: lascio lo spazio per barre, notch e tastiera.
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            // Niente velo bianco dietro i tre tasti: si vede lo sfondo dell'app
            getWindow().setNavigationBarContrastEnforced(false);
            root.setOnApplyWindowInsetsListener((v, in) -> {
                Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::indietro);
        }
        web.loadUrl("file:///android_asset/index.html");
    }

    /** La pagina gestisce prima finestre e schede; se non ha nulla da chiudere, esco. */
    private void indietro() {
        web.evaluateJavascript("window.appBack?appBack():false", r -> {
            if (!"true".equals(r)) finish();
        });
    }

    /** Solo Android 12 e precedenti: da Android 13 vale il callback registrato in onCreate. */
    @Override
    @SuppressLint("GestureBackNavigation")
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        indietro();
    }

    @Override
    protected void onDestroy() {
        root.removeView(web);
        web.destroy();
        super.onDestroy();
    }

    private class Ponte {
        @JavascriptInterface
        public void share(String testo) {
            runOnUiThread(() -> startActivity(Intent.createChooser(
                    new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, testo), null)));
        }

        @JavascriptInterface
        public void copy(String testo) {
            runOnUiThread(() -> getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("list", testo)));
        }

        @JavascriptInterface
        @SuppressWarnings("deprecation")
        public void setDark(boolean scuro) {
            runOnUiThread(() -> {
                int sfondo = Color.parseColor(scuro ? "#14181a" : "#eceeec");
                root.setBackgroundColor(sfondo);
                if (Build.VERSION.SDK_INT < 35) {
                    getWindow().setStatusBarColor(sfondo);
                    getWindow().setNavigationBarColor(sfondo);
                }
                if (Build.VERSION.SDK_INT >= 30) {
                    int chiare = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                    WindowInsetsController c = getWindow().getInsetsController();
                    if (c != null) c.setSystemBarsAppearance(scuro ? 0 : chiare, chiare);
                } else {
                    getWindow().getDecorView().setSystemUiVisibility(scuro ? 0
                            : View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
                }
            });
        }
    }
}
