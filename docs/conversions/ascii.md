import DemoVideo from '@site/src/components/DemoVideo';

# Image & GIF to ASCII (New)

Turn an image or an animated GIF into ASCII art. Save as `.gif` to keep the animation. Other formats save the first frame.

```bash
gowall ascii img.png
gowall ascii anim.gif
gowall ascii img.png --output ~/NewFolder/ascii.png
```

<DemoVideo name="ascii" label="Animated ASCII at detail 20 in black and color modes" width={960} height={540} />

### ➤ **Mode**

Choose a color mode with `-m` or `--mode`.

- `color` (default) keeps the colors of the image.
- `white` draws white characters on a dark background.
- `black` draws black characters on a light background.

```bash
gowall ascii img.png -m white
```

### ➤ **Detail**

Use `-d` with a value from `0` to `100` (default `50`). A higher value gives more and smaller characters.

```bash
gowall ascii img.png -d 80
```

### ➤ **Background Color**

Use `-b` or `--bg` to set the background color. Quote hex values so the shell passes the `#` through.

```bash
gowall ascii img.png -b "#1e1e2e"
```

### ➤ **Make a Wallpaper**

By default, gowall keeps the input dimensions and enlarges images narrower than 720 pixels to that width. Use `-s` or `--size` to choose an exact canvas size.

```bash
gowall ascii phoenix.gif -s 1920x1080 --scale fit -m black -d 20 -b "#ffffff"
gowall ascii moltres.gif -s 1920x1080 --scale fit -m color -d 20 -b "#121212"
```

Use `--scale fit` with `--size` to center the full image and fill any extra space with the background color. This is the default and currently the only scale option.

### ➤ **Batch and directory conversion**

Use `--batch` to include animated GIFs explicitly. Directory scans pick up PNG, JPEG, WebP and AVIF files.

```bash
gowall ascii --batch img1.png,img2.gif -m white
gowall ascii --dir ~/Pictures/Dir --output ~/NewFolder
```
