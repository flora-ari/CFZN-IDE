// Inert ZIP asset reader. No entry is imported or executed.
const decoder=new TextDecoder('utf-8',{fatal:true});
const fail=message=>{throw Object.assign(new Error(message),{code:'PROJECT_ASSET_UNSUPPORTED'});};
const crcTable=Uint32Array.from({length:256},(_,n)=>{let c=n;for(let i=0;i<8;i++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0;});
const crc=b=>{let c=0xffffffff;for(const v of b)c=crcTable[(c^v)&255]^(c>>>8);return(c^0xffffffff)>>>0;};
export async function readCodeAsset(bytes) {
  const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength),len=bytes.length;
  if(len<22)fail('ZIP asset is truncated');
  let eocd=-1;for(let p=len-22;p>=Math.max(0,len-65557);p--)if(v.getUint32(p,true)===0x06054b50&&p+22+v.getUint16(p+20,true)===len){eocd=p;break;}
  if(eocd<0)fail('ZIP asset has no exact end record');
  const count=v.getUint16(eocd+10,true),size=v.getUint32(eocd+12,true),start=v.getUint32(eocd+16,true);
  if(v.getUint16(eocd+4,true)||v.getUint16(eocd+6,true)||v.getUint16(eocd+8,true)!==count||count===65535||start+size!==eocd)fail('Split/ZIP64 ZIP asset is unsupported');
  let at=start,total=0;const out=[];
  for(let i=0;i<count;i++) {
    if(at+46>eocd||v.getUint32(at,true)!==0x02014b50)fail('Invalid ZIP central directory');
    const flags=v.getUint16(at+8,true),method=v.getUint16(at+10,true),expectedCrc=v.getUint32(at+16,true),compressed=v.getUint32(at+20,true),expanded=v.getUint32(at+24,true),names=v.getUint16(at+28,true),extra=v.getUint16(at+30,true),comment=v.getUint16(at+32,true),local=v.getUint32(at+42,true),unix=v.getUint32(at+38,true)>>>16;
    if(flags&1||!['0','8'].includes(String(method))||unix&&(unix&0xf000)!==0x8000&&(unix&0xf000)!==0x4000)fail('Encrypted, linked or unsupported ZIP entry');
    if(at+46+names+extra+comment>eocd||local+30>start)fail('ZIP entry bounds are invalid');
    const rawName=bytes.subarray(at+46,at+46+names);let name;try{name=decoder.decode(rawName);}catch{fail('ZIP names must be UTF-8');}
    if(!(flags&0x800)&&rawName.some(x=>x>127))fail('Legacy non-UTF8 ZIP filenames are unsupported');
    at+=46+names+extra+comment;
    if(!name||name.includes('\\')||name.startsWith('/')||name.includes(':')||name.split('/').some(x=>x==='.'||x==='..'))fail('ZIP entry path escapes its asset');
    if(name.endsWith('/'))continue;
    if(name.includes('/')||!/^.+\.(cpp|h|c)$/.test(name))fail(`Asset entry ${name} is outside the original top-level .cpp/.h/.c rule`);
    total+=expanded;if(expanded>16777216||total>134217728)fail('Expanded asset exceeds project byte limits');
    if(v.getUint32(local,true)!==0x04034b50||v.getUint16(local+8,true)!==method||v.getUint16(local+6,true)!==flags)fail('ZIP local header differs');
    if(!(flags&8)&&(v.getUint32(local+14,true)!==expectedCrc||v.getUint32(local+18,true)!==compressed||v.getUint32(local+22,true)!==expanded))fail('ZIP local checksum/size differs');
    const localNames=v.getUint16(local+26,true),localExtra=v.getUint16(local+28,true),body=local+30+localNames+localExtra;
    if(body+compressed>start||localNames!==rawName.length||!rawName.every((x,n)=>bytes[local+30+n]===x))fail('ZIP local bounds/name differ');
    const packed=bytes.slice(body,body+compressed);let data;
    if(method===0)data=packed;
    else {
      const reader=new Blob([packed]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader(),parts=[];let actual=0;
      for(;;){const value=await reader.read();if(value.done)break;actual+=value.value.length;if(actual>expanded){await reader.cancel();fail('ZIP expands beyond its declared size');}parts.push(value.value);}
      data=new Uint8Array(actual);let offset=0;for(const part of parts){data.set(part,offset);offset+=part.length;}
    }
    if(data.length!==expanded||crc(data)!==expectedCrc)fail('ZIP size/CRC mismatch');
    out.push({path:name,bytes:data});
  }
  if(at!==eocd||!out.length)fail('ZIP asset contains no supported code files');
  return out;
}
