/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx25=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx25:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx25 || [];
function gz$gwx25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_1)return __WXML_GLOBAL__.ops_cached.$gwx25_1
__WXML_GLOBAL__.ops_cached.$gwx25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx25_1);return __WXML_GLOBAL__.ops_cached.$gwx25_1
}
function gz$gwx25_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_2)return __WXML_GLOBAL__.ops_cached.$gwx25_2
__WXML_GLOBAL__.ops_cached.$gwx25_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx25_2);return __WXML_GLOBAL__.ops_cached.$gwx25_2
}
function gz$gwx25_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_3)return __WXML_GLOBAL__.ops_cached.$gwx25_3
__WXML_GLOBAL__.ops_cached.$gwx25_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
Z([3,'hide'])
Z([1,false])
Z([3,'dialog-shadow'])
Z(z[2])
Z(z[2])
Z([3,'dialog-box'])
Z([[2,'!'],[[7],[3,'extracted']]])
Z([3,'animate-number'])
Z([1,15])
Z([1,588])
Z([1,0.88])
Z([[7],[3,'options']])
Z([[7],[3,'money']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_3);return __WXML_GLOBAL__.ops_cached.$gwx25_3
}
function gz$gwx25_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_4)return __WXML_GLOBAL__.ops_cached.$gwx25_4
__WXML_GLOBAL__.ops_cached.$gwx25_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_4);return __WXML_GLOBAL__.ops_cached.$gwx25_4
}
function gz$gwx25_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_5)return __WXML_GLOBAL__.ops_cached.$gwx25_5
__WXML_GLOBAL__.ops_cached.$gwx25_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([1,true])
Z([3,'navbar-content'])
Z([3,'left'])
Z([[7],[3,'clubInfo']])
Z([3,'onBindPhoneNumberSucceed'])
Z([[7],[3,'hasDataLoaded']])
Z([3,'onRulesClosed'])
Z(z[7])
Z([3,'0'])
Z([3,''])
Z(z[1])
Z([3,'活动规则说明'])
Z([[7],[3,'showRulesPopup']])
Z([3,'onDrawClosed'])
Z([3,'animation-dialog'])
Z([3,'money-dialog'])
Z([3,'injectedmodalid'])
Z([3,'injecteddialogid'])
Z([3,'injectedimgdialogid'])
Z([3,'_handleCloseBottomSheet'])
Z(z[20])
Z([3,'injectedbottomsheetid'])
Z([[7],[3,'keyboardHeight']])
Z([3,'injectedactionsheetid'])
Z([3,'onInjectedErrorStateRetryClicked'])
Z([3,'injectederrorstate'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_5);return __WXML_GLOBAL__.ops_cached.$gwx25_5
}
__WXML_GLOBAL__.ops_set.$gwx25=z;
__WXML_GLOBAL__.ops_init.$gwx25=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.wxml','./packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.wxml','./packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.wxml','./packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.wxml','./packages/limited-time-events/pages/recall-event/recall-event.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx25_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx25_3()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
var cF=_mz(z,'view',['catchtap',4,'catchtouchmove',1,'class',2],[],e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
}
else{hG.wxVkey=2
var oH=_mz(z,'animate-number',['id',8,'len',1,'max',2,'min',3,'options',4,'value',5],[],e,s,gg)
_(hG,oH)
}
hG.wxXCkey=1
hG.wxXCkey=3
_(fE,cF)
_(oD,fE)
}
oD.wxXCkey=1
oD.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx25_4()
var oJ=_v()
_(r,oJ)
if(_oz(z,0,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx25_5()
var aL=_mz(z,'cm-navbar',['background',0,'darkMode',1],[],e,s,gg)
var tM=_mz(z,'view',['class',2,'slot',1],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,4,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
_(aL,tM)
_(r,aL)
var bO=_mz(z,'check-point',['phonenumber',-1,'bind:onSuccess',5],[],e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,6,e,s,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
_(r,bO)
var xQ=_mz(z,'cm-bottom-sheet',['bind:onClose',7,'bind:onConfirm',1,'contentPadding',2,'leftTitle',3,'showCloseIcon',4,'title',5,'visible',6],[],e,s,gg)
_(r,xQ)
var oR=_mz(z,'animation-image-dialog',['bind:close',14,'id',1],[],e,s,gg)
_(r,oR)
var fS=_n('money-dialog')
_rz(z,fS,'id',16,e,s,gg)
_(r,fS)
var cT=_n('modal')
_rz(z,cT,'id',17,e,s,gg)
_(r,cT)
var hU=_n('cm-dialog')
_rz(z,hU,'id',18,e,s,gg)
_(r,hU)
var oV=_n('cm-dialog-img')
_rz(z,oV,'id',19,e,s,gg)
_(r,oV)
var cW=_mz(z,'cm-bottom-sheet2',['bind:close',20,'bind:confirm',1,'id',2,'keyboardHeight',3],[],e,s,gg)
_(r,cW)
var oX=_n('cm-actionsheet')
_rz(z,oX,'id',24,e,s,gg)
_(r,oX)
var lY=_mz(z,'error-state',['bind:onRetry',25,'id',1],[],e,s,gg)
_(r,lY)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.json'] = {"component":true,"usingComponents":{"anim-player":"/components/cm-animation-player/cm-animation-player","avatar":"/components/cm-user-avatar/cm-user-avatar","bevel-edge":"/components/cm-bevel-edge/index","check-point":"/./pages/common/check-point/index","cm-actionsheet":"/./components/cm-action-sheet/index","cm-bottom-sheet":"/components/cm-bottom-sheet/index","cm-bottom-sheet2":"/components/cm-bottom-sheet2/index","cm-button":"/./components/cm-button/index","cm-date-range":"/components/cm-date-range/index","cm-dialog":"/./components/cm-dialog/index","cm-dialog-img":"/./components/cm-dialog-img/index","cm-loading":"/./components/cm-loading/index","cm-navbar":"/./components/cm-navbar/index","continuous-click":"/./pages/common/continuous-click/index","default-page":"/components/cm-default-page/index","error-state":"/./components/cm-error-state/cm-error-state","modal":"/components/cm-modal/index","service-btn":"/./components/cm-customer-service-btn/cm-customer-service-btn","sp-footer":"/components/cm-sp-footer/cm-sp-footer","toast":"/components/cm-toast/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.wxml'] = [$gwx25, './packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.wxml'];else __wxAppCode__['packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.wxml'] = $gwx25( './packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.wxml' );
		__wxAppCode__['packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.json'] = {"component":true,"usingComponents":{"anim-player":"/components/cm-animation-player/cm-animation-player","avatar":"/components/cm-user-avatar/cm-user-avatar","bevel-edge":"/components/cm-bevel-edge/index","check-point":"/./pages/common/check-point/index","cm-actionsheet":"/./components/cm-action-sheet/index","cm-bottom-sheet":"/components/cm-bottom-sheet/index","cm-bottom-sheet2":"/components/cm-bottom-sheet2/index","cm-button":"/./components/cm-button/index","cm-date-range":"/components/cm-date-range/index","cm-dialog":"/./components/cm-dialog/index","cm-dialog-img":"/./components/cm-dialog-img/index","cm-loading":"/./components/cm-loading/index","cm-navbar":"/./components/cm-navbar/index","continuous-click":"/./pages/common/continuous-click/index","default-page":"/components/cm-default-page/index","error-state":"/./components/cm-error-state/cm-error-state","modal":"/components/cm-modal/index","service-btn":"/./components/cm-customer-service-btn/cm-customer-service-btn","sp-footer":"/components/cm-sp-footer/cm-sp-footer","toast":"/components/cm-toast/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.wxml'] = [$gwx25, './packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.wxml'];else __wxAppCode__['packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.wxml'] = $gwx25( './packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.wxml' );
		__wxAppCode__['packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.json'] = {"component":false,"usingComponents":{"animate-number":"../animate-number/animate-number","anim-player":"/components/cm-animation-player/cm-animation-player","avatar":"/components/cm-user-avatar/cm-user-avatar","bevel-edge":"/components/cm-bevel-edge/index","check-point":"/./pages/common/check-point/index","cm-actionsheet":"/./components/cm-action-sheet/index","cm-bottom-sheet":"/components/cm-bottom-sheet/index","cm-bottom-sheet2":"/components/cm-bottom-sheet2/index","cm-button":"/./components/cm-button/index","cm-date-range":"/components/cm-date-range/index","cm-dialog":"/./components/cm-dialog/index","cm-dialog-img":"/./components/cm-dialog-img/index","cm-loading":"/./components/cm-loading/index","cm-navbar":"/./components/cm-navbar/index","continuous-click":"/./pages/common/continuous-click/index","default-page":"/components/cm-default-page/index","error-state":"/./components/cm-error-state/cm-error-state","modal":"/components/cm-modal/index","service-btn":"/./components/cm-customer-service-btn/cm-customer-service-btn","sp-footer":"/components/cm-sp-footer/cm-sp-footer","toast":"/components/cm-toast/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.wxml'] = [$gwx25, './packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.wxml'];else __wxAppCode__['packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.wxml'] = $gwx25( './packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.wxml' );
		__wxAppCode__['packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.json'] = {"component":true,"usingComponents":{"anim-player":"/components/cm-animation-player/cm-animation-player","avatar":"/components/cm-user-avatar/cm-user-avatar","bevel-edge":"/components/cm-bevel-edge/index","check-point":"/./pages/common/check-point/index","cm-actionsheet":"/./components/cm-action-sheet/index","cm-bottom-sheet":"/components/cm-bottom-sheet/index","cm-bottom-sheet2":"/components/cm-bottom-sheet2/index","cm-button":"/./components/cm-button/index","cm-date-range":"/components/cm-date-range/index","cm-dialog":"/./components/cm-dialog/index","cm-dialog-img":"/./components/cm-dialog-img/index","cm-loading":"/./components/cm-loading/index","cm-navbar":"/./components/cm-navbar/index","continuous-click":"/./pages/common/continuous-click/index","default-page":"/components/cm-default-page/index","error-state":"/./components/cm-error-state/cm-error-state","modal":"/components/cm-modal/index","service-btn":"/./components/cm-customer-service-btn/cm-customer-service-btn","sp-footer":"/components/cm-sp-footer/cm-sp-footer","toast":"/components/cm-toast/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.wxml'] = [$gwx25, './packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.wxml'];else __wxAppCode__['packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.wxml'] = $gwx25( './packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.wxml' );
		__wxAppCode__['packages/limited-time-events/pages/recall-event/recall-event.json'] = {"component":false,"usingComponents":{"animation-image-dialog":"./components/animation-image-dialog/animation-image-dialog","money-dialog":"./components/money-dialog/money-dialog","anim-player":"/components/cm-animation-player/cm-animation-player","avatar":"/components/cm-user-avatar/cm-user-avatar","bevel-edge":"/components/cm-bevel-edge/index","check-point":"/./pages/common/check-point/index","cm-actionsheet":"/./components/cm-action-sheet/index","cm-bottom-sheet":"/components/cm-bottom-sheet/index","cm-bottom-sheet2":"/components/cm-bottom-sheet2/index","cm-button":"/./components/cm-button/index","cm-date-range":"/components/cm-date-range/index","cm-dialog":"/./components/cm-dialog/index","cm-dialog-img":"/./components/cm-dialog-img/index","cm-loading":"/./components/cm-loading/index","cm-navbar":"/./components/cm-navbar/index","continuous-click":"/./pages/common/continuous-click/index","default-page":"/components/cm-default-page/index","error-state":"/./components/cm-error-state/cm-error-state","modal":"/components/cm-modal/index","service-btn":"/./components/cm-customer-service-btn/cm-customer-service-btn","sp-footer":"/components/cm-sp-footer/cm-sp-footer","toast":"/components/cm-toast/index"},"disableScroll":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/limited-time-events/pages/recall-event/recall-event.wxml'] = [$gwx25, './packages/limited-time-events/pages/recall-event/recall-event.wxml'];else __wxAppCode__['packages/limited-time-events/pages/recall-event/recall-event.wxml'] = $gwx25( './packages/limited-time-events/pages/recall-event/recall-event.wxml' );
	
	__wxRoute = 'packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.js';	define("packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=function(e,t,r,n){return new(r||(r=Promise))((function(a,o){function c(e){try{i(n.next(e))}catch(e){o(e)}}function u(e){try{i(n.throw(e))}catch(e){o(e)}}function i(e){var t;e.done?a(e.value):(t=e.value,t instanceof r?t:new r((function(e){e(t)}))).then(c,u)}i((n=n.apply(e,t||[])).next())}))};Object.defineProperty(exports,"__esModule",{value:!0});var r=require("../../../../services/index"),n=require("../../../../store/index"),a=require("dayjs");Component({lifetimes:{attached:function(){this.checkToShowOrNot()}},methods:{checkToShowOrNot:function(){return t(this,void 0,void 0,e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.authStore.login();case 2:return e.next=4,this.getShowFlag();case 4:if(e.sent){e.next=7;break}return e.abrupt("return");case 7:return e.next=9,r.modalService.modal3("https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de89a-4190-001e-99fc-057ee71d6091","",!1);case 9:e.sent.confirm&&r.navigatorService.to((function(e){return e.recallEventPage.makeUrl({})})),this.disableShowFlag();case 12:case"end":return e.stop()}}),t,this)})))},disableShowFlag:function(){wx.setStorage({key:"show_recall_event_prompt",data:!1})},getShowFlag:function(){return t(this,void 0,void 0,e().mark((function t(){var r,n,o,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=a("2024-03-13T00:00:00+08:00"),n=a("2024-03-01T00:00:00+08:00"),!(o=a()).isAfter(r)&&!o.isBefore(n)){e.next=5;break}return e.abrupt("return",!1);case 5:return e.prev=5,e.next=8,wx.getStorage({key:"show_recall_event_prompt"});case 8:return c=e.sent,e.abrupt("return",c.data);case 12:return e.prev=12,e.t0=e.catch(5),e.abrupt("return",!0);case 15:case"end":return e.stop()}}),t,null,[[5,12]])})))}}}); 
 			}); 	require("packages/limited-time-events/components/recall-event-prompt-dialog/recall-event-prompt-dialog.js");
 		__wxRoute = 'packages/limited-time-events/pages/recall-event/components/animate-number/animate-number';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.js';	define("packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Component({properties:{value:{type:Number,value:9.9},min:{type:Number,value:.88},random:{type:Boolean,value:!0},max:{type:Number,value:588.88},len:{type:Number,value:4},options:{type:Object,value:{}}},data:{columns:[],animationData:null,freezeCount:Number,_options:{}},lifetimes:{attached:function(){this.renderStyle()}},methods:{start:function(){var t=this;this.data.animationData?this.reset().then((function(e){t.run()})):this.run()},run:function(){this.properties.options._options;var t=this.setRange();this.setData({columns:t});var e=wx.createAnimation({duration:1500,timingFunction:"ease-out"}),n=this;wx.getSystemInfo({success:function(a){a.windowHeight;var i=a.windowWidth,r=i/750;e.translateY(-(t.length-1)*r*180).step(),n.setData({animationData:e.export()})}})},reset:function(){var t=this;return new Promise((function(e,n){var a=wx.createAnimation({duration:0});t.setData({animationData:a.translateY(0).step().export(),columns:[]})}))},randArray:function(t,e,n){for(var a=[],i=0;i<=10;i++)a.push(i+.8);return a.concat([88,588]),a.sort((function(){return Math.random()-.5}))},setRange:function(){var t=this.properties,e=t.max,n=t.min,a=t.value,i=t.random,r=t.len,o=[];if(isNaN(n)&&(n=.88),isNaN(a)&&(a=.88),isNaN(e)&&(e=a),i)return n>=e?(n=e,[a]):(r>800&&(r=800),(o=this.randArray(r,n,e-1)).push(a),o);n>e&&(n=e),e-n>800&&(n=e-800);for(var s=n;s<=e;s++)o.push(s),console.log("i = ".concat(s));return o},renderStyle:function(){var t=this.properties.options,e=this.properties.options;Object.keys(t).map((function(n){var a=t[n];switch(n){case"during":case"height":(parseInt(a)||0===a||"0"===a)&&(e[n]=a);break;default:a&&(e[n]=a)}})),this.setData({_options:e})}}}); 
 			}); 	require("packages/limited-time-events/pages/recall-event/components/animate-number/animate-number.js");
 		__wxRoute = 'packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.js';	define("packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=function(e,t,n,a){return new(n||(n=Promise))((function(r,o){function i(e){try{s(a.next(e))}catch(e){o(e)}}function c(e){try{s(a.throw(e))}catch(e){o(e)}}function s(e){var t;e.done?r(e.value):(t=e.value,t instanceof n?t:new n((function(e){e(t)}))).then(i,c)}s((a=a.apply(e,t||[])).next())}))};Object.defineProperty(exports,"__esModule",{value:!0}),exports.PoemType=void 0;var n,a=require("../../../../../../services/index"),r=require("../../../../../../utils/util"),o=require("../../../../../../store/index");!function(e){e.CFDY="https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-8cfa-2ad2-56ff-3700c98de70a",e.CZYF="https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-760f-b916-74cc-5060c79e0a17",e.CCWC="https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-c3a3-e863-fbe1-3d9d78390f7d",e.HXZT="https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-d15b-f822-c554-a7dfbd6e1d45"}(n=exports.PoemType||(exports.PoemType={})),Component({data:Object.assign({mainImageUrl:"https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-3629-5062-f058-a0d0fdfd2de4",visible:!1,extracted:!1,showBtnIcon:!0,showBtn:!0,moneny:0,poemImageUrl:n.CFDY,animation:null,transformAnimation:{},options:{during:2e3,random:!0,height:180,width:300,ease:"cubic-bezier(0, 1, 0, 1)",color:"#EDCC9A",columnStyle:"font-size:128rpx; font-weight: 500; font-family: Alibaba PuHuiTi 2.0; text-align: center"}},{clubId:"",clubIcon:"",clubName:""}),lifetimes:{ready:function(){var e=wx.createAnimation({duration:350,timingFunction:"ease"});e.opacity(1).step(),this.data.animation=e}},methods:{getMoney:function(){return t(this,void 0,void 0,e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),t)})))},show:function(e){var t,n,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:-1;this.setData({extracted:a>=0,moneny:a>=0?a:0,clubId:e.clubId,clubName:null===(t=e.profile)||void 0===t?void 0:t.nickname,clubIcon:null===(n=e.profile)||void 0===n?void 0:n.avatarUrl,visible:!0})},hide:function(){this.setData({visible:!1}),this._handleClose()},_handleClose:function(){this.triggerEvent("close")},_randomMoney:function(){return t(this,void 0,void 0,e().mark((function t(){var o,i,c=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,this.getMoney();case 3:o=e.sent,i=n.CFDY,e.t0=o,e.next="0.88"===e.t0?8:"8.88"===e.t0?10:"88"===e.t0?12:"588"===e.t0?14:16;break;case 8:return i=n.CFDY,e.abrupt("break",18);case 10:return i=n.CZYF,e.abrupt("break",18);case 12:return i=n.CCWC,e.abrupt("break",18);case 14:return i=n.HXZT,e.abrupt("break",18);case 16:return i=n.CFDY,e.abrupt("break",18);case 18:this.setData({extracted:!0,money:null!=o?parseFloat(o):0,poemImageUrl:i},(function(){setTimeout((function(){var e;c.setData({transformAnimation:null===(e=c.data.animation)||void 0===e?void 0:e.export()},(function(){c.selectComponent("#animate-number").start()}))}),100)})),e.next=24;break;case 21:e.prev=21,e.t1=e.catch(0),a.modalService.error((0,r.toReadableError)(e.t1),"none");case 24:case"end":return e.stop()}}),t,this,[[0,21]])})))},_handleToIncomeList:function(){var n,r;return t(this,void 0,void 0,e().mark((function t(){var i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=this.data.clubId,e.next=3,o.clubStore.isMeClubBoss(i,null!==(r=null===(n=o.userStore.data)||void 0===n?void 0:n.id)&&void 0!==r?r:"");case 3:if(e.sent){e.next=7;break}return a.modalService.error("仅主理人可查看","none"),e.abrupt("return");case 7:a.navigatorService.to((function(e){return e.clubIncomeListPage.makeUrl({clubId:i})}));case 8:case"end":return e.stop()}}),t,this)})))}}}); 
 			}); 	require("packages/limited-time-events/pages/recall-event/components/animation-image-dialog/animation-image-dialog.js");
 		__wxRoute = 'packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.js';	define("packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),a=function(e,a,t,n){return new(t||(t=Promise))((function(c,o){function r(e){try{u(n.next(e))}catch(e){o(e)}}function s(e){try{u(n.throw(e))}catch(e){o(e)}}function u(e){var a;e.done?c(e.value):(a=e.value,a instanceof t?a:new t((function(e){e(a)}))).then(r,s)}u((n=n.apply(e,a||[])).next())}))};Object.defineProperty(exports,"__esModule",{value:!0}),exports.PoemType=void 0;var t,n=require("../../../../../../services/index"),c=require("../../../../../../store/index");!function(e){e.CFDY="https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-8cfa-2ad2-56ff-3700c98de70a",e.CZYF="https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-760f-b916-74cc-5060c79e0a17",e.CCWC="https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-c3a3-e863-fbe1-3d9d78390f7d",e.HXZT="https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-d15b-f822-c554-a7dfbd6e1d45"}(t=exports.PoemType||(exports.PoemType={})),Component({data:Object.assign({mainImageUrl:"https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de425-3629-5062-f058-a0d0fdfd2de4",visible:!1,extracted:!1,showBtnIcon:!0,showBtn:!0,money:0,poemImageUrl:t.CCWC,animation:null},{clubId:"",clubIcon:"",clubName:""}),methods:{show:function(e){var a,n,c=arguments.length>1&&void 0!==arguments[1]?arguments[1]:-1,o=t.CFDY;switch("".concat(c)){case"0.88":o=t.CFDY;break;case"8.8":o=t.CZYF;break;case"88":o=t.CCWC;break;case"588":o=t.HXZT;break;default:o=t.CFDY}this.setData({clubId:e.clubId,clubName:null===(a=e.profile)||void 0===a?void 0:a.nickname,clubIcon:null===(n=e.profile)||void 0===n?void 0:n.avatarUrl,poemImageUrl:o,visible:c>=0,money:c>=0?c:0})},hide:function(){this.setData({visible:!1})},_handleToIncomeList:function(){var t,o;return a(this,void 0,void 0,e().mark((function a(){var r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=this.data.clubId,e.next=3,c.clubStore.isMeClubBoss(r,null!==(o=null===(t=c.userStore.data)||void 0===t?void 0:t.id)&&void 0!==o?o:"");case 3:if(e.sent){e.next=7;break}return n.modalService.error("仅主理人可查看","none"),e.abrupt("return");case 7:n.navigatorService.to((function(e){return e.clubIncomeListPage.makeUrl({clubId:r})}));case 8:case"end":return e.stop()}}),a,this)})))}}}); 
 			}); 	require("packages/limited-time-events/pages/recall-event/components/money-dialog/money-dialog.js");
 		__wxRoute = 'packages/limited-time-events/pages/recall-event/recall-event';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/limited-time-events/pages/recall-event/recall-event.js';	define("packages/limited-time-events/pages/recall-event/recall-event.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=function(e,t,n,a){return new(n||(n=Promise))((function(o,r){function s(e){try{u(a.next(e))}catch(e){r(e)}}function i(e){try{u(a.throw(e))}catch(e){r(e)}}function u(e){var t;e.done?o(e.value):(t=e.value,t instanceof n?t:new n((function(e){e(t)}))).then(s,i)}u((a=a.apply(e,t||[])).next())}))};Object.defineProperty(exports,"__esModule",{value:!0});var n=require("../../../../core/page"),a=require("../../../../router"),o=require("../../../../services/index"),r=require("../../../../store/index"),s=(require("../../../../utils/util"),require("cumen_pb")),i=require("dayjs");(0,n.CMPage)({data:{clubInfo:null,showRulesPopup:!1,rulesBtnTop:0,rulesImage:"",progressText:"",progress:0,hasDataLoaded:!1,drawStatus:"not-in",eventStatus:"not-started",bounty:-1,isLoading:!1,bottomBtnInset:0},onLoad:function(){return t(this,void 0,void 0,e().mark((function t(){var a,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=getApp().globalData.statusBarHeight,o=getApp().globalData.bottomInset,this.setData({rulesBtnTop:a+44+8,rulesImage:"https://assets.cumen.fun/static/agreement/act-2024-recall-agreement.jpg",bottomBtnInset:o<=0?10:o}),this.onPageRefresh(n.PageRefreshType.refresh);case 4:case"end":return e.stop()}}),t,this)})))},onShow:function(){this.onPageRefresh(n.PageRefreshType.refresh)},onPageRefresh:function(n){return t(this,void 0,void 0,e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!this.data.isLoading){e.next=2;break}return e.abrupt("return");case 2:return this.data.isLoading=!0,e.next=5,r.clubStore.getManagedClubInfoOrSet();case 5:e.sent,this.data.isLoading=!1;case 7:case"end":return e.stop()}}),t,this)})))},onShowPageEmpty:function(e,t){},_getEventStatusFrom:function(e){i("2024-03-01T00:00:00+08:00"),i();return e.status==s.RecallStatus.END?"ended":"on-going"},_getDrawStatusFrom:function(e){return e.stage==s.RecallProcessStage.IN_PROGRESS?"take-part":e.stage==s.RecallProcessStage.NOT_STARTED?"not-in":e.stage==s.RecallProcessStage.COMPLETED?"can-draw":e.stage==s.RecallProcessStage.COMPLETED_RAFFLE||e.stage==s.RecallProcessStage.COMPLETED_PAYMENT?"drawn":"not-in"},onRulesBtnClicked:function(){console.log("onRulesBtnClicked"),this.setData({showRulesPopup:!0})},onRulesPopupClosed:function(){this.setData({showRulesPopup:!1})},onShareAppMessage:function(e){return{path:a.routes.recallEventPage.makeUrl({}),title:"【粗门踏春季】抽至高588元踏春红包，来粗门，一起整个活！",imageUrl:"https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018de447-bd7a-0406-0c6f-c789a5af6902"}},onCreateClubClicked:function(){o.navigatorService.to((function(e){return e.merchantClubInfoPage.makeUrl({})}))},onCreatePostClicked:function(){o.navigatorService.to((function(e){return e.postCreatePage.makeUrl({type:"campaign"})}))},onWithdrawRedpocketClicked:function(){var e=this.data.clubInfo;this.selectComponent("#animation-dialog").show(e)},onBindPhoneNumberSucceed:function(){this.onPageRefresh(n.PageRefreshType.refresh)},onDrawClosed:function(){this.onPageRefresh(n.PageRefreshType.refresh)},onShowMyDrawResultClicked:function(){this.selectComponent("#money-dialog").show(this.data.clubInfo,this.data.bounty)},onRulesClosed:function(){this.setData({showRulesPopup:!1})}}); 
 			}); 	require("packages/limited-time-events/pages/recall-event/recall-event.js");
 	