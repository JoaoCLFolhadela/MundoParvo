#!/bin/sh
# One room of the inside of the station, from model to what the page loads:
#   sh scripts/iss-inside/run.sh PYTHON WORK_DIR ROOM [--draft]
# PYTHON has bpy, numpy, pillow, oidn and tbb. With ROOM `sheets` it paints the faces all rooms share.
# The ground under the Cupola is separate: track.py.
set -e
public=public/space/inside
if [ "$3" = sheets ]; then
  "$1" scripts/iss-inside/atlas.py "$2"
  "$1" scripts/iss-inside/cloth.py "$2"
  "$1" scripts/iss-inside/pack.py sheets "$2" $public
  exit
fi
"$1" scripts/iss-inside/build.py "$3" "$2/$3" $4
LD_LIBRARY_PATH="$("$1" -c 'import sys; print(sys.prefix + "/lib")')" "$1" scripts/iss-inside/pack.py "$3" "$2/$3" $public
npx --yes @gltf-transform/cli@4.5 weld "$2/$3/room.glb" "$2/$3/weld.glb"
npx --yes @gltf-transform/cli@4.5 meshopt "$2/$3/weld.glb" "$public/$3.glb" --level medium
ls -l $public | grep "$3"
