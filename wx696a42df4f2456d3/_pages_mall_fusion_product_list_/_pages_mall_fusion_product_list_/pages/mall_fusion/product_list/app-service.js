/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx20=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx20:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx20 || [];
function gz$gwx20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_1)return __WXML_GLOBAL__.ops_cached.$gwx20_1
__WXML_GLOBAL__.ops_cached.$gwx20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([[7],[3,'cls']])
Z([[7],[3,'anonymousState__temp']])
Z([3,'b-inspiration-gift-product-item-img-wrap'])
Z([[7],[3,'anonymousState__temp2']])
Z([[7],[3,'$compid__2688']])
Z([[2,'!'],[[7],[3,'hasStock']]])
Z([3,'b-inspiration-gift-product-item-bottom-wrapper'])
Z([[2,'>'],[[6],[[7],[3,'tags']],[3,'length']],[1,0]])
Z([[7],[3,'anonymousState__temp4']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_1);return __WXML_GLOBAL__.ops_cached.$gwx20_1
}
function gz$gwx20_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_2)return __WXML_GLOBAL__.ops_cached.$gwx20_2
__WXML_GLOBAL__.ops_cached.$gwx20_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'c-product-item-hor'])
Z([[2,'!'],[[7],[3,'hasStock']]])
Z([3,'c-product-item__info'])
Z([[7],[3,'anonymousState__temp']])
Z([[2,'>'],[[6],[[7],[3,'tags']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx20_2);return __WXML_GLOBAL__.ops_cached.$gwx20_2
}
function gz$gwx20_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_3)return __WXML_GLOBAL__.ops_cached.$gwx20_3
__WXML_GLOBAL__.ops_cached.$gwx20_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'b-mall-fusion-banner-wrap'])
Z([[7],[3,'anonymousState__temp']])
Z([1,true])
Z([3,'$AF0'])
Z(z[3])
Z([3,'b-mall-fusion-banner-body'])
Z([1,3000])
Z([[7],[3,'anonymousState__temp2']])
Z([3,'index'])
Z([3,'dt'])
Z([[7],[3,'loopArray1001']])
Z([3,'src'])
Z([[6],[[7],[3,'dt']],[3,'$compid__2693']])
Z([[2,'>'],[[6],[[7],[3,'data']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx20_3);return __WXML_GLOBAL__.ops_cached.$gwx20_3
}
function gz$gwx20_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_4)return __WXML_GLOBAL__.ops_cached.$gwx20_4
__WXML_GLOBAL__.ops_cached.$gwx20_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'idx'])
Z([3,'dt'])
Z([[7],[3,'loopArray999']])
Z([3,'$LS__temp3'])
Z([3,'$AF0'])
Z([3,'b-magic-cube-item'])
Z([[6],[[7],[3,'dt']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'dt']],[3,'$LS__temp5']])
Z([[6],[[7],[3,'dt']],[3,'$compid__2692']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_4);return __WXML_GLOBAL__.ops_cached.$gwx20_4
}
function gz$gwx20_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_5)return __WXML_GLOBAL__.ops_cached.$gwx20_5
__WXML_GLOBAL__.ops_cached.$gwx20_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'b-mall-component-a-wrap'])
Z([[7],[3,'anonymousState__temp']])
Z([[2,'&&'],[[7],[3,'publicPicUrl']],[[2,'>'],[[6],[[7],[3,'publicPicUrl']],[3,'length']],[1,0]]])
Z([3,'idx'])
Z([3,'md'])
Z([[7],[3,'loopArray998']])
Z([3,'name'])
Z([3,'$AF0'])
Z([3,'b-mall-component-a-bottom-item'])
Z([[6],[[7],[3,'md']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'md']],[3,'$LS__temp4']])
Z([[2,'!=='],[[7],[3,'idx']],[[2,'-'],[[6],[[7],[3,'data']],[3,'length']],[1,1]]])
Z([[6],[[7],[3,'md']],[3,'hasNoStock']])
Z([3,'b-mall-component-a-bottom-item-name-wrap'])
Z([[2,'>'],[[6],[[6],[[7],[3,'md']],[3,'tags']],[3,'length']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'dict']],[[7],[3,'display']]],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx20_5);return __WXML_GLOBAL__.ops_cached.$gwx20_5
}
function gz$gwx20_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_6)return __WXML_GLOBAL__.ops_cached.$gwx20_6
__WXML_GLOBAL__.ops_cached.$gwx20_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'idx'])
Z([3,'dt'])
Z([[7],[3,'loopArray997']])
Z([3,'itemNo'])
Z([3,'$AF0'])
Z([[6],[[7],[3,'dt']],[3,'cls']])
Z([[6],[[7],[3,'dt']],[3,'_$indexKey']])
Z([3,'this'])
Z([[2,'>'],[[6],[[6],[[7],[3,'dt']],[3,'tags']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx20_6);return __WXML_GLOBAL__.ops_cached.$gwx20_6
}
function gz$gwx20_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_7)return __WXML_GLOBAL__.ops_cached.$gwx20_7
__WXML_GLOBAL__.ops_cached.$gwx20_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'b-mall-component-c-list'])
Z([[7],[3,'anonymousState__temp']])
Z([[2,'&&'],[[7],[3,'publicPicUrl']],[[2,'>'],[[6],[[7],[3,'publicPicUrl']],[3,'length']],[1,0]]])
Z([[7],[3,'$compid__2687']])
Z([3,'idx'])
Z([3,'dt'])
Z([[7],[3,'loopArray995']])
Z([3,'itemNo'])
Z([3,'$AF0'])
Z([[6],[[7],[3,'dt']],[3,'cls']])
Z([[6],[[7],[3,'dt']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'dt']],[3,'$compid__2686']])
Z([3,'b-mall-component-c-bottom-product-info-wrap'])
Z([[6],[[7],[3,'dt']],[3,'$LS__temp5']])
Z([[2,'>'],[[6],[[6],[[7],[3,'dt']],[3,'tags']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx20_7);return __WXML_GLOBAL__.ops_cached.$gwx20_7
}
function gz$gwx20_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_8)return __WXML_GLOBAL__.ops_cached.$gwx20_8
__WXML_GLOBAL__.ops_cached.$gwx20_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!'],[[7],[3,'hiddenStyleSelector']]])
})(__WXML_GLOBAL__.ops_cached.$gwx20_8);return __WXML_GLOBAL__.ops_cached.$gwx20_8
}
function gz$gwx20_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_9)return __WXML_GLOBAL__.ops_cached.$gwx20_9
__WXML_GLOBAL__.ops_cached.$gwx20_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'loopArray1002']])
Z([3,'$LS__temp2'])
Z([3,'$AF0'])
Z([3,'b-mall-fusion-fresh-food-tab-item'])
Z([[6],[[7],[3,'item']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[7],[3,'item']],[3,'selected']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_9);return __WXML_GLOBAL__.ops_cached.$gwx20_9
}
function gz$gwx20_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_10)return __WXML_GLOBAL__.ops_cached.$gwx20_10
__WXML_GLOBAL__.ops_cached.$gwx20_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_10);return __WXML_GLOBAL__.ops_cached.$gwx20_10
}
function gz$gwx20_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_11)return __WXML_GLOBAL__.ops_cached.$gwx20_11
__WXML_GLOBAL__.ops_cached.$gwx20_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'b-mall-fusion-banner-top-img-wrap'])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'$compid__2696']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_11);return __WXML_GLOBAL__.ops_cached.$gwx20_11
}
function gz$gwx20_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_12)return __WXML_GLOBAL__.ops_cached.$gwx20_12
__WXML_GLOBAL__.ops_cached.$gwx20_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'==='],[[7],[3,'display']],[1,'oneRowOne']])
Z([[7],[3,'$compid__2689']])
Z([[2,'||'],[[2,'==='],[[7],[3,'display']],[1,'oneRowThree']],[[2,'==='],[[7],[3,'display']],[1,'oneRowTwo']]])
Z([[7],[3,'$compid__2690']])
Z([[2,'==='],[[7],[3,'display']],[1,'vertical']])
Z([[7],[3,'$compid__2691']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_12);return __WXML_GLOBAL__.ops_cached.$gwx20_12
}
function gz$gwx20_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_13)return __WXML_GLOBAL__.ops_cached.$gwx20_13
__WXML_GLOBAL__.ops_cached.$gwx20_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'mall-fusion-top-menu-module'])
Z([[7],[3,'$compid__2694']])
Z([[7],[3,'$compid__2695']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_13);return __WXML_GLOBAL__.ops_cached.$gwx20_13
}
function gz$gwx20_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_14)return __WXML_GLOBAL__.ops_cached.$gwx20_14
__WXML_GLOBAL__.ops_cached.$gwx20_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_14);return __WXML_GLOBAL__.ops_cached.$gwx20_14
}
function gz$gwx20_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_15)return __WXML_GLOBAL__.ops_cached.$gwx20_15
__WXML_GLOBAL__.ops_cached.$gwx20_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2006']])
Z([3,'p-mall-fusion-product-list-wrap'])
Z([[7],[3,'$compid__2008']])
Z([3,'$AF1'])
Z([3,'p-mall-fusion-product-list'])
Z([[7],[3,'anonymousState__temp4']])
Z([[7],[3,'scrollIntoView']])
Z([1,true])
Z(z[8])
Z([[7],[3,'anonymousState__temp3']])
Z([3,'index'])
Z([3,'pm'])
Z([[7],[3,'loopArray669']])
Z([3,'$LS__temp6'])
Z(z[0])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'posterModule']])
Z([[6],[[7],[3,'pm']],[3,'$compid__1999']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'couponsModule']])
Z([3,'$LS__temp8'])
Z([[6],[[7],[3,'pm']],[3,'$compid__2000']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'topMenuModule']])
Z([3,'$LS__temp10'])
Z([[6],[[7],[3,'pm']],[3,'$compid__2001']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'imageModule']])
Z([3,'$LS__temp12'])
Z([[6],[[7],[3,'pm']],[3,'$compid__2002']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'navigationModule']])
Z([3,'$LS__temp14'])
Z([[6],[[7],[3,'pm']],[3,'$compid__2003']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'magicModule']])
Z([3,'$LS__temp16'])
Z([[6],[[7],[3,'pm']],[3,'$compid__2004']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'productModule']])
Z([3,'$LS__temp18'])
Z([[6],[[7],[3,'pm']],[3,'$compid__2005']])
Z([[2,'==='],[[6],[[6],[[7],[3,'pm']],[3,'$original']],[3,'id']],[1,'assistBlankModule']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'>'],[[6],[[7],[3,'categoryProducts']],[3,'length']],[1,0]]])
Z([[7],[3,'itemWrapCls']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderClosureCategoryProducts'])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderClosureTips'])
Z([[2,'&&'],[[2,'<='],[[6],[[7],[3,'categoryProducts']],[3,'length']],[1,0]],[[2,'<='],[[6],[[7],[3,'pageModules']],[3,'length']],[1,0]]])
Z([[7],[3,'$compid__2009']])
Z([[7],[3,'showBagDetail']])
Z([[2,'!'],[[7],[3,'showBagDetail']]])
Z([[7],[3,'$compid__2010']])
Z(z[45])
Z([[7],[3,'$compid__2011']])
Z([3,'skeleton'])
Z([[7],[3,'$compid__2007']])
Z(z[42])
Z([3,'renderClosureWaterfallProducts'])
Z([3,'p-mall-fusion-inspiration-gift-product-wrap'])
Z([3,'idx'])
Z([3,'product'])
Z([[7],[3,'loopArray670']])
Z([3,'$LS__temp29'])
Z([[6],[[7],[3,'product']],[3,'$compid__2012']])
Z(z[55])
Z(z[56])
Z([[7],[3,'loopArray671']])
Z([3,'$LS__temp31'])
Z([[6],[[7],[3,'product']],[3,'$compid__2013']])
Z(z[40])
Z([[7],[3,'isShowTwoItem']])
Z([[10],[[7],[3,'anonymousState__temp32']]])
Z(z[53])
Z(z[55])
Z([3,'dt'])
Z([[7],[3,'loopArray672']])
Z([3,'$LS__temp34'])
Z([[6],[[7],[3,'dt']],[3,'$compid__2014']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_15);return __WXML_GLOBAL__.ops_cached.$gwx20_15
}
__WXML_GLOBAL__.ops_set.$gwx20=z;
__WXML_GLOBAL__.ops_init.$gwx20=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/mall_fusion/product_list/_product_list/category_detail_item.wxml','./pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxml','./pages/mall_fusion/product_list/_product_list/image_module.wxml','./pages/mall_fusion/product_list/_product_list/magic_module.wxml','./pages/mall_fusion/product_list/_product_list/mall_component_a.wxml','./pages/mall_fusion/product_list/_product_list/mall_component_b.wxml','./pages/mall_fusion/product_list/_product_list/mall_component_c.wxml','./pages/mall_fusion/product_list/_product_list/mall_filter.wxml','./pages/mall_fusion/product_list/_product_list/mall_tab.wxml','./pages/mall_fusion/product_list/_product_list/navigation_module.wxml','./pages/mall_fusion/product_list/_product_list/poster_module.wxml','./pages/mall_fusion/product_list/_product_list/product_module.wxml','./pages/mall_fusion/product_list/_product_list/top_menu_module.wxml','./pages/mall_fusion/product_list/components/coupon_module.wxml','./pages/mall_fusion/product_list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var oD=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var cF=_n('heytea-image')
_rz(z,cF,'compid',6,e,s,gg)
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(xC,oD)
var hG=_n('view')
_rz(z,hG,'class',8,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,9,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,10,e,s,gg)){cI.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(xC,hG)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx20_2()
var lK=_v()
_(r,lK)
if(_oz(z,0,e,s,gg)){lK.wxVkey=1
var aL=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,3,e,s,gg)){tM.wxVkey=1
}
var eN=_n('view')
_rz(z,eN,'class',4,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,5,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,6,e,s,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(aL,eN)
tM.wxXCkey=1
_(lK,aL)
}
lK.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx20_3()
var oR=_v()
_(r,oR)
if(_oz(z,0,e,s,gg)){oR.wxVkey=1
var fS=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var hU=_mz(z,'swiper',['autoplay',3,'bindchange',1,'circular',2,'class',3,'interval',4,'style',5],[],e,s,gg)
var oV=_v()
_(hU,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_n('heytea-image')
_rz(z,e2,'compid',13,lY,oX,gg)
_(aZ,e2)
return aZ
}
oV.wxXCkey=4
_2z(z,11,cW,e,s,gg,oV,'dt','index','src')
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,14,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
_(oR,fS)
}
oR.wxXCkey=1
oR.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx20_4()
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
var x5=_v()
_(o4,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_mz(z,'view',['bindtap',5,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'style',4],[],c8,f7,gg)
var oBB=_n('heytea-image')
_rz(z,oBB,'compid',10,c8,f7,gg)
_(cAB,oBB)
_(h9,cAB)
return h9
}
x5.wxXCkey=4
_2z(z,3,o6,e,s,gg,x5,'dt','idx','$LS__temp3')
}
o4.wxXCkey=1
o4.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx20_5()
var aDB=_v()
_(r,aDB)
if(_oz(z,0,e,s,gg)){aDB.wxVkey=1
var tEB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,3,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(tEB,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_mz(z,'view',['bindtap',8,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'style',4],[],oJB,xIB,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,13,oJB,xIB,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,14,oJB,xIB,gg)){cOB.wxVkey=1
}
var oPB=_n('view')
_rz(z,oPB,'class',15,oJB,xIB,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,16,oJB,xIB,gg)){lQB.wxVkey=1
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,17,oJB,xIB,gg)){aRB.wxVkey=1
}
lQB.wxXCkey=1
aRB.wxXCkey=1
_(hMB,oPB)
oNB.wxXCkey=1
cOB.wxXCkey=1
_(fKB,hMB)
return fKB
}
bGB.wxXCkey=2
_2z(z,6,oHB,e,s,gg,bGB,'md','idx','name')
eFB.wxXCkey=1
_(aDB,tEB)
}
aDB.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx20_6()
var eTB=_v()
_(r,eTB)
if(_oz(z,0,e,s,gg)){eTB.wxVkey=1
var bUB=_v()
_(eTB,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_mz(z,'view',['bindtap',5,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],oXB,xWB,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,9,oXB,xWB,gg)){o2B.wxVkey=1
}
o2B.wxXCkey=1
_(fYB,h1B)
return fYB
}
bUB.wxXCkey=2
_2z(z,3,oVB,e,s,gg,bUB,'dt','idx','itemNo')
}
eTB.wxXCkey=1
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx20_7()
var o4B=_v()
_(r,o4B)
if(_oz(z,0,e,s,gg)){o4B.wxVkey=1
var l5B=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,3,e,s,gg)){a6B.wxVkey=1
var t7B=_n('heytea-image')
_rz(z,t7B,'compid',4,e,s,gg)
_(a6B,t7B)
}
var e8B=_v()
_(l5B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_mz(z,'view',['bindtap',9,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],xAC,o0B,gg)
var hEC=_n('heytea-image')
_rz(z,hEC,'compid',13,xAC,o0B,gg)
_(cDC,hEC)
var oFC=_n('view')
_rz(z,oFC,'class',14,xAC,o0B,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,15,xAC,o0B,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(oFC,oHC)
if(_oz(z,16,xAC,o0B,gg)){oHC.wxVkey=1
}
cGC.wxXCkey=1
oHC.wxXCkey=1
_(cDC,oFC)
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=4
_2z(z,7,b9B,e,s,gg,e8B,'dt','idx','itemNo')
a6B.wxXCkey=1
a6B.wxXCkey=3
_(o4B,l5B)
}
o4B.wxXCkey=1
o4B.wxXCkey=3
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx20_8()
var aJC=_v()
_(r,aJC)
if(_oz(z,0,e,s,gg)){aJC.wxVkey=1
var tKC=_v()
_(aJC,tKC)
if(_oz(z,1,e,s,gg)){tKC.wxVkey=1
}
tKC.wxXCkey=1
}
aJC.wxXCkey=1
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx20_9()
var bMC=_v()
_(r,bMC)
if(_oz(z,0,e,s,gg)){bMC.wxVkey=1
var oNC=_v()
_(bMC,oNC)
var xOC=function(fQC,oPC,cRC,gg){
var oTC=_mz(z,'view',['bindtap',5,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],fQC,oPC,gg)
var cUC=_v()
_(oTC,cUC)
if(_oz(z,9,fQC,oPC,gg)){cUC.wxVkey=1
}
cUC.wxXCkey=1
_(cRC,oTC)
return cRC
}
oNC.wxXCkey=2
_2z(z,3,xOC,e,s,gg,oNC,'item','idx','$LS__temp2')
}
bMC.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx20_10()
var lWC=_v()
_(r,lWC)
if(_oz(z,0,e,s,gg)){lWC.wxVkey=1
}
lWC.wxXCkey=1
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx20_11()
var tYC=_v()
_(r,tYC)
if(_oz(z,0,e,s,gg)){tYC.wxVkey=1
var eZC=_mz(z,'view',['bindtap',1,'class',1,'style',2],[],e,s,gg)
var b1C=_n('heytea-image')
_rz(z,b1C,'compid',4,e,s,gg)
_(eZC,b1C)
_(tYC,eZC)
}
tYC.wxXCkey=1
tYC.wxXCkey=3
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx20_12()
var x3C=_v()
_(r,x3C)
if(_oz(z,0,e,s,gg)){x3C.wxVkey=1
var o4C=_v()
_(x3C,o4C)
if(_oz(z,1,e,s,gg)){o4C.wxVkey=1
var f5C=_n('mall-component-b')
_rz(z,f5C,'compid',2,e,s,gg)
_(o4C,f5C)
}
else if(_oz(z,3,e,s,gg)){o4C.wxVkey=2
var c6C=_n('mall-component-a')
_rz(z,c6C,'compid',4,e,s,gg)
_(o4C,c6C)
}
else if(_oz(z,5,e,s,gg)){o4C.wxVkey=3
var h7C=_n('mall-component-c')
_rz(z,h7C,'compid',6,e,s,gg)
_(o4C,h7C)
}
else{o4C.wxVkey=4
}
o4C.wxXCkey=1
o4C.wxXCkey=3
o4C.wxXCkey=3
o4C.wxXCkey=3
}
x3C.wxXCkey=1
x3C.wxXCkey=3
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx20_13()
var c9C=_v()
_(r,c9C)
if(_oz(z,0,e,s,gg)){c9C.wxVkey=1
var o0C=_n('view')
_rz(z,o0C,'class',1,e,s,gg)
var lAD=_n('mall-tab')
_rz(z,lAD,'compid',2,e,s,gg)
_(o0C,lAD)
var aBD=_n('mall-filter')
_rz(z,aBD,'compid',3,e,s,gg)
_(o0C,aBD)
_(c9C,o0C)
}
c9C.wxXCkey=1
c9C.wxXCkey=3
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx20_14()
var eDD=_v()
_(r,eDD)
if(_oz(z,0,e,s,gg)){eDD.wxVkey=1
}
eDD.wxXCkey=1
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
d_[x[14]]["renderClosureTips"]=function(e,s,r,gg){
var z=gz$gwx20_15()
var b=x[14]+':renderClosureTips'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_list/index.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[14]]["renderClosureWaterfallProducts"]=function(e,s,r,gg){
var z=gz$gwx20_15()
var b=x[14]+':renderClosureWaterfallProducts'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_list/index.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',54,e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('inspiration-gift-product-item')
_rz(z,cI,'compid',59,cF,fE,gg)
_(hG,cI)
return hG
}
xC.wxXCkey=4
_2z(z,57,oD,e,s,gg,xC,'product','idx','$LS__temp29')
var oJ=_v()
_(oB,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_n('inspiration-gift-product-item')
_rz(z,oP,'compid',64,tM,aL,gg)
_(eN,oP)
return eN
}
oJ.wxXCkey=4
_2z(z,62,lK,e,s,gg,oJ,'product','idx','$LS__temp31')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[14]]["renderClosureCategoryProducts"]=function(e,s,r,gg){
var z=gz$gwx20_15()
var b=x[14]+':renderClosureCategoryProducts'
r.wxVkey=b
gg.f=$gdc(f_["./pages/mall_fusion/product_list/index.wxml"],"",1)
if(p_[b]){_wl(b,x[14]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,66,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=_oz(z,68,e,s,gg)
var fE=_gd(x[14],oD,e_,d_)
if(fE){
var cF=_1z(z,67,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[14],1,3689)
}
else{oB.wxVkey=2
var hG=_v()
_(oB,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_n('inspiration-gift-product-item-hor')
_rz(z,tM,'compid',73,oJ,cI,gg)
_(lK,tM)
return lK
}
hG.wxXCkey=4
_2z(z,71,oH,e,s,gg,hG,'dt','idx','$LS__temp34')
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m14=function(e,s,r,gg){
var z=gz$gwx20_15()
var oFD=_v()
_(r,oFD)
if(_oz(z,0,e,s,gg)){oFD.wxVkey=1
var xGD=_n('ht-login-wrapper')
_rz(z,xGD,'compid',1,e,s,gg)
var oHD=_n('view')
_rz(z,oHD,'class',2,e,s,gg)
var oLD=_n('ht-header-status-bar')
_rz(z,oLD,'compid',3,e,s,gg)
_(oHD,oLD)
var cMD=_mz(z,'scroll-view',['bindscrolltolower',4,'class',1,'scrollIndicatorInsets',2,'scrollIntoView',3,'scrollWithAnimation',4,'scrollY',5,'style',6],[],e,s,gg)
var aPD=_v()
_(cMD,aPD)
var tQD=function(bSD,eRD,oTD,gg){
var oVD=_v()
_(oTD,oVD)
if(_oz(z,15,bSD,eRD,gg)){oVD.wxVkey=1
var fWD=_v()
_(oVD,fWD)
if(_oz(z,16,bSD,eRD,gg)){fWD.wxVkey=1
var cXD=_n('poster-module')
_rz(z,cXD,'compid',17,bSD,eRD,gg)
_(fWD,cXD)
}
else if(_oz(z,18,bSD,eRD,gg)){fWD.wxVkey=2
var hYD=_n('view')
var oZD=_n('coupon-module')
_rz(z,oZD,'compid',20,bSD,eRD,gg)
_(hYD,oZD)
_(fWD,hYD)
}
else if(_oz(z,21,bSD,eRD,gg)){fWD.wxVkey=3
var c1D=_n('view')
var o2D=_n('top-menu-module')
_rz(z,o2D,'compid',23,bSD,eRD,gg)
_(c1D,o2D)
_(fWD,c1D)
}
else if(_oz(z,24,bSD,eRD,gg)){fWD.wxVkey=4
var l3D=_n('view')
var a4D=_n('image-module')
_rz(z,a4D,'compid',26,bSD,eRD,gg)
_(l3D,a4D)
_(fWD,l3D)
}
else if(_oz(z,27,bSD,eRD,gg)){fWD.wxVkey=5
var t5D=_n('view')
var e6D=_n('navigation-module')
_rz(z,e6D,'compid',29,bSD,eRD,gg)
_(t5D,e6D)
_(fWD,t5D)
}
else if(_oz(z,30,bSD,eRD,gg)){fWD.wxVkey=6
var b7D=_n('view')
var o8D=_n('magic-module')
_rz(z,o8D,'compid',32,bSD,eRD,gg)
_(b7D,o8D)
_(fWD,b7D)
}
else if(_oz(z,33,bSD,eRD,gg)){fWD.wxVkey=7
var x9D=_n('view')
var o0D=_n('product-module')
_rz(z,o0D,'compid',35,bSD,eRD,gg)
_(x9D,o0D)
_(fWD,x9D)
}
else if(_oz(z,36,bSD,eRD,gg)){fWD.wxVkey=8
}
else{fWD.wxVkey=9
}
fWD.wxXCkey=1
fWD.wxXCkey=3
fWD.wxXCkey=3
fWD.wxXCkey=3
fWD.wxXCkey=3
fWD.wxXCkey=3
fWD.wxXCkey=3
fWD.wxXCkey=3
}
oVD.wxXCkey=1
oVD.wxXCkey=3
return oTD
}
aPD.wxXCkey=4
_2z(z,13,tQD,e,s,gg,aPD,'pm','index','$LS__temp6')
var oND=_v()
_(cMD,oND)
if(_oz(z,37,e,s,gg)){oND.wxVkey=1
var fAE=_n('view')
_rz(z,fAE,'class',38,e,s,gg)
var cBE=_v()
_(fAE,cBE)
var hCE=_oz(z,40,e,s,gg)
var oDE=_gd(x[14],hCE,e_,d_)
if(oDE){
var cEE=_1z(z,39,e,s,gg) || {}
var cur_globalf=gg.f
cBE.wxXCkey=3
oDE(cEE,cEE,cBE,gg)
gg.f=cur_globalf
}
else _w(hCE,x[14],1,2046)
var oFE=_v()
_(fAE,oFE)
var lGE=_oz(z,42,e,s,gg)
var aHE=_gd(x[14],lGE,e_,d_)
if(aHE){
var tIE=_1z(z,41,e,s,gg) || {}
var cur_globalf=gg.f
oFE.wxXCkey=3
aHE(tIE,tIE,oFE,gg)
gg.f=cur_globalf
}
else _w(lGE,x[14],1,2137)
_(oND,fAE)
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,43,e,s,gg)){lOD.wxVkey=1
var eJE=_n('bottom-line')
_rz(z,eJE,'compid',44,e,s,gg)
_(lOD,eJE)
}
oND.wxXCkey=1
lOD.wxXCkey=1
lOD.wxXCkey=3
_(oHD,cMD)
var fID=_v()
_(oHD,fID)
if(_oz(z,45,e,s,gg)){fID.wxVkey=1
}
var cJD=_v()
_(oHD,cJD)
if(_oz(z,46,e,s,gg)){cJD.wxVkey=1
var bKE=_n('bag-badge')
_rz(z,bKE,'compid',47,e,s,gg)
_(cJD,bKE)
}
var hKD=_v()
_(oHD,hKD)
if(_oz(z,48,e,s,gg)){hKD.wxVkey=1
var oLE=_n('mall-shopping-bag')
_rz(z,oLE,'compid',49,e,s,gg)
_(hKD,oLE)
}
fID.wxXCkey=1
cJD.wxXCkey=1
cJD.wxXCkey=3
hKD.wxXCkey=1
hKD.wxXCkey=3
_(xGD,oHD)
var xME=_n('view')
_rz(z,xME,'slot',50,e,s,gg)
var oNE=_n('loading')
_rz(z,oNE,'compid',51,e,s,gg)
_(xME,oNE)
_(xGD,xME)
_(oFD,xGD)
}
oFD.wxXCkey=1
oFD.wxXCkey=3
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/mall_fusion/product_list/_product_list/category_detail_item.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/category_detail_item.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/category_detail_item.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/category_detail_item.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/category_detail_item.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/_product_list/category_detail_item_hor.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/_product_list/image_module.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/image_module.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/image_module.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/image_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/image_module.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/_product_list/magic_module.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/magic_module.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/magic_module.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/magic_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/magic_module.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_a.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_a.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/mall_component_a.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_a.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/mall_component_a.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_b.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_b.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/mall_component_b.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_b.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/mall_component_b.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_c.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_c.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/mall_component_c.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_component_c.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/mall_component_c.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_filter.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_filter.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/mall_filter.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_filter.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/mall_filter.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_tab.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_tab.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/mall_tab.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/mall_tab.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/mall_tab.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/_product_list/navigation_module.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/navigation_module.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/navigation_module.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/navigation_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/navigation_module.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/_product_list/poster_module.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/poster_module.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/poster_module.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/poster_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/poster_module.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/_product_list/product_module.json'] = {"component":true,"usingComponents":{"mall-component-b":"./mall_component_b","mall-component-a":"./mall_component_a","mall-component-c":"./mall_component_c"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/product_module.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/product_module.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/product_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/product_module.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/_product_list/top_menu_module.json'] = {"component":true,"usingComponents":{"mall-tab":"./mall_tab","mall-filter":"./mall_filter"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/_product_list/top_menu_module.wxml'] = [$gwx20, './pages/mall_fusion/product_list/_product_list/top_menu_module.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/_product_list/top_menu_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/_product_list/top_menu_module.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/components/coupon_module.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/components/coupon_module.wxml'] = [$gwx20, './pages/mall_fusion/product_list/components/coupon_module.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/components/coupon_module.wxml'] = $gwx20( './pages/mall_fusion/product_list/components/coupon_module.wxml' );
		__wxAppCode__['pages/mall_fusion/product_list/index.json'] = {"usingComponents":{"ht-login-wrapper":"../../../components/login_wrapper/index","loading":"../_index/loading","ht-header-status-bar":"../../../components/headerStatusBar/index","poster-module":"./_product_list/poster_module","coupon-module":"./components/coupon_module","top-menu-module":"./_product_list/top_menu_module","image-module":"./_product_list/image_module","navigation-module":"./_product_list/navigation_module","magic-module":"./_product_list/magic_module","product-module":"./_product_list/product_module","bottom-line":"../../../components/common/bottom-line","bag-badge":"../../index/_index/shopping_bag/bag_badge","mall-shopping-bag":"../../index/_index/shopping_bag/mall_shopping_bag","inspiration-gift-product-item":"./_product_list/category_detail_item","inspiration-gift-product-item-hor":"./_product_list/category_detail_item_hor"},"navigationBarTitleText":"","disableScroll":true,"allowsBounceVertical":"NO","navigationStyle":"custom","titlePenetrate":"YES","transparentTitle":"auto"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mall_fusion/product_list/index.wxml'] = [$gwx20, './pages/mall_fusion/product_list/index.wxml'];else __wxAppCode__['pages/mall_fusion/product_list/index.wxml'] = $gwx20( './pages/mall_fusion/product_list/index.wxml' );
	
	__wxRoute = 'pages/mall_fusion/product_list/_product_list/category_detail_item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/category_detail_item.js';	define("pages/mall_fusion/product_list/_product_list/category_detail_item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[598],{2288:function(t,e,o){o(801)},2289:function(t,e,o){},3806:function(t,e,o){o.r(e),o(2288),e=o(1);var i,n=o.n(e),a=(e=o(5),o.n(e)),s=(e=o(6),e=o.n(e),o(3)),r=o.n(s),c=(s=o(9),o.n(s)),p=(s=o(7),s=o.n(s),o(0)),m=o.n(p),_=o(28),u=o(4),d=o(140),l=(o(2289),o(25)),h=u.c.hosts.cdn;function g(){var t,e;a()(this,g);for(var o=arguments.length,i=Array(o),n=0;n<o;n++)i[n]=arguments[n];return(e=t=r()(this,(t=g.__proto__||Object.getPrototypeOf(g)).call.apply(t,[this].concat(i)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","$compid__2688","cls","hasStock","tags","addImg","name","price","itemSalesVolume"],t.customComponents=["HeyteaImage"],r()(t,e)}i=m.a.Component,s()(g,i),e()(g,[{key:"_constructor",value:function(t){c()(g.prototype.__proto__||Object.getPrototypeOf(g.prototype),"_constructor",this).call(this,t),this.$$refs=new m.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(p.genCompid)(t+"$compid__2688"),(t=n()(t,2))[0]),o=(t=t[1],(b=this.__props).isNeedMargin),i=void 0===(i=(b=b.productInfo).name)?"":i,a=void 0===(a=b.itemSalesVolume)?0:a,s=void 0===(s=b.salePrice)?0:s,r=void 0===(r=b.thumbnail)?"":r,c=b.itemNo,g=void 0===(g=b.itemStock)?1:g,y=b.activities,f=void 0===(b=b.martCoupons)?[]:b,v=(b=(void 0===y?null:y)||{}).activityNo,S=b.martDiscountActivityRules,b=(y=.5*(_.a.getSysInfo().screenWidth/_.a.getLayoutRatio()-86),_.a.getSysInfo(),"b-inspiration-gift-product-item"+(o?" b-inspiration-gift-product-item-margin":"")),w=(o=Object(l.i)(s/100),s=Object(p.useMemo)((function(){var t=f?f.map((function(t){return t.showMsg})):[];return v&&t.push(Object(d.a)(S)),t}),[f,v,S]),function(){m.a.navigateTo({url:u.c.routes.mallFusionProductDetail+"?itemNo="+c})}),$=(g=0<g)?h+"/img/index/v2/add.png":h+"/img/common/round_add_disabled.png",O=(y={width:m.a.pxTransform(y)},this.$AF0=w,w=Object(p.internal_inline_style)(y),Object(p.internal_inline_style)({width:y.width,height:y.width})),j=(y={width:y.width,height:y.width},100<=Number(a||0));return p.propsManager.set({mode:"aspectFill",style:y,src:r},t,e),Object.assign(this.__state,{anonymousState__temp:w,anonymousState__temp2:O,anonymousState__temp3:y,anonymousState__temp4:j,$compid__2688:t,cls:b,hasStock:g,tags:s,addImg:$,name:i,price:o,itemSalesVolume:a}),this.__state}},{key:"$AF0",value:function(t){}}]),i=s=g,s.$$events=["$AF0"],(e=i).defaultProps={isNeedMargin:!(s.$$componentPath="pages/mall_fusion/product_list/_product_list/category_detail_item"),productInfo:{}},Component(o(0).default.createComponent(e))},801:function(t,e,o){t.exports=o.p+"pages/mall_fusion/product_list/_product_list/category_detail_item.wxml"}},[[3806,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/category_detail_item.js");
 		__wxRoute = 'pages/mall_fusion/product_list/_product_list/category_detail_item_hor';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/category_detail_item_hor.js';	define("pages/mall_fusion/product_list/_product_list/category_detail_item_hor.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[599],{2290:function(t,o,e){e(802)},2291:function(t,o,e){},3807:function(t,o,e){e.r(o),e(2290),o=e(5);var n,a=e.n(o),i=(o=e(6),o=e.n(o),e(3)),s=e.n(i),r=(i=e(9),e.n(i)),c=(i=e(7),i=e.n(i),e(0)),u=e.n(c),p=e(4),m=e(140),_=(e(2291),p.c.hosts.cdn);function l(){var t,o;a()(this,l);for(var e=arguments.length,n=Array(e),i=0;i<e;i++)n[i]=arguments[i];return(o=t=s()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","thumbnail","hasStock","tags","addImg","name","price","itemSalesVolume"],t.customComponents=[],s()(t,o)}n=u.a.Component,i()(l,n),o()(l,[{key:"_constructor",value:function(t){r()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=void 0===(t=(h=this.__props.productInfo).name)?"":t,o=void 0===(o=h.itemSalesVolume)?0:o,e=h.salePrice,n=void 0===(n=h.thumbnail)?"":n,a=h.itemNo,i=void 0===(i=h.itemStock)?1:i,s=h.activities,r=void 0===(h=h.martCoupons)?[]:h,l=(h=(void 0===s?null:s)||{}).activityNo,d=h.martDiscountActivityRules,h=(s=((void 0===e?0:e)/100).toFixed(2),function(){u.a.navigateTo({url:p.c.routes.mallFusionProductDetail+"?itemNo="+a})}),f=(e=Object(c.useMemo)((function(){var t=r?r.map((function(t){return t.showMsg})):[];return l&&t.push(Object(m.a)(d)),t}),[r,l,d]),(i=0<i)?_+"/img/index/v2/add.png":_+"/img/common/round_add_disabled.png");return this.$AF0=h,h=100<=Number(o||0),Object.assign(this.__state,{anonymousState__temp:h,thumbnail:n,hasStock:i,tags:e,addImg:f,name:t,price:s,itemSalesVolume:o}),this.__state}},{key:"$AF0",value:function(t){}}]),n=i=l,i.$$events=["$AF0"],i.$$componentPath="pages/mall_fusion/product_list/_product_list/category_detail_item_hor",(o=n).defaultProps={productInfo:{}},Component(e(0).default.createComponent(o))},802:function(t,o,e){t.exports=e.p+"pages/mall_fusion/product_list/_product_list/category_detail_item_hor.wxml"}},[[3807,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/category_detail_item_hor.js");
 		__wxRoute = 'pages/mall_fusion/product_list/_product_list/image_module';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/image_module.js';	define("pages/mall_fusion/product_list/_product_list/image_module.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[600],{2275:function(t,e,n){n(794)},2276:function(t,e,n){},3799:function(t,e,n){n.r(e),n(2275),e=n(16);var a,o=n.n(e),i=(e=n(1),n.n(e)),r=(e=n(5),n.n(e)),s=(e=n(6),e=n.n(e),n(3)),p=n.n(s),c=(s=n(9),n.n(s)),l=(s=n(7),s=n.n(s),n(0)),u=n.n(l),_=n(245),m=n(13),h=(n(2276),n(19)),g=!0,d=[];function f(){var t,e;r()(this,f);for(var n=arguments.length,a=Array(n),o=0;o<n;o++)a[o]=arguments[o];return(e=t=p()(this,(t=f.__proto__||Object.getPrototypeOf(f)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp5","loopArray1001","data"],t.$AF1Map={},t.customComponents=["HeyteaImage"],p()(t,e)}a=u.a.Component,s()(f,a),e()(f,[{key:"_constructor",value:function(t){c()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).call(this,t),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(a=this.__props).dataSource,a=a.wrapStyle,r=void 0===(s=n.data)?[]:s,s=n.marginLeftRight,p=n.marginUpDown,c=n.radius,f=(n=Object(l.useState)(0),(n=i()(n,2))[0]),y=n[1];return n=0<r.length?120/r.length:30,c=o()({borderRadius:c+"px",marginLeft:s+"px",marginRight:s+"px",marginTop:p+"px",marginBottom:p+"px"},a),Object(l.useDidShow)((function(){g=!0})),Object(l.useDidHide)((function(){g=!1})),s=function(t){y(t=t.detail.current),g&&d.indexOf(t)<0&&(m.a.postUserBase({type:"show",data:{eventId:"1.4.2.1",imgUrl:r[t].src,idx:t}}),d.push(t))},p=Object(l.internal_inline_style)(c),a=Object(l.internal_inline_style)({height:u.a.pxTransform(932)}),this.$AF0=s,c=1<r.length?Object(l.internal_inline_style)({marginLeft:Object(h.j)(n*f)+"px",width:Object(h.j)(n)+"px",height:Object(h.j)(4)+"px",backgroundColor:"#000000"}):null,s=r.map((function(n,a){var o=(n={$original:Object(l.internal_get_original)(n)}).$original.src,r="bjhhz"+a,s=(t.$AF1Map[r]=function(){return Object(_.a)(n.$original,a)},{height:u.a.pxTransform(932)}),p=Object(l.genCompid)(e+"bjhizzzzzz"+a,!0),c=(p=i()(p,2))[0];return p=p[1],l.propsManager.set({onClick:t.$AF1.bind(t,r),mode:"aspectFill",className:"b-mall-fusion-banner-item-img",style:s,src:o},p,c),{src:o,_$indexKey:r,$LS__temp4:s,$compid__2693:p,$original:n.$original}})),Object.assign(this.__state,{anonymousState__temp:p,anonymousState__temp2:a,anonymousState__temp5:c,loopArray1001:s,data:r}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){for(var e,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,a)}}]),a=s=f,s.$$events=["$AF0"],s.$$componentPath="pages/mall_fusion/product_list/_product_list/image_module",(e=a).defaultProps={dataSource:{}},Component(n(0).default.createComponent(e))},794:function(t,e,n){t.exports=n.p+"pages/mall_fusion/product_list/_product_list/image_module.wxml"}},[[3799,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/image_module.js");
 		__wxRoute = 'pages/mall_fusion/product_list/_product_list/magic_module';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/magic_module.js';	define("pages/mall_fusion/product_list/_product_list/magic_module.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[601],{2279:function(t,i,a){a(796)},2280:function(t,i,a){},3801:function(t,i,a){a.r(i),a(2279),i=a(1);var r,n=a.n(i),e=(i=a(5),a.n(i)),o=(i=a(6),i=a.n(i),a(3)),p=a.n(o),g=(o=a(9),a.n(o)),s=(o=a(7),o=a.n(o),a(0)),l=a.n(s),h=a(28),c=a(245),_=a(13);function d(){var t,i;e()(this,d);for(var a=arguments.length,r=Array(a),n=0;n<a;n++)r[n]=arguments[n];return(i=t=p()(this,(t=d.__proto__||Object.getPrototypeOf(d)).call.apply(t,[this].concat(r)))).$usedState=["anonymousState__temp","loopArray999","data"],t.$AF0Map={},t.customComponents=["HeyteaImage"],p()(t,i)}a(2280),r=l.a.Component,o()(d,r),i()(d,[{key:"_constructor",value:function(t){g()(d.prototype.__proto__||Object.getPrototypeOf(d.prototype),"_constructor",this).call(this,t),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var t=this,i=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),a=void 0===(a=(u=this.__props.dataSource).data)?[]:a,r=u.radius,e=u.marginLeftRight,o=u.marginUpDown,p=u.margin,g=u.name,l={"0%":{ratio:0,tMargin:0,lMargin:0,hMargin:0},"25%":{ratio:.25,tMargin:1,lMargin:1,hMargin:0},"33.33%":{ratio:.3333,tMargin:1,lMargin:1,hMargin:0},"43.5%":{ratio:.435,tMargin:1,lMargin:1,hMargin:0},"50%":{ratio:.5,tMargin:1,lMargin:1,hMargin:0},"56.5%":{ratio:.565,tMargin:1,lMargin:1,hMargin:0},"66.66%":{ratio:.6666,tMargin:2,lMargin:2,hMargin:0},"75%":{ratio:.75,tMargin:2,lMargin:2,hMargin:0},"100%":{ratio:1,tMargin:0,lMargin:0,hMargin:1}},d=function(t,i){_.a.postUserBase({type:"click",data:{eventId:"1.4.3.1",index:t,name:i||""}})},u="1row3"===g||"1left3right"===g?2*p:p,m=h.a.getSysInfo().screenWidth-2*e-u,f=1.08333*m*.435-p,M=(u=f+p,"1left1right"===g&&(u=f=80),"1left1right"===g||"1row3"===g);return a.forEach((function(t,i){"1left2right"===g&&(0===i&&"50%"===t.width?t.width="43.5%":"50%"===t.width&&(t.width="56.5%",t.left="43.5%"))})),e={marginLeft:e+"px",marginRight:e+"px",marginTop:o+"px",marginBottom:o+"px",height:u+"px"},o=Object(s.internal_inline_style)(e),u=a.map((function(a,e){var o=void 0===(o=(v=(a={$original:Object(s.internal_get_original)(a)}).$original).src)?"":o,h=void 0===(h=v.width)?"100%":h,_=v.top,u=void 0===(u=v.left)?"100%":u,y=v.height,$=v.linkName,v=0,x=("1up2down"===g&&1===l[h].ratio&&(v=p),"1left3right"===g&&.5===l[h].ratio&&.5===l[u].ratio&&(v=p),{width:m*l[h].ratio+v+"px",height:f*l[y=void 0===y?"100%":y].ratio+(M?0:l[y].hMargin*p)+"px",top:f*l[_=void 0===_?"100%":_].ratio+l[_].tMargin*p+"px",left:m*l[u].ratio+l[u].lMargin*p+"px",borderRadius:r+"px"}),w={borderRadius:r+"px"},b="bjhez"+e,A=(t.$AF0Map[b]=function(){Object(c.a)(a.$original),d(e,$)},""+e),j=Object(s.internal_inline_style)(x),O=Object(s.genCompid)(i+"bjhfzzzzzz"+e,!0),S=(O=n()(O,2))[0];return s.propsManager.set({mode:"aspectFill",src:o,style:w,className:"b-magic-cube-item-img"},O=O[1],S),{linkName:$,src:o,width:h,top:_,left:u,height:y,deltaWidth:v,vSty:x,iSty:w,_$indexKey:b,$LS__temp3:A,$LS__temp5:j,$compid__2692:O,$original:a.$original}})),Object.assign(this.__state,{anonymousState__temp:o,loopArray999:u,data:a}),this.__state}},{key:"$AF0",value:function(t){for(var i,a=arguments.length,r=Array(1<a?a-1:0),n=1;n<a;n++)r[n-1]=arguments[n];return this.$AF0Map[t]&&(i=this.$AF0Map)[t].apply(i,r)}}]),r=o=d,o.$$events=["$AF0"],o.$$componentPath="pages/mall_fusion/product_list/_product_list/magic_module",(i=r).defaultProps={dataSource:{data:[]}},Component(a(0).default.createComponent(i))},796:function(t,i,a){t.exports=a.p+"pages/mall_fusion/product_list/_product_list/magic_module.wxml"}},[[3801,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/magic_module.js");
 		__wxRoute = 'pages/mall_fusion/product_list/_product_list/mall_component_a';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/mall_component_a.js';	define("pages/mall_fusion/product_list/_product_list/mall_component_a.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[602],{2284:function(t,i,e){e(799)},2285:function(t,i,e){},3804:function(t,i,e){e.r(i),e(2284),i=e(5);var n,o=e.n(i),a=(i=e(6),i=e.n(i),e(3)),r=e.n(a),s=(a=e(9),e.n(a)),l=(a=e(7),a=e.n(a),e(0)),p=e.n(l),c=e(4),u=e(28),_=e(140),d=e(10),m=e(25);function h(){var t,i;o()(this,h);for(var e=arguments.length,n=Array(e),a=0;a<e;a++)n[a]=arguments[a];return(i=t=r()(this,(t=h.__proto__||Object.getPrototypeOf(h)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","loopArray998","publicPicUrl","data","dict","display"],t.$AF0Map={},t.customComponents=[],r()(t,i)}e(2285),n=p.a.Component,a()(h,n),i()(h,[{key:"_constructor",value:function(t){s()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var t=this,i=void 0===(e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},s=this.__props.dataSource).data)?[]:e,e=s.backgroundColor,n=s.marginUpDown,o=s.marginLeftRight,a=s.radius,r=void 0===(r=s.publicPicUrl)?"":r,s=void 0===(s=s.display)?"":s,h={oneRowTwo:2,oneRowThree:3},g=(u.a.getSysInfo().screenWidth-2*o)/(h[s]||3),y=function(t){p.a.navigateTo({url:c.c.routes.mallFusionProductDetail+"?itemNo="+t})};return e={backgroundColor:e,marginLeft:o+"px",marginRight:o+"px",marginTop:n+"px",marginBottom:n+"px",borderRadius:a+"px"},o={borderTopLeftRadius:a,borderTopRightRadius:a},n=Object(l.internal_inline_style)(e),a=r&&0<r.length?Object(l.internal_inline_style)(o):null,e=i.map((function(e,n){var o=void 0===(o=(h=(e={$original:Object(l.internal_get_original)(e)}).$original).name)?"":o,a=void 0===(a=h.thumbnail)?"":a,r=void 0===(r=h.salePrice)?1:r,s=h.itemNo,p=void 0===(p=h.itemStock)?0:p,u=h.activities,h=h.martCoupons,b=(f=(u=void 0===u?null:u)||{}).activityNo,f=f.martDiscountActivityRules,v=Object(m.i)(r/100),$=p&&p<=0||!p,x=h?h.map((function(t){return t.showMsg})):[],S=(b&&x.push(Object(_.a)(f)),$?c.c.hosts.cdn+"/img/common/round_add_disabled.png":c.c.hosts.cdn+"/img/index/v2/add.png"),w={width:g+"px",height:g+"px"},A={width:g+"px",height:g+"px"},O="bjhdz"+n,j=(t.$AF0Map[O]=function(){y(s)},n=Object(l.internal_inline_style)({width:g+"px",borderRightWidth:n===i.length-1?0:1}),Object(l.internal_inline_style)(w)),R=$?d.a.getLang("","index").index_sold_out:null,k=Object(l.internal_inline_style)(A);return{itemNo:s,martCoupons:h,name:o,thumbnail:a,salePrice:r,itemStock:p,activities:u,activityNo:b,martDiscountActivityRules:f,price:v,hasNoStock:$,tags:x,addImg:S,itemImgWrapStyle:w,itemImgStyle:A,_$indexKey:O,$LS__temp4:n,$LS__temp6:j,$LS__temp8:R,$LS__temp10:k,$original:e.$original}})),Object.assign(this.__state,{anonymousState__temp:n,anonymousState__temp2:a,loopArray998:e,publicPicUrl:r,data:i,dict:h,display:s}),this.__state}},{key:"$AF0",value:function(t){for(var i,e=arguments.length,n=Array(1<e?e-1:0),o=1;o<e;o++)n[o-1]=arguments[o];return this.$AF0Map[t]&&(i=this.$AF0Map)[t].apply(i,n)}}]),n=a=h,a.$$events=["$AF0"],a.$$componentPath="pages/mall_fusion/product_list/_product_list/mall_component_a",(i=n).defaultProps={dataSource:{data:[]}},Component(e(0).default.createComponent(i))},799:function(t,i,e){t.exports=e.p+"pages/mall_fusion/product_list/_product_list/mall_component_a.wxml"}},[[3804,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/mall_component_a.js");
 		__wxRoute = 'pages/mall_fusion/product_list/_product_list/mall_component_b';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/mall_component_b.js';	define("pages/mall_fusion/product_list/_product_list/mall_component_b.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[603],{2282:function(t,o,n){n(798)},2283:function(t,o,n){},3803:function(t,o,n){n.r(o),n(2282),o=n(5);var a,e=n.n(o),i=(o=n(6),o=n.n(o),n(3)),r=n.n(i),l=(i=n(9),n.n(i)),s=(i=n(7),i=n.n(i),n(0)),p=n.n(s),c=n(4),u=n(62),m=n(140),_=n(10),b=n(25);function g(){var t,o;e()(this,g);for(var n=arguments.length,a=Array(n),i=0;i<n;i++)a[i]=arguments[i];return(o=t=r()(this,(t=g.__proto__||Object.getPrototypeOf(g)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","loopArray997","data"],t.$AF0Map={},t.customComponents=[],r()(t,o)}n(2283),a=p.a.Component,i()(g,a),o()(g,[{key:"_constructor",value:function(t){l()(g.prototype.__proto__||Object.getPrototypeOf(g.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var t=this,o=void 0===(a=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},d=this.__props.dataSource).data)?[]:a,n=d.backgroundColor,a=d.marginUpDown,e=d.marginLeftRight,i=d.radius,r=void 0===(d=d.publicPicUrl)?"":d,l=function(t){p.a.navigateTo({url:c.c.routes.mallFusionProductDetail+"?itemNo="+t})},g=Object(u.a)("mall_fusion").mall_fusion_purchase_now,d={marginLeft:e+"px",marginRight:e+"px",marginTop:a+"px",marginBottom:a+"px",borderRadius:i+"px"};return e=Object(s.internal_inline_style)(d),a=o.map((function(a,e){var p=void 0===(p=(y=(a={$original:Object(s.internal_get_original)(a)}).$original).name)?"":p,c=void 0===(c=y.thumbnail)?"":c,u=void 0===(u=y.salePrice)?1:u,d=y.itemNo,h=y.itemStock,f=y.activities,y=y.martCoupons,v=($=(f=void 0===f?null:f)||{}).activityNo,$=$.martDiscountActivityRules,x=Object(b.i)(u/100),A="b-mall-component-b-item-wrap",O=(e!==o.length-1&&(A+=" b-mall-component-b-item-margin"),c),j=(r&&0<r.length&&0===e&&(O=r),y?y.map((function(t){return t.showMsg})):[]),w=(v&&j.push(Object(m.a)($)),"b-mall-component-b-bottom-right-btn"),k=g,C=((h&&h<=0||!h)&&(w+=" b-mall-component-b-bottom-right-btn-disable",k=_.a.getLang("","index").index_sold_out),{backgroundColor:n,borderTopLeftRadius:i+"px",borderTopRightRadius:i+"px"}),R=(t.$AF0Map[e="bjhcz"+e]=function(){return l(d)},Object(s.internal_inline_style)(C));return{itemNo:d,itemStock:h,martCoupons:y,name:p,thumbnail:c,salePrice:u,activities:f,activityNo:v,martDiscountActivityRules:$,price:x,cls:A,bannerUrl:O,tags:j,btnCls:w,btnTitle:k,topImgStyle:C,_$indexKey:e,$LS__temp3:R,$original:a.$original}})),Object.assign(this.__state,{anonymousState__temp:e,loopArray997:a,data:o}),this.__state}},{key:"$AF0",value:function(t){for(var o,n=arguments.length,a=Array(1<n?n-1:0),e=1;e<n;e++)a[e-1]=arguments[e];return this.$AF0Map[t]&&(o=this.$AF0Map)[t].apply(o,a)}}]),a=i=g,i.$$events=["$AF0"],i.$$componentPath="pages/mall_fusion/product_list/_product_list/mall_component_b",(o=a).defaultProps={dataSource:{data:[]}},Component(n(0).default.createComponent(o))},798:function(t,o,n){t.exports=n.p+"pages/mall_fusion/product_list/_product_list/mall_component_b.wxml"}},[[3803,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/mall_component_b.js");
 		__wxRoute = 'pages/mall_fusion/product_list/_product_list/mall_component_c';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/mall_component_c.js';	define("pages/mall_fusion/product_list/_product_list/mall_component_c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[604],{2286:function(t,o,e){e(800)},2287:function(t,o,e){},3805:function(t,o,e){e.r(o),e(2286),o=e(1);var a,n=e.n(o),i=(o=e(5),e.n(o)),r=(o=e(6),o=e.n(o),e(3)),s=e.n(r),c=(r=e(9),e.n(r)),l=(r=e(7),r=e.n(r),e(0)),p=e.n(l),m=e(13),u=e(4),_=e(140),d=e(62),b=e(25);function g(){var t,o;i()(this,g);for(var e=arguments.length,a=Array(e),n=0;n<e;n++)a[n]=arguments[n];return(o=t=s()(this,(t=g.__proto__||Object.getPrototypeOf(g)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","loopArray995","$compid__2687","publicPicUrl","data"],t.$AF0Map={},t.customComponents=["HeyteaImage"],s()(t,o)}e(2287),a=p.a.Component,r()(g,a),o()(g,[{key:"_constructor",value:function(t){c()(g.prototype.__proto__||Object.getPrototypeOf(g.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var t=this,o=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),e=Object(l.genCompid)(o+"$compid__2687"),a=(e=n()(e,2))[0],i=(e=e[1],void 0===(r=(h=this.__props.dataSource).data)?[]:r),r=h.backgroundColor,s=h.marginUpDown,c=h.marginLeftRight,g=h.radius,h=void 0===(h=h.publicPicUrl)?"":h,f=function(t){p.a.navigateTo({url:u.c.routes.mallFusionProductDetail+"?itemNo="+t})},v=Object(d.a)("mall_fusion").mall_fusion_purchase_now,y=Object(d.a)("index").index_sold_out;return r={backgroundColor:r,marginLeft:c+"px",marginRight:c+"px",marginTop:s+"px",marginBottom:s+"px",borderRadius:g+"px"},c={borderTopLeftRadius:g+"px",borderTopRightRadius:g+"px"},s=Object(l.internal_inline_style)(r),g=i.map((function(e,a){var r=void 0===(s=(h=(e={$original:Object(l.internal_get_original)(e)}).$original).itemNo)?"":s,s=void 0===(s=h.thumbnail)?"":s,c=void 0===(c=h.name)?"":c,p=void 0===(p=h.subName)?"":p,u=void 0===(u=h.salePrice)?100:u,d=h.itemStock,g=h.activities,h=h.martCoupons,$=(x=(g=void 0===g?null:g)||{}).activityNo,x=x.martDiscountActivityRules,j=Object(b.i)(u/100),O="b-mall-component-c-bottom-product-info-btn",A=v,C=h?h.map((function(t){return t.showMsg})):[],k=($&&C.push(Object(_.a)(x)),(d&&d<=0||!d)&&(O+=" b-mall-component-c-bottom-product-info-btn-disabled",A=y),"b-mall-component-c-bottom"),N=(a===i.length-1&&(k+=" b-mall-component-c-bottom-last"),p),P=(N&&15<N.length&&(N=N.substr(0,15)+"..."),"bjhaz"+a),w=(t.$AF0Map[P]=function(){f(r),m.a.postUserBase({type:"click",data:{eventId:"1.4.3.2",goodsid:r,index:a}})},Object(l.internal_inline_style)({flex:1})),F=Boolean(N),R=Object(l.genCompid)(o+"bjhbzzzzzz"+a,!0),S=(R=n()(R,2))[0];return l.propsManager.set({mode:"aspectFill",src:s,className:"b-mall-component-c-bottom-img"},R=R[1],S),{itemStock:d,martCoupons:h,itemNo:r,thumbnail:s,name:c,subName:p,salePrice:u,activities:g,activityNo:$,martDiscountActivityRules:x,price:j,btnCls:O,btnTitle:A,tags:C,cls:k,subN:N,_$indexKey:P,$LS__temp3:w,$LS__temp5:F,$compid__2686:R,$original:e.$original}})),h&&0<h.length&&l.propsManager.set({style:c,mode:"aspectFill",src:h,className:"b-mall-component-c-top-img"},e,a),Object.assign(this.__state,{anonymousState__temp:s,loopArray995:g,$compid__2687:e,publicPicUrl:h,data:i}),this.__state}},{key:"$AF0",value:function(t){for(var o,e=arguments.length,a=Array(1<e?e-1:0),n=1;n<e;n++)a[n-1]=arguments[n];return this.$AF0Map[t]&&(o=this.$AF0Map)[t].apply(o,a)}}]),a=r=g,r.$$events=["$AF0"],r.$$componentPath="pages/mall_fusion/product_list/_product_list/mall_component_c",(o=a).defaultProps={dataSource:{data:[]}},Component(e(0).default.createComponent(o))},800:function(t,o,e){t.exports=e.p+"pages/mall_fusion/product_list/_product_list/mall_component_c.wxml"}},[[3805,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/mall_component_c.js");
 		__wxRoute = 'pages/mall_fusion/product_list/_product_list/mall_filter';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/mall_filter.js';	define("pages/mall_fusion/product_list/_product_list/mall_filter.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[605],{2273:function(e,t,l){l(793)},2274:function(e,t,l){},3798:function(e,t,l){l.r(t),l(2273);var o,n,i=l(1),s=l.n(i),r=(i=l(5),l.n(i)),a=(i=l(6),i=l.n(i),l(3)),c=l.n(a),p=(a=l(9),l.n(a)),f=(a=l(7),a=l.n(a),l(0)),u=l.n(f),m=l(4);function _(){var e,t;r()(this,_);for(var l=arguments.length,o=Array(l),n=0;n<l;n++)o[n]=arguments[n];return(t=e=c()(this,(e=_.__proto__||Object.getPrototypeOf(_)).call.apply(e,[this].concat(o)))).$usedState=["itgCls","svlCls","pCls","priceImg","hiddenStyleSelector","styleImg"],e.customComponents=[],c()(e,t)}l(2274),(n=o=o||{})[n.integrated=0]="integrated",n[n.salesVolume=1]="salesVolume",n[n.priceUp=2]="priceUp",n[n.priceDown=3]="priceDown",n=u.a.Component,a()(_,n),i()(_,[{key:"_constructor",value:function(e){p()(_.prototype.__proto__||Object.getPrototypeOf(_.prototype),"_constructor",this).call(this,e),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=(l=this.__props).onClickFilter,t=l.onClickChangeItemStyle,l=void 0!==(l=l.hiddenStyleSelector)&&l,n=Object(f.useState)(o.integrated),i=(n=s()(n,2))[0],r=n[1],a=(n=Object(f.useState)(!0),(n=s()(n,2))[0]),c=n[1],p="b-mall-fusion-fresh-food-filter-left-item-label",u="b-mall-fusion-fresh-food-filter-left-item-label",_="b-mall-fusion-fresh-food-filter-left-item-label",h=m.c.hosts.cdn+"/img/mall/icon_paiyu_normal.png";switch(i){case o.integrated:p+=" b-mall-fusion-fresh-food-filter-left-item-label-selected";break;case o.salesVolume:u+=" b-mall-fusion-fresh-food-filter-left-item-label-selected";break;case o.priceUp:_+=" b-mall-fusion-fresh-food-filter-left-item-label-selected",h=m.c.hosts.cdn+"/img/mall/icon_paiyu_up.png";break;case o.priceDown:_+=" b-mall-fusion-fresh-food-filter-left-item-label-selected",h=m.c.hosts.cdn+"/img/mall/icon_paiyu_down.png"}n=m.c.hosts.cdn+"/img/mall/store_brh_gong_normal.png";var d=(a||(n=m.c.hosts.cdn+"/img/mall/store_brh_list_normal1.png"),function(){i!==o.priceUp&&i!==o.priceDown||i!==o.priceUp?(r(o.priceUp),e(o.priceUp)):(r(o.priceDown),e(o.priceDown))});return this.$AF0=function(){r(o.integrated),e(o.integrated)},this.$AF1=function(){r(o.salesVolume),e(o.salesVolume)},this.$AF2=d,this.$AF3=function(){c((function(e){return!e})),t&&t(!a)},Object.assign(this.__state,{itgCls:p,svlCls:u,pCls:_,priceImg:h,hiddenStyleSelector:l,styleImg:n}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}}]),n=a=_,a.$$events=["$AF0","$AF1","$AF2","$AF3"],a.$$componentPath="pages/mall_fusion/product_list/_product_list/mall_filter",i=n,Component(l(0).default.createComponent(i)),l.d(t,"SearchType",(function(){return o}))},793:function(e,t,l){e.exports=l.p+"pages/mall_fusion/product_list/_product_list/mall_filter.wxml"}},[[3798,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/mall_filter.js");
 		__wxRoute = 'pages/mall_fusion/product_list/_product_list/mall_tab';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/mall_tab.js';	define("pages/mall_fusion/product_list/_product_list/mall_tab.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[606],{2271:function(t,e,o){o(792)},2272:function(t,e,o){},3797:function(t,e,o){o.r(e),o(2271),e=o(1);var a,n=o.n(e),r=(e=o(5),o.n(e)),i=(e=o(6),e=o.n(e),o(3)),s=o.n(i),l=(i=o(9),o.n(i)),p=(i=o(7),i=o.n(i),o(0)),c=o.n(p);function u(){var t,e;r()(this,u);for(var o=arguments.length,a=Array(o),n=0;n<o;n++)a[n]=arguments[n];return(e=t=s()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(a)))).$usedState=["loopArray1002","dataSource"],t.$AF0Map={},t.customComponents=[],s()(t,e)}o(2272),a=c.a.Component,i()(u,a),e()(u,[{key:"_constructor",value:function(t){l()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=void 0===(e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},a=this.__props).dataSource)?[]:e,o=a.onSelectTabAction,a=n()(e,1)[0].id,r=(a=Object(p.useState)(a),(a=n()(a,2))[0]),i=a[1],s=function(t){i(t),o(t)};return a=e.map((function(e,o){var a=(i=(e={$original:Object(p.internal_get_original)(e)}).$original).category,n=i.id,i=r===n,l=(0===r&&(i=0===o),a=void 0===a?"":a),c=(a&&8<a.length&&(l=a.substring(0,8)),i?"b-mall-fusion-fresh-food-tab-label-selected":"b-mall-fusion-fresh-food-tab-label"),u=""+o;return t.$AF0Map[o="bjhjz"+o]=function(){return s(n)},{iId:n,category:a,selected:i,showCate:l,labelCls:c,$LS__temp2:u,_$indexKey:o,$original:e.$original}})),Object.assign(this.__state,{loopArray1002:a,dataSource:e}),this.__state}},{key:"$AF0",value:function(t){for(var e,o=arguments.length,a=Array(1<o?o-1:0),n=1;n<o;n++)a[n-1]=arguments[n];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,a)}}]),a=i=u,i.$$events=["$AF0"],(e=a).defaultProps={dataSource:[{id:0}],hidden:!(i.$$componentPath="pages/mall_fusion/product_list/_product_list/mall_tab")},Component(o(0).default.createComponent(e))},792:function(t,e,o){t.exports=o.p+"pages/mall_fusion/product_list/_product_list/mall_tab.wxml"}},[[3797,0,1,2]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/mall_tab.js");
 		__wxRoute = 'pages/mall_fusion/product_list/_product_list/navigation_module';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/navigation_module.js';	define("pages/mall_fusion/product_list/_product_list/navigation_module.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[607],{2277:function(t,o,a){a(795)},2278:function(t,o,a){},3800:function(t,o,a){a.r(o),a(2277),o=a(1);var n,i=a.n(o),e=(o=a(5),a.n(o)),r=(o=a(6),o=a.n(o),a(3)),p=a.n(r),s=(r=a(9),a.n(r)),l=(r=a(7),r=a.n(r),a(0)),u=a.n(l),c=a(4),_=a(28);function g(){var t,o;e()(this,g);for(var a=arguments.length,n=Array(a),i=0;i<a;i++)n[i]=arguments[i];return(o=t=p()(this,(t=g.__proto__||Object.getPrototypeOf(g)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","loopArray1000","list"],t.$AF0Map={},t.customComponents=[],p()(t,o)}a(2278),n=u.a.Component,r()(g,n),o()(g,[{key:"_constructor",value:function(t){s()(g.prototype.__proto__||Object.getPrototypeOf(g.prototype),"_constructor",this).call(this,t),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){var t=this,o=void 0===(o=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},s=this.__props.dataSource).list)?[]:o,a=void 0===(a=s.radius)?0:a,n=void 0===(n=s.marginLeftRight)?0:n,e=s.marginUpDown,r=s.paddingLeftRight,p=s.paddingUpDown,s=void 0===(s=s.rowNum)?2:s,g=_.a.getSysInfo().screenWidth/_.a.getLayoutRatio()*(1/s);return s={borderRadius:a+"px",paddingLeft:r+"px",paddingRight:r+"px",paddingTop:p+"px",paddingBottom:p+"px",marginLeft:n+"px",marginRight:n+"px",marginTop:e+"px",marginBottom:e+"px"},a=Object(l.internal_inline_style)(s),r=o.map((function(o,a){var n=(o={$original:Object(l.internal_get_original)(o)}).$original.logo;return t.$AF0Map[a="bjhgz"+a]=function(){return function(t){t=t.link;var o=(t=i()(t,2))[0],a=(t=t[1],"");if("category"===o)try{var n,e,r,p,s=JSON.parse(t);s&&(e=void 0===(n=s.id)?"":n,p=void 0===(r=s.name)?"":r,a=c.c.routes.mallFusionCategoryDetail+"?categoryId="+e+"&name="+p)}catch(t){}else if("custom"===o)try{var l=JSON.parse(t);l&&(a=c.c.routes.mallFusionProductList+"?queryParam="+l.id.split("?").pop())}catch(t){}0<a.length&&u.a.navigateTo({url:a})}(o.$original)},{logo:n,_$indexKey:a,$LS__temp3:Object(l.internal_inline_style)({width:u.a.pxTransform(g)}),$original:o.$original}})),Object.assign(this.__state,{anonymousState__temp:a,loopArray1000:r,list:o}),this.__state}},{key:"$AF0",value:function(t){for(var o,a=arguments.length,n=Array(1<a?a-1:0),i=1;i<a;i++)n[i-1]=arguments[i];return this.$AF0Map[t]&&(o=this.$AF0Map)[t].apply(o,n)}}]),n=r=g,r.$$events=["$AF0"],r.$$componentPath="pages/mall_fusion/product_list/_product_list/navigation_module",(o=n).defaultProps={dataSource:[]},Component(a(0).default.createComponent(o))},795:function(t,o,a){t.exports=a.p+"pages/mall_fusion/product_list/_product_list/navigation_module.wxml"}},[[3800,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/navigation_module.js");
 		__wxRoute = 'pages/mall_fusion/product_list/_product_list/poster_module';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/poster_module.js';	define("pages/mall_fusion/product_list/_product_list/poster_module.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[608],{2265:function(t,o,e){e(789)},2266:function(t,o,e){},3794:function(t,o,e){e.r(o),e(2265),o=e(1);var n,a=e.n(o),s=(o=e(5),e.n(o)),r=(o=e(6),o=e.n(o),e(3)),i=e.n(r),p=(r=e(9),e.n(r)),_=(r=e(7),r=e.n(r),e(0)),c=e.n(_),u=e(245);function m(){var t,o;s()(this,m);for(var e=arguments.length,n=Array(e),a=0;a<e;a++)n[a]=arguments[a];return(o=t=i()(this,(t=m.__proto__||Object.getPrototypeOf(m)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","$compid__2696"],t.customComponents=["HeyteaImage"],i()(t,o)}e(2266),n=c.a.Component,r()(m,n),o()(m,[{key:"_constructor",value:function(t){p()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,o=(t=Object(_.genCompid)(t+"$compid__2696"),(t=a()(t,2))[0]),e=(t=t[1],(r=this.__props.dataSource).data),n=void 0===(n=r.marginLeftRight)?0:n,s=void 0===(s=r.marginUpDown)?0:s,r=void 0===(r=r.radius)?0:r,i=(e=(void 0===e?[]:e)||[{src:""}],a()(e,1)[0]);return e={borderRadius:r+"px",marginLeft:n+"px",marginRight:n+"px",marginTop:s+"px",marginBottom:s+"px"},r=i&&i.src,n=Object(_.internal_inline_style)(e),this.$AF0=function(){return Object(u.a)(i)},_.propsManager.set({mode:"widthFix",src:r,className:"b-mall-fusion-banner-top-img"},t,o),Object.assign(this.__state,{anonymousState__temp:n,$compid__2696:t}),this.__state}},{key:"$AF0",value:function(t){}}]),n=r=m,r.$$events=["$AF0"],r.$$componentPath="pages/mall_fusion/product_list/_product_list/poster_module",(o=n).defaultProps={dataSource:{}},Component(e(0).default.createComponent(o))},789:function(t,o,e){t.exports=e.p+"pages/mall_fusion/product_list/_product_list/poster_module.wxml"}},[[3794,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/poster_module.js");
 		__wxRoute = 'pages/mall_fusion/product_list/_product_list/product_module';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/product_module.js';	define("pages/mall_fusion/product_list/_product_list/product_module.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[609],{2281:function(t,o,e){e(797)},3802:function(t,o,e){e.r(o),e(2281),o=e(1);var p,a=e.n(o),n=(o=e(5),e.n(o)),s=(o=e(6),o=e.n(o),e(3)),r=e.n(s),_=(s=e(9),e.n(s)),c=(s=e(7),s=e.n(s),e(0)),i=e.n(c);function d(){var t,o;n()(this,d);for(var e=arguments.length,p=Array(e),a=0;a<e;a++)p[a]=arguments[a];return(o=t=r()(this,(t=d.__proto__||Object.getPrototypeOf(d)).call.apply(t,[this].concat(p)))).$usedState=["$compid__2689","$compid__2690","$compid__2691","display"],t.customComponents=["MallComponentB","MallComponentA","MallComponentC"],r()(t,o)}p=i.a.Component,s()(d,p),o()(d,[{key:"_constructor",value:function(t){_()(d.prototype.__proto__||Object.getPrototypeOf(d.prototype),"_constructor",this).call(this,t),this.$$refs=new i.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,o=Object(c.genCompid)(t+"$compid__2689"),e=(o=a()(o,2))[0],p=(o=o[1],Object(c.genCompid)(t+"$compid__2690")),n=(p=a()(p,2))[0],s=(p=p[1],t=Object(c.genCompid)(t+"$compid__2691"),(t=a()(t,2))[0]),r=(t=t[1],this.__props.dataSource),_=r.display;return"oneRowOne"===_?c.propsManager.set({dataSource:r},o,e):"oneRowThree"===_||"oneRowTwo"===_?c.propsManager.set({dataSource:r},p,n):"vertical"===_&&c.propsManager.set({dataSource:r},t,s),Object.assign(this.__state,{$compid__2689:o,$compid__2690:p,$compid__2691:t,display:_}),this.__state}}]),p=s=d,s.$$events=[],s.$$componentPath="pages/mall_fusion/product_list/_product_list/product_module",(o=p).defaultProps={dataSource:{data:[]}},Component(e(0).default.createComponent(o))},797:function(t,o,e){t.exports=e.p+"pages/mall_fusion/product_list/_product_list/product_module.wxml"}},[[3802,0,1,2]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/product_module.js");
 		__wxRoute = 'pages/mall_fusion/product_list/_product_list/top_menu_module';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/_product_list/top_menu_module.js';	define("pages/mall_fusion/product_list/_product_list/top_menu_module.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[610],{2269:function(t,e,o){o(791)},2270:function(t,e,o){},3796:function(t,e,o){o.r(e),o(2269),e=o(1);var n,i=o.n(e),a=(e=o(5),o.n(e)),s=(e=o(6),e=o.n(e),o(3)),c=o.n(s),r=(s=o(9),o.n(s)),p=(s=o(7),s=o.n(s),o(0)),_=o.n(p);function l(){var t,e;a()(this,l);for(var o=arguments.length,n=Array(o),i=0;i<o;i++)n[i]=arguments[i];return(e=t=c()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(n)))).$usedState=["$compid__2694","$compid__2695"],t.customComponents=["MallTab","MallFilter"],c()(t,e)}o(2270),n=_.a.Component,s()(l,n),e()(l,[{key:"_constructor",value:function(t){r()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=Object(p.genCompid)(t+"$compid__2694"),o=(e=i()(e,2))[0],n=(e=e[1],t=Object(p.genCompid)(t+"$compid__2695"),(t=i()(t,2))[0]),a=(t=t[1],(r=this.__props).onClickFilter),s=r.onSelectTabAction,c=r.onClickChangeItemStyle,r=(void 0===(r=r.dataSource.data)?[]:r).map((function(t){var e=t.linkName,o=t.title;return{category:void 0===o?"":o,imgUrl:"",name:void 0===e?"":e,id:void 0===(t=t.linkPage)?0:t}}));return this.$AF0=s,this.$AF1=c,this.$AF2=a,p.propsManager.set({dataSource:r,onSelectTabAction:this.$AF0},e,o),p.propsManager.set({onClickChangeItemStyle:this.$AF1,onClickFilter:this.$AF2},t,n),Object.assign(this.__state,{$compid__2694:e,$compid__2695:t}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}}]),n=s=l,s.$$events=[],s.$$componentPath="pages/mall_fusion/product_list/_product_list/top_menu_module",(e=n).defaultProps={dataSource:{}},Component(o(0).default.createComponent(e))},791:function(t,e,o){t.exports=o.p+"pages/mall_fusion/product_list/_product_list/top_menu_module.wxml"}},[[3796,0,1,2]]]); 
 			}); 	require("pages/mall_fusion/product_list/_product_list/top_menu_module.js");
 		__wxRoute = 'pages/mall_fusion/product_list/components/coupon_module';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/components/coupon_module.js';	define("pages/mall_fusion/product_list/components/coupon_module.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[611],{2267:function(t,o,n){n(790)},2268:function(t,o,n){},3795:function(t,o,n){n.r(o),n(2267),o=n(5);var e,i=n.n(o),r=(o=n(6),o=n.n(o),n(3)),a=n.n(r),p=(r=n(9),n.n(r)),s=(r=n(7),r=n.n(r),n(0)),l=n.n(s),c=n(4);function u(){var t,o;i()(this,u);for(var n=arguments.length,e=Array(n),r=0;r<n;r++)e[r]=arguments[r];return(o=t=a()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(e)))).$usedState=["anonymousState__temp","loopArray1003","configData","$AC__151"],t.$AF0Map={},t.customComponents=[],a()(t,o)}n(2268),e=l.a.Component,r()(u,e),o()(u,[{key:"_constructor",value:function(t){p()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var t=this,o=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},n=this.__props).config,n=n.hotspotList,e=(o=o||{}).data,i=void 0===(i=o.marginLeftRight)?0:i,r=void 0===(r=o.marginUpDown)?0:r;return o=void 0===(o=o.radius)?0:o,(e=(void 0===e?[]:e)[0])&&e.src?(o=Object(s.internal_inline_style)({borderRadius:o+"px",marginLeft:i+"px",marginRight:i+"px",marginTop:r+"px",marginBottom:r+"px"}),i=(n||[]).filter((function(t){return!!t.componentItemNo})),r=(n||[]).filter((function(t){return!!t.componentItemNo})).map((function(o,n){var e=(o={$original:Object(s.internal_get_original)(o)}).$original.leftPer+"_"+o.$original.componentItemNo;return t.$AF0Map[n="bjiaz"+n]=function(){o.$original.componentItemNo&&l.a.navigateTo({url:c.c.routes.mallFusionCouponProducts+"?couponNo="+o.$original.componentItemNo})},{$LS__temp3:e,_$indexKey:n,$LS__temp5:Object(s.internal_inline_style)({backgroundColor:"#000",opacity:0,left:100*(o.$original.leftPer||0)+"%",top:100*(o.$original.topPer||0)+"%",width:100*(o.$original.widthPer||0)+"%",height:100*(o.$original.heightPer||0)+"%"}),$original:o.$original}})),Object.assign(this.__state,{anonymousState__temp:o,loopArray1003:r,configData:e,$AC__151:i}),this.__state):null}},{key:"$AF0",value:function(t){for(var o,n=arguments.length,e=Array(1<n?n-1:0),i=1;i<n;i++)e[i-1]=arguments[i];return this.$AF0Map[t]&&(o=this.$AF0Map)[t].apply(o,e)}}]),e=r=u,r.$$events=["$AF0"],r.$$componentPath="pages/mall_fusion/product_list/components/coupon_module",o=e,Component(n(0).default.createComponent(o))},790:function(t,o,n){t.exports=n.p+"pages/mall_fusion/product_list/components/coupon_module.wxml"}},[[3795,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_list/components/coupon_module.js");
 		__wxRoute = 'pages/mall_fusion/product_list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/mall_fusion/product_list/index.js';	define("pages/mall_fusion/product_list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[612],{1508:function(e,t,n){n(398)},1509:function(e,t,n){},3356:function(e,t,n){n.r(t),n(1508),t=n(2);var a=n.n(t),o=(t=n(8),n.n(t)),r=(t=n(1),n.n(t)),i=(t=n(5),n.n(t)),c=(t=n(6),t=n.n(t),n(3)),s=n.n(c),u=(c=n(9),n.n(c)),p=(c=n(7),c=n.n(c),n(0)),l=n.n(p),d=n(62),g=n(4),_=n(101),m=n(12),f=n(30),h=n(28),$=n(11),b=(n(1509),n(214)),y=h.a.isIOS,z=(h.a.getSysInfo()||{}||{}).statusBarHeight,S=(void 0===z?80:z)+42||80,v={height:h.a.setViewHeight(S,"px",!1)+"px"},M=l.a.useShareAppMessage;function O(){var e,t;i()(this,O);for(var n=arguments.length,a=Array(n),o=0;o<n;o++)a[o]=arguments[o];return(t=e=s()(this,(e=O.__proto__||Object.getPrototypeOf(O)).call.apply(e,[this].concat(a)))).config={navigationBarTitleText:"",disableScroll:!0,allowsBounceVertical:"NO",navigationStyle:"custom",titlePenetrate:"YES",transparentTitle:"auto"},e.$usedState=["anonymousState__temp3","anonymousState__temp4","anonymousState__temp23","anonymousState__temp24","anonymousState__temp25","anonymousState__temp26","anonymousState__temp27","loopArray669","$compid__2006","$compid__2007","$compid__2008","$compid__2009","$compid__2010","$compid__2011","scrollIntoView","pageModules","loading","categoryProducts","itemWrapCls","anonymousState__temp","anonymousState__temp2","showBagDetail","__fn_on"],e.$AF2Map={},e.$AF3Map={},e.$AF4Map={},e.customComponents=["HtLoginWrapper","Loading","HtHeaderStatusBar","PosterModule","CouponModule","TopMenuModule","ImageModule","NavigationModule","MagicModule","ProductModule","BottomLine","BagBadge","MallShoppingBag","InspirationGiftProductItem","InspirationGiftProductItemHor"],s()(e,t)}z=l.a.Component,c()(O,z),t()(O,[{key:"_constructor",value:function(e){u()(O.prototype.__proto__||Object.getPrototypeOf(O.prototype),"_constructor",this).call(this,e),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){var e,t,n,i,c,s=this,u=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),z=Object(p.genCompid)(u+"$compid__2006"),O=(z=r()(z,2))[0],j=(z=z[1],Object(p.genCompid)(u+"$compid__2007")),x=(j=r()(j,2))[0],A=(j=j[1],Object(p.genCompid)(u+"$compid__2008")),F=(A=r()(A,2))[0],k=(A=A[1],Object(p.genCompid)(u+"$compid__2009")),w=(k=r()(k,2))[0],C=(k=k[1],Object(p.genCompid)(u+"$compid__2010")),I=(C=r()(C,2))[0],L=(C=C[1],Object(p.genCompid)(u+"$compid__2011")),P=(L=r()(L,2))[0],B=(L=L[1],Object(p.useRouter)().params),T=Object(p.useState)([]),N=(T=r()(T,2))[0],R=T[1],H=(T=Object(p.useState)(!0),(T=r()(T,2))[0]),V=T[1],D=(T=Object(p.useState)(!1),(T=r()(T,2))[0]),E=T[1],J=(T=Object(p.useState)(""),T=(T=r()(T,2))[0],Object(p.useState)([])),K=(J=r()(J,2))[0],W=J[1],q=(J=Object(p.useState)(""),(J=r()(J,2))[0]),G=J[1],U=(J=Object(p.useState)(null),(J=r()(J,2))[0]),Y=J[1],Q=(J=Object(p.useState)(!0),(J=r()(J,2))[0]),X=J[1],Z=(J=Object(p.useState)(!1),(J=r()(J,2))[0]),ee=J[1],te=Object(p.useRef)(0),ne=Object(p.useRef)(0),ae=Object(p.useRef)(1),oe=Object(p.useRef)(!1),re=void 0===(J=B.queryParam)?"":J,ie=(J=(B=Object(d.a)("mall_fusion")).mall_fusion_no_data,B=B.mall_fusion_scroll_to_down,N.find((function(e){return"imageModule"===e.id}))),ce=N.find((function(e){return"posterModule"===e.id})),se=(ce=(ce=void 0===(ce=(ce||{}).config)?{}:ce).data&&ce.data[0]&&ce.data[0].src,{title:q,content:q,thumbImage:(ie=(ie=(ie=void 0===(ie=(ie||{}).config)?{}:ie).data&&ie.data[0]&&ie.data[0].src)||ce||g.c.hosts.cdn+"/img/common/mall_fusion_share.jpg")+(y?"?imageMogr2/thumbnail/160x160":""),hdThumbImage:ie+(y?"?imageMogr2/thumbnail/300x240":""),path:g.c.routes.mallFusionProductList+"?queryParam="+re,miniProgramType:2}),ue=(ce=Object(b.b)().imgUrl,Object(p.useEffect)((function(){return ge(),ue(),function(){pe()}}),[]),M((function(e){return{title:q,path:se.path,imageUrl:se.hdThumbImage}})),function(){f.a.getInstance().events.on(g.c.eventNames.clearShoppingBagItems,de),f.a.getInstance().events.on(g.c.eventNames.refreshMallFusionPage,le)}),pe=function(){f.a.getInstance().events.off(g.c.eventNames.clearShoppingBagItems,de),f.a.getInstance().events.off(g.c.eventNames.refreshMallFusionPage,le)},le=function(){ge()},de=function(){E(!1)},ge=(e=o()(a.a.mark((function e(){var t;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return X(!0),e.next=3,Object(_.b)({par:"index=pages/custom/index?"+re});case 3:if(Y(t=e.sent),0!==t.code)e.next=18;else{if(e.prev=6,t=JSON.parse(t.data))return t=t&&t.filter?t.filter(Boolean):[],R(t),be(t),e.next=14,ye(t);e.next=14}break;case 14:e.next=18;break;case 16:e.prev=16,e.t0=e.catch(6);case 18:X(!1);case 19:case"end":return e.stop()}}),e,s,[[6,16]])}))),function(){return e.apply(this,arguments)}),_e=function(e){ae.current=1,he(e)},me=(t=o()(a.a.mark((function e(t){var n;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return ae.current=1,ne.current=t,e.prev=2,m.a.showLoading({title:""}),n=$e(te.current,t),e.next=7,Object(_.i)(n);case 7:n=e.sent,m.a.hideLoading(),0===n.code&&W(n.data||[]),e.next=15;break;case 12:e.prev=12,e.t0=e.catch(2),m.a.hideLoading();case 15:case"end":return e.stop()}}),e,s,[[2,12]])}))),function(e){return t.apply(this,arguments)}),fe=function(e){V(e)},he=(n=o()(a.a.mark((function e(t){var n;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return ee(!0),e.prev=1,W([]),te.current=t,m.a.showLoading({title:""}),n=$e(t,ne.current),e.next=8,Object(_.i)(n);case 8:n=e.sent,m.a.hideLoading(),0===n.code&&W(n.data||[]),e.next=16;break;case 13:e.prev=13,e.t0=e.catch(1),m.a.hideLoading();case 16:ee(!1);case 17:case"end":return e.stop()}}),e,s,[[1,13]])}))),function(e){return n.apply(this,arguments)}),$e=function(e,t){var n={categoryId:""+e};switch(t){case 0:n={categoryId:""+e};break;case 1:n={categoryId:""+e,sortField:"salesVolume",sortType:"desc"};break;case 2:n={categoryId:""+e,sortField:"salePrice",sortType:"asc"};break;case 3:n={categoryId:""+e,sortField:"salePrice",sortType:"desc"}}return n.pageNo=ae.current,n.pageSize=10,n},be=function(e){(e=e.find((function(e){return"pageInfoModule"===e.id})))&&(l.a.setNavigationBarTitle({title:e=void 0===(e=e.config.name)?"":e}),G(e))},ye=(i=o()(a.a.mark((function e(t){var n;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((n=t.find((function(e){return"topMenuModule"===e.id})))&&(n=void 0===(n=((n=n.config)||{}).data)?[]:n).length)return n=void 0===(n=(n=(n=r()(n,1))[0]).linkPage)?0:n,e.next=9,he(n);e.next=9;break;case 9:case"end":return e.stop()}}),e,s)}))),function(e){return i.apply(this,arguments)}),ze=(o()(a.a.mark((function e(t){var n;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Object(_.j)({itemNoList:t});case 3:0===(n=e.sent).code&&(n=(void 0===(n=n.data)?[]:n).map((function(e){return void 0===(e=e.wxItem)?{}:e})),W(n)),e.next=9;break;case 7:e.prev=7,e.t0=e.catch(0);case 9:case"end":return e.stop()}}),e,s,[[0,7]])}))),c=o()(a.a.mark((function e(){var t,n;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!1===oe.current)return ae.current+=1,oe.current=!0,t=$e(te.current,ne.current),e.prev=4,e.next=7,Object(_.i)(t);e.next=16;break;case 7:n=e.sent,oe.current=!1,0===n.code&&n.data&&n.data.length?W((function(e){return e.concat(n.data)})):--ae.current,e.next=16;break;case 12:e.prev=12,e.t0=e.catch(4),oe.current=!1,--ae.current;case 16:case"end":return e.stop()}}),e,s,[[4,12]])}))),ie=function(){return c.apply(this,arguments)},function(e){return function(e){return{content:e}}}),Se="p-mall-fusion-product-wrap",ve=(H||(Se="p-mall-fusion-product-no-wrap"),!Q&&0<K.length?function(e){return function(){var t=H?function(e){return function(){var t=[],n=[];return(K||[]).forEach((function(e,a){(a%2==1?n:t).push(e)})),{loopArray670:t.map((function(t,n){var a=(t={$original:Object(p.internal_get_original)(t)}).$original.id+"_"+n,o=(n=Object(p.genCompid)(e+"bdhazzzzzz"+n,!0),(n=r()(n,2))[0]);return p.propsManager.set({productInfo:t.$original},n=n[1],o),{$LS__temp29:a,$compid__2012:n,$original:t.$original}})),loopArray671:n.map((function(t,n){var a=(t={$original:Object(p.internal_get_original)(t)}).$original.id+"_"+n,o=(n=Object(p.genCompid)(e+"bdhbzzzzzz"+n,!0),(n=r()(n,2))[0]);return p.propsManager.set({productInfo:t.$original},n=n[1],o),{$LS__temp31:a,$compid__2013:n,$original:t.$original}})),column1:t,column2:n}}}(e+"bdgczzzzzz")():null;return{loopArray672:H?[]:(K||[]).map((function(t,n){var a=(t={$original:Object(p.internal_get_original)(t)}).$original.id+"_"+n,o=(n=Object(p.genCompid)(e+"bdhczzzzzz"+n,!0),(n=r()(n,2))[0]);return n=n[1],H||p.propsManager.set({productInfo:t.$original},n,o),{$LS__temp34:a,$compid__2014:n,$original:t.$original}})),isShowTwoItem:H,anonymousState__temp32:t,categoryProducts:K}}}(u+"bdfhzzzzzz")():null),Me=(ze=!Q&&0<K.length?ze()(B):null,this.$AF0=ge,this.$AF1=ie,B=Object(p.internal_inline_style)(v),ie=K.length<=0&&N.length<=0?Object($.c)("img/mall_fusion/product_default_n.png"):null,K.length<=0&&N.length<=0?h.a.setViewHeight(S+346,"px",!1)+"px":null),Oe=K.length<=0&&N.length<=0?{marginTop:"-20px"}:null,je=K.length<=0&&N.length<=0?{marginTop:"12rpx",fontSize:"26rpx"}:null,xe=D?null:{bottom:"36px"},Ae=(this.$AF5=function(){return E(!0)},this.$AF6=function(){return E(!1)},N.map((function(e,t){var n=null,a=null,o=null,i=null,c=null,l=null,d=null,g=null,_=null,m=(h=(e={$original:Object(p.internal_get_original)(e)}).$original).id,f=h.config,h=void 0===(h=h.hotspot)?[]:h,$="bdfjz"+t,b=(s.$AF2Map[$]=me,"bdgaz"+t),y=(s.$AF3Map[b]=_e,"bdgbz"+t),z=(s.$AF4Map[y]=fe,"posterModule"===e.$original.id?_=m+"_"+t:"couponsModule"===e.$original.id?g=m+"_"+t:"topMenuModule"===e.$original.id?d=m+"_"+t:"imageModule"===e.$original.id?l=m+"_"+t:"navigationModule"===e.$original.id?c=m+"_"+t:"magicModule"===e.$original.id?i=m+"_"+t:"productModule"===e.$original.id?o=m+"_"+t:"assistBlankModule"===e.$original.id&&(a=m+"_"+t,n=Object(p.internal_inline_style)(Object(p.internal_inline_style)({backgroundColor:f.backgroundColor,height:f.height+"px"}))),Object(p.genCompid)(u+"bdgdzzzzzz"+t,!0)),S=(z=r()(z,2))[0],v=(z=z[1],"posterModule"===e.$original.id&&p.propsManager.set({dataSource:f},z,S),S=Object(p.genCompid)(u+"bdgezzzzzz"+t,!0),(S=r()(S,2))[0]),M=(p.propsManager.set({config:f,hotspotList:h},S=S[1],v),v=Object(p.genCompid)(u+"bdgfzzzzzz"+t,!0),(v=r()(v,2))[0]),O=(v=v[1],p.propsManager.set({dataSource:f,onClickFilter:s.$AF2.bind(s,$),onSelectTabAction:s.$AF3.bind(s,b),onClickChangeItemStyle:s.$AF4.bind(s,y)},v,M),M=Object(p.genCompid)(u+"bdggzzzzzz"+t,!0),(M=r()(M,2))[0]),j=(p.propsManager.set({dataSource:f},M=M[1],O),O=Object(p.genCompid)(u+"bdghzzzzzz"+t,!0),(O=r()(O,2))[0]),x=(p.propsManager.set({dataSource:f},O=O[1],j),j=Object(p.genCompid)(u+"bdgizzzzzz"+t,!0),(j=r()(j,2))[0]);return p.propsManager.set({dataSource:f},j=j[1],x),x=Object(p.genCompid)(u+"bdgjzzzzzz"+t,!0),x=(t=r()(x,2))[0],p.propsManager.set({dataSource:f},t=t[1],x),{id:m,config:f,hotspot:h,$LS__temp22:n,$LS__temp20:a,$LS__temp18:o,$LS__temp16:i,$LS__temp14:c,$LS__temp12:l,$LS__temp10:d,$LS__temp8:g,$LS__temp6:_,_$indexKey:$,_$indexKey2:b,_$indexKey3:y,$compid__1999:z,$compid__2000:S,$compid__2001:v,$compid__2002:M,$compid__2003:O,$compid__2004:j,$compid__2005:t,$original:e.$original}})));return p.propsManager.set({identityPath:g.c.routes.mallFusionProductList,resMainData:U,onReLoad:this.$AF0,loading:Q},z,O),p.propsManager.set({loading:Q,src:ce},j,x),p.propsManager.set({title:q,hasBack:!0,hasShare:!0,rnShareData:se},A,F),K.length<=0&&N.length<=0&&p.propsManager.set({src:ie,content:J,height:Me,loading:Z,imageStyle:Oe,textStyle:je},k,w),D||p.propsManager.set({style:xe,onClick:this.$AF5,isSingleShow:!0},C,I),D&&p.propsManager.set({sourceRoute:g.c.routes.mallFusionProductList,isNeedAdaptBangs:!0,onClickBgAction:this.$AF6},L,P),Object.assign(this.__state,{anonymousState__temp3:B,anonymousState__temp4:{right:1},anonymousState__temp23:ie,anonymousState__temp24:Me,anonymousState__temp25:Oe,anonymousState__temp26:je,anonymousState__temp27:xe,loopArray669:Ae,$compid__2006:z,$compid__2007:j,$compid__2008:A,$compid__2009:k,$compid__2010:C,$compid__2011:L,scrollIntoView:T,pageModules:N,loading:Q,categoryProducts:K,itemWrapCls:Se,anonymousState__temp:ve,anonymousState__temp2:ze,showBagDetail:D}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){for(var t,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF2Map[e]&&(t=this.$AF2Map)[e].apply(t,a)}},{key:"$AF3",value:function(e){for(var t,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF3Map[e]&&(t=this.$AF3Map)[e].apply(t,a)}},{key:"$AF4",value:function(e){for(var t,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF4Map[e]&&(t=this.$AF4Map)[e].apply(t,a)}},{key:"$AF5",value:function(e){}},{key:"$AF6",value:function(e){}}]),z=c=O,c.$$events=["$AF1"],c.$$componentPath="pages/mall_fusion/product_list/index",(t=z).config={navigationBarTitleText:"",disableScroll:!0,allowsBounceVertical:"NO",navigationStyle:"custom",titlePenetrate:"YES",transparentTitle:"auto"},Component(n(0).default.createComponent(t,!0))},398:function(e,t,n){e.exports=n.p+"pages/mall_fusion/product_list/index.wxml"}},[[3356,0,1,2,3]]]); 
 			}); 	require("pages/mall_fusion/product_list/index.js");
 	