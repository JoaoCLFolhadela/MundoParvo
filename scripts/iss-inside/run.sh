#!/bin/sh
# Everything for the inside of the station: sh scripts/iss-inside/run.sh PYTHON WORK_DIR [--draft]
# PYTHON has bpy, numpy, pillow, oidn and tbb. The ground under the Cupola is separate: track.py.
set -e
"$1" scripts/iss-inside/build.py "$2" $3
LD_LIBRARY_PATH="$("$1" -c 'import sys; print(sys.prefix + "/lib")')" "$1" scripts/iss-inside/pack.py "$2" public/space/inside
npx --yes @gltf-transform/cli@4.5 weld "$2/inside.glb" "$2/weld.glb"
npx --yes @gltf-transform/cli@4.5 meshopt "$2/weld.glb" public/space/inside/inside.glb --level medium
ls -l public/space/inside
