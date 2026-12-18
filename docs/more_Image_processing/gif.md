# Create a GIF from Images (Improvement)

List the files in playback order, separated by commas without spaces. Gowall now keeps that order even when frames finish processing out of order. Use `--dir` for a folder of images.

```bash
gowall gif --batch first.png,second.png,third.png --output animation.gif
```

By default, the GIF loops forever and displays each frame for two seconds. Creating a GIF from 12 photos took 790 ms in the [performance benchmark](/blog/gowall-performance#gif), down from 9737 ms.

Kitty previews now reuse a single image ID so animations keep playing without filling Kitty’s image cache. To convert an existing GIF to animated text, see [ASCII](../conversions/ascii.md).

![gif](./img/gif.png)


### Delay between Frames

Set the delay in hundredths of a second with `-d`. For example, `-d 100` displays each frame for one second.

```bash
gowall gif --batch first.png,second.png -d 100
```

### Loops of the frames

The `-l` flag is used to specify the number of loops to show the frames of the gif.

1. `l=0` If you want the frames of your gif to show forever (default). 
2. `l=-1` If you only want to show the frames of your gif only once.
3. `l=n` This will show the frames of the gif n+1 times.


```bash
gowall gif --batch first.png,second.png -l -1
```

### Disable Automatic resize of the Images

If you know your images are all the same dimensions, you can gain a decent speed-up by just telling gowall
that your images have the same dimensions and to not automatically resize them. Do that by setting `-r 0` which means turn off resizing

```bash
gowall gif --dir ~/Pictures/vtest -r 0 --output ~/Pictures/gowall/gifs/name.gif
```

If you see a `gif: image block is out of bounds` error though, that means that they aren't the same size 
so remove that `-r 0`.

### ➤  `Directory conversion`

```bash
gowall gif --dir ~/Pictures/Dir
gowall gif --dir ~/Pictures/Dir --output ~/Pictures/gowall/gifs/name.gif
```
