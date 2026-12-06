import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

// Private identity strings are supplied only through a repository Actions secret.
// Never print the secret or any matching value into the workflow log.
const privateTerms=(process.env.OSC_ANONYMITY_DENYLIST||'')
  .split(/\r?\n/).map(value=>value.trim()).filter(value=>value.length>=3);
assert.ok(privateTerms.length>0,'OSC_ANONYMITY_DENYLIST must be configured as newline-separated private terms.');

const paths=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
const matches=[];
for(const path of paths){
  const content=readFileSync(path,'utf8').toLocaleLowerCase();
  if(privateTerms.some(term=>content.includes(term.toLocaleLowerCase())))matches.push(path);
}

const history=execFileSync('git',['log','--format=%an%n%ae%n%cn%n%ce'],{encoding:'utf8'}).toLocaleLowerCase();
assert.equal(matches.length,0,'Private denylist match in tracked files: '+matches.join(', '));
assert.ok(!privateTerms.some(term=>history.includes(term.toLocaleLowerCase())),'Private denylist match in Git author or committer metadata.');
console.log('Anonymity regression check passed: tracked files and available Git history scanned; matching values were never logged.');
