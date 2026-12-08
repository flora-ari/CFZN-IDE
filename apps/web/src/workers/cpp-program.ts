import{graphToProgram}from'../compat/cpp/graph-to-ir.ts';
import{boardEmitters}from'../compat/cpp/board-emitters.ts';
import type{GraphCapture}from'../compat/cpp/types.ts';
// @ts-expect-error The independent reviewed ESM package exposes its public types separately.
import{generateProgram}from'../../../../packages/mindplus-codegen/program/index.mjs';
const worker=globalThis as unknown as {onmessage:(event:MessageEvent)=>void;postMessage:(message:unknown)=>void};
worker.onmessage=async(event:MessageEvent<{requestId:number;capture:GraphCapture}>)=>{
  const{requestId,capture}=event.data;
  try{const graph=await graphToProgram(capture);if(!graph.ok){worker.postMessage({requestId,diagnostics:graph.diagnostics,locations:graph.locations});return;}
    const result=await generateProgram(graph.ir,{emitters:boardEmitters(graph.ir.board.sourceId)});
    worker.postMessage({requestId,graph,result});
  }catch(error){worker.postMessage({requestId,diagnostics:[{severity:'error',code:'CPP_WORKER_ERROR',message:error instanceof Error?error.message:String(error)}]});}
};
