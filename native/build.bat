@echo off
rem Build ActionifyRunner.exe with MinGW-w64 (or adapt for MSVC: cl /EHsc /O2 ActionifyRunner.cpp shell32.lib advapi32.lib)
x86_64-w64-mingw32-g++ -O2 -std=c++17 -static -o ActionifyRunner.exe ActionifyRunner.cpp -lshell32 -ladvapi32 -luser32 -lgdi32
