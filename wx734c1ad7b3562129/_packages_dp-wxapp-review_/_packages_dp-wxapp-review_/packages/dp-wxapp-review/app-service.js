/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx29=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx29:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx29 || [];
function gz$gwx29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_1)return __WXML_GLOBAL__.ops_cached.$gwx29_1
__WXML_GLOBAL__.ops_cached.$gwx29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal-layer'])
Z([3,'content'])
Z([3,'modal-footer'])
Z([[2,'&&'],[[7],[3,'cancelText']],[[2,'>'],[[6],[[7],[3,'cancelText']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'confirmText']],[[2,'>'],[[6],[[7],[3,'confirmText']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_1);return __WXML_GLOBAL__.ops_cached.$gwx29_1
}
function gz$gwx29_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_2)return __WXML_GLOBAL__.ops_cached.$gwx29_2
__WXML_GLOBAL__.ops_cached.$gwx29_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'error-container class-name '],[[2,'?:'],[[7],[3,'vTop']],[1,'error-top'],[1,'']]])
Z([[2,'||'],[[7],[3,'iconType']],[1,'retrieval']])
Z([[7],[3,'text']])
Z([[7],[3,'actionText']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_2);return __WXML_GLOBAL__.ops_cached.$gwx29_2
}
function gz$gwx29_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_3)return __WXML_GLOBAL__.ops_cached.$gwx29_3
__WXML_GLOBAL__.ops_cached.$gwx29_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[7],[3,'loadingText']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_3);return __WXML_GLOBAL__.ops_cached.$gwx29_3
}
function gz$gwx29_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_4)return __WXML_GLOBAL__.ops_cached.$gwx29_4
__WXML_GLOBAL__.ops_cached.$gwx29_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'addMediaItem'])
Z([3,'wx_picture_upload'])
Z([[7],[3,'mediaList']])
Z([[6],[[7],[3,'item']],[3,'path']])
Z([[2,'&&'],[[2,'||'],[[2,'<'],[[7],[3,'index']],[[7],[3,'maxShowIndex']]],[[7],[3,'isShowAll']]],[[2,'!'],[[6],[[7],[3,'item']],[3,'hidden']]]])
Z([3,'onMediaTap'])
Z([a,[3,'wx_pic_stake pic_stake_'],[[7],[3,'index']],[3,' '],[[6],[[7],[3,'item']],[3,'selectClass']]])
Z(z[6][2])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'video']])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'video']],[[7],[3,'enableEditVideo']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'uploaded']]],[[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'photo']],[[7],[3,'enableEditPhoto']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,'uploaded']]]])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[1,'uploaded']])
Z([[2,'&&'],[[7],[3,'enableAddPhoto']],[[2,'||'],[[2,'<='],[[2,'+'],[[7],[3,'photoCount']],[[7],[3,'videoCount']]],[[7],[3,'maxShowThreshold']]],[[7],[3,'isShowAll']]]])
Z([[9],[[10],[[7],[3,'addPhotoStyle']]],[[8],'disable',[[2,'>='],[[7],[3,'photoCount']],[[7],[3,'maxUploadCount']]]]])
Z(z[0])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'enableAddVideo']],[[2,'==='],[[7],[3,'videoCount']],[1,0]]],[[2,'||'],[[2,'<='],[[2,'+'],[[7],[3,'photoCount']],[[7],[3,'videoCount']]],[[7],[3,'maxShowThreshold']]],[[7],[3,'isShowAll']]]])
Z([[10],[[7],[3,'addVideoStyle']]])
Z(z[0])
Z([[2,'==='],[[2,'+'],[[7],[3,'videoCount']],[[7],[3,'photoCount']]],[1,0]])
Z([[2,'>'],[[2,'+'],[[7],[3,'videoCount']],[[7],[3,'photoCount']]],[[7],[3,'maxShowThreshold']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_4);return __WXML_GLOBAL__.ops_cached.$gwx29_4
}
function gz$gwx29_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_5)return __WXML_GLOBAL__.ops_cached.$gwx29_5
__WXML_GLOBAL__.ops_cached.$gwx29_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'doDirection'])
Z([[7],[3,'catchScroll']])
Z([3,'popup-base'])
Z([[7],[3,'left']])
Z([[7],[3,'mask']])
Z([[7],[3,'maskColor']])
Z([3,'fixed'])
Z([[7],[3,'scrollMaskClose']])
Z([[7],[3,'selector']])
Z([[2,'!'],[[2,'!'],[[7],[3,'tapMaskClose']]]])
Z([[7],[3,'top']])
Z([[7],[3,'unit']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_5);return __WXML_GLOBAL__.ops_cached.$gwx29_5
}
function gz$gwx29_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_6)return __WXML_GLOBAL__.ops_cached.$gwx29_6
__WXML_GLOBAL__.ops_cached.$gwx29_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_6);return __WXML_GLOBAL__.ops_cached.$gwx29_6
}
function gz$gwx29_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_7)return __WXML_GLOBAL__.ops_cached.$gwx29_7
__WXML_GLOBAL__.ops_cached.$gwx29_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_7);return __WXML_GLOBAL__.ops_cached.$gwx29_7
}
function gz$gwx29_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_8)return __WXML_GLOBAL__.ops_cached.$gwx29_8
__WXML_GLOBAL__.ops_cached.$gwx29_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_8);return __WXML_GLOBAL__.ops_cached.$gwx29_8
}
function gz$gwx29_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_9)return __WXML_GLOBAL__.ops_cached.$gwx29_9
__WXML_GLOBAL__.ops_cached.$gwx29_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_9);return __WXML_GLOBAL__.ops_cached.$gwx29_9
}
function gz$gwx29_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_10)return __WXML_GLOBAL__.ops_cached.$gwx29_10
__WXML_GLOBAL__.ops_cached.$gwx29_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'func-visible'])
Z([[7],[3,'mask']])
Z([3,'close'])
Z([[7],[3,'catchScroll']])
Z([[7],[3,'maskColor']])
Z([[7],[3,'scrollMaskClose']])
Z([[7],[3,'tapMaskClose']])
Z([[2,'=='],[[7],[3,'position']],[1,'fixed']])
Z([3,'fixed-position'])
Z([[7],[3,'left']])
Z([[7],[3,'top']])
Z([[7],[3,'unit']])
Z([[2,'=='],[[7],[3,'position']],[1,'center']])
Z([[7],[3,'position']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_10);return __WXML_GLOBAL__.ops_cached.$gwx29_10
}
function gz$gwx29_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_11)return __WXML_GLOBAL__.ops_cached.$gwx29_11
__WXML_GLOBAL__.ops_cached.$gwx29_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_11);return __WXML_GLOBAL__.ops_cached.$gwx29_11
}
function gz$gwx29_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_12)return __WXML_GLOBAL__.ops_cached.$gwx29_12
__WXML_GLOBAL__.ops_cached.$gwx29_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_12);return __WXML_GLOBAL__.ops_cached.$gwx29_12
}
function gz$gwx29_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_13)return __WXML_GLOBAL__.ops_cached.$gwx29_13
__WXML_GLOBAL__.ops_cached.$gwx29_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_13);return __WXML_GLOBAL__.ops_cached.$gwx29_13
}
function gz$gwx29_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_14)return __WXML_GLOBAL__.ops_cached.$gwx29_14
__WXML_GLOBAL__.ops_cached.$gwx29_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'items']],[[2,'>'],[[6],[[7],[3,'items']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_14);return __WXML_GLOBAL__.ops_cached.$gwx29_14
}
function gz$gwx29_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_15)return __WXML_GLOBAL__.ops_cached.$gwx29_15
__WXML_GLOBAL__.ops_cached.$gwx29_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_15);return __WXML_GLOBAL__.ops_cached.$gwx29_15
}
function gz$gwx29_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_16)return __WXML_GLOBAL__.ops_cached.$gwx29_16
__WXML_GLOBAL__.ops_cached.$gwx29_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_16);return __WXML_GLOBAL__.ops_cached.$gwx29_16
}
function gz$gwx29_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_17)return __WXML_GLOBAL__.ops_cached.$gwx29_17
__WXML_GLOBAL__.ops_cached.$gwx29_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'sloganHints']],[[2,'>'],[[6],[[7],[3,'sloganHints']],[3,'length']],[1,0]]])
Z([[7],[3,'sloganHints']])
Z([3,'overflow: hidden;text-overflow: ellipsis;white-space: nowrap;max-width: 80vw;'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'closed']]],[[6],[[7],[3,'sectionConfig']],[3,'bannerInfo']]],[[2,'>'],[[6],[[6],[[7],[3,'sectionConfig']],[3,'bannerInfo']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'sectionConfig']],[3,'closeable']])
Z([[7],[3,'remindInfo']])
Z([3,'remindlink'])
Z([3,'remind_container'])
Z([[6],[[7],[3,'remindInfo']],[3,'redirectBtnLink']])
Z([[6],[[7],[3,'remindInfo']],[3,'iconUrl']])
Z([[6],[[7],[3,'remindInfo']],[3,'richtextlist']])
Z([3,'display: block; display: -webkit-box; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis; -webkit-line-clamp: 2; line-clamp: 2; flex: 1; margin-left: 10rpx; margin-right: 10rpx;'])
Z([[2,'&&'],[[6],[[7],[3,'remindInfo']],[3,'redirectBtnTip']],[[6],[[7],[3,'remindInfo']],[3,'redirectBtnLink']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_17);return __WXML_GLOBAL__.ops_cached.$gwx29_17
}
function gz$gwx29_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_18)return __WXML_GLOBAL__.ops_cached.$gwx29_18
__WXML_GLOBAL__.ops_cached.$gwx29_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'common-tag-wrapper'])
Z([3,'jumpTagDetail'])
Z([3,'common-tag-title'])
Z([[6],[[7],[3,'sectionConfig']],[3,'fillRequired']])
Z([[7],[3,'showJumpItem']])
Z([[7],[3,'tags']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[2,'||'],[[2,'<'],[[7],[3,'index']],[[7],[3,'maxShowTagsInPage']]],[[2,'<'],[[7],[3,'index']],[[6],[[7],[3,'sectionConfig']],[3,'maxSelectCount']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_18);return __WXML_GLOBAL__.ops_cached.$gwx29_18
}
function gz$gwx29_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_19)return __WXML_GLOBAL__.ops_cached.$gwx29_19
__WXML_GLOBAL__.ops_cached.$gwx29_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cmt_content_wrap'])
Z([3,'content_wrap'])
Z([[2,'&&'],[[7],[3,'showQuestion']],[[7],[3,'choiceQuestion']]])
Z([3,'question_warp'])
Z([[2,'&&'],[[7],[3,'choiceQuestionList']],[[2,'>'],[[6],[[7],[3,'choiceQuestionList']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'choiceQuestion']],[3,'labels']])
Z([[2,'&&'],[[7],[3,'showQuestion']],[[7],[3,'essayQuestion']]])
Z([[2,'>'],[[7],[3,'txtCount']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_19);return __WXML_GLOBAL__.ops_cached.$gwx29_19
}
function gz$gwx29_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_20)return __WXML_GLOBAL__.ops_cached.$gwx29_20
__WXML_GLOBAL__.ops_cached.$gwx29_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'forceUse']]])
Z(z[0])
Z([1,false])
Z([[6],[[7],[3,'popover']],[3,'left']])
Z([1,true])
Z([3,'transparent'])
Z(z[4])
Z([[6],[[7],[3,'popover']],[3,'show']])
Z(z[4])
Z([[6],[[7],[3,'popover']],[3,'top']])
Z([[6],[[7],[3,'popover']],[3,'translateX']])
Z([[6],[[7],[3,'popover']],[3,'unit']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_20);return __WXML_GLOBAL__.ops_cached.$gwx29_20
}
function gz$gwx29_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_21)return __WXML_GLOBAL__.ops_cached.$gwx29_21
__WXML_GLOBAL__.ops_cached.$gwx29_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_21);return __WXML_GLOBAL__.ops_cached.$gwx29_21
}
function gz$gwx29_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_22)return __WXML_GLOBAL__.ops_cached.$gwx29_22
__WXML_GLOBAL__.ops_cached.$gwx29_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tags']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[2,'<'],[[7],[3,'index']],[1,20]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_22);return __WXML_GLOBAL__.ops_cached.$gwx29_22
}
function gz$gwx29_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_23)return __WXML_GLOBAL__.ops_cached.$gwx29_23
__WXML_GLOBAL__.ops_cached.$gwx29_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cmt_star_container'])
Z([[6],[[7],[3,'popup']],[3,'show']])
Z([[6],[[7],[3,'star']],[3,'desc']])
Z([3,'metricIndex'])
Z([3,'score'])
Z([[7],[3,'scores']])
Z([[7],[3,'metricIndex']])
Z([[2,'&&'],[[7],[3,'star']],[[2,'>'],[[6],[[7],[3,'star']],[3,'value']],[1,0]]])
Z([[6],[[7],[3,'score']],[3,'desc']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_23);return __WXML_GLOBAL__.ops_cached.$gwx29_23
}
function gz$gwx29_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_24)return __WXML_GLOBAL__.ops_cached.$gwx29_24
__WXML_GLOBAL__.ops_cached.$gwx29_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'popup_container '],[[6],[[7],[3,'popup']],[3,'style']]])
Z([a,[3,'left:'],[[6],[[7],[3,'anchor']],[3,'x']],[3,'px;top: '],[[6],[[7],[3,'anchor']],[3,'y']],[3,'px;width:'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'popup']],[3,'style']],[1,'single']],[1,'120'],[1,'230']],[3,'rpx;']])
Z([[2,'==='],[[6],[[7],[3,'popup']],[3,'style']],[1,'single']])
Z(z[2])
Z([3,'popup_base'])
Z([3,'onPopupTap'])
Z([a,[3,'popup_item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'popup']],[3,'itemType']],[1,'half']],[1,'selected'],[1,'']]])
Z([[6],[[7],[3,'popup']],[3,'index']])
Z([[2,'-'],[[2,'*'],[[6],[[7],[3,'popup']],[3,'value']],[1,10]],[1,5]])
Z([[2,'==='],[[6],[[7],[3,'popup']],[3,'itemType']],[1,'half']])
Z(z[5])
Z([a,z[6][1],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'popup']],[3,'itemType']],[1,'full']],[1,'selected'],[1,'']]])
Z(z[7])
Z([[2,'*'],[[6],[[7],[3,'popup']],[3,'value']],[1,10]])
Z([3,'margin-left: 10rpx;'])
Z([[2,'==='],[[6],[[7],[3,'popup']],[3,'itemType']],[1,'full']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_24);return __WXML_GLOBAL__.ops_cached.$gwx29_24
}
function gz$gwx29_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_25)return __WXML_GLOBAL__.ops_cached.$gwx29_25
__WXML_GLOBAL__.ops_cached.$gwx29_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'sectionConfig']],[3,'title']],[[2,'>'],[[6],[[6],[[7],[3,'sectionConfig']],[3,'title']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_25);return __WXML_GLOBAL__.ops_cached.$gwx29_25
}
function gz$gwx29_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_26)return __WXML_GLOBAL__.ops_cached.$gwx29_26
__WXML_GLOBAL__.ops_cached.$gwx29_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'upload_consume_wrap'])
Z([3,'wxc-tt-wrap-top'])
Z([[6],[[7],[3,'sectionConfig']],[3,'must']])
Z([[2,'&&'],[[6],[[7],[3,'userData']],[3,'photos']],[[6],[[6],[[7],[3,'userData']],[3,'photos']],[3,'length']]])
Z([[7],[3,'subTitle']])
Z([[2,'&&'],[[6],[[7],[3,'sectionConfig']],[3,'jumpUrl']],[[6],[[7],[3,'sectionConfig']],[3,'jumpTitle']]])
Z([3,'onAddPhotoClick'])
Z([3,'onDataUpdate'])
Z([1,true])
Z([1,false])
Z([3,'uploader'])
Z([[7],[3,'maxUploadCount']])
Z([[6],[[7],[3,'userData']],[3,'photos']])
Z([3,'wx_upload_consume_wrap'])
Z(z[4])
Z([[2,'&&'],[[6],[[7],[3,'sectionConfig']],[3,'jumpUrl']],[[6],[[7],[3,'sectionConfig']],[3,'jumpTitle']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_26);return __WXML_GLOBAL__.ops_cached.$gwx29_26
}
function gz$gwx29_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_27)return __WXML_GLOBAL__.ops_cached.$gwx29_27
__WXML_GLOBAL__.ops_cached.$gwx29_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onAddPhotoClick'])
Z([3,'onAddVideoClick'])
Z([3,'onDataUpdate'])
Z([1,true])
Z(z[3])
Z([1,false])
Z(z[5])
Z([3,'uploader'])
Z([[7],[3,'maxUploadCount']])
Z([[6],[[7],[3,'userData']],[3,'photos']])
Z([[6],[[7],[3,'userData']],[3,'videos']])
Z([[7],[3,'hints']])
Z(z[11])
Z([3,'margin-bottom:20rpx'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_27);return __WXML_GLOBAL__.ops_cached.$gwx29_27
}
function gz$gwx29_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_28)return __WXML_GLOBAL__.ops_cached.$gwx29_28
__WXML_GLOBAL__.ops_cached.$gwx29_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'body'])
Z([[7],[3,'showUgcLoading']])
Z([[7],[3,'backUrl']])
Z([3,'onBackPressed'])
Z([3,'emptyTouchMove'])
Z([3,'ugc_navigation_bar'])
Z([[7],[3,'launchOptions']])
Z([[7],[3,'navigationHeight']])
Z([[7],[3,'queryInfo']])
Z([3,'写评价'])
Z([3,'onDialogEvent'])
Z(z[10])
Z(z[10])
Z(z[10])
Z(z[10])
Z([1,false])
Z(z[4])
Z([[4],[[5],[1,'host']]])
Z([3,'dp-dialog-error'])
Z(z[10])
Z(z[10])
Z(z[10])
Z(z[10])
Z(z[10])
Z(z[15])
Z(z[4])
Z(z[17])
Z([3,'dp-dialog-submit-error'])
Z(z[10])
Z(z[10])
Z(z[10])
Z(z[10])
Z(z[10])
Z(z[15])
Z(z[4])
Z([[4],[[5],[1,'ugc_anonymous_module']]])
Z([3,'dp-dialog-anonymous'])
Z([[2,'||'],[[7],[3,'errorInfo']],[[7],[3,'isShowLoading']]])
Z(z[4])
Z([a,[3,'z-index:10;width: 100vw;background-color:#f0f0f0;height:calc(100vh - '],z[7],[3,'px);top:'],z[7],[3,'px;position: fixed;']])
Z([[7],[3,'isShowLoading']])
Z([a,[3,' '],[1,true]])
Z(z[41][2])
Z([[6],[[6],[[7],[3,'errorInfo']],[3,'button']],[3,'text']])
Z([3,'errorButtonClick'])
Z([[6],[[7],[3,'errorInfo']],[3,'iconType']])
Z([[6],[[7],[3,'errorInfo']],[3,'text']])
Z([[7],[3,'showModule']])
Z([3,'onPageScroll'])
Z([3,'page_scrollable_content'])
Z([[7],[3,'scrollToView']])
Z([a,[[7],[3,'scrollTop']],[3,'px']])
Z([[7],[3,'scrollWithAnimation']])
Z([[2,'!'],[[7],[3,'disableScroll']]])
Z([a,[3,'height:calc(100vh - '],z[7],z[39][3],z[7],[3,'px;position: absolute;']])
Z([3,'group_index'])
Z([3,'group'])
Z([[7],[3,'modules']])
Z([3,'item_index'])
Z([3,'item'])
Z([[7],[3,'group']])
Z([3,'item.sessionKey'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sectionClass']],[[6],[[6],[[7],[3,'componentPool']],[3,'content']],[3,'clazz']]])
Z([[7],[3,'baseInfo']])
Z([3,'onComponentLifecycle'])
Z([[6],[[7],[3,'item']],[3,'sectionKey']])
Z([[6],[[7],[3,'item']],[3,'sectionClass']])
Z([[6],[[7],[3,'item']],[3,'sectionConfig']])
Z(z[65])
Z([[6],[[7],[3,'item']],[3,'sectionType']])
Z([[6],[[7],[3,'item']],[3,'userData']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sectionClass']],[[6],[[6],[[7],[3,'componentPool']],[3,'price']],[3,'clazz']]])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[65])
Z(z[69])
Z(z[70])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sectionClass']],[[6],[[6],[[7],[3,'componentPool']],[3,'upload_pic']],[3,'clazz']]])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[65])
Z(z[69])
Z(z[70])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sectionClass']],[[6],[[6],[[7],[3,'componentPool']],[3,'upload_consume']],[3,'clazz']]])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[65])
Z(z[69])
Z(z[70])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sectionClass']],[[6],[[6],[[7],[3,'componentPool']],[3,'recommend_dish']],[3,'clazz']]])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[65])
Z(z[69])
Z(z[70])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sectionClass']],[[6],[[6],[[7],[3,'componentPool']],[3,'score']],[3,'clazz']]])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[65])
Z(z[69])
Z(z[70])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sectionClass']],[[6],[[6],[[7],[3,'componentPool']],[3,'banner']],[3,'clazz']]])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[65])
Z(z[69])
Z(z[70])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sectionClass']],[[6],[[6],[[7],[3,'componentPool']],[3,'title']],[3,'clazz']]])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[65])
Z(z[69])
Z(z[70])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sectionClass']],[[6],[[6],[[7],[3,'componentPool']],[3,'anonymous']],[3,'clazz']]])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[65])
Z(z[69])
Z(z[70])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sectionClass']],[[6],[[6],[[7],[3,'componentPool']],[3,'nick_name']],[3,'clazz']]])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[65])
Z(z[69])
Z(z[70])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sectionClass']],[[6],[[6],[[7],[3,'componentPool']],[3,'common_tag']],[3,'clazz']]])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[65])
Z(z[69])
Z(z[70])
Z([[2,'!=='],[[7],[3,'group_index']],[[2,'-'],[[6],[[7],[3,'modules']],[3,'length']],[1,1]]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowLoading']]],[[2,'!'],[[7],[3,'errorInfo']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_28);return __WXML_GLOBAL__.ops_cached.$gwx29_28
}
function gz$gwx29_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_29)return __WXML_GLOBAL__.ops_cached.$gwx29_29
__WXML_GLOBAL__.ops_cached.$gwx29_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_29);return __WXML_GLOBAL__.ops_cached.$gwx29_29
}
function gz$gwx29_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_30)return __WXML_GLOBAL__.ops_cached.$gwx29_30
__WXML_GLOBAL__.ops_cached.$gwx29_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showLoading']])
Z([1,true])
Z(z[1])
Z([[2,'||'],[[7],[3,'isEmpty']],[[7],[3,'isError']]])
Z([[2,'?:'],[[7],[3,'isError']],[1,'点击重新加载'],[1,'']])
Z([[2,'?:'],[[7],[3,'isError']],[1,'onErrorBtnClick'],[1,'onEmptyBtnClick']])
Z([[2,'?:'],[[7],[3,'isError']],[1,'network'],[1,'']])
Z([[2,'?:'],[[7],[3,'isEmpty']],[1,'去大众点评APP写评价，帮助万千用户选店'],[1,'网络好像飞到了外太空']])
Z([[7],[3,'isEmpty']])
Z([3,'onScrollToEnd'])
Z([3,'list'])
Z([3,'true'])
Z(z[11])
Z([3,'recommendArrayIndex'])
Z([3,'recommendArray'])
Z([[7],[3,'recommendArrays']])
Z([3,'index'])
Z([3,'recommend'])
Z([[7],[3,'recommendArray']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'recommend']],[3,'actionText']])
Z([[6],[[7],[3,'recommend']],[3,'albumUrl']])
Z([3,'onItemClick'])
Z([[7],[3,'recommendArrayIndex']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'recommend']],[3,'desc']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'recommendArrayIndex']],[1,0]]])
Z([[2,'==='],[[6],[[7],[3,'recommendArray']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z([[6],[[7],[3,'recommend']],[3,'subTitle']])
Z([[6],[[7],[3,'recommend']],[3,'title']])
Z([[7],[3,'isLoadingNext']])
Z([[7],[3,'isEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_30);return __WXML_GLOBAL__.ops_cached.$gwx29_30
}
function gz$gwx29_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_31)return __WXML_GLOBAL__.ops_cached.$gwx29_31
__WXML_GLOBAL__.ops_cached.$gwx29_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'backUrl']])
Z([3,'onBackPressed'])
Z([3,'ugc_navigation_bar'])
Z([[7],[3,'navigationHeight']])
Z([1,true])
Z([a,[3,'height:calc(100vh - '],z[3],[3,'px);top:'],z[3],[3,'px;position: absolute;']])
Z([3,'hint_container'])
Z([[2,'&&'],[[7],[3,'notice']],[[2,'>'],[[6],[[7],[3,'notice']],[3,'length']],[1,0]]])
Z([3,'onRichTextAction'])
Z([[7],[3,'notice']])
Z([3,'height:fit-content;'])
Z([[2,'&&'],[[7],[3,'mainBtn']],[[6],[[7],[3,'mainBtn']],[3,'text']]])
Z([[7],[3,'recommendDataReady']])
Z([3,'recommend-container'])
Z([a,[3,'recommend-header-title '],[[2,'?:'],[[7],[3,'isEmpty']],[1,'header-title-empty'],[1,'']]])
Z([[7],[3,'headerTitle']])
Z([[2,'!'],[[7],[3,'isEmpty']]])
Z([3,'recommend'])
Z([[7],[3,'showItems']])
Z([[6],[[7],[3,'recommend']],[3,'actionText']])
Z([[6],[[7],[3,'recommend']],[3,'albumUrl']])
Z([3,'onRecommendItemClick'])
Z([[7],[3,'currentPage']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'recommend']],[3,'desc']])
Z([[2,'==='],[[6],[[7],[3,'showItems']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]])
Z([[6],[[7],[3,'recommend']],[3,'subTitle']])
Z([[6],[[7],[3,'recommend']],[3,'title']])
Z(z[16])
Z([3,'onRecommendBottomClick'])
Z([3,'recommend-bottom'])
Z([[7],[3,'hasMore']])
Z(z[31])
})(__WXML_GLOBAL__.ops_cached.$gwx29_31);return __WXML_GLOBAL__.ops_cached.$gwx29_31
}
function gz$gwx29_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_32)return __WXML_GLOBAL__.ops_cached.$gwx29_32
__WXML_GLOBAL__.ops_cached.$gwx29_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'popup']],[3,'show']])
Z([3,'handleClosePopup'])
Z([3,'popup_container'])
Z([3,'handleClickPopupContent'])
Z([3,'popup_base'])
Z([[6],[[7],[3,'popup']],[3,'popTitle']])
Z([[6],[[7],[3,'popup']],[3,'popContent']])
Z([[6],[[7],[3,'popup']],[3,'buttonPic']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_32);return __WXML_GLOBAL__.ops_cached.$gwx29_32
}
function gz$gwx29_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_33)return __WXML_GLOBAL__.ops_cached.$gwx29_33
__WXML_GLOBAL__.ops_cached.$gwx29_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_33);return __WXML_GLOBAL__.ops_cached.$gwx29_33
}
function gz$gwx29_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_34)return __WXML_GLOBAL__.ops_cached.$gwx29_34
__WXML_GLOBAL__.ops_cached.$gwx29_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowLoading']])
Z([1,true])
Z(z[1])
Z([3,'content-padded'])
Z([[7],[3,'canSearch']])
Z([[7],[3,'cancelShow']])
Z([[7],[3,'startSearch']])
Z([[7],[3,'dataArrShow']])
Z([[7],[3,'index']])
Z([[2,'&&'],[[7],[3,'dataArrShow']],[[6],[[7],[3,'dataArrShow']],[3,'length']]])
Z([3,'tag-all'])
Z([[7],[3,'allowAdd']])
Z([[7],[3,'dataArr']])
Z(z[8])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([[7],[3,'showModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_34);return __WXML_GLOBAL__.ops_cached.$gwx29_34
}
function gz$gwx29_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_35)return __WXML_GLOBAL__.ops_cached.$gwx29_35
__WXML_GLOBAL__.ops_cached.$gwx29_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'videoUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_35);return __WXML_GLOBAL__.ops_cached.$gwx29_35
}
__WXML_GLOBAL__.ops_set.$gwx29=z;
__WXML_GLOBAL__.ops_init.$gwx29=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/dp-wxapp-review/components/dp-dialog/dp-dialog.wxml','./packages/dp-wxapp-review/components/error-view/index.wxml','./packages/dp-wxapp-review/components/loading/index.wxml','./packages/dp-wxapp-review/components/picture-upload/picture-upload.wxml','./packages/dp-wxapp-review/components/popover/index.wxml','./packages/dp-wxapp-review/components/popup/border-position/index.wxml','./packages/dp-wxapp-review/components/popup/center-position/index.wxml','./packages/dp-wxapp-review/components/popup/fixed-position/index.wxml','./packages/dp-wxapp-review/components/popup/func-visible/index.wxml','./packages/dp-wxapp-review/components/popup/index.wxml','./packages/dp-wxapp-review/components/popup/popup-backgroud/index.wxml','./packages/dp-wxapp-review/components/recommend-item/recommend-item.wxml','./packages/dp-wxapp-review/components/ugc-navigation-bar/ugc-navigation-bar.wxml','./packages/dp-wxapp-review/components/ugc-rich-text/ugc-rich-text.wxml','./packages/dp-wxapp-review/components/ugc_loading/ugc_loading.wxml','./packages/dp-wxapp-review/module_pool/anonymous/anonymous.wxml','./packages/dp-wxapp-review/module_pool/banner/banner.wxml','./packages/dp-wxapp-review/module_pool/common_tag/common_tag.wxml','./packages/dp-wxapp-review/module_pool/content/review_content.wxml','./packages/dp-wxapp-review/module_pool/nick_name/nick_name.wxml','./packages/dp-wxapp-review/module_pool/price/avg_price.wxml','./packages/dp-wxapp-review/module_pool/recommend_dish/recommend_dish.wxml','./packages/dp-wxapp-review/module_pool/score/score.wxml','./score_popup','./packages/dp-wxapp-review/module_pool/score/score_popup.wxml','./packages/dp-wxapp-review/module_pool/title/title.wxml','./packages/dp-wxapp-review/module_pool/upload_consume/upload_consume.wxml','./packages/dp-wxapp-review/module_pool/upload_pic/upload_pic.wxml','./packages/dp-wxapp-review/pages/index/index.wxml','./widgets/bottombar/bottombar','./packages/dp-wxapp-review/pages/index/widgets/bottombar/bottombar.wxml','./packages/dp-wxapp-review/pages/recommendreview/recommendreview.wxml','./packages/dp-wxapp-review/pages/result/result.wxml','./result_popup','./packages/dp-wxapp-review/pages/result/result_popup.wxml','./packages/dp-wxapp-review/pages/taglist/bottombar/bottombar.wxml','./packages/dp-wxapp-review/pages/taglist/taglist.wxml','./bottombar/bottombar','./packages/dp-wxapp-review/pages/video-preview/video-preview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_n('slot')
_rz(z,xC,'name',1,e,s,gg)
_(oB,xC)
var oD=_n('view')
_rz(z,oD,'class',2,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,4,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx29_2()
var oH=_n('view')
_rz(z,oH,'class',0,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,1,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,2,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oH,lK)
if(_oz(z,3,e,s,gg)){lK.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
_(r,oH)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx29_3()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
var eN=_v()
_(tM,eN)
if(_oz(z,1,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
}
tM.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["addMediaItem"]=function(e,s,r,gg){
var z=gz$gwx29_4()
var b=x[3]+':addMediaItem'
r.wxVkey=b
gg.f=$gdc(f_["./packages/dp-wxapp-review/components/picture-upload/picture-upload.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx29_4()
var oP=_n('view')
var oR=_n('view')
_rz(z,oR,'class',1,e,s,gg)
var oV=_v()
_(oR,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
if(_oz(z,4,lY,oX,gg)){e2.wxVkey=1
var b3=_mz(z,'view',['bindtap',5,'class',1,'data-media-index',2],[],lY,oX,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,8,lY,oX,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,9,lY,oX,gg)){x5.wxVkey=1
}
var o6=_v()
_(b3,o6)
if(_oz(z,10,lY,oX,gg)){o6.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
o6.wxXCkey=1
_(e2,b3)
}
e2.wxXCkey=1
return aZ
}
oV.wxXCkey=2
_2z(z,2,cW,e,s,gg,oV,'item','index','{{item.path}}')
var fS=_v()
_(oR,fS)
if(_oz(z,11,e,s,gg)){fS.wxVkey=1
var f7=_v()
_(fS,f7)
var c8=_oz(z,13,e,s,gg)
var h9=_gd(x[3],c8,e_,d_)
if(h9){
var o0=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[3],1,1260)
}
var cT=_v()
_(oR,cT)
if(_oz(z,14,e,s,gg)){cT.wxVkey=1
var cAB=_v()
_(cT,cAB)
var oBB=_oz(z,16,e,s,gg)
var lCB=_gd(x[3],oBB,e_,d_)
if(lCB){
var aDB=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
cAB.wxXCkey=3
lCB(aDB,aDB,cAB,gg)
gg.f=cur_globalf
}
else _w(oBB,x[3],1,1462)
}
var hU=_v()
_(oR,hU)
if(_oz(z,17,e,s,gg)){hU.wxVkey=1
var tEB=_n('slot')
_(hU,tEB)
}
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
_(oP,oR)
var xQ=_v()
_(oP,xQ)
if(_oz(z,18,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(r,oP)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx29_5()
var bGB=_mz(z,'popup',['bindposition',0,'catchScroll',1,'id',1,'left',2,'mask',3,'maskColor',4,'position',5,'scrollMaskClose',6,'selector',7,'tapMaskClose',8,'top',9,'unit',10],[],e,s,gg)
var oHB=_n('slot')
_(bGB,oHB)
_(r,bGB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx29_6()
var oJB=_n('slot')
_(r,oJB)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx29_7()
var cLB=_n('slot')
_(r,cLB)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx29_8()
var oNB=_n('slot')
_(r,oNB)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx29_9()
var oPB=_v()
_(r,oPB)
if(_oz(z,0,e,s,gg)){oPB.wxVkey=1
var lQB=_n('slot')
_(oPB,lQB)
}
oPB.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx29_10()
var tSB=_n('func-visible')
_rz(z,tSB,'id',0,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,1,e,s,gg)){eTB.wxVkey=1
var oVB=_mz(z,'popup-backgroud',['bindclose',2,'catchScroll',1,'color',2,'scrollClose',3,'tapClose',4],[],e,s,gg)
_(eTB,oVB)
}
var bUB=_v()
_(tSB,bUB)
if(_oz(z,7,e,s,gg)){bUB.wxVkey=1
var xWB=_mz(z,'fixed-position',['id',8,'left',1,'top',2,'unit',3],[],e,s,gg)
var oXB=_n('slot')
_(xWB,oXB)
_(bUB,xWB)
}
else if(_oz(z,12,e,s,gg)){bUB.wxVkey=2
var fYB=_n('center-position')
var cZB=_n('slot')
_(fYB,cZB)
_(bUB,fYB)
}
else{bUB.wxVkey=3
var h1B=_n('border-position')
_rz(z,h1B,'border',13,e,s,gg)
var o2B=_n('slot')
_(h1B,o2B)
_(bUB,h1B)
}
eTB.wxXCkey=1
eTB.wxXCkey=3
bUB.wxXCkey=1
bUB.wxXCkey=3
bUB.wxXCkey=3
bUB.wxXCkey=3
_(r,tSB)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx29_11()
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx29_12()
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx29_13()
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx29_14()
var t7B=_v()
_(r,t7B)
if(_oz(z,0,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx29_15()
var b9B=_n('slot')
_(r,b9B)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx29_16()
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx29_17()
var oBC=_v()
_(r,oBC)
if(_oz(z,0,e,s,gg)){oBC.wxVkey=1
var hEC=_mz(z,'ugc-rich-text',['items',1,'style',1],[],e,s,gg)
_(oBC,hEC)
}
var fCC=_v()
_(r,fCC)
if(_oz(z,3,e,s,gg)){fCC.wxVkey=1
var oFC=_v()
_(fCC,oFC)
if(_oz(z,4,e,s,gg)){oFC.wxVkey=1
}
oFC.wxXCkey=1
}
var cDC=_v()
_(r,cDC)
if(_oz(z,5,e,s,gg)){cDC.wxVkey=1
var cGC=_mz(z,'view',['bindtap',6,'class',1,'data-link',2],[],e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,9,e,s,gg)){oHC.wxVkey=1
}
var aJC=_mz(z,'ugc-rich-text',['items',10,'style',1],[],e,s,gg)
_(cGC,aJC)
var lIC=_v()
_(cGC,lIC)
if(_oz(z,12,e,s,gg)){lIC.wxVkey=1
}
oHC.wxXCkey=1
lIC.wxXCkey=1
_(cDC,cGC)
}
oBC.wxXCkey=1
oBC.wxXCkey=3
fCC.wxXCkey=1
cDC.wxXCkey=1
cDC.wxXCkey=3
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx29_18()
var eLC=_n('view')
_rz(z,eLC,'class',0,e,s,gg)
var bMC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,3,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,4,e,s,gg)){xOC.wxVkey=1
}
oNC.wxXCkey=1
xOC.wxXCkey=1
_(eLC,bMC)
var oPC=_v()
_(eLC,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var oVC=_v()
_(oTC,oVC)
if(_oz(z,7,hSC,cRC,gg)){oVC.wxVkey=1
}
oVC.wxXCkey=1
return oTC
}
oPC.wxXCkey=2
_2z(z,5,fQC,e,s,gg,oPC,'item','index','{{item.name}}')
_(r,eLC)
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx29_19()
var aXC=_n('view')
_rz(z,aXC,'class',0,e,s,gg)
var eZC=_n('view')
_rz(z,eZC,'class',1,e,s,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,2,e,s,gg)){b1C.wxVkey=1
var x3C=_n('view')
_rz(z,x3C,'class',3,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,4,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,5,e,s,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(b1C,x3C)
}
var o2C=_v()
_(eZC,o2C)
if(_oz(z,6,e,s,gg)){o2C.wxVkey=1
}
b1C.wxXCkey=1
o2C.wxXCkey=1
_(aXC,eZC)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,7,e,s,gg)){tYC.wxVkey=1
}
tYC.wxXCkey=1
_(r,aXC)
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx29_20()
var h7C=_v()
_(r,h7C)
if(_oz(z,0,e,s,gg)){h7C.wxVkey=1
}
var o8C=_v()
_(r,o8C)
if(_oz(z,1,e,s,gg)){o8C.wxVkey=1
}
var c9C=_mz(z,'popover',['catchScroll',2,'left',1,'mask',2,'maskColor',3,'scrollMaskClose',4,'show',5,'tapMaskClose',6,'top',7,'translateX',8,'unit',9],[],e,s,gg)
_(r,c9C)
h7C.wxXCkey=1
o8C.wxXCkey=1
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx29_21()
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx29_22()
var aBD=_v()
_(r,aBD)
var tCD=function(bED,eDD,oFD,gg){
var oHD=_v()
_(oFD,oHD)
if(_oz(z,2,bED,eDD,gg)){oHD.wxVkey=1
}
oHD.wxXCkey=1
return oFD
}
aBD.wxXCkey=2
_2z(z,0,tCD,e,s,gg,aBD,'item','index','{{item.name}}')
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx29_23()
var cJD=_n('view')
_rz(z,cJD,'class',0,e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,1,e,s,gg)){hKD.wxVkey=1
var cMD=e_[x[22]].j
_ic(x[23],e_,x[22],e,s,hKD,gg);
cMD.pop()
}
var oLD=_v()
_(cJD,oLD)
if(_oz(z,2,e,s,gg)){oLD.wxVkey=1
}
var oND=_v()
_(cJD,oND)
var lOD=function(tQD,aPD,eRD,gg){
var oTD=_v()
_(eRD,oTD)
if(_oz(z,7,tQD,aPD,gg)){oTD.wxVkey=1
var xUD=_v()
_(oTD,xUD)
if(_oz(z,8,tQD,aPD,gg)){xUD.wxVkey=1
}
xUD.wxXCkey=1
}
oTD.wxXCkey=1
return eRD
}
oND.wxXCkey=2
_2z(z,5,lOD,e,s,gg,oND,'score','metricIndex','{{metricIndex}}')
hKD.wxXCkey=1
oLD.wxXCkey=1
_(r,cJD)
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx29_24()
var fWD=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,2,e,s,gg)){cXD.wxVkey=1
var hYD=_v()
_(cXD,hYD)
if(_oz(z,3,e,s,gg)){hYD.wxVkey=1
}
hYD.wxXCkey=1
}
else{cXD.wxVkey=2
var oZD=_n('view')
_rz(z,oZD,'class',4,e,s,gg)
var c1D=_mz(z,'view',['bindtap',5,'class',1,'data-index',2,'data-value',3],[],e,s,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,9,e,s,gg)){o2D.wxVkey=1
}
o2D.wxXCkey=1
_(oZD,c1D)
var l3D=_mz(z,'view',['bindtap',10,'class',1,'data-index',2,'data-value',3,'style',4],[],e,s,gg)
var a4D=_v()
_(l3D,a4D)
if(_oz(z,15,e,s,gg)){a4D.wxVkey=1
}
a4D.wxXCkey=1
_(oZD,l3D)
_(cXD,oZD)
}
cXD.wxXCkey=1
_(r,fWD)
return r
}
e_[x[24]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx29_25()
var e6D=_v()
_(r,e6D)
if(_oz(z,0,e,s,gg)){e6D.wxVkey=1
}
e6D.wxXCkey=1
return r
}
e_[x[25]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx29_26()
var o8D=_n('view')
_rz(z,o8D,'class',0,e,s,gg)
var x9D=_n('view')
_rz(z,x9D,'class',1,e,s,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,2,e,s,gg)){o0D.wxVkey=1
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,3,e,s,gg)){fAE.wxVkey=1
var cBE=_n('view')
var oDE=_n('ugc-rich-text')
_rz(z,oDE,'items',4,e,s,gg)
_(cBE,oDE)
var hCE=_v()
_(cBE,hCE)
if(_oz(z,5,e,s,gg)){hCE.wxVkey=1
}
hCE.wxXCkey=1
_(fAE,cBE)
}
o0D.wxXCkey=1
fAE.wxXCkey=1
fAE.wxXCkey=3
_(o8D,x9D)
var cEE=_mz(z,'picture-upload',['bind:onAddPhotoClick',6,'bind:onDataUpdate',1,'enableAddPhoto',2,'enableAddVideo',3,'id',4,'maxUploadCount',5,'photos',6],[],e,s,gg)
var oFE=_n('view')
_rz(z,oFE,'class',13,e,s,gg)
var aHE=_n('ugc-rich-text')
_rz(z,aHE,'items',14,e,s,gg)
_(oFE,aHE)
var lGE=_v()
_(oFE,lGE)
if(_oz(z,15,e,s,gg)){lGE.wxVkey=1
}
lGE.wxXCkey=1
_(cEE,oFE)
_(o8D,cEE)
_(r,o8D)
return r
}
e_[x[26]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx29_27()
var eJE=_mz(z,'picture-upload',['bind:onAddPhotoClick',0,'bind:onAddVideoClick',1,'bind:onDataUpdate',1,'enableAddPhoto',2,'enableAddVideo',3,'enableEditPhoto',4,'enableEditVideo',5,'id',6,'maxUploadCount',7,'photos',8,'videos',9],[],e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,11,e,s,gg)){bKE.wxVkey=1
var oLE=_mz(z,'ugc-rich-text',['items',12,'style',1],[],e,s,gg)
_(bKE,oLE)
}
bKE.wxXCkey=1
bKE.wxXCkey=3
_(r,eJE)
return r
}
e_[x[27]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx29_28()
var oNE=_n('view')
_rz(z,oNE,'class',0,e,s,gg)
var fOE=_v()
_(oNE,fOE)
if(_oz(z,1,e,s,gg)){fOE.wxVkey=1
var cSE=_n('ugc_loading')
_(fOE,cSE)
}
var oTE=_mz(z,'ugc-navigation-bar',['backUrl',2,'bind:onBackPressed',1,'catchtouchmove',2,'id',3,'launchOptions',4,'navigationHeight',5,'queryInfo',6,'title',7],[],e,s,gg)
_(oNE,oTE)
var lUE=_mz(z,'dialog',['bind:cancelEvent',10,'bind:closeEvent',1,'bind:confirmEvent',2,'bind:dissmissEvent',3,'bind:showEvent',4,'cancelableOutside',5,'catchtouchmove',6,'hostModules',7,'id',8],[],e,s,gg)
_(oNE,lUE)
var aVE=_mz(z,'dialog',['bind:cancelEvent',19,'bind:closeEvent',1,'bind:confirmEvent',2,'bind:dissmissEvent',3,'bind:showEvent',4,'cancelableOutside',5,'catchtouchmove',6,'hostModules',7,'id',8],[],e,s,gg)
_(oNE,aVE)
var tWE=_mz(z,'dialog',['bind:cancelEvent',28,'bind:closeEvent',1,'bind:confirmEvent',2,'bind:dissmissEvent',3,'bind:showEvent',4,'cancelableOutside',5,'catchtouchmove',6,'hostModules',7,'id',8],[],e,s,gg)
_(oNE,tWE)
var cPE=_v()
_(oNE,cPE)
if(_oz(z,37,e,s,gg)){cPE.wxVkey=1
var eXE=_mz(z,'view',['catchtouchmove',38,'style',1],[],e,s,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,40,e,s,gg)){bYE.wxVkey=1
var oZE=_mz(z,'loading',['show',41,'vCenter',1],[],e,s,gg)
_(bYE,oZE)
}
else{bYE.wxVkey=2
var x1E=_mz(z,'error-view',['actionText',43,'bind:btnClick',1,'iconType',2,'text',3],[],e,s,gg)
_(bYE,x1E)
}
bYE.wxXCkey=1
bYE.wxXCkey=3
bYE.wxXCkey=3
_(cPE,eXE)
}
var hQE=_v()
_(oNE,hQE)
if(_oz(z,47,e,s,gg)){hQE.wxVkey=1
var o2E=_mz(z,'scroll-view',['bindscroll',48,'id',1,'scrollIntoView',2,'scrollTop',3,'scrollWithAnimation',4,'scrollY',5,'style',6],[],e,s,gg)
var f3E=_v()
_(o2E,f3E)
var c4E=function(o6E,h5E,c7E,gg){
var a0E=_v()
_(c7E,a0E)
var tAF=function(bCF,eBF,oDF,gg){
var oFF=_v()
_(oDF,oFF)
if(_oz(z,62,bCF,eBF,gg)){oFF.wxVkey=1
var bQF=_mz(z,'content',['baseInfo',63,'bind:component-lifecycle',1,'id',2,'sectionClass',3,'sectionConfig',4,'sectionKey',5,'sectionType',6,'userData',7],[],bCF,eBF,gg)
_(oFF,bQF)
}
var fGF=_v()
_(oDF,fGF)
if(_oz(z,71,bCF,eBF,gg)){fGF.wxVkey=1
var oRF=_mz(z,'price',['baseInfo',72,'bind:component-lifecycle',1,'id',2,'sectionClass',3,'sectionConfig',4,'sectionKey',5,'sectionType',6,'userData',7],[],bCF,eBF,gg)
_(fGF,oRF)
}
var cHF=_v()
_(oDF,cHF)
if(_oz(z,80,bCF,eBF,gg)){cHF.wxVkey=1
var xSF=_mz(z,'upload_pic',['baseInfo',81,'bind:component-lifecycle',1,'id',2,'sectionClass',3,'sectionConfig',4,'sectionKey',5,'sectionType',6,'userData',7],[],bCF,eBF,gg)
_(cHF,xSF)
}
var hIF=_v()
_(oDF,hIF)
if(_oz(z,89,bCF,eBF,gg)){hIF.wxVkey=1
var oTF=_mz(z,'upload_consume',['baseInfo',90,'bind:component-lifecycle',1,'id',2,'sectionClass',3,'sectionConfig',4,'sectionKey',5,'sectionType',6,'userData',7],[],bCF,eBF,gg)
_(hIF,oTF)
}
var oJF=_v()
_(oDF,oJF)
if(_oz(z,98,bCF,eBF,gg)){oJF.wxVkey=1
var fUF=_mz(z,'recommend_dish',['baseInfo',99,'bind:component-lifecycle',1,'id',2,'sectionClass',3,'sectionConfig',4,'sectionKey',5,'sectionType',6,'userData',7],[],bCF,eBF,gg)
_(oJF,fUF)
}
var cKF=_v()
_(oDF,cKF)
if(_oz(z,107,bCF,eBF,gg)){cKF.wxVkey=1
var cVF=_mz(z,'score',['baseInfo',108,'bind:component-lifecycle',1,'id',2,'sectionClass',3,'sectionConfig',4,'sectionKey',5,'sectionType',6,'userData',7],[],bCF,eBF,gg)
_(cKF,cVF)
}
var oLF=_v()
_(oDF,oLF)
if(_oz(z,116,bCF,eBF,gg)){oLF.wxVkey=1
var hWF=_mz(z,'banner',['baseInfo',117,'bind:component-lifecycle',1,'id',2,'sectionClass',3,'sectionConfig',4,'sectionKey',5,'sectionType',6,'userData',7],[],bCF,eBF,gg)
_(oLF,hWF)
}
var lMF=_v()
_(oDF,lMF)
if(_oz(z,125,bCF,eBF,gg)){lMF.wxVkey=1
var oXF=_mz(z,'title',['baseInfo',126,'bind:component-lifecycle',1,'id',2,'sectionClass',3,'sectionConfig',4,'sectionKey',5,'sectionType',6,'userData',7],[],bCF,eBF,gg)
_(lMF,oXF)
}
var aNF=_v()
_(oDF,aNF)
if(_oz(z,134,bCF,eBF,gg)){aNF.wxVkey=1
var cYF=_mz(z,'anonymous',['baseInfo',135,'bind:component-lifecycle',1,'id',2,'sectionClass',3,'sectionConfig',4,'sectionKey',5,'sectionType',6,'userData',7],[],bCF,eBF,gg)
_(aNF,cYF)
}
var tOF=_v()
_(oDF,tOF)
if(_oz(z,143,bCF,eBF,gg)){tOF.wxVkey=1
var oZF=_mz(z,'nick_name',['baseInfo',144,'bind:component-lifecycle',1,'id',2,'sectionClass',3,'sectionConfig',4,'sectionKey',5,'sectionType',6,'userData',7],[],bCF,eBF,gg)
_(tOF,oZF)
}
var ePF=_v()
_(oDF,ePF)
if(_oz(z,152,bCF,eBF,gg)){ePF.wxVkey=1
var l1F=_mz(z,'common_tag',['baseInfo',153,'bind:component-lifecycle',1,'id',2,'sectionClass',3,'sectionConfig',4,'sectionKey',5,'sectionType',6,'userData',7],[],bCF,eBF,gg)
_(ePF,l1F)
}
oFF.wxXCkey=1
oFF.wxXCkey=3
fGF.wxXCkey=1
fGF.wxXCkey=3
cHF.wxXCkey=1
cHF.wxXCkey=3
hIF.wxXCkey=1
hIF.wxXCkey=3
oJF.wxXCkey=1
oJF.wxXCkey=3
cKF.wxXCkey=1
cKF.wxXCkey=3
oLF.wxXCkey=1
oLF.wxXCkey=3
lMF.wxXCkey=1
lMF.wxXCkey=3
aNF.wxXCkey=1
aNF.wxXCkey=3
tOF.wxXCkey=1
tOF.wxXCkey=3
ePF.wxXCkey=1
ePF.wxXCkey=3
return oDF
}
a0E.wxXCkey=4
_2z(z,60,tAF,o6E,h5E,gg,a0E,'item','item_index','item.sessionKey')
var l9E=_v()
_(c7E,l9E)
if(_oz(z,161,o6E,h5E,gg)){l9E.wxVkey=1
}
l9E.wxXCkey=1
return c7E
}
f3E.wxXCkey=4
_2z(z,57,c4E,e,s,gg,f3E,'group','group_index','')
_(hQE,o2E)
}
var oRE=_v()
_(oNE,oRE)
if(_oz(z,162,e,s,gg)){oRE.wxVkey=1
var a2F=e_[x[28]].j
_ic(x[29],e_,x[28],e,s,oRE,gg);
a2F.pop()
}
fOE.wxXCkey=1
fOE.wxXCkey=3
cPE.wxXCkey=1
cPE.wxXCkey=3
hQE.wxXCkey=1
hQE.wxXCkey=3
oRE.wxXCkey=1
_(r,oNE)
return r
}
e_[x[28]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx29_29()
return r
}
e_[x[30]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx29_30()
var b5F=_v()
_(r,b5F)
if(_oz(z,0,e,s,gg)){b5F.wxVkey=1
var o6F=_mz(z,'loading',['show',1,'vCenter',1],[],e,s,gg)
_(b5F,o6F)
}
else if(_oz(z,3,e,s,gg)){b5F.wxVkey=2
var x7F=_mz(z,'error-view',['actionText',4,'bind:btnClick',1,'iconType',2,'text',3,'vTop',4],[],e,s,gg)
_(b5F,x7F)
}
else{b5F.wxVkey=3
var o8F=_mz(z,'scroll-view',['bindscrolltolower',9,'class',1,'scrollWithAnimation',2,'scrollY',3],[],e,s,gg)
var hAG=_v()
_(o8F,hAG)
var oBG=function(oDG,cCG,lEG,gg){
var tGG=_v()
_(lEG,tGG)
var eHG=function(oJG,bIG,xKG,gg){
var fMG=_mz(z,'recommend-item',['actionText',20,'albumUrl',1,'bind:tap',2,'data-array-index',3,'data-index',4,'desc',5,'firstItem',6,'lastItem',7,'subTitle',8,'title',9],[],oJG,bIG,gg)
_(xKG,fMG)
return xKG
}
tGG.wxXCkey=4
_2z(z,18,eHG,oDG,cCG,gg,tGG,'recommend','index','{{item.id}}')
return lEG
}
hAG.wxXCkey=4
_2z(z,15,oBG,e,s,gg,hAG,'recommendArray','recommendArrayIndex','')
var f9F=_v()
_(o8F,f9F)
if(_oz(z,30,e,s,gg)){f9F.wxVkey=1
}
var c0F=_v()
_(o8F,c0F)
if(_oz(z,31,e,s,gg)){c0F.wxVkey=1
}
f9F.wxXCkey=1
c0F.wxXCkey=1
_(b5F,o8F)
}
b5F.wxXCkey=1
b5F.wxXCkey=3
b5F.wxXCkey=3
b5F.wxXCkey=3
return r
}
e_[x[31]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx29_31()
var hOG=e_[x[32]].j
var oPG=_mz(z,'ugc-navigation-bar',['backUrl',0,'bind:onBackPressed',1,'id',1,'navigationHeight',2,'needBackEvent',3],[],e,s,gg)
_(r,oPG)
_ic(x[33],e_,x[32],e,s,r,gg);
var cQG=_n('scroll-view')
_rz(z,cQG,'style',5,e,s,gg)
var lSG=_n('view')
_rz(z,lSG,'class',6,e,s,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,7,e,s,gg)){aTG.wxVkey=1
var eVG=_mz(z,'ugc-rich-text',['bind:onLinkAction',8,'items',1,'style',2],[],e,s,gg)
_(aTG,eVG)
}
var tUG=_v()
_(lSG,tUG)
if(_oz(z,11,e,s,gg)){tUG.wxVkey=1
}
aTG.wxXCkey=1
aTG.wxXCkey=3
tUG.wxXCkey=1
_(cQG,lSG)
var oRG=_v()
_(cQG,oRG)
if(_oz(z,12,e,s,gg)){oRG.wxVkey=1
var bWG=_n('view')
_rz(z,bWG,'class',13,e,s,gg)
var oZG=_mz(z,'ugc-rich-text',['class',14,'items',1],[],e,s,gg)
_(bWG,oZG)
var oXG=_v()
_(bWG,oXG)
if(_oz(z,16,e,s,gg)){oXG.wxVkey=1
var f1G=_v()
_(oXG,f1G)
var c2G=function(o4G,h3G,c5G,gg){
var l7G=_mz(z,'recommend-item',['actionText',19,'albumUrl',1,'bind:tap',2,'data-array-index',3,'data-index',4,'desc',5,'lastItem',6,'subTitle',7,'title',8],[],o4G,h3G,gg)
_(c5G,l7G)
return c5G
}
f1G.wxXCkey=4
_2z(z,18,c2G,e,s,gg,f1G,'recommend','index','')
}
var xYG=_v()
_(bWG,xYG)
if(_oz(z,28,e,s,gg)){xYG.wxVkey=1
var a8G=_mz(z,'view',['bind:tap',29,'class',1,'data-hasmore',2],[],e,s,gg)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,32,e,s,gg)){t9G.wxVkey=1
}
t9G.wxXCkey=1
_(xYG,a8G)
}
oXG.wxXCkey=1
oXG.wxXCkey=3
xYG.wxXCkey=1
_(oRG,bWG)
}
oRG.wxXCkey=1
oRG.wxXCkey=3
_(r,cQG)
hOG.pop()
return r
}
e_[x[32]]={f:m30,j:[],i:[],ti:[],ic:[x[33]]}
d_[x[34]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx29_32()
var bAH=_v()
_(r,bAH)
if(_oz(z,0,e,s,gg)){bAH.wxVkey=1
var oBH=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var xCH=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var oDH=_v()
_(xCH,oDH)
if(_oz(z,5,e,s,gg)){oDH.wxVkey=1
}
var fEH=_v()
_(xCH,fEH)
if(_oz(z,6,e,s,gg)){fEH.wxVkey=1
}
var cFH=_v()
_(xCH,cFH)
if(_oz(z,7,e,s,gg)){cFH.wxVkey=1
}
oDH.wxXCkey=1
fEH.wxXCkey=1
cFH.wxXCkey=1
_(oBH,xCH)
_(bAH,oBH)
}
bAH.wxXCkey=1
return r
}
e_[x[34]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx29_33()
return r
}
e_[x[35]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx29_34()
var cIH=_v()
_(r,cIH)
if(_oz(z,0,e,s,gg)){cIH.wxVkey=1
var oJH=_mz(z,'loading',['show',1,'vCenter',1],[],e,s,gg)
_(cIH,oJH)
}
else{cIH.wxVkey=2
var lKH=_n('view')
_rz(z,lKH,'class',3,e,s,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,4,e,s,gg)){aLH.wxVkey=1
var bOH=_v()
_(aLH,bOH)
if(_oz(z,5,e,s,gg)){bOH.wxVkey=1
}
bOH.wxXCkey=1
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,6,e,s,gg)){tMH.wxVkey=1
var oPH=_v()
_(tMH,oPH)
var xQH=function(fSH,oRH,cTH,gg){
var oVH=_v()
_(cTH,oVH)
if(_oz(z,9,fSH,oRH,gg)){oVH.wxVkey=1
}
oVH.wxXCkey=1
return cTH
}
oPH.wxXCkey=2
_2z(z,7,xQH,e,s,gg,oPH,'item','index','{{index}}')
}
else{tMH.wxVkey=2
var cWH=e_[x[36]].j
var oXH=_n('view')
_rz(z,oXH,'class',10,e,s,gg)
var lYH=_v()
_(oXH,lYH)
if(_oz(z,11,e,s,gg)){lYH.wxVkey=1
}
var aZH=_v()
_(oXH,aZH)
var t1H=function(b3H,e2H,o4H,gg){
var o6H=_v()
_(o4H,o6H)
if(_oz(z,14,b3H,e2H,gg)){o6H.wxVkey=1
}
o6H.wxXCkey=1
return o4H
}
aZH.wxXCkey=2
_2z(z,12,t1H,e,s,gg,aZH,'item','index','{{index}}')
lYH.wxXCkey=1
_(tMH,oXH)
_ic(x[37],e_,x[36],e,s,tMH,gg);
cWH.pop()
}
var eNH=_v()
_(lKH,eNH)
if(_oz(z,15,e,s,gg)){eNH.wxVkey=1
}
aLH.wxXCkey=1
tMH.wxXCkey=1
eNH.wxXCkey=1
_(cIH,lKH)
}
cIH.wxXCkey=1
cIH.wxXCkey=3
return r
}
e_[x[36]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx29_35()
var c8H=_v()
_(r,c8H)
if(_oz(z,0,e,s,gg)){c8H.wxVkey=1
}
c8H.wxXCkey=1
return r
}
e_[x[38]]={f:m34,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/dp-wxapp-review/components/dp-dialog/dp-dialog.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/dp-dialog/dp-dialog.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/dp-dialog/dp-dialog.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/dp-dialog/dp-dialog.wxml'] = $gwx29( './packages/dp-wxapp-review/components/dp-dialog/dp-dialog.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/error-view/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/error-view/index.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/error-view/index.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/error-view/index.wxml'] = $gwx29( './packages/dp-wxapp-review/components/error-view/index.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/loading/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/loading/index.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/loading/index.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/loading/index.wxml'] = $gwx29( './packages/dp-wxapp-review/components/loading/index.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/picture-upload/picture-upload.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/picture-upload/picture-upload.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/picture-upload/picture-upload.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/picture-upload/picture-upload.wxml'] = $gwx29( './packages/dp-wxapp-review/components/picture-upload/picture-upload.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/popover/index.json'] = {"component":true,"usingComponents":{"popup":"../popup/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/popover/index.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/popover/index.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/popover/index.wxml'] = $gwx29( './packages/dp-wxapp-review/components/popover/index.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/popup/border-position/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/popup/border-position/index.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/popup/border-position/index.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/popup/border-position/index.wxml'] = $gwx29( './packages/dp-wxapp-review/components/popup/border-position/index.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/popup/center-position/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/popup/center-position/index.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/popup/center-position/index.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/popup/center-position/index.wxml'] = $gwx29( './packages/dp-wxapp-review/components/popup/center-position/index.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/popup/fixed-position/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/popup/fixed-position/index.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/popup/fixed-position/index.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/popup/fixed-position/index.wxml'] = $gwx29( './packages/dp-wxapp-review/components/popup/fixed-position/index.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/popup/func-visible/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/popup/func-visible/index.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/popup/func-visible/index.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/popup/func-visible/index.wxml'] = $gwx29( './packages/dp-wxapp-review/components/popup/func-visible/index.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/popup/index.json'] = {"component":true,"usingComponents":{"fixed-position":"./fixed-position/index","center-position":"./center-position/index","border-position":"./border-position/index","func-visible":"./func-visible/index","popup-backgroud":"./popup-backgroud/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/popup/index.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/popup/index.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/popup/index.wxml'] = $gwx29( './packages/dp-wxapp-review/components/popup/index.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/popup/popup-backgroud/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/popup/popup-backgroud/index.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/popup/popup-backgroud/index.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/popup/popup-backgroud/index.wxml'] = $gwx29( './packages/dp-wxapp-review/components/popup/popup-backgroud/index.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/recommend-item/recommend-item.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/recommend-item/recommend-item.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/recommend-item/recommend-item.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/recommend-item/recommend-item.wxml'] = $gwx29( './packages/dp-wxapp-review/components/recommend-item/recommend-item.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/ugc-navigation-bar/ugc-navigation-bar.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/ugc-navigation-bar/ugc-navigation-bar.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/ugc-navigation-bar/ugc-navigation-bar.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/ugc-navigation-bar/ugc-navigation-bar.wxml'] = $gwx29( './packages/dp-wxapp-review/components/ugc-navigation-bar/ugc-navigation-bar.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/ugc-rich-text/ugc-rich-text.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/ugc-rich-text/ugc-rich-text.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/ugc-rich-text/ugc-rich-text.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/ugc-rich-text/ugc-rich-text.wxml'] = $gwx29( './packages/dp-wxapp-review/components/ugc-rich-text/ugc-rich-text.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/components/ugc_loading/ugc_loading.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/components/ugc_loading/ugc_loading.wxml'] = [$gwx29, './packages/dp-wxapp-review/components/ugc_loading/ugc_loading.wxml'];else __wxAppCode__['packages/dp-wxapp-review/components/ugc_loading/ugc_loading.wxml'] = $gwx29( './packages/dp-wxapp-review/components/ugc_loading/ugc_loading.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/module_pool/anonymous/anonymous.json'] = {"component":true,"usingComponents":{"dialog":"../../components/dp-dialog/dp-dialog"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/module_pool/anonymous/anonymous.wxml'] = [$gwx29, './packages/dp-wxapp-review/module_pool/anonymous/anonymous.wxml'];else __wxAppCode__['packages/dp-wxapp-review/module_pool/anonymous/anonymous.wxml'] = $gwx29( './packages/dp-wxapp-review/module_pool/anonymous/anonymous.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/module_pool/banner/banner.json'] = {"component":true,"usingComponents":{"ugc-rich-text":"../../components/ugc-rich-text/ugc-rich-text"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/module_pool/banner/banner.wxml'] = [$gwx29, './packages/dp-wxapp-review/module_pool/banner/banner.wxml'];else __wxAppCode__['packages/dp-wxapp-review/module_pool/banner/banner.wxml'] = $gwx29( './packages/dp-wxapp-review/module_pool/banner/banner.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/module_pool/common_tag/common_tag.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/module_pool/common_tag/common_tag.wxml'] = [$gwx29, './packages/dp-wxapp-review/module_pool/common_tag/common_tag.wxml'];else __wxAppCode__['packages/dp-wxapp-review/module_pool/common_tag/common_tag.wxml'] = $gwx29( './packages/dp-wxapp-review/module_pool/common_tag/common_tag.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/module_pool/content/review_content.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/module_pool/content/review_content.wxml'] = [$gwx29, './packages/dp-wxapp-review/module_pool/content/review_content.wxml'];else __wxAppCode__['packages/dp-wxapp-review/module_pool/content/review_content.wxml'] = $gwx29( './packages/dp-wxapp-review/module_pool/content/review_content.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/module_pool/nick_name/nick_name.json'] = {"component":true,"usingComponents":{"popover":"../../components/popover/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/module_pool/nick_name/nick_name.wxml'] = [$gwx29, './packages/dp-wxapp-review/module_pool/nick_name/nick_name.wxml'];else __wxAppCode__['packages/dp-wxapp-review/module_pool/nick_name/nick_name.wxml'] = $gwx29( './packages/dp-wxapp-review/module_pool/nick_name/nick_name.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/module_pool/price/avg_price.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/module_pool/price/avg_price.wxml'] = [$gwx29, './packages/dp-wxapp-review/module_pool/price/avg_price.wxml'];else __wxAppCode__['packages/dp-wxapp-review/module_pool/price/avg_price.wxml'] = $gwx29( './packages/dp-wxapp-review/module_pool/price/avg_price.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/module_pool/recommend_dish/recommend_dish.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/module_pool/recommend_dish/recommend_dish.wxml'] = [$gwx29, './packages/dp-wxapp-review/module_pool/recommend_dish/recommend_dish.wxml'];else __wxAppCode__['packages/dp-wxapp-review/module_pool/recommend_dish/recommend_dish.wxml'] = $gwx29( './packages/dp-wxapp-review/module_pool/recommend_dish/recommend_dish.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/module_pool/score/score.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/module_pool/score/score.wxml'] = [$gwx29, './packages/dp-wxapp-review/module_pool/score/score.wxml'];else __wxAppCode__['packages/dp-wxapp-review/module_pool/score/score.wxml'] = $gwx29( './packages/dp-wxapp-review/module_pool/score/score.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/module_pool/title/title.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/module_pool/title/title.wxml'] = [$gwx29, './packages/dp-wxapp-review/module_pool/title/title.wxml'];else __wxAppCode__['packages/dp-wxapp-review/module_pool/title/title.wxml'] = $gwx29( './packages/dp-wxapp-review/module_pool/title/title.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/module_pool/upload_consume/upload_consume.json'] = {"component":true,"usingComponents":{"picture-upload":"../../components/picture-upload/picture-upload","ugc-rich-text":"../../components/ugc-rich-text/ugc-rich-text"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/module_pool/upload_consume/upload_consume.wxml'] = [$gwx29, './packages/dp-wxapp-review/module_pool/upload_consume/upload_consume.wxml'];else __wxAppCode__['packages/dp-wxapp-review/module_pool/upload_consume/upload_consume.wxml'] = $gwx29( './packages/dp-wxapp-review/module_pool/upload_consume/upload_consume.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/module_pool/upload_pic/upload_pic.json'] = {"component":true,"usingComponents":{"picture-upload":"../../components/picture-upload/picture-upload","ugc-rich-text":"../../components/ugc-rich-text/ugc-rich-text"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/module_pool/upload_pic/upload_pic.wxml'] = [$gwx29, './packages/dp-wxapp-review/module_pool/upload_pic/upload_pic.wxml'];else __wxAppCode__['packages/dp-wxapp-review/module_pool/upload_pic/upload_pic.wxml'] = $gwx29( './packages/dp-wxapp-review/module_pool/upload_pic/upload_pic.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/pages/index/index.json'] = {"navigationBarTitleText":"写评价","usingComponents":{"ugc_loading":"../../components/ugc_loading/ugc_loading","error-view":"../../components/error-view/index","loading":"../../components/loading/index","dialog":"../../components/dp-dialog/dp-dialog","ugc-navigation-bar":"../../components/ugc-navigation-bar/ugc-navigation-bar","price":"../../module_pool/price/avg_price","content":"../../module_pool/content/review_content","upload_pic":"../../module_pool/upload_pic/upload_pic","upload_consume":"../../module_pool/upload_consume/upload_consume","score":"../../module_pool/score/score","recommend_dish":"../../module_pool/recommend_dish/recommend_dish","banner":"../../module_pool/banner/banner","title":"../../module_pool/title/title","anonymous":"../../module_pool/anonymous/anonymous","common_tag":"../../module_pool/common_tag/common_tag","nick_name":"../../module_pool/nick_name/nick_name"},"navigationStyle":"custom"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/pages/index/index.wxml'] = [$gwx29, './packages/dp-wxapp-review/pages/index/index.wxml'];else __wxAppCode__['packages/dp-wxapp-review/pages/index/index.wxml'] = $gwx29( './packages/dp-wxapp-review/pages/index/index.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/pages/recommendreview/recommendreview.json'] = {"navigationBarTitleText":"待评价","usingComponents":{"recommend-item":"../../components/recommend-item/recommend-item","loading":"../../components/loading/index","error-view":"../../components/error-view/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/pages/recommendreview/recommendreview.wxml'] = [$gwx29, './packages/dp-wxapp-review/pages/recommendreview/recommendreview.wxml'];else __wxAppCode__['packages/dp-wxapp-review/pages/recommendreview/recommendreview.wxml'] = $gwx29( './packages/dp-wxapp-review/pages/recommendreview/recommendreview.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/pages/result/result.json'] = {"navigationBarTitleText":"","usingComponents":{"ugc-rich-text":"../../components/ugc-rich-text/ugc-rich-text","recommend-item":"../../components/recommend-item/recommend-item","ugc-navigation-bar":"../../components/ugc-navigation-bar/ugc-navigation-bar"},"navigationStyle":"custom"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/pages/result/result.wxml'] = [$gwx29, './packages/dp-wxapp-review/pages/result/result.wxml'];else __wxAppCode__['packages/dp-wxapp-review/pages/result/result.wxml'] = $gwx29( './packages/dp-wxapp-review/pages/result/result.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/pages/taglist/taglist.json'] = {"usingComponents":{"loading":"../../components/loading/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/pages/taglist/taglist.wxml'] = [$gwx29, './packages/dp-wxapp-review/pages/taglist/taglist.wxml'];else __wxAppCode__['packages/dp-wxapp-review/pages/taglist/taglist.wxml'] = $gwx29( './packages/dp-wxapp-review/pages/taglist/taglist.wxml' );
		__wxAppCode__['packages/dp-wxapp-review/pages/video-preview/video-preview.json'] = {"navigationBarBackgroundColor":"#000000","-bd-navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"white","-bd-navigationBarTextStyle":"#000","navigationBarTitleText":"","backgroundColor":"#000000","backgroundTextStyle":"light","enablePullDownRefresh":false,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dp-wxapp-review/pages/video-preview/video-preview.wxml'] = [$gwx29, './packages/dp-wxapp-review/pages/video-preview/video-preview.wxml'];else __wxAppCode__['packages/dp-wxapp-review/pages/video-preview/video-preview.wxml'] = $gwx29( './packages/dp-wxapp-review/pages/video-preview/video-preview.wxml' );
	
	define("packages/dp-wxapp-review/dp-wxapp-review/config/page_url.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../@babel/runtime/helpers/Objectvalues");var e={WRITE:{_value:"/pages/index/index"},RECOMMEND:{_value:"/pages/recommendreview/recommendreview"},RESULT:{_value:"/pages/result/result"},SKU_SEARCH:{_value:"/pages/sku/sku"}};Object.values(e).forEach((function(e){e.__defineGetter__("path",(function(){return a=e._value,"".concat(getApp().getConfig().IS_NOT_SUBPACKAGE?"":"/packages/dp-wxapp-review").concat(a);var a}))})),module.exports={UGC_PAGE:e}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/data_factory/constant.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={SHOW_PIC_THRESHOLD:12,ICON:{VIEW_MORE:"https://p0.meituan.net/scarlett/06bc344a263ff6a14d42bce9d985e268555.png",PACK_UP:"https://p0.meituan.net/scarlett/f68b20b0349d47cec0497d21f2e01ae8475.png"}}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/data_factory/finish_type.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={FinishType:{LOADING:"loading",NOT_LOGIN:"not_login",BUSINESS_ERROR:"business_error",NETWORK_ERROR:"network_error",SCHEMA_ERROR:"schema_error",NONE_OPS:"none_ops",SCROLL_OPS:"scroll_ops",EDIT_OPS:"edit_ops",SUBMITTTING:"submitting",SUBMIT_FAIL:"submit_fail",SUCCESS:"success",MODULE_FILL_REQUIRE:"module_data_require",MODULE_IN_PROCESS:"need_wait_process_complete",OTHERS:"others"}}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/data_factory/metric_constant.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={MONITOR_BATCH_UPLOAD_PHOTO:"batch_upload_photo",MONITOR_CHOOSE_PHOTO:"choose_image",MONITOR_UPLOAD_PHOTO:"upload_photo",MONITOR_LOGIN:"login",MONITOR_LOGIN_SLIENCE:"slience_login",MONITOR_SUBMIT:"submit_result",MONITOR_FETCH_MODULE:"fetch_module",MONITOR_NOT_SUPPORT_MODULES:"not_support_module",MONITOR_SESSION_START:"session_start",MONITOR_SESSION_END:"session_end",MONITOR_APP_ON_HIDE:"app_on_hide_in_addreview",MONITOR_APP_ON_SHOW:"app_on_show_in_addreview",MONITOR_UPLOAD_VIDEO:"upload_video",MONITOR_UPLOAD_VIDEO_SIGNATURE:"upload_video_signature",MONITOR_UPLOAD_PHOTO_V2:"upload_photo_v2"}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/data_factory/ugc_spec_event.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={APPLY_ADD_REVIEW_SUCCESS:"__apply_ugc_add_review_success__",APPLY_USER_DATA_CHENGED:"__apply_user_data_changed__"}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/horn_manager.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../page_induction/@mtfe/horn-sdk/dist/mp-lite"),t=require("../dp-wxapp-review/logger").log,o={},i={maxSideLength:4096,fileSizeThreshold:2097152,quality:85,enable:!1},r=!1,s=!1,p=function(e,n){return s=!0,o[e]||n};module.exports={getAb:p,getAbString:function(){return s=!0,Object.keys(o).map((function(e){return"".concat(e,"_").concat(o[e])})).join("$")},getCompressConfig:function(){return s=!0,e({},i)},initHorn:function(e){var a=e.openId,d=e.openIdPlt;if(r)t("horn 已完成初始化,不需要二次初始化",{openId:a,openIdPlt:d});else if(a){t("init horn",{openId:a,openIdPlt:d});var c=Date.now();r=!0,n.init({openId:a,openIdPlt:d,id:a,mpName:getApp().getConfig().APP_NAME,mpVersion:getApp().getConfig().APP_VERSION},{ignoreStorageError:!0,isDev:-1!==["dev","beta","test"].indexOf(getApp().getConfig().ENV)}),n.fetch("ugc_addreview_mp_config",{},{}).then((function(e){if(t("horn result","cost:".concat(Date.now()-c),e),s)t("horn config data is frezzed, will not update to memory");else{var n=e||{},r=n.ab_config,a=n.media_compress_config;r&&Object.assign(o,r),a&&(a.compress_size_threshold>0&&(i.fileSizeThreshold=1024*a.compress_size_threshold*1024),a.compress_max_side_length>0&&(i.maxSideLength=a.compress_max_side_length),a.compress_quality>0&&(i.quality=a.compress_quality)),i.enable=p("media_compress",!1)}}))}else t("horn 初始化参数缺失",{openId:a,openIdPlt:d})}}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/image_preloader.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={preload:function(o){o.forEach((function(o){wx.getImageInfo({src:o,fail:console.log})}))}}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/logger.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={reportError:function(t,o,n){n||(n="【".concat(t,"】")),getApp().env.notify(35001,{level:"error",sec_category:n||"",content:{name:t||"",msg:o||""},reason:n||""})},log:function(t,o,n){try{getApp().induction.LOGAN.log("".concat(t).concat(o?":::"+JSON.stringify(o):""),n)}catch(t){}}}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/media_uploader_pipline.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../@babel/runtime/helpers/createClass"),a=require("./vod-wx-sdk-v2.js"),s=require("./utils/uuid.js").uuid,r=require("./horn_manager.js").getCompressConfig,n=require("./ugc_reporter.js").reportUgcMetric,c=require("../dp-wxapp-review/logger.js"),d=c.log,u=c.reportError,l=require("../dp-wxapp-review/data_factory/metric_constant.js"),h=l.MONITOR_UPLOAD_PHOTO_V2,p=l.MONITOR_UPLOAD_VIDEO,g=l.MONITOR_UPLOAD_VIDEO_SIGNATURE,f=function(){function e(t){o(this,e),this.photoTask=new Map,this.videoTask=new Map,this.completeTasks=new Map,this.callbacks=new Set,this.metricRecord=new Map,this.env=getApp().getConfig().ENV,this.tengSignatureCache=void 0}return i(e,[{key:"fetchConfig",value:function(){return this.config||(this.config=r(),d("compress config",this.config)),this.config}},{key:"register",value:function(e){var t=this,o=e.photos,i=void 0===o?[]:o,a=e.video,s=e.callback;if(0!==i.length||a){var r=i.filter((function(e){return!t.completeTasks.has(e.path)})).map((function(e){return e.path}));i.filter((function(e){return t.completeTasks.has(e.path)})).forEach((function(e){var o=t.completeTasks.get(e.path);t.notifyTaskComplete(o,s)}));var n=a&&this.completeTasks.get(a.path);if(n&&(this.notifyTaskComplete(n,s),a=void 0),n&&0===r.length)return!1;Object.assign(s,{needFilter:function(e){return!(e.origin&&-1!==r.indexOf(e.origin.path)||e.video&&a&&a.path===e.video.path)}}),this.callbacks.add(s)}else this.callbacks.add(s)}},{key:"notifyTaskComplete",value:function(e,t){"photo"===e.type&&"success"==e.status?this.invokeCallback(e,t,"onPhotoUploadSuccess",this.notifyRetBean(e)):"photo"===e.type&&"fail"===e.status?this.invokeCallback(e,t,"onPhotoUploadFail",this.notifyRetBean(e)):"video"===e.type&&"success"===e.status?this.invokeCallback(e,t,"onVideoUploadSuccess",this.notifyRetBean(e)):"video"===e.type&&"fail"===e.status&&this.invokeCallback(e,t,"onVideoUploadFail",this.notifyRetBean(e))}},{key:"unregister",value:function(e){this.callbacks.delete(e)}},{key:"report",value:function(){this.metricRecord.forEach((function(e,t){d("upload pipline metric",t,e)}))}},{key:"release",value:function(){this.report(),this.cancelAll(),this.photoTask=new Map,this.videoTask=new Map,this.callbacks=new Set,this.metricRecord=new Map}},{key:"compressImage",value:function(e,o){var i=o||{},a=i.enable,s=i.quality,r=i.fileSizeThreshold,n=i.maxSideLength;return new Promise((function(i){if(a&&e.size>r){var c;(e.width>n||e.height>n)&&(c=e.width>e.height?{compressedWidth:n}:{compressedHeight:n});var u={src:e.path,quality:s||80,success:function(t){d("compress succ",t),i({width:c?0:e.width,height:c?0:e.height,path:t.tempFilePath})},fail:function(o){d("compress error",o),i(t({},e))}};Object.assign(u,c),wx.compressImage(u)}else d("need not compress, img size:"+e.size,o),i(t({},e))}))}},{key:"updateImageSize",value:function(e){var t=new Promise((function(t){e.width&&e.height&&e.width>0&&e.height>0?t({width:e.width,height:e.height}):wx.getImageInfo({src:e.path,success:function(e){t({width:e.width,height:e.height})},fail:function(){t({width:e.width,height:e.height})}})})),o=new Promise((function(t){e.size&&e.size>0?t(e.size):wx.getFileSystemManager().getFileInfo({filePath:e.path,success:function(o){t(o.size),d("updateSize complete",e.path)},fail:function(o){u("UpdateImgSizeError",o),t(e.size)}})}));return new Promise((function(i){Promise.all([t,o]).then((function(t){e.width=t[0].width,e.height=t[0].height,e.size=t[1],i(e)}))}))}},{key:"isRelease",value:function(){return!this.env||-1===["dev","beta","test"].indexOf(this.env)}},{key:"venusHost",value:function(){return this.isRelease()?"pic.meituan.com":"extrauploader.inf.test.sankuai.com"}},{key:"prepare",value:function(){var e=this;d("prepare signature"),this.tentSignature("prepare_signature_".concat(s()))((function(t){d("prepare signature complete",t),e.tengSignatureCache=t}))}},{key:"fireSignature",value:function(){this.tengSignatureCache=void 0}},{key:"tentSignature",value:function(e){var t=this;return function(o){var i=Date.now(),a=t.tengSignatureCache;if(a)return d("tentSignature hit cache"),t.recordMetric({taskId:e},"tent_signature_hit_cache",Date.now()-i),t.fireSignature(),void o(a);getApp().bridge.request({url:"".concat(getApp().getConfig().MAPI_DOMAIN,"/mapi/uservideo/getvideouploadsignature.bin"),data:{timestamp:Date.now()}}).then((function(a){t.recordMetric({taskId:e},"tent_signature",Date.now()-i),a&&a.data&&a.data.signature?(n({name:g,value:Date.now()-i,tags:{status:"success",code:200}}),d("fetch tent signature compelte",a.data.signature),o(a.data.signature)):(d("fetch tent signature fail",a),u("FetchTentSignatureFail",a),a||(a={statusCode:3000001}),a.data||(a.data={}),n({name:g,value:Date.now()-i,tags:{status:"fail",code:a.statusCode,msg:a.data.title||a.data.content||a.data.message,rawError:JSON.stringify(a)}}),o())})).catch((function(a){u("FetchTentSignatureError",a),d("request signature error",a),n({name:g,value:Date.now()-i,tags:{status:"error",code:2000001,rawError:JSON.stringify(a)}}),t.recordMetric({taskId:e},"tent_signature_catch",Date.now()-i),o()}))}}},{key:"isFunction",value:function(e){return e&&"function"==typeof e}},{key:"userToken",value:function(){return getApp().bridge.getWxUser().token}},{key:"invokeCallback",value:function(e,t,o,i){if((!this.isFunction(t.needFilter)||!t.needFilter(e))&&this.isFunction(t["".concat(o)]))try{t["".concat(o)](i)}catch(e){u("MediaPipelineCallbackError",{method:o,error:e})}}},{key:"notifyRetBean",value:function(e){var t=e.status,o=e.type;if("photo"===o){if("success"===t)return{path:e.origin.path,url:e.origin.url||e.compressed.url,width:e.compressed.width||e.origin.width,height:e.compressed.height||e.origin.height,size:e.compressed.size||e.origin.size};if("progress"===t)return{path:e.origin.path,progress:e.progress};if("fail"===t)return{path:e.origin.path}}else if("video"===o){if("success"===t)return{status:200,video:e.video};if("progress"===t)return{path:e.video.path,progress:e.progress};if("fail"===t)return{status:400,video:e.video}}}},{key:"notifyAllCallback",value:function(e,t){var o=this,i=this.notifyRetBean(e);this.callbacks.forEach((function(a){o.invokeCallback(e,a,t,i)}))}},{key:"onPhotoUploadProgress",value:function(e){var t=e.taskId,o=e.progress,i=this.photoTask.get(t);i&&(i.status="progress",i.progress=o,this.notifyAllCallback(i,"onPhotoUploadProgress"))}},{key:"onPhotoUploadSuccess",value:function(e){var t=e.taskId,o=this.photoTask.get(t);o&&(o.status="success",this.completeTasks.set(o.path,o),this.notifyAllCallback(o,"onPhotoUploadSuccess"))}},{key:"onPhotoUploadFail",value:function(e){var t=e.taskId,o=this.photoTask.get(t);o&&(o.status="fail",this.completeTasks.set(o.origin.path,o),this.notifyAllCallback(o,"onPhotoUploadFail"))}},{key:"onVideoUploadProgress",value:function(e){var t=e.taskId,o=e.progress,i=this.videoTask.get(t);i&&(i.status="progress",i.progress=o,this.notifyAllCallback(i,"onVideoUploadProgress"))}},{key:"onVideoUploadSuccess",value:function(e){var t=e.taskId,o=(e.path,e.url),i=this.videoTask.get(t);i&&(i.video.url=o,this.notifyAllCallback(i,"onVideoUploadSuccess"))}},{key:"onVideoUploadFail",value:function(e){var t=e.taskId,o=this.videoTask.get(t);o&&this.notifyAllCallback(o,"onVideoUploadFail")}},{key:"onVideoCoverUploadProgress",value:function(e){var t=e.taskId,o=e.progress,i=this.videoTask.get(t);i&&(i.video.cover.progress=o,i.status="progress",this.notifyAllCallback(i,"onVideoCoverUploadProgress"))}},{key:"onVideoCoverUploadSuccess",value:function(e){var t=e.taskId,o=e.url,i=this.videoTask.get(t);i&&(i.video.cover.url=o,this.notifyAllCallback(i,"onVideoCoverUploadSuccess"))}},{key:"onVideoCoverUploadFail",value:function(e){var t=e.taskId,o=this.videoTask.get(t);o&&this.notifyAllCallback(o,"onVideoCoverUploadFail")}},{key:"onVideoUploadComplete",value:function(e){var t=e.taskId,o=e.status,i=this.videoTask.get(t);i&&(i.status=200===o?"success":"fail",i.video&&i.video.path&&this.completeTasks.set(i.video.path,i),this.notifyAllCallback(i,"onVideoUploadComplete"))}},{key:"cancelById",value:function(e){this.photoTask[e]?(this.photoTask[e].uploader&&this.photoTask[e].uploader.cancel(),this.photoTask.delete(e)):this.videoTask[e]&&(this.videoTask[e].uploader&&this.videoTask[e].uploader.abort(),this.videoTask.delete(e))}},{key:"cancelByPath",value:function(e){var t=this;this.photoTask.forEach((function(o){o.origin.path===e&&t.cancelById(o.taskId)})),this.videoTask.forEach((function(o){o.video.path===e&&t.cancelById(o.taskId)}))}},{key:"cancelAll",value:function(){var e=this;this.photoTask.forEach((function(t){t&&t.uploader&&e.isFunction(t.uploader.abort)&&t.uploader.abort()})),this.photoTask.clear(),this.videoTask.forEach((function(t){t&&t.uploader&&e.isFunction(t.uploader.cancel)&&t.uploader.calcel()})),this.videoTask.clear()}},{key:"recordMetric",value:function(e,o,i,a){this.metricRecord.has(e.taskId)||this.metricRecord.set(e.taskId,[]);var s=this.metricRecord.get(e.taskId);if(s.push(t(t({},a),{},{name:o,cost:i,now:Date.now()})),a&&-1!==["success","fail"].indexOf(a.status)&&a.reportKey){var r=t({},a);s.forEach((function(e){r[e.name]=e.cost})),"photo"===e.type?Object.assign(r,{width:e.origin.width,height:e.origin.height,size:e.origin.size,compressedWidth:e.compressed.width,compressedHeight:e.compressed.height,compressdSize:e.compressed.size,compressed:e.compressed.path!==e.origin.path,enableCompress:this.config.enable}):Object.assign(r,{width:e.video.width,height:e.video.height,size:e.video.size,duration:e.video.duration}),n({name:a.reportKey,value:i,tags:t({},r)})}}},{key:"submitTask",value:function(e,o){var i=this,a=this.fetchConfig();if((e||[]).map((function(e){return{taskId:s(),origin:e,type:"photo",status:"init",compressed:void 0}})).forEach((function(e){var o=Date.now(),s=Date.now();i.photoTask.set(e.taskId,e),d("start upload photo",e.origin),i.updateImageSize(e.origin).then((function(o){return i.recordMetric(e,"updateImageSize_origin",Date.now()-s,t({},o)),s=Date.now(),e.origin=o,i.compressImage(o,a)})).then((function(e){return new Promise((function(t){t(e)}))})).then((function(o){return i.recordMetric(e,"compressImage",Date.now()-s,t({},o)),s=Date.now(),e.compressed=o,i.updateImageSize(o)})).then((function(o){return d("compressed",e),i.recordMetric(e,"updateImageSize_compressed",Date.now()-s,t({},o)),s=Date.now(),e.compressed=o,i.uploadPhoto(o,e.taskId)})).then((function(a){d("upload photo complete",a),i.recordMetric(e,"upload_to_cloud",Date.now()-s,t({},a)),i.recordMetric(e,"total",Date.now()-o,{status:"success",reportKey:h})})).catch((function(t){u("UploadPhotoFailV2",t),d("upload photo v2 fail",t);var a=t.type,s=t.code,r=t.msg;i.recordMetric(e,"total",Date.now()-o,{status:"fail",errorType:a,errorCode:s,errorMsg:r,reportKey:h})}))})),o){var r={taskId:s(),video:o,type:"video",status:"init"},n=Date.now();this.videoTask.set(r.taskId,r),this.uploadVideo(o,r.taskId).then((function(e){d("upload video success",e),i.recordMetric(r,"total",Date.now()-n,{status:"success",reportKey:p})})).catch((function(e){var t=e.type,o=e.code,a=e.msg;u("UploadVideoFail",e),d("upload video fail",e),i.recordMetric(r,"total",Date.now()-n,{status:"fail",errorType:t,errorCode:o,errorMsg:a,reportKey:p})}))}}},{key:"uploadVideo",value:function(e,t){var o=this,i=this,s=Date.now();return new Promise((function(r,n){if(i.videoTask.get(t)){var c=a.start({mediaFile:{tempFilePath:e.path},getSignature:o.tentSignature(t),progressInterval:100,coverFile:{tempFilePaths:[e.cover.path]},progress:function(e){var o=e.type,a=e.percent;e.loaded,e.total,e.speed;"cover"===o?i.onVideoCoverUploadProgress({taskId:t,progress:a}):"video"===o&&i.onVideoUploadProgress({taskId:t,progress:a})},finish:function(o){var a=o.fileId,s=(o.videoName,o.videoUrl),n=o.coverUrl;e.fileId=a,e.url=s,e.cover&&(e.cover.url=n),i.onVideoUploadComplete({taskId:t,status:200}),r(e)},error:function(o){d("upload video raw error",o);var a=(o||{}).data||{},s=a.code,r=void 0===s?-1:s,c=a.message,u=void 0===c?"unknown error":c;i.onVideoUploadComplete({taskId:t,status:400}),n({taskId:t,videoInfo:e,code:r,msg:u,type:"tent sdk"})},success:function(o){var a=o.type,r=o.Location;"cover"===a?(i.recordMetric({taskId:t},"upload_video_cover",Date.now()-s,{}),i.onVideoCoverUploadSuccess({taskId:t,path:e.cover.path,url:r})):"video"===a&&(i.recordMetric({taskId:t},"upload_video",Date.now()-s,{}),i.onVideoUploadSuccess({taskId:t,path:e.path,url:r}))}});i.videoTask.get(t).uploader=c}else n({code:-10000001,type:"ugc_inner",msg:"reject task"})}))}},{key:"uploadPhoto",value:function(e,o){var i=this;return new Promise((function(a,s){if(i.photoTask.get(o)){var r=wx.uploadFile({url:"https://".concat(i.venusHost(),"/extrastorage/new/wxfood?isHttps=true"),filePath:e.path,name:"file",header:{"client-id":"wxfood",token:i.userToken()},success:function(r){if(r&&200===r.statusCode){var n=JSON.parse(r.data),c=n.success,d=n.data,u=n.error;c&&d?(e.url=d.originalLink,a(t({},d)),i.onPhotoUploadSuccess({taskId:o})):(s({type:"business",code:(u||{}).code||999,msg:"backend error"}),i.onPhotoUploadFail({taskId:o}))}else s({type:"business",code:(r||{}).statusCode||500,msg:"network error"}),i.onPhotoUploadFail({taskId:o})},fail:function(e){var t=e||{},a=t.errno,r=t.errMsg;s({type:"system",code:1e4+a,msg:r,rawError:JSON.stringify(e)}),i.onPhotoUploadFail({taskId:o})}});i.photoTask.get(o).uploader=r;var n=function(e){i.onPhotoUploadProgress(t(t({},e),{},{taskId:o}))};i.photoTask.get(o).wxOnProgressCallback=n,r.onProgressUpdate(n)}else s({type:"invalid task",code:1e4,msg:"photo task cancel"})}))}}]),e}();module.exports={MediaUploadPipline:function(){return e||(e=new f)}}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/metric_reporter.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../@babel/runtime/helpers/typeof"),e=require("../../../@babel/runtime/helpers/classCallCheck"),a=require("../../../@babel/runtime/helpers/createClass"),i=require("../../../induction/wxmp/@dp/owl-wxapp/es6/util/util").requestQueue,r=function(){function r(t){e(this,r),this.cfgManager=t,this.data={},this.cacheCount=0}return a(r,[{key:"setMetric",value:function(e,a){var i=this,r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};try{if(!e||"string"!=typeof e||"number"!=typeof a||"object"!=t(r))return;var c=this.cfgManager.get("metric")||{},n="dp-wxapp-review-new";this.data[n]||(this.data[n]=[]),this.data[n].push({key:e,vs:[a],tvs:r}),this.cacheCount++,this.timeout&&(clearTimeout(this.timeout),this.timeout=null),this.cacheCount>=(c.trigger||15)?this.report():this.timeout=setTimeout((function(){i.report()}),c.delay||1500)}catch(t){}}},{key:"report",value:function(){var t=this;try{if(!this.data||0==this.cacheCount)return;var e=Object.keys(this.data),a=this.cfgManager.getApiPath("metric",2).replace("v=1","v=2");e.forEach((function(e){var r=[].concat(t.data[e]),c=e===t.cfgManager.config.project?"":"&dump=".concat(e);i({url:a+c,method:"POST",header:{"Content-Type":"application/x-www-form-urlencoded"},data:"data="+encodeURIComponent(JSON.stringify(r))})})),this.data={},this.cacheCount=0}catch(t){}}}]),r}();module.exports=r; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/must_dependency/ENUM/system_event.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={ON_APP_LAUNCH:1e4,ON_APP_SHOW:10001,ON_APP_HIDE:10002,ON_APP_ERROR:10003,ON_PAGE_DATA_PREPARING:20011,ON_PAGE_UNLOADING:20012,ON_PAGE_UNLOADED:20013,ON_PAGE_LOADING:20014,ON_PAGE_LOADED:20015,ON_PAGE_READY:20016,ON_PAGE_SHOW:20017,ON_PAGE_HIDE:20018,ENTER_TICK:21007,APPLY_A_HTTP_REQUEST:30001,ON_HTTP_REQUEST_PREPARING:30002,ON_HTTP_REQUEST_PREPARED:30003,ON_HTTP_REQUEST_RESPONSE_COMPLETE:30004,ON_HTTP_REQUEST_RESPONSE_SUCC:30005,ON_HTTP_REQUEST_RESPONSE_FAIL:30006,ON_HTTP_REQUEST_START:30007,ON_HTTP_REQUEST_RESPONSE:30008,ON_WEBSOCKET_READY:31002,ON_WEBSOCKET_ERROR:31003,ON_WEBSOCKET_CLOSE:31004,ON_WEBSOCKET_MESSAGE:31005,ON_WEBSOCKET_HEARTBEAT:31006,ON_WEBSOCKET_DECODE_ERROR:31007,ON_WEBSOCKET_REQUEST_MATCH_ERROR:31008,ON_WEBSOCKET_SEND:31009,ON_WEBSOCKET_MESSAGE_DECODED:31010,ON_WEBSOCKET_REQUEST_PREPARING:31100,ON_WEBSOCKET_REQUEST_PREPARED:31101,ON_WEBSOCKET_REQUEST_RESPONSE_COMPLETE:31102,ON_WEBSOCKET_REQUEST_RESPONSE_SUCC:31103,ON_WEBSOCKET_REQUEST_RESPONSE_FAIL:31104,ON_WEBSOCKET_REQUEST_START:31105,ON_WEBSOCKET_PUSH_RECEIVED:31106,ON_WEBSOCKET_HANDSHAKE_ERROR:31107,ON_SHARE_START:32001,ON_SHARE_PREPARING:32002,ON_SHARE_PREPARED:32003,ON_SHARE_SUCCESS:32004,ON_SHARE_FAIL:32005,ON_SHARE_CANCEL:32006,APPLY_SHOW_TOAST:33001,ON_SHOW_TOAST_PREPARING:33002,ON_SHOW_TOAST_PREPARED:33003,APPLY_SHOW_ALERT:33101,ON_SHOW_ALERT_PREPARING:33102,ON_SHOW_ALERT_PREPARED:33103,APPLY_SHOW_NOTIFICATION:33201,ON_SHOW_NOTIFICATION_PREPARING:33202,ON_SHOW_NOTIFICATION_PREPARED:33203,ON_NAVIGATION_BEFORE_LEAVE:34001,ON_NAVIGATION_URL_PREPARING:34002,ON_NAVIGATION_URL_PREPARED:34003,APPLY_LOG_A_STATISTIC:35001,APPLY_LOG_A_BEHAVIOR:36001,ON_LOG_BEHAVIOR_PREPARING:36002,ON_LOG_BEHAVIOR_END:36003,ON_MODULE_CLICK:37001,ON_MODULE_VIEW:37002,ON_MODULE_EDIT:37003,APPLY_REQUIRE_ACCESS_TOKEN:38001,ON_PAGE_PULL_DOWN_REFRESH_START:40033,ON_PAGE_PULL_DOWN_REFRESH_END:40034,ON_PAGE_SCROLL_V:40044,ON_PAGE_SCROLL_H:40045,ON_SWAP_DATA_UPDATING:43001,ON_SWAP_DATA_UPDATED:43002,ON_ST_CREATE:44001,ON_ST_DISPOSE:44002,ON_INACTIVE_PAGE_DATA_UPDATING:45001,ON_INACTIVE_PAGE_DATA_UPDATED:45002,ON_INACTIVE_PAGE_DATA_FLUSHING:45003,ON_INACTIVE_PAGE_DATA_FLUSHED:45004,ON_NODE_SSR_HTML_PREPARING:51001,ON_NODE_SSR_HTML_PREPARED:51002}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/must_dependency/swap_data.js/app_env.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../@babel/runtime/helpers/createClass"),i=function(){function i(){e(this,i),this.dict={}}return t(i,[{key:"dispose",value:function(){this.dict=null}},{key:"notify",value:function(e,t,i){if(e){var r=this.dict[e];if(r)for(var n=0;n<r.length;){var l=r[n];l&&(l.func(e,t,i,r[n].refer),l===r[n]&&n++)}}}},{key:"register",value:function(e,t,i){e&&(this.dict[e]||(this.dict[e]=[]),this.dict[e].push({func:t,refer:i}))}},{key:"unregister",value:function(e,t,i){if(e){var r=this.dict[e];if(r)for(var n=r.length,l=0;l<n;l++)if(r[l].func===t&&r[l].refer===i)return r.splice(l,1),void(0===r.length&&delete this.dict[e])}}}]),i}(),r=function(){function r(t){e(this,r),this.appName=t,this.callbackMgr=new i}return t(r,[{key:"notify",value:function(e,t,i){return this.callbackMgr.notify(e,t,i)}},{key:"register",value:function(e,t,i){return this.callbackMgr.register(e,t,i)}},{key:"unregister",value:function(e,t,i){return this.callbackMgr.unregister(e,t,i)}},{key:"dispose",value:function(){this.callbackMgr&&(this.callbackMgr.dispose(),this.callbackMgr=null),this.appName=null}}]),r}();r.CallbackMgr=i,module.exports=r; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/must_dependency/swap_data.js/swap_data.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../../../@babel/runtime/helpers/createClass"),a=function(){function a(t,i){e(this,a),this.name=i,this.env=t}return t(a,[{key:"dataUpdate",value:function(e,t){var a="$"+e,i={swapData:this,field:e,oldData:this[a],newData:t,name:this.name};this.env.notify(43001,i),this[a]=i.newData,this.env.notify(43002,i)}}]),a}();module.exports=a; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/ugc_reporter.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t,r=require("../../../@babel/runtime/helpers/objectSpread2");module.exports={reportUgcMetric:function(g){var p=getApp().bridge.getWxUser(),i=getApp().bridge.getIdSync().openIdPlt;Object.assign(g.tags,r(r({},{openId:p.openId,openIdPlt:i,userId:p.userId,unionId:p.unionId}),{},{appVersion:getApp().getConfig().APP_VERSION,appName:getApp().getConfig().APP_NAME})),Object.keys(g.tags).forEach((function(e){"string"!=typeof g.tags[e]&&(g.tags[e]=JSON.stringify(g.tags[e]))})),e||(e=getApp().bridge.ugcSetMetric?getApp().bridge.ugcSetMetric:function(e,r,g){t||(t=new(require("./metric_reporter"))(getApp().induction.OWL.cfgManager)),t.setMetric(e,r,g)}),e(g.name,g.value,g.tags)}}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/utils/base_info.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={contentType:function(){return Boolean(getApp().getConfig().IS_NOT_SUBPACKAGE)?21:22}}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/utils/uuid.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={uuid:function(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(x){var r=16*Math.random()|0;return("x"==x?r:3&r|8).toString(16)}))}}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/utils/view_util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=NaN;module.exports={rpxToPx:function(n){return isNaN(t)&&(t=wx.getSystemInfoSync().windowWidth),n*t/750},pxToRpx:function(n){return isNaN(t)&&(t=wx.getSystemInfoSync().windowWidth),n/t*750}}; 
 			}); 
		define("packages/dp-wxapp-review/dp-wxapp-review/vod-wx-sdk-v2.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/classCallCheck"),n=require("../../../@babel/runtime/helpers/createClass"),r=require("../../../@babel/runtime/helpers/typeof");!function(e,t){for(var n in t)e[n]=t[n]}(exports,function(e){var t={};function n(r){if(t[r])return t[r].exports;var o=t[r]={i:r,l:!1,exports:{}};return e[r].call(o.exports,o,o.exports,n),o.l=!0,o.exports}return n.m=e,n.c=t,n.d=function(e,t,r){n.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:r})},n.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},n.t=function(e,t){if(1&t&&(e=n(e)),8&t)return e;if(4&t&&"object"===r(e)&&e&&e.__esModule)return e;var o=Object.create(null);if(n.r(o),Object.defineProperty(o,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var i in e)n.d(o,i,function(t){return e[t]}.bind(null,i));return o},n.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return n.d(t,"a",t),t},n.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},n.p="",n(n.s=0)}([function(r,o,i){var a=i(1),s=i(2),c=i(3).UploaderEvent,u=function(){function r(e){t(this,r);var n;if("object"!==s.getType(e))throw new Error("opts must be a object");if(this.retryCommitNum=2,this.retryApplyNum=3,!(n=e.mediaFile?e.mediaFile:e.videoFile))throw new Error("need `mediaFile` param");e.mediaName?this.fileName=e.mediaName:this.fileName=e.fileName;var o=e.coverFile;if(this.videoFileMessage=s.getFileMessage(n,this.fileName),o&&(o.tempFilePath=o.tempFilePaths[0],this.coverFileMessage=s.getFileMessage(o,this.fileName)),this.getSignature=e.getSignature,this.success=e.success,this.error=e.error,this.progress=e.progress,this.finish=e.finish,!this.getSignature)throw new Error("need `getSignature` param");if(!(s.isFunction(this.getSignature)&&s.isFunction(this.success)&&s.isFunction(this.error)&&s.isFunction(this.progress)&&s.isFunction(this.finish)))throw new Error("getSignature, success, error, progress, finish must be a Function.")}return n(r,[{key:"start",value:function(){var e=this;e.applyUpload((function(t){e.uploadFile(t,(function(){e.commitUpload()}))}))}},{key:"applyUpload",value:function(e){var t=this;t.getSignature((function(n){t.signature=n;var r={signature:n,videoName:t.videoFileMessage.name,videoType:t.videoFileMessage.type,videoSize:t.videoFileMessage.size};t.coverFileMessage&&(r.coverName=t.coverFileMessage.name,r.coverType=t.coverFileMessage.type,r.coverSize=t.coverFileMessage.size),wx.request({method:"POST",url:"https://vod2.qcloud.com/v3/index.php?Action=ApplyUploadUGC",data:r,dataType:"json",success:function(n){0===n.data.code?(t.vodSessionKey=n.data.data.vodSessionKey,e(n)):t.retryApplyNum>0?(t.retryApplyNum-=1,t.applyUpload(e)):s.isFunction(t.error)&&t.error(n)},fail:function(e){s.isFunction(t.error)&&t.error(e)}})}))}},{key:"uploadFile",value:function(t,n){var r=this,o=t.data.data,i=new a({getAuthorization:function(e,t){t({TmpSecretId:o.tempCertificate.secretId,TmpSecretKey:o.tempCertificate.secretKey,XCosSecurityToken:o.tempCertificate.token,ExpiredTime:o.tempCertificate.expiredTime})}}),u={bucket:"".concat(o.storageBucket,"-").concat(o.storageAppId),region:o.storageRegionV5},l=[];if(this.videoFileMessage){var d=e(e({},u),{},{filePath:this.videoFileMessage.tempFilePath,key:o.video.storagePath,type:"video",onProgress:function(e){r.emit(c.video_progress,e),r.emit(c.media_progress,e)}});l.push(d)}if(this.coverFileMessage){var f=e(e({},u),{},{filePath:this.coverFileMessage.tempFilePath,key:o.cover.storagePath,type:"cover"});l.push(f)}var h=l.map((function(t){return new Promise((function(n,o){i.postObject({Bucket:t.bucket,Region:t.region,Key:t.key,FilePath:t.filePath,onProgress:function(n){s.isFunction(r.progress)&&r.progress(e(e({},n),{},{type:t.type}))}},(function(i,a){if(i)return s.isFunction(r.error)&&r.error(e(e({},i),{},{type:t.type})),void o();s.isFunction(r.success)&&r.success(e(e({},a),{},{type:t.type})),n()}))}))}));Promise.all(h).then((function(){n()}))}},{key:"commitUpload",value:function(){var e=this,t={signature:this.signature,vodSessionKey:this.vodSessionKey};wx.request({method:"POST",url:"https://vod2.qcloud.com/v3/index.php?Action=CommitUploadUGC",data:t,dataType:"json",success:function(t){if(0===t.data.code){var n=t.data.data;s.isFunction(e.finish)&&e.finish({fileId:n.fileId,videoName:e.videoFileMessage.name,videoUrl:n.video&&n.video.url,coverUrl:n.cover&&n.cover.url})}else e.retryCommitNum>0?(e.retryCommitNum-=1,e.commitUpload()):s.isFunction(e.error)&&e.error(t)},fail:function(t){s.isFunction(e.error)&&e.error(t)}})}}]),r}();r.exports={start:function(e){new u(e).start()}}},function(e,t,n){e.exports=function(e){function t(r){if(n[r])return n[r].exports;var o=n[r]={i:r,l:!1,exports:{}};return e[r].call(o.exports,o,o.exports,t),o.l=!0,o.exports}var n={};return t.m=e,t.c=n,t.i=function(e){return e},t.d=function(e,n,r){t.o(e,n)||Object.defineProperty(e,n,{configurable:!1,enumerable:!0,get:r})},t.n=function(e){var n=e&&e.__esModule?function(){return e.default}:function(){return e};return t.d(n,"a",n),n},t.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},t.p="E:\\tx\\manageconsole_vod_qcloud_proj\\branches\\wx_web_sdk\\module\\statics\\source\\wx_sdk\\cos-wx-sdk-v5-master\\demo\\lib",t(t.s=4)}([function(e,t,n){(function(t){function o(e){return encodeURIComponent(e).replace(/!/g,"%21").replace(/'/g,"%27").replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/\*/g,"%2A")}function i(e){return u(e,(function(e){return"object"==r(e)?i(e):e}))}function a(e,t){return c(t,(function(n,r){e[r]=t[r]})),e}function s(e){return e instanceof Array}function c(e,t){for(var n in e)e.hasOwnProperty(n)&&t(e[n],n)}function u(e,t){var n=s(e)?[]:{};for(var r in e)e.hasOwnProperty(r)&&(n[r]=t(e[r],r));return n}var l=n(8),d=n(6),f=n(10),h=n(7),p=n(5),g=(p.atob,p.btoa),m=function(e){var t={};for(var n in e)void 0!==e[n]&&null!==e[n]&&(t[n]=e[n]);return t},y={apiWrapper:function(e,t){return function(n,o){"function"==typeof n&&(o=n,n={});var i=(n=a({},n)).Headers||{};n&&"object"==r(n)&&(function(){for(var e in n)n.hasOwnProperty(e)&&e.indexOf("x-cos-")>-1&&(i[e]=n[e])}(),i["x-cos-mfa"]=n.MFA,i["Content-MD5"]=n.ContentMD5,i["Content-Length"]=n.ContentLength,i["Content-Type"]=n.ContentType,i.Expect=n.Expect,i.Expires=n.Expires,i["Cache-Control"]=n.CacheControl,i["Content-Disposition"]=n.ContentDisposition,i["Content-Encoding"]=n.ContentEncoding,i.Range=n.Range,i["If-Modified-Since"]=n.IfModifiedSince,i["If-Unmodified-Since"]=n.IfUnmodifiedSince,i["If-Match"]=n.IfMatch,i["If-None-Match"]=n.IfNoneMatch,i["x-cos-copy-source"]=n.CopySource,i["x-cos-copy-source-Range"]=n.CopySourceRange,i["x-cos-metadata-directive"]=n.MetadataDirective,i["x-cos-copy-source-If-Modified-Since"]=n.CopySourceIfModifiedSince,i["x-cos-copy-source-If-Unmodified-Since"]=n.CopySourceIfUnmodifiedSince,i["x-cos-copy-source-If-Match"]=n.CopySourceIfMatch,i["x-cos-copy-source-If-None-Match"]=n.CopySourceIfNoneMatch,i["x-cos-server-side-encryption"]=n.ServerSideEncryption,i["x-cos-acl"]=n.ACL,i["x-cos-grant-read"]=n.GrantRead,i["x-cos-grant-write"]=n.GrantWrite,i["x-cos-grant-full-control"]=n.GrantFullControl,i["x-cos-grant-read-acp"]=n.GrantReadAcp,i["x-cos-grant-write-acp"]=n.GrantWriteAcp,i["x-cos-storage-class"]=n.StorageClass,n.Headers=m(i));var s=function(e){return e&&e.headers&&(e.headers["x-cos-version-id"]&&(e.VersionId=e.headers["x-cos-version-id"]),e.headers["x-cos-delete-marker"]&&(e.DeleteMarker=e.headers["x-cos-delete-marker"])),e},c=function(e,t){o&&o(s(e),s(t))};if("getService"!==e&&"abortUploadTask"!==e){if(!function(e,t){var n=t.Bucket,r=t.Region,o=t.Key;return e.indexOf("Bucket")>-1||"deleteMultipleObject"===e||"multipartList"===e||"listObjectVersions"===e?n&&r:!(e.indexOf("Object")>-1||e.indexOf("multipart")>-1||"sliceUploadFile"===e||"abortUploadTask"===e)||n&&r&&o}(e,n))return void c({error:"lack of required params"});if(n.Region&&-1===n.Region.indexOf("-")&&"yfb"!==n.Region)return void c({error:"Region format error, find help here: https://cloud.tencent.com/document/product/436/6224"});if(n.Region&&n.Region.indexOf("cos.")>-1)return void c({error:'Region should not be start with "cos."'});if(n.Bucket){if(!/^(.+)-(\d+)$/.test(n.Bucket))if(n.AppId)n.Bucket=n.Bucket+"-"+n.AppId;else{if(!this.options.AppId)return void c({error:'Bucket should format as "test-1250000000".'});n.Bucket=n.Bucket+"-"+this.options.AppId}n.AppId&&(console.warn('warning: AppId has been deprecated, Please put it at the end of parameter Bucket(E.g Bucket:"test-1250000000" ).'),delete n.AppId)}n.Key&&"/"===n.Key.substr(0,1)&&(n.Key=n.Key.substr(1))}var u=t.call(this,n,c);if("getAuth"===e||"getObjectUrl"===e)return u}},getAuth:function(e){var t=(e=e||{}).SecretId,n=e.SecretKey,r=(e.method||e.Method||"get").toLowerCase(),a=e.pathname||e.Key||"/",s=i(e.Query||e.params||{}),c=i(e.Headers||e.headers||{});if(0!==a.indexOf("/")&&(a="/"+a),!t)return console.error("lack of param SecretId");if(!n)return console.error("lack of param SecretKey");var u=function(e){var t=[];for(var n in e)e.hasOwnProperty(n)&&t.push(n);return t.sort()},l=function(e){var t,n,r,i=[],a=u(e);for(t=0;t<a.length;t++)r=void 0===e[n=a[t]]||null===e[n]?"":""+e[n],n=o(n=n.toLowerCase()),r=o(r)||"",i.push(n+"="+r);return i.join("&")},f=parseInt((new Date).getTime()/1e3)-1,h=f,p=e.Expires||e.expires,g=t,m=f+";"+(h+=void 0===p?900:1*p||0),y=f+";"+h,v=u(c).join(";").toLowerCase(),C=u(s).join(";").toLowerCase(),x=d.HmacSHA1(y,n).toString(),b=[r,a,l(s),l(c),""].join("\n"),A=["sha1",m,d.SHA1(b).toString(),""].join("\n");return["q-sign-algorithm=sha1","q-ak="+g,"q-sign-time="+m,"q-key-time="+y,"q-header-list="+v,"q-url-param-list="+C,"q-signature="+d.HmacSHA1(A,x).toString()].join("&")},xml2json:f,json2xml:h,md5:l,clearKey:m,getFileMd5:function(e,t){!function(e,t){var n,r=new FileReader;FileReader.prototype.readAsBinaryString?(n=FileReader.prototype.readAsBinaryString,r.onload=function(){t(this.result)}):FileReader.prototype.readAsArrayBuffer?n=function(e){var n="",r=new FileReader;r.onload=function(e){for(var o=new Uint8Array(r.result),i=o.byteLength,a=0;a<i;a++)n+=String.fromCharCode(o[a]);t(n)},r.readAsArrayBuffer(e)}:console.error("FileReader not support readAsBinaryString"),n.call(r,e)}(e,(function(e){var n=l(e);t(null,n)}))},binaryBase64:function(e){var t,n,r,o="";for(t=0,n=e.length/2;t<n;t++)r=parseInt(e[2*t]+e[2*t+1],16),o+=String.fromCharCode(r);return g(o)},extend:a,isArray:s,isInArray:function(e,t){for(var n=!1,r=0;r<e.length;r++)if(t===e[r]){n=!0;break}return n},each:c,map:u,filter:function(e,t){var n=s(e),r=n?[]:{};for(var o in e)e.hasOwnProperty(o)&&t(e[o],o)&&(n?r.push(e[o]):r[o]=e[o]);return r},clone:i,uuid:function(){var e=function(){return(65536*(1+Math.random())|0).toString(16).substring(1)};return e()+e()+"-"+e()+"-"+e()+"-"+e()+"-"+e()+e()+e()},throttleOnProgress:function(e,t){function n(){if(o=0,t&&"function"==typeof t){r=Date.now();var n,i=Math.max(0,Math.round((s-a)/((r-c)/1e3)*100)/100);n=0===s&&0===e?1:Math.round(s/e*100)/100||0,c=r,a=s;try{t({loaded:s,total:e,speed:i,percent:n})}catch(e){}}}var r,o,i=this,a=0,s=0,c=Date.now();return function(t,r){if(t&&(s=t.loaded,e=t.total),r)clearTimeout(o),n();else{if(o)return;o=setTimeout(n,i.options.ProgressInterval)}}},isBrowser:!!t.document};e.exports=y}).call(t,n(11))},function(e,t){function n(e,t){for(var n in e)t[n]=e[n]}function o(e,t){function r(){}var o=e.prototype;if(Object.create){var i=Object.create(t.prototype);o.__proto__=i}o instanceof t||(r.prototype=t.prototype,n(o,r=new r),e.prototype=o=r),o.constructor!=e&&("function"!=typeof e&&console.error("unknow Class:"+e),o.constructor=e)}function i(e,t){if(t instanceof Error)var n=t;else n=this,Error.call(this,ee[e]),this.message=ee[e],Error.captureStackTrace&&Error.captureStackTrace(this,i);return n.code=e,t&&(this.message=this.message+": "+t),n}function a(){}function s(e,t){this._node=e,this._refresh=t,c(this)}function c(e){var t=e._node._inc||e._node.ownerDocument._inc;if(e._inc!=t){var r=e._refresh(e._node);U(e,"length",r.length),n(r,e),e._inc=t}}function u(){}function l(e,t){for(var n=e.length;n--;)if(e[n]===t)return n}function d(e,t,n,r){if(r?t[l(t,r)]=n:t[t.length++]=n,e){n.ownerElement=e;var o=e.ownerDocument;o&&(r&&v(o,e,r),function(e,t,n){e&&e._inc++,"http://www.w3.org/2000/xmlns/"==n.namespaceURI&&(t._nsMap[n.prefix?n.localName:""]=n.value)}(o,e,n))}}function f(e,t,n){var r=l(t,n);if(!(r>=0))throw i(ne,new Error(e.tagName+"@"+n));for(var o=t.length-1;r<o;)t[r]=t[++r];if(t.length=o,e){var a=e.ownerDocument;a&&(v(a,e,n),n.ownerElement=null)}}function h(e){if(this._features={},e)for(var t in e)this._features=e[t]}function p(){}function g(e){return("<"==e?"&lt;":">"==e&&"&gt;")||"&"==e&&"&amp;"||'"'==e&&"&quot;"||"&#"+e.charCodeAt()+";"}function m(e,t){if(t(e))return!0;if(e=e.firstChild)do{if(m(e,t))return!0}while(e=e.nextSibling)}function y(){}function v(e,t,n,r){e&&e._inc++,"http://www.w3.org/2000/xmlns/"==n.namespaceURI&&delete t._nsMap[n.prefix?n.localName:""]}function C(e,t,n){if(e&&e._inc){e._inc++;var r=t.childNodes;if(n)r[r.length++]=n;else{for(var o=t.firstChild,i=0;o;)r[i++]=o,o=o.nextSibling;r.length=i}}}function x(e,t){var n=t.previousSibling,r=t.nextSibling;return n?n.nextSibling=r:e.firstChild=r,r?r.previousSibling=n:e.lastChild=n,C(e.ownerDocument,e),t}function b(e,t,n){var r=t.parentNode;if(r&&r.removeChild(t),t.nodeType===Z){var o=t.firstChild;if(null==o)return t;var i=t.lastChild}else o=i=t;var a=n?n.previousSibling:e.lastChild;o.previousSibling=a,i.nextSibling=n,a?a.nextSibling=o:e.firstChild=o,null==n?e.lastChild=i:n.previousSibling=i;do{o.parentNode=e}while(o!==i&&(o=o.nextSibling));return C(e.ownerDocument||e,e),t.nodeType==Z&&(t.firstChild=t.lastChild=null),t}function A(){this._nsMap={}}function k(){}function _(){}function R(){}function w(){}function N(){}function S(){}function T(){}function E(){}function B(){}function D(){}function I(){}function O(){}function P(e,t){var n=[],r=9==this.nodeType?this.documentElement:this,o=r.prefix,i=r.namespaceURI;if(i&&null==o&&null==(o=r.lookupPrefix(i)))var a=[{namespace:i,prefix:null}];return F(this,n,e,t,a),n.join("")}function M(e,t,n){var r=e.prefix||"",o=e.namespaceURI;if(!r&&!o)return!1;if("xml"===r&&"http://www.w3.org/XML/1998/namespace"===o||"http://www.w3.org/2000/xmlns/"==o)return!1;for(var i=n.length;i--;){var a=n[i];if(a.prefix==r)return a.namespace!=o}return!0}function F(e,t,n,r,o){if(r){if(!(e=r(e)))return;if("string"==typeof e)return void t.push(e)}switch(e.nodeType){case K:o||(o=[]);var i=(o.length,e.attributes),a=i.length,s=e.firstChild,c=e.tagName;n=L===e.namespaceURI||n,t.push("<",c);for(var u=0;u<a;u++)"xmlns"==(l=i.item(u)).prefix?o.push({prefix:l.localName,namespace:l.value}):"xmlns"==l.nodeName&&o.push({prefix:"",namespace:l.value});for(u=0;u<a;u++){var l;if(M(l=i.item(u),0,o)){var d=l.prefix||"",f=l.namespaceURI,h=d?" xmlns:"+d:" xmlns";t.push(h,'="',f,'"'),o.push({prefix:d,namespace:f})}F(l,t,n,r,o)}if(M(e,0,o)&&(d=e.prefix||"",f=e.namespaceURI,h=d?" xmlns:"+d:" xmlns",t.push(h,'="',f,'"'),o.push({prefix:d,namespace:f})),s||n&&!/^(?:meta|link|img|br|hr|input)$/i.test(c)){if(t.push(">"),n&&/^script$/i.test(c))for(;s;)s.data?t.push(s.data):F(s,t,n,r,o),s=s.nextSibling;else for(;s;)F(s,t,n,r,o),s=s.nextSibling;t.push("</",c,">")}else t.push("/>");return;case $:case Z:for(s=e.firstChild;s;)F(s,t,n,r,o),s=s.nextSibling;return;case H:return t.push(" ",e.name,'="',e.value.replace(/[<&"]/g,g),'"');case q:return t.push(e.data.replace(/[<&]/g,g));case G:return t.push("<![CDATA[",e.data,"]]>");case W:return t.push("\x3c!--",e.data,"--\x3e");case Q:var p=e.publicId,m=e.systemId;if(t.push("<!DOCTYPE ",e.name),p)t.push(' PUBLIC "',p),m&&"."!=m&&t.push('" "',m),t.push('">');else if(m&&"."!=m)t.push(' SYSTEM "',m,'">');else{var y=e.internalSubset;y&&t.push(" [",y,"]"),t.push(">")}return;case X:return t.push("<?",e.target," ",e.data,"?>");case z:return t.push("&",e.nodeName,";");default:t.push("??",e.nodeName)}}function U(e,t,n){e[t]=n}var L="http://www.w3.org/1999/xhtml",j={},K=j.ELEMENT_NODE=1,H=j.ATTRIBUTE_NODE=2,q=j.TEXT_NODE=3,G=j.CDATA_SECTION_NODE=4,z=j.ENTITY_REFERENCE_NODE=5,V=j.ENTITY_NODE=6,X=j.PROCESSING_INSTRUCTION_NODE=7,W=j.COMMENT_NODE=8,$=j.DOCUMENT_NODE=9,Q=j.DOCUMENT_TYPE_NODE=10,Z=j.DOCUMENT_FRAGMENT_NODE=11,Y=j.NOTATION_NODE=12,J={},ee={},te=(J.INDEX_SIZE_ERR=(ee[1]="Index size error",1),J.DOMSTRING_SIZE_ERR=(ee[2]="DOMString size error",2),J.HIERARCHY_REQUEST_ERR=(ee[3]="Hierarchy request error",3)),ne=(J.WRONG_DOCUMENT_ERR=(ee[4]="Wrong document",4),J.INVALID_CHARACTER_ERR=(ee[5]="Invalid character",5),J.NO_DATA_ALLOWED_ERR=(ee[6]="No data allowed",6),J.NO_MODIFICATION_ALLOWED_ERR=(ee[7]="No modification allowed",7),J.NOT_FOUND_ERR=(ee[8]="Not found",8)),re=(J.NOT_SUPPORTED_ERR=(ee[9]="Not supported",9),J.INUSE_ATTRIBUTE_ERR=(ee[10]="Attribute in use",10));J.INVALID_STATE_ERR=(ee[11]="Invalid state",11),J.SYNTAX_ERR=(ee[12]="Syntax error",12),J.INVALID_MODIFICATION_ERR=(ee[13]="Invalid modification",13),J.NAMESPACE_ERR=(ee[14]="Invalid namespace",14),J.INVALID_ACCESS_ERR=(ee[15]="Invalid access",15),i.prototype=Error.prototype,n(J,i),a.prototype={length:0,item:function(e){return this[e]||null},toString:function(e,t){for(var n=[],r=0;r<this.length;r++)F(this[r],n,e,t);return n.join("")}},s.prototype.item=function(e){return c(this),this[e]},o(s,a),u.prototype={length:0,item:a.prototype.item,getNamedItem:function(e){for(var t=this.length;t--;){var n=this[t];if(n.nodeName==e)return n}},setNamedItem:function(e){var t=e.ownerElement;if(t&&t!=this._ownerElement)throw new i(re);var n=this.getNamedItem(e.nodeName);return d(this._ownerElement,this,e,n),n},setNamedItemNS:function(e){var t,n=e.ownerElement;if(n&&n!=this._ownerElement)throw new i(re);return t=this.getNamedItemNS(e.namespaceURI,e.localName),d(this._ownerElement,this,e,t),t},removeNamedItem:function(e){var t=this.getNamedItem(e);return f(this._ownerElement,this,t),t},removeNamedItemNS:function(e,t){var n=this.getNamedItemNS(e,t);return f(this._ownerElement,this,n),n},getNamedItemNS:function(e,t){for(var n=this.length;n--;){var r=this[n];if(r.localName==t&&r.namespaceURI==e)return r}return null}},h.prototype={hasFeature:function(e,t){var n=this._features[e.toLowerCase()];return!(!n||t&&!(t in n))},createDocument:function(e,t,n){var r=new y;if(r.implementation=this,r.childNodes=new a,r.doctype=n,n&&r.appendChild(n),t){var o=r.createElementNS(e,t);r.appendChild(o)}return r},createDocumentType:function(e,t,n){var r=new S;return r.name=e,r.nodeName=e,r.publicId=t,r.systemId=n,r}},p.prototype={firstChild:null,lastChild:null,previousSibling:null,nextSibling:null,attributes:null,parentNode:null,childNodes:null,ownerDocument:null,nodeValue:null,namespaceURI:null,prefix:null,localName:null,insertBefore:function(e,t){return b(this,e,t)},replaceChild:function(e,t){this.insertBefore(e,t),t&&this.removeChild(t)},removeChild:function(e){return x(this,e)},appendChild:function(e){return this.insertBefore(e,null)},hasChildNodes:function(){return null!=this.firstChild},cloneNode:function(e){return function e(t,n,o){var i=new n.constructor;for(var s in n){var c=n[s];"object"!=r(c)&&c!=i[s]&&(i[s]=c)}switch(n.childNodes&&(i.childNodes=new a),i.ownerDocument=t,i.nodeType){case K:var l=n.attributes,d=i.attributes=new u,f=l.length;d._ownerElement=i;for(var h=0;h<f;h++)i.setAttributeNode(e(t,l.item(h),!0));break;case H:o=!0}if(o)for(var p=n.firstChild;p;)i.appendChild(e(t,p,o)),p=p.nextSibling;return i}(this.ownerDocument||this,this,e)},normalize:function(){for(var e=this.firstChild;e;){var t=e.nextSibling;t&&t.nodeType==q&&e.nodeType==q?(this.removeChild(t),e.appendData(t.data)):(e.normalize(),e=t)}},isSupported:function(e,t){return this.ownerDocument.implementation.hasFeature(e,t)},hasAttributes:function(){return this.attributes.length>0},lookupPrefix:function(e){for(var t=this;t;){var n=t._nsMap;if(n)for(var r in n)if(n[r]==e)return r;t=t.nodeType==H?t.ownerDocument:t.parentNode}return null},lookupNamespaceURI:function(e){for(var t=this;t;){var n=t._nsMap;if(n&&e in n)return n[e];t=t.nodeType==H?t.ownerDocument:t.parentNode}return null},isDefaultNamespace:function(e){return null==this.lookupPrefix(e)}},n(j,p),n(j,p.prototype),y.prototype={nodeName:"#document",nodeType:$,doctype:null,documentElement:null,_inc:1,insertBefore:function(e,t){if(e.nodeType==Z){for(var n=e.firstChild;n;){var r=n.nextSibling;this.insertBefore(n,t),n=r}return e}return null==this.documentElement&&e.nodeType==K&&(this.documentElement=e),b(this,e,t),e.ownerDocument=this,e},removeChild:function(e){return this.documentElement==e&&(this.documentElement=null),x(this,e)},importNode:function(e,t){return function e(t,n,r){var o;switch(n.nodeType){case K:(o=n.cloneNode(!1)).ownerDocument=t;case Z:break;case H:r=!0}if(o||(o=n.cloneNode(!1)),o.ownerDocument=t,o.parentNode=null,r)for(var i=n.firstChild;i;)o.appendChild(e(t,i,r)),i=i.nextSibling;return o}(this,e,t)},getElementById:function(e){var t=null;return m(this.documentElement,(function(n){if(n.nodeType==K&&n.getAttribute("id")==e)return t=n,!0})),t},createElement:function(e){var t=new A;return t.ownerDocument=this,t.nodeName=e,t.tagName=e,t.childNodes=new a,(t.attributes=new u)._ownerElement=t,t},createDocumentFragment:function(){var e=new D;return e.ownerDocument=this,e.childNodes=new a,e},createTextNode:function(e){var t=new R;return t.ownerDocument=this,t.appendData(e),t},createComment:function(e){var t=new w;return t.ownerDocument=this,t.appendData(e),t},createCDATASection:function(e){var t=new N;return t.ownerDocument=this,t.appendData(e),t},createProcessingInstruction:function(e,t){var n=new I;return n.ownerDocument=this,n.tagName=n.target=e,n.nodeValue=n.data=t,n},createAttribute:function(e){var t=new k;return t.ownerDocument=this,t.name=e,t.nodeName=e,t.localName=e,t.specified=!0,t},createEntityReference:function(e){var t=new B;return t.ownerDocument=this,t.nodeName=e,t},createElementNS:function(e,t){var n=new A,r=t.split(":"),o=n.attributes=new u;return n.childNodes=new a,n.ownerDocument=this,n.nodeName=t,n.tagName=t,n.namespaceURI=e,2==r.length?(n.prefix=r[0],n.localName=r[1]):n.localName=t,o._ownerElement=n,n},createAttributeNS:function(e,t){var n=new k,r=t.split(":");return n.ownerDocument=this,n.nodeName=t,n.name=t,n.namespaceURI=e,n.specified=!0,2==r.length?(n.prefix=r[0],n.localName=r[1]):n.localName=t,n}},o(y,p),A.prototype={nodeType:K,hasAttribute:function(e){return null!=this.getAttributeNode(e)},getAttribute:function(e){var t=this.getAttributeNode(e);return t&&t.value||""},getAttributeNode:function(e){return this.attributes.getNamedItem(e)},setAttribute:function(e,t){var n=this.ownerDocument.createAttribute(e);n.value=n.nodeValue=""+t,this.setAttributeNode(n)},removeAttribute:function(e){var t=this.getAttributeNode(e);t&&this.removeAttributeNode(t)},appendChild:function(e){return e.nodeType===Z?this.insertBefore(e,null):function(e,t){var n=t.parentNode;if(n){var r=e.lastChild;n.removeChild(t),r=e.lastChild}return r=e.lastChild,t.parentNode=e,t.previousSibling=r,t.nextSibling=null,r?r.nextSibling=t:e.firstChild=t,e.lastChild=t,C(e.ownerDocument,e,t),t}(this,e)},setAttributeNode:function(e){return this.attributes.setNamedItem(e)},setAttributeNodeNS:function(e){return this.attributes.setNamedItemNS(e)},removeAttributeNode:function(e){return this.attributes.removeNamedItem(e.nodeName)},removeAttributeNS:function(e,t){var n=this.getAttributeNodeNS(e,t);n&&this.removeAttributeNode(n)},hasAttributeNS:function(e,t){return null!=this.getAttributeNodeNS(e,t)},getAttributeNS:function(e,t){var n=this.getAttributeNodeNS(e,t);return n&&n.value||""},setAttributeNS:function(e,t,n){var r=this.ownerDocument.createAttributeNS(e,t);r.value=r.nodeValue=""+n,this.setAttributeNode(r)},getAttributeNodeNS:function(e,t){return this.attributes.getNamedItemNS(e,t)},getElementsByTagName:function(e){return new s(this,(function(t){var n=[];return m(t,(function(r){r===t||r.nodeType!=K||"*"!==e&&r.tagName!=e||n.push(r)})),n}))},getElementsByTagNameNS:function(e,t){return new s(this,(function(n){var r=[];return m(n,(function(o){o===n||o.nodeType!==K||"*"!==e&&o.namespaceURI!==e||"*"!==t&&o.localName!=t||r.push(o)})),r}))}},y.prototype.getElementsByTagName=A.prototype.getElementsByTagName,y.prototype.getElementsByTagNameNS=A.prototype.getElementsByTagNameNS,o(A,p),k.prototype.nodeType=H,o(k,p),_.prototype={data:"",substringData:function(e,t){return this.data.substring(e,e+t)},appendData:function(e){e=this.data+e,this.nodeValue=this.data=e,this.length=e.length},insertData:function(e,t){this.replaceData(e,0,t)},appendChild:function(e){throw new Error(ee[te])},deleteData:function(e,t){this.replaceData(e,t,"")},replaceData:function(e,t,n){n=this.data.substring(0,e)+n+this.data.substring(e+t),this.nodeValue=this.data=n,this.length=n.length}},o(_,p),R.prototype={nodeName:"#text",nodeType:q,splitText:function(e){var t=this.data,n=t.substring(e);t=t.substring(0,e),this.data=this.nodeValue=t,this.length=t.length;var r=this.ownerDocument.createTextNode(n);return this.parentNode&&this.parentNode.insertBefore(r,this.nextSibling),r}},o(R,_),w.prototype={nodeName:"#comment",nodeType:W},o(w,_),N.prototype={nodeName:"#cdata-section",nodeType:G},o(N,_),S.prototype.nodeType=Q,o(S,p),T.prototype.nodeType=Y,o(T,p),E.prototype.nodeType=V,o(E,p),B.prototype.nodeType=z,o(B,p),D.prototype.nodeName="#document-fragment",D.prototype.nodeType=Z,o(D,p),I.prototype.nodeType=X,o(I,p),O.prototype.serializeToString=function(e,t,n){return P.call(e,t,n)},p.prototype.toString=P;try{Object.defineProperty&&(Object.defineProperty(s.prototype,"length",{get:function(){return c(this),this.$$length}}),Object.defineProperty(p.prototype,"textContent",{get:function(){return function e(t){switch(t.nodeType){case K:case Z:var n=[];for(t=t.firstChild;t;)7!==t.nodeType&&8!==t.nodeType&&n.push(e(t)),t=t.nextSibling;return n.join("");default:return t.nodeValue}}(this)},set:function(e){switch(this.nodeType){case K:case Z:for(;this.firstChild;)this.removeChild(this.firstChild);(e||String(e))&&this.appendChild(this.ownerDocument.createTextNode(e));break;default:this.data=e,this.value=e,this.nodeValue=e}}}),U=function(e,t,n){e["$$"+t]=n})}catch(e){}t.DOMImplementation=h,t.XMLSerializer=O},function(e,t){var n=function(e){var t={},n=function(e){return!t[e]&&(t[e]=[]),t[e]};e.on=function(e,t){n(e).push(t)},e.off=function(e,t){for(var r=n(e),o=r.length-1;o>=0;o--)t===r[o]&&r.splice(o,1)},e.emit=function(e,t){for(var r=n(e).map((function(e){return e})),o=0;o<r.length;o++)r[o](t)}};e.exports.init=n,e.exports.EventProxy=function(){n(this)}},function(e,t,n){var r=n(0),o=n(2),i=n(17),a=n(16),s=n(14),c={SecretId:"",SecretKey:"",FileParallelLimit:3,ChunkParallelLimit:3,ChunkSize:1048576,ProgressInterval:1e3,Domain:"",ServiceDomain:"",Protocol:""},u=function(e){this.options=r.extend(r.clone(c),e||{}),o.init(this),i.init(this)};r.extend(u.prototype,a),r.extend(u.prototype,s),u.getAuthorization=r.getAuth,u.version="0.6.0",e.exports=u},function(e,t,n){var r=n(3);e.exports=r},function(e,t){var n=function(e){var t=(e=e||{}).Base64,n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",r=function(e){for(var t={},n=0,r=e.length;n<r;n++)t[e.charAt(n)]=n;return t}(n),o=String.fromCharCode,i=function(e){if(e.length<2)return(t=e.charCodeAt(0))<128?e:t<2048?o(192|t>>>6)+o(128|63&t):o(224|t>>>12&15)+o(128|t>>>6&63)+o(128|63&t);var t=65536+1024*(e.charCodeAt(0)-55296)+(e.charCodeAt(1)-56320);return o(240|t>>>18&7)+o(128|t>>>12&63)+o(128|t>>>6&63)+o(128|63&t)},a=/[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,s=function(e){return e.replace(a,i)},c=function(e){var t=[0,2,1][e.length%3],r=e.charCodeAt(0)<<16|(e.length>1?e.charCodeAt(1):0)<<8|(e.length>2?e.charCodeAt(2):0);return[n.charAt(r>>>18),n.charAt(r>>>12&63),t>=2?"=":n.charAt(r>>>6&63),t>=1?"=":n.charAt(63&r)].join("")},u=e.btoa?function(t){return e.btoa(t)}:function(e){return e.replace(/[\s\S]{1,3}/g,c)},l=function(e){return u(s(e))},d=function(e,t){return t?l(String(e)).replace(/[+\/]/g,(function(e){return"+"==e?"-":"_"})).replace(/=/g,""):l(String(e))},f=new RegExp(["[À-ß][-¿]","[à-ï][-¿]{2}","[ð-÷][-¿]{3}"].join("|"),"g"),h=function(e){switch(e.length){case 4:var t=((7&e.charCodeAt(0))<<18|(63&e.charCodeAt(1))<<12|(63&e.charCodeAt(2))<<6|63&e.charCodeAt(3))-65536;return o(55296+(t>>>10))+o(56320+(1023&t));case 3:return o((15&e.charCodeAt(0))<<12|(63&e.charCodeAt(1))<<6|63&e.charCodeAt(2));default:return o((31&e.charCodeAt(0))<<6|63&e.charCodeAt(1))}},p=function(e){return e.replace(f,h)},g=function(e){var t=e.length,n=t%4,i=(t>0?r[e.charAt(0)]<<18:0)|(t>1?r[e.charAt(1)]<<12:0)|(t>2?r[e.charAt(2)]<<6:0)|(t>3?r[e.charAt(3)]:0),a=[o(i>>>16),o(i>>>8&255),o(255&i)];return a.length-=[0,0,2,1][n],a.join("")},m=e.atob?function(t){return e.atob(t)}:function(e){return e.replace(/[\s\S]{1,4}/g,g)},y=function(e){return p(m(e))},v=function(e){return y(String(e).replace(/[-_]/g,(function(e){return"-"==e?"+":"/"})).replace(/[^A-Za-z0-9\+\/]/g,""))};return{VERSION:"2.1.9",atob:m,btoa:u,fromBase64:v,toBase64:d,utob:s,encode:d,encodeURI:function(e){return d(e,!0)},btou:p,decode:v,noConflict:function(){var n=e.Base64;return e.Base64=t,n}}}();e.exports=n},function(e,t){var n=n||function(e,t){var n={},r=n.lib={},o=function(){},i=r.Base={extend:function(e){o.prototype=this;var t=new o;return e&&t.mixIn(e),t.hasOwnProperty("init")||(t.init=function(){t.$super.init.apply(this,arguments)}),t.init.prototype=t,t.$super=this,t},create:function(){var e=this.extend();return e.init.apply(e,arguments),e},init:function(){},mixIn:function(e){for(var t in e)e.hasOwnProperty(t)&&(this[t]=e[t]);e.hasOwnProperty("toString")&&(this.toString=e.toString)},clone:function(){return this.init.prototype.extend(this)}},a=r.WordArray=i.extend({init:function(e,t){e=this.words=e||[],this.sigBytes=null!=t?t:4*e.length},toString:function(e){return(e||c).stringify(this)},concat:function(e){var t=this.words,n=e.words,r=this.sigBytes;if(e=e.sigBytes,this.clamp(),r%4)for(var o=0;o<e;o++)t[r+o>>>2]|=(n[o>>>2]>>>24-o%4*8&255)<<24-(r+o)%4*8;else if(65535<n.length)for(o=0;o<e;o+=4)t[r+o>>>2]=n[o>>>2];else t.push.apply(t,n);return this.sigBytes+=e,this},clamp:function(){var t=this.words,n=this.sigBytes;t[n>>>2]&=4294967295<<32-n%4*8,t.length=e.ceil(n/4)},clone:function(){var e=i.clone.call(this);return e.words=this.words.slice(0),e},random:function(t){for(var n=[],r=0;r<t;r+=4)n.push(4294967296*e.random()|0);return new a.init(n,t)}}),s=n.enc={},c=s.Hex={stringify:function(e){var t=e.words;e=e.sigBytes;for(var n=[],r=0;r<e;r++){var o=t[r>>>2]>>>24-r%4*8&255;n.push((o>>>4).toString(16)),n.push((15&o).toString(16))}return n.join("")},parse:function(e){for(var t=e.length,n=[],r=0;r<t;r+=2)n[r>>>3]|=parseInt(e.substr(r,2),16)<<24-r%8*4;return new a.init(n,t/2)}},u=s.Latin1={stringify:function(e){var t=e.words;e=e.sigBytes;for(var n=[],r=0;r<e;r++)n.push(String.fromCharCode(t[r>>>2]>>>24-r%4*8&255));return n.join("")},parse:function(e){for(var t=e.length,n=[],r=0;r<t;r++)n[r>>>2]|=(255&e.charCodeAt(r))<<24-r%4*8;return new a.init(n,t)}},l=s.Utf8={stringify:function(e){try{return decodeURIComponent(escape(u.stringify(e)))}catch(e){throw Error("Malformed UTF-8 data")}},parse:function(e){return u.parse(unescape(encodeURIComponent(e)))}},d=r.BufferedBlockAlgorithm=i.extend({reset:function(){this._data=new a.init,this._nDataBytes=0},_append:function(e){"string"==typeof e&&(e=l.parse(e)),this._data.concat(e),this._nDataBytes+=e.sigBytes},_process:function(t){var n=this._data,r=n.words,o=n.sigBytes,i=this.blockSize,s=o/(4*i);if(t=(s=t?e.ceil(s):e.max((0|s)-this._minBufferSize,0))*i,o=e.min(4*t,o),t){for(var c=0;c<t;c+=i)this._doProcessBlock(r,c);c=r.splice(0,t),n.sigBytes-=o}return new a.init(c,o)},clone:function(){var e=i.clone.call(this);return e._data=this._data.clone(),e},_minBufferSize:0});r.Hasher=d.extend({cfg:i.extend(),init:function(e){this.cfg=this.cfg.extend(e),this.reset()},reset:function(){d.reset.call(this),this._doReset()},update:function(e){return this._append(e),this._process(),this},finalize:function(e){return e&&this._append(e),this._doFinalize()},blockSize:16,_createHelper:function(e){return function(t,n){return new e.init(n).finalize(t)}},_createHmacHelper:function(e){return function(t,n){return new f.HMAC.init(e,n).finalize(t)}}});var f=n.algo={};return n}(Math);!function(){var e=n,t=(i=e.lib).WordArray,r=i.Hasher,o=[],i=e.algo.SHA1=r.extend({_doReset:function(){this._hash=new t.init([1732584193,4023233417,2562383102,271733878,3285377520])},_doProcessBlock:function(e,t){for(var n=this._hash.words,r=n[0],i=n[1],a=n[2],s=n[3],c=n[4],u=0;80>u;u++){if(16>u)o[u]=0|e[t+u];else{var l=o[u-3]^o[u-8]^o[u-14]^o[u-16];o[u]=l<<1|l>>>31}l=(r<<5|r>>>27)+c+o[u],l=20>u?l+(1518500249+(i&a|~i&s)):40>u?l+(1859775393+(i^a^s)):60>u?l+((i&a|i&s|a&s)-1894007588):l+((i^a^s)-899497514),c=s,s=a,a=i<<30|i>>>2,i=r,r=l}n[0]=n[0]+r|0,n[1]=n[1]+i|0,n[2]=n[2]+a|0,n[3]=n[3]+s|0,n[4]=n[4]+c|0},_doFinalize:function(){var e=this._data,t=e.words,n=8*this._nDataBytes,r=8*e.sigBytes;return t[r>>>5]|=128<<24-r%32,t[14+(r+64>>>9<<4)]=Math.floor(n/4294967296),t[15+(r+64>>>9<<4)]=n,e.sigBytes=4*t.length,this._process(),this._hash},clone:function(){var e=r.clone.call(this);return e._hash=this._hash.clone(),e}});e.SHA1=r._createHelper(i),e.HmacSHA1=r._createHmacHelper(i)}(),function(){var e=n,t=e.enc.Utf8;e.algo.HMAC=e.lib.Base.extend({init:function(e,n){e=this._hasher=new e.init,"string"==typeof n&&(n=t.parse(n));var r=e.blockSize,o=4*r;n.sigBytes>o&&(n=e.finalize(n)),n.clamp();for(var i=this._oKey=n.clone(),a=this._iKey=n.clone(),s=i.words,c=a.words,u=0;u<r;u++)s[u]^=1549556828,c[u]^=909522486;i.sigBytes=a.sigBytes=o,this.reset()},reset:function(){var e=this._hasher;e.reset(),e.update(this._iKey)},update:function(e){return this._hasher.update(e),this},finalize:function(e){var t=this._hasher;return e=t.finalize(e),t.reset(),t.finalize(this._oKey.clone().concat(e))}})}(),function(){var e=n,t=e.lib.WordArray;e.enc.Base64={stringify:function(e){var t=e.words,n=e.sigBytes,r=this._map;e.clamp();for(var o=[],i=0;i<n;i+=3)for(var a=(t[i>>>2]>>>24-i%4*8&255)<<16|(t[i+1>>>2]>>>24-(i+1)%4*8&255)<<8|t[i+2>>>2]>>>24-(i+2)%4*8&255,s=0;s<4&&i+.75*s<n;s++)o.push(r.charAt(a>>>6*(3-s)&63));var c=r.charAt(64);if(c)for(;o.length%4;)o.push(c);return o.join("")},parse:function(e){var n=e.length,r=this._map,o=r.charAt(64);if(o){var i=e.indexOf(o);-1!=i&&(n=i)}for(var a=[],s=0,c=0;c<n;c++)if(c%4){var u=r.indexOf(e.charAt(c-1))<<c%4*2,l=r.indexOf(e.charAt(c))>>>6-c%4*2;a[s>>>2]|=(u|l)<<24-s%4*8,s++}return t.create(a,s)},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="}}(),e.exports=n},function(e,t){function n(e){return(""+e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/'/g,"&apos;").replace(/"/g,"&quot;").replace(i,"")}var o=new RegExp("^([^a-zA-Z_À-ÖØ-öø-ÿͰ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿿、-퟿豈-﷏ﷰ-�])|^((x|X)(m|M)(l|L))|([^a-zA-Z_À-ÖØ-öø-ÿͰ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿿、-퟿豈-﷏ﷰ-�-.0-9·̀-ͯ‿⁀])","g"),i=/[^\x09\x0A\x0D\x20-\xFF\x85\xA0-\uD7FF\uE000-\uFDCF\uFDE0-\uFFFD]/gm,a=function(e){var t=[];if(e instanceof Object)for(var n in e)e.hasOwnProperty(n)&&t.push(n);return t},s=function(e,t){var i=function(e,n,r,i,a){var s=void 0!==t.indent?t.indent:"\t",c=t.prettyPrint?"\n"+new Array(i).join(s):"";t.removeIllegalNameCharacters&&(e=e.replace(o,"_"));var u=[c,"<",e,r||""];return n&&n.length>0?(u.push(">"),u.push(n),a&&u.push(c),u.push("</"),u.push(e),u.push(">")):u.push("/>"),u.join("")};return function e(o,s,c){var u=r(o);switch((Array.isArray?Array.isArray(o):o instanceof Array)?u="array":o instanceof Date&&(u="date"),u){case"array":var l=[];return o.map((function(t){l.push(e(t,0,c+1))})),t.prettyPrint&&l.push("\n"),l.join("");case"date":return o.toJSON?o.toJSON():o+"";case"object":var d=[];for(var f in o)if(o[f]instanceof Array)for(var h in o[f])d.push(i(f,e(o[f][h],0,c+1),null,c+1,a(o[f][h]).length));else d.push(i(f,e(o[f],0,c+1),null,c+1));return t.prettyPrint&&d.length>0&&d.push("\n"),d.join("");case"function":return o();default:return t.escape?n(o):""+o}}(e,0,0)},c=function(e){var t=['<?xml version="1.0" encoding="UTF-8"'];return e&&t.push(' standalone="yes"'),t.push("?>"),t.join("")};e.exports=function(e,t){if(t||(t={xmlHeader:{standalone:!0},prettyPrint:!0,indent:"  "}),"string"==typeof e)try{e=JSON.parse(e.toString())}catch(e){return!1}var n="",o="";return t&&("object"==r(t)?(t.xmlHeader&&(n=c(!!t.xmlHeader.standalone)),void 0!==t.docType&&(o="<!DOCTYPE "+t.docType+">")):n=c()),[n,(t=t||{}).prettyPrint&&o?"\n":"",o,s(e,t)].join("").replace(/\n{2,}/g,"\n").replace(/\s+$/g,"")}},function(e,t){e.exports=function(e){function t(e,t){return e<<t|e>>>32-t}function n(e,t){var n,r,o,i,a;return o=2147483648&e,i=2147483648&t,a=(1073741823&e)+(1073741823&t),(n=1073741824&e)&(r=1073741824&t)?2147483648^a^o^i:n|r?1073741824&a?3221225472^a^o^i:1073741824^a^o^i:a^o^i}function r(e,r,o,i,a,s,c){return e=n(e,n(n(function(e,t,n){return e&t|~e&n}(r,o,i),a),c)),n(t(e,s),r)}function o(e,r,o,i,a,s,c){return e=n(e,n(n(function(e,t,n){return e&n|t&~n}(r,o,i),a),c)),n(t(e,s),r)}function i(e,r,o,i,a,s,c){return e=n(e,n(n(function(e,t,n){return e^t^n}(r,o,i),a),c)),n(t(e,s),r)}function a(e,r,o,i,a,s,c){return e=n(e,n(n(function(e,t,n){return t^(e|~n)}(r,o,i),a),c)),n(t(e,s),r)}function s(e){var t,n="",r="";for(t=0;t<=3;t++)n+=(r="0"+(e>>>8*t&255).toString(16)).substr(r.length-2,2);return n}var c,u,l,d,f,h,p,g,m,y=Array();for(y=function(e){for(var t,n=e.length,r=n+8,o=16*((r-r%64)/64+1),i=Array(o-1),a=0,s=0;s<n;)a=s%4*8,i[t=(s-s%4)/4]=i[t]|e.charCodeAt(s)<<a,s++;return a=s%4*8,i[t=(s-s%4)/4]=i[t]|128<<a,i[o-2]=n<<3,i[o-1]=n>>>29,i}(e=function(e){e=e.replace(/\r\n/g,"\n");for(var t="",n=0;n<e.length;n++){var r=e.charCodeAt(n);r<128?t+=String.fromCharCode(r):r>127&&r<2048?(t+=String.fromCharCode(r>>6|192),t+=String.fromCharCode(63&r|128)):(t+=String.fromCharCode(r>>12|224),t+=String.fromCharCode(r>>6&63|128),t+=String.fromCharCode(63&r|128))}return t}(e)),h=1732584193,p=4023233417,g=2562383102,m=271733878,c=0;c<y.length;c+=16)u=h,l=p,d=g,f=m,h=r(h,p,g,m,y[c+0],7,3614090360),m=r(m,h,p,g,y[c+1],12,3905402710),g=r(g,m,h,p,y[c+2],17,606105819),p=r(p,g,m,h,y[c+3],22,3250441966),h=r(h,p,g,m,y[c+4],7,4118548399),m=r(m,h,p,g,y[c+5],12,1200080426),g=r(g,m,h,p,y[c+6],17,2821735955),p=r(p,g,m,h,y[c+7],22,4249261313),h=r(h,p,g,m,y[c+8],7,1770035416),m=r(m,h,p,g,y[c+9],12,2336552879),g=r(g,m,h,p,y[c+10],17,4294925233),p=r(p,g,m,h,y[c+11],22,2304563134),h=r(h,p,g,m,y[c+12],7,1804603682),m=r(m,h,p,g,y[c+13],12,4254626195),g=r(g,m,h,p,y[c+14],17,2792965006),h=o(h,p=r(p,g,m,h,y[c+15],22,1236535329),g,m,y[c+1],5,4129170786),m=o(m,h,p,g,y[c+6],9,3225465664),g=o(g,m,h,p,y[c+11],14,643717713),p=o(p,g,m,h,y[c+0],20,3921069994),h=o(h,p,g,m,y[c+5],5,3593408605),m=o(m,h,p,g,y[c+10],9,38016083),g=o(g,m,h,p,y[c+15],14,3634488961),p=o(p,g,m,h,y[c+4],20,3889429448),h=o(h,p,g,m,y[c+9],5,568446438),m=o(m,h,p,g,y[c+14],9,3275163606),g=o(g,m,h,p,y[c+3],14,4107603335),p=o(p,g,m,h,y[c+8],20,1163531501),h=o(h,p,g,m,y[c+13],5,2850285829),m=o(m,h,p,g,y[c+2],9,4243563512),g=o(g,m,h,p,y[c+7],14,1735328473),h=i(h,p=o(p,g,m,h,y[c+12],20,2368359562),g,m,y[c+5],4,4294588738),m=i(m,h,p,g,y[c+8],11,2272392833),g=i(g,m,h,p,y[c+11],16,1839030562),p=i(p,g,m,h,y[c+14],23,4259657740),h=i(h,p,g,m,y[c+1],4,2763975236),m=i(m,h,p,g,y[c+4],11,1272893353),g=i(g,m,h,p,y[c+7],16,4139469664),p=i(p,g,m,h,y[c+10],23,3200236656),h=i(h,p,g,m,y[c+13],4,681279174),m=i(m,h,p,g,y[c+0],11,3936430074),g=i(g,m,h,p,y[c+3],16,3572445317),p=i(p,g,m,h,y[c+6],23,76029189),h=i(h,p,g,m,y[c+9],4,3654602809),m=i(m,h,p,g,y[c+12],11,3873151461),g=i(g,m,h,p,y[c+15],16,530742520),h=a(h,p=i(p,g,m,h,y[c+2],23,3299628645),g,m,y[c+0],6,4096336452),m=a(m,h,p,g,y[c+7],10,1126891415),g=a(g,m,h,p,y[c+14],15,2878612391),p=a(p,g,m,h,y[c+5],21,4237533241),h=a(h,p,g,m,y[c+12],6,1700485571),m=a(m,h,p,g,y[c+3],10,2399980690),g=a(g,m,h,p,y[c+10],15,4293915773),p=a(p,g,m,h,y[c+1],21,2240044497),h=a(h,p,g,m,y[c+8],6,1873313359),m=a(m,h,p,g,y[c+15],10,4264355552),g=a(g,m,h,p,y[c+6],15,2734768916),p=a(p,g,m,h,y[c+13],21,1309151649),h=a(h,p,g,m,y[c+4],6,4149444226),m=a(m,h,p,g,y[c+11],10,3174756917),g=a(g,m,h,p,y[c+2],15,718787259),p=a(p,g,m,h,y[c+9],21,3951481745),h=n(h,u),p=n(p,l),g=n(g,d),m=n(m,f);return(s(h)+s(p)+s(g)+s(m)).toLowerCase()}},function(e,t){e.exports=function(e,t){var n,r=e.filePath,o=e.headers||{},i=e.url,a=e.method,s=e.onProgress,c=function(e,n){t(e,{statusCode:n.statusCode,headers:n.header},n.data)};if(r){var u=i.match(/^(https?:\/\/[^\/]+\/)(.*)$/),l=(h=decodeURIComponent(u[2]||"")).substring(0,h.indexOf("/"));h=h.substring(h.indexOf("/")+1),i=u[1];var d={key:h,success_action_status:200,Signature:o.Authorization},f=["Cache-Control","Content-Type","Content-Disposition","Content-Encoding","Expires","x-cos-storage-class","x-cos-security-token"];for(var h in e.headers)e.headers.hasOwnProperty(h)&&(h.indexOf("x-cos-meta-")>-1||f.indexOf(h)>-1)&&(d[h]=e.headers[h]);o["x-cos-acl"]&&(d.acl=o["x-cos-acl"]),!d["Content-Type"]&&(d["Content-Type"]=""),n=wx.uploadFile({url:i,method:a,name:"file",filePath:r,formData:d,header:{"Vod-Forward-Cos":l},success:function(e){c(null,e)},fail:function(e){c(e.errMsg,e)}}),n.onProgressUpdate((function(e){s({loaded:e.totalBytesSent,total:e.totalBytesExpectedToSend,progress:e.progress/100})}))}else{var p=e.qs&&function(e){var t,n,r,o=[],i=Object.keys(e);for(t=0;t<i.length;t++)n=i[t],r=e[n]||"",o.push(n+"="+encodeURIComponent(r));return o.join("&")}(e.qs)||"";p&&(i+=(i.indexOf("?")>-1?"&":"?")+p),o["Content-Length"]&&delete o["Content-Length"],wx.request({url:i,method:a,header:o,dataType:"text",data:e.body,success:function(e){c(null,e)},fail:function(e){c(e.errMsg,e)}})}return n}},function(e,t,n){var r=n(12).DOMParser,o=function(e){function t(e){var t=e.localName;return null==t&&(t=e.baseName),null!=t&&""!=t||(t=e.nodeName),t}function n(e){return"string"==typeof e?e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;"):e}function o(e,t,n,r){for(var o=0;o<e.length;o++){var i=e[o];if("string"==typeof i){if(i==r)break}else if(i instanceof RegExp){if(i.test(r))break}else if("function"==typeof i&&i(t,n,r))break}return o!=e.length}function i(t,n,r){switch(e.arrayAccessForm){case"property":t[n]instanceof Array?t[n+"_asArray"]=t[n]:t[n+"_asArray"]=[t[n]]}!(t[n]instanceof Array)&&e.arrayAccessFormPaths.length>0&&o(e.arrayAccessFormPaths,t,n,r)&&(t[n]=[t[n]])}function a(e){var t=e.split(/[-T:+Z]/g),n=new Date(t[0],t[1]-1,t[2]),r=t[5].split(".");if(n.setHours(t[3],t[4],r[0]),r.length>1&&n.setMilliseconds(r[1]),t[6]&&t[7]){var o=60*t[6]+Number(t[7]);o=0+("-"==(/\d\d-\d\d:\d\d$/.test(e)?"-":"+")?-1*o:o),n.setMinutes(n.getMinutes()-o-n.getTimezoneOffset())}else-1!==e.indexOf("Z",e.length-1)&&(n=new Date(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate(),n.getHours(),n.getMinutes(),n.getSeconds(),n.getMilliseconds())));return n}function s(t,n,r){if(e.datetimeAccessFormPaths.length>0){var i=r.split(".#")[0];return o(e.datetimeAccessFormPaths,t,n,i)?a(t):t}return t}function c(t,n,r,i){return!(n==x.ELEMENT_NODE&&e.xmlElementsFilter.length>0)||o(e.xmlElementsFilter,t,r,i)}function u(n,r){if(n.nodeType==x.DOCUMENT_NODE){for(var o=new Object,a=n.childNodes,l=0;l<a.length;l++)(d=a.item(l)).nodeType==x.ELEMENT_NODE&&(o[f=t(d)]=u(d,f));return o}if(n.nodeType==x.ELEMENT_NODE){for((o=new Object).__cnt=0,a=n.childNodes,l=0;l<a.length;l++){var d,f=t(d=a.item(l));if(d.nodeType!=x.COMMENT_NODE){var h=r+"."+f;c(o,d.nodeType,f,h)&&(o.__cnt++,null==o[f]?(o[f]=u(d,h),i(o,f,h)):(null!=o[f]&&(o[f]instanceof Array||(o[f]=[o[f]],i(o,f,h))),o[f][o[f].length]=u(d,h)))}}for(var p=0;p<n.attributes.length;p++){var g=n.attributes.item(p);o.__cnt++,o[e.attributePrefix+g.name]=g.value}var m=function(e){return e.prefix}(n);return null!=m&&""!=m&&(o.__cnt++,o.__prefix=m),null!=o["#text"]&&(o.__text=o["#text"],o.__text instanceof Array&&(o.__text=o.__text.join("\n")),e.stripWhitespaces&&(o.__text=o.__text.trim()),delete o["#text"],"property"==e.arrayAccessForm&&delete o["#text_asArray"],o.__text=s(o.__text,f,r+"."+f)),null!=o["#cdata-section"]&&(o.__cdata=o["#cdata-section"],delete o["#cdata-section"],"property"==e.arrayAccessForm&&delete o["#cdata-section_asArray"]),0==o.__cnt&&"text"==e.emptyNodeForm?o="":1==o.__cnt&&null!=o.__text?o=o.__text:1!=o.__cnt||null==o.__cdata||e.keepCData?o.__cnt>1&&null!=o.__text&&e.skipEmptyTextNodesForObj&&(e.stripWhitespaces&&""==o.__text||""==o.__text.trim())&&delete o.__text:o=o.__cdata,delete o.__cnt,!e.enableToStringFunc||null==o.__text&&null==o.__cdata||(o.toString=function(){return(null!=this.__text?this.__text:"")+(null!=this.__cdata?this.__cdata:"")}),o}if(n.nodeType==x.TEXT_NODE||n.nodeType==x.CDATA_SECTION_NODE)return n.nodeValue}function l(t,r,o,i){var a="<"+(null!=t&&null!=t.__prefix?t.__prefix+":":"")+r;if(null!=o)for(var s=0;s<o.length;s++){var c=o[s],u=t[c];e.escapeMode&&(u=n(u)),a+=" "+c.substr(e.attributePrefix.length)+"=",e.useDoubleQuotes?a+='"'+u+'"':a+="'"+u+"'"}return a+(i?"/>":">")}function d(e,t){return"</"+(null!=e.__prefix?e.__prefix+":":"")+t+">"}function f(t,n){return!!("property"==e.arrayAccessForm&&function(e,t){return-1!==e.indexOf(t,e.length-t.length)}(n.toString(),"_asArray")||0==n.toString().indexOf(e.attributePrefix)||0==n.toString().indexOf("__")||t[n]instanceof Function)}function h(e){var t=0;if(e instanceof Object)for(var n in e)f(e,n)||t++;return t}function p(t,n,r){return 0==e.jsonPropertiesFilter.length||""==r||o(e.jsonPropertiesFilter,t,n,r)}function g(t){var n=[];if(t instanceof Object)for(var r in t)-1==r.toString().indexOf("__")&&0==r.toString().indexOf(e.attributePrefix)&&n.push(r);return n}function m(t){var r="";return t instanceof Object?r+=function(t){var r="";return null!=t.__cdata&&(r+="<![CDATA["+t.__cdata+"]]>"),null!=t.__text&&(e.escapeMode?r+=n(t.__text):r+=t.__text),r}(t):null!=t&&(e.escapeMode?r+=n(t):r+=t),r}function y(e,t){return""===e?t:e+"."+t}function v(e,t,n,r){var o="";if(0==e.length)o+=l(e,t,n,!0);else for(var i=0;i<e.length;i++)o+=l(e[i],t,g(e[i]),!1),o+=C(e[i],y(r,t)),o+=d(e[i],t);return o}function C(e,t){var n="";if(h(e)>0)for(var r in e)if(!f(e,r)&&(""==t||p(e,r,y(t,r)))){var o=e[r],i=g(o);null==o||null==o?n+=l(o,r,i,!0):o instanceof Object?o instanceof Array?n+=v(o,r,i,t):o instanceof Date?(n+=l(o,r,i,!1),n+=o.toISOString(),n+=d(o,r)):h(o)>0||null!=o.__text||null!=o.__cdata?(n+=l(o,r,i,!1),n+=C(o,y(t,r)),n+=d(o,r)):n+=l(o,r,i,!0):(n+=l(o,r,i,!1),n+=m(o),n+=d(o,r))}return n+m(e)}void 0===(e=e||{}).escapeMode&&(e.escapeMode=!0),e.attributePrefix=e.attributePrefix||"_",e.arrayAccessForm=e.arrayAccessForm||"none",e.emptyNodeForm=e.emptyNodeForm||"text",void 0===e.enableToStringFunc&&(e.enableToStringFunc=!0),e.arrayAccessFormPaths=e.arrayAccessFormPaths||[],void 0===e.skipEmptyTextNodesForObj&&(e.skipEmptyTextNodesForObj=!0),void 0===e.stripWhitespaces&&(e.stripWhitespaces=!0),e.datetimeAccessFormPaths=e.datetimeAccessFormPaths||[],void 0===e.useDoubleQuotes&&(e.useDoubleQuotes=!1),e.xmlElementsFilter=e.xmlElementsFilter||[],e.jsonPropertiesFilter=e.jsonPropertiesFilter||[],void 0===e.keepCData&&(e.keepCData=!1);var x={ELEMENT_NODE:1,TEXT_NODE:3,CDATA_SECTION_NODE:4,COMMENT_NODE:8,DOCUMENT_NODE:9};this.parseXmlString=function(e){if(void 0===e)return null;var t;if(r){var n=new r,o=null;try{o=n.parseFromString("INVALID","text/xml").getElementsByTagName("parsererror")[0].namespaceURI}catch(e){o=null}try{t=n.parseFromString(e,"text/xml"),null!=o&&t.getElementsByTagNameNS(o,"parsererror").length>0&&(t=null)}catch(e){t=null}}else 0==e.indexOf("<?")&&(e=e.substr(e.indexOf("?>")+2)),(t=new ActiveXObject("Microsoft.XMLDOM")).async="false",t.loadXML(e);return t},this.asArray=function(e){return void 0===e||null==e?[]:e instanceof Array?e:[e]},this.toXmlDateTime=function(e){return e instanceof Date?e.toISOString():"number"==typeof e?new Date(e).toISOString():null},this.asDateTime=function(e){return"string"==typeof e?a(e):e},this.xml2json=function(e){return u(e)},this.xml_str2json=function(e){var t=this.parseXmlString(e);return null!=t?this.xml2json(t):null},this.json2xml_str=function(e){return C(e,"")},this.json2xml=function(e){var t=this.json2xml_str(e);return this.parseXmlString(t)},this.getVersion=function(){return"1.2.0"}};e.exports=function(e){if(!e)return null;var t=(new r).parseFromString(e,"text/xml"),n=new o,i=n.xml2json(t);return i.html&&i.getElementsByTagName("parsererror").length?null:i}},function(e,t){var n;n=function(){return this}();try{n=n||Function("return this")()||(0,eval)("this")}catch(e){"object"==("undefined"==typeof window?"undefined":r(window))&&(n=window)}e.exports=n},function(e,t,n){function r(e){this.options=e||{locator:{}}}function o(e,t,n){function r(t){var r=e[t];!r&&a&&(r=2==e.length?function(n){e(t,n)}:e),o[t]=r&&function(e){r("[xmldom "+t+"]\t"+e+s(n))}||function(){}}if(!e){if(t instanceof i)return t;e=t}var o={},a=e instanceof Function;return n=n||{},r("warning"),r("error"),r("fatalError"),o}function i(){this.cdata=!1}function a(e,t){t.lineNumber=e.lineNumber,t.columnNumber=e.columnNumber}function s(e){if(e)return"\n@"+(e.systemId||"")+"#[line:"+e.lineNumber+",col:"+e.columnNumber+"]"}function c(e,t,n){return"string"==typeof e?e.substr(t,n):e.length>=t+n||t?new java.lang.String(e,t,n)+"":e}function u(e,t){e.currentElement?e.currentElement.appendChild(t):e.doc.appendChild(t)}r.prototype.parseFromString=function(e,t){var n=this.options,r=new l,a=n.domBuilder||new i,s=n.errorHandler,c=n.locator,u=n.xmlns||{},d={lt:"<",gt:">",amp:"&",quot:'"',apos:"'"};return c&&a.setDocumentLocator(c),r.errorHandler=o(s,a,c),r.domBuilder=n.domBuilder||a,/\/x?html?$/.test(t)&&(d.nbsp=" ",d.copy="©",u[""]="http://www.w3.org/1999/xhtml"),u.xml=u.xml||"http://www.w3.org/XML/1998/namespace",e?r.parse(e,u,d):r.errorHandler.error("invalid doc source"),a.doc},i.prototype={startDocument:function(){this.doc=(new d).createDocument(null,null,null),this.locator&&(this.doc.documentURI=this.locator.systemId)},startElement:function(e,t,n,r){var o=this.doc,i=o.createElementNS(e,n||t),s=r.length;u(this,i),this.currentElement=i,this.locator&&a(this.locator,i);for(var c=0;c<s;c++){e=r.getURI(c);var l=r.getValue(c),d=(n=r.getQName(c),o.createAttributeNS(e,n));this.locator&&a(r.getLocator(c),d),d.value=d.nodeValue=l,i.setAttributeNode(d)}},endElement:function(e,t,n){var r=this.currentElement;r.tagName,this.currentElement=r.parentNode},startPrefixMapping:function(e,t){},endPrefixMapping:function(e){},processingInstruction:function(e,t){var n=this.doc.createProcessingInstruction(e,t);this.locator&&a(this.locator,n),u(this,n)},ignorableWhitespace:function(e,t,n){},characters:function(e,t,n){if(e=c.apply(this,arguments)){if(this.cdata)var r=this.doc.createCDATASection(e);else r=this.doc.createTextNode(e);this.currentElement?this.currentElement.appendChild(r):/^\s*$/.test(e)&&this.doc.appendChild(r),this.locator&&a(this.locator,r)}},skippedEntity:function(e){},endDocument:function(){this.doc.normalize()},setDocumentLocator:function(e){(this.locator=e)&&(e.lineNumber=0)},comment:function(e,t,n){e=c.apply(this,arguments);var r=this.doc.createComment(e);this.locator&&a(this.locator,r),u(this,r)},startCDATA:function(){this.cdata=!0},endCDATA:function(){this.cdata=!1},startDTD:function(e,t,n){var r=this.doc.implementation;if(r&&r.createDocumentType){var o=r.createDocumentType(e,t,n);this.locator&&a(this.locator,o),u(this,o)}},warning:function(e){console.warn("[xmldom warning]\t"+e,s(this.locator))},error:function(e){console.error("[xmldom error]\t"+e,s(this.locator))},fatalError:function(e){throw console.error("[xmldom fatalError]\t"+e,s(this.locator)),e}},"endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl".replace(/\w+/g,(function(e){i.prototype[e]=function(){return null}}));var l=n(13).XMLReader,d=t.DOMImplementation=n(1).DOMImplementation;t.XMLSerializer=n(1).XMLSerializer,t.DOMParser=r},function(e,t){function n(){}function r(e,t,n,r,u){function h(e){var t=e.slice(1,-1);return t in n?n[t]:"#"===t.charAt(0)?function(e){if(e>65535){var t=55296+((e-=65536)>>10),n=56320+(1023&e);return String.fromCharCode(t,n)}return String.fromCharCode(e)}(parseInt(t.substr(1).replace("x","0x"))):(u.error("entity not found:"+e),e)}function p(t){if(t>A){var n=e.substring(A,t).replace(/&#?\w+;/g,h);C&&g(A),r.characters(n,0,t-A),A=t}}function g(t,n){for(;t>=y&&(n=v.exec(e));)m=n.index,y=m+n[0].length,C.lineNumber++;C.columnNumber=t-m+1}for(var m=0,y=0,v=/.*(?:\r\n?|\n)|.*$/g,C=r.locator,x=[{currentNSMap:t}],b={},A=0;;){try{var k=e.indexOf("<",A);if(k<0){if(!e.substr(A).match(/^\s*$/)){var _=r.doc,R=_.createTextNode(e.substr(A));_.appendChild(R),r.currentElement=R}return}switch(k>A&&p(k),e.charAt(k+1)){case"/":var w=e.indexOf(">",k+3),N=e.substring(k+2,w),S=x.pop();w<0?(N=e.substring(k+2).replace(/[\s<].*/,""),u.error("end tag name: "+N+" is not complete:"+S.tagName),w=k+1+N.length):N.match(/\s</)&&(N=N.replace(/[\s<].*/,""),u.error("end tag name: "+N+" maybe not complete"),w=k+1+N.length);var T=S.localNSMap,E=S.tagName==N;if(E||S.tagName&&S.tagName.toLowerCase()==N.toLowerCase()){if(r.endElement(S.uri,S.localName,N),T)for(var B in T)r.endPrefixMapping(B);E||u.fatalError("end tag name: "+N+" is not match the current start tagName:"+S.tagName)}else x.push(S);w++;break;case"?":C&&g(k),w=d(e,k,r);break;case"!":C&&g(k),w=l(e,k,r,u);break;default:C&&g(k);var D=new f,I=x[x.length-1].currentNSMap,O=(w=i(e,k,D,I,h,u),D.length);if(!D.closed&&c(e,w,D.tagName,b)&&(D.closed=!0,n.nbsp||u.warning("unclosed xml attribute")),C&&O){for(var P=o(C,{}),M=0;M<O;M++){var F=D[M];g(F.offset),F.locator=o(C,{})}r.locator=P,a(D,r,I)&&x.push(D),r.locator=C}else a(D,r,I)&&x.push(D);"http://www.w3.org/1999/xhtml"!==D.uri||D.closed?w++:w=s(e,w,D.tagName,h,r)}}catch(e){u.error("element parse error: "+e),w=-1}w>A?A=w:p(Math.max(k,A)+1)}}function o(e,t){return t.lineNumber=e.lineNumber,t.columnNumber=e.columnNumber,t}function i(e,t,n,r,o,i){for(var a,s=++t,c=y;;){var u=e.charAt(s);switch(u){case"=":if(c===v)a=e.slice(t,s),c=x;else{if(c!==C)throw new Error("attribute equal must after attrName");c=x}break;case"'":case'"':if(c===x||c===v){if(c===v&&(i.warning('attribute value must after "="'),a=e.slice(t,s)),t=s+1,!((s=e.indexOf(u,t))>0))throw new Error("attribute value no end '"+u+"' match");l=e.slice(t,s).replace(/&#?\w+;/g,o),n.add(a,l,t-1),c=A}else{if(c!=b)throw new Error('attribute value must after "="');l=e.slice(t,s).replace(/&#?\w+;/g,o),n.add(a,l,t),i.warning('attribute "'+a+'" missed start quot('+u+")!!"),t=s+1,c=A}break;case"/":switch(c){case y:n.setTagName(e.slice(t,s));case A:case k:case _:c=_,n.closed=!0;case b:case v:case C:break;default:throw new Error("attribute invalid close char('/')")}break;case"":return i.error("unexpected end of input"),c==y&&n.setTagName(e.slice(t,s)),s;case">":switch(c){case y:n.setTagName(e.slice(t,s));case A:case k:case _:break;case b:case v:"/"===(l=e.slice(t,s)).slice(-1)&&(n.closed=!0,l=l.slice(0,-1));case C:c===C&&(l=a),c==b?(i.warning('attribute "'+l+'" missed quot(")!!'),n.add(a,l.replace(/&#?\w+;/g,o),t)):("http://www.w3.org/1999/xhtml"===r[""]&&l.match(/^(?:disabled|checked|selected)$/i)||i.warning('attribute "'+l+'" missed value!! "'+l+'" instead!!'),n.add(l,l,t));break;case x:throw new Error("attribute value missed!!")}return s;case"":u=" ";default:if(u<=" ")switch(c){case y:n.setTagName(e.slice(t,s)),c=k;break;case v:a=e.slice(t,s),c=C;break;case b:var l=e.slice(t,s).replace(/&#?\w+;/g,o);i.warning('attribute "'+l+'" missed quot(")!!'),n.add(a,l,t);case A:c=k}else switch(c){case C:n.tagName,"http://www.w3.org/1999/xhtml"===r[""]&&a.match(/^(?:disabled|checked|selected)$/i)||i.warning('attribute "'+a+'" missed value!! "'+a+'" instead2!!'),n.add(a,a,t),t=s,c=v;break;case A:i.warning('attribute space is required"'+a+'"!!');case k:c=v,t=s;break;case x:c=b,t=s;break;case _:throw new Error("elements closed character '/' and '>' must be connected to")}}s++}}function a(e,t,n){for(var r=e.tagName,o=null,i=e.length;i--;){var a=e[i],s=a.qName,c=a.value;if((h=s.indexOf(":"))>0)var l=a.prefix=s.slice(0,h),d=s.slice(h+1),f="xmlns"===l&&d;else d=s,l=null,f="xmlns"===s&&"";a.localName=d,!1!==f&&(null==o&&(o={},u(n,n={})),n[f]=o[f]=c,a.uri="http://www.w3.org/2000/xmlns/",t.startPrefixMapping(f,c))}for(i=e.length;i--;)(l=(a=e[i]).prefix)&&("xml"===l&&(a.uri="http://www.w3.org/XML/1998/namespace"),"xmlns"!==l&&(a.uri=n[l||""]));var h;(h=r.indexOf(":"))>0?(l=e.prefix=r.slice(0,h),d=e.localName=r.slice(h+1)):(l=null,d=e.localName=r);var p=e.uri=n[l||""];if(t.startElement(p,d,r,e),!e.closed)return e.currentNSMap=n,e.localNSMap=o,!0;if(t.endElement(p,d,r),o)for(l in o)t.endPrefixMapping(l)}function s(e,t,n,r,o){if(/^(?:script|textarea)$/i.test(n)){var i=e.indexOf("</"+n+">",t),a=e.substring(t+1,i);if(/[&<]/.test(a))return/^script$/i.test(n)?(o.characters(a,0,a.length),i):(a=a.replace(/&#?\w+;/g,r),o.characters(a,0,a.length),i)}return t+1}function c(e,t,n,r){var o=r[n];return null==o&&((o=e.lastIndexOf("</"+n+">"))<t&&(o=e.lastIndexOf("</"+n)),r[n]=o),o<t}function u(e,t){for(var n in e)t[n]=e[n]}function l(e,t,n,r){switch(e.charAt(t+2)){case"-":return"-"===e.charAt(t+3)?(o=e.indexOf("--\x3e",t+4))>t?(n.comment(e,t+4,o-t-4),o+3):(r.error("Unclosed comment"),-1):-1;default:if("CDATA["==e.substr(t+3,6)){var o=e.indexOf("]]>",t+9);return n.startCDATA(),n.characters(e,t+9,o-t-9),n.endCDATA(),o+3}var i=function(e,t){var n,r=[],o=/'[^']+'|"[^"]+"|[^\s<>\/=]+=?|(\/?\s*>|<)/g;for(o.lastIndex=t,o.exec(e);n=o.exec(e);)if(r.push(n),n[1])return r}(e,t),a=i.length;if(a>1&&/!doctype/i.test(i[0][0])){var s=i[1][0],c=a>3&&/^public$/i.test(i[2][0])&&i[3][0],u=a>4&&i[4][0],l=i[a-1];return n.startDTD(s,c&&c.replace(/^(['"])(.*?)\1$/,"$2"),u&&u.replace(/^(['"])(.*?)\1$/,"$2")),n.endDTD(),l.index+l[0].length}}return-1}function d(e,t,n){var r=e.indexOf("?>",t);if(r){var o=e.substring(t,r).match(/^<\?(\S*)\s*([\s\S]*?)\s*$/);return o?(o[0].length,n.processingInstruction(o[1],o[2]),r+2):-1}return-1}function f(e){}function h(e,t){return e.__proto__=t,e}var p=/[A-Z_a-z\xC0-\xD6\xD8-\xF6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/,g=new RegExp("[\\-\\.0-9"+p.source.slice(1,-1)+"\\u00B7\\u0300-\\u036F\\u203F-\\u2040]"),m=new RegExp("^"+p.source+g.source+"*(?::"+p.source+g.source+"*)?$"),y=0,v=1,C=2,x=3,b=4,A=5,k=6,_=7;n.prototype={parse:function(e,t,n){var o=this.domBuilder;o.startDocument(),u(t,t={}),r(e,t,n,o,this.errorHandler),o.endDocument()}},f.prototype={setTagName:function(e){if(!m.test(e))throw new Error("invalid tagName:"+e);this.tagName=e},add:function(e,t,n){if(!m.test(e))throw new Error("invalid attribute:"+e);this[this.length++]={qName:e,value:t,offset:n}},length:0,getLocalName:function(e){return this[e].localName},getLocator:function(e){return this[e].locator},getQName:function(e){return this[e].qName},getURI:function(e){return this[e].uri},getValue:function(e){return this[e].value}},h({},h.prototype)instanceof h||(h=function(e,t){function n(){}for(t in n.prototype=t,n=new n,e)n[t]=e[t];return n}),t.XMLReader=n},function(e,t,n){function r(e,t){var n=e.Bucket,r=e.Region,o=e.Key,i=e.AbortArray,s=e.AsyncLimit||1,c=this,u=0,l=new Array(i.length);a.eachLimit(i,s,(function(t,i){var a=u;if(o&&o!=t.Key)return i(null,{KeyNotMatch:!0});var s=t.UploadId||t.UploadID;c.multipartAbort({Bucket:n,Region:r,Key:t.Key,Headers:e.Headers,UploadId:s},(function(e,o){var c={Bucket:n,Region:r,Key:t.Key,UploadId:s};l[a]={error:e,task:c},i(null)})),u++}),(function(e){if(e)return t(e);for(var n=[],r=[],o=0,i=l.length;o<i;o++){var a=l[o];a.task&&(a.error?r.push(a.task):n.push(a.task))}return t(null,{successList:n,errorList:r})}))}function o(e,t){var n=this,r=[],o={Bucket:e.Bucket,Region:e.Region,Prefix:e.Key};!function e(){n.multipartList(o,(function(n,i){if(n)return t(n);r.push.apply(r,i.Upload||[]),"true"==i.IsTruncated?(o.KeyMarker=i.NextKeyMarker,o.UploadIdMarker=i.NextUploadIdMarker,e()):t(null,{UploadList:r})}))}()}function i(e,t){var n=e.TaskId,r=e.Bucket,o=e.Region,i=e.Key,s=e.CopySource,c=e.UploadId,u=1*e.PartNumber,l=e.CopySourceRange,d=this.options.ChunkRetryTimes,f=this;a.retry(d,(function(t){f.uploadPartCopy({TaskId:n,Bucket:r,Region:o,Key:i,CopySource:s,UploadId:c,PartNumber:u,CopySourceRange:l,onProgress:e.onProgress},(function(e,n){t(e||null,n)}))}),(function(e,n){return t(e,n)}))}var a=n(15),s=n(2).EventProxy,c=n(0),u={abortUploadTask:function(e,t){var n=e.Bucket,i=e.Region,a=e.Key,c=e.UploadId,u=e.Level||"task",l=e.AsyncLimit,d=this,f=new s;if(f.on("error",(function(e){return t(e)})),f.on("get_abort_array",(function(o){r.call(d,{Bucket:n,Region:i,Key:a,Headers:e.Headers,AsyncLimit:l,AbortArray:o},(function(e,n){if(e)return t(e);t(null,n)}))})),"bucket"===u)o.call(d,{Bucket:n,Region:i},(function(e,n){if(e)return t(e);f.emit("get_abort_array",n.UploadList||[])}));else if("file"===u){if(!a)return t({error:"abort_upload_task_no_key"});o.call(d,{Bucket:n,Region:i,Key:a},(function(e,n){if(e)return t(e);f.emit("get_abort_array",n.UploadList||[])}))}else{if("task"!==u)return t({error:"abort_unknown_level"});if(!c)return t({error:"abort_upload_task_no_id"});if(!a)return t({error:"abort_upload_task_no_key"});f.emit("get_abort_array",[{Key:a,UploadId:c}])}},sliceCopyFile:function(e,t){var n,r,o=new s,u=this,l=e.Bucket,d=e.Region,f=e.Key,h=e.CopySource,p=h.slice(h.indexOf("/")+1,h.length),g=Math.min(e.SliceSize,5368709120),m=e.ChunkSize||this.options.ChunkSize,y=this.options.ChunkParallelLimit,v=0;o.on("copy_slice_complete",(function(e){u.multipartComplete({Bucket:l,Region:d,Key:f,UploadId:e.UploadId,Parts:e.PartList},(function(e,o){if(e)return r(null,!0),t(e);r({loaded:n,total:n},!0),t(null,o)}))})),o.on("get_copy_data_finish",(function(e){a.eachLimit(e.PartList,y,(function(o,a){var s=o.PartNumber,c=o.CopySourceRange,p=o.end-o.start,g=0;i.call(u,{Bucket:l,Region:d,Key:f,CopySource:h,UploadId:e.UploadId,PartNumber:s,CopySourceRange:c,onProgress:function(e){v+=e.loaded-g,g=e.loaded,r({loaded:v,total:n})}},(function(e,i){if(e)return t(e);r({loaded:v,total:n}),v+=p-g,o.ETag=i.ETag,a(e||null,i)}))}),(function(n){if(n)return r(null,!0),t(n);o.emit("copy_slice_complete",e)}))})),o.on("get_file_size_finish",(function(){!function(){for(var t=[1,2,4,8,16,32,64,128,256,512,1024,2048,4096,5120],r=1048576,o=0;o<t.length&&!(n/(r=1024*t[o]*1024)<1e4);o++);e.ChunkSize=m=Math.max(m,r);for(var i=Math.ceil(n/m),a=[],s=1;s<=i;s++){var c=(s-1)*m,u=s*m<n?s*m:n-1,l={PartNumber:s,start:c,end:u,CopySourceRange:"bytes="+c+"-"+u};a.push(l)}e.PartList=a}(),r=c.throttleOnProgress.call(u,n,e.onProgress),u.multipartInit({Bucket:l,Region:d,Key:f},(function(n,r){if(n)return t(n);e.UploadId=r.UploadId,o.emit("get_copy_data_finish",e)}))})),u.headObject({Bucket:l,Region:d,Key:p},(function(r,i){if(r)return r.statusCode&&404===r.statusCode?t({ErrorStatus:p+" Not Exist"}):void t(r);void 0!==(n=e.FileSize=i.headers["Content-Length"])&&n||t({error:'get Content-Length error, please add "Content-Length" to CORS ExposeHeader setting.'}),n<=g?u.putObjectCopy(e,t):o.emit("get_file_size_finish")}))}};c.each(u,(function(e,n){t[n]=c.apiWrapper(n,e)}))},function(e,t){var n={eachLimit:function(e,t,n,r){if(r=r||function(){},!e.length||t<=0)return r();var o=0,i=0,a=0;!function s(){if(o>=e.length)return r();for(;a<t&&i<e.length;)a+=1,n(e[(i+=1)-1],(function(t){t?(r(t),r=function(){}):(a-=1,(o+=1)>=e.length?r():s())}))}()},retry:function(e,t,n){var r=function r(o){t((function(t,i){t&&o<e?r(o+1):n(t,i)}))};e<1?n():r(1)}};e.exports=n},function(e,t,n){function r(e){var t={GrantFullControl:[],GrantWrite:[],GrantRead:[],GrantReadAcp:[],GrantWriteAcp:[],ACL:""},n={FULL_CONTROL:"GrantFullControl",WRITE:"GrantWrite",READ:"GrantRead",READ_ACP:"GrantReadAcp",WRITE_ACP:"GrantWriteAcp"},r=e.AccessControlList.Grant;r&&(r=l.isArray(r)?r:[r]);var i={READ:0,WRITE:0,FULL_CONTROL:0};return r.length&&l.each(r,(function(r){"qcs::cam::anyone:anyone"===r.Grantee.ID||"http://cam.qcloud.com/groups/global/AllUsers"===r.Grantee.URI?i[r.Permission]=1:r.Grantee.ID!==e.Owner.ID&&t[n[r.Permission]].push('id="'+r.Grantee.ID+'"')})),i.FULL_CONTROL||i.WRITE&&i.READ?t.ACL="public-read-write":i.READ?t.ACL="public-read":t.ACL="private",l.each(n,(function(e){t[e]=o(t[e].join(","))})),t}function o(e){var t,n,r=e.split(","),o={};for(t=0;t<r.length;)o[n=r[t].trim()]?r.splice(t,1):(o[n]=!0,r[t]=n,t++);return r.join(",")}function i(e){var t=e.bucket,n=t.substr(0,t.lastIndexOf("-")),r=t.substr(t.lastIndexOf("-")+1),o=e.domain,i=e.region,a=e.object,s=e.protocol||"https:";o||(o=["cn-south","cn-south-2","cn-north","cn-east","cn-southwest","sg"].indexOf(i)>-1?"{{Bucket}}-{{AppId}}.{{Region}}.myqcloud.com":"{{Bucket}}-{{AppId}}.cos.{{Region}}.myqcloud.com"),o=o.replace(/\{\{AppId\}\}/gi,r).replace(/\{\{Bucket\}\}/gi,n).replace(/\{\{Region\}\}/gi,i).replace(/\{\{.*?\}\}/gi,""),/^[a-zA-Z]+:\/\//.test(o)||(o=s+"//vod2.qcloud.com/"+o),"/"===o.slice(-1)&&(o=o.slice(0,-1));var c=o;return a&&(c+="/"+encodeURIComponent(a).replace(/%2F/g,"/")),e.isLocation&&(c=c.replace(/^https?:\/\//,"")),c}function a(e,t){var n=this,r=e.Bucket||"",o=e.Region||"";n._StsMap=n._StsMap||{};var i=n._StsMap[r+"."+o]||{},a=function(){var n={Authorization:l.getAuth({SecretId:i.TmpSecretId,SecretKey:i.TmpSecretKey,Method:e.Method,Key:e.Key||"",Query:e.Query,Headers:e.Headers}),XCosSecurityToken:i.XCosSecurityToken||"",Token:i.Token||"",ClientIP:i.ClientIP||"",ClientUA:i.ClientUA||""};t&&t(n)};if(i.ExpiredTime&&i.ExpiredTime-(Date.now()/1e3>60))a();else if(n.options.getAuthorization)n.options.getAuthorization.call(n,{Bucket:r,Region:o,Method:e.Method,Key:e.Key||"",Query:e.Query,Headers:e.Headers},(function(e){"string"==typeof e&&(e={Authorization:e}),e.TmpSecretId&&e.TmpSecretKey&&e.XCosSecurityToken&&e.ExpiredTime?(i=n._StsMap[r+"."+o]=e,a()):t&&t(e)}));else{if(!n.options.getSTS){var s=l.getAuth({SecretId:e.SecretId||n.options.SecretId,SecretKey:e.SecretKey||n.options.SecretKey,Method:e.Method,Key:e.Key||"",Query:e.Query,Headers:e.Headers});return t&&t({Authorization:s}),s}n.options.getSTS.call(n,{Bucket:r,Region:o},(function(e){(i=n._StsMap[r+"."+o]=e||{}).TmpSecretId=i.SecretId,i.TmpSecretKey=i.SecretKey,a()}))}return""}function s(e,t){var n=this;!e.headers&&(e.headers={}),!e.qs&&(e.qs={}),e.VersionId&&(e.qs.versionId=e.VersionId),e.qs=l.clearKey(e.qs),e.headers&&(e.headers=l.clearKey(e.headers)),e.qs&&(e.qs=l.clearKey(e.qs));var r=l.clone(e.qs);e.action&&(r[e.action]=""),a.call(n,{Bucket:e.Bucket||"",Region:e.Region||"",Method:e.method,Key:e.filePath&&"POST"===e.method?"":e.Key,Query:r,Headers:e.headers},(function(r){var o=r.Authorization,i=!1;if(o)if(o.indexOf(" ")>-1)i=!1;else if(o.indexOf("q-sign-algorithm=")>-1&&o.indexOf("q-ak=")>-1&&o.indexOf("q-sign-time=")>-1&&o.indexOf("q-key-time=")>-1&&o.indexOf("q-url-param-list=")>-1)i=!0;else try{(o=atob(o)).indexOf("a=")>-1&&o.indexOf("k=")>-1&&o.indexOf("t=")>-1&&o.indexOf("r=")>-1&&o.indexOf("b=")>-1&&(i=!0)}catch(e){}i?(e.AuthData=r,c.call(n,e,t)):t("authorization error")}))}function c(e,t){var n=this,r=e.TaskId;if(!r||n._isRunningTask(r)){var o=e.Bucket,a=e.Region,s=e.Key,c=e.method||"GET",d=e.url,f=e.body,h=e.json,p=e.rawBody;d=d||i({protocol:n.options.Protocol,domain:n.options.Domain,bucket:o,region:a,object:s}),e.action&&(d=d+(s?"":"/")+"?"+e.action);var g={method:c,url:d,headers:e.headers,qs:e.qs,filePath:e.filePath,body:f,json:h};g.headers.Authorization=e.AuthData.Authorization,e.AuthData.Token&&(g.headers.token=e.AuthData.Token),e.AuthData.ClientIP&&(g.headers.clientIP=e.AuthData.ClientIP),e.AuthData.ClientUA&&(g.headers.clientUA=e.AuthData.ClientUA),e.AuthData.XCosSecurityToken&&(g.headers["x-cos-security-token"]=e.AuthData.XCosSecurityToken),g.headers&&(g.headers=l.clearKey(g.headers)),g=l.clearKey(g),e.onProgress&&"function"==typeof e.onProgress&&(g.onProgress=function(t){if(!r||n._isRunningTask(r)){var o=t?t.loaded:0;e.onProgress({loaded:o,total:t.total})}});var m=u(g,(function(e,o,i){var a,s=function(e,i){if(r&&n.off("inner-kill-task",y),!a){a=!0;var s={};o&&o.statusCode&&(s.statusCode=o.statusCode),o&&o.headers&&(s.headers=o.headers),e?(e=l.extend(e||{},s),t(e,null)):(i=l.extend(i||{},s),t(null,i))}};if(!e){var c;try{c=l.xml2json(i)||{}}catch(e){c=i||{}}var u=o.statusCode;return 2!==Math.floor(u/100)?void s({error:c.Error||c}):(p&&((c={}).body=i),c.Error?void s({error:c.Error}):void s(null,c))}s({error:e})})),y=function e(t){t.TaskId===r&&(m&&m.abort&&m.abort(),n.off("inner-kill-task",e))};r&&n.on("inner-kill-task",y)}}var u=n(9),l=n(0),d={getService:function(e,t){"function"==typeof e&&(t=e,e={});var n=this.options.ServiceDomain,r=e.AppId||this.options.appId;n?(n=n.replace(/\{\{AppId\}\}/gi,r||"").replace(/\{\{.*?\}\}/gi,""),/^[a-zA-Z]+:\/\//.test(n)||(n="https://"+n),"/"===n.slice(-1)&&(n=n.slice(0,-1))):n="https://service.cos.myqcloud.com",s.call(this,{url:n+"/",method:"GET"},(function(e,n){if(e)return t(e);var r=n&&n.ListAllMyBucketsResult&&n.ListAllMyBucketsResult.Buckets&&n.ListAllMyBucketsResult.Buckets.Bucket||[];r=l.isArray(r)?r:[r],t(null,{Buckets:r,statusCode:n.statusCode,headers:n.headers})}))},putBucket:function(e,t){var n=this,r={};r["x-cos-acl"]=e.ACL,r["x-cos-grant-read"]=e.GrantRead,r["x-cos-grant-write"]=e.GrantWrite,r["x-cos-grant-read-acp"]=e.GrantReadAcp,r["x-cos-grant-write-acp"]=e.GrantWriteAcp,r["x-cos-grant-full-control"]=e.GrantFullControl,s.call(this,{method:"PUT",Bucket:e.Bucket,Region:e.Region,headers:r},(function(r,o){if(r)return t(r);var a=i({domain:n.options.Domain,bucket:e.Bucket,region:e.Region,isLocation:!0});t(null,{Location:a,statusCode:o.statusCode,headers:o.headers})}))},getBucket:function(e,t){var n={};n.prefix=e.Prefix,n.delimiter=e.Delimiter,n.marker=e.Marker,n["max-keys"]=e.MaxKeys,n["encoding-type"]=e.EncodingType,s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,qs:n},(function(e,n){if(e)return t(e);var r=n.ListBucketResult||{},o=r.Contents||[],i=r.CommonPrefixes||[];o=l.isArray(o)?o:[o],i=l.isArray(i)?i:[i];var a=l.clone(r);l.extend(a,{Contents:o,CommonPrefixes:i,statusCode:n.statusCode,headers:n.headers}),t(null,a)}))},headBucket:function(e,t){s.call(this,{Bucket:e.Bucket,Region:e.Region,headers:e.Headers,method:"HEAD"},(function(e,n){t(e,n)}))},deleteBucket:function(e,t){s.call(this,{Bucket:e.Bucket,Region:e.Region,headers:e.Headers,method:"DELETE"},(function(e,n){return e&&204===e.statusCode?t(null,{statusCode:e.statusCode}):e?t(e):void t(null,{statusCode:n.statusCode,headers:n.headers})}))},getBucketAcl:function(e,t){s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,action:"acl"},(function(e,n){if(e)return t(e);var o=n.AccessControlPolicy||{},i=o.Owner||{},a=o.AccessControlList.Grant||[];a=l.isArray(a)?a:[a];var s=r(o);n.headers&&n.headers["x-cos-acl"]&&(s.ACL=n.headers["x-cos-acl"]),s=l.extend(s,{Owner:i,Grants:a,statusCode:n.statusCode,headers:n.headers}),t(null,s)}))},putBucketAcl:function(e,t){var n=e.Headers,r="";if(e.AccessControlPolicy){var i=l.clone(e.AccessControlPolicy||{}),a=i.Grants||i.Grant;a=l.isArray(a)?a:[a],delete i.Grant,delete i.Grants,i.AccessControlList={Grant:a},r=l.json2xml({AccessControlPolicy:i}),n["Content-Type"]="application/xml",n["Content-MD5"]=l.binaryBase64(l.md5(r))}l.each(n,(function(e,t){0===t.indexOf("x-cos-grant-")&&(n[t]=o(n[t]))})),s.call(this,{method:"PUT",Bucket:e.Bucket,Region:e.Region,headers:n,action:"acl",body:r},(function(e,n){if(e)return t(e);t(null,{statusCode:n.statusCode,headers:n.headers})}))},getBucketCors:function(e,t){s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,action:"cors"},(function(e,n){if(e)if(404===e.statusCode&&e.error&&"NoSuchCORSConfiguration"===e.error.Code){var r={CORSRules:[],statusCode:e.statusCode};e.headers&&(r.headers=e.headers),t(null,r)}else t(e);else{var o=n.CORSConfiguration||{},i=o.CORSRules||o.CORSRule||[];i=l.clone(l.isArray(i)?i:[i]),l.each(i,(function(e){l.each(["AllowedOrigin","AllowedHeader","AllowedMethod","ExposeHeader"],(function(t,n){var r=t+"s",o=e[r]||e[t]||[];delete e[t],e[r]=l.isArray(o)?o:[o]}))})),t(null,{CORSRules:i,statusCode:n.statusCode,headers:n.headers})}}))},putBucketCors:function(e,t){var n=(e.CORSConfiguration||{}).CORSRules||e.CORSRules||[];n=l.clone(l.isArray(n)?n:[n]),l.each(n,(function(e){l.each(["AllowedOrigin","AllowedHeader","AllowedMethod","ExposeHeader"],(function(t,n){var r=t+"s",o=e[r]||e[t]||[];delete e[r],e[t]=l.isArray(o)?o:[o]}))}));var r=l.json2xml({CORSConfiguration:{CORSRule:n}}),o=e.Headers;o["Content-Type"]="application/xml",o["Content-MD5"]=l.binaryBase64(l.md5(r)),s.call(this,{method:"PUT",Bucket:e.Bucket,Region:e.Region,body:r,action:"cors",headers:o},(function(e,n){if(e)return t(e);t(null,{statusCode:n.statusCode,headers:n.headers})}))},deleteBucketCors:function(e,t){s.call(this,{method:"DELETE",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,action:"cors"},(function(e,n){return e&&204===e.statusCode?t(null,{statusCode:e.statusCode}):e?t(e):void t(null,{statusCode:n.statusCode||e.statusCode,headers:n.headers})}))},getBucketLocation:function(e,t){s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,action:"location"},(function(e,n){if(e)return t(e);t(null,n)}))},putBucketTagging:function(e,t){var n=e.Tagging||{},r=n.TagSet||n.Tags||e.Tags||[];r=l.clone(l.isArray(r)?r:[r]);var o=l.json2xml({Tagging:{TagSet:{Tag:r}}}),i=e.Headers;i["Content-Type"]="application/xml",i["Content-MD5"]=l.binaryBase64(l.md5(o)),s.call(this,{method:"PUT",Bucket:e.Bucket,Region:e.Region,body:o,action:"tagging",headers:i},(function(e,n){return e&&204===e.statusCode?t(null,{statusCode:e.statusCode}):e?t(e):void t(null,{statusCode:n.statusCode,headers:n.headers})}))},getBucketTagging:function(e,t){s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,action:"tagging"},(function(e,n){if(e)if(404!==e.statusCode||!e.error||"Not Found"!==e.error&&"NoSuchTagSet"!==e.error.Code)t(e);else{var r={Tags:[],statusCode:e.statusCode};e.headers&&(r.headers=e.headers),t(null,r)}else{var o=[];try{o=n.Tagging.TagSet.Tag||[]}catch(e){}o=l.clone(l.isArray(o)?o:[o]),t(null,{Tags:o,statusCode:n.statusCode,headers:n.headers})}}))},deleteBucketTagging:function(e,t){s.call(this,{method:"DELETE",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,action:"tagging"},(function(e,n){return e&&204===e.statusCode?t(null,{statusCode:e.statusCode}):e?t(e):void t(null,{statusCode:n.statusCode,headers:n.headers})}))},getBucketPolicy:function(e,t){s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,action:"policy",rawBody:!0},(function(e,n){if(e)return t(e.statusCode&&403===e.statusCode?{ErrorStatus:"Access Denied"}:e.statusCode&&405===e.statusCode?{ErrorStatus:"Method Not Allowed"}:e.statusCode&&404===e.statusCode?{ErrorStatus:"Policy Not Found"}:e);var r={};try{r=JSON.parse(n.body)}catch(e){}t(null,{Policy:r,statusCode:n.statusCode,headers:n.headers})}))},putBucketPolicy:function(e,t){var n=e.Policy,r=n;try{"string"==typeof n?n=JSON.parse(r):r=JSON.stringify(n)}catch(e){t({error:"Policy format error"})}var o=e.Headers;o["Content-Type"]="application/json",o["Content-MD5"]=l.binaryBase64(l.md5(r)),s.call(this,{method:"PUT",Bucket:e.Bucket,Region:e.Region,action:"policy",body:l.isBrowser?r:n,headers:o,json:!0},(function(e,n){return e&&204===e.statusCode?t(null,{statusCode:e.statusCode}):e?t(e):void t(null,{statusCode:n.statusCode,headers:n.headers})}))},getBucketLifecycle:function(e,t){s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,action:"lifecycle"},(function(e,n){if(e)if(404===e.statusCode&&e.error&&"NoSuchLifecycleConfiguration"===e.error.Code){var r={Rules:[],statusCode:e.statusCode};e.headers&&(r.headers=e.headers),t(null,r)}else t(e);else{var o=[];try{o=n.LifecycleConfiguration.Rule||[]}catch(e){}o=l.clone(l.isArray(o)?o:[o]),t(null,{Rules:o,statusCode:n.statusCode,headers:n.headers})}}))},putBucketLifecycle:function(e,t){var n=(e.LifecycleConfiguration||{}).Rules||[];n=l.clone(n);var r=l.json2xml({LifecycleConfiguration:{Rule:n}}),o=e.Headers;o["Content-Type"]="application/xml",o["Content-MD5"]=l.binaryBase64(l.md5(r)),s.call(this,{method:"PUT",Bucket:e.Bucket,Region:e.Region,body:r,action:"lifecycle",headers:o},(function(e,n){return e&&204===e.statusCode?t(null,{statusCode:e.statusCode}):e?t(e):void t(null,{statusCode:n.statusCode,headers:n.headers})}))},deleteBucketLifecycle:function(e,t){s.call(this,{method:"DELETE",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,action:"lifecycle"},(function(e,n){return e&&204===e.statusCode?t(null,{statusCode:e.statusCode}):e?t(e):void t(null,{statusCode:n.statusCode,headers:n.headers})}))},putBucketVersioning:function(e,t){if(e.VersioningConfiguration){var n=e.VersioningConfiguration||{},r=l.json2xml({VersioningConfiguration:n}),o=e.Headers;o["Content-Type"]="application/xml",o["Content-MD5"]=l.binaryBase64(l.md5(r)),s.call(this,{method:"PUT",Bucket:e.Bucket,Region:e.Region,body:r,action:"versioning",headers:o},(function(e,n){return e&&204===e.statusCode?t(null,{statusCode:e.statusCode}):e?t(e):void t(null,{statusCode:n.statusCode,headers:n.headers})}))}else t({error:"lack of param VersioningConfiguration"})},getBucketVersioning:function(e,t){s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,action:"versioning"},(function(e,n){e||(!n.VersioningConfiguration&&(n.VersioningConfiguration={}),!n.VersioningConfiguration.MFADelete&&(n.VersioningConfiguration.MFADelete="Disabled"),!n.VersioningConfiguration.Status&&(n.VersioningConfiguration.Status="Disabled")),t(e,n)}))},putBucketReplication:function(e,t){var n=l.clone(e.ReplicationConfiguration);n.Rule=n.Rules,delete n.Rules;var r=l.json2xml({ReplicationConfiguration:n}),o=e.Headers;o["Content-Type"]="application/xml",o["Content-MD5"]=l.binaryBase64(l.md5(r)),s.call(this,{method:"PUT",Bucket:e.Bucket,Region:e.Region,body:r,action:"replication",headers:o},(function(e,n){return e&&204===e.statusCode?t(null,{statusCode:e.statusCode}):e?t(e):void t(null,{statusCode:n.statusCode,headers:n.headers})}))},getBucketReplication:function(e,t){s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,action:"replication"},(function(e,n){if(e)if(404!==e.statusCode||!e.error||"Not Found"!==e.error&&"ReplicationConfigurationnotFoundError"!==e.error.Code)t(e);else{var r={ReplicationConfiguration:{Rules:[]},statusCode:e.statusCode};e.headers&&(r.headers=e.headers),t(null,r)}else e||!n.ReplicationConfiguration&&(n.ReplicationConfiguration={}),t(e,n)}))},deleteBucketReplication:function(e,t){s.call(this,{method:"DELETE",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,action:"replication"},(function(e,n){return e&&204===e.statusCode?t(null,{statusCode:e.statusCode}):e?t(e):void t(null,{statusCode:n.statusCode,headers:n.headers})}))},getObject:function(e,t){var n,r={};r["response-content-type"]=e.ResponseContentType,r["response-content-language"]=e.ResponseContentLanguage,r["response-expires"]=e.ResponseExpires,r["response-cache-control"]=e.ResponseCacheControl,r["response-content-disposition"]=e.ResponseContentDisposition,r["response-content-encoding"]=e.ResponseContentEncoding,n=l.isBrowser?"string":"buffer",s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,Key:e.Key,VersionId:e.VersionId,headers:e.Headers,qs:r,rawBody:!0},(function(r,o){if(r){var i=r.statusCode;return e.Headers["If-Modified-Since"]&&i&&304===i?t(null,{NotModified:!0}):t(r)}var a={};"string"===n&&(a.Body=o.body),l.extend(a,{statusCode:o.statusCode,headers:o.headers}),t(null,a)}))},headObject:function(e,t){s.call(this,{method:"HEAD",Bucket:e.Bucket,Region:e.Region,Key:e.Key,VersionId:e.VersionId,headers:e.Headers},(function(n,r){if(n){var o=n.statusCode;return e.Headers["If-Modified-Since"]&&o&&304===o?t(null,{NotModified:!0,statusCode:o}):t(n)}t(null,r)}))},listObjectVersions:function(e,t){s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,qs:{prefix:e.Prefix},action:"versions"},(function(e,n){if(e)return t(e);var r=n.ListVersionsResult||{},o=r.DeleteMarker||[];o=l.isArray(o)?o:[o];var i=r.Version||[];i=l.isArray(i)?i:[i];var a=l.clone(r);delete a.DeleteMarker,delete a.Version,l.extend(a,{DeleteMarkers:o,Versions:i,statusCode:n.statusCode,headers:n.headers}),t(null,a)}))},putObject:function(e,t){var n=this,r=e.Headers,o=e.Body;o&&"string"==typeof o?(r["Content-Length"]=o.length,s.call(this,{TaskId:e.TaskId,method:"PUT",Bucket:e.Bucket,Region:e.Region,Key:e.Key,headers:r,body:o},(function(r,o){if(r)return t(r);if(o&&o.headers&&o.headers.etag){var a=i({protocol:n.options.Protocol,domain:n.options.Domain,bucket:e.Bucket,region:e.Region,object:e.Key});return t(null,{Location:a,ETag:o.headers.etag,statusCode:o.statusCode,headers:o.headers})}t(null,o)}))):t({error:"params body format error, Only allow Buffer, Stream, Blob."})},postObject:function(e,t){var n=this,r={};r["Cache-Control"]=e.CacheControl,r["Content-Disposition"]=e.ContentDisposition,r["Content-Encoding"]=e.ContentEncoding,r["Content-MD5"]=e.ContentMD5,r["Content-Length"]=e.ContentLength,r["Content-Type"]=e.ContentType,r.Expect=e.Expect,r.Expires=e.Expires,r["x-cos-acl"]=e.ACL,r["x-cos-grant-read"]=e.GrantRead,r["x-cos-grant-write"]=e.GrantWrite,r["x-cos-grant-full-control"]=e.GrantFullControl,r["x-cos-storage-class"]=e.StorageClass;var o=e.FilePath;for(var a in e)(a.indexOf("x-cos-meta-")>-1||a.indexOf("Vod-Forward-Cos")>-1)&&(r[a]=e[a]);var c=l.throttleOnProgress.call(n,r["Content-Length"],e.onProgress);s.call(this,{method:"POST",Bucket:e.Bucket,Region:e.Region,Key:e.Key,headers:r,filePath:o,onProgress:c},(function(r,o){if(c(null,!0),r)return t(r);if(o){var a=i({protocol:n.options.Protocol,domain:n.options.Domain,bucket:e.Bucket,region:e.Region,object:e.Key});return t(null,{Location:a,statusCode:o.statusCode})}t(null,o)}))},deleteObject:function(e,t){s.call(this,{method:"DELETE",Bucket:e.Bucket,Region:e.Region,Key:e.Key,headers:e.Headers,VersionId:e.VersionId},(function(e,n){if(e){var r=e.statusCode;return r&&204===r?t(null,{statusCode:r}):r&&404===r?t(null,{BucketNotFound:!0,statusCode:r}):t(e)}t(null,{statusCode:n.statusCode,headers:n.headers})}))},getObjectAcl:function(e,t){s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,Key:e.Key,headers:e.Headers,action:"acl"},(function(e,n){if(e)return t(e);var o=n.AccessControlPolicy||{},i=o.Owner||{},a=o.AccessControlList&&o.AccessControlList.Grant||[];a=l.isArray(a)?a:[a];var s=r(o);n.headers&&n.headers["x-cos-acl"]&&(s.ACL=n.headers["x-cos-acl"]),s=l.extend(s,{Owner:i,Grants:a,statusCode:n.statusCode,headers:n.headers}),t(null,s)}))},putObjectAcl:function(e,t){var n=e.Headers,r="";if(e.AccessControlPolicy){var i=l.clone(e.AccessControlPolicy||{}),a=i.Grants||i.Grant;a=l.isArray(a)?a:[a],delete i.Grant,delete i.Grants,i.AccessControlList={Grant:a},r=l.json2xml({AccessControlPolicy:i}),n["Content-Type"]="application/xml",n["Content-MD5"]=l.binaryBase64(l.md5(r))}l.each(n,(function(e,t){0===t.indexOf("x-cos-grant-")&&(n[t]=o(n[t]))})),s.call(this,{method:"PUT",Bucket:e.Bucket,Region:e.Region,Key:e.Key,action:"acl",headers:n,body:r},(function(e,n){if(e)return t(e);t(null,{statusCode:n.statusCode,headers:n.headers})}))},optionsObject:function(e,t){var n=e.Headers;n.Origin=e.Origin,n["Access-Control-Request-Method"]=e.AccessControlRequestMethod,n["Access-Control-Request-Headers"]=e.AccessControlRequestHeaders,s.call(this,{method:"OPTIONS",Bucket:e.Bucket,Region:e.Region,Key:e.Key,headers:n},(function(e,n){if(e)return e.statusCode&&403===e.statusCode?t(null,{OptionsForbidden:!0,statusCode:e.statusCode}):t(e);var r=n.headers||{};t(null,{AccessControlAllowOrigin:r["access-control-allow-origin"],AccessControlAllowMethods:r["access-control-allow-methods"],AccessControlAllowHeaders:r["access-control-allow-headers"],AccessControlExposeHeaders:r["access-control-expose-headers"],AccessControlMaxAge:r["access-control-max-age"],statusCode:n.statusCode,headers:n.headers})}))},putObjectCopy:function(e,t){s.call(this,{method:"PUT",Bucket:e.Bucket,Region:e.Region,Key:e.Key,VersionId:e.VersionId,headers:e.Headers},(function(e,n){if(e)return t(e);var r=l.clone(n.CopyObjectResult||{});l.extend(r,{statusCode:n.statusCode,headers:n.headers}),t(null,r)}))},restoreObject:function(e,t){var n=e.Headers;if(e.RestoreRequest){var r=e.RestoreRequest||{},o=l.json2xml({RestoreRequest:r});n["Content-Type"]="application/xml",n["Content-MD5"]=l.binaryBase64(l.md5(o)),s.call(this,{method:"POST",Bucket:e.Bucket,Region:e.Region,Key:e.Key,VersionId:e.VersionId,body:o,action:"restore",headers:n},(function(e,n){t(e,n)}))}else t({error:"lack of param RestoreRequest"})},deleteMultipleObject:function(e,t){var n=e.Objects||{},r=e.Quiet,o=l.json2xml({Delete:{Object:n,Quiet:r||!1}}),i=e.Headers;i["Content-Type"]="application/xml",i["Content-MD5"]=l.binaryBase64(l.md5(o)),s.call(this,{method:"POST",Bucket:e.Bucket,Region:e.Region,body:o,action:"delete",headers:i},(function(e,n){if(e)return t(e);var r=n.DeleteResult||{},o=r.Deleted||[],i=r.Error||[];o=l.isArray(o)?o:[o],i=l.isArray(i)?i:[i];var a=l.clone(r);l.extend(a,{Error:i,Deleted:o,statusCode:n.statusCode,headers:n.headers}),t(null,a)}))},uploadPartCopy:function(e,t){s.call(this,{method:"PUT",Bucket:e.Bucket,Region:e.Region,Key:e.Key,VersionId:e.VersionId,qs:{partNumber:e.PartNumber,uploadId:e.UploadId},headers:e.Headers},(function(e,n){if(e)return t(e);var r=l.clone(n.CopyPartResult||{});l.extend(r,{statusCode:n.statusCode,headers:n.headers}),t(null,r)}))},multipartInit:function(e,t){s.call(this,{method:"POST",Bucket:e.Bucket,Region:e.Region,Key:e.Key,action:"uploads",headers:e.Headers},(function(e,n){return e?t(e):(n=l.clone(n||{}))&&n.InitiateMultipartUploadResult?t(null,l.extend(n.InitiateMultipartUploadResult,{statusCode:n.statusCode,headers:n.headers})):void t(null,n)}))},multipartComplete:function(e,t){for(var n=this,r=e.UploadId,o=e.Parts,a=0,c=o.length;a<c;a++)0!==o[a].ETag.indexOf('"')&&(o[a].ETag='"'+o[a].ETag+'"');var u=l.json2xml({CompleteMultipartUpload:{Part:o}}),d=e.Headers;d["Content-Type"]="application/xml",d["Content-MD5"]=l.binaryBase64(l.md5(u)),s.call(this,{method:"POST",Bucket:e.Bucket,Region:e.Region,Key:e.Key,qs:{uploadId:r},body:u,headers:d},(function(r,o){if(r)return t(r);var a=i({protocol:n.options.Protocol,domain:n.options.Domain,bucket:e.Bucket,region:e.Region,object:e.Key,isLocation:!0}),s=o.CompleteMultipartUploadResult||{},c=l.extend(s,{Location:a,statusCode:o.statusCode,headers:o.headers});t(null,c)}))},multipartList:function(e,t){var n={};n.delimiter=e.Delimiter,n["encoding-type"]=e.EncodingType,n.prefix=e.Prefix,n["max-uploads"]=e.MaxUploads,n["key-marker"]=e.KeyMarker,n["upload-id-marker"]=e.UploadIdMarker,n=l.clearKey(n),s.call(this,{method:"GET",Bucket:e.Bucket,Region:e.Region,headers:e.Headers,qs:n,action:"uploads"},(function(e,n){if(e)return t(e);if(n&&n.ListMultipartUploadsResult){var r=n.ListMultipartUploadsResult.Upload||[],o=n.ListMultipartUploadsResult.CommonPrefixes||[];o=l.isArray(o)?o:[o],r=l.isArray(r)?r:[r],n.ListMultipartUploadsResult.Upload=r,n.ListMultipartUploadsResult.CommonPrefixes=o}var i=l.clone(n.ListMultipartUploadsResult||{});l.extend(i,{statusCode:n.statusCode,headers:n.headers}),t(null,i)}))},getObjectUrl:function(e,t){var n=i({protocol:this.options.Protocol,domain:this.options.Domain,bucket:e.Bucket,region:e.Region,object:e.Key});if(void 0!==e.Sign&&!e.Sign)return t(null,{Url:n}),n;var r=a.call(this,{Bucket:e.Bucket||"",Region:e.Region||"",Method:e.Method||"get",Key:e.Key},(function(e){if(t){var r={Url:n+"?sign="+encodeURIComponent(e.Authorization)};e.XCosSecurityToken&&(r.XCosSecurityToken=e.XCosSecurityToken),e.ClientIP&&(r.ClientIP=e.ClientIP),e.ClientUA&&(r.ClientUA=e.ClientUA),e.Token&&(r.Token=e.Token),setTimeout((function(){t(null,r)}))}}));return r?n+"?sign="+encodeURIComponent(r):n},getAuth:function(e){return l.getAuth({SecretId:e.SecretId||this.options.SecretId||"",SecretKey:e.SecretKey||this.options.SecretKey||"",Method:e.Method,Key:e.Key,Query:e.Query,Headers:e.Headers,Expires:e.Expires})}};l.each(d,(function(e,n){t[n]=l.apiWrapper(n,e)}))},function(e,t,n){var r=n(0);e.exports.init=function(e){var t=[],n={},o=0,i=0,a={};r.each(["postObject"],(function(t){a[t]=e[t],e[t]=function(n,r){e._addTask(t,n,r)}}));var s=function(e){var t={id:e.id,Bucket:e.Bucket,Region:e.Region,Key:e.Key,FilePath:e.FilePath,state:e.state,loaded:e.loaded,size:e.size,speed:e.speed,percent:e.percent,hashPercent:e.hashPercent};return e.FilePath&&(t.FilePath=e.FilePath),t},c=function(){e.emit("list-update",{list:r.map(t,s)})},u=function n(){if(i<t.length&&o<e.options.FileParallelLimit){var r=t[i];"waiting"===r.state&&(o++,r.state="checking",!r.params.UploadData&&(r.params.UploadData={}),a[r.api].call(e,r.params,(function(e,t){"checking"!==r.state&&"uploading"!==r.state||(r.state=e?"error":"success",o--,n(),r.callback&&r.callback(e,t),"success"===r.state&&(delete r.params,delete r.callback))})),c()),i++,n()}},l=function(t,r){var i=n[t];if(i){var a=i&&"waiting"===i.state,s=i&&("checking"===i.state||"uploading"===i.state);if(a||s||"canceled"===r&&"paused"===i.state){if("paused"===r&&i.params.Body&&"function"==typeof i.params.Body.pipe)return void console.error("stream not support pause");i.state=r,e.emit("inner-kill-task",{TaskId:t}),c(),s&&(o--,u()),"canceled"===r&&(delete i.params,delete i.callback)}}};e._addTasks=function(t){r.each(t,(function(t){t.params.IgnoreAddEvent=!0,e._addTask(t.api,t.params,t.callback)})),c()},e._addTask=function(o,i,a){var s,l=r.uuid();i.TaskReady&&i.TaskReady(l),i.Body&&i.Body.size?s=i.Body.size:i.Body&&i.Body.length?s=i.Body.length:void 0!==i.ContentLength&&(s=i.ContentLength),void 0===i.ContentLength&&(i.ContentLength=s),i.TaskId=l;var d={params:i,callback:a,api:o,index:t.length,id:l,Bucket:i.Bucket,Region:i.Region,Key:i.Key,FilePath:i.FilePath||"",state:"waiting",loaded:0,size:s,speed:0,percent:0,hashPercent:0},f=i.onHashProgress;i.onHashProgress=function(t){e._isRunningTask(d.id)&&(d.hashPercent=t.percent,f&&f(t),c())};var h=i.onProgress;return i.onProgress=function(t){e._isRunningTask(d.id)&&("checking"===d.state&&(d.state="uploading"),d.loaded=t.loaded,d.speed=t.speed,d.percent=t.percent,h&&h(t),c())},t.push(d),n[l]=d,!i.IgnoreAddEvent&&c(),u(),l},e._isRunningTask=function(e){var t=n[e];return!(!t||"checking"!==t.state&&"uploading"!==t.state)},e.getTaskList=function(){return r.map(t,s)},e.cancelTask=function(e){l(e,"canceled")},e.pauseTask=function(e){l(e,"paused")},e.restartTask=function(e){var t=n[e];!t||"paused"!==t.state&&"error"!==t.state||(t.state="waiting",c(),i=Math.min(i,t.index),u())}}}])},function(e,t){var n={getType:function(e){return null===e?"null":void 0===e?"undefined":Object.prototype.toString.call(e).slice(8,-1).toLowerCase()},isFunction:function(e){return!e||"function"===this.getType(e)},getFileMessage:function(e,t){var n={};return n.tempFilePath=e.tempFilePath,n.type=e.tempFilePath.substring(e.tempFilePath.lastIndexOf(".")+1),n.name="string"==typeof t?t:"来自小程序",n.size=e.size,n}};e.exports=n},function(e,t){t.UploaderEvent={video_progress:"video_progress",media_progress:"media_progress"}}])); 
 			}); 
		define("packages/dp-wxapp-review/module_pool/content/cal_length.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={getLength:function(e){var t={text:e,symbolPattern:/[\*\.\?\+\$\^\[\]\(\)\{\}\|\\\/\-,!:@";'~<>&`#%_=，。？！：、…“”；‘’～（）《》〈〉〔〕［］【】—·｀￥ˇ•｛｝ˉ¨．｜〃‖々「」『』〖〗∶＇＂／＊＆＼＃＄％︿＿＋－＝＜╳︵︶︹︺﹀︴﹌﹉﹊﹍﹎╭╮╰╯︽︾﹁﹂﹃﹄﹏﹋‥︷︸«»︻︼℡™ŠÕ©®‡†♂♀§№☆★♡●Θ○◎⊙◆◇▲▼△▽□■※▪〓¤°Ψ∮⊕卍卐￣―￡×÷≈≡≠±√≤≥＞≮≯∷╱╲∫∝∞∧∨∑∏∪∩∈∵∴⊥∥∠⌒≌∽≒≦≧½¼¾⅛⅜⅝⅞Ｆ′″º℃Å￠℉‰ℓ㏄㎜㎝㎞㎡㎎㎏Ω²³↖↑↗←↹→↙↓↘εз┌┘･゜ﾟ◐‿◑̀⌄́ìí☻⁄ω‾᷄⁻̫᷅˵つДノʕᴥʔᶘᵒᶅ♪∀ェ┻━´⊂⊃┍┎┏┐┑┒┓─┄┈├┝┞┟┠┢┣│┆┊┬┭┮┯┰┱┲┳┼┽┾┿╀╁╂└┕┖┗┙┚┛┅┉┤┥┦┧┨┩┪┫┴┵┶┷┸┹┺╄╅╆╇╈╉╊╋‵€〒☉〇▓◣◥◢◤㊣＠ξζ①ㄨ╬▂▃▄▅▆▇█▁╝╚╔╗═╓╩⊿＾┡╃﹢﹣﹤﹥∟㏒㏑㏎㏕℅£ˊˋ]{1,}/g,emojiSymbolPattern:/([\uD800-\uDBFF\uDC00-\uDFFF\u200D]){2,}/g,blackPattern:/(\s|\t|\r|\n)+/g,customExpressionPattern:/((\[微笑\])|(\[撇嘴\])|(\[色\])|(\[发呆\])|(\[得意\])|(\[流泪\])|(\[害羞\])|(\[闭嘴\])|(\[睡\])|(\[大哭\])|(\[尴尬\])|(\[发怒\])|(\[调皮\])|(\[呲牙\])|(\[惊讶\])|(\[难过\])|(\[囧\])|(\[抓狂\])|(\[吐\])|(\[偷笑\])|(\[愉快\])|(\[白眼\])|(\[傲慢\])|(\[困\])|(\[惊恐\])|(\[流汗\])|(\[憨笑\])|(\[悠闲\])|(\[奋斗\])|(\[咒骂\])|(\[疑问\])|(\[嘘\])|(\[晕\])|(\[衰\])|(\[骷髅\])|(\[敲打\])|(\[再见\])|(\[擦汗\])|(\[抠鼻\])|(\[鼓掌\])|(\[坏笑\])|(\[左哼哼\])|(\[右哼哼\])|(\[哈欠\])|(\[鄙视\])|(\[委屈\])|(\[快哭了\])|(\[阴险\])|(\[亲亲\])|(\[可怜\])|(\[菜刀\])|(\[西瓜\])|(\[啤酒\])|(\[咖啡\])|(\[猪头\])|(\[玫瑰\])|(\[凋谢\])|(\[嘴唇\])|(\[爱心\])|(\[心碎\])|(\[蛋糕\])|(\[炸弹\])|(\[便便\])|(\[月亮\])|(\[太阳\])|(\[拥抱\])|(\[强\])|(\[弱\])|(\[握手\])|(\[胜利\])|(\[抱拳\])|(\[勾引\])|(\[拳头\])|(\[OK\])|(\[跳跳\])|(\[发抖\])|(\[怄火\])|(\[转圈\])|(\[笑脸\])|(\[生病\])|(\[笑哭\])|(\[吐舌\])|(\[懵逼\])|(\[失望\])|(\[呵呵\])|(\[嘿哈\])|(\[捂脸\])|(\[奸笑\])|(\[机智\])|(\[皱眉\])|(\[耶\])|(\[鬼脸\])|(\[双手合十\])|(\[加油\])|(\[礼物\])|(\[礼花\])|(\[红包\])|(\[开心\])|(\[惊叹\])|(\[馋\])|(\[自拍\])|(\[叹气\])|(\[爱\])|(\[种草\])|(\[拔草\])|(\[1人食\])|(\[6\])|(\[火锅\])|(\[寿司\])|(\[汉堡\])|(\[米饭\])|(\[爆米花\])|(\[糖果\])|(\[牛排\])|(\[面包\])|(\[鸭子\])|(\[K歌\])|(\[婴儿\])|(\[指甲油\])|(\[化妆镜\])|(\[口红\])|(\[钻石\])|(\[发廊\])|(\[吹风机\])|(\[美甲\])|(\[面膜\])){1,}/g};return t.text.replace(t.blackPattern,"").replace(t.customExpressionPattern," ").replace(t.symbolPattern,"。").replace(t.emojiSymbolPattern," ").replace(/\s{1,}/g,"22").length}}; 
 			}); 
		define("packages/dp-wxapp-review/module_pool/data_center_const.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={SCORE_DATA:"__ugc_score_data__",PIC_EXIF_DATA:"__picture_exif_data__",ANONYMOUS_DATA:"__ugc_anonymous_data__",NICK_MODIFY_DATA:"__ugc_can_modify_nickname_data__",SUPPORT_ANONYMOUS:"__ugc_support_anonymous__",SUPPORT_NICKNAME:"__ugc_support_nickname__",SCHEMA_CUSTOM_STAR:"__schema_userdata_custom_star__"}; 
 			}); 
		define("packages/dp-wxapp-review/module_pool/module_mapping.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/objectSpread2"),c=[{clazz:"ugc_recommend_module",type:"UGCBaseRecommendSection",path:"recommend_dish/recommend_dish",alias:"recommend_dish"},{clazz:"ugc_score_module",type:"UGCScoreSection",path:"score/score",alias:"score"},{clazz:"ugc_certificate_module",type:"ReviewCertificateSection",path:"upload_consume/upload_consume",alias:"upload_consume"},{type:"ReviewMediaSection",clazz:"review_media_module",path:"upload_pic/upload_pic",alias:"upload_pic"},{type:"UGCPriceSection",clazz:"ugc_price_module",path:"price/avg_price",alias:"price"},{clazz:"ugc_content_module",type:"UGCContentSection",path:"content/review_content",alias:"content"},{clazz:"ugc_header_module",type:"ReviewHeaderSection",path:"banner/banner",alias:"banner"},{clazz:"ugc_title_module",type:"UGCTitleSection",path:"title/title",alias:"title"},{clazz:"ugc_anonymous_module",type:"UGCAnonymousSection",path:"anonymous/anonymous",alias:"anonymous"},{clazz:"ugc_commontag_module",type:"CommonTagSection",path:"common_tag/common_tag",alias:"common_tag"},{clazz:"ugc_recommend_name_module",type:"ReviewRecommendNameSection",path:"nick_name/nick_name",alias:"nick_name"}],o=c.reduce((function(c,o){return a(a({},c),{},e({},o.alias,o))}),{});module.exports={MODULE_POOL:o,SUPPORT_MODULES:c}; 
 			}); 
		define("packages/dp-wxapp-review/module_pool/ugc_base_behavior.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../dp-wxapp-review/data_factory/ugc_spec_event"),t=require("../dp-wxapp-review/image_preloader").preload,n=Behavior({properties:{sectionConfig:{type:Object,value:void 0},baseInfo:{type:Object,value:void 0},userData:{type:Object,value:void 0},sectionKey:{type:String,value:void 0},sectionType:{type:String,value:void 0},sectionClass:{type:String,value:void 0}},data:{},methods:{sectionKey:function(){return this.properties.sectionKey},sectionType:function(){return this.properties.sectionType},sectionClass:function(){return this.properties.sectionClass},userData:function(){return this.properties&&this.properties.userData||{}},sectionConfig:function(){return this.properties&&this.properties.sectionConfig||{}},baseInfo:function(){return this.properties&&this.properties.baseInfo||{}},canSubmit:function(){return!0},getHintMsg:function(){},isInProcess:function(){return!1},processNotice:function(){},notifyEvent:function(e,t,n){this.host.eventBus.notify(e,t,n)},registerEvent:function(e,t,n){this.host.eventBus.register(e,t,n)},unregisterEvent:function(e,t,n){this.host.eventBus.unregister(e,t,n)},updateDataCenter:function(e,t){this.host.dataCenter&&this.host.dataCenter.dataUpdate(e,t)},getFromDataCenter:function(e){return this.host.dataCenter&&this.host.dataCenter["$".concat(e)]},userValueType:function(){return this.userData().valueType||""},scrollToTop:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];this.host.scrollToTop(this.sectionKey(),e)},subscribeDataChanged:function(e,t){var n={eventId:43002,callback:function(n,i){43002===n&&i&&i.field===e&&t({key:i.field,from:i.oldData,to:i.newData})},refer:"".concat(this.properties.sectionKey,"_").concat(e)};this.registerEvent(n.eventId,n.callback,n.refer)},save:function(t){var n=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];this.properties.userData=Object.assign(t,{valueType:this.userValueType()}),this.notifyEvent(e.APPLY_USER_DATA_CHENGED,{userData:this.userData(),sectionKey:this.sectionKey(),sectionType:this.sectionType(),sectionClass:this.sectionClass(),disableLog:this.disableUserDataChangeLog(),userTrigger:n},"".concat(this.sectionType(),"_").concat(this.sectionClass(),"_").concat(this.sectionKey()))},preloadImage:function(e){t(e)},disableUserDataChangeLog:function(){return!1},onDialogShow:function(e){},onDialogDismiss:function(e){},onDialogConfirmClick:function(e){},onDialogCancelClick:function(e){},onDialogCloseClick:function(e){},componentLifecycleEvent:function(e){this.triggerEvent("component-lifecycle",{event:e,id:this.sectionKey(),type:this.sectionClass()},{bubbles:!1,composed:!1})}},created:function(){this.componentLifecycleEvent("onComponentCreated")},attached:function(){this.componentLifecycleEvent("onComponentAttached")},ready:function(){this.componentLifecycleEvent("onComponentReady")},moved:function(){this.componentLifecycleEvent("onComponentMoved")},detached:function(){this.componentLifecycleEvent("onComponentDetached")}});exports.base=n; 
 			}); 
		define("packages/dp-wxapp-review/page_induction/@mtfe/horn-sdk/dist/mp-lite.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/typeof");require("../../../../../../@babel/runtime/helpers/Objectvalues");var t=require("../../../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../../../@babel/runtime/helpers/createClass"),n=function(){function e(){t(this,e),this.obj={}}return r(e,[{key:"set",value:function(e,t){this.obj[e]=t}},{key:"get",value:function(e){return this.obj[e]}},{key:"values",value:function(){return Object.values(this.obj)}},{key:"delete",value:function(e){delete this.obj[e]}},{key:"has",value:function(e){return this.obj.hasOwnProperty(e)}},{key:"clear",value:function(){this.obj={}}},{key:"size",value:function(){return Object.keys(this.obj).length}}]),e}(),i=function(){function e(){t(this,e),this.MAX_LENGTH=10,this.cache=new n,this.keyWeights={}}return r(e,[{key:"set",value:function(e,t){this.initKeyWeight(e),this.cache.set(e,t)}},{key:"has",value:function(e){return this.cache.has(e)}},{key:"get",value:function(e){return this.updateKeyWeight(e),this.cache.get(e)}},{key:"remove",value:function(e){this.cache.delete(e),delete this.keyWeights[e]}},{key:"clear",value:function(){this.cache.clear(),this.keyWeights={}}},{key:"initKeyWeight",value:function(e){var t=this;if(this.keyWeights[e])this.updateKeyWeight(e);else{if(this.cache.size()>this.MAX_LENGTH){var r=Object.keys(this.keyWeights).map((function(e){return{key:e,weight:t.keyWeights[e]}})).sort((function(e,t){return e.weight>t.weight?1:-1}))[0];r&&this.remove(r.key)}this.keyWeights[e]=1}}},{key:"updateKeyWeight",value:function(e){this.keyWeights[e]&&(this.keyWeights[e]=this.keyWeights[e]+1)}}]),e}(),a=function(){function e(r,n){t(this,e),this.prefix=n||"__horn_mp__",this.lru=new i,this.ctx=r}return r(e,[{key:"getWithExpires",value:function(e){var t=this;return this.lru.has(e)?Promise.resolve(this.lru.get(e)):new Promise((function(r,n){wx.getStorage({key:t.generateKey(e),complete:function(i){if((i.errMsg||"").indexOf("getStorage:fail")>-1)return i.errMsg.indexOf("data not found")>-1?r(null):(console.error("[Horn] 异步获取 storage 失败, key:"+e,i),n(i.errMsg));if(!i.data)return r(null);var a=i.data,o={originValue:a.originValue,expireTime:a.expireTime};return t.lru.set(e,o),r(o)}})}))}},{key:"set",value:function(e,t){var r=this,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0,i=this.generateKey(e),a={expireTime:n,originValue:t};return new Promise((function(t,n){wx.setStorage({key:i,data:a,complete:function(i){var o=!1;if((i.errMsg||"").indexOf("setStorage:fail")>-1&&(r.ctx.ignoreStorageError?console.warn("[Horn] set localStorage 失败，由于你设置了忽略 storage 失败，此配置 Horn 将只使用内存缓存"):o=!0),o)return console.error("[Horn] set localStorage 失败，请检查",i),n(i.errMsg);r.lru.set(e,a),t()}})}))}},{key:"remove",value:function(e){var t=this,r=this.generateKey(e);return new Promise((function(e,n){wx.removeStorage({key:r,success:function(){t.lru.remove(r),e()},fail:function(e){console.error("[Horn] 清除 localStorage 失败，请检查",e),n(e.errMsg)}})}))}},{key:"generateKey",value:function(e){return"".concat(this.prefix,"::").concat(e)}}]),e}();function o(t){return null!==e(t)&&"object"==e(t)}function s(e){return encodeURIComponent(e).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+").replace(/%5B/gi,"[").replace(/%5D/gi,"]")}function u(e){if(!e)return"";for(var t=[],r=function(){var r=i[n],a=e[r];null!=a&&(Array.isArray(a)?r+="[]":a=[a],a.forEach((function(e){!function(e){return"[object Date]"===Object.prototype.toString.call(e)}(e)?o(e)&&(e=JSON.stringify(e)):e=e.toISOString(),t.push(s(r)+"="+s(e))})))},n=0,i=Object.keys(e);n<i.length;n++)r();return t.join("&")}var h=function(){function e(){t(this,e),this.globalParams={sdkVersion:"1.0.0",version:"v1",os:"android"},this.isDebug=!1,this.ignoreStorageError=!1}return r(e,[{key:"init",value:function(e,t){t.isDev&&(this.globalParams.os="android_test"),this.globalParams=Object.assign({},e,this.globalParams),this.isDebug=t.isDev,this.ignoreStorageError=t.ignoreStorageError}},{key:"setParams",value:function(e){if(!o(e))return!1;Object.assign(this.globalParams,e)}}]),e}(),c=function(){function e(r,n){t(this,e),this.ctx=r,this.request=n}return r(e,[{key:"getSingleConfigInfo",value:function(e,t,r){var n={method:"GET",params:this._buildParams(e,r)};return t&&(n.headers={"If-None-Match":t}),this.request("https://portal-portm.meituan.com/horn",n).then((function(t){var r=t.status,n=t.data,i=t.headers;return 304!==r?{customer:n.customer,horn:n.horn,hornId:e,etag:i.etag}:null}))}},{key:"getBatchHornConfigInfos",value:function(e){if(0===e.length)return Promise.resolve([]);var t=e.reduce((function(e,t){return e[t.hornId]={query:u(t.params),etag:t.etag},e}),{});return this.request("https://portal-portm.meituan.com/hornNew",{method:"POST",params:this._buildParams(),data:t}).then((function(e){var t=e.data;return Object.keys(t).map((function(e){var r=t[e];return{hornId:e,customer:r.data.customer,horn:r.data.horn,etag:r.etag}}))}))}},{key:"_buildParams",value:function(e,t){return Object.assign({},t,this.ctx.globalParams,e?{from:e}:null)}}]),e}(),l=function(){function n(e,r,i){t(this,n),this.ctx=e,this.storage=r,this.hornConfigGetter=i,this.isInit=!1}return r(n,[{key:"init",value:function(t,r){var n={isDev:!1,disableRegister:!1,ignoreStorageError:!1};"boolean"==typeof r?n.isDev=r:"object"==e(r)&&(n.disableRegister=!!r.disableRegister,n.ignoreStorageError=!!r.ignoreStorageError,n.isDev=!!r.isDev),this.ctx.init(t,n),this.isInit=!0}},{key:"setParams",value:function(e){this.ctx.setParams(e)}},{key:"fetch",value:function(e,t,r){if(!this.isInit)throw new Error("调用 fetch 需要先 init");var n=this._fetchCore(e,t).then((function(e){return e.metaData.customer}));return r?n.catch((function(){return r})):n}},{key:"_freshCache",value:function(e){return e.horn.cacheDuration<=0?this.storage.remove(e.hornId):this.storage.set(e.hornId,e,new Date(Date.now()+6e3+6e4*e.horn.cacheDuration).getTime())}},{key:"_fetchCore",value:function(e,t){var r=this;return this.storage.getWithExpires(e).then((function(n){var i=null==n?void 0:n.originValue;if(n&&Date.now()<n.expireTime)return Promise.resolve({metaData:i});var a=null==i?void 0:i.etag;return r.hornConfigGetter.getSingleConfigInfo(e,a,t).then((function(e){var t=e||i;return r._freshCache(t).then((function(){return{metaData:t}}))}))}))}}]),n}();function f(e,t){return new Promise((function(r,n){wx.request({method:t.method||"GET",url:g(e,t.params),data:t.data,header:t.headers,complete:function(e){if(-1===(e.errMsg||"").indexOf("request:fail")&&e.statusCode<400){var t={status:e.statusCode,headers:e.header,data:e.data};r(t)}else n("request fail: "+JSON.stringify(e))}})}))}function g(e,t){if(!t)return e;var r=u(t);return r&&(e+="?"+r),e}var v=new h,m=new a(v,"__horn_mp__"),y=new c(v,f),d=new l(v,m,y);d.create=function(e){var t="__horn_mp__";e&&(t+=e+"__");var r=new h,n=new c(r,f);return new l(r,new a(r,t),n)},module.exports=d; 
 			}); 
		__wxRoute = 'packages/dp-wxapp-review/components/dp-dialog/dp-dialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/dp-dialog/dp-dialog.js';	define("packages/dp-wxapp-review/components/dp-dialog/dp-dialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({options:{multipleSlots:!0},properties:{cancelText:{type:String,value:"取消"},confirmText:{type:String,value:"确定"},cancelableOutside:{type:Boolean,value:!0},hostModules:{type:Array,value:[]},animated:{type:Boolean,value:!0},animationOption:{type:Object,value:{duration:300}}},data:{isShow:!1,animation:""},ready:function(){this.animation=wx.createAnimation({duration:this.data.animationOption.duration,timingFunction:"linear",delay:0})},methods:{hideModal:function(t){if(t&&("mask"==t.currentTarget.dataset.type&&!this.data.cancelableOutside))return;this.data.isShow&&this._toggleModal()},showModal:function(){this.data.isShow||this._toggleModal()},_toggleModal:function(){if(this.data.animated){var t=!this.data.isShow;this._executeAnimation(t)}else this.data.isShow&&this._onDismiss(),this.setData({isShow:!this.data.isShow})},_executeAnimation:function(t){var i=this.animation;if(!i)return!t&&this._onDismiss(),t&&this._onShow(),void this.setData({isShow:t});t?(i.opacity(0).step(),this.setData({animationData:i.export(),isShow:!0}),setTimeout(function(){i.opacity(1).step(),this._onShow(),this.setData({animationData:i.export()})}.bind(this),50)):(i.opacity(0).step(),this.setData({animationData:i.export()}),setTimeout(function(){this._onDismiss(),this.setData({isShow:!1})}.bind(this),this.data.animationOption.duration))},_cancelModal:function(){this.hideModal(),this.triggerEvent("cancelEvent",{id:this.id,hostModules:this.data.hostModules},{bubbles:!0,composed:!0})},_confirmModal:function(){this.triggerEvent("confirmEvent",{id:this.id,hostModules:this.data.hostModules},{bubbles:!0,composed:!0})},_closeModal:function(){this.hideModal(),this.triggerEvent("closeEvent",{id:this.id,hostModules:this.data.hostModules},{bubbles:!0,composed:!0})},_onDismiss:function(){this.triggerEvent("dissmissEvent",{id:this.id,hostModules:this.data.hostModules},{bubbles:!0,composed:!0})},_onShow:function(){this.triggerEvent("showEvent",{id:this.id,hostModules:this.data.hostModules},{bubbles:!0,composed:!0})}}}); 
 			}); 	require("packages/dp-wxapp-review/components/dp-dialog/dp-dialog.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/error-view/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/error-view/index.js';	define("packages/dp-wxapp-review/components/error-view/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{iconType:{type:String,value:null},text:{type:String,value:null},actionText:{type:String,value:null},vTop:{type:Boolean,value:!1}},methods:{errorButtonClick:function(t){this.triggerEvent("btnClick",t)}}}); 
 			}); 	require("packages/dp-wxapp-review/components/error-view/index.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/loading/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/loading/index.js';	define("packages/dp-wxapp-review/components/loading/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{show:{type:Boolean,value:!0},loadingText:{type:String},vCenter:{type:Boolean,value:!1}},ready:function(){},methods:{},externalClasses:["class-name"]}); 
 			}); 	require("packages/dp-wxapp-review/components/loading/index.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/picture-upload/picture-upload';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/picture-upload/picture-upload.js';	define("packages/dp-wxapp-review/components/picture-upload/picture-upload.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../dp-wxapp-review/data_factory/constant.js"),a=e.SHOW_PIC_THRESHOLD,i=e.ICON,o=require("../../dp-wxapp-review/media_uploader_pipline.js").MediaUploadPipline,d=require("../../dp-wxapp-review/logger.js"),n=d.log,s=d.reportError;Component({properties:{addPhotoStyle:{type:Object,value:{type:"photo",text:"上传照片"}},addVideoStyle:{type:Object,value:{type:"video",text:"上传视频"}},maxUploadCount:{type:Number,value:20},maxShowThreshold:{type:Number,value:a},enableAddPhoto:{type:Boolean,value:!0},enableEditPhoto:{type:Boolean,value:!1},enableAddVideo:{type:Boolean,value:!1},enableEditVideo:{type:Boolean,value:!1},uploadIcon:{type:String,value:"https://p0.meituan.net/dpgroup/ff66509784869f31cad0b48b914560154742.png"},photos:{type:Array,value:[]},videos:{type:Array,value:[]}},data:{photoCount:0,videoCount:0,mediaList:[],icon:i,isShowAll:!1,maxShowIndex:a},ready:function(){var t=this;this.uploadPipline=o(),this.uploadPipline.register({callback:{onPhotoUploadSuccess:function(e){var a=e.path,i=e.url,o=e.width,d=e.height,n=e.size,s=t.data.photos&&t.data.photos.find((function(t){return t.path===a}));s&&(Object.assign(s,{path:a,url:i,width:o,height:d,size:n}),t.updateMediaStatus(a,200),t.notifyDataUpdate())},onPhotoUploadFail:function(e){var a=e.path;t.data.photos&&t.data.photos.find((function(t){return t.path===a}))&&(t.data.photos=t.data.photos.filter((function(t){return t.path!==a})),t.host.isSubmitting()||t.host.showToast({title:"图片上传失败,请重试"}),t.updateMediaStatus(a,400),t.notifyDataUpdate())},onVideoUploadComplete:function(e){var a=e.status,i=e.video;t.data.videos&&0!==t.data.videos.length&&t.data.videos[0].path===i.path&&(200!==a?(t.data.videos=[],t.host.isSubmitting()||t.host.showToast({title:"视频上传失败,请重试"})):(t.data.videos[0].fileId=i.fileId,t.data.videos[0].url=i.url,t.data.videos[0].cover.url=i.cover.url),t.updateMediaStatus(i.cover.path,a),t.notifyDataUpdate())}}}),this.data.photos=this.data.photos.map((function(t){return{uploadedPhotoInfo:t,path:t.bigUrl,showPath:t.thumbUrl,url:t.bigUrl,width:t.width,height:t.height}})),this.data.videos=(this.data.videos||[]).map((function(t){return{uploadVideoInfo:t,path:t.keyUrl,fileId:t.fileId,width:t.width,height:t.height,duration:t.duration,cover:{path:t.originCoverUrl,url:t.originCoverUrl}}})),n("video info",this.data.videos),this.refreshMedia()},methods:{notifyDataUpdate:function(){this.triggerEvent("onDataUpdate",{photoList:this.data.photos,videoList:this.data.videos})},updateMediaStatus:function(t,e){var a=this.data.mediaList.findIndex((function(e){return e.path===t}));if(-1!==a){var i={};200===e?i["mediaList[".concat(a,"].status")]="uploaded":(this.data.mediaList[a].hidden=!0,i["mediaList[".concat(a,"].hidden")]=!0,i.photoCount=this.data.photos.length,i.videoCount=this.data.videos.length,i.maxShowIndex=this.findMaxShowIndex()),this.setData(i)}},findMaxShowIndex:function(){var t=this.data.maxShowThreshold,e=this.data.mediaList.map((function(t,e){return{value:t,index:e}})).filter((function(t){return!t.value.hidden}))[t];return e?e.index:Number.MAX_VALUE},updateMedia:function(t,e){var a={};a["mediaList[".concat(t,"]")]=e,this.setData(a)},refreshMedia:function(){var t=[];if(this.data.videos&&this.data.videos.length>0){var e=this.data.videos[0];t.push({path:e.cover.path,status:e.fileId?"uploaded":"progress",type:"video"})}var a=(this.data.photos||[]).map((function(t){return{path:t.path,showPath:t.showPath,status:t.url&&(t.url.includes("http://")||t.url.includes("https://"))?"uploaded":"progress",type:"photo"}}));t=t.concat(a),this.data.mediaList=t||[],this.setData({mediaList:t||[],photoCount:a.length,videoCount:(this.data.videos||[]).length,maxShowIndex:this.findMaxShowIndex()})},deletePicHandler:function(t){var e=t.currentTarget.dataset.id,a=this.data.mediaList.find((function(t){return t.path===e}));e&&a&&("video"===a.type?this.data.videos=[]:this.data.photos=this.data.photos.filter((function(t){return t.path!==e})),this.updateMediaStatus(e,400),this.notifyDataUpdate())},showMorePicHandler:function(){this.setData({isShowAll:!this.data.isShowAll,maxShowIndex:this.findMaxShowIndex()})},onMediaTap:function(t){var e=t.currentTarget.dataset.mediaIndex,a=this.data.mediaList[e];"video"===a.type?this.host.navigation.forwardTo({url:"/pages/video-preview/video-preview?video="+encodeURIComponent(this.data.videos[0].path)}):wx.previewImage({urls:this.data.mediaList.filter((function(t){return!t.hidden&&"photo"===t.type})).map((function(t){return t.path})),current:a.path})},onEditMediaTap:function(e){var a=this,i=e.currentTarget.dataset.mediaIndex,o=this.data.mediaList[i];if("video"===o.type)wx.openVideoEditor({filePath:this.data.videos[0].path,minDuration:3,maxDuration:60,success:function(e){n("edit video suc",e);var o=e.duration,d=e.size,s=e.tempFilePath,h=e.tempThumbPath;a.data.videos=[{path:s,size:d,duration:o,cover:{path:h}}],a.updateMedia(i,{path:h,status:"progress",type:"video"}),a.notifyDataUpdate(),a.uploadPipline.submitTask([],t({},a.data.videos[0]))}});else{var d=this.data.photos.findIndex((function(t){return t.path===o.path}));wx.editImage({src:o.path,success:function(t){var e=t.tempFilePath;a.data.photos[d]={path:e},a.updateMedia(i,{path:e,status:"progress",type:"photo"}),a.notifyDataUpdate(),a.uploadPipline.submitTask([{path:e}])}})}},uploaVideodHandler:function(e){var a=this;this.host.showUgcLoading({desc:"加载视频中..."}),this.uploadPipline.prepare(),wx.chooseMedia({count:1,mediaType:["video"],maxDuration:60,success:function(e){if(e.tempFiles&&0!==e.tempFiles.length){var i=e.tempFiles[0],o=i.tempFilePath,d=i.thumbTempFilePath,s=i.size,h=i.duration,r=i.height,p=i.width;n("choose video",{tempFilePath:o,thumbTempFilePath:d,size:s,duration:h,height:r,width:p}),a.data.videos=[{path:o,width:p,height:r,duration:h,size:s,cover:{path:d}}],a.refreshMedia(),a.notifyDataUpdate(),a.uploadPipline.submitTask([],t({},a.data.videos[0]))}},fail:function(t){n("chooseMedia[video] fail",t),t&&104===t.errno?s("ChooeseVideoNoPermission",t):-1==JSON.stringify(t).indexOf("chooseMedia:fail cancel")&&s("ChooseVideoFail-".concat((t||{}).errno),t)},complete:function(){a.host.hideUgcLoading()}})},compareVersion:function(t,e){t=t.split("."),e=e.split(".");for(var a=Math.max(t.length,e.length);t.length<a;)t.push("0");for(;e.length<a;)e.push("0");for(var i=0;i<a;i++){var o=parseInt(t[i]),d=parseInt(e[i]);if(o>d)return 1;if(o<d)return-1}return 0},uploadPhotoHandler:function(e){var a=this;this.triggerEvent("onAddPhotoClick");var i=this.data,o=i.photos,d=i.maxUploadCount;if(o.length>=d)return this.host.showToast({title:"最多可以上传".concat(d,"张图片")});this.host.showUgcLoading({desc:"加载图片中..."});var h=this.compareVersion(wx.getAppBaseInfo().SDKVersion,"2.25.0")>=0?20:9;wx.chooseMedia({count:Math.min(d-o.length,h),mediaType:["image"],sizeType:["original"],success:function(e){var i=!1,o=!1,d=a;n("add photo",e),a.updateMD5(e.tempFiles.map((function(t){return{path:t.tempFilePath,size:t.size,width:t.width,height:t.height}}))).then((function(e){var a=e.filter((function(t){var e=!t.path||t.path.endsWith(".gif")||t.path.endsWith(".webp");return e&&(o=!0),!e})).filter((function(t){var e=d.data.photos.find((function(e){return t.md5&&t.md5===e.md5}));return e&&(i=!0),!e}));i?d.host.showToast({title:"请勿重复添加图片哦"}):o&&d.host.showToast({title:"图片格式不支持哦"}),d.data.photos=d.data.photos.concat(a),d.refreshMedia();var n=[];a.forEach((function(e){n.push(t({},e))})),d.uploadPipline.submitTask(n,null),d.notifyDataUpdate(),d.host.hideUgcLoading()}))},fail:function(t){n("chooseMedia[photo] fail",t),e&&104===e.errno?s("ChooesePhotoNoPermission",e):-1==JSON.stringify(t).indexOf("chooseMedia:fail cancel")&&s("ChoosePhotoFail-".concat((e||{}).errno),t),a.host.hideUgcLoading()}})},updateMD5:function(e){var a=e.map((function(e){return new Promise((function(a){try{wx.getFileSystemManager().getFileInfo({filePath:e.path,success:function(i){a(t(t({},e),{},{md5:i.digest}))},fail:function(i){n("fetch md5 fail",i),a(t({},e))}})}catch(i){n("fetch md5 error",i),a(t({},e))}}))}));return Promise.all(a)}}}); 
 			}); 	require("packages/dp-wxapp-review/components/picture-upload/picture-upload.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/popover/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/popover/index.js';	define("packages/dp-wxapp-review/components/popover/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({behaviors:["wx://component-export"],export:function(){return{open:this.open.bind(this),close:this.close.bind(this)}},options:{addGlobalClass:!0},properties:{selector:{type:String,value:""},left:{type:Number,value:0},top:{type:Number,value:0},unit:{type:String,value:"px"},tapMaskClose:{type:Boolean,value:!0},scrollMaskClose:{type:Boolean,value:!1},show:{type:Boolean,value:!1},maskColor:{type:String,value:""},catchScroll:{type:Boolean,value:!0},mask:{type:Boolean,value:!0},translateX:{type:Number,value:15}},observers:{show:function(t){t?this.popupBase?this.open():this._open_after_init=!0:this.close()}},data:{isLeft:!0,isTop:!0,nodeHalfHeight:0},lifetimes:{ready:function(){this.init()}},methods:{init:function(){this._init=!0,this.getPopupBase()},getPopupBase:function(){return this.popupBase=this.selectComponent("#popup-base"),this.popupBase},open:function(){this._init||this.init(),this.popupBase.open()},close:function(){this._init||this.init(),this.popupBase.close()},doDirection:function(t){var e=this,i=t.detail||{},o=i.left,s=i.top,n=i.node,p=i.viewport;if(null!=o&&null!=s&&p){var a=o<p.width/2;this.setData({isLeft:a,isTop:!1,nodeHalfHeight:n?n.height/2:0},(function(){e._open_after_init&&e.open()}))}}}}); 
 			}); 	require("packages/dp-wxapp-review/components/popover/index.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/popup/border-position/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/popup/border-position/index.js';	define("packages/dp-wxapp-review/components/popup/border-position/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{border:{type:String,value:"top"}},observers:{},data:{},lifetimes:{ready:function(){}},methods:{}}); 
 			}); 	require("packages/dp-wxapp-review/components/popup/border-position/index.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/popup/center-position/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/popup/center-position/index.js';	define("packages/dp-wxapp-review/components/popup/center-position/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{},observers:{},data:{},lifetimes:{ready:function(){}},methods:{}}); 
 			}); 	require("packages/dp-wxapp-review/components/popup/center-position/index.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/popup/fixed-position/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/popup/fixed-position/index.js';	define("packages/dp-wxapp-review/components/popup/fixed-position/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../../@babel/runtime/helpers/objectSpread2");Component({behaviors:["wx://component-export"],export:function(){return{freshPosition:this.freshPosition.bind(this)}},options:{},properties:{left:{type:Number,value:0},top:{type:Number,value:0},unit:{type:String,value:"px"}},observers:{left:function(t){this.setData({_left:t})},top:function(t){this.setData({_top:t})},unit:function(t){this.setData({_unit:t})}},data:{_left:0,_top:0,_unit:"px",node:{left:0,top:0,width:0,height:0},viewport:{width:0,height:0}},lifetimes:{ready:function(){var t=this;this.getViewport().then((function(e){var i=e.viewport;t.setData({viewport:i})}))}},methods:{_node2position:function(t){return t?{_left:t.left+t.width/2,_top:t.top+t.height/2,_unit:"px"}:{_left:this.data.left,_top:this.data.top,_unit:this.data.unit}},freshPosition:function(e,i){var n=this,o=0===this.data.viewport.width,r=!!e,h=[];return o&&h.push(this.getViewport()),r&&h.push(this.getNode(e,i)),new Promise((function(e,i){Promise.all(h).then((function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],o={};i.map((function(e){o=t(t({},o),e)})),o=t(t({},o),n._node2position(o.node)),n.setData(o,(function(){e()}))})).catch((function(t){i(t)}))})).then((function(){var t=n.data,e=t.viewport,i=t._left,o=t._top;return{viewport:e,node:t.node,left:i,top:o}})).catch((function(t){}))},getViewport:function(){return new Promise((function(t){var e=wx.getSystemInfoSync(),i=e.windowWidth;t({viewport:{height:e.windowHeight,width:i}})}))},getNode:function(t,e){return new Promise((function(i,n){if(t){var o=wx.createSelectorQuery();e&&o.in(e),o.select(t).boundingClientRect((function(t){var e=t.left,n=t.top,o=t.height,r=t.width;i({node:{left:e,top:n,height:o,width:r}})})).exec()}else n("getNode() 没有 selector")}))}}}); 
 			}); 	require("packages/dp-wxapp-review/components/popup/fixed-position/index.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/popup/func-visible/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/popup/func-visible/index.js';	define("packages/dp-wxapp-review/components/popup/func-visible/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({behaviors:["wx://component-export"],export:function(){return{open:this._open.bind(this),close:this._close.bind(this)}},options:{},properties:{},observers:{},data:{visible:!1},lifetimes:{ready:function(){}},methods:{_open:function(){this.setData({visible:!0})},_close:function(){this.setData({visible:!1})}}}); 
 			}); 	require("packages/dp-wxapp-review/components/popup/func-visible/index.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/popup/index.js';	define("packages/dp-wxapp-review/components/popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({behaviors:["wx://component-export"],export:function(){return{open:this.open.bind(this),close:this.close.bind(this)}},options:{addGlobalClass:!0},properties:{mask:{type:Boolean,value:!0},maskColor:{type:String,value:"rgba(0, 0, 0, 0.6)"},tapMaskClose:{type:Boolean,value:!0},catchScroll:{type:Boolean,value:!0},scrollMaskClose:{type:Boolean,value:!1},selector:{type:String,value:""},left:{type:Number,value:0},top:{type:Number,value:0},unit:{type:String,value:"px"},show:{type:Boolean,value:!1},position:{type:String,value:"fixed"}},observers:{show:function(i){i?this.open():this.close()},position:function(i){}},data:{},lifetimes:{ready:function(){this.init()}},methods:{init:function(){this._init=!0,this.getFuncVisible()},getFixedPosition:function(){return this.selectComponent("#fixed-position")},getFuncVisible:function(){return this.funcVisible=this.selectComponent("#func-visible"),this.funcVisible},open:function(i){var t=this;this._init||this.init();var e=this.data,n=e.selector;"fixed"==e.position?this.getFixedPosition().freshPosition(n,i).then((function(i){t.triggerEvent("position",i),t.funcVisible.open()})):this.funcVisible.open(),this.triggerEvent("onOpen",{})},close:function(){this._init||this.init(),this.funcVisible.close(),this.triggerEvent("onClose",{})}}}); 
 			}); 	require("packages/dp-wxapp-review/components/popup/index.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/popup/popup-backgroud/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/popup/popup-backgroud/index.js';	define("packages/dp-wxapp-review/components/popup/popup-backgroud/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({options:{},properties:{color:{type:String,value:""},tapClose:{type:Boolean,value:!0},scrollClose:{type:Boolean,value:!1},catchScroll:{type:Boolean,value:!0}},observers:{},data:{},lifetimes:{ready:function(){}},methods:{moveBG:function(){this.data.scrollClose&&this.triggerEvent("close")},tapBG:function(){this.data.tapClose&&this.triggerEvent("close")}}}); 
 			}); 	require("packages/dp-wxapp-review/components/popup/popup-backgroud/index.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/recommend-item/recommend-item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/recommend-item/recommend-item.js';	define("packages/dp-wxapp-review/components/recommend-item/recommend-item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{albumUrl:{type:String,value:null},title:{type:String,value:""},subTitle:{type:String,value:""},desc:{type:String,value:""},actionText:{type:String,value:""},lastItem:{type:Boolean,value:!1},firstItem:{type:Boolean,value:!1}}}); 
 			}); 	require("packages/dp-wxapp-review/components/recommend-item/recommend-item.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/ugc-navigation-bar/ugc-navigation-bar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/ugc-navigation-bar/ugc-navigation-bar.js';	define("packages/dp-wxapp-review/components/ugc-navigation-bar/ugc-navigation-bar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=wx.getMenuButtonBoundingClientRect(),e=wx.getSystemInfoSync(),n=e.screenWidth;e.statusBarHeight;Component({properties:{title:{type:String,value:""},navigationHeight:{type:Number,value:0},backUrl:{type:String,value:void 0},backupUrl:{type:Object,value:{normal:"/pages/find/find",subpack:"/pages/home/home"}},needBackEvent:{type:Boolean,value:!1},queryInfo:{type:String,value:""},launchOptions:{type:String,value:""}},data:{paddingLeft:n-t.right,menuTop:t.top,menuBottom:t.bottom},ready:function(){var t=wx.getSystemInfoSync(),e=t.screenWidth,n=t.statusBarHeight,a=wx.getMenuButtonBoundingClientRect(),i=e-a.right;this.setData({paddingLeft:i,navigationHeight:n+46,menuLeft:a.left,menuRight:a.right,menuTop:a.top,menuBottom:a.bottom})},methods:{back:function(t){if(this.data.needBackEvent)this.triggerEvent("onBackPressed",t);else{var e=this;if(this.data.backUrl)return getApp().navigation.redirectTo({url:decodeURIComponent(this.data.backUrl),fail:function(){e.onlyBack()}});this.onlyBack()}},onlyBack:function(){var t=getCurrentPages();t&&t.length>1?getApp().navigation.back():Boolean(getApp().getConfig().IS_NOT_SUBPACKAGE)?getApp().navigation.redirectTo({url:(this.data.backupUrl||{}).normal||"/pages/find/find"}):getApp().navigation.redirectTo({url:(this.data.backupUrl||{}).subpack||"/pages/home/home"})}}}); 
 			}); 	require("packages/dp-wxapp-review/components/ugc-navigation-bar/ugc-navigation-bar.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/ugc-rich-text/ugc-rich-text';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/ugc-rich-text/ugc-rich-text.js';	define("packages/dp-wxapp-review/components/ugc-rich-text/ugc-rich-text.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{items:{type:Object,value:null}},methods:{onLinkAction:function(t){this.triggerEvent("onLinkAction",t)}}}); 
 			}); 	require("packages/dp-wxapp-review/components/ugc-rich-text/ugc-rich-text.js");
 		__wxRoute = 'packages/dp-wxapp-review/components/ugc_loading/ugc_loading';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/components/ugc_loading/ugc_loading.js';	define("packages/dp-wxapp-review/components/ugc_loading/ugc_loading.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{},data:{},methods:{}}); 
 			}); 	require("packages/dp-wxapp-review/components/ugc_loading/ugc_loading.js");
 		__wxRoute = 'packages/dp-wxapp-review/module_pool/anonymous/anonymous';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/module_pool/anonymous/anonymous.js';	define("packages/dp-wxapp-review/module_pool/anonymous/anonymous.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../data_center_const"),a=t.ANONYMOUS_DATA,e=t.NICK_MODIFY_DATA,n=require("../ugc_base_behavior.js").base;Component({behaviors:[n],data:{canUserCancel:!0,guideShown:!1},methods:{onSelected:function(t){var a=(t.target.dataset||{}).value;this.host.mc({bid:"b_dianping_nova_3emdi6y8_mc",valLab:{custom:{button_status:Boolean(a)?1:0}}}),this.showGuide(!Boolean(a)),this.notifyData(!0,!Boolean(a),!0)},onDialogConfirmClick:function(t){this.host.hideDialog({id:t})},showGuide:function(t){if(!this.data.guideShown&&t){this.data.guideShown=!0,this.showDialog();var a=(new Date).toDateString();this.host.storageMgr.setStorageSync("ugc_anonymous_guide_shown",a)}},showDialog:function(){this.preloadImage(["https://p1.meituan.net/travelcube/0698df0d4fb3a0b9182c6f8f84a2edea88037.png"]),this.host.showDialog({id:"dp-dialog-anonymous",confirmText:"我知道了",extra:{title:"为避免他人知晓你的身份，请确认发布的文字/图片/视频中没有个人信息",imageUrl:"https://p1.meituan.net/travelcube/0698df0d4fb3a0b9182c6f8f84a2edea88037.png"}})},canSubmit:function(){return!0},getHintMsg:function(){return""},userValueType:function(){return"UGCAnonymousUserData"},onClickAsk:function(t){this.host.openWebUrl(t.target.dataset.url)},notifyData:function(t,e,n){t&&(this.save({status:e}),this.setData({userData:this.userData()})),this.updateDataCenter(a,{anonymous:e,userChange:Boolean(n)})}},ready:function(){var t=this;this.subscribeDataChanged(e,(function(a){var e=a.to;e.userChange&&(t.setData({status:!e.used}),t.notifyData(!0,!e.used,!0))}));var a=this;this.host.storageMgr.getStorage("ugc_anonymous_guide_shown").then((function(t){t===(new Date).toDateString()&&(a.data.guideShown=!0)})),this.host.mv({bid:"b_dianping_nova_3emdi6y8_mv"})}}); 
 			}); 	require("packages/dp-wxapp-review/module_pool/anonymous/anonymous.js");
 		__wxRoute = 'packages/dp-wxapp-review/module_pool/banner/banner';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/module_pool/banner/banner.js';	define("packages/dp-wxapp-review/module_pool/banner/banner.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var n=require("../ugc_base_behavior.js").base;Component({behaviors:[n],data:{remindInfo:null,closed:!1,sloganHints:[]},methods:{onCloseTap:function(n){this.setData({closed:!0})},canSubmit:function(){return!0},getHintMsg:function(){return""},remindlink:function(n){var t=n.currentTarget.dataset.link;this.host.mc({bid:"b_dianping_nova_8rnpy51r_mc",valLab:{custom:{activity_id:t}}}),t&&getApp().navigation.forwardTo({url:t})}},ready:function(){var n=[],t=(this.sectionConfig().extBannerList||[]).find((function(n){return"1"==n.styleType})),i=(this.sectionConfig().extBannerList||[]).find((function(n){return"2"==n.styleType}));if(t&&t.richBannerInfo&&"string"==typeof t.richBannerInfo){try{t.richBannerInfo=JSON.parse(t.richBannerInfo)}catch(n){this.host.owlErr("parse slogan has exception",n)}n=t.richBannerInfo.richtextlist}if(i&&i.richBannerInfo&&"string"==typeof i.richBannerInfo){try{i.richBannerInfo=JSON.parse(i.richBannerInfo)}catch(n){this.host.owlErr("parse remindInfo has exception",n)}i.richBannerInfo.richtextlist&&(i={iconUrl:i.iconUrl,redirectBtnLink:i.redirectBtnLink,redirectBtnTip:i.redirectBtnTip,richtextlist:i.richBannerInfo.richtextlist},this.host.mv({bid:"b_dianping_nova_8rnpy51r_mv",valLab:{custom:{activity_id:i.redirectBtnLink}}}))}this.setData({remindInfo:i,sloganHints:n})}}); 
 			}); 	require("packages/dp-wxapp-review/module_pool/banner/banner.js");
 		__wxRoute = 'packages/dp-wxapp-review/module_pool/common_tag/common_tag';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/module_pool/common_tag/common_tag.js';	define("packages/dp-wxapp-review/module_pool/common_tag/common_tag.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../ugc_base_behavior").base,a=require("../../dp-wxapp-review/utils/view_util").rpxToPx;Component({behaviors:[e],properties:{},data:{tags:[],showMinLine:1,showJumpItem:!1,tips:"",totalCount:0,maxShowTagsInPage:25,forceUpdateTemplate:""},methods:{prepareTags:function(){var e=this.userData()||{},a=this.sectionConfig();this.data.tags=(a.tagList||[]).map((function(a){return t(t({},a),{},{selected:Boolean(e.selectedTags&&void 0!==e.selectedTags.find((function(t){return t.name&&a.name===t.name})))})})),this.sortTag(this.data.tags)},updateView:function(){var t=this.sectionConfig();this.data.totalCount=Math.max(t.totalCount,this.data.tags.length),this.setData({totalCount:this.data.totalCount,tips:this.data.totalCount>0?"".concat(Number(this.data.totalCount),"个").concat(t.title||"项目","可选择"):"去新增",tags:this.data.tags.slice(0,Math.max(this.data.maxShowTagsInPage,t.maxSelectCount)),showJumpItem:this.data.showJumpItem})},calCompleteShowLine:function(t){var e=this;return new Promise((function(n,i){Promise.all([0].concat(t).map((function(t){return e.boundingPromise("#tag_".concat(t))}))).then((function(e){var i=t.map((function(t,n){return i=e[0].top,s=e[n+1].top,Math.ceil(Math.abs(i-s)/a(68)+1);var i,s}));n(i)}))}))},boundingPromise:function(t){var e=this;return new Promise((function(a){wx.createSelectorQuery().in(e).select("".concat(t)).boundingClientRect((function(t){a(t)})).exec()}))},jumpTagDetail:function(t){var e=this,a=this.sectionConfig(),n=this.baseInfo();this.host.navigation.forwardTo({url:"/pages/taglist/taglist?referid=".concat(n.shopUuid||n.shopId,"&referType=",0,"&modulekey=").concat(e.sectionKey(),"&moduletype=").concat(e.sectionClass(),"&maxSelectCount=").concat(a.maxSelectCount,"&allowAdd=").concat(a.allowAdd,"&canSearch=").concat(a.canSearch,"&title=选择项目&maxSelectedText=").concat(a.maxSelectedText,"&searchHint=搜索项目&addHint=添加项目&addDialogTitle=添加项目"),events:{onActivityResult:function(t){e.sortTag(t);var a=t.filter((function(t){return t.selected}));e.data.tags=t,e.updateView(),e.calCompleteShowLine([a.length-1]).then((function(t){e.setData({showMinLine:t[0]})})),e.save({selectedTags:a})}},success:function(t){t.eventChannel.emit("taglistdata",e.data.tags)}}),this.host.mc({bid:"b_dianping_nova_mvdbi3pc_mc"})},sortTag:function(t){t.sort((function(t,e){return t.selected&&!e.selected?-1:!t.selected&&e.selected?1:0}))},tagCount:function(){var t=this.userData();return t.selectedTags?t.selectedTags.length:0},selectTagItem:function(t){var e=t.currentTarget.dataset.id,a=this.data.tags.findIndex((function(t){return e===t.name})),n=this.data.tags[a];if(n){var i=this.tagCount();if(!n.selected&&this.sectionConfig().maxSelectCount&&i+1>this.sectionConfig().maxSelectCount)this.host.showToast({title:this.sectionConfig().maxSelectedText||"最多只能选".concat(this.sectionConfig().maxSelectCount,"项哦~")});else{n.selected=!n.selected,this.save({selectedTags:this.data.tags.filter((function(t){return Boolean(t.selected)}))});var s={};s["tags["+a+"].selected"]=n.selected,s.forceUpdateTemplate=" "===this.data.forceUpdateTemplate?"  ":" ",this.setData(s)}}},canSubmit:function(){return!this.sectionConfig().fillRequired||this.tagCount()>0},getHintMsg:function(){var t=this.sectionConfig();return t.noneSelectedText&&t.noneSelectedText.length>0?t.noneSelectedText:"您有必填项目尚未填写或选择"},userValueType:function(){return"CommonTagUserData"}},ready:function(){var t=this.sectionConfig();(t.canSearch||t.allowAdd)&&(this.data.showJumpItem=!0),this.prepareTags(),this.updateView(),this.host.mv({bid:"b_dianping_nova_mvdbi3pc_mv"});var e=this;e.calCompleteShowLine([Math.max(0,e.tagCount()-1),Math.min(t.totalCount,Math.max(this.data.maxShowTagsInPage,t.maxSelectCount))-1]).then((function(a){!e.data.showJumpItem&&a[1]>t.maxShowLineNum&&e.setData({showJumpItem:!0}),e.setData({showMinLine:a[0]})}),(function(t){e.setData({showJumpItem:!0})})).catch((function(t){e.setData({showJumpItem:!0})}))}}); 
 			}); 	require("packages/dp-wxapp-review/module_pool/common_tag/common_tag.js");
 		__wxRoute = 'packages/dp-wxapp-review/module_pool/content/review_content';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/module_pool/content/review_content.js';	define("packages/dp-wxapp-review/module_pool/content/review_content.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),i=require("../ugc_base_behavior").base;Component({behaviors:[i],data:{txtCount:0,minLen:0,maxLen:1e5,disableLog:!0,showQuestion:!1,choiceQuestion:null,essayQuestion:null},properties:{},observers:{},methods:{handleFocus:function(){this.data.cursorPosition=(this.data.userData.content||"").length},inputHandler:function(t){var i=t.detail.value,a=this.getLength(i||""),e=this.data.maxLen,s=t.detail.cursor,n=!1;a>e&&(this.host.showToast({title:"评价字数不能超过".concat(e,"字")}),i=i.slice(0,e+1),n=!0),this.data.txtCount=Math.min(e,a),this.data.cursorPosition=s,this.save({content:i});var o={txtCount:this.data.txtCount};n&&(o.userData=this.userData()),this.setData(o)},disableUserDataChangeLog:function(){return this.data.disableLog},inputTap:function(t){var i=this,a=this.data,e=a.showQuestion,s=a.essayQuestion,n=a.choiceQuestion;e||!s&&!n?this.scrollToTop(!1):this.setData({showQuestion:!0},(function(){i.scrollToTop(!1)}))},editDoneHandler:function(t){this.host.me({bid:"b_09g9ia08",valLab:{}}),this.data.disableLog=!1,this.save(this.userData()),this.data.disableLog=!0},canSubmit:function(){return this.data.txtCount>=this.data.minLen&&this.data.txtCount<=this.data.maxLen},getHintMsg:function(){return this.data.txtCount<this.data.minLen?"您的评价至少需要".concat(this.data.minLen,"字"):"评价字数不能超过".concat(this.data.maxLen,"字")},userValueType:function(){return"ContentUserData"},pageMC:function(t){getApp().induction.LX.moduleClick(t.bid,t.valLab,{cid:"c_6odc5drb"})},pageMV:function(t){getApp().induction.LX.moduleView(t.bid,t.valLab,{cid:"c_6odc5drb"})},choiceQuestionNext:function(){this.pageMC({bid:"b_dianping_nova_ovh8nfpf_mc",valLab:this.data.questionModulesValLab});var t=[].concat(this.data.choiceQuestionList.slice(1)).concat(this.data.choiceQuestionList.slice(0,1)),i=t.length?t[0]:null;this.setData({choiceQuestion:i,choiceQuestionList:t})},choiceQuestionDel:function(){this.pageMC({bid:"b_dianping_nova_lvgi4yx4_mc",valLab:this.data.questionModulesValLab}),this.setData({choiceQuestion:null,showQuestion:!1})},selectQuestionResult:function(i){var a=this,e=i.currentTarget.dataset,s=e.contentid,n=e.content,o=this.data.choiceQuestion.labels.findIndex((function(t){return t.contentid===s})),u=t({},this.data.questionModulesValLab);if(u.custom=t(t({},this.data.questionModulesValLab.custom),{},{label_type:o}),this.pageMC({bid:"b_dianping_nova_59imzv3p_mc",valLab:u}),n){var c=this.data.choiceQuestionList.findIndex((function(t){var i=t.question.contentid;return a.data.choiceQuestion.question.contentid===i})),d=[].concat(this.data.choiceQuestionList.slice(c+1)).concat(this.data.choiceQuestionList.slice(0,c)),h=d.length?d[0]:null,l=this.data.cursorPosition||0,r=this.data.userData.content||"",b=r.slice(0,l)+n+r.slice(l),g=this.getLength(this.data.userData.content||"");g>this.data.maxLen&&(b=b.slice(0,this.data.maxLen)),this.data.cursorPosition=l+n.length,this.data.txtCount=Math.min(this.data.maxLen,g),this.save({content:b});var L={txtCount:this.data.txtCount};L.userData=this.userData(),this.setData(t(t({},L),{},{choiceQuestion:h,choiceQuestionList:d})),t({},this.data.questionModulesValLab).custom=t(t({},this.data.questionModulesValLab.custom),{},{time:0,label_id:s}),this.pageMV({bid:"b_dianping_nova_59imzv3p_mv",valLab:this.data.questionModulesValLab})}},essayQuestionNext:function(){this.pageMC({bid:"b_dianping_nova_ovh8nfpf_mc",valLab:this.data.questionModulesValLab});var i=[].concat(this.data.essayQuestionList.slice(1)).concat(this.data.essayQuestionList.slice(0,1)),a=i.length?i[0]:null,e=t({},this.data.questionModulesValLab);e.custom.label_id="-999",e.custom.user_type=1,e.custom.strategy_id=a.questions[0].strategyid,e.custom.guide_id=a.questions.map((function(t){return t.contentid})).join(","),this.setData({essayQuestion:a,essayQuestionList:i,questionModulesValLab:e});var s=t({},e);s.custom=t(t({},e.custom),{},{time:0}),this.pageMV({bid:"b_dianping_nova_59imzv3p_mv",valLab:s})},essayQuestionDel:function(){this.pageMC({bid:"b_dianping_nova_lvgi4yx4_mc",valLab:this.data.questionModulesValLab}),this.setData({essayQuestion:null,showQuestion:!1})},essayQuestionMC:function(){var i=t({},this.data.questionModulesValLab);i.custom=t(t({},this.data.questionModulesValLab.custom),{},{label_type:"-999"}),this.pageMC({bid:"b_dianping_nova_59imzv3p_mc",valLab:i})}},ready:function(){var i=require("./cal_length.js").getLength;this.getLength=i,this.data.txtCount=this.getLength(this.data.userData.content||"");var a,e,s,n,o=this.sectionConfig();this.data.minLen=isNaN(o.minLength)?this.data.minLen:Number(o.minLength),this.data.maxLen=isNaN(o.maxLength)?this.data.maxLen:Number(o.maxLength);var u={poi_id:"",custom:{label_id:"",user_type:"",strategy_id:"",guide_id:""}};if(o&&(o.lightReviewGuideQuestionSection||o.reviewGuideQuestionSectionV2)){var c=o.lightReviewGuideQuestionSection,d=o.reviewGuideQuestionSectionV2,h=this.data.baseInfo;h&&h.shopIdLong&&(u.poi_id=h.shopIdLong),c&&c.questions?(a=c.questions[0],s=c.questions.map((function(i){return t(t({},i),{},{selectVal:""})})),u.custom.user_type=2,u.custom.strategy_id=a.strategyid,u.custom.guide_id=a.question.contentid):d&&d.length&&(e=d[0],n=d,u.custom.label_id="-999",u.custom.user_type=1,u.custom.strategy_id=e.questions[0].strategyid,u.custom.guide_id=e.questions.map((function(t){return t.contentid})).join(",")),this.pageMV({bid:"b_dianping_nova_hpmymvvv_mv",valLab:u})}this.setData({txtCount:this.data.txtCount,choiceQuestion:a,choiceQuestionList:s,essayQuestion:e,essayQuestionList:n,questionModulesValLab:u})}}); 
 			}); 	require("packages/dp-wxapp-review/module_pool/content/review_content.js");
 		__wxRoute = 'packages/dp-wxapp-review/module_pool/nick_name/nick_name';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/module_pool/nick_name/nick_name.js';	define("packages/dp-wxapp-review/module_pool/nick_name/nick_name.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../data_center_const"),e=t.SUPPORT_ANONYMOUS,a=t.ANONYMOUS_DATA,o=t.NICK_MODIFY_DATA,n=require("../../dp-wxapp-review/utils/view_util").rpxToPx,i=require("../ugc_base_behavior.js").base;Component({behaviors:[i],data:{forceUse:!0,status:!0,popover:{show:!1,unit:"px",top:0,left:0,translateX:0}},methods:{onSelected:function(t){var e=(t.target.dataset||{}).value,a=!Boolean(e);this.setData({status:a}),this.host.mc({bid:"b_dianping_nova_74xncp7g_mc",valLab:{custom:{operation_type:a?1:0}}}),this.notifyData(a,!0)},canSubmit:function(){return!0},getHintMsg:function(){return""},onPopoverCloseClick:function(t){this.setData({popover:{show:!1}})},onClickAsk:function(t){var e=this;this.host.mc({bid:"b_dianping_nova_xvoufygc_mc"}),this.createSelectorQuery().select("#"+t.target.id).boundingClientRect((function(t){var a=n(220),o=n(750);e.setData({popover:{show:!0,unit:"px",left:t.left+t.width/2,top:Math.ceil(t.top-4),translateX:Math.min(o-t.right,Math.max(a/2,t.left))}})})).exec()},notifyData:function(t,e){this.updateDataCenter(o,{nickName:this.sectionConfig().recommendName,nickNameId:this.sectionConfig().recommendNameId,used:void 0===t?this.data.status:t,userChange:Boolean(e)})}},ready:function(){var t=this;this.setData({forceUse:!this.getFromDataCenter(e),status:!(this.getFromDataCenter(a)||{}).anonymous}),this.host.mv({bid:"b_dianping_nova_ivvov92c_mv"}),this.subscribeDataChanged(a,(function(e){var a=e.to;a.userChange&&(t.setData({status:!Boolean(a.anonymous)}),t.notifyData(!Boolean(a.anonymous)))})),this.notifyData()}}); 
 			}); 	require("packages/dp-wxapp-review/module_pool/nick_name/nick_name.js");
 		__wxRoute = 'packages/dp-wxapp-review/module_pool/price/avg_price';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/module_pool/price/avg_price.js';	define("packages/dp-wxapp-review/module_pool/price/avg_price.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../ugc_base_behavior").base;Component({behaviors:[e],properties:{},methods:{expenseHandler:function(e){this.host.me({bid:"b_vzpvzspg",valLab:{}}),this.save({cost:Math.max(Number(e.detail.value),0)})},canSubmit:function(){return!0},getHintMsg:function(){return""},userValueType:function(){return"UGCPriceUserData"}},ready:function(){}}); 
 			}); 	require("packages/dp-wxapp-review/module_pool/price/avg_price.js");
 		__wxRoute = 'packages/dp-wxapp-review/module_pool/recommend_dish/recommend_dish';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/module_pool/recommend_dish/recommend_dish.js';	define("packages/dp-wxapp-review/module_pool/recommend_dish/recommend_dish.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../ugc_base_behavior").base;Component({behaviors:[t],properties:{},data:{tags:[]},methods:{updateTags:function(){var t=this.userData()||{},e=this.sectionConfig();this.data.tags=(e.tags||[]).map((function(e){return{name:e,selected:t.items&&void 0!==t.items.find((function(t){return e===t}))}})),this.sortTag(this.data.tags),this.setData({tags:this.data.tags,forceUpdateTemplate:""})},sortTag:function(t){t.sort((function(t,e){return t.selected&&!e.selected?-1:!t.selected&&e.selected?1:0}))},jumpSkuDetail:function(t){var e=this,a=this.baseInfo();this.host.navigation.forwardTo({url:"/pages/taglist/taglist?shopuuid=".concat(a.shopUuid,"&shopid=").concat(a.shopId,"&referType=",0,"&contenttype=1&modulekey=").concat(e.sectionKey(),"&moduletype=").concat(e.sectionClass(),"&maxSelectCount=20&allowAdd=true&canSearch=true&title=推荐菜选择&searchHint=搜索菜品&addHint=添加菜&addDialogTitle=添加推荐菜"),events:{onActivityResult:function(t){e.sortTag(t),e.setData({tags:t}),e.save({items:t.filter((function(t){return t.selected})).map((function(t){return t.name}))})}},success:function(t){t.eventChannel.emit("taglistdata",e.data.tags)}})},selectSkuItem:function(t){var e=t.currentTarget.dataset.id,a=this.data.tags.findIndex((function(t){return e===t.name})),s=this.data.tags[a];if(s){s.selected=!s.selected,this.save({items:this.data.tags.filter((function(t){return t.selected})).map((function(t){return t.name}))});var n={};n["tags["+a+"].selected"]=s.selected,n.forceUpdateTemplate=" "===this.data.forceUpdateTemplate?"  ":" ",this.setData(n)}},canSubmit:function(){return!0},getHintMsg:function(){return""},userValueType:function(){return"BaseRecommendUserData"}},ready:function(){this.updateTags()}}); 
 			}); 	require("packages/dp-wxapp-review/module_pool/recommend_dish/recommend_dish.js");
 		__wxRoute = 'packages/dp-wxapp-review/module_pool/score/score';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/module_pool/score/score.js';	define("packages/dp-wxapp-review/module_pool/score/score.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../ugc_base_behavior").base,a=require("../../dp-wxapp-review/utils/view_util").rpxToPx;Component({options:{pureDataPattern:/^(sectionKey|sectionType|sectionClass|userData|baseInfo|sectionConfig|timerRecord|starAreaInfo|enoughSpaceJudge|needExposePopup|ignoreScrollTm)$/},pageLifetimes:{hide:function(){this.host&&this.host.enableScroll(),this.hidePopup()}},behaviors:[e],properties:{},data:{star:{},scores:[],titleWidth:"auto",supportHalfStar:!0,operationMod:0,enoughSpaceJudge:{},starAreaInfo:{left:NaN,top:NaN,width:NaN,itemWidth:NaN},popup:{show:!1,type:"double",style:"star",itemType:"half"},anchor:{x:0,y:0},ignoreScrollTm:0,timerRecord:[],needExposePopup:!0},methods:{onPageScroll:function(t){this.data.popup.show&&Number(this.data.ignoreScrollTm)<Date.now()&&this.hidePopup()},enoughSpaceToShowPopup:function(t){return this.data.enoughSpaceJudge["index_".concat(t)]},onTouchMove:function(t){if(t.touches[0]){var e=Number(t.currentTarget.dataset.metricIndex);if(!isNaN(e)){var a=this.data.starAreaInfo,s=a.width,i=a.left,o=Math.max(.1,Math.min(s,t.touches[0].clientX-i)),r=5*Math.ceil(o/s*10);if(this.data.supportHalfStar||(r=10*Math.ceil(r/10)),!(-1===e&&r===this.data.star.value||e>=0&&this.data.scores[e].value===r)){this.host.disableScroll(),this.updateAnchor(e,Math.ceil(r/10)-1),this.updatePopupStyle(e,r,"scroll");var n=this.data.supportHalfStar;this.enoughSpaceToShowPopup(e)&&n?(this.showPopup(!1),this.data.needExposePopup&&(this.data.needExposePopup=!1,this.exposePopup(e))):this.hidePopup(),this.update(e,r)}}}},onTapItem:function(t){var e=t.currentTarget.dataset,a=e.index,s=e.metricIndex,i="-1"===s?this.data.star.value:this.data.scores[s].value,o=this.toggleValue(i,Number(a));this.updatePopupStyle(s,o,"tap"),this.updateAnchor(s,a),this.data.ignoreScrollTm=0,this.data.supportHalfStar&&(this.enoughSpaceToShowPopup(s)||(this.data.ignoreScrollTm=Date.now()+500,this.host.scrollToTop("host",!0)),this.showPopup(!0),this.exposePopup(s)),this.update(s,o),this.host.mc({bid:"-1"===s?"b_0z2ih4qe":"b_59n6o8z6",valLab:{custom:{type:"tap"}}})},exposePopup:function(t){this.host.mv({bid:"b_dianping_nova_txncqfo0_mv",valLab:{custom:{type:"-1"===t?"star":"score",index:t}}})},onPopupTap:function(t){var e=t.currentTarget.dataset,a=e.index,s=e.value;this.hidePopup(),this.update(a,s),this.host.mc({bid:"b_dianping_nova_txncqfo0_mc"})},onTouchStart:function(t){this.data.needExposePopup=!0},onTouchEnd:function(t){this.host.enableScroll(),"single"===this.data.popup.style&&this.hidePopup()},hidePopup:function(){this.data.supportHalfStar&&(this.clearTimmer(),this.data.popup.show=!1,this.setData({"popup.show":!1}))},showPopup:function(t){var e=this;this.data.supportHalfStar&&(this.clearTimmer(),t&&this.data.timerRecord.push(setTimeout((function(){e.hidePopup()}),3e3)),this.data.popup.show=!0)},clearTimmer:function(){this.data.timerRecord.forEach((function(t){clearTimeout(t)})),this.data.timerRecord=[]},update:function(t,e){if(t<0)this.data.star.value=e,this.data.star.desc=this.data.star.tips[this.data.star.value/5-1]||"";else{var a=this.data.scores[t];a.value=e,a.desc=a.tips[a.value/5-1]||""}this.updateView(t),this.updateUserData()},updateAnchor:function(t,e){var s=this.data.starAreaInfo,i=s.left,o=(s.top,s.itemWidth),r=s.itemHeight,n=i+(Number(e)+.5)*o,u=(Number(t)+2)*r-a(65);this.data.anchor={x:n,y:u}},updatePopupStyle:function(t,e,a){this.data.popup.style="scroll"===a?"single":"double",this.data.popup.type=t<=-1?"star":"score",this.data.popup.itemType=e%10==0?"full":"half",this.data.popup.value=Math.ceil(e/10),this.data.popup.realValue=e/10,this.data.popup.index=t},updateUserData:function(){var t=this.userData();t.star=this.data.star.value,t.scores=this.data.scores.map((function(t){return{name:t.name,value:t.value}})),this.notifyToDataCenter(),this.save(t)},canSubmit:function(){var t=this.userData();return!(!t||null==t.star)&&((t.scores||[]).length===(this.sectionConfig().score||[]).length&&(t.star>0&&void 0===(t.scores||[]).find((function(t){return void 0===t.value||t.value<=0}))))},userValueType:function(){return"UGCScoreUserData"},getHintMsg:function(){var t=this.userData();if(!t||null==t.star||t.star<=0)return"您还没有为星级打分";var e=this.sectionConfig().score.find((function(e){var a=(t.scores||[]).find((function(t){return t.name===e.scoreName}));return!a||void 0===a.value||a.value<=0}))||{};return"您还没有为".concat(e.scoreName||"","打分")},updateView:function(e){var a=this;this.data.star.style=this.genStyle(this.data.star.value),this.data.scores.map((function(t){return Object.assign(t,{style:a.genStyle(t.value)})}));var s=t({},this.data);void 0!==e&&(delete s.scores,delete s.star,e>=0?(s["scores["+e+"].value"]=this.data.scores[e].value,s["scores["+e+"].desc"]=this.data.scores[e].desc,s["scores["+e+"].style"]=this.data.scores[e].style):(s["star.value"]=this.data.star.value,s["star.desc"]=this.data.star.desc,s["star.style"]=this.data.star.style)),this.setData(s)},genStyle:function(t){var e=this.data.supportHalfStar,a=Math.min(50,Math.max(0,e?t/5*5:t/10*10));return[10,20,30,40,50].map((function(t){return a+5===t?"half":a>=t?"full":e?"zero":"zero_notsupporthalf"}))},toggleValue:function(t,e){var a=this.data,s=a.supportHalfStar,i=a.operationMod;return s?Math.ceil(t/10)-1!==e?1===i?10*(e+1)-5:10*(e+1):t%10==0?t-5:t+5:10*(e+1)},syncTitleWidth:function(){var t=this,e=this;new Promise((function(e){var a=0;wx.createSelectorQuery().in(t).selectAll(".layout_item").boundingClientRect((function(t){t.forEach((function(t){a=Math.max(a,t.width)})),e(a)})).exec()})).then((function(t){t>0&&(e.setData({titleWidth:"".concat(t,"px")}),setTimeout((function(){e.syncStarArea()}),100))}))},syncStarArea:function(){var e=this,a=this;return new Promise((function(s){e.createSelectorQuery().select("#star").boundingClientRect((function(e){a.data.starAreaInfo=t(t({},a.data.starAreaInfo),{},{left:e.left,top:e.top-wx.getSystemInfoSync().statusBarHeight-46,width:e.width,itemWidth:e.width/5,itemHeight:e.height}),s(!0)})).exec()}))},notifyToDataCenter:function(){this.updateDataCenter(require("../data_center_const").SCORE_DATA,{star:this.data.star.value,scores:this.data.scores.map((function(t){return{name:t.name,value:t.value}}))})},convertScoreTips:function(t){return t&&5===t.length&&!this.data.supportHalfStar?t.flatMap((function(t){return[t,t]})):t}},ready:function(){var t=this;this.preloadImage(["https://p0.meituan.net/travelcube/57b6e5736b7de2a73d53a5f038391edb1922.png","https://p0.meituan.net/travelcube/73f0871fe36ac5c0a3ed21d0945286811119.png","https://p0.meituan.net/travelcube/82a4d81ece473c1d86a660cf04a4f4b71942.png","https://p0.meituan.net/travelcube/4f053238d9187f3512c8603cffad6ed9862.png","https://p1.meituan.net/travelcube/a190715a22b7fa426ae2d1d490a2370e948.png","https://p0.meituan.net/travelcube/83b8157ba919f0a83789b08838d561282072.png","https://p0.meituan.net/travelcube/24a3b85fe94be00588bf82acaef91f5d1978.png","https://p0.meituan.net/travelcube/fd25ae3060f952faf2818f9f6fad8d08799.png"]);var e=this.userData(),s=this.getFromDataCenter("__schema_userdata_custom_star__");s&&!isNaN(s)&&s>0&&(this.host.logan.log("schema 传入星级:".concat(s)),e.star=s,this.save(e,!1));var i=this.sectionConfig(),o=i.halfStarConfig,r=void 0===o?{supportHalfStar:!0,operationMod:1}:o;this.data.supportHalfStar=r.supportHalfStar,this.data.operationMod=r.operationMod;var n=this.convertScoreTips(i.star.scoreTips);this.data.star={name:i.star.scoreName,desc:n[(e.star||0)/5-1]||"",tips:n,value:Number(e.star||0)};var u=this;u.data.enoughSpaceJudge["index_".concat(-1)]=!0,wx.createIntersectionObserver().relativeTo("#ugc_navigation_bar",{bottom:a(130),top:1e4}).observe("#".concat(this.sectionKey()),(function(t){0===t.intersectionRatio?u.data.enoughSpaceJudge["index_".concat(-1)]=!0:u.data.enoughSpaceJudge["index_".concat(-1)]=!1})),this.data.scores=i.score.map((function(s,i){u.data.enoughSpaceJudge["index_".concat(i)]=!0;var o=((e.scores||[]).find((function(t){return t.name===s.scoreName}))||{value:0}).value;wx.createIntersectionObserver().relativeTo("#ugc_navigation_bar",{bottom:a(130-96*(i+1)),top:1e4}).observe("#".concat(t.sectionKey()),(function(t){0===t.intersectionRatio?u.data.enoughSpaceJudge["index_".concat(i)]=!0:u.data.enoughSpaceJudge["index_".concat(i)]=!1}));var r=u.convertScoreTips(s.scoreTips);return{name:s.scoreName,desc:r[o/5-1]||"",tips:r,value:Number(o||0)}}));var c=[];c.push(this.data.star.name),this.data.scores.forEach((function(t){c.push(t.name)})),this.notifyToDataCenter(),this.updateView(),this.syncTitleWidth()}}); 
 			}); 	require("packages/dp-wxapp-review/module_pool/score/score.js");
 		__wxRoute = 'packages/dp-wxapp-review/module_pool/title/title';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/module_pool/title/title.js';	define("packages/dp-wxapp-review/module_pool/title/title.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../ugc_base_behavior.js").base;Component({behaviors:[e],data:{},methods:{canSubmit:function(){return!0},getHintMsg:function(){return""}}}); 
 			}); 	require("packages/dp-wxapp-review/module_pool/title/title.js");
 		__wxRoute = 'packages/dp-wxapp-review/module_pool/upload_consume/upload_consume';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/module_pool/upload_consume/upload_consume.js';	define("packages/dp-wxapp-review/module_pool/upload_consume/upload_consume.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../ugc_base_behavior").base;Component({behaviors:[t],properties:{},data:{uploadIcon:"https://p0.meituan.net/scarlett/64fcf7c898b83a27ce6ccf65e04669ed4249.png",maxUploadCount:5,isUploading:!1,subTitle:[]},methods:{canSubmit:function(){return!this.sectionConfig().must||Boolean(this.userData().photos)&&this.userData().photos.length>0},userValueType:function(){return"BaseUGCUserData"},getHintMsg:function(){return this.sectionConfig().notice||"您还没有上传消费凭证哦~"},update:function(t){t=t||[],this.save({photos:t.map((function(t){return t.uploadedPhotoInfo?t.uploadedPhotoInfo:{photoKey:t.url,path:t.path,width:t.width,height:t.height}}))})},onDataUpdate:function(t){var o=t.detail.photoList;this.update(o)},onAddPhotoClick:function(){this.host.mc({bid:"b_dianping_nova_upload_invoice_mc",valLab:{custom:{source:""}}})},bindJumpViewSamples:function(t){var o=t.target.dataset.jumpurl;this.host.openWebUrl(o),this.host.mc({bid:"b_dianping_nova_invoice_sample_mc",valLab:{custom:{source:""}}})}},ready:function(){this.host.mv({bid:"b_dianping_nova_purchase_invoice_mv",valLab:{custom:{show_style:this.sectionConfig().jumpUrl?1:0,source:""}}}),this.sectionConfig().jumpUrl&&this.host.mv({bid:"b_dianping_nova_invoice_sample_mv",valLab:{custom:{source:""}}});try{var t=this.sectionConfig().subTitle;t&&("string"==typeof t&&(t=JSON.parse(t)),this.setData({subTitle:t}))}catch(t){this.host.owlErr("解析消费凭证SubTitle异常",this.sectionConfig().subTitle)}var o=this.selectComponent("#uploader");o&&(o.host=this.host)}}); 
 			}); 	require("packages/dp-wxapp-review/module_pool/upload_consume/upload_consume.js");
 		__wxRoute = 'packages/dp-wxapp-review/module_pool/upload_pic/upload_pic';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/module_pool/upload_pic/upload_pic.js';	define("packages/dp-wxapp-review/module_pool/upload_pic/upload_pic.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../ugc_base_behavior").base;Component({behaviors:[t],properties:{},data:{maxUploadCount:20,hints:[]},methods:{update:function(t,e){t=t||[],e=e||[],this.save({photos:t.map((function(t){return t.uploadedPhotoInfo?t.uploadedPhotoInfo:{photoKey:t.url,path:t.path,width:t.width,height:t.height}})),videos:e.map((function(t){return t.uploadVideoInfo?t.uploadVideoInfo:{width:t.width,height:t.height,duration:t.duration,size:t.size,fileId:t.fileId,path:t.path,keyUrl:t.url,coverUrl:(t.cover||{}).url}}))}),this.updateDataCenter(require("../data_center_const").PIC_EXIF_DATA,t.map((function(t){return{width:t.width,heidht:t.height}})))},onAddPhotoClick:function(){this.host.mc({bid:"b_epxyn46e",valLab:{}})},onAddVideoClick:function(){},onDataUpdate:function(t){var e=t.detail,i=e.photoList,o=e.videoList;this.update(i,o)},canSubmit:function(){return!0},getHintMsg:function(){return""},userValueType:function(){return"BaseUGCUserData"}},ready:function(){var t=this.sectionConfig().hints;if(t)try{this.setData({hints:JSON.parse(t)})}catch(e){this.host.owlErr("解析传图模块Hints异常",t)}var e=this.selectComponent("#uploader");e&&(e.host=this.host)}}); 
 			}); 	require("packages/dp-wxapp-review/module_pool/upload_pic/upload_pic.js");
 		__wxRoute = 'packages/dp-wxapp-review/pages/index/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/pages/index/index.js';	define("packages/dp-wxapp-review/pages/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../@babel/runtime/helpers/Objectvalues");var e=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),t=require("../../../../@babel/runtime/helpers/typeof");require("../../../../@babel/runtime/helpers/Arrayincludes");var o=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../dp-wxapp-review/data_factory/ugc_spec_event"),i=require("../../dp-wxapp-review/must_dependency/ENUM/system_event"),a=require("../../module_pool/data_center_const"),r=a.SUPPORT_ANONYMOUS,s=a.ANONYMOUS_DATA,c=a.SUPPORT_NICKNAME,u=a.SCHEMA_CUSTOM_STAR,d=a.NICK_MODIFY_DATA,p=a.PIC_EXIF_DATA,h=require("../../dp-wxapp-review/utils/uuid").uuid,l=require("../../module_pool/module_mapping"),g=l.MODULE_POOL,f=l.SUPPORT_MODULES,m=require("../../dp-wxapp-review/data_factory/metric_constant.js"),v=m.MONITOR_SUBMIT,y=m.MONITOR_FETCH_MODULE,I=m.MONITOR_NOT_SUPPORT_MODULES,D=m.MONITOR_SESSION_START,S=m.MONITOR_SESSION_END,b=m.MONITOR_LOGIN,w=m.MONITOR_APP_ON_HIDE,_=m.MONITOR_APP_ON_SHOW,T=require("../../dp-wxapp-review/data_factory/finish_type").FinishType,C=require("../../dp-wxapp-review/media_uploader_pipline.js").MediaUploadPipline,O=require("../../dp-wxapp-review/horn_manager"),E=O.getAbString,A=O.initHorn,x=require("../../dp-wxapp-review/ugc_reporter").reportUgcMetric,U=require("../../dp-wxapp-review/logger"),R=U.reportError,L=U.log,P={cancelEvent:"onDialogCancelClick",confirmEvent:"onDialogConfirmClick",closeEvent:"onDialogCloseClick",dissmissEvent:"onDialogDismiss",showEvent:"onDialogShow"},N="delay_show_module",k=wx.getSystemInfoSync();getApp().induction.OWL.page({pageName:"index",eventBus:void 0,dataCenter:void 0,componectInjected:{},needScrollEventModules:[],lxData:{},autoRetry:!1,retryCount:1,finishType:T.OTHERS,sessionId:"unknown",pageForceFinish:!1,data:{backUrl:"",navigationHeight:k.statusBarHeight+46,systemInfo:k,isShowLoading:!0,isSubmitting:!1,showModule:!1,errorInfo:void 0,modules:[],baseInfo:{},componentPool:g,scrollToView:"",scrollTop:0,scrollWithAnimation:!1,dialogExtra:{},queryInfo:"",launchOptions:"",progress:0},autoUnRegister:[],pageUnload:!1,componentReadyCounter:0,timeoutRecord:{},requestSucTm:-1,moduleShowTm:-1,onLoadTm:-1,loginType:"unknown",hasReportedOfflineCode:!1,onComponentLifecycle:function(e){switch(e.detail.event){case"onComponentCreated":break;case"onComponentAttached":try{this.componentReadyCounter+=1,this.initComponent(e.detail.id)}catch(e){this.error("初始化模块代码异常",e)}break;case"onComponentReady":this.componentReadyCounter-=1,this.componentReadyCounter<=0&&this.data.showModule&&(this.log("模块完成ready,开始触发页面展示,耗时:"+(Date.now()-this.requestSucTm)),this.setData({isShowLoading:!1}),this.moduleShowTm=Date.now(),this.finishType=T.NONE_OPS,this.clearTimeout(N))}},clearTimeout:function(e){function t(t){return e.apply(this,arguments)}return t.toString=function(){return e.toString()},t}((function(e){this.timeoutRecord[e]&&(clearTimeout(this.timeoutRecord[e]),this.timeoutRecord[e]=void 0)})),initComponent:function(e){this.log("初始化模块",e);var t=this.findComponentById(e);t?(t.onPageScroll&&this.needScrollEventModules.push(t),t.host=this.componectInjected):this.error("未找到模块",e,"【模块初始化异常】")},prepareComponentInjected:function(){var e={};e.eventBus=this.eventBus,e.dataCenter=this.dataCenter,e.storageMgr=this.storageMgr,e.navigation=this.navigation,e.openWebUrl=this.openWebUrl,e.logan=this.logan,e.h=this.h,e.pv=this.pv,e.mv=this.mv,e.mc=this.mc,e.me=this.me,e.owlInfo=this.owlInfo,e.owlErr=this.owlErr,e.metricReport=this.metricReport,e.showToast=this.showToast,e.hideToast=this.hideToast,e.showAlert=this.showAlert,e.showDialog=this.showDialog,e.hideDialog=this.hideDialog,e.getConfig=getApp().getConfig,e.scrollToTop=this.scrollToTop,e.disableScroll=this.disableScroll,e.enableScroll=this.enableScroll,e.uploadPipline=this.uploadPipline,e.showUgcLoading=this.showUgcLoading,e.hideUgcLoading=this.hideUgcLoading;var t=this;e.isSubmitting=function(){return t.data.isSubmitting},Object.keys(e).forEach((function(t){console.assert(e[t],"inject function:[".concat(t,"] error"))})),this.componectInjected=e},injectBaseFunction:function(){var e=this;this.sc=o({},getApp().sc),this.sc.owlErr||(this.sc.owlErr=R),this.logan=getApp().induction.LOGAN,this.lx=getApp().induction.LX,this.navigation={forwardTo:function(t){e.inSubPackage()&&t.url&&(t.url="/packages/dp-wxapp-review".concat(t.url)),getApp().navigation.forwardTo(t)},back:function(t){var o=e.selectComponent("#ugc_navigation_bar");o?o.back():getApp().navigation.back()},redirectTo:function(t){e.inSubPackage()&&t.url&&(t.url="/packages/dp-wxapp-review".concat(t.url)),getApp().navigation.redirectTo(t)}},this.h=getApp().h,this.storageMgr=getApp().cache,this.scrollToTop=function(t,o){e.setData({scrollWithAnimation:o}),setTimeout((function(){"host"===t?e.setData({scrollTop:0}):e.setData({scrollToView:t})}),0)},this.disableScroll=function(){e.setData({disableScroll:!0})},this.enableScroll=function(){e.setData({disableScroll:!1})},this.showUgcLoading=function(t){e.setData({showUgcLoading:!0,loadingDesc:t.desc})},this.hideUgcLoading=function(){e.setData({showUgcLoading:!1,loadingDesc:""})},this.openWebUrl=function(t){var o=t;o.includes("dianping://web")&&(o=function(e,t){if(e&&t){var o=RegExp("[?&]".concat(t,"=([^&]*)")).exec(e);return o&&decodeURIComponent(o[1].replace(/\+/g," "))}}(o,"url"),e.log("检测到跳转点评Schema,进行链接转换",o)),e.log("跳转到Web页面",o),o&&getApp().navigation.forwardTo({url:"/pages/webview/webview?url=".concat(encodeURIComponent(o))})},this.showToast=function(t){e.sc.showToast(t)},this.hideToast=function(){e.sc.hideToast()},this.showAlert=function(t){e.sc.showAlert(t)},this.pv=function(t){t.valLab=e.appendBaseLxData(t.valLab),getApp().induction.LX.pageView(t.cid,t.valLab)},this.mv=function(t){t.valLab=e.appendBaseLxData(t.valLab),getApp().induction.LX.moduleView(t.bid,t.valLab,{cid:"c_6odc5drb"})},this.mc=function(t){t.valLab=e.appendBaseLxData(t.valLab),getApp().induction.LX.moduleClick(t.bid,t.valLab,{cid:"c_6odc5drb"})},this.me=function(t){t.valLab=e.appendBaseLxData(t.valLab),getApp().induction.LX.moduleEdit(t.bid,t.valLab,{cid:"c_6odc5drb"})},this.owlErr=function(t){e.sc.owlErr(t.name,{msg:t.msg,extra:o({pageQuery:e.options,launchOptions:e.appLaunchOptions},e.getUserInfo())},t.tag||"【".concat(t.name,"】")),e.log(t.name,t)},this.owlInfo=function(t){e.sc.owlInfo(t.name,t.msg,t.tag),e.log(t.name,t)},this.metricReport=function(t){t.tags=Object.assign({dotsource:e.getQueryData("dotsource")||(Boolean(e.getQueryData("utm_source"))?-1:0),utm_source:e.getQueryData("utm_source")||(Boolean(e.getQueryData("dotsource"))?"dotsource":"unknow"),sessionId:e.sessionId,logintype:e.loginType,local_tm:Date.now()},t.tags),x(t)},this.log=L,this.error=function(t,o,n){e.owlErr({name:t,msg:o,tag:n})},this.uploadPipline=C()},onPageScroll:function(e){this.finishType===T.NONE_OPS&&(this.finishType=T.SCROLL_OPS),this.dispatchScrollEvent(e)},dispatchScrollEvent:function(e){(this.needScrollEventModules||[]).forEach((function(t){t.onPageScroll&&t.onPageScroll(e)}))},errorButtonClick:function(e){this.log("ErrorBtnClick",e,this.data.errorInfo),this.data.errorInfo&&this.data.errorInfo.button&&"function"==typeof this.data.errorInfo.button.action&&this.data.errorInfo.button.action()},emptyTouchMove:function(){},onAppShow:function(){this.metricReport({name:_,value:0,tags:{finishType:this.finishType}})},onAppHide:function(){this.metricReport({name:w,value:Date.now()-this.onLoadTm,tags:{finishType:this.finishType}}),this.reportNow()},onBackPressed:function(e){var t=this.selectComponent("#ugc_navigation_bar");t&&t.back?t.back():getApp().navigation.back()},onDialogEvent:function(e){this.dispatchDialogEvent(e)},onDialogConfirmClick:function(e){this.log("DialogConfirm",e),this.hideDialog({id:e})},onDialogShow:function(e){this.log("onDialogShow",e)},onDialogDismiss:function(e){this.log("DialogDismiss",e),"dp-dialog-error"===e&&this.onBackPressed()},onDialogCloseClick:function(e){this.log("DialogClose",e)},dispatchDialogEvent:function(e){var t=this;this.log("diapatch dialog event",e);var o=e.type,n=e.detail,i=P[o];if(i){var a=this;(n.hostModules||[]).map((function(e){return"host"===e?{key:e,value:a}:{key:e,value:a.findComponentBySectionClass(e)}})).forEach((function(e){e.value[i]?e.value[i](n.id):t.log("无法找到回调方法",e.key)}))}else this.error("弹窗回调事件异常",e)},showDialog:function(e){var t=e.id,o=e.cancelText,n=e.confirmText,i=e.extra,a=this.selectComponent("#".concat(t));a&&(a.setData({cancelText:o||"",confirmText:n||""}),this.data.dialogExtra[t]=i,this.setData({dialogExtra:this.data.dialogExtra}),a.showModal())},hideDialog:function(e){var t=e.id,o=this.selectComponent("#".concat(t));o&&o.hideModal()},showDpDialog:function(e){this.showDialog({id:"dp-dialog-error",cancelText:e.cancelText||"",confirmText:e.confirmText||"",extra:{content:e.content}})},analyseSource:function(){var e="0"===this.getQueryData("refertype")?this.getQueryData("referid"):"";this.lxData={poi_id:this.getQueryData("shopUuid")||this.getQueryData("shopId")||e,order_id:this.getQueryData("orderId")||"",shopuuid:this.getQueryData("shopUuid")||"",shopId:this.getQueryData("shopId")||"",category:"unknown",categoryId:"-999",previous_login:"unknown",pay_env:"unknown",utm_source:this.getQueryData("utm_source")||"",ugc_trace_id:this.sessionId,dotsource_id:this.getQueryData("dotsource")||""},this.pv({cid:"c_6odc5drb",valLab:{qrcode_id:this.getQueryData("offlinecode")||""}}),this.log("打点信息",this.lxData)},reportOfflineCode:function(){var e=this;if(!this.hasReportedOfflineCode){this.hasReportedOfflineCode=!0;var t=this.getReferInfo().offlinecode;if(t){var o=getApp().getConfig().ENV,n=!o||-1===["dev","beta","test"].indexOf(o)?"https://apimobile.meituan.com/qrcode/report":"https://api.mobile.wpt.test.sankuai.com/qrcode/report",i=this.getUserInfo();getApp().bridge.request({method:"POST",data:{userId:i.userId,shareCode:t,appPlatform:"dp_wx"},url:n}).then((function(t){e.log("上报扫码信息结果: ".concat(JSON.stringify(t)))})).catch((function(e){R("上报扫码信息失败",e)}))}}},updateLxData:function(e){this.lxData.category=e.shopCategory||this.lxData.category,this.lxData.categoryId=e.shopCategoryIds&&e.shopCategoryIds[0]||this.lxData.categoryId,this.lxData.shopuuid=e.shopuuid||this.lxData.shopuuid,this.lxData.shopId=e.shopId||this.lxData.shopId,this.lxData.poi_id=this.lxData.shopId||this.lxData.shopuuid},getUserInfo:function(){var e=getApp().bridge.getWxUser(),t=getApp().bridge.getIdSync().openIdPlt;return{openId:e.openId,openIdPlt:t,userId:e.userId,unionId:e.unionId}},appendBaseLxData:function(e){var t=this.getUserInfo(),n=Object.assign(o(o({},this.lxData),{},{openid:t.openId,openidplt:t.openIdPlt,unionid:t.unionId,user_id:t.userId,city_id:-1}),e);return n.custom||(n.custom={}),["unionid","pay_env","openid","openidplt","user_id","category","categoryId","city_id","utm_source","ugc_trace_id","dotsource_id","previous_login","qrcode_id"].forEach((function(e){return function(e,t){void 0!==t[e]&&(t.custom[e]=t[e],delete t[e])}(e,n)})),n},parseSchemaUserData:function(){var e=this.getQueryData("userdata");if(e&&e.length>0){var t=JSON.parse(decodeURIComponent(e));t.star&&!isNaN(t.star)&&this.dataCenter.dataUpdate(u,t.star)}var o=(this.appExtraData.extInfo||{}).customStar;isNaN(o)||this.dataCenter.dataUpdate(u,o)},subscribeUserData:function(){var e=this;this.registerEvent(n.APPLY_USER_DATA_CHENGED,(function(t,o){var n=o.userData,i=o.sectionKey,a=o.sectionType,r=o.userTrigger;o.disableLog||e.log("USERDATA_CHANGED",i,n);var s=e.findSessionDataById(i);s?s.userData=n:e.error("【更新用户数据失败】","未找到模块==>[".concat(a,"]:::[").concat(i,"], \n").concat(JSON.stringify(e.data.modules))),r&&(e.finishType=T.EDIT_OPS)}),"write_page")},getQueryData:function(e){if(e)return this.options[e]||this.options[e.toLowerCase()]||this.appExtraData[e]||this.appExtraData[e.toLowerCase()]||void 0},processParams:function(){this.log("打开写评价页面,开始参数解析"),!this.appLaunchOptions&&(this.appLaunchOptions=getApp().bridge.getShowOptions()),this.log("页面跳转链接",this.options),this.log("小程序启动参数",this.appLaunchOptions),this.appLaunchOptions&&this.appLaunchOptions.referrerInfo?(this.appExtraData=this.appLaunchOptions.referrerInfo.extraData||{},"object"!==t(this.appExtraData)&&(this.appExtraData=JSON.parse(extraData||"{}"))):this.appExtraData={},this.setData({backUrl:this.options.backurl,queryInfo:JSON.stringify(this.options),launchOptions:JSON.stringify(this.appLaunchOptions)});try{var e=this.appExtraData.extInfo||{},o=e.paytime,n=e.ammount,i=e.paychannel;this.cxmap={paytime:o,amount:n,paychannel:i}}catch(e){}},checkParams:function(){var e=this;return new Promise((function(t,o){e.log("1.开始校验参数");var n=e.getReferInfo();n.referid||n.refertype?t():o({errorCode:102,errorInfo:{msg:"必填参数缺失"}})}))},inSubPackage:function(){return!Boolean(getApp().getConfig().IS_NOT_SUBPACKAGE)},getRequestInfo:function(){var e=this.getReferInfo(),t=e.referid,o=e.refertype,n=e.recommendid,i=e.refertoken,a=e.actionid,r=e.actiontype,s=e.shopid,c=e.shopuuid,u=e.contentid,d=e.dotsource,p=e.offlinecode,h={referid:t,refertype:o,contenttype:this.inSubPackage()?22:21,context:JSON.stringify({env:this.getQueryData("env")||"dp",referid:t,refertype:o,contentid:u,recommendid:n,refertoken:i,actionid:a,actiontype:r,shopid:s,shopuuid:c,dotsource:d,offlinecode:p})};return u&&(h.contentid=u),h},getReferInfo:function(){var e=this.getQueryData("shopId"),t=this.getQueryData("shopUuid"),o=this.getQueryData("referId")||e||t,n=this.getQueryData("referType")||0,i=this.getQueryData("actionId"),a=this.getQueryData("actionType"),r=this.getQueryData("dotsource"),s=this.getQueryData("spectoken"),c=this.getQueryData("recommendId"),u=this.getQueryData("referToken"),d=this.getQueryData("offlinecode");return{referid:o,contentid:this.getQueryData("contentId"),refertype:n,shopid:e,shopuuid:t,actionid:i,actiontype:a,dotsource:r,spectoken:s,recommendid:c,refertoken:u,offlinecode:d}},requestModules:function(){var e=this,t=this;this.data.isShowLoading=!0,this.data.showModule=!1,this.data.errorInfo=null,this.data.baseInfo=null,this.data.modules=[],this.finishType=T.LOADING,this.setData(o({},this.data));var n=Date.now();this.checkParams().then((function(){e.log("2.开始登录校验本地token");var t=getApp().bridge.getToken();return t&&t.length>0?(e.log("2.1 本地token有效,跳过触发登录"),e.metricReport({name:b,value:0,tags:{status:200,slience:!1,type:"ready"}}),new Promise((function(e){e({code:200,token:t,logintype:"ready"})}))):(e.log("2.1 本地无有效token,开始触发登录"),getApp().bridge.login(!1))})).then((function(t){if(e.log("3.校验登录结果",t),t&&200===t.code){e.reportOfflineCode(),A({openId:t.openId,openIdPlt:t.openIdPlt});var n=e.getRequestInfo();return e.log("4.开始进行网络请求",n),e.loginType=t.logintype||e.loginType,getApp().bridge.request({url:"".concat(getApp().getConfig().MAPI_DOMAIN,"/mapi/ugcwrite/contentmodules.bin"),data:o({},n)})}throw e.error("登录失败",t),{errorCode:100,errorInfo:{msg:t.msg||""}}})).then((function(t){if(e.log("5.开始校验返回数据"),200!==t.statusCode||!t.data){e.error("接口返回数据失败",t,"【配置接口异常-".concat(t.statusCode,"】")),401===t.statusCode&&(getApp().bridge.loginout(),e.autoRetry=!0);var o=t.data&&t.data.data&&JSON.parse(t.data.data)||{};throw{errorCode:101,errorInfo:{code:t&&t.data&&t.data.code||0,prompt:o.prompt,positiveBtn:o.positiveBtn,flag:t&&t.data&&t.data.flag||0}}}return t.data})).then((function(o){var n={};e.log("6.开始数据转换");var i=[];return n.modules=o.groups.map((function(t){return t.modules.map((function(e){var t=e.userData,o=e.sectionType,i=e.sectionKey,a=e.sectionClass;return delete e.userData,delete e.sectionType,delete e.sectionKey,delete e.sectionClass,"ugc_baseinfo_module"===a&&(n.baseInfo=e),{userData:t,sectionType:o,sectionClass:a,sectionKey:i,sectionConfig:e}})).filter((function(t){if(f.find((function(e){return t.sectionClass===e.clazz})))return!0;"ugc_baseinfo_module"!==t.sectionClass&&i.push({sectionType:t.sectionType,sectionClass:t.sectionClass,sectionKey:t.sectionKey}),e.log("过滤小程序不支持的模块-".concat(t.sectionClass))}))})).filter((function(e){return e&&e.length>0})),e.metricReport({name:I,value:i.length,tags:{query:JSON.stringify(e.options),detail:JSON.stringify(i),env:t.getQueryData("env")||"dp"}}),e.log("数据转换成功",n),n})).then((function(o){if(e.log("7.开始校验模块完整性"),!o.baseInfo||!o.modules||0===o.modules.length)throw{errorCode:109,errorInfo:{msg:"模块配置数据异常"}};return e.dataCenter.dataUpdate(r,!1),e.dataCenter.dataUpdate(c,!1),o.modules.forEach((function(o){o.forEach((function(o){if(o.sectionClass&&o.sectionKey&&o.sectionType||t.error("Section数据缺失",o),"ugc_anonymous_module"===o.sectionClass){e.dataCenter.dataUpdate(r,!0);var n=Boolean((o.userData||{}).status);e.dataCenter.dataUpdate(s,{anonymous:n})}else"ugc_recommend_name_module"===o.sectionClass&&e.dataCenter.dataUpdate(c,!0)}))})),o})).then((function(o){e.log("8.开始刷新页面"),e.parseSchemaUserData(),e.updateLxData(o.baseInfo),t.setData({isShowLoading:!0,showModule:!0,errorInfo:null,baseInfo:o.baseInfo,modules:o.modules}),t.requestSucTm=Date.now(),t.timeoutRecord[N]=setTimeout((function(){t.data.isShowLoading&&(t.setData({isShowLoading:!1}),t.finishType=T.NONE_OPS,t.moduleShowTm=Date.now(),t.error("模块延时展示超时"))}),1e3),e.metricReport({name:y,value:Date.now()-n,tags:{status:200,query:JSON.stringify(t.options),env:t.getQueryData("env")||"dp"}})})).catch((function(o){if(e.pageUnload)e.error("获取模块配置流程异常",o,"【页面退出】");else{e.error("获取模块配置流程异常",o,"【获取配置异常】");var i={isShowLoading:!1,baseInfo:null,modules:[],errorInfo:{button:{text:"点击重新加载",action:function(){e.requestModules()}},iconType:"netwrok",text:"网络好像飞到了外太空..."}};if(100===o.errorCode)e.finishType=T.NOT_LOGIN,i.errorInfo={button:{text:"去登录",action:function(){e.requestModules()}},text:"请完成登录之后再重试",iconType:"error"};else if(101===o.errorCode){var a=o.errorInfo.flag;99===a?(e.finishType=T.BUSINESS_ERROR,i.errorInfo={text:o.errorInfo.prompt,button:null,iconType:"error"}):1===a?(e.finishType=T.BUSINESS_ERROR,i.errorInfo={text:o.errorInfo.prompt,button:null,iconType:"error"},e.showDpDialog({content:o.errorInfo.prompt,cancelText:null,confirmText:o.errorInfo.positiveBtn||"我知道了"})):(e.finishType=T.NETWORK_ERROR,i.errorInfo.text="网络好像飞到了外太空...",i.errorInfo.iconType="network",i.errorInfo.button={text:i.errorInfo.buttonMsg||"点击重新加载",action:function(){e.requestModules()}})}else 102===o.errorCode?(e.finishType=T.SCHEMA_ERROR,i.errorInfo.button=null,i.errorInfo.text="参数异常",i.errorInfo.iconType="error"):(e.finishType=T.OTHERS,i.errorInfo.button={text:i.errorInfo.buttonMsg||"点击刷新",action:function(){e.requestModules()}},i.errorInfo.text="网络好像飞到了外太空...",i.errorInfo.iconType="network");e.metricReport({name:y,value:Date.now()-n,tags:{status:o.errorCode,msg:i.errorInfo.text,errorType:o.errorInfo&&o.errorInfo.flag||1e3,query:JSON.stringify(t.options),env:t.getQueryData("env")||"dp"}}),t.setData(i),t.autoRetry&&t.retryCount>0&&(t.retryCount-=1,t.autoRetry=!1,t.requestModules(),t.error("触发自动重试",o))}}))},onSubmitSuc:function(e,t){var o=this;this.submitProgressUpdate(100),this.log("发布成功",e),this.finishType=T.SUCCESS,this.mc({bid:"b_2crlit6o",valLab:{custom:{content_id:e.contentId,scene_type:this.userCapturedScreen?"1":"0",picture_info:this.dataCenter["$".concat(p)]||[],location_info:this.lbsInfo}}}),this.metricReport({name:v,value:Date.now()-this.startSubmitTm,tags:{status:200,reviewId:e.contentId,env:this.getQueryData("env")||"dp",mediaRecord:t,ab:E()}}),this.updateNickName();try{var i=this.getReferInfo(),a=this.data.baseInfo;getApp().env.notify(n.APPLY_ADD_REVIEW_SUCCESS,{reviewId:e.contentId,referId:i.referid,referType:i.refertype,shopId:a.shopId||i.shopid,shopuuid:a.shopuuid||i.shopuuid,specToken:i.spectoken,status:200})}catch(e){this.error("发布成功广播异常",e,"【发布成功广播异常】")}var r=this.appendBaseLxData({}),s=this.getQueryData("backurl");setTimeout((function(){o.onSubmitComplete(),o.navigation.redirectTo({url:"/pages/result/result?backToSourceMp=".concat(o.getQueryData("needBack"),"&customToken=").concat(o.getQueryData("customToken"),"&lxData=").concat(encodeURIComponent(JSON.stringify(r))).concat(s?"&backurl=".concat(s):"","&result=").concat(encodeURIComponent(JSON.stringify(e)))})}),200)},onSubmitFail:function(e,t){this.showDialog({id:"dp-dialog-submit-error",confirmText:"我知道了",extra:{content:e.notice||"请重试\n多次重试失败请联系客服"}}),this.finishType=T.SUBMIT_FAIL,this.error("发布失败",e),this.metricReport({name:v,value:Date.now()-this.startSubmitTm,tags:{status:e.statusCode||400,env:this.getQueryData("env")||"dp",mediaRecord:t,ab:E()}}),this.onSubmitComplete()},onSubmitComplete:function(){this.hideUgcLoading(),this.setData({isSubmitting:!1})},updateNickName:function(){var e=this.dataCenter["$".concat(d)]||{},t=e.nickName,o=e.nickNameId,n=e.used;t&&n&&(this.log("开始修改昵称",t),getApp().bridge.getFingerprint().then((function(e){getApp().bridge.request({method:"POST",data:{cx:e,nickname:t,presetnicknameid:o},url:"".concat(getApp().getConfig().MAPI_DOMAIN,"/mapi/updateprofile.bin")}).then((function(e){L("update nickname success",{nickName:t,res:e})}),(function(e){R("修改昵称失败",e)})).catch((function(e){R("修改昵称异常",e)}))})))},photoUploaded:function(e){return e&&(e.photoKey||e.picUuid||e.photoId||e.photoIdLong)},videoUploaded:function(e){return e&&e.fileId&&e.keyUrl},uploadMedia:function(){var t=this,n=Date.now(),i=[],a=[];this.data.modules.flat().map((function(e){return e.userData})).filter((function(e){return e&&e.photos&&e.photos.length>0||e&&e.videos&&e.videos.length>=0})).forEach((function(e){e.photos&&e.photos.length>0&&(i=i.concat(e.photos.filter((function(e){return!t.photoUploaded(e)})))),e.videos&&e.videos.length>0&&(a=a.concat(e.videos.filter((function(e){return!t.videoUploaded(e)}))))})),this.log("待上传图片",i.length,i),this.log("待上传视频",a.length,a);var r=new Map;i.forEach((function(e){r.set(e.path,{path:e.path,type:"photo",total:(a.length>0?59:99)/i.length,current:0})})),a.forEach((function(e){r.set(e.path,{path:e.path,type:"video",total:i.length>0?40:99,current:0})}));var s={needUploadPhotoCount:i.length,needUploadVideoCount:a.length};if(0===r.size)return this.log("没有待上传的图片视频，直接发布"),s.cost=Date.now()-n,new Promise((function(e){e({code:200,recorder:s})}));var c=this;return new Promise((function(t,u){var d=function(){var e=Array.from(r.values()).reduce((function(e,t){return e+t.total*t.current}),0);c.submitProgressUpdate(Math.floor(e))},p={onPhotoUploadSuccess:function(e){var t=r.get(e.path);t.current=1,t.status="success",t.url=e.url,d(),h()},onPhotoUploadProgress:function(e){r.get(e.path).current=e.progress/100,d()},onPhotoUploadFail:function(e){r.get(e.path).status="fail",h()},onVideoUploadComplete:function(e){200===e.status?r.set(e.video.path,o(o({},r.get(e.video.path)),{},{video:e.video,current:1,status:"success"})):r.set(e.video.path,o(o({},r.get(e.video.path)),{},{status:"fail"})),h()},onVideoUploadProgress:function(e){r.get(e.path).current=e.progress,d()}},h=function(){var o,i,a=0,d=0,h=e(r.values());try{for(h.s();!(i=h.n()).done;){var l=i.value;"success"===l.status?a++:"fail"===l.status&&(d++,o||(o=l))}}catch(e){h.e(e)}finally{h.f()}var g=r.size;g===d+a?(c.uploadPipline.unregister(p),s.cost=Date.now()-n,d>0?(c.log("图片/视频上传失败",d),u({statusCode:400,notice:"".concat("video"===o.type?"视频":"图片","上传失败，请重试\n多次失败请联系客服"),recorder:s})):(c.log("图片/视频上传成功",g),t({code:200,uploadedMedias:r,recorder:s}))):c.log("图片、视频尚未上传完","上传成功:".concat(a,";上传失败:").concat(d,";上传中:").concat(g-a-d))};c.uploadPipline.register({photos:i,video:a[0],callback:p})}))},submitProgressUpdate:function(e){this.showUgcLoading({desc:"内容已上传".concat(e,"%\n请勿离开小程序")})},handlePublish:function(){var e=this;if(this.data.isSubmitting)this.log("正在提交中...");else{this.startSubmitTm=Date.now(),this.log("进入提交流程,开始检查必填模块是否Ready");var t=this.checkSubmit();if(this.log("必填模块校验完成",t),t){this.setData({isSubmitting:!0});var n=this;this.submitProgressUpdate(0),this.uploadMedia().then((function(t){var i=t.uploadedMedias,a=t.recorder;e.log("图片/视频上传成功,开始构建提交数据");var r=e.buildSubmit(i);e.log("提交数据详情",r),e.finishType=T.SUBMITTTING,e.submitProgressUpdate(99),getApp().bridge.getFingerprint().then((function(e){n.log("获取cx字段成功",e);var t=n.getRequestInfo();return n.log("获取ReferInfo",t),getApp().bridge.request({method:"POST",data:o(o({},t),{},{modules:encodeURIComponent(JSON.stringify(r)),cx:e}),url:"".concat(getApp().getConfig().MAPI_DOMAIN,"/mapi/ugcwrite/submitmodules.bin")})})).then((function(e){n.log("网络请求完成",e),e&&200===e.statusCode&&e.data&&e.data.success?n.onSubmitSuc(e.data,a):n.onSubmitFail(o(o({},e),{},{notice:"网络异常，请重试\n多次失败请联系客服"}),a)})).catch((function(e){n.error("提交流程异常",e),n.onSubmitFail(e,a)}))})).catch((function(e){e=e||{},n.onSubmitFail(e,e.recorder)}))}else this.finishType=T.MODULE_FILL_REQUIRE}},buildSubmit:function(e){var t=this,n={},i=[],a=e||new Map;return this.data.modules.flat().filter((function(e){return e.userData})).forEach((function(e){e.userData&&e.userData.videos&&(e.userData.videos=e.userData.videos.map((function(e){if(t.videoUploaded(e))return e;var n=a.get(e.path);return n?o(o({},e),{},{fileId:n.video.fileId,keyUrl:n.video.url,coverUrl:n.video.cover.url}):(i.push(e),e)}))),e.userData&&e.userData.photos&&(e.userData.photos=e.userData.photos.map((function(e){if(t.photoUploaded(e))return e;var n=a.get(e.path);return n?o(o({},e),{},{photoKey:n.url,bigUrl:n.path}):(i.push(e),e)}))),n["".concat(e.sectionKey)]=e.userData})),i.length>0&&this.error("提交阶段图片未上传完",i),n},onLoad:function(e){var t=this;if(!this.inSubPackage()){var o=(wx.getEnterOptionsSync&&wx.getEnterOptionsSync()||getApp().bridge.getShowOptions()).scene;if(-1!==[1007,1008,1073].indexOf(o))return L("force close page, options"+JSON.stringify(o)),R("FORCE_CLOSE_BY_FORBIDDEN",JSON.stringify(o)),wx.reLaunch({url:"/pages/find/find?showForbiddenToast=true"}),void(this.pageForceFinish=!0)}this.sessionId=h(),getApp().bridge.getIdAsync().then((function(e){var o=e.openId,n=e.openIdPlt;e.code;o&&n?(t.log("启动时获取到openid,触发Horn初始化"),A({openId:o,openIdPlt:n})):t.log("启动时未获取到openid",e)})),getApp().env.register(i.ON_APP_SHOW,this.onAppShow),getApp().env.register(i.ON_APP_HIDE,this.onAppHide),this.onLoadTm=Date.now();var n=new(require("../../dp-wxapp-review/must_dependency/swap_data.js/app_env.js"))("UGC_WRITE_EVENT_BUS"),a=new(require("../../dp-wxapp-review/must_dependency/swap_data.js/swap_data.js"))(n,"UGC_WRITE");this.userCaptureScreenHandler=function(e,o){t.log("userCaptureScreen",o),t.userCapturedScreen=!0},this.lbsInfo=getApp().bridge.getLbsSync()||{},getApp().env.register("__user_capture_screen__",this.userCaptureScreenHandler),this.eventBus=n,this.dataCenter=a,this.injectBaseFunction(),this.prepareComponentInjected(),this.processParams(),this.analyseSource(),this.subscribeUserData(),this.requestModules(),this.metricReport({name:D,value:1,tags:{refertype:this.getQueryData("refertype")||0}})},findComponentById:function(e){return this.selectComponent("#".concat(e))},findComponentBySectionClass:function(e){return this.findComponentById(this.data.modules.flat().find((function(t){return t.sectionClass===e})).sectionKey)},findSessionDataById:function(e){return this.data.modules.flat().find((function(t){return t.sectionKey===e}))},checkSubmit:function(){var e=this;return!this.data.modules.flat().find((function(t){var o=t.sectionKey,n=e.findComponentById(o);if(!n)return e.error("校验提交状态异常","未找到模块:".concat(o)),!1;var i=n.canSubmit();if(null!=i&&!i){var a=n.getHintMsg();return e.log("模块 [".concat(o,"] 未完成必填校验, 用户提示信息:").concat(a)),n.scrollToTop(),e.showToast({title:a}),!0}}))},notifyEvent:function(e,t,o){this.eventBus.notify(e,t,o)},registerEvent:function(e,t,o){this.eventBus.register(e,t,o)},unregisterEvent:function(e,t,o){this.eventBus.unregister(e,t,o)},onUnload:function(){this.pageForceFinish||(this.pageUnload=!0,this.metricReport({name:S,value:(-1===this.moduleShowTm?Date.now():this.moduleShowTm)-this.onLoadTm,tags:{refertype:this.getQueryData("refertype")||0,finishtype:this.finishType,ab:E()}}),this.eventBus&&this.eventBus.dispose(),this.userCaptureScreenHandler&&getApp().env.unregister("__user_capture_screen__",this.userCaptureScreenHandler),Object.values(this.timeoutRecord).filter((function(e){return Boolean(e)})).forEach((function(e){clearTimeout(e)})),this.uploadPipline.release(),getApp().env.unregister(i.ON_APP_SHOW,this.onAppShow),getApp().env.unregister(i.ON_APP_HIDE,this.onAppHide),this.reportNow())},reportNow:function(){this.metricReporter?this.metricReporter.report():"function"==typeof getApp().induction.OWL.owl.report&&getApp().induction.OWL.owl.report()}},getApp().framework.pageBase); 
 			}); 	require("packages/dp-wxapp-review/pages/index/index.js");
 		__wxRoute = 'packages/dp-wxapp-review/pages/result/result';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/pages/result/result.js';	define("packages/dp-wxapp-review/pages/result/result.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=require("../../dp-wxapp-review/config/page_url").UGC_PAGE;getApp().induction.OWL.page({pageName:"result",data:{backUrl:"",navigationHeight:wx.getSystemInfoSync().statusBarHeight+46,cid:"c_w05ojfc1",lxData:{},notice:{richtextlist:[]},statusText:"感谢评价",mainBtn:{text:"查看评价详情",jumpUrl:""},contentId:"",recommendDataReady:!1,isEmpty:!1,showItems:[],currentPage:0,totalPage:0,hasMore:!1,recommendData:[[]],headerTitle:[],headerSubTitle:"期待你写更多真实有帮助的评价",popup:{show:!1}},onLoad:function(t){var e=this;this.setData({backUrl:t.backurl,backToSource:t.backToSourceMp,customToken:t.customToken}),this.data.autoBackToSourceMp&&(this.timmer=setTimeout((function(){e.timmer=void 0,e.onBackPressed()}),1e4));var a={custom:{}};try{a=JSON.parse(decodeURIComponent(t.lxData))}catch(t){}a.custom.content_id=t.reviewId||"",this.data.lxData=a,getApp().induction.LX.pageView(this.data.cid,a),this.prepareRecommendData(),this.prepareSubmitHintData(),this.requestPopupData()},onUnload:function(){this.timmer&&clearTimeout(this.timmer)},prepareSubmitHintData:function(){var t={};try{t=JSON.parse(decodeURIComponent(this.options.result||"{}"))}catch(t){}var e=t,a=e.contentId,i=e.cardModule,n=void 0===i?{}:i;n.btnList=(n.btnList||[]).map((function(t){return{text:t.title,jumpUrl:"/packages/notedetail/pages/index/index?noteId=".concat(a,"&fType=1&rMode=0&bType=4")}}));var o=[];try{o=JSON.parse(n.firstLine).richtextlist}catch(t){}this.setData({contentId:a,notice:o,mainBtn:n.btnList[0]||this.data.mainBtn})},prepareRecommendData:function(){var t=this;t.requestRecommendData().then((function(e){if(e&&200===e.code){for(var a=e.list.length,i=[],n=0;n<a;n+=4)i.push(e.list.slice(n,n+4));i[0]&&i[0].forEach((function(e){var a=t.cloneDeep(t.data.lxData);a.custom?a.custom.recommend_id=e.recommendId:a.custom={recommend_id:e.recommendId},getApp().induction.LX.moduleView("b_dianping_nova_o8ypdtou_mv",a,{cid:t.data.cid})})),t.setData({recommendDataReady:!0,isEmpty:0===e.list.length,recommendData:i,showItems:i[0],totalPage:i.length,currentPage:0,hasMore:i.length>1,headerTitle:e.headerTitle,headerSubTitle:e.headerSubTitle})}else t.setData({recommendDataReady:!1})}),(function(e){t.setData({recommendDataReady:!1})})).catch((function(e){t.setData({recommendDataReady:!1})}))},onBackPressed:function(){var t=this;return this.data.backUrl?getApp().navigation.redirectTo({url:decodeURIComponent(this.data.backUrl),fail:function(){t.onlyBack()}}):"true"===this.data.backToSource?wx.navigateBackMiniProgram({extraData:{customToken:this.data.customToken,reviewId:this.data.contentId,status:200,source:"dp_review"},fail:function(e){t.onlyBack()},success:function(t){}}):void this.onlyBack()},onlyBack:function(){var t=getCurrentPages();t&&t.length>1?getApp().navigation.back():Boolean(getApp().getConfig().IS_NOT_SUBPACKAGE)?getApp().navigation.redirectTo({url:"/pages/find/find"}):getApp().navigation.redirectTo({url:"/pages/home/home"})},requestRecommendData:function(){var t=this;return getApp().bridge.request({url:"".concat(getApp().getConfig().MAPI_DOMAIN,"/mapi/dprecommend/ugcreviewbonusmodule.bin"),data:{source:this.options.dotsource||203}}).then((function(e){if(e&&200===e.statusCode){var i=e.data,n=i.topRichTextList;n?n&&1==n.length&&(n=["[]"].concat(n)):n=["[]","期待你写更多真实有帮助的评价"];var o=[];try{o=JSON.parse(n[0]).richtextlist||[]}catch(t){}return new Promise((function(e){e({list:i.list.map((function(t){return{albumUrl:t.imgURL,title:t.title,subTitle:t.categoryInfo,desc:t.subTitle,actionText:t.buttonText,actionUrl:"".concat(t.buttonUrl.replace("pages/index/index",a.WRITE.path)),recommendId:t.recommendID,shopId:t.shopId,shopuuid:t.shopuuid}})),nextStartIndex:i.nextStartIndex,headerSubTitle:n[1]||t.data.headerSubTitle,headerTitle:o.map((function(t){return Object.keys(t).forEach((function(e){t[e.toLocaleLowerCase()]=t[e]})),t})),code:200})}))}return new Promise((function(t){t({code:(e||{}).statusCode||400,list:[]})}))}),(function(t){return console.e("request reject",e),new Promise((function(t){t({code:400,list:[]})}))})).catch((function(t){return console.e("request catch error",t),new Promise((function(t){t({code:400,list:[]})}))}))},requestPopupData:function(){var e=this,a=this;return getApp().bridge.request({url:"".concat(getApp().getConfig().MAPI_DOMAIN,"/mapi/reviewauthor/appletuserguidepop.bin"),data:{}}).then((function(i){i&&i.data&&i.data.data&&200===i.data.code?(a.setData({popup:t(t({},i.data.data),{},{show:!0})}),getApp().induction.LX.moduleView("b_dianping_nova_xbrgndxb_mv",{custom:{activity_id:e.data.popup&&e.data.popup.activityId}},{cid:a.data.cid})):a.setData({"popup.show":!1})}),(function(){return a.setData({"popup.show":!1})})).catch((function(){return a.setData({"popup.show":!1})}))},onRecommendItemClick:function(t){var e=t.target.dataset,a=e.arrayIndex,i=e.index,n=this.data.recommendData[a][i];getApp().navigation.forwardTo({url:n.actionUrl});var o=this.cloneDeep(this.data.lxData);o.custom?o.custom.recommend_id=n.recommendId:o.custom={recommend_id:n.recommendId},getApp().induction.LX.moduleClick("b_dianping_nova_o8ypdtou_mc",o,{cid:this.data.cid})},onRecommendBottomClick:function(t){if(t.currentTarget.dataset.hasmore){var e=this.data.currentPage+1;this.setData({currentPage:e,hasMore:e<this.data.totalPage-1,showItems:this.data.recommendData[e]}),getApp().induction.LX.moduleClick("b_dianping_nova_trysrxy2_mc",this.data.lxData,{cid:this.data.cid})}},onMainBtnClick:function(t){var e=t.currentTarget.dataset.jumpurl;getApp().induction.LX.moduleClick("b_dianping_nova_mzkfi5uy_mc",this.data.lxData,{cid:this.data.cid}),e&&0!==e.length?getApp().getConfig().IS_NOT_SUBPACKAGE?wx.navigateToMiniProgram({appId:"wx734c1ad7b3562129",path:e,envVersion:"",success:function(t){},fail:function(){}}):getApp().navigation.forwardTo({url:e}):getApp().induction.LOGAN.log("完成页跳转链接为空")},cloneDeep:function(t){return null==t?null:JSON.parse(JSON.stringify(t))},handleClosePopup:function(){this.setData({"popup.show":!1}),getApp().induction.LX.moduleClick("b_dianping_nova_zxorvgxw_mc",{custom:{activity_id:this.data.popup&&this.data.popup.activityId}},{cid:this.data.cid})},handleClickPopupContent:function(){},handleLongPressPopContent:function(){getApp().induction.LX.moduleClick("b_dianping_nova_xbrgndxb_mc",{custom:{activity_id:this.data.popup&&this.data.popup.activityId}},{cid:this.data.cid})},handleClickPopupBtn:function(){if(getApp().induction.LX.moduleClick("b_dianping_nova_08c0wn3g_mc",{custom:{activity_id:this.data.popup&&this.data.popup.activityId}},{cid:this.data.cid}),this.data.popup&&this.data.popup.buttonToUrl){var t=this.data.popup.buttonToUrl;if(t.includes("dianping://web")&&(t=function(t,e){if(t&&e){var a=RegExp("[?&]".concat(e,"=([^&]*)")).exec(t);return a&&decodeURIComponent(a[1].replace(/\+/g," "))}}(t,"url")),t)return void getApp().navigation.forwardTo({url:"/pages/webview/webview?url=".concat(encodeURIComponent(t))});wx.showToast({title:"跳转失败"})}}},getApp().framework.pageBase); 
 			}); 	require("packages/dp-wxapp-review/pages/result/result.js");
 		__wxRoute = 'packages/dp-wxapp-review/pages/taglist/taglist';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/pages/taglist/taglist.js';	define("packages/dp-wxapp-review/pages/taglist/taglist.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=wx.getSystemInfoSync();getApp().induction.OWL.page({pageName:"taglist",data:{safeBottom:a.screenHeight-a.safeArea.bottom,searchAnimation:"",cancelShow:!1,searchValue:"",startSearch:!1,confirmBtnDisabled:!0,showModal:!1,palceholder:"搜索",emptyPlaceHolder:!1,dataArrSelectedNum:0,dataArr:[],dataArrShow:[],addValue:"",isShowLoading:!0,addButtonHint:"添加",addDialogTitle:"添加",allowAdd:!0,canSearch:!0,maxSelectCount:20,maxSelectedText:""},onLoad:function(t){this.injectPrivateFunction(this),this.onPageInit(this)},injectPrivateFunction:function(t){var a=getApp();function n(e){var a=t.data.searchValue,n=new RegExp("[^"+a.trim()+"]+|"+a.trim(),"g");return e.match(n).map((function(t){return{name:t,red:t===a}}))}t.startSearchAnimation=function(e){t.setData({searchAnimation:"search-hint-transition",cancelShow:!0,startSearch:!0})},t.addValueInputChange=function(e){t.setData({addValue:e.detail.value})},t.searchInputBlur=function(e){var a=e.detail.value,n=t.data.cancelShow;t.setData({searchAnimation:a&&n?"search-hint-transition":""})},t.searchInputChange=function(e){var a=e.detail.value;t.setData({searchValue:a,emptyPlaceHolder:!!a});var r=t.data.dataArr,o=[];r.forEach((function(t){t.name&&-1!==t.name.indexOf(a)&&o.push({name:n(t.name),tagId:t.tagId,selected:t.selected})})),t.setData({dataArrShow:o})},t.cancelInput=function(){t.setData({searchAnimation:"",emptyPlaceHolder:!1,cancelShow:!1,searchValue:"",startSearch:!1})},t.addTagFromSearch=function(e){var n=e.currentTarget.dataset,r=n.name,o=n.selected,i=t.data,c=i.dataArr,d=i.dataArrSelectedNum;o||d++;var s=r&&r.map((function(t){return t.name})).join("");if(d>this.data.maxSelectCount)return a.sc.showToast({icon:"none",title:this.data.maxSelectedText||"最多只能选择".concat(this.data.maxSelectCount,"个"),duration:1500});c.find((function(t){return t.name===s&&(t.selected=!0,!0)})),t.setData({dataArr:c,dataArrSelectedNum:d,searchAnimation:"",emptyPlaceHolder:!1,cancelShow:!1,searchValue:"",startSearch:!1,dataArrShow:[]})},t.addTag=function(){t.setData({showModal:!0})},t.modalBtnCancel=function(){t.setData({showModal:!1})},t.modalBtnConfirm=function(){var a=t.data,n=a.dataArr,r=a.addValue,o=!1;if(n.forEach((function(t){t.name===r&&(o=!0)})),!o){var i=(n=[{name:r,tagId:Math.floor(1e4*Math.random()),selected:!1}].concat(e(n))).filter((function(t){return t.name}));t.setData({dataArr:i})}t.setData({showModal:!1,addValue:""})},t.selectTagItem=function(e){var n=e.currentTarget.dataset.index,r=t.data,o=r.dataArr,i=r.dataArrSelectedNum;if(o[n].selected?i--:i++,i>this.data.maxSelectCount)return a.sc.showToast({icon:"none",title:this.data.maxSelectedText||"最多只能选择".concat(this.data.maxSelectCount,"个"),duration:1500});o[n].selected=!o[n].selected,t.setData({dataArr:o,dataArrSelectedNum:i})},t.selectTagItemComplete=function(){var e=t.data.dataArr;try{t.getOpenerEventChannel().emit("onActivityResult",e.filter((function(t){return t.name}))),a.navigation.back()}catch(t){a.sc.owlErr("[sku-select] selectSkuItemComplete wx.navigateBack Exception",JSON.stringify(t)),a.induction.LOGAN.log("[sku-select] selectSkuItemComplete wx.navigateBack Exception",JSON.stringify(t))}},t.disableEvent=function(t){t&&t.stopPropagation&&t.stopPropagation(),t&&t.preventDefault&&t.preventDefault()}},onPageInit:function(e){var a=e.options,n=a.referid,r=a.refertype,o=void 0===r?0:r,i=a.shopid,c=a.shopuuid,d=a.modulekey,s=a.moduletype,u=a.title,l=a.allowAdd,h=a.canSearch,m=a.maxSelectedText,f=a.maxSelectCount,g=a.searchHint,p=a.addHint,S=a.addDialogTitle;e.setData({allowAdd:"true"===l,maxSelectedText:m,maxSelectCount:f,canSearch:"true"===h,addButtonHint:p||"添加",addDialogTitle:S||"添加",palceholder:g||"搜索"}),u&&wx.setNavigationBarTitle({title:u});var A=[],v=[],w=e.getOpenerEventChannel();w&&w.on&&w.on("taglistdata",(function(t){var a=0;(A=t)&&A.length&&A.forEach((function(t){t.selected&&(a++,v.push(t.name))})),e.setData({dataArr:A,dataArrSelectedNum:a})})),this.requestTags(n,o,i,c,require("../../dp-wxapp-review/utils/base_info").contentType(),d,s).then((function(a){if(a&&a.length>0){var n=a.map((function(e){return t(t({},e),{},{selected:Boolean(v.find((function(t){return t===e.name})))})})),r=A.filter((function(t){return t.name&&!Boolean(n.find((function(e){return t.name===e.name})))}));r=r&&r.length>0?r.concat(n):n,e.setData({dataArr:r,dataArrSelectedNum:v.length,isShowLoading:!1})}else e.setData({isShowLoading:!1})}),(function(t){e.setData({isShowLoading:!1})})).catch((function(t){e.setData({isShowLoading:!1})}))},requestTags:function(t,e,a,n,r,o,i){switch(i){case"ugc_recommend_module":return this.requestTagsForRecommendDish(a,n);default:return this.requestCommonTags(e,t,r,o)}},requestTagsForRecommendDish:function(t,e){return new Promise((function(t){getApp().bridge.request({url:"".concat(getApp().getConfig().DOMAIN,"/ugc/dish/queryDishByShop"),data:{shopUuid:shopUuid,shopId:shopId,env:dp,skip:0,limit:200}}).then((function(e){if(e&&e.data&&200===e.data.code&&e.data.result){var a=e.data.result.map((function(t){return{tagId:-1,name:t.dishName,picUrl:""}}));t(a)}else t([])}),(function(e){t([])})).catch((function(e){t([])}))}))},requestCommonTags:function(t,e,a,n){return new Promise((function(r){getApp().bridge.request({url:"".concat(getApp().getConfig().MAPI_DOMAIN,"/mapi/ugcwrite/commontaglist.bin"),data:{referid:e,refertype:t,contenttype:a,modulekey:n}}).then((function(t){t&&t.data&&200===t.statusCode&&t.data.tagList?r(t.data.tagList):r([])}),(function(t){r([])})).catch((function(t){r([])}))}))},onUnload:function(){}},getApp().framework.pageBase); 
 			}); 	require("packages/dp-wxapp-review/pages/taglist/taglist.js");
 		__wxRoute = 'packages/dp-wxapp-review/pages/recommendreview/recommendreview';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/pages/recommendreview/recommendreview.js';	define("packages/dp-wxapp-review/pages/recommendreview/recommendreview.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../dp-wxapp-review/data_factory/ugc_spec_event"),n=require("../../dp-wxapp-review/config/page_url").UGC_PAGE,a="c_dianping_nova_pzs3lvsa";getApp().induction.OWL.page({onLoad:function(){var e=this,n=this;this.data.exposedRecommend={},this.resetData(),getApp().induction.LX.pageView(a,{}),this.request(),this.addReviewSucHandler=function(t,a){var i=a.referId;e.setData({clearReferId:i}),n.forceUpdate()},getApp().env.register(t.APPLY_ADD_REVIEW_SUCCESS,this.addReviewSucHandler)},request:function(){var e=this;getApp().bridge.getToken()?this.loadInitData():getApp().bridge.login(!1).then((function(t){t&&200==t.code?e.loadInitData():getApp().navigation.back()})).catch((function(e){getApp().navigation.back()}))},onShow:function(){this.needForceUpdate&&(this.needForceUpdate=!1,this.forceUpdate())},onUnload:function(){this.addReviewSucHandler&&(getApp().env.unregister(t.APPLY_ADD_REVIEW_SUCCESS,this.addReviewSucHandler),this.addReviewSucHandler=null)},resetData:function(){this.setData({showLoading:!0,isEnd:!1,isError:!1,isEmpty:!1,totalCount:0,isLoadingNext:!1,recommendArrays:[],nextStartIndex:0,currentPage:-1})},loadInitData:function(){var e=this,t=this;this.requestData(this.data.nextStartIndex).then((function(n){n&&200===n.code?n.list&&0!=n.list.length?e.updateListView(n):t.setData({showLoading:!1,isEmpty:!0}):t.showPageError()}),(function(e){t.showPageError()})).catch((function(e){t.showPageError()}))},showPageError:function(){this.setData({showLoading:!1,isError:!0})},jumpUrl:function(e){e.actionURL=e.actionURL.replace("dianping://addreview","pages/index/index");var t="".concat(e.actionURL.replace("pages/index/index",n.WRITE.path));return e.referToken&&(t=t.concat("&referToken=").concat(e.referToken)),e.recommendID&&(t=t.concat("&recommendId=").concat(e.recommendID)),t},loadMoreData:function(){var e=this;if(!this.data.isLoadingNext&&!this.data.isEnd){var t=this;this.setData({isLoadingNext:!0}),this.requestData(this.data.nextStartIndex).then((function(n){n&&200===n.code?t.updateListView(n):e.setData({isLoadingNext:!1})}),(function(t){e.setData({isLoadingNext:!1})})).catch((function(t){e.setData({isLoadingNext:!1})}))}},updateListView:function(t){var n=t||{},i=n.isEnd,o=n.nextStartIndex,r=n.list,d=void 0===r?[]:r,c=this;d.filter((function(e){return void 0===c.data.exposedRecommend[e.recommendId]})).forEach((function(e){c.data.exposedRecommend[e.recommendId]=1,getApp().induction.LX.moduleView("b_dianping_nova_7duu3y6t_mv",{custom:{recommend_id:e.recommendId}},{cid:a})}));var s=this.data.currentPage+1;this.setData(e(e(e({isEnd:i,showLoading:!1,nextStartIndex:o},"recommendArrays["+s+"]",d),"currentPage",s),"isLoadingNext",!1))},requestData:function(e){var t=this;return getApp().bridge.request({url:"".concat(getApp().getConfig().MAPI_DOMAIN,"/mapi/review/ugcreviewrecommend.bin"),data:{start:e,pagesource:t.options.pagesource||1,source:t.options.dotsource||204,referid:t.data.clearReferId}}).then((function(e){if(e&&200===e.statusCode){var n=e.data;return new Promise((function(e){e({list:n.list.map((function(e){return{albumUrl:e.imgURL,title:e.title,subTitle:e.categoryInfo,desc:e.subTitle,actionText:e.menuText,actionUrl:t.jumpUrl(e),recommendId:e.recommendID}})),nextStartIndex:n.nextStartIndex,isEnd:n.isEnd,code:200})}))}e&&(401===e.statusCode||e.data&&"用户未登录"===e.data.content)&&getApp().bridge.loginout()}),(function(e){return new Promise({code:400,list:[]})})).catch((function(e){return new Promise({code:400,list:[]})}))},forceUpdate:function(){this.resetData(),this.request()},onItemClick:function(e){var t=e.target.dataset,n=t.arrayIndex,i=t.index,o=(this.data.recommendArrays[n]||[])[i];o&&o.actionUrl&&(getApp().induction.LX.moduleClick("b_dianping_nova_7duu3y6t_mc",{custom:{recommend_id:o.recommendId}},{cid:a}),getApp().navigation.forwardTo({url:o.actionUrl}))},onEmptyBtnClick:function(e){},onErrorBtnClick:function(e){this.forceUpdate()},onScrollToEnd:function(e){this.loadMoreData()}}); 
 			}); 	require("packages/dp-wxapp-review/pages/recommendreview/recommendreview.js");
 		__wxRoute = 'packages/dp-wxapp-review/pages/video-preview/video-preview';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dp-wxapp-review/pages/video-preview/video-preview.js';	define("packages/dp-wxapp-review/pages/video-preview/video-preview.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({data:{title:"video-preview",video:[],videoUrl:""},onLoad:function(e){e.video&&this.setData({videoUrl:decodeURIComponent(e.video)})},onUnload:function(){wx.hideShareMenu(),wx.createVideoContext("preview-video").pause()},previewvideo:function(){this.setData({previewVideo:!0})},goback:function(){wx.navigateBack()}}); 
 			}); 	require("packages/dp-wxapp-review/pages/video-preview/video-preview.js");
 	