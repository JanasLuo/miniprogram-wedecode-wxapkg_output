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
Z([[7],[3,'showToast']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_1);return __WXML_GLOBAL__.ops_cached.$gwx15_1
}
function gz$gwx15_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_2)return __WXML_GLOBAL__.ops_cached.$gwx15_2
__WXML_GLOBAL__.ops_cached.$gwx15_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_2);return __WXML_GLOBAL__.ops_cached.$gwx15_2
}
function gz$gwx15_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_3)return __WXML_GLOBAL__.ops_cached.$gwx15_3
__WXML_GLOBAL__.ops_cached.$gwx15_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_3);return __WXML_GLOBAL__.ops_cached.$gwx15_3
}
function gz$gwx15_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_4)return __WXML_GLOBAL__.ops_cached.$gwx15_4
__WXML_GLOBAL__.ops_cached.$gwx15_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPromotion']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_4);return __WXML_GLOBAL__.ops_cached.$gwx15_4
}
function gz$gwx15_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_5)return __WXML_GLOBAL__.ops_cached.$gwx15_5
__WXML_GLOBAL__.ops_cached.$gwx15_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'voucherStatus']])
Z([[7],[3,'couponList']])
Z([[7],[3,'index']])
Z([3,'voucher-content-wraper'])
Z([3,'viewCouponDetail(item.jmpUrl)'])
Z([3,'voucher-content-wraper-left'])
Z([[6],[[7],[3,'item']],[3,'discountAmount']])
Z([3,'viewShopDetail(item.closestShopId, item.channel)'])
Z([3,'voucher-content-wraper-right'])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[6],[[7],[3,'item']],[3,'fullCutAmount']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'beginTime']],[[6],[[7],[3,'item']],[3,'endTime']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_5);return __WXML_GLOBAL__.ops_cached.$gwx15_5
}
function gz$gwx15_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_6)return __WXML_GLOBAL__.ops_cached.$gwx15_6
__WXML_GLOBAL__.ops_cached.$gwx15_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_6);return __WXML_GLOBAL__.ops_cached.$gwx15_6
}
function gz$gwx15_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_7)return __WXML_GLOBAL__.ops_cached.$gwx15_7
__WXML_GLOBAL__.ops_cached.$gwx15_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_7);return __WXML_GLOBAL__.ops_cached.$gwx15_7
}
function gz$gwx15_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_8)return __WXML_GLOBAL__.ops_cached.$gwx15_8
__WXML_GLOBAL__.ops_cached.$gwx15_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[7],[3,'totalPrice']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_8);return __WXML_GLOBAL__.ops_cached.$gwx15_8
}
function gz$gwx15_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_9)return __WXML_GLOBAL__.ops_cached.$gwx15_9
__WXML_GLOBAL__.ops_cached.$gwx15_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_9);return __WXML_GLOBAL__.ops_cached.$gwx15_9
}
function gz$gwx15_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_10)return __WXML_GLOBAL__.ops_cached.$gwx15_10
__WXML_GLOBAL__.ops_cached.$gwx15_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'shopInfo']],[3,'isSuspend']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_10);return __WXML_GLOBAL__.ops_cached.$gwx15_10
}
function gz$gwx15_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_11)return __WXML_GLOBAL__.ops_cached.$gwx15_11
__WXML_GLOBAL__.ops_cached.$gwx15_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'couponIndex'])
Z([[7],[3,'voucherList']])
Z([3,'selectCoupon'])
Z([3,'promodesk-list-component-item'])
Z([[7],[3,'couponIndex']])
Z([[7],[3,'item']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'couponType']],[1,0]],[[2,'==='],[[6],[[7],[3,'item']],[3,'couponType']],[1,2]]])
Z([[2,'==='],[[7],[3,'selectedIndex']],[[7],[3,'couponIndex']]])
Z([[6],[[7],[3,'item']],[3,'limitText']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'couponType']],[1,1]],[[2,'==='],[[6],[[7],[3,'item']],[3,'couponType']],[1,3]]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_11);return __WXML_GLOBAL__.ops_cached.$gwx15_11
}
function gz$gwx15_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_12)return __WXML_GLOBAL__.ops_cached.$gwx15_12
__WXML_GLOBAL__.ops_cached.$gwx15_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_12);return __WXML_GLOBAL__.ops_cached.$gwx15_12
}
function gz$gwx15_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_13)return __WXML_GLOBAL__.ops_cached.$gwx15_13
__WXML_GLOBAL__.ops_cached.$gwx15_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPromoTipsToast']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_13);return __WXML_GLOBAL__.ops_cached.$gwx15_13
}
function gz$gwx15_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_14)return __WXML_GLOBAL__.ops_cached.$gwx15_14
__WXML_GLOBAL__.ops_cached.$gwx15_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'promodesk-voucher-coupon'])
Z([[2,'||'],[[6],[[7],[3,'availableVoucher']],[3,'length']],[[6],[[7],[3,'unavailableVoucher']],[3,'length']]])
Z([3,'promodesk-voucher-exist'])
Z([[6],[[7],[3,'availableVoucher']],[3,'length']])
Z([3,'selectCoupon'])
Z([[7],[3,'selectedIndex']])
Z([[7],[3,'availableVoucher']])
Z([[6],[[7],[3,'unavailableVoucher']],[3,'length']])
Z([[7],[3,'unavailableVoucher']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_14);return __WXML_GLOBAL__.ops_cached.$gwx15_14
}
function gz$gwx15_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_15)return __WXML_GLOBAL__.ops_cached.$gwx15_15
__WXML_GLOBAL__.ops_cached.$gwx15_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'promodesk-component'])
Z([3,'index'])
Z([[7],[3,'promos']])
Z([[6],[[7],[3,'item']],[3,'isdisplay']])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'showpromoamount']],[[6],[[7],[3,'item']],[3,'labeltext']]])
Z(z[2])
Z([[6],[[7],[3,'item']],[3,'tipcontext']])
Z([[7],[3,'voucherShow']])
Z([3,'promodesk-voucher-wrapper'])
Z([[7],[3,'promotionChoose']])
Z([[7],[3,'availableVoucher']])
Z([3,'selectCoupon'])
Z([[7],[3,'selectedCouponIndex']])
Z([[7],[3,'unavailableVoucher']])
Z([[7],[3,'shopVoucherShow']])
Z([[7],[3,'availableShopVoucher']])
Z([3,'selectShopCoupon'])
Z([[7],[3,'selectedShopCouponIndex']])
Z([[7],[3,'unavailableShopVoucher']])
Z([3,'closePromoTips'])
Z([[7],[3,'showPromoTipsToast']])
Z([[2,'&&'],[[6],[[7],[3,'promos']],[1,0]],[[6],[[6],[[7],[3,'promos']],[1,0]],[3,'tipcontext']]])
})(__WXML_GLOBAL__.ops_cached.$gwx15_15);return __WXML_GLOBAL__.ops_cached.$gwx15_15
}
function gz$gwx15_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_16)return __WXML_GLOBAL__.ops_cached.$gwx15_16
__WXML_GLOBAL__.ops_cached.$gwx15_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wx-qrcode-detail-wrapper'])
Z([[7],[3,'orderInfo']])
Z([[7],[3,'urlParams']])
Z([[7],[3,'couponList']])
Z([[7],[3,'orderDetail']])
Z([[6],[[7],[3,'orderDetail']],[3,'liRenPromotionPicUrl']])
Z([[6],[[7],[3,'orderDetail']],[3,'liRenPromotionWebUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_16);return __WXML_GLOBAL__.ops_cached.$gwx15_16
}
function gz$gwx15_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_17)return __WXML_GLOBAL__.ops_cached.$gwx15_17
__WXML_GLOBAL__.ops_cached.$gwx15_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'submitShow']])
Z([3,'qrcode-scan-wrapper'])
Z([[7],[3,'shopInfo']])
Z([3,'convertPrice'])
Z([[7],[3,'initialPrice']])
Z([[7],[3,'totalPrice']])
Z([3,'onChange'])
Z([[2,'||'],[[2,'&&'],[[7],[3,'shopInfo']],[[6],[[7],[3,'shopInfo']],[3,'bizType']]],[1,58]])
Z([[7],[3,'cityId']])
Z([[6],[[7],[3,'shopInfo']],[3,'userMobile']])
Z([3,'70010000'])
Z(z[5])
Z([3,'58'])
Z([[6],[[7],[3,'shopInfo']],[3,'shopId']])
Z([3,'1'])
Z(z[13])
Z([[7],[3,'token']])
Z([3,'complianceShow'])
Z([[7],[3,'clientType']])
Z([[7],[3,'discountAmount']])
Z([[7],[3,'promoUsage']])
Z(z[2])
Z([[7],[3,'source']])
Z(z[5])
Z([[7],[3,'utmSource']])
Z([[7],[3,'showToast']])
Z(z[2])
Z([[7],[3,'showCompliance']])
Z([[7],[3,'afterDiscountPrice']])
Z([[7],[3,'resultParams']])
Z([[6],[[7],[3,'shopInfo']],[3,'shopName']])
})(__WXML_GLOBAL__.ops_cached.$gwx15_17);return __WXML_GLOBAL__.ops_cached.$gwx15_17
}
__WXML_GLOBAL__.ops_set.$gwx15=z;
__WXML_GLOBAL__.ops_init.$gwx15=true;
var nv_require=function(){var nnm={"m_./packages/qrcode-scan-payment/components/detail/voucher/voucher.wxml:common":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/qrcode-scan-payment/components/detail/voucher/voucher.wxml']={};
f_['./packages/qrcode-scan-payment/components/detail/voucher/voucher.wxml']['common'] =nv_require("m_./packages/qrcode-scan-payment/components/detail/voucher/voucher.wxml:common");
function np_0(){var nv_module={nv_exports:{}};var nv_common = ({nv_getTime:(function (nv_time){return(nv_time.nv_split('-').nv_join('.'))}),});nv_module.nv_exports = ({nv_getTime:nv_common.nv_getTime,});return nv_module.nv_exports;}

var x=['./packages/qrcode-scan-payment/components/common/toast/toast.wxml','./packages/qrcode-scan-payment/components/detail/header/header.wxml','./packages/qrcode-scan-payment/components/detail/orderdetail/orderdetail.wxml','./packages/qrcode-scan-payment/components/detail/promotiontoast/promotiontoast.wxml','./packages/qrcode-scan-payment/components/detail/voucher/voucher.wxml','./packages/qrcode-scan-payment/components/submit/compliance/compliance.wxml','./packages/qrcode-scan-payment/components/submit/confirmbtn/confirmbtn.wxml','./packages/qrcode-scan-payment/components/submit/price/price.wxml','./packages/qrcode-scan-payment/components/submit/shopinfo/shopinfo.wxml','./packages/qrcode-scan-payment/components/submit/violation/violation.wxml','./packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/couponlist/couponlist.wxml','./packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/giftdetail/giftdetail.wxml','./packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/promotips/promotips.wxml','./packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/voucher/voucher.wxml','./packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/entry/index.wxml','./packages/qrcode-scan-payment/pages/detail/detail.wxml','./packages/qrcode-scan-payment/pages/submit/submit.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_1()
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
var z=gz$gwx15_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx15_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx15_4()
var cF=_v()
_(r,cF)
if(_oz(z,0,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx15_5()
var oH=_v()
_(r,oH)
if(_oz(z,0,e,s,gg)){oH.wxVkey=1
var cI=_v()
_(oH,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_n('view')
_rz(z,bO,'class',3,aL,lK,gg)
var oP=_mz(z,'view',['bindtap',4,'class',1],[],aL,lK,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,6,aL,lK,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(bO,oP)
var oR=_mz(z,'view',['bindtap',7,'class',1],[],aL,lK,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,9,aL,lK,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,10,aL,lK,gg)){cT.wxVkey=1
}
var hU=_v()
_(oR,hU)
if(_oz(z,11,aL,lK,gg)){hU.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
_(bO,oR)
_(tM,bO)
return tM
}
cI.wxXCkey=2
_2z(z,1,oJ,e,s,gg,cI,'item','index','{{index}}')
}
oH.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx15_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx15_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx15_8()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx15_9()
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx15_10()
var e2=_v()
_(r,e2)
if(_oz(z,0,e,s,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx15_11()
var o4=_v()
_(r,o4)
var x5=function(f7,o6,c8,gg){
var o0=_mz(z,'view',['bindtap',2,'class',1,'data-coupon-Index',2,'data-coupon-Item',3],[],f7,o6,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,6,f7,o6,gg)){cAB.wxVkey=1
var aDB=_v()
_(cAB,aDB)
if(_oz(z,7,f7,o6,gg)){aDB.wxVkey=1
}
aDB.wxXCkey=1
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,8,f7,o6,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(o0,lCB)
if(_oz(z,9,f7,o6,gg)){lCB.wxVkey=1
}
cAB.wxXCkey=1
oBB.wxXCkey=1
lCB.wxXCkey=1
_(c8,o0)
return c8
}
o4.wxXCkey=2
_2z(z,1,x5,e,s,gg,o4,'item','couponIndex','')
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx15_12()
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx15_13()
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx15_14()
var xIB=_n('view')
_rz(z,xIB,'class',0,e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,1,e,s,gg)){oJB.wxVkey=1
var fKB=_n('view')
_rz(z,fKB,'class',2,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,3,e,s,gg)){cLB.wxVkey=1
var oNB=_mz(z,'couponList',['bind:selectCoupon',4,'selectedIndex',1,'voucherList',2],[],e,s,gg)
_(cLB,oNB)
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,7,e,s,gg)){hMB.wxVkey=1
var cOB=_n('couponList')
_rz(z,cOB,'voucherList',8,e,s,gg)
_(hMB,cOB)
}
cLB.wxXCkey=1
cLB.wxXCkey=3
hMB.wxXCkey=1
hMB.wxXCkey=3
_(oJB,fKB)
}
else{oJB.wxVkey=2
}
oJB.wxXCkey=1
oJB.wxXCkey=3
_(r,xIB)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx15_15()
var lQB=_n('view')
_rz(z,lQB,'class',0,e,s,gg)
var eTB=_v()
_(lQB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_v()
_(oXB,cZB)
if(_oz(z,3,xWB,oVB,gg)){cZB.wxVkey=1
var h1B=_v()
_(cZB,h1B)
if(_oz(z,4,xWB,oVB,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
}
cZB.wxXCkey=1
return oXB
}
eTB.wxXCkey=2
_2z(z,2,bUB,e,s,gg,eTB,'item','index','')
var o2B=_v()
_(lQB,o2B)
var c3B=function(l5B,o4B,a6B,gg){
var e8B=_v()
_(a6B,e8B)
if(_oz(z,6,l5B,o4B,gg)){e8B.wxVkey=1
}
e8B.wxXCkey=1
return a6B
}
o2B.wxXCkey=2
_2z(z,5,c3B,e,s,gg,o2B,'item','index','')
var aRB=_v()
_(lQB,aRB)
if(_oz(z,7,e,s,gg)){aRB.wxVkey=1
var b9B=_n('view')
_rz(z,b9B,'class',8,e,s,gg)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,9,e,s,gg)){o0B.wxVkey=1
}
var xAC=_mz(z,'voucher',['availableVoucher',10,'bind:selectCoupon',1,'selectedIndex',2,'unavailableVoucher',3],[],e,s,gg)
_(b9B,xAC)
o0B.wxXCkey=1
_(aRB,b9B)
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,14,e,s,gg)){tSB.wxVkey=1
var oBC=_mz(z,'voucher',['availableVoucher',15,'bind:selectShopCoupon',1,'selectedIndex',2,'unavailableVoucher',3],[],e,s,gg)
_(tSB,oBC)
}
var fCC=_mz(z,'promotips',['bind:closePromoTips',19,'showPromoTipsToast',1,'tipcontext',2],[],e,s,gg)
_(lQB,fCC)
aRB.wxXCkey=1
aRB.wxXCkey=3
tSB.wxXCkey=1
tSB.wxXCkey=3
_(r,lQB)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx15_16()
var hEC=_n('view')
_rz(z,hEC,'class',0,e,s,gg)
var oFC=_mz(z,'header',['orderInfo',1,'urlParams',1],[],e,s,gg)
_(hEC,oFC)
var cGC=_n('voucher')
_rz(z,cGC,'couponList',3,e,s,gg)
_(hEC,cGC)
var oHC=_n('orderdetail')
_rz(z,oHC,'orderDetail',4,e,s,gg)
_(hEC,oHC)
var lIC=_mz(z,'promotiontoast',['liRenPromotionPicUrl',5,'liRenPromotionWebUrl',1],[],e,s,gg)
_(hEC,lIC)
_(r,hEC)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx15_17()
var tKC=_v()
_(r,tKC)
if(_oz(z,0,e,s,gg)){tKC.wxVkey=1
var eLC=_n('view')
_rz(z,eLC,'class',1,e,s,gg)
var oNC=_n('shopinfo')
_rz(z,oNC,'shopInfo',2,e,s,gg)
_(eLC,oNC)
var xOC=_mz(z,'price',['bind:convertPrice',3,'initialPrice',1,'totalPrice',2],[],e,s,gg)
_(eLC,xOC)
var oPC=_mz(z,'promodesk',['bind:onChange',6,'biztype',1,'cityId',2,'phone',3,'platform',4,'price',5,'productCode',6,'productId',7,'quantity',8,'shopId',9,'token',10],[],e,s,gg)
_(eLC,oPC)
var fQC=_mz(z,'confirmbtn',['bind:complianceShow',17,'clientType',1,'discountAmount',2,'promoUsage',3,'shopInfo',4,'source',5,'totalPrice',6,'utmSource',7],[],e,s,gg)
_(eLC,fQC)
var cRC=_n('toast')
_rz(z,cRC,'showToast',25,e,s,gg)
_(eLC,cRC)
var hSC=_n('violation')
_rz(z,hSC,'shopInfo',26,e,s,gg)
_(eLC,hSC)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,27,e,s,gg)){bMC.wxVkey=1
var oTC=_mz(z,'compliance',['afterDiscountPrice',28,'resultParams',1,'shopName',2],[],e,s,gg)
_(bMC,oTC)
}
bMC.wxXCkey=1
bMC.wxXCkey=3
_(tKC,eLC)
}
tKC.wxXCkey=1
tKC.wxXCkey=3
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/qrcode-scan-payment/components/common/toast/toast.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/components/common/toast/toast.wxml'] = [$gwx15, './packages/qrcode-scan-payment/components/common/toast/toast.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/components/common/toast/toast.wxml'] = $gwx15( './packages/qrcode-scan-payment/components/common/toast/toast.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/components/detail/header/header.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/components/detail/header/header.wxml'] = [$gwx15, './packages/qrcode-scan-payment/components/detail/header/header.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/components/detail/header/header.wxml'] = $gwx15( './packages/qrcode-scan-payment/components/detail/header/header.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/components/detail/orderdetail/orderdetail.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/components/detail/orderdetail/orderdetail.wxml'] = [$gwx15, './packages/qrcode-scan-payment/components/detail/orderdetail/orderdetail.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/components/detail/orderdetail/orderdetail.wxml'] = $gwx15( './packages/qrcode-scan-payment/components/detail/orderdetail/orderdetail.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/components/detail/promotiontoast/promotiontoast.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/components/detail/promotiontoast/promotiontoast.wxml'] = [$gwx15, './packages/qrcode-scan-payment/components/detail/promotiontoast/promotiontoast.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/components/detail/promotiontoast/promotiontoast.wxml'] = $gwx15( './packages/qrcode-scan-payment/components/detail/promotiontoast/promotiontoast.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/components/detail/voucher/voucher.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/components/detail/voucher/voucher.wxml'] = [$gwx15, './packages/qrcode-scan-payment/components/detail/voucher/voucher.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/components/detail/voucher/voucher.wxml'] = $gwx15( './packages/qrcode-scan-payment/components/detail/voucher/voucher.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/components/submit/compliance/compliance.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/components/submit/compliance/compliance.wxml'] = [$gwx15, './packages/qrcode-scan-payment/components/submit/compliance/compliance.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/components/submit/compliance/compliance.wxml'] = $gwx15( './packages/qrcode-scan-payment/components/submit/compliance/compliance.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/components/submit/confirmbtn/confirmbtn.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/components/submit/confirmbtn/confirmbtn.wxml'] = [$gwx15, './packages/qrcode-scan-payment/components/submit/confirmbtn/confirmbtn.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/components/submit/confirmbtn/confirmbtn.wxml'] = $gwx15( './packages/qrcode-scan-payment/components/submit/confirmbtn/confirmbtn.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/components/submit/price/price.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/components/submit/price/price.wxml'] = [$gwx15, './packages/qrcode-scan-payment/components/submit/price/price.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/components/submit/price/price.wxml'] = $gwx15( './packages/qrcode-scan-payment/components/submit/price/price.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/components/submit/shopinfo/shopinfo.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/components/submit/shopinfo/shopinfo.wxml'] = [$gwx15, './packages/qrcode-scan-payment/components/submit/shopinfo/shopinfo.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/components/submit/shopinfo/shopinfo.wxml'] = $gwx15( './packages/qrcode-scan-payment/components/submit/shopinfo/shopinfo.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/components/submit/violation/violation.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/components/submit/violation/violation.wxml'] = [$gwx15, './packages/qrcode-scan-payment/components/submit/violation/violation.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/components/submit/violation/violation.wxml'] = $gwx15( './packages/qrcode-scan-payment/components/submit/violation/violation.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/couponlist/couponlist.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/couponlist/couponlist.wxml'] = [$gwx15, './packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/couponlist/couponlist.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/couponlist/couponlist.wxml'] = $gwx15( './packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/couponlist/couponlist.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/giftdetail/giftdetail.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/giftdetail/giftdetail.wxml'] = [$gwx15, './packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/giftdetail/giftdetail.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/giftdetail/giftdetail.wxml'] = $gwx15( './packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/giftdetail/giftdetail.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/promotips/promotips.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/promotips/promotips.wxml'] = [$gwx15, './packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/promotips/promotips.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/promotips/promotips.wxml'] = $gwx15( './packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/promotips/promotips.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/voucher/voucher.json'] = {"component":true,"usingComponents":{"couponList":"../couponlist/couponlist"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/voucher/voucher.wxml'] = [$gwx15, './packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/voucher/voucher.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/voucher/voucher.wxml'] = $gwx15( './packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/voucher/voucher.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/entry/index.json'] = {"component":true,"usingComponents":{"voucher":"../components/voucher/voucher","giftDetail":"../components/giftdetail/giftdetail","promotips":"../components/promotips/promotips"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/entry/index.wxml'] = [$gwx15, './packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/entry/index.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/entry/index.wxml'] = $gwx15( './packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/entry/index.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/pages/detail/detail.json'] = {"navigationBarTitleText":"支付结果","usingComponents":{"voucher":"../../components/detail/voucher/voucher","header":"../../components/detail/header/header","orderdetail":"../../components/detail/orderdetail/orderdetail","promotiontoast":"../../components/detail/promotiontoast/promotiontoast"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/pages/detail/detail.wxml'] = [$gwx15, './packages/qrcode-scan-payment/pages/detail/detail.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/pages/detail/detail.wxml'] = $gwx15( './packages/qrcode-scan-payment/pages/detail/detail.wxml' );
		__wxAppCode__['packages/qrcode-scan-payment/pages/submit/submit.json'] = {"navigationBarTitleText":"向商户付款","usingComponents":{"shopinfo":"../../components/submit/shopinfo/shopinfo","price":"../../components/submit/price/price","promodesk":"../../npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/entry/index","confirmbtn":"../../components/submit/confirmbtn/confirmbtn","toast":"../../components/common/toast/toast","violation":"../../components/submit/violation/violation","compliance":"../../components/submit/compliance/compliance"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/qrcode-scan-payment/pages/submit/submit.wxml'] = [$gwx15, './packages/qrcode-scan-payment/pages/submit/submit.wxml'];else __wxAppCode__['packages/qrcode-scan-payment/pages/submit/submit.wxml'] = $gwx15( './packages/qrcode-scan-payment/pages/submit/submit.wxml' );
	
	define("packages/qrcode-scan-payment/npm/@dp/pay-promo-static/app/js/generalpromodesk/2.0/common.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";function e(e,t){var r,n,i;try{r=e.toString().split(".")[1].length}catch(e){r=0}try{n=t.toString().split(".")[1].length}catch(e){n=0}return((e*(i=Math.pow(10,Math.max(r,n)))-t*i)/i).toFixed(r>=n?r:n)}require("../../../../../../../../../@babel/runtime/helpers/Arrayincludes"),Array.prototype.includes||(Array.prototype.includes=function(e){var t=Object(this),r=parseInt(t.length,10)||0;if(0===r)return!1;var n,i,o=parseInt(arguments[1],10)||0;for(o>=0?n=o:(n=r+o)<0&&(n=0);n<r;){if(e===(i=t[n])||e!=e&&i!=i)return!0;n++}return!1}),Array.prototype.includesAny=function(e){for(var t=0;t<e.length;t++)if(this.includes(e[t]))return!0;return!1},module.exports.toNum=function(e){return Math.ceil((1e7*e).toFixed(0)/1e5)/100},Number.prototype.add=function(e){return function(e,t){var r,n,i,o;try{r=e.toString().split(".")[1].length}catch(e){r=0}try{n=t.toString().split(".")[1].length}catch(e){n=0}if(o=Math.abs(r-n),i=Math.pow(10,Math.max(r,n)),o>0){var l=Math.pow(10,o);r>n?(e=Number(e.toString().replace(".","")),t=Number(t.toString().replace(".",""))*l):(e=Number(e.toString().replace(".",""))*l,t=Number(t.toString().replace(".","")))}else e=Number(e.toString().replace(".","")),t=Number(t.toString().replace(".",""));return(e+t)/i}(e,this)},Number.prototype.sub=function(t){return e(this,t)},Number.prototype.mul=function(e){return function(e,t){var r=0,n=e.toString(),i=t.toString();try{r+=n.split(".")[1].length}catch(e){}try{r+=i.split(".")[1].length}catch(e){}return Number(n.replace(".",""))*Number(i.replace(".",""))/Math.pow(10,r)}(e,this)},Number.prototype.div=function(e){return function(e,t){var r=0,n=0;try{r=e.toString().split(".")[1].length}catch(e){}try{n=t.toString().split(".")[1].length}catch(e){}return Number(e.toString().replace(".",""))/Number(t.toString().replace(".",""))*Math.pow(10,n-r)}(this,e)},module.exports.isExclusive=function(e,t){return!(!e||!t)&&(e.disablepromo.includes(t.type)||t.disablepromo.includes(e.type))},module.exports.isInDependencies=function(e,t){return!(!e||!t)&&(null!=e.opldependencies&&null!=e.opldependencies||(e.opldependencies=[]),null!=t.opldependencies&&null!=t.opldependencies||(t.opldependencies=[]),e.opldependencies.includes(t.type)||t.opldependencies.includes(e.type))},module.exports.isOrderDependencyLimited=function(e,t,r){return!(!t||!r)&&(null!=t.orderdependencylimit&&null!=t.orderdependencylimit||(t.orderdependencylimit=0),null!=r.orderdependencylimit&&null!=r.orderdependencylimit||(r.orderdependencylimit=0),e-t.amount<r.orderdependencylimit||e-r.amount<t.orderdependencylimit)},module.exports.accSub=e; 
 			}); 
		define("packages/qrcode-scan-payment/npm/@dp/pay-promo-static/app/js/generalpromodesk/2.0/enum.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common.js");var O={COUPON:1,CODE:2,DISCOUNT:3,HONGBAO:4,POINT:5,SHOP_COUPON:6,MT_COUPON:7,MT_HONGBAO:8,GIFT_CARD:9,MT_SHOPHONGBAO:10,MT_SHOPHONGBAO2:11,MT_DISCOUNT:12,SHOP_GIFT:13,PLATFORM_GIFT:14,SHOP_COUPON2:15,SHOP_PROMO:16,MT_SHOP_PROMO:17,GIFT:19,ARRIVE_SHOP_GIFT:20,AFTER_PROMO_AMOUNT_COUPON:21,DISCOUNT_CARD:23,DP_SHOP_CAMPAIGN_NEW_CARD:24,FULL_CHANNEL_COUPON:25,isPlatformCoupon:function(P){return!!P&&(P.type==O.COUPON||P.type==O.AFTER_PROMO_AMOUNT_COUPON||P.type==O.MT_COUPON||P.type==O.MT_HONGBAO)},isShopCoupon:function(P){return!!P&&(P.type==O.SHOP_COUPON||P.type==O.SHOP_COUPON2||P.type==O.DP_SHOP_CAMPAIGN_NEW_CARD||P.type==O.MT_SHOPHONGBAO||P.type==O.MT_SHOPHONGBAO2||P.type==O.FULL_CHANNEL_COUPON)},isPlatformPromo:function(P){return!!P&&(P.type==O.DISCOUNT||P.type==O.MT_DISCOUNT)},isShopPromo:function(P){return!!P&&(P.type==O.SHOP_PROMO||P.type==O.MT_SHOP_PROMO)},isGift:function(P){return!!P&&(P.type==O.PLATFORM_GIFT||P.type==O.SHOP_GIFT)},isHongbao:function(P){return!!P&&P.type==O.HONGBAO},isCode:function(P){return!!P&&P.type==O.CODE},isPoint:function(P){return!!P&&P.type==O.POINT},isBookingGift:function(P){return!!P&&(P.type==O.GIFT||P.type==O.ARRIVE_SHOP_GIFT)},isDiscountCard:function(P){return!!P&&P.type==O.DISCOUNT_CARD},isPlatformPromoTool:function(P){return!!P&&(P.type==O.COUPON||P.type==O.AFTER_PROMO_AMOUNT_COUPON||P.type==O.MT_COUPON||P.type==O.MT_HONGBAO||P.type==O.DISCOUNT||P.type==O.MT_DISCOUNT||P.type==O.HONGBAO||P.type==O.CODE||P.type==O.POINT)},isShopPromoTool:function(P){return!!P&&(P.type==O.SHOP_COUPON||P.type==O.SHOP_COUPON2||P.type==O.DP_SHOP_CAMPAIGN_NEW_CARD||P.type==O.MT_SHOPHONGBAO||P.type==O.MT_SHOPHONGBAO2||P.type==O.FULL_CHANNEL_COUPON||P.type==O.SHOP_PROMO||P.type==O.MT_SHOP_PROMO)},isPromo:function(P){return!!P&&(P.type==O.DISCOUNT||P.type==O.MT_DISCOUNT||P.type==O.SHOP_PROMO||P.type==O.MT_SHOP_PROMO)},getAllPromo:function(){return[O.DISCOUNT,O.MT_DISCOUNT,O.SHOP_PROMO,O.MT_SHOP_PROMO]}},P={DP_APP:1,MT_APP:2,DP_H5:3,MT_H5:4,isMt:function(O){return O&&(O==P.MT_APP||O==P.MT_H5)}};module.exports.PromoToolType=O,module.exports.ReductionType={FIXED_AMOUNT:1,FREE_QUANTITY:2,RANDOM_REDUCTION:3,DISCOUNT_PROMO:4},module.exports.PromoDeskPlatform=P; 
 			}); 
		define("packages/qrcode-scan-payment/npm/@dp/pay-promo-static/app/js/generalpromodesk/2.0/eventhandler.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var o=require("./enum.js").PromoToolType,r=require("./promoutils.js"),e=require("./recommend.js").recommend,t=require("./model.js").newPromoTool,n=require("./common.js").isExclusive,i=require("./common.js").isInDependencies,u=require("./common.js").isOrderDependencyLimited,m=require("./recommend.js").getDiscountCardTools;module.exports.contextchange=function(o,r,t,n){r.recommend&&e(r,t,n)},module.exports.selectpromotool=function(e,l,s,c){var p=e.promotool,f=null;if(o.isPlatformPromo(p)||o.isShopPromo(p))(f=function(e,t,n,i){if(o.isPlatformPromo(e.promotool)&&i.promo)for(var u=0;u<i.promo.promogroups.length;u++)for(var m=i.promo.promogroups[u],l=0;l<m.promos.length;l++){if((c=m.promos[l]).id==e.promotool.id){var s=r.toPromoSelect(c,t);return n.promoselect=s,s}}else if(o.isShopPromo(e.promotool)&&i.shoppromo)for(u=0;u<i.shoppromo.promogroups.length;u++)for(m=i.shoppromo.promogroups[u],l=0;l<m.promos.length;l++){var c;if((c=m.promos[l]).id==e.promotool.id){s=r.toPromoSelect(c,t);return n.shoppromoselect=s,s}}return null}(e,l,s,c))&&s.couponselect&&s.couponselect.afterreducelimit>0&&l.orderamount-s.totalreduceamount<s.couponselect.afterreducelimit&&(s.couponselect=null);else if(o.isPlatformCoupon(p)||o.isShopCoupon(p)){if((f=function(r,e,n,i){var u=t(r.promotool);o.isPlatformCoupon(u)?n.couponselect=u:o.isShopCoupon(u)&&(n.shopcouponselect=u);return u}(e,0,s))&&f.type===o.AFTER_PROMO_AMOUNT_COUPON&&l.orderamount-s.totalreduceamount<f.afterreducelimit){var a=f.afterreducelimit-(l.orderamount-s.totalreduceamount),d=[s.promoselect,s.shoppromoselect].filter((function(o){return o})).sort((function(o,r){return r.amount-o.amount}));d.forEach((function(o){a>=o.amount&&(s.removepromotool(o),a-=o.amount)})),a>=0&&d.forEach((function(o){s.removepromotool(o)}))}}else o.isCode(p)?f=function(o,r,e,n){var i=t(o.promotool);return e.codeselect=i,i}(e,0,s):o.isGift(p)?f=function(o,e,t,n){var i=r.toGiftSelect(n.gifts,e);return t.giftselect=i,i}(0,l,s,c):o.isHongbao(p)?f=function(o,e,t,n){if(n.hongbao){var i=r.toHongbaoSelect(n.hongbao);return t.hongbaoselect=i,i}return null}(0,0,s,c):o.isPoint(p)?f=function(o,e,t,n){if(n.point){var i=r.toPointSelect(n.point,e);return t.pointselect=i,i}return null}(0,l,s,c):o.isBookingGift(p)?f=function(o,e,t,n){if(n.bookinggift)for(var i=0;i<n.bookinggift.bookinggifts.length;i++)for(var u=n.bookinggift.bookinggifts[i],m=0;m<u.promos.length;m++){var l=u.promos[m];if(l.id==o.promotool.id){var s=r.toPromoSelect(l,e);return t.bookinggiftselect=s,s}}return null}(e,l,s,c):o.isDiscountCard(p)&&(f=function(o,r,e,t){var n=m(t,r);return e.discountcardselect=n,n}(0,l,s,c));f&&s.eachPromoTool((function(o,r,e){f!=o&&n(f,o)&&(e[r]=null)})),f&&s.eachPromoTool((function(o,r,e){f!=o&&i(f,o)&&u(l.orderamount,f,o)&&(e[r]=null)}))},module.exports.unselectpromotool=function(o,r,e,t){e.removepromotool(o.promotool)}; 
 			}); 
		define("packages/qrcode-scan-payment/npm/@dp/pay-promo-static/app/js/generalpromodesk/2.0/model.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../../../../../../@babel/runtime/helpers/possibleConstructorReturn"),e=require("../../../../../../../../../@babel/runtime/helpers/getPrototypeOf"),o=require("../../../../../../../../../@babel/runtime/helpers/inherits"),i=require("../../../../../../../../../@babel/runtime/helpers/createClass"),n=require("../../../../../../../../../@babel/runtime/helpers/classCallCheck");function r(o,i,n){return i=e(i),t(o,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(t){return!1}}()?Reflect.construct(i,n||[],e(o).constructor):i.apply(o,n))}var s=require("./common.js").isExclusive,u=require("./enum.js").PromoToolType,c=require("./enum.js").ReductionType,l=require("./common.js").isInDependencies,d=i((function t(e){var o=e.id,i=void 0===o?"":o,r=e.type,s=void 0===r?0:r,u=e.promocipher,c=void 0===u?"":u,l=e.amount,d=void 0===l?0:l,a=e.orderpricelimit,m=void 0===a?0:a,p=e.orderpriceuplimit,h=void 0===p?0:p,y=e.quantitylimit,f=void 0===y?0:y,g=e.disablepromo,b=void 0===g?[]:g,x=e.password,v=void 0===x?"":x,U=e.afterpromolimit,T=void 0===U?0:U,Q=e.afterreducelimit,L=void 0===Q?0:Q,P=e.highlighttext,q=void 0===P?"":P,N=e.opldependencies,k=void 0===N?[]:N,O=e.orderdependencylimit,w=void 0===O?0:O;n(this,t),this.id=i,this.type=s,this.promocipher=c,this.amount=Number(d),this.disablepromo=b,this.password=v,this.afterreducelimit=Number(L),this.highlighttext=q,this.opldependencies=k,this.orderdependencylimit=w;var C=Number(h);Object.defineProperty(this,"orderpriceuplimit",{get:function(){return C},set:function(t){C=Number(t)||0}});var j=Number(m);Object.defineProperty(this,"orderpricelimit",{get:function(){return j},set:function(t){j=Number(t)||0}});var I=Number(f);Object.defineProperty(this,"quantitylimit",{get:function(){return I},set:function(t){I=Number(t)||0}});var M=Number(T);Object.defineProperty(this,"afterpromolimit",{get:function(){return M},set:function(t){M=Number(t)}})}));function a(t){var e=new d({id:t.id,type:t.type,promocipher:t.promocipher,amount:t.amount,orderpricelimit:t.orderpricelimit,quantitylimit:t.quantitylimit,disablepromo:t.disablepromo,password:t.password,afterpromolimit:void 0,afterreducelimit:t.afterreducelimit,highlighttext:t.highlighttext,opldependencies:t.opldependencies,orderdependencylimit:t.orderdependencylimit});return t.type===u.AFTER_PROMO_AMOUNT_COUPON&&(e.afterreducelimit=Number(t.id.split("/")[1]),e.opldependencies=u.getAllPromo(),e.orderdependencylimit=Number(t.id.split("/")[1])),e}var m=function(t){function e(t){var o,i=t.id,s=void 0===i?"":i,u=t.type,c=void 0===u?0:u,l=t.promocipher,d=void 0===l?"":l,a=t.amount,m=void 0===a?0:a,p=t.orderpricelimit,h=void 0===p?0:p,y=t.quantitylimit,f=void 0===y?0:y,g=t.password,b=void 0===g?"":g,x=t.disablepromo,v=void 0===x?[]:x,U=t.afterpromolimit,T=void 0===U?0:U,Q=t.afterreducelimit,L=void 0===Q?0:Q,P=t.discount,q=void 0===P?0:P,N=t.discountQuantityLimit,k=void 0===N?0:N,O=t.discountQuantityUsed,w=void 0===O?0:O,C=t.discountTotalLimit,j=void 0===C?0:C,I=t.discountTotalUsed,M=void 0===I?0:I;return n(this,e),(o=r(this,e,[{id:s,type:c,promocipher:d,amount:m,orderpricelimit:h,quantitylimit:f,password:b,disablepromo:v,afterpromolimit:T,afterreducelimit:L}])).discount=Number(q),o.discountQuantityLimit=Number(k),o.discountQuantityUsed=Number(w),o.discountTotalLimit=Number(j),o.discountTotalUsed=Number(M),o}return o(e,d),i(e)}();var p=i((function t(e,o){n(this,t),e=e||{},this.productid=e.productid||0,this.productcode=e.productcode||0,this.quantity=Number(e.quantity)||0,this.price=Number(e.price)||0,this.nodiscountamount=Number(e.nodiscountamount)||0,this.shopid=e.shopid||0,this.recommend=e.recommend||!1,this.disablepromo=e.disablepromo||[],this.platform=o&&o.platform,this.extraexpense=Number(e.extraexpense)||0,this.couponcanusecount=0,this.shopcouponcanusecount=0;var i=this.quantity.mul(this.price);Object.defineProperty(this,"orderamount",{get:function(){return i},set:function(t){i=Number(t)||0}});var r=this.quantity.mul(this.price);Object.defineProperty(this,"orderamounttotal",{get:function(){return r},set:function(t){r=Number(t)||0}})})),h=["promoselect","shoppromoselect","couponselect","codeselect","shopcouponselect","hongbaoselect","pointselect","giftselect","bookinggiftselect","discountcardselect"],y=function(){function t(e,o,i,r){n(this,t),this.couponselect=e.couponselect&&e.couponselect.id?a(e.couponselect):null,this.shopcouponselect=e.shopcouponselect&&e.shopcouponselect.id?a(e.shopcouponselect):null,this.promoselect=e.promoselect&&e.promoselect.id?a(e.promoselect):null,this.shoppromoselect=e.shoppromoselect&&e.shoppromoselect.id?a(e.shoppromoselect):null,this.giftselect=e.giftselect&&e.giftselect.id?a(e.giftselect):null,this.hongbaoselect=e.hongbaoselect&&e.hongbaoselect.id?a(e.hongbaoselect):null,this.codeselect=e.codeselect&&e.codeselect.id?a(e.codeselect):null,this.pointselect=e.pointselect&&e.pointselect.id?a(e.pointselect):null,this.bookinggiftselect=e.bookinggiftselect&&e.bookinggiftselect.id?a(e.bookinggiftselect):null,this.discountcardselect=e.discountcardselect&&e.discountcardselect.id?function(t,e){if(e.discountcard&&e.discountcard.discounts.length>0){var o=e.discountcard.discounts[0];return new m({id:t.id,type:t.type,promocipher:t.promocipher,amount:t.amount,password:t.password,orderpricelimit:o.orderpricelimit,disablepromo:o.disablepromo,discount:o.discount,discountQuantityLimit:o.discountQuantityLimit,discountQuantityUsed:o.discountQuantityUsed,discountTotalLimit:o.discountTotalLimit,discountTotalUsed:o.discountTotalUsed})}return null}(e.discountcardselect,i):null,this.hongbaorule=i.hongbao?new d({id:i.hongbao.id,type:i.hongbao.type,promocipher:i.hongbao.cipher,amount:i.hongbao.amount,orderpricelimit:0,quantitylimit:0,disablepromo:i.hongbao.disablepromo}):null,this.events=r.filter((function(t){return t&&"contextchange"!==t.type})),this.selectedpromos=[];o.orderamount;Object.defineProperty(this,"totalpromoamount",{get:function(){var t=this.getpromotools().map((function(t){return t?t.amount:0})).reduce((function(t,e){return t.add(e)}),0);return o.orderamounttotal>0?Math.min(o.orderamounttotal,t):t},enumerable:!0}),Object.defineProperty(this,"platformpromoamount",{get:function(){var t=this.getpromotools().map((function(t){return u.isPlatformPromoTool(t)?t.amount:0})).reduce((function(t,e){return t.add(e)}),0);return o.orderamounttotal>0?Math.min(o.orderamounttotal,t):t},enumerable:!0}),Object.defineProperty(this,"shoppromoamount",{get:function(){var t=this.getpromotools().map((function(t){return u.isPlatformPromoTool(t)?0:t.amount})).reduce((function(t,e){return t.add(e)}),0);return o.orderamounttotal>0?Math.min(o.orderamounttotal,t):t},enumerable:!0}),Object.defineProperty(this,"totalreduceamount",{get:function(){var t=this.getpromotools().map((function(t){return u.isPlatformPromo(t)||u.isShopPromo(t)?t.amount:0})).reduce((function(t,e){return t.add(e)}),0);return o.orderamounttotal>0?Math.min(o.orderamounttotal,t):t}}),Object.defineProperty(this,"promocipher",{get:function(){return this.getpromotools().map((function(t){return u.isCode(t)?t.promocipher?t.promocipher:"$"+t.password+"$":t?t.promocipher:""})).reduce((function(t,e){return t?e?t+"#"+e:t:e}),"")},enumerable:!0})}return i(t,[{key:"eachPromoTool",value:function(t){for(var e=0;e<h.length;e++){var o=h[e],i=this[o];i&&t(i,o,this)}}},{key:"getSelectedPromos",value:function(){return this.selectedpromos}},{key:"setSelectedPromos",value:function(){var t=[];this.eachPromoTool((function(e){t.push(e.type)})),this.selectedpromos=t}},{key:"getpromotools",value:function(){var t=[];return this.eachPromoTool((function(e){t.push(e)})),t}},{key:"removepromotool",value:function(t){this.eachPromoTool((function(e,o,i){e.id===t.id&&e.type===t.type&&(i[o]=null)}))}},{key:"clear",value:function(){this.eachPromoTool((function(t,e,o){o[e]=null}))}}]),t}(),f=i((function t(e){var o=e.id,i=void 0===o?"":o,r=e.titletext,s=void 0===r?"":r,u=e.actiontype,c=void 0===u?"none":u,l=e.redirecturl,d=void 0===l?"":l,a=e.selectstatus,m=void 0===a?"":a,p=e.highlighttext,h=void 0===p?"":p;n(this,t),this.id=i,this.isdisplay=!0,this.titletext=s,this.actiontype=c,this.redirecturl=d,this.selectstatus=m,this.highlighttext=h})),g=function(t){function e(){return n(this,e),r(this,e,[{id:"",titletext:"选择优惠活动"}])}return o(e,f),i(e)}(),b=function(t){function e(t,o,i,d,a,m){var p;return n(this,e),(p=r(this,e,[{}])).iconurl=a,p.id=t.id,p.type=t.type,p.titletext=u.isShopPromo(t)?"商家立减优惠，"+t.title:t.title,p.labeltext="",p.actiontype="checkbox",null!=t.tipcontext&&null!=t.tipcontext&&""!=t.tipcontext&&(p.tipcontext=t.tipcontext),null==t.reductiontype||t.reductiontype!=c.RANDOM_REDUCTION&&t.reductiontype!=c.DISCOUNT_PROMO?p.showpromoamount=!0:p.showpromoamount=!1,!t.isavailable||0===i.orderamounttotal||i.orderamount<t.orderpricelimit||t.orderpriceuplimit>0&&i.orderamount>=t.orderpriceuplimit||i.quantity<t.quantitylimit?(p.selectstatus="disable",p.memotext=m):d.promoselect&&t.id===d.promoselect.id?(p.selectstatus="selected",p.labeltext="-¥"+d.promoselect.amount,d.promoselect.highlighttext&&null!=d.promoselect.highlighttext&&(p.highlighttext=d.promoselect.highlighttext)):d.shoppromoselect&&t.id===d.shoppromoselect.id?(p.selectstatus="selected",p.labeltext="-¥"+d.shoppromoselect.amount,d.shoppromoselect.highlighttext&&null!=d.shoppromoselect.highlighttext&&(p.highlighttext=d.shoppromoselect.highlighttext)):d.discountcardselect&&s(d.discountcardselect,t)?p.selectstatus="unselected":(p.selectstatus="unselected",d.couponselect&&s(d.couponselect,t)||d.couponselect&&d.couponselect.afterreducelimit>0&&i.orderamount-d.totalreduceamount-t.amount<d.couponselect.afterreducelimit?p.memotext="不与抵用券同享":d.shopcouponselect&&s(d.shopcouponselect,t)?p.memotext="不与商家抵用券同享":d.hongbaoselect&&s(d.hongbaoselect,t)?p.memotext="不与现金券同享":d.codeselect&&s(d.codeselect,t)?p.memotext="不与优惠代码同享":u.isPlatformPromo(t)&&d.shoppromoselect&&l(d.shoppromoselect,t)?p.memotext="不与商家立减同享":u.isShopPromo(t)&&d.promoselect&&l(d.promoselect,t)&&(p.memotext="不与立减同享")),p}return o(e,f),i(e)}(),x=function(t){function e(){var t;return n(this,e),(t=r(this,e,[{}])).memotext="",t.labeltext="",t.promptbar="",t.isenable=!0,t}return o(e,f),i(e)}(),v=function(t){function e(t,o,i,s,u){var c;n(this,e),c=r(this,e,[{}]);u=t[0];return c.id=u.id,c.type=u.type,c.iconurl=s,c.actiontype="checkbox",u.highlighttext&&null!=u.highlighttext&&(c.highlighttext=u.highlighttext),2005===t[0].gifttype?c.titletext=t.reduce((function(t,e){var o="满"+e.orderpricelimit+"返"+e.amount;return t?t+", "+o:"实付"+o}),""):c.titletext=u.title,i.giftselect?c.selectstatus="selected":o.orderamount>0&&o.orderamount>=u.orderpricelimit?c.selectstatus="unselected":c.selectstatus="disable",c}return o(e,f),i(e)}(),U=function(t){function e(t,o,i){var s;if(n(this,e),(s=r(this,e,[{id:"",titletext:"积分"}])).labeltext="",s.memotext="",i.pointselect)s.id=i.pointselect.id,s.type=i.pointselect.type,s.labeltext="-¥"+i.pointselect.amount,s.selectstatus="selected",s.actiontype="checkbox",i.pointselect.highlighttext&&null!=i.pointselect.highlighttext&&(s.highlighttext=i.pointselect.highlighttext);else{var u=null,c=0;t.exchangerules.forEach((function(e){t.balance>e.pointlimit&&e.amount>c&&e.amount<=o.orderamount&&(u=e,c=e.amount)})),u?(s.id=u.id,s.type=u.type,s.labeltext="可用"+u.pointlimit+"积分抵"+u.amount+"元",s.selectstatus="unselected",s.actiontype="checkbox"):(s.memotext="现有积分"+t.balance+"，满500可抵5元",s.redirecturl="dianping://web?url=http%3A%2F%2Fh5.dianping.com%2Ftuan%2Fscore%2Frule.html%3Fmemberpoint%3D"+t.balance,s.actiontype="redirect")}return s}return o(e,f),i(e)}(),T=i((function t(){n(this,t),this.bookinggifts=[]})),Q=function(t){function e(t,o,i,s){var u;return n(this,e),(u=r(this,e,[{}])).id=t.id,u.type=t.type,u.iconurl=s,u.titletext="会员享"+parseFloat((10*t.discount).toFixed(1))+"折优惠",u.actiontype="checkbox",u.selectstatus=i.discountcardselect?"selected":"unselected",u.memotext="不与其他优惠同享","selected"==u.selectstatus?t.discountTotalLimit>0||t.discountQuantityLimit>0?t.discountTotalUsed>=t.discountTotalLimit?(u.labeltext="",u.highlighttext="您最多可享"+t.discountTotalLimit+"次折扣，剩余0次"):o.quantity+t.discountTotalUsed>t.discountTotalLimit?t.discountQuantityUsed>=t.discountQuantityLimit?(u.labeltext="",u.highlighttext="每天最多可享"+t.discountQuantityUsed+"次折扣，今天剩0次"):o.quantity+t.discountQuantityUsed>t.discountQuantityLimit?t.discountTotalLimit-t.discountTotalUsed<=t.discountQuantityLimit-t.discountQuantityUsed?(u.labeltext="-¥"+t.amount,u.highlighttext="您最多可享"+t.discountTotalLimit+"次折扣，剩余"+(t.discountTotalLimit-t.discountTotalUsed)+"次"):(u.labeltext="-¥"+t.amount,u.highlighttext="每天最多可享受"+t.discountQuantityLimit+"次折扣，今天剩"+(t.discountQuantityLimit-t.discountQuantityUsed)+"次"):(u.labeltext="-¥"+t.amount,u.highlighttext="您最多可享"+t.discountTotalLimit+"次折扣，剩余"+(t.discountTotalLimit-t.discountTotalUsed)+"次"):t.discountQuantityUsed>=t.discountQuantityLimit?(u.labeltext="",u.highlighttext="每天最多可享"+t.discountQuantityUsed+"次折扣，今天剩0次"):o.quantity+t.discountQuantityUsed>t.discountQuantityLimit?0==t.discountQuantityUsed?(u.labeltext="-¥"+t.amount,u.highlighttext="每天最多可享"+t.discountQuantityLimit+"次折扣"):(u.labeltext="-¥"+t.amount,u.highlighttext="每天最多可享"+t.discountQuantityLimit+"次折扣，今天剩"+(t.discountQuantityLimit-t.discountQuantityUsed)+"次"):u.labeltext="-¥"+t.amount:(u.labeltext="-¥"+t.amount,u.labeltext2="-¥"+O((1-t.discount)*o.price*o.quantity),u.labeltext3="-¥"+O((1-t.discount)*o.price*o.quantity)):u.labeltext="",u}return o(e,f),i(e)}();var L=i((function t(e,o,i){n(this,t),this.id=e.id,this.type=e.type,this.title=e.title,this.memotext="",this.iconurl="",this.linkbutton=void 0,this.actiontype="none"})),P=i((function t(e,o,i,r){n(this,t),this.type=e||"render",this.promochoice={},this.couponchoice={},this.shopcouponchoice={},this.giftchoice={},this.pointchoice={},this.bookinggiftchoice={},this.discountcardchoice={},this.state=i||{},this.error=r||""})),q=i((function t(e){n(this,t),e=e||{},this.text=e.text,this.type=e.type,this.modal=e.modal,this.redirecturl=e.redirecturl})),N=i((function t(e){n(this,t),e=e||{},this.header=e.header||"",this.footer=e.footer||[],e.paragraphs&&e.paragraphs.length>0&&(this.body=e.paragraphs.map((function(t){return new k({iconurl:e.iconurl,text:t})})))})),k=i((function t(e){n(this,t),e=e||{},this.iconurl=e.iconurl||"",this.text=e.text||""}));function O(t){return Math.ceil((1e4*t).toFixed(0)/100)/100}module.exports.PromoTool=d,module.exports.newPromoTool=a,module.exports.Context=p,module.exports.PromoDeskState=y,module.exports.UIComponent=f,module.exports.UIPromoChoice=g,module.exports.UIPromo=b,module.exports.UICouponChoice=x,module.exports.UIGiftChoice=v,module.exports.UIPointChoice=U,module.exports.UIBookingGiftChoice=T,module.exports.UIBookingGift=L,module.exports.UILinkButton=q,module.exports.UIModal=N,module.exports.UIDrawing=P,module.exports.DiscountPromoTool=m,module.exports.UIDiscountChoice=Q,module.exports.toNum=O,module.exports.toMoneyNum=function(t){return Math.round((1e4*t).toFixed(0)/100)/100},module.exports.caculateDiscountQuantity=function(t,e){return t.discountTotalLimit>0||t.discountQuantityLimit>0?t.discountTotalUsed>=t.discountTotalLimit?0:e.quantity+t.discountTotalUsed>t.discountTotalLimit?t.discountQuantityUsed>=t.discountQuantityLimit?0:e.quantity+t.discountQuantityUsed>t.discountQuantityLimit?t.discountTotalLimit-t.discountTotalUsed<=t.discountQuantityLimit-t.discountQuantityUsed?t.discountTotalLimit-t.discountTotalUsed:t.discountQuantityLimit-t.discountQuantityUsed:t.discountTotalLimit-t.discountTotalUsed:t.discountQuantityUsed>=t.discountQuantityLimit?0:e.quantity+t.discountQuantityUsed>t.discountQuantityLimit?(t.discountQuantityUsed,t.discountQuantityLimit-t.discountQuantityUsed):e.quantity:e.quantity}; 
 			}); 
		define("packages/qrcode-scan-payment/npm/@dp/pay-promo-static/app/js/generalpromodesk/2.0/promodesk.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common.js").isExclusive;var o=require("./enum.js"),e=(o.PromoToolType,o.PromoDeskPlatform),t=require("./model.js"),n=(t.PromoTool,t.Context),c=t.PromoDeskState,i=(t.UIComponent,t.UIPromoChoice),r=(t.UIPromo,t.UICouponChoice),s=(t.UIGiftChoice,t.UIPointChoice),p=t.UIDrawing,l=require("./promoutils.js"),u=require("./eventhandler.js"),a=require("./model.js").newPromoTool;module.exports.renderPromoDesk=function(o,t,m,h,g){var d={};try{d=JSON.parse(h),function(o,e,t,n){if(!(o&&e&&t&&n))throw"invalid request";if(!e.productid||!e.productcode)throw"invalid context"}(o,t,m,d)}catch(o){return new p("error",{},m,"invalid input")}t=new n(t,d);try{var f=new c(m,t,d,o);l.resetPromoRule(t,d),t.orderamounttotal>0?o.forEach((function(o){!function(o,e,t,n){var c=u[o.type];c&&c(o,e,t,n);!function(o,e,t,n){var c=0;t.eachPromoTool((function(o,e,t){"hongbaoselect"!==e&&(c+=o.amount)})),t.hongbaoselect&&t.hongbaorule&&(t.hongbaoselect.amount=Math.min(t.hongbaorule.amount,Math.max(0,Math.round(100*(e.orderamounttotal-c))/100)))}(0,e,t)}(o,t,f,d)})):f.clear(),f.setSelectedPromos();var b=function(o,t,n){var c=new p,u=0;n.discountcard&&n.discountcard.discounts.length>0&&(c.discountcardchoice=l.toUIDiscoutCardChoice(n.discountcard.discounts[0],o,t));if(n.promo||n.shoppromo){var a=new i;a.promos=[],n.promo&&n.promo.promogroups.forEach((function(e){a.promos.push(l.toUIPromo(e,o,t))})),n.shoppromo&&n.shoppromo.promogroups.forEach((function(e){a.promos.push(l.toUIPromo(e,o,t))})),t.promoselect&&(u+=t.promoselect.amount),t.shoppromoselect&&(u+=t.shoppromoselect.amount),c.promochoice=a}var m=new r;if(e.isMt(o.platform)){m.titletext="抵用券";var h=0;l.isDisableCoupon(t.promoselect)&&(h+=t.promoselect.amount),l.isDisableCoupon(t.shoppromoselect)&&(h+=t.shoppromoselect.amount),m.promptbar="以下优惠任选一种",h>0&&(m.promptbar+="，不与立减"+h+"元同享")}else m.titletext="抵用券/优惠码",m.promptbar="抵用券/优惠码任选一种，支付完成优惠不可退";if(n.coupon){var g=[];g=g.concat(l.toCouponSelectList(n.coupon).reduce((function(e,t){return(t&&!o.disablepromo.includes(t.type)&&t.afterreducelimit>0&&o.orderamount-u>=t.afterreducelimit||t&&!o.disablepromo.includes(t.type)&&0==t.afterreducelimit&&o.orderamount>=t.orderpricelimit)&&e.push(t),e}),[])),o.couponcanusecount=g.length,m.isenable=!0,m.actiontype="redirect",t.couponselect?(m.labeltext="-¥"+t.couponselect.amount,t.couponselect.highlighttext&&t.couponselect.highlighttext.length>0&&(m.highlighttext=t.couponselect.highlighttext)):t.codeselect?m.labeltext="-¥"+t.codeselect.amount:t.hongbaoselect?m.labeltext="-¥"+t.hongbaoselect.amount:l.isDisableCoupon(t.discountcardselect)?m.memotext="不与会员卡同享":l.isDisableCoupon(t.promoselect)?m.memotext="不与立减同享":l.isDisableCoupon(t.shoppromoselect)?m.memotext="不与商家立减同享":l.isDisableCoupon(t.shopcouponselect)?m.memotext="不与商家抵用券同享":o.couponcanusecount?m.labeltext=o.couponcanusecount+"张可用":m.labeltext="暂无可用"}else m.isenable=!1,m.actiontype="none",m.memotext="本商户不可用";if(c.couponchoice=m,n.shopcoupon&&n.shopcoupon.coupons.length>0){var d=[];d=d.concat(l.toCouponSelectList(n.shopcoupon).reduce((function(e,t){return t&&!o.disablepromo.includes(t.type)&&o.orderamount>=t.orderpricelimit&&e.push(t),e}),[])),o.shopcouponcanusecount=d.length;var f=new r;f.titletext="商家抵用券",f.isenable=!0,f.actiontype="redirect",t.shopcouponselect?(f.labeltext="-¥"+t.shopcouponselect.amount,t.shopcouponselect.highlighttext&&t.shopcouponselect.highlighttext.length>0&&(f.highlighttext=t.shopcouponselect.highlighttext)):l.isDisableShopCoupon(t.discountcardselect)?f.memotext="不与会员卡同享":l.isDisableShopCoupon(t.promoselect)?f.memotext="不与立减同享":l.isDisableShopCoupon(t.shoppromoselect)?f.memotext="不与商家立减同享":l.isDisableShopCoupon(t.couponselect)?f.memotext="不与抵用券同享":l.isDisableShopCoupon(t.codeselect)?f.memotext="不与优惠代码同享":l.isDisableShopCoupon(t.hongbaoselect)?f.memotext="不与现金券同享":o.shopcouponcanusecount?f.labeltext=o.shopcouponcanusecount+"张可用":f.labeltext="暂无可用",c.shopcouponchoice=f}n.gifts&&n.gifts.length>0&&(c.giftchoice=l.toUIGiftChoice(n.gifts,o,t));n.point&&n.point.exchangerules&&(c.pointchoice=new s(n.point,o,t));n.bookinggift&&(t.bookinggiftselect=l.toBookingGiftSelect(n.bookinggift,o,t.totalpromoamount),c.bookinggiftchoice=l.toUIBookingGiftChoice(n.bookinggift.bookinggifts,o,t));return c.state=t,c.config="",c}(t,f,d);return function(o,e){var t="info: ";try{if(o&&o[0])if("contextchange"==o[0].type)t+="contextchange";else if("selectpromotool"==o[0].type||"unselectpromotool"==o[0].type){var n=a(o[0].promotool);n&&(t=t+o[0].type+"--"+n.type+"--"+n.amount+"--"+n.promocipher)}}catch(o){console.log("info: log execute error")}try{t=t+"--"+e.state.promocipher,console.log(t)}catch(o){console.log("info: log execute error")}}(o,b),b}catch(e){return console.log(t.productid),"undefined"!=typeof window&&window&&window.Owl&&window.Owl.addError({name:"初始化优惠台失败,ex:"+JSON.stringify(e||{}),msg:"deviceinfo:"+JSON.stringify(g||{})+", context:"+JSON.stringify(t||{})+", eventlist:"+JSON.stringify(o||{})}),new p("error",{},m,e)}}; 
 			}); 
		define("packages/qrcode-scan-payment/npm/@dp/pay-promo-static/app/js/generalpromodesk/2.0/promoutils.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var o=require("./enum.js"),t=o.PromoToolType,i=o.ReductionType,e=o.PromoDeskPlatform,r=require("./model.js"),n=r.PromoTool,p=r.UIPromo,u=r.UIGiftChoice,d=r.UIBookingGiftChoice,m=r.UIBookingGift,l=r.UILinkButton,c=r.UIModal,a=r.DiscountPromoTool,s=r.UIDiscountChoice,h=r.toNum,f=require("./common.js"),g=f.accSub,y=require("./common.js").isInDependencies,x=require("./common.js").isOrderDependencyLimited;function b(o,e){if(o.type==t.DISCOUNT||o.type==t.SHOP_PROMO){if(o.reductiontype==i.FIXED_AMOUNT)return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:o.orderpricelimit,quantitylimit:o.quantitylimit,disablepromo:o.disablepromo,highlighttext:o.highlighttext,opldependencies:o.opldependencies,orderdependencylimit:o.orderpricelimit});if(o.reductiontype==i.FREE_QUANTITY)return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:e.price.mul(o.freequantity),orderpricelimit:o.orderpricelimit,quantitylimit:o.quantitylimit,disablepromo:o.disablepromo,highlighttext:o.highlighttext,opldependencies:o.opldependencies,orderdependencylimit:o.orderpricelimit});if(o.reductiontype==i.RANDOM_REDUCTION)return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:o.orderpricelimit,quantitylimit:o.quantitylimit,disablepromo:o.disablepromo,highlighttext:o.highlighttext,opldependencies:o.opldependencies,orderdependencylimit:o.orderpricelimit});if(o.reductiontype==i.DISCOUNT_PROMO){var r=e.price.mul(o.amount);o.maxpromolimit>0&&e.price.mul(o.amount)>o.maxpromolimit&&(r=o.maxpromolimit);var p=new n({id:o.id,type:o.type,promocipher:o.cipher,amount:f.toNum(r),orderpricelimit:o.orderpricelimit,orderpriceuplimit:o.orderpriceuplimit,quantitylimit:o.quantitylimit,disablepromo:o.disablepromo,highlighttext:o.highlighttext,opldependencies:o.opldependencies,orderdependencylimit:o.orderpricelimit});return p.promocipher=p.promocipher+"("+p.amount+")",p}}else if(o.type==t.MT_DISCOUNT||o.type==t.MT_SHOP_PROMO){var u=e.quantity;if(e.quantity>o.maxquantity&&(u=o.maxquantity),u>0&&o.promoamount[u])return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.promoamount[u],orderpricelimit:0,quantitylimit:u,disablepromo:o.disablepromo,highlighttext:o.highlighttext,opldependencies:o.opldependencies,orderdependencylimit:o.orderpricelimit})}else if(o.type==t.GIFT||o.type==t.ARRIVE_SHOP_GIFT)return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:o.orderpricelimit,quantitylimit:o.quantitylimit,disablepromo:o.disablepromo,passward:null,afterpromolimit:o.afterpromolimit,highlighttext:o.highlighttext,opldependencies:o.opldependencies,orderdependencylimit:o.orderpricelimit});return null}function w(o){if(o.type==t.AFTER_PROMO_AMOUNT_COUPON){var i=new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:o.orderpricelimit,quantitylimit:0,disablepromo:o.disablepromo,highlighttext:o.highlighttext,opldependencies:o.opldependencies});return i.afterreducelimit=Number(o.id.split("/")[1]),i.orderdependencylimit=Number(o.id.split("/")[1]),i}return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:o.orderpricelimit,quantitylimit:0,disablepromo:o.disablepromo,highlighttext:o.highlighttext,opldependencies:o.opldependencies,orderdependencylimit:o.orderpricelimit})}function O(o){return e.isMt(o.platform)?"https://www.dpfile.com/app/pay-promo-static/js/mt-reduction-3x.2f0be85095af4ac5e85a9e3fbc6747fc.png":"https://www.dpfile.com/app/pay-promo-static/js/dp-reduction-3x.77fdfd5be51b78af491520cbc1db100e.png"}function U(o){return e.isMt(o.platform)?"https://www.dpfile.com/app/pay-promo-static/js/mt-gift-3x.e440b8b27b5093a4159440344a40e5a8.png":"https://www.dpfile.com/app/pay-promo-static/js/dp-gift-3x.64374a04fcc883606a2c74e3f9f0584d.png"}function v(o){return e.isMt(o.platform)?"https://www.dpfile.com/app/pay-promo-static/js/mt-card-3x.538df10074a57823212fa9a185a38b70.png":"https://www.dpfile.com/app/pay-promo-static/js/dp-card-3x.ad475241d3ce3c5d05df8daed580134c.png"}function T(o){var t=[];return o.length<=0||o.promogroups.forEach((function(o){o.promos.forEach((function(o){t.push(o)}))})),t}function q(o,t,i){var e=[];return o.length<=0||t.length<=0?e:(t.forEach((function(o){var t=b(o,i);t&&e.push(t)})),e.length<=0?(o.promogroups=null,e):(e.sort((function(o,t){return o.amount-t.amount})),e))}function P(o,t){var i=T(o),e=q(o,i,t);if(!(i.length<=0||e.length<=0)){for(var r=[],n=e[0],p=1;p<e.length;p++)e[p].orderpricelimit<=t.orderamount&&(e[p].orderpriceuplimit<=0||e[p].orderpriceuplimit>t.orderamount)&&e[p].amount>=n.amount&&(n=e[p]);for(var u=0;u<i.length;u++)n.id==i[u].id&&r.push(i[u]);o.promogroups.splice(1,o.promogroups.length-1),o.promogroups[0].id="",o.promogroups[0].promos.splice(0,o.promogroups[0].promos.length),o.promogroups[0].promos=r}}function C(o,t){return 1==t.length||t.sort((function(o,t){return o.discount-t.discount})),t[0]}module.exports.toPromoSelect=b,module.exports.toCouponSelect=w,module.exports.toCodeSelect=function(o){return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:o.orderpricelimit,quantitylimit:0,disablepromo:o.disablepromo,password:o.password,highlighttext:o.highlighttext,opldependencies:o.opldependencies,orderdependencylimit:o.orderpricelimit})},module.exports.toGiftSelect=function(o,t){var i=null;if(o&&o.length>0)for(var e=0,r=0;r<o.length;r++){var p=o[r];t.orderamount>=p.orderpricelimit&&p.amount>e&&(e=p.amount,(i=new n({id:p.id,type:p.type,promocipher:p.cipher,amount:0,orderpricelimit:p.orderpricelimit,quantitylimit:0,disablepromo:p.disablepromo,highlighttext:p.highlighttext})).gifttype=p.gifttype)}return i},module.exports.toHongbaoSelect=function(o){return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,orderpricelimit:0,quantitylimit:0,disablepromo:o.disablepromo,highlighttext:o.highlighttext,opldependencies:o.opldependencies,orderdependencylimit:o.orderpricelimit})},module.exports.toPointSelect=function(o,t){var i=null,e=0;return o.exchangerules.forEach((function(r){o.balance>=r.pointlimit&&r.amount>e&&r.amount<=t.orderamount&&(i=new n({id:r.id,type:r.type,promocipher:r.cipher,amount:r.amount,orderpricelimit:0,quantitylimit:0,disablepromo:r.disablepromo,highlighttext:r.highlighttext}),e=r.amount)})),i},module.exports.toBookingGiftSelect=function(o,i,e){var r=null,n=0;return o.bookinggifts.forEach((function(o){o.promos.forEach((function(o){var p=b(o,i);p&&p.type==t.ARRIVE_SHOP_GIFT&&p.afterpromolimit<=i.orderamounttotal-e&&n<=p.afterpromolimit&&(r=p,n=p.afterpromolimit)}))})),r},module.exports.toPromoSelectList=function(o,t,e){var r=[];return o.promogroups.forEach((function(o){o.promos.forEach((function(o){var p;(p=null!=e&&null!=e.discountcardselect&&o.reductiontype==i.FREE_QUANTITY?function(o,t,i){var e=i.discountcardselect,r=Math.min(Math.min(e.discountTotalLimit-e.discountTotalUsed,e.discountQuantityLimit-e.discountQuantityUsed),o.freequantity),p=o.freequantity-r,u=t.price.mul(p)+parseFloat((e.discount.toFixed(2)*t.price.mul(r)).toFixed(2));return new n({id:o.id,type:o.type,promocipher:o.cipher,amount:u,orderpricelimit:o.orderpricelimit,quantitylimit:o.quantitylimit,disablepromo:o.disablepromo,highlighttext:o.highlighttext,opldependencies:o.opldependencies})}(o,t,e):b(o,t))&&r.push(p)}))})),r},module.exports.toCouponSelectList=function(o,t){return o.coupons.map((function(o){return w(o)}))},module.exports.sortedPromoTools=function(o){return o?o.sort((function(o,t){return t.amount-o.amount})):[]},module.exports.toUIPromo=function(o,t,i){for(var e=function(o,t){if(11==t.productcode){var i=null;return o.promos.forEach((function(o){o.isavailable&&(null==i||o.orderpricelimit<i)&&(i=o.orderpricelimit)})),null!=i?"折后满"+i+"元可享":""}return""}(o,t),r=new p(o.promos[0],o,t,i,O(t),e),n=0,u=0;u<o.promos.length;u++){var d=o.promos[u];if(i.promoselect&&d.id==i.promoselect.id){r=new p(d,o,t,i,O(t),e);break}if(i.shoppromoselect&&d.id==i.shoppromoselect.id){r=new p(d,o,t,i,O(t),e);break}var m=b(d,t);m&&d.isavailable&&t.orderamount>=d.orderpricelimit&&(m.orderpriceuplimit<=0||m.orderpriceuplimit>t.orderamount)&&t.quantity>=d.quantitylimit&&m.amount>n&&(n=m.amount,r=new p(d,o,t,i,O(t),e))}return r},module.exports.toUIGiftChoice=function(o,t,i){for(var e=new u(o,t,i,U(t),o[0]),r=0,n=0;n<o.length;n++){var p=o[n];if(i.giftselect&&p.id==i.giftselect.id){e=new u(o,t,i,U(t),p);break}t.orderamount>=p.orderpricelimit&&p.amount>r&&(r=p.amount,e=new u(o,t,i,U(t),p))}return e},module.exports.toUIBookingGiftChoice=function(o,t,i){var e=o[0].promos,r=new d;null!=e&&null!=e&&e.length>0&&e.sort((function(o,t){return o.afterpromolimit-t.afterpromolimit}));var n=null;if(null==i.bookinggiftselect)n=new m(e[0],t,i),e[0].afterpromolimit>g(t.orderamounttotal,i.totalpromoamount)&&(n.memotext="还差"+g(e[0].afterpromolimit,g(t.orderamounttotal,i.totalpromoamount))+"元即送"+e[0].description);else for(var p=0;p<e.length;p++)if(i.bookinggiftselect.id==e[p].id){n=new m(e[p],t,i),p+1<e.length&&e[p+1].afterpromolimit>g(t.orderamounttotal,i.totalpromoamount)&&(n.memotext="还差"+g(e[p+1].afterpromolimit,g(t.orderamounttotal,i.totalpromoamount))+"元即送"+e[p+1].description);break}return n&&r.bookinggifts.push(n),r.bookinggifts.length>0&&(r.bookinggifts[0].iconurl=U(t),r.bookinggifts[0].linkbutton=function(o,t){var i=[];return o.forEach((function(o){o.promos.forEach((function(o){i.push(o.title)}))})),new l({text:"特惠规则",type:"modal",modal:new c({header:"到店有礼特惠规则",footer:["以上优惠仅支持在线预订","各到店有礼活动不可同享"],iconurl:U(t),paragraphs:i})})}(o,t)),r},module.exports.substitutePromoSelect=function(o,t,i){if(o.promo&&i.promoselect){var e=null,r=function(o,t){for(var i=0;i<o.length;i++)for(var e=o[i],r=0;r<e.promos.length;r++)if(e.promos[r].id===t.promoselect.id)return e.id;return 0}(o.promo.promogroups,i);o.promo.promogroups.forEach((function(o){if(o.id==r){var i=0;o.promos.forEach((function(o){var r=b(o,t);t.orderamount>=r.orderpricelimit&&t.quantity>=r.quantitylimit&&r.amount>i&&(e=r,i=r.amount)}))}})),i.promoselect=e}},module.exports.getPromoIconUrl=O,module.exports.getDisablePromo=function(o){return o.disablepromo.concat([o.type])},module.exports.isDisableCoupon=function(o){return!!o&&(o.disablepromo.includes(t.COUPON)||o.disablepromo.includes(t.CODE)||o.disablepromo.includes(t.HONGBAO)||o.disablepromo.includes(t.MT_COUPON)||o.disablepromo.includes(t.MT_HONGBAO))},module.exports.isDisableShopCoupon=function(o){return!!o&&(o.disablepromo.includes(t.SHOP_COUPON)||o.disablepromo.includes(t.SHOP_COUPON2)||o.disablepromo.includes(t.DP_SHOP_CAMPAIGN_NEW_CARD)||o.disablepromo.includes(t.MT_SHOPHONGBAO)||o.disablepromo.includes(t.MT_SHOPHONGBAO2))},module.exports.resetPromoRule=function(o,t){t.shoppromo&&(P(t.shoppromo,o),null==t.shoppromo.promogroups&&(t.shoppromo=null)),t.promo&&(!function(o,t,i){null==i||i.promogroups.length<=0||i.promogroups[0].promos.length<=0?P(o,t):function(o,t,i){var e=T(o),r=q(o,e,t);if(e.length<=0||r.length<=0)return;for(var n=[],p=r[0],u=1;u<r.length;u++)!(!i.disablepromo.includes(p.type)&&!r[u].disablepromo.includes(i.type)&&(r[u].orderpricelimit<=0||r[u].orderpricelimit<=t.orderamount)&&(r[u].orderpriceuplimit<=0||r[u].orderpriceuplimit>=t.orderamount)&&r[u].amount>=p.amount)||y(r[u],i)&&x(t.orderamount,r[u],i)||(p=r[u]);for(var d=0;d<e.length;d++)p.id==e[d].id&&n.push(e[d]);o.promogroups.splice(1,o.promogroups.length-1),o.promogroups[0].id="",o.promogroups[0].promos.splice(0,o.promogroups[0].promos.length),o.promogroups[0].promos=n}(o,t,b(i.promogroups[0].promos[0],t))}(t.promo,o,t.shoppromo),null==t.promo.promogroups&&(t.promo=null))},module.exports.resetOrderAmount=function(o,t){if(o.orderamounttotal=o.quantity.mul(o.price),t.discountcard&&t.discountcard.discounts.length>0){var i=C(o,t.discountcard.discounts);t.discountcard.discounts.splice(1,t.discountcard.discounts.length-1),t.discountcard.discounts[0]=i;var e=t.discountcard.discounts[0];if(e){var r=0;r=e.discountTotalUsed>=e.discountTotalLimit?0:o.quantity+e.discountTotalUsed>e.discountTotalLimit?e.discountQuantityUsed>=e.discountQuantityLimit?0:o.quantity+e.discountQuantityUsed>e.discountQuantityLimit?e.discountTotalLimit-e.discountTotalUsed<e.discountQuantityLimit-e.discountQuantityUsed?h((1-e.discount)*o.price)*(e.discountTotalLimit-e.discountTotalUsed):h((1-e.discount)*o.price)*(e.discountQuantityLimit-e.discountQuantityUsed):h((1-e.discount)*o.price)*(e.discountTotalLimit-e.discountTotalUsed):e.discountQuantityUsed>=e.discountQuantityLimit?0:o.quantity+e.discountQuantityUsed>e.discountQuantityLimit?(e.discountQuantityUsed,h((1-e.discount)*o.price)*(e.discountQuantityLimit-e.discountQuantityUsed)):h((1-e.discount)*o.price)*o.quantity,t.discountcard.discounts[0].discount=t.discountcard.discounts[0].discount.toFixed(2),t.discountcard.discounts[0].amount=r.toFixed(2),o.orderamount=(o.orderamount-r).toFixed(2)}}null!=o.extraexpense&&null!=o.extraexpense&&o.extraexpense>0&&(o.orderamount=o.orderamount+o.extraexpense,o.orderamounttotal=o.quantity.mul(o.price)+o.extraexpense)},module.exports.toDiscountCardSelect=function(o){return new a({id:o.id,type:o.type,promocipher:o.cipher,amount:o.amount,password:o.password,orderpricelimit:o.orderpricelimit,disablepromo:o.disablepromo,discount:o.discount,discountQuantityLimit:o.discountQuantityLimit,discountQuantityUsed:o.discountQuantityUsed,discountTotalLimit:o.discountTotalLimit,discountTotalUsed:o.discountTotalUsed})},module.exports.toUIDiscoutCardChoice=function(o,t,i){return new s(o,t,i,v(t))},module.exports.getCardIconUrl=v,module.exports.getBestDiscountCard=C; 
 			}); 
		define("packages/qrcode-scan-payment/npm/@dp/pay-promo-static/app/js/generalpromodesk/2.0/recommend.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../../../../../@babel/runtime/helpers/Arrayincludes");var o=require("./enum.js").PromoToolType,e=require("./promoutils.js"),t=require("./model.js").PromoTool,r=require("./common.js").isInDependencies,n=require("./model.js").toMoneyNum,i=require("./model.js").caculateDiscountQuantity;function u(n,i,u){var c=[new t({})],s=[new t({})],d=[new t({})],l=[new t({})];i.promo&&(c=c.concat(e.toPromoSelectList(i.promo,n,u).reduce((function(o,e){return e&&!n.disablepromo.includes(e.type)&&n.orderamount>=e.orderdependencylimit&&(e.orderpriceuplimit<=0||e.orderpriceuplimit>n.orderamount)&&n.quantity>=e.quantitylimit&&o.push(e),o}),[]))),i.shoppromo&&(s=s.concat(e.toPromoSelectList(i.shoppromo,n,u).reduce((function(o,e){return e&&!n.disablepromo.includes(e.type)&&n.orderamount>=e.orderdependencylimit&&(e.orderpriceuplimit<=0||e.orderpriceuplimit>n.orderamount)&&n.quantity>=e.quantitylimit&&o.push(e),o}),[]))),i.coupon&&(d=d.concat(e.sortedPromoTools(e.toCouponSelectList(i.coupon).reduce((function(o,e){return e&&!n.disablepromo.includes(e.type)&&n.orderamount>=e.orderdependencylimit&&o.push(e),o}),[])).slice(0,10))),i.hongbao&&d.push(e.toHongbaoSelect(i.hongbao)),i.shopcoupon&&(l=l.concat(e.sortedPromoTools(e.toCouponSelectList(i.shopcoupon).reduce((function(o,e){return e&&!n.disablepromo.includes(e.type)&&n.orderamount>=e.orderdependencylimit&&o.push(e),o}),[])).slice(0,10)));var a=[],m=0;return function e(t,i,u,c){if(0!=c.length)for(var s=c.slice(),d=s.pop(),l=t.map((function(e){return o.isPlatformPromo(e)||o.isShopPromo(e)?e.amount:0})).reduce((function(o,e){return o+e}),0),p=t.map((function(o){return o.afterreducelimit||0})).reduce((function(o,e){return Math.max(o,e)}),0),f=0;f<d.length;f++){var h=d[f],g=t.map((function(o){return r(o,h)?o.amount:0})).reduce((function(o,e){return o+e}),0);if(!(u.includes(h.type)||h.disablepromo.includesAny(i)||h.afterreducelimit>0&&n.orderamount-l<h.afterreducelimit||p>0&&o.isPromo(h)&&n.orderamount-h.amount<p||n.orderamount-g<h.orderdependencylimit)){var y=t.slice(),P=i.slice(),b=u.slice();h.type>0&&(y.push(h),P.push(h.type),b=b.concat(h.disablepromo)),e(y,P,b,s)}}else{var S=t.reduce((function(o,e){return o+e.amount}),0);S>m&&(a=t,m=S)}}([],[],[],[d,l,c,s]),a}function c(e,t){t.forEach((function(t){o.isPlatformPromo(t)?e.promoselect=t:o.isShopPromo(t)?e.shoppromoselect=t:o.isPlatformCoupon(t)?e.couponselect=t:o.isShopCoupon(t)?e.shopcouponselect=t:o.isHongbao(t)?e.hongbaoselect=t:o.isBookingGift(t)?e.bookinggiftselect=t:o.isDiscountCard(t)&&(e.discountcardselect=t)}))}function s(o,t){var r=e.getBestDiscountCard(t,o.discountcard.discounts);return r.amount=n(i(r,t)*t.price*(1-r.discount)),e.toDiscountCardSelect(r)}module.exports.recommend=function(t,r,n){if(r.clear(),n.discountcard&&n.discountcard.discounts.length>0)var i=s(n,t),d=i.amount;var l=u(t,n,r),a=function(o,t,r){var n=0;o&&o.length>0&&(n=o.reduce((function(o,e){return o+e.amount}),0));t.gifts&&(n+=e.toGiftSelect(t.gifts,r).amount);if(t.point&&t.point.exchangerules&&t.point.exchangerules.length>0){var i=e.toPointSelect(t.point,r);null!=i&&(n+=i.amount)}return n}(l,n,t);n.discountcard&&n.discountcard.discounts.length>0&&d>=a?c(r,[i]):(c(r,l),function(t,r,n){r.gifts&&!n.disablepromo.includes(r.gifts.type)&&(t.giftselect=e.toGiftSelect(r.gifts,n));r.point&&!n.disablepromo.includes(o.POINT)&&(t.pointselect=e.toPointSelect(r.point,n))}(r,n,t))},module.exports.getRecommendPromoTools=u,module.exports.getDiscountCardTools=s; 
 			}); 
		define("packages/qrcode-scan-payment/util/api.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.getDegrade=exports.getCouponList=exports.getOrderDetail=exports.makeOrder=exports.getBaseInfo=void 0;var e=require("../../../compatible/lib/sparrow.js"),r=require("./constants.js");exports.getBaseInfo=function(t){return e.request.mapi({url:r.BASE_INFO_URL,data:t})},exports.makeOrder=function(t){return e.request.mapi({url:r.MAKE_ORDER_URL,data:t},{method:"POST",headers:{"content-type":"x-www-form-urlencoded"}})},exports.getOrderDetail=function(t){return e.request.mapi({url:r.ORDER_DETAIL_URL,data:t})},exports.getCouponList=function(t){return e.request.mapi({url:r.COUPON_LIST_URL,data:t})},exports.getDegrade=function(){return e.request.mina({url:r.DEGRADE_URL})}; 
 			}); 
		define("packages/qrcode-scan-payment/util/constants.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.BASE_INFO_URL="https://mapi.dianping.com/fun/scanpay/shopinfo.json2",exports.MAKE_ORDER_URL="https://mapi.dianping.com/fun/scanpay/createorder.json2",exports.ORDER_DETAIL_URL="https://mapi.dianping.com/fun/scanpay/queryorderdetail.json2",exports.COUPON_LIST_URL="https://mapi.dianping.com/fun/scanpay/getcouponlist.json2",exports.DEGRADE_URL="https://m.dianping.com/node/booking/scancodepayment/degrade"; 
 			}); 
		define("packages/qrcode-scan-payment/util/login.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.isLogin=void 0;var e=require("../../../compatible/lib/sparrow.js");exports.isLogin=function(){return e.login.ensure().then((function(n){return n.token?n.token:e.login.niceToHave().then((function(e){return e.token}))}))}; 
 			}); 
		define("packages/qrcode-scan-payment/util/util.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.accSub=function(t,e){var r,n,o;try{r=t.toString().split(".")[1].length}catch(t){r=0}try{n=e.toString().split(".")[1].length}catch(t){n=0}return((t*(o=Math.pow(10,Math.max(r,n)))-e*o)/o).toFixed(r>=n?r:n)};var t=function(t){return"[object Object]"===Object.prototype.toString.call(t)};exports.promisify=function(e){return function(){for(var r=arguments.length,n=new Array(r),o=0;o<r;o++)n[o]=arguments[o];return new Promise((function(r,o){var c={success:r,fail:o};t(n[n.length-1])?Object.assign(n[n.length-1],c):n.push(c),e.apply(void 0,n)}))}}; 
 			}); 
		define("packages/qrcode-scan-payment/util/wx.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../@babel/runtime/helpers/classCallCheck"),t=require("../../../@babel/runtime/helpers/createClass");Object.defineProperty(exports,"__esModule",{value:!0});var r,a=require("../../../compatible/lib/finger.js"),l=(r=a)&&r.__esModule?r:{default:r};var u=function(){function r(t){e(this,r);var a=r.getGlobalData();this.appId=t||a&&a.appId}return t(r,[{key:"getUserCX",value:function(){var e;return e=this.appId,l.default.s(e),new Promise((function(e){return l.default.g(e)}))}}],[{key:"getGlobalData",value:function(){return(new getApp).globalData}}]),r}();exports.default=u; 
 			}); 
		__wxRoute = 'packages/qrcode-scan-payment/components/common/toast/toast';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/components/common/toast/toast.js';	define("packages/qrcode-scan-payment/components/common/toast/toast.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../compatible/lib/app_compatible.js"),Component({properties:{showToast:{type:Boolean}},data:{},methods:{}}); 
 			}); 	require("packages/qrcode-scan-payment/components/common/toast/toast.js");
 		__wxRoute = 'packages/qrcode-scan-payment/components/detail/header/header';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/components/detail/header/header.js';	define("packages/qrcode-scan-payment/components/detail/header/header.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../compatible/lib/app_compatible.js");var a=require("../../../../../compatible/lib/sparrow.js");Component({properties:{orderInfo:{type:Object},urlParams:{type:Object}},data:{path:"",extraData:{},appId:""},ready:function(){var t=this.data.urlParams&&this.data.urlParams.shopId,r=a.config.data&&a.config.data.appid,e=this.data.urlParams&&this.data.urlParams.utmSource,p="/pages/index/index?shopId=".concat(t,"&utm_source=").concat(e,"&env=dp"),s={referType:"0",referId:"0",source:e};this.setData({path:p,extraData:s,appId:r})}}); 
 			}); 	require("packages/qrcode-scan-payment/components/detail/header/header.js");
 		__wxRoute = 'packages/qrcode-scan-payment/components/detail/orderdetail/orderdetail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/components/detail/orderdetail/orderdetail.js';	define("packages/qrcode-scan-payment/components/detail/orderdetail/orderdetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../compatible/lib/app_compatible.js"),Component({properties:{orderDetail:{type:Object}},data:{},methods:{}}); 
 			}); 	require("packages/qrcode-scan-payment/components/detail/orderdetail/orderdetail.js");
 		__wxRoute = 'packages/qrcode-scan-payment/components/detail/promotiontoast/promotiontoast';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/components/detail/promotiontoast/promotiontoast.js';	define("packages/qrcode-scan-payment/components/detail/promotiontoast/promotiontoast.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../compatible/lib/app_compatible.js");var o=require("../../../../../compatible/lib/sparrow.js");Component({properties:{liRenPromotionPicUrl:{type:String,observer:"showPromo"},liRenPromotionWebUrl:{type:String}},data:{showPromotion:!1},methods:{closePromotionToast:function(){this.setData({showPromotion:!1})},openPromotionUrl:function(){o.lxmina.moduleClick("b_cxe4mt7j",null);var i=this.data.liRenPromotionWebUrl;o.navigation.navigateTo({url:i})},showPromo:function(o,i){this.setData({showPromotion:!!o})}},ready:function(){o.lxmina.pageView("c_h22cew1q",null)}}); 
 			}); 	require("packages/qrcode-scan-payment/components/detail/promotiontoast/promotiontoast.js");
 		__wxRoute = 'packages/qrcode-scan-payment/components/detail/voucher/voucher';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/components/detail/voucher/voucher.js';	define("packages/qrcode-scan-payment/components/detail/voucher/voucher.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../compatible/lib/app_compatible.js"),Component({properties:{couponList:{type:Array,observer:"couponChange"}},data:{voucherStatus:!1},methods:{closeVoucher:function(){this.setData({voucherStatus:!1})},viewCouponDetail:function(o){o&&console.log(o,"jmpUrl")},viewShopDetail:function(o,e){o&&console.log(o,e,"shopDetail")},couponChange:function(o,e){console.log(o,"newVal"),o&&o.length&&this.setData({voucherStatus:!0})}}}); 
 			}); 	require("packages/qrcode-scan-payment/components/detail/voucher/voucher.js");
 		__wxRoute = 'packages/qrcode-scan-payment/components/submit/compliance/compliance';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/components/submit/compliance/compliance.js';	define("packages/qrcode-scan-payment/components/submit/compliance/compliance.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../compatible/lib/app_compatible.js");var t=require("../../../util/util.js");Component({properties:{afterDiscountPrice:{type:Number},shopName:{type:String},resultParams:{type:Object}},data:{discountPrice:{type:Number}},methods:{requestPay:function(){var e=this.data.resultParams,r=e.shopId,o=e.uniOrderId,c=e.orderId,a=e.platform,i=e.token,n=e.utmSource,s=e.wxPayUrl,u=(0,t.promisify)(wx.requestPayment);return s&&u(s).then((function(){wx.showToast({title:"支付成功",icon:"success",duration:1500,success:function(){wx.redirectTo({url:"../detail/detail?shopId=".concat(r,"&uniOrderId=").concat(o,"&orderId=").concat(c,"&platform=").concat(a,"&token=").concat(i,"&utmSource=").concat(n)})}})})).catch((function(t){return wx.showToast({title:"支付失败",icon:"none",duration:1500})}))}},ready:function(){this.setData({discountPrice:this.data.afterDiscountPrice})}}); 
 			}); 	require("packages/qrcode-scan-payment/components/submit/compliance/compliance.js");
 		__wxRoute = 'packages/qrcode-scan-payment/components/submit/confirmbtn/confirmbtn';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/components/submit/confirmbtn/confirmbtn.js';	define("packages/qrcode-scan-payment/components/submit/confirmbtn/confirmbtn.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../compatible/lib/app_compatible.js");var t,a=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r])}return t},e=require("../../../util/api.js"),r=require("../../../util/login.js"),o=require("../../../util/wx.js"),i=(t=o)&&t.__esModule?t:{default:t},n=require("../../../../../compatible/lib/sparrow.js"),d=require("../../../util/util.js"),s=require("../../../../../compatible/lib/owl.js");Component({properties:{shopInfo:{type:Object},totalPrice:{type:Number,observer:"totalPriceChange"},promoUsage:{type:String},discountAmount:{type:Number},utmSource:{type:String},source:{type:Number},clientType:{type:String}},data:{disabled:"disabled",isSubmit:!1},methods:{submitOrder:function(){var t=this;if(!this.data.isSubmit){var o=(0,d.promisify)(wx.requestPayment);this.setData({isSubmit:!0});var u=this.data.utmSource,c=wx.getSystemInfoSync().platform,l=new i.default,p=this.data.shopInfo,h={shopId:p.shopId,skuId:0,skuName:"",amount:this.data.totalPrice,source:this.data.source,technicianId:0,extraInfo:"",channel:"dp",clientType:this.data.clientType,uuid:"",safeParams:"",promoUsage:this.data.promoUsage,jumpUrl:"pages/detail/detail",appId:n.config.data&&n.config.data.appid};(0,r.isLogin)().then((function(r){return n.login.ensure().then((function(i){var n=i&&i.openId||"";n||s.owl.error.addError("获取openId失败",i,!0),l.getUserCX().then((function(i){return(0,e.makeOrder)(a({},h,{token:r,cx:i,platform:c,openId:n})).then((function(a){a.data&&a.data.data&&a.data.data.resultState>0||wx.showToast({title:a.data.data.msg,icon:"none",duration:1500});var e=a.data&&a.data.data&&a.data.data.uniOrderId,i=a.data&&a.data.data&&a.data.data.orderId,n=a.data&&a.data.data&&a.data.data.priceCrossAmount,d=JSON.parse(a.data&&a.data.data&&a.data.data.wxPayUrl),l={shopId:p&&p.shopId,uniOrderId:e,orderId:i,platform:c,token:r,utmSource:u,wxPayUrl:d};if(e||s.owl.error.addError("生成订单Id失败",a,!0),d||s.owl.error.addError("获取微信支付参数失败",a,!0),!n)return d&&o(d).then((function(){wx.showToast({title:"支付成功",icon:"success",duration:1500,success:function(){wx.redirectTo({url:"../detail/detail?shopId=".concat(p&&p.shopId,"&uniOrderId=").concat(e,"&orderId=").concat(i,"&platform=").concat(c,"&token=").concat(r,"&utmSource=").concat(u)})}})})).catch((function(t){return wx.showToast({title:"支付失败",icon:"none",duration:1500})}));t.triggerEvent("complianceShow",l)}))}))}))})).catch((function(t){return console.log(t)})).then((function(){return t.setData({isSubmit:!1})}))}},totalPriceChange:function(t,a){console.log(t,"newVal"),this.setData({disabled:t?"":"disabled"})}}}); 
 			}); 	require("packages/qrcode-scan-payment/components/submit/confirmbtn/confirmbtn.js");
 		__wxRoute = 'packages/qrcode-scan-payment/components/submit/price/price';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/components/submit/price/price.js';	define("packages/qrcode-scan-payment/components/submit/price/price.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../compatible/lib/app_compatible.js"),Component({properties:{initialPrice:{type:String},totalPrice:{type:Number}},data:{modifiedRight:""},methods:{priceAmount:function(t){var e=t.detail.value,i=t.detail.value.length,r=this.countOccur(e.split(""),"."),a=70+30*(i-r-1)+(r>0?14*r:0);this.setData({modifiedRight:"".concat(a,"rpx")});var n=this._sanitizeInput(t.detail.value);this.triggerEvent("convertPrice",n)},_sanitizeInput:function(t){var e=t,i=!1,r=/[^\d\.]/g;r.test(e)&&(e=e.replace(r,""),i=!0);for(var a=/(\d*\.\d*)\.(\d*)/g;a.test(e);)e=e.replace(a,"$1$2"),i=!0;var n=/^0+(\d+)/;n.test(e)&&(e=e.replace(n,"$1"),i=!0);var c=e.match(/\d*\.(\d{3,})/);return c&&(c=c[1],e=e.slice(0,2-c.length),i=!0),i?e:t},countOccur:function(t,e){return t.reduce((function(t,i){return i===e?t+1:t+0}),0)}}}); 
 			}); 	require("packages/qrcode-scan-payment/components/submit/price/price.js");
 		__wxRoute = 'packages/qrcode-scan-payment/components/submit/shopinfo/shopinfo';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/components/submit/shopinfo/shopinfo.js';	define("packages/qrcode-scan-payment/components/submit/shopinfo/shopinfo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../compatible/lib/app_compatible.js"),Component({properties:{shopInfo:{type:Object}},data:{},methods:{}}); 
 			}); 	require("packages/qrcode-scan-payment/components/submit/shopinfo/shopinfo.js");
 		__wxRoute = 'packages/qrcode-scan-payment/components/submit/violation/violation';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/components/submit/violation/violation.js';	define("packages/qrcode-scan-payment/components/submit/violation/violation.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../compatible/lib/app_compatible.js"),Component({properties:{shopInfo:{type:Object}},data:{},methods:{closeSuspendToast:function(){wx.navigateBack({delta:1})}}}); 
 			}); 	require("packages/qrcode-scan-payment/components/submit/violation/violation.js");
 		__wxRoute = 'packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/couponlist/couponlist';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/couponlist/couponlist.js';	define("packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/couponlist/couponlist.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../../../../../compatible/lib/app_compatible.js"),Component({properties:{voucherList:{type:Array},selectedIndex:{type:Number}},data:{},methods:{selectCoupon:function(e){var t=e.currentTarget.dataset.couponItem,o=e.currentTarget.dataset.couponIndex,r=t&&t.couponType;t.couponIndex=o,t.promocipher=t.cipher,1!==r&&3!==r&&(console.log(e.currentTarget,"event"),this.triggerEvent("selectCoupon",t))}}}); 
 			}); 	require("packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/couponlist/couponlist.js");
 		__wxRoute = 'packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/giftdetail/giftdetail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/giftdetail/giftdetail.js';	define("packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/giftdetail/giftdetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../../../../../compatible/lib/app_compatible.js"),Component({properties:{},data:{},methods:{}}); 
 			}); 	require("packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/giftdetail/giftdetail.js");
 		__wxRoute = 'packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/promotips/promotips';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/promotips/promotips.js';	define("packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/promotips/promotips.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../../../../../compatible/lib/app_compatible.js"),Component({properties:{showPromoTipsToast:{type:Boolean},tipcontext:{type:String,observer:"tipChange"}},data:{},methods:{closePromoTips:function(){this.triggerEvent("closePromoTips")},tipChange:function(t,e){var o=t.split(/\r?\n/).filter((function(t){return t.length>0}));this.setData({tips:o})}}}); 
 			}); 	require("packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/promotips/promotips.js");
 		__wxRoute = 'packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/voucher/voucher';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/voucher/voucher.js';	define("packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/voucher/voucher.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../../../../../compatible/lib/app_compatible.js"),Component({properties:{availableVoucher:{type:Array},unavailableVoucher:{type:Array},selectedIndex:{type:Number}},data:{},methods:{selectCoupon:function(e){2===e.detail.couponType?this.triggerEvent("selectShopCoupon",e.detail):this.triggerEvent("selectCoupon",e.detail)}},ready:function(){console.log(this.data.availableVoucher,this.data.selectedIndex,"12312312321")}}); 
 			}); 	require("packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/components/voucher/voucher.js");
 		__wxRoute = 'packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/entry/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/entry/index.js';	define("packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/entry/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../../../../compatible/lib/app_compatible.js");var o=require("../../../../../../../../compatible/lib/sparrow.js"),t=require("../../../../../../../../compatible/lib/logan.js"),e=require("../../../../../@dp/pay-promo-static/app/js/generalpromodesk/2.0/promodesk.js"),a=o.login,s=o.request,r=(o.appEntry,o.appBase,o.semver,o.event,o.navigation,o.env),n=o.geo,i=(o.domain,t),p=e;Component({properties:{shopId:{type:Number},productId:{type:Number},price:{type:Number,observer:"priceChange"},platform:{type:Number},quantity:{type:Number,observer:"quantityChange"},productCode:{type:Number},token:{type:String},cityId:{type:Number},phone:{type:Number},biztype:{type:Number}},data:{minusBgColor:"",imgList:[],showPromoTipsToast:!1,promotionChoose:!1,voucherShow:!1,shopVoucherShow:!1,selectedCouponIndex:-1,selectedShopCouponIndex:-1,promotionCode:"",availableVoucher:[],unavailableVoucher:[],availableShopVoucher:[],unavailableShopVoucher:[],isVerifying:!1},methods:{refreshPromoProduct:function(){var o={productid:this.data.productId,productcode:this.data.productCode,price:this.data.price,quantity:this.data.quantity,biztype:this.data.biztype||""},t=Object.assign({},o,{recommend:!0});this.setData({promoproduct:o,context:t})},priceChange:function(o,t){var e=o?"#ffffff":"#E1E1E1";this.setData({minusBgColor:e}),this.refreshPromoProduct(),this.renderPromoUI([{type:"contextchange"}],{})},quantityChange:function(o,t){this.refreshPromoProduct(),this.renderPromoUI([{type:"contextchange"}],{})},openVoucher:function(){this.setData({voucherShow:!0});var o=this.data.couponselect&&this.data.couponselect.promocipher;this.getCouponList(0,o),this.getCouponList(1)},openPromoTips:function(){this.setData({showPromoTipsToast:!0})},closePromoTips:function(){this.setData({showPromoTipsToast:!1})},selectPromo:function(o){if(this.data.price){var t=o.currentTarget.dataset.promoIndex,e=this.data.promos;"selected"===e[t].selectstatus?this.renderPromoUI([{type:"unselectpromotool",promotool:e[t]}]):this.renderPromoUI([{type:"selectpromotool",promotool:e[t]}]),this.triggerEvent("onChange",this.data.promodeskParams)}},imagePreLoad:function(){this.setData({imgList:["https://p1.meituan.net/dpnewvc/00888636c20cbc8d7873db27be0b9823741.png","https://p0.meituan.net/dpnewvc/9b841fc06606acf9516c3b42a8c2d4b72054.png","https://p1.meituan.net/dpnewvc/9fd473f4e163165f84edc16a72b577d44629.png","https://p1.meituan.net/dpnewvc/7ec9157c209aa9b6005453cb37c3cff1672.png"]})},selectCoupon:function(o){console.log(o.detail,"e");var t=o.detail,e=t&&t.couponIndex;console.log(t,"selectedCoupon"),this.setData({selectedCouponIndex:this.data.selectedCouponIndex===e?-1:e}),-1!==this.data.selectedCouponIndex?(this.renderPromoUI([{type:"selectpromotool",promotool:t}]),this.closeVoucherToast()):this.renderPromoUI([{type:"unselectpromotool",promotool:t}]),this.triggerEvent("onChange",this.data.promodeskParams)},selectShopCoupon:function(o){var t=o.detail,e=o.detail&&o.detail.couponIndex;this.setData({selectedShopCouponIndex:this.data.selectedShopCouponIndex===e?-1:e}),-1!==this.data.selectedShopCouponIndex?(this.renderPromoUI([{type:"selectpromotool",promotool:t}]),this.closeShopVoucherToast()):this.renderPromoUI([{type:"unselectpromotool",promotool:t}]),this.triggerEvent("onChange",this.data.promodeskParams)},openShopVoucher:function(){this.setData({shopVoucherShow:!0});var o=this.data.shopcouponselect&&this.data.shopcouponselect.promocipher;this.getCouponList(2,o),this.getCouponList(3)},closeVoucherToast:function(){this.setData({voucherShow:!1})},closeShopVoucherToast:function(){this.setData({shopVoucherShow:!1})},choosePromotion:function(){this.setData({promotionChoose:!this.data.promotionChoose})},renderPromoDesk:function(){return JSON.stringify(p.renderPromoDesk.apply(p,arguments))},promoDeskTrigger:function(){},fetchPromoDesk:function(o){var t=this,e={MAPI_DOMAIN_PRODUCT:"https://mapi.dianping.com",MAPI_DOMAIN_BETA:"https://mapi.51ping.com"};e.MAPI_DOMAIN="test"===r.env?e.MAPI_DOMAIN_BETA:e.MAPI_DOMAIN_PRODUCT,e.API_PROMODESK="/pay/generalpromo/v1/getgeneralpromodesk.jsonp",e.API_GETCOUPONLIST="/pay/generalpromo/v1/getgeneralpromodeskcoupon.jsonp",e.API_PROMOCODE="​/pay/generalpromo/v1/verifygeneralpromodeskcode.jsonp",this.setData({config:e}),this.refreshPromoProduct();var a=Object.assign(this.getPromoParams(),{shopId:this.data.shopId});s.custom({url:e.MAPI_DOMAIN+e.API_PROMODESK,data:a}).then((function(e){if(e&&200==e.statusCode&&e.data&&200==e.data.code){i.log("promoDeskRule:"+e.data.data.promoDeskRule);var a=JSON.parse(e.data.data.promoDeskRule)||"";console.log(a,"promoDeskRule"),t.setData({promoDeskRule:a}),t.renderPromoUI([{type:"contextchange"}]),o&&o()}})).catch((function(o){i.log("优惠台请求出错"+JSON.stringify(o))})).then((function(){t.triggerEvent("onChange",t.data.promodeskParams)}))},renderPromoUI:function(o,t){var e=this.data.context;try{var a=JSON.parse(this.renderPromoDesk(o,e,t=t||this.data.uidrawing&&this.data.uidrawing.state||{},JSON.stringify(this.data.promoDeskRule))),s={amount:a.state.totalpromoamount,cipher:a.state.promocipher,platformamount:a.state.platformpromoamount,shopamount:a.state.shoppromoamount};console.log(a,"uidrawing"),i.log("uidrawing====>"+JSON.stringify(a)),this.setData({uidrawing:a,promos:a.promochoice&&a.promochoice.isdisplay?a.promochoice.promos:[],coupon:a.couponchoice&&a.couponchoice.isdisplay?a.couponchoice:null,shopcoupon:a.shopcouponchoice&&a.shopcouponchoice.isdisplay?a.shopcouponchoice:null,points:a.pointchoice&&a.pointchoice.isdisplay?a.pointchoice:null,hongbao:a.state&&a.state.hongbaorule||null,gifts:a.bookinggiftchoice&&a.bookinggiftchoice.bookinggifts||[],couponInfo:a.state&&a.state.couponselect||{},shopcouponselect:a.state&&a.state.shopcouponselect||{},promoState:a.state,promodeskParams:s}),console.log(this.data,"promos"),this.triggerEvent("onChange",this.data.promodeskParams),this.data.coupon.selectstatus||this.setData({selectedCouponIndex:-1}),this.data.shopcoupon.selectstatus||this.setData({selectedShopCouponIndex:-1})}catch(o){i.log("获得uidrawing 失败"+JSON.stringify(o))}},getPromoParams:function(){return{promoproduct:JSON.stringify(this.data.promoproduct),token:this.data.token||a.getTokenSync(),cityid:n.getCitySync()&&n.getCitySync().cityId||1,platform:this.data.platform||7001e4}},getCouponList:function(o,t){var e=this,a={limit:25,cipher:t||"",start:0,type:o,shopid:e.data.shopId},r=Object.assign(e.getPromoParams(),a);s.custom({url:e.data.config.MAPI_DOMAIN+e.data.config.API_GETCOUPONLIST,data:r}).then((function(t){var a=t&&t.data&&t.data.data&&t.data.data.list;switch(a=a.map((function(t){return e._addAttr(t,o)})),console.log(a,"voucherList"),o){case 0:e.setData({availableVoucher:a});break;case 1:e.setData({unavailableVoucher:a});break;case 2:e.setData({availableShopVoucher:a});break;case 3:e.setData({unavailableShopVoucher:a})}e.data.availableVoucher&&e.data.availableVoucher.forEach((function(o,t){o.id===e.data.couponInfo.id&&e.setData({selectedCouponIndex:t})})),e.data.availableShopVoucher&&e.data.availableShopVoucher.forEach((function(o,t){o.id===e.data.shopcouponselect.id&&e.setData({selectedShopCouponIndex:t})}))}))},getPromoCode:function(o){this.setData({promotionCode:o.detail.value})},usePromotion:function(o){var t=this;if(!this.isVerifying){this.isVerifying=!0;var e={shopid:this.data.shopId,mobileno:this.data.phone,code:this.data.promotionCode},a=Object.assign(this.getPromoParams(),e);s.custom({url:this.data.config.MAPI_DOMAIN+this.data.config.API_PROMOCODE,data:a}).then((function(o){return 200!==o.data.code&&wx.showToast({title:"验证优惠码失败",icon:"none"})})).catch((function(o){return console.log(o)})).then((function(){return t.triggerEvent("onChange",t.data.promodeskParams)}))}},_addAttr:function(o,t){return o.deadlineFlag=this._compareDate(o.endDate),o.thresholdFlag=/无.*门槛/.test(o.limitText),o.descText=this._parseArr(o.descText),o.timeText=this._parseArr(o.timeText),o.ruleText=this._parseArr(o.ruleText),o.couponType=t,o},_parseArr:function(o){return o&&o.map((function(o){return JSON.parse(o)}))},_compareDate:function(o){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now(),e=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"yyyyMMdd";if(o)return o instanceof Date||(o=new Date(o)),t instanceof Date||(t=new Date(t)),(!/yyyy/i.test(e)||o.getFullYear()===t.getFullYear())&&((!/MM/i.test(e)||o.getMonth()===t.getMonth())&&(!/dd/i.test(e)||o.getDate()===t.getDate()))}},ready:function(){this.fetchPromoDesk(),this.imagePreLoad()}}); 
 			}); 	require("packages/qrcode-scan-payment/npm/@gfe/wx-promodesk-component/build/wx-promodesk-component/entry/index.js");
 		__wxRoute = 'packages/qrcode-scan-payment/pages/submit/submit';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/pages/submit/submit.js';	define("packages/qrcode-scan-payment/pages/submit/submit.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js");var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(t[a]=o[a])}return t},e=require("../../util/api.js"),o=require("../../util/util.js"),a=require("../../util/login.js"),r=require("../../../../compatible/lib/sparrow.js"),i=require("../../../../compatible/lib/owl.js");Page({data:{shopInfo:{type:Object},totalPrice:{type:Number,value:0},showToast:{type:Boolean,value:!1},promoUsage:{type:String},discountAmount:{type:Number},afterDiscountPrice:{type:Number},resultParams:{type:Object},initialPrice:"",submitShow:!1,utmSource:"",source:"",clientType:"",showCompliance:!1},onLoad:function(t){var o=this,a=this;(0,e.getDegrade)().then((function(e){var n=e.data&&e.data.degrade,c=r.config.data&&r.config.data.appid,s=e.data&&e.data.config;if(Object.keys(s).map((function(t){c===s[t].appId&&(o.setData({clientType:s[t].clientType}),o.setData({utmSource:t}))})),n)a.goToDegrade(t);else{a.setData({showToast:!1}),t&&t.utm_source&&a.setData({utmSource:t.utm_source}),t&&t.source&&a.setData({source:t.source});var u={unifiedurl:t&&t.q&&decodeURIComponent(t.q)||"",shopid:t&&t.shopid||"",source:t&&t.source||""};a.getShopInfo(u).catch((function(){a.getShopInfo(u,t).catch((function(t){a.setData({submitShow:!1}),i.owl.error.addError("获取商户信息错误",t,!0)}))}))}})).catch((function(e){i.owl.error.addError("降级接口报错",e,!0),a.goToDegrade(t)}))},onShow:function(){this.setData({initialPrice:"",totalPrice:"",promoUsage:""})},convertPrice:function(t){this.setData({totalPrice:t.detail})},complianceShow:function(t){this.setData({showCompliance:!0,resultParams:t.detail})},onChange:function(t){this.setData({promoUsage:t.detail.cipher}),this.setData({discountAmount:t.detail.amount}),this.setData({afterDiscountPrice:(0,o.accSub)(this.data.totalPrice,this.data.discountAmount)})},getShopInfo:function(o,n){var c=this;return(0,a.isLogin)().then((function(a){return(0,e.getBaseInfo)(t({},o,{token:a})).then((function(t){if(!(t.data&&t.data.data&&t.data.data.resultState>0))throw c.setData({submitShow:!1}),n&&c.goToDegrade(n),new Error(t.data&&t.data.msg);var e=t.data&&t.data.data,o={cat_id:10,poi_id:e&&e.shopId,utm_source:n&&n.utm_source};r.lxmina.pageView("c_jdp0I",o),c.setData({shopInfo:e,token:a,cityId:r.geo.getCitySync()&&r.geo.getCitySync().cityId,submitShow:!0}),c.data.source||c.setData({source:e.source})}))})).catch((function(t){return i.owl.error.addError("小程序shopInfo error",t,!0)}))},goToDegrade:function(t){var e="ENV_TEST"===r.env.get()?"https://m.51ping.com/node/booking/scancodepayment/cashier.html":"https://m.dianping.com/node/booking/scancodepayment/cashier.html";if(t.q){var o=r.url.parseUrl(e);o.query=o.query||{},o.query.token="!",o.query.openId="!",o.query.fromQrcode=1,o.query.q=t.q;var a=r.url.stringify(o.uri,o.query,o.hash);r.navigation.redirectTo({url:"/pages/webview/webview?url="+encodeURIComponent(a)})}else if(t.shopid){var i=t.shopid,n=t.source||"";e="".concat(e,"?shopid=").concat(i,"&source=").concat(n,"&token=!&openId=!"),r.navigation.redirectTo({url:"/pages/webview/webview?url="+encodeURIComponent(e)})}else wx.showToast({title:"参数错误",icon:"none",duration:1500}),setTimeout((function(){wx.navigateBack({delta:-1})}),1500)}}); 
 			}); 	require("packages/qrcode-scan-payment/pages/submit/submit.js");
 		__wxRoute = 'packages/qrcode-scan-payment/pages/detail/detail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/qrcode-scan-payment/pages/detail/detail.js';	define("packages/qrcode-scan-payment/pages/detail/detail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../compatible/lib/app_compatible.js");var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var a in r)Object.prototype.hasOwnProperty.call(r,a)&&(t[a]=r[a])}return t},e=require("../../util/api.js"),r=require("../../../../compatible/lib/sparrow.js"),a=require("../../../../compatible/lib/owl.js");Page({data:{couponList:{type:Array},orderDetail:{type:Object},location:{type:Object},urlParams:{type:Object},orderArgs:{type:Object},orderInfo:{type:Object},couponListReq:!1},onLoad:function(t){this.setData({urlParams:t});var e={token:t.token,uniOrderId:t.uniOrderId},a={cat_id:10,order_id:t&&t.uniOrderId,poi_id:t&&t.shopId,utm_source:t&&t.utmSource};r.lxmina.pageView("c_ZSXpg",a),this.setData({orderArgs:e}),this.getOrderDetailInfo(e)},onShow:function(){var t=this,e=this.data.orderArgs;this.getOrderDetailInfo(e),this.setData({orderListener:setInterval((function(){return t.getOrderDetailInfo(e)}),3e3)})},onUnload:function(){clearInterval(this.data.orderListener)},getCouponListInfo:function(a,o){var i=this;4!==a.orderStatus&&2!==a.orderStatus||r.geo.getLocation().then((function(a){return r.geo.getLocCity().then((function(r){return(0,e.getCouponList)(t({},o,{cityId:r.cityId,longitude:a.longitude,latitude:a.latitude})).then((function(t){var e=t.data&&t.data.data&&t.data.data.result;i.setData({couponList:e}),e&&e.length&&i.setData({couponListReq:!0})}))}))}))},getOrderDetailInfo:function(t){var r=this;(0,e.getOrderDetail)(t).then((function(t){var e=t.data&&t.data.data,a={mainOrderId:e.orderId,userPlatform:r.data.urlParams&&r.data.urlParams.platform};r.setData({orderDetail:e}),r.data.couponListReq||r.getCouponListInfo(e,a),r.getOrderInfo(e)})).catch((function(t){return a.owl.error.addError("获取订单详情错误",t,!0)}))},getOrderInfo:function(t){switch(t&&t.orderStatus){case 0:case 1:this.setData({orderInfo:{tipType:"waiting",title:"订单处理中",desc:t.orderStatusMemo}});break;case 2:case 4:this.setData({orderInfo:{tipType:"success",title:"支付成功",desc:t.orderStatusMemo}}),clearInterval(this.data.orderListener);break;case 3:case 5:this.setData({orderInfo:{tipType:"error",title:"支付失败",desc:t.orderStatusMemo}}),clearInterval(this.data.orderListener)}}}); 
 			}); 	require("packages/qrcode-scan-payment/pages/detail/detail.js");
 	