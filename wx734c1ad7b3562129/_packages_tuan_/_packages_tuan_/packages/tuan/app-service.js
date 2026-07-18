/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx17=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx17:"+m)}
function _wl(tname,prefix){_wp(prefix+':-1:-1:-1: Template `' + tname + '` is being called recursively, will be stop.')}
$gwn=console.warn;
$gwl=console.log;
function $gwh()
{
function x()
{
}
x.prototype = 
{
hn: function( obj, all )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && ( all || obj.__wxspec__ !== 'm' || this.hn(obj.__value__) === 'h' ) ? "h" : "n";
}
return "n";
},
nh: function( obj, special )
{
return { __value__: obj, __wxspec__: special ? special : true }
},
rv: function( obj )
{
return this.hn(obj,true)==='n'?obj:this.rv(obj.__value__);
},
hm: function( obj )
{
if( typeof(obj) == 'object' )
{
var cnt=0;
var any1=false,any2=false;
for(var x in obj)
{
any1=any1|x==='__value__';
any2=any2|x==='__wxspec__';
cnt++;
if(cnt>2)break;
}
return cnt == 2 && any1 && any2 && (obj.__wxspec__ === 'm' || this.hm(obj.__value__) );
}
return false;
}
}
return new x;
}
wh=$gwh();
function $gstack(s){
var tmp=s.split('\n '+' '+' '+' ');
for(var i=0;i<tmp.length;++i){
if(0==i) continue;
if(")"===tmp[i][tmp[i].length-1])
tmp[i]=tmp[i].replace(/\s\(.*\)$/,"");
else
tmp[i]="at anonymous function";
}
return tmp.join('\n '+' '+' '+' ');
}
function $gwrt( should_pass_type_info )
{
function ArithmeticEv( ops, e, s, g, o )
{
var _f = false;
var rop = ops[0][1];
var _a,_b,_c,_d, _aa, _bb;
switch( rop )
{
case '?:':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : rev( ops[3], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '&&':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? rev( ops[2], e, s, g, o, _f ) : wh.rv( _a );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '||':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && ( wh.hn(_a) === 'h' );
_d = wh.rv( _a ) ? wh.rv(_a) : rev( ops[2], e, s, g, o, _f );
_d = _c && wh.hn( _d ) === 'n' ? wh.nh( _d, 'c' ) : _d;
return _d;
break;
case '+':
case '*':
case '/':
case '%':
case '|':
case '^':
case '&':
case '===':
case '==':
case '!=':
case '!==':
case '>=':
case '<=':
case '>':
case '<':
case '<<':
case '>>':
_a = rev( ops[1], e, s, g, o, _f );
_b = rev( ops[2], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
switch( rop )
{
case '+':
_d = wh.rv( _a ) + wh.rv( _b );
break;
case '*':
_d = wh.rv( _a ) * wh.rv( _b );
break;
case '/':
_d = wh.rv( _a ) / wh.rv( _b );
break;
case '%':
_d = wh.rv( _a ) % wh.rv( _b );
break;
case '|':
_d = wh.rv( _a ) | wh.rv( _b );
break;
case '^':
_d = wh.rv( _a ) ^ wh.rv( _b );
break;
case '&':
_d = wh.rv( _a ) & wh.rv( _b );
break;
case '===':
_d = wh.rv( _a ) === wh.rv( _b );
break;
case '==':
_d = wh.rv( _a ) == wh.rv( _b );
break;
case '!=':
_d = wh.rv( _a ) != wh.rv( _b );
break;
case '!==':
_d = wh.rv( _a ) !== wh.rv( _b );
break;
case '>=':
_d = wh.rv( _a ) >= wh.rv( _b );
break;
case '<=':
_d = wh.rv( _a ) <= wh.rv( _b );
break;
case '>':
_d = wh.rv( _a ) > wh.rv( _b );
break;
case '<':
_d = wh.rv( _a ) < wh.rv( _b );
break;
case '<<':
_d = wh.rv( _a ) << wh.rv( _b );
break;
case '>>':
_d = wh.rv( _a ) >> wh.rv( _b );
break;
default:
break;
}
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '-':
_a = ops.length === 3 ? rev( ops[1], e, s, g, o, _f ) : 0;
_b = ops.length === 3 ? rev( ops[2], e, s, g, o, _f ) : rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) === 'h' || wh.hn( _b ) === 'h');
_d = _c ? wh.rv( _a ) - wh.rv( _b ) : _a - _b;
return _c ? wh.nh( _d, "c" ) : _d;
break;
case '!':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = !wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
case '~':
_a = rev( ops[1], e, s, g, o, _f );
_c = should_pass_type_info && (wh.hn( _a ) == 'h');
_d = ~wh.rv(_a);
return _c ? wh.nh( _d, "c" ) : _d;
default:
$gwn('unrecognized op' + rop );
}
}
function rev( ops, e, s, g, o, newap )
{
var op = ops[0];
var _f = false;
if ( typeof newap !== "undefined" ) o.ap = newap;
if( typeof(op)==='object' )
{
var vop=op[0];
var _a, _aa, _b, _bb, _c, _d, _s, _e, _ta, _tb, _td;
switch(vop)
{
case 2:
return ArithmeticEv(ops,e,s,g,o);
break;
case 4: 
return rev( ops[1], e, s, g, o, _f );
break;
case 5: 
switch( ops.length )
{
case 2: 
_a = rev( ops[1],e,s,g,o,_f );
return should_pass_type_info?[_a]:[wh.rv(_a)];
return [_a];
break;
case 1: 
return [];
break;
default:
_a = rev( ops[1],e,s,g,o,_f );
_b = rev( ops[2],e,s,g,o,_f );
_a.push( 
should_pass_type_info ?
_b :
wh.rv( _b )
);
return _a;
break;
}
break;
case 6:
_a = rev(ops[1],e,s,g,o);
var ap = o.ap;
_ta = wh.hn(_a)==='h';
_aa = _ta ? wh.rv(_a) : _a;
o.is_affected |= _ta;
if( should_pass_type_info )
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return _ta ? wh.nh(undefined, 'e') : undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return (_ta || _tb) ? wh.nh(undefined, 'e') : undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return (_ta || _tb) ? (_td ? _d : wh.nh(_d, 'e')) : _d;
}
else
{
if( _aa===null || typeof(_aa) === 'undefined' )
{
return undefined;
}
_b = rev(ops[2],e,s,g,o,_f);
_tb = wh.hn(_b) === 'h';
_bb = _tb ? wh.rv(_b) : _b;
o.ap = ap;
o.is_affected |= _tb;
if( _bb===null || typeof(_bb) === 'undefined' || 
_bb === "__proto__" || _bb === "prototype" || _bb === "caller" ) 
{
return undefined;
}
_d = _aa[_bb];
if ( typeof _d === 'function' && !ap ) _d = undefined;
_td = wh.hn(_d)==='h';
o.is_affected |= _td;
return _td ? wh.rv(_d) : _d;
}
case 7: 
switch(ops[1][0])
{
case 11:
o.is_affected |= wh.hn(g)==='h';
return g;
case 3:
_s = wh.rv( s );
_e = wh.rv( e );
_b = ops[1][1];
if (g && g.f && g.f.hasOwnProperty(_b) )
{
_a = g.f;
o.ap = true;
}
else
{
_a = _s && _s.hasOwnProperty(_b) ? 
s : (_e && _e.hasOwnProperty(_b) ? e : undefined );
}
if( should_pass_type_info )
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
_d = _ta && !_td ? wh.nh(_d,'e') : _d;
return _d;
}
}
else
{
if( _a )
{
_ta = wh.hn(_a) === 'h';
_aa = _ta ? wh.rv( _a ) : _a;
_d = _aa[_b];
_td = wh.hn(_d) === 'h';
o.is_affected |= _ta || _td;
return wh.rv(_d);
}
}
return undefined;
}
break;
case 8: 
_a = {};
_a[ops[1]] = rev(ops[2],e,s,g,o,_f);
return _a;
break;
case 9: 
_a = rev(ops[1],e,s,g,o,_f);
_b = rev(ops[2],e,s,g,o,_f);
function merge( _a, _b, _ow )
{
var ka, _bbk;
_ta = wh.hn(_a)==='h';
_tb = wh.hn(_b)==='h';
_aa = wh.rv(_a);
_bb = wh.rv(_b);
for(var k in _bb)
{
if ( _ow || !_aa.hasOwnProperty(k) )
{
_aa[k] = should_pass_type_info ? (_tb ? wh.nh(_bb[k],'e') : _bb[k]) : wh.rv(_bb[k]);
}
}
return _a;
}
var _c = _a
var _ow = true
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
_a = _b
_b = _c
_ow = false
}
if ( typeof(ops[1][0]) === "object" && ops[1][0][0] === 10 ) {
var _r = {}
return merge( merge( _r, _a, _ow ), _b, _ow );
}
else
return merge( _a, _b, _ow );
break;
case 10:
_a = rev(ops[1],e,s,g,o,_f);
_a = should_pass_type_info ? _a : wh.rv( _a );
return _a ;
break;
case 12:
var _r;
_a = rev(ops[1],e,s,g,o);
if ( !o.ap )
{
return should_pass_type_info && wh.hn(_a)==='h' ? wh.nh( _r, 'f' ) : _r;
}
var ap = o.ap;
_b = rev(ops[2],e,s,g,o,_f);
o.ap = ap;
_ta = wh.hn(_a)==='h';
_tb = _ca(_b);
_aa = wh.rv(_a);	
_bb = wh.rv(_b); snap_bb=$gdc(_bb,"nv_");
try{
_r = typeof _aa === "function" ? $gdc(_aa.apply(null, snap_bb)) : undefined;
} catch (e){
e.message = e.message.replace(/nv_/g,"");
e.stack = e.stack.substring(0,e.stack.indexOf("\n", e.stack.lastIndexOf("at nv_")));
e.stack = e.stack.replace(/\snv_/g," "); 
e.stack = $gstack(e.stack);	
if(g.debugInfo)
{
e.stack += "\n "+" "+" "+" at "+g.debugInfo[0]+":"+g.debugInfo[1]+":"+g.debugInfo[2];
console.error(e);
}
_r = undefined;
}
return should_pass_type_info && (_tb || _ta) ? wh.nh( _r, 'f' ) : _r;
}
}
else
{
if( op === 3 || op === 1) return ops[1];
else if( op === 11 ) 
{
var _a='';
for( var i = 1 ; i < ops.length ; i++ )
{
var xp = wh.rv(rev(ops[i],e,s,g,o,_f));
_a += typeof(xp) === 'undefined' ? '' : xp;
}
return _a;
}
}
}
function wrapper( ops, e, s, g, o, newap )
{
if( ops[0] == '11182016' )
{
g.debugInfo = ops[2];
return rev( ops[1], e, s, g, o, newap );
}
else
{
g.debugInfo = null;
return rev( ops, e, s, g, o, newap );
}
}
return wrapper;
}
gra=$gwrt(true); 
grb=$gwrt(false); 
function TestTest( expr, ops, e,s,g, expect_a, expect_b, expect_affected )
{
{
var o = {is_affected:false};
var a = gra( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_a )
|| o.is_affected != expect_affected )
{
console.warn( "A. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_a ) + ", " + expect_affected + " is expected" );
}
}
{
var o = {is_affected:false};
var a = grb( ops, e,s,g, o );
if( JSON.stringify(a) != JSON.stringify( expect_b )
|| o.is_affected != expect_affected )
{
console.warn( "B. " + expr + " get result " + JSON.stringify(a) + ", " + o.is_affected + ", but " + JSON.stringify( expect_b ) + ", " + expect_affected + " is expected" );
}
}
}

function wfor( to_iter, func, env, _s, global, father, itemname, indexname, keyname )
{
var _n = wh.hn( to_iter ) === 'n'; 
var scope = wh.rv( _s ); 
var has_old_item = scope.hasOwnProperty(itemname);
var has_old_index = scope.hasOwnProperty(indexname);
var old_item = scope[itemname];
var old_index = scope[indexname];
var full = Object.prototype.toString.call(wh.rv(to_iter));
var type = full[8]; 
if( type === 'N' && full[10] === 'l' ) type = 'X'; 
var _y;
if( _n )
{
if( type === 'A' ) 
{
var r_iter_item;
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
r_iter_item = wh.rv(to_iter[i]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i = 0;
var r_iter_item;
for( var k in to_iter )
{
scope[itemname] = to_iter[k];
scope[indexname] = _n ? k : wh.nh(k, 'h');
r_iter_item = wh.rv(to_iter[k]);
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env,scope,_y,global );
i++;
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < to_iter.length ; i++ )
{
scope[itemname] = to_iter[i];
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env,scope,_y,global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < to_iter ; i++ )
{
scope[itemname] = i;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
else
{
var r_to_iter = wh.rv(to_iter);
var r_iter_item, iter_item;
if( type === 'A' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = r_to_iter[i];
iter_item = wh.hn(iter_item)==='n' ? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item
scope[indexname] = _n ? i : wh.nh(i, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y = _v(key);
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'O' ) 
{
var i=0;
for( var k in r_to_iter )
{
iter_item = r_to_iter[k];
iter_item = wh.hn(iter_item)==='n'? wh.nh(iter_item,'h') : iter_item;
r_iter_item = wh.rv( iter_item );
scope[itemname] = iter_item;
scope[indexname] = _n ? k : wh.nh(k, 'h');
var key = keyname && r_iter_item ? (keyname==="*this" ? r_iter_item : wh.rv(r_iter_item[keyname])) : undefined;
_y=_v(key);
_(father,_y);
func( env, scope, _y, global );
i++
}
}
else if( type === 'S' ) 
{
for( var i = 0 ; i < r_to_iter.length ; i++ )
{
iter_item = wh.nh(r_to_iter[i],'h');
scope[itemname] = iter_item;
scope[indexname] = _n ? i : wh.nh(i, 'h');
_y = _v( to_iter[i] + i );
_(father,_y);
func( env, scope, _y, global );
}
}
else if( type === 'N' ) 
{
for( var i = 0 ; i < r_to_iter ; i++ )
{
iter_item = wh.nh(i,'h');
scope[itemname] = iter_item;
scope[indexname]= _n ? i : wh.nh(i,'h');
_y = _v( i );
_(father,_y);
func(env,scope,_y,global);
}
}
else
{
}
}
if(has_old_item)
{
scope[itemname]=old_item;
}
else
{
delete scope[itemname];
}
if(has_old_index)
{
scope[indexname]=old_index;
}
else
{
delete scope[indexname];
}
}

function _ca(o)
{ 
if ( wh.hn(o) == 'h' ) return true;
if ( typeof o !== "object" ) return false;
for(var i in o){ 
if ( o.hasOwnProperty(i) ){
if (_ca(o[i])) return true;
}
}
return false;
}
function _da( node, attrname, opindex, raw, o )
{
var isaffected = false;
var value = $gdc( raw, "", 2 );
if ( o.ap && value && value.constructor===Function ) 
{
attrname = "$wxs:" + attrname; 
node.attr["$gdc"] = $gdc;
}
if ( o.is_affected || _ca(raw) ) 
{
node.n.push( attrname );
node.raw[attrname] = raw;
}
node.attr[attrname] = value;
}
function _r( node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _rz( z, node, attrname, opindex, env, scope, global ) 
{
global.opindex=opindex;
var o = {}, _env;
var a = grb( z[opindex], env, scope, global, o );
_da( node, attrname, opindex, a, o );
}
function _o( opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _oz( z, opindex, env, scope, global )
{
global.opindex=opindex;
var nothing = {};
var r = grb( z[opindex], env, scope, global, nothing );
return (r&&r.constructor===Function) ? undefined : r;
}
function _1( opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _1z( z, opindex, env, scope, global, o )
{
var o = o || {};
global.opindex=opindex;
return gra( z[opindex], env, scope, global, o );
}
function _2( opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1( opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}
function _2z( z, opindex, func, env, scope, global, father, itemname, indexname, keyname )
{
var o = {};
var to_iter = _1z( z, opindex, env, scope, global );
wfor( to_iter, func, env, scope, global, father, itemname, indexname, keyname );
}


function _m(tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_r(tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}
function _mz(z,tag,attrs,generics,env,scope,global)
{
var tmp=_n(tag);
var base=0;
for(var i = 0 ; i < attrs.length ; i+=2 )
{
if(base+attrs[i+1]<0)
{
tmp.attr[attrs[i]]=true;
}
else
{
_rz(z, tmp,attrs[i],base+attrs[i+1],env,scope,global);
if(base===0)base=attrs[i+1];
}
}
for(var i=0;i<generics.length;i+=2)
{
if(base+generics[i+1]<0)
{
tmp.generics[generics[i]]="";
}
else
{
var $t=grb(z[base+generics[i+1]],env,scope,global);
if ($t!="") $t="wx-"+$t;
tmp.generics[generics[i]]=$t;
if(base===0)base=generics[i+1];
}
}
return tmp;
}

var nf_init=function(){
if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){
nf_init_Object();nf_init_Function();nf_init_Array();nf_init_String();nf_init_Boolean();nf_init_Number();nf_init_Math();nf_init_Date();nf_init_RegExp();
}
if(typeof __WXML_GLOBAL__!=="undefined") __WXML_GLOBAL__.wxs_nf_init=true;
};
var nf_init_Object=function(){
Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"})
Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return "[object Object]"}})
}
var nf_init_Function=function(){
Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"})
Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length;},set:function(){}});
Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return "[function Function]"}})
}
var nf_init_Array=function(){
Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join();}})
Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(s){
s=undefined==s?',':s;
var r="";
for(var i=0;i<this.length;++i){
if(0!=i) r+=s;
if(null==this[i]||undefined==this[i]) r+='';	
else if(typeof this[i]=='function') r+=this[i].nv_toString();
else if(typeof this[i]=='object'&&this[i].nv_constructor==="Array") r+=this[i].nv_join();
else r+=this[i].toString();
}
return r;
}})
Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"})
Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat})
Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop})
Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push})
Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse})
Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift})
Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice})
Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort})
Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice})
Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift})
Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf})
Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf})
Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every})
Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some})
Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach})
Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map})
Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter})
Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce})
Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight})
Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_String=function(){
Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"})
Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString})
Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf})
Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt})
Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt})
Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat})
Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf})
Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf})
Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare})
Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match})
Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace})
Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search})
Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice})
Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split})
Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring})
Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase})
Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase})
Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase})
Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase})
Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim})
Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length;},set:function(value){this.length=value;}});
}
var nf_init_Boolean=function(){
Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"})
Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString})
Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})
}
var nf_init_Number=function(){
Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE})
Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE})
Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY})
Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY})
Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"})
Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString})
Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString})
Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf})
Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed})
Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential})
Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})
}
var nf_init_Math=function(){
Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E})
Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10})
Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2})
Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E})
Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E})
Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI})
Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2})
Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2})
Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs})
Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos})
Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin})
Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan})
Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2})
Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil})
Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos})
Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp})
Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor})
Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log})
Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max})
Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min})
Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow})
Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random})
Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round})
Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin})
Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt})
Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})
}
var nf_init_Date=function(){
Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"})
Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse})
Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC})
Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now})
Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString})
Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString})
Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString})
Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString})
Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString})
Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString})
Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf})
Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime})
Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear})
Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear})
Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth})
Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth})
Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate})
Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate})
Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay})
Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay})
Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours})
Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours})
Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes})
Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes})
Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds})
Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds})
Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds})
Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset})
Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime})
Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds})
Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds})
Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds})
Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds})
Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes})
Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes})
Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours})
Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours})
Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate})
Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate})
Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth})
Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth})
Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear})
Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear})
Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString})
Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString})
Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})
}
var nf_init_RegExp=function(){
Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"})
Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec})
Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test})
Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString})
Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline;},set:function(){}});
Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex;},set:function(v){this.lastIndex=v;}});
}
nf_init();
var nv_getDate=function(){var args=Array.prototype.slice.call(arguments);args.unshift(Date);return new(Function.prototype.bind.apply(Date, args));}
var nv_getRegExp=function(){var args=Array.prototype.slice.call(arguments);args.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp, args));}
var nv_console={}
nv_console.nv_log=function(){var res="WXSRT:";for(var i=0;i<arguments.length;++i)res+=arguments[i]+" ";console.log(res);}
var nv_parseInt = parseInt, nv_parseFloat = parseFloat, nv_isNaN = isNaN, nv_isFinite = isFinite, nv_decodeURI = decodeURI, nv_decodeURIComponent = decodeURIComponent, nv_encodeURI = encodeURI, nv_encodeURIComponent = encodeURIComponent;
function $gdc(o,p,r) {
o=wh.rv(o);
if(o===null||o===undefined) return o;
if(typeof o==="string"||typeof o==="boolean"||typeof o==="number") return o;
if(o.constructor===Object){
var copy={};
for(var k in o)
if(Object.prototype.hasOwnProperty.call(o,k))
if(undefined===p) copy[k.substring(3)]=$gdc(o[k],p,r);
else copy[p+k]=$gdc(o[k],p,r);
return copy;
}
if(o.constructor===Array){
var copy=[];
for(var i=0;i<o.length;i++) copy.push($gdc(o[i],p,r));
return copy;
}
if(o.constructor===Date){
var copy=new Date();
copy.setTime(o.getTime());
return copy;
}
if(o.constructor===RegExp){
var f="";
if(o.global) f+="g";
if(o.ignoreCase) f+="i";
if(o.multiline) f+="m";
return (new RegExp(o.source,f));
}
if(r&&typeof o==="function"){
if ( r == 1 ) return $gdc(o(),undefined, 2);
if ( r == 2 ) return o;
}
return null;
}
var nv_JSON={}
nv_JSON.nv_stringify=function(o){
JSON.stringify(o);
return JSON.stringify($gdc(o));
}
nv_JSON.nv_parse=function(o){
if(o===undefined) return undefined;
var t=JSON.parse(o);
return $gdc(t,'nv_');
}

function _af(p, a, r, c){
p.extraAttr = {"t_action": a, "t_rawid": r };
if ( typeof(c) != 'undefined' ) p.extraAttr.t_cid = c;
}

function _ai(i,p,e,me,r,c){var x=_grp(p,e,me);if(x)i.push(x);else{i.push('');_wp(me+':import:'+r+':'+c+': Path `'+p+'` not found from `'+me+'`.')}}
function _grp(p,e,me){if(p[0]!='/'){var mepart=me.split('/');mepart.pop();var ppart=p.split('/');for(var i=0;i<ppart.length;i++){if( ppart[i]=='..')mepart.pop();else if(!ppart[i]||ppart[i]=='.')continue;else mepart.push(ppart[i]);}p=mepart.join('/');}if(me[0]=='.'&&p[0]=='/')p='.'+p;if(e[p])return p;if(e[p+'.wxml'])return p+'.wxml';}
function _gd(p,c,e,d){if(!c)return;if(d[p][c])return d[p][c];for(var x=e[p].i.length-1;x>=0;x--){if(e[p].i[x]&&d[e[p].i[x]][c])return d[e[p].i[x]][c]};for(var x=e[p].ti.length-1;x>=0;x--){var q=_grp(e[p].ti[x],e,p);if(q&&d[q][c])return d[q][c]}var ii=_gapi(e,p);for(var x=0;x<ii.length;x++){if(ii[x]&&d[ii[x]][c])return d[ii[x]][c]}for(var k=e[p].j.length-1;k>=0;k--)if(e[p].j[k]){for(var q=e[e[p].j[k]].ti.length-1;q>=0;q--){var pp=_grp(e[e[p].j[k]].ti[q],e,p);if(pp&&d[pp][c]){return d[pp][c]}}}}
function _gapi(e,p){if(!p)return [];if($gaic[p]){return $gaic[p]};var ret=[],q=[],h=0,t=0,put={},visited={};q.push(p);visited[p]=true;t++;while(h<t){var a=q[h++];for(var i=0;i<e[a].ic.length;i++){var nd=e[a].ic[i];var np=_grp(nd,e,a);if(np&&!visited[np]){visited[np]=true;q.push(np);t++;}}for(var i=0;a!=p&&i<e[a].ti.length;i++){var ni=e[a].ti[i];var nm=_grp(ni,e,a);if(nm&&!put[nm]){put[nm]=true;ret.push(nm);}}}$gaic[p]=ret;return ret;}
var $ixc={};function _ic(p,ent,me,e,s,r,gg){var x=_grp(p,ent,me);ent[me].j.push(x);if(x){if($ixc[x]){_wp('-1:include:-1:-1: `'+p+'` is being included in a loop, will be stop.');return;}$ixc[x]=true;try{ent[x].f(e,s,r,gg)}catch(e){}$ixc[x]=false;}else{_wp(me+':include:-1:-1: Included path `'+p+'` not found from `'+me+'`.')}}
function _w(tn,f,line,c){_wp(f+':template:'+line+':'+c+': Template `'+tn+'` not found.');}function _ev(dom){var changed=false;delete dom.properities;delete dom.n;if(dom.children){do{changed=false;var newch = [];for(var i=0;i<dom.children.length;i++){var ch=dom.children[i];if( ch.tag=='virtual'){changed=true;for(var j=0;ch.children&&j<ch.children.length;j++){newch.push(ch.children[j]);}}else { newch.push(ch); } } dom.children = newch; }while(changed);for(var i=0;i<dom.children.length;i++){_ev(dom.children[i]);}} return dom; }
function _tsd( root )
{
if( root.tag == "wx-wx-scope" ) 
{
root.tag = "virtual";
root.wxCkey = "11";
root['wxScopeData'] = root.attr['wx:scope-data'];
delete root.n;
delete root.raw;
delete root.generics;
delete root.attr;
}
for( var i = 0 ; root.children && i < root.children.length ; i++ )
{
_tsd( root.children[i] );
}
return root;
}

var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx17 || [];
function gz$gwx17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_1)return __WXML_GLOBAL__.ops_cached.$gwx17_1
__WXML_GLOBAL__.ops_cached.$gwx17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'outerReductionItems']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'outerCouponItems']],[3,'length']],[1,0]]])
Z([3,'discount-detail'])
Z([3,'showDiscountDetailPopup'])
Z([3,'discount-content'])
Z([[2,'&&'],[[7],[3,'outerReductionItems']],[[2,'>'],[[6],[[7],[3,'outerReductionItems']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'outerReductionItems']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'outerCouponItems']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'outerCouponItems']],[[2,'>'],[[6],[[7],[3,'outerCouponItems']],[3,'length']],[1,0]]])
Z([[7],[3,'popupShow']])
Z(z[7])
Z([3,'handleAnimationEnd'])
Z([a,[3,'discount-detail-popup '],[[7],[3,'animationType']]])
Z([3,'popup-content'])
Z([[2,'&&'],[[7],[3,'popupReductionItems']],[[2,'>'],[[6],[[7],[3,'popupReductionItems']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'platformCoupons']],[[2,'>'],[[6],[[7],[3,'platformCoupons']],[3,'length']],[1,0]]])
Z([[7],[3,'platformCoupons']])
Z([[6],[[7],[3,'item']],[3,'couponTag']])
Z([[2,'>'],[[6],[[7],[3,'merchantCoupons']],[3,'length']],[1,0]])
Z([[7],[3,'merchantCoupons']])
Z([3,'coupon-item'])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'amount']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'canAssign']])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'canAssign']]])
})(__WXML_GLOBAL__.ops_cached.$gwx17_1);return __WXML_GLOBAL__.ops_cached.$gwx17_1
}
function gz$gwx17_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_2)return __WXML_GLOBAL__.ops_cached.$gwx17_2
__WXML_GLOBAL__.ops_cached.$gwx17_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'thead']],[3,'length']],[1,0]],[[2,'>'],[[6],[[7],[3,'tbody']],[3,'length']],[1,0]]])
Z([[7],[3,'desc']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_2);return __WXML_GLOBAL__.ops_cached.$gwx17_2
}
function gz$gwx17_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_3)return __WXML_GLOBAL__.ops_cached.$gwx17_3
__WXML_GLOBAL__.ops_cached.$gwx17_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'hintMsg']],[[7],[3,'closeTips']]])
Z([3,'jump'])
Z([3,'tips-content'])
Z([a,[3,'border-radius: '],[[7],[3,'borderRadius']],[3,'rpx; background-color: '],[[7],[3,'backgroundColor']]])
Z([[7],[3,'iconUrl']])
Z([[7],[3,'showCloseIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_3);return __WXML_GLOBAL__.ops_cached.$gwx17_3
}
function gz$gwx17_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_4)return __WXML_GLOBAL__.ops_cached.$gwx17_4
__WXML_GLOBAL__.ops_cached.$gwx17_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'placeInfo']])
Z([3,'practice-driving-place'])
Z([[2,'!'],[[6],[[7],[3,'placeInfo']],[3,'shopInvalidText']]])
Z([3,'content'])
Z([[6],[[7],[3,'placeInfo']],[3,'shopImg']])
Z([3,'right'])
Z([[6],[[7],[3,'placeInfo']],[3,'shopName']])
Z([3,'place-distance'])
Z([[6],[[7],[3,'placeInfo']],[3,'distance']])
Z([[2,'&&'],[[6],[[7],[3,'placeInfo']],[3,'address']],[[6],[[7],[3,'placeInfo']],[3,'distance']]])
Z([[6],[[7],[3,'placeInfo']],[3,'address']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_4);return __WXML_GLOBAL__.ops_cached.$gwx17_4
}
function gz$gwx17_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_5)return __WXML_GLOBAL__.ops_cached.$gwx17_5
__WXML_GLOBAL__.ops_cached.$gwx17_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'openPromoDesk']])
Z([3,'promodesk_mask'])
Z([3,'fetch'])
Z([3,'promodesk_container'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'category']],[1,1]],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'shopData']],[3,'init']],[[2,'!'],[[6],[[7],[3,'listShop']],[3,'length']]]],[[2,'!'],[[6],[[7],[3,'listShopUnusable']],[3,'length']]]],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'init']],[[2,'!'],[[6],[[7],[3,'list']],[3,'length']]]],[[2,'!'],[[6],[[7],[3,'listUnusable']],[3,'length']]]],[[2,'||'],[[2,'==='],[[7],[3,'category']],[1,0]],[[2,'!'],[[2,'||'],[[6],[[7],[3,'listShop']],[3,'length']],[[6],[[7],[3,'listShopUnusable']],[3,'length']]]]]]])
Z([3,'cursor'])
Z([3,'list'])
Z([[4],[[5],[[5],[[5],[[5],[[7],[3,'list']]],[[7],[3,'listUnusable']]],[[7],[3,'listShop']]],[[7],[3,'listShopUnusable']]]])
Z(z[5])
Z([[2,'&&'],[[6],[[7],[3,'list']],[3,'length']],[[2,'?:'],[[2,'==='],[[7],[3,'category']],[1,0]],[[2,'<'],[[7],[3,'cursor']],[1,2]],[[2,'&&'],[[2,'<'],[[7],[3,'cursor']],[1,4]],[[2,'||'],[[2,'!=='],[[7],[3,'category']],[1,1]],[[2,'>='],[[7],[3,'cursor']],[1,2]]]]]])
Z([3,'item'])
Z([[7],[3,'list']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([3,'selectHandler'])
Z([3,'list_item'])
Z([[7],[3,'item']])
Z([[2,'||'],[[2,'=='],[[7],[3,'cursor']],[1,0]],[[2,'=='],[[7],[3,'cursor']],[1,2]]])
Z([3,'left'])
Z([[6],[[6],[[7],[3,'item']],[3,'amountDetail']],[1,1]])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'thresholdFlag']]])
})(__WXML_GLOBAL__.ops_cached.$gwx17_5);return __WXML_GLOBAL__.ops_cached.$gwx17_5
}
function gz$gwx17_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_6)return __WXML_GLOBAL__.ops_cached.$gwx17_6
__WXML_GLOBAL__.ops_cached.$gwx17_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'shop-selector'])
Z([3,'handleTargetShopClick'])
Z([3,'shop-selector-entry border-bottom'])
Z([[6],[[7],[3,'targetShop']],[3,'name']])
Z([[2,'!'],[[6],[[7],[3,'targetShop']],[3,'name']]])
Z([[6],[[7],[3,'targetShop']],[3,'branchName']])
Z([[2,'&&'],[[7],[3,'shopList']],[[2,'>'],[[6],[[7],[3,'shopList']],[3,'length']],[1,1]]])
Z([[7],[3,'shopList']])
Z([[7],[3,'index']])
Z([3,'handleTargetShopSelect'])
Z([3,'shop-item border-bottom'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'branchName']])
Z([[6],[[7],[3,'item']],[3,'mainRegionName']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_6);return __WXML_GLOBAL__.ops_cached.$gwx17_6
}
function gz$gwx17_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_7)return __WXML_GLOBAL__.ops_cached.$gwx17_7
__WXML_GLOBAL__.ops_cached.$gwx17_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'rules']],[3,'ruleList']],[[6],[[6],[[7],[3,'rules']],[3,'ruleList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx17_7);return __WXML_GLOBAL__.ops_cached.$gwx17_7
}
function gz$gwx17_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_8)return __WXML_GLOBAL__.ops_cached.$gwx17_8
__WXML_GLOBAL__.ops_cached.$gwx17_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showMe']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_8);return __WXML_GLOBAL__.ops_cached.$gwx17_8
}
function gz$gwx17_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_9)return __WXML_GLOBAL__.ops_cached.$gwx17_9
__WXML_GLOBAL__.ops_cached.$gwx17_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'formSubmit'])
Z([3,'true'])
Z([[2,'&&'],[[7],[3,'promos']],[[6],[[7],[3,'promos']],[3,'length']]])
Z([3,'promo'])
Z([[7],[3,'promos']])
Z([[7],[3,'index']])
Z([3,'right'])
Z([[2,'&&'],[[6],[[7],[3,'promo']],[3,'showpromoamount']],[[6],[[7],[3,'promo']],[3,'labeltext']]])
Z([[6],[[7],[3,'promo']],[3,'memotext']])
Z([3,'coupon-info border-bottom'])
Z([[7],[3,'shopcoupon']])
Z([[2,'&&'],[[7],[3,'promoState']],[[6],[[7],[3,'promoState']],[3,'totalpromoamount']]])
Z([[7],[3,'dealGroupId']])
Z([3,'handleTargetShopChange'])
Z(z[13])
Z([[7],[3,'targetShop']])
Z([[2,'!'],[[7],[3,'hasNotifyMobile']]])
Z([[7],[3,'hasNotifyMobile']])
Z([[7],[3,'buyRules']])
Z([[6],[[7],[3,'promodeskConfig']],[3,'autoMode']])
Z([3,'promodeskErrorHandler'])
Z([3,'promodeskSeletedHandler'])
Z([[7],[3,'category']])
Z([[7],[3,'cityId']])
Z([[2,'?:'],[[2,'=='],[[7],[3,'category']],[1,0]],[[6],[[7],[3,'couponInfo']],[3,'id']],[[2,'?:'],[[2,'=='],[[7],[3,'category']],[1,1]],[[6],[[7],[3,'shopcouponselect']],[3,'id']],[[6],[[7],[3,'couponInfo']],[3,'id']]]])
Z([[6],[[7],[3,'promodeskConfig']],[3,'env']])
Z([[7],[3,'showPromoDesk']])
Z([1,1])
Z([[6],[[7],[3,'orderInfo']],[3,'price']])
Z([[6],[[7],[3,'orderInfo']],[3,'dealGroupId']])
Z([[2,'&&'],[[7],[3,'promoState']],[[6],[[7],[3,'promoState']],[3,'promocipher']]])
Z([[7],[3,'num']])
Z([[7],[3,'token']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_9);return __WXML_GLOBAL__.ops_cached.$gwx17_9
}
function gz$gwx17_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_10)return __WXML_GLOBAL__.ops_cached.$gwx17_10
__WXML_GLOBAL__.ops_cached.$gwx17_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTopParent']])
Z([[2,'?:'],[[7],[3,'popupShow']],[1,'body-fixed'],[1,'']])
Z([3,'topParent'])
Z([[2,'?:'],[[7],[3,'showCommonDeal']],[1,'display: block'],[1,'display: none']])
Z([[7],[3,'generalTipOptions']])
Z([[2,'&&'],[[7],[3,'isError']],[[7],[3,'infoError']]])
Z([3,'handleReLoad'])
Z([[7],[3,'infoError']])
Z([[7],[3,'showCall']])
Z([3,'closevphonemodel'])
Z([3,'reject'])
Z([3,'resolve'])
Z([[7],[3,'cityId']])
Z([[7],[3,'dealId']])
Z([[7],[3,'env']])
Z([[6],[[7],[3,'options']],[3,'shopId']])
Z([[6],[[7],[3,'options']],[3,'shopUuid']])
Z([1,'14'])
Z([[7],[3,'token']])
Z([[7],[3,'wechatFingerprint']])
Z([3,'rainbow'])
Z([[7],[3,'loadOptions']])
Z([3,'handlePopupChange'])
Z([[7],[3,'discountDetailOptions']])
Z([[9],[[9],[[9],[[8],'dealid',[[7],[3,'dealGroupId']]],[[8],'cityid',[[7],[3,'cityId']]]],[[8],'shopid',[[7],[3,'shopId']]]],[[8],'shopuuid',[[7],[3,'shopUuid']]]])
Z([[7],[3,'showPinDeal']])
Z([[2,'&&'],[[6],[[7],[3,'dealGroupInfo']],[3,'tags']],[[6],[[6],[[7],[3,'dealGroupInfo']],[3,'tags']],[3,'length']]])
Z([[2,'?:'],[[7],[3,'showPinDeal']],[[6],[[7],[3,'pinDealData']],[3,'tags']],[[6],[[7],[3,'dealGroupInfo']],[3,'tags']]])
Z([[7],[3,'index']])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z([[9],[[9],[[9],[[8],'dealId',[[7],[3,'dealGroupId']]],[[8],'cityId',[[7],[3,'cityId']]]],[[8],'shopId',[[7],[3,'shopId']]]],[[8],'shopUuid',[[7],[3,'shopUuid']]]])
Z([3,'tuan'])
Z([[6],[[7],[3,'dealGroupInfo']],[3,'shop']])
Z([3,'shop-suit'])
Z([[2,'>'],[[6],[[6],[[7],[3,'dealGroupInfo']],[3,'shop']],[3,'count']],[1,1]])
Z([[2,'!'],[[7],[3,'hideAddrEnable']]])
Z([[6],[[7],[3,'dealGroupInfo']],[3,'dealTemplateInfo']])
Z(z[28])
Z([3,'deal-template-info'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([[2,'||'],[[6],[[7],[3,'groupDetail']],[3,'dealStructInfo']],[[6],[[7],[3,'groupDetail']],[3,'optionalGroups']]])
Z([3,'group-detail-wrapper'])
Z([3,'group'])
Z([[6],[[7],[3,'groupDetail']],[3,'dealStructInfo']])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'marketPriceHided']]],[[6],[[7],[3,'group']],[3,'price']]],[[6],[[7],[3,'group']],[3,'copies']]])
Z([3,'sub-info flex-end'])
Z([[6],[[7],[3,'group']],[3,'copies']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'marketPriceHided']]],[[6],[[7],[3,'group']],[3,'price']]],[[6],[[7],[3,'group']],[3,'copies']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'marketPriceHided']]],[[6],[[7],[3,'group']],[3,'price']]])
Z([3,'optionalGroup'])
Z([[6],[[7],[3,'groupDetail']],[3,'optionalGroups']])
Z([3,'optionalInfo'])
Z([[6],[[7],[3,'optionalGroup']],[3,'dealStructInfo']])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'marketPriceHided']]],[[6],[[7],[3,'optionalInfo']],[3,'price']]],[[6],[[7],[3,'optionalInfo']],[3,'copies']]])
Z(z[45])
Z([[6],[[7],[3,'optionalInfo']],[3,'copies']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'marketPriceHided']]],[[6],[[7],[3,'optionalInfo']],[3,'price']]],[[6],[[7],[3,'optionalInfo']],[3,'copies']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'marketPriceHided']]],[[6],[[7],[3,'optionalInfo']],[3,'price']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'marketPriceHided']]],[[6],[[7],[3,'groupDetail']],[3,'marketPrice']]])
Z([3,'dp'])
Z([[7],[3,'feeDetail']])
Z([[6],[[7],[3,'groupDetail']],[3,'structAttrs']])
Z([[6],[[7],[3,'groupDetail']],[3,'desc']])
Z(z[62])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'useNative']],[1,1]])
Z([[6],[[6],[[7],[3,'item']],[3,'content']],[3,'children']])
Z([[8],'wxParseData',[[6],[[6],[[7],[3,'item']],[3,'content']],[3,'child']]])
Z([3,'wxParse'])
Z(z[59])
Z(z[60])
Z([[2,'||'],[[6],[[7],[3,'practiceDrivingPlaceData']],[3,'shopId']],[[6],[[7],[3,'practiceDrivingPlaceData']],[3,'shopuuid']]])
Z([[7],[3,'practiceDrivingPlaceData']])
Z([[6],[[7],[3,'imageTextDetail']],[3,'contents']])
Z([3,'contentStruct'])
Z(z[72])
Z([3,'imageTextContainer'])
Z([3,'mainContentTemplate'])
Z([[2,'==='],[[6],[[7],[3,'contentItem']],[3,'type']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'contentItem']],[3,'type']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'contentItem']],[3,'type']],[1,2]])
Z([3,'idx'])
Z([3,'contentItem'])
Z([[6],[[7],[3,'contentStruct']],[3,'contents']])
Z([3,'clearFontHeight'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'contentStruct']],[3,'fold']],[[7],[3,'foldImageText']]],[[2,'<'],[[7],[3,'idx']],[[6],[[7],[3,'contentStruct']],[3,'foldThreshold']]]])
Z([[8],'contentItem',[[7],[3,'contentItem']]])
Z(z[76])
Z([[2,'&&'],[[6],[[7],[3,'contentStruct']],[3,'fold']],[[2,'!'],[[7],[3,'foldImageText']]]])
Z(z[85])
Z(z[76])
Z([[2,'!'],[[6],[[7],[3,'contentStruct']],[3,'fold']]])
Z(z[85])
Z(z[76])
Z([[2,'&&'],[[6],[[7],[3,'contentStruct']],[3,'fold']],[[2,'>'],[[6],[[6],[[7],[3,'contentStruct']],[3,'contents']],[3,'length']],[[6],[[7],[3,'contentStruct']],[3,'foldThreshold']]]])
Z([[7],[3,'foldImageText']])
Z([[2,'!'],[[7],[3,'foldImageText']]])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z([3,'onHorizontalScroll'])
Z([3,'findLazyLoadComponents'])
Z([3,'btnClickHandler'])
Z([[7],[3,'reviewListParams']])
Z(z[100])
Z(z[101])
Z([[7],[3,'dealGroupId']])
Z([3,'midas-dp-deal-list'])
Z([3,'60020'])
Z([[7],[3,'showBar']])
Z([[7],[3,'barQuery']])
Z([a,[3,'bottom border-top '],[[2,'?:'],[[7],[3,'isIpx']],[1,'fix-iphonex-button'],[1,'']]])
Z(z[25])
Z([[7],[3,'imUrl']])
Z([[7],[3,'Logged']])
Z([[6],[[7],[3,'pinDealData']],[3,'buttonList']])
Z(z[28])
Z([3,'pinButtonClick'])
Z([3,'pin-button'])
Z([[6],[[7],[3,'item']],[3,'tag']])
Z([[6],[[7],[3,'item']],[3,'clickUrl']])
Z([[6],[[7],[3,'item']],[3,'priceTip']])
Z(z[115])
Z(z[28])
Z(z[117])
Z(z[118])
Z(z[119])
Z(z[120])
Z([3,'getPhoneNumber'])
Z(z[121])
Z([3,'left-price'])
Z([[2,'&&'],[[6],[[7],[3,'dealGroupInfo']],[3,'reduction']],[[6],[[6],[[7],[3,'dealGroupInfo']],[3,'reduction']],[3,'tag']]])
Z([[2,'!'],[[7],[3,'marketPriceHided']]])
Z([3,'submit'])
Z(z[113])
Z(z[114])
Z([3,'tapSubmit'])
Z([3,'biz_dp_plat_groupbuy'])
Z([[6],[[7],[3,'dealGroupInfo']],[3,'categoryId']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'dealGroupInfo']],[3,'deals']],[[2,'>'],[[6],[[6],[[7],[3,'dealGroupInfo']],[3,'deals']],[3,'length']],[1,1]]],[[7],[3,'isSelect']]])
Z([[7],[3,'showPinRule']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_10);return __WXML_GLOBAL__.ops_cached.$gwx17_10
}
function gz$gwx17_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_11)return __WXML_GLOBAL__.ops_cached.$gwx17_11
__WXML_GLOBAL__.ops_cached.$gwx17_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'listView']])
Z([3,'reload'])
Z([3,'reachBottom'])
Z([[7],[3,'reachBottom']])
Z([3,'list-card'])
Z([[2,'&&'],[[6],[[7],[3,'listView']],[3,'list']],[[6],[[6],[[7],[3,'listView']],[3,'list']],[3,'length']]])
Z([[6],[[7],[3,'listView']],[3,'list']])
Z([[7],[3,'index']])
Z([3,'openShop'])
Z([3,'shopItem'])
Z([[6],[[7],[3,'item']],[3,'shopUuid']])
Z([3,'info'])
Z([[6],[[7],[3,'item']],[3,'branchName']])
Z([[6],[[7],[3,'item']],[3,'avgPrice']])
Z([3,'other'])
Z([[6],[[7],[3,'item']],[3,'adShop']])
Z([[2,'!'],[[7],[3,'idVaccine']]])
})(__WXML_GLOBAL__.ops_cached.$gwx17_11);return __WXML_GLOBAL__.ops_cached.$gwx17_11
}
function gz$gwx17_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_12)return __WXML_GLOBAL__.ops_cached.$gwx17_12
__WXML_GLOBAL__.ops_cached.$gwx17_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wxParseVideo'])
Z([3,'wxParseA'])
Z([3,'wxParseImg'])
Z([3,'wxParseTable'])
Z([3,'wxParse'])
Z([[7],[3,'wxParseData']])
Z([3,''])
Z([[8],'item',[[7],[3,'item']]])
Z([3,'wxParse0'])
Z(z[8])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'node']],[1,'element']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'button']])
Z([3,'item'])
Z([[6],[[7],[3,'item']],[3,'child']])
Z(z[6])
Z(z[7])
Z([3,'wxParse1'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'li']])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[16])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'video']])
Z(z[7])
Z(z[0])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'img']])
Z(z[7])
Z(z[2])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'a']])
Z(z[7])
Z(z[1])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tag']],[1,'table']])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[16])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'tagType']],[1,'block']])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[16])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[16])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'node']],[1,'text']])
Z(z[16])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z([3,'wxParse2'])
Z(z[17])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[57])
Z(z[23])
Z(z[7])
Z(z[0])
Z(z[26])
Z(z[7])
Z(z[2])
Z(z[29])
Z(z[7])
Z(z[1])
Z(z[38])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[57])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[57])
Z(z[49])
Z(z[57])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z([3,'wxParse3'])
Z(z[17])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[92])
Z(z[23])
Z(z[7])
Z(z[0])
Z(z[26])
Z(z[7])
Z(z[2])
Z(z[29])
Z(z[7])
Z(z[1])
Z(z[38])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[92])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[92])
Z(z[49])
Z(z[92])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z([3,'wxParse4'])
Z(z[17])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[127])
Z(z[23])
Z(z[7])
Z(z[0])
Z(z[26])
Z(z[7])
Z(z[2])
Z(z[29])
Z(z[7])
Z(z[1])
Z(z[38])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[127])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[127])
Z(z[49])
Z(z[127])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z([3,'wxParse5'])
Z(z[17])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[162])
Z(z[23])
Z(z[7])
Z(z[0])
Z(z[26])
Z(z[7])
Z(z[2])
Z(z[29])
Z(z[7])
Z(z[1])
Z(z[38])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[162])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[162])
Z(z[49])
Z(z[162])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z([3,'wxParse6'])
Z(z[17])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[197])
Z(z[23])
Z(z[7])
Z(z[0])
Z(z[26])
Z(z[7])
Z(z[2])
Z(z[29])
Z(z[7])
Z(z[1])
Z(z[38])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[197])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[197])
Z(z[49])
Z(z[197])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z([3,'wxParse7'])
Z(z[17])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[232])
Z(z[23])
Z(z[7])
Z(z[0])
Z(z[26])
Z(z[7])
Z(z[2])
Z(z[29])
Z(z[7])
Z(z[1])
Z(z[38])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[232])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[232])
Z(z[49])
Z(z[232])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z([3,'wxParse8'])
Z(z[17])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[267])
Z(z[23])
Z(z[7])
Z(z[0])
Z(z[26])
Z(z[7])
Z(z[2])
Z(z[29])
Z(z[7])
Z(z[1])
Z(z[38])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[267])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[267])
Z(z[49])
Z(z[267])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z([3,'wxParse9'])
Z(z[17])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[302])
Z(z[23])
Z(z[7])
Z(z[0])
Z(z[26])
Z(z[7])
Z(z[2])
Z(z[29])
Z(z[7])
Z(z[1])
Z(z[38])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[302])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[302])
Z(z[49])
Z(z[302])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z([3,'wxParse10'])
Z(z[17])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[337])
Z(z[23])
Z(z[7])
Z(z[0])
Z(z[26])
Z(z[7])
Z(z[2])
Z(z[29])
Z(z[7])
Z(z[1])
Z(z[38])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[337])
Z(z[12])
Z(z[13])
Z(z[6])
Z(z[7])
Z(z[337])
Z(z[49])
})(__WXML_GLOBAL__.ops_cached.$gwx17_12);return __WXML_GLOBAL__.ops_cached.$gwx17_12
}
__WXML_GLOBAL__.ops_set.$gwx17=z;
__WXML_GLOBAL__.ops_init.$gwx17=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/tuan/components/discount-detail/index.wxml','./packages/tuan/components/fee-detail/index.wxml','./packages/tuan/components/general-tip/index.wxml','./packages/tuan/components/practice-driving-place/index.wxml','./packages/tuan/components/promodesk/index.wxml','./packages/tuan/components/shop-selector/index.wxml','./packages/tuan/components/submit-rules/index.wxml','./packages/tuan/components/times-card/times-card.wxml','./packages/tuan/pages/ordersubmit/ordersubmit.wxml','./packages/tuan/pages/tuandetail/tuandetail.wxml','../../utils/wxParse.wxml','./packages/tuan/pages/tuanshoplist/tuanshoplist.wxml','./packages/tuan/utils/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var cF=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,4,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,5,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(cF,cI)
if(_oz(z,6,e,s,gg)){cI.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
_(xC,cF)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,8,e,s,gg)){fE.wxVkey=1
var oJ=_mz(z,'view',['bindanimationend',9,'class',1],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',11,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,12,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,13,e,s,gg)){tM.wxVkey=1
var bO=_v()
_(tM,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
if(_oz(z,15,oR,xQ,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
return fS
}
bO.wxXCkey=2
_2z(z,14,oP,e,s,gg,bO,'item','index','')
}
var eN=_v()
_(lK,eN)
if(_oz(z,16,e,s,gg)){eN.wxVkey=1
var oV=_v()
_(eN,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_n('view')
_rz(z,e2,'class',18,lY,oX,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,19,lY,oX,gg)){b3.wxVkey=1
}
var o4=_v()
_(e2,o4)
if(_oz(z,20,lY,oX,gg)){o4.wxVkey=1
}
var x5=_v()
_(e2,x5)
if(_oz(z,21,lY,oX,gg)){x5.wxVkey=1
}
b3.wxXCkey=1
o4.wxXCkey=1
x5.wxXCkey=1
_(aZ,e2)
return aZ
}
oV.wxXCkey=2
_2z(z,17,cW,e,s,gg,oV,'item','index','')
}
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(oJ,lK)
_(fE,oJ)
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx17_2()
var f7=_v()
_(r,f7)
if(_oz(z,0,e,s,gg)){f7.wxVkey=1
var c8=_v()
_(f7,c8)
if(_oz(z,1,e,s,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
}
f7.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx17_3()
var o0=_v()
_(r,o0)
if(_oz(z,0,e,s,gg)){o0.wxVkey=1
var cAB=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,4,e,s,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,5,e,s,gg)){lCB.wxVkey=1
}
oBB.wxXCkey=1
lCB.wxXCkey=1
_(o0,cAB)
}
o0.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx17_4()
var tEB=_v()
_(r,tEB)
if(_oz(z,0,e,s,gg)){tEB.wxVkey=1
var eFB=_n('view')
_rz(z,eFB,'class',1,e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,2,e,s,gg)){bGB.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',3,e,s,gg)
var xIB=_v()
_(oHB,xIB)
if(_oz(z,4,e,s,gg)){xIB.wxVkey=1
}
var oJB=_n('view')
_rz(z,oJB,'class',5,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,6,e,s,gg)){fKB.wxVkey=1
}
var cLB=_n('view')
_rz(z,cLB,'class',7,e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,8,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,9,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(cLB,cOB)
if(_oz(z,10,e,s,gg)){cOB.wxVkey=1
}
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
_(oJB,cLB)
fKB.wxXCkey=1
_(oHB,oJB)
xIB.wxXCkey=1
_(bGB,oHB)
}
else{bGB.wxVkey=2
}
bGB.wxXCkey=1
_(tEB,eFB)
}
tEB.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx17_5()
var lQB=_v()
_(r,lQB)
if(_oz(z,0,e,s,gg)){lQB.wxVkey=1
var aRB=_n('view')
_rz(z,aRB,'class',1,e,s,gg)
var tSB=_mz(z,'scroll-view',['scrollY',-1,'bindscrolltolower',2,'class',1],[],e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,4,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(tSB,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_v()
_(fYB,h1B)
if(_oz(z,9,oXB,xWB,gg)){h1B.wxVkey=1
var o2B=_v()
_(h1B,o2B)
var c3B=function(l5B,o4B,a6B,gg){
var e8B=_mz(z,'view',['bindtap',13,'class',1,'data-item',2,'data-usable',3],[],l5B,o4B,gg)
var b9B=_n('view')
_rz(z,b9B,'class',17,l5B,o4B,gg)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,18,l5B,o4B,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(b9B,xAC)
if(_oz(z,19,l5B,o4B,gg)){xAC.wxVkey=1
}
o0B.wxXCkey=1
xAC.wxXCkey=1
_(e8B,b9B)
_(a6B,e8B)
return a6B
}
o2B.wxXCkey=2
_2z(z,11,c3B,oXB,xWB,gg,o2B,'item','index','{{item.id}}')
}
h1B.wxXCkey=1
return fYB
}
bUB.wxXCkey=2
_2z(z,7,oVB,e,s,gg,bUB,'list','cursor','cursor')
eTB.wxXCkey=1
_(aRB,tSB)
var oBC=_n('slot')
_(aRB,oBC)
_(lQB,aRB)
}
lQB.wxXCkey=1
lQB.wxXCkey=3
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx17_6()
var cDC=_n('view')
_rz(z,cDC,'class',0,e,s,gg)
var hEC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oFC=_v()
_(hEC,oFC)
if(_oz(z,3,e,s,gg)){oFC.wxVkey=1
}
var cGC=_v()
_(hEC,cGC)
if(_oz(z,4,e,s,gg)){cGC.wxVkey=1
var lIC=_v()
_(cGC,lIC)
if(_oz(z,5,e,s,gg)){lIC.wxVkey=1
}
lIC.wxXCkey=1
}
var oHC=_v()
_(hEC,oHC)
if(_oz(z,6,e,s,gg)){oHC.wxVkey=1
}
oFC.wxXCkey=1
cGC.wxXCkey=1
oHC.wxXCkey=1
_(cDC,hEC)
var aJC=_v()
_(cDC,aJC)
var tKC=function(bMC,eLC,oNC,gg){
var oPC=_mz(z,'view',['bindtap',9,'class',1,'data-item',2],[],bMC,eLC,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,12,bMC,eLC,gg)){fQC.wxVkey=1
}
var cRC=_v()
_(oPC,cRC)
if(_oz(z,13,bMC,eLC,gg)){cRC.wxVkey=1
}
fQC.wxXCkey=1
cRC.wxXCkey=1
_(oNC,oPC)
return oNC
}
aJC.wxXCkey=2
_2z(z,7,tKC,e,s,gg,aJC,'item','index','{{index}}')
_(r,cDC)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx17_7()
var oTC=_v()
_(r,oTC)
if(_oz(z,0,e,s,gg)){oTC.wxVkey=1
}
oTC.wxXCkey=1
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx17_8()
var oVC=_v()
_(r,oVC)
if(_oz(z,0,e,s,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx17_9()
var aXC=_v()
_(r,aXC)
if(_oz(z,0,e,s,gg)){aXC.wxVkey=1
var tYC=_mz(z,'form',['bindsubmit',1,'reportSubmit',1],[],e,s,gg)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,3,e,s,gg)){eZC.wxVkey=1
var o4C=_v()
_(eZC,o4C)
var f5C=function(h7C,c6C,o8C,gg){
var o0C=_n('view')
_rz(z,o0C,'class',7,h7C,c6C,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,8,h7C,c6C,gg)){lAD.wxVkey=1
}
var aBD=_v()
_(o0C,aBD)
if(_oz(z,9,h7C,c6C,gg)){aBD.wxVkey=1
}
lAD.wxXCkey=1
aBD.wxXCkey=1
_(o8C,o0C)
return o8C
}
o4C.wxXCkey=2
_2z(z,5,f5C,e,s,gg,o4C,'promo','index','{{index}}')
}
var tCD=_n('view')
_rz(z,tCD,'class',10,e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,11,e,s,gg)){eDD.wxVkey=1
}
var bED=_v()
_(tCD,bED)
if(_oz(z,12,e,s,gg)){bED.wxVkey=1
}
eDD.wxXCkey=1
bED.wxXCkey=1
_(tYC,tCD)
var b1C=_v()
_(tYC,b1C)
if(_oz(z,13,e,s,gg)){b1C.wxVkey=1
var oFD=_mz(z,'shop-selector',['bind:change',14,'dealGroupId',1,'targetShop',2],[],e,s,gg)
_(b1C,oFD)
}
var o2C=_v()
_(tYC,o2C)
if(_oz(z,17,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(tYC,x3C)
if(_oz(z,18,e,s,gg)){x3C.wxVkey=1
}
var xGD=_n('submit-rules')
_rz(z,xGD,'rules',19,e,s,gg)
_(tYC,xGD)
var oHD=_mz(z,'promodesk',['autoMode',20,'bindexceptionhandler',1,'bindselectedcoupon',2,'category',3,'cityid',4,'curCouponId',5,'env',6,'openPromoDesk',7,'preFetchCat',8,'price',9,'productId',10,'promocipher',11,'quantity',12,'token',13],[],e,s,gg)
_(tYC,oHD)
eZC.wxXCkey=1
b1C.wxXCkey=1
b1C.wxXCkey=3
o2C.wxXCkey=1
x3C.wxXCkey=1
_(aXC,tYC)
}
aXC.wxXCkey=1
aXC.wxXCkey=3
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["mainContentTemplate"]=function(e,s,r,gg){
var z=gz$gwx17_10()
var b=x[9]+':mainContentTemplate'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/pages/tuandetail/tuandetail.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,77,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,78,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(r,oD)
if(_oz(z,79,e,s,gg)){oD.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx17_10()
var cJD=e_[x[9]].i
_ai(cJD,x[10],e_,x[9],1,1)
var hKD=_v()
_(r,hKD)
if(_oz(z,0,e,s,gg)){hKD.wxVkey=1
var oLD=_mz(z,'top-parent',['class',1,'id',1,'style',2],[],e,s,gg)
var oND=_n('general-tip')
_rz(z,oND,'options',4,e,s,gg)
_(oLD,oND)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,5,e,s,gg)){cMD.wxVkey=1
var lOD=_mz(z,'exception',['bindexceptionevent',6,'exceptionDetail',1],[],e,s,gg)
_(cMD,lOD)
}
else{cMD.wxVkey=2
var aPD=_v()
_(cMD,aPD)
if(_oz(z,8,e,s,gg)){aPD.wxVkey=1
var fWD=_mz(z,'virtualphonenumber',['bind:close',9,'bind:reject',1,'bind:resolve',2,'cityid',3,'dealid',4,'env',5,'shopid',6,'shopuuid',7,'sourcecode',8,'token',9,'wechatFingerprint',10],[],e,s,gg)
_(aPD,fWD)
}
var cXD=_mz(z,'rainbow',['class',20,'loadOptions',1],[],e,s,gg)
_(cMD,cXD)
var hYD=_mz(z,'discount-detail',['bind:popupchange',22,'options',1],[],e,s,gg)
_(cMD,hYD)
var oZD=_n('times-card')
_rz(z,oZD,'options',24,e,s,gg)
_(cMD,oZD)
var tQD=_v()
_(cMD,tQD)
if(_oz(z,25,e,s,gg)){tQD.wxVkey=1
}
var eRD=_v()
_(cMD,eRD)
if(_oz(z,26,e,s,gg)){eRD.wxVkey=1
var c1D=_v()
_(eRD,c1D)
var o2D=function(a4D,l3D,t5D,gg){
var b7D=_v()
_(t5D,b7D)
if(_oz(z,29,a4D,l3D,gg)){b7D.wxVkey=1
}
b7D.wxXCkey=1
return t5D
}
c1D.wxXCkey=2
_2z(z,27,o2D,e,s,gg,c1D,'item','index','{{index}}')
}
var o8D=_mz(z,'shop-dis-card',['options',30,'page',1],[],e,s,gg)
_(cMD,o8D)
var bSD=_v()
_(cMD,bSD)
if(_oz(z,32,e,s,gg)){bSD.wxVkey=1
var x9D=_n('view')
_rz(z,x9D,'class',33,e,s,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,34,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,35,e,s,gg)){fAE.wxVkey=1
}
o0D.wxXCkey=1
fAE.wxXCkey=1
_(bSD,x9D)
}
var cBE=_v()
_(cMD,cBE)
var hCE=function(cEE,oDE,oFE,gg){
var aHE=_n('view')
_rz(z,aHE,'class',38,cEE,oDE,gg)
var tIE=_v()
_(aHE,tIE)
if(_oz(z,39,cEE,oDE,gg)){tIE.wxVkey=1
var eJE=_v()
_(tIE,eJE)
if(_oz(z,40,cEE,oDE,gg)){eJE.wxVkey=1
var xME=_n('view')
_rz(z,xME,'class',41,cEE,oDE,gg)
var hQE=_v()
_(xME,hQE)
var oRE=function(oTE,cSE,lUE,gg){
var tWE=_v()
_(lUE,tWE)
if(_oz(z,44,oTE,cSE,gg)){tWE.wxVkey=1
var eXE=_n('view')
_rz(z,eXE,'class',45,oTE,cSE,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,46,oTE,cSE,gg)){bYE.wxVkey=1
}
var oZE=_v()
_(eXE,oZE)
if(_oz(z,47,oTE,cSE,gg)){oZE.wxVkey=1
}
var x1E=_v()
_(eXE,x1E)
if(_oz(z,48,oTE,cSE,gg)){x1E.wxVkey=1
}
bYE.wxXCkey=1
oZE.wxXCkey=1
x1E.wxXCkey=1
_(tWE,eXE)
}
tWE.wxXCkey=1
return lUE
}
hQE.wxXCkey=2
_2z(z,43,oRE,cEE,oDE,gg,hQE,'group','index','')
var o2E=_v()
_(xME,o2E)
var f3E=function(h5E,c4E,o6E,gg){
var o8E=_v()
_(o6E,o8E)
var l9E=function(tAF,a0E,eBF,gg){
var oDF=_v()
_(eBF,oDF)
if(_oz(z,53,tAF,a0E,gg)){oDF.wxVkey=1
var xEF=_n('view')
_rz(z,xEF,'class',54,tAF,a0E,gg)
var oFF=_v()
_(xEF,oFF)
if(_oz(z,55,tAF,a0E,gg)){oFF.wxVkey=1
}
var fGF=_v()
_(xEF,fGF)
if(_oz(z,56,tAF,a0E,gg)){fGF.wxVkey=1
}
var cHF=_v()
_(xEF,cHF)
if(_oz(z,57,tAF,a0E,gg)){cHF.wxVkey=1
}
oFF.wxXCkey=1
fGF.wxXCkey=1
cHF.wxXCkey=1
_(oDF,xEF)
}
oDF.wxXCkey=1
return eBF
}
o8E.wxXCkey=2
_2z(z,52,l9E,h5E,c4E,gg,o8E,'optionalInfo','index','')
return o6E
}
o2E.wxXCkey=2
_2z(z,50,f3E,cEE,oDE,gg,o2E,'optionalGroup','index','')
var oNE=_v()
_(xME,oNE)
if(_oz(z,58,cEE,oDE,gg)){oNE.wxVkey=1
}
var hIF=_mz(z,'fee-detail',['channel',59,'data',1],[],cEE,oDE,gg)
_(xME,hIF)
var fOE=_v()
_(xME,fOE)
if(_oz(z,61,cEE,oDE,gg)){fOE.wxVkey=1
}
var cPE=_v()
_(xME,cPE)
if(_oz(z,62,cEE,oDE,gg)){cPE.wxVkey=1
var oJF=_n('rich-text')
_rz(z,oJF,'nodes',63,cEE,oDE,gg)
_(cPE,oJF)
}
oNE.wxXCkey=1
fOE.wxXCkey=1
cPE.wxXCkey=1
cPE.wxXCkey=3
_(eJE,xME)
}
else{eJE.wxVkey=2
var cKF=_v()
_(eJE,cKF)
if(_oz(z,64,cEE,oDE,gg)){cKF.wxVkey=1
var oLF=_n('rich-text')
_rz(z,oLF,'nodes',65,cEE,oDE,gg)
_(cKF,oLF)
}
else{cKF.wxVkey=2
var lMF=_v()
_(cKF,lMF)
var aNF=_oz(z,67,cEE,oDE,gg)
var tOF=_gd(x[9],aNF,e_,d_)
if(tOF){
var ePF=_1z(z,66,cEE,oDE,gg) || {}
var cur_globalf=gg.f
lMF.wxXCkey=3
tOF(ePF,ePF,lMF,gg)
gg.f=cur_globalf
}
else _w(aNF,x[9],204,26)
}
var bQF=_mz(z,'fee-detail',['channel',68,'data',1],[],cEE,oDE,gg)
_(eJE,bQF)
cKF.wxXCkey=1
cKF.wxXCkey=3
}
var bKE=_v()
_(tIE,bKE)
if(_oz(z,70,cEE,oDE,gg)){bKE.wxVkey=1
var oRF=_n('practice-driving-place')
_rz(z,oRF,'data',71,cEE,oDE,gg)
_(bKE,oRF)
}
var oLE=_v()
_(tIE,oLE)
if(_oz(z,72,cEE,oDE,gg)){oLE.wxVkey=1
var xSF=_v()
_(oLE,xSF)
var oTF=function(cVF,fUF,hWF,gg){
var cYF=_n('view')
_rz(z,cYF,'class',75,cVF,fUF,gg)
var l1F=_v()
_(cYF,l1F)
var a2F=function(e4F,t3F,b5F,gg){
var x7F=_n('view')
_rz(z,x7F,'class',83,e4F,t3F,gg)
var o8F=_v()
_(x7F,o8F)
if(_oz(z,84,e4F,t3F,gg)){o8F.wxVkey=1
var hAG=_v()
_(o8F,hAG)
var oBG=_oz(z,86,e4F,t3F,gg)
var cCG=_gd(x[9],oBG,e_,d_)
if(cCG){
var oDG=_1z(z,85,e4F,t3F,gg) || {}
var cur_globalf=gg.f
hAG.wxXCkey=3
cCG(oDG,oDG,hAG,gg)
gg.f=cur_globalf
}
else _w(oBG,x[9],258,22)
}
var f9F=_v()
_(x7F,f9F)
if(_oz(z,87,e4F,t3F,gg)){f9F.wxVkey=1
var lEG=_v()
_(f9F,lEG)
var aFG=_oz(z,89,e4F,t3F,gg)
var tGG=_gd(x[9],aFG,e_,d_)
if(tGG){
var eHG=_1z(z,88,e4F,t3F,gg) || {}
var cur_globalf=gg.f
lEG.wxXCkey=3
tGG(eHG,eHG,lEG,gg)
gg.f=cur_globalf
}
else _w(aFG,x[9],263,22)
}
var c0F=_v()
_(x7F,c0F)
if(_oz(z,90,e4F,t3F,gg)){c0F.wxVkey=1
var bIG=_v()
_(c0F,bIG)
var oJG=_oz(z,92,e4F,t3F,gg)
var xKG=_gd(x[9],oJG,e_,d_)
if(xKG){
var oLG=_1z(z,91,e4F,t3F,gg) || {}
var cur_globalf=gg.f
bIG.wxXCkey=3
xKG(oLG,oLG,bIG,gg)
gg.f=cur_globalf
}
else _w(oJG,x[9],268,22)
}
o8F.wxXCkey=1
f9F.wxXCkey=1
c0F.wxXCkey=1
_(b5F,x7F)
return b5F
}
l1F.wxXCkey=2
_2z(z,82,a2F,cVF,fUF,gg,l1F,'contentItem','idx','')
var oZF=_v()
_(cYF,oZF)
if(_oz(z,93,cVF,fUF,gg)){oZF.wxVkey=1
var fMG=_v()
_(oZF,fMG)
if(_oz(z,94,cVF,fUF,gg)){fMG.wxVkey=1
}
var cNG=_v()
_(oZF,cNG)
if(_oz(z,95,cVF,fUF,gg)){cNG.wxVkey=1
}
fMG.wxXCkey=1
cNG.wxXCkey=1
}
oZF.wxXCkey=1
_(hWF,cYF)
return hWF
}
xSF.wxXCkey=2
_2z(z,74,oTF,cEE,oDE,gg,xSF,'contentStruct','index','')
}
eJE.wxXCkey=1
eJE.wxXCkey=3
eJE.wxXCkey=3
bKE.wxXCkey=1
bKE.wxXCkey=3
oLE.wxXCkey=1
}
else{tIE.wxVkey=2
var hOG=_v()
_(tIE,hOG)
if(_oz(z,96,cEE,oDE,gg)){hOG.wxVkey=1
var oPG=_n('rich-text')
_rz(z,oPG,'nodes',97,cEE,oDE,gg)
_(hOG,oPG)
}
else{hOG.wxVkey=2
var cQG=_v()
_(hOG,cQG)
var oRG=_oz(z,99,cEE,oDE,gg)
var lSG=_gd(x[9],oRG,e_,d_)
if(lSG){
var aTG=_1z(z,98,cEE,oDE,gg) || {}
var cur_globalf=gg.f
cQG.wxXCkey=3
lSG(aTG,aTG,cQG,gg)
gg.f=cur_globalf
}
else _w(oRG,x[9],309,24)
}
hOG.wxXCkey=1
hOG.wxXCkey=3
}
tIE.wxXCkey=1
tIE.wxXCkey=3
tIE.wxXCkey=3
_(oFE,aHE)
return oFE
}
cBE.wxXCkey=4
_2z(z,36,hCE,e,s,gg,cBE,'item','index','{{index}}')
var tUG=_mz(z,'review-list',['bind:horizontalscroll',100,'bind:lazyload',1,'bindrevieweventlisten',2,'reviewListParams',3],[],e,s,gg)
_(cMD,tUG)
var eVG=_mz(z,'midas-dp-deal-list',['bind:horizontalscroll',104,'bind:lazyload',1,'dealGroupId',2,'id',3,'slotId',4],[],e,s,gg)
_(cMD,eVG)
var oTD=_v()
_(cMD,oTD)
if(_oz(z,109,e,s,gg)){oTD.wxVkey=1
var bWG=_n('app-download')
_rz(z,bWG,'barQuery',110,e,s,gg)
_(oTD,bWG)
}
var oXG=_n('view')
_rz(z,oXG,'class',111,e,s,gg)
var xYG=_v()
_(oXG,xYG)
if(_oz(z,112,e,s,gg)){xYG.wxVkey=1
var oZG=_v()
_(xYG,oZG)
if(_oz(z,113,e,s,gg)){oZG.wxVkey=1
}
var f1G=_v()
_(xYG,f1G)
if(_oz(z,114,e,s,gg)){f1G.wxVkey=1
var c2G=_v()
_(f1G,c2G)
var h3G=function(c5G,o4G,o6G,gg){
var a8G=_mz(z,'view',['bindtap',117,'class',1,'data-tag',2,'data-url',3],[],c5G,o4G,gg)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,121,c5G,o4G,gg)){t9G.wxVkey=1
}
t9G.wxXCkey=1
_(o6G,a8G)
return o6G
}
c2G.wxXCkey=2
_2z(z,115,h3G,e,s,gg,c2G,'item','index','{{index}}')
}
else{f1G.wxVkey=2
var e0G=_v()
_(f1G,e0G)
var bAH=function(xCH,oBH,oDH,gg){
var cFH=_mz(z,'button',['bindgetphonenumber',124,'class',1,'data-tag',2,'data-url',3,'openType',4],[],xCH,oBH,gg)
var hGH=_v()
_(cFH,hGH)
if(_oz(z,129,xCH,oBH,gg)){hGH.wxVkey=1
}
hGH.wxXCkey=1
_(oDH,cFH)
return oDH
}
e0G.wxXCkey=2
_2z(z,122,bAH,e,s,gg,e0G,'item','index','{{index}}')
}
oZG.wxXCkey=1
f1G.wxXCkey=1
}
else{xYG.wxVkey=2
var oHH=_n('view')
_rz(z,oHH,'class',130,e,s,gg)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,131,e,s,gg)){cIH.wxVkey=1
}
var oJH=_v()
_(oHH,oJH)
if(_oz(z,132,e,s,gg)){oJH.wxVkey=1
}
cIH.wxXCkey=1
oJH.wxXCkey=1
_(xYG,oHH)
var lKH=_n('view')
_rz(z,lKH,'class',133,e,s,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,134,e,s,gg)){aLH.wxVkey=1
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,135,e,s,gg)){tMH.wxVkey=1
var eNH=_mz(z,'report-form',['bindtap',136,'bizType',1,'categoryId',2],[],e,s,gg)
_(tMH,eNH)
}
else{tMH.wxVkey=2
}
aLH.wxXCkey=1
tMH.wxXCkey=1
tMH.wxXCkey=3
_(xYG,lKH)
}
xYG.wxXCkey=1
xYG.wxXCkey=3
_(cMD,oXG)
var xUD=_v()
_(cMD,xUD)
if(_oz(z,139,e,s,gg)){xUD.wxVkey=1
}
var oVD=_v()
_(cMD,oVD)
if(_oz(z,140,e,s,gg)){oVD.wxVkey=1
}
aPD.wxXCkey=1
aPD.wxXCkey=3
tQD.wxXCkey=1
eRD.wxXCkey=1
bSD.wxXCkey=1
oTD.wxXCkey=1
oTD.wxXCkey=3
xUD.wxXCkey=1
oVD.wxXCkey=1
}
cMD.wxXCkey=1
cMD.wxXCkey=3
cMD.wxXCkey=3
_(hKD,oLD)
}
hKD.wxXCkey=1
hKD.wxXCkey=3
cJD.pop()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[x[10]],ic:[]}
d_[x[11]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx17_11()
var oPH=_mz(z,'list-view',['listview',0,'onexception',1,'onreachbottom',1,'reachbottom',2],[],e,s,gg)
var xQH=_n('view')
_rz(z,xQH,'slot',4,e,s,gg)
var oRH=_v()
_(xQH,oRH)
if(_oz(z,5,e,s,gg)){oRH.wxVkey=1
var fSH=_v()
_(oRH,fSH)
var cTH=function(oVH,hUH,cWH,gg){
var lYH=_mz(z,'view',['bindtap',8,'class',1,'data-shop-uuid',2],[],oVH,hUH,gg)
var aZH=_n('view')
_rz(z,aZH,'class',11,oVH,hUH,gg)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,12,oVH,hUH,gg)){t1H.wxVkey=1
}
var e2H=_v()
_(aZH,e2H)
if(_oz(z,13,oVH,hUH,gg)){e2H.wxVkey=1
}
var b3H=_n('view')
_rz(z,b3H,'class',14,oVH,hUH,gg)
var o4H=_v()
_(b3H,o4H)
if(_oz(z,15,oVH,hUH,gg)){o4H.wxVkey=1
}
var x5H=_v()
_(b3H,x5H)
if(_oz(z,16,oVH,hUH,gg)){x5H.wxVkey=1
}
o4H.wxXCkey=1
x5H.wxXCkey=1
_(aZH,b3H)
t1H.wxXCkey=1
e2H.wxXCkey=1
_(lYH,aZH)
_(cWH,lYH)
return cWH
}
fSH.wxXCkey=2
_2z(z,6,cTH,e,s,gg,fSH,'item','index','{{index}}')
}
oRH.wxXCkey=1
_(oPH,xQH)
_(r,oPH)
return r
}
e_[x[11]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
d_[x[12]]["wxParseVideo"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParseVideo'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParseA"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParseA'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParseImg"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParseImg'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParseTable"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParseTable'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParse"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParse'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,8,fE,oD,gg)
var oJ=_gd(x[12],cI,e_,d_)
if(oJ){
var lK=_1z(z,7,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[12],40,22)
return cF
}
oB.wxXCkey=2
_2z(z,5,xC,e,s,gg,oB,'item','index','')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParse0"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParse0'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,10,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,11,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,16,hG,cF,gg)
var aL=_gd(x[12],lK,e_,d_)
if(aL){
var tM=_1z(z,15,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[12],54,34)
return oH
}
oD.wxXCkey=2
_2z(z,13,fE,e,s,gg,oD,'item','index','')
}
else if(_oz(z,17,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,22,xQ,oP,gg)
var oV=_gd(x[12],hU,e_,d_)
if(oV){
var cW=_1z(z,21,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[12],67,42)
return oR
}
eN.wxXCkey=2
_2z(z,19,bO,e,s,gg,eN,'item','index','')
}
else if(_oz(z,23,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,25,e,s,gg)
var aZ=_gd(x[12],lY,e_,d_)
if(aZ){
var t1=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[12],76,26)
}
else if(_oz(z,26,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,28,e,s,gg)
var o4=_gd(x[12],b3,e_,d_)
if(o4){
var x5=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[12],81,26)
}
else if(_oz(z,29,e,s,gg)){xC.wxVkey=5
var o6=_v()
_(xC,o6)
var f7=_oz(z,31,e,s,gg)
var c8=_gd(x[12],f7,e_,d_)
if(c8){
var h9=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[12],86,26)
}
else if(_oz(z,32,e,s,gg)){xC.wxVkey=6
var o0=_v()
_(xC,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_v()
_(aDB,eFB)
var bGB=_oz(z,37,lCB,oBB,gg)
var oHB=_gd(x[12],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,36,lCB,oBB,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[12],93,34)
return aDB
}
o0.wxXCkey=2
_2z(z,34,cAB,e,s,gg,o0,'item','index','')
}
else if(_oz(z,38,e,s,gg)){xC.wxVkey=7
var oJB=_v()
_(xC,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
var lQB=_oz(z,43,hMB,cLB,gg)
var aRB=_gd(x[12],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,42,hMB,cLB,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[12],103,34)
return oNB
}
oJB.wxXCkey=2
_2z(z,40,fKB,e,s,gg,oJB,'item','index','')
}
else{xC.wxVkey=8
var eTB=_v()
_(xC,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_v()
_(oXB,cZB)
var h1B=_oz(z,48,xWB,oVB,gg)
var o2B=_gd(x[12],h1B,e_,d_)
if(o2B){
var c3B=_1z(z,47,xWB,oVB,gg) || {}
var cur_globalf=gg.f
cZB.wxXCkey=3
o2B(c3B,c3B,cZB,gg)
gg.f=cur_globalf
}
else _w(h1B,x[12],111,30)
return oXB
}
eTB.wxXCkey=2
_2z(z,45,bUB,e,s,gg,eTB,'item','index','')
}
xC.wxXCkey=1
}
else if(_oz(z,49,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParse1"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParse1'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,51,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,52,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,57,hG,cF,gg)
var aL=_gd(x[12],lK,e_,d_)
if(aL){
var tM=_1z(z,56,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[12],134,34)
return oH
}
oD.wxXCkey=2
_2z(z,54,fE,e,s,gg,oD,'item','index','')
}
else if(_oz(z,58,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,63,xQ,oP,gg)
var oV=_gd(x[12],hU,e_,d_)
if(oV){
var cW=_1z(z,62,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[12],147,42)
return oR
}
eN.wxXCkey=2
_2z(z,60,bO,e,s,gg,eN,'item','index','')
}
else if(_oz(z,64,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,66,e,s,gg)
var aZ=_gd(x[12],lY,e_,d_)
if(aZ){
var t1=_1z(z,65,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[12],156,26)
}
else if(_oz(z,67,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,69,e,s,gg)
var o4=_gd(x[12],b3,e_,d_)
if(o4){
var x5=_1z(z,68,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[12],161,26)
}
else if(_oz(z,70,e,s,gg)){xC.wxVkey=5
var o6=_v()
_(xC,o6)
var f7=_oz(z,72,e,s,gg)
var c8=_gd(x[12],f7,e_,d_)
if(c8){
var h9=_1z(z,71,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[12],166,26)
}
else if(_oz(z,73,e,s,gg)){xC.wxVkey=6
var o0=_v()
_(xC,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_v()
_(aDB,eFB)
var bGB=_oz(z,78,lCB,oBB,gg)
var oHB=_gd(x[12],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,77,lCB,oBB,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[12],174,34)
return aDB
}
o0.wxXCkey=2
_2z(z,75,cAB,e,s,gg,o0,'item','index','')
}
else{xC.wxVkey=7
var oJB=_v()
_(xC,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
var lQB=_oz(z,83,hMB,cLB,gg)
var aRB=_gd(x[12],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,82,hMB,cLB,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[12],182,30)
return oNB
}
oJB.wxXCkey=2
_2z(z,80,fKB,e,s,gg,oJB,'item','index','')
}
xC.wxXCkey=1
}
else if(_oz(z,84,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParse2"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParse2'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,86,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,87,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,92,hG,cF,gg)
var aL=_gd(x[12],lK,e_,d_)
if(aL){
var tM=_1z(z,91,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[12],204,34)
return oH
}
oD.wxXCkey=2
_2z(z,89,fE,e,s,gg,oD,'item','index','')
}
else if(_oz(z,93,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,98,xQ,oP,gg)
var oV=_gd(x[12],hU,e_,d_)
if(oV){
var cW=_1z(z,97,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[12],217,42)
return oR
}
eN.wxXCkey=2
_2z(z,95,bO,e,s,gg,eN,'item','index','')
}
else if(_oz(z,99,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,101,e,s,gg)
var aZ=_gd(x[12],lY,e_,d_)
if(aZ){
var t1=_1z(z,100,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[12],226,26)
}
else if(_oz(z,102,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,104,e,s,gg)
var o4=_gd(x[12],b3,e_,d_)
if(o4){
var x5=_1z(z,103,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[12],231,26)
}
else if(_oz(z,105,e,s,gg)){xC.wxVkey=5
var o6=_v()
_(xC,o6)
var f7=_oz(z,107,e,s,gg)
var c8=_gd(x[12],f7,e_,d_)
if(c8){
var h9=_1z(z,106,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[12],236,26)
}
else if(_oz(z,108,e,s,gg)){xC.wxVkey=6
var o0=_v()
_(xC,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_v()
_(aDB,eFB)
var bGB=_oz(z,113,lCB,oBB,gg)
var oHB=_gd(x[12],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,112,lCB,oBB,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[12],244,34)
return aDB
}
o0.wxXCkey=2
_2z(z,110,cAB,e,s,gg,o0,'item','index','')
}
else{xC.wxVkey=7
var oJB=_v()
_(xC,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
var lQB=_oz(z,118,hMB,cLB,gg)
var aRB=_gd(x[12],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,117,hMB,cLB,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[12],252,30)
return oNB
}
oJB.wxXCkey=2
_2z(z,115,fKB,e,s,gg,oJB,'item','index','')
}
xC.wxXCkey=1
}
else if(_oz(z,119,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParse3"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParse3'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,121,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,122,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,127,hG,cF,gg)
var aL=_gd(x[12],lK,e_,d_)
if(aL){
var tM=_1z(z,126,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[12],274,34)
return oH
}
oD.wxXCkey=2
_2z(z,124,fE,e,s,gg,oD,'item','index','')
}
else if(_oz(z,128,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,133,xQ,oP,gg)
var oV=_gd(x[12],hU,e_,d_)
if(oV){
var cW=_1z(z,132,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[12],287,42)
return oR
}
eN.wxXCkey=2
_2z(z,130,bO,e,s,gg,eN,'item','index','')
}
else if(_oz(z,134,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,136,e,s,gg)
var aZ=_gd(x[12],lY,e_,d_)
if(aZ){
var t1=_1z(z,135,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[12],296,26)
}
else if(_oz(z,137,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,139,e,s,gg)
var o4=_gd(x[12],b3,e_,d_)
if(o4){
var x5=_1z(z,138,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[12],301,26)
}
else if(_oz(z,140,e,s,gg)){xC.wxVkey=5
var o6=_v()
_(xC,o6)
var f7=_oz(z,142,e,s,gg)
var c8=_gd(x[12],f7,e_,d_)
if(c8){
var h9=_1z(z,141,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[12],306,26)
}
else if(_oz(z,143,e,s,gg)){xC.wxVkey=6
var o0=_v()
_(xC,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_v()
_(aDB,eFB)
var bGB=_oz(z,148,lCB,oBB,gg)
var oHB=_gd(x[12],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,147,lCB,oBB,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[12],314,34)
return aDB
}
o0.wxXCkey=2
_2z(z,145,cAB,e,s,gg,o0,'item','index','')
}
else{xC.wxVkey=7
var oJB=_v()
_(xC,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
var lQB=_oz(z,153,hMB,cLB,gg)
var aRB=_gd(x[12],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,152,hMB,cLB,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[12],322,30)
return oNB
}
oJB.wxXCkey=2
_2z(z,150,fKB,e,s,gg,oJB,'item','index','')
}
xC.wxXCkey=1
}
else if(_oz(z,154,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParse4"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParse4'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,156,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,157,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,162,hG,cF,gg)
var aL=_gd(x[12],lK,e_,d_)
if(aL){
var tM=_1z(z,161,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[12],344,34)
return oH
}
oD.wxXCkey=2
_2z(z,159,fE,e,s,gg,oD,'item','index','')
}
else if(_oz(z,163,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,168,xQ,oP,gg)
var oV=_gd(x[12],hU,e_,d_)
if(oV){
var cW=_1z(z,167,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[12],357,42)
return oR
}
eN.wxXCkey=2
_2z(z,165,bO,e,s,gg,eN,'item','index','')
}
else if(_oz(z,169,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,171,e,s,gg)
var aZ=_gd(x[12],lY,e_,d_)
if(aZ){
var t1=_1z(z,170,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[12],366,26)
}
else if(_oz(z,172,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,174,e,s,gg)
var o4=_gd(x[12],b3,e_,d_)
if(o4){
var x5=_1z(z,173,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[12],371,26)
}
else if(_oz(z,175,e,s,gg)){xC.wxVkey=5
var o6=_v()
_(xC,o6)
var f7=_oz(z,177,e,s,gg)
var c8=_gd(x[12],f7,e_,d_)
if(c8){
var h9=_1z(z,176,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[12],376,26)
}
else if(_oz(z,178,e,s,gg)){xC.wxVkey=6
var o0=_v()
_(xC,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_v()
_(aDB,eFB)
var bGB=_oz(z,183,lCB,oBB,gg)
var oHB=_gd(x[12],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,182,lCB,oBB,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[12],384,34)
return aDB
}
o0.wxXCkey=2
_2z(z,180,cAB,e,s,gg,o0,'item','index','')
}
else{xC.wxVkey=7
var oJB=_v()
_(xC,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
var lQB=_oz(z,188,hMB,cLB,gg)
var aRB=_gd(x[12],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,187,hMB,cLB,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[12],392,30)
return oNB
}
oJB.wxXCkey=2
_2z(z,185,fKB,e,s,gg,oJB,'item','index','')
}
xC.wxXCkey=1
}
else if(_oz(z,189,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParse5"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParse5'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,191,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,192,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,197,hG,cF,gg)
var aL=_gd(x[12],lK,e_,d_)
if(aL){
var tM=_1z(z,196,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[12],414,34)
return oH
}
oD.wxXCkey=2
_2z(z,194,fE,e,s,gg,oD,'item','index','')
}
else if(_oz(z,198,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,203,xQ,oP,gg)
var oV=_gd(x[12],hU,e_,d_)
if(oV){
var cW=_1z(z,202,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[12],427,42)
return oR
}
eN.wxXCkey=2
_2z(z,200,bO,e,s,gg,eN,'item','index','')
}
else if(_oz(z,204,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,206,e,s,gg)
var aZ=_gd(x[12],lY,e_,d_)
if(aZ){
var t1=_1z(z,205,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[12],436,26)
}
else if(_oz(z,207,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,209,e,s,gg)
var o4=_gd(x[12],b3,e_,d_)
if(o4){
var x5=_1z(z,208,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[12],441,26)
}
else if(_oz(z,210,e,s,gg)){xC.wxVkey=5
var o6=_v()
_(xC,o6)
var f7=_oz(z,212,e,s,gg)
var c8=_gd(x[12],f7,e_,d_)
if(c8){
var h9=_1z(z,211,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[12],446,26)
}
else if(_oz(z,213,e,s,gg)){xC.wxVkey=6
var o0=_v()
_(xC,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_v()
_(aDB,eFB)
var bGB=_oz(z,218,lCB,oBB,gg)
var oHB=_gd(x[12],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,217,lCB,oBB,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[12],454,34)
return aDB
}
o0.wxXCkey=2
_2z(z,215,cAB,e,s,gg,o0,'item','index','')
}
else{xC.wxVkey=7
var oJB=_v()
_(xC,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
var lQB=_oz(z,223,hMB,cLB,gg)
var aRB=_gd(x[12],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,222,hMB,cLB,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[12],462,30)
return oNB
}
oJB.wxXCkey=2
_2z(z,220,fKB,e,s,gg,oJB,'item','index','')
}
xC.wxXCkey=1
}
else if(_oz(z,224,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParse6"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParse6'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,226,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,227,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,232,hG,cF,gg)
var aL=_gd(x[12],lK,e_,d_)
if(aL){
var tM=_1z(z,231,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[12],484,34)
return oH
}
oD.wxXCkey=2
_2z(z,229,fE,e,s,gg,oD,'item','index','')
}
else if(_oz(z,233,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,238,xQ,oP,gg)
var oV=_gd(x[12],hU,e_,d_)
if(oV){
var cW=_1z(z,237,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[12],497,42)
return oR
}
eN.wxXCkey=2
_2z(z,235,bO,e,s,gg,eN,'item','index','')
}
else if(_oz(z,239,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,241,e,s,gg)
var aZ=_gd(x[12],lY,e_,d_)
if(aZ){
var t1=_1z(z,240,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[12],506,26)
}
else if(_oz(z,242,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,244,e,s,gg)
var o4=_gd(x[12],b3,e_,d_)
if(o4){
var x5=_1z(z,243,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[12],511,26)
}
else if(_oz(z,245,e,s,gg)){xC.wxVkey=5
var o6=_v()
_(xC,o6)
var f7=_oz(z,247,e,s,gg)
var c8=_gd(x[12],f7,e_,d_)
if(c8){
var h9=_1z(z,246,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[12],516,26)
}
else if(_oz(z,248,e,s,gg)){xC.wxVkey=6
var o0=_v()
_(xC,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_v()
_(aDB,eFB)
var bGB=_oz(z,253,lCB,oBB,gg)
var oHB=_gd(x[12],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,252,lCB,oBB,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[12],524,34)
return aDB
}
o0.wxXCkey=2
_2z(z,250,cAB,e,s,gg,o0,'item','index','')
}
else{xC.wxVkey=7
var oJB=_v()
_(xC,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
var lQB=_oz(z,258,hMB,cLB,gg)
var aRB=_gd(x[12],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,257,hMB,cLB,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[12],532,30)
return oNB
}
oJB.wxXCkey=2
_2z(z,255,fKB,e,s,gg,oJB,'item','index','')
}
xC.wxXCkey=1
}
else if(_oz(z,259,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParse7"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParse7'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,261,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,262,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,267,hG,cF,gg)
var aL=_gd(x[12],lK,e_,d_)
if(aL){
var tM=_1z(z,266,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[12],554,34)
return oH
}
oD.wxXCkey=2
_2z(z,264,fE,e,s,gg,oD,'item','index','')
}
else if(_oz(z,268,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,273,xQ,oP,gg)
var oV=_gd(x[12],hU,e_,d_)
if(oV){
var cW=_1z(z,272,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[12],567,42)
return oR
}
eN.wxXCkey=2
_2z(z,270,bO,e,s,gg,eN,'item','index','')
}
else if(_oz(z,274,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,276,e,s,gg)
var aZ=_gd(x[12],lY,e_,d_)
if(aZ){
var t1=_1z(z,275,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[12],576,26)
}
else if(_oz(z,277,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,279,e,s,gg)
var o4=_gd(x[12],b3,e_,d_)
if(o4){
var x5=_1z(z,278,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[12],581,26)
}
else if(_oz(z,280,e,s,gg)){xC.wxVkey=5
var o6=_v()
_(xC,o6)
var f7=_oz(z,282,e,s,gg)
var c8=_gd(x[12],f7,e_,d_)
if(c8){
var h9=_1z(z,281,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[12],586,26)
}
else if(_oz(z,283,e,s,gg)){xC.wxVkey=6
var o0=_v()
_(xC,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_v()
_(aDB,eFB)
var bGB=_oz(z,288,lCB,oBB,gg)
var oHB=_gd(x[12],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,287,lCB,oBB,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[12],594,34)
return aDB
}
o0.wxXCkey=2
_2z(z,285,cAB,e,s,gg,o0,'item','index','')
}
else{xC.wxVkey=7
var oJB=_v()
_(xC,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
var lQB=_oz(z,293,hMB,cLB,gg)
var aRB=_gd(x[12],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,292,hMB,cLB,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[12],602,30)
return oNB
}
oJB.wxXCkey=2
_2z(z,290,fKB,e,s,gg,oJB,'item','index','')
}
xC.wxXCkey=1
}
else if(_oz(z,294,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParse8"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParse8'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,296,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,297,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,302,hG,cF,gg)
var aL=_gd(x[12],lK,e_,d_)
if(aL){
var tM=_1z(z,301,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[12],624,34)
return oH
}
oD.wxXCkey=2
_2z(z,299,fE,e,s,gg,oD,'item','index','')
}
else if(_oz(z,303,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,308,xQ,oP,gg)
var oV=_gd(x[12],hU,e_,d_)
if(oV){
var cW=_1z(z,307,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[12],637,42)
return oR
}
eN.wxXCkey=2
_2z(z,305,bO,e,s,gg,eN,'item','index','')
}
else if(_oz(z,309,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,311,e,s,gg)
var aZ=_gd(x[12],lY,e_,d_)
if(aZ){
var t1=_1z(z,310,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[12],646,26)
}
else if(_oz(z,312,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,314,e,s,gg)
var o4=_gd(x[12],b3,e_,d_)
if(o4){
var x5=_1z(z,313,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[12],651,26)
}
else if(_oz(z,315,e,s,gg)){xC.wxVkey=5
var o6=_v()
_(xC,o6)
var f7=_oz(z,317,e,s,gg)
var c8=_gd(x[12],f7,e_,d_)
if(c8){
var h9=_1z(z,316,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[12],656,26)
}
else if(_oz(z,318,e,s,gg)){xC.wxVkey=6
var o0=_v()
_(xC,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_v()
_(aDB,eFB)
var bGB=_oz(z,323,lCB,oBB,gg)
var oHB=_gd(x[12],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,322,lCB,oBB,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[12],664,34)
return aDB
}
o0.wxXCkey=2
_2z(z,320,cAB,e,s,gg,o0,'item','index','')
}
else{xC.wxVkey=7
var oJB=_v()
_(xC,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
var lQB=_oz(z,328,hMB,cLB,gg)
var aRB=_gd(x[12],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,327,hMB,cLB,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[12],672,30)
return oNB
}
oJB.wxXCkey=2
_2z(z,325,fKB,e,s,gg,oJB,'item','index','')
}
xC.wxXCkey=1
}
else if(_oz(z,329,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["wxParse9"]=function(e,s,r,gg){
var z=gz$gwx17_12()
var b=x[12]+':wxParse9'
r.wxVkey=b
gg.f=$gdc(f_["./packages/tuan/utils/wxParse.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,331,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,332,e,s,gg)){xC.wxVkey=1
var oD=_v()
_(xC,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
var lK=_oz(z,337,hG,cF,gg)
var aL=_gd(x[12],lK,e_,d_)
if(aL){
var tM=_1z(z,336,hG,cF,gg) || {}
var cur_globalf=gg.f
oJ.wxXCkey=3
aL(tM,tM,oJ,gg)
gg.f=cur_globalf
}
else _w(lK,x[12],694,34)
return oH
}
oD.wxXCkey=2
_2z(z,334,fE,e,s,gg,oD,'item','index','')
}
else if(_oz(z,338,e,s,gg)){xC.wxVkey=2
var eN=_v()
_(xC,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
var hU=_oz(z,343,xQ,oP,gg)
var oV=_gd(x[12],hU,e_,d_)
if(oV){
var cW=_1z(z,342,xQ,oP,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[12],707,42)
return oR
}
eN.wxXCkey=2
_2z(z,340,bO,e,s,gg,eN,'item','index','')
}
else if(_oz(z,344,e,s,gg)){xC.wxVkey=3
var oX=_v()
_(xC,oX)
var lY=_oz(z,346,e,s,gg)
var aZ=_gd(x[12],lY,e_,d_)
if(aZ){
var t1=_1z(z,345,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[12],716,26)
}
else if(_oz(z,347,e,s,gg)){xC.wxVkey=4
var e2=_v()
_(xC,e2)
var b3=_oz(z,349,e,s,gg)
var o4=_gd(x[12],b3,e_,d_)
if(o4){
var x5=_1z(z,348,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[12],721,26)
}
else if(_oz(z,350,e,s,gg)){xC.wxVkey=5
var o6=_v()
_(xC,o6)
var f7=_oz(z,352,e,s,gg)
var c8=_gd(x[12],f7,e_,d_)
if(c8){
var h9=_1z(z,351,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[12],726,26)
}
else if(_oz(z,353,e,s,gg)){xC.wxVkey=6
var o0=_v()
_(xC,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_v()
_(aDB,eFB)
var bGB=_oz(z,358,lCB,oBB,gg)
var oHB=_gd(x[12],bGB,e_,d_)
if(oHB){
var xIB=_1z(z,357,lCB,oBB,gg) || {}
var cur_globalf=gg.f
eFB.wxXCkey=3
oHB(xIB,xIB,eFB,gg)
gg.f=cur_globalf
}
else _w(bGB,x[12],734,34)
return aDB
}
o0.wxXCkey=2
_2z(z,355,cAB,e,s,gg,o0,'item','index','')
}
else{xC.wxVkey=7
var oJB=_v()
_(xC,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_v()
_(oNB,oPB)
var lQB=_oz(z,363,hMB,cLB,gg)
var aRB=_gd(x[12],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,362,hMB,cLB,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[12],742,30)
return oNB
}
oJB.wxXCkey=2
_2z(z,360,fKB,e,s,gg,oJB,'item','index','')
}
xC.wxXCkey=1
}
else if(_oz(z,364,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx17_12()
return r
}
e_[x[12]]={f:m11,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
return root;
}
}
}
	__wxAppCode__['packages/tuan/components/discount-detail/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tuan/components/discount-detail/index.wxml'] = [$gwx17, './packages/tuan/components/discount-detail/index.wxml'];else __wxAppCode__['packages/tuan/components/discount-detail/index.wxml'] = $gwx17( './packages/tuan/components/discount-detail/index.wxml' );
		__wxAppCode__['packages/tuan/components/fee-detail/index.json'] = {"components":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tuan/components/fee-detail/index.wxml'] = [$gwx17, './packages/tuan/components/fee-detail/index.wxml'];else __wxAppCode__['packages/tuan/components/fee-detail/index.wxml'] = $gwx17( './packages/tuan/components/fee-detail/index.wxml' );
		__wxAppCode__['packages/tuan/components/general-tip/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tuan/components/general-tip/index.wxml'] = [$gwx17, './packages/tuan/components/general-tip/index.wxml'];else __wxAppCode__['packages/tuan/components/general-tip/index.wxml'] = $gwx17( './packages/tuan/components/general-tip/index.wxml' );
		__wxAppCode__['packages/tuan/components/practice-driving-place/index.json'] = {"components":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tuan/components/practice-driving-place/index.wxml'] = [$gwx17, './packages/tuan/components/practice-driving-place/index.wxml'];else __wxAppCode__['packages/tuan/components/practice-driving-place/index.wxml'] = $gwx17( './packages/tuan/components/practice-driving-place/index.wxml' );
		__wxAppCode__['packages/tuan/components/promodesk/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tuan/components/promodesk/index.wxml'] = [$gwx17, './packages/tuan/components/promodesk/index.wxml'];else __wxAppCode__['packages/tuan/components/promodesk/index.wxml'] = $gwx17( './packages/tuan/components/promodesk/index.wxml' );
		__wxAppCode__['packages/tuan/components/shop-selector/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tuan/components/shop-selector/index.wxml'] = [$gwx17, './packages/tuan/components/shop-selector/index.wxml'];else __wxAppCode__['packages/tuan/components/shop-selector/index.wxml'] = $gwx17( './packages/tuan/components/shop-selector/index.wxml' );
		__wxAppCode__['packages/tuan/components/submit-rules/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tuan/components/submit-rules/index.wxml'] = [$gwx17, './packages/tuan/components/submit-rules/index.wxml'];else __wxAppCode__['packages/tuan/components/submit-rules/index.wxml'] = $gwx17( './packages/tuan/components/submit-rules/index.wxml' );
		__wxAppCode__['packages/tuan/components/times-card/times-card.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tuan/components/times-card/times-card.wxml'] = [$gwx17, './packages/tuan/components/times-card/times-card.wxml'];else __wxAppCode__['packages/tuan/components/times-card/times-card.wxml'] = $gwx17( './packages/tuan/components/times-card/times-card.wxml' );
		__wxAppCode__['packages/tuan/pages/ordersubmit/ordersubmit.json'] = {"navigationBarTitleText":"提交订单","enablePullDownRefresh":false,"usingComponents":{"promodesk":"../../components/promodesk/index","shop-selector":"../../components/shop-selector/index","submit-rules":"../../components/submit-rules/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tuan/pages/ordersubmit/ordersubmit.wxml'] = [$gwx17, './packages/tuan/pages/ordersubmit/ordersubmit.wxml'];else __wxAppCode__['packages/tuan/pages/ordersubmit/ordersubmit.wxml'] = $gwx17( './packages/tuan/pages/ordersubmit/ordersubmit.wxml' );
		__wxAppCode__['packages/tuan/pages/tuandetail/tuandetail.json'] = {"navigationBarTitleText":"团购详情","enablePullDownRefresh":false,"usingComponents":{"virtualphonenumber":"../../../../common/components/miniprogram-virtual-number/index","midas-dp-deal-list":"../../../../compatible/components/midas-dp-deal-list/midas-dp-deal-list","top-parent":"../../../../compatible/components/top-parent/top-parent","report-form":"../../../../compatible/components/report-formid/report-formid","exception":"../../../../common/components/wx-exception/wx-exception","rainbow":"../../../../compatible/components/rainbow/index","review-list":"../../../../common/components/review-list/review-list","times-card":"../../components/times-card/times-card","app-download":"../../../../compatible/components/command-card/index","shop-dis-card":"../../../../common/components/shop-dis-card/shop-dis-card","discount-detail":"../../components/discount-detail/index","general-tip":"../../components/general-tip/index","fee-detail":"../../components/fee-detail/index","practice-driving-place":"../../components/practice-driving-place/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tuan/pages/tuandetail/tuandetail.wxml'] = [$gwx17, './packages/tuan/pages/tuandetail/tuandetail.wxml'];else __wxAppCode__['packages/tuan/pages/tuandetail/tuandetail.wxml'] = $gwx17( './packages/tuan/pages/tuandetail/tuandetail.wxml' );
		__wxAppCode__['packages/tuan/pages/tuanshoplist/tuanshoplist.json'] = {"navigationBarTitleText":"商户列表","enablePullDownRefresh":true,"usingComponents":{"list-view":"../../../../common/components/list-view/list-view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/tuan/pages/tuanshoplist/tuanshoplist.wxml'] = [$gwx17, './packages/tuan/pages/tuanshoplist/tuanshoplist.wxml'];else __wxAppCode__['packages/tuan/pages/tuanshoplist/tuanshoplist.wxml'] = $gwx17( './packages/tuan/pages/tuanshoplist/tuanshoplist.wxml' );
	
	define("packages/tuan/npm/@dp/mina-promodesk/common.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes"),Array.prototype.includes||(Array.prototype.includes=function(t){var r=Object(this),e=parseInt(r.length,10)||0;if(0===e)return!1;var n,i,o=parseInt(arguments[1],10)||0;for(o>=0?n=o:(n=e+o)<0&&(n=0);n<e;){if(t===(i=r[n])||t!=t&&i!=i)return!0;n++}return!1}),Array.prototype.includesAny=function(t){for(var r=0;r<t.length;r++)if(this.includes(t[r]))return!0;return!1},module.exports.toNum=function(t){return Math.ceil((1e7*t).toFixed(0)/1e5)/100},Number.prototype.add=function(t){return function(t,r){var e,n,i,o;try{e=t.toString().split(".")[1].length}catch(t){e=0}try{n=r.toString().split(".")[1].length}catch(t){n=0}if(o=Math.abs(e-n),i=Math.pow(10,Math.max(e,n)),o>0){var u=Math.pow(10,o);e>n?(t=Number(t.toString().replace(".","")),r=Number(r.toString().replace(".",""))*u):(t=Number(t.toString().replace(".",""))*u,r=Number(r.toString().replace(".","")))}else t=Number(t.toString().replace(".","")),r=Number(r.toString().replace(".",""));return(t+r)/i}(t,this)},Number.prototype.sub=function(t){return function(t,r){var e,n,i;try{e=t.toString().split(".")[1].length}catch(t){e=0}try{n=r.toString().split(".")[1].length}catch(t){n=0}return((t*(i=Math.pow(10,Math.max(e,n)))-r*i)/i).toFixed(e>=n?e:n)}(this,t)},Number.prototype.mul=function(t){return function(t,r){var e=0,n=t.toString(),i=r.toString();try{e+=n.split(".")[1].length}catch(t){}try{e+=i.split(".")[1].length}catch(t){}return Number(n.replace(".",""))*Number(i.replace(".",""))/Math.pow(10,e)}(t,this)},Number.prototype.div=function(t){return function(t,r){var e=0,n=0;try{e=t.toString().split(".")[1].length}catch(t){}try{n=r.toString().split(".")[1].length}catch(t){}return Number(t.toString().replace(".",""))/Number(r.toString().replace(".",""))*Math.pow(10,n-e)}(this,t)},module.exports.isExclusive=function(t,r){return!(!t||!r)&&(t.disablepromo.includes(r.type)||r.disablepromo.includes(t.type))}; 
 			}); 
		define("packages/tuan/npm/@dp/mina-promodesk/enum.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common");var O={COUPON:1,CODE:2,DISCOUNT:3,HONGBAO:4,POINT:5,SHOP_COUPON:6,MT_COUPON:7,MT_HONGBAO:8,GIFT_CARD:9,MT_SHOPHONGBAO:10,MT_SHOPHONGBAO2:11,MT_DISCOUNT:12,SHOP_GIFT:13,PLATFORM_GIFT:14,SHOP_COUPON2:15,SHOP_PROMO:16,MT_SHOP_PROMO:17,GIFT:19,ARRIVE_SHOP_GIFT:20,AFTER_PROMO_AMOUNT_COUPON:21,DISCOUNT_CARD:23,DP_SHOP_CAMPAIGN_NEW_CARD:24,isPlatformCoupon:function(P){return!!P&&(P.type==O.COUPON||P.type==O.AFTER_PROMO_AMOUNT_COUPON||P.type==O.MT_COUPON||P.type==O.MT_HONGBAO)},isShopCoupon:function(P){return!!P&&(P.type==O.SHOP_COUPON||P.type==O.SHOP_COUPON2||P.type==O.DP_SHOP_CAMPAIGN_NEW_CARD||P.type==O.MT_SHOPHONGBAO||P.type==O.MT_SHOPHONGBAO2)},isPlatformPromo:function(P){return!!P&&(P.type==O.DISCOUNT||P.type==O.MT_DISCOUNT)},isShopPromo:function(P){return!!P&&(P.type==O.SHOP_PROMO||P.type==O.MT_SHOP_PROMO)},isGift:function(P){return!!P&&(P.type==O.PLATFORM_GIFT||P.type==O.SHOP_GIFT)},isHongbao:function(P){return!!P&&P.type==O.HONGBAO},isCode:function(P){return!!P&&P.type==O.CODE},isPoint:function(P){return!!P&&P.type==O.POINT},isBookingGift:function(P){return!!P&&(P.type==O.GIFT||P.type==O.ARRIVE_SHOP_GIFT)},isDiscountCard:function(P){return!!P&&P.type==O.DISCOUNT_CARD}},P={DP_APP:1,MT_APP:2,DP_H5:3,MT_H5:4,isMt:function(O){return O&&(O==P.MT_APP||O==P.MT_H5)}};module.exports.PromoToolType=O,module.exports.ReductionType={FIXED_AMOUNT:1,FREE_QUANTITY:2,RANDOM_REDUCTION:3,DISCOUNT_PROMO:4},module.exports.PromoDeskPlatform=P; 
 			}); 
		define("packages/tuan/npm/@dp/mina-promodesk/eventhandler.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var o=require("./enum").PromoToolType,r=require("./promoutils"),e=require("./recommend").recommend,t=require("./model").newPromoTool,n=require("./common").isExclusive;module.exports.contextchange=function(o,r,t,n){r.recommend&&e(r,t,n)},module.exports.selectpromotool=function(e,i,l,u){var m=e.promotool,p=null;if(o.isPlatformPromo(m)||o.isShopPromo(m))(p=function(e,t,n,i){var l,u,m,p,c;if(o.isPlatformPromo(e.promotool)&&i.promo){for(l=0;l<i.promo.promogroups.length;l++)for(m=i.promo.promogroups[l],u=0;u<m.promos.length;u++)if((p=m.promos[u]).id==e.promotool.id)return c=r.toPromoSelect(p,t),n.promoselect=c,c}else if(o.isShopPromo(e.promotool)&&i.shoppromo)for(l=0;l<i.shoppromo.promogroups.length;l++)for(m=i.shoppromo.promogroups[l],u=0;u<m.promos.length;u++)if((p=m.promos[u]).id==e.promotool.id)return c=r.toPromoSelect(p,t),n.shoppromoselect=c,c;return null}(e,i,l,u))&&l.couponselect&&l.couponselect.afterreducelimit>0&&i.orderamount-l.totalreduceamount<l.couponselect.afterreducelimit&&(l.couponselect=null);else if(o.isPlatformCoupon(m)||o.isShopCoupon(m)){if((p=function(r,e,n,i){var l=t(r.promotool);o.isPlatformCoupon(l)?n.couponselect=l:o.isShopCoupon(l)&&(n.shopcouponselect=l);return l}(e,0,l))&&p.type===o.AFTER_PROMO_AMOUNT_COUPON&&i.orderamount-l.totalreduceamount<p.afterreducelimit){var c=p.afterreducelimit-(i.orderamount-l.totalreduceamount),s=[l.promoselect,l.shoppromoselect].filter((function(o){return o})).sort((function(o,r){return r.amount-o.amount}));s.forEach((function(o){c>=o.amount&&(l.removepromotool(o),c-=o.amount)})),c>=0&&s.forEach((function(o){l.removepromotool(o)}))}}else o.isCode(m)?p=function(o,r,e,n){var i=t(o.promotool);return e.codeselect=i,i}(e,0,l):o.isGift(m)?p=function(o,e,t,n){var i=r.toGiftSelect(n.gifts,e);return t.giftselect=i,i}(0,i,l,u):o.isHongbao(m)?p=function(o,e,t,n){if(n.hongbao){var i=r.toHongbaoSelect(n.hongbao);return t.hongbaoselect=i,i}return null}(0,0,l,u):o.isPoint(m)?p=function(o,e,t,n){if(n.point){var i=r.toPointSelect(n.point,e);return t.pointselect=i,i}return null}(0,i,l,u):o.isBookingGift(m)&&(p=function(o,e,t,n){if(n.bookinggift)for(var i=0;i<n.bookinggift.bookinggifts.length;i++)for(var l=n.bookinggift.bookinggifts[i],u=0;u<l.promos.length;u++){var m=l.promos[u];if(m.id==o.promotool.id){var p=r.toPromoSelect(m,e);return t.bookinggiftselect=p,p}}return null}(e,i,l,u));p&&l.eachPromoTool((function(o,r,e){p!=o&&n(p,o)&&(e[r]=null)}))},module.exports.unselectpromotool=function(o,r,e,t){e.removepromotool(o.promotool)}; 
 			}); 
		define("packages/tuan/npm/@dp/mina-promodesk/main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("./promodesk");module.exports=function(){return JSON.stringify(r.renderPromoDesk.apply(r,arguments))}; 
 			}); 
		define("packages/tuan/npm/@dp/mina-promodesk/model.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../../@babel/runtime/helpers/possibleConstructorReturn"),e=require("../../../../../@babel/runtime/helpers/getPrototypeOf"),i=require("../../../../../@babel/runtime/helpers/inherits"),o=require("../../../../../@babel/runtime/helpers/createClass"),n=require("../../../../../@babel/runtime/helpers/classCallCheck");function r(i,o,n){return o=e(o),t(i,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){return!1}}()?Reflect.construct(o,n||[],e(i).constructor):o.apply(i,n))}var u=require("./common").isExclusive,s=require("./enum").PromoToolType,c=require("./enum").ReductionType,l=o((function t(e){var i=e.id,o=void 0===i?"":i,r=e.type,u=void 0===r?0:r,s=e.promocipher,c=void 0===s?"":s,l=e.amount,d=void 0===l?0:l,a=e.orderpricelimit,m=void 0===a?0:a,p=e.orderpriceuplimit,h=void 0===p?0:p,y=e.quantitylimit,f=void 0===y?0:y,b=e.disablepromo,x=void 0===b?[]:b,g=e.password,v=void 0===g?"":g,U=e.afterpromolimit,T=void 0===U?0:U,Q=e.afterreducelimit,L=void 0===Q?0:Q;n(this,t),this.id=o,this.type=u,this.promocipher=c,this.amount=Number(d),this.disablepromo=x,this.password=v,this.afterreducelimit=Number(L),h=Number(h),Object.defineProperty(this,"orderpriceuplimit",{get:function(){return h},set:function(t){h=Number(t)||0}}),m=Number(m),Object.defineProperty(this,"orderpricelimit",{get:function(){return m},set:function(t){m=Number(t)||0}}),f=Number(f),Object.defineProperty(this,"quantitylimit",{get:function(){return f},set:function(t){f=Number(t)||0}});var q=Number(T);Object.defineProperty(this,"afterpromolimit",{get:function(){return q},set:function(t){q=Number(t)}})}));function d(t){var e=new l({id:t.id,type:t.type,promocipher:t.promocipher,amount:t.amount,orderpricelimit:t.orderpricelimit,quantitylimit:t.quantitylimit,disablepromo:t.disablepromo,password:t.password,afterpromolimit:void 0,afterreducelimit:t.afterreducelimit});return t.type===s.AFTER_PROMO_AMOUNT_COUPON&&(e.afterreducelimit=Number(t.id.split("/")[1])),e}var a=function(t){function e(t){var i,o=t.id,u=void 0===o?"":o,s=t.type,c=void 0===s?0:s,l=t.promocipher,d=void 0===l?"":l,a=t.amount,m=void 0===a?0:a,p=t.orderpricelimit,h=void 0===p?0:p,y=t.quantitylimit,f=void 0===y?0:y,b=t.password,x=void 0===b?"":b,g=t.disablepromo,v=void 0===g?[]:g,U=t.afterpromolimit,T=void 0===U?0:U,Q=t.afterreducelimit,L=void 0===Q?0:Q,q=t.discount,P=void 0===q?0:q,N=t.discountQuantityLimit,k=void 0===N?0:N,O=t.discountQuantityUsed,w=void 0===O?0:O,C=t.discountTotalLimit,I=void 0===C?0:C,R=t.discountTotalUsed,F=void 0===R?0:R;return n(this,e),(i=r(this,e,[{id:u,type:c,promocipher:d,amount:m,orderpricelimit:h,quantitylimit:f,password:x,disablepromo:v,afterpromolimit:T,afterreducelimit:L}])).discount=Number(P),i.discountQuantityLimit=Number(k),i.discountQuantityUsed=Number(w),i.discountTotalLimit=Number(I),i.discountTotalUsed=Number(F),i}return i(e,l),o(e)}();var m=o((function t(e,i){n(this,t),e=e||{},this.productid=e.productid||0,this.productcode=e.productcode||0,this.quantity=Number(e.quantity)||0,this.price=Number(e.price)||0,this.nodiscountamount=Number(e.nodiscountamount)||0,this.shopid=e.shopid||0,this.recommend=e.recommend||!1,this.disablepromo=e.disablepromo||[],this.platform=i&&i.platform,this.extraexpense=Number(e.extraexpense)||0;var o=this.quantity.mul(this.price);Object.defineProperty(this,"orderamount",{get:function(){return o},set:function(t){o=Number(t)||0}});var r=this.quantity.mul(this.price);Object.defineProperty(this,"orderamounttotal",{get:function(){return r},set:function(t){r=Number(t)||0}})})),p=["promoselect","shoppromoselect","couponselect","codeselect","shopcouponselect","hongbaoselect","pointselect","giftselect","bookinggiftselect","discountcardselect"],h=function(){function t(e,i,o,r){n(this,t),this.couponselect=e.couponselect&&e.couponselect.id?d(e.couponselect):null,this.shopcouponselect=e.shopcouponselect&&e.shopcouponselect.id?d(e.shopcouponselect):null,this.promoselect=e.promoselect&&e.promoselect.id?d(e.promoselect):null,this.shoppromoselect=e.shoppromoselect&&e.shoppromoselect.id?d(e.shoppromoselect):null,this.giftselect=e.giftselect&&e.giftselect.id?d(e.giftselect):null,this.hongbaoselect=e.hongbaoselect&&e.hongbaoselect.id?d(e.hongbaoselect):null,this.codeselect=e.codeselect&&e.codeselect.id?d(e.codeselect):null,this.pointselect=e.pointselect&&e.pointselect.id?d(e.pointselect):null,this.bookinggiftselect=e.bookinggiftselect&&e.bookinggiftselect.id?d(e.bookinggiftselect):null,this.discountcardselect=e.discountcardselect&&e.discountcardselect.id?function(t,e){if(e.discountcard&&e.discountcard.discounts.length>0){var i=e.discountcard.discounts[0];return new a({id:t.id,type:t.type,promocipher:t.promocipher,amount:t.amount,password:t.password,orderpricelimit:i.orderpricelimit,disablepromo:i.disablepromo,discount:i.discount,discountQuantityLimit:i.discountQuantityLimit,discountQuantityUsed:i.discountQuantityUsed,discountTotalLimit:i.discountTotalLimit,discountTotalUsed:i.discountTotalUsed})}return null}(e.discountcardselect,o):null,this.hongbaorule=o.hongbao?new l({id:o.hongbao.id,type:o.hongbao.type,promocipher:o.hongbao.cipher,amount:o.hongbao.amount,orderpricelimit:0,quantitylimit:0,disablepromo:o.hongbao.disablepromo}):null,this.events=r.filter((function(t){return t&&"contextchange"!==t.type})),Object.defineProperty(this,"totalpromoamount",{get:function(){var t=this.getpromotools().map((function(t){return t?t.amount:0})).reduce((function(t,e){return t.add(e)}),0);return i.orderamounttotal>0?Math.min(i.orderamounttotal,t):t},enumerable:!0}),Object.defineProperty(this,"totalreduceamount",{get:function(){var t=this.getpromotools().map((function(t){return s.isPlatformPromo(t)||s.isShopPromo(t)?t.amount:0})).reduce((function(t,e){return t.add(e)}),0);return i.orderamounttotal>0?Math.min(i.orderamounttotal,t):t}}),Object.defineProperty(this,"promocipher",{get:function(){return this.getpromotools().map((function(t){return s.isCode(t)?t.promocipher?t.promocipher:"$"+t.password+"$":t?t.promocipher:""})).reduce((function(t,e){return t?e?t+"#"+e:t:e}),"")},enumerable:!0})}return o(t,[{key:"eachPromoTool",value:function(t){for(var e=0;e<p.length;e++){var i=p[e],o=this[i];o&&t(o,i,this)}}},{key:"getpromotools",value:function(){var t=[];return this.eachPromoTool((function(e){t.push(e)})),t}},{key:"removepromotool",value:function(t){this.eachPromoTool((function(e,i,o){e.id===t.id&&e.type===t.type&&(o[i]=null)}))}},{key:"clear",value:function(){this.eachPromoTool((function(t,e,i){i[e]=null}))}}]),t}(),y=o((function t(e){var i=e.id,o=void 0===i?"":i,r=e.titletext,u=void 0===r?"":r,s=e.actiontype,c=void 0===s?"none":s,l=e.redirecturl,d=void 0===l?"":l,a=e.selectstatus,m=void 0===a?"":a;n(this,t),this.id=o,this.isdisplay=!0,this.titletext=u,this.actiontype=c,this.redirecturl=d,this.selectstatus=m})),f=function(t){function e(){return n(this,e),r(this,e,[{id:"",titletext:"选择优惠活动"}])}return i(e,y),o(e)}(),b=function(t){function e(t,i,o,l,d,a){var m;return n(this,e),(m=r(this,e,[{}])).iconurl=d,m.id=t.id,m.type=t.type,m.titletext=s.isShopPromo(t)?"商家立减优惠，"+t.title:t.title,m.labeltext="",m.actiontype="checkbox",null!=t.tipcontext&&null!=t.tipcontext&&""!=t.tipcontext&&(m.tipcontext=t.tipcontext),null==t.reductiontype||t.reductiontype!=c.RANDOM_REDUCTION&&t.reductiontype!=c.DISCOUNT_PROMO?m.showpromoamount=!0:m.showpromoamount=!1,!t.isavailable||0===o.orderamounttotal||o.orderamount<t.orderpricelimit||t.orderpriceuplimit>0&&o.orderamount>=t.orderpriceuplimit||o.quantity<t.quantitylimit?(m.selectstatus="disable",m.memotext=a):l.promoselect&&t.id===l.promoselect.id?(m.selectstatus="selected",m.labeltext="-¥"+l.promoselect.amount):l.shoppromoselect&&t.id===l.shoppromoselect.id?(m.selectstatus="selected",m.labeltext="-¥"+l.shoppromoselect.amount):l.discountcardselect&&u(l.discountcardselect,t)?(m.memotext="不与商家折扣卡同享",m.selectstatus="disable"):(m.selectstatus="unselected",l.couponselect&&u(l.couponselect,t)||l.couponselect&&l.couponselect.afterreducelimit>0&&o.orderamount-l.totalreduceamount-t.amount<l.couponselect.afterreducelimit?m.memotext="不与抵用券同享":l.shopcouponselect&&u(l.shopcouponselect,t)?m.memotext="不与商家抵用券同享":l.hongbaoselect&&u(l.hongbaoselect,t)?m.memotext="不与现金券同享":l.codeselect&&u(l.codeselect,t)&&(m.memotext="不与优惠代码同享")),m}return i(e,y),o(e)}(),x=function(t){function e(){var t;return n(this,e),(t=r(this,e,[{}])).memotext="",t.labeltext="",t.promptbar="",t.isenable=!0,t}return i(e,y),o(e)}(),g=function(t){function e(t,i,o,u,s){var c;return n(this,e),c=r(this,e,[{}]),s=t[0],c.id=s.id,c.type=s.type,c.iconurl=u,c.actiontype="checkbox",2005===t[0].gifttype?c.titletext=t.reduce((function(t,e){var i="满"+e.orderpricelimit+"返"+e.amount;return t?t+", "+i:"实付"+i}),""):c.titletext=s.title,o.giftselect?c.selectstatus="selected":i.orderamount>0&&i.orderamount>=s.orderpricelimit?c.selectstatus="unselected":c.selectstatus="disable",c}return i(e,y),o(e)}(),v=function(t){function e(t,i,o){var u;if(n(this,e),(u=r(this,e,[{id:"",titletext:"积分"}])).labeltext="",u.memotext="",o.pointselect)u.id=o.pointselect.id,u.type=o.pointselect.type,u.labeltext="-¥"+o.pointselect.amount,u.selectstatus="selected",u.actiontype="checkbox";else{var s=null,c=0;t.exchangerules.forEach((function(e){t.balance>e.pointlimit&&e.amount>c&&e.amount<=i.orderamount&&(s=e,c=e.amount)})),s?(u.id=s.id,u.type=s.type,u.labeltext="可用"+s.pointlimit+"积分抵"+s.amount+"元",u.selectstatus="unselected",u.actiontype="checkbox"):(u.memotext="现有积分"+t.balance+"，满500可抵5元",u.redirecturl="dianping://web?url=http%3A%2F%2Fh5.dianping.com%2Ftuan%2Fscore%2Frule.html%3Fmemberpoint%3D"+t.balance,u.actiontype="redirect")}return u}return i(e,y),o(e)}(),U=o((function t(){n(this,t),this.bookinggifts=[]})),T=function(t){function e(t,i,o,u){var s;return n(this,e),(s=r(this,e,[{}])).id=t.id,s.type=t.type,s.iconurl=u,s.titletext="商家折扣卡"+parseFloat((10*t.discount).toFixed(1))+"折优惠",s.actiontype="none",t.discountTotalUsed>=t.discountTotalLimit?(s.labeltext="",s.highlighttext="您最多可享"+t.discountTotalLimit+"次折扣，剩余0次"):i.quantity+t.discountTotalUsed>t.discountTotalLimit?t.discountQuantityUsed>=t.discountQuantityLimit?(s.labeltext="",s.highlighttext="每天最多可享"+t.discountQuantityUsed+"次折扣，今天剩0次"):i.quantity+t.discountQuantityUsed>t.discountQuantityLimit?t.discountTotalLimit-t.discountTotalUsed<=t.discountQuantityLimit-t.discountQuantityUsed?(s.labeltext="-¥"+k((1-t.discount)*i.price)+(t.discountTotalLimit-t.discountTotalUsed==1||1==i.quantity?"":"×"+(t.discountTotalLimit-t.discountTotalUsed)),s.highlighttext="您最多可享"+t.discountTotalLimit+"次折扣，剩余"+(t.discountTotalLimit-t.discountTotalUsed)+"次"):(s.labeltext="-¥"+k((1-t.discount)*i.price)+(t.discountQuantityLimit-t.discountQuantityUsed==1||1==i.quantity?"":"×"+(t.discountQuantityLimit-t.discountQuantityUsed)),s.highlighttext="每天最多可享受"+t.discountQuantityLimit+"次折扣，今天剩"+(t.discountQuantityLimit-t.discountQuantityUsed)+"次"):(s.labeltext="-¥"+k((1-t.discount)*i.price)+(t.discountTotalLimit-t.discountTotalUsed==1||1==i.quantity?"":"×"+(t.discountTotalLimit-t.discountTotalUsed)),s.highlighttext="您最多可享"+t.discountTotalLimit+"次折扣，剩余"+(t.discountTotalLimit-t.discountTotalUsed)+"次"):t.discountQuantityUsed>=t.discountQuantityLimit?(s.labeltext="",s.highlighttext="每天最多可享"+t.discountQuantityUsed+"次折扣，今天剩0次"):i.quantity+t.discountQuantityUsed>t.discountQuantityLimit?0==t.discountQuantityUsed?(s.labeltext="-¥"+k((1-t.discount)*i.price)+(t.discountQuantityLimit-t.discountQuantityUsed==1||1==i.quantity?"":"×"+(t.discountQuantityLimit-t.discountQuantityUsed)),s.highlighttext="每天最多可享"+t.discountQuantityLimit+"次折扣"):(s.labeltext="-¥"+k((1-t.discount)*i.price)+(t.discountQuantityLimit-t.discountQuantityUsed==1||1==i.quantity?"":"×"+(t.discountQuantityLimit-t.discountQuantityUsed)),s.highlighttext="每天最多可享"+t.discountQuantityLimit+"次折扣，今天剩"+(t.discountQuantityLimit-t.discountQuantityUsed)+"次"):s.labeltext="-¥"+k((1-t.discount)*i.price)+(1==i.quantity?"":"×"+i.quantity),s}return i(e,y),o(e)}(),Q=o((function t(e,i,o){n(this,t),this.id=e.id,this.type=e.type,this.title=e.title,this.memotext="",this.iconurl="",this.linkbutton=void 0,this.actiontype="none"})),L=o((function t(e,i,o,r){n(this,t),this.type=e||"render",this.promochoice={},this.couponchoice={},this.shopcouponchoice={},this.giftchoice={},this.pointchoice={},this.bookinggiftchoice={},this.discountcardchoice={},this.state=o||{},this.error=r||""})),q=o((function t(e){n(this,t),e=e||{},this.text=e.text,this.type=e.type,this.modal=e.modal,this.redirecturl=e.redirecturl})),P=o((function t(e){n(this,t),e=e||{},this.header=e.header||"",this.footer=e.footer||[],e.paragraphs&&e.paragraphs.length>0&&(this.body=e.paragraphs.map((function(t){return new N({iconurl:e.iconurl,text:t})})))})),N=o((function t(e){n(this,t),e=e||{},this.iconurl=e.iconurl||"",this.text=e.text||""}));function k(t){return Math.ceil((1e4*t).toFixed(0)/100)/100}module.exports.PromoTool=l,module.exports.newPromoTool=d,module.exports.Context=m,module.exports.PromoDeskState=h,module.exports.UIComponent=y,module.exports.UIPromoChoice=f,module.exports.UIPromo=b,module.exports.UICouponChoice=x,module.exports.UIGiftChoice=g,module.exports.UIPointChoice=v,module.exports.UIBookingGiftChoice=U,module.exports.UIBookingGift=Q,module.exports.UILinkButton=q,module.exports.UIModal=P,module.exports.UIDrawing=L,module.exports.DiscountPromoTool=a,module.exports.UIDiscountChoice=T,module.exports.toNum=k; 
 			}); 
		define("packages/tuan/npm/@dp/mina-promodesk/promodesk.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var o=require("./enum").PromoDeskPlatform,e=require("./model"),t=e.Context,n=e.PromoDeskState,i=e.UIPromoChoice,r=e.UICouponChoice,c=e.UIPointChoice,s=e.UIDrawing,p=require("./promoutils"),a=require("./eventhandler");module.exports.renderPromoDesk=function(e,l,u,m){console.log("info:**********Now Using Pay Promo Static 2-1.0.27!**********");var h={};try{h=JSON.parse(m),function(o,e,t,n){if(!(o&&e&&t&&n))throw new Error("invalid request");if(!e.productid||!e.productcode)throw new Error("invalid context")}(e,l,u,h)}catch(o){return new s("error",{},u,"invalid input")}l=new t(l,h);try{p.resetOrderAmount(l,h);var d=new n(u,l,h,e);p.resetPromoRule(l,h),l.orderamounttotal>0?e.forEach((function(o){!function(o,e,t,n){var i=a[o.type];i&&i(o,e,t,n);!function(o,e,t,n){var i=0;t.eachPromoTool((function(o,e,t){"hongbaoselect"!==e&&(i+=o.amount)})),t.hongbaoselect&&t.hongbaorule&&(t.hongbaoselect.amount=Math.min(t.hongbaorule.amount,Math.max(0,Math.round(100*(e.orderamounttotal-i))/100)))}(0,e,t)}(o,l,d,h)})):d.clear();var g=function(e,t,n){var a=new s;if(n.promo||n.shoppromo){var l=new i;l.promos=[],n.promo&&n.promo.promogroups.forEach((function(o){l.promos.push(p.toUIPromo(o,e,t))})),n.shoppromo&&n.shoppromo.promogroups.forEach((function(o){l.promos.push(p.toUIPromo(o,e,t))})),a.promochoice=l}var u=new r;if(o.isMt(e.platform)){u.titletext="抵用券";var m=0;p.isDisableCoupon(t.promoselect)&&(m+=t.promoselect.amount),p.isDisableCoupon(t.shoppromoselect)&&(m+=t.shoppromoselect.amount),u.promptbar="以下优惠任选一种",m>0&&(u.promptbar+="，不与立减"+m+"元同享")}else u.titletext="现金券/抵用券/优惠码",u.promptbar="抵用券/优惠码/现金券任选一种，支付完成优惠不可退";n.coupon?(u.isenable=!0,u.actiontype="redirect",t.couponselect?(u.labeltext="-¥"+t.couponselect.amount,u.id=t.couponselect.id):t.codeselect?(u.labeltext="-¥"+t.codeselect.amount,u.id=t.codeselect.id):t.hongbaoselect?(u.labeltext="-¥"+t.hongbaoselect.amount,u.id=t.hongbaoselect.id):p.isDisableCoupon(t.promoselect)?u.memotext="不与立减同享":p.isDisableCoupon(t.shoppromoselect)?u.memotext="不与商家立减同享":p.isDisableCoupon(t.shopcouponselect)&&(u.memotext="不与商家抵用券同享")):(u.isenable=!1,u.actiontype="none",u.memotext="本商户不可用");if(a.couponchoice=u,n.shopcoupon&&n.shopcoupon.coupons.length>0){var h=new r;h.titletext="商家抵用券",h.isenable=!0,h.actiontype="redirect",t.shopcouponselect?(h.labeltext="-¥"+t.shopcouponselect.amount,h.id=t.shopcouponselect.id):p.isDisableShopCoupon(t.promoselect)?h.memotext="不与立减同享":p.isDisableShopCoupon(t.shoppromoselect)?h.memotext="不与商家立减同享":p.isDisableShopCoupon(t.couponselect)?h.memotext="不与抵用券同享":p.isDisableShopCoupon(t.codeselect)?h.memotext="不与优惠代码同享":p.isDisableShopCoupon(t.hongbaoselect)&&(h.memotext="不与现金券同享"),a.shopcouponchoice=h}n.gifts&&n.gifts.length>0&&(a.giftchoice=p.toUIGiftChoice(n.gifts,e,t));n.point&&n.point.exchangerules&&(a.pointchoice=new c(n.point,e,t));n.bookinggift&&(t.bookinggiftselect=p.toBookingGiftSelect(n.bookinggift,e,t.totalpromoamount),a.bookinggiftchoice=p.toUIBookingGiftChoice(n.bookinggift.bookinggifts,e,t));n.discountcard&&n.discountcard.discounts.length>0&&(a.discountcardchoice=p.toUIDiscoutCardChoice(n.discountcard.discounts[0],e,t));return console.log(""),a.state=t,a.config="",a}(l,d,h);return console.log("info:**********End the Use of Pay Promo Static 2-1.0.27!**********"),g}catch(o){return new s("error",{},u,o)}}; 
 			}); 
		define("packages/tuan/npm/@dp/mina-promodesk/promoutils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var o=require("./enum"),t=o.PromoToolType,i=o.ReductionType,r=o.PromoDeskPlatform,e=require("./model"),n=e.PromoTool,u=e.UIPromo,p=e.UIGiftChoice,m=e.UIBookingGiftChoice,a=e.UIBookingGift,d=e.UILinkButton,c=e.UIModal,s=e.DiscountPromoTool,l=e.UIDiscountChoice,f=e.toNum,y=require("./common");function h(o,r){if(o.type==t.DISCOUNT||o.type==t.SHOP_PROMO){if(o.reductiontype==i.FIXED_AMOUNT)return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:o.orderpricelimit,quantitylimit:o.quantitylimit,disablepromo:o.disablepromo});if(o.reductiontype==i.FREE_QUANTITY)return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:r.price.mul(o.freequantity),orderpricelimit:o.orderpricelimit,quantitylimit:o.quantitylimit,disablepromo:o.disablepromo});if(o.reductiontype==i.RANDOM_REDUCTION)return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:o.orderpricelimit,quantitylimit:o.quantitylimit,disablepromo:o.disablepromo});if(o.reductiontype==i.DISCOUNT_PROMO){var e=r.price.mul(o.amount);o.maxpromolimit>0&&r.price.mul(o.amount)>o.maxpromolimit&&(e=o.maxpromolimit);var u=new n({id:o.id,type:o.type,promocipher:o.cipher,amount:y.toNum(e),orderpricelimit:o.orderpricelimit,orderpriceuplimit:o.orderpriceuplimit,quantitylimit:o.quantitylimit,disablepromo:o.disablepromo});return u.promocipher=u.promocipher+"("+u.amount+")",u}}else if(o.type==t.MT_DISCOUNT||o.type==t.MT_SHOP_PROMO){var p=r.quantity;if(r.quantity>o.maxquantity&&(p=o.maxquantity),p>0&&o.promoamount[p])return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.promoamount[p],orderpricelimit:0,quantitylimit:p,disablepromo:o.disablepromo})}else if(o.type==t.GIFT||o.type==t.ARRIVE_SHOP_GIFT)return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:o.orderpricelimit,quantitylimit:o.quantitylimit,disablepromo:o.disablepromo,passward:null,afterpromolimit:o.afterpromolimit});return null}function b(o){if(o.type==t.AFTER_PROMO_AMOUNT_COUPON){var i=new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:o.orderpricelimit,quantitylimit:0,disablepromo:o.disablepromo});return i.afterreducelimit=Number(o.id.split("/")[1]),i}return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:o.orderpricelimit,quantitylimit:0,disablepromo:o.disablepromo})}function g(o){return r.isMt(o.platform)?"https://www.dpfile.com/app/pay-promo-static/js/mt-reduction-3x.2f0be85095af4ac5e85a9e3fbc6747fc.png":"https://www.dpfile.com/app/pay-promo-static/js/dp-reduction-3x.77fdfd5be51b78af491520cbc1db100e.png"}function x(o){return r.isMt(o.platform)?"https://www.dpfile.com/app/pay-promo-static/js/mt-gift-3x.e440b8b27b5093a4159440344a40e5a8.png":"https://www.dpfile.com/app/pay-promo-static/js/dp-gift-3x.64374a04fcc883606a2c74e3f9f0584d.png"}function w(o){return r.isMt(o.platform)?"https://www.dpfile.com/app/pay-promo-static/js/mt-card-3x.538df10074a57823212fa9a185a38b70.png":"https://www.dpfile.com/app/pay-promo-static/js/dp-card-3x.ad475241d3ce3c5d05df8daed580134c.png"}function U(o,t){var i=[],r=[],e=[];if(o.promogroups.forEach((function(o){o.promos.forEach((function(o){i.push(o)}))})),i.forEach((function(o){var i=h(o,t);i&&r.push(i)})),r.length<=0)o.promogroups=null;else{r.sort((function(o,t){return o.amount-t.amount}));for(var n=r[0],u=1;u<r.length;u++)r[u].orderpricelimit<=t.orderamount&&(r[u].orderpriceuplimit<=0||r[u].orderpriceuplimit>t.orderamount)&&r[u].amount>=n.amount&&(n=r[u]);for(var p=0;p<i.length;p++)n.id==i[p].id&&e.push(i[p]);o.promogroups.splice(1,o.promogroups.length-1),o.promogroups[0].id="",o.promogroups[0].promos.splice(0,o.promogroups[0].promos.length),o.promogroups[0].promos=e}}module.exports.toPromoSelect=h,module.exports.toCouponSelect=b,module.exports.toCodeSelect=function(o){return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:o.orderpricelimit,quantitylimit:0,disablepromo:o.disablepromo,password:o.password})},module.exports.toGiftSelect=function(o,t){var i=null;if(o&&o.length>0)for(var r=0,e=0;e<o.length;e++){var u=o[e];t.orderamount>=u.orderpricelimit&&u.amount>r&&(r=u.amount,(i=new n({id:u.id,type:u.type,promocipher:u.cipher,amount:0,orderpricelimit:u.orderpricelimit,quantitylimit:0,disablepromo:u.disablepromo})).gifttype=u.gifttype)}return i},module.exports.toHongbaoSelect=function(o){return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:0,quantitylimit:0,disablepromo:o.disablepromo})},module.exports.toPointSelect=function(o,t){var i=null,r=0;return o.exchangerules.forEach((function(e){o.balance>=e.pointlimit&&e.amount>r&&e.amount<=t.orderamount&&(i=new n({id:e.id,type:e.type,promocipher:e.cipher,amount:e.amount,orderpricelimit:0,quantitylimit:0,disablepromo:e.disablepromo}),r=e.amount)})),i},module.exports.toBookingGiftSelect=function(o,i,r){var e=null,n=0;return o.bookinggifts.forEach((function(o){o.promos.forEach((function(o){var u=h(o,i);u&&u.type==t.ARRIVE_SHOP_GIFT&&u.afterpromolimit<=i.orderamounttotal-r&&n<=u.afterpromolimit&&(e=u,n=u.afterpromolimit)}))})),e},module.exports.toPromoSelectList=function(o,t,r){var e=[];return o.promogroups.forEach((function(o){o.promos.forEach((function(o){var u;(u=null!=r&&null!=r.discountcardselect&&o.reductiontype==i.FREE_QUANTITY?function(o,t,i){var r=i.discountcardselect,e=Math.min(Math.min(r.discountTotalLimit-r.discountTotalUsed,r.discountQuantityLimit-r.discountQuantityUsed),o.freequantity),u=o.freequantity-e,p=t.price.mul(u)+parseFloat((r.discount.toFixed(2)*t.price.mul(e)).toFixed(2));return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:p,orderpricelimit:o.orderpricelimit,quantitylimit:o.quantitylimit,disablepromo:o.disablepromo})}(o,t,r):h(o,t))&&e.push(u)}))})),e},module.exports.toCouponSelectList=function(o,t){return o.coupons.map((function(o){return b(o)}))},module.exports.sortedPromoTools=function(o){return o?o.sort((function(o,t){return t.amount-o.amount})):[]},module.exports.toUIPromo=function(o,t,i){for(var r=function(o,t){if(11==t.productcode){var i=null;return o.promos.forEach((function(o){o.isavailable&&(null==i||o.orderpricelimit<i)&&(i=o.orderpricelimit)})),null!=i?"折后满"+i+"元可享":""}return""}(o,t),e=new u(o.promos[0],o,t,i,g(t),r),n=0,p=0;p<o.promos.length;p++){var m=o.promos[p];if(i.promoselect&&m.id==i.promoselect.id){e=new u(m,o,t,i,g(t),r);break}if(i.shoppromoselect&&m.id==i.shoppromoselect.id){e=new u(m,o,t,i,g(t),r);break}var a=h(m,t);a&&m.isavailable&&t.orderamount>=m.orderpricelimit&&(a.orderpriceuplimit<=0||a.orderpriceuplimit>t.orderamount)&&t.quantity>=m.quantitylimit&&a.amount>n&&(n=a.amount,e=new u(m,o,t,i,g(t),r))}return e},module.exports.toUIGiftChoice=function(o,t,i){for(var r=new p(o,t,i,x(t),o[0]),e=0,n=0;n<o.length;n++){var u=o[n];if(i.giftselect&&u.id==i.giftselect.id){r=new p(o,t,i,x(t),u);break}t.orderamount>=u.orderpricelimit&&u.amount>e&&(e=u.amount,r=new p(o,t,i,x(t),u))}return r},module.exports.toUIBookingGiftChoice=function(o,t,i){var r=o[0].promos,e=new m;null!=r&&null!=r&&r.length>0&&r.sort((function(o,t){return o.afterpromolimit-t.afterpromolimit}));var n=null;if(null==i.bookinggiftselect)n=new a(r[0],t,i),r[0].afterpromolimit>t.orderamounttotal-i.totalpromoamount&&(n.memotext="还差"+(r[0].afterpromolimit-(t.orderamounttotal-i.totalpromoamount))+"元即送"+r[0].description);else for(var u=0;u<r.length;u++)if(i.bookinggiftselect.id==r[u].id){n=new a(r[u],t,i),u+1<r.length&&r[u+1].afterpromolimit>t.orderamounttotal-i.totalpromoamount&&(n.memotext="还差"+(r[u+1].afterpromolimit-(t.orderamounttotal-i.totalpromoamount))+"元即送"+r[u+1].description);break}return n&&e.bookinggifts.push(n),e.bookinggifts.length>0&&(e.bookinggifts[0].iconurl=x(t),e.bookinggifts[0].linkbutton=function(o,t){var i=[];return o.forEach((function(o){o.promos.forEach((function(o){i.push(o.title)}))})),new d({text:"特惠规则",type:"modal",modal:new c({header:"到店有礼特惠规则",footer:["以上优惠仅支持在线预订","各到店有礼活动不可同享"],iconurl:x(t),paragraphs:i})})}(o,t)),e},module.exports.substitutePromoSelect=function(o,t,i){if(o.promo&&i.promoselect){var r=null,e=function(o,t){for(var i=0;i<o.length;i++)for(var r=o[i],e=0;e<r.promos.length;e++)if(r.promos[e].id===t.promoselect.id)return r.id;return 0}(o.promo.promogroups,i);o.promo.promogroups.forEach((function(o){if(o.id==e){var i=0;o.promos.forEach((function(o){var e=h(o,t);t.orderamount>=e.orderpricelimit&&t.quantity>=e.quantitylimit&&e.amount>i&&(r=e,i=e.amount)}))}})),i.promoselect=r}},module.exports.getPromoIconUrl=g,module.exports.getDisablePromo=function(o){return o.disablepromo.concat([o.type])},module.exports.isDisableCoupon=function(o){return!!o&&(o.disablepromo.includes(t.COUPON)||o.disablepromo.includes(t.CODE)||o.disablepromo.includes(t.HONGBAO)||o.disablepromo.includes(t.MT_COUPON)||o.disablepromo.includes(t.MT_HONGBAO))},module.exports.isDisableShopCoupon=function(o){return!!o&&(o.disablepromo.includes(t.SHOP_COUPON)||o.disablepromo.includes(t.SHOP_COUPON2)||o.disablepromo.includes(t.DP_SHOP_CAMPAIGN_NEW_CARD)||o.disablepromo.includes(t.MT_SHOPHONGBAO)||o.disablepromo.includes(t.MT_SHOPHONGBAO2))},module.exports.resetPromoRule=function(o,t){t.promo&&(U(t.promo,o),null==t.promo.promogroups&&(t.promo=null)),t.shoppromo&&(U(t.shoppromo,o),null==t.shoppromo.promogroups&&(t.shoppromo=null))},module.exports.resetOrderAmount=function(o,t){if(o.orderamounttotal=o.quantity.mul(o.price),t.discountcard&&t.discountcard.discounts.length>0){var i=function(o,t){if(1==t.length)return t[0];t.sort((function(o,t){return t.discountQuantityLimit-t.discountQuantityUsed-(o.discountQuantityLimit-o.discountQuantityUsed)})),t.sort((function(o,t){return o.discount-t.discount}));for(var i=0;i<t.length;i++)if(!(t[i].discountTotalUsed>=t[i].discountTotalLimit))return t[i];return t[0]}(0,t.discountcard.discounts);t.discountcard.discounts.splice(1,t.discountcard.discounts.length-1),t.discountcard.discounts[0]=i;var r=t.discountcard.discounts[0];if(r){var e=0;e=r.discountTotalUsed>=r.discountTotalLimit?0:o.quantity+r.discountTotalUsed>r.discountTotalLimit?r.discountQuantityUsed>=r.discountQuantityLimit?0:o.quantity+r.discountQuantityUsed>r.discountQuantityLimit?r.discountTotalLimit-r.discountTotalUsed<r.discountQuantityLimit-r.discountQuantityUsed?f((1-r.discount)*o.price)*(r.discountTotalLimit-r.discountTotalUsed):f((1-r.discount)*o.price)*(r.discountQuantityLimit-r.discountQuantityUsed):f((1-r.discount)*o.price)*(r.discountTotalLimit-r.discountTotalUsed):r.discountQuantityUsed>=r.discountQuantityLimit?0:o.quantity+r.discountQuantityUsed>r.discountQuantityLimit?(r.discountQuantityUsed,f((1-r.discount)*o.price)*(r.discountQuantityLimit-r.discountQuantityUsed)):f((1-r.discount)*o.price)*o.quantity,t.discountcard.discounts[0].discount=t.discountcard.discounts[0].discount.toFixed(2),t.discountcard.discounts[0].amount=e.toFixed(2),o.orderamount=(o.orderamount-e).toFixed(2)}}null!=o.extraexpense&&null!=o.extraexpense&&o.extraexpense>0&&(o.orderamount=o.orderamount+o.extraexpense,o.orderamounttotal=o.quantity.mul(o.price)+o.extraexpense)},module.exports.toDiscountCardSelect=function(o){return new s({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,password:o.password,orderpricelimit:o.orderpricelimit,disablepromo:o.disablepromo,discount:o.discount,discountQuantityLimit:o.discountQuantityLimit,discountQuantityUsed:o.discountQuantityUsed,discountTotalLimit:o.discountTotalLimit,discountTotalUsed:o.discountTotalUsed})},module.exports.toUIDiscoutCardChoice=function(o,t,i){return new l(o,t,i,w(t))},module.exports.getCardIconUrl=w; 
 			}); 
		define("packages/tuan/npm/@dp/mina-promodesk/recommend.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../@babel/runtime/helpers/Arrayincludes");var o=require("./enum").PromoToolType,e=require("./promoutils"),t=require("./model").PromoTool;function r(r,i,c){var n=[new t({})],u=[new t({})],s=[new t({})],d=[new t({})];i.promo&&(n=n.concat(e.toPromoSelectList(i.promo,r,c).reduce((function(o,e){return e&&!r.disablepromo.includes(e.type)&&r.orderamount>=e.orderpricelimit&&(e.orderpriceuplimit<=0||e.orderpriceuplimit>r.orderamount)&&r.quantity>=e.quantitylimit&&o.push(e),o}),[]))),i.shoppromo&&(u=u.concat(e.toPromoSelectList(i.shoppromo,r,c).reduce((function(o,e){return e&&!r.disablepromo.includes(e.type)&&r.orderamount>=e.orderpricelimit&&(e.orderpriceuplimit<=0||e.orderpriceuplimit>r.orderamount)&&r.quantity>=e.quantitylimit&&o.push(e),o}),[]))),i.coupon&&(s=s.concat(e.sortedPromoTools(e.toCouponSelectList(i.coupon).reduce((function(o,e){return e&&!r.disablepromo.includes(e.type)&&r.orderamount>=e.orderpricelimit&&o.push(e),o}),[])).slice(0,10))),i.hongbao&&s.push(e.toHongbaoSelect(i.hongbao)),i.shopcoupon&&(d=d.concat(e.sortedPromoTools(e.toCouponSelectList(i.shopcoupon).reduce((function(o,e){return e&&!r.disablepromo.includes(e.type)&&r.orderamount>=e.orderpricelimit&&o.push(e),o}),[])).slice(0,10)));var p=[],l=0;return function t(c,n,u,s){if(i.discountcard&&i.discountcard.discounts.length>0&&(c.push(e.toDiscountCardSelect(i.discountcard.discounts[0])),n.push(i.discountcard.discounts[0].type),u=u.concat(i.discountcard.discounts[0].disablepromo)),0!=s.length)for(var d=s.slice(),a=d.pop(),m=c.map((function(e){return o.isPlatformPromo(e)||o.isShopPromo(e)?e.amount:0})).reduce((function(o,e){return o+e}),0),h=0;h<a.length;h++){var f=a[h];if(!(u.includes(f.type)||f.disablepromo.includesAny(n)||f.afterreducelimit>0&&r.orderamount-m<f.afterreducelimit)){var b=c.slice(),g=n.slice(),y=u.slice();f.type>0&&(b.push(f),g.push(f.type),y=y.concat(f.disablepromo)),t(b,g,y,d)}}else{var P=c.reduce((function(o,e){return o+e.amount}),0);P>l&&(p=c,l=P)}}([],[],[],[s,d,n,u]),p}module.exports.recommend=function(t,i,c){i.clear(),c.discountcard&&c.discountcard.discounts.length>0&&(i.discountcardselect=e.toDiscountCardSelect(c.discountcard.discounts[0]),i.discountcardselect.promocipher=i.discountcardselect.promocipher+"("+i.discountcardselect.amount+")"),function(e,t){t.forEach((function(t){o.isPlatformPromo(t)?e.promoselect=t:o.isShopPromo(t)?e.shoppromoselect=t:o.isPlatformCoupon(t)?e.couponselect=t:o.isShopCoupon(t)?e.shopcouponselect=t:o.isHongbao(t)?e.hongbaoselect=t:o.isBookingGift(t)&&(e.bookinggiftselect=t)}))}(i,r(t,c,i)),i.giftselect=e.toGiftSelect(c.gifts,t),c.point&&(i.pointselect=e.toPointSelect(c.point,t))},module.exports.getRecommendPromoTools=r; 
 			}); 
		define("packages/tuan/pages/ordersubmit/lx.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.couponMc=function(t,e){if(!t||!t.id)return;o("moduleClick","b_gc_3petpoc4_mc",{promotion_id:t.id,promotion_title:t.titletext,index:e})},exports.lx=o,exports.promoDeskMv=function(t){var e=t.promos,i=t.coupon,n=t.shopcoupon;t.discountCard;(e||[]).forEach((function(t,e){o("moduleView","b_gc_xhe1al9r_mv",{promotion_id:t.id,promotion_title:t.titletext,select_status:"selected"===t.selectstatus?1:0,index:e})})),[i,n].filter((function(t){return t&&t.id})).forEach((function(t,e){o("moduleView","b_gc_3petpoc4_mv",{promotion_id:t.id,promotion_title:t.titletext,index:e})}))},exports.promoMc=function(t,e,i){o("moduleClick","b_gc_xhe1al9r_mc",{promotion_id:t.id,promotion_title:t.titletext,select_status_change:i?1:0,index:e})};var t=getApp().induction.LX;function o(o){for(var e=arguments.length,i=new Array(e>1?e-1:0),n=1;n<e;n++)i[n-1]=arguments[n];t[o].apply(t,i)} 
 			}); 
		define("packages/tuan/utils/adu_track/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var d="beta",e="ppe",t="product",a={};a[d]="//m.51ping.com/adp/log",a[e]="//m.51ping.com/adp/log",a[t]="//m.dianping.com/adp/log";var i={};i[d]="//dsp.51ping.com/fb/pyq/generatefb",i[e]="//dsp.51ping.com/fb/pyq/generatefb",i[t]="//dsp.dianping.com/fb/pyq/generatefb";function o(d,e){return(d||"").replace(new RegExp("(?:^|&)"+e+"=[^&=?]*","ig"),"")}function n(d,e,i,n){i=i||{};var p=(n=n||{}).env||t,_="https:"+(a[p]||a[t]),s="",c="";try{s=decodeURIComponent(wx.getStorageSync("_lx_sdk_lxcuid")||""),c=decodeURIComponent(wx.getStorageSync("unionid")||wx.getStorageSync("unionId")||"")}catch(d){}var m=e._fb_;/(%253d|%253D|%3d|%3D)/.test(m)&&(m=decodeURIComponent(m)),/^(http|https)/.test(m)&&(m=decodeURIComponent(m)),m=o(m,"act"),m+="&act=4&adClient=miniapp",i.openid?m=(m=o(m,"openid"))+"&openid="+i.openid:d&&(m=(m=o(m,"openid"))+"&openid="+d),s&&(m=(m=o(m,"_lxsdk_cuid"))+"&_lxsdk_cuid="+s),c&&(m=(m=o(m,"unionid"))+"&unionid="+c),i.adshop_id&&(m=(m=o(m,"adshop_id"))+"&adshop_id="+i.adshop_id),i.mtadshop_id&&(m=(m=o(m,"mtadshop_id"))+"&mtadshop_id="+i.mtadshop_id),"tuandetail"===i.pageName&&(!/addeal_id/.test(m)&&i.addeal_id&&(m=m+"&addeal_id="+i.addeal_id),!/mtaddeal_id/.test(m)&&i.mtaddeal_id&&(m=m+"&mtaddeal_id="+i.mtaddeal_id)),e.utm&&(m=(m=o(m,"utm"))+"&utm="+e.utm),e.utm_source&&(m=(m=o(m,"utm_source"))+"&utm_source="+e.utm_source),e.sub_media&&(m=(m=o(m,"sub_media"))+"&sub_media="+e.sub_media),m+="&wx_adu_track_version=2.0.11",wx.request({url:_+"?"+m,data:{},header:{"content-type":"application/json"}})}function p(d,e,a,o,n){d=d||{};var p=(o=o||{}).env||t,_="https:"+(i[p]||i[t]),s="";d.addeal_id?s+="addeal_id="+d.addeal_id+"&":d.mtaddeal_id&&(s+="mtaddeal_id="+d.mtaddeal_id+"&"),d.adshop_id?s+="adshop_id="+d.adshop_id+"&":d.mtadshop_id&&(s+="mtadshop_id="+d.mtadshop_id+"&"),d.openid&&(s+="openid="+d.openid+"&"),e&&(s+="click_id="+e+"&"),(s+=a?"slot_id="+a+"&":"slot_id="+d.slot_id+"&")&&wx.request({url:_,method:"post",data:{landingUrl:s},header:{"content-type":"application/json"},success:function(d){d&&200===d.statusCode&&d.data&&d.data.data&&n(d.data.data)}})}exports.init=function(d,e,t){var a;d&&((d.realtimeFb||d._fb_)&&(e&&e.openid?"true"===d.realtimeFb?p(e,d.gdt_vid,d.slot_id,t,(function(a){d._fb_=a,n(e.openid,d,e,t)})):n(e.openid,d,e,t):(a=function(a){"true"===d.realtimeFb?p(e,d.gdt_vid,d.slot_id,t,(function(a){d._fb_=a,n(e.openid,d,e,t)})):n(a,d,e,t)},function d(e){if(!(e>5)){var t=decodeURIComponent(wx.getStorageSync("openid")||wx.getStorageSync("openId")||"");t?a(t):setTimeout((function(){d(e+1)}),100)}}(0))))}; 
 			}); 
		define("packages/tuan/utils/map.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),r=getApp().bridge.request,t=require("../../../compatible/config/index.js"),a={};module.exports=function(i){if(i){var o,s=i.shopId,n=i.shopUuid;"object"===e(i)&&i.lat&&(o=i);var d=function(e){wx.openLocation({latitude:e.lat,longitude:e.lng,name:e.shopName,address:e.address})};if(o)d(o);else if(n||s)if(a[s]||a[n])d(a[s]||a[n]);else{var u={};n?u.shopUuid=n:u.shopId=s,i.mtsiReferrer&&(u.mtsiReferrer=i.mtsiReferrer);var f=t.API.SHOP_MAP;r({url:t.DOMAIN+f,data:u}).then((function(e){if(e&&200==e.statusCode&&200==e.data.code){var r=e.data.shopInfo;a={},n?a[n]=r:a[s]=r,d(r)}})).catch((function(e){console.error("Detail Map",e)}))}}}; 
 			}); 
		define("packages/tuan/utils/payment.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/createClass"),a=getApp().getConfig(),o=getApp().navigation,c=function(){function c(){n(this,c)}return t(c,[{key:"requestPayment",value:function(e){"production"!==a.ENV?e.responseUrl?wx.request({url:e.responseUrl,success:function(n){setTimeout((function(){e.success&&e.success.call(null,n)}),800)},fail:function(n){e.fail&&e.fail.call(null,n)},complete:function(n){e.complete&&e.complete.call(null,n)}}):console.log("responseUrl is not defined!"):wx.requestPayment({timeStamp:e.timeStamp,nonceStr:e.nonceStr,package:e.package,signType:e.signType,paySign:e.paySign,success:function(n){e.success&&e.success.call(null,n)},fail:function(n){e.fail&&e.fail.call(null,n)},complete:function(n){e.complete&&e.complete.call(null,n)}})}},{key:"h5CashierPay",value:function(n){var t,a=n.isBeta?"https://stable.pay.test.sankuai.com/i/cashier/show/index":"https://npay.meituan.com/i/cashier/show/index",c=encodeURIComponent(n.callbackUrl||""),l={auth:"v2",tradeno:encodeURIComponent(n.tradeNO||""),pay_token:encodeURIComponent(n.payToken||""),pay_success_url:c,redr_url:c};n.token&&(l.token=encodeURIComponent(n.token||"")),n.degradeStatus&&(l=e(e({},l),{},{degrade_ext_param:n.degradeExtParam,app_id:n.appId,openid:n.openId})),a="".concat(a,"?").concat((t=l,Object.keys(t).map((function(e){return"".concat(e,"=").concat(t[e])})).join("&")),"#index");var s="/pages/webview/webview?url=".concat(encodeURIComponent(a));console.log("pay degrade: ",s),o.forwardTo({url:s})}}]),c}();exports.default=new c; 
 			}); 
		__wxRoute = 'packages/tuan/components/discount-detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/tuan/components/discount-detail/index.js';	define("packages/tuan/components/discount-detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{options:{type:Object,observer:"init",value:null}},data:{popupShow:!1,animationType:"",outerCouponItems:[],outerReductionItems:[],popupReductionItems:[],merchantCoupons:[],platformCoupons:[]},methods:{init:function(t){t&&this.fetchDiscountInfo(t)},getUrlHost:function(){var t=this.properties.options,o=t.env,n=void 0===o?"prod":o,e=t.channel;return{"mt.prod":"https://i.meituan.com","mt.beta":"http://test.i.meituan.com","dp.prod":"https://mapi.dianping.com","dp.beta":"https://mapi.51ping.com"}["".concat(void 0===e?"mt":e,".").concat(n)]},getDiscountInfoUrl:function(){var t=this.getUrlHost();return"".concat(t,"/pay/promo/couponpromo.bin")+"?token=".concat(this.properties.options.token)},getPlatform:function(t){var o=t.system;return t.model.indexOf("iPad")>-1?3:o.indexOf("iOS")>-1?1:o.indexOf("Android")>-1?2:o.indexOf("macOS")>-1||o.indexOf("Windows")>-1?0:5},getDiscountInfoBody:function(){var t=this.properties.options,o=t.dealId,n=t.cityId,e=t.shopId,i=t.shopuuid,s=t.channel,r=t.lng,a=void 0===r?"":r,u=t.lat,p=void 0===u?"":u,c=t.usercode,d=t.sysInfo,h={beautyDealNewType:!1,longitude:a,latitude:p,producttype:0,shopid:e,cityid:n,productid:o,usercode:c,clienttype:4,platform:this.getPlatform(d)};return"dp"===s&&(h.shopuuid=i),h},getPromoInfoDescItems:function(t,o){for(var n=0;n<t.length;n++)if(t[n]&&t[n].type===o)return t[n].promoInfoDescItems||[];return[]},getOuterDiscountItems:function(t,o){var n=(t=t||{}).promoInfoItems,e=void 0===n?[]:n;return this.getPromoInfoDescItems(e,o)},handleReductionItemsStyle:function(t){for(var o=[],n=0;n<t.length;n++){var e=t[n]||{},i=void 0;try{i=JSON.parse(e.text)}catch(t){console.error("解析外露立减信息失败",t),i=[]}o.push(i)}return o},getCouponParams:function(t){var o=this.properties.options,n=o.shopId,e=o.dealId,i=o.usercode,s=o.cx,r=void 0===s?"":s,a=o.sysInfo;return{shopid:n,productId:e,usercode:i,cx:r,coupongroupid:t.couponGroupId,clienttype:4,platform:this.getPlatform(a)}},getTakeCouponUrl:function(t){var o=this.getUrlHost();return"".concat(o,"/pay/promo/unifiedissuecoupon.bin")+"?token=".concat(t||this.properties.options.token)},getCouponItem:function(t){return this.data.merchantCoupons[t]},requestMerchantCoupon:function(t,o){var n=t.currentTarget.dataset.index,e=this.getCouponItem(n),i=this.getCouponParams(e),s=this.getTakeCouponUrl(o),r=this;r.isSubmiting||(r.isSubmiting=!0,wx.request({url:s,data:i,method:"post",header:{"Content-Type":"application/x-www-form-urlencoded"},success:function(t){var o=t.data||{};r.handleTakeCouponRes(o,n)},fail:function(t){console.error("领券失败",t),wx.showToast({icon:"none",title:"领券失败，请稍后尝试",duration:1500})},complete:function(){r.isSubmiting=!1}}))},takeMerchantCoupon:function(t){var o=this.properties.options,n=o.token,e=o.channel,i=this;if(n)i.requestMerchantCoupon(t,n);else{var s=getApp();"mt"===e?s.login((function(){i.requestMerchantCoupon(t,s.globalData.token)})):s.bridge.login().then((function(o){var n=o.token;i.requestMerchantCoupon(t,n)}))}},updateCouponItemStatus:function(t){var o={};this.data.merchantCoupons[t].canAssign=!1,o["merchantCoupons[".concat(t,"]")]=this.data.merchantCoupons[t],this.setData(o),wx.showToast({title:"领取成功",icon:"none",duration:1500})},handleTakeCouponRes:function(t,o){t.isSuccess?this.updateCouponItemStatus(o):wx.showToast({title:t.errorMsg&&t.errorMsg.errorMsg||"领券失败，请稍后尝试",icon:"none",duration:1500})},PopupReductionItems:function(t){return t&&t.reductionPromo&&t.reductionPromo.promoInfoDescItems||[]},handleDisplayData:function(t){var o=t.concisePromoInfo,n=t.detailPromoInfo,e=this.getOuterDiscountItems(o,1),i=this.getOuterDiscountItems(o,3),s=this.PopupReductionItems(n),r=n&&n.merchantCoupons||[],a=n&&n.platformCoupons||[];this.setData({outerCouponItems:i,outerReductionItems:this.handleReductionItemsStyle(e),popupReductionItems:s,merchantCoupons:r,platformCoupons:a})},fetchDiscountInfo:function(t){var o=this.getDiscountInfoUrl(),n=this.getDiscountInfoBody(),e=this;wx.request({url:o,method:"post",data:n,header:{"Content-Type":"application/x-www-form-urlencoded"},success:function(t){var o=t.data,n=void 0===o?{}:o;e.handleDisplayData(n)},fail:function(t){console.error("fetchDiscountInfo error",t)}})},handleAnimationEnd:function(){var t=this;"animation-fade-out"===this.data.animationType&&this.setData({popupShow:!1,animationType:""},(function(){t.triggerEvent("popupchange",!1)}))},showDiscountDetailPopup:function(){var t=this;this.setData({popupShow:!0,animationType:"animation-fade-in"},(function(){t.triggerEvent("popupchange",!0)}))},hideDiscountDetailPopup:function(){this.setData({animationType:"animation-fade-out"})}}}); 
 			}); 	require("packages/tuan/components/discount-detail/index.js");
 		__wxRoute = 'packages/tuan/components/fee-detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/tuan/components/fee-detail/index.js';	define("packages/tuan/components/fee-detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{data:{type:Object,value:null,observer:function(e){e&&this.init(e)}},channel:{type:String,value:"mt"}},data:{tbody:[],thead:[],desc:""},methods:{init:function(e){e&&e.drivingSchoolFees&&e.drivingSchoolFees.length>0&&this.setData({thead:e.feeTableHeaders||[],tbody:e.drivingSchoolFees||[],desc:e.desc||""})}}}); 
 			}); 	require("packages/tuan/components/fee-detail/index.js");
 		__wxRoute = 'packages/tuan/components/general-tip/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/tuan/components/general-tip/index.js';	define("packages/tuan/components/general-tip/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{showCloseIcon:{type:Boolean,value:!1},marginBottom:{type:String},padding:{type:String,value:""},borderRadius:{type:String,value:""},horizontal:{type:String,value:"center"},options:{type:Object,value:null,observer:function(t){t&&this.fetchGeneralTips(t)}}},data:{closeTips:!0,title:"",hintMsg:"",iconUrl:"",backgroundColor:"",textColor:"",jumpUrl:""},methods:{getUrlMap:function(){return{"dp-beta":"https://m.51ping.com","dp-prod":"https://m.dianping.com","mt-beta":"https://test.i.meituan.com","mt-prod":"https://i.meituan.com"}},getUrl:function(t,e){var n="".concat(e,"-").concat(t),o=this.getUrlMap();return"".concat(o[n],"/dzgm/notice.json")},getQueryData:function(){var t=this.properties.options,e=t.channel,n=t.dealId,o=t.shopid;return{channel:e,sceneid:2,dealGroupId:n,bizid:o||"",shopid:o||"",shopuuid:t.shopuuid||"",lat:t.lat||"",lng:t.lng||""}},parseContent:function(t){var e="";if(!t)return e;try{var n=JSON.parse(t);e=n[0]&&n[0].text}catch(t){console.error("parse content error",t)}return e},fetchGeneralTips:function(){var t=this.getQueryData(),e=this.properties.options,n=e.swimlane,o=e.env,r=e.channel,i=this.getUrl(o,r),a=this;wx.request({url:i,data:t,header:{swimlane:n},success:function(t){var e=t.data;if(e.code&&200===e.code){var n=(e.result?e.result[0]:{})||{};a.setData({hintMsg:a.parseContent(n.content)||"",title:n.title||"",iconUrl:n.icon||"",backgroundColor:n.bgColor||"",textColor:n.textColor||"",jumpUrl:n.redirectUrl})}},fail:function(t){console.error("获取小黄条信息失败:",t)}})},closeTipsToggle:function(){this.setData({closeTips:!1})},getJumpurl:function(t,e){return t=encodeURIComponent(t),"dp"===e?"/pages/webview/webview?url=".concat(t):"/index/pages/h5/h5?weburl=".concat(t)},jump:function(){if(this.data.jumpUrl){var t=this.getJumpurl(this.data.jumpUrl,this.properties.options.channel);wx.navigateTo({url:t})}}}}); 
 			}); 	require("packages/tuan/components/general-tip/index.js");
 		__wxRoute = 'packages/tuan/components/practice-driving-place/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/tuan/components/practice-driving-place/index.js';	define("packages/tuan/components/practice-driving-place/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{data:{type:Object,value:null,observer:function(t){t&&this.init(t)}}},data:{placeInfo:null},methods:{getFetchUrl:function(t){return"".concat("prod"===t?"https://mapi.dianping.com":"https://mapi.51ping.com").concat("/general/platform/dztgdetail/getdrivingpoi.bin")},getClientType:function(t){return{mt:200400,dp:100400}[t]},getLxStatus:function(t){var e,i=t.shopDistance;return i<=500?e=1:i>500&&(e=2),e},init:function(t){var e=t.swimlane,i=void 0===e?"":e,n=t.shopId,a=t.dealId,o=t.env,d=t.lat,s=void 0===d?"":d,r=t.lng,u=void 0===r?"":r,c=t.cityId,p=void 0===c?"":c,l=t.channel,h=void 0===l?"":l,v=t.shopuuid,g=void 0===v?"":v,m=this.getFetchUrl(o),f=this;wx.request({method:"get",url:m,header:{swimlane:i},data:{dealGroupId:a,shopIdStr:n,userLat:s,userLng:u,cityId:p,shopUuid:g,clientType:f.getClientType(h)},success:function(t){var e=t.data,i=void 0===e?[]:e,n=i&&i[0]||null;if(n){f.setData({placeInfo:n});var a={};"mt"===h||(a=getApp().induction.LX);var o={yard_poi_id:n.shopId,distance:n.distance};if(n.shopInvalidText)o.status=0;else if(n.shopDistance>0){var d=f.getLxStatus(n);"number"==typeof d&&(o.status=d)}a&&a.moduleView&&a.moduleView("b_gc_mq0w3uii_mv",o)}},fail:function(t){console.error("获取练车场信息失败",t)}})}}}); 
 			}); 	require("packages/tuan/components/practice-driving-place/index.js");
 		__wxRoute = 'packages/tuan/components/promodesk/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/tuan/components/promodesk/index.js';	define("packages/tuan/components/promodesk/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/toConsumableArray");Component({behaviors:[],properties:{openPromoDesk:{type:Boolean,value:!1,observer:"showHandler"},promocipher:String,token:String,productId:String,productCode:{type:Number,value:1},cityid:Number,price:Number,quantity:{type:Number,value:1,observer:"resetHandler"},category:{type:Number,value:NaN},pageSize:{type:Number,value:25},curCouponId:String,autoMode:Boolean,env:String},data:{platform:7001e4,init:!1,isFetching:!1,isEnd:!1,isError:!1,curType:0,start:0,type:[0,1,2,3],typeBoundary:[1,3],list:[],listUnusable:[],listShop:[],listShopUnusable:[],listName:["list","listUnusable","listShop","listShopUnusable"],couponSelected:null},ready:function(){this._ready()},moved:function(){},detached:function(){},methods:{_ready:function(){var t=this.data.category;isNaN(t)||this.setData({shopData:{init:!1,isFetching:!1,isEnd:!1,isError:!1,curType:2,start:0,couponSelected:null}}),this._validParam()&&this.data.autoMode&&this.fetch()},fetch:function(e){var a=this,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this._noop,n=this.data,i=n.token,r=n.productId,s=n.productCode,c=n.cityid,d=n.price,u=n.quantity,l=n.promocipher,p=n.platform,h=n.pageSize,g=n.type,m=n.typeBoundary,y=n.category;isNaN(e)||(y=e);var v=1===y?this.data.shopData||{}:this.data,f=v.isFetching,D=v.isEnd,S=v.isError,b=v.init,_=v.curType,E=v.start,N=m[isNaN(y)?0:parseInt(y)];if(D&&!b)return this._updatePagingData({init:!0},y);f||D||S||_>=g.length||g[_]>N||(this._updatePagingData({isFetching:!0},y),this._reqwest({url:this._getDomain()+"/pay/generalpromo/v1/getgeneralpromodeskcoupon.jsonp",data:{promoproduct:JSON.stringify({productid:r,productcode:s,price:d,quantity:u}),token:i,cityid:c,platform:p,limit:h,cipher:l,start:E,type:g[_]}}).then((function(e){var n=e.code,i=e.data;if(200!==n)throw e;var r=i.startIndex,s=i.isEnd,c=i.list,d=i.nextStartIndex;if(r===E){var u=a.data.listName[g[_]];if(u){var l={isFetching:!1,isEnd:_===N&&s,start:s?0:h?h+E:d},p={};s&&(l.curType=++_),c.map((function(t){t.deadlineFlag=a._compareDate(t.endDate),t.thresholdFlag=/无.*门槛/.test(t.limitText),t.descText=t.descText.map((function(t){return JSON.parse(t)}));var e=t.amount.toString().split(".");return t.amountDetail=e.map((function(t){return{value:t,len:t.length}})),a.data.curCouponId&&!(y?a.data.shopData.couponSelected:a.data.couponSelected)&&t.id===a.data.curCouponId&&a._updatePagingData({couponSelected:t},y),t})),c.length&&(p[u]=[].concat(t(a.data[u]),t(c)));var m=c.length;(m+=0===y?a.data.list.length+a.data.listUnusable.length:1===y?a.data.listShop.length+a.data.listShopUnusable.length:a.data.list.length+a.data.listUnusable.length+a.data.listShop.length+a.data.listShopUnusable.length)<10?setTimeout(a.fetch.bind(a),0):(l.init=!0,o()),a._updatePagingData(l,y),a.setData(p)}}})).catch((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log("PromoDesk Fetch Exception",t),a._updatePagingData({isError:!0},y),a.triggerEvent("exceptionhandler",t)})))},selectHandler:function(t){var e=t.currentTarget.dataset.item,a=t.currentTarget.dataset.usable,o=e.id,n=e.cipher,i=this.data,r=i.category,s=i.shopData,c=(1===r?s.couponSelected:this.data.couponSelected)||null;if(e.promocipher=n,a&&o&&n){if(o===this.data.curCouponId)return this._updatePagingData({couponSelected:null,couponUnSelected:c},r),this.setData({curCouponId:null});var d=e;this._updatePagingData({couponSelected:e},r),this.setData({openPromoDesk:!1}),this.triggerEvent("selectedcoupon",{coupon:d,type:"selectpromotool",category:this.data.category})}},showHandler:function(t,e){t&&(!(1===this.data.category?this.data.shopData||{}:this.data).init&&this._validParam()&&this.fetch())},resetHandler:function(t,e){var a=this;console.log("promodesk reset quantity",e,t),t!==e&&(this.setData({init:!1,isEnd:!1,isError:!1,isFetching:!1,start:0,curType:0,list:[],listUnusable:[],listShop:[],listShopUnusable:[],couponSelected:null}),this.data.autoMode||this.triggerEvent("selectedcoupon",{coupon:{},type:"contextchange"}),setTimeout((function(){a._ready()}),0))},closeHandler:function(t){this.setData({openPromoDesk:!1});var e=this.data.category,a=1===e?this.data.shopData||{}:this.data,o=a.couponSelected,n=a.couponUnSelected;o?this.triggerEvent("selectedcoupon",{coupon:o,type:"selectpromotool",category:e}):this.triggerEvent("selectedcoupon",{coupon:n,type:"unselectpromotool",category:e})},_validParam:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:this.data,e=t.token,a=t.cityid,o=t.productId,n=t.productCode;return!!(e&&o&&n&&a)||(this.triggerEvent("exceptionhandler","promodesk init parameters error"),!1)},_reqwest:function(t){var e=t.url,a=t.data;return new Promise((function(t,o){wx.request({url:e,data:a,success:function(e){var a=e.statusCode,n=e.data;200===a?t(n):o({code:a,msg:"Server Exception"})},fail:function(){o({code:404,msg:"WeiXin/Network Exception"})}})}))},_updatePagingData:function(t,e){1===e?this.setData({shopData:Object.assign({},this.data.shopData,t)}):this.setData(t)},_compareDate:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now(),a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"yyyyMMdd";if(t)return t instanceof Date||(t=new Date(t)),e instanceof Date||(e=new Date(e)),(!/yyyy/i.test(a)||t.getFullYear()===e.getFullYear())&&((!/MM/i.test(a)||t.getMonth()===e.getMonth())&&(!/dd/i.test(a)||t.getDate()===e.getDate()))},_noop:function(){},_getDomain:function(t){return"dev"===this.data.env?"https://mapi.51ping.com":"https://mapi.dianping.com"}}}); 
 			}); 	require("packages/tuan/components/promodesk/index.js");
 		__wxRoute = 'packages/tuan/components/shop-selector/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/tuan/components/shop-selector/index.js';	define("packages/tuan/components/shop-selector/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";getApp();var t=getApp().bridge,e=getApp().induction.OWL,a=getApp().getConfig(),i="/wxmapi/tuan/suitshop";Component({properties:{targetShop:{type:Object},dealGroupId:{type:String}},data:{showShopSelector:!1,shopList:null},ready:function(){this.init()},methods:{init:function(){var e=t.getLbsSync(),a={cityId:t.getCitySync().cityId,dealGroupId:this.data.dealGroupId,lat:e.latitude||"",lng:e.longitude||"",page:1,pageSize:100};this.fetchList(a)},fetchList:function(o){var s=this;t.request({url:a.DOMAIN+i,data:o}).then((function(t){if(!t||200!=t.statusCode||!t.data||200!=t.data.code)throw Error(t);s.setData({shopList:t.data.shops})})).catch((function(t){e.error.addError("Submit Options Error",t,!0),wx.showToast({icon:"none",title:"系统异常请重试",duration:2e3})}))},handleTargetShopClick:function(){this.data.shopList&&this.data.shopList.length>1&&this.setData({showShopSelector:!0})},handleTargetShopSelect:function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("change",e),this.setData({showShopSelector:!1})}}}); 
 			}); 	require("packages/tuan/components/shop-selector/index.js");
 		__wxRoute = 'packages/tuan/components/submit-rules/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/tuan/components/submit-rules/index.js';	define("packages/tuan/components/submit-rules/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{rules:{type:Object}},methods:{}}); 
 			}); 	require("packages/tuan/components/submit-rules/index.js");
 		__wxRoute = 'packages/tuan/components/times-card/times-card';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/tuan/components/times-card/times-card.js';	define("packages/tuan/components/times-card/times-card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=getApp().bridge,i=getApp().navigation,o=require("../../../../compatible/config/index.js");Component({properties:{options:{type:Object,observer:"init"}},data:{showMe:!1},ready:function(){},methods:{init:function(i){var r=this,a=t.getToken();if(i.dealid){var d={};i.shopuuid&&(d.shopuuid=i.shopuuid),i.shopid&&(d.poiid=i.shopid),a&&(d.token=a),t.request({url:o.MAPI_DOMAIN+"/general/platform/dztg/timescardinfo.json",method:"Post",header:{"content-type":"application/x-www-form-urlencoded"},data:e(e({},d),{},{dealid:i.dealid,cityid:i.cityid,clienttype:"100400"})}).then((function(t){if(200===t.statusCode){var i=t.data;r.setData(e(e({},i),{},{showMe:!!i.productId}))}})).catch((function(e){console.log(e)}))}},jump:function(e){i.forwardTo({url:e.currentTarget.dataset.jumpurl})}}}); 
 			}); 	require("packages/tuan/components/times-card/times-card.js");
 		__wxRoute = 'packages/tuan/pages/ordersubmit/ordersubmit';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/tuan/pages/ordersubmit/ordersubmit.js';	define("packages/tuan/pages/ordersubmit/ordersubmit.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../@babel/runtime/helpers/slicedToArray"),o=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../../@babel/runtime/helpers/defineProperty"),r=t(require("../../utils/payment")),i=t(require("../../npm/@dp/mina-promodesk/main.js")),n=require("./lx"),d=(getApp(),getApp().bridge),s=getApp().induction.LOGAN,c=getApp().induction.OWL,p=getApp().induction.LX,u=getApp().navigation,l=getApp().tools.url,h=getApp().getConfig(),m="/packages/tuan/pages/ordersubmit/ordersubmit",g="c_7xi9iibi",f="b_iht0yyig",y="b_5pkbbgvf",I="b_gc_wzfeqsyo_mv",S="b_gc_wzfeqsyo_mc",b="/wxmapi/login/userinfo",k="/general/platform/mtorder/mtcheckoutorder.json",v="/pay/generalpromo/v1/getgeneralpromodesk.jsonp",w="/tuan/order/confirmorder.json",P={data:{category:0,showPromoDesk:!1,promodeskConfig:{autoMode:!1,env:~h.DOMAIN.indexOf("51ping")&&"dev"},orderInfo:{price:0},num:1,sum:0,isShow:!1,hasShopSelect:!1,showShopSelector:!1,targetShop:null,notifyMobile:!1,notifyMobileMsg:"我同意商户电话咨询我何时到店",hasNotifyMobile:!1,couponInfo:{},shopcouponselect:{},limitText:"",cx:"",openId:"",riskText:"该号码不会提供给商家，仅用于接受平台通知信息",buyRules:{}},onLoad:function(t){s.log(" ========== orderSubmit Page Load ========== "+JSON.stringify(t)),this.getOpenIdPlt();try{var e=this,o=d.getToken(),a=d.getLbsSync();d.getCityAsync().then((function(r){e.setData({token:o,cityId:r&&r.cityId||0,lat:a.latitude||"",lng:a.longitude||""}),e.doFetch(t)})).catch((function(a){console.log(a,"err"),e.setData({token:o,cityId:0}),e.doFetch(t)})),d.getFingerprint().then((function(t){e.setData({cx:t})}))}catch(t){s.log(JSON.stringify(t)),c.error.addError("Submit App Init Fail:",t,!0),wx.showToast({icon:"none",title:"系统异常请重试",duration:2e3})}},doFetch:function(t){var e=this;function o(t){return t.replace(/(\d{3})\d{4}(\d{4})/,"$1****$2")}if(1==t.type){var a=JSON.parse(decodeURIComponent(t.orderInfo));this.dealId=a.dealId,this.shopId=a.shopId,this.shopUuid=a.shopUuid;var r=t.num||this.data.num;a.maxPerUser&&this.setData({limitText:"(每人最多买".concat(a.maxPerUser,"份)")}),this.setData({orderInfo:a,sum:this.accMul(a.price,r),num:r,isShow:!0,dealGroupId:a.dealGroupId,price:a.price}),this.fetchPromoDesk(),d.request({url:h.DOMAIN+b,data:{}}).then((function(t){t&&200==t.statusCode&&t.data&&200==t.data.code&&e.setData({mobile:o(t.data.mobile)})})).catch((function(t){console.error(t),c.error.addError("Fetch User Info Fail:",t,!0)})).then((function(){return e.preorder({shopuuid:e.shopUuid,ci:e.data.cityId,dealid:e.dealId,lng:e.data.lng,lat:e.data.lat,shopid:e.shopId,dealgroupid:a.dealGroupId,token:e.data.token,clienttype:100400})})).then((function(t){var o=t.discloseMobile||{},a={title:"购买须知",ruleList:t.purchaseNotes||[]};e.setData({notifyMobile:o.defaultSelect,notifyMobileMsg:o.tipMsg||"",hasNotifyMobile:o.show,targetShop:t.targetShop||{},buyRules:a})})).catch((function(t){console.error(t),c.error.addError("Fetch preorder data Fail:",t,!0)}))}else if(2==t.type){var i=decodeURIComponent(t.orderId);this.orderId=i,d.request({url:h.MAPI_DOMAIN+k,data:{orderId:i,clienttype:100400}}).then((function(t){if(t&&200==t.statusCode){var a=t.data,r=a.mtDealBase,i=void 0===r?{}:r,n=a.title,d=a.totalPrice,s=a.count,c=a.purchaseNotes,p=a.maskedMobileNo,u=a.dealId,l=i.maxLimitPerUser,h=i.price,m=i.id;e.dealId=u;var g={title:"购买须知",ruleList:c||[]},f={mobile:o(p),orderInfo:{maxPerUser:l,title:n,price:h,dealGroupId:m},dealGroupId:m,price:h,sum:d,num:s,isShow:!0,buyRules:g};l&&(f.limitText="(每人最多买".concat(l,"份)")),e.setData(f),e.fetchPromoDesk()}})).catch((function(t){console.error(t),c.error.addError("Fetch Order Detail Fail:",t,!0)}))}else c.error.addError("Submit Options Error"),wx.showToast({icon:"none",title:"系统异常请重试",duration:2e3});p.pageView(g,{deal_id:this.dealId,poi_id:this.shopUuid||this.shopId,custom:{order_id:t.orderId}}),p.moduleView(I)},preorder:function(t){return d.request({url:h.MAPI_DOMAIN+k,data:t}).then((function(t){if(t&&200==t.statusCode&&t.data)return t.data;throw Error(t.data&&t.data.content)}))},handleTargetShopChange:function(t){this.setData({targetShop:t.detail})},handleProtocolToggle:function(){this.setData({notifyMobile:!this.data.notifyMobile})},fetchPromoDesk:function(t){var e=this,o={productid:this.data.dealGroupId,productcode:1,price:this.data.price,quantity:this.data.num},a=Object.assign({},o,{recommend:!0});this.setData({promoproduct:o,context:a});var r={promoproduct:JSON.stringify(o),token:d.getToken(),cityid:d.getCitySync()&&d.getCitySync().cityId,platform:7001e4};d.request({url:h.MAPI_DOMAIN+v,data:r}).then((function(o){if(o&&200==o.statusCode&&o.data&&200==o.data.code){s.log("promoDeskRule:"+o.data.data.promoDeskRule);var a=JSON.parse(o.data.data.promoDeskRule)||"";e.setData({promoDeskRule:a}),e.renderPromoUI([{type:"contextchange"}]),t&&t()}})).catch((function(t){s.log("优惠台请求出错"+JSON.stringify(t))}))},renderPromoUI:function(t,e){var o,a=this.data.context;a.quantity=this.data.num;try{o=JSON.parse((0,i.default)(t,a,e=e||this.data.uidrawing&&this.data.uidrawing.state||{},JSON.stringify(this.data.promoDeskRule))),s.log("uidrawing====>"+JSON.stringify(o));var r=o.promochoice&&o.promochoice.isdisplay?o.promochoice.promos:[],d=o.couponchoice&&o.couponchoice.isdisplay?o.couponchoice:null,c=o.shopcouponchoice&&o.shopcouponchoice.isdisplay?o.shopcouponchoice:null;this.setData({uidrawing:o,promos:r,coupon:d,shopcoupon:c,points:o.pointchoice&&o.pointchoice.isdisplay?o.pointchoice:null,hongbao:o.state&&o.state.hongbaorule||null,gifts:o.bookinggiftchoice&&o.bookinggiftchoice.bookinggifts||[],couponInfo:o.state&&o.state.couponselect||{},shopcouponselect:o.state&&o.state.shopcouponselect||{},promoState:o.state}),(t||[]).find((function(t){return"contextchange"===(t||{}).type}))&&(0,n.promoDeskMv)({promos:r,coupon:d,shopcoupon:c})}catch(t){s.log("获得uidrawing 失败"+JSON.stringify(t))}return this._calcSum(),o},_calcSum:function(){var t=this.accMul(this.data.orderInfo.price,this.data.num),e=this.data.promoState,o=t;if(e&&e.totalpromoamount){var a=(o=t-e.totalpromoamount?t-e.totalpromoamount:0).toString();try{a.split(".").length>=2&&(o=o.toFixed(2))}catch(t){s.log("accMul Fail"+JSON.stringify(t))}}this.setData({discountSum:o,sum:t})},togglePromo:function(t){var e=t.currentTarget.dataset.index,o=this.data.promos[e];(0,n.promoMc)(o,e,"unselected"===o.selectstatus),"selected"==this.data.promos[e].selectstatus?this.renderPromoUI([{type:"unselectpromotool",promotool:this.data.promos[e]}]):"unselected"==this.data.promos[e].selectstatus&&this.renderPromoUI([{type:"selectpromotool",promotool:this.data.promos[e]}])},promodeskTrigger:function(t){var e=Number(t.currentTarget.dataset.category);this.setData({showPromoDesk:!0,category:e})},onShow:function(){},onShareAppMessage:function(){var t=this.data.orderInfo;t.dealId=this.dealId;var e={type:1,orderInfo:encodeURIComponent(JSON.stringify(t)),num:this.data.num};return{title:"大众点评",desc:"提交订单",path:p.getSharePath(l.stringify(m,e))}},tapCalc:function(t){var e=this.data.num,o=this.data.orderInfo.maxPerUser;switch(t.currentTarget.dataset.id){case"minus":if(1==e)break;this.setData({num:--e});break;case"add":if(o&&e==o)break;this.setData({num:++e})}},bindBlur:function(t){var e=parseInt(t.detail.value),o=this.data.orderInfo.maxPerUser;this.setData({num:e?o&&e>o?o:e:1})},formSubmit:function(t){p.moduleClick(S),this.newFormSubmit()},accMul:function(t,e){var o=0,a=t.toString(),r=e.toString();try{o+=a.split(".").length>1?a.split(".")[1].length:0}catch(t){s.log("accMul Fail"+JSON.stringify(t))}try{o+=r.split(".").length>1?r.split(".")[1].length:0}catch(t){s.log("accMul Fail"+JSON.stringify(t))}return Number(a.replace(".",""))*Number(r.replace(".",""))/Math.pow(10,o)},promodeskSeletedHandler:function(t){var r,i=t.detail,d=i.coupon,s=i.type,c=1==i.category?"shopcouponselect":"couponInfo";if(d&&("selectpromotool"==s?(this.setData(a({},c,d)),r=this.renderPromoUI([{type:s,promotool:o({disablepromo:d.disablePromo},d)}])):"unselectpromotool"==s?r=this.renderPromoUI([{type:s,promotool:o({disablepromo:d.disablePromo},d)}]):"contextchange"==s&&this.renderPromoUI([{type:s,promotool:o({disablepromo:d.disablePromo},d)}]),r)){var p=e("couponInfo"===c?["coupon",0]:["shopcoupon",1],2),u=p[0],l=p[1],h=((r||{}).state||{})[u];h&&(0,n.couponMc)(h,l)}},promodeskErrorHandler:function(t){var e=t.detail;s.log("Promodesk Exception"+JSON.stringify(e)),c.error.addError("Promodesk Exception:",e,!0)},getOpenIdPlt:function(){var t=this,e="";e=d.getIdSync()&&d.getIdSync().openIdPlt,t.setData({openId:e}),e||d.getIdAsync().then((function(o){e=o&&o.openIdPlt,t.setData({openId:e})}))},newFormSubmit:function(){var t=this,e=this.shopId,o=this.shopUuid;this.data.notifyMobile&&this.data.targetShop&&(e=this.data.targetShop.shopId,o=this.data.targetShop.shopUuid);var a={dpdealid:this.dealId,dpshopid:e||"",dpshopuuid:o||"",quantity:this.data.num,orderid:this.orderId||"",promotions:this.data.promoState&&this.data.promoState.promocipher,cityid:this.data.cityId,cx:this.data.cx,uuid:d.getIdSync()&&d.getIdSync().openId,openid:this.data.openId||"",appid:"wx734c1ad7b3562129",clienttype:100400,source:"",token:this.data.token,userlongtitude:this.data.lng,userlatitude:this.data.lat,disclosemobile:this.data.notifyMobile?1:0,bizdata:""};return d.request({url:h.MAPI_DOMAIN+w,data:a,method:"post",header:{"content-type":"application/x-www-form-urlencoded"}}).then((function(e){if(e&&200==e.statusCode&&e.data){var o=e.data.orderId;if(!o)return s.log("[orderSubmit]--\x3e提交订单失败--\x3e"+JSON.stringify(e)),void wx.showToast({icon:"none",title:e.data.content||"提交订单失败请重试",duration:2e3});s.log("下单成功，团单id==>"+t.dealId+";orderId==>"+o),p.order(f,o);var a="".concat("/packages/order/pages/payment/payment","?orderScope=other&orderId=")+encodeURIComponent(o),i=e.data.paySuccUrl||a;if(e.data.needPay){var n=e.data;if(n.degradeInfo&&n.degradeStatus)return r.default.h5CashierPay({degradeStatus:!0,tradeNO:n.degradeInfo.tradeNo||"",payToken:n.degradeInfo.payToken||"",degradeExtParam:n.degradeInfo.degradeExtParam||"",openId:t.data.openId,appId:"wx734c1ad7b3562129",callbackUrl:i,token:t.data.token,isBeta:h.DOMAIN.indexOf("51ping")>=0});var d=e.data.url,g=JSON.parse(d);try{r.default.requestPayment({responseUrl:d,timeStamp:g.timeStamp,nonceStr:g.nonceStr,package:g.package,signType:g.signType,paySign:g.paySign,success:function(t){p.pay(y,o),wx.showToast({title:"购买成功",duration:2e3,complete:function(){u.forwardTo({url:i})}})},fail:function(t){t&&"requestPayment:fail cancel"==t.errMsg||(wx.showToast({icon:"none",title:"支付失败请重试",duration:2e3}),c.error.addError("Order Pay Fail:",t.errMsg,!0))},complete:function(t){}})}catch(t){throw c.error.addError("Order Pay Exception:",t,!0),t}}else wx.redirectTo({url:i})}else{if(e.data&&e.data.code&&2100===e.data.code){s.log("[orderSubmit]--\x3etoken校验失败");var I=l.stringify(m,t.data.options);return void u.forwardTo({url:"/pages/mobile/mobile?redirectUrl=".concat(encodeURIComponent(I))})}wx.showToast({icon:"none",title:e.data.content||"提交失败请重试",duration:2e3}),c.error.addError("Order Submit Fail",e.data.content,!0)}})).catch((function(t){c.error.addError("到综团购——请求下单接口失败",t,!0)}))}};getApp().framework.pageBase(P); 
 			}); 	require("packages/tuan/pages/ordersubmit/ordersubmit.js");
 		__wxRoute = 'packages/tuan/pages/tuandetail/tuandetail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/tuan/pages/tuandetail/tuandetail.js';	define("packages/tuan/pages/tuandetail/tuandetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=t(require("../../utils/adu_track/index")),n=getApp().navigation,d=require("../../../../compatible/config/index.js"),s=require("../../utils/map.js"),r=getApp().bridge,l=r.request,p=getApp().induction.LX,u=getApp().tools.url,h=getApp().induction.LOGAN,c={pageBid:"c_iyht2ypr",photoBid:"b_6j5z6xfa",reviewBid:"b_0vfknrak",shareBid:"b_1w9q56h1",addressBid:"b_fhsmyz6u",callBid:"b_i7ojv4l3",payBid:"b_v9rj57bi",imViewBid:"b_dianping_nova_vz8sqcd4_mv",imClickBid:"b_dianping_nova_vz8sqcd4_mc"},f="/packages/tuan/pages/tuandetail/tuandetail",g={data:{env:d.DOMAIN.indexOf("51ping")>-1?"beta":"prod",options:{},showCall:!1,dealGroupInfo:"tuandetail",lxdata:{custom:{}},token:"",dealData:{},isIpx:!1,isError:!1,showMore:!1,showPinRule:!1,showTopParent:!1,Logged:!1,wxPhoneInfo:{},showCommonDeal:!1,wechatFingerprint:"",cityId:0,dealId:0,marketPriceHided:!1,groupDetail:null,foldImageText:!0,popupShow:!1,discountDetailOptions:null,practiceDrivingPlaceData:null,feeDetail:{},shopListTitle:"适用商户",shopBizType:"",hideAddrEnable:!1},showcall:function(){this.setData({showCall:!0})},closevphonemodel:function(){this.setData({showCall:!1})},handleReLoad:function(){this.init(this.onLoadOptions)},getFingerprint:function(){return new Promise((function(t){r.getFingerprint().then((function(a){t(a||"")}))}))},onLoad:function(t){var a=r.getToken();a?this._onLoad(a,t):this._onLoad("",t)},_onLoad:function(t,a){var e=this;this.setData({showTopParent:!0,token:t}),wx.nextTick((function(){e.excute(a)}));var o=a.shopId||a.shopUuid,i=a.dealGroupId,n=a.cityId;this.setData({options:a,showBar:!0,cityId:n,dealId:i,barQuery:{shopUuid:o,dealGroupId:i}}),r.getUserInfo().then((function(t){t.token&&e.setData({Logged:!0})}))},resolve:function(t){this.closevphonemodel(),this.callPhone([t.detail])},reject:function(){this.closevphonemodel(),this.callPhone()},excute:function(t){var a=this;this.onLoadOptions=t,this.midasDpDealList=this.selectComponent("#midas-dp-deal-list"),this.midasDpDealList.triggerScroll();var e=t.dealGroupId,o=t.cityId,i=p.getLxData();this.setData({lxdata:i,lxBid:c,dealid:e,cityid:o,loadOptions:t}),this.getSystemInfo(),this.init(this.onLoadOptions),this.getFingerprint().then((function(t){a.setData({wechatFingerprint:t})}))},init:function(t){this.fetchIsSKDeal(t),this.doFetch(t),this.doPinDealFetch(t),this.aduInit(t),this.dealImFetch(t),this.getStructDetail(t),this.getImageTextDetail(t)},onShareAppMessage:function(){var t={dealGroupId:encodeURIComponent(this.dealGroupId)};this.referShopUuid?t.shopUuid=encodeURIComponent(this.referShopUuid):t.shopId=encodeURIComponent(this.referShopId);var a=p.getSharePath(u.stringify("/packages/tuan/pages/tuandetail/tuandetail",t));return h.log("sharePath==="+a),p.moduleClick(c.shareBid,this.data.lxdata),{title:"大众点评",desc:"查看团购详情",path:a}},allReviewTap:function(){var t;t=this.data.lxdata.shopUuid?"shopUuid=".concat(this.data.lxdata.shopUuid):"shopId=".concat(this.data.lxdata.shopId),n.forwardTo({url:"/packages/ugc/pages/reviewlist/reviewlist?".concat(t,"&msource=wxappmain&tagType=1&tag=")+encodeURIComponent("全部")})},fetchIsSKDeal:function(t){var a=this;try{l({url:d.DOMAIN+"/wxmapi/tuan/isskdeal",data:{dealGroupId:t.dealGroupId||""}}).then((function(e){var o=t;if(e&&e.data&&e.data.isSkDeal){var i=u.stringify("/packages/sktuan/pages/sktuandetail/sktuandetail",o);wx.redirectTo({url:i})}else a.setData({showCommonDeal:!0})}))}catch(t){this.setData({showCommonDeal:!0})}},goIm:function(){p.moduleClick(c.imClickBid,{deal_id:this.data.dealGroupId,poi_id:this.data.shopUuid}),wx.navigateTo({url:"/pages/webview/webview?url=".concat(encodeURIComponent(this.data.imUrl))})},dealImFetch:function(t){var a=this,e={dealgroupid:t.dealGroupId,shopid:t.shopUuid,shopidEncrypt:t.shopUuidEncrypt||"",shopidstr:t.shopUuid||"",shopidstrEncrypt:t.shopUuidEncrypt||"",clienttype:100400};try{l({url:d.MAPI_DOMAIN+"/general/platform/dztgdetail/dealim.json",data:e}).then((function(e){e&&200==e.statusCode&&e.data&&e.data.imUrl&&(p.moduleView(c.imViewBid,{deal_id:t.dealGroupId,poi_id:t.shopUuid}),a.setData({imUrl:e.data.imUrl}))}))}catch(t){this.showError(9)}},getStructDetail:function(t){var a=this,e=r.getCitySync().cityId,o=void 0===e?"":e,i={dealGroupId:t.dealGroupId,shopid:t.shopUuid,shopidEncrypt:t.shopUuidEncrypt||"",cityid:this.data.cityId||o};try{l({url:d.MAPI_DOMAIN+"/general/platform/dztg/getdealskustructdetail.json",data:i}).then((function(t){if(t&&200==t.statusCode&&t.data){var e=t.data;a.setData({marketPriceHided:e.marketPriceHided,feeDetail:e.feeDetailsVO||{}}),(e.mustGroups||e.optionalGroups)&&(e.dealStructInfo=e.mustGroups&&e.mustGroups[0].dealStructInfo,a.setData({groupDetail:e}))}}))}catch(t){this.showError(9)}},showMoreImageText:function(t){this.setData({foldImageText:!this.data.foldImageText})},valid:function(t){return t&&200===t.statusCode&&t.data},getImageTextDetail:function(t){var a=this,e={dealGroupId:t.dealGroupId};l({url:d.MAPI_DOMAIN+"/general/platform/dztgdetail/dealimagetextdetail.json",data:e}).then((function(t){a.valid(t)&&a.setData({imageTextDetail:t.data})})).catch((function(){a.showError(9)}))},getGeoInfo:function(){return o(e().mark((function t(){var a,o,i;return e().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.getLbsAsync().catch((function(t){console.error("获取location失败",t)}));case 2:return a=t.sent,o=a&&a.latitude||"",i=a&&a.longitude||"",t.abrupt("return",{lat:o,lng:i});case 6:case"end":return t.stop()}}),t)})))()},wrapDiscountDetailOptions:function(t){var a=this;return o(e().mark((function o(){var i,n,d,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:i=t.shopId,n=void 0===i?"":i,d=t.shopuuid,s=void 0===d?"":d,Promise.all([a.getGeoInfo(),r.getSystemInfo()]).then((function(t){var e=t[0],o=e.lat,i=e.lng,d={dealId:a.data.dealid,shopId:n,shopuuid:s,lat:o,lng:i,env:a.data.env,channel:"dp",token:a.data.token,usercode:0,cityId:a.data.cityId,cx:a.data.wechatFingerprint,sysInfo:t[1]};a.setData({discountDetailOptions:d})}));case 2:case"end":return e.stop()}}),o)})))()},wrapGeneralTipOptions:function(t){var a=this,e=t.shopId,o=void 0===e?"":e,i=t.shopuuid,n=void 0===i?"":i;Promise.all([this.getGeoInfo()]).then((function(t){var e=t[0],i=e.lat,d=e.lng,s={dealId:a.data.dealid,channel:"dp",shopid:o,shopuuid:n,env:a.data.env,lat:i,lng:d,swimlane:""};a.setData({generalTipOptions:s})}))},wrapPracticeDrivingPlaceData:function(t){var a=this,e=t.shopId,o=t.shopuuid;Promise.all([this.getGeoInfo(),r.getCityAsync()]).then((function(t){var i=t[0],n=i.lat,d=i.lng,s=t[1].cityId,r=void 0===s?"":s,l={dealId:a.data.dealid,channel:"dp",shopId:e||0,shopuuid:o||"",env:a.data.env,lat:n,lng:d,cityId:a.data.cityId||r,swimlane:""};a.setData({practiceDrivingPlaceData:l})}))},handlePopupChange:function(t){this.setData({popupShow:t.detail})},doFetch:function(t){var e=this;try{var o=t.dealGroupId||"",i=t.shopId||"",s=t.shopUuid||"",h=t.shopIdEncrypt||"",g=t.shopUuidEncrypt||"",I=t.cityId||"";this.dealGroupId=o,this.cityId=I,this.referShopId=i,this.referShopUuid=s;var m=r.getLbsSync(),v=m&&m.latitude||"",D=m&&m.longitude||"",w={dealGroupId:o,cityId:I,lat:v,lng:D,mtsiReferrer:encodeURIComponent(u.stringify(f,this.onLoadOptions))};s?w.referShopUuid=s:i&&(w.referShopId=i),g?w.referShopUuidEncrypt=g:h&&(w.referShopIdEncrypt=h),Promise.all([l({url:d.MAPI_DOMAIN+"/general/platform/dztgdetail/dzdealbase.json",data:{dealgroupid:o,clienttype:100400,poiid:s||i,poiidEncrypt:g||h||""}}),l({url:d.DOMAIN+d.API.TUAN_DETAIL,data:w})]).then((function(d){var l=a(d,2),u=l[0],h=l[1],f=!1;if(u&&200==u.statusCode&&u.data){var g=u.data,m=g.moduleConfigsModule,v=g.shop;if(g.needLogin)return void r.login().then((function(a){var o=a.token;e._onLoad(o,t),e.doFetch(t)})).catch((function(a){console.error("获取token失败",a),e._onLoad("",t)}));f=m&&m.isTort,e.setData({shopListTitle:v&&v.shopListTitle||"适用商户",shopBizType:v&&v.shopBizType||"",hideAddrEnable:v&&v.hideAddrEnable}),f&&wx.redirectTo({url:"/pages/webview/webview?url=".concat(encodeURIComponent("https://m.dianping.com/arche/dzpssr/arche-product-universal-web-detail/universal-error-product.html?source=tuangou"))})}if(!f)if(h&&200==h.statusCode&&h.data)if(200==h.data.code){var D=e.data.lxdata,w={};try{D.pageName="tuandetail",h.data.dealGroupInfo.shop&&(h.data.dealGroupInfo.shop.shopUuid?(w.shopUuid=h.data.dealGroupInfo.shop.shopUuid,D.shopUuid=h.data.dealGroupInfo.shop.shopUuid):(w.shopId=h.data.dealGroupInfo.shop.shopId,D.shopId=h.data.dealGroupInfo.shop.shopId)),D.dealGroupId=o,D.deal_id=o}finally{e.hasLoadedData=!0;var y=h.data.dealGroupInfo;y&&"number"==typeof y.currentJoin&&(y.currentJoin="已售"+y.currentJoin),e.setData({reviewListParams:w,dealGroupInfo:y,reviewList:h.data.dealGroupInfo.reviewList,lxdata:D,isError:!1,dealGroupId:o,cityId:I,shopId:i,shopUuid:s,showMore:!0});var G=e.data.lxdata;e.data.dealGroupInfo&&e.data.dealGroupInfo.shop&&(e.data.dealGroupInfo.shop.shopUuid?G.shopUuid=e.data.dealGroupInfo.shop.shopUuid:G.shopId=e.data.dealGroupInfo.shop.shopId||"");var x=h.data&&h.data.dealGroupInfo&&h.data.dealGroupInfo.shop||{};e.wrapDiscountDetailOptions({shopId:i||x.shopId,shopuuid:s||x.shopUuid}),e.wrapGeneralTipOptions({shopId:i||x.shopId,shopuuid:s||x.shopUuid}),e.wrapPracticeDrivingPlaceData({shopId:x.shopId||i,shopuuid:x.shopUuid||s}),p.pageView(c.pageBid,G)}}else if(302==h.data.code){var U=h.data.url;n.redirectTo({url:U})}else e.showError(2);else e.showError(2)})).catch((function(t){e.hasLoadedData||e.showError(1)}))}catch(t){this.showError(9)}},doPinDealFetch:function(t){var a=this,e={dealgroupid:t.dealGroupId,cityid:t.cityId,clienttype:"miniprogram",channel:"dp"};try{l({url:d.MAPI_DOMAIN+"/mapi/fun/pindealdetail.json2",data:e}).then((function(t){if(t&&200==t.statusCode&&t.data&&200==t.data.code&&t.data.data){a.hasLoadedPinData=!0;var e=t.data.data;a.setData({showPinDeal:!0,pinDealData:{promoDesc:e.promoDetail.promoDesc.join("，")||"",promoIcon:e.promoDetail.promoIcon,buttonList:e.buttonList,tags:e.pinDealHint.leftHints||[],currentJoin:e.pinDealHint.rightHints[0]||"",poolRule:e.poolRule}})}}))}catch(t){this.showError(9)}},showError:function(t){this.setData({isError:!0,infoError:{iconType:t}})},tapSubmit:function(t){try{if(this.data.dealGroupInfo.buyButton&&this.data.dealGroupInfo.buyButton.click){var a=t.detail||{};this.setData({wxPhoneInfo:{iv:a.iv,encryptedData:a.encryptedData}});var e=this.data.dealGroupInfo.deals;1==e.length?this._toSubmit(e[0]):e.length>1?this.setData({isSelect:!0}):(h.log("no dealId!"),wx.showToast({icon:"none",title:"系统异常请重试",duration:2e3}))}p.moduleClick(c.payBid,this.data.lxdata)}catch(t){h.log(JSON.stringify(t)),wx.showToast({icon:"none",title:"系统异常请重试",duration:2e3})}},_toSubmit:function(t){var a={title:t.shortTitle,price:t.price.value,tags:this.data.dealGroupInfo.tags,dealId:t.dealId,dealGroupId:this.dealGroupId};this.data.dealGroupInfo.maxPerUser&&(a.maxPerUser=this.data.dealGroupInfo.maxPerUser),this.data.lxdata.shopUuid?a.shopUuid=this.data.lxdata.shopUuid:a.shopId=this.data.lxdata.shopId;var e="/packages/tuan/pages/ordersubmit/ordersubmit?type=1&orderInfo="+encodeURIComponent(JSON.stringify(a));this._goOrder(e)},_goOrder:function(t){var a=this;this.data.Logged?n.forwardTo({url:t}):r.login().then((function(){a.setData({Logged:!0}),n.forwardTo({url:t})})).catch((function(t){wx.showToast({icon:"none",text:t&&t.msg||"登录失败，请稍后再试",duration:3e3})}))},cancelSelect:function(t){this.setData({isSelect:!1})},selectDeal:function(t){var a={shortTitle:t.currentTarget.dataset.title,price:{value:t.currentTarget.dataset.price},dealId:t.currentTarget.dataset.id};this._toSubmit(a)},openShopMap:function(){try{s({lat:this.data.dealGroupInfo.shop.googleLat,lng:this.data.dealGroupInfo.shop.googleLng,shopName:this.data.dealGroupInfo.shop.shopName,address:this.data.dealGroupInfo.shop.address}),p.moduleClick(c.addressBid,this.data.lxdata)}catch(t){h.log(JSON.stringify(t))}},callPhone:function(t){try{if(t&&t.length>0)this.dealPhone(t);else{var a=this.data.dealGroupInfo.shop.phone;a.length>0&&(this.dealPhone(a),p.moduleClick(c.photoBid,this.data.lxdata))}}catch(t){h.log(JSON.stringify(t))}},dealPhone:function(t){var a=wx.getSystemInfoSync(),e=[];t.forEach((function(t){-1!=t.indexOf("400")&&-1!=t.indexOf("-")?/ios/gi.test(a.system)?e.push(t.replace(/-/,",,")):/android/gi.test(a.system)?e.push(t.replace(/-/,",")):e.push(t):e.push(t)})),1===e.length?wx.makePhoneCall({phoneNumber:e[0]}):wx.showActionSheet({itemList:e,success:function(t){if(!t.cancel){var a=e[t.tapIndex];wx.makePhoneCall({phoneNumber:a})}}})},toShop:function(t){var a=t.currentTarget.dataset,e="/pages/detail/detail";a.uuid?e+="?shopUuid="+a.uuid:e+="?shopId="+a.id,n.forwardTo({url:e})},toShopList:function(){try{this.data.dealGroupInfo.shop.count>1&&n.forwardTo({url:"/packages/tuan/pages/tuanshoplist/tuanshoplist?dealGroupId=".concat(this.dealGroupId,"&shopBizType=").concat(this.data.shopBizType)})}catch(t){h.log(JSON.stringify(t))}},getSystemInfo:function(){var t=this;r.getSystemInfo().then((function(a){a.isIpx&&t.setData({isIpx:a.isIpx,sysInfo:a})}))},aduInit:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=r.getIdSync().openId,e={slot_id:30060,openid:a,addeal_id:t.dealGroupId||"",adshop_id:t.shopUuid||t.shopId,pageName:"tuandetail"};i.default.init(t,e)},onPageScroll:function(t){this.selectComponent("#quick-nav")&&this.selectComponent("#quick-nav").pageScroll(),this.midasDpDealList.triggerScroll()},onPullDownRefresh:function(){h.log("===tuandetail页面下拉刷新了==="),this.init(this.onLoadOptions),wx.stopPullDownRefresh()},btnClickHandler:function(t){},showPinRule:function(){this.setData({showPinRule:!0})},closePinRule:function(){this.setData({showPinRule:!1})},touchmoveHandler:function(t){return!1},pinButtonClick:function(t){if(1==t.currentTarget.dataset.tag)this.tapSubmit(t);else{var a=t.detail||{};this.setData({wxPhoneInfo:{iv:a.iv,encryptedData:a.encryptedData}});var e=t.currentTarget.dataset.url;this._goOrder(e)}}};getApp().framework.pageBase(g); 
 			}); 	require("packages/tuan/pages/tuandetail/tuandetail.js");
 		__wxRoute = 'packages/tuan/pages/tuanshoplist/tuanshoplist';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/tuan/pages/tuanshoplist/tuanshoplist.js';	define("packages/tuan/pages/tuanshoplist/tuanshoplist.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=getApp().bridge,a=getApp().navigation,i=require("../../../../compatible/config/index.js"),e={data:{listView:{list:[]},reachBottom:!1,idVaccine:!1},onLoad:function(t){this.onLoadOptions=t,this._init(t)},_init:function(a){var i=t.getLbsSync(),e=t.getCitySync();1==a.shopBizType&&(wx.setNavigationBarTitle({title:"售卖门店列表"}),this.setData({idVaccine:!0}));var o={cityId:e.cityId,dealGroupId:a.dealGroupId,lat:i.latitude||"",lng:i.longitude||"",page:1};this.fetchList(o)},onReachBottom:function(){this.setData({reachBottom:!0}),this.data.listView.isEnd||this.fetchList(this.data.params)},reachBottom:function(){},reload:function(){this._init(this.onLoadOptions)},fetchList:function(a){var e=this;a=a||this.data.params,t.request({url:i.DOMAIN+i.API.TUAN_SHOP_LIST,data:a}).then((function(t){if(t&&200==t.statusCode&&200==t.data.code){var i=t.data;if(i.shops&&i.shops.length){e.hasLoadedData=!0;var o=e.data.listView.list||[];1===a.page&&(o=[]),o=o.concat(i.shops),a.page++,e.setData({params:a,listView:{list:o,isEnd:!t.data.hasNextPage,showLoading:t.data.hasNextPage},reachBottom:!1})}}else e.handleError(a)})).catch((function(t){e.setData({reachBottom:!1}),e.hasLoadedData||e.handleError(a)}))},handleError:function(t){t.page=1,this.setData({params:t,listView:{listError:{iconType:1}}})},openShop:function(t){var i=t.currentTarget.dataset.shopUuid,e=t.currentTarget.dataset.shopId,o="/pages/detail/detail";i?o+="?shopUuid=".concat(i):e&&(o+="?shopId=".concat(e)),a.forwardTo({url:o})},onPullDownRefresh:function(){this._init(this.onLoadOptions),wx.stopPullDownRefresh()}};getApp().framework.pageBase(e); 
 			}); 	require("packages/tuan/pages/tuanshoplist/tuanshoplist.js");
 	