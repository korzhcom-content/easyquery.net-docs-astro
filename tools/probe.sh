#!/usr/bin/env bash
# Throwaway probe (plan 2026-12-05-docs-korzh-com, step 1.1): can a Netlify build run docfx?
# Publishes its own report as probe/report.txt. Delete with the branch.
set +e
mkdir -p probe
exec > >(tee probe/report.txt) 2>&1
T0=$(date +%s)
echo "== system"; uname -a; head -3 /etc/os-release; echo "HOME=$HOME"; nproc; free -m | head -2
echo "== tools"
for t in unzip tar bsdtar curl node npm dotnet; do printf '%s: ' "$t"; command -v "$t" || echo MISSING; done
tar --version | head -1
echo "== preinstalled dotnet"
dotnet --info 2>&1 | head -25
if dotnet --list-sdks 2>/dev/null | grep -qE '^(8|9|10)\.'; then
  echo "PREINSTALLED SDK usable"
else
  echo "== installing SDK 10 with dotnet-install.sh"
  T1=$(date +%s)
  curl -sSL https://dot.net/v1/dotnet-install.sh | bash -s -- --channel 10.0 --install-dir "$HOME/.dotnet"
  export PATH="$HOME/.dotnet:$PATH" DOTNET_ROOT="$HOME/.dotnet"
  echo "SDK install took $(( $(date +%s) - T1 ))s"
fi
export DOTNET_CLI_TELEMETRY_OPTOUT=1 DOTNET_NOLOGO=1
dotnet --list-sdks

echo "== docfx 2.82.0"
W=$(mktemp -d); T2=$(date +%s)
( cd "$W" && dotnet new tool-manifest >/dev/null && dotnet tool install docfx --version 2.82.0 )
echo "docfx install took $(( $(date +%s) - T2 ))s"

echo "== packages"
T3=$(date +%s)
mkdir -p "$W/bin" "$W/x"
node -e '
const a=require("./tools/apiref/apiref.json");
for (const f of Object.values(a.families)) for (const p of f.packages) console.log(p+" "+f.version);
' | while read -r id ver; do
  lid=$(echo "$id" | tr 'A-Z' 'a-z')
  curl -sSfL -o "$W/x/$lid.nupkg" "https://api.nuget.org/v3-flatcontainer/$lid/$ver/$lid.$ver.nupkg" || { echo "DOWNLOAD FAILED $id"; continue; }
  mkdir -p "$W/x/$lid"
  unzip -q -o "$W/x/$lid.nupkg" 'lib/*' -d "$W/x/$lid" 2>/dev/null
  if [ -d "$W/x/$lid/lib/netstandard2.0" ]; then tfm=netstandard2.0
  elif [ -d "$W/x/$lid/lib/net461" ]; then tfm=net461
  else echo "NO TFM $id: $(ls "$W/x/$lid/lib" | tr '\n' ' ')"; continue; fi
  cp "$W/x/$lid/lib/$tfm/"*.dll "$W/x/$lid/lib/$tfm/"*.xml "$W/bin/" 2>/dev/null
  echo "$id $ver -> $tfm"
done
ls "$W/bin" | wc -l
echo "packages took $(( $(date +%s) - T3 ))s"

cat > "$W/docfx.json" <<'EOF'
{
  "metadata": [{ "src": [{ "src": "bin", "files": ["*.dll"] }], "dest": "api" }],
  "build": {
    "content": [{ "files": ["api/*.yml", "index.md", "toc.yml"] }],
    "template": ["default", "modern"],
    "output": "_site",
    "xref": ["https://learn.microsoft.com/en-us/dotnet/.xrefmap.json"],
    "globalMetadata": { "_appTitle": "EasyQuery.NET API (probe)", "_enableSearch": true }
  }
}
EOF
printf -- '- name: API\n  href: api/\n' > "$W/toc.yml"
printf '# EasyQuery.NET API (Netlify probe)\n' > "$W/index.md"

echo "== docfx run"
T4=$(date +%s)
( cd "$W" && dotnet tool run docfx docfx.json > docfx.log 2>&1; echo "docfx exit $?" )
echo "docfx took $(( $(date +%s) - T4 ))s"
grep -cE '\bwarning\b' "$W/docfx.log" | sed 's/^/warning lines: /'
grep -E '\berror\b' "$W/docfx.log" | head -20
tail -5 "$W/docfx.log"
cp "$W/docfx.log" probe/docfx.log
if [ -d "$W/_site" ]; then
  find "$W/_site" -name '*.html' | wc -l | sed 's/^/html pages: /'
  du -sh "$W/_site"
  cp -r "$W/_site" probe/site
fi
echo "TOTAL $(( $(date +%s) - T0 ))s"
exit 0
