/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx7=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx7:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx7 || [];
function gz$gwx7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_1)return __WXML_GLOBAL__.ops_cached.$gwx7_1
__WXML_GLOBAL__.ops_cached.$gwx7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'homeContainer '],[[2,'?:'],[[7],[3,'isOfflineEntrance']],[1,'offlineLayout'],[1,'']]])
Z([a,[3,'padding-top: '],[[7],[3,'topH']],[3,'px;']])
Z([[2,'!'],[[7],[3,'isOfflineEntrance']]])
Z(z[2])
Z([3,'background-color: transparent;'])
Z([[7],[3,'rulesPopupVisible']])
Z(z[4])
Z([[7],[3,'showPrizePopup']])
Z(z[4])
Z([[7],[3,'showLotteryErrorPopup']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_1);return __WXML_GLOBAL__.ops_cached.$gwx7_1
}
function gz$gwx7_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_2)return __WXML_GLOBAL__.ops_cached.$gwx7_2
__WXML_GLOBAL__.ops_cached.$gwx7_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleScrollToBottom'])
Z([3,'prize_list_scoller'])
Z([1,true])
Z(z[2])
Z([1,false])
Z([a,[3,'max-height: '],[[2,'-'],[[2,'-'],[[7],[3,'winH']],[[7],[3,'topH']]],[1,220]],[3,'px;']])
Z([[2,'>'],[[6],[[7],[3,'myPrizeList']],[3,'length']],[1,0]])
Z([3,'idx'])
Z([3,'itemPrize'])
Z([[7],[3,'myPrizeList']])
Z([[7],[3,'idx']])
Z([[6],[[7],[3,'itemPrize']],[3,'btnText']])
Z([3,'background-color: transparent;'])
Z([[7],[3,'showContactPopup']])
})(__WXML_GLOBAL__.ops_cached.$gwx7_2);return __WXML_GLOBAL__.ops_cached.$gwx7_2
}
function gz$gwx7_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_3)return __WXML_GLOBAL__.ops_cached.$gwx7_3
__WXML_GLOBAL__.ops_cached.$gwx7_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx7_3);return __WXML_GLOBAL__.ops_cached.$gwx7_3
}
function gz$gwx7_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_4)return __WXML_GLOBAL__.ops_cached.$gwx7_4
__WXML_GLOBAL__.ops_cached.$gwx7_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'background-color: transparent;'])
Z([1,true])
Z([3,'address_form_container'])
Z([3,'bindRegionChange'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'shipped']],[1,false]],[1,'region'],[1,'']])
Z([3,'width: 145px;'])
Z([[7],[3,'region']])
Z([[2,'=='],[[7],[3,'shipped']],[1,false]])
Z([[2,'!'],[[7],[3,'shipped']]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_4);return __WXML_GLOBAL__.ops_cached.$gwx7_4
}
__WXML_GLOBAL__.ops_set.$gwx7=z;
__WXML_GLOBAL__.ops_init.$gwx7=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/blind-boxes/pages/index/index.wxml','./packages/blind-boxes/pages/prize/index.wxml','./packages/blind-boxes/pages/qrcode/qrcode.wxml','./packages/blind-boxes/pages/receiving/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
var fE=_mz(z,'van-popup',['customStyle',4,'show',1],[],e,s,gg)
_(r,fE)
var cF=_mz(z,'van-popup',['customStyle',6,'show',1],[],e,s,gg)
_(r,cF)
var hG=_mz(z,'van-popup',['customStyle',8,'show',1],[],e,s,gg)
_(r,hG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx7_2()
var cI=_mz(z,'scroll-view',['bindscrolltolower',0,'class',1,'enhanced',1,'scrollY',2,'showScrollbar',3,'style',4],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,6,e,s,gg)){oJ.wxVkey=1
var lK=_v()
_(oJ,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_v()
_(bO,xQ)
if(_oz(z,11,eN,tM,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
return bO
}
lK.wxXCkey=2
_2z(z,9,aL,e,s,gg,lK,'itemPrize','idx','{{idx}}')
}
else{oJ.wxVkey=2
}
oJ.wxXCkey=1
_(r,cI)
var oR=_mz(z,'van-popup',['customStyle',12,'show',1],[],e,s,gg)
_(r,oR)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx7_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx7_4()
var hU=_mz(z,'van-popup',['customStyle',0,'show',1],[],e,s,gg)
var oV=_n('view')
_rz(z,oV,'class',2,e,s,gg)
var oX=_mz(z,'picker',['bindchange',3,'mode',1,'style',2,'value',3],[],e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,7,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
_(oV,oX)
var cW=_v()
_(oV,cW)
if(_oz(z,8,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
_(hU,oV)
_(r,hU)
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
	__wxAppCode__['packages/blind-boxes/pages/index/index.json'] = {"navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/blind-boxes/pages/index/index.wxml'] = [$gwx7, './packages/blind-boxes/pages/index/index.wxml'];else __wxAppCode__['packages/blind-boxes/pages/index/index.wxml'] = $gwx7( './packages/blind-boxes/pages/index/index.wxml' );
		__wxAppCode__['packages/blind-boxes/pages/prize/index.json'] = {"navigationStyle":"custom","enablePullDownRefresh":false,"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/blind-boxes/pages/prize/index.wxml'] = [$gwx7, './packages/blind-boxes/pages/prize/index.wxml'];else __wxAppCode__['packages/blind-boxes/pages/prize/index.wxml'] = $gwx7( './packages/blind-boxes/pages/prize/index.wxml' );
		__wxAppCode__['packages/blind-boxes/pages/qrcode/qrcode.json'] = {"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"},"navigationStyle":"custom","enablePullDownRefresh":true};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/blind-boxes/pages/qrcode/qrcode.wxml'] = [$gwx7, './packages/blind-boxes/pages/qrcode/qrcode.wxml'];else __wxAppCode__['packages/blind-boxes/pages/qrcode/qrcode.wxml'] = $gwx7( './packages/blind-boxes/pages/qrcode/qrcode.wxml' );
		__wxAppCode__['packages/blind-boxes/pages/receiving/index.json'] = {"usingComponents":{"van-datetime-picker":"../../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../../@vant/weapp/dist/toast/index","van-button":"../../../../@vant/weapp/dist/button/index","van-calendar":"../../../../@vant/weapp/dist/calendar/index","van-card":"../../../../@vant/weapp/dist/card/index","van-cell":"../../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../../@vant/weapp/dist/field/index","van-icon":"../../../../@vant/weapp/dist/icon/index","van-loading":"../../../../@vant/weapp/dist/loading/index","van-picker":"../../../../@vant/weapp/dist/picker/index","van-popup":"../../../../@vant/weapp/dist/popup/index","van-search":"../../../../@vant/weapp/dist/search/index","van-stepper":"../../../../@vant/weapp/dist/stepper/index","van-steps":"../../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../../@vant/weapp/dist/tab/index","van-tabs":"../../../../@vant/weapp/dist/tabs/index","van-tag":"../../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../../@vant/weapp/dist/empty/index","van-overlay":"../../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../../@vant/weapp/dist/sticky/index","van-transition":"../../../../@vant/weapp/dist/transition/index","van-row":"../../../../@vant/weapp/dist/row/index","van-col":"../../../../@vant/weapp/dist/col/index","convert-image":"../../../../components/convertImg/convertImg","navbar":"../../../../components/navbar/index","nav-box":"../../../../components/nav/nav-box/index","nav-holder":"../../../../components/nav/nav-holder/index","nav-logo":"../../../../components/nav/nav-logo/index","mp-loading":"../../../../components/mp-loading/index","register-dialog":"../../../../components/register-dialog/index","exchangeList":"../../../../components/exchangeList/index","custom-module":"../../../../components/custom-module/index","module-index":"../../../../components/custom-module/module-index/index","filter-bar":"../../../../components/filter-bar/filter-bar","state-tag":"../../../../components/state-tag/state-tag","tabs":"../../../../components/tabs/index","empty":"../../../../components/empty/index","footer-bar":"../../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../../components/agreement-popup/agreement-popup","pagination":"../../../../components/pagination/index","success":"../../../../components/success/success","section-title":"../../../../components/section-title/section-title","qrcode":"../../../../components/qrcode/qrcode","writeoff-popup":"../../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../../components/radio-buttons/radio-buttons","poster-popup":"../../../../components/poster-popup/poster-popup","activity-tabs":"../../../../components/activity-tabs/activity-tabs","match-card":"../../../../components/match-card/match-card","movable-float":"../../../../components/movable-float/movable-float","event-card":"../../../../components/event-card/event-card","page-holder":"../../../../components/page-holder/page-holder","point-confirmation":"../../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../../components/privacy-popup/privacy-popup"},"navigationStyle":"custom","enablePullDownRefresh":false};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/blind-boxes/pages/receiving/index.wxml'] = [$gwx7, './packages/blind-boxes/pages/receiving/index.wxml'];else __wxAppCode__['packages/blind-boxes/pages/receiving/index.wxml'] = $gwx7( './packages/blind-boxes/pages/receiving/index.wxml' );
	
	define("packages/blind-boxes/subpackage_common.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[5894],{15735:(t,e,r)=>{var n=r(19193);Object.defineProperty(e,"__esModule",{value:!0}),e.httpPost=e.httpGet=e.api=void 0;var a=n(r(80843));function u(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,n)}return r}function o(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?u(Object(r),!0).forEach((function(e){(0,a.default)(t,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):u(Object(r)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}))}return t}var s="production",i=C,c=C,f=C;!function(t,e){for(var r=C,n=C,a=C,u=t();;)try{if(531652==-parseInt(r(349))/1+parseInt(n(302))/2*(parseInt(n(308))/3)+parseInt(r(312))/4+-parseInt(a(359))/5+-parseInt(n(336))/6*(-parseInt(n(292))/7)+-parseInt(n(353))/8+-parseInt(r(341))/9)break;u.push(u.shift())}catch(t){u.push(u.shift())}}(I);var p="";switch(s){case i(304):case i(367):p=f(320);break;case f(334):default:p=f(373)}var d="";switch(s){case i(304):d="https://wechat-test.fishfay.com";break;case f(367):d=c(318);break;case c(334):d=i(329);break;default:d=c(329)}var l={homeSetting:p+f(324),initStatistics:p+c(297),updateUser:p+c(379),homeRule:p+f(327),userInfo:p+f(296),lottery:p+"surprise/lottery",storeLottery:p+"surprise/store_lottery",boostbutton:p+f(363),myPrize:p+f(291),deliveryInfo:p+c(322),shareList:p+f(299),addressInfo:p+i(344),deliveryBook:p+"surprise/delivery_info_book",shareCount:p+f(361),participationRecord:p+f(337),createStoreCode:p+i(354)};e.api=l;var v=function(t,e){return t<<e|t>>>32-e},h=function(t,e){var r,n,a,u,o;return a=2147483648&t,u=2147483648&e,o=(1073741823&t)+(1073741823&e),(r=1073741824&t)&(n=1073741824&e)?2147483648^o^a^u:r|n?1073741824&o?3221225472^o^a^u:1073741824^o^a^u:o^a^u},y=function(t,e,r,n,a,u,o){return t=h(t,h(h((s=e)&r|~s&n,a),o)),h(v(t,u),e);var s},g=function(t,e,r,n,a,u,o){return t=h(t,h(h(e&(s=n)|r&~s,a),o)),h(v(t,u),e);var s},b=function(t,e,r,n,a,u,o){return t=h(t,h(h(e^r^n,a),o)),h(v(t,u),e)},m=function(t,e,r,n,a,u,o){return t=h(t,h(h(r^(e|~n),a),o)),h(v(t,u),e)},w=function(t){var e,r=f,n=f,a="",u="";for(e=0;e<=3;e++)a+=(u="0"+(t>>>8*e&255)[r(372)](16))[r(328)](u[n(347)]-2,2);return a};function x(t){var e,r,n,a,u,o,s,i,p,d=f,l=Array();for(l=function(t){for(var e,r=f,n=t[r(347)],a=n+8,u=16*((a-a%64)/64+1),o=Array(u-1),s=0,i=0;i<n;)s=i%4*8,o[e=(i-i%4)/4]=o[e]|t[r(371)](i)<<s,i++;return s=i%4*8,o[e=(i-i%4)/4]=o[e]|128<<s,o[u-2]=n<<3,o[u-1]=n>>>29,o}(t=function(t){var e=c,r=c,n=c;t=t.replace(/\x0d\x0a/g,"\n");for(var a="",u=0;u<t[e(347)];u++){var o=t.charCodeAt(u);o<128?a+=String[r(311)](o):o>127&&o<2048?(a+=String[n(311)](o>>6|192),a+=String[e(311)](63&o|128)):(a+=String[r(311)](o>>12|224),a+=String[n(311)](o>>6&63|128),a+=String[n(311)](63&o|128))}return a}(t)),o=1732584193,s=4023233417,i=2562383102,p=271733878,e=0;e<l[d(347)];e+=16)r=o,n=s,a=i,u=p,o=y(o,s,i,p,l[e+0],7,3614090360),p=y(p,o,s,i,l[e+1],12,3905402710),i=y(i,p,o,s,l[e+2],17,606105819),s=y(s,i,p,o,l[e+3],22,3250441966),o=y(o,s,i,p,l[e+4],7,4118548399),p=y(p,o,s,i,l[e+5],12,1200080426),i=y(i,p,o,s,l[e+6],17,2821735955),s=y(s,i,p,o,l[e+7],22,4249261313),o=y(o,s,i,p,l[e+8],7,1770035416),p=y(p,o,s,i,l[e+9],12,2336552879),i=y(i,p,o,s,l[e+10],17,4294925233),s=y(s,i,p,o,l[e+11],22,2304563134),o=y(o,s,i,p,l[e+12],7,1804603682),p=y(p,o,s,i,l[e+13],12,4254626195),i=y(i,p,o,s,l[e+14],17,2792965006),s=y(s,i,p,o,l[e+15],22,1236535329),o=g(o,s,i,p,l[e+1],5,4129170786),p=g(p,o,s,i,l[e+6],9,3225465664),i=g(i,p,o,s,l[e+11],14,643717713),s=g(s,i,p,o,l[e+0],20,3921069994),o=g(o,s,i,p,l[e+5],5,3593408605),p=g(p,o,s,i,l[e+10],9,38016083),i=g(i,p,o,s,l[e+15],14,3634488961),s=g(s,i,p,o,l[e+4],20,3889429448),o=g(o,s,i,p,l[e+9],5,568446438),p=g(p,o,s,i,l[e+14],9,3275163606),i=g(i,p,o,s,l[e+3],14,4107603335),s=g(s,i,p,o,l[e+8],20,1163531501),o=g(o,s,i,p,l[e+13],5,2850285829),p=g(p,o,s,i,l[e+2],9,4243563512),i=g(i,p,o,s,l[e+7],14,1735328473),s=g(s,i,p,o,l[e+12],20,2368359562),o=b(o,s,i,p,l[e+5],4,4294588738),p=b(p,o,s,i,l[e+8],11,2272392833),i=b(i,p,o,s,l[e+11],16,1839030562),s=b(s,i,p,o,l[e+14],23,4259657740),o=b(o,s,i,p,l[e+1],4,2763975236),p=b(p,o,s,i,l[e+4],11,1272893353),i=b(i,p,o,s,l[e+7],16,4139469664),s=b(s,i,p,o,l[e+10],23,3200236656),o=b(o,s,i,p,l[e+13],4,681279174),p=b(p,o,s,i,l[e+0],11,3936430074),i=b(i,p,o,s,l[e+3],16,3572445317),s=b(s,i,p,o,l[e+6],23,76029189),o=b(o,s,i,p,l[e+9],4,3654602809),p=b(p,o,s,i,l[e+12],11,3873151461),i=b(i,p,o,s,l[e+15],16,530742520),s=b(s,i,p,o,l[e+2],23,3299628645),o=m(o,s,i,p,l[e+0],6,4096336452),p=m(p,o,s,i,l[e+7],10,1126891415),i=m(i,p,o,s,l[e+14],15,2878612391),s=m(s,i,p,o,l[e+5],21,4237533241),o=m(o,s,i,p,l[e+12],6,1700485571),p=m(p,o,s,i,l[e+3],10,2399980690),i=m(i,p,o,s,l[e+10],15,4293915773),s=m(s,i,p,o,l[e+1],21,2240044497),o=m(o,s,i,p,l[e+8],6,1873313359),p=m(p,o,s,i,l[e+15],10,4264355552),i=m(i,p,o,s,l[e+6],15,2734768916),s=m(s,i,p,o,l[e+13],21,1309151649),o=m(o,s,i,p,l[e+4],6,4149444226),p=m(p,o,s,i,l[e+11],10,3174756917),i=m(i,p,o,s,l[e+2],15,718787259),s=m(s,i,p,o,l[e+9],21,3951481745),o=h(o,r),s=h(s,n),i=h(i,a),p=h(p,u);return(w(o)+w(s)+w(i)+w(p)).toLowerCase()}var k=getApp(),_=function t(e,r,n,a){var u,s,p,l,v,h,y,g,b=c,m=(s=i,p=i,l=f,v={session3rd:wx.getStorageSync(s(369))||"",idshop:null==k||null===(u=k.globalData)||void 0===u?void 0:u[s(378)],apibaseurl:d,"content-type":s(358)},h=Date.now(),y=function(t){for(var e=p,r="ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz123456789",n=r.length,a="",u=0;u<16;u++)a+=r.charAt(Math[e(310)](Math.random()*n));return a}(),g=x(x(v[l(369)]+h)+y),v=o(o({},v),{},{timestamp:h,nonce:y,sign:g}),wx[l(333)]("mobile")?o(o({},v),{},{mobile:wx[l(333)]("mobile")}):v),w=r.data;return new Promise((function(u,o){var s=C,i=C;wx[s(331)]({data:w,url:e,header:m,method:r[s(362)],success:function(o){var f,p,d,l=s,v=i,h=s;if(200==o[l(364)][v(289)]||102==o[v(364)][l(289)])r[v(360)]?u(o[h(364)]):u(o[l(364)][v(364)]);else if(100==o[v(364)][h(289)])r[h(360)]?u(o[l(364)]):(P(o[v(364)].message),n&&n[v(298)]({isGrabbing:!1}));else if(101==o[l(364)][h(289)]){if(a)return;(f=k,p=c,d={},f.globalData[p(288)]=!1,new Promise((function(t,e){var r=p;wx[r(316)]({success:function(n){var a=r,u=r,o=r;d[a(340)]=n[u(340)],d[o(286)]=f.globalData[a(377)],wx.request({url:f[u(314)][u(368)]+f[o(314)][o(376)],data:d,success:function(r){var n=a,s=o,i=u;(200!=r[n(346)]||0==r[s(364)][s(289)])&&(f[i(314)][n(288)]=!0,wx[n(370)]({title:r[i(364)].msg&&r[i(364)][i(303)][n(347)]>0?r[s(364)].msg:s(374),icon:n(309)}),e(r[i(364)][s(303)]||"登录失败")),1==r[i(364)][i(289)]?(wx[i(350)](n(369),r[s(364)][s(369)]),wx[s(350)](s(295),r[i(364)][n(295)]),wx[s(350)]("unionid",r.data[i(294)]),console[s(355)](n(307)+r[n(364)][n(294)]),f[n(314)][n(288)]=!0):f[n(314)][s(288)]=!0,t(r[s(364)])},fail:function(t){var r=a,n=a;f[o(314)][r(288)]=!0,console[n(355)]("登录失败"),e(t)}})},fail:function(t){e(t)}})})))[l(323)]((function(){return u(t(e,r,n,!0))}))}else r[l(360)]?u(o[l(364)]):P(S(e)+":"+o[h(346)]+h(325))},fail:function(t){var r=i,a=s;P(S(e)+r(321)),n&&n[a(298)]({isGrabbing:!1})}})}))[b(343)]((function(){var t=b;P(S(e)+t(342)),n&&n.setData({isGrabbing:!1})}))};function I(){var t=["70013","boostbutton","code","2585493SDFKxQ","网络连接失败","catch","surprise/address_info","70011","statusCode","length","70010","689260PkrwSu","setStorageSync","myPrize","70012","5425376WjmALp","surprise/create_store_code","log","70007","updateUser","application/x-www-form-urlencoded","798205awyDfk","catchError","surprise/share_count","method","surprise/boost_button","data","BUILD_ENV","homeRule","simulation","host","session3rd","showToast","charCodeAt","toString","https://jingxiji.fila-china.com.cn/v1/","登录失败","shareCount","LOGIN_URL","shopKey","shopId","surprise/update_user","70004","shop_key","homeSetting","canLogin","status","shareList","surprise/find_my_prize","1318471aRmblh","70003","unionid","openid","surprise/user_info","surprise/init_statistics","setData","surprise/find_boost_list","70008","50000","3540qNdCnK","msg","development","70009","70001","---- Login Set Unionid:","1800BAPHWg","none","floor","fromCharCode","2122360CPkjod","70006","globalData","POST","login","env","https://wechat-test.fishfay.com","initStatistics","https://jingxiji-test.fila-china.com.cn/v1/","服务器连接失败","surprise/select_delivery_info","then","surprise/current_campaign","服务器访问失败","participationRecord","surprise/rule","substr","https://wechat.fishfay.com","lottery","request","addressInfo","getStorageSync","production","70002","24IwYivg","surprise/participation_record"];return(I=function(){return t})()}function S(t){var e=f,r=i,n=c;return t==l[e(287)]?r(306):t==l[e(319)]?n(335):t==l[r(357)]?r(293):t==l[r(366)]?r(380):t==l[n(330)]?"70005":t==l[e(339)]?r(313):t==l[n(351)]?e(356):t==l.deliveryInfo?n(300):t==l[n(290)]?n(305):t==l[r(332)]?r(348):t==l.deliveryBook?r(345):t==l[n(375)]?n(352):t==l[r(326)]?r(338):r(301)}function P(t){var e=c;wx[f(370)]({title:t,icon:e(309),duration:1500})}function C(t,e){var r=I();return(C=function(t,e){return r[t-=286]})(t,e)}e.httpGet=function(t,e){return _(t,{method:"GET",data:e})},e.httpPost=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2?arguments[2]:void 0,n=f,a=c,u=e[n(360)]||!1;return delete e[a(360)],_(t,{method:a(315),catchError:u,data:e},r)}},89051:(t,e,r)=>{var n=r(19193);Object.defineProperty(e,"__esModule",{value:!0}),e.updateUser=e.storeLottery=e.lottery=e.getUserInfo=e.getRule=e.getDeiveryInfo=e.getCurrentCampaign=e.getAddressInfo=e.findMyPrize=e.deliveryInfoBook=e.createStoreCode=void 0;var a=n(r(98896)),u=n(r(40516)),o=r(15735),s=o.httpPost,i=o.api,c=function(){var t=(0,u.default)(a.default.mark((function t(e){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s(i.homeSetting,e);case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}();e.getCurrentCampaign=c;var f=function(){var t=(0,u.default)(a.default.mark((function t(e){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s(i.lottery,{campaign_id:e,catchError:!0});case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}();e.lottery=f;var p=function(){var t=(0,u.default)(a.default.mark((function t(e){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s(i.myPrize,e);case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}();e.findMyPrize=p;var d=function(){var t=(0,u.default)(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s(i.addressInfo,{});case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),t)})));return function(){return t.apply(this,arguments)}}();e.getAddressInfo=d;var l=function(){var t=(0,u.default)(a.default.mark((function t(e){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s(i.storeLottery,{qr_code:e,catchError:!0});case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}();e.storeLottery=l;var v=function(){var t=(0,u.default)(a.default.mark((function t(e){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s(i.createStoreCode,{alias:e});case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}();e.createStoreCode=v;var h=function(){var t=(0,u.default)(a.default.mark((function t(e){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s(i.deliveryInfo,{member_gift_id:e});case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}();e.getDeiveryInfo=h;var y=function(){var t=(0,u.default)(a.default.mark((function t(e){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s(i.deliveryBook,e);case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}();e.deliveryInfoBook=y;var g=function(){var t=(0,u.default)(a.default.mark((function t(e){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s(i.homeRule,{campaign_id:e});case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}();e.getRule=g;var b=function(){var t=(0,u.default)(a.default.mark((function t(e){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s(i.userInfo,e);case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}();e.getUserInfo=b;var m=function(){var t=(0,u.default)(a.default.mark((function t(e){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,s(i.updateUser,e);case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}();e.updateUser=m}}]);
//# sourceMappingURL=subpackage_common.js.map 
 			}); 
		__wxRoute = 'packages/blind-boxes/pages/index/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/blind-boxes/pages/index/index.js';	define("packages/blind-boxes/pages/index/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[2263],{3096:(e,t,n)=>{"use strict";var a=n(19193),r=a(n(98896)),i=a(n(20738)),s=a(n(40516));n(241);var o=n(23939).checkRegistered,c=getApp(),u=n(55644),p=n(91791),f=n(11758),l=n(75185),d=n(23882),g=n(36451),h=n(89051),w=h.getCurrentCampaign,m=h.lottery,_=h.storeLottery,b=h.getRule,x=h.getUserInfo,P=h.updateUser,v=n(36303).getUserProfile,E=c.globalData.topH;Page({data:{topH:E,prizePicList:[u,p,f,l,d,g],isDrawing:!1,rulesPopupVisible:!1,showRegister:!1,isOfflineEntrance:!1,showPrizePopup:!1,prizePopupData:{},showLotteryErrorPopup:!1,lotteryErrorPopupMessage:"",ruleText:""},onLoad:function(e){var t=this;return(0,s.default)(r.default.mark((function n(){var a,i,s,o,c;return r.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return t.getUserOpenId(),a=e.campaign_id,i=e.entrance,s=void 0===i?"online":i,t.campaign_id=a,t.isOfflineEntrance="offline"==s,wx.uma.trackEvent("blindbox_index_view",{environment:t.isOfflineEntrance?"offline":"online"}),t.setData({isOfflineEntrance:t.isOfflineEntrance}),n.next=8,w({campaign_id:a});case 8:return(o=n.sent)&&o.campaign_id&&t.setData({share:o.share,share_desc:o.share_desc},(function(){t.isOfflineEntrance?wx.hideShareMenu():wx.showShareMenu({withShareTicket:!0,menus:["shareAppMessage","shareTimeline"]})})),n.next=12,b(t.campaign_id);case 12:c=n.sent,console.log("getRuleRes",c),c&&c.content&&t.setData({ruleText:c.content});case 15:case"end":return n.stop()}}),n)})))()},getUserOpenId:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;if(!(t>=10))try{var n=wx.getStorageSync("openid");n?(console.log("wx.uma.setOpenid",n),wx.uma.setOpenid(n),t>0&&wx.uma.trackEvent("blindbox_login",{environment:this.isOfflineEntrance?"offline":"online"})):setTimeout((function(){e.getUserOpenId(t+1)}),500)}catch(n){setTimeout((function(){e.getUserOpenId(t+1)}),500)}},onShow:function(){var e=this;return(0,s.default)(r.default.mark((function t(){var a;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o();case 2:a=t.sent,e.setData({showRegister:!a},(0,s.default)(r.default.mark((function t(){var i,s;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if("boolean"!=typeof e.isRegister||e.isRegister||!a){t.next=7;break}return t.next=3,v();case 3:i=t.sent,s=wx.getStorageSync("session3rd"),wx.uma.trackEvent("blindbox_register",{environment:e.isOfflineEntrance?"offline":"online"}),P({avatar:i.avatarUrl||n(52540),nickname:i.nickName||"",code:s});case 7:e.isRegister=a,a&&x({campaign_id:e.campaign_id,is_first:c.globalData.hasEnterBlindBox?"0":"1"}).then((function(){c.globalData.hasEnterBlindBox=!0}));case 9:case"end":return t.stop()}}),t)}))));case 4:case"end":return t.stop()}}),t)})))()},onShareAppMessage:function(){var e=this.data,t=e.share_desc,n=e.share;return{title:t,path:"/packages/blind-boxes/pages/index/index?campaign_id=".concat(this.campaign_id,"&_um_campaign=62cbbfe605844627b5e2dbd4&_um_channel=62cbbfe605844627b5e2dbd5"),imageUrl:n}},onShareTimeline:function(){var e=this.data,t=e.share_desc,n=e.share;return{title:t,query:"campaign_id=".concat(this.campaign_id),imageUrl:n}},scanCode:function(){return new Promise((function(e,t){wx.scanCode({onlyFromCamera:!0,scanType:["qrCode"],success:function(t){console.log("wx.scanCode",t.result),e(t.result)},fail:function(){t(new Error("获取二维码信息失败"))}})}))},handleBtnClick:function(){var e=this;return(0,s.default)(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.showRegister){t.next=3;break}return wx.navigateTo({url:"/pages/my/register/index"}),t.abrupt("return");case 3:if(!e.isDrawing){t.next=5;break}return t.abrupt("return");case 5:return wx.uma.trackEvent("blindbox_join_lucky_draw",{environment:e.isOfflineEntrance?"offline":"online"}),t.next=8,new Promise((function(t,n){return e.isOfflineEntrance?t(e.scanCode()):t(e.campaign_id)})).then((function(t){return t?Promise.all([e.isOfflineEntrance?_(t):m(t),new Promise((function(t){e.isDrawing=!0,e.setData({isDrawing:!0},(function(){setTimeout((function(){e.isDrawing=!1,e.setData({isDrawing:!1}),t()}),1500)}))}))]):Promise.reject(new Error("二维码解析失败"))})).then((function(t){var n=(0,i.default)(t,1)[0];console.log("lotteryRes",n),n&&200==n.status&&"6"!=n.data.gift_type?(wx.uma.trackEvent("blindbox_lucky_draw",{environment:e.isOfflineEntrance?"offline":"online",prize:n.data.gift_name}),e.showPrizePopup(n.data)):n&&200==n.status&&"6"==n.data.gift_type?e.showLotteryErrorPopup("您与大奖擦肩而过了，请再接再厉"):e.showLotteryErrorPopup(n.message||"您与大奖擦肩而过了，请再接再厉")}));case 8:case"end":return t.stop()}}),t)})))()},openRulesPopup:function(){this.setData({rulesPopupVisible:!0})},closeRulesPopup:function(){this.setData({rulesPopupVisible:!1})},gotoPrizePage:function(e){this.data.showRegister?wx.navigateTo({url:"/pages/my/register/index"}):wx.navigateTo({url:"/packages/blind-boxes/pages/prize/index?campaign_id=".concat(this.campaign_id),success:function(){return e&&"[object Function]"===Object.prototype.toString.call(e)&&e()}})},showPrizePopup:function(e){this.setData({showPrizePopup:!0,prizePopupData:e})},closePrizePopup:function(){var e=this;this.setData({showPrizePopup:!1},(function(){setTimeout((function(){e.setData({prizePopupData:{}})}),1e3)}))},showLotteryErrorPopup:function(e){this.setData({showLotteryErrorPopup:!0,lotteryErrorPopupMessage:e})},closeLotteryErrorPopup:function(){this.setData({showLotteryErrorPopup:!1,lotteryErrorPopupMessage:""})},handlePrizeDetailClick:function(e){var t=e.currentTarget.dataset,n=t.gift_type,a=t.member_gift_id;"1"===n?wx.navigateTo({url:"/packages/blind-boxes/pages/receiving/index?member_gift_id=".concat(a),success:this.closePrizePopup}):this.gotoPrizePage(this.closePrizePopup)},gotoHomePgae:function(){wx.switchTab({url:"/pages/index/index"})}})},241:(e,t,n)=>{"use strict";n.r(t)},55644:(e,t,n)=>{e.exports=n.p+"assets/show_prize_pic_1.8bcfeabdaee7456d104ea250563780f5.png"},91791:(e,t,n)=>{e.exports=n.p+"assets/show_prize_pic_2.3a929e81a3f44c83c11490bce2a8ac33.png"},11758:(e,t,n)=>{e.exports=n.p+"assets/show_prize_pic_3.9c46fd7a6ea96ad3f9a980b0ed17132b.png"},75185:(e,t,n)=>{e.exports=n.p+"assets/show_prize_pic_4.b026a9fb21d12ed80ec9e0138aac8d11.png"},23882:(e,t,n)=>{e.exports=n.p+"assets/show_prize_pic_5.f84b3ff1c9148d2b48e5d38f3ac8fb6b.png"},36451:(e,t,n)=>{e.exports=n.p+"assets/show_prize_pic_6.69b330824cbc951e7074d004ec48d25e.png"}},e=>{e.O(0,[1216,9351,5894],(()=>(3096,e(e.s=3096)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/blind-boxes/pages/index/index.js");
 		__wxRoute = 'packages/blind-boxes/pages/prize/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/blind-boxes/pages/prize/index.js';	define("packages/blind-boxes/pages/prize/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[6705],{60257:(e,t,a)=>{var n=a(19193),i=n(a(98896)),r=n(a(70050)),s=n(a(40516));a(49964);var o=getApp(),c=a(89051).findMyPrize,u=o.globalData,g=u.topH,p=u.winH,f=u.barH;Page({data:{topH:g,barH:f,winH:p,myPrizeList:[],showContactPopup:!1},onLoad:function(e){var t=this;return(0,s.default)(i.default.mark((function a(){var n;return i.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=e.campaign_id,t.campaign_id=n,t.isLoading=!1,t.page=0,t.hasMore=!0,wx.hideShareMenu(),a.next=8,t.getMyPrizeList();case 8:case"end":return a.stop()}}),a)})))()},onShow:function(){var e=this;return(0,s.default)(i.default.mark((function t(){return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if("number"!=typeof e.currentPageCache){t.next=3;break}return t.next=3,e.getMyPrizeList(e.currentPageCache);case 3:case"end":return t.stop()}}),t)})))()},getMyPrizeList:function(e){var t=this;return(0,s.default)(i.default.mark((function a(){var n,s,o,u,g;return i.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return t.isLoading=!0,n="number"==typeof e,a.next=4,c({campaign_id:t.campaign_id,page:n?e:t.page});case 4:if(s=a.sent,t.isLoading=!1,console.log("myPrizeListRes",s),!((o=s.gift_list||[]).length<=0)||n){a.next=11;break}return t.hasMore=!1,a.abrupt("return");case 11:n||t.page++,o.forEach((function(e){var t;t="1"==e.gift_type?"0"==e.address_id?"填写收货地址":"0"==e.status?"未发货":"已发货":"8"==e.gift_type&&"1"==e.status?"已核销":"详情",e.btnText=t})),u=t.data.myPrizeList,n&&u.splice.apply(u,[15*e>0?15*e-1:0,o.length].concat((0,r.default)(o))),g=n?(0,r.default)(u):(0,r.default)(u.concat(o)),t.setData({myPrizeList:(0,r.default)(g)},(function(){n&&(t.currentPageCache=null)}));case 17:case"end":return a.stop()}}),a)})))()},gotoBlindBoxHomePage:function(){wx.navigateTo({url:"/packages/blind-boxes/pages/index/index?campaign_id=".concat(this.campaign_id)})},handleScrollToBottom:function(e){!this.isLoading&&this.hasMore&&this.getMyPrizeList()},handlePrizeActionBtnClick:function(e){var t=e.currentTarget.dataset,a=t.gift_type,n=t.member_gift_id,i=t.status,r=t.idx;switch(console.log("gift_type",a,r),a){case"1":"0"==i&&(this.currentPageCache=Math.floor(r/15),wx.navigateTo({url:"/packages/blind-boxes/pages/receiving/index?member_gift_id=".concat(n)}));break;case"2":wx.navigateToMiniProgram({appId:"wx723bb5bb25362f6c",path:"packages/membercenter/integralmall/myintegral/myintegral",envVersion:"trial"});break;case"4":case"8":break;default:wx.navigateToMiniProgram({appId:"wx723bb5bb25362f6c",path:"pages/sub/user/mytickets/mytickets",envVersion:"trial"})}},gotoFilaHomePage:function(){wx.switchTab({url:"/pages/index/index"})},handleBack:function(){wx.navigateBack()},showContactCustomer:function(){this.setData({showContactPopup:!0})},closeContactPopup:function(){this.setData({showContactPopup:!1})}})},49964:(e,t,a)=>{a.r(t)}},e=>{e.O(0,[1216,5894],(()=>(60257,e(e.s=60257)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/blind-boxes/pages/prize/index.js");
 		__wxRoute = 'packages/blind-boxes/pages/receiving/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/blind-boxes/pages/receiving/index.js';	define("packages/blind-boxes/pages/receiving/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[8068],{88140:(e,t,a)=>{var n=a(19193),i=n(a(98896)),r=n(a(80843)),o=n(a(40516));a(48874);var s=getApp(),d=a(89051),l=d.getDeiveryInfo,c=d.deliveryInfoBook,f=s.globalData.topH;Page({data:{topH:f,region:["","",""],shipped:!1,name:"",mobile:"",address:""},onLoad:function(e){var t=this;return(0,o.default)(i.default.mark((function a(){var n;return i.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return n=e.member_gift_id,t.member_gift_id=n,a.next=4,t.getPrizeInfo();case 4:case"end":return a.stop()}}),a)})))()},getPrizeInfo:function(){var e=this;return(0,o.default)(i.default.mark((function t(){var a,n;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,l(e.member_gift_id);case 2:0!=(a=t.sent).address_info.length&&(n=a.address_info,e.setData({shipped:!0,name:n.name,mobile:n.mobile,region:[n.province,n.city,n.district],address:n.address,member_addres_id:n.member_addres_id}));case 4:case"end":return t.stop()}}),t)})))()},handlerGobackClick:function(){wx.navigateBack({delta:1})},bindRegionChange:function(e){console.log("picker发送选择改变，携带值为",e.detail.value),this.setData({region:e.detail.value})},handleValueChange:function(e){var t=e.target.dataset.type,a=e.detail.value;console.log(t,a),this.setData((0,r.default)({},t,a))},handleConfirmClick:function(){var e=this,t=this.data,a=t.region,n=t.name,i=t.mobile,r=t.address,o=t.member_addres_id;if(n)if(i)if(r)if(a[0]&&a[1]&&a[2]){var s=Object.assign({member_gift_id:this.member_gift_id,name:n,mobile:i,province:a[0],city:a[1],district:a[2],address:r},o?{member_addres_id:o}:{});c(s).then((function(t){wx.showToast({title:t.message||"提交成功",icon:"none",duration:1500}),e.getPrizeInfo()}))}else wx.showToast({title:"请选择地区",icon:"none"});else wx.showToast({title:"请填写详细地址",icon:"none"});else wx.showToast({title:"请填写手机号",icon:"none"});else wx.showToast({title:"请填写姓名",icon:"none"})}})},48874:(e,t,a)=>{a.r(t)}},e=>{e.O(0,[1216,5894],(()=>(88140,e(e.s=88140)))),e.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("packages/blind-boxes/pages/receiving/index.js");
 		__wxRoute = 'packages/blind-boxes/pages/qrcode/qrcode';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/blind-boxes/pages/qrcode/qrcode.js';	define("packages/blind-boxes/pages/qrcode/qrcode.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;require("../../subpackage_common.js"),(self.webpackChunk=self.webpackChunk||[]).push([[7484],{69586:(e,r,t)=>{var a=t(19193),n=a(t(98896)),u=a(t(40516));t(8e3);var o=t(89051).createStoreCode,c=t(39046),s=getApp().globalData.barH;Page({data:{barH:s},onLoad:function(){var e=this;return(0,u.default)(n.default.mark((function r(){return n.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return e.alias="blindBox202207",e.expiredTimer=null,r.next=4,e.getQRCode();case 4:case"end":return r.stop()}}),r)})))()},onPullDownRefresh:function(){var e=this;return(0,u.default)(n.default.mark((function r(){return n.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,e.getQRCode(!0);case 2:case"end":return r.stop()}}),r)})))()},getQRCode:function(){var e=arguments,r=this;return(0,u.default)(n.default.mark((function t(){var a,s;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.length>0&&void 0!==e[0]&&e[0],t.next=3,o(r.alias);case 3:s=t.sent,console.log("getQRCode",s),s&&s.qr_code&&(c.qrcode("qrcode",s.qr_code,600,600),a&&wx.stopPullDownRefresh(),r.expiredTimer&&clearTimeout(r.expiredTimer),r.expiredTimer=setTimeout((0,u.default)(n.default.mark((function e(){return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getQRCode();case 2:case"end":return e.stop()}}),e)}))),1e3*Number(s.expired_time)-2e3));case 6:case"end":return t.stop()}}),t)})))()},handleBack:function(){wx.navigateBack()}})},8e3:(e,r,t)=>{t.r(r)}},e=>{e.O(0,[1216,5894],(()=>(69586,e(e.s=69586)))),e.O()}]);
//# sourceMappingURL=qrcode.js.map 
 			}); 	require("packages/blind-boxes/pages/qrcode/qrcode.js");
 	