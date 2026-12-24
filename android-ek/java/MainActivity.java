package tv.dukkan.mythboundfighters;

import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.WindowManager;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

/** Oyun tam ekran çalışır: üst ve alt çubuklar gizlenir, kenardan kaydırınca kısa süre görünür. */
public class MainActivity extends BridgeActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        getWindow().setBackgroundDrawable(new ColorDrawable(Color.parseColor("#140C26")));
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        if (Build.VERSION.SDK_INT >= 28) {
            WindowManager.LayoutParams p = getWindow().getAttributes();
            p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(p);
        }
        // Kamera çentiğinin yanında kalan şerit beyaz değil, oyunun koyu rengi olsun
        if (getBridge() != null && getBridge().getWebView() != null && getBridge().getWebView().getParent() instanceof View) {
            ((View) getBridge().getWebView().getParent()).setBackgroundColor(Color.parseColor("#140C26"));
        }
        tamEkran();
    }

    @Override
    public void onWindowFocusChanged(boolean odak) {
        super.onWindowFocusChanged(odak);
        if (odak) tamEkran();
    }

    private void tamEkran() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat k = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        k.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        k.hide(WindowInsetsCompat.Type.systemBars());
    }
}
