/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx15=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx15:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx15 || [];
function gz$gwx15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_1)return __WXML_GLOBAL__.ops_cached.$gwx15_1
__WXML_GLOBAL__.ops_cached.$gwx15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'赛事详情'])
Z([[7],[3,'showPage']])
Z([3,'main'])
Z([[6],[[7],[3,'detail']],[3,'money']])
Z([3,'mt_30r pl_30r pr_30r'])
Z([[6],[[7],[3,'detail']],[3,'group_data']])
Z([3,'match-item mb_20r'])
Z([3,'fs_28r lh_150p flex'])
Z([[6],[[7],[3,'item']],[3,'start_age']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'start_age']],[[6],[[7],[3,'item']],[3,'end_age']]])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'money']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'money']],[[6],[[7],[3,'item']],[3,'integral']]])
Z([3,'8'])
Z([[7],[3,'canEnroll']])
Z([3,'16'])
Z([3,'enroll'])
Z([3,'primary'])
Z([3,'180rpx'])
Z([3,'140rpx'])
Z([3,'138rpx'])
Z([3,'612rpx'])
Z([3,'720rpx'])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
Z([[7],[3,'showRegister']])
Z([[9],[[8],'icons',[[7],[3,'icons']]],[[8],'showShare',[[7],[3,'showShare']]]])
Z([3,'share'])
Z([a,[3,'https://wechat.fishfay.com/fila_kids_scan?to\x3dPtrMatchDetail\x26id\x3d'],[[6],[[7],[3,'detail']],[3,'id']],[3,'\x26share_uid\x3d'],[[7],[3,'uid']],[3,'\x26utm_source\x3d'],[[7],[3,'utm_source']]])
Z([[2,'||'],[[6],[[7],[3,'intro']],[3,'cover_img']],[[6],[[7],[3,'intro']],[3,'banner']]])
Z([[7],[3,'showPoster']])
Z([a,[[6],[[7],[3,'intro']],[3,'startTimeText']],[3,' — '],[[6],[[7],[3,'intro']],[3,'endTimeText']]])
Z([[6],[[7],[3,'detail']],[3,'address']])
Z([3,'扫码查看赛事详情'])
Z([[6],[[7],[3,'detail']],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_1);return __WXML_GLOBAL__.ops_cached.$gwx15_1
}
function gz$gwx15_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_2)return __WXML_GLOBAL__.ops_cached.$gwx15_2
__WXML_GLOBAL__.ops_cached.$gwx15_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'FILAKIDS CLUB'])
Z([3,'main page-safe-bottom'])
Z([[7],[3,'topH']])
Z([3,'https://img.fishfay.com/fila_kids_club/assets/tennis.267771aaa72840bc639a29453a54dce2.png'])
Z([3,'onTabChange'])
Z([[7],[3,'tabActive']])
Z([[7],[3,'tabs']])
Z([3,'tabs-content'])
Z(z[7])
Z([[7],[3,'matchContent']])
Z([3,'game-section'])
Z([[8],'wxParseData',[[6],[[7],[3,'matchContent']],[3,'nodes']]])
Z([3,'wxParse'])
Z([3,'tab-panel'])
Z([[2,'!=='],[[7],[3,'tabActive']],[1,'list']])
Z([3,'#fff'])
Z([3,'onFilterChange'])
Z([[7],[3,'gameFilter']])
Z([[6],[[7],[3,'game']],[3,'params']])
Z([[2,'+'],[[7],[3,'topH']],[[2,'*'],[1,40],[[7],[3,'ratio']]]])
Z([[6],[[7],[3,'game']],[3,'list']])
Z([3,'id'])
Z([3,'toDeatil'])
Z([3,'mt_30r'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'item']])
Z([[7],[3,'matchInfos']])
Z([[2,'||'],[[6],[[7],[3,'matchInfos']],[3,'listImgUrl']],[[7],[3,'match_bg']]])
Z([a,[[6],[[7],[3,'item']],[3,'startTimeText']],[3,'  |  '],[[6],[[7],[3,'item']],[3,'city']],[3,' · '],[[6],[[7],[3,'item']],[3,'club']]])
Z([[6],[[7],[3,'item']],[3,'ended']])
Z([[6],[[7],[3,'item']],[3,'group_text']])
Z([[6],[[7],[3,'item']],[3,'flag']])
Z([a,z[28][3],z[28][4],[[6],[[7],[3,'item']],[3,'scale']]])
Z([[10],[[7],[3,'game']]])
Z([3,'more'])
Z([[7],[3,'reviewItems']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_2);return __WXML_GLOBAL__.ops_cached.$gwx15_2
}
function gz$gwx15_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_3)return __WXML_GLOBAL__.ops_cached.$gwx15_3
__WXML_GLOBAL__.ops_cached.$gwx15_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'报名详情'])
Z([3,'main result page-safe-bottom'])
Z([[2,'==='],[[7],[3,'showPage']],[1,true]])
Z([3,'pt_32r pb_32r pl_32r pr_32r'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'quitInfo']],[3,'thisflag']],[[6],[[7],[3,'EXIT_AUDIT_STATE']],[3,'APPROVED']]],[[2,'==='],[[6],[[7],[3,'quitInfo']],[3,'thisflag']],[[6],[[7],[3,'EXIT_AUDIT_STATE']],[3,'REVIEW']]]])
Z([[6],[[7],[3,'quitInfo']],[3,'examine_time']])
Z([[6],[[7],[3,'quitInfo']],[3,'integral_num']])
Z([[2,'!'],[[7],[3,'success']]])
Z([[7],[3,'couponVisable']])
Z([3,'10'])
Z(z[9])
Z([3,'quit'])
Z([3,'primary'])
Z([3,'14'])
Z([3,'toMatch'])
Z(z[12])
Z([[2,'==='],[[7],[3,'showPage']],[1,false]])
Z([3,'fail'])
})(__WXML_GLOBAL__.ops_cached.$gwx15_3);return __WXML_GLOBAL__.ops_cached.$gwx15_3
}
__WXML_GLOBAL__.ops_set.$gwx15=z;
__WXML_GLOBAL__.ops_init.$gwx15=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/ptr/match/index.wxml','/template/wxParse/wxParse.wxml','/template/fail.wxml','/template/share.wxml','/template/poster.wxml','./pages/ptr/overview/index.wxml','/template/more.wxml','./pages/ptr/result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
_ai(oB,x[2],e_,x[0],2,2)
_ai(oB,x[3],e_,x[0],3,2)
_ai(oB,x[4],e_,x[0],4,2)
var oD=_n('navbar')
_rz(z,oD,'title',0,e,s,gg)
_(r,oD)
var xC=_v()
_(r,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',2,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,3,e,s,gg)){cF.wxVkey=1
}
var hG=_n('section-title')
_(fE,hG)
var oH=_n('view')
_rz(z,oH,'class',4,e,s,gg)
var cI=_n('section-title')
_(oH,cI)
var oJ=_v()
_(oH,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_n('view')
_rz(z,oP,'class',6,tM,aL,gg)
var xQ=_n('view')
_rz(z,xQ,'class',7,tM,aL,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,8,tM,aL,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,9,tM,aL,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(oP,xQ)
var cT=_n('view')
_rz(z,cT,'class',10,tM,aL,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,11,tM,aL,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,12,tM,aL,gg)){oV.wxVkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
_(oP,cT)
_(eN,oP)
return eN
}
oJ.wxXCkey=2
_2z(z,5,lK,e,s,gg,oJ,'item','index','')
_(fE,oH)
var cW=_n('section-title')
_(fE,cW)
cF.wxXCkey=1
_(xC,fE)
var oX=_n('footer-bar')
var lY=_n('van-row')
var t1=_n('van-col')
_rz(z,t1,'span',13,e,s,gg)
_(lY,t1)
var aZ=_v()
_(lY,aZ)
if(_oz(z,14,e,s,gg)){aZ.wxVkey=1
var e2=_n('van-col')
_rz(z,e2,'span',15,e,s,gg)
var b3=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',16,'type',1],[],e,s,gg)
_(e2,b3)
_(aZ,e2)
}
aZ.wxXCkey=1
aZ.wxXCkey=3
_(oX,lY)
_(xC,oX)
var o4=_mz(z,'movable-float',['bottom',18,'height',1,'width',2,'x',3,'y',4],[],e,s,gg)
_(xC,o4)
}
else if(_oz(z,23,e,s,gg)){xC.wxVkey=2
var x5=_v()
_(xC,x5)
var o6=_oz(z,24,e,s,gg)
var f7=_gd(x[0],o6,e_,d_)
if(f7){
var c8={}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[0],8,47)
}
var h9=_n('register-dialog')
_rz(z,h9,'showRegister',25,e,s,gg)
_(r,h9)
var o0=_v()
_(r,o0)
var cAB=_oz(z,27,e,s,gg)
var oBB=_gd(x[0],cAB,e_,d_)
if(oBB){
var lCB=_1z(z,26,e,s,gg) || {}
var cur_globalf=gg.f
o0.wxXCkey=3
oBB(lCB,lCB,o0,gg)
gg.f=cur_globalf
}
else _w(cAB,x[0],12,14)
var aDB=_mz(z,'poster-popup',['code',28,'image',1,'show',2,'text1',3,'text2',4,'tip',5,'title',6],[],e,s,gg)
aDB.rawAttr={"model:show":"{{showPoster}}",};_(r,aDB)
xC.wxXCkey=1
xC.wxXCkey=3
oB.pop()
oB.pop()
oB.pop()
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3],x[4]],ic:[]}
d_[x[5]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx15_2()
var eFB=e_[x[5]].i
_ai(eFB,x[1],e_,x[5],1,1)
_ai(eFB,x[2],e_,x[5],2,2)
_ai(eFB,x[6],e_,x[5],3,2)
var bGB=_n('navbar')
_rz(z,bGB,'title',0,e,s,gg)
_(r,bGB)
var oHB=_n('view')
_rz(z,oHB,'class',1,e,s,gg)
var xIB=_n('van-sticky')
_rz(z,xIB,'offsetTop',2,e,s,gg)
var oJB=_mz(z,'activity-tabs',['bgIcon',3,'bind:change',1,'active',2,'tabs',3],[],e,s,gg)
oJB.rawAttr={"model:active":"{{tabActive}}",};_(xIB,oJB)
_(oHB,xIB)
var fKB=_mz(z,'view',['class',7,'id',1],[],e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,9,e,s,gg)){cLB.wxVkey=1
var hMB=_n('view')
_rz(z,hMB,'class',10,e,s,gg)
var oNB=_n('section-title')
_(hMB,oNB)
var cOB=_v()
_(hMB,cOB)
var oPB=_oz(z,12,e,s,gg)
var lQB=_gd(x[5],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[5],5,1140)
_(cLB,hMB)
}
var tSB=_mz(z,'view',['class',13,'hidden',1],[],e,s,gg)
var eTB=_mz(z,'filter-bar',['sticky',-1,'background',15,'bind:change',1,'configs',2,'defaultValues',3,'offsetTop',4],[],e,s,gg)
_(tSB,eTB)
var bUB=_v()
_(tSB,bUB)
var oVB=function(oXB,xWB,fYB,gg){
var h1B=_mz(z,'view',['bind:tap',22,'class',1,'data-id',2,'data-item',3,'data-match-infos',4],[],oXB,xWB,gg)
var o2B=_mz(z,'match-card',['bg',27,'desc',1,'ended',2,'subTitle',3,'tag',4,'title',5],[],oXB,xWB,gg)
_(h1B,o2B)
_(fYB,h1B)
return fYB
}
bUB.wxXCkey=4
_2z(z,20,oVB,e,s,gg,bUB,'item','index','id')
var c3B=_v()
_(tSB,c3B)
var o4B=_oz(z,34,e,s,gg)
var l5B=_gd(x[5],o4B,e_,d_)
if(l5B){
var a6B=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
c3B.wxXCkey=3
l5B(a6B,a6B,c3B,gg)
gg.f=cur_globalf
}
else _w(o4B,x[5],5,1917)
_(fKB,tSB)
var t7B=_n('custom-module')
_rz(z,t7B,'content',35,e,s,gg)
_(fKB,t7B)
cLB.wxXCkey=1
cLB.wxXCkey=3
_(oHB,fKB)
_(r,oHB)
eFB.pop()
eFB.pop()
eFB.pop()
return r
}
e_[x[5]]={f:m1,j:[],i:[],ti:[x[1],x[2],x[6]],ic:[]}
d_[x[7]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx15_3()
var b9B=e_[x[7]].i
_ai(b9B,x[2],e_,x[7],1,1)
var o0B=_n('navbar')
_rz(z,o0B,'title',0,e,s,gg)
_(r,o0B)
var xAC=_n('view')
_rz(z,xAC,'class',1,e,s,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,2,e,s,gg)){oBC.wxVkey=1
var cDC=_n('view')
_rz(z,cDC,'class',3,e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,4,e,s,gg)){hEC.wxVkey=1
var cGC=_v()
_(hEC,cGC)
if(_oz(z,5,e,s,gg)){cGC.wxVkey=1
}
var oHC=_v()
_(hEC,oHC)
if(_oz(z,6,e,s,gg)){oHC.wxVkey=1
}
cGC.wxXCkey=1
oHC.wxXCkey=1
}
var oFC=_v()
_(cDC,oFC)
if(_oz(z,7,e,s,gg)){oFC.wxVkey=1
var lIC=_n('section-title')
_(oFC,lIC)
}
hEC.wxXCkey=1
oFC.wxXCkey=1
oFC.wxXCkey=3
_(oBC,cDC)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,8,e,s,gg)){fCC.wxVkey=1
}
var aJC=_n('footer-bar')
var tKC=_n('van-row')
_rz(z,tKC,'gutter',9,e,s,gg)
var eLC=_n('van-col')
_rz(z,eLC,'span',10,e,s,gg)
var bMC=_mz(z,'van-button',['block',-1,'plain',-1,'square',-1,'bind:click',11,'type',1],[],e,s,gg)
_(eLC,bMC)
_(tKC,eLC)
var oNC=_n('van-col')
_rz(z,oNC,'span',13,e,s,gg)
var xOC=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',14,'type',1],[],e,s,gg)
_(oNC,xOC)
_(tKC,oNC)
_(aJC,tKC)
_(oBC,aJC)
fCC.wxXCkey=1
}
else if(_oz(z,16,e,s,gg)){oBC.wxVkey=2
var oPC=_v()
_(oBC,oPC)
var fQC=_oz(z,17,e,s,gg)
var cRC=_gd(x[7],fQC,e_,d_)
if(cRC){
var hSC={}
var cur_globalf=gg.f
oPC.wxXCkey=3
cRC(hSC,hSC,oPC,gg)
gg.f=cur_globalf
}
else _w(fQC,x[7],3,2613)
}
oBC.wxXCkey=1
oBC.wxXCkey=3
_(r,xAC)
b9B.pop()
return r
}
e_[x[7]]={f:m2,j:[],i:[],ti:[x[2]],ic:[]}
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
	__wxAppCode__['pages/ptr/match/index.json'] = {"navigationBarTitleText":"赛事详情","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ptr/match/index.wxml'] = [$gwx15, './pages/ptr/match/index.wxml'];else __wxAppCode__['pages/ptr/match/index.wxml'] = $gwx15( './pages/ptr/match/index.wxml' );
		__wxAppCode__['pages/ptr/overview/index.json'] = {"navigationBarTitleText":"赛事概览","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ptr/overview/index.wxml'] = [$gwx15, './pages/ptr/overview/index.wxml'];else __wxAppCode__['pages/ptr/overview/index.wxml'] = $gwx15( './pages/ptr/overview/index.wxml' );
		__wxAppCode__['pages/ptr/result/index.json'] = {"navigationBarTitleText":"报名参赛","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/ptr/result/index.wxml'] = [$gwx15, './pages/ptr/result/index.wxml'];else __wxAppCode__['pages/ptr/result/index.wxml'] = $gwx15( './pages/ptr/result/index.wxml' );
	
	__wxRoute = 'pages/ptr/overview/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/ptr/overview/index.js';	define("pages/ptr/overview/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[7281],{70470:(t,e,a)=>{"use strict";var n=a(19193),r=n(a(98896)),i=n(a(80843)),s=n(a(70050)),o=n(a(40516));function c(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),a.push.apply(a,n)}return a}function u(t){for(var e=1;e<arguments.length;e++){var a=null!=arguments[e]?arguments[e]:{};e%2?c(Object(a),!0).forEach((function(e){(0,i.default)(t,e,a[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):c(Object(a)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(a,e))}))}return t}a(68406);var l=getApp(),p=l.globalData,f=p.icons,d=p.topH,m=p.ratio,g=p.PAGE_MODULES,h=a(34282).post,v=a(41038),b=a(44548),w=a(45770).MATCH_STATE,x=a(23939).checkAndToRegistered,D=a(12328),k=a(9092).utmEvent,O="/gatepath/wechat.club.ptr.getGameClassList";Page({data:{icons:f,topH:d,ratio:m,tabActive:"intro",tabs:[{name:"intro",title:"赛事概览"},{name:"list",title:"赛事列表"},{name:"review",title:"赛事回顾"}],pageTitle:"赛事概览",showPage:null,intro:null,notice:null,game:{loading:!1,more:null,limit:10,page:1,list:[],params:{area:0,city:0,scale:0,status:0}},gameFilter:[{prop:"area",title:"赛区",options:[{id:0,name:"全部",alias:"全部赛区"}]},{prop:"city",title:"城市",options:[{id:0,name:"全部",alias:"全部城市"}]},{prop:"scale",title:"级别",options:[{id:0,name:"全部",alias:"全部级别"}]},{prop:"status",title:"状态",options:[{id:0,name:"全部",alias:"全部状态"}]}],picker:{show:!1,target:null,filter:null,data:[]},scrollTop:0,bannerItems:null,reviewItems:null,match_bg:a(15551)},onPageScroll:function(t){var e=t.scrollTop;this.setData({scrollTop:e})},onTabChange:function(t){var e=t.detail.name;wx.pageScrollTo({selector:"#tabs-content",offsetTop:-d-50}),this.setData({tabActive:e})},onFilterChange:function(t){this.setData({"game.params":t.detail.model}),this.getGameList()},getFilters:function(){var t=this;return(0,o.default)(r.default.mark((function e(){var a,n,i,o,c,u,l;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,h({url:"/gatepath/wechat.club.ptr.getFilters"});case 2:if(a=e.sent,n=a.data,i=n.status,o=n.data,1===i&&o){e.next=8;break}return e.abrupt("return");case 8:c=t.data.gameFilter,u=function(t){var e,a=c.find((function(e){return e.prop===t}));if(!a)return"continue";var n=o[t].map((function(t){return{id:t,name:t}}));(e=a.options).push.apply(e,(0,s.default)(n))},e.t0=r.default.keys(o);case 11:if((e.t1=e.t0()).done){e.next=18;break}if(l=e.t1.value,"continue"!==u(l)){e.next=16;break}return e.abrupt("continue",11);case 16:e.next=11;break;case 18:t.setData({gameFilter:c});case 19:case"end":return e.stop()}}),e)})))()},getGameList:function(){var t=arguments,e=this;return(0,o.default)(r.default.mark((function a(){var n,i,o,c,l,p,f,d,m,g,x,D,k,P;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=t.length>0&&void 0!==t[0]?t[0]:1,i=e.data.game,o=i.loading,c=i.more,l=i.limit,p=i.params,!(o||1!==n&&!1===c)){a.next=4;break}return a.abrupt("return");case 4:return e.setData({"game.loading":!0}),f=b.pickBy(p,(function(t){return 0!==t})),a.next=8,h({url:O,loading:1===n,data:u(u({},f),{},{pageSize:l,page:n})});case 8:d=a.sent,m=d.data,g=m.status,x=m.data,1===g&&x&&(D=l*n<x.total,k=x.group.map((function(t){return u(u({},t),{},{ended:![w.SIGN_UP,w.IN_PLAY].includes(t.flag),startTimeText:v(t.start_time).format("YYYY.MM")})})),P=1===n?k:[].concat((0,s.default)(e.data.game.list),(0,s.default)(k)),e.setData({"game.list":P,"game.page":n,"game.more":D})),e.setData({"game.loading":!1});case 14:case"end":return a.stop()}}),a)})))()},getGameIntro:function(){var t=this;return(0,o.default)(r.default.mark((function e(){var a,n,i,s;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,h({url:"/gatepath/wechat.club.ptr.detail",loading:!0,success:function(){return t.setData({showPage:!0})},fail:function(){return t.setData({showPage:!1})}});case 2:a=e.sent,n=a.data,i=n.status,s=n.data,1===i&&(D.wxParse("matchContent","html",s.match_content,t,0),t.setData({intro:s}));case 7:case"end":return e.stop()}}),e)})))()},loadReview:function(t,e){var a=this;return(0,o.default)(r.default.mark((function n(){var i,s,o,c,u,l,p,f;return r.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,h({url:g,data:{id:0,alias:t}});case 2:if(i=n.sent,s=i.data,o=s.status,c=s.data,1===o)if(1==e)a.setData({reviewItems:c.items});else if(2==e){for(l in u={},c.items)f=c.items[l],"match-bg"==(null===(p=f.component)||void 0===p?void 0:p.id)&&(u.listImgUrl=f.data[0].imgUrl);a.setData({matchInfos:u})}case 7:case"end":return n.stop()}}),n)})))()},gameReview:function(){this.loadReview("ptr_review",1)},getGamePage:function(){this.loadReview("ptrMatch",2)},reload:function(){this.getGameIntro(),this.gameReview(),this.getGamePage(),this.getFilters(),this.getGameList()},toDeatil:function(t){return(0,o.default)(r.default.mark((function e(){var a,n,i;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,x();case 2:if(e.sent){e.next=4;break}return e.abrupt("return");case 4:a=t.currentTarget.dataset.id,n=t.currentTarget.dataset.item,i={utm_source:a,utm_source_name:" ".concat(n.city,"站 · ").concat(n.scale)},k(l,i),wx.navigateTo({url:"/pages/ptr/match/index?id=".concat(a)});case 9:case"end":return e.stop()}}),e)})))()},onLoad:function(t){var e=t.active;e&&this.setData({tabActive:e}),this.reload()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){"list"===this.data.tabActive&&this.getGameList(this.data.game.page+1)},onShareAppMessage:function(){var t=this.data.intro;return{title:t.title,desc:t.match_time,imageUrl:t.cover_img,path:"/pages/ptr/overview/index"}}})},68406:(t,e,a)=>{"use strict";a.r(e)},15551:(t,e,a)=>{t.exports=a.p+"assets/match-bg.6ae4b6180ed9cea06e95d30c76534d29.png"}},t=>{t.O(0,[1216,9351],(()=>(70470,t(t.s=70470)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/ptr/overview/index.js");
 		__wxRoute = 'pages/ptr/match/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/ptr/match/index.js';	define("pages/ptr/match/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[6831],{39397:(t,e,a)=>{var n=a(19193),r=n(a(98896)),o=n(a(40516));a(49853);var s=getApp().globalData,i=s.icons,u=s.GET_USERINFO_URL,c=s.utm_obj,l=a(34282).post,d=a(41038),f=a(84640).toMatchDetail,h=a(45770).MATCH_STATE;Page({data:{icons:i,showPage:null,showRegister:!1,detail:null,mobilephone:"",canEnroll:!1,intro:{}},loadCenter:function(){var t=this;return(0,o.default)(r.default.mark((function e(){var a,n,o,s,i,c;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,l({url:u,data:{},loading:!0,success:function(){return t.setData({showPage:!0})},fail:function(){return t.setData({showPage:!1})}});case 2:a=e.sent,n=a.data,o=n.status,s=n.data,1===o&&t.setData({mobilephone:null===(i=s.user_info)||void 0===i?void 0:i.mobilephone,uid:null===(c=s.user_info)||void 0===c?void 0:c.uid});case 7:case"end":return e.stop()}}),e)})))()},onShareShow:function(){this.setData({showShare:!0})},onShareHide:function(){this.setData({showShare:!1})},onPosterCreate:function(){var t=this;return(0,o.default)(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.setData({showShare:!1,showPoster:!0});case 1:case"end":return e.stop()}}),e)})))()},onPosterShow:function(){this.setData({showPoster:!0})},onPosterClose:function(){this.setData({showPoster:!1})},toRegister:function(){this.setData({showRegister:!0})},getDetail:function(){var t=this;return(0,o.default)(r.default.mark((function e(){var a,n,o,s,i,u;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,l({url:"/gatepath/wechat.club.ptr.getGameClassDetail",loading:!0,data:{classid:t.data.id},success:function(){return t.setData({showPage:!0})},fail:function(){return t.setData({showPage:!1})}});case 2:a=e.sent,n=a.data,o=n.status,s=n.data,1===o&&(i=0,s.startTimeText=d(s.start_time).format("YYYY年MM月DD日 HH:mm"),s.endTimeText=d(s.end_time).format("YYYY年MM月DD日 HH:mm"),s.sign_time=d(s.sign_time).format("YYYY年MM月DD日 HH:mm"),u=s.flag===h.SIGN_UP,s.group_data.map((function(t){return i=parseInt(i)+parseInt(t.sign_num),t.start_time=d(t.start_time).format("YYYY年MM月DD日 HH:mm"),i})),s.count_num=i,t.setData({detail:s,groupData:s.group_data,canEnroll:u})),t.getGameIntro();case 8:case"end":return e.stop()}}),e)})))()},getGameIntro:function(){var t=this;return(0,o.default)(r.default.mark((function e(){var a,n,o,s,i;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data.detail,e.next=3,l({url:"/gatepath/wechat.club.ptr.detail"});case 3:n=e.sent,o=n.data,s=o.status,i=o.data,1===s&&(i.startTimeText=d(a.start_time).format("YYYY/MM/DD HH:mm"),i.endTimeText=d(a.end_time).format("YYYY/MM/DD HH:mm"),console.log("🚀 ~ file: index.js:113 ~ getGameIntro ~ data:",i),t.setData({intro:i}));case 8:case"end":return e.stop()}}),e)})))()},enroll:function(){var t=this;return(0,o.default)(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.data.mobilephone){e.next=3;break}return t.toRegister(),e.abrupt("return");case 3:f(t.data.id);case 4:case"end":return e.stop()}}),e)})))()},toResult:function(t){return(0,o.default)(r.default.mark((function e(){var a;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a=t.currentTarget.dataset.item.enrollId,wx.navigateTo({url:"/pages/ptr/result/index?enrollId="+a});case 2:case"end":return e.stop()}}),e)})))()},reload:function(){var t=this;return(0,o.default)(r.default.mark((function e(){var a;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.loadCenter(),t.getDetail(),a=c[2].utm_source,t.setData({utm_source:a});case 4:case"end":return e.stop()}}),e)})))()},onLoad:function(t){var e=t.id;this.setData({id:e})},onReady:function(){},onShow:function(){this.reload()},onHide:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){var t=this.data.detail,e=t.id;return{title:t.title,desc:t.startTimeText+" - "+t.endTimeText,imageUrl:t.image,path:"/pages/ptr/match/index?id="+e}}})},49853:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(39397,t(t.s=39397)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/ptr/match/index.js");
 		__wxRoute = 'pages/ptr/result/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/ptr/result/index.js';	define("pages/ptr/result/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[2296],{90896:(t,a,e)=>{var n=e(19193),o=n(e(98896)),u=n(e(40516));e(81445);var r=getApp().globalData.icons,i=e(34282).post,s=e(41038),l=e(84640).toResult,c=e(45770),d=c.MY_MATCH_STATE,f=c.MY_MATCH_STATE_NAME,p=c.EXIT_AUDIT_STATE,g=c.EXIT_AUDIT_STATE_NAME,h="/gatepath/wechat.club.ptr.getMyEnrollDetail";Page({data:{icons:r,id:"",showPage:null,detail:null,couponData:null,couponVisable:!1,quitInfo:null,quitButtonText:"",EXIT_AUDIT_STATE:p},getDetail:function(){var t=arguments,a=this;return(0,u.default)(o.default.mark((function e(){var n,u,r,l,c;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=!(t.length>0&&void 0!==t[0])||t[0],e.next=3,i({url:h,loading:n,data:{enrollId:a.data.enrollId},success:function(){return a.setData({showPage:!0})},fail:function(){return a.setData({showPage:!1})}});case 3:u=e.sent,r=u.data,l=r.status,c=r.data,1===l&&(c.starttime=s(c.starttime).format("YYYY/MM/DD"),c.endtime=s(c.endtime).format("YYYY/MM/DD"),a.setData({detail:c}));case 8:case"end":return e.stop()}}),e)})))()},getCouponData:function(){var t=this;return(0,u.default)(o.default.mark((function a(){var e,n,u,r;return o.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,i({url:"/gatepath/wechat.club.ptr.getGameRewardRuleDetail",data:{enrollCode:t.data.detail.signcode}});case 2:e=a.sent,n=e.data,u=n.status,r=n.data,1===u&&(r.canReceive=!r.coupon_start_date,t.setData({couponData:r}));case 7:case"end":return a.stop()}}),a)})))()},getQuitInfo:function(){var t=this;return(0,u.default)(o.default.mark((function a(){var e,n,u,r;return o.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,i({url:"/gatepath/wechat.club.ptr.getExitGameSignFlag",loading:!0,data:{enrollId:t.data.enrollId}});case 2:e=a.sent,n=e.data,u=n.status,r=n.data,1===u&&t.setData({quitInfo:r});case 7:case"end":return a.stop()}}),a)})))()},setQuitButtonText:function(){var t,a=this.data,e=a.detail,n=a.quitInfo;e.setflag===d.UNPAY?t="去支付":e.setflag===d.SUCCESS?(t="退赛",n&&n.thisflag?t+=g[n.thisflag]:t="申请"+t):t=f[e.setflag],this.setData({quitButtonText:t})},receiveCoupon:function(){var t=this;return(0,u.default)(o.default.mark((function a(){var e,n,u,r;return o.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,i({url:"/gatepath/wechat.club.ptr.userClaimCoupon",loading:!0,data:{couponId:t.data.couponData.coupon_id,enrollCode:t.data.detail.signcode}});case 2:e=a.sent,n=e.data,u=n.status,r=n.msg,1===u?(wx.showToast({title:"领取成功",icon:"none"}),t.getCouponData()):wx.showToast({title:r||"网络忙，请重试",icon:"none",duration:3e3});case 7:case"end":return a.stop()}}),a)})))()},toCouponList:function(){wx.navigateTo({url:"/pages/my/coupon/index"})},reload:function(){var t=this;return(0,u.default)(o.default.mark((function a(){var e,n,u,r;return o.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,Promise.all([t.getDetail(),t.getQuitInfo()]);case 2:return a.next=4,t.getCouponData();case 4:e=t.data,n=e.detail,u=e.couponData,r=e.quitInfo,!u||u.canReceive&&(n.setflag!==d.SUCCESS||r.thisflag)||t.setData({couponVisable:!0}),t.setQuitButtonText();case 7:case"end":return a.stop()}}),a)})))()},quit:function(){var t=this;return(0,u.default)(o.default.mark((function a(){var e,n,u;return o.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e=t.data,n=e.detail,u=e.quitInfo,!([d.EXIT,d.CANCEL].includes(n.setflag)||u&&u.thisflag===p.REVIEW)){a.next=3;break}return a.abrupt("return");case 3:l(t.data.detail.signcode);case 4:case"end":return a.stop()}}),a)})))()},toMatch:function(){wx.navigateTo({url:"/pages/ptr/match/index?id="+this.data.detail.gameid})},onLoad:function(t){var a=t.enrollId;this.setData({enrollId:a})},onShow:function(){this.reload()},onReady:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}})},81445:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(90896,t(t.s=90896)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/ptr/result/index.js");
 	