/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx2=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx2:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx2 || [];
function gz$gwx2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_1)return __WXML_GLOBAL__.ops_cached.$gwx2_1
__WXML_GLOBAL__.ops_cached.$gwx2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTap'])
Z([3,'activity-card-list'])
Z([[7],[3,'pageComId']])
Z([[9],[[8],'module_alias',[[7],[3,'module']]],[[8],'is_enrolled',[[7],[3,'isEnrolled']]]])
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_1);return __WXML_GLOBAL__.ops_cached.$gwx2_1
}
function gz$gwx2_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_2)return __WXML_GLOBAL__.ops_cached.$gwx2_2
__WXML_GLOBAL__.ops_cached.$gwx2_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'=='],[[7],[3,'is_enrolled']],[1,2]],[1,'取消记录'],[1,'我的活动']])
Z([[7],[3,'activeTab']])
Z([3,'onTabChange'])
Z([[7],[3,'tabs']])
Z([[2,'&&'],[[7],[3,'isInit']],[[2,'=='],[[7],[3,'is_enrolled']],[1,1]]])
Z([[7],[3,'isInit']])
Z([3,'page-safe-bottom'])
Z([[7],[3,'tennisModule']])
Z([[7],[3,'is_enrolled']])
Z(z[7])
Z([1,40])
Z([[7],[3,'skiModule']])
Z(z[8])
Z(z[11])
Z(z[10])
Z([[7],[3,'golfModule']])
Z(z[8])
Z(z[15])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx2_2);return __WXML_GLOBAL__.ops_cached.$gwx2_2
}
function gz$gwx2_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_3)return __WXML_GLOBAL__.ops_cached.$gwx2_3
__WXML_GLOBAL__.ops_cached.$gwx2_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'=='],[[6],[[7],[3,'playList']],[3,'type']],[1,'chinaopenmatch']])
Z([3,'20'])
Z([3,'18'])
Z([3,'6'])
Z([3,'onChange'])
Z([[7],[3,'checkedRadio']])
Z([3,'player'])
Z([[6],[[7],[3,'playList']],[3,'list']])
Z([3,'player ski-player'])
Z([a,[3,'background-image: url('],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'playList']],[3,'type']],[1,'ski']],[[7],[3,'skiBg']],[[7],[3,'tennisBg']]],[3,');']])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[2,'=='],[[6],[[7],[3,'playList']],[3,'type']],[1,'ski']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_3);return __WXML_GLOBAL__.ops_cached.$gwx2_3
}
function gz$gwx2_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_4)return __WXML_GLOBAL__.ops_cached.$gwx2_4
__WXML_GLOBAL__.ops_cached.$gwx2_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'优惠券管理'])
Z([[7],[3,'clubActive']])
Z([3,'onTabChange'])
Z([[7],[3,'tabs']])
Z([3,'main coupon-list '])
Z([[2,'==='],[[7],[3,'showPage']],[1,true]])
Z([[7],[3,'coupon']])
Z([[9],[[10],[[7],[3,'coupon']]],[[8],'title',[1,'当前暂无优惠券']]])
Z([3,'more'])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_4);return __WXML_GLOBAL__.ops_cached.$gwx2_4
}
function gz$gwx2_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_5)return __WXML_GLOBAL__.ops_cached.$gwx2_5
__WXML_GLOBAL__.ops_cached.$gwx2_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'我的课程'])
Z([[7],[3,'topH']])
Z([[7],[3,'tabActive']])
Z([3,'onTabChange'])
Z([[7],[3,'tabs']])
Z([3,'reload'])
Z([[7],[3,'pageState']])
Z([3,'main page-safe-bottom'])
Z([[7],[3,'tennisCourse']])
Z([[9],[[10],[[7],[3,'tennisCourse']]],[[8],'title',[1,'当前暂无参与课程']]])
Z([3,'more'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_5);return __WXML_GLOBAL__.ops_cached.$gwx2_5
}
function gz$gwx2_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_6)return __WXML_GLOBAL__.ops_cached.$gwx2_6
__WXML_GLOBAL__.ops_cached.$gwx2_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'skiingGame']],[3,'list']])
Z([3,'*this'])
Z([3,'getMatchDetail'])
Z([3,'pt_30r pb_30r pl_30r pr_30r game-card'])
Z([[6],[[7],[3,'item']],[3,'id_match']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'enroll_status']],[1,1]],[1,''],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'quit_match_status']],[1,false]],[1,''],[1,'getapply']]])
Z([a,[3,' '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'enroll_status']],[1,1]],[1,'Withdraw-btn'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'quit_match_status']],[1,false]],[1,'Withdraw-btn'],[1,'btn-main']]]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'onClose'])
Z([3,'onApplyConfirm'])
Z([3,'#002965'])
Z([3,'确认'])
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_6);return __WXML_GLOBAL__.ops_cached.$gwx2_6
}
function gz$gwx2_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_7)return __WXML_GLOBAL__.ops_cached.$gwx2_7
__WXML_GLOBAL__.ops_cached.$gwx2_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'game']],[3,'list']])
Z([3,'did'])
Z([3,'game-card pt_30r pb_30r pl_30r pr_30r'])
Z([3,'none'])
Z([a,[3,'/pages/game/use/index?did\x3d'],[[6],[[7],[3,'item']],[3,'did']]])
Z([3,'ml_20r shrink_0 flex flex_column ai_end posr'])
Z([3,'width: 180rpx'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'applyPayState']],[1,1]],[[2,'==='],[[6],[[7],[3,'item']],[3,'applyPayState']],[1,3]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'applyPayState']],[1,4]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'applyPayState']],[1,5]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'applyPayState']],[1,2]])
Z([[6],[[7],[3,'item']],[3,'canPay']])
Z(z[10])
Z([3,'c_form fs_20r fw_600 flex ai_center posa'])
Z([3,'right: 0; top: 44rpx'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'applyPayExpireTime']],[1,0]])
Z([3,'onFinish'])
Z([[2,'*'],[[6],[[7],[3,'item']],[3,'applyPayExpireTime']],[1,1000]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'matchState']],[1,11]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_7);return __WXML_GLOBAL__.ops_cached.$gwx2_7
}
function gz$gwx2_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_8)return __WXML_GLOBAL__.ops_cached.$gwx2_8
__WXML_GLOBAL__.ops_cached.$gwx2_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'我的赛事'])
Z([3,'main game'])
Z([a,[3,'padding-bottom: '],[[7],[3,'bottomH']],[3,'rpx;']])
Z([[2,'==='],[[7],[3,'showPage']],[1,true]])
Z([3,'tab-sticky'])
Z([a,[3,'top:'],[[7],[3,'topH']],[3,'px']])
Z([[7],[3,'activeTab']])
Z([3,'onTabChange'])
Z([[7],[3,'tabs']])
Z([[2,'=='],[[7],[3,'activeTab']],[1,'0']])
Z([3,'onFilterChange'])
Z([[7],[3,'gameFilter']])
Z([[6],[[7],[3,'game']],[3,'params']])
Z([3,'onFilterSkiingChange'])
Z([[7],[3,'filter']])
Z([[6],[[7],[3,'skiingGame']],[3,'params']])
Z(z[9])
Z([3,'pl_30r pr_30r mt_20r'])
Z([[2,'>'],[[7],[3,'unpayCount']],[1,0]])
Z([[7],[3,'game']])
Z([[9],[[10],[[7],[3,'game']]],[[8],'title',[1,'当前暂无报名赛事']]])
Z([3,'more'])
Z(z[17])
Z([3,'applyWithdrawal'])
Z([[7],[3,'skiingGame']])
Z([[9],[[10],[[7],[3,'skiingGame']]],[[8],'title',[1,'当前暂无报名赛事']]])
Z(z[21])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_8);return __WXML_GLOBAL__.ops_cached.$gwx2_8
}
function gz$gwx2_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_9)return __WXML_GLOBAL__.ops_cached.$gwx2_9
__WXML_GLOBAL__.ops_cached.$gwx2_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'showPage']],[1,true]])
Z([3,'#ffffff00'])
Z([3,'帮助中心'])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
Z([[7],[3,'show']])
Z([1,false])
Z([3,''])
Z([1,200])
})(__WXML_GLOBAL__.ops_cached.$gwx2_9);return __WXML_GLOBAL__.ops_cached.$gwx2_9
}
function gz$gwx2_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_10)return __WXML_GLOBAL__.ops_cached.$gwx2_10
__WXML_GLOBAL__.ops_cached.$gwx2_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'我的资料'])
Z([3,'pt_32r pb_32r pl_40r pr_40r'])
Z([3,'pt_12r pb_12r'])
Z([3,'onGenderShow'])
Z([3,'flex jc_between ai_center shrink_0 lh_36r pt_12r pb_12r'])
Z([3,'width: 300rpx'])
Z([3,'#666'])
Z([3,'arrow-down'])
Z(z[4])
Z([3,'width: 300rpx;'])
Z([[6],[[7],[3,'basicInfo']],[3,'mobilephone']])
Z([[7],[3,'phoneStatus']])
Z([[2,'==='],[[7],[3,'phoneStatus']],[1,1]])
Z([3,'changeBirthday'])
Z([3,'changeBirthdayToast'])
Z([3,'flex'])
Z([[2,'==='],[[6],[[7],[3,'basicInfo']],[3,'canModifyBirthday']],[1,'false']])
Z([[7],[3,'birthdayEndTime']])
Z([3,'date'])
Z([[2,'||'],[[6],[[7],[3,'basicInfo']],[3,'birthday']],[1,'']])
Z([[2,'!=='],[[6],[[7],[3,'basicInfo']],[3,'canModifyBirthday']],[1,'false']])
Z(z[6])
Z(z[7])
Z([[6],[[7],[3,'extraInfo']],[3,'length']])
Z([[7],[3,'extraInfo']])
Z([3,'crm_dict_id'])
Z([[2,'==='],[[7],[3,'index']],[1,1]])
Z([3,'onMarryShow'])
Z(z[4])
Z([3,'marry'])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'onPickerShow'])
Z(z[4])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'extraInfo'])
Z(z[5])
Z(z[6])
Z(z[7])
Z([[6],[[7],[3,'hobbyInfo']],[3,'length']])
Z([[7],[3,'hobbyInfo']])
Z(z[25])
Z(z[33])
Z(z[4])
Z(z[35])
Z(z[36])
Z([3,'hobbyInfo'])
Z(z[5])
Z(z[6])
Z(z[7])
Z([3,'10'])
Z(z[52])
Z([3,'cancle'])
Z([3,'primary'])
Z([3,'14'])
Z([3,'save'])
Z(z[55])
Z([3,'onPickerCancel'])
Z([a,[3,'picker '],[[2,'?:'],[[7],[3,'isiPhoneX']],[1,'ipx'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'pickerShow']],[1,'gender']],[1,'show'],[1,'']]])
Z([3,'picker__container'])
Z(z[59])
Z([3,'onPickerConfirm'])
Z([[6],[[7],[3,'gender']],[3,'list']])
Z([[6],[[7],[3,'gender']],[3,'index']])
Z([3,'bottom'])
Z(z[59])
Z([a,z[60][1],z[60][2],z[60][3],[[2,'?:'],[[2,'==='],[[7],[3,'pickerShow']],[1,'marry']],[1,'show'],[1,'']]])
Z(z[61])
Z(z[59])
Z(z[63])
Z([[7],[3,'babyInfo']])
Z(z[59])
Z([a,z[60][1],z[60][2],z[60][3],[[2,'?:'],[[2,'==='],[[7],[3,'pickerShow']],[1,'select']],[1,'show'],[1,'']]])
Z(z[61])
Z(z[59])
Z(z[63])
Z([[6],[[7],[3,'pickerData']],[3,'child_list']])
Z([[6],[[7],[3,'pickerData']],[3,'index']])
Z(z[66])
Z([3,'label_name'])
Z(z[59])
Z([a,z[60][1],z[60][2],z[60][3],[[2,'?:'],[[2,'==='],[[7],[3,'pickerShow']],[1,'check']],[1,'show'],[1,'']]])
Z(z[61])
Z(z[59])
Z(z[63])
Z([[7],[3,'pickerData']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_10);return __WXML_GLOBAL__.ops_cached.$gwx2_10
}
function gz$gwx2_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_11)return __WXML_GLOBAL__.ops_cached.$gwx2_11
__WXML_GLOBAL__.ops_cached.$gwx2_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'did'])
Z([3,'https://img.fishfay.com/fila_kids_club/assets/zw-game-bg.ef9b77afcceac35d1efef70965e035b0.png'])
Z([3,'content'])
Z([3,'append'])
Z([[6],[[7],[3,'item']],[3,'stateType']])
Z([[6],[[7],[3,'item']],[3,'countdown']])
Z([3,'countdown'])
Z(z[4])
Z([3,'reload'])
Z([[2,'*'],[[6],[[7],[3,'item']],[3,'applyPayExpireTime']],[1,1000]])
Z([3,'footer-left'])
Z([3,'toResult'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'icons']],[3,'gameDetail']])
Z([3,'报名详情'])
Z([3,'toMyResult'])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'rankIcon']])
Z([3,'赛果'])
Z([3,'footer-right'])
Z([[6],[[7],[3,'item']],[3,'btnFn']])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'btnDisabled']])
Z([[9],[[9],[[9],[[8],'title',[1,'暂无数据']],[[8],'loading',[[7],[3,'loading']]]],[[8],'more',[[7],[3,'more']]]],[[8],'list',[[7],[3,'list']]]])
Z([3,'more'])
Z([3,'15'])
Z([3,'8'])
Z([3,'primary'])
Z([3,'16'])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx2_11);return __WXML_GLOBAL__.ops_cached.$gwx2_11
}
function gz$gwx2_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_12)return __WXML_GLOBAL__.ops_cached.$gwx2_12
__WXML_GLOBAL__.ops_cached.$gwx2_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'did'])
Z([3,'https://img.fishfay.com/fila_kids_club/assets/ski-game-bg.f29e94a6ecec46b1bae022626eab55cc.png'])
Z([3,'content'])
Z([3,'append'])
Z([[6],[[7],[3,'item']],[3,'stateType']])
Z([3,'footer-left'])
Z([3,'toResult'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'icons']],[3,'gameDetail']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'enroll_status']],[1,1]],[1,'赛事详情'],[1,'报名详情']])
Z([3,'footer-right'])
Z([3,'true'])
Z([[9],[[9],[[9],[[8],'title',[1,'暂无数据']],[[8],'loading',[[7],[3,'loading']]]],[[8],'more',[[7],[3,'more']]]],[[8],'list',[[7],[3,'list']]]])
Z([3,'more'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_12);return __WXML_GLOBAL__.ops_cached.$gwx2_12
}
function gz$gwx2_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_13)return __WXML_GLOBAL__.ops_cached.$gwx2_13
__WXML_GLOBAL__.ops_cached.$gwx2_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_13);return __WXML_GLOBAL__.ops_cached.$gwx2_13
}
function gz$gwx2_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_14)return __WXML_GLOBAL__.ops_cached.$gwx2_14
__WXML_GLOBAL__.ops_cached.$gwx2_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'match-grid-item'])
Z([[7],[3,'icon']])
Z([3,'icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_14);return __WXML_GLOBAL__.ops_cached.$gwx2_14
}
function gz$gwx2_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_15)return __WXML_GLOBAL__.ops_cached.$gwx2_15
__WXML_GLOBAL__.ops_cached.$gwx2_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'match-infos'])
Z([3,'append'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_15);return __WXML_GLOBAL__.ops_cached.$gwx2_15
}
function gz$gwx2_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_16)return __WXML_GLOBAL__.ops_cached.$gwx2_16
__WXML_GLOBAL__.ops_cached.$gwx2_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx2_16);return __WXML_GLOBAL__.ops_cached.$gwx2_16
}
function gz$gwx2_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_17)return __WXML_GLOBAL__.ops_cached.$gwx2_17
__WXML_GLOBAL__.ops_cached.$gwx2_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'match-title'])
Z([3,'append'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_17);return __WXML_GLOBAL__.ops_cached.$gwx2_17
}
function gz$gwx2_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_18)return __WXML_GLOBAL__.ops_cached.$gwx2_18
__WXML_GLOBAL__.ops_cached.$gwx2_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'match-card-inner'])
Z([a,[3,'background-image: url('],[[7],[3,'bgImage']],[3,')']])
Z([3,'content'])
Z([3,'footer'])
Z([3,'footer-left'])
Z([3,'footer-right'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_18);return __WXML_GLOBAL__.ops_cached.$gwx2_18
}
function gz$gwx2_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_19)return __WXML_GLOBAL__.ops_cached.$gwx2_19
__WXML_GLOBAL__.ops_cached.$gwx2_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'list']])
Z([3,'did'])
Z([3,'https://img.fishfay.com/fila_kids_club/assets/ski-game-bg.f29e94a6ecec46b1bae022626eab55cc.png'])
Z([3,'toResult'])
Z([[7],[3,'item']])
Z([3,'content'])
Z([3,'append'])
Z([[6],[[7],[3,'item']],[3,'flagtype']])
Z([3,'footer-left'])
Z([[6],[[7],[3,'icons']],[3,'gameDetail']])
Z([3,'报名详情'])
Z([3,'footer-right'])
Z([[6],[[7],[3,'item']],[3,'canPay']])
Z([3,'toPay'])
Z(z[4])
Z([[9],[[9],[[9],[[8],'title',[1,'暂无数据']],[[8],'loading',[[7],[3,'loading']]]],[[8],'more',[[7],[3,'more']]]],[[8],'list',[[7],[3,'list']]]])
Z([3,'more'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_19);return __WXML_GLOBAL__.ops_cached.$gwx2_19
}
function gz$gwx2_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_20)return __WXML_GLOBAL__.ops_cached.$gwx2_20
__WXML_GLOBAL__.ops_cached.$gwx2_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-safe-bottom'])
Z([[7],[3,'list']])
Z([3,'did'])
Z([3,'https://img.fishfay.com/fila_kids_club/assets/ski-game-bg.f29e94a6ecec46b1bae022626eab55cc.png'])
Z([3,'content'])
Z([3,'append'])
Z([3,'footer-left'])
Z([3,'toResult'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'icons']],[3,'gameDetail']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'enroll_status']],[1,1]],[1,'赛事详情'],[1,'报名详情']])
Z([[2,'>='],[[6],[[7],[3,'item']],[3,'enroll_status']],[1,1]])
Z([3,'footer-right'])
Z([3,''])
Z([[9],[[9],[[9],[[8],'title',[1,'暂无数据']],[[8],'loading',[[7],[3,'loading']]]],[[8],'more',[[7],[3,'more']]]],[[8],'list',[[7],[3,'list']]]])
Z([3,'more'])
Z([3,'onClose'])
Z([3,'onApplyConfirm'])
Z([3,'#002965'])
Z([3,'确认'])
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_20);return __WXML_GLOBAL__.ops_cached.$gwx2_20
}
function gz$gwx2_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_21)return __WXML_GLOBAL__.ops_cached.$gwx2_21
__WXML_GLOBAL__.ops_cached.$gwx2_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'我的赛事'])
Z([3,'orange'])
Z([[7],[3,'tabActive']])
Z([[7],[3,'tabs']])
Z([3,'page-safe-bottom'])
Z([[2,'==='],[[7],[3,'tabActive']],[1,'tennis']])
Z([3,'tennis-view'])
Z([[2,'==='],[[7],[3,'selectCategory']],[1,'chinaopenmatch']])
Z([3,'chinaopenmatch'])
Z([[2,'==='],[[7],[3,'selectCategory']],[1,'ptr']])
Z([3,'ptr'])
Z([3,'other'])
Z([3,'1'])
Z([[2,'==='],[[7],[3,'tabActive']],[1,'skiing']])
Z([3,'skiing'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_21);return __WXML_GLOBAL__.ops_cached.$gwx2_21
}
function gz$gwx2_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_22)return __WXML_GLOBAL__.ops_cached.$gwx2_22
__WXML_GLOBAL__.ops_cached.$gwx2_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'options']],[3,'type']],[1,'pickAddr']],[1,'我的地址'],[1,'地址管理']])
Z([3,'onShow'])
Z([[7],[3,'pageState']])
Z([3,'main page-safe-bottom'])
Z([[2,'>'],[[6],[[7],[3,'addressList']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'addressList']])
Z([3,'i'])
Z([a,[3,'address-item '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'options']],[3,'type']],[1,'pickAddr']],[1,'address-pickAddr'],[1,'']]])
Z([[2,'=='],[[6],[[7],[3,'options']],[3,'type']],[1,'pickAddr']])
Z([3,'setRadio'])
Z([3,'radio'])
Z([[7],[3,'index']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'is_radio']],[1,1]])
Z([3,'#002965'])
Z([3,'icon-setdefault'])
Z([3,'checked'])
Z([3,'36rpx'])
Z([3,'#000'])
Z([3,'icon-setdefault '])
Z([3,'circle'])
Z(z[18])
Z([3,'addAddress'])
Z([3,'address-content clearfix'])
Z([[6],[[7],[3,'item']],[3,'id_ud']])
Z([3,'ml_10r'])
Z(z[19])
Z([3,'edit'])
Z([3,'40rpx'])
Z([[2,'!='],[[6],[[7],[3,'options']],[3,'type']],[1,'pickAddr']])
Z([3,'address-ops clearfix'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'is_default']],[1,1]])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z([3,'setAddressDefault'])
Z([3,'address-setdefault fl'])
Z(z[13])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[18])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'options']],[3,'type']],[1,'pickAddr']],[1,'9'],[1,'24']])
Z(z[23])
Z([3,''])
Z([3,'normal'])
Z([3,'primary'])
Z(z[10])
Z([3,'9'])
Z([3,'bindDetermine'])
Z([3,'margin-left:10rpx;'])
Z(z[47])
Z(z[48])
Z(z[10])
Z([3,'5'])
Z([3,'bindcloseAddress'])
Z([3,'margin-left:20rpx;'])
Z(z[47])
Z(z[48])
})(__WXML_GLOBAL__.ops_cached.$gwx2_22);return __WXML_GLOBAL__.ops_cached.$gwx2_22
}
function gz$gwx2_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_23)return __WXML_GLOBAL__.ops_cached.$gwx2_23
__WXML_GLOBAL__.ops_cached.$gwx2_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[2,'?:'],[[2,'=='],[[7],[3,'operation']],[1,'edit']],[1,'修改'],[1,'新增']],[3,'地址']])
Z([3,'onShow'])
Z([[7],[3,'pageState']])
Z([1,false])
Z([3,'saveInput'])
Z([3,'consignee'])
Z([3,'姓名'])
Z([3,'请输入姓名'])
Z([[6],[[7],[3,'address']],[3,'consignee']])
Z(z[4])
Z([3,'phone'])
Z([3,'手机号'])
Z([3,'请输入手机号'])
Z([[6],[[7],[3,'address']],[3,'phone']])
Z([3,'location-arrow'])
Z([3,'#666'])
Z([3,'arrow-down'])
Z([3,'provincePickerChange'])
Z([[6],[[7],[3,'picker']],[3,'province']])
Z([3,'region_name'])
Z([[6],[[7],[3,'picker']],[3,'province_index']])
Z(z[14])
Z(z[15])
Z(z[16])
Z([3,'cityPickerChange'])
Z([[7],[3,'cityDisabled']])
Z([[6],[[7],[3,'picker']],[3,'city']])
Z(z[19])
Z([[6],[[7],[3,'picker']],[3,'city_index']])
Z(z[14])
Z(z[15])
Z(z[16])
Z([3,'countryPickerChange'])
Z([[7],[3,'countryDisabled']])
Z([[6],[[7],[3,'picker']],[3,'country']])
Z(z[19])
Z([[6],[[7],[3,'picker']],[3,'country_index']])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[4])
Z([3,'address'])
Z([3,'详细地址'])
Z([3,'请输入详细地址，60个汉字或者120个字符内'])
Z([[6],[[7],[3,'address']],[3,'address']])
Z([[2,'||'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'address']],[3,'is_default']],[1,0]],[[6],[[7],[3,'address']],[3,'id_ud']]],[[2,'=='],[[7],[3,'operation']],[1,'add']]])
Z([3,'12'])
Z([3,'setDefaultAddress'])
Z([3,'addr-setdefault'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'set_firstaddress']],[1,true]],[1,1],[1,2]])
Z([3,'#002965'])
Z([[7],[3,'set_firstaddress']])
Z([[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'=='],[[6],[[7],[3,'address']],[3,'is_default']],[1,0]],[[6],[[7],[3,'address']],[3,'id_ud']]],[[2,'=='],[[7],[3,'operation']],[1,'add']]],[1,'12'],[1,'24']])
Z([3,'saveAddress'])
Z([3,''])
Z([3,'normal'])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_23);return __WXML_GLOBAL__.ops_cached.$gwx2_23
}
function gz$gwx2_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_24)return __WXML_GLOBAL__.ops_cached.$gwx2_24
__WXML_GLOBAL__.ops_cached.$gwx2_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'参赛选手资料'])
Z([[7],[3,'showPage']])
Z([3,'main'])
Z([1,false])
Z([3,'card-form'])
Z([3,'index'])
Z([3,'field'])
Z([[7],[3,'formFields']])
Z(z[6])
Z([[2,'<'],[[7],[3,'index']],[1,5]])
Z([[9],[[9],[[8],'field',[[7],[3,'field']]],[[8],'index',[[7],[3,'index']]]],[[8],'displayFormData',[[7],[3,'displayFormData']]]])
Z([3,'tel-item'])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[6])
Z([[2,'=='],[[7],[3,'index']],[1,5]])
Z(z[10])
Z(z[11])
Z([[2,'&&'],[[2,'>='],[[7],[3,'index']],[1,6]],[[2,'<='],[[7],[3,'index']],[1,9]]])
Z([[9],[[9],[[9],[[8],'field',[[7],[3,'field']]],[[8],'index',[[7],[3,'index']]]],[[8],'id_module',[[7],[3,'id_module']]]],[[8],'displayFormData',[[7],[3,'displayFormData']]]])
Z(z[11])
Z([[2,'&&'],[[2,'&&'],[[2,'>='],[[7],[3,'index']],[1,10]],[[2,'<='],[[7],[3,'index']],[1,12]]],[[2,'=='],[[7],[3,'id_module']],[1,2]]])
Z(z[10])
Z(z[11])
Z([[2,'&&'],[[2,'&&'],[[2,'>='],[[7],[3,'index']],[1,13]],[[6],[[7],[3,'field']],[3,'isHide']]],[[2,'=='],[[7],[3,'id_module']],[1,1]]])
Z(z[10])
Z(z[11])
Z([[2,'?:'],[[7],[3,'is_disabled']],[1,'goback'],[1,'save']])
Z([3,'primary'])
Z([3,'fail'])
Z([3,'handlePickerClose'])
Z([3,'z-index: 10000'])
Z([3,'z-index: 1000'])
Z([3,'bottom'])
Z([[6],[[7],[3,'picker']],[3,'show']])
Z(z[33])
Z([3,'handlePickerConfirm'])
Z([[6],[[7],[3,'picker']],[3,'data']])
Z([[6],[[7],[3,'picker']],[3,'defaultIndex']])
Z([3,'picker'])
Z([[6],[[7],[3,'picker']],[3,'title']])
Z([3,'label'])
Z([3,'handleDatePickerClose'])
Z(z[34])
Z(z[35])
Z(z[36])
Z([[6],[[7],[3,'datePicker']],[3,'show']])
Z(z[45])
Z([3,'handleDatePickerConfirm'])
Z([3,'date-picker'])
Z([[6],[[7],[3,'datePicker']],[3,'minDate']])
Z([3,'date'])
Z([[6],[[7],[3,'datePicker']],[3,'currentDate']])
Z(z[11])
Z([3,'down'])
Z([[2,'?:'],[[6],[[7],[3,'field']],[3,'is_disabled']],[1,''],[1,'handleFieldTap']])
Z([[6],[[7],[3,'field']],[3,'clickable']])
Z([[7],[3,'field']])
Z(z[59])
Z([[2,'?:'],[[2,'=='],[[7],[3,'id_module']],[1,1]],[1,''],[[6],[[7],[3,'field']],[3,'required']]])
Z([[6],[[7],[3,'field']],[3,'label']])
Z([[2,'!='],[[6],[[7],[3,'field']],[3,'tips']],[1,'']])
Z([3,'info'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_24);return __WXML_GLOBAL__.ops_cached.$gwx2_24
}
function gz$gwx2_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_25)return __WXML_GLOBAL__.ops_cached.$gwx2_25
__WXML_GLOBAL__.ops_cached.$gwx2_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'选手信息管理'])
Z([[7],[3,'showPage']])
Z([3,'main'])
Z([3,'tab-sticky'])
Z([a,[3,'top:'],[[7],[3,'topH']],[3,'px']])
Z([[7],[3,'activeTab']])
Z([3,'onTabChange'])
Z([[7],[3,'tabs']])
Z([[2,'=='],[[7],[3,'activeTab']],[1,'0']])
Z(z[8])
Z([3,'tab-main'])
Z([[2,'=='],[[7],[3,'subActiveTab']],[1,'0']])
Z([[2,'&&'],[[6],[[7],[3,'openMatchPlayerData']],[3,'data']],[[2,'!'],[[6],[[7],[3,'openMatchPlayerData']],[3,'error']]]])
Z([[7],[3,'openMatchPlayerData']])
Z([[9],[[8],'title',[1,'当前无选手信息']],[[8],'more',[[6],[[7],[3,'openMatchPlayerData']],[3,'more']]]])
Z([3,'more'])
Z([[2,'!'],[[6],[[7],[3,'cityMatchPlayerData']],[3,'error']]])
Z([3,'handleSetDefault'])
Z([[7],[3,'cityMatchPlayerData']])
Z([[9],[[8],'title',[1,'当前无选手信息']],[[8],'more',[[6],[[7],[3,'cityMatchPlayerData']],[3,'more']]]])
Z(z[15])
Z([[2,'!'],[[6],[[7],[3,'playerData']],[3,'error']]])
Z([3,'handleRemove'])
Z(z[17])
Z([[7],[3,'playerData']])
Z([[9],[[8],'title',[1,'当前无选手信息']],[[8],'more',[[6],[[7],[3,'playerData']],[3,'more']]]])
Z(z[15])
Z([[2,'=='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'activeTab']],[1,'0']],[[2,'!'],[[6],[[7],[3,'openMatchPlayerData']],[3,'more']]]],[[2,'=='],[[7],[3,'subActiveTab']],[1,'0']]])
Z([3,'24'])
Z([3,'primary'])
Z([[2,'||'],[[2,'=='],[[7],[3,'activeTab']],[1,'1']],[[2,'=='],[[7],[3,'subActiveTab']],[1,'1']]])
Z(z[30])
Z(z[31])
})(__WXML_GLOBAL__.ops_cached.$gwx2_25);return __WXML_GLOBAL__.ops_cached.$gwx2_25
}
function gz$gwx2_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_26)return __WXML_GLOBAL__.ops_cached.$gwx2_26
__WXML_GLOBAL__.ops_cached.$gwx2_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'个人信息保护政策'])
Z([3,'main privacy'])
Z([a,[3,'padding-bottom: '],[[7],[3,'bottomH']],[3,'rpx']])
Z([[2,'==='],[[7],[3,'showPage']],[1,true]])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_26);return __WXML_GLOBAL__.ops_cached.$gwx2_26
}
function gz$gwx2_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_27)return __WXML_GLOBAL__.ops_cached.$gwx2_27
__WXML_GLOBAL__.ops_cached.$gwx2_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([1,false])
Z([3,'登录注册'])
Z([3,'changeAgreement'])
Z([3,'#002965'])
Z([3,'32rpx'])
Z([[7],[3,'userAgree']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_27);return __WXML_GLOBAL__.ops_cached.$gwx2_27
}
function gz$gwx2_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_28)return __WXML_GLOBAL__.ops_cached.$gwx2_28
__WXML_GLOBAL__.ops_cached.$gwx2_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'我的预约'])
Z([3,'onLoad'])
Z([[7],[3,'pageState']])
Z([3,'main  bg_fff page-safe-bottom'])
Z([[7],[3,'active']])
Z([3,'onTabChange'])
Z([[7],[3,'tabs']])
Z([3,'reloadData'])
Z([3,'openCode'])
Z([[7],[3,'orderList']])
Z([[9],[[9],[[10],[[7],[3,'orderList']]],[[8],'icons',[[7],[3,'icons']]]],[[8],'title',[1,'暂无预约课程']]])
Z([3,'more'])
Z([3,'onWriteOffConfirm'])
Z([[6],[[7],[3,'detail']],[3,'write_off_code']])
Z([[7],[3,'showWriteOff']])
Z([a,[3,'门店：'],[[6],[[7],[3,'detail']],[3,'train_store']],[3,' ']])
Z([a,[3,'日期： '],[[6],[[7],[3,'detail']],[3,'train_date']]])
Z([a,[3,'时间： '],[[6],[[7],[3,'detail']],[3,'train_time']]])
Z([a,[3,'地点：'],[[6],[[7],[3,'detail']],[3,'activity_address']]])
Z([[6],[[7],[3,'detail']],[3,'coupon_name']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_28);return __WXML_GLOBAL__.ops_cached.$gwx2_28
}
__WXML_GLOBAL__.ops_set.$gwx2=z;
__WXML_GLOBAL__.ops_init.$gwx2=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/my/activity/components/activity-module/index.wxml','./pages/my/activity/index.wxml','./pages/my/components/play-list/index.wxml','./pages/my/coupon/index.wxml','/template/fail.wxml','/template/more.wxml','./pages/my/course/index.wxml','./pages/my/game/components/skiing-list/index.wxml','./pages/my/game/components/tennis-list/index.wxml','./pages/my/game/index.wxml','./pages/my/help/index.wxml','./pages/my/information/index.wxml','./pages/my/match/components/chinaopenmatch-list/chinaopenmatch-list.wxml','./pages/my/match/components/cityMatch-list/cityMatch-list.wxml','./pages/my/match/components/match-button/match-button.wxml','./pages/my/match/components/match-grid-item/match-grid-item.wxml','./pages/my/match/components/match-infos/match-infos.wxml','./pages/my/match/components/match-state/match-state.wxml','./pages/my/match/components/match-title/match-title.wxml','./pages/my/match/components/my-match-card/my-match-card.wxml','./pages/my/match/components/ptr-list/ptr-list.wxml','./pages/my/match/components/skiing-list/skiing-list.wxml','./pages/my/match/index.wxml','./pages/my/myaddress/myaddress.wxml','./pages/my/myaddressedit/myaddressedit.wxml','./pages/my/player/detail/index.wxml','./pages/my/player/list/index.wxml','./pages/my/privacy/index.wxml','./pages/my/register/index.wxml','./pages/my/reservation/reservation.wxml','/template/wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_1()
var oB=_mz(z,'pagination',['catchtap',0,'id',2,'params',1,'url',2],['wx-list-component',-1],e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx2_2()
var cF=_n('navbar')
_rz(z,cF,'title',0,e,s,gg)
_(r,cF)
var hG=_mz(z,'tabs',['active',1,'catchchange',1,'tabs',2],[],e,s,gg)
_(r,hG)
var oD=_v()
_(r,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(r,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',6,e,s,gg)
var cI=_mz(z,'activity-module',['id',7,'isEnrolled',1,'module',2,'offsetTop',3],[],e,s,gg)
_(oH,cI)
var oJ=_mz(z,'activity-module',['id',11,'isEnrolled',1,'module',2,'offsetTop',3],[],e,s,gg)
_(oH,oJ)
var lK=_mz(z,'activity-module',['id',15,'isEnrolled',1,'module',2,'offsetTop',3],[],e,s,gg)
_(oH,lK)
_(fE,oH)
}
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx2_3()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
var eN=_n('van-row')
_rz(z,eN,'gutter',1,e,s,gg)
var bO=_n('van-col')
_rz(z,bO,'span',2,e,s,gg)
_(eN,bO)
var oP=_n('van-col')
_rz(z,oP,'span',3,e,s,gg)
_(eN,oP)
_(tM,eN)
}
else{tM.wxVkey=2
var xQ=_mz(z,'van-radio-group',['bind:change',4,'value',1],[],e,s,gg)
var oR=_v()
_(xQ,oR)
var fS=function(hU,cT,oV,gg){
var oX=_mz(z,'view',['class',8,'style',1],[],hU,cT,gg)
var aZ=_n('van-row')
_rz(z,aZ,'gutter',10,hU,cT,gg)
var t1=_n('van-col')
_rz(z,t1,'span',11,hU,cT,gg)
_(aZ,t1)
var e2=_n('van-col')
_rz(z,e2,'span',12,hU,cT,gg)
_(aZ,e2)
_(oX,aZ)
var lY=_v()
_(oX,lY)
if(_oz(z,13,hU,cT,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
_(oV,oX)
return oV
}
oR.wxXCkey=4
_2z(z,7,fS,e,s,gg,oR,'player','index','')
_(tM,xQ)
}
tM.wxXCkey=1
tM.wxXCkey=3
tM.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx2_4()
var o4=e_[x[3]].i
_ai(o4,x[4],e_,x[3],1,1)
_ai(o4,x[5],e_,x[3],2,2)
var x5=_n('navbar')
_rz(z,x5,'title',0,e,s,gg)
_(r,x5)
var o6=_mz(z,'tabs',['active',1,'catchchange',1,'tabs',2],[],e,s,gg)
_(r,o6)
var f7=_n('view')
_rz(z,f7,'class',4,e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,5,e,s,gg)){c8.wxVkey=1
var h9=_n('coupon-list')
_rz(z,h9,'coupon',6,e,s,gg)
_(c8,h9)
var o0=_v()
_(c8,o0)
var cAB=_oz(z,8,e,s,gg)
var oBB=_gd(x[3],cAB,e_,d_)
if(oBB){
var lCB=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
o0.wxXCkey=3
oBB(lCB,lCB,o0,gg)
gg.f=cur_globalf
}
else _w(cAB,x[3],7,237)
}
else if(_oz(z,9,e,s,gg)){c8.wxVkey=2
var aDB=_v()
_(c8,aDB)
var tEB=_oz(z,10,e,s,gg)
var eFB=_gd(x[3],tEB,e_,d_)
if(eFB){
var bGB={}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[3],7,358)
}
c8.wxXCkey=1
c8.wxXCkey=3
_(r,f7)
o4.pop()
o4.pop()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[x[4],x[5]],ic:[]}
d_[x[6]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx2_5()
var xIB=e_[x[6]].i
_ai(xIB,x[5],e_,x[6],1,1)
var oJB=_n('navbar')
_rz(z,oJB,'title',0,e,s,gg)
_(r,oJB)
var fKB=_n('van-sticky')
_rz(z,fKB,'offsetTop',1,e,s,gg)
var cLB=_mz(z,'tabs',['active',2,'catchchange',1,'tabs',2],[],e,s,gg)
_(fKB,cLB)
_(r,fKB)
var hMB=_mz(z,'page-holder',['bind:retry',5,'state',1],[],e,s,gg)
var oNB=_n('view')
_rz(z,oNB,'class',7,e,s,gg)
var cOB=_n('course-list')
_rz(z,cOB,'data',8,e,s,gg)
_(oNB,cOB)
var oPB=_v()
_(oNB,oPB)
var lQB=_oz(z,10,e,s,gg)
var aRB=_gd(x[6],lQB,e_,d_)
if(aRB){
var tSB=_1z(z,9,e,s,gg) || {}
var cur_globalf=gg.f
oPB.wxXCkey=3
aRB(tSB,tSB,oPB,gg)
gg.f=cur_globalf
}
else _w(lQB,x[6],5,203)
_(hMB,oNB)
_(r,hMB)
xIB.pop()
return r
}
e_[x[6]]={f:m4,j:[],i:[],ti:[x[5]],ic:[]}
d_[x[7]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx2_6()
var bUB=_v()
_(r,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_mz(z,'view',['bind:tap',2,'class',1,'data-id_match',2],[],oXB,xWB,gg)
var o2B=_mz(z,'van-button',['catchtap',5,'customClass',1,'data-id_match',2,'data-match_title',3],[],oXB,xWB,gg)
_(h1B,o2B)
_(fYB,h1B)
return fYB
}
bUB.wxXCkey=4
_2z(z,0,oVB,e,s,gg,bUB,'item','index','*this')
var c3B=_mz(z,'van-dialog',['showCancelButton',-1,'useSlot',-1,'bind:close',9,'bind:confirm',1,'confirmButtonColor',2,'confirmButtonText',3,'show',4],[],e,s,gg)
_(r,c3B)
return r
}
e_[x[7]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx2_7()
var l5B=_v()
_(r,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_mz(z,'view',['class',2,'hoverClass',1,'url',2],[],e8B,t7B,gg)
var fCC=_mz(z,'view',['class',5,'style',1],[],e8B,t7B,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,7,e8B,t7B,gg)){cDC.wxVkey=1
}
else if(_oz(z,8,e8B,t7B,gg)){cDC.wxVkey=2
}
else if(_oz(z,9,e8B,t7B,gg)){cDC.wxVkey=3
}
else if(_oz(z,10,e8B,t7B,gg)){cDC.wxVkey=4
var hEC=_v()
_(cDC,hEC)
if(_oz(z,11,e8B,t7B,gg)){hEC.wxVkey=1
var oFC=_v()
_(hEC,oFC)
if(_oz(z,12,e8B,t7B,gg)){oFC.wxVkey=1
var cGC=_mz(z,'view',['class',13,'style',1],[],e8B,t7B,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,15,e8B,t7B,gg)){oHC.wxVkey=1
var lIC=_mz(z,'van-count-down',['bind:finish',16,'time',1],[],e8B,t7B,gg)
_(oHC,lIC)
}
else{oHC.wxVkey=2
}
oHC.wxXCkey=1
oHC.wxXCkey=3
_(oFC,cGC)
}
oFC.wxXCkey=1
oFC.wxXCkey=3
}
else{hEC.wxVkey=2
}
hEC.wxXCkey=1
hEC.wxXCkey=3
}
cDC.wxXCkey=1
cDC.wxXCkey=3
_(xAC,fCC)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,18,e8B,t7B,gg)){oBC.wxVkey=1
}
oBC.wxXCkey=1
_(b9B,xAC)
return b9B
}
l5B.wxXCkey=4
_2z(z,0,a6B,e,s,gg,l5B,'item','index','did')
return r
}
e_[x[8]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx2_8()
var tKC=e_[x[9]].i
_ai(tKC,x[4],e_,x[9],1,1)
_ai(tKC,x[5],e_,x[9],2,2)
var eLC=_n('navbar')
_rz(z,eLC,'title',0,e,s,gg)
_(r,eLC)
var bMC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,3,e,s,gg)){oNC.wxVkey=1
var oPC=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var cRC=_mz(z,'tabs',['active',6,'catchchange',1,'tabs',2],[],e,s,gg)
_(oPC,cRC)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,9,e,s,gg)){fQC.wxVkey=1
var hSC=_mz(z,'filter-bar',['bind:change',10,'configs',1,'defaultValues',2],[],e,s,gg)
_(fQC,hSC)
}
else{fQC.wxVkey=2
var oTC=_mz(z,'filter-bar',['bind:change',13,'configs',1,'defaultValues',2],[],e,s,gg)
_(fQC,oTC)
}
fQC.wxXCkey=1
fQC.wxXCkey=3
fQC.wxXCkey=3
_(oNC,oPC)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,16,e,s,gg)){xOC.wxVkey=1
var cUC=_n('view')
_rz(z,cUC,'class',17,e,s,gg)
var oVC=_v()
_(cUC,oVC)
if(_oz(z,18,e,s,gg)){oVC.wxVkey=1
}
var lWC=_n('tennis-list')
_rz(z,lWC,'game',19,e,s,gg)
_(cUC,lWC)
var aXC=_v()
_(cUC,aXC)
var tYC=_oz(z,21,e,s,gg)
var eZC=_gd(x[9],tYC,e_,d_)
if(eZC){
var b1C=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
aXC.wxXCkey=3
eZC(b1C,b1C,aXC,gg)
gg.f=cur_globalf
}
else _w(tYC,x[9],4,973)
oVC.wxXCkey=1
_(xOC,cUC)
}
else{xOC.wxVkey=2
var o2C=_n('view')
_rz(z,o2C,'class',22,e,s,gg)
var x3C=_mz(z,'skiing-list',['bind:click',23,'skiingGame',1],[],e,s,gg)
_(o2C,x3C)
var o4C=_v()
_(o2C,o4C)
var f5C=_oz(z,26,e,s,gg)
var c6C=_gd(x[9],f5C,e_,d_)
if(c6C){
var h7C=_1z(z,25,e,s,gg) || {}
var cur_globalf=gg.f
o4C.wxXCkey=3
c6C(h7C,h7C,o4C,gg)
gg.f=cur_globalf
}
else _w(f5C,x[9],4,1721)
_(xOC,o2C)
}
xOC.wxXCkey=1
xOC.wxXCkey=3
xOC.wxXCkey=3
}
else if(_oz(z,27,e,s,gg)){oNC.wxVkey=2
var o8C=_v()
_(oNC,o8C)
var c9C=_oz(z,28,e,s,gg)
var o0C=_gd(x[9],c9C,e_,d_)
if(o0C){
var lAD={}
var cur_globalf=gg.f
o8C.wxXCkey=3
o0C(lAD,lAD,o8C,gg)
gg.f=cur_globalf
}
else _w(c9C,x[9],4,1865)
}
oNC.wxXCkey=1
oNC.wxXCkey=3
_(r,bMC)
tKC.pop()
tKC.pop()
return r
}
e_[x[9]]={f:m7,j:[],i:[],ti:[x[4],x[5]],ic:[]}
d_[x[10]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx2_9()
var tCD=e_[x[10]].i
_ai(tCD,x[4],e_,x[10],1,1)
var eDD=_v()
_(r,eDD)
if(_oz(z,0,e,s,gg)){eDD.wxVkey=1
var bED=_mz(z,'navbar',['backgroundColor',1,'title',1],[],e,s,gg)
_(eDD,bED)
}
else if(_oz(z,3,e,s,gg)){eDD.wxVkey=2
var oFD=_v()
_(eDD,oFD)
var xGD=_oz(z,4,e,s,gg)
var oHD=_gd(x[10],xGD,e_,d_)
if(oHD){
var fID={}
var cur_globalf=gg.f
oFD.wxXCkey=3
oHD(fID,fID,oFD,gg)
gg.f=cur_globalf
}
else _w(xGD,x[10],4,49)
}
var cJD=_mz(z,'van-dialog',['closeOnClickOverlay',-1,'useSlot',-1,'show',5,'showConfirmButton',1,'title',2,'zIndex',3],[],e,s,gg)
_(r,cJD)
eDD.wxXCkey=1
eDD.wxXCkey=3
tCD.pop()
return r
}
e_[x[10]]={f:m8,j:[],i:[],ti:[x[4]],ic:[]}
d_[x[11]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx2_10()
var oLD=_n('navbar')
_rz(z,oLD,'title',0,e,s,gg)
_(r,oLD)
var cMD=_n('view')
_rz(z,cMD,'class',1,e,s,gg)
var aPD=_n('view')
_rz(z,aPD,'class',2,e,s,gg)
var tQD=_mz(z,'view',['bindtap',3,'class',1,'style',2],[],e,s,gg)
var eRD=_mz(z,'van-icon',['color',6,'name',1],[],e,s,gg)
_(tQD,eRD)
_(aPD,tQD)
var bSD=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,10,e,s,gg)){oTD.wxVkey=1
var xUD=_v()
_(oTD,xUD)
if(_oz(z,11,e,s,gg)){xUD.wxVkey=1
var oVD=_v()
_(xUD,oVD)
if(_oz(z,12,e,s,gg)){oVD.wxVkey=1
}
oVD.wxXCkey=1
}
xUD.wxXCkey=1
}
else{oTD.wxVkey=2
}
oTD.wxXCkey=1
_(aPD,bSD)
var fWD=_mz(z,'picker',['bindchange',13,'bindtap',1,'class',2,'disabled',3,'end',4,'mode',5,'value',6],[],e,s,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,20,e,s,gg)){cXD.wxVkey=1
var hYD=_mz(z,'van-icon',['color',21,'name',1],[],e,s,gg)
_(cXD,hYD)
}
cXD.wxXCkey=1
cXD.wxXCkey=3
_(aPD,fWD)
_(cMD,aPD)
var oND=_v()
_(cMD,oND)
if(_oz(z,23,e,s,gg)){oND.wxVkey=1
var oZD=_v()
_(oND,oZD)
var c1D=function(l3D,o2D,a4D,gg){
var e6D=_v()
_(a4D,e6D)
if(_oz(z,26,l3D,o2D,gg)){e6D.wxVkey=1
var b7D=_mz(z,'view',['bindtap',27,'class',1,'data-type',2,'style',3],[],l3D,o2D,gg)
var o8D=_mz(z,'van-icon',['color',31,'name',1],[],l3D,o2D,gg)
_(b7D,o8D)
_(e6D,b7D)
}
var x9D=_mz(z,'view',['bindtap',33,'class',1,'data-index',2,'data-item',3,'data-type',4,'style',5],[],l3D,o2D,gg)
var o0D=_mz(z,'van-icon',['color',39,'name',1],[],l3D,o2D,gg)
_(x9D,o0D)
_(a4D,x9D)
e6D.wxXCkey=1
e6D.wxXCkey=3
return a4D
}
oZD.wxXCkey=4
_2z(z,24,c1D,e,s,gg,oZD,'item','index','crm_dict_id')
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,41,e,s,gg)){lOD.wxVkey=1
var fAE=_v()
_(lOD,fAE)
var cBE=function(oDE,hCE,cEE,gg){
var lGE=_mz(z,'view',['bindtap',44,'class',1,'data-index',2,'data-item',3,'data-type',4,'style',5],[],oDE,hCE,gg)
var aHE=_mz(z,'van-icon',['color',50,'name',1],[],oDE,hCE,gg)
_(lGE,aHE)
_(cEE,lGE)
return cEE
}
fAE.wxXCkey=4
_2z(z,42,cBE,e,s,gg,fAE,'item','index','crm_dict_id')
}
oND.wxXCkey=1
oND.wxXCkey=3
lOD.wxXCkey=1
lOD.wxXCkey=3
_(r,cMD)
var tIE=_n('footer-bar')
var eJE=_n('van-row')
_rz(z,eJE,'gutter',52,e,s,gg)
var bKE=_n('van-col')
_rz(z,bKE,'span',53,e,s,gg)
var oLE=_mz(z,'van-button',['block',-1,'plain',-1,'square',-1,'bind:click',54,'type',1],[],e,s,gg)
_(bKE,oLE)
_(eJE,bKE)
var xME=_n('van-col')
_rz(z,xME,'span',56,e,s,gg)
var oNE=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',57,'type',1],[],e,s,gg)
_(xME,oNE)
_(eJE,xME)
_(tIE,eJE)
_(r,tIE)
var fOE=_mz(z,'view',['bindtap',59,'class',1],[],e,s,gg)
var cPE=_mz(z,'view',['catchtap',-1,'class',61],[],e,s,gg)
var hQE=_mz(z,'van-picker',['showToolbar',-1,'bind:cancel',62,'bind:confirm',1,'columns',2,'defaultIndex',3,'toolbarPosition',4],[],e,s,gg)
_(cPE,hQE)
_(fOE,cPE)
_(r,fOE)
var oRE=_mz(z,'view',['bindtap',67,'class',1],[],e,s,gg)
var cSE=_mz(z,'view',['catchtap',-1,'class',69],[],e,s,gg)
var oTE=_mz(z,'marry-picker',['bind:cancel',70,'bind:confirm',1,'data',2],[],e,s,gg)
_(cSE,oTE)
_(oRE,cSE)
_(r,oRE)
var lUE=_mz(z,'view',['bindtap',73,'class',1],[],e,s,gg)
var aVE=_mz(z,'view',['catchtap',-1,'class',75],[],e,s,gg)
var tWE=_mz(z,'van-picker',['showToolbar',-1,'bind:cancel',76,'bind:confirm',1,'columns',2,'defaultIndex',3,'toolbarPosition',4,'valueKey',5],[],e,s,gg)
_(aVE,tWE)
_(lUE,aVE)
_(r,lUE)
var eXE=_mz(z,'view',['bindtap',82,'class',1],[],e,s,gg)
var bYE=_mz(z,'view',['catchtap',-1,'class',84],[],e,s,gg)
var oZE=_mz(z,'multi-picker',['bind:cancel',85,'bind:confirm',1,'data',2],[],e,s,gg)
_(bYE,oZE)
_(eXE,bYE)
_(r,eXE)
var x1E=_n('privacy-popup')
_(r,x1E)
return r
}
e_[x[11]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx2_11()
var f3E=e_[x[12]].i
_ai(f3E,x[5],e_,x[12],1,1)
var c4E=_v()
_(r,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_n('my-match-card')
_rz(z,a0E,'bgImage',2,c7E,o6E,gg)
var tAF=_n('view')
_rz(z,tAF,'slot',3,c7E,o6E,gg)
var eBF=_n('match-title')
var bCF=_mz(z,'match-state',['slot',4,'type',1],[],c7E,o6E,gg)
_(eBF,bCF)
_(tAF,eBF)
var oDF=_n('match-infos')
var xEF=_v()
_(oDF,xEF)
if(_oz(z,6,c7E,o6E,gg)){xEF.wxVkey=1
var oFF=_mz(z,'view',['class',7,'slot',1],[],c7E,o6E,gg)
var fGF=_mz(z,'van-count-down',['bind:finish',9,'time',1],[],c7E,o6E,gg)
_(oFF,fGF)
_(xEF,oFF)
}
xEF.wxXCkey=1
xEF.wxXCkey=3
_(tAF,oDF)
_(a0E,tAF)
var cHF=_n('view')
_rz(z,cHF,'slot',11,c7E,o6E,gg)
var hIF=_mz(z,'match-grid-item',['catch:tap',12,'data-item',1,'icon',2,'text',3],[],c7E,o6E,gg)
_(cHF,hIF)
var oJF=_mz(z,'match-grid-item',['catch:tap',16,'data-item',1,'icon',2,'text',3],[],c7E,o6E,gg)
_(cHF,oJF)
_(a0E,cHF)
var cKF=_n('view')
_rz(z,cKF,'slot',20,c7E,o6E,gg)
var oLF=_mz(z,'match-button',['catch:tap',21,'data-item',1,'disabled',2],[],c7E,o6E,gg)
_(cKF,oLF)
_(a0E,cKF)
_(o8E,a0E)
return o8E
}
c4E.wxXCkey=4
_2z(z,0,h5E,e,s,gg,c4E,'item','index','did')
var lMF=_v()
_(r,lMF)
var aNF=_oz(z,25,e,s,gg)
var tOF=_gd(x[12],aNF,e_,d_)
if(tOF){
var ePF=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
lMF.wxXCkey=3
tOF(ePF,ePF,lMF,gg)
gg.f=cur_globalf
}
else _w(aNF,x[12],4,14)
var bQF=_n('footer-bar')
var oRF=_n('van-row')
_rz(z,oRF,'gutter',26,e,s,gg)
var xSF=_n('van-col')
_rz(z,xSF,'span',27,e,s,gg)
var oTF=_mz(z,'van-button',['block',-1,'plain',-1,'square',-1,'type',28],[],e,s,gg)
_(xSF,oTF)
_(oRF,xSF)
var fUF=_n('van-col')
_rz(z,fUF,'span',29,e,s,gg)
var cVF=_mz(z,'van-button',['block',-1,'square',-1,'type',30],[],e,s,gg)
_(fUF,cVF)
_(oRF,fUF)
_(bQF,oRF)
_(r,bQF)
f3E.pop()
return r
}
e_[x[12]]={f:m10,j:[],i:[],ti:[x[5]],ic:[]}
d_[x[13]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx2_12()
var oXF=e_[x[13]].i
_ai(oXF,x[5],e_,x[13],1,1)
var cYF=_v()
_(r,cYF)
var oZF=function(a2F,l1F,t3F,gg){
var b5F=_n('my-match-card')
_rz(z,b5F,'bgImage',2,a2F,l1F,gg)
var o6F=_n('view')
_rz(z,o6F,'slot',3,a2F,l1F,gg)
var x7F=_n('match-title')
var o8F=_mz(z,'match-state',['slot',4,'type',1],[],a2F,l1F,gg)
_(x7F,o8F)
_(o6F,x7F)
var f9F=_n('match-infos')
_(o6F,f9F)
_(b5F,o6F)
var c0F=_n('view')
_rz(z,c0F,'slot',6,a2F,l1F,gg)
var hAG=_mz(z,'match-grid-item',['catch:tap',7,'data-item',1,'icon',2,'text',3],[],a2F,l1F,gg)
_(c0F,hAG)
_(b5F,c0F)
var oBG=_n('view')
_rz(z,oBG,'slot',11,a2F,l1F,gg)
var cCG=_n('match-button')
_rz(z,cCG,'disabled',12,a2F,l1F,gg)
_(oBG,cCG)
_(b5F,oBG)
_(t3F,b5F)
return t3F
}
cYF.wxXCkey=4
_2z(z,0,oZF,e,s,gg,cYF,'item','index','did')
var oDG=_v()
_(r,oDG)
var lEG=_oz(z,14,e,s,gg)
var aFG=_gd(x[13],lEG,e_,d_)
if(aFG){
var tGG=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
oDG.wxXCkey=3
aFG(tGG,tGG,oDG,gg)
gg.f=cur_globalf
}
else _w(lEG,x[13],4,14)
oXF.pop()
return r
}
e_[x[13]]={f:m11,j:[],i:[],ti:[x[5]],ic:[]}
d_[x[14]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx2_13()
var bIG=_n('slot')
_(r,bIG)
return r
}
e_[x[14]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx2_14()
var xKG=_n('view')
_rz(z,xKG,'class',0,e,s,gg)
var oLG=_v()
_(xKG,oLG)
if(_oz(z,1,e,s,gg)){oLG.wxVkey=1
}
else{oLG.wxVkey=2
var fMG=_n('slot')
_rz(z,fMG,'name',2,e,s,gg)
_(oLG,fMG)
}
oLG.wxXCkey=1
_(r,xKG)
return r
}
e_[x[15]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx2_15()
var hOG=_n('view')
_rz(z,hOG,'class',0,e,s,gg)
var oPG=_n('slot')
_(hOG,oPG)
var cQG=_n('slot')
_rz(z,cQG,'name',1,e,s,gg)
_(hOG,cQG)
_(r,hOG)
return r
}
e_[x[16]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx2_16()
var lSG=_n('slot')
_(r,lSG)
return r
}
e_[x[17]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx2_17()
var tUG=_n('view')
_rz(z,tUG,'class',0,e,s,gg)
var eVG=_n('slot')
_(tUG,eVG)
var bWG=_n('slot')
_rz(z,bWG,'name',1,e,s,gg)
_(tUG,bWG)
_(r,tUG)
return r
}
e_[x[18]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx2_18()
var xYG=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oZG=_n('slot')
_rz(z,oZG,'name',2,e,s,gg)
_(xYG,oZG)
var f1G=_n('view')
_rz(z,f1G,'class',3,e,s,gg)
var c2G=_n('slot')
_rz(z,c2G,'name',4,e,s,gg)
_(f1G,c2G)
var h3G=_n('slot')
_rz(z,h3G,'name',5,e,s,gg)
_(f1G,h3G)
_(xYG,f1G)
_(r,xYG)
return r
}
e_[x[19]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx2_19()
var c5G=e_[x[20]].i
_ai(c5G,x[5],e_,x[20],1,1)
var o6G=_n('view')
var l7G=_v()
_(o6G,l7G)
var a8G=function(e0G,t9G,bAH,gg){
var xCH=_mz(z,'my-match-card',['bgImage',2,'catch:tap',1,'data-item',2],[],e0G,t9G,gg)
var oDH=_n('view')
_rz(z,oDH,'slot',5,e0G,t9G,gg)
var fEH=_n('match-title')
var cFH=_mz(z,'match-state',['slot',6,'type',1],[],e0G,t9G,gg)
_(fEH,cFH)
_(oDH,fEH)
var hGH=_n('match-infos')
_(oDH,hGH)
_(xCH,oDH)
var oHH=_n('view')
_rz(z,oHH,'slot',8,e0G,t9G,gg)
var cIH=_mz(z,'match-grid-item',['icon',9,'text',1],[],e0G,t9G,gg)
_(oHH,cIH)
_(xCH,oHH)
var oJH=_n('view')
_rz(z,oJH,'slot',11,e0G,t9G,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,12,e0G,t9G,gg)){lKH.wxVkey=1
var aLH=_mz(z,'match-button',['catch:tap',13,'data-item',1],[],e0G,t9G,gg)
_(lKH,aLH)
}
lKH.wxXCkey=1
lKH.wxXCkey=3
_(xCH,oJH)
_(bAH,xCH)
return bAH
}
l7G.wxXCkey=4
_2z(z,0,a8G,e,s,gg,l7G,'item','index','did')
var tMH=_v()
_(o6G,tMH)
var eNH=_oz(z,16,e,s,gg)
var bOH=_gd(x[20],eNH,e_,d_)
if(bOH){
var oPH=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
tMH.wxXCkey=3
bOH(oPH,oPH,tMH,gg)
gg.f=cur_globalf
}
else _w(eNH,x[20],2,826)
_(r,o6G)
c5G.pop()
return r
}
e_[x[20]]={f:m18,j:[],i:[],ti:[x[5]],ic:[]}
d_[x[21]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx2_20()
var oRH=e_[x[21]].i
_ai(oRH,x[5],e_,x[21],1,1)
var fSH=_n('view')
_rz(z,fSH,'class',0,e,s,gg)
var cTH=_v()
_(fSH,cTH)
var hUH=function(cWH,oVH,oXH,gg){
var aZH=_n('my-match-card')
_rz(z,aZH,'bgImage',3,cWH,oVH,gg)
var e2H=_n('view')
_rz(z,e2H,'slot',4,cWH,oVH,gg)
var b3H=_n('match-title')
var o4H=_n('match-state')
_rz(z,o4H,'slot',5,cWH,oVH,gg)
_(b3H,o4H)
_(e2H,b3H)
var x5H=_n('match-infos')
_(e2H,x5H)
_(aZH,e2H)
var o6H=_n('view')
_rz(z,o6H,'slot',6,cWH,oVH,gg)
var f7H=_mz(z,'match-grid-item',['catch:tap',7,'data-item',1,'icon',2,'text',3],[],cWH,oVH,gg)
_(o6H,f7H)
_(aZH,o6H)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,11,cWH,oVH,gg)){t1H.wxVkey=1
var c8H=_n('view')
_rz(z,c8H,'slot',12,cWH,oVH,gg)
var h9H=_mz(z,'match-button',['disabled',-1,'catchtap',13],[],cWH,oVH,gg)
_(c8H,h9H)
_(t1H,c8H)
}
t1H.wxXCkey=1
t1H.wxXCkey=3
_(oXH,aZH)
return oXH
}
cTH.wxXCkey=4
_2z(z,1,hUH,e,s,gg,cTH,'item','index','did')
var o0H=_v()
_(fSH,o0H)
var cAI=_oz(z,15,e,s,gg)
var oBI=_gd(x[21],cAI,e_,d_)
if(oBI){
var lCI=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
o0H.wxXCkey=3
oBI(lCI,lCI,o0H,gg)
gg.f=cur_globalf
}
else _w(cAI,x[21],2,997)
_(r,fSH)
var aDI=_mz(z,'van-dialog',['showCancelButton',-1,'useSlot',-1,'bind:close',16,'bind:confirm',1,'confirmButtonColor',2,'confirmButtonText',3,'show',4],[],e,s,gg)
_(r,aDI)
oRH.pop()
return r
}
e_[x[21]]={f:m19,j:[],i:[],ti:[x[5]],ic:[]}
d_[x[22]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx2_21()
var eFI=_n('navbar')
_rz(z,eFI,'title',0,e,s,gg)
_(r,eFI)
var bGI=_mz(z,'activity-tabs',['bgColor',1,'active',1,'tabs',2],[],e,s,gg)
bGI.rawAttr={"model:active":"{{tabActive}}",};_(r,bGI)
var oHI=_n('view')
_rz(z,oHI,'class',4,e,s,gg)
var xII=_v()
_(oHI,xII)
if(_oz(z,5,e,s,gg)){xII.wxVkey=1
var oJI=_n('view')
_rz(z,oJI,'class',6,e,s,gg)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,7,e,s,gg)){fKI.wxVkey=1
var cLI=_n('chinaopenmatch-list')
_rz(z,cLI,'id',8,e,s,gg)
_(fKI,cLI)
}
else if(_oz(z,9,e,s,gg)){fKI.wxVkey=2
var hMI=_n('ptr-list')
_rz(z,hMI,'id',10,e,s,gg)
_(fKI,hMI)
}
else{fKI.wxVkey=3
var oNI=_mz(z,'cityMatch-list',['id',11,'id_module',1],[],e,s,gg)
_(fKI,oNI)
}
fKI.wxXCkey=1
fKI.wxXCkey=3
fKI.wxXCkey=3
fKI.wxXCkey=3
_(xII,oJI)
}
else if(_oz(z,13,e,s,gg)){xII.wxVkey=2
var cOI=_n('skiing-list')
_rz(z,cOI,'id',14,e,s,gg)
_(xII,cOI)
}
xII.wxXCkey=1
xII.wxXCkey=3
xII.wxXCkey=3
_(r,oHI)
return r
}
e_[x[22]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx2_22()
var lQI=_n('navbar')
_rz(z,lQI,'title',0,e,s,gg)
_(r,lQI)
var aRI=_mz(z,'page-holder',['bind:retry',1,'state',1],[],e,s,gg)
var tSI=_n('view')
_rz(z,tSI,'class',3,e,s,gg)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,4,e,s,gg)){eTI.wxVkey=1
var bUI=_v()
_(eTI,bUI)
var oVI=function(oXI,xWI,fYI,gg){
var h1I=_n('view')
_rz(z,h1I,'class',9,oXI,xWI,gg)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,10,oXI,xWI,gg)){o2I.wxVkey=1
var o4I=_mz(z,'view',['bindtap',11,'class',1,'data-index',2],[],oXI,xWI,gg)
var l5I=_v()
_(o4I,l5I)
if(_oz(z,14,oXI,xWI,gg)){l5I.wxVkey=1
var a6I=_mz(z,'van-icon',['color',15,'customClass',1,'name',2,'size',3],[],oXI,xWI,gg)
_(l5I,a6I)
}
else{l5I.wxVkey=2
var t7I=_mz(z,'van-icon',['color',19,'customClass',1,'name',2,'size',3],[],oXI,xWI,gg)
_(l5I,t7I)
}
l5I.wxXCkey=1
l5I.wxXCkey=3
l5I.wxXCkey=3
_(o2I,o4I)
}
var e8I=_mz(z,'view',['bind:tap',23,'class',1,'data-id',2],[],oXI,xWI,gg)
var b9I=_mz(z,'van-icon',['class',26,'color',1,'name',2,'size',3],[],oXI,xWI,gg)
_(e8I,b9I)
_(h1I,e8I)
var c3I=_v()
_(h1I,c3I)
if(_oz(z,30,oXI,xWI,gg)){c3I.wxVkey=1
var o0I=_n('view')
_rz(z,o0I,'class',31,oXI,xWI,gg)
var xAJ=_v()
_(o0I,xAJ)
if(_oz(z,32,oXI,xWI,gg)){xAJ.wxVkey=1
var oBJ=_mz(z,'van-icon',['color',33,'customClass',1,'name',2,'size',3],[],oXI,xWI,gg)
_(xAJ,oBJ)
}
else{xAJ.wxVkey=2
var fCJ=_mz(z,'view',['bindtap',37,'class',1,'data-index',2],[],oXI,xWI,gg)
var cDJ=_mz(z,'van-icon',['color',40,'customClass',1,'name',2,'size',3],[],oXI,xWI,gg)
_(fCJ,cDJ)
_(xAJ,fCJ)
}
xAJ.wxXCkey=1
xAJ.wxXCkey=3
xAJ.wxXCkey=3
_(c3I,o0I)
}
o2I.wxXCkey=1
o2I.wxXCkey=3
c3I.wxXCkey=1
c3I.wxXCkey=3
_(fYI,h1I)
return fYI
}
bUI.wxXCkey=4
_2z(z,7,oVI,e,s,gg,bUI,'item','index','i')
}
else{eTI.wxVkey=2
}
eTI.wxXCkey=1
eTI.wxXCkey=3
_(aRI,tSI)
var hEJ=_n('footer-bar')
var oFJ=_n('van-row')
var lIJ=_n('van-col')
_rz(z,lIJ,'span',44,e,s,gg)
var aJJ=_mz(z,'van-button',['block',-1,'bind:click',45,'customStyle',1,'size',2,'type',3],[],e,s,gg)
_(lIJ,aJJ)
_(oFJ,lIJ)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,49,e,s,gg)){cGJ.wxVkey=1
var tKJ=_n('van-col')
_rz(z,tKJ,'span',50,e,s,gg)
var eLJ=_mz(z,'van-button',['block',-1,'bind:click',51,'customStyle',1,'size',2,'type',3],[],e,s,gg)
_(tKJ,eLJ)
_(cGJ,tKJ)
}
var oHJ=_v()
_(oFJ,oHJ)
if(_oz(z,55,e,s,gg)){oHJ.wxVkey=1
var bMJ=_n('van-col')
_rz(z,bMJ,'span',56,e,s,gg)
var oNJ=_mz(z,'van-button',['block',-1,'plain',-1,'bind:click',57,'customStyle',1,'size',2,'type',3],[],e,s,gg)
_(bMJ,oNJ)
_(oHJ,bMJ)
}
cGJ.wxXCkey=1
cGJ.wxXCkey=3
oHJ.wxXCkey=1
oHJ.wxXCkey=3
_(hEJ,oFJ)
_(aRI,hEJ)
_(r,aRI)
return r
}
e_[x[23]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx2_23()
var oPJ=_n('navbar')
_rz(z,oPJ,'title',0,e,s,gg)
_(r,oPJ)
var fQJ=_mz(z,'page-holder',['bind:retry',1,'state',1],[],e,s,gg)
var cRJ=_n('van-cell-group')
_rz(z,cRJ,'border',3,e,s,gg)
var hSJ=_mz(z,'van-field',['clearable',-1,'bind:input',4,'data-for',1,'label',2,'placeholder',3,'value',4],[],e,s,gg)
_(cRJ,hSJ)
var oTJ=_mz(z,'van-field',['clearable',-1,'bind:input',9,'data-for',1,'label',2,'placeholder',3,'value',4],[],e,s,gg)
_(cRJ,oTJ)
var cUJ=_mz(z,'van-icon',['class',14,'color',1,'name',2],[],e,s,gg)
_(cRJ,cUJ)
var oVJ=_mz(z,'picker',['bindchange',17,'range',1,'rangeKey',2,'value',3],[],e,s,gg)
var lWJ=_mz(z,'van-icon',['class',21,'color',1,'name',2],[],e,s,gg)
_(oVJ,lWJ)
_(cRJ,oVJ)
var aXJ=_mz(z,'picker',['bindchange',24,'disabled',1,'range',2,'rangeKey',3,'value',4],[],e,s,gg)
var tYJ=_mz(z,'van-icon',['class',29,'color',1,'name',2],[],e,s,gg)
_(aXJ,tYJ)
_(cRJ,aXJ)
var eZJ=_mz(z,'picker',['bindchange',32,'disabled',1,'range',2,'rangeKey',3,'value',4],[],e,s,gg)
var b1J=_mz(z,'van-icon',['class',37,'color',1,'name',2],[],e,s,gg)
_(eZJ,b1J)
_(cRJ,eZJ)
var o2J=_mz(z,'van-field',['clearable',-1,'bind:input',40,'data-for',1,'label',2,'placeholder',3,'value',4],[],e,s,gg)
_(cRJ,o2J)
var x3J=_n('van-row')
var o4J=_v()
_(x3J,o4J)
if(_oz(z,45,e,s,gg)){o4J.wxVkey=1
var f5J=_n('van-col')
_rz(z,f5J,'span',46,e,s,gg)
var c6J=_mz(z,'view',['bindtap',47,'class',1,'data-ops',2],[],e,s,gg)
var h7J=_mz(z,'van-checkbox',['checkedColor',50,'value',1],[],e,s,gg)
_(c6J,h7J)
_(f5J,c6J)
_(o4J,f5J)
}
var o8J=_n('van-col')
_rz(z,o8J,'span',52,e,s,gg)
_(x3J,o8J)
o4J.wxXCkey=1
o4J.wxXCkey=3
_(cRJ,x3J)
_(fQJ,cRJ)
var c9J=_n('footer-bar')
var o0J=_mz(z,'van-button',['block',-1,'bind:click',53,'customStyle',1,'size',2,'type',3],[],e,s,gg)
_(c9J,o0J)
_(fQJ,c9J)
_(r,fQJ)
var lAK=_n('privacy-popup')
_(r,lAK)
return r
}
e_[x[24]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
d_[x[25]]["tel-item"]=function(e,s,r,gg){
var z=gz$gwx2_24()
var b=x[25]+':tel-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/my/player/detail/index.wxml"],"",1)
if(p_[b]){_wl(b,x[25]);return}
p_[b]=true
try{
var xC=_mz(z,'van-cell',['center',-1,'arrowDirection',57,'bind:tap',1,'clickable',2,'data-field',3,'isLink',4,'required',5,'title',6],[],e,s,gg)
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,64,e,s,gg)){oB.wxVkey=1
var oD=_n('van-icon')
_rz(z,oD,'name',65,e,s,gg)
_(oB,oD)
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
var m23=function(e,s,r,gg){
var z=gz$gwx2_24()
var tCK=e_[x[25]].i
_ai(tCK,x[4],e_,x[25],1,1)
_ai(tCK,x[5],e_,x[25],2,2)
var bEK=_n('navbar')
_rz(z,bEK,'title',0,e,s,gg)
_(r,bEK)
var eDK=_v()
_(r,eDK)
if(_oz(z,1,e,s,gg)){eDK.wxVkey=1
var oFK=_n('view')
_rz(z,oFK,'class',2,e,s,gg)
var xGK=_mz(z,'van-cell-group',['border',3,'customClass',1],[],e,s,gg)
var oHK=_v()
_(xGK,oHK)
var fIK=function(hKK,cJK,oLK,gg){
var oNK=_v()
_(oLK,oNK)
if(_oz(z,9,hKK,cJK,gg)){oNK.wxVkey=1
var lOK=_v()
_(oNK,lOK)
var aPK=_oz(z,11,hKK,cJK,gg)
var tQK=_gd(x[25],aPK,e_,d_)
if(tQK){
var eRK=_1z(z,10,hKK,cJK,gg) || {}
var cur_globalf=gg.f
lOK.wxXCkey=3
tQK(eRK,eRK,lOK,gg)
gg.f=cur_globalf
}
else _w(aPK,x[25],4,212)
}
oNK.wxXCkey=1
return oLK
}
oHK.wxXCkey=2
_2z(z,7,fIK,e,s,gg,oHK,'field','index','field')
_(oFK,xGK)
var bSK=_mz(z,'van-cell-group',['border',12,'customClass',1],[],e,s,gg)
var oTK=_v()
_(bSK,oTK)
var xUK=function(fWK,oVK,cXK,gg){
var oZK=_v()
_(cXK,oZK)
if(_oz(z,18,fWK,oVK,gg)){oZK.wxVkey=1
var a4K=_v()
_(oZK,a4K)
var t5K=_oz(z,20,fWK,oVK,gg)
var e6K=_gd(x[25],t5K,e_,d_)
if(e6K){
var b7K=_1z(z,19,fWK,oVK,gg) || {}
var cur_globalf=gg.f
a4K.wxXCkey=3
e6K(b7K,b7K,a4K,gg)
gg.f=cur_globalf
}
else _w(t5K,x[25],4,544)
}
var c1K=_v()
_(cXK,c1K)
if(_oz(z,21,fWK,oVK,gg)){c1K.wxVkey=1
var o8K=_v()
_(c1K,o8K)
var x9K=_oz(z,23,fWK,oVK,gg)
var o0K=_gd(x[25],x9K,e_,d_)
if(o0K){
var fAL=_1z(z,22,fWK,oVK,gg) || {}
var cur_globalf=gg.f
o8K.wxXCkey=3
o0K(fAL,fAL,o8K,gg)
gg.f=cur_globalf
}
else _w(x9K,x[25],4,674)
}
var o2K=_v()
_(cXK,o2K)
if(_oz(z,24,fWK,oVK,gg)){o2K.wxVkey=1
var cBL=_v()
_(o2K,cBL)
var hCL=_oz(z,26,fWK,oVK,gg)
var oDL=_gd(x[25],hCL,e_,d_)
if(oDL){
var cEL=_1z(z,25,fWK,oVK,gg) || {}
var cur_globalf=gg.f
cBL.wxXCkey=3
oDL(cEL,cEL,cBL,gg)
gg.f=cur_globalf
}
else _w(hCL,x[25],4,831)
}
var l3K=_v()
_(cXK,l3K)
if(_oz(z,27,fWK,oVK,gg)){l3K.wxVkey=1
var oFL=_v()
_(l3K,oFL)
var lGL=_oz(z,29,fWK,oVK,gg)
var aHL=_gd(x[25],lGL,e_,d_)
if(aHL){
var tIL=_1z(z,28,fWK,oVK,gg) || {}
var cur_globalf=gg.f
oFL.wxXCkey=3
aHL(tIL,tIL,oFL,gg)
gg.f=cur_globalf
}
else _w(lGL,x[25],4,978)
}
oZK.wxXCkey=1
c1K.wxXCkey=1
o2K.wxXCkey=1
l3K.wxXCkey=1
return cXK
}
oTK.wxXCkey=2
_2z(z,16,xUK,e,s,gg,oTK,'field','index','field')
_(oFK,bSK)
_(eDK,oFK)
var eJL=_n('footer-bar')
var bKL=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',30,'type',1],[],e,s,gg)
_(eJL,bKL)
_(eDK,eJL)
}
else{eDK.wxVkey=2
var oLL=_v()
_(eDK,oLL)
var xML=_oz(z,32,e,s,gg)
var oNL=_gd(x[25],xML,e_,d_)
if(oNL){
var fOL={}
var cur_globalf=gg.f
oLL.wxXCkey=3
oNL(fOL,fOL,oLL,gg)
gg.f=cur_globalf
}
else _w(xML,x[25],6,22)
}
var cPL=_mz(z,'van-popup',['closeOnClickOverlay',-1,'round',-1,'bind:close',33,'customStyle',1,'overlayStyle',2,'position',3,'show',4],[],e,s,gg)
var hQL=_mz(z,'van-picker',['showToolbar',-1,'bind:cancel',38,'bind:confirm',1,'columns',2,'defaultIndex',3,'id',4,'title',5,'valueKey',6],[],e,s,gg)
_(cPL,hQL)
_(r,cPL)
var oRL=_mz(z,'van-popup',['closeOnClickOverlay',-1,'round',-1,'bind:close',45,'customStyle',1,'overlayStyle',2,'position',3,'show',4],[],e,s,gg)
var cSL=_mz(z,'van-datetime-picker',['bind:cancel',50,'bind:confirm',1,'id',2,'minDate',3,'type',4,'value',5],[],e,s,gg)
_(oRL,cSL)
_(r,oRL)
eDK.wxXCkey=1
eDK.wxXCkey=3
tCK.pop()
tCK.pop()
return r
}
e_[x[25]]={f:m23,j:[],i:[],ti:[x[4],x[5]],ic:[]}
d_[x[26]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx2_25()
var lUL=e_[x[26]].i
_ai(lUL,x[4],e_,x[26],1,1)
_ai(lUL,x[5],e_,x[26],2,2)
var eXL=_n('navbar')
_rz(z,eXL,'title',0,e,s,gg)
_(r,eXL)
var aVL=_v()
_(r,aVL)
if(_oz(z,1,e,s,gg)){aVL.wxVkey=1
var bYL=_n('view')
_rz(z,bYL,'class',2,e,s,gg)
var x1L=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var f3L=_mz(z,'tabs',['active',5,'catchchange',1,'tabs',2],[],e,s,gg)
_(x1L,f3L)
var o2L=_v()
_(x1L,o2L)
if(_oz(z,8,e,s,gg)){o2L.wxVkey=1
}
o2L.wxXCkey=1
_(bYL,x1L)
var oZL=_v()
_(bYL,oZL)
if(_oz(z,9,e,s,gg)){oZL.wxVkey=1
var c4L=_n('view')
_rz(z,c4L,'class',10,e,s,gg)
var h5L=_v()
_(c4L,h5L)
if(_oz(z,11,e,s,gg)){h5L.wxVkey=1
var o6L=_n('view')
var c7L=_v()
_(o6L,c7L)
if(_oz(z,12,e,s,gg)){c7L.wxVkey=1
var o8L=_n('play-list')
_rz(z,o8L,'playList',13,e,s,gg)
_(c7L,o8L)
}
var l9L=_v()
_(o6L,l9L)
var a0L=_oz(z,15,e,s,gg)
var tAM=_gd(x[26],a0L,e_,d_)
if(tAM){
var eBM=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
l9L.wxXCkey=3
tAM(eBM,eBM,l9L,gg)
gg.f=cur_globalf
}
else _w(a0L,x[26],4,671)
c7L.wxXCkey=1
c7L.wxXCkey=3
_(h5L,o6L)
}
else{h5L.wxVkey=2
var bCM=_v()
_(h5L,bCM)
if(_oz(z,16,e,s,gg)){bCM.wxVkey=1
var oDM=_mz(z,'play-list',['bind:handleSetDefault',17,'playList',1],[],e,s,gg)
_(bCM,oDM)
}
var xEM=_v()
_(h5L,xEM)
var oFM=_oz(z,20,e,s,gg)
var fGM=_gd(x[26],oFM,e_,d_)
if(fGM){
var cHM=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
xEM.wxXCkey=3
fGM(cHM,cHM,xEM,gg)
gg.f=cur_globalf
}
else _w(oFM,x[26],4,933)
bCM.wxXCkey=1
bCM.wxXCkey=3
}
h5L.wxXCkey=1
h5L.wxXCkey=3
h5L.wxXCkey=3
_(oZL,c4L)
}
else{oZL.wxVkey=2
var hIM=_v()
_(oZL,hIM)
if(_oz(z,21,e,s,gg)){hIM.wxVkey=1
var oJM=_mz(z,'play-list',['bind:handleRemove',22,'bind:handleSetDefault',1,'playList',2],[],e,s,gg)
_(hIM,oJM)
var cKM=_v()
_(hIM,cKM)
var oLM=_oz(z,26,e,s,gg)
var lMM=_gd(x[26],oLM,e_,d_)
if(lMM){
var aNM=_1z(z,25,e,s,gg) || {}
var cur_globalf=gg.f
cKM.wxXCkey=3
lMM(aNM,aNM,cKM,gg)
gg.f=cur_globalf
}
else _w(oLM,x[26],4,1243)
}
hIM.wxXCkey=1
hIM.wxXCkey=3
}
oZL.wxXCkey=1
oZL.wxXCkey=3
oZL.wxXCkey=3
_(aVL,bYL)
}
else if(_oz(z,27,e,s,gg)){aVL.wxVkey=2
var tOM=_v()
_(aVL,tOM)
var ePM=_oz(z,28,e,s,gg)
var bQM=_gd(x[26],ePM,e_,d_)
if(bQM){
var oRM={}
var cur_globalf=gg.f
tOM.wxXCkey=3
bQM(oRM,oRM,tOM,gg)
gg.f=cur_globalf
}
else _w(ePM,x[26],6,44)
}
var tWL=_v()
_(r,tWL)
if(_oz(z,29,e,s,gg)){tWL.wxVkey=1
var xSM=_n('footer-bar')
var oTM=_n('van-row')
var fUM=_n('van-col')
_rz(z,fUM,'span',30,e,s,gg)
var cVM=_mz(z,'van-button',['block',-1,'square',-1,'type',31],[],e,s,gg)
_(fUM,cVM)
_(oTM,fUM)
_(xSM,oTM)
_(tWL,xSM)
}
else if(_oz(z,32,e,s,gg)){tWL.wxVkey=2
var hWM=_n('footer-bar')
var oXM=_n('van-row')
var cYM=_n('van-col')
_rz(z,cYM,'span',33,e,s,gg)
var oZM=_mz(z,'van-button',['block',-1,'square',-1,'type',34],[],e,s,gg)
_(cYM,oZM)
_(oXM,cYM)
_(hWM,oXM)
_(tWL,hWM)
}
aVL.wxXCkey=1
aVL.wxXCkey=3
tWL.wxXCkey=1
tWL.wxXCkey=3
tWL.wxXCkey=3
lUL.pop()
lUL.pop()
return r
}
e_[x[26]]={f:m24,j:[],i:[],ti:[x[4],x[5]],ic:[]}
d_[x[27]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx2_26()
var a2M=e_[x[27]].i
_ai(a2M,x[4],e_,x[27],1,1)
var t3M=_n('navbar')
_rz(z,t3M,'title',0,e,s,gg)
_(r,t3M)
var e4M=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var b5M=_v()
_(e4M,b5M)
if(_oz(z,3,e,s,gg)){b5M.wxVkey=1
}
else if(_oz(z,4,e,s,gg)){b5M.wxVkey=2
var o6M=_v()
_(b5M,o6M)
var x7M=_oz(z,5,e,s,gg)
var o8M=_gd(x[27],x7M,e_,d_)
if(o8M){
var f9M={}
var cur_globalf=gg.f
o6M.wxXCkey=3
o8M(f9M,f9M,o6M,gg)
gg.f=cur_globalf
}
else _w(x7M,x[27],3,278)
}
b5M.wxXCkey=1
_(r,e4M)
a2M.pop()
return r
}
e_[x[27]]={f:m25,j:[],i:[],ti:[x[4]],ic:[]}
d_[x[28]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx2_27()
var hAN=_mz(z,'navbar',['showLogo',-1,'backgroundColor',0,'holder',1,'title',1],[],e,s,gg)
_(r,hAN)
var oBN=_mz(z,'van-checkbox',['bind:change',3,'checkedColor',1,'iconSize',2,'value',3],[],e,s,gg)
_(r,oBN)
var cCN=_n('privacy-popup')
_(r,cCN)
return r
}
e_[x[28]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx2_28()
var lEN=e_[x[29]].i
_ai(lEN,x[5],e_,x[29],1,1)
_ai(lEN,x[30],e_,x[29],2,2)
var aFN=_n('navbar')
_rz(z,aFN,'title',0,e,s,gg)
_(r,aFN)
var tGN=_mz(z,'page-holder',['bind:retry',1,'state',1],[],e,s,gg)
var eHN=_n('view')
_rz(z,eHN,'class',3,e,s,gg)
var bIN=_mz(z,'tabs',['active',4,'catchchange',1,'tabs',2],[],e,s,gg)
_(eHN,bIN)
var oJN=_mz(z,'orderList',['bind:click',7,'bind:code',1,'orderList',2],[],e,s,gg)
_(eHN,oJN)
var xKN=_v()
_(eHN,xKN)
var oLN=_oz(z,11,e,s,gg)
var fMN=_gd(x[29],oLN,e_,d_)
if(fMN){
var cNN=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
xKN.wxXCkey=3
fMN(cNN,cNN,xKN,gg)
gg.f=cur_globalf
}
else _w(oLN,x[29],4,371)
_(tGN,eHN)
_(r,tGN)
var hON=_mz(z,'writeoff-popup',['bind:close',12,'code',1,'show',2,'text1',3,'text2',4,'text3',5,'text4',6,'title',7],[],e,s,gg)
hON.rawAttr={"model:show":"{{showWriteOff}}",};_(r,hON)
lEN.pop()
lEN.pop()
return r
}
e_[x[29]]={f:m27,j:[],i:[],ti:[x[5],x[30]],ic:[]}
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
	__wxAppCode__['pages/my/activity/components/activity-module/index.json'] = {"component":true,"usingComponents":{"activity-card-list":"../../../../components/activity-card-list/index","van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/activity/components/activity-module/index.wxml'] = [$gwx2, './pages/my/activity/components/activity-module/index.wxml'];else __wxAppCode__['pages/my/activity/components/activity-module/index.wxml'] = $gwx2( './pages/my/activity/components/activity-module/index.wxml' );
		__wxAppCode__['pages/my/activity/index.json'] = {"navigationBarTitleText":"我的活动","usingComponents":{"activity-module":"./components/activity-module/index","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/activity/index.wxml'] = [$gwx2, './pages/my/activity/index.wxml'];else __wxAppCode__['pages/my/activity/index.wxml'] = $gwx2( './pages/my/activity/index.wxml' );
		__wxAppCode__['pages/my/components/play-list/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/components/play-list/index.wxml'] = [$gwx2, './pages/my/components/play-list/index.wxml'];else __wxAppCode__['pages/my/components/play-list/index.wxml'] = $gwx2( './pages/my/components/play-list/index.wxml' );
		__wxAppCode__['pages/my/coupon/index.json'] = {"navigationBarTitleText":"优惠券管理","usingComponents":{"coupon-list":"../../components/coupon-list/index","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/coupon/index.wxml'] = [$gwx2, './pages/my/coupon/index.wxml'];else __wxAppCode__['pages/my/coupon/index.wxml'] = $gwx2( './pages/my/coupon/index.wxml' );
		__wxAppCode__['pages/my/course/index.json'] = {"navigationBarTitleText":"我的课程","usingComponents":{"course-list":"../../components/course-list/course-list","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/course/index.wxml'] = [$gwx2, './pages/my/course/index.wxml'];else __wxAppCode__['pages/my/course/index.wxml'] = $gwx2( './pages/my/course/index.wxml' );
		__wxAppCode__['pages/my/game/components/skiing-list/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/game/components/skiing-list/index.wxml'] = [$gwx2, './pages/my/game/components/skiing-list/index.wxml'];else __wxAppCode__['pages/my/game/components/skiing-list/index.wxml'] = $gwx2( './pages/my/game/components/skiing-list/index.wxml' );
		__wxAppCode__['pages/my/game/components/tennis-list/index.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/game/components/tennis-list/index.wxml'] = [$gwx2, './pages/my/game/components/tennis-list/index.wxml'];else __wxAppCode__['pages/my/game/components/tennis-list/index.wxml'] = $gwx2( './pages/my/game/components/tennis-list/index.wxml' );
		__wxAppCode__['pages/my/game/index.json'] = {"navigationBarTitleText":"我的赛事","usingComponents":{"dropdownMenu":"../../components/dropdownMenu/index","tennis-list":"../game/components/tennis-list/index","skiing-list":"../game/components/skiing-list/index","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/game/index.wxml'] = [$gwx2, './pages/my/game/index.wxml'];else __wxAppCode__['pages/my/game/index.wxml'] = $gwx2( './pages/my/game/index.wxml' );
		__wxAppCode__['pages/my/help/index.json'] = {"navigationBarTitleText":"帮助中心","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/help/index.wxml'] = [$gwx2, './pages/my/help/index.wxml'];else __wxAppCode__['pages/my/help/index.wxml'] = $gwx2( './pages/my/help/index.wxml' );
		__wxAppCode__['pages/my/information/index.json'] = {"navigationBarTitleText":"我的资料","usingComponents":{"multi-picker":"../../../components/multi-picker/index","marry-picker":"../../../components/marry-picker/index","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/information/index.wxml'] = [$gwx2, './pages/my/information/index.wxml'];else __wxAppCode__['pages/my/information/index.wxml'] = $gwx2( './pages/my/information/index.wxml' );
		__wxAppCode__['pages/my/match/components/chinaopenmatch-list/chinaopenmatch-list.json'] = {"component":true,"usingComponents":{"my-match-card":"../my-match-card/my-match-card","match-title":"../match-title/match-title","match-infos":"../match-infos/match-infos","match-state":"../match-state/match-state","match-button":"../match-button/match-button","match-grid-item":"../match-grid-item/match-grid-item","van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/match/components/chinaopenmatch-list/chinaopenmatch-list.wxml'] = [$gwx2, './pages/my/match/components/chinaopenmatch-list/chinaopenmatch-list.wxml'];else __wxAppCode__['pages/my/match/components/chinaopenmatch-list/chinaopenmatch-list.wxml'] = $gwx2( './pages/my/match/components/chinaopenmatch-list/chinaopenmatch-list.wxml' );
		__wxAppCode__['pages/my/match/components/cityMatch-list/cityMatch-list.json'] = {"component":true,"usingComponents":{"my-match-card":"../my-match-card/my-match-card","match-title":"../match-title/match-title","match-infos":"../match-infos/match-infos","match-state":"../match-state/match-state","match-button":"../match-button/match-button","match-grid-item":"../match-grid-item/match-grid-item","van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/match/components/cityMatch-list/cityMatch-list.wxml'] = [$gwx2, './pages/my/match/components/cityMatch-list/cityMatch-list.wxml'];else __wxAppCode__['pages/my/match/components/cityMatch-list/cityMatch-list.wxml'] = $gwx2( './pages/my/match/components/cityMatch-list/cityMatch-list.wxml' );
		__wxAppCode__['pages/my/match/components/match-button/match-button.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/match/components/match-button/match-button.wxml'] = [$gwx2, './pages/my/match/components/match-button/match-button.wxml'];else __wxAppCode__['pages/my/match/components/match-button/match-button.wxml'] = $gwx2( './pages/my/match/components/match-button/match-button.wxml' );
		__wxAppCode__['pages/my/match/components/match-grid-item/match-grid-item.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/match/components/match-grid-item/match-grid-item.wxml'] = [$gwx2, './pages/my/match/components/match-grid-item/match-grid-item.wxml'];else __wxAppCode__['pages/my/match/components/match-grid-item/match-grid-item.wxml'] = $gwx2( './pages/my/match/components/match-grid-item/match-grid-item.wxml' );
		__wxAppCode__['pages/my/match/components/match-infos/match-infos.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/match/components/match-infos/match-infos.wxml'] = [$gwx2, './pages/my/match/components/match-infos/match-infos.wxml'];else __wxAppCode__['pages/my/match/components/match-infos/match-infos.wxml'] = $gwx2( './pages/my/match/components/match-infos/match-infos.wxml' );
		__wxAppCode__['pages/my/match/components/match-state/match-state.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/match/components/match-state/match-state.wxml'] = [$gwx2, './pages/my/match/components/match-state/match-state.wxml'];else __wxAppCode__['pages/my/match/components/match-state/match-state.wxml'] = $gwx2( './pages/my/match/components/match-state/match-state.wxml' );
		__wxAppCode__['pages/my/match/components/match-title/match-title.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/match/components/match-title/match-title.wxml'] = [$gwx2, './pages/my/match/components/match-title/match-title.wxml'];else __wxAppCode__['pages/my/match/components/match-title/match-title.wxml'] = $gwx2( './pages/my/match/components/match-title/match-title.wxml' );
		__wxAppCode__['pages/my/match/components/my-match-card/my-match-card.json'] = {"component":true,"usingComponents":{"van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/match/components/my-match-card/my-match-card.wxml'] = [$gwx2, './pages/my/match/components/my-match-card/my-match-card.wxml'];else __wxAppCode__['pages/my/match/components/my-match-card/my-match-card.wxml'] = $gwx2( './pages/my/match/components/my-match-card/my-match-card.wxml' );
		__wxAppCode__['pages/my/match/components/ptr-list/ptr-list.json'] = {"component":true,"usingComponents":{"my-match-card":"../my-match-card/my-match-card","match-title":"../match-title/match-title","match-infos":"../match-infos/match-infos","match-state":"../match-state/match-state","match-button":"../match-button/match-button","match-grid-item":"../match-grid-item/match-grid-item","van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/match/components/ptr-list/ptr-list.wxml'] = [$gwx2, './pages/my/match/components/ptr-list/ptr-list.wxml'];else __wxAppCode__['pages/my/match/components/ptr-list/ptr-list.wxml'] = $gwx2( './pages/my/match/components/ptr-list/ptr-list.wxml' );
		__wxAppCode__['pages/my/match/components/skiing-list/skiing-list.json'] = {"component":true,"usingComponents":{"my-match-card":"../my-match-card/my-match-card","match-title":"../match-title/match-title","match-infos":"../match-infos/match-infos","match-state":"../match-state/match-state","match-button":"../match-button/match-button","match-grid-item":"../match-grid-item/match-grid-item","van-datetime-picker":"../../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../../@vant/weapp/dist/toast/index","van-button":"../../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../../@vant/weapp/dist/card/index","van-cell":"../../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../../@vant/weapp/dist/field/index","van-icon":"../../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../../@vant/weapp/dist/popup/index","van-search":"../../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../../@vant/weapp/dist/transition/index","van-row":"../../../../../@vant/weapp/dist/row/index","van-col":"../../../../../@vant/weapp/dist/col/index","convert-image":"../../../../../components/convertImg/convertImg","navbar":"../../../../../components/navbar/index","nav-box":"../../../../../components/nav/nav-box/index","nav-holder":"../../../../../components/nav/nav-holder/index","nav-logo":"../../../../../components/nav/nav-logo/index","mp-loading":"../../../../../components/mp-loading/index","register-dialog":"../../../../../components/register-dialog/index","exchangeList":"../../../../../components/exchangeList/index","custom-module":"../../../../../components/custom-module/index","module-index":"../../../../../components/custom-module/module-index/index","filter-bar":"../../../../../components/filter-bar/filter-bar","state-tag":"../../../../../components/state-tag/state-tag","tabs":"../../../../../components/tabs/index","empty":"../../../../../components/empty/index","footer-bar":"../../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../../components/agreement-popup/agreement-popup","pagination":"../../../../../components/pagination/index","success":"../../../../../components/success/success","section-title":"../../../../../components/section-title/section-title","qrcode":"../../../../../components/qrcode/qrcode","writeoff-popup":"../../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../../components/activity-tabs/activity-tabs","match-card":"../../../../../components/match-card/match-card","movable-float":"../../../../../components/movable-float/movable-float","event-card":"../../../../../components/event-card/event-card","page-holder":"../../../../../components/page-holder/page-holder","point-confirmation":"../../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/match/components/skiing-list/skiing-list.wxml'] = [$gwx2, './pages/my/match/components/skiing-list/skiing-list.wxml'];else __wxAppCode__['pages/my/match/components/skiing-list/skiing-list.wxml'] = $gwx2( './pages/my/match/components/skiing-list/skiing-list.wxml' );
		__wxAppCode__['pages/my/match/index.json'] = {"navigationBarTitleText":"我的赛事","usingComponents":{"chinaopenmatch-list":"./components/chinaopenmatch-list/chinaopenmatch-list","skiing-list":"./components/skiing-list/skiing-list","ptr-list":"./components/ptr-list/ptr-list","cityMatch-list":"./components/cityMatch-list/cityMatch-list","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/match/index.wxml'] = [$gwx2, './pages/my/match/index.wxml'];else __wxAppCode__['pages/my/match/index.wxml'] = $gwx2( './pages/my/match/index.wxml' );
		__wxAppCode__['pages/my/myaddress/myaddress.json'] = {"navigationBarTitleText":"地址管理","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/myaddress/myaddress.wxml'] = [$gwx2, './pages/my/myaddress/myaddress.wxml'];else __wxAppCode__['pages/my/myaddress/myaddress.wxml'] = $gwx2( './pages/my/myaddress/myaddress.wxml' );
		__wxAppCode__['pages/my/myaddressedit/myaddressedit.json'] = {"navigationBarTitleText":"添加/编辑地址","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/myaddressedit/myaddressedit.wxml'] = [$gwx2, './pages/my/myaddressedit/myaddressedit.wxml'];else __wxAppCode__['pages/my/myaddressedit/myaddressedit.wxml'] = $gwx2( './pages/my/myaddressedit/myaddressedit.wxml' );
		__wxAppCode__['pages/my/player/detail/index.json'] = {"navigationBarTitleText":"参赛选手资料","usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/player/detail/index.wxml'] = [$gwx2, './pages/my/player/detail/index.wxml'];else __wxAppCode__['pages/my/player/detail/index.wxml'] = $gwx2( './pages/my/player/detail/index.wxml' );
		__wxAppCode__['pages/my/player/list/index.json'] = {"navigationBarTitleText":"滑雪选手信息管理","usingComponents":{"play-list":"../../components/play-list/index","van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/player/list/index.wxml'] = [$gwx2, './pages/my/player/list/index.wxml'];else __wxAppCode__['pages/my/player/list/index.wxml'] = $gwx2( './pages/my/player/list/index.wxml' );
		__wxAppCode__['pages/my/privacy/index.json'] = {"navigationBarTitleText":"个人信息保护政策","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/privacy/index.wxml'] = [$gwx2, './pages/my/privacy/index.wxml'];else __wxAppCode__['pages/my/privacy/index.wxml'] = $gwx2( './pages/my/privacy/index.wxml' );
		__wxAppCode__['pages/my/register/index.json'] = {"navigationBarTitleText":"登录注册","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/register/index.wxml'] = [$gwx2, './pages/my/register/index.wxml'];else __wxAppCode__['pages/my/register/index.wxml'] = $gwx2( './pages/my/register/index.wxml' );
		__wxAppCode__['pages/my/reservation/reservation.json'] = {"navigationBarTitleText":"我的预约","usingComponents":{"orderList":"../../../components/orderList/index","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/my/reservation/reservation.wxml'] = [$gwx2, './pages/my/reservation/reservation.wxml'];else __wxAppCode__['pages/my/reservation/reservation.wxml'] = $gwx2( './pages/my/reservation/reservation.wxml' );
	
	define("pages/my/subpackage_common.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[7338],{26939:e=>{var a={card_type:{1:"身份证",2:"护照",3:"港澳通行证",4:"台湾同胞证",5:"其他"},sex:{1:"男",2:"女"},has_exp:{1:"有",0:"无"},match_number:{0:"未参加过",1:"1-3次",2:"3-5次以上",3:"5次以上"}};e.exports={enums:a,enumToOptions:function(e){var r=a[e];if(r){var n=[];for(var u in r)n.push({label:r[u],value:u});return n}},valueToLabel:function(e,r){var n=a[r];return n?n[e]:""}}}}]);
//# sourceMappingURL=subpackage_common.js.map 
 			}); 
		__wxRoute = 'pages/my/activity/components/activity-module/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/activity/components/activity-module/index.js';	define("pages/my/activity/components/activity-module/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[665],{47961:(e,t,a)=>{a(87203);var o=a(25611).tennisModule;Component({properties:{module:{type:String,value:o},isEnrolled:{type:Number,value:1}},data:{pageComId:"paginationComp",url:"/gatepath/wilsonwechat.wyouth.activity.myActivityList"},observers:{},methods:{getModuleParam:function(){return{module_alias:this.data.module}},loadMore:function(){var e,t=this.getPageCom();null==t||null===(e=t.loadMore)||void 0===e||e.call(t)},reload:function(){var e,t=this.getPageCom();null==t||null===(e=t.reload)||void 0===e||e.call(t)},getPageCom:function(){var e=this.data.pageComId;return this.selectComponent("#".concat(e))},onTap:function(e){var t=this,a=e.detail.item,o="/pages/activity/result/index?did=".concat(a.did,"&my_list_id=").concat(a.my_list_id,"&id_enroll=").concat(a.id_enroll);wx.navigateTo({url:o,success:function(e){e.eventChannel.on("cancel",(function(){return t.reload()}))}})}}})},87203:(e,t,a)=>{a.r(t)}},e=>{e.O(0,[1216,9351],(()=>(47961,e(e.s=47961)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/activity/components/activity-module/index.js");
 		__wxRoute = 'pages/my/components/play-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/components/play-list/index.js';	define("pages/my/components/play-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[9082],{95260:(e,t,a)=>{"use strict";var n=a(19193),r=n(a(98896)),s=n(a(40516));a(61562);var c=getApp().globalData.icons;Component({properties:{playList:{type:Object,value:!1,observer:function(e,t){var a;"2"==e.idModule&&e.list.map((function(e){1==e.is_default&&(a=e.id)})),this.setData({checkedRadio:a})}}},data:{icons:c,checkedRadio:"",tennisBg:a(47286),skiBg:a(66480)},attached:function(){},methods:{onChange:function(e){this.setData({checkedRadio:e.detail})},handleRemove:function(e){var t=this;return(0,s.default)(r.default.mark((function a(){var n;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,wx.showModal({title:"是否确定删除当前选手信息"});case 2:if(a.sent.confirm){a.next=5;break}return a.abrupt("return");case 5:n=e.currentTarget.dataset.player,t.triggerEvent("handleRemove",n);case 7:case"end":return a.stop()}}),a)})))()},handleSetDefault:function(e){var t=e.currentTarget.dataset.player;this.triggerEvent("handleSetDefault",t)}}})},61562:(e,t,a)=>{"use strict";a.r(t)},66480:(e,t,a)=>{e.exports=a.p+"assets/ski-bg.ecd08d8552b643a23621f9d054ac7b32.png"},47286:(e,t,a)=>{e.exports=a.p+"assets/tennis-bg.0c21bf79dc123dd59e7e2e4c07a5295f.png"}},e=>{e.O(0,[1216],(()=>(95260,e(e.s=95260)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/components/play-list/index.js");
 		__wxRoute = 'pages/my/game/components/skiing-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/game/components/skiing-list/index.js';	define("pages/my/game/components/skiing-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[1161],{45545:(t,a,e)=>{e(31635);var i=getApp().globalData.icons;e(12328),Component({properties:{skiingGame:{type:Object,value:!1}},data:{icons:i,isShow:!1,id_match:"",match_title:""},attached:function(){},methods:{getMatchDetail:function(t){var a=t.currentTarget.dataset.id_match,e="/pages/match/match-detail/index?id_match=".concat(a);wx.navigateTo({url:e})},getapply:function(t){var a=t.currentTarget.dataset,e=a.id_match,i=a.match_title;this.setData({id_match:e,match_title:i,isShow:!0})},onApplyConfirm:function(){var t=this.data.id_match;this.triggerEvent("click",{id_match:t})}}})},31635:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(45545,t(t.s=45545)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/game/components/skiing-list/index.js");
 		__wxRoute = 'pages/my/game/components/tennis-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/game/components/tennis-list/index.js';	define("pages/my/game/components/tennis-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[5371],{32461:(e,a,s)=>{s(29723);var l=getApp().globalData.icons,t={冠:l.medal1st,亚:l.medal2nd,季:l.medal3rd};Component({properties:{game:{type:Object,value:!1}},data:{icons:l,medals:t},attached:function(){},methods:{}})},29723:(e,a,s)=>{s.r(a)}},e=>{e(e.s=32461)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/game/components/tennis-list/index.js");
 		__wxRoute = 'pages/my/match/components/chinaopenmatch-list/chinaopenmatch-list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/match/components/chinaopenmatch-list/chinaopenmatch-list.js';	define("pages/my/match/components/chinaopenmatch-list/chinaopenmatch-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[1605],{37923:(t,a,e)=>{var n=e(19193),i=n(e(98896)),r=n(e(70050)),s=n(e(40516));e(74098);var c=getApp().globalData.icons,o="/gatepath/wechat.club.chinaopenmatch.mymatch",l=e(34282).post,d=e(41038),u={冠:c.medal1st,亚:c.medal2nd,季:c.medal3rd};Component({properties:{},data:{icons:c,loading:!1,more:!0,limit:10,page:1,list:[]},lifetimes:{attached:function(){this.next()}},methods:{getList:function(){var t=arguments,a=this;return(0,s.default)(i.default.mark((function e(){var n,s,c,d,u,m,p,f,h,b,x,T,D;return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.length>0&&void 0!==t[0]&&t[0],s=a.data,c=s.loading,d=s.more,u=n?1:a.data.page,m=n?a.data.limit*(a.data.page-1):a.data.limit,n||!c&&d){e.next=6;break}return e.abrupt("return");case 6:return a.setData({loading:!0}),e.next=9,l({url:o,data:{limit:m,page:u}});case 9:if(p=e.sent,f=p.data,h=f.status,b=f.data,a.setData({loading:!1}),1===h&&b){e.next=16;break}return e.abrupt("return");case 16:b.list.forEach(g),x=m*u<b.total,T=n?b.list:[].concat((0,r.default)(a.data.list),(0,r.default)(b.list)),D=n?a.data.page:a.data.page+1,a.setData({list:T,page:D,more:x});case 21:case"end":return e.stop()}}),e)})))()},next:function(){this.getList()},reload:function(){this.setData({list:[],page:1,more:!0}),this.next()},refresh:function(){this.getList(!0)},toDetail:function(t){console.log("detail");var a=t.currentTarget.dataset.item,e="/pages/game/match/index?id=".concat(a.matchGuid);wx.navigateTo({url:e})},toResult:function(t){var a=t.currentTarget.dataset.item,e="/pages/game/result/index?matchGuid=".concat(a.matchGuid,"&eventGuid=").concat(a.matchDetailGuid,"&applyId=").concat(a.applyId);wx.navigateTo({url:e})},toMyResult:function(t){var a=t.currentTarget.dataset.item,e="/pages/game/my-result/index?matchId=".concat(a.matchGuid,"&matchDetailGuid=").concat(a.matchDetailGuid);wx.navigateTo({url:e})}}});var m={1:"报名成功",2:"待支付",3:"报名成功",4:"已退款",5:"已退赛"},p={1:"normal",2:"danger",3:"normal",4:"fail",5:"fail"};function g(t){t.startDateText=d(t.startTime).format("YYYY/MM/DD"),t.endDateText=d(t.endTime).format("YYYY/MM/DD");var a=t.applyPayState,e=t.canPay,n=t.applyPayExpireTime,i=t.matchState;return t.stateText=m[a],t.stateType=p[a],2===a&&(e?n>0&&(t.countdown=!0):(t.stateText="已超时",t.stateType="fail")),t.btnDisabled=!1,t.btnFn="toDetail",11===i?(t.btnText="已结束",t.btnDisabled=!0):12===i?t.btnText="赛事直播":1===a||3===a?t.btnText="即将开赛":2===a&&e?(t.btnText="去支付",t.btnFn="toResult"):(t.btnText="报名中",t.btnDisabled=!0),t.rankIcon="",u[t.bestRecord]?t.rankIcon=u[t.bestRecord]:t.bestRecord&&!isNaN(t.bestRecord)||(t.rankIcon=c.gameScore),t}},74098:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(37923,t(t.s=37923)))),t.O()}]);
//# sourceMappingURL=chinaopenmatch-list.js.map 
 			}); 	require("pages/my/match/components/chinaopenmatch-list/chinaopenmatch-list.js");
 		__wxRoute = 'pages/my/match/components/cityMatch-list/cityMatch-list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/match/components/cityMatch-list/cityMatch-list.js';	define("pages/my/match/components/cityMatch-list/cityMatch-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[4515],{24734:(t,a,e)=>{var s=e(19193),r=s(e(98896)),n=s(e(70050)),i=s(e(40516));e(2897);var o=getApp().globalData.icons,l="/gatepath/wechat.club.match.getUserMatchList",u=e(34282).post,c=e(41038),d={1:"已退赛",2:"报名中",3:"已报名"},m={0:"normal",1:"fail",2:"normal",3:"normal"},p={0:"未支付",1:"已支付"};function f(t){return t.startDateText=c(t.startTime).format("YYYY/MM/DD"),t.endDateText=c(t.endTime).format("YYYY/MM/DD"),3==t.enroll_status?(t.stateText=p[t.offline_pay_status],t.stateType=m[t.offline_pay_status]):(t.stateText=d[t.enroll_status],t.stateType=m[t.enroll_status]),t}Component({properties:{id_module:{type:Number,value:1}},data:{icons:o,loading:!1,more:!0,limit:10,page:1,list:[]},lifetimes:{attached:function(){this.next()}},methods:{getList:function(){var t=arguments,a=this;return(0,i.default)(r.default.mark((function e(){var s,i,o,c,d,m,p,g,h,_,x,b,v,D;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=t.length>0&&void 0!==t[0]&&t[0],i=a.properties.id_module,o=a.data,c=o.loading,d=o.more,m=s?1:a.data.page,p=s?a.data.limit*(a.data.page-1):a.data.limit,s||!c&&d){e.next=7;break}return e.abrupt("return");case 7:return a.setData({loading:!0}),e.next=10,u({url:l,data:{limit:p,page:m,id_module:i}});case 10:if(g=e.sent,h=g.data,_=h.status,x=h.data,a.setData({loading:!1}),1===_&&x){e.next=17;break}return e.abrupt("return");case 17:x.list.forEach(f),b=p*m<x.total,v=s?x.list:[].concat((0,n.default)(a.data.list),(0,n.default)(x.list)),D=s?a.data.page:a.data.page+1,a.setData({list:v,page:D,more:b});case 22:case"end":return e.stop()}}),e)})))()},next:function(){this.getList()},refresh:function(){this.getList(!0)},toResult:function(t){var a,e=t.currentTarget.dataset.item;a=1===e.enroll_status?"/pages/region-match/match/index?id=".concat(e.id_match):"/pages/region-match/result/index?id_match=".concat(e.id_match),wx.navigateTo({url:a})}}})},2897:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(24734,t(t.s=24734)))),t.O()}]);
//# sourceMappingURL=cityMatch-list.js.map 
 			}); 	require("pages/my/match/components/cityMatch-list/cityMatch-list.js");
 		__wxRoute = 'pages/my/match/components/match-button/match-button';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/match/components/match-button/match-button.js';	define("pages/my/match/components/match-button/match-button.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[9175],{24007:(e,a,s)=>{s(51162),Component({properties:{disabled:{type:Boolean,value:!1}}})},51162:(e,a,s)=>{s.r(a)}},e=>{e(e.s=24007)}]);
//# sourceMappingURL=match-button.js.map 
 			}); 	require("pages/my/match/components/match-button/match-button.js");
 		__wxRoute = 'pages/my/match/components/match-grid-item/match-grid-item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/match/components/match-grid-item/match-grid-item.js';	define("pages/my/match/components/match-grid-item/match-grid-item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[2077],{91634:(e,o,s)=>{s(2904),Component({options:{multipleSlots:!0},properties:{icon:String,text:String}})},2904:(e,o,s)=>{s.r(o)}},e=>{e(e.s=91634)}]);
//# sourceMappingURL=match-grid-item.js.map 
 			}); 	require("pages/my/match/components/match-grid-item/match-grid-item.js");
 		__wxRoute = 'pages/my/match/components/match-infos/match-infos';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/match/components/match-infos/match-infos.js';	define("pages/my/match/components/match-infos/match-infos.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[644],{81844:(e,s,l)=>{l(41295),Component({options:{multipleSlots:!0}})},41295:(e,s,l)=>{l.r(s)}},e=>{e(e.s=81844)}]);
//# sourceMappingURL=match-infos.js.map 
 			}); 	require("pages/my/match/components/match-infos/match-infos.js");
 		__wxRoute = 'pages/my/match/components/match-state/match-state';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/match/components/match-state/match-state.js';	define("pages/my/match/components/match-state/match-state.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[2288],{4457:(e,p,a)=>{a(37014),Component({properties:{type:{type:String,value:"normal"}}})},37014:(e,p,a)=>{a.r(p)}},e=>{e(e.s=4457)}]);
//# sourceMappingURL=match-state.js.map 
 			}); 	require("pages/my/match/components/match-state/match-state.js");
 		__wxRoute = 'pages/my/match/components/match-title/match-title';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/match/components/match-title/match-title.js';	define("pages/my/match/components/match-title/match-title.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[258],{7707:(e,s,l)=>{l(88618),Component({options:{multipleSlots:!0}})},88618:(e,s,l)=>{l.r(s)}},e=>{e(e.s=7707)}]);
//# sourceMappingURL=match-title.js.map 
 			}); 	require("pages/my/match/components/match-title/match-title.js");
 		__wxRoute = 'pages/my/match/components/my-match-card/my-match-card';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/match/components/my-match-card/my-match-card.js';	define("pages/my/match/components/my-match-card/my-match-card.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[9246],{54762:(e,s,o)=>{o(61062),Component({options:{multipleSlots:!0},properties:{bgImage:String}})},61062:(e,s,o)=>{o.r(s)}},e=>{e(e.s=54762)}]);
//# sourceMappingURL=my-match-card.js.map 
 			}); 	require("pages/my/match/components/my-match-card/my-match-card.js");
 		__wxRoute = 'pages/my/match/components/ptr-list/ptr-list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/match/components/ptr-list/ptr-list.js';	define("pages/my/match/components/ptr-list/ptr-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[8913],{24287:(t,a,e)=>{var r=e(19193),n=r(e(98896)),i=r(e(70050)),s=r(e(40516));e(80863);var l=getApp().globalData.icons,o="/gatepath/wechat.club.ptr.getMyEnrollList",g=e(34282).post,u=e(41038),f=e(84640).toResult,c=e(45770),d=c.MY_MATCH_STATE_NAME,p=c.MY_MATCH_STATE,m=c.EXIT_AUDIT_STATE_NAME;function h(t){return t.starttime=u(t.starttime).format("YYYY/MM/DD"),t.endtime=u(t.endtime).format("YYYY/MM/DD"),t.flagname=d[t.setflag]||t.setflag,t.setflag===p.UNPAY?(t.canPay=!0,t.flagtype="danger"):t.setflag===p.SUCCESS?(t.flagtype="normal",t.exitflag&&(t.flagname="退赛"+m[t.exitflag],t.flagtype="danger")):t.flagtype="fail",t}Component({properties:{},data:{icons:l,loading:!1,more:!0,limit:10,page:1,list:[],isShow:!1,id_match:"",match_title:""},lifetimes:{attached:function(){this.next()}},methods:{getList:function(){var t=arguments,a=this;return(0,s.default)(n.default.mark((function e(){var r,s,l,u,f,c,d,p,m,T,x,D,M,Y;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=t.length>0&&void 0!==t[0]&&t[0],s=a.data,l=s.loading,u=s.more,f=r?1:a.data.page,c=r?a.data.limit*(a.data.page-1):a.data.limit,r||!l&&u){e.next=6;break}return e.abrupt("return");case 6:return a.setData({loading:!0}),e.next=9,g({url:o,data:{pageSize:c,page:f}});case 9:if(d=e.sent,p=d.data,m=p.status,T=p.data,a.setData({loading:!1}),1===m&&T){e.next=17;break}return a.setData({more:!1}),e.abrupt("return");case 17:(x=T.group||[]).forEach(h),D=c*f<T.total,M=r?x:[].concat((0,i.default)(a.data.list),(0,i.default)(x)),Y=r?a.data.page:a.data.page+1,a.setData({list:M,page:Y,more:D});case 23:case"end":return e.stop()}}),e)})))()},next:function(){this.getList()},reload:function(){this.setData({list:[],page:1,more:!0}),this.next()},refresh:function(){this.getList(!0)},toResult:function(t){var a=t.currentTarget.dataset.item,e="/pages/ptr/result/index?enrollId=".concat(a.id);wx.navigateTo({url:e})},toPay:function(t){var a=t.currentTarget.dataset.item;f(a.signcode)}}})},80863:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(24287,t(t.s=24287)))),t.O()}]);
//# sourceMappingURL=ptr-list.js.map 
 			}); 	require("pages/my/match/components/ptr-list/ptr-list.js");
 		__wxRoute = 'pages/my/match/components/skiing-list/skiing-list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/match/components/skiing-list/skiing-list.js';	define("pages/my/match/components/skiing-list/skiing-list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[9960],{61096:(t,a,e)=>{var i=e(19193),n=i(e(98896)),r=i(e(70050)),s=i(e(40516));e(53689);var c=getApp().globalData.icons,o="/gatepath/wechat.club.match.getUserMatchList",l=e(34282).post,d=e(41038);function u(t){return t.start_time=d(t.start_time).format("YYYY/MM/DD HH:mm:ss"),t}Component({properties:{},data:{icons:c,loading:!1,more:!0,limit:10,page:1,list:[],isShow:!1,id_match:"",match_title:""},lifetimes:{attached:function(){this.next()}},methods:{getList:function(){var t=arguments,a=this;return(0,s.default)(n.default.mark((function e(){var i,s,c,d,h,m,g,p,f,_,v,x,b;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.length>0&&void 0!==t[0]&&t[0],s=a.data,c=s.loading,d=s.more,h=i?1:a.data.page,m=i?a.data.limit*(a.data.page-1):a.data.limit,i||!c&&d){e.next=6;break}return e.abrupt("return");case 6:return a.setData({loading:!0}),e.next=9,l({url:o,data:{limit:m,page:h,id_module:2}});case 9:if(g=e.sent,p=g.data,f=p.status,_=p.data,a.setData({loading:!1}),1===f&&_){e.next=16;break}return e.abrupt("return");case 16:_.list.forEach(u),v=m*h<_.total,x=i?_.list:[].concat((0,r.default)(a.data.list),(0,r.default)(_.list)),b=i?a.data.page:a.data.page+1,a.setData({list:x,page:b,more:v});case 21:case"end":return e.stop()}}),e)})))()},next:function(){this.getList()},reload:function(){this.setData({list:[],page:1,more:!0}),this.next()},refresh:function(){},getMatchDetail:function(t){var a=t.currentTarget.dataset.id_match,e="/pages/match/match-detail/index?id_match=".concat(a);wx.navigateTo({url:e})},getapply:function(t){var a=t.currentTarget.dataset,e=a.id_match,i=a.match_title;this.setData({id_match:e,match_title:i,isShow:!0})},onApplyConfirm:function(){var t=this.data.id_match;this.triggerEvent("click",{id_match:t})},toResult:function(t){var a,e=t.currentTarget.dataset.item;a=1===e.enroll_status?"/pages/match/match-detail/index?id_match=".concat(e.id_match):"/pages/match/result/index?id_match=".concat(e.id_match),wx.navigateTo({url:a})}}})},53689:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(61096,t(t.s=61096)))),t.O()}]);
//# sourceMappingURL=skiing-list.js.map 
 			}); 	require("pages/my/match/components/skiing-list/skiing-list.js");
 		__wxRoute = 'pages/my/help/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/help/index.js';	define("pages/my/help/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[6248],{22663:(t,a,e)=>{"use strict";var n=e(19193),o=n(e(98896)),s=n(e(40516));e(30199);var u=getApp(),c=e(34282).post,r=u.globalData.isiPhoneX;Page({data:{showPage:null,show:!1,bottomH:r?68:0,code:e(37463)},getShopSettingAttrValue:function(){var t=this;return(0,s.default)(o.default.mark((function a(){var e,n,s,u;return o.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,c({url:"/gatepath/wechat.Club.Common.getShopSettingAttrValue",data:{attr_name:"commondata"},success:function(){return t.setData({showPage:!0})},fail:function(){return t.setData({showPage:!1})}});case 2:e=a.sent,n=e.data,s=n.status,u=n.data,1===s&&u&&t.setData({helpData:u});case 7:case"end":return a.stop()}}),a)})))()},onLoad:function(t){this.getShopSettingAttrValue()},openCode:function(){this.setData({show:!0})},onClose:function(){this.setData({show:!1})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}})},30199:(t,a,e)=>{"use strict";e.r(a)},37463:(t,a,e)=>{t.exports=e.p+"assets/code.54a281f19c6274fc580afa54bf9e6f11.png"}},t=>{t.O(0,[1216,9351],(()=>(22663,t(t.s=22663)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/help/index.js");
 		__wxRoute = 'pages/my/register/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/register/index.js';	define("pages/my/register/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[956],{51341:(e,t,a)=>{"use strict";var n=a(19193),o=n(a(98896)),r=n(a(80843)),s=n(a(40516));function i(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,n)}return a}a(84877);var u=getApp(),c=a(36303),l=c.getWxUserInfoWithProfile,f=c.getUserProfile,d=a(23939),p=u.globalData,m=p.isiPhoneX,h=p.topH,b=p.icons,g=p.query,v=a(9092).submitAnalysisRecord;Page({data:{icons:b,defaultAvatar:a(90838),isiPhoneX:m,bottomH:m?204:136,topH:h,privilege:[{name:"birthday",title:"生日礼",icon:a(55956)},{name:"hotsale",title:"享尖货",icon:a(61426)},{name:"integral",title:"玩积分",icon:a(87022)},{name:"wear",title:"学穿搭",icon:a(49047)},{name:"show",title:"品牌秀",icon:a(76801)}],agreement:{show:!1,infos:!1,load:!1},vipInfo:!1,bindPhone:!1,userInfo:!1,userAgree:!1,mobilephone:!1,openCard:!1,isRecord:!1},showAgreement:function(){wx.navigateTo({url:"/pages/my/privacy/index"})},changeAgreement:function(e){this.setData({userAgree:e.detail})},checkBeforeReg:function(){var e=this.data.userAgree,t="";if(""==t&&0==e&&(t="请先阅读并同意FILA个人信息保护政策"),""!=t)return wx.showToast({title:t,icon:"none",duration:2e3}),!1},getUserInfo:function(e){var t=this;return(0,s.default)(o.default.mark((function a(){var n;return o.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:n=e.detail.avatarUrl,t.setData({avatar:n}),n&&t.uploaderImage(n);case 3:case"end":return a.stop()}}),a)})))()},uploaderImage:function(e){return(0,s.default)(o.default.mark((function t(){var a;return o.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a=wx.getStorageSync("session3rd"),wx.uploadFile({url:"".concat(u.globalData.host).concat("/gatepath/wechat.club.upload.image"),filePath:e,name:"file",formData:{id_shop:u.globalData.shopId,session3rd:a},success:function(e){var t=JSON.parse(e.data).data.url;f(t,"")},fail:function(e){console.log("网络忙，请重试"),wx.showToast({title:e.errMsg||"网络忙，请重试",icon:"none",duration:2e3})}});case 2:case"end":return t.stop()}}),t)})))()},getUserPhoneNumber:function(e){var t=this;return(0,s.default)(o.default.mark((function a(){var n;return o.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:n=t,d.getUserPhoneNumber(u,e,n,(function(){wx.showToast({title:"绑定成功",icon:"success",duration:2e3}),n.setData({isRecord:!0}),setTimeout((function(){n.loadCenter()}),1500)}));case 2:case"end":return a.stop()}}),a)})))()},loadCenter:function(){var e=this;return(0,s.default)(o.default.mark((function t(){var a,n,r,s,i,c,f,p,m;return o.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.buriedParams,n={},a.utm_store_code&&(n.form_store_code=a.utm_store_code),t.prev=3,t.next=6,u.wxRequest({url:u.globalData.GET_USERINFO_URL,data:n});case 6:if(r=t.sent,1!=(s=r.data).status){t.next=30;break}i=s.data.bind,c=s.data.user_info?s.data.user_info:{},f=e.data,p=f.userInfo,m=f.isRecord,a.utm_event_type="2";try{wx.setStorageSync("vipInfos",p)}catch(e){console.error(e)}if(!i||1!=i){t.next=23;break}return u.globalData.bindPhone=!0,m&&a.utm_source&&v(u,a),wx.showToast({title:"您已注册",icon:"success",duration:2e3}),e.setData({mobilephone:c.mobilephone}),d.goBack(1500),t.abrupt("return",!1);case 23:p={avatarUrl:(null==c?void 0:c.head_img)||""},console.log("🚀 ~ loadCenter ~ app.globalData.hasonSho:",u.globalData.hasonShow),0==u.globalData.hasonShow&&null!=a&&a.utm_source&&(a.utm_event_type="1",v(u,a));case 26:c&&c.head_img&&(c.customer_name||c.name)?p={avatarUrl:c.head_img,nickName:c.customer_name||c.name}:l({success:function(t){u.globalData.userInfo=t.userInfo,e.setData({userInfo:t.userInfo})}}),e.setData({bindPhone:!(!i||1!=i),vipInfos:c,userInfo:p}),t.next=31;break;case 30:wx.showToast({title:s.msg||"网络忙，请重试",icon:"none",duration:2e3});case 31:t.next=37;break;case 33:t.prev=33,t.t0=t.catch(3),console.error(t.t0),wx.showToast({title:"请求用户信息失败，请重试",icon:"none",duration:2e3});case 37:case"end":return t.stop()}}),t,null,[[3,33]])})))()},initBuriedParams:function(e){var t,a,n,o,r;if((null===(t=g.q)||void 0===t?void 0:t.length)>0){var s=decodeURIComponent(g.q);if(s.indexOf("?")>0){var i=d.getRequest("?"+s.split("?")[1]);u.globalData.query=i,o=i}}else o=g;null!=e&&e.utm_source_name&&"登录注册"!=(null==e?void 0:e.utm_source_name)||null!==(a=o)&&void 0!==a&&a.utm_source_name&&"登录注册"!=(null===(n=o)||void 0===n?void 0:n.utm_source_name)?o.utm_source_name=(null==e?void 0:e.utm_source_name)||(null===(r=o)||void 0===r?void 0:r.utm_source_name)+"-登录注册":o.utm_source_name="登录注册",console.log("🚀 ~ initBuriedParams ~ buriedParams:",o),this.setData({buriedParams:o})},onLoad:function(e){this.initBuriedParams(e),this.loadCenter()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var e=function(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?i(Object(a),!0).forEach((function(t){(0,r.default)(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):i(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}({},u.globalData.shareInfos);return e}})},84877:(e,t,a)=>{"use strict";a.r(t)},90838:(e,t,a)=>{e.exports=a.p+"assets/avatar-unregister.cfe64fcb47c87e65b11ac68fe9c1fdf5.png"},55956:(e,t,a)=>{e.exports=a.p+"assets/i-birthday.97ee07ba9f049aedd7d1d52e1a88434f.png"},61426:(e,t,a)=>{e.exports=a.p+"assets/i-hotsale.5bb7ad59a07596cea60088b9c74b4de1.png"},87022:(e,t,a)=>{e.exports=a.p+"assets/i-integral.4ab6ec198580645849c7fed17db07160.png"},76801:(e,t,a)=>{e.exports=a.p+"assets/i-show.b369596f5f1851beac79caa845eb623f.png"},49047:(e,t,a)=>{e.exports=a.p+"assets/i-wear.d459a7701897f2f65163b24d7ef6bb0c.png"}},e=>{e.O(0,[1216,9351],(()=>(51341,e(e.s=51341)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/register/index.js");
 		__wxRoute = 'pages/my/privacy/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/privacy/index.js';	define("pages/my/privacy/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[1768],{97705:(e,t,n)=>{var r=n(19193),a=r(n(98896)),o=r(n(80843)),c=r(n(40516));function s(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}n(86451);var u=getApp(),i=u.globalData.isiPhoneX,f=n(23939).setRichImgClass,l=n(34282).post;Page({data:{bottomH:i?68:0,showPage:null},getPrivacy:function(){var e=this;return(0,c.default)(a.default.mark((function t(){var n,r,o,c;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,l({url:"/gatepath/wechat.user.passport.getAgreement",loading:!0,success:function(){return e.setData({showPage:!0})},fail:function(){return e.setData({showPage:!1})}});case 2:n=t.sent,r=n.data,o=r.status,c=r.data,1===o&&e.setData({privacy:f(c)});case 7:case"end":return t.stop()}}),t)})))()},reload:function(){this.getPrivacy()},onLoad:function(e){this.getPrivacy()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var e=function(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?s(Object(n),!0).forEach((function(t){(0,o.default)(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):s(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}({},u.globalData.shareInfos);return e}})},86451:(e,t,n)=>{n.r(t)}},e=>{e.O(0,[1216,9351],(()=>(97705,e(e.s=97705)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/privacy/index.js");
 		__wxRoute = 'pages/my/information/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/information/index.js';	define("pages/my/information/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[2005],{42190:(e,t,a)=>{var n=a(19193),r=n(a(98896)),o=n(a(40516)),i=n(a(80843));function s(e,t){var a="undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(!a){if(Array.isArray(e)||(a=function(e,t){if(e){if("string"==typeof e)return c(e,t);var a=Object.prototype.toString.call(e).slice(8,-1);return"Object"===a&&e.constructor&&(a=e.constructor.name),"Map"===a||"Set"===a?Array.from(e):"Arguments"===a||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)?c(e,t):void 0}}(e))||t&&e&&"number"==typeof e.length){a&&(e=a);var n=0,r=function(){};return{s:r,n:function(){return n>=e.length?{done:!0}:{done:!1,value:e[n++]}},e:function(e){throw e},f:r}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var o,i=!0,s=!1;return{s:function(){a=a.call(e)},n:function(){var e=a.next();return i=e.done,e},e:function(e){s=!0,o=e},f:function(){try{i||null==a.return||a.return()}finally{if(s)throw o}}}}function c(e,t){(null==t||t>e.length)&&(t=e.length);for(var a=0,n=new Array(t);a<t;a++)n[a]=e[a];return n}function l(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);t&&(n=n.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,n)}return a}function u(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?l(Object(a),!0).forEach((function(t){(0,i.default)(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):l(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}a(69850);var f=getApp(),d=a(23939),h=a(34282).post,b=a(61746).formatUserInfos,p=a(36303),w=p.getWxUserInfoWithProfile,v=p.getUserProfile,y=a(40299),m=a(36565).Base64,g=a(41038),x=f.globalData,_=x.icons,k=x.isiPhoneX,I=x.topH,D=x.vipInfo,T=x.GET_USERINFO_URL;Page({data:{icons:_,isiPhoneX:k,topH:I,avatar:_.avatar,vipInfo:D,bindPhone:!1,userInfo:!1,mobilephone:!1,pickerShow:null,pickerData:null,pickerIndex:-1,infoType:null,gender:{list:["不选择","男","女"],value:"",index:0},basicInfo:null,babyInfo:null,extraInfo:[],hobbyInfo:[],birthdayEndTime:g().format("YYYY-MM-DD"),needCheckBirthlow14:!1,phoneStatus:0,newMobilePhone:""},changeValue:function(e){var t=e.currentTarget.dataset.target,a=e.detail.value;this.setData((0,i.default)({},"basicInfo.".concat(t),a)),"customer_name"==t&&v("",a)},changeBirthday:function(e){var t,a=this;(null===(t=this.data.basicInfo)||void 0===t?void 0:t.birthday)!==e.detail.value&&wx.showModal({title:"温馨提醒",content:"您正在修改生日，每年仅支持修改一次，请确认是否进行修改？",confirmText:"确定",confirmColor:"#002965",cancelText:"关闭",cancelColor:"#aaaaaa",success:function(t){var n;t.confirm?a.setData({"basicInfo.birthday":e.detail.value,needCheckBirthlow14:!0}):a.setData({"basicInfo.birthday":(null===(n=a.data.basicInfo)||void 0===n?void 0:n.birthday)||""})}})},changeBirthdayToast:function(){var e;"false"===(null===(e=this.data.basicInfo)||void 0===e?void 0:e.canModifyBirthday)&&wx.showToast({title:"生日每年仅支持修改一次",duration:2e3,icon:"none"})},onGenderShow:function(){this.setData({pickerShow:"gender"})},onMarryShow:function(){this.setData({pickerShow:"marry"})},onPickerShow:function(e){var t,a=e.currentTarget.dataset,n=a.type,r=a.item,o=a.index;this.setData({pickerShow:(null==r?void 0:r.show_type)||null,pickerData:(null===(t=this.data[n])||void 0===t?void 0:t[o])||null,pickerIndex:o,infoType:n})},onPickerCancel:function(){this.setData({pickerShow:null,pickerData:null,pickerIndex:-1})},onPickerConfirm:function(e){var t,a=e.detail,n=a.value,r=a.index,o=this.data,s=o.pickerShow,c=o.pickerIndex,l=o.infoType,u=this.data[l];if("gender"===s)this.setData({"basicInfo.gender":"不选择"===n?"":n||"","gender.index":r});else if("marry"===s)this.setData({babyInfo:e.detail});else if("select"===s){var f=u[c].child_list[r].label_name;u[c].child_list[r].check=1,u[c].showText="不选择"===f?"":f||"",u[c].index=r}else u[c]=e.detail,u[c].showText=e.detail.child_list.filter((function(e){return e.check})).map((function(e){return e.label_name})).join();this.setData((t={},(0,i.default)(t,l,u),(0,i.default)(t,"pickerShow",null),(0,i.default)(t,"pickerData",null),(0,i.default)(t,"pickerIndex",-1),t))},getExtraInfo:function(){var e=this;return(0,o.default)(r.default.mark((function t(){var a,n,o,i,s,c,l,f;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,h({url:"/gatepath/wechat.user.info.getUserExtInfo",data:{version:2}});case 2:a=t.sent,n=a.data,o=n.status,i=n.data,1==o&&i&&(s=i.user_info,c=i.label_info,l=i.baby_info,"TODO"===s.reg_store_name&&(s.reg_store_name=""),"TODO"===s.reg_time&&(s.reg_time=""),"未知"===s.gender&&(s.gender=""),l&&(l.showText=1===l.is_marry?"已婚":0===l.is_marry?"未婚":"请选择"),e.dealInfo(c),f=u(u({},e.data.gender),{},{value:s.gender,index:"男"===s.gender?1:"女"===s.gender?2:0}),e.setData({basicInfo:s,babyInfo:l,extraInfo:c,gender:f}));case 7:case"end":return t.stop()}}),t)})))()},getHobbyInfo:function(){var e=this;return(0,o.default)(r.default.mark((function t(){var a,n,o,i;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,h({url:"/gatepath/wechat.user.info.getLabelHobby",data:{version:2}});case 2:a=t.sent,n=a.data,o=n.status,i=n.data,1==o&&i&&(e.dealInfo(i),e.setData({hobbyInfo:i||[]}));case 7:case"end":return t.stop()}}),t)})))()},dealInfo:function(e){e.forEach((function(e){switch(e.show_type){case"select":e.child_list[0]&&0==e.child_list[0].id||e.child_list.unshift({check:0,id:0,img:null,label_name:"不选择"});for(var t=0;t<e.child_list.length;t++){var a=e.child_list[t];if(a.check)return e.showText=a.label_name||"",void(e.index=t)}break;case"check":e.showText=e.child_list.filter((function(e){return e.check})).map((function(e){return e.label_name})).join()||""}}))},getIntegralTask:function(){var e=this;return(0,o.default)(r.default.mark((function t(){var a,n,o,i;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,h({url:"/gatepath/wechat.user.point.getPointTaskInfo"});case 2:a=t.sent,n=a.data,o=n.status,i=n.data,1===o&&i&&e.setData({perfect:!i.details.improve_personal_info.state,integral:i.details.improve_personal_info.point});case 7:case"end":return t.stop()}}),t)})))()},checkPhoneStatus:function(){var e=this;return(0,o.default)(r.default.mark((function t(){var a,n,o,i;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,h({url:"/gatepath/wechat.user.info.checkPhoneStatus"});case 2:a=t.sent,n=a.data,o=n.status,i=n.data,1===o&&i&&e.setData({phoneStatus:i.modify_status||0,newMobilePhone:i.mobilephone_new||""});case 7:case"end":return t.stop()}}),t)})))()},modifyPhoneNumber:function(e){var t=this;return(0,o.default)(r.default.mark((function a(){var n,o,i,s;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if((null==(n=t.data.vip_info)?void 0:n.mobilephone)!=e){a.next=4;break}return wx.showToast({icon:"none",title:"修改的手机号不能与原手机号一致",duration:2e3,mask:!0}),a.abrupt("return");case 4:return o="",wx.showLoading({title:"提交中"}),a.prev=6,a.next=9,h({url:"/gatepath/wechat.user.info.changePhoneNumber",data:{}});case 9:if(i=a.sent,1!==(s=i.data).status){a.next=15;break}return wx.showToast({icon:"none",title:"提交成功",duration:2e3,mask:!0}),t.loadCenter(),a.abrupt("return");case 15:o=s.msg||"修改失败，请重试",a.next=21;break;case 18:a.prev=18,a.t0=a.catch(6),o="网络忙，请重试";case 21:""!=o&&wx.showToast({title:o,icon:"none",duration:2e3});case 22:case"end":return a.stop()}}),a,null,[[6,18]])})))()},setExtraInfo:function(e){var t=this;return(0,o.default)(r.default.mark((function a(){var n,o,i,s;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,h({url:"/gatepath/wechat.user.info.updateUserExtInfo",loading:!0,errorTip:!0,data:e});case 2:n=a.sent,o=n.data,i=o.status,s=o.data,1==i&&s&&(wx.showToast({title:"保存成功",icon:"none"}),t.getIntegralTask(),setTimeout((function(){wx.navigateBack()}),1e3));case 7:case"end":return a.stop()}}),a)})))()},save:function(){var e=this,t=this.data,a=t.basicInfo,n=t.extraInfo,r=t.hobbyInfo,o=t.babyInfo,i=t.needCheckBirthlow14,c=void 0!==i&&i,l=[],u=[];if(a.mobilephone)if(/^1[3456789]\d{9}$/.test(a.mobilephone)){var f,d=s(n);try{var h=function(){var e=f.value;e.showText&&"select"===e.show_type?e.child_list.forEach((function(t){t.label_name===e.showText&&l.push(t.id)})):"check"===e.show_type&&e.child_list.forEach((function(e){e.check&&l.push(e.id)}))};for(d.s();!(f=d.n()).done;)h()}catch(e){d.e(e)}finally{d.f()}var b,p=s(r);try{var w=function(){var e=b.value;e.showText&&"select"===e.show_type?e.child_list.forEach((function(t){t.label_name===e.showText&&u.push(t.id)})):"check"===e.show_type&&e.child_list.forEach((function(e){e.check&&u.push(e.id)}))};for(p.s();!(b=p.n()).done;)w()}catch(e){p.e(e)}finally{p.f()}var v={version:2,customer_name:a.customer_name,birthday:a.birthday,gender:a.gender,label_id_list:l,label_hobby_id_list:u};if(v.baby_info=JSON.stringify({is_marry:o.is_marry,has_baby:o.has_baby,baby_birthday:o.baby_birthday,baby_sex:o.baby_sex,second_baby_birthday:o.second_baby_birthday,second_baby_sex:o.second_baby_sex,third_baby_birthday:o.third_baby_birthday,third_baby_sex:o.third_baby_sex}),c&&a.birthday&&g(a.birthday)){var y=g().diff(g(a.birthday),"year",!0);if(y>0&&y<14)return void wx.showModal({title:"温馨提示",content:"您未满14周岁，您的信息经过监护人同意后方可提交，请确认已经获得授权并可提交信息",confirmText:"确定",confirmColor:"#002965",cancelText:"关闭",cancelColor:"#aaaaaa",success:function(t){t.confirm&&e.setData({needCheckBirthlow14:!1})}})}if(!1===this.data.perfect){var m=!1;if((!v.gender||!v.birthday||v.label_id_list.length<3||0!==o.is_marry&&1!==o.is_marry)&&(m=!0),m)return void wx.showModal({title:"温馨提示",content:"您正在修改资料".concat(this.data.integral?"，如将性别、生日、职业、婚姻状况、喜欢的运动、喜欢的明星进行完善，你可以获得"+this.data.integral+"积分":""),confirmText:"继续完善",confirmColor:"#002965",cancelText:"保存",cancelColor:"#aaaaaa",success:function(t){t.cancel&&e.setExtraInfo(v)}})}this.setExtraInfo(v)}else wx.showToast({icon:"none",title:"手机格式错误"});else wx.showToast({icon:"none",title:"请输入手机号"})},cancle:function(){wx.switchTab({url:"/pages/main/my/index"})},getUserInfo:function(e){var t=this;return(0,o.default)(r.default.mark((function a(){var n;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:n=e.detail.avatarUrl,t.setData({avatar:n}),n&&t.uploaderImage(n);case 3:case"end":return a.stop()}}),a)})))()},uploaderImage:function(e){return(0,o.default)(r.default.mark((function t(){var a;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a=wx.getStorageSync("session3rd"),wx.uploadFile({url:"".concat(f.globalData.host).concat("/gatepath/wechat.club.upload.image"),filePath:e,name:"file",formData:{id_shop:f.globalData.shopId,session3rd:a},success:function(e){var t=JSON.parse(e.data).data.url;v(t,"")},fail:function(e){console.log("网络忙，请重试"),wx.showToast({title:e.errMsg||"网络忙，请重试",icon:"none",duration:2e3})}});case 2:case"end":return t.stop()}}),t)})))()},getUserPhoneNumber:function(e){var t=this;return(0,o.default)(r.default.mark((function a(){var n,o,i,s,c,l,u,f,d,b;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(s="",2!==(c=t.data.phoneStatus)){a.next=5;break}return wx.showToast({title:"您的手机号修改申请正在审核中",icon:"none"}),a.abrupt("return");case 5:if(3!==c){a.next=8;break}return wx.showToast({title:"30天之内只支持修改一次",icon:"none"}),a.abrupt("return");case 8:if(!(1===c&&"getphonenumber"===(null==e?void 0:e.type)&&null!==(n=e.detail)&&void 0!==n&&n.encryptedData&&(null===(o=e.detail)||void 0===o||null===(i=o.errMsg)||void 0===i?void 0:i.indexOf(":ok"))>=0)){a.next=38;break}return l={encryptedData:m.encode(e.detail.encryptedData),iv:m.encode(e.detail.iv)},wx.showLoading({title:"授权中"}),a.prev=11,a.next=14,y(e.detail.cloudID);case 14:f=a.sent,u=f.result.weRunData.data,l.weRunData=JSON.stringify(u),a.next=22;break;case 19:a.prev=19,a.t0=a.catch(11),console.error(a.t0);case 22:return a.prev=22,a.next=25,h({url:"/gatepath/wechat.user.passport.getPhoneNumberForFilaVip",data:l,useFlag:!0,raw:!0});case 25:if(d=a.sent,1!=(b=d.data).status||!b.data.mobilephone){a.next=31;break}return wx.showToast({title:"授权成功",icon:"success",duration:2e3}),t.modifyPhoneNumber(b.data.mobilephone),a.abrupt("return");case 31:s=b.msg||"网络忙，请重试",a.next=37;break;case 34:a.prev=34,a.t1=a.catch(22),s="网络忙，请重试";case 37:""!=s&&wx.showToast({title:s,icon:"none",duration:2e3});case 38:case"end":return a.stop()}}),a,null,[[11,19],[22,34]])})))()},loadCenter:function(){var e=this;return(0,o.default)(r.default.mark((function t(){var a,n,o,i,s,c;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,f.wxRequest({url:T,data:{}});case 3:a=t.sent,1==(n=a.data).status?(i=n.data.bind,s=b(null!==(o=n.data.user_info)&&void 0!==o?o:{}),c=e.data.userInfo,i&&1==i&&(f.globalData.bindPhone=!0,e.setData({mobilephone:s.mobilephone})),s&&s.head_img&&(s.customer_name||s.name)?c={avatarUrl:s.head_img,nickName:s.customer_name||s.name}:w({success:function(t){f.globalData.userInfo=t.userInfo,e.setData({userInfo:t.userInfo})}}),e.setData({bindPhone:!(!i||1!=i),vipInfo:s,userInfo:c})):wx.showToast({title:n.msg||"网络忙，请重试",icon:"none",duration:2e3}),t.next=12;break;case 8:t.prev=8,t.t0=t.catch(0),console.error(t.t0),wx.showToast({title:"请求用户信息失败，请重试",icon:"none",duration:2e3});case 12:case"end":return t.stop()}}),t,null,[[0,8]])})))()},onLoad:function(e){var t=this;this.loadCenter(),d.wxGetUserInfo(f,(function(){t.setData({userInfo:f.globalData.userInfo})})),this.getExtraInfo(),this.getHobbyInfo(),this.getIntegralTask(),this.checkPhoneStatus()},onReady:function(){},onShow:function(){this.loadCenter()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return u({},f.globalData.shareInfos)}})},69850:(e,t,a)=>{a.r(t)}},e=>{e.O(0,[1216,9351],(()=>(42190,e(e.s=42190)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/information/index.js");
 		__wxRoute = 'pages/my/activity/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/activity/index.js';	define("pages/my/activity/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[1425],{77237:(e,t,n)=>{var o=n(19193)(n(80843));function a(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,o)}return n}n(65028);var r=getApp(),i=r.globalData.topH,l=n(25611),c=l.tennisModule,s=l.skiModule,u=l.golfModule;Page({data:{tabs:["网球","滑雪","高尔夫"],tennisModule:c,skiModule:s,golfModule:u,activeTab:0,is_enrolled:1,isInit:!1,topH:i},toView:function(){wx.switchTab({url:"/pages/index/index"})},onTabChange:function(e){var t=e.detail;this.setData({activeTab:t}),wx.pageScrollTo({scrollTop:0,duration:300})},onLoad:function(e){var t=e.is_enrolled,n=e.module===s?1:0;this.setData({is_enrolled:null!=t?t:1,activeTab:n,isInit:!0})},toCancelList:function(){var e=[c,s];wx.navigateTo({url:"/pages/my/activity/index?is_enrolled=2&module=".concat(e[this.data.activeTab])})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){var e,t,n=this.data.activeTab?s:c;null===(e=this.selectComponent("#".concat(n)))||void 0===e||null===(t=e.loadMore)||void 0===t||t.call(e)},onShareAppMessage:function(){var e=function(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?a(Object(n),!0).forEach((function(t){(0,o.default)(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):a(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}({},r.globalData.shareInfos);return e}})},65028:(e,t,n)=>{n.r(t)}},e=>{e.O(0,[1216,9351],(()=>(77237,e(e.s=77237)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/activity/index.js");
 		__wxRoute = 'pages/my/game/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/game/index.js';	define("pages/my/game/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[8097],{70602:(t,a,e)=>{var n=e(19193),i=n(e(98896)),s=n(e(80843)),o=n(e(70050)),r=n(e(40516));function c(t,a){var e=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);a&&(n=n.filter((function(a){return Object.getOwnPropertyDescriptor(t,a).enumerable}))),e.push.apply(e,n)}return e}e(30951);var u,l=getApp(),d=l.globalData,p=d.icons,h=d.isiPhoneX,m=d.topH,f=e(34282).post,g=e(41038),v="/gatepath/wechat.club.chinaopenmatch.mymatch",w="/gatepath/wechat.club.match.getUserMatchList";Page({data:{icons:p,isiPhoneX:h,topH:m,bottomH:h?176:136,showPage:null,game:{loading:!1,more:null,limit:10,page:1,list:[],params:{group:0,pay:0,state:0}},gameFilter:[{prop:"group",title:"所有类型",options:[{id:0,name:"全部",alias:"所有类型"}]},{prop:"pay",title:"报名状态",options:[{id:0,name:"全部",alias:"报名状态"},{id:2,name:"待支付"},{id:1,name:"报名成功"},{id:5,name:"已退赛"},{id:4,name:"已退款"}]},{prop:"state",title:"比赛状态",options:[{id:0,name:"全部",alias:"比赛状态"},{id:10,name:"未开始"},{id:12,name:"进行中"},{id:11,name:"已结束"}]}],filter:[{prop:"match_group",title:"所有组别",options:[{id:0,name:"全部",alias:"所有组别"}]},{prop:"match_events",title:"比赛项目",options:[{id:0,name:"全部",alias:"比赛项目"}]},{prop:"match_status",title:"比赛状态",options:[{id:0,name:"全部",alias:"比赛状态"}]},{prop:"enroll_status",title:"报名状态",options:[{id:0,name:"全部",alias:"报名状态"}]}],skiingGame:{loading:!1,more:null,limit:10,page:1,list:[],params:{match_group:0,match_events:0,match_status:0,enroll_status:0}},id_module:2,tabs:["网球","滑雪"],activeTab:0},onFilterChange:function(t){this.setData({"game.params":t.detail.model}),this.getList()},onFilterSkiingChange:function(t){this.setData({"skiingGame.params":t.detail.model}),this.getUserMatchList()},showUnpayGame:function(){var t=this.data.gameFilter,a=t.group,e=t.pay,n=t.state,i=e.options.find((function(t){return 2===t.id}));this.setData({"gameFilter.group.active":a.options[0],"gameFilter.pay.active":i,"gameFilter.state.active":n.options[0]}),this.getList()},getUnpayCount:function(){var t=this;return(0,r.default)(i.default.mark((function a(){var e,n,s,o;return i.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,f({url:"/gatepath/wechat.club.chinaopenmatch.myMatchCount"});case 2:e=a.sent,n=e.data,s=n.status,o=n.data,1===s&&t.setData({unpayCount:o.total});case 7:case"end":return a.stop()}}),a)})))()},getGroup:function(){var t=this;return(0,r.default)(i.default.mark((function a(){var e,n,s,r,c,u;return i.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,f({url:"/gatepath/wechat.club.chinaopenmatch.levellist"});case 2:e=a.sent,n=e.data,s=n.status,r=n.data,1===s&&(c=t.data.gameFilter[0].options,u={},r.forEach((function(t){u[t.id]=t.name})),t.setData({"gameFilter[0].options":[].concat((0,o.default)(c),(0,o.default)(r)),groups:u}));case 7:case"end":return a.stop()}}),a)})))()},getList:function(){var t=arguments,a=this;return(0,r.default)(i.default.mark((function e(){var n,s,r,c,u,l,d,p,m,w,b,_,D,y,k,x,O,M,P,T,G;return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.length>0&&void 0!==t[0]?t[0]:1,r=(s=a).data.game,c=r.loading,u=r.more,l=r.limit,d=s.data.game.params,p=d.group,m=d.pay,w=d.state,!(c||1!==n&&!1===u)){e.next=6;break}return e.abrupt("return");case 6:return s.setData({"game.loading":!0}),e.prev=7,e.next=10,f({url:v,loading:1===n,data:{payState:m,macthLevel:p||"",matchState:w,limit:l,page:n},success:function(){return a.setData({showPage:!0})},fail:function(){return a.setData({showPage:!1})}});case 10:b=e.sent,_=b.data,D=_.status,y=_.data,1===D&&y&&(y.list.forEach((function(t){t.startDateText=g(t.startTime).format("YYYY/MM/DD"),t.endDateText=g(t.endTime).format("YYYY/MM/DD")})),k=l*n<y.total,x=1===n?y.list:[].concat((0,o.default)(a.data.game.list),(0,o.default)(y.list)),O=a.data.game,M=O.group,P=O.pay,T=O.state,G=0===M&&0===P&&0===T&&0===x.length,s.setData({"game.list":x,"game.page":n,"game.more":k,showToView:G,bottomH:G?h?176:136:h?68:0}));case 15:return e.prev=15,a.setData({"game.loading":!1}),e.finish(15);case 18:case"end":return e.stop()}}),e,null,[[7,,15,18]])})))()},onTabChange:function(t){var a=t.detail;this.setData({activeTab:a}),console.log("🚀 ~ file: index.js:208 ~ onTabChange ~ e.detail:",t.detail),wx.pageScrollTo({scrollTop:0,duration:300}),"1"==a&&this.getUserMatchList()},getUserMatchSelect:function(){var t=this;return(0,r.default)(i.default.mark((function a(){var e,n,s,r,c,u,l,d,p;return i.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return e=t.data.id_module,a.next=3,f({url:"/gatepath/wechat.club.match.getUserMatchSelect",data:{id_module:e}});case 3:n=a.sent,s=n.data,r=s.status,c=s.data,1===r&&c&&(u=t.data.filter[0].options,l=t.data.filter[1].options,d=t.data.filter[2].options,p=t.data.filter[3].options,c.match_group.forEach((function(t){t.id=t.did})),c.match_events.forEach((function(t){t.id=t.did})),c.match_status.forEach((function(t){t.id=t.did})),c.enroll_status.forEach((function(t){t.id=t.did})),t.setData({"filter[0].options":[].concat((0,o.default)(u),(0,o.default)(c.match_group)),"filter[1].options":[].concat((0,o.default)(l),(0,o.default)(c.match_events)),"filter[2].options":[].concat((0,o.default)(d),(0,o.default)(c.match_status)),"filter[3].options":[].concat((0,o.default)(p),(0,o.default)(c.enroll_status))}));case 8:case"end":return a.stop()}}),a)})))()},getUserMatchList:function(){var t=arguments,a=this;return(0,r.default)(i.default.mark((function e(){var n,s,r,c,u,l,d,p,m,v,b,_,D,y,k,x,O,M,P,T,G,L,U,j;return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.length>0&&void 0!==t[0]?t[0]:1,r=(s=a).data,c=r.id_module,u=r.skiingGame,l=u.loading,d=u.more,p=u.limit,m=u.params,v=m.match_group,b=m.match_events,_=m.match_status,D=m.enroll_status,y=v,k=b,x=_,O=D,!(l||1!==n&&!1===d)){e.next=11;break}return e.abrupt("return");case 11:return s.setData({"skiingGame.loading":!0}),e.prev=12,e.next=15,f({url:w,loading:1===n,data:{limit:p,page:n,id_module:c,id_match_group:y,id_match_events:k,id_match_status:x,id_enroll_status:O}});case 15:M=e.sent,P=M.data,T=P.status,G=P.data,1===T&&G&&(G.list.forEach((function(t){t.start_time=g(t.start_time).format("YYYY/MM/DD HH:mm:ss")})),L=p*n<G.total,U=1===n?G.list:[].concat((0,o.default)(a.data.skiingGame.list),(0,o.default)(G.list)),j=0===y&&0===k&&0===x&&0===O&&0===U.length,s.setData({"skiingGame.list":U,"skiingGame.page":n,"skiingGame.more":L,showToView:j,bottomH:j?h?176:136:h?68:0}));case 20:return e.prev=20,a.setData({"skiingGame.loading":!1}),e.finish(20);case 23:case"end":return e.stop()}}),e,null,[[12,,20,23]])})))()},applyWithdrawal:(u=(0,r.default)(i.default.mark((function t(a){var e,n,s,o,r;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=a.detail.id_match,t.next=3,f({url:"//gatepath/wechat.club.match.quitMatch",data:{id_enroll_record:e}});case 3:n=t.sent,s=n.data,o=s.status,r=s.msg,1==o?(wx.showToast({title:"退赛成功",icon:"none",duration:5e3}),this.getUserMatchList()):wx.showToast({title:r,icon:"none",duration:5e3});case 8:case"end":return t.stop()}}),t,this)}))),function(t){return u.apply(this,arguments)}),reload:function(){this.getUnpayCount(),this.getGroup(),this.getList()},onLoad:function(t){this.getGroup(),this.getUserMatchSelect()},onReady:function(){},onShow:function(){this.getUnpayCount(),this.getList()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){"tennis"==this.data.activeTab?this.getList(this.data.game.page+1):this.getUserMatchList(this.data.skiingGame.page+1)},onShareAppMessage:function(){var t=function(t){for(var a=1;a<arguments.length;a++){var e=null!=arguments[a]?arguments[a]:{};a%2?c(Object(e),!0).forEach((function(a){(0,s.default)(t,a,e[a])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(e)):c(Object(e)).forEach((function(a){Object.defineProperty(t,a,Object.getOwnPropertyDescriptor(e,a))}))}return t}({},l.globalData.shareInfos);return t}})},30951:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(70602,t(t.s=70602)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/game/index.js");
 		__wxRoute = 'pages/my/player/list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/player/list/index.js';	define("pages/my/player/list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[3076],{24706:(t,e,a)=>{var r=a(19193),n=r(a(98896)),o=r(a(80843)),i=r(a(40516));a(42295);var s=r(a(41038)),c=a(26939);function u(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),a.push.apply(a,r)}return a}function l(t){for(var e=1;e<arguments.length;e++){var a=null!=arguments[e]?arguments[e]:{};e%2?u(Object(a),!0).forEach((function(e){(0,o.default)(t,e,a[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):u(Object(a)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(a,e))}))}return t}var d=a(34282).post,p=getApp().globalData,h=p.icons,f=p.topH;Page({data:{openMatchPlayerData:{more:!0,data:null,error:!1,idModule:"1",type:"chinaopenmatch"},playerData:{more:!0,list:[],error:!1,idModule:"2",type:"ski",isDefault:!0},cityMatchPlayerData:{more:!0,list:[],error:!1,idModule:"1",type:"city",isDefault:!0},icons:h,showPage:null,idModule:1,tabTop:f,tabs:["网球","滑雪"],activeTab:"0",subTab:["中网赛事","城市赛"],subActiveTab:0},onShow:function(){this.getData()},onTabChange:function(t){var e=t.detail,a=this.data,r=a.openMatchPlayerData,n=a.playerData,o=a.idModule;0===e?o=r.idModule:1===e&&(o=n.idModule),this.setData({activeTab:e,idModule:o}),wx.pageScrollTo({scrollTop:0,duration:300}),this.getData()},onsubTabChange:function(t){var e=t.currentTarget.dataset.index;this.setData({subActiveTab:e}),this.getData()},getData:function(){var t=this.data.idModule;"0"==this.data.activeTab?0==this.data.subActiveTab?this.getOpenMatchPlayer():(t=1,this.getPlayerList(t)):(t=2,this.getPlayerList(t)),this.setData({idModule:t})},getOpenMatchPlayer:function(){var t=this;return(0,i.default)(n.default.mark((function e(){var a,r,o,i;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,d({url:"/gatepath/wechat.club.chinaopenmatch.memberInfo",errorTip:!0,success:function(){return t.setData({showPage:!0})},fail:function(){return t.setData({showPage:!1})}});case 2:a=e.sent,r=a.data,o=r.status,i=r.data,1===o?(i.age=(0,s.default)().diff((0,s.default)(i.memberBirthday),"y"),t.setData({"openMatchPlayerData.data":i&&i.id?i:null,"openMatchPlayerData.more":!(!i||!i.id),"openMatchPlayerData.error":!1})):t.setData({"openMatchPlayerData.error":!0});case 7:case"end":return e.stop()}}),e)})))()},getPlayerList:function(t){var e=this;return(0,i.default)(n.default.mark((function a(){var r,i,s,c,u,l,p,h,f;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return r=e.data.id_module||t,1==t?i="cityMatchPlayerData":2==t&&(i="playerData"),a.next=4,d({url:"/gatepath/wechat.club.player.getSportPlayerList",data:{id_module:r,page:1,limit:99},success:function(){return e.setData({showPage:!0})},fail:function(){return e.setData({showPage:!1})}});case 4:s=a.sent,c=s.data,u=c.status,l=c.msg,p=c.data,1===u?(f=p.list||[],e.setData((h={},(0,o.default)(h,"".concat(i,".list"),e.parseList(f)),(0,o.default)(h,"".concat(i,".more"),f.length>0),(0,o.default)(h,"".concat(i,".error"),!1),h))):(wx.showToast({title:l||"网络忙，请重试",icon:"none",duration:2e3}),e.setData({"playerData.error":!0}));case 10:case"end":return a.stop()}}),a)})))()},handleSetDefault:function(t){var e=this;return(0,i.default)(n.default.mark((function a(){var r,o,i,s,c,u,l;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(r=t.detail,console.log("🚀 ~ handleSetDefault ~ player:",r),"cityMatchEnroll"==(null==(o=e.data.options)?void 0:o.type)){a.next=6;break}if(1!==r.is_default){a.next=6;break}return a.abrupt("return");case 6:return a.next=8,d({url:"/gatepath/wechat.club.player.setDefault",data:{id_player:r.id}});case 8:i=a.sent,s=i.data,c=s.status,u=s.msg,1===c?(wx.showToast({title:"操作成功",icon:"none",duration:2e3}),"cityMatchEnroll"==(null==o?void 0:o.type)?(l="/pages/region-match/enroll/index?id_match=".concat(o.id_match),wx.redirectTo({url:l})):e.reload()):wx.showToast({title:u||"网络忙，请重试",icon:"none",duration:2e3});case 13:case"end":return a.stop()}}),a)})))()},handleRemove:function(t){var e=this;return(0,i.default)(n.default.mark((function a(){var r,o,i,s,c;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,wx.showModal({title:"是否确定删除当前选手信息"});case 2:if(a.sent.confirm){a.next=5;break}return a.abrupt("return");case 5:return r=t.detail,a.next=8,d({url:"/gatepath/wechat.club.player.delete",data:{id_player:r.id}});case 8:o=a.sent,i=o.data,s=i.status,c=i.msg,1===s?(wx.showToast({title:"操作成功",icon:"none",duration:2e3}),e.reload()):wx.showToast({title:c||"网络忙，请重试",icon:"none",duration:2e3});case 13:case"end":return a.stop()}}),a)})))()},parseList:function(t){return t.map((function(t){return l(l({},t),{},{card_type:(0,c.valueToLabel)(t.card_type,"card_type"),sex:(0,c.valueToLabel)(t.sex,"sex")})}))},reload:function(){this.getData()},onLoad:function(t){var e=t.active,a=t.subActive,r=this.data,n=r.activeTab,o=r.subActiveTab,i=r.cityMatchPlayerData;"cityMatchEnroll"==(null==t?void 0:t.type)&&(i.isDefault=!1),this.setData({options:t,activeTab:e||n,subActiveTab:a||o,cityMatchPlayerData:i})}})},42295:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351,7338],(()=>(24706,t(t.s=24706)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/player/list/index.js");
 		__wxRoute = 'pages/my/player/detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/player/detail/index.js';	define("pages/my/player/detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[3961],{37641:(e,t,a)=>{var i=a(19193),r=i(a(98896)),n=i(a(80843)),d=i(a(40516));function l(e,t){(null==t||t>e.length)&&(t=e.length);for(var a=0,i=new Array(t);a<t;a++)i[a]=e[a];return i}function o(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,i)}return a}function s(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?o(Object(a),!0).forEach((function(t){(0,n.default)(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):o(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}a(95941);var u=getApp(),c=a(26939).valueToLabel,f=a(34282).post,p=a(41038),h=u.globalData.GET_USERINFO_URL,m=a(16468).formFields,b=u.globalData.icons;Page({data:{icons:b,picker:{show:!1,title:"",data:[],defaultIndex:0},datePicker:{show:!1,currentDate:null,minDate:p("2000-01-01").toDate().getTime()},displayFormData:{},formData:{},formFields:m,editIndex:null,isEnableAlert:!1,id_player:0,id_module:2,showPage:!0,loading:!1,is_disabled:""},onLoad:function(e){var t=e.id_player,a=void 0===t?0:t,i=e.id_module,r=void 0===i?2:i,n=e.is_disabled,d=e.id_match;void 0===d&&(d=""),void 0!==n?m.map((function(e){return e.is_disabled=n,e})):m.map((function(e){return"age"!=e.field&&(e.is_disabled=!1),e})),this.setData({id_module:r,id_player:a,id_match:d,is_disabled:n,formFields:m}),a?this.getData():this.getUserInfo()},getUserInfo:function(){var e=this;return(0,d.default)(r.default.mark((function t(){var a,i,n,d,l,o;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.formFields,t.next=3,f({url:h,loading:!0,errorTip:!0});case 3:if(i=t.sent,n=i.data,d=n.status,l=n.data,1===d){t.next=9;break}return t.abrupt("return");case 9:a.map((function(e){return"guardian_phone"==e.field&&(e.is_disabled="true"),e})),o=l.user_info.mobilephone,e.setData({formFields:a,"formData.guardian_phone":o,"displayFormData.guardian_phone":o});case 12:case"end":return t.stop()}}),t)})))()},getData:function(){var e=this;return(0,d.default)(r.default.mark((function t(){var a,i,n,d,l,o,u;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,f({url:"/gatepath/wechat.club.player.getUserPlayerInfo",data:{id_module:e.data.id_module,id_player:e.data.id_player,id_match:e.data.id_match},loading:!0});case 2:a=t.sent,i=a.data,n=i.status,d=i.msg,l=i.data,1===n?(o=l.formData,u=e.hasHide(o.has_exp),e.setData({formData:o,formFields:u,displayFormData:s(s({},o),{},{card_type:c(o.card_type,"card_type"),sex:c(o.sex,"sex"),has_exp:c(o.has_exp,"has_exp"),match_number:c(o.match_number,"match_number")}),showPage:!0})):(wx.showToast({title:d,icon:"none",duration:2e3}),e.setData({showPage:!1}));case 8:case"end":return t.stop()}}),t)})))()},save:function(){var e=this;return(0,d.default)(r.default.mark((function t(){var a,i,n,d,l,o,s,u;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.loading){t.next=2;break}return t.abrupt("return");case 2:if(a=e.validateForm(),i=a.valid,n=a.msg,i){t.next=6;break}return wx.showToast({title:n,icon:"none",duration:2e3}),t.abrupt("return");case 6:return d={id_module:e.data.id_module,id_player:e.data.id_player},e.data.formFields.filter((function(t){return!(2==e.data.id_module&&t.index>=13&&t.index<=16)})).forEach((function(t){var a=e.data.formData[t.field];void 0===a&&(a=""),d["formData[".concat(t.field,"]")]=a})),e.data.loading=!0,t.next=12,f({url:"/gatepath/wechat.club.player.submitRecord",data:d,loading:!0});case 12:l=t.sent,o=l.data,s=o.status,u=o.msg,1===s?(wx.showToast({title:"保存成功",icon:"success",duration:2e3}),e.disableAlert(),setTimeout((function(){wx.navigateBack()}),1600)):(e.data.loading=!1,wx.showToast({title:u||"网络忙，请重试",icon:"none",duration:2e3}));case 17:case"end":return t.stop()}}),t)})))()},handleInput:function(e){var t,a=e.detail.value,i=e.target.dataset.field.field;this.setData((t={},(0,n.default)(t,"formData.".concat(i),a),(0,n.default)(t,"displayFormData.".concat(i),a),t)),this.handleChange(a,e.target.dataset.field),this.enableAlert()},enableAlert:function(){this.data.isEnableAlert||(wx.enableAlertBeforeUnload({message:"退出后不会保留未保存资料"}),this.setData({isEnableAlert:!0}))},identityCodeValid:function(e){var t=e,a=!0;if(t&&/^[1-9]\d{5}(18|19|20)?\d{2}(0[1-9]|1[012])(0[1-9]|[12]\d|3[01])\d{3}(\d|X|x)$/i.test(t))if({11:"北京",12:"天津",13:"河北",14:"山西",15:"内蒙古",21:"辽宁",22:"吉林",23:"黑龙江 ",31:"上海",32:"江苏",33:"浙江",34:"安徽",35:"福建",36:"江西",37:"山东",41:"河南",42:"湖北 ",43:"湖南",44:"广东",45:"广西",46:"海南",50:"重庆",51:"四川",52:"贵州",53:"云南",54:"西藏 ",61:"陕西",62:"甘肃",63:"青海",64:"宁夏",65:"新疆",71:"台湾",81:"香港",82:"澳门",91:"国外 "}[t.substr(0,2)]){if(18==t.length){t=t.split("");for(var i=[7,9,10,5,8,4,2,1,6,3,7,9,10,5,8,4,2],r=0,n=0;n<17;n++)r+=t[n]*i[n];[1,0,"X",9,8,7,6,5,4,3,2][r%11].toString()!==t[17].toUpperCase()&&(a=!1)}}else a=!1;else a=!1;if(a){var d=this.discriCard(e);return{birth:d,sex:this.disSexCod(e),age:this.calculationAges(d)}}return wx.showToast({title:"请输入正确的身份证号",icon:"none",duration:2e3}),!1},discriCard:function(e){return e.substring(6,10)+"-"+e.substring(10,12)+"-"+e.substring(12,14)},calculationAges:function(e){var t=e.match(/^(\d{1,4})(-|\/)(\d{1,2})\2(\d{1,2})$/);if(null==t)return!1;var a=new Date(t[1],t[3]-1,t[4]);return a.getFullYear()==t[1]&&a.getMonth()+1==t[3]&&a.getDate()==t[4]?(new Date).getFullYear()-t[1]:"输入的日期格式错误！"},disSexCod:function(e){return parseInt(e.substr(16,1))%2==1?"1":"2"},goback:function(){wx.navigateBack({delta:1})},disableAlert:function(){wx.disableAlertBeforeUnload()},handleFieldTap:function(e){var t=e.currentTarget.dataset.field;"picker"===t.type?this.openPicker(t):"datePicker"===t.type&&this.openDatePicker(t)},openPicker:function(e){var t=this;this.setData({"picker.show":!0,"picker.data":e.options,"picker.title":e.fieldname,editField:e},(function(){var a=t.data.formData[e.field],i=e.options.findIndex((function(e){return e==a||e.value==a}));wx.nextTick((function(){t.selectComponent("#picker").setIndexes([i])}))}))},handlePickerClose:function(){this.setData({"picker.show":!1})},handlePickerConfirm:function(e){var t,a=e.detail.value,i=a.value||a,r=this.data.editField.field,d=this.data.formFields;"has_exp"==r&&(d=this.hasHide(i)),"card_type"==r&&1==i?d.forEach((function(e){"birthday"!=e.field&&"sex"!=e.field||(e.is_disabled=!0,e.placeholder="birthday"==e.field?"系统自动填入生日":"系统自动填入性别")})):d.forEach((function(e){"birthday"!=e.field&&"sex"!=e.field||(e.is_disabled=!1,e.placeholder="birthday"==e.field?"请选择出生日期":"请选择性别")})),this.setData((t={},(0,n.default)(t,"formData.".concat(r),i),(0,n.default)(t,"displayFormData.".concat(r),a.label||i),(0,n.default)(t,"picker.show",!1),(0,n.default)(t,"formFields",d),t)),this.handleChange(i,this.data.editField),this.enableAlert()},hasHide:function(e){var t;return t=1==e,m.forEach((function(e){"exp_age"==e.field&&(e.isHide=t)})),m},openDatePicker:function(e){this.setData({"datePicker.show":!0,editField:e})},handleDatePickerClose:function(){this.setData({"datePicker.show":!1})},handleDatePickerConfirm:function(e){var t,a=e.detail,i=this.data.editField.field,r=p(a).format("YYYY-MM-DD");this.setData((t={},(0,n.default)(t,"formData.".concat(i),r),(0,n.default)(t,"displayFormData.".concat(i),r),(0,n.default)(t,"datePicker.show",!1),t)),this.handleChange(r,this.data.editField),this.enableAlert()},handleChange:function(e,t){if("id_card"===t.field&&"1"===this.data.formData.card_type){var a=this.identityCodeValid(e),i=a.birth,r=a.sex,n=a.age;this.setData({"formData.birthday":i,"displayFormData.birthday":i,"formData.sex":r,"displayFormData.sex":c(r,"sex"),"formData.age":n,"displayFormData.age":n})}if("birthday"===t.field){var d=this.calculationAges(e);this.setData({"formData.age":d,"displayFormData.age":d})}},validateForm:function(){var e,t=!0,a="",i=this.data,r=i.formFields,n=i.id_module,d=function(e,t){var a="undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(!a){if(Array.isArray(e)||(a=function(e,t){if(e){if("string"==typeof e)return l(e,t);var a=Object.prototype.toString.call(e).slice(8,-1);return"Object"===a&&e.constructor&&(a=e.constructor.name),"Map"===a||"Set"===a?Array.from(e):"Arguments"===a||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(a)?l(e,t):void 0}}(e))||t&&e&&"number"==typeof e.length){a&&(e=a);var i=0,r=function(){};return{s:r,n:function(){return i>=e.length?{done:!0}:{done:!1,value:e[i++]}},e:function(e){throw e},f:r}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var n,d=!0,o=!1;return{s:function(){a=a.call(e)},n:function(){var e=a.next();return d=e.done,e},e:function(e){o=!0,n=e},f:function(){try{d||null==a.return||a.return()}finally{if(o)throw n}}}}(r);try{for(d.s();!(e=d.n()).done;){var o=e.value,s=this.data.formData[o.field];if(o.required&&1==o.isHide&&o.index<6&&(null==s||""===s)){t=!1,a="请填写".concat(o.label);break}if(o.required&&1==o.isHide&&o.index>=6&&o.index<=9&&o.index>=17&&o.index<=18&&2==n&&(null==s||""===s)){console.log("🚀 ~ validateForm ~ value:",s,o.index),t=!1,a="请填写".concat(o.label);break}if(o.required&&1==o.isHide&&o.index>=13&&o.index<=16&&1==n&&(null==s||""===s)){console.log("🚀 ~ validateForm ~ value:",s,o.index),t=!1,a="请填写".concat(o.label);break}if(o.validator)try{o.validator(s,this.formData)}catch(e){t=!1,a=e.message;break}}}catch(e){d.e(e)}finally{d.f()}var u=this.data.formData[r[1].field],c=this.data.formData[r[2].field],f=this.data.formData[r[15].field],p=this.data.formData[r[16].field];return 1==u&&r[1].required&&1==r[1].isHide&&(null==c?void 0:c.length)<18&&r[2].required&&1==r[2].isHide&&(t=!1,a="请填写".concat(r[2].label)),1==n&&1==f&&r[15].required&&1==r[15].isHide&&(null==p?void 0:p.length)<18&&r[16].required&&1==r[16].isHide&&(t=!1,a="请填写".concat(r[16].label)),{valid:t,msg:a}},reload:function(){this.getData()}})},16468:(e,t,a)=>{var i=a(26939),r=[{index:0,field:"name",label:"参赛人姓名",type:"input",inputType:"text",required:!0,placeholder:"请填写参赛人姓名",isHide:!0,tips:""},{index:1,field:"card_type",label:"证件类型",type:"picker",required:!0,options:(0,i.enumToOptions)("card_type"),placeholder:"请选择证件类型",isHide:!0,tips:""},{index:2,field:"id_card",label:"证件号码",type:"idcard",required:!0,placeholder:"请填写证件号码",isHide:!0,tips:""},{index:3,field:"birthday",label:"出生日期",type:"datePicker",required:!0,placeholder:"请选择出生日期",isHide:!0,tips:""},{index:4,field:"age",label:"年龄",type:"number",required:!0,placeholder:"系统自动填入年龄",isHide:!0,is_disabled:!0,tips:""},{index:5,field:"sex",label:"性别",type:"picker",required:!0,options:(0,i.enumToOptions)("sex"),placeholder:"请选择性别",isHide:!0,tips:""},{index:6,field:"height",label:"身高(cm)",type:"input",inputType:"number",required:!0,placeholder:"请填写身高",isHide:!0,tips:""},{index:7,field:"weight",label:"体重(kg)",type:"input",inputType:"number",required:!0,placeholder:"请填写体重",isHide:!0,tips:""},{index:8,field:"shoe_size",label:"鞋码",type:"picker",required:!0,options:["28","29","30","31","32","33","34","35","36","37","38","39","40"],placeholder:"请选择鞋码",isHide:!0,tips:""},{index:9,field:"clothing_size",label:"服装尺寸",type:"picker",required:!0,options:["105","110","120","130","140","150","160","170"],placeholder:"请选择服装尺寸",isHide:!0,tips:""},{index:10,field:"match_number",label:"参加滑雪比赛次数",type:"picker",required:!0,options:(0,i.enumToOptions)("match_number"),placeholder:"请选择",isHide:!0,tips:""},{index:11,field:"before_match_score",label:"以往参赛成绩",type:"input",inputType:"text",required:!1,placeholder:"请填写参赛成绩",isHide:!1,tips:""},{index:12,field:"unit_name",label:"参赛单位",type:"input",inputType:"text",required:!0,placeholder:"请填写参赛单位名称",isHide:!0,tips:"学校名称、俱乐部名称、社会组织名称或个人"},{index:13,field:"guardian_name",label:"监护人姓名",type:"input",inputType:"text",required:!0,placeholder:"请填写监护人姓名",isHide:!0,tips:""},{index:14,field:"guardian_phone",label:"监护人手机号",type:"input",inputType:"number",required:!0,placeholder:"请填写监护人手机号",isHide:!0,tips:""},{index:15,field:"guardian_card_type",label:"监护人证件类型",type:"picker",required:!0,options:(0,i.enumToOptions)("card_type"),placeholder:"请选择证件类型",isHide:!0,tips:""},{index:16,field:"guardian_id_card",label:"监护人证件号码",type:"idcard",required:!0,placeholder:"请填写证件号码",isHide:!0,tips:""}];r.forEach((function(e){e.clickable=["picker","datePicker"].includes(e.type)})),e.exports={formFields:r}},95941:(e,t,a)=>{a.r(t)}},e=>{e.O(0,[1216,9351,7338],(()=>(37641,e(e.s=37641)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/player/detail/index.js");
 		__wxRoute = 'pages/my/coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/coupon/index.js';	define("pages/my/coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[4372],{60241:(t,a,n)=>{var e=n(19193),o=e(n(98896)),s=e(n(40516));n(6549);var i=getApp().globalData,u=i.icons,c=i.isiPhoneX,r=i.topH,l=n(34282).post,f=n(40814);Page({data:{icons:u,isiPhoneX:c,topH:r,bottomH:c?68:0,showPage:null,tabsKey:["valid","invalid"],coupon:{loading:!1,more:null,list:[],type:1},tabs:["可使用","已使用/已过期"]},onPageScroll:function(t){this.setData({clubFixed:t.scrollTop>=void 0})},onTabChange:function(t){var a=t.detail;this.setData({clubActive:a}),this.getList()},getList:function(){var t=this;return(0,s.default)(o.default.mark((function a(){var n,e,s,i,u,c,r,p,d,h,g;return o.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=t.data,e=n.clubActive,s=n.tabsKey,!t.data.coupon.loading){a.next=5;break}return a.abrupt("return");case 5:return t.setData({"coupon.loading":!0}),a.prev=6,a.next=9,l({url:"/gatepath/wechat.ump.ticket.search",data:{status:s[e]},success:function(){return t.setData({showPage:!0})},fail:function(){return t.setData({showPage:!1})}});case 9:if(i=a.sent,u=i.data,c=u.status,r=u.data,1===c&&r){for(h in p=r.data?r.data:[],d=[],p)g=f.formCoupon(p[h]),d.push(g);t.setData({"coupon.list":d,"coupon.more":!1})}case 14:return a.prev=14,t.setData({"coupon.loading":!1}),a.finish(14);case 17:case"end":return a.stop()}}),a,null,[[6,,14,17]])})))()},onLoad:function(t){},onReady:function(){},onShow:function(){this.getList()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}})},6549:(t,a,n)=>{n.r(a)}},t=>{t.O(0,[1216,9351],(()=>(60241,t(t.s=60241)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/coupon/index.js");
 		__wxRoute = 'pages/my/course/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/course/index.js';	define("pages/my/course/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[9016],{54666:(t,e,a)=>{var n=a(19193),i=n(a(98896)),o=n(a(80843)),r=n(a(70050)),s=n(a(40516));function c(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),a.push.apply(a,n)}return a}a(4624);var u=getApp(),l=u.globalData,f=l.icons,d=l.isiPhoneX,p=l.topH,g=l.ratio,h=a(34282).post,b="/gatepath/wechat.club.course.myFavoriteList";Page({data:{icons:f,isiPhoneX:d,topH:p,bottomH:d?68:0,pageState:"loading",rightWidth:106*g,tabs:["全部","训练中","已完成"],tabActive:0,tennisCourse:{more:null,limit:10,page:1,list:[],type:"1"},showDialogQuit:!1},toView:function(){u.globalData.indexActive="course",wx.switchTab({url:"/pages/index/index"})},onTabChange:function(t){var e=t.detail;this.setData({tabActive:e}),this.getList()},toCourseDetail:function(t){var e=t.currentTarget.dataset.did,a="/pages/course/detail/index?did=".concat(e);wx.navigateTo({url:a})},onClose:function(t){var e=t.detail,a=e.position,n=e.instance,i=t.currentTarget.dataset,o=i.did,r=i.title;"right"===a?this.setData({activeItem:{instance:n,did:o,title:r},showDialogQuit:!0}):n.close()},onQuitClose:function(){this.data.activeItem.instance.close()},getList:function(){var t=arguments,e=this;return(0,s.default)(i.default.mark((function a(){var n,o,s,c,u,l,f,d,p,g,v,w;return i.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=t.length>0&&void 0!==t[0]?t[0]:1,o=e.data,s=o.tennisCourse,c=o.tabActive,u=s.more,l=s.limit,1===n||!1!==u){a.next=5;break}return a.abrupt("return");case 5:return a.next=7,h({url:b,loading:1===n,data:{status:c,limit:l,page:n},success:function(){return e.setData({pageState:"success"})},fail:function(){return e.setData({pageState:"error"})}});case 7:f=a.sent,d=f.data,p=d.status,g=d.data,1===p&&g?(v=l*n<g.total,w=1===n?g.list:[].concat((0,r.default)(e.data.tennisCourse.list),(0,r.default)(g.list)),e.setData({"tennisCourse.list":w,"tennisCourse.page":n,"tennisCourse.more":v})):e.setData({pageState:"error"});case 12:case"end":return a.stop()}}),a)})))()},reload:function(){this.setData({tabActive:0,"tennisCourse.more":null,"tennisCourse.list":[]}),this.onShow()},onLoad:function(t){},onReady:function(){},onShow:function(){this.getList()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.getList(this.data.tennisCourse.page+1)},onShareAppMessage:function(){var t=function(t){for(var e=1;e<arguments.length;e++){var a=null!=arguments[e]?arguments[e]:{};e%2?c(Object(a),!0).forEach((function(e){(0,o.default)(t,e,a[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):c(Object(a)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(a,e))}))}return t}({},u.globalData.shareInfos);return t}})},4624:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(54666,t(t.s=54666)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/course/index.js");
 		__wxRoute = 'pages/my/match/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/match/index.js';	define("pages/my/match/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[7844],{35557:(e,t,n)=>{n(74981);var a=getApp().globalData.topH;Page({data:{topH:a,tabs:[{name:"tennis",title:"网球"},{name:"skiing",title:"滑雪"}],tabActive:"tennis",tennisCategory:[{name:"chinaopenmatch",title:"FILA KIDS钻石杯"},{name:"ptr",title:"斐凡少年挑战赛"},{name:"other",title:"钻石杯城市赛"}],selectCategory:"chinaopenmatch",needRefresh:!1},onHide:function(){this.setData({needRefresh:!0})},onShow:function(){this.data.needRefresh&&this.refresh()},categoryChange:function(e){var t=e.currentTarget.dataset.name;this.setData({selectCategory:t})},refresh:function(){var e=this.getCurrentComponent();null==e||e.refresh()},nextPage:function(){var e=this.getCurrentComponent();null==e||e.next()},getCurrentComponent:function(){var e="skiing"===this.data.tabActive?"skiing":this.data.selectCategory;return this.selectComponent("#".concat(e))},onReachBottom:function(){this.nextPage()}})},74981:(e,t,n)=>{n.r(t)}},e=>{e(e.s=35557)}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/my/match/index.js");
 		__wxRoute = 'pages/my/reservation/reservation';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/reservation/reservation.js';	define("pages/my/reservation/reservation.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[8839],{51015:(t,e,a)=>{var r=a(19193),n=r(a(98896)),i=r(a(70050)),s=r(a(40516));a(70378);var o=getApp().globalData,u=o.icons,f=o.topH,l=a(34282).post,c="/gatepath/wechat.club.train.myTrainList";Page({data:{icons:u,topH:f,pageState:"loading",detail:null,active:"0",tabs:["可使用","不可用"],orderList:{loading:!1,more:null,limit:10,page:1,list:[],type:1},showWriteOff:!1},onTabChange:function(t){var e=t.detail;this.setData({active:e}),this.getMyTrainList(1)},getMyTrainList:function(){var t=arguments,e=this;return(0,s.default)(n.default.mark((function a(){var r,o,u,f,d,p,h,g,_,w,m,v,L,b,y;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(r=t.length>0&&void 0!==t[0]?t[0]:1,o=e.data,u=o.orderList,f=o.active,d=u.loading,p=u.more,h=u.limit,g="0"==f?1:0,!(d||1!==r&&!1===p)){a.next=6;break}return a.abrupt("return");case 6:return a.next=8,l({url:c,loading:!0,errorTip:!0,data:{page:r,status:g,limit:h},success:function(){return e.setData({pageState:"success"})},fail:function(){return e.setData({pageState:"error"})}});case 8:_=a.sent,w=_.data,m=w.status,v=w.data,1===m&&(L=e.data.orderList.list,b=h*r<v.total,v.list.map(function(){var t=(0,s.default)(n.default.mark((function t(e){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.coupon_name=e.train_class_name,e.activity_address=e.train_address,e.id_ep=e.id_ue=e.id,e.type=2,e.status_write_off_code=e.write_off_status,e.exchange_rule=e.write_off_rule,delete e.train_class_name,delete e.train_address,delete e.id,delete e.write_off_status,delete e.write_off_rule,t.abrupt("return",e);case 12:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}()),y=1===r?v.list:[].concat((0,i.default)(L),(0,i.default)(v.list)),e.setData({"orderList.list":y,"orderList.more":b,"orderList.page":r}));case 13:case"end":return a.stop()}}),a)})))()},openCode:function(t){var e=this;return(0,s.default)(n.default.mark((function a(){var r;return n.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r=t.detail,e.setData({showWriteOff:!0,detail:r});case 2:case"end":return a.stop()}}),a)})))()},onWriteOffConfirm:function(){this.setData({showWriteOff:!1}),this.getMyTrainList()},onLoad:function(t){this.getMyTrainList()},reloadData:function(t){this.setData({"orderList.list":t.detail.list})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){var t=this.data.orderList.page;this.getMyTrainList(parseInt(t)+1)},onShareAppMessage:function(){}})},70378:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(51015,t(t.s=51015)))),t.O()}]);
//# sourceMappingURL=reservation.js.map 
 			}); 	require("pages/my/reservation/reservation.js");
 		__wxRoute = 'pages/my/myaddress/myaddress';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/myaddress/myaddress.js';	define("pages/my/myaddress/myaddress.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[7309],{93040:(t,e,a)=>{var s=a(19193),n=s(a(98896)),d=s(a(40516));a(38126);var i,r,o=getApp().globalData.topH,u=a(34282).post;Page({data:{pageState:"loading",topH:o,idRadio:0},getMyAddress:function(){var t=this;return(0,d.default)(n.default.mark((function e(){var a,s,d,i,r,o,c;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data.options,e.next=3,u({url:"/gatepath/wechat.address.user.get",data:{},success:function(){return t.setData({pageState:"success"})},fail:function(){return t.setData({pageState:"error"})}});case 3:if(s=e.sent,d=s.data,i=d.status,r=d.data,1==i){for(c in r)r[c].id_ud==a.id_ud&&(o=r[c].id_ud,r[c].is_radio=1);t.setData({addressList:r,idRadio:o})}case 8:case"end":return e.stop()}}),e)})))()},setAddressDefault:(r=(0,d.default)(n.default.mark((function t(e){var a,s,d,i,r,o,c,f,l;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.currentTarget.dataset.index,s=this.data.addressList,d=s[a].id_ud,i=this,t.next=6,u({url:"/gatepath/wechat.address.user.setdefault",data:{id_ud:d},fail:function(t){wx.showToast({title:"请求操作失败，请重试",icon:"none",duration:2e3})}});case 6:if(r=t.sent,o=r.data,c=o.status,f=o.msg,1==c){for(l in s)1==s[l].is_default&&(s[l].is_default=0);s[a].is_default=1,console.log("🚀 ~ _address_list:",s),i.setData({addressList:s}),wx.showToast({title:f||"设置成功",icon:"success",duration:2e3})}else wx.showToast({title:f||"网络忙，请重试",icon:"none",duration:2e3});case 11:case"end":return t.stop()}}),t,this)}))),function(t){return r.apply(this,arguments)}),deleteAddress:(i=(0,d.default)(n.default.mark((function t(e){var a,s,d,i,r,o,c,f,l;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.currentTarget.dataset.index,s=this.data.addressList,d=s[a].id_ud,i=this,t.next=6,u({url:"/gatepath/wechat.address.user.delete",data:{id_ud:d},fail:function(t){wx.showToast({title:"请求操作失败，请重试",icon:"none",duration:2e3})}});case 6:r=t.sent,o=r.data,c=o.status,f=o.msg,1==c?(l=s.filter((function(t){return t.id_ud!==d})),console.log("🚀 ~ newArray:",l),i.setData({addressList:l}),wx.showToast({title:f||"设置成功",icon:"success",duration:2e3})):wx.showToast({title:f||"网络忙，请重试",icon:"none",duration:2e3});case 11:case"end":return t.stop()}}),t,this)}))),function(t){return i.apply(this,arguments)}),addAddress:function(t){var e=t.currentTarget.dataset.id;void 0===e?wx.navigateTo({url:"/pages/my/myaddressedit/myaddressedit?type=add"}):wx.navigateTo({url:"/pages/my/myaddressedit/myaddressedit?type=edit&id_ud=".concat(e)})},setRadio:function(t){var e=t.currentTarget.dataset.index,a=this.data.addressList;for(var s in a)1==a[s].is_radio&&(a[s].is_radio=0);a[e].is_radio=1;var n=a[e].id_ud;this.setData({addressList:a,idRadio:n})},bindcloseAddress:function(){wx.navigateBack({delta:1})},bindDetermine:function(){var t=this.data,e=t.idRadio,a=t.addressList,s=t.eventChannel;for(var n in a){var d=a[n];if(d.id_ud==e){var i=d.consignee,r=d.phone,o=d.merger_name,u=d.address,c=d.id_ud;s.emit("backEvent",{consignee:i,phone:r,merger_name:o,address:u,id_ud:c}),wx.navigateBack({delta:1})}}},onLoad:function(t){var e=this.getOpenerEventChannel();this.setData({options:t,eventChannel:e})},onReady:function(){},onShow:function(){this.getMyAddress()},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}})},38126:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(93040,t(t.s=93040)))),t.O()}]);
//# sourceMappingURL=myaddress.js.map 
 			}); 	require("pages/my/myaddress/myaddress.js");
 		__wxRoute = 'pages/my/myaddressedit/myaddressedit';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/my/myaddressedit/myaddressedit.js';	define("pages/my/myaddressedit/myaddressedit.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[5680],{30148:(e,t,a)=>{var r=a(19193),i=r(a(98896)),n=r(a(80843)),s=r(a(40516));a(81224);var d,c,o=getApp().globalData.topH,u=a(34282).post;Page({data:{topH:o,pageState:"loading",cityDisabled:!0,countryDisabled:!0,address:{id_province:-1,id_city:-1,id_district:-1,zip_code:""},picker:{province_index:0,province:[{id:-1,region_name:"省/直辖市"}],city_index:0,city:[{id:-1,region_name:"市"}],country_index:0,country:[{id:-1,region_name:"区/县"}]},nation:["中国大陆"],saveAddressFlag:!0},getMyAddress:function(){var e=this;return(0,s.default)(i.default.mark((function t(){var a,r,n,s,d;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.options,t.next=3,u({url:"/gatepath/wechat.address.user.get",data:{id_ud:a.id_ud},success:function(){return e.setData({pageState:"success"})},fail:function(){return e.setData({pageState:"error"})}});case 3:r=t.sent,n=r.data,s=n.status,d=n.data,1==s&&(e.setData({address:d[0]}),e.getRegionSingle("province",d[0].id_province),e.getRegionSingle("city",d[0].id_province,d[0].id_city),e.getRegionSingle("country",d[0].id_city,d[0].id_district));case 8:case"end":return t.stop()}}),t)})))()},provincePickerChange:function(e){var t=e.detail.value,a=this.data.picker.province[t].id;if(0==t)return!1;this.setData({"picker.province_index":t,"address.id_province":a,"address.id_city":-1,"address.id_district":-1,cityDisabled:!0,countryDisabled:!0}),this.getRegion("city",a)},cityPickerChange:function(e){var t=e.detail.value,a=this.data.picker.city[t].id;if(console.log("🚀 ~ _index:",t),0==t)return!1;this.setData({"picker.city_index":t,"address.id_city":a,"address.id_district":-1,countryDisabled:!0}),this.getRegion("country",a)},countryPickerChange:function(e){var t=e.detail.value,a=this.data.picker.country[t].id;if(0==t)return!1;this.setData({"picker.country_index":t,"address.id_district":a})},getRegion:function(e,t,a){if(null==t||null==e||t<0)return console.log(!t),!1;this.getLocal(e,t,a,1)},getRegionSingle:function(e,t,a,r){if(null==t||null==e||t<0)return!1;r?this.getLocal(e,t,a,2,r):this.getLocal(e,t,a,0)},getLocal:(c=(0,s.default)(i.default.mark((function e(t,a,r,s,d){var c,o,p,l,h,g,f,b,k,y,_,x,v,w,m;return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:c=this,p=0,e.t0=t,e.next="province"===e.t0?5:"city"===e.t0?8:"country"===e.t0?11:14;break;case 5:return o=[{id:-1,region_name:"省/直辖市"}],null!=d&&d.provinceName&&(l=d.provinceName,h="city"),e.abrupt("break",15);case 8:return o=[{id:-1,region_name:"市"}],null!=d&&d.cityName&&(l=d.cityName,h="country"),e.abrupt("break",15);case 11:return o=[{id:-1,region_name:"区/县"}],null!=d&&d.countyName&&(l=d.countyName,h=!1),e.abrupt("break",15);case 14:return e.abrupt("return");case 15:return e.next=17,u({url:"/gatepath/wechat.address.system.get",data:{id:a},fail:function(e){wx.showToast({title:"请求数据失败，请重试",icon:"none",duration:2e3})}});case 17:if(f=e.sent,b=f.data,k=b.status,y=b.data,_=b.msg,1!=k){e.next=76;break}for(v in y)o.push({id:v,region_name:y[v].region_name});if(2!=s){e.next=37;break}if(!(l&&l.length>0)){e.next=35;break}e.t1=i.default.keys(o);case 27:if((e.t2=e.t1()).done){e.next=35;break}if(w=e.t2.value,!("省"!=o[w].region_name&&"市"!=o[w].region_name&&"区/县"!=o[w].region_name&&l.indexOf(o[w].region_name)>=0)){e.next=33;break}return p=w,g=o[w].id,e.abrupt("break",35);case 33:e.next=27;break;case 35:e.next=46;break;case 37:if(!(r&&r>=0)){e.next=46;break}e.t3=i.default.keys(o);case 39:if((e.t4=e.t3()).done){e.next=46;break}if(m=e.t4.value,o[m].id!=r){e.next=44;break}return p=m,e.abrupt("break",46);case 44:e.next=39;break;case 46:if(c.setData((x={},(0,n.default)(x,"picker."+t,o),(0,n.default)(x,"picker."+t+"_index",p),x)),0!=s){e.next=51;break}"country"==t&&c.setData({cityDisabled:!1,countryDisabled:!1}),e.next=75;break;case 51:if(1!=s){e.next=64;break}e.t5=t,e.next="province"===e.t5?55:"city"===e.t5?57:"country"===e.t5?59:61;break;case 55:return c.setData({"picker.city":[{id:-1,region_name:"市"}],"picker.city_index":0,"picker.country":[{id:-1,region_name:"区/县"}],"picker.country_index":0}),e.abrupt("break",62);case 57:return c.setData({"picker.country":[{id:-1,region_name:"区/县"}],"picker.country_index":0,cityDisabled:!1}),e.abrupt("break",62);case 59:return c.setData({countryDisabled:!1}),e.abrupt("break",62);case 61:return e.abrupt("return");case 62:e.next=75;break;case 64:if(2!=s){e.next=75;break}e.t6=t,e.next="province"===e.t6?68:"city"===e.t6?70:"country"===e.t6?72:74;break;case 68:return c.setData({"address.id_province":g}),e.abrupt("break",74);case 70:return c.setData({"address.id_city":g}),e.abrupt("break",74);case 72:return c.setData({"address.id_district":g,cityDisabled:!1,countryDisabled:!1}),e.abrupt("break",74);case 74:h&&c.getRegionSingle(h,g,"",d);case 75:return e.abrupt("return",!1);case 76:wx.showToast({title:_||"网络忙，请重试",icon:"none",duration:2e3});case 77:case"end":return e.stop()}}),e,this)}))),function(e,t,a,r,i){return c.apply(this,arguments)}),handleWXAddress:function(){var e=this;wx.chooseAddress({success:function(t){e.setData({"address.consignee":t.userName,"address.phone":t.telNumber,"address.address":t.detailInfo,"address.zip_code":t.postalCode}),e.getRegionSingle("province",0,"",t)}})},onLoad:function(e){var t=this.getOpenerEventChannel();this.setData({options:e,operation:"pickAddr"==e.type?"add":e.type,eventChannel:t}),"edit"==e.type?(this.getMyAddress(),wx.setNavigationBarTitle({title:"编辑地址"})):(wx.setNavigationBarTitle({title:"新增收货地址"}),this.getRegion("province",0),this.setData({pageState:"success"}))},setDefaultAddress:function(e){var t=e.target.dataset.ops?e.target.dataset.ops:e.currentTarget.dataset.ops;this.setData({set_firstaddress:1!=t})},saveInput:function(e){var t=e.target.dataset.for,a=e.detail;if("address"==t&&this.checkStrLength(a)>120)return wx.showToast({title:"详细地址不能超过60个汉字或者120个字符",icon:"none",duration:2e3}),this.setData((0,n.default)({},"address."+t,this.data.address[t])),!1;this.setData((0,n.default)({},"address."+t,a))},checkStrLength:function(e){var t,a=0,r=e.length;for(t=0;t<r;t++)e.charCodeAt(t)>=0&&e.charCodeAt(t)<=255?a+=1:a+=2;return a},saveAddress:(d=(0,s.default)(i.default.mark((function e(){var t,a,r,n,s,d,c,o,p,l,h,g,f,b,k,y,_,x,v,w,m,D,A;return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.data.address.consignee&&!(this.data.address.consignee.replace(/\s/g,"").length<=0)){e.next=3;break}return wx.showToast({title:"请输入姓名",icon:"none"}),e.abrupt("return",!1);case 3:if(this.data.address.phone&&!(this.data.address.phone.replace(/\s/g,"").length<=0)){e.next=6;break}return wx.showToast({title:"请输入手机号",icon:"none"}),e.abrupt("return",!1);case 6:if(new RegExp("^[1]{1}[0-9]{10}$").test(this.data.address.phone)){e.next=10;break}return wx.showToast({title:"请输入正确的手机号码",icon:"none",duration:2e3}),e.abrupt("return",!1);case 10:if(!(this.data.address.id_province<0||this.data.address.id_city<0||this.data.address.id_district<0)){e.next=13;break}return wx.showToast({title:"请选择省市区",icon:"none"}),e.abrupt("return",!1);case 13:if(this.data.address.address&&!(this.data.address.address.replace(/\s/g,"").length<=0)){e.next=16;break}return wx.showToast({title:"请输入详细地址",icon:"none"}),e.abrupt("return",!1);case 16:t=this.data.address.consignee,a=this.data.address.phone,r=this.data.address.address,n=this.data.address.id_province,s=this.data.address.id_city,d=this.data.address.id_district,e.t0=i.default.keys(this.data.picker.province);case 23:if((e.t1=e.t0()).done){e.next=31;break}if(l=e.t1.value,(h=this.data.picker.province[l]).id!=n){e.next=29;break}return c=h.region_name,e.abrupt("break",31);case 29:e.next=23;break;case 31:e.t2=i.default.keys(this.data.picker.city);case 32:if((e.t3=e.t2()).done){e.next=40;break}if(g=e.t3.value,(f=this.data.picker.city[g]).id!=s){e.next=38;break}return o=f.region_name,e.abrupt("break",40);case 38:e.next=32;break;case 40:e.t4=i.default.keys(this.data.picker.country);case 41:if((e.t5=e.t4()).done){e.next=49;break}if(b=e.t5.value,(k=this.data.picker.country[b]).id!=d){e.next=47;break}return p=k.region_name,e.abrupt("break",49);case 47:e.next=41;break;case 49:if(y=c+","+o+","+p,_={consignee:t,zip_code:this.data.address.zip_code,phone:a,id_province:n,id_city:s,id_district:d,address:r,is_default:0},1!=(x=this).data.address.is_default&&1!=x.data.set_firstaddress||(_.is_default=1),0!=x.data.saveAddressFlag){e.next=55;break}return e.abrupt("return");case 55:return x.setData({saveAddressFlag:!1}),wx.showLoading({}),"edit"==this.data.operation?(_.id_ud=this.data.address.id_ud,_.id_gbo=this.data.options.id_gbo,v="/gatepath/wechat.address.user.update"):"add"==this.data.operation&&(v="/gatepath/wechat.address.user.add"),e.next=60,u({url:v,data:_,fail:function(){wx.showToast({title:"请求数据失败，请重试",icon:"none",duration:2e3})}});case 60:if(w=e.sent,m=w.data,D=m.status,A=m.msg,x.setData({saveAddressFlag:!0}),1!=D){e.next=71;break}return wx.showToast({title:"edit"==this.data.operation?"修改成功":"添加成功",icon:"none",duration:1e3}),setTimeout((function(){var e;"pickAddr"==(null===(e=x.data.options)||void 0===e?void 0:e.type)&&x.data.eventChannel.emit("backEvent",{consignee:t,phone:a,merger_name:y,address:r}),wx.navigateBack({delta:1})}),1500),e.abrupt("return",!1);case 71:wx.showToast({title:A||"网络忙，请重试",icon:"none",duration:2e3});case 72:case"end":return e.stop()}}),e,this)}))),function(){return d.apply(this,arguments)}),onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}})},81224:(e,t,a)=>{a.r(t)}},e=>{e.O(0,[1216,9351],(()=>(30148,e(e.s=30148)))),e.O()}]);
//# sourceMappingURL=myaddressedit.js.map 
 			}); 	require("pages/my/myaddressedit/myaddressedit.js");
 	