     var __subPageFrameStartTime__ = __subPageFrameStartTime__ || Date.now();      var __webviewId__ = __webviewId__;      var __wxAppCode__= __wxAppCode__ || {};      var __WXML_GLOBAL__= __WXML_GLOBAL__ || {entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};      var __vd_version_info__=__vd_version_info__||{};      
     /*v0.5vv_20211229_syb_scopedata*/window.__wcc_version__='v0.5vv_20211229_syb_scopedata';window.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx1=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx1:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
function gz$gwx1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_1
__WXML_GLOBAL__.ops_cached.$gwx1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'0eb8ad56-1'])
Z([[4],[[5],[[5],[1,'default']],[1,'header']]])
Z([3,'choose-info'])
Z([3,'header'])
Z([3,'local-choose flex'])
Z([3,'label'])
Z([a,[[6],[[6],[[7],[3,'$root']],[3,'m0']],[3,'currentCity']]])
Z([3,'content'])
Z([a,[[7],[3,'currentCity']]])
Z([3,'search-box margin-top margin-bottom'])
Z([3,'__e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'input']],[[4],[[5],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'cityName']],[1,'$event']],[[4],[[5]]]]]]]],[[4],[[5],[[5],[1,'changeCityName']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[6],[[6],[[7],[3,'$root']],[3,'m1']],[3,'enterCityName']])
Z([3,'text'])
Z([[7],[3,'cityName']])
Z([3,'line'])
Z([3,'title'])
Z([a,[[6],[[6],[[7],[3,'$root']],[3,'m2']],[3,'hotCities']]])
Z([3,'flex hot-city'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'recList']])
Z(z[20])
Z(z[11])
Z([3,'cu-btn round'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'bindChooseCityInfo']],[[4],[[5],[[5],[1,'$0']],[1,'$1']]]],[[4],[[5],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'recList']],[1,'']],[[7],[3,'index']]],[1,'citycode']]]]]],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'recList']],[1,'']],[[7],[3,'index']]],[1,'cityname']]]]]]]]]]]]]]])
Z([a,[[6],[[7],[3,'item']],[3,'cityname']]])
Z([3,'margin-top-lg'])
Z(z[17])
Z([a,[[6],[[6],[[7],[3,'$root']],[3,'m3']],[3,'selectCity']]])
Z([3,'index-view'])
Z(z[0])
Z(z[11])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'bindClick']]]]]]]]])
Z([[7],[3,'list']])
Z([1,false])
Z([1,211])
Z([[2,'+'],[[2,'+'],[1,'0eb8ad56-2'],[1,',']],[1,'0eb8ad56-1']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
function gz$gwx1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_2)return __WXML_GLOBAL__.ops_cached.$gwx1_2
__WXML_GLOBAL__.ops_cached.$gwx1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-07c201fe'])
Z([3,'title-line data-v-07c201fe'])
Z([3,'message-view data-v-07c201fe'])
Z([3,'message-block data-v-07c201fe'])
Z([3,'preformatted-text data-v-07c201fe'])
Z([3,'mark data-v-07c201fe'])
Z([3,'text-align:center;margin-bottom:40rpx;'])
Z([3,'天天有网球隐私政策'])
Z([3,'版本发布日期： 2024 年 02 月 01 日\n版本生效日期： 2024 年 02 月 01 日\n天天有网球及关联方（以下或称“我们”）尊重并保护您的个人信息权益并且深知遵循合法、正当、必要和诚信原则处理您的个人信息的重要性。在您使用途我们提供的产品或服务（下称“产品”）时，我们将按照《天天有网球隐私政策》（下称“本隐私政策”）处理您的个人信息。\n本政策与您使用各项服务关系紧密，我们建议您仔细阅读并理解本政策全部内容，作出您认为适当的选择。我们努力用通俗易懂、简明扼要的文字表达，并对本政策中涉及您的敏感个人信息或者其他与您的权益存在重大关系的条款，请您注意。\n建议您仔细阅读该主体的个人信息保护制度。\n本隐私政策将向您说明：\n一、我们如何收集和使用您的个人信息\n二、我们如何存储和保护您的个人信息\n三、我们如何共享、转让、公开披露您的个人信息\n四、如何联系我们\n一、我们如何收集和使用您的个人信息\n我们仅会出于本隐私权政策所述的以下目的、范围和方式，收集和使用您的个人信息，在您使用各业务功能时，我们仅收集为了正常运行该业务功能所必需的信息，并事先征得您的同意。根据法律、行政法规的要求需要征询您单独同意的，我们将在您使用具体功能时向您告知并获取您的单独同意。\n具体而言：\n(一) 用户注册\n当您注册时，我们可能会收集、使用您的手机号码及账户信息。我们将通过发送短信/语音验证码的方式来验证您的身份是否有效；您的账户信息包括您的昵称、头像、性别、生日相关信息。您的账户信息将有助于我们为您提供个性化的商品推荐和更优的购物体验，但如果您不提供这些信息，不会影响您网上购物的基本功能。\n(二) 下单及订单管理\n当您在我们的产品与/或服务中订购具体商品与/或服务时，我们会通过系统为您生成购买该商品与/或服务的订单。在下单过程中,我们可能会收集、使用您的收货人姓名、联系电话，同时该订单中会载明您所购买的商品及/或服务信息、具体订单号、订单创建时间、您应支付的金额。上述所有信息构成您的“订单信息”。我们将收集并使用您的订单信息来进行您的身份核验、确定交易、支付结算、为您查询订单以及提供客服咨询与售后服务。我们还会使用您的订单信息来判断您的交易是否存在异常以保护您的交易安全。\n(三) 支付功能\n在您下单后，您可以选择与天天有网球合作的第三方支付机构（以下称“支付机构”）所提供的支付服务。支付功能本身并不收集您的个人信息，但我们需要读取您设备的应用程序列表，以判断您是否安装相应支付机构的程序并为您提供唤起功能，同时需要将您的天天有网球订单号与交易金额信息与这些支付机构共享以实现其确认您的支付指令并完成支付，我们不会将读取到的应用程序列表信息用作其他未经向您告知并获得授权的其他情形。\n(四) 交付产品或服务功能\n在当您下单并完成支付后，为使我们及时获悉并确认交付进度及状态，向您提供售后与争议解决服务。\n(五) 客服与售后功能\n当您与我们联系或提出售中售后、争议纠纷处理申请时，为了保障您的账户及系统安全，我们需要您提供必要的个人信息（包括您的姓名、账号、联系方式）以核验您的身份。\n为便于与您联系、尽快帮助您解决问题或记录相关问题的处理方案及结果，我们可能会保存您与我们的通信/通话记录及相关内容（包括账号信息、订单信息、您为了证明相关事实提供的其他信息，或您留下的联系方式信息），如果您针对具体订单进行咨询、投诉或提供建议的，我们会使用您的账号信息和订单信息。\n(六) 个性化推荐等附加功能\n(1) 基于相机/摄像头的附加功能\n您可在开启相机/摄像头权限后使用该功能进行注册、扫码、购物、领取优惠信息。\n(2) 基于日历的附加功能\n在您开启我们可读取/写入您日历的权限后，我们将访问您的日历信息，以便您正常使用门店预约服务；或在保养记录页面的情况下，便于您设置保养提醒。\n(七) 我们从第三方获得您个人信息的情形\n我们可能从第三方获取您授权共享的账户信息（头像、昵称），并在您同意本隐私政策后将您的第三方账户与您的天天有网球账户绑定，使您可以通过第三方账户直接登录并使用我们的产品与/或服务。我们会将依据与第三方的约定、对个人信息来源的合法性进行确认后，在符合相关法律和法规规定的前提下，使用您的这些个人信息。\n(八) 我们无需征得您的同意收集、使用您个人信息的情形\n以下情形中，我们收集、使用个人信息无需征得您的授权同意：\n第一，为订立、履行个人作为一方当事人的合同所必需，或者按照依法制定的劳动规章制度和依法签订的集体合同实施人力资源管理所必需；\n第二，为履行法定义务所必需；\n第三，为应对突发公共卫生事件，或者紧急情况下为保护自然人的生命健康和财产安全所必需；\n第四，为公共利益实施新闻报道、舆论监督等行为，在合理的范围内处理个人信息；\n第五，依照本法规定在合理的范围内处理个人自行公开或者其他已经合法公开的个人信息；\n第六，法律、行政法规规定的其他情形。\n二、我们如何存储和保护您的个人信息\n（一）存储\n我们会按照法律法规规定，将您个人信息存储于中华人民共和国境内。我们仅在为实现本隐私政策所述的目的所必要的最短时间及法律、行政法规所规定的保存期限内存储您的个人信息，例如：对于您注册时提交的手机号码，若您需要使用我们的产品，我们需要一直保存您的手机号码，以保证您正常使用该服务。当您注销我们产品的帐号后，我们将依法删除相应的信息。\n（二）保护\n1、为保障您的个人信息安全，我们努力采取各种合理的物理、电子和管理方面的安全措施来保护您的个人信息，使您的个人信息不会被泄漏、毁损或者丢失，包括但不限于SSL、信息加密存储、数据中心的访问控制。\n2、您的账户均有安全保护功能，请妥善保管您的账户及密码信息。我们将通过向其它服务器备份、对用户密码进行加密的安全措施确保您的信息不丢失，不被滥用和变造。尽管有前述安全措施，但同时也请您理解，由于技术的限制以及可能存在的各种恶意手段，即便竭尽所能加强安全措施，在信息网络上也不存在“完善的安全措施”。\n三、我们如何共享、转让、公开披露您的个人信息\n（一）共享\n1.一般情况下，我们不会对外共享您的个人信息，但下列情况除外：\n(1) 事先获得您明确的同意或授权；\n(2) 根据适用的法律法规、法律程序的要求、强制性的行政或司法要求所必须的情况下进行提供；\n(3) 在法律法规允许的范围内，为维护天天有网球、天天有网球的关联方或合作伙伴、您或其他天天有网球用户或社会公众利益、财产或安全免遭损害而有必要提供；\n(4) 只有共享您的信息，才能实现我们的产品与/或服务的核心功能或提供您需要的服务；\n(5) 应您需求为您处理您与他人的纠纷或争议；\n(6) 符合与您签署的相关协议（包括在线签署的电子协议以及相应的平台规则）或其他的法律文件约定所提供；\n(7) 基于符合法律法规的社会公共利益而使用。\n我们可能会向合作伙伴共享您的订单信息、账户信息、设备信息以及位置信息、用户操作行为信息，以保障为您提供的服务顺利完成。但我们仅会出于合法、正当、必要、特定、明确的目的共享您的个人信息，并且只会共享提供服务所必要的个人信息。我们的合作伙伴无权将共享的个人信息用于任何其他用途。\n（二）转让\n我们不会将您的个人信息转让给任何公司、组织和个人，但以下情况除外：\n1.事先获得您明确的同意；\n2.根据法律、行政法规或强制性的行政或司法要求；\n3.如因合并、分立、解散、被宣告破产等原因需要转移您的个人信息的，我们会向您告知接收方的名称或者姓名和联系方式，并要求接收方继续受本政策的约束。接收方变更原先的处理目的、处理方式的，我们将要求其重新取得您的同意。\n（三）公开披露\n我们仅会在以下情况下，且采取符合业界标准的安全防护措施的前提下，才会公开披露您的个人信息：\n1.根据您的需求，在您明确同意的披露方式下披露您所指定的个人信息；\n2.根据法律、行政法规或强制性的行政或司法要求。\n四、如何联系我们\n1、如您对本隐私政策或您个人信息的相关事宜有任何问题、意见或建议，请通过访问天天有网球官方网站、客户端在线客服或拨打天天有网球服务热线（竞赛部18618143523\n培训部15311800969、18614263523）与我们联系。一般情况下，我们将在10个工作日内回复。\n此版隐私协议于2024年02月01日更新发布，自发布日起生效。\n再次感谢您的耐心阅读！'])
Z(z[4])
Z([3,'天天有网球服务条款'])
Z(z[5])
Z([3,'margin:40rpx 0;font-weight:bold;color:#000;'])
Z([3,'协议版本：【1.0】；发布/生效日期：【2024 年 02 月 01 日】'])
Z([3,'欢迎您注册天天有网球账号并使用天天有网球的服务！\n本《天天有网球服务条款》（以下简称“本服务协议”）是您与天天有网球之间就注册天天有网球用户账号及使用天天有网球的各项服务等相关事宜所订立的协议。为使用天天有网球的服务，您应当仔细阅读并遵守本服务协议下的全部内容，特别是涉及免除或者责任限制的条款，该类条款可能以黑体加粗或加下划线的形式提示您重点注意。除非您已阅读并接受本服务协议所有条款，否则您将不能注册天天有网球账号或使用天天有网球的服务，如您不同意本服务条款的任意内容，请勿注册或使用天天有网球的服务，并应立即停止注册程序。如您对本服务协议的内容（特别是涉及免除或者责任限制的条款）有任何疑义，可随时按照本服务协议中列明的联系方式与我们联系，我们将根据您的要求为您进一步解释和说明相关内容。如您勾\n“我已阅读并同意《服务条款》”并通过注册程序或其他任何方式使用或接受天天有网球的任何服务，即视为您已阅读并同意本服务协议，自愿接受本服务协议的所有内容的约束。请您在决定注册或使用服务前再次确认您已知悉并完全理解本服务协议的所有内容。\n\n如果您未满 18 周岁，请务必在家长和其他法定监护人的陪同下阅读本服务协议，并在进行注册、下单、支付等任何行为或使用天天有网球的其他任何服务前，应事先征得您的家长和其他法定监护人的同意。\n\n本服务协议所述“服务”既包括您使用天天有网球用户账号接受天天有网球平台相关商家、个人所提供的服务，亦包括在某些特定的业务类别下您使用天天有网球用户账号向其他商家、个人或其他主体提供服务的情形。无论“服务”属于上述何种情形，本《天天有网球服务条款》都将予以适用。\n\n一、协议的主体与范围\n【签约主体】 视您所使用的具体服务而定，“天天有网球”是指天天有网球旗下运营或提供您所使用的相关具体服务的相关主体的统称，您可在相关服务的具体服务条款或说明文件中查看上述主体的名称和信息。 “用户”是指使用天天有网球相关服务的使用人，在本服务协议中更多称呼为“您”。\n\n【协议内容】本服务协议内容同时包括：\n（1）本《天天有网球服务条款》文本\n（2）信息和隐私的保护，将按照《天天有网球平台隐私协议》中所公布的政策在具体服务中进行隐私及个人信息的收集、存储、使用、披露等活动。\n（3）具体服务的服务条款：您的天天有网球平台账号一经注册，即可凭该账号按规定享受天天有网球平台上的各项丰富的服务。为更好地向您提供各项服务，天天有网球平台针对具体的服务制定了专门的服务条款，供服务各方遵守。您可在【相关具体服务的网站、页面或应用程序】中查阅并下载此类专门服务条款。您在使用具体服务前，应仔细阅读该服务所适用的服务条款，您注册天天有网球账号并利用天天有网球账号使用具体服务即表示您已同时接受该等服务条款，并将受该等服务条款的约束；\n（4）专项商品或服务规则。为更好地提升用户体验，天天有网球在若干具体专项商品\n或服务中特别制定了详细的规则，供各方遵守。\n（5）第三方服务相关的用户授权协议。为方便您在使用天天有网球平台服务的同时，根据您自身需要，通过天天有网球平台进行跳转等方式，自愿选择接受独立第三方服务商及部分关联第三方服务商所提供的服务，您将在使用该等第三方服务前对相应的用户授权协议予以同意确认，以作为您和天天有网球平台之间就该等第三方服务的使用所涉及的相关事项的权利义务依据。\n上述各项内容之间如存在不一致之处，以时间上最新发布的内容为准，发布时间相同的，以本款【协议内容】中所包含的组成部分的序号倒序排列为准。\n\n【协议遵守】您理解并同意：\n（1）上述【协议内容】中所述的协议、政策、条款与规则构成本服务协议不可分割的组成部分，共同适用于您所使用的天天有网球平台服务。\n（2）根据国家法律法规变化、运营需要或为提升服务质量的目的，天天有网球将在必要的时候对上述各项协议、条款与规则不时地进行修改更新，并通过在网页或移动客户端上发出公告、站内信等合理、醒目的方式向您进行提前通知，上述修改更新内容将在相关更新说明中指定的日期开始实施，通常情况下不短于发布之日后十个自然日。\n（3）您应当及时查阅并了解相关更新修改内容，如您不同意相关更新修改内容，可停止使用相关更新修改内容所涉及的服务，此情形下，变更事项对您不产生效力；如您在上述更新修改内容实施后继续使用所涉及的服务，将视为您已同意各项更新修改内容。\n\n【适用平台】本服务协议适用于网页端、移动客户端（包括 iOS、安卓及已有或未来将新增的任何其他移动客户端）等各类平台或媒介中天天有网球所提供的各项服务。您知悉并理解，为享受上述相关服务，您必须自行提供相关上网设备\n（如：个人电脑、手机、平板电脑或其他设备）并自行负担相关网络使用和商品服务支付所产生的有关费用。\n\n二、账号的注册\n【注册资料】您应遵循诚实信用、合法善意的原则，向天天有网球提交相关注册资料，相关注册资料应当遵守法律法规、社会主义制度、国家利益、公民合法权益、公序良俗、信息真实等原则，不应提交任何违法或不良信息，相关资料如有变动，您应及时更新。如果因您所提供的注册资料不合法、不真实、不准确或未及时更新，从而导致相关法律责任或不利后果的，您将承担相应的法律责任及不利后果。您已知悉，在天天有网球账号注册过程中，因安全性、内部管理等原因，部分初始注册资料可能将无法再次更改。因此，您应谨慎核查此部分注册资料，确保正确填写。\n\n【民事行为能力】您知悉并承诺，您具有完全民事权利能力和行为能力或虽不具有完全民事权利能力和行为能力但已经过您的家长和其他法定监护人同意并由您的家长和其他法定监护人代理注册及使用天天有网球的各项服务。若您不具备前述相适应的民事行为能力即进行账号注册的，则您及您的家长和其他法定监护人应依照法律规定承担因此而导致的一切后果。\n\n【真实身份】因国家法律法规、监管要求及特定门类的服务（如金融服务等）需要，您有可能需要在注册或使用该等服务的特定环节中填写真实的身份信息，并需通过相关验证流程后方可使用服务，如您填写的身份信息不完整、不真实或未通过验证，将导致您无法使用该服务、损害自身、他人利益或造成其他不利后果，该等后果将由您予以承担。\n\n【注册信息保护】天天有网球将对您所提交的注册信息予以保护，不会将其披露给任何非关联的第三方，除非：\n（1）相关法律法规或国家机关要求；\n（2）天天有网球发生相关合并、分立、收购或资产转移；\n（3）为提供相关服务所必须的\n对于您所提交的注册信息中涉及个人信息的内容，天天有网球将严格按照国家要求的规定进行收集、处理和使用。\n\n【账号数量】除因历史原因、业务整合等天天有网球所认可的特殊情况外，天天有网球原则\n上只允许您使用一个天天有网球用户账号。如有证据证明或天天有网球有理由相信您存在不\n当注册或不当使用多个天天有网球账号的情形，天天有网球可将相关账号信息进行合并或采\n取其他合理措施，如因您不当注册或不当使用给天天有网球及相关方造成损失的，您还应承担相应的赔偿责任。此外，出于相关业务需要，天天有网球也可对同一用户的多个账号或相关信息进行合并，如该等合并将对您的权益产生实质影响，天天有网球将在进行上述合并前事先征得您的同意。\n【提示】因为无法进行安全验证，如果您使用境外手机号码注册天天有网球账号，将无法享受包括但不限于部分优惠活动在内的账号权益。\n\n三、账号的使用\n【账号登录】您可以使用注册账号时填写登记的并获得系统审核通过的账号密码登录天天有网球平台。为了您的使用便利，天天有网球将适时与银行合作开通提供指纹识别、人脸识别等。\n更为安全便捷的登录方式，天天有网球可根据相关法律法规、监管要求、用户体验、风险控制\n等因素对登录方式予以适时调整或增减，或在具体业务门类的用户服务条款等规定中予以进一步细化或调整。\n【账号使用】您应对您账号项下的所有行为（包括但不限于在线签署任何协议，浏览、购买、支付、点评、上传、发布、输入任何内容）所产生的一切后果负责，通过您的账号所发生的上述各项行为将视为您本人的真实意思表示。天天有网球提示您，您通过自身账号在接受天天有网球的各项服务中所上传、发送的任何内容都应具有合法来源，如相关内容涉及任何第三方的合法权益，应事先获得相应的许可。如天天有网球收到涉及您的相关举报或投诉，天天有网球可采取相关法律法规所要求或允许的方式，向相关争议方、相关部门提供包括账号在内的必要的信息，以便解决纠纷争议，保护正当权利人的合法权益。\n\n【账号借用】为保证相关账号安全，未经天天有网球的书面同意，您不应将天天有网球平台上所注册的账号借给他人使用，否则您应当承担由此产生的全部责任，天天有网球平台保留拒绝提供相应服务、冻结或收回注册账号或终止本服务协议的权利，并可要求您对天天有网球所承受的损失予以赔偿。\n\n【安全义务】如您发现账号存在安全问题，请您立即联系天天有网球予以调查处理，否则天天有网球对潜在损失的产生或扩大不承担任何责任。\n\n天天有网球特别提示您，您应该妥善保管您的账号和密码，当您使用完毕天天有网球的服务后，您应安全退出。此外，您不应轻信借款、索要密码或其他涉及财产的网络信息。涉及财产操作的，请一定先核实对方身份，并请经常留意天天有网球有关防范诈骗犯罪的提示。您知悉并同意，如您在账号信息的保管上、相关上网设备的网络安全维护上存在任何过失导致账号丢失、泄露，您应对此所产生的任何后果负责，天天有网球对此不负任何责任，如天天有网球因此产生相关支出，天天有网球将有权向您予以追偿。\n\n【限制冻结】您知悉并同意，在符合法律法规的规定，或经国家机关要求的前提下，天天有网球有权对您的注册账号进行限制或冻结，在该等情况下，您可能无法继续登陆或使用您的注册账号。\n\n\n四、用户行为规范与责任承担\n【用户义务】您知悉并承诺，在使用天天有网球所提供的服务的过程中，您应遵守相关法律法规，不应从事如下违反法律法规的规定，影响正常服务提供或损害他人合法利益的行为：\n（1）不应利用天天有网球平台或相关服务危害国家安全、破坏政治稳定、泄露国家秘密，不侵犯国家、社会、集体利益和第三方的合法权益，不从事违法犯罪活动，不设立用于实施诈骗，传授犯罪方法，制作或者销售违禁物品、管制物品等违法犯罪活动的网站、通讯群组，不利用网络发布涉及实施诈骗，制作或者销售违禁物品、管制物品以及其他违法犯罪活动的信息；\n（2）不应制作、发布、复制、查阅和传播、存储、链接下列信息：反对宪法所确定的基本原则的；危害国家安全，泄露国家秘密，颠覆国家政权，推翻社会主义制度，煽动分裂国家，破坏国家统一的；损害国家荣誉和利益的；煽动民族仇恨、民族歧视，破坏民族团结的；破坏国家宗教政策，宣扬邪教和封建迷信的；煽动非法集会、结社、游行、示威、聚众扰乱社会秩序的；捏造、散布谣言，侵犯他人权利，扰乱经济、社会秩序，破坏社会稳定的；散布淫秽、色情、赌博、暴力、凶杀、恐怖或者教唆犯罪的；侮辱或者诽谤他人，侵害他人合法权益的；宣扬恐怖主义、极端主义的；违背当地风俗习惯的；含有法律、行政法规禁止的其他内容的。\n（3）不应从事下列危害计算机信息网络安全的活动：对网络服务及相关软硬件设施进行破解、破坏、删除、修改或者增加的；对计算机信息网络中存储或者传输的数据和应用程序进行删除、修改或者增加的；使用软件或硬件等方式窃取他人口令、非法入侵他人计算机系统；故意制作、传播计算机病毒等破坏性程序的；其他危害计算机信息网络安全的活动；\n（4）不应擅自复制和使用网络上未公开和未授权的文件。除相关著作权人明示同意，不应在网络中擅自破解、传播、下载或复制第三人享有著作权的软件或进行其他任何侵害他人知识产权的活动；\n（5）不应私自传播广告信息或以“刷单”等不正当方式帮助他人提升评价或利用评价权利对其他用户、商户实施威胁、敲诈勒索；\n（6）不应因对天天有网球相关服务的使用行为导致天天有网球卷入政治和公共事件；\n（7）不应通过侵犯第三人合法权益、作弊、扰乱系统、实施网络攻击、恶意套现、刷信誉、批量注册、用机器注册天天有网球平台账户、用机器模拟客户端等手段进行交易或参加天天有网球或其所授权的第三方发布的任何活动；\n（8）未经天天有网球事先书面许可，不应自行或授权、协助任何第三方非法抓取天天有网球所展示的任何内容（“非法抓取”是指采用未经天天有网球认可的程序或者非正常浏览等技术手段获取内容数据的行为）。\n\n【责任承担】如您在使用天天有网球服务过程中涉及上述行为中的一项或多项，则需要对自己的行为承担法律责任。承担法律责任的形式包括但不限于：对受到侵害者进行赔偿，以及在天天有网球首先承担了因您的行为导致的行政处罚或侵权损害赔偿责任等损失（含诉讼费、律师费等相关法律程序费用）后，您应立即给予天天有网球等额的赔偿。此外，根据具体违法违规情形，天天有网球有权作出独立判断，立即暂停或终止对您提供部分或全部服务，包括锁定、注销、删除帐号等措施。同时，您同意，如因您的行为造成他人经济损失的，天天有网球可出于公共利益保护、消费者保护、商业利益保护等原则，在合法合规的前提下，从您的账户（如有）中划扣相应款项，您同意并授权、委托天天有网球进行上述划扣操作。您知悉并理解，如果天天有网球发现您的上述违法违规行为，依据相关法律法规的规定，天天有网球有权或有义务立即停止相关服务，删除或屏蔽相关违规信息、服务评价，并视情况进行调查取证，保存有关记录，或向国家有关机关举报。同时，天天有网球有权自主删除、屏蔽含有该内容的任何数据信息。天天有网球将根据国家相关法律法规要求，对依法删除、屏蔽的数据信息予以记录、保存。\n\n【广告促销】您理解并同意：为向您提供更为细致、贴心的服务，在经过您的事先确认后，天天有网球或天天有网球授权、认可的第三方商家、广告商可能通过您注册时填写的手机号码或者电子邮箱向您发送您可能感兴趣的商品服务的广告宣传信息、促销优惠等商业性信息，其方式和范围可不经向您特别通知而变更；如果您不愿意接收此类信息，则您有权通过天天有网球平台提供的相应的退订方式进行退订。您理解并同意，对上述的相关广告信息，您应审慎判断其真实性和可靠性，除法律法规明确规定外，您应对依该广告信息进行的交易负责。\n\n【使用目的】除非在特定服务条款或规则中您与天天有网球另有约定或天天有网球另行予以书面同意，您将确保本服务协议下的服务仅为您个人非商业性质的使用。未经天天有网球书面同意，您不得使用未经天天有网球授权的任何插件、外挂或第三方工具对本服务协议下的服务进行干扰、破坏、修改或施加其他影响。\n\n五、知识产权\n【知识产权】您理解并知悉，除另有书面声明以外，以下信息和内容的知识产权（包括但不限于专利权、著作权、商标权及商业秘密）归天天有网球所有：\n1. 在天天有网球相关服务中所提供的内容和信息（包括但不限于软件、技术、程序、网页、文字、图片、图像、地图、图标、音频、视频、图表、版面设计、电子文档、数据资料等）；\n2. 天天有网球用于提供上述内容和信息的基础设施和平台（包括但不限于软件、网站、应用程序等）；\n3. 在天天有网球提供相关服务中所使用的各项商标、商业形象、商业标识、技术诀窍、标语、文案等；\n4. 天天有网球平台服务的开发、运营、维护等过程中产生的所有数据和信息。\n天天有网球所拥有的上述权利及所提供服务中所包含的任何内容的知识产权均受到法律保护，未经天天有网球事先书面许可，您承诺不应且不应允许或协助任何人以任何形式（包括但不限于通过任何机器人、蜘蛛、截屏等程序或设备）进行使用、出租、出借、分发、展示、复制、修改、链接、转载、汇编、发表、出版、抓取、监视、引用或创造相关衍生作品。\n\n【用户生成内容】您理解并同意，您在使用天天有网球提供的服务时上传、提交、存储或发布的内容（包括但不限于文字、图片、视频、音频、动画等）均由您原创或已获合法授权。您通过天天有网球上传、提交、存储或发布的任何内容的知识产权归属您或原始著作权人所有，您的上传、提交、存储或发布行为不会侵犯他人的知识产权或其他合法权益。您知悉、理解并同意，您一旦接受本服务协议，即表明您主动将上述内容的非专属、可转让的财产性权利，如著作权（包括但不限于：复制权、发行权、出租权、展览权、表演权、放映权、广播权、信息网络传播权、摄制权、改编权、翻译权、汇编权以及应当由著作权人享有的其他可转让权利），在全世界范围内永久、免费、独家且不可撤销地授权给天天有网球及其关联公司，天天有网球及其关联公司可基于该等授权使用上述内容（包括但不限于用于商业用途）或向第三方自主进行任何必要的转授权。该等授权、转授权的使用场景包括但不限于当前或其他任何网站、应用程序、产品或移动终端设备等，且天天有网球及其关联公司或天天有网球及其关联公司所授权许可的第三方可通过对上述授权内容进行修改、复制、改编、翻译、汇编或制作，形成衍生产品。在不违反相关法律法规的强制性规定、尊重相关原始授权内容的知识产权的基础上，该等衍生产品的相关知识产权归天天有网球及其关联公司或天天有网球所授权许可的第三方所有。\n您确认并同意授权天天有网球及其关联公司以自己的名义或委托专业第三方针对有关您上传、提交、存储或发布的内容（含衍生作品）的侵权行为进行独立自主的维权并获得全部赔偿。维权形式包括但不限于：监测侵权行为、发送维权函、提起诉讼或仲裁、调解、和解等。天天有网球及其关联公司有权对维权事宜做出独立决策并予以实施。\n您同意，因您通过天天有网球上传、发布的任何内容导致的知识产权侵权问题，您将承担全部责任；如天天有网球及其关联公司，或天天有网球授权的其他服务提供方因第三方知识产权维权而产生损失，您将等额赔偿。\n本服务协议已经构成《著作权法》第二十五条所规定的书面协议，其效力及于用户在天天有网球平台发布的任何受著作权法保护的作品内容，无论该内容形成于本服务协议签订前还是本服务协议签订后。天天有网球及天天有网球转授权、许可的相关方有权将您在天天有网球平台发表的产品使用体验、产品讨论或图片进行使用或者与其他人合作使用，使用范围包括但不限于网站、电子杂志、杂志、刊物、海报、公众号文章、微信小程序等。\n\n【软件使用】在使用天天有网球相关客户端的过程中，您可能需要下载特定软件。为了改善用户体验、修复漏洞、保障安全性等考虑，天天有网球有权对软件进行更新，您应该将相关软件更新至最新版本，否则天天有网球将不保证您能正常使用相关软件。\n如果您从未经天天有网球授权的第三方获取软件或与该软件名称相同的安装程序，天天有网球无法保证该软件能够正常使用，由此造成的相关损失，天天有网球不予负责。\n\n【软件使用禁止性规定】除非天天有网球书面许可，您在使用天天有网球的软件时不得从事下列任一行为：\n（1）删除、编辑或遮挡软件及其副本上关于著作权、商标或其他权利标识或标记的信息；\n（2）复制、发布、出售或出租软件或其任何部分；\n（3）对软件进行反向工程、反向汇编、反向编译，或者以其他方式尝试挖掘、提取软件的源代码；\n（4）其他对软件、软件所产生的数据所进行的任何增加、删减、变动的任何行为，包含制作、利用、授权各种第三方外挂、插件、系统进行上述行为。\n\n六、协议的终止\n【协议终止情形】本服务协议于以下任一情形下终止：\n（1）天天有网球有权依据本服务协议约定，收回、注销用户账号，此情形下，本服务协议于账号收回、注销之日终止；\n（2）在满足天天有网球平台公示的账号注销条件时，您通过网站自助服务或天天有网球的客服注销天天有网球的用户账号，本服务协议于账号注销之日终止。您理解并同意，您已认真阅读、认可《天天有网球隐私政策》及其附件一《用户注销协议》，并已了解、同意相关用户注销流程及注销后的权利义务安排；\n（3）天天有网球有权根据自身商业安排经过合理的提前通知终止全部天天有网球平台服务，本服务协议于天天有网球平台全部服务依法定程序及方式终止之日终止。\n本服务协议终止后，天天有网球将无法继续向您提供任何服务或履行任何其他义务，包括但不限于为您保留或向您披露其原天天有网球账号中的任何信息，向您或第三方、转发任何未曾阅读或发送过的信息等。\n本服务协议的终止不影响第五条知识产权条款以及其他根据其内容应继续有效的条款的有效性，也不影响本服务协议终止前各方的相关权利和义务，包括但不 限于守约方依据本服务协议向违约方追究相应的违约责任。\n\n七、通知与送达\n您知悉并认可，天天有网球可视情况通过下列任意一种或几种方式向您通知重要信息：\n（1）向您注册时所提交的电子邮箱地址发送电子信息；\n（2）向您注册时所提交的手机号码发送电子信息；\n（3）向您提供的实际地址进行寄送纸质载体信息；\n（4）在网站或客户端显著位置刊登电子信息；\n（5）向天天有网球网站或相应客户端的账户的站内信或其他即时通信客户端发送电子信息。\n上述电子信息在发送成功或刊登完成后即视为送达。相关纸质载体的发送以相关邮寄凭证上的邮寄日期后的第五个自然日视为送达。\n上述送达方式同样可适用于相关仲裁或司法程序（含起诉、审理、执行等各阶段）。\n您应当保证所提供的联系方式是准确、有效的，并进行适时更新，如因提供的联系方式不准确或怠于更新等不可归责于天天有网球的原因，导致相关通知、文件、文书无法送达或及时送达，您将自行承担由此可能产生的法律后果。\n\n八、不可抗力或其他免责事由\n【不可抗力】您理解并同意，在使用本服务的过程中，可能会遇到不可抗力等风险因素，使本服务协议下的服务发生中断或终止。不可抗力是指不能预见、不能克服并不能避免且对一方或双方造成重大影响的客观事件，包括但不限于信息网络设备维护、信息网络连接故障、电脑、通讯或其他系统的故障、电力故障、罢工、劳动争议、暴乱、起义、骚乱、生产力或生产资料不足、火灾、洪水、风暴、爆炸、战争、政府行为、法律法规变动、司法行政机关的命令、其他不可抗力或第三方的不作为而造成的不能服务或延迟服务等行为。出现上述情况时，天天有网球将努力在第一时间与相关部门配合，及时进行修复，但是由此给您造成的损失，天天有网球在法律允许的范围内免责。\n\n【其他免责事由】您理解并同意，在法律允许的范围内，天天有网球对以下事由所导致的服务中断或终止不承担责任：\n（1）受到计算机病毒、木马或其他恶意程序、黑客攻击的破坏；\n（2）用户或天天有网球的电脑软件、系统、硬件和通信线路出现故障；\n（3）用户操作不当；\n（4）用户通过非天天有网球授权的方式使用本服务；\n（5）其他天天有网球无法控制或合理预见的情形。\n\n【信息真实性】天天有网球提示您，在使用本服务的过程中，您可能会遇到网络信息或其他用户行为带来的风险，该等风险包含他人匿名或冒名的含有威胁、诽谤、令人反感、非法、误导、欺骗等任何信息或行为所造成任何心理、生理上的伤害或经济损失。请您仔细甄别，并在遇到上述相关不法行为时及时向天天有网球或有关机关举报或投诉。天天有网球将对相关内容开展日常检查并在收到举报或投诉时进行相应处理，但请您注意，天天有网球不对非天天有网球所发出或刊登的任何信息的真实性、适用性、合法性承担责任，也不对因第三方侵权行为给您造成的损害负责。\n\n【责任限制】除非另有明确书面说明，在符合法律法规规定的情况下，天天有网球不对其网站和客户端上的信息、内容、材料、产品或服务做任何形式的明示或默示的声明或担保。\n\n九、管辖、法律适用与争议解决\n本服务协议的成立、生效、履行、解释与纠纷解决，适用中华人民共和国大陆地区法律法规，并且排除一切冲突法规定的适用。\n如因某项具体服务中的产品或服务问题导致您与天天有网球间出现纠纷，您同意，该等纠纷将由适用于该项具体服务的服务条款或规则中所规定的争议解决地的有管辖权人民法院受理。就本服务协议而言，如您因本服务协议文本与天天有网球产生争议纠纷，您同意交由本服务协议签订地有管辖权人民法院受理。本服务协议签订地为淮北市相山区。\n\n十、其他\n本服务协议各条款前所列关键词仅供帮助理解条款主旨及快速定位查询条款所用，不能代替条款的任何内容，亦不作为解释条款的依据，天天有网球建议您仔细阅读各条款的具体表述，以维护您的合法权益。\n如果本服务协议中任何一条被视为废止、无效或因任何理由不可执行，该条应视为可分的且并不影响任何其余条款的有效性和可执行性。\n如您对本服务协议有任何问题或建议，请在工作时间联系天天有网球客服部门（联系方式：天天有网球网：竞赛部18618143523 培训部15311800969、18614263523）'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_2);return __WXML_GLOBAL__.ops_cached.$gwx1_2
}
function gz$gwx1_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_3)return __WXML_GLOBAL__.ops_cached.$gwx1_3
__WXML_GLOBAL__.ops_cached.$gwx1_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'register data-v-cda5961e'])
Z([3,'content data-v-cda5961e'])
Z([3,'logo data-v-cda5961e'])
Z([3,'data-v-cda5961e'])
Z([3,'/static/icon/logo2.png'])
Z([3,'total data-v-cda5961e'])
Z(z[3])
Z([3,'账号找回 ·'])
Z(z[3])
Z([3,'/static/icon/logo4.png'])
Z([3,'login-form data-v-cda5961e'])
Z([3,'edit-form data-v-cda5961e'])
Z([3,'edit-form-item data-v-cda5961e'])
Z([3,'edit-form-item-lf data-v-cda5961e'])
Z(z[3])
Z([3,'证件类型'])
Z([3,'edit-form-item-rg data-v-cda5961e'])
Z([3,'display:flex;justify-content:space-between;padding:16rpx 10rpx;'])
Z(z[3])
Z([3,'width:100%;'])
Z([3,'__e'])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'cardTypeChange']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'selector'])
Z([[7],[3,'columns']])
Z([3,'name'])
Z([[7],[3,'carTypeIndex']])
Z([3,'picker data-v-cda5961e'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[6],[[7],[3,'columns']],[[7],[3,'carTypeIndex']]],[3,'name']]],[1,'']]])
Z(z[3])
Z([3,'icon iconfont-1 iconsubscript _i data-v-cda5961e'])
Z([3,''])
Z(z[12])
Z(z[13])
Z(z[3])
Z([3,'证件号码'])
Z(z[16])
Z(z[20])
Z(z[20])
Z(z[3])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'blur']],[[4],[[5],[[4],[[5],[[5],[1,'cardNumberFn']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'cardNumber']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'cardInfo']]]]]]]]]]])
Z([3,'input'])
Z([[6],[[7],[3,'cardInfo']],[3,'cardNumber']])
Z(z[3])
Z([[2,'!'],[[7],[3,'isError']]])
Z([3,'font-size:28rpx;color:red;'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[7],[3,'errorMessage']]],[1,'']]])
Z([3,'line button-line data-v-cda5961e'])
Z(z[20])
Z([3,'cu-btn bg-green1 lg block data-v-cda5961e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toFindNumber']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'findBtn']])
Z([a,[[6],[[7],[3,'i18n']],[3,'find']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_3);return __WXML_GLOBAL__.ops_cached.$gwx1_3
}
function gz$gwx1_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_4)return __WXML_GLOBAL__.ops_cached.$gwx1_4
__WXML_GLOBAL__.ops_cached.$gwx1_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrap'])
Z([3,'bigTitle'])
Z([3,'“天天有网球”培训+竞赛全民健身活动\n		加盟合作管理办法（试行）'])
Z([3,'“天天有网球”培训+竞赛全民健身活动是由国奥利贤（北京）体育文化发展有限公司和天天有网球俱乐部股份有限公司共同打造的，以推动“小众网球大众化、精英网球平民化”为宗旨，以“普及网球为本、社会效益为先”为理念，以“培训+竞赛”为业务模式，以“内容创新”为发展动力，以“天天赛、训”为显著标志的大众网球品牌，被专业媒体和业界评价为“体量大、专业性强、传播广、频率高、美誉度好”，被国家体育总局确定为“国家体育产业示范项目”。\n	在建立北京管理和研发总部的基础上，目前面向全国通过加盟合作等方式发展合作伙伴。'])
Z([3,'subTitle'])
Z(z[4])
Z([3,'一、加盟条件'])
Z([3,'1、致力于网球运动推广，了解并认同“天天有网球”的业务模式和发展理念。具有一定网球市场推广能力，愿意共同推动中国大众网球发展的有限责任公司、股份有限公司和其他企业法人；'])
Z([3,'_br'])
Z([3,'2、具有良好的商业信誉和健全的财务制度，承担民事责任能力，营业执照等相关证件/手续齐全；'])
Z(z[8])
Z([3,'3、具备开展“天天有网球”活动的网球场（馆）设施；'])
Z(z[8])
Z([3,'4、拥有组织网球培训或竞赛的专业技术和管理人员；'])
Z(z[8])
Z([3,'5、具有组织网球竞赛或培训的经历和较高的管理水平。'])
Z(z[8])
Z(z[4])
Z([3,'二、加盟程序'])
Z([3,'1、自愿成为 “天天有网球”系列活动合作方，愿意在品牌管理方所授权的业务范围内按照“天天有网球”的模式进行合法运营与推广，并向品牌管理方提交合作申请。'])
Z(z[8])
Z([3,'2、应提供的申请材料包括：'])
Z(z[8])
Z([3,'（1）有限责任公司、股份有限公司和其他企业法人的简介；'])
Z(z[8])
Z([3,'（2）拟开展“天天有网球”系列活动网球场馆的介绍和照片，包括一年以上使用权的证明；'])
Z(z[8])
Z([3,'（3）网球项目运营团队的介绍；'])
Z(z[8])
Z([3,'（4）近两年承办网球培训、赛事的情况，和未来一年开展相关业务的规划;'])
Z(z[8])
Z([3,'（5）营业执照和法定代表人身份证复印件，所有证件复印件加盖公章；'])
Z(z[8])
Z([3,'（6）其它必要的文件。'])
Z(z[8])
Z([3,'3、品牌管理方收到材料后，将安排现场核实和尽职调查，并形成评估报告提交总部。'])
Z(z[8])
Z([3,'4、总部审核通过后，与品牌管理方签订加盟合作协议，正式成为“天天有网球”加盟伙伴。'])
Z(z[8])
Z(z[8])
Z([3,'5、品牌管理方为加盟伙伴开设机构账号，通过线上方式辅导加盟伙伴掌握培训和比赛的基本运营方法。'])
Z(z[8])
Z(z[4])
Z([3,'三、加盟活动内容'])
Z([3,'1、“天天有网球”分级培训产品；'])
Z(z[8])
Z([3,'2、面向成人的“天天有网球“分级公开赛产品；'])
Z(z[8])
Z([3,'3、面向成人的“天天有网球“俱乐部公开赛产品；'])
Z(z[8])
Z([3,'4、面向青少年的系列赛事产品；'])
Z(z[8])
Z([3,'5、其它网球俱乐部会员产品及服务。'])
Z(z[8])
Z(z[4])
Z([3,'四、加盟伙伴分类和分级'])
Z([3,'1、分类'])
Z(z[8])
Z([3,'根据场地条件、运营团队和承办的加盟活动内容，加盟伙伴分为：培训类、赛事类和全品类加盟伙伴。\n	全品类加盟伙伴的培训或竞赛加盟收入占总加盟收入比例不低于20%。\n	2、分级'])
Z(z[8])
Z([3,'根据办赛数量、培训数量、经营绩效、对“天天有网球”产品及品牌的维护和拓展等多方面进行评估，加盟伙伴分为一星至五星五个级别。'])
Z(z[8])
Z([3,'mark _p'])
Z([3,'【一星加盟伙伴】'])
Z([3,'1）培训类或赛事类年加盟业务收入不低于12万元，或全品类年加盟业务收入不低于10万元；'])
Z(z[8])
Z([3,'2）赛事、培训活动名称和球场须按照合作协议约定的名称体现。'])
Z(z[8])
Z(z[62])
Z([3,'【二星加盟伙伴】'])
Z([3,'1）不少于4片标准网球场地；'])
Z(z[8])
Z([3,'2）培训类或赛事类年加盟业务收入不低于24万元，或全品类年加盟业务收入不低于20万元'])
Z(z[8])
Z([3,'3）赛事类或全品类加盟伙伴每年举办加盟赛事总量不低于50站，其中包含分级赛季赛、年赛；'])
Z(z[8])
Z([3,'4）培训类或全品类加盟伙伴每年培训学员不少于300人次；'])
Z(z[8])
Z([3,'5）赛事、培训活动名称和球场须按照合作协议约定的名称体现，维护“天天有网球”品牌权益和声誉。'])
Z(z[8])
Z(z[62])
Z([3,'【三星加盟伙伴】'])
Z([3,'1）不少于6片标准网球场地；'])
Z(z[8])
Z([3,'2）培训类或赛事类年加盟业务收入不低于36万元，或全品类年加盟业务收入不低于30万元；'])
Z(z[8])
Z([3,'3）赛事类或全品类加盟伙伴每年举办加盟赛事总量不低于100站，其中包含分级赛季赛、年赛，并组织俱乐部赛；'])
Z(z[8])
Z([3,'4）培训类或全品类加盟伙伴每年培训学员不少于500人次；\n	5）赛事、培训活动名称和球场须按照合作协议约定的名称体现，推广“天天有网球”产品和品牌；'])
Z(z[8])
Z([3,'6）具有市级影响力，能够作为市级示范单位。'])
Z(z[8])
Z(z[62])
Z([3,'【四星加盟伙伴】'])
Z([3,'1）不少于8片标准网球场地，其中不少于2片室内网球场地；'])
Z(z[8])
Z([3,'2）全品类加盟合作伙伴；'])
Z(z[8])
Z([3,'3）年加盟业务收入不低于40万元；'])
Z(z[8])
Z([3,'4）每年举办加盟赛事总量不低于200站，其中包含分级赛月赛、季赛、年赛，能够每月开展俱乐部赛；'])
Z(z[8])
Z([3,'5）赛事、培训活动名称和球场须按照合作协议约定的名称体现，主动维护“天天有网球”品牌权益，拓展“天天有网球”培训和赛事产品，推广“天天有网球”品牌；'])
Z(z[8])
Z([3,'6）具有省级影响力，能够作为省级示范单位。'])
Z(z[8])
Z([3,'_p'])
Z([3,'【五星加盟伙伴】'])
Z([3,'1）不少于8片标准网球场地，其中不少于4片室内网球场地；'])
Z(z[8])
Z(z[96])
Z(z[8])
Z([3,'3）年加盟业务收入不低于50万元；'])
Z(z[8])
Z([3,'4）每年举办加盟赛事总量不低于300站，能够规范开展全系列赛事活动；'])
Z(z[8])
Z([3,'5）每2年承办至少一站区域赛或其他同级别赛事；'])
Z(z[8])
Z([3,'6）赛事、培训活动名称和球场须按照合作协议约定的名称体现，积极主动维护“天天有网球”品牌权益，拓展“天天有网球”培训和赛事产品，推广“天天有网球”品牌；'])
Z(z[8])
Z([3,'7）具有大区级影响力，能够作为大区级示范单位。'])
Z(z[8])
Z([3,'3、品牌管理方为加盟伙伴按加盟分类和级别进行授牌。'])
Z(z[8])
Z([3,'4、高级别加盟伙伴可以优先承办城市年赛、区域赛，开发拓展新的赛事和培训产品。'])
Z(z[8])
Z(z[4])
Z([3,'五、区域管理与代理'])
Z([3,'1、加盟区域管理'])
Z(z[8])
Z([3,'“天天有网球”加盟合作实行区域管理制度，促进加盟体系合理布局、良性循环，避免同区域加盟伙伴过多造成恶性竞争。区域管理考虑城市人口规模、当地网球人口数量、网球场地总量和分布等因素。\n	除直辖市、省会城市、计划单列市和部分经济发达的大城市外，原则上区/县/县级市级区域授权1家加盟伙伴；直辖市、省会城市、计划单列市和部分经济发达的大城市在上述原则基础上考虑网球人口规模和分布进行授权。原则上已授权场馆半径5公里内不重复授权（不同品类授权除外）。\n	品牌管理方与省、市级网协或其它体育管理机构签署“天天有网球”战略合作协议或推广合作协议的地区，按合作协议约定执行。'])
Z(z[8])
Z([3,'2、区域代理'])
Z(z[8])
Z([3,'1）城市代理（地级市以上级别的城市范围）'])
Z(z[8])
Z([3,'在网球市场活跃、网球人口多的大城市可以采用多种合作形式设立城市代理。城市代理权优先与所在城市优秀的加盟伙伴合作。'])
Z(z[8])
Z([3,'城市代理除了拥有长期经营的场馆，并拥有稳定经营收入，还应具备突出的资源整合能力、项目运营能力、品牌推广能力等。'])
Z(z[8])
Z([3,'城市代理负责授权城市范围“天天有网球”品牌和产品的推广。'])
Z(z[8])
Z([3,'城市代理有授权城市范围“天天有网球”品牌的商务开发权。'])
Z(z[8])
Z([3,'城市代理可获得签约城市品牌管理方应获得加盟经营分成的50%。'])
Z(z[8])
Z([3,'2）省级代理'])
Z(z[8])
Z([3,'省级代理应该拥有长期经营的场馆、稳定的经营收入和资源整合能力、项目运营能力、品牌推广能力等，优先选择与四星或五星级别加盟伙伴合作。'])
Z(z[8])
Z([3,'省级代理负责省域范围“天天有网球”品牌和产品的推广。'])
Z(z[8])
Z([3,'省级代理有省域“天天有网球”品牌的商务开发权。'])
Z(z[8])
Z([3,'省级代理可获得签约区域品牌管理方应获得加盟经营分成的50%。'])
Z(z[8])
Z([3,'3、品牌管理方与区域代理应签署代理授权协议，约定双方权利、义务和代理授权内容。'])
Z(z[8])
Z([3,'品牌管理方应为区域代理的经营和拓展提供更多便利与有效支持，以帮助区域代理提升运营效率乃至收益，实现共赢；'])
Z(z[8])
Z([3,'区域代理在“天天有网球”培训和赛事产品运营之外，应寻求更广泛的、更深度的商务开发，以实现更高的总体收益和利润目标，同时实现所代理区域经营业绩的持续增长。'])
Z(z[8])
Z([3,'4、区域代理的选择和授权坚持“不排他原则”，代理商在所授权区域不能形成垄断经营。'])
Z(z[8])
Z(z[4])
Z([3,'六、授权与支持'])
Z([3,'1、品牌管理方与加盟伙伴首次签署加盟协议有效期为三年；加盟协议到期，如最近一次年度考核为【合格】以上，自动续签协议。'])
Z(z[8])
Z(z[8])
Z([3,'2、加盟授权内容'])
Z(z[8])
Z(z[8])
Z([3,'1）品牌管理方授权加盟伙伴使用“天天有网球”的名称及商标。'])
Z(z[8])
Z(z[8])
Z([3,'2）品牌管理方授权加盟伙伴使用“天天有网球”的版权。'])
Z(z[8])
Z(z[8])
Z([3,'3）品牌管理方授权加盟伙伴“天天有网球”微信小程序后台使用权。'])
Z(z[8])
Z(z[8])
Z([3,'4）品牌管理方授权加盟伙伴从事“天天有网球”业务运营及业务拓展权，具体包括培训和竞赛业务的运营，项目广告的商务洽谈、促成商务合作（但不具有签署协议等法律文件的权利）等。'])
Z(z[8])
Z(z[8])
Z([3,'3、分类分级授权'])
Z(z[8])
Z(z[8])
Z([3,'1）分级公开赛：授权所有加盟伙伴开展常规、月、季、年赛全体系，涵盖单打2.5-5.0，双打5.0-10.0共12个项目和级别的赛事。'])
Z(z[8])
Z(z[8])
Z([3,'其中月赛每月一次，季赛每三个月一次，年赛每年一次。'])
Z(z[8])
Z(z[8])
Z([3,'2）俱乐部公开赛：授权所有加盟伙伴开展月赛赛事，能相对固定频率举办月赛时则授予年度赛举办权。'])
Z(z[8])
Z(z[8])
Z([3,'3）分级培训：授权所有加盟伙伴开展各级别分级培训班；'])
Z(z[8])
Z(z[8])
Z([3,'4）其他赛事及培训业务，根据加盟伙伴或加盟代理的需要，与品牌管理方沟通后单独授权，并以补充协议约定。'])
Z(z[8])
Z(z[8])
Z([3,'5）高级别加盟伙伴可以优先承办城市年赛、区域赛，开发拓展新的赛事和培训产品。'])
Z(z[8])
Z(z[8])
Z([3,'4、连锁/联营俱乐部合作授权'])
Z(z[8])
Z(z[8])
Z([3,'对于在一个城市或多个城市有多个场馆的连锁/联营性质俱乐部，可以采取一次性授权的办法。一次性授权俱乐部的每一个场馆都应该在品牌管理方备案，涉及到区域交叉的，应经先加盟的合作方同意。'])
Z(z[8])
Z(z[8])
Z([3,'5、加盟伙伴的权利和义务'])
Z(z[8])
Z(z[8])
Z([3,'1）必须维护“天天有网球”的品牌、版权和声誉；'])
Z(z[8])
Z(z[8])
Z([3,'2）必须维护“天天有网球“的核心赛制（分级、让分、限时和同场同费等原则）；'])
Z(z[8])
Z(z[8])
Z([3,'3）加盟伙伴一名代表进入“天天有网球”理事会，享有理事权益，参加理事会活动；'])
Z(z[8])
Z(z[8])
Z([3,'4）当加盟伙伴在运营赛事的过程中遇到产品使用问题，品牌管理方须做到“事事有回应、解决见结果”。一般情况应在24小时内响应咨询，并给予解决方案；'])
Z(z[8])
Z(z[8])
Z([3,'5）品牌管理方通过“加盟手册+远程指导”的方式向加盟伙伴提供开赛所需的基础准备：①“天天有网球”核心赛制和理念的详细介绍；②培训和竞赛产品，以及“天天有网球”小程序和管理后台的使用培训；③“天天有网球”品牌的基础设计元素等；'])
Z(z[8])
Z(z[8])
Z([3,'6）若加盟伙伴出现合作产品无法落地的情况，双方须及时沟通、商讨调整策略，以达到更好的运营效果；'])
Z(z[8])
Z(z[8])
Z([3,'7）年度考核合格的加盟伙伴享有全国或区域性赛事参赛的优待，如减免参赛费用、减免食宿费，或外卡等，具体形式具体商定。'])
Z(z[8])
Z(z[8])
Z([3,'6、联合商务开发\n	1）品牌管理方有权对“天天有网球”品牌和产品进行统一的联合商务开发，并依据相关业务开展数量和约定对联合商务开发资金按比例进行分配。'])
Z(z[8])
Z(z[8])
Z([3,'2）品牌管理方为赛事投保统一的赛事公众责任险。（待定）'])
Z(z[8])
Z(z[8])
Z([3,'3）品牌管理方开发“天天有网球”自有IP的定制化奖品、纪念品，根据加盟伙伴的产品和需求，以优惠价格按需配送给合作方，加盟伙伴可以用于销售或作为活动的奖品、纪念品；在条件具备的情况下，品牌管理方可与合作品牌方推出联名产品。'])
Z(z[8])
Z(z[8])
Z([3,'4）品牌管理方对“天天有网球”培训+赛事全系列产品和所有加盟伙伴提供包括传统媒体和互联网媒体在内的媒体支持，加盟合作方可以根据需要沟通品牌管理方购买相应服务。'])
Z(z[8])
Z(z[8])
Z([3,'5）加盟伙伴之间，加盟伙伴和品牌管理方可以联合开发区域城市联赛，激活“天天有网球”的区域影响力，丰富加盟伙伴可运营产品，回馈积极参赛的球友，回报给优秀的加盟伙伴更多商务权益。'])
Z(z[8])
Z(z[8])
Z(z[4])
Z([3,'七、加盟费用和利益分配'])
Z([3,'1、 加盟费'])
Z(z[8])
Z([3,'加盟伙伴每年应缴纳加盟费，加盟费标准为：'])
Z(z[8])
Z([3,'每片室内球场1000元，室外球场500元；应缴纳加盟费超过5000元/年按照5000元收取。'])
Z(z[8])
Z([3,'加盟费按年缴纳，以保证金形式收取。'])
Z(z[8])
Z([3,'为支持和鼓励加盟伙伴发展，年度考核【合格】以上的加盟伙伴免收当年加盟费，加盟保证金结转次年使用。'])
Z(z[8])
Z([3,'2、 经营分成'])
Z(z[8])
Z([3,'加盟伙伴在加盟期内，根据品牌管理方的业务授权举办不同级别的比赛或培训，根据活动的类别、频次以竞赛服务费或培训服务费的方式，按照“天天有网球”竞赛产品营业额10%，培训产品营业额5%的比例向品牌管理方缴纳相应的费用。'])
Z(z[8])
Z([3,'3、商务合作分成'])
Z(z[8])
Z([3,'加盟伙伴的“天天有网球”业务商务合作和广告权须向甲方申请或报备，甲方同意后以加盟伙伴签订的广告合作协议为准，根据加盟伙伴发布的比赛、培训签位数，以竞赛服务费和培训服务费作为基数，以2倍数向品牌管理方缴纳微信小程序线上、现场活动背景板等广告宣传展示费。'])
Z(z[8])
Z([3,'4、增值服务'])
Z(z[8])
Z([3,'品牌管理方通过远程指导方式辅导加盟伙伴掌握赛事和培训运营的基本方法。若加盟伙伴在基础辅助之外，需要更多的线下培训、产品设计、运营规划或代运营，可以与品牌管理方另行约定并支付相应费用。'])
Z(z[8])
Z([3,'5、代理分成'])
Z(z[8])
Z([3,'设立区域代理的地区，按照区域代理合作协议约定分成。'])
Z(z[8])
Z([3,'6、其它成本分摊'])
Z(z[8])
Z([3,'品牌管理方按工作计划到加盟伙伴经营现场检查工作的费用由品牌管理方自行负担。'])
Z(z[8])
Z([3,'加盟伙伴参加理事会会议、活动的费用由加盟伙伴自行负担。'])
Z(z[8])
Z([3,'加盟伙伴参加总部年度运营工作会议的食宿和会议费用由品牌管理方负担，其它费用由加盟伙伴自行负担。'])
Z(z[8])
Z(z[4])
Z([3,'八、年度考核、奖惩与退出'])
Z(z[8])
Z([3,'1、年度考核'])
Z(z[8])
Z([3,'年度考核每个自然年度进行1次，在次年1月针对全年运营绩效进行考核。'])
Z(z[8])
Z([3,'年度考核时，加盟不足3个月的加盟伙伴不参加考核；加盟不足1年的加盟伙伴考核结果按加盟时间进行折算。'])
Z(z[8])
Z([3,'年度考核结果结果分为【优秀】、【合格】和【不合格】三档。'])
Z(z[8])
Z([3,'年度考核结果为【合格】、【优秀】的加盟伙伴自动续签协议，给予一定的奖品支持。'])
Z(z[8])
Z([3,'年度考核结果为【优秀】的加盟伙伴获得品牌管理方的荣誉奖励和物质奖励，并获得更多的品牌资源和产品开发权益。'])
Z(z[8])
Z([3,'年度考核结果为【不合格】的加盟伙伴按规定扣除相应的加盟保证金，并应制定整改计划进行整改；连续两年评为【不合格】的加盟伙伴取消加盟合作资格。'])
Z(z[8])
Z([3,'年度考核结果是加盟伙伴分类分级调整的依据。'])
Z(z[8])
Z([3,'3、惩罚和退出'])
Z(z[8])
Z([3,'1）连续两个周期考核结果为【不合格】的加盟伙伴，不再续签协议，取消加盟授权，关闭机构账号，停止举办新的“天天有网球“系列活动。'])
Z(z[8])
Z([3,'2）“天天有网球”培训+竞赛产品，受到国家版权保护，加盟伙伴应本着共赢的目标，在维护版权的前提下开展活动。对于损害“天天有网球”品牌、版权和声誉的加盟伙伴，应暂停活动、限期整改，其中情节严重的，应取消加盟资格并赔偿品牌管理方的无形资产损失。'])
Z(z[8])
Z([3,'3）对于因违反合作约定，而被收回授权的合作方，品牌管理方将在自有平台进行公示。'])
Z(z[8])
Z([3,'4）取消加盟授权和主动退出“天天有网球“的机构和场馆，应在30天内清理场馆、网站和公众号等各种载体内的“天天有网球”标志、标识和广告等宣传材料。'])
Z(z[8])
Z(z[4])
Z([3,'九、附则'])
Z([3,'1、国奥利贤（北京）体育文化发展有限公司和天天有网球俱乐部股份有限公司控股或参股的直营公司与直营场馆原则上按加盟的管理办法进行管理。'])
Z(z[8])
Z([3,'2、非营利法人和依法设立的非法人组织（包括各种社会组织、事业单位、合伙企业和个体工商户等其它合法组织）与品牌管理方合作推广“天天有网球”活动，参照本办法执行。'])
Z(z[8])
Z([3,'3、品牌管理方包括国奥利贤（北京）体育文化发展有限公司和天天有网球俱乐部股份有限公司，也包括“天天有网球”省市级代理，按照加盟代理协议履行部分品牌管理的权利与义务。'])
Z(z[8])
Z([3,'4、本办法由天天有网球俱乐部股份有限公司负责解释。'])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx1_4);return __WXML_GLOBAL__.ops_cached.$gwx1_4
}
function gz$gwx1_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_5)return __WXML_GLOBAL__.ops_cached.$gwx1_5
__WXML_GLOBAL__.ops_cached.$gwx1_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-bf41759e'])
Z([3,'title-line data-v-bf41759e'])
Z([3,'title data-v-bf41759e'])
Z([a,[[6],[[7],[3,'i18n']],[3,'title']]])
Z([3,'message-view data-v-bf41759e'])
Z([3,'message-block data-v-bf41759e'])
Z(z[2])
Z([a,[[6],[[7],[3,'i18n']],[3,'title0']]])
Z(z[2])
Z([a,[[6],[[7],[3,'i18n']],[3,'title10']]])
Z([3,'content data-v-bf41759e'])
Z([a,[[6],[[7],[3,'i18n']],[3,'content1001']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content1002']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content1003']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content1004']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content1005']]])
Z(z[2])
Z([a,[[6],[[7],[3,'i18n']],[3,'title15']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content1501']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content1502']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content1503']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content1504']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content1505']]])
Z(z[2])
Z([a,[[6],[[7],[3,'i18n']],[3,'title20']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content2001']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content2002']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content2003']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content2004']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content2005']]])
Z(z[2])
Z([a,[[6],[[7],[3,'i18n']],[3,'title25']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content2501']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content2502']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content2503']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content2504']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content2505']]])
Z(z[2])
Z([a,[[6],[[7],[3,'i18n']],[3,'title30']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content3001']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content3002']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content3003']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content3004']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content3005']]])
Z(z[2])
Z([a,[[6],[[7],[3,'i18n']],[3,'title35']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content3501']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content3502']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content3503']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content3504']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content3505']]])
Z(z[2])
Z([a,[[6],[[7],[3,'i18n']],[3,'title40']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content4001']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content4002']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content4003']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content4004']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content4005']]])
Z(z[2])
Z([a,[[6],[[7],[3,'i18n']],[3,'title45']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content4501']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content4502']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content4503']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content4504']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content4505']]])
Z(z[2])
Z([a,[[6],[[7],[3,'i18n']],[3,'title50']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content5001']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content5002']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content5003']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content5004']]])
Z(z[10])
Z([a,[[6],[[7],[3,'i18n']],[3,'content5005']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_5);return __WXML_GLOBAL__.ops_cached.$gwx1_5
}
function gz$gwx1_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_6)return __WXML_GLOBAL__.ops_cached.$gwx1_6
__WXML_GLOBAL__.ops_cached.$gwx1_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'logo'])
Z([3,'/static/icon/logo.png'])
Z([3,'total'])
Z([3,'请绑定手机号'])
Z([3,'login-form'])
Z([3,'line flex margin-bottom'])
Z([3,'flex-sub'])
Z([3,'__e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'phone']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'form']]]]]]]]]]])
Z([3,'请输入手机号'])
Z([3,'text'])
Z([[6],[[7],[3,'form']],[3,'phone']])
Z(z[7])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'cu-btn']],[1,'lg']],[1,'block']],[1,'round-none']],[[2,'?:'],[[2,'>'],[[7],[3,'time']],[1,0]],[1,'bg-gray'],[1,'bg-black']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'sendCode']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'>'],[[7],[3,'time']],[1,0]])
Z([a,[[2,'+'],[1,''],[[2,'?:'],[[2,'>'],[[7],[3,'time']],[1,0]],[[2,'+'],[[2,'+'],[1,'已发送('],[[7],[3,'time']]],[1,'s)']],[1,'发送验证码']]]])
Z([3,'line margin-bottom'])
Z(z[7])
Z([[4],[[5],[[4],[[5],[[5],[1,'input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'msgcode']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'form']]]]]]]]]]])
Z([3,'请输入短信验证码'])
Z(z[10])
Z([[6],[[7],[3,'form']],[3,'msgcode']])
Z([3,'line error-info'])
Z([a,[[7],[3,'errorInfo']]])
Z([3,'line button-line'])
Z(z[7])
Z([3,'cu-btn bg-black lg block'])
Z([[4],[[5],[[4],[[5],[[5],[1,'getuserinfo']],[[4],[[5],[[4],[[5],[[5],[1,'showLogin']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'zh_CN'])
Z([3,'getUserInfo'])
Z([3,'true'])
Z([3,'确 定'])
Z([3,'text-center margin-top'])
Z([3,'tip'])
Z([3,'还不是会员?'])
Z(z[7])
Z([3,'link'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'handleToRegister']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'立即注册'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_6);return __WXML_GLOBAL__.ops_cached.$gwx1_6
}
function gz$gwx1_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_7)return __WXML_GLOBAL__.ops_cached.$gwx1_7
__WXML_GLOBAL__.ops_cached.$gwx1_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'body-view data-v-4b799ede'])
Z([3,'news-body data-v-4b799ede'])
Z([3,'title data-v-4b799ede'])
Z([a,[[6],[[7],[3,'news']],[3,'title']]])
Z([3,'desc-info data-v-4b799ede'])
Z([3,'time data-v-4b799ede'])
Z([3,'icon iconfont-1 _i data-v-4b799ede'])
Z([3,''])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[6],[[7],[3,'news']],[3,'createTime']],[[6],[[7],[3,'$root']],[3,'g0']],[1,'']]],[1,'']]])
Z([3,'info-right data-v-4b799ede'])
Z([3,'cuIcon cuIcon-attentionfill data-v-4b799ede'])
Z([3,'data-v-4b799ede'])
Z([a,[[2,'||'],[[6],[[7],[3,'news']],[3,'viewCount']],[1,0]]])
Z([3,'news-content data-v-4b799ede'])
Z([3,'__e'])
Z([3,'richImg data-v-4b799ede'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'richClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[6],[[7],[3,'news']],[3,'content']])
Z([3,'news-footer data-v-4b799ede'])
Z(z[14])
Z([3,'cu-btn Fabulous data-v-4b799ede'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toUp']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[4],[[5],[[5],[1,'data-v-4b799ede']],[[2,'+'],[1,'cuIcon cuIcon-appreciatefill '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'news']],[3,'isUp']],[1,1]],[1,'fills'],[1,'']]]]])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[6],[[7],[3,'news']],[3,'upCount']],[[6],[[7],[3,'news']],[3,'upCount']],[1,0]]],[1,'']]])
Z(z[14])
Z([3,'cu-btn data-v-4b799ede'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toFollow']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[4],[[5],[[5],[1,'data-v-4b799ede']],[[2,'+'],[1,'iconfont iconaixin-xuanzhong '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'news']],[3,'follow']],[1,0]],[1,''],[1,'weixuanzhong']]]]])
Z([3,'ture'])
Z([3,'__l'])
Z([3,'data-v-4b799ede vue-ref'])
Z([3,'popup'])
Z([3,'center'])
Z([3,'6e236295-1'])
Z([[4],[[5],[1,'default']]])
Z([3,'cont data-v-4b799ede'])
Z([3,'topB data-v-4b799ede'])
Z([3,'top data-v-4b799ede'])
Z([3,'backdrop data-v-4b799ede'])
Z(z[11])
Z([3,'../../static/icon/news/guanzhu.png'])
Z(z[11])
Z([a,[[6],[[7],[3,'i18n']],[3,'Concerned']]])
Z([3,'bottom data-v-4b799ede'])
Z(z[14])
Z(z[11])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'close']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'../../static/icon/train/quxiao.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_7);return __WXML_GLOBAL__.ops_cached.$gwx1_7
}
function gz$gwx1_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_8)return __WXML_GLOBAL__.ops_cached.$gwx1_8
__WXML_GLOBAL__.ops_cached.$gwx1_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'register data-v-8989d19e'])
Z([3,'content data-v-8989d19e'])
Z([3,'logo data-v-8989d19e'])
Z([3,'data-v-8989d19e'])
Z([3,'/static/icon/logo2.png'])
Z([3,'total data-v-8989d19e'])
Z(z[3])
Z([a,[[2,'+'],[[6],[[7],[3,'i18n']],[3,'reg']],[1,' ·']]])
Z(z[3])
Z([3,'/static/icon/logo4.png'])
Z([3,'login-form data-v-8989d19e'])
Z([3,'title data-v-8989d19e'])
Z([a,[[6],[[7],[3,'i18n']],[3,'phoneNumber']]])
Z([3,'line flex margin-bottom data-v-8989d19e'])
Z([3,'flex-sub data-v-8989d19e'])
Z([3,'__e'])
Z(z[15])
Z(z[3])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'changeMobile']],[[4],[[5],[1,'$event']]]]]]]]]],[[4],[[5],[[5],[1,'input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'phone']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'form']]]]]]]]]]])
Z([[6],[[7],[3,'i18n']],[3,'enterMobile']])
Z([3,'text'])
Z([[6],[[7],[3,'form']],[3,'phone']])
Z([[7],[3,'distinct']])
Z(z[15])
Z([3,'icon iconfont-1 clearphone _i data-v-8989d19e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'clearphone']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,''])
Z(z[15])
Z([[4],[[5],[[5],[[5],[1,'sendBtn']],[1,'data-v-8989d19e']],[[2,'?:'],[[2,'>'],[[7],[3,'time']],[1,0]],[1,'bg-gray'],[1,'bg-black']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'sendCode']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'>'],[[7],[3,'time']],[1,0]])
Z([a,[[2,'?:'],[[2,'>'],[[7],[3,'time']],[1,0]],[[2,'+'],[[6],[[7],[3,'i18n']],[3,'sent']],[[7],[3,'time']]],[[6],[[7],[3,'i18n']],[3,'sendMsg']]]])
Z(z[11])
Z([a,[[6],[[7],[3,'i18n']],[3,'VerificationCode']]])
Z(z[13])
Z(z[15])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'input']],[[4],[[5],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'msgcode']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'form']]]]]],[[4],[[5],[[5],[1,'checkCode']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[6],[[7],[3,'i18n']],[3,'enterMsgCode']])
Z(z[20])
Z([[6],[[7],[3,'form']],[3,'msgcode']])
Z([3,'line error-info data-v-8989d19e'])
Z(z[3])
Z([a,[[7],[3,'errorInfo']]])
Z([3,'line button-line data-v-8989d19e'])
Z(z[15])
Z([3,'cu-btn bg-green1 lg block data-v-8989d19e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toRegister']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'regBtn']])
Z([a,[[6],[[7],[3,'i18n']],[3,'reg']]])
Z(z[15])
Z(z[46])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'toFind']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'isFind']])
Z([a,[[6],[[7],[3,'i18n']],[3,'find']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_8);return __WXML_GLOBAL__.ops_cached.$gwx1_8
}
function gz$gwx1_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_9)return __WXML_GLOBAL__.ops_cached.$gwx1_9
__WXML_GLOBAL__.ops_cached.$gwx1_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-51cdd22f'])
Z([3,'title-line data-v-51cdd22f'])
Z([3,'title data-v-51cdd22f'])
Z([a,[[6],[[6],[[7],[3,'$root']],[3,'m0']],[3,'sixthClause']]])
Z([3,'message-view data-v-51cdd22f'])
Z([3,'message-block data-v-51cdd22f'])
Z(z[0])
Z([[6],[[6],[[7],[3,'$root']],[3,'m1']],[3,'sixthContent1']])
Z(z[0])
Z([[6],[[6],[[7],[3,'$root']],[3,'m2']],[3,'sixthContent2']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_9);return __WXML_GLOBAL__.ops_cached.$gwx1_9
}
function gz$gwx1_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_10)return __WXML_GLOBAL__.ops_cached.$gwx1_10
__WXML_GLOBAL__.ops_cached.$gwx1_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'logo'])
Z([3,'/static/icon/logo.png'])
Z([3,'total'])
Z([a,[[6],[[6],[[7],[3,'$root']],[3,'m0']],[3,'realName']]])
Z([3,'login-form'])
Z([3,'line flex margin-bottom'])
Z([3,'flex-sub'])
Z([3,'__e'])
Z([[4],[[5],[[4],[[5],[[5],[1,'input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'name']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'form']]]]]]]]]]])
Z([[6],[[6],[[7],[3,'$root']],[3,'m1']],[3,'enterRealName']])
Z([3,'text'])
Z([[6],[[7],[3,'form']],[3,'name']])
Z([3,'line margin-bottom'])
Z(z[7])
Z([[4],[[5],[[4],[[5],[[5],[1,'input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'idCard']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'form']]]]]]]]]]])
Z([[6],[[6],[[7],[3,'$root']],[3,'m2']],[3,'enterIdCard']])
Z(z[10])
Z([[6],[[7],[3,'form']],[3,'idCard']])
Z([3,'line error-info'])
Z([a,[[7],[3,'errorInfo']]])
Z([3,'line button-line'])
Z([3,'check-block'])
Z(z[7])
Z([[4],[[5],[[4],[[5],[[5],[1,'change']],[[4],[[5],[[4],[[5],[[5],[1,'handleChangeAgree']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[2,'?:'],[[7],[3,'agree']],[1,true],[1,false]])
Z([[4],[[5],[[5],[[5],[[5],[1,'checkbox']],[1,'round']],[1,'black']],[[2,'?:'],[[7],[3,'agree']],[1,'checked'],[1,'']]]])
Z([3,'true'])
Z([3,'我已经阅读并同意，'])
Z(z[7])
Z([3,'link'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'showNotice']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'实名认证须知'])
Z(z[7])
Z([3,'cu-btn bg-black lg block'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'submitIdCard']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[7],[3,'enrollBtn']])
Z([a,[[6],[[6],[[7],[3,'$root']],[3,'m3']],[3,'submit']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_10);return __WXML_GLOBAL__.ops_cached.$gwx1_10
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pagesCommon/chooseCity/chooseCity.wxml','./pagesCommon/competitionNotice/competitionNotice.wxml','./pagesCommon/find/find.wxml','./pagesCommon/joinMethods/joinMethods.wxml','./pagesCommon/levelJudge/levelJudge.wxml','./pagesCommon/login/login.wxml','./pagesCommon/newsDetail/newsDetail.wxml','./pagesCommon/register/register.wxml','./pagesCommon/sixthNotice/sixthNotice.wxml','./pagesCommon/verifyIdCard/verifyIdCard.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_1()
var oB=_mz(z,'grid-page',['bind:__l',0,'vueId',1,'vueSlots',1],[],e,s,gg)
var xC=_mz(z,'view',['class',3,'slot',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',5,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',6,e,s,gg)
var cF=_oz(z,7,e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_n('view')
_rz(z,hG,'class',8,e,s,gg)
var oH=_oz(z,9,e,s,gg)
_(hG,oH)
_(oD,hG)
_(xC,oD)
var cI=_n('view')
_rz(z,cI,'class',10,e,s,gg)
var oJ=_mz(z,'input',['bindinput',11,'data-event-opts',1,'placeholder',2,'type',3,'value',4],[],e,s,gg)
_(cI,oJ)
_(xC,cI)
var lK=_n('view')
_rz(z,lK,'class',16,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',17,e,s,gg)
var tM=_oz(z,18,e,s,gg)
_(aL,tM)
_(lK,aL)
var eN=_n('view')
_rz(z,eN,'class',19,e,s,gg)
var bO=_v()
_(eN,bO)
var oP=function(oR,xQ,fS,gg){
var hU=_n('view')
var oV=_mz(z,'button',['bindtap',24,'class',1,'data-event-opts',2],[],oR,xQ,gg)
var cW=_oz(z,27,oR,xQ,gg)
_(oV,cW)
_(hU,oV)
_(fS,hU)
return fS
}
bO.wxXCkey=2
_2z(z,22,oP,e,s,gg,bO,'item','index','index')
_(lK,eN)
_(xC,lK)
var oX=_n('view')
_rz(z,oX,'class',28,e,s,gg)
var lY=_n('view')
_rz(z,lY,'class',29,e,s,gg)
var aZ=_oz(z,30,e,s,gg)
_(lY,aZ)
_(oX,lY)
_(xC,oX)
_(oB,xC)
var t1=_n('view')
_rz(z,t1,'class',31,e,s,gg)
var e2=_mz(z,'uni-indexed-list',['bind:__l',32,'bind:click',1,'data-event-opts',2,'options',3,'showSelect',4,'topHeight',5,'vueId',6],[],e,s,gg)
_(t1,e2)
_(oB,t1)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx1_2()
var o4=_n('view')
_rz(z,o4,'class',0,e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',1,e,s,gg)
_(o4,x5)
var o6=_n('view')
_rz(z,o6,'class',2,e,s,gg)
var f7=_n('view')
_rz(z,f7,'class',3,e,s,gg)
var c8=_n('view')
_rz(z,c8,'class',4,e,s,gg)
var h9=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var o0=_oz(z,7,e,s,gg)
_(h9,o0)
_(c8,h9)
var cAB=_oz(z,8,e,s,gg)
_(c8,cAB)
_(f7,c8)
var oBB=_n('view')
_rz(z,oBB,'class',9,e,s,gg)
var lCB=_oz(z,10,e,s,gg)
_(oBB,lCB)
var aDB=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var tEB=_oz(z,13,e,s,gg)
_(aDB,tEB)
_(oBB,aDB)
var eFB=_oz(z,14,e,s,gg)
_(oBB,eFB)
_(f7,oBB)
_(o6,f7)
_(o4,o6)
_(r,o4)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx1_3()
var oHB=_n('view')
_rz(z,oHB,'class',0,e,s,gg)
var xIB=_n('view')
_rz(z,xIB,'class',1,e,s,gg)
var oJB=_n('view')
_rz(z,oJB,'class',2,e,s,gg)
var fKB=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(oJB,fKB)
_(xIB,oJB)
var cLB=_n('view')
_rz(z,cLB,'class',5,e,s,gg)
var hMB=_n('text')
_rz(z,hMB,'class',6,e,s,gg)
var oNB=_oz(z,7,e,s,gg)
_(hMB,oNB)
_(cLB,hMB)
var cOB=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(cLB,cOB)
_(xIB,cLB)
var oPB=_n('view')
_rz(z,oPB,'class',10,e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',11,e,s,gg)
var aRB=_n('view')
_rz(z,aRB,'class',12,e,s,gg)
var tSB=_n('view')
_rz(z,tSB,'class',13,e,s,gg)
var eTB=_n('text')
_rz(z,eTB,'class',14,e,s,gg)
var bUB=_oz(z,15,e,s,gg)
_(eTB,bUB)
_(tSB,eTB)
_(aRB,tSB)
var oVB=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var xWB=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var oXB=_mz(z,'picker',['bindchange',20,'class',1,'data-event-opts',2,'mode',3,'range',4,'rangeKey',5,'value',6],[],e,s,gg)
var fYB=_n('view')
_rz(z,fYB,'class',27,e,s,gg)
var cZB=_oz(z,28,e,s,gg)
_(fYB,cZB)
_(oXB,fYB)
_(xWB,oXB)
_(oVB,xWB)
var h1B=_n('view')
_rz(z,h1B,'class',29,e,s,gg)
var o2B=_n('view')
_rz(z,o2B,'class',30,e,s,gg)
var c3B=_oz(z,31,e,s,gg)
_(o2B,c3B)
_(h1B,o2B)
_(oVB,h1B)
_(aRB,oVB)
_(lQB,aRB)
var o4B=_n('view')
_rz(z,o4B,'class',32,e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',33,e,s,gg)
var a6B=_n('text')
_rz(z,a6B,'class',34,e,s,gg)
var t7B=_oz(z,35,e,s,gg)
_(a6B,t7B)
_(l5B,a6B)
_(o4B,l5B)
var e8B=_n('view')
_rz(z,e8B,'class',36,e,s,gg)
var b9B=_mz(z,'input',['bindblur',37,'bindinput',1,'class',2,'data-event-opts',3,'name',4,'value',5],[],e,s,gg)
_(e8B,b9B)
_(o4B,e8B)
_(lQB,o4B)
_(oPB,lQB)
var o0B=_mz(z,'view',['class',43,'hidden',1,'style',2],[],e,s,gg)
var xAC=_oz(z,46,e,s,gg)
_(o0B,xAC)
_(oPB,o0B)
_(xIB,oPB)
_(oHB,xIB)
var oBC=_n('view')
_rz(z,oBC,'class',47,e,s,gg)
var fCC=_mz(z,'button',['bindtap',48,'class',1,'data-event-opts',2,'disabled',3],[],e,s,gg)
var cDC=_oz(z,52,e,s,gg)
_(fCC,cDC)
_(oBC,fCC)
_(oHB,oBC)
_(r,oHB)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx1_4()
var oFC=_n('view')
_rz(z,oFC,'class',0,e,s,gg)
var cGC=_n('view')
_rz(z,cGC,'class',1,e,s,gg)
var oHC=_oz(z,2,e,s,gg)
_(cGC,oHC)
_(oFC,cGC)
var lIC=_oz(z,3,e,s,gg)
_(oFC,lIC)
var aJC=_n('view')
_rz(z,aJC,'class',4,e,s,gg)
_(oFC,aJC)
var tKC=_n('view')
_rz(z,tKC,'class',5,e,s,gg)
var eLC=_oz(z,6,e,s,gg)
_(tKC,eLC)
_(oFC,tKC)
var bMC=_oz(z,7,e,s,gg)
_(oFC,bMC)
var oNC=_n('view')
_rz(z,oNC,'class',8,e,s,gg)
_(oFC,oNC)
var xOC=_oz(z,9,e,s,gg)
_(oFC,xOC)
var oPC=_n('view')
_rz(z,oPC,'class',10,e,s,gg)
_(oFC,oPC)
var fQC=_oz(z,11,e,s,gg)
_(oFC,fQC)
var cRC=_n('view')
_rz(z,cRC,'class',12,e,s,gg)
_(oFC,cRC)
var hSC=_oz(z,13,e,s,gg)
_(oFC,hSC)
var oTC=_n('view')
_rz(z,oTC,'class',14,e,s,gg)
_(oFC,oTC)
var cUC=_oz(z,15,e,s,gg)
_(oFC,cUC)
var oVC=_n('view')
_rz(z,oVC,'class',16,e,s,gg)
_(oFC,oVC)
var lWC=_n('view')
_rz(z,lWC,'class',17,e,s,gg)
var aXC=_oz(z,18,e,s,gg)
_(lWC,aXC)
_(oFC,lWC)
var tYC=_oz(z,19,e,s,gg)
_(oFC,tYC)
var eZC=_n('view')
_rz(z,eZC,'class',20,e,s,gg)
_(oFC,eZC)
var b1C=_oz(z,21,e,s,gg)
_(oFC,b1C)
var o2C=_n('view')
_rz(z,o2C,'class',22,e,s,gg)
_(oFC,o2C)
var x3C=_oz(z,23,e,s,gg)
_(oFC,x3C)
var o4C=_n('view')
_rz(z,o4C,'class',24,e,s,gg)
_(oFC,o4C)
var f5C=_oz(z,25,e,s,gg)
_(oFC,f5C)
var c6C=_n('view')
_rz(z,c6C,'class',26,e,s,gg)
_(oFC,c6C)
var h7C=_oz(z,27,e,s,gg)
_(oFC,h7C)
var o8C=_n('view')
_rz(z,o8C,'class',28,e,s,gg)
_(oFC,o8C)
var c9C=_oz(z,29,e,s,gg)
_(oFC,c9C)
var o0C=_n('view')
_rz(z,o0C,'class',30,e,s,gg)
_(oFC,o0C)
var lAD=_oz(z,31,e,s,gg)
_(oFC,lAD)
var aBD=_n('view')
_rz(z,aBD,'class',32,e,s,gg)
_(oFC,aBD)
var tCD=_oz(z,33,e,s,gg)
_(oFC,tCD)
var eDD=_n('view')
_rz(z,eDD,'class',34,e,s,gg)
_(oFC,eDD)
var bED=_oz(z,35,e,s,gg)
_(oFC,bED)
var oFD=_n('view')
_rz(z,oFD,'class',36,e,s,gg)
_(oFC,oFD)
var xGD=_oz(z,37,e,s,gg)
_(oFC,xGD)
var oHD=_n('view')
_rz(z,oHD,'class',38,e,s,gg)
_(oFC,oHD)
var fID=_n('view')
_rz(z,fID,'class',39,e,s,gg)
_(oFC,fID)
var cJD=_oz(z,40,e,s,gg)
_(oFC,cJD)
var hKD=_n('view')
_rz(z,hKD,'class',41,e,s,gg)
_(oFC,hKD)
var oLD=_n('view')
_rz(z,oLD,'class',42,e,s,gg)
var cMD=_oz(z,43,e,s,gg)
_(oLD,cMD)
_(oFC,oLD)
var oND=_oz(z,44,e,s,gg)
_(oFC,oND)
var lOD=_n('view')
_rz(z,lOD,'class',45,e,s,gg)
_(oFC,lOD)
var aPD=_oz(z,46,e,s,gg)
_(oFC,aPD)
var tQD=_n('view')
_rz(z,tQD,'class',47,e,s,gg)
_(oFC,tQD)
var eRD=_oz(z,48,e,s,gg)
_(oFC,eRD)
var bSD=_n('view')
_rz(z,bSD,'class',49,e,s,gg)
_(oFC,bSD)
var oTD=_oz(z,50,e,s,gg)
_(oFC,oTD)
var xUD=_n('view')
_rz(z,xUD,'class',51,e,s,gg)
_(oFC,xUD)
var oVD=_oz(z,52,e,s,gg)
_(oFC,oVD)
var fWD=_n('view')
_rz(z,fWD,'class',53,e,s,gg)
_(oFC,fWD)
var cXD=_n('view')
_rz(z,cXD,'class',54,e,s,gg)
var hYD=_oz(z,55,e,s,gg)
_(cXD,hYD)
_(oFC,cXD)
var oZD=_oz(z,56,e,s,gg)
_(oFC,oZD)
var c1D=_n('view')
_rz(z,c1D,'class',57,e,s,gg)
_(oFC,c1D)
var o2D=_oz(z,58,e,s,gg)
_(oFC,o2D)
var l3D=_n('view')
_rz(z,l3D,'class',59,e,s,gg)
_(oFC,l3D)
var a4D=_oz(z,60,e,s,gg)
_(oFC,a4D)
var t5D=_n('view')
_rz(z,t5D,'class',61,e,s,gg)
_(oFC,t5D)
var e6D=_n('view')
_rz(z,e6D,'class',62,e,s,gg)
var b7D=_oz(z,63,e,s,gg)
_(e6D,b7D)
_(oFC,e6D)
var o8D=_oz(z,64,e,s,gg)
_(oFC,o8D)
var x9D=_n('view')
_rz(z,x9D,'class',65,e,s,gg)
_(oFC,x9D)
var o0D=_oz(z,66,e,s,gg)
_(oFC,o0D)
var fAE=_n('view')
_rz(z,fAE,'class',67,e,s,gg)
_(oFC,fAE)
var cBE=_n('view')
_rz(z,cBE,'class',68,e,s,gg)
var hCE=_oz(z,69,e,s,gg)
_(cBE,hCE)
_(oFC,cBE)
var oDE=_oz(z,70,e,s,gg)
_(oFC,oDE)
var cEE=_n('view')
_rz(z,cEE,'class',71,e,s,gg)
_(oFC,cEE)
var oFE=_oz(z,72,e,s,gg)
_(oFC,oFE)
var lGE=_n('view')
_rz(z,lGE,'class',73,e,s,gg)
_(oFC,lGE)
var aHE=_oz(z,74,e,s,gg)
_(oFC,aHE)
var tIE=_n('view')
_rz(z,tIE,'class',75,e,s,gg)
_(oFC,tIE)
var eJE=_oz(z,76,e,s,gg)
_(oFC,eJE)
var bKE=_n('view')
_rz(z,bKE,'class',77,e,s,gg)
_(oFC,bKE)
var oLE=_oz(z,78,e,s,gg)
_(oFC,oLE)
var xME=_n('view')
_rz(z,xME,'class',79,e,s,gg)
_(oFC,xME)
var oNE=_n('view')
_rz(z,oNE,'class',80,e,s,gg)
var fOE=_oz(z,81,e,s,gg)
_(oNE,fOE)
_(oFC,oNE)
var cPE=_oz(z,82,e,s,gg)
_(oFC,cPE)
var hQE=_n('view')
_rz(z,hQE,'class',83,e,s,gg)
_(oFC,hQE)
var oRE=_oz(z,84,e,s,gg)
_(oFC,oRE)
var cSE=_n('view')
_rz(z,cSE,'class',85,e,s,gg)
_(oFC,cSE)
var oTE=_oz(z,86,e,s,gg)
_(oFC,oTE)
var lUE=_n('view')
_rz(z,lUE,'class',87,e,s,gg)
_(oFC,lUE)
var aVE=_oz(z,88,e,s,gg)
_(oFC,aVE)
var tWE=_n('view')
_rz(z,tWE,'class',89,e,s,gg)
_(oFC,tWE)
var eXE=_oz(z,90,e,s,gg)
_(oFC,eXE)
var bYE=_n('view')
_rz(z,bYE,'class',91,e,s,gg)
_(oFC,bYE)
var oZE=_n('view')
_rz(z,oZE,'class',92,e,s,gg)
var x1E=_oz(z,93,e,s,gg)
_(oZE,x1E)
_(oFC,oZE)
var o2E=_oz(z,94,e,s,gg)
_(oFC,o2E)
var f3E=_n('view')
_rz(z,f3E,'class',95,e,s,gg)
_(oFC,f3E)
var c4E=_oz(z,96,e,s,gg)
_(oFC,c4E)
var h5E=_n('view')
_rz(z,h5E,'class',97,e,s,gg)
_(oFC,h5E)
var o6E=_oz(z,98,e,s,gg)
_(oFC,o6E)
var c7E=_n('view')
_rz(z,c7E,'class',99,e,s,gg)
_(oFC,c7E)
var o8E=_oz(z,100,e,s,gg)
_(oFC,o8E)
var l9E=_n('view')
_rz(z,l9E,'class',101,e,s,gg)
_(oFC,l9E)
var a0E=_oz(z,102,e,s,gg)
_(oFC,a0E)
var tAF=_n('view')
_rz(z,tAF,'class',103,e,s,gg)
_(oFC,tAF)
var eBF=_oz(z,104,e,s,gg)
_(oFC,eBF)
var bCF=_n('view')
_rz(z,bCF,'class',105,e,s,gg)
_(oFC,bCF)
var oDF=_n('view')
_rz(z,oDF,'class',106,e,s,gg)
var xEF=_oz(z,107,e,s,gg)
_(oDF,xEF)
_(oFC,oDF)
var oFF=_oz(z,108,e,s,gg)
_(oFC,oFF)
var fGF=_n('view')
_rz(z,fGF,'class',109,e,s,gg)
_(oFC,fGF)
var cHF=_oz(z,110,e,s,gg)
_(oFC,cHF)
var hIF=_n('view')
_rz(z,hIF,'class',111,e,s,gg)
_(oFC,hIF)
var oJF=_oz(z,112,e,s,gg)
_(oFC,oJF)
var cKF=_n('view')
_rz(z,cKF,'class',113,e,s,gg)
_(oFC,cKF)
var oLF=_oz(z,114,e,s,gg)
_(oFC,oLF)
var lMF=_n('view')
_rz(z,lMF,'class',115,e,s,gg)
_(oFC,lMF)
var aNF=_oz(z,116,e,s,gg)
_(oFC,aNF)
var tOF=_n('view')
_rz(z,tOF,'class',117,e,s,gg)
_(oFC,tOF)
var ePF=_oz(z,118,e,s,gg)
_(oFC,ePF)
var bQF=_n('view')
_rz(z,bQF,'class',119,e,s,gg)
_(oFC,bQF)
var oRF=_oz(z,120,e,s,gg)
_(oFC,oRF)
var xSF=_n('view')
_rz(z,xSF,'class',121,e,s,gg)
_(oFC,xSF)
var oTF=_oz(z,122,e,s,gg)
_(oFC,oTF)
var fUF=_n('view')
_rz(z,fUF,'class',123,e,s,gg)
_(oFC,fUF)
var cVF=_oz(z,124,e,s,gg)
_(oFC,cVF)
var hWF=_n('view')
_rz(z,hWF,'class',125,e,s,gg)
_(oFC,hWF)
var oXF=_n('view')
_rz(z,oXF,'class',126,e,s,gg)
var cYF=_oz(z,127,e,s,gg)
_(oXF,cYF)
_(oFC,oXF)
var oZF=_oz(z,128,e,s,gg)
_(oFC,oZF)
var l1F=_n('view')
_rz(z,l1F,'class',129,e,s,gg)
_(oFC,l1F)
var a2F=_oz(z,130,e,s,gg)
_(oFC,a2F)
var t3F=_n('view')
_rz(z,t3F,'class',131,e,s,gg)
_(oFC,t3F)
var e4F=_oz(z,132,e,s,gg)
_(oFC,e4F)
var b5F=_n('view')
_rz(z,b5F,'class',133,e,s,gg)
_(oFC,b5F)
var o6F=_oz(z,134,e,s,gg)
_(oFC,o6F)
var x7F=_n('view')
_rz(z,x7F,'class',135,e,s,gg)
_(oFC,x7F)
var o8F=_oz(z,136,e,s,gg)
_(oFC,o8F)
var f9F=_n('view')
_rz(z,f9F,'class',137,e,s,gg)
_(oFC,f9F)
var c0F=_oz(z,138,e,s,gg)
_(oFC,c0F)
var hAG=_n('view')
_rz(z,hAG,'class',139,e,s,gg)
_(oFC,hAG)
var oBG=_oz(z,140,e,s,gg)
_(oFC,oBG)
var cCG=_n('view')
_rz(z,cCG,'class',141,e,s,gg)
_(oFC,cCG)
var oDG=_oz(z,142,e,s,gg)
_(oFC,oDG)
var lEG=_n('view')
_rz(z,lEG,'class',143,e,s,gg)
_(oFC,lEG)
var aFG=_oz(z,144,e,s,gg)
_(oFC,aFG)
var tGG=_n('view')
_rz(z,tGG,'class',145,e,s,gg)
_(oFC,tGG)
var eHG=_oz(z,146,e,s,gg)
_(oFC,eHG)
var bIG=_n('view')
_rz(z,bIG,'class',147,e,s,gg)
_(oFC,bIG)
var oJG=_oz(z,148,e,s,gg)
_(oFC,oJG)
var xKG=_n('view')
_rz(z,xKG,'class',149,e,s,gg)
_(oFC,xKG)
var oLG=_oz(z,150,e,s,gg)
_(oFC,oLG)
var fMG=_n('view')
_rz(z,fMG,'class',151,e,s,gg)
_(oFC,fMG)
var cNG=_oz(z,152,e,s,gg)
_(oFC,cNG)
var hOG=_n('view')
_rz(z,hOG,'class',153,e,s,gg)
_(oFC,hOG)
var oPG=_oz(z,154,e,s,gg)
_(oFC,oPG)
var cQG=_n('view')
_rz(z,cQG,'class',155,e,s,gg)
_(oFC,cQG)
var oRG=_oz(z,156,e,s,gg)
_(oFC,oRG)
var lSG=_n('view')
_rz(z,lSG,'class',157,e,s,gg)
_(oFC,lSG)
var aTG=_oz(z,158,e,s,gg)
_(oFC,aTG)
var tUG=_n('view')
_rz(z,tUG,'class',159,e,s,gg)
_(oFC,tUG)
var eVG=_oz(z,160,e,s,gg)
_(oFC,eVG)
var bWG=_n('view')
_rz(z,bWG,'class',161,e,s,gg)
_(oFC,bWG)
var oXG=_oz(z,162,e,s,gg)
_(oFC,oXG)
var xYG=_n('view')
_rz(z,xYG,'class',163,e,s,gg)
_(oFC,xYG)
var oZG=_n('view')
_rz(z,oZG,'class',164,e,s,gg)
var f1G=_oz(z,165,e,s,gg)
_(oZG,f1G)
_(oFC,oZG)
var c2G=_oz(z,166,e,s,gg)
_(oFC,c2G)
var h3G=_n('view')
_rz(z,h3G,'class',167,e,s,gg)
_(oFC,h3G)
var o4G=_n('view')
_rz(z,o4G,'class',168,e,s,gg)
_(oFC,o4G)
var c5G=_oz(z,169,e,s,gg)
_(oFC,c5G)
var o6G=_n('view')
_rz(z,o6G,'class',170,e,s,gg)
_(oFC,o6G)
var l7G=_n('view')
_rz(z,l7G,'class',171,e,s,gg)
_(oFC,l7G)
var a8G=_oz(z,172,e,s,gg)
_(oFC,a8G)
var t9G=_n('view')
_rz(z,t9G,'class',173,e,s,gg)
_(oFC,t9G)
var e0G=_n('view')
_rz(z,e0G,'class',174,e,s,gg)
_(oFC,e0G)
var bAH=_oz(z,175,e,s,gg)
_(oFC,bAH)
var oBH=_n('view')
_rz(z,oBH,'class',176,e,s,gg)
_(oFC,oBH)
var xCH=_n('view')
_rz(z,xCH,'class',177,e,s,gg)
_(oFC,xCH)
var oDH=_oz(z,178,e,s,gg)
_(oFC,oDH)
var fEH=_n('view')
_rz(z,fEH,'class',179,e,s,gg)
_(oFC,fEH)
var cFH=_n('view')
_rz(z,cFH,'class',180,e,s,gg)
_(oFC,cFH)
var hGH=_oz(z,181,e,s,gg)
_(oFC,hGH)
var oHH=_n('view')
_rz(z,oHH,'class',182,e,s,gg)
_(oFC,oHH)
var cIH=_n('view')
_rz(z,cIH,'class',183,e,s,gg)
_(oFC,cIH)
var oJH=_oz(z,184,e,s,gg)
_(oFC,oJH)
var lKH=_n('view')
_rz(z,lKH,'class',185,e,s,gg)
_(oFC,lKH)
var aLH=_n('view')
_rz(z,aLH,'class',186,e,s,gg)
_(oFC,aLH)
var tMH=_oz(z,187,e,s,gg)
_(oFC,tMH)
var eNH=_n('view')
_rz(z,eNH,'class',188,e,s,gg)
_(oFC,eNH)
var bOH=_n('view')
_rz(z,bOH,'class',189,e,s,gg)
_(oFC,bOH)
var oPH=_oz(z,190,e,s,gg)
_(oFC,oPH)
var xQH=_n('view')
_rz(z,xQH,'class',191,e,s,gg)
_(oFC,xQH)
var oRH=_n('view')
_rz(z,oRH,'class',192,e,s,gg)
_(oFC,oRH)
var fSH=_oz(z,193,e,s,gg)
_(oFC,fSH)
var cTH=_n('view')
_rz(z,cTH,'class',194,e,s,gg)
_(oFC,cTH)
var hUH=_n('view')
_rz(z,hUH,'class',195,e,s,gg)
_(oFC,hUH)
var oVH=_oz(z,196,e,s,gg)
_(oFC,oVH)
var cWH=_n('view')
_rz(z,cWH,'class',197,e,s,gg)
_(oFC,cWH)
var oXH=_n('view')
_rz(z,oXH,'class',198,e,s,gg)
_(oFC,oXH)
var lYH=_oz(z,199,e,s,gg)
_(oFC,lYH)
var aZH=_n('view')
_rz(z,aZH,'class',200,e,s,gg)
_(oFC,aZH)
var t1H=_n('view')
_rz(z,t1H,'class',201,e,s,gg)
_(oFC,t1H)
var e2H=_oz(z,202,e,s,gg)
_(oFC,e2H)
var b3H=_n('view')
_rz(z,b3H,'class',203,e,s,gg)
_(oFC,b3H)
var o4H=_n('view')
_rz(z,o4H,'class',204,e,s,gg)
_(oFC,o4H)
var x5H=_oz(z,205,e,s,gg)
_(oFC,x5H)
var o6H=_n('view')
_rz(z,o6H,'class',206,e,s,gg)
_(oFC,o6H)
var f7H=_n('view')
_rz(z,f7H,'class',207,e,s,gg)
_(oFC,f7H)
var c8H=_oz(z,208,e,s,gg)
_(oFC,c8H)
var h9H=_n('view')
_rz(z,h9H,'class',209,e,s,gg)
_(oFC,h9H)
var o0H=_n('view')
_rz(z,o0H,'class',210,e,s,gg)
_(oFC,o0H)
var cAI=_oz(z,211,e,s,gg)
_(oFC,cAI)
var oBI=_n('view')
_rz(z,oBI,'class',212,e,s,gg)
_(oFC,oBI)
var lCI=_n('view')
_rz(z,lCI,'class',213,e,s,gg)
_(oFC,lCI)
var aDI=_oz(z,214,e,s,gg)
_(oFC,aDI)
var tEI=_n('view')
_rz(z,tEI,'class',215,e,s,gg)
_(oFC,tEI)
var eFI=_n('view')
_rz(z,eFI,'class',216,e,s,gg)
_(oFC,eFI)
var bGI=_oz(z,217,e,s,gg)
_(oFC,bGI)
var oHI=_n('view')
_rz(z,oHI,'class',218,e,s,gg)
_(oFC,oHI)
var xII=_n('view')
_rz(z,xII,'class',219,e,s,gg)
_(oFC,xII)
var oJI=_oz(z,220,e,s,gg)
_(oFC,oJI)
var fKI=_n('view')
_rz(z,fKI,'class',221,e,s,gg)
_(oFC,fKI)
var cLI=_n('view')
_rz(z,cLI,'class',222,e,s,gg)
_(oFC,cLI)
var hMI=_oz(z,223,e,s,gg)
_(oFC,hMI)
var oNI=_n('view')
_rz(z,oNI,'class',224,e,s,gg)
_(oFC,oNI)
var cOI=_n('view')
_rz(z,cOI,'class',225,e,s,gg)
_(oFC,cOI)
var oPI=_oz(z,226,e,s,gg)
_(oFC,oPI)
var lQI=_n('view')
_rz(z,lQI,'class',227,e,s,gg)
_(oFC,lQI)
var aRI=_n('view')
_rz(z,aRI,'class',228,e,s,gg)
_(oFC,aRI)
var tSI=_oz(z,229,e,s,gg)
_(oFC,tSI)
var eTI=_n('view')
_rz(z,eTI,'class',230,e,s,gg)
_(oFC,eTI)
var bUI=_n('view')
_rz(z,bUI,'class',231,e,s,gg)
_(oFC,bUI)
var oVI=_oz(z,232,e,s,gg)
_(oFC,oVI)
var xWI=_n('view')
_rz(z,xWI,'class',233,e,s,gg)
_(oFC,xWI)
var oXI=_n('view')
_rz(z,oXI,'class',234,e,s,gg)
_(oFC,oXI)
var fYI=_oz(z,235,e,s,gg)
_(oFC,fYI)
var cZI=_n('view')
_rz(z,cZI,'class',236,e,s,gg)
_(oFC,cZI)
var h1I=_n('view')
_rz(z,h1I,'class',237,e,s,gg)
_(oFC,h1I)
var o2I=_oz(z,238,e,s,gg)
_(oFC,o2I)
var c3I=_n('view')
_rz(z,c3I,'class',239,e,s,gg)
_(oFC,c3I)
var o4I=_n('view')
_rz(z,o4I,'class',240,e,s,gg)
_(oFC,o4I)
var l5I=_oz(z,241,e,s,gg)
_(oFC,l5I)
var a6I=_n('view')
_rz(z,a6I,'class',242,e,s,gg)
_(oFC,a6I)
var t7I=_n('view')
_rz(z,t7I,'class',243,e,s,gg)
_(oFC,t7I)
var e8I=_oz(z,244,e,s,gg)
_(oFC,e8I)
var b9I=_n('view')
_rz(z,b9I,'class',245,e,s,gg)
_(oFC,b9I)
var o0I=_n('view')
_rz(z,o0I,'class',246,e,s,gg)
_(oFC,o0I)
var xAJ=_oz(z,247,e,s,gg)
_(oFC,xAJ)
var oBJ=_n('view')
_rz(z,oBJ,'class',248,e,s,gg)
_(oFC,oBJ)
var fCJ=_n('view')
_rz(z,fCJ,'class',249,e,s,gg)
_(oFC,fCJ)
var cDJ=_n('view')
_rz(z,cDJ,'class',250,e,s,gg)
var hEJ=_oz(z,251,e,s,gg)
_(cDJ,hEJ)
_(oFC,cDJ)
var oFJ=_oz(z,252,e,s,gg)
_(oFC,oFJ)
var cGJ=_n('view')
_rz(z,cGJ,'class',253,e,s,gg)
_(oFC,cGJ)
var oHJ=_oz(z,254,e,s,gg)
_(oFC,oHJ)
var lIJ=_n('view')
_rz(z,lIJ,'class',255,e,s,gg)
_(oFC,lIJ)
var aJJ=_oz(z,256,e,s,gg)
_(oFC,aJJ)
var tKJ=_n('view')
_rz(z,tKJ,'class',257,e,s,gg)
_(oFC,tKJ)
var eLJ=_oz(z,258,e,s,gg)
_(oFC,eLJ)
var bMJ=_n('view')
_rz(z,bMJ,'class',259,e,s,gg)
_(oFC,bMJ)
var oNJ=_oz(z,260,e,s,gg)
_(oFC,oNJ)
var xOJ=_n('view')
_rz(z,xOJ,'class',261,e,s,gg)
_(oFC,xOJ)
var oPJ=_oz(z,262,e,s,gg)
_(oFC,oPJ)
var fQJ=_n('view')
_rz(z,fQJ,'class',263,e,s,gg)
_(oFC,fQJ)
var cRJ=_oz(z,264,e,s,gg)
_(oFC,cRJ)
var hSJ=_n('view')
_rz(z,hSJ,'class',265,e,s,gg)
_(oFC,hSJ)
var oTJ=_oz(z,266,e,s,gg)
_(oFC,oTJ)
var cUJ=_n('view')
_rz(z,cUJ,'class',267,e,s,gg)
_(oFC,cUJ)
var oVJ=_oz(z,268,e,s,gg)
_(oFC,oVJ)
var lWJ=_n('view')
_rz(z,lWJ,'class',269,e,s,gg)
_(oFC,lWJ)
var aXJ=_oz(z,270,e,s,gg)
_(oFC,aXJ)
var tYJ=_n('view')
_rz(z,tYJ,'class',271,e,s,gg)
_(oFC,tYJ)
var eZJ=_oz(z,272,e,s,gg)
_(oFC,eZJ)
var b1J=_n('view')
_rz(z,b1J,'class',273,e,s,gg)
_(oFC,b1J)
var o2J=_oz(z,274,e,s,gg)
_(oFC,o2J)
var x3J=_n('view')
_rz(z,x3J,'class',275,e,s,gg)
_(oFC,x3J)
var o4J=_oz(z,276,e,s,gg)
_(oFC,o4J)
var f5J=_n('view')
_rz(z,f5J,'class',277,e,s,gg)
_(oFC,f5J)
var c6J=_oz(z,278,e,s,gg)
_(oFC,c6J)
var h7J=_n('view')
_rz(z,h7J,'class',279,e,s,gg)
_(oFC,h7J)
var o8J=_oz(z,280,e,s,gg)
_(oFC,o8J)
var c9J=_n('view')
_rz(z,c9J,'class',281,e,s,gg)
_(oFC,c9J)
var o0J=_oz(z,282,e,s,gg)
_(oFC,o0J)
var lAK=_n('view')
_rz(z,lAK,'class',283,e,s,gg)
_(oFC,lAK)
var aBK=_oz(z,284,e,s,gg)
_(oFC,aBK)
var tCK=_n('view')
_rz(z,tCK,'class',285,e,s,gg)
_(oFC,tCK)
var eDK=_n('view')
_rz(z,eDK,'class',286,e,s,gg)
var bEK=_oz(z,287,e,s,gg)
_(eDK,bEK)
_(oFC,eDK)
var oFK=_n('view')
_rz(z,oFK,'class',288,e,s,gg)
_(oFC,oFK)
var xGK=_oz(z,289,e,s,gg)
_(oFC,xGK)
var oHK=_n('view')
_rz(z,oHK,'class',290,e,s,gg)
_(oFC,oHK)
var fIK=_oz(z,291,e,s,gg)
_(oFC,fIK)
var cJK=_n('view')
_rz(z,cJK,'class',292,e,s,gg)
_(oFC,cJK)
var hKK=_oz(z,293,e,s,gg)
_(oFC,hKK)
var oLK=_n('view')
_rz(z,oLK,'class',294,e,s,gg)
_(oFC,oLK)
var cMK=_oz(z,295,e,s,gg)
_(oFC,cMK)
var oNK=_n('view')
_rz(z,oNK,'class',296,e,s,gg)
_(oFC,oNK)
var lOK=_oz(z,297,e,s,gg)
_(oFC,lOK)
var aPK=_n('view')
_rz(z,aPK,'class',298,e,s,gg)
_(oFC,aPK)
var tQK=_oz(z,299,e,s,gg)
_(oFC,tQK)
var eRK=_n('view')
_rz(z,eRK,'class',300,e,s,gg)
_(oFC,eRK)
var bSK=_oz(z,301,e,s,gg)
_(oFC,bSK)
var oTK=_n('view')
_rz(z,oTK,'class',302,e,s,gg)
_(oFC,oTK)
var xUK=_oz(z,303,e,s,gg)
_(oFC,xUK)
var oVK=_n('view')
_rz(z,oVK,'class',304,e,s,gg)
_(oFC,oVK)
var fWK=_oz(z,305,e,s,gg)
_(oFC,fWK)
var cXK=_n('view')
_rz(z,cXK,'class',306,e,s,gg)
_(oFC,cXK)
var hYK=_oz(z,307,e,s,gg)
_(oFC,hYK)
var oZK=_n('view')
_rz(z,oZK,'class',308,e,s,gg)
_(oFC,oZK)
var c1K=_oz(z,309,e,s,gg)
_(oFC,c1K)
var o2K=_n('view')
_rz(z,o2K,'class',310,e,s,gg)
_(oFC,o2K)
var l3K=_oz(z,311,e,s,gg)
_(oFC,l3K)
var a4K=_n('view')
_rz(z,a4K,'class',312,e,s,gg)
_(oFC,a4K)
var t5K=_oz(z,313,e,s,gg)
_(oFC,t5K)
var e6K=_n('view')
_rz(z,e6K,'class',314,e,s,gg)
_(oFC,e6K)
var b7K=_n('view')
_rz(z,b7K,'class',315,e,s,gg)
var o8K=_oz(z,316,e,s,gg)
_(b7K,o8K)
_(oFC,b7K)
var x9K=_oz(z,317,e,s,gg)
_(oFC,x9K)
var o0K=_n('view')
_rz(z,o0K,'class',318,e,s,gg)
_(oFC,o0K)
var fAL=_oz(z,319,e,s,gg)
_(oFC,fAL)
var cBL=_n('view')
_rz(z,cBL,'class',320,e,s,gg)
_(oFC,cBL)
var hCL=_oz(z,321,e,s,gg)
_(oFC,hCL)
var oDL=_n('view')
_rz(z,oDL,'class',322,e,s,gg)
_(oFC,oDL)
var cEL=_oz(z,323,e,s,gg)
_(oFC,cEL)
var oFL=_n('view')
_rz(z,oFL,'class',324,e,s,gg)
_(oFC,oFL)
_(r,oFC)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx1_5()
var aHL=_n('view')
_rz(z,aHL,'class',0,e,s,gg)
var tIL=_n('view')
_rz(z,tIL,'class',1,e,s,gg)
var eJL=_n('view')
_rz(z,eJL,'class',2,e,s,gg)
var bKL=_oz(z,3,e,s,gg)
_(eJL,bKL)
_(tIL,eJL)
_(aHL,tIL)
var oLL=_n('view')
_rz(z,oLL,'class',4,e,s,gg)
var xML=_n('view')
_rz(z,xML,'class',5,e,s,gg)
var oNL=_n('view')
_rz(z,oNL,'class',6,e,s,gg)
var fOL=_oz(z,7,e,s,gg)
_(oNL,fOL)
_(xML,oNL)
var cPL=_n('view')
_rz(z,cPL,'class',8,e,s,gg)
var hQL=_oz(z,9,e,s,gg)
_(cPL,hQL)
_(xML,cPL)
var oRL=_n('view')
_rz(z,oRL,'class',10,e,s,gg)
var cSL=_oz(z,11,e,s,gg)
_(oRL,cSL)
_(xML,oRL)
var oTL=_n('view')
_rz(z,oTL,'class',12,e,s,gg)
var lUL=_oz(z,13,e,s,gg)
_(oTL,lUL)
_(xML,oTL)
var aVL=_n('view')
_rz(z,aVL,'class',14,e,s,gg)
var tWL=_oz(z,15,e,s,gg)
_(aVL,tWL)
_(xML,aVL)
var eXL=_n('view')
_rz(z,eXL,'class',16,e,s,gg)
var bYL=_oz(z,17,e,s,gg)
_(eXL,bYL)
_(xML,eXL)
var oZL=_n('view')
_rz(z,oZL,'class',18,e,s,gg)
var x1L=_oz(z,19,e,s,gg)
_(oZL,x1L)
_(xML,oZL)
var o2L=_n('view')
_rz(z,o2L,'class',20,e,s,gg)
var f3L=_oz(z,21,e,s,gg)
_(o2L,f3L)
_(xML,o2L)
var c4L=_n('view')
_rz(z,c4L,'class',22,e,s,gg)
var h5L=_oz(z,23,e,s,gg)
_(c4L,h5L)
_(xML,c4L)
var o6L=_n('view')
_rz(z,o6L,'class',24,e,s,gg)
var c7L=_oz(z,25,e,s,gg)
_(o6L,c7L)
_(xML,o6L)
var o8L=_n('view')
_rz(z,o8L,'class',26,e,s,gg)
var l9L=_oz(z,27,e,s,gg)
_(o8L,l9L)
_(xML,o8L)
var a0L=_n('view')
_rz(z,a0L,'class',28,e,s,gg)
var tAM=_oz(z,29,e,s,gg)
_(a0L,tAM)
_(xML,a0L)
var eBM=_n('view')
_rz(z,eBM,'class',30,e,s,gg)
var bCM=_oz(z,31,e,s,gg)
_(eBM,bCM)
_(xML,eBM)
var oDM=_n('view')
_rz(z,oDM,'class',32,e,s,gg)
var xEM=_oz(z,33,e,s,gg)
_(oDM,xEM)
_(xML,oDM)
var oFM=_n('view')
_rz(z,oFM,'class',34,e,s,gg)
var fGM=_oz(z,35,e,s,gg)
_(oFM,fGM)
_(xML,oFM)
var cHM=_n('view')
_rz(z,cHM,'class',36,e,s,gg)
var hIM=_oz(z,37,e,s,gg)
_(cHM,hIM)
_(xML,cHM)
var oJM=_n('view')
_rz(z,oJM,'class',38,e,s,gg)
var cKM=_oz(z,39,e,s,gg)
_(oJM,cKM)
_(xML,oJM)
var oLM=_n('view')
_rz(z,oLM,'class',40,e,s,gg)
var lMM=_oz(z,41,e,s,gg)
_(oLM,lMM)
_(xML,oLM)
var aNM=_n('view')
_rz(z,aNM,'class',42,e,s,gg)
var tOM=_oz(z,43,e,s,gg)
_(aNM,tOM)
_(xML,aNM)
var ePM=_n('view')
_rz(z,ePM,'class',44,e,s,gg)
var bQM=_oz(z,45,e,s,gg)
_(ePM,bQM)
_(xML,ePM)
var oRM=_n('view')
_rz(z,oRM,'class',46,e,s,gg)
var xSM=_oz(z,47,e,s,gg)
_(oRM,xSM)
_(xML,oRM)
var oTM=_n('view')
_rz(z,oTM,'class',48,e,s,gg)
var fUM=_oz(z,49,e,s,gg)
_(oTM,fUM)
_(xML,oTM)
var cVM=_n('view')
_rz(z,cVM,'class',50,e,s,gg)
var hWM=_oz(z,51,e,s,gg)
_(cVM,hWM)
_(xML,cVM)
var oXM=_n('view')
_rz(z,oXM,'class',52,e,s,gg)
var cYM=_oz(z,53,e,s,gg)
_(oXM,cYM)
_(xML,oXM)
var oZM=_n('view')
_rz(z,oZM,'class',54,e,s,gg)
var l1M=_oz(z,55,e,s,gg)
_(oZM,l1M)
_(xML,oZM)
var a2M=_n('view')
_rz(z,a2M,'class',56,e,s,gg)
var t3M=_oz(z,57,e,s,gg)
_(a2M,t3M)
_(xML,a2M)
var e4M=_n('view')
_rz(z,e4M,'class',58,e,s,gg)
var b5M=_oz(z,59,e,s,gg)
_(e4M,b5M)
_(xML,e4M)
var o6M=_n('view')
_rz(z,o6M,'class',60,e,s,gg)
var x7M=_oz(z,61,e,s,gg)
_(o6M,x7M)
_(xML,o6M)
var o8M=_n('view')
_rz(z,o8M,'class',62,e,s,gg)
var f9M=_oz(z,63,e,s,gg)
_(o8M,f9M)
_(xML,o8M)
var c0M=_n('view')
_rz(z,c0M,'class',64,e,s,gg)
var hAN=_oz(z,65,e,s,gg)
_(c0M,hAN)
_(xML,c0M)
var oBN=_n('view')
_rz(z,oBN,'class',66,e,s,gg)
var cCN=_oz(z,67,e,s,gg)
_(oBN,cCN)
_(xML,oBN)
var oDN=_n('view')
_rz(z,oDN,'class',68,e,s,gg)
var lEN=_oz(z,69,e,s,gg)
_(oDN,lEN)
_(xML,oDN)
var aFN=_n('view')
_rz(z,aFN,'class',70,e,s,gg)
var tGN=_oz(z,71,e,s,gg)
_(aFN,tGN)
_(xML,aFN)
var eHN=_n('view')
_rz(z,eHN,'class',72,e,s,gg)
var bIN=_oz(z,73,e,s,gg)
_(eHN,bIN)
_(xML,eHN)
var oJN=_n('view')
_rz(z,oJN,'class',74,e,s,gg)
var xKN=_oz(z,75,e,s,gg)
_(oJN,xKN)
_(xML,oJN)
var oLN=_n('view')
_rz(z,oLN,'class',76,e,s,gg)
var fMN=_oz(z,77,e,s,gg)
_(oLN,fMN)
_(xML,oLN)
var cNN=_n('view')
_rz(z,cNN,'class',78,e,s,gg)
var hON=_oz(z,79,e,s,gg)
_(cNN,hON)
_(xML,cNN)
var oPN=_n('view')
_rz(z,oPN,'class',80,e,s,gg)
var cQN=_oz(z,81,e,s,gg)
_(oPN,cQN)
_(xML,oPN)
var oRN=_n('view')
_rz(z,oRN,'class',82,e,s,gg)
var lSN=_oz(z,83,e,s,gg)
_(oRN,lSN)
_(xML,oRN)
var aTN=_n('view')
_rz(z,aTN,'class',84,e,s,gg)
var tUN=_oz(z,85,e,s,gg)
_(aTN,tUN)
_(xML,aTN)
var eVN=_n('view')
_rz(z,eVN,'class',86,e,s,gg)
var bWN=_oz(z,87,e,s,gg)
_(eVN,bWN)
_(xML,eVN)
var oXN=_n('view')
_rz(z,oXN,'class',88,e,s,gg)
var xYN=_oz(z,89,e,s,gg)
_(oXN,xYN)
_(xML,oXN)
var oZN=_n('view')
_rz(z,oZN,'class',90,e,s,gg)
var f1N=_oz(z,91,e,s,gg)
_(oZN,f1N)
_(xML,oZN)
var c2N=_n('view')
_rz(z,c2N,'class',92,e,s,gg)
var h3N=_oz(z,93,e,s,gg)
_(c2N,h3N)
_(xML,c2N)
var o4N=_n('view')
_rz(z,o4N,'class',94,e,s,gg)
var c5N=_oz(z,95,e,s,gg)
_(o4N,c5N)
_(xML,o4N)
var o6N=_n('view')
_rz(z,o6N,'class',96,e,s,gg)
var l7N=_oz(z,97,e,s,gg)
_(o6N,l7N)
_(xML,o6N)
var a8N=_n('view')
_rz(z,a8N,'class',98,e,s,gg)
var t9N=_oz(z,99,e,s,gg)
_(a8N,t9N)
_(xML,a8N)
var e0N=_n('view')
_rz(z,e0N,'class',100,e,s,gg)
var bAO=_oz(z,101,e,s,gg)
_(e0N,bAO)
_(xML,e0N)
var oBO=_n('view')
_rz(z,oBO,'class',102,e,s,gg)
var xCO=_oz(z,103,e,s,gg)
_(oBO,xCO)
_(xML,oBO)
var oDO=_n('view')
_rz(z,oDO,'class',104,e,s,gg)
var fEO=_oz(z,105,e,s,gg)
_(oDO,fEO)
_(xML,oDO)
var cFO=_n('view')
_rz(z,cFO,'class',106,e,s,gg)
var hGO=_oz(z,107,e,s,gg)
_(cFO,hGO)
_(xML,cFO)
var oHO=_n('view')
_rz(z,oHO,'class',108,e,s,gg)
var cIO=_oz(z,109,e,s,gg)
_(oHO,cIO)
_(xML,oHO)
var oJO=_n('view')
_rz(z,oJO,'class',110,e,s,gg)
var lKO=_oz(z,111,e,s,gg)
_(oJO,lKO)
_(xML,oJO)
var aLO=_n('view')
_rz(z,aLO,'class',112,e,s,gg)
var tMO=_oz(z,113,e,s,gg)
_(aLO,tMO)
_(xML,aLO)
var eNO=_n('view')
_rz(z,eNO,'class',114,e,s,gg)
var bOO=_oz(z,115,e,s,gg)
_(eNO,bOO)
_(xML,eNO)
_(oLL,xML)
_(aHL,oLL)
_(r,aHL)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx1_6()
var xQO=_n('view')
var oRO=_n('view')
_rz(z,oRO,'class',0,e,s,gg)
var fSO=_n('image')
_rz(z,fSO,'src',1,e,s,gg)
_(oRO,fSO)
_(xQO,oRO)
var cTO=_n('view')
_rz(z,cTO,'class',2,e,s,gg)
var hUO=_n('text')
var oVO=_oz(z,3,e,s,gg)
_(hUO,oVO)
_(cTO,hUO)
_(xQO,cTO)
var cWO=_n('view')
_rz(z,cWO,'class',4,e,s,gg)
var oXO=_n('view')
_rz(z,oXO,'class',5,e,s,gg)
var lYO=_n('view')
_rz(z,lYO,'class',6,e,s,gg)
var aZO=_mz(z,'input',['bindinput',7,'data-event-opts',1,'placeholder',2,'type',3,'value',4],[],e,s,gg)
_(lYO,aZO)
_(oXO,lYO)
var t1O=_mz(z,'button',['bindtap',12,'class',1,'data-event-opts',2,'disabled',3],[],e,s,gg)
var e2O=_oz(z,16,e,s,gg)
_(t1O,e2O)
_(oXO,t1O)
_(cWO,oXO)
var b3O=_n('view')
_rz(z,b3O,'class',17,e,s,gg)
var o4O=_mz(z,'input',['bindinput',18,'data-event-opts',1,'placeholder',2,'type',3,'value',4],[],e,s,gg)
_(b3O,o4O)
_(cWO,b3O)
var x5O=_n('view')
_rz(z,x5O,'class',23,e,s,gg)
var o6O=_n('text')
var f7O=_oz(z,24,e,s,gg)
_(o6O,f7O)
_(x5O,o6O)
_(cWO,x5O)
var c8O=_n('view')
_rz(z,c8O,'class',25,e,s,gg)
var h9O=_mz(z,'button',['bindgetuserinfo',26,'class',1,'data-event-opts',2,'lang',3,'openType',4,'withCredentials',5],[],e,s,gg)
var o0O=_oz(z,32,e,s,gg)
_(h9O,o0O)
_(c8O,h9O)
_(cWO,c8O)
var cAP=_n('view')
_rz(z,cAP,'class',33,e,s,gg)
var oBP=_n('text')
_rz(z,oBP,'class',34,e,s,gg)
var lCP=_oz(z,35,e,s,gg)
_(oBP,lCP)
_(cAP,oBP)
var aDP=_mz(z,'text',['bindtap',36,'class',1,'data-event-opts',2],[],e,s,gg)
var tEP=_oz(z,39,e,s,gg)
_(aDP,tEP)
_(cAP,aDP)
_(cWO,cAP)
_(xQO,cWO)
_(r,xQO)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx1_7()
var bGP=_n('view')
_rz(z,bGP,'class',0,e,s,gg)
var oHP=_n('view')
_rz(z,oHP,'class',1,e,s,gg)
var xIP=_n('view')
_rz(z,xIP,'class',2,e,s,gg)
var oJP=_oz(z,3,e,s,gg)
_(xIP,oJP)
_(oHP,xIP)
var fKP=_n('view')
_rz(z,fKP,'class',4,e,s,gg)
var cLP=_n('view')
_rz(z,cLP,'class',5,e,s,gg)
var hMP=_n('view')
_rz(z,hMP,'class',6,e,s,gg)
var oNP=_oz(z,7,e,s,gg)
_(hMP,oNP)
_(cLP,hMP)
var cOP=_oz(z,8,e,s,gg)
_(cLP,cOP)
_(fKP,cLP)
var oPP=_n('view')
_rz(z,oPP,'class',9,e,s,gg)
var lQP=_n('text')
_rz(z,lQP,'class',10,e,s,gg)
_(oPP,lQP)
var aRP=_n('text')
_rz(z,aRP,'class',11,e,s,gg)
var tSP=_oz(z,12,e,s,gg)
_(aRP,tSP)
_(oPP,aRP)
_(fKP,oPP)
_(oHP,fKP)
var eTP=_n('view')
_rz(z,eTP,'class',13,e,s,gg)
var bUP=_mz(z,'rich-text',['bindtap',14,'class',1,'data-event-opts',2,'nodes',3],[],e,s,gg)
_(eTP,bUP)
_(oHP,eTP)
_(bGP,oHP)
var oVP=_n('view')
_rz(z,oVP,'class',18,e,s,gg)
var xWP=_mz(z,'view',['bindtap',19,'class',1,'data-event-opts',2],[],e,s,gg)
var oXP=_n('text')
_rz(z,oXP,'class',22,e,s,gg)
_(xWP,oXP)
var fYP=_oz(z,23,e,s,gg)
_(xWP,fYP)
_(oVP,xWP)
var cZP=_mz(z,'view',['bindtap',24,'class',1,'data-event-opts',2],[],e,s,gg)
var h1P=_n('text')
_rz(z,h1P,'class',27,e,s,gg)
_(cZP,h1P)
_(oVP,cZP)
_(bGP,oVP)
var o2P=_mz(z,'uni-popup',['animation',28,'bind:__l',1,'class',2,'data-ref',3,'type',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var c3P=_n('view')
_rz(z,c3P,'class',35,e,s,gg)
var o4P=_n('view')
_rz(z,o4P,'class',36,e,s,gg)
var l5P=_n('view')
_rz(z,l5P,'class',37,e,s,gg)
_(o4P,l5P)
var a6P=_n('view')
_rz(z,a6P,'class',38,e,s,gg)
var t7P=_mz(z,'image',['mode',-1,'class',39,'src',1],[],e,s,gg)
_(a6P,t7P)
var e8P=_n('text')
_rz(z,e8P,'class',41,e,s,gg)
var b9P=_oz(z,42,e,s,gg)
_(e8P,b9P)
_(a6P,e8P)
_(o4P,a6P)
_(c3P,o4P)
var o0P=_n('view')
_rz(z,o0P,'class',43,e,s,gg)
var xAQ=_mz(z,'image',['mode',-1,'bindtap',44,'class',1,'data-event-opts',2,'src',3],[],e,s,gg)
_(o0P,xAQ)
_(c3P,o0P)
_(o2P,c3P)
_(bGP,o2P)
_(r,bGP)
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx1_8()
var fCQ=_n('view')
_rz(z,fCQ,'class',0,e,s,gg)
var cDQ=_n('view')
_rz(z,cDQ,'class',1,e,s,gg)
var hEQ=_n('view')
_rz(z,hEQ,'class',2,e,s,gg)
var oFQ=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(hEQ,oFQ)
_(cDQ,hEQ)
var cGQ=_n('view')
_rz(z,cGQ,'class',5,e,s,gg)
var oHQ=_n('text')
_rz(z,oHQ,'class',6,e,s,gg)
var lIQ=_oz(z,7,e,s,gg)
_(oHQ,lIQ)
_(cGQ,oHQ)
var aJQ=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(cGQ,aJQ)
_(cDQ,cGQ)
var tKQ=_n('view')
_rz(z,tKQ,'class',10,e,s,gg)
var eLQ=_n('text')
_rz(z,eLQ,'class',11,e,s,gg)
var bMQ=_oz(z,12,e,s,gg)
_(eLQ,bMQ)
_(tKQ,eLQ)
var oNQ=_n('view')
_rz(z,oNQ,'class',13,e,s,gg)
var xOQ=_n('view')
_rz(z,xOQ,'class',14,e,s,gg)
var fQQ=_mz(z,'input',['bindchange',15,'bindinput',1,'class',2,'data-event-opts',3,'placeholder',4,'type',5,'value',6],[],e,s,gg)
_(xOQ,fQQ)
var oPQ=_v()
_(xOQ,oPQ)
if(_oz(z,22,e,s,gg)){oPQ.wxVkey=1
var cRQ=_mz(z,'view',['bindtap',23,'class',1,'data-event-opts',2],[],e,s,gg)
var hSQ=_oz(z,26,e,s,gg)
_(cRQ,hSQ)
_(oPQ,cRQ)
}
oPQ.wxXCkey=1
_(oNQ,xOQ)
var oTQ=_mz(z,'button',['bindtap',27,'class',1,'data-event-opts',2,'disabled',3],[],e,s,gg)
var cUQ=_oz(z,31,e,s,gg)
_(oTQ,cUQ)
_(oNQ,oTQ)
_(tKQ,oNQ)
var oVQ=_n('text')
_rz(z,oVQ,'class',32,e,s,gg)
var lWQ=_oz(z,33,e,s,gg)
_(oVQ,lWQ)
_(tKQ,oVQ)
var aXQ=_n('view')
_rz(z,aXQ,'class',34,e,s,gg)
var tYQ=_mz(z,'input',['bindinput',35,'class',1,'data-event-opts',2,'placeholder',3,'type',4,'value',5],[],e,s,gg)
_(aXQ,tYQ)
_(tKQ,aXQ)
var eZQ=_n('view')
_rz(z,eZQ,'class',41,e,s,gg)
var b1Q=_n('text')
_rz(z,b1Q,'class',42,e,s,gg)
var o2Q=_oz(z,43,e,s,gg)
_(b1Q,o2Q)
_(eZQ,b1Q)
_(tKQ,eZQ)
_(cDQ,tKQ)
_(fCQ,cDQ)
var x3Q=_n('view')
_rz(z,x3Q,'class',44,e,s,gg)
var o4Q=_mz(z,'button',['bindtap',45,'class',1,'data-event-opts',2,'disabled',3],[],e,s,gg)
var f5Q=_oz(z,49,e,s,gg)
_(o4Q,f5Q)
_(x3Q,o4Q)
var c6Q=_mz(z,'button',['bindtap',50,'class',1,'data-event-opts',2,'disabled',3],[],e,s,gg)
var h7Q=_oz(z,54,e,s,gg)
_(c6Q,h7Q)
_(x3Q,c6Q)
_(fCQ,x3Q)
_(r,fCQ)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx1_9()
var c9Q=_n('view')
_rz(z,c9Q,'class',0,e,s,gg)
var o0Q=_n('view')
_rz(z,o0Q,'class',1,e,s,gg)
var lAR=_n('view')
_rz(z,lAR,'class',2,e,s,gg)
var aBR=_oz(z,3,e,s,gg)
_(lAR,aBR)
_(o0Q,lAR)
_(c9Q,o0Q)
var tCR=_n('view')
_rz(z,tCR,'class',4,e,s,gg)
var eDR=_n('view')
_rz(z,eDR,'class',5,e,s,gg)
var bER=_mz(z,'rich-text',['class',6,'nodes',1],[],e,s,gg)
_(eDR,bER)
var oFR=_mz(z,'rich-text',['class',8,'nodes',1],[],e,s,gg)
_(eDR,oFR)
_(tCR,eDR)
_(c9Q,tCR)
_(r,c9Q)
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx1_10()
var oHR=_n('view')
var fIR=_n('view')
_rz(z,fIR,'class',0,e,s,gg)
var cJR=_n('image')
_rz(z,cJR,'src',1,e,s,gg)
_(fIR,cJR)
_(oHR,fIR)
var hKR=_n('view')
_rz(z,hKR,'class',2,e,s,gg)
var oLR=_n('text')
var cMR=_oz(z,3,e,s,gg)
_(oLR,cMR)
_(hKR,oLR)
_(oHR,hKR)
var oNR=_n('view')
_rz(z,oNR,'class',4,e,s,gg)
var lOR=_n('view')
_rz(z,lOR,'class',5,e,s,gg)
var aPR=_n('view')
_rz(z,aPR,'class',6,e,s,gg)
var tQR=_mz(z,'input',['bindinput',7,'data-event-opts',1,'placeholder',2,'type',3,'value',4],[],e,s,gg)
_(aPR,tQR)
_(lOR,aPR)
_(oNR,lOR)
var eRR=_n('view')
_rz(z,eRR,'class',12,e,s,gg)
var bSR=_mz(z,'input',['bindinput',13,'data-event-opts',1,'placeholder',2,'type',3,'value',4],[],e,s,gg)
_(eRR,bSR)
_(oNR,eRR)
var oTR=_n('view')
_rz(z,oTR,'class',18,e,s,gg)
var xUR=_n('text')
var oVR=_oz(z,19,e,s,gg)
_(xUR,oVR)
_(oTR,xUR)
_(oNR,oTR)
var fWR=_n('view')
_rz(z,fWR,'class',20,e,s,gg)
var cXR=_n('view')
_rz(z,cXR,'class',21,e,s,gg)
var hYR=_mz(z,'checkbox-group',['bindchange',22,'data-event-opts',1],[],e,s,gg)
var oZR=_mz(z,'checkbox',['checked',24,'class',1,'value',2],[],e,s,gg)
_(hYR,oZR)
_(cXR,hYR)
var c1R=_n('text')
var o2R=_oz(z,27,e,s,gg)
_(c1R,o2R)
_(cXR,c1R)
var l3R=_mz(z,'text',['bindtap',28,'class',1,'data-event-opts',2],[],e,s,gg)
var a4R=_oz(z,31,e,s,gg)
_(l3R,a4R)
_(cXR,l3R)
_(fWR,cXR)
var t5R=_mz(z,'button',['bindtap',32,'class',1,'data-event-opts',2,'disabled',3],[],e,s,gg)
var e6R=_oz(z,36,e,s,gg)
_(t5R,e6R)
_(fWR,t5R)
_(oNR,fWR)
_(oHR,oNR)
_(r,oHR)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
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
setCssToHead([])();setCssToHead([],undefined,{path:"./pagesCommon/app.wxss"})(); 
     		__wxAppCode__['pagesCommon/chooseCity/chooseCity.wxss'] = setCssToHead(["body{height:100%}\n.",[1],"choose-info{padding:",[0,40]," ",[0,40]," 0}\n.",[1],"choose-info .",[1],"local-choose .",[1],"label{font-weight:600}\n.",[1],"choose-info .",[1],"search-box{border:",[0,2]," solid #f5f5f5}\n.",[1],"choose-info .",[1],"search-box wx-input{height:100%;padding:",[0,10],";width:100%}\n.",[1],"title{font-weight:600;margin-bottom:",[0,20],"}\n.",[1],"scroll-view{height:265px;width:100%}\n.",[1],"scroll-view .",[1],"swiper-view{height:100%}\n.",[1],"swiper-item{background:#000;height:100%}\n.",[1],"swiper-item wx-image{height:100%;width:100%}\n.",[1],"index-view{height:100%;position:relative}\n.",[1],"hot-city{flex-direction:row}\n.",[1],"hot-city,.",[1],"hot-city wx-view{display:flex;flex-wrap:wrap}\n.",[1],"hot-city wx-view{align-items:center;justify-content:center;margin:",[0,20]," ",[0,20]," 0 0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pagesCommon/chooseCity/chooseCity.wxss:1:557)",{path:"./pagesCommon/chooseCity/chooseCity.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pagesCommon/chooseCity/chooseCity.wxml'] = [ $gwx1, './pagesCommon/chooseCity/chooseCity.wxml' ];
		else __wxAppCode__['pagesCommon/chooseCity/chooseCity.wxml'] = $gwx1( './pagesCommon/chooseCity/chooseCity.wxml' );
				__wxAppCode__['pagesCommon/competitionNotice/competitionNotice.wxss'] = setCssToHead([".",[1],"preformatted-text.",[1],"data-v-07c201fe{white-space:pre-wrap}\n.",[1],"mark.",[1],"data-v-07c201fe{color:#000;font-weight:700}\n.",[1],"title-line.",[1],"data-v-07c201fe{padding:0 ",[0,40],";text-align:center}\n.",[1],"title-line .",[1],"title.",[1],"data-v-07c201fe{font-size:",[0,28],";font-weight:600}\n.",[1],"message-view.",[1],"data-v-07c201fe{padding:",[0,40],"}\n.",[1],"message-view .",[1],"image-view.",[1],"data-v-07c201fe{height:",[0,290],"}\n.",[1],"message-view .",[1],"image-view wx-image.",[1],"data-v-07c201fe{height:100%;width:100%}\n.",[1],"message-view .",[1],"message-block.",[1],"data-v-07c201fe{color:#9c9c9c}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pagesCommon/competitionNotice/competitionNotice.wxss:1:361)",{path:"./pagesCommon/competitionNotice/competitionNotice.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pagesCommon/competitionNotice/competitionNotice.wxml'] = [ $gwx1, './pagesCommon/competitionNotice/competitionNotice.wxml' ];
		else __wxAppCode__['pagesCommon/competitionNotice/competitionNotice.wxml'] = $gwx1( './pagesCommon/competitionNotice/competitionNotice.wxml' );
				__wxAppCode__['pagesCommon/find/find.wxss'] = setCssToHead(["wx-button[disabled].",[1],"data-v-cda5961e,wx-button[disabled].",[1],"data-v-cda5961e:not([type]){background-color:#86f78b;border:none;color:#fff}\n.",[1],"register.",[1],"data-v-cda5961e{height:",[0,974],";padding:",[0,30],"}\n.",[1],"edit-form .",[1],"line.",[1],"data-v-cda5961e{margin-left:",[0,20],";text-decoration:underline}\n.",[1],"edit-form .",[1],"edit-form-item.",[1],"data-v-cda5961e{align-items:center;border-bottom:1px solid #ccc;display:flex;margin-bottom:",[0,20],";padding:",[0,20]," 0}\n.",[1],"edit-form .",[1],"edit-form-item .",[1],"edit-form-item-lf.",[1],"data-v-cda5961e{width:",[0,150],"}\n.",[1],"edit-form .",[1],"edit-form-item .",[1],"edit-form-item-rg.",[1],"data-v-cda5961e{border:1px solid #ccc;border-radius:",[0,10],";padding:",[0,10],";width:",[0,450],"}\n.",[1],"edit-form .",[1],"edit-form-item wx-input.",[1],"data-v-cda5961e{height:1.4rem}\n.",[1],"content.",[1],"data-v-cda5961e{border-radius:",[0,40],";box-shadow:0 0 8px #ebebeb;height:100%;padding:",[0,0]," ",[0,45],"}\n.",[1],"flex-sub.",[1],"data-v-cda5961e{align-items:center;display:flex}\n.",[1],"flex-sub wx-input.",[1],"data-v-cda5961e{flex:1}\n.",[1],"flex.",[1],"data-v-cda5961e{align-items:center;border-bottom:",[0,3]," solid #e5e5e5}\n.",[1],"title.",[1],"data-v-cda5961e{color:#434343;font-size:",[0,28],"}\n.",[1],"clearphone.",[1],"data-v-cda5961e{font-size:",[0,41],";margin-right:",[0,20],"}\n.",[1],"sendBtn.",[1],"data-v-cda5961e{background:#6ecc73;border-radius:",[0,22],";color:#fff;font-size:",[0,26],";height:",[0,45],";line-height:",[0,45],";text-align:center;width:",[0,182.4],"}\n.",[1],"logo.",[1],"data-v-cda5961e{align-items:center;display:flex;justify-content:center;padding:",[0,60]," 0}\n.",[1],"logo wx-image.",[1],"data-v-cda5961e{height:",[0,102],";width:",[0,102],"}\n.",[1],"total.",[1],"data-v-cda5961e{align-items:center;color:#222333;display:flex;font-size:",[0,50],";justify-content:center;margin-bottom:",[0,60],";text-align:center}\n.",[1],"total wx-image.",[1],"data-v-cda5961e{height:",[0,40],";margin-left:",[0,10],";width:",[0,228],"}\n.",[1],"button-line.",[1],"data-v-cda5961e{margin-top:",[0,60],"}\n.",[1],"button-line wx-button.",[1],"data-v-cda5961e{border-radius:",[0,40],"}\n.",[1],"login-form.",[1],"data-v-cda5961e{padding:",[0,40]," 0}\n.",[1],"login-form wx-input.",[1],"data-v-cda5961e{height:",[0,76],"}\n.",[1],"login-form .",[1],"error-info.",[1],"data-v-cda5961e{color:#e04b28;height:",[0,60],"}\n.",[1],"tip.",[1],"data-v-cda5961e{color:#9a9a9a}\n.",[1],"link.",[1],"data-v-cda5961e{text-decoration:underline}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pagesCommon/find/find.wxss:1:1740)",{path:"./pagesCommon/find/find.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pagesCommon/find/find.wxml'] = [ $gwx1, './pagesCommon/find/find.wxml' ];
		else __wxAppCode__['pagesCommon/find/find.wxml'] = $gwx1( './pagesCommon/find/find.wxml' );
				__wxAppCode__['pagesCommon/joinMethods/joinMethods.wxss'] = setCssToHead([".",[1],"wrap{font-size:",[0,28],";line-height:",[0,40],";padding:",[0,20],";text-align:justify}\n.",[1],"mark{color:#3ab54a}\n.",[1],"bigTitle{font-size:",[0,32],";font-weight:700;margin:0 auto ",[0,20],";text-align:center;width:82%}\n.",[1],"subTitle{font-size:",[0,28],";font-weight:700;margin:",[0,20]," 0}\n",],undefined,{path:"./pagesCommon/joinMethods/joinMethods.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pagesCommon/joinMethods/joinMethods.wxml'] = [ $gwx1, './pagesCommon/joinMethods/joinMethods.wxml' ];
		else __wxAppCode__['pagesCommon/joinMethods/joinMethods.wxml'] = $gwx1( './pagesCommon/joinMethods/joinMethods.wxml' );
				__wxAppCode__['pagesCommon/levelJudge/levelJudge.wxss'] = setCssToHead([".",[1],"title-line.",[1],"data-v-bf41759e{align-items:center;justify-content:space-between;padding:0 ",[0,40],";text-align:center}\n.",[1],"title-line .",[1],"title.",[1],"data-v-bf41759e{font-size:",[0,28],";font-weight:600}\n.",[1],"message-view.",[1],"data-v-bf41759e{padding:",[0,40],"}\n.",[1],"message-view .",[1],"image-view.",[1],"data-v-bf41759e{height:",[0,290],"}\n.",[1],"message-view .",[1],"image-view wx-image.",[1],"data-v-bf41759e{height:100%;width:100%}\n.",[1],"message-view .",[1],"message-block.",[1],"data-v-bf41759e{color:#9c9c9c}\n.",[1],"message-view .",[1],"message-block .",[1],"title.",[1],"data-v-bf41759e{color:#000;font-weight:700;line-height:",[0,50],"}\n.",[1],"message-view .",[1],"message-block .",[1],"content.",[1],"data-v-bf41759e{color:#343434;line-height:",[0,44],";text-indent:",[0,48],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pagesCommon/levelJudge/levelJudge.wxss:1:305)",{path:"./pagesCommon/levelJudge/levelJudge.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pagesCommon/levelJudge/levelJudge.wxml'] = [ $gwx1, './pagesCommon/levelJudge/levelJudge.wxml' ];
		else __wxAppCode__['pagesCommon/levelJudge/levelJudge.wxml'] = $gwx1( './pagesCommon/levelJudge/levelJudge.wxml' );
				__wxAppCode__['pagesCommon/login/login.wxss'] = setCssToHead([".",[1],"logo{align-items:center;display:flex;justify-content:center;padding:",[0,60]," 0}\n.",[1],"logo wx-image{height:",[0,30],";width:",[0,180],"}\n.",[1],"total{font-size:",[0,50],";margin-bottom:",[0,60],";text-align:center}\n.",[1],"button-line{margin-top:",[0,100],"}\n.",[1],"login-form{padding:",[0,40],"}\n.",[1],"login-form wx-input{border:",[0,2]," solid #cacaca;height:",[0,76],";padding:0 ",[0,20],"}\n.",[1],"login-form .",[1],"error-info{color:#e04b28;height:",[0,60],"}\n.",[1],"tip{color:#9a9a9a}\n.",[1],"link{text-decoration:underline}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pagesCommon/login/login.wxss:1:246)",{path:"./pagesCommon/login/login.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pagesCommon/login/login.wxml'] = [ $gwx1, './pagesCommon/login/login.wxml' ];
		else __wxAppCode__['pagesCommon/login/login.wxml'] = $gwx1( './pagesCommon/login/login.wxml' );
				__wxAppCode__['pagesCommon/newsDetail/newsDetail.wxss'] = setCssToHead([".",[1],"desc-info .",[1],"time wx-image.",[1],"data-v-4b799ede{height:",[0,32],";margin-right:",[0,10],";width:",[0,30],"}\n.",[1],"cont.",[1],"data-v-4b799ede,.",[1],"desc-info .",[1],"time.",[1],"data-v-4b799ede{align-items:center;display:flex}\n.",[1],"cont.",[1],"data-v-4b799ede{flex-direction:column;height:",[0,400],";width:100%}\n.",[1],"cont .",[1],"bottom.",[1],"data-v-4b799ede{display:flex;justify-content:center;margin-top:",[0,60],"}\n.",[1],"cont .",[1],"bottom wx-image.",[1],"data-v-4b799ede{height:",[0,70],";width:",[0,70],"}\n.",[1],"cont .",[1],"topB.",[1],"data-v-4b799ede{height:",[0,285],";position:relative;width:",[0,595],"}\n.",[1],"cont .",[1],"top.",[1],"data-v-4b799ede{background-color:#fff;border-radius:",[0,40],";bottom:0;height:",[0,225],";left:0;position:absolute;width:",[0,595],"}\n.",[1],"cont .",[1],"backdrop.",[1],"data-v-4b799ede{align-items:center;display:flex;flex-direction:column;left:50%;position:absolute;top:",[0,0],";-webkit-transform:translateX(-50%);transform:translateX(-50%);z-index:1}\n.",[1],"cont .",[1],"backdrop wx-image.",[1],"data-v-4b799ede{height:",[0,160],";width:",[0,160],"}\n.",[1],"cont .",[1],"backdrop wx-text.",[1],"data-v-4b799ede{color:#535353;font-size:",[0,38],"}\n.",[1],"weixuanzhong.",[1],"data-v-4b799ede{color:#f07133}\n.",[1],"cu-btn.",[1],"data-v-4b799ede{background:none}\n.",[1],"body-view.",[1],"data-v-4b799ede{padding-bottom:",[0,40],"}\n.",[1],"fills.",[1],"data-v-4b799ede{color:#42d068!important}\n.",[1],"Fabulous.",[1],"data-v-4b799ede{font-size:18px}\n.",[1],"banner-view.",[1],"data-v-4b799ede{height:",[0,560],"}\n.",[1],"banner-view wx-image.",[1],"data-v-4b799ede{height:100%;width:100%}\n.",[1],"news-body.",[1],"data-v-4b799ede{background:#fdfdfd;padding:",[0,40],"}\n.",[1],"news-body .",[1],"title.",[1],"data-v-4b799ede{font-size:",[0,38],";font-weight:800;margin-bottom:",[0,20],";margin-top:",[0,13],"}\n.",[1],"news-body .",[1],"desc-info.",[1],"data-v-4b799ede{color:#b8b8b8;display:flex;font-size:",[0,24],";justify-content:space-between;margin-bottom:",[0,40],"}\n.",[1],"news-body .",[1],"desc-info .",[1],"time.",[1],"data-v-4b799ede{flex:1}\n.",[1],"news-body .",[1],"desc-info .",[1],"info-right.",[1],"data-v-4b799ede{margin-left:",[0,20],"}\n.",[1],"news-body .",[1],"desc-info .",[1],"info-right .",[1],"cuIcon.",[1],"data-v-4b799ede{margin-right:",[0,5],"}\n.",[1],"news-body .",[1],"news-content.",[1],"data-v-4b799ede{color:#7d7d7d;font-size:",[0,28],";padding-bottom:",[0,106],"}\nwx-rich-text .",[1],"richImg.",[1],"data-v-4b799ede{height:auto!important;max-height:100%;max-width:100%;vertical-align:middle;width:auto!important}\n.",[1],"news-footer.",[1],"data-v-4b799ede{align-items:center;background:#fff;bottom:0;display:flex;height:",[0,106],";justify-content:space-around;left:0;position:fixed;width:100%}\n.",[1],"news-footer wx-button.",[1],"data-v-4b799ede{border:none;margin-left:",[0,20],";width:",[0,160],"}\n.",[1],"news-footer wx-button .",[1],"cuIcon.",[1],"data-v-4b799ede{margin-right:",[0,5],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pagesCommon/newsDetail/newsDetail.wxss:1:2201)",{path:"./pagesCommon/newsDetail/newsDetail.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pagesCommon/newsDetail/newsDetail.wxml'] = [ $gwx1, './pagesCommon/newsDetail/newsDetail.wxml' ];
		else __wxAppCode__['pagesCommon/newsDetail/newsDetail.wxml'] = $gwx1( './pagesCommon/newsDetail/newsDetail.wxml' );
				__wxAppCode__['pagesCommon/register/register.wxss'] = setCssToHead(["wx-button[disabled].",[1],"data-v-8989d19e,wx-button[disabled].",[1],"data-v-8989d19e:not([type]){background-color:#86f78b;border:none;color:#fff}\n.",[1],"register.",[1],"data-v-8989d19e{height:",[0,974],";padding:",[0,30],"}\n.",[1],"content.",[1],"data-v-8989d19e{border-radius:",[0,40],";box-shadow:0 0 8px #ebebeb;height:100%;padding:",[0,0]," ",[0,45],"}\n.",[1],"flex-sub.",[1],"data-v-8989d19e{align-items:center;display:flex}\n.",[1],"flex-sub wx-input.",[1],"data-v-8989d19e{flex:1}\n.",[1],"flex.",[1],"data-v-8989d19e{align-items:center;border-bottom:",[0,3]," solid #e5e5e5}\n.",[1],"title.",[1],"data-v-8989d19e{color:#434343;font-size:",[0,28],"}\n.",[1],"clearphone.",[1],"data-v-8989d19e{font-size:",[0,41],";margin-right:",[0,20],"}\n.",[1],"sendBtn.",[1],"data-v-8989d19e{background:#6ecc73;border-radius:",[0,22],";color:#fff;font-size:",[0,26],";height:",[0,45],";line-height:",[0,45],";text-align:center;width:",[0,182.4],"}\n.",[1],"logo.",[1],"data-v-8989d19e{align-items:center;display:flex;justify-content:center;padding:",[0,60]," 0}\n.",[1],"logo wx-image.",[1],"data-v-8989d19e{height:",[0,102],";width:",[0,102],"}\n.",[1],"total.",[1],"data-v-8989d19e{align-items:center;color:#222333;display:flex;font-size:",[0,50],";justify-content:center;margin-bottom:",[0,60],";text-align:center}\n.",[1],"total wx-image.",[1],"data-v-8989d19e{height:",[0,40],";margin-left:",[0,10],";width:",[0,228],"}\n.",[1],"button-line.",[1],"data-v-8989d19e{display:flex;justify-content:space-between;margin-top:",[0,60],"}\n.",[1],"button-line wx-button.",[1],"data-v-8989d19e{border-radius:",[0,40],";width:48%}\n.",[1],"login-form.",[1],"data-v-8989d19e{padding:",[0,40]," 0}\n.",[1],"login-form wx-input.",[1],"data-v-8989d19e{height:",[0,76],"}\n.",[1],"login-form .",[1],"error-info.",[1],"data-v-8989d19e{color:#e04b28;height:",[0,60],"}\n.",[1],"tip.",[1],"data-v-8989d19e{color:#9a9a9a}\n.",[1],"link.",[1],"data-v-8989d19e{text-decoration:underline}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pagesCommon/register/register.wxss:1:1307)",{path:"./pagesCommon/register/register.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pagesCommon/register/register.wxml'] = [ $gwx1, './pagesCommon/register/register.wxml' ];
		else __wxAppCode__['pagesCommon/register/register.wxml'] = $gwx1( './pagesCommon/register/register.wxml' );
				__wxAppCode__['pagesCommon/sixthNotice/sixthNotice.wxss'] = setCssToHead([".",[1],"title-line.",[1],"data-v-51cdd22f{align-items:center;display:flex;justify-content:space-between;padding:0 ",[0,40],"}\n.",[1],"title-line .",[1],"title.",[1],"data-v-51cdd22f{font-size:",[0,28],";font-weight:600}\n.",[1],"message-view.",[1],"data-v-51cdd22f{padding:",[0,40],"}\n.",[1],"message-view .",[1],"image-view.",[1],"data-v-51cdd22f{height:",[0,290],"}\n.",[1],"message-view .",[1],"image-view wx-image.",[1],"data-v-51cdd22f{height:100%;width:100%}\n.",[1],"message-view .",[1],"message-block.",[1],"data-v-51cdd22f{color:#9c9c9c}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pagesCommon/sixthNotice/sixthNotice.wxss:1:300)",{path:"./pagesCommon/sixthNotice/sixthNotice.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pagesCommon/sixthNotice/sixthNotice.wxml'] = [ $gwx1, './pagesCommon/sixthNotice/sixthNotice.wxml' ];
		else __wxAppCode__['pagesCommon/sixthNotice/sixthNotice.wxml'] = $gwx1( './pagesCommon/sixthNotice/sixthNotice.wxml' );
				__wxAppCode__['pagesCommon/verifyIdCard/verifyIdCard.wxss'] = setCssToHead([".",[1],"logo{align-items:center;display:flex;justify-content:center;padding:",[0,60]," 0}\n.",[1],"logo wx-image{height:",[0,30],";width:",[0,180],"}\n.",[1],"total{font-size:",[0,50],";margin-bottom:",[0,60],";text-align:center}\n.",[1],"button-line{margin-top:",[0,100],"}\n.",[1],"login-form{padding:",[0,40],"}\n.",[1],"login-form wx-input{border:",[0,2]," solid #cacaca;height:",[0,76],";padding:0 ",[0,20],"}\n.",[1],"login-form .",[1],"error-info{color:#e04b28;height:",[0,60],"}\n.",[1],"tip{color:#9a9a9a}\n.",[1],"check-block .",[1],"link,.",[1],"link{text-decoration:underline}\n.",[1],"check-block .",[1],"link{font-weight:500}\n.",[1],"check-block{align-items:center;color:#626262;display:flex;font-size:",[0,22],";line-height:",[0,28],";padding-bottom:",[0,20],";padding-left:",[0,30],"}\n.",[1],"check-block wx-text{background-color:#fff;color:#626262;font-size:",[0,22],";padding-left:",[0,20],"}\n.",[1],"check-block .",[1],"link{color:#379e2b}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pagesCommon/verifyIdCard/verifyIdCard.wxss:1:609)",{path:"./pagesCommon/verifyIdCard/verifyIdCard.wxss"});
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pagesCommon/verifyIdCard/verifyIdCard.wxml'] = [ $gwx1, './pagesCommon/verifyIdCard/verifyIdCard.wxml' ];
		else __wxAppCode__['pagesCommon/verifyIdCard/verifyIdCard.wxml'] = $gwx1( './pagesCommon/verifyIdCard/verifyIdCard.wxml' );
		 
     ;var __subPageFrameEndTime__ = Date.now() 	 