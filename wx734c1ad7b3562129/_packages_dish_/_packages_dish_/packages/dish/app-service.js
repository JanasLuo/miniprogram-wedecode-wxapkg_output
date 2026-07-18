/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx40=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx40:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx40 || [];
function gz$gwx40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_1)return __WXML_GLOBAL__.ops_cached.$gwx40_1
__WXML_GLOBAL__.ops_cached.$gwx40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx40_1);return __WXML_GLOBAL__.ops_cached.$gwx40_1
}
function gz$gwx40_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_2)return __WXML_GLOBAL__.ops_cached.$gwx40_2
__WXML_GLOBAL__.ops_cached.$gwx40_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dishDetailInfo']])
Z([3,'base-info'])
Z([3,'title'])
Z([[2,'||'],[[6],[[7],[3,'dishDetailInfo']],[3,'price']],[[6],[[7],[3,'dishDetailInfo']],[3,'overseasForeignPrice']]])
Z([[2,'!'],[[6],[[7],[3,'dishDetailInfo']],[3,'price']]])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'dishDetailInfo']],[3,'rank']],[[6],[[7],[3,'dishDetailInfo']],[3,'recommendCount']]],[[2,'&&'],[[6],[[7],[3,'dishDetailInfo']],[3,'dishTags']],[[6],[[6],[[7],[3,'dishDetailInfo']],[3,'dishTags']],[3,'length']]]])
Z([3,'rank'])
Z([[6],[[7],[3,'dishDetailInfo']],[3,'rank']])
Z([[6],[[7],[3,'dishDetailInfo']],[3,'recommendCount']])
Z([3,'item'])
Z([[6],[[7],[3,'dishDetailInfo']],[3,'dishPicTags']])
Z([3,'url'])
Z(z[10])
Z([[6],[[7],[3,'dishDetailInfo']],[3,'localdishTag']])
Z(z[9])
Z([[6],[[7],[3,'dishDetailInfo']],[3,'dishTags']])
Z([3,'dishTagName'])
Z(z[15])
Z([[6],[[7],[3,'dishDetailInfo']],[3,'reviewInfo']])
Z([[6],[[7],[3,'dishDetailInfo']],[3,'spicyInfos']])
Z([3,'percentage'])
Z(z[19])
Z([3,'taste'])
Z([[6],[[7],[3,'item']],[3,'fixedSpicyLevel']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'fixedSpicyLevel']],[[6],[[6],[[7],[3,'item']],[3,'fixedSpicyLevel']],[3,'iconList']]])
})(__WXML_GLOBAL__.ops_cached.$gwx40_2);return __WXML_GLOBAL__.ops_cached.$gwx40_2
}
function gz$gwx40_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_3)return __WXML_GLOBAL__.ops_cached.$gwx40_3
__WXML_GLOBAL__.ops_cached.$gwx40_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dishDetailInfo']])
Z([[2,'+'],[1,'bottom-bar'],[[2,'?:'],[[7],[3,'isPhoneX']],[1,' iphonex'],[1,' other-phone']]])
Z([[2,'!'],[[7],[3,'mealMeetupId']]])
Z([[2,'+'],[1,'select-dish '],[[2,'?:'],[[7],[3,'choseDishMembers']],[1,'flex-between'],[1,'flex-end']]])
Z([[7],[3,'choseDishMembers']])
Z([[7],[3,'quantity']])
Z([3,'btn-group flex-center'])
Z(z[5])
Z(z[5])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx40_3);return __WXML_GLOBAL__.ops_cached.$gwx40_3
}
function gz$gwx40_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_4)return __WXML_GLOBAL__.ops_cached.$gwx40_4
__WXML_GLOBAL__.ops_cached.$gwx40_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onChangeSwiperBox'])
Z([3,'swiper'])
Z([3,'true'])
Z([[7],[3,'isDefaultImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx40_4);return __WXML_GLOBAL__.ops_cached.$gwx40_4
}
function gz$gwx40_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_5)return __WXML_GLOBAL__.ops_cached.$gwx40_5
__WXML_GLOBAL__.ops_cached.$gwx40_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'+'],[1,'dish-list-bottom'],[[2,'?:'],[[7],[3,'showDishModal']],[1,' show-all'],[1,'']]])
Z([[7],[3,'showDishModal']])
Z([3,'choose-main'])
Z([[2,'&&'],[[7],[3,'dishes']],[[2,'>'],[[6],[[7],[3,'dishes']],[3,'length']],[1,1]]])
Z([[2,'&&'],[[7],[3,'dishList']],[[6],[[7],[3,'dishList']],[3,'length']]])
Z([3,'tagId'])
Z([3,'card'])
Z([[7],[3,'dishList']])
Z(z[5])
Z([3,'onTapDetail'])
Z([[7],[3,'card']])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'card']],[3,'dishInShopRank']],[[2,'>'],[[6],[[7],[3,'card']],[3,'dishInShopRank']],[1,0]]],[[2,'-'],[[6],[[7],[3,'card']],[3,'dishInShopRank']],[1,1]],[1,100]])
Z([[7],[3,'intentionType']])
Z([1,true])
Z([[7],[3,'memberCount']])
Z([[7],[3,'shopId']])
Z([[7],[3,'shopUuid']])
Z(z[13])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[7],[3,'chosenDishCount']],[1,0]],[[7],[3,'organizerFlag']]],[[2,'==='],[[7],[3,'intentionType']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx40_5);return __WXML_GLOBAL__.ops_cached.$gwx40_5
}
function gz$gwx40_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_6)return __WXML_GLOBAL__.ops_cached.$gwx40_6
__WXML_GLOBAL__.ops_cached.$gwx40_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'modal-mask'])
Z([[2,'==='],[[7],[3,'showModalType']],[1,1]])
Z([[2,'==='],[[7],[3,'showModalType']],[1,2]])
Z([[2,'==='],[[7],[3,'showModalType']],[1,3]])
Z([[2,'==='],[[7],[3,'showModalType']],[1,4]])
Z([[2,'==='],[[7],[3,'showModalType']],[1,5]])
})(__WXML_GLOBAL__.ops_cached.$gwx40_6);return __WXML_GLOBAL__.ops_cached.$gwx40_6
}
function gz$gwx40_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_7)return __WXML_GLOBAL__.ops_cached.$gwx40_7
__WXML_GLOBAL__.ops_cached.$gwx40_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dish-item'])
Z([3,'dish-item-wrap'])
Z([3,'onTapDetail'])
Z([3,'dish-img'])
Z([[2,'!'],[[6],[[7],[3,'card']],[3,'picCount']]])
Z([[6],[[7],[3,'card']],[3,'picCount']])
Z([3,'dish-item-info'])
Z([[6],[[7],[3,'card']],[3,'price']])
Z(z[2])
Z([3,'dish-item-price'])
Z([[6],[[7],[3,'card']],[3,'cnPrice']])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'card']],[3,'dishPicTags']],[[6],[[7],[3,'card']],[3,'localdishTag']]],[[6],[[7],[3,'card']],[3,'spuRank']]],[[2,'&&'],[[6],[[7],[3,'card']],[3,'dishTags']],[[6],[[6],[[7],[3,'card']],[3,'dishTags']],[3,'length']]]],[[2,'&&'],[[6],[[7],[3,'card']],[3,'spicyInfos']],[[6],[[6],[[7],[3,'card']],[3,'spicyInfos']],[3,'length']]]],[[2,'&&'],[[2,'>'],[[7],[3,'memberCount']],[1,0]],[[2,'||'],[[6],[[7],[3,'card']],[3,'recommendCount']],[[2,'==='],[[6],[[7],[3,'card']],[3,'dishCollectStatus']],[1,1]]]]])
Z(z[2])
Z([3,'dish-item-tag'])
Z([[2,'&&'],[[2,'>'],[[7],[3,'memberCount']],[1,0]],[[6],[[7],[3,'card']],[3,'recommendCount']]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'memberCount']],[1,0]],[[2,'==='],[[6],[[7],[3,'card']],[3,'dishCollectStatus']],[1,1]]])
Z([3,'tag'])
Z([[6],[[7],[3,'card']],[3,'dishPicTags']])
Z([3,'index'])
Z(z[17])
Z([[6],[[7],[3,'card']],[3,'localdishTag']])
Z([[6],[[7],[3,'card']],[3,'spuRank']])
Z(z[16])
Z([[6],[[7],[3,'card']],[3,'dishTags']])
Z([3,'dishTagId'])
Z([[2,'&&'],[[6],[[7],[3,'card']],[3,'dishTags']],[[6],[[7],[3,'tag']],[3,'dishTagName']]])
Z(z[16])
Z([[6],[[7],[3,'card']],[3,'spicyInfos']])
Z(z[18])
Z([[2,'&&'],[[6],[[7],[3,'card']],[3,'spicyInfos']],[[2,'>'],[[6],[[6],[[7],[3,'tag']],[3,'fixedSpicyLevel']],[3,'code']],[1,0]]])
Z([[2,'>'],[[6],[[6],[[7],[3,'tag']],[3,'fixedSpicyLevel']],[3,'code']],[1,0]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'card']],[3,'choseDishMembers']]],[[6],[[7],[3,'card']],[3,'reviewInfo']]])
Z([[6],[[7],[3,'card']],[3,'choseDishMembers']])
Z([[7],[3,'memberCount']])
Z([3,'dish-item-choose'])
Z([[2,'>'],[[6],[[7],[3,'card']],[3,'quantity']],[1,0]])
Z(z[35])
Z([[2,'&&'],[[6],[[7],[3,'card']],[3,'dealInfo']],[[2,'==='],[[7],[3,'memberCount']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx40_7);return __WXML_GLOBAL__.ops_cached.$gwx40_7
}
function gz$gwx40_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_8)return __WXML_GLOBAL__.ops_cached.$gwx40_8
__WXML_GLOBAL__.ops_cached.$gwx40_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sticky-area'])
Z([[2,'==='],[[7],[3,'memberCount']],[1,1]])
Z([[2,'||'],[[2,'>'],[[7],[3,'memberCount']],[1,1]],[[2,'||'],[[2,'&&'],[[7],[3,'memberCount']],[[2,'==='],[[7],[3,'intentionType']],[1,5]]],[[2,'==='],[[7],[3,'intentionType']],[1,6]]]])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'intentionType']],[1,0]],[[2,'==='],[[7],[3,'intentionType']],[1,2]]],[[2,'==='],[[7],[3,'intentionType']],[1,3]]],[[2,'==='],[[7],[3,'intentionType']],[1,4]]])
Z([3,'dish-list-tag'])
Z([3,'dish-header-wrap'])
Z([[7],[3,'dishCount']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'intentionType']],[1,1]],[[7],[3,'showMealMeetup']]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'intentionType']],[1,0]],[[7],[3,'showMealMeetup']]],[[2,'!'],[[7],[3,'isSelectDishPage']]]])
Z([[2,'&&'],[[7],[3,'dishCategoryList']],[[6],[[7],[3,'dishCategoryList']],[3,'length']]])
Z([3,'idx'])
Z([[7],[3,'dishCategoryList']])
Z([3,'dishCategoryId'])
Z([3,'switchCategory'])
Z([[6],[[7],[3,'item']],[3,'dishCategoryId']])
Z([[6],[[7],[3,'item']],[3,'dishCategoryName']])
Z([[7],[3,'idx']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'showStatus']],[1,1]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'dishCount']],[[2,'!=='],[[7],[3,'idx']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx40_8);return __WXML_GLOBAL__.ops_cached.$gwx40_8
}
function gz$gwx40_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_9)return __WXML_GLOBAL__.ops_cached.$gwx40_9
__WXML_GLOBAL__.ops_cached.$gwx40_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'reviewInfo']],[[6],[[7],[3,'reviewInfo']],[3,'shopReviews']]])
Z([3,'review-list'])
Z([3,'index'])
Z([3,'review'])
Z([[6],[[7],[3,'reviewInfo']],[3,'shopReviews']])
Z([3,'reviewId'])
Z([[6],[[7],[3,'reviewInfo']],[3,'isEnd']])
Z([3,'dishdetail'])
Z([[7],[3,'review']])
Z([[2,'!'],[[6],[[7],[3,'reviewInfo']],[3,'isEnd']]])
})(__WXML_GLOBAL__.ops_cached.$gwx40_9);return __WXML_GLOBAL__.ops_cached.$gwx40_9
}
function gz$gwx40_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_10)return __WXML_GLOBAL__.ops_cached.$gwx40_10
__WXML_GLOBAL__.ops_cached.$gwx40_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dishShopInfo']])
Z([3,'onTapDishShop'])
Z([3,'shop-info'])
Z([[6],[[7],[3,'dishShopInfo']],[3,'icons']])
Z([3,'index'])
Z(z[3])
Z([[6],[[7],[3,'dishShopInfo']],[3,'shopScore']])
Z([3,'card-star'])
Z(z[6])
Z([[6],[[7],[3,'dishShopInfo']],[3,'star']])
Z([[7],[3,'textStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx40_10);return __WXML_GLOBAL__.ops_cached.$gwx40_10
}
function gz$gwx40_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_11)return __WXML_GLOBAL__.ops_cached.$gwx40_11
__WXML_GLOBAL__.ops_cached.$gwx40_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dishDealInfo']])
Z([3,'tuan-list'])
Z([[6],[[7],[3,'dishDealInfo']],[3,'dealInfoList']])
Z([3,'index'])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'dishDealInfo']],[3,'dealInfoList']],[[6],[[7],[3,'dishDealInfo']],[3,'showAll']]],[1,true],[[2,'<'],[[7],[3,'index']],[1,2]]])
Z([3,'onTapDealCard'])
Z([3,'card'])
Z([[6],[[7],[3,'item']],[3,'dealId']])
Z([[6],[[7],[3,'item']],[3,'dealName']])
Z(z[3])
Z([3,'text'])
Z([[6],[[7],[3,'item']],[3,'dealTags']])
Z(z[10])
Z(z[11])
Z([[2,'>'],[[7],[3,'index']],[1,0]])
Z([[2,'&&'],[[6],[[7],[3,'dishDealInfo']],[3,'dealInfoList']],[[2,'>'],[[6],[[6],[[7],[3,'dishDealInfo']],[3,'dealInfoList']],[3,'length']],[1,2]]])
})(__WXML_GLOBAL__.ops_cached.$gwx40_11);return __WXML_GLOBAL__.ops_cached.$gwx40_11
}
function gz$gwx40_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_12)return __WXML_GLOBAL__.ops_cached.$gwx40_12
__WXML_GLOBAL__.ops_cached.$gwx40_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'reviewDish']],[[6],[[7],[3,'reviewDish']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx40_12);return __WXML_GLOBAL__.ops_cached.$gwx40_12
}
function gz$gwx40_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_13)return __WXML_GLOBAL__.ops_cached.$gwx40_13
__WXML_GLOBAL__.ops_cached.$gwx40_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'dishShopInfo']])
Z([3,'onTapDishShop'])
Z([[2,'+'],[1,'shop-card flex-center'],[[2,'?:'],[[2,'==='],[[7],[3,'actionType']],[1,2]],[1,' border-none'],[1,'']]])
Z([[6],[[7],[3,'dishShopInfo']],[3,'shopScore']])
Z([3,'card-star'])
Z(z[3])
Z([[6],[[7],[3,'dishShopInfo']],[3,'star']])
Z([[7],[3,'textStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx40_13);return __WXML_GLOBAL__.ops_cached.$gwx40_13
}
function gz$gwx40_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_14)return __WXML_GLOBAL__.ops_cached.$gwx40_14
__WXML_GLOBAL__.ops_cached.$gwx40_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'review-item'])
Z([3,'navToPersonal'])
Z([3,'userImg'])
Z([[6],[[6],[[7],[3,'reviewInfo']],[3,'user']],[3,'avatar']])
Z([[6],[[6],[[7],[3,'reviewInfo']],[3,'user']],[3,'userLevel']])
Z([3,'onTapReviewDetail'])
Z([[7],[3,'reviewInfo']])
Z([[6],[[7],[3,'reviewInfo']],[3,'reviewId']])
Z([[6],[[7],[3,'reviewInfo']],[3,'url']])
Z(z[4])
Z([[6],[[7],[3,'reviewInfo']],[3,'commentTime']])
Z([[2,'&&'],[[6],[[7],[3,'reviewInfo']],[3,'richContent']],[[6],[[6],[[7],[3,'reviewInfo']],[3,'richContent']],[3,'children']]])
Z([[6],[[6],[[7],[3,'reviewInfo']],[3,'richContent']],[3,'children']])
})(__WXML_GLOBAL__.ops_cached.$gwx40_14);return __WXML_GLOBAL__.ops_cached.$gwx40_14
}
function gz$gwx40_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_15)return __WXML_GLOBAL__.ops_cached.$gwx40_15
__WXML_GLOBAL__.ops_cached.$gwx40_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx40_15);return __WXML_GLOBAL__.ops_cached.$gwx40_15
}
function gz$gwx40_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_16)return __WXML_GLOBAL__.ops_cached.$gwx40_16
__WXML_GLOBAL__.ops_cached.$gwx40_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dish-detail'])
Z([[7],[3,'headerOpacity']])
Z([3,'onScroll'])
Z([[2,'?:'],[[7],[3,'isPhoneX']],[1,'pb120'],[1,'pb80']])
Z([3,'scrollView'])
Z([[7],[3,'viewTop']])
Z([3,'true'])
Z([1,false])
Z([[2,'&&'],[[7],[3,'dishDetailInfo']],[[6],[[7],[3,'dishDetailInfo']],[3,'picList']]])
Z([[6],[[7],[3,'dishDetailInfo']],[3,'isDefaultImg']])
Z([[6],[[7],[3,'dishDetailInfo']],[3,'picList']])
Z([[7],[3,'dishDetailInfo']])
Z(z[11])
Z([[7],[3,'dishid']])
Z([[7],[3,'shopId']])
Z([[2,'>='],[[2,'+'],[[2,'+'],[[2,'!'],[[2,'!'],[[7],[3,'reviewInfo']]]],[[2,'!'],[[2,'!'],[[7],[3,'dishDealInfo']]]]],[[2,'!'],[[2,'!'],[[7],[3,'dishShopInfo']]]]],[1,2]])
Z([3,'module-list'])
Z([a,[3,'top:'],[[7],[3,'headerTop']],[3,'px']])
Z([[7],[3,'reviewInfo']])
Z([3,'onTapAnchorPoint'])
Z([3,'name flex-center'])
Z([3,'#reviewlist'])
Z([3,'1'])
Z([[2,'==='],[[7],[3,'tabIndex']],[1,1]])
Z([[7],[3,'dishDealInfo']])
Z(z[19])
Z(z[20])
Z([3,'#tuanlist'])
Z([3,'2'])
Z([[2,'==='],[[7],[3,'tabIndex']],[1,2]])
Z([[7],[3,'dishShopInfo']])
Z(z[19])
Z(z[20])
Z([3,'#shopinfo'])
Z([3,'3'])
Z([[2,'==='],[[7],[3,'tabIndex']],[1,3]])
Z([[2,'&&'],[[7],[3,'dishDetailInfo']],[[7],[3,'reviewInfo']]])
Z([3,'onTapShowMoreReview'])
Z(z[18])
Z(z[14])
Z([[7],[3,'shopUuid']])
Z([[2,'&&'],[[7],[3,'dishDetailInfo']],[[7],[3,'dishDealInfo']]])
Z([3,'onTapShowAllDeal'])
Z(z[24])
Z(z[14])
Z(z[40])
Z([[2,'&&'],[[7],[3,'dishDetailInfo']],[[7],[3,'dishShopInfo']]])
Z(z[30])
Z(z[11])
Z([3,'onTapDishCollect'])
Z([3,'onTapMemberChooseDish'])
Z([3,'onTapDishPraise'])
Z(z[11])
Z(z[13])
Z([[7],[3,'isPhoneX']])
Z([[7],[3,'mealMeetupId']])
Z([[7],[3,'intentionType']])
Z([[7],[3,'quantity']])
Z([[7],[3,'selectdish']])
Z(z[14])
Z(z[40])
})(__WXML_GLOBAL__.ops_cached.$gwx40_16);return __WXML_GLOBAL__.ops_cached.$gwx40_16
}
function gz$gwx40_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_17)return __WXML_GLOBAL__.ops_cached.$gwx40_17
__WXML_GLOBAL__.ops_cached.$gwx40_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'+'],[1,'dish-page '],[[2,'?:'],[[2,'&&'],[[7],[3,'isPhoneX']],[[2,'>'],[[7],[3,'memberCount']],[1,0]]],[1,'pb120'],[1,'pb80']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showShop']],[[7],[3,'dishShopInfo']]],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'intentionType']],[1,0]],[[2,'==='],[[7],[3,'intentionType']],[1,5]]],[[2,'==='],[[7],[3,'intentionType']],[1,6]]]])
Z([3,'1'])
Z([[7],[3,'dishShopInfo']])
Z([3,'clickTip'])
Z([3,'onTapCreateMeetup'])
Z([3,'switchCategory'])
Z([3,'opeCurrentMeetup'])
Z([[7],[3,'categoryid']])
Z([[7],[3,'dishCategoryList']])
Z(z[3])
Z([[7],[3,'intentionType']])
Z([[7],[3,'isSelectDishPage']])
Z([[7],[3,'mealMeetupId']])
Z([[7],[3,'memberCount']])
Z([[7],[3,'members']])
Z([[7],[3,'online']])
Z([[7],[3,'showMealMeetup']])
Z([[7],[3,'listView']])
Z([3,'onException'])
Z([3,'onReachBottom'])
Z([3,'onTryAgain'])
Z([3,'list-card'])
Z([3,'cardIndex'])
Z([3,'card'])
Z([[6],[[7],[3,'listView']],[3,'list']])
Z(z[23])
Z([3,'onTapEat'])
Z([3,'onTapDetail'])
Z([3,'onTapMemberChooseDish'])
Z([3,'onTapLike'])
Z([[7],[3,'card']])
Z([[7],[3,'cardIndex']])
Z(z[11])
Z(z[14])
Z([[7],[3,'shopId']])
Z([[7],[3,'shopUuid']])
Z([[2,'==='],[[7],[3,'categoryid']],[[2,'-'],[1,1]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'==='],[[7],[3,'categoryid']],[[2,'-'],[1,2]]],[[2,'||'],[[2,'!'],[[6],[[7],[3,'listView']],[3,'list']]],[[2,'==='],[[6],[[6],[[7],[3,'listView']],[3,'list']],[3,'length']],[1,0]]]],[[6],[[7],[3,'listView']],[3,'isEnd']]],[[2,'!'],[[6],[[7],[3,'listView']],[3,'firstLoading']]]],[[2,'!'],[[6],[[7],[3,'listView']],[3,'showLoading']]]])
Z([[2,'>'],[[7],[3,'memberCount']],[1,0]])
Z(z[28])
Z([3,'clickDishCount'])
Z(z[29])
Z([3,'updateModalStatus'])
Z([[7],[3,'chosenDishCount']])
Z([[7],[3,'dishes']])
Z(z[11])
Z([[7],[3,'isPhoneX']])
Z(z[14])
Z([[7],[3,'organizerFlag']])
Z(z[35])
Z(z[36])
Z([[7],[3,'showDishModal']])
Z([[2,'>'],[[7],[3,'showModalType']],[1,0]])
Z([3,'clickBeyondBorder'])
Z([3,'clickJoinMeetup'])
Z([3,'clickResetMeetup'])
Z([3,'clickSubmitMenu'])
Z(z[43])
Z(z[3])
Z(z[13])
Z([[7],[3,'popularityDishPromt']])
Z([[7],[3,'showModalType']])
})(__WXML_GLOBAL__.ops_cached.$gwx40_17);return __WXML_GLOBAL__.ops_cached.$gwx40_17
}
function gz$gwx40_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx40_18)return __WXML_GLOBAL__.ops_cached.$gwx40_18
__WXML_GLOBAL__.ops_cached.$gwx40_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'+'],[1,'menu-page'],[[2,'?:'],[[7],[3,'isPhoneX']],[1,' pb210'],[1,' pb170']]])
Z([3,'dish-main'])
Z([3,'contentToDraw'])
Z([3,'dish-content'])
Z([[7],[3,'members']])
Z([[7],[3,'startTime']])
Z([[7],[3,'dishList']])
Z([[2,'&&'],[[7],[3,'showShop']],[[7],[3,'dishShopInfo']]])
Z(z[7])
Z([3,'2'])
Z([[7],[3,'dishShopInfo']])
Z([3,'widget'])
})(__WXML_GLOBAL__.ops_cached.$gwx40_18);return __WXML_GLOBAL__.ops_cached.$gwx40_18
}
__WXML_GLOBAL__.ops_set.$gwx40=z;
__WXML_GLOBAL__.ops_init.$gwx40=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/dish/components/custom-navigation-bar/custom-navigation-bar.wxml','./packages/dish/components/dish-base-info/dish-base-info.wxml','./packages/dish/components/dish-bottom-bar/dish-bottom-bar.wxml','./packages/dish/components/dish-img-swiper/dish-img-swiper.wxml','./packages/dish/components/dish-list-bottom/dish-list-bottom.wxml','./packages/dish/components/dish-list-dialog/dish-list-dialog.wxml','./packages/dish/components/dish-list-item/dish-list-item.wxml','./packages/dish/components/dish-list-tab/dish-list-tab.wxml','./packages/dish/components/dish-review-list/dish-review-list.wxml','./packages/dish/components/dish-shop-info/dish-shop-info.wxml','./packages/dish/components/dish-tuan-list/dish-tuan-list.wxml','./packages/dish/components/review-dish/review-dish.wxml','./packages/dish/components/shop-card-open/shop-card-open.wxml','./packages/dish/components/shop-review/shop-review.wxml','./packages/dish/components/wxml-to-canvas/miniprogram_dist/index.wxml','./packages/dish/pages/detail/detail.wxml','./packages/dish/pages/index/index.wxml','./packages/dish/pages/menu/menu.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx40_1()
var oB=_n('slot')
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx40_2()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',1,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',2,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,3,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oH,oJ)
if(_oz(z,4,e,s,gg)){oJ.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(fE,oH)
var cF=_v()
_(fE,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',6,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,7,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,8,e,s,gg)){tM.wxVkey=1
}
var bO=_v()
_(lK,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_v()
_(fS,hU)
if(_oz(z,12,oR,xQ,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
return fS
}
bO.wxXCkey=2
_2z(z,10,oP,e,s,gg,bO,'item','index','url')
var eN=_v()
_(lK,eN)
if(_oz(z,13,e,s,gg)){eN.wxVkey=1
}
var oV=_v()
_(lK,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
if(_oz(z,17,lY,oX,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
return aZ
}
oV.wxXCkey=2
_2z(z,15,cW,e,s,gg,oV,'item','index','dishTagName')
aL.wxXCkey=1
tM.wxXCkey=1
eN.wxXCkey=1
_(cF,lK)
}
var hG=_v()
_(fE,hG)
if(_oz(z,18,e,s,gg)){hG.wxVkey=1
}
var b3=_v()
_(fE,b3)
var o4=function(o6,x5,f7,gg){
var h9=_v()
_(f7,h9)
if(_oz(z,21,o6,x5,gg)){h9.wxVkey=1
var o0=_n('view')
_rz(z,o0,'class',22,o6,x5,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,23,o6,x5,gg)){cAB.wxVkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,24,o6,x5,gg)){oBB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
_(h9,o0)
}
h9.wxXCkey=1
return f7
}
b3.wxXCkey=2
_2z(z,19,o4,e,s,gg,b3,'item','index','percentage')
cF.wxXCkey=1
hG.wxXCkey=1
_(oD,fE)
}
oD.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx40_3()
var aDB=_v()
_(r,aDB)
if(_oz(z,0,e,s,gg)){aDB.wxVkey=1
var tEB=_n('view')
_rz(z,tEB,'class',1,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,2,e,s,gg)){eFB.wxVkey=1
}
else{eFB.wxVkey=2
var bGB=_n('view')
_rz(z,bGB,'class',3,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,4,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,5,e,s,gg)){xIB.wxVkey=1
var oJB=_n('view')
_rz(z,oJB,'class',6,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,7,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,8,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(oJB,hMB)
if(_oz(z,9,e,s,gg)){hMB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
_(xIB,oJB)
}
else{xIB.wxVkey=2
}
oHB.wxXCkey=1
xIB.wxXCkey=1
_(eFB,bGB)
}
eFB.wxXCkey=1
_(aDB,tEB)
}
aDB.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx40_4()
var cOB=_mz(z,'swiper',['bindchange',0,'class',1,'indicatorDots',1],[],e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,3,e,s,gg)){oPB.wxVkey=1
}
oPB.wxXCkey=1
_(r,cOB)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx40_5()
var aRB=_n('view')
_rz(z,aRB,'class',0,e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,1,e,s,gg)){tSB.wxVkey=1
var bUB=_n('view')
_rz(z,bUB,'class',2,e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,3,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(bUB,xWB)
if(_oz(z,4,e,s,gg)){xWB.wxVkey=1
var oXB=_v()
_(xWB,oXB)
var fYB=function(h1B,cZB,o2B,gg){
var o4B=_mz(z,'dish-list-item',['bind:ondetail',9,'card',1,'cardIndex',2,'intentionType',3,'isCart',4,'memberCount',5,'shopId',6,'shopUuid',7,'showTop',8],[],h1B,cZB,gg)
_(o2B,o4B)
return o2B
}
oXB.wxXCkey=4
_2z(z,7,fYB,e,s,gg,oXB,'card','tagId','tagId')
}
else{xWB.wxVkey=2
}
oVB.wxXCkey=1
xWB.wxXCkey=1
xWB.wxXCkey=3
_(tSB,bUB)
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,18,e,s,gg)){eTB.wxVkey=1
}
tSB.wxXCkey=1
tSB.wxXCkey=3
eTB.wxXCkey=1
_(r,aRB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx40_6()
var a6B=_n('view')
_rz(z,a6B,'class',0,e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,1,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(a6B,e8B)
if(_oz(z,2,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(a6B,b9B)
if(_oz(z,3,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(a6B,o0B)
if(_oz(z,4,e,s,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(a6B,xAC)
if(_oz(z,5,e,s,gg)){xAC.wxVkey=1
}
t7B.wxXCkey=1
e8B.wxXCkey=1
b9B.wxXCkey=1
o0B.wxXCkey=1
xAC.wxXCkey=1
_(r,a6B)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx40_7()
var fCC=_n('view')
_rz(z,fCC,'class',0,e,s,gg)
var hEC=_n('view')
_rz(z,hEC,'class',1,e,s,gg)
var oFC=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,4,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(oFC,oHC)
if(_oz(z,5,e,s,gg)){oHC.wxVkey=1
}
cGC.wxXCkey=1
oHC.wxXCkey=1
_(hEC,oFC)
var lIC=_n('view')
_rz(z,lIC,'class',6,e,s,gg)
var aJC=_v()
_(lIC,aJC)
if(_oz(z,7,e,s,gg)){aJC.wxVkey=1
var xOC=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
var oPC=_v()
_(xOC,oPC)
if(_oz(z,10,e,s,gg)){oPC.wxVkey=1
}
oPC.wxXCkey=1
_(aJC,xOC)
}
else{aJC.wxVkey=2
}
var tKC=_v()
_(lIC,tKC)
if(_oz(z,11,e,s,gg)){tKC.wxVkey=1
var fQC=_mz(z,'view',['bindtap',12,'class',1],[],e,s,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,14,e,s,gg)){cRC.wxVkey=1
}
var hSC=_v()
_(fQC,hSC)
if(_oz(z,15,e,s,gg)){hSC.wxVkey=1
}
var oVC=_v()
_(fQC,oVC)
var lWC=function(tYC,aXC,eZC,gg){
var o2C=_v()
_(eZC,o2C)
if(_oz(z,19,tYC,aXC,gg)){o2C.wxVkey=1
}
o2C.wxXCkey=1
return eZC
}
oVC.wxXCkey=2
_2z(z,17,lWC,e,s,gg,oVC,'tag','index','index')
var oTC=_v()
_(fQC,oTC)
if(_oz(z,20,e,s,gg)){oTC.wxVkey=1
}
var cUC=_v()
_(fQC,cUC)
if(_oz(z,21,e,s,gg)){cUC.wxVkey=1
}
var x3C=_v()
_(fQC,x3C)
var o4C=function(c6C,f5C,h7C,gg){
var c9C=_v()
_(h7C,c9C)
if(_oz(z,25,c6C,f5C,gg)){c9C.wxVkey=1
}
c9C.wxXCkey=1
return h7C
}
x3C.wxXCkey=2
_2z(z,23,o4C,e,s,gg,x3C,'tag','index','dishTagId')
var o0C=_v()
_(fQC,o0C)
var lAD=function(tCD,aBD,eDD,gg){
var oFD=_v()
_(eDD,oFD)
if(_oz(z,29,tCD,aBD,gg)){oFD.wxVkey=1
var xGD=_v()
_(oFD,xGD)
if(_oz(z,30,tCD,aBD,gg)){xGD.wxVkey=1
}
xGD.wxXCkey=1
}
oFD.wxXCkey=1
return eDD
}
o0C.wxXCkey=2
_2z(z,27,lAD,e,s,gg,o0C,'tag','index','index')
cRC.wxXCkey=1
hSC.wxXCkey=1
oTC.wxXCkey=1
cUC.wxXCkey=1
_(tKC,fQC)
}
var eLC=_v()
_(lIC,eLC)
if(_oz(z,31,e,s,gg)){eLC.wxVkey=1
}
var bMC=_v()
_(lIC,bMC)
if(_oz(z,32,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(lIC,oNC)
if(_oz(z,33,e,s,gg)){oNC.wxVkey=1
var oHD=_n('view')
_rz(z,oHD,'class',34,e,s,gg)
var fID=_v()
_(oHD,fID)
if(_oz(z,35,e,s,gg)){fID.wxVkey=1
}
var cJD=_v()
_(oHD,cJD)
if(_oz(z,36,e,s,gg)){cJD.wxVkey=1
}
fID.wxXCkey=1
cJD.wxXCkey=1
_(oNC,oHD)
}
else{oNC.wxVkey=2
}
aJC.wxXCkey=1
tKC.wxXCkey=1
eLC.wxXCkey=1
bMC.wxXCkey=1
oNC.wxXCkey=1
_(hEC,lIC)
_(fCC,hEC)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,37,e,s,gg)){cDC.wxVkey=1
}
cDC.wxXCkey=1
_(r,fCC)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx40_8()
var oLD=_n('view')
_rz(z,oLD,'class',0,e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,1,e,s,gg)){cMD.wxVkey=1
}
var oND=_v()
_(oLD,oND)
if(_oz(z,2,e,s,gg)){oND.wxVkey=1
var lOD=_v()
_(oND,lOD)
if(_oz(z,3,e,s,gg)){lOD.wxVkey=1
}
lOD.wxXCkey=1
}
var aPD=_n('view')
_rz(z,aPD,'class',4,e,s,gg)
var eRD=_n('view')
_rz(z,eRD,'class',5,e,s,gg)
var bSD=_v()
_(eRD,bSD)
if(_oz(z,6,e,s,gg)){bSD.wxVkey=1
}
var oTD=_v()
_(eRD,oTD)
if(_oz(z,7,e,s,gg)){oTD.wxVkey=1
}
var xUD=_v()
_(eRD,xUD)
if(_oz(z,8,e,s,gg)){xUD.wxVkey=1
}
bSD.wxXCkey=1
oTD.wxXCkey=1
xUD.wxXCkey=1
_(aPD,eRD)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,9,e,s,gg)){tQD.wxVkey=1
var oVD=_v()
_(tQD,oVD)
var fWD=function(hYD,cXD,oZD,gg){
var o2D=_mz(z,'view',['bindtap',13,'data-categoryid',1,'data-categoryname',2,'data-index',3],[],hYD,cXD,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,17,hYD,cXD,gg)){l3D.wxVkey=1
var a4D=_v()
_(l3D,a4D)
if(_oz(z,18,hYD,cXD,gg)){a4D.wxVkey=1
}
a4D.wxXCkey=1
}
l3D.wxXCkey=1
_(oZD,o2D)
return oZD
}
oVD.wxXCkey=2
_2z(z,11,fWD,e,s,gg,oVD,'item','idx','dishCategoryId')
}
tQD.wxXCkey=1
_(oLD,aPD)
cMD.wxXCkey=1
oND.wxXCkey=1
_(r,oLD)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx40_9()
var e6D=_v()
_(r,e6D)
if(_oz(z,0,e,s,gg)){e6D.wxVkey=1
var b7D=_n('view')
_rz(z,b7D,'class',1,e,s,gg)
var x9D=_v()
_(b7D,x9D)
var o0D=function(cBE,fAE,hCE,gg){
var cEE=_mz(z,'shop-review',['lastReview',6,'pageName',1,'reviewInfo',2],[],cBE,fAE,gg)
_(hCE,cEE)
return hCE
}
x9D.wxXCkey=4
_2z(z,4,o0D,e,s,gg,x9D,'review','index','reviewId')
var o8D=_v()
_(b7D,o8D)
if(_oz(z,9,e,s,gg)){o8D.wxVkey=1
}
o8D.wxXCkey=1
_(e6D,b7D)
}
e6D.wxXCkey=1
e6D.wxXCkey=3
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx40_10()
var lGE=_v()
_(r,lGE)
if(_oz(z,0,e,s,gg)){lGE.wxVkey=1
var aHE=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var eJE=_v()
_(aHE,eJE)
var bKE=function(xME,oLE,oNE,gg){
var cPE=_v()
_(oNE,cPE)
if(_oz(z,5,xME,oLE,gg)){cPE.wxVkey=1
}
cPE.wxXCkey=1
return oNE
}
eJE.wxXCkey=2
_2z(z,3,bKE,e,s,gg,eJE,'item','index','index')
var tIE=_v()
_(aHE,tIE)
if(_oz(z,6,e,s,gg)){tIE.wxVkey=1
var hQE=_mz(z,'star',['class',7,'score',1,'star',2,'textStyle',3],[],e,s,gg)
_(tIE,hQE)
}
tIE.wxXCkey=1
tIE.wxXCkey=3
_(lGE,aHE)
}
lGE.wxXCkey=1
lGE.wxXCkey=3
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx40_11()
var cSE=_v()
_(r,cSE)
if(_oz(z,0,e,s,gg)){cSE.wxVkey=1
var oTE=_n('view')
_rz(z,oTE,'class',1,e,s,gg)
var aVE=_v()
_(oTE,aVE)
var tWE=function(bYE,eXE,oZE,gg){
var o2E=_v()
_(oZE,o2E)
if(_oz(z,4,bYE,eXE,gg)){o2E.wxVkey=1
var f3E=_mz(z,'view',['bindtap',5,'class',1,'data-dealid',2,'data-dealname',3],[],bYE,eXE,gg)
var c4E=_v()
_(f3E,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_v()
_(o8E,a0E)
if(_oz(z,13,c7E,o6E,gg)){a0E.wxVkey=1
var tAF=_v()
_(a0E,tAF)
if(_oz(z,14,c7E,o6E,gg)){tAF.wxVkey=1
}
tAF.wxXCkey=1
}
a0E.wxXCkey=1
return o8E
}
c4E.wxXCkey=2
_2z(z,11,h5E,bYE,eXE,gg,c4E,'text','index','text')
_(o2E,f3E)
}
o2E.wxXCkey=1
return oZE
}
aVE.wxXCkey=2
_2z(z,2,tWE,e,s,gg,aVE,'item','index','index')
var lUE=_v()
_(oTE,lUE)
if(_oz(z,15,e,s,gg)){lUE.wxVkey=1
}
lUE.wxXCkey=1
_(cSE,oTE)
}
cSE.wxXCkey=1
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx40_12()
var bCF=_v()
_(r,bCF)
if(_oz(z,0,e,s,gg)){bCF.wxVkey=1
}
bCF.wxXCkey=1
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx40_13()
var xEF=_v()
_(r,xEF)
if(_oz(z,0,e,s,gg)){xEF.wxVkey=1
var oFF=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var fGF=_v()
_(oFF,fGF)
if(_oz(z,3,e,s,gg)){fGF.wxVkey=1
var cHF=_mz(z,'star',['class',4,'score',1,'star',2,'textStyle',3],[],e,s,gg)
_(fGF,cHF)
}
fGF.wxXCkey=1
fGF.wxXCkey=3
_(xEF,oFF)
}
xEF.wxXCkey=1
xEF.wxXCkey=3
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx40_14()
var oJF=_n('view')
_rz(z,oJF,'class',0,e,s,gg)
var cKF=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,3,e,s,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(cKF,lMF)
if(_oz(z,4,e,s,gg)){lMF.wxVkey=1
}
oLF.wxXCkey=1
lMF.wxXCkey=1
_(oJF,cKF)
var aNF=_mz(z,'view',['bindtap',5,'data-review',1,'data-reviewid',2,'data-url',3],[],e,s,gg)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,9,e,s,gg)){tOF.wxVkey=1
}
var ePF=_v()
_(aNF,ePF)
if(_oz(z,10,e,s,gg)){ePF.wxVkey=1
}
var bQF=_v()
_(aNF,bQF)
if(_oz(z,11,e,s,gg)){bQF.wxVkey=1
var oRF=_n('rich-text')
_rz(z,oRF,'nodes',12,e,s,gg)
_(bQF,oRF)
}
tOF.wxXCkey=1
ePF.wxXCkey=1
bQF.wxXCkey=1
bQF.wxXCkey=3
_(oJF,aNF)
_(r,oJF)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx40_15()
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx40_16()
var fUF=_n('view')
_rz(z,fUF,'class',0,e,s,gg)
var hWF=_n('custom-navigation-bar')
_rz(z,hWF,'headerOpacity',1,e,s,gg)
_(fUF,hWF)
var oXF=_mz(z,'scroll-view',['bindscroll',2,'class',1,'id',2,'scrollTop',3,'scrollY',4,'throttle',5],[],e,s,gg)
var cYF=_n('view')
var oZF=_v()
_(cYF,oZF)
if(_oz(z,8,e,s,gg)){oZF.wxVkey=1
var o6F=_mz(z,'dish-img-swiper',['isDefaultImg',9,'picList',1],[],e,s,gg)
_(oZF,o6F)
}
var l1F=_v()
_(cYF,l1F)
if(_oz(z,11,e,s,gg)){l1F.wxVkey=1
var x7F=_mz(z,'dish-base-info',['dishDetailInfo',12,'dishid',1,'shopId',2],[],e,s,gg)
_(l1F,x7F)
}
var a2F=_v()
_(cYF,a2F)
if(_oz(z,15,e,s,gg)){a2F.wxVkey=1
var o8F=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var f9F=_v()
_(o8F,f9F)
if(_oz(z,18,e,s,gg)){f9F.wxVkey=1
var oBG=_mz(z,'view',['bindtap',19,'class',1,'data-areaid',2,'data-index',3],[],e,s,gg)
var cCG=_v()
_(oBG,cCG)
if(_oz(z,23,e,s,gg)){cCG.wxVkey=1
}
cCG.wxXCkey=1
_(f9F,oBG)
}
var c0F=_v()
_(o8F,c0F)
if(_oz(z,24,e,s,gg)){c0F.wxVkey=1
var oDG=_mz(z,'view',['bindtap',25,'class',1,'data-areaid',2,'data-index',3],[],e,s,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,29,e,s,gg)){lEG.wxVkey=1
}
lEG.wxXCkey=1
_(c0F,oDG)
}
var hAG=_v()
_(o8F,hAG)
if(_oz(z,30,e,s,gg)){hAG.wxVkey=1
var aFG=_mz(z,'view',['bindtap',31,'class',1,'data-areaid',2,'data-index',3],[],e,s,gg)
var tGG=_v()
_(aFG,tGG)
if(_oz(z,35,e,s,gg)){tGG.wxVkey=1
}
tGG.wxXCkey=1
_(hAG,aFG)
}
f9F.wxXCkey=1
c0F.wxXCkey=1
hAG.wxXCkey=1
_(a2F,o8F)
}
var t3F=_v()
_(cYF,t3F)
if(_oz(z,36,e,s,gg)){t3F.wxVkey=1
var eHG=_mz(z,'dish-review-list',['bind:onshowallreview',37,'reviewInfo',1,'shopId',2,'shopUuid',3],[],e,s,gg)
_(t3F,eHG)
}
var e4F=_v()
_(cYF,e4F)
if(_oz(z,41,e,s,gg)){e4F.wxVkey=1
var bIG=_mz(z,'dish-tuan-list',['bind:onshowalldeal',42,'dishDealInfo',1,'shopId',2,'shopUuid',3],[],e,s,gg)
_(e4F,bIG)
}
var b5F=_v()
_(cYF,b5F)
if(_oz(z,46,e,s,gg)){b5F.wxVkey=1
var oJG=_n('dish-shop-info')
_rz(z,oJG,'dishShopInfo',47,e,s,gg)
_(b5F,oJG)
}
oZF.wxXCkey=1
oZF.wxXCkey=3
l1F.wxXCkey=1
l1F.wxXCkey=3
a2F.wxXCkey=1
t3F.wxXCkey=1
t3F.wxXCkey=3
e4F.wxXCkey=1
e4F.wxXCkey=3
b5F.wxXCkey=1
b5F.wxXCkey=3
_(oXF,cYF)
_(fUF,oXF)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,48,e,s,gg)){cVF.wxVkey=1
var xKG=_mz(z,'dish-bottom-bar',['bind:oncollect',49,'bind:onmemberchoosedish',1,'bind:onpraise',2,'dishDetailInfo',3,'dishid',4,'isPhoneX',5,'mealMeetupId',6,'meetupType',7,'quantity',8,'selectdish',9,'shopId',10,'shopUuid',11],[],e,s,gg)
_(cVF,xKG)
}
cVF.wxXCkey=1
cVF.wxXCkey=3
_(r,fUF)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx40_17()
var fMG=_n('view')
_rz(z,fMG,'class',0,e,s,gg)
var cNG=_v()
_(fMG,cNG)
if(_oz(z,1,e,s,gg)){cNG.wxVkey=1
var oRG=_mz(z,'shop-card-open',['actionType',2,'dishShopInfo',1],[],e,s,gg)
_(cNG,oRG)
}
var lSG=_mz(z,'dish-list-tab',['bind:onclicktip',4,'bind:oncreatemeetup',1,'bind:onswitchcategory',2,'bind:opecurrentmeetup',3,'categoryid',4,'dishCategoryList',5,'dishShopInfo',6,'intentionType',7,'isSelectDishPage',8,'mealMeetupId',9,'memberCount',10,'members',11,'online',12,'showMealMeetup',13],[],e,s,gg)
_(fMG,lSG)
var aTG=_mz(z,'list-view',['listview',18,'onexception',1,'onreachbottom',2,'ontryagain',3],[],e,s,gg)
var tUG=_n('view')
_rz(z,tUG,'slot',22,e,s,gg)
var eVG=_v()
_(tUG,eVG)
var bWG=function(xYG,oXG,oZG,gg){
var c2G=_mz(z,'dish-list-item',['bind:oncollect',27,'bind:ondetail',1,'bind:onmemberchoosedish',2,'bind:onpraise',3,'card',4,'cardIndex',5,'intentionType',6,'memberCount',7,'shopId',8,'shopUuid',9,'showTop',10],[],xYG,oXG,gg)
_(oZG,c2G)
return oZG
}
eVG.wxXCkey=4
_2z(z,25,bWG,e,s,gg,eVG,'card','cardIndex','cardIndex')
_(aTG,tUG)
_(fMG,aTG)
var hOG=_v()
_(fMG,hOG)
if(_oz(z,38,e,s,gg)){hOG.wxVkey=1
}
var oPG=_v()
_(fMG,oPG)
if(_oz(z,39,e,s,gg)){oPG.wxVkey=1
var h3G=_mz(z,'dish-list-bottom',['bind:ondetail',40,'bind:ondishcount',1,'bind:onmemberchoosedish',2,'bind:onupdatemodalstatus',3,'chosenDishCount',4,'dishes',5,'intentionType',6,'isPhoneX',7,'memberCount',8,'organizerFlag',9,'shopId',10,'shopUuid',11,'showDishModal',12],[],e,s,gg)
_(oPG,h3G)
}
var cQG=_v()
_(fMG,cQG)
if(_oz(z,53,e,s,gg)){cQG.wxVkey=1
var o4G=_mz(z,'dish-list-dialog',['bind:onbeyondborder',54,'bind:onjoinmeetup',1,'bind:onresetmeetup',2,'bind:onsubmitmenu',3,'bind:onupdatemodalstatus',4,'dishShopInfo',5,'mealMeetupId',6,'popularityDishPromt',7,'showModalType',8],[],e,s,gg)
_(cQG,o4G)
}
cNG.wxXCkey=1
cNG.wxXCkey=3
hOG.wxXCkey=1
oPG.wxXCkey=1
oPG.wxXCkey=3
cQG.wxXCkey=1
cQG.wxXCkey=3
_(r,fMG)
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx40_18()
var o6G=_n('view')
_rz(z,o6G,'class',0,e,s,gg)
var l7G=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var e0G=_n('view')
_rz(z,e0G,'class',3,e,s,gg)
var bAH=_v()
_(e0G,bAH)
if(_oz(z,4,e,s,gg)){bAH.wxVkey=1
}
var oBH=_v()
_(e0G,oBH)
if(_oz(z,5,e,s,gg)){oBH.wxVkey=1
}
var xCH=_v()
_(e0G,xCH)
if(_oz(z,6,e,s,gg)){xCH.wxVkey=1
}
bAH.wxXCkey=1
oBH.wxXCkey=1
xCH.wxXCkey=1
_(l7G,e0G)
var a8G=_v()
_(l7G,a8G)
if(_oz(z,7,e,s,gg)){a8G.wxVkey=1
}
var t9G=_v()
_(l7G,t9G)
if(_oz(z,8,e,s,gg)){t9G.wxVkey=1
var oDH=_mz(z,'shop-card-open',['actionType',9,'dishShopInfo',1],[],e,s,gg)
_(t9G,oDH)
}
a8G.wxXCkey=1
t9G.wxXCkey=1
t9G.wxXCkey=3
_(o6G,l7G)
var fEH=_n('wxml-to-canvas')
_rz(z,fEH,'class',11,e,s,gg)
_(o6G,fEH)
_(r,o6G)
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/dish/components/custom-navigation-bar/custom-navigation-bar.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/custom-navigation-bar/custom-navigation-bar.wxml'] = [$gwx40, './packages/dish/components/custom-navigation-bar/custom-navigation-bar.wxml'];else __wxAppCode__['packages/dish/components/custom-navigation-bar/custom-navigation-bar.wxml'] = $gwx40( './packages/dish/components/custom-navigation-bar/custom-navigation-bar.wxml' );
		__wxAppCode__['packages/dish/components/dish-base-info/dish-base-info.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/dish-base-info/dish-base-info.wxml'] = [$gwx40, './packages/dish/components/dish-base-info/dish-base-info.wxml'];else __wxAppCode__['packages/dish/components/dish-base-info/dish-base-info.wxml'] = $gwx40( './packages/dish/components/dish-base-info/dish-base-info.wxml' );
		__wxAppCode__['packages/dish/components/dish-bottom-bar/dish-bottom-bar.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/dish-bottom-bar/dish-bottom-bar.wxml'] = [$gwx40, './packages/dish/components/dish-bottom-bar/dish-bottom-bar.wxml'];else __wxAppCode__['packages/dish/components/dish-bottom-bar/dish-bottom-bar.wxml'] = $gwx40( './packages/dish/components/dish-bottom-bar/dish-bottom-bar.wxml' );
		__wxAppCode__['packages/dish/components/dish-img-swiper/dish-img-swiper.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/dish-img-swiper/dish-img-swiper.wxml'] = [$gwx40, './packages/dish/components/dish-img-swiper/dish-img-swiper.wxml'];else __wxAppCode__['packages/dish/components/dish-img-swiper/dish-img-swiper.wxml'] = $gwx40( './packages/dish/components/dish-img-swiper/dish-img-swiper.wxml' );
		__wxAppCode__['packages/dish/components/dish-list-bottom/dish-list-bottom.json'] = {"component":true,"usingComponents":{"dish-list-item":"../dish-list-item/dish-list-item"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/dish-list-bottom/dish-list-bottom.wxml'] = [$gwx40, './packages/dish/components/dish-list-bottom/dish-list-bottom.wxml'];else __wxAppCode__['packages/dish/components/dish-list-bottom/dish-list-bottom.wxml'] = $gwx40( './packages/dish/components/dish-list-bottom/dish-list-bottom.wxml' );
		__wxAppCode__['packages/dish/components/dish-list-dialog/dish-list-dialog.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/dish-list-dialog/dish-list-dialog.wxml'] = [$gwx40, './packages/dish/components/dish-list-dialog/dish-list-dialog.wxml'];else __wxAppCode__['packages/dish/components/dish-list-dialog/dish-list-dialog.wxml'] = $gwx40( './packages/dish/components/dish-list-dialog/dish-list-dialog.wxml' );
		__wxAppCode__['packages/dish/components/dish-list-item/dish-list-item.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/dish-list-item/dish-list-item.wxml'] = [$gwx40, './packages/dish/components/dish-list-item/dish-list-item.wxml'];else __wxAppCode__['packages/dish/components/dish-list-item/dish-list-item.wxml'] = $gwx40( './packages/dish/components/dish-list-item/dish-list-item.wxml' );
		__wxAppCode__['packages/dish/components/dish-list-tab/dish-list-tab.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/dish-list-tab/dish-list-tab.wxml'] = [$gwx40, './packages/dish/components/dish-list-tab/dish-list-tab.wxml'];else __wxAppCode__['packages/dish/components/dish-list-tab/dish-list-tab.wxml'] = $gwx40( './packages/dish/components/dish-list-tab/dish-list-tab.wxml' );
		__wxAppCode__['packages/dish/components/dish-review-list/dish-review-list.json'] = {"component":true,"usingComponents":{"shop-review":"../shop-review/shop-review"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/dish-review-list/dish-review-list.wxml'] = [$gwx40, './packages/dish/components/dish-review-list/dish-review-list.wxml'];else __wxAppCode__['packages/dish/components/dish-review-list/dish-review-list.wxml'] = $gwx40( './packages/dish/components/dish-review-list/dish-review-list.wxml' );
		__wxAppCode__['packages/dish/components/dish-shop-info/dish-shop-info.json'] = {"component":true,"usingComponents":{"star":"../../../../common/components/star/star"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/dish-shop-info/dish-shop-info.wxml'] = [$gwx40, './packages/dish/components/dish-shop-info/dish-shop-info.wxml'];else __wxAppCode__['packages/dish/components/dish-shop-info/dish-shop-info.wxml'] = $gwx40( './packages/dish/components/dish-shop-info/dish-shop-info.wxml' );
		__wxAppCode__['packages/dish/components/dish-tuan-list/dish-tuan-list.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/dish-tuan-list/dish-tuan-list.wxml'] = [$gwx40, './packages/dish/components/dish-tuan-list/dish-tuan-list.wxml'];else __wxAppCode__['packages/dish/components/dish-tuan-list/dish-tuan-list.wxml'] = $gwx40( './packages/dish/components/dish-tuan-list/dish-tuan-list.wxml' );
		__wxAppCode__['packages/dish/components/review-dish/review-dish.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/review-dish/review-dish.wxml'] = [$gwx40, './packages/dish/components/review-dish/review-dish.wxml'];else __wxAppCode__['packages/dish/components/review-dish/review-dish.wxml'] = $gwx40( './packages/dish/components/review-dish/review-dish.wxml' );
		__wxAppCode__['packages/dish/components/shop-card-open/shop-card-open.json'] = {"component":true,"usingComponents":{"star":"../../../../common/components/star/star"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/shop-card-open/shop-card-open.wxml'] = [$gwx40, './packages/dish/components/shop-card-open/shop-card-open.wxml'];else __wxAppCode__['packages/dish/components/shop-card-open/shop-card-open.wxml'] = $gwx40( './packages/dish/components/shop-card-open/shop-card-open.wxml' );
		__wxAppCode__['packages/dish/components/shop-review/shop-review.json'] = {"component":true,"usingComponents":{"review-dish":"../review-dish/review-dish"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/shop-review/shop-review.wxml'] = [$gwx40, './packages/dish/components/shop-review/shop-review.wxml'];else __wxAppCode__['packages/dish/components/shop-review/shop-review.wxml'] = $gwx40( './packages/dish/components/shop-review/shop-review.wxml' );
		__wxAppCode__['packages/dish/components/wxml-to-canvas/miniprogram_dist/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/components/wxml-to-canvas/miniprogram_dist/index.wxml'] = [$gwx40, './packages/dish/components/wxml-to-canvas/miniprogram_dist/index.wxml'];else __wxAppCode__['packages/dish/components/wxml-to-canvas/miniprogram_dist/index.wxml'] = $gwx40( './packages/dish/components/wxml-to-canvas/miniprogram_dist/index.wxml' );
		__wxAppCode__['packages/dish/pages/detail/detail.json'] = {"navigationStyle":"custom","navigationBarTitleText":"大众点评","backgroundColor":"#efefef","enablePullDownRefresh":false,"backgroundTextStyle":"dark","usingComponents":{"custom-navigation-bar":"../../components/custom-navigation-bar/custom-navigation-bar","dish-review-list":"../../components/dish-review-list/dish-review-list","dish-img-swiper":"../../components/dish-img-swiper/dish-img-swiper","dish-bottom-bar":"../../components/dish-bottom-bar/dish-bottom-bar","dish-base-info":"../../components/dish-base-info/dish-base-info","dish-shop-info":"../../components/dish-shop-info/dish-shop-info","dish-tuan-list":"../../components/dish-tuan-list/dish-tuan-list"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/pages/detail/detail.wxml'] = [$gwx40, './packages/dish/pages/detail/detail.wxml'];else __wxAppCode__['packages/dish/pages/detail/detail.wxml'] = $gwx40( './packages/dish/pages/detail/detail.wxml' );
		__wxAppCode__['packages/dish/pages/index/index.json'] = {"navigationBarTitleText":"推荐菜","backgroundColor":"#ffffff","enablePullDownRefresh":true,"backgroundTextStyle":"dark","usingComponents":{"list-view":"../../../../common/components/list-view/list-view","dish-list-item":"../../components/dish-list-item/dish-list-item","shop-card-open":"../../components/shop-card-open/shop-card-open","dish-list-tab":"../../components/dish-list-tab/dish-list-tab","dish-list-dialog":"../../components/dish-list-dialog/dish-list-dialog","dish-list-bottom":"../../components/dish-list-bottom/dish-list-bottom"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/pages/index/index.wxml'] = [$gwx40, './packages/dish/pages/index/index.wxml'];else __wxAppCode__['packages/dish/pages/index/index.wxml'] = $gwx40( './packages/dish/pages/index/index.wxml' );
		__wxAppCode__['packages/dish/pages/menu/menu.json'] = {"navigationBarTitleText":"选菜已完成","backgroundColor":"#ffffff","enablePullDownRefresh":false,"backgroundTextStyle":"dark","usingComponents":{"shop-card-open":"../../components/shop-card-open/shop-card-open","wxml-to-canvas":"../../components/wxml-to-canvas/miniprogram_dist/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/dish/pages/menu/menu.wxml'] = [$gwx40, './packages/dish/pages/menu/menu.wxml'];else __wxAppCode__['packages/dish/pages/menu/menu.wxml'] = $gwx40( './packages/dish/pages/menu/menu.wxml' );
	
	define("packages/dish/components/custom-navigation-bar/getSystemInfo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.system=void 0;var t,e,i,h,n,o,r,s,d,g,u;exports.system=(o=wx.getSystemInfoSync(),r=wx.getMenuButtonBoundingClientRect(),d=function(){return{width:o.windowWidth,height:o.statusBarHeight,left:0,top:0}},g=function(){return{top:r.top,left:r.left,width:r.width,height:r.height}},u=function(){var t=g(),e=d();return{width:o.windowWidth,height:2*(t.top-e.height)+t.height,left:0,top:e.height}},{screenStyle:(s=function(t){var e=[];for(var i in t)0==t[i]?e.push("".concat(i,":0;")):e.push("".concat(i,":").concat(t[i],"px;"));return e.join("")})({width:o.screenWidth,height:o.screenHeight,left:0,top:0}),widowStyle:s({width:o.windowWidth,height:o.windowHeight,left:0,top:0}),statusBarStyle:s(d()),menuButtonStyle:s(g()),navigationBarStyle:s(u()),statusBar:(t=g(),e=d(),i=o.windowWidth-t.left-t.width,h=o.windowWidth-4*i-2*t.width,n=t.top-e.height,{left:i,menuWidth:t.width,center:h,top:n}),systemInfo:o,menu:r,getContentHeight:function(t){var e=o.screenHeight,i=o.statusBarHeight,h=u();return 3==t?e:e-i-h.height},navigationHeight:u().height,statusBarHeight:d().height}); 
 			}); 
		define("packages/dish/components/wxml-to-canvas/miniprogram_dist/widget-ui.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../../@babel/runtime/helpers/typeof");!function(e,o){if("object"==("undefined"==typeof exports?"undefined":t(exports))&&"object"==("undefined"==typeof module?"undefined":t(module)))module.exports=o();else if("function"==typeof define&&define.amd)define([],o);else{var r=o();for(var i in r)("object"==("undefined"==typeof exports?"undefined":t(exports))?exports:void 0)[i]=r[i]}}(0,(function(){return function(e){var o={};function r(t){if(o[t])return o[t].exports;var i=o[t]={i:t,l:!1,exports:{}};return e[t].call(i.exports,i,i.exports,r),i.l=!0,i.exports}return r.m=e,r.c=o,r.d=function(t,e,o){r.o(t,e)||Object.defineProperty(t,e,{enumerable:!0,get:o})},r.r=function(t){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:!0})},r.t=function(e,o){if(1&o&&(e=r(e)),8&o)return e;if(4&o&&"object"==t(e)&&e&&e.__esModule)return e;var i=Object.create(null);if(r.r(i),Object.defineProperty(i,"default",{enumerable:!0,value:e}),2&o&&"string"!=typeof e)for(var l in e)r.d(i,l,function(t){return e[t]}.bind(null,l));return i},r.n=function(t){var e=t&&t.__esModule?function(){return t.default}:function(){return t};return r.d(e,"a",e),e},r.o=function(t,e){return Object.prototype.hasOwnProperty.call(t,e)},r.p="",r(r.s=0)}([function(t,e,o){var r=this&&this.__importDefault||function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(e,"__esModule",{value:!0});var i=r(o(1)),l=o(2),n=0,a=function(){function t(e){var o=this;void 0===e&&(e={}),this.parent=null,this.id=t.uuid(),this.style={},this.computedStyle={},this.lastComputedStyle={},this.children={},this.layoutBox={left:0,top:0,width:0,height:0},e=Object.assign(l.getDefaultStyle(),e),this.computedStyle=Object.assign(l.getDefaultStyle(),e),this.lastComputedStyle=Object.assign(l.getDefaultStyle(),e),Object.keys(e).forEach((function(t){Object.defineProperty(o.style,t,{configurable:!0,enumerable:!0,get:function(){return e[t]},set:function(r){r!==e[t]&&void 0!==r&&(o.lastComputedStyle=o.computedStyle[t],e[t]=r,o.computedStyle[t]=r,l.scalableStyles.includes(t)&&o.style.scale&&(o.computedStyle[t]=r*o.style.scale),"scale"===t&&l.scalableStyles.forEach((function(t){e[t]&&(o.computedStyle[t]=e[t]*r)})),"hidden"===t&&(r?l.layoutAffectedStyles.forEach((function(t){o.computedStyle[t]=0})):l.layoutAffectedStyles.forEach((function(t){o.computedStyle[t]=o.lastComputedStyle[t]}))))}})})),this.style.scale&&l.scalableStyles.forEach((function(t){if(o.style[t]){var e=o.style[t]*o.style.scale;o.computedStyle[t]=e}})),e.hidden&&l.layoutAffectedStyles.forEach((function(t){o.computedStyle[t]=0}))}return t.uuid=function(){return n++},t.prototype.getAbsolutePosition=function(t){if(!t)return this.getAbsolutePosition(this);if(!t.parent)return{left:0,top:0};var e=this.getAbsolutePosition(t.parent),o=e.left,r=e.top;return{left:o+t.layoutBox.left,top:r+t.layoutBox.top}},t.prototype.add=function(t){t.parent=this,this.children[t.id]=t},t.prototype.remove=function(t){var e=this;t?this.children[t.id]&&(t.remove(),delete this.children[t.id]):Object.keys(this.children).forEach((function(t){e.children[t].remove(),delete e.children[t]}))},t.prototype.getNodeTree=function(){var t=this;return{id:this.id,style:this.computedStyle,children:Object.keys(this.children).map((function(e){return t.children[e].getNodeTree()}))}},t.prototype.applyLayout=function(t){var e=this;["left","top","width","height"].forEach((function(o){t.layout&&"number"==typeof t.layout[o]&&(e.layoutBox[o]=t.layout[o],!e.parent||"left"!==o&&"top"!==o||(e.layoutBox[o]+=e.parent.layoutBox[o]))})),t.children.forEach((function(t){e.children[t.id].applyLayout(t)}))},t.prototype.layout=function(){var t=this.getNodeTree();i.default(t),this.applyLayout(t)},t}();e.default=a},function(t,e,o){o.r(e);var r=function(){var t,e="inherit",o="row",r="row-reverse",i="column",l="column-reverse",n="flex-start",a="center",u="flex-start",d="center",s="flex-end",y="stretch",f="relative",c="absolute",h={row:"left","row-reverse":"right",column:"top","column-reverse":"bottom"},p={row:"right","row-reverse":"left",column:"bottom","column-reverse":"top"},g={row:"left","row-reverse":"right",column:"top","column-reverse":"bottom"},v={row:"width","row-reverse":"width",column:"height","column-reverse":"height"};function m(t){return void 0===t}function b(t){return t===o||t===r}function x(t,e){if(void 0!==t.style.marginStart&&b(e))return t.style.marginStart;var o=null;switch(e){case"row":o=t.style.marginLeft;break;case"row-reverse":o=t.style.marginRight;break;case"column":o=t.style.marginTop;break;case"column-reverse":o=t.style.marginBottom}return void 0!==o?o:void 0!==t.style.margin?t.style.margin:0}function w(t,e){if(void 0!==t.style.marginEnd&&b(e))return t.style.marginEnd;var o=null;switch(e){case"row":o=t.style.marginRight;break;case"row-reverse":o=t.style.marginLeft;break;case"column":o=t.style.marginBottom;break;case"column-reverse":o=t.style.marginTop}return null!=o?o:void 0!==t.style.margin?t.style.margin:0}function S(t,e){if(void 0!==t.style.borderStartWidth&&t.style.borderStartWidth>=0&&b(e))return t.style.borderStartWidth;var o=null;switch(e){case"row":o=t.style.borderLeftWidth;break;case"row-reverse":o=t.style.borderRightWidth;break;case"column":o=t.style.borderTopWidth;break;case"column-reverse":o=t.style.borderBottomWidth}return null!=o&&o>=0?o:void 0!==t.style.borderWidth&&t.style.borderWidth>=0?t.style.borderWidth:0}function W(t,e){if(void 0!==t.style.borderEndWidth&&t.style.borderEndWidth>=0&&b(e))return t.style.borderEndWidth;var o=null;switch(e){case"row":o=t.style.borderRightWidth;break;case"row-reverse":o=t.style.borderLeftWidth;break;case"column":o=t.style.borderBottomWidth;break;case"column-reverse":o=t.style.borderTopWidth}return null!=o&&o>=0?o:void 0!==t.style.borderWidth&&t.style.borderWidth>=0?t.style.borderWidth:0}function L(t,e){return function(t,e){if(void 0!==t.style.paddingStart&&t.style.paddingStart>=0&&b(e))return t.style.paddingStart;var o=null;switch(e){case"row":o=t.style.paddingLeft;break;case"row-reverse":o=t.style.paddingRight;break;case"column":o=t.style.paddingTop;break;case"column-reverse":o=t.style.paddingBottom}return null!=o&&o>=0?o:void 0!==t.style.padding&&t.style.padding>=0?t.style.padding:0}(t,e)+S(t,e)}function k(t,e){return function(t,e){if(void 0!==t.style.paddingEnd&&t.style.paddingEnd>=0&&b(e))return t.style.paddingEnd;var o=null;switch(e){case"row":o=t.style.paddingRight;break;case"row-reverse":o=t.style.paddingLeft;break;case"column":o=t.style.paddingBottom;break;case"column-reverse":o=t.style.paddingTop}return null!=o&&o>=0?o:void 0!==t.style.padding&&t.style.padding>=0?t.style.padding:0}(t,e)+W(t,e)}function j(t,e){return S(t,e)+W(t,e)}function B(t,e){return x(t,e)+w(t,e)}function E(t,e){return L(t,e)+k(t,e)}function C(t,e){return e.style.alignSelf?e.style.alignSelf:t.style.alignItems?t.style.alignItems:"stretch"}function T(t,e){if("rtl"===e){if(t===o)return r;if(t===r)return o}return t}function O(t){return t.style.position?t.style.position:"relative"}function _(t){return O(t)===f&&t.style.flex>0}function R(t,e){return t.layout[v[e]]+B(t,e)}function A(t,e){return void 0!==t.style[v[e]]&&t.style[v[e]]>=0}function P(t,e){return void 0!==t.style[e]}function D(t,e){return void 0!==t.style[e]?t.style[e]:0}function H(t,e,o){var r={row:t.style.minWidth,"row-reverse":t.style.minWidth,column:t.style.minHeight,"column-reverse":t.style.minHeight}[e],i={row:t.style.maxWidth,"row-reverse":t.style.maxWidth,column:t.style.maxHeight,"column-reverse":t.style.maxHeight}[e],l=o;return void 0!==i&&i>=0&&l>i&&(l=i),void 0!==r&&r>=0&&l<r&&(l=r),l}function M(t,e){return t>e?t:e}function I(t,e){void 0===t.layout[v[e]]&&A(t,e)&&(t.layout[v[e]]=M(H(t,e,t.style[v[e]]),E(t,e)))}function N(t,e,o){e.layout[p[o]]=t.layout[v[o]]-e.layout[v[o]]-e.layout[g[o]]}function q(t,e){return void 0!==t.style[h[e]]?D(t,h[e]):-D(t,p[e])}function F(W,F,U){var G=function(t,o){var r;return(r=t.style.direction?t.style.direction:e)===e&&(r=void 0===o?"ltr":o),r}(W,U),J=T(function(t){return t.style.flexDirection?t.style.flexDirection:i}(W),G),K=function(t,e){return function(t){return t===i||t===l}(t)?T(o,e):i}(J,G),Q=T(o,G);I(W,J),I(W,K),W.layout.direction=G,W.layout[h[J]]+=x(W,J)+q(W,J),W.layout[p[J]]+=w(W,J)+q(W,J),W.layout[h[K]]+=x(W,K)+q(W,K),W.layout[p[K]]+=w(W,K)+q(W,K);var V=W.children.length,X=E(W,Q);if(function(t){return void 0!==t.style.measure}(W)){var Y=!m(W.layout[v[Q]]),Z=t;Z=A(W,Q)?W.style.width:Y?W.layout[v[Q]]:F-B(W,Q),Z-=X;var $=!A(W,Q)&&!Y,tt=!A(W,i)&&m(W.layout[v[i]]);if($||tt){var et=W.style.measure(Z);$&&(W.layout.width=et.width+X),tt&&(W.layout.height=et.height+E(W,i))}if(0===V)return}var ot,rt,it,lt,nt=function(t){return"wrap"===t.style.flexWrap}(W),at=function(t){return t.style.justifyContent?t.style.justifyContent:"flex-start"}(W),ut=L(W,J),dt=L(W,K),st=E(W,J),yt=E(W,K),ft=!m(W.layout[v[J]]),ct=!m(W.layout[v[K]]),ht=b(J),pt=null,gt=null,vt=t;ft&&(vt=W.layout[v[J]]-st);for(var mt=0,bt=0,xt=0,wt=0,St=0,Wt=0;bt<V;){var Lt,kt=0,jt=0,Bt=0,Et=0,Ct=ft&&at===n||!ft&&at!==a,Tt=Ct?V:mt,Ot=!0,_t=V,Rt=null,At=null,Pt=ut,Dt=0;for(ot=mt;ot<V;++ot){if((it=W.children[ot]).lineIndex=Wt,it.nextAbsoluteChild=null,it.nextFlexChild=null,(Gt=C(W,it))===y&&O(it)===f&&ct&&!A(it,K))it.layout[v[K]]=M(H(it,K,W.layout[v[K]]-yt-B(it,K)),E(it,K));else if(O(it)===c)for(null===pt&&(pt=it),null!==gt&&(gt.nextAbsoluteChild=it),gt=it,rt=0;rt<2;rt++)lt=0!==rt?o:i,!m(W.layout[v[lt]])&&!A(it,lt)&&P(it,h[lt])&&P(it,p[lt])&&(it.layout[v[lt]]=M(H(it,lt,W.layout[v[lt]]-E(W,lt)-B(it,lt)-D(it,h[lt])-D(it,p[lt])),E(it,lt)));var Ht=0;if(ft&&_(it)?(jt++,Bt+=it.style.flex,null===Rt&&(Rt=it),null!==At&&(At.nextFlexChild=it),At=it,Ht=E(it,J)+B(it,J)):(Lt=t,ht||(Lt=A(W,Q)?W.layout[v[Q]]-X:F-B(W,Q)-X),0===xt&&z(it,Lt,G),O(it)===f&&(Et++,Ht=R(it,J))),nt&&ft&&kt+Ht>vt&&ot!==mt){Et--,xt=1;break}Ct&&(O(it)!==f||_(it))&&(Ct=!1,Tt=ot),Ot&&(O(it)!==f||Gt!==y&&Gt!==u||m(it.layout[v[K]]))&&(Ot=!1,_t=ot),Ct&&(it.layout[g[J]]+=Pt,ft&&N(W,it,J),Pt+=R(it,J),Dt=M(Dt,H(it,K,R(it,K)))),Ot&&(it.layout[g[K]]+=wt+dt,ct&&N(W,it,K)),xt=0,kt+=Ht,bt=ot+1}var Mt=0,It=0,Nt=0;if(Nt=ft?vt-kt:M(kt,0)-kt,0!==jt){var qt,Ft,zt=Nt/Bt;for(At=Rt;null!==At;)(qt=zt*At.style.flex+E(At,J))!==(Ft=H(At,J,qt))&&(Nt-=Ft,Bt-=At.style.flex),At=At.nextFlexChild;for((zt=Nt/Bt)<0&&(zt=0),At=Rt;null!==At;)At.layout[v[J]]=H(At,J,zt*At.style.flex+E(At,J)),Lt=t,A(W,Q)?Lt=W.layout[v[Q]]-X:ht||(Lt=F-B(W,Q)-X),z(At,Lt,G),it=At,At=At.nextFlexChild,it.nextFlexChild=null}else at!==n&&(at===a?Mt=Nt/2:"flex-end"===at?Mt=Nt:"space-between"===at?(Nt=M(Nt,0),It=jt+Et-1!=0?Nt/(jt+Et-1):0):"space-around"===at&&(Mt=(It=Nt/(jt+Et))/2));for(Pt+=Mt,ot=Tt;ot<bt;++ot)O(it=W.children[ot])===c&&P(it,h[J])?it.layout[g[J]]=D(it,h[J])+S(W,J)+x(it,J):(it.layout[g[J]]+=Pt,ft&&N(W,it,J),O(it)===f&&(Pt+=It+R(it,J),Dt=M(Dt,H(it,K,R(it,K)))));var Ut=W.layout[v[K]];for(ct||(Ut=M(H(W,K,Dt+yt),yt)),ot=_t;ot<bt;++ot)if(O(it=W.children[ot])===c&&P(it,h[K]))it.layout[g[K]]=D(it,h[K])+S(W,K)+x(it,K);else{var Gt,Jt=dt;if(O(it)===f)if((Gt=C(W,it))===y)m(it.layout[v[K]])&&(it.layout[v[K]]=M(H(it,K,Ut-yt-B(it,K)),E(it,K)));else if(Gt!==u){var Kt=Ut-yt-R(it,K);Jt+=Gt===d?Kt/2:Kt}it.layout[g[K]]+=wt+Jt,ct&&N(W,it,K)}wt+=Dt,St=M(St,Pt),Wt+=1,mt=bt}if(Wt>1&&ct){var Qt=W.layout[v[K]]-yt,Vt=Qt-wt,Xt=0,Yt=dt,Zt=function(t){return t.style.alignContent?t.style.alignContent:"flex-start"}(W);Zt===s?Yt+=Vt:Zt===d?Yt+=Vt/2:Zt===y&&Qt>wt&&(Xt=Vt/Wt);var $t=0;for(ot=0;ot<Wt;++ot){var te=$t,ee=0;for(rt=te;rt<V;++rt)if(O(it=W.children[rt])===f){if(it.lineIndex!==ot)break;m(it.layout[v[K]])||(ee=M(ee,it.layout[v[K]]+B(it,K)))}for($t=rt,ee+=Xt,rt=te;rt<$t;++rt)if(O(it=W.children[rt])===f){var oe=C(W,it);if(oe===u)it.layout[g[K]]=Yt+x(it,K);else if(oe===s)it.layout[g[K]]=Yt+ee-w(it,K)-it.layout[v[K]];else if(oe===d){var re=it.layout[v[K]];it.layout[g[K]]=Yt+(ee-re)/2}else oe===y&&(it.layout[g[K]]=Yt+x(it,K))}Yt+=ee}}var ie=!1,le=!1;if(ft||(W.layout[v[J]]=M(H(W,J,St+k(W,J)),st),J!==r&&J!==l||(ie=!0)),ct||(W.layout[v[K]]=M(H(W,K,wt+yt),yt),K!==r&&K!==l||(le=!0)),ie||le)for(ot=0;ot<V;++ot)it=W.children[ot],ie&&N(W,it,J),le&&N(W,it,K);for(gt=pt;null!==gt;){for(rt=0;rt<2;rt++)lt=0!==rt?o:i,!m(W.layout[v[lt]])&&!A(gt,lt)&&P(gt,h[lt])&&P(gt,p[lt])&&(gt.layout[v[lt]]=M(H(gt,lt,W.layout[v[lt]]-j(W,lt)-B(gt,lt)-D(gt,h[lt])-D(gt,p[lt])),E(gt,lt))),P(gt,p[lt])&&!P(gt,h[lt])&&(gt.layout[h[lt]]=W.layout[v[lt]]-gt.layout[v[lt]]-D(gt,p[lt]));it=gt,gt=gt.nextAbsoluteChild,it.nextAbsoluteChild=null}}function z(t,e,o){t.shouldUpdate=!0;var r=t.style.direction||"ltr";!t.isDirty&&t.lastLayout&&t.lastLayout.requestedHeight===t.layout.height&&t.lastLayout.requestedWidth===t.layout.width&&t.lastLayout.parentMaxWidth===e&&t.lastLayout.direction===r?(t.layout.width=t.lastLayout.width,t.layout.height=t.lastLayout.height,t.layout.top=t.lastLayout.top,t.layout.left=t.lastLayout.left):(t.lastLayout||(t.lastLayout={}),t.lastLayout.requestedWidth=t.layout.width,t.lastLayout.requestedHeight=t.layout.height,t.lastLayout.parentMaxWidth=e,t.lastLayout.direction=r,t.children.forEach((function(t){t.layout.width=void 0,t.layout.height=void 0,t.layout.top=0,t.layout.left=0})),F(t,e,o),t.lastLayout.width=t.layout.width,t.lastLayout.height=t.layout.height,t.lastLayout.top=t.layout.top,t.lastLayout.left=t.layout.left)}return{layoutNodeImpl:F,computeLayout:z,fillNodes:function t(e){return e.layout&&!e.isDirty||(e.layout={width:void 0,height:void 0,top:0,left:0,right:0,bottom:0}),e.style||(e.style={}),e.children||(e.children=[]),e.children.forEach(t),e}}}();e.default=function(t){r.fillNodes(t),r.computeLayout(t)}},function(t,e,o){Object.defineProperty(e,"__esModule",{value:!0}),e.textStyles=["color","fontSize","textAlign","fontWeight","lineHeight","lineBreak"],e.scalableStyles=["left","top","right","bottom","width","height","margin","marginLeft","marginRight","marginTop","marginBottom","padding","paddingLeft","paddingRight","paddingTop","paddingBottom","borderWidth","borderLeftWidth","borderRightWidth","borderTopWidth","borderBottomWidth"],e.layoutAffectedStyles=["margin","marginTop","marginBottom","marginLeft","marginRight","padding","paddingTop","paddingBottom","paddingLeft","paddingRight","width","height"],e.getDefaultStyle=function(){return{left:void 0,top:void 0,right:void 0,bottom:void 0,width:void 0,height:void 0,maxWidth:void 0,maxHeight:void 0,minWidth:void 0,minHeight:void 0,margin:void 0,marginLeft:void 0,marginRight:void 0,marginTop:void 0,marginBottom:void 0,padding:void 0,paddingLeft:void 0,paddingRight:void 0,paddingTop:void 0,paddingBottom:void 0,borderWidth:void 0,flexDirection:void 0,justifyContent:void 0,alignItems:void 0,alignSelf:void 0,flex:void 0,flexWrap:void 0,position:void 0,hidden:!1,scale:1}}}]).default})); 
 			}); 
		define("packages/dish/npm/pike-message-mini/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../../../../@babel/runtime/helpers/Objectvalues");var t=require("../../../../@babel/runtime/helpers/typeof");"function"!=typeof Promise.prototype.finally&&(Promise.prototype.finally=function(t){var e=this;return this.then((function(n){return e.constructor.resolve(t()).then((function(){return n}))})).catch((function(n){return e.constructor.resolve(t()).then((function(){throw n}))}))});var e="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:{};function n(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function r(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),n.push.apply(n,r)}return n}function o(t){for(var e=1;e<arguments.length;e++){var o=null!=arguments[e]?arguments[e]:{};e%2?r(Object(o),!0).forEach((function(e){n(t,e,o[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(o)):r(Object(o)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(o,e))}))}return t}function i(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}function a(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}function s(t,e,n){return e&&a(t.prototype,e),n&&a(t,n),Object.defineProperty(t,"prototype",{writable:!1}),t}function c(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function u(t){return(u=Object.setPrototypeOf?Object.getPrototypeOf:function(t){return t.__proto__||Object.getPrototypeOf(t)})(t)}function f(t,e){for(;!Object.prototype.hasOwnProperty.call(t,e)&&null!==(t=u(t)););return t}function l(){return(l="undefined"!=typeof Reflect&&Reflect.get?Reflect.get:function(t,e,n){var r=f(t,e);if(r){var o=Object.getOwnPropertyDescriptor(r,e);return o.get?o.get.call(arguments.length<3?t:n):o.value}}).apply(this,arguments)}function h(t,e){return(h=Object.setPrototypeOf||function(t,e){return t.__proto__=e,t})(t,e)}function p(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function");t.prototype=Object.create(e&&e.prototype,{constructor:{value:t,writable:!0,configurable:!0}}),Object.defineProperty(t,"prototype",{writable:!1}),e&&h(t,e)}function d(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){}))),!0}catch(t){return!1}}function y(e){return(y="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}function v(t,e){if(e&&("object"===y(e)||"function"==typeof e))return e;if(void 0!==e)throw new TypeError("Derived constructors may only return object or undefined");return c(t)}function g(t){var e=d();return function(){var n,r=u(t);if(e){var o=u(this).constructor;n=Reflect.construct(r,arguments,o)}else n=r.apply(this,arguments);return v(this,n)}}function m(t,e){(null==e||e>t.length)&&(e=t.length);for(var n=0,r=new Array(e);n<e;n++)r[n]=t[n];return r}function k(t,e){if(t){if("string"==typeof t)return m(t,e);var n=Object.prototype.toString.call(t).slice(8,-1);return"Object"===n&&t.constructor&&(n=t.constructor.name),"Map"===n||"Set"===n?Array.from(t):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?m(t,e):void 0}}function w(t,e){return function(t){if(Array.isArray(t))return t}(t)||function(t,e){var n=null==t?null:"undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(null!=n){var r,o,i=[],a=!0,s=!1;try{for(n=n.call(t);!(a=(r=n.next()).done)&&(i.push(r.value),!e||i.length!==e);a=!0);}catch(t){s=!0,o=t}finally{try{a||null==n.return||n.return()}finally{if(s)throw o}}return i}}(t,e)||k(t,e)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}"function"!=typeof Object.values&&(Object.values=function(t){return void 0===t||null==t?[]:Object.keys(t).map((function(e){return t[e]}))}),function(t){t.console||(t.console={});for(var e,n,r=t.console,o=function(){},i=["memory"],a="assert,clear,count,debug,dir,dirxml,error,exception,group,groupCollapsed,groupEnd,info,log,markTimeline,profile,profiles,profileEnd,show,table,time,timeEnd,timeline,timelineEnd,timeStamp,trace,warn".split(",");e=i.pop();)r[e]||(r[e]={});for(;n=a.pop();)r[n]||(r[n]=o)}("undefined"==typeof window?e:window);var b="undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self?self:{};function S(t){var e={exports:{}};return t(e,e.exports),e.exports}var E="object"==y(b)&&b&&b.Object===Object&&b,x="object"==("undefined"==typeof self?"undefined":y(self))&&self&&self.Object===Object&&self,O=(E||x||Function("return this")()).Symbol,P=Object.prototype,A=P.hasOwnProperty,T=P.toString,C=O?O.toStringTag:void 0,R=Object.prototype.toString,_=O?O.toStringTag:void 0,I=function(t){return null==t?void 0===t?"[object Undefined]":"[object Null]":_&&_ in Object(t)?function(t){var e=A.call(t,C),n=t[C];try{t[C]=void 0;var r=!0}catch(t){}var o=T.call(t);return r&&(e?t[C]=n:delete t[C]),o}(t):function(t){return R.call(t)}(t)},N=function(t){if(!function(t){var e=y(t);return null!=t&&("object"==e||"function"==e)}(t))return!1;var e=I(t);return"[object Function]"==e||"[object GeneratorFunction]"==e||"[object AsyncFunction]"==e||"[object Proxy]"==e},L=function(t){return null!=t&&"object"==y(t)},M=function(t){return"number"==typeof t||L(t)&&"[object Number]"==I(t)},j=function(t){return void 0===t};function D(){return"undefined"!=typeof document&&!!document.scripts}for(var B=D()?document:{cookie:""},q="Intel Mac OS X 10_14_5",U="AppleWebKit/534.36 (KHTML, like Gecko) NodeJS/v4.1.0 Chrome/76.0.3809.132 Safari/534.36",z=D()?navigator:{appCodeName:"Mozilla",appName:"Netscape",appVersion:"5.0 (Macintosh; "+q+") "+U,cookieEnabled:!1,mimeTypes:[],onLine:!0,platform:"MacIntel",plugins:[],product:"MPike",productSub:"20030107",userAgent:"Mozilla/5.0 (Macintosh; "+q+") "+U,vendor:"Joyent",vendorSub:"",connection:{}},F=D()?location:{href:"",search:"",protocol:"https:"},V=D()?window:{document:B,navigator:z,location:F,self:V,console:console,setTimeout:setTimeout,clearTimeout:clearTimeout,setInterval:setInterval,clearInterval:clearInterval},J=Array.isArray,G=function(t){return"string"==typeof t||!J(t)&&L(t)&&"[object String]"==I(t)},W=function(t,e){return function(n){return t(e(n))}}(Object.getPrototypeOf,Object),K=Function.prototype,H=Object.prototype,X=K.toString,Y=H.hasOwnProperty,Q=X.call(Object),$=function(t){if(!L(t)||"[object Object]"!=I(t))return!1;var e=W(t);if(null===e)return!0;var n=Y.call(e,"constructor")&&e.constructor;return"function"==typeof n&&n instanceof n&&X.call(n)==Q},Z=function(t){return!0===t||!1===t||L(t)&&"[object Boolean]"==I(t)},et=[],nt=[],rt="undefined"!=typeof Uint8Array?Uint8Array:Array,ot="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",it=0,at=ot.length;it<at;++it)et[it]=ot[it],nt[ot.charCodeAt(it)]=it;function st(t){var e=t.length;if(e%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var n=t.indexOf("=");return-1===n&&(n=e),[n,n===e?0:4-n%4]}function ct(t,e,n){for(var r,o,i=[],a=e;a<n;a+=3)r=(t[a]<<16&16711680)+(t[a+1]<<8&65280)+(255&t[a+2]),i.push(et[(o=r)>>18&63]+et[o>>12&63]+et[o>>6&63]+et[63&o]);return i.join("")}nt["-".charCodeAt(0)]=62,nt["_".charCodeAt(0)]=63;var ut=function(t){var e,n,r=st(t),o=r[0],i=r[1],a=new rt(function(t,e,n){return 3*(e+n)/4-n}(0,o,i)),s=0,c=i>0?o-4:o;for(n=0;n<c;n+=4)e=nt[t.charCodeAt(n)]<<18|nt[t.charCodeAt(n+1)]<<12|nt[t.charCodeAt(n+2)]<<6|nt[t.charCodeAt(n+3)],a[s++]=e>>16&255,a[s++]=e>>8&255,a[s++]=255&e;return 2===i&&(e=nt[t.charCodeAt(n)]<<2|nt[t.charCodeAt(n+1)]>>4,a[s++]=255&e),1===i&&(e=nt[t.charCodeAt(n)]<<10|nt[t.charCodeAt(n+1)]<<4|nt[t.charCodeAt(n+2)]>>2,a[s++]=e>>8&255,a[s++]=255&e),a},ft=function(t){for(var e,n=t.length,r=n%3,o=[],i=16383,a=0,s=n-r;a<s;a+=i)o.push(ct(t,a,a+i>s?s:a+i));return 1===r?(e=t[n-1],o.push(et[e>>2]+et[e<<4&63]+"==")):2===r&&(e=(t[n-2]<<8)+t[n-1],o.push(et[e>>10]+et[e>>4&63]+et[e<<2&63]+"=")),o.join("")};function lt(t,e){var n="undefined"!=typeof Symbol&&t[Symbol.iterator]||t["@@iterator"];if(!n){if(Array.isArray(t)||(n=k(t))||e&&t&&"number"==typeof t.length){n&&(t=n);var r=0,o=function(){};return{s:o,n:function(){return r>=t.length?{done:!0}:{done:!1,value:t[r++]}},e:function(t){throw t},f:o}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var i,a=!0,s=!1;return{s:function(){n=n.call(t)},n:function(){var t=n.next();return a=t.done,t},e:function(t){s=!0,i=t},f:function(){try{a||null==n.return||n.return()}finally{if(s)throw i}}}}var ht=function(){function t(){i(this,t),n(this,"head",null)}return s(t,[{key:"insert",value:function(t){var e=this.head;t.next=e,t.prev=null,null!==e&&(e.prev=t),this.head=t}},{key:"append",value:function(t){if(t.next=null,null===this.head)t.prev=null,this.head=t;else{for(var e=this.head;e.next;)e=e.next;e.next=t,t.prev=e}}},{key:"deleteNode",value:function(t){var e=this.head;e&&t&&(e===t&&(this.head=t.next),t.next&&(t.next.prev=t.prev),t.prev&&(t.prev.next=t.next))}},{key:"deleteNodeBy",value:function(t){var e=this.find(t);return!!e&&(this.deleteNode(e),!0)}},{key:"find",value:function(t){var e=null;return this.forEach((function(n){if(!0===t(n))return e=n,!1})),e}},{key:"forEach",value:function(t){var e=this.head;if(e&&N(t))for(var n=e;n&&!1!==t(n);)n=n.next}},{key:"size",value:function(){var t=0;return this.forEach((function(){return t++})),t}},{key:"clear",value:function(){for(var t=this.head;t;)this.deleteNode(t),t=t.next;this.head=null}}]),t}(),pt=function(){function t(e,r){i(this,t),n(this,"accessOrder",!1),n(this,"maxSize",Number.MAX_VALUE),n(this,"linkedList",new ht),n(this,"map",new Map),this.accessOrder=!!e,M(r)&&(this.maxSize=Math.abs(r))}return s(t,[{key:"has",value:function(t){return this.map.has(t)}},{key:"set",value:function(t,e){var n=this.map,r=this.linkedList,o=this.has(t),i={key:t,value:e};n.set(t,i),o||(r.append(i),this.afterNodeInsertion())}},{key:"get",value:function(t){var e=this.map;this.linkedList;var n=this.accessOrder,r=e.get(t);return r?(n&&this.afterNodeAccess(r),r.value):null}},{key:"delete",value:function(t){var e=this.map,n=this.linkedList,r=e.get(t);return!!r&&(e.delete(t),n.deleteNode(r),this.afterNodeRemoval(r),!0)}},{key:"afterNodeRemoval",value:function(t){}},{key:"afterNodeInsertion",value:function(){var t=this.map,e=this.linkedList,n=e.head;n&&this.removeEldestEntry(n)&&(t.delete(n.key),e.deleteNode(n))}},{key:"afterNodeAccess",value:function(t){this.map;var e=this.linkedList,n=e.find((function(e){return e.key===t.key}));n&&(e.deleteNode(n),e.append(n))}},{key:"removeEldestEntry",value:function(t){var e=this.maxSize,n=this.map;return this.linkedList,n.size>e}}]),t}(),dt=function(t){p(r,ht);var e=g(r);function r(){var t;i(this,r);for(var o=arguments.length,a=new Array(o),s=0;s<o;s++)a[s]=arguments[s];return n(c(t=e.call.apply(e,[this].concat(a))),"head",null),n(c(t),"cursor",null),t}return s(r,[{key:"insert",value:function(t){throw new Error("CursorLinkedList does not support insert method.")}},{key:"append",value:function(t){l(u(r.prototype),"append",this).call(this,t),this.takeSnapshort()}},{key:"deleteNode",value:function(t){var e=this.head,n=this.cursor;e&&t&&(n===t&&(this.cursor=t.prev),l(u(r.prototype),"deleteNode",this).call(this,t),this.takeSnapshort())}},{key:"clear",value:function(){l(u(r.prototype),"clear",this).call(this),this.reset()}},{key:"reset",value:function(){this.cursor=null,this.takeSnapshort()}},{key:"forward",value:function(){var t=this.cursor,e=this.head;if(e){if(!t)return this.cursor=e,void this.takeSnapshort();t.next&&(this.cursor=t.next),this.takeSnapshort()}}},{key:"isNextCursor",value:function(t){var e=this.cursor,n=this.head;return!!n&&(e?t===e.next:t===n)}},{key:"getNext",value:function(){var t=this.cursor,e=this.head;return t?t.next:e}},{key:"getCurrent",value:function(){return this.cursor}},{key:"takeSnapshort",value:function(){}}]),r}(),yt=function(t){return j(t)||function(t){return null===t}(t)},vt=function(t){p(r,dt);var e=g(r);function r(t,o){var a;return i(this,r),n(c(a=e.call(this,o)),"winSize",3),n(c(a),"listeners",[]),n(c(a),"changeListeners",[]),n(c(a),"triggerNode",null),a.winSize=t,a}return s(r,[{key:"isBlock",value:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];var r=e[0],o=this.head,i=this.cursor,a=this.winSize,s=r||(i?i.next:o),c=this.getSteps(s);return c>=a}},{key:"getBehindNodes",value:function(){var t=[],e=this.head,n=this.cursor;if(!e||!n)return t;for(var r=e;r!==n;)t.push(r),r=r.next;return t.push(r),t}},{key:"forward",value:function(){this.isBlock()||(l(u(r.prototype),"forward",this).call(this),this.trigger())}},{key:"append",value:function(t){l(u(r.prototype),"append",this).call(this,t),this.trigger()}},{key:"deleteNode",value:function(t){l(u(r.prototype),"deleteNode",this).call(this,t),this.trigger()}},{key:"trigger",value:function(){var t=this.listeners,e=this.changeListeners,n=this.head,r=this.winSize,o=this.triggerNode,i=this.getNext();!n||!i||o===i&&this.isBlock()||this.getSteps(i)<=r&&(t.forEach((function(t){t&&t()})),this.triggerNode=i),e.forEach((function(t){t&&t()}))}},{key:"addListener",value:function(t){this.listeners.push(t)}},{key:"addChangeListeners",value:function(t){this.changeListeners.push(t)}},{key:"isBehind",value:function(t){var e=this.head,n=this.cursor;if(!e||!n)return!1;for(var r=e;r!==n;){if(r===t)return!0;r=r.next}return r===t}},{key:"getSteps",value:function(t){var e=this.head;if(!e||!t)return 0;for(var n=0,r=e;r!==t;)n++,r=r.next;return n}}]),r}(),gt=function(){function t(){i(this,t)}return s(t,null,[{key:"isSecure",value:function(t){return yt(t)&&(t=F.protocol),/^(ws|http)s:$/.test(t)}},{key:"parseUrl",value:function(t){var e={source:t};if(G(t))try{var n=w(/^(?:([A-Za-z]+:))?(\/{2})?([0-9.\-A-Za-z]*(?::\d+)?)(?:\/([^?#]*))?(?:\?([^#]*))?(?:#(.*))?$/.exec(t),7),r=n[0],o=n[1],i=n[2],a=n[3],s=n[4],c=n[5],u=n[6],f=w(a.split(":"),2),l=f[0],h=f[1];e={source:t,href:r,protocol:o,slash:i,host:a,query:c,origin:"".concat(o||"").concat(i||"").concat(a||""),hostname:l,port:h,pathname:"/".concat(s||""),search:"?".concat(c||""),hash:"#".concat(u||"")}}catch(t){}return e}}]),t}();function kt(t,e,n,r,i){if($(t)||(t={}),$(t[e])||(t[e]={}),j(r))return delete t[e][n],Object.keys(t[e]).length<=0&&delete t[e],t;var a={};return M(i)&&(a.expires=i),t[e][n]=o({value:r},a),t}function wt(t,e){return G(t)?0===t.indexOf(e)?t:"".concat(e).concat(t.toUpperCase()):null}var bt=function(){function t(e,n,r){i(this,t),this.bizId=e,this.env=n,this.prefix=r||"$PIKE_"}return s(t,[{key:"validate",value:function(t,e,n){var r=this.env,o=this.bizId;return function(t){if($(t)){var e=t.expires;if(M(e)&&Date.now()>e)return!0}return!1}(e=(e=function(t){try{G(t)&&(t=JSON.parse(t))}catch(t){}return t}(e))&&e[o]&&e[o][r])?(this.remove(t,n),null):e?e.value:null}},{key:"query",value:function(t,e){var n=this;this.env;var r=this.bizId;if(!r||!this.isSupportStorage())return e?Promise.resolve(null):null;var o=wt(t,this.prefix);return yt(o)?e?Promise.resolve(null):null:e?this.queryAsync(o).then((function(o){return n.validate(t,o,r,e)})):this.validate(t,this.querySync(o),r,e)}},{key:"remove",value:function(t,e){this.update(t,void 0,e)}},{key:"clear",value:function(t,e){var n=this,r=t.map((function(t){return n.remove(t,e)}));return!e||Promise.all(r).then((function(){return!0}))}},{key:"update",value:function(t,e,n,r){var o=this,i=this.env,a=this.bizId;if(!a||!i||!this.isSupportStorage())return n?Promise.resolve(null):null;var s=wt(t,this.prefix);return yt(s)?n?Promise.resolve(null):null:(Z(r)&&r?r=Date.now()+864e5:M(r)&&(r=Date.now()+r),n?new Promise((function(t,n){o.queryAsync(s).then((function(c){o.updateAsync(s,kt(c,a,i,e,r)).then((function(e){return t(e)})).catch((function(t){return n(t)}))})).catch((function(t){return n(t)}))})):this.updateSync(s,kt(this.querySync(s),a,i,e,r)))}},{key:"isSupportStorage",value:function(){return!0}},{key:"querySync",value:function(t){}},{key:"updateSync",value:function(t,e){}},{key:"queryAsync",value:function(t){return Promise.resolve(this.querySync(t))}},{key:"updateAsync",value:function(t,e){return Promise.resolve(this.updateSync(t,e))}}]),t}(),St=function(t){p(r,bt);var e=g(r);function r(){var t;i(this,r);for(var o=arguments.length,a=new Array(o),s=0;s<o;s++)a[s]=arguments[s];return n(c(t=e.call.apply(e,[this].concat(a))),"data",{}),t}return s(r,[{key:"isSupportStorage",value:function(){return!0}},{key:"querySync",value:function(t){return this.data[t]}},{key:"updateSync",value:function(t,e){return this.data[t]=e,e}}]),r}(),Et=function(t){return Array.isArray(t)},xt=function(){function t(){i(this,t)}return s(t,null,[{key:"encode",value:function(t){return ft(t)}},{key:"decode",value:function(t){return ut(t)}}]),t}();function Ot(t){return function(t){for(var e="",n=0;n<4*t.length;n+=3)for(var r=(t[n>>2]>>n%4*8&255)<<16|(t[n+1>>2]>>(n+1)%4*8&255)<<8|t[n+2>>2]>>(n+2)%4*8&255,o=0;o<4;o++)8*n+6*o>32*t.length?e+="=":e+="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charAt(r>>6*(3-o)&63);return e}(function(t,e){t[e>>5]|=128<<e%32,t[14+(e+64>>>9<<4)]=e;for(var n=1732584193,r=-271733879,o=-1732584194,i=271733878,a=0;a<t.length;a+=16){var s=n,c=r,u=o,f=i;n=At(n,r,o,i,t[a+0],7,-680876936),i=At(i,n,r,o,t[a+1],12,-389564586),o=At(o,i,n,r,t[a+2],17,606105819),r=At(r,o,i,n,t[a+3],22,-1044525330),n=At(n,r,o,i,t[a+4],7,-176418897),i=At(i,n,r,o,t[a+5],12,1200080426),o=At(o,i,n,r,t[a+6],17,-1473231341),r=At(r,o,i,n,t[a+7],22,-45705983),n=At(n,r,o,i,t[a+8],7,1770035416),i=At(i,n,r,o,t[a+9],12,-1958414417),o=At(o,i,n,r,t[a+10],17,-42063),r=At(r,o,i,n,t[a+11],22,-1990404162),n=At(n,r,o,i,t[a+12],7,1804603682),i=At(i,n,r,o,t[a+13],12,-40341101),o=At(o,i,n,r,t[a+14],17,-1502002290),n=Tt(n,r=At(r,o,i,n,t[a+15],22,1236535329),o,i,t[a+1],5,-165796510),i=Tt(i,n,r,o,t[a+6],9,-1069501632),o=Tt(o,i,n,r,t[a+11],14,643717713),r=Tt(r,o,i,n,t[a+0],20,-373897302),n=Tt(n,r,o,i,t[a+5],5,-701558691),i=Tt(i,n,r,o,t[a+10],9,38016083),o=Tt(o,i,n,r,t[a+15],14,-660478335),r=Tt(r,o,i,n,t[a+4],20,-405537848),n=Tt(n,r,o,i,t[a+9],5,568446438),i=Tt(i,n,r,o,t[a+14],9,-1019803690),o=Tt(o,i,n,r,t[a+3],14,-187363961),r=Tt(r,o,i,n,t[a+8],20,1163531501),n=Tt(n,r,o,i,t[a+13],5,-1444681467),i=Tt(i,n,r,o,t[a+2],9,-51403784),o=Tt(o,i,n,r,t[a+7],14,1735328473),n=Ct(n,r=Tt(r,o,i,n,t[a+12],20,-1926607734),o,i,t[a+5],4,-378558),i=Ct(i,n,r,o,t[a+8],11,-2022574463),o=Ct(o,i,n,r,t[a+11],16,1839030562),r=Ct(r,o,i,n,t[a+14],23,-35309556),n=Ct(n,r,o,i,t[a+1],4,-1530992060),i=Ct(i,n,r,o,t[a+4],11,1272893353),o=Ct(o,i,n,r,t[a+7],16,-155497632),r=Ct(r,o,i,n,t[a+10],23,-1094730640),n=Ct(n,r,o,i,t[a+13],4,681279174),i=Ct(i,n,r,o,t[a+0],11,-358537222),o=Ct(o,i,n,r,t[a+3],16,-722521979),r=Ct(r,o,i,n,t[a+6],23,76029189),n=Ct(n,r,o,i,t[a+9],4,-640364487),i=Ct(i,n,r,o,t[a+12],11,-421815835),o=Ct(o,i,n,r,t[a+15],16,530742520),n=Rt(n,r=Ct(r,o,i,n,t[a+2],23,-995338651),o,i,t[a+0],6,-198630844),i=Rt(i,n,r,o,t[a+7],10,1126891415),o=Rt(o,i,n,r,t[a+14],15,-1416354905),r=Rt(r,o,i,n,t[a+5],21,-57434055),n=Rt(n,r,o,i,t[a+12],6,1700485571),i=Rt(i,n,r,o,t[a+3],10,-1894986606),o=Rt(o,i,n,r,t[a+10],15,-1051523),r=Rt(r,o,i,n,t[a+1],21,-2054922799),n=Rt(n,r,o,i,t[a+8],6,1873313359),i=Rt(i,n,r,o,t[a+15],10,-30611744),o=Rt(o,i,n,r,t[a+6],15,-1560198380),r=Rt(r,o,i,n,t[a+13],21,1309151649),n=Rt(n,r,o,i,t[a+4],6,-145523070),i=Rt(i,n,r,o,t[a+11],10,-1120210379),o=Rt(o,i,n,r,t[a+2],15,718787259),r=Rt(r,o,i,n,t[a+9],21,-343485551),n=_t(n,s),r=_t(r,c),o=_t(o,u),i=_t(i,f)}return Array(n,r,o,i)}(function(t){for(var e=Array(),n=0;n<8*t.length;n+=8)e[n>>5]|=(255&t.charCodeAt(n/8))<<n%32;return e}(t),8*t.length))}function Pt(t,e,n,r,o,i){return _t((a=_t(_t(e,t),_t(r,i)))<<(s=o)|a>>>32-s,n);var a,s}function At(t,e,n,r,o,i,a){return Pt(e&n|~e&r,t,e,o,i,a)}function Tt(t,e,n,r,o,i,a){return Pt(e&r|n&~r,t,e,o,i,a)}function Ct(t,e,n,r,o,i,a){return Pt(e^n^r,t,e,o,i,a)}function Rt(t,e,n,r,o,i,a){return Pt(n^(e|~r),t,e,o,i,a)}function _t(t,e){var n=(65535&t)+(65535&e);return(t>>16)+(e>>16)+(n>>16)<<16|65535&n}var It=null,Nt=function(){function t(){i(this,t),n(this,"data",{}),this.sequence=0,this.lastTime=0,this.beginTime=1514736e6,this.mask=[170,251,252,253],this.lastToken="",this.lastTokenBytes=[]}return s(t,[{key:"seed",get:function(){return this.data.seed||"".concat(Date.now()).concat(Math.random())},set:function(t){void 0!==t&&(this.data.seed=t)}},{key:"generate",value:function(){var t=Date.now();this.lastTime==t?this.sequence++:this.sequence=0,this.lastTime=t,t-=this.beginTime;var e=new Array(6);return e[0]|=t/4294967296&127,e[1]|=t>>24&255,e[2]|=t>>16&255,e[3]|=t>>8&255,e[4]|=255&t,e[5]|=255&this.sequence,xt.encode(e)}},{key:"makeGlobalUnique",value:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.seed;if(!e)return t;if(e!=this.lastToken){this.lastTokenBytes=xt.decode(e.substring(0,16));for(var n=0;n<12;n++)this.lastTokenBytes[n]^=255&this.mask[n%4];this.lastToken=e}return xt.encode(this.lastTokenBytes)+t}},{key:"getShorthand",value:function(t){return t?t.substring(16):t}},{key:"getGlobal",value:function(t,e){if(e){for(var n=xt.decode(e.substring(0,16)),r=0;r<12;r++)n[r]^=255&this.mask[r%4];return xt.encode(n)+t}return t}}],[{key:"getInstance",value:function(){return It||(It=new t),It}}]),t}(),Lt="5d6db287-84b8-46a7-9bcf-14242de3c139",Mt=null,jt=function(){function t(e,r){i(this,t),n(this,"options",{}),this.options={identity:e,desc:r}}return s(t,[{key:"identity",get:function(){return this.options.identity},set:function(t){void 0!==t&&(this.options.identity=t)}},{key:"desc",get:function(){return this.options.desc},set:function(t){void 0!==t&&(this.options.desc=t)}},{key:"generate",value:function(t){for(var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.identity,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:this.descrandom,r="",o=arguments.length,i=new Array(o>3?o-3:0),a=3;a<o;a++)i[a-3]=arguments[a];var s,c=[String(e),n,t].concat(i),u=lt(c);try{for(u.s();!(s=u.n()).done;){var f=s.value;f&&(r+=f)}}catch(t){u.e(t)}finally{u.f()}if(!t)throw new Error("random should be not null.");return Ot(r+Lt)}}],[{key:"getInstance",value:function(){return Mt||(Mt=new t),Mt}}]),t}();function Dt(t){if(t)return function(t){for(var e in Dt.prototype)t[e]=Dt.prototype[e];return t}(t)}Dt.prototype.on=Dt.prototype.addEventListener=function(t,e){return this._callbacks=this._callbacks||{},(this._callbacks["$"+t]=this._callbacks["$"+t]||[]).push(e),this},Dt.prototype.once=function(t,e){function n(){this.off(t,n),e.apply(this,arguments)}return n.fn=e,this.on(t,n),this},Dt.prototype.off=Dt.prototype.removeListener=Dt.prototype.removeAllListeners=Dt.prototype.removeEventListener=function(t,e){if(this._callbacks=this._callbacks||{},0==arguments.length)return this._callbacks={},this;var n,r=this._callbacks["$"+t];if(!r)return this;if(1==arguments.length)return delete this._callbacks["$"+t],this;for(var o=0;o<r.length;o++)if((n=r[o])===e||n.fn===e){r.splice(o,1);break}return 0===r.length&&delete this._callbacks["$"+t],this},Dt.prototype.emit=function(t){this._callbacks=this._callbacks||{};for(var e=new Array(arguments.length-1),n=this._callbacks["$"+t],r=1;r<arguments.length;r++)e[r-1]=arguments[r];if(n){r=0;for(var o=(n=n.slice(0)).length;r<o;++r)n[r].apply(this,e)}return this},Dt.prototype.listeners=function(t){return this._callbacks=this._callbacks||{},this._callbacks["$"+t]||[]},Dt.prototype.hasListeners=function(t){return!!this.listeners(t).length};var Bt=new(function(t){p(n,Dt);var e=g(n);function n(){return i(this,n),e.apply(this,arguments)}return s(n)}());function qt(){return(qt=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t}).apply(this,arguments)}function Ut(t,e,n){return(Ut=d()?Reflect.construct:function(t,e,n){var r=[null];r.push.apply(r,e);var o=new(Function.bind.apply(t,r));return n&&h(o,n.prototype),o}).apply(null,arguments)}function zt(t){var e="function"==typeof Map?new Map:void 0;return(zt=function(t){if(null===t||(n=t,-1===Function.toString.call(n).indexOf("[native code]")))return t;var n;if("function"!=typeof t)throw new TypeError("Super expression must either be null or a function");if(void 0!==e){if(e.has(t))return e.get(t);e.set(t,r)}function r(){return Ut(t,arguments,u(this).constructor)}return r.prototype=Object.create(t.prototype,{constructor:{value:r,enumerable:!1,writable:!0,configurable:!0}}),h(r,t)})(t)}function Ft(t,e){if(null==t)return{};var n,r,o=function(t,e){if(null==t)return{};var n,r,o={},i=Object.keys(t);for(r=0;r<i.length;r++)n=i[r],e.indexOf(n)>=0||(o[n]=t[n]);return o}(t,e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);for(r=0;r<i.length;r++)n=i[r],e.indexOf(n)>=0||Object.prototype.propertyIsEnumerable.call(t,n)&&(o[n]=t[n])}return o}function Vt(t){return function(t){if(Array.isArray(t))return m(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||k(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}var Jt=Gt;function Gt(t){t=t||{},this.ms=t.min||100,this.max=t.max||1e4,this.factor=t.factor||2,this.jitter=t.jitter>0&&t.jitter<=1?t.jitter:0,this.attempts=0}Gt.prototype.duration=function(){var t=this.ms*Math.pow(this.factor,this.attempts++);if(this.jitter){var e=Math.random(),n=Math.floor(e*this.jitter*t);t=0==(1&Math.floor(10*e))?t-n:t+n}return 0|Math.min(t,this.max)},Gt.prototype.reset=function(){this.attempts=0},Gt.prototype.setMin=function(t){this.ms=t},Gt.prototype.setMax=function(t){this.max=t},Gt.prototype.setJitter=function(t){this.jitter=t};var Wt="initial",Kt="start",Ht="pending",Xt="routing",Yt="connecting",Qt="routerFailed",$t="connectFailed",Zt="connected",te="ready",ee="closed",ne="revoked",re="disconnected",oe="restarting",ie="reconnecting",ae="sleep",se="sleepEnd",ce="routingInRouterMachine",ue="routeContextInRouterMachine",fe="routeHookInRouterMachine",le="routeStorageInRouterMachine",he="routeLBInRouterMachine",pe="routeWhiteListInRouterMachine",de="routeFailedInRouterMachine",ye="routedInRouterMachine",ve="closedInRouterMachine",ge="revokedInRouterMachine",me="openingInConnectionMachine",ke="openedInConnectionMachine",we="openFailedInConnectionMachine",be="openTimeoutInConnectionMachine",Se="loginInConnectionMachine",Ee="loginFailedInConnectionMachine",xe="loginTimeoutInConnectionMachine",Oe="loginDeniedInConnectionMachine",Pe="readyInConnectionMachine",Ae="restartedInConnectionMachine",Te="disconnectedInConnectionMachine",Ce="closedInConnectionMachine",Re="revokedInConnectionMachine",_e="route",Ie="route_failed",Ne="compete",Le="competed",Me="compete_failed",je="login",De="login_timeout",Be="login_deny",qe="update",Ue="disconnect",ze="close",Fe="revoke",Ve="restart",Je={pingInterval:5e3,pingTimout:11e3,timeout:6e3,ackTimeout:3e3,pollingTimeout:1e3,coolingTimeOfRoom:100,coolingTimeOfReconnection:1,maxCoolingTimeOfReconnection:3e3,maxRetriesOfReconnection:3,maxRetriesOfMessage:4,maxParallelSockets:1,minAliveDuration:0},Ge=function(){function t(){i(this,t),n(this,"logger",console),n(this,"data",{})}return s(t,[{key:"service",get:function(){return this.data.service},set:function(t){this.data.service=t}},{key:"execute",value:function(t,e){if(G(t)&&N(this[t]))try{for(var n=arguments.length,r=new Array(n>2?n-2:0),o=2;o<n;o++)r[o-2]=arguments[o];return this[t].apply(this,[e].concat(r))}catch(t){this.logger.error(t)}return null}}]),t}(),We=function(t){p(n,Ge);var e=g(n);function n(){return i(this,n),e.apply(this,arguments)}return s(n,[{key:"execute",value:function(t,e){if(G(t)&&N(this[t])){var n=null;try{for(var r=arguments.length,o=new Array(r>2?r-2:0),i=2;i<r;i++)o[i-2]=arguments[i];n=this[t].apply(this,[e].concat(o))}catch(t){return this.logger.error(t),Promise.reject(t)}return n instanceof Promise?n:Promise.resolve(n)}return Promise.resolve()}}]),n}(),Ke=function(t){p(n,Ge);var e=g(n);function n(){return i(this,n),e.apply(this,arguments)}return s(n)}(),He=function(t){p(r,zt(Error));var e=g(r);function r(t){var o;i(this,r);for(var a=arguments.length,s=new Array(a>1?a-1:0),u=1;u<a;u++)s[u-1]=arguments[u];return n(c(o=e.call.apply(e,[this,t].concat(s))),"code",400),n(c(o),"message","登录鉴权超时。"),t&&(o.message=t),o}return s(r)}(),Xe=function(t){p(r,zt(Error));var e=g(r);function r(t,o,a,s){var u;return i(this,r),n(c(u=e.call(this,t,o,a)),"code",403),n(c(u),"message","登录鉴权被拒绝。"),n(c(u),"data",null),u.data=s,t&&(u.message=t),u}return s(r)}(),Ye=function(t){p(r,zt(Error));var e=g(r);function r(t){var o;i(this,r);for(var a=arguments.length,s=new Array(a>1?a-1:0),u=1;u<a;u++)s[u-1]=arguments[u];return n(c(o=e.call.apply(e,[this,t].concat(s))),"code",20),n(c(o),"message","超时。"),t&&(o.message=t),o}return s(r)}(),Qe=function(t){p(r,zt(Error));var e=g(r);function r(t){var o;i(this,r);for(var a=arguments.length,s=new Array(a>1?a-1:0),u=1;u<a;u++)s[u-1]=arguments[u];return n(c(o=e.call.apply(e,[this,t].concat(s))),"code",50),n(c(o),"message","初始化失败。"),t&&(o.message=t),o}return s(r)}(),$e=function(t){p(r,zt(Error));var e=g(r);function r(t){var o;i(this,r);for(var a=arguments.length,s=new Array(a>1?a-1:0),u=1;u<a;u++)s[u-1]=arguments[u];return n(c(o=e.call.apply(e,[this,t].concat(s))),"code",60),n(c(o),"message","超出阈值"),t&&(o.message=t),o}return s(r)}(),Ze=function(){return(Ze=Object.assign||function(t){for(var e,n=1,r=arguments.length;n<r;n++)for(var o in e=arguments[n])Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t}).apply(this,arguments)};function tn(t,e){var n={};for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(null!=t&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(r=Object.getOwnPropertySymbols(t);o<r.length;o++)e.indexOf(r[o])<0&&Object.prototype.propertyIsEnumerable.call(t,r[o])&&(n[r[o]]=t[r[o]])}return n}function en(t){var e="function"==typeof Symbol&&Symbol.iterator,n=e&&t[e],r=0;if(n)return n.call(t);if(t&&"number"==typeof t.length)return{next:function(){return t&&r>=t.length&&(t=void 0),{value:t&&t[r++],done:!t}}};throw new TypeError(e?"Object is not iterable.":"Symbol.iterator is not defined.")}function nn(t,e){var n="function"==typeof Symbol&&t[Symbol.iterator];if(!n)return t;var r,o,i=n.call(t),a=[];try{for(;(void 0===e||e-- >0)&&!(r=i.next()).done;)a.push(r.value)}catch(t){o={error:t}}finally{try{r&&!r.done&&(n=i.return)&&n.call(i)}finally{if(o)throw o.error}}return a}function rn(){for(var t=[],e=0;e<arguments.length;e++)t=t.concat(nn(arguments[e]));return t}var on={};function an(t){return Object.keys(t)}function sn(t,e,n){void 0===n&&(n=".");var r=fn(t,n),o=fn(e,n);return On(o)?!!On(r)&&o===r:On(r)?r in o:an(r).every((function(t){return t in o&&sn(r[t],o[t])}))}function cn(t){try{return On(t)||"number"==typeof t?""+t:t.type}catch(t){throw new Error("Events must be strings or objects with a string event.type property.")}}function un(t,e){try{return En(t)?t:t.toString().split(e)}catch(e){throw new Error("'"+t+"' is not a valid state path.")}}function fn(t,e){return"object"===y(n=t)&&"value"in n&&"context"in n&&"event"in n&&"_event"in n?t.value:En(t)?ln(t):"string"!=typeof t?t:ln(un(t,e));var n}function ln(t){if(1===t.length)return t[0];for(var e={},n=e,r=0;r<t.length-1;r++)r===t.length-2?n[t[r]]=t[r+1]:(n[t[r]]={},n=n[t[r]]);return e}function hn(t,e){for(var n={},r=an(t),o=0;o<r.length;o++){var i=r[o];n[i]=e(t[i],i,t,o)}return n}function pn(t,e,n){var r,o,i={};try{for(var a=en(an(t)),s=a.next();!s.done;s=a.next()){var c=s.value,u=t[c];n(u)&&(i[c]=e(u,c,t))}}catch(t){r={error:t}}finally{try{s&&!s.done&&(o=a.return)&&o.call(a)}finally{if(r)throw r.error}}return i}var dn=function(t){return function(e){var n,r,o=e;try{for(var i=en(t),a=i.next();!a.done;a=i.next())o=o[a.value]}catch(t){n={error:t}}finally{try{a&&!a.done&&(r=i.return)&&r.call(i)}finally{if(n)throw n.error}}return o}};function yn(t){return t?On(t)?[[t]]:vn(an(t).map((function(e){var n=t[e];return"string"==typeof n||n&&Object.keys(n).length?yn(t[e]).map((function(t){return[e].concat(t)})):[[e]]}))):[[]]}function vn(t){var e;return(e=[]).concat.apply(e,rn(t))}function gn(t){return En(t)?t:[t]}function mn(t){return void 0===t?[]:gn(t)}function kn(t,e,n){var r,o;if(xn(t))return t(e,n.data);var i={};try{for(var a=en(Object.keys(t)),s=a.next();!s.done;s=a.next()){var c=s.value,u=t[c];xn(u)?i[c]=u(e,n.data):i[c]=u}}catch(t){r={error:t}}finally{try{s&&!s.done&&(o=a.return)&&o.call(a)}finally{if(r)throw r.error}}return i}function wn(t){return t instanceof Promise||!(null===t||!xn(t)&&"object"!==y(t)||!xn(t.then))}function bn(t,e){var n,r,o=nn([[],[]],2),i=o[0],a=o[1];try{for(var s=en(t),c=s.next();!c.done;c=s.next()){var u=c.value;e(u)?i.push(u):a.push(u)}}catch(t){n={error:t}}finally{try{c&&!c.done&&(r=s.return)&&r.call(s)}finally{if(n)throw n.error}}return[i,a]}function Sn(t,e){return hn(t.states,(function(t,n){if(t){var r=(On(e)?void 0:e[n])||(t?t.current:void 0);if(r)return{current:r,states:Sn(t,r)}}}))}function En(t){return Array.isArray(t)}function xn(t){return"function"==typeof t}function On(t){return"string"==typeof t}function Pn(t,e){if(t)return On(t)?{type:"xstate.guard",name:t,predicate:e?e[t]:void 0}:xn(t)?{type:"xstate.guard",name:t.name,predicate:t}:t}function An(t){try{return"subscribe"in t&&xn(t.subscribe)}catch(t){return!1}}var Tn="function"==typeof Symbol&&Symbol.observable||"@@observable";function Cn(t){try{return"__xstatenode"in t}catch(t){return!1}}var Rn,_n,In=function(){var t=0;return function(){return(++t).toString(16)}}();function Nn(t,e){return On(t)||"number"==typeof t?Ze({type:t},e):t}function Ln(t,e){if(!On(t)&&"$$type"in t&&"scxml"===t.$$type)return t;var n=Nn(t);return Ze({name:n.type,data:n,$$type:"scxml",type:"external"},e)}function Mn(t,e){return gn(e).map((function(e){return void 0===e||"string"==typeof e||Cn(e)?{target:e,event:t}:Ze(Ze({},e),{event:t})}))}function jn(t,e,n,r,o){var i=t.options.guards,a={state:o,cond:e,_event:r};if("xstate.guard"===e.type)return e.predicate(n,r.data,a);var s=i[e.type];if(!s)throw new Error("Guard '"+e.type+"' is not implemented on machine '"+t.id+"'.");return s(n,r.data,a)}function Dn(t){return"string"==typeof t?{type:t}:t}!function(t){t.Start="xstate.start",t.Stop="xstate.stop",t.Raise="xstate.raise",t.Send="xstate.send",t.Cancel="xstate.cancel",t.NullEvent="",t.Assign="xstate.assign",t.After="xstate.after",t.DoneState="done.state",t.DoneInvoke="done.invoke",t.Log="xstate.log",t.Init="xstate.init",t.Invoke="xstate.invoke",t.ErrorExecution="error.execution",t.ErrorCommunication="error.communication",t.ErrorPlatform="error.platform",t.ErrorCustom="xstate.error",t.Update="xstate.update",t.Pure="xstate.pure",t.Choose="xstate.choose"}(Rn||(Rn={})),function(t){t.Parent="#_parent",t.Internal="#_internal"}(_n||(_n={}));var Bn=Rn.Start,qn=Rn.Stop,Un=Rn.Raise,zn=Rn.Send,Fn=Rn.Cancel,Vn=Rn.NullEvent,Jn=Rn.Assign;Rn.After,Rn.DoneState;var Gn=Rn.Log,Wn=Rn.Init,Kn=Rn.Invoke;Rn.ErrorExecution;var Hn=Rn.ErrorPlatform,Xn=Rn.ErrorCustom,Yn=Rn.Update,Qn=Rn.Choose,$n=Rn.Pure,Zn=Ln({type:Wn});function tr(t,e){return e&&e[t]||void 0}function er(t,e){var n;if(On(t)||"number"==typeof t){var r=tr(t,e);n=xn(r)?{type:t,exec:r}:r||{type:t,exec:void 0}}else if(xn(t))n={type:t.name||t.toString(),exec:t};else if(xn(r=tr(t.type,e)))n=Ze(Ze({},t),{exec:r});else if(r){var o=r.type||t.type;n=Ze(Ze(Ze({},r),t),{type:o})}else n=t;return Object.defineProperty(n,"toString",{value:function(){return n.type},enumerable:!1,configurable:!0}),n}var nr=function(t,e){return t?(En(t)?t:[t]).map((function(t){return er(t,e)})):[]};function rr(t){var e=er(t);return Ze(Ze({id:On(t)?t:e.id},e),{type:e.type})}function or(t){return On(t)?{type:Un,event:t}:ir(t,{to:_n.Internal})}function ir(t,e){return{to:e?e.to:void 0,type:zn,event:xn(t)?t:Nn(t),delay:e?e.delay:void 0,id:e&&void 0!==e.id?e.id:xn(t)?t.name:cn(t)}}function ar(t,e){return ir(t,Ze(Ze({},e),{to:_n.Parent}))}var sr=function(t){return{type:Jn,assignment:t}};function cr(t,e){var n=Rn.DoneState+"."+t;return{type:n,data:e,toString:function(){return n}}}function ur(t,e){var n=Rn.DoneInvoke+"."+t;return{type:n,data:e,toString:function(){return n}}}function fr(t,e){var n=Rn.ErrorPlatform+"."+t;return{type:n,data:e,toString:function(){return n}}}var lr=function(t){return"atomic"===t.type||"final"===t.type};function hr(t){return an(t.states).map((function(e){return t.states[e]}))}function pr(t){var e=[t];return lr(t)?e:e.concat(vn(hr(t).map(pr)))}function dr(t,e){var n,r,o,i,a,s,c,u,f=yr(new Set(t)),l=new Set(e);try{for(var h=en(l),p=h.next();!p.done;p=h.next())for(var d=(E=p.value).parent;d&&!l.has(d);)l.add(d),d=d.parent}catch(t){n={error:t}}finally{try{p&&!p.done&&(r=h.return)&&r.call(h)}finally{if(n)throw n.error}}var y=yr(l);try{for(var v=en(l),g=v.next();!g.done;g=v.next())if("compound"!==(E=g.value).type||y.get(E)&&y.get(E).length){if("parallel"===E.type)try{for(var m=(a=void 0,en(hr(E))),k=m.next();!k.done;k=m.next()){var w=k.value;"history"!==w.type&&(l.has(w)||(l.add(w),f.get(w)?f.get(w).forEach((function(t){return l.add(t)})):w.initialStateNodes.forEach((function(t){return l.add(t)}))))}}catch(t){a={error:t}}finally{try{k&&!k.done&&(s=m.return)&&s.call(m)}finally{if(a)throw a.error}}}else f.get(E)?f.get(E).forEach((function(t){return l.add(t)})):E.initialStateNodes.forEach((function(t){return l.add(t)}))}catch(t){o={error:t}}finally{try{g&&!g.done&&(i=v.return)&&i.call(v)}finally{if(o)throw o.error}}try{for(var b=en(l),S=b.next();!S.done;S=b.next()){var E;for(d=(E=S.value).parent;d&&!l.has(d);)l.add(d),d=d.parent}}catch(t){c={error:t}}finally{try{S&&!S.done&&(u=b.return)&&u.call(b)}finally{if(c)throw c.error}}return l}function yr(t){var e,n,r=new Map;try{for(var o=en(t),i=o.next();!i.done;i=o.next()){var a=i.value;r.has(a)||r.set(a,[]),a.parent&&(r.has(a.parent)||r.set(a.parent,[]),r.get(a.parent).push(a))}}catch(t){e={error:t}}finally{try{i&&!i.done&&(n=o.return)&&n.call(o)}finally{if(e)throw e.error}}return r}function vr(t,e){return function t(e,n){var r=n.get(e);if(!r)return{};if("compound"===e.type){var o=r[0];if(!o)return{};if(lr(o))return o.key}var i={};return r.forEach((function(e){i[e.key]=t(e,n)})),i}(t,yr(dr([t],e)))}function gr(t,e){return Array.isArray(t)?t.some((function(t){return t===e})):t instanceof Set&&t.has(e)}function mr(t,e){return"compound"===e.type?hr(e).some((function(e){return"final"===e.type&&gr(t,e)})):"parallel"===e.type&&hr(e).every((function(e){return mr(t,e)}))}var kr=function(){function t(t){var e=this;this.actions=[],this.activities=on,this.meta={},this.events=[],this.value=t.value,this.context=t.context,this._event=t._event,this._sessionid=t._sessionid,this.event=this._event.data,this.historyValue=t.historyValue,this.history=t.history,this.actions=t.actions||[],this.activities=t.activities||on,this.meta=t.meta||{},this.events=t.events||[],this.matches=this.matches.bind(this),this.toStrings=this.toStrings.bind(this),this.configuration=t.configuration,this.transitions=t.transitions,this.children=t.children,this.done=!!t.done,Object.defineProperty(this,"nextEvents",{get:function(){return t=e.configuration,vn(rn(new Set(t.map((function(t){return t.ownEvents})))));var t}})}return t.from=function(e,n){return e instanceof t?e.context!==n?new t({value:e.value,context:n,_event:e._event,_sessionid:null,historyValue:e.historyValue,history:e.history,actions:[],activities:e.activities,meta:{},events:[],configuration:[],transitions:[],children:{}}):e:new t({value:e,context:n,_event:Zn,_sessionid:null,historyValue:void 0,history:void 0,actions:[],activities:void 0,meta:void 0,events:[],configuration:[],transitions:[],children:{}})},t.create=function(e){return new t(e)},t.inert=function(e,n){if(e instanceof t){if(!e.actions.length)return e;var r=Zn;return new t({value:e.value,context:n,_event:r,_sessionid:null,historyValue:e.historyValue,history:e.history,activities:e.activities,configuration:e.configuration,transitions:[],children:{}})}return t.from(e,n)},t.prototype.toStrings=function(t,e){var n=this;if(void 0===t&&(t=this.value),void 0===e&&(e="."),On(t))return[t];var r=an(t);return r.concat.apply(r,rn(r.map((function(r){return n.toStrings(t[r],e).map((function(t){return r+e+t}))}))))},t.prototype.toJSON=function(){var t=this;return t.configuration,t.transitions,tn(t,["configuration","transitions"])},t.prototype.matches=function(t){return sn(t,this.value)},t}(),wr=[],br=function(t,e){wr.push(t);var n=e(t);return wr.pop(),n};function Sr(t){return{id:t,send:function(){},subscribe:function(){return{unsubscribe:function(){}}},toJSON:function(){return{id:t}}}}function Er(t,e,n){var r=Sr(e);return r.deferred=!0,Cn(t)&&(r.state=br(void 0,(function(){return(n?t.withContext(n):t).initialState}))),r}function xr(t){return"string"==typeof t?{type:t,toString:function(){return t}}:t}function Or(t){return Ze(Ze({type:Kn},t),{toJSON:function(){t.onDone,t.onError;var e=tn(t,["onDone","onError"]);return Ze(Ze({},e),{type:Kn,src:xr(t.src)})}})}var Pr={},Ar=function(t){return"#"===t[0]},Tr=function(){function t(e,n,r){var o=this;this.config=e,this.context=r,this.order=-1,this.__xstatenode=!0,this.__cache={events:void 0,relativeValue:new Map,initialStateValue:void 0,initialState:void 0,on:void 0,transitions:void 0,candidates:{},delayedTransitions:void 0},this.idMap={},this.options=qt({actions:{},guards:{},services:{},activities:{},delays:{}},n),this.parent=this.options._parent,this.key=this.config.key||this.options._key||this.config.id||"(machine)",this.machine=this.parent?this.parent.machine:this,this.path=this.parent?this.parent.path.concat(this.key):[],this.delimiter=this.config.delimiter||(this.parent?this.parent.delimiter:"."),this.id=this.config.id||rn([this.machine.key],this.path).join(this.delimiter),this.version=this.parent?this.parent.version:this.config.version,this.type=this.config.type||(this.config.parallel?"parallel":this.config.states&&an(this.config.states).length?"compound":this.config.history?"history":"atomic"),this.initial=this.config.initial,this.states=this.config.states?hn(this.config.states,(function(e,n){var r,i=new t(e,{_parent:o,_key:n});return qt(o.idMap,Ze(((r={})[i.id]=i,r),i.idMap)),i})):Pr;var i=0;!function t(e){var n,r;e.order=i++;try{for(var o=en(hr(e)),a=o.next();!a.done;a=o.next())t(a.value)}catch(t){n={error:t}}finally{try{a&&!a.done&&(r=o.return)&&r.call(o)}finally{if(n)throw n.error}}}(this),this.history=!0===this.config.history?"shallow":this.config.history||!1,this._transient=!!this.config.always||!!this.config.on&&(Array.isArray(this.config.on)?this.config.on.some((function(t){return""===t.event})):""in this.config.on),this.strict=!!this.config.strict,this.onEntry=mn(this.config.entry||this.config.onEntry).map((function(t){return er(t)})),this.onExit=mn(this.config.exit||this.config.onExit).map((function(t){return er(t)})),this.meta=this.config.meta,this.doneData="final"===this.type?this.config.data:void 0,this.invoke=mn(this.config.invoke).map((function(t,e){var n,r;if(Cn(t))return o.machine.options.services=Ze(((n={})[t.id]=t,n),o.machine.options.services),Or({src:t.id,id:t.id});if(On(t.src))return Or(Ze(Ze({},t),{id:t.id||t.src,src:t.src}));if(Cn(t.src)||xn(t.src)){var i=o.id+":invocation["+e+"]";return o.machine.options.services=Ze(((r={})[i]=t.src,r),o.machine.options.services),Or(Ze(Ze({id:i},t),{src:i}))}var a=t.src;return Or(Ze(Ze({id:a.type},t),{src:a}))})),this.activities=mn(this.config.activities).concat(this.invoke).map((function(t){return rr(t)})),this.transition=this.transition.bind(this)}return t.prototype._init=function(){this.__cache.transitions||pr(this).forEach((function(t){return t.on}))},t.prototype.withConfig=function(e,n){void 0===n&&(n=this.context);var r=this.options,o=r.actions,i=r.activities,a=r.guards,s=r.services,c=r.delays;return new t(this.config,{actions:Ze(Ze({},o),e.actions),activities:Ze(Ze({},i),e.activities),guards:Ze(Ze({},a),e.guards),services:Ze(Ze({},s),e.services),delays:Ze(Ze({},c),e.delays)},n)},t.prototype.withContext=function(e){return new t(this.config,this.options,e)},Object.defineProperty(t.prototype,"definition",{get:function(){return{id:this.id,key:this.key,version:this.version,context:this.context,type:this.type,initial:this.initial,history:this.history,states:hn(this.states,(function(t){return t.definition})),on:this.on,transitions:this.transitions,entry:this.onEntry,exit:this.onExit,activities:this.activities||[],meta:this.meta,order:this.order||-1,data:this.doneData,invoke:this.invoke}},enumerable:!1,configurable:!0}),t.prototype.toJSON=function(){return this.definition},Object.defineProperty(t.prototype,"on",{get:function(){if(this.__cache.on)return this.__cache.on;var t=this.transitions;return this.__cache.on=t.reduce((function(t,e){return t[e.eventType]=t[e.eventType]||[],t[e.eventType].push(e),t}),{})},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"after",{get:function(){return this.__cache.delayedTransitions||(this.__cache.delayedTransitions=this.getDelayedTransitions(),this.__cache.delayedTransitions)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"transitions",{get:function(){return this.__cache.transitions||(this.__cache.transitions=this.formatTransitions(),this.__cache.transitions)},enumerable:!1,configurable:!0}),t.prototype.getCandidates=function(t){if(this.__cache.candidates[t])return this.__cache.candidates[t];var e=""===t,n=this.transitions.filter((function(n){var r=n.eventType===t;return e?r:r||"*"===n.eventType}));return this.__cache.candidates[t]=n,n},t.prototype.getDelayedTransitions=function(){var t=this,e=this.config.after;if(!e)return[];var n=function(e,n){var r=function(t,e){var n=e?"#"+e:"";return Rn.After+"("+t+")"+n}(xn(e)?t.id+":delay["+n+"]":e,t.id);return t.onEntry.push(ir(r,{delay:e})),t.onExit.push({type:Fn,sendId:r}),r};return(En(e)?e.map((function(t,e){var r=n(t.delay,e);return Ze(Ze({},t),{event:r})})):vn(an(e).map((function(t,r){var o=e[t],i=On(o)?{target:o}:o,a=isNaN(+t)?t:+t,s=n(a,r);return mn(i).map((function(t){return Ze(Ze({},t),{event:s,delay:a})}))})))).map((function(e){var n=e.delay;return Ze(Ze({},t.formatTransition(e)),{delay:n})}))},t.prototype.getStateNodes=function(t){var e,n=this;if(!t)return[];var r=t instanceof kr?t.value:fn(t,this.delimiter);if(On(r)){var o=this.getStateNode(r).initial;return void 0!==o?this.getStateNodes(((e={})[r]=o,e)):[this.states[r]]}var i=an(r);return i.map((function(t){return n.getStateNode(t)})).concat(i.reduce((function(t,e){var o=n.getStateNode(e).getStateNodes(r[e]);return t.concat(o)}),[]))},t.prototype.handles=function(t){var e=cn(t);return this.events.includes(e)},t.prototype.resolveState=function(t){var e=Array.from(dr([],this.getStateNodes(t.value)));return new kr(Ze(Ze({},t),{value:this.resolve(t.value),configuration:e,done:mr(e,this)}))},t.prototype.transitionLeafNode=function(t,e,n){var r=this.getStateNode(t).next(e,n);return r&&r.transitions.length?r:this.next(e,n)},t.prototype.transitionCompoundNode=function(t,e,n){var r=an(t),o=this.getStateNode(r[0])._transition(t[r[0]],e,n);return o&&o.transitions.length?o:this.next(e,n)},t.prototype.transitionParallelNode=function(t,e,n){var r,o,i={};try{for(var a=en(an(t)),s=a.next();!s.done;s=a.next()){var c=s.value,u=t[c];if(u){var f=this.getStateNode(c)._transition(u,e,n);f&&(i[c]=f)}}}catch(t){r={error:t}}finally{try{s&&!s.done&&(o=a.return)&&o.call(a)}finally{if(r)throw r.error}}var l=an(i).map((function(t){return i[t]})),h=vn(l.map((function(t){return t.transitions})));if(!l.some((function(t){return t.transitions.length>0})))return this.next(e,n);var p=vn(l.map((function(t){return t.entrySet}))),d=vn(an(i).map((function(t){return i[t].configuration})));return{transitions:h,entrySet:p,exitSet:vn(l.map((function(t){return t.exitSet}))),configuration:d,source:e,actions:vn(an(i).map((function(t){return i[t].actions})))}},t.prototype._transition=function(t,e,n){return On(t)?this.transitionLeafNode(t,e,n):1===an(t).length?this.transitionCompoundNode(t,e,n):this.transitionParallelNode(t,e,n)},t.prototype.next=function(t,e){var n,r,o,i=this,a=e.name,s=[],c=[];try{for(var u=en(this.getCandidates(a)),f=u.next();!f.done;f=u.next()){var l=f.value,h=l.cond,p=l.in,d=t.context,y=!p||(On(p)&&Ar(p)?t.matches(fn(this.getStateNodeById(p).path,this.delimiter)):sn(fn(p,this.delimiter),dn(this.path.slice(0,-2))(t.value))),v=!1;try{v=!h||jn(this.machine,h,d,e,t)}catch(t){throw new Error("Unable to evaluate guard '"+(h.name||h.type)+"' in transition for event '"+a+"' in state node '"+this.id+"':\n"+t.message)}if(v&&y){void 0!==l.target&&(c=l.target),s.push.apply(s,rn(l.actions)),o=l;break}}}catch(t){n={error:t}}finally{try{f&&!f.done&&(r=u.return)&&r.call(u)}finally{if(n)throw n.error}}if(o){if(!c.length)return{transitions:[o],entrySet:[],exitSet:[],configuration:t.value?[this]:[],source:t,actions:s};var g=vn(c.map((function(e){return i.getRelativeStateNodes(e,t.historyValue)}))),m=!!o.internal;return{transitions:[o],entrySet:m?[]:vn(g.map((function(t){return i.nodesFromChild(t)}))),exitSet:m?[]:[this],configuration:g,source:t,actions:s}}},t.prototype.nodesFromChild=function(t){if(t.escapes(this))return[];for(var e=[],n=t;n&&n!==this;)e.push(n),n=n.parent;return e.push(this),e},t.prototype.escapes=function(t){if(this===t)return!1;for(var e=this.parent;e;){if(e===t)return!1;e=e.parent}return!0},t.prototype.getActions=function(t,e,n,r){var o,i,a,s,c=dr([],r?this.getStateNodes(r.value):[this]),u=t.configuration.length?dr(c,t.configuration):c;try{for(var f=en(u),l=f.next();!l.done;l=f.next())gr(c,d=l.value)||t.entrySet.push(d)}catch(t){o={error:t}}finally{try{l&&!l.done&&(i=f.return)&&i.call(f)}finally{if(o)throw o.error}}try{for(var h=en(c),p=h.next();!p.done;p=h.next()){var d;gr(u,d=p.value)&&!gr(t.exitSet,d.parent)||t.exitSet.push(d)}}catch(t){a={error:t}}finally{try{p&&!p.done&&(s=h.return)&&s.call(h)}finally{if(a)throw a.error}}t.source||(t.exitSet=[],t.entrySet.push(this));var y=vn(t.entrySet.map((function(r){var o=[];if("final"!==r.type)return o;var i=r.parent;if(!i.parent)return o;o.push(cr(r.id,r.doneData),cr(i.id,r.doneData?kn(r.doneData,e,n):void 0));var a=i.parent;return"parallel"===a.type&&hr(a).every((function(e){return mr(t.configuration,e)}))&&o.push(cr(a.id)),o})));t.exitSet.sort((function(t,e){return e.order-t.order})),t.entrySet.sort((function(t,e){return t.order-e.order}));var v=new Set(t.entrySet),g=new Set(t.exitSet),m=nn([vn(Array.from(v).map((function(t){return rn(t.activities.map((function(t){return function(t){var e=rr(t);return{type:Rn.Start,activity:e,exec:void 0}}(t)})),t.onEntry)}))).concat(y.map(or)),vn(Array.from(g).map((function(t){return rn(t.onExit,t.activities.map((function(t){return function(t){var e=xn(t)?t:rr(t);return{type:Rn.Stop,activity:e,exec:void 0}}(t)})))})))],2),k=m[0],w=m[1];return nr(w.concat(t.actions).concat(k),this.machine.options.actions)},t.prototype.transition=function(t,e,n){void 0===t&&(t=this.initialState);var r,o,i=Ln(e);if(t instanceof kr)r=void 0===n?t:this.resolveState(kr.from(t,n));else{var a=On(t)?this.resolve(ln(this.getResolvedPath(t))):this.resolve(t),s=n||this.machine.context;r=this.resolveState(kr.from(a,s))}if(this.strict&&!this.events.includes(i.name)&&(o=i.name,!/^(done|error)\./.test(o)))throw new Error("Machine '"+this.id+"' does not accept event '"+i.name+"'");var c=this._transition(r.value,r,i)||{transitions:[],configuration:[],entrySet:[],exitSet:[],source:r,actions:[]},u=dr([],this.getStateNodes(r.value)),f=c.configuration.length?dr(u,c.configuration):u;return c.configuration=rn(f),this.resolveTransition(c,r,i)},t.prototype.resolveRaisedTransition=function(t,e,n){var r,o=t.actions;return(t=this.transition(t,e))._event=n,t.event=n.data,(r=t.actions).unshift.apply(r,rn(o)),t},t.prototype.resolveTransition=function(t,e,n,r){var o,i,a=this;void 0===n&&(n=Zn),void 0===r&&(r=this.machine.context);var s=t.configuration,c=!e||t.transitions.length>0?vr(this.machine,s):void 0,u=e?e.historyValue?e.historyValue:t.source?this.machine.historyValue(e.value):void 0:void 0,f=e?e.context:r,l=this.getActions(t,f,n,e),h=e?Ze({},e.activities):{};try{for(var p=en(l),d=p.next();!d.done;d=p.next()){var v=d.value;v.type===Bn?h[v.activity.id||v.activity.type]=v:v.type===qn&&(h[v.activity.id||v.activity.type]=!1)}}catch(t){o={error:t}}finally{try{d&&!d.done&&(i=p.return)&&i.call(p)}finally{if(o)throw o.error}}var g,m,k=nn(function t(e,n,r,o,i){var a=nn(bn(i,(function(t){return t.type===Jn})),2),s=a[0],c=a[1],u=s.length?function(t,e,n,r){return t?n.reduce((function(t,n){var o,i,a=n.assignment,s={state:r,action:n,_event:e},c={};if(xn(a))c=a(t,e.data,s);else try{for(var u=en(an(a)),f=u.next();!f.done;f=u.next()){var l=f.value,h=a[l];c[l]=xn(h)?h(t,e.data,s):h}}catch(t){o={error:t}}finally{try{f&&!f.done&&(i=u.return)&&i.call(u)}finally{if(o)throw o.error}}return qt({},t,c)}),t):t}(r,o,s,n):r;return[vn(c.map((function(r){var i;switch(r.type){case Un:return{type:Un,_event:Ln(r.event)};case zn:return function(t,e,n,r){var o,i={_event:n},a=Ln(xn(t.event)?t.event(e,n.data,i):t.event);if(On(t.delay)){var s=r&&r[t.delay];o=xn(s)?s(e,n.data,i):s}else o=xn(t.delay)?t.delay(e,n.data,i):t.delay;var c=xn(t.to)?t.to(e,n.data,i):t.to;return Ze(Ze({},t),{to:c,_event:a,event:a.data,delay:o})}(r,u,o,e.options.delays);case Gn:return function(t,e,n){return Ze(Ze({},t),{value:On(t.expr)?t.expr:t.expr(e,n.data,{_event:n})})}(r,u,o);case Qn:if(!(s=null===(i=r.conds.find((function(t){var r=Pn(t.cond,e.options.guards);return!r||jn(e,r,u,o,n)})))||void 0===i?void 0:i.actions))return[];var a=t(e,n,u,o,nr(mn(s),e.options.actions));return u=a[1],a[0];case $n:var s;return(s=r.get(u,o.data))?(a=t(e,n,u,o,nr(mn(s),e.options.actions)),u=a[1],a[0]):[];case qn:return function(t,e,n){var r=xn(t.activity)?t.activity(e,n.data):t.activity,o="string"==typeof r?{id:r}:r;return{type:Rn.Stop,activity:o}}(r,u,o);default:return er(r,e.options.actions)}}))),u]}(this,e,f,n,l),2),w=k[0],b=k[1],S=nn(bn(w,(function(t){return t.type===Un||t.type===zn&&t.to===_n.Internal})),2),E=S[0],x=S[1],O=w.filter((function(t){var e;return t.type===Bn&&(null===(e=t.activity)||void 0===e?void 0:e.type)===Kn})).reduce((function(t,e){return t[e.activity.id]=function(t,e,n,r){var o,i=Dn(t.src),a=null===(o=null==e?void 0:e.options.services)||void 0===o?void 0:o[i.type],s=t.data?kn(t.data,n,r):void 0,c=a?Er(a,t.id,s):Sr(t.id);return c.meta=t,c}(e.activity,a.machine,b,n),t}),e?Ze({},e.children):{}),P=c?t.configuration:e?e.configuration:[],A=P.reduce((function(t,e){return void 0!==e.meta&&(t[e.id]=e.meta),t}),{}),T=mr(P,this),C=new kr({value:c||e.value,context:b,_event:n,_sessionid:e?e._sessionid:null,historyValue:c?u?(g=u,m=c,{current:m,states:Sn(g,m)}):void 0:e?e.historyValue:void 0,history:!c||t.source?e:void 0,actions:c?x:[],activities:c?h:e?e.activities:{},meta:c?A:e?e.meta:void 0,events:[],configuration:P,transitions:t.transitions,children:O,done:T}),R=f!==b;C.changed=n.name===Yn||R;var _=C.history;if(_&&delete _.history,!c)return C;var I=C;if(!T)for((this._transient||s.some((function(t){return t._transient})))&&(I=this.resolveRaisedTransition(I,{type:Vn},n));E.length;){var N=E.shift();I=this.resolveRaisedTransition(I,N._event,n)}var L=I.changed||(_?!!I.actions.length||R||y(_.value)!==y(I.value)||!function t(e,n){if(e===n)return!0;if(void 0===e||void 0===n)return!1;if(On(e)||On(n))return e===n;var r=an(e),o=an(n);return r.length===o.length&&r.every((function(r){return t(e[r],n[r])}))}(I.value,_.value):void 0);return I.changed=L,I.history=_,I},t.prototype.getStateNode=function(t){if(Ar(t))return this.machine.getStateNodeById(t);if(!this.states)throw new Error("Unable to retrieve child state '"+t+"' from '"+this.id+"'; no child states exist.");var e=this.states[t];if(!e)throw new Error("Child state '"+t+"' does not exist on '"+this.id+"'");return e},t.prototype.getStateNodeById=function(t){var e=Ar(t)?t.slice("#".length):t;if(e===this.id)return this;var n=this.machine.idMap[e];if(!n)throw new Error("Child state node '#"+e+"' does not exist on machine '"+this.id+"'");return n},t.prototype.getStateNodeByPath=function(t){if("string"==typeof t&&Ar(t))try{return this.getStateNodeById(t.slice(1))}catch(t){}for(var e=un(t,this.delimiter).slice(),n=this;e.length;){var r=e.shift();if(!r.length)break;n=n.getStateNode(r)}return n},t.prototype.resolve=function(t){var e,n=this;if(!t)return this.initialStateValue||Pr;switch(this.type){case"parallel":return hn(this.initialStateValue,(function(e,r){return e?n.getStateNode(r).resolve(t[r]||e):Pr}));case"compound":if(On(t)){var r=this.getStateNode(t);return"parallel"===r.type||"compound"===r.type?((e={})[t]=r.initialStateValue,e):t}return an(t).length?hn(t,(function(t,e){return t?n.getStateNode(e).resolve(t):Pr})):this.initialStateValue||{};default:return t||Pr}},t.prototype.getResolvedPath=function(t){if(Ar(t)){var e=this.machine.idMap[t.slice("#".length)];if(!e)throw new Error("Unable to find state node '"+t+"'");return e.path}return un(t,this.delimiter)},Object.defineProperty(t.prototype,"initialStateValue",{get:function(){var t,e;if(this.__cache.initialStateValue)return this.__cache.initialStateValue;if("parallel"===this.type)e=pn(this.states,(function(t){return t.initialStateValue||Pr}),(function(t){return!("history"===t.type)}));else if(void 0!==this.initial){if(!this.states[this.initial])throw new Error("Initial state '"+this.initial+"' not found on '"+this.key+"'");e=lr(this.states[this.initial])?this.initial:((t={})[this.initial]=this.states[this.initial].initialStateValue,t)}return this.__cache.initialStateValue=e,this.__cache.initialStateValue},enumerable:!1,configurable:!0}),t.prototype.getInitialState=function(t,e){var n=this.getStateNodes(t);return this.resolveTransition({configuration:n,entrySet:n,exitSet:[],transitions:[],source:void 0,actions:[]},void 0,void 0,e)},Object.defineProperty(t.prototype,"initialState",{get:function(){this._init();var t=this.initialStateValue;if(!t)throw new Error("Cannot retrieve initial state from simple state '"+this.id+"'.");return this.getInitialState(t)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"target",{get:function(){var t;if("history"===this.type){var e=this.config;t=On(e.target)&&Ar(e.target)?ln(this.machine.getStateNodeById(e.target).path.slice(this.path.length-1)):e.target}return t},enumerable:!1,configurable:!0}),t.prototype.getRelativeStateNodes=function(t,e,n){return void 0===n&&(n=!0),n?"history"===t.type?t.resolveHistory(e):t.initialStateNodes:[t]},Object.defineProperty(t.prototype,"initialStateNodes",{get:function(){var t=this;return lr(this)?[this]:"compound"!==this.type||this.initial?vn(yn(this.initialStateValue).map((function(e){return t.getFromRelativePath(e)}))):[this]},enumerable:!1,configurable:!0}),t.prototype.getFromRelativePath=function(t){if(!t.length)return[this];var e=nn(t),n=e[0],r=e.slice(1);if(!this.states)throw new Error("Cannot retrieve subPath '"+n+"' from node with no states");var o=this.getStateNode(n);if("history"===o.type)return o.resolveHistory();if(!this.states[n])throw new Error("Child state '"+n+"' does not exist on '"+this.id+"'");return this.states[n].getFromRelativePath(r)},t.prototype.historyValue=function(t){if(an(this.states).length)return{current:t||this.initialStateValue,states:pn(this.states,(function(e,n){if(!t)return e.historyValue();var r=On(t)?void 0:t[n];return e.historyValue(r||e.initialStateValue)}),(function(t){return!t.history}))}},t.prototype.resolveHistory=function(t){var e=this;if("history"!==this.type)return[this];var n=this.parent;if(!t){var r=this.target;return r?vn(yn(r).map((function(t){return n.getFromRelativePath(t)}))):n.initialStateNodes}var o,i=(o=n.path,"states",function(t){var e,n,r=t;try{for(var i=en(o),a=i.next();!a.done;a=i.next()){var s=a.value;r=r.states[s]}}catch(t){e={error:t}}finally{try{a&&!a.done&&(n=i.return)&&n.call(i)}finally{if(e)throw e.error}}return r})(t).current;return On(i)?[n.getStateNode(i)]:vn(yn(i).map((function(t){return"deep"===e.history?n.getFromRelativePath(t):[n.states[t[0]]]})))},Object.defineProperty(t.prototype,"stateIds",{get:function(){var t=this,e=vn(an(this.states).map((function(e){return t.states[e].stateIds})));return[this.id].concat(e)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"events",{get:function(){var t,e,n,r;if(this.__cache.events)return this.__cache.events;var o=this.states,i=new Set(this.ownEvents);if(o)try{for(var a=en(an(o)),s=a.next();!s.done;s=a.next()){var c=o[s.value];if(c.states)try{for(var u=(n=void 0,en(c.events)),f=u.next();!f.done;f=u.next()){var l=f.value;i.add(""+l)}}catch(t){n={error:t}}finally{try{f&&!f.done&&(r=u.return)&&r.call(u)}finally{if(n)throw n.error}}}}catch(e){t={error:e}}finally{try{s&&!s.done&&(e=a.return)&&e.call(a)}finally{if(t)throw t.error}}return this.__cache.events=Array.from(i)},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"ownEvents",{get:function(){var t=new Set(this.transitions.filter((function(t){return!(!t.target&&!t.actions.length&&t.internal)})).map((function(t){return t.eventType})));return Array.from(t)},enumerable:!1,configurable:!0}),t.prototype.resolveTarget=function(t){var e=this;if(void 0!==t)return t.map((function(t){if(!On(t))return t;var n=t[0]===e.delimiter;if(n&&!e.parent)return e.getStateNodeByPath(t.slice(1));var r=n?e.key+t:t;if(!e.parent)return e.getStateNodeByPath(r);try{return e.parent.getStateNodeByPath(r)}catch(t){throw new Error("Invalid transition definition for state node '"+e.id+"':\n"+t.message)}}))},t.prototype.formatTransition=function(t){var e=this,n=function(t){if(void 0!==t&&""!==t)return mn(t)}(t.target),r="internal"in t?t.internal:!n||n.some((function(t){return On(t)&&t[0]===e.delimiter})),o=this.machine.options.guards,i=this.resolveTarget(n),a=Ze(Ze({},t),{actions:nr(mn(t.actions)),cond:Pn(t.cond,o),target:i,source:this,internal:r,eventType:t.event,toJSON:function(){return Ze(Ze({},a),{target:a.target?a.target.map((function(t){return"#"+t.id})):void 0,source:"#"+e.id})}});return a},t.prototype.formatTransitions=function(){var t,e,n,r=this;if(this.config.on)if(Array.isArray(this.config.on))n=this.config.on;else{var o=this.config.on,i=o["*"],a=void 0===i?[]:i,s=tn(o,[(y("*"),"*")]);n=vn(an(s).map((function(t){return Mn(t,s[t])})).concat(Mn("*",a)))}else n=[];var c=this.config.always?Mn("",this.config.always):[],u=this.config.onDone?Mn(String(cr(this.id)),this.config.onDone):[],f=vn(this.invoke.map((function(t){var e=[];return t.onDone&&e.push.apply(e,rn(Mn(String(ur(t.id)),t.onDone))),t.onError&&e.push.apply(e,rn(Mn(String(fr(t.id)),t.onError))),e}))),l=this.after,h=vn(rn(u,f,n,c).map((function(t){return mn(t).map((function(t){return r.formatTransition(t)}))})));try{for(var p=en(l),d=p.next();!d.done;d=p.next()){var v=d.value;h.push(v)}}catch(e){t={error:e}}finally{try{d&&!d.done&&(e=p.return)&&e.call(p)}finally{if(t)throw t.error}}return h},t}();function Cr(t,e,n){void 0===n&&(n=t.context);var r="function"==typeof n?n():n;return new Tr(t,e,r)}var Rr={deferEvents:!1},_r=function(){function t(t){this.processingEvent=!1,this.queue=[],this.initialized=!1,this.options=Ze(Ze({},Rr),t)}return t.prototype.initialize=function(t){if(this.initialized=!0,t){if(!this.options.deferEvents)return void this.schedule(t);this.process(t)}this.flushEvents()},t.prototype.schedule=function(t){if(this.initialized&&!this.processingEvent){if(0!==this.queue.length)throw new Error("Event queue should be empty when it is not processing events");this.process(t),this.flushEvents()}else this.queue.push(t)},t.prototype.clear=function(){this.queue=[]},t.prototype.flushEvents=function(){for(var t=this.queue.shift();t;)this.process(t),t=this.queue.shift()},t.prototype.process=function(t){this.processingEvent=!0;try{t()}catch(t){throw this.clear(),t}finally{this.processingEvent=!1}},t}(),Ir=new Map,Nr=0;var Lr,Mr={sync:!1,autoForward:!1};!function(t){t[t.NotStarted=0]="NotStarted",t[t.Running=1]="Running",t[t.Stopped=2]="Stopped"}(Lr||(Lr={}));var jr=function(){function t(e,n){var r=this;void 0===n&&(n=t.defaultOptions),this.machine=e,this.scheduler=new _r,this.delayedEventsMap={},this.listeners=new Set,this.contextListeners=new Set,this.stopListeners=new Set,this.doneListeners=new Set,this.eventListeners=new Set,this.sendListeners=new Set,this.initialized=!1,this.status=Lr.NotStarted,this.children=new Map,this.forwardTo=new Set,this.init=this.start,this.send=function(t,e){if(En(t))return r.batch(t),r.state;var n=Ln(Nn(t,e));if(r.status===Lr.Stopped)return r.state;if(r.status!==Lr.Running&&!r.options.deferEvents)throw new Error('Event "'+n.name+'" was sent to uninitialized service "'+r.machine.id+'". Make sure .start() is called for this service, or set { deferEvents: true } in the service options.\nEvent: '+JSON.stringify(n.data));return r.scheduler.schedule((function(){r.forward(n);var t=r.nextState(n);r.update(t,n)})),r._state},this.sendTo=function(t,e){var n,o=r.parent&&(e===_n.Parent||r.parent.id===e),i=o?r.parent:On(e)?r.children.get(e)||function(t){return Ir.get(t)}(e):(n=e)&&"function"==typeof n.send?e:void 0;if(i)"machine"in i?i.send(Ze(Ze({},t),{name:t.name===Xn?""+fr(r.id):t.name,origin:r.sessionId})):i.send(t.data);else if(!o)throw new Error("Unable to send event to child '"+e+"' from service '"+r.id+"'.")};var o=Ze(Ze({},t.defaultOptions),n),i=o.clock,a=o.logger,s=o.parent,c=o.id,u=void 0!==c?c:e.id;this.id=u,this.logger=a,this.clock=i,this.parent=s,this.options=o,this.scheduler=new _r({deferEvents:this.options.deferEvents}),this.sessionId="x:"+Nr++}return Object.defineProperty(t.prototype,"initialState",{get:function(){var t=this;return this._initialState?this._initialState:br(this,(function(){return t._initialState=t.machine.initialState,t._initialState}))},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"state",{get:function(){return this._state},enumerable:!1,configurable:!0}),t.prototype.execute=function(t,e){var n,r;try{for(var o=en(t.actions),i=o.next();!i.done;i=o.next()){var a=i.value;this.exec(a,t,e)}}catch(t){n={error:t}}finally{try{i&&!i.done&&(r=o.return)&&r.call(o)}finally{if(n)throw n.error}}},t.prototype.update=function(t,e){var n,r,o,i,a,s,c,u,f=this;if(t._sessionid=this.sessionId,this._state=t,this.options.execute&&this.execute(this.state),this.children.forEach((function(t){f.state.children[t.id]=t})),this.devTools&&this.devTools.send(e.data,t),t.event)try{for(var l=en(this.eventListeners),h=l.next();!h.done;h=l.next())(0,h.value)(t.event)}catch(t){n={error:t}}finally{try{h&&!h.done&&(r=l.return)&&r.call(l)}finally{if(n)throw n.error}}try{for(var p=en(this.listeners),d=p.next();!d.done;d=p.next())(0,d.value)(t,t.event)}catch(t){o={error:t}}finally{try{d&&!d.done&&(i=p.return)&&i.call(p)}finally{if(o)throw o.error}}try{for(var y=en(this.contextListeners),v=y.next();!v.done;v=y.next())(0,v.value)(this.state.context,this.state.history?this.state.history.context:void 0)}catch(t){a={error:t}}finally{try{v&&!v.done&&(s=y.return)&&s.call(y)}finally{if(a)throw a.error}}var g=mr(t.configuration||[],this.machine);if(this.state.configuration&&g){var m=t.configuration.find((function(t){return"final"===t.type&&t.parent===f.machine})),k=m&&m.doneData?kn(m.doneData,t.context,e):void 0;try{for(var w=en(this.doneListeners),b=w.next();!b.done;b=w.next())(0,b.value)(ur(this.id,k))}catch(t){c={error:t}}finally{try{b&&!b.done&&(u=w.return)&&u.call(w)}finally{if(c)throw c.error}}this.stop()}},t.prototype.onTransition=function(t){return this.listeners.add(t),this.status===Lr.Running&&t(this.state,this.state.event),this},t.prototype.subscribe=function(t,e,n){var r,o=this;if(!t)return{unsubscribe:function(){}};var i=n;return"function"==typeof t?r=t:(r=t.next.bind(t),i=t.complete.bind(t)),this.listeners.add(r),this.status===Lr.Running&&r(this.state),i&&this.onDone(i),{unsubscribe:function(){r&&o.listeners.delete(r),i&&o.doneListeners.delete(i)}}},t.prototype.onEvent=function(t){return this.eventListeners.add(t),this},t.prototype.onSend=function(t){return this.sendListeners.add(t),this},t.prototype.onChange=function(t){return this.contextListeners.add(t),this},t.prototype.onStop=function(t){return this.stopListeners.add(t),this},t.prototype.onDone=function(t){return this.doneListeners.add(t),this},t.prototype.off=function(t){return this.listeners.delete(t),this.eventListeners.delete(t),this.sendListeners.delete(t),this.stopListeners.delete(t),this.doneListeners.delete(t),this.contextListeners.delete(t),this},t.prototype.start=function(t){var e=this;if(this.status===Lr.Running)return this;(function(t,e){Ir.set(t,e)})(this.sessionId,this),this.initialized=!0,this.status=Lr.Running;var n=void 0===t?this.initialState:br(this,(function(){return!On(n=t)&&"value"in n&&"history"in n?e.machine.resolveState(t):e.machine.resolveState(kr.from(t,e.machine.context));var n}));return this.options.devTools&&this.attachDev(),this.scheduler.initialize((function(){e.update(n,Zn)})),this},t.prototype.stop=function(){var t,e,n,r,o,i,a,s,c,u,f=this;try{for(var l=en(this.listeners),h=l.next();!h.done;h=l.next()){var p=h.value;this.listeners.delete(p)}}catch(e){t={error:e}}finally{try{h&&!h.done&&(e=l.return)&&e.call(l)}finally{if(t)throw t.error}}try{for(var d=en(this.stopListeners),y=d.next();!y.done;y=d.next())(p=y.value)(),this.stopListeners.delete(p)}catch(t){n={error:t}}finally{try{y&&!y.done&&(r=d.return)&&r.call(d)}finally{if(n)throw n.error}}try{for(var v=en(this.contextListeners),g=v.next();!g.done;g=v.next())p=g.value,this.contextListeners.delete(p)}catch(t){o={error:t}}finally{try{g&&!g.done&&(i=v.return)&&i.call(v)}finally{if(o)throw o.error}}try{for(var m=en(this.doneListeners),k=m.next();!k.done;k=m.next())p=k.value,this.doneListeners.delete(p)}catch(t){a={error:t}}finally{try{k&&!k.done&&(s=m.return)&&s.call(m)}finally{if(a)throw a.error}}this.state.configuration.forEach((function(t){var e,n;try{for(var r=en(t.definition.exit),o=r.next();!o.done;o=r.next()){var i=o.value;f.exec(i,f.state)}}catch(t){e={error:t}}finally{try{o&&!o.done&&(n=r.return)&&n.call(r)}finally{if(e)throw e.error}}})),this.children.forEach((function(t){xn(t.stop)&&t.stop()}));try{for(var w=en(an(this.delayedEventsMap)),b=w.next();!b.done;b=w.next()){var S=b.value;this.clock.clearTimeout(this.delayedEventsMap[S])}}catch(t){c={error:t}}finally{try{b&&!b.done&&(u=w.return)&&u.call(w)}finally{if(c)throw c.error}}return this.scheduler.clear(),this.initialized=!1,this.status=Lr.Stopped,function(t){Ir.delete(t)}(this.sessionId),this},t.prototype.batch=function(t){var e=this;if(this.status===Lr.NotStarted&&this.options.deferEvents);else if(this.status!==Lr.Running)throw new Error(t.length+' event(s) were sent to uninitialized service "'+this.machine.id+'". Make sure .start() is called for this service, or set { deferEvents: true } in the service options.');this.scheduler.schedule((function(){var n,r,o=e.state,i=!1,a=[],s=function(t){var n=Ln(t);e.forward(n),o=br(e,(function(){return e.machine.transition(o,n)})),a.push.apply(a,rn(o.actions.map((function(t){return n=o,r=(e=t).exec,Ze(Ze({},e),{exec:void 0!==r?function(){return r(n.context,n.event,{action:e,state:n,_event:n._event})}:void 0});var e,n,r})))),i=i||!!o.changed};try{for(var c=en(t),u=c.next();!u.done;u=c.next())s(u.value)}catch(t){n={error:t}}finally{try{u&&!u.done&&(r=c.return)&&r.call(c)}finally{if(n)throw n.error}}o.changed=i,o.actions=a,e.update(o,Ln(t[t.length-1]))}))},t.prototype.sender=function(t){return this.send.bind(this,t)},t.prototype.nextState=function(t){var e=this,n=Ln(t);if(0===n.name.indexOf(Hn)&&!this.state.nextEvents.some((function(t){return 0===t.indexOf(Hn)})))throw n.data.data;return br(this,(function(){return e.machine.transition(e.state,n)}))},t.prototype.forward=function(t){var e,n;try{for(var r=en(this.forwardTo),o=r.next();!o.done;o=r.next()){var i=o.value,a=this.children.get(i);if(!a)throw new Error("Unable to forward event '"+t+"' from interpreter '"+this.id+"' to nonexistant child '"+i+"'.");a.send(t)}}catch(t){e={error:t}}finally{try{o&&!o.done&&(n=r.return)&&n.call(r)}finally{if(e)throw e.error}}},t.prototype.defer=function(t){var e=this;this.delayedEventsMap[t.id]=this.clock.setTimeout((function(){t.to?e.sendTo(t._event,t.to):e.send(t._event)}),t.delay)},t.prototype.cancel=function(t){this.clock.clearTimeout(this.delayedEventsMap[t]),delete this.delayedEventsMap[t]},t.prototype.exec=function(t,e,n){void 0===n&&(n=this.machine.options.actions);var r=e.context,o=e._event,i=t.exec||tr(t.type,n),a=xn(i)?i:i?i.exec:t.exec;if(a)try{return a(r,o.data,{action:t,state:this.state,_event:o})}catch(t){throw this.parent&&this.parent.send({type:"xstate.error",data:t}),t}switch(t.type){case zn:var s=t;if("number"==typeof s.delay)return void this.defer(s);s.to?this.sendTo(s._event,s.to):this.send(s._event);break;case Fn:this.cancel(t.sendId);break;case Bn:var c=t.activity;if(!this.state.activities[c.id||c.type])break;if(c.type===Rn.Invoke){var u=Dn(c.src),f=this.machine.options.services?this.machine.options.services[u.type]:void 0,l=c.id,h=c.data,p="autoForward"in c?c.autoForward:!!c.forward;if(!f)return;var d=h?kn(h,r,o):void 0,y=xn(f)?f(r,o.data,{data:d,src:u}):f;wn(y)?this.spawnPromise(Promise.resolve(y),l):xn(y)?this.spawnCallback(y,l):An(y)?this.spawnObservable(y,l):Cn(y)&&this.spawnMachine(d?y.withContext(d):y,{id:l,autoForward:p})}else this.spawnActivity(c);break;case qn:this.stopChild(t.activity.id);break;case Gn:var v=t.label,g=t.value;v?this.logger(v,g):this.logger(g)}},t.prototype.removeChild=function(t){this.children.delete(t),this.forwardTo.delete(t),delete this.state.children[t]},t.prototype.stopChild=function(t){var e=this.children.get(t);e&&(this.removeChild(t),xn(e.stop)&&e.stop())},t.prototype.spawn=function(t,e,n){if(wn(t))return this.spawnPromise(Promise.resolve(t),e);if(xn(t))return this.spawnCallback(t,e);if(function(t){try{return"function"==typeof t.send}catch(t){return!1}}(r=t)&&"id"in r)return this.spawnActor(t);if(An(t))return this.spawnObservable(t,e);if(Cn(t))return this.spawnMachine(t,Ze(Ze({},n),{id:e}));throw new Error('Unable to spawn entity "'+e+'" of type "'+y(t)+'".');var r},t.prototype.spawnMachine=function(e,n){var r=this;void 0===n&&(n={});var o=new t(e,Ze(Ze({},this.options),{parent:this,id:n.id||e.id})),i=Ze(Ze({},Mr),n);i.sync&&o.onTransition((function(t){r.send(Yn,{state:t,id:o.id})}));var a=o;return this.children.set(o.id,a),i.autoForward&&this.forwardTo.add(o.id),o.onDone((function(t){r.removeChild(o.id),r.send(Ln(t,{origin:o.id}))})).start(),a},t.prototype.spawnPromise=function(t,e){var n=this,r=!1;t.then((function(t){r||(n.removeChild(e),n.send(Ln(ur(e,t),{origin:e})))}),(function(t){if(!r){n.removeChild(e);var o=fr(e,t);try{n.send(Ln(o,{origin:e}))}catch(t){n.devTools&&n.devTools.send(o,n.state),n.machine.strict&&n.stop()}}}));var o={id:e,send:function(){},subscribe:function(e,n,r){var o=function(t,e,n){if("object"===y(t))return t;var r=function(){};return{next:t,error:e||r,complete:n||r}}(e,n,r),i=!1;return t.then((function(t){i||(o.next(t),i||o.complete())}),(function(t){i||o.error(t)})),{unsubscribe:function(){return i=!0}}},stop:function(){r=!0},toJSON:function(){return{id:e}}};return this.children.set(e,o),o},t.prototype.spawnCallback=function(t,e){var n,r=this,o=!1,i=new Set,a=new Set;try{n=t((function(t){a.forEach((function(e){return e(t)})),o||r.send(Ln(t,{origin:e}))}),(function(t){i.add(t)}))}catch(t){this.send(fr(e,t))}if(wn(n))return this.spawnPromise(n,e);var s={id:e,send:function(t){return i.forEach((function(e){return e(t)}))},subscribe:function(t){return a.add(t),{unsubscribe:function(){a.delete(t)}}},stop:function(){o=!0,xn(n)&&n()},toJSON:function(){return{id:e}}};return this.children.set(e,s),s},t.prototype.spawnObservable=function(t,e){var n=this,r=t.subscribe((function(t){n.send(Ln(t,{origin:e}))}),(function(t){n.removeChild(e),n.send(Ln(fr(e,t),{origin:e}))}),(function(){n.removeChild(e),n.send(Ln(ur(e),{origin:e}))})),o={id:e,send:function(){},subscribe:function(e,n,r){return t.subscribe(e,n,r)},stop:function(){return r.unsubscribe()},toJSON:function(){return{id:e}}};return this.children.set(e,o),o},t.prototype.spawnActor=function(t){return this.children.set(t.id,t),t},t.prototype.spawnActivity=function(t){var e=this.machine.options&&this.machine.options.activities?this.machine.options.activities[t.type]:void 0;if(e){var n=e(this.state.context,t);this.spawnEffect(t.id,n)}},t.prototype.spawnEffect=function(t,e){this.children.set(t,{id:t,send:function(){},subscribe:function(){return{unsubscribe:function(){}}},stop:e||void 0,toJSON:function(){return{id:t}}})},t.prototype.attachDev=function(){var t=void 0!==V||void 0!==V?V:"undefined"!=typeof global?global:void 0;if(this.options.devTools&&t&&t.__REDUX_DEVTOOLS_EXTENSION__){var e="object"===y(this.options.devTools)?this.options.devTools:void 0;this.devTools=t.__REDUX_DEVTOOLS_EXTENSION__.connect(Ze(Ze({name:this.id,autoPause:!0,stateSanitizer:function(t){return{value:t.value,context:t.context,actions:t.actions}}},e),{features:Ze({jump:!1,skip:!1},e?e.features:void 0)}),this.machine),this.devTools.init(this.state)}},t.prototype.toJSON=function(){return{id:this.id}},t.prototype[Tn]=function(){return this},t.defaultOptions=function(t){return{execute:!0,deferEvents:!0,clock:{setTimeout:function(t){function e(e,n){return t.apply(this,arguments)}return e.toString=function(){return t.toString()},e}((function(t,e){return setTimeout(t,e)})),clearTimeout:function(t){function e(e){return t.apply(this,arguments)}return e.toString=function(){return t.toString()},e}((function(t){return clearTimeout(t)}))},logger:t.console.log.bind(console),devTools:!1}}(void 0!==V?V:global),t.interpret=Br,t}();function Dr(t,e){var n=function(t){return On(t)?Ze(Ze({},Mr),{name:t}):Ze(Ze(Ze({},Mr),{name:In()}),t)}(e);return function(e){return e?e.spawn(t,n.name,n):Er(t,n.name)}(wr[wr.length-1])}function Br(t,e){return new jr(t,e)}var qr=["context","guards","actions","activities","services","delays","state","autoStart"],Ur=function(t){var e=null;switch(t.initial||t.routerEntryState){case ue:e=fe;break;case fe:e=le;break;case le:e=he;break;case he:e=pe;break;case pe:e=de;break;default:e=ce}return e},zr=function(t,e){var r=e.logger,i=e.hooks,a=e.actions,s=Dr(function(t,e){var r=e.logger,i=e.hooks,a=e.actions;try{var s;return Cr({id:"router",initial:Ur(t),context:o({entryPoints:[]},t),on:n({},Fe,ge),states:(s={},n(s,ce,{entry:["onEntryPointsRouting"],always:[{target:fe,cond:"isSkipRouteContext"},{target:ue}]}),n(s,ue,{invoke:{src:"routeContext",onDone:{target:ye,actions:[sr({state:function(t){return ue}}),"onEntryPointsRouteSucc"]},onError:{target:fe,actions:"onEntryPointsRouteErr"}}}),n(s,fe,{invoke:{src:"routeHook",onDone:{target:ye,actions:[sr({state:function(t){return fe}}),"onEntryPointsRouteSucc"]},onError:{target:le,actions:"onEntryPointsRouteErr"}}}),n(s,le,{invoke:{src:"routeStorage",onDone:{target:ye,actions:[sr({state:function(t){return le}}),"onEntryPointsRouteSucc"]},onError:{target:he,actions:"onEntryPointsRouteErr"}}}),n(s,he,{invoke:{src:"routeLB",onDone:{target:ye,actions:[sr({state:function(t){return he}}),"onEntryPointsRouteSucc"]},onError:{target:pe,actions:"onEntryPointsRouteErr"}}}),n(s,pe,{invoke:{src:"routeWhiteList",onDone:{target:ye,actions:[sr({state:function(t){return pe}}),"onEntryPointsRouteSucc"]},onError:{target:de,actions:"onEntryPointsRouteErr"}}}),n(s,ye,{entry:["onEntryPointsRoute"],always:{actions:[ar((function(t,e){return{type:_e,data:{event:e,state:ye,entryState:t.state,entryPoints:t.entryPoints.slice(0),options:t.options}}}))],target:ve}}),n(s,de,{entry:["onEntryPointsRouteFail"],always:{actions:[ar((function(t,e){return{type:_e,data:{event:e,state:de,entryState:t.state,entryPoints:[],options:t.options}}}))],target:ve}}),n(s,ge,{entry:["onEntryPointsRouteRevoke"],always:{actions:[],target:ve}}),n(s,ve,{entry:[ar((function(t,e){return{type:_e,data:{event:e,state:ve}}})),"onEntryPointsRouteClose"],type:"final"}),s)},{actions:{onEntryPointsRouting:sr((function(t,e){r.info("即将开始获取路由操作...","Router State: ".concat(ce,"，"),"Event: ".concat(e.type,"。"));var n=i.execute("onEntryPointsRouting",t,e);return o(o({},t),n)})),onEntryPointsRouteSucc:sr((function(t,e){var n=e.data;if(!n)return o(o({},t),{},{routeErrors:null,entryPoints:[]});var r=i.execute("onEntryPointsRouteSucc",t,e);return o(o(o({},t),r),{},{routeErrors:null,entryPoints:n})})),onEntryPointsRouteErr:sr((function(t,e){var n=i.execute("onEntryPointsRouteErr",t,e);return o(o(o({},t),n),{},{routeErrors:e.data,entryPoints:[]})})),onEntryPointsRoute:sr((function(t,e){r.info("接入点路由表已获取。","Router State: ".concat(ye,"，"),"Event: ".concat(JSON.stringify(e.data),"。"));var n=i.execute("onEntryPointsRoute",t,e);return o(o({},t),n)})),onEntryPointsRouteFail:sr((function(t,e){r.info("获取路由操作失败！","Router State: ".concat(de),"失败原因：".concat(e.data,"。"));var n=i.execute("onEntryPointsRouteFail",t,e);return o(o({},t),n)})),onEntryPointsRouteRevoke:sr((function(t,e){r.info("获取路由操作已终止。","Router State: ".concat(ge),"Event: ".concat(e.type,"。"));var n=i.execute("onEntryPointsRouteRevoke",t,e);return o(o({},t),n)})),onEntryPointsRouteClose:sr((function(t,e){r.info("获取路由操作已结束。","Router State: ".concat(ve),"Event: ".concat(e.type,"。"));var n=i.execute("onEntryPointsRouteClose",t,e);return o(o({},t),n)}))},activities:{},guards:{isSkipRouteContext:function(t,e){var n=t.entryPoints;return!n||n.length<=0}},services:{routeContext:function(t,e){r.info("读取上下文中路由信息。","Router State: ".concat(ue,"，"),"Event: ".concat(e.type,"。"));var n=t.entryPoints,o=t.excludes;return Fr(n,void 0===o?[]:o,r)},routeHook:function(t,e){return r.info("执行用户注册的 beforeRoute 钩子函数，并将其返回值作为路由信息。","Router State: ".concat(fe,"，"),"Event: ".concat(e.type,"。")),a.execute("routeHook",t,e).then((function(e){var n=t.excludes;return Fr(e,void 0===n?[]:n,r)}))},routeStorage:function(t,e){return r.info("读取 storage 中缓存的值作为路由信息。","Router State: ".concat(le,"，"),"Event: ".concat(e.type,"。")),a.execute("routeStorage",t,e).then((function(e){var n=t.excludes;return Fr(e,void 0===n?[]:n,r)}))},routeLB:function(t,e){return r.info("获取 lb 服务提供的路由信息。","Router State: ".concat(he,"，"),"Event: ".concat(e.type,"。")),a.execute("routeLB",t,e).then((function(e){var n=t.excludes;return Fr(e,void 0===n?[]:n,r)}))},routeWhiteList:function(t,e){return r.info("读取路由白名单。","Router State: ".concat(pe,"，"),"Event: ".concat(e.type,"。")),a.execute("routeWhiteList",t,e).then((function(e){var n=t.excludes;return Fr(e,void 0===n?[]:n,r)}))}}})}catch(t){var c=new Qe(t.message);throw r.error(c),c}}(t,{logger:r,hooks:i,actions:a}));return s.subscribe((function(t){!1!==t.changed&&r.trace("Pike Router Machine,","Current State: ".concat(t.value,"。"))})).unsubscribe,s};function Fr(t,e,n){yt(t)&&(t=[]),Et(t)||(t=[t]);var r=new Map,o=new Map;t.forEach((function(t){e.find((function(e){return e.domain===t.domain}))||r.set(t.domain,t),o.set(t.domain,t)}));var i=Array.from(o.values()),a=Array.from(r.values());return n.info("对获取到的路由进行去重操作！","validEntryPoints：".concat(JSON.stringify(a),"，"),"EntryPoints：".concat(JSON.stringify(i),"，"),"excludes： ".concat(JSON.stringify(e),"。")),a.length>0?Promise.resolve(a):Promise.reject(new Error("After de duplication, no valid entry points was found."))}var Vr=["options"],Jr=function(t,e){var r=e.logger,i=e.hooks,a=e.actions,s=null,c=t.options,u=Ft(t,Vr),f=null;try{var l,h,p,d;f=Cr({id:"connection",initial:me,context:{options:{}},on:(l={},n(l,Fe,Re),n(l,Ue,Te),n(l,Ve,Ae),l),states:(d={},n(d,me,{entry:["beforeOpen"],after:[{delay:"getOpenDelayTime",target:be}],invoke:{src:"open",onDone:{target:ke,actions:"onOpenSucc"},onError:{target:we,actions:"onOpenErr"}}}),n(d,be,{entry:["onOpenTimeout"],always:{target:we}}),n(d,we,{entry:["onOpenFail"],always:{target:Re}}),n(d,ke,{entry:["onOpen",ar((function(t,e){return{type:Ne,data:{event:e,state:ke,entryPoint:t.entryPoint}}}))],on:(h={},n(h,je,[{target:Se}]),n(h,ze,{target:Ce}),h)}),n(d,Oe,{entry:["onLoginDenied",ar((function(t,e){return{type:Ne,data:{event:e,state:Oe,entryPoint:t.entryPoint,options:t.options}}}))],always:[{target:Ce}]}),n(d,xe,{entry:["onLoginTimeout"],always:[{target:Se,cond:"isLoginNotExceeded"},{target:Ee,actions:["onLoginExceed"]}]}),n(d,Ee,{entry:["onLoginFail"],on:(p={},n(p,Be,[{target:Oe}]),n(p,De,[{target:xe}]),p)}),n(d,Se,{entry:["beforeLogin"],after:[{delay:"getLoginDelayTime",target:xe}],invoke:{src:"login",onDone:{target:Pe,actions:["onLoginSucc","onLogin"]},onError:{target:Ee,actions:"onLoginErr"}}}),n(d,Pe,{entry:["onConnectionReady",ar((function(t,e){return{type:Ne,data:{event:e,state:Pe,entryPoint:t.entryPoint,options:t.options}}}))],on:n({},ze,{target:Re})}),n(d,Re,{entry:["onConnectionRevoke"],always:{target:Ce}}),n(d,Te,{entry:["onConnectionDisconnect",ar((function(t,e){return{type:Ue,data:{event:e,state:Te,entryPoint:t.entryPoint}}}))],always:{target:Ce}}),n(d,Ae,{entry:["onConnectionRestart",ar((function(t,e){return{type:Ve,data:{event:e,state:Ae,entryPoint:t.entryPoint}}}))],always:{target:Ce}}),n(d,Ce,{entry:["onConnectionClose",ar((function(t,e){return{type:Ne,data:{event:s.state.event||e,state:Ce,entryPoint:t.entryPoint}}}))],type:"final"}),d)},{actions:{onOpenSucc:sr((function(t,e){var n=t.entryPoint;r.info("连接建立成功！","EntryPoint：".concat(JSON.stringify(n),"。"));var a=i.execute("onOpenSucc",t,e);return o(o({},t),a)})),onOpenErr:sr((function(t,e){var n=t.entryPoint;r.warn("连接建立失败！","EntryPoint：".concat(JSON.stringify(n),"。"));var a=i.execute("onOpenErr",t,e);return o(o({},t),a)})),beforeOpen:sr((function(t,e){var n=t.entryPoint,a=i.execute("beforeOpen",t,e);return r.info("执行用户注册的 beforeOpen 钩子函数。","EntryPoint：".concat(JSON.stringify(n),"，"),"Connection State: ".concat(me,"，"),"Event: ".concat(e.type,"。")),o(o({},t),a)})),onOpen:sr((function(t,e){var n=t.entryPoint,a=i.execute("onOpen",t,e,s);return r.info("连接已建立！","EntryPoint：".concat(JSON.stringify(n),"，"),"Connection State: ".concat(ke,"，"),"Event: ".concat(e.type,"。")),o(o({},t),a)})),onOpenTimeout:sr((function(t,e){var n=t.entryPoint,a=t.options,s=i.execute("onOpenTimeout",t,e);return r.info("连接建立超时！","超时时间为：".concat(a.timeout,"，"),"EntryPoint：".concat(JSON.stringify(n),"，"),"Connection State: ".concat(be,"，"),"Event: ".concat(e.type,"。")),o(o({},t),s)})),onOpenFail:sr((function(t,e){var n=t.entryPoint,a=i.execute("onOpenFail",t,e);return r.warn("连接无法建立！","EntryPoint：".concat(JSON.stringify(n),"，"),"Connection State: ".concat(we,"，"),"Event: ".concat(e.type,"。")),o(o({},t),a)})),onLoginSucc:sr((function(t,e){var n=t.entryPoint,a=i.execute("onLoginSucc",t,e);return r.info("连接鉴权成功！","EntryPoint：".concat(JSON.stringify(n),"。")),o(o({},t),a)})),onLoginErr:sr((function(t,e){var n=t.entryPoint,a=t.retriesOfLogin,s=null,c=e.data;return c instanceof He||(c instanceof Xe?r.warn("业务服务器拒绝建立连接！","EntryPoint：".concat(JSON.stringify(n))):(s=i.execute("onLoginErr",t,e),r.warn("连接鉴权出错！","EntryPoint：".concat(JSON.stringify(n)),"retriesOfLogin： ".concat(a,"。")))),o(o({},t),s)})),onLoginTimeout:sr((function(t,e){var n=t.entryPoint,a=t.retriesOfLogin;r.info("连接鉴权超时！","EntryPoint：".concat(JSON.stringify(n),"，"),"Connection State: ".concat(xe,"，"),"Event: ".concat(e.type),"retriesOfLogin： ".concat(a,"。"));var s=i.execute("onLoginTimeout",t,e);return o(o({},t),s)})),beforeLogin:sr((function(t,e){var n=t.entryPoint,a=i.execute("beforeLogin",t,e);return r.info("执行用户注册的 beforeLogin 钩子函数。","EntryPoint：".concat(JSON.stringify(n),"，"),"Connection State: ".concat(Se,"，"),"Event: ".concat(e.type,"。")),o(o({},t),a)})),onLogin:sr((function(t,e){var n=t.entryPoint,a=i.execute("onLogin",t,e);return r.info("连接鉴权已通过！","EntryPoint：".concat(JSON.stringify(n),"，"),"Connection State: ".concat(Se,"，"),"Event: ".concat(e.type,"。")),o(o({},t),a)})),onLoginFail:sr((function(t,e,n){var a=t.entryPoint,c=(t.options,t.retriesOfLogin),u=null,f=e.data;return f instanceof He?s.send({type:De,data:f}):(f instanceof Xe?s.send({type:Be,data:f}):(r.info("连接鉴权出错！","EntryPoint：".concat(JSON.stringify(a),"，"),"Connection State: ".concat(Ee,"，"),"Event: ".concat(e.type),"retriesOfLogin： ".concat(c,"。")),s.send({type:Fe,data:f}),e.data=new $e("连接鉴权出错，超出最大重试次数!")),u=i.execute("onLoginFail",t,e)),o(o({},t),u)})),onLoginExceed:sr((function(t,e){var n=i.execute("onLoginExceed",t,e);return o(o({},t),n)})),onLoginDenied:sr((function(t,e){var n=t.entryPoint,a=i.execute("onLoginDenied",t,e);return r.info("连接鉴权被拒绝！","EntryPoint：".concat(JSON.stringify(n),"，"),"Connection State: ".concat(Oe,"。")),o(o({},t),a)})),onConnectionReady:sr((function(t,e){var n=t.entryPoint;r.info("Connection is getting ready.","EntryPoint：".concat(JSON.stringify(n),","),"Connection State: ".concat(Pe,","),"Event: ".concat(e.type,"。"));var a=i.execute("onConnectionReady",t,e);return o(o({},t),a)})),onConnectionRevoke:sr((function(t,e){var n=t.entryPoint;r.warn("连接已终止！","EntryPoint：".concat(JSON.stringify(n),"，"),"Connection State: ".concat(Re,"，"),"Event: ".concat(e.type,"。"));var a=i.execute("onConnectionRevoke",t,e);return o(o({},t),a)})),onConnectionDisconnect:sr((function(t,e){var n=t.entryPoint;r.warn("连接已断开！","EntryPoint：".concat(JSON.stringify(n),"，"),"Connection State: ".concat(Te,"，"),"Event: ".concat(e.type,"。"));var a=i.execute("onConnectionDisconnect",t,e);return o(o({},t),a)})),onConnectionRestart:sr((function(t,e){var n=t.entryPoint;r.warn("服务端强制重新建连！","EntryPoint：".concat(JSON.stringify(n),"，"),"Connection State: ".concat(Ae,"，"),"Event: ".concat(e.type,"。"));var a=i.execute("onConnectionRestart",t,e);return o(o({},t),a)})),onConnectionClose:sr((function(t,e,n){var a=t.entryPoint;r.warn("连接已关闭！","EntryPoint：".concat(JSON.stringify(a),"，"),"Connection State: ".concat(Ce,"，"),"Event: ".concat(e.type,"。"));var s=e;if(!e.type){var c=n.state,u=(c.value,c.history),f=void 0===u?{}:u,l=c.event,h=void 0===l?{}:l;s=h,h.type||(s=f.event)}var p=i.execute("onConnectionClose",t,s);return o(o({},t),p)}))},activities:{},guards:{isLoginNotExceeded:function(t,e){return t.retriesOfLogin<=t.options.maxRetriesOfMessage}},services:{open:function(t,e){return a.execute("open",t,e,s).then((function(e,n){return qt(t,n),e})).catch((function(t){throw r.warn("打开连接失败，失败原因:",t),t})).finally((function(){if(s.state.value!==me){var n="在与连接点握手建立连接的时收到REVOKE指令！需强行终止建连并准备回收资源...";r.warn(n),e.data=new Error(n),i.execute("onConnectionClose",t,e)}}))},login:function(t,e){return t.retriesOfLogin+=1,a.execute("login",t,e).catch((function(t){throw s.state.value!==Se&&r.warn("登录失败，失败原因:",t&&t.message),t}))}},delays:{getOpenDelayTime:function(t,e){return t.options.timeout||Je.timeout},getLoginDelayTime:function(t,e){return t.options.ackTimeout||Je.ackTimeout}}})}catch(t){var y=new Qe(t.message);throw r.error(y),y}return(s=Dr(f.withContext(o({entryPoint:null,socket:null,retriesOfLogin:0,analytics:{},options:o({timeout:Je.timeout,ackTimeout:Je.ackTimeout,maxRetriesOfMessage:4},c)},u)))).subscribe((function(t){!1!==t.changed&&r.trace("Pike Connection Machine,","Current State: ".concat(t.value,","),"EntryPoint: ".concat(t.context.entryPoint))})).unsubscribe,s},Gr=["options"],Wr=["options"],Kr=function(t){return function(e,n){var r=[];Et(n)?r=n:r.push(n),t.log.apply(t,[e].concat(Vt(r)))}},Hr=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.options,n=void 0===e?{}:e,r=Ft(t,Gr);return o({retriesOfReconnection:0,connection:null,connections:[],routerEntryState:null,entryPoints:[],usedEntryPoints:[],allEntryPoints:[],isLoginDenied:!1,backoff:new Jt({min:n.coolingTimeOfReconnection||Je.coolingTimeOfReconnection,max:n.maxCoolingTimeOfReconnection||Je.maxCoolingTimeOfReconnection,factor:10,jitter:.1}),room:{},analytics:{},options:o(o({},Je),n)},r)},Xr=function(t,e){var r={},i=function(t){var e=t.logger,n=t.autoStart,r=t.hooks,o=t.actions;return e||(t.logger=console),Z(n)||(t.autoStart=!0),r||(t.hooks=new Ke),o||(t.actions=new We),t}(e),a=i.logger,s=i.state,c=i.autoStart,u=i.hooks,f=i.actions,l=null;try{l=Cr.apply(void 0,Vt(function(t,e,r,i,a,s){var c,u,f,l,h,p=t.bizId,d=t.env,y=t.deviceInfo,v=t.options,g="超出最大重连次数或者超出最小存活时间进而导致关闭！";return[{initial:Wt,context:Hr(t),on:(c={},n(c,Fe,ne),n(c,Ve,oe),c),states:(h={},n(h,Wt,{entry:["initial"],on:n({},"start",{target:Kt})}),n(h,Kt,{entry:["onStart"],always:{target:Xt}}),n(h,Ht,{entry:["onPending"],always:{target:Xt}}),n(h,Xt,{entry:["onRouting"],on:(u={},n(u,_e,{actions:["route"]}),n(u,"routed",{actions:["onRoute"],target:Yt}),n(u,Ie,{target:Qt}),u)}),n(h,Yt,{entry:["onConnecting"],on:(f={},n(f,Ne,{actions:["compete"]}),n(f,ze,{target:ee}),n(f,Le,{actions:["onCompete"],target:Zt}),n(f,Me,{actions:["onCompeteFail"],target:Xt}),f)}),n(h,Qt,{entry:["onRouteFail"],always:{target:$t}}),n(h,$t,{entry:["onConnectFail"],always:{target:ie}}),n(h,Zt,{entry:["onConnect"],always:{target:te}}),n(h,te,{entry:["onReady"],exit:["onReadyExit"],on:(l={},n(l,qe,{actions:["updateContext"]}),n(l,Ue,{target:re}),n(l,Ve,oe),l)}),n(h,re,{entry:["onDisconnect"],always:{target:ie}}),n(h,ie,{entry:["onReconnect"],always:[{target:ae,cond:"isNotExceeded"},{target:ee,actions:["onReconnectExceed"]}]}),n(h,ae,{entry:["onSleep"],after:[{delay:"getDelayTime",target:se}],on:n({},"wakeup",[{target:se}])}),n(h,se,{entry:["onSleepEnd"],always:[{target:Ht}]}),n(h,oe,{entry:["onRestart"],always:{target:Ht}}),n(h,ne,{entry:["onRevoke"],always:{target:ee}}),n(h,ee,{entry:["onClose"],type:"final"}),h)},{actions:{initial:function(t,e){r.service.send({type:"start",data:e.data})},onStart:sr((function(t,e){s.info("开始启动...","State: ".concat(Kt,"，"),"Event: ".concat(e.type));var n=i.execute("onStart",t,e);return o(o({},t),n)})),onPending:sr((function(t,e){s.info("准备开始...","State: ".concat(Ht,"，"),"Event: ".concat(e.type));var n=i.execute("onPending",t,e);return o(o({},t),n)})),onRouting:sr((function(t,e){var n=t.routerEntryState,r=t.entryPoints,c=t.usedEntryPoints,u=t.options;s.info("进入竞争态，即将开始获取路由跑马竞争。","State: ".concat(Xt,"，"),"Event: ".concat(e.type||"NONE","，"),"routerEntryState: ".concat(n,"，"),"entryPoints：".concat(r,"。"));var f=i.execute("onRouting",t,e);return o(o(o({},t),f),{},{ref:zr({bizId:p,env:d,deviceInfo:y,options:u,initial:n,entryPoints:r,excludes:c},{logger:s,hooks:i,actions:a})})})),route:sr((function(t,e){var n=e.data,i=n.state,a=n.entryState,s=n.entryPoints,c=n.options,u=o(o({},t),{},{options:o(o({},v),c),entryPoints:s||[],routerEntryState:a,isRouteFailed:i===de});return i===de||i===ye?u:(i===ve&&(t.ref=null),t.isRouteFailed?r.service.send({type:Ie,data:e.data}):r.service.send({type:"routed",data:e.data}),o(o({},t),{},{isRouteFailed:!1}))})),onRoute:sr((function(t,e){var n=i.execute("onRoute",t,e);return o(o({},t),n)})),onConnecting:sr((function(t,e){var n=t.options,c=t.bizId,u=t.entryPoints,f=t.usedEntryPoints,l=t.allEntryPoints,h=t.routerEntryState,p=n.maxParallelSockets,v=[].concat(Vt(f),Vt(u)),g=new Map;[].concat(Vt(l),Vt(u)).forEach((function(t){g.has(t.domain)||g.set(t.domain,t)}));var m=1;h===he&&M(p)&&(m=Math.max(1,p)),s.info("即将开始跑马建连...","State: ".concat(Yt,"，"),"Event: ".concat(e.type||"NONE","，"),"当前获取路由方式：".concat(h,"，"),"当前获得的接入点为：".concat(JSON.stringify(u)),"当前并发连接数为：".concat(m,"，"),"当前允许的最大并发连接数为：".concat(p,"。"));var k=u.splice(0,m);return k.length<=0?(r.service.send({type:Me,data:e.data}),o(o({},t),{},{routerEntryState:h,entryPoints:[],connections:[]})):o(o({},t),{},{routerEntryState:h,entryPoints:u,connections:k.map((function(t){return{entryPoint:t,ref:Jr({bizId:c,env:d,deviceInfo:y,options:n,entryPoint:t},{logger:s,hooks:i,actions:a})}})),usedEntryPoints:v,allEntryPoints:Array.from(g.values())})})),compete:sr((function(t,e){var n=e.data,c=n.state,u=n.entryPoint,f=n.options,l=t.connections,h=t.routerEntryState,v=t.entryPoints,g=t.options,m=t.isLoginDenied,k=t.connection,b=-1,S=null,E=m;switch(s.debug("收到子连接发来的消息。","Connection State: ".concat(c,"，"),"Event: ".concat(e.type||"NONE","，"),"接入点为：".concat(JSON.stringify(u),"。")),c){case Oe:l.forEach((function(t){t.ref&&t.ref.send(Fe)})),v.splice(0,v.length),E=!0;break;case Ce:case Re:if(k&&u===k.entryPoint){k=null;var x=l.find((function(t){return t.entryPoint!==u&&t.ref.state.matches(ke)}));x?(k=x,x.ref.send(je),s.debug("推选的优胜连接已关闭！我们已重新推选出优胜者，并通知其去进行登录鉴权操作!","重新推选的优胜者的EntryPoint：".concat(JSON.stringify(x.ref._state.context.entryPoint),"，"),"connections：当前剩余在队列中的连接还有".concat(JSON.stringify(l),"。"))):s.debug("推选的优胜连接已关闭！后续我们会重新推选!","EntryPoint：".concat(JSON.stringify(u),"，"),"Connection State: ".concat(c,"，"),"Event: ".concat(e.type,"。")),t.connection=k}(b=l.findIndex((function(t){return t.entryPoint===u})))>-1&&l.splice(b,1),s.debug("参与竞争的连接已关闭！","剩余的全部接入点EntryPoints：".concat(JSON.stringify(v),"，"),"connections：当前剩余在队列中的连接还有".concat(JSON.stringify(l),"。")),(S=w(v.splice(0,1),1)[0])&&!E&&(l.push({entryPoint:S,ref:Jr({bizId:p,env:d,deviceInfo:y,options:g,entryPoint:S},{logger:s,hooks:i,actions:a})}),s.debug("我们接着放马(".concat(JSON.stringify(S),")进行竞赛！"),"剩余的全部接入点EntryPoints：".concat(JSON.stringify(v),"，"),"connections：当前剩余在队列中的连接还有".concat(JSON.stringify(l),"。")));break;case ke:(b=l.findIndex((function(t){return t.entryPoint===u})))>-1?k?h===he?s.debug("很遗憾在您之前我们已成功推选了优胜者！请您后续尽快进行连接关闭操作！","EntryPoint：".concat(JSON.stringify(u),"，"),"Connection State: ".concat(c,"，"),"Event: ".concat(e.type,"，"),"当前环境支持Storage并且当前接入点是从LB中获取的。"):s.debug("很遗憾在您之前我们已成功推选了优胜者！请您先维持连接一段时间，如果后续优胜者鉴权失败或者连接断开的话您还有机会被重新推选为优胜者，一旦进入稳定态我们会通知您关闭连接！","EntryPoint：".concat(JSON.stringify(u),"，"),"Connection State: ".concat(c,"，"),"Event: ".concat(e.type,"，"),"当前环境支持有可能不支持Storage或者当前接入点可能不是从LB中获取的。"):(k=l[b],t.connection=k,k.ref.send(je),s.debug("当前竞争态中优胜者已产生！已通知其尽快进行登录鉴权操作！","EntryPoint：".concat(JSON.stringify(u),"，"),"Connection State: ".concat(c,"，"),"Event: ".concat(e.type,"。"))):s.warn("您当前没有在我们维持的连接列表中，对于游离的连接我们会记录下您的信息！","EntryPoint：".concat(JSON.stringify(u)),"Connection State: ".concat(c),"Event: ".concat(e.type));break;case Pe:(b=l.findIndex((function(t){return t.entryPoint===u})))>-1?(k=l.splice(b,1)[0],t.connection=k,l.forEach((function(t){t.ref&&t.ref.send(Fe)})),v.splice(0,v.length),s.debug("恭喜我们的优胜者通过鉴权，我们即将进入稳定态，在此之前我们已经通知了尚未关闭的连接进行关闭操作。","EntryPoint：".concat(JSON.stringify(u),"，"),"Connection State: ".concat(c,"，"),"Event: ".concat(e.type))):s.warn("您当前没有在我们维持的连接列表中，对于游离的连接我们会记录下您的信息！","EntryPoint：".concat(JSON.stringify(u)),"Connection State: ".concat(c),"Event: ".concat(e.type));break;default:s.debug("EntryPoint：".concat(JSON.stringify(u),"，"),"Connection State: ".concat(c,"，"),"Event: ".concat(e.type))}return s.debug("子连接发来的消息已处理完毕。","Connection State: ".concat(c,"，"),"Event: ".concat(e.type||"NONE","，"),"当前剩余的所有接入点为：".concat(JSON.stringify(v),"，"),"当前剩余的所有子连接为：".concat(JSON.stringify(l),"。")),v.length<=0&&l.length<=0&&(E?r.service.send({type:ze,data:e.data}):k?(r.service.send({type:Le,data:e.data}),s.info("跑马竞争结束！当前优胜者为".concat(JSON.stringify(k.entryPoint),"。"))):(r.service.send({type:Me,data:e.data}),s.warn("跑马竞争结束！没有找到对应优胜者！"))),o(o({},t),{},{options:o(o({},g),f),isLoginDenied:E})})),onCompete:sr((function(t,e){s.info("跑马竞争结束，即将进入稳定态...","State: ".concat(Yt,"，"),"Event: ".concat(e.type,"，"));var n=i.execute("onCompete",t,e);return o(o({},t),n)})),onCompeteFail:sr((function(t,e){s.warn("跑马竞争失败，即将重新获取路由跑马竞争。","State: ".concat(Yt,"，"),"Event: ".concat(e.type,"，"));var n=i.execute("onCompeteFail",t,e);return o(o({},t),n)})),onRouteFail:sr((function(t,e){s.warn("获取路由表失败！","State: ".concat(Qt,"，"),"Event: ".concat(e.type));var n=i.execute("onRouteFail",t,e);return o(o({},t),n)})),onConnectFail:sr((function(t,e){s.warn("跑马建连失败！","State: ".concat($t,"，"),"Event: ".concat(e.type));var n=i.execute("onConnectFail",t,e);return o(o({},t),n)})),onConnect:sr((function(t,e){var n=t.connection;s.info("建连成功！","State: ".concat(Zt,"，"),"Event: ".concat(e.type,"，"),"当前连接接入点：".concat(JSON.stringify(n)));var r=i.execute("onConnect",t,e);return o(o({},t),r)})),onReady:sr((function(t,e){s.info("进入稳定态...","State: ".concat(te,"，"),"Event: ".concat(e.type||"NONE","，"));var n=t.backoff,r=t.options;t.room,n.reset();var a=i.execute("onReady",t,e);return o(o(o({},t),a),{},{retriesOfReconnection:0,backoff:new Jt({min:r.coolingTimeOfReconnection||Je.coolingTimeOfReconnection,max:r.maxCoolingTimeOfReconnection||Je.maxCoolingTimeOfReconnection,factor:10,jitter:.1})})})),updateContext:sr((function(t,e){var n=e.data,r=n.options,i=Ft(n,Wr),a=t.options;return o(o(o({},t),i),{},{options:o(o({},a),r)})})),onReadyExit:sr((function(t,e){var n=i.execute("onReadyExit",t,e);return o(o({},t),n)})),onDisconnect:sr((function(t,e){s.info("当前连接已断开，等待重连...","State: ".concat(re,"，"),"Event: ".concat(e.type,"，"));var n=i.execute("onDisconnect",t,e);return o(o({},t),n)})),onReconnectExceed:sr((function(t,e){var n=t.options,r=n.maxRetriesOfReconnection,a=n.minAliveDuration;s.warn("超出允许的最大重试次数，即将退出此次重连流程并进入关闭流程，如果需要实现无限重连保活请手动设置 keepAlive 参数为 true 。","State: ".concat(ie,"，"),"Event: ".concat(e.type,"，"),"最大允许重连次数: ".concat(r,"，"),"最小存活时间: ".concat(a,"。")),e.data=new Error(g);var c=i.execute("onReconnectExceed",t,e);return o(o(o({},t),c),{},{allEntryPoints:[]})})),onReconnect:sr((function(t,e){var n=t.connection,r=t.retriesOfReconnection,a=t.options,c=a.maxRetriesOfReconnection,u=a.minAliveDuration,f=t.analytics,l=void 0===f?{}:f;t.isLoginDenied;var h=(l||{}).startTime,p=void 0===h?0:h;s.info("开始进行重连...","State: ".concat(ie,"，"),"Event: ".concat(e.type,"，"),"当前重连次数：".concat(r,"，"),"最大允许重连次数: ".concat(c,"，"),"当前存活时间：".concat(Date.now()-p,"，"),"最小存活时间: ".concat(u,"。"),JSON.stringify(l));var d=[];n&&n.entryPoint&&(d=[n.entryPoint]);var y=i.execute("onReconnect",t,e);return o(o(o({},t),y),{},{entryPoints:d,routerEntryState:null,connection:null,isLoginDenied:!1,usedEntryPoints:[],retriesOfReconnection:r+1})})),onSleep:sr((function(t,e){s.warn("开始休眠，进入冷却态，休眠结束后会重新开始建连...","State: ".concat(ae,"，"),"Event: ".concat(e.type));var n=i.execute("onSleep",t,e),a=t.options.maxCoolingTimeOfReconnection,c=setTimeout((function(){r.service.send({type:"wakeup",data:e.data}),s.warn("休眠结束！")}),a+100);return o(o(o({},t),n),{},{coolingTimer:c})})),onSleepEnd:sr((function(t,e){s.info("休眠结束！","State: ".concat(se,"，"),"Event: ".concat(e.type));var n=t.coolingTimer;return n&&clearTimeout(n),o(o({},t),{},{coolingTimer:null})})),onRestart:sr((function(e,n){s.info("收到服务端强制重新建连指令开始重新建连...","State: ".concat(oe,"，"),"Event: ".concat(n.type,"。"));var r=e.connection;r&&r.ref.send(ze),e=Hr(o(o({},t),{}));var a=i.execute("onRestart",e,n);return o(o({},e),a)})),onRevoke:sr((function(t,e){s.info("强制退出并进入关闭流程...","State: ".concat(ne,"，"),"Event: ".concat(e.type,"。"));var n=t.connections,r=t.entryPoints,a=t.ref;a&&(a.send(Fe),a.stop()),n&&(n.forEach((function(t){t.ref&&(t.ref.send(Fe),t.ref.stop())})),n.splice(0,n.length),r.splice(0,r.length));var c=i.execute("onRevoke",t,e);return o(o({},t),c)})),onClose:sr((function(e,n,r){var a=e,c=a.connection,u=a.backoff;c&&c.ref.send(ze),u.reset(),e=Hr(o({},t));var f=r.state;f.value;var l=f.history,h=void 0===l?{}:l,p=f.historyValue,d=f.event,y=void 0===d?{}:d,v=n.type,m=n.data,k=(void 0===m?{}:m).event||n;p.current===ie?k.data=new Error(g):v||(k=y,y.type||(k=h.event));var w=i.execute("onClose",o({},e),k);return s.warn("成功关闭，进入关闭态...","State: ".concat(ee,"，"),"Event: ".concat(n.type,"。")),o(o({},e),w)}))},activities:{},guards:{isNotExceeded:function(t,e){var n=t.retriesOfReconnection,r=t.analytics,o=r.startTime,i=void 0===o?0:o;r.origin;var a=t.options,s=a.maxRetriesOfReconnection,c=a.minAliveDuration;return a.keepAlive||n<=s||Date.now()-i<=c}},services:{},delays:{getDelayTime:function(t,e){var n=t.backoff.duration();return s.info("冷却时间为：".concat(n,"ms。"),"注：冷却时间是本次连接断开到下次开始进行重连之间的时间间隔。"),n}}}]}(t,0,r,u,f,a)))}catch(t){var h=new Qe(t.message);throw a.error(h),h}var p=w(function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},n=e.context,r=e.guards,i=e.actions,a=e.activities,s=e.services,c=e.delays,u=e.state,f=e.autoStart,l=void 0===f||f,h=Ft(e,qr),p={context:n,guards:r,actions:i,activities:a,services:s,delays:c},d=Br(t.withConfig(p,o(o({},t.context),n)),h),y=d.initialized?d.state||d.initialState:null;return d.onTransition((function(t){t.changed&&(y=t)})),l&&Promise.resolve().then((function(){d.start(u?kr.create(u):void 0)})),qt(d.machine.options.actions,i),qt(d.machine.options.services,s),[function(){return y},d.send,d]}(l,{context:t,state:s,logger:Kr(a),autoStart:c}),3),d=p[0],y=p[1],v=p[2];return r.service=v,function(t,e,n,r){t.onChange((function(t,n){try{e.trace("Pike Context：".concat(JSON.stringify(t),"，"),"Pike Previous Context：".concat(JSON.stringify(n),"。"))}catch(r){e.trace("Pike Context：",t,", Pike Previous Context：",n)}})).onTransition((function(t){t.changed&&e.trace("Pike Machine,","Current State: ".concat(t.value,"。"))})),t.isRunning=function(){return t.initialized&&t.state&&!t.state.matches(ee)},N(n.forEach)?n.forEach((function(e){e.service=t})):n.service=t,N(r.forEach)?r.forEach((function(e){e.service=t})):r.service=t}(v,a,u,f),[d,y,v]},Yr={WEAPP:"weapp",SWAN:"swan",ALIPAY:"alipay",TT:"tt",QQ:"qq",JD:"jd",MT:"mt"},Qr=o(o({NODE:"node",RN:"rn",WEB:"web"},Yr),{},{UNKNOWN:"unknown"}),$r=["wifi","2g","3g","4g","5g","cellular","unknown","none"],Zr=Object.freeze({__proto__:null,NETWORKS:$r,PLATFORMS:["mobile","ios","android","web","minip","rn","electron","node"],CONTAINER_ENVS:Qr,MINI_CONTAINER_ENVS:Yr});function to(t){if(t.__esModule)return t;var e=Object.defineProperty({},"__esModule",{value:!0});return Object.keys(t).forEach((function(n){var r=Object.getOwnPropertyDescriptor(t,n);Object.defineProperty(e,n,r.get?r:{enumerable:!0,get:function(){return t[n]}})})),e}var eo=null;function no(){return eo||("undefined"!=typeof mt&&mt.getSystemInfo?eo=Qr.MT:"undefined"!=typeof jd&&jd.getSystemInfo?eo=Qr.JD:"undefined"!=typeof qq&&qq.getSystemInfo?eo=Qr.QQ:"undefined"!=typeof tt&&tt.getSystemInfo?eo=Qr.TT:"undefined"!=typeof wx&&wx.getSystemInfo?eo=Qr.WEAPP:"undefined"!=typeof swan&&swan.getSystemInfo?eo=Qr.SWAN:"undefined"!=typeof my&&my.getSystemInfo?eo=Qr.ALIPAY:"undefined"!=typeof global&&global.__fbGenNativeModule?eo=Qr.RN:void 0!==V?eo=Qr.WEB:Qr.UNKNOWN)}var ro=Object.freeze({__proto__:null,getEnv:no,isMiniProgram:function(){var t=no();return t!==Qr.WEB&&t!==Qr.UNKNOWN},isWeb:function(){return no()===Qr.WEB},isNode:function(){return!1}}),oo={onSocketOpen:!0,onSocketError:!0,onSocketMessage:!0,onSocketClose:!0,onNetworkStatusChange:!0,setStorageSync:!0,getStorageSync:!0,getStorageInfoSync:!0,removeStorageSync:!0,clearStorageSync:!0,getSystemInfoSync:!0,getExtConfigSync:!0,getLogManager:!0,onMemoryWarning:!0,reportMonitor:!0,reportAnalytics:!0,onError:!0,onAppShow:!0,onAppHide:!0,offError:!0,offAppShow:!0,offAppHide:!0,onUnhandledRejection:!0,offUnhandledRejection:!0},io={},ao={connectSocket:!0,sendSocketMessage:!0,closeSocket:!0,setStorage:!0,getStorage:!0,getStorageInfo:!0,removeStorage:!0,clearStorage:!0,getSystemInfo:!0,getNetworkType:!0,getExtConfig:!0};function so(t){for(var e,n,r,o=decodeURIComponent,i=t.split("&"),a={},s=0,c=i.length;s<c;++s)if((r=i[s]).length){var u=r.indexOf("=");u<0?(e=o(r),n=""):(e=o(r.slice(0,u)),n=o(r.slice(u+1))),"string"==typeof a[e]&&(a[e]=[a[e]]),Array.isArray(a[e])?a[e].push(n):a[e]=n}return a}var co=1,uo=(new Date).getTime().toString();function fo(){return uo+co++}var lo=function(){function t(e){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;i(this,t),this.index=r,this.requestParams=e,this.interceptors=n}return s(t,[{key:"proceed",value:function(t){if(this.requestParams=t,this.index>=this.interceptors.length)throw new Error("chain 参数错误, 请勿直接修改 request.chain");var e=this._getNextInterceptor()(this._getNextChain()),n=e.catch((function(t){return Promise.reject(t)}));return"function"==typeof e.abort&&(n.abort=e.abort),n}},{key:"_getNextInterceptor",value:function(){return this.interceptors[this.index]}},{key:"_getNextChain",value:function(){return new t(this.requestParams,this.interceptors,this.index+1)}}]),t}(),ho=function(){function t(e){i(this,t),this.mpeInterceptor=e,this.chain=new lo}return s(t,[{key:"request",value:function(t){var e=this;return this.chain.interceptors=this.chain.interceptors.filter((function(t){return t!==e.mpeInterceptor})),this.chain.interceptors.push(this.mpeInterceptor),this.chain.proceed(o({},t))}},{key:"addInterceptor",value:function(t){this.chain.interceptors.push(t)}},{key:"cleanInterceptors",value:function(){this.chain=new lo}}]),t}(),po={MAX_REQUEST:5,queue:[],request:function(t){return this.push(t),this.run()},push:function(t){this.queue.push(t)},run:function(){var t=this;if(this.queue.length&&this.queue.length<=this.MAX_REQUEST){var e=this.queue.shift(),n=e.complete;return e.complete=function(){for(var r=arguments.length,o=new Array(r),i=0;i<r;i++)o[i]=arguments[i];n&&n.apply(e,o),t.run()},wx.request(e)}}},yo=new ho((function(t){return function(t){"string"==typeof(t=t||{})&&(t={url:t});var e,n=t.success,r=t.fail,o=t.complete,i=new Promise((function(i,a){t.success=function(t){n&&n(t),i(t)},t.fail=function(t){r&&r(t),a(t)},t.complete=function(t){o&&o(t)},e=po.request(t)}));return i.abort=function(t){return t&&t(),e&&e.abort(),i},i}(t.requestParams)}));function vo(){var t=wx.getSystemInfoSync().platform.toLowerCase();return"android"===t||"devtools"===t}var go=Object.freeze({__proto__:null,default:function(t){!function(t){var e=qt({},oo,io,ao),n={navigateTo:!0,redirectTo:!0,reLaunch:!0},r="__key_";Object.keys(e).forEach((function(e){e in wx?t[e]=oo[e]||io[e]?function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];var o=n.concat();return wx[e].apply(wx,o)}:function(t){for(var o=arguments.length,i=new Array(o>1?o-1:0),a=1;a<o;a++)i[a-1]=arguments[a];var s,c=null,u=qt({},t=t||{});if("string"==typeof t)return i.length?(s=wx)[e].apply(s,[t].concat(i)):wx[e](t);if(n[e]){var f=u.url=u.url||"",l=f.indexOf("?"),h=l>-1;so(h?f.substring(l+1,f.length):"");var p=fo();u.url+=(h?"&":"?")+"".concat(r,"=").concat(p)}return new Promise((function(n,r){var o;["fail","success","complete"].forEach((function(o){u[o]=function(i){t[o]&&t[o](i),"success"===o?n("connectSocket"===e?Promise.resolve().then((function(){return qt(c,i)})):i):"fail"===o&&r(i)}})),c=i.length?(o=wx)[e].apply(o,[u].concat(i)):wx[e](u);try{if("connectSocket"===e&&"undefined"!=typeof mt){var a=wx.getSystemInfoSync(),s=a.version,f=a.platform.toLowerCase();if(s<"11.4.200"&&"ios"===f)return n(Promise.resolve().then((function(){return c})))}}catch(t){}}))}:t[e]=function(){console.warn("美团小程序暂不支持 ".concat(e))}}))}(t),t.request=yo.request.bind(yo),t.addInterceptor=yo.addInterceptor.bind(yo),t.cleanInterceptors=yo.cleanInterceptors.bind(yo),t.canIUseWebp=vo,function(t){var e=wx.cloud||{},n={};["init","callFunction","CloudID"].forEach((function(t){n[t]=e[t]})),t.cloud=n}(t)}}),mo={},ko={MAX_REQUEST:5,queue:[],request:function(t){return this.push(t),this.run()},push:function(t){this.queue.push(t)},run:function(){var t=arguments,e=this;if(this.queue.length&&this.queue.length<=this.MAX_REQUEST){var n=this.queue.shift(),r=n.complete;n.complete=function(){r&&r.apply(n,Vt(t)),e.run()};var o=my.canIUse("request")?my.request:my.httpRequest;return o(n)}}},wo=new ho((function(t){return function(t){"string"==typeof(t=t||{})&&(t={url:t});if(t.headers={"content-type":"application/json"},t.header){for(var e in t.header){var n=e.toLocaleLowerCase();t.headers[n]=t.header[e]}delete t.header}var r,o=t.success,i=t.fail,a=t.complete,s=new Promise((function(e,n){t.success=function(t){t.statusCode=t.status,delete t.status,t.header=t.headers,delete t.headers,o&&o(t),e(t)},t.fail=function(t){i&&i(t),n(t)},t.complete=function(t){a&&a(t)},r=ko.request(t)}));return s.abort=function(t){return t&&t(),r&&r.abort(),s},s}(t.requestParams)}));function bo(t,e){var n=t;return Object.keys(mo).forEach((function(r){var o=mo[r];if(t===r&&(o.alias&&(n=o.alias),o.options)){var i=o.options.change,a=o.options.set;i&&i.forEach((function(t){e[t.new]=e[t.old]})),a&&a.forEach((function(t){e[t.key]="function"==typeof t.value?t.value(e):t.value}))}})),{api:n,options:e}}var So=Object.freeze({__proto__:null,default:function(t){!function(t){var e=qt({},oo,io,ao);Object.keys(e).forEach((function(e){t[e]=oo[e]||io[e]?function(){if(e in my){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];if("getStorageSync"===e){var o=n[0];return null!=o?my[e]({key:o}).data||my[e]({key:o}).APDataStorage||"":console.log("getStorageSync 传入参数错误")}if("setStorageSync"===e){var i=n[0],a=n[1];return null!=i?my[e]({key:i,data:a}):console.log("setStorageSync 传入参数错误")}if("removeStorageSync"===e){var s=n[0];return null!=s?my[e]({key:s}):console.log("removeStorageSync 传入参数错误")}if("createSelectorQuery"===e){var c=my[e]();return c.in=function(){return c},c}var u=n.concat();return my[e].apply(my,u)}console.warn("支付宝小程序暂不支持 ".concat(e))}:function(t){for(var n=arguments.length,r=new Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];var i,a=bo(e,t||{}),s=a.api,c=qt({},t=a.options);if(s in my)return"string"==typeof t?r.length?(i=my)[s].apply(i,[t].concat(r)):my[s](t):new Promise((function(e,n){var o;["fail","success","complete"].forEach((function(r){c[r]=function(o){t[r]&&t[r](o),"success"===r?e(o):"fail"===r&&n(o)}})),r.length?(o=my)[s].apply(o,[c].concat(r)):my[s](c)}));console.warn("支付宝小程序暂不支持 ".concat(s))}}))}(t),t.request=wo.request.bind(wo),t.addInterceptor=wo.addInterceptor.bind(wo),t.cleanInterceptors=wo.cleanInterceptors.bind(wo)}}),Eo={MAX_REQUEST:5,queue:[],request:function(t){return this.push(t),this.run()},push:function(t){this.queue.push(t)},run:function(){var t=this;if(this.queue.length&&this.queue.length<=this.MAX_REQUEST){var e=this.queue.shift(),n=e.complete;return e.complete=function(){for(var r=arguments.length,o=new Array(r),i=0;i<r;i++)o[i]=arguments[i];n&&n.apply(e,o),t.run()},jd.request(e)}}},xo=new ho((function(t){return function(t){"string"==typeof(t=t||{})&&(t={url:t});var e,n=t.success,r=t.fail,o=t.complete,i=new Promise((function(i,a){t.success=function(t){n&&n(t),i(t)},t.fail=function(t){r&&r(t),a(t)},t.complete=function(t){o&&o(t)},e=Eo.request(t)}));return i.abort=function(t){return t&&t(),e&&e.abort(),i},i}(t.requestParams)}));function Oo(){var t=jd.getSystemInfoSync().platform,e=(void 0===t?"":t).toLowerCase();return"android"===e||"devtools"===e}var Po=Object.freeze({__proto__:null,default:function(t){!function(t){var e=qt({},oo,io,ao),n={navigateTo:!0,redirectTo:!0,reLaunch:!0},r="__key_";Object.keys(e).forEach((function(e){e in jd?t[e]=oo[e]||io[e]?function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];var o=n.concat();return jd[e].apply(jd,o)}:function(t){for(var o=arguments.length,i=new Array(o>1?o-1:0),a=1;a<o;a++)i[a-1]=arguments[a];var s,c=null,u=qt({},t=t||{});if("string"==typeof t)return i.length?(s=jd)[e].apply(s,[t].concat(i)):jd[e](t);if(n[e]){var f=u.url=u.url||"",l=f.indexOf("?"),h=l>-1;so(h?f.substring(l+1,f.length):"");var p=fo();u.url+=(h?"&":"?")+"".concat(r,"=").concat(p)}return new Promise((function(n,r){var o;["fail","success","complete"].forEach((function(o){u[o]=function(i){t[o]&&t[o](i),"success"===o?n("connectSocket"===e?Promise.resolve().then((function(){return qt(c,i)})):i):"fail"===o&&r(i)}})),c=i.length?(o=jd)[e].apply(o,[u].concat(i)):jd[e](u)}))}:t[e]=function(){console.warn("微信小程序暂不支持 ".concat(e))}}))}(t),t.request=xo.request.bind(xo),t.addInterceptor=xo.addInterceptor.bind(xo),t.cleanInterceptors=xo.cleanInterceptors.bind(xo),t.canIUseWebp=Oo,function(t){var e=jd.cloud||{},n={};["init","callFunction","CloudID"].forEach((function(t){n[t]=e[t]})),t.cloud=n}(t)}}),Ao={MAX_REQUEST:5,queue:[],request:function(t){return this.push(t),this.run()},push:function(t){this.queue.push(t)},run:function(){var t=this;if(this.queue.length&&this.queue.length<=this.MAX_REQUEST){var e=this.queue.shift(),n=e.complete;return e.complete=function(){for(var r=arguments.length,o=new Array(r),i=0;i<r;i++)o[i]=arguments[i];n&&n.apply(e,o),t.run()},qq.request(e)}}},To=new ho((function(t){return function(t){"string"==typeof(t=t||{})&&(t={url:t});var e,n=t.success,r=t.fail,o=t.complete,i=new Promise((function(i,a){t.success=function(t){n&&n(t),i(t)},t.fail=function(t){r&&r(t),a(t)},t.complete=function(t){o&&o(t)},e=Ao.request(t)}));return i.abort=function(t){return t&&t(),e&&e.abort(),i},i}(t.requestParams)}));function Co(){var t=qq.getSystemInfoSync().platform.toLowerCase();return"android"===t||"devtools"===t}var Ro=Object.freeze({__proto__:null,default:function(t){!function(t){var e=qt({},oo,io,ao),n={navigateTo:!0,redirectTo:!0,reLaunch:!0},r="__key_";Object.keys(e).forEach((function(e){e in qq?t[e]=oo[e]||io[e]?function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];var o=n.concat();return qq[e].apply(qq,o)}:function(t){for(var o=arguments.length,i=new Array(o>1?o-1:0),a=1;a<o;a++)i[a-1]=arguments[a];var s,c=null,u=qt({},t=t||{});if("string"==typeof t)return i.length?(s=qq)[e].apply(s,[t].concat(i)):qq[e](t);if(n[e]){var f=u.url=u.url||"",l=f.indexOf("?"),h=l>-1;so(h?f.substring(l+1,f.length):"");var p=fo();u.url+=(h?"&":"?")+"".concat(r,"=").concat(p)}return new Promise((function(n,r){var o;["fail","success","complete"].forEach((function(o){u[o]=function(i){t[o]&&t[o](i),"success"===o?n("connectSocket"===e?Promise.resolve().then((function(){return qt(c,i)})):i):"fail"===o&&r(i)}})),c=i.length?(o=qq)[e].apply(o,[u].concat(i)):qq[e](u)}))}:t[e]=function(){console.warn("QQ小程序暂不支持 ".concat(e))}}))}(t),t.request=To.request.bind(To),t.addInterceptor=To.addInterceptor.bind(To),t.cleanInterceptors=To.cleanInterceptors.bind(To),t.canIUseWebp=Co,function(t){var e=qq.cloud||{},n={};["init","callFunction"].forEach((function(t){n[t]=e[t]})),t.cloud=n}(t)}}),_o={MAX_REQUEST:5,queue:[],request:function(t){return this.push(t),this.run()},push:function(t){this.queue.push(t)},run:function(){var t=arguments,e=this;if(this.queue.length&&this.queue.length<=this.MAX_REQUEST){var n=this.queue.shift(),r=n.complete;return n.complete=function(){r&&r.apply(n,Vt(t)),e.run()},swan.request(n)}}},Io=new ho((function(t){return function(t){"string"==typeof(t=t||{})&&(t={url:t});var e,n=t.success,r=t.fail,o=t.complete,i=new Promise((function(i,a){t.success=function(t){n&&n(t),i(t)},t.fail=function(t){r&&r(t),a(t)},t.complete=function(t){o&&o(t)},e=_o.request(t)}));return i.abort=function(t){return t&&t(),e&&e.abort(),i},i}(t.requestParams)})),No=Object.freeze({__proto__:null,default:function(t){!function(t){var e=qt({},oo,io,ao);Object.keys(e).forEach((function(e){e in swan?t[e]=oo[e]||io[e]?function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];var o=n.concat();return swan[e].apply(swan,o)}:function(t){for(var n=arguments.length,r=new Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];var i,a=null,s=qt({},t=t||{});return"string"==typeof t?r.length?(i=swan)[e].apply(i,[t].concat(r)):swan[e](t):new Promise((function(n,o){var i;["fail","success","complete"].forEach((function(r){s[r]=function(i){t[r]&&t[r](i),"success"===r?n("connectSocket"===e?Promise.resolve().then((function(){return qt(a,i)})):i):"fail"===r&&o(i)}})),a=r.length?(i=swan)[e].apply(i,[s].concat(r)):swan[e](s)}))}:t[e]=function(){console.warn("百度小程序暂不支持 ".concat(e))}}))}(t),t.request=Io.request.bind(Io),t.addInterceptor=Io.addInterceptor.bind(Io),t.cleanInterceptors=Io.cleanInterceptors.bind(Io)}}),Lo={MAX_REQUEST:5,queue:[],request:function(t){return this.push(t),this.run()},push:function(t){this.queue.push(t)},run:function(){var t=arguments,e=this;if(this.queue.length&&this.queue.length<=this.MAX_REQUEST){var n=this.queue.shift(),r=n.complete;return n.complete=function(){r&&r.apply(n,Vt(t)),e.run()},tt.request(n)}}},Mo=new ho((function(t){return function(t){"string"==typeof(t=t||{})&&(t={url:t});var e,n=t.success,r=t.fail,o=t.complete,i=new Promise((function(i,a){t.success=function(t){n&&n(t),i(t)},t.fail=function(t){r&&r(t),a(t)},t.complete=function(t){o&&o(t)},e=Lo.request(t)}));return i.abort=function(t){return t&&t(),e&&e.abort(),i},i}(t.requestParams)})),jo=Object.freeze({__proto__:null,default:function(t){!function(t){var e=qt({},oo,io,ao);Object.keys(e).forEach((function(e){e in tt?t[e]=oo[e]||io[e]?function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];var o=n.concat();return tt[e].apply(tt,o)}:function(t){for(var n=arguments.length,r=new Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];var i,a=null,s=qt({},t=t||{});return"string"==typeof t?r.length?(i=tt)[e].apply(i,[t].concat(r)):tt[e](t):new Promise((function(n,o){var i;["fail","success","complete"].forEach((function(r){s[r]=function(i){t[r]&&t[r](i),"success"===r?n("connectSocket"===e?Promise.resolve().then((function(){return qt(a,i)})):i):"fail"===r&&o(i)}})),a=r.length?(i=tt)[e].apply(i,[s].concat(r)):tt[e](s)}))}:t[e]=function(){console.warn("头条小程序暂不支持 ".concat(e))}}))}(t),t.request=Mo.request.bind(Mo),t.addInterceptor=Mo.addInterceptor.bind(Mo),t.cleanInterceptors=Mo.cleanInterceptors.bind(Mo)}}),Do={MAX_REQUEST:5,queue:[],request:function(t){return this.push(t),this.run()},push:function(t){this.queue.push(t)},run:function(){var t=this;if(this.queue.length&&this.queue.length<=this.MAX_REQUEST){var e=this.queue.shift(),n=e.complete;return e.complete=function(){for(var r=arguments.length,o=new Array(r),i=0;i<r;i++)o[i]=arguments[i];n&&n.apply(e,o),t.run()},wx.request(e)}}},Bo=new ho((function(t){return function(t){"string"==typeof(t=t||{})&&(t={url:t});var e,n=t.success,r=t.fail,o=t.complete,i=new Promise((function(i,a){t.success=function(t){n&&n(t),i(t)},t.fail=function(t){r&&r(t),a(t)},t.complete=function(t){o&&o(t)},e=Do.request(t)}));return i.abort=function(t){return t&&t(),e&&e.abort(),i},i}(t.requestParams)}));function qo(){var t=wx.getSystemInfoSync().platform.toLowerCase();return"android"===t||"devtools"===t}var Uo=Object.freeze({__proto__:null,default:function(t){!function(t){var e=qt({},oo,io,ao),n={navigateTo:!0,redirectTo:!0,reLaunch:!0},r="__key_";Object.keys(e).forEach((function(e){e in wx?t[e]=oo[e]||io[e]?function(){for(var t=arguments.length,n=new Array(t),r=0;r<t;r++)n[r]=arguments[r];var o=n.concat();return wx[e].apply(wx,o)}:function(t){for(var o=arguments.length,i=new Array(o>1?o-1:0),a=1;a<o;a++)i[a-1]=arguments[a];var s,c=null,u=qt({},t=t||{});if("string"==typeof t)return i.length?(s=wx)[e].apply(s,[t].concat(i)):wx[e](t);if(n[e]){var f=u.url=u.url||"",l=f.indexOf("?"),h=l>-1;so(h?f.substring(l+1,f.length):"");var p=fo();u.url+=(h?"&":"?")+"".concat(r,"=").concat(p)}return new Promise((function(n,r){var o;["fail","success","complete"].forEach((function(o){u[o]=function(i){t[o]&&t[o](i),"success"===o?n("connectSocket"===e?Promise.resolve().then((function(){return qt(c,i)})):i):"fail"===o&&r(i)}})),c=i.length?(o=wx)[e].apply(o,[u].concat(i)):wx[e](u)}))}:t[e]=function(){console.warn("微信小程序暂不支持 ".concat(e))}}))}(t),t.request=Bo.request.bind(Bo),t.addInterceptor=Bo.addInterceptor.bind(Bo),t.cleanInterceptors=Bo.cleanInterceptors.bind(Bo),t.canIUseWebp=qo,function(t){var e=wx.cloud||{},n={};["init","callFunction","CloudID"].forEach((function(t){n[t]=e[t]})),t.cloud=n}(t)}}),zo=to(ro),Fo=to(Zr),Vo=to(go),Jo=to(So),Go=to(Po),Wo=to(Ro),Ko=to(No),Ho=to(jo),Xo=to(Uo),Yo=function(t){var e={exports:{}};return function(t){var e,n=zo.getEnv,r=zo.isMiniProgram,i=zo.isWeb,a=zo.isNode,s=Fo.NETWORKS,c=Fo.PLATFORMS,u=Fo.CONTAINER_ENVS,f=Fo.MINI_CONTAINER_ENVS,l=function(t){return-1!==Object.values(f).indexOf(t)?"minip":t},h={getEnv:n,CONTAINER_ENVS:u,isMiniProgram:r,isWeb:i,isNode:a},p=n();p===u.MT?e=Vo:p===u.ALIPAY?e=Jo:p===u.JD?e=Go:p===u.QQ?e=Wo:p===u.SWAN?e=Ko:p===u.TT?e=Ho:p===u.WEAPP&&(e=Xo);var d=e&&e.default?e.default:e;"function"==typeof d&&(d(h),h.getDeviceInfoSync=function(){var t=h.getSystemInfoSync(),e=l(p),n=function(t){return c.indexOf(l(t))}(p),r=o(o({},t),{},{platformType:n,platform:e});return h.getNetworkType().then((function(t){var e=t.network;r.network=e,r.networkType=s.indexOf(e)+1})).catch((function(){var t="unknown";r.network=t,r.networkType=s.indexOf(t)+1})),r},h.localStorage={setItem:function(t,e){return h.setStorageSync(t,e)},getItem:function(t){return h.getStorageSync(t)},removeItem:function(t){return h.removeStorageSync(t)},clear:function(){return h.clearStorageSync()}},h.sessionStorage=null),t.exports=h,t.exports.default=t.exports}(e),e.exports}(),Qo={TRACE:0,DEBUG:1,INFO:2,WARN:3,ERROR:4,CRITICAL:5,NONE:6},$o=["TRACE","DEBUG","INFO","WARN","ERROR","CRITICAL","NONE"];function Zo(){return(new Date).toLocaleString("en-GB",{timeZone:"UTC"})}var ti=function(){function t(e){i(this,t),n(this,"data",{}),this.loglevel=e}return s(t,[{key:"loglevel",get:function(){return this.data.loglevel},set:function(t){var e=Qo.ERROR;t>=0&&t<$o.length&&(e=t);var n=$o.indexOf("".concat(t).toUpperCase());n>=0&&(e=n),this.data.loglevel=e}},{key:"trace",value:function(){if(this.loglevel<=Qo.TRACE){for(var t,e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];(t=console).debug.apply(t,["[".concat(Zo(),"]"),"[TRACE]","-"].concat(n))}}},{key:"debug",value:function(){if(this.loglevel<=Qo.DEBUG){for(var t,e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];(t=console).debug.apply(t,["[".concat(Zo(),"]"),"[DEBUG]","-"].concat(n))}}},{key:"info",value:function(){if(this.loglevel<=Qo.INFO){for(var t,e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];(t=console).info.apply(t,["[".concat(Zo(),"]"),"[INFO]","-"].concat(n))}}},{key:"warn",value:function(){if(this.loglevel<=Qo.WARN){for(var t,e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];(t=console).warn.apply(t,["[".concat(Zo(),"]"),"[WARN]","-"].concat(n))}}},{key:"error",value:function(){if(this.loglevel<=Qo.ERROR){for(var t,e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];(t=console).error.apply(t,["[".concat(Zo(),"]"),"[ERROR]","-"].concat(n))}}},{key:"critical",value:function(){if(this.loglevel<=Qo.CRITICAL){for(var t,e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];(t=console).error.apply(t,["[".concat(Zo(),"]"),"[CRITICAL]","-"].concat(n))}}},{key:"log",value:function(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];switch(t){case Qo.TRACE:this.trace.apply(this,n);break;case Qo.DEBUG:this.debug.apply(this,n);break;case Qo.INFO:this.info.apply(this,n);break;case Qo.WARN:this.warn.apply(this,n);break;case Qo.ERROR:this.error.apply(this,n);break;case Qo.CRITICAL:this.critical.apply(this,n)}}},{key:"close",value:function(){}}]),t}(),ei=function(t){p(n,ti);var e=g(n);function n(){return i(this,n),e.apply(this,arguments)}return s(n,[{key:"reportLogs",value:function(){}},{key:"recordError",value:function(t){this.error(t.message||t)}},{key:"recordMetric",value:function(t,e,n){this.debug(t,e,n)}},{key:"recordApi",value:function(t,e,n,r,o){this.debug(t,e,n,r,o)}}]),n}();function ni(t){return"number"==typeof t||t instanceof Number}function ri(t){return!t}var oi=function(t){p(r,ti);var e=g(r);function r(t,o){var a;return i(this,r),n(c(a=e.call(this,t)),"logCache",[]),n(c(a),"owlCache",[]),a.loglevel=t,a.options=o||{},a.init(),a}return s(r,[{key:"getLogan",value:function(){var t=this.options.Logan;return Promise.resolve(t||global.Logan)}},{key:"getOwl",value:function(){var t=this.options.Owl;return Promise.resolve(t||global.Owl)}},{key:"init",value:function(){var t=this,e=this.options,n=e.bizId;e.isDebug;var r=e.env,i=e.version,a=e.owl||{},s=a.metric,c=a.error,u=a.resource,f=a.delay,l=a.combo,h=void 0===l||l,p=o(o({delay:f||1e4},s),{},{combo:!1}),d=o({combo:h,delay:f||1e4},c),y=o({combo:h,delay:f||1e4},u),v=p.delay;ni(v)||(v=1e4);var g=d.delay;ni(g)||(g=1e4);var m=y.delay;ni(m)||(m=1e4);var k=Math.min(Math.max(v,1e4),Math.max(g,1e4),Math.max(m,1e4),36e5);p.delay=k,d.delay=k,y.delay=k;var w="product"!==r;this.getLogan().then((function(e){if(ri(e))return console.warn("缺失 Logan 实例"),t.logan=console,void t.flushLogan();e.config({disableKNB:!0,devMode:w}),t.logan=e,t.flushLogan()})),this.getOwl().then((function(e){if(ri(e))console.warn("缺失 Owl 实例");else{var r="pike-sdk",a=new e.OWL({project:r,pageUrl:"message(2.0)",devMode:w,resource:o(o({},y),{},{sampleApi:w?1:.1,sample:w?1:.1}),metric:p,error:d,disableCache:!0});!w&&a.SDKMetrics&&a.SDKMetrics({project:r,userProject:n,version:i,tags:{},url:["https://www.dpfile.com/app/pike-message-standalone/pike_message_latest.js","https://www.dpfile.com/app/pike-message-standalone/pike_message_"+i+".js"],pv:{auto:!0,sample:.01},resource:{auto:!0,sample:.01}});var s=a.metricManager,c=a.newMetric,u=a.addApi,f=a.addError,l=a.resource,h=a.error;u||(a.addApi=l.addApi.bind(l)),f||(a.addError=h.addError.bind(h)),!s&&c&&(a.metricManager=new c),t.owl=a,setInterval((function(){t.flushOwl()}),k)}}))}},{key:"trace",value:function(){if(this.loglevel<=Qo.TRACE){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];var r=["[".concat(Zo(),"]"),"[TRACE]","-"].concat(e);if(!this.cacheLogan.apply(this,[Qo.TRACE].concat(Vt(r))))try{var o;(o=this.logan).info.apply(o,Vt(r))}catch(t){}}}},{key:"debug",value:function(){if(this.loglevel<=Qo.DEBUG){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];var r=["[".concat(Zo(),"]"),"[DEBUG]","-"].concat(e);if(!this.cacheLogan.apply(this,[Qo.DEBUG].concat(Vt(r))))try{var o;(o=this.logan).info.apply(o,Vt(r))}catch(t){}}}},{key:"info",value:function(){if(this.loglevel<=Qo.INFO){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];var r=["[".concat(Zo(),"]"),"[INFO]","-"].concat(e);if(!this.cacheLogan.apply(this,[Qo.INFO].concat(Vt(r))))try{var o;(o=this.logan).info.apply(o,Vt(r))}catch(t){}}}},{key:"warn",value:function(){if(this.loglevel<=Qo.WARN){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];var r=["[".concat(Zo(),"]"),"[WARN]","-"].concat(e);if(!this.cacheLogan.apply(this,[Qo.WARN].concat(Vt(r))))try{var o;(o=this.logan).warn.apply(o,Vt(r))}catch(t){}}}},{key:"error",value:function(){if(this.loglevel<=Qo.ERROR){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];var r=["[".concat(Zo(),"]"),"[ERROR]","-"].concat(e);if(!this.cacheLogan.apply(this,[Qo.ERROR].concat(Vt(r))))try{var o;(o=this.logan).error.apply(o,Vt(r))}catch(t){}this.cacheError(e)}}},{key:"critical",value:function(){if(this.loglevel<=Qo.CRITICAL){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];var r=["[".concat(Zo(),"]"),"[CRITICAL]","-"].concat(e);if(!this.cacheLogan.apply(this,[Qo.CRITICAL].concat(Vt(r))))try{var o;(o=this.logan).error.apply(o,Vt(r))}catch(t){}this.cacheError(e)}}},{key:"cacheLogan",value:function(t){if(!this.logan){if(this.logCache.length<=1e3){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];this.logCache.push({level:t,data:n})}return!0}return!1}},{key:"cacheOwl",value:function(t){if(this.owlCache.length<=1e3){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];this.owlCache.push({level:t,data:n})}else{var o=this.owl;o&&this.flushOwl()}}},{key:"flushOwl",value:function(){var t=this;this.owlCache.forEach((function(e){var n=e.level,r=e.data;switch(n){case"error":t.reportError.apply(t,Vt(r));break;case"metric":t.reportMetric.apply(t,Vt(r));break;case"api":t.reportApi.apply(t,Vt(r))}}));var e=this.owl;if(e){var n=e.metricManager;n&&n.report()}this.owlCache=[]}},{key:"reportError",value:function(t,e){var n=this.owl;n&&n.addError(t,e)}},{key:"reportMetric",value:function(t,e,n){var r=this.owl;if(r){var o=r.metricManager;o&&(o.setMetric(t,e),o.setTags(n))}}},{key:"reportApi",value:function(t,e,n,r,o){var i=this.owl;i&&i.addApi({name:t,networkCode:n||200,responseTime:e||0,connectType:o,content:r&&r.stack})}},{key:"recordError",value:function(t,e){this.cacheOwl("error",t,e)}},{key:"recordMetric",value:function(t,e,n){var r="product"!==this.options.env;Math.random()>(r?1:.1)||this.cacheOwl("metric",t,e,n)}},{key:"recordApi",value:function(t,e,n,r,o){this.cacheOwl("api",t,e,n,r,o)}},{key:"flushLogan",value:function(){var t=this;this.logCache.forEach((function(e){var n=e.level,r=e.data;t.log.apply(t,[n].concat(Vt(r)))})),this.logCache=[]}},{key:"reportLogs",value:function(){var t=this.options,e=t.deviceInfo,n=t.deviceId,r=e.system;try{this.logan.report(null,null,{unionId:"pike|".concat(n),environment:e||"",uploadSource:"pike",webSource:r||"browser"})}catch(t){this.recordError(t,{level:"error",category:"jsError"})}}},{key:"cacheError",value:function(t){var e=t.find((function(t){return t instanceof Error}))||"unknown exception.",n=t.filter((function(t){return t instanceof Error}));this.recordError(e,{level:"error",category:"jsError",tags:{message:n}})}}]),r}();function ii(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}function ai(t){var e={exports:{}};return t(e,e.exports),e.exports}"undefined"!=typeof globalThis?globalThis:"undefined"!=typeof window?window:"undefined"!=typeof global?global:"undefined"!=typeof self&&self;var si=ii(ai((function(t,e){var n;n=function(){return function(t){var e={};function n(r){if(e[r])return e[r].exports;var o=e[r]={i:r,l:!1,exports:{}};return t[r].call(o.exports,o,o.exports,n),o.l=!0,o.exports}return n.m=t,n.c=e,n.d=function(t,e,r){n.o(t,e)||Object.defineProperty(t,e,{configurable:!1,enumerable:!0,get:r})},n.n=function(t){var e=t&&t.__esModule?function(){return t.default}:function(){return t};return n.d(e,"a",e),e},n.o=function(t,e){return Object.prototype.hasOwnProperty.call(t,e)},n.p="./",n(n.s=7)}([function(t,e,n){(function(e){var r=n(2),o=n(12);function i(){return(new Date).getTime()}var a,s=Array.prototype.slice,c={};a=void 0!==e&&e.console?e.console:void 0!==V&&V.console?V.console:{};for(var u=[[function(){},"log"],[function(){a.log.apply(a,arguments)},"info"],[function(){a.log.apply(a,arguments)},"warn"],[function(){a.warn.apply(a,arguments)},"error"],[function(t){c[t]=i()},"time"],[function(t){var e=c[t];if(!e)throw new Error("No such label: "+t);delete c[t];var n=i()-e;a.log(t+": "+n+"ms")},"timeEnd"],[function(){var t=new Error;t.name="Trace",t.message=r.format.apply(null,arguments),a.error(t.stack)},"trace"],[function(t){a.log(r.inspect(t)+"\n")},"dir"],[function(t){if(!t){var e=s.call(arguments,1);o.ok(!1,r.format.apply(null,e))}},"assert"]],f=0;f<u.length;f++){var l=u[f],h=l[0],p=l[1];a[p]||(a[p]=h)}t.exports=a}).call(e,n(1))},function(t,e){var n;n=function(){return this}();try{n=n||Function("return this")()||(0,eval)("this")}catch(t){"object"===y(V)&&(n=V)}t.exports=n},function(t,e,n){(function(t,r){var o=Object.getOwnPropertyDescriptors||function(t){for(var e=Object.keys(t),n={},r=0;r<e.length;r++)n[e[r]]=Object.getOwnPropertyDescriptor(t,e[r]);return n},i=/%[sdj%]/g;e.format=function(t){if(!k(t)){for(var e=[],n=0;n<arguments.length;n++)e.push(c(arguments[n]));return e.join(" ")}n=1;for(var r=arguments,o=r.length,a=String(t).replace(i,(function(t){if("%%"===t)return"%";if(n>=o)return t;switch(t){case"%s":return String(r[n++]);case"%d":return Number(r[n++]);case"%j":try{return JSON.stringify(r[n++])}catch(t){return"[Circular]"}default:return t}})),s=r[n];n<o;s=r[++n])g(s)||!S(s)?a+=" "+s:a+=" "+c(s);return a},e.deprecate=function(n,o){if(void 0!==t&&!0===t.noDeprecation)return n;if(void 0===t)return function(){return e.deprecate(n,o).apply(this,arguments)};var i=!1;return function(){if(!i){if(t.throwDeprecation)throw new Error(o);t.traceDeprecation?r.trace(o):r.error(o),i=!0}return n.apply(this,arguments)}};var a,s={};function c(t,n){var r={seen:[],stylize:f};return arguments.length>=3&&(r.depth=arguments[2]),arguments.length>=4&&(r.colors=arguments[3]),v(n)?r.showHidden=n:n&&e._extend(r,n),w(r.showHidden)&&(r.showHidden=!1),w(r.depth)&&(r.depth=2),w(r.colors)&&(r.colors=!1),w(r.customInspect)&&(r.customInspect=!0),r.colors&&(r.stylize=u),l(r,t,r.depth)}function u(t,e){var n=c.styles[e];return n?"["+c.colors[n][0]+"m"+t+"["+c.colors[n][1]+"m":t}function f(t,e){return t}function l(t,n,r){if(t.customInspect&&n&&O(n.inspect)&&n.inspect!==e.inspect&&(!n.constructor||n.constructor.prototype!==n)){var o=n.inspect(r,t);return k(o)||(o=l(t,o,r)),o}var i=function(t,e){if(w(e))return t.stylize("undefined","undefined");if(k(e)){var n="'"+JSON.stringify(e).replace(/^"|"$/g,"").replace(/'/g,"\\'").replace(/\\"/g,'"')+"'";return t.stylize(n,"string")}return m(e)?t.stylize(""+e,"number"):v(e)?t.stylize(""+e,"boolean"):g(e)?t.stylize("null","null"):void 0}(t,n);if(i)return i;var a=Object.keys(n),s=function(t){var e={};return t.forEach((function(t,n){e[t]=!0})),e}(a);if(t.showHidden&&(a=Object.getOwnPropertyNames(n)),x(n)&&(a.indexOf("message")>=0||a.indexOf("description")>=0))return h(n);if(0===a.length){if(O(n)){var c=n.name?": "+n.name:"";return t.stylize("[Function"+c+"]","special")}if(b(n))return t.stylize(RegExp.prototype.toString.call(n),"regexp");if(E(n))return t.stylize(Date.prototype.toString.call(n),"date");if(x(n))return h(n)}var u,f="",y=!1,S=["{","}"];return d(n)&&(y=!0,S=["[","]"]),O(n)&&(f=" [Function"+(n.name?": "+n.name:"")+"]"),b(n)&&(f=" "+RegExp.prototype.toString.call(n)),E(n)&&(f=" "+Date.prototype.toUTCString.call(n)),x(n)&&(f=" "+h(n)),0!==a.length||y&&0!=n.length?r<0?b(n)?t.stylize(RegExp.prototype.toString.call(n),"regexp"):t.stylize("[Object]","special"):(t.seen.push(n),u=y?function(t,e,n,r,o){for(var i=[],a=0,s=e.length;a<s;++a)R(e,String(a))?i.push(p(t,e,n,r,String(a),!0)):i.push("");return o.forEach((function(o){o.match(/^\d+$/)||i.push(p(t,e,n,r,o,!0))})),i}(t,n,r,s,a):a.map((function(e){return p(t,n,r,s,e,y)})),t.seen.pop(),function(t,e,n){return t.reduce((function(t,e){return e.indexOf("\n"),t+e.replace(/\u001b\[\d\d?m/g,"").length+1}),0)>60?n[0]+(""===e?"":e+"\n ")+" "+t.join(",\n  ")+" "+n[1]:n[0]+e+" "+t.join(", ")+" "+n[1]}(u,f,S)):S[0]+f+S[1]}function h(t){return"["+Error.prototype.toString.call(t)+"]"}function p(t,e,n,r,o,i){var a,s,c;if((c=Object.getOwnPropertyDescriptor(e,o)||{value:e[o]}).get?s=c.set?t.stylize("[Getter/Setter]","special"):t.stylize("[Getter]","special"):c.set&&(s=t.stylize("[Setter]","special")),R(r,o)||(a="["+o+"]"),s||(t.seen.indexOf(c.value)<0?(s=g(n)?l(t,c.value,null):l(t,c.value,n-1)).indexOf("\n")>-1&&(s=i?s.split("\n").map((function(t){return"  "+t})).join("\n").substr(2):"\n"+s.split("\n").map((function(t){return"   "+t})).join("\n")):s=t.stylize("[Circular]","special")),w(a)){if(i&&o.match(/^\d+$/))return s;(a=JSON.stringify(""+o)).match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/)?(a=a.substr(1,a.length-2),a=t.stylize(a,"name")):(a=a.replace(/'/g,"\\'").replace(/\\"/g,'"').replace(/(^"|"$)/g,"'"),a=t.stylize(a,"string"))}return a+": "+s}function d(t){return Array.isArray(t)}function v(t){return"boolean"==typeof t}function g(t){return null===t}function m(t){return"number"==typeof t}function k(t){return"string"==typeof t}function w(t){return void 0===t}function b(t){return S(t)&&"[object RegExp]"===P(t)}function S(t){return"object"===y(t)&&null!==t}function E(t){return S(t)&&"[object Date]"===P(t)}function x(t){return S(t)&&("[object Error]"===P(t)||t instanceof Error)}function O(t){return"function"==typeof t}function P(t){return Object.prototype.toString.call(t)}function A(t){return t<10?"0"+t.toString(10):t.toString(10)}e.debuglog=function(n){if(w(a)&&(a=t.env.NODE_DEBUG||""),n=n.toUpperCase(),!s[n])if(new RegExp("\\b"+n+"\\b","i").test(a)){var o=t.pid;s[n]=function(){var t=e.format.apply(e,arguments);r.error("%s %d: %s",n,o,t)}}else s[n]=function(){};return s[n]},e.inspect=c,c.colors={bold:[1,22],italic:[3,23],underline:[4,24],inverse:[7,27],white:[37,39],grey:[90,39],black:[30,39],blue:[34,39],cyan:[36,39],green:[32,39],magenta:[35,39],red:[31,39],yellow:[33,39]},c.styles={special:"cyan",number:"yellow",boolean:"yellow",undefined:"grey",null:"bold",string:"green",date:"magenta",regexp:"red"},e.isArray=d,e.isBoolean=v,e.isNull=g,e.isNullOrUndefined=function(t){return null==t},e.isNumber=m,e.isString=k,e.isSymbol=function(t){return"symbol"===y(t)},e.isUndefined=w,e.isRegExp=b,e.isObject=S,e.isDate=E,e.isError=x,e.isFunction=O,e.isPrimitive=function(t){return null===t||"boolean"==typeof t||"number"==typeof t||"string"==typeof t||"symbol"===y(t)||void 0===t},e.isBuffer=n(10);var T=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function C(){var t=new Date,e=[A(t.getHours()),A(t.getMinutes()),A(t.getSeconds())].join(":");return[t.getDate(),T[t.getMonth()],e].join(" ")}function R(t,e){return Object.prototype.hasOwnProperty.call(t,e)}e.log=function(){r.log("%s - %s",C(),e.format.apply(e,arguments))},e.inherits=n(11),e._extend=function(t,e){if(!e||!S(e))return t;for(var n=Object.keys(e),r=n.length;r--;)t[n[r]]=e[n[r]];return t};var _="undefined"!=typeof Symbol?Symbol("util.promisify.custom"):void 0;function I(t,e){if(!t){var n=new Error("Promise was rejected with a falsy value");n.reason=t,t=n}return e(t)}e.promisify=function(t){if("function"!=typeof t)throw new TypeError('The "original" argument must be of type Function');if(_&&t[_]){var e;if("function"!=typeof(e=t[_]))throw new TypeError('The "util.promisify.custom" argument must be of type Function');return Object.defineProperty(e,_,{value:e,enumerable:!1,writable:!1,configurable:!0}),e}function e(){for(var e,n,r=new Promise((function(t,r){e=t,n=r})),o=[],i=0;i<arguments.length;i++)o.push(arguments[i]);o.push((function(t,r){t?n(t):e(r)}));try{t.apply(this,o)}catch(t){n(t)}return r}return Object.setPrototypeOf(e,Object.getPrototypeOf(t)),_&&Object.defineProperty(e,_,{value:e,enumerable:!1,writable:!1,configurable:!0}),Object.defineProperties(e,o(t))},e.promisify.custom=_,e.callbackify=function(e){if("function"!=typeof e)throw new TypeError('The "original" argument must be of type Function');function n(){for(var n=[],r=0;r<arguments.length;r++)n.push(arguments[r]);var o=n.pop();if("function"!=typeof o)throw new TypeError("The last argument must be of type Function");var i=this,a=function(){return o.apply(i,arguments)};e.apply(this,n).then((function(e){t.nextTick(a,null,e)}),(function(e){t.nextTick(I,e,a)}))}return Object.setPrototypeOf(n,Object.getPrototypeOf(e)),Object.defineProperties(n,o(e)),n}}).call(e,n(9),n(0))},function(t,e,n){var r;t.exports=r=r||function(t,e){var n=Object.create||function(){function t(){}return function(e){var n;return t.prototype=e,n=new t,t.prototype=null,n}}(),r={},o=r.lib={},i=o.Base={extend:function(t){var e=n(this);return t&&e.mixIn(t),e.hasOwnProperty("init")&&this.init!==e.init||(e.init=function(){e.$super.init.apply(this,arguments)}),e.init.prototype=e,e.$super=this,e},create:function(){var t=this.extend();return t.init.apply(t,arguments),t},init:function(){},mixIn:function(t){for(var e in t)t.hasOwnProperty(e)&&(this[e]=t[e]);t.hasOwnProperty("toString")&&(this.toString=t.toString)},clone:function(){return this.init.prototype.extend(this)}},a=o.WordArray=i.extend({init:function(t,e){t=this.words=t||[],this.sigBytes=null!=e?e:4*t.length},toString:function(t){return(t||c).stringify(this)},concat:function(t){var e=this.words,n=t.words,r=this.sigBytes,o=t.sigBytes;if(this.clamp(),r%4)for(var i=0;i<o;i++){var a=n[i>>>2]>>>24-i%4*8&255;e[r+i>>>2]|=a<<24-(r+i)%4*8}else for(i=0;i<o;i+=4)e[r+i>>>2]=n[i>>>2];return this.sigBytes+=o,this},clamp:function(){var e=this.words,n=this.sigBytes;e[n>>>2]&=4294967295<<32-n%4*8,e.length=t.ceil(n/4)},clone:function(){var t=i.clone.call(this);return t.words=this.words.slice(0),t},random:function(e){for(var n,r=[],o=function(e){var n=987654321,r=4294967295;return function(){var o=((n=36969*(65535&n)+(n>>16)&r)<<16)+(e=18e3*(65535&e)+(e>>16)&r)&r;return o/=4294967296,(o+=.5)*(t.random()>.5?1:-1)}},i=0;i<e;i+=4){var s=o(4294967296*(n||t.random()));n=987654071*s(),r.push(4294967296*s()|0)}return new a.init(r,e)}}),s=r.enc={},c=s.Hex={stringify:function(t){for(var e=t.words,n=t.sigBytes,r=[],o=0;o<n;o++){var i=e[o>>>2]>>>24-o%4*8&255;r.push((i>>>4).toString(16)),r.push((15&i).toString(16))}return r.join("")},parse:function(t){for(var e=t.length,n=[],r=0;r<e;r+=2)n[r>>>3]|=parseInt(t.substr(r,2),16)<<24-r%8*4;return new a.init(n,e/2)}},u=s.Latin1={stringify:function(t){for(var e=t.words,n=t.sigBytes,r=[],o=0;o<n;o++){var i=e[o>>>2]>>>24-o%4*8&255;r.push(String.fromCharCode(i))}return r.join("")},parse:function(t){for(var e=t.length,n=[],r=0;r<e;r++)n[r>>>2]|=(255&t.charCodeAt(r))<<24-r%4*8;return new a.init(n,e)}},f=s.Utf8={stringify:function(t){try{return decodeURIComponent(escape(u.stringify(t)))}catch(t){throw new Error("Malformed UTF-8 data")}},parse:function(t){return u.parse(unescape(encodeURIComponent(t)))}},l=o.BufferedBlockAlgorithm=i.extend({reset:function(){this._data=new a.init,this._nDataBytes=0},_append:function(t){"string"==typeof t&&(t=f.parse(t)),this._data.concat(t),this._nDataBytes+=t.sigBytes},_process:function(e){var n=this._data,r=n.words,o=n.sigBytes,i=this.blockSize,s=o/(4*i),c=(s=e?t.ceil(s):t.max((0|s)-this._minBufferSize,0))*i,u=t.min(4*c,o);if(c){for(var f=0;f<c;f+=i)this._doProcessBlock(r,f);var l=r.splice(0,c);n.sigBytes-=u}return new a.init(l,u)},clone:function(){var t=i.clone.call(this);return t._data=this._data.clone(),t},_minBufferSize:0});o.Hasher=l.extend({cfg:i.extend(),init:function(t){this.cfg=this.cfg.extend(t),this.reset()},reset:function(){l.reset.call(this),this._doReset()},update:function(t){return this._append(t),this._process(),this},finalize:function(t){return t&&this._append(t),this._doFinalize()},blockSize:16,_createHelper:function(t){return function(e,n){return new t.init(n).finalize(e)}},_createHmacHelper:function(t){return function(e,n){return new h.HMAC.init(t,n).finalize(e)}}});var h=r.algo={};return r}(Math)},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0}),e.default={send:function(t,e,n){return new Promise((function(r,o){wx.request({url:""+t,data:e,method:n||"GET",dataType:"json",header:{"content-type":"application/x-www-form-urlencoded"},success:function(t){r&&r(t)},fail:function(t){o(t)}})}))}}},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0});var r=function(t,e){return{code:t,msg:e}};e.default={SAVE_SUCC:r(200,"存储成功"),SAVE_LOG_FAIL:r(201,"存储日志失败"),EXCEED_DAY_LIMIT:r(302,"超出当天日志容量限额"),REPORT_SUCC:r(400,"上报成功"),REPORT_AJAX_ERROR:r(402,"上报接口失败"),REPORT_SERVER_ERROR:r(403,"上报服务端有错"),REPORT_UNKNOWN_ERROR:r(404,"上报未知错误"),UPDATE_RESUME_INFO_ERROR:r(501,"更新增量上报信息错误"),UNKNOWN_ERROR:r(666,"未知错误")}},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0});var r={enableShake:!1,appSource:"",devMode:!1,customReport:{}};e.default={set:function(t){var e=t||{};return void 0!==e.enableShake&&(r.enableShake=Boolean(e.enableShake)),void 0!==e.appSource&&(r.appSource=e.appSource),void 0!==e.devMode&&(r.devMode=Boolean(e.devMode)),void 0!==e.customReport&&(r.customReport=e.customReport),r},get:function(){return r}}},function(t,e,n){t.exports=n(8)},function(t,e,n){(function(e){var r=h(n(14)),o=h(n(17)),i=h(n(18)),a=h(n(4)),s=h(n(19)),c=h(n(20)),u=h(n(21)),f=h(n(5)),l=h(n(6));function h(t){return t&&t.__esModule?t:{default:t}}function p(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}function d(t){if(Array.isArray(t)){for(var e=0,n=Array(t.length);e<t.length;e++)n[e]=t[e];return n}return Array.from(t)}var y,v,g={default:14,owl:15,redux:16},m="logan_days_info",k="loganlog",w=1*o.default.M_BYTE,b=1*o.default.M_BYTE,S=[],E=!1,x=!1,O=function(t,e,n){return[k,s.default.stringify(t),e,n].join("_")},P=function(t){var e=t.split("_");if(e[0]==k)return{date:new Date(e[1]),version:parseInt(e[2]),pageNo:parseInt(e[3])};throw new Error("loganlog key parse error! key is not correct:"+t)},A=function(t,e){var n=P(t),r=P(e);return n.date<r.date?-1:n.date>r.date?1:n.version<r.version?-1:n.version>r.version?1:n.pageNo-r.pageNo},T=function(t){return t.getTime()<s.default.getOffsetDayTime(new Date,-1)},C=function(t,n,r){e.log(t+": "+(n.errMsg||n.message||n.stack||n.toString()||"")),"function"==typeof r&&r()},R=function(t){var e={f:""+(g[t.logType]||g.default),c:""+encodeURIComponent(t.logString),d:""+Date.now(),l:""+Date.now(),m:"true",s:""+y},n=JSON.stringify(e)+"\n";try{n=r.default.changeToBase64(n)}catch(t){throw new Error("changeToBase64 error!")}var i=JSON.stringify({log:n});return{logString:i,logSize:o.default.sizeOf(i)}},_=function t(){var e=function(){E=!1,t()};if(S.length>0&&!E){E=!0;var n=S.shift();new Promise((function(t,e){i.default.getStorageInfo().then((function(t){t.keys.filter((function(t){return t.indexOf(k)>=0&&T(P(t).date)})).map((function(t){i.default.remove(t).catch((function(){}))}))})).catch(t),i.default.get(m).then((function(e){var n=Object.keys(e.data).reduce((function(t,n){return T(new Date(n))||(t[n]=qt({},e.data[n])),t}),{});i.default.set(m,n).then(t).catch(t)})).catch(t)})).then((function(){new Promise((function(t,e){i.default.getStorageInfo().then((function(n){n.keys.indexOf(m)<0?i.default.set(m,{}).then((function(){t()})).catch(e):t()})).catch(e)})).then((function(){(function(t){return new Promise((function(e,n){var r=R(t);i.default.get(m).then((function(t){((t.data[s.default.stringify(new Date)]||{}).totalSize||0)+r.logSize>b?(u.default.saveLogFail(f.default.EXCEED_DAY_LIMIT),n(new Error("单天日志总大小将超过"+o.default.readableByte(b)+"，无法继续写入"))):i.default.getStorageInfo().then((function(t){var o=t.keys.filter((function(t){return t.indexOf(k)>=0&&s.default.isToday(P(t).date)&&1===P(t).version})).reduce((function(t,e){return t?Number(P(e).pageNo)>Number(P(t).pageNo)?e:t:e}),"");o?i.default.get(o).then((function(t){var a=t.data,s=t.data.totalSize||0;s+r.logSize>w?i.default.set(O(new Date,1,P(o).pageNo+1),{totalSize:r.logSize,logStringArray:[r]}).then((function(){e(r.logSize)})).catch(n):i.default.set(o,{totalSize:s+r.logSize,logStringArray:[].concat(d(a.logStringArray),[r])}).then((function(){e(r.logSize)})).catch(n)})).catch((function(t){i.default.set(O(new Date,1,P(o).pageNo+1),{totalSize:r.logSize,logStringArray:[r]}).then((function(){e(r.logSize)})).catch(n)})):i.default.get(m).then((function(t){var o=(t.data[s.default.stringify(new Date)]||{}).startPageInfo||{},a=isNaN(o.version_1)?0:Number(o.version_1);i.default.set(O(new Date,1,a),{totalSize:r.logSize,logStringArray:[r]}).then((function(){e(r.logSize)})).catch(n)})).catch(n)})).catch(n)})).catch(n)}))})(n).then((function(t){u.default.saveLogSucc(),i.default.get(m).then((function(n){var r=n.data,o=r[s.default.stringify(new Date)]||{},a=qt(o,{totalSize:(o.totalSize||0)+t}),c={};c[s.default.stringify(new Date)]=a;var u=qt(r,c);i.default.set(m,u).then((function(){e()})).catch((function(t){C("set DaysInfo failed after insert loganlog, may result in capacity overflow: ",t,e)}))})).catch((function(t){C("get DaysInfo failed after insert loganlog, may result in capacity overflow: ",t,e)}))})).catch((function(t){u.default.saveLogFail(f.default.SAVE_LOG_FAIL,"err: "+(t.errMsg||t.message||t.stack||t.toString()||"")),C("updateLoganLog failed: ",t,e)}))})).catch((function(t){u.default.saveLogFail(f.default.SAVE_LOG_FAIL,"initLoganDaysInfoWhenNotFound failed err: "+(t.errMsg||t.message||t.stack||t.toString()||"")),C("initLoganDaysInfoWhenNotFound failed: ",t,e)}))})).catch((function(t){u.default.saveLogFail(f.default.SAVE_LOG_FAIL,"clearExpired logs failed err: "+(t.errMsg||t.message||t.stack||t.toString()||"")),C("initLoganDaysInfoWhenNotFound failed: ",t,e)}))}},I=function t(n,r){var o=function(t){"function"==typeof n.errorHandler&&n.errorHandler(t),x=!1};if(r.length>0){var c=r.shift(),h=r.length>0?r[0]:null;i.default.get(c).then((function(d){var y=d.data.logStringArray.reduce((function(t,e){var n=JSON.parse(e.logString);return t.logArray.push(n.log),t}),{logArray:[]}),v=P(c),g=v.version,w=s.default.stringify(v.date),b=v.pageNo,S="";try{var x=wx.getSystemInfoSync();S=JSON.stringify({version:x.version||"",system:x.system||"",model:x.model||"",platform:x.platform||"",sdkVersion:x.SDKVersion||""})}catch(t){e.log("getSystemInfoSync error",t)}var O=Date.now(),A=("string"==typeof n.customReport?n.customReport:JSON.stringify(n.customReport||{})).substring(0,1024);a.default.send(l.default.get().devMode?"http://logan.plat.test.sankuai.com/logger/webLogUpload.json":"https://logan.sankuai.com/logger/webLogUpload.json",{webSource:l.default.get().appSource||"unknown",unionId:n.unionId||"unknown",environment:S,version:g,fileDate:w,logArray:y.logArray,ivArray:y.ivArray,logPageNo:b+1,client:"wxapp",unencrypted:!0,uploadSource:n.uploadSource||"userToast",customReportInfo:A},"POST").then((function(a){var l=Date.now()-O;a.data&&200===a.data.code?(function(t,e){if(!e)return!0;var n=P(t),r=P(e);return s.default.stringify(n.date)!==s.default.stringify(r.date)||n.version!==r.version}(c,h)&&(u.default.reportLogSucc(l),function(t,e,n){var r=function(){E=!1,_()};E=!0,i.default.get(m).then((function(o){var a=o.data,s=a[t]||{};s.startPageInfo=qt({},s.startPageInfo,p({},"version_"+e,n+1)),s.totalSize=0;var c=qt(a,p({},t,s));i.default.set(m,c).then((function(){i.default.getStorageInfo().then((function(n){n.keys.filter((function(n){return n.indexOf(k+"_"+t+"_"+e)>=0})).forEach((function(t){i.default.removeSync(t)})),r()})).catch((function(t){throw t}))})).catch((function(t){throw t}))})).catch((function(t){u.default.saveLogFail(f.default.UPDATE_RESUME_INFO_ERROR,"err: "+(t.errMsg||t.message||t.stack||t.toString()||"")),C("Get DaysInfo failed: ",t,r)}))}(w,g,b)),e.log("send succ! key: "+c),t(n,r)):(u.default.reportLogFail(f.default.REPORT_SERVER_ERROR,"serverCode: "+(a.data&&a.data.code),l),C("send failed!","code:"+(a.data&&a.data.code||"unknown"),(function(){o("问题反馈失败，错误代码:"+(a.data&&a.data.code||0))})))})).catch((function(t){var e=Date.now()-O;u.default.reportLogFail(f.default.REPORT_AJAX_ERROR,"err: "+(t.errMsg||t.message||t.stack||t.toString()||""),e),C("send failed!",t,(function(){o("网络请求错误，问题反馈失败，请稍后再试")}))}))})).catch((function(t){u.default.reportLogFail(f.default.REPORT_UNKNOWN_ERROR,"err: "+(t.errMsg||t.message||t.stack||t.toString()||""),0),C("获取日志"+c+"失败",t,(function(){o("获取"+c+"日志失败了")}))}))}else"function"==typeof n.succHandler&&n.succHandler(),x=!1},N=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};x?e.log("日志还在上报过程中..."):(x=!0,i.default.getStorageInfo().then((function(e){var n=e.keys.filter((function(t){return t.indexOf(k)>=0}));n.length>0?(n.sort(A),I(t,n)):C("日志为空","",(function(){"function"==typeof t.errorHandler&&t.errorHandler("没有相关日志需要上报~"),x=!1}))})).catch((function(n){e.log(n&&n.message,n&&n.stack),C("Get StorageInfo before report failed",n,(function(){"function"==typeof t.errorHandler&&t.errorHandler("获取存储信息失败了T^T，请稍后再试~"),x=!1}))})))};y=i.default.setSync("logan_session_token",o.default.generateRandomBytes(20)),v=new c.default({threshold:2,timeout:2e3,shakeHandler:function(){v.stop();var t="",n=l.default.get().customReport;n&&n.unionId?t=n.biz?n.biz+"|"+n.unionId:n.unionId:i.default.getSync("token")?t="token|"+i.default.getSync("token"):i.default.getSync("openid")?t="openid|"+i.default.getSync("openid"):i.default.getSync("openId")?t="openId|"+i.default.getSync("openId"):i.default.getSync("_lx_sdk_lxcuid")&&(t="lxcuid|"+i.default.getSync("_lx_sdk_lxcuid")),t=t.substring(0,256);var r=function(t,n){wx.showModal({confirmText:"继续反馈",cancelText:"取消",title:l.default.get().devMode?"dev模式问题反馈":"问题反馈",content:n?"点击继续反馈，将上传当前小程序日志作为反馈问题的参考":"建议在 Wi-Fi 环境下点击继续反馈，将上传当前小程序日志作为反馈问题的参考",success:function(n){if(n.confirm){wx.showLoading({title:"问题正在反馈..",mask:!1});var r=setTimeout((function(){C("反馈超时，","",(function(){wx.showToast({title:"反馈超时了，请稍后再试试",icon:"none",duration:2e3}),x=!1})),r=null}),2e4);N({customReport:l.default.get().customReport,unionId:t,succHandler:function(){clearTimeout(r),wx.hideLoading(),v.start(),t?wx.showModal({title:"提示",confirmText:"复制",cancelText:"关闭",content:"问题反馈成功！您的反馈号码为："+t+"，点击复制后该号会存入剪贴板，您可粘贴提供给客服或相关技术人员。感谢您的反馈。",success:function(n){n.confirm?wx.setClipboardData({data:t,success:function(t){wx.showToast({title:"Id复制成功!",icon:"success",duration:2e3})}}):n.cancel&&e.log("用户点击取消")}}):wx.showToast({title:"感谢您的反馈！",icon:"success",duration:2e3})},errorHandler:function(t){clearTimeout(r),wx.hideLoading(),v.start(),wx.showToast({title:t||"反馈出错了T^T，请稍后再试试",icon:"none",duration:2e3})}})}else n.cancel&&(v.start(),e.log("用户点击取消反馈"))}})};wx.getNetworkType({success:function(e){r(t,e.networkType&&"wifi"===e.networkType)},fail:function(){r(t,!1)}})}});var L={config:function(t){return function(t,e){t.enableShake!==e.enableShake&&(!0===e.enableShake?v.start():v.stop())}(qt({},l.default.get()),qt({},l.default.set(t))),L},log:function(t,n){var r=o.default.sizeOf(t||"");r<=0?e.log("日志内容为空"):r>=w?e.log("日志内容超过单条容量限制："+o.default.readableByte(w)+",无法写入"):(l.default.get().devMode&&e.log("[log in Logan][logType: "+(n||"default")+"]: "+t),S.push({logString:t,logType:n||"default"}),_())},report:N};t.exports=L}).call(e,n(0))},function(t,e){var n,r,o=t.exports={};function i(){throw new Error("setTimeout has not been defined")}function a(){throw new Error("clearTimeout has not been defined")}function s(t){if(n===setTimeout)return setTimeout(t,0);if((n===i||!n)&&setTimeout)return n=setTimeout,setTimeout(t,0);try{return n(t,0)}catch(e){try{return n.call(null,t,0)}catch(e){return n.call(this,t,0)}}}!function(){try{n="function"==typeof setTimeout?setTimeout:i}catch(t){n=i}try{r="function"==typeof clearTimeout?clearTimeout:a}catch(t){r=a}}();var c,u=[],f=!1,l=-1;function h(){f&&c&&(f=!1,c.length?u=c.concat(u):l=-1,u.length&&p())}function p(){if(!f){var t=s(h);f=!0;for(var e=u.length;e;){for(c=u,u=[];++l<e;)c&&c[l].run();l=-1,e=u.length}c=null,f=!1,function(t){if(r===clearTimeout)return clearTimeout(t);if((r===a||!r)&&clearTimeout)return r=clearTimeout,clearTimeout(t);try{r(t)}catch(e){try{return r.call(null,t)}catch(e){return r.call(this,t)}}}(t)}}function d(t,e){this.fun=t,this.array=e}function y(){}o.nextTick=function(t){var e=new Array(arguments.length-1);if(arguments.length>1)for(var n=1;n<arguments.length;n++)e[n-1]=arguments[n];u.push(new d(t,e)),1!==u.length||f||s(p)},d.prototype.run=function(){this.fun.apply(null,this.array)},o.title="browser",o.browser=!0,o.env={},o.argv=[],o.version="",o.versions={},o.on=y,o.addListener=y,o.once=y,o.off=y,o.removeListener=y,o.removeAllListeners=y,o.emit=y,o.prependListener=y,o.prependOnceListener=y,o.listeners=function(t){return[]},o.binding=function(t){throw new Error("process.binding is not supported")},o.cwd=function(){return"/"},o.chdir=function(t){throw new Error("process.chdir is not supported")},o.umask=function(){return 0}},function(t,e){t.exports=function(t){return t&&"object"===y(t)&&"function"==typeof t.copy&&"function"==typeof t.fill&&"function"==typeof t.readUInt8}},function(t,e){"function"==typeof Object.create?t.exports=function(t,e){t.super_=e,t.prototype=Object.create(e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}})}:t.exports=function(t,e){t.super_=e;var n=function(){};n.prototype=e.prototype,t.prototype=new n,t.prototype.constructor=t}},function(t,e,n){(function(e){var r=n(13);function o(t,e){if(t===e)return 0;for(var n=t.length,r=e.length,o=0,i=Math.min(n,r);o<i;++o)if(t[o]!==e[o]){n=t[o],r=e[o];break}return n<r?-1:r<n?1:0}function i(t){return e.Buffer&&"function"==typeof e.Buffer.isBuffer?e.Buffer.isBuffer(t):!(null==t||!t._isBuffer)}var a=n(2),s=Object.prototype.hasOwnProperty,c=Array.prototype.slice,u="foo"===function(){}.name;function f(t){return Object.prototype.toString.call(t)}function l(t){return!i(t)&&"function"==typeof e.ArrayBuffer&&("function"==typeof ArrayBuffer.isView?ArrayBuffer.isView(t):!!t&&(t instanceof DataView||!!(t.buffer&&t.buffer instanceof ArrayBuffer)))}var h=t.exports=k,p=/\s*function\s+([^\(\s]*)\s*/;function d(t){if(a.isFunction(t)){if(u)return t.name;var e=t.toString().match(p);return e&&e[1]}}function v(t,e){return"string"==typeof t?t.length<e?t:t.slice(0,e):t}function g(t){if(u||!a.isFunction(t))return a.inspect(t);var e=d(t);return"[Function"+(e?": "+e:"")+"]"}function m(t,e,n,r,o){throw new h.AssertionError({message:n,actual:t,expected:e,operator:r,stackStartFunction:o})}function k(t,e){t||m(t,!0,e,"==",h.ok)}function w(t,e,n,r){if(t===e)return!0;if(i(t)&&i(e))return 0===o(t,e);if(a.isDate(t)&&a.isDate(e))return t.getTime()===e.getTime();if(a.isRegExp(t)&&a.isRegExp(e))return t.source===e.source&&t.global===e.global&&t.multiline===e.multiline&&t.lastIndex===e.lastIndex&&t.ignoreCase===e.ignoreCase;if(null!==t&&"object"===y(t)||null!==e&&"object"===y(e)){if(l(t)&&l(e)&&f(t)===f(e)&&!(t instanceof Float32Array||t instanceof Float64Array))return 0===o(new Uint8Array(t.buffer),new Uint8Array(e.buffer));if(i(t)!==i(e))return!1;var s=(r=r||{actual:[],expected:[]}).actual.indexOf(t);return-1!==s&&s===r.expected.indexOf(e)||(r.actual.push(t),r.expected.push(e),function(t,e,n,r){if(null==t||null==e)return!1;if(a.isPrimitive(t)||a.isPrimitive(e))return t===e;if(n&&Object.getPrototypeOf(t)!==Object.getPrototypeOf(e))return!1;var o=b(t),i=b(e);if(o&&!i||!o&&i)return!1;if(o)return w(t=c.call(t),e=c.call(e),n);var s,u,f=x(t),l=x(e);if(f.length!==l.length)return!1;for(f.sort(),l.sort(),u=f.length-1;u>=0;u--)if(f[u]!==l[u])return!1;for(u=f.length-1;u>=0;u--)if(!w(t[s=f[u]],e[s],n,r))return!1;return!0}(t,e,n,r))}return n?t===e:t==e}function b(t){return"[object Arguments]"==Object.prototype.toString.call(t)}function S(t,e){if(!t||!e)return!1;if("[object RegExp]"==Object.prototype.toString.call(e))return e.test(t);try{if(t instanceof e)return!0}catch(t){}return!Error.isPrototypeOf(e)&&!0===e.call({},t)}function E(t,e,n,r){var o;if("function"!=typeof e)throw new TypeError('"block" argument must be a function');"string"==typeof n&&(r=n,n=null),o=function(t){var e;try{t()}catch(t){e=t}return e}(e),r=(n&&n.name?" ("+n.name+").":".")+(r?" "+r:"."),t&&!o&&m(o,n,"Missing expected exception"+r);var i="string"==typeof r,s=!t&&o&&!n;if((!t&&a.isError(o)&&i&&S(o,n)||s)&&m(o,n,"Got unwanted exception"+r),t&&o&&n&&!S(o,n)||!t&&o)throw o}h.AssertionError=function(t){this.name="AssertionError",this.actual=t.actual,this.expected=t.expected,this.operator=t.operator,t.message?(this.message=t.message,this.generatedMessage=!1):(this.message=function(t){return v(g(t.actual),128)+" "+t.operator+" "+v(g(t.expected),128)}(this),this.generatedMessage=!0);var e=t.stackStartFunction||m;if(Error.captureStackTrace)Error.captureStackTrace(this,e);else{var n=new Error;if(n.stack){var r=n.stack,o=d(e),i=r.indexOf("\n"+o);if(i>=0){var a=r.indexOf("\n",i+1);r=r.substring(a+1)}this.stack=r}}},a.inherits(h.AssertionError,Error),h.fail=m,h.ok=k,h.equal=function(t,e,n){t!=e&&m(t,e,n,"==",h.equal)},h.notEqual=function(t,e,n){t==e&&m(t,e,n,"!=",h.notEqual)},h.deepEqual=function(t,e,n){w(t,e,!1)||m(t,e,n,"deepEqual",h.deepEqual)},h.deepStrictEqual=function(t,e,n){w(t,e,!0)||m(t,e,n,"deepStrictEqual",h.deepStrictEqual)},h.notDeepEqual=function(t,e,n){w(t,e,!1)&&m(t,e,n,"notDeepEqual",h.notDeepEqual)},h.notDeepStrictEqual=function t(e,n,r){w(e,n,!0)&&m(e,n,r,"notDeepStrictEqual",t)},h.strictEqual=function(t,e,n){t!==e&&m(t,e,n,"===",h.strictEqual)},h.notStrictEqual=function(t,e,n){t===e&&m(t,e,n,"!==",h.notStrictEqual)},h.throws=function(t,e,n){E(!0,t,e,n)},h.doesNotThrow=function(t,e,n){E(!1,t,e,n)},h.ifError=function(t){if(t)throw t},h.strict=r((function t(e,n){e||m(e,!0,n,"==",t)}),h,{equal:h.strictEqual,deepEqual:h.deepStrictEqual,notEqual:h.notStrictEqual,notDeepEqual:h.notDeepStrictEqual}),h.strict.strict=h.strict;var x=Object.keys||function(t){var e=[];for(var n in t)s.call(t,n)&&e.push(n);return e}}).call(e,n(1))},function(t,e,n){var r=Object.getOwnPropertySymbols,o=Object.prototype.hasOwnProperty,i=Object.prototype.propertyIsEnumerable;function a(t){if(null==t)throw new TypeError("Object.assign cannot be called with null or undefined");return Object(t)}t.exports=function(){try{if(!Object.assign)return!1;var t=new String("abc");if(t[5]="de","5"===Object.getOwnPropertyNames(t)[0])return!1;for(var e={},n=0;n<10;n++)e["_"+String.fromCharCode(n)]=n;if("0123456789"!==Object.getOwnPropertyNames(e).map((function(t){return e[t]})).join(""))return!1;var r={};return"abcdefghijklmnopqrst".split("").forEach((function(t){r[t]=t})),"abcdefghijklmnopqrst"===Object.keys(qt({},r)).join("")}catch(t){return!1}}()?Object.assign:function(t,e){for(var n,s,c=a(t),u=1;u<arguments.length;u++){for(var f in n=Object(arguments[u]))o.call(n,f)&&(c[f]=n[f]);if(r){s=r(n);for(var l=0;l<s.length;l++)i.call(n,s[l])&&(c[s[l]]=n[s[l]])}}return c}},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0});var r=i(n(15)),o=i(n(16));function i(t){return t&&t.__esModule?t:{default:t}}e.default={changeToBase64:function(t){return r.default.parse(t).toString(o.default)}}},function(t,e,n){t.exports=n(3).enc.Utf8},function(t,e,n){var r;t.exports=(r=n(3),function(){var t=r,e=t.lib.WordArray;function n(t,n,r){for(var o=[],i=0,a=0;a<n;a++)if(a%4){var s=r[t.charCodeAt(a-1)]<<a%4*2,c=r[t.charCodeAt(a)]>>>6-a%4*2;o[i>>>2]|=(s|c)<<24-i%4*8,i++}return e.create(o,i)}t.enc.Base64={stringify:function(t){var e=t.words,n=t.sigBytes,r=this._map;t.clamp();for(var o=[],i=0;i<n;i+=3)for(var a=(e[i>>>2]>>>24-i%4*8&255)<<16|(e[i+1>>>2]>>>24-(i+1)%4*8&255)<<8|e[i+2>>>2]>>>24-(i+2)%4*8&255,s=0;s<4&&i+.75*s<n;s++)o.push(r.charAt(a>>>6*(3-s)&63));var c=r.charAt(64);if(c)for(;o.length%4;)o.push(c);return o.join("")},parse:function(t){var e=t.length,r=this._map,o=this._reverseMap;if(!o){o=this._reverseMap=[];for(var i=0;i<r.length;i++)o[r.charCodeAt(i)]=i}var a=r.charAt(64);if(a){var s=t.indexOf(a);-1!==s&&(e=s)}return n(t,e,o)},_map:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="}}(),r.enc.Base64)},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0});var r=1024,o=1048576,i=1073741824;e.default={sizeOf:function(t,e){var n,r,o,i=0;if("utf-16"===(e=e?e.toLowerCase():"")||"utf16"===e)for(r=0,o=t.length;r<o;r++)i+=(n=t.charCodeAt(r))<=65535?2:4;else for(r=0,o=t.length;r<o;r++)i+=(n=t.charCodeAt(r))<=127?1:n<=2047?2:n<=65535?3:4;return i},readableByte:function(t,e){return e=e||0,t>=i?(t/i).toFixed(e)+"G":t>=o?(t/o).toFixed(e)+"M":t>=r?(t/r).toFixed(e)+"K":(t||0)+"B"},K_BYTE:r,M_BYTE:o,G_BYTE:i,generateRandomBytes:function(t){for(var e="",n=parseInt(t/8)+1,r=0;r<n;r++){var o=r===n-1?t%8:8;e+=Math.random().toString(36).substr(2,o)}return e}}},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0});var n=function(t){return new Promise((function(e,n){t((function(t){e(t)}),(function(t){n(t)}))}))};e.default={set:function(t,e){return n((function(n,r){wx.setStorage({key:t,data:e,success:n,fail:r})}))},setSync:function(e,n){try{return wx.setStorageSync(e,n),n}catch(n){return t.log("setSync by key: "+e+" failed, "+(n.errMsg||n.message||n.toString())),""}},get:function(t){return n((function(e,n){wx.getStorage({key:t,success:e,fail:n})}))},getSync:function(e){try{return wx.getStorageSync(e)}catch(n){return t.log("getSync by key: "+e+" failed, "+n.errMsg),""}},remove:function(t){return n((function(e,n){wx.removeStorage({key:t,success:e,fail:n})}))},removeSync:function(t){try{wx.removeStorageSync(t)}catch(e){throw new Error("remove storage sync with key: "+t+" error: "+e)}},getStorageInfo:function(){return n((function(t,e){wx.getStorageInfo({success:t,fail:e})}))}}}).call(e,n(0))},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0});var r=864e5,o=function(t){if("Invalid Date"==t)throw new Error("Invalid Date");return!0},i=function(t){return o(t),new Date(t.getFullYear(),t.getMonth(),t.getDate()).getTime()},a=function(t,e){return o(t),i(new Date(t.getTime()+e*r))};e.default={ONE_DAY_TIME_SPAN:r,checkDate:o,stringify:function(t){return o(t),t.getFullYear()+"-"+(t.getMonth()+1<10?"0"+(t.getMonth()+1):t.getMonth()+1)+"-"+(t.getDate()<10?"0"+t.getDate():t.getDate())},getDawnTime:i,isToday:function(t){o(t);var e=i(new Date);return t.getTime()>=e&&t.getTime()<a(new Date,1)},getOffsetDayTime:a,dayTimeWithinRange:function(t,e,n){return t<=n&&t>=e}}},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0});var n="function"==typeof Symbol&&"symbol"===y(Symbol.iterator)?function(t){return y(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":y(t)};function r(e){if(this.hasDeviceMotion=wx.onAccelerometerChange,this.options={threshold:3,timeout:2e3,shakeHandler:function(){t.log("shaked!")}},"object"===(void 0===e?"undefined":n(e)))for(var r in e)e.hasOwnProperty(r)&&(this.options[r]=e[r]);this.lastTime=new Date,this.lastX=null,this.lastY=null,this.lastZ=null}r.prototype.reset=function(){this.lastTime=new Date,this.lastX=null,this.lastY=null,this.lastZ=null},r.prototype.start=function(){var t=this;this.reset(),this.hasDeviceMotion&&(wx.startAccelerometer&&wx.startAccelerometer(),wx.onAccelerometerChange((function(e){t.devicemotion(e)})))},r.prototype.stop=function(){this.hasDeviceMotion&&wx.stopAccelerometer&&wx.stopAccelerometer(),this.reset()},r.prototype.devicemotion=function(t){var e,n,r,o=t;if(null===this.lastX&&null===this.lastY&&null===this.lastZ)return this.lastX=o.x,this.lastY=o.y,void(this.lastZ=o.z);e=Math.abs(this.lastX-o.x),n=Math.abs(this.lastY-o.y),r=Math.abs(this.lastZ-o.z),(e>this.options.threshold&&n>this.options.threshold||e>this.options.threshold&&r>this.options.threshold||n>this.options.threshold&&r>this.options.threshold)&&(new Date).getTime()-this.lastTime.getTime()>this.options.timeout&&("function"==typeof this.options.shakeHandler&&this.options.shakeHandler(),this.lastTime=new Date),this.lastX=o.x,this.lastY=o.y,this.lastZ=o.z},e.default=r}).call(e,n(0))},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0});var r=a(n(4)),o=a(n(5)),i=a(n(6));function a(t){return t&&t.__esModule?t:{default:t}}var s=["resourceUrl","timestamp","requestbyte","responsebyte","responsetime","project","pageUrl","statusCode","firstCategory","secondCategory","logContent"],c=!1,u=!1,f=function(t,e,n,o){var a={resourceUrl:t,timestamp:Date.now(),requestbyte:0,responsebyte:0,responsetime:o||0,project:"logan-wxapp",pageUrl:i.default.get().appSource||"",statusCode:"|"+e,firstCategory:null===n?"":"ajaxError",secondCategory:null===n?"":t,logContent:n||""};r.default.send(i.default.get().devMode?"https://catfront.51ping.com/api/batch?v=1&sdk=1.7.8":"https://catfront.dianping.com/api/batch?v=1&sdk=1.7.8","c="+encodeURIComponent(function(t){var e=[],n=s.map((function(e){return t[e]}));return e.push("S\t"),e.push(n.join("\t")),e.join("\n")}(a)),"POST").then((function(){})).catch((function(){}))};e.default={saveLogSucc:function(){c||(c=!0,u=!1,f(o.default.SAVE_SUCC.msg,o.default.SAVE_SUCC.code,null,0))},saveLogFail:function(t,e){u||(u=!0,c=!1,f(t&&t.msg||o.default.UNKNOWN_ERROR.msg,t&&t.code||o.default.UNKNOWN_ERROR.code,e||"",0))},reportLogSucc:function(t){f(o.default.REPORT_SUCC.msg,o.default.REPORT_SUCC.code,null,t||0)},reportLogFail:function(t,e,n){f(t&&t.msg||o.default.REPORT_UNKNOWN_ERROR.msg,t&&t.code||o.default.REPORT_UNKNOWN_ERROR.code,e||"",n||0)}}}])},t.exports=n()}))),ci=ii(ai((function(t,e){var n;n=function(){return function(t){var e={};function n(r){if(e[r])return e[r].exports;var o=e[r]={i:r,l:!1,exports:{}};return t[r].call(o.exports,o,o.exports,n),o.l=!0,o.exports}return n.m=t,n.c=e,n.d=function(t,e,r){n.o(t,e)||Object.defineProperty(t,e,{configurable:!1,enumerable:!0,get:r})},n.n=function(t){var e=t&&t.__esModule?function(){return t.default}:function(){return t};return n.d(e,"a",e),e},n.o=function(t,e){return Object.prototype.hasOwnProperty.call(t,e)},n.p="",n(n.s=10)}([function(t,e,n){(function(e){var r,o=n(6),i=n(16),a=n(17),s=Array.prototype.slice,c={};r=void 0!==e&&e.console?e.console:void 0!==V&&V.console?V.console:{};for(var u=[[function(){},"log"],[function(){r.log.apply(r,arguments)},"info"],[function(){r.log.apply(r,arguments)},"warn"],[function(){r.warn.apply(r,arguments)},"error"],[function(t){c[t]=a()},"time"],[function(t){var e=c[t];if(!e)throw new Error("No such label: "+t);var n=a()-e;r.log(t+": "+n+"ms")},"timeEnd"],[function(){var t=new Error;t.name="Trace",t.message=o.format.apply(null,arguments),r.error(t.stack)},"trace"],[function(t){r.log(o.inspect(t)+"\n")},"dir"],[function(t){if(!t){var e=s.call(arguments,1);i.ok(!1,o.format.apply(null,e))}},"assert"]],f=0;f<u.length;f++){var l=u[f],h=l[0],p=l[1];r[p]||(r[p]=h)}t.exports=r}).call(e,n(5))},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0}),e.serialize=o,e.requestQueue=function t(e){if(e&&i.push(e),i.length>1&&e);else{var n=i[0],o=n.complete;n.complete=function(e){i.shift(),i.length&&t(),o&&o.call(this,e)},r.context.request(n)}},e.rnd=a,e.rndSeed=s,e.MSID=function(){var t=[],e=(new Date).getTime();return t.push(e.toString(16)),t.push(s()),t.push(s()),t.push(s()),t.join("-")},e.getVersions=c,e.getReportVersions=function(t){return o(c(t))},e.stringify=function(t,e){if(!e)return t;var n=[];for(var r in e)e.hasOwnProperty(r)&&n.push(r+"="+e[r]);return~t.indexOf("?")?t+"&"+n.join("&"):t+"?"+n.join("&")},e.extend=function(t,e){var n={};if(t)for(var r in t)n[r]=t[r];if(e)for(var o in e)e.hasOwnProperty(o)&&void 0!==e[o]&&(n[o]=e[o]);return n};var r=n(3);function o(t){var e=[];for(var n in t)t.hasOwnProperty(n)&&e.push(encodeURIComponent(n)+"="+encodeURIComponent(t[n]));return e.join("&")}var i=[];function a(){return 65535*Math.random()}function s(){return Math.ceil(a()).toString(16)}function c(t){var e=t.version||{},n=e.wxAppVersion||e.appVersion||t.wxAppVersion||"Unknown",o=e.wxVersion||t.wxVersion||"Unknown",i=e.wxLibVersion||t.wxLibVersion||"Unknown",a={};return a[r.channel+"AppVersion"]=n,a[r.channel+"Version"]=o,a[r.channel+"LibVersion"]=i,a}},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0});e.getPageUrl=i,e.getEnv=function(){try{var e=i();return new Promise((function(t,n){Object.keys(o).length?t(qt({pageUrl:e},o)):Promise.all([a(),s()]).then((function(n){var i=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var n=[],r=!0,o=!1,i=void 0;try{for(var a,s=t[Symbol.iterator]();!(r=(a=s.next()).done)&&(n.push(a.value),!e||n.length!==e);r=!0);}catch(t){o=!0,i=t}finally{try{!r&&s.return&&s.return()}finally{if(o)throw i}}return n}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")}(n,2),a=i[0],s=i[1];if(a&&s){var c=r.Container;o=qt({},s,{container:c},{network:a},{unionId:""}),t(qt({},o,{pageUrl:e}))}else t({})})).catch((function(){t({})}))}))}catch(e){t.log("getEnv err")}};var r=n(3),o={};function i(){try{var t=getCurrentPages()||[];if(t.length){var e=t[t.length-1];return e?e.route||e.__route__:"Unknown"}return"app"}catch(t){return"app"}}function a(){try{return r.context.onNetworkStatusChange&&r.context.onNetworkStatusChange((function(t){t&&t.networkType&&(o.network=t.networkType)})),new Promise((function(t,e){r.context.getNetworkType({success:function(e){t(e.networkType)},fail:function(){t("unknown network")}}),setTimeout((function(){t("unknown network")}),2e3)}))}catch(e){t.log("getNetWorkType err "+e)}}function s(){try{return new Promise((function(t,e){r.context.getSystemInfo({success:function(e){if(e){var n=e.system,r=void 0===n?"":n,o=e.version,i=void 0===o?"Unknown":o,a=e.SDKVersion,s=void 0===a?"Unknown":a,c=r.toLowerCase().match(/ios/)?"iOS":"Android";t({os:c,wxVersion:i,wxLibVersion:s})}else t("unknown system")},fail:function(){t("unknown system")}})}))}catch(e){t.log("getSystemInfo err "+e)}}}).call(e,n(0))},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0});var n=void 0,r="wx",o="MicroMessenger",i="当前环境为微信",a=void 0,s=void 0,c=void 0;try{"undefined"!=typeof wx&&wx.getSystemInfo?e.context=n=wx:"undefined"!=typeof swan&&swan.getSystemInfo?(a=swan,i="当前环境为百度"):"undefined"!=typeof tt&&tt.getSystemInfo?(s=tt,i="当前环境为头条"):"undefined"!=typeof ks&&ks.getSystemInfo&&(c=ks,i="当前环境为快手")}catch(t){}t.log(i),a?(e.context=n=a,e.channel=r="bd",e.Container=o="BaiduContainer"):s?(e.context=n=s,e.channel=r="tt",e.Container=o="ToutiaoContainer"):c?(e.context=n=c,e.channel=r="ks",e.Container=o="KuaiShouContainer"):e.context=n=wx,"undefined"!=typeof mmp&&(e.Container=o=""),e.context=n,e.channel=r,e.Container=o}).call(e,n(0))},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0}),e.STOREKEY="WXOWLKEY",e.VERSION="1.1.13",e.LEVEL={ERROR:"error",INFO:"info",WARN:"warn",DEBUG:"debug"},e.CATEGORY={SCRIPT:"jsError",AJAX:"ajaxError",RESOURCE:"resourceError"}},function(t,e){var n;n=function(){return this}();try{n=n||Function("return this")()||(0,eval)("this")}catch(t){"object"===y(V)&&(n=V)}t.exports=n},function(t,e,n){(function(t,r,o){var i=/%[sdj%]/g;e.format=function(t){if(!k(t)){for(var e=[],n=0;n<arguments.length;n++)e.push(c(arguments[n]));return e.join(" ")}n=1;for(var r=arguments,o=r.length,a=String(t).replace(i,(function(t){if("%%"===t)return"%";if(n>=o)return t;switch(t){case"%s":return String(r[n++]);case"%d":return Number(r[n++]);case"%j":try{return JSON.stringify(r[n++])}catch(t){return"[Circular]"}default:return t}})),s=r[n];n<o;s=r[++n])g(s)||!S(s)?a+=" "+s:a+=" "+c(s);return a},e.deprecate=function(n,i){if(w(t.process))return function(){return e.deprecate(n,i).apply(this,arguments)};if(!0===r.noDeprecation)return n;var a=!1;return function(){if(!a){if(r.throwDeprecation)throw new Error(i);r.traceDeprecation?o.trace(i):o.error(i),a=!0}return n.apply(this,arguments)}};var a,s={};function c(t,n){var r={seen:[],stylize:f};return arguments.length>=3&&(r.depth=arguments[2]),arguments.length>=4&&(r.colors=arguments[3]),v(n)?r.showHidden=n:n&&e._extend(r,n),w(r.showHidden)&&(r.showHidden=!1),w(r.depth)&&(r.depth=2),w(r.colors)&&(r.colors=!1),w(r.customInspect)&&(r.customInspect=!0),r.colors&&(r.stylize=u),l(r,t,r.depth)}function u(t,e){var n=c.styles[e];return n?"["+c.colors[n][0]+"m"+t+"["+c.colors[n][1]+"m":t}function f(t,e){return t}function l(t,n,r){if(t.customInspect&&n&&O(n.inspect)&&n.inspect!==e.inspect&&(!n.constructor||n.constructor.prototype!==n)){var o=n.inspect(r,t);return k(o)||(o=l(t,o,r)),o}var i=function(t,e){if(w(e))return t.stylize("undefined","undefined");if(k(e)){var n="'"+JSON.stringify(e).replace(/^"|"$/g,"").replace(/'/g,"\\'").replace(/\\"/g,'"')+"'";return t.stylize(n,"string")}return m(e)?t.stylize(""+e,"number"):v(e)?t.stylize(""+e,"boolean"):g(e)?t.stylize("null","null"):void 0}(t,n);if(i)return i;var a=Object.keys(n),s=function(t){var e={};return t.forEach((function(t,n){e[t]=!0})),e}(a);if(t.showHidden&&(a=Object.getOwnPropertyNames(n)),x(n)&&(a.indexOf("message")>=0||a.indexOf("description")>=0))return h(n);if(0===a.length){if(O(n)){var c=n.name?": "+n.name:"";return t.stylize("[Function"+c+"]","special")}if(b(n))return t.stylize(RegExp.prototype.toString.call(n),"regexp");if(E(n))return t.stylize(Date.prototype.toString.call(n),"date");if(x(n))return h(n)}var u,f="",y=!1,S=["{","}"];return d(n)&&(y=!0,S=["[","]"]),O(n)&&(f=" [Function"+(n.name?": "+n.name:"")+"]"),b(n)&&(f=" "+RegExp.prototype.toString.call(n)),E(n)&&(f=" "+Date.prototype.toUTCString.call(n)),x(n)&&(f=" "+h(n)),0!==a.length||y&&0!=n.length?r<0?b(n)?t.stylize(RegExp.prototype.toString.call(n),"regexp"):t.stylize("[Object]","special"):(t.seen.push(n),u=y?function(t,e,n,r,o){for(var i=[],a=0,s=e.length;a<s;++a)R(e,String(a))?i.push(p(t,e,n,r,String(a),!0)):i.push("");return o.forEach((function(o){o.match(/^\d+$/)||i.push(p(t,e,n,r,o,!0))})),i}(t,n,r,s,a):a.map((function(e){return p(t,n,r,s,e,y)})),t.seen.pop(),function(t,e,n){return t.reduce((function(t,e){return e.indexOf("\n"),t+e.replace(/\u001b\[\d\d?m/g,"").length+1}),0)>60?n[0]+(""===e?"":e+"\n ")+" "+t.join(",\n  ")+" "+n[1]:n[0]+e+" "+t.join(", ")+" "+n[1]}(u,f,S)):S[0]+f+S[1]}function h(t){return"["+Error.prototype.toString.call(t)+"]"}function p(t,e,n,r,o,i){var a,s,c;if((c=Object.getOwnPropertyDescriptor(e,o)||{value:e[o]}).get?s=c.set?t.stylize("[Getter/Setter]","special"):t.stylize("[Getter]","special"):c.set&&(s=t.stylize("[Setter]","special")),R(r,o)||(a="["+o+"]"),s||(t.seen.indexOf(c.value)<0?(s=g(n)?l(t,c.value,null):l(t,c.value,n-1)).indexOf("\n")>-1&&(s=i?s.split("\n").map((function(t){return"  "+t})).join("\n").substr(2):"\n"+s.split("\n").map((function(t){return"   "+t})).join("\n")):s=t.stylize("[Circular]","special")),w(a)){if(i&&o.match(/^\d+$/))return s;(a=JSON.stringify(""+o)).match(/^"([a-zA-Z_][a-zA-Z_0-9]*)"$/)?(a=a.substr(1,a.length-2),a=t.stylize(a,"name")):(a=a.replace(/'/g,"\\'").replace(/\\"/g,'"').replace(/(^"|"$)/g,"'"),a=t.stylize(a,"string"))}return a+": "+s}function d(t){return Array.isArray(t)}function v(t){return"boolean"==typeof t}function g(t){return null===t}function m(t){return"number"==typeof t}function k(t){return"string"==typeof t}function w(t){return void 0===t}function b(t){return S(t)&&"[object RegExp]"===P(t)}function S(t){return"object"===y(t)&&null!==t}function E(t){return S(t)&&"[object Date]"===P(t)}function x(t){return S(t)&&("[object Error]"===P(t)||t instanceof Error)}function O(t){return"function"==typeof t}function P(t){return Object.prototype.toString.call(t)}function A(t){return t<10?"0"+t.toString(10):t.toString(10)}e.debuglog=function(t){if(w(a)&&(a=r.env.NODE_DEBUG||""),t=t.toUpperCase(),!s[t])if(new RegExp("\\b"+t+"\\b","i").test(a)){var n=r.pid;s[t]=function(){var r=e.format.apply(e,arguments);o.error("%s %d: %s",t,n,r)}}else s[t]=function(){};return s[t]},e.inspect=c,c.colors={bold:[1,22],italic:[3,23],underline:[4,24],inverse:[7,27],white:[37,39],grey:[90,39],black:[30,39],blue:[34,39],cyan:[36,39],green:[32,39],magenta:[35,39],red:[31,39],yellow:[33,39]},c.styles={special:"cyan",number:"yellow",boolean:"yellow",undefined:"grey",null:"bold",string:"green",date:"magenta",regexp:"red"},e.isArray=d,e.isBoolean=v,e.isNull=g,e.isNullOrUndefined=function(t){return null==t},e.isNumber=m,e.isString=k,e.isSymbol=function(t){return"symbol"===y(t)},e.isUndefined=w,e.isRegExp=b,e.isObject=S,e.isDate=E,e.isError=x,e.isFunction=O,e.isPrimitive=function(t){return null===t||"boolean"==typeof t||"number"==typeof t||"string"==typeof t||"symbol"===y(t)||void 0===t},e.isBuffer=n(14);var T=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function C(){var t=new Date,e=[A(t.getHours()),A(t.getMinutes()),A(t.getSeconds())].join(":");return[t.getDate(),T[t.getMonth()],e].join(" ")}function R(t,e){return Object.prototype.hasOwnProperty.call(t,e)}e.log=function(){o.log("%s - %s",C(),e.format.apply(e,arguments))},e.inherits=n(15),e._extend=function(t,e){if(!e||!S(e))return t;for(var n=Object.keys(e),r=n.length;r--;)t[n[r]]=e[n[r]];return t}}).call(e,n(5),n(13),n(0))},function(t,e,n){function r(){return(65536*(1+Math.random())|0).toString(16).substring(1)}t.exports=function(){return r()+r()+"-"+r()+"-"+r()+"-"+r()+"-"+r()+r()+r()}},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0});var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),o=n(1),i=n(4),a=["project","pageUrl","resourceUrl","category","sec_category","level","timestamp","content"],s=["rowNum","colNum"].concat(a),c=function(){function t(e){if(function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,t),e){for(var n in e)e.hasOwnProperty(n)&&(this[n]=e[n]);this.parse()}}return r(t,[{key:"parse",value:function(){this.category||(this.category=i.CATEGORY.SCRIPT),this.level||(this.level=i.LEVEL.ERROR),this.timestamp||(this.timestamp=Date.now()),this.sec_category||(this.sec_category="default")}},{key:"isEqual",value:function(t){return this.sec_category===t.sec_category&&this.resourceUrl===t.resourceUrl&&this.content===t.content}},{key:"update",value:function(t){for(var e in t)void 0!==t[e]&&-1!==s.indexOf(e)&&(this[e]=t[e]);return this}},{key:"updateTags",value:function(t){var e=(0,o.extend)(this.tags||{},t);return this.tags=e,this}},{key:"toJson",value:function(){var t=this,e=this.rowNum,n=this.colNum,r={};return a.map((function(e){void 0!==t[e]&&(r[e]=t[e])})),r.category===i.CATEGORY.SCRIPT&&e&&n&&(r.dynamicMetric={rowNum:e,colNum:n}),this.tags&&(r.dynamicMetric=(0,o.extend)(r.dynamicMetric||{},this.tags)),r}}]),t}();c.LEVEL=i.LEVEL,c.CATEGORY=i.CATEGORY,e.default=c},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0});var r=n(2),o=void 0,i=!1,a={queue:[],ready:function(){var e=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};try{var a=n.LoganAPI,s=n.project,c=n.loganConfig;i=!0;var u=function(){for(c&&(o=o.config(c)),o.log("[新小程序项目]：项目-> "+s+" 对应页面-> "+(0,r.getPageUrl)());e.queue.length;){var t=e.queue.shift();o.log(t)}};a?(o=a,u()):t.log("当前暂不支持log")}catch(e){t.log("logan ready err")}},log:function(e){if(i)try{o?o.log(e,"owl"):this.queue.push(e)}catch(e){t.log("logan log err")}}};e.default=a}).call(e,n(0))},function(t,e,n){t.exports=n(11)},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0}),e.OWL=e.owl=void 0;var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}();e.page=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:Page;(0,y.default)(w,t,e)},e.app=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:App;(0,v.default)(w,t,e)},e.request=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:w;return(0,g.default)(t,e)};var o=m(n(12)),i=m(n(18)),a=m(n(19)),s=m(n(21)),c=m(n(22)),u=m(n(23)),f=m(n(24)),l=n(2),h=m(n(8)),p=m(n(9)),d=m(n(7)),y=m(n(25)),v=m(n(26)),g=m(n(27));function m(t){return t&&t.__esModule?t:{default:t}}var k=function(){function t(e){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,t);var n=new o.default(e);this.error=new i.default(n),this.resource=new a.default(n,this.error),this.pageSpeed=new s.default(n),this.pvManager=new c.default(n),this.logManager=new f.default(n),this.cfgManager=n,this.init()}return r(t,[{key:"init",value:function(){var t=this;(0,l.getEnv)().then((function(e){t.cfgManager.setExtension(e)}))}},{key:"newMetric",value:function(){return new u.default(this.cfgManager)}},{key:"report",value:function(){this.error.report(),this.resource.report(),this.pageSpeed.report()}},{key:"reportPv",value:function(){this.pvManager.report()}},{key:"resetPv",value:function(){var t={pageId:"owl-"+(0,d.default)()};this.cfgManager.set(t),this.pvManager.report(t)}}]),t}(),w=new k({});w.OWL=k,w.errorModel=h.default,w.start=function(t){if(!this.isStarted){this.isStarted=!0,t&&this.cfgManager.set(t);var e=this.cfgManager.get("logan");e&&e.enable&&p.default.ready({LoganAPI:e.Logan,project:this.cfgManager.get("project"),loganConfig:e.config})}},e.owl=w,e.OWL=k},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0});var r,o="function"==typeof Symbol&&"symbol"===y(Symbol.iterator)?function(t){return y(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":y(t)},i=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),a=n(4),s=n(3),c=n(1),u=(r=n(7))&&r.__esModule?r:{default:r},f="https://catfront.dianping.com",l=["region","operator","network","container","os","unionId"],h=function(){function e(t){if(function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),this._config={devMode:!1,project:"",pageUrl:"",autoCatch:{pv:!0},resource:{sample:.1,errSample:.2},page:{sample:.5},error:{sample:1,maxSize:10240,maxNum:100,maxTime:6e4},version:{},logan:{enable:!1},hasRecordApp:!1,pageId:"owl-"+(0,u.default)()},this.config={},this.userConfig={},this.url=f,t?this.set(t):this.config=this._config,this.baseQuery={v:1,sdk:a.VERSION},this.apiPaths={log:"/api/log",error:"/api/log",page:"/api/speed",resource:"/batch",metric:"/api/metric",pv:"/api/pv"},this.extensions={},!t.unionId)try{var n=s.context.getStorageSync(a.STOREKEY+"-unionId");n?this.config.unionId=n:(this.config.unionId=(0,c.MSID)(),this.cacheUnionId(this.config.unionId))}catch(t){this.config.unionId=""}}return i(e,[{key:"_update",value:function(){this.config=this._config;try{for(var e in this.userConfig){var n=this.userConfig[e];"object"!==(void 0===n?"undefined":o(n))||n instanceof RegExp||n instanceof Array?this.config[e]=n:this.config[e]=(0,c.extend)(this.config[e],this.userConfig[e])}}catch(e){t.log("_update err")}}},{key:"update",value:function(e,n){try{if(!e||!n)return void t.log("参数错误");"unionId"===e?this.cacheUnionId(n):this.config[e]=n}catch(e){t.log("update err")}}},{key:"get",value:function(t){return t?this.config[t]:this.config}},{key:"set",value:function(e){try{for(var n in e)e.hasOwnProperty(n)&&("devMode"===n&&this.setApiDomain(e[n]),"object"!==o(e[n])||e[n]instanceof RegExp||e[n]instanceof Array?this.userConfig[n]=e[n]:this.userConfig[n]=(0,c.extend)(this.userConfig[n],e[n]));this._update()}catch(e){t.log("set err")}}},{key:"getApiPath",value:function(t){var e=this.apiPaths[t];return(0,c.stringify)(this.url+e,this.baseQuery)}},{key:"setApiDomain",value:function(t){this.url=t?"https://catfront.51ping.com":f}},{key:"getExtension",value:function(t){return t?this.extensions[t]:this.extensions}},{key:"setExtension",value:function(e){try{for(var n in e)if(e.hasOwnProperty(n)){var r=e[n];-1!==l.indexOf(n)?this.extensions[n]="unionId"===n?this.config.unionId:r:this.config.version[n]=r}}catch(e){t.log("setExtension err")}}},{key:"cacheUnionId",value:function(t){s.context.setStorage({key:a.STOREKEY+"-unionId",data:t})}}]),e}();e.default=h}).call(e,n(0))},function(t,e){var n,r,o=t.exports={};function i(){throw new Error("setTimeout has not been defined")}function a(){throw new Error("clearTimeout has not been defined")}function s(t){if(n===setTimeout)return setTimeout(t,0);if((n===i||!n)&&setTimeout)return n=setTimeout,setTimeout(t,0);try{return n(t,0)}catch(e){try{return n.call(null,t,0)}catch(e){return n.call(this,t,0)}}}!function(){try{n="function"==typeof setTimeout?setTimeout:i}catch(t){n=i}try{r="function"==typeof clearTimeout?clearTimeout:a}catch(t){r=a}}();var c,u=[],f=!1,l=-1;function h(){f&&c&&(f=!1,c.length?u=c.concat(u):l=-1,u.length&&p())}function p(){if(!f){var t=s(h);f=!0;for(var e=u.length;e;){for(c=u,u=[];++l<e;)c&&c[l].run();l=-1,e=u.length}c=null,f=!1,function(t){if(r===clearTimeout)return clearTimeout(t);if((r===a||!r)&&clearTimeout)return r=clearTimeout,clearTimeout(t);try{r(t)}catch(e){try{return r.call(null,t)}catch(e){return r.call(this,t)}}}(t)}}function d(t,e){this.fun=t,this.array=e}function y(){}o.nextTick=function(t){var e=new Array(arguments.length-1);if(arguments.length>1)for(var n=1;n<arguments.length;n++)e[n-1]=arguments[n];u.push(new d(t,e)),1!==u.length||f||s(p)},d.prototype.run=function(){this.fun.apply(null,this.array)},o.title="browser",o.browser=!0,o.env={},o.argv=[],o.version="",o.versions={},o.on=y,o.addListener=y,o.once=y,o.off=y,o.removeListener=y,o.removeAllListeners=y,o.emit=y,o.prependListener=y,o.prependOnceListener=y,o.listeners=function(t){return[]},o.binding=function(t){throw new Error("process.binding is not supported")},o.cwd=function(){return"/"},o.chdir=function(t){throw new Error("process.chdir is not supported")},o.umask=function(){return 0}},function(t,e){t.exports=function(t){return t&&"object"===y(t)&&"function"==typeof t.copy&&"function"==typeof t.fill&&"function"==typeof t.readUInt8}},function(t,e){"function"==typeof Object.create?t.exports=function(t,e){t.super_=e,t.prototype=Object.create(e.prototype,{constructor:{value:t,enumerable:!1,writable:!0,configurable:!0}})}:t.exports=function(t,e){t.super_=e;var n=function(){};n.prototype=e.prototype,t.prototype=new n,t.prototype.constructor=t}},function(t,e,n){(function(e){function r(t,e){if(t===e)return 0;for(var n=t.length,r=e.length,o=0,i=Math.min(n,r);o<i;++o)if(t[o]!==e[o]){n=t[o],r=e[o];break}return n<r?-1:r<n?1:0}function o(t){return e.Buffer&&"function"==typeof e.Buffer.isBuffer?e.Buffer.isBuffer(t):!(null==t||!t._isBuffer)}var i=n(6),a=Object.prototype.hasOwnProperty,s=Array.prototype.slice,c="foo"===function(){}.name;function u(t){return Object.prototype.toString.call(t)}function f(t){return!o(t)&&"function"==typeof e.ArrayBuffer&&("function"==typeof ArrayBuffer.isView?ArrayBuffer.isView(t):!!t&&(t instanceof DataView||!!(t.buffer&&t.buffer instanceof ArrayBuffer)))}var l=t.exports=m,h=/\s*function\s+([^\(\s]*)\s*/;function p(t){if(i.isFunction(t)){if(c)return t.name;var e=t.toString().match(h);return e&&e[1]}}function d(t,e){return"string"==typeof t?t.length<e?t:t.slice(0,e):t}function v(t){if(c||!i.isFunction(t))return i.inspect(t);var e=p(t);return"[Function"+(e?": "+e:"")+"]"}function g(t,e,n,r,o){throw new l.AssertionError({message:n,actual:t,expected:e,operator:r,stackStartFunction:o})}function m(t,e){t||g(t,!0,e,"==",l.ok)}function k(t,e,n,a){if(t===e)return!0;if(o(t)&&o(e))return 0===r(t,e);if(i.isDate(t)&&i.isDate(e))return t.getTime()===e.getTime();if(i.isRegExp(t)&&i.isRegExp(e))return t.source===e.source&&t.global===e.global&&t.multiline===e.multiline&&t.lastIndex===e.lastIndex&&t.ignoreCase===e.ignoreCase;if(null!==t&&"object"===y(t)||null!==e&&"object"===y(e)){if(f(t)&&f(e)&&u(t)===u(e)&&!(t instanceof Float32Array||t instanceof Float64Array))return 0===r(new Uint8Array(t.buffer),new Uint8Array(e.buffer));if(o(t)!==o(e))return!1;var c=(a=a||{actual:[],expected:[]}).actual.indexOf(t);return-1!==c&&c===a.expected.indexOf(e)||(a.actual.push(t),a.expected.push(e),function(t,e,n,r){if(null==t||null==e)return!1;if(i.isPrimitive(t)||i.isPrimitive(e))return t===e;if(n&&Object.getPrototypeOf(t)!==Object.getPrototypeOf(e))return!1;var o=w(t),a=w(e);if(o&&!a||!o&&a)return!1;if(o)return k(t=s.call(t),e=s.call(e),n);var c,u,f=E(t),l=E(e);if(f.length!==l.length)return!1;for(f.sort(),l.sort(),u=f.length-1;u>=0;u--)if(f[u]!==l[u])return!1;for(u=f.length-1;u>=0;u--)if(!k(t[c=f[u]],e[c],n,r))return!1;return!0}(t,e,n,a))}return n?t===e:t==e}function w(t){return"[object Arguments]"==Object.prototype.toString.call(t)}function b(t,e){if(!t||!e)return!1;if("[object RegExp]"==Object.prototype.toString.call(e))return e.test(t);try{if(t instanceof e)return!0}catch(t){}return!Error.isPrototypeOf(e)&&!0===e.call({},t)}function S(t,e,n,r){var o;if("function"!=typeof e)throw new TypeError('"block" argument must be a function');"string"==typeof n&&(r=n,n=null),o=function(t){var e;try{t()}catch(t){e=t}return e}(e),r=(n&&n.name?" ("+n.name+").":".")+(r?" "+r:"."),t&&!o&&g(o,n,"Missing expected exception"+r);var a="string"==typeof r,s=!t&&o&&!n;if((!t&&i.isError(o)&&a&&b(o,n)||s)&&g(o,n,"Got unwanted exception"+r),t&&o&&n&&!b(o,n)||!t&&o)throw o}l.AssertionError=function(t){this.name="AssertionError",this.actual=t.actual,this.expected=t.expected,this.operator=t.operator,t.message?(this.message=t.message,this.generatedMessage=!1):(this.message=function(t){return d(v(t.actual),128)+" "+t.operator+" "+d(v(t.expected),128)}(this),this.generatedMessage=!0);var e=t.stackStartFunction||g;if(Error.captureStackTrace)Error.captureStackTrace(this,e);else{var n=new Error;if(n.stack){var r=n.stack,o=p(e),i=r.indexOf("\n"+o);if(i>=0){var a=r.indexOf("\n",i+1);r=r.substring(a+1)}this.stack=r}}},i.inherits(l.AssertionError,Error),l.fail=g,l.ok=m,l.equal=function(t,e,n){t!=e&&g(t,e,n,"==",l.equal)},l.notEqual=function(t,e,n){t==e&&g(t,e,n,"!=",l.notEqual)},l.deepEqual=function(t,e,n){k(t,e,!1)||g(t,e,n,"deepEqual",l.deepEqual)},l.deepStrictEqual=function(t,e,n){k(t,e,!0)||g(t,e,n,"deepStrictEqual",l.deepStrictEqual)},l.notDeepEqual=function(t,e,n){k(t,e,!1)&&g(t,e,n,"notDeepEqual",l.notDeepEqual)},l.notDeepStrictEqual=function t(e,n,r){k(e,n,!0)&&g(e,n,r,"notDeepStrictEqual",t)},l.strictEqual=function(t,e,n){t!==e&&g(t,e,n,"===",l.strictEqual)},l.notStrictEqual=function(t,e,n){t===e&&g(t,e,n,"!==",l.notStrictEqual)},l.throws=function(t,e,n){S(!0,t,e,n)},l.doesNotThrow=function(t,e,n){S(!1,t,e,n)},l.ifError=function(t){if(t)throw t};var E=Object.keys||function(t){var e=[];for(var n in t)a.call(t,n)&&e.push(n);return e}}).call(e,n(5))},function(t,e){t.exports=function(){return(new Date).getTime()}},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0});var r="function"==typeof Symbol&&"symbol"===y(Symbol.iterator)?function(t){return y(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":y(t)},o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(2),a=n(1),s=n(4),c=n(8).default,u=[],f=function(){function e(t){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),this.cfgManager=t}return o(e,[{key:"parse",value:function(t){return t.project||(t.project=this.cfgManager.get("project")),t.pageUrl||(t.pageUrl=this.cfgManager.get("pageUrl")||(0,i.getPageUrl)()),t}},{key:"pushError",value:function(e,n){var r=this;try{var o=this.cfgManager.config;(0,i.getEnv)().then((function(t){var i=e;if(i instanceof c||(i=new c(e)),i=r._handleError(i)){var s=(0,a.getVersions)(o);i=(i=i.updateTags(s)).toJson(),e=r.parse(i);var f=t.network,l=t.container,h=t.os,p=t.unionId;p=o.unionId||p,e=qt({network:f,container:l,os:h,unionId:p},e),u.push(e),n&&r.report()}}))}catch(e){this.reportSystemError(e),t.log("owl-inside-error pushError",e)}}},{key:"_handleError",value:function(e){try{var n=this.cfgManager.get("onErrorPush");if(n instanceof Function&&(e=n(e)),e instanceof c||void 0===e)return e;t.log("onErrorPush 方法返回结果有误")}catch(t){return e}}},{key:"addError",value:function(e,n,o){e=e||"default";var i=(n=n||"error").category||s.CATEGORY.SCRIPT,a=n.level||s.LEVEL.ERROR,u=n.pageUrl||"";try{n instanceof c||(n instanceof Error?n=n.stack||n.message:"object"===(void 0===n?"undefined":r(n))&&(n={sec_category:n.name,content:n.msg})),this.pushError({sec_category:e,content:n,category:i,level:a,pageUrl:u},o)}catch(e){this.reportSystemError(e),t.log("owl-inside-error addError",e)}}},{key:"reportSystemError",value:function(e){var n=this;try{if(!e)return;(0,i.getEnv)().then((function(t){u.push(new c({project:"owl",pageUrl:"wxapp_version_"+s.VERSION,sec_category:e.message||e.name||"parseError",content:e.stack?JSON.stringify(e.stack):e.toString&&e.toString()||""})),n.report()})).catch((function(e){t.log("owl-error",e)}))}catch(e){t.log("owl reportSystemError fail",e)}}},{key:"onError",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"jsError";if(e){var o=void 0,a=void 0,u=!1;try{if("string"==typeof e?o=e:"object"===(void 0===e?"undefined":r(e))&&(o=e.message||e.toString()),o&&"string"==typeof o)if(o.indexOf("SDKScriptError")>-1||o.indexOf("webviewScriptError")>-1)u=!0;else{var f=o.replace("thirdScriptError","").split(";");a=(f.length?f[0]:"").replace(/\t|\n/g,"")}if(!u){var l=this.cfgManager.get("pageUrl")||(0,i.getPageUrl)();this.pushError(new c({category:n,level:s.LEVEL.ERROR,sec_category:a||"Unknown error",content:o||"",pageUrl:l||""}),!0)}}catch(e){this.reportSystemError(e),t.log("owl-inside-error onError",e)}}}},{key:"report",value:function(e,n){if(u.length)try{var r=this.cfgManager,o=(0,a.stringify)(r.getApiPath("error"));o=o+"&pageId="+r.get("pageId")+"&"+(0,a.getReportVersions)(r.config),(0,a.requestQueue)({url:o,data:"c="+encodeURIComponent(JSON.stringify(u)),method:"POST",header:{"Content-Type":"application/x-www-form-urlencoded"},success:function(t){u=[],e&&e instanceof Function&&e(t)},fail:function(t){n&&n instanceof Function&&n(t)}})}catch(e){this.reportSystemError(e),t.log("owl-inside-error report",e)}}}]),e}();e.default=f}).call(e,n(0))},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=n(2),a=n(1),s=n(4),c=(r=n(20))&&r.__esModule?r:{default:r},u="resource",f=[],l=function(){function e(t,n){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),this.cfgManager=t,this.errManager=n,this.CACHE_SEND_TRIGGER=10}return o(e,[{key:"_parse",value:function(t){return t.pageUrl||(t.pageUrl=this.cfgManager.get("pageUrl")||(0,i.getPageUrl)()),t.project||(t.project=this.cfgManager.get("project")),t}},{key:"_stringify",value:function(e){var n=e?f.splice(0,this.CACHE_SEND_TRIGGER):f.splice(0,f.length);if(n&&n.length)try{for(var r=this.cfgManager.getExtension(),o={},i=[],a=["region","operator","network","container","os"],s=0;s<a.length;s++)o[a[s]]="";for(var c=0;c<n.length;c++){var u=n[c];i.push(u)}for(var l in o)o.hasOwnProperty(l)&&(o[l]=r[l]||"");return o.unionId=this.cfgManager.get("unionId")||"",o.infos=i,o}catch(e){t.log("_stringify err")}}},{key:"pushApi",value:function(e,n){try{var r=this._parse(e),o=new c.default(r);if(f.push(o),!f.length)return;f.length>=this.CACHE_SEND_TRIGGER&&this.report(!0),n&&this.report()}catch(e){t.log("pushApi err"+JSON.stringify(e.stack||e))}}},{key:"addApi",value:function(e,n){try{if(!e)return;if(void 0!==e.networkCode&&"number"!=typeof e.networkCode)return void t.log("网络状态码必须为Number类型",JSON.stringify(e));if(void 0!==e.statusCode&&"number"!=typeof e.statusCode)return void t.log("业务状态码必须为Number类型",JSON.stringify(e));var r=e.networkCode||0===e.networkCode?e.networkCode:"",o=e.statusCode||0===e.statusCode?e.statusCode:"",i={type:"api",connectType:e.connectType||"https",resourceUrl:e.name,statusCode:r+"|"+o,responsetime:e.responseTime&&e.responseTime.toString()?e.responseTime.toString():"0",pageUrl:e.pageUrl||""};e.content&&(i.firstCategory=s.CATEGORY.AJAX,i.secondCategory=e.secondCategory||e.name,i.logContent=e.content),this.pushApi(i,n)}catch(e){t.log("addApi err"+JSON.stringify(e.stack||e))}}},{key:"addApiError",value:function(t,e,n){var r=this.cfgManager.get(u).errSample||.2;Math.random()>r||this.errManager.pushError({sec_category:t,content:e,category:s.CATEGORY.AJAX,level:s.LEVEL.WARN},n)}},{key:"report",value:function(){var e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];try{var n=this.cfgManager;if(Math.random()>n.get(u).sample)return;var r=this._stringify(e);if(r){var o=n.getApiPath(u),i=(0,a.stringify)(o);i=i+"&pageId="+n.get("pageId")+"&"+(0,a.getReportVersions)(n.config),(0,a.requestQueue)({url:i,data:JSON.stringify(r),method:"POST",success:function(){}})}}catch(e){t.log("report err"+JSON.stringify(e.stack||e))}}}]),e}();e.default=l}).call(e,n(0))},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0});var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),o=["resourceUrl","connectType","timestamp","requestbyte","responsebyte","responsetime","project","pageUrl","statusCode","firstCategory","secondCategory","logContent"],i=["resourceUrl","connectType","timestamp","requestbyte","responsebyte","responsetime","project","pageUrl","statusCode","firstCategory","secondCategory","logContent"],a=function(){function t(e){var n=this;!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,t),o.forEach((function(t){n[t]=void 0!==e[t]?e[t]:""})),this.parse()}return r(t,[{key:"parse",value:function(){if(!this.timestamp){var t=Date.now();this.timestamp=t.toString()}this.requestbyte||(this.requestbyte="0"),this.responsebyte||(this.responsebyte="0")}},{key:"update",value:function(t){for(var e in t)t.hasOwnProperty(e)&&-1!==o.indexOf(e)&&(this[e]=t[e])}},{key:"stringify",value:function(){var t=this;return i.map((function(e){return t[e]})).join("\t")}}]),t}();e.default=a},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0});var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),o=n(2),i=n(1),a=n(3),s="page",c=function(){function e(t){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),this.cfgManager=t,this.speed={},this.firstContentfullPaint={},this.moduleFirstRenderTime={},this.pageSource={}}return r(e,[{key:"pushSpeed",value:function(e,n,r){var i=this,s=this.speed;s[e]||(s[e]={},s[e].customspeed=[]);try{(0,o.getEnv)().then((function(t){if(t){var o=i.cfgManager.config,c=o.project,u=o.unionId,f=i.cfgManager.get("version")&&(i.cfgManager.get("version").appVersion||i.cfgManager.get("wxAppVersion")||"Unknown"),l={project:c,timestamp:Date.now(),unionId:u,speed:"0|0|0"},h={pageurl:e||t.pageUrl,os:t.os,container:t.container,network:t.network};l[a.channel+"AppVersion"]=f,h[a.channel+"Version"]=t.wxVersion,h[a.channel+"LibVersion"]=t.wxLibVersion,s[e]||(s[e]={},s[e].customspeed=[]),qt(s[e],h,l),s[e].customspeed[n]=r}}))}catch(e){t.log("pushSpeed err")}}},{key:"start",value:function(t,e){this["start-"+t+"-"+e]=Date.now()}},{key:"end",value:function(e,n){var r=this["start-"+e+"-"+n],o=this["start-app-0"];o&&(delete this["start-app-0"],this.pushSpeed("app",0,Date.now()-o)),r?this.pushSpeed(e,n,Date.now()-r):t.log("请先埋点 start")}},{key:"addSource",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"default";try{if(this._refresh)return;var n=(0,o.getPageUrl)();this.pageSource[n]||(this.pageSource[n]={}),this.pageSource[n].source=e}catch(e){t.log("addSource error",JSON.stringify(e))}}},{key:"addPoint",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=arguments[1];if(!this._refresh){n||(n=(0,o.getPageUrl)()||"");try{if("app"===n)this.pushSpeed("app",e.position,Date.now()-this._appStart);else{var r=this._start||Date.now(),i=void 0;if(void 0===e.position)return void t.log("请先埋点position");if(void 0!==e.duration)i=e;else if(void 0!==r){var a=e.timeStamp||+Date.now();i={position:e.position,duration:a-r}}i&&this.pushSpeed(n,i.position,i.duration)}}catch(e){t.log("addPoint err")}}}},{key:"createFirstContentfulPaint",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:["default"],n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;try{if(this._refresh)return;var r=(0,o.getPageUrl)();this.firstContentfullPaint[r]||(this.firstContentfullPaint[r]={}),this.firstContentfullPaint[r][n]=e}catch(e){t.log("create first error",JSON.stringify(e))}}},{key:"addFirstContentfulPaint",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"default",n=arguments[1];if(!this._refresh){var r=(0,o.getPageUrl)(),i=void 0;try{this.firstContentfullPaint[r]||(this.firstContentfullPaint[r]={}),i=n||+new Date-this._start,this.moduleFirstRenderTime[r]||(this.moduleFirstRenderTime[r]={}),this.moduleFirstRenderTime[r][e]||(this.moduleFirstRenderTime[r][e]=i)}catch(e){t.log("add first error",JSON.stringify(e))}}}},{key:"_getPageFirstPaint",value:function(e,n){var r=this,o=void 0;try{this.firstContentfullPaint[e]&&(o=this.firstContentfullPaint[e][n]);var i=0;return this.moduleFirstRenderTime[e]?(o.map((function(t){var n=r.moduleFirstRenderTime[e][t]||0;i=Math.max(n,i)})),i):i}catch(e){return t.log("_getPageFirstPaint err"),0}}},{key:"appLaunch",value:function(t,e){this._appStart=t,this._enterPage=e}},{key:"appReady",value:function(t){t===this._enterPage&&this.addPoint({position:0},"app")}},{key:"pageLoad",value:function(){this._start=Date.now(),this._refresh=!1}},{key:"pageReady",value:function(){this.addPoint({position:0},(0,o.getPageUrl)())}},{key:"pullRefresh",value:function(){this._refresh=!0}},{key:"report",value:function(){var e=this,n=this.cfgManager,r=this.speed,o=this.firstContentfullPaint,a=this.moduleFirstRenderTime,c=n.getApiPath(s);try{Object.keys(r).map((function(u){var f=qt({},r[u]);if(o[u]){var l=e.firstContentfullPaint[u];try{for(var h in l)f.customspeed[h]=e._getPageFirstPaint(u,h)||""}catch(e){t.log("err:"+JSON.stringify(e))}}f.customspeed=f.customspeed.join("|");var p=(0,i.stringify)(c);p=(0,i.stringify)(p,f),r[u]&&delete r[u],a[u]&&delete a[u],o[u]&&delete o[u],Math.random()>n.get(s).sample||(0,i.requestQueue)({url:p,method:"GET",header:{"Content-Type":"application/x-www-form-urlencoded"},success:function(){}})}))}catch(e){t.log("page report err")}}}]),e}();e.default=c}).call(e,n(0))},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0});var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),o=n(2),i=n(1),a=function(){function e(t){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),this.cfgManager=t}return r(e,[{key:"report",value:function(e){try{var n=this.cfgManager,r=n.getExtension(),a={project:n.get("project"),pageurl:encodeURIComponent(n.get("pageUrl")||(0,o.getPageUrl)()),pageId:e&&e.pageId||n.get("pageId"),timestamp:Date.now(),region:r&&r.region||"",operator:r&&r.operator||"",network:r&&r.network||"",container:r&&r.container||"",os:r&&r.os||"",unionid:n.get("unionId")},s=n.getApiPath("pv"),c=(0,i.stringify)(s);c=(c=(0,i.stringify)(c,a))+"&"+(0,i.getReportVersions)(n.config),(0,i.requestQueue)({url:c,method:"POST",header:{"Content-Type":"application/x-www-form-urlencoded"},success:function(){}})}catch(e){t.log("pv report err")}}}]),e}();e.default=a}).call(e,n(0))},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0});var r=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),o=n(1),i=function(){function e(t){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),this.cfgManager=t,this.tags={},this.kvs={}}return r(e,[{key:"setTags",value:function(t){this.tags=qt(this.tags,t)}},{key:"getTags",value:function(t){return t?this.tags[t]:this.tags}},{key:"setMetric",value:function(e,n){return"string"!=typeof e?t.log("metric名称必须是string类型"):"number"!=typeof n?t.log("metric值必须是number类型,当前为"+e+"-"+n):(this.kvs[e]||(this.kvs[e]=[]),void this.kvs[e].push(n))}},{key:"getMetric",value:function(t){return t?this.kvs[t]:this.kvs}},{key:"clearMetric",value:function(){this.kvs={}}},{key:"clearTags",value:function(){this.tags={}}},{key:"_rollbackMetric",value:function(t){for(var e in t)t.hasOwnProperty(e)&&(this.kvs[e]=t[e].concat(this.kvs[e]||[]))}},{key:"_rollbackTags",value:function(t){this.tags=t||{}}},{key:"report",value:function(){var e=this,n=this.cfgManager;try{if(!this.kvs||0===Object.keys(this.kvs).length)return;var r={kvs:this.kvs,tags:this.tags,ts:parseInt(+new Date/1e3)},i=this.tags;this.clearTags(),this.clearMetric();var a=n.getApiPath("metric");(0,o.requestQueue)({url:a+"&p="+n.config.project,method:"POST",header:{"Content-Type":"application/x-www-form-urlencoded"},data:"data="+encodeURIComponent(JSON.stringify(r)),fail:function(){e._rollbackTags(i)}})}catch(e){t.log("metre report err")}}}]),e}();e.default=i}).call(e,n(0))},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0});var r,o=function(){function t(t,e){for(var n=0;n<e.length;n++){var r=e[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(t,r.key,r)}}return function(e,n,r){return n&&t(e.prototype,n),r&&t(e,r),e}}(),i=(r=n(9))&&r.__esModule?r:{default:r},a=function(){function e(t){!function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")}(this,e),this.cfgManager=t}return o(e,[{key:"addLog",value:function(e){try{if("string"!=typeof e)return void t.log("addLog只接受string类型的日志");i.default.log("[Log]: "+e)}catch(e){t.log("logan addlog err")}}}]),e}();e.default=a}).call(e,n(0))},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=function(e,n){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:Page,o=n.onLoad,i=n.onReady,a=n.onHide,s=n.onUnload,c=n.onPullDownRefresh,u=e.error,f=e.pageSpeed,l=e.cfgManager;n.onLoad=function(e){try{if(!l.get("hasRecordApp")){var n=this.route;f.appReady(n),l.update("hasRecordApp",!0)}f.pageLoad(l)}catch(e){t.log("onLoad error:"+e.stack||e)}o&&o.call(this,e)},n.imageError=function(t){u.pushError({content:t.detail&&t.detail.errMsg,category:"jsError",sec_category:"image error",level:"error"})},n.onReady=function(e){try{f.pageReady()}catch(e){t.log("onReady error:"+e.stack||e)}i&&i.call(this,e)},n.onHide=function(e){try{f.report()}catch(e){t.log("page onHide error:"+e.stack||e)}a&&a.call(this,e)},n.onUnload=function(e){try{f.report()}catch(e){t.log("page onUnload error:"+e.stack||e)}s&&s.call(this,e)},n.onPullDownRefresh=function(e){try{f.pullRefresh()}catch(e){t.log("page pullRefresh error:"+e.stack||e)}c&&c.call(this,e)},r(n)}}).call(e,n(0))},function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=function(e,n){var o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:App,i=n.onLaunch,a=n.onError,s=n.onShow,c=n.onHide,u=n.onPageNotFound,f=e.error,l=e.resource,h=e.pageSpeed,p=e.pvManager,d=e.cfgManager;n.onLaunch=function(e){try{var n=Date.now();h.appLaunch(n,e.path)}catch(e){t.log("onLaunch error:"+e.stack||e)}i.call(this,e)},n.onError=function(e){try{e=n.preError?n.preError(e):e,f.onError(e)}catch(e){t.log("onError catch:"+e.stack||e)}a&&a.call(this,e)},n.onShow=function(e){try{d.get("autoCatch")&&d.get("autoCatch").pv&&(0,r.getEnv)().then((function(t){p.report()}))}catch(e){t.log("onShow catch:"+e.stack||e)}s&&s.call(this,e)},n.onHide=function(){try{f.report(),l.report()}catch(e){t.log("onHide catch:"+e.stack||e)}c&&c.call(this)},n.onPageNotFound=function(e){try{e&&(e=n.preNotFound?n.preNotFound(e):e,f.addError("page not found",e.path))}catch(e){t.log("onPageNotFound catch:"+e.stack||e)}u&&u.call(this)},o(n)};var r=n(2)}).call(e,n(0))},function(t,e,n){Object.defineProperty(e,"__esModule",{value:!0});var r="function"==typeof Symbol&&"symbol"===y(Symbol.iterator)?function(t){return y(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":y(t)};e.default=function t(e,n){var i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:o.context.request,a=e.url,s=e.reportError,c=e.isRequest,u=Date.now(),f=e.complete;try{e.complete=function(o){try{if(o&&"object"===(void 0===o?"undefined":r(o))){var i=o.statusCode,c=void 0===i?"500|":i,l=o.errMsg,h=void 0===l?"request:ok":l,p=o.connectType,d=void 0===p?"https":p,y=o.responseTime,v=void 0===y?0:y,g=0,m=0,k=v||Date.now()-u;k=k.toString(),u=u.toString();var w={};if(s&&-1===h.indexOf("request:fail")){var b=s(o,t)||{},S=b.log,E=void 0===S?"":S,x=b.code,O=void 0===x?200:x,P=b.name,A=void 0===P?"":P,T=E||A?"ajaxError":"";w={statusCode:c+"|"+O,logContent:E,firstCategory:T,secondCategory:A||e.url}}c=""+c,n.resource.pushApi(qt({connectType:d,timestamp:u,requestbyte:g,responsebyte:m,statusCode:c,resourceUrl:a,responsetime:k},w))}else{var C=Date.now()-u;n.resource.pushApi({connectType:"https",timestamp:u.toString(),requestbyte:"0",responsebyte:"0",statusCode:"500|",resourceUrl:a,responsetime:C.toString()})}}catch(t){n.error.addError("request options complete err",t)}finally{f&&f.apply(this,arguments)}}}catch(t){n.error.addError("request options complete err",t)}return c&&i(e),e};var o=n(3)}])},t.exports=n()}))),ui=function(t){p(n,oi);var e=g(n);function n(){return i(this,n),e.apply(this,arguments)}return s(n,[{key:"getLogan",value:function(){var t=this.options.Logan;return Promise.resolve(t||global.Logan||si)}},{key:"getOwl",value:function(){var t=this.options.Owl;return Promise.resolve(t||global.Owl||ci)}}]),n}();n(ui,"peer",!1);var fi=null,li=function(){function t(){i(this,t)}return s(t,null,[{key:"set",value:function(e,n){t.loglevel=e,t.options=n,fi=null}},{key:"getLogger",value:function(){var e=t.loglevel,n=void 0===e?Qo.ERROR:e,r=t.options,o=void 0===r?{isDebug:!1}:r,i=o.isDebug;return fi||(fi=i?new ei(n):new ui(n,o)),fi}},{key:"destroy",value:function(){fi=null}}]),t}(),hi={}.toString,pi=Array.isArray||function(t){return"[object Array]"==hi.call(t)},di=function(t){return yi&&Buffer.isBuffer(t)||vi&&(t instanceof ArrayBuffer||function(t){return"function"==typeof ArrayBuffer.isView?ArrayBuffer.isView(t):t.buffer instanceof ArrayBuffer}(t))},yi="function"==typeof Buffer&&"function"==typeof Buffer.isBuffer,vi="function"==typeof ArrayBuffer,gi=Object.prototype.toString,mi="function"==typeof Blob||"undefined"!=typeof Blob&&"[object BlobConstructor]"===gi.call(Blob),ki="function"==typeof File||"undefined"!=typeof File&&"[object FileConstructor]"===gi.call(File);var wi=function(t){var e=[],n=t.data,r=t;return r.data=function t(e,n){if(!e)return e;if(di(e)){var r={_placeholder:!0,num:n.length};return n.push(e),r}if(pi(e)){for(var o=new Array(e.length),i=0;i<e.length;i++)o[i]=t(e[i],n);return o}if("object"===y(e)&&!(e instanceof Date)){for(var a in o={},e)o[a]=t(e[a],n);return o}return e}(n,e),r.attachments=e.length,{packet:r,buffers:e}},bi=function(t,e){return t.data=function t(e,n){if(!e)return e;if(e&&e._placeholder)return n[e.num];if(pi(e))for(var r=0;r<e.length;r++)e[r]=t(e[r],n);else if("object"===y(e))for(var o in e)e[o]=t(e[o],n);return e}(t.data,e),t.attachments=void 0,t},Si=function(t){var e={exports:{}};return function(t,e){var n,r=(n="socket.io-parser",function(){var t=li.getLogger(n);t.debug.apply(t,arguments)});function o(){}e.protocol=4,e.types=["CONNECT","DISCONNECT","EVENT","ACK","ERROR","BINARY_EVENT","BINARY_ACK"],e.CONNECT=0,e.DISCONNECT=1,e.EVENT=2,e.ACK=3,e.ERROR=4,e.BINARY_EVENT=5,e.BINARY_ACK=6,e.Encoder=o,e.Decoder=s;var i=e.ERROR+'"encode error"';function a(t){var n=""+t.type;if(e.BINARY_EVENT!==t.type&&e.BINARY_ACK!==t.type||(n+=t.attachments+"-"),t.nsp&&"/"!==t.nsp&&(n+=t.nsp+","),null!=t.id&&(n+=t.id),null!=t.data){var o=function(t){try{return JSON.stringify(t)}catch(t){return!1}}(t.data);if(!1===o)return i;n+=o}return r("encoded %j as %s",t,n),n}function s(){this.reconstructor=null}function c(t){this.reconPack=t,this.buffers=[]}function u(t){return{type:e.ERROR,data:"parser error: "+t}}o.prototype.encode=function(t,n){r("encoding packet %j",t),e.BINARY_EVENT===t.type||e.BINARY_ACK===t.type?function(t,e){!function(t,e){var n=0,r=t;!function t(o,i,a){if(!o)return o;if(mi&&o instanceof Blob||ki&&o instanceof File){n++;var s=new FileReader;s.onload=function(){a?a[i]=this.result:r=this.result,--n||e(r)},s.readAsArrayBuffer(o)}else if(pi(o))for(var c=0;c<o.length;c++)t(o[c],c,o);else if("object"===y(o)&&!di(o))for(var u in o)t(o[u],u,o)}(r),n||e(r)}(t,(function(t){console.log(t,"====bloblessData======");var n=wi(t);console.log(n,"===========deconstruction==========");var r=a(n.packet),o=n.buffers;console.log(o,"=========buffers============"),o.unshift(r),e(o)}))}(t,n):n([a(t)])},Dt(s.prototype),s.prototype.add=function(t){var n;if("string"==typeof t)n=function(t){var n=0,o={type:Number(t.charAt(0))};if(null==e.types[o.type])return u("unknown packet type "+o.type);if(e.BINARY_EVENT===o.type||e.BINARY_ACK===o.type){for(var i=n+1;"-"!==t.charAt(++n)&&n!=t.length;);var a=t.substring(i,n);if(a!=Number(a)||"-"!==t.charAt(n))throw new Error("Illegal attachments");o.attachments=Number(a)}if("/"===t.charAt(n+1)){for(i=n+1;++n&&","!==(c=t.charAt(n))&&n!==t.length;);o.nsp=t.substring(i,n)}else o.nsp="/";var s=t.charAt(n+1);if(""!==s&&Number(s)==s){for(i=n+1;++n;){var c;if(null==(c=t.charAt(n))||Number(c)!=c){--n;break}if(n===t.length)break}o.id=Number(t.substring(i,n+1))}if(t.charAt(++n)){var f=function(t){try{return JSON.parse(t)}catch(t){return!1}}(t.substr(n));if(!1===f||o.type!==e.ERROR&&!pi(f))return u("invalid payload");o.data=f}return r("decoded %s as %j",t,o),o}(t),e.BINARY_EVENT===n.type||e.BINARY_ACK===n.type?(this.reconstructor=new c(n),0===this.reconstructor.reconPack.attachments&&this.emit("decoded",n)):this.emit("decoded",n);else{if(!di(t)&&!t.base64)throw new Error("Unknown type: "+t);if(!this.reconstructor)throw new Error("got binary data when not reconstructing a packet");(n=this.reconstructor.takeBinaryData(t))&&(this.reconstructor=null,this.emit("decoded",n))}},s.prototype.destroy=function(){this.reconstructor&&this.reconstructor.finishedReconstruction()},c.prototype.takeBinaryData=function(t){if(this.buffers.push(t),this.buffers.length===this.reconPack.attachments){var e=bi(this.reconPack,this.buffers);return this.finishedReconstruction(),e}return null},c.prototype.finishedReconstruction=function(){this.reconPack=null,this.buffers=[]}}(0,e.exports),e.exports}(),Ei=Si.ACK,xi=Si.BINARY_ACK,Oi=Si.BINARY_EVENT,Pi=Si.CONNECT,Ai=Si.DISCONNECT,Ti=Si.Decoder,Ci=Si.ERROR,Ri=Si.EVENT,_i=Si.Encoder;Si.protocol,Si.types;var Ii={}.toString,Ni=Array.isArray||function(t){return"[object Array]"==Ii.call(t)},Li=Object.prototype.toString,Mi="function"==typeof Blob||"undefined"!=typeof Blob&&"[object BlobConstructor]"===Li.call(Blob),ji="function"==typeof File||"undefined"!=typeof File&&"[object FileConstructor]"===Li.call(File),Di=function t(e){if(!e||"object"!==y(e))return!1;if(Ni(e)){for(var n=0,r=e.length;n<r;n++)if(t(e[n]))return!0;return!1}if("function"==typeof Buffer&&Buffer.isBuffer&&Buffer.isBuffer(e)||"function"==typeof ArrayBuffer&&e instanceof ArrayBuffer||Mi&&e instanceof Blob||ji&&e instanceof File)return!0;if(e.toJSON&&"function"==typeof e.toJSON&&1===arguments.length)return t(e.toJSON(),!0);for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o)&&t(e[o]))return!0;return!1},Bi=Object.keys||function(t){var e=[],n=Object.prototype.hasOwnProperty;for(var r in t)n.call(t,r)&&e.push(r);return e},qi=function(t,e,n){var r=t.byteLength;if(e=e||0,n=n||r,t.slice)return t.slice(e,n);if(e<0&&(e+=r),n<0&&(n+=r),n>r&&(n=r),e>=r||e>=n||0===r)return new ArrayBuffer(0);for(var o=new Uint8Array(t),i=new Uint8Array(n-e),a=e,s=0;a<n;a++,s++)i[s]=o[a];return i.buffer};function Ui(){}var zi,Fi,Vi,Ji=String.fromCharCode;function Gi(t){for(var e,n,r=[],o=0,i=t.length;o<i;)(e=t.charCodeAt(o++))>=55296&&e<=56319&&o<i?56320==(64512&(n=t.charCodeAt(o++)))?r.push(((1023&e)<<10)+(1023&n)+65536):(r.push(e),o--):r.push(e);return r}function Wi(t,e){if(t>=55296&&t<=57343){if(e)throw Error("Lone surrogate U+"+t.toString(16).toUpperCase()+" is not a scalar value");return!1}return!0}function Ki(t,e){return Ji(t>>e&63|128)}function Hi(t,e){if(0==(4294967168&t))return Ji(t);var n="";return 0==(4294965248&t)?n=Ji(t>>6&31|192):0==(4294901760&t)?(Wi(t,e)||(t=65533),n=Ji(t>>12&15|224),n+=Ki(t,6)):0==(4292870144&t)&&(n=Ji(t>>18&7|240),n+=Ki(t,12),n+=Ki(t,6)),n+Ji(63&t|128)}function Xi(){if(Vi>=Fi)throw Error("Invalid byte index");var t=255&zi[Vi];if(Vi++,128==(192&t))return 63&t;throw Error("Invalid continuation byte")}function Yi(t){var e,n;if(Vi>Fi)throw Error("Invalid byte index");if(Vi==Fi)return!1;if(e=255&zi[Vi],Vi++,0==(128&e))return e;if(192==(224&e)){if((n=(31&e)<<6|Xi())>=128)return n;throw Error("Invalid continuation byte")}if(224==(240&e)){if((n=(15&e)<<12|Xi()<<6|Xi())>=2048)return Wi(n,t)?n:65533;throw Error("Invalid continuation byte")}if(240==(248&e)&&(n=(7&e)<<18|Xi()<<12|Xi()<<6|Xi())>=65536&&n<=1114111)return n;throw Error("Invalid UTF-8 detected")}var Qi=function(t,e){for(var n=!1!==(e=e||{}).strict,r=Gi(t),o=r.length,i=-1,a="";++i<o;)a+=Hi(r[i],n);return a},$i=function(t,e){var n=!1!==(e=e||{}).strict;zi=Gi(t),Fi=zi.length,Vi=0;for(var r,o=[];!1!==(r=Yi(n));)o.push(r);return function(t){for(var e,n=t.length,r=-1,o="";++r<n;)(e=t[r])>65535&&(o+=Ji((e-=65536)>>>10&1023|55296),e=56320|1023&e),o+=Ji(e);return o}(o)},Zi=S((function(t,e){var n;n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",e.encode=function(t){var e,r=new Uint8Array(t),o=r.length,i="";for(e=0;e<o;e+=3)i+=n[r[e]>>2],i+=n[(3&r[e])<<4|r[e+1]>>4],i+=n[(15&r[e+1])<<2|r[e+2]>>6],i+=n[63&r[e+2]];return o%3==2?i=i.substring(0,i.length-1)+"=":o%3==1&&(i=i.substring(0,i.length-2)+"=="),i},e.decode=function(t){var e,r,o,i,a,s=.75*t.length,c=t.length,u=0;"="===t[t.length-1]&&(s--,"="===t[t.length-2]&&s--);var f=new ArrayBuffer(s),l=new Uint8Array(f);for(e=0;e<c;e+=4)r=n.indexOf(t[e]),o=n.indexOf(t[e+1]),i=n.indexOf(t[e+2]),a=n.indexOf(t[e+3]),l[u++]=r<<2|o>>4,l[u++]=(15&o)<<4|i>>2,l[u++]=(3&i)<<6|63&a;return f}})),ta=void 0!==ta?ta:"undefined"!=typeof WebKitBlobBuilder?WebKitBlobBuilder:"undefined"!=typeof MSBlobBuilder?MSBlobBuilder:"undefined"!=typeof MozBlobBuilder&&MozBlobBuilder,ea=function(){try{return 2===new Blob(["hi"]).size}catch(t){return!1}}(),na=ea&&function(){try{return 2===new Blob([new Uint8Array([1,2])]).size}catch(t){return!1}}(),ra=ta&&ta.prototype.append&&ta.prototype.getBlob;function oa(t){return t.map((function(t){if(t.buffer instanceof ArrayBuffer){var e=t.buffer;if(t.byteLength!==e.byteLength){var n=new Uint8Array(t.byteLength);n.set(new Uint8Array(e,t.byteOffset,t.byteLength)),e=n.buffer}return e}return t}))}function ia(t,e){e=e||{};var n=new ta;return oa(t).forEach((function(t){n.append(t)})),e.type?n.getBlob(e.type):n.getBlob()}function aa(t,e){return new Blob(oa(t),e||{})}"undefined"!=typeof Blob&&(ia.prototype=Blob.prototype,aa.prototype=Blob.prototype);var sa=ea?na?Blob:aa:ra?ia:void 0,ca=S((function(t,e){var n;"undefined"!=typeof ArrayBuffer&&(n=Zi);var r="undefined"!=typeof navigator&&/Android/i.test(navigator.userAgent),o="undefined"!=typeof navigator&&/PhantomJS/i.test(navigator.userAgent),i=r||o;e.protocol=3;var a=e.packets={open:0,close:1,ping:2,pong:3,message:4,upgrade:5,noop:6},s=Bi(a),c={type:"error",data:"parser error"};function u(t,e,n){for(var r=new Array(t.length),o=function(t,e,n){var r=!1;return n=n||Ui,o.count=t,0===t?e():o;function o(t,i){if(o.count<=0)throw new Error("after called too many times");--o.count,t?(r=!0,e(t),e=n):0!==o.count||r||e(null,i)}}(t.length,n),i=function(t,n,o){e(n,(function(e,n){r[t]=n,o(e,r)}))},a=0;a<t.length;a++)i(a,t[a],o)}e.encodePacket=function(t,n,r,o){"function"==typeof n&&(o=n,n=!1),"function"==typeof r&&(o=r,r=null);var s=void 0===t.data?void 0:t.data.buffer||t.data;if("undefined"!=typeof ArrayBuffer&&s instanceof ArrayBuffer)return function(t,n,r){if(!n)return e.encodeBase64Packet(t,r);var o=t.data,i=new Uint8Array(o),s=new Uint8Array(1+o.byteLength);s[0]=a[t.type];for(var c=0;c<i.length;c++)s[c+1]=i[c];return r(s.buffer)}(t,n,o);if(void 0!==sa&&s instanceof sa)return function(t,n,r){if(!n)return e.encodeBase64Packet(t,r);if(i)return function(t,n,r){if(!n)return e.encodeBase64Packet(t,r);var o=new FileReader;return o.onload=function(){e.encodePacket({type:t.type,data:o.result},n,!0,r)},o.readAsArrayBuffer(t.data)}(t,n,r);var o=new Uint8Array(1);return o[0]=a[t.type],r(new sa([o.buffer,t.data]))}(t,n,o);if(s&&s.base64)return function(t,n){return n("b"+e.packets[t.type]+t.data.data)}(t,o);var c=a[t.type];return void 0!==t.data&&(c+=r?Qi(String(t.data),{strict:!1}):String(t.data)),o(""+c)},e.encodeBase64Packet=function(t,n){var r,o="b"+e.packets[t.type];if(void 0!==sa&&t.data instanceof sa){var i=new FileReader;return i.onload=function(){var t=i.result.split(",")[1];n(o+t)},i.readAsDataURL(t.data)}try{r=String.fromCharCode.apply(null,new Uint8Array(t.data))}catch(e){for(var a=new Uint8Array(t.data),s=new Array(a.length),c=0;c<a.length;c++)s[c]=a[c];r=String.fromCharCode.apply(null,s)}return o+=btoa(r),n(o)},e.decodePacket=function(t,n,r){if(void 0===t)return c;if("string"==typeof t){if("b"===t.charAt(0))return e.decodeBase64Packet(t.substr(1),n);if(r&&!1===(t=function(t){try{t=$i(t,{strict:!1})}catch(t){return!1}return t}(t)))return c;var o=t.charAt(0);return Number(o)==o&&s[o]?t.length>1?{type:s[o],data:t.substring(1)}:{type:s[o]}:c}o=new Uint8Array(t)[0];var i=qi(t,1);return sa&&"blob"===n&&(i=new sa([i])),{type:s[o],data:i}},e.decodeBase64Packet=function(t,e){var r=s[t.charAt(0)];if(!n)return{type:r,data:{base64:!0,data:t.substr(1)}};var o=n.decode(t.substr(1));return"blob"===e&&sa&&(o=new sa([o])),{type:r,data:o}},e.encodePayload=function(t,n,r){"function"==typeof n&&(r=n,n=null);var o=Di(t);return n&&o?sa&&!i?e.encodePayloadAsBlob(t,r):e.encodePayloadAsArrayBuffer(t,r):t.length?void u(t,(function(t,r){e.encodePacket(t,!!o&&n,!1,(function(t){r(null,function(t){return t.length+":"+t}(t))}))}),(function(t,e){return r(e.join(""))})):r("0:")},e.decodePayload=function(t,n,r){if("string"!=typeof t)return e.decodePayloadAsBinary(t,n,r);var o;if("function"==typeof n&&(r=n,n=null),""===t)return r(c,0,1);for(var i,a,s="",u=0,f=t.length;u<f;u++){var l=t.charAt(u);if(":"===l){if(""===s||s!=(i=Number(s)))return r(c,0,1);if(s!=(a=t.substr(u+1,i)).length)return r(c,0,1);if(a.length){if(o=e.decodePacket(a,n,!1),c.type===o.type&&c.data===o.data)return r(c,0,1);if(!1===r(o,u+i,f))return}u+=i,s=""}else s+=l}return""!==s?r(c,0,1):void 0},e.encodePayloadAsArrayBuffer=function(t,n){if(!t.length)return n(new ArrayBuffer(0));u(t,(function(t,n){e.encodePacket(t,!0,!0,(function(t){return n(null,t)}))}),(function(t,e){var r=e.reduce((function(t,e){var n;return t+(n="string"==typeof e?e.length:e.byteLength).toString().length+n+2}),0),o=new Uint8Array(r),i=0;return e.forEach((function(t){var e="string"==typeof t,n=t;if(e){for(var r=new Uint8Array(t.length),a=0;a<t.length;a++)r[a]=t.charCodeAt(a);n=r.buffer}o[i++]=e?0:1;var s=n.byteLength.toString();for(a=0;a<s.length;a++)o[i++]=parseInt(s[a]);for(o[i++]=255,r=new Uint8Array(n),a=0;a<r.length;a++)o[i++]=r[a]})),n(o.buffer)}))},e.encodePayloadAsBlob=function(t,n){u(t,(function(t,n){e.encodePacket(t,!0,!0,(function(t){var e=new Uint8Array(1);if(e[0]=1,"string"==typeof t){for(var r=new Uint8Array(t.length),o=0;o<t.length;o++)r[o]=t.charCodeAt(o);t=r.buffer,e[0]=0}var i=(t instanceof ArrayBuffer?t.byteLength:t.size).toString(),a=new Uint8Array(i.length+1);for(o=0;o<i.length;o++)a[o]=parseInt(i[o]);if(a[i.length]=255,sa){var s=new sa([e.buffer,a.buffer,t]);n(null,s)}}))}),(function(t,e){return n(new sa(e))}))},e.decodePayloadAsBinary=function(t,n,r){"function"==typeof n&&(r=n,n=null);for(var o=t,i=[];o.byteLength>0;){for(var a=new Uint8Array(o),s=0===a[0],u="",f=1;255!==a[f];f++){if(u.length>310)return r(c,0,1);u+=a[f]}o=qi(o,2+u.length),u=parseInt(u);var l=qi(o,0,u);if(s)try{l=String.fromCharCode.apply(null,new Uint8Array(l))}catch(t){var h=new Uint8Array(l);for(l="",f=0;f<h.length;f++)l+=String.fromCharCode(h[f])}i.push(l),o=qi(o,u)}var p=i.length;i.forEach((function(t,o){r(e.decodePacket(t,n,!0),o,p)}))}})),ua=function(){function t(){i(this,t)}return s(t,null,[{key:"isAck",value:function(e){t.CMD;var n=t.APP;return e===n.LOGIN_ACK||e===n.AUTH_ACK}}]),t}();n(ua,"CMD",{UPSTREAM:1,DOWNSTREAM:2,RELOAD:3,CLOSE:4,RECONNECT:5,LOG:6,LOG_ACK:7,CLOCK:8,CLOCK_ACK:9}),n(ua,"APP",{LOGIN:1,LOGIN_ACK:2,AUTH:3,AUTH_ACK:4});var fa,la={path:"/pike",pingInterval:5e3,pingTimout:11e3,ackTimeout:3e3,coolingTimeOfReconnection:1,maxCoolingTimeOfReconnection:3e3,maxRetriesOfReconnection:3,maxRetriesOfMessage:4,maxParallelSockets:1,minAliveDuration:0,fetchTimeout:6e3},ha={timeout:6e3,transports:["websocket"],autoConnect:!0,loglevel:Qo.ERROR},pa={PROTOCOL_VERSION:1,checkType:"1",SDK_VERSION:"2.3.17",ENV:"product",VALID_ENVS:["dev","test","ppe","stage","product"],MAX_SIZE_OF_MESSAGE_QUEUE:1e3,NETWORKS:$r,LOADBALANCE:"LOADBALANCE",DEVICEID:"DEVICEID",SESSIONID:"SESSIONID",ROUTE:"ROUTE",LINKLIST_WIN_SIZE:Number.MAX_VALUE},da=function(t){p(r,zt(Error));var e=g(r);function r(t){var o;i(this,r);for(var a=arguments.length,s=new Array(a>1?a-1:0),u=1;u<a;u++)s[u-1]=arguments[u];return n(c(o=e.call.apply(e,[this,t].concat(s))),"code",503),n(c(o),"message","参数类型不正确。"),t&&(o.message=t),o}return s(r)}(),ya="loadbalance",va=(n(fa={},ya,n({dev:"//pike-lb.inf.dev.sankuai.com",test:"//pike-lb.inf.test.sankuai.com",ppe:"//pike-lb-ppe.sankuai.com",stage:"//pike-lb.inf.st.sankuai.com",product:"//pike-lb.dianping.com"},"product".concat("_intranet"),"//pike-lb-in.sankuai.com")),n(fa,"whiteListEntryPoints",{dev:[{domain:"http://pikem0.inf.dev.sankuai.com"}],test:[{domain:"http://pikem0.inf.test.sankuai.com"}],ppe:[{domain:"http://pikem0.inf.test.sankuai.com"}],stage:[{domain:"http://pikem0.inf.st.sankuai.com"}],product:[{domain:"https://pikem0-bj.sankuai.com"},{domain:"https://pikem0.sankuai.com"}]}),fa),ga=function(t,e){var n="https:";return"stage"!==e&&"product"!==e||(t=n),-1===["https:","http:"].indexOf(t)&&(t=n),t},ma=function(){function t(e,r){i(this,t),n(this,"logger",li.getLogger()),n(this,"data",{defaultProtocol:"https:"}),this.data.env=r,this.bizId=e}return s(t,[{key:"env",get:function(){var t=pa.ENV;return this.data.env||t},set:function(t){~pa.VALID_ENVS.indexOf(t)&&(this.data.env=t)}},{key:"defaultProtocol",get:function(){return this.data.defaultProtocol}},{key:"registry",value:function(t,e){G(t)&&$(e)&&(va[t]=e)}},{key:"query",value:function(t,e){var n=this.logger,r=this.defaultProtocol,o=this.env;try{var i=F&&F.protocol||r;i=ga(i,o);var a=null;return e&&(a=va[t][o+"_intranet"]),(a=a||va[t][o])&&(a=/^https?:/.test(a)?a.replace(/https?:/,i):i+a),a}catch(e){n.error("查询指定环境下对应key为 ".concat(t," 的域名时出错！"),e)}return null}},{key:"validateProtocol",value:function(t,e){if(yt(t))return t;Et(t)||(t=[t]);var n=this.logger,r=this.defaultProtocol,o=this.env;try{return e=e||F&&F.protocol||r,e=ga(e,o),t.map((function(t){var n=gt.parseUrl(t.domain),r=n.protocol,o=n.href,i=n.slash;return r?Yo.isNode()||gt.isSecure(r)===gt.isSecure(e)||(t.domain=o.replace(r,e)):t.domain=i?"".concat(e).concat(o):[e,o].join("//"),t}))}catch(t){n.error("校验接入点协议与当前站点域协议是否相同时出错!",t)}return t}},{key:"getEntryPointsFromLB",value:function(t){var e=this;return new Promise((function(n,r){e.getEntryPointsFromLBV2(t).then((function(t){n(t)})).catch((function(o){e.getEntryPointsFromLBV1(t).then((function(t){n(t)})).catch((function(t){r(t)}))}))}))}},{key:"getEntryPointsFromLBV1",value:function(t){return this.fetchEntryPointsFromLB(t,"")}},{key:"getEntryPointsFromLBV2",value:function(t){return this.fetchEntryPointsFromLB(t,"V2")}},{key:"fetchEntryPointsFromLB",value:function(t,e){var n=this,r=this.logger,o=t.bizId,i=t.deviceInfo,a=t.options,s=a.fetchTimeout,c=a.timeout,u=a.isOfficeNetwork,f=i.platformType,l=i.networkType,h=Date.now(),p=h,d=this.query(ya,!!u),y="".concat(d,"/").concat(ya).concat(e||""),v=s||la.fetchTimeout||c||ha.timeout;return Yo.request({url:y,method:"GET",header:{},credentials:"same-origin",mode:"cors",timeout:v,data:{bizId:o,businessId:o,network:l||"",platform:f||"",sdkVersion:pa.SDK_VERSION,isOfficeNetwork:!!u},dataType:"json"}).then((function(o){var i=o.statusCode,a=o.data;p=Date.now();var s=a;"V2"===e&&(s=a.routeInfos,t.options.maxParallelSockets=a.parallelNum||1);var c=n.validateProtocol(s);return r.recordApi(y,p-h,i||408,"","pike loadbalance ".concat(e||"V1")),c})).catch((function(t){throw r.recordApi(y,p-h,408,t,"pike loadbalance ".concat(e||"V1")),t}))}},{key:"getEntryPointsFromWhiteList",value:function(t,e){var n=this.env,r=e?[{domain:e}]:va.whiteListEntryPoints[n];return this.validateProtocol(r)}},{key:"healthCheck",value:function(t,e){var n=this.logger;t.bizId,t.token,t.deviceInfo;var r=t.options,o=r.fetchTimeout,i=r.timeout;r.isOfficeNetwork;var a=Date.now(),s=a,c="".concat(e,"/monitor/alive"),u=o||la.fetchTimeout||i||ha.timeout;return Yo.request({url:c,method:"GET",header:{},credentials:"same-origin",mode:"cors",timeout:u,dataType:"text"}).then((function(t){var e=t.statusCode,r=t.data;return n.recordApi(c,s-a,e||408,"","pike healthCheck"),r})).catch((function(t){n.recordApi(c,s-a,408,t,"pike healthCheck")}))}}]),t}(),ka=function(t){p(r,zt(Error));var e=g(r);function r(t){var o;i(this,r);for(var a=arguments.length,s=new Array(a>1?a-1:0),u=1;u<a;u++)s[u-1]=arguments[u];return n(c(o=e.call.apply(e,[this,t].concat(s))),"code",10),n(c(o),"message","不符合协议。"),t&&(o.message=t),o}return s(r)}(),wa=function(){function t(){i(this,t),n(this,"logger",li.getLogger()),n(this,"decoder",new Ti),n(this,"nsp","/"),n(this,"listeners",[])}return s(t,[{key:"addListener",value:function(t){t&&N(t.receive)&&this.listeners.push(t.receive.bind(t))}},{key:"receive",value:function(t){var e=this,n=Date.now();return this.decode(t).then((function(t){var r=t.nsp===e.nsp,o=t.type===Ci&&"/"===t.nsp;if(r||o)switch(t.type){case Pi:return e.onconnect(t);case Ri:case Oi:return e.onevent(t,n);case Ei:case xi:return e.onack(t);case Ai:return e.ondisconnect(t);case Ci:return e.onerror(t);default:return t}})).then((function(t){return e.listeners.forEach((function(n){try{N(n)&&n(t)}catch(t){e.logger.error("error occours when executing receive method on plugins.",t)}})),t}))}},{key:"decode",value:function(t){var e=this;return new Promise((function(n,r){e.decoder.once("decoded",(function(t){try{n(t)}catch(t){r(t)}})),e.decoder.add(t)}))}},{key:"onconnect",value:function(t){return this.logger.info("收到服务端已建立连接的事件消息，状态码为 40 。"),t}},{key:"onevent",value:function(t,e){try{var n=w(t.data,3),r=(n[0],n[1]),i=(r.v,r.c),a=r.d,s=n[2];if(yt(a))return{type:i,data:null};var c=JSON.parse(a),u=!yt(s)&&Di(s);return{type:i,analytics:{receiveTime:e},data:o(o({},c),{},{data:o(o({},JSON.parse(c.data)),u?{message:s}:{})})}}catch(t){throw new ka("解析下行数据出错: ".concat(t))}}},{key:"onack",value:function(t){return t}},{key:"ondisconnect",value:function(t){return this.logger.warn("收到服务端断连消息，状态码为 41 。"),t}},{key:"onerror",value:function(t){return this.logger.error("收到服务端错误通知!",t),t}}]),t}(),ba=["message"],Sa=Nt.getInstance(),Ea=function(){function t(){i(this,t),n(this,"logger",li.getLogger()),n(this,"data",{socket:null,compress:!0,binary:void 0,extra:{}}),n(this,"encoder",new _i)}return s(t,[{key:"send",value:function(t,e){var n=this,r=e.socket,o=e.isBlock;return new Promise((function(i,a){var s=t.status,c=t.encodedPackets,u=t.analytics,f=t.d.data.token;"sended"!==s&&(t.status="sending"),(c?Promise.resolve(c):n.encode(n.pack(t,e))).then((function(e){if(t.encodedPackets=e,N(o)&&o(t))return a(new Error("当前消息不允许发送"));if(u){u.startSendTime=Date.now(),u.times+=1;var s=u.startSendTime,c=u.receiveTime,l=u.messageId;Bt.emit("ackSended",{messageId:l,startSendTime:s,receiveTime:c})}n.write(e,r),i(t),yt(f)&&n.extra.token&&(t.d.data.token=n.extra.token)})).catch((function(t){n.logger.warn("message encode error.",t),a(t)})).finally((function(){t.status="sended"}))}))}},{key:"pack",value:function(t,e){var n=e.isAck,r=this.extra,i=t.v,a=t.c,s=t.d,c=s.command,u=s.data,f=u.m,l=u.messageId,h=u.token,p=u.message,d=Ft(u,ba),y={};n(t)||(f&&(y.m=Sa.makeGlobalUnique(f,h)),l&&(y.messageId=Sa.makeGlobalUnique(l,h)));var v={v:i,c:a,d:{command:c,data:o(o(o({},d),r),y)}};return Di(p)?[o(o({},v),{},{d:JSON.stringify(v.d)}),p]:o(o({},v),{},{d:JSON.stringify(o(o({},v.d),{},{data:o(o({},v.d.data),{},{message:p})}))})}},{key:"encode",value:function(t){var e=this,n=t;Et(n)||(n=[t]);var r={type:(void 0!==this.data.binary?this.data.binary:Di(n))?Oi:Ri,data:["pike"].concat(Vt(n))};return r.query&&0===r.type&&(r.nsp+="?"+r.query),new Promise((function(t,n){e.encoder.encode(r,(function(e){t(e)}))}))}},{key:"write",value:function(t,e){for(var n={compress:this.compress},r=0;r<t.length;r++)(e||this.socket).write(t[r],n)}},{key:"setExtra",value:function(t){var e=t.token,n=t.stableToken;t.sid,this.extra={token:e,stableToken:n},Sa.seed=e}},{key:"setSocket",value:function(t){this.data.socket=t}},{key:"socket",get:function(){return this.data.socket}},{key:"compress",get:function(){return this.data.compress},set:function(t){this.data.compress=t}},{key:"binary",get:function(){return this.data.binary},set:function(t){this.data.binary=t}},{key:"extra",get:function(){return this.data.extra},set:function(t){this.data.extra=t}}]),t}();function xa(){return!!Yo.isMiniProgram()||!!Yo.isWeb()&&function(){var t="".concat("$PIKE_","_local_test");try{localStorage.setItem(t,!0),localStorage.removeItem(t)}catch(t){return!1}return!0}()}var Oa=function(t){p(r,bt);var e=g(r);function r(){var t;i(this,r);for(var o=arguments.length,a=new Array(o),s=0;s<o;s++)a[s]=arguments[s];return n(c(t=e.call.apply(e,[this].concat(a))),"isSupport",xa()),n(c(t),"data",{}),t}return s(r,[{key:"isSupportStorage",value:function(){return this.isSupport}},{key:"querySync",value:function(t){var e=Yo.localStorage;if(!e)return this.data[t];var n=e.getItem(t);try{return JSON.parse(n)}catch(t){return n}}},{key:"updateSync",value:function(t,e){var n=Yo.localStorage;return n?(n.setItem(t,JSON.stringify(e)),e):(this.data[t]=e,e)}}]),r}();function Pa(){return!!Yo.isWeb()&&function(){var t="".concat("$PIKE_","_session_test");try{sessionStorage.setItem(t,!0),sessionStorage.removeItem(t)}catch(t){return!1}return!0}()}var Aa=function(t){p(r,bt);var e=g(r);function r(){var t;i(this,r);for(var o=arguments.length,a=new Array(o),s=0;s<o;s++)a[s]=arguments[s];return n(c(t=e.call.apply(e,[this].concat(a))),"isSupport",Pa()),n(c(t),"data",{}),t}return s(r,[{key:"isSupportStorage",value:function(){return this.isSupport}},{key:"querySync",value:function(t){var e=Yo.sessionStorage;if(!e)return this.data[t];var n=e.getItem(t);try{return JSON.parse(n)}catch(t){return n}}},{key:"updateSync",value:function(t,e){var n=Yo.sessionStorage;return n?(n.setItem(t,JSON.stringify(e)),e):(this.data[t]=e,e)}}]),r}(),Ta=function(t){return t.reduce((function(t,e){return yt(e)?t:Et(e)?[].concat(Vt(t||[]),Vt(e)):$(e)?o(o({},t),e):e}),null)};function Ca(t){for(var e=arguments.length,n=new Array(e>1?e-1:0),r=1;r<e;r++)n[r-1]=arguments[r];if(!Et(t)||t.length<=0)return null;var o=t.map((function(t){if(N(t))return t.apply(void 0,n)}));return o.find((function(t){return t instanceof Promise}))?Promise.all(o).then(Ta):Ta(o)}var Ra=function(){function t(){i(this,t),n(this,"elements",[])}return s(t,[{key:"add",value:function(){for(var t,e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];var o=n.filter((function(t){return N(t.execute)}));(t=this.elements).push.apply(t,Vt(o))}},{key:"remove",value:function(){for(var t=this.elements,e=arguments.length,n=new Array(e),r=0;r<e;r++)n[r]=arguments[r];n&&n.forEach((function(e){t.splice(t.indexOf(e),1)}))}},{key:"forEach",value:function(t){var e=this.elements;N(t)&&e.forEach(t)}},{key:"execute",value:function(){for(var t=arguments.length,e=new Array(t),n=0;n<t;n++)e[n]=arguments[n];return Ca.apply(void 0,[this.elements.map((function(t){return t.execute.bind(t)}))].concat(e))}}]),t}(),_a=["options"],Ia=function(t,e){var n=t.defaultTimeout,r=t.maxTimeout;t.minTimeout;var i=t.maxConnectRetry,a=t.maxMessageRetry,s=t.maxConnectInterval;t.serverTime;var c=t.token,u=t.stableToken,f=t.deviceId,l=t.sessionId,h=t.messageWindow,p=t.messageRetryInternal,d=t.rt,y=e.options;return o(o({},Ft(e,_a)),{},{options:o(o({},y),{},{timeout:Math.abs(n),ackTimeout:Math.min(p,la.ackTimeout,r),coolingTimeOfReconnection:1,maxCoolingTimeOfReconnection:Math.abs(s),maxRetriesOfReconnection:Math.max(i,0),maxRetriesOfMessage:Math.max(a,1),winSize:Math.max(h,1),rt:d}),token:c,stableToken:u,deviceId:f,sessionId:l})},Na=["headers","query","perMessageDeflate","protocols"],La=function(t){p(n,Ke);var e=g(n);function n(t,r){var o;i(this,n),o=e.call(this);var a=r.logger,s=r.storage,c=r.router,u=r.messageBroker,f=r.senderStub,l=r.receiverStub;return o.pike=t,o.logger=a,o.storage=s,o.router=c,o.messageBroker=u,o.sender=f,o.receiver=l,o}return s(n,[{key:"onStart",value:function(t,e){var n=this.logger,r=this.pike,i=t.bizId;t.env;var a=Yo.getDeviceInfoSync(),s=a.platform,c=a.platformType,u=a.system,f=a.brand,l=a.network,h=a.networkType;return n.recordMetric("Pike_SDK_Version_V2",1,{bizId:i,version:pa.SDK_VERSION}),n.recordMetric("Client_LocalStorage_Support_V2",1,{status:xa()?200:500,bizId:i,system:u,brand:f,platform:s||platfromType,local:xa()?200:500,session:Pa()?200:500,cookie:z.cookieEnabled?200:500}),n.recordMetric("Platforms_V2",1,{platform:s||c,system:u,brand:f,bizId:i}),n.recordMetric("Networks_V2",1,{network:l||h,bizId:i}),t.analytics.origin="start",t.analytics.startTime=Date.now(),r.invoke("start"),o(o({},t),{},{deviceInfo:a})}},{key:"onPending",value:function(t,e){return this.pike.invoke("pending"),t}},{key:"onRouting",value:function(t,e){return this.pike.invoke("routing"),t}},{key:"onEntryPointsRouting",value:function(t,e){return this.pike.invoke("entryPointsRouting"),t}},{key:"onEntryPointsRouteErr",value:function(t,e){var n=this.pike,r=e.type,o=e.data;return n.invoke("entryPointsRouteErr",o,r),t}},{key:"onEntryPointsRouteSucc",value:function(t,e){var n=this.pike,r=e.type,o=e.data;return n.invoke("entryPointsRouteSucc",Vt(o),r),t}},{key:"onEntryPointsRouteFail",value:function(t,e){var n=this.pike,r=e.data;return n.invoke("entryPointsRouteFail",r),t}},{key:"onEntryPointsRoute",value:function(t,e){var n=this.pike,r=e.type,o=e.data;return n.invoke("entryPointsRoute",Vt(o),r),t}},{key:"onEntryPointsRouteRevoke",value:function(t,e){return this.pike.invoke("entryPointsRouteRevoke"),t}},{key:"onEntryPointsRouteClose",value:function(t,e){return this.pike.invoke("entryPointsRouteClose"),t}},{key:"beforeOpen",value:function(t,e){var n=this.pike,r=t.entryPoint,i=t.options,a=t.bizId,s=n.invoke("beforeOpen",o({},r))||{},c=s.headers,u=void 0===c?i.headers||{}:c,f=s.query,l=void 0===f?i.query||{}:f,h=s.perMessageDeflate,p=void 0===h?i.perMessageDeflate||!0:h,d=s.protocols,y=void 0===d?i.protocols||[]:d,v=Ft(s,Na);return o(o({},t),{},{options:o(o(o({},t.options),v),{},{perMessageDeflate:p,query:o(o({},l),{},{bizId:a}),protocols:y,extraHeaders:u})})}},{key:"onOpenSucc",value:function(t,e){var n=this.pike,r=this.logger,o=this.storage.local;t.analytics.openStatus=200,ja(r,t);var i=t.deviceInfo.network,a=t.entryPoint,s=t.analytics,c=s.startOpenTime,u=s.endOpenTime;a.duration=u-c;var f=o.query("".concat(pa.LOADBALANCE,"_").concat(i));if(Et(f)){var l=f.findIndex((function(t){return t&&a&&t.domain===a.domain}));l>-1?f[l]=a:f.push(a)}else f=[a];f.sort((function(t,e){return t.duration-e.duration})),o.update("".concat(pa.LOADBALANCE,"_").concat(i),f,!1,!0);var h=e.data;return n.invoke("openSucc",h),t}},{key:"onOpenErr",value:function(t,e){var n=this.pike,r=this.logger,o=this.storage.local;t.analytics.openStatus=411,ja(r,t);var i=t.deviceInfo.network,a=t.entryPoint,s=o.query("".concat(pa.LOADBALANCE,"_").concat(i));if(Et(s)){var c=s.findIndex((function(t){return t&&a&&t.domain===a.domain}));c>-1&&s.splice(c,1)}else s=null;o.update("".concat(pa.LOADBALANCE,"_").concat(i),s,!1,!0);var u=e.data;return n.invoke("openErr",u,{network:i,entryPoint:a}),t}},{key:"onOpenTimeout",value:function(t,e){var n=this.pike,r=this.logger;t.analytics.openStatus=400,ja(r,t);var o=t.options.timeout;return n.invoke("openTimeout",new Ye,{timeout:o}),t}},{key:"onOpenFail",value:function(t,e){var n=this.pike,r=e.data,o=t.deviceInfo.network,i=t.entryPoint;return n.invoke("openFail",r,{network:o,entryPoint:i}),t}},{key:"onOpen",value:function(t,e,n){var r=this.logger,o=this.pike,i=this.receiver,a=t.socket,s=t.entryPoint,c=e.data;return a&&(a.on("error",(function(t){r.recordApi(s.domain,0,411,t,"pike socket error"),n.send({type:Ue,data:t})})),a.on("close",(function(t,e){r.warn("socket close!",t,e,s,n),n.send({type:Ue,data:e instanceof Error?e:new Error(t)})})),a.on("data",(function(t){i.receive(t)}))),o.invoke("open",c),t}},{key:"beforeLogin",value:function(t,e){var n=this.pike,r=t.options.extra,i=n.invoke("beforeLogin",r);return o(o({},t),{},{options:o(o({},t.options),i?{extra:o({},i)}:{})})}},{key:"onLoginSucc",value:function(t,e){var n=this.pike,r=this.logger;t.analytics.loginStatus=200,Ma(r,t);var o=e.data,i=void 0===o?{}:o,a=Ia(i,t);this.sender.setExtra(a);var s=i.rt;this.messageBroker.updateRoute(s);var c=i.extra;return n.invoke("loginSucc",c),a}},{key:"onLoginErr",value:function(t,e){var n=this.pike,r=this.logger;t.analytics.loginStatus=517,Ma(r,t);var o=e.data,i=(o=void 0===o?{}:o).extra;return n.invoke("loginErr",i),t}},{key:"onLoginTimeout",value:function(t,e){var n=this.pike,r=this.logger;t.analytics.loginStatus=511,Ma(r,t);var o=t.options.ackTimeout;return n.invoke("loginTimeout",new Ye,{ackTimeout:o}),t}},{key:"onLoginDenied",value:function(t,e){var n=this.pike,r=this.logger;this.storage.session,t.analytics.loginStatus=512,Ma(r,t);var o=e.data,i=void 0===o?{}:o;return n.invoke("loginDenied",i,i.data),t}},{key:"onLoginFail",value:function(t,e){var n=this.pike,r=e.data,o=void 0===r?{}:r;return n.invoke("loginFail",o,o.data),t}},{key:"onLoginExceed",value:function(t,e){return this.pike.invoke("loginExceed"),t}},{key:"onLogin",value:function(t,e){var n=this.pike,r=e.data,o=void 0===r?{}:r,i=o.extra;n.invoke("login",o,i);var a=this.storage,s=a.session,c=a.local,u=o||t,f=u.deviceId,l=u.sessionId;return s.update("".concat(pa.SESSIONID),l,!1,!1),c.update("".concat(pa.DEVICEID),f,!1,!1),t}},{key:"onConnectionReady",value:function(t,e){return this.pike.invoke("connectionReady"),t}},{key:"onConnectionRevoke",value:function(t,e){return this.pike.invoke("connectionRevoke"),t}},{key:"onConnectionDisconnect",value:function(t,e){var n=this.pike,r=e.data;return n.invoke("connectionDisconnect",r),t}},{key:"onConnectionRestart",value:function(t,e){var n=this.pike,r=e.data;return n.invoke("connectionRestart",r),t}},{key:"onConnectionClose",value:function(t,e){var n=t.socket,r=t.entryPoint;if(n){delete t.socket;try{n.close()}catch(t){this.logger.warn("关闭Socket连接出错!",t)}try{n.off("error"),n.off("close"),n.off("handshake"),n.off("open"),n.off("data"),n.off("ping"),n.off("pong"),n.off()}catch(t){this.logger.warn("解除注册Socket事件出错!",t)}this.logger.warn("强制关闭连接并回收资源。","EntryPoint：".concat(JSON.stringify(r),"。"))}return this.pike.invoke("connectionClose",e.data),t}},{key:"onRouteFail",value:function(t,e){var n=this.pike,r=t.entryPoints,o=t.usedEntryPoints,i=t.allEntryPoints,a=t.routerEntryState;return n.invoke("routeFail",{entryPoints:r,usedEntryPoints:o,allEntryPoints:i,routerEntryState:a}),t}},{key:"onCompeteFail",value:function(t,e){var n=this.pike,r=t.usedEntryPoints;return n.invoke("competeFail",r),t}},{key:"onConnectFail",value:function(t,e){var n=this.pike;return"ready"===t.analytics.origin&&(t.analytics.startTime=Date.now(),t.analytics.endTime=null,t.analytics.origin="start"),n.invoke("connectFail"),t}},{key:"onRoute",value:function(t,e){var n=this.pike,r=t.entryPoints,o=t.usedEntryPoints,i=t.allEntryPoints,a=t.routerEntryState;return n.invoke("route",{entryPoints:r,usedEntryPoints:o,allEntryPoints:i,routerEntryState:a}),t}},{key:"onCompete",value:function(t,e){var n=this.pike,r=t.connection;return n.invoke("compete",r),t}},{key:"onConnect",value:function(t,e){var n=this.pike,r=t.connection;return n.invoke("connect",r),t}},{key:"onReady",value:function(t,e){t.analytics.endTime=Date.now();var n=this.logger,r=this.sender,o=this.pike;Da(n,t,{status:200,times:("start"===t.analytics.origin?1:0)+t.retriesOfReconnection}),t.analytics.origin="ready";var i=t.connection.ref._state.context.socket;return r.setSocket(i),o.invoke("ready"),o.lock=!1,t}},{key:"onReadyExit",value:function(t,e){var n=this.pike,r=e.data,o=(r=void 0===r?{}:r).event,i=(o=void 0===o?{}:o).data;return n.invoke("readyExit",i),n.lock=!0,t}},{key:"onDisconnect",value:function(t,e){"ready"===t.analytics.origin&&(t.analytics.startTime=Date.now(),t.analytics.endTime=null,t.analytics.origin="start");var n=this.pike,r=e.data,o=(r=void 0===r?{}:r).entryPoint,i=r.event.data;return n.invoke("disconnect",i,o),t}},{key:"onSleep",value:function(t,e){return this.pike.invoke("sleep"),t}},{key:"onReconnectExceed",value:function(t,e){t.analytics.endTime=Date.now();var n=this.logger,r=this.pike,o=t.retriesOfReconnection,i=t.options,a=i.maxRetriesOfReconnection,s=i.minAliveDuration,c=t.allEntryPoints;0===a&&0===s||Da(n,t,{status:514,times:o});var u=r.router;u&&c.length>0&&c.forEach((function(e){try{var n=e.domain;u.healthCheck(t,n).catch((function(t){}))}catch(t){}}));var f=e.data;return r.invoke("reconnectExceed",f),r.invoke("exit",f),t}},{key:"onReconnect",value:function(t,e){return this.pike.invoke("reconnect"),t}},{key:"onRestart",value:function(t,e){return this.pike.invoke("restart"),t}},{key:"onRevoke",value:function(t,e){var n=this.pike,r=e.data;return n.invoke("revoke",r),t}},{key:"onClose",value:function(t,e){var n=this.pike,r=e.data;return n.invoke("close",r),n.invoke("stop",r),this.messageBroker.close(),t}}]),n}();function Ma(t,e){e.analytics.endLoginTime=Date.now();var n=e.analytics,r=e.bizId,o=e.deviceInfo,i=o.network,a=o.networkType,s=o.platform,c=o.platfromType,u=o.system,f=o.brand,l=n.loginStatus,h=n.startLoginTime,p=n.endLoginTime,d=n.times;t.recordMetric("Pike_Server_Auth_V2",200===l?p-h:0,{status:l,bizId:r,times:d<=4?d:"5+",network:i||a,system:u,brand:f,platform:s||c})}function ja(t,e){e.analytics.endOpenTime=Date.now();var n=e.analytics,r=e.bizId,o=e.deviceInfo,i=o.network,a=o.networkType,s=o.platform,c=o.platfromType,u=o.system,f=o.brand,l=n.openStatus,h=n.startOpenTime,p=n.endOpenTime;t.recordMetric("Pike_Create_Connect_V2",200===l?p-h:0,{status:l,bizId:r,network:i||a,system:u,brand:f,platform:s||c})}function Da(t,e,n){var r=n.status,o=n.times,i=e.analytics,a=i.startTime,s=i.endTime,c=e.bizId,u=e.deviceInfo,f=u.network,l=u.networkType,h=u.platform,p=u.platfromType,d=u.system,y=u.brand;t.recordMetric("Pike_Continuted_Connect_V2",200===r?s-a:0,{status:r,bizId:c,times:o<=4?o:"5+",network:f||l,system:d,brand:y,platform:h||p})}function Ba(){}var qa=s((function t(e,n){i(this,t),this.target=n,this.type=e})),Ua=function(t){p(n,qa);var e=g(n);function n(t,r){var o;return i(this,n),(o=e.call(this,"message",r)).data=t,o}return s(n)}(),za=function(t){p(n,qa);var e=g(n);function n(t,r,o){var a;return i(this,n),(a=e.call(this,"close",o)).wasClean=o._closeFrameReceived&&o._closeFrameSent,a.reason=r,a.code=t,a}return s(n)}(),Fa=function(t){p(n,qa);var e=g(n);function n(t){return i(this,n),e.call(this,"open",t)}return s(n)}(),Va=function(t){p(n,qa);var e=g(n);function n(t,r){var o;return i(this,n),(o=e.call(this,"error",r)).message=t.message,o.error=t,o}return s(n)}(),Ja=new(function(){function t(){i(this,t)}return s(t,[{key:"addEventListener",value:function(t,e){function n(t){e.call(this,new Ua(t,this))}function r(t,n){e.call(this,new za(t,n,this))}function o(t){e.call(this,new Va(t,this))}function i(){e.call(this,new Fa(this))}"function"==typeof e&&("message"===t?(n._listener=e,this.on(t,n)):"close"===t?(r._listener=e,this.on(t,r)):"error"===t?(o._listener=e,this.on(t,o)):"open"===t?(i._listener=e,this.on(t,i)):this.on(t,e))}},{key:"removeEventListener",value:function(t,e){for(var n=this.listeners(t),r=0;r<n.length;r++)n[r]!==e&&n[r]._listener!==e||this.removeListener(t,n[r])}}]),t}());function Ga(t){return function(){var e=li.getLogger(t);e.debug.apply(e,arguments)}}var Wa=["nodebuffer","arraybuffer"],Ka=["CONNECTING","OPEN","CLOSING","CLOSED"],Ha=Ja.addEventListener,Xa=Ja.removeEventListener,Ya=Ga(),Qa=function(t){p(n,Dt);var e=g(n);function n(t,r,a){var s;return i(this,n),s=e.call(this),Ya("constructor: ",t,r,a),s.readyState=n.CONNECTING,s.protocol="",s._closeCode=1006,s._closeMessage="",s._binaryType=Wa[0],s._socket=null,s.supports={binary:!0},null!==t&&(s._bufferedAmount=0,s._redirects=0,"object"===y(r)&&null!==r&&(a=r,r=void 0),function(t,e,n,r){var i=o({maxPayload:104857600,perMessageDeflate:!0},r);Ya("initAsClient: opts: ",i),t.url=e,function(t,e){Ya("start create conn: ",t);var n=Yo.connectSocket(t);return n||Promise.resolve({onClose:Yo.onSocketClose,onOpen:Yo.onSocketOpen,onError:Yo.onSocketError,onMessage:Yo.onSocketMessage,send:Yo.sendSocketMessage,close:Yo.closeSocket})}({url:t.url,header:i.headers,protocols:n,perMessageDeflate:!!i.perMessageDeflate,tcpNoDelay:!!i.tcpNoDelay}).then((function(e){t.setSocket(e)}))}(c(s),t,r,a)),s}return s(n,[{key:"CONNECTING",get:function(){return n.CONNECTING}},{key:"CLOSING",get:function(){return n.CLOSING}},{key:"CLOSED",get:function(){return n.CLOSED}},{key:"OPEN",get:function(){return n.OPEN}},{key:"bufferedAmount",get:function(){return this._socket?this._socket.bufferSize||0:this._bufferedAmount}},{key:"binaryType",get:function(){return this._binaryType},set:function(t){Ya("set binaryType: ",t),Wa.includes(t)&&(this._binaryType=t)}},{key:"setSocket",value:function(t,e){var r=this;this._socket=t,Ya("set socket: socket =",t,", head =",e,", this: ",this),this._socket.onOpen((function(t){Ya("socket onopen: ",t),r.readyState=n.OPEN,r.emit("open",t)})),this._socket.onClose((function(t){Ya("socket onclose: ",t),r._closeCode=t.code,r._closeMessage=t.reason,r.emitClose()})),this._socket.onError((function(t){Ya("socket onerror: ",t),r.emit("error",t)})),this._socket.onMessage((function(t){Ya("socket onmessage: ",t,r),r.emit("message",t.data)}))}},{key:"emitClose",value:function(){this.readyState=n.CLOSED,this.removeEventListener(),this.emit("close",this._closeCode,this._closeMessage)}},{key:"send",value:function(t,e,r){if(Ya("socket send msg: ",t,this.readyState),this.readyState===n.CONNECTING)throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");if("number"==typeof t&&(t=t.toString()),this.readyState===n.OPEN)"function"==typeof e&&(r=e,e={}),this._socket.send({data:t,success:function(t){return r&&r(null,t)},fail:function(t){return r&&r(t)}});else if(r){var o=new Error("WebSocket is not open: readyState ".concat(this.readyState," ")+"(".concat(Ka[this.readyState],")"));r(o)}}},{key:"close",value:function(t,e){var r=this;Ya("closing connection: ",this.readyState),this.readyState!==n.CLOSED&&this.readyState!==n.CLOSING&&(this.readyState=n.CLOSING,this._socket.close({code:t,reason:e,success:function(){Ya("connection closed..."),r.readyState=n.CLOSED,r._socket=null}}))}}]),n}();Ka.forEach((function(t,e){Qa[t]=e})),["open","error","close","message"].forEach((function(t){Object.defineProperty(Qa.prototype,"on".concat(t),{get:function(){for(var e=this.listeners(t),n=0;n<e.length;n++)if(e[n]._listener)return e[n]._listener},set:function(e){for(var n=this.listeners(t),r=0;r<n.length;r++)n[r]._listener&&this.removeListener(t,n[r]);this.addEventListener(t,e)}})})),Qa.prototype.addEventListener=Ha,Qa.prototype.removeEventListener=Xa;var $a=Za;function Za(t){this.path=t.path,this.hostname=t.hostname,this.port=t.port,this.secure=t.secure,this.query=t.query,this.timestampParam=t.timestampParam,this.timestampRequests=t.timestampRequests,this.readyState="",this.agent=t.agent||!1,this.socket=t.socket,this.enablesXDR=t.enablesXDR,this.withCredentials=t.withCredentials,this.pfx=t.pfx,this.key=t.key,this.passphrase=t.passphrase,this.cert=t.cert,this.ca=t.ca,this.ciphers=t.ciphers,this.rejectUnauthorized=t.rejectUnauthorized,this.forceNode=t.forceNode,this.isReactNative=t.isReactNative,this.extraHeaders=t.extraHeaders,this.localAddress=t.localAddress}Dt(Za.prototype),Za.prototype.onError=function(t,e){var n=new Error(t);return n.type="TransportError",n.description=e,this.emit("error",n),this},Za.prototype.open=function(){return"closed"!==this.readyState&&""!==this.readyState||(this.readyState="opening",this.doOpen()),this},Za.prototype.close=function(){return"opening"!==this.readyState&&"open"!==this.readyState||(this.doClose(),this.onClose()),this},Za.prototype.send=function(t){if("open"!==this.readyState)throw new Error("Transport not open");this.write(t)},Za.prototype.onOpen=function(){this.readyState="open",this.writable=!0,this.emit("open")},Za.prototype.onData=function(t){var e=ca.decodePacket(t,this.socket.binaryType);this.onPacket(e)},Za.prototype.onPacket=function(t){this.emit("packet",t)},Za.prototype.onClose=function(){this.readyState="closed",this.emit("close")};var ts,es="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_".split(""),ns={},rs=0,os=0;function is(t){var e="";do{e=es[t%64]+e,t=Math.floor(t/64)}while(t>0);return e}function as(){var t=is(+new Date);return t!==ts?(rs=0,ts=t):t+"."+is(rs++)}for(;os<64;os++)ns[es[os]]=os;as.encode=is,as.decode=function(t){var e=0;for(os=0;os<t.length;os++)e=64*e+ns[t.charAt(os)];return e};var ss,cs,us=as,fs=Ga("engine.io-client:websocket");if(void 0!==Qa?ss=Qa:void 0!==V&&(ss=V.WebSocket||V.MozWebSocket),"undefined"!=typeof global)try{cs=null}catch(e){}var ls,hs,ps=ss||cs,ds=ys;function ys(t){t&&t.forceBase64&&(this.supportsBinary=!1),this.perMessageDeflate=t.perMessageDeflate,this.usingBrowserWebSocket=ss&&!t.forceNode,this.protocols=t.protocols,this.usingBrowserWebSocket||(ps=cs),$a.call(this,t)}ls=ys,(hs=function(){}).prototype=$a.prototype,ls.prototype=new hs,ls.prototype.constructor=ls,ys.prototype.name="websocket",ys.prototype.supportsBinary=!0,ys.prototype.doOpen=function(){if(this.check()){var t=this.uri(),e=this.protocols,n={};this.isReactNative||(n.agent=this.agent,n.perMessageDeflate=this.perMessageDeflate,n.pfx=this.pfx,n.key=this.key,n.passphrase=this.passphrase,n.cert=this.cert,n.ca=this.ca,n.ciphers=this.ciphers,n.rejectUnauthorized=this.rejectUnauthorized),this.extraHeaders&&(n.headers=this.extraHeaders),this.localAddress&&(n.localAddress=this.localAddress);try{this.ws=this.usingBrowserWebSocket&&!this.isReactNative?e?new ps(t,e):new ps(t):new ps(t,e,n)}catch(t){return this.emit("error",t)}void 0===this.ws.binaryType&&(this.supportsBinary=!1),this.ws.supports&&this.ws.supports.binary?(this.supportsBinary=!0,this.ws.binaryType="nodebuffer"):this.ws.binaryType="arraybuffer",this.addEventListeners()}},ys.prototype.addEventListeners=function(){var t=this;this.ws.onopen=function(){t.onOpen()},this.ws.onclose=function(){t.onClose()},this.ws.onmessage=function(e){t.onData(e.data)},this.ws.onerror=function(e){t.onError("websocket error",e)}},ys.prototype.write=function(t){var e=this;this.writable=!1;for(var n=t.length,r=0,o=n;r<o;r++)!function(t){ca.encodePacket(t,e.supportsBinary,(function(r){if(!e.usingBrowserWebSocket){var o={};t.options&&(o.compress=t.options.compress),e.perMessageDeflate&&("string"==typeof r?Buffer.byteLength(r):r.length)<e.perMessageDeflate.threshold&&(o.compress=!1)}try{e.usingBrowserWebSocket?e.ws.send(r):e.ws.send(r,o)}catch(t){fs("websocket closed before onclose event")}--n||(e.emit("flush"),e.writable=!0,e.emit("drain"))}))}(t[r])},ys.prototype.onClose=function(){$a.prototype.onClose.call(this)},ys.prototype.doClose=function(){void 0!==this.ws&&this.ws.close()},ys.prototype.uri=function(){var t=this.query||{},e=this.secure?"wss":"ws",n="";return this.port&&("wss"===e&&443!==Number(this.port)||"ws"===e&&80!==Number(this.port))&&(n=":"+this.port),this.timestampRequests&&(t[this.timestampParam]=us()),this.supportsBinary||(t.b64=1),(t=function(t){var e="";for(var n in t)t.hasOwnProperty(n)&&(e.length&&(e+="&"),e+=encodeURIComponent(n)+"="+encodeURIComponent(t[n]));return e}(t)).length&&(t="?"+t),e+"://"+(-1!==this.hostname.indexOf(":")?"["+this.hostname+"]":this.hostname)+n+this.path+t},ys.prototype.check=function(){return!(!ps||"__initialize"in ps&&this.name===ys.prototype.name)};var vs={polling:function(t){var e=!1,n=!1,r=!1!==t.jsonp;if(void 0!==F){var o="https:"===F.protocol,i=F.port;i||(i=o?443:80),e=t.hostname!==F.hostname||i!==t.port,n=t.secure!==o}if(t.xdomain=e,t.xscheme=n,"open"in new Ba&&!t.forceJSONP)return new Ba;if(!r)throw new Error("JSONP disabled");return new Ba},websocket:ds},gs=[].indexOf,ms=function(t,e){if(gs)return t.indexOf(e);for(var n=0;n<t.length;++n)if(t[n]===e)return n;return-1},ws=/^(?:(?![^:@]+:[^:@\/]*@)(http|https|ws|wss):\/\/)?((?:(([^:@]*)(?::([^:@]*))?)?@)?((?:[a-f0-9]{0,4}:){2,7}[a-f0-9]{0,4}|[^:\/?#]*)(?::(\d*))?)(((\/(?:[^?#](?![^?#\/]*\.[^?#\/.]+(?:[?#]|$)))*\/?)?([^?#\/]*))(?:\?([^#]*))?(?:#(.*))?)/,bs=["source","protocol","authority","userInfo","user","password","host","port","relative","path","directory","file","query","anchor"],Ss=function(t){var e=t,n=t.indexOf("["),r=t.indexOf("]");-1!=n&&-1!=r&&(t=t.substring(0,n)+t.substring(n,r).replace(/:/g,";")+t.substring(r,t.length));for(var o,i,a=ws.exec(t||""),s={},c=14;c--;)s[bs[c]]=a[c]||"";return-1!=n&&-1!=r&&(s.source=e,s.host=s.host.substring(1,s.host.length-1).replace(/;/g,":"),s.authority=s.authority.replace("[","").replace("]","").replace(/;/g,":"),s.ipv6uri=!0),s.pathNames=function(t,e){var n=e.replace(/\/{2,9}/g,"/").split("/");return"/"!=e.substr(0,1)&&0!==e.length||n.splice(0,1),"/"==e.substr(e.length-1,1)&&n.splice(n.length-1,1),n}(0,s.path),s.queryKey=(o=s.query,i={},o.replace(/(?:^|&)([^&=]*)=?([^&]*)/g,(function(t,e,n){e&&(i[e]=n)})),i),s},Es=Ga("engine.io-client:socket"),xs=Os;function Os(t,e){if(!(this instanceof Os))return new Os(t,e);e=e||{},t&&"object"===y(t)&&(e=t,t=null),t?(t=Ss(t),e.hostname=t.host,e.secure="https"===t.protocol||"wss"===t.protocol,e.port=t.port,t.query&&(e.query=t.query)):e.host&&(e.hostname=Ss(e.host).host),this.secure=null!=e.secure?e.secure:void 0!==F&&"https:"===F.protocol,e.hostname&&!e.port&&(e.port=this.secure?"443":"80"),this.agent=e.agent||!1,this.hostname=e.hostname||(void 0!==F?F.hostname:"localhost"),this.port=e.port||(void 0!==F&&F.port?F.port:this.secure?443:80),this.query=e.query||{},"string"==typeof this.query&&(this.query=function(t){for(var e={},n=t.split("&"),r=0,o=n.length;r<o;r++){var i=n[r].split("=");e[decodeURIComponent(i[0])]=decodeURIComponent(i[1])}return e}(this.query)),this.upgrade=!1!==e.upgrade,this.path=(e.path||"/engine.io").replace(/\/$/,"")+"/",this.forceJSONP=!!e.forceJSONP,this.jsonp=!1!==e.jsonp,this.forceBase64=!!e.forceBase64,this.enablesXDR=!!e.enablesXDR,this.withCredentials=!1!==e.withCredentials,this.timestampParam=e.timestampParam||"t",this.timestampRequests=e.timestampRequests,this.transports=e.transports||["polling","websocket"],this.transportOptions=e.transportOptions||{},this.readyState="",this.writeBuffer=[],this.prevBufferLen=0,this.policyPort=e.policyPort||843,this.rememberUpgrade=e.rememberUpgrade||!1,this.binaryType=null,this.onlyBinaryUpgrades=e.onlyBinaryUpgrades,this.perMessageDeflate=!1!==e.perMessageDeflate&&(e.perMessageDeflate||{}),!0===this.perMessageDeflate&&(this.perMessageDeflate={}),this.perMessageDeflate&&null==this.perMessageDeflate.threshold&&(this.perMessageDeflate.threshold=1024),this.pfx=e.pfx||null,this.key=e.key||null,this.passphrase=e.passphrase||null,this.cert=e.cert||null,this.ca=e.ca||null,this.ciphers=e.ciphers||null,this.rejectUnauthorized=void 0===e.rejectUnauthorized||e.rejectUnauthorized,this.forceNode=!!e.forceNode,this.isReactNative=void 0!==z&&"string"==typeof z.product&&"reactnative"===z.product.toLowerCase(),(void 0===V||this.isReactNative)&&(e.extraHeaders&&Object.keys(e.extraHeaders).length>0&&(this.extraHeaders=e.extraHeaders),e.localAddress&&(this.localAddress=e.localAddress)),this.id=null,this.upgrades=null,this.pingInterval=null,this.pingTimeout=null,this.pingIntervalTimer=null,this.pingTimeoutTimer=null,this.open()}Os.priorWebsocketSuccess=!1,Dt(Os.prototype),Os.protocol=ca.protocol,Os.Socket=Os,Os.Transport=$a,Os.transports=vs,Os.parser_=ca,Os.prototype.createTransport=function(t){Es('creating transport "%s"',t);var e=function(t){var e={};for(var n in t)t.hasOwnProperty(n)&&(e[n]=t[n]);return e}(this.query);e.EIO=ca.protocol,e.transport=t;var n=this.transportOptions[t]||{};return this.id&&(e.sid=this.id),new vs[t]({query:e,socket:this,agent:n.agent||this.agent,hostname:n.hostname||this.hostname,port:n.port||this.port,secure:n.secure||this.secure,path:n.path||this.path,forceJSONP:n.forceJSONP||this.forceJSONP,jsonp:n.jsonp||this.jsonp,forceBase64:n.forceBase64||this.forceBase64,enablesXDR:n.enablesXDR||this.enablesXDR,withCredentials:n.withCredentials||this.withCredentials,timestampRequests:n.timestampRequests||this.timestampRequests,timestampParam:n.timestampParam||this.timestampParam,policyPort:n.policyPort||this.policyPort,pfx:n.pfx||this.pfx,key:n.key||this.key,passphrase:n.passphrase||this.passphrase,cert:n.cert||this.cert,ca:n.ca||this.ca,ciphers:n.ciphers||this.ciphers,rejectUnauthorized:n.rejectUnauthorized||this.rejectUnauthorized,perMessageDeflate:n.perMessageDeflate||this.perMessageDeflate,extraHeaders:n.extraHeaders||this.extraHeaders,forceNode:n.forceNode||this.forceNode,localAddress:n.localAddress||this.localAddress,requestTimeout:n.requestTimeout||this.requestTimeout,protocols:n.protocols||void 0,isReactNative:this.isReactNative})},Os.prototype.open=function(){var t;if(this.rememberUpgrade&&Os.priorWebsocketSuccess&&-1!==this.transports.indexOf("websocket"))t="websocket";else{if(0===this.transports.length){var e=this;return void setTimeout((function(){e.emit("error","No transports available")}),0)}t=this.transports[0]}this.readyState="opening";try{t=this.createTransport(t)}catch(t){return this.transports.shift(),void this.open()}t.open(),this.setTransport(t)},Os.prototype.setTransport=function(t){Es("setting transport %s",t.name);var e=this;this.transport&&(Es("clearing existing transport %s",this.transport.name),this.transport.removeAllListeners()),this.transport=t,t.on("drain",(function(){e.onDrain()})).on("packet",(function(t){e.onPacket(t)})).on("error",(function(t){e.onError(t)})).on("close",(function(){e.onClose("transport close")}))},Os.prototype.probe=function(t){Es('probing transport "%s"',t);var e=this.createTransport(t,{probe:1}),n=!1,r=this;function o(){if(r.onlyBinaryUpgrades){var o=!this.supportsBinary&&r.transport.supportsBinary;n=n||o}n||(Es('probe transport "%s" opened',t),e.send([{type:"ping",data:"probe"}]),e.once("packet",(function(o){if(!n)if("pong"===o.type&&"probe"===o.data){if(Es('probe transport "%s" pong',t),r.upgrading=!0,r.emit("upgrading",e),!e)return;Os.priorWebsocketSuccess="websocket"===e.name,Es('pausing current transport "%s"',r.transport.name),r.transport.pause((function(){n||"closed"!==r.readyState&&(Es("changing transport and sending upgrade packet"),f(),r.setTransport(e),e.send([{type:"upgrade"}]),r.emit("upgrade",e),e=null,r.upgrading=!1,r.flush())}))}else{Es('probe transport "%s" failed',t);var i=new Error("probe error");i.transport=e.name,r.emit("upgradeError",i)}})))}function i(){n||(n=!0,f(),e.close(),e=null)}function a(n){var o=new Error("probe error: "+n);o.transport=e.name,i(),Es('probe transport "%s" failed because of error: %s',t,n),r.emit("upgradeError",o)}function s(){a("transport closed")}function c(){a("socket closed")}function u(t){e&&t.name!==e.name&&(Es('"%s" works - aborting "%s"',t.name,e.name),i())}function f(){e.removeListener("open",o),e.removeListener("error",a),e.removeListener("close",s),r.removeListener("close",c),r.removeListener("upgrading",u)}Os.priorWebsocketSuccess=!1,e.once("open",o),e.once("error",a),e.once("close",s),this.once("close",c),this.once("upgrading",u),e.open()},Os.prototype.onOpen=function(){if(Es("socket open"),this.readyState="open",Os.priorWebsocketSuccess="websocket"===this.transport.name,this.emit("open"),this.flush(),"open"===this.readyState&&this.upgrade&&this.transport.pause){Es("starting upgrade probes");for(var t=0,e=this.upgrades.length;t<e;t++)this.probe(this.upgrades[t])}},Os.prototype.onPacket=function(t){if("opening"===this.readyState||"open"===this.readyState||"closing"===this.readyState)switch(Es('socket receive: type "%s", data "%s"',t.type,t.data),this.emit("packet",t),this.emit("heartbeat"),t.type){case"open":this.onHandshake(JSON.parse(t.data));break;case"pong":this.setPing(),this.emit("pong");break;case"error":var e=new Error("server error");e.code=t.data,this.onError(e);break;case"message":this.setPing(),this.emit("pong"),this.emit("data",t.data),this.emit("message",t.data)}else Es('packet received with socket readyState "%s"',this.readyState)},Os.prototype.onHandshake=function(t){this.emit("handshake",t),this.id=t.sid,this.transport.query.sid=t.sid,this.upgrades=this.filterUpgrades(t.upgrades),this.pingInterval=t.pingInterval,this.pingTimeout=t.pingTimeout,this.onOpen(),"closed"!==this.readyState&&(this.setPing(),this.removeListener("heartbeat",this.onHeartbeat),this.on("heartbeat",this.onHeartbeat))},Os.prototype.onHeartbeat=function(t){clearTimeout(this.pingTimeoutTimer);var e=this;e.pingTimeoutTimer=setTimeout((function(){"closed"!==e.readyState&&e.onClose("ping timeout")}),t||e.pingInterval+e.pingTimeout)},Os.prototype.setPing=function(){var t=this;clearTimeout(t.pingIntervalTimer),t.pingIntervalTimer=setTimeout((function(){Es("writing ping packet - expecting pong within %sms",t.pingTimeout),t.ping(),t.onHeartbeat(t.pingTimeout)}),t.pingInterval)},Os.prototype.ping=function(){var t=this;this.sendPacket("ping",(function(){t.emit("ping")}))},Os.prototype.onDrain=function(){this.writeBuffer.splice(0,this.prevBufferLen),this.prevBufferLen=0,0===this.writeBuffer.length?this.emit("drain"):this.flush()},Os.prototype.flush=function(){"closed"!==this.readyState&&this.transport.writable&&!this.upgrading&&this.writeBuffer.length&&(Es("flushing %d packets in socket",this.writeBuffer.length),this.prevBufferLen=this.writeBuffer.length,this.transport.send(this.writeBuffer),this.emit("flush"))},Os.prototype.write=Os.prototype.send=function(t,e,n){return this.sendPacket("message",t,e,n),this},Os.prototype.sendPacket=function(t,e,n,r){if("function"==typeof e&&(r=e,e=void 0),"function"==typeof n&&(r=n,n=null),"closing"!==this.readyState&&"closed"!==this.readyState){(n=n||{}).compress=!1!==n.compress;var o={type:t,data:e,options:n};this.emit("packetCreate",o),this.writeBuffer.push(o),r&&this.once("flush",r),this.flush()}},Os.prototype.close=function(){if("opening"===this.readyState||"open"===this.readyState){this.readyState="closing";var t=this;this.writeBuffer.length?this.once("drain",(function(){this.upgrading?r():e()})):this.upgrading?r():e()}function e(){t.onClose("forced close"),Es("socket closing - telling transport to close"),t.transport.close()}function n(){t.removeListener("upgrade",n),t.removeListener("upgradeError",n),e()}function r(){t.once("upgrade",n),t.once("upgradeError",n)}return this},Os.prototype.onError=function(t){Es("socket error %j",t),Os.priorWebsocketSuccess=!1,this.emit("error",t),this.onClose("transport error",t)},Os.prototype.onClose=function(t,e){"opening"!==this.readyState&&"open"!==this.readyState&&"closing"!==this.readyState||(Es('socket close with reason: "%s"',t),clearTimeout(this.pingIntervalTimer),clearTimeout(this.pingTimeoutTimer),this.transport.removeAllListeners("close"),this.transport.close(),this.transport.removeAllListeners(),this.readyState="closed",this.id=null,this.emit("close",t,e),this.writeBuffer=[],this.prevBufferLen=0)},Os.prototype.filterUpgrades=function(t){for(var e=[],n=0,r=t.length;n<r;n++)~ms(this.transports,t[n])&&e.push(t[n]);return e};var Ps=xs,As=ca;Ps.parser_=As;var Ts=function(t){p(n,We);var e=g(n);function n(t,r){var o;i(this,n),o=e.call(this);var a=r.logger,s=r.storage,c=r.router,u=r.messageBroker;return o.pike=t,o.logger=a,o.storage=s,o.router=c,o.defaultRoute="",o.messageBroker=u,o}return s(n,[{key:"routeHook",value:function(t){var e=this,n=this.router,r=this.pike;return Promise.resolve(r.invoke("beforeRoute")).then((function(t){var r;return e.defaultRoute=null==n||null===(r=n.validateProtocol(t)[0])||void 0===r?void 0:r.defaultDomain,n.validateProtocol(t)}))}},{key:"routeStorage",value:function(t){var e=this.storage.local,n=this.router,r=t.deviceInfo.network;return e.query("".concat(pa.LOADBALANCE,"_").concat(r),!0).then((function(t){return n.validateProtocol(t)}))}},{key:"routeLB",value:function(t){var e=this.router,n=this.storage.local,r=t.deviceInfo.network;return e.getEntryPointsFromLB(t).then((function(t){var e=n.query("".concat(pa.LOADBALANCE,"_").concat(r));if(Et(e)){for(var o=function(n){var r=e[n];t.findIndex((function(t){return t&&r&&t.domain===r.domain}))<=-1&&e.splice(n,1)},i=e.length-1;i>=0;i--)o(i);n.update("".concat(pa.LOADBALANCE,"_").concat(r),e,!1,!0)}return t}))}},{key:"routeWhiteList",value:function(t){var e=this.router,n=this.defaultRoute;return Promise.resolve(e.getEntryPointsFromWhiteList(t,n))}},{key:"open",value:function(t,e){var n=this;return new Promise((function(e,r){var i=n.logger,a=t.entryPoint.domain,s=t.options,c=s.timeout,u=o(o(o({},{autoConnect:!0}),s),{forceNew:!0,reconnection:!1}),f=Date.now();t.analytics.startOpenTime=f,t.analytics.openStatus=null;var l=null;try{var h=setTimeout((function(){var t=new Ye("连接超时，超时时间为".concat(c,"ms。"));i.recordApi(a,Date.now()-f,400,t,"pike open socket"),r(t)}),c+100),p=Ps(a,u);t.socket=p,p.on("error",(function(t){i.recordApi(a,Date.now()-f,411,t,"pike open socket"),i.warn("socket error!",t,a),h&&clearTimeout(h),r(t)})),p.on("close",(function(t,e){i.warn("socket close!",t,e,a),h&&clearTimeout(h),r(e instanceof Error?e:new Error(t))})),p.on("handshake",(function(t){l=t})),p.on("open",(function(){h&&clearTimeout(h),p.off("close"),p.off("error"),e(p,l)}))}catch(t){i.error("打开连接失败，失败原因: ".concat(t.message),t),id&&clearTimeout(id),r(t)}}))}},{key:"login",value:function(t){var e=this,n=this.storage,r=n.local,o=n.session,i=t.bizId,a=t.env,s=t.deviceInfo,c=t.retriesOfLogin,u=t.options,f=t.socket,l=u.ackTimeout,h=r.query("".concat(pa.DEVICEID)),p=o.query("".concat(pa.SESSIONID)),d=o.query("".concat(pa.ROUTE));return t.analytics.startLoginTime=Date.now(),t.analytics.loginStatus=null,t.analytics.times=c,new Promise((function(t,n){var r=setTimeout((function(){n(new He)}),l+100);e.messageBroker.login({bizId:i,env:a,deviceId:h,deviceInfo:s,sessionId:p,route:d,options:u},f).then((function(e){t(e)})).catch((function(t){n(t)})).finally((function(){r&&clearTimeout(r)}))}))}},{key:"restart",value:function(){var t=this.logger;return this.reloadRouter(),this.pike.restart(),t.warn("收到服务端重启信令，已完成重启操作！"),Promise.resolve()}},{key:"close",value:function(){var t=this.logger;return this.pike.stop(),t.warn("收到服务端关闭信令，已完成关闭操作！"),Promise.resolve()}},{key:"reloadRouter",value:function(){var t=this.storage.local,e=pa.NETWORKS,n=pa.LOADBALANCE,r=["unknown"].concat(e),o=[];return r.forEach((function(t){o.push("".concat(n,"_").concat(t))})),t.clear(o),Promise.resolve()}},{key:"uploadLogs",value:function(){return console.log("uploadLogs"),Promise.resolve()}},{key:"clock",value:function(t){return console.log("clock"),Promise.resolve()}},{key:"updateRoute",value:function(t){this.storage.session.update("".concat(pa.ROUTE),t,!1,!1)}}]),n}(),Cs=jt.getInstance(),Rs=function(){function t(e,r){i(this,t),n(this,"hooks",null),n(this,"actions",null),n(this,"commandMap",new Map),n(this,"patrolTimer",null),n(this,"route",null);var o=e.bizId,a=e.env,s=e.deviceInfo,c=r.logger,u=r.senderStub,f=r.receiverStub;this.bizId=o,this.env=a,this.deviceInfo=s,this.logger=c,this.sender=u,this.receiver=f,this.receiver&&this.receiver.addListener(this)}return s(t,[{key:"receive",value:function(t){if(t){var e=null,n=null;switch(t.type){case ua.CMD.RELOAD:this.actions.execute("reloadRouter");break;case ua.CMD.CLOSE:this.actions.execute("close");break;case ua.CMD.RECONNECT:this.actions.execute("restart");break;case ua.CMD.LOG:this.actions.execute("uploadLogs");break;case ua.CMD.CLOCK:this.actions.execute("clock");break;case ua.CMD.DOWNSTREAM:try{switch(n=t.data.command,e=t.data.data,n){case ua.APP.LOGIN_ACK:case ua.APP.AUTH_ACK:this.onLogin(e)}}catch(t){}case ua.CMD.LOG_ACK:case ua.CMD.CLOCK_ACK:case ua.CMD.UPSTREAM:}}return t}},{key:"onLogin",value:function(t){var e=this.commandMap;if(e.has(ua.APP.LOGIN)){var n=e.get(ua.APP.LOGIN),r=n.resolve,o=n.reject;0===t.status?r(t):o(new Xe("登录鉴权被拒绝。",null,null,t)),e.delete(ua.APP.LOGIN)}}},{key:"login",value:function(t,e){var n=this;return new Promise((function(r,o){var i=n.sender,a=n.commandMap,s=n.route,c=pa.SDK_VERSION,u=pa.checkType,f=t.bizId,l=t.deviceId,h=t.deviceInfo,p=void 0===h?{}:h,d=t.sessionId,y=t.route,v=t.options,g=void 0===v?{}:v,m=p.system,k=p.platformType,w=p.networkType,b=g.extra,S=void 0===b?{}:b,E=g.swimlane,x=void 0===E?"":E,O=g.alias,P=void 0===O?"":O,A=g.stableToken,T=g.tags,C=g.room,R=e.headers,_=e.extraHeaders,I=Date.now(),N=ua.APP.LOGIN;a.set(ua.APP.LOGIN,{resolve:r,reject:o});var L={bizId:f,businessId:f,random:I,stableToken:A,tags:T,appName:m,platform:k,network:w,deviceId:l,extra:S,swimlane:_&&_.swimlane||g.extraHeaders&&g.extraHeaders.swimlane||R&&R.swimlane||g.headers&&g.headers.swimlane||x,alias:P,sessionId:d,signature:Cs.generate(I,f,m,u,l,d,A,T,P,C,s),checkType:u,room:C,rt:s||y,sdkVersion:c};i.send(n.pack({command:N,data:L}),{socket:e,isAck:function(t){return!1}})}))}},{key:"pack",value:function(t,e){var n=e||{},r=n.v,o=void 0===r?1:r,i=n.c;return{v:o,c:void 0===i?ua.CMD.UPSTREAM:i,d:t}}},{key:"close",value:function(){this.commandMap.clear()}},{key:"updateRoute",value:function(t){t&&t!==this.route&&(this.route=t,this.sender.extra.rt=t,this.actions.execute("updateRoute",t))}}]),t}(),_s=[function(){function t(){i(this,t)}return s(t,[{key:"createComponents",value:function(t,e){return{messageBroker:new Rs(t,e)}}},{key:"createHooks",value:function(t,e){return new La(t,e)}},{key:"createActions",value:function(t,e){return new Ts(t,e)}}],[{key:"install",value:function(t){}}]),t}()],Is=function(t){p(r,Dt);var e=g(r);function r(t,o){var a;if(i(this,r),n(c(a=e.call(this)),"data",{version:pa.SDK_VERSION,lock:!0}),!t)throw new da("BizId must be not null.");return a.bizId=t,a.initialize(o),a}return s(r,[{key:"getDefaultTransports",value:function(){return["websocket"]}},{key:"initialize",value:function(t){var e=this;this.createContext(t);var n=this.createComponents(),r=w(_s.reduce((function(t,r){var o=new r,i=o.createHooks(e,n),a=o.createActions(e,n),s=o.createComponents(e,n);return Object.keys(s).forEach((function(t){var e=s[t];e.hooks=i,e.actions=a,i[t]=e,a[t]=e})),t[0].add(i),t[1].add(a),t}),[new Ra,new Ra]),2),o=r[0],i=r[1],a=n.logger,s=n.storage,c=n.router,u=n.visibility,f=w(this.createMachine(o,i,n),3)[2];this.hooks=o,this.actions=i,this.logger=a,this.storage=s,this.router=c,this.service=f,this.visibility=u,this.handlers={},this.options.autoConnect&&Promise.resolve().then((function(){e.start()}))}},{key:"createContext",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=this.bizId;this.options=o(o(o(o(o(o({},ha),t),la),{extraHeaders:t.headers,query:o(o({},t.query),{},{bizId:e})}),{transports:this.getDefaultTransports()}),Yo.isNode()?{forceNode:!0}:{});var n=Yo.getDeviceInfoSync();this.deviceInfo=n;var r=this.options.env||n.env;"develop"!==r&&"development"!==r||(r="dev"),"prod"!==r&&"production"!==r||(r="product"),"staging"===r&&(r="stage"),this.env=~pa.VALID_ENVS.indexOf(r)?r:pa.ENV}},{key:"createMachine",value:function(t,e,n){var r=n.logger,o=n.storage,i=this.bizId,a=this.env,s=this.deviceInfo,c=this.options;return Xr({options:c,bizId:i,env:a,deviceInfo:s},{logger:r,storage:o,hooks:t,actions:e,autoStart:!1})}},{key:"createComponents",value:function(){var t=this.createLogger(),e=this.createStorage(),n=this.createRouter(),r=this.createVisibility(),o=new wa;return{logger:t,storage:e,router:n,visibility:r,senderStub:new Ea,receiverStub:o}}},{key:"createLogger",value:function(){var t=this.options,e=this.bizId,n=this.env,r=this.version,i=t.loglevel,a=void 0===i?Qo.ERROR:i;return li.set(a,o(o({},t),{},{bizId:e,env:n,version:r})),li.getLogger()}},{key:"createStorage",value:function(){var t=this.bizId,e=this.env,n={local:null,session:null};return xa()?n.local=new Oa(t,e):n.local=new St(t,e),Pa()?n.session=new Aa(t,e):n.session=new St(t,e),n}},{key:"createRouter",value:function(){var t=this.bizId,e=this.env;return new ma(t,e)}},{key:"createVisibility",value:function(){return null}},{key:"isRunning",value:function(){return this.service.isRunning()}},{key:"isReady",value:function(){return!this.data.lock}},{key:"start",value:function(){this.isRunning()?this.logger.info("pike state machine has been already in progress."):(this.visibility&&this.visibility.start(),this.service.start())}},{key:"open",value:function(){this.start()}},{key:"stop",value:function(){this.isRunning()&&(this.service.send(Fe),this.service.stop()),this.visibility&&this.visibility.stop()}},{key:"close",value:function(){this.stop()}},{key:"restart",value:function(){this.stop(),this.start()}},{key:"destroy",value:function(){this.stop(),this.off()}},{key:"onStart",value:function(t){this.on("start",t)}},{key:"beforeRoute",value:function(t){this.on("beforeRoute",t)}},{key:"onRoute",value:function(t){this.on("route",t)}},{key:"onRouteFail",value:function(t){this.on("routeFail",t)}},{key:"beforeOpen",value:function(t){this.on("beforeOpen",t)}},{key:"onOpen",value:function(t){this.on("open",t)}},{key:"onOpenFail",value:function(t){this.on("openFail",t)}},{key:"beforeLogin",value:function(t){this.on("beforeLogin",t)}},{key:"onLogin",value:function(t){this.on("login",t)}},{key:"onLoginFail",value:function(t){this.on("loginFail",t)}},{key:"onConnect",value:function(t){this.on("connect",t)}},{key:"onConnectFail",value:function(t){this.on("connectFail",t)}},{key:"onReady",value:function(t){this.on("ready",t)}},{key:"onReadyExit",value:function(t){this.on("readyExit",t)}},{key:"onRestart",value:function(t){this.on("restart",t)}},{key:"onDisconnect",value:function(t){this.on("disconnect",t)}},{key:"onReconnect",value:function(t){this.on("reconnect",t)}},{key:"onExit",value:function(t){this.on("exit",t)}},{key:"onRevoke",value:function(t){this.on("revoke",t)}},{key:"onClose",value:function(t){this.on("close",t)}},{key:"onMessage",value:function(t){this.on("message",t)}},{key:"onAckSended",value:function(t){this.on("ackSended",t)}},{key:"version",get:function(){return this.data.version}},{key:"lock",get:function(){return this.data.lock},set:function(t){this.data.lock=t}},{key:"invoke",value:function(t){for(var e=this._callbacks,n=arguments.length,r=new Array(n>1?n-1:0),o=1;o<n;o++)r[o-1]=arguments[o];return Ns.apply(void 0,[e,t].concat(r))}}],[{key:"use",value:function(t){yt(t)||_s.indexOf(t)>-1||!N(t.install)||(t.install(this),_s.push(t))}}]),r}();function Ns(t,e){if(!t||!t["$"+e])return null;for(var n=arguments.length,r=new Array(n>2?n-2:0),o=2;o<n;o++)r[o-2]=arguments[o];return Ca.apply(void 0,[t["$"+e]].concat(r))}var Ls=function(t){p(r,zt(Error));var e=g(r);function r(t){var o;i(this,r);for(var a=arguments.length,s=new Array(a>1?a-1:0),u=1;u<a;u++)s[u-1]=arguments[u];return n(c(o=e.call.apply(e,[this,t].concat(s))),"code",501),n(c(o),"message","此 message id 已使用。"),t&&(o.message=t),o}return s(r)}(),Ms=function(t){p(r,zt(Error));var e=g(r);function r(t){var o;i(this,r);for(var a=arguments.length,s=new Array(a>1?a-1:0),u=1;u<a;u++)s[u-1]=arguments[u];return n(c(o=e.call.apply(e,[this,t].concat(s))),"code",515),n(c(o),"message","此消息之前已接收过。"),t&&(o.message=t),o}return s(r)}(),js=function(t){p(r,zt(Error));var e=g(r);function r(t){var o;i(this,r);for(var a=arguments.length,s=new Array(a>1?a-1:0),u=1;u<a;u++)s[u-1]=arguments[u];return n(c(o=e.call.apply(e,[this,t].concat(s))),"code",415),n(c(o),"message","此消息之前已发送过。"),t&&(o.message=t),o}return s(r)}(),Ds=function(t){p(r,zt(Error));var e=g(r);function r(t){var o;i(this,r);for(var a=arguments.length,s=new Array(a>1?a-1:0),u=1;u<a;u++)s[u-1]=arguments[u];return n(c(o=e.call.apply(e,[this,t].concat(s))),"code",30),n(c(o),"message",""),t&&(o.message=t),o}return s(r)}(),Bs=function(t){p(r,zt(Error));var e=g(r);function r(t){var o;i(this,r);for(var a=arguments.length,s=new Array(a>1?a-1:0),u=1;u<a;u++)s[u-1]=arguments[u];return n(c(o=e.call.apply(e,[this,t].concat(s))),"code",502),n(c(o),"message","写冲突，请等待上一次绑定结束后再次进行绑定。"),t&&(o.message=t),o}return s(r)}(),qs={},Us=function(t){p(r,Is);var e=g(r);function r(){var t;i(this,r);for(var o=arguments.length,a=new Array(o),s=0;s<o;s++)a[s]=arguments[s];return n(c(t=e.call.apply(e,[this].concat(a))),"bufferedAmount",0),t}return s(r,[{key:"createContext",value:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};l(u(r.prototype),"createContext",this).call(this,t),this.options=o(o({},qs),this.options)}},{key:"send",value:function(t,e,n){return this.actions.execute("send",t).then((function(t){return N(e)&&e(t),t})).catch((function(t){throw N(n)&&n(t),t}))}},{key:"sendMessage",value:function(t,e,n){return this.send(t,e,n)}},{key:"alias",value:function(t,e,n){return this.actions.execute("alias",t).then((function(t){return N(e)&&e(t),t})).catch((function(t){throw N(n)&&n(t),t}))}},{key:"addAlias",value:function(t,e,n){return this.alias(t,e,n)}},{key:"bindTag",value:function(t,e,n){if(!G(t))throw new da;return this.subscribe(t,e,n)}},{key:"unbindTag",value:function(t,e,n){if(!G(t))throw new da;return this.unsubscribe(t,e,n)}},{key:"bindTags",value:function(t,e,n){if(!Et(t))throw new da;return this.subscribe(t,e,n)}},{key:"unbindTags",value:function(t,e,n){if(!Et(t))throw new da;return this.unsubscribe(t,e,n)}},{key:"subscribe",value:function(t,e,n){return this.actions.execute("subscribe",t).then((function(t){return N(e)&&e(t),t})).catch((function(t){throw N(n)&&n(t),t}))}},{key:"unsubscribe",value:function(t,e,n){return this.actions.execute("unsubscribe",t).then((function(t){return N(e)&&e(t),t})).catch((function(t){throw N(n)&&n(t),t}))}},{key:"flush",value:function(){this.actions.execute("flush")}},{key:"clear",value:function(){this.actions.execute("clear")}}]),r}(),zs=["message","messageId","token"],Fs=function(t){p(n,Ke);var e=g(n);function n(t,r){var o;i(this,n),o=e.call(this),r.logger;var a=r.storage,s=r.router,c=r.messageBroker;return o.pike=t,o.storage=a,o.router=s,o.messageBroker=c,o}return s(n,[{key:"onLoginSucc",value:function(t,e){var n=e.data,r=Ia(n,t);return this.messageBroker.setContext(r),r}},{key:"onReady",value:function(t,e){var n=this.pike,r=this.messageBroker;return t.options.alwaysClearBeforeReady&&N(n.clear)&&n.clear(),r.unlock(),t}},{key:"onReadyExit",value:function(t,e){return this.pike,this.messageBroker.lock(),t}},{key:"onAckSended",value:function(t){var e=this.pike;if(t.receiveTime){var n=t.startSendTime,r=t.receiveTime,o=t.messageId,i=n-r;e.invoke("ackSended",i,o)}return t}},{key:"onMessage",value:function(t){var e=this.pike,n=t.message,r=t.messageId,o=t.token;return Ft(t,zs),e.invoke("message",n,{messageId:r,token:o})}}]),n}(),Vs=function(){function t(){i(this,t)}return s(t,null,[{key:"isAck",value:function(e){t.CMD;var n=t.APP;return e===n.SEND_ACK||e===n.RECEIVE_ACK||e===n.TAG_ACK||e===n.ALIAS_ACK}}]),t}();n(Vs,"CMD",{UPSTREAM:1,DOWNSTREAM:2}),n(Vs,"APP",{SEND:5,SEND_ACK:6,RECEIVE:7,RECEIVE_ACK:8,TAG:9,TAG_ACK:10,ALIAS:11,ALIAS_ACK:12});var Js=function(t){p(n,We);var e=g(n);function n(t,r){var o;i(this,n),o=e.call(this),r.logger;var a=r.storage,s=r.router,c=r.messageBroker;return o.pike=t,o.storage=a,o.router=s,o.messageBroker=c,o}return s(n,[{key:"send",value:function(t){return this.messageBroker.send(t)}},{key:"alias",value:function(t){var e=this;return this.messageBroker.send({alias:t||""},{command:Vs.APP.ALIAS}).then((function(t){return e.service.send({type:qe,data:{options:{alias:t.alias}}}),t}))}},{key:"subscribe",value:function(t){var e=this,n=t;if(yt(n))return Promise.reject(new Error("待绑定的标签不能为空！"));if(G(n)&&(n=[n]),!Et(n))throw new da;return this.messageBroker.send({eventType:1,tags:n},{command:Vs.APP.TAG}).then((function(t){return e.service.send({type:qe,data:{options:{tags:t.tags}}}),t}))}},{key:"unsubscribe",value:function(t){var e=this,n=t;if(yt(n))return Promise.reject(new Error("待解除绑定的标签不能为空！"));if(G(n)&&(n=[n]),!Et(n))throw new da;return this.messageBroker.send({eventType:2,tags:n},{command:Vs.APP.TAG}).then((function(t){return e.service.send({type:qe,data:{options:{tags:t.tags}}}),t}))}},{key:"flush",value:function(){this.messageBroker.flush()}},{key:"clear",value:function(){this.messageBroker.clear()}}]),n}(),Gs={MAX_SIZE_OF_MESSAGE_QUEUE:1e3,LINKLIST_WIN_SIZE:Number.MAX_VALUE},Ws=function(){function t(e){var r=this,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};i(this,t),n(this,"logger",li.getLogger()),n(this,"data",{lock:!0,options:{},extra:{}}),n(this,"buffer",null),n(this,"records",[]),this.senderStub=e,this.options=o;var a=o.winSize,s=void 0===a?Gs.LINKLIST_WIN_SIZE:a;this.buffer=new vt(Math.abs(s),this.logger),this.buffer.addListener((function(){r.nextTick()}))}return s(t,[{key:"bufferSizeChanges",value:function(t){var e=this;N(t)&&this.buffer.addChangeListeners((function(){var n=e.buffer;t(n.size())}))}},{key:"isBlock",value:function(){var t=this.buffer,e=this.lock;return e||t.isBlock.apply(t,arguments)}},{key:"lineUp",value:function(t){var e=t.d,n=e.command,r=e.data,i=r.messageId,a=r.m,s=r.analytics;t.analytics=o(o({},s),{},{startLineUpTime:Date.now(),command:n,times:0,messageId:a||i}),this.buffer.append(t)}},{key:"next",value:function(){if(!this.isBlock()){var t=this.buffer.getNext();if(t){if("sending"===t.status||"sended"===t.status)return;this.send(t)}}}},{key:"nextTick",value:function(){var t=this;Promise.resolve().then((function(){t.next()}))}},{key:"flush",value:function(){this.buffer.reset(),this.buffer.forEach((function(t){delete t.status,delete t.encodedPackets})),this.next()}},{key:"clear",value:function(){this.buffer.clear()}},{key:"send",value:function(t){var e=this;return this.senderStub.send(t,{isAck:function(t){var e=t.d.command;return Vs.isAck(e)},isBlock:this.isBlock.bind(this)}).then((function(t){})).catch((function(t){})).finally((function(){e.sended(t)}))}},{key:"sended",value:function(t){var e=t.d,n=e.command,r=e.data,o=r.messageId,i=r.m;if(n===Vs.APP.SEND||n===Vs.APP.ALIAS||n===Vs.APP.TAG)this.buffer.isNextCursor(t)&&this.buffer.forward();else{var a=this.find(i||o);a&&(this.buffer.deleteNode(a),delete a.encodedPackets)}}},{key:"onAck",value:function(t){var e=this;return new Promise((function(n,r){var o=e.find(t);if(o){var i=e.buffer;i.head,i.deleteNode(o);var a=o.analytics;a&&(a.endSendTime=Date.now())}else e.logger.warn("收到无效的ACK, messageId: ".concat(t));n(o)}))}},{key:"onCmdAck",value:function(t){var e=this;return new Promise((function(n,r){var o=e.buffer.deleteNodeBy((function(e){return e.d.command===t}));o||e.logger.warn("收到无效的ACK, command: ".concat(t)),n(o)}))}},{key:"find",value:function(t){return this.buffer.find((function(e){var n=e.d.data,r=n.messageId,o=n.m;return!yt(o)&&o===t||!yt(r)&&r===t}))}},{key:"patrol",value:function(){var t=this;return new Promise((function(e,n){var r=t.lock,o=t.buffer,i=t.records,a=t.options,s=o.head,c=a.maxRetriesOfMessage,u=void 0===c?4:c;if(r&&s)e([]);else{var f=o.getBehindNodes(),l=[];t.intersection(f,i).forEach((function(e){var n=e.analytics,r=n.messageId;n.command;var o=n.times,i=e.d.data.token,a=e.status;o>=u?l.push({token:i,messageId:r,status:-2}):o>0&&"sending"!==a&&t.send(e)})),l.length>0?e(l):e([]),t.records=f}}))}},{key:"intersection",value:function(t,e){var n=[];return t.filter((function(t){return!yt(t)})).forEach((function(t){var r=t.d,o=r.command,i=r.data,a=i.messageId,s=i.m;if(!Vs.isAck(o)){var c=e.filter((function(t){return!yt(t)})).find((function(e){var n=e.d.data,r=n.messageId,o=n.m;return!yt(e)&&e===t||!yt(r)&&r===a||!yt(o)&&o===s}));c&&n.push(c)}})),n}},{key:"lock",get:function(){return this.data.lock},set:function(t){this.data.lock=t}},{key:"options",get:function(){return this.data.options},set:function(t){this.data.options=t}}]),t}();jt.getInstance();var Ks=Nt.getInstance(),Hs=function(){function t(e,r){i(this,t),n(this,"hooks",null),n(this,"actions",null),n(this,"senderMap",new Map),n(this,"commandMap",new Map),n(this,"receiverMap",new pt(!1,1e3)),n(this,"patrolTimer",null),n(this,"route",null);var o=e.bizId,a=e.env,s=e.deviceInfo,c=e.options,u=(c=void 0===c?{}:c).ackTimeout,f=c.maxRetriesOfMessage,l=r.logger,h=r.senderStub,p=r.receiverStub;this.bizId=o,this.env=a,this.deviceInfo=s;this.context={options:{ackTimeout:u||3e3,maxRetriesOfMessage:f||4}},this.logger=l,this.sender=new Ws(h,this.context.options),this.receiver=p,this.receiver&&this.receiver.addListener(this),this.sender.bufferSizeChanges((function(t){e.bufferedAmount=t}))}return s(t,[{key:"receive",value:function(t){if(t){var e=t.type;this.receiverMap,this.commandMap;var n=null,r=null,o=null;if(e===Vs.CMD.DOWNSTREAM)try{switch(r=t.data.command,n=t.data.data,o=t.analytics,r){case Vs.APP.SEND_ACK:this.onAck(n,Ks.getShorthand(n.m||n.messageId));break;case Vs.APP.RECEIVE:n.analytics=o,this.onMessage(n);break;case Vs.APP.TAG_ACK:this.onTag(n);break;case Vs.APP.ALIAS_ACK:this.onAlias(n)}}catch(t){}}return t}},{key:"onMessage",value:function(t){try{var e=t.m||t.messageId,n=t.analytics,r=this.receiverMap;if(this.logger,!e)throw new ka("接收的消息不符合协议");if(r.has(e)){var o=this.sender.find(e);throw o?o.d.data.status=1:this.ack({messageId:e,status:1,analytics:n}),new Ms}r.set(e,1),this.hooks.execute("onMessage",t),this.ack({messageId:e,status:0,analytics:n})}catch(e){if(e instanceof Ms)return logger.warn("此消息之前已接收过。",t);logger.error(e,t)}}},{key:"onTag",value:function(t){return this.onCmdAck(Vs.APP.TAG,t)}},{key:"onAlias",value:function(t){return this.onCmdAck(Vs.APP.ALIAS,t)}},{key:"onCmdAck",value:function(t,e){var n=this.commandMap;return this.sender.onCmdAck(t).finally((function(){if(n.has(t)){var r=n.get(t),o=r.resolve,i=r.reject,a=r.timer;if(a&&clearTimeout(a),n.delete(t),e instanceof Error)i(e);else{var s=e.status,c=e.s;yt(c)?1===s?o(e):i(e):0===c?o(e):i(e)}}}))}},{key:"onAck",value:function(t,e){var n=this.senderMap,r=this.sender,o=this.logger,i=this.bizId,a=this.deviceInfo;e||(e=t.m||t.messageId);var s=yt(t.status)?t.s:t.status,c=t.cc||0,u=t.token||"",f=t.rt;return this.updateRoute(f),r.onAck(e).then((function(t){if(t){var e=t.analytics,n=e.startLineUpTime,r=e.startSendTime,u=e.endSendTime,f=e.command,l=e.times,h=-2===s?516:-1===s?501:0===s?200:201;f===Vs.APP.SEND&&Xs(o,[200===h?Math.max(0,u-r-c):0,200===h?Math.max(0,u-n-c):0],{bizId:i,deviceInfo:a,status:h,times:l})}})).finally((function(){if(n.has(e)){var r=n.get(e),o=r.resolve,i=r.reject;if(0===s)o(t);else{var a=Ks.getGlobal(e,u);i(-2===s?new $e("消息【".concat(a,"】发送失败，Token【").concat(u,"】，失败原因: 发送次数超出预设的阈值仍未发送成功！")):-1===s?new Ye("消息【".concat(a,"】发送失败，Token【").concat(u,"】，失败原因: 发送超时！")):new js("消息【".concat(a,"】之前已发送成功！")))}n.delete(e)}}))}},{key:"send",value:function(t){var e=this,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};return new Promise((function(r,o){yt(t)&&o(new Error("待发送的消息体不能为空！"));var i=w(e.inspect(t,n),2),a=i[0],s=i[1],c=e.sender,u=e.senderMap,f=e.commandMap,l=n.command;if(l&&l!==Vs.APP.SEND){if(l===Vs.APP.ALIAS||l===Vs.APP.TAG){if(f.has(l))throw new Bs;f.set(l,{resolve:r,reject:o,timer:setTimeout((function(){e.onCmdAck(l,new Ye)}),3e3)}),c.lineUp(e.pack(s,n))}}else{if(u.has(a))throw new Ls;u.set(a,{resolve:r,reject:o}),c.lineUp(e.pack(s,n))}}))}},{key:"ack",value:function(t){var e=this,n=this.hooks;Bt.once("ackSended",(function(t){e.logger.debug("onAckSended",t),n.execute("onAckSended",t)}));var r=this.sender,o=w(this.inspect(t,{command:Vs.APP.RECEIVE_ACK}),2);o[0];var i=o[1];r.lineUp(this.pack(i))}},{key:"inspect",value:function(t,e){if(yt(t))throw new da("消息为空");var n=(e||{}).command,r=void 0===n?Vs.APP.SEND:n,o=t.messageId;return r===Vs.APP.ALIAS||r===Vs.APP.ALIAS_ACK||r===Vs.APP.TAG||r===Vs.APP.TAG_ACK?o=r:$(t)&&o||(t={message:t,messageId:o=Ks.generate()}),[o,t={command:r,data:t}]}},{key:"pack",value:function(t,e){var n=e||{},r=n.v,o=void 0===r?1:r,i=n.c;return{v:o,c:void 0===i?Vs.CMD.UPSTREAM:i,d:t}}},{key:"patrol",value:function(){var t=this;this.sender.patrol().then((function(e){e.forEach((function(e){t.onAck(e)}))}))}},{key:"lock",value:function(){var t=this.sender,e=this.patrolTimer;e&&(clearInterval(e),this.patrolTimer=null),t.lock=!0,delete t.senderStub.extra.token}},{key:"unlock",value:function(){var t=this,e=this.sender,n=this.patrolTimer,r=this.context.options.ackTimeout;n&&clearInterval(n),e.lock=!1,e.flush(),this.patrolTimer=setInterval((function(){t.patrol()}),r||3e3)}},{key:"close",value:function(){var t=this.sender,e=this.senderMap,n=this.commandMap,r=this.logger,o=this.bizId,i=this.deviceInfo;t.buffer.forEach((function(t){var a=t.analytics,s=a.messageId,c=a.command,u=a.times,f=t.d.data,l=f.messageId,h=f.m,p=f.token,d=l||h||s,y=0===u?501:502;if(c===Vs.APP.SEND){if(Xs(r,[0,0],{bizId:o,deviceInfo:i,status:y,times:u}),e.has(d)){var v=Ks.getGlobal(d,p),g=e.get(d);g.resolve,(0,g.reject)(new Ds("消息【".concat(v,"】发送失败，失败原因: Pike 已关闭。"))),e.delete(d)}}else if((c===Vs.APP.TAG||c===Vs.APP.ALIAS)&&n.has(c)){var m=n.get(c);m.resolve,(0,m.reject)(new Ds("信令【".concat(c,"】发送失败，失败原因: Pike 已关闭。"))),n.delete(c)}})),this.clear()}},{key:"setContext",value:function(t){this.context=t;var e=t.options,n=e.winSize;this.sender.options=e,this.sender.buffer.winSize=Math.abs(n||Gs.LINKLIST_WIN_SIZE)}},{key:"updateRoute",value:function(t){t&&t!==this.route&&(this.route=t,this.sender.senderStub.extra.rt=t,this.actions.execute("updateRoute",t))}},{key:"flush",value:function(){this.sender.flush()}},{key:"clear",value:function(){var t=this.sender,e=this.senderMap,n=this.commandMap;t.clear(),e.clear(),n.clear()}},{key:"bufferedAmount",get:function(){return this.sender.buffer.size()}}]),t}();function Xs(t,e,n){var r=n.status,o=n.bizId,i=n.deviceInfo,a=i.network,s=i.networkType,c=i.platform,u=i.platformType,f=i.system,l=i.brand,h=n.times,p={status:r,bizId:o,network:a||s,platform:c||u,times:h<=4?h:"5+",system:f,brand:l};t.recordMetric("Pike_Message_V2",e[0],p),t.recordMetric("Pike_Message_E2E_V2",e[1],p)}var Ys=function(){function t(){i(this,t)}return s(t,[{key:"createComponents",value:function(t,e){return{messageBroker:new Hs(t,e)}}},{key:"createHooks",value:function(t,e){return new Fs(t,e)}},{key:"createActions",value:function(t,e){return new Js(t,e)}}],[{key:"install",value:function(t){}}]),t}();Us.use(Ys),module.exports=Us; 
 			}); 
		define("packages/dish/utils/ajax.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("./api"),o=require("./lx.js"),n=o.lx_dish_list,s=o.lx_dish_detail,r=require("./constant.js"),c=r.DISH_USER_EVENT,d=r.USER_TYPE,h=require("./utils"),u=h.reportLog,p=h.showToast,l=h.getCX,m=h.upDishListStatus,I=h.updishesAndMembers,f=h.goToHome,g=h.enureLogin,D=h.refreshPage,v=h.apiLog,E=h.apiError,S=h.showNum,C=h.timeline,M=h.gotoMenuPage,T=require("../utils/pike.js"),_=getApp().getConfig(),w=getApp().bridge.request,P=function(e){var t=getApp().userData,o=t.dpCityId,n=t.dpLocCityId,s=e.data,r=s.start,c=s.shopId,d=s.shopUuid,h=s.categoryid,p=e.userLng,l=e.userLat,I={dishcategoryid:h||-1,shopid:c,shopuuid:d,from:8,lat:l,lng:p,cityid:o||1,locatecityid:n||1,limit:20,start:r,showStatus:0},f=_.MAPI_DOMAIN+a.GET_DISH_LIST;return new Promise((function(t,a){w({url:f,data:I,method:"get"}).then((function(a){if(a&&200===a.statusCode){var o=a.data;if(o){var n=o.dishCategoryList,s=o.dishCount,c=o.recommendTagList,d=o.popularityDishPromt,p=o.skaShop;c&&c.forEach((function(e){e.recommendCountText=S(e.recommendCount),e.dishCollectCountText=S(e.dishCollectCount)}));var l=m(c,e.data.dishes),f=[].concat(i(e.data.listView.list),i(l))||[],g=n&&n.filter((function(e){return e.dishCategoryId===h})),D=g&&g.length?g[0].dishCount:0,v={list:f,showLoading:f.length<D,isEnd:f.length>=D,firstLoading:!1};e.setData({dishCategoryList:n||[],dishCount:s,listView:v,popularityDishPromt:d,start:r+20,skaShop:p})}else 0===r?e.setData({listView:{listError:{iconType:3},isEnd:!0}}):e.setData({"listView.tryAgain":!0,"listView.showLoading":!1}),u("[DISH_LIST]获取推荐菜列表返回空".concat(JSON.stringify(I)));t(a&&a.data)}else e.setData({listView:{listError:{iconType:2},list:[],isEnd:!0}})})).catch((function(t){var i="[DISH_LIST]获取推荐菜列表返回结果catch: ".concat(JSON.stringify(t));u(i),r>0?e.setData({"listView.showLoading":!1,"listView.tryAgain":!0,"listView.isEnd":!0}):e.setData({listView:{listError:{iconType:1},list:[],isEnd:!0}}),a(new Error(t))}))}))},y=function(e,t){var i=getApp().userData,o=i.dpCityId,n=i.dpLocCityId,r=e.data,c=r.shopId,d=r.shopUuid,h=r.dishid,p={shopid:c,shopuuid:d,cityid:o||1,locatecityid:n||1,dishname:r.dishname},l=_.MAPI_DOMAIN+a.GET_DISH_DETAIL;return new Promise((function(t,i){w({url:l,data:p,method:"get"}).then((function(i){var a=i&&i.data;if(a&&a.dishId){var o=a.dishId,n=a.dishPicList,r=a.name,c=a.picCount,d=a.price,u=a.reviewInfo,p=a.shopId,l=a.shopName,m=a.shopUuid,I=a.showPrice,f=a.dishCollectStatus,g=a.recommend,D=a.spicyInfos,v=a.userLastSpicyLevel,E=a.rank,S=a.recommendCount,C=a.dishTags,M=a.skaDishFlag,T=a.bigDefaultPicUrl,_=a.dishPicTags,w=a.localdishTag,P=a.overseasCnPrice,y=a.overseasForeignPrice,A=a.overseaMainName,N=a.overseasCnName,O=a.overseasForeignName,L=[],U=!1;n&&n.length?L=n.slice(0,Math.min(5,n.length)).map((function(e){return e.bigUrl})):T&&(L=[T],U=!0),D&&D.length&&D.forEach((function(e){e.fixedSpicyLevel&&(e.fixedSpicyLevel.iconList=Array.from({length:e.fixedSpicyLevel.code||0},(function(e,t){return t+"-icon-spicy"})))}));var b={dishId:o,picList:L,name:r,picCount:c,price:d,reviewInfo:u,shopId:p,shopName:l,shopUuid:m,showPrice:I,dishCollectStatus:f,recommend:g,spicyInfos:D,userLastSpicyLevel:v,rank:E,recommendCount:S,dishTags:C,skaDishFlag:M,dishPicTags:_,localdishTag:w,isDefaultImg:U,overseasCnPrice:P,overseasForeignPrice:y,overseaMainName:A,overseasCnName:N,overseasForeignName:O};s.headMaxImgFirstMV(),s.dishBaseInfoFlavorMV(p,h),s.dishBottomBarMV(),s.dishBottomBarCollectMV(p,h),e.setData({dishDetailInfo:b}),t(i&&i.data)}else e.setData({isError:!0,exceptionDetail:{iconType:"3",description:"哎呀，页面加载失败了"}})})).catch((function(e){var t="[DISH_DETAIL]获取推荐菜详情返回结果catch: ".concat(JSON.stringify(e));u(t),i(new Error(e))}))}))},A=function(e){var t=e.data,i=t.shopId,o=t.shopUuid,n={mealmeetupid:t.mealMeetupId,shopid:i,shopuuid:o},s=_.MAPI_DOMAIN+a.POST_JOIN_MEETUP,r="[DISH_POST_JOIN_MEETUP]加入选菜局";return new Promise((function(t,i){w({url:s,data:n,method:"post"}).then((function(i){console.log("加入菜局================>",JSON.stringify(i.data||{}));var a=i&&i.data;if(a)if(200===a.code){var o=a.mealMeetupId;e.setData({mealMeetupId:o,intentionType:0}),N(e,!1,!0)}else 2005===a.code&&e.setData({showModalType:5});v(r,a),E(r,i),t(i&&i.data)})).catch((function(e){var t="".concat(r,"catch: ").concat(JSON.stringify(e));u(t),i(new Error(e))}))}))},N=function(e){var i=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=arguments.length>2&&void 0!==arguments[2]&&arguments[2],n=e.data,s=n.shopId,r=n.shopUuid,c=n.mealMeetupId,d=n.latestMealMeetupId,h={mealmeetupid:c||d,shopid:s,shopuuid:r,firstrequest:o},l=_.MAPI_DOMAIN+a.GET_MEAL_MEETUP;return new Promise((function(a,o){w({url:l,data:h,method:"get"}).then((function(i){var o=i&&i.data;if(o&&o.success){var n=o.dishes,s=o.memberCountLimit,r=o.members,c=o.online,d=o.chosenDishCount,h=o.organizerFlag,u=o.currentUserId;n&&n.length&&n.forEach((function(e){e.dishList&&e.dishList.length&&e.dishList.forEach((function(e){e.recommendCountText=S(e.recommendCount),e.dishCollectCountText=S(e.dishCollectCount)}))})),I(o,u);var p=m(e.data.listView.list,n),l=t(t({},e.data.listView),{},{list:p});T.setPikeData(n,d,r,u),e.setData({dishes:n,online:c,members:r,organizerFlag:h,currentUserId:u,chosenDishCount:d,memberCountLimit:s,memberCount:(r||[]).length,listView:l})}a(i&&i.data)})).catch((function(e){var t="[DISH_GET_MEAL_MEETUP]查询当前用户的选菜列表信息catch: ".concat(JSON.stringify(e));u(t),o(new Error(e))})),i||T.init(c,(function(i,a){if(a){var o=a.dishes,n=a.chosenDishCount,s=a.members,r=a.memberCount,c=a.online,d=(a.mealMeetupId,a.memberCountLimit),h=m(e.data.listView.list,o),u=t(t({},e.data.listView),{},{list:h});e.setData({online:c,dishes:o,members:s,memberCount:r,chosenDishCount:n,memberCountLimit:d,listView:u})}switch(i){case"submitMenu":e.setData({intentionType:6});var l=e.data.organizerFlag;p(l?"正在生成菜单":"发起者正在生成菜单，请稍等"),M(e,1200);break;case"dismissMeetup":p("发起者已解散选菜局"),e.setData({intentionType:5,online:!1});break;case"expired":p("选菜局仅保留24小时"),e.setData({intentionType:5,online:!1})}}))}))};module.exports={getDishList:P,getDishDetail:y,getDishSpicy:function(e,t){var i=e.data,o=i.dishid,n={shopid:i.shopId,shopuuid:i.shopUuid,dishid:o},s=_.MAPI_DOMAIN+a.GET_DISH_SPICY;return new Promise((function(t,i){w({url:s,data:n,method:"get"}).then((function(i){var a=i&&i.data;if(a&&a.dishId){var o=a.dishId,n=a.dishPicList,s=a.name,r=a.picCount,c=a.price,d=a.reviewInfo,h=a.shopId,u=a.shopName,p=a.shopUuid,l=a.showPrice,m=[];n&&n.length&&(m=n.slice(0,Math.min(3,n.length)).map((function(e){return e.bigUrl})));var I={dishId:o,picList:m,name:s,picCount:r,price:c,reviewInfo:d,shopId:h,shopName:u,shopUuid:p,showPrice:l};e.setData({dishDetailInfo:I}),t(i&&i.data)}else e.setData({isError:!0,exceptionDetail:{iconType:"3",description:"哎呀，页面加载失败了"}})})).catch((function(e){var t="[DISH_SPICY]获取推荐菜辣度信息返回结果catch: ".concat(JSON.stringify(e));u(t),i(new Error(e))}))}))},getDishDeal:function(e,t){var i=e.data.tabIndex,o=e.data,n=o.shopId,r=o.dishname,c={shopid:n,dishname:r},d=_.MAPI_DOMAIN+a.GET_DISH_DEAL;return new Promise((function(t,a){w({url:d,data:c,method:"get"}).then((function(a){var o=a&&a.data;o&&o.dealCount?(i||(i=2),o.dealInfoList.forEach((function(e){var t=e.dealId,i=e.dealName;s.dishTuanItemMV(n,t,i)})),o.dealCount>2&&s.dishTuanMoreMV(),o.showAll=!1,e.setData({dishDealInfo:o}),t(a&&a.data)):e.setData({isError:!0,exceptionDetail:{iconType:"3",description:"哎呀，页面加载失败了"}})})).catch((function(e){var t="[DISH_DEAL]获取推荐菜团单列表返回结果catch: ".concat(JSON.stringify(e));u(t),a(new Error(e))}))}))},getDishShop:function(e,t){var i=e.data,o={shopid:i.shopId,shopuuid:i.shopUuid},n=_.MAPI_DOMAIN+a.GET_DISH_SHOP;return new Promise((function(t,i){w({url:n,data:o,method:"get"}).then((function(i){var a=i&&i.data;if(a&&a.shopIdL){var o={category:a.category,shopIdL:a.shopIdL,shopUuid:a.shopUuid,shopName:a.shopName,shopScore:a.shopScore,star:a.star,region:a.region,price:a.price,icons:a.icons,shopFrontPic:a.shopFrontPic};s.dishShopInfoListMV(),s.dishShopInfoItemMV(),e.setData({dishShopInfo:o}),t(i&&i.data)}else e.setData({isError:!0,exceptionDetail:{iconType:"3",description:"哎呀，页面加载失败了"}})})).catch((function(e){var t="[DISH_SHOP]获取推荐菜商户信息返回结果catch: ".concat(JSON.stringify(e));u(t),i(new Error(e))}))}))},getDishReview:function(e,t){var i=t.from,o=void 0===i?0:i,n=t.optionId,r=void 0===n?0:n,c=t.nexttype,d=void 0===c?3:c,h=t.limit,p=void 0===h?5:h,l=t.start,m=e.data.tabIndex,I=e.data,f=I.shopId,g=I.shopUuid,D=I.dishid,v=I.reviewInfo,E={shopid:f,shopuuid:g,from:o,optionId:r,dishid:D,nexttype:d,limit:p,start:l},S=_.MAPI_DOMAIN+a.GET_DISH_REVIEW;return new Promise((function(t,i){w({url:S,data:E,method:"get"}).then((function(i){var a=i&&i.data;if(a&&a.shopReviews&&a.shopReviews.length){a.shopReviews&&a.shopReviews.forEach((function(e){e.richContent&&(e.richContent=JSON.parse(e.richContent))}));var o=a;0===l?(m=1,s.dishReviewListMV()):v&&(v.isEnd=a.isEnd,v.nextStart=a.nextStart,v.shopReviews=(v.shopReviews||[]).concat(a.shopReviews),o=v),e.setData({tabIndex:m,reviewInfo:o}),t(i&&i.data)}else e.setData({isError:!0,exceptionDetail:{iconType:"3",description:"哎呀，页面加载失败了"}})})).catch((function(e){var t="[DISH_REVIEW]获取推荐菜评价信息返回结果catch: ".concat(JSON.stringify(e));u(t),i(new Error(e))}))}))},getDishTakeaway:function(e){var t=getApp().userData,i=t.latitude,o=t.longitude,n=e.data,s={shopid:n.shopId,shopuuid:n.shopUuid,lat:i,lng:o,dishname:n.dishname},r=_.MAPI_DOMAIN+a.GET_DISH_TAKEAWAY;return new Promise((function(t,i){w({url:r,data:s,method:"get"}).then((function(i){var a=i&&i.data;if(a&&a.dishId){var o=a.dishId,n=a.dishPicList,s=a.name,r=a.picCount,c=a.price,d=a.reviewInfo,h=a.shopId,u=a.shopName,p=a.shopUuid,l=a.showPrice,m=[];n&&n.length&&(m=n.slice(0,Math.min(3,n.length)).map((function(e){return e.bigUrl})));var I={dishId:o,picList:m,name:s,picCount:r,price:c,reviewInfo:d,shopId:h,shopName:u,shopUuid:p,showPrice:l};e.setData({dishDetailInfo:I}),t(i&&i.data)}else e.setData({isError:!0,exceptionDetail:{iconType:"3",description:"哎呀，页面加载失败了"}})})).catch((function(e){var t="[DISH_TAKEAWAY]获取推荐菜外卖服务返回结果catch: ".concat(JSON.stringify(e));u(t),i(new Error(e))}))}))},getDishPreorder:function(e){var t=e.data,i={shopid:t.shopId,shopuuid:t.shopUuid,dishid:t.dishid,dishname:t.dishname},o=_.MAPI_DOMAIN+a.GET_DISH_PREORDER;return new Promise((function(t,a){w({url:o,data:i,method:"get"}).then((function(i){var a=i&&i.data;if(a&&a.dishId){var o=a.dishId,n=a.dishPicList,s=a.name,r=a.picCount,c=a.price,d=a.reviewInfo,h=a.shopId,u=a.shopName,p=a.shopUuid,l=a.showPrice,m=[];n&&n.length&&(m=n.slice(0,Math.min(3,n.length)).map((function(e){return e.bigUrl})));var I={dishId:o,picList:m,name:s,picCount:r,price:c,reviewInfo:d,shopId:h,shopName:u,shopUuid:p,showPrice:l};e.setData({dishDetailInfo:I}),t(i&&i.data)}else e.setData({isError:!0,exceptionDetail:{iconType:"3",description:"哎呀，页面加载失败了"}})})).catch((function(e){var t="[DISH_PREORDER]获取推荐菜点餐服务返回结果catch: ".concat(JSON.stringify(e));u(t),a(new Error(e))}))}))},setDishPraise:function(e){var i=e.data,o=i.shopId,n=i.shopUuid,r=i.dishid,h=i.dishname,m=i.dishDetailInfo,I=m.recommend,f=(m.skaDishFlag,m.recommendCount),g=I?0:1,D=getApp().userData.userId;s.dishBottomBarPraiseMC(D,o,r,g),getApp().userData.dpAccessToken?l().then((function(i){var s={shopid:o,shopuuid:n,dishid:r,dishname:h,actiontype:g,cx:i},l=_.MAPI_DOMAIN+a.GET_DISH_POST_PRAISE;return new Promise((function(i,a){w({url:l,data:s,method:"post"}).then((function(a){var o=a&&a.data;if(o&&0===o.code){var n=t(t({},m),{},{recommend:!I,recommendCount:f+(0===g?-1:1)});e.setData({dishDetailInfo:n});var s={type:d.PRAISE,dishId:r,recommend:!I};getApp().env.notify(c.DISH_ITEM_CHANGE_EVENT,s)}else p("".concat(Recommend?"取消":"点赞","失败，请稍后重试！"));i(a&&a.data)})).catch((function(e){var t="[DISH_PAISE]操作推荐菜点赞/取消赞返回结果catch: ".concat(JSON.stringify(e));u(t),a(new Error(e))}))}))})):getApp().bridge.login().then((function(t){t.token&&y(e)})).catch((function(){console.log("用户取消登录")}))},setDishCollect:function(e){var i=e.data,o=i.shopId,n=i.dishid,r=i.dishDetailInfo;if(s.dishBottomBarCollectMC(o,n),getApp().userData.dpAccessToken){var h=r.dishCollectStatus,l=1===h?2:1,m={collectaction:l,dishid:n},I=_.MAPI_DOMAIN+a.GET_DISH_POST_COLLECT;return new Promise((function(i,a){w({url:I,data:m,method:"post"}).then((function(a){var o=a&&a.data;if(o&&0===o.code){var s=t(t({},r),{},{dishCollectStatus:l});e.setData({dishDetailInfo:s});var u={type:d.COLLECT,dishId:n,dishCollectStatus:l};getApp().env.notify(c.DISH_ITEM_CHANGE_EVENT,u)}else p("".concat(1===h?"取消想吃":"点击想吃","失败，请稍后重试！"));i(a&&a.data)})).catch((function(e){var t="[DISH_COOECT]操作推荐菜取消想吃/点击想吃返回结果catch: ".concat(JSON.stringify(e));u(t),a(new Error(e))}))}))}getApp().bridge.login().then((function(t){t.token&&y(e)})).catch((function(){console.log("用户取消登录")}))},setLike4List:function(e,i){getApp().userData.dpAccessToken?l().then((function(o){var n=e.data,s=n.shopId,r=n.shopUuid,c=i.dishid,d=i.dishname,h=i.recommend,l={shopid:s,shopuuid:r,dishid:c,dishname:d,actiontype:h?0:1,cx:o},m=_.MAPI_DOMAIN+a.GET_DISH_POST_PRAISE;return new Promise((function(i,a){w({url:m,data:l,method:"post"}).then((function(a){var o=a&&a.data;if(o&&0===o.code){var n=e.data.listView.list||[];n=n.map((function(e){return e.tagId===c&&(e.isRecommend=!h,e.recommendCount=h?e.recommendCount-1:e.recommendCount+1,e.recommendCountText=S(e.recommendCount)),t({},e)})),e.setData({"listView.list":n})}else o&&o.message?p(o.message||"系统不小心开了小差，请再试一次"):p("系统不小心开了小差，请再试一次");i(a&&a.data)})).catch((function(e){p("系统不小心开了小差，请再试一次");var t="[DISH_PAISE]操作推荐菜点赞/取消赞返回结果catch: ".concat(JSON.stringify(e));u(t),a(new Error(e))}))}))})):getApp().bridge.login().then((function(t){t.token&&P(e)})).catch((function(){}))},setEat4List:function(e,i){if(getApp().userData.dpAccessToken){var o=i.dishid,n=i.dishCollectStatus,s=1===n?2:1,r={collectaction:s,dishid:o},c=_.MAPI_DOMAIN+a.GET_DISH_POST_COLLECT;return new Promise((function(i,a){w({url:c,data:r,method:"post"}).then((function(a){var r=a&&a.data;if(r&&0===r.code){var c=e.data.listView.list||[];c=c.map((function(e){return e.tagId===o&&(e.dishCollectStatus=s,e.dishCollectCount=1===n?e.dishCollectCount-1:e.dishCollectCount+1,e.dishCollectCountText=S(e.dishCollectCount)),t({},e)})),e.setData({"listView.list":c});var d=e.data.dishCategoryList||[];d=d.map((function(e){return t(t({},e),{},{dishCount:-2===e.dishCategoryId?1===n?e.dishCount-1:e.dishCount+1:e.dishCount})})),e.setData({dishCategoryList:d})}else r&&r.message?p(r.message||"".concat(1===n?"取消想吃":"点击想吃","失败，请稍后重试！")):p("".concat(1===n?"取消想吃":"点击想吃","失败，请稍后重试！"));i(a&&a.data)})).catch((function(e){p("".concat(1===n?"取消想吃":"点击想吃","失败，请稍后重试！"));var t="[DISH_COOECT]操作推荐菜取消想吃/点击想吃返回结果catch: ".concat(JSON.stringify(e));u(t),a(new Error(e))}))}))}getApp().bridge.login().then((function(t){t.token&&P(e)})).catch((function(){}))},checkUserIntention:function(t,i){var o=t.data,s=o.shopId,r=o.shopUuid,c=t.data.mealMeetupId;c=/^\d+$/.test(c)?Number(c):0;var d={shopid:s,shopuuid:r,token:getApp().userData.dpAccessToken};c&&(d.mealmeetupid=c);var h=_.MAPI_DOMAIN+a.GET_CHECK_USER_INTENTION,p="[DISH_GET_CHECK_USER_INTENTION]校验成员进入选菜局的意图";return new Promise((function(a,o){w({url:h,data:d,method:"get"}).then((function(o){var r=o&&o.data;if(r&&"object"===e(r)){var c=r.intentionType,d=r.mealMeetupId,h=void 0===d?0:d,u=r.latestMealMeetupId,l=void 0===u?0:u,m=r.showMealMeetup;if(t.setData({intentionType:c,mealMeetupId:h,latestMealMeetupId:l,showMealMeetup:m}),console.log("check 当前状态 ===========>",c),!i){switch(c){case 0:h&&N(t,!1,!0);break;case 1:break;case 2:A(t),N(t,!0);break;case 3:case 4:t.setData({showModalType:3}),N(t,!0);break;case 5:N(t,!0);break;case 6:N(t,!0),M(t,1200)}n.selectDishBtnMV(c,h,m,s)}}if(!i){switch(r.code){case 1002:g().then((function(e){e?D():f()}))}v(p,r)}E(p,o),a(o&&o.data)})).catch((function(e){var t="".concat(p,"catch: ").concat(JSON.stringify(e));u(t),o(new Error(e))}))}))},setJoinMeetup:A,setCreateMeetup:function(e){var t=e.data,i={shopid:t.shopId,shopuuid:t.shopUuid},o=_.MAPI_DOMAIN+a.POST_CREATE_MEETUP,n="[DISH_POST_CREATE_MEETUP]创建选菜局";return new Promise((function(e,t){w({url:o,data:i,method:"post"}).then((function(t){var i=t&&t.data;if(v(n,i),E(n,t),i&&i.success){var a=i.mealMeetupId;e(a)}else e(0)})).catch((function(e){var i="".concat(n,"catch: ").concat(JSON.stringify(e));u(i),t(new Error(e))}))}))},setMemberChooseDish:function(e,t,i,o,n){var s=e.data,r=s.shopId,c=s.shopUuid,d={mealmeetupid:s.mealMeetupId,shopid:r,shopuuid:c,dishid:t,operationtype:o};C.start();var h=_.MAPI_DOMAIN+a.POST_MEMBER_CHOOSE_DISH,p="[DISH_POST_MEMBER_CHOOSE_DISH]添加/删除菜品接口";return new Promise((function(t,a){w({url:h,data:d,method:"post"}).then((function(a){var s=a&&a.data;if(s&&s.success)console.log((1===o?"添加":"删除")+i+"菜品成功====");else{if(console.log((1===o?"添加":"删除")+i+"菜品失败===="),s)switch(s.code){case 2001:e.setData({intentionType:5});break;case 2002:e.setData({intentionType:5}),M(e,1200);break;case 2003:case 2004:e.setData({intentionType:5})}1===n&&N(e,!0)}C.apiEnd(),v(p,s),E(p,a),t(a&&a.data)})).catch((function(e){var t="".concat(p,"catch: ").concat(JSON.stringify(e));u(t),a(new Error(e))}))}))},getMealMeetup:N,setSubmitMenu:function(e){var t=e.data,i=t.shopId,o=t.shopUuid,n={mealmeetupid:t.mealMeetupId,shopid:i,shopuuid:o},s="[DISH_POST_SUBMIT_MENU]生成菜单接口catch",r=_.MAPI_DOMAIN+a.POST_SUBMIT_MENU;return new Promise((function(t,i){w({url:r,data:n,method:"post"}).then((function(i){var a=i&&i.data;v(s,a),E(s,i),a&&a.success?(e.setData({showModalType:0,intentionType:6}),console.log("生成菜单成功===="),t(!0)):(2003===a.code&&e.setData({showModalType:0,intentionType:5}),console.log("生成菜单失败===="),t(!1))})).catch((function(e){var t="".concat(s,": ").concat(JSON.stringify(e));u(t),i(new Error(e))}))}))},getQueryMenu:function(e){var t=e.data,i=t.shopId,o=t.shopUuid,n={mealmeetupid:t.mealMeetupId,shopid:i,shopuuid:o},s=_.MAPI_DOMAIN+a.GET_QUERY_MENU,r="[DISH_GET_QUERY_MENU]查询当前用户的选菜局菜单列表信息";return new Promise((function(t,i){w({url:s,data:n,method:"get"}).then((function(i){var a=i&&i.data;if(a&&a.success){var o=a.shopName,n=a.startTime,s=a.members,c=a.choesnDishList,d=null;c&&c.length&&c[0].dishList&&(d=c[0].dishList),e.setData({shopName:o,startTime:n,members:s,dishList:d})}else a.msg&&p(a.msg);E(r,i),t(i&&i.data)})).catch((function(e){var t="".concat(r,"catch: ").concat(JSON.stringify(e));u(t),i(new Error(e))}))}))}}; 
 			}); 
		define("packages/dish/utils/api.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={GET_DISH_LIST:"/mapi/dish/recommenddishlistpage.bin",GET_DISH_DETAIL:"/mapi/dish/dishdetailpagedishinfo.bin",GET_DISH_SPICY:"/mapi/dish/getdishspicydetail.bin",GET_DISH_DEAL:"/mapi/dish/dishdetailpagedealinfo.bin",GET_DISH_SHOP:"/mapi/dish/dishdetailpageshopinfo.bin",GET_DISH_REVIEW:"/mapi/dish/getdishandshopreviews.bin",GET_DISH_TAKEAWAY:"/mapi/dish/dishdetailpagetakeawayinfo.bin",GET_DISH_PREORDER:"/mapi/dish/recommenddishpreorderinfo.bin",GET_DISH_POST_PRAISE:"/mapi/dish/recommenddishpraise.bin",GET_DISH_POST_COLLECT:"/mapi/dish/recommenddishcollect.bin",GET_CHECK_USER_INTENTION:"/mapi/mealmeetup/checkuserintention",POST_JOIN_MEETUP:"/mapi/mealmeetup/joinmeetup",POST_CREATE_MEETUP:"/mapi/mealmeetup/createmeetup",POST_MEMBER_CHOOSE_DISH:"/mapi/mealmeetup/memberchoosedish",GET_MEAL_MEETUP:"/mapi/mealmeetup/getmealmeetup",POST_SUBMIT_MENU:"/mapi/mealmeetup/submitmenu",GET_QUERY_MENU:"/mapi/mealmeetup/querymenu"}; 
 			}); 
		define("packages/dish/utils/canvastemplate.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={getWxml:function(t,e,i,n){return'<view id="contentToDraw" class="dish-main">\n\t\t<view class="dish-content">\n\t\t\t<image\n\t\t\t\tsrc="https://img.meituan.net/dpmobile/92b27b54989e364f4e66e98f719fd4de4903.png.webp"\n\t\t\t\tclass="title-pic"\n\t\t\t/>\n\t\t\t<image\n\t\t\t\tsrc="https://img.meituan.net/dpmobile/cec0820b1897bc271e92579b0fb83ac05983.png.webp"\n\t\t\t\tclass="line-pic"\n\t\t\t/>\n\t\t\t<view class="user-list flex-center">\n            '.concat(i.map((function(t){return'<image src="'.concat(t.avatar,'" class="user-pic" />')})).join(""),'\n\t\t\t</view>\n\t\t\t<view class="address flex-center">\n\t\t\t\t<image\n\t\t\t\t\tsrc="https://img.meituan.net/dpmobile/a3268bbfe0404fe6b7e32ae7372cc2b9450.png.webp"\n\t\t\t\t\tclass="icon"\n\t\t\t\t/>\n\t\t\t\t地点：').concat(t,'\n\t\t\t</view>\n\t\t\t<view class="time flex-center">\n\t\t\t\t<image\n\t\t\t\t\tsrc="https://img.meituan.net/dpmobile/d465df8a80a118eaf9ba4fbc797361c4665.png.webp"\n\t\t\t\t\tclass="icon"\n\t\t\t\t/>\n\t\t\t\t选菜时间：').concat(e,'\n\t\t\t</view>\n\t\t\t<view class="dish-list">\n\t\t\t\t<view class="dish-item flex-between">\n                ').concat(n.map((function(t){return'<view class="name">'.concat(t.dishName," x ").concat(t.quantity,'</view>\n\t\t\t\t\t<view class="line"></view>\n\t\t\t\t\t<view class="count">¥').concat(t.price?"¥"+t.price:"暂无价格","</view>")})),"\n\t\t\t\t</view>\n\t\t\t</view>\n\t\t</view>\n\t</view>")},getStyle:function(t,e){return{flexCenter:{display:"flex",justifyContent:"center",alignItems:"center"},flexBetween:{display:"flex",justifyContent:"space-between",alignItems:"center"},dishMain:{width:t,height:e,borderRadius:20,backgroundColor:"#ffffff",border:"4rpx solid #ffffff",boxShadow:"0px 4rpx 3rpx 0rpx #ffe9c2,\n\t\t0rpx 4rpx 40rpx 0rpx rgba(234, 129, 0, 0.05)",position:"relative"},dishContent:{padding:"0 40rpx 20rpx",borderRadius:10,opacity:1,position:"relative",display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"},titlePic:{width:288,height:68,marginTop:58},linePic:{width:386,height:37,position:"absolute",top:100,left:"50%",transform:"translateX(-50%)"},userList:{marginTop:36},userPic:{width:48,height:48,borderRadius:"50%"},icon:{width:28,height:28,marginRight:10},address:{fontSize:24,marginTop:20},time:{fontSize:24,marginSop:20},dishList:{marginTop:30,width:"100%"},dishLtem:{fontSize:24,height:68,boxSizing:"border-box"},line:{height:0,flex:1,borderBottom:"4rpx dashed #dfdfdf",marginLeft:20,marginRight:20}}}}; 
 			}); 
		define("packages/dish/utils/constant.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";module.exports={PERSONAL_PATH:"/packages/user/pages/personal/personal",DEFAULT_CITYID:1,DEFAULT_PAGE:1,LX_DISH_LIST_BID:{PAGE_CID:"c_wacbyqaf",TAB_MC:"b_dianping_nova_tvzbfuhg_mc",TAB_MV:"b_dianping_nova_tvzbfuhg_mv",CARD_MC:"b_dianping_nova_u2cx98gz_mc",CARD_MV:"b_dianping_nova_u2cx98gz_mv",LIKE_MC:"b_dianping_nova_z3e4391y_mc",EAT_MC:"b_dianping_nova_tg4zz6si_mc",EAT_MV:"b_dianping_nova_tg4zz6si_mv",SELECT_DISH_BTN_MV:"b_dianping_nova_2nu03s6l_mv",SELECT_DISH_BTN_MC:"b_dianping_nova_2nu03s6l_mc"},LX_DISH_SELECT_BID:{PAGE_CID:"c_dianping_nova_x3ox58ci",TOP_BUTTON_BTN_MV:"b_dianping_nova_c3gjsrek_mv",TOP_BUTTON_BTN_MC:"b_dianping_nova_c3gjsrek_mc",OPEN_SHOP_MV:"b_dianping_nova_kj11czwk_mv",OPEN_SHOP_MC:"b_dianping_nova_kj11czwk_mc",TAB_TAP_ICON_MV:"b_dianping_nova_lhdlizdu_mv",TAB_TAP_ICON_MC:"b_dianping_nova_lhdlizdu_mc",LIST_FILTER_TAB_MV:"b_dianping_nova_tvzbfuhg_mv",LIST_FILTER_TAB_MC:"b_dianping_nova_tvzbfuhg_mc",LIST_DISH_ITEM_SHOP_MV:"b_dianping_nova_u2cx98gz_mv",LIST_DISH_ITEM_SHOP_MC:"b_dianping_nova_u2cx98gz_mc",LIST_DISH_ITEM_ADD_OR_DEL_MV:"b_dianping_nova_dtlftj6m_mv",LIST_DISH_ITEM_ADD_OR_DEL_MC:"b_dianping_nova_dtlftj6m_mc",SHOPPING_CAR_ENTRY_MV:"b_dianping_nova_yh0ddan5_mv",SHOPPING_CAR_ENTRY_MC:"b_dianping_nova_yh0ddan5_mc",CREATE_MENU_BTN_MV:"b_dianping_nova_xwjptx0p_mv",CREATE_MENU_BTN_MC:"b_dianping_nova_xwjptx0p_mc",SHOPPING_CAR_AREA_MV:"b_dianping_nova_uasclzos_mv",SHOPPING_CAR_AREA_FILTER_TAB_MV:"b_dianping_nova_x3kpqzmx_mv",SHOPPING_CAR_AREA_FILTER_TAB_MC:"b_dianping_nova_x3kpqzmx_mc",SHOPPING_CAR_AREA_SHOP_ITEM_MV:"b_dianping_nova_t7ndiior_mv",SHOPPING_CAR_AREA_SHOP_ITEM_MC:"b_dianping_nova_t7ndiior_mc",SHOPPING_CAR_AREA_SHOP_ITEM_ADD_OR_DEL_MC:"b_dianping_nova_6q71e3ir_mc",CHANGE_MEETUP_DIALOG_MV:"b_dianping_nova_1miwq7wq_mv",CHANGE_MEETUP_DIALOG_MC:"b_dianping_nova_jyjwb1f5_mc",CREATE_MEETUP_DIALOG_MV:"b_dianping_nova_f3puc1yn_mv",CREATE_MEETUP_DIALOG_MC:"b_dianping_nova_rworaygk_mc",PEOPLE_BEYONDBORDE_MV:"b_dianping_nova_pzba1xge_mv"},LX_DISH_DETAIL_BID:{PAGE_CID:"recommenddishdetail",HEAD_SHARE_MC:"b_dianping_nova_6pg7eebo_mc",HEAD_MAX_IMG_MV:"b_dianping_nova_dishalbum_mv",HEAD_MAX_IMG_MC:"b_dianping_nova_dishalbum_mc",HEAD_MAX_IMG_FIRST_MV:"b_dianping_nova_firstpic_mv",HEAD_MAX_IMG_FIRST_MC:"b_dianping_nova_firstpic_mc",HEAD_MAX_IMG_OTHER_MV:"b_dianping_nova_otherpics_mv",HEAD_MAX_IMG_OTHER_MC:"b_dianping_nova_otherpics_mc",DISH_BASEINFO_FLAVOR_MV:"b_dianping_nova_8g9oug5q_mv",DISH_BASEINFO_FLAVOR_MC:"b_dianping_nova_8g9oug5q_mc",DISH_REVIEW_LIST_MV:"b_dianping_nova_xm0bbd43_mv",DISH_REVIEWB_ITEM_MV:"b_dianping_nova_wegcr0xu_mv",DISH_REVIEWB_ITEM_MC:"b_dianping_nova_wegcr0xu_mc",DISH_REVIEWB_MORE_MC:"b_dianping_nova_x9e26vpj_mc",DISH_TUAN_ITEM_MV:"recommenddishdetail_fooddeal_view",DISH_TUAN_ITEM_MC:"recommenddishdetail_fooddeal_tap",DISH_TUAN_MORE_MV:"recommenddishdetail_otherfooddeal_view",DISH_TUAN_MORE_MC:"recommenddishdetail_otherfooddeal_tap",DISH_TUAN_ITEM_BUY_MC:"b_dianping_nova_7h6k3k0a_mc",DISH_BOTTOM_BAR_MV:"b_dianping_nova_skadish_bottom_bar_mv",DISH_BOTTOM_BAR_PRAISE_MC:"b_dianping_nova_8pnx8z32_mc",DISH_BOTTOM_BAR_COLLECT_MV:"b_dianping_nova_yxh41txr_mv",DISH_BOTTOM_BAR_COLLECT_MC:"b_dianping_nova_yxh41txr_mc",DISH_SHOPINFO_LIST_MV:"b_dianping_nova_skadish_shoplist_detail_mv",DISH_SHOPINFO_ITEM_MV:"b_dianping_nova_shop_mv",DISH_SHOPINFO_ITEM_MC:"b_dianping_nova_shop_mc",DISH_BOTTOM_BAR_ADDORDEL_MV:"b_dianping_nova_o17xqk71_mv",DISH_BOTTOM_BAR_ADDORDEL_MC:"b_dianping_nova_o17xqk71_mc"},DEFAULT_SHARE_PIC:"http://p0.meituan.net/scarlett/280880d1f8356d238e1ad35e704884fa678658.png",USER_TYPE:{PRAISE:"PRAISE",COLLECT:"COLLECT"},DISH_USER_EVENT:{DISH_ITEM_CHANGE_EVENT:"DISH_ITEM_CHANGE_EVENT",PIKE_MESSAGE_EVENT:"PIKE_MESSAGE_EVENT"},LX_DISH_MENU_BID:{PAGE_CID:"c_dianping_nova_608bqcpi",MENU_BOTTOM_BTN_DOWLOAD_MC:"b_dianping_nova_0q2h7qto_mc",MENU_BOTTOM_BTN_SHARE_MC:"b_dianping_nova_jjpn5z6u_mc",OPEN_SHOP_MV:"b_dianping_nova_kj11czwk_mv",OPEN_SHOP_MC:"b_dianping_nova_kj11czwk_mc"}}; 
 			}); 
		define("packages/dish/utils/lx.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var _=require("../../../@babel/runtime/helpers/defineProperty"),i=require("./constant"),o=i.LX_DISH_LIST_BID,e=i.LX_DISH_SELECT_BID,t=i.LX_DISH_DETAIL_BID,u=i.LX_DISH_MENU_BID,d=getApp().induction.LX,n={pv:function(_,i,e,t){var u={poi_id:_,type:i,shopuuid:e,custom:{source:t,page_type:1,page_create_first_pv:1}};console.log("---------- 菜列表页PV上报"),d.pageView(o.PAGE_CID,u)},selectDishBtnMV:function(_,i,e,t){var u="";if(1===_&&e?u="一起选菜":0===_&&i<=0&&e&&(u="正在选菜中"),u){var n={title:u,custom:{shop_id:t}};d.moduleView(o.SELECT_DISH_BTN_MV,n)}},selectDishBtnMC:function(_,i){var e={title:1===_?"一起选菜":"正在选菜中",custom:{shop_id:i}};d.moduleClick(o.SELECT_DISH_BTN_MC,e)}},s={pv:function(_,i){var o={custom:{shop_id:_,user_status:i}};console.log("---------- 多人选菜页PV上报"),d.pageView(e.PAGE_CID,o)},topButtonBtnMv:function(_){var i={custom:{shop_id:_}};d.moduleView(e.TOP_BUTTON_BTN_MV,i)},topButtonBtnMc:function(_){var i={custom:{shop_id:_}};d.moduleClick(e.TOP_BUTTON_BTN_MC,i)},openShopMv:function(_){var i={custom:{shop_id:_}};d.moduleView(e.OPEN_SHOP_MV,i)},openShopMc:function(_){var i={custom:{shop_id:_}};d.moduleClick(e.OPEN_SHOP_MC,i)},tabTapIconMv:function(_){var i={custom:{shop_id:_}};d.moduleView(e.TAB_TAP_ICON_MV,i)},tabTapIconMc:function(_){var i={custom:{shop_id:_}};d.moduleClick(e.TAB_TAP_ICON_MC,i)},listFilterTabMv:function(_,i,o){var t={title:_,custom:{shop_id:i,user_id:o}};d.moduleView(e.LIST_FILTER_TAB_MV,t)},listFilterTabMc:function(_,i,o){var t={title:_,custom:{shop_id:i,user_id:o}};d.moduleClick(e.LIST_FILTER_TAB_MC,t)},listDishItemShopMv:function(_,i){var o={custom:{dish_id:_},index:i};d.moduleView(e.LIST_DISH_ITEM_SHOP_MV,o)},listDishItemShopMc:function(_,i){var o={custom:{dish_id:_},index:i};d.moduleClick(e.LIST_DISH_ITEM_SHOP_MC,o)},listDishItemAddOrDelMv:function(_){var i={custom:{shop_id:_}};d.moduleView(e.LIST_DISH_ITEM_ADD_OR_DEL_MV,i)},listDishItemAddOrDelMc:function(_,i){var o={custom:{shop_id:_,operation_type:i}};d.moduleClick(e.LIST_DISH_ITEM_ADD_OR_DEL_MC,o)},shopingCarEntryMv:function(_){var i={custom:{shop_id:_}};d.moduleView(e.SHOPPING_CAR_ENTRY_MV,i)},shopingCarEntryMc:function(_){var i={custom:{shop_id:_}};d.moduleClick(e.SHOPPING_CAR_ENTRY_MC,i)},createMenuBtnMv:function(_){var i={custom:{shop_id:_}};d.moduleView(e.CREATE_MENU_BTN_MV,i)},createMenuBtnMc:function(_){var i={custom:{shop_id:_}};d.moduleClick(e.CREATE_MENU_BTN_MC,i)},shopingCarAreaMv:function(_){var i={custom:{shop_id:_}};d.moduleView(e.SHOPPING_CAR_AREA_MV,i)},shopingCarAreaFilterTabMv:function(_,i){var o={title:_,custom:{shop_id:i}};d.moduleView(e.SHOPPING_CAR_AREA_FILTER_TAB_MV,o)},shopingCarAreaFilterTabMc:function(_,i){var o={title:_,custom:{shop_id:i}};d.moduleClick(e.SHOPPING_CAR_AREA_FILTER_TAB_MC,o)},shopingCarAreaShopItemMv:function(_,i){var o={custom:{shop_id:_,dish_id:i}};d.moduleView(e.SHOPPING_CAR_AREA_SHOP_ITEM_MV,o)},shopingCarAreaShopItemMc:function(_,i){var o={custom:{shop_id:_,dish_id:i}};d.moduleClick(e.SHOPPING_CAR_AREA_SHOP_ITEM_MC,o)},shopingCarAreaShopItemAddOrDelMc:function(_,i){var o={custom:{shop_id:_,operation_type:i}};d.moduleClick(e.SHOPPING_CAR_AREA_SHOP_ITEM_ADD_OR_DEL_MC,o)},changeMeetupDialogMv:function(_,i){var o={custom:{shop_id:_,meal_meetup_id:i}};d.moduleView(e.CHANGE_MEETUP_DIALOG_MV,o)},changeMeetupDialogMc:function(_,i,o){var t={title:_,custom:{shop_id:i,meal_meetup_id:o}};d.moduleClick(e.CHANGE_MEETUP_DIALOG_MC,t)},createMeetupDialogMv:function(_,i){var o={custom:{shop_id:_,meal_meetup_id:i}};d.moduleView(e.CREATE_MEETUP_DIALOG_MV,o)},createMeetupDialogMc:function(_,i,o){var t={title:_,custom:{shop_id:i,meal_meetup_id:o}};d.moduleClick(e.CREATE_MEETUP_DIALOG_MC,t)},peopleBeyondBoredDialogMv:function(_,i){var o={custom:{shop_id:_,meal_meetup_id:i}};d.moduleView(e.PEOPLE_BEYONDBORDE_MV,o)}},c=_(_(_(_(_(_({pv:function(_,i,o){var e={query_id:"",spu_id:"",custom:{source:o,content_id:"",bussi_id:"",module_id:"",dish_id:i},shopuuid:_};console.log("---------- 菜详情页PV上报"),d.pageView(t.PAGE_CID,e)},headShareMC:function(){d.moduleClick(t.HEAD_SHARE_MC,{query_id:"",custom:{content_id:"",bussi_id:""}})},headMaxImgFirstMV:function(){d.moduleView(t.HEAD_MAX_IMG_FIRST_MV,null),d.moduleView(t.HEAD_MAX_IMG_MV,null)},headMaxImgFirstMC:function(){d.moduleClick(t.HEAD_MAX_IMG_FIRST_MC,null),d.moduleClick(t.HEAD_MAX_IMG_MC,null)},headMaxImgOtherMV:function(_){var i={index:_};d.moduleView(t.HEAD_MAX_IMG_OTHER_MV,i)},headMaxImgOtherMC:function(_){var i={index:_};d.moduleClick(t.HEAD_MAX_IMG_OTHER_MC,i),d.moduleClick(t.HEAD_MAX_IMG_MC,null)},dishBaseInfoFlavorMV:function(_,i){var o={custom:{shop_id:_,dish_id:i}};d.moduleView(t.DISH_BASEINFO_FLAVOR_MV,o)},dishBaseInfoFlavorMC:function(_,i){var o={custom:{shop_id:_,dish_id:i}};d.moduleClick(t.DISH_BASEINFO_FLAVOR_MC,o)},dishReviewListMV:function(){d.moduleView(t.DISH_REVIEW_LIST_MV,{query_id:"",custom:{content_id:"",bussi_id:""}})},dishReviewItemMV:function(_){var i={query_id:"",custom:{content_id:_,bussi_id:""}};d.moduleView(t.DISH_REVIEWB_ITEM_MV,i)},dishReviewItemMC:function(_){var i={query_id:"",custom:{content_id:_,bussi_id:""}};d.moduleClick(t.DISH_REVIEWB_ITEM_MC,i)},dishReviewMoreMC:function(){d.moduleClick(t.DISH_REVIEWB_MORE_MC,{query_id:"",custom:{content_id:"",bussi_id:""}})},dishTuanItemMV:function(_,i,o){var e={query_id:"",deal_id:i,custom:{shop_id:_,content_id:"",bussi_id:"",deal_name:o}};d.moduleView(t.DISH_TUAN_ITEM_MV,e)},dishTuanItemMC:function(_,i,o){var e={query_id:"",deal_id:i,custom:{shop_id:_,content_id:"",bussi_id:"",deal_name:o}};d.moduleClick(t.DISH_TUAN_ITEM_MC,e)},dishTuanItemBuyMC:function(_){var i={deal_id:_};d.moduleClick(t.DISH_TUAN_ITEM_BUY_MC,i)},dishTuanMoreMV:function(){d.moduleView(t.DISH_TUAN_MORE_MV,{custom:{element_id:"tuan-more"}})},dishTuanMoreMC:function(){d.moduleClick(t.DISH_TUAN_MORE_MC,{custom:{element_id:"tuan-more"}})},dishBottomBarMV:function(){d.moduleView(t.DISH_BOTTOM_BAR_MV,null)},dishBottomBarPraiseMC:function(_,i,o,e){var u={custom:{user_id:_,shop_id:i,dish_id:o,operation_type:e}};d.moduleClick(t.DISH_BOTTOM_BAR_PRAISE_MC,u)},dishBottomBarCollectMV:function(_,i){var o={custom:{user_id:getApp().userData.userid||"",shop_id:_,dish_id:i}};d.moduleView(t.DISH_BOTTOM_BAR_COLLECT_MV,o)},dishBottomBarCollectMC:function(_,i){var o={custom:{user_id:getApp().userData.userid||"",shop_id:_,dish_id:i}};d.moduleClick(t.DISH_BOTTOM_BAR_COLLECT_MC,o)}},"dishBottomBarCollectMC",(function(_,i){var o={custom:{user_id:getApp().userData.userid||"",shop_id:_,dish_id:i}};d.moduleClick(t.DISH_BOTTOM_BAR_COLLECT_MC,o)})),"dishShopInfoListMV",(function(){d.moduleView(t.DISH_SHOPINFO_LIST_MV,{query_id:"",custom:{content_id:"",bussi_id:""}})})),"dishShopInfoItemMV",(function(){d.moduleView(t.DISH_SHOPINFO_ITEM_MV,{query_id:"",custom:{content_id:"",bussi_id:""}})})),"dishShopInfoItemMC",(function(){d.moduleClick(t.DISH_SHOPINFO_ITEM_MC,{query_id:"",custom:{content_id:"",bussi_id:""}})})),"dishBottomBarAddORDelMV",(function(){d.moduleView(t.DISH_BOTTOM_BAR_ADDORDEL_MV)})),"dishBottomBarAddORDelMC",(function(_){var i={custom:{operation_type:_}};d.moduleClick(t.DISH_BOTTOM_BAR_ADDORDEL_MC,i)})),M={pv:function(_,i){var o={custom:{shop_id:_,meal_meetup_id:i}};console.log("---------- 菜单页PV上报"),d.pageView(u.PAGE_CID,o)},btnDowloadMC:function(_,i){var o={custom:{shop_id:_,meal_meetup_id:i}};d.moduleClick(u.MENU_BOTTOM_BTN_DOWLOAD_MC,o)},btnShareMC:function(_,i){var o={custom:{shop_id:_,meal_meetup_id:i}};d.moduleClick(u.MENU_BOTTOM_BTN_SHARE_MC,o)},openShopMv:function(_){var i={custom:{shop_id:_}};d.moduleView(u.OPEN_SHOP_MV,i)},openShopMc:function(_){var i={custom:{shop_id:_}};d.moduleClick(u.OPEN_SHOP_MC,i)}};module.exports={lx_dish_list:n,lx_dish_select:s,lx_dish_detail:c,lx_dish_menu:M}; 
 			}); 
		define("packages/dish/utils/pike.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../npm/pike-message-mini/index"),n=require("./utils"),s=n.updishesAndMembers,t=n.showNum,i=n.timeline,o=require("./constant").DISH_USER_EVENT,r=null,u={dishes:null,chosenDishCount:0,members:null,currentUserId:-1};function m(){r&&(console.log("Pike 下线前状态检测 =====================>","运行："+r.isRunning(),"在线："+r.isReady()),r.isRunning()&&(r.stop(),console.log("Pike 下线 =====================>")))}module.exports={init:function(n,c){m();var g="product";(r=new e("dp_dinner_meetup_order",{endPoints:["https://pikem1.sankuai.com"],env:g,tags:[n],autoConnect:!1,isDebug:!1})).start(),console.log("Pike 建立连接 =====================>",Date.now()),r.onMessage((function(e,n){var r;if(e)try{var m=JSON.parse(e);m&&m.msgContent&&(m.msgContent=JSON.parse(m.msgContent)),r=m}catch(s){console.error("Pike 消息处理报错 =====================>",e,n)}if(console.log("收到 Pike 消息 =====================>",r.msgType,Date.now()),i.pikeMsg(),r){u.msgType=r.msgType;if(["chooseDish","joinOrQuitMeetup"].indexOf(r.msgType)>-1){if(r.msgContent){var g=r.msgContent,l=g.dishes,a=g.chosenDishCount,h=g.members,d=g.memberCount,p=(g.mealMeetupId,g.memberCountLimit),C=g.online;l&&l.length&&l.forEach((function(e){e.dishList&&e.dishList.length&&e.dishList.forEach((function(e){e.recommendCountText=t(e.recommendCount),e.dishCollectCountText=t(e.dishCollectCount)}))})),"chooseDish"===r.msgType&&(u.dishes=l,u.memberCountLimit=p,u.chosenDishCount=a),s(r.msgContent,u.currentUserId),u.online=C,u.members=h,u.memberCount=d}c&&c(r.msgType,u)}else c&&c(r.msgType);getApp().env.notify(o.PIKE_MESSAGE_EVENT,u)}}))},start:function(){r&&(console.log("Pike 再次启动前状态检测 =====================>","运行："+r.isRunning(),"在线："+r.isReady()),r.isRunning()&&r.isReady()||(r.restart(),console.log("Pike 再次启动 =====================>")))},stop:m,setPikeData:function(e,n,s,t){u={dishes:e,chosenDishCount:n,members:s,currentUserId:t}},getPikeData:function(){return u}}; 
 			}); 
		define("packages/dish/utils/utils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=(getApp().induction.LX,getApp().induction.OWL),n=getApp().induction.LOGAN,o=require("./constant.js").PERSONAL_PATH,i=null,r=function(e,o,i){console.error(e,o,i),n.log(e),t.error.addError(e,o,i)},c=function(){wx.switchTab({url:"/pages/home/home",success:function(e){console.log("====================> 跳首页成功",JSON.stringify(e||{}))},fail:function(e){console.log("====================> 跳首页失败",JSON.stringify(e||{}))},complete:function(e){console.log("====================> 跳首页最终回调",JSON.stringify(e||{}))}})},a=function(e,t,n,o){e=e||"",n=n||"none",t=t||1500,wx.showToast({title:e,icon:n,duration:t,success:function(){o&&o()}})},s=function(e){if(e){var t=e.noteId,o=(e.feedType,e.detail.feedVideoList);if(o&&o.length&&o[0]){var i=o[0];n.log("[NOTE_DETAIL]预览视频参数: ".concat(t,", ").concat(i.videoId)),getApp().navigation.forwardTo({url:"../video-preview/video-preview?video="+encodeURIComponent(i.playUrl)})}}};var u,g,l=(u=0,g=0,{start:function(){u=Date.now()},apiEnd:function(){g=Date.now(),console.log("==========> 选菜接口耗时",g-u)},pikeMsg:function(){var e=Date.now();console.log("==========> 选菜成功后等待pike消息耗时",e-g)}});module.exports={reportLog:r,goToIndex:function(){1!==(getCurrentPages()&&getCurrentPages().length)?getApp().navigation.back():c()},toNumber:function(e){return e?e>=1e4?e.toFixed(0)/1e4+"万+":e:0},showToast:a,pageScroll:function(){setTimeout((function(){var e=wx.createSelectorQuery();e.select(".feed-block").boundingClientRect(),e.exec((function(e){var t=e[0].top;wx.pageScrollTo({scrollTop:t,duration:500})}))}),300)},goToUser:function(e){var t=e.detail;t&&getApp().navigation.forwardTo({url:"".concat(o,"?offuserId=").concat(t)})},previewVideo:s,imgHandle:function(e,t){if(!e)return[];var n=e.slice();return t&&t.length&&t.map((function(e){var t=e.width,o=e.height,i=e.cover,r={width:t,height:o,url:e.coverUrl,middlePicture:i};n.unshift(r)})),n},previewImg:function(e,t){if(t){var o=e.detail.itemIndex,i=t.imgList,r=t.detail.feedVideoList;if(n.log("[NOTE_DETAIL]预览图片"),i&&i.length){var c=i.slice();if(r&&r.length){if(c.shift(),0==o)return void s(t);o>=1&&(o-=1)}var a=c.map((function(e){return e.feedBigPicList||e.url}));wx.previewImage({current:a[o],urls:a})}}},isNotchScreen:function(){var e=wx.getSystemInfoSync()||{},t=!1;return e.model&&-1!=e.model.indexOf("iPhone")&&e.statusBarHeight>20&&(t=!0),t},getTestDomain:function(e){return(e||"").replace("dianping","51ping")},getHeaderTop:function(e){return new Promise((function(t){var n=wx.getMenuButtonBoundingClientRect(),o=n.top+n.height;e.setData({headerTop:o}),t(o)}))},enureLogin:function(){return new Promise((function(e){var t=getApp().userData.dpAccessToken;t?(console.log("=======================> 已登录，获取读取 token"),e(t)):getApp().bridge.login().then((function(t){console.log("=======================> 登录完成"),e(t.token)})).catch((function(t){var n="[DISH_LOGIN]登录失败err: ".concat(JSON.stringify(t));r(n),console.log("=======================> 登录失败"),e("")}))}))},throttle:function(e,t){var n,o,i;return function(){for(var r=this,c=arguments.length,a=new Array(c),s=0;s<c;s++)a[s]=arguments[s];i=a,o?(clearTimeout(n),n=setTimeout((function(){e.apply(r,i),o=Date.now()}),t-(Date.now()-o))):(e.apply(r,a),o=Date.now())}},goToHome:c,getCX:function(){return new Promise((function(e){getApp().bridge.getFingerprint().then((function(t){n.log("[DISH]获取诚信值: ".concat(t)),e(t)})).catch((function(t){r("[DISH]获取诚信值失败: ".concat(t.stack)),e("")}))}))},apiLog:function(e,t){try{if(t&&t.code&&200!==t.code){if(t.msg)switch(t.code){case 1003:case 1004:case 2e3:case 2001:case 2002:case 2003:case 2004:case 3e3:case 3001:case 3002:case 3003:a(t.msg)}var n="[".concat(e,"]|CODE"),o=JSON.stringify(t);r(n,{name:n,msg:o,category:"apiError",level:"warn"})}}catch(e){r("dishListPage apiLog error",e)}},showNum:function(e){return e<9999?e:(e/1e4).toFixed(1)+"w"},apiError:function(e,t){try{if(t&&200!==t.statusCode){var n="[".concat(e,"]|STATUSCODE"),o=JSON.stringify(t);r(n,{name:n,msg:o,category:"apiError",level:"warn"})}}catch(e){r("dishListPage apiError error",e)}},upDishListStatus:function(t,n){if(t){var o=n&&n.length?n.find((function(e){return"全部"===e.category})):null;return o&&o.dishList?console.log("===================> 当前已选菜数据",JSON.stringify(o.dishList.map((function(e){return{dishName:e.dishName,quantity:e.quantity}})))):console.error("===================> 当前选菜数据为空"),t.map((function(t){var n=o&&o.dishList?o.dishList.find((function(e){return e.dishId===t.tagId})):null;return n?(t.choseDishMembers=n.choseDishMembers,t.quantity=n.quantity,t.userNameText=n.userNameText,t.userNumText=n.userNumText):(t.choseDishMembers=null,t.quantity=0,t.userNameText="",t.userNumText=""),e({},t)}))}return t},updishesAndMembers:function(e,t){if(e){var n=e.dishes;n&&n.length&&n.forEach((function(e){e.dishList&&e.dishList.forEach((function(e){if(e.tagId=e.dishId,e.tagName=e.dishName,e.userNameText="",e.userNumText="",e.choseDishMembers&&e.choseDishMembers.length){var n=e.choseDishMembers.find((function(e){return e.userId===t})),o=e.choseDishMembers.filter((function(e){return e.userId!==t}));n?(e.userNameText="我",o.length&&(o.forEach((function(t,n){var o=t.nickname;e.userNameText+="、".concat(o)})),e.userNumText+="等".concat(o.length+1,"人")),e.userNumText+="选的菜"):o.length&&(o.forEach((function(t,n){var o=t.nickname;e.userNameText+=n>0?"、":""+o})),o.length>1&&(e.userNumText+="等".concat(o.length,"人")),e.userNumText+="选的菜")}}))}))}},refreshPage:function(){var e=getCurrentPages(),t=e[e.length-1],n=t.route,o=t.options,i=Object.keys(o).map((function(e){return"".concat(e,"=").concat(o[e])})).join("&"),r="/".concat(n,"?").concat(i);wx.redirectTo({url:r})},timeline:l,gotoMenuPage:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:4,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;if(e&&e.data){var o=e.data,r=o.shopId,c=o.shopUuid,a=o.mealMeetupId,s=a;/^\d+$/.test(n)&&0!==Number(n)&&(s=n);var u="/packages/dish/pages/menu/menu?shopId=".concat(r,"&shopUuid=").concat(c,"&source=dish-list&mealMeetupId=").concat(s);clearTimeout(i),i=setTimeout((function(){getApp().navigation.redirectTo({url:u})}),t)}}}; 
 			}); 
		__wxRoute = 'packages/dish/components/custom-navigation-bar/custom-navigation-bar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/custom-navigation-bar/custom-navigation-bar.js';	define("packages/dish/components/custom-navigation-bar/custom-navigation-bar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("./getSystemInfo");Component({properties:{headerOpacity:{type:Number,value:0}},data:{system:{},isFirstPage:!1},lifetimes:{attached:function(){var e=1===getCurrentPages().length;this.setData({system:t.system,isFirstPage:e})}},methods:{tapBtn:function(){this.data.isFirstPage?wx.switchTab({url:"/pages/home/home"}):wx.navigateBack()}}}); 
 			}); 	require("packages/dish/components/custom-navigation-bar/custom-navigation-bar.js");
 		__wxRoute = 'packages/dish/components/dish-base-info/dish-base-info';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/dish-base-info/dish-base-info.js';	define("packages/dish/components/dish-base-info/dish-base-info.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../utils/lx.js").lx_dish_detail;require("../../../../framework/class_define/component_base.js")({properties:{dishDetailInfo:{type:Object,vaule:{}},shopId:{type:[String,Number],vaule:""},dishid:{type:Number,vaule:0}},methods:{onTapFlavor:function(){var s=this.data,i=s.shopId,a=s.dishid;e.dishBaseInfoFlavorMC(i,a)}}}); 
 			}); 	require("packages/dish/components/dish-base-info/dish-base-info.js");
 		__wxRoute = 'packages/dish/components/dish-bottom-bar/dish-bottom-bar';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/dish-bottom-bar/dish-bottom-bar.js';	define("packages/dish/components/dish-bottom-bar/dish-bottom-bar.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../framework/class_define/component_base.js"),t=require("../../utils/constant.js").DISH_USER_EVENT,i=require("../../utils/utils.js").showToast,s=require("../../utils/pike.js").getPikeData,n=require("../../utils/lx.js").lx_dish_detail;e({properties:{dishDetailInfo:{type:Object,vaule:null},isPhoneX:{type:Boolean,vaule:!1},dishid:{type:Number,vaule:0},meetupType:{type:Number,vaule:0},mealMeetupId:{type:Number,vaule:0},shopId:{type:String,vaule:""},shopUuid:{type:String,vaule:""}},data:{quantity:0,intentionType:0,intentionTypeMsg:"",userNameText:"",userNumText:"",choseDishMembers:null},ready:function(){if(this.data.mealMeetupId){n.dishBottomBarAddORDelMV(),getApp().env.register(t.PIKE_MESSAGE_EVENT,this.pikeMessageFilter,this),this.setData({intentionType:this.data.meetupType});var e=s();this.updateState(e)}},detached:function(){this.data.mealMeetupId&&getApp().env.unregister(t.PIKE_MESSAGE_EVENT,this.pikeMessageFilter,this)},methods:{onTapDishPraise:function(){this.triggerEvent("onpraise")},onTapDishCollect:function(){this.triggerEvent("oncollect")},onTapAdd:function(){var e=this.data,t=e.intentionType;e.intentionTypeMsg;t<5&&this.triggerEvent("onmemberchoosedish",{operationtype:1})},onTapCut:function(){var e=this.data,t=e.intentionType;e.intentionTypeMsg;t<5&&this.triggerEvent("onmemberchoosedish",{operationtype:2})},updateState:function(e){var t=this;if(e&&e.dishes&&e.dishes&&e.dishes.length){var i=e.dishes.find((function(e){return"全部"===e.category}));if(i&&i.dishList){var s=i.dishList.find((function(e){return e.dishId===t.data.dishid}));if(s)return void this.setData({quantity:s.quantity,choseDishMembers:s.choseDishMembers,userNameText:s.userNameText,userNumText:s.userNumText})}}this.setData({quantity:0,choseDishMembers:null})},pikeMessageFilter:function(e,t,s,n){console.log("pikeMessageFilter ============>");var a="";switch(t.msgType){case"chooseDish":case"joinOrQuitMeetup":n.updateState(t);break;case"submitMenu":i(a="发起者已生成菜单"),n.setData({intentionType:5,intentionTypeMsg:a});var o=n.data,r=o.shopId,u=o.shopUuid,p=o.mealMeetupId,h="/packages/dish/pages/menu/menu?shopId=".concat(r,"&shopUuid=").concat(u,"&source=dish-list&mealMeetupId=").concat(p);getApp().navigation.redirectTo({url:h});break;case"dismissMeetup":i(a="发起者已解散选菜局"),n.setData({intentionType:5,intentionTypeMsg:a});break;case"expired":i(a="选菜局仅保留24小时"),n.setData({intentionType:5,intentionTypeMsg:a})}}}}); 
 			}); 	require("packages/dish/components/dish-bottom-bar/dish-bottom-bar.js");
 		__wxRoute = 'packages/dish/components/dish-img-swiper/dish-img-swiper';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/dish-img-swiper/dish-img-swiper.js';	define("packages/dish/components/dish-img-swiper/dish-img-swiper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../utils/lx.js").lx_dish_detail;require("../../../../framework/class_define/component_base.js")({properties:{picList:{type:Array,vaule:[]},isDefaultImg:{type:Boolean,vaule:!1}},methods:{onChangeSwiperBox:function(a){var r=a.detail.current;0===r?e.headMaxImgFirstMV():e.headMaxImgOtherMV(r)},onTapSwiperItem:function(a){var r=a.currentTarget.dataset.index;0===r?e.headMaxImgFirstMC():e.headMaxImgOtherMC(r)}}}); 
 			}); 	require("packages/dish/components/dish-img-swiper/dish-img-swiper.js");
 		__wxRoute = 'packages/dish/components/dish-list-bottom/dish-list-bottom';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/dish-list-bottom/dish-list-bottom.js';	define("packages/dish/components/dish-list-bottom/dish-list-bottom.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../framework/class_define/component_base.js"),t=require("../../utils/lx.js").lx_dish_select;e({properties:{dishDetailInfo:{type:Object,vaule:null},showDishModal:{type:Boolean,vaule:!1},chosenDishCount:{type:Number,vaule:0},shopId:{type:[String,Number],vaule:""},shopUuid:{type:String,vaule:0},showTop:{type:Boolean,value:!1},isPhoneX:{type:Boolean,vaule:!1},organizerFlag:{type:Boolean,vaule:!1},dishes:{type:Array,vaule:[]},intentionType:{type:Number,vaule:0},memberCount:{type:Number,vaule:0}},observers:{dishes:function(e){var a=this.data.selectTapIndex;this.updateState(a,e);var s=this.data,n=(s.showDishModal,s.shopId);e&&e.length&&n&&(this.shopingCarEntryMv||(this.shopingCarEntryMv=!0,t.shopingCarEntryMv(n)),this.createMenuBtnMv||(this.createMenuBtnMv=!0,t.createMenuBtnMv(n)))},showDishModal:function(e){var a=this.data,s=a.dishes,n=a.shopId;e&&s&&s.length>1&&s.forEach((function(e){t.shopingCarAreaFilterTabMv(e.category,n)}))}},data:{selectTapIndex:0,showDishList:!1},methods:{onTapShowMenuList:function(){},onTapCreateMenu:function(){t.createMenuBtnMc(this.data.shopId),this.triggerEvent("onupdatemodalstatus",{showModalType:4})},onTapDishCount:function(){t.shopingCarEntryMc(this.data.shopId),t.shopingCarAreaMv(this.data.shopId),this.triggerEvent("ondishcount")},onTapDishCategory:function(e){var a=e.currentTarget.dataset,s=a.index,n=a.category,i=this.data,o=i.dishes,h=i.shopId;this.updateState(s,o),t.shopingCarAreaFilterTabMc(n,h)},updateState:function(e,t){var a=null,s=0;t&&t[e]?(a=t[e].dishList,s=e):0!==e&&t[0]&&(a=t[0].dishList,s=0),this.setData({selectTapIndex:s,dishList:a})},onTapDetail:function(e){this.triggerEvent("ondetail",e.detail)}}}); 
 			}); 	require("packages/dish/components/dish-list-bottom/dish-list-bottom.js");
 		__wxRoute = 'packages/dish/components/dish-list-dialog/dish-list-dialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/dish-list-dialog/dish-list-dialog.js';	define("packages/dish/components/dish-list-dialog/dish-list-dialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../framework/class_define/component_base.js"),t=require("../../utils/lx.js").lx_dish_select;e({properties:{popularityDishPromt:{type:String,vaule:""},showModalType:{type:Number,vaule:0},mealMeetupId:{type:Number,vaule:0},dishShopInfo:{type:Object,vaule:null}},observers:{"showModalType, mealMeetupId":function(e,o){if(e>1&&o&&this.data.dishShopInfo){var a=this.data.dishShopInfo.shopIdL;3===e?t.changeMeetupDialogMv(a,o):4===e?t.createMeetupDialogMv(a,o):5===e&&t.peopleBeyondBoredDialogMv(a,o)}}},methods:{hideModal:function(e){this.triggerEvent("onupdatemodalstatus",{showModalType:0})},onTapJoinMeetup:function(e){var o=this.data,a=o.dishShopInfo,i=o.mealMeetupId;if(a&&i){var n=a.shopIdL;t.changeMeetupDialogMc("加入",n,i)}this.triggerEvent("onjoinmeetup")},onTapResetMeetup:function(e){var o=this.data,a=o.dishShopInfo,i=o.mealMeetupId;if(a&&i){var n=a.shopIdL;t.changeMeetupDialogMc("不加入",n,i)}this.triggerEvent("onresetmeetup")},onTapCreateMenu:function(e){var o=e.currentTarget.dataset.type,a=this.data,i=a.dishShopInfo,n=a.mealMeetupId;if(i&&n){var r=i.shopIdL;t.createMeetupDialogMc("1"===o?"生成":"再看看",r,n)}"1"===o?this.triggerEvent("onsubmitmenu"):this.triggerEvent("onupdatemodalstatus",{showModalType:0})},onTapBeyondBorder:function(){this.triggerEvent("onbeyondborder")}}}); 
 			}); 	require("packages/dish/components/dish-list-dialog/dish-list-dialog.js");
 		__wxRoute = 'packages/dish/components/dish-list-item/dish-list-item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/dish-list-item/dish-list-item.js';	define("packages/dish/components/dish-list-item/dish-list-item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=getApp().induction.LX,t=require("../../utils/constant").LX_DISH_LIST_BID,a=require("../../../../framework/class_define/component_base.js"),i=require("../../utils/lx.js").lx_dish_select;a({properties:{card:{type:Object,vaule:null},cardIndex:{type:Number,vaule:0},shopId:{type:[String,Number],vaule:""},shopUuid:{type:String,vaule:0},showTop:{type:Boolean,value:!1},isCart:{type:Boolean,value:!1},intentionType:{type:Number,vaule:0},memberCount:{type:Number,vaule:0}},ready:function(){this.cardIntersectionObserver()},detached:function(){this.cardObserver&&this.cardObserver.disconnect()},methods:{onTapDishPraise:function(e){this.triggerEvent("onpraise",{dishid:e.currentTarget.dataset.dishid,recommend:e.currentTarget.dataset.recommend,dishname:e.currentTarget.dataset.dishname})},onTapDishCollect:function(e){this.triggerEvent("oncollect",{dishid:e.currentTarget.dataset.dishid,dishCollectStatus:e.currentTarget.dataset.dishcollectstatus})},cardIntersectionObserver:function(){var a=this;try{this.cardObserver||(this.cardObserver=this.createIntersectionObserver({observeAll:!1}).relativeToViewport()),this.haveCardObserved||(this.cardObserver.observe(".dish-item",(function(d){if(d&&d.boundingClientRect.top>0&&a.data.card){var s=a.data.card.tagId,r=a.data.cardIndex;-1===a.data.intentionType?(e.moduleView(t.CARD_MV,{custom:{dish_id:s},index:a.data.cardIndex}),e.moduleView(t.CARD_MV,{custom:{dish_id:s,shop_id:a.data.shopId,shopuuid:a.data.shopUuid,user_id:getApp().userData.userId||""}}),e.moduleView(t.EAT_MV,{custom:{dish_id:s,shop_id:a.data.shopId,user_id:getApp().userData.userId||""}})):(i.listDishItemShopMv(s,r),a.data.memberCount&&i.listDishItemAddOrDelMv(a.data.shopId),a.data.isCart&&i.shopingCarAreaShopItemMv(a.data.shopId,s)),a.cardObserver.disconnect()}})),this.haveCardObserved=!0)}catch(e){console.log("cardObserver 失败:",e)}},onTapDetail:function(){var e=this.data,t=e.cardIndex,a=e.isCart,i=e.card,d=i.tagId,s=i.tagName,r=i.quantity;this.triggerEvent("ondetail",{quantity:r,index:t,dishid:d,dishname:s,isCart:a})},onTapAdd:function(){var e=this.data,t=e.card,a=t.tagId,d=t.tagName,s=e.isCart;e.intentionType<5&&(this.triggerEvent("onmemberchoosedish",{dishid:a,dishname:d,operationtype:1},{bubbles:!0,composed:!0}),s?i.shopingCarAreaShopItemAddOrDelMc(this.data.shopId,1):i.listDishItemAddOrDelMc(this.data.shopId,1))},onTapCut:function(){var e=this.data,t=e.card,a=t.tagId,d=t.tagName,s=e.isCart;e.intentionType<5&&(this.triggerEvent("onmemberchoosedish",{dishid:a,dishname:d,operationtype:2},{bubbles:!0,composed:!0}),s?i.shopingCarAreaShopItemAddOrDelMc(this.data.shopId,0):i.listDishItemAddOrDelMc(this.data.shopId,0))}}}); 
 			}); 	require("packages/dish/components/dish-list-item/dish-list-item.js");
 		__wxRoute = 'packages/dish/components/dish-list-tab/dish-list-tab';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/dish-list-tab/dish-list-tab.js';	define("packages/dish/components/dish-list-tab/dish-list-tab.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../framework/class_define/component_base.js"),t=(require("../../utils/utils.js").showToast,require("../../utils/constant").LX_DISH_LIST_BID),o=require("../../utils/lx.js").lx_dish_select;e({properties:{dishCategoryList:{type:Array,vaule:[]},intentionType:{type:Number,vaule:-1},categoryid:{type:Number,vaule:0},isSelectDishPage:{type:Boolean,vaule:!1},mealMeetupId:{type:Number,vaule:0},memberCount:{type:Number,vaule:0},dishShopInfo:{type:Object,vaule:null},online:{type:Boolean,vaule:!1},showMealMeetup:{type:Boolean,vaule:!1},members:{type:Array,vaule:[]}},observers:{"intentionType, memberCount":function(e,t){if(1===t&&this.data.dishShopInfo){var r=this.data.dishShopInfo.shopIdL;0!==e||this.topButtonBtnMv||(this.topButtonBtnMv=!0,o.topButtonBtnMv(r)),this.tabTapIconMv||(this.tabTapIconMv=!0,o.tabTapIconMv(r))}}},ready:function(){var e=this;setTimeout((function(){e.promoItemIntersectionObserver()}),1500)},methods:{onTapTip:function(e){this.triggerEvent("onclicktip")},switchCategory:function(e){var t=e.currentTarget.dataset,o=t.categoryid,r=t.categoryname;this.triggerEvent("onswitchcategory",{categoryid:o,categoryname:r})},onTapCreateMeetup:function(){this.triggerEvent("oncreatemeetup")},onTapOpenCurrentMeetup:function(){this.triggerEvent("opecurrentmeetup")},onTapInviteBtn:function(){var e=this.data,t=(e.intentionType,e.dishShopInfo);t&&o.topButtonBtnMc(t.shopIdL),console.log("==================邀请=================")},promoItemIntersectionObserver:function(){var e=this;try{if(this.promoItemObserver||(this.promoItemObserver=this.createIntersectionObserver({observeAll:!0}).relativeToViewport(),this.havePromoItemSendMV={}),!this.havePromoItemObserved){var r=getApp().induction.LX;this.promoItemObserver.observe(".dish-cate-item",(function(n){var i=n.dataset.index;if(n&&n.boundingClientRect.top>0&&e.data.dishCategoryList.length&&!e.havePromoItemSendMV[i]&&e.data.dishShopInfo){var a=e.data.dishShopInfo.shopIdL;e.havePromoItemSendMV[i]=!0;var s=n.dataset.categoryname,p=getApp().userData.userId||"";e.data.mealMeetupId?o.listFilterTabMv(s,a,p):r.moduleView(t.TAB_MV,{title:s,custom:{user_id:p,shop_id:a}})}})),this.havePromoItemObserved=!0}}catch(e){console.log("promoItemObserver 失败:",e)}}}}); 
 			}); 	require("packages/dish/components/dish-list-tab/dish-list-tab.js");
 		__wxRoute = 'packages/dish/components/dish-review-list/dish-review-list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/dish-review-list/dish-review-list.js';	define("packages/dish/components/dish-review-list/dish-review-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../utils/lx.js").lx_dish_detail;require("../../../../framework/class_define/component_base.js")({properties:{reviewInfo:{type:Object,vaule:null},shopId:{type:[String,Number],vaule:""},shopUuid:{type:String,vaule:0}},methods:{onTapDealCard:function(a){var t=a.currentTarget.dataset,i=t.dealid,r=t.dealname,d=a.target.dataset.type,s=this.data,o=s.shopId,n=s.shopUuid;if(n&&i){"buy"===d?e.dishTuanItemBuyMC(i):e.dishTuanItemMC(o,i,r);var l="/packages/msdeal/pages/deal-detail/deal-detail?dealGroupId=".concat(i,"&shopUuid=").concat(n);getApp().navigation.forwardTo({url:l})}},onTapShowMoreReview:function(){this.triggerEvent("onshowallreview")}}}); 
 			}); 	require("packages/dish/components/dish-review-list/dish-review-list.js");
 		__wxRoute = 'packages/dish/components/dish-shop-info/dish-shop-info';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/dish-shop-info/dish-shop-info.js';	define("packages/dish/components/dish-shop-info/dish-shop-info.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var o=require("../../utils/lx.js").lx_dish_detail;require("../../../../framework/class_define/component_base.js")({properties:{dishShopInfo:{type:Object,vaule:null}},data:{starStyle:{},textStyle:{marginLeft:"4rpx",marginRight:"20rpx"}},methods:{onTapDishShop:function(){var t=this.data.dishShopInfo,e=t.shopIdL,i=t.shopUuid;if(o.dishShopInfoItemMC(),i&&e){var a="/pages/poi/poi?shopUuid=".concat(i,"&shopId=").concat(e);getApp().navigation.forwardTo({url:a})}}}}); 
 			}); 	require("packages/dish/components/dish-shop-info/dish-shop-info.js");
 		__wxRoute = 'packages/dish/components/dish-tuan-list/dish-tuan-list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/dish-tuan-list/dish-tuan-list.js';	define("packages/dish/components/dish-tuan-list/dish-tuan-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../utils/lx.js").lx_dish_detail;require("../../../../framework/class_define/component_base.js")({properties:{dishDealInfo:{type:Object,vaule:null},shopId:{type:[String,Number],vaule:""},shopUuid:{type:String,vaule:0}},methods:{onTapDealCard:function(a){var t=a.currentTarget.dataset,l=t.dealid,d=t.dealname,s=a.target.dataset.type,i=this.data,o=i.shopId,r=i.shopUuid;if(r&&l){"buy"===s?e.dishTuanItemBuyMC(l):e.dishTuanItemMC(o,l,d);var n="/packages/msdeal/pages/deal-detail/deal-detail?dealGroupId=".concat(l,"&shopUuid=").concat(r);getApp().navigation.forwardTo({url:n}),console.log(l)}},onTapShowAllDeal:function(){this.triggerEvent("onshowalldeal")}}}); 
 			}); 	require("packages/dish/components/dish-tuan-list/dish-tuan-list.js");
 		__wxRoute = 'packages/dish/components/review-dish/review-dish';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/review-dish/review-dish.js';	define("packages/dish/components/review-dish/review-dish.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../framework/mtdp_bucket/utils/lx_adaptor.js"),t=require("../../../../framework/mtdp_bucket/utils/logan_adaptor.js"),o=require("../../../../framework/class_define/component_base.js"),a="b_8khz6xhm";o({properties:{reviewDish:{type:Array},lxData:{type:Object},shopId:{type:Number},shopUuid:{type:String},needLogin:{type:Boolean,value:!1}},data:{},ready:function(){},moved:function(){},detached:function(){},methods:{torecommend:function(o){t.log("跳转推荐菜");var n,r=o.currentTarget.dataset.shopid,i=o.currentTarget.dataset.shopuuid,c=o.currentTarget.dataset.id;e.moduleClick(a,this.data.lxData);var d=function(){n=i?"https://m.dianping.com/shop/".concat(i,"/dish").concat(c,"?msource=mina_food"):"https://m.dianping.com/shop/".concat(r,"/dish").concat(c,"?msource=mina_food");try{getApp().navigation.forwardTo({url:"/pages/webview/webview?url=".concat(encodeURIComponent(n))})}catch(e){t.log("跳转推荐菜: ".concat(JSON.stringify(e))),console.log("打开推荐菜详情页失败:"+JSON.stringify(e))}};this.data.needLogin?getApp().bridge.login().then(d):d()}}}); 
 			}); 	require("packages/dish/components/review-dish/review-dish.js");
 		__wxRoute = 'packages/dish/components/shop-card-open/shop-card-open';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/shop-card-open/shop-card-open.js';	define("packages/dish/components/shop-card-open/shop-card-open.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var o=require("../../../../framework/class_define/component_base.js"),e=require("../../utils/lx.js"),t=e.lx_dish_select,a=e.lx_dish_menu;o({properties:{dishShopInfo:{type:Object,vaule:null},actionType:{type:Number,vaule:1}},data:{starStyle:{},textStyle:{marginLeft:"4rpx",marginRight:"20rpx"}},ready:function(){var o=this.data.dishShopInfo.shopIdL;1===this.data.actionType?t.openShopMv(o):a.openShopMv(o)},methods:{onTapDishShop:function(){var o=this.data.dishShopInfo,e=o.shopIdL,p=o.shopUuid;if(p&&e){1===this.data.actionType?t.openShopMc(e):a.openShopMc(e);var i="/pages/poi/poi?shopUuid=".concat(p,"&shopId=").concat(e);getApp().navigation.forwardTo({url:i})}}}}); 
 			}); 	require("packages/dish/components/shop-card-open/shop-card-open.js");
 		__wxRoute = 'packages/dish/components/shop-review/shop-review';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/shop-review/shop-review.js';	define("packages/dish/components/shop-review/shop-review.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../utils/lx.js").lx_dish_detail;require("../../../../framework/class_define/component_base.js")({behaviors:[],properties:{reviewInfo:{type:Object,vaule:{}},pageName:{type:String},lastReview:{type:Boolean}},data:{},ready:function(){var a=this.data.reviewInfo;a&&e.dishReviewItemMV(a.reviewId)},moved:function(){},detached:function(){},pageLifetimes:{},methods:{onTapReviewDetail:function(a){var t=this,i=a.currentTarget.dataset.reviewid;e.dishReviewItemMC(i);var o=function(){t.gotoReviewDetail(i)};getApp().userData.dpAccessToken?o():getApp().bridge.login().then((function(){res.token&&o()})).catch((function(){console.log("用户取消登录")}))},gotoReviewDetail:function(e){var a="/packages/notedetail/pages/index/index?noteId=".concat(e,"&bType=10&rMode=1&fType=1");getApp().navigation.forwardTo({url:a})},navToPersonal:function(){var e=this.data,a=e.reviewInfo,t=e.pageName,i=a.user.userId,o="/packages/user/pages/personal/personal?offuserId=".concat(void 0===i?"":i,"&msource=").concat(t);getApp().navigation.forwardTo({url:o})}}}); 
 			}); 	require("packages/dish/components/shop-review/shop-review.js");
 		__wxRoute = 'packages/dish/components/wxml-to-canvas/miniprogram_dist/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/components/wxml-to-canvas/miniprogram_dist/index.js';	define("packages/dish/components/wxml-to-canvas/miniprogram_dist/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../@babel/runtime/helpers/Objectvalues");var e=require("../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),t=require("../../../../../@babel/runtime/helpers/createClass"),r=require("../../../../../@babel/runtime/helpers/classCallCheck"),n=require("../../../../../@babel/runtime/helpers/possibleConstructorReturn"),a=require("../../../../../@babel/runtime/helpers/getPrototypeOf"),i=require("../../../../../@babel/runtime/helpers/inherits"),o=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),u=require("../../../../../@babel/runtime/helpers/typeof");!function(e,t){if("object"===("undefined"==typeof exports?"undefined":u(exports))&&"object"===("undefined"==typeof module?"undefined":u(module)))module.exports=t();else if("function"==typeof define&&define.amd)define([],t);else{var r=t();for(var n in r)("object"===("undefined"==typeof exports?"undefined":u(exports))?exports:e)[n]=r[n]}}(window,(function(){return function(e){var t={};function r(n){if(t[n])return t[n].exports;var a=t[n]={i:n,l:!1,exports:{}};return e[n].call(a.exports,a,a.exports,r),a.l=!0,a.exports}return r.m=e,r.c=t,r.d=function(e,t,n){r.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:n})},r.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},r.t=function(e,t){if(1&t&&(e=r(e)),8&t)return e;if(4&t&&"object"===u(e)&&e&&e.__esModule)return e;var n=Object.create(null);if(r.r(n),Object.defineProperty(n,"default",{enumerable:!0,value:e}),2&t&&"string"!=typeof e)for(var a in e)r.d(n,a,function(t){return e[t]}.bind(null,a));return n},r.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return r.d(t,"a",t),t},r.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},r.p="",r(r.s=1)}([function(e,t){e.exports={hex:function(e){var t=null;return!/^#/.test(e)||7!==e.length&&9!==e.length?null!==(t=/^(rgb|rgba)\((.+)\)/.exec(e))?"#"+t[2].split(",").map((function(e,t){return e=e.trim(),1===(e=(e=3===t?Math.floor(255*parseFloat(e)):parseInt(e,10)).toString(16)).length&&(e="0"+e),e})).join(""):"#00000000":e},splitLineToCamelCase:function(e){return e.split("-").map((function(e,t){return 0===t?e:e[0].toUpperCase()+e.slice(1)})).join("")},compareVersion:function(e,t){e=e.split("."),t=t.split(".");for(var r=Math.max(e.length,t.length);e.length<r;)e.push("0");for(;t.length<r;)t.push("0");for(var n=0;n<r;n++){var a=parseInt(e[n],10),i=parseInt(t[n],10);if(a>i)return 1;if(a<i)return-1}return 0}}},function(e,t,r){var n=r(2),a=r(3).Widget,i=r(5).Draw,u=r(0).compareVersion;Component({properties:{width:{type:Number,value:400},height:{type:Number,value:300}},data:{use2dCanvas:!1},lifetimes:{attached:function(){var e=this,t=wx.getSystemInfoSync(),r=t.SDKVersion,n=t.pixelRatio,a=u(r,"2.9.2")>=0;this.dpr=n,this.setData({use2dCanvas:a},(function(){a?e.createSelectorQuery().select("#".concat("weui-canvas")).fields({node:!0,size:!0}).exec((function(t){var r=t[0].node,a=r.getContext("2d");r.width=t[0].width*n,r.height=t[0].height*n,a.scale(n,n),e.ctx=a,e.canvas=r})):e.ctx=wx.createCanvasContext("weui-canvas",e)}))}},methods:{renderToCanvas:function(e){var t=this;return s(o().mark((function r(){var s,u,c,l,f,d,h,p,v,m;return o().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(s=e.wxml,u=e.style,c=t.ctx,l=t.canvas,!(f=t.data.use2dCanvas)||l){r.next=6;break}return r.abrupt("return",Promise.reject(new Error("renderToCanvas: fail canvas has not been created")));case 6:return c.clearRect(0,0,t.data.width,t.data.height),d=n(s),h=d.root,p=new a(h,u),v=p.init(),t.boundary={top:v.layoutBox.top,left:v.layoutBox.left,width:v.computedStyle.width,height:v.computedStyle.height},m=new i(c,l,f),r.next=14,m.drawNode(v);case 14:if(f){r.next=17;break}return r.next=17,t.canvasDraw(c);case 17:return r.abrupt("return",Promise.resolve(v));case 18:case"end":return r.stop()}}),r)})))()},canvasDraw:function(e,t){return new Promise((function(r){e.draw(t,(function(){r()}))}))},canvasToTempFilePath:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=this.data.use2dCanvas;return new Promise((function(n,a){var i=e.boundary,o=i.top,s=i.left,u=i.width,c=i.height,l={x:s,y:o,width:u,height:c,destWidth:u*e.dpr,destHeight:c*e.dpr,canvasId:"weui-canvas",fileType:t.fileType||"png",quality:t.quality||1,success:n,fail:a};r&&(delete l.canvasId,l.canvas=e.canvas),wx.canvasToTempFilePath(l,e)}))}}})},function(e,t){e.exports=function(e){return e=(e=e.trim()).replace(/<!--[\s\S]*?-->/g,""),{declaration:t(),root:r()};function t(){if(a(/^<\?xml\s*/)){for(var e={attributes:{}};!i()&&!o("?>");){var t=n();if(!t)return e;e.attributes[t.name]=t.value}return a(/\?>\s*/),e}}function r(){var e=a(/^<([\w-:.]+)\s*/);if(e){for(var t,s={name:e[1],attributes:{},children:[]};!(i()||o(">")||o("?>")||o("/>"));){var u=n();if(!u)return s;s.attributes[u.name]=u.value}if(a(/^\s*\/>\s*/))return s;for(a(/\??>\s*/),s.content=function(){var e=a(/^([^<]*)/);return e?e[1]:""}();t=r();)s.children.push(t);return a(/^<\/[\w-:.]+>\s*/),s}}function n(){var e,t=a(/([\w:-]+)\s*=\s*("[^"]*"|'[^']*'|\w+)\s*/);if(t)return{name:t[1],value:(e=t[2],e.replace(/^['"]|['"]$/g,""))}}function a(t){var r=e.match(t);if(r)return e=e.slice(r[0].length),r}function i(){return 0==e.length}function o(t){return 0==e.indexOf(t)}}},function(e,o,s){var u=s(4),c=s(0).splitLineToCamelCase,l=function(e){function o(e){var t,i,s,u;return r(this,o),i=this,s=o,u=[e.style],s=a(s),(t=n(i,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){return!1}}()?Reflect.construct(s,u||[],a(i).constructor):s.apply(i,u))).name=e.name,t.attributes=e.attributes,t}return i(o,e),t(o)}(u),f=function(){function e(t,n){r(this,e),this.xom=t,this.style=n,this.inheritProps=["fontSize","lineHeight","textAlign","verticalAlign","color"]}return t(e,[{key:"init",value:function(){return this.container=this.create(this.xom),this.container.layout(),this.inheritStyle(this.container),this.container}},{key:"inheritStyle",value:function(e){var t=this,r=e.parent||null,n=e.children||{},a=e.computedStyle;r&&this.inheritProps.forEach((function(e){a[e]=a[e]||r.computedStyle[e]})),Object.values(n).forEach((function(e){t.inheritStyle(e)}))}},{key:"create",value:function(e){var t=this,r=(e.attributes.class||"").split(" ");r=r.map((function(e){return c(e.trim())}));var n={};r.forEach((function(e){Object.assign(n,t.style[e]||{})}));for(var a={name:e.name,style:n},i={},o=0,s=Object.keys(e.attributes);o<s.length;o++){var u=s[o],f=e.attributes[u],d=c(u);i[d]=""===f||"true"===f||"false"!==f&&f}i.text=e.content,a.attributes=i;var h=new l(a);return e.children.forEach((function(e){var r=t.create(e);h.add(r)})),h}}]),e}();e.exports={Widget:f}},function(e,t){e.exports=require("./widget-ui")},function(n,a){var i=function(){function n(e,t){var a=arguments.length>2&&void 0!==arguments[2]&&arguments[2];r(this,n),this.ctx=e,this.canvas=t||null,this.use2dCanvas=a}var a,i;return t(n,[{key:"roundRect",value:function(e,t,r,n,a){var i=!(arguments.length>5&&void 0!==arguments[5])||arguments[5],o=arguments.length>6&&void 0!==arguments[6]&&arguments[6];if(!(a<0)){var s=this.ctx;s.beginPath(),s.arc(e+a,t+a,a,Math.PI,3*Math.PI/2),s.arc(e+r-a,t+a,a,3*Math.PI/2,0),s.arc(e+r-a,t+n-a,a,0,Math.PI/2),s.arc(e+a,t+n-a,a,Math.PI/2,Math.PI),s.lineTo(e,t+a),o&&s.stroke(),i&&s.fill()}}},{key:"drawView",value:function(e,t){var r=this.ctx,n=e.left,a=e.top,i=e.width,o=e.height,s=t.borderRadius,u=void 0===s?0:s,c=t.borderWidth,l=void 0===c?0:c,f=t.borderColor,d=t.color,h=void 0===d?"#000":d,p=t.backgroundColor,v=void 0===p?"transparent":p;r.save(),l>0&&(r.fillStyle=f||h,this.roundRect(n,a,i,o,u)),r.fillStyle=v;var m=i-2*l,b=o-2*l,x=u-l>=0?u-l:0;this.roundRect(n+l,a+l,m,b,x),r.restore()}},{key:"drawImage",value:(i=s(o().mark((function e(t,r,n){var a=this;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e,i){var o=a.ctx,s=a.canvas,u=n.borderRadius,c=void 0===u?0:u,l=r.left,f=r.top,d=r.width,h=r.height;o.save(),a.roundRect(l,f,d,h,c,!1,!1),o.clip();var p=function(t){if(a.use2dCanvas){var r=s.createImage();r.onload=function(){o.drawImage(r,l,f,d,h),o.restore(),e()},r.onerror=function(){i(new Error("createImage fail: ".concat(t)))},r.src=t}else o.drawImage(t,l,f,d,h),o.restore(),e()},v=/^wxfile:\/\//.test(t),m=/^https?:\/\//.test(t);v?p(t):m?wx.downloadFile({url:t,success:function(e){200===e.statusCode?p(e.tempFilePath):i(new Error("downloadFile:fail ".concat(t)))},fail:function(){i(new Error("downloadFile:fail ".concat(t)))}}):i(new Error("image format error: ".concat(t)))}));case 2:case"end":return e.stop()}}),e)}))),function(e,t,r){return i.apply(this,arguments)})},{key:"drawText",value:function(t,r,n){var a=this.ctx,i=r.left,o=r.top,s=r.width,u=r.height,c=n.color,l=void 0===c?"#000":c,f=n.lineHeight,d=void 0===f?"1.4em":f,h=n.fontSize,p=void 0===h?14:h,v=n.textAlign,m=void 0===v?"left":v,b=n.verticalAlign,x=void 0===b?"top":b,w=n.backgroundColor,y=void 0===w?"transparent":w;if("string"==typeof d&&(d=Math.ceil(parseFloat(d.replace("em"))*p)),t&&!(d>u)){switch(a.save(),a.textBaseline="top",a.font="".concat(p,"px sans-serif"),a.textAlign=m,a.fillStyle=y,this.roundRect(i,o,s,u,0),a.fillStyle=l,m){case"left":break;case"center":i+=.5*s;break;case"right":i+=s}var g=a.measureText(t).width,k=Math.ceil(g/s)*d,C=Math.ceil((u-k)/2);switch(C<0&&(C=0),x){case"top":break;case"middle":o+=C;break;case"bottom":o+=2*C}var S=Math.ceil((d-p)/2);if(g<=s)a.fillText(t,i,o+S);else{var P,T=t.split(""),I=o,j="",M=e(T);try{for(M.s();!(P=M.n()).done;){var O=P.value,R=j+O;if(a.measureText(R).width>s){if(a.fillText(j,i,o+S),j=O,(o+=d)+d>I+u)break}else j=R}}catch(e){M.e(e)}finally{M.f()}o+d<=I+u&&a.fillText(j,i,o+S),a.restore()}}}},{key:"drawNode",value:(a=s(o().mark((function e(t){var r,n,a,i,s,u,c,l,f,d;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=t.layoutBox,n=t.computedStyle,a=t.name,i=t.attributes,s=i.src,u=i.text,"view"!==a){e.next=6;break}this.drawView(r,n),e.next=12;break;case 6:if("image"!==a){e.next=11;break}return e.next=9,this.drawImage(s,r,n);case 9:e.next=12;break;case 11:"text"===a&&this.drawText(u,r,n);case 12:c=Object.values(t.children),l=0,f=c;case 14:if(!(l<f.length)){e.next=21;break}return d=f[l],e.next=18,this.drawNode(d);case 18:l++,e.next=14;break;case 21:case"end":return e.stop()}}),e,this)}))),function(e){return a.apply(this,arguments)})}]),n}();n.exports={Draw:i}}])})); 
 			}); 	require("packages/dish/components/wxml-to-canvas/miniprogram_dist/index.js");
 		__wxRoute = 'packages/dish/pages/index/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/pages/index/index.js';	define("packages/dish/pages/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=getApp().induction.LX,i=require("../../utils/utils"),s=i.goToIndex,o=i.enureLogin,a=i.reportLog,n=i.goToHome,d=i.isNotchScreen,h=i.showNum,c=i.gotoMenuPage,u=(i.upDishListStatus,require("../../utils/ajax")),l=u.getDishShop,p=u.getDishList,r=u.setLike4List,m=u.setEat4List,g=u.checkUserIntention,f=u.setJoinMeetup,I=u.setCreateMeetup,M=u.setSubmitMenu,C=u.getMealMeetup,D=u.setMemberChooseDish,w=require("../../utils/constant"),v=w.LX_DISH_LIST_BID,T=w.DISH_USER_EVENT,S=w.USER_TYPE,L=require("../../utils/lx.js"),y=L.lx_dish_list,_=L.lx_dish_select,b=require("../../utils/pike.js"),U={data:{isError:!1,categoryid:-1,start:0,isPhoneX:!1,showModalType:0,currentUserId:-1,showModal:!1,showDishModal:!1,organizerFlag:!1,mealMeetupId:0,isSelectDishPage:!1,members:[],memberCount:0,intentionType:-1,online:!1,latestMealMeetupId:0,latestMealMeetupMembers:null,showShop:!1,showMealMeetup:!1,dishes:null,memberCountLimit:null,chosenDishCount:0,listView:{list:[],firstLoading:!0,showLoading:!1,isEnd:!1},dishShopInfo:null},onLoad:function(e){var i=this,a=e.shopId,c=e.shopUuid,u=e.source,p=e.mealMeetupId,r=void 0===p?0:p;if("0"!==r&&""!==r||(r=0),a&&c){console.log("===================> pagelist onLoad   shopId:".concat(a,", shopUuid:").concat(c,", source:").concat(u,", mealMeetupId: ").concat(r));var m="shop"===u?1:2,f=!1;/^\d+$/.test(r)&&r?(f=!0,_.pv(a,0),wx.setNavigationBarTitle({title:"大众点评·一起选菜"})):y.pv(a,m,c,u);var I="wxdishlist"===u&&!!r,M=d();this.setData({shopId:a,shopUuid:c,source:u,type:m,showShop:I,isPhoneX:M,mealMeetupId:r,isSelectDishPage:f}),o().then((function(t){t?(i.fetchData(),l(i,!0),g(i)):n()})),getApp().env.register(T.DISH_ITEM_CHANGE_EVENT,(function(e,s){if(e){var o=s.dishId,a=s.recommend,n=s.type,d=s.dishCollectStatus,c=i.data.listView.list||[];if(c=c.map((function(t){var e=t;return e.tagId==o&&(n===S.PRAISE?(e.isRecommend=a,e.recommendCount=a?t.recommendCount+1:t.recommendCount-1,e.recommendCountText=h(e.recommendCount)):(e.dishCollectStatus=d,e.dishCollectCount=1===d?t.dishCollectCount+1:t.dishCollectCount-1,e.dishCollectCountText=h(e.dishCollectCount))),e})),i.setData({"listView.list":c}),n===S.COLLECT){var u=i.data.dishCategoryList||[];u=u.map((function(e){return t(t({},e),{},{dishCount:-2===e.dishCategoryId?1===d?e.dishCount+1:e.dishCount-1:e.dishCount})})),i.setData({dishCategoryList:u})}}}))}else s()},onShow:function(){console.log("===================> pagelist onShow"),this.data.memberCount?C(this):g(this,!0)},onHide:function(){console.log("===================> pagelist onHide"),b.stop()},onPullDownRefresh:function(){this.setData({"listView.firstLoading":!0,"listView.showLoading":!1,"listView.list":[],"listView.listError":null,start:0}),this.fetchData();var t=this.data,e=t.memberCount;t.mealMeetupId&&e&&(g(this,!0),C(this,!0),b.start()),wx.stopPullDownRefresh()},onShareAppMessage:function(t){var e=this.data,i=e.shopId,s=e.shopUuid,o=e.dishShopInfo,a=e.mealMeetupId,n=e.memberCount,d="快来查看推荐菜～",h="packages/dish/pages/index/index?shopId=".concat(i,"&shopUuid=").concat(s);if(n>0&&(h+="&mealMeetupId=".concat(a),h+="&source=wxdishlist",d="快来跟我一起选菜吧！"),o){var c=o.shopName;c&&(d+="【".concat(c,"】"))}return n>0?{title:d,imageUrl:"https://img.meituan.net/dpmobile/53c0fffef7298370c7068f2295fb4e03187781.png.webp",path:h}:{title:d,path:h}},bindReload:function(){this.fetchData()},fetchData:function(){var t=this,e=[p(this)];Promise.all(e).then((function(t){})).catch((function(e){a("[DISH_LIST]获取推荐菜列表接口 catch:",e,!0),t.setData({isError:!0})}))},onTapLike:function(t){var i=t.detail,s=i.dishid,o=i.recommend,a=i.dishname;r(this,{dishid:s,recommend:o,dishname:a}),e.moduleClick(v.LIKE_MC,{custom:{dish_id:s,operation_type:o,shop_type:this.data.skaShop}})},onTapEat:function(t){var i=t.detail,s=i.dishid,o=i.dishCollectStatus;m(this,{dishid:s,dishCollectStatus:o}),e.moduleClick(v.EAT_MC,{custom:{dish_id:s,shop_id:this.data.shopId,shopuuid:this.data.shopUuid,user_id:getApp().userData.userId||""}})},switchCategory:function(t){var i=t.detail,s=i.categoryid,o=i.categoryname;this.setData({categoryid:s,"listView.list":[],"listView.isEnd":!0,"listView.firstLoading":!0,"listView.showLoading":!1,start:0}),this.fetchData();var a=this.data,n=a.shopId,d=a.shopUuid,h=o,c=n,u=getApp().userData.userId||"",l=d;this.data.mealMeetupId?_.listFilterTabMc(h,c,u):e.moduleClick(v.TAB_MC,{custom:{shop_id:c,user_id:u,shopuuid:l},title:h})},onTapCreateMeetup:function(){var t=this,e=this.data.shopId;y.selectDishBtnMC(1,e),I(this).then((function(e){if(e>0){t.setData({mealMeetupId:0,intentionType:0,showMealMeetup:!0,online:!0,isSelectDishPage:!1});var i=t.data,s=i.shopId,o=i.shopUuid,a="/packages/dish/pages/index/index?shopId=".concat(s,"&shopUuid=").concat(o,"&source=dish-list&mealMeetupId=").concat(e);getApp().navigation.forwardTo({url:a})}}))},subscribeLogin:function(t,e){var i=e.swapData;e.newData;"dpAccessToken"===e.field&&i===getApp().userData&&this.fetchData()},onUnload:function(){console.log("===================> pagelist onUnload"),this.promoItemObserver&&this.promoItemObserver.disconnect(),b.stop()},onReachBottom:function(){this.data.listView.isEnd||this.fetchData()},onTryAgain:function(){this.fetchData()},onException:function(){this.fetchData()},updateModalStatus:function(t){var e=t.detail.showModalType;this.setData({showModalType:e})},clickTip:function(t){var e=this.data,i=e.memberCount,s=e.dishShopInfo;if(s){var o=s.shopIdL;_.tabTapIconMc(o)}this.setData({showModalType:i?2:1})},onTapDetail:function(t){var i=t.detail,s=i.dishid,o=i.dishname,a=i.index,n=i.quantity,d=i.isCart,h=this.data,c=h.mealMeetupId,u=h.intentionType,l=h.dishShopInfo,p="/packages/dish/pages/detail/detail?shopId=".concat(this.data.shopId,"&shopUuid=").concat(this.data.shopUuid,"&dishid=").concat(s,"&dishname=").concat(o,"&source=dish-list&mealMeetupId=").concat(c,"&quantity=").concat(n,"&intentionType=").concat(u);c>0?(_.listDishItemShopMc(s,a),d&&l&&_.shopingCarAreaShopItemMc(l.shopIdL,s)):e.moduleClick(v.CARD_MC,{dish_id:s,index:a}),getApp().navigation.forwardTo({url:p})},clickDishCount:function(){var t=this.data,e=t.showDishModal,i=t.mealMeetupId;this.setData({showDishModal:!e}),i&&C(this,!0)},clickJoinMeetup:function(){this.setData({showModalType:0}),f(this)},opeCurrentMeetup:function(){var t=this.data,e=t.shopId,i=t.shopUuid,s=t.mealMeetupId,o=t.latestMealMeetupId,a="/packages/dish/pages/index/index?shopId=".concat(e,"&shopUuid=").concat(i,"&source=dish-list&mealMeetupId=").concat(s||o);getApp().navigation.forwardTo({url:a})},clickResetMeetup:function(){var t=this,e=this.data.latestMealMeetupId;this.setData({showModalType:0,mealMeetupId:e},(function(){g(t)}))},clickBeyondBorder:function(){var t=this.data,e=t.shopId,i=t.shopUuid,s="/packages/dish/pages/index/index?shopId=".concat(e,"&shopUuid=").concat(i,"&source=dish-list");getApp().navigation.redirectTo({url:s})},onTapMemberChooseDish:function(t){var e=t.detail,i=e.dishid,s=e.dishname,o=e.operationtype;D(this,i,s,o,1)},clickSubmitMenu:function(){var t=this.data,e=t.intentionType;t.shopId,t.shopUuid,t.mealMeetupId;6!==e?M(this):c(this)}};getApp().framework.pageBase(U); 
 			}); 	require("packages/dish/pages/index/index.js");
 		__wxRoute = 'packages/dish/pages/detail/detail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/pages/detail/detail.js';	define("packages/dish/pages/detail/detail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../utils/utils"),o=t.isNotchScreen,i=t.getHeaderTop,a=t.enureLogin,s=t.goToIndex,n=t.goToHome,h=t.throttle,r=require("../../utils/ajax"),d=r.getDishDeal,l=r.getDishDetail,c=r.getDishShop,p=r.getDishReview,u=r.setDishPraise,f=r.setDishCollect,v=r.setMemberChooseDish,D=require("../../utils/lx.js").lx_dish_detail,g=require("../../utils/pike.js"),I={data:{shopId:"",shopUuid:"",dishid:"",dishname:"",selectdish:"",source:"",isError:!1,isPhoneX:!1,headerOpacity:0,mealMeetupId:0,viewTop:0,headerTop:0,tabIndex:0,dishDetailInfo:null,dishShopInfo:null,dishDealInfo:null,reviewInfo:null,intentionType:-1},onLoad:function(e){var t=this;console.log("===================> pageDetail onLoad");var i=e.shopId,h=void 0===i?"":i,r=e.shopUuid,d=void 0===r?"":r,l=e.dishid,c=void 0===l?0:l,p=e.dishname,u=void 0===p?"":p,f=e.selectdish,v=void 0===f?"true":f,g=e.source,I=void 0===g?"":g,T=e.mealMeetupId,m=void 0===T?0:T,w=e.intentionType,S=void 0===w?0:w;if(c=parseInt(c||"0"),m=parseInt(m||"0"),S=parseInt(S||"0"),console.log("---------打印 URL 参数：-------",JSON.stringify(e)),h&&d&&c&&u){D.pv(d,c,I);var M=o();this.setData({isPhoneX:M,shopId:h,shopUuid:d,dishid:c,dishname:u,selectdish:v,source:I,mealMeetupId:m,intentionType:S}),a().then((function(e){e?(console.log("=======================>登录成功，请求数据"),t.fetchData()):(console.log("=======================>登录失败，跳首页"),n())}))}else s()},onReady:function(){i(this)},onShow:function(){console.log("===================> pageDetail onShow");var e=this.data.mealMeetupId;e&&g.init(e)},onHide:function(){console.log("===================> pageDetail onHide"),g.stop()},onScroll:function(e){var t=e.detail.scrollTop;this.customNavHandle(this,t)},customNavHandle:h((function(e,t){e.scrollTimerLock=!0;var o=e.data,i=o.headerTop,a=t/i>=1?1:t/i<.2?0:t/i;o.headerOpacity!==a&&(console.log("---------headerOpacity-------",a),e.setData({headerOpacity:a}))}),200),onShareAppMessage:function(){D.headShareMC();var e="";this.data.dishShopInfo&&(e="【".concat(this.data.dishShopInfo.shopName,"】"));var t=this.data,o=t.shopId,i=t.shopUuid,a=t.dishid,s=t.dishname,n="packages/dish/pages/detail/detail?shopId=".concat(o,"&shopUuid=").concat(i,"&dishid=").concat(a,"&dishname=").concat(s,"&source=miniprogramshare");return{title:"".concat(s,"菜看起来很好吃～").concat(e),imageUrl:"",path:n}},fetchData:function(){var e=this,t=[l(this,!0),d(this,!0),c(this,!0),p(this,{start:0})];Promise.all(t).then((function(e){})).catch((function(t){reportLog("[DISH_DETAIL]获取推荐菜详情接口 catch:",t,!0),e.setData({isError:!0})}))},onTapAnchorPoint:function(e){var t=e.currentTarget.dataset,o=t.areaid,i=t.index,a=this.data,s=a.headerTop,n=a.viewTop,h=this;this.setData({tabIndex:parseInt(i)},(function(){var e=wx.createSelectorQuery();e.select(o).boundingClientRect(),e.select("#scrollView").scrollOffset(),e.exec((function(e){var t=e[0].top+e[1].scrollTop-s-45;n!==t&&(console.log("==========",o,t),h.setData({viewTop:t}))}))}))},onTapShowMoreReview:function(){var e=this.data.reviewInfo;e&&!e.isEnd&&(D.dishReviewMoreMC(),p(this,{start:e.nextStart}))},onTapShowAllDeal:function(){var t=this.data.dishDealInfo;D.dishTuanMoreMC(),this.setData({dishDealInfo:e(e({},t),{},{showAll:!t.showAll})})},onTapDishPraise:function(){u(this)},onTapDishCollect:function(){f(this)},subscribeLogin:function(e,t){var o=t.swapData;t.newData;"dpAccessToken"===t.field&&o===getApp().userData&&this.fetchData()},onTapMemberChooseDish:function(e){var t=e.detail.operationtype,o=this.data,i=o.dishid,a=o.dishname;D.dishBottomBarAddORDelMC(t),v(this,i,a,t,2)},onUnload:function(){console.log("===================> pageDetail onUnload"),g.stop()}};getApp().framework.pageBase(I); 
 			}); 	require("packages/dish/pages/detail/detail.js");
 		__wxRoute = 'packages/dish/pages/menu/menu';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/dish/pages/menu/menu.js';	define("packages/dish/pages/menu/menu.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";getApp().induction.LX;var e=require("../../utils/utils.js"),t=e.goToIndex,o=e.isNotchScreen,s=require("../../utils/ajax.js"),n=s.getDishShop,a=s.getQueryMenu,i=require("../../utils/lx.js").lx_dish_menu,c=require("../../utils/canvastemplate.js"),h=c.getWxml,u=c.getStyle,r=(require("../../utils/constant.js").LX_DISH_MENU_BID,{data:{isPhoneX:!1,showShop:!0,shopName:"",startTime:"",members:null,dishList:null,dishShopInfo:null,canvasWidth:0,canvasHeight:0},onLoad:function(e){var s=e.shopId,c=e.shopUuid,h=e.source,u=e.mealMeetupId;if(s&&c){var r=o();this.setData({shopId:s,shopUuid:c,source:h,isPhoneX:r,mealMeetupId:u}),i.pv(s,u),a(this),n(this),this.widget=this.selectComponent(".widget")}else t()},onShareAppMessage:function(e){var t=this.data,o=t.shopId,s=t.shopUuid,n=t.mealMeetupId;return i.btnShareMC(o,n),i.btnDowloadMC(o,n),{title:"已生成咱们的专属菜单，快来查看吧！",path:"packages/dish/pages/menu/menu?shopId=".concat(o,"&shopUuid=").concat(s,"&mealMeetupId=").concat(n)}},onUnload:function(){},onTapDowload:function(){var e=this,t=this.data,o=t.shopName,s=t.startTime,n=t.members,a=t.dishList,i=wx.createSelectorQuery();i.select("#contentToDraw").boundingClientRect(),i.select("#contentToDraw").fields({node:!0,size:!0,computedStyle:["color","backgroundColor","fontSize","fontWeight"]}),i.exec((function(t){var i=t[0],c=i.width,r=i.height,l=h(o,s,n,a),d=u(c,r);e.widget.renderToCanvas({wxml:l,style:d}).then((function(t){e.container=t,e.extraImage()}))}))},extraImage:function(){var e=this;this.widget.canvasToTempFilePath().then((function(t){e.saveToAlbum(t.tempFilePath)}))},drawCanvas:function(){var e=this;return new Promise((function(t,o){var s=wx.createSelectorQuery();s.select("#contentToDraw").boundingClientRect(),s.select("#contentToDraw").fields({node:!0,size:!0,computedStyle:["color","backgroundColor","fontSize","fontWeight"]}),s.exec((function(o){var s=wx.createCanvasContext("myCanvas"),n=o[0],a=o[1].node,i=n.width,c=n.height,h={canvasWidth:i,canvasHeight:c};e.setData(h,(function(){s.setFillStyle("#000"),s.fillRect(0,0,i,c),s.drawImage(a,0,0,i,c),s.draw(),t(h)}))}))}))},saveImage:function(){var e=this,t=this.data,o=t.canvasWidth,s=t.canvasHeight;wx.canvasToTempFilePath({canvasId:"myCanvas",width:o,height:s,destWidth:o,destHeight:s,success:function(t){var o=t.tempFilePath;e.saveToAlbum(o)},fail:function(e){console.error(e)}})},saveToAlbum:function(e){wx.saveImageToPhotosAlbum({filePath:e,success:function(e){wx.showToast({title:"保存成功",icon:"success"})},fail:function(e){"saveImageToPhotosAlbum:fail auth deny"===e.errMsg||"saveImageToPhotosAlbum:fail authorize no response"===e.errMsg?wx.showModal({title:"提示",content:"需要授权保存到相册",showCancel:!1,success:function(e){e.confirm&&wx.openSetting({success:function(e){e.authSetting["scope.writePhotosAlbum"]?wx.showToast({title:"授权成功",icon:"success"}):wx.showToast({title:"授权失败",icon:"none"})}})}}):wx.showToast({title:"保存失败",icon:"none"})}})}});getApp().framework.pageBase(r); 
 			}); 	require("packages/dish/pages/menu/menu.js");
 	