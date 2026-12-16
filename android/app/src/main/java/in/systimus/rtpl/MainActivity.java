package in.systimus.rtpl;

import android.os.Bundle;
import androidx.activity.OnBackPressedCallback;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        // App-local plugins have to be registered before the bridge starts.
        registerPlugin(AppBarsPlugin.class);
        super.onCreate(savedInstanceState);

        // Added after the App plugin's handler, so this one sees Back first.
        OnBackPressedCallback offlineBack = new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (isOfflinePage()) {
                    finish();
                    return;
                }
                // Anywhere else Back goes on to the App plugin and the website, as before.
                setEnabled(false);
                getOnBackPressedDispatcher().onBackPressed();
                setEnabled(true);
            }
        };
        getOnBackPressedDispatcher().addCallback(this, offlineBack);
    }

    /**
     * True on the bundled offline page (server.errorPath). Capacitor gives that page no
     * bridge, so the website's Back handler can't run there; Back closes the app instead.
     */
    private boolean isOfflinePage() {
        if (bridge == null) return false;
        String errorUrl = bridge.getErrorUrl();
        return errorUrl != null && errorUrl.equals(bridge.getWebView().getUrl());
    }
}
