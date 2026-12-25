(() => {
  const VIEW_LABELS = {
    grid: 'Grid View (Ctrl+1)',
    list: 'Compact List (Ctrl+2)',
    details: 'Details Table (Ctrl+3)',
    columns: 'Miller Columns (Ctrl+4)',
    tree: 'Tree Hierarchy (Ctrl+5)',
  };

  const DISTROS = {
    arch: {
      label: tr('Arch Linux prerequisites + build & pacman install'),
      code: `sudo pacman -S --needed webkit2gtk-4.1 base-devel curl wget file openssl appmenu-gtk-module libappindicator-gtk3 librsvg nodejs npm rustup
git clone https://github.com/danny19862025/easy-file.git
cd easy-file
npm install
npx tauri build --no-bundle
cd packaging/arch && makepkg -si`,
    },
    ubuntu: {
      label: tr('Ubuntu / Debian prerequisites + user-local install'),
      code: `sudo apt update
sudo apt install -y libwebkit2gtk-4.1-dev build-essential curl wget file libxdo-dev libssl-dev libayatana-appindicator3-dev librsvg2-dev nodejs npm
git clone https://github.com/danny19862025/easy-file.git
cd easy-file
npm install
npx tauri build --no-bundle
./packaging/install.sh`,
    },
    fedora: {
      label: tr('Fedora prerequisites + user-local install'),
      code: `sudo dnf install -y webkit2gtk4.1-devel openssl-devel curl wget file libappindicator-gtk3-devel librsvg2-devel nodejs npm
sudo dnf group install "C Development Tools and Libraries"
git clone https://github.com/danny19862025/easy-file.git
cd easy-file
npm install
npx tauri build --no-bundle
./packaging/install.sh`,
    },
    gentoo: {
      label: tr('Gentoo prerequisites + user-local install'),
      code: `sudo emerge --ask --noreplace net-libs/webkit-gtk:4.1 dev-libs/libayatana-appindicator gnome-base/librsvg x11-misc/xdotool dev-libs/openssl virtual/pkgconfig dev-vcs/git net-misc/curl net-misc/wget net-libs/nodejs dev-lang/rust-bin
git clone https://github.com/danny19862025/easy-file.git
cd easy-file
npm install
npx tauri build --no-bundle
./packaging/install.sh`,
    },
  };

  document.querySelectorAll('.theme-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.body.dataset.theme = btn.dataset.theme;
      document.querySelectorAll('.theme-pill').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  const winMain = document.getElementById('win-main');
  const viewLabel = document.getElementById('view-label');
  document.querySelectorAll('.view-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const v = btn.dataset.view;
      winMain.dataset.view = v;
      viewLabel.textContent = VIEW_LABELS[v] || v;
      document.querySelectorAll('.view-btn').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  let activeDistro = 'arch';
  const distroLabel = document.getElementById('distro-label');
  const installCode = document.getElementById('install-code');
  document.querySelectorAll('.distro-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      activeDistro = tab.dataset.distro;
      const d = DISTROS[activeDistro];
      distroLabel.textContent = d.label;
      installCode.textContent = d.code;
      document.querySelectorAll('.distro-tab').forEach((t) => t.classList.toggle('active', t === tab));
    });
  });

  const copyBtn = document.getElementById('install-copy-btn');
  copyBtn?.addEventListener('click', () => {
    navigator.clipboard?.writeText(DISTROS[activeDistro].code).catch(() => {});
    copyBtn.textContent = tr('Copied!');
    setTimeout(() => { copyBtn.textContent = tr('Copy'); }, 1600);
  });
})();
