{
  inputs = {
    nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs =
    inputs:
    inputs.flake-utils.lib.eachDefaultSystem (
      system:
      let
        pkgs = import inputs.nixpkgs { inherit system; };
      in
      {
        devShell = pkgs.mkShell {
          buildInputs = [ pkgs.bun ];

          shellHook = ''
            echo "Installing @antfu/ni"
            bun i -g @antfu/ni
            export PATH="$XDG_CACHE_HOME/.bun/bin:$PATH"
          '';
        };
      }
    );
}

