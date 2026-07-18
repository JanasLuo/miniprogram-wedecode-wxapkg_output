/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx1=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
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
Z([3,'baxiaTmp'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
function gz$gwx1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_2)return __WXML_GLOBAL__.ops_cached.$gwx1_2
__WXML_GLOBAL__.ops_cached.$gwx1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[10],[[7],[3,'tmpData']]])
Z([3,'baxiaTmp'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_2);return __WXML_GLOBAL__.ops_cached.$gwx1_2
}
function gz$gwx1_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_3)return __WXML_GLOBAL__.ops_cached.$gwx1_3
__WXML_GLOBAL__.ops_cached.$gwx1_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_3);return __WXML_GLOBAL__.ops_cached.$gwx1_3
}
function gz$gwx1_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_4)return __WXML_GLOBAL__.ops_cached.$gwx1_4
__WXML_GLOBAL__.ops_cached.$gwx1_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'config']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_4);return __WXML_GLOBAL__.ops_cached.$gwx1_4
}
function gz$gwx1_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_5)return __WXML_GLOBAL__.ops_cached.$gwx1_5
__WXML_GLOBAL__.ops_cached.$gwx1_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWebView']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_5);return __WXML_GLOBAL__.ops_cached.$gwx1_5
}
function gz$gwx1_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_6)return __WXML_GLOBAL__.ops_cached.$gwx1_6
__WXML_GLOBAL__.ops_cached.$gwx1_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'login-container'])
Z([[2,'==='],[[7],[3,'currentPage']],[[6],[[7],[3,'PAGE']],[3,'BIND_LOGIN_PAGE']]])
Z([3,'userinfo-login-page'])
Z([[7],[3,'protocolDlgVisible']])
Z([[6],[[7],[3,'lang']],[3,'loginProtocol']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z(z[4])
Z([[6],[[7],[3,'config']],[3,'forceAgreeProtocol']])
Z([[2,'==='],[[7],[3,'currentPage']],[[6],[[7],[3,'PAGE']],[3,'PHONE_NUMBER_INPUT_PAGE']]])
Z([3,'phone-number-verify-page'])
Z([[6],[[7],[3,'config']],[3,'bindPhoneLogo']])
Z([[6],[[7],[3,'lang']],[3,'regProtocol']])
Z(z[8])
Z(z[3])
Z(z[12])
Z(z[5])
Z(z[6])
Z([[2,'==='],[[7],[3,'currentPage']],[[6],[[7],[3,'PAGE']],[3,'VERIFY_CODE_PAGE']]])
Z([[4],[[5],[[5],[[5],[[5],[1,0]],[1,1]],[1,2]],[1,3]]])
Z([3,'item'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[[6],[[7],[3,'verifyCode']],[3,'length']]],[[2,'==='],[[7],[3,'verifyCodeInputStatus']],[1,'focus']]])
Z([[7],[3,'toastVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_6);return __WXML_GLOBAL__.ops_cached.$gwx1_6
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./login/Baxia/webview/baxia.wxml','./login/Baxia/webview/index.wxml','./baxia.wxml','./login/H5Login/index.wxml','./login/Login/index.wxml','./login/miniapp-native/mini-app-login-component/h5-container/index.wxml','./login/miniapp-native/mini-app-login-component/login/index.wxml'];d_[x[0]]={}
d_[x[0]]["baxiaTmp"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':baxiaTmp'
r.wxVkey=b
gg.f=$gdc(f_["./login/Baxia/webview/baxia.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx1_2()
var xC=e_[x[1]].i
_ai(xC,x[2],e_,x[1],1,1)
var oD=_v()
_(r,oD)
var fE=_oz(z,1,e,s,gg)
var cF=_gd(x[1],fE,e_,d_)
if(cF){
var hG=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oD.wxXCkey=3
cF(hG,hG,oD,gg)
gg.f=cur_globalf
}
else _w(fE,x[1],2,14)
xC.pop()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[x[2]],ic:[]}
d_[x[3]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx1_3()
var cI=_n('login-h5-container')
_(r,cI)
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx1_4()
var lK=_n('login')
_rz(z,lK,'config',0,e,s,gg)
_(r,lK)
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx1_5()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx1_6()
var bO=_n('view')
_rz(z,bO,'class',0,e,s,gg)
var oP=_v()
_(bO,oP)
if(_oz(z,1,e,s,gg)){oP.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',2,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,3,e,s,gg)){hU.wxVkey=1
var cW=_v()
_(hU,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_v()
_(t1,b3)
if(_oz(z,6,aZ,lY,gg)){b3.wxVkey=1
}
b3.wxXCkey=1
return t1
}
cW.wxXCkey=2
_2z(z,4,oX,e,s,gg,cW,'item','index','index')
}
var oV=_v()
_(cT,oV)
if(_oz(z,7,e,s,gg)){oV.wxVkey=1
var o4=_v()
_(oV,o4)
if(_oz(z,8,e,s,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
_(oP,cT)
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,9,e,s,gg)){xQ.wxVkey=1
var x5=_n('view')
_rz(z,x5,'class',10,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,11,e,s,gg)){o6.wxVkey=1
}
var f7=_v()
_(x5,f7)
if(_oz(z,12,e,s,gg)){f7.wxVkey=1
var h9=_v()
_(f7,h9)
if(_oz(z,13,e,s,gg)){h9.wxVkey=1
}
h9.wxXCkey=1
}
var c8=_v()
_(x5,c8)
if(_oz(z,14,e,s,gg)){c8.wxVkey=1
var o0=_v()
_(c8,o0)
var cAB=function(lCB,oBB,aDB,gg){
var eFB=_v()
_(aDB,eFB)
if(_oz(z,17,lCB,oBB,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
return aDB
}
o0.wxXCkey=2
_2z(z,15,cAB,e,s,gg,o0,'item','index','index')
}
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
_(xQ,x5)
}
var oR=_v()
_(bO,oR)
if(_oz(z,18,e,s,gg)){oR.wxVkey=1
var bGB=_v()
_(oR,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_v()
_(fKB,hMB)
if(_oz(z,21,oJB,xIB,gg)){hMB.wxVkey=1
}
hMB.wxXCkey=1
return fKB
}
bGB.wxXCkey=2
_2z(z,19,oHB,e,s,gg,bGB,'item','index','item')
}
var fS=_v()
_(bO,fS)
if(_oz(z,22,e,s,gg)){fS.wxVkey=1
}
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(r,bO)
return r
}
e_[x[6]]={f:m5,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['login/Baxia/webview/index.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['login/Baxia/webview/index.wxml'] = [$gwx1, './login/Baxia/webview/index.wxml'];else __wxAppCode__['login/Baxia/webview/index.wxml'] = $gwx1( './login/Baxia/webview/index.wxml' );
		__wxAppCode__['login/H5Login/index.json'] = {"usingComponents":{"login-h5-container":"../miniapp-native/mini-app-login-component/h5-container/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['login/H5Login/index.wxml'] = [$gwx1, './login/H5Login/index.wxml'];else __wxAppCode__['login/H5Login/index.wxml'] = $gwx1( './login/H5Login/index.wxml' );
		__wxAppCode__['login/Login/index.json'] = {"usingComponents":{"login":"../miniapp-native/mini-app-login-component/login/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['login/Login/index.wxml'] = [$gwx1, './login/Login/index.wxml'];else __wxAppCode__['login/Login/index.wxml'] = $gwx1( './login/Login/index.wxml' );
		__wxAppCode__['login/miniapp-native/mini-app-login-component/h5-container/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['login/miniapp-native/mini-app-login-component/h5-container/index.wxml'] = [$gwx1, './login/miniapp-native/mini-app-login-component/h5-container/index.wxml'];else __wxAppCode__['login/miniapp-native/mini-app-login-component/h5-container/index.wxml'] = $gwx1( './login/miniapp-native/mini-app-login-component/h5-container/index.wxml' );
		__wxAppCode__['login/miniapp-native/mini-app-login-component/login/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['login/miniapp-native/mini-app-login-component/login/index.wxml'] = [$gwx1, './login/miniapp-native/mini-app-login-component/login/index.wxml'];else __wxAppCode__['login/miniapp-native/mini-app-login-component/login/index.wxml'] = $gwx1( './login/miniapp-native/mini-app-login-component/login/index.wxml' );
	
	define("login/miniapp-native/mini-app-login-component/login/aplus.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.record=exports.exposure=exports.click=void 0;var e=require("../../../../@babel/runtime/helpers/objectSpread2"),o=getApp(),r=exports.record=function(r){var t=r.logkey,s=r.gmkey,k=r.gokey;k=e(e({},k||{}),{},{release:"2.4.12"}),o.aplus_universal.record(t,s,k)};exports.exposure=function(e){var o=e.logkey,t=e.gokey;r({logkey:o,gmkey:"EXP",gokey:t})},exports.click=function(e){var o=e.logkey,t=e.gokey;r({logkey:o,gmkey:"CLK",gokey:t})}; 
 			}); 
		define("login/miniapp-native/mini-app-login-component/login/config.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;exports.default={logo:"https://gw.alicdn.com/imgextra/i4/O1CN01tRFaVr2AKK4CI5SH4_!!6000000008184-2-tps-288-288.png",silentLogin:!0,forceAgreeProtocol:!1,mode:"page",cacheVerifyCodeStatus:!1,lang:{loginProtocol:["未注册淘宝的手机号，登录时将自动注册，且代表您已同意以下协议：",{text:"用户协议",url:"/pages/demo-weixin/index"},"和",{text:"隐私协议",url:"/pages/demo-weixin/index"},"、",{text:"运营商协议",url:"/pages/demo-weixin/index"}],regProtocol:["未注册淘宝的手机号，登录时将自动注册，且代表您已同意以下协议：",{text:"用户协议",url:"/pages/demo-weixin/index"},"和",{text:"隐私协议",url:"/pages/demo-weixin/index"},"、",{text:"运营商协议",url:"/pages/demo-weixin/index"}],forceAgreeProtocolTips:"请先阅读并同意协议",loginBtnText:"微信手机号一键登录",regBtnText:"登录/同意协议并注册",loginBtnIcon:"https://gw.alicdn.com/imgextra/i2/O1CN01XMkh181hc4YaCKLLy_!!6000000004297-2-tps-84-72.png",bindPhoneLogo:"",pickerLogo:"https://img.alicdn.com/imgextra/i4/O1CN01b4xEdn29QS2jKxVBa_!!6000000008062-2-tps-36-36.png",loginTipText:"登录后可继续当前操作",useAnotherPhone:"其他手机号登录"},countryAreaConfig:{countryList:[],defaultCountryCode:"CN"}}; 
 			}); 
		define("login/miniapp-native/mini-app-login-component/login/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.storageWithExpire=void 0;function e(){return"undefined"!=typeof tt&&"function"==typeof tt.login?tt:"undefined"!=typeof wx&&"function"==typeof wx.login?wx:"undefined"!=typeof ks&&"function"==typeof ks.login?ks:"undefined"!=typeof swan&&"function"==typeof swan.login?swan:"undefined"!=typeof my&&"function"==typeof my.getAuthCode?my:"undefined"!=typeof dd&&"function"==typeof dd.getAuthCode?dd:(console.error("no available for current platform"),null)}exports.storageWithExpire={set:function(t,o,r){var n=e();if(!n)throw new Error("Not available for current platform");n.setStorageSync(t,o),r>0?n.setStorageSync(t+"_deadtime",r):n.removeStorageSync(t+"_deadtime")},get:function(t){var o=e();if(!o)throw new Error("Not available for current platform");var r=+o.getStorageSync(t+"_deadtime");return r&&Date.now()>=r?(o.removeStorageSync(t+"_deadtime"),void o.removeStorageSync(t)):o.getStorageSync(t)},remove:function(t){var o=e();if(!o)throw new Error("Not available for current platform");o.removeStorageSync(t),o.removeStorageSync(t+"_deadtime")},clear:function(){var t=e();if(!t)throw new Error("Not available for current platform");t.clearStorageSync()}}; 
 			}); 
		__wxRoute = 'login/miniapp-native/mini-app-login-component/h5-container/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'login/miniapp-native/mini-app-login-component/h5-container/index.js';	define("login/miniapp-native/mini-app-login-component/h5-container/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=null;Component({properties:{login:{type:Object}},data:{url:"",showWebView:!1},methods:{onMessage:function(t){this.getMessage=!0;var n=t.detail.data[0]||t.detail.data;e&&e.webViewSync(n)}},lifetimes:{ready:function(){console.log("login h5 container ready"),e="function"==typeof getApp&&getApp().login?getApp().login:this.data.login;var t=getCurrentPages(),n=t[t.length-1].options.url;n&&""!==n&&this.setData({showWebView:!0,url:/^http(s)?:\/\//.test(n)?n:decodeURIComponent(n)})}},pageLifetimes:{unload:function(){this.getMessage||e&&e.webViewSync()}}}); 
 			}); 	require("login/miniapp-native/mini-app-login-component/h5-container/index.js");
 		__wxRoute = 'login/miniapp-native/mini-app-login-component/login/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'login/miniapp-native/mini-app-login-component/login/index.js';	define("login/miniapp-native/mini-app-login-component/login/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),a=(require("../../../../@babel/runtime/helpers/readOnlyError"),require("../../../../@babel/runtime/helpers/defineProperty")),c=require("./aplus"),s=e(require("./config")),u=require("./util"),h=["currentPage"],d={BIND_LOGIN_PAGE:"BIND_LOGIN_PAGE",PHONE_NUMBER_INPUT_PAGE:"PHONE_NUMBER_INPUT_PAGE",VERIFY_CODE_PAGE:"VERIFY_CODE_PAGE"},g="/membership2021.malogin.ma.register",l={regVisit:"".concat(g,".visit"),silentSuc:"".concat(g,".silent.success"),silentFail:"".concat(g,".silent.fail"),regOther:"".concat(g,".other"),regAuth:"".concat(g,".phone"),viewLoginProtocol:"".concat(g,".protocol.login.view"),checkLoginProtocol:"".concat(g,".protocol.login.check"),authRefuse:"".concat(g,".authorize.refuse"),authAllow:"".concat(g,".authorize.allow"),regSuc:"".concat(g,".phone.done"),phoneVisit:"".concat(g,".checkPhone.visit"),phoneConfirm:"".concat(g,".checkPhone.confirm"),smsVisit:"".concat(g,".smsCode.visit"),smsSuc:"".concat(g,".smsCode.done"),smsResend:"".concat(g,".smsCode.resend"),getToken:"".concat(g,".getCarrierToken")},f=function(e){return e&&11===e.length?"".concat(e.substring(0,3)," ").concat(e.substring(3,7)," ").concat(e.substring(7,11)):e},p=null,m="",y=null,C=1,P=null,v=a(a(a({},d.BIND_LOGIN_PAGE,(function(){var e=this,o=this.data.config.silentLogin,t=void 0===o||o;C=1,(0,c.exposure)({logkey:l.regVisit,gokey:y}),t?P.trySilentLogin(void 0,{skipWebViewCookie:!0}).then((function(o){wx.hideLoading(),(0,c.record)({logkey:l.silentSuc,gokey:y}),e.success(o,{source:"silentLogin"})})).catch((function(o){(0,c.record)({logkey:l.silentFail,gokey:y}),e.getSptoken(),e.fail(o,{type:"silentLogin"})})):this.getSptoken()})),d.PHONE_NUMBER_INPUT_PAGE,(function(e){var o=e.phoneNumber,t=e.isMaskPhoneNumber,n=e.agreeProtocol;C=2,(0,c.exposure)({logkey:l.phoneVisit,gokey:y}),this.setData({phoneNumber:o,regProtocolChecked:"true"===n,isMaskPhoneNumber:!!t})})),d.VERIFY_CODE_PAGE,(function(e){var o=e.phoneNumber,t=e.phoneCode,n=e.countryCode;if(C=3,p)try{clearInterval(p)}catch(e){}(0,c.exposure)({logkey:l.smsVisit,gokey:y}),this.setData({phoneNumber:o,phoneCode:t,countryCode:n,spacePhoneNumber:f(o)}),this.verifyCodeCounter()}));Component({options:{addGlobalClass:!0},properties:{config:{type:Object,value:{}},login:{type:Object,value:{}}},data:{PAGE:d,verifyCode:"",carrierToken:"",maxCounterValue:60,counter:0,showPhoneLoginDlg:!1,isMaskPhoneNumber:!1,phoneNumber:"",spacePhoneNumber:"",currentPage:"",lang:{},countryAreaConfig:{},phoneCode:"86",countryCode:"CN",checkKey:"^(86){0,1}1\\d{10}$",loginProtocolChecked:!1,regProtocolChecked:!1,verifyCodeInputStatus:"focus",protocolDlgVisible:!1,dlgAuthPhoneNumber:!1,toastVisible:!1,toastText:""},methods:{success:function(e){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t=this.data.config,n=t.success,i=t.mode,a="component"===i?1:C,c=P.getEventHub(),s=c.EventHub,u=c.EVENT_LIST;s.emit(u.LOGIN_SUCCESS),this.clearVerifyCodeInfo(),"function"==typeof n?n(e,r({step:a},o)):wx.navigateBack({delta:a})},fail:function(e,o){var t=this.data.config.fail,n=P.getEventHub(),i=n.EventHub,r=n.EVENT_LIST;i.emit(r.LOGIN_FAIL),"function"==typeof t&&t(e,o)},navigateTo:function(e){var o=e.currentPage,t=i(e,h),n=this.data.config.mode,r=getCurrentPages(),a=r[r.length-1],c=["currentPage=".concat(o)];if("component"===n)this.setData({currentPage:o,protocolDlgVisible:!1}),v[o].bind(this)(t);else{for(var s in t)c.push("".concat(s,"=").concat(t[s]));wx.navigateTo({url:"/".concat(a.route,"?").concat(c.join("&"))})}},confirmChangeBind:function(e,o){var t=this,n=e.scene,i=e.conToken,r=e.message;wx.showModal({title:"提示",content:r||"该账号已绑定其他账号，继续绑定将替换改账号，是否继续",success:function(e){e.confirm&&(wx.showLoading(),P.changeBind({extParams:{conToken:i,scene:n}}).then((function(e){wx.hideLoading(),o&&(0,c.record)({logkey:o,gokey:y}),t.success(e,{source:"changeBind"})})).catch((function(e){wx.hideLoading(),t.fail(e,{type:"changeBind"})})))}})},getExtParams:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=this.data,t=o.phoneCode,n=o.countryCode,i=r({},e);return t&&n&&(i.phoneCode=t,i.countryCode=n),i},simLogin:function(e){var o=this,t=e.maskPhone,n=this.data,i=n.carrierToken,r=n.phoneNumber,a=n.currentPage,s=n.phoneCode,u=n.countryCode;P.simLogin({extParams:this.getExtParams({loginId:r,accessToken:i,pageId:a})}).then((function(e){if("need_change_bind"===e.actionResultCode)return wx.hideLoading(),void o.confirmChangeBind(e,l.regSuc);"sim_login_need_to_sms"!==e.actionResultCode?(wx.hideLoading(),(0,c.record)({logkey:l.regSuc,gokey:y}),o.success(e,{source:"sim"})):P.sendVerifyCode({extParams:o.getExtParams({loginId:r,pageId:a})}).then((function(e){wx.hideLoading(),m=e.smsToken,o.setVerifyCodeIsSent({phoneNumber:r,phoneCode:s,countryCode:u,smsToken:m,bizParams:P.bizParams}),o.navigateTo({currentPage:d.VERIFY_CODE_PAGE,phoneNumber:r,phoneCode:s,countryCode:u})})).catch((function(e){wx.hideLoading(),o.fail(e,{type:"sendVerifyCode"}),o.navigateTo({currentPage:d.PHONE_NUMBER_INPUT_PAGE,phoneNumber:t,isMaskPhoneNumber:t})}))})).catch((function(e){wx.hideLoading(),o.fail(e,{type:"simLogin"})}))},otherPhoneLogin:function(){(0,c.click)({logkey:l.regOther,gokey:y}),this.displayProtocolDlg(!1)||this.phoneLogin()},phoneLogin:function(){var e=arguments,o=this;return n(t().mark((function n(){var i,r,a,s,u,h,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=e.length>0&&void 0!==e[0]?e[0]:{},r=i.detail,a=void 0===r?{}:r,s=o.data.config.authDone,u=o.data,h=u.PAGE,d=u.currentPage,"function"==typeof s&&s(a),(0,c.click)({logkey:l.regAuth,gokey:y}),a.iv?(0,c.click)({logkey:l.authAllow,gokey:y}):(0,c.click)({logkey:l.authRefuse,gokey:y}),o.setData({loginProtocolChecked:!0,protocolDlgVisible:!1}),wx.showLoading({mask:!0}),t.next=10,P.getAuthCode();case 10:P.decodePhoneNumber({phoneDetail:a,extParams:{pageId:d}}).then((function(e){var t=e||{},n=t.maskPhone,i=void 0===n?"":n,r=t.forceSimLogin;return e.sid||e.st?(o.success(e,{source:"auth"}),void wx.hideLoading()):"need_change_bind"===e.actionResultCode?(wx.hideLoading(),void o.confirmChangeBind(e,l.regSuc)):(o.setData({phoneNumber:i}),void(!o.data.carrierToken&&!0!==r||!i?(wx.hideLoading(),o.navigateTo({currentPage:h.PHONE_NUMBER_INPUT_PAGE,phoneNumber:i,isMaskPhoneNumber:i,agreeProtocol:!0})):setTimeout((function(){o.simLogin({maskPhone:i})}),1e3)))})).catch((function(e){wx.hideLoading(),o.fail(e,{type:"decodePhone"})}));case 11:case"end":return t.stop()}}),n)})))()},hideProtocolDlg:function(){this.setData({protocolDlgVisible:!1})},displayProtocolDlg:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],o=this.data,t=o.config,n=void 0===t?{}:t,i=o.loginProtocolChecked;return!(!n.forceAgreeProtocol||i)&&(this.setData({protocolDlgVisible:!0,dlgAuthPhoneNumber:e}),!0)},handleLoginTap:function(e){var o=this.data.config.loginTap;"function"==typeof o&&o(e)},tapLoginProtocol:function(e){var o=e.target.dataset.url;if(o)(0,c.click)({logkey:l.viewLoginProtocol,gokey:r(r({},y),{},{url:o})}),wx.navigateTo({url:o});else{var t=!this.data.loginProtocolChecked;(0,c.click)({logkey:l.checkLoginProtocol,gokey:r(r({},y),{},{value:t})}),this.setData({loginProtocolChecked:t})}},tapRegProtocol:function(e){var o=e.target.dataset.url;o?wx.navigateTo({url:o}):this.setData({regProtocolChecked:!this.data.regProtocolChecked})},handlePhoneNumberInput:function(e){var o=e.detail.value;this.setData({phoneNumber:o.replace(/[^\d]/,"")})},verifyCodeCounter:function(){var e=this;this.setData({counter:60},(function(){p=setInterval((function(){var o=e.data.counter;o<=0?clearInterval(p):e.setData({counter:o-1})}),1e3)}))},handleVerifyCodeFocus:function(){this.readClipboard(),this.setData({verifyCodeInputStatus:"focus"})},handleVerifyCodeBlur:function(){this.setData({verifyCodeInputStatus:"blur"})},smsLogin:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:function(){},o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1e3,t=null;return function(){t||(e.apply(this,arguments),t=setTimeout((function(){clearTimeout(t),t=null}),o))}}((function(e){var o=this,t=this.data,n=t.phoneNumber,i=t.currentPage;wx.showLoading({mask:!0}),P.smsLogin({extParams:this.getExtParams({smsToken:m,pageId:i,loginId:n,smsCode:e})}).then((function(e){wx.hideLoading(),"need_change_bind"!==e.actionResultCode?((0,c.record)({logkey:l.smsSuc,gokey:y}),o.success(e,{source:"sms"})):o.confirmChangeBind(e,l.smsSuc)})).catch((function(e){wx.hideLoading(),o.fail(e,{type:"smsLogin"})}))}),2e3),handleVerifyCodeInput:function(e){var o=e.detail.value.replace(/[^\d]/g,"");o.length>4||(this.setData({verifyCode:o}),4===o.length&&this.smsLogin(o))},clearPhoneNumber:function(){this.setData({phoneNumber:"",isMaskPhoneNumber:!1})},resendVerifyCode:function(){var e=this,o=this.data,t=o.phoneNumber,n=o.currentPage;(0,c.click)({logkey:l.smsResend,gokey:y}),wx.showLoading({mask:!0}),P.sendVerifyCode({extParams:this.getExtParams({loginId:t,pageId:n})}).then((function(o){wx.hideLoading(),m=o.smsToken,e.verifyCodeCounter()})).catch((function(o){wx.hideLoading(),e.fail(o,{type:"resendVerifyCode"})}))},agreeRegProtocol:function(){var e=this;this.setData({regProtocolChecked:!0,displayProtocolDlg:!1},(function(){e.sendVerifyCode()}))},combinePhoneAndCountry:function(e){var o=this;if(e!==d.VERIFY_CODE_PAGE){var t=this.data.config.countryAreaConfig||{};if(!(t&&t.countryList&&t.countryList.length>0))return null;var n=[];return t.countryList.forEach((function(e){var i="+".concat(null==e?void 0:e.phoneCode," ").concat(null==e?void 0:e.areaName);n.push(r(r({},e),{},{combineCode:i})),t.defaultCountryCode===e.countryCode&&o.setData({phoneCode:e.phoneCode,countryCode:e.countryCode,checkKey:e.checkKey})})),{defaultCountryCode:t.defaultCountryCode,countryList:n}}},pickPhoneCodeSelect:function(e){var o=this.data.countryAreaConfig.countryList,t=void 0===o?{}:o,n=e.detail.value;this.setData({phoneCode:t[n].phoneCode,countryCode:t[n].countryCode,checkKey:t[n].checkKey})},checkPhoneNum:function(){var e=this.data,o=e.checkKey,t=e.phoneCode,n=e.phoneNumber,i=void 0===n?"":n;return t&&o?!!new RegExp(o).test(t+i):11===i.length&&void 0},sendVerifyCode:function(){var e=this,o=this.data,t=o.phoneNumber,n=void 0===t?"":t,i=o.currentPage,r=o.config,a=o.regProtocolChecked,s=o.phoneCode,u=o.countryCode;this.checkPhoneNum()?!r.forceAgreeProtocol||a?((0,c.click)({logkey:l.phoneConfirm,gokey:y}),wx.showLoading({mask:!0}),P.sendVerifyCode({extParams:this.getExtParams({loginId:n,pageId:i})}).then((function(o){wx.hideLoading(),m=o.smsToken,e.setVerifyCodeIsSent({phoneNumber:n,smsToken:m,bizParams:P.bizParams,phoneCode:s,countryCode:u}),e.navigateTo({currentPage:d.VERIFY_CODE_PAGE,phoneNumber:n,phoneCode:s,countryCode:u})})).catch((function(o){wx.hideLoading(),e.fail(o,{type:"sendVerifyCode"})}))):this.setData({protocolDlgVisible:!0}):wx.showToast({title:"请输入正确的手机号",icon:"none"})},getSptoken:function(){var e=this,o=P.config,t=o.carrierSDK,n=o.carrierCfg;t&&n&&t.getCarrierToken(n).then((function(o){console.log("get carrier token success: ",o),o.spToken&&(e.setData({carrierToken:JSON.stringify(o)}),(0,c.record)({logkey:l.getToken,gokey:r(r({},y),{},{success:!0,type:o.type})}))})).catch((function(o){console.warn("get carrier token error: ",o),(0,c.record)({logkey:l.getToken,gokey:r(r({},y),{},{success:!1})}),e.fail(o,{type:"getCarrierToken"})}))},setVerifyCodeIsSent:function(e){var o=Date.now();u.storageWithExpire.set("lastVerifyTime",JSON.stringify(e),o+3e5)},getSentVerifyCodeInfo:function(){return u.storageWithExpire.get("lastVerifyTime")},clearVerifyCodeInfo:function(){u.storageWithExpire.remove("lastVerifyTime")},readClipboard:function(){var e=this;if(this.data.config.copyVerifyCode&&this.data.currentPage===d.VERIFY_CODE_PAGE){var t=wx.getSystemInfoSync();if(t){var n=t.system.split(" "),i=o(n,2),r=i[0],a=i[1];if("iOS"===r){var c=a.split(".");if(Number(null==c?void 0:c[0])>=16)return}}wx.getClipboardData({success:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=o.data,n=void 0===t?"":t,i=n.match(/^\d{4}$/);i&&i[0]&&wx.showModal({content:"识别到您复制了".concat(i[0],"，作为验证码自动填入？"),success:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=o.confirm;wx.setClipboardData({data:" "}),t&&(e.setData({verifyCode:i[0]}),e.smsLogin(i[0]))}})}})}},showToast:function(e){var o=this;this.data.toastVisible||(this.setData({toastVisible:!0,toastText:e}),setTimeout((function(){o.setData({toastVisible:!1})}),2e3))}},lifetimes:{ready:function(){var e=this;if(P="function"==typeof getApp&&getApp().login?getApp().login:this.data.login){P.setConfig({showToast:function(o){e.showToast(o)}});var o=getCurrentPages(),t=o[o.length-1],n=t.options.currentPage||d.BIND_LOGIN_PAGE;y=P.gokey,v[n].bind(this)(t.options);var i=r(r({},s.default),this.data.config),a=this.combinePhoneAndCountry(n);this.setData({currentPage:n,config:i,lang:r(r({},s.default.lang),this.data.config.lang||{}),countryAreaConfig:a});var c=this.getSentVerifyCodeInfo();if(c&&"page"===i.mode&&i.cacheVerifyCodeStatus)try{var u=JSON.parse(c),h=u.phoneNumber,g=u.smsToken,l=u.bizParams,f=u.phoneCode,p=u.countryCode;m=g,P.bizParams=l,n==d.BIND_LOGIN_PAGE?this.navigateTo({currentPage:d.PHONE_NUMBER_INPUT_PAGE,phoneNumber:h,isMaskPhoneNumber:"string"==typeof h&&h.indexOf("*")>-1,agreeProtocol:!0}):n===d.PHONE_NUMBER_INPUT_PAGE&&this.navigateTo({currentPage:d.VERIFY_CODE_PAGE,phoneNumber:h,phoneCode:f,countryCode:p})}catch(e){}}else console.error("未初始化登录SDK")}}}); 
 			}); 	require("login/miniapp-native/mini-app-login-component/login/index.js");
 		__wxRoute = 'login/Login/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'login/Login/index.js';	define("login/Login/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2");require("../../@babel/runtime/helpers/Arrayincludes");var t="/act/WebView/index?url=https%3A%2F%2Fh5.hminvitenew2.com%2Fterms%2Flegal-agreement%2Fterms%2Fsuit_bu1_alibaba_hema%2Fsuit_bu1_alibaba_hema202204011932_30622.html",o="/act/WebView/index?url=https%3A%2F%2Fh5.hminvitenew2.com%2Fterms%2Flegal-agreement%2Fterms%2Fsuit_bu1_alibaba_hema%2Fsuit_bu1_alibaba_hema202203311442_79843.html";Page({data:{config:{logo:"",forceAgreeProtocol:!0,success:function(e,t){var o,n,a=t.step;wx.navigateBack({delta:a});var l=getApp();"true"===l._fromH5&&(l.H5Login=!0),l.getUserInfo("login"),l.sendShareIdWhenLogin(),null===(o=l.recordCDT)||void 0===o||o.call(l,"1"),null===(n=l._lastAddCart)||void 0===n||n.call(l),l._once_login=!0,l.loginFinishStatus="yes",l.log.goldlogRecord("/true_1","EXP",{"spm-url":".true.1"})},fail:function(e,t){var o=getCurrentPages(),n=o[o.length-1].options,a=null==t?void 0:t.type;"qrwxpay"===n.from&&["changeBind","simLogin","decodePhone","smsLogin"].includes(a)&&wx.showModal({title:"登录失败",content:"请前往人工收银台完成付款",showCancel:!1,confirmText:"确定",complete:function(){}}),console.log("login fail",e,t);var l,i=getApp();"silentLogin"!==a&&(i.log.goldlogRecord("/false_1","EXP",{"spm-url":".false.1",resultCode:a,titleMsg:(null==e?void 0:e.titleMsg)||(null==e?void 0:e.errMsg)||"unknown"}),null!=i&&null!==(l=i.utils)&&void 0!==l&&l.rtApi&&i.utils.rtApi("login.fail",!1,i._loginStartTime||Date.now,a||"unknown","",t,e,"",!1))},lang:{loginProtocol:["若您手机号未注册淘宝，登录时将自动注册，且代表您同意",{text:"《盒马鲜生会员服务协议》",url:"".concat(t)},"和",{text:"《盒马鲜生隐私权政策》",url:"".concat(o)},"。"],regProtocol:["已阅读并同意",{text:"《盒马鲜生用户服务协议》",url:"".concat(t)},"和",{text:"《盒马鲜生隐私政策》",url:"".concat(o)},"，未注册盒马鲜生相关平台的手机号，登录时将自动注册"],loginBtnText:"手机号一键登录",regBtnText:"确认并登录",loginBtnIcon:"https://gw.alicdn.com/imgextra/i2/O1CN01XMkh181hc4YaCKLLy_!!6000000004297-2-tps-84-72.png",loginTipText:"盒马鲜生",useAnotherPhone:"其他手机号登录"},countryAreaConfig:{countryList:[{areaName:"中国大陆",checkKey:"^(86){0,1}1\\d{10}$",countryCode:"CN",phoneCode:"86"},{areaName:"中国香港",checkKey:"^(00){0,1}(852){1}0{0,1}[1,5,6,9](?:\\d{7}|\\d{8}|\\d{12})$",countryCode:"HK",phoneCode:"852"},{areaName:"中国澳门",checkKey:"^(00){0,1}(853){1}6\\d{7}$",countryCode:"MO",phoneCode:"853"},{areaName:"中国台湾地区",checkKey:"^(00){0,1}(886){1}0{0,1}[6,7,9](?:\\d{7}|\\d{8}|\\d{10})$",countryCode:"TW",phoneCode:"886"}],defaultCountryCode:"CN"}}},onLoad:function(t){var o=getApp();getApp()._fromH5=t.fromH5;var n=(null==o?void 0:o.constants).cdn;this.setData({config:e(e({},this.data.config),{},{logo:n.hesuanLogo$png})});var a=getApp().awsc;a.init({appName:"hema_nb_jk_2"}),a.awscListen({checkApiPath:function(e){return/passport\.shyhhema\.com|passport\.hminvitenew2\.com/.test(e)}}),o.log.setPageSPM(o.constants.spmA,o.constants.spmB.Login),o.log.goldlogPageEnter({}),o._loginStartTime=Date.now()}}); 
 			}); 	require("login/Login/index.js");
 		__wxRoute = 'login/H5Login/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'login/H5Login/index.js';	define("login/H5Login/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Page({}); 
 			}); 	require("login/H5Login/index.js");
 		__wxRoute = 'login/Baxia/webview/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'login/Baxia/webview/index.js';	define("login/Baxia/webview/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var a=getApp();wx.setStorageSync("baxiaWebview",!0),Page(a.baxiaMiniprogram.params); 
 			}); 	require("login/Baxia/webview/index.js");
 	