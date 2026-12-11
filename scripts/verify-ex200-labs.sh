#!/usr/bin/env bash
# Read-only spot checks for the sample scenarios. Run on node1 after reboot.
# Not a full exam grader. No changes to system state.
set -u
pass=0; fail=0
check() { local label=$1; shift; if "$@" >/dev/null 2>&1; then printf 'PASS %s\n' "$label"; ((pass+=1)); else printf 'CHECK %s\n' "$label"; ((fail+=1)); fi; }
[[ $EUID -eq 0 ]] || { echo 'Run with sudo on the lab VM, not production.'; exit 2; }
check 'APP_DATA mounted as XFS' bash -c 'findmnt -rn -o FSTYPE /appdata | grep -qx xfs && test "$(blkid -s LABEL -o value /dev/vg_app/lv_data 2>/dev/null)" = APP_DATA'
check 'LV exists' lvs /dev/vg_app/lv_data
check 'APP_DATA fstab entry' bash -c 'findmnt --fstab -rn -o TARGET,FSTYPE | grep -qx "/appdata xfs"'
check 'swap active (check lab device manually)' bash -c 'swapon --noheadings --show=NAME | grep -q .'
check 'SELinux enforcing' bash -c 'test "$(getenforce)" = Enforcing'
check 'httpd enabled' systemctl is-enabled httpd
check 'httpd active' systemctl is-active httpd
check 'HTTP 8282 response' curl -fsS --max-time 5 http://localhost:8282/
check 'Firewall port 8282 permanent (public zone)' firewall-cmd --zone=public --permanent --query-port=8282/tcp
check 'devops group GID 4000' bash -c 'test "$(getent group devops | cut -d: -f3)" = 4000'
check 'alice account' id alice
check 'bob account' id bob
check 'shared mode 3770' bash -c 'test "$(stat -c %a /shared/devops 2>/dev/null)" = 3770'
check 'autofs enabled' systemctl is-enabled autofs
check 'chronyd active' systemctl is-active chronyd
check 'flatpak flathub remote' bash -c 'flatpak remotes --columns=name | grep -qx flathub'
check 'disk-alert.timer enabled' systemctl is-enabled disk-alert.timer
check 'disk-alert.timer active' systemctl is-active disk-alert.timer
check 'persistent journal dir' test -d /var/log/journal
check 'tuned active' systemctl is-active tuned
printf '\nSpot checks: %s pass / %s need review.\n' "$pass" "$fail"
echo 'Manually validate all remaining requirements (sizes, PE, swap device, remote HTTP, user aging, maps, NTP, script output, boot/recovery).'
((fail==0))
