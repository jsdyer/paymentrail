import test from 'node:test';
import assert from 'node:assert/strict';
import * as m from '../web/model.mjs';
test('roles',()=>{assert.equal(m.role('Settlement-Only Direct Settlement Participant')[0],'Settlement only')})
test('new participant and alias',()=>{let d={aliases:{'009':['New bank']},rows:[{name:'X',id:'009',role:'Direct Settlement Participant'}]};assert.equal(m.filter(d,'new','Direct').length,1);assert.equal(m.changes(d.rows,[]).length,1);assert.equal(m.changes([],d.rows).length,1)})
