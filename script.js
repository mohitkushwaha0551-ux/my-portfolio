const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
$('#year').textContent = new Date().getFullYear();
$('#menu').addEventListener('click', () => $('#nav').classList.toggle('open'));
$('#lang').addEventListener('change', e => $$('#nav a').forEach(a => {
  const label = a.dataset[e.target.value]; if (label) a.textContent = label;
}));
const data = {
 linux: ['RHEL / Linux administration', 'RHCSA-oriented command reference. Check the man page and practise in a lab VM.', [
 ['pwd','Print the current working directory.'],['ls -lah','List files, including hidden files, with human-readable sizes.'],
 ['cd /var/log','Change to the system log directory.'],['find /etc -name "*.conf"','Find configuration files under /etc.'],
 ['grep -in "error" /var/log/messages','Search a log file for matching lines (log path may vary).'],
 ['tar -czvf backup.tar.gz /etc/example','Create a compressed archive; replace the example path.'],
 ['id username','Display a user identity, UID and group memberships.'],['useradd learner','Create a local user (requires suitable privileges).'],
 ['passwd learner','Set or change the learner account password.'],['groupadd admins','Create a local group.'],
 ['usermod -aG wheel learner','Add a user to the wheel group on typical RHEL systems.'],
 ['chown user:group file','Change file owner and group.'],['chmod 640 file','Set owner read/write, group read and no access for others.'],
 ['getfacl file','Display file access control lists.'],['setfacl -m u:learner:r file','Grant a named user read access using an ACL.'],
 ['lsblk -f','List block devices, filesystems and mount points.'],['blkid','Display block-device filesystem UUIDs and types.'],
 ['df -hT','Show mounted filesystem usage and types.'],['du -sh /var/log','Show the total size of a directory.'],
 ['pvs; vgs; lvs','Display LVM physical volumes, volume groups and logical volumes.'],
 ['systemctl status sshd','Check the SSH daemon service state.'],['systemctl enable --now sshd','Enable SSH at boot and start it now.'],
 ['journalctl -u sshd','Read journal entries for the SSH service.'],['journalctl -p err -b','Show error-priority messages from the current boot.'],
 ['getenforce','Display the current SELinux mode.'],['sestatus','Show SELinux status and policy information.'],
 ['ls -Z file','Display SELinux security context labels.'],['restorecon -v file','Restore default SELinux context on a file.'],
 ['firewall-cmd --get-active-zones','Show active firewalld zones.'],['firewall-cmd --list-all','List settings for the default firewalld zone.'],
 ['dnf repolist','List enabled software repositories.'],['dnf search package-name','Search configured repositories for a package.'],
 ['rpm -q package-name','Check whether a package is installed.'],['nmcli device status','Show NetworkManager device status.'],
 ['ip addr; ip route','Display network addresses and routing table.'],['ss -tulpen','Inspect listening TCP/UDP sockets.'],
 ['crontab -e','Edit the current user cron table.'],['systemctl list-timers','List systemd timers.']
 ]],
 python: ['Python programming', 'Small examples for learning Python 3 fundamentals.', [
 ['print("Hello, Cybertech!")','Print text to the terminal.'],['name = "Mohit"','Create a string variable.'],
 ['for n in range(1, 6):\\n    print(n)','Loop through a sequence of numbers.'],
 ['def greet(name):\\n    return f"Hello, {name}"','Define a reusable function.'],
 ['import os\\nprint(os.getcwd())','Read the current working directory.'],
 ['with open("notes.txt", "r") as f:\\n    print(f.read())','Open and read a text file.'],
 ['try:\\n    value = int("10")\\nexcept ValueError:\\n    print("Invalid number")','Handle an expected conversion error.']
 ]],
 network: ['Networking fundamentals', 'Commands for troubleshooting networks you own or are authorised to manage.', [
 ['ip addr','Show interface addresses.'],['ip route','Show the routing table.'],['ping -c 4 8.8.8.8','Test IP connectivity.'],
 ['traceroute example.com','Trace the network path (install if missing).'],['nslookup example.com','Query DNS records.'],
 ['dig example.com','Perform DNS lookup with detailed output.'],['ss -tulpen','Inspect listening sockets.'],
 ['nmcli connection show','List NetworkManager connection profiles.'],['hostnamectl','View or manage the system hostname.']
 ]],
 server: ['Server & hardware support', 'Use vendor documentation and approved change procedures for firmware and BIOS operations.', [
 ['lscpu','Review CPU architecture and topology.'],['lsblk -f','Inspect disks and filesystems.'],['lspci','List PCI devices.'],
 ['free -h','Review memory usage.'],['sudo dmidecode -t system','Read system hardware information (where supported).'],
 ['sudo dmidecode -t bios','Review BIOS information.'],['ipmitool mc info','Read BMC information when IPMI is configured.'],
 ['ipmitool sensor','Read available hardware sensors.'],['cat /proc/mdstat','Check Linux software RAID status.'],
 ['sudo smartctl -a /dev/sda','Inspect a disk; confirm the correct device first.']
 ]],
 security: ['Cybersecurity & Linux security', 'Defensive checks for systems you own or are authorised to administer.', [
 ['sudo firewall-cmd --list-all','Review the active firewalld configuration.'],['sudo ss -tulpen','Review exposed listening services.'],
 ['sudo last','Review recent login records.'],['sudo journalctl -u sshd','Review SSH service logs.'],
 ['chmod 600 ~/.ssh/id_ed25519','Restrict permissions on a private SSH key.'],['getenforce','Check SELinux enforcement mode.'],
 ['sudo dnf updateinfo list security','List available security advisories (repository dependent).']
 ]],
 tools: ['IT tools & troubleshooting', 'Common tools used in infrastructure and support operations.', [
 ['git status','Check working-tree status.'],['git add .','Stage changes in the current repository.'],
 ['git commit -m "Update notes"','Create a local commit.'],['git push','Push commits to the configured remote.'],
 ['wireshark','Launch Wireshark if installed.'],['nmap -sV 192.0.2.10','Example service scan for an authorised lab host only.'],
 ['vmware --version','Display VMware Workstation version when installed.']
 ]]
};
$$('[data-topic]').forEach(button => button.addEventListener('click', () => {
 const topic = data[button.dataset.topic]; if (!topic) return;
 $('#topicTitle').textContent = topic[0]; $('#topicIntro').textContent = topic[1];
 const container = $('#commands'); container.replaceChildren();
 topic[2].forEach(([command, explanation]) => {
   const card = document.createElement('div'), code = document.createElement('code'), p = document.createElement('p');
   code.textContent = command; p.textContent = explanation; card.append(code,p); container.append(card);
 });
 $('#topic').hidden = false; $('#topic').scrollIntoView({behavior:'smooth'});
}));
$('#closeTopic').addEventListener('click', () => $('#topic').hidden = true);

// Local-only demo posts. For shared publishing, connect a CMS or backend.
let posts = JSON.parse(localStorage.getItem('ctposts') || '[]');
function drawPosts() {
 $$('.userpost').forEach(el => el.remove());
 posts.forEach(post => {
   const article = document.createElement('article'); article.className = 'userpost';
   const category = document.createElement('strong'), title = document.createElement('h3'), body = document.createElement('p');
   category.textContent = post.category || 'ARTICLE'; title.textContent = post.title; body.textContent = (post.body || '').slice(0,160);
   article.append(category,title,body); $('#posts').prepend(article);
 });
 const adminPosts = $('#adminPosts'); adminPosts.replaceChildren();
 posts.forEach((post,index) => {
   const row = document.createElement('p'), del = document.createElement('button');
   row.textContent = post.title + ' '; del.textContent = 'Delete'; del.addEventListener('click', () => {posts.splice(index,1); savePosts();});
   row.append(del); adminPosts.append(row);
 });
}
function savePosts(){localStorage.setItem('ctposts',JSON.stringify(posts));drawPosts();}
$('#savePost').addEventListener('click', () => {
 const title=$('#postTitle').value.trim(), body=$('#postBody').value.trim();
 if(!title||!body){alert('Enter a title and content.');return;}
 posts.unshift({title,body,category:$('#postCategory').value.trim()||'ARTICLE'}); savePosts();
 $('#postTitle').value='';$('#postBody').value='';$('#postCategory').value='';
 alert('Saved in this browser only.');
});
drawPosts();
$('#adminOpen').addEventListener('click',()=>$('#admin').hidden=false);
$('#adminClose').addEventListener('click',()=>$('#admin').hidden=true);
$('#admin').addEventListener('click',e=>{if(e.target.id==='admin')$('#admin').hidden=true;});

// Star selection and reviews are stored only in this browser.
let selectedStars=0, reviews=JSON.parse(localStorage.getItem('ctreviews')||'[]');
function paintStars(){
 $$('#stars span').forEach((star,index)=>{star.textContent=index<selectedStars?'★':'☆';star.setAttribute('aria-pressed',String(index<selectedStars));});
}
const starBox=$('#stars'); starBox.replaceChildren();
for(let i=1;i<=5;i++){const star=document.createElement('span');star.textContent='☆';star.setAttribute('role','button');star.setAttribute('tabindex','0');star.setAttribute('aria-label',`${i} star${i>1?'s':''}`);star.addEventListener('click',()=>{selectedStars=i;paintStars();});star.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectedStars=i;paintStars();}});starBox.append(star,document.createTextNode(' '));}
function drawReviews(){
 const box=$('#reviews');box.replaceChildren();
 reviews.forEach(review=>{const p=document.createElement('p'),name=document.createElement('b');p.textContent=`★ ${review.stars} · `;name.textContent=review.name||'Visitor';p.append(name,document.createElement('br'),document.createTextNode(review.text||''));box.append(p);});
}
$('#rating').addEventListener('submit',e=>{
 e.preventDefault();if(!selectedStars){alert('Please select a star rating.');return;}
 reviews.unshift({stars:selectedStars,name:$('#reviewName').value.trim(),text:$('#reviewText').value.trim()});
 localStorage.setItem('ctreviews',JSON.stringify(reviews));drawReviews();e.target.reset();selectedStars=0;paintStars();
});
drawReviews();
