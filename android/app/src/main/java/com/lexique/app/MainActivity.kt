package com.lexique.app

import android.annotation.SuppressLint
import android.app.Activity
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.webkit.CookieManager
import android.webkit.SafeBrowsingResponse
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.webkit.WebChromeClient
import android.widget.FrameLayout

class MainActivity : Activity() {
    private lateinit var webView: WebView

    companion object {
        private const val START_URL =
            "https://lorrainesufr0829-pixel.github.io/FRENCH-LEXIQUES/index.html"
        private const val ALLOWED_HOST = "lorrainesufr0829-pixel.github.io"
        private const val ALLOWED_PATH_PREFIX = "/FRENCH-LEXIQUES/"
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = Color.rgb(36, 91, 72)
        window.navigationBarColor = Color.rgb(247, 246, 239)

        webView = WebView(this).apply {
            setBackgroundColor(Color.rgb(247, 246, 239))
            settings.apply {
                javaScriptEnabled = true
                domStorageEnabled = true
                databaseEnabled = false
                allowFileAccess = false
                allowContentAccess = false
                allowFileAccessFromFileURLs = false
                allowUniversalAccessFromFileURLs = false
                mixedContentMode = WebSettings.MIXED_CONTENT_NEVER_ALLOW
                javaScriptCanOpenWindowsAutomatically = false
                setSupportMultipleWindows(false)
                loadsImagesAutomatically = true
                if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.O) {
                    safeBrowsingEnabled = true
                }
            }

            CookieManager.getInstance().apply {
                setAcceptCookie(true)
                setAcceptThirdPartyCookies(this@apply, false)
            }

            webViewClient = object : WebViewClient() {
                override fun shouldOverrideUrlLoading(
                    view: WebView,
                    request: WebResourceRequest
                ): Boolean = handleNavigation(request.url)
            }
            webChromeClient = WebChromeClient()
        }

        setContentView(
            webView,
            FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
            )
        )

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState)
        } else {
            webView.loadUrl(START_URL)
        }
    }

    private fun isAllowedLexiqueUrl(uri: Uri): Boolean {
        val path = uri.path ?: return false
        return uri.scheme == "https" &&
            uri.host == ALLOWED_HOST &&
            (path == ALLOWED_PATH_PREFIX.removeSuffix("/") ||
                path.startsWith(ALLOWED_PATH_PREFIX))
    }

    private fun handleNavigation(uri: Uri): Boolean {
        if (isAllowedLexiqueUrl(uri)) return false

        if (uri.scheme == "https" || uri.scheme == "http" ||
            uri.scheme == "mailto" || uri.scheme == "tel") {
            runCatching {
                startActivity(Intent(Intent.ACTION_VIEW, uri))
            }
        }
        return true
    }

    override fun onSaveInstanceState(outState: Bundle) {
        webView.saveState(outState)
        super.onSaveInstanceState(outState)
    }

    @Deprecated("Deprecated in Android API; retained for broad device compatibility")
    override fun onBackPressed() {
        if (::webView.isInitialized && webView.canGoBack()) {
            webView.goBack()
        } else {
            super.onBackPressed()
        }
    }

    override fun onDestroy() {
        if (::webView.isInitialized) {
            webView.apply {
                stopLoading()
                webChromeClient = null
                webViewClient = WebViewClient()
                destroy()
            }
        }
        super.onDestroy()
    }
}
