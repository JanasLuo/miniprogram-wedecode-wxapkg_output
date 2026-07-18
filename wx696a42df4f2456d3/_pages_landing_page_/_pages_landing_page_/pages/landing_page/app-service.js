/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx27=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx27:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx27 || [];
function gz$gwx27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_1)return __WXML_GLOBAL__.ops_cached.$gwx27_1
__WXML_GLOBAL__.ops_cached.$gwx27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx27_1);return __WXML_GLOBAL__.ops_cached.$gwx27_1
}
function gz$gwx27_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_2)return __WXML_GLOBAL__.ops_cached.$gwx27_2
__WXML_GLOBAL__.ops_cached.$gwx27_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-landing-page'])
Z([[7],[3,'anonymousState__temp9']])
Z([[7],[3,'$compid__3462']])
Z([3,'p-landing-page-scroll '])
Z([1,true])
Z([[7],[3,'anonymousState__temp10']])
Z([[7],[3,'images']])
Z([3,'index'])
Z([3,'img'])
Z([[7],[3,'loopArray1244']])
Z([3,'$LS__temp12'])
Z([3,'handleLongPress'])
Z([3,'p-landing-page-image-container'])
Z([[6],[[7],[3,'img']],[3,'$compid__3461']])
Z([[6],[[7],[3,'img']],[3,'$LS__temp16']])
Z([3,'__index1'])
Z([3,'link'])
Z([[6],[[7],[3,'img']],[3,'$AC__186']])
Z([3,'id'])
Z([3,'$AF1'])
Z([3,'p-landing-page-link'])
Z([[6],[[7],[3,'link']],[3,'_$indexKey2']])
Z([3,'this'])
Z([[6],[[7],[3,'link']],[3,'$LS__temp20']])
Z([[2,'==='],[[6],[[7],[3,'link']],[3,'hotspotType']],[1,3]])
Z([[2,'==='],[[6],[[7],[3,'images']],[3,'length']],[1,0]])
Z([[7],[3,'$compid__3463']])
Z([[7],[3,'showLandingModal']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderLandingModal'])
Z([[7],[3,'showDefaultPage']])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderOverDefaultPage'])
Z([[7],[3,'showJoinCommunityModal']])
Z([[10],[[7],[3,'anonymousState__temp3']]])
Z([3,'renderJoinWeChatCommunity'])
Z([[7],[3,'showReceiveModal']])
Z([[10],[[7],[3,'anonymousState__temp4']]])
Z([3,'renderReceiveModal'])
Z([[10],[[7],[3,'anonymousState__temp5']]])
Z([3,'renderNewYearShareModal'])
Z([[10],[[7],[3,'anonymousState__temp6']]])
Z([3,'renderShowNewYearModall'])
Z([[7],[3,'showPasswordModal']])
Z([[10],[[7],[3,'anonymousState__temp7']]])
Z([3,'renderPasswordModal'])
Z([[7],[3,'showNewYearReceiverModal']])
Z([[10],[[7],[3,'anonymousState__temp8']]])
Z([3,'renderShowNewYearReceiverModal'])
Z(z[30])
Z([[7],[3,'$compid__3464']])
Z([3,'modal_box'])
Z([3,'coupon_box-body'])
Z(z[5])
Z([[7],[3,'anonymousState__temp24']])
Z([[7],[3,'modalDate']])
Z([3,'_anonIdx2'])
Z([3,'e'])
Z([[7],[3,'loopArray1245']])
Z([3,'name'])
Z([[6],[[7],[3,'e']],[3,'threshold']])
Z([[2,'>'],[[6],[[7],[3,'modalDate']],[3,'length']],[1,2]])
Z(z[62])
Z(z[46])
Z([[7],[3,'$compid__3465']])
Z([[2,'&&'],[[7],[3,'passphraseConfig']],[[6],[[7],[3,'passphraseConfig']],[3,'passphraseImageUrl']]])
Z(z[36])
Z([[7],[3,'$compid__3466']])
Z([[7],[3,'$compid__3467']])
Z(z[39])
Z([[7],[3,'$compid__3468']])
Z(z[41])
Z([[7],[3,'$compid__3469']])
Z([3,'new_year_share'])
Z([[7],[3,'shareImgUrl']])
Z([[7],[3,'shareOpenIs']])
Z(z[43])
Z([[7],[3,'$compid__3470']])
Z([3,'show_new_year_receiver'])
Z([[7],[3,'popImgUrl']])
Z(z[76])
Z(z[49])
Z([[7],[3,'$compid__3471']])
Z(z[76])
Z(z[33])
Z([3,'renderDefaultPage'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_2);return __WXML_GLOBAL__.ops_cached.$gwx27_2
}
__WXML_GLOBAL__.ops_set.$gwx27=z;
__WXML_GLOBAL__.ops_init.$gwx27=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/landing_page/blindPay/index.wxml','./pages/landing_page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["renderLandingModal"]=function(e,s,r,gg){
var z=gz$gwx27_2()
var b=x[1]+':renderLandingModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/landing_page/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',51,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',52,e,s,gg)
var fE=_mz(z,'scroll-view',['class',53,'scrollY',1,'style',2],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,56,e,s,gg)){cF.wxVkey=1
var oH=_v()
_(cF,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
if(_oz(z,61,lK,oJ,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
return aL
}
oH.wxXCkey=2
_2z(z,59,cI,e,s,gg,oH,'e','_anonIdx2','name')
}
var hG=_v()
_(fE,hG)
if(_oz(z,62,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,63,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["renderPasswordModal"]=function(e,s,r,gg){
var z=gz$gwx27_2()
var b=x[1]+':renderPasswordModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/landing_page/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',65,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,66,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["renderJoinWeChatCommunity"]=function(e,s,r,gg){
var z=gz$gwx27_2()
var b=x[1]+':renderJoinWeChatCommunity'
r.wxVkey=b
gg.f=$gdc(f_["./pages/landing_page/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',68,e,s,gg)
var xC=_n('heytea-image')
_rz(z,xC,'compid',69,e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["renderReceiveModal"]=function(e,s,r,gg){
var z=gz$gwx27_2()
var b=x[1]+':renderReceiveModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/landing_page/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',71,e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["renderNewYearShareModal"]=function(e,s,r,gg){
var z=gz$gwx27_2()
var b=x[1]+':renderNewYearShareModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/landing_page/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',73,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',74,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,75,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,76,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["renderShowNewYearModall"]=function(e,s,r,gg){
var z=gz$gwx27_2()
var b=x[1]+':renderShowNewYearModall'
r.wxVkey=b
gg.f=$gdc(f_["./pages/landing_page/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',78,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',79,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,80,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,81,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["renderShowNewYearReceiverModal"]=function(e,s,r,gg){
var z=gz$gwx27_2()
var b=x[1]+':renderShowNewYearReceiverModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/landing_page/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_n('ht-modal')
_rz(z,oB,'compid',83,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,84,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["renderOverDefaultPage"]=function(e,s,r,gg){
var z=gz$gwx27_2()
var b=x[1]+':renderOverDefaultPage'
r.wxVkey=b
gg.f=$gdc(f_["./pages/landing_page/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[1]]["renderDefaultPage"]=function(e,s,r,gg){
var z=gz$gwx27_2()
var b=x[1]+':renderDefaultPage'
r.wxVkey=b
gg.f=$gdc(f_["./pages/landing_page/index.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx27_2()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var aL=_n('login-wrapper')
_rz(z,aL,'compid',3,e,s,gg)
var tM=_mz(z,'scroll-view',['class',4,'scrollY',1,'style',2],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,7,e,s,gg)){eN.wxVkey=1
var oP=_v()
_(eN,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_mz(z,'view',['bindlongpress',12,'class',1],[],fS,oR,gg)
var cW=_mz(z,'heytea-image',['compid',14,'id',1],[],fS,oR,gg)
_(oV,cW)
var oX=_v()
_(oV,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_mz(z,'view',['bindtap',20,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'style',4],[],t1,aZ,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,25,t1,aZ,gg)){x5.wxVkey=1
}
x5.wxXCkey=1
_(e2,o4)
return e2
}
oX.wxXCkey=2
_2z(z,18,lY,fS,oR,gg,oX,'link','__index1','id')
_(cT,oV)
return cT
}
oP.wxXCkey=4
_2z(z,10,xQ,e,s,gg,oP,'img','index','$LS__temp12')
}
var bO=_v()
_(tM,bO)
if(_oz(z,26,e,s,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
eN.wxXCkey=3
bO.wxXCkey=1
_(aL,tM)
_(fE,aL)
var o6=_n('loading')
_rz(z,o6,'compid',27,e,s,gg)
_(fE,o6)
var cF=_v()
_(fE,cF)
if(_oz(z,28,e,s,gg)){cF.wxVkey=1
var f7=_v()
_(cF,f7)
var c8=_oz(z,30,e,s,gg)
var h9=_gd(x[1],c8,e_,d_)
if(h9){
var o0=_1z(z,29,e,s,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[1],1,1189)
}
var hG=_v()
_(fE,hG)
if(_oz(z,31,e,s,gg)){hG.wxVkey=1
var cAB=_v()
_(hG,cAB)
var oBB=_oz(z,33,e,s,gg)
var lCB=_gd(x[1],oBB,e_,d_)
if(lCB){
var aDB=_1z(z,32,e,s,gg) || {}
var cur_globalf=gg.f
cAB.wxXCkey=3
lCB(aDB,aDB,cAB,gg)
gg.f=cur_globalf
}
else _w(oBB,x[1],1,1312)
}
var oH=_v()
_(fE,oH)
if(_oz(z,34,e,s,gg)){oH.wxVkey=1
var tEB=_v()
_(oH,tEB)
var eFB=_oz(z,36,e,s,gg)
var bGB=_gd(x[1],eFB,e_,d_)
if(bGB){
var oHB=_1z(z,35,e,s,gg) || {}
var cur_globalf=gg.f
tEB.wxXCkey=3
bGB(oHB,oHB,tEB,gg)
gg.f=cur_globalf
}
else _w(eFB,x[1],1,1446)
}
var cI=_v()
_(fE,cI)
if(_oz(z,37,e,s,gg)){cI.wxVkey=1
var xIB=_v()
_(cI,xIB)
var oJB=_oz(z,39,e,s,gg)
var fKB=_gd(x[1],oJB,e_,d_)
if(fKB){
var cLB=_1z(z,38,e,s,gg) || {}
var cur_globalf=gg.f
xIB.wxXCkey=3
fKB(cLB,cLB,xIB,gg)
gg.f=cur_globalf
}
else _w(oJB,x[1],1,1578)
}
var hMB=_v()
_(fE,hMB)
var oNB=_oz(z,41,e,s,gg)
var cOB=_gd(x[1],oNB,e_,d_)
if(cOB){
var oPB=_1z(z,40,e,s,gg) || {}
var cur_globalf=gg.f
hMB.wxXCkey=3
cOB(oPB,oPB,hMB,gg)
gg.f=cur_globalf
}
else _w(oNB,x[1],1,1667)
var lQB=_v()
_(fE,lQB)
var aRB=_oz(z,43,e,s,gg)
var tSB=_gd(x[1],aRB,e_,d_)
if(tSB){
var eTB=_1z(z,42,e,s,gg) || {}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[1],1,1753)
var oJ=_v()
_(fE,oJ)
if(_oz(z,44,e,s,gg)){oJ.wxVkey=1
var bUB=_v()
_(oJ,bUB)
var oVB=_oz(z,46,e,s,gg)
var xWB=_gd(x[1],oVB,e_,d_)
if(xWB){
var oXB=_1z(z,45,e,s,gg) || {}
var cur_globalf=gg.f
bUB.wxXCkey=3
xWB(oXB,oXB,bUB,gg)
gg.f=cur_globalf
}
else _w(oVB,x[1],1,1876)
}
var lK=_v()
_(fE,lK)
if(_oz(z,47,e,s,gg)){lK.wxVkey=1
var fYB=_v()
_(lK,fYB)
var cZB=_oz(z,49,e,s,gg)
var h1B=_gd(x[1],cZB,e_,d_)
if(h1B){
var o2B=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
fYB.wxXCkey=3
h1B(o2B,o2B,fYB,gg)
gg.f=cur_globalf
}
else _w(cZB,x[1],1,2010)
}
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
_(oD,fE)
}
oD.wxXCkey=1
oD.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/landing_page/blindPay/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/landing_page/blindPay/index.wxml'] = [$gwx27, './pages/landing_page/blindPay/index.wxml'];else __wxAppCode__['pages/landing_page/blindPay/index.wxml'] = $gwx27( './pages/landing_page/blindPay/index.wxml' );
		__wxAppCode__['pages/landing_page/index.json'] = {"usingComponents":{"login-wrapper":"../../components/login_wrapper/index","heytea-image":"../../components/heyteaImage/index","loading":"../../components/loading/index","ht-modal":"../../components/modal/modal"},"enablePullDownRefresh":true,"navigationBarTitleText":"","disableScroll":true,"allowsBounceVertical":"NO"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/landing_page/index.wxml'] = [$gwx27, './pages/landing_page/index.wxml'];else __wxAppCode__['pages/landing_page/index.wxml'] = $gwx27( './pages/landing_page/index.wxml' );
	
	__wxRoute = 'pages/landing_page/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/landing_page/index.js';	define("pages/landing_page/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[533],{1618:function(e,a,t){t(456)},1619:function(e,a,t){},3421:function(e,a,t){t.r(a),t(1618),a=t(1);var n=t.n(a),o=(a=t(16),t.n(a)),r=(a=t(2),t.n(a)),i=(a=t(8),t.n(a)),s=(a=t(5),t.n(a)),c=(a=t(6),a=t.n(a),t(3)),u=t.n(c),p=(c=t(9),t.n(c)),d=(c=t(7),c=t.n(c),t(15)),l=t(0),g=t.n(l),m=t(50),h=t(52),_=t(168),f=t(28),v=t(10),b=t(14),w=t(4),y=t(13),k=t(44),S=t(138),$=t(20),I=t(36),P=t(45),x=t(73),M=t(18),D=t(12),A=t(19),C=t(11),O=t(47),T=t(46),U=t(41),F=t(21),z=(t(1619),t(33)),j=t.n(z),N=w.c.routes,B=w.c.hosts.cdn,L=k.b.isIOS,R=function(e){return 4<=String(e).replace(".","").length||Number.isNaN(+e)?"size-small":""};function Y(){var e,a,t=this;s()(this,Y);for(var n,c,p,d,l=arguments.length,f=Array(l),k=0;k<l;k++)f[k]=arguments[k];return(a=e=u()(this,(a=Y.__proto__||Object.getPrototypeOf(Y)).call.apply(a,[this].concat(f)))).$usedState=["anonymousState__temp9","anonymousState__temp10","anonymousState__temp21","anonymousState__temp22","anonymousState__temp23","loopArray1244","$compid__3462","$compid__3463","images","id","backgroundImgUrl","showLandingModal","anonymousState__temp","showDefaultPage","anonymousState__temp2","showJoinCommunityModal","anonymousState__temp3","showReceiveModal","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","showPasswordModal","anonymousState__temp7","showNewYearReceiverModal","anonymousState__temp8","landingPageData","receiveCod","defaultPageType","yRatio","modalDate","loading","showNewYearModal","showNewYearShareModal","newYearLandingIs","password","popImgUrl","shareImgUrl","receivePopImgUrl","communityType","resMainData","__fn_apply","user","shoppingBagStore"],e.config={enablePullDownRefresh:!0,navigationBarTitleText:"",disableScroll:!0,allowsBounceVertical:"NO"},e.componentDidShow=i()(r.a.mark((function a(){return r.a.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,e.fetchData();case 2:case"end":return a.stop()}}),a,t)}))),e.showBurialPoint=function(a){var t=g.a.getLaunchOptionsSync().scene,n=void 0===(n=(a=a||{}).id)?0:n,o=(a=void 0===(a=a.wechatAdId)?"":a,e.$router.params),r=void 0===(r=o.id)?0:r,i=0;if(o.indexBanner||o.homeBanner)i=5;else switch(t){case 1045:i=1;break;case 1058:i=2;break;case 1011:i=3;break;case 1065:i=4;break;case 1036:i=6;break;case 1007:i=7;break;case 1008:i=8;break;default:i=0}y.a.postUserBase({type:"show",eventId:"8.183.1.1",data:{page_id:r,sub_page_id:n,advertising_id:a,source_scene:i}})},e.setTitle=(d=i()(r.a.mark((function e(a){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a){e.next=2;break}return e.abrupt("return");case 2:return e.next=4,g.a.setNavigationBarTitle({title:a});case 4:case"end":return e.stop()}}),e,t)}))),function(e){return d.apply(this,arguments)}),e.fetchData=i()(r.a.mark((function a(){var n,o,i,s,c,u,p,d,l,h,_,f;return r.a.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=void 0===(n=e.$router.params.id)?"0":n,a.prev=1,a.next=4,Object(O.B)();case 4:if(a.t0=a.sent,a.t0){a.next=7;break}a.t0={};case 7:return i=void 0===(i=(i=a.t0).data.is_guest)||i,a.next=12,Object(m.r)({landingPackageId:Number(n),is_guest:i});case 12:if(a.t1=a.sent,a.t1){a.next=15;break}a.t1={};case 15:e.setState({resMainData:o=a.t1}),0===o.code&&o.data?(c=void 0!==(c=(i=o.data).shareOpenIs)&&c,p=(u=(s=i.landingPageInfo)||{}).pageName,d=u.active,l=u.status,h=void 0===(h=u.images)?[]:h,_=(u.popImgConfig||{}).shareImgUrl,e.setTitle(p=void 0===p?"":p),f=!1,h&&h.forEach((function(e){e.links&&e.links.forEach((function(e){2===e.hotspotType&&(f=!0)}))})),c?g.a.showShareMenu({withShareTicket:!0}):g.a.hideShareMenu(),0===l?(e.setState({landingPageData:o.data,showDefaultPage:1!==d,yRatio:Array.isArray(h)?Array(h.length).fill(e.xRatio):[],loading:!!(e.state.loading&&h&&h.length)},(function(){f&&setTimeout((function(){return e.observerCouponPackage(o.data)}),100),_&&e.downloadFile(_).then((function(a){a&&(e.shareImageTempFilePath=a)}))})),e.showBurialPoint(s)):e.setState({showDefaultPage:!0,defaultPageType:6===l?2:1,loading:!1})):(g.a.hideShareMenu(),e.setState(o.code<=600?{loading:!1,resMainData:{code:500001,data:null}}:{loading:!1,showDefaultPage:!0})),a.next=24;break;case 20:a.prev=20,a.t2=a.catch(1),e.setState({loading:!1,showDefaultPage:!0});case 24:case"end":return a.stop()}}),a,t,[[1,20]])}))),e.backHomeAction=i()(r.a.mark((function e(){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,g.a.switchTab({url:w.c.routes.menu});case 2:case"end":return e.stop()}}),e,t)}))),e.handlerHotSpotClickAction=(p=i()(r.a.mark((function a(n){var o,s,c,u,p,d,l,m,h;return r.a.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:o=n.linkUrl,s=n.appId,h=n.linkModel,c=n.hotspotType,u=(p=e.props).user.checkLoginPipeline,p=p.user.isGuest,d=function(){"欢聚套餐"===o?g.a.reLaunch({url:N.menu+"?menuIndex=1"}):[N.home,N.index,N.code,N.my].includes(o)?g.a.switchTab({url:o}):g.a.navigateTo({url:o})},l=function(){_.a.navigateToMiniProgram({appId:s,path:o||"",envVersion:"release"})},m=(()=>{var e=i()(r.a.mark((function e(){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,g.a.navigateTo({url:w.c.routes.webview+"?url="+encodeURIComponent(o)});case 2:case"end":return e.stop()}}),e,t)})));return function(){return e.apply(this,arguments)}})(),1!==c?a.next=20:(a.t0=h,a.next=1===a.t0?9:2===a.t0?11:3===a.t0?13:16);break;case 9:return d(),a.abrupt("break",18);case 11:return l(),a.abrupt("break",18);case 13:return a.next=15,m();case 15:return a.abrupt("break",18);case 16:return d(),a.abrupt("break",18);case 18:a.next=21;break;case 20:2===c&&(p?(e.ifHotSpot=!0,u({triggerPath:N.landingPage,loginCallBack:function(){e.getDiscountCoupon()}})):e.getDiscountCoupon());case 21:y.a.postUserBase({type:"click",eventId:"8.183.1.4",data:{page_id:void 0===(h=e.$router.params.id)?"0":h,hotspot:1===c?2:1,if_hotspot:e.ifHotSpot}});case 23:case"end":return a.stop()}}),a,t)}))),function(e){return p.apply(this,arguments)}),e.downloadFile=function(e){return new Promise((function(a){g.a.downloadFile({url:e,success(e){a(200===e.statusCode?e.tempFilePath:null)},fail(){a(null)}})}))},e.onSaveImageFile=(c=i()(r.a.mark((function e(a){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(C.e)(a);case 2:D.a.showToast(e.sent?{title:"已保存到相册，快去分享吧"}:{title:"请点击右上角【...】-【设置】中打开相册权限"});case 4:case"end":return e.stop()}}),e,t)}))),function(e){return c.apply(this,arguments)}),e.handleLongPress=function(){var a=(e.state.landingPageData.landingPageInfo||{}).id,t=e.$router.params.id;y.a.postUserBase({type:"click",eventId:"8.313.3.1",data:{page_id:void 0===t?0:t,sub_page_id:void 0===a?0:a}})},e.handlePasswordModalClose=function(){e.setState({showPasswordModal:!1,password:""})},e.handlePasswordConfirm=function(){e.getDiscountCoupon()},e.openShowNewYearModall=function(){var a,t;e.setState({showNewYearShareModal:!0,showNewYearModal:!1}),y.a.postUserBase({type:"click",eventId:"8.303.5.1",data:{page_id:a=void 0===(a=e.$router.params.id)?0:a,sub_page_id:t=void 0===(t=(e.state.landingPageData.landingPageInfo||{}).id)?0:t}}),y.a.postUserBase({type:"show",eventId:"8.303.5.3",data:{page_id:a,sub_page_id:t}})},e.openShowNewYearReceiverModal=function(){var a,t;e.setState({showNewYearShareModal:!0,showNewYearReceiverModal:!1}),y.a.postUserBase({type:"click",eventId:"8.303.5.2",data:{page_id:a=void 0===(a=e.$router.params.id)?0:a,sub_page_id:t=void 0===(t=(e.state.landingPageData.landingPageInfo||{}).id)?0:t}}),y.a.postUserBase({type:"show",eventId:"8.303.5.3",data:{page_id:a,sub_page_id:t}})},e.shareBuriedPoint=function(){var a=e.$router.params.id,t=(e.state.landingPageData.landingPageInfo||{}).id;y.a.postUserBase({type:"click",eventId:"8.303.5.4",data:{page_id:void 0===a?0:a,sub_page_id:void 0===t?0:t}})},e.closeShowNewYearModall=function(){var a=e.$router.params.id,t=(e.state.landingPageData.landingPageInfo||{}).id;y.a.postUserBase({type:"click",eventId:"8.183.1.10",data:{page_id:void 0===a?0:a,sub_page_id:void 0===t?0:t}}),e.setState({showNewYearModal:!1})},e.subscriptionDiscountCoupon=i()(r.a.mark((function a(){var n;return r.a.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,Object(h.b)(S.a.coupon);case 2:n=a.sent,Object(h.f)(S.a.coupon,{type:"complete",func:(()=>{var a=i()(r.a.mark((function a(o){var i;return r.a.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:i=n.filter((function(e){return"accept"===o[e]})),e.skipDiscountCoupon(),0<i.length&&Object(x.d)({templateId:i});case 4:case"end":return a.stop()}}),a,t)})));return function(e){return a.apply(this,arguments)}})()},n);case 5:case"end":return a.stop()}}),a,t)}))),e.setIsEnter=function(){var e=g.a.getStorageSync("routeParams")||{};g.a.setStorage({key:"routeParams",data:o()({},e,{isEnter:1})})},e.locationAuth=(n=i()(r.a.mark((function e(a){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(T.b)({isAgreeLocation:a});case 2:return e.abrupt("return",e.sent);case 4:case"end":return e.stop()}}),e,t)}))),function(e){return n.apply(this,arguments)}),e.getUserLocation=i()(r.a.mark((function a(){var n;return r.a.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,g.a.getSetting();case 2:if(n=!0===(n=((n=a.sent)||{}).authSetting)["scope.userLocation"]||!0===n.location)return a.next=8,e.locationAuth(n);a.next=10;break;case 8:return a.abrupt("return",n=a.sent);case 10:case"end":return a.stop()}}),a,t)}))),e.skipDiscountCoupon=i()(r.a.mark((function a(){var n,o,i,s,c,u,p,d,l,g,m,h,_,f,w,k,S;return r.a.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:n=1,o=N.index,i=void 0===(i=e.$router.params.id)?"0":i,u=(s=e.state).modalDate,s=void 0===(s=((s=s.landingPageData.landingPageInfo)||{}).id)?0:s,c=u.every((function(e){return 0===e.shopLimit})),p=u.every((function(e){return"100003"===e.appId})),u=u.every((function(e){return 2===e.useLimit})),p?(n=2,o=N.mallFusion,a.next=43):a.next=13;break;case 13:if(!c||!u){a.next=43;break}if(l=(d=(p=e.props).shoppingBagStore).setTakeawayData,g=d.isAutoMatchAddress,m=d.takeoutAddress,h=d.setChooseTakeawayShopVisible,f=v.a.getLang((f=void 0===(f=p.user)?b.a:f).lang,"index"),_=f.index_match_collect_shop,e.setIsEnter(),m){a.next=37;break}return a.next=21,e.getUserLocation();case 21:if(a.t0=a.sent,a.t0){a.next=24;break}a.t0={};case 24:return w=void 0===(w=(f=a.t0).latitude)?0:w,k=void 0===(k=f.longitude)?0:k,a.next=31,Object(U.d)({lng:k,lat:w,isDefaultShop:!0});case 31:S=a.sent,d.isAutoMatchAddress=!0,l(S),[U.a.hasLocationUnableDeliveryCityNoShop,U.a.hasLocationUnableDeliveryHasTakeawayShop,U.a.hasLocationUnableDeliveryNoTakeawayShop,U.a.noLocationHasAddress,U.a.noLocationNoAddress].includes(S.status)||setTimeout((function(){h(1===S.shopType)}),1e3),(S||{}).collection&&setTimeout((function(){D.a.showHeyTeaToast(_,2e3,"index")}),2e3);case 37:if(!g&&m)return M.b.tab(N.menu),a.abrupt("return");a.next=40;break;case 40:return Object(I.a)().setIndexTakeawayStatus(1),M.b.reset(N.menu),a.abrupt("return");case 43:F.e.takeoutAddress=null,M.b.tab(o),y.a.postUserBase({type:"click",eventId:"8.183.1.9",data:{page_id:i,trigger_page:n,sub_page_id:s}});case 46:case"end":return a.stop()}}),a,t)}))),e.loginFun=function(){var a=e.props,t=a.user.checkLoginPipeline;a.user.isGuest&&(e.ifHotSpot=!0,t({triggerPath:N.landingPage,loginCallBack:function(){e.fetchData()}}))},e.$AF0Map={},e.$AF1Map={},e.customComponents=["LoginWrapper","HeyteaImage","Loading","HtModal"],u()(e,a)}z=l.Component,c()(Y,z),a()(Y,[{key:"_constructor",value:function(e){var a=this;p()(Y.prototype.__proto__||Object.getPrototypeOf(Y.prototype),"_constructor",this).call(this,e),this.shareImageTempFilePath="",this.getDiscountCoupon=Object(P.a)(i()(r.a.mark((function e(){var t,n,o,i,s,c,u,p,d,l,h,_;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,i=(n=a.state).landingPageData.landingPageInfo,t=n.password,n=n.showPasswordModal,o=void 0===(o=(i=i||{}).id)?0:o,i=(i.popImgConfig||{}).customPopImgIs,s=void 0===(c=(u=a.$router.params).id)?0:c,c=void 0===(c=u.type)?"0":c,u=void 0===(u=u.inviterId)?void 0:u,a.isReceiving)return e.abrupt("return");e.next=7;break;case 7:return a.isReceiving=!0,e.next=10,Object(m.q)({id:Number(o),landingPackageId:Number(s),type:c,inviterId:u,passphrase:t.trim()});case 10:p=e.sent,a.isReceiving=!1,d=(_=p||{}).code,l=(_=_.data||{}).libraryInfoList,h=_.shareImgUrl,_=_.receivePopImgUrl,4001101!==Number(d)&&n&&a.handlePasswordModalClose(),e.t0=Number(d),e.next=0===e.t0?18:4001001===e.t0?21:4001002===e.t0?24:4001003===e.t0?26:4001004===e.t0||4001005===e.t0||4001006===e.t0?28:4001007===e.t0?31:4001102===e.t0?34:37;break;case 18:return i?(a.setState({showNewYearModal:!0}),setTimeout((function(){a.setState({modalDate:l})}),700)):l&&a.setState({modalDate:l,showLandingModal:!0}),y.a.postUserBase({type:"show",eventId:"8.183.1.8",data:{page_id:s,sub_page_id:o}}),e.abrupt("break",39);case 21:return g.a.showToast({title:p.message,icon:"none"}),a.setState({showDefaultPage:!0}),e.abrupt("break",39);case 24:return g.a.showToast({title:p.message,icon:"none"}),e.abrupt("break",39);case 26:return a.setState({showJoinCommunityModal:!0,communityType:1},(function(){y.a.postUserBase({type:"show",eventId:"8.183.1.5",data:{page_id:s}})})),e.abrupt("break",39);case 28:return a.setState(i?{showNewYearReceiverModal:!0,receiveCod:d,shareImgUrl:h,receivePopImgUrl:_}:{showReceiveModal:!0,receiveCod:d}),y.a.postUserBase({type:"show",eventId:"8.183.1.11",data:{page_id:s,sub_page_id:o}}),e.abrupt("break",39);case 31:return a.setState({showJoinCommunityModal:!0,communityType:2}),y.a.postUserBase({type:"show",eventId:"8.317.4.1",data:{page_id:s}}),e.abrupt("break",39);case 34:return a.setState({showPasswordModal:!0}),y.a.postUserBase({type:"show",eventId:"8.408.1.1",data:{id:s}}),e.abrupt("break",39);case 37:4001101===Number(d)&&a.setState({password:""}),g.a.showToast({title:p.message,icon:"none"});case 39:e.next=45;break;case 41:e.prev=41,e.t1=e.catch(0),a.isReceiving=!1;case 45:case"end":return e.stop()}}),e,a,[[0,41]])}))),300),this.uploadPost=Object(P.a)(i()(r.a.mark((function e(){var t,n,o;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=(t=((t=((o=((o=a.state.landingPageData)||{}).landingPageInfo)||{}).popImgConfig)||{}).shareImgUrl)||"",y.a.postUserBase({type:"click",eventId:"8.303.5.5",data:{page_id:n=void 0===(n=a.$router.params.id)?0:n,sub_page_id:o=void 0===(o=(o||{}).id)?0:o}}),a.shareImageTempFilePath)return a.onSaveImageFile(a.shareImageTempFilePath),e.abrupt("return");e.next=12;break;case 12:wx.downloadFile({url:t,success:(()=>{var e=i()(r.a.mark((function e(t){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a.onSaveImageFile(t.tempFilePath);case 1:case"end":return e.stop()}}),e,a)})));return function(a){return e.apply(this,arguments)}})()});case 13:case"end":return e.stop()}}),e,a)}))),300),this.enterTime=Date.now(),this.ifHotSpot=!1,this.isReceiving=!1,this.state={landingPageData:{},showDefaultPage:!1,showLandingModal:!1,showJoinCommunityModal:!1,showReceiveModal:!1,receiveCod:0,defaultPageType:1,yRatio:[],modalDate:[],loading:!0,showNewYearModal:!1,showNewYearShareModal:!1,showNewYearReceiverModal:!1,showPasswordModal:!1,newYearLandingIs:!1,password:"",popImgUrl:"",shareImgUrl:"",receivePopImgUrl:"",communityType:1,resMainData:null},this.xRatio=f.a.getSysInfo().windowWidth/375,this.pixelRatio=f.a.getSysInfo().pixelRatio,this.observer=null,this.$$refs=new g.a.RefsArray}},{key:"componentDidMount",value:function(){}},{key:"onPullDownRefresh",value:function(){this.fetchData()}},{key:"componentWillUnmount",value:function(){var e=g.a.getLaunchOptionsSync().scene,a=this.$router.params,t=void 0===(t=a.id)?"0":t,n=void 0===(n=(this.state.landingPageData.landingPageInfo||{}).wechatAdId)?"":n,o=0;if(a.indexBanner||a.homeBanner)o=5;else switch(e){case 1045:o=1;break;case 1058:o=2;break;case 1011:o=3;break;case 1065:o=4;break;case 1036:o=6;break;case 1007:o=7;break;case 1008:o=8;break;default:o=0}y.a.postUserBase({type:"leaving",eventId:"8.183.1.1",data:{page_id:t,enterTime:this.enterTime,leaveTime:Date.now(),source_scene:o,advertising_id:n}})}},{key:"observerCouponPackage",value:function(e){this.observer&&this.observer.disconnect();var a={},t=[a];a.observeAll=!0,t.unshift(null),this.observer=g.a.createIntersectionObserver.apply(null,t),this.observer&&this.observer.relativeTo(".p-landing-page-image-container").observe(".p-landing-page-link",(function(a){0<a.intersectionRatio&&y.a.postUserBase({type:"show",eventId:"8.183.1.4",data:{page_id:e.id}})}))}},{key:"onShareAppMessage",value:function(e){var a=(t=this.state).landingPageData,t=t.showNewYearShareModal,n=(a=a||{}).shareTitle,o=void 0===(o=a.shareInterfaceAli)?"":o,r=void 0===(r=a.shareInterfaceWechat)?"":r,i=a.id;return a=void 0===(a=(a.landingPageInfo||{}).id)?0:a,y.a.postUserBase({type:"click",eventId:"8.183.1.3",data:{page_id:i}}),"menu"===e.from&&y.a.postUserBase({type:"click",eventId:"8.303.5.6",data:{page_id:i,sub_page_id:a}}),t&&this.setState({showNewYearShareModal:!1}),{title:n||"下单免排队 外卖送上门",path:"pages/landing_page/index?id="+i,imageUrl:r||"",bgImgUrl:o||""}}},{key:"_createData",value:function(){var e=this,a=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),t=Object(l.genCompid)(a+"$compid__3462"),o=(t=n()(t,2))[0],s=(t=t[1],Object(l.genCompid)(a+"$compid__3463")),c=(s=n()(s,2))[0],u=(s=s[1],void 0===(u=this.$router.params.id)?"0":u),p=(S=this.__state).showDefaultPage,d=S.yRatio,g=S.showJoinCommunityModal,m=S.showReceiveModal,h=S.loading,_=S.showNewYearReceiverModal,v=S.showPasswordModal,b=S.resMainData,w=void 0===(w=(k=(k=S.landingPageData.landingPageInfo)||{}).backgroundImgUrl)?"":w,y=void 0===(k=k.images)?[]:k,k=S.showLandingModal?this._createLandingModalData(a+"cfbfzzzzzz")():null,S=p?this._createOverDefaultPageData(a+"cfbgzzzzzz")():null,$=(p=g?this._createJoinWeChatCommunityData(a+"cfbhzzzzzz")():null,g=m?this._createReceiveModalData(a+"cfbizzzzzz")():null,m=this._createNewYearShareModalData(a+"cfbjzzzzzz")(),this._createShowNewYearModallData(a+"cfcazzzzzz")()),I=(v=v?this._createPasswordModalData(a+"cfcbzzzzzz")():null,_=_?this._createShowNewYearReceiverModalData(a+"cfcczzzzzz")():null,Object(l.internal_inline_style)({})),P=Object(l.internal_inline_style)({}),x=0===y.length?{right:1}:null,M={transform:"translateY(-30px)"},D=B+"/img/landing_page/new_land_loading2.gif?v=2",A=y?y.map((function(t,o){var s=(t={$original:Object(l.internal_get_original)(t)}).$original.links,c=y?t.$original.pageId+o:null,u=y?Object(C.c)(t.$original.imgUrl,-1):null,p=y?"image-item-"+t.$original.sort:null,g=y?!L:null,m="cfcdz"+o,h=(e.$AF0Map[m]=function(a){var n=a.detail.width,r=(a=a.detail.height,f.a.getSysInfo().windowWidth),i=t.$original.imgHeight||667;n=Number(n)/r,r=Number(a)/n,d[o]=r/i,e.setState({yRatio:d.concat([]),loading:!1})},y?s.map((function(a,n){var s=(g=(a={$original:Object(l.internal_get_original)(a)}).$original).height,c=g.width,u=g.topSize,p=g.leftSize,g=g.hotspotType,m=(e.$AF1Map[n=`cfcez${o}-`+n]=i()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.handlerHotSpotClickAction(a.$original);case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),t,e)}))),y?Object(l.internal_inline_style)({height:s*e.xRatio+"px",width:c*e.xRatio+"px",top:u*d[o]+"px",left:p*e.xRatio+"px"}):null);return{height:s,width:c,topSize:u,leftSize:p,hotspotType:g,links:t.links,_$indexKey2:n,$LS__temp20:m,$original:a.$original}})):[]),_=Object(l.genCompid)(a+"cfcfzzzzzz"+o,!0),v=(_=n()(_,2))[0];return _=_[1],l.propsManager.set({showMenuByLongpress:!0,src:u,isConvert:g,mode:"widthFix",className:"p-landing-page-image-item",onClick:e.loginFun,onLoad:e.$AF0.bind(e,m)},_,v),{links:s,$LS__temp12:c,$LS__temp14:u,$LS__temp16:p,$LS__temp18:g,_$indexKey:m,$AC__186:h,$compid__3461:_,$original:t.$original}})):[];return l.propsManager.set({identityPath:N.landingPage,landingId:u,resMainData:b,onReLoad:this.fetchData},t,o),l.propsManager.set({style:M,loading:h,fixedUrl:D},s,c),Object.assign(this.__state,{anonymousState__temp9:I,anonymousState__temp10:P,anonymousState__temp21:x,anonymousState__temp22:M,anonymousState__temp23:D,loopArray1244:A,$compid__3462:t,$compid__3463:s,images:y,id:u,backgroundImgUrl:w,anonymousState__temp:k,anonymousState__temp2:S,anonymousState__temp3:p,anonymousState__temp4:g,anonymousState__temp5:m,anonymousState__temp6:$,anonymousState__temp7:v,anonymousState__temp8:_}),this.__state}},{key:"_createLandingModalData",value:function(e){var a=this;return function(){var t=Object(l.genCompid)(e+"$compid__3464"),o=(t=n()(t,2))[0],s=(t=t[1],void 0===(p=a.$router.params.id)?0:p),c=void 0===(d=(p=a.state).modalDate)?[]:d,u=void 0===(d=(p.landingPageData.landingPageInfo||{}).id)?0:d,p=Object(l.internal_inline_style)({height:1===c.length?Object(A.j)(196)+"px":2===c.length?Object(A.j)(358)+"px":Object(A.j)(462)+"px"}),d=2<c.length?Object(l.internal_inline_style)({height:"1px"}):null,g=(a.$AF2=function(){a.subscriptionDiscountCoupon()},0<c.filter((function(e){return"100003"!==e.appId})).length?"立即喝一杯":"去逛逛"),m=(a.$AF3=i()(r.a.mark((function e(){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Object(h.e)(S.a.coupon);case 2:a.setState({showLandingModal:!1},(function(){y.a.postUserBase({type:"click",eventId:"8.183.1.10",data:{page_id:s,sub_page_id:u}})}));case 3:case"end":return e.stop()}}),e,a)}))),c?c.map((function(e,a){e={$original:Object(l.internal_get_original)(e)};var t=[1,2,4,5,6].includes(e.$original.typeNum);return{showText:t,threshold:e.$original.threshold,$LS__temp26:c&&t?"coupon_txt_box "+R(e.$original.discountText):null,$LS__temp28:c?"coupon_count "+R(e.$original.discountText):null,$original:e.$original}})):[]);return l.propsManager.set({animationType:"slideBottom",transparent:!1,animationTime:.3,visible:!0,backgroundColor:"rgba(0, 0, 0, 0.7)"},t,o),{anonymousState__temp24:p,anonymousState__temp29:d,anonymousState__temp30:g,loopArray1245:m,$compid__3464:t,cdn:B,modalDate:c}}}},{key:"_createPasswordModalData",value:function(e){var a=this;return function(){var t,o=Object(l.genCompid)(e+"$compid__3465"),r=(o=n()(o,2))[0],i=(o=o[1],(t=a.state).password),s=t.showPasswordModal,c=(t=(void 0===(t=(void 0===(t=t.landingPageData.landingPageInfo)?{}:t).sendCoupon)?{}:t).passphraseConfig)&&t.passphraseImageUrl?Object(C.c)(t.passphraseImageUrl):null;return a.$AF4=function(e){return a.setState({password:e.detail.value})},l.propsManager.set({visible:s,backgroundColor:"rgba(0, 0, 0, 0.6)"},o,r),{anonymousState__temp31:c,$compid__3465:o,passphraseConfig:t,password:i,cdn:B}}}},{key:"_createJoinWeChatCommunityData",value:function(e){var a=this;return function(){var t=Object(l.genCompid)(e+"$compid__3466"),o=(t=n()(t,2))[0],r=(t=t[1],Object(l.genCompid)(e+"$compid__3467")),i=(r=n()(r,2))[0],s=(r=r[1],void 0===(u=a.$router.params.id)?0:u),c=a.state.communityType,u=(a.$AF5=function(){a.setState({showJoinCommunityModal:!1},(function(){y.a.postUserBase({type:"click",eventId:1===c?"8.183.1.7":"8.317.4.3",data:{page_id:s}})}))},Object(C.c)(1===c?"/img/landing_page/landing_community_bg5.png":"/img/landing_page/landing_community_bg4.png"));return a.$AF6=function(){y.a.postUserBase({type:"click",eventId:1===c?"8.183.1.6":"8.317.4.2",data:{page_id:s}}),M.b.to(N.communityQrcodePage+"?channelCode="+(1===c?"landing_chats":"landing_axi"))},l.propsManager.set({animationType:"slideBottom",transparent:!1,visible:!0,animationTime:.3,backgroundColor:"rgba(0, 0, 0, 0.7)"},t,o),l.propsManager.set({className:"community_modal_img",src:u},r,i),{anonymousState__temp32:u,$compid__3466:t,$compid__3467:r,communityType:c}}}},{key:"_createReceiveModalData",value:function(e){var a=this;return function(){var t,o=Object(l.genCompid)(e+"$compid__3468"),r=(o=n()(o,2))[0],i=(o=o[1],void 0===(t=a.$router.params.id)?"0":t),s=void 0===(c=(a.state.landingPageData.landingPageInfo||{}).id)?0:c,c="";return c=4001004===(t=a.state.receiveCod)?"每位贵宾只能领取1次入群福利":4001005===t?"活动期间，每天可领取1次":"每位贵宾只能领取1次",a.$AF7=function(){y.a.postUserBase({type:"click",eventId:"8.183.1.12",data:{page_id:i,sub_page_id:s}}),M.b.to(N.coupon)},a.$AF8=function(){a.setState({showReceiveModal:!1},(function(){y.a.postUserBase({type:"click",eventId:"8.183.1.13",data:{page_id:i,sub_page_id:s}})}))},l.propsManager.set({animationType:"slideBottom",transparent:!1,visible:!0,animationTime:.3,backgroundColor:"rgba(0, 0, 0, 0.7)"},o,r),{$compid__3468:o,cdn:B,receiveCod:t,text:c}}}},{key:"_createNewYearShareModalData",value:function(e){var a=this;return function(){var t=Object(l.genCompid)(e+"$compid__3469"),o=(t=n()(t,2))[0],r=(t=t[1],(s=a.state).showNewYearShareModal),i=void 0!==(i=(s=s.landingPageData||{}).shareOpenIs)&&i,s=((s.landingPageInfo||{}).popImgConfig||{}).shareImgUrl,c=(r=Object(l.internal_inline_style)({display:r?"block":"none"}),s?Object(C.c)(s):null),u=(a.$AF9=function(){a.setState({showNewYearShareModal:!1})},j()("new_year_share_btns",{"share-open":i}));return l.propsManager.set({animationType:"fade",transparent:!1,visible:!0,backgroundColor:"rgba(0, 0, 0, 0.8)"},t,o),{anonymousState__temp33:r,anonymousState__temp34:c,anonymousState__temp35:u,$compid__3469:t,shareImgUrl:s,cdn:B,shareOpenIs:i}}}},{key:"_createShowNewYearModallData",value:function(e){var a=this;return function(){var t=Object(l.genCompid)(e+"$compid__3470"),o=(t=n()(t,2))[0],r=(t=t[1],(s=a.state).showNewYearModal),i=(s=s.landingPageData||{}).landingPageInfo,s=s.shareOpenIs,c=(i=((i||{}).popImgConfig||{}).popImgUrl,r=Object(l.internal_inline_style)({display:r?"block":"none"}),i?Object(C.c)(i):null),u=j()("show_new_year_receiver_btns_btn",{"show_new_year_receiver_btns_btn-notShareOpen":!s});return a.$AF10=function(){a.subscriptionDiscountCoupon()},l.propsManager.set({animationType:"fade",transparent:!1,visible:!0,backgroundColor:"rgba(0, 0, 0, 0.8)"},t,o),{anonymousState__temp36:r,anonymousState__temp37:c,anonymousState__temp38:u,$compid__3470:t,popImgUrl:i,shareOpenIs:s}}}},{key:"_createShowNewYearReceiverModalData",value:function(e){var a=this;return function(){var t=Object(l.genCompid)(e+"$compid__3471"),o=(t=n()(t,2))[0],r=(t=t[1],void 0===(s=a.$router.params.id)?0:s),i=(s=a.state.landingPageData).landingPageInfo,s=s.shareOpenIs,c=void 0===(u=(i=i||{}).id)?0:u,u=(i=void 0===(u=(i.popImgConfig||{}).receiveLimitImgUrl)?"":u,Object(C.c)(i));return i=j()("show_new_year_receiver_btns_btn",{"show_new_year_receiver_btns_btn-notShareOpen":!s}),a.$AF11=function(){y.a.postUserBase({type:"click",eventId:"8.183.1.12",data:{page_id:r,sub_page_id:c}}),M.b.to(N.coupon)},a.$AF12=function(){y.a.postUserBase({type:"click",eventId:"8.183.1.13",data:{page_id:r,sub_page_id:c}}),a.setState({showNewYearReceiverModal:!1})},l.propsManager.set({animationType:"slideBottom",transparent:!1,animationTime:.3,visible:!0,backgroundColor:"rgba(0, 0, 0, 0.8)"},t,o),{anonymousState__temp39:u,anonymousState__temp40:i,$compid__3471:t,shareOpenIs:s}}}},{key:"_createOverDefaultPageData",value:function(e){var a=this;return function(){var e={1:{imageUrl:"/img/common/a-gift-none4-v2.png",text:"来晚了，活动已经结束"},2:{imageUrl:"/img/common/a-gift-none4-v2.png",text:"来晚了，优惠已抢光"}},t=a.state.defaultPageType,n=Object(C.c)(e[t].imageUrl);return a.$AF13=i()(r.a.mark((function e(){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,g.a.switchTab({url:w.c.routes.home});case 2:case"end":return e.stop()}}),e,a)}))),{anonymousState__temp41:n,pageConfig:e,defaultPageType:t}}}},{key:"_createDefaultPageData",value:function(e){return function(){var e=v.a.getLang(b.a.lang,"haha");return{Conf:w.c,haha_card_UnValid_back_home_tip:e.haha_card_UnValid_back_home_tip,haha_card_btn_immite_back:e.haha_card_btn_immite_back}}}},{key:"$AF0",value:function(e){for(var a,t=arguments.length,n=Array(1<t?t-1:0),o=1;o<t;o++)n[o-1]=arguments[o];return this.$AF0Map[e]&&(a=this.$AF0Map)[e].apply(a,n)}},{key:"$AF1",value:function(e){for(var a,t=arguments.length,n=Array(1<t?t-1:0),o=1;o<t;o++)n[o-1]=arguments[o];return this.$AF1Map[e]&&(a=this.$AF1Map)[e].apply(a,n)}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){}},{key:"$AF6",value:function(e){}},{key:"$AF7",value:function(e){}},{key:"$AF8",value:function(e){}},{key:"$AF9",value:function(e){}},{key:"$AF10",value:function(e){}},{key:"$AF11",value:function(e){}},{key:"$AF12",value:function(e){}},{key:"$AF13",value:function(e){}}]),c=k=Y,k.$$events=["handleLongPress","$AF1","$AF2","$AF3","$AF4","handlePasswordConfirm","handlePasswordModalClose","$AF5","$AF6","$AF7","$AF8","$AF9","shareBuriedPoint","uploadPost","openShowNewYearModall","$AF10","closeShowNewYearModall","openShowNewYearReceiverModal","$AF11","$AF12","$AF13","backHomeAction"],k.$$componentPath="pages/landing_page/index",z=c,z=Object(d.a)([Object($.inject)("user","shoppingBagStore"),$.observer],z),Component(t(0).default.createComponent(z,!0))},456:function(e,a,t){e.exports=t.p+"pages/landing_page/index.wxml"}},[[3421,0,1,2,3]]]); 
 			}); 	require("pages/landing_page/index.js");
 		__wxRoute = 'pages/landing_page/blindPay/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/landing_page/blindPay/index.js';	define("pages/landing_page/blindPay/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[532],{1620:function(t,e,n){n(457)},1621:function(t,e,n){},3423:function(t,e,n){n.r(e),n(1620),e=n(5);var o=n.n(e),a=(e=n(6),e=n.n(e),n(3)),i=n.n(a),s=(a=n(9),n.n(a)),c=(a=n(7),a=n.n(a),n(0)),p=n.n(c);function u(){var t,e;o()(this,u);for(var n=arguments.length,a=Array(n),s=0;s<n;s++)a[s]=arguments[s];return(e=t=i()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(a)))).$usedState=["openid","paymentInfo"],t.customComponents=[],i()(t,e)}n(1621),c=p.a.Component,a()(u,c),e()(u,[{key:"_constructor",value:function(t){s()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.state={openid:"",paymentInfo:{}},this.$$refs=new p.a.RefsArray}},{key:"silenceLogin",value:function(){}},{key:"myPayment",value:function(t){p.a.requestPayment({appId:"wx696a42df4f2456d3",timeStamp:t.timestamp,nonceStr:t.noncestr,package:"prepay_id="+t.prepayid,signType:"MD5",paySign:t.sign,success(t){p.a.showToast({title:"支付成功",icon:"success",duration:2e3}),setTimeout((function(){p.a.showLoading({title:"自动跳转中"})}),1500),setTimeout((function(){p.a.navigateBack()}),3e3)},fail(t){"requestPayment:fail cancel"==t.errMsg&&(p.a.showToast({title:"你取消了支付",icon:"none",duration:2e3}),setTimeout((function(){p.a.navigateBack()}),1e3))}})}},{key:"componentWillMount",value:function(){}},{key:"componentDidMount",value:function(){this.myPayment(JSON.parse(this.$router.params.orderData))}},{key:"componentWillUnmount",value:function(){}},{key:"componentDidShow",value:function(){}},{key:"componentDidHide",value:function(){}},{key:"_createData",value:function(){return this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},Object.assign(this.__state,{}),this.__state}}]),c=a=u,a.$$events=[],a.$$componentPath="pages/landing_page/blindPay/index",e=c,Component(n(0).default.createComponent(e,!0))},457:function(t,e,n){t.exports=n.p+"pages/landing_page/blindPay/index.wxml"}},[[3423,0,1,2]]]); 
 			}); 	require("pages/landing_page/blindPay/index.js");
 	