import DemoVideo from '@site/src/components/DemoVideo';

# Crop an Image (New)

Crop an image in your terminal with the mouse.

```bash
gowall crop img.png
```

1. Drag a rectangle over the image.
2. Press `Enter` to save. Press `q` to cancel.

<DemoVideo name="crop" label="Select a rectangle in the terminal and save the cropped image" width={1252} height={739} webm />

### ➤ **Crop without the Mouse**

Use `-r` or `--rect` with `x,y,width,height` in pixels. Measure `x` from the left and `y` from the top of the original image.

```bash
gowall crop img.png -r 100,50,800,600
gowall crop img.png -r 100,50,800,600 --output ~/NewFolder/cropped.png
```

This also works with [stdin/stdout](../unix_pipe.md).

```bash
cat img.png | gowall crop - -r 100,50,800,600 --output ~/cropped.png
```

:::info
The mouse mode needs a terminal that supports the `kitty` image protocol. The `-r` flag works in every terminal.
:::
