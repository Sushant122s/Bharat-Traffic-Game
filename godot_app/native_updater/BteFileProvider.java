package com.bharattrafficescape.game;

import androidx.core.content.FileProvider;

/** Dedicated FileProvider subclass so we never collide with godot-lib's FileProvider. */
public class BteFileProvider extends FileProvider {
}
