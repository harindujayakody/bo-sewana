package com.infiax.wallpaper

import android.app.WallpaperManager
import android.content.ClipData
import android.content.Intent
import android.net.Uri
import expo.modules.kotlin.exception.CodedException
import expo.modules.kotlin.exception.Exceptions
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

class WallpaperModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("Wallpaper")

    AsyncFunction("set") { uri: String, screen: String ->
      val context = appContext.reactContext ?: throw Exceptions.ReactContextLost()
      val manager = WallpaperManager.getInstance(context)
      if (!manager.isWallpaperSupported || !manager.isSetWallpaperAllowed) {
        throw CodedException("This phone does not allow wallpapers to be changed")
      }
      val which = if (screen == "lock") WallpaperManager.FLAG_LOCK else WallpaperManager.FLAG_SYSTEM
      val stream = context.contentResolver.openInputStream(Uri.parse(uri))
        ?: throw CodedException("Could not open the wallpaper")
      stream.use { manager.setStream(it, null, true, which) }
      Unit
    }

    // React Native's own Share cannot send a picture on Android.
    Function("shareImage") { uri: String, text: String ->
      val activity = appContext.currentActivity ?: throw Exceptions.MissingActivity()
      val picture = Uri.parse(uri)
      val send = Intent(Intent.ACTION_SEND).apply {
        type = "image/jpeg"
        putExtra(Intent.EXTRA_STREAM, picture)
        putExtra(Intent.EXTRA_TEXT, text)
        clipData = ClipData.newRawUri(null, picture)
        addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
      }
      activity.startActivity(Intent.createChooser(send, null))
      Unit
    }
  }
}
