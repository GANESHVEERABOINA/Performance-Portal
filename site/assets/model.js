/** Shared scoring and validation rules. Missing marks are not zeros. */
export const mean = values => values.length ? values.reduce((sum,n)=>sum+n,0)/values.length : null;
export const fmt = n => n===null ? '—' : Number(n.toFixed(2)).toString();
export const scoreCount = record => record.scores.filter(n=>n!==null).length;
export const total = record => scoreCount(record)===4 ? record.scores.reduce((sum,n)=>sum+n,0) : null;
export const scoreText = record => scoreCount(record) ? `${fmt(record.scores.reduce((sum,n)=>sum+(n??0),0))} / ${scoreCount(record)*10}` : 'Not scored';
export function validateRecord(r) {
  if (!r || typeof r.id!=='string' || !r.id || typeof r.name!=='string' || !r.name.trim() || r.name.length>150 || !Number.isInteger(r.day) || r.day<2 || r.day>31) throw Error('Invalid interview title, ID or date');
  if (!Array.isArray(r.scores) || r.scores.length!==4 || !r.scores.every(n=>n===null || typeof n==='number' && Number.isFinite(n) && n>=0 && n<=10)) throw Error('Enter four scores between 0 and 10, or leave them blank');
  if (r.duration!==null && (typeof r.duration!=='number' || !Number.isFinite(r.duration) || r.duration<0 || r.duration>1440)) throw Error('Invalid interview duration');
  if (typeof r.time!=='string' || (r.time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(r.time))) throw Error('Invalid interview time');
  for (const k of ['type','technical','communication','pronunciation','answers','targets','source']) if(r[k]!==undefined && typeof r[k]!=='string') throw Error('Invalid '+k);
  if (!Array.isArray(r.files) || !r.files.every(f=>f && typeof f.id==='string' && typeof f.name==='string' && f.blob instanceof Blob)) throw Error('Invalid recording attachment');
  if (new Set(r.files.map(f=>f.id)).size!==r.files.length) throw Error('Duplicate recording ID');
  return r;
}
