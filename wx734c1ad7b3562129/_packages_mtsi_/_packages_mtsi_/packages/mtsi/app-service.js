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
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
function gz$gwx1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_2)return __WXML_GLOBAL__.ops_cached.$gwx1_2
__WXML_GLOBAL__.ops_cached.$gwx1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onGlobaTouchend'])
Z([3,'onGlobaTouchstart'])
Z([3,'inference-wrap'])
Z([3,'yoda-inference'])
Z([a,[3,'display:'],[[7],[3,'isShow']]])
Z([[2,'==='],[[7],[3,'msgType']],[[2,'-'],[1,1]]])
Z([[2,'==='],[[7],[3,'msgType']],[1,1]])
Z([3,'icon-small'])
Z([3,'20'])
Z([3,'success'])
Z([[2,'==='],[[7],[3,'msgType']],[1,2]])
Z(z[7])
Z([3,'#ffc300'])
Z(z[8])
Z([3,'warn'])
Z([[2,'==='],[[7],[3,'msgType']],[1,0]])
Z(z[7])
Z(z[8])
Z([3,'cancel'])
Z([[2,'==='],[[7],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_2);return __WXML_GLOBAL__.ops_cached.$gwx1_2
}
function gz$gwx1_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_3)return __WXML_GLOBAL__.ops_cached.$gwx1_3
__WXML_GLOBAL__.ops_cached.$gwx1_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'pageData']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_3);return __WXML_GLOBAL__.ops_cached.$gwx1_3
}
function gz$gwx1_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_4)return __WXML_GLOBAL__.ops_cached.$gwx1_4
__WXML_GLOBAL__.ops_cached.$gwx1_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'isShow']]])
Z([3,'yodaCallEvent'])
Z([3,'image'])
Z([3,'imageRef'])
Z(z[1])
Z([3,'slider'])
Z([3,'sliderRef'])
Z(z[1])
Z([3,'inference'])
Z([3,'inferenceRef'])
Z([[7],[3,'showWebview']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_4);return __WXML_GLOBAL__.ops_cached.$gwx1_4
}
function gz$gwx1_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_5)return __WXML_GLOBAL__.ops_cached.$gwx1_5
__WXML_GLOBAL__.ops_cached.$gwx1_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popsbirthday'])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_5);return __WXML_GLOBAL__.ops_cached.$gwx1_5
}
function gz$gwx1_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_6)return __WXML_GLOBAL__.ops_cached.$gwx1_6
__WXML_GLOBAL__.ops_cached.$gwx1_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popsbuy'])
Z([3,'popsbuy yoda_page'])
Z([3,'lbsWrapper'])
Z([3,'true'])
Z(z[3])
Z([a,[3,'height:'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']],[1,'870rpx'],[1,'970rpx']],[3,';']])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_6);return __WXML_GLOBAL__.ops_cached.$gwx1_6
}
function gz$gwx1_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_7)return __WXML_GLOBAL__.ops_cached.$gwx1_7
__WXML_GLOBAL__.ops_cached.$gwx1_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popsgroup'])
Z([[7],[3,'show']])
Z([3,'groupWrapper'])
Z([3,'true'])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx1_7);return __WXML_GLOBAL__.ops_cached.$gwx1_7
}
function gz$gwx1_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_8)return __WXML_GLOBAL__.ops_cached.$gwx1_8
__WXML_GLOBAL__.ops_cached.$gwx1_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popslbs'])
Z([3,'popslbs yoda_page'])
Z([3,'lbsWrapper'])
Z([3,'true'])
Z(z[3])
Z([a,[3,'height:'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']],[1,'870rpx'],[1,'970rpx']],[3,';']])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_8);return __WXML_GLOBAL__.ops_cached.$gwx1_8
}
function gz$gwx1_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_9)return __WXML_GLOBAL__.ops_cached.$gwx1_9
__WXML_GLOBAL__.ops_cached.$gwx1_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popsnames'])
Z([3,'popsnames yoda_page'])
Z([a,[3,'background-color:'],[[7],[3,'bgColor']]])
Z([3,'namesInput'])
Z([[7],[3,'isNamesFirst']])
Z([[2,'!'],[[7],[3,'isNamesFirst']]])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_9);return __WXML_GLOBAL__.ops_cached.$gwx1_9
}
function gz$gwx1_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_10)return __WXML_GLOBAL__.ops_cached.$gwx1_10
__WXML_GLOBAL__.ops_cached.$gwx1_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popspassword'])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_10);return __WXML_GLOBAL__.ops_cached.$gwx1_10
}
function gz$gwx1_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_11)return __WXML_GLOBAL__.ops_cached.$gwx1_11
__WXML_GLOBAL__.ops_cached.$gwx1_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popssms'])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_11);return __WXML_GLOBAL__.ops_cached.$gwx1_11
}
function gz$gwx1_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_12)return __WXML_GLOBAL__.ops_cached.$gwx1_12
__WXML_GLOBAL__.ops_cached.$gwx1_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'popsvoice'])
Z([[2,'==='],[[6],[[7],[3,'data']],[3,'category']],[1,'GROUP']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_12);return __WXML_GLOBAL__.ops_cached.$gwx1_12
}
function gz$gwx1_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_13)return __WXML_GLOBAL__.ops_cached.$gwx1_13
__WXML_GLOBAL__.ops_cached.$gwx1_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_13);return __WXML_GLOBAL__.ops_cached.$gwx1_13
}
function gz$gwx1_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_14)return __WXML_GLOBAL__.ops_cached.$gwx1_14
__WXML_GLOBAL__.ops_cached.$gwx1_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([a,[3,'background-color: '],[[7],[3,'bgcolor']]])
Z([3,'yodaEvent'])
Z([3,'yoda'])
Z([3,'yodaRef'])
Z([[2,'==='],[[7],[3,'show']],[[2,'-'],[1,1]]])
Z([[10],[[7],[3,'groupInfo']]])
Z([3,'popsgroup'])
Z([[2,'==='],[[7],[3,'show']],[1,4]])
Z([[10],[[7],[3,'smsInfo']]])
Z([3,'popssms'])
Z([[2,'==='],[[7],[3,'show']],[1,18]])
Z([[10],[[7],[3,'passwordInfo']]])
Z([3,'popspassword'])
Z([[2,'==='],[[7],[3,'show']],[1,40]])
Z([[10],[[7],[3,'voiceInfo']]])
Z([3,'popsvoice'])
Z([[2,'==='],[[7],[3,'show']],[1,69]])
Z([[10],[[7],[3,'buyingInfo']]])
Z([3,'popsbuy'])
Z([[2,'==='],[[7],[3,'show']],[1,79]])
Z([[10],[[7],[3,'lbsInfo']]])
Z([3,'popslbs'])
Z([[2,'==='],[[7],[3,'show']],[1,89]])
Z([[10],[[7],[3,'birthdayInfo']]])
Z([3,'popsbirthday'])
Z([[2,'==='],[[7],[3,'show']],[1,100]])
Z([[10],[[7],[3,'namesInfo']]])
Z([3,'popsnames'])
Z([[2,'&&'],[[7],[3,'isOpenAccessibility']],[[7],[3,'isAlert']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_14);return __WXML_GLOBAL__.ops_cached.$gwx1_14
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/mtsi/component/image/image.wxml','./packages/mtsi/component/inference/inference.wxml','./packages/mtsi/component/slider/slider.wxml','./packages/mtsi/component/yoda/yoda.wxml','./packages/mtsi/pages/birthday/birthday.wxml','./packages/mtsi/pages/buying/buying.wxml','./packages/mtsi/pages/group/group.wxml','./packages/mtsi/pages/lbs/lbs.wxml','./packages/mtsi/pages/names/names.wxml','./packages/mtsi/pages/password/password.wxml','./packages/mtsi/pages/sms/sms.wxml','./packages/mtsi/pages/voice/voice.wxml','./packages/mtsi/pages/yoda/public.wxml','./packages/mtsi/pages/yoda/yoda.wxml','./../group/group.wxml','./../sms/sms.wxml','./../password/password.wxml','./../voice/voice.wxml','./../buying/buying.wxml','./../lbs/lbs.wxml','./../birthday/birthday.wxml','./../names/names.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx1_2()
var oD=_mz(z,'view',['bind:touchend',0,'bind:touchstart',1,'class',1,'id',2,'style',3],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
var oJ=_mz(z,'icon',['class',7,'size',1,'type',2],[],e,s,gg)
_(cF,oJ)
}
var hG=_v()
_(oD,hG)
if(_oz(z,10,e,s,gg)){hG.wxVkey=1
var lK=_mz(z,'icon',['class',11,'color',1,'size',2,'type',3],[],e,s,gg)
_(hG,lK)
}
var oH=_v()
_(oD,oH)
if(_oz(z,15,e,s,gg)){oH.wxVkey=1
var aL=_mz(z,'icon',['class',16,'size',1,'type',2],[],e,s,gg)
_(oH,aL)
}
var cI=_v()
_(oD,cI)
if(_oz(z,19,e,s,gg)){cI.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
_(r,oD)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx1_3()
var eN=_v()
_(r,eN)
if(_oz(z,0,e,s,gg)){eN.wxVkey=1
}
eN.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx1_4()
var oP=_n('view')
_rz(z,oP,'hidden',0,e,s,gg)
var oR=_mz(z,'yodaimage',['bind:imageevent',1,'id',1,'ref',2],[],e,s,gg)
_(oP,oR)
var fS=_mz(z,'yodaslider',['bind:sliderevent',4,'id',1,'ref',2],[],e,s,gg)
_(oP,fS)
var cT=_mz(z,'inference',['bind:inferenceevent',7,'id',1,'ref',2],[],e,s,gg)
_(oP,cT)
var xQ=_v()
_(oP,xQ)
if(_oz(z,10,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(r,oP)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["popsbirthday"]=function(e,s,r,gg){
var z=gz$gwx1_5()
var b=x[4]+':popsbirthday'
r.wxVkey=b
gg.f=$gdc(f_["./packages/mtsi/pages/birthday/birthday.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx1_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["popsbuy"]=function(e,s,r,gg){
var z=gz$gwx1_6()
var b=x[5]+':popsbuy'
r.wxVkey=b
gg.f=$gdc(f_["./packages/mtsi/pages/buying/buying.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_mz(z,'scroll-view',['class',2,'enableBackToTop',1,'scrollY',2,'style',3],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,6,e,s,gg)){xC.wxVkey=1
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
var m5=function(e,s,r,gg){
var z=gz$gwx1_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["popsgroup"]=function(e,s,r,gg){
var z=gz$gwx1_7()
var b=x[6]+':popsgroup'
r.wxVkey=b
gg.f=$gdc(f_["./packages/mtsi/pages/group/group.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'scroll-view',['class',2,'enableBackToTop',1,'scrollY',2],[],e,s,gg)
_(oB,xC)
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
var m6=function(e,s,r,gg){
var z=gz$gwx1_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
d_[x[7]]["popslbs"]=function(e,s,r,gg){
var z=gz$gwx1_8()
var b=x[7]+':popslbs'
r.wxVkey=b
gg.f=$gdc(f_["./packages/mtsi/pages/lbs/lbs.wxml"],"",1)
if(p_[b]){_wl(b,x[7]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var oD=_mz(z,'scroll-view',['class',2,'enableBackToTop',1,'scrollY',2,'style',3],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,6,e,s,gg)){xC.wxVkey=1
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
var m7=function(e,s,r,gg){
var z=gz$gwx1_8()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
d_[x[8]]["popsnames"]=function(e,s,r,gg){
var z=gz$gwx1_9()
var b=x[8]+':popsnames'
r.wxVkey=b
gg.f=$gdc(f_["./packages/mtsi/pages/names/names.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,6,e,s,gg)){xC.wxVkey=1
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
var m8=function(e,s,r,gg){
var z=gz$gwx1_9()
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
d_[x[9]]["popspassword"]=function(e,s,r,gg){
var z=gz$gwx1_10()
var b=x[9]+':popspassword'
r.wxVkey=b
gg.f=$gdc(f_["./packages/mtsi/pages/password/password.wxml"],"",1)
if(p_[b]){_wl(b,x[9]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m9=function(e,s,r,gg){
var z=gz$gwx1_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
d_[x[10]]["popssms"]=function(e,s,r,gg){
var z=gz$gwx1_11()
var b=x[10]+':popssms'
r.wxVkey=b
gg.f=$gdc(f_["./packages/mtsi/pages/sms/sms.wxml"],"",1)
if(p_[b]){_wl(b,x[10]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m10=function(e,s,r,gg){
var z=gz$gwx1_11()
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
d_[x[11]]["popsvoice"]=function(e,s,r,gg){
var z=gz$gwx1_12()
var b=x[11]+':popsvoice'
r.wxVkey=b
gg.f=$gdc(f_["./packages/mtsi/pages/voice/voice.wxml"],"",1)
if(p_[b]){_wl(b,x[11]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m11=function(e,s,r,gg){
var z=gz$gwx1_12()
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx1_13()
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx1_14()
var x5=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var tEB=_mz(z,'yoda-component',['bind:yodaevent',2,'id',1,'ref',2],[],e,s,gg)
_(x5,tEB)
var o6=_v()
_(x5,o6)
if(_oz(z,5,e,s,gg)){o6.wxVkey=1
var eFB=e_[x[13]].i
_ai(eFB,x[14],e_,x[13],1,157)
var bGB=_v()
_(o6,bGB)
var oHB=_oz(z,7,e,s,gg)
var xIB=_gd(x[13],oHB,e_,d_)
if(xIB){
var oJB=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[13],1,206)
eFB.pop()
}
var f7=_v()
_(x5,f7)
if(_oz(z,8,e,s,gg)){f7.wxVkey=1
var fKB=e_[x[13]].i
_ai(fKB,x[15],e_,x[13],1,282)
var cLB=_v()
_(f7,cLB)
var hMB=_oz(z,10,e,s,gg)
var oNB=_gd(x[13],hMB,e_,d_)
if(oNB){
var cOB=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
cLB.wxXCkey=3
oNB(cOB,cOB,cLB,gg)
gg.f=cur_globalf
}
else _w(hMB,x[13],1,327)
fKB.pop()
}
var c8=_v()
_(x5,c8)
if(_oz(z,11,e,s,gg)){c8.wxVkey=1
var oPB=e_[x[13]].i
_ai(oPB,x[16],e_,x[13],1,400)
var lQB=_v()
_(c8,lQB)
var aRB=_oz(z,13,e,s,gg)
var tSB=_gd(x[13],aRB,e_,d_)
if(tSB){
var eTB=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[13],1,455)
oPB.pop()
}
var h9=_v()
_(x5,h9)
if(_oz(z,14,e,s,gg)){h9.wxVkey=1
var bUB=e_[x[13]].i
_ai(bUB,x[17],e_,x[13],1,538)
var oVB=_v()
_(h9,oVB)
var xWB=_oz(z,16,e,s,gg)
var oXB=_gd(x[13],xWB,e_,d_)
if(oXB){
var fYB=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
oVB.wxXCkey=3
oXB(fYB,fYB,oVB,gg)
gg.f=cur_globalf
}
else _w(xWB,x[13],1,587)
bUB.pop()
}
var o0=_v()
_(x5,o0)
if(_oz(z,17,e,s,gg)){o0.wxVkey=1
var cZB=e_[x[13]].i
_ai(cZB,x[18],e_,x[13],1,664)
var h1B=_v()
_(o0,h1B)
var o2B=_oz(z,19,e,s,gg)
var c3B=_gd(x[13],o2B,e_,d_)
if(c3B){
var o4B=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[13],1,715)
cZB.pop()
}
var cAB=_v()
_(x5,cAB)
if(_oz(z,20,e,s,gg)){cAB.wxVkey=1
var l5B=e_[x[13]].i
_ai(l5B,x[19],e_,x[13],1,791)
var a6B=_v()
_(cAB,a6B)
var t7B=_oz(z,22,e,s,gg)
var e8B=_gd(x[13],t7B,e_,d_)
if(e8B){
var b9B=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
a6B.wxXCkey=3
e8B(b9B,b9B,a6B,gg)
gg.f=cur_globalf
}
else _w(t7B,x[13],1,836)
l5B.pop()
}
var oBB=_v()
_(x5,oBB)
if(_oz(z,23,e,s,gg)){oBB.wxVkey=1
var o0B=e_[x[13]].i
_ai(o0B,x[20],e_,x[13],1,909)
var xAC=_v()
_(oBB,xAC)
var oBC=_oz(z,25,e,s,gg)
var fCC=_gd(x[13],oBC,e_,d_)
if(fCC){
var cDC=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
xAC.wxXCkey=3
fCC(cDC,cDC,xAC,gg)
gg.f=cur_globalf
}
else _w(oBC,x[13],1,964)
o0B.pop()
}
var lCB=_v()
_(x5,lCB)
if(_oz(z,26,e,s,gg)){lCB.wxVkey=1
var hEC=e_[x[13]].i
_ai(hEC,x[21],e_,x[13],1,1048)
var oFC=_v()
_(lCB,oFC)
var cGC=_oz(z,28,e,s,gg)
var oHC=_gd(x[13],cGC,e_,d_)
if(oHC){
var lIC=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
oFC.wxXCkey=3
oHC(lIC,lIC,oFC,gg)
gg.f=cur_globalf
}
else _w(cGC,x[13],1,1097)
hEC.pop()
}
var aDB=_v()
_(x5,aDB)
if(_oz(z,29,e,s,gg)){aDB.wxVkey=1
}
o6.wxXCkey=1
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
aDB.wxXCkey=1
_(r,x5)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/mtsi/component/image/image.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/mtsi/component/image/image.wxml'] = [$gwx1, './packages/mtsi/component/image/image.wxml'];else __wxAppCode__['packages/mtsi/component/image/image.wxml'] = $gwx1( './packages/mtsi/component/image/image.wxml' );
		__wxAppCode__['packages/mtsi/component/inference/inference.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/mtsi/component/inference/inference.wxml'] = [$gwx1, './packages/mtsi/component/inference/inference.wxml'];else __wxAppCode__['packages/mtsi/component/inference/inference.wxml'] = $gwx1( './packages/mtsi/component/inference/inference.wxml' );
		__wxAppCode__['packages/mtsi/component/slider/slider.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/mtsi/component/slider/slider.wxml'] = [$gwx1, './packages/mtsi/component/slider/slider.wxml'];else __wxAppCode__['packages/mtsi/component/slider/slider.wxml'] = $gwx1( './packages/mtsi/component/slider/slider.wxml' );
		__wxAppCode__['packages/mtsi/component/yoda/yoda.json'] = {"component":true,"usingComponents":{"yodaimage":"./../image/image","yodaslider":"./../slider/slider","inference":"./../inference/inference"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/mtsi/component/yoda/yoda.wxml'] = [$gwx1, './packages/mtsi/component/yoda/yoda.wxml'];else __wxAppCode__['packages/mtsi/component/yoda/yoda.wxml'] = $gwx1( './packages/mtsi/component/yoda/yoda.wxml' );
		__wxAppCode__['packages/mtsi/pages/yoda/public.json'] = {"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/mtsi/pages/yoda/public.wxml'] = [$gwx1, './packages/mtsi/pages/yoda/public.wxml'];else __wxAppCode__['packages/mtsi/pages/yoda/public.wxml'] = $gwx1( './packages/mtsi/pages/yoda/public.wxml' );
		__wxAppCode__['packages/mtsi/pages/yoda/yoda.json'] = {"usingComponents":{"yoda-component":"./../../component/yoda/yoda"},"navigationBarBackgroundColor":"#eee","navigationBarTextStyle":"black","navigationBarTitleText":"验证中心","backgroundColor":"#fff","backgroundTextStyle":"dark","disableScroll":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/mtsi/pages/yoda/yoda.wxml'] = [$gwx1, './packages/mtsi/pages/yoda/yoda.wxml'];else __wxAppCode__['packages/mtsi/pages/yoda/yoda.wxml'] = $gwx1( './packages/mtsi/pages/yoda/yoda.wxml' );
	
	define("packages/mtsi/component/image/imageAPI.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,t=function(){function e(e,t){for(var a=0;a<t.length;a++){var n=t[a];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(e,n.key,n)}}return function(t,a,n){return a&&e(t.prototype,a),n&&e(t,n),t}}(),a=require("./../../utils/api.js"),n=(e=a)&&e.__esModule?e:{default:e},o=require("./../../utils/union.js"),i=new n.default,r=function(){function e(){(function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")})(this,e),this.yodaUrl=getApp().globalData.yodaUrl||"https://verify.meituan.com"}return t(e,[{key:"bindImgVerify",value:function(e,t){var a=this,n=e.value,r=e.data,c=r.action,s=r.request_code,u=r.type,l=r.listIndex,d=r.timestamp,p=e.opacity,f=e.fp,v=e.appletsfp,g=e.isPage,y=e.helpUrl;if(1===p){var h={captchacode:n};(l||0===l)&&(h.listIndex=l),f&&(h.fingerprint=f),v&&(h.appletsfp=v),wx.showLoading({title:"验证中...",content:"验证中...",mask:!0});var m=o.common.encrypt(o.fenvp.c(),s);m&&(h.d=m);var b=o.common.sign(u,s,d,h);i.verify({request_code:s,type:u,action:c,options:h,authencation:b,timestamp:d}).then((function(e){wx.hideLoading();var n=e.status,i=e.data,r=e.error;if(1===n){var c={status:1,requestCode:i&&i.origin_request_code?i.origin_request_code:s,responseCode:i&&i.response_code||"",nextVerifyMethodId:i&&i.nextVerifyMethodId||""};a.callback(c,t)}else{var u=r.code;if(121056===u&&(g||y)||121020===u){o.fenvp.e(),wx.showToast({title:"验证码错误",content:"验证码错误",mask:!0,icon:"none",complete:t.bingUpdateImg()});var l=g||y?"block":"none";t.setData({value:"",opacity:.5,isShowHelp:l})}else{var d={status:0,code:r.code,msg:r.message,requestCode:r.request_code};a.callback(d,t)}}})).catch((function(){wx.hideLoading(),a.callback({status:0,code:"00103",msg:"验证请求网络异常"},t)}))}}},{key:"callback",value:function(e,t){t.setData({value:"",opacity:.5,isShow:"none"}),t.triggerEvent?t.triggerEvent("imageevent",e,{bubbles:!0,composed:!0}):t.props.imageevent(e)}},{key:"changeImage",value:function(e){var t=e.data.data,a=this.yodaUrl+"/v2/captcha?request_code="+t.request_code+"&action="+t.action+"&captchaHash="+Number(new Date);e.setData({imgsrc:a})}},{key:"bindImgCodeInput",value:function(e,t){var a=t.data.opacity;a=e&&e.length>1?1:.5,t.setData({value:e,opacity:a})}},{key:"changeVerify",value:function(){i.changeVerify({})}}]),e}();exports.default=r; 
 			}); 
		define("packages/mtsi/component/inference/inferenceSDK.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t,e=require("./../../utils/union.js"),n=require("./../../utils/api.js"),i=(t=n)&&t.__esModule?t:{default:t},o=require("./../../utils/format.js"),s=new i.default,a=Date.now();exports.default=function t(){var n=this;(function(t,e){if(!(t instanceof e))throw new TypeError("Cannot call a class as a function")})(this,t),this.firstInit=function(){n.env.count=0,n.env.Timestamp.splice(0),n.env.Timestamp.push(Date.now()),n.initEventTime=0},this.initSDK=function(t,e,i){n.env.zone=t,n.env.client=e,n.env.vector.orientation=i,n.point1.splice(0),n.point2.splice(0),n.x=0,n.y=0,n.st=0,n.et=0},this.resetPoint=function(t){var e=n.point1.length-t;n.point1.splice(t,e)},this.computeTime=function(t,e,n){return t-(n-e)},this.canvasTouchstart=function(t){if(1===n.env.Timestamp.length){var e=Date.now();n.env.Timestamp.push(e),n.initEventTime=n.computeTime(t.timeStamp,n.env.Timestamp[0],e)}var i=t.touches[0],s=n.env.client[1],a=i.clientX-s[0],r=i.clientY-s[1];n.x=(0,o.formatNumber)(a),n.y=(0,o.formatNumber)(r),n.st=t.timeStamp-n.initEventTime},this.canvasTouchend=function(t,e,i){var s=t.timeStamp-n.initEventTime;n.point1.push([n.x,n.y,(0,o.formatNumber)(n.st,0),(0,o.formatNumber)(s,0),0]),n.point1.length===e&&i()},this.globaTouchstart=function(t){if(n.env.count+=1,1===n.env.Timestamp.length){var e=Date.now();n.env.Timestamp.push(e),n.initEventTime=n.computeTime(t.timeStamp,n.env.Timestamp[0],e)}var i=t.touches[0],s=n.env.client[1],a=i.clientX-s[0],r=i.clientY-s[1],m=t.timeStamp-n.initEventTime;n.point2.push([(0,o.formatNumber)(a),(0,o.formatNumber)(r),(0,o.formatNumber)(m,0)])},this.globaTouchend=function(t){var e=t.timeStamp-n.initEventTime;n.point2[n.point2.length-1].push((0,o.formatNumber)(e,0)),n.point2[n.point2.length-1].push(0)},this.trajectory=function(){return{point1:n.point1,point2:n.point2}},this.getbv=function(t){n.env.Timestamp[2]=Date.now();var i={env:n.env,trajectory:n.trajectory()};return e.common.encrypt(i,t)},this.info=function(t){var n=t.requestCode,i=t.type,o=t.action,a=t.fp,r=t.timestamp,m={},p=!!wx.mtShare;("undefined"!=typeof mmp||p)&&(m.fingerprint=a);var u=e.common.sign(i,n,r,m);return s.sendInfo({request_code:n,type:i,action:o,options:m,timestamp:r,authencation:u})},this.verify=function(t,n){var i=t.requestCode,o=t.type,a=t.action,r=t.bv,m=t.fp,p=t.appletsfp,u=t.listIndex,c=t.timestamp,f={bv:r},v=!!wx.mtShare;("undefined"!=typeof mmp||v)&&(f.fingerprint=m),p&&(f.appletsfp=p),(u||0===u)&&(f.listIndex=u),n&&(f.d=n);var h=e.common.sign(o,i,c,f);return s.verify({request_code:i,type:o,action:a,options:f,timestamp:c,authencation:h})},this.changeVerify=function(){s.changeVerify()},this.draw=function(t,n,i,o,s){return e.common.draw(t,n,i,o,s)},this.env={zone:[],client:[],Timestamp:[a],count:0,vector:{}},this.point1=[],this.point2=[],this.initEventTime=0,this.x=0,this.y=0,this.st=0,this.et=0}; 
 			}); 
		define("packages/mtsi/component/sdk/common.min.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("../../../../@babel/runtime/helpers/typeof");function t(r){return(t="function"===("undefined"==typeof Symbol?"undefined":S(Symbol))&&"symbol"===S(Symbol.iterator)?function(r){return void 0===r?"undefined":S(r)}:function(r){return r&&"function"===("undefined"==typeof Symbol?"undefined":S(Symbol))&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":void 0===r?"undefined":S(r)})(r)}function e(r,t){return function(r){if(Array.isArray(r))return r}(r)||function(r,t){var e=[],n=!0,o=!1,i=void 0;try{for(var a,h=r[Symbol.iterator]();!(n=(a=h.next()).done)&&(e.push(a.value),!t||e.length!==t);n=!0);}catch(r){o=!0,i=r}finally{try{n||null==h.return||h.return()}finally{if(o)throw i}}return e}(r,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance")}()}function n(r){return function(r){if(Array.isArray(r)){for(var t=0,e=new Array(r.length);t<r.length;t++)e[t]=r[t];return e}}(r)||function(r){if(Symbol.iterator in Object(r)||"[object Arguments]"===Object.prototype.toString.call(r))return Array.from(r)}(r)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance")}()}function o(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}function i(r,t){var e={exports:{}};return r(t=e,t.exports),t.exports}function a(r){return parseInt(r,10)===r}function h(r){if(!a(r.length))return!1;var t=void 0;for(t=0;t<r.length;t++)if(!a(r[t])||r[t]<0||r[t]>255)return!1;return!0}function u(r,t){if(r.buffer&&"Uint8Array"===r.name)return t&&(r=r.slice?r.slice():Array.prototype.slice.call(r)),r;if(Array.isArray(r)){if(!h(r))throw new Error("Array contains invalid value: "+r);return new Uint8Array(r)}if(a(r.length)&&h(r))return new Uint8Array(r);throw new Error("unsupported array-like object")}function s(r){return new Uint8Array(r)}function c(r,t,e,n,o){null==n&&null==o||(r=r.slice?r.slice(n,o):Array.prototype.slice.call(r,n,o)),t.set(r,e)}function f(r){for(var t=[],e=0;e<r.length;e+=4)t.push(r[e]<<24|r[e+1]<<16|r[e+2]<<8|r[e+3]);return t}function l(r,t,e,n,o,i){return p(function(r,t){return r<<t|r>>>32-t}(p(p(t,r),p(n,i)),o),e)}function d(r,t,e,n,o,i,a){return l(t&e|~t&n,r,t,o,i,a)}function g(r,t,e,n,o,i,a){return l(t&n|e&~n,r,t,o,i,a)}function v(r,t,e,n,o,i,a){return l(t^e^n,r,t,o,i,a)}function y(r,t,e,n,o,i,a){return l(e^(t|~n),r,t,o,i,a)}function p(r,t){var e=(65535&r)+(65535&t);return(r>>16)+(t>>16)+(e>>16)<<16|65535&e}function b(r){return function(r){for(var t="0123456789abcdef",e="",n=0;n<4*r.length;n++)e+=t.charAt(r[n>>2]>>n%4*8+4&15)+t.charAt(r[n>>2]>>n%4*8&15);return e}(function(r,t){r[t>>5]|=128<<t%32,r[14+(t+64>>>9<<4)]=t;for(var e=1732584193,n=-271733879,o=-1732584194,i=271733878,a=0;a<r.length;a+=16){var h=e,u=n,s=o,c=i;e=d(e,n,o,i,r[a+0],7,-680876936),i=d(i,e,n,o,r[a+1],12,-389564586),o=d(o,i,e,n,r[a+2],17,606105819),n=d(n,o,i,e,r[a+3],22,-1044525330),e=d(e,n,o,i,r[a+4],7,-176418897),i=d(i,e,n,o,r[a+5],12,1200080426),o=d(o,i,e,n,r[a+6],17,-1473231341),n=d(n,o,i,e,r[a+7],22,-45705983),e=d(e,n,o,i,r[a+8],7,1770035416),i=d(i,e,n,o,r[a+9],12,-1958414417),o=d(o,i,e,n,r[a+10],17,-42063),n=d(n,o,i,e,r[a+11],22,-1990404162),e=d(e,n,o,i,r[a+12],7,1804603682),i=d(i,e,n,o,r[a+13],12,-40341101),o=d(o,i,e,n,r[a+14],17,-1502002290),e=g(e,n=d(n,o,i,e,r[a+15],22,1236535329),o,i,r[a+1],5,-165796510),i=g(i,e,n,o,r[a+6],9,-1069501632),o=g(o,i,e,n,r[a+11],14,643717713),n=g(n,o,i,e,r[a+0],20,-373897302),e=g(e,n,o,i,r[a+5],5,-701558691),i=g(i,e,n,o,r[a+10],9,38016083),o=g(o,i,e,n,r[a+15],14,-660478335),n=g(n,o,i,e,r[a+4],20,-405537848),e=g(e,n,o,i,r[a+9],5,568446438),i=g(i,e,n,o,r[a+14],9,-1019803690),o=g(o,i,e,n,r[a+3],14,-187363961),n=g(n,o,i,e,r[a+8],20,1163531501),e=g(e,n,o,i,r[a+13],5,-1444681467),i=g(i,e,n,o,r[a+2],9,-51403784),o=g(o,i,e,n,r[a+7],14,1735328473),e=v(e,n=g(n,o,i,e,r[a+12],20,-1926607734),o,i,r[a+5],4,-378558),i=v(i,e,n,o,r[a+8],11,-2022574463),o=v(o,i,e,n,r[a+11],16,1839030562),n=v(n,o,i,e,r[a+14],23,-35309556),e=v(e,n,o,i,r[a+1],4,-1530992060),i=v(i,e,n,o,r[a+4],11,1272893353),o=v(o,i,e,n,r[a+7],16,-155497632),n=v(n,o,i,e,r[a+10],23,-1094730640),e=v(e,n,o,i,r[a+13],4,681279174),i=v(i,e,n,o,r[a+0],11,-358537222),o=v(o,i,e,n,r[a+3],16,-722521979),n=v(n,o,i,e,r[a+6],23,76029189),e=v(e,n,o,i,r[a+9],4,-640364487),i=v(i,e,n,o,r[a+12],11,-421815835),o=v(o,i,e,n,r[a+15],16,530742520),e=y(e,n=v(n,o,i,e,r[a+2],23,-995338651),o,i,r[a+0],6,-198630844),i=y(i,e,n,o,r[a+7],10,1126891415),o=y(o,i,e,n,r[a+14],15,-1416354905),n=y(n,o,i,e,r[a+5],21,-57434055),e=y(e,n,o,i,r[a+12],6,1700485571),i=y(i,e,n,o,r[a+3],10,-1894986606),o=y(o,i,e,n,r[a+10],15,-1051523),n=y(n,o,i,e,r[a+1],21,-2054922799),e=y(e,n,o,i,r[a+8],6,1873313359),i=y(i,e,n,o,r[a+15],10,-30611744),o=y(o,i,e,n,r[a+6],15,-1560198380),n=y(n,o,i,e,r[a+13],21,1309151649),e=y(e,n,o,i,r[a+4],6,-145523070),i=y(i,e,n,o,r[a+11],10,-1120210379),o=y(o,i,e,n,r[a+2],15,718787259),n=y(n,o,i,e,r[a+9],21,-343485551),e=p(e,h),n=p(n,u),o=p(o,s),i=p(i,c)}return Array(e,n,o,i)}(function(r){for(var t=Array(),e=(1<<Z)-1,n=0;n<r.length*Z;n+=Z)t[n>>5]|=(r.charCodeAt(n/Z)&e)<<n%32;return t}(r),r.length*Z))}function m(r,t){return r&&t?function(r){return r?r.substring(8,r.length-7):""}(function(r,t){return r?V(t,r):""}(r,function(r){return r?r+X.encrypt(r).replace(/=/g,".").replace(/W/g,"w"):""}(t))):""}function C(r){for(var t=new Uint8Array(r.length),e=0;e<r.length;e++)t[e]=r.charCodeAt(e);return t}function w(r){var t=C(r),e=D.padding.pkcs7.pad(t),o=function(){var r=Math.random().toString().substr(2);if(r.length<16)for(var t=16-r.length,e=0;e<t;e++)r+="M";return r.length>16&&(r=r.substring(0,16)),C(r)}(),i=function(r){var t=C("CDEATBETTER".concat(L));return new D.ModeOfOperationCBX(t,r)}(o).encrypt(e);return function(r){for(var t="",e=r.length,n=0;n<e;n++)t+=String.fromCharCode(r[n]);return X.encrypt(t)}([].concat(n(Array.from(o)),n(Array.from(i))))}function A(r,e){var n=r;return"object"===t(r)&&(n=JSON.stringify(r)),w(_.Kaito(n,e))}var S="function"==typeof Symbol&&"symbol"==r(Symbol.iterator)?function(t){return r(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":r(t)},x={value:!0};Object.defineProperty(exports,"__esModule",x);var k,_=o(i((function(r,t){function e(r,t){return null==r||0===r.length?r:(r=a(r),t=a(t),h(function(r,t){var e,n,o,i,a,h,u=r.length,s=u-1;for(n=r[s],o=0,h=0|Math.floor(6+52/u);h>0;--h){for(i=(o=o+2654435769&4294967295)>>>2&3,a=0;a<s;++a)e=r[a+1],n=r[a]=r[a]+((n>>>5^e<<2)+(e>>>3^n<<4)^(o^e)+(t[3&a^i]^n))&4294967295;e=r[0],n=r[s]=r[s]+((n>>>5^e<<2)+(e>>>3^n<<4)^(o^e)+(t[3&s^i]^n))&4294967295}return r}(u(r,!0),s(u(t,!1))),!1))}function n(r,t){return null==r||0===r.length?r:(t=a(t),function(r,t){return(null==t||t<0)&&(t=r.length),0===t?"":/^[\x00-\x7f]*$/.test(r)||!/^[\x00-\xff]*$/.test(r)?t===r.length?r:r.substr(0,t):t<65535?function(r,t){for(var e=new Array(t),n=0,o=0,i=r.length;n<t&&o<i;n++){var a=r.charCodeAt(o++);switch(a>>4){case 0:case 1:case 2:case 3:case 4:case 5:case 6:case 7:e[n]=a;break;case 12:case 13:if(!(o<i))throw new Error("Unfinished UTF-8 octet sequence");e[n]=(31&a)<<6|63&r.charCodeAt(o++);break;case 14:if(!(o+1<i))throw new Error("Unfinished UTF-8 octet sequence");e[n]=(15&a)<<12|(63&r.charCodeAt(o++))<<6|63&r.charCodeAt(o++);break;case 15:if(!(o+2<i))throw new Error("Unfinished UTF-8 octet sequence");var h=((7&a)<<18|(63&r.charCodeAt(o++))<<12|(63&r.charCodeAt(o++))<<6|63&r.charCodeAt(o++))-65536;if(!(0<=h&&h<=1048575))throw new Error("Character outside valid Unicode range: 0x"+h.toString(16));e[n++]=h>>10&1023|55296,e[n]=1023&h|56320;break;default:throw new Error("Bad UTF-8 encoding 0x"+a.toString(16))}}return n<t&&(e.length=n),String.fromCharCode.apply(String,e)}(r,t):function(r,t){for(var e=[],n=new Array(32768),o=0,i=0,a=r.length;o<t&&i<a;o++){var h=r.charCodeAt(i++);switch(h>>4){case 0:case 1:case 2:case 3:case 4:case 5:case 6:case 7:n[o]=h;break;case 12:case 13:if(!(i<a))throw new Error("Unfinished UTF-8 octet sequence");n[o]=(31&h)<<6|63&r.charCodeAt(i++);break;case 14:if(!(i+1<a))throw new Error("Unfinished UTF-8 octet sequence");n[o]=(15&h)<<12|(63&r.charCodeAt(i++))<<6|63&r.charCodeAt(i++);break;case 15:if(!(i+2<a))throw new Error("Unfinished UTF-8 octet sequence");var u=((7&h)<<18|(63&r.charCodeAt(i++))<<12|(63&r.charCodeAt(i++))<<6|63&r.charCodeAt(i++))-65536;if(!(0<=u&&u<=1048575))throw new Error("Character outside valid Unicode range: 0x"+u.toString(16));n[o++]=u>>10&1023|55296,n[o]=1023&u|56320;break;default:throw new Error("Bad UTF-8 encoding 0x"+h.toString(16))}if(o>=32766){var s=o+1;n.length=s,e[e.length]=String.fromCharCode.apply(String,n),t-=s,o=-1}}return o>0&&(n.length=o,e[e.length]=String.fromCharCode.apply(String,n)),e.join("")}(r,t)}(h(function(r,t){var e,n,a,h,u,s,c=r.length,l=c-1;for(e=r[0],s=Math.floor(6+52/c),a=o(s*f);0!==a;a=o(a-f)){for(h=a>>>2&3,u=l;u>0;--u)n=r[u-1],e=r[u]=o(r[u]-i(a,e,n,u,h,t));n=r[l],e=r[0]=o(r[0]-i(a,e,n,0,h,t))}return r}(u(r,!1),s(u(t,!1))),!0)))}function o(r){return 4294967295&r}function i(r,t,e,n,o,i){return(e>>>5^t<<2)+(t>>>3^e<<4)^(r^t)+(i[3&n^o]^e)}function a(r){if(/^[\x00-\x7f]*$/.test(r))return r;for(var t=[],e=r.length,n=0,o=0;n<e;++n,++o){var i=r.charCodeAt(n);if(i<128)t[o]=r.charAt(n);else if(i<2048)t[o]=String.fromCharCode(192|i>>6,128|63&i);else if(i<55296||i>57343)t[o]=String.fromCharCode(224|i>>12,128|i>>6&63,128|63&i);else if(n+1<e){var a=r.charCodeAt(n+1);if(i<56320&&56320<=a&&a<=57343){var h=65536+((1023&i)<<10|1023&a);t[o]=String.fromCharCode(240|h>>18&63,128|h>>12&63,128|h>>6&63,128|63&h),++n;continue}}}return t.join("")}function h(r,t){var e=r.length,n=e<<2;if(t){var o=r[e-1];if(o<(n-=4)-3||o>n)return null;n=o}for(var i=0;i<e;i++)r[i]=String.fromCharCode(255&r[i],r[i]>>>8&255,r[i]>>>16&255,r[i]>>>24&255);var a=r.join("");return t?a.substring(0,n):a}function u(r,t){var e,n=r.length,o=n>>2;0!=(3&n)&&++o,t?(e=new Array(o+1))[o]=n:e=new Array(o);for(var i=0;i<n;++i)e[i>>2]|=r.charCodeAt(i)<<((3&i)<<3);return e}function s(r){return r.length<4&&(r.length=4),r}var c={value:!0};Object.defineProperty(t,"__esModule",c);var f=2654435769,l=function(){var r=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,62,-1,-1,-1,63,52,53,54,55,56,57,58,59,60,61,-1,-1,-1,-1,-1,-1,-1,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,-1,-1,-1,-1,-1,-1,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,-1,-1,-1,-1,-1];return function(t){var e,n,o,i,a,h,u,s,c,f;if((u=t.length)%4!=0)return"";if(/[^ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789\+\/\=]/.test(t))return"";for(c=u,(s="="==t.charAt(u-2)?1:"="==t.charAt(u-1)?2:0)>0&&(c-=4),c=3*(c>>2)+s,f=new Array(c),a=h=0;a<u&&-1!=(e=r[t.charCodeAt(a++)])&&-1!=(n=r[t.charCodeAt(a++)])&&(f[h++]=String.fromCharCode(e<<2|(48&n)>>4),-1!=(o=r[t.charCodeAt(a++)]))&&(f[h++]=String.fromCharCode((15&n)<<4|(60&o)>>2),-1!=(i=r[t.charCodeAt(a++)]));)f[h++]=String.fromCharCode((3&o)<<6|i);return f.join("")}}(),d=function(){var r="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");return function(t){var e,n,o,i,a,h,u;for(n=o=0,i=t.length,h=(i-=a=i%3)/3<<2,a>0&&(h+=4),e=new Array(h);n<i;)u=t.charCodeAt(n++)<<16|t.charCodeAt(n++)<<8|t.charCodeAt(n++),e[o++]=r[u>>18]+r[u>>12&63]+r[u>>6&63]+r[63&u];return 1==a?(u=t.charCodeAt(n++),e[o++]=r[u>>2]+r[(3&u)<<4]+"=="):2==a&&(u=t.charCodeAt(n++)<<8|t.charCodeAt(n++),e[o++]=r[u>>10]+r[u>>4&63]+r[(15&u)<<2]+"="),e.join("")}}(),g={Kaito:function(r,t){return d(e(r,t))},Otiak:function(r,t){return n(l(r),t)}};t.default=g}))),E={toBytes:function(r){var t=[],e=0;for(r=encodeURI(r);e<r.length;){var n=r.charCodeAt(e++);37===n?(t.push(parseInt(r.substr(e,2),16)),e+=2):t.push(n)}return u(t)},fromBytes:function(r){for(var t=[],e=0;e<r.length;){var n=r[e];n<128?(t.push(String.fromCharCode(n)),e++):n>191&&n<224?(t.push(String.fromCharCode((31&n)<<6|63&r[e+1])),e+=2):(t.push(String.fromCharCode((15&n)<<12|(63&r[e+1])<<6|63&r[e+2])),e+=3)}return t.join("")}},K=(k="0123456789abcdef",{toBytes:function(r){for(var t=[],e=0;e<r.length;e+=2)t.push(parseInt(r.substr(e,2),16));return t},fromBytes:function(r){for(var t=[],e=0;e<r.length;e++){var n=r[e];t.push(k[(240&n)>>4]+k[15&n])}return t.join("")}}),O={16:10,24:12,32:14},U=[1,2,4,8,16,32,64,128,27,54,108,216,171,77,154,47,94,188,99,198,151,53,106,212,179,125,250,239,197,145],j=[99,124,119,123,242,107,111,197,48,1,103,43,254,215,171,118,202,130,201,125,250,89,71,240,173,212,162,175,156,164,114,192,183,253,147,38,54,63,247,204,52,165,229,241,113,216,49,21,4,199,35,195,24,150,5,154,7,18,128,226,235,39,178,117,9,131,44,26,27,110,90,160,82,59,214,179,41,227,47,132,83,209,0,237,32,252,177,91,106,203,190,57,74,76,88,207,208,239,170,251,67,77,51,133,69,249,2,127,80,60,159,168,81,163,64,143,146,157,56,245,188,182,218,33,16,255,243,210,205,12,19,236,95,151,68,23,196,167,126,61,100,93,25,115,96,129,79,220,34,42,144,136,70,238,184,20,222,94,11,219,224,50,58,10,73,6,36,92,194,211,172,98,145,149,228,121,231,200,55,109,141,213,78,169,108,86,244,234,101,122,174,8,186,120,37,46,28,166,180,198,232,221,116,31,75,189,139,138,112,62,181,102,72,3,246,14,97,53,87,185,134,193,29,158,225,248,152,17,105,217,142,148,155,30,135,233,206,85,40,223,140,161,137,13,191,230,66,104,65,153,45,15,176,84,187,22],T=[3328402341,4168907908,4000806809,4135287693,4294111757,3597364157,3731845041,2445657428,1613770832,33620227,3462883241,1445669757,3892248089,3050821474,1303096294,3967186586,2412431941,528646813,2311702848,4202528135,4026202645,2992200171,2387036105,4226871307,1101901292,3017069671,1604494077,1169141738,597466303,1403299063,3832705686,2613100635,1974974402,3791519004,1033081774,1277568618,1815492186,2118074177,4126668546,2211236943,1748251740,1369810420,3521504564,4193382664,3799085459,2883115123,1647391059,706024767,134480908,2512897874,1176707941,2646852446,806885416,932615841,168101135,798661301,235341577,605164086,461406363,3756188221,3454790438,1311188841,2142417613,3933566367,302582043,495158174,1479289972,874125870,907746093,3698224818,3025820398,1537253627,2756858614,1983593293,3084310113,2108928974,1378429307,3722699582,1580150641,327451799,2790478837,3117535592,0,3253595436,1075847264,3825007647,2041688520,3059440621,3563743934,2378943302,1740553945,1916352843,2487896798,2555137236,2958579944,2244988746,3151024235,3320835882,1336584933,3992714006,2252555205,2588757463,1714631509,293963156,2319795663,3925473552,67240454,4269768577,2689618160,2017213508,631218106,1269344483,2723238387,1571005438,2151694528,93294474,1066570413,563977660,1882732616,4059428100,1673313503,2008463041,2950355573,1109467491,537923632,3858759450,4260623118,3218264685,2177748300,403442708,638784309,3287084079,3193921505,899127202,2286175436,773265209,2479146071,1437050866,4236148354,2050833735,3362022572,3126681063,840505643,3866325909,3227541664,427917720,2655997905,2749160575,1143087718,1412049534,999329963,193497219,2353415882,3354324521,1807268051,672404540,2816401017,3160301282,369822493,2916866934,3688947771,1681011286,1949973070,336202270,2454276571,201721354,1210328172,3093060836,2680341085,3184776046,1135389935,3294782118,965841320,831886756,3554993207,4068047243,3588745010,2345191491,1849112409,3664604599,26054028,2983581028,2622377682,1235855840,3630984372,2891339514,4092916743,3488279077,3395642799,4101667470,1202630377,268961816,1874508501,4034427016,1243948399,1546530418,941366308,1470539505,1941222599,2546386513,3421038627,2715671932,3899946140,1042226977,2521517021,1639824860,227249030,260737669,3765465232,2084453954,1907733956,3429263018,2420656344,100860677,4160157185,470683154,3261161891,1781871967,2924959737,1773779408,394692241,2579611992,974986535,664706745,3655459128,3958962195,731420851,571543859,3530123707,2849626480,126783113,865375399,765172662,1008606754,361203602,3387549984,2278477385,2857719295,1344809080,2782912378,59542671,1503764984,160008576,437062935,1707065306,3622233649,2218934982,3496503480,2185314755,697932208,1512910199,504303377,2075177163,2824099068,1841019862,739644986],N=[2781242211,2230877308,2582542199,2381740923,234877682,3184946027,2984144751,1418839493,1348481072,50462977,2848876391,2102799147,434634494,1656084439,3863849899,2599188086,1167051466,2636087938,1082771913,2281340285,368048890,3954334041,3381544775,201060592,3963727277,1739838676,4250903202,3930435503,3206782108,4149453988,2531553906,1536934080,3262494647,484572669,2923271059,1783375398,1517041206,1098792767,49674231,1334037708,1550332980,4098991525,886171109,150598129,2481090929,1940642008,1398944049,1059722517,201851908,1385547719,1699095331,1587397571,674240536,2704774806,252314885,3039795866,151914247,908333586,2602270848,1038082786,651029483,1766729511,3447698098,2682942837,454166793,2652734339,1951935532,775166490,758520603,3000790638,4004797018,4217086112,4137964114,1299594043,1639438038,3464344499,2068982057,1054729187,1901997871,2534638724,4121318227,1757008337,0,750906861,1614815264,535035132,3363418545,3988151131,3201591914,1183697867,3647454910,1265776953,3734260298,3566750796,3903871064,1250283471,1807470800,717615087,3847203498,384695291,3313910595,3617213773,1432761139,2484176261,3481945413,283769337,100925954,2180939647,4037038160,1148730428,3123027871,3813386408,4087501137,4267549603,3229630528,2315620239,2906624658,3156319645,1215313976,82966005,3747855548,3245848246,1974459098,1665278241,807407632,451280895,251524083,1841287890,1283575245,337120268,891687699,801369324,3787349855,2721421207,3431482436,959321879,1469301956,4065699751,2197585534,1199193405,2898814052,3887750493,724703513,2514908019,2696962144,2551808385,3516813135,2141445340,1715741218,2119445034,2872807568,2198571144,3398190662,700968686,3547052216,1009259540,2041044702,3803995742,487983883,1991105499,1004265696,1449407026,1316239930,504629770,3683797321,168560134,1816667172,3837287516,1570751170,1857934291,4014189740,2797888098,2822345105,2754712981,936633572,2347923833,852879335,1133234376,1500395319,3084545389,2348912013,1689376213,3533459022,3762923945,3034082412,4205598294,133428468,634383082,2949277029,2398386810,3913789102,403703816,3580869306,2297460856,1867130149,1918643758,607656988,4049053350,3346248884,1368901318,600565992,2090982877,2632479860,557719327,3717614411,3697393085,2249034635,2232388234,2430627952,1115438654,3295786421,2865522278,3633334344,84280067,33027830,303828494,2747425121,1600795957,4188952407,3496589753,2434238086,1486471617,658119965,3106381470,953803233,334231800,3005978776,857870609,3151128937,1890179545,2298973838,2805175444,3056442267,574365214,2450884487,550103529,1233637070,4289353045,2018519080,2057691103,2399374476,4166623649,2148108681,387583245,3664101311,836232934,3330556482,3100665960,3280093505,2955516313,2002398509,287182607,3413881008,4238890068,3597515707,975967766],I=[1671808611,2089089148,2006576759,2072901243,4061003762,1807603307,1873927791,3310653893,810573872,16974337,1739181671,729634347,4263110654,3613570519,2883997099,1989864566,3393556426,2191335298,3376449993,2106063485,4195741690,1508618841,1204391495,4027317232,2917941677,3563566036,2734514082,2951366063,2629772188,2767672228,1922491506,3227229120,3082974647,4246528509,2477669779,644500518,911895606,1061256767,4144166391,3427763148,878471220,2784252325,3845444069,4043897329,1905517169,3631459288,827548209,356461077,67897348,3344078279,593839651,3277757891,405286936,2527147926,84871685,2595565466,118033927,305538066,2157648768,3795705826,3945188843,661212711,2999812018,1973414517,152769033,2208177539,745822252,439235610,455947803,1857215598,1525593178,2700827552,1391895634,994932283,3596728278,3016654259,695947817,3812548067,795958831,2224493444,1408607827,3513301457,0,3979133421,543178784,4229948412,2982705585,1542305371,1790891114,3410398667,3201918910,961245753,1256100938,1289001036,1491644504,3477767631,3496721360,4012557807,2867154858,4212583931,1137018435,1305975373,861234739,2241073541,1171229253,4178635257,33948674,2139225727,1357946960,1011120188,2679776671,2833468328,1374921297,2751356323,1086357568,2408187279,2460827538,2646352285,944271416,4110742005,3168756668,3066132406,3665145818,560153121,271589392,4279952895,4077846003,3530407890,3444343245,202643468,322250259,3962553324,1608629855,2543990167,1154254916,389623319,3294073796,2817676711,2122513534,1028094525,1689045092,1575467613,422261273,1939203699,1621147744,2174228865,1339137615,3699352540,577127458,712922154,2427141008,2290289544,1187679302,3995715566,3100863416,339486740,3732514782,1591917662,186455563,3681988059,3762019296,844522546,978220090,169743370,1239126601,101321734,611076132,1558493276,3260915650,3547250131,2901361580,1655096418,2443721105,2510565781,3828863972,2039214713,3878868455,3359869896,928607799,1840765549,2374762893,3580146133,1322425422,2850048425,1823791212,1459268694,4094161908,3928346602,1706019429,2056189050,2934523822,135794696,3134549946,2022240376,628050469,779246638,472135708,2800834470,3032970164,3327236038,3894660072,3715932637,1956440180,522272287,1272813131,3185336765,2340818315,2323976074,1888542832,1044544574,3049550261,1722469478,1222152264,50660867,4127324150,236067854,1638122081,895445557,1475980887,3117443513,2257655686,3243809217,489110045,2662934430,3778599393,4162055160,2561878936,288563729,1773916777,3648039385,2391345038,2493985684,2612407707,505560094,2274497927,3911240169,3460925390,1442818645,678973480,3749357023,2358182796,2717407649,2306869641,219617805,3218761151,3862026214,1120306242,1756942440,1103331905,2578459033,762796589,252780047,2966125488,1425844308,3151392187,372911126],M=[1667474886,2088535288,2004326894,2071694838,4075949567,1802223062,1869591006,3318043793,808472672,16843522,1734846926,724270422,4278065639,3621216949,2880169549,1987484396,3402253711,2189597983,3385409673,2105378810,4210693615,1499065266,1195886990,4042263547,2913856577,3570689971,2728590687,2947541573,2627518243,2762274643,1920112356,3233831835,3082273397,4261223649,2475929149,640051788,909531756,1061110142,4160160501,3435941763,875846760,2779116625,3857003729,4059105529,1903268834,3638064043,825316194,353713962,67374088,3351728789,589522246,3284360861,404236336,2526454071,84217610,2593830191,117901582,303183396,2155911963,3806477791,3958056653,656894286,2998062463,1970642922,151591698,2206440989,741110872,437923380,454765878,1852748508,1515908788,2694904667,1381168804,993742198,3604373943,3014905469,690584402,3823320797,791638366,2223281939,1398011302,3520161977,0,3991743681,538992704,4244381667,2981218425,1532751286,1785380564,3419096717,3200178535,960056178,1246420628,1280103576,1482221744,3486468741,3503319995,4025428677,2863326543,4227536621,1128514950,1296947098,859002214,2240123921,1162203018,4193849577,33687044,2139062782,1347481760,1010582648,2678045221,2829640523,1364325282,2745433693,1077985408,2408548869,2459086143,2644360225,943212656,4126475505,3166494563,3065430391,3671750063,555836226,269496352,4294908645,4092792573,3537006015,3452783745,202118168,320025894,3974901699,1600119230,2543297077,1145359496,387397934,3301201811,2812801621,2122220284,1027426170,1684319432,1566435258,421079858,1936954854,1616945344,2172753945,1330631070,3705438115,572679748,707427924,2425400123,2290647819,1179044492,4008585671,3099120491,336870440,3739122087,1583276732,185277718,3688593069,3772791771,842159716,976899700,168435220,1229577106,101059084,606366792,1549591736,3267517855,3553849021,2897014595,1650632388,2442242105,2509612081,3840161747,2038008818,3890688725,3368567691,926374254,1835907034,2374863873,3587531953,1313788572,2846482505,1819063512,1448540844,4109633523,3941213647,1701162954,2054852340,2930698567,134748176,3132806511,2021165296,623210314,774795868,471606328,2795958615,3031746419,3334885783,3907527627,3722280097,1953799400,522133822,1263263126,3183336545,2341176845,2324333839,1886425312,1044267644,3048588401,1718004428,1212733584,50529542,4143317495,235803164,1633788866,892690282,1465383342,3115962473,2256965911,3250673817,488449850,2661202215,3789633753,4177007595,2560144171,286339874,1768537042,3654906025,2391705863,2492770099,2610673197,505291324,2273808917,3924369609,3469625735,1431699370,673740880,3755965093,2358021891,2711746649,2307489801,218961690,3217021541,3873845719,1111672452,1751693520,1094828930,2576986153,757954394,252645662,2964376443,1414855848,3149649517,370555436],B=[0,235474187,470948374,303765277,941896748,908933415,607530554,708780849,1883793496,2118214995,1817866830,1649639237,1215061108,1181045119,1417561698,1517767529,3767586992,4003061179,4236429990,4069246893,3635733660,3602770327,3299278474,3400528769,2430122216,2664543715,2362090238,2193862645,2835123396,2801107407,3035535058,3135740889,3678124923,3576870512,3341394285,3374361702,3810496343,3977675356,4279080257,4043610186,2876494627,2776292904,3076639029,3110650942,2472011535,2640243204,2403728665,2169303058,1001089995,899835584,666464733,699432150,59727847,226906860,530400753,294930682,1273168787,1172967064,1475418501,1509430414,1942435775,2110667444,1876241833,1641816226,2910219766,2743034109,2976151520,3211623147,2505202138,2606453969,2302690252,2269728455,3711829422,3543599269,3240894392,3475313331,3843699074,3943906441,4178062228,4144047775,1306967366,1139781709,1374988112,1610459739,1975683434,2076935265,1775276924,1742315127,1034867998,866637845,566021896,800440835,92987698,193195065,429456164,395441711,1984812685,2017778566,1784663195,1683407248,1315562145,1080094634,1383856311,1551037884,101039829,135050206,437757123,337553864,1042385657,807962610,573804783,742039012,2531067453,2564033334,2328828971,2227573024,2935566865,2700099354,3001755655,3168937228,3868552805,3902563182,4203181171,4102977912,3736164937,3501741890,3265478751,3433712980,1106041591,1340463100,1576976609,1408749034,2043211483,2009195472,1708848333,1809054150,832877231,1068351396,766945465,599762354,159417987,126454664,361929877,463180190,2709260871,2943682380,3178106961,3009879386,2572697195,2538681184,2236228733,2336434550,3509871135,3745345300,3441850377,3274667266,3910161971,3877198648,4110568485,4211818798,2597806476,2497604743,2261089178,2295101073,2733856160,2902087851,3202437046,2968011453,3936291284,3835036895,4136440770,4169408201,3535486456,3702665459,3467192302,3231722213,2051518780,1951317047,1716890410,1750902305,1113818384,1282050075,1584504582,1350078989,168810852,67556463,371049330,404016761,841739592,1008918595,775550814,540080725,3969562369,3801332234,4035489047,4269907996,3569255213,3669462566,3366754619,3332740144,2631065433,2463879762,2160117071,2395588676,2767645557,2868897406,3102011747,3069049960,202008497,33778362,270040487,504459436,875451293,975658646,675039627,641025152,2084704233,1917518562,1615861247,1851332852,1147550661,1248802510,1484005843,1451044056,933301370,967311729,733156972,632953703,260388950,25965917,328671808,496906059,1206477858,1239443753,1543208500,1441952575,2144161806,1908694277,1675577880,1842759443,3610369226,3644379585,3408119516,3307916247,4011190502,3776767469,4077384432,4245618683,2809771154,2842737049,3144396420,3043140495,2673705150,2438237621,2203032232,2370213795],F=[0,185469197,370938394,487725847,741876788,657861945,975451694,824852259,1483753576,1400783205,1315723890,1164071807,1950903388,2135319889,1649704518,1767536459,2967507152,3152976349,2801566410,2918353863,2631447780,2547432937,2328143614,2177544179,3901806776,3818836405,4270639778,4118987695,3299409036,3483825537,3535072918,3652904859,2077965243,1893020342,1841768865,1724457132,1474502543,1559041666,1107234197,1257309336,598438867,681933534,901210569,1052338372,261314535,77422314,428819965,310463728,3409685355,3224740454,3710368113,3593056380,3875770207,3960309330,4045380933,4195456072,2471224067,2554718734,2237133081,2388260884,3212035895,3028143674,2842678573,2724322336,4138563181,4255350624,3769721975,3955191162,3667219033,3516619604,3431546947,3347532110,2933734917,2782082824,3099667487,3016697106,2196052529,2313884476,2499348523,2683765030,1179510461,1296297904,1347548327,1533017514,1786102409,1635502980,2087309459,2003294622,507358933,355706840,136428751,53458370,839224033,957055980,605657339,790073846,2373340630,2256028891,2607439820,2422494913,2706270690,2856345839,3075636216,3160175349,3573941694,3725069491,3273267108,3356761769,4181598602,4063242375,4011996048,3828103837,1033297158,915985419,730517276,545572369,296679730,446754879,129166120,213705253,1709610350,1860738147,1945798516,2029293177,1239331162,1120974935,1606591296,1422699085,4148292826,4233094615,3781033664,3931371469,3682191598,3497509347,3446004468,3328955385,2939266226,2755636671,3106780840,2988687269,2198438022,2282195339,2501218972,2652609425,1201765386,1286567175,1371368976,1521706781,1805211710,1620529459,2105887268,1988838185,533804130,350174575,164439672,46346101,870912086,954669403,636813900,788204353,2358957921,2274680428,2592523643,2441661558,2695033685,2880240216,3065962831,3182487618,3572145929,3756299780,3270937875,3388507166,4174560061,4091327024,4006521127,3854606378,1014646705,930369212,711349675,560487590,272786309,457992840,106852767,223377554,1678381017,1862534868,1914052035,2031621326,1211247597,1128014560,1580087799,1428173050,32283319,182621114,401639597,486441376,768917123,651868046,1003007129,818324884,1503449823,1385356242,1333838021,1150208456,1973745387,2125135846,1673061617,1756818940,2970356327,3120694122,2802849917,2887651696,2637442643,2520393566,2334669897,2149987652,3917234703,3799141122,4284502037,4100872472,3309594171,3460984630,3545789473,3629546796,2050466060,1899603969,1814803222,1730525723,1443857720,1560382517,1075025698,1260232239,575138148,692707433,878443390,1062597235,243256656,91341917,409198410,325965383,3403100636,3252238545,3704300486,3620022987,3874428392,3990953189,4042459122,4227665663,2460449204,2578018489,2226875310,2411029155,3198115200,3046200461,2827177882,2743944855],q=[0,218828297,437656594,387781147,875313188,958871085,775562294,590424639,1750626376,1699970625,1917742170,2135253587,1551124588,1367295589,1180849278,1265195639,3501252752,3720081049,3399941250,3350065803,3835484340,3919042237,4270507174,4085369519,3102249176,3051593425,2734591178,2952102595,2361698556,2177869557,2530391278,2614737639,3145456443,3060847922,2708326185,2892417312,2404901663,2187128086,2504130317,2555048196,3542330227,3727205754,3375740769,3292445032,3876557655,3926170974,4246310725,4027744588,1808481195,1723872674,1910319033,2094410160,1608975247,1391201670,1173430173,1224348052,59984867,244860394,428169201,344873464,935293895,984907214,766078933,547512796,1844882806,1627235199,2011214180,2062270317,1507497298,1423022939,1137477952,1321699145,95345982,145085239,532201772,313773861,830661914,1015671571,731183368,648017665,3175501286,2957853679,2807058932,2858115069,2305455554,2220981195,2474404304,2658625497,3575528878,3625268135,3473416636,3254988725,3778151818,3963161475,4213447064,4130281361,3599595085,3683022916,3432737375,3247465558,3802222185,4020912224,4172763771,4122762354,3201631749,3017672716,2764249623,2848461854,2331590177,2280796200,2431590963,2648976442,104699613,188127444,472615631,287343814,840019705,1058709744,671593195,621591778,1852171925,1668212892,1953757831,2037970062,1514790577,1463996600,1080017571,1297403050,3673637356,3623636965,3235995134,3454686199,4007360968,3822090177,4107101658,4190530515,2997825956,3215212461,2830708150,2779915199,2256734592,2340947849,2627016082,2443058075,172466556,122466165,273792366,492483431,1047239e3,861968209,612205898,695634755,1646252340,1863638845,2013908262,1963115311,1446242576,1530455833,1277555970,1093597963,1636604631,1820824798,2073724613,1989249228,1436590835,1487645946,1337376481,1119727848,164948639,81781910,331544205,516552836,1039717051,821288114,669961897,719700128,2973530695,3157750862,2871682645,2787207260,2232435299,2283490410,2667994737,2450346104,3647212047,3564045318,3279033885,3464042516,3980931627,3762502690,4150144569,4199882800,3070356634,3121275539,2904027272,2686254721,2200818878,2384911031,2570832044,2486224549,3747192018,3528626907,3310321856,3359936201,3950355702,3867060991,4049844452,4234721005,1739656202,1790575107,2108100632,1890328081,1402811438,1586903591,1233856572,1149249077,266959938,48394827,369057872,418672217,1002783846,919489135,567498868,752375421,209336225,24197544,376187827,459744698,945164165,895287692,574624663,793451934,1679968233,1764313568,2117360635,1933530610,1343127501,1560637892,1243112415,1192455638,3704280881,3519142200,3336358691,3419915562,3907448597,3857572124,4075877127,4294704398,3029510009,3113855344,2927934315,2744104290,2159976285,2377486676,2594734927,2544078150],z=[0,151849742,303699484,454499602,607398968,758720310,908999204,1059270954,1214797936,1097159550,1517440620,1400849762,1817998408,1699839814,2118541908,2001430874,2429595872,2581445614,2194319100,2345119218,3034881240,3186202582,2801699524,2951971274,3635996816,3518358430,3399679628,3283088770,4237083816,4118925222,4002861748,3885750714,1002142683,850817237,698445255,548169417,529487843,377642221,227885567,77089521,1943217067,2061379749,1640576439,1757691577,1474760595,1592394909,1174215055,1290801793,2875968315,2724642869,3111247143,2960971305,2405426947,2253581325,2638606623,2487810577,3808662347,3926825029,4044981591,4162096729,3342319475,3459953789,3576539503,3693126241,1986918061,2137062819,1685577905,1836772287,1381620373,1532285339,1078185097,1229899655,1040559837,923313619,740276417,621982671,439452389,322734571,137073913,19308535,3871163981,4021308739,4104605777,4255800159,3263785589,3414450555,3499326569,3651041127,2933202493,2815956275,3167684641,3049390895,2330014213,2213296395,2566595609,2448830231,1305906550,1155237496,1607244650,1455525988,1776460110,1626319424,2079897426,1928707164,96392454,213114376,396673818,514443284,562755902,679998e3,865136418,983426092,3708173718,3557504664,3474729866,3323011204,4180808110,4030667424,3945269170,3794078908,2507040230,2623762152,2272556026,2390325492,2975484382,3092726480,2738905026,2857194700,3973773121,3856137295,4274053469,4157467219,3371096953,3252932727,3673476453,3556361835,2763173681,2915017791,3064510765,3215307299,2156299017,2307622919,2459735317,2610011675,2081048481,1963412655,1846563261,1729977011,1480485785,1362321559,1243905413,1126790795,878845905,1030690015,645401037,796197571,274084841,425408743,38544885,188821243,3613494426,3731654548,3313212038,3430322568,4082475170,4200115116,3780097726,3896688048,2668221674,2516901860,2366882550,2216610296,3141400786,2989552604,2837966542,2687165888,1202797690,1320957812,1437280870,1554391400,1669664834,1787304780,1906247262,2022837584,265905162,114585348,499347990,349075736,736970802,585122620,972512814,821712160,2595684844,2478443234,2293045232,2174754046,3196267988,3079546586,2895723464,2777952454,3537852828,3687994002,3234156416,3385345166,4142626212,4293295786,3841024952,3992742070,174567692,57326082,410887952,292596766,777231668,660510266,1011452712,893681702,1108339068,1258480242,1343618912,1494807662,1715193156,1865862730,1948373848,2100090966,2701949495,2818666809,3004591147,3122358053,2235061775,2352307457,2535604243,2653899549,3915653703,3764988233,4219352155,4067639125,3444575871,3294430577,3746175075,3594982253,836553431,953270745,600235211,718002117,367585007,484830689,133361907,251657213,2041877159,1891211689,1806599355,1654886325,1568718495,1418573201,1335535747,1184342925],P=function r(t){if(!(this instanceof r))throw Error("HDB must be instanitated with `new`");Object.defineProperty(this,"key",{value:u(t,!0)}),this._prepare()};P.prototype._prepare=function(){var r=O[this.key.length];if(null==r)throw new Error("invalid key size (must be 16, 24 or 32 bytes)");this._Ke=[],this._Kd=[];for(var t=0;t<=r;t++)this._Ke.push([0,0,0,0]),this._Kd.push([0,0,0,0]);for(var e=4*(r+1),n=this.key.length/4,o=f(this.key),i=void 0,a=0;a<n;a++)i=a>>2,this._Ke[i][a%4]=o[a],this._Kd[r-i][a%4]=o[a];for(var h=0,u=n,s=void 0;u<e;){if(s=o[n-1],o[0]^=j[s>>16&255]<<24^j[s>>8&255]<<16^j[255&s]<<8^j[s>>24&255]^U[h]<<24,h+=1,8!==n)for(var c=1;c<n;c++)o[c]^=o[c-1];else{for(var l=1;l<n/2;l++)o[l]^=o[l-1];s=o[n/2-1],o[n/2]^=j[255&s]^j[s>>8&255]<<8^j[s>>16&255]<<16^j[s>>24&255]<<24;for(var d=n/2+1;d<n;d++)o[d]^=o[d-1]}for(var g=0,v=void 0,y=void 0;g<n&&u<e;)v=u>>2,y=u%4,this._Ke[v][y]=o[g],this._Kd[r-v][y]=o[g++],u++}for(var p=1;p<r;p++)for(var b=0;b<4;b++)s=this._Kd[p][b],this._Kd[p][b]=B[s>>24&255]^F[s>>16&255]^q[s>>8&255]^z[255&s]},P.prototype.encrypt=function(r){if(16!==r.length)throw new Error("invalid plaintext size (must be 16 bytes)");for(var t=this._Ke.length-1,e=[0,0,0,0],n=f(r),o=0;o<4;o++)n[o]^=this._Ke[0][o];for(var i=1;i<t;i++){for(var a=0;a<4;a++)e[a]=T[n[a]>>24&255]^N[n[(a+1)%4]>>16&255]^I[n[(a+2)%4]>>8&255]^M[255&n[(a+3)%4]]^this._Ke[i][a];n=e.slice()}for(var h=s(16),u=void 0,c=0;c<4;c++)u=this._Ke[t][c],h[4*c]=255&(j[n[c]>>24&255]^u>>24),h[4*c+1]=255&(j[n[(c+1)%4]>>16&255]^u>>16),h[4*c+2]=255&(j[n[(c+2)%4]>>8&255]^u>>8),h[4*c+3]=255&(j[255&n[(c+3)%4]]^u);return h};var J=function r(t,e){if(!(this instanceof r))throw Error("HDB must be instanitated with `new`");if(this.description="Cipher Block X",this.name="cbx",e){if(16!==e.length)throw new Error("invalid initialation vector size (must be 16 bytes)")}else e=s(16);this._lastCipherblock=u(e,!0),this._hdb=new P(t)};J.prototype.encrypt=function(r){var t=u(r);if(t.length%16!=0)throw new Error("invalid plaintext size (must be multiple of 16 bytes)");for(var e=s(t.length),n=s(16),o=0;o<t.length;o+=16){c(t,n,0,o,o+16);for(var i=0;i<16;i++)n[i]^=this._lastCipherblock[i];this._lastCipherblock=this._hdb.encrypt(n),c(this._lastCipherblock,e,o)}return e};var D={cryptoJS:{ModeOfOperationCBX:J,utils:{hex:K,utf8:E},padding:{pkcs7:{pad:function(r){var t=16-(r=u(r,!0)).length%16,e=s(r.length+t);c(r,e);for(var n=r.length;n<e.length;n++)e[n]=t;return e},strip:function(r){if((r=u(r,!0)).length<16)throw new Error("PKCS#7 invalid length");var t=r[r.length-1];if(t>16)throw new Error("PKCS#7 padding byte out of range");for(var e=r.length-t,n=0;n<t;n++)if(r[e+n]!==t)throw new Error("PKCS#7 invalid padding byte");var o=s(e);return c(r,o,0,0,e),o}}}}}.cryptoJS,R="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",W=/^(?:[A-Za-z\d+\/]{4})*?(?:[A-Za-z\d+\/]{2}(?:==)?|[A-Za-z\d+\/]{3}=?)?$/,X={encrypt:function(r){for(var t,e,n,o,i=String(r),a="",h=0,u=i.length%3;h<i.length;){if((e=i.charCodeAt(h++))>255||(n=i.charCodeAt(h++))>255||(o=i.charCodeAt(h++))>255)throw new TypeError("Failed to execute 'encrypt' on 'Window': The string to be encoded contains characters outside of the Latin1 range.");t=e<<16|n<<8|o,a+=R.charAt(t>>18&63)+R.charAt(t>>12&63)+R.charAt(t>>6&63)+R.charAt(63&t)}return u?a.slice(0,u-3)+"===".substring(u):a},decrypt:function(r){var t=String(r).replace(/[\t\n\f\r ]+/g,"");if(!W.test(t))throw new TypeError("Failed to execute 'decrypt' on 'Window': The string to be decoded is not correctly encoded.");t+="==".slice(2-(3&t.length));for(var e,n,o,i="",a=0;a<t.length;)e=R.indexOf(t.charAt(a++))<<18|R.indexOf(t.charAt(a++))<<12|(n=R.indexOf(t.charAt(a++)))<<6|(o=R.indexOf(t.charAt(a++))),i+=64===n?String.fromCharCode(e>>16&255):64===o?String.fromCharCode(e>>16&255,e>>8&255):String.fromCharCode(e>>16&255,e>>8&255,255&e);return i}},Z=8,H=i((function(r,t){var e={value:!0};Object.defineProperty(t,"__esModule",e),t.encode=function(r,t){var e=new n(r,t);return e.Validate(),e.Initialize(),e.Keystream(),e.Crypt()};var n=function(r,t){this.sbox,this.key,this.msg=null;return this.sbox=[],this.key=r||-1,this.msg=t||-1,this.sbox[0]=[]?0:-1,this};n.prototype={constructor:n,Validate:function(){function r(r){for(var t=[],e=0;e<r.length;e++)t.push(r.charAt(e));return t}function t(r){for(var t=0;t<r.length;t++)r[t].charCodeAt(0)<256?r[t]=r[t].charCodeAt(0):r[t]=r[t].charCodeAt(0)%256;return r}return this.key=-1==this.key?-1:this.key,this.msg=-1==this.msg?-1:this.msg,this.key=r(this.key),this.msg=r(this.msg),this.key=t(this.key),this.msg=t(this.msg),this},Initialize:function(){for(var r=0,t=0,e=0,n=0;n<256;)this.sbox[n]=n,n++;for(;r<256;)t=(t+(this.sbox[r]+this.key[r%this.key.length]))%256,e=this.sbox[r],this.sbox[r]=this.sbox[t],this.sbox[t]=e,r++;return this},Keystream:function(){this.kst=[];for(var r=0,t=0,e=0,n=0;n<this.msg.length;)r=(r+1)%256,t=(t+this.sbox[r])%256,e=this.sbox[r],this.sbox[r]=this.sbox[t],this.sbox[t]=e,this.kst[n]=this.sbox[(this.sbox[r]+this.sbox[t])%256],n++;return this},Crypt:function(){this.out=[];for(var r="",t=0;t<this.msg.length;)this.out[t]=this.msg[t]^this.kst[t],r+=String.fromCharCode(this.out[t]),t+=1;return r}}}));o(H);var V=H.encode,L="2.5.9",$={};$.encrypt=A,$.sign=function(r,t,e,n){var o=JSON.stringify(n),i=JSON.parse(o);i.id=r,i.TimesTamp=e,n.request_code||(i.request_code=t);var a=getCurrentPages(),h=a&&a[a.length-1]||{};return i.route=h.route||"",A(function(r){if(!r)return"";var t=[];return Object.keys(r).sort().forEach((function(e){t.push("".concat(e,"=").concat(r[e]))})),b(t.join("&"))}(i),t)},$.draw=function(r,t,n,o,i){!function(r,t,n,o){if(r&&t&&n){var i=wx.getSystemInfoSync().pixelRatio,a=t.width*i,h=t.height*i,u=t.node,s=u.getContext("2d");u.height=h,u.width=a;var c=u.createImage();c.src=r,c.onload=function(){var r=e(n,3),t=r[0],i=r[1],f=r[2],l=String(f).split(""),d=l.findIndex((function(r){return r===i}));if(2===Number(t)){var g=c.width/Number(i);g=Math.floor(g);var v=c.width-(g*Number(i)-g),y=a/Number(i);y=Math.floor(y);for(var p=a-(y*Number(i)-y),b=c.height,m=0,C=0;m<Number(i)&&m<l.length;m++){var w=Number(l[m])-1;m===d?(C=v-g,s.drawImage(c,g*m,0,v,b,y*w,0,p,h)):s.drawImage(c,g*m+C,0,g,b,y*w,0,y,h)}}if(1===Number(t)){var A=c.height/Number(i);A=Math.floor(A);var S=c.height-(A*Number(i)-A),x=h/Number(i);x=Math.floor(x);for(var k=h-(x*Number(i)-x),_=c.width,E=0,K=0;E<Number(i)&&E<l.length;E++){var O=Number(l[E])-1;E===d?(K=S-A,s.drawImage(c,0,A*E,_,S,0,x*O,a,k)):s.drawImage(c,0,A*E+K,_,A,0,x*O,a,x)}}o&&(s.restore(),o(u))}}}(t,r,function(r){return r?r.split("_"):null}(m(n,o)),i)},$.kaito=_.Kaito,$.otiak=_.Otiak,$.crypto=D;var G=$;exports.default=G; 
 			}); 
		define("packages/mtsi/component/sdk/fenvp.min.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/typeof");function n(t){return(n="function"===("undefined"==typeof Symbol?"undefined":l(Symbol))&&"symbol"===l(Symbol.iterator)?function(t){return void 0===t?"undefined":l(t)}:function(t){return t&&"function"===("undefined"==typeof Symbol?"undefined":l(Symbol))&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":void 0===t?"undefined":l(t)})(t)}function e(t,n,e,o,i,r){return c(function(t,n){return t<<n|t>>>32-n}(c(c(n,t),c(o,r)),i),e)}function o(t,n,o,i,r,f,c){return e(n&o|~n&i,t,n,r,f,c)}function i(t,n,o,i,r,f,c){return e(n&i|o&~i,t,n,r,f,c)}function r(t,n,o,i,r,f,c){return e(n^o^i,t,n,r,f,c)}function f(t,n,o,i,r,f,c){return e(o^(n|~i),t,n,r,f,c)}function c(t,n){var e=(65535&t)+(65535&n);return(t>>16)+(n>>16)+(e>>16)<<16|65535&e}function a(t){return function(t){for(var n="0123456789abcdef",e="",o=0;o<4*t.length;o++)e+=n.charAt(t[o>>2]>>o%4*8+4&15)+n.charAt(t[o>>2]>>o%4*8&15);return e}(function(t,n){t[n>>5]|=128<<n%32,t[14+(n+64>>>9<<4)]=n;for(var e=1732584193,a=-271733879,u=-1732584194,l=271733878,s=0;s<t.length;s+=16){var d=e,y=a,p=u,g=l;e=o(e,a,u,l,t[s+0],7,-680876936),l=o(l,e,a,u,t[s+1],12,-389564586),u=o(u,l,e,a,t[s+2],17,606105819),a=o(a,u,l,e,t[s+3],22,-1044525330),e=o(e,a,u,l,t[s+4],7,-176418897),l=o(l,e,a,u,t[s+5],12,1200080426),u=o(u,l,e,a,t[s+6],17,-1473231341),a=o(a,u,l,e,t[s+7],22,-45705983),e=o(e,a,u,l,t[s+8],7,1770035416),l=o(l,e,a,u,t[s+9],12,-1958414417),u=o(u,l,e,a,t[s+10],17,-42063),a=o(a,u,l,e,t[s+11],22,-1990404162),e=o(e,a,u,l,t[s+12],7,1804603682),l=o(l,e,a,u,t[s+13],12,-40341101),u=o(u,l,e,a,t[s+14],17,-1502002290),e=i(e,a=o(a,u,l,e,t[s+15],22,1236535329),u,l,t[s+1],5,-165796510),l=i(l,e,a,u,t[s+6],9,-1069501632),u=i(u,l,e,a,t[s+11],14,643717713),a=i(a,u,l,e,t[s+0],20,-373897302),e=i(e,a,u,l,t[s+5],5,-701558691),l=i(l,e,a,u,t[s+10],9,38016083),u=i(u,l,e,a,t[s+15],14,-660478335),a=i(a,u,l,e,t[s+4],20,-405537848),e=i(e,a,u,l,t[s+9],5,568446438),l=i(l,e,a,u,t[s+14],9,-1019803690),u=i(u,l,e,a,t[s+3],14,-187363961),a=i(a,u,l,e,t[s+8],20,1163531501),e=i(e,a,u,l,t[s+13],5,-1444681467),l=i(l,e,a,u,t[s+2],9,-51403784),u=i(u,l,e,a,t[s+7],14,1735328473),e=r(e,a=i(a,u,l,e,t[s+12],20,-1926607734),u,l,t[s+5],4,-378558),l=r(l,e,a,u,t[s+8],11,-2022574463),u=r(u,l,e,a,t[s+11],16,1839030562),a=r(a,u,l,e,t[s+14],23,-35309556),e=r(e,a,u,l,t[s+1],4,-1530992060),l=r(l,e,a,u,t[s+4],11,1272893353),u=r(u,l,e,a,t[s+7],16,-155497632),a=r(a,u,l,e,t[s+10],23,-1094730640),e=r(e,a,u,l,t[s+13],4,681279174),l=r(l,e,a,u,t[s+0],11,-358537222),u=r(u,l,e,a,t[s+3],16,-722521979),a=r(a,u,l,e,t[s+6],23,76029189),e=r(e,a,u,l,t[s+9],4,-640364487),l=r(l,e,a,u,t[s+12],11,-421815835),u=r(u,l,e,a,t[s+15],16,530742520),e=f(e,a=r(a,u,l,e,t[s+2],23,-995338651),u,l,t[s+0],6,-198630844),l=f(l,e,a,u,t[s+7],10,1126891415),u=f(u,l,e,a,t[s+14],15,-1416354905),a=f(a,u,l,e,t[s+5],21,-57434055),e=f(e,a,u,l,t[s+12],6,1700485571),l=f(l,e,a,u,t[s+3],10,-1894986606),u=f(u,l,e,a,t[s+10],15,-1051523),a=f(a,u,l,e,t[s+1],21,-2054922799),e=f(e,a,u,l,t[s+8],6,1873313359),l=f(l,e,a,u,t[s+15],10,-30611744),u=f(u,l,e,a,t[s+6],15,-1560198380),a=f(a,u,l,e,t[s+13],21,1309151649),e=f(e,a,u,l,t[s+4],6,-145523070),l=f(l,e,a,u,t[s+11],10,-1120210379),u=f(u,l,e,a,t[s+2],15,718787259),a=f(a,u,l,e,t[s+9],21,-343485551),e=c(e,d),a=c(a,y),u=c(u,p),l=c(l,g)}return Array(e,a,u,l)}(function(t){for(var n=Array(),e=(1<<d)-1,o=0;o<t.length*d;o+=d)n[o>>5]|=(t.charCodeAt(o/d)&e)<<o%32;return n}(t),t.length*d))}function u(t){if(!t)return"";for(var n=t.toString(),e=[],o=0;o<n.length;o++)e.push(n.charCodeAt(o).toString(16));return e.join("")}var l="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(n){return t(n)}:function(n){return n&&"function"==typeof Symbol&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":t(n)},s={value:!0};Object.defineProperty(exports,"__esModule",s);for(var d=8,y=u("0"),p=[],g=0;g<=14;g++)p[g]=y;var S={a:function(){(function(t,n){wx.getSystemInfo({success:function(n){var e=JSON.stringify(n);t(e)},fail:function(t){n(t)}})})((function(t){p.splice(8,1,u(t));var n=a(t);p.splice(9,1,u(n))}),(function(t){p.push(u(JSON.stringify(t)))})),function(t,n){n(0)}(0,(function(t){var n=JSON.stringify(t);p.splice(4,1,u(n))})),function(t,n){n(0)}(0,(function(t){p.splice(6,1,u(JSON.stringify(t)))})),function(t,n){n(0)}(0,(function(t){p.splice(7,1,u(JSON.stringify(t)))})),function(t,n){wx.getNetworkType?wx.getNetworkType({success:function(n){t(n)},fail:function(t){n(t)}}):n(0)}((function(t){if("object"===n(t)){var e=u(JSON.stringify(t));p.splice(10,1,e)}}),(function(t){p.splice(10,1,u(JSON.stringify(t)))}));var t=getCurrentPages(),e=t&&t[t.length-1]||{};p.splice(11,1,u(e.route||""))},b:function(t){if(t&&t[0]&&t[0].node){var e=t[0].node.getContext("webgl");(function(t){t&&p.splice(0,1,u(t.getParameter(t.VENDOR)))})(e),function(t){t&&p.splice(1,1,u(t.getParameter(t.RENDERER)))}(e),function(t){if(t){var e=t.getSupportedExtensions();if("object"===n(e)&&Array.isArray(e)){var o=e.sort().join("");p.splice(2,1,u(a(o)))}}}(e)}},c:function(){return p.join("|")},d:function(t){if(t&&t[0]&&t[0].node){var n=t[0].node.getContext("2d");if(n.clearRect(0,0,50,25),n.globalCompositeOperation="multiply",n.font="30px serif",n.textAlign="center",n.textBaseline="middle",n.fillText("😜😂😍",160,90),n.fillStyle="#006BB0",n.beginPath(),n.arc(66,60,55,0,2*Math.PI,!0),n.closePath(),n.fill(),n.fillStyle="#EFA90D",n.beginPath(),n.arc(140,60,55,0,2*Math.PI,!0),n.closePath(),n.fill(),"function"===l(n.createRadialGradient)){var e=n.createRadialGradient(100,100,100,100,100,30);e.addColorStop(0,"#ccc"),e.addColorStop(.5,"#059341"),e.addColorStop(1,"#059341"),n.fillStyle=e,n.arc(90,90,60,0,2*Math.PI,!0),n.fill()}var o=n.createLinearGradient(0,0,200,0);o.addColorStop(0,"#F4F4F2"),o.addColorStop(1,"#1D1815"),n.fillStyle=o,n.beginPath(),n.arc(230,60,55,0,2*Math.PI,!0),n.closePath(),n.fill();var i=n.createLinearGradient(0,0,200,0);if(i.addColorStop(0,"#CCC"),i.addColorStop(1,"#DC2F1F"),n.fillStyle=i,n.beginPath(),n.arc(200,90,55,0,2*Math.PI,!0),n.fill(),n.shadowColor="#FFD161",n.shadowOffsetX=3,n.shadowOffsetY=3,n.shadowBlur=0,n.fillStyle="#FFBD00",n.font="20px serif",n.textAlign="left",n.strokeText("EAT BETTER LIVE BETTER",20,60),n.strokeText("美团-生活小帮手",40,80),n.beginPath(),n.moveTo(10,10),n.bezierCurveTo(40,280,410,50,20,10),n.stroke(),n.beginPath(),n.moveTo(20,110),n.quadraticCurveTo(180,120,170,10),n.stroke(),"function"===l(n.getImageData)){var r=n.getImageData(10,8,25,10);if(r&&r.data){var f=u(a(r.data.filter((function(t){return t>0})).join("")));p.splice(3,1,f)}}}},e:function(){(function(t){t(0)})((function(t){p.splice(5,1,u(JSON.stringify(t)))})),function(t){t(0)}((function(t){p.splice(12,1,u(JSON.stringify(t)))})),function(t){t(0)}((function(t){p.splice(13,1,u(JSON.stringify(t)))})),function(t){t(0)}((function(t){p.splice(14,1,u(JSON.stringify(t)))}))}},b=S;exports.default=b; 
 			}); 
		define("packages/mtsi/component/slider/sliderAPI.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,t=function(){function e(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,a.key,a)}}return function(t,n,a){return n&&e(t.prototype,n),a&&e(t,a),t}}(),n=require("./../../utils/union.js"),a=require("./../../utils/api.js"),r=new((e=a)&&e.__esModule?e:{default:e}).default,i=function(){function e(){(function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")})(this,e),this.yodaUrl=getApp().globalData.yodaUrl||"https://verify.meituan.com"}return t(e,[{key:"changeImage",value:function(e,t,n){var a=this.yodaUrl+"/v2/captcha?request_code="+t+"&action="+n+"&captchaHash="+Number(new Date);e.setData({codeImage:a})}}],[{key:"getSystemInfo",value:function(){return wx.getSystemInfoSync()}},{key:"verifyCode",value:function(t){var n=t.action,a=t.id,r=t.requestCode,i=t.fingerprint,o=t.captchacode,c=t.appletsfp,u=t.listIndex,s=t.d,p=t.timesTamp;return e.verifySlide({action:n,id:a,requestCode:r,fingerprint:i,captchacode:o,appletsfp:c,listIndex:u,d:s,timesTamp:p})}},{key:"verifySlide",value:function(t){var a=t.action,r=t.id,i=t.requestCode,o=t.behavior,c=t.fingerprint,u=t.captchacode,s=t.appletsfp,p=t.listIndex,d=t.d,f=t.timesTamp,l={request_code:i};o&&(l.behavior=n.common.encrypt(o,i)),u&&(l.captchacode=u),c&&(l.fingerprint=c),s&&(l.appletsfp=s),(p||0===p)&&(l.listIndex=p),d&&(l.d=d);var y=n.common.sign(r,i,f,l);return e.sendVerify(a,r,f,y,l)}},{key:"sendVerify",value:function(e,t,n,a,i){return r.verify({request_code:i.request_code,type:t,action:e,options:i,authencation:a,timestamp:n})}}]),e}();exports.default=i; 
 			}); 
		define("packages/mtsi/component/slider/sliderSDK.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,t=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var i=[],a=!0,o=!1,n=void 0;try{for(var r,s=e[Symbol.iterator]();!(a=(r=s.next()).done)&&(i.push(r.value),!t||i.length!==t);a=!0);}catch(e){o=!0,n=e}finally{try{!a&&s.return&&s.return()}finally{if(o)throw n}}return i}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},i=function(){function e(e,t){for(var i=0;i<t.length;i++){var a=t[i];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,a.key,a)}}return function(t,i,a){return i&&e(t.prototype,i),a&&e(t,a),t}}(),a=require("./sliderAPI.js"),o=(e=a)&&e.__esModule?e:{default:e},n=require("./../../utils/union.js"),r=require("./../../utils/format.js"),s=new o.default,u=function(){function e(t){var i=t.requestCode,a=t.pageData,n=t.appletsfp;!function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}(this,e);var s=o.default.getSystemInfo()||{},u=s.windowWidth,c=void 0===u?375:u,d=c/375,l=c/2-135*d,p=s.windowHeight/2-25*d,f=[50*d,50*d],h=[(0,r.formatNumber)(270*d),(0,r.formatNumber)(52*d)],m=[(0,r.formatNumber)(l),(0,r.formatNumber)(p)],v=Date.now(),g=h[0]-f[0];this.fingerprint(),Object.assign(this,{requestCode:i,windowWidth:c,zoom:d,btn:f,initTime:v,initEventTime:0,slideWidth:g,isDone:!1,zone:h,client:m,Timestamp:[v],count:0,timeout:0,points:null,trajectory:[],appletsfp:n,pageData:a})}return i(e,[{key:"fingerprint",value:function(){var e=this;wx.mtShare&&wx.getRiskControlFingerprint({success:function(t){var i=t.fingerprint;e.fp=i}})}},{key:"sliderTouchStart",value:function(e){var t=this,i=Date.now()-t.Timestamp[0];t.Timestamp.push(Date.now()),t.initEventTime=(0,r.formatNumber)(e.timeStamp,0)-i,t.count+=1,t.points=[],t.addPoint(e)}},{key:"sliderTouchMove",value:function(e){var t=this.isDone,i=this.slideWidth;if(t)return{isDone:t,deltaX:i,slideWidth:i};var a=this.addPoint(e);return this.getPosition(a)}},{key:"getPoint",value:function(e){var t=e.touches[0]||{},i=t.clientX,a=t.clientY;return[(0,r.formatNumber)(i),(0,r.formatNumber)(a)]}},{key:"addPoint",value:function(e){var i=this.points,a=this.initEventTime,o=this.getPoint(e),n=t(o,2),s=n[0],u=n[1];this.points=i||[];var c=(0,r.formatNumber)(e.timeStamp,0)-a;return this.points.push([0,s,u,c]),[s,u]}},{key:"getPosition",value:function(e){var i=t(e,1)[0],a=this.slideWidth,o=t(this.points,1)[0],n=this.isDone,r=i-o[1];return r<0&&(r=0),r>=a&&(r=a,this.isDone=!0),{deltaX:r,slideWidth:a,isDone:n}}},{key:"sliderTouchEnd",value:function(){var e=this,t=e.points,i=void 0===t?[]:t,a=e.trajectory;a.push({point:i,vector:{orientation:"h"}}),e.trajectory=a}},{key:"slidEnd",value:function(){var e=this,t=e.Timestamp,i=e.pageData,a=void 0===i?{}:i,o=e.requestCode,n=e.trajectory;n=n.slice(-3,n.length),e.trajectory=n,e.points=null,t[t.length-1]-t[0]>3e3&&(e.timeout+=1),e.setData();var r=a.data,s=r.action,u=r.type,c=r.listIndex,d={action:s,id:u,requestCode:o,behavior:e.behavior,fingerprint:e.fp,timesTamp:a.data.timestamp};e.appletsfp&&(d.appletsfp=e.appletsfp),(c||0===c)&&(d.listIndex=c);var l=getApp().$yodaSliderPage;l.data&&l.data.fc&&(d.d=l.data.fc),this.verify(o,d)}},{key:"verify",value:function(t,i){o.default.verifySlide(i).then((function(a){var o=a.data,r=a.status,s=a.error;if(wx.hideLoading(),1===r)wx.showToast({icon:"success",title:"滑块验证成功",content:"滑块验证成功",complete:function(){var i="",a="",n=t;o&&(i=o&&o.response_code?o.response_code:"",a=o&&o.nextVerifyMethodId?o.nextVerifyMethodId:"",n=o&&o.origin_request_code?o.origin_request_code:t),e.callBack({status:1,requestCode:n,responseCode:i,nextVerifyMethodId:a})}});else{var u=getApp().$yodaSliderPage,c=s.code,d=u.data.isPage,l=u.data.helpUrl;(d||l)&&121056===c||121079===c?(n.fenvp.e(),u.setData({isShowHelp:d||l?"block":"none"}),wx.showToast({title:s.message,content:s.message,mask:!0,icon:"none"}),u.showSlider({requestCode:u.data.requestCode,appletsfp:i.appletsfp,isPage:d,helpUrl:l})):e.callBack({status:0,code:s.code,msg:s.message,requestCode:s.request_code})}})).catch((function(){e.callBack({status:0,code:"00103",msg:"验证请求网络异常"})}))}},{key:"setData",value:function(){var e=this.zone,t=this.client,i=this.Timestamp,a=this.count,o=this.timeout,n=this.trajectory,r={env:{zone:e,client:t,Timestamp:i.slice(0,2),count:a,timeout:o},trajectory:n};this.behavior=r}}],[{key:"verifyCode",value:function(t){o.default.verifyCode(t).then((function(i){var a=i.status,o=i.error,n=i.data;if(1===a){var r=n?n.response_code:"";e.sliderVerifySuccess(t.requestCode,r)}else if(0===a&&121020===o.code)wx.showToast({title:o.message,content:o.message,icon:"loading"}),e.sliderUpdataCaptch();else{var s={status:0,code:o.code,msg:o.message,requestCode:o.request_code};e.callBack(s)}}),(function(){e.callBack({status:0,code:99999,msg:"图片验证异常"})}))}},{key:"sliderVerifySuccess",value:function(t,i){wx.showToast({icon:"success",title:"图片验证成功",content:"图片验证成功",complete:function(){e.callBack({status:1,requestCode:t,responseCode:i})}})}},{key:"sliderUpdataCaptch",value:function(){var e=getApp().$yodaSliderPage,t=e.data,i=t.sdk,a=t.pageData;e.setData({sliderCode:""}),s.changeImage(e,i.requestCode,a.action)}},{key:"callBack",value:function(e){e.msg&&121181!==e.code&&121117!==e.code&&wx.showToast({icon:"none",title:e.msg||"验证失败",content:e.msg||"验证失败"});var t=getApp().$yodaSliderPage;t.triggerEvent?t.triggerEvent("sliderevent",e,{bubbles:!0,composed:!0}):t.props.onSliderevent(e),t.setData({isShow:"none"})}}]),e}();exports.default=u; 
 			}); 
		define("packages/mtsi/pages/birthday/birthday.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t,a=require("../../utils/api.js"),i=(t=a)&&t.__esModule?t:{default:t},e=new i.default,n={data:{birthdayInfo:{}},initBirthdaySDK:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=t.data,i=void 0===a?{}:a,e=t.success,n=t.fail;this.callBackSuccess=e,this.callBackFail=n,this.setData({birthdayInfo:{data:i,disabled:!0,show:!0,opacity:.5,isSend:!1,mainTitle:i.mainTitle||"为了您的账号安全，请先完成以下验证",subTitle:i.subTitle||"请输入您账号实名身份证上8位生日",inputPlaceholder:i.inputPlaceholder||"请输入8位生日号码，如19900101",buttonValue:i.buttonValue||"验证"}}),this.getBirthdayInfo()},getBirthdayInfo:function(){var t=this,a=this.data,i=a.birthdayInfo,n=a.birthdayInfo.data,r=n.request_code,d=n.action,o=n.type;i.birthdayInput="";var s=this;e.sendInfo({request_code:r,type:o,action:d}).then((function(a){var e=a.status,n=a.data,r=a.error;if(1===e){i.isSend=!0,i.opacity=.5;var d=n.prompt;d&&d.customHint&&d.customHint.operationHint&&(i.mainTitle=d.customHint.operationHint)}else t.showAlert(r.message),t.handleError(r);s.setData({birthdayInfo:i})}))},bindBirthdaySwitch:function(){var t=this,a=this.data,n=a.birthdayInfo,r=a.birthdayInfo,d=r.isSend,o=r.birthdayInput,s=r.opacity,h=r.data,l=h.action,c=h.request_code,u=h.type,f=h.options,y=h.listIndex;if(d&&1===s){n.disabled=!0,this.setData({birthdayInfo:n}),wx.showLoading({title:"验证中...",mask:!0});var b=i.default.encrypt(c,o);e.verify({request_code:c,type:u,action:l,options:{birthday:b,listIndex:y}}).then((function(a){wx.hideLoading();var i=a.status,r=a.error,d=a.data;if(1===i){if(n.disabled=!1,n.show=!1,e.nextVerify(y,d.nextVerifyMethodId))return;t.setData({birthdayInfo:n}),e.successCallback(d.request_code,d.response_code,f,t)}else t.showAlert(r.message),t.handleError(r)}))}},handleError:function(t){var a=this.data.birthdayInfo.data.options;e.errorCallback(t,a,this.getBirthdayInfo,this)},bindbirthdayInput:function(t){var a=this.data.birthdayInfo,i=t.detail.value;a.birthdayInput=i;var e=.5,n=!0;8===i.length&&(e=1,n=!1),a.opacity=e,a.disabled=n,this.setData({birthdayInfo:a})},changeVerify:function(){var t=this.data.birthdayInfo.data;e.changeVerify(t)}};exports.default=n; 
 			}); 
		define("packages/mtsi/pages/buying/buying.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,t=require("../../utils/api.js"),a=new((e=t)&&e.__esModule?e:{default:e}).default,i={data:{buyingInfo:{}},initBuyingSDK:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.data,a=e.success,i=e.fail;this.callBackSuccess=a,this.callBackFail=i,this.setData({buyingInfo:{data:t,show:!0,opacity:.5,verifyDisa:!0,purchaseddeal:[],verifyButText:t.verifyButText||"验证",changeText:t.changeText||"换一换",canRefresh:!0}}),this.getBuyInfo()},bindChange:function(){this.getBuyInfo()},getBuyInfo:function(){var e=this,t=this.data,i=t.buyingInfo,n=t.buyingInfo.data,o=n.request_code,r=n.action,s=n.type;a.sendInfo({request_code:o,type:s,action:r}).then((function(t){var a=t.status,n=t.data,o=t.error;if(1===a){var r=n.prompt,s=r.customHint,u=r.purchaseddeal,d=u.items,c=u.canRefresh,f=!0,l=!1,h=void 0;try{for(var y,g=d[Symbol.iterator]();!(f=(y=g.next()).done);f=!0){var v=y.value;v.couponTitle=v.couponTitle.length>25?v.couponTitle.substring(0,24)+"...":v.couponTitle,v.checked=!1}}catch(e){l=!0,h=e}finally{try{!f&&g.return&&g.return()}finally{if(l)throw h}}i.items=d,i.hint=s.operationHint||"为了您的账号安全，请在下方选出您购买过的项目（单选）",i.opacity=.5,i.verifyDisa=!0,i.canRefresh=Boolean(c),e.setData({buyingInfo:i})}else e.showAlert(o.message),e.handleError(o)}))},bindVerify:function(){var e=this,t=this.data,i=t.buyingInfo,n=t.buyingInfo,o=n.purchaseddeal,r=n.data,s=r.action,u=r.request_code,d=r.type,c=r.options,f=r.listIndex;this.data.buyingInfo.verifyDisa=!0,this.setData(this.data),wx.showLoading({title:"验证中...",mask:!0}),a.verify({request_code:u,type:d,action:s,options:{purchaseddeal:JSON.stringify(o),listIndex:f}}).then((function(t){wx.hideLoading(),e.data.buyingInfo.verifyDisa=!1,e.setData(e.data);var n=t.status,o=t.data,r=t.error;if(1===n){if(i.show=!1,a.nextVerify(f,o.nextVerifyMethodId))return;e.setData({buyingInfo:i}),a.successCallback(o.request_code,o.response_code,c,e)}else e.showAlert(r.message),e.handleError(r)}))},bindRadioChange:function(e){var t=e.detail.value,a=this.data.buyingInfo;a.purchaseddeal[0]=t,a.opacity=1,a.verifyDisa=!1;var i=!0,n=!1,o=void 0;try{for(var r,s=a.items[Symbol.iterator]();!(i=(r=s.next()).done);i=!0){var u=r.value;u.dealid===Number(t)?u.checked=!0:u.checked=!1}}catch(e){n=!0,o=e}finally{try{!i&&s.return&&s.return()}finally{if(n)throw o}}this.setData({buyingInfo:a})},handleError:function(e){var t=this.data.buyingInfo.data.options;a.errorCallback(e,t,this.getBuyInfo,this)},changeVerify:function(){var e=this.data.buyingInfo.data;a.changeVerify(e)},onPullDownRefresh:function(){wx.stopPullDownRefresh()}};exports.default=i; 
 			}); 
		define("packages/mtsi/pages/ecard/ecard.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime");function t(e){return e&&e.__esModule?e:{default:e}}function r(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function a(o,n){try{var i=t[o](n),s=i.value}catch(e){return void r(e)}if(!i.done)return Promise.resolve(s).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(s)}("next")}))}}Object.defineProperty(exports,"__esModule",{value:!0});var a=t(require("../../utils/mprealname.js")),o=t(require("../../utils/api.js")),n=new o.default,i={initRealNameSDK:function(t){var i=this;return r(e().mark((function t(){var r,s,l,u,c,d,f,p,y,m,_,w,v,g,h;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=getApp().globalData.yodaPageData,s=r.request_code,l=r.type,u=r.action,c=r.env,d=r.options,e.prev=2,e.next=5,n.sendInfo({request_code:s,type:l,action:u});case 5:if(f=e.sent,y=(p=f||{}).status,m=p.data,_=p.error,w=void 0===_?{}:_,1!==y||!m||!m.prompt){e.next=13;break}v=m.prompt,g=v.eIdToken,h=v.requestId,o.default.owlMetric("yoda_info_success");try{r.isVerifying=!0,a.default.mpRealNameSdk.eidStart({requestId:h,eidToken:g,runtime:c,swimlane:"test"===c?"ppl-be3evb":"",needJumpPage:"1"===d.needJumpPage,extraData:{type:l,action:u}}).then((function(e){o.default.owlError("yoda_mpreal_success",JSON.stringify(e||{}),"mpRealNameSdk","info"),o.default.owlMetric("yoda_mpreal_success")})).catch((function(e){o.default.owlError("yoda_mpreal_fail",JSON.stringify(e||{}),"mpRealNameSdk","info"),o.default.owlMetric("yoda_mpreal_fail")})).finally((function(e){})),o.default.owlMetric("yoda_mpreal_init")}catch(e){o.default.owlError("mpRealNameSdk error",JSON.stringify(e),"mpRealNameSdk","error"),o.default.owlMetric("yoda_mpreal_fail")}e.next=16;break;case 13:throw o.default.owlMetric("yoda_info_fail"),o.default.owlError("yoda info fail",JSON.stringify(f),"flow","error"),w;case 16:e.next=25;break;case 18:e.prev=18,e.t0=e.catch(2),wx.showToast({title:e.t0.message||"系统异常",duration:2e3,icon:"none"}),setTimeout((function(){n.failCallback(e.t0.code||121333,e.t0.message||"系统异常",d)}),2e3),o.default.owlError("yoda info error",e.t0,"ajaxError","info"),o.default.owlMetric("yoda_info_error");case 25:case"end":return e.stop()}}),t,i,[[2,18]])})))()},yodaCardVerify:function(){var t=this;return r(e().mark((function r(){var a,i,s,l,u,c,d,f,p,y;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=getApp().globalData.yodaPageData||{},s=(i=a||{}).request_code,l=i.type,u=i.action,c=i.options,e.prev=2,wx.showLoading({title:"验证中...",content:"验证中...",mask:!0}),e.next=6,n.verify({request_code:s,type:l,action:u});case 6:d=e.sent,wx.hideLoading(),d&&1===d.status&&d.data&&d.data.response_code?(n.successCallback(s,d.data.response_code,c),o.default.owlMetric("yoda_verify_success")):(f=d&&d.error?d.error:{},p=f.code,y=f.message,wx.showToast({title:y||"系统异常",duration:2e3,icon:"none"}),o.default.owlMetric("yoda_verify_fail"),setTimeout((function(){n.failCallback(p||100123,y||"系统异常",a.options)}),1e3)),e.next=18;break;case 11:e.prev=11,e.t0=e.catch(2),o.default.owlError("yoda_verify_fail",JSON.stringify(e.t0),"ajaxError","info"),o.default.owlMetric("yoda_verify_error"),wx.hideLoading(),setTimeout((function(){n.failCallback(100123,"系统异常",a.options)}),1e3);case 18:case"end":return e.stop()}}),r,t,[[2,11]])})))()}};exports.default=i; 
 			}); 
		define("packages/mtsi/pages/group/group.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,t=require("../../utils/api.js"),r=(e=t)&&e.__esModule?e:{default:e},i=require("../../utils/config.js"),o=new r.default,s={data:{groupInfo:{}},initGroupSDK:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.data,r={};Object.keys(t.riskNameGroup).forEach((function(e){r[e]=JSON.parse(t.riskNameGroup[e])})),this.setData({groupInfo:{data:t,show:!0,modules:r}})},groupHandle:function(e){var t=this.data.groupInfo.data;t.listIndex=e.target.dataset.index;var r=t.riskGroup[t.listIndex||0][0];t.riskGroup[t.listIndex].forEach((function(e){i.modules[e]||(r=-2)})),-2===r?this.toPageVerify({requestCode:t.request_code,env:t.env,listIndex:t.listIndex}):o.nextVerify(t.listIndex,r)},toPageVerify:function(e){var t=e.requestCode,r=e.env,i=e.listIndex;o.toWebView({requestCode:t,env:r,listIndex:i})}};exports.default=s; 
 			}); 
		define("packages/mtsi/pages/lbs/lbs.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t,e=require("../../utils/api.js"),a=new((t=e)&&t.__esModule?t:{default:t}).default,o={data:{lbsInfo:{}},initLbsSDK:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=t.data,a=t.success,o=t.fail;this.callBackSuccess=a,this.callBackFail=o,this.setData({lbsInfo:{data:e,show:!0,opacity:.5,verifyDisa:!0,geolocation:[],verifyButText:e.verifyButText||"验证",changeText:e.changeText||"换一换",canRefresh:!0}}),this.getLbsInfo()},getLbsInfo:function(){var t=this,e=this.data,o=e.lbsInfo,s=e.lbsInfo.data,i=s.request_code,n=s.action,r=s.type;a.sendInfo({request_code:i,type:r,action:n}).then((function(e){var a=e.status,s=e.data,i=e.error;if(1===a){var n=s.prompt,r=n.customHint,l=n.geolocation,f=l.items,c=l.canRefresh,d=!0,h=!1,u=void 0;try{for(var y,b=f[Symbol.iterator]();!(d=(y=b.next()).done);d=!0)y.value.checked=!1}catch(t){h=!0,u=t}finally{try{!d&&b.return&&b.return()}finally{if(h)throw u}}o.items=f,o.hint=r.operationHint||"为了您的账号安全，请在下方选出与您相关的地点（单选）",o.opacity=.5,o.verifyDisa=!0,o.canRefresh=Boolean(c),t.setData({lbsInfo:o})}else t.showAlert(i.message),t.handleLbsError(i)}))},bindChange:function(){this.getLbsInfo()},bindVerify:function(){var t=this,e=this.data,o=e.lbsInfo,s=e.lbsInfo,i=s.geolocation,n=s.data,r=n.action,l=n.request_code,f=n.type,c=n.options,d=n.listIndex;this.data.lbsInfo.verifyDisa=!0,this.setData(this.data),wx.showLoading({title:"验证中...",content:"验证中...",mask:!0}),a.verify({request_code:l,type:f,action:r,options:{geolocation:JSON.stringify(i),listIndex:d}}).then((function(e){wx.hideLoading(),t.data.lbsInfo.verifyDisa=!1,t.setData(t.data);var s=e.status,i=e.data,n=e.error;if(1===s){if(o.show=!1,a.nextVerify(d,i.nextVerifyMethodId))return;t.setData({lbsInfo:o}),a.successCallback(i.request_code,i.response_code,c,t)}else t.showAlert(n.message),t.handleLbsError(n)}))},bindRadioChange:function(t){var e=t.detail.value,a=this.data.lbsInfo;a.geolocation[0]=e,a.opacity=1,a.verifyDisa=!1;var o=!0,s=!1,i=void 0;try{for(var n,r=a.items[Symbol.iterator]();!(o=(n=r.next()).done);o=!0){var l=n.value;l.geohash===e?l.checked=!0:l.checked=!1}}catch(t){s=!0,i=t}finally{try{!o&&r.return&&r.return()}finally{if(s)throw i}}this.setData({lbsInfo:a})},handleLbsError:function(t){var e=this.data.lbsInfo.data.options;a.errorCallback(t,e,this.getLbsInfo,this)},changeVerify:function(){var t=this.data.lbsInfo.data;a.changeVerify(t)},onPullDownRefresh:function(){wx.stopPullDownRefresh()}};exports.default=o; 
 			}); 
		define("packages/mtsi/pages/names/names.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,t=require("../../utils/api.js"),a=(e=t)&&e.__esModule?e:{default:e},n=new a.default,s={data:{namesInfo:{}},initNamesSDK:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.data,a=e.success,n=e.fail;this.callBackSuccess=a,this.callBackFail=n,this.setData({namesInfo:{disabled:!0,data:t,show:!0,opacity:.5,isSend:!1,namesInput:"",mobilePlaceholder:t.mobilePlaceholder||"手机号",codePlaceholder:t.codePlaceholder||"验证码",mainTitle:t.mainTitle||"",subTitle:t.subTitle||"为了您的账号安全，请补全以下信息",buttonValue:t.buttonValue||"验证"}}),this.getNamesInfo()},getNamesInfo:function(){var e=this,t=this.data,a=t.namesInfo,s=t.namesInfo.data,i=s.request_code,o=s.action,r=s.type,l=this;a.namesInput="",n.sendInfo({request_code:i,type:r,action:o}).then((function(t){var n=t.status,s=t.data,i=t.error;if(1===n){var o=s.prompt.name,r="*"!==o[0],d=o.replace(/\*/g,"").length,c=r?0:o.length-d,f=r?d:o.length;a.namesClear=o.substring(c,f),a.namesEncryptLen=o.length-d,a.isNamesFirst=r,a.namesMessage=s.prompt.message||"当前美团账号绑定的银行卡持卡人姓名",a.isSend=!0,a.fontSize=o.length<=10?50:40,a.fontSize=o.length>15?32:a.fontSize,a.opacity=.5;var m=s.prompt.customHint||{};m&&m.operationHint&&(a.mainTitle=m.operationHint),m&&m.infoHint&&(a.subTitle=m.infoHint)}else e.showAlert(i.message),e.handleError(i);l.setData({namesInfo:a})}))},bindNamesSwitch:function(){var e=this,t=this.data,s=t.namesInfo,i=void 0===s?{}:s,o=t.namesInfo,r=o.isNamesFirst,l=o.namesClear,d=o.namesInput,c=o.isSend,f=o.opacity,m=o.data,h=m.action,u=m.request_code,p=m.type,I=m.options,g=m.listIndex,b=r?l+d:d+l;if(c&&1===f){var v=this.data;v.namesInfo.disabled=!0,this.setData(v),wx.showLoading({title:"验证中...",mask:!0}),n.verify({request_code:u,type:p,action:h,options:{filledName:a.default.encrypt(u,b),listIndex:g}}).then((function(t){(v=e.data).namesInfo.disabled=!1,e.setData(v),wx.hideLoading();var a=t.status,s=t.error,o=t.data;if(1===a){if(i.show=!1,n.nextVerify(g,o.nextVerifyMethodId))return;e.setData({namesInfo:i}),n.successCallback(o.request_code,o.response_code,I,e)}else e.showAlert(s.message),e.handleError(s)}))}},handleError:function(e){var t=this.data.namesInfo.data.options;n.errorCallback(e,t,this.getNamesInfo,this)},bindNamesInput:function(e){var t=this.data.namesInfo,a=e.detail.value,n=.5,s=!0;a.length===t.namesEncryptLen&&(n=1,s=!1),t.namesInput=a,t.opacity=n,t.disabled=s,this.setData({namesInfo:t})},changeVerify:function(){var e=this.data.namesInfo.data;n.changeVerify(e)}};exports.default=s; 
 			}); 
		define("packages/mtsi/pages/password/password.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var t,a=require("../../utils/api.js"),s=(t=a)&&t.__esModule?t:{default:t},e=new s.default,o={data:{passwordInfo:{}},initPasswordSDK:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=t.data,s=void 0===a?{}:a,e=t.success,o=t.fail;this.callBackSuccess=e,this.callBackFail=o,this.setData({passwordInfo:{data:s,disabled:!0,show:!0,opacity:.5,isSend:!1,mainTitle:s.mainTitle||"为了您的账号安全，请先完成以下验证",subTitle:s.subTitle||"请输入您当前美团账号的支付密码",inputPlaceholder:s.inputPlaceholder||"请输入6位数字支付密码",buttonValue:s.buttonValue||"验证"}}),this.getPasswordInfo()},getPasswordInfo:function(){var t=this,a=this.data,s=a.passwordInfo,o=a.passwordInfo.data,i=o.request_code,n=o.action,d=o.type;s.passwordInput="";var r=this;e.sendInfo({request_code:i,type:d,action:n}).then((function(a){var e=a.status,o=a.data,i=a.error;if(1===e){s.isSend=!0,s.opacity=.5;var n=o.prompt.customHint||{};n&&n.operationHint&&(s.mainTitle=n.operationHint),n&&n.infoHint&&(s.subTitle=n.infoHint)}else t.showAlert(i.message),t.handleError(i);r.setData({passwordInfo:s})}))},bindPasswordSwitch:function(){var t=this,a=this.data,o=a.passwordInfo,i=void 0===o?{}:o,n=a.passwordInfo,d=n.isSend,r=n.passwordInput,l=n.opacity,p=n.data,u=p.action,c=p.request_code,f=p.type,h=p.options,w=p.listIndex;if(d&&1===l){var I=this.data;I.passwordInfo.disabled=!0,this.setData(I),wx.showLoading({title:"验证中...",mask:!0}),e.verify({request_code:c,type:f,action:u,options:{payhash:s.default.encrypt(c,r),listIndex:w}}).then((function(a){(I=t.data).passwordInfo.disabled=!1,t.setData(I),wx.hideLoading();var s=a.status,o=a.error,n=a.data;if(1===s){if(i.show=!1,e.nextVerify(w,n.nextVerifyMethodId))return;t.setData({passwordInfo:i}),e.successCallback(n.request_code,n.response_code,h,t)}else t.showAlert(o.message),t.handleError(o)}))}},handleError:function(t){var a=this.data.passwordInfo.data.options;e.errorCallback(t,a,this.getPasswordInfo,this)},bindpasswordInput:function(t){var a=this.data.passwordInfo,s=t.detail.value;a.passwordInput=s;var e=.5,o=!0;6===s.length&&(e=1,o=!1),a.opacity=e,a.disabled=o,this.setData({passwordInfo:a})},changeVerify:function(){var t=this.data.passwordInfo.data;e.changeVerify(t)}};exports.default=o; 
 			}); 
		define("packages/mtsi/pages/sms/sms.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,t=require("../../utils/api.js"),s=(e=t)&&e.__esModule?e:{default:e},a=new s.default,i={data:{smsInfo:{}},initSmsSDK:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.data,s=e.success,a=e.fail;this.callBackSuccess=s,this.callBackFail=a;var i=t.mobile,o="";i&&(o=i.substring(0,3).split("").join(",")+",五个星,"+i.substring(8,11).split("").join(",")),this.setData({smsInfo:{data:t,isMobile:i,isSend:!1,show:!0,mobileLable:t.mobileLable||"手机号",verifyCodeLable:t.verifyCodeLable||"验证码",mobileAria:o,smscode:"",opacity:.5,sendSmsDisa:!t.mobile,verifyDisa:!0,buttonValue:t.buttonValue||"验证"}}),"true"!==t.autoSend&&!0!==t.autoSend||this.tapSeedSmS()},tapSeedSmS:function(){var e=this,t=this,s=this.data,i=s.smsInfo,o=s.smsInfo,n=o.isMobile,r=o.data,d=r.action,l=r.request_code,c=r.type,f=i.mobile;!!wx.mtShare&&wx.getRiskControlFingerprint({success:function(t){var s=t.fingerprint;i.fp=s,e.setData({smsInfo:i})}}),n&&(f=""),wx.showLoading({title:"发送中...",content:"发送中...",mask:!0}),a.sendInfo({request_code:l,type:c,action:d,options:{mobile:f,moduleEnable:!0}}).then((function(s){wx.hideLoading();var a=s.status,o=s.error;1===a?(wx.showToast({title:"已发送短信",content:"已发送短信"}),e.showAlert("已发送短信"),t.showWaitModal(),i.isSend=!0):(e.showAlert(o.message),t.smsHandleError(o)),t.setData({smsInfo:i})}))},bindSmsVerify:function(){var e=this,t=this,s=this.data,i=s.smsInfo,o=s.smsInfo,n=o.isMobile,r=o.isSend,d=o.smscode,l=o.opacity,c=o.fp,f=o.data,u=f.action,m=f.request_code,h=f.type,v=f.options,p=f.listIndex,b=n?"":i.mobile;r&&1===l&&(wx.showLoading({title:"验证中...",content:"验证中...",mask:!0}),a.verify({request_code:m,type:h,action:u,options:{smscode:d,mobile:b,listIndex:p,fingerprint:c}}).then((function(s){wx.hideLoading();var o=s.status,n=s.data,r=s.error;if(1===o){if(i.show=!1,a.nextVerify(p,s.data&&s.data.nextVerifyMethodId))return;a.successCallback(n.request_code,n&&n.response_code,v,e)}else e.showAlert(r.message),t.smsHandleError(r)})))},smsHandleError:function(e){var t=this,i=this.data.smsInfo.data.options,o=this.options.env;-1!==[121153,121169,121148].indexOf(e.code)?wx.navigateTo({url:"./public?requestCode="+e.request_code+"&env="+o,events:{someEvent:function(e){e&&1===e.status?t.tapSeedSmS():t.errorExit()},backEvent:function(){t.errorExit()}},fail:function(e){s.default.owlError("请求public页面失败",e.errMsg,"jsError","error")}}):a.errorCallback(e,i,this.errorExit,this)},errorExit:function(){var e=this.data.smsInfo;e.smscode="",e.opacity=.5,e.verifyDisa=!0,this.setData({smsInfo:e})},showWaitModal:function(){var e=this,t=0,s=e.data.smsInfo,a=s.codeButText,i=s.sendSmsDisa,o=setInterval((function(){var s=e.data.smsInfo;a=60-(t+=1)+"s后请重试",i=!0,s.sendSmsDisa=i,s.codeButText=a,e.setData({smsInfo:s}),60===t&&(s.sendSmsDisa=!1,s.codeButText="发送验证码",e.setData({smsInfo:s}),clearInterval(o))}),1e3)},yodaEvent:function(e){var t=e.detail,s=t.status,i=t.code,o=t.msg;if(1===s)this.tapSeedSmS();else{var n=this.data.smsInfo.data.options,r={code:i,message:o};a.errorCallback(r,n,this.errorExit,this)}},bindMobileInput:function(e){var t=e.detail.value.trim(),s=this.data.smsInfo;s.mobile=t,s.sendSmsDisa=11!==t.length,this.setData({smsInfo:s})},bindSmsCodeInput:function(e){var t=e.detail.value,s=this.data.smsInfo;s.smscode=t,s.opacity=t.length>1&&s.isSend?1:.5,this.setData({smsInfo:s})},changeVerify:function(){var e=this.data.smsInfo.data;a.changeVerify(e)}};exports.default=i; 
 			}); 
		define("packages/mtsi/pages/voice/voice.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e,t=require("../../utils/api.js"),o=new((e=t)&&e.__esModule?e:{default:e}).default,i={data:{voiceInfo:{}},initVoiceSDK:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.data,o=e.success,i=e.fail;this.callBackSuccess=o,this.callBackFail=i;var a=t.riskLevel.split("|"),s=t.mobile,n="";s&&(n=s.substring(0,3).split("").join(",")+",五个星,"+s.substring(8,11).split("").join(",")),this.setData({voiceInfo:{data:t,isMobile:s,isSend:!1,show:!0,voicecode:"",opacity:.5,mobileAria:n,sendVoiceDisa:!s,verifyDisa:!0,switchText:a.length>1,mobileLable:t.mobileLable||"手机号",verifyCodeLable:t.verifyCodeLable||"验证码",smscode:"",sendSmsDisa:!s,buttonValue:t.buttonValue||"验证"}})},tapSeedVoice:function(){var e=this,t=this,i=this.data,a=i.voiceInfo,s=i.voiceInfo,n=s.isMobile,c=s.data,r=c.action,d=c.request_code,l=c.type,f=a.mobile;n&&(f="");var v={title:"提示",content:"您现在方便接电话么",cancelText:"不方便",cancelButtonText:"不方便",cancelColor:"#333",confirmText:"方便",confirmButtonText:"方便",confirmColor:"#000",success:function(i){i.confirm&&o.sendInfo({request_code:d,type:l,action:r,options:{mobile:f,moduleEnable:!0}}).then((function(o){var i=o.status,s=o.error;1===i?(t.showWaitModal(),a.isSend=!0):(e.showAlert(s.message),t.handleError(s)),t.setData({voiceInfo:a})}))}};this.showAlert("您现在方便接电话么"),wx.showModal?wx.showModal(v):wx.confirm&&wx.confirm(v)},bindVerify:function(){var e=this,t=this,i=this.data,a=i.voiceInfo,s=i.voiceInfo,n=s.isMobile,c=s.voicecode,r=s.data,d=r.action,l=r.request_code,f=r.type,v=r.options,u=r.listIndex,h=a.mobile;n&&(h=""),wx.showLoading({title:"验证中...",content:"验证中...",mask:!0}),o.verify({request_code:l,type:f,action:d,options:{voicecode:c,mobile:h,listIndex:u}}).then((function(i){wx.hideLoading();var a=i.status,s=i.data,n=i.error;if(1===a){if(o.nextVerify(u,s.nextVerifyMethodId))return;o.successCallback(s.request_code,s.response_code,v,e)}else t.handleError(n),e.showAlert(n.message)}))},handleError:function(e){var t=this.data.voiceInfo.data.options;o.errorCallback(e,t,121153===e.code?this.tapSeedVoice:this.errorExit,this)},errorExit:function(){var e=this.data.voiceInfo;e.voicecode="",e.opacity=.5,e.verifyDisa=!0,this.setData({voiceInfo:e})},showWaitModal:function(){var e=this,t=0,o=e.data.voiceInfo,i=o.codeButText,a=o.sendVoiceDisa,s=setInterval((function(){var o=e.data.voiceInfo;i=60-(t+=1)+"s后请重试",a=!0,o.sendVoiceDisa=a,o.codeButText=i,e.setData({voiceInfo:o}),60===t&&(o.codeButText="发送验证码",o.sendVoiceDisa=!1,e.setData({voiceInfo:o}),clearInterval(s))}),1e3)},bindMobileInput:function(e){var t=e.detail.value,o=this.data.voiceInfo;o.mobile=t,o.sendVoiceDisa=11!==t.length,this.setData({voiceInfo:o})},bindVoiceCodeInput:function(e){var t=e.detail.value,o=this.data.voiceInfo;o.voicecode=t,o.opacity=t.length>1&&o.isSend?1:.5,this.setData({voiceInfo:o})},yodaEvent:function(e){var t=e.detail,i=t.status,a=t.code,s=t.msg;if(1===i)this.tapSeedVoice();else{var n=this.data.voiceInfo.data.options,c={code:a,message:s};o.errorCallback(c,n,this.errorExit,this)}},changeVerify:function(){var e=this.data.voiceInfo.data;o.changeVerify(e)}};exports.default=i; 
 			}); 
		define("packages/mtsi/utils/api.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var r,o="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)},a=function(){function e(e,t){for(var r=0;r<t.length;r++){var o=t[r];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(t,r,o){return r&&e(t.prototype,r),o&&e(t,o),t}}(),n=require("./config.js"),i=require("./union.js"),s=require("./yodaOwl.js"),c=((r=s)&&r.__esModule?r:{default:r}).default.getInstance(),u=function(){function t(){(function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")})(this,t),getApp().globalData||(getApp().globalData={});var e=getApp().globalData.yodaPageData||{};c.init(e.request_code,e.env)}return a(t,[{key:"getPageData",value:function(e,r){var o={requestCode:e,feVersion:n.feVersion,source:n.source,layer:r},a=n.YodaServer.getYodaServer().getServer()+"/v2/ext_api/page_data";return new Promise((function(e,r){wx.request({method:"POST",url:a,data:o,timeout:5e3,header:{"Content-Type":"application/x-www-form-urlencoded"},success:function(o){var n=o.data,i=n.status,s=n.data,c=n.error;t.owlSuccess(i,a,"",o),200===o.statusCode||200===o.status?e({status:i,data:s,error:c}):r(o)},fail:function(e){t.owlFail(e.errMsg,e.errno,a,""),r(e)}})})).catch((function(e){var r=e.message||"调用验证失败";return t.owlError(r,JSON.stringify(e),"ajaxError","error"),wx.showToast({icon:"none",title:r,content:r,duration:1e3}),new Promise((function(e){e({status:0,error:{message:r,code:"121333"}})}))}))}},{key:"sendInfo",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.request_code,a=e.type,i=e.action,s=void 0===i?"":i,c=e.options,u=void 0===c?null:c,l=e.timestamp,f=e.authencation,d={request_code:r};u&&"object"===(void 0===u?"undefined":o(u))&&Object.keys(u).forEach((function(e){Object.prototype.hasOwnProperty.call(u,e)&&(d[e]=u[e])}));var p={"Content-Type":"application/x-www-form-urlencoded"};l&&(p.timesTamp=l),f&&(p.authencation=f);var y=n.YodaServer.getYodaServer().getServer()+"/v2/ext_api/"+s+"/info?id="+a;return new Promise((function(e,r){wx.request({url:y,method:"POST",data:d,timeout:5e3,header:p,success:function(o){var a=o.data,n=a.status,i=a.data,s=a.error;t.owlSuccess(n,y,"",o),200===o.statusCode||200===o.status?e({status:n,data:i,error:s}):r(o||{})},fail:function(e){t.owlFail(e.errMsg,e.errno,y,a),r(e)}})})).catch((function(e){var r=e.message||"获取验证信息失败";return t.owlError(r,JSON.stringify(e),"ajaxError","error"),wx.showToast({icon:"none",title:r,content:r,duration:1e3}),new Promise((function(e){e({status:0,error:{message:r,code:"121333"}})}))}))}},{key:"verify",value:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=e.request_code,a=e.type,i=e.action,s=void 0===i?"":i,c=e.options,u=e.authencation,l=e.timestamp,f={request_code:r};c&&"object"===(void 0===c?"undefined":o(c))&&Object.keys(c).forEach((function(e){Object.prototype.hasOwnProperty.call(c,e)&&(f[e]=c[e])}));var d={"Content-Type":"application/x-www-form-urlencoded"};l&&(d.timesTamp=l),u&&(d.authencation=u);var p=n.YodaServer.getYodaServer().getServer()+"/v2/ext_api/"+s+"/verify?id="+a;return new Promise((function(e,r){wx.request({url:p,method:"POST",data:f,timeout:5e3,header:d,success:function(o){var a=o.data,n=a.status,i=a.data,s=a.error;t.owlSuccess(n,p,"",o),200===o.statusCode||200===o.status?(1===n&&i&&(i.request_code=i.origin_request_code?i.origin_request_code:f.request_code),e({status:n,data:i,error:s})):r(o)},fail:function(e){t.owlFail(e.errMsg,e.errno,p,a),r(e)}})})).catch((function(e){var r=e.message||"请求验证失败";return t.owlError(r,e.stack,"ajaxError","error"),wx.showToast({icon:"none",title:r,content:r,duration:1e3}),new Promise((function(e){e({status:0,error:{message:r,code:"121333"}})}))}))}},{key:"nextVerify",value:function(e,r){if(r&&(e||0===e)){var o=getApp().globalData.yodaPageData||{};return o.type=r,o.listIndex=e,"GROUP"!==o.category&&"MULTIPLE"!==o.category||!e&&0!==e||(t.setNextVerify(!0),wx.redirectTo({url:"./../../pages/yoda/yoda",fail:function(e){t.owlError("请求下一个验证失败",e.errMsg,"jsError","error")}})),!0}return!1}},{key:"nextPMVerify",value:function(e){var r=getApp().globalData.yodaPageData||{},o=r.env,a=r.appletsfp,n=r.options,i="./../../pages/yoda/yoda?requestCode="+e+"&env="+o+"&appletsfp="+a+"&navigate="+n.navigate+"&delta="+n.delta+"&callbackName="+n.callbackName;t.setNextVerify(!0),wx.redirectTo({url:i,fail:function(e){t.owlError("产品保护调用下一个验证失败",e.errMsg,"jsError","error")}})}},{key:"successCallback",value:(r=function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function o(a,n){try{var i=t[a](n),s=i.value}catch(e){return void r(e)}if(!i.done)return Promise.resolve(s).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(s)}("next")}))}}(e().mark((function r(o,a,n){var i,s,c,u,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i={status:1,requestCode:o,responseCode:a},s=getApp().globalData||{},c=s.YodaSuccess||"",wx.showToast({title:"验证成功",icon:"success",mask:!0,duration:1e3}),e.next=6,t.sleep(1e3);case 6:if(!t.baseCallback(n,i)){e.next=9;break}return t.owlError("执行baseCallback回调",JSON.stringify(i),"jsError","info"),e.abrupt("return");case 9:if("function"!=typeof c){e.next=13;break}return c(i),t.owlError("执行yodaSuccess 函数回调",JSON.stringify(i),"jsError","info"),e.abrupt("return");case 13:if(!c||"string"!=typeof c){e.next=18;break}return u="status=1&requestCode="+o+"&responseCode="+a,l=c+(c.includes("?")?"&"+u:"?"+u),t.navigate(l),e.abrupt("return");case 18:t.owlError("没有设置成功回调",JSON.stringify(i),"jsError","error");case 19:case"end":return e.stop()}}),r,this)}))),function(e,t,o){return r.apply(this,arguments)})},{key:"failCallback",value:function(e,r,o){var a={status:0,code:e,msg:r};if(!t.baseCallback(o,a)){var n=getApp().globalData.YodaFail||"";if("function"==typeof n)return n(a),void t.owlError("执行yodaFail 函数回调",JSON.stringify(a),"jsError","info");if(n&&"string"==typeof n){var i="status=0&code="+e+"&msg="+r,s=n+(n.includes("?")?"&"+i:"?"+i);return void t.navigate(s)}t.owlError("没有设置失败回调",JSON.stringify(a),"jsError","error")}}},{key:"catchCallback",value:function(e,t,r,o){var a=this;"face"!==o?wx.showToast({title:e,icon:"none",mask:!0,duration:1e3,complete:function(){setTimeout((function(){a.failCallback(t,e,r)}),1500)}}):this.failCallback(t,e,r)}},{key:"toComponent",value:function(e,t){var r=getApp().globalData.yodaPageData||{},o={requestCode:t,env:r.env,appletsfp:r.appletsfp};!e.Yoda&&e.selectComponent?e.selectComponent("#yoda").init(o):e.Yoda.init(o)}},{key:"errorCallback",value:function(e,r,o,a,i){var s=e.code,c=e.message,u=void 0===c?"验证异常":c,l=e.code,f=e.request_code;switch(t.owlError(u,JSON.stringify(e),"ajaxError","info"),Object.keys(n.closeStatus).forEach((function(e){Number(n.closeStatus[e])===l&&(s="jump")})),(0,n.getVerifyCodes)().forEach((function(e){Number(l)===Number(e)&&(s="none")})),s){case 121048:case 121060:case 121148:this.toComponent(a,f);break;case 121117:case 121181:this.nextPMVerify(f);break;case 121153:this.onSecondVeriry(a,o,f,a.options.env);break;case"jump":this.catchCallback(u,l,r,i);break;case"none":!function(e){wx.showToast({title:e,icon:"none",duration:1500,complete:function(){var e=setTimeout((function(){"function"==typeof o&&a&&o.bind(a)()}),1500);t.setYodaGlobalData("apitimer",e)}})}(u);break;default:this.catchCallback(u,l,r,i)}}},{key:"onSecondVeriry",value:function(e,t,r,o){var a=getApp().globalData,n=null,i=null;"function"==typeof a.YodaSuccess&&(n=a.YodaSuccess),"function"==typeof a.YodaFail&&(i=a.YodaFail),a.YodaSuccess=function(){t.bind(e)(),a.YodaSuccess=n},a.YodaFail=function(e){a.YodaFail=i,wx.showToast({title:e.msg,icon:"none"})},this.toWebView({requestCode:r,env:o,listIndex:0})}},{key:"callWebViewAndComponent",value:function(e){var t=e.status,r=e.requestCode,o=e.responseCode,a=e.code,i=e.msg,s=getApp().globalData.yodaPageData||{};t===n.callStatus.SUCCESS||o?this.successCallback(r,o,s.options):this.failCallback(a,i,s.options)}},{key:"changeVerify",value:function(){var e=getApp().globalData.yodaPageData||{};e.type=-1,"GROUP"===e.category&&(t.setNextVerify(!0),wx.redirectTo({url:"./../../pages/yoda/yoda",fail:function(e){t.owlError("切换验证方式失败",e.errMsg,"jsError","error")}}))}},{key:"toWebView",value:function(e){var r=e.requestCode,o=e.env,a=e.listIndex,n=void 0===a?0:a,i=!0,s=this;wx.navigateTo({url:"./public?requestCode="+r+"&env="+o+"&listIndex="+n,events:{someEvent:function(e){i=!1;var t={status:e.code?0:1,requestCode:e.requestCode||r,responseCode:e.responseCode,code:e.code,msg:e.msg};s.callWebViewAndComponent(t)},backEvent:function(){if(i){var e=getCurrentPages(),t=e[0]&&e[0].route&&-1!==e[0].route.indexOf("pages/yoda/yoda")||!1,o=e[1]&&e[1].route&&-1!==e[1].route.indexOf("pages/yoda/public")||!1;if(e&&t&&o){var a={status:0,requestCode:r,responseCode:"",code:"33333",msg:"主动退出验证"};s.callWebViewAndComponent(a)}else wx.navigateBack()}}},fail:function(e){t.owlError("请求public页面失败",e.errMsg,"jsError","error")}})}}],[{key:"owlSuccess",value:function(e,t,r,o){c.batch({type:r,networkCode:o.statusCode,statusCode:e||"0",responseTime:o.profile&&o.profile.responseStart-o.profile.requestStart||"0",secondCategory:"",content:"",name:t,traceid:o.header&&o.header["M-Traceid"]||"",sendBytesCount:o.profile&&o.profile.sendBytesCount||"0",receivedBytedCount:o.profile&&o.profile.receivedBytedCount||"0"})}},{key:"owlFail",value:function(e,t,r,o){c.batch({networkCode:0,statusCode:0,responseTime:0,secondCategory:e,content:t,name:r,type:o})}},{key:"owlError",value:function(e,t,r,o){c.pushError({secCategory:e,content:t,category:r,level:o})}},{key:"owlMetric",value:function(e){var t=getApp().globalData.yodaPageData||{},r=t.type,o=t.action;c.metric([{key:e,vs:[1],tvs:{action:o,type:r}}])}},{key:"navigate",value:function(e){t.setNextVerify(!0);var r=function(){wx.removeStorage({key:"yodaPageData",success:function(){return 0}}),t.owlError("navigate跳转成功",e,"jsError","info")};wx.redirectTo({url:e,success:r,fail:function(o){t.owlError("navigate页面跳转失败，尝试使用switchTab方法跳转",o.errMsg,"jsError","info"),wx.switchTab({url:e,success:r,fail:function(e){t.owlError("navigate页面失败",e.errMsg,"jsError","error")}})}})}},{key:"baseCallback",value:function(e,r){var o=getApp().globalData,a=e.callbackName;if(o&&o.yodaPageData&&delete o.yodaPageData.isVerifying,a&&"function"==typeof o[a])return o[a](r),t.owlError("执行自定义函数回调",JSON.stringify(r),"jsError","info"),!0;if(e&&"back"===e.navigate){var n=e.delta||1;return n=Number(n),wx.navigateBack({delta:n,success:function(){"function"==typeof o.YodaBackFunc&&o.YodaBackFunc(r),t.owlError("执行navigate back回调",JSON.stringify(r),"jsError","info")},fail:function(e){t.owlError("返回上一个页面失败",e.errMsg,"jsError","error")}}),!0}return!(!e||"backmp"!==e.navigate||(wx.navigateBackMiniProgram({extraData:r,fail:function(e){t.owlError("返回上一个小程序失败",e.errMsg,"jsError","error")},success:function(){"function"==typeof o.YodaBackFunc&&o.YodaBackFunc(r),t.owlError("返回上一个小程序成功",JSON.stringify(r),"jsError","info")}}),0))}},{key:"encrypt",value:function(e,t){var r=i.common.crypto.utils.utf8.toBytes(e),o=new i.common.crypto.ModeOfOperationCBX(r,[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36]),a=i.common.crypto.padding.pkcs7.pad(i.common.crypto.utils.utf8.toBytes(t)),n=o.encrypt(a);return i.common.crypto.utils.hex.fromBytes(n)}},{key:"setNextVerify",value:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],t=getApp().globalData.yodaPageData||{};t.isNextVerify=e,getApp().globalData.yodaPageData=t}},{key:"sleep",value:function(e){return new Promise((function(t){return setTimeout(t,e)}))}},{key:"setYodaGlobalData",value:function(e,t){var r=getApp().globalData.yodaPageData||{};r[e]=t,getApp().globalData.yodaPageData=r}}]),t;var r}();exports.default=u; 
 			}); 
		define("packages/mtsi/utils/config.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var _=function(){function _(_,I){for(var E=0;E<I.length;E++){var R=I[E];R.enumerable=R.enumerable||!1,R.configurable=!0,"value"in R&&(R.writable=!0),Object.defineProperty(_,R.key,R)}}return function(I,E,R){return E&&_(I.prototype,E),R&&_(I,R),I}}(),I=function(){function I(){(function(_,I){if(!(_ instanceof I))throw new TypeError("Cannot call a class as a function")})(this,I),this.yodaServer=null}return _(I,[{key:"getServer",value:function(){return getApp().globalData&&getApp().globalData.yodaUrl||"https://verify.meituan.com"}}],[{key:"getYodaServer",value:function(){return this.yodaServer||(this.yodaServer=new I),this.yodaServer}}]),I}(),E={face:[121008,121110],name:[121008],birthday:[121052,121067,121068],idcard:[121052,121008],password:[121029,121063],sms:[121008,121038],voice:[121052,121008,121054],lbs:[121052,121008],buying:[121054,121019,121008,121036]};exports.modules={1:"图片",4:"短信",18:"支付密码",40:"语音",69:"历史购买",71:"滑块",79:"地址位置",87:"手机号",89:"生日",100:"姓名",110:"身份证",117:"光线人脸",130:"推理",200:"E证通人脸验证"},exports.embedModule=[1,4,12,15,40,71],exports.feVersion="2.5.9",exports.source=13,exports.closeStatus={RISK_DEFAULT_ERROR:"121000",RISK_NO_SUCH_ACTION:"121001",RISK_COMMON_PARAMS_LOST:"121002",RISK_NO_SUCH_SCENE:"121003",RISK_USER_NOT_LOAD:"121004",RISK_PARAMS_INVALID_FORMART:"121005",RISK_NO_SUCH_METHOD:"121006",RISK_NOT_VERIFY_BY_ORDER:"121007",RISK_GET_VERIFYINFO_LIMIT:"121009",RISK_VERIFY_ERROR_TIMES_LIMIT:"121010",RISK_USER_NOT_BINDED:"121011",RISK_PARAMS_LOST:"121018",RISK_USER_RESETPWD_CODE_EXPIRE:"121036",RISK_MOBILE_NOT_EXIST:"121040",RISK_GET_VERIFY_INFO_ERROR:"121042",RISK_AUTHORIZE_CODE_FAIL:"121043",RISK_AUTHORIZE_CODE_EXPIRE:"121044",RISK_RISK_LEVEL_NOT_VALID:"121045",RISK_GET_VERIFY_CODE_CNT_REACH_LIMIT:"121046",RISK_LEVEL_DENY:"121051",RISK_VERIFY_REQUEST_TIME_OUT:"121052",RISK_FAKE_REQUEST:"121053",RISK_VOICE_SEND_TIMES_LIMIT_ONE_DAY:"121055",RISK_BOOM_PROOF_DENY:"121056",RISK_VERIFY_INFO_LOSE_EFFICACY:"121057",RISK_SLIDER_VERIFY_FAILED:"121058",RISK_GET_VERIFYINFO_TIMES_LIMIT_ONE_DAY:"121061",RISK_VERIFY_PAYPWD_USE_PAY_ERROR_LIMIT:"121064",RISK_VERIFY_ERROR_TIMES_LIMIT_ONE_DAY:"121065",RISK_KLINGON_OUT_OF_SERVICE:"121066",RISK_GET_VERIFY_INFO_ERROR_RETRY:"121067",RISK_FACE_SERVICE_ANOMALY:"121086",RISK_FACE_NO_REAL_NAME_CERTIFICATION:"121087",RISK_FACE_REQUEST_LIMIT_EXCEEDED:"121088",RISK_FACE_IDENTITY_NOT_MATCHED:"121098",RISK_FACE_POLICE_DATABASE_NOT_FOUND:"121099",RISK_FACE_VERIFY_ERROR_TIME_LIMIT:"121109",RISK_FACE_LACK_REAL_NAME:"121126",RISK_VERIFY_TASK_ERROR_OUT_OF_LIMIT:"121114",RISK_NO_AUTH:"121999"},exports.modulesInfo={1:"imageInfo",4:"smsInfo",18:"passwordInfo",40:"voiceInfo",69:"buyingInfo",71:"sliderInfo",79:"lbsInfo",87:"手机号",89:"birthdayInfo",100:"namesInfo",110:"idcardInfo",117:"faceInfo",130:"inference",200:"ecardface","-1":"groupInfo"},exports.callStatus={SUCCESS:1,FAIL:0},exports.getVerifyCodes=function(){var _=[];return Object.keys(E).forEach((function(I){_.push(E[I])})),_.join().split(",")},exports.YodaServer=I; 
 			}); 
		define("packages/mtsi/utils/format.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.formatNumber=function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:3,t=Number(e);return isNaN(t)?e||0:Number(t.toFixed(r))}; 
 			}); 
		define("packages/mtsi/utils/mprealname.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=Object.defineProperty,r=Object.getOwnPropertySymbols,t=Object.prototype.hasOwnProperty,o=Object.prototype.propertyIsEnumerable,n=function(r,t,o){return t in r?e(r,t,{enumerable:!0,configurable:!0,writable:!0,value:o}):r[t]=o},a=void 0,i=void 0,c=function(e,r,t){var o=e,n=null;return function(){var e=this,r=arguments;clearTimeout(n),n=setTimeout((function(){o.apply(e,r)}),1e3)}}((function(){a.report(),a.clearMetric()})),l=Object.defineProperty,u=Object.getOwnPropertySymbols,p=Object.prototype.hasOwnProperty,s=Object.prototype.propertyIsEnumerable,m=function(e,r,t){return r in e?l(e,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):e[r]=t},y={mpRealNameSdk:{eidStart:function(e){return function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";if(!i)try{var t={project:r||"com.sankuai.fspfepayresource.mp.realname",devMode:e,page:{sample:1,auto:!1,delay:0,sensoryIndex:!1},resource:{sample:1,delay:0,enableStatusCheck:!0},ajax:{flag:!0,duration:2e4},metric:{sample:1,combo:!1},logan:{enable:!0,version:"2.1.2"},error:{sample:1,memory:!1,formatUnhandledRejection:!0},ignoreList:{ajax:["catdot.dianping.com/broker-service/api/metric","report.meituan.com","postreport.meituan.com"],resource:["m.dianping.com/mtnb/api/statistics"]},onErrorPush:function(e){return-1!==["error"].indexOf(e.level)&&-1!==["jsError"].indexOf(e.category)&&e.rowNum&&e.colNum&&(e.sec_category=e.sec_category+"@"+e.rowNum+":"+e.colNum),e},onBatchPush:function(e){return e&&"resourceError"===e.firstCategory&&(e.secondCategory=e.type+":"+e.resourceUrl),!0}},o=getApp(),n=o&&o.owl;i=new n.OWL(t),a=i&&i.newMetric(),i&&i.resetPv()}catch(e){}}("prod"!==e.runtime),function(e){var l=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},u=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1;a||(a=i&&i.newMetric()),a&&"string"==typeof e&&(a.setTags(function(e,a){for(var i in a||(a={}))t.call(a,i)&&n(e,i,a[i]);if(r){var c=!0,l=!1,u=void 0;try{for(var p,s=r(a)[Symbol.iterator]();!(c=(p=s.next()).done);c=!0){i=p.value;o.call(a,i)&&n(e,i,a[i])}}catch(e){l=!0,u=e}finally{try{!c&&s.return&&s.return()}finally{if(l)throw u}}}return e}({},l)),a.setMetric(e,u),c())}("mp-real-name-eidinit",function(e,r){for(var t in r||(r={}))p.call(r,t)&&m(e,t,r[t]);if(u){var o=!0,n=!1,a=void 0;try{for(var i,c=u(r)[Symbol.iterator]();!(o=(i=c.next()).done);o=!0){t=i.value;s.call(r,t)&&m(e,t,r[t])}}catch(e){n=!0,a=e}finally{try{!o&&c.return&&c.return()}finally{if(n)throw a}}}return e}({},e)),f(),new Promise((function(e,r){e("")}))}}};module.exports=y; 
 			}); 
		define("packages/mtsi/utils/union.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.common=exports.fenvp=void 0;var o=e(require("./../component/sdk/fenvp.min.js")),n=e(require("./../component/sdk/common.min.js"));exports.fenvp=o.default,exports.common=n.default; 
 			}); 
		define("packages/mtsi/utils/yodaOwl.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/typeof");Object.defineProperty(exports,"__esModule",{value:!0});var t="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(t){return e(t)}:function(t){return t&&"function"==typeof Symbol&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":e(t)},r=function(){function e(e,t){for(var r=0;r<t.length;r++){var o=t[r];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(t,r,o){return r&&e(t.prototype,r),o&&e(t,o),t}}(),o=function(){function e(){var t=this;(function(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")})(this,e),this.project="com.sankuai.yoda.mp.sdk",this.sdk="2.0.15",wx.getSystemInfo({success:function(e){t.os=e.platform||"",t.version=e.version,t.SDKVersion=e.SDKVersion,t.system=e.system,t.network=e.wifiEnabled?"wifi":"4G"}}),wx.onError&&wx.onError(e.globaError)}return r(e,[{key:"init",value:function(t,r){var o=getApp().globalData&&getApp().globalData.yodaPageData||{};this.unionId=t||o.request_code,this.url=e.getOrigin(r)}},{key:"getQueryParameters",value:function(){return"v=1&sdk="+this.sdk+"&p="+this.project}},{key:"getBody",value:function(){var t=this.project,r=this.SDKVersion,o=this.version,n=this.network,i=this.os,a=void 0===i?"":i,s=this.unionId,u=e.getContainer(),c="ios"===a.toLowerCase()?"iOS":"Android";return{p:t,pvId:e.getPage().__wxExparserNodeId__,mpLibVer:r,mpVer:o,network:"wifi"===n?"wifi":"4G",os:c,container:u,unionId:s}}},{key:"pushError",value:function(r){var o=r.secCategory,n=r.content,i=r.category,a=void 0===i?"jsError":i,s=r.level,u=void 0===s?"error":s,c=r.tags,p=this.url+"/mp/api/log?"+this.getQueryParameters(),l={wxAppVersion:this.version,wxVersion:this.version,wxLibVersion:this.SDKVersion};c&&"object"===(void 0===c?"undefined":t(c))&&Object.keys(c).forEach((function(e){Object.prototype.hasOwnProperty.call(c,e)&&(l[e]=c[e])}));var g=[{content:n,dynamicMetrics:l,level:u,container:e.getContainer(),dump:"",eventTs:Date.now(),name:o,network:this.network,os:this.os||"",p:this.project,pageUrl:e.getPage().route,type:a,unionId:this.unionId}],y=this.getBody();y.logs=g,e.request(p,"POST",y)}},{key:"pv",value:function(t){var r=this.url+"/mp/api/pv?"+this.getQueryParameters(),o=this.getBody();o.ts=Date.now(),o.pageUrl=e.getPage().route+"/type"+t,o.catgs={},o.dump="",e.request(r,"POST",o)}},{key:"batch",value:function(t){var r=t.networkCode,o=t.statusCode,n=t.responseTime,i=t.secondCategory,a=void 0===i?"timeout":i,s=t.content,u=t.name,c=t.type,p=void 0===c?"":c,l=t.traceid,g=void 0===l?"":l,y=t.sendBytesCount,d=void 0===y?0:y,f=t.receivedBytedCount,v=void 0===f?0:f,m=this.url+"/mp/api/batch?"+this.getQueryParameters(),h=this.getBody();h.requests=[{content:s,traceid:g,code:r+"|"+o,connectType:"https",ctags:{},dump:"",firCate:"ajaxError",p:this.project,pageUrl:e.getPage().route+"/type"+p,reqByte:d,resByte:v,resTime:n,resUrl:u,secCate:a,subs:[0,0,0,0,0,0,0,0,0,0,0],ts:Date.now(),type:"api"}],e.request(m,"POST",h)}},{key:"metric",value:function(t,r){var o=this.url+"/api/metric?"+this.getQueryParameters();e.request(o,"POST",{data:{kvs:t,tags:r,ts:Date.now()}})}}],[{key:"getInstance",value:function(){return e.instance||(e.instance=new e),e.instance}},{key:"getOrigin",value:function(e){return"test"===e?"https://catfront.51ping.com":"https://catfront.dianping.com"}},{key:"getPage",value:function(){var e=getCurrentPages();return e&&e.length>0?e[e.length-1]:{route:""}}},{key:"request",value:function(e,t,r){wx.request({url:e,data:r,method:t})}},{key:"getContainer",value:function(){return"undefined"!=typeof mmp?"mmp":"undefined"!=typeof wx&&"function"==typeof wx.getSystemInfo?"miniProgram":"Unknown"}},{key:"globaError",value:function(t){var r=e.getPage().route;if(-1!==r.indexOf("yoda")||-1!==r.indexOf("pages/yoda/yoda")){var o=t.toString(),n="other global error";n=o.indexOf("MiniProgramError")>-1?(o.replace("MiniProgramError","").split("\n")[1]||"mp global error").trim():(o.replace("thirdScriptError","").split(";")[0]||"other global error").replace(/\t|\n/g,"").trim(),e.getInstance().pushError({content:o,secCategory:n,level:"error"})}}}]),e}();o.instance=null,exports.default=o; 
 			}); 
		__wxRoute = 'packages/mtsi/component/image/image';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/mtsi/component/image/image.js';	define("packages/mtsi/component/image/image.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t=require("./imageAPI.js"),a=(e=t)&&e.__esModule?e:{default:e},i=require("./../../utils/union.js"),s=void 0;Component({options:{multipleSlots:!1},properties:{title:{type:String,value:"请输入图片中的内容"},placeholder:{type:String,value:"请输入验证码"},verifyText:{type:String,value:"验证"}},props:{title:"请输入图片中的内容",placeholder:"请输入验证码",verifyText:"验证",imageevent:function(e){}},externalClasses:["yoda-class-bg","yoda-class-input","yoda-class-btn"],data:{isShow:"none",isShowHelp:"none",imgsrc:"",placeholder:"",value:"",fp:"",timestamp:0},methods:{hideImage:function(){this.setData({isShow:"none"})},showImage:function(e){var t=this,n=e.requestCode,o=e.appletsfp,p=e.isPage,l=e.helpUrl;i.fenvp.e(),s=new a.default,o&&this.setData({appletsfp:o});var r=getApp().globalData.yoda_component_data;this.initData({requestCode:n,appletsfp:o,data:r,isPage:p,helpUrl:l});var d=!!wx.mtShare;("undefined"!=typeof mmp||d)&&wx.getRiskControlFingerprint({success:function(e){var a=e.fingerprint;t.setData({fp:a})}})},initData:function(e){var t=e.requestCode,a=e.appletsfp,i=e.data,s=e.isPage,n=e.helpUrl;this.setData({data:i,requestCode:t,imgsrc:getApp().globalData.yodaUrl+"/v2/captcha?request_code="+t+"&action="+i.action+"&captchaHash="+Number(new Date),opacity:.5,plain:!0,isShow:"block",timestamp:i.timestamp,appletsfp:a,isPage:s,helpUrl:n})},bindImgVerify:function(){s.bindImgVerify(this.data,this)},bingUpdateImg:function(){s.changeImage(this)},bindImgCodeInput:function(e){var t=e.detail.value;s.bindImgCodeInput(t,this)},bindblurCode:function(e){this.bindImgCodeInput(e)},bingimgClose:function(){this.setData({isShow:"none",value:""}),this.triggerEvent?this.triggerEvent("imageevent",{status:0,code:"10204",msg:"主动关闭图片验证"},{bubbles:!0,composed:!0}):this.props.imageevent({status:0,code:"10204",msg:"主动关闭图片验证"})},bindimgHelp:function(){var e=this.data,t=e.requestCode,a=e.helpUrl,i="../../pages/yoda/public?type=help&requestCode="+t;a&&(i=a+"?type=help&requestCode="+t),wx.navigateTo({url:i})},changeVerify:function(){s.changeVerify()}}}); 
 			}); 	require("packages/mtsi/component/image/image.js");
 		__wxRoute = 'packages/mtsi/component/inference/inference';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/mtsi/component/inference/inference.js';	define("packages/mtsi/component/inference/inference.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var n=e(require("./inferenceSDK.js")),s=require("./../../utils/union.js"),r=require("./../../utils/format.js"),a=e(require("./../../utils/yodaOwl.js")).default.getInstance(),o=new n.default,i={options:{},properties:{style:{type:String}},props:{onInferenceevent:function(e){}},data:{isShow:"none",isShowHelp:"none",requestCode:"xxxx",type:"",action:"login",imgurl:"",titleUrl:"",cn:0,msgType:3,helpIcon:"https://s3plus.meituan.net/v1/mss_f231eb419c414559a1837748d11d4312/yoda-resources/mp_help.png",refreshIcon:"https://s3plus.meituan.net/v1/mss_f231eb419c414559a1837748d11d4312/yoda-resources/inference/refresh.png",closeIcon:"https://s3plus.meituan.net/v1/mss_f231eb419c414559a1837748d11d4312/yoda-resources/inference/close.png",sendStatus:0,ids:[],max:10,styleBag:{},textSeq:Array.from({length:9}).map((function(e,t){return t+1})),timestamp:0},externalClasses:["inference-wrapper"],methods:{init:function(){var e="undefined"!=typeof my?my.createSelectorQuery():this.createSelectorQuery(),t=[],n=[];e.select("#yoda-inference").boundingClientRect().select("#yoda-inference >>> #yoda-img").boundingClientRect().exec((function(e){var s=wx.getSystemInfoSync(),a=s.screenWidth>s.screenHeight?"v":"h";t.push([e[0].width,e[0].height]),n.push([(0,r.formatNumber)(e[0].left),(0,r.formatNumber)(e[0].top)]),t.push([e[1].width,e[1].height]),n.push([(0,r.formatNumber)(e[1].left),(0,r.formatNumber)(e[1].top)]),o.initSDK(t,n,a)}))},onwxstap:function(e){var n=this;("undefined"!=typeof my?my.createSelectorQuery():this.createSelectorQuery()).select("#yoda-inference >>> .content-wrap").boundingClientRect().exec((function(s){var r=s[0],a=n.data,o=a.ids,i=a.cn,c=e.touches[0]||e.changedTouches[0],u=c.pageX,p=c.pageY,f=u-10-r.left,l=p-10-r.top,d=o.length+1;d<=i&&(n.setData(t({},"styleBag."+d,"left:"+f+"px;top:"+l+"px;display:block;")),o.push(d),n.setData({ids:o}))}))},onwxscancel:function(e){for(var n=this.data.ids,s=e.currentTarget.dataset.id,r=s-1,a=n.length-r,o=s;o<=n.length;o++)this.setData(t({},"styleBag."+o,"display:none;"));n.splice(r,a),this.setData({ids:n})},propObserver:function(){for(var e=this.data.ids,n=1;n<=e.length;n++)this.setData(t({},"styleBag."+n,"display:none;"));e.splice(0),this.setData({ids:e})},showInference:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=t.requestCode,r=t.appletsfp,i=t.isPage,c=t.helpUrl;s.fenvp.e();var u=this;this.yodaUrl=getApp().globalData.yodaUrl||"https://verify.meituan.com";var p=!!wx.mtShare,f=wx.getSystemInfoSync().SDKVersion;if("undefined"!=typeof mmp||p||"undefined"!=typeof my||f&&u.compareVersion(f,"2.11.0")>=0){o.firstInit(),u.setData({msgType:3,isShow:"block"});var l=getApp().globalData.yoda_component_data;u.initData({requestCode:n,appletsfp:r,data:l,isPage:i,helpUrl:c}),("undefined"!=typeof mmp||p)&&wx.getRiskControlFingerprint({success:function(t){var n=t.fingerprint;e.setData({fp:n})},fail:function(e){a.pushError({secCategory:"wx.getRiskControlFingerprint fail",content:JSON.stringify(e),category:"jsError",level:"error"})}})}else wx.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试。"}),a.pushError({secCategory:"推理验证小程序版本过低"+f,content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试",category:"jsError",level:"warn"})},initData:function(e){var t=e.requestCode,n=e.appletsfp,s=e.data,r=e.isPage,a=e.helpUrl;this.setData({category:s.category,action:s.action,type:s.type,listIndex:s.listIndex,timestamp:s.timestamp,requestCode:t,appletsfp:n,isPage:r,helpUrl:a}),this.info()},info:function(){var e=this;wx.showLoading({title:"加载中...",content:"加载中..."});var t=this;setTimeout((function(){e.propObserver()}),0),o.info(this.data).then((function(n){var s=n.status,r=n.error,a=n.data;if(1===s){var i=a.prompt,c=i.items[1]||"",u=i.cn,p=i.items[0],f=i.message;o.resetPoint(0);var l=3;c&&(l=-1,e.setData({titleUrl:t.base64ToImage(c)})),p&&e.setData({imgurl:t.base64ToImage(p)}),e.setData({message:f,cn:u,msgType:l,rotateClass:"",sendStatus:0}),t.init()}else{var d=r.code,h=r.message,g=0;121038===d&&(g=2),t.setData({errorMsg:h,msgType:g,rotateClass:"",sendStatus:0}),setTimeout((function(){t.verifyFail(r)}),2e3)}wx.hideLoading()})).catch((function(e){wx.hideLoading(),t.setData({errorMsg:"请求验证信息异常",msgType:0,rotateClass:""}),setTimeout((function(){t.verifyFail({code:"00104",message:"请求验证信息异常"})}),2e3)}))},verify:function(){var e=this,t=this.isPage,n=this.helpUrl;wx.showLoading({title:"验证中...",content:"验证中..."});var r=s.common.encrypt(s.fenvp.c(),this.data.requestCode);o.verify(this.data,r).then((function(r){var a=r.status,o=r.data,i=r.error;if(wx.hideLoading(),1===a)e.setData({msgType:1}),setTimeout((function(){e.propObserver(),e.verifySuccess(o)}),1e3);else{var c=i.code,u=i.message;setTimeout((function(){e.setData({errorMsg:u,msgType:0,sendStatus:1})}),0),121056===c&&(t||n)||121079===c?(s.fenvp.e(),e.setData({isShowHelp:t||n?"block":"none"}),setTimeout((function(){e.info()}),1e3)):setTimeout((function(){e.propObserver(),e.verifyFail(i)}),2e3)}})).catch((function(){wx.hideLoading(),e.setData({errorMsg:"验证请求网络异常",msgType:0}),setTimeout((function(){e.propObserver();e.verifyFail({code:"00103",message:"验证请求网络异常"})}),2e3)}))},verifySuccess:function(e){var t=this,n=e?e.response_code:"",s=e?e.nextVerifyMethodId:"",r=e&&e.origin_request_code?e.origin_request_code:t.data.requestCode;wx.showToast({title:"验证成功",content:"验证成功",complete:function(){var e={status:1,requestCode:r,responseCode:n,nextVerifyMethodId:s};t.triggerEvent?t.triggerEvent("inferenceevent",e,{bubbles:!0,composed:!0}):t.props.onInferenceevent(e),t.setData({isShow:"none"})}})},verifyFail:function(e){this.setData({isShow:"none"});var t={status:0,code:e.code,msg:e.message,requestCode:e.request_code};this.triggerEvent?this.triggerEvent("inferenceevent",t,{bubbles:!0,composed:!0}):this.props.onInferenceevent(t)},onHelp:function(){var e=this.data,t=e.requestCode,n=e.helpUrl,s="../../pages/yoda/public?type=help&requestCode="+t;n&&(s=n+"?type=help&requestCode="+t),wx.navigateTo({url:s,fail:function(e){a.pushError({secCategory:"请求帮助页面_not_found",content:e.errMsg,category:"jsError",level:"error"})}})},onrefresh:function(){0===this.data.sendStatus&&(this.setData({sendStatus:1}),this.setData({rotateClass:"animation-rotate"}),this.info())},onclose:function(){this.propObserver();this.verifyFail({code:"10204",message:"主动关闭验证流程"})},oncancel:function(e){var t=e.currentTarget.dataset.id-1;o.resetPoint(t)},nextSubmit:function(){var e=this,t=e.data.requestCode;setTimeout((function(){var n=o.getbv(t);e.setData({bv:n}),e.verify()}),10)},ontouchstart:function(e){o.canvasTouchstart(e)},ontouchend:function(e){var t=this,n=t.data.cn;setTimeout((function(){o.canvasTouchend(e,n,t.nextSubmit.bind(t))}),50)},onGlobaTouchstart:function(e){o.globaTouchstart(e)},onGlobaTouchend:function(e){o.globaTouchend(e)},base64ToImage:function(e){return"data:image/png;base64,"+e},compareVersion:function(e,t){for(var n=e.split("."),s=t.split("."),r=Math.max(n.length,s.length);n.length<r;)n.push("0");for(;s.length<r;)s.push("0");for(var a=0;a<r;a++){var o=parseInt(n[a],10),i=parseInt(s[a],10);if(o>i)return 1;if(o<i)return-1}return 0},changeVerify:function(){o.changeVerify()}}};Component(i); 
 			}); 	require("packages/mtsi/component/inference/inference.js");
 		__wxRoute = 'packages/mtsi/component/slider/slider';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/mtsi/component/slider/slider.js';	define("packages/mtsi/component/slider/slider.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("./sliderSDK.js")),i=require("./../../utils/union.js"),a=new(e(require("./../../utils/api.js")).default);Component({properties:{title:{type:String,value:"滑块验证"},imgTitle:{type:String,value:"请输入图片中的内容"},imgButton:{type:String,value:"验证"}},props:{title:"滑块验证",imgTitle:"请输入图片中的内容",imgButton:"验证",onSliderevent:function(e){}},data:{isShow:"none",isShowHelp:"none"},methods:{showSlider:function(e){var t=this,a=e.requestCode,s=e.appletsfp,n=e.isPage,o=e.helpUrl;i.fenvp.e();var d=getApp().globalData.yoda_component_data;this.initData({requestCode:a,appletsfp:s,data:d,isPage:n,helpUrl:o}),getApp().$yodaSliderPage=this,wx.mtShare&&wx.getRiskControlFingerprint({success:function(e){var i=e.fingerprint;t.setData({fp:i})}});var r=wx.createAnimation({transformOrigin:"50% 50%",duration:500,timingFunction:"ease",delay:0});this.animation=r},initData:function(e){var i=e.requestCode,a=e.appletsfp,s=e.data,n=e.isPage,o=e.helpUrl,d=new t.default({requestCode:i,pageData:{data:s},appletsfp:a});this.setData({sdk:d,isPage:n,helpUrl:o,moveWidth:0,codeImage:"",requestCode:i,sliderCode:"",isShow:"block",validStep:"slider",slideStatusClass:"",animationData:{},appletsfp:a,pageData:{data:s}})},sliderTouchStart:function(e){this.data.sdk.sliderTouchStart(e)},sliderTouchMove:function(e){var t=this.data.sdk.sliderTouchMove(e),i=t.deltaX,a="";t.isDone&&(a="slider-boxLoading"),this.setData({moveWidth:i,slideStatusClass:a})},sliderTouchEnd:function(){var e=this.data,t=e.sdk,a=e.requestCode,s=t.isDone;if(t.sliderTouchEnd(),s){wx.showLoading({title:"验证中...",content:"验证中..."});var n=i.common.encrypt(i.fenvp.c(),a);this.setData({fc:n,slideStatusClass:"slider-boxLoading"}),t.slidEnd()}else this.setData({moveWidth:0})},sliderClose:function(){this.setData({isShow:"none"}),this.triggerEvent?this.triggerEvent("sliderevent",{status:0,code:"10204",msg:"主动关闭验证"},{bubbles:!0,composed:!0}):this.props.onSliderevent({status:0,code:"10204",msg:"主动关闭验证"})},sliderHelp:function(){var e=this.data,t=e.requestCode,i=e.helpUrl,a="../../pages/yoda/public?type=help&requestCode="+t;i&&(a=i+"?type=help&requestCode="+t),wx.navigateTo({url:a})},sliderValideCode:function(){var e=this.data,a=e.sliderCode,s=e.pageData,n=e.fp,o=e.appletsfp,d=e.sdk.requestCode,r=i.common.encrypt(i.fenvp.c(),d);t.default.verifyCode({captchacode:a,action:s.data.action,id:1,requestCode:d,fingerprint:n,appletsfp:o,listIndex:s.data.listIndex,d:r,timesTamp:s.data.timestamp})},sliderValideCodeInput:function(e){this.setData({sliderCode:e.detail.value})},bindSliderInputFocus:function(){this.animation.top(200).step();var e=this.animation.export();this.setData({animationData:e})},bingSliderInputBlur:function(e){this.animation.top(300).step();var t=this.animation.export();this.setData({animationData:t,sliderCode:e.detail.value})},changeVerify:function(){a.changeVerify({})}}}); 
 			}); 	require("packages/mtsi/component/slider/slider.js");
 		__wxRoute = 'packages/mtsi/component/yoda/yoda';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/mtsi/component/yoda/yoda.js';	define("packages/mtsi/component/yoda/yoda.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("./../../utils/config.js"),a=require("./../../utils/union.js"),s=e(require("./../../utils/api.js")),n=e(require("./../../utils/yodaOwl.js")),i=new s.default,o=n.default.getInstance();Component({properties:{},props:{onYodaevent:function(e){}},data:{isShow:!1,isPage:!1,showWebview:!1,url:"",marginTop:100,marginLeft:50,env:"",yodaCanvas:"",yodawebGl:""},ready:function(){var e=this;this.triggerEvent("yodaready");var t=!!wx.mtShare;setTimeout((function(){e.createSelectorQuery().select("#yoda_canvas").fields({node:!0,size:!0}).exec((function(e){e[0]&&!t&&a.fenvp.d(e)}))}),0),setTimeout((function(){e.createSelectorQuery().select("#yoda_webgl").fields({node:!0,size:!0}).exec((function(e){e[0]&&!t&&a.fenvp.b(e)}))}),0)},methods:{imageRef:function(e){this.Image=e},sliderRef:function(e){this.Slider=e},inferenceRef:function(e){this.Inference=e},init:function(e){var t=this,s=e.requestCode,n=e.appletsfp,i=e.env,r=e.isPage,l=e.helpUrl;o.init(s,i),a.fenvp.a(),this.setData({isShow:!0,isPage:r,requestCode:s,appletsfp:n,env:i,helpUrl:l},(function(){switch(!t.Image&&t.selectComponent&&(t.Image=t.selectComponent("#image")),!t.Slider&&t.selectComponent&&(t.Slider=t.selectComponent("#slider")),!t.Inference&&t.selectComponent&&(t.Inference=t.selectComponent("#inference"),wx.getSystemInfo({success:function(e){var a=(e.windowWidth-284)/2,s=(e.windowHeight-250)/2;t.setData({marginLeft:a,marginTop:s})}})),t.yodaUrl="https://verify.meituan.com",i){case"staging":t.yodaUrl="https://verify.inf.st.meituan.com";break;case"test":t.yodaUrl="https://verify.inf.test.meituan.com";break;case"dev":t.yodaUrl="https://verify.inf.dev.meituan.com"}getApp().globalData||(getApp().globalData={}),getApp().globalData.yodaUrl=t.yodaUrl;var e=t;if(r){var a=getApp().globalData.yodaPageData;a.isPage=!0,e.setStorage({data:a,requestCode:s,appletsfp:n,env:i})}else t.fetchPageData(s,n,i)}))},fetchPageData:function(e,t,a){var s=this;i.getPageData(e,2).then((function(n){var i=n.status,o=n.error,r=n.data;0===i?s.failBack(o.code,o.msg):(r.isPage=!1,r.requestCode=e,s.setStorage({data:r,requestCode:e,appletsfp:t,env:a}))})).catch((function(e){s.failBack(999014,"接口异常:"+e.message)}))},setStorage:function(e){var t=e.data,a=e.requestCode,s=e.appletsfp,n=e.env,i=this;if(i.setData({isPage:t.isPage,listIndex:t.listIndex||0}),getApp().globalData.yoda_component_data=t,this.setData({type:Number(t.type),requestCode:a,appletsfp:s}),t.type)i.loadComponent({type:Number(t.type),requestCode:a,appletsfp:s,env:n});else{var o=t.riskLevel.split("|"),r=[];o.forEach((function(e){r.push(e.split(","))})),t.type=r[t.defaultIndex||0][0],t.riskGroup=r,t.listIndex=t.defaultIndex||0,i.loadComponent({type:Number(t.type),requestCode:a,appletsfp:s,env:n})}},loadComponent:function(e){var t=e.type,a=e.requestCode,s=e.appletsfp,n=e.env,i=this.data.helpUrl,r=this.data.isPage;switch(o.pv("/component_"+t),t){case 1:this.Image.showImage({requestCode:a,appletsfp:s,isPage:r,helpUrl:i});break;case 71:this.Slider.showSlider({requestCode:a,appletsfp:s,isPage:r,helpUrl:i});break;case 130:this.Inference.showInference({requestCode:a,appletsfp:s,isPage:r,helpUrl:i});break;default:this.toHtml(a,n)}},toHtml:function(e,t){var a=["requestCode="+e,"succCallbackKNBFun=mp_call","env="+t];a=a.join("&");var s=({staging:"https://verify.inf.st.meituan.com",dev:"https://verify.inf.dev.meituan.com",test:"https://verify.inf.test.meituan.com"}[t]||"https://verify.meituan.com")+"/v2/app/general_page?"+a;this.setData({showWebview:!0,url:s})},onPostMessage:function(e){var t=e.detail.data,a=t[t.length-1];if(a.requestCode&&a.responseCode)this.successBack(a.requestCode,a.responseCode);else{var s=a.code||"101303",n=a.msg||"小程序验证调用H5页面验证失败";this.failBack(s,n)}},failBack:function(e,a){var s=this;wx.showToast({icon:"none",title:a,content:a,complete:function(){s.triggerEvent?s.triggerEvent("yodaevent",{status:t.callStatus.FAIL,code:e,msg:a},{bubbles:!0,composed:!0}):s.props.onYodaevent({status:t.callStatus.FAIL,code:e,msg:a})}})},successBack:function(e,a){this.triggerEvent?this.triggerEvent("yodaevent",{status:t.callStatus.SUCCESS,requestCode:e,responseCode:a},{bubbles:!0,composed:!0}):this.props.onYodaevent({status:t.callStatus.SUCCESS,requestCode:e,responseCode:a})},yodaCallEvent:function(e){var t=e.detail||e,a=t.status;1===a&&this.verifyOk(t),0===a&&this.verifyFail(t)},verifyOk:function(e){var t=e.nextVerifyMethodId;if(t)this.nextVerify(t);else{var a=e.requestCode,s=e.responseCode;this.successBack(a,s)}},verifyFail:function(e){var t=e.code,a=e.msg,s=e.requestCode;s?this.nextPage(s):this.failBack(t,a)},nextPage:function(e){var t=this.data,a=t.appletsfp,s=t.isPage,n=t.env;s?i.nextPMVerify(e):this.fetchPageData(e,a,n)},nextVerify:function(e){var t=this.data,a=t.requestCode,s=t.appletsfp,n=t.isPage,o=t.listIndex,r=t.env;n?i.nextVerify(o,e):this.loadComponent({type:Number(e),requestCode:a,appletsfp:s,env:r})}}}); 
 			}); 	require("packages/mtsi/component/yoda/yoda.js");
 		__wxRoute = 'packages/mtsi/pages/yoda/yoda';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/mtsi/pages/yoda/yoda.js';	define("packages/mtsi/pages/yoda/yoda.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/typeof");function a(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0}),exports.yodaUrl=void 0;var t="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(a){return e(a)}:function(a){return a&&"function"==typeof Symbol&&a.constructor===Symbol&&a!==Symbol.prototype?"symbol":e(a)},i=a(require("../sms/sms.js")),s=a(require("./../voice/voice.js")),o=a(require("./../lbs/lbs.js")),n=a(require("./../buying/buying.js")),r=a(require("./../group/group.js")),c=a(require("./../names/names.js")),l=a(require("./../birthday/birthday.js")),d=a(require("./../password/password.js")),u=a(require("../ecard/ecard.js")),f=a(require("../../utils/api.js")),p=require("../../utils/config.js"),g=a(require("../../utils/yodaOwl.js")),y=new f.default,b=g.default.getInstance(),m=exports.yodaUrl=function(e,a){var t={staging:"https://verify.inf.st.meituan.com",test:"https://"+(a?a+"-sl-":"")+"verify.inf.test.meituan.com",default:"https://verify.meituan.com"},i=t[e]||t.default;return getApp().globalData||(getApp().globalData={}),getApp().globalData.yodaUrl=i,i};Page({data:{show:0,bgcolor:"#FFFFFF",isOpenAccessibility:!1,isAlert:!1,alertText:""},onShow:function(){var e=getApp().globalData.yodaPageData||{};e.isVerifying&&"200"===e.type&&this.yodaCardVerify&&this.yodaCardVerify(),delete e.isVerifying},onReady:function(){var e=this;"function"==typeof wx.checkIsOpenAccessibility&&wx.canIUse("checkIsOpenAccessibility.success.open")&&"function"==typeof wx.getDeviceInfo&&wx.canIUse("getDeviceInfo.return.brand")&&wx.checkIsOpenAccessibility({success:function(a){var t=wx.getDeviceInfo();e.setData({isOpenAccessibility:a.open&&"iPhone"===t.brand})},fail:function(){}})},yodaRef:function(e){this.Yoda=e},onLoad:function(e){var a=this,i=e.requestCode,s=e.navigate,o=e.delta,n=e.env,r=e.appletsfp,c=e.callbackName,l=e.swimlane,d=e.needJumpPage;n&&m(n,l),b.init(i,n);var u=!!wx.mtShare;if(this.setData({isMMP:u}),i)y.getPageData(i,1).then((function(e){var t=e.status,i=e.data;if(0===t){var l=e.error;wx.showToast({icon:"none",title:"系统状态异常",content:"系统状态异常",complete:function(){var e={navigate:s,delta:o,callbackName:c};setTimeout((function(){y.failCallback(l.code,l.message,e)}),1500)}})}else{var u=i.riskLevel.split("|"),f=[];u.forEach((function(e){f.push(e.split(","))})),1===f.length?i.type=f[0][0]:f.length>1&&(i.type=-1),i.listIndex=i.listIndex||0,"GROUP"!==i.category&&"MULTIPLE"!==i.category||(i.riskNameGroup=JSON.parse(i.riskLevelInfo),f[0].forEach((function(e){p.modules[e]||(i.type=-2)}))),i.riskGroup=f,a.setData({show:Number(i.type)}),i.env=n,i.appletsfp=r,i.options={needJumpPage:d,navigate:s,delta:o,callbackName:c},a.setPageStore(i)}})).catch((function(e){wx.showToast({title:"pageData请求异常",content:"pageData请求异常",icon:"none",duration:3e3})}));else{var g=getApp().globalData.yodaPageData;g&&(g.listIndex=g.listIndex||0,"GROUP"!==g.category&&"MULTIPLE"!==g.category||g.riskGroup[0].forEach((function(e){p.modules[e]||(g.type=-2)})),a.setData({show:Number(g.type)}),a.setPageStore(g))}var h=getApp().globalData||{};f.default.owlError("验证初始化",JSON.stringify({requestCode:i,navigate:s,callbackName:c,yodaSuccess:t(h.yodaSuccess),yodaFail:t(h.yodaFail),callback:t(h[c])}),"jsError","info")},onUnload:function(e){var a=getApp().globalData.yodaPageData||{},t=getApp().globalData.YodaUnload;a.apitimer&&clearTimeout(a.apitimer),"function"!=typeof t||a.isNextVerify||t(e),f.default.setNextVerify(!1)},onHide:function(){var e=getApp().globalData.yodaPageData||{};e.apitimer&&clearTimeout(e.apitimer)},showAlert:function(e){var a=this;setTimeout((function(){a.setData({isAlert:!0,alertText:e})}),500),setTimeout((function(){a.setData({isAlert:!1,alertText:""})}),2e3)},setPageStore:function(e){var a={data:e};getApp().globalData.yodaPageData=e,this.gotoYodaPage(Number(e.type),a)},gotoYodaPage:function(e,a){var t=this,f=a.data.request_code,p=a.data.env,g=a.data.appletsfp||"";switch(!this.Yoda&&this.selectComponent&&(t.Yoda=this.selectComponent("#yoda")),b.pv(e),e){case-1:Object.keys(r.default).forEach((function(e){"data"===e?Object.assign(t.data,r.default.data):t[e]=r.default[e]})),t.initGroupSDK(a);break;case 4:Object.keys(i.default).forEach((function(e){"data"===e?Object.assign(t.data,i.default.data):t[e]=i.default[e]})),t.initSmsSDK(a);break;case 18:Object.keys(d.default).forEach((function(e){"data"===e?Object.assign(t.data,d.default.data):t[e]=d.default[e]})),t.initPasswordSDK(a);break;case 40:Object.keys(s.default).forEach((function(e){"data"===e?Object.assign(t.data,s.default.data):t[e]=s.default[e]})),t.initVoiceSDK(a);break;case 69:Object.keys(n.default).forEach((function(e){"data"===e?Object.assign(t.data,n.default.data):t[e]=n.default[e]})),t.initBuyingSDK(a);break;case 79:Object.keys(o.default).forEach((function(e){"data"===e?Object.assign(t.data,o.default.data):t[e]=o.default[e]})),t.initLbsSDK(a);break;case 89:Object.keys(l.default).forEach((function(e){"data"===e?Object.assign(t.data,l.default.data):t[e]=l.default[e]})),t.initBirthdaySDK(a);break;case 100:Object.keys(c.default).forEach((function(e){"data"===e?Object.assign(t.data,c.default.data):t[e]=c.default[e]})),t.initNamesSDK(a);break;case 200:Object.keys(u.default).forEach((function(e){"data"===e?Object.assign(t.data,c.default.data):t[e]=u.default[e]})),t.initRealNameSDK(a);break;case 1:case 71:t.Yoda.init({requestCode:f,env:p,appletsfp:g,isPage:!0});break;default:y.toWebView({requestCode:f,env:p,listIndex:a.data.listIndex})}},yodaEvent:function(e){var a=e;e.detail&&(a=e.detail);var t=a,i=t.status,s=t.responseCode,o=t.requestCode,n=t.code,r=t.msg;y.callWebViewAndComponent({status:i,requestCode:o,responseCode:s,code:n,msg:r}),this.setData({bgcolor:"#FFFFFF"})}}); 
 			}); 	require("packages/mtsi/pages/yoda/yoda.js");
 		__wxRoute = 'packages/mtsi/pages/yoda/public';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/mtsi/pages/yoda/public.js';	define("packages/mtsi/pages/yoda/public.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e,t=require("../../utils/yodaOwl.js"),n=((e=t)&&e.__esModule?e:{default:e}).default.getInstance();Page({data:{url:""},onUnload:function(){try{this.getOpenerEventChannel().emit("backEvent",{})}catch(e){n.pushError({secCategory:"getOpenerEventChannel backEvent fail",content:JSON.stringify(e),category:"jsError",level:"error"})}},onLoad:function(e){if(e.responseCode)n.init(e.requestCode,e.env),n.pv(""),"help"===e.type&&this.setData({url:"https://verify.meituan.com/feedback/manmachine/#/?requestCode="+e.requestCode});else if("face"===e.type)this.setData({url:"https://rules-center.meituan.com/m/detail/guize/2"});else if(e.requestCode){var t=e.env||"",r=["requestCode="+e.requestCode,"succCallbackKNBFun=mp_call","env="+t,"listIndex="+(e.listIndex||0)];r=r.join("&");var a=({staging:"https://verify.inf.st.meituan.com",dev:"https://verify.inf.dev.meituan.com",test:"https://verify.inf.test.meituan.com"}[t]||"https://verify.meituan.com")+"/v2/app/general_page?"+r;this.setData({url:a})}},onmessage:function(e){var t=e.detail.data,r=t[t.length-1];try{this.getOpenerEventChannel().emit("someEvent",r)}catch(e){n.pushError({secCategory:"getOpenerEventChannel someEvent fail",content:JSON.stringify(e),category:"jsError",level:"error"})}}}); 
 			}); 	require("packages/mtsi/pages/yoda/public.js");
 	