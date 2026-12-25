# Keep JavascriptInterface bridge methods intact for R8/ProGuard release minification
-keepattributes JavascriptInterface
-keepclassmembers class com.bharattrafficescape.game.GameBridge {
    @android.webkit.JavascriptInterface <methods>;
}
-keep class com.bharattrafficescape.game.GameBridge { *; }
-keep class com.bharattrafficescape.game.SaveManager { *; }
-keep class com.bharattrafficescape.game.MonetizationAdapter { *; }
-keep class com.bharattrafficescape.game.UpdateManager { *; }
