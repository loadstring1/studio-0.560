//thats it credits to deepseek for helping me with this slop
//you can also just use a fflag but i forgot its name so thats why this script is necessary

const base = Process.getModuleByName('RobloxStudioBeta.exe').base;
const flagAddr = base.add(0x5B89100);
console.log("[*] flag before: " + flagAddr.readU8());
flagAddr.writeU8(1);
console.log("[*] flag after:  " + flagAddr.readU8());

//frida -f "C:\Users\Username\AppData\Local\Roblox\Versions\version-f19e66a5f78b44f1\\RobloxStudioBeta.exe" -l final_login_patch.js