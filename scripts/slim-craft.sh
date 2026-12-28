#!/bin/sh
# NASA's models of the other spacecraft, slimmed for the web into public/space/.
#
# Source: github.com/nasa/NASA-3D-Resources, folder "3D Models" (free and without copyright; no NASA logo on any of
# any of them). Draco is unpacked and Meshopt used instead, which three's GLTFLoader reads with no decoder files.
#
#   sh scripts/slim-craft.sh "path/to/NASA-3D-Resources/3D Models"
set -e
for pair in "hubble=Hubble Space Telescope (A)" "webb=James Webb Space Telescope (B)" "juno=Juno (A)" "voyager=Voyager Probe (A)" "cassini=Cassini-Huygens (A)" \
  "apollo11=Apollo Lunar Module" "mro=Mars Reconnaissance Orbiter (MRO) (A)" "parker=Parker Solar Probe"; do
  name=${pair%%=*}
  source=${pair#*=}
  npx --yes @gltf-transform/cli@4.5 optimize "$1/$source/$source.glb" "public/space/$name.glb" \
    --compress meshopt --texture-compress webp --texture-size 512 --simplify false
done
