/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx6=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx6:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
function gz$gwx6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_1)return __WXML_GLOBAL__.ops_cached.$gwx6_1
__WXML_GLOBAL__.ops_cached.$gwx6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'&&'],[[7],[3,'data']],[[7],[3,'selNoMap']]])
Z([[7],[3,'$compid__2784']])
Z([3,'formul-modal-cal'])
Z([[6],[[7],[3,'content']],[3,'length']])
Z([3,'__index1'])
Z([3,'g'])
Z([[7],[3,'loopArray1047']])
Z([3,'$LS__temp6'])
Z([[6],[[7],[3,'g']],[3,'$compid__2783']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_1);return __WXML_GLOBAL__.ops_cached.$gwx6_1
}
function gz$gwx6_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_2)return __WXML_GLOBAL__.ops_cached.$gwx6_2
__WXML_GLOBAL__.ops_cached.$gwx6_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2786']])
Z([[7],[3,'title']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_2);return __WXML_GLOBAL__.ops_cached.$gwx6_2
}
function gz$gwx6_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_3)return __WXML_GLOBAL__.ops_cached.$gwx6_3
__WXML_GLOBAL__.ops_cached.$gwx6_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'real-landing-page-image-container'])
Z([3,'anonymousState__temp'])
Z([[7],[3,'$compid__2787']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_3);return __WXML_GLOBAL__.ops_cached.$gwx6_3
}
function gz$gwx6_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_4)return __WXML_GLOBAL__.ops_cached.$gwx6_4
__WXML_GLOBAL__.ops_cached.$gwx6_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_4);return __WXML_GLOBAL__.ops_cached.$gwx6_4
}
function gz$gwx6_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx6_5)return __WXML_GLOBAL__.ops_cached.$gwx6_5
__WXML_GLOBAL__.ops_cached.$gwx6_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-f'])
Z([1,true])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'$compid__1785']])
Z([3,'__index0'])
Z([3,'item'])
Z([[7],[3,'loopArray635']])
Z([3,'$LS__temp4'])
Z([[6],[[7],[3,'item']],[3,'$compid__1784']])
Z([[2,'>'],[[6],[[7],[3,'images']],[3,'length']],[1,0]])
Z([[7],[3,'$compid__1786']])
Z(z[10])
Z([[7],[3,'$compid__1787']])
})(__WXML_GLOBAL__.ops_cached.$gwx6_5);return __WXML_GLOBAL__.ops_cached.$gwx6_5
}
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/index/formul/calModal/index.wxml','./pages/index/formul/formulModal/index.wxml','./pages/index/formul/formul_img/index.wxml','./pages/index/formul/group/index.wxml','./pages/index/formul/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx6_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
var oD=_n('sheet-modal')
_rz(z,oD,'compid',2,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',3,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,4,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_n('group')
_rz(z,tM,'compid',9,oJ,cI,gg)
_(lK,tM)
return lK
}
hG.wxXCkey=4
_2z(z,7,oH,e,s,gg,hG,'g','__index1','$LS__temp6')
cF.wxXCkey=1
_(oD,fE)
_(xC,oD)
}
xC.wxXCkey=1
xC.wxXCkey=3
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx6_2()
var bO=_v()
_(r,bO)
if(_oz(z,0,e,s,gg)){bO.wxVkey=1
var oP=_n('sheet-modal')
_rz(z,oP,'compid',1,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,2,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(bO,oP)
}
bO.wxXCkey=1
bO.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx6_3()
var fS=_v()
_(r,fS)
if(_oz(z,0,e,s,gg)){fS.wxVkey=1
var cT=_n('view')
_rz(z,cT,'class',1,e,s,gg)
var hU=_n('heytea-image')
_rz(z,hU,'compid',3,e,s,gg)
_(cT,hU)
_(fS,cT)
}
fS.wxXCkey=1
fS.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx6_4()
var cW=_v()
_(r,cW)
if(_oz(z,0,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx6_5()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
var e2=_mz(z,'scroll-view',['class',1,'scrollY',1,'style',2],[],e,s,gg)
var b3=_n('navbar')
_rz(z,b3,'compid',4,e,s,gg)
_(e2,b3)
var o4=_v()
_(e2,o4)
var x5=function(f7,o6,c8,gg){
var o0=_n('formul-image')
_rz(z,o0,'compid',9,f7,o6,gg)
_(c8,o0)
return c8
}
o4.wxXCkey=4
_2z(z,7,x5,e,s,gg,o4,'item','__index0','$LS__temp4')
_(lY,e2)
var aZ=_v()
_(lY,aZ)
if(_oz(z,10,e,s,gg)){aZ.wxVkey=1
var cAB=_n('formul-modal')
_rz(z,cAB,'compid',11,e,s,gg)
_(aZ,cAB)
}
var t1=_v()
_(lY,t1)
if(_oz(z,12,e,s,gg)){t1.wxVkey=1
var oBB=_n('cal-modal')
_rz(z,oBB,'compid',13,e,s,gg)
_(t1,oBB)
}
aZ.wxXCkey=1
aZ.wxXCkey=3
t1.wxXCkey=1
t1.wxXCkey=3
}
lY.wxXCkey=1
lY.wxXCkey=3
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
	__wxAppCode__['pages/index/formul/calModal/index.json'] = {"component":true,"usingComponents":{"sheet-modal":"../../../../components/modal/sheet_modal","group":"../group/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/formul/calModal/index.wxml'] = [$gwx6, './pages/index/formul/calModal/index.wxml'];else __wxAppCode__['pages/index/formul/calModal/index.wxml'] = $gwx6( './pages/index/formul/calModal/index.wxml' );
		__wxAppCode__['pages/index/formul/formulModal/index.json'] = {"component":true,"usingComponents":{"sheet-modal":"../../../../components/modal/sheet_modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/formul/formulModal/index.wxml'] = [$gwx6, './pages/index/formul/formulModal/index.wxml'];else __wxAppCode__['pages/index/formul/formulModal/index.wxml'] = $gwx6( './pages/index/formul/formulModal/index.wxml' );
		__wxAppCode__['pages/index/formul/formul_img/index.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/formul/formul_img/index.wxml'] = [$gwx6, './pages/index/formul/formul_img/index.wxml'];else __wxAppCode__['pages/index/formul/formul_img/index.wxml'] = $gwx6( './pages/index/formul/formul_img/index.wxml' );
		__wxAppCode__['pages/index/formul/group/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/formul/group/index.wxml'] = [$gwx6, './pages/index/formul/group/index.wxml'];else __wxAppCode__['pages/index/formul/group/index.wxml'] = $gwx6( './pages/index/formul/group/index.wxml' );
		__wxAppCode__['pages/index/formul/index.json'] = {"usingComponents":{"navbar":"../../../components/Navbar/Navbar","formul-image":"./formul_img/index","formul-modal":"./formulModal/index","cal-modal":"./calModal/index"},"navigationStyle":"custom","disableScroll":true,"transparentTitle":"always","titlePenetrate":"YES","navigationBarTitleText":"","navigationBarBackgroundColor":"#000000","navigationBarTextStyle":"black"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/formul/index.wxml'] = [$gwx6, './pages/index/formul/index.wxml'];else __wxAppCode__['pages/index/formul/index.wxml'] = $gwx6( './pages/index/formul/index.wxml' );
	
	__wxRoute = 'pages/index/formul/calModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/formul/calModal/index.js';	define("pages/index/formul/calModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[453],{2095:function(t,e,n){n(705)},2096:function(t,e,n){},3694:function(t,e,n){n.r(e),n(2095),e=n(27);var o,a=n.n(e),i=(e=n(1),n.n(e)),r=(e=n(5),n.n(e)),p=(e=n(6),e=n.n(e),n(3)),l=n.n(p),c=(p=n(9),n.n(p)),s=(p=n(7),p=n.n(p),n(11)),u=n(0),_=n.n(u);function m(){var t,e;r()(this,m);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=l()(this,(t=m.__proto__||Object.getPrototypeOf(m)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp9","data","loopArray1047","$compid__2784","selNoMap","product","pImg","content","pName","dynamicCal"],t.$AF1Map={},t.customComponents=["SheetModal","Group"],l()(t,e)}n(2096),o=_.a.Component,p()(m,o),e()(m,[{key:"_constructor",value:function(t){c()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=Object(u.genCompid)(e+"$compid__2784"),o=(n=i()(n,2))[0],r=(n=n[1],(m=this.__props).visible),p=m.onCloseModal,l=m.data,c=void 0===(c=m.pImg)?"":c,_=void 0===(_=m.pName)?"":_,m=m.product,y=Object(u.useState)(void 0),d=(y=i()(y,2))[0],g=y[1],f=(Object(u.useEffect)((function(){var t;l&&l.recipe&&l.recipe.recipeAttributeGroupList?(t=new Map,l.recipe.recipeAttributeGroupList.map((function(e){e.recipeAttributeList&&e.recipeAttributeList.length&&t.set(e.no,e.recipeAttributeList[0].no)})),g(t)):g(void 0)}),[l]),y=function(){p()},function(t,e){if(d){d.set(t,e);var n=new Map,o=!0;t=!1,e=void 0;try{for(var a,r=d.entries()[Symbol.iterator]();!(o=(a=r.next()).done);o=!0){var p=a.value,l=i()(p,2);n.set(l[0],l[1])}}catch(n){t=!0,e=n}finally{try{!o&&r.return&&r.return()}finally{if(t)throw e}}g(n)}}),b=function(t){var e;return!!d&&(e=[].concat(a()(d.values()))).length===(t=t.matchingConditionList||[]).length&&JSON.stringify(e)===JSON.stringify(t)},h=Object(u.useMemo)((function(){var t;return l&&l.recipe&&l.recipe.recipeValueList&&(t=l.recipe.recipeValueList.find(b))?[{key:"protein",label:"蛋白质",value:t.protein},{key:"transFattyAcids",label:"反式脂肪酸",value:t.transFat},{key:"carbohydrate",label:"碳水化合物",value:t.carbohydrate},{key:"fat",label:"脂肪",value:t.fat}]:[]}),[d]),v=Object(u.useMemo)((function(){var t;return l&&(t=l.recipe.recipeValueList.find(b))&&void 0!==(t=t.heatQuantity)?t:0}),[d]),$=(this.$AF0=y,l&&d?{height:"100%",backgroundColor:"rgba(0, 0, 0, 0.7)"}:null),A=l&&d?Object(u.internal_inline_style)({backgroundColor:"#FEFFFA"}):null,F=l&&d?Object(u.internal_inline_style)({backgroundColor:l.backgroundColor||"#FEFFFA"}):null,S=l&&d?Object(u.internal_inline_style)({backgroundColor:l.backgroundColor||"#FEFFFA"}):null,O=(this.$AF2=y,y=l&&d?Object(s.c)("img/index/formul/icon-close.png",-1):null,l&&d?l.recipe.recipeAttributeGroupList.map((function(n,o){n={$original:Object(u.internal_get_original)(n)};var a=l&&d?"p-group"+n.$original.name:null,r="caghz"+o,p=(t.$AF1Map[r]=f,l&&d?d.get(n.$original.no)||"":null),c=(o=Object(u.genCompid)(e+"cagizzzzzz"+o,!0),(o=i()(o,2))[0]);return o=o[1],l&&d&&u.propsManager.set({group:n.$original,onPress:t.$AF1.bind(t,r),selNo:p},o,c),{$LS__temp6:a,_$indexKey:r,$LS__temp8:p,$compid__2783:o,$original:n.$original}})):[]);return l&&d&&u.propsManager.set({onCancel:this.$AF0,cancelable:!0,visible:r,wrapperStyle:$},n,o),Object.assign(this.__state,{anonymousState__temp:$,anonymousState__temp2:A,anonymousState__temp3:F,anonymousState__temp4:S,anonymousState__temp9:y,data:l,loopArray1047:O,$compid__2784:n,selNoMap:d,product:m,pImg:c,content:h,pName:_,dynamicCal:v}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),a=1;a<n;a++)o[a-1]=arguments[a];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,o)}},{key:"$AF2",value:function(t){}}]),o=p=m,p.$$events=["$AF2"],p.$$componentPath="pages/index/formul/calModal/index",e=o,Component(n(0).default.createComponent(e))},705:function(t,e,n){t.exports=n.p+"pages/index/formul/calModal/index.wxml"}},[[3694,0,1,2,3]]]); 
 			}); 	require("pages/index/formul/calModal/index.js");
 		__wxRoute = 'pages/index/formul/formulModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/formul/formulModal/index.js';	define("pages/index/formul/formulModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[454],{2093:function(t,e,o){o(704)},2094:function(t,e,o){},3693:function(t,e,o){o.r(e),o(2093),e=o(1);var n,a=o.n(e),i=(e=o(5),o.n(e)),r=(e=o(6),e=o.n(e),o(3)),s=o.n(r),p=(r=o(9),o.n(r)),c=(r=o(7),r=o.n(r),o(11)),l=o(60),_=o(0),u=o.n(_);function m(){var t,e;i()(this,m);for(var o=arguments.length,n=Array(o),a=0;a<o;a++)n[a]=arguments[a];return(e=t=s()(this,(t=m.__proto__||Object.getPrototypeOf(m)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp5","loopArray1050","$compid__2786","title","imgSrcs"],t.$AF1Map={},t.customComponents=["SheetModal"],s()(t,e)}o(2094),n=u.a.Component,r()(m,n),e()(m,[{key:"_constructor",value:function(t){p()(m.prototype.__proto__||Object.getPrototypeOf(m.prototype),"_constructor",this).call(this,t),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=(e=Object(_.genCompid)(e+"$compid__2786"),(e=a()(e,2))[0]),n=(e=e[1],(p=this.__props).visible),i=void 0===(i=p.imgSrcs)?[]:i,r=p.title,s=p.onCloseModal,p=p.bgColor,u=Object(_.useState)(!1),m=(u=a()(u,2))[1],f=(Object(_.useEffect)((function(){}),[n]),u=function(){s()},Object(l.a)((function(t){t=t.detail.scrollTop,r||(100<t&&m(!0),t<=100&&m(!1))}),100),this.$AF0=u,{height:"100%",backgroundColor:"rgba(0, 0, 0, 0.7)"}),$=(p=Object(_.internal_inline_style)({backgroundColor:p||"#FEFFFA"}),this.$AF2=u,u=Object(c.c)("img/index/formul/icon-close.png",-1),i.map((function(e,o){var n=(e={$original:Object(_.internal_get_original)(e)}).$original.id+o;return t.$AF1Map[o="cahbz"+o]=function(){},{$LS__temp4:n,_$indexKey:o,$original:e.$original}})));return _.propsManager.set({onCancel:this.$AF0,cancelable:!0,visible:n,wrapperStyle:f},e,o),Object.assign(this.__state,{anonymousState__temp:f,anonymousState__temp2:p,anonymousState__temp5:u,loopArray1050:$,$compid__2786:e,title:r,imgSrcs:i}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){for(var e,o=arguments.length,n=Array(1<o?o-1:0),a=1;a<o;a++)n[a-1]=arguments[a];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,n)}},{key:"$AF2",value:function(t){}}]),n=r=m,r.$$events=["$AF1","$AF2"],r.$$componentPath="pages/index/formul/formulModal/index",e=n,Component(o(0).default.createComponent(e))},704:function(t,e,o){t.exports=o.p+"pages/index/formul/formulModal/index.wxml"}},[[3693,0,1,2,3]]]); 
 			}); 	require("pages/index/formul/formulModal/index.js");
 		__wxRoute = 'pages/index/formul/formul_img/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/formul/formul_img/index.js';	define("pages/index/formul/formul_img/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[455],{2091:function(t,e,i){i(703)},2092:function(t,e,i){},3692:function(t,e,i){i.r(e),i(2091),e=i(1);var o,n=i.n(e),a=(e=i(5),i.n(e)),r=(e=i(6),e=i.n(e),i(3)),s=i.n(r),p=(r=i(9),i.n(r)),_=(r=i(7),r=i.n(r),i(11)),m=i(0),c=i.n(m),l=(i(2092),i(44)),u=i(28);function h(){var t,e;a()(this,h);for(var i=arguments.length,o=Array(i),n=0;n<i;n++)o[n]=arguments[n];return(e=t=s()(this,(t=h.__proto__||Object.getPrototypeOf(h)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","loopArray1051","$compid__2787","imageHotZoneList"],t.$AF1Map={},t.customComponents=["HeyteaImage"],s()(t,e)}o=c.a.Component,r()(h,o),e()(h,[{key:"_constructor",value:function(t){p()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),i=(e=Object(m.genCompid)(e+"$compid__2787"),(e=n()(e,2))[0]),o=(e=e[1],this.__props),a=u.a.getSysInfo().windowWidth/375,r=o.onPress,s=(o=(s=o.img)||{}).image,p=void 0===(p=o.imageHotZoneList)?[]:p,c=void 0===(o=o.imgEditHeight)?667:o,h=(s=void 0===(s=(o=s||{}).url)?"":s,o=o.id,l.b.isIOS),g=Object(m.useState)(a),d=(g=n()(g,2))[0],f=g[1],$=function(t){r&&r(t)};return g=o+"formula_img",o=Object(_.c)(s,-1),s=!h,this.$AF0=function(t){var e=t.detail.width,i=(t=t.detail.height,u.a.getSysInfo().windowWidth),o=c;e=Number(e)/i,i=Number(t)/e,f(i/o)},h=p.map((function(e,i){var o=(s=(e={$original:Object(m.internal_get_original)(e)}).$original).height,n=s.width,r=s.topSize,s=s.leftSize,p="link"+e.$original.id+i;return t.$AF1Map[i="cahcz"+i]=$.bind(void 0,e.$original),{height:o,width:n,topSize:r,leftSize:s,$LS__temp5:p,_$indexKey:i,$LS__temp7:Object(m.internal_inline_style)({height:o*a+"px",width:n*a+"px",top:r*d+"px",left:s*a+"px"}),$original:e.$original}})),m.propsManager.set({src:o,isConvert:s,mode:"widthFix",className:"real-landing-page-image-item",onLoad:this.$AF0},e,i),Object.assign(this.__state,{anonymousState__temp:g,anonymousState__temp2:o,anonymousState__temp3:s,loopArray1051:h,$compid__2787:e,imageHotZoneList:p}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){for(var e,i=arguments.length,o=Array(1<i?i-1:0),n=1;n<i;n++)o[n-1]=arguments[n];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,o)}}]),o=r=h,r.$$events=["$AF1"],r.$$componentPath="pages/index/formul/formul_img/index",e=o,Component(i(0).default.createComponent(e))},703:function(t,e,i){t.exports=i.p+"pages/index/formul/formul_img/index.wxml"}},[[3692,0,1,2,3]]]); 
 			}); 	require("pages/index/formul/formul_img/index.js");
 		__wxRoute = 'pages/index/formul/group/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/formul/group/index.js';	define("pages/index/formul/group/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[456],{2097:function(t,e,o){o(706)},2098:function(t,e,o){},3695:function(t,e,o){o.r(e),o(2097),e=o(5);var n,a=o.n(e),r=(e=o(6),e=o.n(e),o(3)),i=o.n(r),p=(r=o(9),o.n(r)),s=(r=o(7),r=o.n(r),o(0)),c=o.n(s);function u(){var t,e;a()(this,u);for(var o=arguments.length,n=Array(o),r=0;r<o;r++)n[r]=arguments[r];return(e=t=i()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","loopArray1048","recipeAttributeList","name"],t.$AF0Map={},t.customComponents=[],i()(t,e)}o(2098),n=c.a.Component,r()(u,n),e()(u,[{key:"_constructor",value:function(t){p()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},p=this.__props).group,o=p.onPress,n=p.selNo,a=(p=e||{}).recipeAttributeList,r=void 0===(r=p.name)?"":r,i=function(t){o&&o(e.no,t)},p=(void 0===(p=p.no)?"":p)+"grop",c=(a=void 0===a?[]:a).map((function(e,o){var a=(r=(e={$original:Object(s.internal_get_original)(e)}).$original).no,r=r.name,p=a===n,c="p-group-label-item "+(p?"p-group-label-item-active":"");return t.$AF0Map[o="cagjz"+o]=i.bind(void 0,a),{labelNo:a,labelName:r,isActive:p,className:c,_$indexKey:o,$original:e.$original}}));return Object.assign(this.__state,{anonymousState__temp:p,loopArray1048:c,recipeAttributeList:a,name:r}),this.__state}},{key:"$AF0",value:function(t){for(var e,o=arguments.length,n=Array(1<o?o-1:0),a=1;a<o;a++)n[a-1]=arguments[a];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,n)}}]),n=r=u,r.$$events=["$AF0"],r.$$componentPath="pages/index/formul/group/index",e=n,Component(o(0).default.createComponent(e))},706:function(t,e,o){t.exports=o.p+"pages/index/formul/group/index.wxml"}},[[3695,0,1,2]]]); 
 			}); 	require("pages/index/formul/group/index.js");
 		__wxRoute = 'pages/index/formul/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/index/formul/index.js';	define("pages/index/formul/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[457],{1425:function(t,e,i){i(350)},1426:function(t,e,i){},3260:function(t,e,i){i.r(e),i(1425),e=i(16);var a=i.n(e),n=(e=i(2),i.n(e)),o=(e=i(8),i.n(e)),r=(e=i(1),i.n(e)),c=(e=i(5),i.n(e)),l=(e=i(6),e=i.n(e),i(3)),m=i.n(l),g=(l=i(9),i.n(l)),s=(l=i(7),l=i.n(l),i(0)),p=i.n(s),u=i(44),d=i(13),_=i(22),b=i(11),f=(b=[{productId:[5046,5060],title:"「月观」配方大揭秘",subtitle:"喜茶清爽茗奶茶：优选月观铁观音茶，产自福建金奖茶叶茶园，拒绝香精茶叶。优选广西牧场水牛乳，无奶精轻负担。纯粹顺滑，茶韵悠扬。",productImg:Object(b.c)("/img/index/formul/img-tea-detail1.gif"),materialImg:Object(b.c)("/img/index/formul/month/img-tea-detail-material.png"),materialPopup:[{precent:"16%",title:"广西水牛乳·纯牛乳",img:Object(b.c)("/img/index/formul/month/img_pure_milk.png?v=1")},{precent:"72%",title:"无香精「月观」铁观音茶汤",img:Object(b.c)("/img/index/formul/month/img_tea_soup.png?v=1")},{precent:"6%",title:"无奶精定制轻醇乳",img:Object(b.c)("/img/index/formul/month/img_light_milk.png?v=1")},{precent:"6%",title:"纯粹真蔗糖",img:Object(b.c)("/img/index/formul/month/img_sucrose.png?v=1")}],dimension:"注：以上配比为月观（去冰、推荐甜度）标准SOP",hasCal:!0,nutritionMaterialImgs:[Object(b.c)("/img/index/formul/img_material_sort1_1.png"),Object(b.c)("/img/index/formul/img_material_sort2_1.png")],bottomTip:["*参考食物的热量数据引用于《中国食物成分表（第6版）》（可食用部分克重：以一个苹果约200g计）","*能量等营养成分信息由国家认可的实验室测定，仅为参考值","*实际购买的饮品可能因原料批次、产地、供应季节，生产加工工艺和门店制作过程等原因而有所差异；另外，喜茶会不定期更新产品配方，亦有可能影响上述营养成分数据。（此次数据更新时间为2023年9月）"],shareImageAlipay:Object(b.c)("/img/index/formul/img_share_alipay.jpg"),shareImageWeapp:Object(b.c)("/img/index/formul/img_share_weapp.jpg")},{productId:[5122,5123],title:"「3.8超厚芋泥」配方大揭秘",subtitle:"选用喜茶首款新茶饮专用真牛乳——「3.8源牧甄奶™」：牛乳中含3.8g/100mL原生乳蛋白，100%生牛乳原料制作，0植脂末，0添加。搭配每日现蒸粉糯绵密的双拼芋头泥，和软糯Q弹的芋圆波波。享受「真浓郁」与「超厚实」双重口感。",productImg:Object(b.c)("/img/index/formul/taro/img-tea-detail.gif"),materialImg:Object(b.c)("/img/index/formul/taro/img-tea-detail-material.png"),materialPopup:[{precent:"70%",title:"3.8源牧甄奶",img:Object(b.c)("/img/index/formul/taro/img_pure_milk.png?v=1")},{precent:"22%",title:"定制双拼芋头泥",img:Object(b.c)("/img/index/formul/taro/img_tea_soup.png?v=1")},{precent:"5%",title:"定制芋圆波波",img:Object(b.c)("/img/index/formul/taro/img_light_milk.png?v=1")},{precent:"3%",title:"纯粹真蔗糖",img:Object(b.c)("/img/index/formul/taro/img_sucrose.png?v=1")}],dimension:"注：以上配比为3.8超厚芋泥（去冰、推荐甜度）标准SOP",hasCal:!1,nutritionMaterialImgs:[],bottomTip:["*实际购买的饮品可能因原料批次、产地、供应季节，生产加工工艺和门店制作过程等原因而有所差异；喜茶会不定期更新产品配方，亦有可能影响上述营养成分数据。（此次数据更新时间为2023年10月）"],shareImageAlipay:Object(b.c)("/img/index/formul/taro/img_share_alipay.png"),shareImageWeapp:Object(b.c)("/img/index/formul/taro/img_share_weapp.png")}],i(1426),i(28)),v=i(47),h=b[0];function O(){var t,e;c()(this,O);for(var i=arguments.length,a=Array(i),n=0;n<i;n++)a[n]=arguments[n];return(e=t=m()(this,(t=O.__proto__||Object.getPrototypeOf(O)).call.apply(t,[this].concat(a)))).config={navigationStyle:"custom",disableScroll:!0,transparentTitle:"always",titlePenetrate:"YES",navigationBarTitleText:"",navigationBarBackgroundColor:"#000000",navigationBarTextStyle:"black"},t.$usedState=["anonymousState__temp","anonymousState__temp2","loopArray635","$compid__1785","$compid__1786","$compid__1787","images"],t.$AF0Map={},t.customComponents=["Navbar","FormulImage","FormulModal","CalModal"],m()(t,e)}b=p.a.Component,l()(O,b),e()(O,[{key:"_constructor",value:function(t){g()(O.prototype.__proto__||Object.getPrototypeOf(O.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var t,e=this,i=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),c=Object(s.genCompid)(i+"$compid__1785"),l=(c=r()(c,2))[0],m=(c=c[1],Object(s.genCompid)(i+"$compid__1786")),g=(m=r()(m,2))[0],b=(m=m[1],Object(s.genCompid)(i+"$compid__1787")),O=(b=r()(b,2))[0],j=(b=b[1],Object(s.useState)(!1)),y=(j=r()(j,2))[0],x=j[1],$=(j=Object(s.useState)(!1),(j=r()(j,2))[0]),S=j[1],C=(j=Object(s.useState)([]),(j=r()(j,2))[0]),I=j[1],k=(j=Object(s.useState)(""),(j=r()(j,2))[0]),A=j[1],F=(j=Object(s.useState)(""),(j=r()(j,2))[0]),P=j[1],M=(j=Object(s.useState)(void 0),(j=r()(j,2))[0]),w=j[1],T=(j=Object(s.useState)(void 0),(j=r()(j,2))[0]),B=j[1],z=(j=Object(s.useState)(h),j=r()(j,2),j=Object(s.useState)(""),j=(j=r()(j,2))[0],Object(s.useState)("")),q=(z=r()(z,2))[0],E=z[1],L=(z=Object(s.useState)("#FEFFFA"),(z=r()(z,2))[0]),R=z[1],N=(z=Object(s.useState)(void 0),(z=r()(z,2))[0]),U=z[1],J=(z=Object(s.useState)([]),(z=r()(z,2))[0]),W=z[1],Y=(z=Object(s.useState)(),z=(z=r()(z,2))[0],Object(s.useState)("title")),D=(Y=(Y=r()(Y,2))[0],void 0===(Q=(V=Object(s.useRouter)().params||{}).pName)?"":Q),H=void 0===(Q=V.pImg)?"":Q,K=void 0===(Q=V.productId)?"":Q,Q=void 0===(Q=V.from)?"":Q,G=void 0===(V=V.landId)?"":V,V=p.a.getCurrentPages().length<=1&&"qr"!==Q,X=(u.b.rpx2px(138),f.a.getSysInfo(),Object(s.useEffect)((function(){K?(P(H),A(D),X(+K),d.a.postUserBase({type:"show",data:{eventId:"8.317.3.2"}})):p.a.switchTab({url:_.a.index})}),[]),Object(s.useEffect)((function(){var t,e;M&&M.config&&M.config.qualityRevealPageContent?(t=void 0===(t=M.config.qualityRevealPageContent.imageList)?[]:t,e=(void 0===(e=M.config.productList)?[]:e).find((function(t){return t&&t.id===+K})),B(e),W(t)):W([])}),[M]),t=o()(n.a.mark((function t(i){var a;return n.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,Object(v.r)(i);case 3:0===(a=t.sent).code&&a.data?w(a.data):w(void 0),t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0),w(void 0);case 10:case"end":return t.stop()}}),t,e,[[0,7]])}))),function(e){return t.apply(this,arguments)}),Z=function(){x(!1),E(""),I([])},tt=(this.onShareAppMessage=function(){var t,e;return M?(e=(t=M.config).wechatShareImage,{title:void 0===(t=t.shareTitle)?"":t,path:_.a.productFormul+"?productId="+K,imageUrl:e=e.url,bgImgUrl:e}):{}},function(t){var e,i,a=t.popupPicture;t=t.heatCalculationModule,(a?(e=void 0===(e=a.imageList)?[]:e,i=a.backgroundColor,a=void 0===(a=a.title)?"":a,R(i),E(a),I(e),x):(U(t),S))(!0)}),et=M?{backgroundColor:M.config.qualityRevealPageContent.backgroundColor}:{},it=Object(s.internal_inline_style)(a()({},et));return et=Object(s.internal_inline_style)(a()({},et)),this.$AF1=Z,this.$AF2=function(){S(!1)},Z=J.map((function(t,a){var n=(t={$original:Object(s.internal_get_original)(t)}).$original.image,o=n.id+"formula_images",c="bcicz"+a,l=(e.$AF0Map[c]=tt,a=Object(s.genCompid)(i+"bcidzzzzzz"+a,!0),(a=r()(a,2))[0]);return a=a[1],s.propsManager.set({img:t.$original,onPress:e.$AF0.bind(e,c)},a,l),{image:n,$LS__temp4:o,_$indexKey:c,$compid__1784:a,$original:t.$original}})),s.propsManager.set({bgColor:j,isText:!1,isHome:V,darkIcon:!0,isPosition:!0,isPadding:!0,diyNavigate:"qr"===Q?function(){p.a.redirectTo({url:_.a.landingPage+"?id="+G})}:void 0},c,l),0<J.length&&s.propsManager.set({visible:y,title:q,bgColor:L,scrollTitle:z,type:Y,imgSrcs:C,onCloseModal:this.$AF1},m,g),0<J.length&&s.propsManager.set({visible:$,data:N,onCloseModal:this.$AF2,pImg:F,pName:k,product:T},b,O),Object.assign(this.__state,{anonymousState__temp:it,anonymousState__temp2:et,loopArray635:Z,$compid__1785:c,$compid__1786:m,$compid__1787:b,images:J}),this.__state}},{key:"$AF0",value:function(t){for(var e,i=arguments.length,a=Array(1<i?i-1:0),n=1;n<i;n++)a[n-1]=arguments[n];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,a)}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}}]),b=l=O,l.$$events=[],l.$$componentPath="pages/index/formul/index",(e=b).config={navigationStyle:"custom",disableScroll:!0,transparentTitle:"always",titlePenetrate:"YES",navigationBarTitleText:"",navigationBarBackgroundColor:"#000000",navigationBarTextStyle:"black"},Component(i(0).default.createComponent(e,!0))},350:function(t,e,i){t.exports=i.p+"pages/index/formul/index.wxml"}},[[3260,0,1,2,3]]]); 
 			}); 	require("pages/index/formul/index.js");
 	