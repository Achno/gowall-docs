import models from './img/bg2.png';

# Remove Background of an Image (Improvement)

Run `gowall bg` to cut out the foreground. The default model is `u2net` on the CPU. Save to PNG to keep the transparent background.

```bash
gowall bg ~/Pictures/img.png
gowall bg ~/Pictures/img.png --output ~/NewFolder/cutout.png
```

## Available models {#models}

Choose a model with `-m` or `--method`.

| Method | When to use it |
| --- | --- |
| `u2net` (default) | Start here for quick cutouts with simple edges. |
| `birefnet-lite` (New) | Keep more intricate details at a lower resource cost than `bria-rmbg`. |
| `bria-rmbg` | Try this for difficult outlines if you have enough memory. |
| `kmeans` | Separate colors on the CPU without downloading a model. |

```bash
gowall bg img.png -m birefnet-lite
gowall bg img.png -m bria-rmbg
```

<a href={models} target="_blank" rel="noopener noreferrer">
  <img src={models} alt="Background removal with U2Net, BiRefNet Lite and BRIA RMBG. U2Net drops the right side of the cloak, while the other two keep it." loading="lazy" />
</a>

Select the image to inspect the horn and the right edge of the cloak. In this example, `birefnet-lite` keeps most of the cloak and `bria-rmbg` leaves the cleanest edge.

## NVIDIA GPU support (New) {#gpu}

Use `-d cuda` or `--device cuda` with any of the three ONNX models.

For one image, the CPU (`--device cpu`, the default) can be faster because loading the model into GPU memory takes time. With `--dir` or `--batch`, gowall loads the model once and reuses it for every image in the same run. That’s why processing the rest of the batch on the GPU can be incredibly fast.

```bash
gowall bg img.png -m birefnet-lite -d cuda
gowall bg --dir ~/Pictures/Dir -m bria-rmbg --device cuda --output ~/Cutouts
```

You need **64-bit x86 Linux or Windows**, an NVIDIA GPU with a driver that supports CUDA 13, and separate installations of CUDA 13 and cuDNN 9.

## Model downloads and startup {#setup}

Gowall now loads models about 40% faster by opening each model once. It uses ONNX Runtime 1.32.0 and prompts before downloading missing models or runtime updates to `~/.u2net`.

When [piping images](../unix_pipe.md), gowall cannot prompt for downloads. Install the model interactively first or use `--yes` to allow the download.

```bash
cat img.png | gowall bg - -m birefnet-lite --yes --output cutout.png
```

To reuse existing files or supply your own ONNX Runtime on NixOS, set the folders in [config.yml](../configYML.md).

```yaml title="~/.config/gowall/config.yml"
OnnxRuntimeFolderPath: "~/.mycustomfolder"
OnnxModelFolderPath: "~/.mycustomfolder"
```

## Background color

Use `--bg-color` to fill the background with a solid color. The default is `transparent`.

```bash
gowall bg img.png --bg-color "#ffffff"
```

## Batch and directory conversion

```bash
gowall bg --batch img.png,img2.png -m birefnet-lite --output ~/Cutouts
gowall bg --dir ~/Pictures/Dir --output ~/Cutouts
```

## K-means options

The following flags only affect `kmeans`. This example shows how it separates colors.

![Background removal using k-means](./img/bg.png)

```bash
gowall bg ~/Pictures/img.png -m kmeans 
```

`-c` sets the convergence threshold (default 0.001).<br />
`-i` is the iterations flag (default 100). Increasing this value will make the removal take longer but might rarely do a better bg removal.  
`-r` is the goroutines flag (default 4). Increasing it will increase speed and utilize your CPU more.  
`-s` is the sample rate flag (default 0.5). By inc/decr this value you can influence the speed and quality background removal.

You can combine them together to control the parameters of the background removal.
```bash
gowall bg ~/Pictures/img.png -m kmeans -r 10 -s 0.8
```