/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx3=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx3:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx3 || [];
function gz$gwx3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_1)return __WXML_GLOBAL__.ops_cached.$gwx3_1
__WXML_GLOBAL__.ops_cached.$gwx3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'noteItem']])
Z([3,'onTap'])
Z([3,'card'])
Z([a,[3,'width:'],[[6],[[7],[3,'noteItem']],[3,'picWidth']],[3,'px;']])
Z([3,'image-container'])
Z([[6],[[7],[3,'noteItem']],[3,'picUrl']])
Z([3,'_lazyLoadImage'])
Z([[7],[3,'imgClass']])
Z(z[5])
Z([[2,'||'],[[6],[[7],[3,'noteItem']],[3,'shopName']],[[6],[[7],[3,'noteItem']],[3,'dishName']]])
Z([a,[3,'content '],[[2,'?:'],[[6],[[7],[3,'noteItem']],[3,'picUrl']],[1,'img-content'],[1,'']]])
Z([[6],[[7],[3,'noteItem']],[3,'content']])
Z([a,[3,'note-signin note-signin-'],[[7],[3,'osClass']]])
Z([[2,'==='],[[6],[[7],[3,'noteItem']],[3,'feedTypeId']],[1,5101]])
Z([3,'note-content'])
Z(z[11])
Z([[2,'&&'],[[2,'||'],[[6],[[7],[3,'noteItem']],[3,'shopName']],[[6],[[7],[3,'noteItem']],[3,'dishName']]],[[2,'!'],[[6],[[7],[3,'noteItem']],[3,'picUrl']]]])
Z([[2,'&&'],[[6],[[7],[3,'noteItem']],[3,'user']],[[6],[[6],[[7],[3,'noteItem']],[3,'user']],[3,'username']]])
Z([3,'doSendFlower'])
Z([3,'flower-wrap'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'noteItem']],[3,'like']],[3,'count']],[[2,'!='],[[6],[[6],[[7],[3,'noteItem']],[3,'like']],[3,'count']],[1,0]]])
Z([[6],[[7],[3,'noteItem']],[3,'isVideo']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_1);return __WXML_GLOBAL__.ops_cached.$gwx3_1
}
function gz$gwx3_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_2)return __WXML_GLOBAL__.ops_cached.$gwx3_2
__WXML_GLOBAL__.ops_cached.$gwx3_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-wrap'])
Z([3,'info-wrap'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'userInfo']],[3,'vippic']],[[2,'!='],[[6],[[7],[3,'userInfo']],[3,'vipType']],[1,null]]],[[2,'!=='],[[6],[[7],[3,'userInfo']],[3,'vipType']],[1,1]]])
Z([3,'base-wrap'])
Z([[6],[[7],[3,'userInfo']],[3,'roundurl']])
Z([[2,'&&'],[[6],[[7],[3,'userInfo']],[3,'vipType']],[[2,'==='],[[6],[[7],[3,'userInfo']],[3,'vipType']],[1,3]]])
Z([[2,'!'],[[6],[[7],[3,'userInfo']],[3,'isOfficial']]])
Z([3,'tag-info'])
Z([[6],[[7],[3,'userInfo']],[3,'cityName']])
Z([[6],[[7],[3,'userInfo']],[3,'userSex']])
Z([[2,'&&'],[[2,'!='],[[6],[[7],[3,'userInfo']],[3,'vipLevel']],[1,null]],[[2,'==='],[[6],[[7],[3,'userInfo']],[3,'vipLevel']],[1,1]]])
Z([[6],[[7],[3,'userInfo']],[3,'badgeNum']])
Z([[6],[[7],[3,'userInfo']],[3,'isOfficial']])
Z([[6],[[7],[3,'userInfo']],[3,'userSign']])
Z([3,'social-wrap-and-action'])
Z([3,'social'])
Z([[6],[[7],[3,'userInfo']],[3,'userStatsList']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'social']],[3,'statsUnit']])
Z([[2,'==='],[[6],[[7],[3,'userInfo']],[3,'isme']],[1,false]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_2);return __WXML_GLOBAL__.ops_cached.$gwx3_2
}
function gz$gwx3_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_3)return __WXML_GLOBAL__.ops_cached.$gwx3_3
__WXML_GLOBAL__.ops_cached.$gwx3_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'my-card'])
Z([[7],[3,'pageLoading']])
Z([[2,'!'],[[7],[3,'pageLoading']]])
Z(z[2])
Z([3,'canvas-container'])
Z([3,'saveSuccess'])
Z([[7],[3,'canvasConfig']])
Z([[7],[3,'saveToAlbum']])
Z([3,'saveSharePic'])
Z([[7],[3,'shareCanvasConfig']])
Z([3,'member'])
Z([3,'goToUserMain'])
Z([3,'member-top'])
Z([[6],[[7],[3,'userInfo']],[3,'vippic']])
Z([[6],[[7],[3,'userInfo']],[3,'roundurl']])
Z([[6],[[7],[3,'userInfo']],[3,'usersign']])
Z([[6],[[7],[3,'userInfo']],[3,'footPrintText']])
Z([3,'social'])
Z([[6],[[7],[3,'userInfo']],[3,'userStatsList']])
Z([3,'index'])
Z([[6],[[7],[3,'social']],[3,'statsUnit']])
Z([[7],[3,'showOverlay']])
})(__WXML_GLOBAL__.ops_cached.$gwx3_3);return __WXML_GLOBAL__.ops_cached.$gwx3_3
}
function gz$gwx3_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_4)return __WXML_GLOBAL__.ops_cached.$gwx3_4
__WXML_GLOBAL__.ops_cached.$gwx3_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'saveSharePic'])
Z([[7],[3,'shareCanvasConfig']])
Z([[7],[3,'showPersonInfo']])
Z([[7],[3,'options']])
Z([[7],[3,'userInfo']])
Z([3,'content'])
Z(z[5])
Z([[7],[3,'feedsLoading']])
Z([[2,'&&'],[[7],[3,'tabs']],[[6],[[7],[3,'tabs']],[3,'length']]])
Z([a,[3,'tabs '],[[2,'?:'],[[7],[3,'tabFixed']],[1,'tabs-fixed'],[1,'']]])
Z([[7],[3,'tabs']])
Z([[7],[3,'index']])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([[7],[3,'showWaterfallView']])
Z([3,'findLazyLoadComponents'])
Z([3,'fetchFeedList'])
Z([[7],[3,'feedList']])
Z([3,'note-card'])
Z([3,'waterfall-view'])
Z([[7],[3,'isEnd']])
Z([[7],[3,'loadMore']])
Z([[7],[3,'pageError']])
Z([[7],[3,'refresh']])
Z([[7],[3,'styleConfig']])
Z([[7],[3,'error']])
Z([3,'onExceptionEvent'])
Z(z[24])
})(__WXML_GLOBAL__.ops_cached.$gwx3_4);return __WXML_GLOBAL__.ops_cached.$gwx3_4
}
__WXML_GLOBAL__.ops_set.$gwx3=z;
__WXML_GLOBAL__.ops_init.$gwx3=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/user/components/note-card/index.wxml','./packages/user/components/user-info/user-info.wxml','./packages/user/pages/card/card.wxml','./packages/user/pages/personal/personal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bind:tap',1,'class',1,'style',2],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
var oH=_mz(z,'lazy-img',['class',6,'imgClass',1,'src',2],[],e,s,gg)
_(cF,oH)
}
var hG=_v()
_(fE,hG)
if(_oz(z,9,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
_(xC,fE)
var cI=_n('view')
_rz(z,cI,'class',10,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,11,e,s,gg)){oJ.wxVkey=1
var tM=_n('view')
_rz(z,tM,'class',12,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,13,e,s,gg)){eN.wxVkey=1
}
var bO=_mz(z,'rich-text',['class',14,'nodes',1],[],e,s,gg)
_(tM,bO)
eN.wxXCkey=1
_(oJ,tM)
}
var lK=_v()
_(cI,lK)
if(_oz(z,16,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,17,e,s,gg)){aL.wxVkey=1
var oP=_mz(z,'view',['catch:tap',18,'class',1],[],e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,20,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(aL,oP)
}
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
aL.wxXCkey=1
_(xC,cI)
var oD=_v()
_(xC,oD)
if(_oz(z,21,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx3_2()
var fS=_n('view')
_rz(z,fS,'class',0,e,s,gg)
var cT=_n('view')
_rz(z,cT,'class',1,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,2,e,s,gg)){hU.wxVkey=1
}
var oV=_n('view')
_rz(z,oV,'class',3,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,4,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,5,e,s,gg)){oX.wxVkey=1
}
else if(_oz(z,6,e,s,gg)){oX.wxVkey=2
var aZ=_n('view')
_rz(z,aZ,'class',7,e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,8,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,9,e,s,gg)){e2.wxVkey=1
}
var b3=_v()
_(aZ,b3)
if(_oz(z,10,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(aZ,o4)
if(_oz(z,11,e,s,gg)){o4.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
_(oX,aZ)
}
else{oX.wxVkey=3
var x5=_v()
_(oX,x5)
if(_oz(z,12,e,s,gg)){x5.wxVkey=1
}
x5.wxXCkey=1
}
var lY=_v()
_(oV,lY)
if(_oz(z,13,e,s,gg)){lY.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
lY.wxXCkey=1
_(cT,oV)
hU.wxXCkey=1
_(fS,cT)
var o6=_n('view')
_rz(z,o6,'class',14,e,s,gg)
var c8=_v()
_(o6,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
if(_oz(z,18,cAB,o0,gg)){aDB.wxVkey=1
}
aDB.wxXCkey=1
return oBB
}
c8.wxXCkey=2
_2z(z,16,h9,e,s,gg,c8,'social','index','{{index}}')
var f7=_v()
_(o6,f7)
if(_oz(z,19,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
_(fS,o6)
_(r,fS)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx3_3()
var eFB=_n('view')
_rz(z,eFB,'class',0,e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,1,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,2,e,s,gg)){oHB.wxVkey=1
}
var xIB=_v()
_(eFB,xIB)
if(_oz(z,3,e,s,gg)){xIB.wxVkey=1
var fKB=_n('view')
_rz(z,fKB,'class',4,e,s,gg)
var cLB=_mz(z,'share-canvas',['bind:savesuccess',5,'config',1,'savetoalbum',2],[],e,s,gg)
_(fKB,cLB)
var hMB=_mz(z,'share-canvas',['bind:savecanvas',8,'config',1],[],e,s,gg)
_(fKB,hMB)
var oNB=_n('view')
_rz(z,oNB,'class',10,e,s,gg)
var oPB=_mz(z,'view',['bind:tap',11,'class',1],[],e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,13,e,s,gg)){lQB.wxVkey=1
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,14,e,s,gg)){aRB.wxVkey=1
}
var tSB=_v()
_(oPB,tSB)
if(_oz(z,15,e,s,gg)){tSB.wxVkey=1
}
lQB.wxXCkey=1
aRB.wxXCkey=1
tSB.wxXCkey=1
_(oNB,oPB)
var cOB=_v()
_(oNB,cOB)
if(_oz(z,16,e,s,gg)){cOB.wxVkey=1
}
var eTB=_v()
_(oNB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_v()
_(oXB,cZB)
if(_oz(z,20,xWB,oVB,gg)){cZB.wxVkey=1
}
cZB.wxXCkey=1
return oXB
}
eTB.wxXCkey=2
_2z(z,18,bUB,e,s,gg,eTB,'social','index','index')
cOB.wxXCkey=1
_(fKB,oNB)
_(xIB,fKB)
}
var oJB=_v()
_(eFB,oJB)
if(_oz(z,21,e,s,gg)){oJB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
xIB.wxXCkey=1
xIB.wxXCkey=3
oJB.wxXCkey=1
_(r,eFB)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx3_4()
var o2B=_n('view')
var o4B=_mz(z,'share-canvas',['bind:savecanvas',0,'config',1],[],e,s,gg)
_(o2B,o4B)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,2,e,s,gg)){c3B.wxVkey=1
var l5B=_mz(z,'component-user-info',['options',3,'userInfo',1],[],e,s,gg)
_(c3B,l5B)
}
var a6B=_mz(z,'view',['class',5,'id',1],[],e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,7,e,s,gg)){t7B.wxVkey=1
}
var e8B=_v()
_(a6B,e8B)
if(_oz(z,8,e,s,gg)){e8B.wxVkey=1
var xAC=_mz(z,'scroll-view',['scrollX',-1,'class',9],[],e,s,gg)
var oBC=_v()
_(xAC,oBC)
var fCC=function(hEC,cDC,oFC,gg){
var oHC=_v()
_(oFC,oHC)
if(_oz(z,12,hEC,cDC,gg)){oHC.wxVkey=1
}
oHC.wxXCkey=1
return oFC
}
oBC.wxXCkey=2
_2z(z,10,fCC,e,s,gg,oBC,'item','index','{{index}}')
_(e8B,xAC)
}
var b9B=_v()
_(a6B,b9B)
if(_oz(z,13,e,s,gg)){b9B.wxVkey=1
var lIC=_mz(z,'waterfall-view',['bind:lazyload',14,'bind:nextpage',1,'data',2,'id',4,'isEnd',5,'loadMore',6,'pageError',7,'refresh',8,'styleConfig',9],['wx-waterfall-item',3],e,s,gg)
_(b9B,lIC)
}
var o0B=_v()
_(a6B,o0B)
if(_oz(z,24,e,s,gg)){o0B.wxVkey=1
var aJC=_mz(z,'exception',['bind:exceptionevent',25,'exceptionDetail',1],[],e,s,gg)
_(o0B,aJC)
}
t7B.wxXCkey=1
e8B.wxXCkey=1
e8B.wxXCkey=3
b9B.wxXCkey=1
b9B.wxXCkey=3
o0B.wxXCkey=1
o0B.wxXCkey=3
_(o2B,a6B)
c3B.wxXCkey=1
c3B.wxXCkey=3
_(r,o2B)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/user/components/note-card/index.json'] = {"component":true,"usingComponents":{"lazy-img":"../../../../common/components/lazyload-image/lazyload-image"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/user/components/note-card/index.wxml'] = [$gwx3, './packages/user/components/note-card/index.wxml'];else __wxAppCode__['packages/user/components/note-card/index.wxml'] = $gwx3( './packages/user/components/note-card/index.wxml' );
		__wxAppCode__['packages/user/components/user-info/user-info.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/user/components/user-info/user-info.wxml'] = [$gwx3, './packages/user/components/user-info/user-info.wxml'];else __wxAppCode__['packages/user/components/user-info/user-info.wxml'] = $gwx3( './packages/user/components/user-info/user-info.wxml' );
		__wxAppCode__['packages/user/pages/card/card.json'] = {"navigationBarTitleText":"点评名片","usingComponents":{"share-canvas":"../../../../common/components/mina-canvas/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/user/pages/card/card.wxml'] = [$gwx3, './packages/user/pages/card/card.wxml'];else __wxAppCode__['packages/user/pages/card/card.wxml'] = $gwx3( './packages/user/pages/card/card.wxml' );
		__wxAppCode__['packages/user/pages/personal/personal.json'] = {"navigationBarTitleText":"个人主页","enablePullDownRefresh":true,"usingComponents":{"component-user-info":"../../components/user-info/user-info","exception":"../../../../common/components/wx-exception/wx-exception","share-canvas":"../../../../common/components/mina-canvas/index","waterfall-view":"../../../../common/components/waterfall-view/index","note-card":"../../components/note-card/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/user/pages/personal/personal.wxml'] = [$gwx3, './packages/user/pages/personal/personal.wxml'];else __wxAppCode__['packages/user/pages/personal/personal.wxml'] = $gwx3( './packages/user/pages/personal/personal.wxml' );
	
	__wxRoute = 'packages/user/components/note-card/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/user/components/note-card/index.js';	define("packages/user/components/note-card/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=getApp().induction.LOGAN,e="/wxmapi/follow/switchIsSendFlower",a={101:10,131:110,5101:40,137:23};Component({properties:{item:{type:Object,value:null,observer:"itemChange"},index:{type:Number}},data:{noteItem:null},attached:function(){var t=wx.getSystemInfoSync().system,e=t&&-1!==t.toLowerCase().indexOf("android");this.setData({osClass:e?"android":"ios"})},methods:{itemChange:function(t){t&&Object.keys(t).length&&this.setData({noteItem:t,imgClass:"display:block;width:".concat(t.picWidth,"px;height:").concat(t.picHeight,"px;")})},doSendFlower:function(){var o=this;if(!this.isFlowering){var n=require("../../../../framework/class_define/http_protocol.js"),i=require("../../../../framework/class_define/http_request_task.js");this.isFlowering=!0;var s=this.data.noteItem,r=s.like;getApp().h.request(new i(new n(e,{method:"POST",header:{"Content-Type":"application/x-www-form-urlencoded"},data:{token:"!",cx:"!",bizType:a[s.feedTypeId]||"",isSendFlower:!r||!r.status,mainId:s.mainId,originUserId:s.userId||""}}),{callback:function(e){var a=e.serverData||null;if(a&&200===a.statusCode){o.isFlowering=!1;var n=a&&a.data?a.data:{};if(n&&n.result){var i=r||{status:!1,count:0};i.count=i.count+(i.status?-1:1),i.status=!i.status,o.setData({noteItem:s})}else getApp().sc.showToast({icon:"none",title:"点赞失败，请稍后再试",duration:3e3})}else o.isFlowering=!1,t.log("".concat("PERSONAL_FEED_CARD","[card-").concat(s.mainId,"]doSendFlower err: ").concat(e))}}))}},onTap:function(){var t=this.data.noteItem&&this.data.noteItem.detailUrl||"";t&&getApp().navigation.forwardTo({url:t})},jumpShop:function(){var t=this.data.noteItem&&this.data.noteItem.jumpUrl||"";t&&getApp().navigation.forwardTo({url:t})}}}); 
 			}); 	require("packages/user/components/note-card/index.js");
 		__wxRoute = 'packages/user/components/user-info/user-info';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/user/components/user-info/user-info.js';	define("packages/user/components/user-info/user-info.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=getApp().induction.OWL,e=getApp().induction.LOGAN,o=getApp().induction.LX,a="/wxmapi/user/follow",n="b_5jnku2rz";Component({properties:{userInfo:{type:Object},options:{type:Object}},data:{second:!1},methods:{follow:function(){this.fetchFollow()},fetchFollow:function(){var s=this;this.isFetching=1,o.moduleClick(n);var r=require("../../../../framework/class_define/http_protocol.js"),i=require("../../../../framework/class_define/http_request_task.js"),l=this.data.userInfo,c={token:"!",offuserId:this.data.options.offuserId,follow:l.isFriend?1:0};getApp().h.request(new i(new r(a,{header:{"Content-Type":"application/x-www-form-urlencoded"},data:c}),{callback:function(o){var a=o.serverData||null;if(a&&200===a.statusCode&&a.data&&a.data.followResult&&200==a.data.code){s.isFetching=void 0,e.log("personal mina fetchFollow resCode:".concat(JSON.stringify(a.data.followResult)," "));var n=s.data.userInfo;n.isFriend=!c.follow,n.followcount=c.follow?s._decreaseAndFormatNum(n.followcount):s._increaseAndFormatNum(n.followcount),s.setData({userInfo:n})}else if(a&&200===a.statusCode&&a.data&&101==a.data.code)getApp().bridge.login().then((function(t){s.isFetching=void 0,t&&200==t.code?s.data.second?getApp().sc.showToast({title:"服务异常",icon:"none"}):(s.follow(),s.setData({second:!0})):s._suberr()})).catch((function(){}));else if(a&&200===a.statusCode&&a.data&&a.data.followResult&&a.data.title){s.isFetching=void 0,getApp().sc.showToast({title:a.data.title,icon:"none"});var r=s.data.userInfo||{};222!==a.data.code||1!==r.followStatus&&2!==r.followStatus||r.self||(r.isFriend=!0,s.setData({userInfo:r}))}else s.isFetching=void 0,s._suberr(),t.addError("follow userinfo error",a),e.log("follow userinfo error:",a)}}))},cancelFollow:function(){var t=this;wx.showModal({title:"提示",content:"确定不再关注TA吗?",cancelText:"否",confirmText:"是",success:function(e){e.confirm&&t.fetchFollow()}})},_suberr:function(){var t="关注失败";this.data.hasFollow&&(t="取消关注失败"),getApp().sc.showToast({title:t,icon:"none"})},_parseNum:function(t){var e=0;if(t&&"string"==typeof t&&-1!=t.indexOf("万"))try{e=1e4*parseFloat(t)}catch(t){}else e=parseInt(t);return e},_increaseAndFormatNum:function(t){return this._formatNum(this._parseNum(t)+1)},_decreaseAndFormatNum:function(t){return this._formatNum(this._parseNum(t)-1)},_formatNum:function(t){var e="";return t>1e4?(e=(t/1e4).toFixed(2),e+="万"):e=""+t,e}}}); 
 			}); 	require("packages/user/components/user-info/user-info.js");
 		__wxRoute = 'packages/user/pages/personal/personal';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/user/pages/personal/personal.js';	define("packages/user/pages/personal/personal.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),a=require("../../../../framework/class_define/page_base.js"),s=require("../../../../framework/class_define/http_protocol.js"),i=require("../../../../framework/class_define/http_request_task.js"),r=getApp().induction.OWL,n=getApp().induction.LOGAN,o=getApp().induction.LX,d="c_5fn4kxei",c=wx.getSystemInfoSync().windowWidth/750,f={w:"万",e:"亿"},u="/wxmapi/user/userinfo",l="/wxmapi/user/feeds",p={data:{options:{},userInfo:{},shareTitle:"个人主页",showPersonInfo:!0,tabs:[],tabFixed:!1,feedList:[],start:0,feedsLoading:!1,showWaterfallView:!1,styleConfig:{padding:{top:0,bottom:0,left:15,right:15},itemGap:5},loadMore:!0,refresh:!1,isEnd:!1,pageError:!1,error:null},onShow:function(){var e=getApp().bridge.getShowOptions();if(e&&e.scene){var t=e.scene;n.log("".concat("PERSONAL_PAGE",":当前场景值scene====> ").concat(t))}this.data.options&&o.pageView(d,{msource:this.data.options.msource||"default",utm_source:this.data.utmSource||"",biz_id:this.data.options.offuserId||this.data.options.userId||""})},onLoad:function(e){n.log("".concat("PERSONAL_PAGE",": onLoad参数=====>").concat(JSON.stringify(e)));var t=Object.assign({},e),a="";if(t.userid)t.offuserId=t.userid;else if(e.q){var s=decodeURIComponent(e.q),i=this._getUrlParam(s,"userid");a=this._getUrlParam(s,"utm_source")||"",t.offuserId=+i}t.msource=t.msource||"default",this.setData({options:t,utmSource:a}),this.init(),getApp().env.register("dp_taplike",this.changeFeedLike),getApp().env.register(43002,this.dpAccessTokenChange,this)},onUnload:function(){getApp().env.unregister("dp_taplike",this.changeFeedLike),getApp().env.unregister(43002,this.dpAccessTokenChange,this)},dpAccessTokenChange:function(e,t){var a=this;"dpAccessToken"===t.field&&setTimeout((function(){a.init(!0)}),500)},changeFeedLike:function(a,s){var i=this.selectComponent("#waterfall-view");if(i){var r,n=s.noteId,o=s.isLike,d=i.data,c=d.leftList,f=d.rightList,u=t(c.entries());try{for(u.s();!(r=u.n()).done;){var l=e(r.value,2),p=l[0],h=l[1];if(h.mainId==n){var g="".concat(h.column,"[").concat(p,"]"),m=h.like;if(m&&m.status!==o){var w=Object.assign(h,{like:Object.assign(m,{status:o,count:o?m.count+1:m.count-1})});i.refreshItem(g,w)}break}}}catch(e){u.e(e)}finally{u.f()}var v,y=t(f.entries());try{for(y.s();!(v=y.n()).done;){var I=e(v.value,2),x=I[0],b=I[1];if(b.mainId==n){var L="".concat(b.column,"[").concat(x,"]"),k=b.like;if(k&&k.status!==o){var T=Object.assign(b,{like:Object.assign(k,{status:o,count:o?k.count+1:k.count-1})});i.refreshItem(L,T)}break}}}catch(e){y.e(e)}finally{y.f()}}},onPageScroll:function(){var e=this;if(!this.contentQuery){var t=wx.createSelectorQuery();t.select("#content").boundingClientRect(),this.contentQuery=t}this.contentQuery.exec((function(t){var a=e.data.tabFixed;t&&t[0]&&t[0].top<=0&&!a&&e.setData({tabFixed:!0}),t&&t[0]&&t[0].top>0&&a&&e.setData({tabFixed:!1})}))},onPullDownRefresh:function(){wx.stopPullDownRefresh(),this.data.page=1,this.init(!0)},onReachBottom:function(){this.data.showWaterfallView&&this.data.loadMore&&!this.data.isEnd&&this.fetchFeedList()},_getUrlParam:function(e,t){var a=e.split("?").join("&");if(!t||-1===a.indexOf(t))return"";for(var s=a.split("&"),i=0;i<s.length;i++)if(s[i].split("=")[0]===t)return s[i].split("=")[1]},init:function(e){var t={start:0,error:null};e&&!this.data.error||(t.feedsLoading=!0,t.showWaterfallView=!1),this.setData(t),this._getTokenChange(e)},_getTokenChange:function(e){var t=this;this.data.options.offuserId?(this.fetchUserInfo(e),this.fetchFeedList()):(getApp().bridge.login().then((function(){t.fetchUserInfo(e),t.data.options.userId&&t.fetchFeedList()})).catch((function(){})),this.data.options.userId||this.fetchFeedList())},fetchUserInfo:function(e){var t=this,a=this.data.options||{};getApp().h.request(new i(new s(u,{header:{"Content-Type":"application/x-www-form-urlencoded"},data:{offuserId:a.offuserId,userId:a.userId}}),{callback:function(a){var s=a.serverData||null;if(console.log("个人主页拉取数据",s),s&&200===s.statusCode&&s.data&&200===s.data.code){n.log("personal userinfo res:".concat(JSON.stringify(s.data)," "));var i=s.data.userInfo,o="与"+(i.userNickName&&i.userNickName)+"在大众点评发现好去处";t.drawSharePic(i),t.setData({userInfo:i,shareTitle:o||"个人主页",showPersonInfo:!0})}else{var d=!1;e&&t.data.userInfo&&t.data.userInfo.nickName&&(d=!0),t.setData({showPersonInfo:d}),r.addError("personal userinfo res error",s),n.log("personal userinfo res error:",s)}}}))},fetchFeedList:function(){var e,t=this,a=this.data,o=a.options,d=a.start,c=o||{},f={callback:function(e){var a=e.serverData||null;if(a&&200===a.statusCode&&a.data&&200===a.data.code){n.log("personal feeds res:".concat(JSON.stringify(a.data)," "));var s=a.data,i=s.data,o=s.nextStart,c=s.end;if(i&&i.list&&i.list.length){var f={feedList:i.list,isEnd:c,refresh:0===d,start:o,pageError:!1};d||(f.showWaterfallView=!0,f.feedsLoading=!1),t.setData(f)}else d?t.setData({isEnd:!0,refresh:!1,pageError:!1}):t.setData({feedsLoading:!1,showWaterfallView:!1,error:{iconType:11,description:"这里空空的"}})}else d?t.setData({pageError:!0,refresh:!1}):t.setData({feedsLoading:!1,showWaterfallView:!1,error:{iconType:1}}),n.log("".concat("PERSONAL_PAGE",": 分页数据请求code异常:===>").concat(JSON.stringify(a))),r.addError("personal feeds res error",a)}};new Promise((function(t,a){(e=getApp().bridge.getLbsAsync()).latitude&&e.longitude?t():a()})).then((function(){getApp().h.request(new i(new s(l,{method:"POST",header:{"content-type":"application/x-www-form-urlencoded"},data:{cx:"!",latitude:"!",longitude:"!",start:d||0,limit:10,offuserId:c.offuserId||c.userId||"",cityid:getApp().bridge.getCitySync().cityId}}),f))})).catch((function(){getApp().h.request(new i(new s(l,{method:"POST",header:{"content-type":"application/x-www-form-urlencoded"},data:{cx:"!",latitude:"",longitude:"",start:d||0,limit:10,offuserId:c.offuserId||c.userId||"",cityid:getApp().bridge.getCitySync().cityId}}),f))}))},onTabClick:function(){},onExceptionEvent:function(){this.init()},onShareAppMessage:function(e){var t=this.data.options.userId||this.data.options.offuserId;return{title:this.data.shareTitle,path:"/packages/user/pages/personal/personal?offuserId=".concat(t),imageUrl:this.data.shareImage||"https://www.dpfile.com/app/app-m-module-img/personalcard/profile_default.280880d1f8356d238e1ad35e704884fa.png"}},drawSharePic:function(e){var t=420*c,a=335*c,s={canvasId:"myCanvas",width:t,height:a,showCanvas:!1,configs:[],needSave:!0};s.configs.push({drawType:"image",type:"bkgcolor",color:"#FFFFFF",dx:0,dy:0,dWidth:t,dHeight:a});var i=e.skinImage||"https://www.dpfile.com/app/app-m-module-img/minauser/default.png";i&&s.configs.push({drawType:"image",url:i,dWidth:t,dHeight:a-2,dx:0,dy:0}),s.configs.push({drawType:"image",url:"https://www.dpfile.com/app/app-m-module-img/minauser/mask.png",dWidth:t,dHeight:a,dx:0,dy:0});var r=30*c,n=126*c,o=36*c,d={drawType:"image",type:"circle",url:e.bigFacepicurl,r:o,dx:r,dy:n};s.configs.push(d);var u={drawType:"image",type:"loop",radius:o,lineWidth:2*c,color:"#FFFFFF",startAngle:0,endAngle:2*Math.PI,dx:r+o,dy:n+o};if(s.configs.push(u),e.vippic){var l={drawType:"image",dx:78*c,dy:175*c,dWidth:24*c,dHeight:24*c,url:e.vippic};s.configs.push(l)}var p=n+111*c,h={drawType:"text",text:e.userNickName,color:"#111111",bold:!0,size:13,align:"left",x:30*c,y:p};if(e.roundurl){var g=this.calWidth(e.roundurl,"share"),m={drawType:"image",url:e.roundurl,spaceX:10*c,dy:p-22*c,dWidth:g*c,dHeight:24*c};s.configs.push({drawType:"mix",textConfig:h,imageConfig:m})}else s.configs.push(h);var w=16*c,v=p+40*c;if(e&&e.userStatsList&&e.userStatsList.length)for(var y=0;y<e.userStatsList.length;y++){var I=e.userStatsList[y],x=30*c+360*c/4*y,b={drawType:"text",text:I.statsValue,color:"#111111",bold:!0,size:24*c,x:x,y:v,align:"left"};if(I.statsUnit){var L={drawType:"text",text:f[I.statsUnit],color:"#111111",bold:!0,size:w,spaceX:2*c,y:v-2*c,align:"left"};s.configs.push({drawType:"mix",firstText:b,secondText:L})}else s.configs.push(b);var k={drawType:"text",text:I.statsName,color:"#777777",size:w,x:x,y:v+24*c,align:"left"};s.configs.push(k)}this.setData({shareCanvasConfig:s})},calWidth:function(e,t){var a=e.match(/Lv\d*/g)&&e.match(/Lv\d*/g)[0]&&e.match(/Lv\d*/g)[0].replace("Lv",""),s="share"===t?48:62;if(a)switch(+a){case 7:case 8:s="share"===t?68:90}return s},saveSharePic:function(e){var t=e.detail.url;this.setData({shareImage:t||"","options.shareImage":t})}};a(Object.assign({pageName:"user_personal"},p)); 
 			}); 	require("packages/user/pages/personal/personal.js");
 		__wxRoute = 'packages/user/pages/card/card';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/user/pages/card/card.js';	define("packages/user/pages/card/card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js");var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},t=require("./../../../../compatible/lib/sparrow.js"),a=require("./../../../../compatible/config/index.js"),r=require("./../../../../compatible/lib/logan.js"),s=require("./../../../../compatible/lib/owl.js").owl,i=require("./../../../../dpmapp/utils/versionCompare.js"),o="https://www.dpfile.com/app/app-m-module-img/minauser/default.png",n="c_6dkbl9gg",d="b_wfs3mpd8",u="b_vt17gi5n",c=wx.getSystemInfoSync().windowWidth/750,f={w:"万",e:"亿"};Page({data:{saveToAlbum:!1,qrPath:"",isIpx:!1,pageLoading:!0},onLoad:function(a){var i=this,o=function(){d.userId||d.offuserId?(i.setData({params:d}),i.fetchUserInfo(d)):(wx.showToast({title:"获取信息失败",icon:"none"}),i.setData({pageLoading:!1}))};try{s.pageSpeed.createFirstContentfulPaint(["personalcard"])}catch(e){}var d={},u=t.lxmina.getLxData();a.userId?(d.userId=a.userId,wx.setNavigationBarTitle({title:"我的点评名片"}),o(),t.lxmina.pageView(n,e({},u,{offuserId:a.offuserId||"",isCustom:!1}))):a.offuserId?t.login.getUserInfo().then((function(r){var s=!1;200===r.code&&a.offuserId==r.dpUser.userId?(d.userId=a.offuserId,wx.setNavigationBarTitle({title:"我的点评名片"})):(s=!0,d.offuserId=a.offuserId,wx.setNavigationBarTitle({title:"TA的点评名片"})),o(),t.lxmina.pageView(n,e({},u,{offuserId:a.offuserId||"",isCustom:s}))})).catch((function(e){r.log("card page => get userid error: ",JSON.stringify(e))})):t.login.getUserInfo().then((function(r){200===r.code&&(d.userId=r.dpUser.userId,wx.setNavigationBarTitle({title:"我的点评名片"})),o(),t.lxmina.pageView(n,e({},u,{offuserId:a.offuserId||"",isCustom:!1}))})).catch((function(e){r.log("card page => get userid error: ",JSON.stringify(e))})),wx.getSystemInfo({success:function(e){var t=!1;e.model&&-1!=e.model.indexOf("iPhone X")&&(t=!0),i.setData({screenWidth:e.screenWidth,isIpx:t})}})},onShow:function(){if(this.hasLoad){var a=t.lxmina.getLxData();t.lxmina.pageView(n,e({},a,{offuserId:this.data.params.offuserId||""}))}},fetchUserInfo:function(i){var o=this;i.userId||i.offuserId?t.request.mina({url:a.DOMAIN+a.API.NEW_PROFILE_INFO,data:e({},i,{page:"pictorial"})}).then((function(e){if(200===e.statusCode){var t=e.data;200===t.code&&o.drawQR(i.userId||i.offuserId).then((function(){setTimeout((function(){wx.canvasToTempFilePath({canvasId:"qrCanvas",success:function(e){if(e.tempFilePath){o.hasLoad=!0;var a={qrPath:e.tempFilePath};(i.offuserId||i.userId)&&(a.offuserId=i.offuserId||i.userId),o.setData(a,(function(){o.drawCard(t.userInfo),o.drawSharePic(t.userInfo)}))}},fail:function(e){s.error.addError("card page => save qrcode error: ",e),o.drawCard(t.userInfo)}})}),1e3)})).catch((function(e){s.error.addError("card page => draw qrcode error: ",e),o.drawCard(t.userInfo)}))}else s.error.addError("card page => get userinfo error, code: ",e.statusCode)})).catch((function(e){r.log("card page => get userinfo error: ",JSON.stringify(e)),s.error.addError("card page => get userinfo error: ",e)})):wx.showToast({title:"获取信息失败",icon:"none"})},drawQR:function(e){return new Promise((function(e){e()}))},drawCard:function(t){var a=this,r=845*c,n=670*c,d=!0,u=wx.getSystemInfoSync(),l=u.system,g=u.SDKVersion;i(g,"2.9.0")||(d=!1),l&&-1===l.toLowerCase().indexOf("ios")&&(d=!1),t.usersign&&(r+=45*c);var p={width:n,height:r,showCanvas:!1,configs:[],canvasId:"myCanvas",needSave:!1,newCanvas:d},h={drawType:"image",type:"bkgcolor",color:"#FFFFFF",dx:0,dy:0,dWidth:n,dHeight:r};p.configs.push(h);var m=500*c,w=t.skinImage||o;w&&(p.configs.push({drawType:"image",url:w,dWidth:n,dHeight:m,dx:0,dy:0}),p.configs.push({drawType:"image",url:"https://www.dpfile.com/app/app-m-module-img/minauser/cardmask.png",dWidth:n,dHeight:m,dx:0,dy:0}));var x=50*c,v=240*c,y=72*c,I={drawType:"image",type:"circle",url:t.bigFacepicurl,r:y,dx:x,dy:v};p.configs.push(I);var T={drawType:"image",type:"loop",radius:y,lineWidth:2*c,color:"#FFFFFF",startAngle:0,endAngle:2*Math.PI,dx:x+y,dy:v+y};if(p.configs.push(T),t.vippic){var b={drawType:"image",dx:154*c,dy:344*c,dWidth:40*c,dHeight:40*c,url:t.vippic};p.configs.push(b)}var S,F=v+2*y+46*c,C={drawType:"text",text:t.userNickName,color:"#111111",bold:!0,size:34*c,align:"left",x:x,y:F};if(t.roundurl){S=this.calWidth(t.roundurl,"card");var L={drawType:"image",url:t.roundurl,spaceX:16*c,dy:F-28*c,dWidth:S*c,dHeight:32*c};p.configs.push({drawType:"mix",textConfig:C,imageConfig:L})}else p.configs.push(C);var P=26*c,W=t.usersign?F+P+20*c:F+20*c;if(t.usersign){var D={drawType:"text",text:t.usersign,color:"#777777",size:P,align:"left",x:x,y:W};p.configs.push(D)}var N=26*c,k=W+N+(t.usersign?20*c:0),A=t.footPrintText,O=this.strlen(A)*N*c-(c>.5?40*c:0);A&&(p.configs.push({drawType:"image",type:"bkgcolor",color:"#FF6633",alpha:.2,dx:x,dy:k-2*c,dWidth:O,dHeight:9*c}),p.configs.push({drawType:"text",text:A,color:"#111111",size:N,align:"left",x:x,y:k}));var q=k+N+7*c+30*c,z=q+33*c,H=26*c,U=570*c/4,j=x;if(t.userStatsList&&t.userStatsList.length)for(var V=0;V<t.userStatsList.length;V++){var E=t.userStatsList[V],M=j+U*V,_={drawType:"text",text:E.statsValue,color:"#111111",size:36*c,x:M,bold:!0,y:q,align:"left"};if(E.statsUnit){var X={drawType:"text",text:f[E.statsUnit],color:"#111111",size:20*c,spaceX:20*c,bold:!0,y:q-2*c,align:"left"};p.configs.push({drawType:"mix",firstText:_,secondText:X})}else p.configs.push(_);var B={drawType:"text",text:E.statsName,color:"#777777",size:H,x:j+U*V,y:z,align:"left"};p.configs.push(B)}var J=140*c,R=20*c,K=x-10*c,Q=z+H-(44*c-R/2)+60*c,G={drawType:"image",url:this.data.qrPath,dx:K,dy:Q,dWidth:J+R,dHeight:J+R};p.configs.push(G);var Y=K+(J+R/2)+21*c,Z=Q+100*c;p.configs.push({drawType:"text",x:Y,y:Z,bold:!1,text:"长按识别二维码",color:"#111111",size:26*c}),p.configs.push({drawType:"text",x:Y,y:Z+40*c,bold:!1,text:"来大众点评与我一起发现好去处",color:"#111111",size:26*c}),this.setData({canvasConfig:p,userInfo:e({},t,{userSkin:t.userSkin||o}),lvWidth:S/2},(function(){s.pageSpeed.addFirstContentfulPaint("personalcard"),a.setData({pageLoading:!1})}))},drawSharePic:function(e){var t=420*c,a=335*c,r=!0,s=wx.getSystemInfoSync(),n=s.system,d=s.SDKVersion;i(d,"2.9.0")||(r=!1),n&&-1===n.toLowerCase().indexOf("ios")&&(r=!1);var u={canvasId:"shareCanvas",width:t,height:a,showCanvas:!1,configs:[],needSave:!0,newCanvas:r};u.configs.push({drawType:"image",type:"bkgcolor",color:"#FFFFFF",dx:0,dy:0,dWidth:t,dHeight:a});var l=e.skinImage||o;l&&u.configs.push({drawType:"image",url:l,dWidth:t,dHeight:a-2,dx:0,dy:0}),u.configs.push({drawType:"image",url:"https://www.dpfile.com/app/app-m-module-img/minauser/mask.png",dWidth:t,dHeight:a,dx:0,dy:0});var g=30*c,p=126*c,h=36*c,m={drawType:"image",type:"circle",url:e.bigFacepicurl,r:h,dx:g,dy:p};u.configs.push(m);var w={drawType:"image",type:"loop",radius:h,lineWidth:2*c,color:"#FFFFFF",startAngle:0,endAngle:2*Math.PI,dx:g+h,dy:p+h};if(u.configs.push(w),e.vippic){var x={drawType:"image",dx:78*c,dy:175*c,dWidth:24*c,dHeight:24*c,url:e.vippic};u.configs.push(x)}var v=p+111*c,y={drawType:"text",text:e.userNickName,color:"#111111",bold:!0,size:13,align:"left",x:30*c,y:v};if(e.roundurl){var I=this.calWidth(e.roundurl,"share"),T={drawType:"image",url:e.roundurl,spaceX:4*c,dy:v-22*c,dWidth:I*c,dHeight:24*c};u.configs.push({drawType:"mix",textConfig:y,imageConfig:T})}else u.configs.push(y);var b=16*c,S=v+40*c;if(e.userStatsList&&e.userStatsList.length)for(var F=0;F<e.userStatsList.length;F++){var C=e.userStatsList[F],L=30*c+360*c/4*F,P={drawType:"text",text:C.statsValue,color:"#111111",bold:!0,size:24*c,x:L,y:S,align:"left"};if(C.statsUnit){var W={drawType:"text",text:f[C.statsUnit],color:"#111111",bold:!0,size:b,spaceX:6*c,y:S-2*c,align:"left"};u.configs.push({drawType:"mix",firstText:P,secondText:W})}else u.configs.push(P);var D={drawType:"text",text:C.statsName,color:"#777777",size:b,x:L,y:S+24*c,align:"left"};u.configs.push(D)}this.setData({shareCanvasConfig:u})},saveSharePic:function(e){var t=e.detail.url;this.setData({shareImage:t||""})},saveToAlbum:function(){var e=this.data.lxData,a=this;t.lxmina.moduleClick(d,e),wx.getSetting({success:function(e){e.authSetting["scope.writePhotosAlbum"]?a.setData({saveToAlbum:!0}):wx.authorize({scope:"scope.writePhotosAlbum",success:function(){a.setData({saveToAlbum:!0})},fail:function(){wx.openSetting({success:function(e){!0===e.authSetting["scope.writePhotosAlbum"]&&setTimeout((function(){a.setData({saveToAlbum:!0})}),300)}})}})}})},saveSuccess:function(){this.setData({showOverlay:!0})},closeModal:function(){this.setData({showOverlay:!1})},onShareAppMessage:function(){var a=t.lxmina.getLxData();return t.lxmina.moduleClick(u,e({},a)),{title:this.data.userInfo&&this.data.userInfo.userNickName?"与".concat(this.data.userInfo.userNickName,"一起在大众点评发现好去处"):"点评名片",path:"/packages/user/pages/personal/personal?offuserId=".concat(this.data.offuserId),imageUrl:this.data.shareImage}},strlen:function(e){if(!e||0===e.length)return 0;for(var t=0,a=0;a<e.length;a++){var r=e.charCodeAt(a);r>=1&&r<=126||r>=65376&&r<=65439?49===r||73===r||105===r||47===r||46===r?t+=.75:t++:t+=2}return t},calWidth:function(e,t){var a=e.match(/Lv\d*/g)&&e.match(/Lv\d*/g)[0]&&e.match(/Lv\d*/g)[0].replace("Lv",""),r="share"===t?48:62;if(a)switch(+a){case 7:case 8:r="share"===t?68:90}return r},goToUserMain:function(){var e="/packages/user/pages/personal/personal?offuserId=".concat(this.data.offuserId);getApp().navigation.forwardTo({url:e})}}); 
 			}); 	require("packages/user/pages/card/card.js");
 	