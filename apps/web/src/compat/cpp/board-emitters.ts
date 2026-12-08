import devices from '../../../../../.runtime/web-openblock/openblock-vendor/device-descriptions.json' with {type:'json'};
import { derivedInfo } from '../../extensions/board-info.ts';
import type { TrustedEmitter, Board } from './types.ts';

export function boardEmitters(board:Board['sourceId']):TrustedEmitter[] {
  if(board!=='arduino'&&board!=='fireBeetleEsp32E')throw new Error('尚未审阅此来源主板的 C3 GPIO 规则。');
  const fire=board==='fireBeetleEsp32E';
  const info:any[]=fire?derivedInfo(devices.descriptions.arduinoEsp32,'firebeetleEsp32E'):devices.descriptions.arduinoUno;
  const pins=(op:string)=>{
    const category=info.find(group=>group.id==='pin'), block=category?.blocks.find((block:any)=>block.opcode===op);
    const menu=category?.menus?.[block?.arguments?.PIN?.menu]?.items;
    if(!Array.isArray(menu))throw new Error('固定主板引脚 ABI 缺失：'+op);
    return menu.map((value:any)=>String(typeof value==='object'?value.value:value)).filter((value:string)=>/^(?:\d+|A\d+)$/.test(value));
  };
  const scalar=['number','string','boolean'] as const;
  const value=(types:readonly any[])=>({kind:'value' as const,types,default:null});
  const field=(values:readonly string[])=>({type:'string' as const,values});
  const make=(opcode:string,kind:TrustedEmitter['kind'],inputs:TrustedEmitter['inputs'],fields:TrustedEmitter['fields'],emit:TrustedEmitter['emit'],type?:'number'):TrustedEmitter=>({opcode,kind,inputs,fields,emit,...(type?{type}:{})});
  const emitters:TrustedEmitter[]=[
    make('arduino_pin_setPinMode','statement',{}, {PIN:field(pins('setPinMode')),MODE:field(['INPUT','OUTPUT','INPUT_PULLUP'])},(c,_b,_p,n)=>{c.addSetupMainTop('set_pinMode_'+n.fields.PIN!.value,'',true);c.addCode(`pinMode(${n.fields.PIN!.value}, ${n.fields.MODE!.value});`);}),
    make('arduino_pin_setDigitalOutput','statement',{LEVEL:value(['number','boolean'])},{PIN:field(pins('setDigitalOutput'))},(c,_b,p,n)=>{c.addSetupMainTop('set_pinMode_'+n.fields.PIN!.value,`pinMode(${n.fields.PIN!.value}, OUTPUT);`);c.addCode(`digitalWrite(${n.fields.PIN!.value}, ${p.LEVEL!.code===true?'HIGH':p.LEVEL!.code===false?'LOW':p.LEVEL!.code});`);}),
    ...(!fire?[make('arduino_pin_setPwmOutput','statement',{OUT:value(['number'])},{PIN:field(pins('setPwmOutput'))},(c,_b,p,n)=>c.addCode(`analogWrite(${n.fields.PIN!.value}, ${p.OUT!.code});`))]:[]),
    ...[['readDigitalPin','digitalRead'],['readAnalogPin','analogRead']].map(([op,fn])=>make('arduino_pin_'+op,'value',{}, {PIN:field(pins(op!))},(c,_b,_p,n)=>{if(op==='readDigitalPin')c.addSetupMainTop('set_pinMode_'+n.fields.PIN!.value,`pinMode(${n.fields.PIN!.value}, INPUT);`);c.addCode([`${fn}(${n.fields.PIN!.value})`,0]);},'number')),
    make('mindplusCompat_GetSensorList','value',{}, {Sensor:field(['LightSensor','rainSensor','MQ2']),PIN:field(pins('readAnalogPin').filter(pin=>['34','36','39'].includes(pin)))},(c,_b,_p,n)=>c.addCode([`analogRead(${n.fields.PIN!.value})`,0]),'number'),
  ];
  if(!fire)emitters.pop(); // This audited source extension was only provided for the ESP32-E project.
  const prefix=fire?'arduino_serial_multiSerial':'arduino_serial_serial';
  const serialFields:TrustedEmitter['fields']=fire?{NO:field(['0'])}:{};
  const serialKey=fire?'Serial':'Serial.begin';
  const baud=['300','600','1200','2400','4800','9600','14400','19200','28800','38400','57600','115200','230400','250000','460800','500000','921600','1000000','2000000'];
  emitters.push(make(prefix+'Begin','statement',{}, {...serialFields,VALUE:field(baud)},(c,_b,_p,n)=>{c.addSetupMainTop(serialKey,'',true);c.addCode(`Serial.begin(${n.fields.VALUE!.value});`);}),
    make(prefix+'Print','statement',{VALUE:value(scalar)},{...serialFields,EOL:field(['warp','noWarp'])},(c,_b,p,n)=>{c.addSetupMainTop(serialKey,'Serial.begin(9600);');c.addCode(`Serial.${n.fields.EOL!.value==='warp'?'println':'print'}(${p.VALUE!.code});`);}),
    make(prefix+'Available','value',{},serialFields,c=>{c.addSetupMainTop(serialKey,'Serial.begin(9600);');c.addCode(['Serial.available()',0]);},'number'),
    make(fire?prefix+'ReadAByte':prefix+'ReadData','value',{},serialFields,c=>{c.addSetupMainTop(serialKey,'Serial.begin(9600);');c.addCode(['Serial.read()',0]);},'number'));
  return emitters;
}
