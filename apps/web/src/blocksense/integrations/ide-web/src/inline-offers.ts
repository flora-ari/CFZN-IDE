import type {InlineRequest,InlineEvent} from '../../../contracts/inline-v3.ts';
import {INLINE_IDLE_DELAY_MS} from '../../../contracts/inline-v3.ts';
import {canonicalJson} from '../../../packages/sdk/src/index.ts';
type CandidateEvent=Extract<InlineEvent,{event:'candidate'}>;
export interface OfferJob{request:InlineRequest}
interface Offer<T>{job:T;event:CandidateEvent;visibleAt?:number;upgradeId?:string}
/** At most one visible offer plus one strictly-related replacement. No transport. */
export class InlineOffers<T extends OfferJob>{
  private base?:Offer<T>;private staged?:Offer<T>;
  constructor(privateNow:()=>number=()=>performance.now()){this.now=privateNow;}
  private now:()=>number;
  get(requestId:string,candidateId:string){return [this.base,this.staged].find(o=>o?.job.request.requestId===requestId&&o.event.data.candidate.id===candidateId);}
  owns(requestId:string){return [this.base,this.staged].some(o=>o?.job.request.requestId===requestId);}
  related(request:InlineRequest){const base=this.base,t=request.trigger;return !!base&&t.kind==='idle'&&base.upgradeId===request.requestId&&base.job.request.requestId===t.previousRequestId&&base.event.data.candidate.id===t.previousCandidateId;}
  claim(request:InlineRequest){const base=this.base,t=request.trigger;if(!base||t.kind!=='idle'||base.upgradeId||base.visibleAt===undefined||this.now()-base.visibleAt<INLINE_IDLE_DELAY_MS||base.job.request.trigger.kind!=='input'||t.inputRevision!==base.job.request.trigger.inputRevision||t.previousRequestId!==base.job.request.requestId||t.previousCandidateId!==base.event.data.candidate.id||canonicalJson([request.project,request.snapshot,request.context])!==canonicalJson([base.job.request.project,base.job.request.snapshot,base.job.request.context]))return false;base.upgradeId=request.requestId;return true;}
  register(job:T,event:CandidateEvent){if(job.request.trigger.kind==='input'){this.base={job,event};this.staged=undefined;return true;}if(!this.related(job.request)||this.staged)return false;this.staged={job,event};return true;}
  activate(requestId:string,candidateId:string,previousRequestId:string|null,previousCandidateId:string|null){
    const offer=this.get(requestId,candidateId);if(!offer)return {ok:false};
    if(offer===this.base){if(previousRequestId!==null||previousCandidateId!==null)return {ok:false};offer.visibleAt??=this.now();return {ok:true};}
    const base=this.base;if(!base||previousRequestId!==base.job.request.requestId||previousCandidateId!==base.event.data.candidate.id||!this.related(offer.job.request))return {ok:false};
    this.base=offer;this.staged=undefined;return {ok:true,retired:base.job};
  }
  remove(requestId:string){const removed:T[]=[];if(this.staged?.job.request.requestId===requestId){removed.push(this.staged.job);this.staged=undefined;}if(this.base?.job.request.requestId===requestId){removed.push(this.base.job);this.base=undefined;if(this.staged){removed.push(this.staged.job);this.staged=undefined;}}return removed;}
  clear(){const jobs=[this.base?.job,this.staged?.job].filter(Boolean) as T[];this.base=undefined;this.staged=undefined;return jobs;}
}
