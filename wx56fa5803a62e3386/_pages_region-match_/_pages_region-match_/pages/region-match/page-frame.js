     var __subPageFrameStartTime__ = __subPageFrameStartTime__ || Date.now();      var __webviewId__ = __webviewId__;      var __wxAppCode__= __wxAppCode__ || {};      var __WXML_GLOBAL__= __WXML_GLOBAL__ || {entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};      var __vd_version_info__=__vd_version_info__||{};      
     /*v0.5vv_20211229_syb_scopedata*/window.__wcc_version__='v0.5vv_20211229_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx24=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx24:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx24 || [];
function gz$gwx24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_1)return __WXML_GLOBAL__.ops_cached.$gwx24_1
__WXML_GLOBAL__.ops_cached.$gwx24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'报名参赛'])
Z([3,'reload'])
Z([[7],[3,'pageState']])
Z([3,'main page-safe-bottom'])
Z([3,'mt_30r pl_30r pr_30r'])
Z([3,'fs_40 fw_600 mb_20r'])
Z([a,[[6],[[7],[3,'detail']],[3,'title']],[3,' '],[[6],[[7],[3,'detail']],[3,'match_group_name']]])
Z([3,'fs_28r lh_150p'])
Z([a,[3,'比赛时间：'],[[6],[[7],[3,'detail']],[3,'startDateText']],[3,' - '],[[6],[[7],[3,'detail']],[3,'endDateText']]])
Z(z[7])
Z([a,[3,' 比赛地点：'],[[6],[[7],[3,'detail']],[3,'match_city_name']],[3,' · '],[[6],[[7],[3,'detail']],[3,'match_address']],z[6][2]])
Z([[2,'!='],[[6],[[7],[3,'detail']],[3,'enroll_fee']],[1,0]])
Z(z[7])
Z([a,[3,' 报名费用：'],[[6],[[7],[3,'detail']],[3,'enroll_fee']],z[6][2]])
Z(z[4])
Z([3,'mb_20r flex justify-between'])
Z([3,'grow_1'])
Z([3,'参赛人信息'])
Z([[2,'!='],[[7],[3,'player_info']],[1,null]])
Z([3,'addPlayerInfo'])
Z([3,'fs_24r c_primary underline'])
Z([3,' 修改参赛人 '])
Z(z[18])
Z([1,false])
Z([3,'card-form'])
Z([3,'index'])
Z([3,'field'])
Z([[7],[3,'formFields']])
Z(z[26])
Z([[6],[[7],[3,'field']],[3,'label']])
Z([3,'true'])
Z([3,'text'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'player_info']],[[6],[[7],[3,'field']],[3,'field']]],[1,'undefined']],[1,''],[[6],[[7],[3,'player_info']],[[6],[[7],[3,'field']],[3,'field']]]])
Z([3,'pt_30r'])
Z(z[19])
Z([3,'primary'])
Z([3,'添加参赛选手信息'])
Z([3,'pl_30r pr_30r'])
Z([3,'submitMatch'])
Z(z[35])
Z([3,'确认报名'])
Z([3,'onUsePointConfirm'])
Z([[7],[3,'detail']])
Z([[7],[3,'showUsePoint']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_1);return __WXML_GLOBAL__.ops_cached.$gwx24_1
}
function gz$gwx24_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_2)return __WXML_GLOBAL__.ops_cached.$gwx24_2
__WXML_GLOBAL__.ops_cached.$gwx24_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'城市赛详情'])
Z([3,'loadPage'])
Z([[7],[3,'pageState']])
Z([3,'main page-safe-bottom'])
Z([3,'poster mb_20r'])
Z([3,'poster-image'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'detail']],[3,'cover_img']])
Z([3,'mt_30r pl_30r pr_30r'])
Z([3,'fs_40 fw_600 mb_20r'])
Z([a,[[6],[[7],[3,'detail']],[3,'title']],[3,' '],[[6],[[7],[3,'detail']],[3,'match_group_name']]])
Z([3,'fs_28r lh_150p'])
Z([a,[3,'比赛时间：'],[[6],[[7],[3,'detail']],[3,'startDateText']],[3,' - '],[[6],[[7],[3,'detail']],[3,'endDateText']]])
Z(z[11])
Z([a,[3,' 比赛地点：'],[[6],[[7],[3,'detail']],[3,'match_city_name']],[3,' · '],[[6],[[7],[3,'detail']],[3,'match_address']],z[10][2]])
Z([[2,'!='],[[6],[[7],[3,'detail']],[3,'enroll_fee']],[1,0]])
Z(z[11])
Z([a,[3,' 报名费用：'],[[6],[[7],[3,'detail']],[3,'enroll_fee']],z[10][2]])
Z(z[8])
Z([3,'mb_20r'])
Z([3,'报名流程'])
Z([3,'fs_28r lh_150p flex'])
Z([3,'本场名额：'])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'custom_gender_switch']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'enroll_man_limits']],[1,0]])
Z([3,'mr_20r'])
Z([a,[3,' 男 '],[[6],[[7],[3,'detail']],[3,'enroll_man_limits']],z[10][2]])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'enroll_women_limits']],[1,0]])
Z(z[25])
Z([a,[3,' 女 '],[[6],[[7],[3,'detail']],[3,'enroll_women_limits']],z[10][2]])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'enroll_limits']],[1,0]])
Z(z[25])
Z([a,[[6],[[7],[3,'detail']],[3,'enroll_limits']]])
Z(z[11])
Z([a,[3,'开始报名：'],[[6],[[7],[3,'detail']],[3,'signUpTimeText']]])
Z(z[11])
Z([a,[3,'报名截止：'],[[6],[[7],[3,'detail']],[3,'signEndTimeText']]])
Z([[2,'!='],[[6],[[7],[3,'detail']],[3,'draw_start_time']],[1,0]])
Z(z[11])
Z([a,[3,' 抽签时间：'],[[6],[[7],[3,'detail']],[3,'drawTimeText']],z[10][2]])
Z(z[11])
Z([a,[3,'开赛时间：'],[[6],[[7],[3,'detail']],[3,'startTimeText']]])
Z(z[8])
Z(z[19])
Z([3,'赛事详情'])
Z([[8],'wxParseData',[[6],[[7],[3,'content']],[3,'nodes']]])
Z([3,'wxParse'])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'agreement_content']],[[6],[[7],[3,'detail']],[3,'showAgreement']]])
Z(z[19])
Z([3,'自愿参赛承诺书'])
Z([[2,'?:'],[[7],[3,'read']],[1,'onAgreeChange'],[1,'onAgreeShow']])
Z([3,'onAgreeShow'])
Z([[7],[3,'agree']])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'detail']],[3,'buttonText']],[[6],[[7],[3,'detail']],[3,'enrollbtns']]],[1,'10'],[1,'24']])
Z([3,'fs_28r fw_600 c_primary mb_10r'])
Z([a,[[6],[[7],[3,'detail']],[3,'statusText']]])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'countdownLabel']],[[2,'>'],[[6],[[7],[3,'detail']],[3,'countdown']],[1,0]]])
Z([3,'onCountdown'])
Z([3,'reload'])
Z([[6],[[7],[3,'detail']],[3,'countdown']])
Z([3,'countdown fs_28r'])
Z([a,[[6],[[7],[3,'detail']],[3,'countdownLabel']],z[10][2],[[7],[3,'countdownText']]])
Z([3,'14'])
Z([[2,'!'],[[7],[3,'mobilephone']]])
Z([3,'toRegister'])
Z([3,'primary'])
Z([3,' 去注册 '])
Z([[6],[[7],[3,'detail']],[3,'enrollbtns']])
Z([3,'10'])
Z(z[67])
Z([3,'id'])
Z([[2,'/'],[1,24],[[6],[[6],[[7],[3,'detail']],[3,'enrollbtns']],[3,'length']]])
Z([[2,'||'],[[6],[[7],[3,'detail']],[3,'buttonAction']],[1,'']])
Z([[6],[[7],[3,'item']],[3,'sex']])
Z([[6],[[7],[3,'item']],[3,'disabled']])
Z(z[65])
Z([a,[[6],[[7],[3,'item']],[3,'text']]])
Z([a,[[6],[[7],[3,'item']],[3,'info']]])
Z([[6],[[7],[3,'detail']],[3,'buttonText']])
Z(z[68])
Z([3,'12'])
Z([[6],[[7],[3,'detail']],[3,'buttonTextSub']])
Z([[2,'||'],[[6],[[7],[3,'detail']],[3,'buttonSubAction']],[1,'']])
Z([[6],[[7],[3,'detail']],[3,'disabledSub']])
Z(z[65])
Z([a,z[10][2],[[6],[[7],[3,'detail']],[3,'buttonTextSub']],z[10][2]])
Z([3,'height: 1px'])
Z([[2,'?:'],[[6],[[7],[3,'detail']],[3,'buttonTextSub']],[1,'12'],[1,'24']])
Z(z[72])
Z([[6],[[7],[3,'detail']],[3,'disabled']])
Z(z[65])
Z([a,[[6],[[7],[3,'detail']],[3,'buttonText']]])
Z([[6],[[7],[3,'detail']],[3,'enrollInfo']])
Z([a,[[6],[[7],[3,'detail']],[3,'enrollInfo']]])
Z([3,'180rpx'])
Z([3,'140rpx'])
Z([3,'138rpx'])
Z([3,'612rpx'])
Z([3,'720rpx'])
Z([3,'onShareShow'])
Z([3,'share'])
Z([3,'scaleToFill'])
Z([3,'https://img.fishfay.com/fila_kids_club/assets/share_float.f051fa85cff2c15d18577b58205ad087.png'])
Z([[9],[[8],'icons',[[7],[3,'icons']]],[[8],'showShare',[[7],[3,'showShare']]]])
Z(z[100])
Z([3,'onAgreeConfirm'])
Z([3,'onAgreeCancel'])
Z([[6],[[7],[3,'detail']],[3,'agreement_content']])
Z([[7],[3,'showAgree']])
Z(z[49])
Z([a,[[7],[3,'host']],[3,'/fila_kids_scan?path\x3d'],[[7],[3,'path']],[3,'\x26id\x3d'],[[6],[[7],[3,'detail']],[3,'id']],[3,'\x26share_uid\x3d'],[[7],[3,'uid']],[3,'\x26utm_source\x3d'],[[7],[3,'utm_source']]])
Z([[6],[[7],[3,'detail']],[3,'poster_src']])
Z([[7],[3,'showPoster']])
Z([a,[[6],[[7],[3,'detail']],[3,'startDateText']],[3,' — '],[[6],[[7],[3,'detail']],[3,'endDateText']]])
Z([a,[[6],[[7],[3,'detail']],[3,'match_city_name']],[3,' · '],[[6],[[7],[3,'detail']],[3,'match_address']]])
Z([3,'扫码查看赛事详情'])
Z([a,[[6],[[7],[3,'detail']],[3,'title']],[3,' '],[[6],[[7],[3,'detail']],[3,'match_group_name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx24_2);return __WXML_GLOBAL__.ops_cached.$gwx24_2
}
function gz$gwx24_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_3)return __WXML_GLOBAL__.ops_cached.$gwx24_3
__WXML_GLOBAL__.ops_cached.$gwx24_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'poster mb_20r'])
Z([3,'poster-image'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'detail']],[3,'banner']])
Z([[7],[3,'topH']])
Z([3,'https://img.fishfay.com/fila_kids_club/assets/tennis.267771aaa72840bc639a29453a54dce2.png'])
Z([3,'onTabChange'])
Z([[7],[3,'tabActive']])
Z([[7],[3,'tabs']])
Z([[2,'==='],[[7],[3,'tabActive']],[1,'list']])
Z([3,'#fff'])
Z([3,'onFilterChange'])
Z([[7],[3,'gameFilter']])
Z([[6],[[7],[3,'game']],[3,'params']])
Z([3,'loadPage'])
Z([[7],[3,'pageState']])
Z([3,'tabs-content page-safe-bottom'])
Z([3,'tabs-content'])
Z([3,'tab-panel pl_30r pr_30r pt_20r'])
Z([[2,'!=='],[[7],[3,'tabActive']],[1,'intro']])
Z([3,'game-intro mt_30r'])
Z([3,'fs_40r mb_20r fw_600 c_0'])
Z([a,[[6],[[7],[3,'detail']],[3,'title']]])
Z([3,'flex mb_10r'])
Z([3,'icon-size mt_6r mr_20r shrink_0'])
Z([[6],[[7],[3,'icons']],[3,'duration']])
Z([3,'fs_24r lh_44r c_0'])
Z([a,[3,'赛季时间：'],[[6],[[7],[3,'detail']],[3,'match_time']]])
Z([3,'flex'])
Z(z[24])
Z([[6],[[7],[3,'icons']],[3,'location']])
Z(z[26])
Z([a,[3,'比赛地点：'],[[6],[[7],[3,'detail']],[3,'match_address']]])
Z([[7],[3,'matchContent']])
Z([3,'game-section'])
Z([3,'mb_30r'])
Z([3,'赛事详情'])
Z([[8],'wxParseData',[[6],[[7],[3,'matchContent']],[3,'nodes']]])
Z([3,'wxParse'])
Z([3,'tab-panel'])
Z([[2,'!=='],[[7],[3,'tabActive']],[1,'list']])
Z([3,'match-list pl_30r pr_30r'])
Z([[6],[[7],[3,'game']],[3,'list']])
Z([3,'id'])
Z([3,'toDetail'])
Z([3,'mt_30r'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'item']])
Z([[2,'||'],[[6],[[7],[3,'matchInfos']],[3,'listImgUrl']],[[7],[3,'match_bg']]])
Z([[6],[[7],[3,'item']],[3,'ended']])
Z([a,[[6],[[7],[3,'item']],[3,'startDateText']],[3,'  |  '],[[6],[[7],[3,'item']],[3,'match_address']]])
Z([[6],[[6],[[7],[3,'item']],[3,'match_status']],[3,'name']])
Z([a,[[6],[[7],[3,'item']],[3,'match_city_name']],[3,'站 · '],[[6],[[7],[3,'item']],[3,'match_group_name']]])
Z([[10],[[7],[3,'game']]])
Z([3,'more'])
Z(z[39])
Z([[2,'!=='],[[7],[3,'tabActive']],[1,'review']])
Z([[7],[3,'modules']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_3);return __WXML_GLOBAL__.ops_cached.$gwx24_3
}
function gz$gwx24_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_4)return __WXML_GLOBAL__.ops_cached.$gwx24_4
__WXML_GLOBAL__.ops_cached.$gwx24_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'报名参赛'])
Z([3,'loadPage'])
Z([[7],[3,'pageState']])
Z([3,'main page-safe-bottom'])
Z([[2,'=='],[[6],[[7],[3,'detail']],[3,'offline_pay_status']],[1,0]])
Z([3,'mt_60r pl_30r pr_30r pb_40r'])
Z([[7],[3,'code']])
Z([3,'onCodeChange'])
Z([3,''])
Z([3,'请输入报名码（进群缴费后获取）'])
Z([3,'submitCode'])
Z([3,'small'])
Z([3,'button'])
Z([3,'primary'])
Z([3,' 提交 '])
Z([[7],[3,'success']])
Z([3,'mt_60r pb_60r'])
Z([3,'报名成功！'])
Z([3,'mt_30r pl_30r pr_30r pd_40r'])
Z([[8],'wxParseData',[[6],[[7],[3,'result_page_content']],[3,'nodes']]])
Z([3,'wxParse'])
Z([3,'mt_40r pl_30r pr_30r pt_60r line'])
Z([3,'fs_40 fw_600 mb_20r'])
Z([a,[3,' '],[[6],[[7],[3,'detail']],[3,'match_title']],[3,' '],[[6],[[7],[3,'detail']],[3,'match_group_name']],[3,' ']])
Z([3,'fs_28r lh_150p'])
Z([a,[3,'比赛时间：'],[[6],[[7],[3,'detail']],[3,'startDateText']],[3,' - '],[[6],[[7],[3,'detail']],[3,'endDateText']]])
Z(z[24])
Z([a,[3,'比赛地点： '],[[6],[[7],[3,'detail']],[3,'match_address']]])
Z([[2,'!='],[[6],[[7],[3,'detail']],[3,'enroll_fee']],[1,0]])
Z(z[24])
Z([a,[3,' 报名费用：'],[[6],[[7],[3,'detail']],[3,'enroll_fee']],z[23][1]])
Z([[7],[3,'coupon_info']])
Z([3,'mb_40r mt_60r pl_30r pr_30r'])
Z(z[31])
Z([[2,'=='],[[6],[[7],[3,'coupon_info']],[3,'is_receive_all']],[1,false]])
Z(z[8])
Z([3,'getcollect'])
Z(z[13])
Z([3,'一键领取'])
Z([[6],[[7],[3,'recommend']],[3,'length']])
Z([3,'pt_40r pb_32r pl_32r pr_32r recommend-wrap'])
Z([3,'flex jc_between ai_center mb_30r'])
Z([3,'flex ai_center'])
Z([3,'猜你喜欢'])
Z(z[8])
Z([3,'margin: 40rpx -40rpx 0 -40rpx'])
Z([3,'flex'])
Z([3,'shrink_0'])
Z([3,'width: 28rpx'])
Z([[7],[3,'recommend']])
Z([3,'id'])
Z([3,'tapMiniProgram'])
Z([3,'ml_12r mr_12r shrink_0'])
Z([[6],[[7],[3,'item']],[3,'appid']])
Z([[6],[[7],[3,'item']],[3,'pagepath']])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'cover_img']])
Z([3,'width: 276rpx; height: 360rpx'])
Z(z[47])
Z(z[48])
Z([3,'goBackDetails'])
Z(z[13])
Z([3,'返回赛事详情'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_4);return __WXML_GLOBAL__.ops_cached.$gwx24_4
}
__WXML_GLOBAL__.ops_set.$gwx24=z;
__WXML_GLOBAL__.ops_init.$gwx24=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/region-match/enroll/index.wxml','/template/fail.wxml','./pages/region-match/match/index.wxml','/template/wxParse/wxParse.wxml','/template/share.wxml','./pages/region-match/overview/index.wxml','/template/more.wxml','./pages/region-match/result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
var xC=_n('navbar')
_rz(z,xC,'title',0,e,s,gg)
_(r,xC)
var oD=_mz(z,'page-holder',['bind:retry',1,'state',1],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',3,e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',4,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',5,e,s,gg)
var cI=_oz(z,6,e,s,gg)
_(oH,cI)
_(cF,oH)
var oJ=_n('view')
_rz(z,oJ,'class',7,e,s,gg)
var lK=_oz(z,8,e,s,gg)
_(oJ,lK)
_(cF,oJ)
var aL=_n('view')
_rz(z,aL,'class',9,e,s,gg)
var tM=_oz(z,10,e,s,gg)
_(aL,tM)
_(cF,aL)
var hG=_v()
_(cF,hG)
if(_oz(z,11,e,s,gg)){hG.wxVkey=1
var eN=_n('view')
_rz(z,eN,'class',12,e,s,gg)
var bO=_oz(z,13,e,s,gg)
_(eN,bO)
_(hG,eN)
}
hG.wxXCkey=1
_(fE,cF)
var oP=_n('view')
_rz(z,oP,'class',14,e,s,gg)
var oR=_n('view')
_rz(z,oR,'class',15,e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',16,e,s,gg)
var hU=_n('section-title')
var oV=_oz(z,17,e,s,gg)
_(hU,oV)
_(cT,hU)
_(oR,cT)
var fS=_v()
_(oR,fS)
if(_oz(z,18,e,s,gg)){fS.wxVkey=1
var cW=_mz(z,'view',['bind:tap',19,'class',1],[],e,s,gg)
var oX=_oz(z,21,e,s,gg)
_(cW,oX)
_(fS,cW)
}
fS.wxXCkey=1
_(oP,oR)
var xQ=_v()
_(oP,xQ)
if(_oz(z,22,e,s,gg)){xQ.wxVkey=1
var lY=_mz(z,'van-cell-group',['border',23,'customClass',1],[],e,s,gg)
var aZ=_v()
_(lY,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_mz(z,'van-cell',['center',-1,'title',29],[],b3,e2,gg)
var f7=_mz(z,'input',['disabled',30,'type',1,'value',2],[],b3,e2,gg)
_(o6,f7)
_(o4,o6)
return o4
}
aZ.wxXCkey=4
_2z(z,27,t1,e,s,gg,aZ,'field','index','field')
_(xQ,lY)
}
else{xQ.wxVkey=2
var c8=_n('view')
_rz(z,c8,'class',33,e,s,gg)
var h9=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',34,'type',1],[],e,s,gg)
var o0=_oz(z,36,e,s,gg)
_(h9,o0)
_(c8,h9)
_(xQ,c8)
}
xQ.wxXCkey=1
xQ.wxXCkey=3
xQ.wxXCkey=3
_(fE,oP)
_(oD,fE)
_(r,oD)
var cAB=_n('footer-bar')
var oBB=_n('view')
_rz(z,oBB,'class',37,e,s,gg)
var lCB=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',38,'type',1],[],e,s,gg)
var aDB=_oz(z,40,e,s,gg)
_(lCB,aDB)
_(oBB,lCB)
_(cAB,oBB)
_(r,cAB)
var tEB=_mz(z,'point-confirmation',['bind:usePointConfirm',41,'detail',1,'show',2],[],e,s,gg)
_(r,tEB)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[2]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx24_2()
var bGB=e_[x[2]].i
_ai(bGB,x[3],e_,x[2],1,1)
_ai(bGB,x[4],e_,x[2],2,2)
var oHB=_n('navbar')
_rz(z,oHB,'title',0,e,s,gg)
_(r,oHB)
var xIB=_mz(z,'page-holder',['bind:retry',1,'state',1],[],e,s,gg)
var oJB=_n('view')
_rz(z,oJB,'class',3,e,s,gg)
var fKB=_n('view')
_rz(z,fKB,'class',4,e,s,gg)
var cLB=_mz(z,'image',['class',5,'mode',1,'src',2],[],e,s,gg)
_(fKB,cLB)
_(oJB,fKB)
var hMB=_n('view')
_rz(z,hMB,'class',8,e,s,gg)
var cOB=_n('view')
_rz(z,cOB,'class',9,e,s,gg)
var oPB=_oz(z,10,e,s,gg)
_(cOB,oPB)
_(hMB,cOB)
var lQB=_n('view')
_rz(z,lQB,'class',11,e,s,gg)
var aRB=_oz(z,12,e,s,gg)
_(lQB,aRB)
_(hMB,lQB)
var tSB=_n('view')
_rz(z,tSB,'class',13,e,s,gg)
var eTB=_oz(z,14,e,s,gg)
_(tSB,eTB)
_(hMB,tSB)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,15,e,s,gg)){oNB.wxVkey=1
var bUB=_n('view')
_rz(z,bUB,'class',16,e,s,gg)
var oVB=_oz(z,17,e,s,gg)
_(bUB,oVB)
_(oNB,bUB)
}
oNB.wxXCkey=1
_(oJB,hMB)
var xWB=_n('view')
_rz(z,xWB,'class',18,e,s,gg)
var fYB=_n('view')
_rz(z,fYB,'class',19,e,s,gg)
var cZB=_n('section-title')
var h1B=_oz(z,20,e,s,gg)
_(cZB,h1B)
_(fYB,cZB)
_(xWB,fYB)
var o2B=_n('view')
_rz(z,o2B,'class',21,e,s,gg)
var o4B=_n('view')
var l5B=_oz(z,22,e,s,gg)
_(o4B,l5B)
_(o2B,o4B)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,23,e,s,gg)){c3B.wxVkey=1
var a6B=_v()
_(c3B,a6B)
if(_oz(z,24,e,s,gg)){a6B.wxVkey=1
var e8B=_n('view')
_rz(z,e8B,'class',25,e,s,gg)
var b9B=_oz(z,26,e,s,gg)
_(e8B,b9B)
_(a6B,e8B)
}
var t7B=_v()
_(c3B,t7B)
if(_oz(z,27,e,s,gg)){t7B.wxVkey=1
var o0B=_n('view')
_rz(z,o0B,'class',28,e,s,gg)
var xAC=_oz(z,29,e,s,gg)
_(o0B,xAC)
_(t7B,o0B)
}
a6B.wxXCkey=1
t7B.wxXCkey=1
}
else{c3B.wxVkey=2
var oBC=_v()
_(c3B,oBC)
if(_oz(z,30,e,s,gg)){oBC.wxVkey=1
var fCC=_n('view')
_rz(z,fCC,'class',31,e,s,gg)
var cDC=_oz(z,32,e,s,gg)
_(fCC,cDC)
_(oBC,fCC)
}
oBC.wxXCkey=1
}
c3B.wxXCkey=1
_(xWB,o2B)
var hEC=_n('view')
_rz(z,hEC,'class',33,e,s,gg)
var oFC=_oz(z,34,e,s,gg)
_(hEC,oFC)
_(xWB,hEC)
var cGC=_n('view')
_rz(z,cGC,'class',35,e,s,gg)
var oHC=_oz(z,36,e,s,gg)
_(cGC,oHC)
_(xWB,cGC)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,37,e,s,gg)){oXB.wxVkey=1
var lIC=_n('view')
_rz(z,lIC,'class',38,e,s,gg)
var aJC=_oz(z,39,e,s,gg)
_(lIC,aJC)
_(oXB,lIC)
}
var tKC=_n('view')
_rz(z,tKC,'class',40,e,s,gg)
var eLC=_oz(z,41,e,s,gg)
_(tKC,eLC)
_(xWB,tKC)
oXB.wxXCkey=1
_(oJB,xWB)
var bMC=_n('view')
_rz(z,bMC,'class',42,e,s,gg)
var oNC=_n('view')
_rz(z,oNC,'class',43,e,s,gg)
var xOC=_n('section-title')
var oPC=_oz(z,44,e,s,gg)
_(xOC,oPC)
_(oNC,xOC)
_(bMC,oNC)
var fQC=_v()
_(bMC,fQC)
var cRC=_oz(z,46,e,s,gg)
var hSC=_gd(x[2],cRC,e_,d_)
if(hSC){
var oTC=_1z(z,45,e,s,gg) || {}
var cur_globalf=gg.f
fQC.wxXCkey=3
hSC(oTC,oTC,fQC,gg)
gg.f=cur_globalf
}
else _w(cRC,x[2],4,1724)
_(oJB,bMC)
_(xIB,oJB)
_(r,xIB)
var cUC=_n('footer-bar')
var oVC=_v()
_(cUC,oVC)
if(_oz(z,47,e,s,gg)){oVC.wxVkey=1
var lWC=_n('view')
_rz(z,lWC,'class',48,e,s,gg)
var aXC=_mz(z,'agreement-checkbox',['agreement',49,'bind:change',1,'bind:viewAgreement',2,'checked',3],[],e,s,gg)
_(lWC,aXC)
_(oVC,lWC)
}
var tYC=_n('van-row')
var eZC=_n('van-col')
_rz(z,eZC,'span',53,e,s,gg)
var o2C=_n('view')
_rz(z,o2C,'class',54,e,s,gg)
var x3C=_oz(z,55,e,s,gg)
_(o2C,x3C)
_(eZC,o2C)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,56,e,s,gg)){b1C.wxVkey=1
var o4C=_n('view')
var f5C=_mz(z,'van-count-down',['useSlot',-1,'bind:change',57,'bind:finish',1,'time',2],[],e,s,gg)
var c6C=_n('text')
_rz(z,c6C,'class',60,e,s,gg)
var h7C=_oz(z,61,e,s,gg)
_(c6C,h7C)
_(f5C,c6C)
_(o4C,f5C)
_(b1C,o4C)
}
b1C.wxXCkey=1
b1C.wxXCkey=3
_(tYC,eZC)
var o8C=_n('van-col')
_rz(z,o8C,'span',62,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,63,e,s,gg)){c9C.wxVkey=1
var o0C=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',64,'type',1],[],e,s,gg)
var lAD=_oz(z,66,e,s,gg)
_(o0C,lAD)
_(c9C,o0C)
}
else if(_oz(z,67,e,s,gg)){c9C.wxVkey=2
var aBD=_n('van-row')
_rz(z,aBD,'gutter',68,e,s,gg)
var tCD=_v()
_(aBD,tCD)
var eDD=function(oFD,bED,xGD,gg){
var fID=_n('van-col')
_rz(z,fID,'span',71,oFD,bED,gg)
var cJD=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',72,'data-sex',1,'disabled',2,'type',3],[],oFD,bED,gg)
var hKD=_n('view')
var oLD=_oz(z,76,oFD,bED,gg)
_(hKD,oLD)
_(cJD,hKD)
var cMD=_n('view')
var oND=_oz(z,77,oFD,bED,gg)
_(cMD,oND)
_(cJD,cMD)
_(fID,cJD)
_(xGD,fID)
return xGD
}
tCD.wxXCkey=4
_2z(z,69,eDD,e,s,gg,tCD,'item','index','id')
_(c9C,aBD)
}
else if(_oz(z,78,e,s,gg)){c9C.wxVkey=3
var lOD=_n('van-row')
_rz(z,lOD,'gutter',79,e,s,gg)
var aPD=_n('van-col')
_rz(z,aPD,'span',80,e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,81,e,s,gg)){tQD.wxVkey=1
var eRD=_mz(z,'van-button',['block',-1,'plain',-1,'square',-1,'bind:click',82,'disabled',1,'type',2],[],e,s,gg)
var bSD=_oz(z,85,e,s,gg)
_(eRD,bSD)
_(tQD,eRD)
}
else{tQD.wxVkey=2
var oTD=_n('view')
_rz(z,oTD,'style',86,e,s,gg)
_(tQD,oTD)
}
tQD.wxXCkey=1
tQD.wxXCkey=3
_(lOD,aPD)
var xUD=_n('van-col')
_rz(z,xUD,'span',87,e,s,gg)
var oVD=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',88,'disabled',1,'type',2],[],e,s,gg)
var cXD=_n('view')
var hYD=_oz(z,91,e,s,gg)
_(cXD,hYD)
_(oVD,cXD)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,92,e,s,gg)){fWD.wxVkey=1
var oZD=_n('view')
var c1D=_oz(z,93,e,s,gg)
_(oZD,c1D)
_(fWD,oZD)
}
fWD.wxXCkey=1
_(xUD,oVD)
_(lOD,xUD)
_(c9C,lOD)
}
c9C.wxXCkey=1
c9C.wxXCkey=3
c9C.wxXCkey=3
c9C.wxXCkey=3
_(tYC,o8C)
_(cUC,tYC)
oVC.wxXCkey=1
oVC.wxXCkey=3
_(r,cUC)
var o2D=_mz(z,'movable-float',['bottom',94,'height',1,'width',2,'x',3,'y',4],[],e,s,gg)
var l3D=_mz(z,'image',['bind:tap',99,'class',1,'mode',2,'src',3],[],e,s,gg)
_(o2D,l3D)
_(r,o2D)
var a4D=_v()
_(r,a4D)
var t5D=_oz(z,104,e,s,gg)
var e6D=_gd(x[2],t5D,e_,d_)
if(e6D){
var b7D=_1z(z,103,e,s,gg) || {}
var cur_globalf=gg.f
a4D.wxXCkey=3
e6D(b7D,b7D,a4D,gg)
gg.f=cur_globalf
}
else _w(t5D,x[2],12,14)
var o8D=_mz(z,'agreement-popup',['bind:agree',105,'bind:disagree',1,'content',2,'show',3,'title',4],[],e,s,gg)
_(r,o8D)
var x9D=_mz(z,'poster-popup',['code',110,'image',1,'show',2,'text1',3,'text2',4,'tip',5,'title',6],[],e,s,gg)
x9D.rawAttr={"model:show":"{{showPoster}}",};_(r,x9D)
bGB.pop()
bGB.pop()
return r
}
e_[x[2]]={f:m1,j:[],i:[],ti:[x[3],x[4]],ic:[]}
d_[x[5]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx24_3()
var fAE=e_[x[5]].i
_ai(fAE,x[3],e_,x[5],1,1)
_ai(fAE,x[6],e_,x[5],2,2)
var cBE=_n('navbar')
_(r,cBE)
var hCE=_n('view')
_rz(z,hCE,'class',0,e,s,gg)
var oDE=_mz(z,'image',['class',1,'mode',1,'src',2],[],e,s,gg)
_(hCE,oDE)
_(r,hCE)
var cEE=_n('van-sticky')
_rz(z,cEE,'offsetTop',4,e,s,gg)
var lGE=_mz(z,'activity-tabs',['bgIcon',5,'bind:change',1,'active',2,'tabs',3],[],e,s,gg)
lGE.rawAttr={"model:active":"{{tabActive}}",};_(cEE,lGE)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,9,e,s,gg)){oFE.wxVkey=1
var aHE=_mz(z,'filter-bar',['background',10,'bind:change',1,'configs',2,'defaultValues',3],[],e,s,gg)
_(oFE,aHE)
}
oFE.wxXCkey=1
oFE.wxXCkey=3
_(r,cEE)
var tIE=_mz(z,'page-holder',['bind:retry',14,'state',1],[],e,s,gg)
var eJE=_mz(z,'view',['class',16,'id',1],[],e,s,gg)
var bKE=_mz(z,'view',['class',18,'hidden',1],[],e,s,gg)
var xME=_n('view')
_rz(z,xME,'class',20,e,s,gg)
var oNE=_n('view')
_rz(z,oNE,'class',21,e,s,gg)
var fOE=_oz(z,22,e,s,gg)
_(oNE,fOE)
_(xME,oNE)
var cPE=_n('view')
_rz(z,cPE,'class',23,e,s,gg)
var hQE=_mz(z,'image',['class',24,'src',1],[],e,s,gg)
_(cPE,hQE)
var oRE=_n('text')
_rz(z,oRE,'class',26,e,s,gg)
var cSE=_oz(z,27,e,s,gg)
_(oRE,cSE)
_(cPE,oRE)
_(xME,cPE)
var oTE=_n('view')
_rz(z,oTE,'class',28,e,s,gg)
var lUE=_mz(z,'image',['class',29,'src',1],[],e,s,gg)
_(oTE,lUE)
var aVE=_n('text')
_rz(z,aVE,'class',31,e,s,gg)
var tWE=_oz(z,32,e,s,gg)
_(aVE,tWE)
_(oTE,aVE)
_(xME,oTE)
_(bKE,xME)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,33,e,s,gg)){oLE.wxVkey=1
var eXE=_n('view')
_rz(z,eXE,'class',34,e,s,gg)
var bYE=_n('view')
_rz(z,bYE,'class',35,e,s,gg)
var oZE=_n('section-title')
var x1E=_oz(z,36,e,s,gg)
_(oZE,x1E)
_(bYE,oZE)
_(eXE,bYE)
var o2E=_v()
_(eXE,o2E)
var f3E=_oz(z,38,e,s,gg)
var c4E=_gd(x[5],f3E,e_,d_)
if(c4E){
var h5E=_1z(z,37,e,s,gg) || {}
var cur_globalf=gg.f
o2E.wxXCkey=3
c4E(h5E,h5E,o2E,gg)
gg.f=cur_globalf
}
else _w(f3E,x[5],8,821)
_(oLE,eXE)
}
oLE.wxXCkey=1
oLE.wxXCkey=3
_(eJE,bKE)
var o6E=_mz(z,'view',['class',39,'hidden',1],[],e,s,gg)
var c7E=_n('view')
_rz(z,c7E,'class',41,e,s,gg)
var o8E=_v()
_(c7E,o8E)
var l9E=function(tAF,a0E,eBF,gg){
var oDF=_mz(z,'view',['bind:tap',44,'class',1,'data-id',2,'data-item',3],[],tAF,a0E,gg)
var xEF=_mz(z,'match-card',['bg',48,'ended',1,'subTitle',2,'tag',3,'title',4],[],tAF,a0E,gg)
_(oDF,xEF)
_(eBF,oDF)
return eBF
}
o8E.wxXCkey=4
_2z(z,42,l9E,e,s,gg,o8E,'item','index','id')
_(o6E,c7E)
var oFF=_v()
_(o6E,oFF)
var fGF=_oz(z,54,e,s,gg)
var cHF=_gd(x[5],fGF,e_,d_)
if(cHF){
var hIF=_1z(z,53,e,s,gg) || {}
var cur_globalf=gg.f
oFF.wxXCkey=3
cHF(hIF,hIF,oFF,gg)
gg.f=cur_globalf
}
else _w(fGF,x[5],8,1394)
_(eJE,o6E)
var oJF=_mz(z,'view',['class',55,'hidden',1],[],e,s,gg)
var cKF=_n('custom-module')
_rz(z,cKF,'content',57,e,s,gg)
_(oJF,cKF)
_(eJE,oJF)
_(tIE,eJE)
_(r,tIE)
fAE.pop()
fAE.pop()
return r
}
e_[x[5]]={f:m2,j:[],i:[],ti:[x[3],x[6]],ic:[]}
d_[x[7]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx24_4()
var lMF=e_[x[7]].i
_ai(lMF,x[3],e_,x[7],1,1)
_ai(lMF,x[4],e_,x[7],2,2)
var aNF=_n('navbar')
_rz(z,aNF,'title',0,e,s,gg)
_(r,aNF)
var tOF=_mz(z,'page-holder',['bind:retry',1,'state',1],[],e,s,gg)
var ePF=_n('view')
_rz(z,ePF,'class',3,e,s,gg)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,4,e,s,gg)){bQF.wxVkey=1
var fUF=_n('view')
_rz(z,fUF,'class',5,e,s,gg)
var cVF=_mz(z,'van-field',['center',-1,'useButtonSlot',-1,':value',6,'bind:change',1,'label',2,'placeholder',3],[],e,s,gg)
var hWF=_mz(z,'van-button',['bind:click',10,'size',1,'slot',2,'type',3],[],e,s,gg)
var oXF=_oz(z,14,e,s,gg)
_(hWF,oXF)
_(cVF,hWF)
_(fUF,cVF)
_(bQF,fUF)
}
var oRF=_v()
_(ePF,oRF)
if(_oz(z,15,e,s,gg)){oRF.wxVkey=1
var cYF=_n('view')
_rz(z,cYF,'class',16,e,s,gg)
var oZF=_n('success')
_rz(z,oZF,'title',17,e,s,gg)
_(cYF,oZF)
_(oRF,cYF)
}
var l1F=_n('view')
_rz(z,l1F,'class',18,e,s,gg)
var a2F=_v()
_(l1F,a2F)
var t3F=_oz(z,20,e,s,gg)
var e4F=_gd(x[7],t3F,e_,d_)
if(e4F){
var b5F=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
a2F.wxXCkey=3
e4F(b5F,b5F,a2F,gg)
gg.f=cur_globalf
}
else _w(t3F,x[7],4,610)
_(ePF,l1F)
var o6F=_n('view')
_rz(z,o6F,'class',21,e,s,gg)
var o8F=_n('view')
_rz(z,o8F,'class',22,e,s,gg)
var f9F=_oz(z,23,e,s,gg)
_(o8F,f9F)
_(o6F,o8F)
var c0F=_n('view')
_rz(z,c0F,'class',24,e,s,gg)
var hAG=_oz(z,25,e,s,gg)
_(c0F,hAG)
_(o6F,c0F)
var oBG=_n('view')
_rz(z,oBG,'class',26,e,s,gg)
var cCG=_oz(z,27,e,s,gg)
_(oBG,cCG)
_(o6F,oBG)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,28,e,s,gg)){x7F.wxVkey=1
var oDG=_n('view')
_rz(z,oDG,'class',29,e,s,gg)
var lEG=_oz(z,30,e,s,gg)
_(oDG,lEG)
_(x7F,oDG)
}
x7F.wxXCkey=1
_(ePF,o6F)
var xSF=_v()
_(ePF,xSF)
if(_oz(z,31,e,s,gg)){xSF.wxVkey=1
var aFG=_n('view')
_rz(z,aFG,'class',32,e,s,gg)
var eHG=_n('coupon-list')
_rz(z,eHG,'coupon',33,e,s,gg)
_(aFG,eHG)
var tGG=_v()
_(aFG,tGG)
if(_oz(z,34,e,s,gg)){tGG.wxVkey=1
var bIG=_n('view')
_rz(z,bIG,'class',35,e,s,gg)
var oJG=_mz(z,'van-button',['block',-1,'bindtap',36,'type',1],[],e,s,gg)
var xKG=_oz(z,38,e,s,gg)
_(oJG,xKG)
_(bIG,oJG)
_(tGG,bIG)
}
tGG.wxXCkey=1
tGG.wxXCkey=3
_(xSF,aFG)
}
var oTF=_v()
_(ePF,oTF)
if(_oz(z,39,e,s,gg)){oTF.wxVkey=1
var oLG=_n('view')
_rz(z,oLG,'class',40,e,s,gg)
var fMG=_n('view')
_rz(z,fMG,'class',41,e,s,gg)
var cNG=_n('view')
_rz(z,cNG,'class',42,e,s,gg)
var hOG=_n('section-title')
var oPG=_oz(z,43,e,s,gg)
_(hOG,oPG)
_(cNG,hOG)
_(fMG,cNG)
_(oLG,fMG)
var cQG=_mz(z,'view',['class',44,'style',1],[],e,s,gg)
var oRG=_n('scroll-view')
oRG.attr['scrollX']=true
var lSG=_n('view')
_rz(z,lSG,'class',46,e,s,gg)
var aTG=_mz(z,'view',['class',47,'style',1],[],e,s,gg)
_(lSG,aTG)
var tUG=_v()
_(lSG,tUG)
var eVG=function(oXG,bWG,xYG,gg){
var f1G=_mz(z,'view',['bind:tap',51,'class',1,'data-appid',2,'data-path',3],[],oXG,bWG,gg)
var c2G=_mz(z,'image',['mode',55,'src',1,'style',2],[],oXG,bWG,gg)
_(f1G,c2G)
_(xYG,f1G)
return xYG
}
tUG.wxXCkey=2
_2z(z,49,eVG,e,s,gg,tUG,'item','index','id')
var h3G=_mz(z,'view',['class',58,'style',1],[],e,s,gg)
_(lSG,h3G)
_(oRG,lSG)
_(cQG,oRG)
_(oLG,cQG)
_(oTF,oLG)
}
bQF.wxXCkey=1
bQF.wxXCkey=3
oRF.wxXCkey=1
oRF.wxXCkey=3
xSF.wxXCkey=1
xSF.wxXCkey=3
oTF.wxXCkey=1
oTF.wxXCkey=3
_(tOF,ePF)
_(r,tOF)
var o4G=_n('footer-bar')
var c5G=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',60,'type',1],[],e,s,gg)
var o6G=_oz(z,62,e,s,gg)
_(c5G,o6G)
_(o4G,c5G)
_(r,o4G)
lMF.pop()
lMF.pop()
return r
}
e_[x[7]]={f:m3,j:[],i:[],ti:[x[3],x[4]],ic:[]}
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
setCssToHead(["[is\x3d\x22@vant/weapp/dist/icon/index\x22]{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;-webkit-justify-content:center;justify-content:center}\n[is\x3d\x22@vant/weapp/dist/loading/index\x22]{font-size:0;line-height:1}\n[is\x3d\x22@vant/weapp/dist/tab/index\x22]{-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/region-match/app.wxss"})(); 
     		__wxAppCode__['pages/region-match/enroll/index.wxss'] = setCssToHead([".",[1],"card-form{overflow:hidden}\n.",[1],"card-form .",[1],"van-cell{font-size:",[0,24],"!important;padding:",[0,10]," 0!important}\n.",[1],"card-form .",[1],"van-cell__title{color:#000;flex:none;width:120px}\n.",[1],"card-form .",[1],"van-cell__value{color:#575757;text-align:left}\n.",[1],"card-form .",[1],"van-cell:after{display:none}\n",],undefined,{path:"./pages/region-match/enroll/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/region-match/enroll/index.wxml'] = [ $gwx24, './pages/region-match/enroll/index.wxml' ];
		else __wxAppCode__['pages/region-match/enroll/index.wxml'] = $gwx24( './pages/region-match/enroll/index.wxml' );
				__wxAppCode__['pages/region-match/match/index.wxss'] = setCssToHead([".",[1],"wxParse{color:#666;font-family:Helvetica,sans-serif;font-size:",[0,28],";line-height:1.8;margin:0 5px}\n.",[1],"wxParse-inline{display:inline}\n.",[1],"wxParse-div,.",[1],"wxParse-inline{margin:0;padding:0}\n.",[1],"wxParse-h1{font-size:2em;margin:.67em 0}\n.",[1],"wxParse-h2{font-size:1.5em;margin:.75em 0}\n.",[1],"wxParse-h3{font-size:1.17em;margin:.83em 0}\n.",[1],"wxParse-h4{margin:1.12em 0}\n.",[1],"wxParse-h5{font-size:.83em;margin:1.5em 0}\n.",[1],"wxParse-h6{font-size:.75em;margin:1.67em 0}\n.",[1],"wxParse-h1{font-size:18px;font-weight:400;margin-bottom:.9em}\n.",[1],"wxParse-h2{font-size:16px}\n.",[1],"wxParse-h2,.",[1],"wxParse-h3{font-weight:400;margin-bottom:.34em}\n.",[1],"wxParse-h3{font-size:15px}\n.",[1],"wxParse-h4{font-size:14px;font-weight:400;margin-bottom:.24em}\n.",[1],"wxParse-h5{font-size:13px;font-weight:400;margin-bottom:.14em}\n.",[1],"wxParse-h6{font-size:12px;font-weight:400;margin-bottom:.04em}\n.",[1],"wxParse-b,.",[1],"wxParse-h1,.",[1],"wxParse-h2,.",[1],"wxParse-h3,.",[1],"wxParse-h4,.",[1],"wxParse-h5,.",[1],"wxParse-h6,.",[1],"wxParse-strong{font-weight:bolder}\n.",[1],"wxParse-address,.",[1],"wxParse-cite,.",[1],"wxParse-em,.",[1],"wxParse-i,.",[1],"wxParse-var{font-style:italic}\n.",[1],"wxParse-code,.",[1],"wxParse-kbd,.",[1],"wxParse-pre,.",[1],"wxParse-samp,.",[1],"wxParse-tt{font-family:monospace}\n.",[1],"wxParse-pre{white-space:pre}\n.",[1],"wxParse-big{font-size:1.17em}\n.",[1],"wxParse-small,.",[1],"wxParse-sub,.",[1],"wxParse-sup{font-size:.83em}\n.",[1],"wxParse-sub{vertical-align:sub}\n.",[1],"wxParse-sup{vertical-align:super}\n.",[1],"wxParse-del,.",[1],"wxParse-s,.",[1],"wxParse-strike{text-decoration:line-through}\n.",[1],"wxParse-s,.",[1],"wxParse-strong{display:inline}\n.",[1],"wxParse-a{color:#00bfff;overflow:auto;word-break:break-all}\n.",[1],"wxParse-video{margin:10px 0;text-align:center}\n.",[1],"wxParse-video-video{width:100%}\n.",[1],"wxParse-img{overflow:hidden}\n.",[1],"wxParse-blockquote{background:#f5f5f5;border-left:3px solid #dbdbdb;font-family:Courier,Calibri,宋体;margin:0;padding:10px 0 10px 5px}\n.",[1],"wxParse-code,.",[1],"wxParse-wxxxcode-style{background:#f5f5f5;display:inline}\n.",[1],"wxParse-ul{margin:",[0,20]," ",[0,10],"}\n.",[1],"wxParse-li,.",[1],"wxParse-li-inner{align-items:baseline;display:flex;margin:",[0,10]," 0}\n.",[1],"wxParse-li-text{align-items:center;line-height:20px}\n.",[1],"wxParse-li-circle{display:inline-flex;height:5px;margin-right:5px;width:5px}\n.",[1],"wxParse-li-circle,.",[1],"wxParse-li-square{background-color:#333}\n.",[1],"wxParse-li-ring,.",[1],"wxParse-li-square{display:inline-flex;height:",[0,10],";margin-right:5px;width:",[0,10],"}\n.",[1],"wxParse-li-ring{background-color:#fff;border:",[0,2]," solid #333;border-radius:50%}\n.",[1],"wxParse-u{text-decoration:underline}\n.",[1],"wxParse-hide{display:none}\n.",[1],"WxEmojiView{align-items:center}\n.",[1],"wxEmoji{height:16px;width:16px}\n.",[1],"wxParse-tr{border-bottom:1px solid #e0e0e0;border-right:1px solid #e0e0e0;border-top:1px solid #e0e0e0;display:flex}\n.",[1],"wxParse-td,.",[1],"wxParse-th{border-left:1px solid #e0e0e0;flex:1;font-size:",[0,28],";padding:5px;word-break:break-all}\n.",[1],"wxParse-td:last{border-top:1px solid #e0e0e0}\n.",[1],"wxParse-th{background:#f0f0f0;border-top:1px solid #e0e0e0}\n.",[1],"wxParse-del{display:inline}\n.",[1],"wxParse-figure{overflow:hidden}\n.",[1],"wxParse-p{line-height:1.6;margin-bottom:",[0,12],"}\n.",[1],"ql-align-center{text-align:center}\n.",[1],"countdown{color:#c19741}\n.",[1],"share{height:",[0,140],";opacity:.8;width:",[0,138],"}\n.",[1],"player{align-items:center;color:#002965;display:flex;font-size:",[0,22],";height:",[0,80],";text-decoration:underline;width:100%}\n",],undefined,{path:"./pages/region-match/match/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/region-match/match/index.wxml'] = [ $gwx24, './pages/region-match/match/index.wxml' ];
		else __wxAppCode__['pages/region-match/match/index.wxml'] = $gwx24( './pages/region-match/match/index.wxml' );
				__wxAppCode__['pages/region-match/overview/index.wxss'] = setCssToHead([".",[1],"wxParse{color:#666;font-family:Helvetica,sans-serif;font-size:",[0,28],";line-height:1.8;margin:0 5px}\n.",[1],"wxParse-inline{display:inline}\n.",[1],"wxParse-div,.",[1],"wxParse-inline{margin:0;padding:0}\n.",[1],"wxParse-h1{font-size:2em;margin:.67em 0}\n.",[1],"wxParse-h2{font-size:1.5em;margin:.75em 0}\n.",[1],"wxParse-h3{font-size:1.17em;margin:.83em 0}\n.",[1],"wxParse-h4{margin:1.12em 0}\n.",[1],"wxParse-h5{font-size:.83em;margin:1.5em 0}\n.",[1],"wxParse-h6{font-size:.75em;margin:1.67em 0}\n.",[1],"wxParse-h1{font-size:18px;font-weight:400;margin-bottom:.9em}\n.",[1],"wxParse-h2{font-size:16px}\n.",[1],"wxParse-h2,.",[1],"wxParse-h3{font-weight:400;margin-bottom:.34em}\n.",[1],"wxParse-h3{font-size:15px}\n.",[1],"wxParse-h4{font-size:14px;font-weight:400;margin-bottom:.24em}\n.",[1],"wxParse-h5{font-size:13px;font-weight:400;margin-bottom:.14em}\n.",[1],"wxParse-h6{font-size:12px;font-weight:400;margin-bottom:.04em}\n.",[1],"wxParse-b,.",[1],"wxParse-h1,.",[1],"wxParse-h2,.",[1],"wxParse-h3,.",[1],"wxParse-h4,.",[1],"wxParse-h5,.",[1],"wxParse-h6,.",[1],"wxParse-strong{font-weight:bolder}\n.",[1],"wxParse-address,.",[1],"wxParse-cite,.",[1],"wxParse-em,.",[1],"wxParse-i,.",[1],"wxParse-var{font-style:italic}\n.",[1],"wxParse-code,.",[1],"wxParse-kbd,.",[1],"wxParse-pre,.",[1],"wxParse-samp,.",[1],"wxParse-tt{font-family:monospace}\n.",[1],"wxParse-pre{white-space:pre}\n.",[1],"wxParse-big{font-size:1.17em}\n.",[1],"wxParse-small,.",[1],"wxParse-sub,.",[1],"wxParse-sup{font-size:.83em}\n.",[1],"wxParse-sub{vertical-align:sub}\n.",[1],"wxParse-sup{vertical-align:super}\n.",[1],"wxParse-del,.",[1],"wxParse-s,.",[1],"wxParse-strike{text-decoration:line-through}\n.",[1],"wxParse-s,.",[1],"wxParse-strong{display:inline}\n.",[1],"wxParse-a{color:#00bfff;overflow:auto;word-break:break-all}\n.",[1],"wxParse-video{margin:10px 0;text-align:center}\n.",[1],"wxParse-video-video{width:100%}\n.",[1],"wxParse-img{overflow:hidden}\n.",[1],"wxParse-blockquote{background:#f5f5f5;border-left:3px solid #dbdbdb;font-family:Courier,Calibri,宋体;margin:0;padding:10px 0 10px 5px}\n.",[1],"wxParse-code,.",[1],"wxParse-wxxxcode-style{background:#f5f5f5;display:inline}\n.",[1],"wxParse-ul{margin:",[0,20]," ",[0,10],"}\n.",[1],"wxParse-li,.",[1],"wxParse-li-inner{align-items:baseline;display:flex;margin:",[0,10]," 0}\n.",[1],"wxParse-li-text{align-items:center;line-height:20px}\n.",[1],"wxParse-li-circle{display:inline-flex;height:5px;margin-right:5px;width:5px}\n.",[1],"wxParse-li-circle,.",[1],"wxParse-li-square{background-color:#333}\n.",[1],"wxParse-li-ring,.",[1],"wxParse-li-square{display:inline-flex;height:",[0,10],";margin-right:5px;width:",[0,10],"}\n.",[1],"wxParse-li-ring{background-color:#fff;border:",[0,2]," solid #333;border-radius:50%}\n.",[1],"wxParse-u{text-decoration:underline}\n.",[1],"wxParse-hide{display:none}\n.",[1],"WxEmojiView{align-items:center}\n.",[1],"wxEmoji{height:16px;width:16px}\n.",[1],"wxParse-tr{border-bottom:1px solid #e0e0e0;border-right:1px solid #e0e0e0;border-top:1px solid #e0e0e0;display:flex}\n.",[1],"wxParse-td,.",[1],"wxParse-th{border-left:1px solid #e0e0e0;flex:1;font-size:",[0,28],";padding:5px;word-break:break-all}\n.",[1],"wxParse-td:last{border-top:1px solid #e0e0e0}\n.",[1],"wxParse-th{background:#f0f0f0;border-top:1px solid #e0e0e0}\n.",[1],"wxParse-del{display:inline}\n.",[1],"wxParse-figure{overflow:hidden}\n.",[1],"wxParse-p{line-height:1.6;margin-bottom:",[0,12],"}\n.",[1],"ql-align-center{text-align:center}\n.",[1],"game-intro .",[1],"icon-size{height:",[0,30],";width:",[0,30],"}\n.",[1],"game-section{font-size:",[0,28],";margin-top:",[0,70],"}\n.",[1],"filter-bar .",[1],"filter-item{text-align:center}\n.",[1],"filter-bar .",[1],"filter-item-text{font-size:",[0,24],"}\n.",[1],"filter-bar .",[1],"filter-item-icon{height:",[0,20],";margin-left:",[0,6],";width:",[0,20],"}\n.",[1],"match-list .",[1],"match-item{display:flex;margin:",[0,20]," 0}\n.",[1],"match-list .",[1],"match-item-img{height:",[0,198],";width:",[0,260],"}\n.",[1],"match-list .",[1],"match-item-content{flex:1;margin-left:",[0,20],";width:0}\n.",[1],"ranking-popup{height:",[0,180],";width:",[0,164],"}\n",],undefined,{path:"./pages/region-match/overview/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/region-match/overview/index.wxml'] = [ $gwx24, './pages/region-match/overview/index.wxml' ];
		else __wxAppCode__['pages/region-match/overview/index.wxml'] = $gwx24( './pages/region-match/overview/index.wxml' );
				__wxAppCode__['pages/region-match/result/index.wxss'] = setCssToHead([".",[1],"wxParse{color:#666;font-family:Helvetica,sans-serif;font-size:",[0,28],";line-height:1.8;margin:0 5px}\n.",[1],"wxParse-inline{display:inline}\n.",[1],"wxParse-div,.",[1],"wxParse-inline{margin:0;padding:0}\n.",[1],"wxParse-h1{font-size:2em;margin:.67em 0}\n.",[1],"wxParse-h2{font-size:1.5em;margin:.75em 0}\n.",[1],"wxParse-h3{font-size:1.17em;margin:.83em 0}\n.",[1],"wxParse-h4{margin:1.12em 0}\n.",[1],"wxParse-h5{font-size:.83em;margin:1.5em 0}\n.",[1],"wxParse-h6{font-size:.75em;margin:1.67em 0}\n.",[1],"wxParse-h1{font-size:18px;font-weight:400;margin-bottom:.9em}\n.",[1],"wxParse-h2{font-size:16px}\n.",[1],"wxParse-h2,.",[1],"wxParse-h3{font-weight:400;margin-bottom:.34em}\n.",[1],"wxParse-h3{font-size:15px}\n.",[1],"wxParse-h4{font-size:14px;font-weight:400;margin-bottom:.24em}\n.",[1],"wxParse-h5{font-size:13px;font-weight:400;margin-bottom:.14em}\n.",[1],"wxParse-h6{font-size:12px;font-weight:400;margin-bottom:.04em}\n.",[1],"wxParse-b,.",[1],"wxParse-h1,.",[1],"wxParse-h2,.",[1],"wxParse-h3,.",[1],"wxParse-h4,.",[1],"wxParse-h5,.",[1],"wxParse-h6,.",[1],"wxParse-strong{font-weight:bolder}\n.",[1],"wxParse-address,.",[1],"wxParse-cite,.",[1],"wxParse-em,.",[1],"wxParse-i,.",[1],"wxParse-var{font-style:italic}\n.",[1],"wxParse-code,.",[1],"wxParse-kbd,.",[1],"wxParse-pre,.",[1],"wxParse-samp,.",[1],"wxParse-tt{font-family:monospace}\n.",[1],"wxParse-pre{white-space:pre}\n.",[1],"wxParse-big{font-size:1.17em}\n.",[1],"wxParse-small,.",[1],"wxParse-sub,.",[1],"wxParse-sup{font-size:.83em}\n.",[1],"wxParse-sub{vertical-align:sub}\n.",[1],"wxParse-sup{vertical-align:super}\n.",[1],"wxParse-del,.",[1],"wxParse-s,.",[1],"wxParse-strike{text-decoration:line-through}\n.",[1],"wxParse-s,.",[1],"wxParse-strong{display:inline}\n.",[1],"wxParse-a{color:#00bfff;overflow:auto;word-break:break-all}\n.",[1],"wxParse-video{margin:10px 0;text-align:center}\n.",[1],"wxParse-video-video{width:100%}\n.",[1],"wxParse-img{overflow:hidden}\n.",[1],"wxParse-blockquote{background:#f5f5f5;border-left:3px solid #dbdbdb;font-family:Courier,Calibri,宋体;margin:0;padding:10px 0 10px 5px}\n.",[1],"wxParse-code,.",[1],"wxParse-wxxxcode-style{background:#f5f5f5;display:inline}\n.",[1],"wxParse-ul{margin:",[0,20]," ",[0,10],"}\n.",[1],"wxParse-li,.",[1],"wxParse-li-inner{align-items:baseline;display:flex;margin:",[0,10]," 0}\n.",[1],"wxParse-li-text{align-items:center;line-height:20px}\n.",[1],"wxParse-li-circle{display:inline-flex;height:5px;margin-right:5px;width:5px}\n.",[1],"wxParse-li-circle,.",[1],"wxParse-li-square{background-color:#333}\n.",[1],"wxParse-li-ring,.",[1],"wxParse-li-square{display:inline-flex;height:",[0,10],";margin-right:5px;width:",[0,10],"}\n.",[1],"wxParse-li-ring{background-color:#fff;border:",[0,2]," solid #333;border-radius:50%}\n.",[1],"wxParse-u{text-decoration:underline}\n.",[1],"wxParse-hide{display:none}\n.",[1],"WxEmojiView{align-items:center}\n.",[1],"wxEmoji{height:16px;width:16px}\n.",[1],"wxParse-tr{border-bottom:1px solid #e0e0e0;border-right:1px solid #e0e0e0;border-top:1px solid #e0e0e0;display:flex}\n.",[1],"wxParse-td,.",[1],"wxParse-th{border-left:1px solid #e0e0e0;flex:1;font-size:",[0,28],";padding:5px;word-break:break-all}\n.",[1],"wxParse-td:last{border-top:1px solid #e0e0e0}\n.",[1],"wxParse-th{background:#f0f0f0;border-top:1px solid #e0e0e0}\n.",[1],"wxParse-del{display:inline}\n.",[1],"wxParse-figure{overflow:hidden}\n.",[1],"wxParse-p{line-height:1.6;margin-bottom:",[0,12],"}\n.",[1],"ql-align-center{text-align:center}\n.",[1],"line{border-top:1px dashed #ccc}\n.",[1],"recommend-wrap{overflow:hidden}\n",],undefined,{path:"./pages/region-match/result/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/region-match/result/index.wxml'] = [ $gwx24, './pages/region-match/result/index.wxml' ];
		else __wxAppCode__['pages/region-match/result/index.wxml'] = $gwx24( './pages/region-match/result/index.wxml' );
		 
     ;var __subPageFrameEndTime__ = Date.now() 	 