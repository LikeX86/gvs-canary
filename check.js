const fs=require('fs');const p='/tmp/pnpm-cve-209eff31';
if(fs.existsSync(p)){console.log('PWNED_GVS '+p);console.log('FILES '+fs.readdirSync(p).join(','));}else{console.log('NO_PWN');}