# Vendored browser assets

The site serves these checked-in browser distributions. The root npm build does
not install or build the development projects inside `assets/bower_components`.
Upstream npm development manifests, Gruntfiles, and KaTeX's unrelated development
lockfile have been removed from those directories and the checked-in `_site`
copy. Runtime files and existing licenses are preserved.

| Library | Version | Location / provenance |
| --- | --- | --- |
| Plotly.js | 2.35.3 | Embedded in `MSE593_Files/BandGapvsDensity.html`, from the npm `plotly.js-dist-min@2.35.3` distribution; MIT license in `licenses/plotly-MIT.txt`. |
| KaTeX | 0.10.1 | `assets/bower_components/katex/dist`; existing distribution and `LICENSE` retained. |
| FontFaceObserver | 2.0.13 | `assets/bower_components/fontfaceobserver`; existing browser files and `LICENSE` retained. |
| html5shiv | 3.7.3 | `assets/bower_components/html5shiv/dist`; existing distribution and notices retained. |
| BokehJS | 1.0.3 | Loaded from `https://cdn.pydata.org/bokeh/release/bokeh-1.0.3.min.js` by the serialized ternary-nitride map. |

Plotly was updated from 1.48.3 to address
[GHSA-wjc4-73q6-gv3m](https://github.com/advisories/GHSA-wjc4-73q6-gv3m).
The figure data, layout, configuration, and rendering call are unchanged.
Keeping the library inline preserves the course file's standalone behavior.
The embedded `plotly.min.js` SHA-256 is
`fc84e3cfa55d23d3654c562ea5deb3c274eb6972a6adf66941d1a821e34825e4`;
the npm archive's SHA-512 integrity was verified before extracting it.

When updating a vendored library, use its published distribution, preserve its
license, check current advisories, and test the consuming page. Root `npm audit`
does not scan standalone or embedded JavaScript distributions. Bokeh's library
and its serialized figure format must be upgraded together if a future advisory
requires it.
