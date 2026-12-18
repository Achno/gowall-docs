import DemoVideo from '@site/src/components/DemoVideo';

# Compare 2 Images (New)

Drag the divider with the mouse or use the left and right arrow keys or `h` and `l`. Press `q` to quit.

```bash
gowall compare original.png edited.png
```

<DemoVideo name="compare" label="Drag the divider to compare a wallpaper with its recolored version" width={1259} height={730} webm />

### ➤ **Side by Side**

Use `-s` or `--side` to show both images at once.

```bash
gowall compare original.png edited.png -s
```

### ➤ **No Arguments**

Run `gowall compare` after editing a single file. Gowall remembers the two file paths, so keep both files in place. Batch jobs and pipes leave the previous pair unchanged.

```bash
gowall convert wall.png -t catppuccin
gowall compare # shows wall.png vs the catppuccin result
```

:::info
You need a terminal that supports the `kitty` image protocol (ex. `kitty`, `ghostty`).
:::
