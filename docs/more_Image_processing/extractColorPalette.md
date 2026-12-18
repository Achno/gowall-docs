---
sidebar_position: 1
---

# Extract a Color Palette (Improvement)

So you want to know the dominant colors of an image? extract them with : 

    ```bash
    gowall extract /path/to/img.png -c 6
    ``` 

The `-c` flag is the `colors` flag it specifies how many hex color codes to return ( i recommend 6-16).
The above will print the color codes to the terminal. In order for you to view all the colors of the hex codes at once you can use the `-p` flag.

    ```bash
    gowall extract /path/to/img.png -pc 6
    ```
That will open a hex color previewer in your `default web browser`, simply copy the hex colors from the terminal over there.


:::tip
If your image consists of lets say 1 color (blue) and you try to extract more colors with  `gowall extract /path/to/img.png -c 3`,
then it will return the 1 true color (blue) and produce another 2 shades of blue.
:::

## Examples

![extract example](./img/exctract.png)

### ➤  `Batch conversion`

```bash
gowall extract --batch img1.png,img2.png -c 6
```

### ➤  `Directory conversion`

```bash
gowall extract --dir ~/Pictures/walls -c 6
```

## Save the Colors as a Theme - `--json` (New) {#save-the-colors-as-a-theme-----json-new}

Save a palette with `--json`, then pass the file to [`gowall convert --theme`](../conversions/convertToTheme.md#modes---keep-the-shading-new).

```bash
gowall extract wall.png -c 5 --json --output ~/themes/wall.json
gowall extract wall.png -c 5 --json --output -            # prints the json to the terminal (stdout)
gowall extract --batch a.png,b.png --json --output ~/themes
gowall extract --dir ~/walls --json --output ~/themes

gowall convert other.png --theme ~/themes/wall.json
```

```bash
$ gowall extract catppuccin.png -c 5 --json
::: Colors saved in ~/Pictures/gowall/catppuccin.json :::

{
    "name": "catppuccin",
    "colors": [
        "#0F0F17",
        "#242032",
        "#67445A",
        "#785E86",
        "#E18FA3"
    ]
}
```

- With `--batch`/`--dir` each image gets its own file, named after the image (`a.json`, `b.json`).
- Without `--json` nothing changes, gowall prints the hex codes.

Use `--output -` for one image at a time. For `--dir` or `--batch`, choose an output folder instead.
