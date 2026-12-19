#!/usr/bin/env bash
# VIOLATION: Overwrites source file in place, no ffprobe check, missing yuv420p/faststart
ffmpeg -y -i demo.mp4 -vf "scale=1080:1920" demo.mp4
