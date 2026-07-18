/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx24=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx24:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx24 || [];
function gz$gwx24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_1)return __WXML_GLOBAL__.ops_cached.$gwx24_1
__WXML_GLOBAL__.ops_cached.$gwx24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'报名参赛'])
Z([3,'reload'])
Z([[7],[3,'pageState']])
Z([3,'main page-safe-bottom'])
Z([[2,'!='],[[6],[[7],[3,'detail']],[3,'enroll_fee']],[1,0]])
Z([3,'mt_30r pl_30r pr_30r'])
Z([3,'mb_20r flex justify-between'])
Z([[2,'!='],[[7],[3,'player_info']],[1,null]])
Z(z[7])
Z([1,false])
Z([3,'card-form'])
Z([3,'index'])
Z([3,'field'])
Z([[7],[3,'formFields']])
Z(z[12])
Z([[6],[[7],[3,'field']],[3,'label']])
Z([3,'addPlayerInfo'])
Z([3,'primary'])
Z([3,'submitMatch'])
Z(z[17])
Z([3,'onUsePointConfirm'])
Z([[7],[3,'detail']])
Z([[7],[3,'showUsePoint']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_1);return __WXML_GLOBAL__.ops_cached.$gwx24_1
}
function gz$gwx24_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_2)return __WXML_GLOBAL__.ops_cached.$gwx24_2
__WXML_GLOBAL__.ops_cached.$gwx24_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'城市赛详情'])
Z([3,'loadPage'])
Z([[7],[3,'pageState']])
Z([3,'main page-safe-bottom'])
Z([[2,'!='],[[6],[[7],[3,'detail']],[3,'enroll_fee']],[1,0]])
Z([3,'mt_30r pl_30r pr_30r'])
Z([3,'fs_28r lh_150p flex'])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'custom_gender_switch']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'enroll_man_limits']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'enroll_women_limits']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'detail']],[3,'enroll_limits']],[1,0]])
Z([[2,'!='],[[6],[[7],[3,'detail']],[3,'draw_start_time']],[1,0]])
Z(z[5])
Z([[8],'wxParseData',[[6],[[7],[3,'content']],[3,'nodes']]])
Z([3,'wxParse'])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'agreement_content']],[[6],[[7],[3,'detail']],[3,'showAgreement']]])
Z([3,'自愿参赛承诺书'])
Z([[2,'?:'],[[7],[3,'read']],[1,'onAgreeChange'],[1,'onAgreeShow']])
Z([3,'onAgreeShow'])
Z([[7],[3,'agree']])
Z([[2,'?:'],[[2,'||'],[[6],[[7],[3,'detail']],[3,'buttonText']],[[6],[[7],[3,'detail']],[3,'enrollbtns']]],[1,'10'],[1,'24']])
Z([[2,'&&'],[[6],[[7],[3,'detail']],[3,'countdownLabel']],[[2,'>'],[[6],[[7],[3,'detail']],[3,'countdown']],[1,0]]])
Z([3,'onCountdown'])
Z([3,'reload'])
Z([[6],[[7],[3,'detail']],[3,'countdown']])
Z([3,'14'])
Z([[2,'!'],[[7],[3,'mobilephone']]])
Z([3,'toRegister'])
Z([3,'primary'])
Z([[6],[[7],[3,'detail']],[3,'enrollbtns']])
Z([3,'10'])
Z(z[29])
Z([3,'id'])
Z([[2,'/'],[1,24],[[6],[[6],[[7],[3,'detail']],[3,'enrollbtns']],[3,'length']]])
Z([[2,'||'],[[6],[[7],[3,'detail']],[3,'buttonAction']],[1,'']])
Z([[6],[[7],[3,'item']],[3,'sex']])
Z([[6],[[7],[3,'item']],[3,'disabled']])
Z(z[28])
Z([[6],[[7],[3,'detail']],[3,'buttonText']])
Z(z[30])
Z([3,'12'])
Z([[6],[[7],[3,'detail']],[3,'buttonTextSub']])
Z([[2,'||'],[[6],[[7],[3,'detail']],[3,'buttonSubAction']],[1,'']])
Z([[6],[[7],[3,'detail']],[3,'disabledSub']])
Z(z[28])
Z([[2,'?:'],[[6],[[7],[3,'detail']],[3,'buttonTextSub']],[1,'12'],[1,'24']])
Z(z[34])
Z([[6],[[7],[3,'detail']],[3,'disabled']])
Z(z[28])
Z([[6],[[7],[3,'detail']],[3,'enrollInfo']])
Z([3,'180rpx'])
Z([3,'140rpx'])
Z([3,'138rpx'])
Z([3,'612rpx'])
Z([3,'720rpx'])
Z([[9],[[8],'icons',[[7],[3,'icons']]],[[8],'showShare',[[7],[3,'showShare']]]])
Z([3,'share'])
Z([3,'onAgreeConfirm'])
Z([3,'onAgreeCancel'])
Z([[6],[[7],[3,'detail']],[3,'agreement_content']])
Z([[7],[3,'showAgree']])
Z(z[16])
Z([a,[[7],[3,'host']],[3,'/fila_kids_scan?path\x3d'],[[7],[3,'path']],[3,'\x26id\x3d'],[[6],[[7],[3,'detail']],[3,'id']],[3,'\x26share_uid\x3d'],[[7],[3,'uid']],[3,'\x26utm_source\x3d'],[[7],[3,'utm_source']]])
Z([[6],[[7],[3,'detail']],[3,'poster_src']])
Z([[7],[3,'showPoster']])
Z([a,[[6],[[7],[3,'detail']],[3,'startDateText']],[3,' — '],[[6],[[7],[3,'detail']],[3,'endDateText']]])
Z([a,[[6],[[7],[3,'detail']],[3,'match_city_name']],[3,' · '],[[6],[[7],[3,'detail']],[3,'match_address']]])
Z([3,'扫码查看赛事详情'])
Z([a,[[6],[[7],[3,'detail']],[3,'title']],[3,' '],[[6],[[7],[3,'detail']],[3,'match_group_name']]])
})(__WXML_GLOBAL__.ops_cached.$gwx24_2);return __WXML_GLOBAL__.ops_cached.$gwx24_2
}
function gz$gwx24_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_3)return __WXML_GLOBAL__.ops_cached.$gwx24_3
__WXML_GLOBAL__.ops_cached.$gwx24_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'topH']])
Z([3,'https://img.fishfay.com/fila_kids_club/assets/tennis.267771aaa72840bc639a29453a54dce2.png'])
Z([3,'onTabChange'])
Z([[7],[3,'tabActive']])
Z([[7],[3,'tabs']])
Z([[2,'==='],[[7],[3,'tabActive']],[1,'list']])
Z([3,'#fff'])
Z([3,'onFilterChange'])
Z([[7],[3,'gameFilter']])
Z([[6],[[7],[3,'game']],[3,'params']])
Z([3,'loadPage'])
Z([[7],[3,'pageState']])
Z([3,'tabs-content page-safe-bottom'])
Z([3,'tabs-content'])
Z([[7],[3,'matchContent']])
Z([3,'game-section'])
Z([[8],'wxParseData',[[6],[[7],[3,'matchContent']],[3,'nodes']]])
Z([3,'wxParse'])
Z([3,'tab-panel'])
Z([[2,'!=='],[[7],[3,'tabActive']],[1,'list']])
Z([[6],[[7],[3,'game']],[3,'list']])
Z([3,'id'])
Z([3,'toDetail'])
Z([3,'mt_30r'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[7],[3,'item']])
Z([[2,'||'],[[6],[[7],[3,'matchInfos']],[3,'listImgUrl']],[[7],[3,'match_bg']]])
Z([[6],[[7],[3,'item']],[3,'ended']])
Z([a,[[6],[[7],[3,'item']],[3,'startDateText']],[3,'  |  '],[[6],[[7],[3,'item']],[3,'match_address']]])
Z([[6],[[6],[[7],[3,'item']],[3,'match_status']],[3,'name']])
Z([a,[[6],[[7],[3,'item']],[3,'match_city_name']],[3,'站 · '],[[6],[[7],[3,'item']],[3,'match_group_name']]])
Z([[10],[[7],[3,'game']]])
Z([3,'more'])
Z([[7],[3,'modules']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_3);return __WXML_GLOBAL__.ops_cached.$gwx24_3
}
function gz$gwx24_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_4)return __WXML_GLOBAL__.ops_cached.$gwx24_4
__WXML_GLOBAL__.ops_cached.$gwx24_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'报名参赛'])
Z([3,'loadPage'])
Z([[7],[3,'pageState']])
Z([3,'main page-safe-bottom'])
Z([[2,'=='],[[6],[[7],[3,'detail']],[3,'offline_pay_status']],[1,0]])
Z([[7],[3,'code']])
Z([3,'onCodeChange'])
Z([3,''])
Z([3,'请输入报名码（进群缴费后获取）'])
Z([3,'submitCode'])
Z([3,'small'])
Z([3,'button'])
Z([3,'primary'])
Z([[7],[3,'success']])
Z([3,'报名成功！'])
Z([[8],'wxParseData',[[6],[[7],[3,'result_page_content']],[3,'nodes']]])
Z([3,'wxParse'])
Z([[2,'!='],[[6],[[7],[3,'detail']],[3,'enroll_fee']],[1,0]])
Z([[7],[3,'coupon_info']])
Z([3,'mb_40r mt_60r pl_30r pr_30r'])
Z(z[18])
Z([[2,'=='],[[6],[[7],[3,'coupon_info']],[3,'is_receive_all']],[1,false]])
Z([3,'getcollect'])
Z(z[12])
Z([[6],[[7],[3,'recommend']],[3,'length']])
Z([3,'goBackDetails'])
Z(z[12])
})(__WXML_GLOBAL__.ops_cached.$gwx24_4);return __WXML_GLOBAL__.ops_cached.$gwx24_4
}
__WXML_GLOBAL__.ops_set.$gwx24=z;
__WXML_GLOBAL__.ops_init.$gwx24=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/region-match/enroll/index.wxml','/template/fail.wxml','./pages/region-match/match/index.wxml','/template/wxParse/wxParse.wxml','/template/share.wxml','./pages/region-match/overview/index.wxml','/template/more.wxml','./pages/region-match/result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_1()
var oB=e_[x[0]].i
_ai(oB,x[1],e_,x[0],1,1)
var xC=_n('navbar')
_rz(z,xC,'title',0,e,s,gg)
_(r,xC)
var oD=_mz(z,'page-holder',['bind:retry',1,'state',1],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',3,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,4,e,s,gg)){cF.wxVkey=1
}
var hG=_n('view')
_rz(z,hG,'class',5,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',6,e,s,gg)
var lK=_n('section-title')
_(cI,lK)
var oJ=_v()
_(cI,oJ)
if(_oz(z,7,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
var aL=_mz(z,'van-cell-group',['border',9,'customClass',1],[],e,s,gg)
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_mz(z,'van-cell',['center',-1,'title',15],[],oP,bO,gg)
_(xQ,fS)
return xQ
}
tM.wxXCkey=4
_2z(z,13,eN,e,s,gg,tM,'field','index','field')
_(oH,aL)
}
else{oH.wxVkey=2
var cT=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',16,'type',1],[],e,s,gg)
_(oH,cT)
}
oH.wxXCkey=1
oH.wxXCkey=3
oH.wxXCkey=3
_(fE,hG)
cF.wxXCkey=1
_(oD,fE)
_(r,oD)
var hU=_n('footer-bar')
var oV=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',18,'type',1],[],e,s,gg)
_(hU,oV)
_(r,hU)
var cW=_mz(z,'point-confirmation',['bind:usePointConfirm',20,'detail',1,'show',2],[],e,s,gg)
_(r,cW)
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
d_[x[2]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx24_2()
var lY=e_[x[2]].i
_ai(lY,x[3],e_,x[2],1,1)
_ai(lY,x[4],e_,x[2],2,2)
var aZ=_n('navbar')
_rz(z,aZ,'title',0,e,s,gg)
_(r,aZ)
var t1=_mz(z,'page-holder',['bind:retry',1,'state',1],[],e,s,gg)
var e2=_n('view')
_rz(z,e2,'class',3,e,s,gg)
var b3=_v()
_(e2,b3)
if(_oz(z,4,e,s,gg)){b3.wxVkey=1
}
var o4=_n('view')
_rz(z,o4,'class',5,e,s,gg)
var o6=_n('section-title')
_(o4,o6)
var f7=_n('view')
_rz(z,f7,'class',6,e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,7,e,s,gg)){c8.wxVkey=1
var h9=_v()
_(c8,h9)
if(_oz(z,8,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(c8,o0)
if(_oz(z,9,e,s,gg)){o0.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
}
else{c8.wxVkey=2
var cAB=_v()
_(c8,cAB)
if(_oz(z,10,e,s,gg)){cAB.wxVkey=1
}
cAB.wxXCkey=1
}
c8.wxXCkey=1
_(o4,f7)
var x5=_v()
_(o4,x5)
if(_oz(z,11,e,s,gg)){x5.wxVkey=1
}
x5.wxXCkey=1
_(e2,o4)
var oBB=_n('view')
_rz(z,oBB,'class',12,e,s,gg)
var lCB=_n('section-title')
_(oBB,lCB)
var aDB=_v()
_(oBB,aDB)
var tEB=_oz(z,14,e,s,gg)
var eFB=_gd(x[2],tEB,e_,d_)
if(eFB){
var bGB=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
aDB.wxXCkey=3
eFB(bGB,bGB,aDB,gg)
gg.f=cur_globalf
}
else _w(tEB,x[2],4,1724)
_(e2,oBB)
b3.wxXCkey=1
_(t1,e2)
_(r,t1)
var oHB=_n('footer-bar')
var xIB=_v()
_(oHB,xIB)
if(_oz(z,15,e,s,gg)){xIB.wxVkey=1
var oJB=_mz(z,'agreement-checkbox',['agreement',16,'bind:change',1,'bind:viewAgreement',2,'checked',3],[],e,s,gg)
_(xIB,oJB)
}
var fKB=_n('van-row')
var cLB=_n('van-col')
_rz(z,cLB,'span',20,e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,21,e,s,gg)){hMB.wxVkey=1
var oNB=_mz(z,'van-count-down',['useSlot',-1,'bind:change',22,'bind:finish',1,'time',2],[],e,s,gg)
_(hMB,oNB)
}
hMB.wxXCkey=1
hMB.wxXCkey=3
_(fKB,cLB)
var cOB=_n('van-col')
_rz(z,cOB,'span',25,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,26,e,s,gg)){oPB.wxVkey=1
var lQB=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',27,'type',1],[],e,s,gg)
_(oPB,lQB)
}
else if(_oz(z,29,e,s,gg)){oPB.wxVkey=2
var aRB=_n('van-row')
_rz(z,aRB,'gutter',30,e,s,gg)
var tSB=_v()
_(aRB,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_n('van-col')
_rz(z,fYB,'span',33,oVB,bUB,gg)
var cZB=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',34,'data-sex',1,'disabled',2,'type',3],[],oVB,bUB,gg)
_(fYB,cZB)
_(xWB,fYB)
return xWB
}
tSB.wxXCkey=4
_2z(z,31,eTB,e,s,gg,tSB,'item','index','id')
_(oPB,aRB)
}
else if(_oz(z,38,e,s,gg)){oPB.wxVkey=3
var h1B=_n('van-row')
_rz(z,h1B,'gutter',39,e,s,gg)
var o2B=_n('van-col')
_rz(z,o2B,'span',40,e,s,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,41,e,s,gg)){c3B.wxVkey=1
var o4B=_mz(z,'van-button',['block',-1,'plain',-1,'square',-1,'bind:click',42,'disabled',1,'type',2],[],e,s,gg)
_(c3B,o4B)
}
else{c3B.wxVkey=2
}
c3B.wxXCkey=1
c3B.wxXCkey=3
_(h1B,o2B)
var l5B=_n('van-col')
_rz(z,l5B,'span',45,e,s,gg)
var a6B=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',46,'disabled',1,'type',2],[],e,s,gg)
var t7B=_v()
_(a6B,t7B)
if(_oz(z,49,e,s,gg)){t7B.wxVkey=1
}
t7B.wxXCkey=1
_(l5B,a6B)
_(h1B,l5B)
_(oPB,h1B)
}
oPB.wxXCkey=1
oPB.wxXCkey=3
oPB.wxXCkey=3
oPB.wxXCkey=3
_(fKB,cOB)
_(oHB,fKB)
xIB.wxXCkey=1
xIB.wxXCkey=3
_(r,oHB)
var e8B=_mz(z,'movable-float',['bottom',50,'height',1,'width',2,'x',3,'y',4],[],e,s,gg)
_(r,e8B)
var b9B=_v()
_(r,b9B)
var o0B=_oz(z,56,e,s,gg)
var xAC=_gd(x[2],o0B,e_,d_)
if(xAC){
var oBC=_1z(z,55,e,s,gg) || {}
var cur_globalf=gg.f
b9B.wxXCkey=3
xAC(oBC,oBC,b9B,gg)
gg.f=cur_globalf
}
else _w(o0B,x[2],12,14)
var fCC=_mz(z,'agreement-popup',['bind:agree',57,'bind:disagree',1,'content',2,'show',3,'title',4],[],e,s,gg)
_(r,fCC)
var cDC=_mz(z,'poster-popup',['code',62,'image',1,'show',2,'text1',3,'text2',4,'tip',5,'title',6],[],e,s,gg)
cDC.rawAttr={"model:show":"{{showPoster}}",};_(r,cDC)
lY.pop()
lY.pop()
return r
}
e_[x[2]]={f:m1,j:[],i:[],ti:[x[3],x[4]],ic:[]}
d_[x[5]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx24_3()
var oFC=e_[x[5]].i
_ai(oFC,x[3],e_,x[5],1,1)
_ai(oFC,x[6],e_,x[5],2,2)
var cGC=_n('navbar')
_(r,cGC)
var oHC=_n('van-sticky')
_rz(z,oHC,'offsetTop',0,e,s,gg)
var aJC=_mz(z,'activity-tabs',['bgIcon',1,'bind:change',1,'active',2,'tabs',3],[],e,s,gg)
aJC.rawAttr={"model:active":"{{tabActive}}",};_(oHC,aJC)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,5,e,s,gg)){lIC.wxVkey=1
var tKC=_mz(z,'filter-bar',['background',6,'bind:change',1,'configs',2,'defaultValues',3],[],e,s,gg)
_(lIC,tKC)
}
lIC.wxXCkey=1
lIC.wxXCkey=3
_(r,oHC)
var eLC=_mz(z,'page-holder',['bind:retry',10,'state',1],[],e,s,gg)
var bMC=_mz(z,'view',['class',12,'id',1],[],e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,14,e,s,gg)){oNC.wxVkey=1
var xOC=_n('view')
_rz(z,xOC,'class',15,e,s,gg)
var oPC=_n('section-title')
_(xOC,oPC)
var fQC=_v()
_(xOC,fQC)
var cRC=_oz(z,17,e,s,gg)
var hSC=_gd(x[5],cRC,e_,d_)
if(hSC){
var oTC=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
fQC.wxXCkey=3
hSC(oTC,oTC,fQC,gg)
gg.f=cur_globalf
}
else _w(cRC,x[5],8,821)
_(oNC,xOC)
}
var cUC=_mz(z,'view',['class',18,'hidden',1],[],e,s,gg)
var oVC=_v()
_(cUC,oVC)
var lWC=function(tYC,aXC,eZC,gg){
var o2C=_mz(z,'view',['bind:tap',22,'class',1,'data-id',2,'data-item',3],[],tYC,aXC,gg)
var x3C=_mz(z,'match-card',['bg',26,'ended',1,'subTitle',2,'tag',3,'title',4],[],tYC,aXC,gg)
_(o2C,x3C)
_(eZC,o2C)
return eZC
}
oVC.wxXCkey=4
_2z(z,20,lWC,e,s,gg,oVC,'item','index','id')
var o4C=_v()
_(cUC,o4C)
var f5C=_oz(z,32,e,s,gg)
var c6C=_gd(x[5],f5C,e_,d_)
if(c6C){
var h7C=_1z(z,31,e,s,gg) || {}
var cur_globalf=gg.f
o4C.wxXCkey=3
c6C(h7C,h7C,o4C,gg)
gg.f=cur_globalf
}
else _w(f5C,x[5],8,1394)
_(bMC,cUC)
var o8C=_n('custom-module')
_rz(z,o8C,'content',33,e,s,gg)
_(bMC,o8C)
oNC.wxXCkey=1
oNC.wxXCkey=3
_(eLC,bMC)
_(r,eLC)
oFC.pop()
oFC.pop()
return r
}
e_[x[5]]={f:m2,j:[],i:[],ti:[x[3],x[6]],ic:[]}
d_[x[7]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx24_4()
var o0C=e_[x[7]].i
_ai(o0C,x[3],e_,x[7],1,1)
_ai(o0C,x[4],e_,x[7],2,2)
var lAD=_n('navbar')
_rz(z,lAD,'title',0,e,s,gg)
_(r,lAD)
var aBD=_mz(z,'page-holder',['bind:retry',1,'state',1],[],e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'class',3,e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,4,e,s,gg)){eDD.wxVkey=1
var fID=_mz(z,'van-field',['center',-1,'useButtonSlot',-1,':value',5,'bind:change',1,'label',2,'placeholder',3],[],e,s,gg)
var cJD=_mz(z,'van-button',['bind:click',9,'size',1,'slot',2,'type',3],[],e,s,gg)
_(fID,cJD)
_(eDD,fID)
}
var bED=_v()
_(tCD,bED)
if(_oz(z,13,e,s,gg)){bED.wxVkey=1
var hKD=_n('success')
_rz(z,hKD,'title',14,e,s,gg)
_(bED,hKD)
}
var oLD=_v()
_(tCD,oLD)
var cMD=_oz(z,16,e,s,gg)
var oND=_gd(x[7],cMD,e_,d_)
if(oND){
var lOD=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
oLD.wxXCkey=3
oND(lOD,lOD,oLD,gg)
gg.f=cur_globalf
}
else _w(cMD,x[7],4,610)
var oFD=_v()
_(tCD,oFD)
if(_oz(z,17,e,s,gg)){oFD.wxVkey=1
}
var xGD=_v()
_(tCD,xGD)
if(_oz(z,18,e,s,gg)){xGD.wxVkey=1
var aPD=_n('view')
_rz(z,aPD,'class',19,e,s,gg)
var eRD=_n('coupon-list')
_rz(z,eRD,'coupon',20,e,s,gg)
_(aPD,eRD)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,21,e,s,gg)){tQD.wxVkey=1
var bSD=_mz(z,'van-button',['block',-1,'bindtap',22,'type',1],[],e,s,gg)
_(tQD,bSD)
}
tQD.wxXCkey=1
tQD.wxXCkey=3
_(xGD,aPD)
}
var oHD=_v()
_(tCD,oHD)
if(_oz(z,24,e,s,gg)){oHD.wxVkey=1
var oTD=_n('section-title')
_(oHD,oTD)
}
eDD.wxXCkey=1
eDD.wxXCkey=3
bED.wxXCkey=1
bED.wxXCkey=3
oFD.wxXCkey=1
xGD.wxXCkey=1
xGD.wxXCkey=3
oHD.wxXCkey=1
oHD.wxXCkey=3
_(aBD,tCD)
_(r,aBD)
var xUD=_n('footer-bar')
var oVD=_mz(z,'van-button',['block',-1,'square',-1,'bind:click',25,'type',1],[],e,s,gg)
_(xUD,oVD)
_(r,xUD)
o0C.pop()
o0C.pop()
return r
}
e_[x[7]]={f:m3,j:[],i:[],ti:[x[3],x[4]],ic:[]}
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
	__wxAppCode__['pages/region-match/enroll/index.json'] = {"navigationBarTitleText":"报名参赛","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/region-match/enroll/index.wxml'] = [$gwx24, './pages/region-match/enroll/index.wxml'];else __wxAppCode__['pages/region-match/enroll/index.wxml'] = $gwx24( './pages/region-match/enroll/index.wxml' );
		__wxAppCode__['pages/region-match/match/index.json'] = {"navigationBarTitleText":"城市赛详情","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/region-match/match/index.wxml'] = [$gwx24, './pages/region-match/match/index.wxml'];else __wxAppCode__['pages/region-match/match/index.wxml'] = $gwx24( './pages/region-match/match/index.wxml' );
		__wxAppCode__['pages/region-match/overview/index.json'] = {"navigationBarTitleText":"城市赛详情","usingComponents":{"van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/region-match/overview/index.wxml'] = [$gwx24, './pages/region-match/overview/index.wxml'];else __wxAppCode__['pages/region-match/overview/index.wxml'] = $gwx24( './pages/region-match/overview/index.wxml' );
		__wxAppCode__['pages/region-match/result/index.json'] = {"navigationBarTitleText":"报名参赛","usingComponents":{"coupon-list":"../../components/coupon-list/index","subscribe-msg-tips":"../../components/subscribe-msg-tips/index","van-datetime-picker":"../../../@vant/weapp/dist/datetime-picker/index","van-toast":"../../../@vant/weapp/dist/toast/index","van-button":"../../../@vant/weapp/dist/button/index","van-calendar":"../../../@vant/weapp/dist/calendar/index","van-card":"../../../@vant/weapp/dist/card/index","van-cell":"../../../@vant/weapp/dist/cell/index","van-cell-group":"../../../@vant/weapp/dist/cell-group/index","van-checkbox":"../../../@vant/weapp/dist/checkbox/index","van-checkbox-group":"../../../@vant/weapp/dist/checkbox-group/index","van-field":"../../../@vant/weapp/dist/field/index","van-icon":"../../../@vant/weapp/dist/icon/index","van-loading":"../../../@vant/weapp/dist/loading/index","van-picker":"../../../@vant/weapp/dist/picker/index","van-popup":"../../../@vant/weapp/dist/popup/index","van-search":"../../../@vant/weapp/dist/search/index","van-stepper":"../../../@vant/weapp/dist/stepper/index","van-steps":"../../../@vant/weapp/dist/steps/index","van-swipe-cell":"../../../@vant/weapp/dist/swipe-cell/index","van-tab":"../../../@vant/weapp/dist/tab/index","van-tabs":"../../../@vant/weapp/dist/tabs/index","van-tag":"../../../@vant/weapp/dist/tag/index","van-action-sheet":"../../../@vant/weapp/dist/action-sheet/index","van-dialog":"../../../@vant/weapp/dist/dialog/index","van-notice-bar":"../../../@vant/weapp/dist/notice-bar/index","van-radio":"../../../@vant/weapp/dist/radio/index","van-radio-group":"../../../@vant/weapp/dist/radio-group/index","van-dropdown-menu":"../../../@vant/weapp/dist/dropdown-menu/index","van-dropdown-item":"../../../@vant/weapp/dist/dropdown-item/index","van-empty":"../../../@vant/weapp/dist/empty/index","van-overlay":"../../../@vant/weapp/dist/overlay/index","van-count-down":"../../../@vant/weapp/dist/count-down/index","van-uploader":"../../../@vant/weapp/dist/uploader/index","van-sticky":"../../../@vant/weapp/dist/sticky/index","van-transition":"../../../@vant/weapp/dist/transition/index","van-row":"../../../@vant/weapp/dist/row/index","van-col":"../../../@vant/weapp/dist/col/index","convert-image":"../../../components/convertImg/convertImg","navbar":"../../../components/navbar/index","nav-box":"../../../components/nav/nav-box/index","nav-holder":"../../../components/nav/nav-holder/index","nav-logo":"../../../components/nav/nav-logo/index","mp-loading":"../../../components/mp-loading/index","register-dialog":"../../../components/register-dialog/index","exchangeList":"../../../components/exchangeList/index","custom-module":"../../../components/custom-module/index","module-index":"../../../components/custom-module/module-index/index","filter-bar":"../../../components/filter-bar/filter-bar","state-tag":"../../../components/state-tag/state-tag","tabs":"../../../components/tabs/index","empty":"../../../components/empty/index","footer-bar":"../../../components/footer-bar/footer-bar","agreement-checkbox":"../../../components/agreement-checkbox/agreement-checkbox","agreement-popup":"../../../components/agreement-popup/agreement-popup","pagination":"../../../components/pagination/index","success":"../../../components/success/success","section-title":"../../../components/section-title/section-title","qrcode":"../../../components/qrcode/qrcode","writeoff-popup":"../../../components/writeoff-popup/writeoff-popup","radio-buttons":"../../../components/radio-buttons/radio-buttons","poster-popup":"../../../components/poster-popup/poster-popup","activity-tabs":"../../../components/activity-tabs/activity-tabs","match-card":"../../../components/match-card/match-card","movable-float":"../../../components/movable-float/movable-float","event-card":"../../../components/event-card/event-card","page-holder":"../../../components/page-holder/page-holder","point-confirmation":"../../../components/point-confirmation/point-confirmation","privacy-popup":"../../../components/privacy-popup/privacy-popup"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/region-match/result/index.wxml'] = [$gwx24, './pages/region-match/result/index.wxml'];else __wxAppCode__['pages/region-match/result/index.wxml'] = $gwx24( './pages/region-match/result/index.wxml' );
	
	__wxRoute = 'pages/region-match/overview/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/region-match/overview/index.js';	define("pages/region-match/overview/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[6975],{50257:(t,e,a)=>{var n=a(19193),i=n(a(98896)),r=n(a(80843)),s=n(a(70050)),o=n(a(40516));function c(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),a.push.apply(a,n)}return a}function u(t){for(var e=1;e<arguments.length;e++){var a=null!=arguments[e]?arguments[e]:{};e%2?c(Object(a),!0).forEach((function(e){(0,r.default)(t,e,a[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):c(Object(a)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(a,e))}))}return t}a(28633);var l,d,h,p=getApp(),f=p.globalData,m=f.icons,g=f.topH,v=f.PAGE_MODULES,b=a(23939),w=b.checkAndToRegistered,_=b.setShareAppMessage,O=a(12328),D=a(34282).post,P=a(9092).utmEvent,S=a(41038),y="/gatepath/wechat.club.match.getMatchList",M={WAITING:"待发布",SIGN_UP:"报名中",IN_PLAY:"比赛中",COMPLETED:"比赛完成",CLOSE:"异常关闭"};Page({data:{icons:m,topH:g,detail:null,pageState:"loading",tabActive:"intro",tabs:[{name:"intro",title:"赛事概览"},{name:"list",title:"赛事列表"},{name:"review",title:"赛事回顾"}],gameFilter:[{prop:"city",title:"比赛城市",options:[{id:0,name:"全部",alias:"比赛城市"}]},{prop:"group",title:"组别",options:[{id:0,name:"全部",alias:"全部组别"}]},{prop:"state",title:"状态",options:[{id:0,name:"全部",alias:"全部状态"}]}],picker:{show:!1,target:null,filter:null,data:[]},game:{more:null,limit:10,page:1,list:[],params:{city:0,group:0,state:0}}},onPageScroll:function(){},onTabChange:function(t){wx.pageScrollTo({selector:"#tabs-content",offsetTop:-g-100}),this.setData({tabActive:t.detail.name})},getMatchOverView:(h=(0,o.default)(i.default.mark((function t(){var e,a,n,r,s,o=this;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=this.data.options.id_match,t.next=3,D({url:"/gatepath/wechat.club.match.getMatchOverView",loading:!0,data:{id:e},success:function(){return o.setData({pageState:"success"})},fail:function(){return o.setData({pageState:"error"})}});case 3:a=t.sent,n=a.data,r=n.status,s=n.data,1===r&&(O.wxParse("matchContent","html",s.match_content,this,0),this.setData({detail:s}));case 8:case"end":return t.stop()}}),t,this)}))),function(){return h.apply(this,arguments)}),getMatchSelect:(d=(0,o.default)(i.default.mark((function t(){var e,a,n,r,o,c,u,l,d,h,p,f;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=this.data,a=e.gameFilter,n=e.options,r=n.id_match,o=a[0].options,c=a[1].options,u=a[2].options,t.next=7,D({url:"/gatepath/wechat.club.match.getMatchSelect",loading:!0,data:{id:r}});case 7:if(l=t.sent,d=l.data,h=d.status,p=d.data,1===h){for(f in p)p[f].forEach((function(t){t.id=t.did,delete t.did}));this.setData({"gameFilter[0].options":[].concat((0,s.default)(o),(0,s.default)(p.match_city)),"gameFilter[1].options":[].concat((0,s.default)(c),(0,s.default)(p.match_group)),"gameFilter[2].options":[].concat((0,s.default)(u),(0,s.default)(p.match_status))})}case 12:case"end":return t.stop()}}),t,this)}))),function(){return d.apply(this,arguments)}),getMatchList:(l=(0,o.default)(i.default.mark((function t(){var e,a,n,r,o,c,l,d,h,p,f,m,g,v,b,w=arguments;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e=w.length>0&&void 0!==w[0]?w[0]:1,a=this.data,n=a.game,r=a.options,o=r.id_match,c=n.limit,l=n.params,d=n.more,1===e||!1!==d){t.next=6;break}return t.abrupt("return");case 6:return t.next=8,D({url:y,loading:!0,data:{id_match:o,page:e,limit:c,id_match_city:l.city,id_match_group:l.group,id_match_status:l.state}});case 8:h=t.sent,p=h.data,f=p.status,m=p.data,1===f&&(g=c*e<m.total,v=m.list.map((function(t){var e=t.match_time.split("至")[0];return u(u({},t),{},{startDateText:S(e).format("YYYY.MM"),ended:![M.SIGN_UP].includes(t.match_status.name)})})),b=1===e?v:[].concat((0,s.default)(this.data.game.list),(0,s.default)(v)),this.setData({"game.list":b,"game.page":e,"game.more":g}));case 13:case"end":return t.stop()}}),t,this)}))),function(){return l.apply(this,arguments)}),loadPage:function(t,e){var a=this;return(0,o.default)(i.default.mark((function n(){var r,s,o,c,u,l,d,h;return i.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,D({url:v,data:{id:7777,alias:t}});case 2:if(r=n.sent,s=r.data,o=s.status,c=s.data,1===o)if(1==e)a.setData({modules:null==c?void 0:c.items});else if(2==e){for(l in u={},null==c?void 0:c.items)h=c.items[l],"match-bg"==(null===(d=h.component)||void 0===d?void 0:d.id)&&(u.listImgUrl=h.data[0].imgUrl);a.setData({matchInfos:u})}case 7:case"end":return n.stop()}}),n)})))()},toDetail:function(t){return(0,o.default)(i.default.mark((function e(){var a,n,r,s;return i.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,w();case 2:if(e.sent){e.next=4;break}return e.abrupt("return");case 4:a=t.currentTarget.dataset,n=a.item,r=a.id,console.log("🚀 ~ toDetail ~ item:",n),s={utm_source:r,utm_source_name:" ".concat(n.match_city_name,"站 · ").concat(n.match_group_name)},P(p,s),wx.navigateTo({url:"/pages/region-match/match/index?id=".concat(r)});case 9:case"end":return e.stop()}}),e)})))()},onLoad:function(t){var e=t.active,a=this.data.tabActive;this.setData({tabActive:e||a,options:t}),this.getMatchOverView(),this.regionGameReview(t.id_match),this.regionGetGamePage(t.id_match),this.getMatchSelect(),this.getMatchList()},regionGameReview:function(t){var e="event_review_".concat(t);this.loadPage(e,1)},regionGetGamePage:function(t){var e="event_game_".concat(t);this.loadPage(e,2)},onFilterChange:function(t){this.setData({"game.params":t.detail.model}),this.getMatchList()},onReady:function(){},onShow:function(){},onHide:function(){},onPullDownRefresh:function(){},onReachBottom:function(){"list"===this.data.tabActive&&this.getMatchList(this.data.game.page+1)},setSharepMessage:function(t){var e=this.data,a=e.tabActive,n=e.detail,i="page_match_".concat(n.id),r=u({},p.globalData).pageShareInfos[i],s=n.banner,o=n.title,c={path:"/pages/region-match/overview/index?active=".concat(a)};return void 0===r?(c.title=o,c.imageUrl=s):c.alias=i,_(c,p,t)},onShareAppMessage:function(){return this.setSharepMessage()},onShareTimeline:function(){return this.setSharepMessage(!0)}})},28633:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(50257,t(t.s=50257)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/region-match/overview/index.js");
 		__wxRoute = 'pages/region-match/match/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/region-match/match/index.js';	define("pages/region-match/match/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[6854],{27453:(t,e,a)=>{var n=a(19193),o=n(a(98896)),s=n(a(40516));a(62794);var r=getApp(),i=r.globalData,l=i.icons,u=i.topH,c=i.GET_USERINFO_URL,d=i.utm_obj,h=a(23939),m=h.checkBindPhone,g=h.setShareAppMessage,f=a(12328),w=a(41038),x=a(34282).post,_=a(91699);Page({data:{icons:l,topH:u,host:_.host,detail:null,mobilephone:"",pageState:"loading",showAgreement:!1,agree:!1,read:!1,showAgree:!1,agreeFromEnroll:!1,path:"/pages/region-match/match/index"},loadCenter:function(){var t=this;return(0,s.default)(o.default.mark((function e(){var a,n,s,r,i,l;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,x({url:c,data:{}});case 2:a=e.sent,n=a.data,s=n.status,r=n.data,1===s&&t.setData({mobilephone:null===(i=r.user_info)||void 0===i?void 0:i.mobilephone,uid:null===(l=r.user_info)||void 0===l?void 0:l.uid});case 7:case"end":return e.stop()}}),e)})))()},getEnrollMatchDetail:function(){var t=this;return(0,s.default)(o.default.mark((function e(){var a,n,s,r,i,l,u,c,d,h;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data.options.id,e.next=3,x({url:"/gatepath/wechat.club.match.getEnrollMatchDetail",data:{id_match:a},success:function(){return t.setData({pageState:"success"})},fail:function(){return t.setData({pageState:"error"})}});case 3:if(n=e.sent,s=n.data,r=s.status,i=s.data,1!==r){e.next=47;break}i.startDateText=w(i.start_time).format("YYYY/MM/DD"),i.endDateText=w(i.end_time).format("YYYY/MM/DD"),i.signUpTimeText=w(i.enroll_start_time).format("YYYY/MM/DD HH:mm:ss"),i.signEndTimeText=w(i.enroll_end_time).format("YYYY/MM/DD HH:mm:ss"),i.drawTimeText=w(i.draw_start_time).format("YYYY/MM/DD HH:mm:ss"),i.startTimeText=w(i.start_time).format("YYYY/MM/DD HH:mm:ss"),f.wxParse("content","html",i.content,t,0),e.t0=i.match_status,e.next=8===e.t0?18:7===e.t0||6===e.t0||5===e.t0?22:4===e.t0?26:3===e.t0?32:2===e.t0?36:1===e.t0?39:45;break;case 18:return i.statusText="比赛未开始",i.buttonText="比赛未开始",i.disabled=!0,e.abrupt("break",45);case 22:return i.statusText="已结束",i.buttonText="比赛已结束",i.disabled=!0,e.abrupt("break",45);case 26:return i.statusText="比赛中",i.countdown=1e3*i.down_second,i.countdownLabel="剩",i.buttonText="报名结束",i.disabled=!0,e.abrupt("break",45);case 32:return i.statusText="报名结束",i.buttonText="报名结束",i.disabled=!0,e.abrupt("break",45);case 36:return i.countdown=1e3*i.down_second,i.enroll_count==i.enroll_limits?(i.statusText="报名人数已满",i.buttonText="停止报名",i.disabled=!0):(l=[],i.statusText="报名中",0==i.custom_gender_switch?u=i.enroll_count!=i.enroll_limits:(u=i.enroll_man_count!=i.enroll_man_limits,c=i.enroll_women_count!=i.enroll_women_limits),d=i.has_enough_point&&i.has_user_rank&&u,h=i.has_enough_point&&i.has_user_rank&&c,0==i.custom_gender_switch?l.push({text:d?"我要报名":"不符合条件",disabled:!d,info:i.enroll_count+"/"+i.enroll_limits,sex:0}):(i.enroll_man_limits>0&&l.push({text:d?"男子组":"不符合条件",disabled:!d,info:d?i.enroll_man_count+"/"+i.enroll_man_limits:"",sex:1}),i.enroll_women_limits>0&&l.push({text:h?"女子组":"不符合报名条件",disabled:!h,info:h?i.enroll_women_count+"/"+i.enroll_women_limits:"",sex:2})),i.enrollbtns=l,i.countdownLabel="剩",i.showAgreement=!0,i.buttonAction="beforeEnroll"),e.abrupt("break",45);case 39:return i.statusText="未开始",i.countdown=1e3*i.down_second,i.countdownLabel="剩",i.buttonText="未开始",i.disabled=!0,e.abrupt("break",45);case 45:i.enroll_record&&(i.statusText="已报名",i.buttonText="查看报名信息",i.buttonAction="toEnrollDetail",i.enrollbtns="",i.showAgreement=!1),t.setData({detail:i,posterPath:i.poster_src});case 47:case"end":return e.stop()}}),e)})))()},onCountdown:function(t){var e=t.detail,a=(e.days?e.days+"天":"")+(e.days||e.hours?e.hours+"时":"")+(e.days||e.hours||e.minutes?e.minutes+"分":"");e.days||(a+=e.seconds+"秒"),this.setData({countdownText:a})},beforeEnroll:function(t){var e=this,a=t.currentTarget.dataset.sex;m(r,this,(function(){r.globalData.bindPhone?(e.clearStorage(),e.data.detail.agreement_content?(e.setData({agreeFromEnroll:!0}),e.data.agree?wx.navigateTo({url:"/pages/region-match/enroll/index?id_match=".concat(e.data.detail.id,"&sex=").concat(a)}):e.onAgreeShow()):wx.navigateTo({url:"/pages/region-match/enroll/index?id_match=".concat(e.data.detail.id,"&sex=").concat(a)})):e.toRegister()}),1)},toRegister:function(){wx.navigateTo({url:"/pages/my/register/index"})},toEnrollDetail:function(){var t=this.data.detail.id;wx.redirectTo({url:"/pages/region-match/result/index?id_match=".concat(t)})},onAgreeCancel:function(){this.setData({agree:!1,showAgree:!1})},onAgreeShow:function(){this.setData({showAgree:!0})},onAgreeChange:function(t){this.setData({agree:t.detail})},onAgreeConfirm:function(){if(this.data.agreeFromEnroll){var t=this.data.detail.id;wx.navigateTo({url:"/pages/match/enroll/index?id_match=".concat(t)})}this.setData({read:!0,agree:!0,showAgree:!1,agreeFromEnroll:!1})},onShareShow:function(){this.setData({showShare:!0})},onShareHide:function(){this.setData({showShare:!1})},onPosterCreate:function(){var t=this;return(0,s.default)(o.default.mark((function e(){return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.setData({showShare:!1,showPoster:!0});case 1:case"end":return e.stop()}}),e)})))()},onPosterShow:function(){this.setData({showPoster:!0})},onPosterClose:function(){this.setData({showPoster:!1})},onLoad:function(t){var e=d[2].utm_source;this.setData({options:t,utm_source:e})},onReady:function(){},onShow:function(){this.loadCenter(),this.getEnrollMatchDetail()},clearStorage:function(){wx.clearStorageSync(),wx.removeStorageSync("matchSex")},wxParseTagATap:function(t){var e=t.currentTarget.dataset.src,a="";if(e.indexOf("/")>0){var n=decodeURIComponent(e.substring(e.lastIndexOf("/")+1,e.length));n.indexOf(".")>0&&(a=n.substring(n.lastIndexOf(".")+1,e.length))}["doc","docx","xls","xlsx","ppt","pptx","pdf"].includes(a.toLowerCase())?(wx.showLoading({title:"加载中..."}),wx.downloadFile({url:e,success:function(t){wx.hideLoading(),wx.openDocument({filePath:t.tempFilePath,showMenu:!0})},fail:function(){wx.hideLoading(),wx.showToast({title:"加载失败",icon:"none"})}})):wx.showToast({title:"不支持打开此链接",icon:"none"})},onHide:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},setSharepMessage:function(t){var e=this.data.detail,a=e.id,n=e.title,o=e.poster_src,s=this.data.path,i={title:n,imageUrl:o,path:"".concat(s,"?id=").concat(a)};return g(i,r,t)},onShareAppMessage:function(){return this.setSharepMessage()},onShareTimeline:function(){return this.setSharepMessage(!0)}})},62794:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(27453,t(t.s=27453)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/region-match/match/index.js");
 		__wxRoute = 'pages/region-match/enroll/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/region-match/enroll/index.js';	define("pages/region-match/enroll/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[6029],{4501:(t,a,e)=>{var n=e(19193),i=n(e(98896)),l=n(e(40516));e(4518);var o=getApp().globalData,r=o.icons,s=o.topH,c=e(41038),d=e(34282).post,u=["","身份证","护照","港澳通行证","台湾同胞证","其他"],f=["","男","女"];Page({data:{icons:r,topH:s,formFields:[{field:"name",label:"参赛人姓名"},{field:"card_type",label:"证件类型"},{field:"id_card",label:"证件号码"},{field:"birthday",label:"出生日期"},{field:"age",label:"年龄"},{field:"sex",label:"性别"},{field:"height",label:"身高(cm)"},{field:"weight",label:"体重(kg)"},{field:"shoe_size",label:"鞋码"},{field:"clothing_size",label:"服装尺寸"},{field:"guardian_name",label:"监护人姓名"},{field:"guardian_phone",label:"监护人手机号"},{field:"guardian_card_type",label:"监护人证件类型"},{field:"guardian_id_card",label:"监护人证件号码"}],detail:null,pageState:"loading",showUsePoint:!1},getEnrollMatchDetail:function(){var t=this;return(0,l.default)(i.default.mark((function a(){var e,n,l,o,r,s,h,p;return i.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return e=t.data.options.id_match,a.next=3,d({url:"/gatepath/wechat.club.match.getEnrollMatchDetail",data:{id_match:e},success:function(){return t.setData({pageState:"success"})},fail:function(){return t.setData({pageState:"error"})}});case 3:if(n=a.sent,l=n.data,o=l.status,r=l.data,1===o){if(r.startDateText=c(r.start_time).format("YYYY/MM/DD"),r.endDateText=c(r.end_time).format("YYYY/MM/DD"),null!=r.default_player)for(p in s=null===(h=r.default_player)||void 0===h?void 0:h.formData)"card_type"!==p&&"guardian_card_type"!==p||(s[p]=u[s[p]]),"sex"===p&&(s[p]=f[s[p]]);t.setData({detail:r,posterPath:r.poster_src,player_info:s})}case 8:case"end":return a.stop()}}),a)})))()},getEnrollMatch:function(){var t=this;return(0,l.default)(i.default.mark((function a(){var e,n,l,o,r,s,c,u,f,h,p;return i.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return l=(null===(e=t.data.options)||void 0===e?void 0:e.sex)||wx.getStorageSync("matchSex"),console.log("🚀 ~ getEnrollMatch ~ sex:",null===(n=t.data.options)||void 0===n?void 0:n.sex),o=t.data.detail,r=o.id,s=o.default_player,a.next=5,d({url:"/gatepath/wechat.club.match.enrollMatch",data:{sex:l,id_match:r,id_player:s.id_player}});case 5:c=a.sent,u=c.data,f=u.status,h=u.data,p=u.msg,1===f?(wx.showToast({title:"报名成功",icon:"none",duration:2e3}),setTimeout((function(){wx.navigateTo({url:"/pages/region-match/result/index?id_match=".concat(r,"&id_record=").concat(h.id_record)})}),2500)):wx.showToast({title:p,icon:"none",duration:1500});case 11:case"end":return a.stop()}}),a)})))()},onUsePointConfirm:function(){this.getEnrollMatch(),this.setData({showUsePoint:!1})},onUsePointCancel:function(){this.setData({showUsePoint:!1})},submitMatch:function(){this.data.detail.use_point>0?this.setData({showUsePoint:!0}):this.getEnrollMatch()},reload:function(){this.getEnrollMatchDetail()},addPlayerInfo:function(){var t=this.data.detail.id,a=this.data.options.sex||wx.getStorageSync("matchSex");wx.setStorageSync("matchSex",a),wx.redirectTo({url:"/pages/my/player/list/index?active=0&subActive=1&id_match=".concat(t,"&type=cityMatchEnroll")})},onLoad:function(t){this.setData({options:t}),this.getEnrollMatchDetail()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}})},4518:(t,a,e)=>{e.r(a)}},t=>{t.O(0,[1216,9351],(()=>(4501,t(t.s=4501)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/region-match/enroll/index.js");
 		__wxRoute = 'pages/region-match/result/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/region-match/result/index.js';	define("pages/region-match/result/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
var self=global;(self.webpackChunk=self.webpackChunk||[]).push([[8460],{36214:(t,e,a)=>{var n=a(19193),o=n(a(98896)),i=n(a(80843)),r=n(a(40516));function s(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),a.push.apply(a,n)}return a}function c(t){for(var e=1;e<arguments.length;e++){var a=null!=arguments[e]?arguments[e]:{};e%2?s(Object(a),!0).forEach((function(e){(0,i.default)(t,e,a[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(a)):s(Object(a)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(a,e))}))}return t}a(14842);var u,l=getApp(),p=l.globalData,f=p.icons,d=p.topH,h=a(12328),m=a(41038),g=a(34282).post,_=a(40814),w=a(82006).getSubscribeMessages;Page({data:{icons:f,topH:d,pageState:"loading"},getEnrollMatchResult:function(){var t=this;return(0,r.default)(o.default.mark((function e(){var a,n,i,r,s,c,u,l,p,f,d,w;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.options.id_match,e.next=3,g({url:"/gatepath/wechat.club.match.enrollMatchResult",data:{id_match:a},success:function(){return t.setData({pageState:"success"})},fail:function(){return t.setData({pageState:"error"})}});case 3:if(n=e.sent,i=n.data,r=i.status,s=i.data,c=i.msg,1===r){for(f in u=s.match_detail,h.wxParse("result_page_content","html",u.result_page_content,t,0),u.startDateText=m(u.start_time).format("YYYY/MM/DD"),u.endDateText=m(u.end_time).format("YYYY/MM/DD"),l=[],p=s.coupon_info.data)(d=_.formCoupon(p[f])).is_receive_all=d.match_receive_status,l.push(d);w={list:l,type:0,is_receive_all:s.coupon_info.is_receive_all},t.setData({detail:u,coupon_info:w,recommend:s.recommend})}else wx.showToast({title:c,icon:"none",duration:1500});case 9:case"end":return e.stop()}}),e)})))()},tapMiniProgram:function(t){var e,a=t.currentTarget.dataset,n=a.appid,o=a.path,i="城市赛-报名参赛-猜你喜欢";e=void 0===o.split("?")[1]?o+"?utm_medium="+i:o+"&utm_medium="+i,this.embeddedMiniProgram(n,e)},embeddedMiniProgram:function(t,e){wx.openEmbeddedMiniProgram({appId:t,path:e,envVersion:"trial",success:function(t){console.log("🚀 ~ file: product-suggest.js:38 ~ tapMiniProgram ~ res:",t)},fail:function(t){console.log("🚀 ~ file: product-suggest.js:39 ~ tapMiniProgram ~ res:",t)}})},getOfflineWriteOff:(u=(0,r.default)(o.default.mark((function t(){var e,a,n,i,r,s,c,u=this;return o.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=this.options.id_match,a=this.data.code,t.next=4,g({url:"/gatepath/wechat.club.match.offlineWriteOff",data:{id_match:e,code:a}});case 4:n=t.sent,i=n.data,r=i.status,s=i.data,c=i.msg,1===r?(console.log("🚀 ~ data:",s),wx.showToast({title:"报名成功",icon:"none",duration:2e3}),setTimeout((function(){u.setData({success:!0,"detail.offline_pay_status":1})}),2500)):wx.showToast({title:c,icon:"none",duration:1500});case 10:case"end":return t.stop()}}),t,this)}))),function(){return u.apply(this,arguments)}),onCodeChange:function(t){var e=t.detail;this.setData({code:e})},onLoad:function(t){this.setData({options:t}),this.getEnrollMatchResult()},submitCode:function(){this.getOfflineWriteOff()},goBackDetails:function(){var t=this.options.id_match;wx.redirectTo({url:"/pages/region-match/match/index?id=".concat(t)})},getcollect:function(){this.getCoupon()},getCoupon:function(){var t=this;return(0,r.default)(o.default.mark((function e(){var a,n,i,r,s,u,p,f,d,h,m,_,b,v,O,y,x;return o.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:for(_ in n=(a=t).data,i=n.options,r=n.coupon_info,s=c({},l.globalData),u=s.template_id,p=u.couponExpireNotify,f=u.couponSendOkNotify,d={},h=i.id_match,d.id_match=d.asso_id=h,d.template_id=[],d.template_id.push(f),d.url="/gatepath/wechat.club.match.createSubscribeMessageRecord",d.type=108,d.expireNotifyUrl="/gatepath/wilsonwechat.wyouth.coupon.createCouponExpireSubscribe",m=0,r.list)1==r.list[_].is_expire_notify&&(m+=1);return d.expire_notify=m,m>0&&d.template_id.push(p),e.next=19,g({url:"/gatepath/wechat.club.match.receiveCoupon",data:{id_match:h},encryption:!0});case 19:b=e.sent,v=b.data,O=v.status,y=v.data,x=v.msg,1===O&&y?(w(a,d),a.getEnrollMatchResult()):wx.showToast({title:x||"网络忙，请重试",icon:"none",duration:2e3});case 25:case"end":return e.stop()}}),e)})))()},onReady:function(){},onShow:function(){},onHide:function(){},onPullDownRefresh:function(){},onReachBottom:function(){}})},14842:(t,e,a)=>{a.r(e)}},t=>{t.O(0,[1216,9351],(()=>(36214,t(t.s=36214)))),t.O()}]);
//# sourceMappingURL=index.js.map 
 			}); 	require("pages/region-match/result/index.js");
 	