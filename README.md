# Ghat Run

A 3D racing game that runs in the browser. Four luxury supercars, four roads, and a glass of chai for a boost.

**Play: https://sheshant.github.io/ghat-run/** (on a phone, hold it sideways)

![Monsoon Ghat](roads/ghat.webp)

This is an early version. You race three computer drivers; racing friends online is not built yet, and the room code is only an example.

## Roads

| Road | One lap | What it's like |
|---|---|---|
| Monsoon Ghat | 3.1 km | Wet hairpins and waterfalls |
| Tea Gardens | 2.8 km | Fast sweeping bends, good grip |
| White Desert | 4.2 km | Long, flat-out stretches of salt |
| High Pass | 3.6 km | Snowy hairpins, very little grip |

## Controls

| | Keyboard | Touch |
|---|---|---|
| Steer | Left and right arrows, or A and D | Arrow buttons |
| Brake | Down arrow or S | Brake pedal |
| Boost | Space, up arrow or W | Glass of chai |
| Horn | H | Brass horn |
| Pause | Esc or P | Pause button |

The car speeds up by itself. Passing the chai stall refills your boost.

## Run it on your computer

There is nothing to build. Serve the folder and open http://localhost:8000:

```
python3 -m http.server 8000
```

It uses [Three.js](https://threejs.org) 0.188 from a CDN, so you need to be online.

- `app.js`: screens, driving and the race
- `world.js`, `props.js`: the four roads and their scenery
- `supercar.js`, `garage.js`: the cars and the garage
- `sound.js`: engine, weather and horns, all made in code
- `tools/`: pages and a script that made the buttons, pictures and car files

## Credits

- **Cars:** reshaped from [Car Concept](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept) by Eric Chadwick (Darmstadt Graphics Group), based on a model by [Unity Fan](https://sketchfab.com/unityfan777), under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Logos removed; body, paint, lights, wings and doors changed.
- **Road, rock, ground and bark photos:** [Poly Haven](https://polyhaven.com), CC0.
- **Fonts:** Modak and Khand, from Google Fonts.
- **3D engine:** Three.js, MIT licence.

The car names and designs are made up and are not linked to any real car maker.
