/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx22=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx22:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx22 || [];
function gz$gwx22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_1)return __WXML_GLOBAL__.ops_cached.$gwx22_1
__WXML_GLOBAL__.ops_cached.$gwx22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'banners']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'banners']],[3,'length']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_1);return __WXML_GLOBAL__.ops_cached.$gwx22_1
}
function gz$gwx22_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_2)return __WXML_GLOBAL__.ops_cached.$gwx22_2
__WXML_GLOBAL__.ops_cached.$gwx22_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleToClubPage'])
Z([3,'club-feeds'])
Z([[7],[3,'skin']])
Z([[6],[[7],[3,'campaign']],[3,'campaign']])
Z([[6],[[6],[[7],[3,'campaign']],[3,'campaign']],[3,'id']])
Z([3,'rgba(34, 34, 34, .6)'])
Z([3,'20'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_2);return __WXML_GLOBAL__.ops_cached.$gwx22_2
}
function gz$gwx22_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_3)return __WXML_GLOBAL__.ops_cached.$gwx22_3
__WXML_GLOBAL__.ops_cached.$gwx22_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_3);return __WXML_GLOBAL__.ops_cached.$gwx22_3
}
function gz$gwx22_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_4)return __WXML_GLOBAL__.ops_cached.$gwx22_4
__WXML_GLOBAL__.ops_cached.$gwx22_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'navbar']],[3,'background']])
Z([[2,'!'],[[6],[[7],[3,'navbar']],[3,'title']]])
Z([[6],[[7],[3,'navbar']],[3,'title']])
Z([3,'moduleIndex'])
Z([3,'module'])
Z([[7],[3,'modulesInfo']])
Z([[2,'+'],[[6],[[7],[3,'module']],[3,'type']],[[7],[3,'moduleIndex']]])
Z([[2,'==='],[[6],[[7],[3,'module']],[3,'type']],[1,'IMAGE']])
Z([[2,'==='],[[6],[[7],[3,'module']],[3,'type']],[1,'CLUB']])
Z([3,'club-box'])
Z([a,[3,'background-image:url('],[[6],[[6],[[7],[3,'module']],[3,'background']],[3,'url']],[3,')']])
Z([[6],[[6],[[7],[3,'module']],[3,'video']],[3,'url']])
Z([1,false])
Z([3,'handlePrewVideo'])
Z([3,'video'])
Z(z[11])
Z([3,'100%'])
Z([[6],[[6],[[7],[3,'module']],[3,'poster']],[3,'url']])
Z(z[11])
Z(z[16])
Z([3,'handleToClubPage'])
Z([3,'info-box'])
Z([3,'info'])
Z([[6],[[6],[[6],[[7],[3,'clubInfo']],[3,'indicators']],[1,0]],[3,'url']])
Z([[6],[[6],[[7],[3,'clubInfo']],[3,'profile']],[3,'sign']])
Z([[2,'==='],[[6],[[7],[3,'module']],[3,'type']],[1,'CAMPAIGN']])
Z([[6],[[7],[3,'module']],[3,'bindTag']])
Z([[7],[3,'campaigns']])
Z([[7],[3,'item']])
Z([[7],[3,'profile']])
Z(z[12])
Z([[2,'==='],[[6],[[7],[3,'module']],[3,'type']],[1,'CLUB_FEEDS']])
Z(z[26])
Z([3,'clubIndex'])
Z([3,'club'])
Z([[7],[3,'clubs']])
Z([3,'clubId'])
Z([[7],[3,'club']])
Z([[6],[[7],[3,'module']],[3,'skins']])
Z([[2,'==='],[[6],[[7],[3,'module']],[3,'type']],[1,'ROUTES']])
Z([[6],[[7],[3,'routes']],[3,'length']])
Z([[7],[3,'routes']])
Z([3,'id'])
Z([3,'handleTapRouteCard'])
Z(z[28])
Z([[6],[[7],[3,'baseInfo']],[3,'showServiceBtn']])
Z([3,'customer-service-btn'])
Z([3,'manager-evaluation'])
Z([3,'injectedmodalid'])
Z([3,'injecteddialogid'])
Z([3,'injectedimgdialogid'])
Z([3,'_handleCloseBottomSheet'])
Z(z[51])
Z([3,'injectedbottomsheetid'])
Z([[7],[3,'keyboardHeight']])
Z([3,'injectedactionsheetid'])
Z([3,'onInjectedErrorStateRetryClicked'])
Z([3,'injectederrorstate'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_4);return __WXML_GLOBAL__.ops_cached.$gwx22_4
}
function gz$gwx22_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_5)return __WXML_GLOBAL__.ops_cached.$gwx22_5
__WXML_GLOBAL__.ops_cached.$gwx22_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([3,'injectedmodalid'])
Z([3,'injecteddialogid'])
Z([3,'injectedimgdialogid'])
Z([3,'_handleCloseBottomSheet'])
Z(z[4])
Z([3,'injectedbottomsheetid'])
Z([[7],[3,'keyboardHeight']])
Z([3,'injectedactionsheetid'])
Z([3,'onInjectedErrorStateRetryClicked'])
Z([3,'injectederrorstate'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_5);return __WXML_GLOBAL__.ops_cached.$gwx22_5
}
__WXML_GLOBAL__.ops_set.$gwx22=z;
__WXML_GLOBAL__.ops_init.$gwx22=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/ad/components/banner-slot/banner-slot.wxml','./packages/ad/components/club-feeds/index.wxml','./packages/ad/components/manager-evaluation/index.wxml','./packages/ad/pages/campaign/index.wxml','./packages/ad/pages/lottery/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx22_2()
var fE=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,2,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,3,e,s,gg)){hG.wxVkey=1
var oH=_mz(z,'participants-summary',['campaignId',4,'textColor',1,'textSize',2],[],e,s,gg)
_(hG,oH)
}
cF.wxXCkey=1
hG.wxXCkey=1
hG.wxXCkey=3
_(r,fE)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx22_3()
var oJ=_v()
_(r,oJ)
if(_oz(z,0,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx22_4()
var aL=_mz(z,'cm-navbar',['background',0,'darkMode',1,'title',1],[],e,s,gg)
_(r,aL)
var tM=_v()
_(r,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_v()
_(xQ,fS)
if(_oz(z,7,oP,bO,gg)){fS.wxVkey=1
}
var cT=_v()
_(xQ,cT)
if(_oz(z,8,oP,bO,gg)){cT.wxVkey=1
var lY=_mz(z,'view',['class',9,'style',1],[],oP,bO,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,11,oP,bO,gg)){aZ.wxVkey=1
var t1=_mz(z,'cm-video',['showMuteBtn',-1,'autoplay',12,'bind:onTap',1,'class',2,'data-url',3,'height',4,'poster',5,'src',6,'width',7],[],oP,bO,gg)
_(aZ,t1)
}
var e2=_mz(z,'view',['bindtap',20,'class',1],[],oP,bO,gg)
var b3=_n('view')
_rz(z,b3,'class',22,oP,bO,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,23,oP,bO,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,24,oP,bO,gg)){x5.wxVkey=1
}
o4.wxXCkey=1
x5.wxXCkey=1
_(e2,b3)
_(lY,e2)
aZ.wxXCkey=1
aZ.wxXCkey=3
_(cT,lY)
}
var hU=_v()
_(xQ,hU)
if(_oz(z,25,oP,bO,gg)){hU.wxVkey=1
var o6=_v()
_(hU,o6)
if(_oz(z,26,oP,bO,gg)){o6.wxVkey=1
}
var f7=_v()
_(hU,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_mz(z,'feeds',['autoPlay',-1,'post',28,'profile',1,'showManageBtn',2],[],o0,h9,gg)
_(cAB,lCB)
return cAB
}
f7.wxXCkey=4
_2z(z,27,c8,oP,bO,gg,f7,'item','index','')
o6.wxXCkey=1
}
var oV=_v()
_(xQ,oV)
if(_oz(z,31,oP,bO,gg)){oV.wxVkey=1
var aDB=_v()
_(oV,aDB)
if(_oz(z,32,oP,bO,gg)){aDB.wxVkey=1
}
var tEB=_v()
_(oV,tEB)
var eFB=function(oHB,bGB,xIB,gg){
var fKB=_mz(z,'club-feeds',['clubInfo',37,'skins',1],[],oHB,bGB,gg)
_(xIB,fKB)
return xIB
}
tEB.wxXCkey=4
_2z(z,35,eFB,oP,bO,gg,tEB,'club','clubIndex','clubId')
aDB.wxXCkey=1
}
var cW=_v()
_(xQ,cW)
if(_oz(z,39,oP,bO,gg)){cW.wxVkey=1
var cLB=_v()
_(cW,cLB)
if(_oz(z,40,oP,bO,gg)){cLB.wxVkey=1
var hMB=_v()
_(cLB,hMB)
var oNB=function(oPB,cOB,lQB,gg){
var tSB=_mz(z,'route-card',['bind:onTap',43,'item',1],[],oPB,cOB,gg)
_(lQB,tSB)
return lQB
}
hMB.wxXCkey=4
_2z(z,41,oNB,oP,bO,gg,hMB,'item','index','id')
}
cLB.wxXCkey=1
cLB.wxXCkey=3
}
var oX=_v()
_(xQ,oX)
if(_oz(z,45,oP,bO,gg)){oX.wxVkey=1
var eTB=_n('service-btn')
_rz(z,eTB,'class',46,oP,bO,gg)
_(oX,eTB)
}
fS.wxXCkey=1
cT.wxXCkey=1
cT.wxXCkey=3
hU.wxXCkey=1
hU.wxXCkey=3
oV.wxXCkey=1
oV.wxXCkey=3
cW.wxXCkey=1
cW.wxXCkey=3
oX.wxXCkey=1
oX.wxXCkey=3
return xQ
}
tM.wxXCkey=4
_2z(z,5,eN,e,s,gg,tM,'module','moduleIndex','{{module.type+moduleIndex}}')
var bUB=_n('manager-evaluation')
_rz(z,bUB,'id',47,e,s,gg)
_(r,bUB)
var oVB=_n('modal')
_rz(z,oVB,'id',48,e,s,gg)
_(r,oVB)
var xWB=_n('cm-dialog')
_rz(z,xWB,'id',49,e,s,gg)
_(r,xWB)
var oXB=_n('cm-dialog-img')
_rz(z,oXB,'id',50,e,s,gg)
_(r,oXB)
var fYB=_mz(z,'cm-bottom-sheet2',['bind:close',51,'bind:confirm',1,'id',2,'keyboardHeight',3],[],e,s,gg)
_(r,fYB)
var cZB=_n('cm-actionsheet')
_rz(z,cZB,'id',55,e,s,gg)
_(r,cZB)
var h1B=_mz(z,'error-state',['bind:onRetry',56,'id',1],[],e,s,gg)
_(r,h1B)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx22_5()
var c3B=_n('cm-navbar')
_rz(z,c3B,'background',0,e,s,gg)
_(r,c3B)
var o4B=_n('modal')
_rz(z,o4B,'id',1,e,s,gg)
_(r,o4B)
var l5B=_n('cm-dialog')
_rz(z,l5B,'id',2,e,s,gg)
_(r,l5B)
var a6B=_n('cm-dialog-img')
_rz(z,a6B,'id',3,e,s,gg)
_(r,a6B)
var t7B=_mz(z,'cm-bottom-sheet2',['bind:close',4,'bind:confirm',1,'id',2,'keyboardHeight',3],[],e,s,gg)
_(r,t7B)
var e8B=_n('cm-actionsheet')
_rz(z,e8B,'id',8,e,s,gg)
_(r,e8B)
var b9B=_mz(z,'error-state',['bind:onRetry',9,'id',1],[],e,s,gg)
_(r,b9B)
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
	__wxAppCode__['packages/ad/components/banner-slot/banner-slot.json'] = {"component":true,"usingComponents":{"anim-player":"/components/cm-animation-player/cm-animation-player","avatar":"/components/cm-user-avatar/cm-user-avatar","bevel-edge":"/components/cm-bevel-edge/index","check-point":"/./pages/common/check-point/index","cm-actionsheet":"/./components/cm-action-sheet/index","cm-bottom-sheet":"/components/cm-bottom-sheet/index","cm-bottom-sheet2":"/components/cm-bottom-sheet2/index","cm-button":"/./components/cm-button/index","cm-date-range":"/components/cm-date-range/index","cm-dialog":"/./components/cm-dialog/index","cm-dialog-img":"/./components/cm-dialog-img/index","cm-loading":"/./components/cm-loading/index","cm-navbar":"/./components/cm-navbar/index","continuous-click":"/./pages/common/continuous-click/index","default-page":"/components/cm-default-page/index","error-state":"/./components/cm-error-state/cm-error-state","modal":"/components/cm-modal/index","service-btn":"/./components/cm-customer-service-btn/cm-customer-service-btn","sp-footer":"/components/cm-sp-footer/cm-sp-footer","toast":"/components/cm-toast/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ad/components/banner-slot/banner-slot.wxml'] = [$gwx22, './packages/ad/components/banner-slot/banner-slot.wxml'];else __wxAppCode__['packages/ad/components/banner-slot/banner-slot.wxml'] = $gwx22( './packages/ad/components/banner-slot/banner-slot.wxml' );
		__wxAppCode__['packages/ad/components/club-feeds/index.json'] = {"component":true,"usingComponents":{"participants-summary":"../../../../pages/common/participants-summary/participants-summary","anim-player":"/components/cm-animation-player/cm-animation-player","avatar":"/components/cm-user-avatar/cm-user-avatar","bevel-edge":"/components/cm-bevel-edge/index","check-point":"/./pages/common/check-point/index","cm-actionsheet":"/./components/cm-action-sheet/index","cm-bottom-sheet":"/components/cm-bottom-sheet/index","cm-bottom-sheet2":"/components/cm-bottom-sheet2/index","cm-button":"/./components/cm-button/index","cm-date-range":"/components/cm-date-range/index","cm-dialog":"/./components/cm-dialog/index","cm-dialog-img":"/./components/cm-dialog-img/index","cm-loading":"/./components/cm-loading/index","cm-navbar":"/./components/cm-navbar/index","continuous-click":"/./pages/common/continuous-click/index","default-page":"/components/cm-default-page/index","error-state":"/./components/cm-error-state/cm-error-state","modal":"/components/cm-modal/index","service-btn":"/./components/cm-customer-service-btn/cm-customer-service-btn","sp-footer":"/components/cm-sp-footer/cm-sp-footer","toast":"/components/cm-toast/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ad/components/club-feeds/index.wxml'] = [$gwx22, './packages/ad/components/club-feeds/index.wxml'];else __wxAppCode__['packages/ad/components/club-feeds/index.wxml'] = $gwx22( './packages/ad/components/club-feeds/index.wxml' );
		__wxAppCode__['packages/ad/components/manager-evaluation/index.json'] = {"component":true,"usingComponents":{"anim-player":"/components/cm-animation-player/cm-animation-player","avatar":"/components/cm-user-avatar/cm-user-avatar","bevel-edge":"/components/cm-bevel-edge/index","check-point":"/./pages/common/check-point/index","cm-actionsheet":"/./components/cm-action-sheet/index","cm-bottom-sheet":"/components/cm-bottom-sheet/index","cm-bottom-sheet2":"/components/cm-bottom-sheet2/index","cm-button":"/./components/cm-button/index","cm-date-range":"/components/cm-date-range/index","cm-dialog":"/./components/cm-dialog/index","cm-dialog-img":"/./components/cm-dialog-img/index","cm-loading":"/./components/cm-loading/index","cm-navbar":"/./components/cm-navbar/index","continuous-click":"/./pages/common/continuous-click/index","default-page":"/components/cm-default-page/index","error-state":"/./components/cm-error-state/cm-error-state","modal":"/components/cm-modal/index","service-btn":"/./components/cm-customer-service-btn/cm-customer-service-btn","sp-footer":"/components/cm-sp-footer/cm-sp-footer","toast":"/components/cm-toast/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ad/components/manager-evaluation/index.wxml'] = [$gwx22, './packages/ad/components/manager-evaluation/index.wxml'];else __wxAppCode__['packages/ad/components/manager-evaluation/index.wxml'] = $gwx22( './packages/ad/components/manager-evaluation/index.wxml' );
		__wxAppCode__['packages/ad/pages/campaign/index.json'] = {"usingComponents":{"feeds":"../../../../pages/common/feeds/index","cm-video":"../../../common-components/components/cm-video/index","club-feeds":"../../components/club-feeds/index","manager-evaluation":"../../components/manager-evaluation/index","route-card":"../../../../pages/route/components/route-card/index","anim-player":"/components/cm-animation-player/cm-animation-player","avatar":"/components/cm-user-avatar/cm-user-avatar","bevel-edge":"/components/cm-bevel-edge/index","check-point":"/./pages/common/check-point/index","cm-actionsheet":"/./components/cm-action-sheet/index","cm-bottom-sheet":"/components/cm-bottom-sheet/index","cm-bottom-sheet2":"/components/cm-bottom-sheet2/index","cm-button":"/./components/cm-button/index","cm-date-range":"/components/cm-date-range/index","cm-dialog":"/./components/cm-dialog/index","cm-dialog-img":"/./components/cm-dialog-img/index","cm-loading":"/./components/cm-loading/index","cm-navbar":"/./components/cm-navbar/index","continuous-click":"/./pages/common/continuous-click/index","default-page":"/components/cm-default-page/index","error-state":"/./components/cm-error-state/cm-error-state","modal":"/components/cm-modal/index","service-btn":"/./components/cm-customer-service-btn/cm-customer-service-btn","sp-footer":"/components/cm-sp-footer/cm-sp-footer","toast":"/components/cm-toast/index"},"componentPlaceholder":{"cm-video":"view"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ad/pages/campaign/index.wxml'] = [$gwx22, './packages/ad/pages/campaign/index.wxml'];else __wxAppCode__['packages/ad/pages/campaign/index.wxml'] = $gwx22( './packages/ad/pages/campaign/index.wxml' );
		__wxAppCode__['packages/ad/pages/lottery/index.json'] = {"usingComponents":{"anim-player":"/components/cm-animation-player/cm-animation-player","avatar":"/components/cm-user-avatar/cm-user-avatar","bevel-edge":"/components/cm-bevel-edge/index","check-point":"/./pages/common/check-point/index","cm-actionsheet":"/./components/cm-action-sheet/index","cm-bottom-sheet":"/components/cm-bottom-sheet/index","cm-bottom-sheet2":"/components/cm-bottom-sheet2/index","cm-button":"/./components/cm-button/index","cm-date-range":"/components/cm-date-range/index","cm-dialog":"/./components/cm-dialog/index","cm-dialog-img":"/./components/cm-dialog-img/index","cm-loading":"/./components/cm-loading/index","cm-navbar":"/./components/cm-navbar/index","continuous-click":"/./pages/common/continuous-click/index","default-page":"/components/cm-default-page/index","error-state":"/./components/cm-error-state/cm-error-state","modal":"/components/cm-modal/index","service-btn":"/./components/cm-customer-service-btn/cm-customer-service-btn","sp-footer":"/components/cm-sp-footer/cm-sp-footer","toast":"/components/cm-toast/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/ad/pages/lottery/index.wxml'] = [$gwx22, './packages/ad/pages/lottery/index.wxml'];else __wxAppCode__['packages/ad/pages/lottery/index.wxml'] = $gwx22( './packages/ad/pages/lottery/index.wxml' );
	
	define("packages/ad/ad_store.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../@babel/runtime/helpers/slicedToArray"),t=require("../../@babel/runtime/helpers/toConsumableArray"),r=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/classCallCheck"),i=require("../../@babel/runtime/helpers/createClass"),a=require("../../@babel/runtime/helpers/possibleConstructorReturn"),u=require("../../@babel/runtime/helpers/getPrototypeOf"),s=require("../../@babel/runtime/helpers/inherits");function o(e,t,r){return t=u(t),a(e,function(){if("undefined"==typeof Reflect||!Reflect.construct)return!1;if(Reflect.construct.sham)return!1;if("function"==typeof Proxy)return!0;try{return!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){return!1}}()?Reflect.construct(t,r||[],u(e).constructor):t.apply(e,r))}var c=function(e,t,r,n){return new(r||(r=Promise))((function(i,a){function u(e){try{o(n.next(e))}catch(e){a(e)}}function s(e){try{o(n.throw(e))}catch(e){a(e)}}function o(e){var t;e.done?i(e.value):(t=e.value,t instanceof r?t:new r((function(e){e(t)}))).then(u,s)}o((n=n.apply(e,t||[])).next())}))};Object.defineProperty(exports,"__esModule",{value:!0}),exports.adStore=void 0;var l=require("../../client/index"),d=require("../../core/notifier"),p=require("../../pages/index/helper"),f=require("../../utils/util"),h=require("cumen_core"),v=require("cumen_pb"),b=require("cumen_pb/xx/cumen/ad/v1/model"),m=require("cumen_pb/xx/cumen/v1/cumen_requests"),x=function(a){function u(){var e;return n(this,u),(e=o(this,u,arguments))._isLoading=!1,e._cachedInterleavedPosts=new Map,e}return s(u,a),i(u,[{key:"loadPostSlots",value:function(e){return c(this,void 0,void 0,r().mark((function t(){var n,i;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,n=v.ListCuratedPostRequest.create(e),t.next=4,l.client.adClient.listCuratedPost(n);case 4:return i=t.sent.response.curatePosts,t.abrupt("return",i);case 8:t.prev=8,t.t0=t.catch(0);case 10:return t.abrupt("return",null);case 11:case"end":return t.stop()}}),t,null,[[0,8]])})))}},{key:"findPostsForCityTag",value:function(e,t){return c(this,void 0,void 0,r().mark((function n(){var i,a,u,s;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!this._isLoading){r.next=10;break}i=0;case 2:if(!(i<=6e3)){r.next=10;break}return r.next=5,(0,f.awaitFor)(100);case 5:if(i+=100,this._isLoading){r.next=8;break}return r.abrupt("break",10);case 8:r.next=2;break;case 10:if(this._isLoading=!0,r.prev=11,!(a=this.findCachedPost(e,t)).cacheHit){r.next=15;break}return r.abrupt("return",a.posts);case 15:return r.next=17,this.loadPostSlots({cityCode:e,tagId:t});case 17:return(u=r.sent)&&(s=this._getKey(e,t),this._cachedInterleavedPosts.set(s,u)),r.abrupt("return",u);case 22:r.prev=22,r.t0=r.catch(11);case 24:return r.prev=24,this._isLoading=!1,r.finish(24);case 27:return r.abrupt("return",null);case 28:case"end":return r.stop()}}),n,this,[[11,22,24,27]])})))}},{key:"_getKey",value:function(e,t){return e+t}},{key:"findCachedPost",value:function(e,t){var r=this._getKey(e,t),n=this._cachedInterleavedPosts.get(r);return{posts:n,cacheHit:!!n}}},{key:"invalidateCache",value:function(){this._cachedInterleavedPosts.clear()}},{key:"loadFixedPositionADData",value:function(e,t){return c(this,void 0,void 0,r().mark((function n(){var i,a,u;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=e,a=v.ListAdPostsRequest.create({postTagId:t,regionCode:i}),r.next=4,l.client.adClient.listAdPosts(a).response;case 4:return u=r.sent,r.abrupt("return",u.items.length>0?u.items[0]:null);case 6:case"end":return r.stop()}}),n)})))}},{key:"loadMyJoinedClubPost",value:function(e,t,n){return c(this,void 0,void 0,r().mark((function e(){var i,a;return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,n){e.next=3;break}return e.abrupt("return",null);case 3:if(-1==t||347==t){e.next=5;break}return e.abrupt("return",null);case 5:return i=m.ListRecommendOfMyClubsRequest.create({}),e.next=8,l.client.cumenClient.listRecommendOfMyClubs(i);case 8:if(!((a=e.sent.response.items).length>0)){e.next=11;break}return e.abrupt("return",a[0]);case 11:e.next=15;break;case 13:e.prev=13,e.t0=e.catch(0);case 15:return e.abrupt("return",null);case 16:case"end":return e.stop()}}),e,null,[[0,13]])})))}},{key:"loadBanners",value:function(e,n){return c(this,void 0,void 0,r().mark((function i(){var a,u,s;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.prev=0,a=v.ListCuratedBannerRequest.create({cityCode:e,tagId:n,platform:b.CuratedBannerPlatform.WX_MINI}),r.next=4,l.client.adClient.listCuratedBanner(a);case 4:return u=r.sent.response.banners,(s=u.reduce((function(e,r,n,i){var a=e.find((function(e){return e.index==r.index}));return a?(a.banners=[].concat(t(a.banners),[r]),e):[].concat(t(e),[{index:r.index,banners:[r]}])}),[])).forEach((function(e){e.banners.sort((function(e,t){return e.weight-t.weight}))})),r.abrupt("return",s);case 10:r.prev=10,r.t0=r.catch(0),console.error("listCuratedBanner error: ",r.t0);case 13:return r.abrupt("return",[]);case 14:case"end":return r.stop()}}),i,null,[[0,10]])})))}},{key:"getInterleavedPosts",value:function(n,i,a,u){var s,o;return c(this,void 0,void 0,r().mark((function c(){var l,d,f,v,b,m,x,y,g,P,C,k,q,w;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return l=t(u),d=this.loadMyJoinedClubPost(n,i,a),f=this.findPostsForCityTag(n,i),v=this.loadFixedPositionADData(n,i),b=this.loadBanners(n,i),r.next=7,Promise.all([d,f,v,b]);case 7:if(m=r.sent,x=e(m,4),y=x[0],g=x[1],P=x[2],C=x[3],g&&0!==g.length||y||P||0!==C.length){r.next=15;break}return r.abrupt("return",l);case 15:return k=t(l),y&&(q={type:p.UnifiedItemType.joinedClubPost,itemData:y,id:(null===(s=y.post)||void 0===s?void 0:s.id)||""},k.length>=2?k.splice(1,0,q):k.push(q)),C.length>0&&C.forEach((function(e){var t={id:(0,h.generateUuid)(),itemData:e,type:p.UnifiedItemType.banner};k.length>e.index?k.splice(e.index,0,t):k.push(t)})),g&&g.length>0&&g.forEach((function(e){var t,r={type:p.UnifiedItemType.businessPost,itemData:{campaign:e.campaign,post:e.post,clubParticipantCount:e.clubParticipantCount},id:null===(t=e.post)||void 0===t?void 0:t.id};k.length>e.index?k.splice(e.index,0,r):k.push(r)})),P&&(w={type:p.UnifiedItemType.adFeed,itemData:P,id:null===(o=P.post)||void 0===o?void 0:o.adPostId},k.length>=4?k.splice(3,0,w):k.push(w)),r.abrupt("return",k);case 21:case"end":return r.stop()}}),c,this)})))}}])}(d.Notifier);exports.adStore=new x; 
 			}); 
		__wxRoute = 'packages/ad/components/banner-slot/banner-slot';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ad/components/banner-slot/banner-slot.js';	define("packages/ad/components/banner-slot/banner-slot.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../../../services/index"),n=require("../../../../store/index"),r=require("../../../../utils/nav-helpers");Component({properties:{banners:{type:Array,description:"类型为CuratedBanner[]",observer:function(){this.setupBanners()}}},data:{currentBanner:null,current:0},methods:{setupBanners:function(){var e=this.properties.banners;e&&0!==e.length&&this.setData({currentBanner:e[0],current:0})},onCurrentBannerChanged:function(e){var n=this.properties.banners;if(n&&0!==n.length){e.detail.source;var r=e.detail.current;n.length<=r&&(r=0),this.setData({currentBanner:n[r]})}},onBannerClicked:function(e){var n=e.currentTarget.dataset.banner;this.handleTracking("banner:click",(null==n?void 0:n.target)||""),r.navHelpers.onAppNavigationUrlClicked(n.target)},handleTracking:function(r,t){var a,i,s,u=n.userStore.data,c=u.id,l=u.nickname;e.eventLogService.tracking({eventKey:r,clubId:(null===(a=n.userStore.data)||void 0===a?void 0:a.clubId)||(null===(s=null===(i=n.userStore.data)||void 0===i?void 0:i.clubInfo)||void 0===s?void 0:s.clubId)||"",keys:[["userId","stringValue",c],["nickname","stringValue",l],["target","stringValue",t]]},getApp(),this.handleCleanTrackingScene)},handleCleanTrackingScene:function(){setTimeout((function(){getApp().globalData.trackingScene=-1}),1e3)}}}); 
 			}); 	require("packages/ad/components/banner-slot/banner-slot.js");
 		__wxRoute = 'packages/ad/components/club-feeds/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ad/components/club-feeds/index.js';	define("packages/ad/components/club-feeds/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=function(e,n,t,r){return new(t||(t=Promise))((function(i,a){function o(e){try{c(r.next(e))}catch(e){a(e)}}function s(e){try{c(r.throw(e))}catch(e){a(e)}}function c(e){var n;e.done?i(e.value):(n=e.value,n instanceof t?n:new t((function(e){e(n)}))).then(o,s)}c((r=r.apply(e,n||[])).next())}))};Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../../../../client/index"),r=require("cumen_pb"),i=require("cumen_pb/google/protobuf/wrappers"),a=require("../../../../services/index");Component({properties:{clubInfo:{type:Object,description:"俱乐部信息",observer:function(e){e&&e.clubId&&this.handleGetListCampaignsByCreatorId()}},skins:{type:Array,description:"俱乐部皮肤列表",observer:function(e){e&&e.length&&this.handleRandomSkin()}}},data:{skin:"",campaign:{}},methods:{handleRandomSkin:function(){var e=this.properties.skins,n=e[Math.floor(Math.random()*e.length)];this.setData({skin:n})},handleGetListCampaignsByCreatorId:function(){return n(this,void 0,void 0,e().mark((function n(){var o,s,c,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,o=this.properties.clubInfo.clubId,s=r.ListCampaignsByCreatorIdRequest.create({campaignKind:r.CampaignKind.CREATE_TEAM,id:o,pagination:{cursor:"",limit:1},isFinished:i.BoolValue.create({value:!1})}),e.next=5,t.client.cumenClient.listCampaignsByCreatorId(s).response;case 5:c=e.sent,(u=c.items).length&&this.setData({campaign:u[0]}),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(0),e.t0 instanceof Error&&a.modalService.show(e.t0.message);case 13:case"end":return e.stop()}}),n,this,[[0,10]])})))},handleToClubPage:function(){var e=this.properties.clubInfo.clubId;a.navigatorService.to((function(n){return n.clubPage.makeUrl({userId:e})}))}}}); 
 			}); 	require("packages/ad/components/club-feeds/index.js");
 		__wxRoute = 'packages/ad/components/manager-evaluation/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ad/components/manager-evaluation/index.js';	define("packages/ad/components/manager-evaluation/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=function(e,t,n,r){return new(n||(n=Promise))((function(i,a){function o(e){try{u(r.next(e))}catch(e){a(e)}}function s(e){try{u(r.throw(e))}catch(e){a(e)}}function u(e){var t;e.done?i(e.value):(t=e.value,t instanceof n?t:new n((function(e){e(t)}))).then(o,s)}u((r=r.apply(e,t||[])).next())}))};Object.defineProperty(exports,"__esModule",{value:!0});var n=require("../../../../client/index"),r=require("../../../../services/index"),i=require("cumen_pb");Component({data:{visible:!1,userInfo:{},profileInfo:{}},methods:{handleShow:function(e){this.setData({userInfo:e,visible:!0},this.handleGetUserInfo)},handleHide:function(){this.setData({visible:!1})},handleGetUserInfo:function(){return t(this,void 0,void 0,e().mark((function t(){var a,o,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data.userInfo.id,e.prev=1,!a){e.next=8;break}return o=i.GetProfileV2Request.create({id:a}),e.next=6,n.client.cumenClient.getProfileV2(o).response;case 6:s=e.sent,this.setData({profileInfo:s});case 8:e.next=13;break;case 10:e.prev=10,e.t0=e.catch(1),e.t0 instanceof Error&&r.modalService.show(e.t0.message);case 13:case"end":return e.stop()}}),t,this,[[1,10]])})))},handleToProfilePage:function(){var e=this.data.userInfo;e.id&&r.navigatorService.to((function(t){return t.userInfoPage.makeUrl({userId:e.id})}))}}}); 
 			}); 	require("packages/ad/components/manager-evaluation/index.js");
 		__wxRoute = 'packages/ad/pages/lottery/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ad/pages/lottery/index.js';	define("packages/ad/pages/lottery/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),a=function(e,a,t,n){return new(t||(t=Promise))((function(r,c){function s(e){try{d(n.next(e))}catch(e){c(e)}}function o(e){try{d(n.throw(e))}catch(e){c(e)}}function d(e){var a;e.done?r(e.value):(a=e.value,a instanceof t?a:new t((function(e){e(a)}))).then(s,o)}d((n=n.apply(e,a||[])).next())}))};Object.defineProperty(exports,"__esModule",{value:!0});var t=require("../../../../client/index"),n=require("../../../../core/page"),r=require("../../../../services/index"),c=require("cumen_pb/dumbo"),s=new Map([["018bfff4-0cf1-aa14-e13f-40274e8a4412","https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018c8f94-48fe-1bcb-846e-68215c8c982a"],["018bfff4-ade7-ad46-c813-ecc112316831","https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018c9060-aba6-def0-6c1d-8ee41d26380f"],["018bfff4-f1a4-1daa-3f04-15e1e89bb767","https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018ca4eb-3d5a-614f-e978-5468c77e13ae"]]);(0,n.CMPage)({data:{adPostId:"",cover:"",result:""},onLoad:function(e){var a=e.adPostId;this.setData({adPostId:a,cover:s.get(a)})},handleLottery:function(){var n;return a(this,void 0,void 0,e().mark((function a(){var s,o,d,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=this.data.adPostId,e.prev=1,o=c.ConsumeAdPrizeRequest.create({adPostId:s,location:""}),e.next=5,t.client.adClient.consumeAdPrize(o).response;case 5:d=e.sent,u=d.prizeProduct,this.setData({result:(null===(n=null==u?void 0:u.image)||void 0===n?void 0:n.url)||"https://assets.cumen.fun/upload/017cdaf1-c5fa-788e-eea2-d0ee249f902b/018c9023-d888-1c6a-97ee-a3a1eabe184e"}),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(1),e.t0 instanceof Error&&r.modalService.error(e.t0.message,"none");case 13:case"end":return e.stop()}}),a,this,[[1,10]])})))}}); 
 			}); 	require("packages/ad/pages/lottery/index.js");
 		__wxRoute = 'packages/ad/pages/campaign/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/ad/pages/campaign/index.js';	define("packages/ad/pages/campaign/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/createForOfIteratorHelper"),a=function(e,t,n,a){return new(n||(n=Promise))((function(r,i){function o(e){try{u(a.next(e))}catch(e){i(e)}}function s(e){try{u(a.throw(e))}catch(e){i(e)}}function u(e){var t;e.done?r(e.value):(t=e.value,t instanceof n?t:new n((function(e){e(t)}))).then(o,s)}u((a=a.apply(e,t||[])).next())}))};Object.defineProperty(exports,"__esModule",{value:!0});var r=require("../../../../client/index"),i=require("../../../../core/page"),o=require("../../../../pages/route/common/model"),s=require("../../../../services/index"),u=require("../../../../store/index"),c=require("cumen_pb/xx/cumen/ad/v1/requests"),l=require("cumen_pb/xx/cumen/route/v1/requests"),d=require("cumen_pb/xx/cumen/v1/club"),f=require("cumen_pb/xx/cumen/v1/cumen");(0,i.CMPage)({data:{navbar:{title:"",background:"transparent"},baseInfo:{},modulesInfo:[],clubInfo:null,profile:null,campaigns:[],currentCityCampaignTag:0,currentCityClubTag:0,clubs:[],routes:[],routeConfig:{}},onLoad:function(e){var t=this,n=e.filename;this.setData({filename:n},(function(){return t.handleGetADCampaignConfig(n)}))},onShow:function(){1154==wx.getEnterOptionsSync().scene&&this.handleGetADCampaignConfig(this.options.filename)},onShareAppMessage:function(){var e=this.data.baseInfo,t=e.fileName,n=e.shareImage.url,a=e.name,r=t.replace(/pro\//,"").replace(/\.json/,"");return{title:a,imageUrl:n,path:"/packages/ad/pages/campaign/index?filename=".concat(r)}},onShareTimeline:function(){var e=this.data.baseInfo,t=e.fileName,n=e.shareImage.url,a=e.name,r=t.replace(/pro\//,"").replace(/\.json/,"");return{title:a,imageUrl:n,query:"filename=".concat(r)}},onPageScroll:function(e){var t=this.data,n=t.navbar.background,a=t.baseInfo,r=e.scrollTop;r>30&&"#fff"!==n&&this.setData({navbar:{background:"#fff",title:a.name}}),r<30&&"transparent"!==n&&this.setData({navbar:{background:"transparent",title:""}})},handleGetADCampaignConfig:function(e){var r=this;wx.request({url:"https://assets.cumen.fun/static/config_files/pro/".concat(e,".json"),success:function(e){return a(r,void 0,void 0,t().mark((function a(){var r,i,o,s,u,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r=e.data,i=r.baseInfo,o=r.modulesInfo,this.setData({baseInfo:i,modulesInfo:o},this.handleGetBrandClubInfo),wx.setBackgroundColor({backgroundColor:i.backgroundColor,backgroundColorTop:i.backgroundColor,backgroundColorBottom:i.backgroundColor}),s=n(o);try{for(s.s();!(u=s.n()).done;)"CAMPAIGN"===(c=u.value).type&&(c.bindTag?this.handleSortPostId(c.tags[0].campaigns):this.handleSortPostId(c.campaigns)),"CLUB_FEEDS"===c.type&&(c.clubs.length?this.handleGetClubsByCityTag(c.clubs):this.handleGetClubsByCityTag(c.tags[0].clubs)),"ROUTES"===c.type&&this.handleGetRouteConfig(c.routeIds)}catch(e){s.e(e)}finally{s.f()}case 5:case"end":return t.stop()}}),a,this)})))}})},handleSortPostId:function(e){return a(this,void 0,void 0,t().mark((function n(){var a,i,o;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=c.SortPostIdRequest.create({postIds:e}),t.next=3,r.client.adClient.sortPostId(a).response;case 3:i=t.sent,o=i.postIds,this.handleGetCampaign(o);case 6:case"end":return t.stop()}}),n,this)})))},handleGetCampaign:function(n){return a(this,void 0,void 0,t().mark((function a(){var i,o,s,u;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:this.setData({campaigns:[]}),i=0;case 2:if(!(i<n.length)){t.next=12;break}return t.next=5,r.client.cumenClient.getCampaign(f.GetCampaignRequest.create({postId:n[i]})).response;case 5:o=t.sent,s=o.campaign,u=o.post,this.setData(e({},"campaigns[".concat(i,"]"),{campaign:s,post:u,tagIds:(null==u?void 0:u.tagIds)||[]}));case 9:i++,t.next=2;break;case 12:case"end":return t.stop()}}),a,this)})))},handleGetBrandClubInfo:function(){return a(this,void 0,void 0,t().mark((function e(){var n;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=this.data.baseInfo.club.value,e.t0=n,!e.t0){e.next=9;break}return e.t1=this,e.next=6,this.handleGetClubInfoById(n);case 6:e.t2=e.sent,e.t3={clubInfo:e.t2},e.t1.setData.call(e.t1,e.t3);case 9:case"end":return e.stop()}}),e,this)})))},handleToClubPage:function(){var e=this.data.baseInfo.club.value;s.navigatorService.to((function(t){return t.clubPage.makeUrl({userId:e})}))},handleSwitchCityTagShowCampaign:function(e){var t=this,n=e.currentTarget.dataset,a=n.idx,r=n.campaigns;this.setData({currentCityCampaignTag:a},(function(){return t.handleSortPostId(r)}))},handlePrewVideo:function(e){var t=e.currentTarget.dataset.url;s.previewService.previewMedias([{url:t,type:"video",poster:""}],"0")},handleSwitchCityTagShowClub:function(e){return a(this,void 0,void 0,t().mark((function n(){var a,r,i,o=this;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a=e.currentTarget.dataset,r=a.idx,i=a.clubs,this.setData({currentCityClubTag:r},(function(){return o.handleGetClubsByCityTag(i)}));case 2:case"end":return t.stop()}}),n,this)})))},handleGetClubsByCityTag:function(e){return a(this,void 0,void 0,t().mark((function n(){var r,i=this;return t().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,Promise.all(e.map((function(e){return a(i,void 0,void 0,t().mark((function n(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,this.handleGetClubInfoById(e);case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),n,this)})))})));case 2:r=n.sent,this.setData({clubs:r});case 4:case"end":return n.stop()}}),n,this)})))},handleGetClubInfoById:function(e){return a(this,void 0,void 0,t().mark((function n(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.client.cumenClient.getClubInfo(d.GetClubInfoRequest.create({clubId:e})).response;case 2:return t.abrupt("return",t.sent);case 3:case"end":return t.stop()}}),n)})))},handleTriggerEvent:function(e){var t=this.data.modulesInfo[e.currentTarget.dataset.midx]||{},n=t.skip,a=t.mpAppId,r=t.mpPageUrl,i=t.userInfo,o=t.cumenPageUrl;1===n?(this.handleTracking("topic:to:mp",a,r),wx.navigateToMiniProgram({appId:a,path:r})):2===n?this.selectComponent("#manager-evaluation").handleShow(i):3===n&&wx.navigateTo({url:o})},handleTracking:function(e,t,n){var a,r,i,o=u.userStore.data,c=o.id,l=o.nickname;s.eventLogService.tracking({eventKey:e,clubId:(null===(a=u.userStore.data)||void 0===a?void 0:a.clubId)||(null===(i=null===(r=u.userStore.data)||void 0===r?void 0:r.clubInfo)||void 0===i?void 0:i.clubId)||"",keys:[["userId","stringValue",c],["nickname","stringValue",l],["appId","stringValue",t],["target","stringValue",n]]},getApp(),this.handleCleanTrackingScene)},handleCleanTrackingScene:function(){setTimeout((function(){getApp().globalData.trackingScene=-1}),1e3)},handleGetRouteConfig:function(e){return a(this,void 0,void 0,t().mark((function n(){var a,i,o=this;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=l.GetRouteConfigRequest.create({}),t.next=3,r.client.routeClient.getRouteConfig(a).response;case 3:i=t.sent,this.setData({routeConfig:i},(function(){o.handleGetRoutesList(e)}));case 5:case"end":return t.stop()}}),n,this)})))},handleGetRoutesList:function(e){return a(this,void 0,void 0,t().mark((function n(){var a,i,s,u,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a=[],i=this.data.routeConfig,s=0;case 3:if(!(s<e.length)){t.next=12;break}return t.next=6,r.client.routeClient.getRoute(l.GetRouteRequest.create({id:e[s]})).response;case 6:u=t.sent,(c=u.route)&&a.push(o.RouteItem.fromPB(c,i));case 9:s++,t.next=3;break;case 12:this.setData({routes:a});case 13:case"end":return t.stop()}}),n,this)})))},handleTapRouteCard:function(e){var t=e.detail.item;r.client.cumenClient.createFavorite({postId:"",targetId:t.id,targetType:f.FavoriteTargetType.ROUTE}),s.navigatorService.to((function(e){return e.routeDetailPage.makeUrl({id:t.id})}))}}); 
 			}); 	require("packages/ad/pages/campaign/index.js");
 	