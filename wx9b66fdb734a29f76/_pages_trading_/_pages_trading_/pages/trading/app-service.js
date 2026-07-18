/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx12=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx12:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx12 || [];
function gz$gwx12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_1)return __WXML_GLOBAL__.ops_cached.$gwx12_1
__WXML_GLOBAL__.ops_cached.$gwx12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_1);return __WXML_GLOBAL__.ops_cached.$gwx12_1
}
function gz$gwx12_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_2)return __WXML_GLOBAL__.ops_cached.$gwx12_2
__WXML_GLOBAL__.ops_cached.$gwx12_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_2);return __WXML_GLOBAL__.ops_cached.$gwx12_2
}
function gz$gwx12_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_3)return __WXML_GLOBAL__.ops_cached.$gwx12_3
__WXML_GLOBAL__.ops_cached.$gwx12_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_3);return __WXML_GLOBAL__.ops_cached.$gwx12_3
}
function gz$gwx12_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_4)return __WXML_GLOBAL__.ops_cached.$gwx12_4
__WXML_GLOBAL__.ops_cached.$gwx12_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_4);return __WXML_GLOBAL__.ops_cached.$gwx12_4
}
function gz$gwx12_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_5)return __WXML_GLOBAL__.ops_cached.$gwx12_5
__WXML_GLOBAL__.ops_cached.$gwx12_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_5);return __WXML_GLOBAL__.ops_cached.$gwx12_5
}
__WXML_GLOBAL__.ops_set.$gwx12=z;
__WXML_GLOBAL__.ops_init.$gwx12=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/trading/add-on-item/index.wxml','../../../base.wxml','./pages/trading/content-detail/index.wxml','./pages/trading/product-confirm-page/index.wxml','./pages/trading/product-list/index.wxml','./pages/trading/product-select-ticket-file/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_1()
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
var z=gz$gwx12_2()
var oH=e_[x[2]].i
_ai(oH,x[1],e_,x[2],1,1)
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
e_[x[2]]={f:m1,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[3]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx12_3()
var eN=e_[x[3]].i
_ai(eN,x[1],e_,x[3],1,1)
var bO=_v()
_(r,bO)
var oP=_oz(z,1,e,s,gg)
var xQ=_gd(x[3],oP,e_,d_)
if(xQ){
var oR=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[3],2,14)
eN.pop()
return r
}
e_[x[3]]={f:m2,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[4]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx12_4()
var cT=e_[x[4]].i
_ai(cT,x[1],e_,x[4],1,1)
var hU=_v()
_(r,hU)
var oV=_oz(z,1,e,s,gg)
var cW=_gd(x[4],oV,e_,d_)
if(cW){
var oX=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[4],2,14)
cT.pop()
return r
}
e_[x[4]]={f:m3,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[5]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx12_5()
var aZ=e_[x[5]].i
_ai(aZ,x[1],e_,x[5],1,1)
var t1=_v()
_(r,t1)
var e2=_oz(z,1,e,s,gg)
var b3=_gd(x[5],e2,e_,d_)
if(b3){
var o4=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
t1.wxXCkey=3
b3(o4,o4,t1,gg)
gg.f=cur_globalf
}
else _w(e2,x[5],2,14)
aZ.pop()
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[x[1]],ic:[]}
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
	__wxAppCode__['pages/trading/add-on-item/index.json'] = {"navigationBarTitleText":"套组凑单","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","usingComponents":{"comp":"../../../comp"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trading/add-on-item/index.wxml'] = [$gwx12, './pages/trading/add-on-item/index.wxml'];else __wxAppCode__['pages/trading/add-on-item/index.wxml'] = $gwx12( './pages/trading/add-on-item/index.wxml' );
		__wxAppCode__['pages/trading/content-detail/index.json'] = {"disableScroll":true,"navigationStyle":"custom","transparentTitle":"always","titlePenetrate":"YES","usingComponents":{"mp-html":"../../../components/mp-html/mp-weixin/index","comp":"../../../comp"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trading/content-detail/index.wxml'] = [$gwx12, './pages/trading/content-detail/index.wxml'];else __wxAppCode__['pages/trading/content-detail/index.wxml'] = $gwx12( './pages/trading/content-detail/index.wxml' );
		__wxAppCode__['pages/trading/product-confirm-page/index.json'] = {"navigationBarTitleText":"订单确认","navigationBarBackgroundColor":"#fff","navigationBarTextStyle":"black","usingComponents":{"comp":"../../../comp"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trading/product-confirm-page/index.wxml'] = [$gwx12, './pages/trading/product-confirm-page/index.wxml'];else __wxAppCode__['pages/trading/product-confirm-page/index.wxml'] = $gwx12( './pages/trading/product-confirm-page/index.wxml' );
		__wxAppCode__['pages/trading/product-list/index.json'] = {"navigationBarTitleText":" ","navigationBarBackgroundColor":"#fff","navigationStyle":"custom","onReachBottomDistance":50,"transparentTitle":"always","titlePenetrate":"YES","usingComponents":{"comp":"../../../comp"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trading/product-list/index.wxml'] = [$gwx12, './pages/trading/product-list/index.wxml'];else __wxAppCode__['pages/trading/product-list/index.wxml'] = $gwx12( './pages/trading/product-list/index.wxml' );
		__wxAppCode__['pages/trading/product-select-ticket-file/index.json'] = {"disableScroll":true,"navigationStyle":"custom","transparentTitle":"always","titlePenetrate":"YES","usingComponents":{"comp":"../../../comp"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trading/product-select-ticket-file/index.wxml'] = [$gwx12, './pages/trading/product-select-ticket-file/index.wxml'];else __wxAppCode__['pages/trading/product-select-ticket-file/index.wxml'] = $gwx12( './pages/trading/product-select-ticket-file/index.wxml' );
	
	define("pages/trading/sub-common/225.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[148],{64:function(e,t,s){"use strict";s.d(t,"a",(function(){return h}));var c=s(7),i=s(8),n=s(10),a=s(11),l=s(3),r=s(1),o=s(15),d=s.n(o),x=s(25),u=(s(693),s(4)),p=s(2),m=s.n(p),j=s(0),h=function(e){Object(n["a"])(s,e);var t=Object(a["a"])(s);function s(e){var i;return Object(c["a"])(this,s),i=t.call(this,e),i.state={},i}return Object(i["a"])(s,[{key:"toUse",value:function(){m.a.switchTab({url:"/pages/index/index"})}},{key:"render",value:function(){var e=this,t=this.props.dis,s=0,c=1===t.codeStatus,i=(new Date).getTime()>t.disEndTime;return c?s=1:i&&(s=2),Object(j["jsxs"])(r["r"],{className:"w_100 select-discount-coupon-item flex m_b16",onClick:function(){return e.props.onClick&&e.props.onClick()},children:["-1"!==t.discountId?Object(j["jsxs"])(r["r"],{className:"select-discount-coupon-item-left flex direction-column align-center",children:[Object(j["jsx"])(r["r"],{className:"f_s18 text-red text-ellipsis w_100 text-center",children:1201===t.discountRuleType?"\uffe5 ".concat(t.ruleTypeValue):"".concat(t.ruleTypeValue,"\u6298")}),Object(j["jsx"])(r["r"],{className:"f_s14 text-grey text-ellipsis w_100 text-center",children:t.codeUseScope})]}):Object(j["jsx"])(r["r"],{className:"select-discount-coupon-item-left flex direction-column align-center",children:Object(j["jsx"])(r["r"],{className:"f_s14 text-black w_100 weight-500 text-center",children:"\u4e0d\u4f7f\u7528"})}),Object(j["jsxs"])(r["r"],{className:"select-discount-coupon-item-right flex align-center flex-1",children:[Object(j["jsxs"])(r["r"],{className:"f_s18 text-red p_l16 flex-1 w_0",children:[Object(j["jsxs"])(r["r"],{className:"p_b8 flex align-end",children:[Object(j["jsx"])(r["p"],{className:"flex-1 text-ellipsis f_s16 text-black weight-500",children:t.discountCodeName}),this.props.hasBtn&&Object(j["jsx"])(u["d"],{className:"to-use-btn",onClick:this.toUse.bind(this),children:"\u53bb\u4f7f\u7528"})]}),!(!t.disStartTime||!t.disEndTime)&&Object(j["jsxs"])(r["r"],{className:"f_s14 text-grey text-ellipsis weight-500",children:[d()(t.disStartTime).format("YYYY.MM.DD")," - ",d()(t.disEndTime).format("YYYY.MM.DD")]})]}),this.props.hasChecked&&Object(j["jsx"])(x["a"],{checked:this.props.checked})]}),1===s&&Object(j["jsx"])(r["r"],{className:"dis-status-stamp stamp-1"}),2===s&&Object(j["jsx"])(r["r"],{className:"dis-status-stamp stamp-2"})]})}}]),s}(l["Component"])}}]); 
 			}); 
		define("pages/trading/sub-common/226.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[149],{693:function(p,n,w){}}]); 
 			}); 
		define("pages/trading/sub-common/227.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[150],[]]); 
 			}); 
		define("pages/trading/sub-vendors.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[9],{717:function(t,n,e){},92:function(t,n,e){"use strict";e.d(n,"a",(function(){return i}));var o=e(7),a=e(8),s=e(10),c=e(11),r=e(3),u=e(1),l=(e(2),e(717),e(0)),i=function(t){Object(s["a"])(e,t);var n=Object(c["a"])(e);function e(t){var a;return Object(o["a"])(this,e),a=n.call(this,t),a.state={saleStartCountDown:0,saleStartCountDownMap:{day:0,hour:0,minute:0,second:0}},a}return Object(a["a"])(e,[{key:"componentDidMount",value:function(){var t=this,n=this.props.saleStartCountDown,e=void 0===n?0:n;this.setState({saleStartCountDown:e},(function(){t.formatCountDown()}));var o=setInterval((function(){var n=t.state.saleStartCountDown;n>0?(n-=1,t.setState({saleStartCountDown:n},(function(){t.formatCountDown()}))):(clearInterval(o),t.props.countDownDone&&t.props.countDownDone())}),1e3)}},{key:"formatCountDown",value:function(){var t={},n=this.state.saleStartCountDown;t.day=parseInt(n/86400),t.hour=parseInt(n%86400/3600),t.minute=parseInt(n%86400%3600/60),t.second=n%60,this.setState({saleStartCountDownMap:t})}},{key:"render",value:function(){return Object(l["jsx"])(u["r"],{className:"sale-time-cout-down-wrap",children:Object(l["jsxs"])(u["r"],{className:"sale-time-cout-down-content",children:[Object(l["jsxs"])(u["r"],{className:"sale-time-cout-down-content-top",children:[Object(l["jsx"])(u["p"],{style:"padding-right:4px;",children:"\u4ec5"}),Object(l["jsx"])(u["r"],{className:"count-down-num-block",children:this.state.saleStartCountDownMap.day||0}),"\u5929",Object(l["jsx"])(u["r"],{className:"count-down-num-block",children:this.state.saleStartCountDownMap.hour||0}),"\u65f6",Object(l["jsx"])(u["r"],{className:"count-down-num-block",children:this.state.saleStartCountDownMap.minute||0}),"\u5206",Object(l["jsx"])(u["r"],{className:"count-down-num-block",children:this.state.saleStartCountDownMap.second||0}),"\u79d2"]}),Object(l["jsx"])(u["r"],{className:"sale-time-cout-down-content-bottom",children:this.props.saleTime})]})})}}]),e}(r["Component"])}}]); 
 			}); 
		__wxRoute = 'pages/trading/product-list/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/trading/product-list/index.js';	define("pages/trading/product-list/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../sub-vendors"),(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[376],{716:function(t,e,a){},796:function(t,e,a){"use strict";a.r(e);var n=a(6),i=a(20),s=a(13),o=a(7),r=a(8),c=a(14),g=a(10),d=a(11),l=a(3),p=a(1),u=a(2),h=a.n(u),f=a(88),j=a(9),m=(a(5),a(24)),b=(a(716),a(4)),v=a(0),O=function(t){Object(g["a"])(a,t);var e=Object(d["a"])(a);function a(t){var n;return Object(o["a"])(this,a),n=e.call(this,t),n.state={topBannerUrl:"",pagination:{total:0,pageSize:10,currentPage:1},proList:[],searchKey:""},n.changePage=n.changePage.bind(Object(c["a"])(n)),n.renderProList=n.renderProList.bind(Object(c["a"])(n)),n.getListData=n.getListData.bind(Object(c["a"])(n)),n.initPageData=n.initPageData.bind(Object(c["a"])(n)),n}return Object(r["a"])(a,[{key:"componentDidShow",value:function(){var t=h.a.getStorageSync("isRedirectToTicket"),e=h.a.getCurrentInstance().router.params;e&&e.oldOrderGoodsIds&&e.oldProductId&&e.oldSpecId&&t?(h.a.setStorageSync("isRedirectToTicket",0),h.a.switchTab({url:"/pages/ticket-package/index"})):h.a.setStorageSync("isRedirectToTicket",0)}},{key:"componentDidMount",value:function(){this.initPageData(),this.getListBanner()}},{key:"onReachBottom",value:function(){this.state.proList.length&&this.state.pagination.total>this.state.proList.length&&this.changePage()}},{key:"getListBanner",value:function(){var t=this;j["f"].getHomeListBanner().then((function(e){e.status&&e.data?t.setState({topBannerUrl:e.data}):e.status||h.a.atMessage({message:e.msg,type:"error"})})).catch((function(){h.a.atMessage({message:"\u7f51\u7edc\u5f02\u5e38",type:"error"})}))}},{key:"initPageData",value:function(){var t=this,e=h.a.getCurrentInstance().router.params;this.setState({havePage:"true"==e.havePage,proList:[]},(function(){t.setState({pagination:{currentPage:1,pageSize:e.pageSize||10,total:0}},(function(){t.getListData()}))}))}},{key:"componentDidHide",value:function(){}},{key:"changePage",value:function(){var t=this,e=Object(s["a"])({},this.state.pagination);e.currentPage=e.currentPage+1,console.log(e,"pagpag"),this.setState({pagination:e},(function(){t.getListData()}))}},{key:"renderProList",value:function(){return Object(v["jsx"])(p["r"],{className:"product-list-wrap",children:this.state.proList&&this.state.proList.length?Object(v["jsx"])(f["a"],{list:this.state.proList}):Object(v["jsx"])(m["a"],{})})}},{key:"getListData",value:function(){var t=this,e=h.a.getCurrentInstance().router.params;h.a.showLoading({title:""});var a={columnId:e.columnId||"",searchKey:this.state.searchKey};if((this.state.havePage||this.state.pagination.currentPage>1)&&(a=Object(s["a"])(Object(s["a"])({},a),{},{pageSize:this.state.pagination.pageSize,page:this.state.pagination.currentPage})),e&&e.oldOrderGoodsIds&&e.oldProductId&&e.oldSpecId){e.oldOrderGoodsIds;var n=e.oldProductId,o=e.oldSpecId;a.oldProductId=n,a.oldSpecId=o,a.haveUpTicket=!0}h.a&&h.a.tgCode&&(a.promotionSource=h.a.tgCode),j["f"].getProList(Object(s["a"])({},a)).then((function(a){h.a.hideLoading(),a.status&&a.data.dataList&&a.data.dataList.length?(t.setState({pagination:{currentPage:a.data.page,pageSize:e.pageSize||10,total:a.data.totalRow}}),t.setState({proList:[].concat(Object(i["a"])(t.state.proList),Object(i["a"])(a.data.dataList.map((function(t,e){return Object(s["a"])({contentId:t.itemId,src:t.itemImg||"",title:t.itemName||"",con:t.showTimeStr||""},t)}))))})):a.status||h.a.atMessage({message:a.msg,type:"error"})})).catch((function(){h.a.hideLoading(),h.a.atMessage({message:"\u7f51\u7edc\u5f02\u5e38",type:"error"})}))}},{key:"render",value:function(){var t=this,e=h.a.getMenuButtonBoundingClientRect();return Object(v["jsxs"])(p["r"],{className:"prod-list-wrap flex direction-column",children:[Object(v["jsx"])(b["q"],{}),Object(v["jsxs"])(p["r"],{style:"height:".concat(e.height+e.top+5,"px;\n            padding-right:").concat(e.width+20,"px;\n            padding-left:").concat(0,"px;\n            "),className:"product-header",children:[Object(v["jsx"])(p["r"],{className:"at-icon at-icon-chevron-left weight-500",style:"color:#162038;",onClick:function(){h.a.navigateBack()}}),Object(v["jsxs"])(p["r"],{className:"search-wrap",children:[Object(v["jsx"])(p["r"],{onClick:function(){t.refs.input&&t.refs.input.focus()},className:"at-icon at-icon-search"}),Object(v["jsx"])(p["d"],{ref:"input",count:!1,value:this.state.searchKey,onInput:function(e){t.setState({searchKey:e.detail.value})},onConfirm:function(){t.initPageData()},placeholder:"\u641c\u7d22\u8d5b\u4e8b",placeholderStyle:"color:rgba(109,110,158,0.4);",className:"search-product-input"})]})]}),this.state.topBannerUrl?Object(v["jsx"])(p["r"],{style:"margin-top:".concat(e.height+e.top+13,"px"),className:"top-banner-img",children:Object(v["jsx"])(p["c"],{mode:"widthFix",style:"width:100%;",src:this.state.topBannerUrl})}):null,Object(v["jsx"])(p["r"],{className:"prod-list-content",style:this.state.topBannerUrl?"padding-top:0px":"padding-top:".concat(e.height+e.top+13,"px"),children:this.renderProList()})]})}}]),a}(l["Component"]),P={navigationBarTitleText:" ",navigationBarBackgroundColor:"#fff",navigationStyle:"custom",onReachBottomDistance:50,transparentTitle:"always",titlePenetrate:"YES"};Page(Object(n["createPageConfig"])(O,"pages/trading/product-list/index",{root:{cn:[]}},P||{})),e["default"]=O}},[[796,0,2,1,3]]]); 
 			}); 	require("pages/trading/product-list/index.js");
 		__wxRoute = 'pages/trading/product-select-ticket-file/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/trading/product-select-ticket-file/index.js';	define("pages/trading/product-select-ticket-file/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../sub-vendors"),(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[378],{718:function(e,t,s){},797:function(e,t,s){"use strict";s.r(t);var a=s(6),c=s(18),i=s(20),n=s(13),o=s(7),l=s(8),r=s(14),d=s(10),h=s(11),u=s(3),m=s(1),p=s(4),f=s(2),b=s.n(f),j=s(92),I=s(9),g=s(5),S=s(63),k=s.n(S),x=s(60),O=(s(718),s(0)),v=s(35),N=v.common;g["a"].locale("zh-cn",{weekdays:"\u5468\u65e5_\u5468\u4e00_\u5468\u4e8c_\u5468\u4e09_\u5468\u56db_\u5468\u4e94_\u5468\u516d".split("_"),weekdaysMin:"\u65e5_\u4e00_\u4e8c_\u4e09_\u56db_\u4e94_\u516d".split("_")});var y=function(e){Object(d["a"])(s,e);var t=Object(h["a"])(s);function s(e){var a;return Object(o["a"])(this,s),a=t.call(this,e),a.state={callMobileAction:!1,exchangeCodeId:"",defaultCheckedProdId:"",openServiceDetailData:!1,checkedSeatsPriceItem:{},showRealNameModal:!1,insertEventList:[],checkGoodInfoVisble:!1,checkGoodInfo:"",upTicket:{haveUpTicket:!1},visibleLiteDateList:[],weekStr:["\u5468\u65e5","\u5468\u4e00","\u5468\u4e8c","\u5468\u4e09","\u5468\u56db","\u5468\u4e94","\u5468\u516d"],showRuleInfoActionSheet:!1,isOpened2:!1,visibleDateList:[],theDate:"2022/01/07",toastText:"",toastOpen:!1,daySubItemMap:{},daySubItemArr:[],proDetail:{},checkedItemId:"",checkedItem:null,priceList:[],priceMap:{},opMx:!1,isHasFlat:!0,shiftRuleInfo:{},showLimitCountError:!1,limitCount:0,extMap:{haveElectronicVoucher:{infoTitle:{1:"\u4f7f\u7528\u7535\u5b50\u51ed\u8bc1",0:"\u4e0d\u4f7f\u7528\u7535\u5b50\u51ed\u8bc1"},text:"\u7535\u5b50\u51ed\u8bc1",info:"\u4f7f\u7528\u7535\u5b50\u51ed\u8bc1\u5165\u573a"},havePaperVoucher:{infoTitle:{1:"\u4f7f\u7528\u7eb8\u8d28\u51ed\u8bc1",0:"\u4e0d\u4f7f\u7528\u7eb8\u8d28\u51ed\u8bc1"},text:"\u7eb8\u8d28\u51ed\u8bc1",info:"\u4f7f\u7528\u7eb8\u8d28\u51ed\u8bc1\u5165\u573a"},haveRealName:{infoTitle:{1:"\u5b9e\u540d\u5236\u8d2d\u4e70",0:"\u4e0d\u5b9e\u540d\u8d2d\u4e70"},text:"\u5b9e\u540d\u5236\u8d2d\u4e70",info:"\u4e0b\u5355\u65f6\u6bcf\u4ef6\u5546\u54c1\u5747\u9700\u8981\u8f93\u5165\u6709\u6548\u8eab\u4efd\u8bc1\u4ef6\u4fe1\u606f"},haveRealNameAdmission:{infoTitle:{1:"\u5b9e\u540d\u5236\u5165\u573a",0:"\u4e0d\u5b9e\u540d\u5165\u573a"},text:"\u5b9e\u540d\u5236\u5165\u573a",info:"\u9700\u8981\u6301\u672c\u4eba\u6709\u6548\u8eab\u4efd\u8bc1\u4ef6\u5165\u573a"}}},a.onDayClick=a.onDayClick.bind(Object(r["a"])(a)),a.checkedItem=a.checkedItem.bind(Object(r["a"])(a)),a.addOrRedNum=a.addOrRedNum.bind(Object(r["a"])(a)),a.goCheckFlat=a.goCheckFlat.bind(Object(r["a"])(a)),a.closeSheet=a.closeSheet.bind(Object(r["a"])(a)),a.toggleToast=a.toggleToast.bind(Object(r["a"])(a)),a.goMap=a.goMap.bind(Object(r["a"])(a)),a.closeDrop=a.closeDrop.bind(Object(r["a"])(a)),a.confirmOrder=a.confirmOrder.bind(Object(r["a"])(a)),a.checkedTheLiteDate=a.checkedTheLiteDate.bind(Object(r["a"])(a)),a.checkLimit=a.checkLimit.bind(Object(r["a"])(a)),a.insertEvent=a.insertEvent.bind(Object(r["a"])(a)),a.countDownDone=a.countDownDone.bind(Object(r["a"])(a)),a.disabledAddNum=a.disabledAddNum.bind(Object(r["a"])(a)),a}return Object(l["a"])(s,[{key:"sumPrice",get:function(){var e=new k.a(0);return Object.values(this.state.priceMap).forEach((function(t,s){void 0!==t.num&&void 0!==t.specPrice&&(e=new k.a(e).add(new k.a(t.num).mul(new k.a(t.specPrice))))})),e.toNumber()}},{key:"sumNum",get:function(){var e=0;return Object.values(this.state.priceMap).forEach((function(t,s){void 0!==t.num&&void 0!==t.specPrice&&(e+=t.num)})),e}},{key:"componentWillUnmount",value:function(){var e=b.a.getCurrentInstance(),t={};t=e.router&&e.router.params?e.router.params:{},t.oldOrderGoodsIds&&t.oldProductId&&t.oldSpecId?b.a.setStorageSync("isRedirectToTicket",1):b.a.setStorageSync("isRedirectToTicket",0)}},{key:"componentDidShow",value:function(){var e=b.a.getCurrentInstance().router.params;N.disabledBuyProductIds&&N.disabledBuyProductIds.length&&-1!=N.disabledBuyProductIds.indexOf(e.id)&&this.setState({isDisabledBuyProduct:!0}),this.state.proDetail&&0!=Object.keys(this.state.proDetail).length||this.getDetail(),this.state.checkedItem&&this.state.checkedItem.saleStartCountDown&&this.state.checkedItem.saleStartCountDown>0&&this.checkedItem(this.state.checkedItem,!0)}},{key:"componentWillMount",value:function(){}},{key:"componentDidHide",value:function(){}},{key:"getDetail",value:function(){var e=this;b.a.showLoading({title:""});var t=b.a.getCurrentInstance().router.params,s={haveUpTicket:!1};if(t.oldOrderGoodsIds&&t.oldProductId&&t.oldSpecId){t.oldOrderGoodsIds;var a=t.oldProductId,c=t.oldSpecId;s={haveUpTicket:!0,oldProductId:a,oldSpecId:c},this.setState({upTicket:s})}t.productId&&this.setState({defaultCheckedProdId:t.productId});var o={itemId:t.id};s.haveUpTicket&&(o=Object(n["a"])(Object(n["a"])({},o),s)),t.exchangeCodeId&&(this.setState({exchangeCodeId:t.exchangeCodeId}),o.exchangeCodeId=t.exchangeCodeId),b.a&&b.a.tgCode&&(o.promotionSource=b.a.tgCode),I["f"].interestEventList({parentProductId:t.id}).then((function(t){t.status&&e.setState({insertEventList:t.data})})),I["f"].getProDetail(o).then((function(s){if(b.a.hideLoading(),s.status){e.setState({proDetail:s.data});var a={},c=[];s.data.daySubItemMap&&(Object.entries(s.data.daySubItemMap).forEach((function(s,n){if(a[s[0].replace(/\-/g,"/")]=s[1],0==n&&!t.exchangeCodeId)for(var o=0;o<s[1].length;o++){var l=s[1][o];e.judgeProductHaveSelect(l)&&e.checkedItem(s[1][o]);break}c.push.apply(c,Object(i["a"])(s[1]))})),e.setState({daySubItemMap:a,daySubItemArr:c,isHasFlat:0==s.data.productSaleType,visibleDateList:Object.keys(a).map((function(e){return{value:e}}))},(function(){var t=[];t=s.data.haveShowEventDay&&s.data.haveShowCalendar?e.state.visibleDateList.slice(0,s.data.showShowEventDayCount||5):e.state.visibleDateList,e.state.visibleDateList.length>0&&e.setState({theDate:e.state.visibleDateList[0].value,visibleLiteDateList:t}),e.state.defaultCheckedProdId&&setTimeout((function(){e.checkedDefaultProd(s.data.haveShowEventDay,s.data.haveShowCalendar)}))})))}else e.toggleToast(s.msg)})).catch((function(t){console.log(t),b.a.hideLoading(),e.toggleToast("\u7f51\u7edc\u9519\u8bef")}))}},{key:"judgeProductHaveSelect",value:function(e){return 0!=e.subSaleStatus&&1!=e.subSaleStatus&&2!=e.subSaleStatus&&5!=e.subSaleStatus}},{key:"checkedDefaultProd",value:function(e,t){var s=this,a=this.state,c=a.defaultCheckedProdId,i=a.proDetail;e?i&&i.daySubItemMap&&Object.entries(i.daySubItemMap).forEach((function(e,t){for(var a=function(t){var a=e[1][t];s.judgeProductHaveSelect(a)&&a.itemId==c&&(s.onDayClick({value:e[0]}),setTimeout((function(){s.checkedItem(e[1][t])})))},i=0;i<e[1].length;i++)a(i)})):this.state.daySubItemArr.forEach((function(e){s.judgeProductHaveSelect(e)&&e.itemId==c&&s.checkedItem(e)}))}},{key:"insertEvent",value:function(e){var t=this,s=b.a.getCurrentInstance().router.params;b.a.showLoading({title:""}),I["f"].interestAdd({parentProductId:s.id,productId:this.state.checkedItem.itemId}).then((function(s){if(b.a.hideLoading(),s.status){var a=[];a=e?[].concat(Object(i["a"])(t.state.insertEventList),[t.state.checkedItem.itemId]):t.state.insertEventList.filter((function(e){return e!=t.state.checkedItem.itemId})),t.setState({insertEventList:a}),t.setState({toastOpen:!0,toastText:e?"\u9884\u7ea6\u63d0\u9192\u6210\u529f":"\u5df2\u53d6\u6d88\u9884\u7ea6\u63d0\u9192"})}else t.setState({toastOpen:!0,toastText:s.msg})})).catch((function(){b.a.hideLoading(),t.toggleToast("\u7f51\u7edc\u9519\u8bef")}))}},{key:"goMap",value:function(){var e=this.state.shiftRuleInfo.storageInfo,t=e.latitude,s=e.longitude;t&&s&&!isNaN(s)&&!isNaN(t)&&b.a.openLocation({latitude:Number(t),longitude:Number(s),scale:16,name:this.state.shiftRuleInfo.storageInfo?this.state.shiftRuleInfo.storageInfo.storageName:"",address:this.state.shiftRuleInfo.storageInfo.storageAddress||""})}},{key:"checkLimit",value:function(e,t){var s=this,a=[];if("buy"==t?a=e:e.forEach((function(e){a.push({goodCount:e[1].num})})),this.state.checkedItem&&this.state.checkedItem.productExtInfo&&this.state.checkedItem.productExtInfo.haveLimit){var c=0;if(c=a.reduce((function(e,t){return e+t.goodCount}),c),c>this.state.checkedItem.productExtInfo.limitCount)return this.setState({showLimitCountError:!0,limitCount:this.state.checkedItem.productExtInfo.limitCount}),setTimeout((function(){s.setState({showLimitCountError:!1})}),2e3),!1}return!0}},{key:"confirmOrder",value:function(){var e=this,t=b.a.getCurrentInstance().router.params,s=Object.values(this.state.priceMap).filter((function(e){return e.num>0})).map((function(e){return{specId:e.specId,productId:e.productId,goodCount:e.num,goodsId:[]}}));if(0==s.length)this.toggleToast("\u8bf7\u9009\u62e9\u8981\u8d2d\u4e70\u7684\u5546\u54c1");else{if(!this.checkLimit(s,"buy"))return;this.checkGoods(s).then((function(){b.a.setStorage({key:"shoppingCart",data:s});var a=t.exchangeCodeId,c="/pages/trading/product-confirm-page/index";if(t.oldOrderGoodsIds&&t.oldProductId&&t.oldSpecId){var i=t.oldOrderGoodsIds,n=t.oldProductId,o=t.oldSpecId;1==e.state.proDetail.productSaleType?c+="?performId=".concat(e.state.checkedItemId,"&oldOrderGoodsIds=").concat(i,"&oldProductId=").concat(n,"&oldSpecId=").concat(o,"&productSource=").concat(e.state.proDetail.productSource):c+="?performId=".concat(e.state.checkedItemId,"&oldOrderGoodsIds=").concat(i,"&oldProductId=").concat(n,"&oldSpecId=").concat(o,"&productSource=").concat(e.state.proDetail.productSource,"&chooseSeatType=").concat(e.state.checkedItem.chooseSeatType)}else 1==e.state.proDetail.productSaleType?c+="?productSource=".concat(e.state.proDetail.productSource):c+="?productSource=".concat(e.state.proDetail.productSource,"&chooseSeatType=").concat(e.state.checkedItem.chooseSeatType);a&&(c+="&exchangeCodeId=".concat(a)),b.a.navigateTo({url:c})}))}}},{key:"openServiceDetail",value:function(e){this.setState({openServiceDetailData:e})}},{key:"toggleToast",value:function(e){var t=this;this.setState({toastOpen:!0,toastText:e}),setTimeout((function(){t.setState({toastOpen:!1})}),1500)}},{key:"getPriceList",value:function(e,t){this.setState({priceList:e});var s={};e.forEach((function(e){s[e.specId]=Object(n["a"])(Object(n["a"])({},e),{},{num:0,productId:t})})),this.setState({priceMap:s})}},{key:"checkedItem",value:function(e){var t=this,s=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(!this.state.checkedItem||this.state.checkedItem.itemId!=e.itemId||s)if(0!=e.subSaleStatus&&1!=e.subSaleStatus&&2!=e.subSaleStatus&&5!=e.subSaleStatus){this.setState({checkedSeatsPriceItem:{}}),b.a.showLoading({title:""});var a=b.a.getCurrentInstance().router.params,c={haveUpTicket:!1};if(a.oldOrderGoodsIds&&a.oldProductId&&a.oldSpecId){a.oldOrderGoodsIds;var i=a.oldProductId,o=a.oldSpecId;c={haveUpTicket:!0,oldProductId:i,oldSpecId:o}}var l={itemId:e.itemId};b.a&&b.a.tgCode&&(l.promotionSource=b.a.tgCode),a.exchangeCodeId&&(l.exchangeCodeId=a.exchangeCodeId),c.haveUpTicket&&(l=Object(n["a"])(Object(n["a"])({},l),c)),this.setState({checkedItemId:"",checkedItem:{}},(function(){I["f"].getProEventDetail(l).then((function(s){if(b.a.hideLoading(),s.status){if(s.data.productExtInfo&&1==s.data.productExtInfo.haveRealName){var a=b.a.getStorageSync("realNameEventIds")||"";if(a){var c=a.split(","),i=c.find((function(t){return t==e.itemId}));i||(b.a.setStorageSync("realNameEventIds",a+","+e.itemId),t.setState({showRealNameModal:!0}))}else b.a.setStorageSync("realNameEventIds",e.itemId),t.setState({showRealNameModal:!0})}t.setState({shiftRuleInfo:s.data},(function(){t.setState({checkedItemId:e.itemId,checkedItem:s.data});var a=!0;(t.state.proDetail&&1===t.state.proDetail.productSaleType||3==s.data.chooseSeatType)&&(a=!1),t.setState({isHasFlat:a}),a&&1==t.state.checkedItem.chooseSeatType&&1==t.state.checkedItem.productSource&&"1000"==t.state.checkedItem.thirdFlag||t.getPriceList(s.data.simpleProductSpecs||[],e.itemId)}))}else t.toggleToast(s.msg)})).catch((function(){b.a.hideLoading(),t.toggleToast("\u7f51\u7edc\u9519\u8bef")}))}))}else this.setState({checkedItemId:"",checkedItem:{}})}},{key:"checkedSeatsPrice",value:function(e,t){this.setState({checkedSeatsPriceItem:e})}},{key:"onDayClick",value:function(e,t){var s=e.value?e.value.replace(/\-/g,"/"):"";this.setState({theDate:s,isOpened2:!1});for(var a=!1,c=this.state.daySubItemMap&&this.state.daySubItemMap[s]&&this.state.daySubItemMap[s].length?this.state.daySubItemMap[s]:[],n=0;n<c.length;n++){var o=c[n];if(this.judgeProductHaveSelect(o)){a=!0,this.checkedItem(o);break}}if(a||this.setState({checkedItemId:"",checkedItem:null,priceList:[],priceMap:{},shiftRuleInfo:{}}),!t){var l=e.value&&e.value.replaceAll("-","/")||"",r=this.state.visibleLiteDateList.map((function(e){return e.value}));if(-1==r.indexOf(l)){var d=Object(i["a"])(this.state.visibleLiteDateList);d[0]={value:l},this.setState({visibleLiteDateList:d})}}}},{key:"checkedTheLiteDate",value:function(e){this.onDayClick(e,!0)}},{key:"disabledAddNum",value:function(){if(this.state.upTicket.haveUpTicket){var e=b.a.getCurrentInstance().router.params,t=e.oldOrderGoodsIds,s=t.split(",");if(this.sumNum>=s.length)return!0}return!1}},{key:"addOrRedNum",value:function(e,t){var s=this.state.priceMap[e].num,a=this.state.priceMap;0==s&&0===t||(0===t?--s:++s,a[e].num=s,this.setState({priceMap:a}))}},{key:"goCheckFlat",value:function(){var e=this,t=b.a.getStorageSync("TOKEN");if(t){var s=b.a.getCurrentInstance().router.params;if(this.state.checkedItemId){if(1==this.state.checkedItem.chooseSeatType&&1==this.state.checkedItem.productSource&&"1000"==this.state.checkedItem.thirdFlag)return b.a.showLoading({title:""}),void I["f"].thirdSeatUrl({productId:this.state.checkedItemId}).then((function(t){b.a.hideLoading(),t.status&&t.data?b.a.navigateTo({url:"/pages/other-pages/webview-page/index?src="+encodeURIComponent(t.data)}):t.status||e.toggleToast(t.msg)})).catch((function(){b.a.hideLoading(),e.toggleToast("\u7f51\u7edc\u9519\u8bef")}));var a="&performId="+this.state.checkedItemId+"&productSource=".concat(this.state.proDetail.productSource,"&chooseSeatType=").concat(this.state.checkedItem.chooseSeatType);if(s.oldOrderGoodsIds&&s.oldProductId&&s.oldSpecId){var c=s.oldOrderGoodsIds,i=s.oldProductId,n=s.oldSpecId;a+="&oldOrderGoodsIds=".concat(c,"&oldProductId=").concat(i,"&oldSpecId=").concat(n)}this.state.checkedSeatsPriceItem&&this.state.checkedSeatsPriceItem.specId&&(a+="&priceId=".concat(this.state.checkedSeatsPriceItem.specId)),b.a.showLoading({title:""}),I["f"].seatUrl({productId:this.state.checkedItemId}).then((function(t){b.a.hideLoading(),t.status?b.a.navigateTo({url:"/pages/other-pages/picket-seats/picket-seats?src="+encodeURIComponent(t.data)+a}):e.toggleToast(t.msg)})).catch((function(){b.a.hideLoading(),e.toggleToast("\u7f51\u7edc\u9519\u8bef")}))}else this.toggleToast("\u8bf7\u9009\u62e9\u8981\u8d2d\u4e70\u7684\u5546\u54c1")}else b.a.navigateTo({url:"/pages/login/index"})}},{key:"closeSheet",value:function(){this.setState({isOpened2:!1})}},{key:"renderShiftRuleInfo",value:function(){var e=[];if(this.state.shiftRuleInfo&&this.state.shiftRuleInfo.attrInfos&&this.state.shiftRuleInfo.attrInfos.length){var t="";this.state.shiftRuleInfo.attrInfos.forEach((function(s,a){if(s.attrValue)t=s.attrValue;else if(s.attrValueMap){var c=Object.values(s.attrValueMap);t=c.join()}e.push(Object(O["jsxs"])(m["r"],{className:"shift-rule-info-item",children:[Object(O["jsx"])(m["r"],{className:"shift-rule-info-item-title",children:Object(O["jsx"])(m["p"],{className:"ellipsis",children:s.attrName})}),Object(O["jsx"])(m["r"],{className:"shift-rule-info-item-content",children:Object(O["jsx"])(m["p"],{className:"ellipsis",children:t})})]}))}))}return e}},{key:"renderDiscountInfo",value:function(){var e=[];if(this.state.shiftRuleInfo.discountItemShowInfos.length){this.state.shiftRuleInfo.discountItemShowInfos.forEach((function(t,s){t.ruleShowInfoList.forEach((function(s){var a=s.ruleName;s.giftObjectInfoList.forEach((function(e){a+=e.giftInfo+";"})),e.push(Object(O["jsxs"])(m["r"],{children:[Object(O["jsxs"])(m["r"],{className:"shift-rule-info-item",children:[Object(O["jsx"])(m["r"],{className:"shift-rule-info-item-title",children:t.disTypeName}),Object(O["jsx"])(m["r"],{className:"shift-rule-info-item-content",children:t.disName})]}),a?Object(O["jsxs"])(m["r"],{className:"shift-rule-info-item",children:[Object(O["jsx"])(m["r"],{className:"shift-rule-info-item-title",style:"opacity:0;",children:t.disTypeName}),Object(O["jsx"])(m["r"],{className:"shift-rule-info-item-content",style:"color:#aaa;",children:a})]}):null]}))}))}))}return e}},{key:"addShopCar",value:function(){var e=this,t=Object.entries(this.state.priceMap).filter((function(e){return e[1].num>0})),s=this.state.priceMap,a=b.a.getCurrentInstance().router.params.id,c=void 0===a?"":a;if(s.parentProductId=c,0==t.length)this.toggleToast("\u8bf7\u9009\u62e9\u8981\u6dfb\u52a0\u7684\u5546\u54c1");else{if(!this.checkLimit(t,"shopcar"))return;b.a.showLoading({title:""});var i=[];t.forEach((function(e){i.push({specId:e[1].specId,productId:e[1].productId,goodCount:e[1].num,goodIds:[]})})),this.checkGoods(i).then((function(){I["f"].addCart(i).then((function(t){if(b.a.hideLoading(),!t.status)return e.toggleToast(t.msg);e.toggleToast("\u6dfb\u52a0\u8d2d\u7269\u8f66\u6210\u529f")})).catch((function(){b.a.hideLoading(),e.toggleToast("\u7f51\u7edc\u9519\u8bef")}))}))}}},{key:"checkGoods",value:function(e){var t=this,s=b.a.getCurrentInstance().router.params,a=e;return s.exchangeCodeId&&(a=a.map((function(e){return Object(n["a"])(Object(n["a"])({},e),{},{exchangeCodeId:s.exchangeCodeId})}))),new Promise((function(e,s){I["f"].checkGoods(a).then((function(a){a.status?e(!0):(b.a.hideLoading(),s(!1),t.showCheckGoodInfo(a.msg))})).catch((function(){b.a.hideLoading(),t.toggleToast("\u7f51\u7edc\u9519\u8bef")}))}))}},{key:"handleCallMobile",value:function(e){b.a.makePhoneCall({phoneNumber:e}),this.setState({callMobileAction:!1})}},{key:"renderInsertBtn",value:function(){var e=this,t=-1;return this.state.insertEventList&&this.state.insertEventList.length&&(t=this.state.insertEventList.findIndex((function(t){return t==e.state.checkedItemId}))),t>-1?Object(O["jsx"])(p["d"],{onClick:function(){e.insertEvent(0)},className:"checkflat-btn go-to-buy-btn weight-500",children:"\u53d6\u6d88\u9884\u7ea6"}):Object(O["jsx"])(p["d"],{onClick:function(){e.insertEvent(1)},className:"checkflat-btn go-to-buy-btn weight-500",children:"\u9884\u7ea6\u63d0\u9192"})}},{key:"showCheckGoodInfo",value:function(e){var t=this;this.setState({checkGoodInfoVisble:!0,checkGoodInfo:e},(function(){setTimeout((function(){t.setState({checkGoodInfoVisble:!1,checkGoodInfo:""})}),3e3)}))}},{key:"closeDrop",value:function(e){this.setState(Object(c["a"])({},e,!1))}},{key:"goToHome",value:function(){b.a.switchTab({url:"/pages/index/index"})}},{key:"goToShopCart",value:function(){b.a.switchTab({url:"/pages/shopping-cart/index"})}},{key:"countDownDone",value:function(){this.checkedItem(this.state.checkedItem,!0)}},{key:"render",value:function(){var e,t=this,s=this.state.proDetail,a=s.haveShowEventDay,c=void 0!==a&&a,i=s.haveShowCalendar,n=void 0!==i&&i;s.showShowEventDayCount;return Object(O["jsxs"])(m["r"],{className:"product-select-ticket-file",children:[this.state.checkGoodInfoVisble?Object(O["jsx"])(m["r"],{className:"check-goods-dialog-wrap",children:Object(O["jsx"])(m["r"],{className:"check-goods-dialog-content",children:this.state.checkGoodInfo})}):null,Object(O["jsxs"])(m["r"],{className:"product-container",children:[Object(O["jsx"])(m["r"],{style:"\n              height:".concat(0==this.state.visibleLiteDateList.length?b.a.getSystemInfoSync().statusBarHeight+75+"px":"50vh",";\n              padding-top:").concat(b.a.getSystemInfoSync().statusBarHeight-5,"px;\n              background:").concat(N.linearBg,"\n            "),className:"index-header",children:Object(O["jsxs"])(m["r"],{className:"index-header-content",children:[Object(O["jsx"])(m["p"],{className:"at-icon at-icon-chevron-left",onClick:function(){b.a.navigateBack()}}),Object(O["jsx"])(m["p"],{children:"\u8d5b\u4e8b\u8d2d\u7968"}),Object(O["jsx"])(m["p"],{className:"at-icon at-icon-chevron-left",style:"opacity:0;"})]})}),this.state.visibleLiteDateList.length>0?Object(O["jsxs"])(m["r"],{className:"product-info-container",style:"padding-top:".concat(b.a.getSystemInfoSync().statusBarHeight+44,"px"),children:[Object(O["jsxs"])(m["r"],{className:"product-info-top",children:[Object(O["jsx"])(m["r"],{className:"product-name-title",children:this.state.proDetail.itemName}),this.state.checkedItem&&this.state.checkedItem.storageInfo?Object(O["jsxs"])(m["r"],{className:"storage-name-wrap",onClick:this.goMap,children:[Object(O["jsx"])(m["p"],{className:"iconfont icon-1-1"}),this.state.checkedItem.storageInfo.storageCity?Object(O["jsx"])(m["p"],{className:"storage-name",children:this.state.checkedItem.storageInfo.storageCity}):null,this.state.checkedItem.storageInfo.storageName?Object(O["jsx"])(m["p"],{className:"storage-address",children:this.state.checkedItem.storageInfo.storageName}):null]}):null]}),Object(O["jsxs"])(m["r"],{className:"product-select-session-detail-wrap",children:[c?Object(O["jsx"])(m["r"],{className:"product-select-session-list",children:Object(O["jsxs"])(m["r"],{className:"date-detail",children:[Object(O["jsxs"])(m["r"],{className:"title-text",children:["\u65e5\u671f",Object(O["jsx"])(m["p"],{className:"title-right",children:"\u573a\u6b21\u65f6\u95f4\u5747\u4e3a\u6bd4\u8d5b\u5f53\u5730\u65f6\u95f4"})]}),Object(O["jsxs"])(m["r"],{className:"lite-date-list-wrap",children:[Object(O["jsx"])(m["r"],{className:"lite-date-list",children:this.state.visibleLiteDateList.map((function(e,s){return Object(O["jsxs"])(m["r"],{onClick:function(){t.checkedTheLiteDate(e,s)},className:t.state.theDate==e.value?"checked lite-date-list-item":"lite-date-list-item",children:[Object(O["jsx"])(m["r"],{className:"lite-date-list-item-day",children:Object(g["a"])(e.value.replace(/\//g,"-")).format("dd")}),Object(O["jsx"])(m["r"],{className:"lite-date-list-item-month-date",children:Object(g["a"])(e.value.replace(/\//g,"-")).format("MM.DD")}),t.state.proDetail.dayDisMap&&t.state.proDetail.dayDisMap[e.value.replace(/\//g,"-")]?Object(O["jsx"])(m["r"],{className:"dis-tag",children:"\u60e0"}):null]},e.value)}))}),c&&n?Object(O["jsx"])(m["r"],{className:"right-rili-btn",onClick:function(){t.setState({isOpened2:!0})},children:Object(O["jsx"])(m["p"],{className:"iconfont icon-11"})}):null]})]})}):null,Object(O["jsxs"])(m["r"],{className:"product-select-session-list",children:[Object(O["jsxs"])(m["r"],{className:"product-select-session-changci",children:[Object(O["jsx"])(m["r"],{className:"title-text",children:"\u573a\u6b21"}),this.state.shiftRuleInfo&&this.state.shiftRuleInfo.attrInfos&&this.state.shiftRuleInfo.attrInfos.length?Object(O["jsxs"])(m["r"],{className:"ydxz",onClick:function(){t.setState({showRuleInfoActionSheet:!0})},children:["\u8d2d\u7968\u987b\u77e5",Object(O["jsx"])(m["p"],{className:"iconfont icon-allow"})]}):null]}),Object(O["jsx"])(m["r"],{className:"session-list",children:Object(O["jsx"])(m["r"],{className:"ul",children:this.state.daySubItemArr?this.state.daySubItemArr.map((function(e){return t.state.proDetail.haveShowEventDay?e.saleStartDay&&e.saleStartDay.replace(/\-/g,"/")===t.state.theDate?Object(O["jsxs"])(m["r"],{onClick:function(){0!=e.subSaleStatus&&1!=e.subSaleStatus&&2!=e.subSaleStatus&&5!=e.subSaleStatus&&t.checkedItem(e)},className:["li",3==e.subSaleStatus||4==e.subSaleStatus?"":"disabled-li",t.state.checkedItemId==e.itemId?"selected-li":""].join(" "),children:[Object(O["jsx"])(m["r"],{className:"li-text",children:e.itemName}),5==e.subSaleStatus?Object(O["jsx"])(m["r"],{className:"dis-tag3",children:"\u5df2\u552e\u7f44"}):null,e.subSaleStatus&&3==e.subSaleStatus?Object(O["jsx"])(m["r"],{className:"dis-tag2",children:"\u9884\u552e"}):null,0===e.subSaleStatus?Object(O["jsx"])(m["r"],{className:"dis-tag3",children:"\u672a\u5f00\u552e"}):null,!e.subSaleStatus||1!=e.subSaleStatus&&2!=e.subSaleStatus?null:Object(O["jsx"])(m["r"],{className:"dis-tag3",children:"\u6682\u505c\u9500\u552e"}),e.haveDis&&3!=e.subSaleStatus&&t.judgeProductHaveSelect(e)?Object(O["jsx"])(m["r"],{className:"dis-tag",children:"\u60e0"}):null]},e.itemId):null:Object(O["jsxs"])(m["r"],{onClick:function(){0!=e.subSaleStatus&&1!=e.subSaleStatus&&2!=e.subSaleStatus&&5!=e.subSaleStatus&&t.checkedItem(e)},className:["li",3==e.subSaleStatus||4==e.subSaleStatus?"":"disabled-li",t.state.checkedItemId==e.itemId?"selected-li":""].join(" "),children:[Object(O["jsx"])(m["r"],{className:"li-text",children:e.itemName}),5==e.subSaleStatus?Object(O["jsx"])(m["r"],{className:"dis-tag3",children:"\u5df2\u552e\u7f44"}):null,e.subSaleStatus&&3==e.subSaleStatus?Object(O["jsx"])(m["r"],{className:"dis-tag2",children:"\u9884\u552e"}):null,0===e.subSaleStatus?Object(O["jsx"])(m["r"],{className:"dis-tag3",children:"\u672a\u5f00\u552e"}):null,!e.subSaleStatus||1!=e.subSaleStatus&&2!=e.subSaleStatus?null:Object(O["jsx"])(m["r"],{className:"dis-tag3",children:"\u6682\u505c\u9500\u552e"}),e.haveDis&&3!=e.subSaleStatus&&t.judgeProductHaveSelect(e)?Object(O["jsx"])(m["r"],{className:"dis-tag",children:"\u60e0"}):null]},e.itemId)})):null})}),this.state.shiftRuleInfo.haveDis||this.state.shiftRuleInfo.haveGift?Object(O["jsxs"])(m["r"],{class:"info-bar discount-wrap",children:[this.state.shiftRuleInfo.discounts?this.state.shiftRuleInfo.discounts.map((function(e,t){return Object(O["jsx"])(m["r"],{className:"dis-item-info-text",children:e},t+"dis")})):null,this.state.shiftRuleInfo.gifts?this.state.shiftRuleInfo.gifts.map((function(e,t){return Object(O["jsx"])(m["r"],{className:"dis-item-info-text",children:e},t+"gift")})):null]}):null,null!==(e=this.state.checkedItem)&&void 0!==e&&e.serviceMap?Object(O["jsx"])(m["r"],{className:"service-map-wrap",children:Object(O["jsx"])(x["a"],{openServiceDetail:function(e){t.openServiceDetail(e)},isRepeactReund:!0,productItem:this.state.checkedItem,itemQuote:this.state.checkedItem.itemQuote,serviceMap:this.state.checkedItem.serviceMap})}):null,this.state.priceList&&this.state.priceList.length&&this.state.checkedItem&&-1==[0,1,2,5].indexOf(this.state.checkedItem.subSaleStatus)?this.state.isHasFlat?Object(O["jsx"])(m["r"],{className:"price-list-wrap price-list-seats-wrap",children:this.state.priceList&&this.state.priceList.length?this.state.priceList.map((function(e,s){return t.state.checkedItem.saleStartCountDown>0&&3==t.state.checkedItem.subSaleStatus||!t.state.checkedItemId||t.state.priceMap[e.specId]&&(0==t.state.priceMap[e.specId].saleStatus||2==t.state.priceMap[e.specId].saleStatus)?Object(O["jsxs"])(O["Fragment"],{children:[Object(O["jsx"])(m["r"],{className:"ticket-list-item flex space-between align-center disabled-sale-Item",children:Object(O["jsxs"])(m["r"],{className:"flex-1 ticket-list-item-name-wrap",children:[Object(O["jsx"])(m["p"],{className:"ticket-list-item-name f_s16 p_r8",children:e.specName}),Object(O["jsxs"])(m["p"],{className:"ticket-list-item-price f_s16 weight-500 text-red",children:["\uffe5",e.specPrice]}),!t.state.priceMap[e.specId]||0!=t.state.priceMap[e.specId].saleStatus&&2!=t.state.priceMap[e.specId].saleStatus?null:Object(O["jsx"])(m["r"],{className:"sale-status-3-tag",children:0==t.state.priceMap[e.specId].saleStatus?"\u5f85\u552e":"\u5df2\u552e\u7f44"})]})},e.specId),e.disInfos&&e.disInfos.length?Object(O["jsx"])(m["r"],{className:"discount-wrap",children:e.disInfos.map((function(e,t){return Object(O["jsx"])(m["r"],{className:"dis-item-info-text",children:e},t)}))}):null]}):Object(O["jsxs"])(O["Fragment"],{children:[Object(O["jsx"])(m["r"],{onClick:function(){t.checkedSeatsPrice(e)},className:t.state.checkedSeatsPriceItem&&t.state.checkedSeatsPriceItem.specId==e.specId?"ticket-list-item flex space-between align-center checked-seats-price-item":"ticket-list-item flex space-between align-center",children:Object(O["jsxs"])(m["r"],{className:"flex-1 ticket-list-item-name-wrap",children:[Object(O["jsx"])(m["p"],{className:"ticket-list-item-name f_s16 p_r8",children:e.specName}),Object(O["jsxs"])(m["p"],{className:"ticket-list-item-price f_s16 weight-500 text-red",children:["\uffe5",e.specPrice]})]})},e.specId),e.disInfos&&e.disInfos.length?Object(O["jsx"])(m["r"],{className:"discount-wrap",children:e.disInfos.map((function(e,t){return Object(O["jsx"])(m["r"],{className:"dis-item-info-text",children:e},t)}))}):null]})})):null}):Object(O["jsxs"])(m["r"],{className:"price-list-wrap",children:[Object(O["jsx"])(m["r"],{className:"title-text",children:"\u7968\u4ef7"}),Object(O["jsx"])(m["r"],{className:"product-select-price-wrap",style:"padding:0px;padding-bottom:20px;",children:Object(O["jsx"])(m["r"],{className:"product-select-ticket-list",children:Object(O["jsx"])(m["r"],{className:"ticket-action",children:Object(O["jsx"])(m["r"],{className:"ticket-list w_100",children:this.state.priceList&&this.state.priceList.length?this.state.priceList.map((function(e,s){return Object(O["jsxs"])(O["Fragment"],{children:[Object(O["jsxs"])(m["r"],{className:"ticket-list-item flex space-between align-center",children:[Object(O["jsxs"])(m["r"],{className:"flex-1 ticket-list-item-name-wrap",children:[Object(O["jsx"])(m["p"],{className:"ticket-list-item-name f_s16 p_r8",children:e.specName}),Object(O["jsxs"])(m["p"],{className:"ticket-list-item-price f_s16 weight-500 text-red",children:["\uffe5",e.specPrice]})]}),t.state.checkedItem.saleStartCountDown>0&&3==t.state.checkedItem.subSaleStatus||!t.state.checkedItemId?null:!t.state.priceMap[e.specId]||0!=t.state.priceMap[e.specId].saleStatus&&2!=t.state.priceMap[e.specId].saleStatus?Object(O["jsxs"])(m["r"],{className:"flex ticket-list-item-action-wrap",children:[Object(O["jsx"])(p["d"],{className:"ticket-btn",disabled:!t.state.priceMap[e.specId]||0==t.state.priceMap[e.specId].num||0==t.state.priceMap[e.specId].saleStatus||2==t.state.priceMap[e.specId].saleStatus,onClick:function(){t.addOrRedNum(e.specId,0)},children:"-"}),Object(O["jsx"])(m["r"],{className:"ticket-num",children:t.state.priceMap[e.specId]?t.state.priceMap[e.specId].num:0}),Object(O["jsx"])(p["d"],{disabled:t.state.priceMap[e.specId]&&(0==t.state.priceMap[e.specId].saleStatus||2==t.state.priceMap[e.specId].saleStatus)||t.disabledAddNum(),className:"ticket-btn color bg-opacity",onClick:function(){t.addOrRedNum(e.specId,1)},children:"+"})]}):Object(O["jsx"])(m["r"],{className:"flex ticket-list-item-action-wrap no-border",children:Object(O["jsx"])(m["r"],{className:"sale-status-3-tag",children:0==t.state.priceMap[e.specId].saleStatus?"\u5f85\u552e":"\u5df2\u552e\u7f44"})})]},e.specId),e.disInfos&&e.disInfos.length?Object(O["jsx"])(m["r"],{className:"discount-wrap",children:e.disInfos.map((function(e,t){return Object(O["jsx"])(m["r"],{className:"dis-item-info-text",children:e},t)}))}):null]})})):null})})})})]}):null,this.state.checkedItem&&this.state.checkedItem.saleStartCountDown?Object(O["jsx"])(m["r"],{className:"coung-down-fill-block"}):null]})]})]}):Object(O["jsx"])(m["r"],{className:"product-info-container empty",children:"\u6682\u65e0\u573a\u6b21"})]}),this.state.checkedItem&&this.state.checkedItem.saleStartCountDown&&this.state.checkedItem.saleStartCountDown>0?Object(O["jsx"])(m["r"],{className:"buy-inform-parent-wrap",children:Object(O["jsx"])(j["a"],{countDownDone:this.countDownDone,saleStartCountDown:this.state.checkedItem.saleStartCountDown,saleTime:this.state.checkedItem.saleStartTime})}):null,this.state.visibleLiteDateList.length>0&&!this.state.openServiceDetailData?Object(O["jsx"])(m["r"],{className:"bottom-action-bar",children:this.state.isHasFlat?Object(O["jsx"])(m["r"],{style:"padding-top:15px;",children:Object(O["jsx"])(m["r"],{className:"not-flat-bottom-wrap",children:Object(O["jsxs"])(m["r"],{class:"flex bottom-btn-wrap",children:[Object(O["jsxs"])(m["r"],{className:"flex flex-1",children:[Object(O["jsxs"])(m["r"],{className:"text-black flex direction-column justify-center align-center p_t4 weight-500 m_r24",onClick:this.goToHome,children:[Object(O["jsx"])(m["r"],{className:"qrcode iconfont icon-juxing8 f_s14"}),"\u9996\u9875"]}),this.state.exchangeCodeId||this.state.upTicket.haveUpTicket?null:Object(O["jsxs"])(m["r"],{className:"text-black flex direction-column justify-center align-center p_t4 weight-500",onClick:this.goToShopCart,children:[Object(O["jsx"])(m["r"],{className:"qrcode iconfont icon-juxing9 f_s14"}),"\u8d2d\u7269\u8f66"]})]}),this.state.checkedItem&&this.state.checkedItemId?Object(O["jsx"])(m["r"],{className:"flex",children:this.state.isDisabledBuyProduct?Object(O["jsx"])(p["d"],{className:"checkflat-btn go-to-buy-btn",onClick:function(){t.setState({callMobileAction:!0})},children:"\u7acb\u5373\u8d2d\u4e70"}):this.state.checkedItem.saleStartCountDown&&this.state.checkedItem.saleStartCountDown>900?this.renderInsertBtn():Object(O["jsx"])(p["d"],{disabled:this.state.checkedItem.saleStartCountDown>0,className:"checkflat-btn go-to-buy-btn",onClick:this.goCheckFlat,children:"\u53bb\u9009\u5ea7"})}):null]})})}):Object(O["jsxs"])(m["r"],{className:"not-flat-bottom-wrap",children:[this.state.checkedItem&&(3==this.state.checkedItem.subSaleStatus&&(!this.state.checkedItem.saleStartCountDown||this.state.checkedItem.saleStartCountDown<=0)||4==this.state.checkedItem.subSaleStatus)?Object(O["jsx"])(m["r"],{className:"flex aligncenter heji",children:Object(O["jsxs"])(m["r"],{className:"flex flex-end align-center w_100",children:[Object(O["jsxs"])(m["r"],{className:"f_s12 text-grey p_r8 m_t4",children:["\u5171",this.sumNum,"\u5f20\u7968"]}),Object(O["jsxs"])(m["r"],{children:[Object(O["jsx"])(m["p"],{clssName:"f_s14 weight-500 text-black",children:"\u5408\u8ba1\uff1a"}),Object(O["jsxs"])(m["p"],{className:"f_s18 text-red weight-500",children:["\uffe5",this.sumPrice]})]})]})}):null,Object(O["jsxs"])(m["r"],{class:"flex bottom-btn-wrap",children:[Object(O["jsxs"])(m["r"],{className:"flex flex-1",children:[Object(O["jsxs"])(m["r"],{className:"text-black flex direction-column justify-center align-center p_t4 weight-500 m_r24",onClick:this.goToHome,children:[Object(O["jsx"])(m["r"],{className:"qrcode iconfont icon-juxing8 f_s14"}),"\u9996\u9875"]}),this.state.exchangeCodeId||this.state.upTicket.haveUpTicket?null:Object(O["jsxs"])(m["r"],{className:"text-black flex direction-column justify-center align-center p_t4 weight-500",onClick:this.goToShopCart,children:[Object(O["jsx"])(m["r"],{className:"qrcode iconfont icon-juxing9 f_s14"}),"\u8d2d\u7269\u8f66"]})]}),this.state.checkedItem&&this.state.checkedItemId?Object(O["jsx"])(m["r"],{className:"flex",children:this.state.checkedItem.saleStartCountDown&&this.state.checkedItem.saleStartCountDown>900?this.renderInsertBtn():Object(O["jsxs"])(O["Fragment"],{children:[1==this.state.proDetail.productSource||0!=this.state.checkedItem.chooseSeatType||this.state.checkedItem.subSaleStatus&&3==this.state.checkedItem.subSaleStatus||this.state.exchangeCodeId||this.state.upTicket.haveUpTicket?null:Object(O["jsx"])(p["d"],{disabled:this.state.checkedItem.saleStartCountDown>0,className:"checkflat-btn add-shop-car-btn m_r10 weight-500",onClick:function(){t.addShopCar()},children:"\u52a0\u5165\u8d2d\u7269\u8f66"}),Object(O["jsx"])(p["d"],{disabled:this.state.checkedItem.saleStartCountDown>0,className:"checkflat-btn go-to-buy-btn weight-500",onClick:this.confirmOrder,children:"\u7acb\u5373\u8d2d\u4e70"})]})}):null]})]})}):null,this.state.visibleDateList.length>0?Object(O["jsx"])(p["a"],{isOpened:this.state.isOpened2,onClose:this.closeSheet,children:Object(O["jsx"])(p["b"],{children:Object(O["jsxs"])(m["r"],{className:"infor-container",children:[Object(O["jsxs"])(m["r"],{className:"infor-container-title",children:[Object(O["jsx"])(m["p"],{className:"title-left",children:"\u65e5\u671f"}),Object(O["jsx"])(m["p"],{className:"title-right",children:"\u573a\u6b21\u65f6\u95f4\u5747\u4e3a\u6bd4\u8d5b\u5f53\u5730\u65f6\u95f4"})]}),Object(O["jsx"])(p["e"],{onDayClick:this.onDayClick,currentDate:this.state.theDate,validDates:this.state.visibleDateList})]})})}):null,Object(O["jsx"])(p["D"],{isOpened:this.state.toastOpen,text:this.state.toastText}),Object(O["jsxs"])(p["j"],{isOpened:this.state.showRuleInfoActionSheet,onClose:function(){t.setState({showRuleInfoActionSheet:!1})},className:"equity-float-layout radius-float-layout",children:[Object(O["jsx"])(m["r"],{className:"general-float-layout-title f_s18 text-black weight-500",children:"\u8d2d\u7968\u987b\u77e5"}),Object(O["jsx"])(m["r"],{className:"general-float-layout-content flex-1",children:this.renderShiftRuleInfo()}),Object(O["jsx"])(m["r"],{className:"general-float-layout-footer-wrap",children:Object(O["jsx"])(m["r"],{className:"general-float-layout-footer-content flex justfy-center",children:Object(O["jsx"])(p["d"],{className:"close-float-layout-btn weight-500",onClick:function(){t.setState({showRuleInfoActionSheet:!1})},children:"\u5173\u95ed"})})})]}),this.state.showLimitCountError?Object(O["jsxs"])(m["r"],{className:"limit-count-error-wrap",children:[Object(O["jsx"])(m["r"],{className:"text",children:"\u8d85\u51fa\u9650\u8d2d\u5f20\u6570"}),Object(O["jsxs"])(m["r"],{className:"text",children:["\u672c\u573a\u6b21\u4e00\u4e2a\u8d26\u53f7\u6700\u591a\u8d2d\u4e70",this.state.limitCount,"\u5f20"]})]}):null,Object(O["jsxs"])(p["r"],{className:"buy-inform-modal",isOpened:this.state.showRealNameModal,children:[Object(O["jsx"])(m["r"],{className:"buy-inform-title",children:"\u5b9e\u540d\u5236\u8d2d\u7968\u5165\u573a"}),Object(O["jsx"])(m["r"],{className:"buy-inform-content",children:Object(O["jsx"])(m["r"],{className:"buy-inform-content-text",children:this.state.checkedItem&&this.state.checkedItem.realNameQuote?this.state.checkedItem.realNameQuote:""})}),Object(O["jsxs"])(m["r"],{className:"buy-inform-bottom",children:[Object(O["jsx"])(m["r"],{className:"buy-inform-cancel-btn",onClick:function(){t.setState({showRealNameModal:!1})},children:"\u77e5\u9053\u4e86"}),Object(O["jsx"])(m["r"],{className:"buy-inform-btn",onClick:function(){b.a.navigateTo({url:"/pages/subPages/watcher/index"}),t.setState({showRealNameModal:!1})},children:"\u9884\u586b\u5b9e\u540d\u4fe1\u606f"})]})]}),Object(O["jsxs"])(p["a"],{onCancel:function(){t.setState({callMobileAction:!1})},onClose:function(){t.setState({callMobileAction:!1})},isOpened:this.state.callMobileAction,cancelText:"\u53d6\u6d88",title:"\u62e8\u6253\u7535\u8bdd",children:[Object(O["jsx"])(p["b"],{onClick:function(){t.handleCallMobile("010-84372081")},children:"010-84372081"}),Object(O["jsx"])(p["b"],{onClick:function(){t.handleCallMobile("13718728063")},children:"13718728063"})]})]})}}]),s}(u["Component"]),C={disableScroll:!0,navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES"};Page(Object(a["createPageConfig"])(y,"pages/trading/product-select-ticket-file/index",{root:{cn:[]}},C||{})),t["default"]=y}},[[797,0,9,2,1,3]]]); 
 			}); 	require("pages/trading/product-select-ticket-file/index.js");
 		__wxRoute = 'pages/trading/product-confirm-page/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/trading/product-confirm-page/index.js';	define("pages/trading/product-confirm-page/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../sub-vendors"),require("../sub-common/227"),require("../sub-common/225"),require("../sub-common/226"),(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[374],{719:function(e,t,a){},798:function(e,t,a){"use strict";a.r(t);var s=a(6),r=a(18),o=a(13),c=a(7),i=a(8),n=a(10),d=a(11),l=a(3),h=a(1),u=a(4),m=a(2),f=a.n(m),b=(a(719),a(24)),g=a(9),j=a(40),x=a(25),p=a(64),y=a(0),v=function(e){Object(n["a"])(a,e);var t=Object(d["a"])(a);function a(e){var s;return Object(c["a"])(this,a),s=t.call(this,e),s.state={upgradeNotice:"",upTicketDescModal:!1,isUpgrade:!1,exchangeCodeId:"",noticeTimer:null,haveTradeNotice:!1,noticeContent:"",noticeModal:!1,noticeCountDown:0,noticeTime:0,isPageHide:!1,initPageFinish:!1,orderBuildLoading:!0,isRenderMessage:!0,showRealNameFloatLayout:!1,showSelectAddressFloatLayout:!1,showSelectDiscountFloatLayout:!1,showSelectDiscountCouponFloatLayout:!1,haveEnableDistribution:!1,haveEnableScorePay:!1,bearsList:[],addressList:[],checkedBearerId:"",checkedAddressId:"",codeDiscountInputValue:"",checkedCodeDiscountId:"",checkedOrderDiscountId:"",allCodeDiscounts:[],orderDetail:{},orderForm:{orderParam:{haveRealName:0,invoiceId:0,remark:"",orderExt:"0",thirdOrderId:"",channelId:0,operatorId:0,orderSaleType:1,noUseGoodDiscount:0,noUseCoupon:0,orderDiscountId:"",orderDiscount:{},reductionValue:"",discountCode:"",paymentDiscountId:0,receiveDisId:0,distributionMoney:0,orderRemarks:"",haveInvoice:0,haveDistribution:0,orderPrintTemplateId:0,orderPrintCustomContent:"",promoCodeDiscountId:null,useScorePay:!1,haveAgree:!1},orderMemberParam:{memberPhone:""},invoiceInfo:{invoiceId:0,memberId:0,invoiceType:0,invoiceHead:"",invoiceCode:"",invoiceAddr:"",invoicePhoneNumber:"",invoiceBankName:"",invoiceBankNo:"",invoiceReceiveName:"",invoiceReceivePhone:"",invoiceReceiveAddr:"",invoiceStatus:0},receiveInfo:{areaValue:[],userDisId:0,receiveName:"",receivePhone:"",receiveAddress:"",provinceId:0,cityId:0,countyId:0,streetId:0},orderRealName:{userRealNameId:1,goodsId:0,productId:0,realName:"",cardId:""},haveUpTicket:!1,tid:"",order:"",orderTime:0},submitLoading:!1,notUseDiscount:{discountId:"-1",discountCodeId:"-1"},agreementBuyList:[],agreementModalShown:!1,agreementModalData:{title:"",detail:""}},s}return Object(i["a"])(a,[{key:"componentDidMount",value:function(){this.getAgreementBuyList()}},{key:"componentDidShow",value:function(){var e=this;if(this.setState({isUpgrade:!1}),this.state.haveEnableDistribution&&this.featchAddressList(!0),this.fetchBearsList(),this.state.isPageHide)this.setState({isPageHide:!1});else{this.setState({initPageFinish:!1,exchangeCodeId:""});var t=f.a.getCurrentInstance().router.params,a=t.data,s=void 0===a?null:a,r=t.exchangeCodeId,o=void 0===r?"":r,c=f.a.getCurrentInstance().router.params;if(s){var i=JSON.parse(decodeURIComponent(s));f.a.setStorageSync("shoppingCart",i)}o&&this.setState({exchangeCodeId:o}),c&&c.oldOrderGoodsIds&&c.oldProductId&&c.oldSpecId&&this.setState({isUpgrade:!0}),this.setState({isRenderMessage:!1},(function(){e.setState({isRenderMessage:!0})})),setTimeout((function(){f.a.showLoading({title:"",mask:!0}),f.a.getStorage({key:"shoppingCart",success:function(t){e.buildOrder(t.data)},fail:function(){f.a.redirectTo("/pages/trading/product-list/index")}})}))}}},{key:"componentDidHide",value:function(){this.setState({isPageHide:!0})}},{key:"getAgreementBuyList",value:function(){var e=this;g["f"].agreementBuyList().then((function(t){t.status?e.setState({agreementBuyList:t.data}):e.setState({agreementBuyList:[]})}))}},{key:"buildOrder",value:function(e){var t=this,a=f.a.getCurrentInstance().router.params;f.a.showLoading({title:"",mask:!0});var s=[];e.forEach((function(e){var t=[];e.goodsId&&(t=Array.isArray(e.goodsId)?e.goodsId:[e.goodsId]);var a={specId:e.specId,productId:e.productId,goodCount:e.goodCount,goodIds:t};e.areaId&&(a.areaId=e.areaId),s.push(a)}));var r={haveUpTicket:!1,cartGoodsParams:s};if(this.state.isUpgrade){var o=a.oldOrderGoodsIds,c=a.oldProductId,i=a.oldSpecId;r.oldOrderGoodsIds=o.split(","),r.oldProductId=c,r.oldSpecId=i,r.haveUpTicket=!0}if(a.haveMakeTicket&&"1"==a.haveMakeTicket){r.haveMakeTicket=!0;var n=decodeURIComponent(a.makeRelationTicketIds);r.makeRelationTicketIds=n?n.split(","):[]}a.productSource&&"1"==a.productSource?r.haveDistribution="1":r.haveDistribution="0",!a.chooseSeatType||"2"!=a.chooseSeatType&&"3"!=a.chooseSeatType?r.haveAutoOrder="0":r.haveAutoOrder="1";var d=f.a.getCurrentInstance().router.params,l=d.thirdSeat,h=d.thirdToken,u=d.seatInfo,m=g["f"].buildOrderV2;l&&(m=g["f"].buildThirdOrderV2,r.thirdToken=h,r.seatInfo=u,r.haveDistribution="1"),this.state.exchangeCodeId&&(r.exchangeCodeId=this.state.exchangeCodeId),m(r).then((function(e){f.a.hideLoading(),e.status?t.setState({orderBuildLoading:!1,orderDetail:e.data,haveEnableDistribution:e.data.haveEnableDistribution||!1,haveEnableScorePay:e.data.haveEnableScorePay||!1,haveTradeNotice:e.data.haveTradeNotice||!1,noticeTime:e.data.noticeTime||0,noticeContent:e.data.noticeContent||"",orderForm:t.orderFormDataGen(e.data),allCodeDiscounts:e.data.codeDiscounts||[],checkedOrderDiscountId:e.data.orderDiscount?e.data.orderDiscount.discountId:""},(function(){if(e.data.haveEnableDistribution){var a=t.state.orderForm;a.orderParam.haveDistribution=!0,t.setState({orderForm:a}),t.featchAddressList()}t.setState({initPageFinish:!0})})):f.a.atMessage({type:"error",message:e.msg})})).catch((function(){f.a.hideLoading(),f.a.atMessage({type:"error",message:"\u7f51\u7edc\u9519\u8bef"})}))}},{key:"orderFormDataGen",value:function(e){var t=this.state.orderForm;return Object(o["a"])(Object(o["a"])({},t),{},{orderParam:Object(o["a"])(Object(o["a"])({},t.orderParam),{},{haveRealName:e.haveRealName}),productMap:e.productMap,productGoodsMap:e.productGoodsMap,haveUpTicket:e.haveUpTicket,tid:e.tid,order:e.order,orderTime:e.orderTime})}},{key:"fetchBearsList",value:function(){var e=this;g["g"].getBearers().then((function(t){var a=t.status,s=t.data,r=t.msg;a?e.setState({bearsList:s||[]}):f.a.atMessage({message:r,type:"error"})}))}},{key:"featchAddressList",value:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];g["e"].queryAddressInfos().then((function(a){var s=a.data,r=a.msg,o=a.status;if(o){if(e.setState({addressList:s||[]}),s.length>0&&!t){var c=s.find((function(e){return 2===e.preferredStatus}));c&&(e.setState({checkedAddressId:c.addressId}),e.handleSelectAddress())}}else f.a.atMessage({message:r,type:"error"})}))}},{key:"closeFloatLayout",value:function(e,t){this.setState(Object(r["a"])({},e,!1))}},{key:"selectByTicketRealName",value:function(){this.state.orderForm&&this.state.orderForm.orderRealName&&this.state.orderForm.userRealNameId?this.setState({checkedBearerId:this.state.orderForm.orderRealName.userRealNameId}):this.setState({checkedBearerId:""}),this.setState({showRealNameFloatLayout:!0})}},{key:"handleSelectRealName",value:function(){var e=this.state.checkedBearerId,t=this.state.bearsList.find((function(t){return t.bearerId===e})),a=this.state.orderForm;t&&(a.orderRealName={userRealNameId:t.bearerId,realName:t.bearerName,cardId:t.identity,realTypeName:t.identifyTypeName,realType:t.identityType},this.setState({orderForm:a,showRealNameFloatLayout:!1}))}},{key:"selectByAddress",value:function(){this.setState({showSelectAddressFloatLayout:!0}),this.state.orderForm&&this.state.orderForm.receiveInfo&&this.state.orderForm.receiveInfo.addressId&&this.setState({checkedAddressId:this.state.orderForm.receiveInfo.addressId})}},{key:"showSelectDiscount",value:function(){this.state.exchangeCodeId||this.state.isUpgrade||(this.setState({showSelectDiscountFloatLayout:!0}),this.state.orderDetail&&this.state.orderDetail.orderDiscount&&this.state.orderDetail.orderDiscount.discountId&&this.setState({checkedOrderDiscountId:this.state.orderDetail.orderDiscount.discountId}))}},{key:"showSelectDiscountCoupon",value:function(){this.state.orderForm&&this.state.orderForm.orderParam&&this.state.orderForm.orderParam.discountCodeId&&this.setState({checkedCodeDiscountId:this.state.orderForm.orderParam.discountCodeId}),this.setState({showSelectDiscountCouponFloatLayout:!0})}},{key:"handleDistributionChecked",value:function(e){var t=this,a=this.state.orderForm;a.orderParam.haveDistribution=e,this.setState({orderForm:a},(function(){t.confirmOrder()}))}},{key:"handleSelectAddress",value:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],a=this.state.orderForm,s=this.state.checkedAddressId,r=this.state.addressList.find((function(e){return e.addressId===s}));r&&(a.receiveInfo=Object(o["a"])(Object(o["a"])({},r),{},{userDisId:r.addressId,receiveName:r.recipientName,receivePhone:r.mobile,receiveAddress:r.addressDetail}),this.setState({orderForm:a},(function(){t||e.confirmOrder()}))),this.setState({showSelectAddressFloatLayout:!1})}},{key:"handleDiscountSelected",value:function(){var e=this,t=this.state,a=t.checkedOrderDiscountId,s=t.orderForm,r=t.orderDetail,o=r.orderDiscounts.find((function(e){return e.discountId===a}));o?(s.orderParam.orderDiscountId=o.discountId,s.orderParam.orderDiscount=o,this.setState({orderForm:s},(function(){e.confirmOrder()}))):(s.orderParam.orderDiscountId=-1,s.orderParam.orderDiscount=null,this.setState({orderForm:s},(function(){e.confirmOrder()}))),this.setState({showSelectDiscountFloatLayout:!1})}},{key:"handleCodeDiscountSelected",value:function(){var e=this,t=this.state,a=t.checkedCodeDiscountId,s=t.orderForm,r=t.allCodeDiscounts,o=t.notUseDiscount,c="-1"===a?o:r.find((function(e){return e.discountCodeId===a}));c&&(s.orderParam.promoCodeDiscountId=c.discountId,s.orderParam.discountCodeId=c.discountCodeId,s.orderParam.promoCodeDiscount="-1"===c.discountId?null:c,this.setState({orderForm:s},(function(){e.confirmOrder()}))),this.setState({showSelectDiscountCouponFloatLayout:!1})}},{key:"handleCodeDiscountInputChange",value:function(e){this.setState({codeDiscountInputValue:e})}},{key:"handleCodeDiscountBind",value:function(){var e=this,t=this.state.allCodeDiscounts,a=this.state.codeDiscountInputValue;g["f"].disCodeBanding({code:a}).then((function(a){a.status?(t=t.contact(a.data),e.setState({allCodeDiscounts:t})):f.a.atMessage({message:"\u4f18\u60e0\u5238\u7801\u5151\u6362\u5931\u8d25\uff0c\u5238\u7801\u65e0\u6548\u6216\u672c\u5355\u4e0d\u53ef\u4f7f\u7528",type:"error"})})).catch((function(){f.a.atMessage({type:"error",message:"\u7f51\u7edc\u9519\u8bef"})}))}},{key:"postDataGen",value:function(){var e=this.state.orderForm;e.orderParam&&(e.orderParam=Object(o["a"])(Object(o["a"])({},e.orderParam),{},{haveDistribution:e.orderParam.haveDistribution?1:0,haveInvoice:e.orderParam.haveInvoice?1:0,haveRealName:e.orderParam.haveRealName?1:0})),this.setState({orderForm:e})}},{key:"confirmOrder",value:function(){var e=this;f.a.showLoading({title:"",mask:!0}),this.postDataGen();var t=f.a.getCurrentInstance().router.params,a=JSON.parse(JSON.stringify(this.state.orderForm));if(this.state.isUpgrade){var s=t.oldOrderGoodsIds,r=t.oldProductId,o=t.oldSpecId;a.oldOrderGoodsIds=s.split(","),a.oldProductId=r,a.oldSpecId=o,a.haveUpTicket=!0}if(t.productSource&&"1"==t.productSource?a.haveDistribution="1":a.haveDistribution="0",t.haveMakeTicket&&"1"==t.haveMakeTicket){a.haveMakeTicket=!0;var c=decodeURIComponent(t.makeRelationTicketIds);a.makeRelationTicketIds=c?c.split(","):[]}!t.chooseSeatType||"2"!=t.chooseSeatType&&"3"!=t.chooseSeatType?a.haveAutoOrder="0":a.haveAutoOrder="1";var i=f.a.getCurrentInstance().router.params.thirdSeat;i&&(a.haveDistribution="1"),this.state.exchangeCodeId&&(a.exchangeCodeId=this.state.exchangeCodeId),g["f"].confirmOrder(a).then((function(t){t.status&&e.setState({orderDetail:t.data})})).finally((function(){f.a.hideLoading()})).catch((function(){f.a.atMessage({type:"error",message:"\u7f51\u7edc\u9519\u8bef"})}))}},{key:"checkRealNameParams",value:function(){var e=this.state.orderForm;if(e.orderParam.haveRealName&&(!e.orderRealName||!e.orderRealName.realName||!e.orderRealName.cardId))return f.a.atMessage({message:"\u672c\u573a\u4e3a\u5b9e\u540d\u8d2d\u7968\uff0c\u8bf7\u9009\u62e9\u8d2d\u4e70\u4eba",type:"error"}),!1;if(!e.orderParam.haveAgree)return f.a.atMessage({message:"\u8bf7\u5148\u9605\u8bfb\u5e76\u540c\u610f\u534f\u8bae",type:"error"}),!1;var t=[];Object.entries(e.productGoodsMap).forEach((function(e){var a=e[0],s=e[1];s.forEach((function(e){e.checked=!0,"0"===a||"3"===a?e.cartGoods.forEach((function(e){e.childGCartGood.forEach((function(e){e._needRealname&&t.push(e)}))})):"1"===a?0===e.saleType?e.cartGoods.forEach((function(e){0===e.goodFlag||1===e.goodFlag?e._needRealname&&t.push(e):e.childGCartGood.forEach((function(e){e._needRealname&&t.push(e)}))})):1===e.saleType&&e.cartProductSpecModels.forEach((function(e){e._needRealname&&t.push(e)})):"2"===a&&e.cartProductSpecModels.forEach((function(e){e._needRealname&&t.push(e)}))}))}));for(var a=0;a<t.length;a++){var s=t[a];if(!s.realNameParam||!s.realNameParam.realName||!s.realNameParam.cardId)return f.a.atMessage({message:"\u8bf7\u9009\u62e9\u5bf9\u5e94\u89c2\u770b\u4eba",type:"error"}),!1}return!0}},{key:"checkReceiveAddress",value:function(){var e=this.state.orderForm;return!e.orderParam.haveDistribution||(!(!e.receiveInfo.addressId||!e.receiveInfo.receiveName)||(f.a.atMessage({message:"\u8bf7\u9009\u62e9\u6536\u8d27\u5730\u5740",type:"error"}),!1))}},{key:"handleSubmitOrder",value:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],a=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(this.setState({noticeModal:!1,upTicketDescModal:!1}),!this.state.submitLoading&&this.checkRealNameParams()&&this.checkReceiveAddress())if(a)f.a.showLoading({title:"",mask:!0}),g["f"].upgradeTicketNotice().then((function(t){f.a.hideLoading(),t.status&&e.setState({upTicketDescModal:!0,upgradeNotice:t.data||""})})).catch((function(){f.a.hideLoading()}));else{if(!t&&this.state.haveTradeNotice)return clearInterval(this.state.noticeTimer),void this.setState({noticeModal:!0,noticeCountDown:this.state.noticeTime},(function(){if(e.state.noticeCountDown>0){var t=setInterval((function(){e.state.noticeCountDown<=1&&clearInterval(e.state.noticeTimer),e.setState({noticeCountDown:e.state.noticeCountDown-1})}),1e3);e.setState({noticeTimer:t})}}));this.setState({submitLoading:!0}),f.a.showLoading({title:"",mask:!0}),this.postDataGen();var s=f.a.getCurrentInstance().router.params,r=JSON.parse(JSON.stringify(this.state.orderForm));if(this.state.isUpgrade){var o=s.oldOrderGoodsIds,c=s.oldProductId,i=s.oldSpecId;r.oldOrderGoodsIds=o.split(","),r.oldProductId=c,r.oldSpecId=i,r.haveUpTicket=!0}if(f.a&&f.a.tgCode&&(r.orderParam.orderPromotionSource=f.a.tgCode,r.orderParam.promotionSource=f.a.tgCode),s.haveMakeTicket&&"1"==s.haveMakeTicket){r.haveMakeTicket=!0;var n=decodeURIComponent(s.makeRelationTicketIds);r.makeRelationTicketIds=n?n.split(","):[]}s.productSource&&"1"==s.productSource?r.haveDistribution="1":r.haveDistribution="0",!s.chooseSeatType||"2"!=s.chooseSeatType&&"3"!=s.chooseSeatType?r.haveAutoOrder="0":r.haveAutoOrder="1";var d=f.a.getCurrentInstance().router.params.thirdSeat;d&&(r.haveDistribution="1"),this.state.exchangeCodeId&&(r.exchangeCodeId=this.state.exchangeCodeId),g["f"].subOrder(r).then((function(t){if(t.status){var a=t.data.orderId;if(0===t.data.paymentMoney)return void f.a.reLaunch({url:"/pages/subPages/order/detail/index?id="+t.data.orderId});e.handlePay(a)}else f.a.atMessage({message:t.msg,type:"error"})})).finally((function(){f.a.hideLoading(),e.setState({submitLoading:!1})})).catch((function(){f.a.atMessage({type:"error",message:"\u7f51\u7edc\u9519\u8bef"})}))}}},{key:"handlePay",value:function(e){f.a.showLoading({title:"",mask:!0});var t=this;try{g["e"].postPaymentOrder({oid:e}).then((function(a){if(console.log("\u53d1\u8d77\u8ba2\u5355\u652f\u4ed8\u7684\u8fd4\u56de\u6570\u636e",a),!a.status)return f.a.hideLoading(),void f.a.atMessage({type:"error",message:"\u7f51\u7edc\u5f02\u5e38\uff0c\u8bf7\u7a0d\u540e\u91cd\u8bd5"});var s=a.data.payPrepayVO;t.wechatDoPay(s,e)}))}catch(e){f.a.hideLoading(),this.setState({submitLoading:!1})}}},{key:"alipayDoPay",value:function(e,t){var a=this;e&&e.alipayPrepayId?my.tradePay({tradeNO:e.alipayPrepayId,success:function(e){console.log("\u5524\u8d77\u652f\u4ed8\u5b9d\u652f\u4ed8\u6210\u529f",e),f.a.hideLoading(),f.a.navigateBack({delta:5,complete:function(){f.a.reLaunch({url:"/pages/subPages/order/detail/index?id=".concat(t)}).then((function(){a.setState({submitLoading:!1})}))}})},fail:function(e){console.log("\u5524\u8d77\u652f\u4ed8\u5b9d\u5931\u8d25",e),f.a.hideLoading(),f.a.reLaunch({url:"/pages/subPages/order/index"}).then((function(){a.setState({submitLoading:!1})}))}}):(f.a.hideLoading(),this.setState({submitLoading:!1}),f.a.atMessage({type:"error",message:"\u63a5\u53e3\u6570\u636e\u5f02\u5e38\uff0c\u8bf7\u7a0d\u540e\u91cd\u8bd5"}))}},{key:"wechatDoPay",value:function(e,t){var a=this;console.log("\u83b7\u53d6\u9884\u8ba2\u5355ID\u6210\u529f\uff1a",e);var s=e.nonceStr,r=e.paySign,o=e.timeStamp,c=e.wechatPrepayId;if(!s||!r||!o||!c)return console.error("\u83b7\u53d6\u9a8c\u7b7e\u6570\u636e\u5931\u8d25",e),f.a.hideLoading(),void f.a.atMessage({type:"error",message:"\u63a5\u53e3\u6570\u636e\u5f02\u5e38\uff0c\u8bf7\u7a0d\u540e\u91cd\u8bd5"});try{f.a.requestPayment({timeStamp:o,nonceStr:s,package:"prepay_id=".concat(c),signType:"RSA",paySign:r,success:function(e){console.log("\u5524\u8d77\u5fae\u4fe1\u652f\u4ed8\u6210\u529f",e),f.a.hideLoading(),f.a.navigateBack({delta:5,complete:function(){f.a.redirectTo({url:"/pages/subPages/order/detail/index?id=".concat(t)}).then((function(){a.setState({submitLoading:!1})}))}})},fail:function(e){console.log("\u5524\u8d77\u5fae\u4fe1\u5931\u8d25",e),f.a.hideLoading(),f.a.redirectTo({url:"/pages/subPages/order/index"}).then((function(){a.setState({submitLoading:!1})}))},complete:function(){f.a.hideLoading()}})}catch(e){f.a.hideLoading(),this.setState({submitLoading:!1})}}},{key:"handleScorePayChange",value:function(e){var t=this,a=this.state.orderForm;a.orderParam.useScorePay=e.detail.value,this.setState({orderForm:a},(function(){t.confirmOrder()}))}},{key:"handleIsAgreeChange",value:function(e){var t=this.state.orderForm;t.orderParam.haveAgree=e,this.setState({agreementModalShown:!1,orderForm:t})}},{key:"openAgreementModal",value:function(e){var t=this;this.setState({agreementModalShown:!0,agreementModalData:{title:e.title,content:""}}),g["b"].getContentDetail({contentId:e.contentId}).then((function(e){e.status&&t.setState({agreementModalData:e.data})}))}},{key:"render",value:function(){var e=this,t=this.state,a=t.orderDetail,s=t.orderForm,r=t.agreementBuyList,o=t.agreementModalData,c=t.orderBuildLoading;return Object(y["jsxs"])(h["r"],{className:"confirm-order-wrapper",children:[!c&&Object(y["jsxs"])(h["r"],{className:"confirm-order-content-wrap",children:[this.state.initPageFinish?Object(y["jsx"])(j["a"],{showServiceList:!0,bearsList:this.state.bearsList,goodsMap:s.productGoodsMap,canBindRealname:!0}):null,!!a.haveRealName&&Object(y["jsxs"])(h["r"],{className:"confirm-order-item-wrap",children:[Object(y["jsxs"])(h["r"],{className:"confirm-order-item-title",children:[Object(y["jsx"])(h["p"],{className:"bigger-item-title-text",children:"\u8d2d\u7968\u4eba"}),Object(y["jsx"])(h["p"],{className:"light-item-title-text",children:"\u672c\u573a\u4e3a\u5b9e\u540d\u8d2d\u7968\uff0c\u8bf7\u9009\u62e9\u8d2d\u4e70\u4eba"})]}),Object(y["jsx"])(h["r"],{className:"confirm-order-item-context",children:Object(y["jsxs"])(h["r"],{className:"confirm-order-item-channel-realname-wrap flex space-between align-center",children:[Object(y["jsx"])(h["r"],{className:"confirm-order-item-channel-realname-info",children:s.orderRealName&&s.orderRealName.cardId?Object(y["jsxs"])(h["r"],{className:"f_s12 text-black weight-500",children:[Object(y["jsx"])(h["p"],{className:"p_r8",children:s.orderRealName.realName}),Object(y["jsx"])(h["p"],{className:"p_r8",children:s.orderRealName.identifyTypeName}),Object(y["jsx"])(h["p"],{children:s.orderRealName.cardId})]}):Object(y["jsx"])(h["p"],{className:"f_s14 text-grey",children:"\u8bf7\u9009\u62e9\u8d2d\u7968\u4eba"})}),Object(y["jsx"])(u["d"],{className:"shadow-red-btn check-channel-realname-btn",onClick:this.selectByTicketRealName.bind(this),children:"\u9009\u62e9"})]})})]}),this.state.haveEnableDistribution?Object(y["jsxs"])(h["r"],{className:"confirm-order-item-wrap",children:[Object(y["jsx"])(h["r"],{className:"confirm-order-item-title",children:Object(y["jsx"])(h["p"],{className:"bigger-item-title-text",children:"\u5feb\u9012\u914d\u9001"})}),!!s.orderParam.haveDistribution&&Object(y["jsxs"])(h["r"],{className:"confirm-order-item-context flex direction-column",children:[Object(y["jsxs"])(h["r"],{className:"select-distribution-wrap flex space-between align-center w_100",onClick:this.selectByAddress.bind(this),children:[s.receiveInfo&&s.receiveInfo.receiveName?Object(y["jsxs"])(h["r"],{className:"text-black weight-500 f_s14",children:[Object(y["jsx"])(h["p"],{className:"p_r16",children:s.receiveInfo.receiveName}),Object(y["jsx"])(h["p"],{children:s.receiveInfo.receivePhone})]}):Object(y["jsx"])(h["p"],{className:"f_s12 text-grey",children:"\u8bf7\u9009\u62e9\u6536\u8d27\u5730\u5740"}),Object(y["jsx"])(h["r"],{className:"at-icon at-icon-chevron-right text-grey f_s16 p_t2"})]}),s.receiveInfo&&s.receiveInfo.addressDetail&&Object(y["jsxs"])(h["r"],{children:[Object(y["jsxs"])(h["r"],{className:"distribution-address-info m_t8 f_s12 text-grey weight-500",children:[s.receiveInfo.provinceName,s.receiveInfo.cityName,s.receiveInfo.countyName,s.receiveInfo.streetName,s.receiveInfo.addressDetail]}),Object(y["jsxs"])(h["r"],{className:"distribution-price text-right f_s14 m_t18 weight-500",children:[Object(y["jsx"])(h["p"],{className:"text-grey p_r8",children:"\u8fd0\u8d39"}),a.distributionType?Object(y["jsx"])(h["p"],{className:"text-red",children:a.distributionType}):Object(y["jsxs"])(h["p"],{className:"text-red",children:["\uffe5 ",a.distributionMoney]})]})]})]})]}):null,Object(y["jsxs"])(h["r"],{className:"confirm-order-item-wrap",children:[Object(y["jsx"])(h["r"],{className:"confirm-order-item-title",children:Object(y["jsx"])(h["p"],{className:"bigger-item-title-text",children:"\u91d1\u989d\u660e\u7ec6"})}),Object(y["jsxs"])(h["r"],{className:"confirm-order-item-context flex direction-column",children:[Object(y["jsxs"])(h["r"],{className:"flex space-between money-detail-item m_b12",children:[Object(y["jsx"])(h["r"],{className:"f_s14 text-black",children:"\u5546\u54c1\u603b\u4ef7"}),Object(y["jsxs"])(h["r"],{className:"f_s14 weight-500 text-black flex-1 text-right",children:["\uffe5 ",a.orderGoodsOriginalMoney]})]}),s.receiveInfo&&s.receiveInfo.addressDetail?Object(y["jsxs"])(h["r"],{className:"flex space-between money-detail-item m_b12",children:[Object(y["jsx"])(h["r"],{className:"f_s14 text-black",children:"\u8fd0\u8d39"}),Object(y["jsx"])(h["r"],{className:"f_s14 weight-500 text-black flex-1 text-right",children:a.distributionType||Object(y["jsxs"])(y["Fragment"],{children:["\uffe5 ",a.distributionMoney]})})]}):null,this.state.exchangeCodeId||this.state.isUpgrade?null:Object(y["jsxs"])(h["r"],{className:"flex space-between money-detail-item m_b12",children:[Object(y["jsx"])(h["r"],{className:"f_s14 text-black",children:"\u5546\u54c1\u4f18\u60e0"}),Object(y["jsxs"])(h["r"],{className:"f_s14 weight-500 text-red flex-1 text-right",children:["- \uffe5 ",a.orderGoodsDiscountMoney]})]}),Object(y["jsxs"])(h["r"],{className:"flex space-between money-detail-item m_b12",children:[Object(y["jsx"])(h["r"],{className:"f_s14 text-black",children:"\u8ba2\u5355\u4f18\u60e0"}),a.orderDiscounts&&a.orderDiscounts.length||a.orderDiscountMoney?Object(y["jsxs"])(h["r"],{className:"f_s14 weight-500 text-black flex-1 text-right flex align-center",onClick:this.showSelectDiscount.bind(this),children:[Object(y["jsxs"])(h["r"],{className:"f_s14 weight-500 text-red flex-1 text-right",children:[this.state.exchangeCodeId||this.state.isUpgrade?Object(y["jsx"])(h["p"],{className:"conversion-discount-text",children:this.state.exchangeCodeId?"\u5151\u6362\u5238\u5151\u6362":"\u539f\u7968\u5347\u7ea7\u62b5\u6263"}):null,"- \uffe5",a.orderDiscountMoney]}),this.state.exchangeCodeId?null:Object(y["jsx"])(h["r"],{className:"at-icon at-icon-chevron-right text-grey f_s16 p_t2"})]}):Object(y["jsx"])(h["r"],{className:"f_s14 weight-500 text-black flex-1 text-right",children:Object(y["jsx"])(h["p"],{className:"weight-400 f_s12 text-grey",children:"\u6682\u65e0\u53ef\u7528\u8ba2\u5355\u4f18\u60e0"})})]}),this.state.exchangeCodeId?null:Object(y["jsxs"])(h["r"],{className:"flex space-between money-detail-item m_b12",children:[Object(y["jsx"])(h["r"],{className:"f_s14 text-black",children:"\u4f18\u60e0\u5238"}),a.codeDiscounts&&a.codeDiscounts.length||a.promoCodeDiscountMoney?Object(y["jsxs"])(h["r"],{className:"f_s14 weight-500 text-black flex-1 text-right flex align-center",onClick:this.showSelectDiscountCoupon.bind(this),children:[a.promoCodeDiscountId?Object(y["jsxs"])(h["r"],{className:"f_s14 weight-500 text-red flex-1 text-right",children:["- \uffe5 ",a.promoCodeDiscountMoney]}):Object(y["jsxs"])(h["r"],{className:"f_s12 weight-400 flex-1 text-right text-grey",children:[Object(y["jsx"])(h["p"],{className:"text-red",children:a.codeDiscounts.length}),"\u5f20\u53ef\u7528"]}),Object(y["jsx"])(h["r"],{className:"at-icon at-icon-chevron-right text-grey f_s16 p_t2"})]}):Object(y["jsx"])(h["r"],{className:"f_s14 weight-500 text-black flex-1 text-right",children:Object(y["jsx"])(h["p"],{className:"weight-400 f_s12 text-grey",children:"\u6682\u65e0\u53ef\u7528\u4f18\u60e0\u5238"})})]}),this.state.haveEnableScorePay&&!this.state.exchangeCodeId?Object(y["jsxs"])(h["r"],{className:"flex space-between money-detail-item m_b12",children:[Object(y["jsx"])(h["r"],{className:"f_s14 text-black",children:"\u79ef\u5206\u62b5\u6263"}),a.useScore&&a.useScore>0?Object(y["jsxs"])(h["r"],{className:"flex-1 text-right flex align-center",children:[Object(y["jsxs"])(h["r"],{className:"f_s12 weight-400 text-red flex-1 text-right",children:["- \uffe5 ",a.scorePayMoney||0,"\uff08",a.useScore,"\u79ef\u5206\uff09"]}),Object(y["jsx"])(h["o"],{color:"#52AF86",checked:s.orderParam.useScorePay,onChange:function(t){return e.handleScorePayChange(t)}})]}):Object(y["jsx"])(h["r"],{className:"f_s14 weight-500 text-black flex-1 text-right",children:Object(y["jsx"])(h["p"],{className:"weight-400 f_s12 text-grey",children:"\u6682\u65e0\u53ef\u7528\u79ef\u5206"})})]}):null,Object(y["jsxs"])(h["r"],{className:"flex justify-end money-detail-item m_t6",children:[Object(y["jsx"])(h["r"],{className:"f_s16 text-black weight-500 p_r8",children:"\u5408\u8ba1\uff1a"}),Object(y["jsxs"])(h["r"],{className:"f_s18 weight-500 text-red",children:["\uffe5 ",a.receivableMoney]})]})]})]})]}),!c&&Object(y["jsxs"])(h["r"],{className:"confirm-order-footer-wrap flex direction-column",children:[Object(y["jsxs"])(h["r"],{className:"confirm-order-agreement f_s12",children:[Object(y["jsx"])(x["a"],{className:"m_lr8",checked:s.orderParam.haveAgree,onChange:function(t){return e.handleIsAgreeChange(t)}}),"\u6211\u5df2\u9605\u8bfb\u5e76\u540c\u610f",r.map((function(t,a){return Object(y["jsxs"])(h["p"],{className:"text-red",onClick:function(){return e.openAgreementModal(t)},children:[a>0?"\u3001":"","\u300a",t.title,"\u300b"]})}))]}),Object(y["jsxs"])(h["r"],{className:"confirm-order-footer-operation-wrap",children:[Object(y["jsxs"])(h["r"],{className:"confirm-order-footer-left p_r16",children:[Object(y["jsxs"])(h["r"],{className:"confirm-order-footer-left flex align-center space-between",children:[Object(y["jsxs"])(h["r"],{className:"confirm-order-footer-goods-num f_s12 p_r4 text-grey p_t2",children:["\u5171",a.goodsCount,"\u5f20\u7968"]}),Object(y["jsxs"])(h["r"],{className:"confirm-order-footer-total-price f_s14",children:[Object(y["jsx"])(h["p"],{className:"weight-500",children:"\u5408\u8ba1\uff1a"}),Object(y["jsxs"])(h["p"],{className:"text-red f_s18 weight-500",children:["\xa5",a.receivableMoney]})]})]}),Object(y["jsxs"])(h["r"],{className:"confirm-order-footer-left text-right f_s12",children:[Object(y["jsx"])(h["p"],{className:"text-grey p_r4",children:"\u5171\u7701"}),Object(y["jsxs"])(h["p"],{className:"text-red",children:["-\xa5",a.orderFavorableMoney]})]})]}),Object(y["jsx"])(u["d"],{disabled:!this.state.initPageFinish,className:"confirm-btn weight-500",loading:this.state.submitLoading,onClick:function(){return e.handleSubmitOrder(!1,e.state.isUpgrade)},children:this.state.isUpgrade?"\u786e\u8ba4\u5151\u6362\u5347\u7ea7":"\u63d0\u4ea4\u8ba2\u5355"})]})]}),Object(y["jsxs"])(u["j"],{isOpened:this.state.showRealNameFloatLayout,className:"equity-full-screen-float-layout h_100vh",onClose:function(){e.closeFloatLayout("showRealNameFloatLayout")},children:[Object(y["jsx"])(h["r"],{className:"general-float-layout-content flex-1 p_l16 p_r16",children:Object(y["jsxs"])(h["r"],{className:"general-float-layout-content-content",children:[Object(y["jsxs"])(u["d"],{className:"lucency-red-btn w_100",onClick:function(){f.a.navigateTo({url:"/pages/subPages/watcher/detail/index"})},children:[Object(y["jsx"])(h["p"],{className:"at-icon at-icon-add-circle p_r8"}),"\u6dfb\u52a0\u8d2d\u7968\u4eba"]}),this.state.bearsList.map((function(t,a){return Object(y["jsxs"])(h["r"],{className:"select-realname-item flex",onClick:function(){e.setState({checkedBearerId:t.bearerId})},children:[Object(y["jsx"])(h["r"],{className:"flex-1",children:Object(y["jsxs"])(h["r"],{className:"flex m_b8 p_r16",children:[Object(y["jsx"])(h["p"],{className:"p_r16 weight-500 f_s14 text-black realname-name",children:t.bearerName}),Object(y["jsx"])(h["p"],{className:"p_r16 weight-500 f_s14 text-black realname-type",children:t.identifyTypeName}),Object(y["jsx"])(h["p"],{className:"weight-500 f_s14 text-black",children:t.identity})]})}),Object(y["jsx"])(x["a"],{checked:e.state.checkedBearerId===t.bearerId})]},a)}))]})}),Object(y["jsx"])(h["r"],{className:"general-float-layout-footer-wrap",children:Object(y["jsxs"])(h["r"],{className:"general-float-layout-footer-content flex space-between p_l16 p_r16",children:[Object(y["jsx"])(u["d"],{className:"close-float-layout-btn layout-footer-two-btn weight-500",onClick:function(){e.closeFloatLayout("showRealNameFloatLayout")},children:"\u53d6\u6d88"}),Object(y["jsx"])(u["d"],{className:"shadow-red-btn layout-footer-two-btn weight-500",onClick:function(){return e.handleSelectRealName()},children:"\u786e\u5b9a"})]})})]}),Object(y["jsxs"])(u["j"],{isOpened:this.state.showSelectAddressFloatLayout,className:"equity-full-screen-float-layout h_100vh",onClose:function(){e.closeFloatLayout("showSelectAddressFloatLayout")},children:[Object(y["jsx"])(h["r"],{className:"general-float-layout-content flex-1 p_l16 p_r16",children:Object(y["jsxs"])(h["r"],{className:"general-float-layout-content-content",children:[Object(y["jsxs"])(u["d"],{className:"lucency-red-btn w_100",onClick:function(){f.a.navigateTo({url:"/pages/subPages/address/detail/index"})},children:[Object(y["jsx"])(h["p"],{className:"at-icon at-icon-add-circle p_r8 f_s18 weight-500"}),"\u6dfb\u52a0\u6536\u8d27\u5730\u5740"]}),this.state.addressList&&this.state.addressList.length?this.state.addressList.map((function(t,a){return Object(y["jsxs"])(h["r"],{className:"select-address-item flex",onClick:function(){e.setState({checkedAddressId:t.addressId})},children:[Object(y["jsxs"])(h["r"],{className:"flex-1 flex direction-column",children:[Object(y["jsxs"])(h["r"],{className:"flex m_b8",children:[Object(y["jsx"])(h["p"],{className:"p_r8 weight-500 f_s14 text-black",children:t.recipientName}),Object(y["jsx"])(h["p"],{className:"p_r16 weight-500 f_s14 text-black",children:t.mobile}),"1"!=t.preferredStatus?Object(y["jsx"])(h["r"],{className:"default-address-tag weight-500",children:"\u9ed8\u8ba4"}):null]}),Object(y["jsxs"])(h["r"],{className:"f_s12 text-grey",children:[t.provinceName,t.cityName,t.countryName,t.streetName,t.addressDetail]})]}),Object(y["jsx"])(x["a"],{checked:e.state.checkedAddressId===t.addressId})]},a)})):Object(y["jsx"])(b["a"],{})]})}),Object(y["jsx"])(h["r"],{className:"general-float-layout-footer-wrap",children:Object(y["jsxs"])(h["r"],{className:"general-float-layout-footer-content flex space-between p_l16 p_r16",children:[Object(y["jsx"])(u["d"],{className:"close-float-layout-btn layout-footer-two-btn weight-500",onClick:function(){e.closeFloatLayout("showSelectAddressFloatLayout")},children:"\u53d6\u6d88"}),Object(y["jsx"])(u["d"],{className:"shadow-red-btn layout-footer-two-btn weight-500",onClick:function(){return e.handleSelectAddress()},children:"\u786e\u5b9a"})]})})]}),Object(y["jsxs"])(u["j"],{isOpened:this.state.showSelectDiscountFloatLayout,onClose:function(){e.closeFloatLayout("showSelectDiscountFloatLayout")},className:"equity-float-layout radius-float-layout",children:[Object(y["jsx"])(h["r"],{className:"general-float-layout-title f_s18 text-black weight-500",children:"\u9009\u62e9\u8ba2\u5355\u4f18\u60e0"}),Object(y["jsxs"])(h["r"],{className:"general-float-layout-content flex-1 p_l16 p_r16",children:[a.orderDiscounts&&a.orderDiscounts.map((function(t){return Object(y["jsxs"])(h["r"],{className:"layout-select-discounts-item flex space-between p_t16 p_b16",onClick:function(){return e.setState({checkedOrderDiscountId:t.discountId})},children:[Object(y["jsx"])(h["r"],{className:"flex-1 weight-500 f_s14 p_r8 discount-name",children:t.discountName}),Object(y["jsxs"])(h["r"],{className:"flex align-center weight-500",children:[Object(y["jsxs"])(h["p"],{className:"text-red f_s16 p_r16",children:["- \uffe5",t.discountMoney.toFixed(2)]}),Object(y["jsx"])(x["a"],{checked:e.state.checkedOrderDiscountId===t.discountId})]})]},t.discountId)})),Object(y["jsxs"])(h["r"],{className:"layout-select-discounts-item flex space-between p_t16 p_b16",onClick:function(){return e.setState({checkedOrderDiscountId:-1})},children:[Object(y["jsx"])(h["r"],{className:"flex-1 weight-500 f_s14 p_r8",children:"\u4e0d\u4f7f\u7528"}),Object(y["jsxs"])(h["r"],{className:"flex align-center",children:[Object(y["jsx"])(h["p"],{className:"text-red f_s16 p_r16"}),Object(y["jsx"])(x["a"],{checked:-1===this.state.checkedOrderDiscountId})]})]},"-1")]}),Object(y["jsx"])(h["r"],{className:"general-float-layout-footer-wrap",children:Object(y["jsxs"])(h["r"],{className:"general-float-layout-footer-content flex space-between p_l16 p_r16",children:[Object(y["jsx"])(u["d"],{className:"close-float-layout-btn layout-footer-two-btn weight-500",onClick:function(){e.closeFloatLayout("showSelectDiscountFloatLayout")},children:"\u53d6\u6d88"}),Object(y["jsx"])(u["d"],{className:"shadow-red-btn layout-footer-two-btn weight-500",onClick:function(){return e.handleDiscountSelected()},children:"\u786e\u5b9a"})]})})]}),Object(y["jsxs"])(u["j"],{isOpened:this.state.showSelectDiscountCouponFloatLayout,onClose:function(){e.closeFloatLayout("showSelectDiscountCouponFloatLayout")},className:"equity-float-layout radius-float-layout",children:[Object(y["jsx"])(h["r"],{className:"general-float-layout-title f_s18 text-black weight-500",children:"\u9009\u62e9\u4f18\u60e0\u5238"}),Object(y["jsxs"])(h["r"],{className:"general-float-layout-content flex-1 p_l16 p_r16 m_t16",children:[a.codeDiscounts&&a.codeDiscounts.map((function(t,a){return Object(y["jsx"])(p["a"],{dis:t,onClick:function(){return e.setState({checkedCodeDiscountId:t.discountCodeId})},hasChecked:!0,checked:e.state.checkedCodeDiscountId===t.discountCodeId},a)})),Object(y["jsx"])(p["a"],{dis:this.state.notUseDiscount,onClick:function(){return e.setState({checkedCodeDiscountId:e.state.notUseDiscount.discountCodeId})},hasChecked:!0,checked:this.state.checkedCodeDiscountId===this.state.notUseDiscount.discountCodeId},-1)]}),Object(y["jsx"])(h["r"],{className:"general-float-layout-footer-wrap",children:Object(y["jsxs"])(h["r"],{className:"general-float-layout-footer-content flex space-between p_l16 p_r16",children:[Object(y["jsx"])(u["d"],{className:"close-float-layout-btn layout-footer-two-btn weight-500",onClick:function(){e.closeFloatLayout("showSelectDiscountCouponFloatLayout")},children:"\u53d6\u6d88"}),Object(y["jsx"])(u["d"],{className:"shadow-red-btn layout-footer-two-btn weight-500",onClick:function(){return e.handleCodeDiscountSelected()},children:"\u786e\u5b9a"})]})})]}),Object(y["jsxs"])(u["r"],{isOpened:this.state.agreementModalShown,className:"agreement-content-modal",children:[Object(y["jsx"])(u["t"],{children:Object(y["jsxs"])(h["r"],{className:"agreement-content",children:[Object(y["jsx"])(h["r"],{className:"f_s16 weight-500 text-black text-center m_b24",children:o.title}),Object(y["jsx"])(h["j"],{nodes:o.detail})]})}),Object(y["jsx"])(u["s"],{children:Object(y["jsx"])(u["d"],{className:"agreement-modal-cancel",onClick:function(){e.setState({agreementModalShown:!1})},children:"\u5173\u95ed"})})]}),Object(y["jsxs"])(u["r"],{isOpened:this.state.noticeModal,className:"agreement-content-modal",children:[Object(y["jsx"])(u["t"],{children:Object(y["jsxs"])(h["r"],{className:"agreement-content",children:[Object(y["jsx"])(h["r"],{className:"f_s16 weight-500 text-black text-center m_b24",children:"\u8ba2\u7968\u670d\u52a1\u6761\u6b3e"}),Object(y["jsx"])(h["j"],{nodes:this.state.noticeContent})]})}),Object(y["jsxs"])(u["s"],{children:[Object(y["jsx"])(u["d"],{className:"agreement-modal-cancel",onClick:function(){e.setState({noticeModal:!1})},children:"\u53d6\u6d88"}),Object(y["jsxs"])(u["d"],{disabled:0!=this.state.noticeCountDown,className:"agreement-modal-sure",onClick:function(){return e.handleSubmitOrder(!0)},children:["\u786e\u8ba4\u9605\u8bfb",this.state.noticeCountDown>0?"(".concat(this.state.noticeCountDown,"S)"):""]})]})]}),Object(y["jsxs"])(u["r"],{isOpened:this.state.upTicketDescModal,className:"agreement-content-modal upticket-desc-modal",children:[Object(y["jsx"])(u["t"],{children:Object(y["jsxs"])(h["r"],{className:"agreement-content",children:[Object(y["jsx"])(h["r"],{className:"f_s16 weight-500 text-black text-center m_b24",children:"\u5347\u7ea7\u7968\u5ea7"}),Object(y["jsx"])(h["r"],{className:"f_s16 text-black",children:this.state.upgradeNotice||""})]})}),Object(y["jsxs"])(u["s"],{children:[Object(y["jsx"])(u["d"],{className:"link-btn",onClick:function(){e.setState({upTicketDescModal:!1})},children:"\u518d\u770b\u770b"}),Object(y["jsx"])(u["d"],{className:"agreement-modal-sure",onClick:function(){return e.handleSubmitOrder()},children:"\u786e\u8ba4\u5347\u7ea7"})]})]}),this.state.isRenderMessage?Object(y["jsx"])(u["q"],{}):null]})}}]),a}(l["Component"]),O={navigationBarTitleText:"\u8ba2\u5355\u786e\u8ba4",navigationBarBackgroundColor:"#fff",navigationBarTextStyle:"black"};Page(Object(s["createPageConfig"])(v,"pages/trading/product-confirm-page/index",{root:{cn:[]}},O||{})),t["default"]=v}},[[798,0,150,148,149,2,1,3]]]); 
 			}); 	require("pages/trading/product-confirm-page/index.js");
 		__wxRoute = 'pages/trading/add-on-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/trading/add-on-item/index.js';	define("pages/trading/add-on-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../sub-vendors"),(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[370],{720:function(e,t,a){},799:function(e,t,a){"use strict";a.r(t);var s=a(6),c=a(7),r=a(8),o=a(14),i=a(10),n=a(11),l=a(3),d=a(1),h=(a(720),a(41)),p=a(9),m=a(4),u=a(2),g=a.n(u),j=a(15),x=a.n(j),b=a(0);x.a.updateLocale("zh-cn",{weekdays:"\u5468\u65e5_\u5468\u4e00_\u5468\u4e8c_\u5468\u4e09_\u5468\u56db_\u5468\u4e94_\u5468\u516d".split("_"),weekdaysMin:"\u65e5_\u4e00_\u4e8c_\u4e09_\u56db_\u4e94_\u516d".split("_")});var N=function(e){Object(i["a"])(a,e);var t=Object(n["a"])(a);function a(e){var s;return Object(c["a"])(this,a),s=t.call(this,e),s.state={theShopDetail:{}},s.getPageData=s.getPageData.bind(Object(o["a"])(s)),s}return Object(r["a"])(a,[{key:"componentDidShow",value:function(){this.getPageData()}},{key:"gotoAddNotFeat",value:function(e){g.a.redirectTo({url:"/pages/trading/product-select-ticket-file/index?id="+e.parentProductId+"&eventId="+e.productId})}},{key:"gotoAddHaveFeat",value:function(e){var t=this;g.a.showLoading({title:""}),p["f"].seatUrl({productId:e.productId}).then((function(a){g.a.hideLoading(),a.status?g.a.redirectTo({url:"/pages/other-pages/picket-seats/picket-seats?src="+encodeURIComponent(a.data)+"&performId="+e.productId}):t.toggleToast(a.msg)}))}},{key:"getPageData",value:function(){var e=this;g.a.showLoading({title:""});var t=g.a.getStorageSync("addShopItem"),a=null;if(t){a=JSON.parse(t);var s={groupProductId:a.groupProductId,groupProductShowName:a.groupProductShowName,couponSpecId:a.cartGoods[0].specId,cartGoods:a.cartGoods[0].childGCartGood.map((function(e){return{productId:e.productId,specId:e.specId||"",goodsId:e.goodsId||"",storagePathName:e.storagePathName||""}}))};Object(h["tradeCartGroup"])(s).then((function(t){g.a.hideLoading(),t.status?e.setState({theShopDetail:t.data}):g.a.atMessage({type:"error",message:t.msg})}))}else g.a.hideLoading()}},{key:"timeFilter",value:function(e){return e&&x()(e).format("yyyy.MM.DD ddd HH:mm")||"--"}},{key:"render",value:function(){var e=this;return Object(b["jsxs"])(d["r"],{className:"add-shop-item-wrapper",children:[Object(b["jsxs"])(d["r"],{className:"the-shop-detail-content",children:[Object(b["jsx"])(d["r"],{className:"title",children:"\u5df2\u9009\u5546\u54c1"}),this.state.theShopDetail&&this.state.theShopDetail.selectProductGoods&&this.state.theShopDetail.selectProductGoods.length?this.state.theShopDetail.selectProductGoods.map((function(e){return Object(b["jsxs"])(d["r"],{className:"shop-item-wrap",children:[Object(b["jsxs"])(d["r"],{className:"shop-item-product-name-wrap f_s16 text-black weight-500",children:[e.parentName," - ",e.productName]}),Object(b["jsxs"])(d["r"],{className:"cart-normal m_t8",children:[Object(b["jsx"])(d["r"],{className:"m_r4 at-icon at-icon-clock f_s12 text-grey weight-500",value:"clock"}),Object(b["jsx"])(d["p"],{className:"f_s12 text-grey weight-500",children:e.eventStartTimeStr||""})]}),e.storageName?Object(b["jsxs"])(d["r"],{className:"cart-normal m_t8",children:[Object(b["jsx"])(d["r"],{className:"m_r4 at-icon at-icon-map-pin f_s12 text-grey",value:"clock"}),Object(b["jsx"])(d["p"],{className:"f_s12 text-grey weight-500",children:e.storageName})]}):null,e.cartGoods.map((function(e){return Object(b["jsxs"])(d["r"],{className:"spec-item-wrap flex m_t16",children:[Object(b["jsx"])(d["r"],{className:"flex-1 f_s14 text-black weight-500",children:e.storagePathName}),Object(b["jsxs"])(d["r"],{className:"text-red f_s14",children:["\uffe5 ",e.specPrice.toFixed(2)]})]})}))]})})):null]}),Object(b["jsxs"])(d["r"],{className:"other-shop-detail-wrap",children:[Object(b["jsx"])(d["r"],{className:"title title-orange",children:this.state.theShopDetail?this.state.theShopDetail.groupProductShowName:""}),this.state.theShopDetail&&this.state.theShopDetail.waitSelectProducts&&this.state.theShopDetail.waitSelectProducts.length?this.state.theShopDetail.waitSelectProducts.map((function(t){return Object(b["jsxs"])(d["r"],{className:"shop-item-wrap",children:[Object(b["jsxs"])(d["r"],{className:"shop-item-product-name-wrap f_s16 text-black weight-500",children:[t.parentName," - ",t.productName]}),Object(b["jsxs"])(d["r"],{className:"cart-normal m_t8",children:[Object(b["jsx"])(d["r"],{className:"m_r4 at-icon at-icon-clock f_s12 text-grey weight-500",value:"clock"}),Object(b["jsx"])(d["p"],{className:"f_s12 text-grey weight-500",children:t.eventStartTimeStr||""})]}),t.storageName?Object(b["jsxs"])(d["r"],{className:"cart-normal m_t8",children:[Object(b["jsx"])(d["r"],{className:"m_r4 at-icon at-icon-map-pin f_s12 text-grey",value:"clock"}),Object(b["jsx"])(d["p"],{className:"f_s12 text-grey weight-500",children:t.storageName})]}):null,t.cartProductSpecModels.map((function(a){return Object(b["jsxs"])(d["r"],{className:"spec-item-wrap flex m_t16",children:[Object(b["jsxs"])(d["r"],{className:"text-red f_s14 flex-1 p_r4",children:[Object(b["jsx"])(d["p"],{className:"weght-500 text-black m_r4",children:a.specName}),Object(b["jsxs"])(d["p"],{children:["\uffe5 ",a.specPrice.toFixed(2)," * ",a.goodCount,"\u5f20"]})]}),1==t.saleType?Object(b["jsx"])(m["d"],{className:"go-to-btn",onClick:function(){e.gotoAddNotFeat(t)},children:"\u53bb\u52a0\u8d2d"}):Object(b["jsx"])(m["d"],{className:"go-to-btn",onClick:function(){e.gotoAddHaveFeat(t)},children:"\u53bb\u9009\u5ea7"})]})}))]})})):null]}),Object(b["jsx"])(m["q"],{})]})}}]),a}(l["Component"]),f={navigationBarTitleText:"\u5957\u7ec4\u51d1\u5355",navigationBarBackgroundColor:"#fff",navigationBarTextStyle:"black",usingComponents:{}};Page(Object(s["createPageConfig"])(N,"pages/trading/add-on-item/index",{root:{cn:[]}},f||{})),t["default"]=N}},[[799,0,2,1,3]]]); 
 			}); 	require("pages/trading/add-on-item/index.js");
 		__wxRoute = 'pages/trading/content-detail/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/trading/content-detail/index.js';	define("pages/trading/content-detail/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
require("../sub-vendors"),(wx["webpackJsonp"]=wx["webpackJsonp"]||[]).push([[372],{721:function(t,e,a){},800:function(t,e,a){"use strict";a.r(e);var s=a(6),i=a(7),n=a(8),o=a(14),r=a(10),l=a(11),c=a(3),d=a(1),p=a(4),m=a(9),h=a(2),j=a.n(h),u=a(28),b=a.n(u),x=a(60),f=a(92),g=(a(721),a(0)),O=a(35),D=O.common,N=function(t){Object(r["a"])(a,t);var e=Object(l["a"])(a);function a(t){var s;return Object(i["a"])(this,a),s=e.call(this,t),s.state={isReminded:!1,buyInformModalVis:!1,type:"1",id:"",isOpened:!1,toastText:"",title:"",detail:"",initDown:!1,attrList:[],saleDay:"",serviceList:[],imgUrl:"",proDetail:{}},s.saleRemind=s.saleRemind.bind(Object(o["a"])(s)),s.getContentDetail=s.getContentDetail.bind(Object(o["a"])(s)),s}return Object(n["a"])(a,[{key:"componentDidMount",value:function(){this.getContentDetail()}},{key:"getContentDetail",value:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];this.setState({proDetail:{}}),j.a.showLoading({title:"\u52a0\u8f7d\u4e2d"});var a=j.a.getCurrentInstance().router.params;this.setState({type:a.type||"1",id:a.id||""},(function(){var a={itemId:t.state.id};j.a&&j.a.tgCode&&(a.promotionSource=j.a.tgCode),m["f"].getProDetailContent(a).then((function(a){if(a.status){var s=[];a.data.attrInfos&&a.data.attrInfos.length&&(s=a.data.attrInfos.map((function(t){return{label:t.attrName,value:t.attrValueMap?Object.values(t.attrValueMap).join("\u3001"):"-"}})),t.setState({attrList:s})),a.data.itemNotice&&!e&&t.setState({buyInformModalVis:!0}),t.setState({proDetail:a.data||{},title:a.data.itemName||"",detail:a.data.itemDetail?t.replaceRcihDetail(a.data.itemDetail):"",saleDay:a.data.saleStartDay+" - "+a.data.saleEndDay,serviceList:a.data.serviceList||[],imgUrl:a.data.itemImg||b.a}),a.data.saleStartCountDown&&a.data.saleStartCountDown>0?m["f"].interestHaveSet({productId:t.state.id}).then((function(e){j.a.hideLoading(),e.status&&e.data?t.setState({isReminded:!0}):e.status||t.setState({isOpened:!0,toastText:e.msg})})).catch((function(e){j.a.hideLoading(),t.setState({isOpened:!0,toastText:"\u7f51\u7edc\u9519\u8bef",initDown:!0})})):j.a.hideLoading()}else j.a.hideLoading(),t.setState({isOpened:!0,toastText:a.msg});t.setState({initDown:!0})})).catch((function(e){j.a.hideLoading(),t.setState({isOpened:!0,toastText:"\u7f51\u7edc\u9519\u8bef",initDown:!0})}))}))}},{key:"replaceRcihDetail",value:function(t){return t?t.replace(/\<img/gi,'<img class="rich-image" style="max-width:100%;display:block;height:auto;"').replace(/&nbsp;/g,"\xa0"):""}},{key:"getMaxWidth",value:function(){var t=0;return this.state.attrList.forEach((function(e){t=Math.max(e.label.length,t)})),14*t+8+"px"}},{key:"saleRemind",value:function(){var t=this;j.a.showLoading({title:""}),m["f"].interestAdd({parentProductId:this.state.id,productId:""}).then((function(e){j.a.hideLoading(),e.status?t.setState({isOpened:!0,toastText:t.state.isReminded?"\u53d6\u6d88\u63d0\u9192\u6210\u529f":"\u5df2\u6dfb\u52a0\u5f00\u552e\u63d0\u9192"},(function(){t.setState({isReminded:!t.state.isReminded})})):t.setState({isOpened:!0,toastText:e.msg})})).catch((function(){t.setState({isOpened:!0,toastText:"\u7f51\u7edc\u9519\u8bef"})}))}},{key:"returnPriceData",value:function(t,e){return!t&&0!==t||!e&&0!==e?t||0===t?Object(g["jsxs"])(d["p"],{className:"pro-detail-essential-information-content-price",children:["\xa5",t.toFixed(2)]}):e||0===e?Object(g["jsxs"])(d["p"],{className:"pro-detail-essential-information-content-price",children:["\xa5",e.toFixed(2)]}):Object(g["jsx"])(d["p"],{className:"pro-detail-essential-information-content-price"}):t==e?Object(g["jsxs"])(d["p"],{className:"pro-detail-essential-information-content-price",children:["\xa5",t.toFixed(2)]}):Object(g["jsxs"])(d["p"],{className:"pro-detail-essential-information-content-price",children:["\xa5",t.toFixed(2)," - \xa5",e.toFixed(2)]})}},{key:"componentDidShow",value:function(){this.state.proDetail&&this.state.proDetail.saleStartCountDown&&this.state.proDetail.saleStartCountDown>0&&this.getContentDetail(!0)}},{key:"componentDidHide",value:function(){}},{key:"render",value:function(){var t,e,a,s,i,n,o,r,l,c,m,h,u,b,O=this;return Object(g["jsxs"])(d["r"],{className:"pro-detail-wrap",style:"padding-top:".concat(j.a.getSystemInfoSync().statusBarHeight+45,"px;"),children:[Object(g["jsx"])(d["r"],{style:"\n            padding:".concat("0 15px",";\n            height:").concat(j.a.getSystemInfoSync().statusBarHeight+75,"px;\n            padding-top:").concat(j.a.getSystemInfoSync().statusBarHeight-5,"px;\n            background:").concat(D.linearBg,"\n          "),className:"index-header",children:Object(g["jsxs"])(d["r"],{className:"index-header-content",children:[Object(g["jsx"])(d["p"],{className:"at-icon at-icon-chevron-left",onClick:function(){j.a.navigateBack()}}),Object(g["jsx"])(d["p"],{children:"\u8d5b\u4e8b\u8d2d\u7968"}),Object(g["jsx"])(d["p"],{className:"at-icon at-icon-chevron-left",style:"opacity:0;"})]})}),this.state.initDown?Object(g["jsxs"])(d["r"],{className:"pro-detail-content-wrap",style:"height:calc(100vh - ".concat(j.a.getSystemInfoSync().statusBarHeight+45,"px);"),children:[Object(g["jsxs"])(d["r"],{className:"pro-detail-content",children:[Object(g["jsx"])(d["r"],{className:"pro-detail-essential-information",children:Object(g["jsxs"])(d["r"],{className:"pro-detail-essential-information-content",children:[Object(g["jsxs"])(d["r"],{className:"pro-detail-essential-information-content-img-title",children:[Object(g["jsx"])(d["r"],{style:"background-image:url(".concat(this.state.imgUrl,")"),className:"pro-detail-essential-information-content-img"}),Object(g["jsxs"])(d["r"],{className:"pro-detail-essential-information-content-title-wrap",children:[Object(g["jsx"])(d["p"],{className:"pro-detail-essential-information-content-title",children:this.state.proDetail.itemName}),Object(g["jsx"])(d["p"],{className:"pro-detail-essential-information-content-showTime",children:this.state.proDetail.eventStartTime||""}),this.returnPriceData(this.state.proDetail.minPrice,this.state.proDetail.maxPrice)]})]}),null!==(t=this.state)&&void 0!==t&&null!==(e=t.proDetail)&&void 0!==e&&e.storageInfo?Object(g["jsxs"])(d["r"],{className:"pro-detail-essential-information-content-address",children:[Object(g["jsxs"])(d["r"],{className:"pro-detail-essential-information-content-address-info",children:[Object(g["jsxs"])(d["r"],{className:"pro-detail-essential-information-content-address-info-top",children:[null!==(a=this.state)&&void 0!==a&&null!==(s=a.proDetail)&&void 0!==s&&null!==(i=s.storageInfo)&&void 0!==i&&i.storageCity?Object(g["jsxs"])(d["p"],{className:"address-info-city",children:[this.state.proDetail.storageInfo.storageCity," | "]}):null,Object(g["jsx"])(d["p"],{className:"address-info-storage",children:null===(n=this.state)||void 0===n||null===(o=n.proDetail)||void 0===o||null===(r=o.storageInfo)||void 0===r?void 0:r.storageName})]}),Object(g["jsx"])(d["p"],{className:"pro-detail-essential-information-content-address-info-bottom",children:(null===(l=this.state)||void 0===l||null===(c=l.proDetail)||void 0===c||null===(m=c.storageInfo)||void 0===m?void 0:m.storageAddress)||""})]}),this.state.proDetail.storageInfo.longitude&&this.state.proDetail.storageInfo.latitude?Object(g["jsxs"])(d["r"],{onClick:function(){j.a.openLocation({latitude:Number(O.state.proDetail.storageInfo.latitude),longitude:Number(O.state.proDetail.storageInfo.longitude),scale:16,name:O.state.proDetail.storageInfo?O.state.proDetail.storageInfo.storageName:"",address:O.state.proDetail.storageInfo.storageAddress||""})},className:"pro-detail-essential-information-content-address-icon",children:[Object(g["jsx"])(d["p"],{className:"iconfont icon-1-1"}),Object(g["jsx"])(d["p"],{children:"\u5730\u56fe"})]}):Object(g["jsx"])(d["r"],{className:"pro-detail-essential-information-content-address-icon"})]}):null,null!==(h=this.state.proDetail)&&void 0!==h&&h.serviceMap?Object(g["jsx"])(d["r"],{className:"service-map-wrap",children:Object(g["jsx"])(x["a"],{serviceMap:this.state.proDetail.serviceMap})}):null]})}),Object(g["jsxs"])(d["r"],{className:["pro-detail-descoption-wrap",this.state.isShowImg?"t-120":"t-0"].join(" "),children:[this.state.attrList&&this.state.attrList.length?Object(g["jsx"])(d["r"],{className:"pro-detail-descoption-remark-wrap",children:Object(g["jsxs"])(d["r"],{className:"pro-detail-descoption-remark",children:[Object(g["jsxs"])(d["r"],{className:"pro-detail-descoption-remark-title",children:[Object(g["jsx"])(d["r"],{className:"pro-detail-descoption-remark-title-by"}),Object(g["jsx"])(d["p"],{className:"pro-detail-descoption-remark-title-content",children:"\u57fa\u672c\u4fe1\u606f"}),Object(g["jsx"])(d["r"],{className:"pro-detail-descoption-remark-title-by"})]}),Object(g["jsx"])(d["r"],{className:"pro-detail-descoption-remark-content",children:this.state.attrList.map((function(t){return Object(g["jsxs"])(d["r"],{className:"pro-detail-descoption-remark-pro",children:[Object(g["jsx"])(d["r"],{style:"width:".concat(O.getMaxWidth()),children:t.label}),Object(g["jsx"])(d["r"],{className:"pro-detail-descoption-remark-pro-detail",children:t.value})]})}))})]})}):null,this.state.detail?Object(g["jsx"])(d["r"],{className:"pro-detail-descoption-remark-wrap",children:Object(g["jsxs"])(d["r"],{className:"pro-detail-descoption-remark",children:[Object(g["jsxs"])(d["r"],{className:"pro-detail-descoption-remark-title",children:[Object(g["jsx"])(d["r"],{className:"pro-detail-descoption-remark-title-by"}),Object(g["jsx"])(d["p"],{className:"pro-detail-descoption-remark-title-content",children:"\u9879\u76ee\u4ecb\u7ecd"}),Object(g["jsx"])(d["r"],{className:"pro-detail-descoption-remark-title-by"})]}),Object(g["jsx"])(d["r"],{className:"pro-detail-descoption-remark-content",children:Object(g["jsx"])("mp-html",{content:this.state.detail})})]})}):null]})]}),Object(g["jsxs"])(d["r"],{className:"detail-bottom-btn-wrap",children:[Object(g["jsxs"])(d["r"],{className:"detail-bottom-btn-left-wrap",children:[Object(g["jsxs"])(d["r"],{className:"detail-bottom-btn-left-item",onClick:function(){j.a.switchTab({url:"/pages/index/index"})},children:[Object(g["jsx"])(d["p"],{className:"iconfont icon-juxing3-2"}),Object(g["jsx"])(d["p"],{children:"\u9996\u9875"})]}),Object(g["jsxs"])(d["r"],{className:"detail-bottom-btn-left-item",onClick:function(){j.a.switchTab({url:"/pages/shopping-cart/index"})},children:[Object(g["jsx"])(d["p"],{className:"iconfont icon-juxing4-1"}),Object(g["jsx"])(d["p"],{children:"\u8d2d\u7269\u8f66"})]}),Object(g["jsxs"])(p["d"],{openType:"share",className:"detail-bottom-btn-left-share",children:[Object(g["jsx"])(d["p"],{className:"iconfont icon-juxing5-1"}),Object(g["jsx"])(d["p"],{children:"\u5206\u4eab"})]})]}),this.state.proDetail.saleStartCountDown&&this.state.proDetail.saleStartCountDown>900?this.state.isReminded?Object(g["jsx"])(p["d"],{onClick:this.saleRemind,type:"primary",className:"detail-bottom-btn",children:"\u53d6\u6d88\u5f00\u552e\u63d0\u9192"}):Object(g["jsx"])(p["d"],{onClick:this.saleRemind,type:"primary",className:"detail-bottom-btn",children:"\u5f00\u552e\u63d0\u9192"}):Object(g["jsx"])(p["d"],{disabled:this.state.proDetail.saleStartCountDown>0,onClick:function(){j.a.navigateTo({url:"/pages/trading/product-select-ticket-file/index?id="+O.state.id})},type:"primary",className:"detail-bottom-btn",children:"\u7acb\u5373\u8d2d\u4e70"})]}),this.state.proDetail.saleStartCountDown&&this.state.proDetail.saleStartCountDown>0?Object(g["jsx"])(d["r"],{className:"buy-inform-parent-wrap",children:Object(g["jsx"])(f["a"],{countDownDone:this.getContentDetail,saleStartCountDown:this.state.proDetail.saleStartCountDown,saleTime:this.state.proDetail.saleStartTime})}):null]}):null,Object(g["jsxs"])(p["r"],{className:"buy-inform-modal",isOpened:this.state.buyInformModalVis,children:[Object(g["jsx"])(d["r"],{className:"buy-inform-title",children:"\u8d2d\u7968\u987b\u77e5"}),Object(g["jsx"])(d["r"],{className:"buy-inform-content",children:null===(u=this.state)||void 0===u||null===(b=u.proDetail)||void 0===b?void 0:b.itemNotice}),Object(g["jsx"])(d["r"],{className:"buy-inform-btn",onClick:function(){O.setState({buyInformModalVis:!1})},children:"\u786e\u8ba4\u5e76\u77e5\u6089"})]}),Object(g["jsx"])(p["D"],{isOpened:this.state.isOpened,text:this.state.toastText})]})}}]),a}(c["Component"]),y={disableScroll:!0,navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES",usingComponents:{"mp-html":"../../../components/mp-html/mp-weixin/index"}};Page(Object(s["createPageConfig"])(N,"pages/trading/content-detail/index",{root:{cn:[]}},y||{})),e["default"]=N}},[[800,0,9,2,1,3]]]); 
 			}); 	require("pages/trading/content-detail/index.js");
 	