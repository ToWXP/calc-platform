// Comenzile care apar în materie. După ele se recunoaște ce e de scris în
// terminal (font mono, buton de copiere) și ce e text obișnuit.
export const COMMANDS = new Set(`
  add-apt-repository apt apt-get at atq atrm awk bash bg blkid break cargo case cat cd certbot chgrp chmod chown
  cmake continue cp crontab curl cut dconf-editor df dhclient dig disown dmesg dnf docker dpkg du e2fsck echo
  egrep env exit export fdisk fg find flatpak for free fsck g++ gcc gdisk gem git gnome-control-center
  gnome-desktop-item-edit go gparted grep grub-mkconfig gunzip gzip head history host htop id if inxi
  iostat ip iptables jobs journalctl kill killall ldconfig ldd less locate ls lsblk lscpu lshw lsmod
  lspci lsusb lvcreate lvextend make mdadm mkdir mkfs mkfs.btrfs mkfs.ext4 mkfs.vfat mkfs.xfs mkswap
  modinfo modprobe more mount mv ncdu netplan netstat nice nmap nmcli nmtui nohup npm nslookup
  nvidia-smi openssl pacman parallel parted passwd pgrep ping pip pkill ps pstree pvcreate pwd python3
  read readonly renice rm rpm rsync scp sed sensors sftp sha256sum snap sort ss ssh ssh-copy-id
  ssh-keygen su sudo swapon systemctl tail tar top touch tr traceroute tune2fs type ufw umask umount
  uniq unset until unzip update-grub useradd userdel usermod VBoxManage vgcreate virsh virt-manager vmstat wc
  wget which while xargs zip adduser apt-mark basename chage debsums diff dirname efibootmgr fail2ban-client
  file findmnt flock getent getfacl getopts gpasswd groupadd gsettings hdparm help ionice ln lsof man mktemp
  namei nc nm nproc readlink realpath resolvectl rmdir setfacl shellcheck smartctl ssh-add stat strace sync
  systemd-analyze systemd-detect-virt tee timeout tmux tracepath trap truncate uname update-initramfs uptime
  valgrind visudo who last xdg-open qemu-system-aarch64 arm-linux-gnueabihf-gcc
`.trim().split(/\s+/))

// Comenzi care sunt și cuvinte obișnuite: în mijlocul unei fraze nu se
// marchează decât dacă urmează o opțiune (top -u), nu și singure.
export const AMBIGUOUS = new Set(['at', 'top', 'find', 'make', 'host', 'id', 'ip', 'for', 'if', 'go', 'more', 'less',
  'type', 'read', 'head', 'tail', 'sort', 'history', 'snap', 'free', 'nice', 'kill', 'which', 'mount', 'env', 'export',
  'bash', 'docker', 'git', 'zip', 'parallel', 'parted', 'sensors', 'jobs', 'echo', 'su', 'gem', 'cargo', 'flatpak', 'readonly', 'touch', 'break', 'continue', 'case', 'while', 'until', 'exit', 'diff',
  'file', 'help', 'last', 'man', 'nc', 'stat', 'sync', 'timeout', 'trap', 'who'])

// Fragmente din mijlocul textului pe care regulile din inline.js nu le-ar
// recunoaște întregi. Se compară literal.
export const PHRASES = [
  'ln -s target link_name', 'cd ~', 'cd -', 'mkdir -p cale/lungă', 'rm -r director', 'less/more fișier',
  "locate 'pattern'", "grep 'text' fișier", 'ls *.txt', 'ls fișier?.c', 'ls [Ff]isier*', 'ls /etc/network/', 'ls /etc/net',
  'gnome-desktop-item-edit ~/Desktop/Aplicatie.desktop', 'snap install', 'flatpak install', 'kill PID', 'sudo !!',
  'umount /dev/sda3', 'pvcreate /dev/sda3', 'vgcreate vg0 /dev/sda3 /dev/sdb', 'lvcreate -L 20G -n lv_home vg0',
  'ssh-keygen -t ed25519', 'ssh-copy-id user@server', 'journalctl -u ssh', 'chmod +x',
  'VBoxManage snapshot VM_name take "Snapname"', 'docker-compose.yml', '2001:0db8:85a3::8a2e:0370:7334/64',
  'command not found', 'comandă &',
]

export const isCommand = text => COMMANDS.has(text.trim().split(/[\s/]/)[0])
