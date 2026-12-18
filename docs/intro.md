---
slug: /
sidebar_position: 1
---

# Introduction 

## What is gowall?

Gowall is a CLI and started as a way to convert images ( specifically wallpapers ) to your favourite color scheme ex. catppuccin,everforest,solarized ...  Since then, Gowall has evolved significantly, and I’ve transformed it into a versatile Swiss Army knife for a variety of cool image processing tasks and i'm trying to make it the one image processing tool to rule them all.



## Gowall's Features explained quickly

- [Convert wallpapers to built-in or custom themes](./conversions/convertToTheme.md#modes---keep-the-shading-new)
- [Recolor an image in shades of one color](./conversions/convertToTheme.md#modes---keep-the-shading-new)
- [Upscale images with AI](./imageUpscaling.md)
- [Compress images](./compression.md)
- [Extract text from images and PDFs with OCR](./ocr/introduction.md)
- [Generate gradients, blend colors and create color palettes](/category/color-utilities)
- [Use Unix pipes and redirection](./unix_pipe.md)
- [Recolor SVG and ICO icons](./conversions/convertIconTheme.md)
- [Turn images and animated GIFs into ASCII art](./conversions/ascii.md)
- [Turn images into pixel art](./conversions/imgToPixel.md)
- [Replace a specific color](./conversions/replaceColor.md)
- [Create animated GIFs](./more_Image_processing/gif.md)
- [Stack images horizontally, vertically or in a grid](./more_Image_processing/stack.md)
- [Extract color palettes and export JSON themes](./more_Image_processing/extractColorPalette.md)
- [Convert image formats](./conversions/format.md)
- [Invert colors](./conversions/invert.md)
- [Resize images](./more_Image_processing/resize.md)
- [Compare images with a slider or side by side](./more_Image_processing/compare.md)
- [Crop images interactively](./more_Image_processing/crop.md)
- [Erase objects with inpainting](./more_Image_processing/inpaint.md)
- [Draw borders, grids and rounded corners](./more_Image_processing/draw.md)
- [Remove backgrounds on the CPU or GPU](./more_Image_processing/removeBackground.md)
- [Mirror, flip, adjust brightness, apply grayscale or tilt images in 3D](/category/effects)
- [Upload images to Freeimage.host or ImgBB](./upload.md)
- [Get daily wallpapers from Wallhaven](./dailyWallpaper.md)
- [Process batches and directories](./global_flags.md)
- [Preview images and GIFs in the terminal](#image-preview)
- [Set up shell completions](#shell-completions)

## Image preview

![all of the different ways to use terminal image preview](../static/img/terminal.png)

Gowall  supports  `image preview`  by printing the image on the following terminals, or opening your default image viewing app.

<details>
  <summary><strong>Kitty</strong></summary>

 ➤ Image previewing on Kitty works out of the box 0 dependencies.  

 ➤ You can always install & use `chafa` if you like for a small increase in speed but worse resizing.  
   Set `ImagePreviewBackend: "chafa"` inside `~/.config/gowall/config.yml`
</details>

<details>
  <summary><strong>Wezterm</strong></summary>

 ➤ Image previewing on Wezterm works out of the box 0 dependencies, just make sure that your `.wezterm.lua` has these settings:

 ```lua
 local wezterm = require 'wezterm'

local config = wezterm.config_builder()

config = {
  enable_kitty_keyboard = true,
  enable_kitty_graphics = true,  
}

return config
 ```

 ➤ You can always install & use `chafa` if you like for a small increase in speed but worse resizing.  
   Set `ImagePreviewBackend: "chafa"` inside `~/.config/gowall/config.yml`
</details>

<details>
  <summary><strong>Ghostty & Konsole</strong></summary>

 ➤ Your first option is to have `kitty` installed alongside Ghostty/(Konsole). Then it will work out of the box.

 ➤ Your second option **(0 dependencies)** is to just set `InlineImagePreview: true` since gowall supports the kitty protocol directly.

 ➤ Your third option is to install & use `chafa` by setting `ImagePreviewBackend: "chafa"` inside `~/.config/gowall/config.yml`
 
</details>


<details>
  <summary><strong>Terminals that don't support images (Alacritty) or those who use the Sixel Protocol</strong></summary>

 ➤ If your terminal only supports `Sixel` your only option is to install & use `chafa` by setting `ImagePreviewBackend: "chafa"` inside `~/.config/gowall/config.yml`

 ➤ If the terminal does not support images in any way like a certain someone (**Alacritty**) you have 2 options :
  - Use `chafa` and get a very decent ASCII representation in the terminal. 
  - Don't do anything and just let gowall open your `default image previewer on any operating system`. (See the image on the bottom right)
 
</details>

`Image preview` is `ON` by default. You can disable it by adding the following inside your `~/.config/gowall/config.yml` 

   ```yaml title="~/.config/gowall/config.yml"
   EnableImagePreviewing: false
   ```

## Shell completions

### What are completions?

Type `gowall` followed by a space and press Tab to see the available commands. Try `gowall convert -m` followed by a space and Tab to complete `shading`, `palette` or `mono`. Run `gowall --help` for the full list.

### How do I add shell completions?

Shell completions are available for `zsh` `bash` `fish` `powershell`. Lets see how to add `zsh` shell completions, all the other can be added the same way.

Generate the completion and save it as `_gowall`
```bash
gowall completion zsh > ~/_gowall
```
Add the following  to your `.zshrc` to make sure zsh can use shell completions
```bash title=".zshrc"
fpath=(~/ $fpath)

autoload -Uz compinit
compinit
```

Lastly source your `.zshrc`
```bash
source ~/.zshrc
```

