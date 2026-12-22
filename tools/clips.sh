#!/bin/sh
# Optional. Run from the repository root after placing the original stock
# videos as skate.mp4, road.mp4 and rio.mp4 in work/originals.
set -eu
for name in skate road rio
do
    if [ ! -f "work/originals/$name.mp4" ]; then
        echo "Missing work/originals/$name.mp4. See assets/creditos.txt for video sources." >&2
        exit 1
    fi
done
python3 tools/ambience.py
mkdir -p work/clips
trim_clip() {
    ffmpeg -nostdin -v error -threads 3 -y -i "work/originals/$1.mp4" -i "work/audio/$1.wav" \
        -map 0:v -map 1:a \
        -vf "fps=24,scale=540:960:flags=lanczos,setsar=1,eq=saturation=1.19:contrast=1.035:brightness=0.005,tpad=stop_mode=clone:stop_duration=0.45" \
        -t "$2" -map_metadata -1 -metadata title="$1" -vcodec libx264 -threads 3 \
        -preset fast -pix_fmt yuv420p -crf 23 -movflags +faststart -acodec aac \
        -ac 1 -ar 44100 -b:a 64k -write_tmcd 0 "work/clips/$1.mp4"
    ffmpeg -nostdin -v error -threads 2 -y -ss "$3" -i "work/clips/$1.mp4" \
        -frames:v 1 -q:v 2 "work/clips/$1.jpg"
}
trim_clip skate 12 4.31
trim_clip road 10 2.56
trim_clip rio 10 0.4
