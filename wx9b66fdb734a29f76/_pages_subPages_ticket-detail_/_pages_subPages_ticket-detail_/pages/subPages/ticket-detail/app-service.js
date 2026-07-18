/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx9=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx9:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx9 || [];
function gz$gwx9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_1)return __WXML_GLOBAL__.ops_cached.$gwx9_1
__WXML_GLOBAL__.ops_cached.$gwx9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_1);return __WXML_GLOBAL__.ops_cached.$gwx9_1
}
function gz$gwx9_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_2)return __WXML_GLOBAL__.ops_cached.$gwx9_2
__WXML_GLOBAL__.ops_cached.$gwx9_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_2);return __WXML_GLOBAL__.ops_cached.$gwx9_2
}
__WXML_GLOBAL__.ops_set.$gwx9=z;
__WXML_GLOBAL__.ops_init.$gwx9=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/subPages/ticket-detail/index.wxml','../../../base.wxml','./pages/subPages/ticket-detail/ticket-pass-on/index.wxml','../../../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_1()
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
var z=gz$gwx9_2()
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
	__wxAppCode__['pages/subPages/ticket-detail/index.json'] = {"navigationBarTitleText":"票详情","disableScroll":true,"backgroundTextStyle":"light","backgroundColor":"#F7F7F7","usingComponents":{"comp":"../../../comp"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/subPages/ticket-detail/index.wxml'] = [$gwx9, './pages/subPages/ticket-detail/index.wxml'];else __wxAppCode__['pages/subPages/ticket-detail/index.wxml'] = $gwx9( './pages/subPages/ticket-detail/index.wxml' );
		__wxAppCode__['pages/subPages/ticket-detail/ticket-pass-on/index.json'] = {"navigationBarTitleText":"转送管理","disableScroll":true,"backgroundTextStyle":"light","backgroundColor":"#F7F7F7","usingComponents":{"comp":"../../../../comp"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/subPages/ticket-detail/ticket-pass-on/index.wxml'] = [$gwx9, './pages/subPages/ticket-detail/ticket-pass-on/index.wxml'];else __wxAppCode__['pages/subPages/ticket-detail/ticket-pass-on/index.wxml'] = $gwx9( './pages/subPages/ticket-detail/ticket-pass-on/index.wxml' );
	
	__wxRoute = 'pages/subPages/ticket-detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/subPages/ticket-detail/index.js';	define("pages/subPages/ticket-detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[358],{695:function(e,t,c){},696:function(e,t,c){},697:function(e,t,c){},753:function(e,t,c){"use strict";c.r(t);var s=c(6),a=c(13),i=c(7),r=c(8),n=c(14),l=c(10),o=c(11),d=c(3),h=c(1),u=(c(695),c(90)),m=c(4),j=(c(696),c(61)),p=c.n(j),k=(c(697),c(0)),b=function(e){Object(l["a"])(c,e);var t=Object(o["a"])(c);function c(e){var s;return Object(i["a"])(this,c),s=t.call(this,e),s.state={},s}return Object(r["a"])(c,[{key:"componentDidMount",value:function(){this.setState({})}},{key:"getQrImg",value:function(e){return e?p.a.drawImg(e,{typeNumber:4,errorCorrectLevel:"M",size:200}):null}},{key:"render",value:function(){var e=this.props.right;return Object(k["jsxs"])(m["r"],{className:"ticket-right-use-modal",isOpened:this.props.isOpened,onClose:this.props.onClose,children:[Object(k["jsx"])(m["u"],{children:"\u4f7f\u7528\u6743\u76ca"}),Object(k["jsxs"])(m["t"],{children:[Object(k["jsxs"])(h["r"],{className:"ticket-right-use-container",children:[Object(k["jsx"])(h["r"],{className:"trum-qr-img m_tr16",children:Object(k["jsx"])(h["c"],{src:this.getQrImg(e.codeSeq)})}),Object(k["jsx"])(h["r"],{className:"trum-name m_tr32",children:e.rightsName}),e.codeKey?Object(k["jsxs"])(h["r"],{className:"trum-code-key m_tr32",children:["\u5151\u6362\u53e3\u4ee4\uff1a",e.codeKey]}):null,e.rightAmount&&e.rightAmount>0?Object(k["jsxs"])(h["r"],{className:"trum-amount m_tr16",children:["\uffe5",e.rightAmount]}):null]}),Object(k["jsx"])(h["r"],{className:"trum-other-tip",children:e.useDesc})]})]})}}]),c}(d["Component"]),x=c(2),g=c.n(x),O=c(9),N=c(17),f=c(15),T=c.n(f),v=c(25),y=function(e){Object(l["a"])(c,e);var t=Object(o["a"])(c);function c(e){var s;return Object(i["a"])(this,c),s=t.call(this,e),s.state={productId:"",ticketDetail:{},ticketList:[],curRight:{},ticketIndex:0,rightUseModalOpened:!1,qrFlashTimer:null,currentTicketIndex:0,swiperHeight:"490px",showUpSeatLayout:!1,upTicketDetail:null},s.batchUpTicket=s.batchUpTicket.bind(Object(n["a"])(s)),s}return Object(r["a"])(c,[{key:"componentDidMount",value:function(){var e=Object(x["getCurrentInstance"])().router.params.productId,t=void 0===e?null:e;this.setState({productId:t}),this.getTickets(t)}},{key:"componentWillUnmount",value:function(){this.state.qrFlashTimer&&clearTimeout(this.state.qrFlashTimer)}},{key:"changeTicketChecked",value:function(e){var t=this.state.upTicketDetail;t.sameGoodInfos[e].checked=!t.sameGoodInfos[e].checked,this.setState({upTicketDetail:t})}},{key:"getQrImg",value:function(e){return p.a.drawImg(e,{typeNumber:4,errorCorrectLevel:"M",size:200})}},{key:"getTickets",value:function(e){var t=this;O["e"].getTickets(e).then((function(e){if(e.status){var c=e.data,s=c.ticketList||[];t.setState({ticketDetail:c,ticketList:c.ticketList||[]}),setTimeout((function(){if(s.length>0){var e=s[0];e&&t.qrFlashTimerReset(0,e)}}))}else Object(N["a"])(e.msg||"\u7f51\u7edc\u5f02\u5e38\uff0c\u8bf7\u7a0d\u540e\u91cd\u8bd5")}))}},{key:"haveTicketMask",value:function(e){return[3,5,6,7,8].indexOf(e)>-1}},{key:"ticketDetailBuild",value:function(e,t){var c=this.haveTicketMask(e.ticketStatus);return Object(k["jsxs"])(h["r"],{className:c?"ticket-d-body is-overtime":"ticket-d-body",children:[Object(k["jsxs"])(h["r"],{className:"ticket-d-no",children:[Object(k["jsx"])(h["p"],{className:"color-red",children:t+1}),Object(k["jsx"])(h["p"],{children:" / "}),Object(k["jsxs"])(h["p"],{children:[this.state.ticketDetail.ticketCount," \u5f20"]})]}),Object(k["jsxs"])(h["r"],{className:"ticket-qr",children:[c&&Object(k["jsx"])(h["r"],{className:"ticket-stamp stamp-"+e.ticketStatus}),c?Object(k["jsx"])(h["r"],{className:"ticket-qr-overtime-tip",children:e.ticketStatusDesc}):Object(k["jsx"])(h["r"],{className:"ticket-qr-tip-top",children:["","\u8bf7\u6301\u7eb8\u8d28\u7968\u9a8c\u7968\u5165\u573a","\u4e8c\u7ef4\u780160\u79d2\u81ea\u52a8\u5237\u65b0,\u622a\u56fe\u65e0\u6548","\u51ed\u8d2d\u7968\u672c\u4eba\u8bc1\u4ef6\u539f\u4ef6\u5165\u573a"][e.ticketEnterMode]}),this.state.currentTicketIndex==t?Object(k["jsx"])(h["r"],{className:"ticket-dynamic-code ticket-dynamic-code".concat(e.ticketEnterMode),children:Object(k["jsx"])(h["c"],{mode:"widthFix",className:"ticket-dynamic-code-img",style:c?"opacity:.12":"1",src:2!=e.ticketEnterMode?e.ticketDynamicCode:e.ticketQr})}):Object(k["jsx"])(h["r"],{className:"ticket-dynamic-code-img-block"}),e.haveRealName&&e.realNameParam&&e.realNameParam.cardId?Object(k["jsxs"])(h["r"],{className:"tdc-realname-info",children:[Object(k["jsxs"])(h["r"],{className:"ticket-qr-tip m_t12",children:[e.realNameParam.realName," ",e.realNameParam.userRealNameId]}),Object(k["jsx"])(h["r"],{className:"ticket-qr-tip m_t8",children:e.realNameParam.cardId})]}):null]})]})}},{key:"ticketFooterBuild",value:function(e){var t=this;return Object(k["jsxs"])(h["r"],{className:this.haveTicketMask(e.ticketStatus)?"ticket-d-control is-overtime":"ticket-d-control",children:[Object(k["jsxs"])(h["r"],{className:"tdc-seat",children:[Object(k["jsxs"])(h["r"],{className:"tdc-seat-info",children:[Object(k["jsxs"])(h["r"],{className:"seat-info-row",children:[Object(k["jsx"])(h["p"],{className:"seat-info-label",children:"\u5165\u573a\u53e3\uff1a"}),Object(k["jsx"])(h["p"],{className:"seat-info-text",children:e.placeEntry})]}),Object(k["jsxs"])(h["r"],{className:"seat-info-row m_t16",children:[Object(k["jsx"])(h["p"],{className:"seat-info-label",children:"\u5ea7\u4f4d\u53f7/\u6863\u4f4d\uff1a"}),Object(k["jsx"])(h["p"],{className:"seat-info-text",children:e.goodsName})]}),Object(k["jsxs"])(h["r"],{className:"seat-info-row m_t16",children:[Object(k["jsx"])(h["p"],{className:"seat-info-label",children:"\u5165\u573a\u65b9\u5f0f\uff1a"}),Object(k["jsx"])(h["p"],{className:"seat-info-text",children:e.checkType})]}),Object(k["jsxs"])(h["r"],{className:"seat-info-row m_t16",children:[Object(k["jsx"])(h["p"],{className:"seat-info-label",children:"TN\uff1a"}),Object(k["jsx"])(h["p"],{className:"seat-info-text",children:e.ticketTn})]})]}),-1!=e.parentProductName.indexOf("\u7a7a\u4e2d\u5305\u623f")||!e.specPrice&&0!==e.specPrice?null:Object(k["jsx"])(h["r"],{className:"tdc-seat-control",children:Object(k["jsxs"])(h["r"],{className:"tdc-price f_s18",children:["\uffe5",e.specPrice]})})]}),e.haveUp&&Object(k["jsxs"])(h["r"],{className:"tdc-btns flex align-center justify-between m_t16",children:[Object(k["jsx"])(h["p"],{className:"text-grey f_s12",children:"\u60f3\u770b\u66f4\u597d\u7684\u6bd4\u8d5b\uff1f\u6765\u8bd5\u4e00\u8bd5\u6362\u8d2d\u5347\u7ea7"}),Object(k["jsx"])(m["d"],{className:"ticket-btn-primary m_0",onClick:function(){return t.toUpdateSeat(e)},children:"\u5347\u7ea7\u7968\u5ea7"})]})]})}},{key:"toUpdateSeat",value:function(e){var t=this;g.a.showLoading(),O["e"].upgradeBoxofficeQuery({orderGoodsId:e.orderGoodsId}).then((function(c){g.a.hideLoading(),c.status?c.data.sameGoodCount&&0!=c.data.sameGoodCount&&c.data.sameGoodInfos&&0!=c.data.sameGoodInfos.length?t.setState({showUpSeatLayout:!0,upTicketDetail:c.data}):(g.a.setStorageSync("isRedirectToTicket",0),g.a.redirectTo({url:"/pages/trading/product-list/index?oldProductId=".concat(e.productId,"&oldSpecId=").concat(e.specId,"&oldOrderGoodsIds=").concat(e.orderGoodsId)})):g.a.atMessage({type:"error",message:c.msg})})).catch((function(){g.a.hideLoading(),g.a.atMessage({type:"error",message:"\u7f51\u7edc\u5f02\u5e38\uff0c\u8bf7\u7a0d\u540e\u518d\u8bd5"})}))}},{key:"batchUpTicket",value:function(){var e=this.state.upTicketDetail,t=[e.orderGoodInfo.orderGoodsId];e.sameGoodInfos.forEach((function(e){e.checked&&t.push(e.orderGoodsId)})),g.a.setStorageSync("isRedirectToTicket",0),g.a.redirectTo({url:"/pages/trading/product-list/index?oldProductId=".concat(e.productId,"&oldSpecId=").concat(e.specId,"&oldOrderGoodsIds=").concat(t.join())})}},{key:"toUseRight",value:function(e){if(!e.useStatus)switch(e.jumpType){case 2:e.jumpAppId&&e.jumpUrl&&g.a.navigateToMiniProgram({appId:e.jumpAppId,path:e.jumpUrl,fail:function(){console.log(e,"navigateToMiniProgram Error")}});break;case 1:this.setState({curRight:e,rightUseModalOpened:!0});case 3:e.jumpUrl&&g.a.navigateTo({url:"/pages/other-pages/webview-page/index?src="+encodeURIComponent(e.jumpUrl)});break}}},{key:"ticketChange",value:function(e){var t=e.detail&&e.detail.current;void 0!==t&&(this.setState({currentTicketIndex:t}),this.getTicketDetail(t))}},{key:"getTicketDetail",value:function(e){var t=this,c=this.state.ticketList,s=c[e];s&&O["e"].getTicketDetail(s.ticketId).then((function(c){c.status&&t.qrFlashTimerReset(e,c.data)}))}},{key:"qrFlashTimerReset",value:function(e,t){var c=this,s=this.state.ticketList;s[e]=Object(a["a"])({},t),this.setState({ticketList:s,ticketIndex:e});var i=t.expire;!i||i<30?i=30:i+=1;var r=this.state.qrFlashTimer;r&&clearTimeout(r),2==t.ticketEnterMode&&(s[e]=Object(a["a"])(Object(a["a"])({},t),{},{ticketQr:this.getQrImg(t.ticketCode)}),r=setTimeout((function(){c.getTicketDetail(e)}),1e3*i),this.setState({qrFlashTimer:r})),this.setState({swiperHeight:"490px"}),setTimeout((function(){var t=g.a.createSelectorQuery();t.select("#ticket-card-item-"+e).boundingClientRect(),t.exec((function(e){e[0]&&e[0].height&&c.setState({swiperHeight:e[0].height+"px"})}))}),400)}},{key:"rightUseModalCloseHandle",value:function(){this.setState({rightUseModalOpened:!1})}},{key:"goToTicketPassOn",value:function(){var e=Object(x["getCurrentInstance"])().router.params.productId,t=void 0===e?null:e;g.a.navigateTo({url:"/pages/subPages/ticket-detail/ticket-pass-on/index?productId="+t})}},{key:"timeFilter",value:function(e){return T.a.updateLocale("zh-cn",{weekdays:"\u5468\u65e5_\u5468\u4e00_\u5468\u4e8c_\u5468\u4e09_\u5468\u56db_\u5468\u4e94_\u5468\u516d".split("_")}),e&&T()(e).format("yyyy-MM-DD ddd HH:mm")||"--"}},{key:"swiperChange",value:function(e){var t=this.state,c=t.ticketDetail,s=t.currentTicketIndex,a=s+e;a>c.ticketCount-1||a<0||this.setState({currentTicketIndex:a},(function(){0}))}},{key:"render",value:function(){var e=this,t=this.state,c=t.ticketDetail,s=t.ticketList,a=t.ticketIndex,i=t.currentTicketIndex,r=s[a]&&s[a].ticketRights,n=c.ticketCount;return Object(k["jsxs"])(h["r"],{className:"ticket-detail-container",children:[Object(k["jsxs"])(h["r"],{className:"ticket-title",children:[Object(k["jsxs"])(h["r"],{className:"ticket-title-top",children:[Object(k["jsx"])(h["r"],{className:"ticket-img-container",children:Object(k["jsx"])(h["r"],{className:"img",style:"background-image:url(".concat(c.productImg,")"),alt:""})}),Object(k["jsxs"])(h["r"],{className:"ticket-desc",children:[Object(k["jsx"])(h["r"],{className:"ticket-ppn",children:Object(k["jsxs"])(h["p"],{children:[c.parentProductName," "]})}),Object(k["jsx"])(h["r"],{className:"ticket-pn",children:Object(k["jsxs"])(h["p"],{children:[c.productName," "]})}),Object(k["jsxs"])(h["r"],{children:[Object(k["jsx"])(h["r"],{className:"ticket-pn",children:Object(k["jsxs"])(h["p"],{children:["\u6bd4\u8d5b\u65f6\u95f4\u4e0d\u65e9\u4e8e ",c.productStartTimeStr||this.timeFilter(c.productStartTime)]})}),!!c.placeName&&Object(k["jsx"])(h["r"],{className:"ticket-pn2",children:Object(k["jsx"])(h["p"],{children:c.placeName})})]})]})]}),Object(k["jsxs"])(h["r"],{className:"ticket-notes flex",children:[Object(k["jsx"])(h["p"],{className:"flex-1 p_r8",children:c.productNotice}),s[i]&&s[i].haveRealNameAdmission&&Object(k["jsx"])(h["r"],{className:"tdc-realname",children:s[i].realNameParam&&s[i].realNameParam.cardId?null:Object(k["jsx"])(m["d"],{onClick:function(){g.a.navigateTo({url:"/pages/other-pages/realname-authentication/index?ticketId=".concat(s[i].ticketId,"&orderGoodsId=").concat(s[i].orderGoodsId,"&goodsName=").concat(0==s[i].ticketType?s[i].goodsName:"\u65e0\u5ea7")})},className:"ticket-notes-btn m_l12",children:"\u5b9e\u540d\u7ed1\u5b9a"})})]})]}),Object(k["jsxs"])(h["r"],{className:"ticket-list",children:[Object(k["jsx"])(h["m"],{style:"height:".concat(this.state.swiperHeight),id:"swiperWrap",current:i,className:"ticket-card",onChange:function(t){return e.ticketChange(t)},children:c.ticketList&&c.ticketList.map((function(t,c){return Object(k["jsx"])(h["n"],{className:"ticket-card-item",children:c==i?Object(k["jsx"])(u["a"],{id:"ticket-card-item-"+c,detail:e.ticketDetailBuild(t,c),footer:e.ticketFooterBuild(t)}):Object(k["jsx"])(h["r"],{className:"loading-wrap",children:Object(k["jsx"])(m["c"],{mode:"center"})})},t.ticketId)}))}),i<n-1&&Object(k["jsx"])(h["r"],{className:"ticket-swiper-btn next-btn",onClick:function(){return e.swiperChange(1)},children:Object(k["jsx"])(m["l"],{value:"chevron-right",size:"30",color:"#302E6D"})}),i>0&&Object(k["jsx"])(h["r"],{className:"ticket-swiper-btn prev-btn",onClick:function(){return e.swiperChange(-1)},children:Object(k["jsx"])(m["l"],{value:"chevron-left",size:"30",color:"#302E6D"})})]}),r&&r.length?Object(k["jsxs"])(h["r"],{className:"ticket-rights",children:[Object(k["jsx"])(h["r"],{className:"right-title",children:"\u60a8\u7684\u4e13\u4eab\u6743\u76ca"}),Object(k["jsx"])(h["r"],{children:r.map((function(t,c){return Object(k["jsxs"])(h["r"],{className:t.useStatus?"ticket-right right-used":"ticket-right",children:[1===t.useStatus&&Object(k["jsx"])(h["r"],{className:"right-used-stamp"}),Object(k["jsxs"])(h["r"],{className:"right-info",children:[Object(k["jsx"])(h["r"],{className:"right-name",children:t.rightsName}),2==t.jumpType&&2!=t.useStatus&&t.codeKey?Object(k["jsxs"])(h["r"],{className:"right-desc m_tr16",children:["\u5151\u6362\u53e3\u4ee4\uff1a",t.codeKey]}):null,t.useDesc?Object(k["jsx"])(h["r"],{className:"right-desc m_tr16",children:t.useDesc}):null,t.startTime&&t.endTime?Object(k["jsxs"])(h["r"],{className:"right-desc m_tr16",children:[t.startTime," - ",t.endTime]}):null]}),Object(k["jsxs"])(h["r"],{className:"right-control",children:[t.rightAmount&&0!=t.rightAmount?Object(k["jsxs"])(h["r"],{className:"right-amount",children:["\uffe5",t.rightAmount]}):null,Object(k["jsx"])(h["r"],{children:Object(k["jsx"])(m["d"],{disabled:2==t.useStatus,className:"right-use-btn",onClick:function(){return e.toUseRight(t)},children:"\u53bb\u4f7f\u7528"})})]})]},c)}))})]}):null,Object(k["jsx"])(h["r"],{className:"ticket-list-block"}),Object(k["jsx"])(b,{isOpened:this.state.rightUseModalOpened,onClose:function(){return e.rightUseModalCloseHandle()},right:this.state.curRight}),Object(k["jsxs"])(m["j"],{isOpened:this.state.showUpSeatLayout,className:"upseat-float-layout",onClose:function(){e.setState({showUpSeatLayout:!1})},children:[Object(k["jsx"])(h["r"],{className:"title",children:"\u5347\u7ea7\u7968\u5ea7"}),this.state.upTicketDetail?Object(k["jsxs"])(k["Fragment"],{children:[Object(k["jsxs"])(h["r"],{className:"desc p_b12",children:["\u60a8\u5f53\u524d\u9009\u62e9\u4e86",Object(k["jsx"])(h["p"],{className:"red-text",children:"1"}),"\u5f20\u7968\u8fdb\u884c\u5347\u7ea7\uff0c\u540c\u573a\u6b21\u60a8\u8fd8\u6709\u5176\u4ed6",Object(k["jsx"])(h["p"],{className:"red-text",children:this.state.upTicketDetail.sameGoodCount}),"\u5f20\u540c\u4ef7\u683c\u7684\u7968\u53ef\u4ee5\u4e00\u8d77\u5347\u7ea7"]}),Object(k["jsxs"])(h["r"],{className:"pre-ticket-text flex space-between align-center p_b12",children:[Object(k["jsxs"])(h["r"],{className:"pre-ticket-name flex-1",children:["\u5df2\u9009\u7968\uff1a",this.state.upTicketDetail.orderGoodInfo.goodsName]}),Object(k["jsxs"])(h["r"],{className:"pre-ticket-price",children:["\uffe5",this.state.upTicketDetail.orderGoodInfo.specPrice.toFixed(2)]})]}),Object(k["jsx"])(h["r"],{className:"desc p_b8",children:"\u60a8\u8fd8\u53ef\u4ee5\u9009\u62e9\u4ee5\u4e0b\u7968\u4e00\u8d77\u5347\u7ea7\uff1a"}),Object(k["jsx"])(h["r"],{className:"ticket-list-wrap",children:this.state.upTicketDetail.sameGoodInfos.map((function(t,c){return Object(k["jsxs"])(h["r"],{className:"ticket-list-item flex space-between",onClick:function(){e.changeTicketChecked(c)},children:[Object(k["jsxs"])(h["r"],{children:[Object(k["jsx"])(v["a"],{className:"cart-checkbox",checked:t.checked}),t.goodsName]}),Object(k["jsxs"])(h["r"],{children:["\uffe5",t.specPrice.toFixed(2)]})]})}))})]}):null,Object(k["jsx"])(h["r"],{className:"footer",children:Object(k["jsx"])(m["d"],{className:"confirm-btn weight-500",onClick:this.batchUpTicket,children:"\u9009\u597d\u4e86\uff0c\u53bb\u5347\u7ea7"})})]}),Object(k["jsx"])(m["q"],{})]})}}]),c}(d["Component"]),I={navigationBarTitleText:"\u7968\u8be6\u60c5",disableScroll:!0,backgroundTextStyle:"light",backgroundColor:"#F7F7F7"};Page(Object(s["createPageConfig"])(y,"pages/subPages/ticket-detail/index",{root:{cn:[]}},I||{})),t["default"]=y}},[[753,0,2,1,3]]]); 
 			}); 	require("pages/subPages/ticket-detail/index.js");
 		__wxRoute = 'pages/subPages/ticket-detail/ticket-pass-on/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/subPages/ticket-detail/ticket-pass-on/index.js';	define("pages/subPages/ticket-detail/ticket-pass-on/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[360],{698:function(t,e,a){},699:function(t,e,a){},700:function(t,e,a){},701:function(t,e,a){},746:function(t,e,a){"use strict";a.r(e);var s=a(6),c=a(7),i=a(8),n=a(14),r=a(10),l=a(11),o=a(3),d=a(2),h=a.n(d),m=a(4),j=a(1),p=a(13),u=a(20),b=(a(698),a(25)),k=a(9),x=a(0),g=function(t){Object(r["a"])(a,t);var e=Object(l["a"])(a);function a(t){var s;return Object(c["a"])(this,a),s=e.call(this,t),s.state={checkedTicketInfo:!1,showConfirmDialog:!1,tel:"",checkedTicket:[],toastOpen:!1,toastText:"",checkedDataList:[]},s.ticketRadioClick=s.ticketRadioClick.bind(Object(n["a"])(s)),s.clickConfirmPass=s.clickConfirmPass.bind(Object(n["a"])(s)),s.clickConfirmBtn=s.clickConfirmBtn.bind(Object(n["a"])(s)),s}return Object(i["a"])(a,[{key:"ticketRadioClick",value:function(t){if(!this.state.checkedTicket||20!=this.state.checkedTicket.length){var e=Object(u["a"])(this.state.checkedTicket),a=e.indexOf(t);-1==a?e.push(t):e.splice(a,1),this.setState({checkedTicket:e}),console.log(this.state.checkedTicket)}}},{key:"clickConfirmPass",value:function(){var t=/^1[0-9]{10}$/,e=this.state.tel;if(t.test(e)){this.setState({checkedDataList:[]});var a=this.state.checkedTicket,s=this.props.data,c=[];a.forEach((function(t,e){c.push(Object(p["a"])({},s[t]))})),this.setState({checkedDataList:c,showConfirmDialog:!0})}else h.a.atMessage({message:"\u8bf7\u8f93\u5165\u6b63\u786e\u7684\u624b\u673a\u53f7",type:"error"})}},{key:"handleChange",value:function(t){return this.setState({tel:t}),t}},{key:"clickConfirmBtn",value:function(){var t=this;if(this.state.checkedTicketInfo){h.a.showLoading({title:""});var e=this.state.tel,a=this.state.checkedDataList.map((function(t){return t.orderGoodsId}));k["d"].giveInitiateGive({receivePhone:e,orderGoodsIds:a}).then((function(e){t.setState({checkedDataList:[],showConfirmDialog:!1}),h.a.hideLoading(),e.status?(h.a.atMessage({message:"\u8f6c\u9001\u6210\u529f",type:"success"}),t.props.getPageData()):h.a.atMessage({message:e.msg,type:"error"})}))}}},{key:"render",value:function(){var t=this,e=this.props.data;return Object(x["jsxs"])(j["r"],{className:"not-ticket-pass-on-wrap",children:[Object(x["jsx"])(j["r"],{className:"not-ticket-pass-on-title",children:Object(x["jsx"])(j["p"],{children:"\u9009\u62e9\u8981\u8f6c\u9001\u7684\u7968\uff1a"})}),this.state.checkedTicket&&this.state.checkedTicket.length?Object(x["jsxs"])(j["r"],{className:"pass-action-footer",children:[Object(x["jsxs"])(j["r"],{className:"pass-action-footer-tip flex align-center",children:[Object(x["jsx"])(m["l"],{value:"alert-circle",size:"18",color:"#e6a23c"}),Object(x["jsx"])(j["p"],{style:"padding-left:8px;",children:"\u4ec5\u652f\u6301\u5bf9\u5927\u9646\u624b\u673a\u53f7\u8f6c\u9001"})]}),Object(x["jsxs"])(j["r"],{className:"flex align-center pass-action-footer-input-wrap",children:[Object(x["jsx"])(m["n"],{value:this.state.tel,onChange:this.handleChange.bind(this),placeholder:"\u8bf7\u8f93\u5165\u63a5\u6536\u4eba\u624b\u673a\u53f7"}),Object(x["jsx"])(m["d"],{onClick:this.clickConfirmPass,children:"\u8f6c\u9001"})]})]}):null,Object(x["jsx"])(m["q"],{}),this.state.showConfirmDialog?Object(x["jsxs"])(j["r"],{className:"confirm-pass-dialog-wrap flex align-center justify-center",children:[Object(x["jsx"])(j["r"],{className:"confirm-pass-dialog-mark"}),Object(x["jsxs"])(j["r"],{className:"confirm-pass-dialog-content",children:[Object(x["jsx"])(j["r"],{className:"confirm-pass-title",children:"\u786e\u8ba4\u8f6c\u9001\u4fe1\u606f"}),Object(x["jsxs"])(j["r"],{className:"confirm-pass-info flex",children:[Object(x["jsx"])(j["r"],{children:"\u8f6c\u9001\u7968:"}),Object(x["jsxs"])(j["r"],{className:"flex1",children:[Object(x["jsx"])(j["r"],{children:this.props.parentProductName||""}),Object(x["jsx"])(j["r"],{children:this.props.productName||""}),Object(x["jsxs"])(j["r"],{children:["\u5171",this.state.checkedDataList.length,"\u5f20"]})]})]}),Object(x["jsxs"])(j["r"],{className:"confirm-pass-info",children:["\u63a5\u6536\u4eba:",this.state.tel]}),Object(x["jsxs"])(j["r"],{className:"confirm-explain-wrap",children:[Object(x["jsx"])(j["r"],{children:"\u8f6c\u9001\u8bf4\u660e\uff1a"}),Object(x["jsxs"])(j["r"],{children:[Object(x["jsx"])(j["r"],{children:"1\u3001\u672c\u529f\u80fd\u4ec5\u652f\u6301\u65e0\u507f\u8f6c\u8ba9\uff0c\u60a8\u4e0d\u53ef\u501f\u52a9\u6b64\u529f\u80fd\u83b7\u53d6\u4efb\u4f55\u6536\u76ca\u6216\u8fdb\u884c\u4efb\u4f55\u5546\u4e1a\u5316\u4f7f\u7528\u3002\u5426\u5219\u4ea7\u751f\u4efb\u4f55\u7ea0\u7eb7\uff0c\u6211\u53f8\u4e0d\u627f\u62c5\u4efb\u4f55\u6cd5\u5f8b\u8d23\u4efb\uff1b"}),Object(x["jsx"])(j["r"],{children:"2\u3001\u7968\u8fdb\u884c\u8f6c\u9001\u65f6\uff0c\u7968\u5bf9\u5e94\u7684\u6743\u76ca\u4e00\u5e76\u8fdb\u884c\u8f6c\u9001\uff0c\u82e5\u6743\u76ca\u5df2\u4f7f\u7528\u5219\u63a5\u6536\u4eba\u63a5\u53d7\u540e\u4ecd\u4e3a\u5df2\u4f7f\u7528\uff0c\u4e0d\u53ef\u518d\u6b21\u4f7f\u7528\uff1b"}),Object(x["jsx"])(j["r"],{children:"3\u3001\u8f6c\u9001\u53d1\u8d77\u540e2\u5c0f\u65f6\u5185\u53ef\u8fdb\u884c\u63a5\u6536\uff0c\u8d85\u8fc72\u5c0f\u65f6\u5219\u672c\u6b21\u8f6c\u9001\u5931\u8d25\uff0c\u7968\u54c1\u81ea\u52a8\u9000\u56de\u60a8\u7684\u8d26\u6237\uff1b"}),Object(x["jsx"])(j["r"],{children:"4\u3001\u60a8\u8d2d\u4e70\u7684\u7968\u5df2\u8f6c\u9001\u7684\u53ea\u80fd\u7531\u60a8\u7533\u8bf7\u9000\u7968\uff0c\u82e5\u53d1\u751f\u9000\u7968\uff0c\u94b1\u6b3e\u5c06\u9000\u56de\u7ed9\u60a8\u7684\u8d26\u6237\u3002\u9886\u53d6\u7684\u7968\u4e0d\u5305\u542b\u5728\u5185\u3002"})]})]}),Object(x["jsxs"])(j["r"],{className:"flex align-center send-ticket-modal-info-wrap",onClick:function(){t.setState({checkedTicketInfo:!t.state.checkedTicketInfo})},children:[Object(x["jsx"])(b["a"],{checked:this.state.checkedTicketInfo}),Object(x["jsx"])(j["p"],{children:"\u6211\u9605\u8bfb\u5e76\u5df2\u7406\u89e3\u4e0a\u8ff0\u8bf4\u660e"})]}),Object(x["jsxs"])(j["r"],{className:"confirm-pass-footer",children:[Object(x["jsx"])(m["d"],{className:"cancel-button",onClick:function(){t.setState({showConfirmDialog:!1,checkedTicketInfo:!1})},children:"\u53d6\u6d88"}),Object(x["jsx"])(m["d"],{className:this.state.checkedTicketInfo?"confirm-button":"confirm-button confirm-button-disabled",onClick:this.clickConfirmBtn,children:"\u8f6c\u9001"})]})]})]}):null,e.map((function(e,a){return Object(x["jsx"])(j["r"],{className:"single-ticket-item-wrap ticket-item-wrap",onClick:function(){t.ticketRadioClick(a)},children:Object(x["jsx"])(j["e"],{className:"radio-list__label",for:1,children:Object(x["jsx"])(j["r"],{className:"radio-list__radio flex",value:1,children:Object(x["jsxs"])(j["r"],{className:"radio-content flex align-center",children:[Object(x["jsx"])(b["a"],{checked:-1!=t.state.checkedTicket.indexOf(a)}),Object(x["jsxs"])(j["r"],{className:"single-ticket-radio-left flex direction",children:[Object(x["jsx"])(j["p"],{className:"product-name",children:"0"==e.ticketType?"".concat(e.goodsName):"\u65e0\u5ea7 ".concat(e.ticketTn)}),e.haveRealName&&e.realNameParam?Object(x["jsxs"])(j["p"],{className:"realname-info",children:[e.realNameParam.realName||""," ",e.realNameParam.cardId||""]}):null]}),Object(x["jsxs"])(j["r"],{className:"single-ticket-radio-right price-text",children:["\xa5 ",Number(e.specPrice).toFixed(2)]})]})})},1)})}))]})}}]),a}(o["Component"]),O=(a(699),a(5)),N=function(t){Object(r["a"])(a,t);var e=Object(l["a"])(a);function a(t){var s;return Object(c["a"])(this,a),s=e.call(this,t),s.state={revocationTicket:null,showRevocationPass:!1},s.revocationPass=s.revocationPass.bind(Object(n["a"])(s)),s.confirmRevocationPass=s.confirmRevocationPass.bind(Object(n["a"])(s)),s}return Object(i["a"])(a,[{key:"revocationPass",value:function(t){this.setState({showRevocationPass:!0,revocationTicket:t})}},{key:"confirmRevocationPass",value:function(){var t=this;h.a.showLoading({title:""}),k["d"].revocationGive(this.state.revocationTicket).then((function(e){t.setState({showRevocationPass:!1,revocationTicket:null}),h.a.hideLoading(),e.status?(t.props.getPageData(),h.a.atMessage({message:"\u64a4\u9500\u6210\u529f",type:"success"})):h.a.atMessage({message:e.msg,type:"error"})}))}},{key:"render",value:function(){var t=this,e=this.props.data;return Object(x["jsxs"])(j["r"],{className:"passing-on-wrap",children:[Object(x["jsx"])(m["r"],{isOpened:this.state.showRevocationPass,title:"\u63d0\u793a",cancelText:"\u53d6\u6d88",confirmText:"\u786e\u8ba4",onClose:function(){t.setState({showRevocationPass:!1})},onCancel:function(){t.setState({showRevocationPass:!1})},onConfirm:this.confirmRevocationPass,content:"\u786e\u5b9a\u64a4\u9500\u8f6c\u9001\u5417\uff1f"}),Object(x["jsx"])(j["r"],{className:"passing-on-title",children:Object(x["jsx"])(j["p"],{children:"\u8f6c\u9001\u4e2d\u7684\u7968\uff1a"})}),e.map((function(e,a){return Object(x["jsx"])(j["r"],{className:"single-ticket-item-wrap ticket-item-wrap",children:Object(x["jsxs"])(j["r"],{className:"radio-content flex direction",children:[Object(x["jsxs"])(j["r"],{className:"single-ticket-top flex space-between align-center m_b16",children:[Object(x["jsxs"])(j["r"],{className:"single-ticket-radio-left flex direction",children:[Object(x["jsx"])(j["p"],{className:"product-name",children:"0"==e.ticketType?"".concat(e.goodsName):"\u65e0\u5ea7 ".concat(e.ticketTn)}),e.haveRealName&&e.realNameParam?Object(x["jsxs"])(j["p"],{className:"realname-info",children:[e.realNameParam.realName||""," ",e.realNameParam.cardId||""]}):null]}),Object(x["jsxs"])(j["r"],{className:"single-ticket-radio-right price-text",children:["\xa5 ",Number(e.specPrice).toFixed(2)]})]}),Object(x["jsxs"])(j["r"],{className:"single-ticket-bottom flex space-between align-center",children:[Object(x["jsx"])(j["p"],{className:"stop-time-text",children:e.giveToTicketDetail&&e.giveToTicketDetail.giveToExpire?Object(O["a"])(e.giveToTicketDetail.giveToExpire).format("YYYY-MM-DD HH:mm")+"\u505c\u6b62":" "}),Object(x["jsx"])(m["d"],{onClick:function(){t.revocationPass(e)},children:"\u64a4\u9500"})]})]})})}))]})}}]),a}(o["Component"]),f=(a(700),function(t){Object(r["a"])(a,t);var e=Object(l["a"])(a);function a(t){var s;return Object(c["a"])(this,a),s=e.call(this,t),s.state={},s}return Object(i["a"])(a,[{key:"render",value:function(){var t=this.props.data;return Object(x["jsxs"])(j["r"],{className:"ticket-passed-on-wrap",children:[Object(x["jsx"])(j["r"],{className:"passed-on-title",children:Object(x["jsx"])(j["p"],{children:"\u5df2\u8f6c\u9001\u7684\u7968\uff1a"})}),t.map((function(t,e){return Object(x["jsx"])(j["r"],{className:"single-ticket-item-wrap ticket-item-wrap",children:Object(x["jsx"])(j["r"],{className:"radio-content flex direction",children:Object(x["jsxs"])(j["r"],{className:"single-ticket-top flex space-between m_b16",children:[Object(x["jsxs"])(j["r"],{className:"single-ticket-radio-left flex direction",children:[Object(x["jsx"])(j["p"],{className:"product-name",children:"0"==t.ticketType?"".concat(t.goodsName):"\u65e0\u5ea7 ".concat(t.ticketTn)}),t.haveRealName&&t.realNameParam?Object(x["jsxs"])(j["p"],{className:"realname-info",children:[t.realNameParam.realName||""," ",t.realNameParam.cardId||""]}):null,t.ticketRights&&t.ticketRights.length?t.ticketRights.map((function(t){return Object(x["jsxs"])(j["p"],{className:"real-name-give-info",children:["\u8d60\u9001:",t.rightsName]})})):null,t.giveToTicketDetail&&t.giveToTicketDetail.receivePhone?Object(x["jsxs"])(j["p"],{className:"recipient-tel-time",children:["\u63a5\u6536\u4eba:",t.giveToTicketDetail.receivePhone]}):null,t.giveToTicketDetail&&t.giveToTicketDetail.receiveTime?Object(x["jsxs"])(j["p"],{className:"recipient-tel-time",children:["\u63a5\u6536\u65f6\u95f4:",Object(O["a"])(t.giveToTicketDetail.receiveTime).format("YYYY-MM-DD HH:mm")]}):null]}),Object(x["jsxs"])(j["r"],{className:"single-ticket-radio-right price-text",children:["\xa5 ",Number(t.specPrice).toFixed(2)]})]})})})}))]})}}]),a}(o["Component"])),D=a(24),v=(a(701),function(t){Object(r["a"])(a,t);var e=Object(l["a"])(a);function a(t){var s;return Object(c["a"])(this,a),s=e.call(this,t),s.state={listData:null,toastOpen:!1,toastText:"",currentTab:0},s.getPageData=s.getPageData.bind(Object(n["a"])(s)),s}return Object(i["a"])(a,[{key:"componentDidShow",value:function(){this.getPageData()}},{key:"clickTabItem",value:function(t){this.setState({currentTab:t})}},{key:"getPageData",value:function(){var t=this,e=h.a.getCurrentInstance().router.params;e&&e.productId?(h.a.showLoading({title:""}),k["d"].giveTicketList({productId:e.productId}).then((function(e){h.a.hideLoading(),e.status?t.setState({listData:e.data}):h.a.atMessage({message:e.msg,type:"error"})}))):h.a.atMessage({message:"\u672a\u83b7\u53d6\u5230\u573a\u6b21\u4fe1\u606f",type:"error"})}},{key:"render",value:function(){var t=[{title:"\u5168\u90e8"},{title:"\u672a\u8f6c\u9001"},{title:"\u8f6c\u9001\u4e2d"},{title:"\u5df2\u8f6c\u9001"}];return Object(x["jsxs"])(j["r"],{className:"ticket-pass-on-wrap",children:[this.state.listData?Object(x["jsx"])(j["r"],{className:"ticket-pass-on-stop-time-wrap",children:Object(x["jsxs"])(j["r"],{className:"flex align-center",children:[Object(x["jsx"])(j["p"],{className:"iconfont icon-gonggao-1 gonggao-icon"}),"\u672c\u573a\u6b21\u5c06\u4e8e",Object(O["a"])(this.state.listData.productEndTime).format("YYYY-MM-DD HH:mm"),"\u505c\u6b62\u8f6c\u9001"]})}):null,Object(x["jsx"])(m["A"],{current:this.state.currentTab,tabList:t,onClick:this.clickTabItem.bind(this)}),this.state.listData?Object(x["jsx"])(j["r"],{className:"at-tabs__body__content",children:[Object(x["jsxs"])(j["r"],{index:0,children:[Object(x["jsxs"])(j["r"],{className:"product-name-wrap",children:[Object(x["jsx"])(j["p"],{className:"parent-product-name",children:this.state.listData&&this.state.listData.parentProductName?this.state.listData.parentProductName:""}),Object(x["jsx"])(j["p"],{className:"product-name",children:this.state.listData&&this.state.listData.productName?this.state.listData.productName:""})]}),this.state.listData.ticketMap[1]&&this.state.listData.ticketMap[1].length?Object(x["jsx"])(g,{getPageData:this.getPageData,parentProductName:this.state.listData.parentProductName,productName:this.state.listData.productName,data:this.state.listData.ticketMap[1]||[]}):null,this.state.listData.ticketMap[2]&&this.state.listData.ticketMap[2].length?Object(x["jsx"])(N,{getPageData:this.getPageData,parentProductName:this.state.listData.parentProductName,productName:this.state.listData.productName,data:this.state.listData.ticketMap[2]||[]}):null,this.state.listData.ticketMap[3]&&this.state.listData.ticketMap[3].length?Object(x["jsx"])(f,{parentProductName:this.state.listData.parentProductName,productName:this.state.listData.productName,data:this.state.listData.ticketMap[3]||[]}):null]}),Object(x["jsxs"])(j["r"],{index:1,children:[Object(x["jsxs"])(j["r"],{className:"product-name-wrap",children:[Object(x["jsx"])(j["p"],{className:"parent-product-name",children:this.state.listData&&this.state.listData.parentProductName?this.state.listData.parentProductName:""}),Object(x["jsx"])(j["p"],{className:"product-name",children:this.state.listData&&this.state.listData.productName?this.state.listData.productName:""})]}),this.state.listData.ticketMap[1]&&this.state.listData.ticketMap[1].length?Object(x["jsx"])(g,{getPageData:this.getPageData,parentProductName:this.state.listData.parentProductName,productName:this.state.listData.productName,data:this.state.listData.ticketMap[1]||[]}):Object(x["jsx"])(D["a"],{})]}),Object(x["jsxs"])(j["r"],{index:2,children:[Object(x["jsxs"])(j["r"],{className:"product-name-wrap",children:[Object(x["jsx"])(j["p"],{className:"parent-product-name",children:this.state.listData&&this.state.listData.parentProductName?this.state.listData.parentProductName:""}),Object(x["jsx"])(j["p"],{className:"product-name",children:this.state.listData&&this.state.listData.productName?this.state.listData.productName:""})]}),this.state.listData.ticketMap[2]&&this.state.listData.ticketMap[2].length?Object(x["jsx"])(N,{getPageData:this.getPageData,parentProductName:this.state.listData.parentProductName,productName:this.state.listData.productName,data:this.state.listData.ticketMap[2]||[]}):Object(x["jsx"])(D["a"],{})]}),Object(x["jsxs"])(j["r"],{index:3,children:[Object(x["jsxs"])(j["r"],{className:"product-name-wrap",children:[Object(x["jsx"])(j["p"],{className:"parent-product-name",children:this.state.listData&&this.state.listData.parentProductName?this.state.listData.parentProductName:""}),Object(x["jsx"])(j["p"],{className:"product-name",children:this.state.listData&&this.state.listData.productName?this.state.listData.productName:""})]}),this.state.listData.ticketMap[3]&&this.state.listData.ticketMap[3].length?Object(x["jsx"])(f,{parentProductName:this.state.listData.parentProductName,productName:this.state.listData.productName,data:this.state.listData.ticketMap[3]||[]}):Object(x["jsx"])(D["a"],{})]})][this.state.currentTab]}):null,Object(x["jsx"])(m["q"],{})]})}}]),a}(o["Component"])),P={navigationBarTitleText:"\u8f6c\u9001\u7ba1\u7406",disableScroll:!0,backgroundTextStyle:"light",backgroundColor:"#F7F7F7"};Page(Object(s["createPageConfig"])(v,"pages/subPages/ticket-detail/ticket-pass-on/index",{root:{cn:[]}},P||{})),e["default"]=v}},[[746,0,2,1,3]]]); 
 			}); 	require("pages/subPages/ticket-detail/ticket-pass-on/index.js");
 	