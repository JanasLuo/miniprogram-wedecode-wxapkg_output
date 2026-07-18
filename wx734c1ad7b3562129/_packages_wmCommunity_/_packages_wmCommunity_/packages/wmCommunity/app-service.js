/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx39=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx39:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx39 || [];
function gz$gwx39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_1)return __WXML_GLOBAL__.ops_cached.$gwx39_1
__WXML_GLOBAL__.ops_cached.$gwx39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'retainModalVisible']])
Z([3,'handleNavigateBack'])
Z([[6],[[7],[3,'renderAttr']],[3,'retainContent']])
Z([[6],[[7],[3,'renderAttr']],[3,'retainExitContent']])
Z([[6],[[7],[3,'renderAttr']],[3,'retainPopTitleUrl']])
Z([[2,'!'],[[7],[3,'onScreenDisplay']]])
})(__WXML_GLOBAL__.ops_cached.$gwx39_1);return __WXML_GLOBAL__.ops_cached.$gwx39_1
}
function gz$gwx39_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_2)return __WXML_GLOBAL__.ops_cached.$gwx39_2
__WXML_GLOBAL__.ops_cached.$gwx39_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isPopupVisible']])
Z([[7],[3,'retainPopTitleUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_2);return __WXML_GLOBAL__.ops_cached.$gwx39_2
}
function gz$gwx39_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_3)return __WXML_GLOBAL__.ops_cached.$gwx39_3
__WXML_GLOBAL__.ops_cached.$gwx39_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx39_3);return __WXML_GLOBAL__.ops_cached.$gwx39_3
}
function gz$gwx39_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_4)return __WXML_GLOBAL__.ops_cached.$gwx39_4
__WXML_GLOBAL__.ops_cached.$gwx39_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[9],[[9],[[8],'groupTitle',[[2,'||'],[[6],[[7],[3,'serviceInfo']],[3,'name']],[1,'【个人号】天天神券福利君']]],[[8],'avatar',[[6],[[6],[[7],[3,'pic']],[3,'group']],[3,'defaultPersonalAvatar']]]],[[8],'qrUrl',[[2,'||'],[[6],[[7],[3,'serviceInfo']],[3,'url']],[[6],[[6],[[7],[3,'pic']],[3,'group']],[3,'defaultPersonalCode']]]]],[[8],'tags',[[7],[3,'tags']]]],[[8],'tips',[1,'长按识别二维码关注个人号']]],[[8],'cardStyle',[1,'margin-top:32rpx']]])
Z([3,'normal-group-card'])
})(__WXML_GLOBAL__.ops_cached.$gwx39_4);return __WXML_GLOBAL__.ops_cached.$gwx39_4
}
function gz$gwx39_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_5)return __WXML_GLOBAL__.ops_cached.$gwx39_5
__WXML_GLOBAL__.ops_cached.$gwx39_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'groupMainCard'])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[7],[3,'pageStatus']],[1,23]],[[2,'==='],[[7],[3,'pageStatus']],[1,24]]],[1,'padding-top: 48rpx'],[1,'']])
Z([[2,'==='],[[7],[3,'pageStatus']],[1,22]])
Z([3,'blockScrollX'])
Z([1,true])
Z([[7],[3,'recItems']])
Z([3,'groupTip'])
Z([3,'handleGroupChange'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'currentGroup']],[[7],[3,'index']]],[1,'groupTipBlockSelect'],[1,'groupTipBlock']])
Z([[7],[3,'index']])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([[2,'==='],[[7],[3,'currentGroup']],[[7],[3,'index']]])
Z([[2,'==='],[[7],[3,'pageStatus']],[1,21]])
Z([[2,'||'],[[2,'==='],[[7],[3,'pageStatus']],[1,23]],[[2,'==='],[[7],[3,'pageStatus']],[1,24]]])
Z([[2,'||'],[[2,'==='],[[7],[3,'pageStatus']],[1,21]],[[2,'==='],[[7],[3,'pageStatus']],[1,22]]])
Z(z[13])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[8],'groupTitle',[[6],[[7],[3,'currentItem']],[3,'name']]],[[8],'qrUrl',[[2,'||'],[[6],[[7],[3,'currentItem']],[3,'url']],[[6],[[6],[[7],[3,'pic']],[3,'group']],[3,'wechatChatImg']]]]],[[8],'avatar',[[6],[[6],[[7],[3,'pic']],[3,'aoi']],[3,'groupAvatar']]]],[[8],'tags',[[7],[3,'tags']]]],[[8],'tips',[[2,'?:'],[[6],[[7],[3,'currentItem']],[3,'url']],[1,'长按识别二维码进群领红包'],[1,'']]]],[[8],'cardStyle',[1,'background-color:#F5F6FA']]],[[8],'passIcon',[[6],[[6],[[7],[3,'pic']],[3,'group']],[3,'passIcon']]]])
Z([3,'normal-group-card'])
})(__WXML_GLOBAL__.ops_cached.$gwx39_5);return __WXML_GLOBAL__.ops_cached.$gwx39_5
}
function gz$gwx39_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_6)return __WXML_GLOBAL__.ops_cached.$gwx39_6
__WXML_GLOBAL__.ops_cached.$gwx39_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'groupMainCardInner'])
Z([[2,'==='],[[7],[3,'pageStatus']],[1,22]])
Z([3,'blockScrollX'])
Z([1,true])
Z([[7],[3,'recItems']])
Z([[2,'==='],[[7],[3,'currentGroup']],[[7],[3,'index']]])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'pageStatus']],[1,21]],[[2,'==='],[[7],[3,'pageStatus']],[1,23]]],[[2,'==='],[[7],[3,'pageStatus']],[1,24]]])
Z([[6],[[7],[3,'currentItem']],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_6);return __WXML_GLOBAL__.ops_cached.$gwx39_6
}
function gz$gwx39_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_7)return __WXML_GLOBAL__.ops_cached.$gwx39_7
__WXML_GLOBAL__.ops_cached.$gwx39_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'normalContainer'])
Z([[7],[3,'topBenefitUrl']])
Z([[2,'||'],[[2,'==='],[[7],[3,'pageStatus']],[1,21]],[[2,'==='],[[7],[3,'pageStatus']],[1,22]]])
Z([[7],[3,'resultItems']])
Z([3,'itemId'])
Z([3,'mainTabCardContent'])
Z([3,'handleGroupChange'])
Z([3,'tabCardHead'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'activeFlag']])
Z([[2,'==='],[[7],[3,'pageStatus']],[1,22]])
Z(z[9])
Z([[2,'||'],[[2,'==='],[[7],[3,'pageStatus']],[1,23]],[[2,'==='],[[7],[3,'pageStatus']],[1,24]]])
Z([[6],[[7],[3,'currentItem']],[3,'url']])
Z([[2,'==='],[[6],[[7],[3,'renderAttr']],[3,'bottomPicType']],[1,'receivedUserScroll']])
Z([3,''])
Z([[7],[3,'bottomBenefitUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_7);return __WXML_GLOBAL__.ops_cached.$gwx39_7
}
function gz$gwx39_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_8)return __WXML_GLOBAL__.ops_cached.$gwx39_8
__WXML_GLOBAL__.ops_cached.$gwx39_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'normal-group-card'])
})(__WXML_GLOBAL__.ops_cached.$gwx39_8);return __WXML_GLOBAL__.ops_cached.$gwx39_8
}
function gz$gwx39_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_9)return __WXML_GLOBAL__.ops_cached.$gwx39_9
__WXML_GLOBAL__.ops_cached.$gwx39_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'normalContainer'])
Z([[7],[3,'topBenefitUrl']])
Z([[7],[3,'resultItems']])
Z([3,'itemId'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'added']],[[7],[3,'isFolding']]])
Z([3,''])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'title']],[1,'personalMainCardInner gradientBg'],[1,'personalMainCardInner']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'handleFoldingChange'])
Z([3,'mainCardTitle'])
Z([1,true])
Z([[6],[[7],[3,'item']],[3,'added']])
Z(z[5])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'added']]])
Z([[2,'||'],[[2,'==='],[[7],[3,'pageStatus']],[1,23]],[[2,'==='],[[7],[3,'pageStatus']],[1,24]]])
Z([3,'moreInformationContent'])
Z([[7],[3,'bottomBenefitUrl']])
Z([[2,'!'],[[7],[3,'gifLoaded']]])
Z([[2,'==='],[[7],[3,'pageStatus']],[1,25]])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx39_9);return __WXML_GLOBAL__.ops_cached.$gwx39_9
}
function gz$gwx39_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_10)return __WXML_GLOBAL__.ops_cached.$gwx39_10
__WXML_GLOBAL__.ops_cached.$gwx39_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[2,'>'],[[7],[3,'pageStatus']],[1,20]],[[2,'||'],[[7],[3,'titleColor']],[1,'#FB5E33']],[1,'#fff']])
Z([[7],[3,'homeRoute']])
Z([[7],[3,'onScreenDisplay']])
Z([[7],[3,'renderAttr']])
Z([[7],[3,'retainPopSwitch']])
Z([[2,'?:'],[[2,'>'],[[7],[3,'pageStatus']],[1,20]],[1,'#fff'],[1,'#222']])
Z([[7],[3,'title']])
Z([[7],[3,'touchQrCode']])
Z([3,'container'])
Z([1,true])
Z([[2,'==='],[[7],[3,'pageStatus']],[[2,'-'],[1,1]]])
Z([[2,'&&'],[[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'pageStatus']],[1,25]],[[2,'==='],[[7],[3,'pageStatus']],[1,23]]],[[2,'==='],[[7],[3,'pageStatus']],[1,24]]],[[7],[3,'newStyle']]])
Z([[7],[3,'bottomBenefitUrl']])
Z([[7],[3,'locationAoiName']])
Z([[7],[3,'pageStatus']])
Z([[7],[3,'recItems']])
Z(z[3])
Z([[7],[3,'sourceQuery']])
Z([[7],[3,'topBenefitUrl']])
Z([[2,'&&'],[[2,'>'],[[7],[3,'pageStatus']],[1,20]],[[2,'==='],[[7],[3,'templateId']],[1,'style_1']]])
Z(z[13])
Z([[7],[3,'pagePicUrl']])
Z(z[14])
Z(z[15])
Z(z[17])
Z([[2,'&&'],[[2,'>'],[[7],[3,'pageStatus']],[1,20]],[[2,'==='],[[7],[3,'templateId']],[1,'style_2']]])
Z(z[13])
Z(z[21])
Z(z[14])
Z(z[15])
Z(z[17])
Z([[2,'&&'],[[2,'>'],[[7],[3,'pageStatus']],[1,20]],[[2,'==='],[[7],[3,'templateId']],[1,'style_3']]])
Z([3,'handleTouchQrCode'])
Z(z[12])
Z(z[13])
Z(z[2])
Z(z[14])
Z(z[15])
Z(z[3])
Z(z[17])
Z(z[18])
Z([3,''])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[17])
})(__WXML_GLOBAL__.ops_cached.$gwx39_10);return __WXML_GLOBAL__.ops_cached.$gwx39_10
}
function gz$gwx39_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_11)return __WXML_GLOBAL__.ops_cached.$gwx39_11
__WXML_GLOBAL__.ops_cached.$gwx39_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#ffcb01'])
Z([1,15])
Z([[7],[3,'homeRoute']])
Z([3,'#000000'])
Z([1,true])
Z([3,'#222'])
Z([3,'专属福利官来了'])
Z([[7],[3,'qrCodeUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_11);return __WXML_GLOBAL__.ops_cached.$gwx39_11
}
function gz$gwx39_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_12)return __WXML_GLOBAL__.ops_cached.$gwx39_12
__WXML_GLOBAL__.ops_cached.$gwx39_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx39_12);return __WXML_GLOBAL__.ops_cached.$gwx39_12
}
function gz$gwx39_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_13)return __WXML_GLOBAL__.ops_cached.$gwx39_13
__WXML_GLOBAL__.ops_cached.$gwx39_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'normalContainer'])
Z([[2,'&&'],[[7],[3,'topBenefitUrl']],[[2,'!=='],[[7],[3,'pageStatus']],[1,27]]])
Z([[2,'==='],[[7],[3,'pageStatus']],[1,27]])
Z([[7],[3,'resultItems']])
Z([3,'itemId'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'added']],[[7],[3,'isFolding']]])
Z([3,''])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'title']],[1,'personalMainCardInner gradientBg'],[1,'personalMainCardInner']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'handleFoldingChange'])
Z([3,'mainCardTitle'])
Z([1,true])
Z([[6],[[7],[3,'item']],[3,'added']])
Z(z[6])
Z([3,'mainCardContent'])
Z(z[12])
Z([[2,'!'],[[6],[[7],[3,'item']],[3,'added']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'pageStatus']],[1,35]],[[7],[3,'newStyle']]])
Z([3,'moreInformationContent'])
Z([[7],[3,'bottomBenefitUrl']])
Z([[2,'!'],[[7],[3,'gifLoaded']]])
Z([[2,'||'],[[2,'!=='],[[7],[3,'pageStatus']],[1,35]],[[2,'!'],[[7],[3,'newStyle']]]])
Z(z[19])
})(__WXML_GLOBAL__.ops_cached.$gwx39_13);return __WXML_GLOBAL__.ops_cached.$gwx39_13
}
function gz$gwx39_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_14)return __WXML_GLOBAL__.ops_cached.$gwx39_14
__WXML_GLOBAL__.ops_cached.$gwx39_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'personalPage'])
Z([[2,'?:'],[[2,'>='],[[7],[3,'pageStatus']],[1,20]],[[2,'||'],[[6],[[7],[3,'renderAttr']],[3,'titleColor']],[1,'#FB5E33']],[1,'#fff']])
Z([[7],[3,'homeRoute']])
Z([1,true])
Z([1,'#222'])
Z([[2,'||'],[[6],[[7],[3,'renderAttr']],[3,'title']],[1,'关注美团外卖小助手']])
Z([3,'container'])
Z([[2,'==='],[[7],[3,'pageStatus']],[[2,'-'],[1,1]]])
Z([[2,'>='],[[7],[3,'pageStatus']],[1,20]])
Z([[7],[3,'bottomBenefitUrl']])
Z([[7],[3,'locationAoiName']])
Z([[7],[3,'newStyle']])
Z([[7],[3,'pageStatus']])
Z([[7],[3,'recItems']])
Z([[7],[3,'renderAttr']])
Z([[7],[3,'sourceQuery']])
Z([[7],[3,'topBenefitUrl']])
Z([3,''])
Z(z[10])
Z(z[12])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx39_14);return __WXML_GLOBAL__.ops_cached.$gwx39_14
}
__WXML_GLOBAL__.ops_set.$gwx39=z;
__WXML_GLOBAL__.ops_init.$gwx39=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/wmCommunity/pages/components/navBar/index.wxml','./packages/wmCommunity/pages/components/retainModal/index.wxml','./packages/wmCommunity/pages/components/wmLoading/index.wxml','./packages/wmCommunity/pages/group/components/exception-content/index.wxml','../normal-group-card/index.wxml','./packages/wmCommunity/pages/group/components/main-content-style1/index.wxml','./packages/wmCommunity/pages/group/components/main-content-style2/index.wxml','./packages/wmCommunity/pages/group/components/main-content-style3/index.wxml','./packages/wmCommunity/pages/group/components/normal-group-card/index.wxml','./packages/wmCommunity/pages/group/components/restrict-old-user-content/index.wxml','./packages/wmCommunity/pages/group/index.wxml','./packages/wmCommunity/pages/personal/index.wxml','./packages/wmCommunity/pages/union/components/exception-content/index.wxml','./packages/wmCommunity/pages/union/components/main-content/index.wxml','./packages/wmCommunity/pages/union/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var oD=_mz(z,'retain-modal',['bind:backEvent',1,'retainContent',1,'retainExitContent',2,'retainPopTitleUrl',3],[],e,s,gg)
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
oB.wxXCkey=3
xC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx39_2()
var cF=_v()
_(r,cF)
if(_oz(z,0,e,s,gg)){cF.wxVkey=1
var hG=_v()
_(cF,hG)
if(_oz(z,1,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
cF.wxXCkey=1
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx39_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx39_4()
var oJ=e_[x[3]].i
_ai(oJ,x[4],e_,x[3],1,1)
var lK=_v()
_(r,lK)
var aL=_oz(z,1,e,s,gg)
var tM=_gd(x[3],aL,e_,d_)
if(tM){
var eN=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[3],21,20)
oJ.pop()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[x[4]],ic:[]}
d_[x[5]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx39_5()
var oP=e_[x[5]].i
_ai(oP,x[4],e_,x[5],1,1)
var xQ=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,2,e,s,gg)){oR.wxVkey=1
var cT=_mz(z,'scroll-view',['class',3,'scrollX',1],[],e,s,gg)
var hU=_v()
_(cT,hU)
var oV=function(oX,cW,lY,gg){
var t1=_n('view')
_rz(z,t1,'class',6,oX,cW,gg)
var b3=_mz(z,'view',['bindtap',7,'class',1,'data-index',2],[],oX,cW,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,10,oX,cW,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
_(t1,b3)
var e2=_v()
_(t1,e2)
if(_oz(z,11,oX,cW,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
_(lY,t1)
return lY
}
hU.wxXCkey=2
_2z(z,5,oV,e,s,gg,hU,'item','index','')
_(oR,cT)
}
else if(_oz(z,12,e,s,gg)){oR.wxVkey=2
}
else if(_oz(z,13,e,s,gg)){oR.wxVkey=3
}
var fS=_v()
_(xQ,fS)
if(_oz(z,14,e,s,gg)){fS.wxVkey=1
}
else if(_oz(z,15,e,s,gg)){fS.wxVkey=2
var x5=_v()
_(fS,x5)
var o6=_oz(z,17,e,s,gg)
var f7=_gd(x[5],o6,e_,d_)
if(f7){
var c8=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[5],59,22)
}
oR.wxXCkey=1
oR.wxXCkey=3
fS.wxXCkey=1
_(r,xQ)
oP.pop()
return r
}
e_[x[5]]={f:m4,j:[],i:[],ti:[x[4]],ic:[]}
d_[x[6]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx39_6()
var o0=_n('view')
_rz(z,o0,'class',0,e,s,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,1,e,s,gg)){cAB.wxVkey=1
var lCB=_mz(z,'scroll-view',['class',2,'scrollX',1],[],e,s,gg)
var aDB=_v()
_(lCB,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_v()
_(oHB,oJB)
if(_oz(z,5,bGB,eFB,gg)){oJB.wxVkey=1
}
oJB.wxXCkey=1
return oHB
}
aDB.wxXCkey=2
_2z(z,4,tEB,e,s,gg,aDB,'item','index','')
_(cAB,lCB)
}
else if(_oz(z,6,e,s,gg)){cAB.wxVkey=2
}
var oBB=_v()
_(o0,oBB)
if(_oz(z,7,e,s,gg)){oBB.wxVkey=1
}
cAB.wxXCkey=1
cAB.wxXCkey=3
oBB.wxXCkey=1
_(r,o0)
return r
}
e_[x[6]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx39_7()
var cLB=_n('view')
_rz(z,cLB,'class',0,e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,1,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(cLB,oNB)
if(_oz(z,2,e,s,gg)){oNB.wxVkey=1
var oPB=_v()
_(oNB,oPB)
var lQB=function(tSB,aRB,eTB,gg){
var oVB=_n('view')
_rz(z,oVB,'class',5,tSB,aRB,gg)
var oXB=_mz(z,'view',['bindtap',6,'class',1,'data-index',2],[],tSB,aRB,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,9,tSB,aRB,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,10,tSB,aRB,gg)){cZB.wxVkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
_(oVB,oXB)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,11,tSB,aRB,gg)){xWB.wxVkey=1
}
xWB.wxXCkey=1
_(eTB,oVB)
return eTB
}
oPB.wxXCkey=2
_2z(z,3,lQB,e,s,gg,oPB,'item','index','itemId')
}
else if(_oz(z,12,e,s,gg)){oNB.wxVkey=2
var h1B=_v()
_(oNB,h1B)
if(_oz(z,13,e,s,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
}
var cOB=_v()
_(cLB,cOB)
if(_oz(z,14,e,s,gg)){cOB.wxVkey=1
}
else{cOB.wxVkey=2
var o2B=_v()
_(cOB,o2B)
if(_oz(z,16,e,s,gg)){o2B.wxVkey=1
}
o2B.wxXCkey=1
}
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
_(r,cLB)
return r
}
e_[x[7]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
d_[x[8]]["normal-group-card"]=function(e,s,r,gg){
var z=gz$gwx39_8()
var b=x[8]+':normal-group-card'
r.wxVkey=b
gg.f=$gdc(f_["./packages/wmCommunity/pages/group/components/normal-group-card/index.wxml"],"",1)
if(p_[b]){_wl(b,x[8]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m7=function(e,s,r,gg){
var z=gz$gwx39_8()
return r
}
e_[x[8]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx39_9()
var l5B=_n('view')
_rz(z,l5B,'class',0,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,1,e,s,gg)){a6B.wxVkey=1
}
var b9B=_v()
_(l5B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_n('view')
var oFC=_v()
_(hEC,oFC)
if(_oz(z,4,oBC,xAC,gg)){oFC.wxVkey=1
}
else{oFC.wxVkey=2
var cGC=_n('view')
_rz(z,cGC,'class',6,oBC,xAC,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,7,oBC,xAC,gg)){oHC.wxVkey=1
var aJC=_mz(z,'view',['bindtap',8,'class',1,'data-isfolding',2],[],oBC,xAC,gg)
var tKC=_v()
_(aJC,tKC)
if(_oz(z,11,oBC,xAC,gg)){tKC.wxVkey=1
}
tKC.wxXCkey=1
_(oHC,aJC)
}
else{oHC.wxVkey=2
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,13,oBC,xAC,gg)){lIC.wxVkey=1
}
oHC.wxXCkey=1
lIC.wxXCkey=1
_(oFC,cGC)
}
oFC.wxXCkey=1
_(fCC,hEC)
return fCC
}
b9B.wxXCkey=2
_2z(z,2,o0B,e,s,gg,b9B,'item','index','itemId')
var t7B=_v()
_(l5B,t7B)
if(_oz(z,14,e,s,gg)){t7B.wxVkey=1
var eLC=_n('view')
_rz(z,eLC,'class',15,e,s,gg)
var bMC=_v()
_(eLC,bMC)
if(_oz(z,16,e,s,gg)){bMC.wxVkey=1
}
var oNC=_v()
_(eLC,oNC)
if(_oz(z,17,e,s,gg)){oNC.wxVkey=1
}
bMC.wxXCkey=1
oNC.wxXCkey=1
_(t7B,eLC)
}
var e8B=_v()
_(l5B,e8B)
if(_oz(z,18,e,s,gg)){e8B.wxVkey=1
var xOC=_v()
_(e8B,xOC)
if(_oz(z,19,e,s,gg)){xOC.wxVkey=1
}
xOC.wxXCkey=1
}
a6B.wxXCkey=1
t7B.wxXCkey=1
e8B.wxXCkey=1
_(r,l5B)
return r
}
e_[x[9]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx39_10()
var fQC=_mz(z,'navbar',['backgroundColor',0,'homeRoute',1,'onScreenDisplay',1,'renderAttr',2,'retainPopSwitch',3,'textColor',4,'title',5,'touchQrCode',6],[],e,s,gg)
_(r,fQC)
var cRC=_mz(z,'scroll-view',['class',8,'scrollY',1],[],e,s,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,10,e,s,gg)){hSC.wxVkey=1
var oTC=_n('wm-loading')
_(hSC,oTC)
}
else if(_oz(z,11,e,s,gg)){hSC.wxVkey=2
var cUC=_mz(z,'restrict-old-user-content',['bottomBenefitUrl',12,'locationAoiName',1,'pageStatus',2,'recItems',3,'renderAttr',4,'sourceQuery',5,'topBenefitUrl',6],[],e,s,gg)
_(hSC,cUC)
}
else if(_oz(z,19,e,s,gg)){hSC.wxVkey=3
var oVC=_mz(z,'main-content-one',['locationAoiName',20,'pagePicUrl',1,'pageStatus',2,'recItems',3,'sourceQuery',4],[],e,s,gg)
_(hSC,oVC)
}
else if(_oz(z,25,e,s,gg)){hSC.wxVkey=4
var lWC=_mz(z,'main-content-two',['locationAoiName',26,'pagePicUrl',1,'pageStatus',2,'recItems',3,'sourceQuery',4],[],e,s,gg)
_(hSC,lWC)
}
else if(_oz(z,31,e,s,gg)){hSC.wxVkey=5
var aXC=_mz(z,'main-content-three',['bind:touchEvent',32,'bottomBenefitUrl',1,'locationAoiName',2,'onScreenDisplay',3,'pageStatus',4,'recItems',5,'renderAttr',6,'sourceQuery',7,'topBenefitUrl',8],[],e,s,gg)
_(hSC,aXC)
}
else{hSC.wxVkey=6
var tYC=_mz(z,'exception-content',['locationAoiName',42,'pageStatus',1,'recItems',2,'sourceQuery',3],[],e,s,gg)
_(hSC,tYC)
}
hSC.wxXCkey=1
hSC.wxXCkey=3
hSC.wxXCkey=3
hSC.wxXCkey=3
hSC.wxXCkey=3
hSC.wxXCkey=3
hSC.wxXCkey=3
_(r,cRC)
return r
}
e_[x[10]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx39_11()
var b1C=_n('view')
var x3C=_mz(z,'navbar',['backgroundColor',0,'fontSize',1,'homeRoute',1,'navigationBarTextStyle',2,'showHome',3,'textColor',4,'title',5],[],e,s,gg)
_(b1C,x3C)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,7,e,s,gg)){o2C.wxVkey=1
}
o2C.wxXCkey=1
_(r,b1C)
return r
}
e_[x[11]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx39_12()
return r
}
e_[x[12]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx39_13()
var c6C=_n('scroll-view')
_rz(z,c6C,'class',0,e,s,gg)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,1,e,s,gg)){h7C.wxVkey=1
}
var o8C=_v()
_(c6C,o8C)
if(_oz(z,2,e,s,gg)){o8C.wxVkey=1
}
var lAD=_v()
_(c6C,lAD)
var aBD=function(eDD,tCD,bED,gg){
var xGD=_n('view')
var oHD=_v()
_(xGD,oHD)
if(_oz(z,5,eDD,tCD,gg)){oHD.wxVkey=1
}
else{oHD.wxVkey=2
var fID=_n('view')
_rz(z,fID,'class',7,eDD,tCD,gg)
var cJD=_v()
_(fID,cJD)
if(_oz(z,8,eDD,tCD,gg)){cJD.wxVkey=1
var hKD=_mz(z,'view',['bindtap',9,'class',1,'data-isfolding',2],[],eDD,tCD,gg)
var oLD=_v()
_(hKD,oLD)
if(_oz(z,12,eDD,tCD,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
_(cJD,hKD)
}
else{cJD.wxVkey=2
}
var cMD=_n('view')
_rz(z,cMD,'class',14,eDD,tCD,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,15,eDD,tCD,gg)){oND.wxVkey=1
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,16,eDD,tCD,gg)){lOD.wxVkey=1
}
oND.wxXCkey=1
lOD.wxXCkey=1
_(fID,cMD)
cJD.wxXCkey=1
_(oHD,fID)
}
oHD.wxXCkey=1
_(bED,xGD)
return bED
}
lAD.wxXCkey=2
_2z(z,3,aBD,e,s,gg,lAD,'item','index','itemId')
var c9C=_v()
_(c6C,c9C)
if(_oz(z,17,e,s,gg)){c9C.wxVkey=1
var aPD=_n('view')
_rz(z,aPD,'class',18,e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,19,e,s,gg)){tQD.wxVkey=1
}
var eRD=_v()
_(aPD,eRD)
if(_oz(z,20,e,s,gg)){eRD.wxVkey=1
}
tQD.wxXCkey=1
eRD.wxXCkey=1
_(c9C,aPD)
}
var o0C=_v()
_(c6C,o0C)
if(_oz(z,21,e,s,gg)){o0C.wxVkey=1
var bSD=_v()
_(o0C,bSD)
if(_oz(z,22,e,s,gg)){bSD.wxVkey=1
}
bSD.wxXCkey=1
}
h7C.wxXCkey=1
o8C.wxXCkey=1
c9C.wxXCkey=1
o0C.wxXCkey=1
_(r,c6C)
return r
}
e_[x[13]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx39_14()
var xUD=_n('view')
_rz(z,xUD,'class',0,e,s,gg)
var oVD=_mz(z,'navbar',['backgroundColor',1,'homeRoute',1,'showHome',2,'textColor',3,'title',4],[],e,s,gg)
_(xUD,oVD)
var fWD=_n('view')
_rz(z,fWD,'class',6,e,s,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,7,e,s,gg)){cXD.wxVkey=1
var hYD=_n('wm-loading')
_(cXD,hYD)
}
else if(_oz(z,8,e,s,gg)){cXD.wxVkey=2
var oZD=_mz(z,'main-content',['bottomBenefitUrl',9,'locationAoiName',1,'newStyle',2,'pageStatus',3,'recItems',4,'renderAttr',5,'sourceQuery',6,'topBenefitUrl',7],[],e,s,gg)
_(cXD,oZD)
}
else{cXD.wxVkey=3
var c1D=_mz(z,'exception-content',['locationAoiName',18,'pageStatus',1,'sourceQuery',2],[],e,s,gg)
_(cXD,c1D)
}
cXD.wxXCkey=1
cXD.wxXCkey=3
cXD.wxXCkey=3
cXD.wxXCkey=3
_(xUD,fWD)
_(r,xUD)
return r
}
e_[x[14]]={f:m13,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/wmCommunity/pages/components/navBar/index.json'] = {"component":true,"usingComponents":{"retain-modal":"../retainModal/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/components/navBar/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/components/navBar/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/components/navBar/index.wxml'] = $gwx39( './packages/wmCommunity/pages/components/navBar/index.wxml' );
		__wxAppCode__['packages/wmCommunity/pages/components/retainModal/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/components/retainModal/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/components/retainModal/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/components/retainModal/index.wxml'] = $gwx39( './packages/wmCommunity/pages/components/retainModal/index.wxml' );
		__wxAppCode__['packages/wmCommunity/pages/components/wmLoading/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/components/wmLoading/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/components/wmLoading/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/components/wmLoading/index.wxml'] = $gwx39( './packages/wmCommunity/pages/components/wmLoading/index.wxml' );
		__wxAppCode__['packages/wmCommunity/pages/group/components/exception-content/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/group/components/exception-content/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/group/components/exception-content/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/group/components/exception-content/index.wxml'] = $gwx39( './packages/wmCommunity/pages/group/components/exception-content/index.wxml' );
		__wxAppCode__['packages/wmCommunity/pages/group/components/main-content-style1/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/group/components/main-content-style1/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/group/components/main-content-style1/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/group/components/main-content-style1/index.wxml'] = $gwx39( './packages/wmCommunity/pages/group/components/main-content-style1/index.wxml' );
		__wxAppCode__['packages/wmCommunity/pages/group/components/main-content-style2/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/group/components/main-content-style2/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/group/components/main-content-style2/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/group/components/main-content-style2/index.wxml'] = $gwx39( './packages/wmCommunity/pages/group/components/main-content-style2/index.wxml' );
		__wxAppCode__['packages/wmCommunity/pages/group/components/main-content-style3/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/group/components/main-content-style3/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/group/components/main-content-style3/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/group/components/main-content-style3/index.wxml'] = $gwx39( './packages/wmCommunity/pages/group/components/main-content-style3/index.wxml' );
		__wxAppCode__['packages/wmCommunity/pages/group/components/restrict-old-user-content/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/group/components/restrict-old-user-content/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/group/components/restrict-old-user-content/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/group/components/restrict-old-user-content/index.wxml'] = $gwx39( './packages/wmCommunity/pages/group/components/restrict-old-user-content/index.wxml' );
		__wxAppCode__['packages/wmCommunity/pages/group/index.json'] = {"usingComponents":{"navbar":"../components/navBar/index","wm-loading":"../components/wmLoading/index","exception-content":"./components/exception-content/index","main-content-one":"./components/main-content-style1/index","main-content-two":"./components/main-content-style2/index","main-content-three":"./components/main-content-style3/index","restrict-old-user-content":"./components/restrict-old-user-content/index"},"enablePullDownRefresh":false,"navigationStyle":"custom"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/group/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/group/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/group/index.wxml'] = $gwx39( './packages/wmCommunity/pages/group/index.wxml' );
		__wxAppCode__['packages/wmCommunity/pages/personal/index.json'] = {"usingComponents":{"navbar":"../components/navBar/index"},"enablePullDownRefresh":false,"navigationStyle":"custom"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/personal/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/personal/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/personal/index.wxml'] = $gwx39( './packages/wmCommunity/pages/personal/index.wxml' );
		__wxAppCode__['packages/wmCommunity/pages/union/components/exception-content/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/union/components/exception-content/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/union/components/exception-content/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/union/components/exception-content/index.wxml'] = $gwx39( './packages/wmCommunity/pages/union/components/exception-content/index.wxml' );
		__wxAppCode__['packages/wmCommunity/pages/union/components/main-content/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/union/components/main-content/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/union/components/main-content/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/union/components/main-content/index.wxml'] = $gwx39( './packages/wmCommunity/pages/union/components/main-content/index.wxml' );
		__wxAppCode__['packages/wmCommunity/pages/union/index.json'] = {"usingComponents":{"navbar":"../components/navBar/index","wm-loading":"../components/wmLoading/index","exception-content":"./components/exception-content/index","main-content":"./components/main-content/index"},"enablePullDownRefresh":false,"navigationStyle":"custom"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/wmCommunity/pages/union/index.wxml'] = [$gwx39, './packages/wmCommunity/pages/union/index.wxml'];else __wxAppCode__['packages/wmCommunity/pages/union/index.wxml'] = $gwx39( './packages/wmCommunity/pages/union/index.wxml' );
	
	define("packages/wmCommunity/common/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.id=209,exports.ids=[209],exports.modules={237:function(t,e,n){n.d(e,{Z:function(){return r}});var r={formatLatLng:function(t){var e=t.orig_latitude,n=t.orig_longitude,r=e,o=n;return("number"!=typeof e||"number"!=typeof n||function(t,e){return Math.abs(e)>180||Math.abs(t)>90}(e,n))&&(r=0,o=0),{latitude:r.toFixed(6),longitude:o.toFixed(6)}},getCurrentPagePath:function(){if("function"!=typeof getCurrentPages)return"";var t=getCurrentPages();if(!t||0===t.length)return"";var e=t[t.length-1]||{},n=e.route||"",r=e.options||{},o=Object.keys(r).map((function(t){return"".concat(t,"=").concat(r[t])})).join("&");return o?"".concat(n,"?").concat(o):n}}}}; 
 			}); 
		define("packages/wmCommunity/pages/constant/pic.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.id=703,exports.ids=[703],exports.modules={5565:function(t,e,p){p.d(e,{Z:function(){return n}});var n={common:{wcOfficialAccountQr:"https://p1.meituan.net/scarlett/7e09feb88089f5fae04fe5b19e9c81a030674.jpg",scOfficialAccountQr:"https://p0.meituan.net/scarlett/faf5386ff3c032ef6669b0d3d465528a31695.jpg",defaultGroupBg:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/previewImg/community-default-pic-n3.png",defaultOfficialAccountBg:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/previewImg/community-default-pic-n2.png",pushGroupTitle:"https://s3plus.meituan.net/prototype-center/biz/wm_group/pushGroupTitle.png",pushAppletsTitle:"https://s3plus.meituan.net/prototype-center/biz/wm_group/pushAppletsTitle.png",pushPersonalTitle:"https://s3plus.meituan.net/prototype-center/biz/wm_group/pushPersonalTitle.png",caretUp:"https://s3plus.meituan.net/prototype-center/biz/wm_group/caretUp2.png",caretDown:"https://s3plus.meituan.net/prototype-center/biz/wm_group/caretDown2.png",getMoreBtn:"https://s3plus.meituan.net/prototype-center/biz/wm_group/getMoreBtn.png",getMoreBtnGIF:"https://s3plus.meituan.net/prototype-center/biz/wm_group/getMoreButtonG.gif",longTapGIF:"https://s3plus.meituan.net/prototype-center/biz/wm_group/longTapG.gif",longTapIcon:"https://s3plus.meituan.net/prototype-center/biz/wm_group/longTapIcon.png"},aoi:{dingWeiIcon:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_dingweiicon.png",dingWeiIconWhite:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_dingweiiconwhite.png",upIcon:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_upicon.png",downIcon:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_downicon.png",dotRightIcon:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_dotright.png",dotLeftIcon:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_dotleft.png",zhiwenIcon:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmgroup_zhiwenicon.png",guanfangIcon:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_guanfangaoiicon.png",bestIcon:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_besticon.png",navbar:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_navbar.png",topPic:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_toppic.png",noGroup:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_nogroup.png",groupAvatar:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_groupavatar.png",dingWeiFail:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_dingweifail.png",benefitPic:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_benefit.png",defaultServiceQr:"https://p1.meituan.net/scarlett/7e09feb88089f5fae04fe5b19e9c81a030674.jpg"},personal:{defaultQr:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/fulibao-personaldefault.png",defaultBg:"https://s3plus.meituan.net/prototype-center/biz/wm_group/personalDefaultBgImg.png"},group:{dingWeiIconWhite:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_dingweiicon_white.png",redPackBg:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_redpackbg.png",bangIcon:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_bangicon.png",bangIconUnActive:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_bangicongray.png",passIcon:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_passicon.png",handIcon:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_handicon.png",wechatChatImg:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_wchatchatimg.png",taskUnStart:"https://s3plus.meituan.net/v1/mss_71fea957a3464e5fa292d4ba7c02c290/prototype-center/biz/wm_group/wmGroup_tasknostart.png",guideHand:"https://s3plus.meituan.net/prototype-center/biz/wm_group/wmGroup_guidehand.png",wechatSearch:"https://s3plus.meituan.net/prototype-center/biz/wm_group/wmGroup_wechatSearch.png",upIconUrl:"https://s3plus.meituan.net/prototype-center/biz/wm_group/caret-up.png",downIconUrl:"https://s3plus.meituan.net/prototype-center/biz/wm_group/caret-down.png",tipBtn:"https://s3plus.meituan.net/prototype-center/biz/wm_group/wmGroup_tipBtn.png",defaultPersonalCode:"https://s3plus.meituan.net/prototype-center/biz/wm_group/defaultPersonalQrCode.png",defaultPersonalAvatar:"https://s3plus.meituan.net/prototype-center/biz/wm_group/defaultPersonalAvatar.png",groupSearch:"https://s3plus.meituan.net/pro-images/community/groupSearch.png"},union:{addedIcon:"https://s3plus.meituan.net/prototype-center/biz/wm_group/wmPersonal_addedIcon.png",personalAvatar:"https://s3plus.meituan.net/prototype-center/biz/wm_group/personalAvatar2.png",wechatSearchImg:"https://s3plus.meituan.net/prototype-center/biz/wm_group/wechatImg.png"}}}}; 
 			}); 
		define("packages/wmCommunity/pages/group/commonFn.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.id=281,exports.ids=[281],exports.modules={985:function(i,_,m){m.d(_,{D9:function(){return e},Od:function(){return n},W5:function(){return r}});var a=m(2618).Z.commonLXReport,n=function(i){return{21:1,22:1,25:2,23:8,24:9,4:6,3:7,2:5,1:4}[i]},e=function(i,_){return"mv"===i?{1:"b_waimai_vciq6dx3_mv",2:"b_waimai_9rlu56op_mv",3:"b_waimai_8el8uouw_mv",21:"b_waimai_3pnbyeq6_mv",22:"b_waimai_3pnbyeq6_mv",4:"b_waimai_ebgaxydy_mv",23:"b_waimai_5xgbri30_mv",24:"b_waimai_69uwfchl_mv"}[_]:{1:"b_waimai_fyhkq1ol_mc",2:"b_waimai_v5r8t65g_mc",4:"b_waimai_v6jh10si_mc",21:"b_waimai_nzg0e8zl_mc",22:"b_waimai_nzg0e8zl_mc",23:"b_waimai_fq69bhun_mc"}[_]},r=function(i,_,m,n){console.log("群码被点击 lx上报：",_,i,m,n);var r=e("mc",_),u={dim_ui_id:n},c=0;21===_?u.index=c:22===_&&(c=m+1,u.index=c),a({type:"mc",id:r,query:i||{},params:u})}}}; 
 			}); 
		define("packages/wmCommunity/pages/union/commonFn.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.id=382,exports.ids=[382],exports.modules={652:function(t,r,n){n.d(r,{O:function(){return e}});var e=function(t){return{20:1,25:2,35:3,27:4,3:5,4:6,6:6,9:7,1:8,2:8}[t]}}}; 
 			}); 
		define("packages/wmCommunity/platformUtils/dp/common-behavior.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.id=360,exports.ids=[360],exports.modules={2624:function(r,o,e){e.d(o,{Z:function(){return n}});var t=e(7411),n=Behavior({behaviors:[],properties:{},data:{},updateCount:Number,timer:null,attached:function(){wx.onError&&wx.onError((function(r){try{["APP-SERVICE_SDK","webviewSDKScriptError","webviewScriptError"].some((function(o){return r.indexOf(o)>-1}))?t.Z.pushError({sec_category:"基础库异常",content:r},"error"):t.Z.pushError({sec_category:"js异常",content:r},"error")}catch(r){console.log(r)}}))},ready:function(){},methods:{}})}}; 
 			}); 
		define("packages/wmCommunity/platformUtils/dp/common.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/typeof");exports.id=291,exports.ids=[291],exports.modules={9820:function(r,e,n){n.d(e,{GA:function(){return O},JU:function(){return _},Sf:function(){return g},k$:function(){return b},oc:function(){return w},uW:function(){return m}});var o=n(1482),i=n(7411),a=n(3289);function u(r){return(u="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(r){return t(r)}:function(r){return r&&"function"==typeof Symbol&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":t(r)})(r)}var c=["title","content"],s=["business","channel","channelBizKey","clue_token","request_id"];function l(t,r){var e=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);r&&(n=n.filter((function(r){return Object.getOwnPropertyDescriptor(t,r).enumerable}))),e.push.apply(e,n)}return e}function f(t){for(var r=1;r<arguments.length;r++){var e=null!=arguments[r]?arguments[r]:{};r%2?l(Object(e),!0).forEach((function(r){p(t,r,e[r])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(e)):l(Object(e)).forEach((function(r){Object.defineProperty(t,r,Object.getOwnPropertyDescriptor(e,r))}))}return t}function p(t,r,e){return(r=function(t){var r=function(t,r){if("object"!==u(t)||null===t)return t;var e=t[Symbol.toPrimitive];if(void 0!==e){var n=e.call(t,r);if("object"!==u(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"===u(r)?r:String(r)}(r))in t?Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[r]=e,t}function h(t,r){if(null==t)return{};var e,n,o=function(t,r){if(null==t)return{};var e,n,o={},i=Object.keys(t);for(n=0;n<i.length;n++)e=i[n],r.indexOf(e)>=0||(o[e]=t[e]);return o}(t,r);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);for(n=0;n<i.length;n++)e=i[n],r.indexOf(e)>=0||Object.prototype.propertyIsEnumerable.call(t,e)&&(o[e]=t[e])}return o}function v(){v=function(){return t};var t={},r=Object.prototype,e=r.hasOwnProperty,n=Object.defineProperty||function(t,r,e){t[r]=e.value},o="function"==typeof Symbol?Symbol:{},i=o.iterator||"@@iterator",a=o.asyncIterator||"@@asyncIterator",c=o.toStringTag||"@@toStringTag";function s(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{s({},"")}catch(t){s=function(t,r,e){return t[r]=e}}function l(t,r,e,o){var i=r&&r.prototype instanceof h?r:h,a=Object.create(i.prototype),u=new k(o||[]);return n(a,"_invoke",{value:_(t,e,u)}),a}function f(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}t.wrap=l;var p={};function h(){}function d(){}function y(){}var g={};s(g,i,(function(){return this}));var b=Object.getPrototypeOf,m=b&&b(b(P([])));m&&m!==r&&e.call(m,i)&&(g=m);var w=y.prototype=h.prototype=Object.create(g);function x(t){["next","throw","return"].forEach((function(r){s(t,r,(function(t){return this._invoke(r,t)}))}))}function O(t,r){function o(n,i,a,c){var s=f(t[n],t,i);if("throw"!==s.type){var l=s.arg,p=l.value;return p&&"object"==u(p)&&e.call(p,"__await")?r.resolve(p.__await).then((function(t){o("next",t,a,c)}),(function(t){o("throw",t,a,c)})):r.resolve(p).then((function(t){l.value=t,a(l)}),(function(t){return o("throw",t,a,c)}))}c(s.arg)}var i;n(this,"_invoke",{value:function(t,e){function n(){return new r((function(r,n){o(t,e,r,n)}))}return i=i?i.then(n,n):n()}})}function _(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var u=j(a,e);if(u){if(u===p)continue;return u}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var c=f(t,r,e);if("normal"===c.type){if(n=e.done?"completed":"suspendedYield",c.arg===p)continue;return{value:c.arg,done:e.done}}"throw"===c.type&&(n="completed",e.method="throw",e.arg=c.arg)}}}function j(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,j(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),p;var o=f(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,p;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,p):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,p)}function E(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function L(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function k(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(E,this),this.reset(!0)}function P(t){if(t){var r=t[i];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var n=-1,o=function r(){for(;++n<t.length;)if(e.call(t,n))return r.value=t[n],r.done=!1,r;return r.value=void 0,r.done=!0,r};return o.next=o}}return{next:S}}function S(){return{value:void 0,done:!0}}return d.prototype=y,n(w,"constructor",{value:y,configurable:!0}),n(y,"constructor",{value:d,configurable:!0}),d.displayName=s(y,c,"GeneratorFunction"),t.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===d||"GeneratorFunction"===(r.displayName||r.name))},t.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,s(t,c,"GeneratorFunction")),t.prototype=Object.create(w),t},t.awrap=function(t){return{__await:t}},x(O.prototype),s(O.prototype,a,(function(){return this})),t.AsyncIterator=O,t.async=function(r,e,n,o,i){void 0===i&&(i=Promise);var a=new O(l(r,e,n,o),i);return t.isGeneratorFunction(e)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},x(w),s(w,c,"Generator"),s(w,i,(function(){return this})),s(w,"toString",(function(){return"[object Generator]"})),t.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},t.values=P,k.prototype={constructor:k,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(L),!t)for(var r in this)"t"===r.charAt(0)&&e.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function n(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return n("end");if(i.tryLoc<=this.prev){var u=e.call(i,"catchLoc"),c=e.call(i,"finallyLoc");if(u&&c){if(this.prev<i.catchLoc)return n(i.catchLoc,!0);if(this.prev<i.finallyLoc)return n(i.finallyLoc)}else if(u){if(this.prev<i.catchLoc)return n(i.catchLoc,!0)}else{if(!c)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return n(i.finallyLoc)}}}},abrupt:function(t,r){for(var n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n];if(o.tryLoc<=this.prev&&e.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),p},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),L(e),p}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;L(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:P(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},t}function d(t,r,e,n,o,i,a){try{var u=t[i](a),c=u.value}catch(t){return void e(t)}u.done?r(c):Promise.resolve(c).then(n,o)}function y(t){return function(){var r=this,e=arguments;return new Promise((function(n,o){var i=t.apply(r,e);function a(t){d(i,n,o,a,u,"next",t)}function u(t){d(i,n,o,a,u,"throw",t)}a(void 0)}))}}var g=function(){return getApp().appConfig&&getApp().appConfig.APP_VERSION},b=function(){var t=y(v().mark((function t(){var r,e,n,o,i;return v().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(getApp().bridge&&getApp().bridge.getLbsAsync){t.next=3;break}return r=new Error("getApp().bridge.getLbsAsync 不存在"),t.abrupt("return",Promise.reject(r));case 3:return t.prev=3,t.next=6,getApp().bridge.getLbsAsync();case 6:return e=t.sent,o=(n=e||{latitude:0,longitude:0}).latitude,i=n.longitude,console.log("未处理的定位数据",o,i),t.abrupt("return",{orig_latitude:o,orig_longitude:i});case 12:return t.prev=12,t.t0=t.catch(3),t.abrupt("return",Promise.reject(t.t0));case 15:case"end":return t.stop()}}),t,null,[[3,12]])})));return function(){return t.apply(this,arguments)}}(),m=function(){var t=y(v().mark((function t(){var r,e;return v().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=getApp().bridge&&getApp().bridge.getFingerprint){t.next=4;break}return i.Z.pushError({sec_category:"jsguard finger挂载失败",content:"jsguard finger挂载失败"},"info"),t.abrupt("return",null);case 4:return t.prev=4,t.next=7,r();case 7:return e=t.sent,t.abrupt("return",e);case 11:return t.prev=11,t.t0=t.catch(4),i.Z.pushError({sec_category:"jsguard finger.g执行失败",content:t.t0},"info"),t.abrupt("return",null);case 15:case"end":return t.stop()}}),t,null,[[4,11]])})));return function(){return t.apply(this,arguments)}}(),w=function(t){var r=t.title,e=t.content,n=h(t,c);wx.showModal&&wx.showModal(f({title:r||"",content:e||""},n))},x=function(){var t=y(v().mark((function t(r){var e;return v().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,a.W)({url:"/mapi/h5/useroperation/activity/mtuserid",host:"https://m.dianping.com",method:"GET",headers:{token:r,appName:"dianping",mpSource:"wechat"}});case 2:if(200!==(e=t.sent).code){t.next=5;break}return t.abrupt("return",e.mtuserid);case 5:return t.abrupt("return",null);case 6:case"end":return t.stop()}}),t)})));return function(r){return t.apply(this,arguments)}}(),O=function(){var t=y(v().mark((function t(){var r,e,n,o,a,u;return v().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,getApp().bridge.getUserAsync();case 3:return r=t.sent,t.next=6,getApp().bridge.login();case 6:if(e=t.sent,console.log(e,"loginINfo",r),!e){t.next=24;break}return n=e.token,o=getApp().userData.wxmpUnionId,t.next=13,x(n);case 13:if(!(a=t.sent)||!o){t.next=19;break}return u={unionId:o,userId:a,token:n},t.abrupt("return",u);case 19:return i.Z.pushError({sec_category:"用户信息缺失",content:{loginInfo:e}},"info"),w({title:"获取用户信息失败",content:"请清除缓存，重新扫码进入~"}),t.abrupt("return",null);case 22:t.next=26;break;case 24:i.Z.pushError({sec_category:"用户信息获取失败",content:{loginInfo:e}},"info"),w({title:"获取用户信息失败",content:"获取用户信息失败，请清除缓存之后重新扫码，授权用户信息进入~"});case 26:t.next=32;break;case 28:t.prev=28,t.t0=t.catch(0),console.log(t.t0,"error"),i.Z.pushError({sec_category:"justLogin执行异常",content:t.t0},"error");case 32:case"end":return t.stop()}}),t,null,[[0,28]])})));return function(){return t.apply(this,arguments)}}(),_=function(t){var r=t.type,e=void 0===r?"bid":r,n=t.id,i=t.query,a=void 0===i?{}:i,u=t.params,c=void 0===u?{}:u;if(n){var l=a||{},p=l.business,v=l.channel,d=l.channelBizKey,y=l.clue_token,g=l.request_id,b=f(f({},h(l,s)),{},{biz_id:p||0,channel_type_id:v||0,channel_url_key:d||0,clue_token:y||0,request_id:g||0}),m=f(f({},b),c);"cid"===e?o.Z.pv({val_cid:n,val_lab:{custom:m}}):"mv"===e?o.Z.view({val_bid:n,val_lab:m}):o.Z.click({val_bid:n,val_lab:m})}}}}; 
 			}); 
		define("packages/wmCommunity/platformUtils/dp/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.id=456,exports.ids=[456],exports.modules={2618:function(o,e,t){t.d(e,{Z:function(){return u}});var r=t(9820),s=t(7411),n=t(3289),i=t(2624),u={getWxPrint:r.uW,showErrorMsg:r.oc,justLogin:r.GA,commonLXReport:r.JU,getLocation:r.k$,raptor:s.Z,request:n.W,CommonBehavior:i.Z,getAppVersion:r.Sf,homeRoute:"pages/home/home"}}}; 
 			}); 
		define("packages/wmCommunity/platformUtils/dp/lx.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.id=349,exports.ids=[349],exports.modules={1482:function(i,o,v){v.d(o,{Z:function(){return a}});var d=getApp().induction.LX,a={view:function(i){var o=i.val_bid,v=void 0===o?"":o,a=i.val_lab,l=void 0===a?{}:a;d&&d.moduleView(v,l)},click:function(i){var o=i.val_bid,v=void 0===o?"":o,a=i.val_lab,l=void 0===a?{}:a;d&&d.moduleClick(v,l)},pv:function(i){var o=i.val_cid,v=void 0===o?"":o,a=i.val_lab,l=void 0===a?{}:a;d&&d.pageView(v,l)}}}}; 
 			}); 
		define("packages/wmCommunity/platformUtils/dp/promisify.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.id=265,exports.ids=[265],exports.modules={4392:function(e,r,n){n.d(r,{j:function(){return s}});var s=function(e){return function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(n,s){r.success=n,r.fail=function(e){e.errMsg&&!e.message&&(e.message=e.errMsg),console.error(e),s(e)},e(r)}))}}}}; 
 			}); 
		define("packages/wmCommunity/platformUtils/dp/raptor.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("../../../../@babel/runtime/helpers/typeof");exports.id=217,exports.ids=[217],exports.modules={7411:function(e,t,n){function o(e){return(o="function"==typeof Symbol&&"symbol"==r(Symbol.iterator)?function(e){return r(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":r(e)})(e)}function i(r,e){var t=Object.keys(r);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(r);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(r,e).enumerable}))),t.push.apply(t,n)}return t}function c(r){for(var e=1;e<arguments.length;e++){var t=null!=arguments[e]?arguments[e]:{};e%2?i(Object(t),!0).forEach((function(e){u(r,e,t[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(r,Object.getOwnPropertyDescriptors(t)):i(Object(t)).forEach((function(e){Object.defineProperty(r,e,Object.getOwnPropertyDescriptor(t,e))}))}return r}function u(r,e,t){return(e=function(r){var e=function(r,e){if("object"!==o(r)||null===r)return r;var t=r[Symbol.toPrimitive];if(void 0!==t){var n=t.call(r,e);if("object"!==o(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(r)}(r,"string");return"symbol"===o(e)?e:String(e)}(e))in r?Object.defineProperty(r,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):r[e]=t,r}n.d(t,{Z:function(){return f}});var p=getApp().induction.OWL,f={pv:function(){},pushError:function(r,e){p&&p.error.pushError(c(c({level:e},r),{},{sec_category:"社群异常_".concat(r.sec_category)}),!0)},addPoint:function(r,e){p&&p.pageSpeed.addPoint(r,e)},addApi:function(r){p&&p.resource.addApi(r,!0)},setMertic:function(r,e){},addApiError:function(r,e){p&&p.resource.addApiError(r,e,!0)}}}}; 
 			}); 
		define("packages/wmCommunity/platformUtils/dp/request.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var t=require("../../../../@babel/runtime/helpers/typeof");exports.id=646,exports.ids=[646],exports.modules={3289:function(r,e,n){n.d(e,{W:function(){return w}});var o=n(4392),i=n(7411);function a(r){return(a="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(r){return t(r)}:function(r){return r&&"function"==typeof Symbol&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":t(r)})(r)}function c(){c=function(){return t};var t={},r=Object.prototype,e=r.hasOwnProperty,n=Object.defineProperty||function(t,r,e){t[r]=e.value},o="function"==typeof Symbol?Symbol:{},i=o.iterator||"@@iterator",u=o.asyncIterator||"@@asyncIterator",s=o.toStringTag||"@@toStringTag";function l(t,r,e){return Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}),t[r]}try{l({},"")}catch(t){l=function(t,r,e){return t[r]=e}}function f(t,r,e,o){var i=r&&r.prototype instanceof d?r:d,a=Object.create(i.prototype),c=new S(o||[]);return n(a,"_invoke",{value:j(t,e,c)}),a}function h(t,r,e){try{return{type:"normal",arg:t.call(r,e)}}catch(t){return{type:"throw",arg:t}}}t.wrap=f;var p={};function d(){}function v(){}function y(){}var m={};l(m,i,(function(){return this}));var g=Object.getPrototypeOf,w=g&&g(g(_([])));w&&w!==r&&e.call(w,i)&&(m=w);var b=y.prototype=d.prototype=Object.create(m);function x(t){["next","throw","return"].forEach((function(r){l(t,r,(function(t){return this._invoke(r,t)}))}))}function O(t,r){function o(n,i,c,u){var s=h(t[n],t,i);if("throw"!==s.type){var l=s.arg,f=l.value;return f&&"object"==a(f)&&e.call(f,"__await")?r.resolve(f.__await).then((function(t){o("next",t,c,u)}),(function(t){o("throw",t,c,u)})):r.resolve(f).then((function(t){l.value=t,c(l)}),(function(t){return o("throw",t,c,u)}))}u(s.arg)}var i;n(this,"_invoke",{value:function(t,e){function n(){return new r((function(r,n){o(t,e,r,n)}))}return i=i?i.then(n,n):n()}})}function j(t,r,e){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(e.method=o,e.arg=i;;){var a=e.delegate;if(a){var c=E(a,e);if(c){if(c===p)continue;return c}}if("next"===e.method)e.sent=e._sent=e.arg;else if("throw"===e.method){if("suspendedStart"===n)throw n="completed",e.arg;e.dispatchException(e.arg)}else"return"===e.method&&e.abrupt("return",e.arg);n="executing";var u=h(t,r,e);if("normal"===u.type){if(n=e.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:e.done}}"throw"===u.type&&(n="completed",e.method="throw",e.arg=u.arg)}}}function E(t,r){var e=r.method,n=t.iterator[e];if(void 0===n)return r.delegate=null,"throw"===e&&t.iterator.return&&(r.method="return",r.arg=void 0,E(t,r),"throw"===r.method)||"return"!==e&&(r.method="throw",r.arg=new TypeError("The iterator does not provide a '"+e+"' method")),p;var o=h(n,t.iterator,r.arg);if("throw"===o.type)return r.method="throw",r.arg=o.arg,r.delegate=null,p;var i=o.arg;return i?i.done?(r[t.resultName]=i.value,r.next=t.nextLoc,"return"!==r.method&&(r.method="next",r.arg=void 0),r.delegate=null,p):i:(r.method="throw",r.arg=new TypeError("iterator result is not an object"),r.delegate=null,p)}function L(t){var r={tryLoc:t[0]};1 in t&&(r.catchLoc=t[1]),2 in t&&(r.finallyLoc=t[2],r.afterLoc=t[3]),this.tryEntries.push(r)}function P(t){var r=t.completion||{};r.type="normal",delete r.arg,t.completion=r}function S(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(L,this),this.reset(!0)}function _(t){if(t){var r=t[i];if(r)return r.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var n=-1,o=function r(){for(;++n<t.length;)if(e.call(t,n))return r.value=t[n],r.done=!1,r;return r.value=void 0,r.done=!0,r};return o.next=o}}return{next:k}}function k(){return{value:void 0,done:!0}}return v.prototype=y,n(b,"constructor",{value:y,configurable:!0}),n(y,"constructor",{value:v,configurable:!0}),v.displayName=l(y,s,"GeneratorFunction"),t.isGeneratorFunction=function(t){var r="function"==typeof t&&t.constructor;return!!r&&(r===v||"GeneratorFunction"===(r.displayName||r.name))},t.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,l(t,s,"GeneratorFunction")),t.prototype=Object.create(b),t},t.awrap=function(t){return{__await:t}},x(O.prototype),l(O.prototype,u,(function(){return this})),t.AsyncIterator=O,t.async=function(r,e,n,o,i){void 0===i&&(i=Promise);var a=new O(f(r,e,n,o),i);return t.isGeneratorFunction(e)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},x(b),l(b,s,"Generator"),l(b,i,(function(){return this})),l(b,"toString",(function(){return"[object Generator]"})),t.keys=function(t){var r=Object(t),e=[];for(var n in r)e.push(n);return e.reverse(),function t(){for(;e.length;){var n=e.pop();if(n in r)return t.value=n,t.done=!1,t}return t.done=!0,t}},t.values=_,S.prototype={constructor:S,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(P),!t)for(var r in this)"t"===r.charAt(0)&&e.call(this,r)&&!isNaN(+r.slice(1))&&(this[r]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var r=this;function n(e,n){return a.type="throw",a.arg=t,r.next=e,n&&(r.method="next",r.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return n("end");if(i.tryLoc<=this.prev){var c=e.call(i,"catchLoc"),u=e.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return n(i.catchLoc,!0);if(this.prev<i.finallyLoc)return n(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return n(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return n(i.finallyLoc)}}}},abrupt:function(t,r){for(var n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n];if(o.tryLoc<=this.prev&&e.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=r&&r<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=r,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,r){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&r&&(this.next=r),p},finish:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.finallyLoc===t)return this.complete(e.completion,e.afterLoc),P(e),p}},catch:function(t){for(var r=this.tryEntries.length-1;r>=0;--r){var e=this.tryEntries[r];if(e.tryLoc===t){var n=e.completion;if("throw"===n.type){var o=n.arg;P(e)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,r,e){return this.delegate={iterator:_(t),resultName:r,nextLoc:e},"next"===this.method&&(this.arg=void 0),p}},t}function u(t,r){var e=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);r&&(n=n.filter((function(r){return Object.getOwnPropertyDescriptor(t,r).enumerable}))),e.push.apply(e,n)}return e}function s(t){for(var r=1;r<arguments.length;r++){var e=null!=arguments[r]?arguments[r]:{};r%2?u(Object(e),!0).forEach((function(r){l(t,r,e[r])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(e)):u(Object(e)).forEach((function(r){Object.defineProperty(t,r,Object.getOwnPropertyDescriptor(e,r))}))}return t}function l(t,r,e){return(r=function(t){var r=function(t,r){if("object"!==a(t)||null===t)return t;var e=t[Symbol.toPrimitive];if(void 0!==e){var n=e.call(t,r);if("object"!==a(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"===a(r)?r:String(r)}(r))in t?Object.defineProperty(t,r,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[r]=e,t}function f(t,r,e,n,o,i,a){try{var c=t[i](a),u=c.value}catch(t){return void e(t)}c.done?r(u):Promise.resolve(u).then(n,o)}function h(t){return function(){var r=this,e=arguments;return new Promise((function(n,o){var i=t.apply(r,e);function a(t){f(i,n,o,a,c,"next",t)}function c(t){f(i,n,o,a,c,"throw",t)}a(void 0)}))}}var p="https://i.waimai.meituan.com",d="https://i.waimai.st.meituan.com",v="http://i.waimai.test.meituan.com",y=(0,o.j)(wx.request);getApp().bridge&&(y=getApp().bridge.request);var m=function(){var t=h(c().mark((function t(){var r,e,n,o=arguments;return c().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e=o.length>1&&void 0!==o[1]?o[1]:{},n={"content-type":"application/json","X-Requested-With":"XMLHttpRequest"},(r=o.length>0&&void 0!==o[0]?o[0]:{}).headers&&(n=s(s({},n),r.headers)),r.domain?r.url=r.domain+r.url:e.swimlane?(n.swimlane=e.swimlane,"st"===e.swimlane?r.url="".concat(d).concat(r.url):r.url="".concat(v).concat(r.url),r.data&&e.lat&&e.lng&&(r.data.lat=Number(e.lat),r.data.lng=Number(e.lng))):r.url="".concat(r.host||p).concat(r.url),r.header=n,console.log("[Api]请求发起",'["'.concat(r.url,'"]'),r.header,r.data),r.isRequest=!0,t.abrupt("return",y(r));case 9:case"end":return t.stop()}}),t)})));return function(){return t.apply(this,arguments)}}(),g=function(t,r){var e=Date.now();return m(t,r).then((function(r){var n=r.statusCode,o=r.errMsg,a=r.data,c=r.header;r.cookies,console.log("[Api]服务返回结果: ",'["'.concat(t.url,'"]'),n,o,a),void 0===t.successCode||t.successCode;var u={name:t.url,statusCode:n,responseTime:Date.now()-e,networkCode:a&&a.code};if(i.Z.addApi(u),"200"!==String(n))throw{code:-n,data:a,msg:"Status code not 200[".concat(n,"]: ").concat(o),message:t};return a&&0===a.code||i.Z.addApiError(t.url,{traceId:c&&c["M-TraceId"],resData:a,reqOptions:t}),a&&a.error?(i.Z.pushError({sec_category:"接口返回失败",content:{traceId:c&&c["M-TraceId"],resData:a,reqOptions:t}},"error"),a.error):a})).catch((function(r){var e={sec_category:t.url,content:r,category:"ajaxError"};throw i.Z.pushError(e,"error"),r}))},w=function(){var t=h(c().mark((function t(r,e){var n;return c().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,g(r,e);case 3:return n=t.sent,t.abrupt("return",n);case 7:throw t.prev=7,t.t0=t.catch(0),t.t0;case 10:case"end":return t.stop()}}),t,null,[[0,7]])})));return function(r,e){return t.apply(this,arguments)}}()}}; 
 			}); 
		define("packages/wmCommunity/runtime.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";!function(){var r,o,t={},n={};function e(r){var o=n[r];if(void 0!==o)return o.exports;var i=n[r]={exports:{}};return t[r](i,i.exports,e),i.exports}e.m=t,e.d=function(r,o){for(var t in o)e.o(o,t)&&!e.o(r,t)&&Object.defineProperty(r,t,{enumerable:!0,get:o[t]})},e.f={},e.e=function(r){return Promise.all(Object.keys(e.f).reduce((function(o,t){return e.f[t](r,o),o}),[]))},e.u=function(r){return{209:"common/index",217:"platformUtils/dp/raptor",265:"platformUtils/dp/promisify",281:"pages/group/commonFn",291:"platformUtils/dp/common",349:"platformUtils/dp/lx",360:"platformUtils/dp/common-behavior",382:"pages/union/commonFn",456:"platformUtils/dp/index",646:"platformUtils/dp/request",703:"pages/constant/pic"}[r]+".js"},e.o=function(r,o){return Object.prototype.hasOwnProperty.call(r,o)},e.X=function(r,o,t){var n=o;t||(o=r,t=function(){return e(e.s=n)}),o.map(e.e,e);var i=t();return void 0===i?r:i},r={666:1},o=function(o){var t=o.modules,n=o.ids,i=o.runtime;for(var u in t)e.o(t,u)&&(e.m[u]=t[u]);i&&i(e);for(var p=0;p<n.length;p++)r[n[p]]=1},e.f.require=function(t,n){r[t]||(666!=t?o(require("./"+e.u(t))):r[t]=1)},module.exports=e,e.C=o}(); 
 			}); 
		__wxRoute = 'packages/wmCommunity/pages/components/navBar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/components/navBar/index.js';	define("packages/wmCommunity/pages/components/navBar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./../../../runtime"),function(){var e={id:787,ids:[787]};e.modules={9595:function(){},4948:function(){},5252:function(){Component({properties:{title:{type:String,value:""},homeRoute:{type:String,value:"pages/index/index"},onNavigateHome:{type:Function,value:null},backgroundColor:{type:String,value:"#fff"},textColor:{type:String,value:"#000"},fontSize:{type:Number,value:17},fontWeight:{type:String,value:"bold"},navigationBarTextStyle:{type:String,value:"#000000"},loading:{type:Boolean,value:!1},showHome:{type:Boolean,value:!1},onScreenDisplay:{type:Boolean,value:!1},retainPopSwitch:{type:Boolean,value:!1},touchQrCode:{type:Boolean,value:!1},renderAttr:{type:Object,value:{}}},data:{navigationHeight:0,themeStyle:{},marginTop:0,statusBarHeight:20,isHome:!1,isShowHomeButton:!1,retainModalVisible:!1},ready:function(){var e=wx.getSystemInfoSync(),t=e.statusBarHeight,o=e.system,i=getCurrentPages(),a=this.properties,n=a.homeRoute,r=a.showHome,u=1===i.length&&i[0].route===n,s=!!r||1===i.length&&i[0].route!==n,l=o.indexOf("iOS")>-1?44:48;this.setData({navigationHeight:l,statusBarHeight:t,isHome:u,isShowHomeButton:s})},methods:{handleIconClick:function(){var e=this.properties,t=e.touchQrCode,o=e.retainPopSwitch,i=this.data.retainModalVisible;!o||t||i?this.handleNavigateBack():this.setData({retainModalVisible:!0})},handleNavigateBack:function(){var e=this.properties,t=e.onNavigateHome,o=e.homeRoute;this.data.isShowHomeButton?t?t({homeRoute:o}):wx.switchTab({url:"/"+o}):wx.navigateBack()}}})},8154:function(e){e.exports={}}};var t=require("../../../runtime.js");t.C(e);var o=function(e){return t(t.s=e)};o(5252),o(9595),o(8154),o(4948)}(); 
 			}); 	require("packages/wmCommunity/pages/components/navBar/index.js");
 		__wxRoute = 'packages/wmCommunity/pages/components/retainModal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/components/retainModal/index.js';	define("packages/wmCommunity/pages/components/retainModal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./../../../runtime"),function(){var t={id:452,ids:[452]};t.modules={3425:function(){},8749:function(){},4413:function(){Component({properties:{retainContent:{type:String,value:""},retainExitContent:{type:String,value:""},retainPopTitleUrl:{type:String,value:""}},data:{isPopupVisible:!0},ready:function(){},methods:{handleRetain:function(){this.setData({isPopupVisible:!1})},handleRetainExit:function(){this.triggerEvent("backEvent")}}})},1140:function(t){t.exports={}}};var n=require("../../../runtime.js");n.C(t);var e=function(t){return n(n.s=t)};e(4413),e(3425),e(1140),e(8749)}(); 
 			}); 	require("packages/wmCommunity/pages/components/retainModal/index.js");
 		__wxRoute = 'packages/wmCommunity/pages/components/wmLoading/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/components/wmLoading/index.js';	define("packages/wmCommunity/pages/components/wmLoading/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./../../../runtime"),function(){var n={id:373,ids:[373]};n.modules={7253:function(){},8393:function(){},3489:function(){Component({ready:function(){},methods:{}})},9818:function(n){n.exports={}}};var t=require("../../../runtime.js");t.C(n);var i=function(n){return t(t.s=n)};i(3489),i(7253),i(9818),i(8393)}(); 
 			}); 	require("packages/wmCommunity/pages/components/wmLoading/index.js");
 		__wxRoute = 'packages/wmCommunity/pages/group/components/exception-content/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/group/components/exception-content/index.js';	define("packages/wmCommunity/pages/group/components/exception-content/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./../../../../runtime"),require("./../../../../platformUtils/dp/common"),require("./../../../../platformUtils/dp/request"),require("./../../../../platformUtils/dp/raptor"),require("./../../../../platformUtils/dp/lx"),require("./../../../../platformUtils/dp/promisify"),require("./../../../../platformUtils/dp/common-behavior"),require("./../../../../platformUtils/dp/index"),require("./../../../constant/pic"),require("./../../commonFn"),function(){var r={id:189,ids:[189]};r.modules={7370:function(){},9663:function(){},4880:function(r,e,t){var o=t(5565),i=t(2618),u=t(985),n=i.Z.raptor,s=i.Z.commonLXReport;Component({properties:{locationAoiName:{type:String,value:""},pageStatus:{type:Number,value:-1},pic:{type:Object,value:o.Z},sourceQuery:{type:Object,value:{}},recItems:{type:Array,value:[]}},data:{serviceInfo:{},tags:[]},ready:function(){var r=this.properties,e=r.sourceQuery,t=void 0===e?{}:e,o=r.recItems,i=r.pageStatus,n=o&&Array.isArray(o)&&o[0]||{},a=n.recAttr&&n.recAttr.benefits;this.setData({serviceInfo:n,tags:a?a.split(","):["免费福利","猜你喜欢"]}),console.log("lx 异常页面mv埋点",i,t),s({type:"mv",id:(0,u.D9)("mv",i),query:t||{}})},methods:{qrFunc:function(r){var e=this.properties,t=e.sourceQuery,o=e.pageStatus;console.log("lx 异常情况二维码识别",o,t),s({type:"mc",id:(0,u.D9)("mc",o),query:t||{}})},loadError:function(r){console.log("异常情况_二维码加载异常",r),n.pushError({sec_category:"异常情况_二维码加载异常",content:r},"error")}}})},7099:function(r){r.exports={}}};var e=require("../../../../runtime.js");e.C(r);var t=function(r){return e(e.s=r)};e.X(0,[291,646,217,349,265,360,456,703,281],(function(){return t(4880),t(7370),t(7099),t(9663)}))}(); 
 			}); 	require("packages/wmCommunity/pages/group/components/exception-content/index.js");
 		__wxRoute = 'packages/wmCommunity/pages/group/components/main-content-style1/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/group/components/main-content-style1/index.js';	define("packages/wmCommunity/pages/group/components/main-content-style1/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./../../../../runtime"),require("./../../../../platformUtils/dp/common"),require("./../../../../platformUtils/dp/request"),require("./../../../../platformUtils/dp/raptor"),require("./../../../../platformUtils/dp/lx"),require("./../../../../platformUtils/dp/promisify"),require("./../../../../platformUtils/dp/common-behavior"),require("./../../../../platformUtils/dp/index"),require("./../../../constant/pic"),require("./../../commonFn"),function(){var e={id:335,ids:[335]};e.modules={7317:function(){},6215:function(){},3741:function(e,t,r){var i=r(5565),o=r(2618),a=r(985),n=o.Z.raptor,u=o.Z.commonLXReport;Component({properties:{pageStatus:{type:Number,value:-1},sourceQuery:{type:Object,value:{}},recItems:{type:Array,value:[]},locationAoiName:{type:String,value:""},pagePicUrl:{type:String,value:""},pic:{type:Object,value:i.Z}},data:{currentGroup:0,currentItem:{},tags:[],imageHeight:"auto"},ready:function(){var e=this.properties,t=e.pageStatus,r=e.sourceQuery,i=void 0===r?{}:r,o=e.recItems[this.data.currentGroup]||{};this.setData({currentItem:o,tags:(o&&o.recAttr&&o.recAttr.benefits?o.recAttr.benefits:"").split(",").filter(Boolean)||[]}),24===t&&wx.setClipboardData({_mt:{sceneToken:"dj-ae8beec96816e2e3"},data:o.name}),console.log("lx 页面模块mv埋点",t,i,1),u({type:"mv",id:(0,a.D9)("mv",t),query:i||{},params:{dim_ui_id:1}})},methods:{handleGroupChange:function(e){var t=e.target.dataset.index,r=this.properties,i=r.sourceQuery,o=r.recItems;console.log("lx 第几个tab被点击",t,i,1),u({type:"mc",id:"b_waimai_oehegald_mc",query:i||{},params:{index:t,dim_ui_id:1}});var a=o[t]||{};this.setData({currentGroup:t,currentItem:a,tags:(a&&a.recAttr&&a.recAttr.benefits?a.recAttr.benefits:"").split(",").filter(Boolean)||[]})},qrFunc:function(e){var t=this.properties,r=t.sourceQuery,i=t.pageStatus,o=this.data.currentGroup;(0,a.W5)(r,i,o,1)},handleImageHeightChange:function(e){console.log(e.detail.height,"height");var t=e.detail||{height:1e3,width:750},r=t.height,i=t.width,o=Math.ceil(750*r/i);this.setData({imageHeight:o+"rpx"})},loadError:function(e){console.log("样式1_二维码加载异常",e),n.pushError({sec_category:"样式1_二维码加载异常",content:e},"error")},bgLoadError:function(e){console.log("样式1_背景图加载异常",e),n.pushError({sec_category:"样式1_背景图加载异常",content:e},"error")}}})},2459:function(e){e.exports={}}};var t=require("../../../../runtime.js");t.C(e);var r=function(e){return t(t.s=e)};t.X(0,[291,646,217,349,265,360,456,703,281],(function(){return r(3741),r(7317),r(2459),r(6215)}))}(); 
 			}); 	require("packages/wmCommunity/pages/group/components/main-content-style1/index.js");
 		__wxRoute = 'packages/wmCommunity/pages/group/components/main-content-style2/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/group/components/main-content-style2/index.js';	define("packages/wmCommunity/pages/group/components/main-content-style2/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./../../../../runtime"),require("./../../../../platformUtils/dp/common"),require("./../../../../platformUtils/dp/request"),require("./../../../../platformUtils/dp/raptor"),require("./../../../../platformUtils/dp/lx"),require("./../../../../platformUtils/dp/promisify"),require("./../../../../platformUtils/dp/common-behavior"),require("./../../../../platformUtils/dp/index"),require("./../../../constant/pic"),require("./../../commonFn"),function(){var e={id:758,ids:[758]};e.modules={7962:function(){},2184:function(){},5828:function(e,t,r){var i=r(5565),o=r(2618),a=r(985),n=o.Z.raptor,u=o.Z.commonLXReport;Component({properties:{pageStatus:{type:Number,value:-1},sourceQuery:{type:Object,value:{}},recItems:{type:Array,value:[]},locationAoiName:{type:String,value:""},pagePicUrl:{type:String,value:""},pic:{type:Object,value:i.Z}},data:{currentGroup:0,currentItem:{},tags:[],imageHeight:"auto"},ready:function(){var e=this.properties,t=e.pageStatus,r=e.sourceQuery,i=void 0===r?{}:r,o=e.recItems[this.data.currentGroup]||{};this.setData({currentItem:o,tags:(o&&o.recAttr&&o.recAttr.benefits?o.recAttr.benefits:"").split(",").filter(Boolean)||[]}),24===t&&wx.setClipboardData({_mt:{sceneToken:"dj-ae8beec96816e2e3"},data:o.name}),console.log("lx 页面模块mv埋点",t,i,2),u({type:"mv",id:(0,a.D9)("mv",t),query:i||{},params:{dim_ui_id:2}})},methods:{handleGroupChange:function(e){var t=e.target.dataset.index,r=this.properties,i=r.sourceQuery,o=r.recItems;console.log("lx 第几个tab被点击",t,i,2),u({type:"mc",id:"b_waimai_oehegald_mc",query:i||{},params:{index:t,dim_ui_id:2}});var a=o[t]||{};this.setData({currentGroup:t,currentItem:a,tags:(a&&a.recAttr&&a.recAttr.benefits?a.recAttr.benefits:"").split(",").filter(Boolean)||[]})},qrFunc:function(e){var t=this.properties,r=t.sourceQuery,i=t.pageStatus,o=this.data.currentGroup;(0,a.W5)(r,i,o,2)},handleImageHeightChange:function(e){var t=e.detail||{height:1e3,width:750},r=t.height,i=t.width,o=Math.ceil(750*r/i);this.setData({imageHeight:o+"rpx"})},loadError:function(e){console.log("样式2_二维码加载异常",e),n.pushError({sec_category:"样式2_二维码加载异常",content:e},"error")},bgLoadError:function(e){console.log("样式2_背景图加载异常",e),n.pushError({sec_category:"样式2_背景图加载异常",content:e},"error")}}})},9761:function(e){e.exports={}}};var t=require("../../../../runtime.js");t.C(e);var r=function(e){return t(t.s=e)};t.X(0,[291,646,217,349,265,360,456,703,281],(function(){return r(5828),r(7962),r(9761),r(2184)}))}(); 
 			}); 	require("packages/wmCommunity/pages/group/components/main-content-style2/index.js");
 		__wxRoute = 'packages/wmCommunity/pages/group/components/main-content-style3/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/group/components/main-content-style3/index.js';	define("packages/wmCommunity/pages/group/components/main-content-style3/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var e=require("../../../../../../@babel/runtime/helpers/typeof");require("./../../../../runtime"),require("./../../../../platformUtils/dp/common"),require("./../../../../platformUtils/dp/request"),require("./../../../../platformUtils/dp/raptor"),require("./../../../../platformUtils/dp/lx"),require("./../../../../platformUtils/dp/promisify"),require("./../../../../platformUtils/dp/common-behavior"),require("./../../../../platformUtils/dp/index"),require("./../../../constant/pic"),require("./../../commonFn"),function(){var r={id:460,ids:[460]};r.modules={7935:function(){},113:function(){},7285:function(r,t,n){var o=n(5565),i=n(2618),a=n(985);function u(r){return(u="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(r){return e(r)}:function(r){return r&&"function"==typeof Symbol&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":e(r)})(r)}function c(e){return function(e){if(Array.isArray(e))return s(e)}(e)||function(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||function(e,r){if(e){if("string"==typeof e)return s(e,r);var t=Object.prototype.toString.call(e).slice(8,-1);return"Object"===t&&e.constructor&&(t=e.constructor.name),"Map"===t||"Set"===t?Array.from(e):"Arguments"===t||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?s(e,r):void 0}}(e)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function s(e,r){(null==r||r>e.length)&&(r=e.length);for(var t=0,n=new Array(r);t<r;t++)n[t]=e[t];return n}function l(e,r){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);r&&(n=n.filter((function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable}))),t.push.apply(t,n)}return t}function p(e){for(var r=1;r<arguments.length;r++){var t=null!=arguments[r]?arguments[r]:{};r%2?l(Object(t),!0).forEach((function(r){f(e,r,t[r])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):l(Object(t)).forEach((function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))}))}return e}function f(e,r,t){return(r=function(e){var r=function(e,r){if("object"!==u(e)||null===e)return e;var t=e[Symbol.toPrimitive];if(void 0!==t){var n=t.call(e,r);if("object"!==u(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"===u(r)?r:String(r)}(r))in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}var m=i.Z.raptor,y=i.Z.commonLXReport;Component({properties:{pageStatus:{type:Number,value:-1},sourceQuery:{type:Object,value:{}},recItems:{type:Array,value:[]},locationAoiName:{type:String,value:""},topBenefitUrl:{type:String,value:""},bottomBenefitUrl:{type:String,value:""},pic:{type:Object,value:o.Z},renderAttr:{type:Object,value:{}},onScreenDisplay:{type:Boolean,value:!1}},data:{currentGroup:0,currentItem:{},tags:[],resultItems:[],barrageData:[],receivedUserList1:[],receivedUserList2:[]},attached:function(){},ready:function(){var e=this.properties,r=e.pageStatus,t=e.sourceQuery,n=void 0===t?{}:t,o=e.recItems,i=e.renderAttr,u=this.data.currentGroup,s=(i||{}).receivedUserList,l=s&&JSON.parse(s),f=(l||[]).slice(0,10),m=(l||[]).slice(10,20),b=o[u]||{};this.setData({resultItems:(o||[]).map((function(e,r){return p(p({},e),{},{activeFlag:0===r,tags:(e&&e.recAttr&&e.recAttr.benefits?e.recAttr.benefits:"").split(",").filter(Boolean)||[]})})),currentItem:b,tags:(b&&b.recAttr&&b.recAttr.benefits?b.recAttr.benefits:"").split(",").filter(Boolean)||[],receivedUserList1:[].concat(c(f),c(f)),receivedUserList2:[].concat(c(m),c(m))}),24===r&&wx.setClipboardData({_mt:{sceneToken:"dj-ae8beec96816e2e3"},data:b.name}),console.log("lx 页面模块mv埋点",r,n,3),y({type:"mv",id:(0,a.D9)("mv",r),query:n||{},params:{dim_ui_id:3}})},methods:{handleGroupChange:function(e){var r,t,n=null==e||null===(r=e.currentTarget)||void 0===r||null===(t=r.dataset)||void 0===t?void 0:t.index,o=this.data.resultItems,i=this.properties.sourceQuery,a=void 0===i?{}:i;console.log("lx 第几个tab被点击",n,a,3),y({type:"mc",id:"b_waimai_oehegald_mc",query:a||{},params:{index:n,dim_ui_id:3}}),this.setData({resultItems:(o||[]).map((function(e,r){var t=e.activeFlag;return p(p({},e),{},{activeFlag:r==n?!t:t,tags:(e&&e.recAttr&&e.recAttr.benefits?e.recAttr.benefits:"").split(",").filter(Boolean)||[]})}))})},qrFunc:function(e){var r=this.properties,t=r.sourceQuery,n=r.pageStatus,o=this.data.currentGroup;(0,a.W5)(t,n,o,3),this.triggerEvent("touchEvent")},loadError:function(e){console.log("样式3_二维码加载异常",e),m.pushError({sec_category:"样式3_二维码加载异常",content:e},"error")},bgLoadError:function(e){console.log("样式3_背景图加载异常",e),m.pushError({sec_category:"样式3_背景图加载异常",content:e},"error")}}})},1228:function(e){e.exports={}}};var t=require("../../../../runtime.js");t.C(r);var n=function(e){return t(t.s=e)};t.X(0,[291,646,217,349,265,360,456,703,281],(function(){return n(7285),n(7935),n(1228),n(113)}))}(); 
 			}); 	require("packages/wmCommunity/pages/group/components/main-content-style3/index.js");
 		__wxRoute = 'packages/wmCommunity/pages/group/components/restrict-old-user-content/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/group/components/restrict-old-user-content/index.js';	define("packages/wmCommunity/pages/group/components/restrict-old-user-content/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../../@babel/runtime/helpers/typeof");require("./../../../../runtime"),require("./../../../../platformUtils/dp/common"),require("./../../../../platformUtils/dp/request"),require("./../../../../platformUtils/dp/raptor"),require("./../../../../platformUtils/dp/lx"),require("./../../../../platformUtils/dp/promisify"),require("./../../../../platformUtils/dp/common-behavior"),require("./../../../../platformUtils/dp/index"),require("./../../../constant/pic"),require("./../../commonFn"),function(){var r={id:428,ids:[428]};r.modules={9976:function(){},1128:function(){},913:function(r,t,o){var i=o(5565),n=o(2618),a=o(985);function u(r){return(u="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(r){return e(r)}:function(r){return r&&"function"==typeof Symbol&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":e(r)})(r)}function p(e,r){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);r&&(o=o.filter((function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable}))),t.push.apply(t,o)}return t}function c(e){for(var r=1;r<arguments.length;r++){var t=null!=arguments[r]?arguments[r]:{};r%2?p(Object(t),!0).forEach((function(r){s(e,r,t[r])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):p(Object(t)).forEach((function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))}))}return e}function s(e,r,t){return(r=function(e){var r=function(e,r){if("object"!==u(e)||null===e)return e;var t=e[Symbol.toPrimitive];if(void 0!==t){var o=t.call(e,r);if("object"!==u(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"===u(r)?r:String(r)}(r))in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}var l=n.Z.raptor,m=n.Z.commonLXReport;Component({properties:{pageStatus:{type:Number,value:-1},sourceQuery:{type:Object,value:{}},recItems:{type:Array,value:[]},locationAoiName:{type:String,value:""},topBenefitUrl:{type:String,value:""},bottomBenefitUrl:{type:String,value:""},pic:{type:Object,value:i.Z},renderAttr:{type:Object,value:{}}},data:{resultItems:[],isFolding:!0,gifLoaded:!1},ready:function(){var e=this.properties,r=e.pageStatus,t=e.sourceQuery,o=void 0===t?{}:t,n=e.recItems,u=e.renderAttr,p="",s="",l=(n||[]).map((function(e){var t,o,n=1===e.urlType;return n&&(p=e.url,s=e.name),c(c({},e),{},{title:n?20===r?"为您推荐":u.entryGroupText||"您已加入过外卖社群":"",added:!!n&&[25,23,24].includes(r),avatar:n?i.Z.aoi.groupAvatar:i.Z.union.personalAvatar,tips:n?"长按识别二维码进群领红包":"长按识别二维码进个人号领红包",tags:null===(t=e.recAttr)||void 0===t||null===(o=t.benefits)||void 0===o?void 0:o.split(",").filter(Boolean)})}));this.setData({resultItems:l}),!p&&s&&wx.setClipboardData({_mt:{sceneToken:"dj-ae8beec96816e2e3"},data:s}),console.log("lx 页面模块mv埋点",r,o),m({type:"mv",id:"b_waimai_dba0wkzk_mv",query:o||{},params:{page_type:(0,a.Od)(r)}})},methods:{qrFunc:function(e){var r=this.properties,t=r.sourceQuery,o=r.pageStatus,i=e.target.dataset,n=i.url,u=i.urltype,p=i.codeattr;console.log(n,u);var c=3===u?"b_waimai_naz9m07u_mc":"b_waimai_fq69bhun_mc";n&&(console.log("二维码点击",u,o,(0,a.Od)(o)),m({type:"mc",id:c,query:t||{},params:{page_type:(0,a.Od)(o),dim_ui_id:4,extension_parameter:p}}))},goToApplets:function(){var e=this.properties,r=e.sourceQuery,t=e.pageStatus;m({type:"mc",id:"b_waimai_1ucce6ui_mc",query:r||{},params:{page_type:(0,a.Od)(t)}}),wx.navigateToMiniProgram({appId:"wx0b42a347aafbe0d0",path:"pages/index/index",success:function(e){},fail:function(e){}})},handleFoldingChange:function(e){var r,t,o=null==e||null===(r=e.currentTarget)||void 0===r||null===(t=r.dataset)||void 0===t?void 0:t.isfolding,i=this.properties,n=i.sourceQuery,u=i.pageStatus,p=o?0:1;m({type:"mc",id:"b_waimai_z2xgqg5v_mc",query:n||{},params:{page_type:(0,a.Od)(u),click_position:p}}),this.setData({isFolding:o})},onGifLoad:function(){this.setData({gifLoaded:!0})},loadError:function(e){console.log("图片加载异常",e),l.pushError({sec_category:"图片加载异常",content:e},"error")},bgLoadError:function(e){console.log("背景图加载异常",e),l.pushError({sec_category:"背景图加载异常",content:e},"error")}}})},470:function(e){e.exports={}}};var t=require("../../../../runtime.js");t.C(r);var o=function(e){return t(t.s=e)};t.X(0,[291,646,217,349,265,360,456,703,281],(function(){return o(913),o(9976),o(470),o(1128)}))}(); 
 			}); 	require("packages/wmCommunity/pages/group/components/restrict-old-user-content/index.js");
 		__wxRoute = 'packages/wmCommunity/pages/union/components/exception-content/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/union/components/exception-content/index.js';	define("packages/wmCommunity/pages/union/components/exception-content/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../../@babel/runtime/helpers/Arrayincludes"),require("./../../../../runtime"),require("./../../../../platformUtils/dp/common"),require("./../../../../platformUtils/dp/request"),require("./../../../../platformUtils/dp/raptor"),require("./../../../../platformUtils/dp/lx"),require("./../../../../platformUtils/dp/promisify"),require("./../../../../platformUtils/dp/common-behavior"),require("./../../../../platformUtils/dp/index"),require("./../../../constant/pic"),require("./../../commonFn"),function(){var e={id:710,ids:[710]};e.modules={1384:function(){},6850:function(){},4094:function(e,r,i){var t=i(5565),a=i(2618),o=i(652),u=a.Z.commonLXReport;Component({properties:{locationAoiName:{type:String,value:""},pageStatus:{type:Number,value:-1},pic:{type:Object,value:t.Z},sourceQuery:{type:Object,value:{}}},data:{failImage:"",failMsg:""},ready:function(){var e=this.properties,r=e.sourceQuery,i=void 0===r?{}:r,a=e.pageStatus;console.log("lx 异常页面mv埋点",a,(0,o.O)(a),i),u({type:"mv",id:"b_waimai_hxjkcvj4_mv",query:i||{},params:{page_type:(0,o.O)(a)}});var n=t.Z.aoi.dingWeiFail,p="服务器繁忙~";3===a?(n=t.Z.group.taskUnStart,p="啊哦，活动未开启~"):[1,2].includes(a)?(n=t.Z.aoi.noGroup,p="暂时没有合适的福利君推荐~"):[4,6].includes(a)&&(p="无法获取您的信息，请授权并开启定位~"),this.setData({failImage:n,failMsg:p})},methods:{}})},6498:function(e){e.exports={}}};var r=require("../../../../runtime.js");r.C(e);var i=function(e){return r(r.s=e)};r.X(0,[291,646,217,349,265,360,456,703,382],(function(){return i(4094),i(1384),i(6498),i(6850)}))}(); 
 			}); 	require("packages/wmCommunity/pages/union/components/exception-content/index.js");
 		__wxRoute = 'packages/wmCommunity/pages/union/components/main-content/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/union/components/main-content/index.js';	define("packages/wmCommunity/pages/union/components/main-content/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../../../@babel/runtime/helpers/typeof");require("./../../../../runtime"),require("./../../../../platformUtils/dp/common"),require("./../../../../platformUtils/dp/request"),require("./../../../../platformUtils/dp/raptor"),require("./../../../../platformUtils/dp/lx"),require("./../../../../platformUtils/dp/promisify"),require("./../../../../platformUtils/dp/common-behavior"),require("./../../../../platformUtils/dp/index"),require("./../../../constant/pic"),require("./../../commonFn"),function(){var r={id:467,ids:[467]};r.modules={9760:function(){},597:function(){},3666:function(r,t,o){var i=o(5565),n=o(2618),a=o(652);function u(r){return(u="function"==typeof Symbol&&"symbol"==e(Symbol.iterator)?function(r){return e(r)}:function(r){return r&&"function"==typeof Symbol&&r.constructor===Symbol&&r!==Symbol.prototype?"symbol":e(r)})(r)}function l(e,r){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);r&&(o=o.filter((function(r){return Object.getOwnPropertyDescriptor(e,r).enumerable}))),t.push.apply(t,o)}return t}function p(e){for(var r=1;r<arguments.length;r++){var t=null!=arguments[r]?arguments[r]:{};r%2?l(Object(t),!0).forEach((function(r){c(e,r,t[r])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):l(Object(t)).forEach((function(r){Object.defineProperty(e,r,Object.getOwnPropertyDescriptor(t,r))}))}return e}function c(e,r,t){return(r=function(e){var r=function(e,r){if("object"!==u(e)||null===e)return e;var t=e[Symbol.toPrimitive];if(void 0!==t){var o=t.call(e,r);if("object"!==u(o))return o;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(e)}(e,"string");return"symbol"===u(r)?r:String(r)}(r))in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}var s=n.Z.commonLXReport,m=n.Z.raptor;Component({properties:{pageStatus:{type:Number,value:-1},sourceQuery:{type:Object,value:{}},recItems:{type:Array,value:[]},locationAoiName:{type:String,value:""},topBenefitUrl:{type:String,value:""},bottomBenefitUrl:{type:String,value:""},pic:{type:Object,value:i.Z},newStyle:{type:Boolean,value:!1},renderAttr:{type:Object,value:{}}},data:{resultItems:[],isFolding:!0,gifLoaded:!1},ready:function(){var e=this.properties,r=e.pageStatus,t=e.sourceQuery,o=void 0===t?{}:t,n=e.recItems,u=e.renderAttr,l="",c="",m=(n||[]).map((function(e){var t,o,n=3===e.urlType;return n&&(l=e.url,c=e.name),p(p({},e),{},{title:n?20===r?"为您推荐":"您已添加过福利君为好友":"",titleImg:25===r?null==u?void 0:u.notInGroupBackgroudPic:27===r?null==u?void 0:u.normalPushTitlePic:i.Z.common.pushGroupTitle,added:!!n&&[25,35].includes(r),avatar:n?i.Z.union.personalAvatar:i.Z.aoi.groupAvatar,tips:n?"长按识别二维码进个人号领红包":"长按识别二维码进群领红包",tags:null===(t=e.recAttr)||void 0===t||null===(o=t.benefits)||void 0===o?void 0:o.split(",").filter(Boolean)})}));this.setData({resultItems:m}),!l&&c&&wx.setClipboardData({_mt:{sceneToken:"dj-ae8beec96816e2e3"},data:c}),console.log("lx 页面模块mv埋点",r,o),s({type:"mv",id:"b_waimai_hxjkcvj4_mv",query:o||{},params:{page_type:(0,a.O)(r)}})},methods:{qrFunc:function(e){var r=this.properties,t=r.sourceQuery,o=r.pageStatus,i=e.target.dataset,n=i.url,u=i.urltype,l=i.codeattr;console.log(n,u);var p=3===u?"b_waimai_h8hmd9ua_mc":"b_waimai_nh6zc1up_mc";n&&(console.log("二维码点击",u,o,(0,a.O)(o)),s({type:"mc",id:p,query:t||{},params:{page_type:(0,a.O)(o),extension_parameter:l}}))},goToApplets:function(){var e=this.properties,r=e.sourceQuery,t=e.pageStatus;s({type:"mc",id:"b_waimai_crgypak1_mc",query:r||{},params:{page_type:(0,a.O)(t)}}),wx.navigateToMiniProgram({appId:"wx0b42a347aafbe0d0",path:"pages/index/index",success:function(e){},fail:function(e){}})},handleFoldingChange:function(e){var r,t,o=null==e||null===(r=e.currentTarget)||void 0===r||null===(t=r.dataset)||void 0===t?void 0:t.isfolding,i=this.properties,n=i.sourceQuery,u=i.pageStatus,l=o?0:1;s({type:"mc",id:"b_waimai_bzw6lexl_mc",query:n||{},params:{page_type:(0,a.O)(u),click_position:l}}),this.setData({isFolding:o})},onGifLoad:function(){this.setData({gifLoaded:!0})},loadError:function(e){console.log("图片加载异常",e),m.pushError({sec_category:"图片加载异常",content:e},"error")},bgLoadError:function(e){console.log("背景图加载异常",e),m.pushError({sec_category:"背景图加载异常",content:e},"error")}}})},8426:function(e){e.exports={}}};var t=require("../../../../runtime.js");t.C(r);var o=function(e){return t(t.s=e)};t.X(0,[291,646,217,349,265,360,456,703,382],(function(){return o(3666),o(9760),o(8426),o(597)}))}(); 
 			}); 	require("packages/wmCommunity/pages/union/components/main-content/index.js");
 		__wxRoute = 'packages/wmCommunity/pages/group/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/group/index.js';	define("packages/wmCommunity/pages/group/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/typeof");require("./../../runtime"),require("./../../platformUtils/dp/common"),require("./../../platformUtils/dp/request"),require("./../../platformUtils/dp/raptor"),require("./../../platformUtils/dp/lx"),require("./../../platformUtils/dp/promisify"),require("./../../platformUtils/dp/common-behavior"),require("./../../platformUtils/dp/index"),require("./../../common/index"),function(){var e={id:15,ids:[15]};e.modules={3170:function(){},4522:function(){},7613:function(e,r,n){var o=n(2618),i=n(237);function a(e){return(a="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}function c(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,n)}return r}function u(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?c(Object(r),!0).forEach((function(e){l(t,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):c(Object(r)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}))}return t}function l(t,e,r){return(e=function(t){var e=function(t,e){if("object"!==a(t)||null===t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!==a(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"===a(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function s(){s=function(){return t};var t={},e=Object.prototype,r=e.hasOwnProperty,n=Object.defineProperty||function(t,e,r){t[e]=r.value},o="function"==typeof Symbol?Symbol:{},i=o.iterator||"@@iterator",c=o.asyncIterator||"@@asyncIterator",u=o.toStringTag||"@@toStringTag";function l(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{l({},"")}catch(t){l=function(t,e,r){return t[e]=r}}function f(t,e,r,o){var i=e&&e.prototype instanceof d?e:d,a=Object.create(i.prototype),c=new j(o||[]);return n(a,"_invoke",{value:P(t,r,c)}),a}function h(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}t.wrap=f;var p={};function d(){}function g(){}function m(){}var v={};l(v,i,(function(){return this}));var y=Object.getPrototypeOf,w=y&&y(y(U([])));w&&w!==e&&r.call(w,i)&&(v=w);var b=m.prototype=d.prototype=Object.create(v);function L(t){["next","throw","return"].forEach((function(e){l(t,e,(function(t){return this._invoke(e,t)}))}))}function x(t,e){function o(n,i,c,u){var l=h(t[n],t,i);if("throw"!==l.type){var s=l.arg,f=s.value;return f&&"object"==a(f)&&r.call(f,"__await")?e.resolve(f.__await).then((function(t){o("next",t,c,u)}),(function(t){o("throw",t,c,u)})):e.resolve(f).then((function(t){s.value=t,c(s)}),(function(t){return o("throw",t,c,u)}))}u(l.arg)}var i;n(this,"_invoke",{value:function(t,r){function n(){return new e((function(e,n){o(t,r,e,n)}))}return i=i?i.then(n,n):n()}})}function P(t,e,r){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(r.method=o,r.arg=i;;){var a=r.delegate;if(a){var c=O(a,r);if(c){if(c===p)continue;return c}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if("suspendedStart"===n)throw n="completed",r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);n="executing";var u=h(t,e,r);if("normal"===u.type){if(n=r.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:r.done}}"throw"===u.type&&(n="completed",r.method="throw",r.arg=u.arg)}}}function O(t,e){var r=e.method,n=t.iterator[r];if(void 0===n)return e.delegate=null,"throw"===r&&t.iterator.return&&(e.method="return",e.arg=void 0,O(t,e),"throw"===e.method)||"return"!==r&&(e.method="throw",e.arg=new TypeError("The iterator does not provide a '"+r+"' method")),p;var o=h(n,t.iterator,e.arg);if("throw"===o.type)return e.method="throw",e.arg=o.arg,e.delegate=null,p;var i=o.arg;return i?i.done?(e[t.resultName]=i.value,e.next=t.nextLoc,"return"!==e.method&&(e.method="next",e.arg=void 0),e.delegate=null,p):i:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,p)}function S(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function A(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function j(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(S,this),this.reset(!0)}function U(t){if(t){var e=t[i];if(e)return e.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var n=-1,o=function e(){for(;++n<t.length;)if(r.call(t,n))return e.value=t[n],e.done=!1,e;return e.value=void 0,e.done=!0,e};return o.next=o}}return{next:E}}function E(){return{value:void 0,done:!0}}return g.prototype=m,n(b,"constructor",{value:m,configurable:!0}),n(m,"constructor",{value:g,configurable:!0}),g.displayName=l(m,u,"GeneratorFunction"),t.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===g||"GeneratorFunction"===(e.displayName||e.name))},t.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,m):(t.__proto__=m,l(t,u,"GeneratorFunction")),t.prototype=Object.create(b),t},t.awrap=function(t){return{__await:t}},L(x.prototype),l(x.prototype,c,(function(){return this})),t.AsyncIterator=x,t.async=function(e,r,n,o,i){void 0===i&&(i=Promise);var a=new x(f(e,r,n,o),i);return t.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},L(b),l(b,u,"Generator"),l(b,i,(function(){return this})),l(b,"toString",(function(){return"[object Generator]"})),t.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},t.values=U,j.prototype={constructor:j,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(A),!t)for(var e in this)"t"===e.charAt(0)&&r.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var e=this;function n(r,n){return a.type="throw",a.arg=t,e.next=r,n&&(e.method="next",e.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return n("end");if(i.tryLoc<=this.prev){var c=r.call(i,"catchLoc"),u=r.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return n(i.catchLoc,!0);if(this.prev<i.finallyLoc)return n(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return n(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return n(i.finallyLoc)}}}},abrupt:function(t,e){for(var n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n];if(o.tryLoc<=this.prev&&r.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),p},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),A(r),p}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;A(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,e,r){return this.delegate={iterator:U(t),resultName:e,nextLoc:r},"next"===this.method&&(this.arg=void 0),p}},t}function f(t,e,r,n,o,i,a){try{var c=t[i](a),u=c.value}catch(t){return void r(t)}c.done?e(u):Promise.resolve(u).then(n,o)}function h(t){return function(){var e=this,r=arguments;return new Promise((function(n,o){var i=t.apply(e,r);function a(t){f(i,n,o,a,c,"next",t)}function c(t){f(i,n,o,a,c,"throw",t)}a(void 0)}))}}getApp();var p=1e6,d=o.Z.getWxPrint,g=o.Z.showErrorMsg,m=o.Z.justLogin,v=o.Z.commonLXReport,y=o.Z.getLocation,w=o.Z.raptor,b=o.Z.request,L=o.Z.CommonBehavior,x=o.Z.getAppVersion,P=o.Z.homeRoute,O=i.Z.formatLatLng,S=i.Z.getCurrentPagePath;Page({behaviors:[L],data:{lng:0,lat:0,match:0,resBizCode:0,templateId:"style_1",pageStatus:-1,recItems:[],locationAoiName:"",pagePicUrl:"",bottomBenefitUrl:"",topBenefitUrl:"",title:"",titleColor:"",renderAttr:{},sourceQuery:{},homeRoute:P||"pages/index/index",touchQrCode:!1},fingerApplets:null,userData:null,canShare:!0,onShow:function(){var t=this,e=this.data.sourceQuery;console.log("group onShow:",e),v({type:"cid",id:"c_waimai_lhebrgi3",query:e,params:{media_path:S()}});try{wx.requirePrivacyAuthorize?wx.requirePrivacyAuthorize({success:function(){t.forceLogin()},fail:function(){t.noAuthor()},complete:function(){}}):this.forceLogin()}catch(t){throw t}},onHide:function(){},onUnload:function(){},onLoad:function(t){console.log("group onLoad:",t),this.setData({sourceQuery:t||{}});var e=JSON.stringify(t||{});this.standardizationParams(t)&&w.pushError({sec_category:"公参错误",content:e},"error")},onShareAppMessage:function(){},onShareTimeline:function(){},standardizationParams:function(t){var e=t||{},r=e.channelBizKey,n=e.channel,o=e.taskId;return!t||!(r&&n&&o&&0!=o)},forceLogin:function(){var t=this;return h(s().mark((function e(){var r,n;return s().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,m();case 2:return r=e.sent,e.next=5,d();case 5:(n=e.sent)&&(t.fingerApplets=n),r&&(t.userData=r,t.refreshPage(r||{}));case 8:case"end":return e.stop()}}),e)})))()},noAuthor:function(){var t=this;return h(s().mark((function e(){var r,n;return s().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,m();case 2:return r=e.sent,e.next=5,d();case 5:(n=e.sent)&&(t.fingerApplets=n),r&&(t.userData=r,t.setData({lng:0,lat:0,pageStatus:1},(function(){t.getAoiNameByLocation(r),t.getGroupList(r)})));case 8:case"end":return e.stop()}}),e)})))()},refreshPage:function(t){var e=this,r=this.data,n=r.lng,o=r.lat;wx.showLoading({title:"获取地理位置信息中"}),y({sceneToken:"dj-cfa3a14016b35cc5",type:"gcj02"}).then((function(r){wx.hideLoading();var i=r.orig_latitude,a=r.orig_longitude,c=O({orig_latitude:i,orig_longitude:a}),u=c.longitude,l=c.latitude;e.setData({lng:n?Number(n):u*p,lat:o?Number(o):l*p},(function(){e.getAoiNameByLocation(t),e.getGroupList(t)}))})).catch((function(r){wx.hideLoading(),e.setData({lng:0,lat:0,pageStatus:1},(function(){e.getAoiNameByLocation(t),e.getGroupList(t)}))}))},getGroupList:function(t){var e=this,r=this.data,n=r.lng,o=r.lat,i=r.sourceQuery,a=i||{},c=a.business,l=a.channelBizKey,s=a.channel,f=a.taskId,h=a.bizId,p=a.clue_token;wx.showLoading({title:"查找社群中"});var d=u(u({},t),{},{biz:c,clueToken:p,bizId:h,channel:s,channelBizKey:l,lat:o,lng:n,taskId:f,clientTime:Date.now(),appVersion:x(),fingerApplets:this.fingerApplets});b({url:"/portal/community/recommend",method:"POST",data:d,headers:{"X-Mt-C-Token":t&&t.token}},i).then((function(t){wx.hideLoading();var r=t.code,n=t.data,o=t.message;if(0===r&&n){var i,a,c,u=!(null===(i=n.renderAttr)||void 0===i||!i.limitOldUserTopUrl),l=(n.recItems||[]).find((function(t){return 3===t.urlType}))||{},s=n.renderAttr||{},f=s.onScreenDisplay,h=s.title,p=s.titleColor,d=s.retainPopSwitch,m=e.getPageStatus(n.match,n.code,n.recItems,u),v=[21,22].includes(m)&&"true"===f,y=[21,22].includes(m)&&"true"===d;e.setData({recItems:n.recItems,match:n.match,resBizCode:n.code,pageStatus:m,templateId:(null===(a=n.renderAttr)||void 0===a?void 0:a.templateId)||"style_1",pagePicUrl:null===(c=n.renderAttr)||void 0===c?void 0:c.pagePicUrl,bottomBenefitUrl:e.getBottomUrl(n.renderAttr,{code:n.code,hasPersonal:!!l.url}),topBenefitUrl:e.getTopUrl(n.renderAttr,{code:n.code,hasPersonal:!!l.url}),title:v?"":h||"加入美团外卖社群",titleColor:v?"transparent":p,onScreenDisplay:v,retainPopSwitch:y,renderAttr:n.renderAttr||{},newStyle:u})}else 401===r?g({title:"",content:"登录信息失效，请清除缓存之后重新扫码，授权用户信息进入~",showCancel:!1}):[402,403,404,405].includes(r)?(e.setState({recItems:[],pageStatus:3}),g({title:"",content:o||"账号异常~",showCancel:!1})):e.setData({recItems:[],pageStatus:3})})).catch((function(t){console.log(t),w.pushError({sec_category:"数据返回设置异常",content:t.message},"error"),wx.hideLoading(),e.setData({recItems:[],pageStatus:3})}))},getTopUrl:function(t,e){var r=t||{},n=r.topBenefitUrl,o=r.limitOldUserTopUrl,i=r.limitOldUserPersonTopUrl,a=e.code,c=e.hasPersonal,u=n;return 5===a&&c?u=i||n:5===a&&(u=o||n),u},getBottomUrl:function(t,e){var r=t||{},n=r.bottomBenefitUrl,o=r.limitOldUserBottomUrl,i=r.limitOldUserPersonBottomUrl,a=n,c=e.code,u=e.hasPersonal;return 5===c&&u?a=i||n:5===c&&(a=o||n),a},getPageStatus:function(t,e,r,n){var o=this.data,i=o.lng,a=o.lat,c=r&&Array.isArray(r)&&r[0]||{},u=(r||[]).find((function(t){return 3===t.urlType}));return 0===i||0===a?1:1===t?5===e?n&&u&&u.url?25:c.url?23:24:r&&r.length>1?22:r&&1===r.length?21:2:13===e?4:2},getAoiNameByLocation:function(t){var e=this,r=this.data,n=r.lng,o=r.lat,i=r.sourceQuery;b({url:"/portal/tools/location",method:"GET",data:{lat:o,lng:n},headers:{"X-Mt-C-Token":t&&t.token}},i).then((function(t){var r=t.code,n=t.data;0===r&&n&&n.aoiName&&e.setData({locationAoiName:n.aoiName})}))},handleTouchQrCode:function(){this.setData({touchQrCode:!0})}})},2519:function(t){t.exports={}}};var r=require("../../runtime.js");r.C(e);var n=function(t){return r(r.s=t)};r.X(0,[291,646,217,349,265,360,456,209],(function(){return n(7613),n(3170),n(2519),n(4522)}))}(); 
 			}); 	require("packages/wmCommunity/pages/group/index.js");
 		__wxRoute = 'packages/wmCommunity/pages/union/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/union/index.js';	define("packages/wmCommunity/pages/union/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/typeof");require("./../../runtime"),require("./../../platformUtils/dp/common"),require("./../../platformUtils/dp/request"),require("./../../platformUtils/dp/raptor"),require("./../../platformUtils/dp/lx"),require("./../../platformUtils/dp/promisify"),require("./../../platformUtils/dp/common-behavior"),require("./../../platformUtils/dp/index"),require("./../../common/index"),function(){var e={id:247,ids:[247]};e.modules={183:function(){},8701:function(){},9332:function(e,r,n){var o=n(2618),i=n(237);function a(e){return(a="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}function u(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,n)}return r}function c(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?u(Object(r),!0).forEach((function(e){l(t,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):u(Object(r)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}))}return t}function l(t,e,r){return(e=function(t){var e=function(t,e){if("object"!==a(t)||null===t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!==a(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"===a(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function s(){s=function(){return t};var t={},e=Object.prototype,r=e.hasOwnProperty,n=Object.defineProperty||function(t,e,r){t[e]=r.value},o="function"==typeof Symbol?Symbol:{},i=o.iterator||"@@iterator",u=o.asyncIterator||"@@asyncIterator",c=o.toStringTag||"@@toStringTag";function l(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{l({},"")}catch(t){l=function(t,e,r){return t[e]=r}}function f(t,e,r,o){var i=e&&e.prototype instanceof d?e:d,a=Object.create(i.prototype),u=new U(o||[]);return n(a,"_invoke",{value:O(t,r,u)}),a}function h(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}t.wrap=f;var p={};function d(){}function g(){}function m(){}var v={};l(v,i,(function(){return this}));var y=Object.getPrototypeOf,w=y&&y(y(E([])));w&&w!==e&&r.call(w,i)&&(v=w);var b=m.prototype=d.prototype=Object.create(v);function L(t){["next","throw","return"].forEach((function(e){l(t,e,(function(t){return this._invoke(e,t)}))}))}function x(t,e){function o(n,i,u,c){var l=h(t[n],t,i);if("throw"!==l.type){var s=l.arg,f=s.value;return f&&"object"==a(f)&&r.call(f,"__await")?e.resolve(f.__await).then((function(t){o("next",t,u,c)}),(function(t){o("throw",t,u,c)})):e.resolve(f).then((function(t){s.value=t,u(s)}),(function(t){return o("throw",t,u,c)}))}c(l.arg)}var i;n(this,"_invoke",{value:function(t,r){function n(){return new e((function(e,n){o(t,r,e,n)}))}return i=i?i.then(n,n):n()}})}function O(t,e,r){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(r.method=o,r.arg=i;;){var a=r.delegate;if(a){var u=P(a,r);if(u){if(u===p)continue;return u}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if("suspendedStart"===n)throw n="completed",r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);n="executing";var c=h(t,e,r);if("normal"===c.type){if(n=r.done?"completed":"suspendedYield",c.arg===p)continue;return{value:c.arg,done:r.done}}"throw"===c.type&&(n="completed",r.method="throw",r.arg=c.arg)}}}function P(t,e){var r=e.method,n=t.iterator[r];if(void 0===n)return e.delegate=null,"throw"===r&&t.iterator.return&&(e.method="return",e.arg=void 0,P(t,e),"throw"===e.method)||"return"!==r&&(e.method="throw",e.arg=new TypeError("The iterator does not provide a '"+r+"' method")),p;var o=h(n,t.iterator,e.arg);if("throw"===o.type)return e.method="throw",e.arg=o.arg,e.delegate=null,p;var i=o.arg;return i?i.done?(e[t.resultName]=i.value,e.next=t.nextLoc,"return"!==e.method&&(e.method="next",e.arg=void 0),e.delegate=null,p):i:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,p)}function S(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function j(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function U(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(S,this),this.reset(!0)}function E(t){if(t){var e=t[i];if(e)return e.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var n=-1,o=function e(){for(;++n<t.length;)if(r.call(t,n))return e.value=t[n],e.done=!1,e;return e.value=void 0,e.done=!0,e};return o.next=o}}return{next:A}}function A(){return{value:void 0,done:!0}}return g.prototype=m,n(b,"constructor",{value:m,configurable:!0}),n(m,"constructor",{value:g,configurable:!0}),g.displayName=l(m,c,"GeneratorFunction"),t.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===g||"GeneratorFunction"===(e.displayName||e.name))},t.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,m):(t.__proto__=m,l(t,c,"GeneratorFunction")),t.prototype=Object.create(b),t},t.awrap=function(t){return{__await:t}},L(x.prototype),l(x.prototype,u,(function(){return this})),t.AsyncIterator=x,t.async=function(e,r,n,o,i){void 0===i&&(i=Promise);var a=new x(f(e,r,n,o),i);return t.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},L(b),l(b,c,"Generator"),l(b,i,(function(){return this})),l(b,"toString",(function(){return"[object Generator]"})),t.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},t.values=E,U.prototype={constructor:U,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(j),!t)for(var e in this)"t"===e.charAt(0)&&r.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var e=this;function n(r,n){return a.type="throw",a.arg=t,e.next=r,n&&(e.method="next",e.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return n("end");if(i.tryLoc<=this.prev){var u=r.call(i,"catchLoc"),c=r.call(i,"finallyLoc");if(u&&c){if(this.prev<i.catchLoc)return n(i.catchLoc,!0);if(this.prev<i.finallyLoc)return n(i.finallyLoc)}else if(u){if(this.prev<i.catchLoc)return n(i.catchLoc,!0)}else{if(!c)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return n(i.finallyLoc)}}}},abrupt:function(t,e){for(var n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n];if(o.tryLoc<=this.prev&&r.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),p},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),j(r),p}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;j(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,e,r){return this.delegate={iterator:E(t),resultName:e,nextLoc:r},"next"===this.method&&(this.arg=void 0),p}},t}function f(t,e,r,n,o,i,a){try{var u=t[i](a),c=u.value}catch(t){return void r(t)}u.done?e(c):Promise.resolve(c).then(n,o)}function h(t){return function(){var e=this,r=arguments;return new Promise((function(n,o){var i=t.apply(e,r);function a(t){f(i,n,o,a,u,"next",t)}function u(t){f(i,n,o,a,u,"throw",t)}a(void 0)}))}}getApp();var p=1e6,d=o.Z.getWxPrint,g=o.Z.showErrorMsg,m=o.Z.justLogin,v=o.Z.commonLXReport,y=o.Z.getLocation,w=o.Z.raptor,b=o.Z.request,L=o.Z.CommonBehavior,x=o.Z.getAppVersion,O=o.Z.homeRoute,P=i.Z.formatLatLng,S=i.Z.getCurrentPagePath;Page({behaviors:[L],data:{lng:0,lat:0,resBizCode:0,pageStatus:-1,recItems:[],locationAoiName:"",groupBottomBenefitUrl:"",bottomBenefitUrl:"",topBenefitUrl:"",title:"",titleColor:"",sourceQuery:{},homeRoute:O||"pages/index/index"},fingerApplets:null,userData:null,canShare:!0,onShow:function(){var t=this,e=this.data.sourceQuery;console.log("union onShow:",e),console.log("整体页面埋点~"),v({type:"cid",id:"c_waimai_5162zo6b",query:e,params:{media_path:S()}}),w.pv();try{wx.requirePrivacyAuthorize?wx.requirePrivacyAuthorize({success:function(){t.forceLogin()},fail:function(){t.noAuthor()},complete:function(){}}):this.forceLogin()}catch(t){throw t}},onLoad:function(t){console.log("union onLoad:",t),this.setData({sourceQuery:t||{}})},onShareAppMessage:function(){},onShareTimeline:function(){},forceLogin:function(){var t=this;return h(s().mark((function e(){var r,n;return s().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,m();case 2:return r=e.sent,e.next=5,d();case 5:(n=e.sent)&&(t.fingerApplets=n),r&&(t.userData=r,t.refreshPage(r||{}));case 8:case"end":return e.stop()}}),e)})))()},noAuthor:function(){var t=this;return h(s().mark((function e(){var r;return s().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,m();case 2:(r=e.sent)&&(t.userData=r,t.setData({lng:0,lat:0,pageStatus:6}));case 4:case"end":return e.stop()}}),e)})))()},refreshPage:function(t){var e=this,r=this.data,n=r.lng,o=r.lat;wx.showLoading({title:"获取地理位置信息中"}),y({sceneToken:"dj-cfa3a14016b35cc5",type:"gcj02"}).then((function(r){wx.hideLoading();var i=r.orig_latitude,a=r.orig_longitude,u=P({orig_latitude:i,orig_longitude:a}),c=u.longitude,l=u.latitude;e.setData({lng:n?Number(n):c*p,lat:o?Number(o):l*p},(function(){e.getAoiNameByLocation(t),e.getPushContent(t)}))})).catch((function(r){wx.hideLoading(),e.setData({lng:0,lat:0,pageStatus:6},(function(){e.getAoiNameByLocation(t),e.getPushContent(t)}))}))},getPushContent:function(t){var e=this,r=this.data,n=r.lng,o=r.lat,i=r.sourceQuery,a=i||{},u=a.channelBizKey,l=a.channel,s=a.taskId,f=a.clue_token;wx.showLoading({title:"查找中"});var h=c(c({},t),{},{channel:l,channelBizKey:u,lat:o,lng:n,taskId:s,clueToken:f,clientTime:Date.now(),appVersion:x(),fingerApplets:this.fingerApplets});b({url:"/portal/union/recommend",method:"POST",data:h,headers:{"X-Mt-C-Token":t&&t.token}},i).then((function(t){wx.hideLoading();var r=t.code,n=t.data,o=t.message;if(0===r&&n){var i,a=(n.recItemList||[]).find((function(t){return 1===t.urlType}))||{},u=!(null===(i=n.renderAttr)||void 0===i||!i.limitOldUserTopUrl);e.setData({pageStatus:e.getPageStatus(n.code,!!a.url)||1,resData:n,recItems:n.recItemList||[],bottomBenefitUrl:e.getBottomUrl(n.renderAttr,{code:n.code,hasGroup:!!a.url}),topBenefitUrl:e.getTopUrl(n.renderAttr,{code:n.code,hasGroup:!!a.url}),renderAttr:n.renderAttr||{},newStyle:u})}else 401===r?g({title:"",content:"登录信息失效，请清除缓存之后重新扫码，授权用户信息进入~",showCancel:!1}):[402,403,404,405].includes(r)?(e.setState({recItems:[],pageStatus:1}),g({title:"",content:o||"账号异常~",showCancel:!1})):e.setData({recItems:[],pageStatus:1})})).catch((function(t){console.log(t,"error"),w.pushError({sec_category:"数据返回设置异常",content:t.message},"error"),wx.hideLoading(),e.setData({recItems:[],pageStatus:1})}))},getTopUrl:function(t,e){var r=t||{},n=r.topBenefitUrl,o=r.limitOldUserTopUrl,i=r.limitOldUserGroupTopUrl,a=e.code,u=e.hasGroup,c=n;return 5===a&&u?c=i||n:5===a&&(c=o||n),c},getBottomUrl:function(t,e){var r=t||{},n=r.personalBottomBenefitUrl,o=r.groupBottomBenefitUrl,i=r.limitOldUserBottomUrl,a=r.limitOldUserGroupBottomUrl,u=e.code,c=e.hasGroup,l=n;return 7===u?l=o:5===u&&c?l=a||n:5===u&&(l=i||n),l},getPageStatus:function(t,e){return 0===t?20:5===t?e?25:35:7===t?27:t},getAoiNameByLocation:function(t){var e=this,r=this.data,n=r.lng,o=r.lat,i=r.sourceQuery;b({url:"/portal/tools/location",method:"GET",data:{lat:o,lng:n},headers:{"X-Mt-C-Token":t&&t.token}},i).then((function(t){var r=t.code,n=t.data;0===r&&n&&n.aoiName&&e.setData({locationAoiName:n.aoiName})}))}})},3101:function(t){t.exports={}}};var r=require("../../runtime.js");r.C(e);var n=function(t){return r(r.s=t)};r.X(0,[291,646,217,349,265,360,456,209],(function(){return n(9332),n(183),n(3101),n(8701)}))}(); 
 			}); 	require("packages/wmCommunity/pages/union/index.js");
 		__wxRoute = 'packages/wmCommunity/pages/personal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/wmCommunity/pages/personal/index.js';	define("packages/wmCommunity/pages/personal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/typeof");require("./../../runtime"),require("./../../platformUtils/dp/common"),require("./../../platformUtils/dp/request"),require("./../../platformUtils/dp/raptor"),require("./../../platformUtils/dp/lx"),require("./../../platformUtils/dp/promisify"),require("./../../platformUtils/dp/common-behavior"),require("./../../platformUtils/dp/index"),require("./../constant/pic"),require("./../../common/index"),function(){var e={id:911,ids:[911]};e.modules={3384:function(){},6935:function(){},5735:function(e,r,n){var o=n(2618),i=n(237),a=n(5565);function c(e){return(c="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}function u(t,e){var r=Object.keys(t);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(t);e&&(n=n.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,n)}return r}function s(t){for(var e=1;e<arguments.length;e++){var r=null!=arguments[e]?arguments[e]:{};e%2?u(Object(r),!0).forEach((function(e){l(t,e,r[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(r)):u(Object(r)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(r,e))}))}return t}function l(t,e,r){return(e=function(t){var e=function(t,e){if("object"!==c(t)||null===t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var n=r.call(t,e);if("object"!==c(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}return String(t)}(t,"string");return"symbol"===c(e)?e:String(e)}(e))in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}function f(){f=function(){return t};var t={},e=Object.prototype,r=e.hasOwnProperty,n=Object.defineProperty||function(t,e,r){t[e]=r.value},o="function"==typeof Symbol?Symbol:{},i=o.iterator||"@@iterator",a=o.asyncIterator||"@@asyncIterator",u=o.toStringTag||"@@toStringTag";function s(t,e,r){return Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}),t[e]}try{s({},"")}catch(t){s=function(t,e,r){return t[e]=r}}function l(t,e,r,o){var i=e&&e.prototype instanceof d?e:d,a=Object.create(i.prototype),c=new E(o||[]);return n(a,"_invoke",{value:_(t,r,c)}),a}function h(t,e,r){try{return{type:"normal",arg:t.call(e,r)}}catch(t){return{type:"throw",arg:t}}}t.wrap=l;var p={};function d(){}function v(){}function y(){}var m={};s(m,i,(function(){return this}));var g=Object.getPrototypeOf,w=g&&g(g(q([])));w&&w!==e&&r.call(w,i)&&(m=w);var b=y.prototype=d.prototype=Object.create(m);function x(t){["next","throw","return"].forEach((function(e){s(t,e,(function(t){return this._invoke(e,t)}))}))}function L(t,e){function o(n,i,a,u){var s=h(t[n],t,i);if("throw"!==s.type){var l=s.arg,f=l.value;return f&&"object"==c(f)&&r.call(f,"__await")?e.resolve(f.__await).then((function(t){o("next",t,a,u)}),(function(t){o("throw",t,a,u)})):e.resolve(f).then((function(t){l.value=t,a(l)}),(function(t){return o("throw",t,a,u)}))}u(s.arg)}var i;n(this,"_invoke",{value:function(t,r){function n(){return new e((function(e,n){o(t,r,e,n)}))}return i=i?i.then(n,n):n()}})}function _(t,e,r){var n="suspendedStart";return function(o,i){if("executing"===n)throw new Error("Generator is already running");if("completed"===n){if("throw"===o)throw i;return{value:void 0,done:!0}}for(r.method=o,r.arg=i;;){var a=r.delegate;if(a){var c=O(a,r);if(c){if(c===p)continue;return c}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if("suspendedStart"===n)throw n="completed",r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);n="executing";var u=h(t,e,r);if("normal"===u.type){if(n=r.done?"completed":"suspendedYield",u.arg===p)continue;return{value:u.arg,done:r.done}}"throw"===u.type&&(n="completed",r.method="throw",r.arg=u.arg)}}}function O(t,e){var r=e.method,n=t.iterator[r];if(void 0===n)return e.delegate=null,"throw"===r&&t.iterator.return&&(e.method="return",e.arg=void 0,O(t,e),"throw"===e.method)||"return"!==r&&(e.method="throw",e.arg=new TypeError("The iterator does not provide a '"+r+"' method")),p;var o=h(n,t.iterator,e.arg);if("throw"===o.type)return e.method="throw",e.arg=o.arg,e.delegate=null,p;var i=o.arg;return i?i.done?(e[t.resultName]=i.value,e.next=t.nextLoc,"return"!==e.method&&(e.method="next",e.arg=void 0),e.delegate=null,p):i:(e.method="throw",e.arg=new TypeError("iterator result is not an object"),e.delegate=null,p)}function j(t){var e={tryLoc:t[0]};1 in t&&(e.catchLoc=t[1]),2 in t&&(e.finallyLoc=t[2],e.afterLoc=t[3]),this.tryEntries.push(e)}function P(t){var e=t.completion||{};e.type="normal",delete e.arg,t.completion=e}function E(t){this.tryEntries=[{tryLoc:"root"}],t.forEach(j,this),this.reset(!0)}function q(t){if(t){var e=t[i];if(e)return e.call(t);if("function"==typeof t.next)return t;if(!isNaN(t.length)){var n=-1,o=function e(){for(;++n<t.length;)if(r.call(t,n))return e.value=t[n],e.done=!1,e;return e.value=void 0,e.done=!0,e};return o.next=o}}return{next:S}}function S(){return{value:void 0,done:!0}}return v.prototype=y,n(b,"constructor",{value:y,configurable:!0}),n(y,"constructor",{value:v,configurable:!0}),v.displayName=s(y,u,"GeneratorFunction"),t.isGeneratorFunction=function(t){var e="function"==typeof t&&t.constructor;return!!e&&(e===v||"GeneratorFunction"===(e.displayName||e.name))},t.mark=function(t){return Object.setPrototypeOf?Object.setPrototypeOf(t,y):(t.__proto__=y,s(t,u,"GeneratorFunction")),t.prototype=Object.create(b),t},t.awrap=function(t){return{__await:t}},x(L.prototype),s(L.prototype,a,(function(){return this})),t.AsyncIterator=L,t.async=function(e,r,n,o,i){void 0===i&&(i=Promise);var a=new L(l(e,r,n,o),i);return t.isGeneratorFunction(r)?a:a.next().then((function(t){return t.done?t.value:a.next()}))},x(b),s(b,u,"Generator"),s(b,i,(function(){return this})),s(b,"toString",(function(){return"[object Generator]"})),t.keys=function(t){var e=Object(t),r=[];for(var n in e)r.push(n);return r.reverse(),function t(){for(;r.length;){var n=r.pop();if(n in e)return t.value=n,t.done=!1,t}return t.done=!0,t}},t.values=q,E.prototype={constructor:E,reset:function(t){if(this.prev=0,this.next=0,this.sent=this._sent=void 0,this.done=!1,this.delegate=null,this.method="next",this.arg=void 0,this.tryEntries.forEach(P),!t)for(var e in this)"t"===e.charAt(0)&&r.call(this,e)&&!isNaN(+e.slice(1))&&(this[e]=void 0)},stop:function(){this.done=!0;var t=this.tryEntries[0].completion;if("throw"===t.type)throw t.arg;return this.rval},dispatchException:function(t){if(this.done)throw t;var e=this;function n(r,n){return a.type="throw",a.arg=t,e.next=r,n&&(e.method="next",e.arg=void 0),!!n}for(var o=this.tryEntries.length-1;o>=0;--o){var i=this.tryEntries[o],a=i.completion;if("root"===i.tryLoc)return n("end");if(i.tryLoc<=this.prev){var c=r.call(i,"catchLoc"),u=r.call(i,"finallyLoc");if(c&&u){if(this.prev<i.catchLoc)return n(i.catchLoc,!0);if(this.prev<i.finallyLoc)return n(i.finallyLoc)}else if(c){if(this.prev<i.catchLoc)return n(i.catchLoc,!0)}else{if(!u)throw new Error("try statement without catch or finally");if(this.prev<i.finallyLoc)return n(i.finallyLoc)}}}},abrupt:function(t,e){for(var n=this.tryEntries.length-1;n>=0;--n){var o=this.tryEntries[n];if(o.tryLoc<=this.prev&&r.call(o,"finallyLoc")&&this.prev<o.finallyLoc){var i=o;break}}i&&("break"===t||"continue"===t)&&i.tryLoc<=e&&e<=i.finallyLoc&&(i=null);var a=i?i.completion:{};return a.type=t,a.arg=e,i?(this.method="next",this.next=i.finallyLoc,p):this.complete(a)},complete:function(t,e){if("throw"===t.type)throw t.arg;return"break"===t.type||"continue"===t.type?this.next=t.arg:"return"===t.type?(this.rval=this.arg=t.arg,this.method="return",this.next="end"):"normal"===t.type&&e&&(this.next=e),p},finish:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.finallyLoc===t)return this.complete(r.completion,r.afterLoc),P(r),p}},catch:function(t){for(var e=this.tryEntries.length-1;e>=0;--e){var r=this.tryEntries[e];if(r.tryLoc===t){var n=r.completion;if("throw"===n.type){var o=n.arg;P(r)}return o}}throw new Error("illegal catch attempt")},delegateYield:function(t,e,r){return this.delegate={iterator:q(t),resultName:e,nextLoc:r},"next"===this.method&&(this.arg=void 0),p}},t}function h(t,e,r,n,o,i,a){try{var c=t[i](a),u=c.value}catch(t){return void r(t)}c.done?e(u):Promise.resolve(u).then(n,o)}function p(t){return function(){var e=this,r=arguments;return new Promise((function(n,o){var i=t.apply(e,r);function a(t){h(i,n,o,a,c,"next",t)}function c(t){h(i,n,o,a,c,"throw",t)}a(void 0)}))}}getApp();var d=1e6,v=o.Z.getWxPrint,y=o.Z.showErrorMsg,m=o.Z.justLogin,g=o.Z.commonLXReport,w=o.Z.getLocation,b=o.Z.raptor,x=o.Z.request,L=o.Z.CommonBehavior,_=o.Z.getAppVersion,O=o.Z.homeRoute,j=i.Z.getCurrentPagePath;Page({behaviors:[L],data:{lng:0,lat:0,match:0,accountName:"",qrCodeUrl:"",backgroundPicUrl:a.Z.personal.defaultBg,imageHeight:"auto",homeRoute:O||"pages/index/index"},fingerApplets:null,sourceQuery:{},userData:null,canShare:!0,onShow:function(){var t=this;try{console.log("personal onShow: ",this.sourceQuery),g({type:"cid",id:"c_waimai_13pv07jt",query:this.sourceQuery,params:{media_path:j()}}),wx.requirePrivacyAuthorize?wx.requirePrivacyAuthorize({success:function(){t.forceLogin()},fail:function(){t.noAuthor()},complete:function(){}}):this.forceLogin()}catch(t){throw t}},onLoad:function(t){console.log("personal onLoad",t),this.sourceQuery=t||{}},onShareAppMessage:function(){},onShareTimeline:function(){},forceLogin:function(){var t=this;return p(f().mark((function e(){var r,n;return f().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,m();case 2:return r=e.sent,e.next=5,v();case 5:(n=e.sent)&&(t.fingerApplets=n),r&&(t.userData=r,t.refreshPage(r||{}));case 8:case"end":return e.stop()}}),e)})))()},noAuthor:function(){var t=this;return p(f().mark((function e(){var r,n;return f().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,m();case 2:return r=e.sent,e.next=5,v();case 5:(n=e.sent)&&(t.fingerApplets=n),r&&(t.userData=r,t.setData({lng:0,lat:0},(function(){t.getRecommend(r)})));case 8:case"end":return e.stop()}}),e)})))()},refreshPage:function(t){var e=this,r=this.data,n=r.lng,o=r.lat;wx.showLoading({title:"获取地理位置信息中"}),w({sceneToken:"dj-cfa3a14016b35cc5",type:"gcj02"}).then((function(r){wx.hideLoading();var i=r.orig_latitude,a=r.orig_longitude;e.setData({lng:n?Number(n):a*d,lat:o?Number(o):i*d},(function(){e.getRecommend(t)}))})).catch((function(r){g({type:"mv",id:"b_waimai_mfkgn9ne_mv",query:e.sourceQuery}),wx.hideLoading(),e.setData({lng:0,lat:0},(function(){e.getRecommend(t)}))}))},getRecommend:function(t){var e=this,r=this.data,n=r.lng,o=r.lat,i=this.sourceQuery||{},c=i.business,u=i.channelBizKey,l=i.channel,f=i.taskId,h=i.bizId,p=i.clue_token;console.log("personal getRecommend:",this.sourceQuery),wx.showLoading({title:"查找中"});var d=s(s({},t),{},{biz:c,clueToken:p,bizId:h,channel:l,channelBizKey:u,lat:o,lng:n,taskId:f,clientTime:Date.now(),appVersion:_(),fingerApplets:this.fingerApplets});x({url:"/portal/assistant/recommend",method:"POST",data:d,headers:{"X-Mt-C-Token":t&&t.token}},this.sourceQuery).then((function(t){wx.hideLoading();var r,n=t.code,o=t.data,i=t.message;0===n?(e.setData({match:o.code,accountName:o.name||"",qrCodeUrl:o.url,backgroundPicUrl:(null===(r=o.recAttr)||void 0===r?void 0:r.backgroundPicUrl)||a.Z.personal.defaultBg}),0===o.code?g({type:"mv",id:"b_waimai_dvfqxfum_mv",query:e.sourceQuery}):(g({type:"mv",id:"b_waimai_u88sy2e1_mv",query:e.sourceQuery}),y({title:"",content:o.tips,showCancel:!1}))):401===n?y({title:"",content:"登录信息失效，请清除缓存之后重新扫码，授权用户信息进入~",showCancel:!1}):[402,403,404,405].includes(n)?y({title:"",content:i||"账号异常~",showCancel:!1}):(g({type:"mv",id:"b_waimai_b6vph1z5_mv",query:e.sourceQuery}),y({title:"",content:"服务器处理失败，请重试",showCancel:!1}))})).catch((function(t){wx.hideLoading(),g({type:"mv",id:"b_waimai_b6vph1z5_mv",query:e.sourceQuery}),y({title:"",content:"服务器处理失败，请重试",showCancel:!1})}))},onImageLoad:function(t){console.log("图片加载成功",t);var e=t.detail||{height:1e3,width:750},r=e.height,n=e.width,o=Math.ceil(750*r/n);this.setData({imageHeight:o+"rpx"})},handleLxReport:function(){g({type:"mc",id:"b_waimai_gqt6iodz_mc",query:this.sourceQuery})},loadError:function(t){console.log("个人号_二维码加载异常",t),b.pushError({sec_category:"个人号_二维码加载异常",content:t},"error")},bgLoadError:function(t){console.log("个人号_背景图加载异常",t),b.pushError({sec_category:"个人号_背景图加载异常",content:t},"error")}})},3890:function(t){t.exports={}}};var r=require("../../runtime.js");r.C(e);var n=function(t){return r(r.s=t)};r.X(0,[291,646,217,349,265,360,456,703,209],(function(){return n(5735),n(3384),n(3890),n(6935)}))}(); 
 			}); 	require("packages/wmCommunity/pages/personal/index.js");
 	