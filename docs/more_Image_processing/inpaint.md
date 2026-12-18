import DemoVideo from '@site/src/components/DemoVideo';

# Erase Areas - Inpaint (New)

Remove watermarks, text or small objects. Gowall erases the area and fills it from the pixels around it.

```bash
gowall inpaint img.png
```

1. Drag rectangles over the areas to erase. You can mark more than 1 area.
2. Press `u` to undo the last rectangle.
3. Press `Enter` to fill the areas. Press `q` to cancel.

<DemoVideo name="inpaint" label="Mark an area to erase and see the surrounding texture fill the selection" width={1252} height={739} webm />

### ➤ **Inpaint without the Mouse**

Pass `-r` or `--rect` with `x,y,width,height` in pixels, measured from the top left. Repeat the flag to erase multiple areas.

```bash
gowall inpaint img.png -r 100,50,300,80
gowall inpaint img.png -r 100,50,300,80 -r 900,700,200,60
```

Use `--rect` with [stdin/stdout](../unix_pipe.md). With `--batch` or `--dir`, gowall applies the same rectangles to every image.

```bash
gowall inpaint --dir ~/Pictures/screenshots -r 0,0,400,60 --output ~/NewFolder
```

### ➤ **Method**

`-m quilt` (default and only method for now). It fills the shading smoothly from the edges, then covers it with texture blocks from the image.

:::tip
Inpaint works best on small areas with simple texture around them (sky, walls, grass). For a detailed background, try several small selections.
:::

:::info
The mouse mode needs a terminal that supports the `kitty` image protocol. The `-r` flag works in every terminal.
:::
