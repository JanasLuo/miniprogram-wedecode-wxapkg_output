     var __subPageFrameStartTime__ = __subPageFrameStartTime__ || Date.now();      var __webviewId__ = __webviewId__;      var __wxAppCode__= __wxAppCode__ || {};      var __WXML_GLOBAL__= __WXML_GLOBAL__ || {entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};      var __vd_version_info__=__vd_version_info__||{};      
     /*v0.5vv_20211229_syb_scopedata*/window.__wcc_version__='v0.5vv_20211229_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx10=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx10:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx10 || [];
function gz$gwx10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_1)return __WXML_GLOBAL__.ops_cached.$gwx10_1
__WXML_GLOBAL__.ops_cached.$gwx10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pages data-v-bbbcabea'])
Z([3,'backPage'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'data-v-bbbcabea'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backPage']]]]]]]]])
Z([3,'true'])
Z([3,'社区号主页'])
Z([3,'7aed6fc6-1'])
Z([[7],[3,'isLoad']])
Z(z[4])
Z(z[2])
Z([3,'data-v-bbbcabea vue-ref'])
Z([3,'loading'])
Z([3,'7aed6fc6-2'])
Z(z[4])
Z([3,'positon-block data-v-bbbcabea'])
Z([[7],[3,'positionBlockStyle']])
Z(z[2])
Z(z[3])
Z(z[3])
Z(z[3])
Z([[2,'+'],[[7],[3,'iPhoneBottomAreaPX']],[1,'px']])
Z(z[12])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^init']],[[4],[[5],[[4],[[5],[1,'mescrollInit']]]]]]]],[[4],[[5],[[5],[1,'^down']],[[4],[[5],[[4],[[5],[1,'downCallback']]]]]]]],[[4],[[5],[[5],[1,'^up']],[[4],[[5],[[4],[[5],[1,'upCallback']]]]]]]]])
Z([3,'mescrollRef'])
Z([[7],[3,'downOption']])
Z([[2,'?:'],[[2,'&&'],[[2,'!=='],[[7],[3,'iPhoneBottomArea']],[1,null]],[[2,'!=='],[[7],[3,'iPhoneBottomArea']],[1,undefined]]],[1,'true'],[1,'']])
Z([[2,'+'],[[7],[3,'baseContentPaddingTopPX']],[1,'px']])
Z([3,'7aed6fc6-3'])
Z([[4],[[5],[1,'default']]])
Z([3,'communityInfo data-v-bbbcabea'])
Z([3,'communityLeft data-v-bbbcabea'])
Z([[2,'!=='],[[6],[[7],[3,'detailData']],[3,'communityAvatarUrl']],[1,null]])
Z([3,'info-logo data-v-bbbcabea'])
Z([[6],[[7],[3,'detailData']],[3,'communityAvatarUrl']])
Z([3,'item text-name data-v-bbbcabea'])
Z([a,[[6],[[7],[3,'detailData']],[3,'communityName']]])
Z([3,'communityRight-content data-v-bbbcabea'])
Z([3,'communityCenter data-v-bbbcabea'])
Z([3,'item text-count data-v-bbbcabea'])
Z([a,[[7],[3,'followerCount']]])
Z([3,'item text-title data-v-bbbcabea'])
Z([3,'社区成员'])
Z([3,'center-line data-v-bbbcabea'])
Z([3,'communityRight data-v-bbbcabea'])
Z(z[40])
Z([a,[[6],[[7],[3,'detailData']],[3,'goodResource']]])
Z(z[42])
Z([3,'内容贡献'])
Z([3,'content-borderbox communityDesc data-v-bbbcabea'])
Z([3,'content-text data-v-bbbcabea'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'contentText']]],[1,'']]])
Z([[2,'&&'],[[7],[3,'isShowBtn']],[[2,'!'],[[7],[3,'openStauts']]]])
Z([3,'ellipsis data-v-bbbcabea'])
Z([3,'...'])
Z([[7],[3,'isShowBtn']])
Z(z[3])
Z([3,'open-close-btn data-v-bbbcabea'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'showAll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[7],[3,'openStauts']],[1,'收起'],[1,'详情']]],[1,'']]])
Z([[2,'!'],[[7],[3,'openStauts']]])
Z([3,'content-text-icon data-v-bbbcabea'])
Z([3,'http://csdn-minipro.oss-cn-beijing.aliyuncs.com/miniAppPackage/wximg/community/communityPages/show.png'])
Z([[7],[3,'openStauts']])
Z(z[62])
Z([3,'http://csdn-minipro.oss-cn-beijing.aliyuncs.com/miniAppPackage/wximg/community/communityPages/hide.png'])
Z([3,'uni-list data-v-bbbcabea'])
Z([3,'index'])
Z([3,'value'])
Z([[7],[3,'listData']])
Z(z[68])
Z(z[4])
Z(z[3])
Z([3,'uni-list-cell data-v-bbbcabea'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'showDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'listData']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([3,'uni-list-cell-hover'])
Z([3,'uni-media-list data-v-bbbcabea'])
Z([3,'uni-media-list-body data-v-bbbcabea'])
Z([3,'uni-media-list-logo data-v-bbbcabea'])
Z([[6],[[6],[[7],[3,'value']],[3,'user']],[3,'avatarUrl']])
Z([[2,'!=='],[[6],[[6],[[7],[3,'value']],[3,'user']],[3,'nickName']],[1,null]])
Z([3,'uni-media-list-text-top data-v-bbbcabea'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[6],[[7],[3,'value']],[3,'user']],[3,'nickName']]],[1,'']]])
Z([[2,'!=='],[[6],[[6],[[7],[3,'value']],[3,'user']],[3,'position']],[1,null]])
Z([3,'uni-media-list-text-position data-v-bbbcabea'])
Z([a,[[6],[[6],[[7],[3,'value']],[3,'user']],[3,'position']]])
Z([3,'uni-media-list-text-desc data-v-bbbcabea'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[6],[[7],[3,'value']],[3,'content']],[3,'title']]],[1,'']]])
Z([3,'uni-media-list-text-bottom data-v-bbbcabea'])
Z(z[4])
Z([a,[[6],[[6],[[7],[3,'value']],[3,'content']],[3,'timeAgo']]])
Z([3,'userNum data-v-bbbcabea'])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'contentType']],[1,'ask']])
Z(z[4])
Z([3,'社区问答'])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'contentType']],[1,'blog']])
Z(z[4])
Z([3,'博文'])
Z([[2,'!'],[[7],[3,'isFollow']]])
Z(z[3])
Z([3,'communityFollow fixed data-v-bbbcabea'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'goFollow']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'+'],[1,'line-height:'],[[7],[3,'communityFollowLineHeight']]])
Z([3,'communityFollow-text data-v-bbbcabea'])
Z([3,'关注社区号'])
Z([[7],[3,'isFollow']])
Z([3,'communityShare fixed data-v-bbbcabea'])
Z([3,'share'])
Z([3,'communityShare-icon data-v-bbbcabea'])
Z([3,'http://csdn-minipro.oss-cn-beijing.aliyuncs.com/miniAppPackage/wximg/community/communityPages/wechat.png'])
Z([3,'communityShare-text data-v-bbbcabea'])
Z([3,'分享'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_1);return __WXML_GLOBAL__.ops_cached.$gwx10_1
}
function gz$gwx10_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_2)return __WXML_GLOBAL__.ops_cached.$gwx10_2
__WXML_GLOBAL__.ops_cached.$gwx10_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pages data-v-45d9b9fa'])
Z([3,'__l'])
Z([3,'data-v-45d9b9fa'])
Z([3,'推荐'])
Z([3,'ee7868b6-1'])
Z([3,'positon-block data-v-45d9b9fa'])
Z([[7],[3,'positionBlockStyle']])
Z(z[1])
Z([3,'__e'])
Z(z[8])
Z(z[8])
Z([[2,'+'],[[7],[3,'iPhoneBottomAreaPX']],[1,'px']])
Z([3,'data-v-45d9b9fa vue-ref'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^init']],[[4],[[5],[[4],[[5],[1,'mescrollInit']]]]]]]],[[4],[[5],[[5],[1,'^down']],[[4],[[5],[[4],[[5],[1,'downCallback']]]]]]]],[[4],[[5],[[5],[1,'^up']],[[4],[[5],[[4],[[5],[1,'upCallback']]]]]]]]])
Z([3,'mescrollRef'])
Z([[7],[3,'downOption']])
Z([[2,'?:'],[[2,'&&'],[[2,'!=='],[[7],[3,'iPhoneBottomArea']],[1,null]],[[2,'!=='],[[7],[3,'iPhoneBottomArea']],[1,undefined]]],[1,'true'],[1,'']])
Z([[2,'+'],[[7],[3,'baseContentPaddingTopPX']],[1,'px']])
Z([3,'ee7868b6-2'])
Z([[4],[[5],[1,'default']]])
Z([3,'uni-list data-v-45d9b9fa'])
Z([3,'index'])
Z([3,'value'])
Z([[7],[3,'listData']])
Z(z[21])
Z(z[2])
Z(z[8])
Z([3,'uni-list-cell data-v-45d9b9fa'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'showDetail']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'listData']],[1,'']],[[7],[3,'index']]],[1,'id']]]]]]]]]]]]]]])
Z([3,'uni-list-cell-hover'])
Z([3,'uni-media-list data-v-45d9b9fa'])
Z([3,'uni-media-list-body data-v-45d9b9fa'])
Z([3,'uni-media-list-logo data-v-45d9b9fa'])
Z([[6],[[7],[3,'value']],[3,'communityAvatarUrl']])
Z([3,'uni-media-list-text-top data-v-45d9b9fa'])
Z([a,[[6],[[7],[3,'value']],[3,'communityName']]])
Z([3,'uni-media-list-text-bottom data-v-45d9b9fa'])
Z([3,'uni-media-list-text-bottom-data data-v-45d9b9fa'])
Z([[2,'!=='],[[6],[[6],[[7],[3,'fansNumData']],[[6],[[7],[3,'value']],[3,'communityOwner']]],[3,'fansNum']],[1,undefined]])
Z([3,'uni-media-list-text-bottom-num data-v-45d9b9fa'])
Z([a,[[6],[[6],[[7],[3,'fansNumData']],[[6],[[7],[3,'value']],[3,'communityOwner']]],[3,'fansNum']]])
Z(z[39])
Z([3,'0'])
Z([3,'用户'])
Z(z[37])
Z(z[39])
Z([a,[[6],[[7],[3,'value']],[3,'goodResource']]])
Z([3,'内容'])
Z([3,'uni-media-list-text-desc data-v-45d9b9fa'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'value']],[3,'communityDesc']]],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_2);return __WXML_GLOBAL__.ops_cached.$gwx10_2
}
__WXML_GLOBAL__.ops_set.$gwx10=z;
__WXML_GLOBAL__.ops_init.$gwx10=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/community/detail/detail.wxml','./pages/community/home/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_mz(z,'header-bar',['backName',1,'bind:__l',1,'bind:backPage',2,'class',3,'data-event-opts',4,'isShowBack',5,'sourceName',6,'vueId',7],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,9,e,s,gg)){xC.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',10,e,s,gg)
var cF=_mz(z,'loading',['bind:__l',11,'class',1,'data-ref',2,'vueId',3],[],e,s,gg)
_(fE,cF)
_(xC,fE)
}
else{xC.wxVkey=2
var hG=_n('view')
_rz(z,hG,'class',15,e,s,gg)
var oJ=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
_(hG,oJ)
var lK=_mz(z,'mescroll-uni',['bind:__l',18,'bind:down',1,'bind:init',2,'bind:up',3,'bottom',4,'class',5,'data-event-opts',6,'data-ref',7,'down',8,'safearea',9,'top',10,'vueId',11,'vueSlots',12],[],e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',31,e,s,gg)
var tM=_n('view')
_rz(z,tM,'class',32,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,33,e,s,gg)){eN.wxVkey=1
var bO=_mz(z,'image',['class',34,'src',1],[],e,s,gg)
_(eN,bO)
}
var oP=_n('text')
_rz(z,oP,'class',36,e,s,gg)
var xQ=_oz(z,37,e,s,gg)
_(oP,xQ)
_(tM,oP)
eN.wxXCkey=1
_(aL,tM)
var oR=_n('view')
_rz(z,oR,'class',38,e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',39,e,s,gg)
var cT=_n('text')
_rz(z,cT,'class',40,e,s,gg)
var hU=_oz(z,41,e,s,gg)
_(cT,hU)
_(fS,cT)
var oV=_n('text')
_rz(z,oV,'class',42,e,s,gg)
var cW=_oz(z,43,e,s,gg)
_(oV,cW)
_(fS,oV)
_(oR,fS)
var oX=_n('view')
_rz(z,oX,'class',44,e,s,gg)
_(oR,oX)
var lY=_n('view')
_rz(z,lY,'class',45,e,s,gg)
var aZ=_n('text')
_rz(z,aZ,'class',46,e,s,gg)
var t1=_oz(z,47,e,s,gg)
_(aZ,t1)
_(lY,aZ)
var e2=_n('text')
_rz(z,e2,'class',48,e,s,gg)
var b3=_oz(z,49,e,s,gg)
_(e2,b3)
_(lY,e2)
_(oR,lY)
_(aL,oR)
var o4=_n('view')
_rz(z,o4,'class',50,e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',51,e,s,gg)
var c8=_oz(z,52,e,s,gg)
_(x5,c8)
var o6=_v()
_(x5,o6)
if(_oz(z,53,e,s,gg)){o6.wxVkey=1
var h9=_n('text')
_rz(z,h9,'class',54,e,s,gg)
var o0=_oz(z,55,e,s,gg)
_(h9,o0)
_(o6,h9)
}
var f7=_v()
_(x5,f7)
if(_oz(z,56,e,s,gg)){f7.wxVkey=1
var cAB=_mz(z,'view',['catchtap',57,'class',1,'data-event-opts',2],[],e,s,gg)
var aDB=_oz(z,60,e,s,gg)
_(cAB,aDB)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,61,e,s,gg)){oBB.wxVkey=1
var tEB=_mz(z,'image',['class',62,'src',1],[],e,s,gg)
_(oBB,tEB)
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,64,e,s,gg)){lCB.wxVkey=1
var eFB=_mz(z,'image',['class',65,'src',1],[],e,s,gg)
_(lCB,eFB)
}
oBB.wxXCkey=1
lCB.wxXCkey=1
_(f7,cAB)
}
o6.wxXCkey=1
f7.wxXCkey=1
_(o4,x5)
_(aL,o4)
_(lK,aL)
var bGB=_n('view')
_rz(z,bGB,'class',67,e,s,gg)
var oHB=_v()
_(bGB,oHB)
var xIB=function(fKB,oJB,cLB,gg){
var oNB=_mz(z,'view',['catchtap',73,'class',1,'data-event-opts',2,'hoverClass',3],[],fKB,oJB,gg)
var cOB=_n('view')
_rz(z,cOB,'class',77,fKB,oJB,gg)
var oPB=_n('view')
_rz(z,oPB,'class',78,fKB,oJB,gg)
var tSB=_mz(z,'image',['class',79,'src',1],[],fKB,oJB,gg)
_(oPB,tSB)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,81,fKB,oJB,gg)){lQB.wxVkey=1
var eTB=_n('view')
_rz(z,eTB,'class',82,fKB,oJB,gg)
var bUB=_oz(z,83,fKB,oJB,gg)
_(eTB,bUB)
_(lQB,eTB)
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,84,fKB,oJB,gg)){aRB.wxVkey=1
var oVB=_n('view')
_rz(z,oVB,'class',85,fKB,oJB,gg)
var xWB=_oz(z,86,fKB,oJB,gg)
_(oVB,xWB)
_(aRB,oVB)
}
lQB.wxXCkey=1
aRB.wxXCkey=1
_(cOB,oPB)
var oXB=_n('view')
_rz(z,oXB,'class',87,fKB,oJB,gg)
var fYB=_oz(z,88,fKB,oJB,gg)
_(oXB,fYB)
_(cOB,oXB)
var cZB=_n('view')
_rz(z,cZB,'class',89,fKB,oJB,gg)
var c3B=_n('text')
_rz(z,c3B,'class',90,fKB,oJB,gg)
var o4B=_oz(z,91,fKB,oJB,gg)
_(c3B,o4B)
_(cZB,c3B)
var l5B=_n('text')
_rz(z,l5B,'class',92,fKB,oJB,gg)
_(cZB,l5B)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,93,fKB,oJB,gg)){h1B.wxVkey=1
var a6B=_n('text')
_rz(z,a6B,'class',94,fKB,oJB,gg)
var t7B=_oz(z,95,fKB,oJB,gg)
_(a6B,t7B)
_(h1B,a6B)
}
var o2B=_v()
_(cZB,o2B)
if(_oz(z,96,fKB,oJB,gg)){o2B.wxVkey=1
var e8B=_n('text')
_rz(z,e8B,'class',97,fKB,oJB,gg)
var b9B=_oz(z,98,fKB,oJB,gg)
_(e8B,b9B)
_(o2B,e8B)
}
h1B.wxXCkey=1
o2B.wxXCkey=1
_(cOB,cZB)
_(oNB,cOB)
_(cLB,oNB)
return cLB
}
oHB.wxXCkey=2
_2z(z,70,xIB,e,s,gg,oHB,'value','index','index')
_(lK,bGB)
_(hG,lK)
var oH=_v()
_(hG,oH)
if(_oz(z,99,e,s,gg)){oH.wxVkey=1
var o0B=_mz(z,'view',['catchtap',100,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var xAC=_n('text')
_rz(z,xAC,'class',104,e,s,gg)
var oBC=_oz(z,105,e,s,gg)
_(xAC,oBC)
_(o0B,xAC)
_(oH,o0B)
}
var cI=_v()
_(hG,cI)
if(_oz(z,106,e,s,gg)){cI.wxVkey=1
var fCC=_mz(z,'button',['class',107,'openType',1],[],e,s,gg)
var cDC=_mz(z,'image',['class',109,'src',1],[],e,s,gg)
_(fCC,cDC)
var hEC=_n('text')
_rz(z,hEC,'class',111,e,s,gg)
var oFC=_oz(z,112,e,s,gg)
_(hEC,oFC)
_(fCC,hEC)
_(cI,fCC)
}
oH.wxXCkey=1
cI.wxXCkey=1
_(xC,hG)
}
xC.wxXCkey=1
xC.wxXCkey=3
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx10_2()
var oHC=_n('view')
_rz(z,oHC,'class',0,e,s,gg)
var lIC=_mz(z,'header-bar',['bind:__l',1,'class',1,'sourceName',2,'vueId',3],[],e,s,gg)
_(oHC,lIC)
var aJC=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
_(oHC,aJC)
var tKC=_mz(z,'mescroll-uni',['bind:__l',7,'bind:down',1,'bind:init',2,'bind:up',3,'bottom',4,'class',5,'data-event-opts',6,'data-ref',7,'down',8,'safearea',9,'top',10,'vueId',11,'vueSlots',12],[],e,s,gg)
var eLC=_n('view')
_rz(z,eLC,'class',20,e,s,gg)
var bMC=_v()
_(eLC,bMC)
var oNC=function(oPC,xOC,fQC,gg){
var hSC=_mz(z,'view',['catchtap',26,'class',1,'data-event-opts',2,'hoverClass',3],[],oPC,xOC,gg)
var oTC=_n('view')
_rz(z,oTC,'class',30,oPC,xOC,gg)
var cUC=_n('view')
_rz(z,cUC,'class',31,oPC,xOC,gg)
var oVC=_mz(z,'image',['class',32,'src',1],[],oPC,xOC,gg)
_(cUC,oVC)
var lWC=_n('view')
_rz(z,lWC,'class',34,oPC,xOC,gg)
var aXC=_oz(z,35,oPC,xOC,gg)
_(lWC,aXC)
_(cUC,lWC)
var tYC=_n('view')
_rz(z,tYC,'class',36,oPC,xOC,gg)
var eZC=_n('view')
_rz(z,eZC,'class',37,oPC,xOC,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,38,oPC,xOC,gg)){b1C.wxVkey=1
var o2C=_n('text')
_rz(z,o2C,'class',39,oPC,xOC,gg)
var x3C=_oz(z,40,oPC,xOC,gg)
_(o2C,x3C)
_(b1C,o2C)
}
else{b1C.wxVkey=2
var o4C=_n('text')
_rz(z,o4C,'class',41,oPC,xOC,gg)
var f5C=_oz(z,42,oPC,xOC,gg)
_(o4C,f5C)
_(b1C,o4C)
}
var c6C=_oz(z,43,oPC,xOC,gg)
_(eZC,c6C)
b1C.wxXCkey=1
_(tYC,eZC)
var h7C=_n('view')
_rz(z,h7C,'class',44,oPC,xOC,gg)
var o8C=_n('text')
_rz(z,o8C,'class',45,oPC,xOC,gg)
var c9C=_oz(z,46,oPC,xOC,gg)
_(o8C,c9C)
_(h7C,o8C)
var o0C=_oz(z,47,oPC,xOC,gg)
_(h7C,o0C)
_(tYC,h7C)
_(cUC,tYC)
_(oTC,cUC)
var lAD=_n('view')
_rz(z,lAD,'class',48,oPC,xOC,gg)
var aBD=_oz(z,49,oPC,xOC,gg)
_(lAD,aBD)
_(oTC,lAD)
_(hSC,oTC)
_(fQC,hSC)
return fQC
}
bMC.wxXCkey=2
_2z(z,23,oNC,e,s,gg,bMC,'value','index','index')
_(tKC,eLC)
_(oHC,tKC)
_(r,oHC)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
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
setCssToHead(["[is\x3d\x22components/common/jyf-parser/jyf-parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22components/common/jyf-parser/libs/trees\x22]{display:inline}\n[is\x3d\x22components/jyf-parser/jyf-parser\x22]{-webkit-overflow-scrolling:touch;display:block;overflow:auto}\n[is\x3d\x22components/jyf-parser/libs/trees\x22]{display:inline}\n",])();setCssToHead([],undefined,{path:"./pages/community/app.wxss"})(); 
     		__wxAppCode__['pages/community/detail/detail.wxss'] = setCssToHead([".",[1],"pages.",[1],"data-v-bbbcabea{background-color:#fff}\n.",[1],"header.",[1],"data-v-bbbcabea{align-items:center;background-color:#fff;box-shadow:0 ",[0,2]," 0 0 rgba(21,21,23,.15);color:#222226;display:flex;font-size:",[0,32],";font-weight:500;height:",[0,88],";line-height:",[0,32],";position:fixed;text-align:center;top:0;width:100%;z-index:1500}\n.",[1],"header .",[1],"back-button.",[1],"data-v-bbbcabea{display:flex;height:",[0,48],";margin-left:",[0,32],";width:",[0,32],";z-index:1500}\n.",[1],"header .",[1],"back-button wx-image.",[1],"data-v-bbbcabea{height:100%;width:100%}\n.",[1],"header .",[1],"header-title.",[1],"data-v-bbbcabea{margin:0 auto}\n.",[1],"line.",[1],"data-v-bbbcabea,.",[1],"uni-list-cell.",[1],"data-v-bbbcabea{border-bottom:",[0,1]," solid #f0f0f5;display:block;width:100%}\n.",[1],"segmented-control.",[1],"data-v-bbbcabea{float:left;width:80%}\n.",[1],"uni-padding-wrap.",[1],"data-v-bbbcabea{height:",[0,88],";line-height:",[0,88],"}\n.",[1],"communityInfo .",[1],"communityCenter.",[1],"data-v-bbbcabea,.",[1],"communityInfo .",[1],"communityLeft.",[1],"data-v-bbbcabea,.",[1],"communityInfo .",[1],"communityRight.",[1],"data-v-bbbcabea{display:inline-table;text-align:center}\n.",[1],"communityInfo .",[1],"communityCenter .",[1],"item.",[1],"data-v-bbbcabea,.",[1],"communityInfo .",[1],"communityLeft .",[1],"item.",[1],"data-v-bbbcabea,.",[1],"communityInfo .",[1],"communityRight .",[1],"item.",[1],"data-v-bbbcabea{display:block;width:100%}\n.",[1],"communityInfo .",[1],"text-count.",[1],"data-v-bbbcabea{color:#222226;font-size:",[0,44],";font-weight:500;font-weight:700;height:",[0,60],";line-height:",[0,60],"}\n.",[1],"communityInfo .",[1],"text-title.",[1],"data-v-bbbcabea{color:#999aaa;font-size:",[0,24],";font-weight:400;height:",[0,34],";line-height:",[0,34],"}\n.",[1],"communityInfo .",[1],"center-line.",[1],"data-v-bbbcabea{border-left:",[0,2]," solid #e8e8ee;display:inline-block;height:",[0,60],";margin:auto ",[0,14],";vertical-align:-webkit-baseline-middle}\n.",[1],"communityInfo .",[1],"communityLeft.",[1],"data-v-bbbcabea{padding:",[0,60]," 0 0 ",[0,64],"}\n.",[1],"communityInfo .",[1],"communityLeft .",[1],"info-logo.",[1],"data-v-bbbcabea{background:#fff;border-radius:",[0,10],";height:",[0,96],";width:",[0,96],"}\n.",[1],"communityInfo .",[1],"communityLeft .",[1],"text-name.",[1],"data-v-bbbcabea{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#222226;display:-webkit-box;font-size:",[0,24],";font-weight:500;font-weight:700;height:",[0,34],";line-height:",[0,34],";overflow:hidden;word-break:break-all}\n.",[1],"communityInfo .",[1],"communityRight-content.",[1],"data-v-bbbcabea{float:right;line-height:",[0,100],";margin-right:",[0,74],";padding-top:",[0,60],"}\n.",[1],"communityInfo .",[1],"communityCenter.",[1],"data-v-bbbcabea,.",[1],"communityInfo .",[1],"communityRight.",[1],"data-v-bbbcabea{width:",[0,144],"}\n.",[1],"communityInfo .",[1],"communityDesc.",[1],"data-v-bbbcabea{background:linear-gradient(180deg,#fff,#f0f5f9);color:#999aaa;font-size:",[0,26],";font-weight:400;line-height:",[0,42],";padding:",[0,18]," ",[0,32],"}\n.",[1],"communityInfo .",[1],"communityDesc .",[1],"open-close-btn.",[1],"data-v-bbbcabea{color:#2774cc;float:right;font-size:",[0,24],"}\n.",[1],"communityInfo .",[1],"communityDesc .",[1],"content-text-icon.",[1],"data-v-bbbcabea{height:",[0,36],";line-height:",[0,36],";vertical-align:middle;width:",[0,36],"}\n.",[1],"communityInfo .",[1],"communityDesc .",[1],"content-text.",[1],"data-v-bbbcabea{word-wrap:break-word;display:inline-block}\n.",[1],"uni-list.",[1],"data-v-bbbcabea{padding:",[0,20]," ",[0,32],"}\n.",[1],"uni-media-list.",[1],"data-v-bbbcabea{margin-top:",[0,32],"}\n.",[1],"uni-media-list-text-top.",[1],"data-v-bbbcabea{-webkit-line-clamp:1;-webkit-box-orient:vertical;color:#222226;display:-webkit-box;font-size:",[0,24],";font-weight:400;height:",[0,34],";line-height:",[0,34],";overflow:hidden;word-break:break-all}\n.",[1],"uni-media-list-text-position.",[1],"data-v-bbbcabea{color:#888e99;font-size:",[0,22],";font-weight:400;height:",[0,32],";line-height:",[0,32],"}\n.",[1],"uni-media-list-text-desc.",[1],"data-v-bbbcabea{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#222226;display:-webkit-box;font-size:",[0,32],";line-height:",[0,44],";margin:",[0,16]," 0;max-height:",[0,88],";overflow:hidden;width:100%;word-break:break-all}\n.",[1],"uni-media-list-logo.",[1],"data-v-bbbcabea{border-radius:50%;float:left;height:",[0,64],";margin:",[0,0]," ",[0,20]," ",[0,18]," ",[0,0],";vertical-align:middle;width:",[0,64],"}\n.",[1],"uni-media-list-text-bottom.",[1],"data-v-bbbcabea{color:#999aaa;font-size:",[0,24],";font-weight:400;height:",[0,32],";line-height:",[0,32],";margin-bottom:",[0,16],"}\n.",[1],"uni-media-list-text-bottom .",[1],"userNum.",[1],"data-v-bbbcabea{margin:",[0,8],"}\n.",[1],"fixed.",[1],"data-v-bbbcabea{left:0;margin:0 auto;position:fixed;right:0;text-align:center;z-index:999}\n.",[1],"communityFollow.",[1],"data-v-bbbcabea{background:linear-gradient(92deg,#ffba40,#ff503e 37%,#ff2f50 81%,#ff1b40);border-radius:",[0,36],";bottom:",[0,80],";height:",[0,72],";line-height:",[0,72],";width:",[0,260],"}\n.",[1],"communityFollow .",[1],"communityFollow-text.",[1],"data-v-bbbcabea{color:#fff;font-size:",[0,28],";font-weight:500;line-height:",[0,28],"}\n.",[1],"communityShare.",[1],"data-v-bbbcabea{align-items:center;background:#07c160;border-radius:",[0,32],";bottom:",[0,84],";display:flex;height:",[0,64],";justify-content:center;line-height:",[0,64],";width:",[0,164],"}\n.",[1],"communityShare .",[1],"communityShare-icon.",[1],"data-v-bbbcabea{height:",[0,40],";margin-right:",[0,4],";vertical-align:middle;width:",[0,40],"}\n.",[1],"communityShare .",[1],"communityShare-text.",[1],"data-v-bbbcabea{color:#fff;font-size:",[0,28],";font-weight:500;height:",[0,64],";line-height:",[0,64],"}\n.",[1],"communityShare.",[1],"data-v-bbbcabea::after{border:none}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/community/detail/detail.wxss:1:432)",{path:"./pages/community/detail/detail.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/community/detail/detail.wxml'] = [ $gwx10, './pages/community/detail/detail.wxml' ];
		else __wxAppCode__['pages/community/detail/detail.wxml'] = $gwx10( './pages/community/detail/detail.wxml' );
				__wxAppCode__['pages/community/home/index.wxss'] = setCssToHead([".",[1],"pages.",[1],"data-v-45d9b9fa{background-color:#fff}\n.",[1],"header.",[1],"data-v-45d9b9fa{align-items:center;background-color:#fff;box-shadow:0 ",[0,2]," 0 0 rgba(21,21,23,.15);color:#222226;display:flex;font-size:",[0,32],";font-weight:500;height:",[0,88],";justify-content:center;line-height:",[0,32],";position:fixed;text-align:center;top:0;width:100%;z-index:100}\n.",[1],"header .",[1],"back-button.",[1],"data-v-45d9b9fa{display:flex;height:",[0,48],";margin-left:",[0,32],";width:",[0,32],"}\n.",[1],"header .",[1],"back-button wx-image.",[1],"data-v-45d9b9fa{height:100%;width:100%}\n.",[1],"header .",[1],"more-button.",[1],"data-v-45d9b9fa{display:flex;height:",[0,48],";margin-right:",[0,32],";width:",[0,48],"}\n.",[1],"header .",[1],"more-button wx-image.",[1],"data-v-45d9b9fa{height:100%;width:100%}\n.",[1],"line.",[1],"data-v-45d9b9fa,.",[1],"uni-list-cell.",[1],"data-v-45d9b9fa{border-bottom:",[0,1]," solid #f0f0f5;display:block;width:100%}\n.",[1],"segmented-control.",[1],"data-v-45d9b9fa{float:left;width:80%}\n.",[1],"uni-padding-wrap.",[1],"data-v-45d9b9fa{height:",[0,88],";line-height:",[0,88],"}\n.",[1],"uni-list.",[1],"data-v-45d9b9fa{padding:",[0,20]," ",[0,32],"}\n.",[1],"uni-media-list-text-top.",[1],"data-v-45d9b9fa{-webkit-line-clamp:1;color:#555666;font-size:",[0,32],";height:",[0,40],";line-height:",[0,40],";margin-top:",[0,32],"}\n.",[1],"uni-media-list-text-desc.",[1],"data-v-45d9b9fa,.",[1],"uni-media-list-text-top.",[1],"data-v-45d9b9fa{-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden;word-break:break-all}\n.",[1],"uni-media-list-text-desc.",[1],"data-v-45d9b9fa{-webkit-line-clamp:2;color:#999aaa;font-size:",[0,28],";font-weight:400;line-height:",[0,44],";margin:",[0,16]," ",[0,0],";max-height:",[0,88],";width:100%}\n.",[1],"uni-media-list-logo.",[1],"data-v-45d9b9fa{border-radius:5px;float:left;height:",[0,88],";margin:",[0,0]," ",[0,20]," ",[0,0]," ",[0,0],";vertical-align:middle;width:",[0,88],"}\n.",[1],"uni-media-list-text-bottom.",[1],"data-v-45d9b9fa{color:#222226;display:flex;font-size:",[0,28],";line-height:",[0,48],";margin-top:4px}\n.",[1],"uni-media-list-text-bottom .",[1],"uni-media-list-text-bottom-data.",[1],"data-v-45d9b9fa{background:#f5f6f7;border-radius:",[0,10],";font-size:",[0,28],";font-weight:400;height:",[0,48],";margin-right:",[0,16],";padding:",[0,0]," ",[0,16],"}\n.",[1],"uni-media-list-text-bottom .",[1],"uni-media-list-text-bottom-data .",[1],"uni-media-list-text-bottom-num.",[1],"data-v-45d9b9fa{color:#222226;height:",[0,32],";line-height:",[0,32],";padding-right:",[0,4],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/community/home/index.wxss:1:601)",{path:"./pages/community/home/index.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/community/home/index.wxml'] = [ $gwx10, './pages/community/home/index.wxml' ];
		else __wxAppCode__['pages/community/home/index.wxml'] = $gwx10( './pages/community/home/index.wxml' );
		 
     ;var __subPageFrameEndTime__ = Date.now() 	 