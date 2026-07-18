/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx13=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx13:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx13 || [];
function gz$gwx13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_1)return __WXML_GLOBAL__.ops_cached.$gwx13_1
__WXML_GLOBAL__.ops_cached.$gwx13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_1);return __WXML_GLOBAL__.ops_cached.$gwx13_1
}
function gz$gwx13_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_2)return __WXML_GLOBAL__.ops_cached.$gwx13_2
__WXML_GLOBAL__.ops_cached.$gwx13_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_2);return __WXML_GLOBAL__.ops_cached.$gwx13_2
}
__WXML_GLOBAL__.ops_set.$gwx13=z;
__WXML_GLOBAL__.ops_init.$gwx13=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/reception-ticket/index.wxml','../../base.wxml','./pages/reception-ticket/reception-ticket-confirm-page/index.wxml','../../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
var xC=_v()
_(r,xC)
var oD=_oz(z,1,e,s,gg)
var fE=_gd(x[0],oD,e_,d_)
if(fE){
var cF=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[0],2,14)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[2]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx13_2()
var oH=e_[x[2]].i
_ai(oH,x[3],e_,x[2],1,1)
var cI=_v()
_(r,cI)
var oJ=_oz(z,1,e,s,gg)
var lK=_gd(x[2],oJ,e_,d_)
if(lK){
var aL=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[2],2,14)
oH.pop()
return r
}
e_[x[2]]={f:m1,j:[],i:[],ti:[x[3]],ic:[]}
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
	__wxAppCode__['pages/reception-ticket/index.json'] = {"navigationBarTitleText":"接收票","disableScroll":true,"backgroundTextStyle":"light","backgroundColor":"#F7F7F7","usingComponents":{"comp":"../../comp"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/reception-ticket/index.wxml'] = [$gwx13, './pages/reception-ticket/index.wxml'];else __wxAppCode__['pages/reception-ticket/index.wxml'] = $gwx13( './pages/reception-ticket/index.wxml' );
		__wxAppCode__['pages/reception-ticket/reception-ticket-confirm-page/index.json'] = {"navigationBarTitleText":"领票","disableScroll":true,"backgroundTextStyle":"light","backgroundColor":"#F7F7F7","usingComponents":{"comp":"../../../comp"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/reception-ticket/reception-ticket-confirm-page/index.wxml'] = [$gwx13, './pages/reception-ticket/reception-ticket-confirm-page/index.wxml'];else __wxAppCode__['pages/reception-ticket/reception-ticket-confirm-page/index.wxml'] = $gwx13( './pages/reception-ticket/reception-ticket-confirm-page/index.wxml' );
	
	define("pages/reception-ticket/sub-common/228.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[151],{45:function(n,t,r){"use strict";r.d(t,"a",(function(){return o}));var e=r(44);function o(n,t){var r="undefined"!==typeof Symbol&&n[Symbol.iterator]||n["@@iterator"];if(!r){if(Array.isArray(n)||(r=Object(e["a"])(n))||t&&n&&"number"===typeof n.length){r&&(n=r);var o=0,a=function(){};return{s:a,n:function(){return o>=n.length?{done:!0}:{done:!1,value:n[o++]}},e:function(n){throw n},f:a}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var i,u=!0,f=!1;return{s:function(){r=r.call(n)},n:function(){var n=r.next();return u=n.done,n},e:function(n){f=!0,i=n},f:function(){try{u||null==r["return"]||r["return"]()}finally{if(f)throw i}}}}}}]); 
 			}); 
		define("pages/reception-ticket/sub-common/3.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[159],{91:function(s,p,e){s.exports=e.p+"assets/reception-success.png"}}]); 
 			}); 
		__wxRoute = 'pages/reception-ticket/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/reception-ticket/index.js';	define("pages/reception-ticket/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("./sub-common/228"),(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[286],{447:function(e,a,t){},722:function(e,a,t){},748:function(e,a,t){"use strict";t.r(a);var c=t(6),i=t(7),s=t(8),l=t(14),r=t(10),n=t(11),o=t(18),m=t(3),d=t(2),h=t.n(d),j=t(4),b=t(1),k=t(45),N=(t(447),t(5)),u=t(13),g=t(24),x=t(9),p=t(0),O=function(e){Object(r["a"])(t,e);var a=Object(n["a"])(t);function t(e){var c;return Object(i["a"])(this,t),c=a.call(this,e),c.state={checkedRealNameObj:{},checkRealNameDialog:!1,readlyCheckRealNameTicketIndex:-1,ticketDetail:null},c.showCheckRealNameDialog=c.showCheckRealNameDialog.bind(Object(l["a"])(c)),c.clickConfirmBtn=c.clickConfirmBtn.bind(Object(l["a"])(c)),c.closeCheckRealNameDialog=c.closeCheckRealNameDialog.bind(Object(l["a"])(c)),c.checkedRealNameItemHandle=c.checkedRealNameItemHandle.bind(Object(l["a"])(c)),c.clickCheckRealNameConfirmBtn=c.clickCheckRealNameConfirmBtn.bind(Object(l["a"])(c)),c}return Object(s["a"])(t,[{key:"componentDidMount",value:function(){this.setState({ticketDetail:JSON.parse(JSON.stringify(this.props.data))})}},{key:"clickConfirmBtn",value:function(){var e,a=Object(k["a"])(this.state.ticketDetail.ticketList);try{for(a.s();!(e=a.n()).done;){var t=e.value;if(!t.realNameParam||!t.realNameParam.cardId)return void h.a.atMessage({type:"error",message:"\u8bf7\u9009\u62e9\u89c2\u770b\u4eba"})}}catch(e){a.e(e)}finally{a.f()}h.a.showLoading({title:""});var c,i=[],s=Object(k["a"])(this.state.ticketDetail.ticketList);try{for(s.s();!(c=s.n()).done;){var l=c.value;i.push({goodsId:l.goodsId,realNameParam:l.realNameParam,giveToTicketDetail:{giveRecordId:l.giveToTicketDetail.giveRecordId}})}}catch(e){s.e(e)}finally{s.f()}x["d"].acceptGive({ticketDetails:i}).then((function(e){h.a.hideLoading(),e.status?h.a.navigateTo({url:"/pages/reception-ticket/reception-ticket-confirm-page/index"}):h.a.atMessage({type:"error",message:e.msg})}))}},{key:"showCheckRealNameDialog",value:function(e){this.setState({checkRealNameDialog:!0,readlyCheckRealNameTicketIndex:e})}},{key:"closeCheckRealNameDialog",value:function(){this.setState({checkRealNameDialog:!1,checkedRealNameObj:{}})}},{key:"checkedRealNameItemHandle",value:function(e){this.checkSelectedBearer(e.bearerId)||this.setState({checkedRealNameObj:e})}},{key:"checkSelectedBearer",value:function(e){return this.state.ticketDetail.ticketList.find((function(a){return a.realNameParam&&a.realNameParam.userRealNameId==e}))}},{key:"clickCheckRealNameConfirmBtn",value:function(){if(this.state.checkedRealNameObj.bearerId){var e=Object(u["a"])({},this.state.ticketDetail);-1!=this.state.readlyCheckRealNameTicketIndex&&e.ticketList[this.state.readlyCheckRealNameTicketIndex]&&(e.ticketList[this.state.readlyCheckRealNameTicketIndex].realNameParam={userRealNameId:this.state.checkedRealNameObj.bearerId,realName:this.state.checkedRealNameObj.bearerName,cardId:this.state.checkedRealNameObj.identity}),this.setState({ticketDetail:e}),this.closeCheckRealNameDialog()}else h.a.atMessage({message:"\u8bf7\u9009\u62e9\u89c2\u770b\u4eba",type:"error"})}},{key:"render",value:function(){var e=this,a=this.state.ticketDetail;return Object(p["jsxs"])(b["r"],{children:[this.state.checkRealNameDialog?Object(p["jsxs"])(b["r"],{className:"checkRealNameDialog-wrap flex direction ",children:[Object(p["jsx"])(b["r"],{className:"checkRealNameDialog-content-wrap flex1",children:Object(p["jsxs"])(b["r"],{className:"checkRealNameDialog-content",children:[Object(p["jsx"])(b["r"],{className:"checkRealNameDialog-title",children:"\u8bf7\u9009\u62e9\u89c2\u770b\u4eba"}),Object(p["jsx"])(b["r"],{className:"checkRealNameDialog-add-btn flex align-center",children:Object(p["jsxs"])(j["d"],{onClick:function(){h.a.navigateTo({url:"/pages/subPages/watcher/detail/index"})},children:[Object(p["jsx"])(j["l"],{value:"add-circle",size:"18",color:"#162038"}),"\u6dfb\u52a0\u89c2\u770b\u4eba"]})}),this.props.realNameList&&this.props.realNameList.length?this.props.realNameList.map((function(a){return Object(p["jsx"])(b["r"],{className:"checkRealNameDialog-radio-wrap",onClick:function(){e.checkedRealNameItemHandle(a)},children:Object(p["jsx"])(b["r"],{className:"checkRealNameDialog-item-wrap ticket-item-wrap",children:Object(p["jsx"])(b["e"],{className:"radio-list__label",for:1,children:Object(p["jsx"])(b["r"],{className:"radio-list__radio flex",value:1,children:Object(p["jsxs"])(b["r"],{className:"radio-content flex align-center",children:[Object(p["jsx"])(b["r"],{className:["my-radio-input",e.state.checkedRealNameObj.bearerId==a.bearerId?"my-radio-input-checked":"",e.checkSelectedBearer(a.bearerId)?"my-radio-disabled-radio":""].join(" ")}),Object(p["jsxs"])(b["r"],{className:"real-name-info-text flex flex1",children:[Object(p["jsx"])(b["r"],{className:"m_r16",children:a.bearerName}),Object(p["jsx"])(b["r"],{className:"m_r16",children:a.identifyTypeName}),Object(p["jsx"])(b["r"],{className:"m_r16",children:a.identity})]})]})})},1)})})})):Object(p["jsx"])(g["a"],{})]})}),Object(p["jsxs"])(b["r"],{className:"checkRealNameDialog-footer",children:[Object(p["jsx"])(j["d"],{className:"cancel-button",onClick:this.closeCheckRealNameDialog,children:"\u53d6\u6d88"}),Object(p["jsx"])(j["d"],{className:"confirm-button",onClick:this.clickCheckRealNameConfirmBtn,children:"\u786e\u5b9a"})]})]}):null,this.state.ticketDetail?Object(p["jsxs"])(b["r"],{className:"ticket-ticket-list-check-real-name-wrapper ticket-item-wrap",style:"border:none;",children:[Object(p["jsxs"])(b["r"],{className:"radio-content flex direction",children:[Object(p["jsxs"])(b["r"],{className:"product-info-wrap flex align-center space-between",children:[Object(p["jsxs"])(b["r"],{className:"left flex1 product-name-info",children:[Object(p["jsx"])(b["r"],{children:a.parentProductName}),Object(p["jsx"])(b["r"],{children:a.productName})]}),Object(p["jsxs"])(b["r"],{className:"ticket-num",children:["\u5171",Object(p["jsx"])(b["p"],{children:a.ticketList.length}),"\u5f20"]})]}),Object(p["jsx"])(b["r"],{className:"single-ticket-top flex direction m_b16 border-bottom",children:a.ticketList.map((function(a,t){return Object(p["jsxs"])(b["r"],{className:"check-real-name-ticket-and-real-name-wrap",children:[Object(p["jsxs"])(b["r"],{className:"single-ticket-radio-left flex space-between",children:[Object(p["jsx"])(b["p"],{className:"product-name",children:"0"==a.ticketType?"".concat(a.goodsName):"\u65e0\u5ea7 ".concat(a.ticketTn)}),Object(p["jsxs"])(b["r"],{className:"single-ticket-radio-right price-text",children:["\xa5 ",Number(a.specPrice).toFixed(2)]})]}),Object(p["jsxs"])(b["r"],{className:"real-name-info-wrap-wrap single-ticket-bottom flex space-between align-center",children:[a.realNameParam&&a.realNameParam.cardId?Object(p["jsxs"])(b["r"],{className:"real-name-info-wrap flex1",children:[Object(p["jsx"])(b["p"],{className:"real-name-info-name",children:a.realNameParam.realName}),Object(p["jsx"])(b["p"],{children:a.realNameParam.cardId})]}):Object(p["jsx"])(b["r"],{className:"real-name-info-wrap flex1",children:Object(p["jsx"])(b["p"],{children:"\u8bf7\u9009\u62e9\u5bf9\u5e94\u89c2\u770b\u4eba"})}),Object(p["jsx"])(j["d"],{onClick:function(){e.showCheckRealNameDialog(t)},children:"\u9009\u62e9"})]})]},t)}))})]}),Object(p["jsxs"])(b["r"],{className:"ticket-wrap-bottom-operation-wrap",children:[Object(p["jsx"])(j["d"],{className:"cancel-button",onClick:this.props.closeCheckRealNameDialog,children:"\u53d6\u6d88"}),Object(p["jsx"])(j["d"],{className:"confirm-button",onClick:function(){e.clickConfirmBtn()},children:"\u63d0\u4ea4"})]})]}):Object(p["jsx"])(g["a"],{})]})}}]),t}(m["Component"]),f=function(e){Object(r["a"])(t,e);var a=Object(n["a"])(t);function t(e){var c;return Object(i["a"])(this,t),c=a.call(this,e),c.state={showConfirmDialog:!1,revocationPassDetail:null,checkRealNameDialog:!1},c.clickConfirmBtn=c.clickConfirmBtn.bind(Object(l["a"])(c)),c.closeRevocationPass=c.closeRevocationPass.bind(Object(l["a"])(c)),c.revocationPass=c.revocationPass.bind(Object(l["a"])(c)),c.closeCheckRealNameDialog=c.closeCheckRealNameDialog.bind(Object(l["a"])(c)),c}return Object(s["a"])(t,[{key:"clickConfirmBtn",value:function(){if(this.state.revocationPassDetail.haveRealName)this.showCheckRealNameDialog();else{h.a.showLoading({title:""});var e,a=[],t=Object(k["a"])(this.state.revocationPassDetail.ticketList);try{for(t.s();!(e=t.n()).done;){var c=e.value;a.push({goodsId:c.goodsId,realNameParam:c.realNameParam,giveToTicketDetail:{giveRecordId:c.giveToTicketDetail.giveRecordId}})}}catch(e){t.e(e)}finally{t.f()}x["d"].acceptGive({ticketDetails:a}).then((function(e){h.a.hideLoading(),e.status?h.a.navigateTo({url:"/pages/reception-ticket/reception-ticket-confirm-page/index"}):h.a.atMessage({type:"error",message:e.msg})}))}}},{key:"showCheckRealNameDialog",value:function(){this.setState({showConfirmDialog:!1}),this.setState({checkRealNameDialog:!0})}},{key:"closeCheckRealNameDialog",value:function(){this.setState({checkRealNameDialog:!1,revocationPassDetail:null})}},{key:"closeRevocationPass",value:function(){this.setState({showConfirmDialog:!1,revocationPassDetail:null})}},{key:"revocationPass",value:function(e){this.setState({showConfirmDialog:!0,revocationPassDetail:e})}},{key:"render",value:function(){var e=this;this.props.data;return Object(p["jsxs"])(b["r"],{className:"ticket-ticket-list-wrap",children:[this.state.checkRealNameDialog?Object(p["jsx"])(O,{closeCheckRealNameDialog:this.closeCheckRealNameDialog,realNameList:this.props.realNameList,data:this.state.revocationPassDetail}):null,this.state.showConfirmDialog&&this.state.revocationPassDetail?Object(p["jsxs"])(b["r"],{className:"confirm-pass-dialog-wrap flex align-center justify-center",children:[Object(p["jsx"])(b["r"],{className:"confirm-pass-dialog-mark"}),Object(p["jsxs"])(b["r"],{className:"confirm-pass-dialog-content",children:[Object(p["jsx"])(b["r"],{className:"confirm-pass-title",children:"\u63a5\u6536\u7968\u4fe1\u606f"}),Object(p["jsxs"])(b["r"],{className:"confirm-pass-info flex align-center",children:[Object(p["jsxs"])(b["r"],{className:"flex1",children:[Object(p["jsx"])(b["r"],{children:this.state.revocationPassDetail.parentProductName}),Object(p["jsx"])(b["r"],{children:this.state.revocationPassDetail.productName})]}),Object(p["jsxs"])(b["r"],{className:"ticket-num",children:["\u5171",Object(p["jsx"])(b["p"],{children:this.state.revocationPassDetail.ticketList.length||0}),"\u5f20"]})]}),Object(p["jsxs"])(b["r"],{className:"confirm-explain-wrap",children:[Object(p["jsx"])(b["r"],{children:"\u63a5\u6536\u8bf4\u660e\uff1a"}),Object(p["jsxs"])(b["r"],{children:[Object(p["jsx"])(b["r"],{children:"1\u3001\u672c\u529f\u80fd\u4ec5\u652f\u6301\u65e0\u507f\u8f6c\u8ba9\uff0c\u60a8\u4e0d\u53ef\u501f\u52a9\u6b64\u529f\u80fd\u83b7\u53d6\u4efb\u4f55\u6536\u76ca\u6216\u8fdb\u884c\u4efb\u4f55\u5546\u4e1a\u5316\u4f7f\u7528\u3002\u5426\u5219\u4ea7\u751f\u4efb\u4f55\u7ea0\u7eb7\uff0c\u6211\u53f8\u4e0d\u627f\u62c5\u4efb\u4f55\u6cd5\u5f8b\u8d23\u4efb\uff1b"}),Object(p["jsx"])(b["r"],{children:"2\u3001\u7968\u7684\u6743\u76ca\u968f\u7968\u4e00\u8d77\u8f6c\u9001\uff0c\u82e5\u7968\u6743\u76ca\u5df2\u4f7f\u7528\uff0c\u63a5\u6536\u540e\u4ecd\u4e3a\u5df2\u4f7f\u7528\uff0c\u4e0d\u53ef\u518d\u6b21\u4f7f\u7528\uff0c\u8bf7\u63d0\u524d\u4e0e\u8f6c\u9001\u4eba\u8fdb\u884c\u6743\u76ca\u7684\u72b6\u6001\u786e\u8ba4\u3002"}),Object(p["jsx"])(b["r"],{children:"3\u3001\u8f6c\u9001\u53d1\u8d77\u540e2\u5c0f\u65f6\u5185\u53ef\u8fdb\u884c\u63a5\u6536\uff0c\u8d85\u8fc72\u5c0f\u65f6\u5219\u65e0\u6cd5\u518d\u63a5\u6536\uff0c\u7968\u54c1\u81ea\u52a8\u9000\u56de\u539f\u6301\u6709\u4eba\u8d26\u6237\uff1b"}),Object(p["jsx"])(b["r"],{children:"4\u3001\u60a8\u63a5\u6536\u7684\u7968\u82e5\u9700\u9000\u7968\uff0c\u9700\u7531\u539f\u8d2d\u4e70\u4eba\u8fdb\u884c\u7533\u8bf7\uff0c\u94b1\u6b3e\u5c06\u9000\u56de\u7ed9\u539f\u8d2d\u4e70\u4eba\u3002"})]})]}),Object(p["jsxs"])(b["r"],{className:"confirm-pass-footer",children:[Object(p["jsx"])(j["d"],{className:"cancel-button",onClick:this.closeRevocationPass,children:"\u53d6\u6d88"}),Object(p["jsx"])(j["d"],{className:"confirm-button",onClick:this.clickConfirmBtn,children:"\u786e\u8ba4\u63a5\u6536"})]})]})]}):null,this.state.checkRealNameDialog?null:Object(p["jsx"])(b["r"],{className:"ticket-list-title",children:Object(p["jsx"])(b["p"],{children:"\u5f85\u63a5\u6536\u7684\u7968\uff1a"})}),this.state.checkRealNameDialog?null:this.props.data.map((function(a,t){return Object(p["jsx"])(b["r"],{className:"single-ticket-item-wrap ticket-item-wrap",style:"".concat(t==e.props.data.length-1?"border:none":""),children:Object(p["jsxs"])(b["r"],{className:"radio-content flex direction",children:[Object(p["jsxs"])(b["r"],{className:"product-info-wrap flex align-center space-between",children:[Object(p["jsxs"])(b["r"],{className:"left flex1 product-name-info",children:[Object(p["jsx"])(b["r"],{children:a.parentProductName}),Object(p["jsx"])(b["r"],{children:a.productName})]}),Object(p["jsxs"])(b["r"],{className:"ticket-num",children:["\u5171",Object(p["jsx"])(b["p"],{children:a.ticketList.length}),"\u5f20"]})]}),Object(p["jsx"])(b["r"],{className:"single-ticket-top flex direction m_b16",children:a.ticketList.map((function(e,a){return Object(p["jsxs"])(b["r"],{className:"single-ticket-radio-left flex space-between",children:[Object(p["jsx"])(b["p"],{className:"product-name",children:"0"==e.ticketType?"".concat(e.goodsName):"\u65e0\u5ea7 ".concat(e.ticketTn)}),-1!=e.parentProductName.indexOf("\u7a7a\u4e2d\u5305\u623f")||!e.specPrice&&0!==e.specPrice?null:Object(p["jsxs"])(b["r"],{className:"single-ticket-radio-right price-text",children:["\xa5 ",Number(e.specPrice).toFixed(2)]})]},a)}))}),Object(p["jsxs"])(b["r"],{className:"single-ticket-bottom flex space-between align-center",children:[Object(p["jsxs"])(b["p"],{className:"stop-time-text",children:["\u63a5\u6536\u622a\u6b62\u65f6\u95f4:"," ",Object(N["a"])(a.giveToExpire).format("YYYY-MM-DD HH:mm")]}),Object(p["jsx"])(j["d"],{onClick:function(){e.revocationPass(a)},className:"jieshou-button",children:"\u63a5\u6536"})]})]})},t)})),Object(p["jsx"])(j["q"],{})]})}}]),t}(m["Component"]),v=(t(722),function(e){Object(r["a"])(t,e);var a=Object(n["a"])(t);function t(e){var c;return Object(i["a"])(this,t),c=a.call(this,e),Object(o["a"])(Object(l["a"])(c),"$instance",Object(d["getCurrentInstance"])()),c.state={ticketListData:null,realNameList:[]},c.getPageData=c.getPageData.bind(Object(l["a"])(c)),c}return Object(s["a"])(t,[{key:"componentDidShow",value:function(){var e=h.a.getStorageSync("TOKEN");if(!e)return h.a.atMessage({message:"\u8bf7\u5148\u767b\u5f55",type:"error"}),void h.a.navigateTo({url:"/pages/login/index"});this.setState({ticketListData:[]}),this.getPageData(),this.updateRealNameList()}},{key:"updateRealNameList",value:function(){var e=this;x["d"].getBearers().then((function(a){a.status?e.setState({realNameList:a.data}):h.a.atMessage({message:a.msg,type:"error"})}))}},{key:"getPageData",value:function(){var e=this,a=this.$instance.router.params;h.a.showLoading({title:""}),x["d"].receiveGives(a.batchGiveId?{batchGiveId:a.batchGiveId}:{}).then((function(a){console.log(a),h.a.hideLoading(),a.status?e.setState({ticketListData:a.data}):h.a.atMessage({message:a.msg,type:"error"})}))}},{key:"render",value:function(){return Object(p["jsxs"])(b["r"],{className:"ticket-reception-ticket-wrap",children:[this.state.ticketListData&&this.state.ticketListData.length?Object(p["jsx"])(f,{realNameList:this.state.realNameList,data:this.state.ticketListData||[]}):Object(p["jsx"])(g["a"],{}),Object(p["jsx"])(j["q"],{})]})}}]),t}(m["Component"])),D={navigationBarTitleText:"\u63a5\u6536\u7968",disableScroll:!0,backgroundTextStyle:"light",backgroundColor:"#F7F7F7"};Page(Object(c["createPageConfig"])(v,"pages/reception-ticket/index",{root:{cn:[]}},D||{})),a["default"]=v}},[[748,0,151,2,1,3]]]); 
 			}); 	require("pages/reception-ticket/index.js");
 		__wxRoute = 'pages/reception-ticket/reception-ticket-confirm-page/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/reception-ticket/reception-ticket-confirm-page/index.js';	define("pages/reception-ticket/reception-ticket-confirm-page/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../sub-common/3"),(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[288],{723:function(e,t,c){},801:function(e,t,c){"use strict";c.r(t);var n=c(6),a=c(7),i=c(8),o=c(10),r=c(11),s=c(3),l=c(1),u=c(2),g=c.n(u),b=(c(723),c(91)),p=c.n(b),j=c(4),k=c(0),d=function(e){Object(o["a"])(c,e);var t=Object(r["a"])(c);function c(e){return Object(a["a"])(this,c),t.call(this,e)}return Object(i["a"])(c,[{key:"closeRevocationPass",value:function(){this.setState({showConfirmDialog:!1,revocationPassDetail:null})}},{key:"gotoTicketPage",value:function(){g.a.switchTab({url:"/pages/ticket-package/index"})}},{key:"render",value:function(){var e=g.a.getCurrentInstance().router.params;return Object(k["jsxs"])(l["r"],{className:"reception-ticket-confirm-page-wrap",children:[Object(k["jsx"])(l["c"],{src:p.a,className:"success-img",mode:"widthFix"}),Object(k["jsx"])(l["r"],{className:"success-text",children:e.title||"\u9886\u53d6\u6210\u529f\uff01"}),Object(k["jsx"])(l["r"],{children:e.content&&"empty"==e.content?"":"\u60a8\u53ef\u4ee5\u8fdb\u5165\u7968\u5939\u67e5\u770b\u9886\u53d6\u7684\u7968"}),Object(k["jsx"])(j["d"],{onClick:this.gotoTicketPage,children:"\u53bb\u7968\u5939"})]})}}]),c}(s["Component"]),h={navigationBarTitleText:"\u9886\u7968",disableScroll:!0,backgroundTextStyle:"light",backgroundColor:"#F7F7F7"};Page(Object(n["createPageConfig"])(d,"pages/reception-ticket/reception-ticket-confirm-page/index",{root:{cn:[]}},h||{})),t["default"]=d}},[[801,0,159,2,1]]]); 
 			}); 	require("pages/reception-ticket/reception-ticket-confirm-page/index.js");
 	