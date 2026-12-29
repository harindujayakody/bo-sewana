package com.infiax.wallpaper

import android.app.WallpaperManager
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
  }
}
