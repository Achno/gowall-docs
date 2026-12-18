---
sidebar_position: 1
---

import themeModes from './img/theme-modes.png';

# Convert Wallpaper's Theme (Improvement)

### ➤ `Single conversion`

Convert any image to your favourite color scheme. Do `gowall list` for a list of available themes.  
The folders with `--output` are automatically created for your convenience if they don't exist.

  ```bash
gowall convert path/to/img.png -t <theme-name> # gets saved to `Pictures/gowall`(can be changed)
gowall convert path/to/img.png -t catppuccin --output ~/NewFolder/newName.jpg
gowall convert path/to/img.png -t catppuccin --output ~/NewFolder #you dont have to specify the name or ext
 ```
 
![Single conversion](./img/catppuccin.png)

Notes 🗒️ :

:::info
- `path/to/img.png` does not have to be an absolute path. You can use a relative path with the `~` ex. `~/Pictures/img.png` 
- `gowall list` shows the 25 built in themes along with any custom theme you created in `~/.config/gowall/config.yml`
- Pass a [JSON theme](../scripts.md#load-a-theme-dynamically-in-the-runtime-via-json-file) to `-t` or [extract one from another image](../more_Image_processing/extractColorPalette.md#save-the-colors-as-a-theme-----json-new).
:::

<br />

### ➤ `Batch conversion`

Processes more than 1 image at a time.

   ```bash
gowall convert --batch img1.png,img2.png -t <theme-name> # saved to the default dir
gowall convert --batch img1.png,img2.png -t <theme-name> --output ~/NewFolder
   ```
⚠️ Do not leave any white spaces between the comma `,`

<br />


### ➤ `Convert a whole Directory`

Use `--dir` to apply the same theme to a folder of images.
   
   ```bash
gowall convert --dir ~/Pictures/Wallpapers -t catppuccin # saved to the default dir 
gowall convert --dir ~/Pictures/Wallpapers -t catppuccin --output ~/NewFolderAutomaticallyCreated
   ```

:::info
Gowall scans the folder and its subdirectories for PNG, JPEG, WebP and AVIF files.
:::

## Modes - Keep the Shading (New) {#modes---keep-the-shading-new}

Use `-m` or `--mode` to control how gowall recolors the image.

- **`shading` (default)** keeps each pixel’s lightness, so shadows and highlights survive the color change.
- **`palette`** changes both color and lightness to match the theme. Use it for the softer look of v0.2.4.
- **`mono`** uses shades of a single hex color. Pass `-c` or `--color` and omit `--theme` and `--replace`.

```bash
gowall convert img.png -t catppuccin
gowall convert img.png -t catppuccin -m palette
gowall convert img.png -m mono -c "#012EA2"
```

<a href={themeModes} target="_blank" rel="noopener noreferrer">
  <img src={themeModes} alt="The same wallpaper in palette, shading and mono modes. Shading preserves more contrast in the dark swirls than palette." loading="lazy" />
</a>

Select the image to see the three results at full size.

:::info
With `ColorCorrectionBackend: nn` in your [config](../configYML.md), theme conversion defaults to `palette`. Use `-m shading` to override it.
:::

## Soft Edges & Smooth Gradients (Improvement) {#soft-edges--smooth-gradients-fix}

Partially transparent pixels around icons keep their transparency, so edges stay soft. Smooth gradients also show less banding. In the test gradient, the conversion retained about 2.5× as many distinct colors.

## Color correction backend

![improvements](./img/convertImp-min.png)

The color correction backend introduced in v0.2.0 speeds up conversion and smooths transitions between colors.

### Use the old backend

To use nearest-neighbor color matching, set this option at the same level as `themes` in your config.

```yml title="~/.config/gowall/config.yml"
ColorCorrectionBackend : nn
```
