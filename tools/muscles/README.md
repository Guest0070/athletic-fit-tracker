Builds muscle.gz. Clone https://github.com/Kevin-Mattheus-Moerman/BodyParts3D into bp/ here, then:
pip install numpy scipy fast-simplification
python3 build.py && python3 export.py && gzip -9 -c muscle.bin > ../../muscle.gz
