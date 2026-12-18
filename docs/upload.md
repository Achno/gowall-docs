# Upload an Image (New)

Upload an image to Freeimage.host or ImgBB. Gowall prints each successful URL to standard output. For a batch, it uploads one image at a time and reports any failures at the end.

```bash
gowall upload img.png
gowall upload img.png -m imgbb
gowall upload --batch img1.png,img2.png
gowall upload --dir ~/Pictures/walls
```

```
gowall upload ~/Pictures/ice.png -m freeimage
✓ Uploaded ice.png
https://iili.io/oRxhu71.png
```

### ➤ **Available Methods**

Choose the host with `-m` or `--method`.

- `freeimage` (default) uploads to [freeimage.host](https://freeimage.host).
- `imgbb` uploads to [imgbb.com](https://imgbb.com).

### ➤ **API Keys**

Set the API key for the host you use in your environment or in `~/.gowall/.env`.

```env title="~/.gowall/.env"
FREEIMAGE_API_KEY=your-key
IMGBB_API_KEY=your-key
```

- For `freeimage`, copy the shared key from [freeimage.host/api](https://freeimage.host/api).
- For `imgbb`, get a free key from [api.imgbb.com](https://api.imgbb.com).

:::tip
To change the location of the `.env` file, set `EnvFilePath` in the [config.yml](./configYML.md).
:::
