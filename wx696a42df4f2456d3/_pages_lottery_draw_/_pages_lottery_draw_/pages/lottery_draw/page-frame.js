     var __subPageFrameStartTime__ = __subPageFrameStartTime__ || Date.now();      var __webviewId__ = __webviewId__;      var __wxAppCode__= __wxAppCode__ || {};      var __WXML_GLOBAL__= __WXML_GLOBAL__ || {entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};      var __vd_version_info__=__vd_version_info__||{};      
     /*v0.5vv_20211229_syb_scopedata*/window.__wcc_version__='v0.5vv_20211229_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx7=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx7:"+m)}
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

function _gv( )
{if( typeof( window.__webview_engine_version__) == 'undefined' ) return 0.0;
return window.__webview_engine_version__;}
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
var z=__WXML_GLOBAL__.ops_set.$gwx7 || [];
function gz$gwx7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_1)return __WXML_GLOBAL__.ops_cached.$gwx7_1
__WXML_GLOBAL__.ops_cached.$gwx7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'lottery-draw'])
Z([[7],[3,'$compid__2046']])
Z([3,'lottery-draw-nav'])
Z([3,'lottery-draw-nav-icon'])
Z([3,'aspectFit'])
Z([[2,'?:'],[[7],[3,'showHomeIcon']],[[7],[3,'homeIcon']],[[7],[3,'backIcon']]])
Z([[2,'!'],[[7],[3,'showDefault']]])
Z([[7],[3,'$compid__2047']])
Z([3,'lottery-draw-modal'])
Z([[7],[3,'anonymousState__temp5']])
Z([3,'lottery-draw-modal-body'])
Z([3,'lottery-draw-modal-box'])
Z([[7],[3,'popupImage']])
Z([[7],[3,'anonymousState__temp6']])
Z([[7],[3,'anonymousState__temp7']])
Z([[7],[3,'success']])
Z([3,'$AF1'])
Z([3,'lottery-draw-modal-image animation'])
Z([3,'widthFix'])
Z([[7],[3,'anonymousState__temp8']])
Z([[7],[3,'transitionFlansh']])
Z([3,'lottery-draw-modal-image transition'])
Z(z[19])
Z([[7],[3,'anonymousState__temp9']])
Z([3,'$AF2'])
Z([3,'lottery-draw-modal-trigger-area'])
Z(z[16])
Z([3,'lottery-draw-modal-close'])
Z([3,'$AF3'])
Z([3,'lottery-draw-modal-close-icon'])
Z([[2,'+'],[[7],[3,'cdn']],[1,'/img/activity/lottery_draw/circle_close.png']])
Z([3,'lottery-draw-modal-mask'])
Z([[7],[3,'showAddressModal']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureAddressModal'])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosurePasswordModal'])
Z([[10],[[7],[3,'anonymousState__temp3']]])
Z([3,'renderClosureAssistanceModal'])
Z([[10],[[7],[3,'anonymousState__temp4']]])
Z([3,'renderClosureLotteryGuideModal'])
Z([3,'$AF4'])
Z([3,'lottery-draw-main'])
Z([[7],[3,'scrollIntoView']])
Z([1,true])
Z([[7],[3,'$compid__2048']])
Z([3,'lottery-draw-header-img'])
Z([[7],[3,'headerImage']])
Z([3,'$AF6'])
Z([3,'$AF5'])
Z([3,'lottery-draw-main-img'])
Z(z[19])
Z([[7],[3,'anonymousState__temp12']])
Z([3,'lottery-draw-fixed-bar'])
Z([3,'$AF7'])
Z([3,'lottery-draw-fixed-bar-content'])
Z([3,'规则'])
Z([3,'$AF8'])
Z(z[56])
Z([3,'记录'])
Z([[7],[3,'mainImage']])
Z([3,'$AF10'])
Z([3,'$AF9'])
Z(z[51])
Z(z[19])
Z([[7],[3,'anonymousState__temp13']])
Z([[6],[[7],[3,'memorizedButtonImg']],[3,'buttonUrl']])
Z([[7],[3,'anonymousState__temp14']])
Z([3,'$AF12'])
Z([3,'$AF11'])
Z([3,'$AF13'])
Z(z[51])
Z(z[19])
Z([[7],[3,'anonymousState__temp15']])
Z([[2,'&&'],[[7],[3,'shareConfig']],[[6],[[7],[3,'shareConfig']],[3,'shareButtonUrl']]])
Z([3,'lottery-draw-share-area'])
Z([3,'$AF15'])
Z([3,'$AF14'])
Z([3,'share-img'])
Z(z[19])
Z([[7],[3,'anonymousState__temp16']])
Z([3,'$AF16'])
Z([3,'hot-area'])
Z([3,'share'])
Z([[7],[3,'assistanceImage']])
Z([3,'lottery-draw-share-area-prize-draw-box'])
Z([3,'lottery-draw-share-area-prize-draw-box-id'])
Z([3,'lottery-draw-share-area-prize-draw-box-0'])
Z([3,'$AF17'])
Z([3,'lottery-draw-share-area-prize-draw'])
Z([[2,'?:'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isGuest']]],[[2,'<'],[[7],[3,'assistedNum']],[[7],[3,'assistanceNum']]]],[[2,'==='],[[7],[3,'state']],[1,1]]],[1,'share'],[1,'']])
Z([[7],[3,'anonymousState__temp17']])
Z([3,'$AF19'])
Z([3,'$AF18'])
Z(z[79])
Z(z[19])
Z([[7],[3,'anonymousState__temp18']])
Z([[2,'!=='],[[6],[[6],[[7],[3,'buttonImages']],[1,0]],[3,'buttonState']],[1,3]])
Z([3,'share-txt-box'])
Z([3,'share-txt-box-01'])
Z([3,'share-txt'])
Z([[7],[3,'anonymousState__temp19']])
Z([a,[[2,'?:'],[[2,'>'],[[7],[3,'assistanceNum']],[1,1]],[[2,'+'],[[2,'+'],[1,'每邀1人得1次机会，最高可得'],[[7],[3,'assistanceNum']]],[1,'次']],[1,'邀请好友助力，即可获得1次机会']]])
Z([[2,'>'],[[7],[3,'assistanceNum']],[1,1]])
Z([3,'share-txt-box-02'])
Z(z[101])
Z([[7],[3,'anonymousState__temp20']])
Z([a,[[2,'+'],[[2,'+'],[[2,'+'],[1,'当前进度：'],[[7],[3,'assistedNum']]],[1,'/']],[[7],[3,'assistanceNum']]]])
Z([[7],[3,'orderPaidImage']])
Z(z[86])
Z(z[87])
Z([3,'lottery-draw-share-area-prize-draw-box-1'])
Z([3,'$AF20'])
Z(z[90])
Z([[7],[3,'anonymousState__temp21']])
Z([3,'$AF22'])
Z([3,'$AF21'])
Z(z[79])
Z(z[19])
Z([[7],[3,'anonymousState__temp22']])
Z([[2,'==='],[[7],[3,'state']],[1,1]])
Z(z[99])
Z(z[100])
Z(z[101])
Z([[7],[3,'anonymousState__temp23']])
Z([a,[[2,'?:'],[[2,'>'],[[7],[3,'orderPaidUpperNum']],[1,1]],[[2,'+'],[[2,'+'],[1,'每完成1单，得1次抽奖机会，最高可得'],[[7],[3,'orderPaidUpperNum']]],[1,'次']],[1,'喝任意饮品，即可获得1次抽奖机会']]])
Z([[2,'>'],[[7],[3,'orderPaidUpperNum']],[1,1]])
Z(z[105])
Z(z[101])
Z([[7],[3,'anonymousState__temp24']])
Z([a,[[2,'+'],[[2,'+'],[[2,'+'],[1,'当前进度：'],[[7],[3,'orderPaidNum']]],[1,'/']],[[7],[3,'orderPaidUpperNum']]]])
Z([[7],[3,'rewardIntroduce']])
Z([3,'$AF24'])
Z([3,'$AF23'])
Z(z[51])
Z(z[19])
Z([[7],[3,'anonymousState__temp25']])
Z([3,'position:fixed;top:9999rpx;'])
Z([3,'turing-canvas'])
Z([3,'width:150;height:150;'])
Z([3,'turing-render-webgl'])
Z([3,'width:100px; height:100px;'])
Z([3,'webgl'])
Z([3,'lottery-draw-empty'])
Z([3,'lottery-draw-empty-img'])
Z([[2,'+'],[[6],[[6],[[7],[3,'Conf']],[3,'hosts']],[3,'cdn']],[1,'/img/common/shop-item-empty.png']])
Z([3,'网络开小差了，请刷新重试~'])
Z([3,'$AF25'])
Z([3,'lottery-draw-empty-button'])
Z([3,'重试'])
Z(z[35])
Z([[7],[3,'$compid__2049']])
Z([3,'modal_container'])
Z([3,'address_box'])
Z([3,'address-title-box'])
Z([3,'address-title'])
Z([3,'请再次确认收货地址'])
Z([3,'address-title-additional'])
Z([3,'提交后不支持修改'])
Z([3,'address-content-box'])
Z([a,[[2,'?:'],[[7],[3,'city']],[[7],[3,'city']],[1,'']],[3,' | '],[[7],[3,'address']],[[7],[3,'description']],[3,' ']])
Z([3,'address-text-name-content'])
Z([3,''])
Z([a,[[7],[3,'anonymousState__temp26']]])
Z([3,'address-button'])
Z([3,'$AF26'])
Z([3,'button-white'])
Z([3,'重新选择'])
Z([3,'$AF27'])
Z([3,'button-black'])
Z([3,'确认收货地址'])
Z(z[41])
Z([[7],[3,'anonymousState__temp27']])
Z([[7],[3,'$compid__2050']])
Z([3,'modal-lottery-guide__modal'])
Z([3,'$AF28'])
Z([3,'modal-lottery-guide__modal-mask'])
Z([3,'modal-lottery-guide__modal-bottom-content'])
Z([3,'modal-lottery-guide__modal-bottom-content--bg'])
Z(z[19])
Z([[7],[3,'lotteryGuideImage']])
Z([3,'$AF29'])
Z([3,'modal-lottery-guide__modal-bottom-content--close'])
Z([3,'$AF30'])
Z([3,'modal-lottery-guide__modal-bottom-content--add'])
Z(z[37])
Z([[7],[3,'$compid__2051']])
Z([3,'modal-password'])
Z([3,'modal-password__body'])
Z([3,'modal-password__container'])
Z([[2,'&&'],[[7],[3,'passwordConfig']],[[6],[[7],[3,'passwordConfig']],[3,'imageUrl']]])
Z([3,'lottery-draw-modal-image'])
Z(z[19])
Z([[7],[3,'anonymousState__temp28']])
Z([3,'$AF31'])
Z([3,'modal-password__container__input'])
Z([3,'请输入答案'])
Z([3,'color: rgba(0, 0, 0, 0.6)'])
Z([[7],[3,'password']])
Z([3,'$AF32'])
Z([3,'modal-password__container__trigger-area'])
Z(z[28])
Z([3,'$AF33'])
Z(z[30])
Z(z[31])
Z(z[39])
Z([[7],[3,'$compid__2052']])
Z([3,'$AF34'])
Z(z[188])
Z(z[189])
Z(z[190])
Z(z[192])
Z(z[19])
Z([[7],[3,'anonymousState__temp29']])
Z(z[28])
Z([3,'$AF35'])
Z(z[30])
Z(z[31])
})(__WXML_GLOBAL__.ops_cached.$gwx7_1);return __WXML_GLOBAL__.ops_cached.$gwx7_1
}
function gz$gwx7_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_2)return __WXML_GLOBAL__.ops_cached.$gwx7_2
__WXML_GLOBAL__.ops_cached.$gwx7_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2788']])
Z([3,'lottery-record'])
Z([3,'$AF0'])
Z([3,'lottery-record-container'])
Z([1,true])
Z([[2,'>'],[[6],[[7],[3,'dataSource']],[3,'length']],[1,0]])
Z([3,'__index1'])
Z([3,'item'])
Z([[7],[3,'loopArray1052']])
Z([3,'$LS__temp2'])
Z([3,'lottery-record-item'])
Z([3,'lottery-record-item-left'])
Z([3,'lottery-record-item-title'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'lottery-record-item-text'])
Z([a,[3,'抽奖时间：'],[[6],[[7],[3,'item']],[3,'raffleTime']]])
Z(z[15])
Z([a,[[6],[[7],[3,'item']],[3,'$LS__temp4']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'rewardType']],[[6],[[7],[3,'TYPE']],[3,'couponCode']]],[[6],[[7],[3,'item']],[3,'exchangeWay']]])
Z([3,'$AF1'])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'_$indexKey']])
Z([3,'this'])
Z([3,'了解如何兑换\x3e'])
Z([[6],[[7],[3,'item']],[3,'$LS__temp6']])
Z([3,'lottery-record-item-right'])
Z([3,'$AF2'])
Z([3,'lottery-record-item-btn'])
Z([[6],[[7],[3,'item']],[3,'_$indexKey2']])
Z(z[23])
Z([a,[[6],[[7],[3,'textMap']],[[6],[[7],[3,'item']],[3,'rewardType']]]])
Z([[2,'!'],[[2,'||'],[[2,'<'],[[6],[[7],[3,'dataSource']],[3,'length']],[1,8]],[[7],[3,'hasMore']]]])
Z([3,'lottery-record-no-more'])
Z([3,'没有更多了'])
Z([3,'lottery-record-bottom'])
Z([3,'lottery-record-empty'])
Z([3,'lottery-record-empty-img'])
Z([[2,'+'],[[6],[[6],[[7],[3,'Conf']],[3,'hosts']],[3,'cdn']],[1,'/img/common/a-gift-none4-v2.png']])
Z([3,'暂未获得任何奖品'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_2);return __WXML_GLOBAL__.ops_cached.$gwx7_2
}
function gz$gwx7_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_3)return __WXML_GLOBAL__.ops_cached.$gwx7_3
__WXML_GLOBAL__.ops_cached.$gwx7_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2785']])
Z([3,'lottery-record-task'])
Z([3,'$AF0'])
Z([3,'lottery-record-task-container'])
Z([1,true])
Z([[2,'>'],[[6],[[7],[3,'dataSource']],[3,'length']],[1,0]])
Z([3,'__index1'])
Z([3,'item'])
Z([[7],[3,'loopArray1049']])
Z([3,'activityNo'])
Z([3,'lottery-record-task-item'])
Z([3,'lottery-record-task-item-left'])
Z([3,'lottery-record-task-item-title'])
Z([a,[[6],[[7],[3,'headText']],[[6],[[7],[3,'item']],[3,'type']]],[3,' '],[[2,'+'],[[2,'?:'],[[6],[[7],[3,'item']],[3,'optType']],[1,'-'],[1,'+']],[1,'1']]])
Z([3,'$AF1'])
Z([3,'lottery-record-task-item-text_box'])
Z([[6],[[7],[3,'item']],[3,'_$indexKey']])
Z([3,'this'])
Z([3,'lottery-record-task-item-text'])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]],[1,'助力账号：'],[1,'订单编号：']],[[6],[[7],[3,'item']],[3,'outTradeNo']]])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([3,'lottery-record-task-item-img-box'])
Z([3,'lottery-record-task-item-img'])
Z([[6],[[7],[3,'item']],[3,'$LS__temp2']])
Z([3,'lottery-record-task-item-text_time'])
Z([a,[[6],[[7],[3,'item']],[3,'createdAt']]])
Z([[2,'!'],[[2,'||'],[[2,'<'],[[6],[[7],[3,'dataSource']],[3,'length']],[1,8]],[[7],[3,'hasMore']]]])
Z([3,'lottery-record-task-no-more'])
Z([3,'没有更多了'])
Z([3,'lottery-record-task-bottom'])
Z([3,'lottery-record-task-empty'])
Z([3,'lottery-record-task-empty-img'])
Z([[2,'+'],[[6],[[6],[[7],[3,'Conf']],[3,'hosts']],[3,'cdn']],[1,'/img/common/a-gift-none4-v2.png']])
Z([3,'还没有参与任务'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_3);return __WXML_GLOBAL__.ops_cached.$gwx7_3
}
function gz$gwx7_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_4)return __WXML_GLOBAL__.ops_cached.$gwx7_4
__WXML_GLOBAL__.ops_cached.$gwx7_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__1768']])
Z([[7],[3,'$compid__1769']])
Z([[7],[3,'$compid__1770']])
Z([[7],[3,'$compid__1771']])
Z([[7],[3,'$compid__1772']])
Z([[7],[3,'$compid__1773']])
Z([[7],[3,'$compid__1774']])
Z([[7],[3,'showAddressModal']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureAddressModal'])
Z(z[10])
Z([[7],[3,'$compid__1775']])
Z([3,'modal_container'])
Z([3,'address_box'])
Z([3,'address-title-box'])
Z([3,'address-title'])
Z([3,'请再次确认收货地址'])
Z([3,'address-title-additional'])
Z([3,'提交后不支持修改'])
Z([3,'address-content-box'])
Z([a,[[2,'?:'],[[7],[3,'city']],[[7],[3,'city']],[1,'']],[3,' | '],[[7],[3,'address']],[[7],[3,'description']],[3,' ']])
Z([3,'address-text-name-content'])
Z([3,''])
Z([a,[[7],[3,'anonymousState__temp2']]])
Z([3,'address-button'])
Z([3,'$AF1'])
Z([3,'button-white'])
Z([3,'重新选择'])
Z([3,'$AF2'])
Z([3,'button-black'])
Z([3,'确认收货地址'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_4);return __WXML_GLOBAL__.ops_cached.$gwx7_4
}
__WXML_GLOBAL__.ops_set.$gwx7=z;
__WXML_GLOBAL__.ops_init.$gwx7=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/lottery_draw/index.wxml','./pages/lottery_draw/lottery_record/_component/lottery_record_list/index.wxml','./pages/lottery_draw/lottery_record/_component/task_record_list/index.wxml','./pages/lottery_draw/lottery_record/index.wxml'];d_[x[0]]={}
d_[x[0]]["renderClosureAddressModal"]=function(e,s,r,gg){
var z=gz$gwx7_1()
var b=x[0]+':renderClosureAddressModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/lottery_draw/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
var xC=_n('ht-modal')
_rz(z,xC,'compid',152,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',153,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',154,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',155,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',156,e,s,gg)
var oH=_oz(z,157,e,s,gg)
_(hG,oH)
_(cF,hG)
var cI=_n('view')
_rz(z,cI,'class',158,e,s,gg)
var oJ=_oz(z,159,e,s,gg)
_(cI,oJ)
_(cF,cI)
_(fE,cF)
var lK=_n('view')
_rz(z,lK,'class',160,e,s,gg)
var aL=_oz(z,161,e,s,gg)
_(lK,aL)
var tM=_n('view')
_rz(z,tM,'class',162,e,s,gg)
var eN=_n('text')
_rz(z,eN,'class',163,e,s,gg)
var bO=_oz(z,164,e,s,gg)
_(eN,bO)
_(tM,eN)
_(lK,tM)
_(fE,lK)
var oP=_n('view')
_rz(z,oP,'class',165,e,s,gg)
var xQ=_mz(z,'view',['bindtap',166,'class',1],[],e,s,gg)
var oR=_oz(z,168,e,s,gg)
_(xQ,oR)
_(oP,xQ)
var fS=_mz(z,'view',['bindtap',169,'class',1],[],e,s,gg)
var cT=_oz(z,171,e,s,gg)
_(fS,cT)
_(oP,fS)
_(fE,oP)
_(oD,fE)
_(xC,oD)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderClosureLotteryGuideModal"]=function(e,s,r,gg){
var z=gz$gwx7_1()
var b=x[0]+':renderClosureLotteryGuideModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/lottery_draw/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',173,e,s,gg)
var xC=_n('ht-modal')
_rz(z,xC,'compid',174,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',175,e,s,gg)
var fE=_mz(z,'view',['bindtap',176,'class',1],[],e,s,gg)
_(oD,fE)
var cF=_n('view')
_rz(z,cF,'class',178,e,s,gg)
var hG=_mz(z,'image',['class',179,'mode',1,'src',2],[],e,s,gg)
_(cF,hG)
var oH=_mz(z,'view',['bindtap',182,'class',1],[],e,s,gg)
_(cF,oH)
var cI=_mz(z,'view',['bindtap',184,'class',1],[],e,s,gg)
_(cF,cI)
_(oD,cF)
_(xC,oD)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderClosurePasswordModal"]=function(e,s,r,gg){
var z=gz$gwx7_1()
var b=x[0]+':renderClosurePasswordModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/lottery_draw/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',187,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',188,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',189,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',190,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,191,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'image',['class',192,'mode',1,'src',2],[],e,s,gg)
_(cF,hG)
}
var oH=_mz(z,'input',['bindinput',195,'class',1,'placeholder',2,'placeholderStyle',3,'value',4],[],e,s,gg)
_(fE,oH)
var cI=_mz(z,'view',['bindtap',200,'class',1],[],e,s,gg)
_(fE,cI)
cF.wxXCkey=1
_(oD,fE)
var oJ=_n('view')
_rz(z,oJ,'class',202,e,s,gg)
var lK=_mz(z,'image',['bindtap',203,'class',1,'src',2],[],e,s,gg)
_(oJ,lK)
_(oD,oJ)
_(xC,oD)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["renderClosureAssistanceModal"]=function(e,s,r,gg){
var z=gz$gwx7_1()
var b=x[0]+':renderClosureAssistanceModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/lottery_draw/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',207,e,s,gg)
var xC=_mz(z,'view',['bindtap',208,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',210,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',211,e,s,gg)
var cF=_mz(z,'image',['class',212,'mode',1,'src',2],[],e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_n('view')
_rz(z,hG,'class',215,e,s,gg)
var oH=_mz(z,'image',['bindtap',216,'class',1,'src',2],[],e,s,gg)
_(hG,oH)
_(oD,hG)
_(xC,oD)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx7_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',1,e,s,gg)
var oD=_n('navbar')
_rz(z,oD,'compid',2,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',3,e,s,gg)
var cF=_mz(z,'image',['class',4,'mode',1,'src',2],[],e,s,gg)
_(fE,cF)
_(oD,fE)
_(xC,oD)
var hG=_v()
_(xC,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
var oH=_n('login-wrapper')
_rz(z,oH,'compid',8,e,s,gg)
var oJ=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',11,e,s,gg)
var tM=_n('view')
_rz(z,tM,'class',12,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,13,e,s,gg)){eN.wxVkey=1
var bO=_mz(z,'image',['src',14,'style',1],[],e,s,gg)
_(eN,bO)
}
var oP=_v()
_(tM,oP)
if(_oz(z,16,e,s,gg)){oP.wxVkey=1
var xQ=_mz(z,'image',['binderror',17,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oP,xQ)
}
else{oP.wxVkey=2
var oR=_v()
_(oP,oR)
if(_oz(z,21,e,s,gg)){oR.wxVkey=1
var fS=_mz(z,'image',['class',22,'mode',1,'src',2],[],e,s,gg)
_(oR,fS)
}
oR.wxXCkey=1
}
oP.wxXCkey=1
var cT=_mz(z,'view',['bindtap',25,'class',1],[],e,s,gg)
_(tM,cT)
eN.wxXCkey=1
_(lK,tM)
var aL=_v()
_(lK,aL)
if(_oz(z,27,e,s,gg)){aL.wxVkey=1
var hU=_n('view')
_rz(z,hU,'class',28,e,s,gg)
var oV=_mz(z,'image',['bindtap',29,'class',1,'src',2],[],e,s,gg)
_(hU,oV)
_(aL,hU)
}
aL.wxXCkey=1
_(oJ,lK)
var cW=_n('view')
_rz(z,cW,'class',32,e,s,gg)
_(oJ,cW)
_(oH,oJ)
var cI=_v()
_(oH,cI)
if(_oz(z,33,e,s,gg)){cI.wxVkey=1
var oX=_v()
_(cI,oX)
var lY=_oz(z,35,e,s,gg)
var aZ=_gd(x[0],lY,e_,d_)
if(aZ){
var t1=_1z(z,34,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[0],1,1348)
}
var e2=_v()
_(oH,e2)
var b3=_oz(z,37,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,36,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],1,1443)
var o6=_v()
_(oH,o6)
var f7=_oz(z,39,e,s,gg)
var c8=_gd(x[0],f7,e_,d_)
if(c8){
var h9=_1z(z,38,e,s,gg) || {}
var cur_globalf=gg.f
o6.wxXCkey=3
c8(h9,h9,o6,gg)
gg.f=cur_globalf
}
else _w(f7,x[0],1,1532)
var o0=_v()
_(oH,o0)
var cAB=_oz(z,41,e,s,gg)
var oBB=_gd(x[0],cAB,e_,d_)
if(oBB){
var lCB=_1z(z,40,e,s,gg) || {}
var cur_globalf=gg.f
o0.wxXCkey=3
oBB(lCB,lCB,o0,gg)
gg.f=cur_globalf
}
else _w(cAB,x[0],1,1623)
var aDB=_mz(z,'scroll-view',['bindscroll',42,'class',1,'scrollIntoView',2,'scrollY',3],[],e,s,gg)
var xIB=_n('loading')
_rz(z,xIB,'compid',46,e,s,gg)
_(aDB,xIB)
var oJB=_n('view')
_rz(z,oJB,'class',47,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,48,e,s,gg)){fKB.wxVkey=1
var cLB=_mz(z,'image',['binderror',49,'bindload',1,'class',2,'mode',3,'src',4],[],e,s,gg)
_(fKB,cLB)
}
var hMB=_n('view')
_rz(z,hMB,'class',54,e,s,gg)
var oNB=_mz(z,'view',['bindtap',55,'class',1],[],e,s,gg)
var cOB=_n('text')
var oPB=_oz(z,57,e,s,gg)
_(cOB,oPB)
_(oNB,cOB)
_(hMB,oNB)
var lQB=_mz(z,'view',['bindtap',58,'class',1],[],e,s,gg)
var aRB=_n('text')
var tSB=_oz(z,60,e,s,gg)
_(aRB,tSB)
_(lQB,aRB)
_(hMB,lQB)
_(oJB,hMB)
fKB.wxXCkey=1
_(aDB,oJB)
var eTB=_n('view')
var bUB=_v()
_(eTB,bUB)
if(_oz(z,61,e,s,gg)){bUB.wxVkey=1
var oVB=_mz(z,'image',['binderror',62,'bindload',1,'class',2,'mode',3,'src',4],[],e,s,gg)
_(bUB,oVB)
}
bUB.wxXCkey=1
_(aDB,eTB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,67,e,s,gg)){tEB.wxVkey=1
var xWB=_n('view')
_rz(z,xWB,'style',68,e,s,gg)
var oXB=_mz(z,'image',['binderror',69,'bindload',1,'bindtap',2,'class',3,'mode',4,'src',5],[],e,s,gg)
_(xWB,oXB)
_(tEB,xWB)
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,75,e,s,gg)){eFB.wxVkey=1
var fYB=_n('view')
_rz(z,fYB,'class',76,e,s,gg)
var cZB=_mz(z,'image',['binderror',77,'bindload',1,'class',2,'mode',3,'src',4],[],e,s,gg)
_(fYB,cZB)
var h1B=_mz(z,'button',['bindtap',82,'class',1,'openType',2],[],e,s,gg)
_(fYB,h1B)
_(eFB,fYB)
}
var bGB=_v()
_(aDB,bGB)
if(_oz(z,85,e,s,gg)){bGB.wxVkey=1
var o2B=_n('view')
_rz(z,o2B,'class',86,e,s,gg)
var o4B=_mz(z,'view',['class',87,'id',1],[],e,s,gg)
_(o2B,o4B)
var l5B=_mz(z,'button',['bindtap',89,'class',1,'openType',2,'style',3],[],e,s,gg)
_(o2B,l5B)
var a6B=_n('view')
var t7B=_mz(z,'image',['binderror',93,'bindload',1,'class',2,'mode',3,'src',4],[],e,s,gg)
_(a6B,t7B)
_(o2B,a6B)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,98,e,s,gg)){c3B.wxVkey=1
var e8B=_n('view')
_rz(z,e8B,'class',99,e,s,gg)
var o0B=_n('view')
_rz(z,o0B,'class',100,e,s,gg)
var xAC=_mz(z,'text',['class',101,'style',1],[],e,s,gg)
var oBC=_oz(z,103,e,s,gg)
_(xAC,oBC)
_(o0B,xAC)
_(e8B,o0B)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,104,e,s,gg)){b9B.wxVkey=1
var fCC=_n('view')
_rz(z,fCC,'class',105,e,s,gg)
var cDC=_mz(z,'text',['class',106,'style',1],[],e,s,gg)
var hEC=_oz(z,108,e,s,gg)
_(cDC,hEC)
_(fCC,cDC)
_(b9B,fCC)
}
b9B.wxXCkey=1
_(c3B,e8B)
}
c3B.wxXCkey=1
_(bGB,o2B)
}
var oHB=_v()
_(aDB,oHB)
if(_oz(z,109,e,s,gg)){oHB.wxVkey=1
var oFC=_n('view')
_rz(z,oFC,'class',110,e,s,gg)
var oHC=_mz(z,'view',['class',111,'id',1],[],e,s,gg)
_(oFC,oHC)
var lIC=_mz(z,'button',['bindtap',113,'class',1,'style',2],[],e,s,gg)
_(oFC,lIC)
var aJC=_n('view')
var tKC=_mz(z,'image',['binderror',116,'bindload',1,'class',2,'mode',3,'src',4],[],e,s,gg)
_(aJC,tKC)
_(oFC,aJC)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,121,e,s,gg)){cGC.wxVkey=1
var eLC=_n('view')
_rz(z,eLC,'class',122,e,s,gg)
var oNC=_n('view')
_rz(z,oNC,'class',123,e,s,gg)
var xOC=_mz(z,'text',['class',124,'style',1],[],e,s,gg)
var oPC=_oz(z,126,e,s,gg)
_(xOC,oPC)
_(oNC,xOC)
_(eLC,oNC)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,127,e,s,gg)){bMC.wxVkey=1
var fQC=_n('view')
_rz(z,fQC,'class',128,e,s,gg)
var cRC=_mz(z,'text',['class',129,'style',1],[],e,s,gg)
var hSC=_oz(z,131,e,s,gg)
_(cRC,hSC)
_(fQC,cRC)
_(bMC,fQC)
}
bMC.wxXCkey=1
_(cGC,eLC)
}
cGC.wxXCkey=1
_(oHB,oFC)
}
var oTC=_n('view')
var cUC=_v()
_(oTC,cUC)
if(_oz(z,132,e,s,gg)){cUC.wxVkey=1
var oVC=_mz(z,'image',['binderror',133,'bindload',1,'class',2,'mode',3,'src',4],[],e,s,gg)
_(cUC,oVC)
}
cUC.wxXCkey=1
_(aDB,oTC)
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
oHB.wxXCkey=1
_(oH,aDB)
var lWC=_n('view')
_rz(z,lWC,'style',138,e,s,gg)
var aXC=_mz(z,'canvas',['canvasId',139,'style',1],[],e,s,gg)
_(lWC,aXC)
var tYC=_mz(z,'canvas',['id',141,'style',1,'type',2],[],e,s,gg)
_(lWC,tYC)
_(oH,lWC)
cI.wxXCkey=1
_(hG,oH)
}
else{hG.wxVkey=2
var eZC=_n('view')
_rz(z,eZC,'class',144,e,s,gg)
var b1C=_mz(z,'image',['class',145,'src',1],[],e,s,gg)
_(eZC,b1C)
var o2C=_n('view')
var x3C=_n('text')
var o4C=_oz(z,147,e,s,gg)
_(x3C,o4C)
_(o2C,x3C)
_(eZC,o2C)
var f5C=_n('view')
var c6C=_mz(z,'button',['bindtap',148,'class',1],[],e,s,gg)
var h7C=_oz(z,150,e,s,gg)
_(c6C,h7C)
_(f5C,c6C)
_(eZC,f5C)
_(hG,eZC)
}
hG.wxXCkey=1
hG.wxXCkey=3
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx7_2()
var c9C=_v()
_(r,c9C)
if(_oz(z,0,e,s,gg)){c9C.wxVkey=1
var o0C=_n('login-wrapper')
_rz(z,o0C,'compid',1,e,s,gg)
var lAD=_n('view')
_rz(z,lAD,'class',2,e,s,gg)
var aBD=_mz(z,'scroll-view',['bindscrolltolower',3,'class',1,'scrollY',2],[],e,s,gg)
var tCD=_v()
_(aBD,tCD)
if(_oz(z,6,e,s,gg)){tCD.wxVkey=1
var bED=_v()
_(tCD,bED)
var oFD=function(oHD,xGD,fID,gg){
var hKD=_n('view')
_rz(z,hKD,'class',11,oHD,xGD,gg)
var cMD=_n('view')
_rz(z,cMD,'class',12,oHD,xGD,gg)
var lOD=_n('view')
_rz(z,lOD,'class',13,oHD,xGD,gg)
var aPD=_n('text')
var tQD=_oz(z,14,oHD,xGD,gg)
_(aPD,tQD)
_(lOD,aPD)
_(cMD,lOD)
var eRD=_n('view')
_rz(z,eRD,'class',15,oHD,xGD,gg)
var bSD=_n('text')
var oTD=_oz(z,16,oHD,xGD,gg)
_(bSD,oTD)
_(eRD,bSD)
_(cMD,eRD)
var xUD=_n('view')
_rz(z,xUD,'class',17,oHD,xGD,gg)
var oVD=_n('text')
var fWD=_oz(z,18,oHD,xGD,gg)
_(oVD,fWD)
_(xUD,oVD)
_(cMD,xUD)
var oND=_v()
_(cMD,oND)
if(_oz(z,19,oHD,xGD,gg)){oND.wxVkey=1
var cXD=_mz(z,'view',['bindtap',20,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],oHD,xGD,gg)
var hYD=_n('text')
var oZD=_oz(z,24,oHD,xGD,gg)
_(hYD,oZD)
_(cXD,hYD)
_(oND,cXD)
}
oND.wxXCkey=1
_(hKD,cMD)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,25,oHD,xGD,gg)){oLD.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',26,oHD,xGD,gg)
var o2D=_mz(z,'button',['bindtap',27,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],oHD,xGD,gg)
var l3D=_oz(z,31,oHD,xGD,gg)
_(o2D,l3D)
_(c1D,o2D)
_(oLD,c1D)
}
oLD.wxXCkey=1
_(fID,hKD)
return fID
}
bED.wxXCkey=2
_2z(z,9,oFD,e,s,gg,bED,'item','__index1','$LS__temp2')
var eDD=_v()
_(tCD,eDD)
if(_oz(z,32,e,s,gg)){eDD.wxVkey=1
var a4D=_n('view')
_rz(z,a4D,'class',33,e,s,gg)
var t5D=_n('text')
var e6D=_oz(z,34,e,s,gg)
_(t5D,e6D)
_(a4D,t5D)
_(eDD,a4D)
}
var b7D=_n('view')
_rz(z,b7D,'class',35,e,s,gg)
_(tCD,b7D)
eDD.wxXCkey=1
}
else{tCD.wxVkey=2
var o8D=_n('view')
_rz(z,o8D,'class',36,e,s,gg)
var x9D=_mz(z,'image',['class',37,'src',1],[],e,s,gg)
_(o8D,x9D)
var o0D=_n('view')
var fAE=_n('text')
var cBE=_oz(z,39,e,s,gg)
_(fAE,cBE)
_(o0D,fAE)
_(o8D,o0D)
_(tCD,o8D)
}
tCD.wxXCkey=1
_(lAD,aBD)
_(o0C,lAD)
_(c9C,o0C)
}
c9C.wxXCkey=1
c9C.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx7_3()
var oDE=_v()
_(r,oDE)
if(_oz(z,0,e,s,gg)){oDE.wxVkey=1
var cEE=_n('login-wrapper')
_rz(z,cEE,'compid',1,e,s,gg)
var oFE=_n('view')
_rz(z,oFE,'class',2,e,s,gg)
var lGE=_mz(z,'scroll-view',['bindscrolltolower',3,'class',1,'scrollY',2],[],e,s,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,6,e,s,gg)){aHE.wxVkey=1
var eJE=_v()
_(aHE,eJE)
var bKE=function(xME,oLE,oNE,gg){
var cPE=_n('view')
_rz(z,cPE,'class',11,xME,oLE,gg)
var hQE=_n('view')
_rz(z,hQE,'class',12,xME,oLE,gg)
var oRE=_n('view')
_rz(z,oRE,'class',13,xME,oLE,gg)
var cSE=_n('text')
var oTE=_oz(z,14,xME,oLE,gg)
_(cSE,oTE)
_(oRE,cSE)
_(hQE,oRE)
var lUE=_mz(z,'view',['bindtap',15,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],xME,oLE,gg)
var tWE=_n('view')
_rz(z,tWE,'class',19,xME,oLE,gg)
var eXE=_n('text')
var bYE=_oz(z,20,xME,oLE,gg)
_(eXE,bYE)
_(tWE,eXE)
_(lUE,tWE)
var aVE=_v()
_(lUE,aVE)
if(_oz(z,21,xME,oLE,gg)){aVE.wxVkey=1
var oZE=_n('view')
_rz(z,oZE,'class',22,xME,oLE,gg)
var x1E=_mz(z,'image',['class',23,'src',1],[],xME,oLE,gg)
_(oZE,x1E)
_(aVE,oZE)
}
aVE.wxXCkey=1
_(hQE,lUE)
var o2E=_n('view')
_rz(z,o2E,'class',25,xME,oLE,gg)
var f3E=_n('text')
var c4E=_oz(z,26,xME,oLE,gg)
_(f3E,c4E)
_(o2E,f3E)
_(hQE,o2E)
_(cPE,hQE)
_(oNE,cPE)
return oNE
}
eJE.wxXCkey=2
_2z(z,9,bKE,e,s,gg,eJE,'item','__index1','activityNo')
var tIE=_v()
_(aHE,tIE)
if(_oz(z,27,e,s,gg)){tIE.wxVkey=1
var h5E=_n('view')
_rz(z,h5E,'class',28,e,s,gg)
var o6E=_n('text')
var c7E=_oz(z,29,e,s,gg)
_(o6E,c7E)
_(h5E,o6E)
_(tIE,h5E)
}
var o8E=_n('view')
_rz(z,o8E,'class',30,e,s,gg)
_(aHE,o8E)
tIE.wxXCkey=1
}
else{aHE.wxVkey=2
var l9E=_n('view')
_rz(z,l9E,'class',31,e,s,gg)
var a0E=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(l9E,a0E)
var tAF=_n('view')
var eBF=_n('text')
var bCF=_oz(z,34,e,s,gg)
_(eBF,bCF)
_(tAF,eBF)
_(l9E,tAF)
_(aHE,l9E)
}
aHE.wxXCkey=1
_(oFE,lGE)
_(cEE,oFE)
_(oDE,cEE)
}
oDE.wxXCkey=1
oDE.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["renderClosureAddressModal"]=function(e,s,r,gg){
var z=gz$gwx7_4()
var b=x[3]+':renderClosureAddressModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/lottery_draw/lottery_record/index.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
var xC=_n('ht-modal')
_rz(z,xC,'compid',12,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',13,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',14,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',15,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',16,e,s,gg)
var oH=_oz(z,17,e,s,gg)
_(hG,oH)
_(cF,hG)
var cI=_n('view')
_rz(z,cI,'class',18,e,s,gg)
var oJ=_oz(z,19,e,s,gg)
_(cI,oJ)
_(cF,cI)
_(fE,cF)
var lK=_n('view')
_rz(z,lK,'class',20,e,s,gg)
var aL=_oz(z,21,e,s,gg)
_(lK,aL)
var tM=_n('view')
_rz(z,tM,'class',22,e,s,gg)
var eN=_n('text')
_rz(z,eN,'class',23,e,s,gg)
var bO=_oz(z,24,e,s,gg)
_(eN,bO)
_(tM,eN)
_(lK,tM)
_(fE,lK)
var oP=_n('view')
_rz(z,oP,'class',25,e,s,gg)
var xQ=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
var oR=_oz(z,28,e,s,gg)
_(xQ,oR)
_(oP,xQ)
var fS=_mz(z,'view',['bindtap',29,'class',1],[],e,s,gg)
var cT=_oz(z,31,e,s,gg)
_(fS,cT)
_(oP,fS)
_(fE,oP)
_(oD,fE)
_(xC,oD)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx7_4()
var xEF=_v()
_(r,xEF)
if(_oz(z,0,e,s,gg)){xEF.wxVkey=1
var oFF=_n('login-wrapper')
_rz(z,oFF,'compid',1,e,s,gg)
var fGF=_n('view')
var hIF=_n('view')
var oJF=_n('ht-tab')
_rz(z,oJF,'compid',2,e,s,gg)
_(hIF,oJF)
_(fGF,hIF)
var cKF=_n('view')
var oLF=_n('ht-tab-pane-group')
_rz(z,oLF,'compid',3,e,s,gg)
var lMF=_n('ht-tab-pane')
_rz(z,lMF,'compid',4,e,s,gg)
var aNF=_n('lottery-record-list')
_rz(z,aNF,'compid',5,e,s,gg)
_(lMF,aNF)
_(oLF,lMF)
var tOF=_n('ht-tab-pane')
_rz(z,tOF,'compid',6,e,s,gg)
var ePF=_n('task-record-list')
_rz(z,ePF,'compid',7,e,s,gg)
_(tOF,ePF)
_(oLF,tOF)
_(cKF,oLF)
_(fGF,cKF)
var bQF=_n('view')
_(fGF,bQF)
var cHF=_v()
_(fGF,cHF)
if(_oz(z,8,e,s,gg)){cHF.wxVkey=1
var oRF=_v()
_(cHF,oRF)
var xSF=_oz(z,10,e,s,gg)
var oTF=_gd(x[3],xSF,e_,d_)
if(oTF){
var fUF=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
oRF.wxXCkey=3
oTF(fUF,fUF,oRF,gg)
gg.f=cur_globalf
}
else _w(xSF,x[3],1,522)
}
cHF.wxXCkey=1
_(oFF,fGF)
_(xEF,oFF)
}
xEF.wxXCkey=1
xEF.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
window.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(window.__webview_engine_version__)!='undefined'&&window.__webview_engine_version__+1e-6>=0.02+1e-6&&window.__mergeData__)
{
env=window.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(window.__webview_engine_version__)=='undefined'|| window.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
return root;
}
}
}
 
     var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}

var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22components/icon/icon_image\x22]{-ms-flex-align:center;-ms-flex-pack:center;align-items:center;display:-ms-inline-flexbox;display:inline-flex;justify-content:center}\n",])();setCssToHead([],undefined,{path:"./pages/lottery_draw/app.wxss"})(); 
     		__wxAppCode__['pages/lottery_draw/index.wxss'] = setCssToHead(["@-webkit-keyframes scaleAnimation{0%{opacity:0;-webkit-transform:scale(.5);transform:scale(.5)}\nto{opacity:1;-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes scaleAnimation{0%{opacity:0;-webkit-transform:scale(.5);transform:scale(.5)}\nto{opacity:1;-webkit-transform:scale(1);transform:scale(1)}\n}.",[1],"lottery-draw{height:100vh}\n.",[1],"lottery-draw-nav{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;background:hsla(0,0%,100%,.6);border-radius:",[0,50],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,64],";justify-content:center;line-height:",[0,64],";margin-left:",[0,24],";overflow:hidden;width:",[0,64],";z-index:999}\n.",[1],"lottery-draw-nav-icon{height:",[0,48],";width:",[0,48],"}\n.",[1],"lottery-draw-main{height:100%;position:relative}\n.",[1],"lottery-draw-header-img{position:relative}\n.",[1],"lottery-draw-fixed-bar{position:absolute;right:0;top:",[0,218],"}\n.",[1],"lottery-draw-fixed-bar-content{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;background-color:rgba(0,0,0,.3);border:",[0,2]," solid hsla(0,0%,100%,.2);border-radius:",[0,8]," 0 0 ",[0,8],";border-right:none;color:#fefffa;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;font-family:苹方-简;font-size:",[0,22],";font-weight:500;height:",[0,88],";justify-content:center;margin-bottom:",[0,12],";opacity:.8;text-align:center;width:",[0,40],"}\n.",[1],"lottery-draw-fixed-bar-content:last-child{margin:0}\n.",[1],"lottery-draw-main-img,.",[1],"lottery-draw-share-area .",[1],"share-img{display:block;margin-top:",[0,-.5],";width:100%}\n.",[1],"lottery-draw-share-area{position:relative;width:100%}\n.",[1],"lottery-draw-share-area .",[1],"share-img{position:relative}\n.",[1],"lottery-draw-share-area .",[1],"hot-area{height:100%;left:25%;margin-top:",[0,-.5],";opacity:0;position:absolute;top:0;width:50%}\n.",[1],"lottery-draw .",[1],"lottery-draw-share-area-prize-draw-box{position:relative}\n.",[1],"lottery-draw .",[1],"lottery-draw-share-area-prize-draw-box .",[1],"lottery-draw-share-area-prize-draw-box-id{left:0;position:absolute;top:-100%}\n.",[1],"lottery-draw .",[1],"lottery-draw-share-area-prize-draw-box .",[1],"share-img{display:block;margin-top:",[0,-.5],";width:100%}\n.",[1],"lottery-draw .",[1],"lottery-draw-share-area-prize-draw-box .",[1],"share-txt-box{left:",[0,64],";position:absolute;top:",[0,104],";width:60%}\n.",[1],"lottery-draw .",[1],"lottery-draw-share-area-prize-draw-box .",[1],"share-txt-box .",[1],"share-txt-box-01,.",[1],"lottery-draw .",[1],"lottery-draw-share-area-prize-draw-box .",[1],"share-txt-box .",[1],"share-txt-box-02{-ms-flex-align:center;-ms-flex-pack:start;align-items:center;display:-ms-flexbox;display:flex;justify-content:flex-start}\n.",[1],"lottery-draw .",[1],"lottery-draw-share-area-prize-draw-box .",[1],"share-txt-box .",[1],"share-txt{color:rgba(0,0,0,.6);font-family:PingFang SC;font-size:",[0,22],";font-weight:400;letter-spacing:.04em;line-height:normal;z-index:0}\n.",[1],"lottery-draw-share-area-prize-draw{background-color:initial;border:0;border-radius:0;height:100%;left:0;line-height:inherit;margin-top:",[0,-.5],";padding-left:0;padding-right:0;position:absolute;top:0;width:100%}\n.",[1],"lottery-draw .",[1],"lottery-draw-share-area-prize-draw::after{border:0}\n.",[1],"lottery-draw-modal{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;height:100%;justify-content:center;left:0;position:fixed;top:0;width:100%;z-index:9999}\n.",[1],"lottery-draw-modal-body{position:relative;z-index:1}\n.",[1],"lottery-draw-modal-box{position:relative}\n.",[1],"lottery-draw-modal-image{display:block;width:100%}\n.",[1],"lottery-draw-modal-image.",[1],"transition{width:",[0,750],"}\n.",[1],"lottery-draw-modal-image.",[1],"animation{-webkit-animation-duration:1s;animation-duration:1s;-webkit-animation-iteration-count:1;animation-iteration-count:1;-webkit-animation-name:scaleAnimation;animation-name:scaleAnimation;-webkit-transition-timing-function:linear;-o-transition-timing-function:linear;transition-timing-function:linear;width:",[0,580],"}\n.",[1],"lottery-draw-modal-trigger-area{bottom:",[0,44],";height:",[0,80],";left:50%;position:absolute;-webkit-transform:translateX(-50%);-ms-transform:translateX(-50%);transform:translateX(-50%);width:100%}\n.",[1],"lottery-draw-modal-close{margin-top:",[0,52],";text-align:center}\n.",[1],"lottery-draw-modal-close-icon{height:",[0,60],";width:",[0,60],"}\n.",[1],"lottery-draw-modal-mask{background-color:rgba(0,0,0,.8);height:100%;position:absolute;width:100%}\n.",[1],"lottery-draw-empty{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;color:rgba(0,0,0,.6);display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;font-size:",[0,28],";font-weight:400;height:100%;justify-content:center;width:100%}\n.",[1],"lottery-draw-empty-img{height:",[0,320],";width:",[0,320],"}\n.",[1],"lottery-draw .",[1],"modal_container,.",[1],"lottery-draw-empty-button{-ms-flex-pack:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:center}\n.",[1],"lottery-draw-empty-button{background:#000;border-radius:",[0,4],";color:#fefffa;font-family:PingFang SC;font-size:",[0,28],";font-weight:500;gap:",[0,10],";height:",[0,76],";line-height:",[0,44],";margin-top:",[0,40],";padding:",[0,16]," ",[0,32],";width:",[0,192],"}\n.",[1],"lottery-draw .",[1],"modal_container{-ms-flex-align:center;align-items:center;height:100%;width:100%}\n.",[1],"lottery-draw .",[1],"modal_container .",[1],"address_box{background:#fefffa;-webkit-box-sizing:border-box;box-sizing:border-box;padding:",[0,40],";width:",[0,640],"}\n.",[1],"lottery-draw .",[1],"modal_container .",[1],"address-title-box{margin-bottom:",[0,60],"}\n.",[1],"lottery-draw .",[1],"modal_container .",[1],"address-title-box .",[1],"address-title{color:#000;font-family:PingFang SC;font-size:",[0,36],";font-weight:500;line-height:",[0,72],"}\n.",[1],"lottery-draw .",[1],"modal_container .",[1],"address-title-box .",[1],"address-title-additional{color:#777;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,40],"}\n.",[1],"lottery-draw .",[1],"modal_container .",[1],"address-content-box{-ms-flex-pack:center;background:#f3f3f3;border-radius:",[0,4],";-webkit-box-sizing:border-box;box-sizing:border-box;color:#000;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;justify-content:center;letter-spacing:0;line-height:",[0,40],";padding:",[0,24]," ",[0,32],"}\n.",[1],"lottery-draw .",[1],"modal_container .",[1],"address-content-box .",[1],"address-text-name-content{color:#999;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0;line-height:",[0,32],";margin-top:",[0,4],"}\n.",[1],"lottery-draw .",[1],"modal_container .",[1],"address-button{-ms-flex-align:center;-ms-flex-pack:justify;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;font-size:",[0,28],";justify-content:space-between;margin-top:",[0,60],"}\n.",[1],"lottery-draw .",[1],"modal_container .",[1],"address-button .",[1],"button-black,.",[1],"lottery-draw .",[1],"modal_container .",[1],"address-button .",[1],"button-white{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;border-radius:",[0,4],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,76],";justify-content:center;width:",[0,264],"}\n.",[1],"lottery-draw .",[1],"modal_container .",[1],"address-button .",[1],"button-white{border:",[0,2]," solid #ccc;-webkit-box-sizing:border-box;box-sizing:border-box}\n.",[1],"lottery-draw .",[1],"modal_container .",[1],"address-button .",[1],"button-black{background:#000;color:#fefffa}\n.",[1],"lottery-draw .",[1],"modal-lottery-guide__container{background-color:rgba(0,0,0,.8);display:none;height:100vh;position:absolute;width:100%;z-index:10}\n.",[1],"lottery-draw .",[1],"modal-lottery-guide__container[class~\x3dshow]{display:block}\n.",[1],"lottery-draw .",[1],"modal-lottery-guide__modal{display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;height:100%;width:100%}\n.",[1],"lottery-draw .",[1],"modal-lottery-guide__modal-mask{-ms-flex:1;flex:1;width:100%}\n.",[1],"lottery-draw .",[1],"modal-lottery-guide__modal-bottom-content{bottom:0;height:auto;position:relative;width:100%}\n.",[1],"lottery-draw .",[1],"modal-lottery-guide__modal-bottom-content--bg{display:block;height:100%;width:100%}\n.",[1],"lottery-draw .",[1],"modal-lottery-guide__modal-bottom-content--close{height:10%;position:absolute;right:0;top:0;width:11%}\n.",[1],"lottery-draw .",[1],"modal-lottery-guide__modal-bottom-content--add{bottom:0;height:30%;left:0;position:absolute;right:0;width:100%}\n.",[1],"lottery-draw .",[1],"modal-password{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:100%;justify-content:center;width:100%}\n.",[1],"lottery-draw .",[1],"modal-password__container{position:relative;width:",[0,600],"}\n.",[1],"lottery-draw .",[1],"modal-password__container__input,.",[1],"lottery-draw .",[1],"modal-password__container__trigger-area{left:50%;position:absolute;-webkit-transform:translateX(-50%);-ms-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"lottery-draw .",[1],"modal-password__container__input{background:#fefffa;border:",[0,2]," solid hsla(0,0%,60%,.3);border-radius:",[0,8],";bottom:",[0,202],";-webkit-box-sizing:border-box;box-sizing:border-box;height:",[0,112],";text-align:center;width:",[0,480],"}\n.",[1],"lottery-draw .",[1],"modal-password__container__trigger-area{bottom:",[0,72],";height:",[0,96],";width:",[0,400],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/lottery_draw/index.wxss:1:7029)",{path:"./pages/lottery_draw/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/lottery_draw/index.wxml'] = [ $gwx7, './pages/lottery_draw/index.wxml' ];
		else __wxAppCode__['pages/lottery_draw/index.wxml'] = $gwx7( './pages/lottery_draw/index.wxml' );
				__wxAppCode__['pages/lottery_draw/lottery_record/_component/lottery_record_list/index.wxss'] = setCssToHead([".",[1],"lottery-record{background:#f6f6f6;height:100%;width:100%}\n.",[1],"lottery-record-container{-webkit-box-sizing:border-box;box-sizing:border-box;height:100%;width:100%}\n.",[1],"lottery-record-item{-ms-flex-pack:justify;-ms-flex-align:center;align-items:center;background-color:#fefffa;border-radius:",[0,8],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:space-between;margin:",[0,24],";padding:",[0,24],"}\n.",[1],"lottery-record-item-text,.",[1],"lottery-record-item-title{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;font-family:PingFang SC;letter-spacing:0;line-height:",[0,40],";overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"lottery-record-item-title{color:#000;font-size:",[0,30],";font-weight:500;margin-bottom:",[0,12],"}\n.",[1],"lottery-record-item-text{color:#666;font-size:",[0,24],"}\n.",[1],"lottery-record-item-btn{background-color:#fefffa;border:",[0,2]," solid #ccc;border-radius:",[0,4],";-webkit-box-sizing:border-box;box-sizing:border-box;font-family:PingFang SC;font-size:",[0,24],";font-weight:500;height:",[0,58],";line-height:",[0,34],";padding:",[0,12],";width:",[0,152],"}\n.",[1],"lottery-record-item-btn::after{display:none}\n.",[1],"lottery-record-no-more{color:#898989;font-size:",[0,28],";height:",[0,50],";line-height:",[0,50],";text-align:center;width:100%}\n.",[1],"lottery-record .",[1],"modal_container,.",[1],"lottery-record-empty{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;height:100%;justify-content:center;width:100%}\n.",[1],"lottery-record-empty{color:rgba(0,0,0,.6);-ms-flex-direction:column;flex-direction:column;font-size:",[0,28],";font-weight:400}\n.",[1],"lottery-record-empty-img{height:",[0,320],";width:",[0,320],"}\n.",[1],"lottery-record-bottom{height:",[0,48],";width:100%}\n.",[1],"lottery-record .",[1],"modal_container{-ms-flex-direction:row;flex-direction:row}\n.",[1],"lottery-record .",[1],"modal_container .",[1],"address_box{background:#fefffa;-webkit-box-sizing:border-box;box-sizing:border-box;padding:",[0,40],";width:",[0,640],"}\n.",[1],"lottery-record .",[1],"modal_container .",[1],"address-title-box{margin-bottom:",[0,60],"}\n.",[1],"lottery-record .",[1],"modal_container .",[1],"address-title-box .",[1],"address-title{color:#000;font-family:PingFang SC;font-size:",[0,36],";font-weight:500;line-height:",[0,72],"}\n.",[1],"lottery-record .",[1],"modal_container .",[1],"address-title-box .",[1],"address-title-additional{color:#777;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,40],"}\n.",[1],"lottery-record .",[1],"modal_container .",[1],"address-content-box{-ms-flex-pack:center;background:#f3f3f3;border-radius:",[0,4],";-webkit-box-sizing:border-box;box-sizing:border-box;color:#000;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;justify-content:center;letter-spacing:0;line-height:",[0,40],";padding:",[0,24]," ",[0,32],"}\n.",[1],"lottery-record .",[1],"modal_container .",[1],"address-content-box .",[1],"address-text-name-content{color:#999;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0;line-height:",[0,32],";margin-top:",[0,4],"}\n.",[1],"lottery-record .",[1],"modal_container .",[1],"address-button{-ms-flex-align:center;-ms-flex-pack:justify;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;font-size:",[0,28],";justify-content:space-between;margin-top:",[0,60],"}\n.",[1],"lottery-record .",[1],"modal_container .",[1],"address-button .",[1],"button-black,.",[1],"lottery-record .",[1],"modal_container .",[1],"address-button .",[1],"button-white{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;border-radius:",[0,4],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,76],";justify-content:center;width:",[0,264],"}\n.",[1],"lottery-record .",[1],"modal_container .",[1],"address-button .",[1],"button-white{border:",[0,2]," solid #ccc;-webkit-box-sizing:border-box;box-sizing:border-box}\n.",[1],"lottery-record .",[1],"modal_container .",[1],"address-button .",[1],"button-black{background:#000;color:#fefffa}\n",],undefined,{path:"./pages/lottery_draw/lottery_record/_component/lottery_record_list/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/lottery_draw/lottery_record/_component/lottery_record_list/index.wxml'] = [ $gwx7, './pages/lottery_draw/lottery_record/_component/lottery_record_list/index.wxml' ];
		else __wxAppCode__['pages/lottery_draw/lottery_record/_component/lottery_record_list/index.wxml'] = $gwx7( './pages/lottery_draw/lottery_record/_component/lottery_record_list/index.wxml' );
				__wxAppCode__['pages/lottery_draw/lottery_record/_component/task_record_list/index.wxss'] = setCssToHead([".",[1],"lottery-record-task{background:#f6f6f6;height:100%;width:100%}\n.",[1],"lottery-record-task-container{-webkit-box-sizing:border-box;box-sizing:border-box;height:100%;width:100%}\n.",[1],"lottery-record-task-item{-ms-flex-pack:justify;-ms-flex-align:center;align-items:center;background-color:#fefffa;border-radius:",[0,8],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:space-between;margin:",[0,24],";padding:",[0,28]," ",[0,24]," ",[0,24],"}\n.",[1],"lottery-record-task-item-text_box .",[1],"lottery-record-task-item-text,.",[1],"lottery-record-task-item-title{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;font-family:PingFang SC;letter-spacing:0;line-height:",[0,40],";overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"lottery-record-task-item-title{color:#000;font-size:",[0,30],";font-weight:500;margin-bottom:",[0,12],"}\n.",[1],"lottery-record-task-item-text_box{display:-ms-flexbox;display:flex}\n.",[1],"lottery-record-task-item-text_box .",[1],"lottery-record-task-item-text{color:#666;font-size:",[0,24],"}\n.",[1],"lottery-record-task-item-text_box .",[1],"lottery-record-task-item-img-box{height:",[0,28],";margin-left:",[0,32],";width:",[0,28],"}\n.",[1],"lottery-record-task-item-text_box .",[1],"lottery-record-task-item-img-box .",[1],"lottery-record-task-item-img{height:100%;width:100%}\n.",[1],"lottery-record-task-item .",[1],"lottery-record-task-item-text_time{color:#999;font-family:PingFang SC;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,40],"}\n.",[1],"lottery-record-task-item-btn{background-color:#fefffa;border:",[0,2]," solid #ccc;border-radius:",[0,4],";-webkit-box-sizing:border-box;box-sizing:border-box;font-family:PingFang SC;font-size:",[0,24],";font-weight:500;height:",[0,58],";line-height:",[0,34],";padding:",[0,12],";width:",[0,152],"}\n.",[1],"lottery-record-task-item-btn::after{display:none}\n.",[1],"lottery-record-task-no-more{color:#898989;font-size:",[0,28],";height:",[0,50],";line-height:",[0,50],";text-align:center;width:100%}\n.",[1],"lottery-record-task .",[1],"modal_container,.",[1],"lottery-record-task-empty{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;height:100%;justify-content:center;width:100%}\n.",[1],"lottery-record-task-empty{color:rgba(0,0,0,.6);-ms-flex-direction:column;flex-direction:column;font-size:",[0,28],";font-weight:400}\n.",[1],"lottery-record-task-empty-img{height:",[0,320],";width:",[0,320],"}\n.",[1],"lottery-record-task-bottom{height:",[0,48],";width:100%}\n.",[1],"lottery-record-task .",[1],"modal_container{-ms-flex-direction:row;flex-direction:row}\n.",[1],"lottery-record-task .",[1],"modal_container .",[1],"address_box{background:#fefffa;-webkit-box-sizing:border-box;box-sizing:border-box;padding:",[0,40],";width:",[0,640],"}\n.",[1],"lottery-record-task .",[1],"modal_container .",[1],"address-title-box{margin-bottom:",[0,60],"}\n.",[1],"lottery-record-task .",[1],"modal_container .",[1],"address-title-box .",[1],"address-title{color:#000;font-family:PingFang SC;font-size:",[0,36],";font-weight:500;line-height:",[0,72],"}\n.",[1],"lottery-record-task .",[1],"modal_container .",[1],"address-title-box .",[1],"address-title-additional{color:#777;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,40],"}\n.",[1],"lottery-record-task .",[1],"modal_container .",[1],"address-content-box{-ms-flex-pack:center;background:#f3f3f3;border-radius:",[0,4],";-webkit-box-sizing:border-box;box-sizing:border-box;color:#000;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;justify-content:center;letter-spacing:0;line-height:",[0,40],";padding:",[0,24]," ",[0,32],"}\n.",[1],"lottery-record-task .",[1],"modal_container .",[1],"address-content-box .",[1],"address-text-name-content{color:#999;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0;line-height:",[0,32],";margin-top:",[0,4],"}\n.",[1],"lottery-record-task .",[1],"modal_container .",[1],"address-button{-ms-flex-align:center;-ms-flex-pack:justify;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;font-size:",[0,28],";justify-content:space-between;margin-top:",[0,60],"}\n.",[1],"lottery-record-task .",[1],"modal_container .",[1],"address-button .",[1],"button-black,.",[1],"lottery-record-task .",[1],"modal_container .",[1],"address-button .",[1],"button-white{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;border-radius:",[0,4],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,76],";justify-content:center;width:",[0,264],"}\n.",[1],"lottery-record-task .",[1],"modal_container .",[1],"address-button .",[1],"button-white{border:",[0,2]," solid #ccc;-webkit-box-sizing:border-box;box-sizing:border-box}\n.",[1],"lottery-record-task .",[1],"modal_container .",[1],"address-button .",[1],"button-black{background:#000;color:#fefffa}\n",],undefined,{path:"./pages/lottery_draw/lottery_record/_component/task_record_list/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/lottery_draw/lottery_record/_component/task_record_list/index.wxml'] = [ $gwx7, './pages/lottery_draw/lottery_record/_component/task_record_list/index.wxml' ];
		else __wxAppCode__['pages/lottery_draw/lottery_record/_component/task_record_list/index.wxml'] = $gwx7( './pages/lottery_draw/lottery_record/_component/task_record_list/index.wxml' );
				__wxAppCode__['pages/lottery_draw/lottery_record/index.wxss'] = setCssToHead([".",[1],"lottery-record{background:#f6f6f6;height:100vh;width:100%}\n.",[1],"lottery-record-container{-webkit-box-sizing:border-box;box-sizing:border-box;height:100%;width:100%}\n.",[1],"lottery-record-item{-ms-flex-pack:justify;-ms-flex-align:center;align-items:center;background-color:#fefffa;border-radius:",[0,8],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;justify-content:space-between;margin:",[0,24],";padding:",[0,24],"}\n.",[1],"lottery-record-item-text,.",[1],"lottery-record-item-title{-webkit-box-orient:vertical;-webkit-line-clamp:1;display:-webkit-box;font-family:PingFang SC;letter-spacing:0;line-height:",[0,40],";overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"lottery-record-item-title{color:#000;font-size:",[0,30],";font-weight:500;margin-bottom:",[0,12],"}\n.",[1],"lottery-record-item-text{color:#666;font-size:",[0,24],"}\n.",[1],"lottery-record-item-btn{background-color:#fefffa;border:",[0,2]," solid #ccc;border-radius:",[0,4],";-webkit-box-sizing:border-box;box-sizing:border-box;font-family:PingFang SC;font-size:",[0,24],";font-weight:500;height:",[0,58],";line-height:",[0,34],";padding:",[0,12],";width:",[0,152],"}\n.",[1],"lottery-record-item-btn::after{display:none}\n.",[1],"lottery-record-no-more{color:#898989;font-size:",[0,28],";height:",[0,50],";line-height:",[0,50],";text-align:center;width:100%}\n.",[1],"lottery-record-empty{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;color:rgba(0,0,0,.6);display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;font-size:",[0,28],";font-weight:400;height:100%;justify-content:center;width:100%}\n.",[1],"lottery-record-empty-img{height:",[0,320],";width:",[0,320],"}\n.",[1],"lottery-record-bottom{height:",[0,48],";width:100%}\n.",[1],"modal_container{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:100%;justify-content:center;width:100%}\n.",[1],"modal_container .",[1],"address_box{background:#fefffa;-webkit-box-sizing:border-box;box-sizing:border-box;padding:",[0,40],";width:",[0,640],"}\n.",[1],"modal_container .",[1],"address-title-box{margin-bottom:",[0,60],"}\n.",[1],"modal_container .",[1],"address-title-box .",[1],"address-title{color:#000;font-family:PingFang SC;font-size:",[0,36],";font-weight:500;line-height:",[0,72],"}\n.",[1],"modal_container .",[1],"address-content-box .",[1],"address-text-name-content,.",[1],"modal_container .",[1],"address-title-box .",[1],"address-title-additional{color:#777;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,40],"}\n.",[1],"modal_container .",[1],"address-content-box{-ms-flex-pack:center;background:#f3f3f3;border-radius:",[0,4],";-webkit-box-sizing:border-box;box-sizing:border-box;color:#000;display:-ms-flexbox;display:flex;-ms-flex-direction:column;flex-direction:column;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500;justify-content:center;letter-spacing:0;line-height:",[0,40],";padding:",[0,24]," ",[0,32],"}\n.",[1],"modal_container .",[1],"address-content-box .",[1],"address-text-name-content{color:#999;font-size:",[0,26],";line-height:",[0,32],";margin-top:",[0,4],"}\n.",[1],"modal_container .",[1],"address-button{-ms-flex-align:center;-ms-flex-pack:justify;align-items:center;display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;font-size:",[0,28],";justify-content:space-between;margin-top:",[0,60],"}\n.",[1],"modal_container .",[1],"address-button .",[1],"button-black,.",[1],"modal_container .",[1],"address-button .",[1],"button-white{-ms-flex-pack:center;-ms-flex-align:center;align-items:center;border-radius:",[0,4],";display:-ms-flexbox;display:flex;-ms-flex-direction:row;flex-direction:row;height:",[0,76],";justify-content:center;width:",[0,264],"}\n.",[1],"modal_container .",[1],"address-button .",[1],"button-white{border:",[0,2]," solid #ccc;-webkit-box-sizing:border-box;box-sizing:border-box}\n.",[1],"modal_container .",[1],"address-button .",[1],"button-black{background:#000;color:#fefffa}\n",],undefined,{path:"./pages/lottery_draw/lottery_record/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/lottery_draw/lottery_record/index.wxml'] = [ $gwx7, './pages/lottery_draw/lottery_record/index.wxml' ];
		else __wxAppCode__['pages/lottery_draw/lottery_record/index.wxml'] = $gwx7( './pages/lottery_draw/lottery_record/index.wxml' );
		 
     ;var __subPageFrameEndTime__ = Date.now() 	 