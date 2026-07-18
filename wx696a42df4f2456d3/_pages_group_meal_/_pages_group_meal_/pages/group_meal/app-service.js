/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx31=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx31:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx31 || [];
function gz$gwx31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_1)return __WXML_GLOBAL__.ops_cached.$gwx31_1
__WXML_GLOBAL__.ops_cached.$gwx31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_1);return __WXML_GLOBAL__.ops_cached.$gwx31_1
}
function gz$gwx31_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_2)return __WXML_GLOBAL__.ops_cached.$gwx31_2
__WXML_GLOBAL__.ops_cached.$gwx31_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'c-adder-subtracter'])
Z([3,'onMinus'])
Z([3,'c-adder-subtracter-btn-wrap'])
Z([[7],[3,'hoverCss']])
Z([1,150])
Z([[7],[3,'$compid__2589']])
Z([[7],[3,'showInput']])
Z([3,'$AF1'])
Z([[2,'+'],[1,'c-adder-subtracter-count-view'],[[2,'?:'],[[2,'>'],[[7],[3,'count']],[1,0]],[1,''],[1,' c-adder-subtracter-count-z-dis']]])
Z([[7],[3,'showInputTips']])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx31_2);return __WXML_GLOBAL__.ops_cached.$gwx31_2
}
function gz$gwx31_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_3)return __WXML_GLOBAL__.ops_cached.$gwx31_3
__WXML_GLOBAL__.ops_cached.$gwx31_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_3);return __WXML_GLOBAL__.ops_cached.$gwx31_3
}
function gz$gwx31_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_4)return __WXML_GLOBAL__.ops_cached.$gwx31_4
__WXML_GLOBAL__.ops_cached.$gwx31_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'shop-info-box-wrapper'])
Z([[7],[3,'anonymousState__temp']])
Z([3,'shop-info-box-main-a'])
Z([[2,'!'],[[7],[3,'openDefaultShop']]])
Z([3,'goChooseTakeawayStorePage'])
Z([3,'b-st-header-shop-info-b'])
Z([[7],[3,'headerSubBtnText']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShopStockIsTight']]],[[7],[3,'isShopSupportAppointment']]])
Z([[7],[3,'$compid__2590']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_4);return __WXML_GLOBAL__.ops_cached.$gwx31_4
}
function gz$gwx31_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_5)return __WXML_GLOBAL__.ops_cached.$gwx31_5
__WXML_GLOBAL__.ops_cached.$gwx31_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_5);return __WXML_GLOBAL__.ops_cached.$gwx31_5
}
function gz$gwx31_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_6)return __WXML_GLOBAL__.ops_cached.$gwx31_6
__WXML_GLOBAL__.ops_cached.$gwx31_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2584']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_6);return __WXML_GLOBAL__.ops_cached.$gwx31_6
}
function gz$gwx31_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_7)return __WXML_GLOBAL__.ops_cached.$gwx31_7
__WXML_GLOBAL__.ops_cached.$gwx31_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_7);return __WXML_GLOBAL__.ops_cached.$gwx31_7
}
function gz$gwx31_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_8)return __WXML_GLOBAL__.ops_cached.$gwx31_8
__WXML_GLOBAL__.ops_cached.$gwx31_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2597']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_8);return __WXML_GLOBAL__.ops_cached.$gwx31_8
}
function gz$gwx31_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_9)return __WXML_GLOBAL__.ops_cached.$gwx31_9
__WXML_GLOBAL__.ops_cached.$gwx31_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_9);return __WXML_GLOBAL__.ops_cached.$gwx31_9
}
function gz$gwx31_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_10)return __WXML_GLOBAL__.ops_cached.$gwx31_10
__WXML_GLOBAL__.ops_cached.$gwx31_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_10);return __WXML_GLOBAL__.ops_cached.$gwx31_10
}
function gz$gwx31_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_11)return __WXML_GLOBAL__.ops_cached.$gwx31_11
__WXML_GLOBAL__.ops_cached.$gwx31_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'&&'],[[6],[[7],[3,'ShoppingBag']],[3,'shop']],[[2,'!=='],[[6],[[6],[[7],[3,'ShoppingBag']],[3,'shop']],[3,'region_code']],[1,'CN']]])
Z([3,'product-evaluation'])
Z([[7],[3,'loading']])
Z([[7],[3,'$compid__2586']])
Z([[7],[3,'anonymousState__temp32']])
Z([[7],[3,'anonymousState__temp35']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray916']])
Z([3,'$LS__temp7'])
Z([3,'product-evaluation-item'])
Z([[6],[[7],[3,'item']],[3,'$compid__2585']])
Z([[6],[[7],[3,'item']],[3,'$LS__temp34']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'images']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'images']],[3,'length']],[1,0]]])
Z([3,'childIndex'])
Z([3,'childItem'])
Z([[6],[[7],[3,'item']],[3,'$AC__136']])
Z([3,'$LS__temp25'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx31_11);return __WXML_GLOBAL__.ops_cached.$gwx31_11
}
function gz$gwx31_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_12)return __WXML_GLOBAL__.ops_cached.$gwx31_12
__WXML_GLOBAL__.ops_cached.$gwx31_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'+'],[1,'b-product-detail'],[[2,'?:'],[[7],[3,'isShowContent']],[1,''],[1,' b-product-detail-hide']]])
Z([[2,'?:'],[[7],[3,'isShowContent']],[1,'auto'],[1,'none']])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'isShowContent']])
Z(z[4])
Z([[7],[3,'$compid__2596']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_12);return __WXML_GLOBAL__.ops_cached.$gwx31_12
}
function gz$gwx31_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_13)return __WXML_GLOBAL__.ops_cached.$gwx31_13
__WXML_GLOBAL__.ops_cached.$gwx31_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2643']])
Z([3,'b-select-spec'])
Z([[7],[3,'anonymousState__temp34']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderProductGallery'])
Z([3,'b-select-spec-l-body'])
Z([1,true])
Z([[7],[3,'anonymousState__temp6']])
Z([3,'b-select-spec-l-body-name-wrap'])
Z([[7],[3,'nameImage']])
Z([[7],[3,'showTrademark']])
Z([[2,'>'],[[6],[[7],[3,'adjustLabels']],[3,'length']],[1,0]])
Z([3,'_anonIdx4'])
Z([3,'accessory'])
Z([[7],[3,'loopArray962']])
Z([3,'$LS__temp15'])
Z([3,'b-select-spec-l-body-item-wrap'])
Z([3,'b-select-spec-l-body-item-wrap-tlt-box'])
Z([[2,'==='],[[6],[[7],[3,'accessory']],[3,'icon_type']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'accessory']],[3,'icon_type']],[1,1]])
Z([3,'index'])
Z([3,'val'])
Z([[6],[[7],[3,'accessory']],[3,'$AC__144']])
Z([3,'key'])
Z([3,'clickAccessoryItem'])
Z([[6],[[7],[3,'val']],[3,'vClsName']])
Z([[6],[[7],[3,'accessory']],[3,'$original']])
Z([[6],[[7],[3,'val']],[3,'$original']])
Z([3,'this'])
Z([3,'b-select-spec-close-btn-hover'])
Z([1,150])
Z([[6],[[7],[3,'val']],[3,'$LS__temp36']])
Z([[6],[[7],[3,'val']],[3,'isRecommend']])
Z([[7],[3,'$compid__2644']])
Z([[2,'==='],[[7],[3,'showType']],[1,1]])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderBottomFromMenu'])
Z([[10],[[7],[3,'anonymousState__temp3']]])
Z([3,'renderBottomFromCombo'])
Z([[7],[3,'$compid__2645']])
Z([[7],[3,'$compid__2646']])
Z(z[37])
Z([[2,'==='],[[7],[3,'isSoldOutForever']],[1,0]])
Z([3,'handleTouchMove'])
Z([3,'b-select-spec-l-footer-wrap'])
Z([3,'b-select-spec-l-footer'])
Z([3,'b-select-spec-price-wrap'])
Z([[7],[3,'hasDiscount']])
Z([[7],[3,'isShowUnIncludeTaxPrice']])
Z([[7],[3,'$compid__2647']])
Z([[10],[[7],[3,'anonymousState__temp20']]])
Z([3,'renderAddToBagView'])
Z(z[39])
Z(z[44])
Z([3,'b-select-spec-l-footer2-wrap'])
Z(z[48])
Z(z[52])
Z([3,'renderImagesList'])
Z([3,'renderImagesListRn'])
Z(z[5])
Z([[2,'!'],[[7],[3,'dataLoaded']]])
Z([[7],[3,'swiperAutoPlay']])
Z([3,'$AF2'])
Z([3,'b-select-spec-swiper'])
Z([[7],[3,'swiperCurrent']])
Z(z[7])
Z([[7],[3,'anonymousState__temp27']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'networkType']],[1,'wifi']],[[7],[3,'showVideoNetworkTips']]])
Z([3,'renderBagProductList'])
Z([[7],[3,'anonymousState__temp37']])
Z([3,'__index8'])
Z([3,'item'])
Z([[7],[3,'loopArray967']])
Z([3,'e_id'])
Z([3,'$AF8'])
Z([[2,'+'],[1,'b-select-spec-acsy-item b-select-spec-acsy-item-nml b-select-spec-acsy-item-style-b '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isSelected']],[1,'b-select-spec-acsy-item-sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'_$indexKey5']])
Z(z[29])
Z([[6],[[7],[3,'item']],[3,'e_id']])
Z([[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'materialsIdsList']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'uniqueId']])
Z(z[30])
Z(z[31])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'notClickable']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'$LS__temp39']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_13);return __WXML_GLOBAL__.ops_cached.$gwx31_13
}
function gz$gwx31_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_14)return __WXML_GLOBAL__.ops_cached.$gwx31_14
__WXML_GLOBAL__.ops_cached.$gwx31_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_14);return __WXML_GLOBAL__.ops_cached.$gwx31_14
}
function gz$gwx31_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_15)return __WXML_GLOBAL__.ops_cached.$gwx31_15
__WXML_GLOBAL__.ops_cached.$gwx31_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'+'],[1,'b-product-detail'],[[2,'?:'],[[7],[3,'isShowContent']],[1,''],[1,' b-product-detail-hide']]])
Z([[2,'?:'],[[7],[3,'isShowContent']],[1,'auto'],[1,'none']])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'isShowContent']])
Z(z[4])
Z([[7],[3,'$compid__2598']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_15);return __WXML_GLOBAL__.ops_cached.$gwx31_15
}
function gz$gwx31_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_16)return __WXML_GLOBAL__.ops_cached.$gwx31_16
__WXML_GLOBAL__.ops_cached.$gwx31_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2623']])
Z([[7],[3,'isError']])
Z([[7],[3,'$compid__2624']])
Z([3,'b-select-spec'])
Z([[7],[3,'anonymousState__temp34']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderProductGallery'])
Z([3,'b-select-spec-l-body'])
Z([1,true])
Z([[7],[3,'anonymousState__temp6']])
Z([3,'b-select-spec-l-body-name-wrap'])
Z([[7],[3,'nameImage']])
Z([[7],[3,'showTrademark']])
Z([[2,'>'],[[6],[[7],[3,'adjustLabels']],[3,'length']],[1,0]])
Z([3,'_anonIdx4'])
Z([3,'accessory'])
Z([[7],[3,'loopArray947']])
Z([3,'$LS__temp15'])
Z([3,'b-select-spec-l-body-item-wrap'])
Z([3,'b-select-spec-l-body-item-wrap-tlt-box'])
Z([[2,'==='],[[6],[[7],[3,'accessory']],[3,'icon_type']],[1,0]])
Z([[2,'==='],[[6],[[7],[3,'accessory']],[3,'icon_type']],[1,1]])
Z([3,'index'])
Z([3,'val'])
Z([[6],[[7],[3,'accessory']],[3,'$AC__142']])
Z([3,'key'])
Z([3,'clickAccessoryItem'])
Z([[6],[[7],[3,'val']],[3,'vClsName']])
Z([[6],[[7],[3,'accessory']],[3,'$original']])
Z([[6],[[7],[3,'val']],[3,'$original']])
Z([3,'this'])
Z([3,'b-select-spec-close-btn-hover'])
Z([1,150])
Z([[6],[[7],[3,'val']],[3,'$LS__temp36']])
Z([[6],[[7],[3,'val']],[3,'isRecommend']])
Z([[2,'==='],[[7],[3,'showType']],[1,1]])
Z([[10],[[7],[3,'anonymousState__temp2']]])
Z([3,'renderBottomFromMenu'])
Z([[10],[[7],[3,'anonymousState__temp3']]])
Z([3,'renderBottomFromCombo'])
Z([[7],[3,'$compid__2625']])
Z([[7],[3,'$compid__2626']])
Z(z[38])
Z([[2,'==='],[[7],[3,'isSoldOutForever']],[1,0]])
Z([3,'handleTouchMove'])
Z([3,'b-select-spec-l-footer-wrap'])
Z([3,'b-select-spec-l-footer'])
Z([3,'b-select-spec-price-wrap'])
Z([[7],[3,'hasDiscount']])
Z([[7],[3,'isShowUnIncludeTaxPrice']])
Z([[7],[3,'$compid__2627']])
Z([[10],[[7],[3,'anonymousState__temp20']]])
Z([3,'renderAddToBagView'])
Z(z[40])
Z(z[45])
Z([3,'b-select-spec-l-footer2-wrap'])
Z(z[49])
Z(z[53])
Z([3,'renderImagesList'])
Z([3,'renderImagesListRn'])
Z(z[7])
Z([[2,'!'],[[7],[3,'dataLoaded']]])
Z([[7],[3,'swiperAutoPlay']])
Z([3,'$AF2'])
Z([3,'b-select-spec-swiper'])
Z([[7],[3,'swiperCurrent']])
Z(z[9])
Z([[7],[3,'anonymousState__temp27']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'networkType']],[1,'wifi']],[[7],[3,'showVideoNetworkTips']]])
Z([3,'renderBagProductList'])
Z([[7],[3,'anonymousState__temp37']])
Z([3,'__index8'])
Z([3,'item'])
Z([[7],[3,'loopArray952']])
Z([3,'e_id'])
Z([3,'$AF8'])
Z([[2,'+'],[1,'b-select-spec-acsy-item b-select-spec-acsy-item-nml b-select-spec-acsy-item-style-b '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isSelected']],[1,'b-select-spec-acsy-item-sel'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'_$indexKey5']])
Z(z[31])
Z([[6],[[7],[3,'item']],[3,'e_id']])
Z([[2,'||'],[[6],[[6],[[7],[3,'item']],[3,'materialsIdsList']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'item']],[3,'uniqueId']])
Z(z[32])
Z(z[33])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'notClickable']],[1,1]])
Z([[6],[[7],[3,'item']],[3,'$LS__temp39']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_16);return __WXML_GLOBAL__.ops_cached.$gwx31_16
}
function gz$gwx31_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_17)return __WXML_GLOBAL__.ops_cached.$gwx31_17
__WXML_GLOBAL__.ops_cached.$gwx31_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'adsIsInit']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_17);return __WXML_GLOBAL__.ops_cached.$gwx31_17
}
function gz$gwx31_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_18)return __WXML_GLOBAL__.ops_cached.$gwx31_18
__WXML_GLOBAL__.ops_cached.$gwx31_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'funPrivatebigdz'])
Z([3,'funPrivatebigcz'])
Z([3,'p-index-menu-scroll'])
Z([[2,'+'],[1,'p-index-menu-'],[[7],[3,'activeCategoryId']]])
Z([1,true])
Z(z[5])
Z([[7],[3,'anonymousState__temp3']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray928']])
Z([3,'key'])
Z([3,'click'])
Z([[6],[[7],[3,'item']],[3,'itemCss']])
Z([[6],[[7],[3,'item']],[3,'$original']])
Z([3,'this'])
Z([[6],[[7],[3,'item']],[3,'$LS__temp5']])
Z([[10],[[6],[[7],[3,'item']],[3,'$LS__temp2']]])
Z([3,'renderCategoryLabel'])
Z([[6],[[7],[3,'item']],[3,'hasCategoryImg']])
Z([[6],[[7],[3,'item']],[3,'isSelected']])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx31_18);return __WXML_GLOBAL__.ops_cached.$gwx31_18
}
function gz$gwx31_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_19)return __WXML_GLOBAL__.ops_cached.$gwx31_19
__WXML_GLOBAL__.ops_cached.$gwx31_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([[7],[3,'containerCss']])
Z([3,'b-index-prod-item-info-wrap'])
Z([3,'b-index-prod-item-info-box'])
Z([[7],[3,'anonymousState__temp9']])
Z([[7],[3,'anonymousState__temp10']])
Z([[7],[3,'anonymousState__temp11']])
Z([3,'b-index-prod-item-price-wrap'])
Z([[7],[3,'discountWrapCss']])
Z([[7],[3,'isShowDiscountPrice']])
Z([[2,'==='],[[7],[3,'is_sold_out_forever']],[1,0]])
Z([[7],[3,'comboLowPriceFlag']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'is_single_specification']],[[7],[3,'showSelectSpecBtn']]],[[2,'!'],[[7],[3,'is_combo_product']]]],[[7],[3,'has_stock']]],[[2,'!'],[[7],[3,'openDefaultShop']]]])
Z([[7],[3,'$compid__2611']])
Z([[7],[3,'anonymousState__temp12']])
Z([3,'$AF4'])
Z([[2,'+'],[1,'b-index-prod-item-sel-spec-z-nml'],[[2,'?:'],[[2,'||'],[[7],[3,'btnClickable']],[[7],[3,'openDefaultShop']]],[1,''],[1,' b-index-prod-item-sel-spec-z-dis']]])
Z([[2,'+'],[1,''],[[2,'?:'],[[7],[3,'btnClickable']],[1,'b-index-prod-item-sel-spec-hover'],[1,'']]])
Z([1,150])
Z([[2,'>'],[[7],[3,'itemCount']],[1,0]])
Z([[7],[3,'itemTipText']])
Z([[7],[3,'anonymousState__temp13']])
Z([[2,'&&'],[[7],[3,'combo_meal_labels']],[[2,'>'],[[6],[[7],[3,'combo_meal_labels']],[3,'length']],[1,0]]])
Z([[7],[3,'anonymousState__temp14']])
Z([[7],[3,'anonymousState__temp15']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_19);return __WXML_GLOBAL__.ops_cached.$gwx31_19
}
function gz$gwx31_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_20)return __WXML_GLOBAL__.ops_cached.$gwx31_20
__WXML_GLOBAL__.ops_cached.$gwx31_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-index-product-section'])
Z([[7],[3,'id']])
Z([3,'p-index-product-section-title-wrap'])
Z([[7],[3,'categoryIconUrl']])
Z([[2,'>'],[[6],[[7],[3,'categoryAds']],[3,'length']],[1,0]])
Z([[2,'&&'],[[7],[3,'commonList']],[[2,'>'],[[6],[[7],[3,'commonList']],[3,'length']],[1,0]]])
Z([3,'productIndex'])
Z([3,'item'])
Z([[7],[3,'loopArray918']])
Z([3,'$LS__temp2'])
Z([[2,'+'],[1,'p-index-list-pro-item-box '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'hasLables']],[1,'p-item-height-b'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'vId']])
Z([[6],[[7],[3,'item']],[3,'$compid__2587']])
Z([3,'id'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'$original']]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'id']]]])
Z([[2,'!'],[[2,'!'],[[2,'&&'],[[7],[3,'showSoldOutItems']],[[6],[[7],[3,'showSoldOutItems']],[3,'length']]]]])
Z(z[7])
Z([3,'sItem'])
Z([[7],[3,'loopArray919']])
Z([3,'$LS__temp4'])
Z([[6],[[7],[3,'sItem']],[3,'$compid__2588']])
Z([3,'s_id'])
Z([[7],[3,'anonymousState__temp5']])
Z([3,'$AF2'])
Z([3,'p-index-list-pro-switch-box'])
Z([3,'p-index-list-pro-switch-hover'])
Z([[2,'!'],[[7],[3,'soldOutSwitch']]])
Z([[7],[3,'soldOutSwitch']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_20);return __WXML_GLOBAL__.ops_cached.$gwx31_20
}
function gz$gwx31_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_21)return __WXML_GLOBAL__.ops_cached.$gwx31_21
__WXML_GLOBAL__.ops_cached.$gwx31_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-index-list-wp'])
Z([[7],[3,'$compid__2604']])
Z([3,'scrollProduct'])
Z([3,'p-index-product-list'])
Z([3,'bihhz'])
Z([1,300])
Z([[7],[3,'scrollIntoView']])
Z([1,true])
Z(z[8])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'$compid__2605']])
Z([3,'p-index-list-c-ads'])
Z([3,'idx'])
Z([3,'category'])
Z([[7],[3,'loopArray937']])
Z([3,'$LS__temp5'])
Z([[6],[[7],[3,'category']],[3,'$compid__2603']])
Z([[6],[[7],[3,'category']],[3,'id']])
Z([[6],[[7],[3,'category']],[3,'$LS__temp3']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_21);return __WXML_GLOBAL__.ops_cached.$gwx31_21
}
function gz$gwx31_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_22)return __WXML_GLOBAL__.ops_cached.$gwx31_22
__WXML_GLOBAL__.ops_cached.$gwx31_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'adsIsInit']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_22);return __WXML_GLOBAL__.ops_cached.$gwx31_22
}
function gz$gwx31_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_23)return __WXML_GLOBAL__.ops_cached.$gwx31_23
__WXML_GLOBAL__.ops_cached.$gwx31_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'funPrivatebiggz'])
Z([3,'funPrivatebigfz'])
Z([3,'p-index-menu-scroll'])
Z([[2,'+'],[1,'p-index-menu-'],[[7],[3,'activeCategoryId']]])
Z([1,true])
Z(z[5])
Z([[7],[3,'anonymousState__temp3']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray929']])
Z([3,'key'])
Z([3,'click'])
Z([[6],[[7],[3,'item']],[3,'itemCss']])
Z([[6],[[7],[3,'item']],[3,'$original']])
Z([3,'this'])
Z([[6],[[7],[3,'item']],[3,'$LS__temp5']])
Z([[10],[[6],[[7],[3,'item']],[3,'$LS__temp2']]])
Z([3,'renderCategoryLabel'])
Z([[6],[[7],[3,'item']],[3,'hasCategoryImg']])
Z([[6],[[7],[3,'item']],[3,'isSelected']])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx31_23);return __WXML_GLOBAL__.ops_cached.$gwx31_23
}
function gz$gwx31_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_24)return __WXML_GLOBAL__.ops_cached.$gwx31_24
__WXML_GLOBAL__.ops_cached.$gwx31_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([[7],[3,'containerCss']])
Z([3,'b-index-prod-item-info-wrap'])
Z([3,'b-index-prod-item-info-box'])
Z([[7],[3,'anonymousState__temp9']])
Z([[7],[3,'anonymousState__temp10']])
Z([[7],[3,'anonymousState__temp11']])
Z([3,'b-index-prod-item-price-wrap'])
Z([[7],[3,'discountWrapCss']])
Z([[7],[3,'isShowDiscountPrice1']])
Z([[2,'==='],[[7],[3,'is_sold_out_forever']],[1,0]])
Z([[7],[3,'comboLowPriceFlag']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'is_single']],[[7],[3,'showSelectSpecBtn']]],[[7],[3,'has_stock']]],[[2,'!'],[[7],[3,'openDefaultShop']]]])
Z([[7],[3,'$compid__2607']])
Z([[7],[3,'anonymousState__temp12']])
Z([3,'$AF4'])
Z([[2,'+'],[1,'b-index-prod-item-sel-spec-z-nml'],[[2,'?:'],[[2,'||'],[[7],[3,'btnClickable']],[[7],[3,'openDefaultShop']]],[1,''],[1,' b-index-prod-item-sel-spec-z-dis']]])
Z([[2,'+'],[1,''],[[2,'?:'],[[7],[3,'btnClickable']],[1,'b-index-prod-item-sel-spec-hover'],[1,'']]])
Z([1,150])
Z([[2,'>'],[[7],[3,'itemCount']],[1,0]])
Z([[7],[3,'itemTipText']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_24);return __WXML_GLOBAL__.ops_cached.$gwx31_24
}
function gz$gwx31_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_25)return __WXML_GLOBAL__.ops_cached.$gwx31_25
__WXML_GLOBAL__.ops_cached.$gwx31_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-index-product-section'])
Z([[7],[3,'id']])
Z([[7],[3,'categoryIconUrl']])
Z([[2,'&&'],[[7],[3,'commonList']],[[2,'>'],[[6],[[7],[3,'commonList']],[3,'length']],[1,0]]])
Z([3,'productIndex'])
Z([3,'item'])
Z([[7],[3,'loopArray923']])
Z([3,'$LS__temp2'])
Z([[2,'+'],[1,'p-index-list-pro-item-box '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'hasLables']],[1,'p-item-height-b'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'vId']])
Z([[6],[[7],[3,'item']],[3,'$compid__2593']])
Z([3,'id'])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'item']],[3,'$original']]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'$original']],[3,'id']]]])
Z([[2,'!'],[[2,'!'],[[2,'&&'],[[7],[3,'showSoldOutItems']],[[6],[[7],[3,'showSoldOutItems']],[3,'length']]]]])
Z(z[5])
Z([3,'sItem'])
Z([[7],[3,'loopArray924']])
Z([3,'$LS__temp4'])
Z([[6],[[7],[3,'sItem']],[3,'$compid__2594']])
Z([3,'s_id'])
Z([[7],[3,'anonymousState__temp5']])
Z([3,'$AF2'])
Z([3,'p-index-list-pro-switch-box'])
Z([3,'p-index-list-pro-switch-hover'])
Z([[2,'!'],[[7],[3,'soldOutSwitch']]])
Z([[7],[3,'soldOutSwitch']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_25);return __WXML_GLOBAL__.ops_cached.$gwx31_25
}
function gz$gwx31_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_26)return __WXML_GLOBAL__.ops_cached.$gwx31_26
__WXML_GLOBAL__.ops_cached.$gwx31_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-index-list-wp-gray'])
Z([[7],[3,'$compid__2609']])
Z([3,'scrollProduct'])
Z([3,'p-index-product-list'])
Z([3,'biibz'])
Z([1,300])
Z([[7],[3,'scrollIntoView']])
Z([1,true])
Z(z[8])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'$compid__2610']])
Z([3,'p-index-list-c-ads'])
Z([3,'idx'])
Z([3,'category'])
Z([[7],[3,'loopArray939']])
Z([3,'$LS__temp5'])
Z([[6],[[7],[3,'category']],[3,'$compid__2608']])
Z([[6],[[7],[3,'category']],[3,'id']])
Z([[6],[[7],[3,'category']],[3,'$LS__temp3']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_26);return __WXML_GLOBAL__.ops_cached.$gwx31_26
}
function gz$gwx31_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_27)return __WXML_GLOBAL__.ops_cached.$gwx31_27
__WXML_GLOBAL__.ops_cached.$gwx31_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2592']])
Z([3,'bifdz'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_27);return __WXML_GLOBAL__.ops_cached.$gwx31_27
}
function gz$gwx31_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_28)return __WXML_GLOBAL__.ops_cached.$gwx31_28
__WXML_GLOBAL__.ops_cached.$gwx31_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'!'],[[7],[3,'isShowSearchResult']]])
Z([3,'u-search-list-panel-history'])
Z([1,true])
Z([[7],[3,'anonymousState__temp10']])
Z([[7],[3,'anonymousState__temp14']])
Z([[7],[3,'anonymousState__temp11']])
Z([[7],[3,'anonymousState__temp15']])
Z([[2,'>'],[[6],[[7],[3,'searchList']],[3,'length']],[1,0]])
Z([[7],[3,'searchList']])
Z([3,'i'])
Z([3,'p'])
Z([[7],[3,'loopArray922']])
Z([3,'$LS__temp4'])
Z([3,'$AF1'])
Z([3,'u-search-list-panel-result-item'])
Z([[6],[[7],[3,'p']],[3,'_$indexKey2']])
Z([3,'this'])
Z([3,'u-search-list-panel-result-item-hover'])
Z([[6],[[7],[3,'p']],[3,'$LS__temp13']])
Z([[7],[3,'$compid__2591']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_28);return __WXML_GLOBAL__.ops_cached.$gwx31_28
}
function gz$gwx31_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_29)return __WXML_GLOBAL__.ops_cached.$gwx31_29
__WXML_GLOBAL__.ops_cached.$gwx31_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([[2,'+'],[1,'shop-info-pop-bg '],[[2,'?:'],[[2,'!'],[[7],[3,'showShopInfoPop']]],[1,' shop-info-pop-hidden'],[1,'']]])
Z([[2,'?:'],[[7],[3,'showShopInfoPop']],[1,'auto'],[1,'none']])
Z([[7],[3,'anonymousState__temp5']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_29);return __WXML_GLOBAL__.ops_cached.$gwx31_29
}
function gz$gwx31_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_30)return __WXML_GLOBAL__.ops_cached.$gwx31_30
__WXML_GLOBAL__.ops_cached.$gwx31_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'id']],[[2,'||'],[[7],[3,'isShopStockIsTight']],[[2,'!'],[[7],[3,'isShopSupportAppointment']]]]],[[2,'!'],[[7],[3,'openDefaultShop']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx31_30);return __WXML_GLOBAL__.ops_cached.$gwx31_30
}
function gz$gwx31_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_31)return __WXML_GLOBAL__.ops_cached.$gwx31_31
__WXML_GLOBAL__.ops_cached.$gwx31_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'c-shopping-cart-detail-item-right'])
Z([[7],[3,'showTrademark']])
Z([[2,'!=='],[[7],[3,'type']],[1,1]])
Z([[7],[3,'$compid__2545']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_31);return __WXML_GLOBAL__.ops_cached.$gwx31_31
}
function gz$gwx31_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_32)return __WXML_GLOBAL__.ops_cached.$gwx31_32
__WXML_GLOBAL__.ops_cached.$gwx31_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2581']])
Z([3,'shopping-bag-base-wrapper'])
Z([[2,'!'],[[7],[3,'showCartDetail']]])
Z([3,'handleGoShoppingCart'])
Z([3,'shopping-bag-base-left'])
Z([[2,'>'],[[7],[3,'shoppingBagTotalCount']],[1,0]])
Z([3,'$AF0'])
Z([3,'shopping-bag-base-middle'])
Z([[2,'!'],[[7],[3,'isMeetConditions']]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'deliveryOriginPrice']],[1,0]],[[7],[3,'takeoutAddress']]])
Z([[7],[3,'$compid__2582']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_32);return __WXML_GLOBAL__.ops_cached.$gwx31_32
}
function gz$gwx31_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_33)return __WXML_GLOBAL__.ops_cached.$gwx31_33
__WXML_GLOBAL__.ops_cached.$gwx31_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'shopping-bag-detail-wrapper'])
Z([[7],[3,'$compid__2547']])
Z([[10],[[7],[3,'anonymousState__temp']]])
Z([3,'renderHeaderLeft'])
Z([[7],[3,'hasCartList']])
Z([3,'_anonIdx2'])
Z([3,'item'])
Z([[7],[3,'loopArray894']])
Z([3,'$LS__temp5'])
Z([[6],[[7],[3,'item']],[3,'$compid__2546']])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx31_33);return __WXML_GLOBAL__.ops_cached.$gwx31_33
}
function gz$gwx31_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_34)return __WXML_GLOBAL__.ops_cached.$gwx31_34
__WXML_GLOBAL__.ops_cached.$gwx31_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2595']])
Z([3,'$AF1'])
Z([3,'$AF2'])
Z([3,'group-appointment-modal'])
Z([3,'group-appointment-modal-head'])
Z([3,'$AF3'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'state']],[3,'chooseIndex']],[1,'left']],[1,'group-appointment-modal-head-left-p'],[1,'group-appointment-modal-head-left-n']])
Z([[2,'==='],[[6],[[7],[3,'state']],[3,'chooseIndex']],[1,'left']])
Z([3,'$AF4'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'state']],[3,'chooseIndex']],[1,'right']],[1,'group-appointment-modal-head-right-p'],[1,'group-appointment-modal-head-right-n']])
Z([[2,'==='],[[6],[[7],[3,'state']],[3,'chooseIndex']],[1,'right']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_34);return __WXML_GLOBAL__.ops_cached.$gwx31_34
}
function gz$gwx31_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_35)return __WXML_GLOBAL__.ops_cached.$gwx31_35
__WXML_GLOBAL__.ops_cached.$gwx31_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__3283']])
Z([3,'p-group-activity'])
Z([[7],[3,'anonymousState__temp5']])
Z([[7],[3,'$compid__3284']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_35);return __WXML_GLOBAL__.ops_cached.$gwx31_35
}
function gz$gwx31_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_36)return __WXML_GLOBAL__.ops_cached.$gwx31_36
__WXML_GLOBAL__.ops_cached.$gwx31_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_36);return __WXML_GLOBAL__.ops_cached.$gwx31_36
}
function gz$gwx31_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_37)return __WXML_GLOBAL__.ops_cached.$gwx31_37
__WXML_GLOBAL__.ops_cached.$gwx31_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__3389']])
Z([3,'p-index'])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'$compid__3390']])
Z([3,'p-index-con'])
Z([[7],[3,'anonymousState__temp3']])
Z([[7],[3,'$compid__3391']])
Z([[7],[3,'$compid__3392']])
Z([[2,'==='],[[7],[3,'groupMenuGrayStatus']],[1,1]])
Z([[7],[3,'$compid__3393']])
Z([3,'cegez'])
Z([[2,'==='],[[7],[3,'groupMenuGrayStatus']],[1,0]])
Z([[7],[3,'$compid__3394']])
Z([3,'cegfz'])
Z([[7],[3,'anonymousState__temp7']])
Z([[7],[3,'$compid__3395']])
Z([[2,'>'],[[6],[[7],[3,'bannerUrls']],[3,'length']],[1,0]])
Z([[7],[3,'$compid__3396']])
Z(z[9])
Z([[7],[3,'$compid__3397']])
Z(z[12])
Z([[7],[3,'$compid__3398']])
Z([[7],[3,'$compid__3399']])
Z([[7],[3,'isShowRnPermissionPop']])
Z([[7],[3,'$compid__3400']])
Z([[7],[3,'curCityNoShop']])
Z([[7],[3,'showNetworkBlockTip']])
Z([[7],[3,'$compid__3401']])
Z([[2,'||'],[[7],[3,'shopMaintainResData']],[[7],[3,'menuMaintainResData']]])
Z([[7],[3,'$compid__3402']])
Z([[7],[3,'enterpriseShopVisible']])
Z([[7],[3,'$compid__3403']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_37);return __WXML_GLOBAL__.ops_cached.$gwx31_37
}
function gz$gwx31_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_38)return __WXML_GLOBAL__.ops_cached.$gwx31_38
__WXML_GLOBAL__.ops_cached.$gwx31_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'item-search-shop'])
Z([[2,'&&'],[[7],[3,'distanceWithUnit']],[[7],[3,'hasLocation']]])
})(__WXML_GLOBAL__.ops_cached.$gwx31_38);return __WXML_GLOBAL__.ops_cached.$gwx31_38
}
function gz$gwx31_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_39)return __WXML_GLOBAL__.ops_cached.$gwx31_39
__WXML_GLOBAL__.ops_cached.$gwx31_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([[2,'+'],[1,'c-item-shop '],[[2,'&&'],[[2,'==='],[[7],[3,'index']],[[7],[3,'selectIndex']]],[1,'c-item-shop-selected']]])
Z([[2,'==='],[[7],[3,'index']],[[7],[3,'selectIndex']]])
Z(z[3])
Z([[7],[3,'starName']])
Z([3,'item-shop-body'])
Z([[7],[3,'isStar']])
Z([[2,'&&'],[[7],[3,'shop']],[[6],[[7],[3,'shop']],[3,'shop_labels']]])
Z([[7],[3,'$compid__2583']])
Z([[2,'&&'],[[7],[3,'distanceWithUnit']],[[7],[3,'showDistance']]])
})(__WXML_GLOBAL__.ops_cached.$gwx31_39);return __WXML_GLOBAL__.ops_cached.$gwx31_39
}
function gz$gwx31_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_40)return __WXML_GLOBAL__.ops_cached.$gwx31_40
__WXML_GLOBAL__.ops_cached.$gwx31_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_40);return __WXML_GLOBAL__.ops_cached.$gwx31_40
}
function gz$gwx31_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_41)return __WXML_GLOBAL__.ops_cached.$gwx31_41
__WXML_GLOBAL__.ops_cached.$gwx31_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2579']])
Z([[7],[3,'noData']])
Z([[7],[3,'$compid__2580']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'loopArray911']])
Z([3,'$LS__temp9'])
Z([[6],[[7],[3,'item']],[3,'$compid__2578']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_41);return __WXML_GLOBAL__.ops_cached.$gwx31_41
}
function gz$gwx31_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_42)return __WXML_GLOBAL__.ops_cached.$gwx31_42
__WXML_GLOBAL__.ops_cached.$gwx31_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'labels']])
Z([3,'_anonIdx2'])
Z([3,'item'])
Z([[7],[3,'loopArray913']])
Z([3,'id'])
Z([[6],[[7],[3,'item']],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_42);return __WXML_GLOBAL__.ops_cached.$gwx31_42
}
function gz$gwx31_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_43)return __WXML_GLOBAL__.ops_cached.$gwx31_43
__WXML_GLOBAL__.ops_cached.$gwx31_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_43);return __WXML_GLOBAL__.ops_cached.$gwx31_43
}
function gz$gwx31_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_44)return __WXML_GLOBAL__.ops_cached.$gwx31_44
__WXML_GLOBAL__.ops_cached.$gwx31_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'p-select-shop'])
Z([[2,'&&'],[[6],[[7],[3,'state']],[3,'isExpand']],[[2,'!'],[[6],[[7],[3,'state']],[3,'searchShopModalVisible']]]])
Z([[7],[3,'$compid__3319']])
Z([[7],[3,'anonymousState__temp5']])
Z([[6],[[7],[3,'state']],[3,'scrollToIndex']])
Z([1,true])
Z([[7],[3,'anonymousState__temp4']])
Z([[2,'!=='],[[6],[[7],[3,'state']],[3,'shopList']],[1,undefined]])
Z([3,'index'])
Z([3,'shop'])
Z([[7],[3,'loopArray1208']])
Z([3,'$LS__temp7'])
Z([[6],[[7],[3,'shop']],[3,'$compid__3318']])
Z([[7],[3,'$compid__3320']])
Z([[7],[3,'showNoMore']])
Z([[6],[[7],[3,'state']],[3,'searchShopModalVisible']])
Z([[7],[3,'$compid__3321']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_44);return __WXML_GLOBAL__.ops_cached.$gwx31_44
}
function gz$gwx31_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_45)return __WXML_GLOBAL__.ops_cached.$gwx31_45
__WXML_GLOBAL__.ops_cached.$gwx31_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'handleTouchMove'])
Z([[2,'+'],[[2,'+'],[1,'address-alert-modal'],[1,'  ']],[[2,'?:'],[[7],[3,'show']],[1,'address-alert-z_show'],[1,'address-alert-z_dis']]])
Z([[2,'?:'],[[7],[3,'show']],[1,'auto'],[1,'none']])
Z([[7],[3,'showDistance']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_45);return __WXML_GLOBAL__.ops_cached.$gwx31_45
}
function gz$gwx31_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_46)return __WXML_GLOBAL__.ops_cached.$gwx31_46
__WXML_GLOBAL__.ops_cached.$gwx31_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2561']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_46);return __WXML_GLOBAL__.ops_cached.$gwx31_46
}
function gz$gwx31_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_47)return __WXML_GLOBAL__.ops_cached.$gwx31_47
__WXML_GLOBAL__.ops_cached.$gwx31_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_47);return __WXML_GLOBAL__.ops_cached.$gwx31_47
}
function gz$gwx31_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_48)return __WXML_GLOBAL__.ops_cached.$gwx31_48
__WXML_GLOBAL__.ops_cached.$gwx31_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'_anonIdx2'])
Z([3,'gItem'])
Z([[7],[3,'loopArray907']])
Z([3,'uniqueNo'])
Z([[6],[[7],[3,'gItem']],[3,'$compid__2565']])
Z([[7],[3,'isShowMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_48);return __WXML_GLOBAL__.ops_cached.$gwx31_48
}
function gz$gwx31_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_49)return __WXML_GLOBAL__.ops_cached.$gwx31_49
__WXML_GLOBAL__.ops_cached.$gwx31_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_49);return __WXML_GLOBAL__.ops_cached.$gwx31_49
}
function gz$gwx31_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_50)return __WXML_GLOBAL__.ops_cached.$gwx31_50
__WXML_GLOBAL__.ops_cached.$gwx31_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'mode-item-body'])
Z([[7],[3,'anonymousState__temp']])
Z([3,'mode-item-right'])
Z([[7],[3,'anonymousState__temp7']])
Z([3,'tag'])
Z([[7],[3,'anonymousState__temp8']])
Z([3,'$AF0'])
Z([3,'flex-align-center mode-value-region'])
Z([[7],[3,'anonymousState__temp9']])
Z([3,'value'])
Z([[7],[3,'showArrow']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_50);return __WXML_GLOBAL__.ops_cached.$gwx31_50
}
function gz$gwx31_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_51)return __WXML_GLOBAL__.ops_cached.$gwx31_51
__WXML_GLOBAL__.ops_cached.$gwx31_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_51);return __WXML_GLOBAL__.ops_cached.$gwx31_51
}
function gz$gwx31_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_52)return __WXML_GLOBAL__.ops_cached.$gwx31_52
__WXML_GLOBAL__.ops_cached.$gwx31_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2562']])
Z([[7],[3,'anonymousState__temp']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_52);return __WXML_GLOBAL__.ops_cached.$gwx31_52
}
function gz$gwx31_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_53)return __WXML_GLOBAL__.ops_cached.$gwx31_53
__WXML_GLOBAL__.ops_cached.$gwx31_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([[6],[[7],[3,'props']],[3,'content']])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'showSelementPayment']])
Z([[7],[3,'$compid__2566']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_53);return __WXML_GLOBAL__.ops_cached.$gwx31_53
}
function gz$gwx31_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_54)return __WXML_GLOBAL__.ops_cached.$gwx31_54
__WXML_GLOBAL__.ops_cached.$gwx31_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[7],[3,'$compid__2564']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_54);return __WXML_GLOBAL__.ops_cached.$gwx31_54
}
function gz$gwx31_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_55)return __WXML_GLOBAL__.ops_cached.$gwx31_55
__WXML_GLOBAL__.ops_cached.$gwx31_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'$AF0'])
Z([3,'c-heytea-pay-body'])
Z([3,'$AF1'])
Z([3,'c-put-box'])
Z([3,'heytea-pay-money-box'])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'wxPayment']])
Z([[7],[3,'$compid__2563']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_55);return __WXML_GLOBAL__.ops_cached.$gwx31_55
}
function gz$gwx31_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_56)return __WXML_GLOBAL__.ops_cached.$gwx31_56
__WXML_GLOBAL__.ops_cached.$gwx31_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'renderHeader'])
Z([[7],[3,'anonymousState__temp42']])
Z([3,'renderBody'])
Z([3,'settlement-body'])
Z([[7],[3,'$compid__3449']])
Z([[7],[3,'isShowBox']])
Z([3,'onPackingModalShow'])
Z([[2,'+'],[1,'settlement-bag-container '],[[2,'?:'],[[7],[3,'takeoutAddress']],[1,'settlement-bag-container-p'],[1,'']]])
Z([3,'sett-bag-left'])
Z([[7],[3,'isTakeaway']])
Z([[2,'!'],[[7],[3,'isTakeaway']]])
Z(z[10])
Z([[7],[3,'anonymousState__temp43']])
Z([[10],[[7],[3,'anonymousState__temp4']]])
Z([3,'renderGroupDiscount'])
Z([[2,'||'],[[7],[3,'isTablewareModalShow']],[[7],[3,'isPackingModalShow']]])
Z([[7],[3,'$compid__3450']])
Z([[7],[3,'isShowOption']])
Z([[7],[3,'$compid__3451']])
Z([[7],[3,'$compid__3452']])
Z([[7],[3,'$compid__3453']])
Z([3,'renderFooter'])
Z([[7],[3,'anonymousState__temp10']])
Z([[7],[3,'anonymousState__temp11']])
Z([[7],[3,'showPackingText']])
Z([3,'renderGropDiscountLine'])
Z(z[14])
Z([3,'handleShowDiscountModal'])
Z([3,'g-discount-box'])
Z([3,'g-discount-box-title-line'])
Z([[2,'&&'],[[7],[3,'chooseItem']],[[2,'>'],[[6],[[6],[[7],[3,'chooseItem']],[3,'subItems']],[3,'length']],[1,1]]])
Z([[2,'>'],[[6],[[7],[3,'discount']],[3,'length']],[1,1]])
Z([[7],[3,'showInitBestTip']])
Z([[7],[3,'chooseItem']])
Z([3,'_anonIdx2'])
Z([3,'e'])
Z([[7],[3,'loopArray1242']])
Z([3,'type'])
Z([[6],[[6],[[7],[3,'e']],[3,'$original']],[3,'choose']])
Z([[10],[[6],[[7],[3,'e']],[3,'$LS__temp17']]])
Z(z[25])
Z([[7],[3,'$taroCompReady']])
Z([3,'p-settlement'])
Z([[10],[[7],[3,'anonymousState__temp18']]])
Z(z[0])
Z([[10],[[7],[3,'anonymousState__temp19']]])
Z(z[2])
Z([[10],[[7],[3,'anonymousState__temp20']]])
Z(z[21])
Z([[7],[3,'showPackModal']])
Z([[7],[3,'$compid__3454']])
Z([[7],[3,'showWalletInputPop']])
Z([[7],[3,'$compid__3455']])
Z([[7],[3,'showPayConfirm']])
Z([[7],[3,'$compid__3456']])
Z([[7],[3,'$compid__3457']])
Z([[7],[3,'$compid__3458']])
Z([[7],[3,'$compid__3459']])
Z([[7],[3,'$compid__3460']])
Z([[7],[3,'discountListWithModal']])
Z([3,'i'])
Z(z[35])
Z([[7],[3,'loopArray1243']])
Z([3,'key'])
Z([3,'g-discount-s-box-item'])
Z([[6],[[7],[3,'e']],[3,'hasMultiple']])
Z([3,'$AF4'])
Z([[6],[[7],[3,'e']],[3,'$LS__temp33']])
Z([[6],[[7],[3,'e']],[3,'_$indexKey']])
Z([3,'this'])
Z([[6],[[6],[[7],[3,'e']],[3,'$original']],[3,'isBest']])
Z([3,'_anonIdx4'])
Z([3,'ele'])
Z([[6],[[7],[3,'e']],[3,'$AC__185']])
Z([[10],[[6],[[7],[3,'ele']],[3,'$LS__temp22']]])
Z(z[25])
Z([[2,'!'],[[6],[[7],[3,'e']],[3,'hasMultiple']]])
Z([3,'$AF5'])
Z([[6],[[7],[3,'e']],[3,'$LS__temp37']])
Z([[6],[[7],[3,'e']],[3,'_$indexKey2']])
Z(z[69])
Z(z[70])
})(__WXML_GLOBAL__.ops_cached.$gwx31_56);return __WXML_GLOBAL__.ops_cached.$gwx31_56
}
function gz$gwx31_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_57)return __WXML_GLOBAL__.ops_cached.$gwx31_57
__WXML_GLOBAL__.ops_cached.$gwx31_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'shopping-cart-page'])
Z([[7],[3,'anonymousState__temp']])
Z([[7],[3,'$compid__3285']])
})(__WXML_GLOBAL__.ops_cached.$gwx31_57);return __WXML_GLOBAL__.ops_cached.$gwx31_57
}
__WXML_GLOBAL__.ops_set.$gwx31=z;
__WXML_GLOBAL__.ops_init.$gwx31=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/group_meal/_group_meal/city_no_shop/index.wxml','./pages/group_meal/_group_meal/display/adder_subtracter.wxml','./pages/group_meal/_group_meal/display/header_wrapper.wxml','./pages/group_meal/_group_meal/display/shop_info_box.wxml','./pages/group_meal/_group_meal/display/shop_info_tips.wxml','./pages/group_meal/_group_meal/enterprise_shop_modal/index.wxml','./pages/group_meal/_group_meal/header_wrapper/header_image.wxml','./pages/group_meal/_group_meal/header_wrapper/index.wxml','./pages/group_meal/_group_meal/location_access_allow/index.wxml','./pages/group_meal/_group_meal/product_detail/comment_score.wxml','./pages/group_meal/_group_meal/product_detail/product_comment.wxml','./pages/group_meal/_group_meal/product_detail/product_detail.wxml','./pages/group_meal/_group_meal/product_detail/product_detail_base.wxml','./pages/group_meal/_group_meal/product_detail_v3/network_error.wxml','./pages/group_meal/_group_meal/product_detail_v3/product_detail.wxml','./pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml','./pages/group_meal/_group_meal/product_list/ads.wxml','./pages/group_meal/_group_meal/product_list/menu.wxml','./pages/group_meal/_group_meal/product_list/product_item.wxml','./pages/group_meal/_group_meal/product_list/product_item_wrapper.wxml','./pages/group_meal/_group_meal/product_list/product_list.wxml','./pages/group_meal/_group_meal/product_list_gray/ads.wxml','./pages/group_meal/_group_meal/product_list_gray/menu.wxml','./pages/group_meal/_group_meal/product_list_gray/product_item.wxml','./pages/group_meal/_group_meal/product_list_gray/product_item_wrapper.wxml','./pages/group_meal/_group_meal/product_list_gray/product_list.wxml','./pages/group_meal/_group_meal/search/index.wxml','./pages/group_meal/_group_meal/search/search_list.wxml','./pages/group_meal/_group_meal/shop_info_pop/index.wxml','./pages/group_meal/_group_meal/shop_state/index.wxml','./pages/group_meal/_group_meal/shopping_bag/heytea_item.wxml','./pages/group_meal/_group_meal/shopping_bag/shopping_bag_base.wxml','./pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail.wxml','./pages/group_meal/activity/_appointment_modal/index.wxml','./pages/group_meal/activity/index.wxml','./pages/group_meal/banner/index.wxml','./pages/group_meal/index.wxml','./pages/group_meal/select_shop/_shop/item_search_shop.wxml','./pages/group_meal/select_shop/_shop/item_shop.wxml','./pages/group_meal/select_shop/_shop/no_more.wxml','./pages/group_meal/select_shop/_shop/search_shop_modal.wxml','./pages/group_meal/select_shop/_shop/shop_label.wxml','./pages/group_meal/select_shop/_shop/shop_skeleton.wxml','./pages/group_meal/select_shop/index.wxml','./pages/group_meal/settlement/_settlement/address_alert_confirm/address_alert_confirm.wxml','./pages/group_meal/settlement/_settlement/datetime_modal.wxml','./pages/group_meal/settlement/_settlement/enterprise_discount/index.wxml','./pages/group_meal/settlement/_settlement/goods_list.wxml','./pages/group_meal/settlement/_settlement/item_goods.wxml','./pages/group_meal/settlement/_settlement/mode_item/index.wxml','./pages/group_meal/settlement/_settlement/pack_modal/index.wxml','./pages/group_meal/settlement/_settlement/payconfirm_modal/index.wxml','./pages/group_meal/settlement/_settlement/payment_way/payment_way.wxml','./pages/group_meal/settlement/_settlement/payment_way/select_payment.wxml','./pages/group_meal/settlement/_settlement/wallet_pop/index.wxml','./pages/group_meal/settlement/index.wxml','./pages/group_meal/shopping_cart/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx31_1()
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
var z=gz$gwx31_2()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_n('view')
_rz(z,fE,'class',1,e,s,gg)
var hG=_mz(z,'view',['catchtap',2,'class',1,'hoverClass',2,'hoverStayTime',3],[],e,s,gg)
var oH=_n('heytea-image')
_rz(z,oH,'compid',6,e,s,gg)
_(hG,oH)
_(fE,hG)
var cI=_v()
_(fE,cI)
if(_oz(z,7,e,s,gg)){cI.wxVkey=1
}
else{cI.wxVkey=2
var oJ=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,10,e,s,gg)){lK.wxVkey=1
}
lK.wxXCkey=1
_(cI,oJ)
}
cI.wxXCkey=1
var cF=_v()
_(fE,cF)
if(_oz(z,11,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(oD,fE)
}
oD.wxXCkey=1
oD.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx31_3()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
var eN=_n('slot')
_(tM,eN)
}
tM.wxXCkey=1
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx31_4()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
var xQ=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',3,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,4,e,s,gg)){cT.wxVkey=1
}
var hU=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,7,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
_(fS,hU)
cT.wxXCkey=1
_(xQ,fS)
var oR=_v()
_(xQ,oR)
if(_oz(z,8,e,s,gg)){oR.wxVkey=1
var cW=_n('shop-info-tips')
_rz(z,cW,'compid',9,e,s,gg)
_(oR,cW)
}
oR.wxXCkey=1
oR.wxXCkey=3
_(oP,xQ)
}
oP.wxXCkey=1
oP.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx31_5()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx31_6()
var t1=_v()
_(r,t1)
if(_oz(z,0,e,s,gg)){t1.wxVkey=1
var e2=_n('ht-modal')
_rz(z,e2,'compid',1,e,s,gg)
_(t1,e2)
}
t1.wxXCkey=1
t1.wxXCkey=3
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx31_7()
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx31_8()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
var f7=_n('header-custom-wrapper')
_rz(z,f7,'compid',1,e,s,gg)
_(o6,f7)
}
o6.wxXCkey=1
o6.wxXCkey=3
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx31_9()
var h9=_v()
_(r,h9)
if(_oz(z,0,e,s,gg)){h9.wxVkey=1
}
h9.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx31_10()
var cAB=_v()
_(r,cAB)
if(_oz(z,0,e,s,gg)){cAB.wxVkey=1
}
cAB.wxXCkey=1
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx31_11()
var lCB=_v()
_(r,lCB)
if(_oz(z,0,e,s,gg)){lCB.wxVkey=1
var aDB=_v()
_(lCB,aDB)
if(_oz(z,1,e,s,gg)){aDB.wxVkey=1
}
else{aDB.wxVkey=2
var tEB=_n('view')
_rz(z,tEB,'class',2,e,s,gg)
var oHB=_v()
_(tEB,oHB)
if(_oz(z,3,e,s,gg)){oHB.wxVkey=1
var xIB=_n('rotate-view')
_rz(z,xIB,'compid',4,e,s,gg)
_(oHB,xIB)
}
else{oHB.wxVkey=2
}
oHB.wxXCkey=1
oHB.wxXCkey=3
var eFB=_v()
_(tEB,eFB)
if(_oz(z,5,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,6,e,s,gg)){bGB.wxVkey=1
var oJB=_v()
_(bGB,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_n('view')
_rz(z,oPB,'class',11,hMB,cLB,gg)
var tSB=_n('comment-score')
_rz(z,tSB,'compid',12,hMB,cLB,gg)
_(oPB,tSB)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,13,hMB,cLB,gg)){lQB.wxVkey=1
}
var aRB=_v()
_(oPB,aRB)
if(_oz(z,14,hMB,cLB,gg)){aRB.wxVkey=1
var eTB=_v()
_(aRB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_v()
_(oXB,cZB)
if(_oz(z,19,xWB,oVB,gg)){cZB.wxVkey=1
}
cZB.wxXCkey=1
return oXB
}
eTB.wxXCkey=2
_2z(z,17,bUB,hMB,cLB,gg,eTB,'childItem','childIndex','$LS__temp25')
}
lQB.wxXCkey=1
aRB.wxXCkey=1
_(oNB,oPB)
return oNB
}
oJB.wxXCkey=4
_2z(z,9,fKB,e,s,gg,oJB,'item','index','$LS__temp7')
}
eFB.wxXCkey=1
bGB.wxXCkey=1
bGB.wxXCkey=3
_(aDB,tEB)
}
aDB.wxXCkey=1
aDB.wxXCkey=3
}
lCB.wxXCkey=1
lCB.wxXCkey=3
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx31_12()
var o2B=_v()
_(r,o2B)
if(_oz(z,0,e,s,gg)){o2B.wxVkey=1
var c3B=_mz(z,'view',['class',1,'pointerEvents',1,'style',2],[],e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,4,e,s,gg)){o4B.wxVkey=1
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,5,e,s,gg)){l5B.wxVkey=1
var a6B=_n('product-detail-base')
_rz(z,a6B,'compid',6,e,s,gg)
_(l5B,a6B)
}
o4B.wxXCkey=1
l5B.wxXCkey=1
l5B.wxXCkey=3
_(o2B,c3B)
}
o2B.wxXCkey=1
o2B.wxXCkey=3
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
d_[x[12]]["renderBottomFromMenu"]=function(e,s,r,gg){
var z=gz$gwx31_13()
var b=x[12]+':renderBottomFromMenu'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,43,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtouchmove',44,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',46,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',47,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,48,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,49,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(oD,fE)
var oH=_n('adder-subtracter')
_rz(z,oH,'compid',50,e,s,gg)
_(oD,oH)
_(xC,oD)
var cI=_v()
_(xC,cI)
var oJ=_oz(z,52,e,s,gg)
var lK=_gd(x[12],oJ,e_,d_)
if(lK){
var aL=_1z(z,51,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[12],1,4811)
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
d_[x[12]]["renderBottomFromCombo"]=function(e,s,r,gg){
var z=gz$gwx31_13()
var b=x[12]+':renderBottomFromCombo'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtouchmove',54,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,56,e,s,gg)){xC.wxVkey=1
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
d_[x[12]]["renderAddToBagView"]=function(e,s,r,gg){
var z=gz$gwx31_13()
var b=x[12]+':renderAddToBagView'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["renderImagesList"]=function(e,s,r,gg){
var z=gz$gwx31_13()
var b=x[12]+':renderImagesList'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["renderImagesListRn"]=function(e,s,r,gg){
var z=gz$gwx31_13()
var b=x[12]+':renderImagesListRn'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["renderProductGallery"]=function(e,s,r,gg){
var z=gz$gwx31_13()
var b=x[12]+':renderProductGallery'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,61,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_mz(z,'swiper',['autoplay',62,'bindchange',1,'class',2,'current',3,'indicatorDots',4,'style',5],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,68,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[12]]["renderBagProductList"]=function(e,s,r,gg){
var z=gz$gwx31_13()
var b=x[12]+':renderBagProductList'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[12]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,70,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'view',['bindtap',75,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'data-eid',4,'data-materialsquantity',5,'data-uid',6,'hoverClass',7,'hoverStayTime',8],[],cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,84,cF,fE,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,85,cF,fE,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,73,oD,e,s,gg,xC,'item','__index8','e_id')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m12=function(e,s,r,gg){
var z=gz$gwx31_13()
var e8B=_v()
_(r,e8B)
if(_oz(z,0,e,s,gg)){e8B.wxVkey=1
var b9B=_n('animated-view')
_rz(z,b9B,'compid',1,e,s,gg)
var o0B=_n('view')
_rz(z,o0B,'class',2,e,s,gg)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,3,e,s,gg)){xAC.wxVkey=1
var oBC=_v()
_(xAC,oBC)
var fCC=_oz(z,5,e,s,gg)
var cDC=_gd(x[12],fCC,e_,d_)
if(cDC){
var hEC=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oBC.wxXCkey=3
cDC(hEC,hEC,oBC,gg)
gg.f=cur_globalf
}
else _w(fCC,x[12],1,302)
}
else{xAC.wxVkey=2
}
xAC.wxXCkey=1
var oFC=_mz(z,'scroll-view',['class',6,'scrollY',1,'style',2],[],e,s,gg)
var oHC=_n('view')
_rz(z,oHC,'class',9,e,s,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,10,e,s,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(oHC,aJC)
if(_oz(z,11,e,s,gg)){aJC.wxVkey=1
}
lIC.wxXCkey=1
aJC.wxXCkey=1
_(oFC,oHC)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,12,e,s,gg)){cGC.wxVkey=1
}
var tKC=_v()
_(oFC,tKC)
var eLC=function(oNC,bMC,xOC,gg){
var fQC=_n('view')
_rz(z,fQC,'class',17,oNC,bMC,gg)
var cRC=_n('view')
_rz(z,cRC,'class',18,oNC,bMC,gg)
var hSC=_v()
_(cRC,hSC)
if(_oz(z,19,oNC,bMC,gg)){hSC.wxVkey=1
}
var oTC=_v()
_(cRC,oTC)
if(_oz(z,20,oNC,bMC,gg)){oTC.wxVkey=1
}
hSC.wxXCkey=1
oTC.wxXCkey=1
_(fQC,cRC)
var cUC=_v()
_(fQC,cUC)
var oVC=function(aXC,lWC,tYC,gg){
var b1C=_mz(z,'view',['bindtap',25,'class',1,'data-e-tap-a-a',2,'data-e-tap-a-b',3,'data-e-tap-so',4,'hoverClass',5,'hoverStayTime',6],[],aXC,lWC,gg)
var o2C=_v()
_(b1C,o2C)
if(_oz(z,32,aXC,lWC,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(b1C,x3C)
if(_oz(z,33,aXC,lWC,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
_(tYC,b1C)
return tYC
}
cUC.wxXCkey=2
_2z(z,23,oVC,oNC,bMC,gg,cUC,'val','index','key')
_(xOC,fQC)
return xOC
}
tKC.wxXCkey=2
_2z(z,15,eLC,e,s,gg,tKC,'accessory','_anonIdx4','$LS__temp15')
var o4C=_n('product-comment')
_rz(z,o4C,'compid',34,e,s,gg)
_(oFC,o4C)
cGC.wxXCkey=1
_(o0B,oFC)
var f5C=_v()
_(o0B,f5C)
if(_oz(z,35,e,s,gg)){f5C.wxVkey=1
var c6C=_v()
_(f5C,c6C)
var h7C=_oz(z,37,e,s,gg)
var o8C=_gd(x[12],h7C,e_,d_)
if(o8C){
var c9C=_1z(z,36,e,s,gg) || {}
var cur_globalf=gg.f
c6C.wxXCkey=3
o8C(c9C,c9C,c6C,gg)
gg.f=cur_globalf
}
else _w(h7C,x[12],1,3216)
}
else{f5C.wxVkey=2
var o0C=_v()
_(f5C,o0C)
var lAD=_oz(z,39,e,s,gg)
var aBD=_gd(x[12],lAD,e_,d_)
if(aBD){
var tCD=_1z(z,38,e,s,gg) || {}
var cur_globalf=gg.f
o0C.wxXCkey=3
aBD(tCD,tCD,o0C,gg)
gg.f=cur_globalf
}
else _w(lAD,x[12],1,3322)
}
f5C.wxXCkey=1
var eDD=_n('animated-view')
_rz(z,eDD,'compid',40,e,s,gg)
_(o0B,eDD)
_(b9B,o0B)
var bED=_n('adapter-xr-empty')
_rz(z,bED,'compid',41,e,s,gg)
_(b9B,bED)
_(e8B,b9B)
}
e8B.wxXCkey=1
e8B.wxXCkey=3
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx31_14()
var xGD=_v()
_(r,xGD)
if(_oz(z,0,e,s,gg)){xGD.wxVkey=1
}
xGD.wxXCkey=1
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx31_15()
var fID=_v()
_(r,fID)
if(_oz(z,0,e,s,gg)){fID.wxVkey=1
var cJD=_mz(z,'view',['class',1,'pointerEvents',1,'style',2],[],e,s,gg)
var hKD=_v()
_(cJD,hKD)
if(_oz(z,4,e,s,gg)){hKD.wxVkey=1
}
var oLD=_v()
_(cJD,oLD)
if(_oz(z,5,e,s,gg)){oLD.wxVkey=1
var cMD=_n('product-detail-base')
_rz(z,cMD,'compid',6,e,s,gg)
_(oLD,cMD)
}
hKD.wxXCkey=1
oLD.wxXCkey=1
oLD.wxXCkey=3
_(fID,cJD)
}
fID.wxXCkey=1
fID.wxXCkey=3
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
d_[x[15]]["renderBottomFromMenu"]=function(e,s,r,gg){
var z=gz$gwx31_16()
var b=x[15]+':renderBottomFromMenu'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,44,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catchtouchmove',45,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',47,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',48,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,49,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,50,e,s,gg)){hG.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
_(oD,fE)
var oH=_n('adder-subtracter')
_rz(z,oH,'compid',51,e,s,gg)
_(oD,oH)
_(xC,oD)
var cI=_v()
_(xC,cI)
var oJ=_oz(z,53,e,s,gg)
var lK=_gd(x[15],oJ,e_,d_)
if(lK){
var aL=_1z(z,52,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[15],1,4882)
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
d_[x[15]]["renderBottomFromCombo"]=function(e,s,r,gg){
var z=gz$gwx31_16()
var b=x[15]+':renderBottomFromCombo'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtouchmove',55,'class',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,57,e,s,gg)){xC.wxVkey=1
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
d_[x[15]]["renderAddToBagView"]=function(e,s,r,gg){
var z=gz$gwx31_16()
var b=x[15]+':renderAddToBagView'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[15]]["renderImagesList"]=function(e,s,r,gg){
var z=gz$gwx31_16()
var b=x[15]+':renderImagesList'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[15]]["renderImagesListRn"]=function(e,s,r,gg){
var z=gz$gwx31_16()
var b=x[15]+':renderImagesListRn'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[15]]["renderProductGallery"]=function(e,s,r,gg){
var z=gz$gwx31_16()
var b=x[15]+':renderProductGallery'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,62,e,s,gg)){oB.wxVkey=1
}
else{oB.wxVkey=2
var xC=_mz(z,'swiper',['autoplay',63,'bindchange',1,'class',2,'current',3,'indicatorDots',4,'style',5],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,69,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[15]]["renderBagProductList"]=function(e,s,r,gg){
var z=gz$gwx31_16()
var b=x[15]+':renderBagProductList'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml"],"",1)
if(p_[b]){_wl(b,x[15]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,71,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'view',['bindtap',76,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'data-eid',4,'data-materialsquantity',5,'data-uid',6,'hoverClass',7,'hoverStayTime',8],[],cF,fE,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,85,cF,fE,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,86,cF,fE,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=2
_2z(z,74,oD,e,s,gg,xC,'item','__index8','e_id')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m15=function(e,s,r,gg){
var z=gz$gwx31_16()
var lOD=_v()
_(r,lOD)
if(_oz(z,0,e,s,gg)){lOD.wxVkey=1
var aPD=_n('animated-view')
_rz(z,aPD,'compid',1,e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,2,e,s,gg)){tQD.wxVkey=1
var eRD=_n('net-work-error')
_rz(z,eRD,'compid',3,e,s,gg)
_(tQD,eRD)
}
else{tQD.wxVkey=2
var bSD=_n('view')
_rz(z,bSD,'class',4,e,s,gg)
var oTD=_v()
_(bSD,oTD)
if(_oz(z,5,e,s,gg)){oTD.wxVkey=1
var xUD=_v()
_(oTD,xUD)
var oVD=_oz(z,7,e,s,gg)
var fWD=_gd(x[15],oVD,e_,d_)
if(fWD){
var cXD=_1z(z,6,e,s,gg) || {}
var cur_globalf=gg.f
xUD.wxXCkey=3
fWD(cXD,cXD,xUD,gg)
gg.f=cur_globalf
}
else _w(oVD,x[15],1,419)
}
else{oTD.wxVkey=2
}
oTD.wxXCkey=1
var hYD=_mz(z,'scroll-view',['class',8,'scrollY',1,'style',2],[],e,s,gg)
var c1D=_n('view')
_rz(z,c1D,'class',11,e,s,gg)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,12,e,s,gg)){o2D.wxVkey=1
}
var l3D=_v()
_(c1D,l3D)
if(_oz(z,13,e,s,gg)){l3D.wxVkey=1
}
o2D.wxXCkey=1
l3D.wxXCkey=1
_(hYD,c1D)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,14,e,s,gg)){oZD.wxVkey=1
}
var a4D=_v()
_(hYD,a4D)
var t5D=function(b7D,e6D,o8D,gg){
var o0D=_n('view')
_rz(z,o0D,'class',19,b7D,e6D,gg)
var fAE=_n('view')
_rz(z,fAE,'class',20,b7D,e6D,gg)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,21,b7D,e6D,gg)){cBE.wxVkey=1
}
var hCE=_v()
_(fAE,hCE)
if(_oz(z,22,b7D,e6D,gg)){hCE.wxVkey=1
}
cBE.wxXCkey=1
hCE.wxXCkey=1
_(o0D,fAE)
var oDE=_v()
_(o0D,oDE)
var cEE=function(lGE,oFE,aHE,gg){
var eJE=_mz(z,'view',['bindtap',27,'class',1,'data-e-tap-a-a',2,'data-e-tap-a-b',3,'data-e-tap-so',4,'hoverClass',5,'hoverStayTime',6],[],lGE,oFE,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,34,lGE,oFE,gg)){bKE.wxVkey=1
}
var oLE=_v()
_(eJE,oLE)
if(_oz(z,35,lGE,oFE,gg)){oLE.wxVkey=1
}
bKE.wxXCkey=1
oLE.wxXCkey=1
_(aHE,eJE)
return aHE
}
oDE.wxXCkey=2
_2z(z,25,cEE,b7D,e6D,gg,oDE,'val','index','key')
_(o8D,o0D)
return o8D
}
a4D.wxXCkey=2
_2z(z,17,t5D,e,s,gg,a4D,'accessory','_anonIdx4','$LS__temp15')
oZD.wxXCkey=1
_(bSD,hYD)
var xME=_v()
_(bSD,xME)
if(_oz(z,36,e,s,gg)){xME.wxVkey=1
var oNE=_v()
_(xME,oNE)
var fOE=_oz(z,38,e,s,gg)
var cPE=_gd(x[15],fOE,e_,d_)
if(cPE){
var hQE=_1z(z,37,e,s,gg) || {}
var cur_globalf=gg.f
oNE.wxXCkey=3
cPE(hQE,hQE,oNE,gg)
gg.f=cur_globalf
}
else _w(fOE,x[15],1,3271)
}
else{xME.wxVkey=2
var oRE=_v()
_(xME,oRE)
var cSE=_oz(z,40,e,s,gg)
var oTE=_gd(x[15],cSE,e_,d_)
if(oTE){
var lUE=_1z(z,39,e,s,gg) || {}
var cur_globalf=gg.f
oRE.wxXCkey=3
oTE(lUE,lUE,oRE,gg)
gg.f=cur_globalf
}
else _w(cSE,x[15],1,3377)
}
xME.wxXCkey=1
var aVE=_n('animated-view')
_rz(z,aVE,'compid',41,e,s,gg)
_(bSD,aVE)
_(tQD,bSD)
}
tQD.wxXCkey=1
tQD.wxXCkey=3
tQD.wxXCkey=3
var tWE=_n('adapter-xr-empty')
_rz(z,tWE,'compid',42,e,s,gg)
_(aPD,tWE)
_(lOD,aPD)
}
lOD.wxXCkey=1
lOD.wxXCkey=3
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx31_17()
var bYE=_v()
_(r,bYE)
if(_oz(z,0,e,s,gg)){bYE.wxVkey=1
var oZE=_v()
_(bYE,oZE)
if(_oz(z,1,e,s,gg)){oZE.wxVkey=1
}
oZE.wxXCkey=1
}
bYE.wxXCkey=1
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
d_[x[17]]["renderCategoryLabel"]=function(e,s,r,gg){
var z=gz$gwx31_18()
var b=x[17]+':renderCategoryLabel'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_list/menu.wxml"],"",1)
if(p_[b]){_wl(b,x[17]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m17=function(e,s,r,gg){
var z=gz$gwx31_18()
var o2E=_v()
_(r,o2E)
if(_oz(z,0,e,s,gg)){o2E.wxVkey=1
var f3E=_mz(z,'scroll-view',['bindscroll',1,'bindtouchstart',1,'class',2,'scrollIntoView',3,'scrollWithAnimation',4,'scrollY',5,'style',6],[],e,s,gg)
var c4E=_v()
_(f3E,c4E)
var h5E=function(c7E,o6E,o8E,gg){
var a0E=_mz(z,'view',['bindtap',12,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'style',4],[],c7E,o6E,gg)
var bCF=_v()
_(a0E,bCF)
var oDF=_oz(z,18,c7E,o6E,gg)
var xEF=_gd(x[17],oDF,e_,d_)
if(xEF){
var oFF=_1z(z,17,c7E,o6E,gg) || {}
var cur_globalf=gg.f
bCF.wxXCkey=3
xEF(oFF,oFF,bCF,gg)
gg.f=cur_globalf
}
else _w(oDF,x[17],1,585)
var tAF=_v()
_(a0E,tAF)
if(_oz(z,19,c7E,o6E,gg)){tAF.wxVkey=1
}
var eBF=_v()
_(a0E,eBF)
if(_oz(z,20,c7E,o6E,gg)){eBF.wxVkey=1
}
tAF.wxXCkey=1
eBF.wxXCkey=1
_(o8E,a0E)
return o8E
}
c4E.wxXCkey=2
_2z(z,10,h5E,e,s,gg,c4E,'item','index','key')
_(o2E,f3E)
}
o2E.wxXCkey=1
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx31_19()
var cHF=_v()
_(r,cHF)
if(_oz(z,0,e,s,gg)){cHF.wxVkey=1
var hIF=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var oJF=_n('view')
_rz(z,oJF,'class',3,e,s,gg)
var tOF=_n('view')
_rz(z,tOF,'class',4,e,s,gg)
var ePF=_v()
_(tOF,ePF)
if(_oz(z,5,e,s,gg)){ePF.wxVkey=1
}
var bQF=_v()
_(tOF,bQF)
if(_oz(z,6,e,s,gg)){bQF.wxVkey=1
}
ePF.wxXCkey=1
bQF.wxXCkey=1
_(oJF,tOF)
var cKF=_v()
_(oJF,cKF)
if(_oz(z,7,e,s,gg)){cKF.wxVkey=1
}
var oRF=_n('view')
_rz(z,oRF,'class',8,e,s,gg)
var cVF=_n('view')
_rz(z,cVF,'class',9,e,s,gg)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,10,e,s,gg)){hWF.wxVkey=1
}
var oXF=_v()
_(cVF,oXF)
if(_oz(z,11,e,s,gg)){oXF.wxVkey=1
}
var cYF=_v()
_(cVF,cYF)
if(_oz(z,12,e,s,gg)){cYF.wxVkey=1
}
hWF.wxXCkey=1
oXF.wxXCkey=1
cYF.wxXCkey=1
_(oRF,cVF)
var xSF=_v()
_(oRF,xSF)
if(_oz(z,13,e,s,gg)){xSF.wxVkey=1
var oZF=_n('adder-subtracter')
_rz(z,oZF,'compid',14,e,s,gg)
_(xSF,oZF)
}
var oTF=_v()
_(oRF,oTF)
if(_oz(z,15,e,s,gg)){oTF.wxVkey=1
var l1F=_mz(z,'view',['catchtap',16,'class',1,'hoverClass',2,'hoverStayTime',3],[],e,s,gg)
var a2F=_v()
_(l1F,a2F)
if(_oz(z,20,e,s,gg)){a2F.wxVkey=1
}
a2F.wxXCkey=1
_(oTF,l1F)
}
var fUF=_v()
_(oRF,fUF)
if(_oz(z,21,e,s,gg)){fUF.wxVkey=1
}
xSF.wxXCkey=1
xSF.wxXCkey=3
oTF.wxXCkey=1
fUF.wxXCkey=1
_(oJF,oRF)
var oLF=_v()
_(oJF,oLF)
if(_oz(z,22,e,s,gg)){oLF.wxVkey=1
}
var lMF=_v()
_(oJF,lMF)
if(_oz(z,23,e,s,gg)){lMF.wxVkey=1
}
var aNF=_v()
_(oJF,aNF)
if(_oz(z,24,e,s,gg)){aNF.wxVkey=1
var t3F=_v()
_(aNF,t3F)
if(_oz(z,25,e,s,gg)){t3F.wxVkey=1
}
t3F.wxXCkey=1
}
cKF.wxXCkey=1
oLF.wxXCkey=1
lMF.wxXCkey=1
aNF.wxXCkey=1
_(hIF,oJF)
_(cHF,hIF)
}
cHF.wxXCkey=1
cHF.wxXCkey=3
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx31_20()
var b5F=_v()
_(r,b5F)
if(_oz(z,0,e,s,gg)){b5F.wxVkey=1
var o6F=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var c0F=_n('view')
_rz(z,c0F,'class',3,e,s,gg)
var hAG=_v()
_(c0F,hAG)
if(_oz(z,4,e,s,gg)){hAG.wxVkey=1
}
var oBG=_v()
_(c0F,oBG)
if(_oz(z,5,e,s,gg)){oBG.wxVkey=1
}
hAG.wxXCkey=1
oBG.wxXCkey=1
_(o6F,c0F)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,6,e,s,gg)){x7F.wxVkey=1
var cCG=_v()
_(x7F,cCG)
var oDG=function(aFG,lEG,tGG,gg){
var bIG=_mz(z,'view',['class',11,'id',1],[],aFG,lEG,gg)
var xKG=_n('product-item')
_rz(z,xKG,'compid',13,aFG,lEG,gg)
_(bIG,xKG)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,15,aFG,lEG,gg)){oJG.wxVkey=1
}
oJG.wxXCkey=1
_(tGG,bIG)
return tGG
}
cCG.wxXCkey=4
_2z(z,9,oDG,e,s,gg,cCG,'item','productIndex','$LS__temp2')
}
var o8F=_v()
_(o6F,o8F)
if(_oz(z,16,e,s,gg)){o8F.wxVkey=1
var oLG=_v()
_(o8F,oLG)
var fMG=function(hOG,cNG,oPG,gg){
var oRG=_n('product-item')
_rz(z,oRG,'compid',21,hOG,cNG,gg)
_(oPG,oRG)
return oPG
}
oLG.wxXCkey=4
_2z(z,19,fMG,e,s,gg,oLG,'sItem','productIndex','$LS__temp4')
}
var f9F=_v()
_(o6F,f9F)
if(_oz(z,23,e,s,gg)){f9F.wxVkey=1
var lSG=_mz(z,'view',['bindtap',24,'class',1,'hoverClass',2],[],e,s,gg)
var aTG=_v()
_(lSG,aTG)
if(_oz(z,27,e,s,gg)){aTG.wxVkey=1
}
var tUG=_v()
_(lSG,tUG)
if(_oz(z,28,e,s,gg)){tUG.wxVkey=1
}
aTG.wxXCkey=1
tUG.wxXCkey=1
_(f9F,lSG)
}
x7F.wxXCkey=1
x7F.wxXCkey=3
o8F.wxXCkey=1
o8F.wxXCkey=3
f9F.wxXCkey=1
_(b5F,o6F)
}
b5F.wxXCkey=1
b5F.wxXCkey=3
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx31_21()
var bWG=_v()
_(r,bWG)
if(_oz(z,0,e,s,gg)){bWG.wxVkey=1
var oXG=_n('view')
_rz(z,oXG,'class',1,e,s,gg)
var xYG=_n('menu')
_rz(z,xYG,'compid',2,e,s,gg)
_(oXG,xYG)
var oZG=_mz(z,'scroll-view',['bindscroll',3,'class',1,'id',2,'scrollAnimationDuration',3,'scrollIntoView',4,'scrollWithAnimation',5,'scrollY',6,'style',7],[],e,s,gg)
var f1G=_mz(z,'ads',['compid',11,'id',1],[],e,s,gg)
_(oZG,f1G)
var c2G=_v()
_(oZG,c2G)
var h3G=function(c5G,o4G,o6G,gg){
var a8G=_mz(z,'product-item-wrapper',['compid',17,'data-category-id',1,'id',2],[],c5G,o4G,gg)
_(o6G,a8G)
return o6G
}
c2G.wxXCkey=4
_2z(z,15,h3G,e,s,gg,c2G,'category','idx','$LS__temp5')
_(oXG,oZG)
_(bWG,oXG)
}
bWG.wxXCkey=1
bWG.wxXCkey=3
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx31_22()
var e0G=_v()
_(r,e0G)
if(_oz(z,0,e,s,gg)){e0G.wxVkey=1
var bAH=_v()
_(e0G,bAH)
if(_oz(z,1,e,s,gg)){bAH.wxVkey=1
}
bAH.wxXCkey=1
}
e0G.wxXCkey=1
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
d_[x[22]]["renderCategoryLabel"]=function(e,s,r,gg){
var z=gz$gwx31_23()
var b=x[22]+':renderCategoryLabel'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/product_list_gray/menu.wxml"],"",1)
if(p_[b]){_wl(b,x[22]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m22=function(e,s,r,gg){
var z=gz$gwx31_23()
var xCH=_v()
_(r,xCH)
if(_oz(z,0,e,s,gg)){xCH.wxVkey=1
var oDH=_mz(z,'scroll-view',['bindscroll',1,'bindtouchstart',1,'class',2,'scrollIntoView',3,'scrollWithAnimation',4,'scrollY',5,'style',6],[],e,s,gg)
var fEH=_v()
_(oDH,fEH)
var cFH=function(oHH,hGH,cIH,gg){
var lKH=_mz(z,'view',['bindtap',12,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'style',4],[],oHH,hGH,gg)
var eNH=_v()
_(lKH,eNH)
var bOH=_oz(z,18,oHH,hGH,gg)
var oPH=_gd(x[22],bOH,e_,d_)
if(oPH){
var xQH=_1z(z,17,oHH,hGH,gg) || {}
var cur_globalf=gg.f
eNH.wxXCkey=3
oPH(xQH,xQH,eNH,gg)
gg.f=cur_globalf
}
else _w(bOH,x[22],1,585)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,19,oHH,hGH,gg)){aLH.wxVkey=1
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,20,oHH,hGH,gg)){tMH.wxVkey=1
}
aLH.wxXCkey=1
tMH.wxXCkey=1
_(cIH,lKH)
return cIH
}
fEH.wxXCkey=2
_2z(z,10,cFH,e,s,gg,fEH,'item','index','key')
_(xCH,oDH)
}
xCH.wxXCkey=1
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx31_24()
var fSH=_v()
_(r,fSH)
if(_oz(z,0,e,s,gg)){fSH.wxVkey=1
var cTH=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var hUH=_n('view')
_rz(z,hUH,'class',3,e,s,gg)
var cWH=_n('view')
_rz(z,cWH,'class',4,e,s,gg)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,5,e,s,gg)){oXH.wxVkey=1
}
var lYH=_v()
_(cWH,lYH)
if(_oz(z,6,e,s,gg)){lYH.wxVkey=1
}
oXH.wxXCkey=1
lYH.wxXCkey=1
_(hUH,cWH)
var oVH=_v()
_(hUH,oVH)
if(_oz(z,7,e,s,gg)){oVH.wxVkey=1
}
var aZH=_n('view')
_rz(z,aZH,'class',8,e,s,gg)
var o4H=_n('view')
_rz(z,o4H,'class',9,e,s,gg)
var x5H=_v()
_(o4H,x5H)
if(_oz(z,10,e,s,gg)){x5H.wxVkey=1
}
var o6H=_v()
_(o4H,o6H)
if(_oz(z,11,e,s,gg)){o6H.wxVkey=1
}
var f7H=_v()
_(o4H,f7H)
if(_oz(z,12,e,s,gg)){f7H.wxVkey=1
}
x5H.wxXCkey=1
o6H.wxXCkey=1
f7H.wxXCkey=1
_(aZH,o4H)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,13,e,s,gg)){t1H.wxVkey=1
var c8H=_n('adder-subtracter')
_rz(z,c8H,'compid',14,e,s,gg)
_(t1H,c8H)
}
var e2H=_v()
_(aZH,e2H)
if(_oz(z,15,e,s,gg)){e2H.wxVkey=1
var h9H=_mz(z,'view',['catchtap',16,'class',1,'hoverClass',2,'hoverStayTime',3],[],e,s,gg)
var o0H=_v()
_(h9H,o0H)
if(_oz(z,20,e,s,gg)){o0H.wxVkey=1
}
o0H.wxXCkey=1
_(e2H,h9H)
}
var b3H=_v()
_(aZH,b3H)
if(_oz(z,21,e,s,gg)){b3H.wxVkey=1
}
t1H.wxXCkey=1
t1H.wxXCkey=3
e2H.wxXCkey=1
b3H.wxXCkey=1
_(hUH,aZH)
oVH.wxXCkey=1
_(cTH,hUH)
_(fSH,cTH)
}
fSH.wxXCkey=1
fSH.wxXCkey=3
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx31_25()
var oBI=_v()
_(r,oBI)
if(_oz(z,0,e,s,gg)){oBI.wxVkey=1
var lCI=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var aDI=_v()
_(lCI,aDI)
if(_oz(z,3,e,s,gg)){aDI.wxVkey=1
}
var tEI=_v()
_(lCI,tEI)
if(_oz(z,4,e,s,gg)){tEI.wxVkey=1
var oHI=_v()
_(tEI,oHI)
var xII=function(fKI,oJI,cLI,gg){
var oNI=_mz(z,'view',['class',9,'id',1],[],fKI,oJI,gg)
var oPI=_n('product-item')
_rz(z,oPI,'compid',11,fKI,oJI,gg)
_(oNI,oPI)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,13,fKI,oJI,gg)){cOI.wxVkey=1
}
cOI.wxXCkey=1
_(cLI,oNI)
return cLI
}
oHI.wxXCkey=4
_2z(z,7,xII,e,s,gg,oHI,'item','productIndex','$LS__temp2')
}
var eFI=_v()
_(lCI,eFI)
if(_oz(z,14,e,s,gg)){eFI.wxVkey=1
var lQI=_v()
_(eFI,lQI)
var aRI=function(eTI,tSI,bUI,gg){
var xWI=_n('product-item')
_rz(z,xWI,'compid',19,eTI,tSI,gg)
_(bUI,xWI)
return bUI
}
lQI.wxXCkey=4
_2z(z,17,aRI,e,s,gg,lQI,'sItem','productIndex','$LS__temp4')
}
var bGI=_v()
_(lCI,bGI)
if(_oz(z,21,e,s,gg)){bGI.wxVkey=1
var oXI=_mz(z,'view',['bindtap',22,'class',1,'hoverClass',2],[],e,s,gg)
var fYI=_v()
_(oXI,fYI)
if(_oz(z,25,e,s,gg)){fYI.wxVkey=1
}
var cZI=_v()
_(oXI,cZI)
if(_oz(z,26,e,s,gg)){cZI.wxVkey=1
}
fYI.wxXCkey=1
cZI.wxXCkey=1
_(bGI,oXI)
}
aDI.wxXCkey=1
tEI.wxXCkey=1
tEI.wxXCkey=3
eFI.wxXCkey=1
eFI.wxXCkey=3
bGI.wxXCkey=1
_(oBI,lCI)
}
oBI.wxXCkey=1
oBI.wxXCkey=3
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx31_26()
var o2I=_v()
_(r,o2I)
if(_oz(z,0,e,s,gg)){o2I.wxVkey=1
var c3I=_n('view')
_rz(z,c3I,'class',1,e,s,gg)
var o4I=_n('menu')
_rz(z,o4I,'compid',2,e,s,gg)
_(c3I,o4I)
var l5I=_mz(z,'scroll-view',['bindscroll',3,'class',1,'id',2,'scrollAnimationDuration',3,'scrollIntoView',4,'scrollWithAnimation',5,'scrollY',6,'style',7],[],e,s,gg)
var a6I=_mz(z,'ads',['compid',11,'id',1],[],e,s,gg)
_(l5I,a6I)
var t7I=_v()
_(l5I,t7I)
var e8I=function(o0I,b9I,xAJ,gg){
var fCJ=_mz(z,'product-item-wrapper',['compid',17,'data-category-id',1,'id',2],[],o0I,b9I,gg)
_(xAJ,fCJ)
return xAJ
}
t7I.wxXCkey=4
_2z(z,15,e8I,e,s,gg,t7I,'category','idx','$LS__temp5')
_(c3I,l5I)
_(o2I,c3I)
}
o2I.wxXCkey=1
o2I.wxXCkey=3
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx31_27()
var hEJ=_v()
_(r,hEJ)
if(_oz(z,0,e,s,gg)){hEJ.wxVkey=1
var oFJ=_mz(z,'search-lists',['compid',1,'id',1],[],e,s,gg)
_(hEJ,oFJ)
}
hEJ.wxXCkey=1
hEJ.wxXCkey=3
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx31_28()
var oHJ=_v()
_(r,oHJ)
if(_oz(z,0,e,s,gg)){oHJ.wxVkey=1
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,1,e,s,gg)){lIJ.wxVkey=1
var aJJ=_mz(z,'scroll-view',['class',2,'scrollY',1],[],e,s,gg)
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,4,e,s,gg)){tKJ.wxVkey=1
var bMJ=_v()
_(tKJ,bMJ)
if(_oz(z,5,e,s,gg)){bMJ.wxVkey=1
}
bMJ.wxXCkey=1
}
var eLJ=_v()
_(aJJ,eLJ)
if(_oz(z,6,e,s,gg)){eLJ.wxVkey=1
var oNJ=_v()
_(eLJ,oNJ)
if(_oz(z,7,e,s,gg)){oNJ.wxVkey=1
}
oNJ.wxXCkey=1
}
tKJ.wxXCkey=1
eLJ.wxXCkey=1
_(lIJ,aJJ)
}
else{lIJ.wxVkey=2
var xOJ=_v()
_(lIJ,xOJ)
if(_oz(z,8,e,s,gg)){xOJ.wxVkey=1
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,9,e,s,gg)){oPJ.wxVkey=1
var fQJ=_v()
_(oPJ,fQJ)
var cRJ=function(oTJ,hSJ,cUJ,gg){
var lWJ=_mz(z,'view',['bindtap',14,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3,'hoverClass',4],[],oTJ,hSJ,gg)
var aXJ=_v()
_(lWJ,aXJ)
if(_oz(z,19,oTJ,hSJ,gg)){aXJ.wxVkey=1
}
aXJ.wxXCkey=1
_(cUJ,lWJ)
return cUJ
}
fQJ.wxXCkey=2
_2z(z,12,cRJ,e,s,gg,fQJ,'p','i','$LS__temp4')
}
oPJ.wxXCkey=1
}
else{xOJ.wxVkey=2
var tYJ=_n('bottom-line')
_rz(z,tYJ,'compid',20,e,s,gg)
_(xOJ,tYJ)
}
xOJ.wxXCkey=1
xOJ.wxXCkey=3
}
lIJ.wxXCkey=1
lIJ.wxXCkey=3
}
oHJ.wxXCkey=1
oHJ.wxXCkey=3
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx31_29()
var b1J=_v()
_(r,b1J)
if(_oz(z,0,e,s,gg)){b1J.wxVkey=1
var o2J=_mz(z,'view',['bindtap',1,'class',1,'pointerEvents',2],[],e,s,gg)
var x3J=_v()
_(o2J,x3J)
if(_oz(z,4,e,s,gg)){x3J.wxVkey=1
}
x3J.wxXCkey=1
_(b1J,o2J)
}
b1J.wxXCkey=1
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx31_30()
var f5J=_v()
_(r,f5J)
if(_oz(z,0,e,s,gg)){f5J.wxVkey=1
var c6J=_v()
_(f5J,c6J)
if(_oz(z,1,e,s,gg)){c6J.wxVkey=1
}
c6J.wxXCkey=1
}
f5J.wxXCkey=1
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx31_31()
var o8J=_v()
_(r,o8J)
if(_oz(z,0,e,s,gg)){o8J.wxVkey=1
var c9J=_n('view')
_rz(z,c9J,'class',1,e,s,gg)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,2,e,s,gg)){o0J.wxVkey=1
}
var lAK=_v()
_(c9J,lAK)
if(_oz(z,3,e,s,gg)){lAK.wxVkey=1
var aBK=_n('adder-subtracter')
_rz(z,aBK,'compid',4,e,s,gg)
_(lAK,aBK)
}
o0J.wxXCkey=1
lAK.wxXCkey=1
lAK.wxXCkey=3
_(o8J,c9J)
}
o8J.wxXCkey=1
o8J.wxXCkey=3
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx31_32()
var eDK=_v()
_(r,eDK)
if(_oz(z,0,e,s,gg)){eDK.wxVkey=1
var bEK=_n('animated-view')
_rz(z,bEK,'compid',1,e,s,gg)
var oFK=_n('view')
_rz(z,oFK,'class',2,e,s,gg)
var xGK=_v()
_(oFK,xGK)
if(_oz(z,3,e,s,gg)){xGK.wxVkey=1
var oHK=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,6,e,s,gg)){fIK.wxVkey=1
}
fIK.wxXCkey=1
_(xGK,oHK)
}
var cJK=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var hKK=_v()
_(cJK,hKK)
if(_oz(z,9,e,s,gg)){hKK.wxVkey=1
}
else{hKK.wxVkey=2
var oLK=_v()
_(hKK,oLK)
if(_oz(z,10,e,s,gg)){oLK.wxVkey=1
}
oLK.wxXCkey=1
}
hKK.wxXCkey=1
_(oFK,cJK)
xGK.wxXCkey=1
_(bEK,oFK)
var cMK=_n('adapter-xr-empty')
_rz(z,cMK,'compid',11,e,s,gg)
_(bEK,cMK)
_(eDK,bEK)
}
eDK.wxXCkey=1
eDK.wxXCkey=3
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
d_[x[32]]["renderHeaderLeft"]=function(e,s,r,gg){
var z=gz$gwx31_33()
var b=x[32]+':renderHeaderLeft'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail.wxml"],"",1)
if(p_[b]){_wl(b,x[32]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m32=function(e,s,r,gg){
var z=gz$gwx31_33()
var lOK=_v()
_(r,lOK)
if(_oz(z,0,e,s,gg)){lOK.wxVkey=1
var aPK=_n('view')
_rz(z,aPK,'class',1,e,s,gg)
var tQK=_n('header-custom-wrapper')
_rz(z,tQK,'compid',2,e,s,gg)
var eRK=_v()
_(tQK,eRK)
var bSK=_oz(z,4,e,s,gg)
var oTK=_gd(x[32],bSK,e_,d_)
if(oTK){
var xUK=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
eRK.wxXCkey=3
oTK(xUK,xUK,eRK,gg)
gg.f=cur_globalf
}
else _w(bSK,x[32],1,220)
_(aPK,tQK)
var oVK=_v()
_(aPK,oVK)
if(_oz(z,5,e,s,gg)){oVK.wxVkey=1
var fWK=_v()
_(oVK,fWK)
var cXK=function(oZK,hYK,c1K,gg){
var l3K=_n('heytea-item')
_rz(z,l3K,'compid',10,oZK,hYK,gg)
_(c1K,l3K)
return c1K
}
fWK.wxXCkey=4
_2z(z,8,cXK,e,s,gg,fWK,'item','_anonIdx2','$LS__temp5')
}
else{oVK.wxVkey=2
}
oVK.wxXCkey=1
oVK.wxXCkey=3
_(lOK,aPK)
}
lOK.wxXCkey=1
lOK.wxXCkey=3
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx31_34()
var t5K=_v()
_(r,t5K)
if(_oz(z,0,e,s,gg)){t5K.wxVkey=1
var e6K=_n('sheet-modal')
_rz(z,e6K,'compid',1,e,s,gg)
var b7K=_mz(z,'view',['catchtap',2,'catchtouchmove',1,'class',2],[],e,s,gg)
var o8K=_n('view')
_rz(z,o8K,'class',5,e,s,gg)
var x9K=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var o0K=_v()
_(x9K,o0K)
if(_oz(z,8,e,s,gg)){o0K.wxVkey=1
}
o0K.wxXCkey=1
_(o8K,x9K)
var fAL=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,11,e,s,gg)){cBL.wxVkey=1
}
cBL.wxXCkey=1
_(o8K,fAL)
_(b7K,o8K)
var hCL=_n('safe-bottom-view')
_(b7K,hCL)
_(e6K,b7K)
_(t5K,e6K)
}
t5K.wxXCkey=1
t5K.wxXCkey=3
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx31_35()
var cEL=_v()
_(r,cEL)
if(_oz(z,0,e,s,gg)){cEL.wxVkey=1
var oFL=_n('ht-login-wrapper')
_rz(z,oFL,'compid',1,e,s,gg)
var lGL=_n('view')
_rz(z,lGL,'class',2,e,s,gg)
var aHL=_v()
_(lGL,aHL)
if(_oz(z,3,e,s,gg)){aHL.wxVkey=1
}
var tIL=_n('safe-bottom-view')
_(lGL,tIL)
var eJL=_n('group-appointment-modal')
_rz(z,eJL,'compid',4,e,s,gg)
_(lGL,eJL)
aHL.wxXCkey=1
_(oFL,lGL)
_(cEL,oFL)
}
cEL.wxXCkey=1
cEL.wxXCkey=3
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx31_36()
var oLL=_v()
_(r,oLL)
if(_oz(z,0,e,s,gg)){oLL.wxVkey=1
}
oLL.wxXCkey=1
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx31_37()
var oNL=_v()
_(r,oNL)
if(_oz(z,0,e,s,gg)){oNL.wxVkey=1
var fOL=_n('login-wrapper')
_rz(z,fOL,'compid',1,e,s,gg)
var cPL=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var oZL=_n('header-wrapper')
_rz(z,oZL,'compid',4,e,s,gg)
_(cPL,oZL)
var x1L=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var c4L=_n('header-image')
_rz(z,c4L,'compid',7,e,s,gg)
_(x1L,c4L)
var h5L=_n('shop-info-box')
_rz(z,h5L,'compid',8,e,s,gg)
_(x1L,h5L)
var o2L=_v()
_(x1L,o2L)
if(_oz(z,9,e,s,gg)){o2L.wxVkey=1
var o6L=_mz(z,'product-list-gray',['compid',10,'id',1],[],e,s,gg)
_(o2L,o6L)
}
var f3L=_v()
_(x1L,f3L)
if(_oz(z,12,e,s,gg)){f3L.wxVkey=1
var c7L=_mz(z,'product-list',['compid',13,'id',1],[],e,s,gg)
_(f3L,c7L)
}
o2L.wxXCkey=1
o2L.wxXCkey=3
f3L.wxXCkey=1
f3L.wxXCkey=3
_(cPL,x1L)
var hQL=_v()
_(cPL,hQL)
if(_oz(z,15,e,s,gg)){hQL.wxVkey=1
var o8L=_n('search')
_rz(z,o8L,'compid',16,e,s,gg)
_(hQL,o8L)
}
var oRL=_v()
_(cPL,oRL)
if(_oz(z,17,e,s,gg)){oRL.wxVkey=1
var l9L=_n('banner')
_rz(z,l9L,'compid',18,e,s,gg)
_(oRL,l9L)
}
var a0L=_n('shop-info-pop')
_(cPL,a0L)
var tAM=_n('shop-state')
_(cPL,tAM)
var cSL=_v()
_(cPL,cSL)
if(_oz(z,19,e,s,gg)){cSL.wxVkey=1
var eBM=_n('product-detail-v-3')
_rz(z,eBM,'compid',20,e,s,gg)
_(cSL,eBM)
}
var oTL=_v()
_(cPL,oTL)
if(_oz(z,21,e,s,gg)){oTL.wxVkey=1
var bCM=_n('product-detail')
_rz(z,bCM,'compid',22,e,s,gg)
_(oTL,bCM)
}
var oDM=_n('shopping-bag-base')
_(cPL,oDM)
var xEM=_n('loading')
_rz(z,xEM,'compid',23,e,s,gg)
_(cPL,xEM)
var lUL=_v()
_(cPL,lUL)
if(_oz(z,24,e,s,gg)){lUL.wxVkey=1
var oFM=_n('location-access-allowed')
_rz(z,oFM,'compid',25,e,s,gg)
_(lUL,oFM)
}
var aVL=_v()
_(cPL,aVL)
if(_oz(z,26,e,s,gg)){aVL.wxVkey=1
var fGM=_n('city-no-shop-tip')
_(aVL,fGM)
}
var tWL=_v()
_(cPL,tWL)
if(_oz(z,27,e,s,gg)){tWL.wxVkey=1
var cHM=_n('network-error')
_rz(z,cHM,'compid',28,e,s,gg)
_(tWL,cHM)
}
var eXL=_v()
_(cPL,eXL)
if(_oz(z,29,e,s,gg)){eXL.wxVkey=1
var hIM=_n('maintain')
_rz(z,hIM,'compid',30,e,s,gg)
_(eXL,hIM)
}
var bYL=_v()
_(cPL,bYL)
if(_oz(z,31,e,s,gg)){bYL.wxVkey=1
var oJM=_n('enterprise-shop-modal')
_rz(z,oJM,'compid',32,e,s,gg)
_(bYL,oJM)
}
hQL.wxXCkey=1
hQL.wxXCkey=3
oRL.wxXCkey=1
oRL.wxXCkey=3
cSL.wxXCkey=1
cSL.wxXCkey=3
oTL.wxXCkey=1
oTL.wxXCkey=3
lUL.wxXCkey=1
lUL.wxXCkey=3
aVL.wxXCkey=1
aVL.wxXCkey=3
tWL.wxXCkey=1
tWL.wxXCkey=3
eXL.wxXCkey=1
eXL.wxXCkey=3
bYL.wxXCkey=1
bYL.wxXCkey=3
_(fOL,cPL)
_(oNL,fOL)
}
oNL.wxXCkey=1
oNL.wxXCkey=3
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx31_38()
var oLM=_v()
_(r,oLM)
if(_oz(z,0,e,s,gg)){oLM.wxVkey=1
var lMM=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var aNM=_v()
_(lMM,aNM)
if(_oz(z,3,e,s,gg)){aNM.wxVkey=1
}
aNM.wxXCkey=1
_(oLM,lMM)
}
oLM.wxXCkey=1
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx31_39()
var ePM=_v()
_(r,ePM)
if(_oz(z,0,e,s,gg)){ePM.wxVkey=1
var bQM=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var oRM=_v()
_(bQM,oRM)
if(_oz(z,3,e,s,gg)){oRM.wxVkey=1
}
var xSM=_v()
_(bQM,xSM)
if(_oz(z,4,e,s,gg)){xSM.wxVkey=1
}
var oTM=_v()
_(bQM,oTM)
if(_oz(z,5,e,s,gg)){oTM.wxVkey=1
}
var cVM=_n('view')
_rz(z,cVM,'class',6,e,s,gg)
var hWM=_v()
_(cVM,hWM)
if(_oz(z,7,e,s,gg)){hWM.wxVkey=1
}
var oXM=_v()
_(cVM,oXM)
if(_oz(z,8,e,s,gg)){oXM.wxVkey=1
var cYM=_n('shop-label')
_rz(z,cYM,'compid',9,e,s,gg)
_(oXM,cYM)
}
hWM.wxXCkey=1
oXM.wxXCkey=1
oXM.wxXCkey=3
_(bQM,cVM)
var fUM=_v()
_(bQM,fUM)
if(_oz(z,10,e,s,gg)){fUM.wxVkey=1
}
oRM.wxXCkey=1
xSM.wxXCkey=1
oTM.wxXCkey=1
fUM.wxXCkey=1
_(ePM,bQM)
}
ePM.wxXCkey=1
ePM.wxXCkey=3
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx31_40()
var l1M=_v()
_(r,l1M)
if(_oz(z,0,e,s,gg)){l1M.wxVkey=1
var a2M=_n('slot')
_(l1M,a2M)
}
l1M.wxXCkey=1
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx31_41()
var e4M=_v()
_(r,e4M)
if(_oz(z,0,e,s,gg)){e4M.wxVkey=1
var b5M=_n('ht-modal')
_rz(z,b5M,'compid',1,e,s,gg)
var o6M=_v()
_(b5M,o6M)
if(_oz(z,2,e,s,gg)){o6M.wxVkey=1
var x7M=_n('bottom-line')
_rz(z,x7M,'compid',3,e,s,gg)
_(o6M,x7M)
}
else{o6M.wxVkey=2
var o8M=_v()
_(o6M,o8M)
var f9M=function(hAN,c0M,oBN,gg){
var oDN=_n('item-search-shop')
_rz(z,oDN,'compid',8,hAN,c0M,gg)
_(oBN,oDN)
return oBN
}
o8M.wxXCkey=4
_2z(z,6,f9M,e,s,gg,o8M,'item','index','$LS__temp9')
}
o6M.wxXCkey=1
o6M.wxXCkey=3
o6M.wxXCkey=3
_(e4M,b5M)
}
e4M.wxXCkey=1
e4M.wxXCkey=3
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx31_42()
var aFN=_v()
_(r,aFN)
if(_oz(z,0,e,s,gg)){aFN.wxVkey=1
var tGN=_v()
_(aFN,tGN)
if(_oz(z,1,e,s,gg)){tGN.wxVkey=1
var eHN=_v()
_(tGN,eHN)
var bIN=function(xKN,oJN,oLN,gg){
var cNN=_v()
_(oLN,cNN)
if(_oz(z,6,xKN,oJN,gg)){cNN.wxVkey=1
}
cNN.wxXCkey=1
return oLN
}
eHN.wxXCkey=2
_2z(z,4,bIN,e,s,gg,eHN,'item','_anonIdx2','id')
}
tGN.wxXCkey=1
}
aFN.wxXCkey=1
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx31_43()
var oPN=_v()
_(r,oPN)
if(_oz(z,0,e,s,gg)){oPN.wxVkey=1
}
oPN.wxXCkey=1
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx31_44()
var oRN=_v()
_(r,oRN)
if(_oz(z,0,e,s,gg)){oRN.wxVkey=1
var lSN=_n('view')
_rz(z,lSN,'class',1,e,s,gg)
var aTN=_v()
_(lSN,aTN)
if(_oz(z,2,e,s,gg)){aTN.wxVkey=1
var tUN=_n('ht-map')
_rz(z,tUN,'compid',3,e,s,gg)
_(aTN,tUN)
}
else{aTN.wxVkey=2
}
aTN.wxXCkey=1
aTN.wxXCkey=3
var eVN=_mz(z,'scroll-view',['scrollIndicatorInsets',4,'scrollIntoView',1,'scrollY',2,'style',3],[],e,s,gg)
var oXN=_v()
_(eVN,oXN)
if(_oz(z,8,e,s,gg)){oXN.wxVkey=1
var xYN=_v()
_(oXN,xYN)
var oZN=function(c2N,f1N,h3N,gg){
var c5N=_n('item-shop')
_rz(z,c5N,'compid',13,c2N,f1N,gg)
_(h3N,c5N)
return h3N
}
xYN.wxXCkey=4
_2z(z,11,oZN,e,s,gg,xYN,'shop','index','$LS__temp7')
}
else{oXN.wxVkey=2
var o6N=_n('shop-skeleton')
_rz(z,o6N,'compid',14,e,s,gg)
_(oXN,o6N)
}
oXN.wxXCkey=1
oXN.wxXCkey=3
oXN.wxXCkey=3
var bWN=_v()
_(eVN,bWN)
if(_oz(z,15,e,s,gg)){bWN.wxVkey=1
var l7N=_n('no-more')
_(bWN,l7N)
}
bWN.wxXCkey=1
bWN.wxXCkey=3
_(lSN,eVN)
var a8N=_v()
_(lSN,a8N)
if(_oz(z,16,e,s,gg)){a8N.wxVkey=1
var t9N=_n('search-shop-modal')
_rz(z,t9N,'compid',17,e,s,gg)
_(a8N,t9N)
}
else{a8N.wxVkey=2
}
a8N.wxXCkey=1
a8N.wxXCkey=3
_(oRN,lSN)
}
oRN.wxXCkey=1
oRN.wxXCkey=3
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx31_45()
var bAO=_v()
_(r,bAO)
if(_oz(z,0,e,s,gg)){bAO.wxVkey=1
var oBO=_mz(z,'view',['catchtouchmove',1,'class',1,'pointerEvents',2],[],e,s,gg)
var xCO=_v()
_(oBO,xCO)
if(_oz(z,4,e,s,gg)){xCO.wxVkey=1
}
xCO.wxXCkey=1
_(bAO,oBO)
}
bAO.wxXCkey=1
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx31_46()
var fEO=_v()
_(r,fEO)
if(_oz(z,0,e,s,gg)){fEO.wxVkey=1
var cFO=_n('sheet-modal')
_rz(z,cFO,'compid',1,e,s,gg)
var hGO=_n('safe-bottom-view')
_(cFO,hGO)
_(fEO,cFO)
}
fEO.wxXCkey=1
fEO.wxXCkey=3
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx31_47()
var cIO=_v()
_(r,cIO)
if(_oz(z,0,e,s,gg)){cIO.wxVkey=1
}
cIO.wxXCkey=1
return r
}
e_[x[46]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx31_48()
var lKO=_v()
_(r,lKO)
if(_oz(z,0,e,s,gg)){lKO.wxVkey=1
var aLO=_n('view')
var eNO=_v()
_(aLO,eNO)
var bOO=function(xQO,oPO,oRO,gg){
var cTO=_n('item-goods')
_rz(z,cTO,'compid',5,xQO,oPO,gg)
_(oRO,cTO)
return oRO
}
eNO.wxXCkey=4
_2z(z,3,bOO,e,s,gg,eNO,'gItem','_anonIdx2','uniqueNo')
var tMO=_v()
_(aLO,tMO)
if(_oz(z,6,e,s,gg)){tMO.wxVkey=1
}
tMO.wxXCkey=1
_(lKO,aLO)
}
lKO.wxXCkey=1
lKO.wxXCkey=3
return r
}
e_[x[47]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx31_49()
var oVO=_v()
_(r,oVO)
if(_oz(z,0,e,s,gg)){oVO.wxVkey=1
}
oVO.wxXCkey=1
return r
}
e_[x[48]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx31_50()
var oXO=_v()
_(r,oXO)
if(_oz(z,0,e,s,gg)){oXO.wxVkey=1
var lYO=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var aZO=_n('view')
_rz(z,aZO,'class',3,e,s,gg)
var e2O=_v()
_(aZO,e2O)
if(_oz(z,4,e,s,gg)){e2O.wxVkey=1
}
else{e2O.wxVkey=2
var b3O=_n('slot')
_rz(z,b3O,'name',5,e,s,gg)
_(e2O,b3O)
}
e2O.wxXCkey=1
var t1O=_v()
_(aZO,t1O)
if(_oz(z,6,e,s,gg)){t1O.wxVkey=1
}
t1O.wxXCkey=1
_(lYO,aZO)
var o4O=_mz(z,'view',['bindtap',7,'class',1],[],e,s,gg)
var o6O=_v()
_(o4O,o6O)
if(_oz(z,9,e,s,gg)){o6O.wxVkey=1
}
else{o6O.wxVkey=2
var f7O=_n('slot')
_rz(z,f7O,'name',10,e,s,gg)
_(o6O,f7O)
}
o6O.wxXCkey=1
var x5O=_v()
_(o4O,x5O)
if(_oz(z,11,e,s,gg)){x5O.wxVkey=1
}
x5O.wxXCkey=1
_(lYO,o4O)
_(oXO,lYO)
}
oXO.wxXCkey=1
return r
}
e_[x[49]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx31_51()
var h9O=_v()
_(r,h9O)
if(_oz(z,0,e,s,gg)){h9O.wxVkey=1
}
h9O.wxXCkey=1
return r
}
e_[x[50]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx31_52()
var cAP=_v()
_(r,cAP)
if(_oz(z,0,e,s,gg)){cAP.wxVkey=1
var oBP=_n('pop-up')
_rz(z,oBP,'compid',1,e,s,gg)
var lCP=_v()
_(oBP,lCP)
if(_oz(z,2,e,s,gg)){lCP.wxVkey=1
}
lCP.wxXCkey=1
_(cAP,oBP)
}
cAP.wxXCkey=1
cAP.wxXCkey=3
return r
}
e_[x[51]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx31_53()
var tEP=_v()
_(r,tEP)
if(_oz(z,0,e,s,gg)){tEP.wxVkey=1
var eFP=_n('view')
var oHP=_n('view')
_rz(z,oHP,'bindtap',1,e,s,gg)
var xIP=_v()
_(oHP,xIP)
if(_oz(z,2,e,s,gg)){xIP.wxVkey=1
}
else{xIP.wxVkey=2
var oJP=_v()
_(xIP,oJP)
if(_oz(z,3,e,s,gg)){oJP.wxVkey=1
}
oJP.wxXCkey=1
}
xIP.wxXCkey=1
_(eFP,oHP)
var bGP=_v()
_(eFP,bGP)
if(_oz(z,4,e,s,gg)){bGP.wxVkey=1
var fKP=_n('select-payment')
_rz(z,fKP,'compid',5,e,s,gg)
_(bGP,fKP)
}
bGP.wxXCkey=1
bGP.wxXCkey=3
_(tEP,eFP)
}
tEP.wxXCkey=1
tEP.wxXCkey=3
return r
}
e_[x[52]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx31_54()
var hMP=_v()
_(r,hMP)
if(_oz(z,0,e,s,gg)){hMP.wxVkey=1
var oNP=_n('sheet-modal')
_rz(z,oNP,'compid',1,e,s,gg)
_(hMP,oNP)
}
hMP.wxXCkey=1
hMP.wxXCkey=3
return r
}
e_[x[53]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx31_55()
var oPP=_v()
_(r,oPP)
if(_oz(z,0,e,s,gg)){oPP.wxVkey=1
var lQP=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var aRP=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var tSP=_n('view')
_rz(z,tSP,'class',5,e,s,gg)
var eTP=_v()
_(tSP,eTP)
if(_oz(z,6,e,s,gg)){eTP.wxVkey=1
}
var bUP=_v()
_(tSP,bUP)
if(_oz(z,7,e,s,gg)){bUP.wxVkey=1
}
eTP.wxXCkey=1
bUP.wxXCkey=1
_(aRP,tSP)
var oVP=_n('verify-code')
_rz(z,oVP,'compid',8,e,s,gg)
_(aRP,oVP)
_(lQP,aRP)
_(oPP,lQP)
}
oPP.wxXCkey=1
oPP.wxXCkey=3
return r
}
e_[x[54]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
d_[x[55]]["renderHeader"]=function(e,s,r,gg){
var z=gz$gwx31_56()
var b=x[55]+':renderHeader'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[55]);return}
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
d_[x[55]]["renderBody"]=function(e,s,r,gg){
var z=gz$gwx31_56()
var b=x[55]+':renderBody'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[55]);return}
p_[b]=true
try{
var oB=_n('enterprise-discount')
_(r,oB)
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oH=_n('good-lists')
_rz(z,oH,'compid',4,e,s,gg)
_(xC,oH)
var oD=_v()
_(xC,oD)
if(_oz(z,5,e,s,gg)){oD.wxVkey=1
var cI=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',8,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,9,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(lK,tM)
if(_oz(z,10,e,s,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(cI,lK)
var oJ=_v()
_(cI,oJ)
if(_oz(z,11,e,s,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(oD,cI)
}
var fE=_v()
_(xC,fE)
if(_oz(z,12,e,s,gg)){fE.wxVkey=1
}
var eN=_v()
_(xC,eN)
var bO=_oz(z,14,e,s,gg)
var oP=_gd(x[55],bO,e_,d_)
if(oP){
var xQ=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[55],1,3222)
var cF=_v()
_(xC,cF)
if(_oz(z,15,e,s,gg)){cF.wxVkey=1
var oR=_n('packing-or-tableware-modal')
_rz(z,oR,'compid',16,e,s,gg)
_(cF,oR)
}
var hG=_v()
_(xC,hG)
if(_oz(z,17,e,s,gg)){hG.wxVkey=1
var fS=_n('settlement-entrance-item')
_rz(z,fS,'compid',18,e,s,gg)
_(hG,fS)
}
var cT=_n('mode-item')
_rz(z,cT,'compid',19,e,s,gg)
_(xC,cT)
var hU=_n('payment-way')
_rz(z,hU,'compid',20,e,s,gg)
_(xC,hU)
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
_(r,xC)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[55]]["renderFooter"]=function(e,s,r,gg){
var z=gz$gwx31_56()
var b=x[55]+':renderFooter'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[55]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',22,'style',1],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,24,e,s,gg)){xC.wxVkey=1
}
var oD=_n('safe-bottom-view')
_(oB,oD)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[55]]["renderGropDiscountLine"]=function(e,s,r,gg){
var z=gz$gwx31_56()
var b=x[55]+':renderGropDiscountLine'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[55]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[55]]["renderGroupDiscount"]=function(e,s,r,gg){
var z=gz$gwx31_56()
var b=x[55]+':renderGroupDiscount'
r.wxVkey=b
gg.f=$gdc(f_["./pages/group_meal/settlement/index.wxml"],"",1)
if(p_[b]){_wl(b,x[55]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',29,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,30,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,31,e,s,gg)){cF.wxVkey=1
var hG=_v()
_(cF,hG)
if(_oz(z,32,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,33,e,s,gg)){xC.wxVkey=1
var oH=_v()
_(xC,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
if(_oz(z,38,lK,oJ,gg)){eN.wxVkey=1
var bO=_v()
_(eN,bO)
var oP=_oz(z,40,lK,oJ,gg)
var xQ=_gd(x[55],oP,e_,d_)
if(xQ){
var oR=_1z(z,39,lK,oJ,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[55],1,6290)
}
eN.wxXCkey=1
return aL
}
oH.wxXCkey=2
_2z(z,36,cI,e,s,gg,oH,'e','_anonIdx2','type')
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
var m55=function(e,s,r,gg){
var z=gz$gwx31_56()
var oXP=_v()
_(r,oXP)
if(_oz(z,41,e,s,gg)){oXP.wxVkey=1
var fYP=_n('view')
_rz(z,fYP,'class',42,e,s,gg)
var c3P=_n('view')
var o4P=_v()
_(c3P,o4P)
var l5P=_oz(z,44,e,s,gg)
var a6P=_gd(x[55],l5P,e_,d_)
if(a6P){
var t7P=_1z(z,43,e,s,gg) || {}
var cur_globalf=gg.f
o4P.wxXCkey=3
a6P(t7P,t7P,o4P,gg)
gg.f=cur_globalf
}
else _w(l5P,x[55],1,6484)
var e8P=_v()
_(c3P,e8P)
var b9P=_oz(z,46,e,s,gg)
var o0P=_gd(x[55],b9P,e_,d_)
if(o0P){
var xAQ=_1z(z,45,e,s,gg) || {}
var cur_globalf=gg.f
e8P.wxXCkey=3
o0P(xAQ,xAQ,e8P,gg)
gg.f=cur_globalf
}
else _w(b9P,x[55],1,6560)
_(fYP,c3P)
var oBQ=_v()
_(fYP,oBQ)
var fCQ=_oz(z,48,e,s,gg)
var cDQ=_gd(x[55],fCQ,e_,d_)
if(cDQ){
var hEQ=_1z(z,47,e,s,gg) || {}
var cur_globalf=gg.f
oBQ.wxXCkey=3
cDQ(hEQ,hEQ,oBQ,gg)
gg.f=cur_globalf
}
else _w(fCQ,x[55],1,6641)
var cZP=_v()
_(fYP,cZP)
if(_oz(z,49,e,s,gg)){cZP.wxVkey=1
var oFQ=_n('pack-modal')
_rz(z,oFQ,'compid',50,e,s,gg)
_(cZP,oFQ)
}
var h1P=_v()
_(fYP,h1P)
if(_oz(z,51,e,s,gg)){h1P.wxVkey=1
var cGQ=_n('wallet-pop')
_rz(z,cGQ,'compid',52,e,s,gg)
_(h1P,cGQ)
}
var o2P=_v()
_(fYP,o2P)
if(_oz(z,53,e,s,gg)){o2P.wxVkey=1
var oHQ=_n('payconfirm-modal')
_rz(z,oHQ,'compid',54,e,s,gg)
_(o2P,oHQ)
}
var lIQ=_n('datetime-modal')
_rz(z,lIQ,'compid',55,e,s,gg)
_(fYP,lIQ)
var aJQ=_n('second-confirmation-modal')
_rz(z,aJQ,'compid',56,e,s,gg)
_(fYP,aJQ)
var tKQ=_n('address-alert-confirm')
_rz(z,tKQ,'compid',57,e,s,gg)
_(fYP,tKQ)
var eLQ=_n('content-sheet')
_rz(z,eLQ,'compid',58,e,s,gg)
var bMQ=_v()
_(eLQ,bMQ)
if(_oz(z,59,e,s,gg)){bMQ.wxVkey=1
var oNQ=_v()
_(bMQ,oNQ)
var xOQ=function(fQQ,oPQ,cRQ,gg){
var oTQ=_n('view')
_rz(z,oTQ,'class',64,fQQ,oPQ,gg)
var cUQ=_v()
_(oTQ,cUQ)
if(_oz(z,65,fQQ,oPQ,gg)){cUQ.wxVkey=1
var lWQ=_mz(z,'view',['bindtap',66,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],fQQ,oPQ,gg)
var aXQ=_v()
_(lWQ,aXQ)
if(_oz(z,70,fQQ,oPQ,gg)){aXQ.wxVkey=1
}
var tYQ=_v()
_(lWQ,tYQ)
var eZQ=function(o2Q,b1Q,x3Q,gg){
var f5Q=_v()
_(x3Q,f5Q)
var c6Q=_oz(z,75,o2Q,b1Q,gg)
var h7Q=_gd(x[55],c6Q,e_,d_)
if(h7Q){
var o8Q=_1z(z,74,o2Q,b1Q,gg) || {}
var cur_globalf=gg.f
f5Q.wxXCkey=3
h7Q(o8Q,o8Q,f5Q,gg)
gg.f=cur_globalf
}
else _w(c6Q,x[55],1,7939)
return x3Q
}
tYQ.wxXCkey=2
_2z(z,73,eZQ,fQQ,oPQ,gg,tYQ,'ele','_anonIdx4','')
aXQ.wxXCkey=1
_(cUQ,lWQ)
}
var oVQ=_v()
_(oTQ,oVQ)
if(_oz(z,76,fQQ,oPQ,gg)){oVQ.wxVkey=1
var c9Q=_mz(z,'view',['bindtap',77,'class',1,'data-e-tap-a-a',2,'data-e-tap-so',3],[],fQQ,oPQ,gg)
var o0Q=_v()
_(c9Q,o0Q)
if(_oz(z,81,fQQ,oPQ,gg)){o0Q.wxVkey=1
}
o0Q.wxXCkey=1
_(oVQ,c9Q)
}
cUQ.wxXCkey=1
oVQ.wxXCkey=1
_(cRQ,oTQ)
return cRQ
}
oNQ.wxXCkey=2
_2z(z,62,xOQ,e,s,gg,oNQ,'e','i','key')
}
bMQ.wxXCkey=1
_(fYP,eLQ)
cZP.wxXCkey=1
cZP.wxXCkey=3
h1P.wxXCkey=1
h1P.wxXCkey=3
o2P.wxXCkey=1
o2P.wxXCkey=3
_(oXP,fYP)
}
oXP.wxXCkey=1
oXP.wxXCkey=3
return r
}
e_[x[55]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx31_57()
var aBR=_v()
_(r,aBR)
if(_oz(z,0,e,s,gg)){aBR.wxVkey=1
var tCR=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var eDR=_n('shopping-bag-detail')
_(tCR,eDR)
var bER=_n('shopping-bag-base')
_rz(z,bER,'compid',3,e,s,gg)
_(tCR,bER)
_(aBR,tCR)
}
aBR.wxXCkey=1
aBR.wxXCkey=3
return r
}
e_[x[56]]={f:m56,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/group_meal/_group_meal/city_no_shop/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/city_no_shop/index.wxml'] = [$gwx31, './pages/group_meal/_group_meal/city_no_shop/index.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/city_no_shop/index.wxml'] = $gwx31( './pages/group_meal/_group_meal/city_no_shop/index.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/display/adder_subtracter.json'] = {"component":true,"usingComponents":{"heytea-image":"../../../../components/heyteaImage/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/display/adder_subtracter.wxml'] = [$gwx31, './pages/group_meal/_group_meal/display/adder_subtracter.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/display/adder_subtracter.wxml'] = $gwx31( './pages/group_meal/_group_meal/display/adder_subtracter.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/display/header_wrapper.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/display/header_wrapper.wxml'] = [$gwx31, './pages/group_meal/_group_meal/display/header_wrapper.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/display/header_wrapper.wxml'] = $gwx31( './pages/group_meal/_group_meal/display/header_wrapper.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/display/shop_info_box.json'] = {"component":true,"usingComponents":{"shop-info-tips":"./shop_info_tips"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/display/shop_info_box.wxml'] = [$gwx31, './pages/group_meal/_group_meal/display/shop_info_box.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/display/shop_info_box.wxml'] = $gwx31( './pages/group_meal/_group_meal/display/shop_info_box.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/display/shop_info_tips.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/display/shop_info_tips.wxml'] = [$gwx31, './pages/group_meal/_group_meal/display/shop_info_tips.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/display/shop_info_tips.wxml'] = $gwx31( './pages/group_meal/_group_meal/display/shop_info_tips.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/enterprise_shop_modal/index.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../components/modal/modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/enterprise_shop_modal/index.wxml'] = [$gwx31, './pages/group_meal/_group_meal/enterprise_shop_modal/index.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/enterprise_shop_modal/index.wxml'] = $gwx31( './pages/group_meal/_group_meal/enterprise_shop_modal/index.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/header_wrapper/header_image.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/header_wrapper/header_image.wxml'] = [$gwx31, './pages/group_meal/_group_meal/header_wrapper/header_image.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/header_wrapper/header_image.wxml'] = $gwx31( './pages/group_meal/_group_meal/header_wrapper/header_image.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/header_wrapper/index.json'] = {"component":true,"usingComponents":{"header-custom-wrapper":"../display/header_wrapper"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/header_wrapper/index.wxml'] = [$gwx31, './pages/group_meal/_group_meal/header_wrapper/index.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/header_wrapper/index.wxml'] = $gwx31( './pages/group_meal/_group_meal/header_wrapper/index.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/location_access_allow/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/location_access_allow/index.wxml'] = [$gwx31, './pages/group_meal/_group_meal/location_access_allow/index.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/location_access_allow/index.wxml'] = $gwx31( './pages/group_meal/_group_meal/location_access_allow/index.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_detail/comment_score.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_detail/comment_score.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_detail/comment_score.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_detail/comment_score.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_detail/comment_score.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_detail/product_comment.json'] = {"component":true,"usingComponents":{"rotate-view":"../../../../components/display/rotate_view","comment-score":"./comment_score"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_detail/product_comment.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_detail/product_comment.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_detail/product_comment.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_detail/product_comment.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_detail/product_detail.json'] = {"component":true,"usingComponents":{"product-detail-base":"./product_detail_base"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_detail/product_detail.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_detail/product_detail.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_detail/product_detail.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_detail/product_detail.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_detail/product_detail_base.json'] = {"component":true,"usingComponents":{"animated-view":"../../../../components/display/animated_view","product-comment":"./product_comment","adapter-xr-empty":"../../../../components/common/adapterXrBtn","adder-subtracter":"../display/adder_subtracter"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_detail/product_detail_base.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_detail/product_detail_base.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_detail/product_detail_base.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_detail/product_detail_base.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_detail_v3/network_error.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_detail_v3/network_error.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_detail_v3/network_error.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_detail_v3/network_error.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_detail_v3/network_error.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_detail_v3/product_detail.json'] = {"component":true,"usingComponents":{"product-detail-base":"./product_detail_base"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_detail_v3/product_detail.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_detail_v3/product_detail.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_detail_v3/product_detail.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_detail_v3/product_detail.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_detail_v3/product_detail_base.json'] = {"component":true,"usingComponents":{"animated-view":"../../../../components/display/animated_view","net-work-error":"./network_error","adapter-xr-empty":"../../../../components/common/adapterXrBtn","adder-subtracter":"../display/adder_subtracter"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_list/ads.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_list/ads.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_list/ads.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_list/ads.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_list/ads.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_list/menu.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_list/menu.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_list/menu.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_list/menu.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_list/menu.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_list/product_item.json'] = {"component":true,"usingComponents":{"adder-subtracter":"../display/adder_subtracter"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_list/product_item.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_list/product_item.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_list/product_item.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_list/product_item.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_list/product_item_wrapper.json'] = {"component":true,"usingComponents":{"product-item":"./product_item"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_list/product_item_wrapper.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_list/product_item_wrapper.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_list/product_item_wrapper.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_list/product_item_wrapper.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_list/product_list.json'] = {"component":true,"usingComponents":{"menu":"./menu","ads":"./ads","product-item-wrapper":"./product_item_wrapper"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_list/product_list.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_list/product_list.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_list/product_list.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_list/product_list.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_list_gray/ads.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_list_gray/ads.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_list_gray/ads.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_list_gray/ads.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_list_gray/ads.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_list_gray/menu.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_list_gray/menu.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_list_gray/menu.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_list_gray/menu.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_list_gray/menu.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_list_gray/product_item.json'] = {"component":true,"usingComponents":{"adder-subtracter":"../display/adder_subtracter"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_list_gray/product_item.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_list_gray/product_item.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_list_gray/product_item.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_list_gray/product_item.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_list_gray/product_item_wrapper.json'] = {"component":true,"usingComponents":{"product-item":"./product_item"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_list_gray/product_item_wrapper.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_list_gray/product_item_wrapper.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_list_gray/product_item_wrapper.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_list_gray/product_item_wrapper.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/product_list_gray/product_list.json'] = {"component":true,"usingComponents":{"menu":"./menu","ads":"./ads","product-item-wrapper":"./product_item_wrapper"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/product_list_gray/product_list.wxml'] = [$gwx31, './pages/group_meal/_group_meal/product_list_gray/product_list.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/product_list_gray/product_list.wxml'] = $gwx31( './pages/group_meal/_group_meal/product_list_gray/product_list.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/search/index.json'] = {"component":true,"usingComponents":{"search-lists":"./search_list"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/search/index.wxml'] = [$gwx31, './pages/group_meal/_group_meal/search/index.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/search/index.wxml'] = $gwx31( './pages/group_meal/_group_meal/search/index.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/search/search_list.json'] = {"component":true,"usingComponents":{"bottom-line":"../../../../components/common/bottom-line"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/search/search_list.wxml'] = [$gwx31, './pages/group_meal/_group_meal/search/search_list.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/search/search_list.wxml'] = $gwx31( './pages/group_meal/_group_meal/search/search_list.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/shop_info_pop/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/shop_info_pop/index.wxml'] = [$gwx31, './pages/group_meal/_group_meal/shop_info_pop/index.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/shop_info_pop/index.wxml'] = $gwx31( './pages/group_meal/_group_meal/shop_info_pop/index.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/shop_state/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/shop_state/index.wxml'] = [$gwx31, './pages/group_meal/_group_meal/shop_state/index.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/shop_state/index.wxml'] = $gwx31( './pages/group_meal/_group_meal/shop_state/index.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/shopping_bag/heytea_item.json'] = {"component":true,"usingComponents":{"adder-subtracter":"../display/adder_subtracter"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/shopping_bag/heytea_item.wxml'] = [$gwx31, './pages/group_meal/_group_meal/shopping_bag/heytea_item.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/shopping_bag/heytea_item.wxml'] = $gwx31( './pages/group_meal/_group_meal/shopping_bag/heytea_item.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/shopping_bag/shopping_bag_base.json'] = {"component":true,"usingComponents":{"animated-view":"../../../../components/display/animated_view","adapter-xr-empty":"../../../../components/common/adapterXrBtn"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/shopping_bag/shopping_bag_base.wxml'] = [$gwx31, './pages/group_meal/_group_meal/shopping_bag/shopping_bag_base.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/shopping_bag/shopping_bag_base.wxml'] = $gwx31( './pages/group_meal/_group_meal/shopping_bag/shopping_bag_base.wxml' );
		__wxAppCode__['pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail.json'] = {"component":true,"usingComponents":{"header-custom-wrapper":"../display/header_wrapper","heytea-item":"./heytea_item"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail.wxml'] = [$gwx31, './pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail.wxml'];else __wxAppCode__['pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail.wxml'] = $gwx31( './pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail.wxml' );
		__wxAppCode__['pages/group_meal/activity/_appointment_modal/index.json'] = {"component":true,"usingComponents":{"sheet-modal":"../../../../components/modal/sheet_modal","safe-bottom-view":"../../../../components/safe_bottom_view/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/activity/_appointment_modal/index.wxml'] = [$gwx31, './pages/group_meal/activity/_appointment_modal/index.wxml'];else __wxAppCode__['pages/group_meal/activity/_appointment_modal/index.wxml'] = $gwx31( './pages/group_meal/activity/_appointment_modal/index.wxml' );
		__wxAppCode__['pages/group_meal/activity/index.json'] = {"usingComponents":{"ht-login-wrapper":"../../../components/login_wrapper/index","safe-bottom-view":"../../../components/safe_bottom_view/index","group-appointment-modal":"./_appointment_modal/index"},"allowsBounceVertical":"NO"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/activity/index.wxml'] = [$gwx31, './pages/group_meal/activity/index.wxml'];else __wxAppCode__['pages/group_meal/activity/index.wxml'] = $gwx31( './pages/group_meal/activity/index.wxml' );
		__wxAppCode__['pages/group_meal/banner/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/banner/index.wxml'] = [$gwx31, './pages/group_meal/banner/index.wxml'];else __wxAppCode__['pages/group_meal/banner/index.wxml'] = $gwx31( './pages/group_meal/banner/index.wxml' );
		__wxAppCode__['pages/group_meal/index.json'] = {"usingComponents":{"login-wrapper":"../../components/login_wrapper/index","header-wrapper":"./_group_meal/header_wrapper/index","header-image":"./_group_meal/header_wrapper/header_image","shop-info-box":"./_group_meal/display/shop_info_box","product-list-gray":"./_group_meal/product_list_gray/product_list","product-list":"./_group_meal/product_list/product_list","search":"./_group_meal/search/index","banner":"./banner/index","shop-info-pop":"./_group_meal/shop_info_pop/index","shop-state":"./_group_meal/shop_state/index","product-detail-v-3":"./_group_meal/product_detail_v3/product_detail","product-detail":"./_group_meal/product_detail/product_detail","shopping-bag-base":"./_group_meal/shopping_bag/shopping_bag_base","loading":"../../components/loading/index","location-access-allowed":"./_group_meal/location_access_allow/index","city-no-shop-tip":"./_group_meal/city_no_shop/index","network-error":"../../components/network_error/network_error","maintain":"../../components/common/maintain","enterprise-shop-modal":"./_group_meal/enterprise_shop_modal/index"},"disableScroll":true,"allowsBounceVertical":"NO","enablePullDownRefresh":false,"navigationStyle":"custom","transparentTitle":"always","titlePenetrate":"YES","titleBarColor":"#FEFFFA","navigationBarTitleText":"","defaultTitle":""};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/index.wxml'] = [$gwx31, './pages/group_meal/index.wxml'];else __wxAppCode__['pages/group_meal/index.wxml'] = $gwx31( './pages/group_meal/index.wxml' );
		__wxAppCode__['pages/group_meal/select_shop/_shop/item_search_shop.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/select_shop/_shop/item_search_shop.wxml'] = [$gwx31, './pages/group_meal/select_shop/_shop/item_search_shop.wxml'];else __wxAppCode__['pages/group_meal/select_shop/_shop/item_search_shop.wxml'] = $gwx31( './pages/group_meal/select_shop/_shop/item_search_shop.wxml' );
		__wxAppCode__['pages/group_meal/select_shop/_shop/item_shop.json'] = {"component":true,"usingComponents":{"shop-label":"./shop_label"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/select_shop/_shop/item_shop.wxml'] = [$gwx31, './pages/group_meal/select_shop/_shop/item_shop.wxml'];else __wxAppCode__['pages/group_meal/select_shop/_shop/item_shop.wxml'] = $gwx31( './pages/group_meal/select_shop/_shop/item_shop.wxml' );
		__wxAppCode__['pages/group_meal/select_shop/_shop/no_more.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/select_shop/_shop/no_more.wxml'] = [$gwx31, './pages/group_meal/select_shop/_shop/no_more.wxml'];else __wxAppCode__['pages/group_meal/select_shop/_shop/no_more.wxml'] = $gwx31( './pages/group_meal/select_shop/_shop/no_more.wxml' );
		__wxAppCode__['pages/group_meal/select_shop/_shop/search_shop_modal.json'] = {"component":true,"usingComponents":{"ht-modal":"../../../../components/modal/modal","bottom-line":"../../../../components/common/bottom-line","item-search-shop":"./item_search_shop"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/select_shop/_shop/search_shop_modal.wxml'] = [$gwx31, './pages/group_meal/select_shop/_shop/search_shop_modal.wxml'];else __wxAppCode__['pages/group_meal/select_shop/_shop/search_shop_modal.wxml'] = $gwx31( './pages/group_meal/select_shop/_shop/search_shop_modal.wxml' );
		__wxAppCode__['pages/group_meal/select_shop/_shop/shop_label.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/select_shop/_shop/shop_label.wxml'] = [$gwx31, './pages/group_meal/select_shop/_shop/shop_label.wxml'];else __wxAppCode__['pages/group_meal/select_shop/_shop/shop_label.wxml'] = $gwx31( './pages/group_meal/select_shop/_shop/shop_label.wxml' );
		__wxAppCode__['pages/group_meal/select_shop/_shop/shop_skeleton.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/select_shop/_shop/shop_skeleton.wxml'] = [$gwx31, './pages/group_meal/select_shop/_shop/shop_skeleton.wxml'];else __wxAppCode__['pages/group_meal/select_shop/_shop/shop_skeleton.wxml'] = $gwx31( './pages/group_meal/select_shop/_shop/shop_skeleton.wxml' );
		__wxAppCode__['pages/group_meal/select_shop/index.json'] = {"usingComponents":{"ht-map":"../../../components/map/index","item-shop":"./_shop/item_shop","shop-skeleton":"./_shop/shop_skeleton","no-more":"./_shop/no_more","search-shop-modal":"./_shop/search_shop_modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/select_shop/index.wxml'] = [$gwx31, './pages/group_meal/select_shop/index.wxml'];else __wxAppCode__['pages/group_meal/select_shop/index.wxml'] = $gwx31( './pages/group_meal/select_shop/index.wxml' );
		__wxAppCode__['pages/group_meal/settlement/_settlement/address_alert_confirm/address_alert_confirm.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/settlement/_settlement/address_alert_confirm/address_alert_confirm.wxml'] = [$gwx31, './pages/group_meal/settlement/_settlement/address_alert_confirm/address_alert_confirm.wxml'];else __wxAppCode__['pages/group_meal/settlement/_settlement/address_alert_confirm/address_alert_confirm.wxml'] = $gwx31( './pages/group_meal/settlement/_settlement/address_alert_confirm/address_alert_confirm.wxml' );
		__wxAppCode__['pages/group_meal/settlement/_settlement/datetime_modal.json'] = {"component":true,"usingComponents":{"sheet-modal":"../../../../components/modal/sheet_modal","safe-bottom-view":"../../../../components/safe_bottom_view/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/settlement/_settlement/datetime_modal.wxml'] = [$gwx31, './pages/group_meal/settlement/_settlement/datetime_modal.wxml'];else __wxAppCode__['pages/group_meal/settlement/_settlement/datetime_modal.wxml'] = $gwx31( './pages/group_meal/settlement/_settlement/datetime_modal.wxml' );
		__wxAppCode__['pages/group_meal/settlement/_settlement/enterprise_discount/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/settlement/_settlement/enterprise_discount/index.wxml'] = [$gwx31, './pages/group_meal/settlement/_settlement/enterprise_discount/index.wxml'];else __wxAppCode__['pages/group_meal/settlement/_settlement/enterprise_discount/index.wxml'] = $gwx31( './pages/group_meal/settlement/_settlement/enterprise_discount/index.wxml' );
		__wxAppCode__['pages/group_meal/settlement/_settlement/goods_list.json'] = {"component":true,"usingComponents":{"item-goods":"./item_goods"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/settlement/_settlement/goods_list.wxml'] = [$gwx31, './pages/group_meal/settlement/_settlement/goods_list.wxml'];else __wxAppCode__['pages/group_meal/settlement/_settlement/goods_list.wxml'] = $gwx31( './pages/group_meal/settlement/_settlement/goods_list.wxml' );
		__wxAppCode__['pages/group_meal/settlement/_settlement/item_goods.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/settlement/_settlement/item_goods.wxml'] = [$gwx31, './pages/group_meal/settlement/_settlement/item_goods.wxml'];else __wxAppCode__['pages/group_meal/settlement/_settlement/item_goods.wxml'] = $gwx31( './pages/group_meal/settlement/_settlement/item_goods.wxml' );
		__wxAppCode__['pages/group_meal/settlement/_settlement/mode_item/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/settlement/_settlement/mode_item/index.wxml'] = [$gwx31, './pages/group_meal/settlement/_settlement/mode_item/index.wxml'];else __wxAppCode__['pages/group_meal/settlement/_settlement/mode_item/index.wxml'] = $gwx31( './pages/group_meal/settlement/_settlement/mode_item/index.wxml' );
		__wxAppCode__['pages/group_meal/settlement/_settlement/pack_modal/index.json'] = {"component":true,"usingComponents":{}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/settlement/_settlement/pack_modal/index.wxml'] = [$gwx31, './pages/group_meal/settlement/_settlement/pack_modal/index.wxml'];else __wxAppCode__['pages/group_meal/settlement/_settlement/pack_modal/index.wxml'] = $gwx31( './pages/group_meal/settlement/_settlement/pack_modal/index.wxml' );
		__wxAppCode__['pages/group_meal/settlement/_settlement/payconfirm_modal/index.json'] = {"component":true,"usingComponents":{"pop-up":"../../../../../components/pop_up/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/settlement/_settlement/payconfirm_modal/index.wxml'] = [$gwx31, './pages/group_meal/settlement/_settlement/payconfirm_modal/index.wxml'];else __wxAppCode__['pages/group_meal/settlement/_settlement/payconfirm_modal/index.wxml'] = $gwx31( './pages/group_meal/settlement/_settlement/payconfirm_modal/index.wxml' );
		__wxAppCode__['pages/group_meal/settlement/_settlement/payment_way/payment_way.json'] = {"component":true,"usingComponents":{"select-payment":"./select_payment"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/settlement/_settlement/payment_way/payment_way.wxml'] = [$gwx31, './pages/group_meal/settlement/_settlement/payment_way/payment_way.wxml'];else __wxAppCode__['pages/group_meal/settlement/_settlement/payment_way/payment_way.wxml'] = $gwx31( './pages/group_meal/settlement/_settlement/payment_way/payment_way.wxml' );
		__wxAppCode__['pages/group_meal/settlement/_settlement/payment_way/select_payment.json'] = {"component":true,"usingComponents":{"sheet-modal":"../../../../../components/modal/sheet_modal"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/settlement/_settlement/payment_way/select_payment.wxml'] = [$gwx31, './pages/group_meal/settlement/_settlement/payment_way/select_payment.wxml'];else __wxAppCode__['pages/group_meal/settlement/_settlement/payment_way/select_payment.wxml'] = $gwx31( './pages/group_meal/settlement/_settlement/payment_way/select_payment.wxml' );
		__wxAppCode__['pages/group_meal/settlement/_settlement/wallet_pop/index.json'] = {"component":true,"usingComponents":{"verify-code":"../../../../../components/common/verify_code"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/settlement/_settlement/wallet_pop/index.wxml'] = [$gwx31, './pages/group_meal/settlement/_settlement/wallet_pop/index.wxml'];else __wxAppCode__['pages/group_meal/settlement/_settlement/wallet_pop/index.wxml'] = $gwx31( './pages/group_meal/settlement/_settlement/wallet_pop/index.wxml' );
		__wxAppCode__['pages/group_meal/settlement/index.json'] = {"usingComponents":{"enterprise-discount":"./_settlement/enterprise_discount/index","good-lists":"./_settlement/goods_list","packing-or-tableware-modal":"../../../components/packingOrTablewareModal/index","settlement-entrance-item":"../../../components/settlement_entrance_item/index","mode-item":"./_settlement/mode_item/index","payment-way":"./_settlement/payment_way/payment_way","safe-bottom-view":"../../../components/safe_bottom_view/index","pack-modal":"./_settlement/pack_modal/index","wallet-pop":"./_settlement/wallet_pop/index","payconfirm-modal":"./_settlement/payconfirm_modal/index","datetime-modal":"./_settlement/datetime_modal","second-confirmation-modal":"../../../components/second_confirmation_modal/modal","address-alert-confirm":"./_settlement/address_alert_confirm/address_alert_confirm","content-sheet":"../../../components/content_sheet/content_sheet"},"allowsBounceVertical":"NO"};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/settlement/index.wxml'] = [$gwx31, './pages/group_meal/settlement/index.wxml'];else __wxAppCode__['pages/group_meal/settlement/index.wxml'] = $gwx31( './pages/group_meal/settlement/index.wxml' );
		__wxAppCode__['pages/group_meal/shopping_cart/index.json'] = {"usingComponents":{"shopping-bag-detail":"../_group_meal/shopping_bag/shopping_bag_detail","shopping-bag-base":"../_group_meal/shopping_bag/shopping_bag_base"},"disableScroll":true,"allowsBounceVertical":"NO","enablePullDownRefresh":false,"navigationStyle":"custom","transparentTitle":"always","titlePenetrate":"YES","navigationBarTitleText":"","defaultTitle":""};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/group_meal/shopping_cart/index.wxml'] = [$gwx31, './pages/group_meal/shopping_cart/index.wxml'];else __wxAppCode__['pages/group_meal/shopping_cart/index.wxml'] = $gwx31( './pages/group_meal/shopping_cart/index.wxml' );
	
	__wxRoute = 'pages/group_meal/_group_meal/city_no_shop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/city_no_shop/index.js';	define("pages/group_meal/_group_meal/city_no_shop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[310],{2522:function(t,e,o){o(923)},2523:function(t,e,o){},3932:function(t,e,o){o.r(e),o(2522),e=o(5);var n=o.n(e),s=(e=o(6),e=o.n(e),o(3)),a=o.n(s),p=(s=o(9),o.n(s)),r=(s=o(7),s=o.n(s),o(0)),c=o.n(r),i=o(10),_=o(4),u=(o(2523),o(144)),h=_.c.hosts;function l(){var t,e;n()(this,l);for(var o=arguments.length,s=Array(o),p=0;p<o;p++)s[p]=arguments[p];return(e=t=a()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(s)))).$usedState=["hosts"],t.handleCustomServiceClick=function(){Object(u.a)("group")},t.customComponents=[],a()(t,e)}_=r.Component,s()(l,_),e()(l,[{key:"_constructor",value:function(){p()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){return this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},i.a.getLang("","index"),Object.assign(this.__state,{hosts:h}),this.__state}}]),s=r=l,r.$$events=["handleCustomServiceClick"],r.$$componentPath="pages/group_meal/_group_meal/city_no_shop/index",_=s,Component(o(0).default.createComponent(_))},923:function(t,e,o){t.exports=o.p+"pages/group_meal/_group_meal/city_no_shop/index.wxml"}},[[3932,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/city_no_shop/index.js");
 		__wxRoute = 'pages/group_meal/_group_meal/display/adder_subtracter';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/display/adder_subtracter.js';	define("pages/group_meal/_group_meal/display/adder_subtracter.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[311],{2482:function(t,n,o){o(903)},2483:function(t,n,o){},3912:function(t,n,o){o.r(n),o(2482),n=o(1);var e,i=o.n(n),a=(n=o(5),o.n(n)),s=(n=o(6),n=o.n(n),o(3)),p=o.n(s),u=(s=o(9),o.n(s)),r=(s=o(7),s=o.n(s),o(15)),c=o(0),l=o.n(c),h=o(20);function d(){var t,n;a()(this,d);for(var o=arguments.length,e=Array(o),i=0;i<o;i++)e[i]=arguments[i];return(n=t=p()(this,(n=d.__proto__||Object.getPrototypeOf(d)).call.apply(n,[this].concat(e)))).$usedState=["anonymousState__temp","anonymousState__temp2","$compid__2589","hoverCss","showInput","inputValue","count","showInputTips","addImg","cloudShoppingCart","isShowInputTip","minusImg","invalid","hideInput","quantityLimit"],t.onMinus=function(n){var o=t.props,e=o.count;t.state.showInput||(!o.invalid&&e&&0<e&&t.props.onMinusAction(e-1),n.stopPropagation(),n.preventDefault())},t.onAdd=function(n){var o=t.props,e=o.count;t.state.showInput||(o.invalid||t.props.onAddAction((void 0===e?0:e)+1),n.stopPropagation())},t.handleBlur=function(n){var o=t.props.quantityLimit,e=n=n.detail.value,i=(a=t.props).invalid,a=a.onBlurAction;!i&&e&&/^[0-9]*$/.test(e)?((o||500)<n&&(e=o||500),a&&t.props.onBlurAction(Number(e)),t.setState({inputValue:e,showInput:!1})):t.setState({showInput:!1})},t.handleInputChange=function(n){t.setState({inputValue:n=n.detail.value})},t.handleShowInput=function(n){var o=t.props;o.invalid||t.setState({inputValue:o.count||0,showInput:!0})},t.customComponents=["HeyteaImage"],p()(t,n)}o(2483),e=c.Component,s()(d,e),n()(d,[{key:"_constructor",value:function(t){u()(d.prototype.__proto__||Object.getPrototypeOf(d.prototype),"_constructor",this).call(this,t),this.state={showInput:!1,showInputTips:!1,inputValue:0},this.$$refs=new l.a.RefsArray}},{key:"componentWillReceiveProps",value:function(t){var n=this,o=(e=this.props).cloudShoppingCart,e=e.isShowInputTip;o=o.isCanShowInputTip,0<t.count&&(void 0===e||e)&&o()&&this.setState({showInputTips:!0},(function(){n.timer=setTimeout((function(){n.setState({showInputTips:!1}),n.timer=null}),3e3)}))}},{key:"_createData",value:function(){var t=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=(n=Object(c.genCompid)(n+"$compid__2589"),(n=i()(n,2))[0]),e=(n=n[1],(u=this.__props).minusImg),a=u.addImg,s=u.count,p=(p=this.__state).showInput,u=u.invalid?"":"c-adder-subtracter-btn-hover",r="c-adder-subtracter-minus"+(0<(s=void 0===s?0:s)?"":" c-adder-subtracter-minus-z-dis");return this.$AF0=function(t){t.preventDefault(),t.stopPropagation()},p=p?Object(c.internal_inline_style)({position:"relative"}):null,this.$AF1=function(n){n.stopPropagation(),t.__props.hideInput||t.handleShowInput(n)},c.propsManager.set({className:r,src:e},n,o),Object.assign(this.__state,{anonymousState__temp:r,anonymousState__temp2:p,$compid__2589:n,hoverCss:u,count:s,addImg:a}),this.__state}},{key:"$AF0",value:function(t){t.stopPropagation()}},{key:"$AF1",value:function(t){t.stopPropagation()}}]),e=s=d,s.$$events=["onMinus","$AF0","handleInputChange","handleBlur","$AF1","onAdd"],(n=e).defaultProps={count:0,quantityLimit:500,invalid:!(s.$$componentPath="pages/group_meal/_group_meal/display/adder_subtracter"),onMinusAction:function(){return""},onAddAction:function(){return""},onBlurAction:function(){return""}},n=Object(r.a)([Object(h.inject)("cloudShoppingCart"),h.observer],n),Component(o(0).default.createComponent(n))},903:function(t,n,o){t.exports=o.p+"pages/group_meal/_group_meal/display/adder_subtracter.wxml"}},[[3912,0,1,2]]]); 
 			}); 	require("pages/group_meal/_group_meal/display/adder_subtracter.js");
 		__wxRoute = 'pages/group_meal/_group_meal/display/header_wrapper';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/display/header_wrapper.js';	define("pages/group_meal/_group_meal/display/header_wrapper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[312],{2464:function(t,e,o){o(894)},2465:function(t,e,o){},3903:function(t,e,o){o.r(e),o(2464),e=o(5);var n,a=o.n(e),r=(e=o(6),e=o.n(e),o(3)),s=o.n(r),p=(r=o(9),o.n(r)),_=(r=o(7),r=o.n(r),o(0)),i=o.n(_);function c(){var t,e;a()(this,c);for(var o=arguments.length,n=Array(o),r=0;r<o;r++)n[r]=arguments[r];return(e=t=s()(this,(t=c.__proto__||Object.getPrototypeOf(c)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","title","customHeaderStyle","children"],t.customComponents=[],s()(t,e)}o(2465),n=_.Component,r()(c,n),e()(c,[{key:"_constructor",value:function(t){p()(c.prototype.__proto__||Object.getPrototypeOf(c.prototype),"_constructor",this).call(this,t),this.$$refs=new i.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(e=this.__props).customHeaderStyle,e=void 0===(e=e.title)?"":e;return t=Object(_.internal_inline_style)(t),Object.assign(this.__state,{anonymousState__temp:t,title:e}),this.__state}}]),n=r=c,r.$$events=[],r.$$componentPath="pages/group_meal/_group_meal/display/header_wrapper",e=n,Component(o(0).default.createComponent(e))},894:function(t,e,o){t.exports=o.p+"pages/group_meal/_group_meal/display/header_wrapper.wxml"}},[[3903,0,1,2]]]); 
 			}); 	require("pages/group_meal/_group_meal/display/header_wrapper.js");
 		__wxRoute = 'pages/group_meal/_group_meal/display/shop_info_box';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/display/shop_info_box.js';	define("pages/group_meal/_group_meal/display/shop_info_box.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[313],{2468:function(e,o,t){t(896)},2469:function(e,o,t){},3905:function(e,o,t){t.r(o),t(2468),o=t(1);var n,p=t.n(o),a=(o=t(5),t.n(o)),s=(o=t(6),o=t.n(o),t(3)),r=t.n(s),i=(s=t(9),t.n(s)),u=(s=t(7),s=t.n(s),t(15)),c=t(0),h=t.n(c),_=t(20),d=t(18),l=t(22),g=t(74),m=t(10),S=t(4),f=t(79),k=t(30),b=(t(2469),S.c.hosts.cdn);function C(){var e,o;a()(this,C);for(var t=arguments.length,n=Array(t),p=0;p<t;p++)n[p]=arguments[p];return(o=e=r()(this,(o=C.__proto__||Object.getPrototypeOf(C)).call.apply(o,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","$compid__2590","cdn","openDefaultShop","takeoutAddress","headerSubBtnText","isShopStockIsTight","isShopSupportAppointment","name","langObj","dst","grouponDateWeek","grouponDateTime","customHeight","user","cloudShoppingCart"],e.goChooseTakeawayStorePage=function(){e.props.cloudShoppingCart&&e.props.cloudShoppingCart.takeoutAddress&&d.b.to(S.c.routes.chooseTakeawayStore+"?isGroupMeal=true")},e.handleShopNameClick=function(){var o=e.props.cloudShoppingCart.takeoutAddress;d.b.to(o?l.a.shoppingAddress+"?addressId="+(o||{}).id+"&isGroupMeal=true&isConfirmAfterBack=true":l.a.groupSelectShop)},e.handleClickShopInfo=function(){e.props.cloudShoppingCart.showShopInfoPop=!0},e.onSubBtnClick=function(e){Object(f.c)({refreshCallback(){k.a.getInstance().events.trigger(S.c.eventNames.refreshMenu)}})},e.customComponents=["ShopInfoTips"],r()(e,o)}n=c.Component,s()(C,n),o()(C,[{key:"_constructor",value:function(e){i()(C.prototype.__proto__||Object.getPrototypeOf(C.prototype),"_constructor",this).call(this,e),this.$$refs=new h.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,o=(e=Object(c.genCompid)(e+"$compid__2590"),(e=p()(e,2))[0]),t=(e=e[1],(_=this.__props).customHeight),n=(h=this.__props.cloudShoppingCart).takeoutAddress,a=h.shop,s=h.isShopStockIsTight,r=h.isShopSupportAppointment,i=h.grouponDateWeek,u=h.grouponDateTime,h=h.openDefaultShop,_=m.a.getLang(void 0===(_=_.user.lang)?"":_,"index"),d=void 0===(d=a.name)?"":d,l="",g=(l=m.a.template(_.index_distance_from_you,{distance:" "+((g=void 0===(g=a.distance)?0:g)/1e3).toFixed(1)+"km"}),0===g||null===g?l=_.index_recommend_stores:g<=1e3&&(l=m.a.template(_.index_distance_from_you,{distance:" "+g+"m"})),n||0!==g&&null!==g?"":_.index_to_open),S=(t=Object(c.internal_inline_style)({height:t}),Object(c.internal_inline_style)({flex:1}));return!s&&r&&c.propsManager.set({shopInfo:a},e,o),Object.assign(this.__state,{anonymousState__temp:t,anonymousState__temp2:S,$compid__2590:e,cdn:b,openDefaultShop:h,takeoutAddress:n,headerSubBtnText:g,isShopStockIsTight:s,isShopSupportAppointment:r,name:d,langObj:_,dst:l,grouponDateWeek:i,grouponDateTime:u}),this.__state}}]),n=s=C,s.$$events=["handleShopNameClick","handleClickShopInfo","goChooseTakeawayStorePage","onSubBtnClick"],s.$$componentPath="pages/group_meal/_group_meal/display/shop_info_box",(o=n).defaultProps={cloudShoppingCart:g.a},o=Object(u.a)([Object(_.inject)("user","cloudShoppingCart"),_.observer],o),Component(t(0).default.createComponent(o))},896:function(e,o,t){e.exports=t.p+"pages/group_meal/_group_meal/display/shop_info_box.wxml"}},[[3905,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/display/shop_info_box.js");
 		__wxRoute = 'pages/group_meal/_group_meal/display/shop_info_tips';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/display/shop_info_tips.js';	define("pages/group_meal/_group_meal/display/shop_info_tips.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[314],{2470:function(t,s,o){o(897)},2471:function(t,s,o){},3906:function(t,s,o){o.r(s),o(2470),s=o(5);var e=o.n(s),n=(s=o(6),s=o.n(s),o(3)),p=o.n(n),r=(n=o(9),o.n(n)),_=(n=o(7),n=o.n(n),o(0)),a=o.n(_),c=(_=o(4),o(2471),_.c.hosts.cdn);function u(){var t,s;e()(this,u);for(var o=arguments.length,n=Array(o),r=0;r<o;r++)n[r]=arguments[r];return(s=t=p()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(n)))).$usedState=["cdn","tea_surplus_stock","fresh_surplus_stock"],t.customComponents=[],p()(t,s)}_=a.a.Component,n()(u,_),s()(u,[{key:"_constructor",value:function(t){r()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new a.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(s=this.__props.shopInfo||{}).fresh_surplus_stock,s=s.tea_surplus_stock;return Object.assign(this.__state,{cdn:c,tea_surplus_stock:void 0===s?0:s,fresh_surplus_stock:void 0===t?0:t}),this.__state}}]),_=n=u,n.$$events=[],n.$$componentPath="pages/group_meal/_group_meal/display/shop_info_tips",s=_,Component(o(0).default.createComponent(s))},897:function(t,s,o){t.exports=o.p+"pages/group_meal/_group_meal/display/shop_info_tips.wxml"}},[[3906,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/display/shop_info_tips.js");
 		__wxRoute = 'pages/group_meal/_group_meal/enterprise_shop_modal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/enterprise_shop_modal/index.js';	define("pages/group_meal/_group_meal/enterprise_shop_modal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[315],{2524:function(t,e,n){n(924)},2525:function(t,e,n){},3933:function(t,e,n){n.r(e),n(2524),e=n(1);var o,s=n.n(e),a=(e=n(5),n.n(e)),p=(e=n(6),e=n.n(e),n(3)),r=n.n(p),i=(p=n(9),n.n(p)),_=(p=n(7),p=n.n(p),n(0)),c=n.n(_),u=n(11),m=n(25),d=n(13);function h(){var t,e;a()(this,h);for(var n=arguments.length,o=Array(n),s=0;s<n;s++)o[s]=arguments[s];return(e=t=r()(this,(t=h.__proto__||Object.getPrototypeOf(h)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","$compid__2584","name","distanceStr","enterMenuPrompt"],t.customComponents=["HtModal"],r()(t,e)}n(2525),o=c.a.Component,p()(h,o),e()(h,[{key:"_constructor",value:function(t){i()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(_.genCompid)(t+"$compid__2584"),(t=s()(t,2))[0]),n=(t=t[1],(p=this.__props).onClose),o=void 0===(o=(p=(o=p.shop)||{}).name)?"":o,a=p.distance,p=void 0===(p=(p.shop_enterprise_discount_activity_info||{}).enterMenuPrompt)?"":p,r=(a="距您"+(1e3<(a=void 0===a?0:a)?Object(m.a)(a,1e3)+"千米":a+"米"),Object(u.c)("/img/index/index_shop_address.png",-1));return this.$AF0=function(){d.a.postUserBase({type:"click",eventId:"8.155.2.1",data:{}}),n&&n()},_.propsManager.set({visible:!0},t,e),Object.assign(this.__state,{anonymousState__temp:r,$compid__2584:t,name:o,distanceStr:a,enterMenuPrompt:p}),this.__state}},{key:"$AF0",value:function(t){}}]),o=p=h,p.$$events=["$AF0"],p.$$componentPath="pages/group_meal/_group_meal/enterprise_shop_modal/index",e=o,Component(n(0).default.createComponent(e))},924:function(t,e,n){t.exports=n.p+"pages/group_meal/_group_meal/enterprise_shop_modal/index.wxml"}},[[3933,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/enterprise_shop_modal/index.js");
 		__wxRoute = 'pages/group_meal/_group_meal/header_wrapper/header_image';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/header_wrapper/header_image.js';	define("pages/group_meal/_group_meal/header_wrapper/header_image.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[316],{2466:function(t,e,n){n(895)},2467:function(t,e,n){},3904:function(t,e,n){n.r(e),n(2466),e=n(5);var o=n.n(e),a=(e=n(6),e=n.n(e),n(3)),r=n.n(a),p=(a=n(9),n.n(a)),s=(a=n(7),a=n.n(a),n(15)),i=n(0),_=n.n(i),c=n(20),h=n(4),u=(n(2467),h.c.hosts.cdn);function l(){var t,e;o()(this,l);for(var n=arguments.length,a=Array(n),p=0;p<n;p++)a[p]=arguments[p];return(e=t=r()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","cdn","headerImageHeight","cloudShoppingCart","isOpen"],t.customComponents=[],r()(t,e)}h=i.Component,a()(l,h),e()(l,[{key:"_constructor",value:function(t){p()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(e=this.__props).headerImageHeight,e=e.isOpen,n=Object(i.internal_inline_style)({display:"flex",flexDirection:"column",justifyContent:"flex-end",height:t,backgroundColor:"#F1C288"});return t=Object(i.internal_inline_style)({height:t,width:"100%",backgroundColor:"#F1C288",opacity:e?0:1}),Object.assign(this.__state,{anonymousState__temp:n,anonymousState__temp2:t,cdn:u}),this.__state}}]),h=a=l,a.$$events=[],a.$$componentPath="pages/group_meal/_group_meal/header_wrapper/header_image",e=h,e=Object(s.a)([Object(c.inject)("cloudShoppingCart"),c.observer],e),Component(n(0).default.createComponent(e))},895:function(t,e,n){t.exports=n.p+"pages/group_meal/_group_meal/header_wrapper/header_image.wxml"}},[[3904,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/header_wrapper/header_image.js");
 		__wxRoute = 'pages/group_meal/_group_meal/header_wrapper/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/header_wrapper/index.js';	define("pages/group_meal/_group_meal/header_wrapper/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[317],{2462:function(e,t,a){a(893)},2463:function(e,t,a){},3902:function(e,t,a){a.r(t),a(2462),t=a(1);var o=a.n(t),n=(t=a(5),a.n(t)),r=(t=a(6),t=a.n(t),a(3)),p=a.n(r),s=(r=a(9),a.n(r)),c=(r=a(7),r=a.n(r),a(16)),i=a.n(c),h=(c=a(15),a(0)),l=a.n(h),_=a(20),d=a(4),u=a(28),g=(a(2463),d.c.hosts.cdn),m={height:44+(d=(u.a.getSysInfo()||{}).statusBarHeight)+"px",paddingTop:d+"px"};function f(){var e,t;n()(this,f);for(var a=arguments.length,o=Array(a),r=0;r<a;r++)o[r]=arguments[r];return(t=e=p()(this,(t=f.__proto__||Object.getPrototypeOf(f)).call.apply(t,[this].concat(o)))).$usedState=["$compid__2597","cssName","cdn","headerLineName","title","isShowSearch","handleToggleSearch"],e.handleClickSearch=function(){(0,e.props.handleToggleSearch)(!0)},e.handleClickGoBack=function(){l.a.navigateBack()},e.customComponents=["HeaderCustomWrapper"],p()(e,t)}m=i()({},m,{position:"absolute",top:0,left:0,zIndex:1}),u=h.Component,r()(f,u),t()(f,[{key:"_constructor",value:function(){s()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new l.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e,t=this.$prefix,a=(t=Object(h.genCompid)(t+"$compid__2597"),(t=o()(t,2))[0]),n=(t=t[1],(e=this.__props).title),r=m;return void 0!==(e=e.isShowSearch)&&e&&(r=i()({},r,{backgroundColor:"#FEFFFA"})),h.propsManager.set({customHeaderStyle:r,title:n},t,a),Object.assign(this.__state,{$compid__2597:t,cssName:"g-index-header-left ",cdn:g,headerLineName:"g-index-header-line "}),this.__state}}]),r=d=f,d.$$events=["handleClickGoBack","handleClickSearch"],d.$$componentPath="pages/group_meal/_group_meal/header_wrapper/index",u=r,u=Object(c.a)([Object(_.inject)("user","cloudShoppingCart"),_.observer],u),Component(a(0).default.createComponent(u))},893:function(e,t,a){e.exports=a.p+"pages/group_meal/_group_meal/header_wrapper/index.wxml"}},[[3902,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/header_wrapper/index.js");
 		__wxRoute = 'pages/group_meal/_group_meal/location_access_allow/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/location_access_allow/index.js';	define("pages/group_meal/_group_meal/location_access_allow/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[318],{2520:function(t,e,o){o(922)},2521:function(t,e,o){},3931:function(t,e,o){o.r(e),o(2520),e=o(5);var n=o.n(e),s=(e=o(6),e=o.n(e),o(3)),a=o.n(s),c=(s=o(9),o.n(s)),r=(s=o(7),s=o.n(s),o(0)),i=o.n(r),p=o(46),_=(r=o(4),o(2521),r.c.hosts.cdn);function u(){var t,e;n()(this,u);for(var o=arguments.length,s=Array(o),c=0;c<o;c++)s[c]=arguments[c];return(e=t=a()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(s)))).$usedState=["cdn"],t.customComponents=[],a()(t,e)}r=i.a.Component,s()(u,r),e()(u,[{key:"_constructor",value:function(t){c()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new i.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(o=this.__props).handleCloseRnPremissToSetting,e=o.handleRedierctChooseStore,o=function(){e()};return this.$AF0=function(){Object(p.g)(),t()},this.$AF1=o,Object.assign(this.__state,{cdn:_}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),r=s=u,s.$$events=["$AF0","$AF1"],s.$$componentPath="pages/group_meal/_group_meal/location_access_allow/index",e=r,Component(o(0).default.createComponent(e))},922:function(t,e,o){t.exports=o.p+"pages/group_meal/_group_meal/location_access_allow/index.wxml"}},[[3931,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/location_access_allow/index.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_detail/comment_score';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_detail/comment_score.js';	define("pages/group_meal/_group_meal/product_detail/comment_score.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[319],{2516:function(t,e,o){o(920)},2517:function(t,e,o){},3929:function(t,e,o){o.r(e),o(2516),e=o(5);var n,r=o.n(e),a=(e=o(6),e=o.n(e),o(3)),s=o.n(a),i=(a=o(9),o.n(a)),p=(a=o(7),a=o.n(a),o(0)),_=o.n(p),c=o(11);function l(){var t,e;r()(this,l);for(var o=arguments.length,n=Array(o),a=0;a<o;a++)n[a]=arguments[a];return(e=t=s()(this,(t=l.__proto__||Object.getPrototypeOf(l)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","loopArray914","scoreArr"],t.customComponents=[],s()(t,e)}o(2517),n=_.a.Component,a()(l,n),e()(l,[{key:"_constructor",value:function(t){i()(l.prototype.__proto__||Object.getPrototypeOf(l.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};for(var t=void 0===(n=this.__props.score)?0:n,e=[],o=0;o<t;o+=1)e.push(o);var n=Object(p.internal_inline_style)({display:"flex",flexDirection:"row",alignItems:"center"}),r=e.map((function(t,e){return t={$original:Object(p.internal_get_original)(t)},{$LS__temp3:"product-evaluation-item-rating"+e,$LS__temp5:Object(c.c)("/img/index/ic_comment_star_score.png",-1),$original:t.$original}}));return Object.assign(this.__state,{anonymousState__temp:n,loopArray914:r,scoreArr:e}),this.__state}}]),n=a=l,a.$$events=[],a.$$componentPath="pages/group_meal/_group_meal/product_detail/comment_score",e=n,Component(o(0).default.createComponent(e))},920:function(t,e,o){t.exports=o.p+"pages/group_meal/_group_meal/product_detail/comment_score.wxml"}},[[3929,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_detail/comment_score.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_detail/product_comment';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_detail/product_comment.js';	define("pages/group_meal/_group_meal/product_detail/product_comment.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[320],{2514:function(t,e,n){n(919)},2515:function(t,e,n){},3928:function(t,e,n){n.r(e),n(2514),e=n(1);var a,o=n.n(e),i=(e=n(2),n.n(e)),r=(e=n(8),n.n(e)),m=(e=n(5),n.n(e)),s=(e=n(6),e=n.n(e),n(3)),c=n.n(s),l=(s=n(9),n.n(s)),p=(s=n(7),s=n.n(s),n(0)),_=n.n(p),u=n(31),d=n(11),g=n(21),h=n(14),$=n(10),S=n(22),f=n(19);function y(){var t,e,n=this;m()(this,y);for(var a,o=arguments.length,s=Array(o),l=0;l<o;l++)s[l]=arguments[l];return(e=t=c()(this,(e=y.__proto__||Object.getPrototypeOf(y)).call.apply(e,[this].concat(s)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp32","loopArray916","$compid__2586","ShoppingBag","anonymousState__temp35","comments","forceUpdate","loading","productDetail"],t.getLang=function(){return $.a.getLang(h.a.lang,"index")},t.getComments=(a=r()(i.a.mark((function t(e,a){var o;return i.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,Object(u.eb)(e,a);case 3:if(0===(o=t.sent).code&&o.data)return t.abrupt("return",o.data);t.next=6;break;case 6:return t.abrupt("return",void 0);case 9:return t.prev=9,t.t0=t.catch(0),t.abrupt("return",void 0);case 12:case"end":return t.stop()}}),t,n,[[0,9]])}))),function(t,e){return a.apply(this,arguments)}),t.starOneComment=function(e){h.a.checkLoginPipeline({triggerPath:S.a.index,loginCallBack:function(){t.tmpAnimateSet.add(e),t.setState({forceUpdate:t.state.forceUpdate+1}),setTimeout((function(){t.tmpAnimateSet.delete(e),t.tmpStarSet.add(e),t.setState({forceUpdate:t.state.forceUpdate+1})}),400),Object(u.Qb)(e).then((function(t){}))},isForce:!0})},t.calculateTextHeight=function(){var e=void 0;e=_.a.createSelectorQuery().in(t.$scope),t.commentComponentIds.forEach((function(n){e.select("#product-evaluation-item-content-text-"+n).boundingClientRect((function(e){e&&69<e.height&&t.tmpShouldUnfoldSet.add(n)})).exec((function(e){t.setState({forceUpdate:t.state.forceUpdate+1})}))}))},t.initialize=r()(i.a.mark((function t(){return i.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:case"end":return t.stop()}}),t,n)}))),t.$AF0Map={},t.$AF1Map={},t.$AF2Map={},t.$AF3Map={},t.customComponents=["RotateView","CommentScore"],c()(t,e)}n(2515),a=_.a.Component,s()(y,a),e()(y,[{key:"_constructor",value:function(t){l()(y.prototype.__proto__||Object.getPrototypeOf(y.prototype),"_constructor",this).call(this,t),this.tmpStarSet=new Set,this.tmpAnimateSet=new Set,this.tmpUnfoldSet=new Set,this.tmpShouldUnfoldSet=new Set,this.commentComponentIds=new Set,this.viewStartTime=0,this.state={comments:[],forceUpdate:0,loading:!1},this.$$refs=new _.a.RefsArray}},{key:"componentDidMount",value:function(){var t=this;this.viewStartTime=(new Date).getTime(),setTimeout((function(){t.initialize()}),1e3)}},{key:"_createData",value:function(){var t,e,n,a,i,r,m,s,c=this,l=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),_=Object(p.genCompid)(l+"$compid__2586"),u=(_=o()(_,2))[0];return _=_[1],g.e.shop&&"CN"!==g.e.shop.region_code?null:(t=this.__state.loading?Object(f.k)(32):null,e=this.__state.loading?Object(f.k)(32):null,n=this.__state.loading?Object(d.c)("/img/common/ic_sunflower_loading.png",-1):null,a=this.__state.loading?this.getLang().common_loading:null,i=Object(d.c)("/img/index/ic_comment_star_g.gif",-1),r=Array.isArray(this.__state.comments)&&0<this.__state.comments.length,m=Array.isArray(this.__state.comments),s=Array.isArray(this.__state.comments)?this.__state.comments.map((function(t,e){t={$original:Object(p.internal_get_original)(t)},c.commentComponentIds.add(t.$original.commentId);var n=Array.isArray(c.__state.comments)?"product-evaluation-item-"+e:null,a=Array.isArray(c.__state.comments)?t.$original.headUrl||Object(d.c)("/img/index/ic_comment_default_avatar.png",-1):null,i=Array.isArray(c.__state.comments)?t.$original.nickname||c.getLang().common_default_nickname:null,r=Array.isArray(c.__state.comments)?Object(p.internal_inline_style)(t.$original.likeStatus||c.tmpStarSet.has(t.$original.commentId)?{color:"#e25e5c"}:{}):null,m=Array.isArray(c.__state.comments)?c.tmpStarSet.has(t.$original.commentId)?t.$original.likeCount+1:t.$original.likeCount:null,s="biecz"+e,_=(c.$AF0Map[s]=function(){t.$original.likeStatus||c.tmpStarSet.has(t.$original.commentId)||c.starOneComment(t.$original.commentId)},Array.isArray(c.__state.comments)?c.tmpAnimateSet.has(t.$original.commentId)?Object(d.c)("/img/index/ic_comment_star_g.gif",-1):t.$original.likeStatus||c.tmpStarSet.has(t.$original.commentId)?Object(d.c)("/img/index/ic_comment_star_p.png",-1):Object(d.c)("/img/index/ic_comment_star_n.png",-1):null),u=Array.isArray(c.__state.comments)?!c.tmpUnfoldSet.has(t.$original.commentId)&&c.tmpShouldUnfoldSet.has(t.$original.commentId)?"product-evaluation-item-content-fold":"product-evaluation-item-content":null,g=Array.isArray(c.__state.comments)?Object(p.internal_inline_style)(!c.tmpUnfoldSet.has(t.$original.commentId)&&c.tmpShouldUnfoldSet.has(t.$original.commentId)?{WebkitBoxOrient:"vertical"}:{}):null,h=Array.isArray(c.__state.comments)?!c.tmpUnfoldSet.has(t.$original.commentId)&&c.tmpShouldUnfoldSet.has(t.$original.commentId)?3:void 0:null,$="biedz"+e,S=(c.$AF1Map[$]=function(e){55<e.nativeEvent.layout.height&&(c.tmpShouldUnfoldSet.add(t.$original.commentId),c.setState({forceUpdate:c.__state.forceUpdate+1}))},"bieez"+e),y=(c.$AF2Map[S]=function(){c.tmpUnfoldSet.add(t.$original.commentId),c.setState({forceUpdate:c.__state.forceUpdate+1})},Array.isArray(c.__state.comments)?Object(p.internal_inline_style)({height:Object(f.k)(16)}):null),A=Array.isArray(c.__state.comments)?Object(p.internal_inline_style)(c.__state.comments.length!==e+1?{}:{backgroundColor:"#00000000"}):null,v=!c.tmpUnfoldSet.has(t.$original.commentId)&&c.tmpShouldUnfoldSet.has(t.$original.commentId),b=t.$original.images&&0<t.$original.images.length?t.$original.images.map((function(n,a){n={$original:Object(p.internal_get_original)(n)};var o=null,i=(a<3&&(o=t.$original.images&&0<t.$original.images.length?"product-evaluation-item-pic-"+a:null),`biefz${e}-`+a);return c.$AF3Map[i]=function(){Object(d.d)({urls:t.$original.images.map((function(t){return t.path})),currentUrl:n.$original.path})},{$LS__temp25:o,_$indexKey4:i,$LS__temp27:t.$original.images&&0<t.$original.images.length?"product-evaluation-item-pic-"+a:null,$original:n.$original}})):[],O=Object(p.genCompid)(l+"biegzzzzzz"+e,!0),U=(O=o()(O,2))[0];return p.propsManager.set({score:t.$original.score},O=O[1],U),{$LS__temp7:n,$LS__temp9:a,$LS__temp11:i,$LS__temp13:r,$LS__temp15:m,_$indexKey:s,$LS__temp17:_,$LS__temp19:u,$LS__temp21:g,$LS__temp23:h,_$indexKey2:$,_$indexKey3:S,$LS__temp29:y,$LS__temp31:A,$LS__temp34:v,$AC__136:b,$compid__2585:O,$original:t.$original}})):[],this.__state.loading&&p.propsManager.set({enable:!0,duration:2,iterationCount:"infinite",width:t,height:e},_,u),Object.assign(this.__state,{anonymousState__temp:t,anonymousState__temp2:e,anonymousState__temp3:n,anonymousState__temp4:a,anonymousState__temp5:i,anonymousState__temp32:r,loopArray916:s,$compid__2586:_,ShoppingBag:g.e,anonymousState__temp35:m}),this.__state)}},{key:"$AF0",value:function(t){for(var e,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,a)}},{key:"$AF1",value:function(t){for(var e,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,a)}},{key:"$AF2",value:function(t){for(var e,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF2Map[t]&&(e=this.$AF2Map)[t].apply(e,a)}},{key:"$AF3",value:function(t){for(var e,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF3Map[t]&&(e=this.$AF3Map)[t].apply(e,a)}}]),a=s=y,s.$$events=["$AF0","$AF1","$AF2","$AF3"],s.$$componentPath="pages/group_meal/_group_meal/product_detail/product_comment",e=a,Component(n(0).default.createComponent(e))},919:function(t,e,n){t.exports=n.p+"pages/group_meal/_group_meal/product_detail/product_comment.wxml"}},[[3928,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_detail/product_comment.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_detail/product_detail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_detail/product_detail.js';	define("pages/group_meal/_group_meal/product_detail/product_detail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[321],{2510:function(e,t,i){i(917)},2511:function(e,t,i){},3254:function(e,t,i){i.r(t),i(2510),t=i(27);var n=i.n(t),o=(t=i(16),i.n(t)),a=(t=i(2),i.n(t)),r=(t=i(1),i.n(t)),c=(t=i(8),i.n(t)),u=(t=i(5),i.n(t)),s=(t=i(6),t=i.n(t),i(3)),d=i.n(s),l=(s=i(9),i.n(s)),p=(s=i(7),s=i.n(s),i(15)),f=i(0),v=i.n(f),m=i(20),_=i(25),h=i(30),g=i(28),y=i(40),b=i(99),S=i(10),k=i(4);function x(e){e=e.filter((function(e){return"TABLEWARE"!==e.scope})).map((function(e){return(void 0===(e=e.value)?[]:e).filter((function(e){return e.selected&&!e.invalid})).map((function(e){return e.name})).join(",")})).join();var t=new RegExp(",+","g");return","===(e=","===(e=e.replace(t,",")).charAt(e.length-1)?e.substring(0,e.length-1):e).charAt(0)?e.substring(1,e.length):e}function I(e){for(var t=[],i=function(i){var n,o=(i=e[i]).id;(n=void 0===(n=i.values)?[]:n).forEach((function(e){var i,n=e.id;0<(i=void 0===(i=e.exclusive)?[]:i).length&&i.forEach((function(e){var i=e.group_id,a=e.exclusive_type;(void 0===(e=e.data)?[]:e).forEach((function(e){t.push({id:o+":"+n,exclusiveID:i+":"+(e=e.exclusive_id),exclusiveType:0===a?"attributes":"materials"})}))}))}))},n=0;n<e.length;n++)i(n);return t}function w(e,t){0<t.length&&t.forEach((function(t){var i=t.id,n=t.exclusiveID,a=t.exclusiveType,r=n.split(":")[0],c=n.split(":")[1];e.forEach((function(t){var n,u=t.id,s=t.type,d=(n=void 0===(n=t.value)?[]:n).find((function(e){return"specifications"!==s&&e.selected&&u+":"+e.id===i}));d&&e.forEach((function(e){var t=void 0===(t=e.value)?[]:t;""+e.id===r&&d&&e.type===a&&(e.value=t.map((function(e){return""+e.id===c?o()({},e,{selected:!1,invalid:!0,incompatible:!0}):e})))}))}))}))}function P(e,t,i,n,a,r){var c=t;return(c=n?t.slice(0).sort((function(e,t){return(e.takeaway_sort||0)-(t.takeaway_sort||0)})).map((function(e){var t=(void 0===(t=e.values)?[]:t).slice(0).sort((function(e,t){return(void 0===(e=e.takeaway_sort)?0:e)-(void 0===(t=t.takeaway_sort)?0:t)}));return o()({},e,{values:t})})):c).map((function(t){var n=t.group_name,c=t.id,u=t.values,s=t.is_mandatory,d=t.is_multi_select,l=t.multi_number,p=void 0!==(p=t.is_environment)&&p,f=void 0===(f=t.icon_type)?"":f,v="COMMON",m=(1!==(t=t.tableware_label_type)&&3!==t||(v="TABLEWARE"),(u=void 0===u?[]:u).findIndex((function(e){return Boolean(e.is_enable)}))),_=0,h=0;return a&&(_=u.findIndex((function(e){return 1===e.meta_type})),h=u.findIndex((function(e){return 2===e.meta_type}))),{title:n,is_environment:p,icon_type:f,id:c,skuID:e,type:"materials",scope:v,isMandatory:Boolean(s),isMultiSelect:Boolean(d),multiNumber:l,value:u.map((function(e,t){var n=e.is_enable,u=!1;return 0<i.length?u=-1!==i.indexOf(c+":"+e.id):(u=Boolean(s)&&t===m,a&&(r&&0<=h&&(u=t===h),!r)&&0<=_&&(u=t===_)),o()({},e,{invalid:!n,isRecommend:Boolean(s)&&0===t,selected:u})}))}}))}function N(e,t,i){var o,a,c,u,s,d,l,p,f,v=0,m=0,h=0,g=-1,y=-1,b=-1,S=-1,k=!1,x=!1,I=0,w=0,P=(0<e.length&&(L=(f=r()(e,1)[0]).price,s=f.discount_price,p=f.redemption_discount_price,c=void 0===(c=f.un_include_tax_price)?0:c,d=f.un_include_discount_price,l=f.un_include_tax_redemption_discount_price,u=void 0===(u=f.include_take_self_tax_price)?0:u,I=f.tax_rate,w=f.take_self_rate,v=Number(void 0===L?0:L),m=Number(c),h=Number(u),void 0!==s&&(k=!0,g=Number(s)),void 0!==d&&(x=!0,y=d),void 0!==p&&(b=Number(p)),void 0!==l)&&(S=Number(l)),0<t.length&&(a=(o=t[0]).value.filter((function(e){return e.selected&&!e.invalid})).map((function(e){return o.id+":"+e.id})).join(";"))&&(";"===a.charAt(a.length-1)&&(a=a.substring(0,a.length-1)),f=e.find((function(e){return a===e.specifications})))&&(L=f.price,c=f.discount_price,u=f.tax_rate,s=f.take_self_rate,d=f.redemption_discount_price,l=void 0===(p=f.un_include_tax_price)?0:p,e=void 0===(t=f.un_include_discount_price)?-1:t,t=void 0===(p=f.un_include_tax_redemption_discount_price)?-1:p,f=void 0===(p=f.include_take_self_tax_price)?0:p,I=u,w=s,v=Number(L),m=Number(l),h=Number(f),void 0!==c&&(k=!0,g=Number(c)),void 0!==e&&(x=!0,y=e),void 0!==d&&(b=Number(d)),void 0!==t)&&(S=Number(t)),p=m,u=y,s=S,0),N=0,D=0,L=[];return L.push.apply(L,n()(i)),L.forEach((function(e){var t=(e=void 0===(e=e.value)?[]:e).filter((function(e){return e.selected&&!e.invalid})).reduce((function(e,t){return Object(_.d)(e,Number(t.price))}),0),i=e.filter((function(e){return e.selected&&!e.invalid})).reduce((function(e,t){return Object(_.d)(e,Number(t.include_take_self_tax_price||0))}),0);e=e.filter((function(e){return e.selected&&!e.invalid})).reduce((function(e,t){return Object(_.d)(e,Number(t.un_include_tax_price||0))}),0),P=Object(_.d)(P,t),N=Object(_.d)(N,i),D=Object(_.d)(D,e)})),v=Object(_.d)(v,P),m=Object(_.d)(m,D),h=Object(_.d)(h,N),k&&0<=g&&(g=Object(_.d)(g,P)),x&&0<=y&&(y=Object(_.d)(y,D)),0<=b&&(b=Object(_.d)(b,P)),0<=S&&(S=Object(_.d)(S,D)),{originPrice:v,initNoTaxOriginPrice:p,initNoTaxDiscountPrice:u,initNoTaxRedemptionDiscountPrice:s,unIncludeTaxPrice:m,discountPrice:g,unIncludeTaxDiscountPrice:y,materialPrice:P,unIncludeTaxMaterialPrice:D,takeSelfMaterialPrice:N,unTaxMaterialPrice:D,redemptionDiscountPrice:b,unIncludeTaxRedemptionDiscountPrice:S,taxRate:I,takeSelfRate:w,includeTakeSelfTaxPrice:h}}var D,L=i(36),O=i(12),B=(i(2511),{categoryName:"",activity_ids:[],categoryId:0,productId:0,skusData:[],supportTakeaway:!0,name:"",accessoryList:[],exclusiveList:[],imageURL:"",images:[],imagesList:[],videos:[],labels:[],description:"",hasStock:!0,attributeStr:"",price:{originPrice:0,discountPrice:0,materialPrice:0,redemptionDiscountPrice:-1},quantity:0,isPreMade:0,isSoldOutForever:0,hasBoxFee:0,imgIndex:null,nameImage:"",showTrademark:!1,supportReverseElection:!1});function T(){var e,t,i=this;u()(this,T);for(var s,l,p=arguments.length,f=Array(p),v=0;v<p;v++)f[v]=arguments[v];return(t=e=d()(this,(t=T.__proto__||Object.getPrototypeOf(T)).call.apply(t,[this].concat(f)))).$usedState=["anonymousState__temp","$compid__2596","isShowContent","productDetail","networkType","imgIndex","isShowShareMenu","dataLoaded","rnShareData","optionalProductsBase","isParty","__fn_on","cloudShoppingCart","shoppingBagStore"],e.bagProductList=function(t){var i=e.getNonAdditiveBagList()||[];return!(!t||!i.length)},e.checkOptionalProducts=(l=c()(a.a.mark((function t(o,c,u){var s,d,l,p,f,v,m,_;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return v=((v=((v=e.props.cloudShoppingCart)||{}).shop)||{}).id,m=(l=c||{}).accessoryList,p=l.categoryId,f=l.productId,l=void 0===(l=l.skusData)?[]:l,m=function(e){var t=[],i=[],o=(e.filter((function(e){return"materials"===e.type})).forEach((function(e){var n=e.id;(void 0===(e=e.value)?[]:e).forEach((function(e){var o=e.name;e.selected&&!e.invalid&&(t.push(n+":"+e.id),i.push(n+":"+o))}))})),[]);return e.filter((function(e){return"specifications"===e.type})).forEach((function(e){var t=e.id;e=(void 0===(e=e.value)?[]:e).filter((function(e){return e.selected&&!e.invalid})).map((function(e){return t+":"+e.id})),o.push.apply(o,n()(e))})),[[],t,o,i]}(m),m=r()(m,1),s=m[0],m=void 0,0<s.length?(d=l.find((function(e){return s[0]===e.specifications})))&&(m=d=d.id):0<l.length&&(d=r()(l,1),m=l=(l=d[0]).id),l={categoryId:p,optionalProducts:o&&o.length?o.map((function(e){var t=(e=e||{}).productId,i=e.skuId,n=e.skuNo,o=e.uniqueId;return{categoryId:e.categoryId,materialIds:(e=e.materialIds)&&e.length?e.map((function(e){return Number(e.split(":")[1])})):[],productId:t,skuId:i,skuNo:n,uniqueNo:o}})):[],productId:f,shopId:v,skuId:m},t.next=10,Object(y.E)(l);case 10:v=(f=(p=t.sent)||{}).code,m=f.data,0===v&&m&&m.length?(_={},m.forEach((function(e){_[(e||{}).uniqueNo]=e})),e.setState({optionalProductsBase:_},(function(){var t=e.bagProductList(!0);e.setProductDetail(u,t)}))):e.setState({optionalProductsBase:{},dataLoaded:!0,productDetail:c});case 13:case"end":return t.stop()}}),t,i)}))),function(e,t,i){return l.apply(this,arguments)}),e.getProductDetail=(s=c()(a.a.mark((function t(n,c){var u,s,d,l,p,f,v,m,h,g,y,k;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.setState({isShowContent:!0,dataLoaded:!1,productDetail:B}),u=function(){O.a.showToast({title:S.a.getLang("","index").common_request_error,icon:"none"})},t.prev=3,s=(s=(l=e.props).shoppingBagStore).isAppointmentStatus,f=(l=l.cloudShoppingCart).shop,d=l.takeoutAddress,p=l.grouponDateDay,l=l.isShopSupportAppointment,t.next=9,Object(b.k)({appointmentDate:p,shopId:f.id,productIds:""+n.id,isTakeaway:Boolean(d&&d.id)?1:0});case 9:0===(p=t.sent).code&&0<(h=void 0===(f=p.data.products)?[]:f).length?(h=r()(h,1),v=void 0===(v=(h=h[0]).specifications)?[]:v,m=void 0===(m=h.videos)?[]:m,k=void 0===(k=h.skus)?[]:k,h=h.is_appointment_sell,g=k,c&&(y=c.redemption_discount_value,g=k.map((function(e){var t=void 0===(t=e.price)?"1.00":t,i=void 0===(i=e.un_include_tax_price)?"1.00":i;return o()({},e,{redemption_discount_price:y?""+Math.round(100*Object(_.f)(Number(t),Number(y)))/100:t,un_include_tax_redemption_discount_price:y?""+Math.round(100*Object(_.f)(Number(i),Number(y)))/100:i})}))),k=e.refactoringProduct(o()({},n,{is_appointment_sell:l&&h,skus:g,specifications:v,videos:m},c)),e.setProductDetail({integratedProductInfo:k,isAppointmentStatus:s,takeoutAddress:d})):u(),t.next=17;break;case 13:t.prev=13,t.t0=t.catch(3),O.a.hideLoading(),u();case 17:case"end":return t.stop()}}),t,i,[[3,13]])}))),function(e,t){return s.apply(this,arguments)}),e.setProductDetail=function(t,i){var a=function(e,t,i,a){var r,c,u=void 0===(u=e.skus)?[]:u,s=e.support_takeaway,d=void 0===(d=e.labels)?[]:d,l=e.name,p=e.description,f=void 0===(f=e.images)?[]:f,v=void 0===(v=e.imagesList)?[]:v,m=void 0===(m=e.videos)?[]:m,_=void 0!==(_=e.is_appointment_sell)&&_,h=void 0===(h=e.product_tags)?[]:h,g=f&&f[0]&&f[0].url?f[0].url:"",y=[],b=[],S=(void 0===(S=e.specifications)?[]:S)||[],k=u||[],D=k.find((function(e){return Boolean(e.is_enable)})),L=[],O=!1,B=(k.forEach((function(e){Boolean(e.is_enable)&&(O=!0,!t||e.appointable?L.push(e.specifications):O=!1)})),S=S.map((function(e){var t=e.id;return{title:e.name,id:t,type:"specifications",skuID:0,isMandatory:!0,isMultiSelect:!1,multiNumber:1,value:(void 0===(e=e.values)?[]:e).map((function(e,i){var n,a=-1===L.indexOf(n=t+":"+(n=e.id));return o()({},e,{isRecommend:0===i,invalid:a,incompatible:!1,selected:D&&D.specifications===n})}))}})),!1),T=null,C=k.find((function(e){return""===e.specifications})),M=[],j=!1;return(T=C||(t?k.find((function(e){return Boolean(e.is_enable)&&Boolean(e.appointable)}))||0<k.length?k[0]:null:k.find((function(e){return Boolean(e.is_enable)}))||0<k.length?k[0]:null))&&(r=(C=T).id,T=void 0===(T=C.materials)?[]:T,j=void 0!==(c=C.support_reverse_election)&&c,B=void 0!==(c=C.appointable)&&c,S=S.map((function(e){return o()({},e,{skuID:r})})),b=P(r,T,[],i,j,a),y.push.apply(y,n()(S)),y.push.apply(y,n()(b)),w(y,M=I(T))),{exclusiveList:M,activity_ids:e.activity_ids,categoryName:e.category_name||"",categoryId:e.category_id,productId:e.id,skusData:u||[],supportTakeaway:1===s,name:l,accessoryList:y,imageURL:g,images:f,imagesList:v,videos:m,labels:d,description:p,hasStock:O&&_,is_appointment_sell:_,price:N(k,S,b),quantity:0,isPreMade:Number(e.is_premade)||0,isSoldOutForever:Number(e.is_sold_out_forever)||0,hasBoxFee:Number(e.has_box_fee)||0,attributeStr:x(y),imgIndex:null,nameImage:e.name_image,showTrademark:e.show_trademark,redemption_no:e.redemption_no,appointable:B,supportReverseElection:j,product_tags:h}}((a=t||{}).integratedProductInfo,a.isAppointmentStatus,!!a.takeoutAddress,i),r=void 0!==(r=(i=a||{}).supportReverseElection)&&r,c=(i=i.productId,e.getNonAdditiveBagList(!0)||[]);r&&i!==e.pId&&c&&c.length?(e.pId=i,e.checkOptionalProducts(c,a,t)):(e.pId=i,e.setState({dataLoaded:!0,productDetail:a}))},e.getNonAdditiveBagList=function(e){return[].filter((function(e){var t;return!("IShoppingBagItem"!==(void 0===(t=(t=e||{}).type)?"":t)||void 0!==(t=e.supportReverseElection)&&t)||!1}))||[]},e.refactoringProduct=function(e){var t=void 0===(t=e.skus)?[]:t,i=e.images,o=e.videos,a=[].concat(n()(i)),r=[],c=o&&o.length;return t.forEach((function(e){var t;0<(t=void 0===(t=e.images)?[]:t).length&&(e.imgIndex=(a&&a.length)+(c?1:0)||-1),r.push(e),a.push.apply(a,n()(t))})),e.imagesList=a,e.skus=r,e},e.closeSelectSpecification=function(){e.pId=null,e.setState({dataLoaded:!1,isShowContent:!1}),h.a.getInstance().events.trigger(k.c.eventNames.closeSelectSpecification)},e.productDetailItemClickAction=function(t,i){"number"==typeof(t=function(e,t,i,a){var r,c,u,s,d,l,p,f=e.type,v=e.id,m=t.id;return e=i.supportReverseElection||!1,t=void 0===(t=i.skusData)?[]:t,"specifications"===f?(r="",i.accessoryList.filter((function(e){return"specifications"===e.type})).forEach((function(e){var t,i=e.id;(t=void 0===(t=e.value)?[]:t).forEach((function(e){e.selected&&(r=i+":"+e.id)}))})),c=void 0===(c=((s=t.find((function(e){return e.specifications===v+":"+m})))||{}).imgIndex)?null:c,0<r.length&&r===v+":"+m?(i&&(i.imgIndex=c),c):(p=[],u=0,s&&(d=s.id,l=s.materials,e=void 0!==(s=s.support_reverse_election)&&s,u=d,p=void 0===l?[]:l),s=P(u,p,[],a),d=[],l=i.accessoryList.filter((function(e){return"specifications"===e.type})).map((function(e){var t=void 0===(t=e.value)?[]:t;return o()({},e,{skuID:u,isMandatory:!0,isMultiSelect:!1,incompatible:!1,multiNumber:1,value:t.map((function(e){var t=e.id;return o()({},e,{selected:t===m})}))})})),d.push.apply(d,n()(l)),d.push.apply(d,n()(s)),w(d,a=I(p)),o()({},i,{exclusiveList:a,accessoryList:d,supportReverseElection:e,price:N(t,l,s),attributeStr:x(d),quantity:0,imgIndex:c}))):(w(p=i.accessoryList.map((function(e){var t,i,n,a,r=e.type,c=e.id,u=void 0===(u=e.value)?[]:u;return r===f&&v===c&&0<u.length?(t=e.isMandatory,i=e.isMultiSelect,n=u.filter((function(e){return e.selected&&!e.invalid&&v===c})).length,-1!==(a=u.filter((function(e){return e.selected})).map((function(e){return e.id}))).indexOf(m)?(a=a.filter((function(e){return e!==m})),--n<0&&(n=0)):(a.push(m),n+=1),o()({},e,{value:u.map((function(e){var a;return e.incompatible=!1,t?i?n<=0?e:(a=e.selected,m===e.id&&(a=!a),o()({},e,{selected:a,invalid:!e.is_enable})):o()({},e,{selected:e.id===m,invalid:!e.is_enable}):i?(a=e.selected,m===e.id&&(a=!a),o()({},e,{selected:a,invalid:!e.is_enable})):(a=(!(a=e.selected)||e.id!==m)&&e.id===m,o()({},e,{selected:a,invalid:!e.is_enable}))}))})):"specifications"===r?e:o()({},e,{value:u.map((function(e){return o()({},e,{invalid:!e.is_enable,incompatible:!1})}))})})),i.exclusiveList),p=p.map((function(e){var t,i,n,a=e.multiNumber,r=e.type;return a>=(n=void 0===(n=e.value)?[]:n).length||!1===e.isMultiSelect||(t=n.filter((function(e){return e.selected&&!e.invalid})).length,i=n.filter((function(e){return e.selected})).map((function(e){return e.id})),"specifications"===r)?e:o()({},e,{value:n.map((function(e){var n=i.indexOf(e.id)<0;return a<=t?o()({},e,{invalid:n}):e}))})})),o()({},i,{accessoryList:p,price:N(t,p.filter((function(e){return"specifications"===e.type})),p.filter((function(e){return"materials"===e.type}))),attributeStr:x(p),quantity:0}))}(t,i,e.state.productDetail,!!e.props.cloudShoppingCart.takeoutAddress))?e.changeSwiperCurrent(t||null):t&&(e.setState({productDetail:t}),e.changeSwiperCurrent((i=t&&t.imgIndex||null)||null))},e.setChangeSwiperScroll=function(t){e.changeScollViewForRn=t},e.changeSwiperCurrent=function(){e.setState({imgIndex:0<arguments.length&&void 0!==arguments[0]?arguments[0]:null})},e.networkStatusChange=function(){g.a.getNetworkType((function(t){e.setState({networkType:void 0===(t=t.networkType)?"":t})})),g.a.onNetworkStatusChange((function(t){e.setState({networkType:t.networkType})}))},e.showShareMenu=function(){var t=(o=e.state.productDetail).name,i=o.imageURL,n=o.productId,o=o.skusData;Object(L.a)().shareProductData={name:t,productId:n,imgUrl:i,skuId:0<o.length?o[0].id:0},e.setState({isShowShareMenu:!0})},e.handleShareResult=function(){e.dismissShareMenu()},e.dismissShareMenu=function(){e.setState({isShowShareMenu:!1})},e.handleTouchMove=function(e){e.preventDefault(),e.stopPropagation()},e.customComponents=["ProductDetailBase"],d()(e,t)}D=f.PureComponent,s()(T,D),t()(T,[{key:"_constructor",value:function(e){l()(T.prototype.__proto__||Object.getPrototypeOf(T.prototype),"_constructor",this).call(this,e),this.state={productDetail:o()({},B),isShowContent:!1,networkType:"",imgIndex:null,isShowShareMenu:!1,dataLoaded:!1,rnShareData:null,optionalProductsBase:{}},this.$$refs=new v.a.RefsArray}},{key:"componentDidMount",value:function(){h.a.getInstance().events.on(k.c.eventNames.groupProductDetail,this.getProductDetail),this.networkStatusChange()}},{key:"componentWillUnmount",value:function(){h.a.getInstance().events.off(k.c.eventNames.groupProductDetail)}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=(e=Object(f.genCompid)(e+"$compid__2596"),(e=r()(e,2))[0]),i=(e=e[1],void 0!==(i=this.__props.isParty)&&i),n=(s=this.__state).productDetail,o=s.isShowContent,a=s.networkType,c=s.imgIndex,u=s.dataLoaded,s=void 0===(s=s.optionalProductsBase)?{}:s,d=Object(f.internal_inline_style)({elevation:2});return o&&f.propsManager.set({productDetail:n,networkType:a,showType:1,dataLoaded:u,imgIndex:c,onAccessoryItemAction:this.productDetailItemClickAction,onCloseSelectSpecAction:this.closeSelectSpecification,onChangeSwiperCurrent:this.changeSwiperCurrent,onShareAction:this.showShareMenu,isParty:i,setChangeSwiperScroll:this.setChangeSwiperScroll,optionalProductsBase:s,getNonAdditiveBagList:this.getNonAdditiveBagList,getBagProductList:this.bagProductList},e,t),Object.assign(this.__state,{anonymousState__temp:d,$compid__2596:e}),this.__state}}]),D=s=T,s.$$events=["handleTouchMove","closeSelectSpecification"],s.$$componentPath="pages/group_meal/_group_meal/product_detail/product_detail",t=D,t=Object(p.a)([Object(m.inject)("activityStore","shoppingBagStore","cloudShoppingCart"),m.observer],t),Component(i(0).default.createComponent(t))},917:function(e,t,i){e.exports=i.p+"pages/group_meal/_group_meal/product_detail/product_detail.wxml"}},[[3254,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_detail/product_detail.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_detail/product_detail_base';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_detail/product_detail_base.js';	define("pages/group_meal/_group_meal/product_detail/product_detail_base.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[322],{2512:function(e,t,n){n(918)},2513:function(e,t,n){},3927:function(e,t,n){n.r(t),n(2512),t=n(16);var i,o=n.n(t),a=(t=n(1),n.n(t)),r=(t=n(27),n.n(t)),s=(t=n(5),n.n(t)),c=(t=n(6),t=n.n(t),n(3)),l=n.n(c),u=(c=n(9),n.n(c)),p=(c=n(7),c=n.n(c),n(15)),d=n(0),m=n.n(d),_=n(20),g=n(47),h=n(11),y=n(4),v=n(28),f=(n(2513),n(12)),S=n(10),b=n(13),$=n(30),A=n(35),w=n(79),k=n(18),C=y.c.hosts;function x(){var e,t;s()(this,x);for(var n=arguments.length,i=Array(n),c=0;c<n;c++)i[c]=arguments[c];return(t=e=l()(this,(t=x.__proto__||Object.getPrototypeOf(x)).call.apply(t,[this].concat(i)))).$usedState=["anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp13","anonymousState__temp18","anonymousState__temp19","anonymousState__temp34","loopArray961","loopArray962","$compid__2643","$compid__2644","$compid__2645","$compid__2646","dataLoaded","anonymousState__temp","imgUrl","hosts","nameImage","showTrademark","adjustLabels","$AC__145","Cfg","showType","anonymousState__temp2","anonymousState__temp3","name","description","quantity","isInnerToastShow","swiperCurrent","showVideoNetworkTips","isPlay","selectedBagIndex","metaType","showSelectedBagIndex","setChangeSwiperScroll","productDetail","getNonAdditiveBagList","cloudShoppingCart","shoppingBagStore","activityStore","getBagProductList","onChangeSwiperCurrent","imgIndex","networkType","optionalProductsBase"],e.handleChangeSwiperForRn=function(e){return null},e.checkAdditivesMetaType=function(){var t=e.props.productDetail,n=e.state.metaType,i=t.accessoryList;t.supportReverseElection&&i&&i.map((function(t){(t=t.value)&&t.map((function(t){var i=t.selected;t=t.meta_type,i&&t&&n!==t&&e.setState({metaType:t})}))}))},e.submitFormId=function(e){(e=e.detail.formId)&&"the formId is a mock one"!==e&&Object(g.b)({formId:e})},e.showAuthLocationTipsModal=function(){f.a.showModal({title:"加入购物车失败",content:"选择门店后才可加购商品,你可手动选择门店 或 开启定位授权, 以便阿喜为你推荐最近门店",cancelText:"选择门店",cancelColor:"#000",confirmText:"授权定位",confirmColor:"#CB9964",onCancelPress:function(){k.b.to(y.c.routes.groupSelectShop)},onConfirmPress:function(){Object(w.c)({refreshCallback(){$.a.getInstance().events.trigger(y.c.eventNames.refreshMenu)}})}})},e.addProductToBagAction=function(){var t=(c=e.props).productDetail,n=c.cloudShoppingCart,i=c.onCloseSelectSpecAction,s=n.addShoppingCartAction,c=n.isCanAddPurchase;n.openDefaultShop?(e.showAuthLocationTipsModal(),e.onClose()):c&&t.hasStock&&t.is_appointment_sell&&setTimeout((function(){var n,c,l=[],u=(t.accessoryList.filter((function(e){return"materials"===e.type})).forEach((function(e){var t=e.id;(void 0===(e=e.value)?[]:e).forEach((function(e){e.selected&&!e.invalid&&l.push({groupId:t,id:e.id,no:e.no})}))})),[]),p=(t.accessoryList.filter((function(e){return"specifications"===e.type})).forEach((function(e){var t=e.id;e=(void 0===(e=e.value)?[]:e).filter((function(e){return e.selected&&!e.invalid})).map((function(e){return t+":"+e.id})),u.push.apply(u,r()(e))})),-1),d="";0<u.length?(c=t.skusData.find((function(e){return u[0]===e.specifications})))&&(p=c.id,n=c.name,n=c.is_join_queue,n=c.is_now_making,d=c.no):0<t.skusData.length&&(p=(n=a()(t.skusData,1)[0]).id,c=n.name,c=n.is_join_queue,c=n.is_now_making,d=n.no),o()({},t.price,{originDiscountPrice:t.price.discountPrice,redemptionDiscountPrice:t.price.redemptionDiscountPrice}),Number(t.isPreMade),s({editType:1,tablewareSwitchType:0,optionFrom:2,product:{productId:t.productId,quantity:e.state.quantity,skuId:p,skuNo:d,materials:l}},i,i)}),0)},e.getTotalQuantity=function(){var t=e.props.cloudShoppingCart;return e.props.productDetail.isPreMade?t.freshProductCount:t.teaProductCount},e.getRemainingQuantity=function(){var t=e.props.productDetail.isPreMade,n=(i=(o=e.props.cloudShoppingCart).shop||{}).tea_surplus_stock,i=i.fresh_surplus_stock,o=t?o.freshProductCount:o.teaProductCount;return t?(void 0===i?0:i)-o:(void 0===n?0:n)-o},e.addQuantity=function(){var t=e.props.productDetail,n=e.state.quantity;t.redemption_no&&0<=t.price.redemptionDiscountPrice||(e.checkQuantity()?e.checkQuantityLimit(n)||e.setState({quantity:n+=1}):e.tipsNotAdd())},e.minusQuantity=function(){1<e.state.quantity&&e.setState({quantity:e.state.quantity-1})},e.handleBlurAction=function(t){e.checkQuantityLimit(t)?e.setState({quantity:e.getRemainingQuantity()||1}):e.setState({quantity:t})},e.checkQuantity=function(){var t,n=void 0===(t=(o=e.state).quantity)?0:t,i=void 0===(t=o.selectedBagIndex)?{}:t,o=Object.keys(i||{})||[],a=!0;return o&&o.length&&o.forEach((function(){var t=0<arguments.length&&void 0!==arguments[0]?arguments[0]:"";t&&i[t]&&(t=(""===(t=t.split("-")[5]||"")?[]:t.split("/")).length||0,n+t>=e.materialMax)&&(a=!1)})),a},e.tipsNotAdd=function(){f.a.showToast({title:S.a.getLang("","index").index_materials_tips_restrict,icon:"none"})},e.isSelectedAdd=function(){var t=e.state.selectedBagIndex,n=!1,i="";for(i in t)t[i]&&(n=!0);return n},e.getSelectedId=function(){var t=e.state.selectedBagIndex,n="",i="";for(i in t)t[i]&&(n=i);return n},e.comboConfirmSelect=function(){e.props.onComboConfirmSelect&&e.props.onComboConfirmSelect()},e.shareProduct=function(){e.props.onShareAction&&e.props.onShareAction()},e.estimateScrollHeight=function(t,n){var i=(a=e.props).dataLoaded,o=a.getBagProductList,a=a.productDetail.supportReverseElection,r=50,s=50,c=v.a.getSysInfo(),l=!1,u=(u=(u=c.screenHeight||500)-(p=c.statusBarHeight||0)-44-((l="ios"===c.platform.toLocaleLowerCase()||"devtools"===c.platform.toLocaleLowerCase()||l)?0:60))/(l=v.a.getLayoutRatio()||1)||0,p=(p+42)/l||0;return 0===t?780<=c.screenHeight?1===n?s=r=310:(s=r=280,o&&o(a)&&(s=r=220)):(s=r=160,o&&o(a)&&(s=r=80)):1===t?s=r=780<=c.screenHeight?180:70:2<=t&&(s=v.a.checkIsIPhoneXSeries?(r=30,120):r=30),"android"===c.platform.toLocaleLowerCase()&&((r-=50)<30&&(r=30),(s-=50)<30)&&(s=30),[r=i?r:(u-960-p)/2,s,p]},e.isShowGallery=function(){var t=void 0===(t=e.props.productDetail.images)?[]:t,n=e.isShowVideo();return!!(0<t.length||n)},e.isShowVideo=function(){var t=void 0===(t=e.props.productDetail.videos)?[]:t;return!!(v.a.checkSDKVersion("2.4.0",!0)&&t[0]&&t[0].url)},e.updateIsShowVideoNetworkTips=function(){e.setState({showVideoNetworkTips:!!(0<arguments.length&&void 0!==arguments[0]&&arguments[0])})},e.getVideo=function(e,t){return m.a.createVideoContext(e,t)||{}},e.eventSwiperCurrentChang=function(t){t=void 0===(t=t.detail.current)?0:t,e.getVideo("productvideo",e).pause(),e.setState({swiperCurrent:t})},e.listExpansion=function(e){var t=[];return e&&e.length&&e.forEach((function(e){for(var n,i=(n=e||{}).quantity,a=void 0===(n=n.uniqueId)?"":n,r=0;r<i;r++)t.push(o()({},e,{e_id:a+(r+1)}))})),t},e.onVideoPlayEvent=function(){e.setState({isPlay:!0}),e.updateIsShowVideoNetworkTips(!1)},e.onVideoClick=function(){e.setState({isPlay:!0}),e.updateIsShowVideoNetworkTips(!1)},e.onClickProductDetailImg=function(t,n){var i=e.props.productDetail.imagesList,o=[];(void 0===i?[]:i).map((function(e){(e=void 0===(e=(e||{}).url)?"":e)&&o.push(e)})),o.length&&Object(h.d)({urls:o,currentUrl:t})},e.handleVideoPlayStatus=function(t){e.setState({isPlay:t})},e.isShowBagProductList=function(){var t=void 0!==(t=(t=(t=(n=e.props).productDetail)||{}).supportReverseElection)&&t,n=(n=n.getNonAdditiveBagList)&&n()||[];return!(!t||!n.length)},e.onClickBagItem=function(t,n,i,o){var a=(r=e.props).productDetail,r=void 0===(r=r.optionalProductsBase)?{}:r,s=(a=void 0!==(a=(a||{}).supportReverseElection)&&a,(t=((t||{}).currentTarget||{}).dataset||{}).uid),c=t.materialsquantity,l=(p=e.state).quantity,u=void 0===(u=p.metaType)?0:u,p=p.showSelectedBagIndex,d={},m={};n=n||(void 0===s?"":s),s=o||t.eid,(i||(void 0===c?0:c)||0)+(void 0===l?0:l)>e.materialMax?e.tipsNotAdd():a&&1===u||((r[n]||{}).isOptional?(n&&(d[n]=!(o=p[s]||!1),m[s]=!o),e.setState({selectedBagIndex:d,showSelectedBagIndex:m})):f.a.showToast({icon:"none",title:S.a.getLang("","index").index_reverse_election_tip}))},e.onClose=function(){var t=(t=e.props).productDetail;e.updateIsShowVideoNetworkTips(!0),e.setState({isPlay:!1,swiperCurrent:1}),e.props.onCloseSelectSpecAction(),t=t.productId,b.a.postUserBase({type:"click",data:{eventId:"1.3.6.3",goodsid:t}})},e.handleTouchMove=function(e){e.preventDefault(),e.stopPropagation()},e.$AF0Map={},e.$AF1Map={},e.$AF5Map={},e.$AF7Map={},e.$AF8Map={},e.customComponents=["AnimatedView","ProductComment","AdapterXrEmpty","AdderSubtracter"],l()(e,t)}i=d.Component,c()(x,i),t()(x,[{key:"_constructor",value:function(e){u()(x.prototype.__proto__||Object.getPrototypeOf(x.prototype),"_constructor",this).call(this,e),this.materialMax=3,this.state={quantity:1,isInnerToastShow:!1,swiperCurrent:0,showVideoNetworkTips:!0,isPlay:!1,selectedBagIndex:{},metaType:0,showSelectedBagIndex:{}},this.$$refs=new m.a.RefsArray}},{key:"componentDidMount",value:function(){(0,this.props.setChangeSwiperScroll)(this.handleChangeSwiperForRn),this.enter_time=(new Date).getTime()}},{key:"clickAccessoryItem",value:function(e,t){var n=(i=this.props).productDetail,i=i.getNonAdditiveBagList,o=t.invalid,a=t.incompatible,r=t.meta_type;if((n=void 0!==(n=(n||{}).supportReverseElection)&&n)&&(1===r&&this.setState({selectedBagIndex:{},showSelectedBagIndex:{},metaType:1}),2===r)){if(!((n=i&&i()||[])&&0<n.length))return f.a.showToast({title:S.a.getLang("","index").index_toast_tips_a,icon:"none"}),null;this.setState({metaType:2})}o?a&&f.a.showToast({title:S.a.getLang("","index").index_conflicting_attributes,icon:"none"}):this.props.onAccessoryItemAction(e,t)}},{key:"checkQuantityLimit",value:function(){var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:0,t=this.props.productDetail.isPreMade,n=void 0===(n=(i=this.props.cloudShoppingCart.shop||{}).tea_surplus_stock)?0:n,i=void 0===(i=i.fresh_surplus_stock)?0:i;return e=this.getTotalQuantity()+e,(t&&i&&i<=e||!!(!t&&n&&n<=e))&&(f.a.showToast({title:"茶饮/鲜食已达到门店选购上限",icon:"none"}),!0)}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=Object(d.genCompid)(e+"$compid__2643"),n=(t=a()(t,2))[0],i=(t=t[1],Object(d.genCompid)(e+"$compid__2644")),o=(i=a()(i,2))[0],r=(i=i[1],Object(d.genCompid)(e+"$compid__2645")),s=(r=a()(r,2))[0],c=(r=r[1],Object(d.genCompid)(e+"$compid__2646")),l=(c=a()(c,2))[0],u=(c=c[1],(_=this.__props).productDetail),p=_.shoppingBagStore,m=_.showType,_=_.dataLoaded,g=p.shopMonetaryUnit,h=p.isShowUnIncludeTaxPrice,f=(p=void 0===(p=u.name)?"":p,void 0===(f=u.nameImage)?"":f),b=void 0!==(b=u.showTrademark)&&b,$=void 0===($=u.accessoryList)?[]:$,w=void 0===(w=u.description)?"":w,k=u.labels,x=void 0===(x=u.supportTakeaway)||x,I=void 0===(I=u.isSoldOutForever)?0:I,P=void 0===(P=u.imageURL)?"":P,L=(u=void 0===(u=u.product_tags)?[]:u,(L=[]).concat(void 0===k?[]:k)),T=(x||(L=L.concat({name:S.a.getLang("","index").index_no_support_delivery,id:10086,label_color:"#DBA871"})),u&&u.length&&(0===(k=u[0].type)?L.unshift({id:111,name:Object(A.b)("index").index_menu_new_tag,type:0,label_color:"#5AA541"}):1===k?L.unshift({type:1,name:Object(A.b)("index").index_menu_back_tag,label_color:"#DBA871",id:111}):2===k&&L.unshift({type:2,name:Object(A.b)("index").index_menu_upgrade_tag,label_color:"#E25E5C",id:111})),x=this.estimateScrollHeight($.length,I),u=a()(x,3),u={height:v.a.setViewHeight((k=u[0])+(x=u[2])+(I=u[1])+380+(1===m?226:120),"rpx",!0)+"px"},P=P||y.c.hosts.cdn+"/img/common/icon_placeholder.png",this.isShowGallery()),D=(k=v.a.unitRpxToPx(k+x+I)+"px",this.checkAdditivesMetaType(),x=Boolean(T)?this._createProductGalleryData(e+"bjbdzzzzzz")():null,I=1===m?this._createBottomFromMenuData(e+"bjbezzzzzz")():null,e=this._createBottomFromComboData(e+"bjbfzzzzzz")(),{name:"fromBottomToTop",duration:300}),B=(k={display:"flex",flex:1,flexDirection:"column",justifyContent:"center",alignItems:"center",width:"100%",left:0,top:k,bottom:0,position:"absolute"},u=Object(d.internal_inline_style)(u),S.a.getLang("","index").index_tea_description),F={opacity:{timing:"ease",value:_?0:1,duration:200}},M=Object(d.internal_inline_style)({width:"100%"}),j=(T=Boolean(T),$.filter((function(e){return"TABLEWARE"!==e.scope&&e.value&&0<e.value.length}))),O=0<L.length?L.map((function(e,t){var n=(e={$original:Object(d.internal_get_original)(e)}).$original,i=n.label_color,o=n.id,a=i||"#DBA871";return{label_color:i,labelName:n.name,id:o,lColor:a,$LS__temp8:0<L.length?""+o:null,$LS__temp10:0<L.length?Object(d.internal_inline_style)({backgroundColor:a}):null,$LS__temp12:0<L.length?Object(d.internal_inline_style)({color:a}):null,$original:e.$original}})):[];return $=$.filter((function(e){return"TABLEWARE"!==e.scope&&e.value&&0<e.value.length})).map((function(e,t){var n=void 0===(n=(r=(e={$original:Object(d.internal_get_original)(e)}).$original).title)?"":n,i=r.value,o=r.id,a=r.is_environment,r=void 0===(r=r.icon_type)?"":r,s=""+o,c=(i=void 0===i?[]:i).map((function(t,n){var i=(p=(t={$original:Object(d.internal_get_original)(t)}).$original).id,o=p.name,a=p.invalid,r=p.isRecommend,s=p.selected,c=p.incompatible,l=p.price,u=p.no,p=p.un_include_tax_price,m=h?p:l,_="b-select-spec-acsy-item b-select-spec-acsy-item-nml",v="b-select-spec-acsy-item-tlt-nml",f="b-select-spec-acsy-item-price",S=(a||c?(_="b-select-spec-acsy-item b-select-spec-acsy-item-dis",v="b-select-spec-acsy-item-tlt-dis",f="b-select-spec-acsy-item-price-z-del"):s&&(_="b-select-spec-acsy-item b-select-spec-acsy-item-sel",v="b-select-spec-acsy-item-tlt-sel",f="b-select-spec-acsy-item-price-z-sel"),r&&(_+=" b-select-spec-acsy-item-star-padding"),y.c.hosts.cdn+(s?"/img/index/n_shadow_yellow_star.png":"/img/index/n_yellow_star.png")),b=m&&0<Number(m)?""+g+Number(m):null,$=m&&0<Number(m);return{valId:i,valName:o,invalid:a,isRecommend:r,selected:s,incompatible:c,attPrice:l,skuNo:u,unIncludeAttPrice:p,finalAttprice:m,vClsName:_,tClsName:v,pClsName:f,recommendImgUrl:S,key:n,id:e.id,is_environment:e.is_environment,title:e.title,value:e.value,icon_type:e.icon_type,$LS__temp17:b,$LS__temp36:$,$original:t.$original}}));return{id:o,is_environment:a,title:n,value:i,icon_type:r,$LS__temp15:s,$AC__144:c,$original:e.$original}})),d.propsManager.set({animate:D,style:k},t,n),d.propsManager.set({productDetail:this.__props.productDetail},i,o),d.propsManager.set({pointerEvents:_?"none":"auto",style:{position:"absolute",opacity:1,top:0,left:0,width:"100%",height:"100%",display:"flex",flexDirection:"column",borderRadius:16,overflow:"hidden"},transition:F},r,s),d.propsManager.set({isOnlyEmpty:!0},c,l),Object.assign(this.__state,{anonymousState__temp4:D,anonymousState__temp5:k,anonymousState__temp6:u,anonymousState__temp13:B,anonymousState__temp18:F,anonymousState__temp19:M,anonymousState__temp34:T,loopArray961:O,loopArray962:$,$compid__2643:t,$compid__2644:i,$compid__2645:r,$compid__2646:c,dataLoaded:_,anonymousState__temp:x,imgUrl:P,hosts:C,nameImage:f,showTrademark:b,adjustLabels:L,$AC__145:j,Cfg:y.c,showType:m,anonymousState__temp2:I,anonymousState__temp3:e,name:p,description:w}),this.__state}},{key:"_createBottomFromMenuData",value:function(e){var t=this;return function(){var n,i=Object(d.genCompid)(e+"$compid__2647"),o=(i=a()(i,2))[0],r=(i=i[1],(r=t.state).quantity),s=(v=(n=t.props).productDetail).attributeStr,c=v.isSoldOutForever,l=v.is_appointment_sell,u=(g=n.cloudShoppingCart).shopMonetaryUnit,p=g.openDefaultShop,_=(g=g.shop||{}).tea_surplus_stock,g=g.fresh_surplus_stock,h=(g=v.isPreMade?void 0===g?0:g:void 0===_?0:_,_=!1,-1),y=(0<=(y=(b=v.price).discountPrice)&&(_=!0,h=y),0<=(f=b.redemptionDiscountPrice)&&(_=!0,h=f),!($=v.hasStock)),v=v.redemption_no&&0<=f?C.cdn+"/img/common/round_add_disabled.png":C.cdn+"/img/common/round_add_normal.png",f=(n=n.shoppingBagStore.isShowUnIncludeTaxPrice)?b.unIncludeTaxPrice:b.originPrice,b=0===c?t._createAddToBagViewData(e+"bjbgzzzzzz")(y,$,l):null,$=n&&0===c?S.a.getLang("","index").index_unInclude_tax_price:null,A=(l=0===c?Object(d.internal_inline_style)({marginRight:m.a.pxTransform(40),opacity:y&&!p?.5:1}):null,0===c?C.cdn+"/img/common/round_minus.png":null);return 0===c&&d.propsManager.set({addImg:v,minusImg:A,onAddAction:t.addQuantity,onMinusAction:t.minusQuantity,onBlurAction:t.handleBlurAction,count:r,invalid:y&&!p,quantityLimit:g},i,o),{anonymousState__temp21:$,anonymousState__temp22:l,anonymousState__temp23:A,$compid__2647:i,isSoldOutForever:c,hasDiscount:_,isShowUnIncludeTaxPrice:n,anonymousState__temp20:b,shopMonetaryUnit:u,temDiscountPrice:h,finalOriginPrice:f,attributeStr:s}}}},{key:"_createBottomFromComboData",value:function(e){var t=this;return function(){var e,n=(e=t.props).productDetail,i=n.price,o=n.attributeStr,a=n.hasStock,r=i.redemptionDiscountPrice,s=(e=e.shoppingBagStore).shopMonetaryUnit,c=!1,l=-1,u=(0<=(u=i.discountPrice)&&(c=!0,l=u),0<=r&&(c=!0,l=r),!a||!e.shopIsInService);return e.shopIsBusyButForPreMade&&1===n.isPreMade&&a&&(u=!1),0===n.productId&&(u=!0),e.shopIsOnlyTakeaway&&(u=!0),{anonymousState__temp24:S.a.getLang("","index").combo_meal_confirm_order,hasDiscount:c,disabled:u,shopMonetaryUnit:s,temDiscountPrice:l,price:i,attributeStr:o}}}},{key:"_createAddToBagViewData",value:function(e){var t=this;return function(e,n,i){var o=S.a.getLang("","index");return{disabled:e,openDefaultShop:t.props.cloudShoppingCart.openDefaultShop,hasStock:n,langObj:o,is_appointment_sell:i}}}},{key:"_createImagesListData",value:function(e){var t=this;return function(e){return{loopArray963:e.map((function(e,n){var i,o=(i=(e={$original:Object(d.internal_get_original)(e)}).$original).id,a=i.url;return t.$AF0Map[i="bjbhz"+n]=function(){return t.onClickProductDetailImg(a,n)},{id:o,url:a,_$indexKey:i,$original:e.$original}})),imagesList:e}}}},{key:"_createImagesListRnData",value:function(e){var t=this;return function(e){return{loopArray964:e.map((function(e,n){var i=(a=(e={$original:Object(d.internal_get_original)(e)}).$original).id,o=a.url,a="img-"+i,r="bjbiz"+n;return t.$AF1Map[r]=function(){return t.onClickProductDetailImg(o,n)},{id:i,url:o,$LS__temp26:a,_$indexKey2:r,$original:e.$original}})),imagesList:e}}}},{key:"_createProductGalleryData",value:function(e){var t=this;return function(){var e,n,i=(r=t.props).productDetail,o=void 0===(o=r.imgIndex)?null:o,a=r.networkType,r=r.dataLoaded,s=void 0===(s=i.videos)?[]:s,c=(i=void 0===(i=i.imagesList)?[]:i,t.isShowVideo()),l=(p=t.state).swiperCurrent,u=p.showVideoNetworkTips,p=p.isPlay;return o&&(l=o+(c?1:0)),r?(o=!["WIFI","5G","4G","3G"].includes(a.toUpperCase())||!p,t.$AF2=function(e){c&&t.eventSwiperCurrentChang(e)},p=Object(d.internal_inline_style)({display:c?"block":"none"}),e="WIFI"===a.toUpperCase(),t.$AF3=function(){return t.handleVideoPlayStatus(!1)},t.$AF4=function(){return t.handleVideoPlayStatus(!1)},n="wifi"!==a&&u?S.a.getLang("","index").index_video_network_tips:null,t.$AF6=function(e){c||t.eventSwiperCurrentChang(e)},{anonymousState__temp27:p,anonymousState__temp28:e,anonymousState__temp29:n,anonymousState__temp30:Object(d.internal_inline_style)({display:c?"none":"block"}),loopArray965:i.map((function(e,n){var i,o=(i=(e={$original:Object(d.internal_get_original)(e)}).$original).id,a=i.url;return t.$AF5Map[i="bjbjz"+n]=function(){return t.onClickProductDetailImg(a,o)},{id:o,url:a,_$indexKey3:i,$original:e.$original}})),loopArray966:i.map((function(e,n){var i,o=(i=(e={$original:Object(d.internal_get_original)(e)}).$original).id,a=i.url;return t.$AF7Map[i="bjcaz"+n]=function(){return t.onClickProductDetailImg(a,o)},{id:o,url:a,_$indexKey4:i,$original:e.$original}})),dataLoaded:r,swiperCurrent:l,swiperAutoPlay:o,videos:s,networkType:a,showVideoNetworkTips:u,imagesList:i}):null}}},{key:"_createBagProductListData",value:function(e){var t=this;return function(){var e,n=(e=t.props).productDetail,i=e.getNonAdditiveBagList,o=e.getBagProductList,a=e.optionalProductsBase,r=void 0===(e=t.state.metaType)?0:e,s=n.supportReverseElection,c=o&&o(s),l=t.listExpansion(i&&i()||[]);return{anonymousState__temp31:e=Boolean(l&&l.length&&c)?S.a.getLang("","index").index_materials_select:null,anonymousState__temp37:n=Boolean(l&&l.length&&c),loopArray967:n?l.map((function(e,n){var i,o=(i=(e={$original:Object(d.internal_get_original)(e)}).$original).uniqueId,u=void 0===(u=i.name)?"":u,p=void 0===(p=i.attrs)?"":p,m=i.e_id,_=(i=o.split("-")||[])[6]||"",g=""!==_&&_.split("/")||[],h=0,y=!1,v=((v=void 0===(v=t.state.showSelectedBagIndex)?{}:v)&&v[m]&&(y=!0),s&&1===r&&(h=2),2<g.length&&(h=1),a&&a[o]&&a[o].isOptional||(h=3),"bjcbz"+n),f=(t.$AF8Map[v]=function(e){t.onClickBagItem(e,o,g.length||0,m)},n=1===h&&Boolean(l&&l.length&&c)?S.a.getLang("","index").index_materials_max:null,Boolean(p));return{uniqueId:o,e_id:m,bag_name:u,bag_attrs:p,uniqueIdList:i,materialsIdsSring:_,materialsIdsList:g,notClickable:h,isSelected:y,_$indexKey5:v,$LS__temp33:n,$LS__temp39:f,$original:e.$original}})):[],showList:l}}}},{key:"$AF0",value:function(e){for(var t,n=arguments.length,i=Array(1<n?n-1:0),o=1;o<n;o++)i[o-1]=arguments[o];return this.$AF0Map[e]&&(t=this.$AF0Map)[e].apply(t,i)}},{key:"$AF1",value:function(e){for(var t,n=arguments.length,i=Array(1<n?n-1:0),o=1;o<n;o++)i[o-1]=arguments[o];return this.$AF1Map[e]&&(t=this.$AF1Map)[e].apply(t,i)}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){for(var t,n=arguments.length,i=Array(1<n?n-1:0),o=1;o<n;o++)i[o-1]=arguments[o];return this.$AF5Map[e]&&(t=this.$AF5Map)[e].apply(t,i)}},{key:"$AF6",value:function(e){}},{key:"$AF7",value:function(e){for(var t,n=arguments.length,i=Array(1<n?n-1:0),o=1;o<n;o++)i[o-1]=arguments[o];return this.$AF7Map[e]&&(t=this.$AF7Map)[e].apply(t,i)}},{key:"$AF8",value:function(e){for(var t,n=arguments.length,i=Array(1<n?n-1:0),o=1;o<n;o++)i[o-1]=arguments[o];return this.$AF8Map[e]&&(t=this.$AF8Map)[e].apply(t,i)}}]),i=c=x,c.$$events=["onClose","clickAccessoryItem","handleTouchMove","handleTouchMove","comboConfirmSelect","addProductToBagAction","submitFormId","$AF0","$AF1","$AF2","onVideoPlayEvent","$AF3","$AF4","$AF5","$AF6","$AF7","$AF8"],(t=i).defaultProps={productDetail:{categoryName:"",activity_ids:[],categoryId:0,productId:0,skusData:[],supportTakeaway:!0,name:"",accessoryList:[],exclusiveList:[],imageURL:"",images:[],imagesList:[],videos:[],labels:[],description:"",hasStock:!0,attributeStr:"",price:{originPrice:0,unIncludeTaxPrice:0,discountPrice:-1,unIncludeTaxDiscountPrice:-1,materialPrice:0,unTaxMaterialPrice:0,redemptionDiscountPrice:-1,unIncludeTaxRedemptionDiscountPrice:-1},quantity:0,isPreMade:0,isSoldOutForever:0,hasBoxFee:0,imgIndex:null,nameImage:"",showTrademark:!(c.$$componentPath="pages/group_meal/_group_meal/product_detail/product_detail_base"),supportReverseElection:!1},onCloseSelectSpecAction:function(){},onAccessoryItemAction:function(){},onChangeSwiperCurrent:function(){},imgIndex:null,networkType:"",showType:1,dataLoaded:!1,isParty:!1,setChangeSwiperScroll:function(){return null},optionalProductsBase:{},getNonAdditiveBagList:function(){return[]},getBagProductList:function(){return!1}},t=Object(p.a)([Object(_.inject)("shoppingBagStore","activityStore","cloudShoppingCart"),_.observer],t),Component(n(0).default.createComponent(t))},918:function(e,t,n){e.exports=n.p+"pages/group_meal/_group_meal/product_detail/product_detail_base.wxml"}},[[3927,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_detail/product_detail_base.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_detail_v3/network_error';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_detail_v3/network_error.js';	define("pages/group_meal/_group_meal/product_detail_v3/network_error.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[323],{2508:function(t,o,e){e(916)},2509:function(t,o,e){},3925:function(t,o,e){e.r(o),e(2508),o=e(5);var n=e.n(o),r=(o=e(6),o=e.n(o),e(3)),a=e.n(r),p=(r=e(9),e.n(r)),s=(r=e(7),r=e.n(r),e(0)),_=e.n(s),c=e(11);function u(){var t,o;n()(this,u);for(var e=arguments.length,r=Array(e),p=0;p<e;p++)r[p]=arguments[p];return(o=t=a()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(r)))).$usedState=["anonymousState__temp"],t.customComponents=[],a()(t,o)}e(2509),s=_.a.Component,r()(u,s),o()(u,[{key:"_constructor",value:function(t){p()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props,o=Object(c.c)("/img/common/network-failure.png");return this.$AF0=function(){t.onReload()},Object.assign(this.__state,{anonymousState__temp:o}),this.__state}},{key:"$AF0",value:function(t){}}]),s=r=u,r.$$events=["$AF0"],r.$$componentPath="pages/group_meal/_group_meal/product_detail_v3/network_error",o=s,_.a.memo(o),Component(e(0).default.createComponent(o))},916:function(t,o,e){t.exports=e.p+"pages/group_meal/_group_meal/product_detail_v3/network_error.wxml"}},[[3925,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_detail_v3/network_error.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_detail_v3/product_detail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_detail_v3/product_detail.js';	define("pages/group_meal/_group_meal/product_detail_v3/product_detail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[324],{2504:function(e,t,i){i(914)},2505:function(e,t,i){},3253:function(e,t,i){i.r(t),i(2504),t=i(16);var n=i.n(t),r=(t=i(2),i.n(t)),a=(t=i(1),i.n(t)),o=(t=i(8),i.n(t)),s=(t=i(5),i.n(t)),u=(t=i(6),t=i.n(t),i(3)),c=i.n(u),d=(u=i(9),i.n(u)),p=(u=i(7),u=i.n(u),i(15)),l=i(0),f=i.n(l),v=i(20),m=i(30),g=i(28),h=i(40),_=i(4),y=i(27),S=i.n(y),b=i(25);function k(e){e=e.filter((function(e){return"TABLEWARE"!==e.scope})).map((function(e){return(void 0===(e=e.value)?[]:e).filter((function(e){return e.selected&&!e.invalid})).map((function(e){return e.name})).join(",")})).join();var t=new RegExp(",+","g");return","===(e=","===(e=e.replace(t,",")).charAt(e.length-1)?e.substring(0,e.length-1):e).charAt(0)?e.substring(1,e.length):e}function I(e){for(var t=[],i=function(i){var n,r=(i=e[i]).id;(n=void 0===(n=i.materials)?[]:n).forEach((function(e){var i,n=e.id;(i=void 0===(i=e.exclusive)?[]:i).length<=0||i.forEach((function(e){var i=e.group_id;(void 0===(e=e.exclusive_ids)?[]:e).forEach((function(e){t.push({id:r+":"+n,exclusiveID:i+":"+e,exclusiveType:"materials"})}))}))}))},n=0;n<e.length;n++)i(n);return t}function w(e,t){t&&0!==t.length&&t.forEach((function(t){var i=t.id,r=t.exclusiveID,a=t.exclusiveType,o=r.split(":")[0],s=r.split(":")[1];e.forEach((function(t){var r,u=t.id,c=t.type;(r=void 0===(r=t.value)?[]:r).find((function(e){return"specifications"!==c&&e.selected&&u+":"+e.id===i}))&&e.forEach((function(e){var t=void 0===(t=e.value)?[]:t;""+e.id===o&&e.type===a&&(e.value=t.map((function(e){return""+e.id===s?n()({},e,{selected:!1,invalid:!0,incompatible:!0}):e})))}))}))}))}function x(e,t,i,r,a,o){var s=t;return(s=r?t.slice(0).sort((function(e,t){return(e.takeaway_sort||0)-(t.takeaway_sort||0)})).map((function(e){var t=(void 0===(t=e.materials)?[]:t).slice(0).sort((function(e,t){return(void 0===(e=e.takeaway_sort)?0:e)-(void 0===(t=t.takeaway_sort)?0:t)}));return n()({},e,{values:t})})):s).map((function(t){var r=t.name,s=t.id,u=t.materials,c=t.is_mandatory,d=t.is_multi_select,p=t.multi_number,l=t.icon_type,f="COMMON",v=(1!==(t=t.tableware_label_type)&&3!==t||(f="TABLEWARE"),(u=void 0===u?[]:u).findIndex((function(e){return Boolean(e.is_enable)}))),m=0,g=0;return a&&(m=u.findIndex((function(e){return 1===e.meta_type})),g=u.findIndex((function(e){return 2===e.meta_type}))),{title:r,icon_type:l,id:s,skuID:e,type:"materials",scope:f,isMandatory:Boolean(c),isMultiSelect:Boolean(d),multiNumber:p,value:u.map((function(e,t){var r=e.is_enable,u=!1;return 0<i.length?u=-1!==i.indexOf(s+":"+e.id):(u=Boolean(c)&&t===v,a&&(o&&0<=g&&(u=t===g),!o)&&0<=m&&(u=t===m)),n()({},e,{invalid:!r,isRecommend:Boolean(c)&&0===t,selected:u})}))}}))}function D(e,t,i){var n,r,o,s,u=0,c=-1,d=!1,p=(0<e.length&&(o=(s=a()(e,1)[0]).price,s=s.discount_price,u=Number(void 0===o?0:o),void 0!==s)&&(d=!0,c=Number(s)),0<t.length&&(r=(n=t[0]).value.filter((function(e){return e.selected&&!e.invalid})).map((function(e){return n.id+":"+e.id})).join(";"))&&(";"===r.charAt(r.length-1)&&(r=r.substring(0,r.length-1)),o=e.find((function(e){return r===e.specifications})))&&(s=o.price,t=o.discount_price,u=Number(s),void 0!==t)&&(d=!0,c=Number(t)),0);return(e=[]).push.apply(e,S()(i)),e.forEach((function(e){e=(void 0===(e=e.value)?[]:e).filter((function(e){return e.selected&&!e.invalid})).reduce((function(e,t){return Object(b.d)(e,Number(t.price))}),0),p=Object(b.d)(p,e)})),{originPrice:u=Object(b.d)(u,p),discountPrice:c=d&&0<=c?Object(b.d)(c,p):c,materialPrice:p}}i(10);var P,E=i(36),C=(i(2505),i(26)),L={categoryId:0,productId:0,skusData:[],supportTakeaway:!0,name:"",accessoryList:[],exclusiveList:[],imageURL:"",images:[],videos:[],labels:[],description:"",hasStock:!0,attributeStr:"",price:{originPrice:0,discountPrice:0,materialPrice:0},quantity:0,isPreMade:0,isSoldOutForever:0,hasBoxFee:0,imgIndex:null,nameImage:"",showTrademark:!1,supportReverseElection:!1,product_tags:[]};function M(){var e,t,i=this;s()(this,M);for(var u,d,p,l=arguments.length,f=Array(l),v=0;v<l;v++)f[v]=arguments[v];return(t=e=c()(this,(t=M.__proto__||Object.getPrototypeOf(M)).call.apply(t,[this].concat(f)))).$usedState=["anonymousState__temp","$compid__2598","isShowContent","productDetail","networkType","imgIndex","dataLoaded","isError","productId","needRefreshMenu","optionalProductsBase","__fn_on","menuStore","cloudShoppingCart","isParty","shoppingBagStore"],e.bagProductList=function(t){var i=e.getNonAdditiveBagList()||[];return!(!t||!i.length)},e.checkOptionalProducts=(p=o()(r.a.mark((function t(n,o,s){var u,c,d,p,l,f,v,m;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return f=((f=((f=e.props.cloudShoppingCart)||{}).shop)||{}).id,v=(d=o||{}).accessoryList,p=d.categoryId,l=d.productId,d=void 0===(d=d.skusData)?[]:d,v=function(e){var t=[],i=[],n=(e.filter((function(e){return"materials"===e.type})).forEach((function(e){var n=e.id;(void 0===(e=e.value)?[]:e).forEach((function(e){var r=e.name;e.selected&&!e.invalid&&(t.push(n+":"+e.id),i.push(n+":"+r))}))})),[]);return e.filter((function(e){return"specifications"===e.type})).forEach((function(e){var t=e.id;e=(void 0===(e=e.value)?[]:e).filter((function(e){return e.selected&&!e.invalid})).map((function(e){return t+":"+e.id})),n.push.apply(n,S()(e))})),[[],t,n,i]}(v),v=a()(v,1),u=v[0],v=void 0,0<u.length?(c=d.find((function(e){return u[0]===e.specifications})))&&(v=c=c.id):0<d.length&&(c=a()(d,1),v=d=(d=c[0]).id),d={categoryId:p,optionalProducts:n&&n.length?n.map((function(e){var t=(e=e||{}).productId,i=e.skuId,n=e.skuNo,r=e.uniqueId;return{categoryId:e.categoryId,materialIds:(e=e.materialIds)&&e.length?e.map((function(e){return Number(e.split(":")[1])})):[],productId:t,skuId:i,skuNo:n,uniqueNo:r}})):[],productId:l,shopId:f,skuId:v},t.next=10,Object(h.E)(d);case 10:f=(l=(p=t.sent)||{}).code,v=l.data,0===f&&v&&v.length?(m={},v.forEach((function(e){m[(e||{}).uniqueNo]=e})),e.setState({optionalProductsBase:m},(function(){var t=e.bagProductList(!0);e.setProductDetail(s,t)}))):e.setState({optionalProductsBase:{},dataLoaded:!0,productDetail:o});case 13:case"end":return t.stop()}}),t,i)}))),function(e,t,i){return p.apply(this,arguments)}),e.getProductDetail=(d=o()(r.a.mark((function t(n){var a,o,s,u,c,d;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.setState({isError:!1,isShowContent:!0,productId:n,dataLoaded:!1,productDetail:L}),t.prev=1,a=(a=(c=e.props).shoppingBagStore).isAppointmentStatus,o=(c=c.cloudShoppingCart).shop,s=c.takeoutAddress,u=c.grouponDateDay,c=c.isShopSupportAppointment,t.next=7,e.getMergedProductDetail(o.id,n,u);case 7:if(d=t.sent){t.next=10;break}return t.abrupt("return");case 10:d.is_appointment_sell=c&&d.is_appointment_sell,e.setProductDetail({integratedProductInfo:d,isAppointmentStatus:a,takeoutAddress:s}),t.next=17;break;case 14:t.prev=14,t.t0=t.catch(1),e.setState({isError:!0});case 17:case"end":return t.stop()}}),t,i,[[1,14]])}))),function(e){return d.apply(this,arguments)}),e.getMergedProductDetail=(u=o()(r.a.mark((function t(n,o,s){var u,c,d,p,l,f,v,m;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return u=(u=e.props.menuStore).fetchDynamicGroupProductDetail,t.next=4,Promise.all([u(n,o,s),e.fetchStaticProductDetail(o)]);case 4:if(u=t.sent,d=a()(u,2),p=(l=(c=d[0])||{}).code,l=l.data,f=(v=(d=d[1])||{}).code,v=v.data,-600===p)return e.setState({isError:!0,needRefreshMenu:!0}),C.a.script("group product detail: dynamicCode is -600","/index/getMenuV3",{shopId:n,productId:o,dynamicRes:c}),t.abrupt("return",null);t.next=14;break;case 14:if(0===p&&0===f&&l&&v){t.next=18;break}return e.setState({isError:!0}),C.a.script("group product detail: fetch data failed","/index/getMenuV3",{dynamicCode:p,staticCode:f,shopId:n,productId:o,dynamicRes:c,staticRes:d}),t.abrupt("return",null);case 18:if(m=(m=void 0===(m=l.products)?[]:m)&&m[0]){t.next=24;break}return e.setState({isError:!0}),C.a.script("group product detail: products is empty","/index/getMenuV3",{dynamicRes:c}),t.abrupt("return",null);case 24:return t.abrupt("return",e.mergeProductData(m,v));case 25:case"end":return t.stop()}}),t,i)}))),function(e,t,i){return u.apply(this,arguments)}),e.setProductDetail=function(t,i){var r=function(e,t,i,r){var a,o,s=void 0===(s=e.skus)?[]:s,u=e.support_takeaway,c=void 0===(c=e.labels)?[]:c,d=e.name,p=e.description,l=void 0===(l=e.images)?[]:l,f=void 0===(f=e.videos)?[]:f,v=void 0!==(v=e.is_appointment_sell)&&v,m=void 0===(m=e.product_tags)?[]:m,g=l&&l[0]&&l[0].url?l[0].url:"",h=[],_=[],y=(void 0===(y=e.specifications)?[]:y)||[],b=s||[],P=b.find((function(e){return Boolean(e.is_enable)})),E=[],C=!1,L=(b.forEach((function(e){Boolean(e.is_enable)&&(C=!0,!t||e.appointable?E.push(e.specifications):C=!1)})),y=y.map((function(e){var t=e.id;return{title:e.name,id:t,type:"specifications",skuID:0,isMandatory:!0,isMultiSelect:!1,multiNumber:1,value:(void 0===(e=e.values)?[]:e).map((function(e,i){var r,a=-1===E.indexOf(r=t+":"+(r=e.id));return n()({},e,{isRecommend:0===i,invalid:a,incompatible:!1,selected:P&&P.specifications===r})}))}})),!1),M=void 0,B=b.find((function(e){return""===e.specifications})),A=[],N=!1;return(M=B||(t?b.find((function(e){return Boolean(e.is_enable)&&Boolean(e.appointable)}))||0<b.length?b[0]:null:b.find((function(e){return Boolean(e.is_enable)}))||0<b.length?b[0]:null))&&(a=(B=M).id,M=void 0===(M=B.material_groups)?[]:M,N=void 0!==(o=B.support_reverse_election)&&o,L=void 0!==(o=B.appointable)&&o,y=y.map((function(e){return n()({},e,{skuID:a})})),_=x(a,M,[],i,N,r),h.push.apply(h,S()(y)),h.push.apply(h,S()(_)),w(h,A=I(M))),{exclusiveList:A,categoryId:e.category_id,productId:e.id,skusData:s||[],supportTakeaway:1===u,name:d,accessoryList:h,imageURL:g,images:l,videos:f,labels:c,description:p,hasStock:C&&v,is_appointment_sell:v,price:D(b,y,_),quantity:0,isPreMade:Number(e.is_premade)||0,isSoldOutForever:Number(e.is_sold_out_forever)||0,hasBoxFee:Number(e.has_box_fee)||0,attributeStr:k(h),imgIndex:null,nameImage:e.name_image,showTrademark:e.show_trademark,appointable:L,supportReverseElection:N,product_tags:m}}((r=t||{}).integratedProductInfo,r.isAppointmentStatus,!!r.takeoutAddress,i),a=void 0!==(a=(i=r||{}).supportReverseElection)&&a,o=(i=i.productId,e.getNonAdditiveBagList()||[]);a&&i!==e.pId&&o&&o.length?(e.pId=i,e.checkOptionalProducts(o,r,t)):(e.pId=i,e.setState({dataLoaded:!0,productDetail:r}))},e.getNonAdditiveBagList=function(){return[].filter((function(e){var t=(e||{}).type;return!("IShoppingBagItem"!==(void 0===t?"":t)||void 0!==(t=e.supportReverseElection)&&t)||!1}))||[]},e.closeSelectSpecification=function(){e.pId=null,e.setState({dataLoaded:!1,isShowContent:!1}),m.a.getInstance().events.trigger(_.c.eventNames.closeSelectSpecification)},e.productDetailItemClickAction=function(t,i){"number"==typeof(t=function(e,t,i,r){var a,o,s,u,c,d=e.type,p=e.id,l=t.id;return e=i.supportReverseElection||!1,t=void 0===(t=i.skusData)?[]:t,"specifications"===d?(i.accessoryList.filter((function(e){return"specifications"===e.type})).forEach((function(e){var t;(t=void 0===(t=e.value)?[]:t).forEach((function(e){}))})),o=t.find((function(e){return e.specifications===p+":"+l})),c=[],a=0,o&&(s=o.id,u=o.material_groups,e=void 0!==(o=o.support_reverse_election)&&o,a=s,c=void 0===u?[]:u),o=x(a,c,[],r),s=[],u=i.accessoryList.filter((function(e){return"specifications"===e.type})).map((function(e){var t=void 0===(t=e.value)?[]:t;return n()({},e,{skuID:a,isMandatory:!0,isMultiSelect:!1,incompatible:!1,multiNumber:1,value:t.map((function(e){var t=e.id;return n()({},e,{selected:t===l})}))})})),s.push.apply(s,S()(u)),s.push.apply(s,S()(o)),w(s,r=I(c)),n()({},i,{exclusiveList:r,accessoryList:s,supportReverseElection:e,price:D(t,u,o),attributeStr:k(s),quantity:0})):(w(c=i.accessoryList.map((function(e){var t,i,r,a,o=e.type,s=e.id,u=void 0===(u=e.value)?[]:u;return o===d&&p===s&&0<u.length?(t=e.isMandatory,i=e.isMultiSelect,r=u.filter((function(e){return e.selected&&!e.invalid&&p===s})).length,-1!==(a=u.filter((function(e){return e.selected})).map((function(e){return e.id}))).indexOf(l)?(a=a.filter((function(e){return e!==l})),--r<0&&(r=0)):(a.push(l),r+=1),n()({},e,{value:u.map((function(e){var a;return e.incompatible=!1,t?i?r<=0?e:(a=e.selected,l===e.id&&(a=!a),n()({},e,{selected:a,invalid:!e.is_enable})):n()({},e,{selected:e.id===l,invalid:!e.is_enable}):i?(a=e.selected,l===e.id&&(a=!a),n()({},e,{selected:a,invalid:!e.is_enable})):(a=(!(a=e.selected)||e.id!==l)&&e.id===l,n()({},e,{selected:a,invalid:!e.is_enable}))}))})):"specifications"===o?e:n()({},e,{value:u.map((function(e){return n()({},e,{invalid:!e.is_enable,incompatible:!1})}))})})),i.exclusiveList),c=c.map((function(e){var t,i,r,a=e.multiNumber,o=e.type;return a>=(r=void 0===(r=e.value)?[]:r).length||!1===e.isMultiSelect||(t=r.filter((function(e){return e.selected&&!e.invalid})).length,i=r.filter((function(e){return e.selected})).map((function(e){return e.id})),"specifications"===o)?e:n()({},e,{value:r.map((function(e){var r=i.indexOf(e.id)<0;return a<=t?n()({},e,{invalid:r}):e}))})})),n()({},i,{accessoryList:c,price:D(t,c.filter((function(e){return"specifications"===e.type})),c.filter((function(e){return"materials"===e.type}))),attributeStr:k(c),quantity:0}))}(t,i,e.state.productDetail,!!e.props.cloudShoppingCart.takeoutAddress))?e.changeSwiperCurrent(t||null):t&&(e.setState({productDetail:t}),e.changeSwiperCurrent((i=t&&t.imgIndex||null)||null))},e.setChangeSwiperScroll=function(t){e.changeScrollViewForRn=t},e.changeSwiperCurrent=function(){e.setState({imgIndex:0<arguments.length&&void 0!==arguments[0]?arguments[0]:null})},e.networkStatusChange=function(){g.a.getNetworkType((function(t){e.setState({networkType:void 0===(t=t.networkType)?"":t})})),g.a.onNetworkStatusChange((function(t){e.setState({networkType:t.networkType})}))},e.showShareMenu=function(){var t=(r=e.state.productDetail).name,i=r.imageURL,n=r.productId,r=r.skusData;Object(E.a)().shareProductData={name:t,productId:n,imgUrl:i,skuId:0<r.length?r[0].id:0}},e.handleTouchMove=function(e){e.preventDefault(),e.stopPropagation()},e.onRetry=function(){var t=(i=e.state).needRefreshMenu,i=i.productId;t&&e.props.onGrayRetry?(e.props.onGrayRetry(),e.closeSelectSpecification()):(t=_.c.eventNames.groupProductDetail,m.a.getInstance().events.trigger(t,i))},e.customComponents=["ProductDetailBase"],c()(e,t)}y=l.PureComponent,u()(M,y),t()(M,[{key:"_constructor",value:function(e){d()(M.prototype.__proto__||Object.getPrototypeOf(M.prototype),"_constructor",this).call(this,e),this.state={productDetail:n()({},L),isShowContent:!1,networkType:"",imgIndex:null,dataLoaded:!1,isError:!1,productId:0,needRefreshMenu:!1,optionalProductsBase:{}},this.$$refs=new f.a.RefsArray}},{key:"componentDidMount",value:function(){m.a.getInstance().events.on(_.c.eventNames.groupProductDetail,this.getProductDetail),this.networkStatusChange()}},{key:"componentWillUnmount",value:function(){m.a.getInstance().events.off(_.c.eventNames.groupProductDetail)}},{key:"fetchStaticProductDetail",value:(P=o()(r.a.mark((function e(t){var i,n,a,o,s,u,c,d,p,l;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=(i=(o=(o=this.props.menuStore||{}).groupMenuStaticData)||{}).cosData,i=((void 0===(i=i.staticMap)?{}:i)[t]||{}).static_product_url,(n=((n=void 0===n?{}:n)||{}).cos_domain)&&i){e.next=7;break}return C.a.script("group product detail: miss cos link","/index/getMenuV3",{cos_domain:n,staticUrl:i,productId:t,groupMenuStaticData:o}),e.abrupt("return");case 7:return a=Date.now(),e.next=10,Object(h.S)(""+n+i);case 10:return o=e.sent,s=Date.now()-a,u=(l=o||{}).profile,c=l.apiTime,d=l.status,p=l.code,l=l.msg,2e3<s&&C.a.script("group product detail: fetch static detail took too long","/index/getMenuV3",{profile:u,cosUrl:""+n+i,cosTime:s,apiTime:c,status:d,code:p,msg:l}),e.abrupt("return",o);case 15:case"end":return e.stop()}}),e,this)}))),function(e){return P.apply(this,arguments)})},{key:"mergeProductData",value:function(e,t){var i=[],r=(this.props.cloudShoppingCart||{}).takeoutAddress;return(t.skus||[]).forEach((function(a){var o,s,u,c=void 0===(c=a.material_groups)?[]:c,d=void 0===(d=a.images)?[]:d;(u=(e.skus||{})[u=a.id])&&(d&&d.length&&(t.images=t.images.concat(d)),d=u.is_enable,o=u.material,s=u.material_group,u=c.map((function(e){var t=(s[e.id]||{}).tableware_label_type,i=(i=void 0===(i=e.materials)?[]:i).filter((function(e){var t=!!r;return 0===(e=(o[e.id]||{}).use_scene)||1===e&&!t||2===e&&t})).map((function(e){var t=o[e.id]||{};return n()({},e,t)}));return n()({},e,{tableware_label_type:t,materials:i})})),c=n()({},a,{is_enable:d,material_groups:u}),i.push(c))})),n()({},e,t,{skus:i})}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var e=this.$prefix,t=(e=Object(l.genCompid)(e+"$compid__2598"),(e=a()(e,2))[0]),i=(e=e[1],void 0!==(i=this.__props.isParty)&&i),n=(d=this.__state).productDetail,r=d.isShowContent,o=d.networkType,s=d.imgIndex,u=d.dataLoaded,c=d.isError,d=void 0===(d=d.optionalProductsBase)?{}:d,p=Object(l.internal_inline_style)({elevation:2});return r&&l.propsManager.set({productDetail:n,networkType:o,showType:1,isError:c,dataLoaded:u,imgIndex:s,onRetry:this.onRetry,onAccessoryItemAction:this.productDetailItemClickAction,onCloseSelectSpecAction:this.closeSelectSpecification,onChangeSwiperCurrent:this.changeSwiperCurrent,onShareAction:this.showShareMenu,isParty:i,setChangeSwiperScroll:this.setChangeSwiperScroll,optionalProductsBase:d,getNonAdditiveBagList:this.getNonAdditiveBagList,getBagProductList:this.bagProductList},e,t),Object.assign(this.__state,{anonymousState__temp:p,$compid__2598:e}),this.__state}}]),y=u=M,u.$$events=["handleTouchMove","closeSelectSpecification"],u.$$componentPath="pages/group_meal/_group_meal/product_detail_v3/product_detail",t=y,t=Object(p.a)([Object(v.inject)("activityStore","shoppingBagStore","cloudShoppingCart","menuStore"),v.observer],t),Component(i(0).default.createComponent(t))},914:function(e,t,i){e.exports=i.p+"pages/group_meal/_group_meal/product_detail_v3/product_detail.wxml"}},[[3253,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_detail_v3/product_detail.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_detail_v3/product_detail_base';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_detail_v3/product_detail_base.js';	define("pages/group_meal/_group_meal/product_detail_v3/product_detail_base.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[325],{2506:function(t,e,o){o(915)},2507:function(t,e,o){},3924:function(t,e,o){o.r(e),o(2506),e=o(16);var n,i=o.n(e),a=(e=o(1),o.n(e)),r=(e=o(27),o.n(e)),s=(e=o(5),o.n(e)),c=(e=o(6),e=o.n(e),o(3)),l=o.n(c),u=(c=o(9),o.n(c)),p=(c=o(7),c=o.n(c),o(15)),d=o(0),m=o.n(d),_=o(20),g=o(47),h=o(11),y=o(4),v=o(28),f=(o(2507),o(12)),S=o(10),b=o(13),$=o(30),A=o(35),w=o(79),k=o(18),C=y.c.hosts;function x(){var t,e;s()(this,x);for(var o=arguments.length,n=Array(o),c=0;c<o;c++)n[c]=arguments[c];return(e=t=l()(this,(e=x.__proto__||Object.getPrototypeOf(x)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp13","anonymousState__temp18","anonymousState__temp19","anonymousState__temp34","loopArray946","loopArray947","$compid__2623","$compid__2624","$compid__2625","$compid__2626","isError","dataLoaded","anonymousState__temp","imgUrl","hosts","nameImage","showTrademark","adjustLabels","$AC__143","Cfg","showType","anonymousState__temp2","anonymousState__temp3","name","description","quantity","swiperCurrent","showVideoNetworkTips","isPlay","selectedBagIndex","metaType","showSelectedBagIndex","setChangeSwiperScroll","productDetail","getNonAdditiveBagList","cloudShoppingCart","shoppingBagStore","getBagProductList","imgIndex","networkType","optionalProductsBase"],t.handleChangeSwiperForRn=function(t){return null},t.checkAdditivesMetaType=function(){var e=t.props.productDetail,o=t.state.metaType,n=e.accessoryList;e.supportReverseElection&&n&&n.map((function(e){(e=e.value)&&e.map((function(e){var n=e.selected;e=e.meta_type,n&&e&&o!==e&&t.setState({metaType:e})}))}))},t.submitFormId=function(t){(t=t.detail.formId)&&"the formId is a mock one"!==t&&Object(g.b)({formId:t})},t.showAuthLocationTipsModal=function(){f.a.showModal({title:"加入购物车失败",content:"选择门店后才可加购商品,你可手动选择门店 或 开启定位授权, 以便阿喜为你推荐最近门店",cancelText:"选择门店",cancelColor:"#000",confirmText:"授权定位",confirmColor:"#CB9964",onCancelPress:function(){k.b.to(y.c.routes.groupSelectShop)},onConfirmPress:function(){Object(w.c)({refreshCallback(){$.a.getInstance().events.trigger(y.c.eventNames.refreshMenu)}})}})},t.addProductToBagAction=function(){var e=(s=t.props).productDetail,o=s.cloudShoppingCart,n=s.onCloseSelectSpecAction,i=o.addShoppingCartAction,s=o.isCanAddPurchase;o.openDefaultShop?(t.showAuthLocationTipsModal(),t.onClose()):s&&e.hasStock&&e.is_appointment_sell&&setTimeout((function(){var o,s=[],c=(e.accessoryList.filter((function(t){return"materials"===t.type})).forEach((function(t){var e=t.id;(void 0===(t=t.value)?[]:t).forEach((function(t){t.selected&&!t.invalid&&s.push({groupId:e,id:t.id,no:t.no})}))})),[]),l=(e.accessoryList.filter((function(t){return"specifications"===t.type})).forEach((function(t){var e=t.id;t=(void 0===(t=t.value)?[]:t).filter((function(t){return t.selected&&!t.invalid})).map((function(t){return e+":"+t.id})),c.push.apply(c,r()(t))})),-1),u="";0<c.length?(o=e.skusData.find((function(t){return c[0]===t.specifications})))&&(l=o.id,u=o.no):0<e.skusData.length&&(l=(o=a()(e.skusData,1)[0]).id,u=o.no),i({editType:1,tablewareSwitchType:0,optionFrom:2,product:{productId:e.productId,quantity:t.state.quantity,skuId:l,skuNo:u,materials:s}},n,n)}),0)},t.getTotalQuantity=function(){var e=t.props.cloudShoppingCart;return t.props.productDetail.isPreMade?e.freshProductCount:e.teaProductCount},t.getRemainingQuantity=function(){var e=t.props.productDetail.isPreMade,o=(n=(i=t.props.cloudShoppingCart).shop||{}).tea_surplus_stock,n=n.fresh_surplus_stock,i=e?i.freshProductCount:i.teaProductCount;return e?(void 0===n?0:n)-i:(void 0===o?0:o)-i},t.addQuantity=function(){var e=t.state.quantity;t.checkQuantity()?t.checkQuantityLimit(e)||t.setState({quantity:e+=1}):t.tipsNotAdd()},t.minusQuantity=function(){1<t.state.quantity&&t.setState({quantity:t.state.quantity-1})},t.handleBlurAction=function(e){t.checkQuantityLimit(e)?t.setState({quantity:t.getRemainingQuantity()||1}):t.setState({quantity:e})},t.checkQuantity=function(){var e,o=void 0===(e=(i=t.state).quantity)?0:e,n=void 0===(e=i.selectedBagIndex)?{}:e,i=Object.keys(n||{})||[],a=!0;return i&&i.length&&i.forEach((function(){var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:"";e&&n[e]&&(e=(""===(e=e.split("-")[5]||"")?[]:e.split("/")).length||0,o+e>=t.materialMax)&&(a=!1)})),a},t.tipsNotAdd=function(){f.a.showToast({title:S.a.getLang("","index").index_materials_tips_restrict,icon:"none"})},t.isSelectedAdd=function(){var e=t.state.selectedBagIndex,o=!1,n="";for(n in e)e[n]&&(o=!0);return o},t.getSelectedId=function(){var e=t.state.selectedBagIndex,o="",n="";for(n in e)e[n]&&(o=n);return o},t.comboConfirmSelect=function(){t.props.onComboConfirmSelect&&t.props.onComboConfirmSelect()},t.shareProduct=function(){t.props.onShareAction&&t.props.onShareAction()},t.estimateScrollHeight=function(e,o){var n=(a=t.props).dataLoaded,i=a.getBagProductList,a=a.productDetail.supportReverseElection,r=50,s=50,c=v.a.getSysInfo(),l=!1,u=(u=(u=c.screenHeight||500)-(p=c.statusBarHeight||0)-44-((l="ios"===c.platform.toLocaleLowerCase()||"devtools"===c.platform.toLocaleLowerCase()||l)?0:60))/(l=v.a.getLayoutRatio()||1)||0,p=(p+42)/l||0;return 0===e?780<=c.screenHeight?1===o?s=r=310:(s=r=280,i&&i(a)&&(s=r=220)):(s=r=160,i&&i(a)&&(s=r=80)):1===e?s=r=780<=c.screenHeight?180:70:2<=e&&(s=v.a.checkIsIPhoneXSeries?(r=30,120):r=30),"android"===c.platform.toLocaleLowerCase()&&((r-=50)<30&&(r=30),(s-=50)<30)&&(s=30),[r=n?r:(u-960-p)/2,s,p]},t.isShowGallery=function(){var e=void 0===(e=t.props.productDetail.images)?[]:e,o=t.isShowVideo();return!!(0<e.length||o)},t.isShowVideo=function(){var e=void 0===(e=t.props.productDetail.videos)?[]:e;return!!(v.a.checkSDKVersion("2.4.0",!0)&&e[0]&&e[0].url)},t.updateIsShowVideoNetworkTips=function(){t.setState({showVideoNetworkTips:!!(0<arguments.length&&void 0!==arguments[0]&&arguments[0])})},t.getVideo=function(t,e){return m.a.createVideoContext(t,e)||{}},t.eventSwiperCurrentChang=function(e){e=void 0===(e=e.detail.current)?0:e,t.getVideo("productvideo",t).pause(),t.setState({swiperCurrent:e})},t.listExpansion=function(t){var e=[];return t&&t.length&&t.forEach((function(t){for(var o,n=(o=t||{}).quantity,a=void 0===(o=o.uniqueId)?"":o,r=0;r<n;r++)e.push(i()({},t,{e_id:a+(r+1)}))})),e},t.onVideoPlayEvent=function(){t.setState({isPlay:!0}),t.updateIsShowVideoNetworkTips(!1)},t.onVideoClick=function(){t.setState({isPlay:!0}),t.updateIsShowVideoNetworkTips(!1)},t.onClickProductDetailImg=function(e){var o=t.props.productDetail.images,n=[];(void 0===o?[]:o).map((function(t){(t=void 0===(t=(t||{}).url)?"":t)&&n.push(t)})),n.length&&Object(h.d)({urls:n,currentUrl:e})},t.handleVideoPlayStatus=function(e){t.setState({isPlay:e})},t.isShowBagProductList=function(){var e=void 0!==(e=((e=(o=t.props).productDetail)||{}).supportReverseElection)&&e,o=(o=o.getNonAdditiveBagList)&&o()||[];return!(!e||!o.length)},t.onClickBagItem=function(e,o,n,i){var a=(r=t.props).productDetail,r=void 0===(r=r.optionalProductsBase)?{}:r,s=(a=void 0!==(a=(a||{}).supportReverseElection)&&a,(e=((e||{}).currentTarget||{}).dataset||{}).uid),c=e.materialsquantity,l=(p=t.state).quantity,u=void 0===(u=p.metaType)?0:u,p=p.showSelectedBagIndex,d={},m={};o=o||(void 0===s?"":s),s=i||e.eid,(n||(void 0===c?0:c)||0)+(void 0===l?0:l)>t.materialMax?t.tipsNotAdd():a&&1===u||((r[o]||{}).isOptional?(o&&(d[o]=!(i=p[s]||!1),m[s]=!i),t.setState({selectedBagIndex:d,showSelectedBagIndex:m})):f.a.showToast({icon:"none",title:S.a.getLang("","index").index_reverse_election_tip}))},t.onClose=function(){var e=(e=t.props).productDetail;t.updateIsShowVideoNetworkTips(!0),t.setState({isPlay:!1,swiperCurrent:1}),t.props.onCloseSelectSpecAction(),e=e.productId,b.a.postUserBase({type:"click",data:{eventId:"1.3.6.3",goodsid:e}})},t.handleTouchMove=function(t){t.preventDefault(),t.stopPropagation()},t.handleRetry=function(){t.props.onRetry&&t.props.onRetry()},t.$AF0Map={},t.$AF1Map={},t.$AF5Map={},t.$AF7Map={},t.$AF8Map={},t.customComponents=["AnimatedView","NetWorkError","AdapterXrEmpty","AdderSubtracter"],l()(t,e)}n=d.Component,c()(x,n),e()(x,[{key:"_constructor",value:function(t){u()(x.prototype.__proto__||Object.getPrototypeOf(x.prototype),"_constructor",this).call(this,t),this.materialMax=3,this.state={quantity:1,swiperCurrent:0,showVideoNetworkTips:!0,isPlay:!1,selectedBagIndex:{},metaType:0,showSelectedBagIndex:{}},this.$$refs=new m.a.RefsArray}},{key:"componentDidMount",value:function(){(0,this.props.setChangeSwiperScroll)(this.handleChangeSwiperForRn)}},{key:"clickAccessoryItem",value:function(t,e){var o=(n=this.props).productDetail,n=n.getNonAdditiveBagList,i=e.invalid,a=e.incompatible,r=e.meta_type;if((o=void 0!==(o=(o||{}).supportReverseElection)&&o)&&(1===r&&this.setState({selectedBagIndex:{},showSelectedBagIndex:{},metaType:1}),2===r)){if(!((o=n&&n()||[])&&0<o.length))return f.a.showToast({title:S.a.getLang("","index").index_toast_tips_a,icon:"none"}),null;this.setState({metaType:2})}i?a&&f.a.showToast({title:S.a.getLang("","index").index_conflicting_attributes,icon:"none"}):this.props.onAccessoryItemAction(t,e)}},{key:"checkQuantityLimit",value:function(){var t=0<arguments.length&&void 0!==arguments[0]?arguments[0]:0,e=this.props.productDetail.isPreMade,o=void 0===(o=(n=this.props.cloudShoppingCart.shop||{}).tea_surplus_stock)?0:o,n=void 0===(n=n.fresh_surplus_stock)?0:n;return t=this.getTotalQuantity()+t,(e&&n&&n<=t||!!(!e&&o&&o<=t))&&(f.a.showToast({title:"茶饮/鲜食已达到门店选购上限",icon:"none"}),!0)}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=Object(d.genCompid)(t+"$compid__2623"),o=(e=a()(e,2))[0],n=(e=e[1],Object(d.genCompid)(t+"$compid__2624")),i=(n=a()(n,2))[0],r=(n=n[1],Object(d.genCompid)(t+"$compid__2625")),s=(r=a()(r,2))[0],c=(r=r[1],Object(d.genCompid)(t+"$compid__2626")),l=(c=a()(c,2))[0],u=(c=c[1],(g=this.__props).showType),p=g.dataLoaded,m=g.isError,_=g.shoppingBagStore.shopMonetaryUnit,g=void 0===(g=(L=g.productDetail).name)?"":g,h=void 0===(h=L.nameImage)?"":h,f=void 0!==(f=L.showTrademark)&&f,b=void 0===(b=L.accessoryList)?[]:b,$=void 0===($=L.description)?"":$,w=L.labels,k=void 0===(k=L.supportTakeaway)||k,x=void 0===(x=L.isSoldOutForever)?0:x,I=void 0===(I=L.imageURL)?"":I,L=void 0===(L=L.product_tags)?[]:L,P=(P=[]).concat(void 0===w?[]:w),B=(k||(P=P.concat({name:S.a.getLang("","index").index_no_support_delivery,id:10086,label_color:"#DBA871"})),L&&L.length&&(0===(w=L[0].type)?P.unshift({id:1111,name:Object(A.b)("index").index_menu_new_tag,label_color:"#5AA541"}):1===w?P.unshift({id:2222,name:Object(A.b)("index").index_menu_back_tag,label_color:"#DBA871"}):2===w&&P.unshift({id:3333,name:Object(A.b)("index").index_menu_upgrade_tag,label_color:"#E25E5C"})),k=this.estimateScrollHeight(b.length,x),L=a()(k,3),L={height:v.a.setViewHeight((w=L[0])+(k=L[2])+(x=L[1])+380+(1===u?226:120),"rpx",!0)+"px"},I=I||y.c.hosts.cdn+"/img/common/icon_placeholder.png",this.isShowGallery()),T=(w=v.a.unitRpxToPx(w+k+x)+"px",this.checkAdditivesMetaType(),k=Boolean(B)?this._createProductGalleryData(t+"biihzzzzzz")():null,x=1===u?this._createBottomFromMenuData(t+"biiizzzzzz")():null,t=this._createBottomFromComboData(t+"biijzzzzzz")(),{name:"fromBottomToTop",duration:300}),F=(w={display:"flex",flex:1,flexDirection:"column",justifyContent:"center",alignItems:"center",width:"100%",left:0,top:w,bottom:0,position:"absolute"},L=Object(d.internal_inline_style)(L),S.a.getLang("","index").index_tea_description),D={opacity:{timing:"ease",value:p?0:1,duration:200}},M=Object(d.internal_inline_style)({width:"100%"}),j=(B=Boolean(B),b.filter((function(t){return"TABLEWARE"!==t.scope&&t.value&&0<t.value.length}))),O=0<P.length?P.map((function(t,e){var o=(t={$original:Object(d.internal_get_original)(t)}).$original,n=o.label_color,i=o.border_color,a=o.id,r=n||i||"#DBA871";return{label_color:n,border_color:i,labelName:o.name,id:a,lColor:r,$LS__temp8:0<P.length?""+a:null,$LS__temp10:0<P.length?Object(d.internal_inline_style)({backgroundColor:r}):null,$LS__temp12:0<P.length?Object(d.internal_inline_style)({color:r}):null,$original:t.$original}})):[];return b=m?[]:b.filter((function(t){return"TABLEWARE"!==t.scope&&t.value&&0<t.value.length})).map((function(t,e){var o=void 0===(o=(a=(t={$original:Object(d.internal_get_original)(t)}).$original).title)?"":o,n=void 0===(n=a.value)?[]:n,i=a.id,a=void 0===(a=a.icon_type)?"":a,r=""+i,s=m?[]:n.map((function(e,o){var n=(l=(e={$original:Object(d.internal_get_original)(e)}).$original).name,i=l.invalid,a=l.isRecommend,r=l.selected,s=l.incompatible,c=l.price,l=l.no,u=c,p="b-select-spec-acsy-item b-select-spec-acsy-item-nml",m="b-select-spec-acsy-item-tlt-nml",g="b-select-spec-acsy-item-price",h=(i||s?(p="b-select-spec-acsy-item b-select-spec-acsy-item-dis",m="b-select-spec-acsy-item-tlt-dis",g="b-select-spec-acsy-item-price-z-del"):r&&(p="b-select-spec-acsy-item b-select-spec-acsy-item-sel",m="b-select-spec-acsy-item-tlt-sel",g="b-select-spec-acsy-item-price-z-sel"),a&&(p+=" b-select-spec-acsy-item-star-padding"),y.c.hosts.cdn+(r?"/img/index/n_shadow_yellow_star.png":"/img/index/n_yellow_star.png")),v=u&&0<Number(u)?""+_+Number(u):null,f=u&&0<Number(u);return{valName:n,invalid:i,isRecommend:a,selected:r,incompatible:s,attPrice:c,skuNo:l,finalAttPrice:u,vClsName:p,tClsName:m,pClsName:g,recommendImgUrl:h,key:o,id:t.id,title:t.title,value:t.value,icon_type:t.icon_type,$LS__temp17:v,$LS__temp36:f,$original:e.$original}}));return{id:i,title:o,value:n,icon_type:a,$LS__temp15:r,$AC__142:s,$original:t.$original}})),d.propsManager.set({animate:T,style:w},e,o),m&&d.propsManager.set({onReload:this.handleRetry},n,i),m||d.propsManager.set({pointerEvents:p?"none":"auto",style:{position:"absolute",opacity:1,top:0,left:0,width:"100%",height:"100%",display:"flex",flexDirection:"column",borderRadius:16,overflow:"hidden"},transition:D},r,s),d.propsManager.set({isOnlyEmpty:!0},c,l),Object.assign(this.__state,{anonymousState__temp4:T,anonymousState__temp5:w,anonymousState__temp6:L,anonymousState__temp13:F,anonymousState__temp18:D,anonymousState__temp19:M,anonymousState__temp34:B,loopArray946:O,loopArray947:b,$compid__2623:e,$compid__2624:n,$compid__2625:r,$compid__2626:c,isError:m,dataLoaded:p,anonymousState__temp:k,imgUrl:I,hosts:C,nameImage:h,showTrademark:f,adjustLabels:P,$AC__143:j,Cfg:y.c,showType:u,anonymousState__temp2:x,anonymousState__temp3:t,name:g,description:$}),this.__state}},{key:"_createBottomFromMenuData",value:function(t){var e=this;return function(){var o=Object(d.genCompid)(t+"$compid__2627"),n=(o=a()(o,2))[0],i=(o=o[1],e.state.quantity),r=(_=e.props).cloudShoppingCart,s=(v=_.productDetail).price,c=v.attributeStr,l=v.hasStock,u=v.isSoldOutForever,p=v.is_appointment_sell,_=_.shoppingBagStore.isShowUnIncludeTaxPrice,g=r.shopMonetaryUnit,h=r.openDefaultShop,y=(r=r.shop||{}).tea_surplus_stock,v=(r=r.fresh_surplus_stock,v.isPreMade?void 0===r?0:r:void 0===y?0:y),f=(r=!1,y=-1,0<=(f=s.discountPrice)&&(r=!0,y=f),!l),b=C.cdn+"/img/common/round_add_normal.png",$=(s=s.originPrice,l=0===u?e._createAddToBagViewData(t+"bijazzzzzz")(f,l,p):null,p=_&&0===u?S.a.getLang("","index").index_unInclude_tax_price:null,0===u?Object(d.internal_inline_style)({marginRight:m.a.pxTransform(40),opacity:f&&!h?.5:1}):null),A=0===u?C.cdn+"/img/common/round_minus.png":null;return 0===u&&d.propsManager.set({addImg:b,minusImg:A,onAddAction:e.addQuantity,onMinusAction:e.minusQuantity,onBlurAction:e.handleBlurAction,count:i,invalid:f&&!h,quantityLimit:v},o,n),{anonymousState__temp21:p,anonymousState__temp22:$,anonymousState__temp23:A,$compid__2627:o,isSoldOutForever:u,hasDiscount:r,isShowUnIncludeTaxPrice:_,anonymousState__temp20:l,shopMonetaryUnit:g,temDiscountPrice:y,finalOriginPrice:s,attributeStr:c}}}},{key:"_createBottomFromComboData",value:function(t){var e=this;return function(){var t,o=(t=e.props).productDetail,n=o.price,i=o.attributeStr,a=o.hasStock,r=(t=t.shoppingBagStore).shopMonetaryUnit,s=!1,c=-1,l=(0<=(l=n.discountPrice)&&(s=!0,c=l),!a||!t.shopIsInService);return t.shopIsBusyButForPreMade&&1===o.isPreMade&&a&&(l=!1),0===o.productId&&(l=!0),t.shopIsOnlyTakeaway&&(l=!0),{anonymousState__temp24:S.a.getLang("","index").combo_meal_confirm_order,hasDiscount:s,disabled:l,shopMonetaryUnit:r,temDiscountPrice:c,price:n,attributeStr:i}}}},{key:"_createAddToBagViewData",value:function(t){var e=this;return function(t,o,n){var i=S.a.getLang("","index");return{disabled:t,openDefaultShop:e.props.cloudShoppingCart.openDefaultShop,hasStock:o,langObj:i,is_appointment_sell:n}}}},{key:"_createImagesListData",value:function(t){var e=this;return function(t){return{loopArray948:t.map((function(t,o){var n,i=(n=(t={$original:Object(d.internal_get_original)(t)}).$original).id,a=n.url;return e.$AF0Map[n="bijbz"+o]=function(){return e.onClickProductDetailImg(a)},{id:i,url:a,_$indexKey:n,$original:t.$original}})),imagesList:t}}}},{key:"_createImagesListRnData",value:function(t){var e=this;return function(t){return{loopArray949:t.map((function(t,o){var n=(a=(t={$original:Object(d.internal_get_original)(t)}).$original).id,i=a.url,a="img-"+n;return e.$AF1Map[o="bijcz"+o]=function(){return e.onClickProductDetailImg(i)},{id:n,url:i,$LS__temp26:a,_$indexKey2:o,$original:t.$original}})),imagesList:t}}}},{key:"_createProductGalleryData",value:function(t){var e=this;return function(){var t,o,n=(r=e.props).productDetail,i=void 0===(i=r.imgIndex)?null:i,a=r.networkType,r=r.dataLoaded,s=void 0===(s=n.videos)?[]:s,c=(n=void 0===(n=n.images)?[]:n,e.isShowVideo()),l=(p=e.state).swiperCurrent,u=p.showVideoNetworkTips,p=p.isPlay;return i&&(l=i+(c?1:0)),r?(i=!["WIFI","5G","4G","3G"].includes(a.toUpperCase())||!p,e.$AF2=function(t){c&&e.eventSwiperCurrentChang(t)},p=Object(d.internal_inline_style)({display:c?"block":"none"}),t="WIFI"===a.toUpperCase(),e.$AF3=function(){return e.handleVideoPlayStatus(!1)},e.$AF4=function(){return e.handleVideoPlayStatus(!1)},o="wifi"!==a&&u?S.a.getLang("","index").index_video_network_tips:null,e.$AF6=function(t){c||e.eventSwiperCurrentChang(t)},{anonymousState__temp27:p,anonymousState__temp28:t,anonymousState__temp29:o,anonymousState__temp30:Object(d.internal_inline_style)({display:c?"none":"block"}),loopArray950:n.map((function(t,o){var n,i=(n=(t={$original:Object(d.internal_get_original)(t)}).$original).id,a=n.url;return e.$AF5Map[n="bijdz"+o]=function(){return e.onClickProductDetailImg(a)},{id:i,url:a,_$indexKey3:n,$original:t.$original}})),loopArray951:n.map((function(t,o){var n,i=(n=(t={$original:Object(d.internal_get_original)(t)}).$original).id,a=n.url;return e.$AF7Map[n="bijez"+o]=function(){return e.onClickProductDetailImg(a)},{id:i,url:a,_$indexKey4:n,$original:t.$original}})),dataLoaded:r,swiperCurrent:l,swiperAutoPlay:i,videos:s,networkType:a,showVideoNetworkTips:u,images:n}):null}}},{key:"_createBagProductListData",value:function(t){var e=this;return function(){var t,o=(t=e.props).productDetail,n=t.getNonAdditiveBagList,i=t.getBagProductList,a=t.optionalProductsBase,r=void 0===(t=e.state.metaType)?0:t,s=o.supportReverseElection,c=i&&i(s),l=e.listExpansion(n&&n()||[]);return{anonymousState__temp31:t=Boolean(l&&l.length&&c)?S.a.getLang("","index").index_materials_select:null,anonymousState__temp37:o=Boolean(l&&l.length&&c),loopArray952:o?l.map((function(t,o){var n,i=(n=(t={$original:Object(d.internal_get_original)(t)}).$original).uniqueId,u=void 0===(u=n.name)?"":u,p=void 0===(p=n.attrs)?"":p,m=n.e_id,_=(n=i.split("-")||[])[6]||"",g=""!==_&&_.split("/")||[],h=0,y=!1,v=((v=void 0===(v=e.state.showSelectedBagIndex)?{}:v)&&v[m]&&(y=!0),s&&1===r&&(h=2),2<g.length&&(h=1),a&&a[i]&&a[i].isOptional||(h=3),"bijfz"+o),f=(e.$AF8Map[v]=function(t){e.onClickBagItem(t,i,g.length||0,m)},o=1===h&&Boolean(l&&l.length&&c)?S.a.getLang("","index").index_materials_max:null,Boolean(p));return{uniqueId:i,e_id:m,bag_name:u,bag_attrs:p,uniqueIdList:n,materialsIdsSring:_,materialsIdsList:g,notClickable:h,isSelected:y,_$indexKey5:v,$LS__temp33:o,$LS__temp39:f,$original:t.$original}})):[],showList:l}}}},{key:"$AF0",value:function(t){for(var e,o=arguments.length,n=Array(1<o?o-1:0),i=1;i<o;i++)n[i-1]=arguments[i];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,n)}},{key:"$AF1",value:function(t){for(var e,o=arguments.length,n=Array(1<o?o-1:0),i=1;i<o;i++)n[i-1]=arguments[i];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,n)}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){}},{key:"$AF4",value:function(t){}},{key:"$AF5",value:function(t){for(var e,o=arguments.length,n=Array(1<o?o-1:0),i=1;i<o;i++)n[i-1]=arguments[i];return this.$AF5Map[t]&&(e=this.$AF5Map)[t].apply(e,n)}},{key:"$AF6",value:function(t){}},{key:"$AF7",value:function(t){for(var e,o=arguments.length,n=Array(1<o?o-1:0),i=1;i<o;i++)n[i-1]=arguments[i];return this.$AF7Map[t]&&(e=this.$AF7Map)[t].apply(e,n)}},{key:"$AF8",value:function(t){for(var e,o=arguments.length,n=Array(1<o?o-1:0),i=1;i<o;i++)n[i-1]=arguments[i];return this.$AF8Map[t]&&(e=this.$AF8Map)[t].apply(e,n)}}]),n=c=x,c.$$events=["onClose","clickAccessoryItem","handleTouchMove","handleTouchMove","comboConfirmSelect","addProductToBagAction","submitFormId","$AF0","$AF1","$AF2","onVideoPlayEvent","$AF3","$AF4","$AF5","$AF6","$AF7","$AF8"],(e=n).defaultProps={productDetail:{categoryId:0,productId:0,skusData:[],supportTakeaway:!0,name:"",accessoryList:[],exclusiveList:[],imageURL:"",images:[],videos:[],labels:[],description:"",hasStock:!0,attributeStr:"",price:{originPrice:0,discountPrice:-1,materialPrice:0},quantity:0,isPreMade:0,isSoldOutForever:0,hasBoxFee:0,imgIndex:null,nameImage:"",showTrademark:!(c.$$componentPath="pages/group_meal/_group_meal/product_detail_v3/product_detail_base"),supportReverseElection:!1,product_tags:[]},onCloseSelectSpecAction:function(){},onAccessoryItemAction:function(){},onChangeSwiperCurrent:function(){},onRetry:function(){},imgIndex:null,networkType:"",showType:1,dataLoaded:!1,isError:!1,isParty:!1,setChangeSwiperScroll:function(){return null},optionalProductsBase:{},getNonAdditiveBagList:function(){return[]},getBagProductList:function(){return!1}},e=Object(p.a)([Object(_.inject)("shoppingBagStore","activityStore","cloudShoppingCart"),_.observer],e),Component(o(0).default.createComponent(e))},915:function(t,e,o){t.exports=o.p+"pages/group_meal/_group_meal/product_detail_v3/product_detail_base.wxml"}},[[3924,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_detail_v3/product_detail_base.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_list/ads';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_list/ads.js';	define("pages/group_meal/_group_meal/product_list/ads.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[326],{2488:function(t,i,e){e(906)},2489:function(t,i,e){},3915:function(t,i,e){e.r(i),e(2488),i=e(1);var a,n=e.n(i),o=(i=e(5),e.n(i)),r=(i=e(6),i=e.n(i),e(3)),s=e.n(r),p=(r=e(9),e.n(r)),d=(r=e(7),r=e.n(r),e(0)),u=e.n(d),c=e(13),l=e(28),g=e(4),_=e(168),h=e(14);function v(){var t,i;o()(this,v);for(var e=arguments.length,a=Array(e),r=0;r<e;r++)a[r]=arguments[r];return(i=t=s()(this,(i=v.__proto__||Object.getPrototypeOf(v)).call.apply(i,[this].concat(a)))).$usedState=["loopArray927","$AC__139","adsIsInit","adsIndexList","ads","adsTotalHeight"],t.changeIndex=function(i){var e,a=(i=i||{}).target;i=(void 0===(i=i.detail)?{}:i).current,a=((void 0===(a=((void 0===a?{}:a)||{}).dataset)?{}:a)||{}).index,(e=void 0===(e=t.state.adsIndexList)?{}:e)&&(e[void 0===a?{}:a]=void 0===i?0:i),t.setState({adsIndexList:e})},t.tapAction=function(i,e,a){return function(){var o;c.a.postUserBase({type:"click",data:{eventId:"1.3.4.2",position:e?e+1:0,idx:a,bannerId:i.id,goodsid:i.product_id,dine_in:"mall"}}),"object"==typeof i&&("3"===i.type?i.self_app?u.a.navigateTo({url:i.value}).catch((function(){var t=i.value.split("?"),e=(t=n()(t,2))[0],a=(t=void 0===(t=t[1])?void 0:t,(e=e.endsWith("/")?e.substr(0,e.length-1):e).startsWith("/")||(e="/"+e),t?e+"?"+t:e);"/pages/index/index"===e&&"partyOrder=auto"===t?(0,h.a.checkLoginPipeline)({triggerPath:g.c.routes.index,loginCallBack:function(){setTimeout((function(){u.a.reLaunch({url:a})}))}}):u.a.reLaunch({url:a})})):_.a.navigateToMiniProgram({appId:i.app_id,path:i.value||"",envVersion:"release"}):("5"===i.type&&i.category_id&&t.props.onProductPositioning(Number(i.category_id)||0,!1),"6"===i.type&&i.self_app&&(o=g.c.routes.landingPage,i.activity_id&&(o+="?id="+i.activity_id),i.value&&(o=i.value),u.a.navigateTo({url:o}).catch((function(){u.a.switchTab({url:o})}))),"4"===i.type&&i.product_id&&t.props.onProductPositioning(i.product_id||0,!0),"2"===i.type&&u.a.navigateTo({url:g.c.routes.webview+"?url="+i.value})))}},t.swiperChange=function(i,e,a){t.showPointLog.indexOf(a[e].id)<0&&(c.a.postUserBase({type:"show",data:{eventId:"1.3.4.2",position:i?i+1:0,idx:e,bannerId:a[e].id,goodsid:a[e].product_id,dine_in:"mall"}}),t.showPointLog.push(a[e].id))},t.initBuriedPoint=function(){var i=t.props;i.adsIsInit&&i.ads.filter((function(t){return"product"===t.position})).map((function(i,e){(void 0===(i=i.img_items)?[]:i).map((function(i,a){0<a||t.showPointLog.indexOf(i.id)<0&&(c.a.postUserBase({type:"show",data:{eventId:"1.3.4.2",position:e?e+1:0,idx:a,bannerId:i.id,goodsid:i.product_id,dine_in:"mall"}}),t.showPointLog.push(i.id))}))}))},t.$AF0Map={},t.$AF1Map={},t.$AF2Map={},t.customComponents=[],s()(t,i)}e(2489),a=d.Component,r()(v,a),i()(v,[{key:"_constructor",value:function(t){p()(v.prototype.__proto__||Object.getPrototypeOf(v.prototype),"_constructor",this).call(this,t),this.showPointLog=[],this.state={adsIndexList:{}},this.$$refs=new u.a.RefsArray}},{key:"shouldComponentUpdate",value:function(t){return t.ads!==this.props.ads}},{key:"componentWillUpdate",value:function(t){var i=this,e=this.state.adsIndexList,a=void 0===e?{}:e;(t=void 0===(t=t.ads)?[]:t).filter((function(t){return"product"===t.position})).map((function(t,e){(void 0===(t=t.img_items)?[]:t).length<(a[e]||0)+1&&((t=a)[e]=0,i.setState({adsIndexList:t}))}))}},{key:"_createData",value:function(){var t=this,i=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},n=this.__props).ads,e=n.adsIsInit,a=(l.a.getSysInfo().screenWidth-80-16)/l.a.getLayoutRatio(),n=(this.initBuriedPoint(),e?i.filter((function(t){return"product"===t.position})):[]);return i=e?i.filter((function(t){return"product"===t.position})).map((function(i,n){var o=(l=(i={$original:Object(d.internal_get_original)(i)}).$original).id,r=l.image_url,s=l.image_width,p=l.image_height,u=l.view_type,c=void 0===(l=l.img_items)?[]:l,l=Number(p)*a/Number(s),g="bifiz"+n,_=(t.$AF0Map[g]=t.tapAction(i.$original,1,1),"bifjz"+n),h=(t.$AF1Map[_]=function(i){t.swiperChange(n,i.detail.current,c)},"swiper"===u?c.map((function(a,o){a={$original:Object(d.internal_get_original)(a)};var r=e?"image_id"+o:null,s=`bigaz${n}-`+o;return t.$AF2Map[s]=t.tapAction(a.$original,n,o),{id:i.id,image_url:i.image_url,image_width:i.image_width,image_height:i.image_height,view_type:i.view_type,img_items:i.img_items,h:i.h,$LS__temp2:r,_$indexKey3:s,$original:a.$original}})):[]);return{id:o,image_url:r,image_width:s,image_height:p,view_type:u,img_items:c,h:l,_$indexKey:g,_$indexKey2:_,$AC__138:h,$original:i.$original}})):[],Object.assign(this.__state,{loopArray927:i,$AC__139:n,adsIsInit:e}),this.__state}},{key:"$AF0",value:function(t){for(var i,e=arguments.length,a=Array(1<e?e-1:0),n=1;n<e;n++)a[n-1]=arguments[n];return this.$AF0Map[t]&&(i=this.$AF0Map)[t].apply(i,a)}},{key:"$AF1",value:function(t){for(var i,e=arguments.length,a=Array(1<e?e-1:0),n=1;n<e;n++)a[n-1]=arguments[n];return this.$AF1Map[t]&&(i=this.$AF1Map)[t].apply(i,a)}},{key:"$AF2",value:function(t){for(var i,e=arguments.length,a=Array(1<e?e-1:0),n=1;n<e;n++)a[n-1]=arguments[n];return this.$AF2Map[t]&&(i=this.$AF2Map)[t].apply(i,a)}}]),a=r=v,r.$$events=["$AF0","$AF1","$AF2"],r.$$componentPath="pages/group_meal/_group_meal/product_list/ads",(i=a).defaultProps={ads:[]},Component(e(0).default.createComponent(i))},906:function(t,i,e){t.exports=e.p+"pages/group_meal/_group_meal/product_list/ads.wxml"}},[[3915,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_list/ads.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_list/menu';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_list/menu.js';	define("pages/group_meal/_group_meal/product_list/menu.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[327],{2486:function(e,t,n){n(905)},2487:function(e,t,n){},3914:function(e,t,n){n.r(t),n(2486),t=n(6),t=n.n(t);var a=n(3),o=n.n(a),i=(a=n(9),n.n(a)),r=(a=n(7),a=n.n(a),n(5)),s=n.n(r),c=n(0),l=n.n(c),u=n(30),p=n(4);function y(){var e,t;s()(this,y);for(var n=arguments.length,a=Array(n),i=0;i<n;i++)a[i]=arguments[i];return(t=e=o()(this,(e=y.__proto__||Object.getPrototypeOf(y)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp3","loopArray928","activeCategoryId","menu","selectedCategoryId","__fn_on","style","menuOnTouchStart","__fn_onTouchStart","__fn_onScroll"],e.customComponents=[],o()(e,t)}n(2487),r=c.Component,a()(y,r),t()(y,[{key:"_constructor",value:function(e){i()(y.prototype.__proto__||Object.getPrototypeOf(y.prototype),"_constructor",this).call(this,e),this.state={activeCategoryId:0,selectedCategoryId:""},this.$$refs=new l.a.RefsArray}},{key:"componentDidMount",value:function(){var e=this;u.a.getInstance().events.on(p.c.eventNames.categoryLinkageId+"_groupMeal",(function(t){e.setState({activeCategoryId:t,selectedCategoryId:"categoryId-"+t})})),u.a.getInstance().events.on(p.c.eventNames.maiZengAnchor,(function(t){var n=e.props.menu.find((function(e){return e.id===t}));n&&e.click(n),e.setState({activeCategoryId:t,selectedCategoryId:"categoryId-"+t})})),u.a.getInstance().events.on(p.c.eventNames.resetMenuList,(function(){e.setState({selectedCategoryId:""})}))}},{key:"shouldComponentUpdate",value:function(e,t){return!!(t.selectedCategoryId!==this.state.selectedCategoryId||t.activeCategoryId!==this.state.activeCategoryId||e.menu!==this.props.menu||e.style.height&&e.style.height!==this.props.style.height)}},{key:"componentWillUnmount",value:function(){u.a.getInstance().events.off(p.c.eventNames.categoryLinkageId+"_groupMeal"),u.a.getInstance().events.off(p.c.eventNames.resetMenuList)}},{key:"click",value:function(e){this.setState({selectedCategoryId:"categoryId-"+e.id}),this.props.onSwitch(e)}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(o=this.__state).selectedCategoryId,a=(o=this.__props).menu,o=o.style,i=(o=Object(c.internal_inline_style)(o),a.map((function(a,o){a={$original:Object(c.internal_get_original)(a)};var i=n==="categoryId-"+a.$original.id,r=(""===n&&(i=0===o),y=a.$original).hasStock,s=y.activityName,l=y.isShowMemberActivity,u=y.id,p=y.categoryImageUrl,y=y.grayCategoryImageUrl,g=l&&s&&r,_=Boolean(p),m="p-index-menu-item-wrap",d=(i||(m+=" p-index-menu-item-unselected"),g&&(m+=" p-index-menu-item-has-activity"),"p-index-menu-text"),h=(_&&(d+=" p-index-menu-text-l"),i&&(d+=" p-index-menu-text-active"),u+"-"+o),v={};return a.$original.bgColor&&(v={backgroundColor:a.$original.bgColor},i||(v.borderLeftColor=a.$original.bgColor)),{isSelected:i,hasStock:r,activityName:s,isShowMemberActivity:l,id:u,categoryImageUrl:p,grayCategoryImageUrl:y,isShowActivityTip:g,hasCategoryImg:_,itemCss:m,cateNameCss:d,key:h,ViewStyle:v,$LS__temp2:o=e._createCategoryLabelData(t+"bigbzzzzzz"+o)({isShowActivityTip:!!g,activityName:s,label:a.$original.label||null}),$LS__temp5:Object(c.internal_inline_style)(v),$original:a.$original}})));return Object.assign(this.__state,{anonymousState__temp3:o,loopArray928:i,menu:a}),this.__state}},{key:"_createCategoryLabelData",value:function(e){return function(e){var t,n,a=e.isShowActivityTip,o=e.activityName,i=!1;return(i=!(!(e=void 0===(e=e.label)?null:e)||1!==e.type)||i)&&e&&(t=Object(c.internal_inline_style)({backgroundColor:e.label_color}),n=Object(c.internal_inline_style)({color:e.label_color})),{_$anonymousState__temp:t,_$anonymousState__temp2:n,label:e,isShowNewLabel:i,activityName:o,isShowActivityTip:a}}}},{key:"funPrivatebigcz",value:function(){return this.props.menuOnTouchStart.apply(void 0,Array.prototype.slice.call(arguments,1))}},{key:"funPrivatebigdz",value:function(){return this.props.onMenuScroll.apply(void 0,Array.prototype.slice.call(arguments,1))}}]),r=a=y,a.$$events=["funPrivatebigcz","funPrivatebigdz","click"],(t=r).defaultProps={menu:[],onSwitch:function(){return""},style:{},isTouchList:!(a.$$componentPath="pages/group_meal/_group_meal/product_list/menu"),menuOnTouchStart:function(){}},Component(n(0).default.createComponent(t))},905:function(e,t,n){e.exports=n.p+"pages/group_meal/_group_meal/product_list/menu.wxml"}},[[3914,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_list/menu.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_list/product_item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_list/product_item.js';	define("pages/group_meal/_group_meal/product_list/product_item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[328],{2492:function(o,t,e){e(908)},2493:function(o,t,e){},3917:function(o,t,e){e.r(t),e(2492),t=e(1);var n,i=e.n(t),a=(t=e(5),e.n(t)),r=(t=e(6),t=e.n(t),e(3)),s=e.n(r),c=(r=e(9),e.n(r)),p=(r=e(7),r=e.n(r),e(15)),u=e(0),l=e.n(u),_=e(20),m=e(47),d=e(74),g=e(4),h=e(10),y=e(13),b=e(30),f=e(12),v=e(35),S=e(79),C=e(18),A=e(45),k=(e(2493),g.c.hosts);function x(){var o,t;a()(this,x);for(var e=arguments.length,n=Array(e),r=0;r<e;r++)n[r]=arguments[r];return(t=o=s()(this,(t=x.__proto__||Object.getPrototypeOf(x)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","anonymousState__temp12","anonymousState__temp13","anonymousState__temp14","loopArray940","$compid__2611","containerCss","isGray","img_url","infoNameCss","name_image","hosts","expLables","type","descCss","discountWrapCss","isShowDiscountPrice","is_sold_out_forever","showDiscountPrice","comboLowPriceFlag","is_single_specification","showSelectSpecBtn","is_combo_product","has_stock","openDefaultShop","btnClickable","itemCount","itemTipText","Cfg","combo_meal_labels","activityLabels","name","description","intro","shopMonetaryUnit","finalPrice","langObj","partyActiveLable","anonymousState__temp15","product","categoryId","categoryName","cloudShoppingCart","user","index","activityStore","isParty"],o.comboMealWaiMaiTip=function(){var t=o.props.cloudShoppingCart,e=h.a.getLang("","index");f.a.showModal({title:e.common_tips,content:e.combo_meal_no_takeaway_tip,cancelText:e.combo_meal_no_reselect,cancelColor:"#383A3C",confirmColor:"#383A3C",onCancelPress:function(){},confirmText:e.combo_meal_no_takeaway_exchange,onConfirmPress:function(){t.takeoutAddress=null,b.a.getInstance().events.trigger(g.c.eventNames.refreshMenuTakeawayState)}})},o.showAuthLocationTipsModal=function(){f.a.showModal({title:"加入购物车失败",content:"选择门店后才可加购商品,你可手动选择门店 或 开启定位授权, 以便阿喜为你推荐最近门店",cancelText:"选择门店",cancelColor:"#000",confirmText:"授权定位",confirmColor:"#CB9964",onCancelPress:function(){C.b.to(g.u.groupSelectShop)},onConfirmPress:function(){Object(S.c)({refreshCallback(){b.a.getInstance().events.trigger(g.c.eventNames.refreshMenu)}})}})},o.onClickSelectSpecificationAction=function(t){var e=t.id,n=t.category_id,i=t.skus,a=(t=void 0===((a=t.is_combo_product)?t.combo_meal_no&&t.activity_no&&o.goComboMealDetail(t):o.props.onSelectSpecAction(t),a=o.props.index)?0:a,i&&i.map((function(o){return o.no})).join("|"));y.a.postUserBase({type:"click",data:{eventId:"1.3.4.3",goodsid:e,catid:n,idx:t,sku_no:a,goodsid_location:t,dine_in:"mall",spell_list:!1}})},o.getTotalQuantity=function(){var t=o.props.cloudShoppingCart;return o.props.product.is_premade?t.teaProductCount:t.freshProductCount},o.getRemainingQuantity=function(){var t=o.props.product.is_premade,e=(n=(i=o.props.cloudShoppingCart).shop||{}).tea_surplus_stock,n=n.fresh_surplus_stock,i=t?i.teaProductCount:i.freshProductCount;return t?(void 0===n?0:n)-i:(void 0===e?0:e)-i},o.onAdderSubtracterAction=function(t,e){var n,a=2<arguments.length&&void 0!==arguments[2]&&arguments[2],r=(c=(n=o.props).cloudShoppingCart).addShoppingCartAction,s=c.modifyShoppingCartAction,c=c.productItemsMap,p=t.skus,u=t.id;o.checkQuantityLimit(n=n.itemCount)&&1===e||([].join("/"),[].join("/"),[].join("/"),p={productId:u,quantity:a=a?e:n+e,skuId:p=(t=i()(p,1)[0]).id,skuNo:t.no,materials:[]},0<n?s({optionFrom:1,cartItem:{uniqueNo:void 0===(t=(c.get(u)||{}).uniqueNo)?"":t,productId:u,quantity:a},editType:e}):r({optionFrom:1,product:p,editType:e}))},o.submitFormId=function(o){(o=o.detail.formId)&&"the formId is a mock one"!==o&&Object(m.b)({formId:o})},o.goComboMealDetail=function(t,e){var n,i,a,r,s;o.props.user.hasBoundPhone&&(n=t.combo_meal_no,i=t.activity_no,t=t.support_takeaway,r=(a=(s=o.props).cloudShoppingCart).shop,s=void 0!==(s=s.isParty)&&s?"&isParty=1":"",!a.takeoutAddress||t&&1===t?l.a.navigateTo({url:g.c.routes.combo+"?shop_id="+r.id+"&activity_no="+i+"&combo_meal_no="+n+"&nav_title="+(e?"1":"0")+s}):o.comboMealWaiMaiTip())},o.getProductGallery=function(){var t=o.props.product.images;return t&&t[0]&&t[0].url?t[0].url:g.c.hosts.cdn+"/img/common/icon_placeholder.png"},o.customComponents=["AdderSubtracter"],s()(o,t)}n=u.Component,r()(x,n),t()(x,[{key:"_constructor",value:function(){c()(x.prototype.__proto__||Object.getPrototypeOf(x.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new l.a.RefsArray}},{key:"shouldComponentUpdate",value:function(o){return o.product!==this.props.product||o.itemCount!==this.props.itemCount||o.categoryId!==this.props.categoryId||o.categoryName!==this.props.categoryName}},{key:"checkQuantityLimit",value:function(){var o=0<arguments.length&&void 0!==arguments[0]?arguments[0]:0,t=this.props.product.is_premade,e=void 0===(e=(n=this.props.cloudShoppingCart.shop||{}).tea_surplus_stock)?0:e,n=void 0===(n=n.fresh_surplus_stock)?0:n;return o=this.getTotalQuantity()+o,(t&&n&&n<o||!!(!t&&e&&e<o))&&(f.a.showToast({title:"茶饮/鲜食已达到门店选购上限",icon:"none"}),!0)}},{key:"triggerEvent",value:function(o,t){b.a.getInstance().events.trigger(o,t)}},{key:"_createData",value:function(){var o=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),e=(t=Object(u.genCompid)(t+"$compid__2611"),(t=i()(t,2))[0]),n=(t=t[1],(p=this.__props).user),a=(p=p.cloudShoppingCart).isShopSupportAppointment,r=p.shopMonetaryUnit,s=p.openDefaultShop,c=void 0!==(c=(p=p.shop||{}).groupon_ability)&&c,p=void 0!==(p=p.support_groupon)&&p,l=(n=h.a.getLang(n.lang,"index"),(_=this.__props).product),_=_.itemCount,m=l.name,d=l.name_image,y=l.show_trademark,b=l.description,f=l.intro,S=l.type,C=l.img_url,x=l.labels,$=l.support_takeaway,P=l.price,w=l.discount_price,j=l.is_appointment_sell,F=l.is_single_specification,I=l.is_single_spec,O=l.is_sold_out_forever,B=l.is_combo_product,N=l.combo_meal_labels,T=l.product_activity_info,L=l.activity_ids,M=void 0===(M=l.product_tags)?[]:M,D=(a=(R=l.has_stock)&&j&&a,!(R&&(!c||!p||R&&j))),Q="",q=(c&&p?c&&p&&(R?j||(Q=0===Number(l.is_join_queue)?"需提前两天12点前预约":"需提前一天12点前预约"):Q=n.index_sold_out):j?R||(Q=n.index_sold_out):Q="",[]),E=[],U=void 0,W=(x&&0<x.length&&(T&&0<L.length&&q.push({name:T,id:0,label_color:""}),x.forEach((function(o){o.type&&2===o.type?q.push(o):o.type&&3===o.type?U=o:2!==o.type&&3!==o.type&&E.push(o)})),0<E.length)&&1!==$&&(E=E.concat({name:n.index_no_support_delivery,id:10086,label_color:"#DBA871"})),M&&M.length&&(p=(c=M[0]).type,j=c.name,R=c.id,0===p?E.unshift({id:111,name:Object(v.b)("index").index_menu_new_tag,type:0,label_color:"#5AA541"}):1===p?E.unshift({type:1,name:Object(v.b)("index").index_menu_back_tag,label_color:"#DBA871",id:111}):2===p?E.unshift({type:2,name:Object(v.b)("index").index_menu_upgrade_tag,label_color:"#E25E5C",id:111}):3===p&&E.unshift({type:3,name:j,label_color:"#CFA86C",id:R})),0),G=[],J=(E.length&&(E.forEach((function(o){var t=o.name;(W+=4+10*(void 0===t?"":t).length)<184&&G.push(o)})),E=G),L=!!(w&&0<=Number(w)),T=0<E.length?"b-index-prod-item b-index-prod-item-has-labels":"b-index-prod-item",x=!0,a),R=(O&&1===O&&(J=x=!1),$=k.cdn+"/img/common/round_add_disabled.png",J&&($=k.cdn+"/img/common/round_add_normal.png"),c="b-index-prod-item-discount-price-wrap",w&&P&&10<=w.toString().length+P.toString().length&&(c="b-index-prod-item-discount-price-wrap-column"),p="b-index-prod-item-info-desc",j=void((O&&1===O||201===S)&&(p+=" b-index-prod-item-info-desc-line3")),j=201===S?"b-index-prod-item-info-name-unsale ":"b-index-prod-item-info-name ",""),z=(M=!1,P&&(-1<P.indexOf("+")?(R=""+Number(P.replace("+","")),M=!0):R=Object(A.c)(I)&&!I?Number(P)+"起":""+Number(P)),I=L&&0===O,P=w,this.$AF0=function(){return o.onClickSelectSpecificationAction(l)},w=I?""+r+Number(P).toFixed(2):null,P=F&&x&&!B&&a&&!s?k.cdn+"/img/common/round_minus.png":null,this.$AF1=function(){return o.onAdderSubtracterAction(l,1)},this.$AF2=function(){return o.onAdderSubtracterAction(l,-1)},this.$AF3=function(t){o.checkQuantityLimit(t)||o.onAdderSubtracterAction(l,t,!0)},this.$AF4=function(t){(J||s)&&(o.onClickSelectSpecificationAction(l),t.stopPropagation)&&t.stopPropagation()},Boolean(d)),H=(y=Boolean(y),Boolean(E&&E.length)),K=s&&0===Number(O)||!F&&x&&!B&&a,V=Boolean(U&&U.id),X=Boolean(q)&&0<q.length,Y=Boolean(q),Z=H?E.map((function(o,t){var e=(o={$original:Object(u.internal_get_original)(o)}).$original,n=e.label_color,i=e.id,a=n||"#DBA871";return{label_color:n,labelName:e.name,labelID:i,lColor:a,$LS__temp2:Boolean(E&&E.length)?""+i:null,$LS__temp4:Boolean(E&&E.length)?Object(u.internal_inline_style)({backgroundColor:a}):null,$LS__temp6:Boolean(E&&E.length)?Object(u.internal_inline_style)({color:n}):null,$original:o.$original}})):[];return F&&x&&!B&&a&&!s&&u.propsManager.set({addImg:$,minusImg:P,onAddAction:this.$AF1,onMinusAction:this.$AF2,onBlurAction:this.$AF3,count:_,invalid:!J&&!s},t,e),Object.assign(this.__state,{anonymousState__temp7:w,anonymousState__temp8:P,anonymousState__temp9:z,anonymousState__temp10:y,anonymousState__temp11:H,anonymousState__temp12:K,anonymousState__temp13:V,anonymousState__temp14:X,loopArray940:Z,$compid__2611:t,containerCss:T,isGray:D,img_url:C,infoNameCss:j,name_image:d,hosts:k,expLables:E,type:S,descCss:p,discountWrapCss:c,isShowDiscountPrice:I,is_sold_out_forever:O,showDiscountPrice:L,comboLowPriceFlag:M,is_single_specification:F,showSelectSpecBtn:x,is_combo_product:B,has_stock:a,openDefaultShop:s,btnClickable:J,itemCount:_,itemTipText:Q,Cfg:g.c,combo_meal_labels:N,activityLabels:q,name:m,description:b,intro:f,shopMonetaryUnit:r,finalPrice:R,langObj:n,partyActiveLable:U,anonymousState__temp15:Y}),this.__state}},{key:"$AF0",value:function(o){}},{key:"$AF1",value:function(o){}},{key:"$AF2",value:function(o){}},{key:"$AF3",value:function(o){}},{key:"$AF4",value:function(o){o.stopPropagation()}}]),n=r=x,r.$$events=["$AF0","$AF4","submitFormId"],r.$$componentPath="pages/group_meal/_group_meal/product_list/product_item",(t=n).defaultProps={product:{images:{},skus:{},labels:[]},categoryId:0,itemCount:0,categoryName:"",cloudShoppingCart:d.a},t=Object(p.a)([Object(_.inject)("shoppingBagStore","activityStore","user","cloudShoppingCart"),_.observer],t),Component(e(0).default.createComponent(t))},908:function(o,t,e){o.exports=e.p+"pages/group_meal/_group_meal/product_list/product_item.wxml"}},[[3917,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_list/product_item.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_list/product_item_wrapper';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_list/product_item_wrapper.js';	define("pages/group_meal/_group_meal/product_list/product_item_wrapper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[329],{2490:function(t,o,e){e(907)},2491:function(t,o,e){},3916:function(t,o,e){e.r(o),e(2490),o=e(1);var i,n=e.n(o),r=(o=e(5),e.n(o)),a=(o=e(6),o=e.n(o),e(3)),s=e.n(a),l=(a=e(9),e.n(a)),c=(a=e(7),a=e.n(a),e(0)),p=e.n(c),d=e(4);function u(){var t,o;r()(this,u);for(var e=arguments.length,i=Array(e),n=0;n<e;n++)i[n]=arguments[n];return(o=t=s()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(i)))).$usedState=["anonymousState__temp5","loopArray917","loopArray918","loopArray919","id","categoryIconUrl","categoryAds","commonList","showSoldOutItems","soldOutSwitch","Conf","name","index_group_sold_show","soldOutItems","index_sold_uitl","index_sold_hide","categoryId","bagList","productItemsMap","isParty","selectSpecification","switchMenuSoldOut","langObj"],t.$AF0Map={},t.$AF1Map={},t.customComponents=["ProductItem"],s()(t,o)}e(2491),i=p.a.Component,a()(u,i),o()(u,[{key:"_constructor",value:function(t){l()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){var t=this,o=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),e=(A=this.__props).id,i=A.categoryId,r=A.categoryIconUrl,a=A.name,s=void 0===(s=A.categoryAds)?[]:s,l=A.commonList,p=A.productItemsMap,u=A.isParty,_=A.showSoldOutItems,g=A.selectSpecification,m=void 0===(m=A.soldOutItems)?[]:m,y=A.switchMenuSoldOut,h=A.soldOutSwitch,$=void 0===($=(A=A.langObj||{}).index_group_sold_show)?"":$,f=void 0===(f=A.index_sold_uitl)?"":f,A=void 0===(A=A.index_sold_hide)?"":A,O=(this.$AF2=function(){y({category_id:i})},Boolean(m&&1<m.length)),b=0<s.length?s.map((function(t,o){var e=(t={$original:Object(c.internal_get_original)(t)}).$original,i=e.url;return{cAdId:e.id,url:void 0===i?"":i,$original:t.$original}})):[],v=l&&0<l.length?l.map((function(e,r){var s,d=void 0===(d=(s=(e={$original:Object(c.internal_get_original)(e)}).$original||{}).labels)?[]:d,_=s.support_takeaway,m=p.get(s=s.id),y=0,h=(m&&(y=m.quantity),d&&0<d.length||1!==_),$="p-index-list-pro-"+e.$original.id,f=(e.$original.combo_meal_no&&($="p-index-list-pro-"+e.$original.combo_meal_no),l&&0<l.length?"p-index-list-"+r:null),A="biehz"+r,O=(t.$AF0Map[A]=function(t){g(t,a)},Object(c.genCompid)(o+"biejzzzzzz"+r,!0)),b=(O=n()(O,2))[0];return O=O[1],c.propsManager.set({onSelectSpecAction:t.$AF0.bind(t,A),itemCount:y,product:e.$original,categoryName:a,categoryId:i,isParty:u,index:r},O,b),{support_takeaway:_,sid:s,labels:d,mapItem:m,itemCount:y,hasLables:h,vId:$,$LS__temp2:f,_$indexKey:A,$compid__2587:O,$original:e.$original}})):[],I=_&&_.length?_.map((function(e,r){var s=(l=(e={$original:Object(c.internal_get_original)(e)}).$original).id,l=l.combo_meal_no,d=p.get(s),m=0,y=(d&&(m=d.quantity),"p-index-list-pro-"+s),h=(l&&(y="p-index-list-pro-"+l),_&&_.length?"p-index-list-out-"+r:null),$="bieiz"+r,f=(t.$AF1Map[$]=function(t){g(t,a)},Object(c.genCompid)(o+"bifazzzzzz"+r,!0)),A=(f=n()(f,2))[0];return f=f[1],c.propsManager.set({onSelectSpecAction:t.$AF1.bind(t,$),itemCount:m,product:e.$original,categoryName:a,categoryId:i,isParty:u,index:r},f,A),{s_id:s,combo_meal_no:l,mapItem:d,itemCount:m,vId:y,$LS__temp4:h,_$indexKey2:$,$compid__2588:f,$original:e.$original}})):[];return Object.assign(this.__state,{anonymousState__temp5:O,loopArray917:b,loopArray918:v,loopArray919:I,id:e,categoryIconUrl:r,categoryAds:s,commonList:l,showSoldOutItems:_,soldOutSwitch:h,Conf:d.c,name:a,index_group_sold_show:$,soldOutItems:m,index_sold_uitl:f,index_sold_hide:A}),this.__state}},{key:"$AF0",value:function(t){for(var o,e=arguments.length,i=Array(1<e?e-1:0),n=1;n<e;n++)i[n-1]=arguments[n];return this.$AF0Map[t]&&(o=this.$AF0Map)[t].apply(o,i)}},{key:"$AF1",value:function(t){for(var o,e=arguments.length,i=Array(1<e?e-1:0),n=1;n<e;n++)i[n-1]=arguments[n];return this.$AF1Map[t]&&(o=this.$AF1Map)[t].apply(o,i)}},{key:"$AF2",value:function(t){}}]),i=a=u,a.$$events=["$AF2"],a.$$componentPath="pages/group_meal/_group_meal/product_list/product_item_wrapper",o=i;var _=function(t,o){return JSON.stringify(t)===JSON.stringify(o)};p.a.memo(o,(function(t,o){return _(t.categoryAds,o.categoryAds)&&_(t.commonList,o.commonList)&&_(t.bagList,o.bagList)&&_(t.showSoldOutItems,o.showSoldOutItems)&&_(t.soldOutItems,o.soldOutItems)&&_(t.langObj,o.langObj)&&function(t,o){if(t.size!==o.size)return!1;var e=!0,i=!1,r=void 0;try{for(var a,s=t[Symbol.iterator]();!(e=(a=s.next()).done);e=!0){var l=a.value,c=n()(l,2),p=c[0],d=c[1],u=o.get(p);if(!_(u,d)||void 0===u&&!o.has(p))return!1}}catch(t){i=!0,r=t}finally{try{!e&&s.return&&s.return()}finally{if(i)throw r}}return!0}(t.productItemsMap,o.productItemsMap)&&t.soldOutSwitch===o.soldOutSwitch&&t.id===o.id&&t.categoryIconUrl===o.categoryIconUrl&&t.name===o.name&&t.isParty===o.isParty&&t.categoryId===o.categoryId})),Component(e(0).default.createComponent(o))},907:function(t,o,e){t.exports=e.p+"pages/group_meal/_group_meal/product_list/product_item_wrapper.wxml"}},[[3916,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_list/product_item_wrapper.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_list/product_list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_list/product_list.js';	define("pages/group_meal/_group_meal/product_list/product_list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[330],{2484:function(t,e,o){o(904)},2485:function(t,e,o){},3913:function(t,e,o){o.r(e),o(2484),e=o(1);var i,n=o.n(e),s=(e=o(16),o.n(e)),c=(e=o(27),o.n(e)),r=(e=o(5),o.n(e)),a=(e=o(6),e=o.n(e),o(3)),u=o.n(a),l=(a=o(9),o.n(a)),p=(a=o(7),a=o.n(a),o(15)),d=o(0),g=o.n(d),h=o(20),m=o(60),f=(o(2485),o(30)),v=o(10),S=o(4),_=o(78);function P(){var t,e;r()(this,P);for(var o=arguments.length,i=Array(o),n=0;n<o;n++)i[n]=arguments[n];return(e=t=u()(this,(e=P.__proto__||Object.getPrototypeOf(P)).call.apply(e,[this].concat(i)))).$usedState=["anonymousState__temp","loopArray937","$compid__2604","$compid__2605","scrollIntoView","products","isShowProductDetail","categoryListConfig","cloudShoppingCart","banners","__fn_on","menu","viewProductsAds","shoppingBagStore","notices","user","adsTotalHeight","adsIsInit","isParty","soldOutList","customHeight","shareProductId"],t.showShareProductDetail=function(){var e=t.props.shareProductId;e&&setTimeout((function(){t.changeProductPositioning(e,!0)}),1200)},t.showSelectSpecificationEvent=function(){f.a.getInstance().events.on(S.c.eventNames.showSelectSpecEvent,(function(e){var o=e.productId,i=e.onSuccess,n=(e=e.onError,t.props.products),s=[];n.forEach((function(t){t=void 0===(t=t.data)?[]:t,s.push.apply(s,c()(t))})),0<s.length&&(n=s.find((function(t){return t=void 0===(t=t.id)?0:t,Number(o)===t})))?(t.selectSpecification(n,n.category_name),i&&i()):e&&e()}))},t.changeProductPositioning=function(e){1<arguments.length&&void 0!==arguments[1]&&!arguments[1]?(t.props.onProductPositioning(0,"p-index-list-c-"+e),t.setMenuActiveCategoryId(e),t.triggerManualScroll()):(Object(_.i)({productId:e}),t.props.onProductPositioning(e))},t.onMenuScroll=function(e){t.props.onMenuScroll&&t.props.onMenuScroll(e,t.scrollMutualFlag)},t.triggerManualScroll=function(){t.scrollMutualTimer&&(clearTimeout(t.scrollMutualTimer),t.scrollMutualTimer=null),t.scrollMutualFlag=!0,t.scrollMutualTimer=setTimeout((function(){t.scrollMutualFlag=!1}),1500)},t.switchMenu=function(e){var o=(o=t.props).products;t.setMenuActiveCategoryId(e.id),t.triggerManualScroll(),t.getProductListHeight(o),t.props.onProductPositioning(0,"p-index-list-c-"+e.id)},t.setMenuActiveCategoryId=function(e){t.menuActiveCategoryId=e,f.a.getInstance().events.trigger(S.c.eventNames.categoryLinkageId+"_groupMeal",e)},t.selectSpecification=function(e,o){t.setState({isShowProductDetail:!0},(function(){}));var i=S.c.eventNames.groupProductDetail;f.a.getInstance().events.trigger(i,s()({},e,{category_name:o}))},t.refScrollView=function(e){return t.scrollView=e},t.switchMenuSoldOut=function(e){var o,i=(o=t.props).soldOutList,n=o.products,c=(e=(o=e||{}).category_id,void 0===(o=o.product_id)?0:o),r=(a=(o=void 0===(o=t.state.categoryListConfig)?{}:o)[e=void 0===e?0:e]||{}).soldOutSwitch,a=(r=!!c||!r,i=((i=(i=void 0===i?{}:i)&&i[e||0]||[])&&i[0]||{}).id,s()({},a,{soldOutSwitch:r}));r||(t.props.onProductPositioning(i||0),setTimeout((function(){t.props.onProductPositioning(0)}),100)),t.setState({categoryListConfig:s()({},o,{[e]:a})},(function(){c&&t.props.onProductPositioning(0,"p-index-list-pro-"+c),setTimeout((function(){return t.getProductListHeight(n)}))}))},t.customComponents=["Menu","Ads","ProductItemWrapper"],u()(t,e)}i=d.Component,a()(P,i),e()(P,[{key:"_constructor",value:function(t){var e=this;l()(P.prototype.__proto__||Object.getPrototypeOf(P.prototype),"_constructor",this).call(this,t),this.menuActiveCategoryId=0,this.scrollMutualFlag=!1,this.scrollView=null,this.productListHeight=[],this.cacheShopId=0,this.cacheCategories=[],this.calculatingProductListHeight=!1,this.getProductListHeight=Object(m.a)((function(t){var o=(e.props.cloudShoppingCart||{}).shop;o&&(e.cacheShopId=o.id),e.calculatingProductListHeight||(e.calculatingProductListHeight=!0,0===t.length?e.productListHeight=[]:(o="#p-index-ads, "+(o=t.map((function(t){return"#p-index-list-c-"+t.id})).join(", ")),g.a.createSelectorQuery().in(e.$scope).selectAll(o).boundingClientRect().exec((function(o){var i=n()(o,1)[0];if(i&&0!==i.length){for(var s=[],c=0,r=i.length!==t.length,a=r?i[0].height:0,u=r?1:0;u<i.length;u+=1){var l=i[u];s.push({categoryId:t[r?u-1:u].id,top:c,bottom:c+(l=0===c?l.height+a:l.height)}),c+=l}e.productListHeight=s,e.calculatingProductListHeight=!1}}))))}),1e3),this.scrollProduct=Object(m.a)((function(t){var o=t.detail.scrollTop,i=(n=e.props).banners,n=n.onOpenList;e.props.onProductListScroll&&e.props.onProductListScroll(t,e.scrollMutualFlag),0<i.length&&(o<=0?f.a.getInstance().events.trigger(S.c.eventNames.bannerAnimation,!0):40<o&&f.a.getInstance().events.trigger(S.c.eventNames.bannerAnimation,!1)),40<o?n&&e.props.onOpenList(!0):n&&e.props.onOpenList(!1),!1===e.scrollMutualFlag&&e.handleCategoriesFollow(o)}),300),this.state={isShowProductDetail:!1,categoryListConfig:{}},this.$$refs=new g.a.RefsArray}},{key:"componentDidMount",value:function(){var t=this;f.a.getInstance().events.on(S.c.eventNames.resetMenuList,(function(){t.props.onProductPositioning(0,"p-index-list-c-ads")})),f.a.getInstance().events.on(S.c.eventNames.closeSelectSpecification,(function(){t.setState({isShowProductDetail:!1})})),f.a.getInstance().events.on(S.c.eventNames.openCategorySoldOutMore,this.switchMenuSoldOut),this.showSelectSpecificationEvent()}},{key:"componentWillUnmount",value:function(){this.cacheCategories=[],f.a.getInstance().events.off(S.c.eventNames.resetMenuList),f.a.getInstance().events.off(S.c.eventNames.closeSelectSpecification),f.a.getInstance().events.off(S.c.eventNames.showSelectSpecEvent),f.a.getInstance().events.off(S.c.eventNames.openCategorySoldOutMore)}},{key:"componentWillReceiveProps",value:function(t){var e,o=this,i=this.props.products;this.isAlreadyShowProductDetail||t.shareProductId&&t.products&&0<t.products.length&&(e=t.shareProductId,setTimeout((function(){o.changeProductPositioning(e,!0)}),1200),this.isAlreadyShowProductDetail=!0),this.cacheCategories=t.products,t.cloudShoppingCart&&0<this.cacheShopId&&this.cacheShopId!==t.cloudShoppingCart.shop.id&&setTimeout((function(){return o.getProductListHeight(o.cacheCategories)}),3e3),i.length!==this.cacheCategories.length&&setTimeout((function(){return o.getProductListHeight(o.cacheCategories)}),1e3)}},{key:"handleCategoriesFollow",value:function(t){var e=this.props.products;e.length===this.productListHeight.length||this.calculatingProductListHeight||this.getProductListHeight(e);for(var o=0;o<this.productListHeight.length;o++){var i=(s=this.productListHeight[o]).top,n=s.bottom,s=s.categoryId;if(i<=t&&t<=n&&this.menuActiveCategoryId!==s){this.setMenuActiveCategoryId(s);break}}}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=Object(d.genCompid)(e+"$compid__2604"),i=(o=n()(o,2))[0],s=(o=o[1],Object(d.genCompid)(e+"$compid__2605")),c=(s=n()(s,2))[0],r=(s=s[1],(S=this.__props).menu),a=S.viewProductsAds,u=S.products,l=S.cloudShoppingCart,p=S.adsTotalHeight,g=S.adsIsInit,h=void 0!==(f=S.isParty)&&f,m=void 0===(f=S.soldOutList)?{}:f,f=S.customHeight,S=S.shoppingBagStore.scrollIntoView,_=l.shoppingCartList,P=l.productItemsMap,y=(l=this.__state).categoryListConfig,I=v.a.getLang("","index"),w=_;return l={height:f},_=Object(d.internal_inline_style)(l),f=u.map((function(o,i){var s=(u=(o={$original:Object(d.internal_get_original)(o)}).$original).name,c=u.id,r=u.data,a=void 0===(a=u.categoryAds)?[]:a,u=u.categoryImageUrl,l=m&&m[c],p=(r=void 0===r?[]:r)?r.filter((function(t){return t.has_stock&&t.is_appointment_sell})):[],g=y&&y[c],f=(g||{}).soldOutSwitch,v=f?l||[]:l[0]?[l[0]]:[],S="p-index-list-c-"+c,_="p-index-list-c-"+i,L=(i=Object(d.genCompid)(e+"bihizzzzzz"+i,!0),(i=n()(i,2))[0]);return d.propsManager.set({categoryIconUrl:u,categoryId:c,name:s,categoryAds:a,commonList:p,bagList:w,productItemsMap:P,isParty:h,showSoldOutItems:v,selectSpecification:t.selectSpecification,soldOutItems:l,switchMenuSoldOut:t.switchMenuSoldOut,soldOutSwitch:f,langObj:I},i=i[1],L),{name:s,id:c,categoryImageUrl:u,data:r,categoryAds:a,soldOutItems:l,commonList:p,categoryConfig:g,soldOutSwitch:f,showSoldOutItems:v,$LS__temp3:S,$LS__temp5:_,$compid__2603:i,$original:o.$original}})),d.propsManager.set({menu:r,onSwitch:this.switchMenu,style:l,onMenuScroll:this.onMenuScroll},o,i),d.propsManager.set({adsTotalHeight:p,ads:a,adsIsInit:g,onProductPositioning:this.changeProductPositioning},s,c),this.$$refs.pushRefs([{type:"dom",id:"bihhz",refName:"",fn:this.refScrollView}]),Object.assign(this.__state,{anonymousState__temp:_,loopArray937:f,$compid__2604:o,$compid__2605:s,scrollIntoView:S,products:u}),this.__state}}]),i=a=P,a.$$events=["scrollProduct"],(e=i).defaultProps={menu:[],viewProductsAds:[],banners:[],products:[],notices:[],adsTotalHeight:0,scrollIntoView:"",onProductPositioning:function(){},shareProductId:null,adsIsInit:!(a.$$componentPath="pages/group_meal/_group_meal/product_list/product_list"),isParty:!1,onOpenList:function(){}},e=Object(p.a)([Object(h.inject)("shoppingBagStore","user","cloudShoppingCart"),h.observer],e),Component(o(0).default.createComponent(e))},904:function(t,e,o){t.exports=o.p+"pages/group_meal/_group_meal/product_list/product_list.wxml"}},[[3913,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_list/product_list.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_list_gray/ads';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_list_gray/ads.js';	define("pages/group_meal/_group_meal/product_list_gray/ads.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[331],{2476:function(t,i,e){e(900)},2477:function(t,i,e){},3909:function(t,i,e){e.r(i),e(2476),i=e(1);var a,n=e.n(i),o=(i=e(5),e.n(i)),r=(i=e(6),i=e.n(i),e(3)),s=e.n(r),p=(r=e(9),e.n(r)),d=(r=e(7),r=e.n(r),e(0)),u=e.n(d),c=e(13),l=e(28),g=e(4),_=e(168),h=e(14);function v(){var t,i;o()(this,v);for(var e=arguments.length,a=Array(e),r=0;r<e;r++)a[r]=arguments[r];return(i=t=s()(this,(i=v.__proto__||Object.getPrototypeOf(v)).call.apply(i,[this].concat(a)))).$usedState=["loopArray930","$AC__141","adsIsInit","adsIndexList","ads","adsTotalHeight"],t.changeIndex=function(i){var e,a=(i=i||{}).target;i=(void 0===(i=i.detail)?{}:i).current,a=((void 0===(a=((void 0===a?{}:a)||{}).dataset)?{}:a)||{}).index,(e=void 0===(e=t.state.adsIndexList)?{}:e)&&(e[void 0===a?{}:a]=void 0===i?0:i),t.setState({adsIndexList:e})},t.tapAction=function(i,e,a){return function(){var o;c.a.postUserBase({type:"click",data:{eventId:"1.3.4.2",position:e?e+1:0,idx:a,bannerId:i.id,goodsid:i.product_id,dine_in:"mall"}}),"object"==typeof i&&("3"===i.type?i.self_app?u.a.navigateTo({url:i.value}).catch((function(){var t=i.value.split("?"),e=(t=n()(t,2))[0],a=(t=void 0===(t=t[1])?void 0:t,(e=e.endsWith("/")?e.substr(0,e.length-1):e).startsWith("/")||(e="/"+e),t?e+"?"+t:e);"/pages/index/index"===e&&"partyOrder=auto"===t?(0,h.a.checkLoginPipeline)({triggerPath:g.c.routes.index,loginCallBack:function(){setTimeout((function(){u.a.reLaunch({url:a})}))}}):u.a.reLaunch({url:a})})):_.a.navigateToMiniProgram({appId:i.app_id,path:i.value||"",envVersion:"release"}):("5"===i.type&&i.category_id&&t.props.onProductPositioning(Number(i.category_id)||0,!1),"6"===i.type&&i.self_app&&(o=g.c.routes.landingPage,i.activity_id&&(o+="?id="+i.activity_id),i.value&&(o=i.value),u.a.navigateTo({url:o}).catch((function(){u.a.switchTab({url:o})}))),"4"===i.type&&i.product_id&&t.props.onProductPositioning(i.product_id||0,!0),"2"===i.type&&u.a.navigateTo({url:g.c.routes.webview+"?url="+i.value})))}},t.swiperChange=function(i,e,a){t.showPointLog.indexOf(a[e].id)<0&&(c.a.postUserBase({type:"show",data:{eventId:"1.3.4.2",position:i?i+1:0,idx:e,bannerId:a[e].id,goodsid:a[e].product_id,dine_in:"mall"}}),t.showPointLog.push(a[e].id))},t.initBuriedPoint=function(){var i=t.props;i.adsIsInit&&i.ads.filter((function(t){return"product"===t.position})).map((function(i,e){(void 0===(i=i.img_items)?[]:i).map((function(i,a){0<a||t.showPointLog.indexOf(i.id)<0&&(c.a.postUserBase({type:"show",data:{eventId:"1.3.4.2",position:e?e+1:0,idx:a,bannerId:i.id,goodsid:i.product_id,dine_in:"mall"}}),t.showPointLog.push(i.id))}))}))},t.$AF0Map={},t.$AF1Map={},t.$AF2Map={},t.customComponents=[],s()(t,i)}e(2477),a=d.Component,r()(v,a),i()(v,[{key:"_constructor",value:function(t){p()(v.prototype.__proto__||Object.getPrototypeOf(v.prototype),"_constructor",this).call(this,t),this.showPointLog=[],this.state={adsIndexList:{}},this.$$refs=new u.a.RefsArray}},{key:"shouldComponentUpdate",value:function(t){return t.ads!==this.props.ads}},{key:"componentWillUpdate",value:function(t){var i=this,e=this.state.adsIndexList,a=void 0===e?{}:e;(t=void 0===(t=t.ads)?[]:t).filter((function(t){return"product"===t.position})).map((function(t,e){(void 0===(t=t.img_items)?[]:t).length<(a[e]||0)+1&&((t=a)[e]=0,i.setState({adsIndexList:t}))}))}},{key:"_createData",value:function(){var t=this,i=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},n=this.__props).ads,e=n.adsIsInit,a=(l.a.getSysInfo().screenWidth-80-16)/l.a.getLayoutRatio(),n=(this.initBuriedPoint(),e?i.filter((function(t){return"product"===t.position})):[]);return i=e?i.filter((function(t){return"product"===t.position})).map((function(i,n){var o=(l=(i={$original:Object(d.internal_get_original)(i)}).$original).id,r=l.image_url,s=l.image_width,p=l.image_height,u=l.view_type,c=void 0===(l=l.img_items)?[]:l,l=Number(p)*a/Number(s),g="bighz"+n,_=(t.$AF0Map[g]=t.tapAction(i.$original,1,1),"bigiz"+n),h=(t.$AF1Map[_]=function(i){t.swiperChange(n,i.detail.current,c)},"swiper"===u?c.map((function(a,o){a={$original:Object(d.internal_get_original)(a)};var r=e?"image_id"+o:null,s=`bigjz${n}-`+o;return t.$AF2Map[s]=t.tapAction(a.$original,n,o),{id:i.id,image_url:i.image_url,image_width:i.image_width,image_height:i.image_height,view_type:i.view_type,img_items:i.img_items,h:i.h,$LS__temp2:r,_$indexKey3:s,$original:a.$original}})):[]);return{id:o,image_url:r,image_width:s,image_height:p,view_type:u,img_items:c,h:l,_$indexKey:g,_$indexKey2:_,$AC__140:h,$original:i.$original}})):[],Object.assign(this.__state,{loopArray930:i,$AC__141:n,adsIsInit:e}),this.__state}},{key:"$AF0",value:function(t){for(var i,e=arguments.length,a=Array(1<e?e-1:0),n=1;n<e;n++)a[n-1]=arguments[n];return this.$AF0Map[t]&&(i=this.$AF0Map)[t].apply(i,a)}},{key:"$AF1",value:function(t){for(var i,e=arguments.length,a=Array(1<e?e-1:0),n=1;n<e;n++)a[n-1]=arguments[n];return this.$AF1Map[t]&&(i=this.$AF1Map)[t].apply(i,a)}},{key:"$AF2",value:function(t){for(var i,e=arguments.length,a=Array(1<e?e-1:0),n=1;n<e;n++)a[n-1]=arguments[n];return this.$AF2Map[t]&&(i=this.$AF2Map)[t].apply(i,a)}}]),a=r=v,r.$$events=["$AF0","$AF1","$AF2"],r.$$componentPath="pages/group_meal/_group_meal/product_list_gray/ads",(i=a).defaultProps={ads:[]},Component(e(0).default.createComponent(i))},900:function(t,i,e){t.exports=e.p+"pages/group_meal/_group_meal/product_list_gray/ads.wxml"}},[[3909,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_list_gray/ads.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_list_gray/menu';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_list_gray/menu.js';	define("pages/group_meal/_group_meal/product_list_gray/menu.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[332],{2474:function(e,t,n){n(899)},2475:function(e,t,n){},3908:function(e,t,n){n.r(t),n(2474),t=n(6),t=n.n(t);var a=n(3),o=n.n(a),i=(a=n(9),n.n(a)),r=(a=n(7),a=n.n(a),n(5)),s=n.n(r),c=n(0),l=n.n(c),u=n(30),g=n(4);function p(){var e,t;s()(this,p);for(var n=arguments.length,a=Array(n),i=0;i<n;i++)a[i]=arguments[i];return(t=e=o()(this,(e=p.__proto__||Object.getPrototypeOf(p)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp3","loopArray929","activeCategoryId","menu","selectedCategoryId","__fn_on","style","menuOnTouchStart","__fn_onTouchStart","__fn_onScroll"],e.customComponents=[],o()(e,t)}n(2475),r=c.Component,a()(p,r),t()(p,[{key:"_constructor",value:function(e){i()(p.prototype.__proto__||Object.getPrototypeOf(p.prototype),"_constructor",this).call(this,e),this.state={activeCategoryId:0,selectedCategoryId:""},this.$$refs=new l.a.RefsArray}},{key:"componentDidMount",value:function(){var e=this;u.a.getInstance().events.on(g.c.eventNames.categoryLinkageId+"_groupMeal",(function(t){e.setState({activeCategoryId:t,selectedCategoryId:"categoryId-"+t})})),u.a.getInstance().events.on(g.c.eventNames.maiZengAnchor,(function(t){var n=e.props.menu.find((function(e){return e.id===t}));n&&e.click(n),e.setState({activeCategoryId:t,selectedCategoryId:"categoryId-"+t})})),u.a.getInstance().events.on(g.c.eventNames.resetMenuList,(function(){e.setState({selectedCategoryId:""})}))}},{key:"shouldComponentUpdate",value:function(e,t){return!!(t.selectedCategoryId!==this.state.selectedCategoryId||t.activeCategoryId!==this.state.activeCategoryId||e.menu!==this.props.menu||e.style.height&&e.style.height!==this.props.style.height)}},{key:"componentWillUnmount",value:function(){u.a.getInstance().events.off(g.c.eventNames.categoryLinkageId+"_groupMeal"),u.a.getInstance().events.off(g.c.eventNames.resetMenuList)}},{key:"click",value:function(e){this.setState({selectedCategoryId:"categoryId-"+e.id}),this.props.onSwitch(e)}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(o=this.__state).selectedCategoryId,a=(o=this.__props).menu,o=o.style,i=(o=Object(c.internal_inline_style)(o),a.map((function(a,o){a={$original:Object(c.internal_get_original)(a)};var i=n==="categoryId-"+a.$original.id,r=(""===n&&(i=0===o),p=a.$original).hasStock,s=p.activityName,l=p.isShowMemberActivity,u=p.id,g=p.category_image_url,p=p.gray_category_image_url,_=l&&s&&r,y=Boolean(g),m="p-index-menu-item-wrap",d=(i||(m+=" p-index-menu-item-unselected"),_&&(m+=" p-index-menu-item-has-activity"),"p-index-menu-text"),h=(y&&(d+=" p-index-menu-text-l"),i&&(d+=" p-index-menu-text-active"),u+"-"+o),v={};return a.$original.bgColor&&(v={backgroundColor:a.$original.bgColor},i||(v.borderLeftColor=a.$original.bgColor)),{isSelected:i,hasStock:r,activityName:s,isShowMemberActivity:l,id:u,category_image_url:g,gray_category_image_url:p,isShowActivityTip:_,hasCategoryImg:y,itemCss:m,cateNameCss:d,key:h,ViewStyle:v,$LS__temp2:o=e._createCategoryLabelData(t+"bigezzzzzz"+o)(a.$original.label||null),$LS__temp5:Object(c.internal_inline_style)(v),$original:a.$original}})));return Object.assign(this.__state,{anonymousState__temp3:o,loopArray929:i,menu:a}),this.__state}},{key:"_createCategoryLabelData",value:function(e){return function(e){var t,n,a=!1;return(a=!(!e||1!==e.type)||a)&&e&&(t=Object(c.internal_inline_style)({backgroundColor:e.label_color}),n=Object(c.internal_inline_style)({color:e.label_color})),{_$anonymousState__temp:t,_$anonymousState__temp2:n,label:e,isShowNewLabel:a}}}},{key:"funPrivatebigfz",value:function(){return this.props.menuOnTouchStart.apply(void 0,Array.prototype.slice.call(arguments,1))}},{key:"funPrivatebiggz",value:function(){return this.props.onMenuScroll.apply(void 0,Array.prototype.slice.call(arguments,1))}}]),r=a=p,a.$$events=["funPrivatebigfz","funPrivatebiggz","click"],(t=r).defaultProps={menu:[],onSwitch:function(){return""},style:{},isTouchList:!(a.$$componentPath="pages/group_meal/_group_meal/product_list_gray/menu"),menuOnTouchStart:function(){}},Component(n(0).default.createComponent(t))},899:function(e,t,n){e.exports=n.p+"pages/group_meal/_group_meal/product_list_gray/menu.wxml"}},[[3908,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_list_gray/menu.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_list_gray/product_item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_list_gray/product_item.js';	define("pages/group_meal/_group_meal/product_list_gray/product_item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[333],{2480:function(o,t,e){e(902)},2481:function(o,t,e){},3911:function(o,t,e){e.r(t),e(2480),t=e(1);var n,i=e.n(t),r=(t=e(5),e.n(t)),a=(t=e(6),t=e.n(t),e(3)),s=e.n(a),c=(a=e(9),e.n(a)),p=(a=e(7),a=e.n(a),e(15)),u=e(0),l=e.n(u),d=e(20),m=e(47),_=e(74),g=e(4),h=e(10),f=e(13),b=e(30),y=e(12),C=e(79),S=e(18),v=e(45),k=(e(2481),g.c.hosts);function A(){var o,t;r()(this,A);for(var e=arguments.length,n=Array(e),a=0;a<e;a++)n[a]=arguments[a];return(t=o=s()(this,(t=A.__proto__||Object.getPrototypeOf(A)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","anonymousState__temp12","loopArray938","$compid__2607","containerCss","isGray","imageUrl","infoNameCss","name_image","hosts","expLables","type","descCss","discountWrapCss","isShowDiscountPrice1","is_sold_out_forever","showDiscountPrice","comboLowPriceFlag","is_single","showSelectSpecBtn","has_stock","openDefaultShop","btnClickable","itemCount","itemTipText","name","description","intro","shopMonetaryUnit","finalPrice","langObj","product","categoryId","categoryName","cloudShoppingCart","user","index","isParty"],o.comboMealWaiMaiTip=function(){var t=o.props.cloudShoppingCart,e=h.a.getLang("","index");y.a.showModal({title:e.common_tips,content:e.combo_meal_no_takeaway_tip,cancelText:e.combo_meal_no_reselect,cancelColor:"#383A3C",confirmColor:"#383A3C",onCancelPress:function(){},confirmText:e.combo_meal_no_takeaway_exchange,onConfirmPress:function(){t.takeoutAddress=null,b.a.getInstance().events.trigger(g.c.eventNames.refreshMenuTakeawayState)}})},o.showAuthLocationTipsModal=function(){y.a.showModal({title:"加入购物车失败",content:"选择门店后才可加购商品,你可手动选择门店 或 开启定位授权, 以便阿喜为你推荐最近门店",cancelText:"选择门店",cancelColor:"#000",confirmText:"授权定位",confirmColor:"#CB9964",onCancelPress:function(){S.b.to(g.u.groupSelectShop)},onConfirmPress:function(){Object(C.c)({refreshCallback(){b.a.getInstance().events.trigger(g.c.eventNames.refreshMenu)}})}})},o.onClickSelectSpecificationAction=function(t){var e=t.id,n=t.category_id,i=t.skus,r=(t=void 0===((r=t.is_combo_product)?t.combo_meal_no&&t.activity_no&&o.goComboMealDetail(t):o.props.onSelectSpecAction(t),r=o.props.index)?0:r,i&&i.map((function(o){return o.no})).join("|"));f.a.postUserBase({type:"click",data:{eventId:"1.3.4.3",goodsid:e,catid:n,idx:t,sku_no:r,goodsid_location:t,dine_in:"mall",spell_list:!1}})},o.getTotalQuantity=function(){var t=o.props.cloudShoppingCart;return o.props.product.is_premade?t.teaProductCount:t.freshProductCount},o.getRemainingQuantity=function(){var t=o.props.product.is_premade,e=(n=(i=o.props.cloudShoppingCart).shop||{}).tea_surplus_stock,n=n.fresh_surplus_stock,i=t?i.teaProductCount:i.freshProductCount;return t?(void 0===n?0:n)-i:(void 0===e?0:e)-i},o.onAdderSubtracterAction=function(t,e){var n,r=2<arguments.length&&void 0!==arguments[2]&&arguments[2],a=(c=(n=o.props).cloudShoppingCart).addShoppingCartAction,s=c.modifyShoppingCartAction,c=c.productItemsMap,p=t.skus;t=t.id,o.checkQuantityLimit(n=n.itemCount)&&1===e||(p={productId:t,quantity:r=r?e:n+e,skuId:(p=i()(p,1)[0]).id,skuNo:p.no,materials:[]},0<n?s({optionFrom:1,cartItem:{uniqueNo:void 0===(n=(c.get(t)||{}).uniqueNo)?"":n,productId:t,quantity:r},editType:e}):a({optionFrom:1,product:p,editType:e}))},o.submitFormId=function(o){(o=o.detail.formId)&&"the formId is a mock one"!==o&&Object(m.b)({formId:o})},o.goComboMealDetail=function(t,e){var n,i,r,a,s;o.props.user.hasBoundPhone&&(n=t.combo_meal_no,i=t.activity_no,t=t.support_takeaway,a=(r=(s=o.props).cloudShoppingCart).shop,s=void 0!==(s=s.isParty)&&s?"&isParty=1":"",!r.takeoutAddress||t&&1===t?l.a.navigateTo({url:g.c.routes.combo+"?shop_id="+a.id+"&activity_no="+i+"&combo_meal_no="+n+"&nav_title="+(e?"1":"0")+s}):o.comboMealWaiMaiTip())},o.getProductGallery=function(){var t=o.props.product.images;return t&&t[0]&&t[0].url?t[0].url:g.c.hosts.cdn+"/img/common/icon_placeholder.png"},o.customComponents=["AdderSubtracter"],s()(o,t)}n=u.Component,a()(A,n),t()(A,[{key:"_constructor",value:function(){c()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new l.a.RefsArray}},{key:"shouldComponentUpdate",value:function(o){return o.product!==this.props.product||o.itemCount!==this.props.itemCount||o.categoryId!==this.props.categoryId||o.categoryName!==this.props.categoryName}},{key:"checkQuantityLimit",value:function(){var o=0<arguments.length&&void 0!==arguments[0]?arguments[0]:0,t=this.props.product.is_premade,e=void 0===(e=(n=this.props.cloudShoppingCart.shop||{}).tea_surplus_stock)?0:e,n=void 0===(n=n.fresh_surplus_stock)?0:n;return o=this.getTotalQuantity()+o,(t&&n&&n<o||!!(!t&&e&&e<o))&&(y.a.showToast({title:"茶饮/鲜食已达到门店选购上限",icon:"none"}),!0)}},{key:"triggerEvent",value:function(o,t){b.a.getInstance().events.trigger(o,t)}},{key:"_createData",value:function(){var o=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),e=(t=Object(u.genCompid)(t+"$compid__2607"),(t=i()(t,2))[0]),n=(t=t[1],(p=this.__props).user),r=(p=p.cloudShoppingCart).isShopSupportAppointment,a=p.shopMonetaryUnit,s=p.openDefaultShop,c=void 0!==(c=(p=p.shop||{}).groupon_ability)&&c,p=void 0!==(p=p.support_groupon)&&p,l=(n=h.a.getLang(n.lang,"index"),(d=this.__props).product),d=d.itemCount,m=l.name,_=l.name_image,g=l.show_trademark,f=l.description,b=l.intro,y=l.type,C=l.is_combo_product,S=l.imageUrl,A=l.labels,$=void 0===($=l.showPrice)?"":$,x=l.isShowDiscountPrice,P=l.discountPrice,w=l.is_single,F=l.is_single_spec,I=l.is_sold_out_forever,N=(r=(B=l.is_appointment_sell)&&r,(L=l.is_enable)&&r),T=(r=!(r&&L&&(!c||!p||L&&B)),""),j=(c&&p?c&&p&&(L?B||(T=0===Number(l.is_join_queue)?"需提前两天12点前预约":"需提前一天12点前预约"):T=n.index_sold_out):B?L||(T=n.index_sold_out):T="",0),M=[],O=[],B=(A&&A.length&&(A.forEach((function(o){(j+=4+10*(o.name||"").length)<184&&M.push(o)})),O=M),c=!!(x&&P&&0<=Number(P)),p=0<O.length?"b-index-prod-item b-index-prod-item-has-labels":"b-index-prod-item",!0),D=N,L=(I&&1===I&&(D=B=!1),k.cdn+"/img/common/round_add_disabled.png"),U=(D&&(L=k.cdn+"/img/common/round_add_normal.png"),A="b-index-prod-item-discount-price-wrap",P&&$&&10<=P.toString().length+$.toString().length&&(A="b-index-prod-item-discount-price-wrap-column"),x="b-index-prod-item-info-desc",(I&&1===I||201===y)&&(x+=" b-index-prod-item-info-desc-line3")),Q=(U=201===y?"b-index-prod-item-info-name-unsale ":"b-index-prod-item-info-name ",""),q=!1,W=($&&(-1<$.indexOf("+")?(Q=""+Number($.replace("+","")),q=!0):Q=Object(v.c)(F)&&!F?Number($)+"起":""+Number($)),F=c&&0===I,$=P,this.$AF0=function(){return o.onClickSelectSpecificationAction(l)},P=F?""+a+Number($).toFixed(2):null,$=w&&B&&N&&!s?k.cdn+"/img/common/round_minus.png":null,this.$AF1=function(){return o.onAdderSubtracterAction(l,1)},this.$AF2=function(){return o.onAdderSubtracterAction(l,-1)},this.$AF3=function(t){o.checkQuantityLimit(t)||o.onAdderSubtracterAction(l,t,!0)},this.$AF4=function(t){(D||s)&&(o.onClickSelectSpecificationAction(l),t.stopPropagation)&&t.stopPropagation()},Boolean(_)),G=(g=Boolean(g),Boolean(O&&O.length)),E=(C=s&&0===Number(I)||!w&&B&&!C&&N,G?O.map((function(o,t){var e=(o={$original:Object(u.internal_get_original)(o)}).$original,n=e.label_color,i=e.id;return{label_color:n,labelName:e.name,labelID:i,lColor:n||"#DBA871",$LS__temp2:Boolean(O&&O.length)?""+i:null,$LS__temp4:Boolean(O&&O.length)?Object(u.internal_inline_style)({backgroundColor:o.$original.backgroundColor||o.$original.borderColor||"#DBA871"}):null,$LS__temp6:Boolean(O&&O.length)?Object(u.internal_inline_style)({color:o.$original.backgroundColor||o.$original.borderColor,fontWeight:o.$original.backgroundColor?"500":"400"}):null,$original:o.$original}})):[]);return w&&B&&N&&!s&&u.propsManager.set({addImg:L,minusImg:$,onAddAction:this.$AF1,onMinusAction:this.$AF2,onBlurAction:this.$AF3,count:d,invalid:!D&&!s},t,e),Object.assign(this.__state,{anonymousState__temp7:P,anonymousState__temp8:$,anonymousState__temp9:W,anonymousState__temp10:g,anonymousState__temp11:G,anonymousState__temp12:C,loopArray938:E,$compid__2607:t,containerCss:p,isGray:r,imageUrl:S,infoNameCss:U,name_image:_,hosts:k,expLables:O,type:y,descCss:x,discountWrapCss:A,isShowDiscountPrice1:F,is_sold_out_forever:I,showDiscountPrice:c,comboLowPriceFlag:q,is_single:w,showSelectSpecBtn:B,has_stock:N,openDefaultShop:s,btnClickable:D,itemCount:d,itemTipText:T,name:m,description:f,intro:b,shopMonetaryUnit:a,finalPrice:Q,langObj:n}),this.__state}},{key:"$AF0",value:function(o){}},{key:"$AF1",value:function(o){}},{key:"$AF2",value:function(o){}},{key:"$AF3",value:function(o){}},{key:"$AF4",value:function(o){o.stopPropagation()}}]),n=a=A,a.$$events=["$AF0","$AF4","submitFormId"],a.$$componentPath="pages/group_meal/_group_meal/product_list_gray/product_item",(t=n).defaultProps={product:{images:{},skus:{},labels:[]},categoryId:0,itemCount:0,categoryName:"",cloudShoppingCart:_.a},t=Object(p.a)([Object(d.inject)("shoppingBagStore","activityStore","user","cloudShoppingCart"),d.observer],t),Component(e(0).default.createComponent(t))},902:function(o,t,e){o.exports=e.p+"pages/group_meal/_group_meal/product_list_gray/product_item.wxml"}},[[3911,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_list_gray/product_item.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_list_gray/product_item_wrapper';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_list_gray/product_item_wrapper.js';	define("pages/group_meal/_group_meal/product_list_gray/product_item_wrapper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[334],{2478:function(t,o,e){e(901)},2479:function(t,o,e){},3910:function(t,o,e){e.r(o),e(2478),o=e(1);var i,n=e.n(o),r=(o=e(5),e.n(o)),a=(o=e(6),o=e.n(o),e(3)),s=e.n(a),l=(a=e(9),e.n(a)),p=(a=e(7),a=e.n(a),e(0)),c=e.n(p),d=e(4);function u(){var t,o;r()(this,u);for(var e=arguments.length,i=Array(e),n=0;n<e;n++)i[n]=arguments[n];return(o=t=s()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(i)))).$usedState=["anonymousState__temp5","loopArray923","loopArray924","id","categoryIconUrl","commonList","showSoldOutItems","soldOutSwitch","Conf","name","index_group_sold_show","soldOutItems","index_sold_uitl","index_sold_hide","categoryId","categoryAds","bagList","productItemsMap","selectSpecification","switchMenuSoldOut","langObj"],t.$AF0Map={},t.$AF1Map={},t.customComponents=["ProductItem"],s()(t,o)}e(2479),i=c.a.Component,a()(u,i),o()(u,[{key:"_constructor",value:function(t){l()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){var t=this,o=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),e=(f=this.__props).id,i=f.categoryId,r=f.categoryIconUrl,a=f.name,s=f.commonList,l=f.productItemsMap,c=f.showSoldOutItems,u=f.selectSpecification,_=void 0===(_=f.soldOutItems)?[]:_,m=f.switchMenuSoldOut,g=f.soldOutSwitch,y=void 0===(y=(f=f.langObj||{}).index_group_sold_show)?"":y,h=void 0===(h=f.index_sold_uitl)?"":h,f=void 0===(f=f.index_sold_hide)?"":f,$=(this.$AF2=function(){m({category_id:i})},Boolean(_&&1<_.length)),O=s&&0<s.length?s.map((function(e,r){var c,d=void 0===(d=(c=(e={$original:Object(p.internal_get_original)(e)}).$original||{}).labels)?[]:d,_=c.support_takeaway,m=l.get(c=c.id),g=0,y=(m&&(g=m.quantity),d&&0<d.length||1!==_),h="p-index-list-pro-"+e.$original.id,f=(e.$original.combo_meal_no&&(h="p-index-list-pro-"+e.$original.combo_meal_no),s&&0<s.length?"p-index-list-"+r:null),$="bifez"+r,O=(t.$AF0Map[$]=function(t){u(t)},Object(p.genCompid)(o+"bifgzzzzzz"+r,!0)),b=(O=n()(O,2))[0];return O=O[1],p.propsManager.set({onSelectSpecAction:t.$AF0.bind(t,$),itemCount:g,product:e.$original,categoryName:a,categoryId:i,isParty:!1,index:r},O,b),{support_takeaway:_,sid:c,labels:d,mapItem:m,itemCount:g,hasLables:y,vId:h,$LS__temp2:f,_$indexKey:$,$compid__2593:O,$original:e.$original}})):[],b=c&&c.length?c.map((function(e,r){var s=(d=(e={$original:Object(p.internal_get_original)(e)}).$original).id,d=d.combo_meal_no,_=l.get(s),m=0,g=(_&&(m=_.quantity),"p-index-list-pro-"+s),y=(d&&(g="p-index-list-pro-"+d),c&&c.length?"p-index-list-out-"+r:null),h="biffz"+r,f=(t.$AF1Map[h]=function(t){u(t)},Object(p.genCompid)(o+"bifhzzzzzz"+r,!0)),$=(f=n()(f,2))[0];return f=f[1],p.propsManager.set({onSelectSpecAction:t.$AF1.bind(t,h),itemCount:m,product:e.$original,categoryName:a,categoryId:i,isParty:!1,index:r},f,$),{s_id:s,combo_meal_no:d,mapItem:_,itemCount:m,vId:g,$LS__temp4:y,_$indexKey2:h,$compid__2594:f,$original:e.$original}})):[];return Object.assign(this.__state,{anonymousState__temp5:$,loopArray923:O,loopArray924:b,id:e,categoryIconUrl:r,commonList:s,showSoldOutItems:c,soldOutSwitch:g,Conf:d.c,name:a,index_group_sold_show:y,soldOutItems:_,index_sold_uitl:h,index_sold_hide:f}),this.__state}},{key:"$AF0",value:function(t){for(var o,e=arguments.length,i=Array(1<e?e-1:0),n=1;n<e;n++)i[n-1]=arguments[n];return this.$AF0Map[t]&&(o=this.$AF0Map)[t].apply(o,i)}},{key:"$AF1",value:function(t){for(var o,e=arguments.length,i=Array(1<e?e-1:0),n=1;n<e;n++)i[n-1]=arguments[n];return this.$AF1Map[t]&&(o=this.$AF1Map)[t].apply(o,i)}},{key:"$AF2",value:function(t){}}]),i=a=u,a.$$events=["$AF2"],a.$$componentPath="pages/group_meal/_group_meal/product_list_gray/product_item_wrapper",o=i;var _=function(t,o){return JSON.stringify(t)===JSON.stringify(o)};c.a.memo(o,(function(t,o){return _(t.categoryAds,o.categoryAds)&&_(t.commonList,o.commonList)&&_(t.bagList,o.bagList)&&_(t.showSoldOutItems,o.showSoldOutItems)&&_(t.soldOutItems,o.soldOutItems)&&_(t.langObj,o.langObj)&&function(t,o){if(t.size!==o.size)return!1;var e=!0,i=!1,r=void 0;try{for(var a,s=t[Symbol.iterator]();!(e=(a=s.next()).done);e=!0){var l=a.value,p=n()(l,2),c=p[0],d=p[1],u=o.get(c);if(!_(u,d)||void 0===u&&!o.has(c))return!1}}catch(t){i=!0,r=t}finally{try{!e&&s.return&&s.return()}finally{if(i)throw r}}return!0}(t.productItemsMap,o.productItemsMap)&&t.soldOutSwitch===o.soldOutSwitch&&t.id===o.id&&t.categoryIconUrl===o.categoryIconUrl&&t.name===o.name&&t.isParty===o.isParty&&t.categoryId===o.categoryId})),Component(e(0).default.createComponent(o))},901:function(t,o,e){t.exports=e.p+"pages/group_meal/_group_meal/product_list_gray/product_item_wrapper.wxml"}},[[3910,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_list_gray/product_item_wrapper.js");
 		__wxRoute = 'pages/group_meal/_group_meal/product_list_gray/product_list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/product_list_gray/product_list.js';	define("pages/group_meal/_group_meal/product_list_gray/product_list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[335],{2472:function(t,e,o){o(898)},2473:function(t,e,o){},3907:function(t,e,o){o.r(e),o(2472),e=o(1);var i,n=o.n(e),s=(e=o(16),o.n(e)),c=(e=o(27),o.n(e)),r=(e=o(5),o.n(e)),a=(e=o(6),e=o.n(e),o(3)),u=o.n(a),l=(a=o(9),o.n(a)),p=(a=o(7),a=o.n(a),o(15)),d=o(0),g=o.n(d),h=o(20),m=o(60),f=(o(2473),o(30)),v=o(10),_=o(4),S=o(78);function P(){var t,e;r()(this,P);for(var o=arguments.length,i=Array(o),n=0;n<o;n++)i[n]=arguments[n];return(e=t=u()(this,(e=P.__proto__||Object.getPrototypeOf(P)).call.apply(e,[this].concat(i)))).$usedState=["anonymousState__temp","loopArray939","$compid__2609","$compid__2610","scrollIntoView","products","isShowProductDetail","categoryListConfig","cloudShoppingCart","banners","__fn_on","menu","viewProductsAds","shoppingBagStore","notices","user","adsTotalHeight","adsIsInit","isParty","soldOutList","customHeight","shareProductId"],t.showShareProductDetail=function(){var e=t.props.shareProductId;e&&setTimeout((function(){t.changeProductPositioning(e,!0)}),1200)},t.showSelectSpecificationEvent=function(){f.a.getInstance().events.on(_.c.eventNames.showSelectSpecEvent,(function(e){var o=e.productId,i=e.onSuccess,n=(e=e.onError,t.props.products),s=[];n.forEach((function(t){s.push.apply(s,c()(t.products).concat(c()(t.saleoutProducts)))})),0<s.length&&(n=s.find((function(t){return t=void 0===(t=t.id)?0:t,Number(o)===t})))?(t.selectSpecification(n),i&&i()):e&&e()}))},t.changeProductPositioning=function(e){1<arguments.length&&void 0!==arguments[1]&&!arguments[1]?(t.props.onProductPositioning(0,"p-index-list-c-"+e),t.setMenuActiveCategoryId(e),t.triggerManualScroll()):(Object(S.i)({productId:e}),t.props.onProductPositioning(e))},t.onMenuScroll=function(e){t.props.onMenuScroll&&t.props.onMenuScroll(e,t.scrollMutualFlag)},t.triggerManualScroll=function(){t.scrollMutualTimer&&(clearTimeout(t.scrollMutualTimer),t.scrollMutualTimer=null),t.scrollMutualFlag=!0,t.scrollMutualTimer=setTimeout((function(){t.scrollMutualFlag=!1}),1500)},t.switchMenu=function(e){var o=(o=t.props).products;t.setMenuActiveCategoryId(e.id),t.triggerManualScroll(),t.getProductListHeight(o),t.props.onProductPositioning(0,"p-index-list-c-"+e.id)},t.setMenuActiveCategoryId=function(e){t.menuActiveCategoryId=e,f.a.getInstance().events.trigger(_.c.eventNames.categoryLinkageId+"_groupMeal",e)},t.selectSpecification=function(e){var o=(o=t.props).cloudShoppingCart;t.setState({isShowProductDetail:!0}),o=_.c.eventNames.groupProductDetail,f.a.getInstance().events.trigger(o,e.id)},t.refScrollView=function(e){return t.scrollView=e},t.switchMenuSoldOut=function(e){var o,i=(o=t.props).soldOutList,n=o.products,c=(e=(o=e||{}).category_id,void 0===(o=o.product_id)?0:o),r=(a=(o=void 0===(o=t.state.categoryListConfig)?{}:o)[e=void 0===e?0:e]||{}).soldOutSwitch,a=(r=!!c||!r,i=((i=(i=void 0===i?{}:i)&&i[e||0]||[])&&i[0]||{}).id,s()({},a,{soldOutSwitch:r}));r||(t.props.onProductPositioning(i||0),setTimeout((function(){t.props.onProductPositioning(0)}),100)),t.setState({categoryListConfig:s()({},o,{[e]:a})},(function(){c&&t.props.onProductPositioning(0,"p-index-list-pro-"+c),setTimeout((function(){return t.getProductListHeight(n)}))}))},t.customComponents=["Menu","Ads","ProductItemWrapper"],u()(t,e)}i=d.Component,a()(P,i),e()(P,[{key:"_constructor",value:function(t){var e=this;l()(P.prototype.__proto__||Object.getPrototypeOf(P.prototype),"_constructor",this).call(this,t),this.menuActiveCategoryId=0,this.scrollMutualFlag=!1,this.scrollView=null,this.productListHeight=[],this.cacheShopId=0,this.cacheCategories=[],this.calculatingProductListHeight=!1,this.getProductListHeight=Object(m.a)((function(t){var o=(e.props.cloudShoppingCart||{}).shop;o&&(e.cacheShopId=o.id),e.calculatingProductListHeight||(e.calculatingProductListHeight=!0,0===t.length?e.productListHeight=[]:(o="#p-index-ads, "+(o=t.map((function(t){return"#p-index-list-c-"+t.id})).join(", ")),g.a.createSelectorQuery().in(e.$scope).selectAll(o).boundingClientRect().exec((function(o){var i=n()(o,1)[0];if(i&&0!==i.length){for(var s=[],c=0,r=i.length!==t.length,a=r?i[0].height:0,u=r?1:0;u<i.length;u+=1){var l=i[u];s.push({categoryId:t[r?u-1:u].id,top:c,bottom:c+(l=0===c?l.height+a:l.height)}),c+=l}e.productListHeight=s,e.calculatingProductListHeight=!1}}))))}),1e3),this.scrollProduct=Object(m.a)((function(t){var o=t.detail.scrollTop,i=(n=e.props).banners,n=n.onOpenList;e.props.onProductListScroll&&e.props.onProductListScroll(t,e.scrollMutualFlag),0<i.length&&(o<=0?f.a.getInstance().events.trigger(_.c.eventNames.bannerAnimation,!0):40<o&&f.a.getInstance().events.trigger(_.c.eventNames.bannerAnimation,!1)),40<o?n&&e.props.onOpenList(!0):n&&e.props.onOpenList(!1),!1===e.scrollMutualFlag&&e.handleCategoriesFollow(o)}),300),this.state={isShowProductDetail:!1,categoryListConfig:{}},this.$$refs=new g.a.RefsArray}},{key:"componentDidMount",value:function(){var t=this;f.a.getInstance().events.on(_.c.eventNames.resetMenuList,(function(){t.props.onProductPositioning(0,"p-index-list-c-ads")})),f.a.getInstance().events.on(_.c.eventNames.closeSelectSpecification,(function(){t.setState({isShowProductDetail:!1})})),f.a.getInstance().events.on(_.c.eventNames.openCategorySoldOutMore,this.switchMenuSoldOut),this.showSelectSpecificationEvent()}},{key:"componentWillUnmount",value:function(){this.cacheCategories=[],f.a.getInstance().events.off(_.c.eventNames.resetMenuList),f.a.getInstance().events.off(_.c.eventNames.closeSelectSpecification),f.a.getInstance().events.off(_.c.eventNames.showSelectSpecEvent),f.a.getInstance().events.off(_.c.eventNames.openCategorySoldOutMore)}},{key:"componentWillReceiveProps",value:function(t){var e,o=this,i=this.props.products;this.isAlreadyShowProductDetail||t.shareProductId&&t.products&&0<t.products.length&&(e=t.shareProductId,setTimeout((function(){o.changeProductPositioning(e,!0)}),1200),this.isAlreadyShowProductDetail=!0),this.cacheCategories=t.products,t.cloudShoppingCart&&0<this.cacheShopId&&this.cacheShopId!==t.cloudShoppingCart.shop.id&&setTimeout((function(){return o.getProductListHeight(o.cacheCategories)}),3e3),i.length!==this.cacheCategories.length&&setTimeout((function(){return o.getProductListHeight(o.cacheCategories)}),1e3)}},{key:"handleCategoriesFollow",value:function(t){var e=this.props.products;e.length===this.productListHeight.length||this.calculatingProductListHeight||this.getProductListHeight(e);for(var o=0;o<this.productListHeight.length;o++){var i=(s=this.productListHeight[o]).top,n=s.bottom,s=s.categoryId;if(i<=t&&t<=n&&this.menuActiveCategoryId!==s){this.setMenuActiveCategoryId(s);break}}}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=Object(d.genCompid)(e+"$compid__2609"),i=(o=n()(o,2))[0],s=(o=o[1],Object(d.genCompid)(e+"$compid__2610")),c=(s=n()(s,2))[0],r=(s=s[1],(f=this.__props).menu),a=f.viewProductsAds,u=f.products,l=f.cloudShoppingCart,p=f.adsTotalHeight,g=f.adsIsInit,h=void 0===(m=f.soldOutList)?{}:m,m=f.customHeight,f=f.shoppingBagStore.scrollIntoView,_=l.shoppingCartList,S=l.productItemsMap,P=(l=this.__state).categoryListConfig,I=v.a.getLang("","index"),y=_;return l={height:m},_=Object(d.internal_inline_style)(l),m=u.map((function(o,i){var s=(u=(o={$original:Object(d.internal_get_original)(o)}).$original).name,c=u.id,r=void 0===(r=u.category_image_url)?"":r,a=h&&h[c],u=(u=void 0===(u=u.products)?[]:u)?u.filter((function(t){return t.is_enable&&t.is_appointment_sell})):[],l=P&&P[c],p=(l||{}).soldOutSwitch,g=p?a||[]:a[0]?[a[0]]:[],m="p-index-list-c-"+c,f="p-index-list-c-"+i,v=[],_=(i=Object(d.genCompid)(e+"biiczzzzzz"+i,!0),(i=n()(i,2))[0]);return d.propsManager.set({categoryIconUrl:r,categoryId:c,name:s,categoryAds:v,commonList:u,bagList:y,productItemsMap:S,isParty:!1,showSoldOutItems:g,selectSpecification:t.selectSpecification,soldOutItems:a,switchMenuSoldOut:t.switchMenuSoldOut,soldOutSwitch:p,langObj:I},i=i[1],_),{name:s,id:c,category_image_url:r,soldOutItems:a,commonList:u,categoryConfig:l,soldOutSwitch:p,showSoldOutItems:g,$LS__temp3:m,$LS__temp5:f,$LS__temp7:v,$compid__2608:i,$original:o.$original}})),d.propsManager.set({menu:r,onSwitch:this.switchMenu,style:l,onMenuScroll:this.onMenuScroll},o,i),d.propsManager.set({adsTotalHeight:p,ads:a,adsIsInit:g,onProductPositioning:this.changeProductPositioning},s,c),this.$$refs.pushRefs([{type:"dom",id:"biibz",refName:"",fn:this.refScrollView}]),Object.assign(this.__state,{anonymousState__temp:_,loopArray939:m,$compid__2609:o,$compid__2610:s,scrollIntoView:f,products:u}),this.__state}}]),i=a=P,a.$$events=["scrollProduct"],(e=i).defaultProps={menu:[],viewProductsAds:[],banners:[],products:[],notices:[],adsTotalHeight:0,scrollIntoView:"",onProductPositioning:function(){},shareProductId:null,adsIsInit:!(a.$$componentPath="pages/group_meal/_group_meal/product_list_gray/product_list"),isParty:!1,onOpenList:function(){}},e=Object(p.a)([Object(h.inject)("shoppingBagStore","user","cloudShoppingCart"),h.observer],e),Component(o(0).default.createComponent(e))},898:function(t,e,o){t.exports=o.p+"pages/group_meal/_group_meal/product_list_gray/product_list.wxml"}},[[3907,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/product_list_gray/product_list.js");
 		__wxRoute = 'pages/group_meal/_group_meal/search/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/search/index.js';	define("pages/group_meal/_group_meal/search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[336],{2494:function(t,e,n){n(909)},2495:function(t,e,n){},3918:function(t,e,n){n.r(e),n(2494),e=n(1);var o=n.n(e),i=(e=n(16),n.n(e)),a=(e=n(27),n.n(e)),s=(e=n(2),n.n(e)),c=(e=n(8),n.n(e)),r=(e=n(5),n.n(e)),u=(e=n(6),e=n.n(e),n(3)),p=n.n(u),h=(u=n(9),n.n(u)),l=(u=n(7),u=n.n(u),n(15)),d=n(0),f=n.n(d),g=n(20),S=n(4),_=n(10),v=n(47),m=n(99),y=n(82),C=n(28),b=n(78),w=(n(2495),S.c.hosts.cdn);function x(){var t,e,n=this;r()(this,x);for(var o=arguments.length,u=Array(o),h=0;h<o;h++)u[h]=arguments[h];return(e=t=p()(this,(e=x.__proto__||Object.getPrototypeOf(x)).call.apply(e,[this].concat(u)))).$usedState=["anonymousState__temp","$compid__2592","cdn","inputValue","inputActive","placeholderValue","index_search_button_cancel","isShowList","inputCursor","searchList","hotSeachList","cloudShoppingCart","shoppingBagStore","user","products","handleToggleSearch"],t.clickCancel=function(){t.inputStatusChange(),t.inputValueChange(),t.clearSearchResult(),t.props.handleToggleSearch(!1)},t.clearInputValue=function(){t.inputValueChange("")},t.onInputChangesss=function(e){e&&e.detail&&(e=e.detail.value.trim(),t.inputValueChange(e),t.getSearchResult(e),t.inputStatusChange(!0))},t.inputStatusChange=function(){var e=0<arguments.length&&void 0!==arguments[0]&&arguments[0],n=void 0!==(n=t.state.inputActive)&&n,o=(i=t.state).isShowList,i=void 0===(i=i.inputValue)?"":i;e||(o=!1,t.setSearchResult([],t.timeIndex)),t.setState({inputActive:e,isShowList:o,inputCursor:i.length||0}),n!==e&&e&&(t.updateActiveTime=new Date)},t.inputValueChange=function(){t.setState({inputValue:0<arguments.length&&void 0!==arguments[0]?arguments[0]:""})},t.getHotSearch=c()(s.a.mark((function e(){var o,i,a;return s.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((o=void 0===(o=((o=(o=t.props.cloudShoppingCart).shop)||{}).id)?0:o)&&t.shopId!==o)return e.next=6,Object(v.h)({shopId:o});e.next=10;break;case 6:i=(a=(a=e.sent)||{}).code,a=void 0===(a=a.data)?[]:a,t.shopId=o,0===i&&t.setState(a.length?{hotSeachList:a}:{hotSeachList:[]});case 10:case"end":return e.stop()}}),e,n)}))),t.clearSearchResult=function(){t.setState({searchList:[]})},t.componentEventCallback=function(e){1===e&&t.clickCancel()},t.setSearchResult=function(e,n,o){t.timeIndex===n&&t.setState({searchList:t.sortSearchResult(e,o)})},t.matchProductInfo=function(e){var n,o,i=[],s=((s=t.props.products).forEach((function(t){t=void 0===(t=t.data)?[]:t,i.push.apply(i,a()(t))})),i.find((function(t){return t.id===e})));if(s)return n=s.discount_price,o=s.price,s=s.is_enable,{discountPrice:n||void 0,price:o,hasStock:Boolean(s),productId:e}},t.sortSearchResult=function(t,e){var n=[],o={};return t&&t.length&&(e&&e.length&&e.split("").forEach((function(t){" "!==t&&(o[t]=1)})),t.forEach((function(t){var e=[],a=((a=void 0===(a=t.product_name)?"":a)&&a.length&&a.split("").forEach((function(t,n){var i=0,a=(" "!==t&&o[t]&&(i=1),e[e.length-1]||null),s=!1;a&&i===a.type&&(e[e.length-1].value+=t,s=!0),s||e.push({type:i,value:t,id:n,update_time:""})})),i()({},t,{splitString:e}));n.push(a)}))),n},t.setGioSearchView=function(e){var n=void 0===(n=t.gioFrequency.searchView)?0:n;void 0!==(e=(e.user||{}).isShowSearch)&&e&&0===n&&(t.gioFrequency=i()({},t.gioFrequency,{searchView:n+1||1}))},t.getDefaultSearchShop=function(e){var n=t.state.inputValue;void 0!==n&&n||(n=void 0===(n=e.product_id)?"0":n,e=e.product_name,t.$searchRef.current&&t.$searchRef.current.insertSearchHistory&&t.$searchRef.current.insertSearchHistory({product_id:n,product_name:void 0===e?"":e,data_type:1}),Object(b.i)({productId:Number(n),onSuccess:t.clickSearchItemSuccess(Number(n)),onError:function(){}}))},t.clickSearchItemSuccess=function(e){return function(){t.props.onProductPositioning(e),t.componentEventCallback(1)}},t.customComponents=["SearchLists"],p()(t,e)}S=d.Component,u()(x,S),e()(x,[{key:"_constructor",value:function(t){var e,n=this;h()(x.prototype.__proto__||Object.getPrototypeOf(x.prototype),"_constructor",this).call(this,t),this.timeIndex=0,this.shopId=0,this.gioFrequency={searchView:0},this.$searchRef=Object(d.createRef)(),this.getSearchResult=Object(y.c)((e=c()(s.a.mark((function t(e){var o,i,a,c;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=(a=n.props.cloudShoppingCart).shop,a=a.grouponDateDay,(i=void 0===(i=i.id)?0:i)&&e)return n.timeIndex+=1,o=n.timeIndex,t.next=8,Object(m.l)({shopId:i,productName:e,appointmentDate:a});t.next=11;break;case 8:c=void 0===(c=(i=t.sent).data)?[]:c,0===(void 0===(a=i.code)?null:a)&&(n.setSearchResult(c,o,e),n.setState({isShowList:!0}));case 11:case"end":return t.stop()}}),t,n)}))),function(t){return e.apply(this,arguments)}),800),this.state={inputActive:!1,isShowList:!1,inputValue:"",inputCursor:0,searchList:[],hotSeachList:[]},this.$$refs=new f.a.RefsArray}},{key:"componentWillMount",value:function(){this.inputStatusChange(!0),this.getHotSearch()}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(e=Object(d.genCompid)(e+"$compid__2592"),(e=o()(e,2))[0]),i=(e=e[1],void 0!==(i=(f=this.__state).inputActive)&&i),a=void 0!==(a=f.isShowList)&&a,s=void 0===(s=f.inputValue)?"":s,c=void 0===(c=f.searchList)?[]:c,r=void 0===(f=f.hotSeachList)?[]:f,u=(f=this.__props).products,p=(f.shoppingBagStore||{}).shopMonetaryUnit,h=(f.cloudShoppingCart||{}).takeoutAddress,l=r&&r[0]&&r[0].product_name?r[0].product_name:"",f=_.a.getLang(f=f.user.lang,"index").index_search_button_cancel,g={top:((void 0===(g=(C.a.getSysInfo()||{}||{}).statusBarHeight)?80:g)+42||80)+"px"};return g=Object(d.internal_inline_style)(g),this.$AF0=function(){t.getDefaultSearchShop(r&&r[0])},d.propsManager.set({products:u,active:i,inputValue:s,searchList:c,hotSeachList:r,componentEventCallback:this.componentEventCallback,onProductPositioning:this.__props.onProductPositioning,shopMonetaryUnit:p,isShowList:a,takeoutAddress:h},e,n),this.$$refs.pushRefs([{type:"component",id:"bifdz",refName:"",fn:this.$searchRef}]),Object.assign(this.__state,{anonymousState__temp:g,$compid__2592:e,cdn:w,placeholderValue:l,index_search_button_cancel:f}),this.__state}},{key:"$AF0",value:function(t){}}]),S=u=x,u.$$events=["onInputChangesss","$AF0","clearInputValue","clickCancel"],u.$$componentPath="pages/group_meal/_group_meal/search/index",e=S,e=Object(l.a)([Object(g.inject)("shoppingBagStore","user","cloudShoppingCart"),g.observer],e),Component(n(0).default.createComponent(e))},909:function(t,e,n){t.exports=n.p+"pages/group_meal/_group_meal/search/index.wxml"}},[[3918,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/search/index.js");
 		__wxRoute = 'pages/group_meal/_group_meal/search/search_list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/search/search_list.js';	define("pages/group_meal/_group_meal/search/search_list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[337],{2496:function(t,e,o){o(910)},2497:function(t,e,o){},3919:function(t,e,o){o.r(e),o(2496),e=o(1);var r,a=o.n(e),n=(e=o(16),o.n(e)),i=(e=o(2),o.n(e)),c=(e=o(8),o.n(e)),s=(e=o(27),o.n(e)),p=(e=o(5),o.n(e)),u=(e=o(6),e=o.n(e),o(3)),l=o.n(u),_=(u=o(9),o.n(u)),d=(u=o(7),u=o.n(u),o(0)),h=o.n(d),m=o(4),g=o(12),y=o(32),S=o(10),f=o(11),v=o(19),$=(o(2497),o(30));function b(){var t,e,o=this;p()(this,b);for(var r,a=arguments.length,u=Array(a),_=0;_<a;_++)u[_]=arguments[_];return(e=t=l()(this,(e=b.__proto__||Object.getPrototypeOf(b)).call.apply(e,[this].concat(u)))).$usedState=["anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","loopArray920","loopArray921","loopArray922","$compid__2591","isShowSearchResult","cdn","history","hotSeachList","searchList","langObj","shopMonetaryUnit","anonymousState__temp14","anonymousState__temp15","searchRecord","active","inputValue","isShowList","products","componentEventCallback"],t.clickSearchItem=function(e){return function(o){var r=void 0===(r=e.product_id)?0:r;t.insertSearchHistory(e),$.a.getInstance().events.trigger(m.f.showSelectSpecEvent,{productId:Number(r),onSuccess:t.clickSearchItemSuccess(Number(r)),onError:function(){t.clickSearchItemError()}})}},t.getNameProduct=function(e){if(e){var o,r,a,n=[],i=((i=t.props.products).forEach((function(t){t=void 0===(t=t.data)?[]:t,n.push.apply(n,s()(t))})),n.find((function(t){return t.name===e})));if(i)return o=i.discount_price,r=i.price,a=i.is_enable,i=i.id,{discountPrice:o||void 0,price:r,hasStock:Boolean(a),productId:i}}},t.clickSearchItemSuccess=function(e){return function(){var o=(o=t.props).componentEventCallback;t.props.onProductPositioning(e),o(1)}},t.clickSearchItemError=function(){g.a.showToast({title:S.a.getLang("","index").index_search_no_goods,icon:"none",mask:!0})},t.clickHistorySearchLabel=function(e){var o,r=(void 0===(r=(t.state.searchRecord||{}).history)?[]:r).filter((function(t){return t.id===e}))[0]||{};t.clickSearchItem({product_id:""+(o=r.data||{}).productId,product_name:r.name,data_type:void 0===(o=o.dateType)?1:o})()},t.onClickHotSearchLabel=function(e){var o;e&&t.clickSearchItem({product_id:void 0===(o=e.product_id)?"0":o,product_name:void 0===(o=e.product_name)?"":o,data_type:1})()},t.getSearchRecord=c()(i.a.mark((function e(){var r;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=t.state.searchRecord,t.isGetStorageSearch)return e.abrupt("return",r);e.next=5;break;case 5:return e.next=7,Object(y.a)(m.c.localStorageKeys.searchRecord);case 7:return t.setState({searchRecord:r=e.sent}),t.isGetStorageSearch=!0,e.abrupt("return",r);case 11:case"end":return e.stop()}}),e,o)}))),t.insertSearchHistory=(r=c()(i.a.mark((function e(r){var a,c,p,u,l,_;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getSearchRecord();case 2:c=void 0===(c=(_=r||{}).data_type)?1:c,p=_.product_name,u=_.product_id,l=[],(_=void 0===(_=((a=e.sent)||{}).history)?[]:_).length&&(l=_.filter((function(t){return u!==""+(t.data||{}).productId&&p!==t.name}))),_=[{type:1,name:p,id:u+p,data:{dateType:c,productId:u}}].concat(s()(l)).slice(0,20),t.setSearchRecord(n()({},a,{history:_}));case 10:case"end":return e.stop()}}),e,o)}))),function(t){return r.apply(this,arguments)}),t.setSearchRecord=function(e){t.setState({searchRecord:e}),Object(y.c)(m.c.localStorageKeys.searchRecord,e)},t.onClickClearHistory=function(){var e=t.state.searchRecord;t.setSearchRecord(n()({},e,{history:[]}))},t.$AF0Map={},t.$AF1Map={},t.customComponents=["BottomLine"],l()(t,e)}r=d.Component,u()(b,r),e()(b,[{key:"_constructor",value:function(t){_()(b.prototype.__proto__||Object.getPrototypeOf(b.prototype),"_constructor",this).call(this,t),this.gioFrequency={isSetHistoryView:0},this.state={searchRecord:{history:[]}},this.$$refs=new h.a.RefsArray}},{key:"componentWillMount",value:function(){this.getSearchRecord()}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=(e=Object(d.genCompid)(e+"$compid__2591"),(e=a()(e,2))[0]),r=(e=e[1],m.c.hosts.cdn),n=void 0===(n=(u=this.__props).inputValue)?"":n,i=void 0===(c=u.searchList)?[]:c,c=u.shopMonetaryUnit,s=void 0!==(s=u.isShowList)&&s,p=void 0===(u=u.hotSeachList)?[]:u,u=void 0===(u=(this.__state.searchRecord||{}).history)?[]:u,l=S.a.getLang("","index"),_=""!==n&&s,h=(n=Object(v.m)(124,"px",!0)+"px",s={marginTop:-200},Object(f.c)("/img/index/search_default_n.png")),g=Boolean(u[0]),y=Boolean(p[0]),$=Boolean(u),b=Boolean(p),k=g?u.map((function(t,e){var o=(t={$original:Object(d.internal_get_original)(t)}).$original;return{h_id:o.id,h_name:o.name,$original:t.$original}})):[],A=y?p.map((function(e,o){var r=(a=(e={$original:Object(d.internal_get_original)(e)}).$original).product_id,a=a.product_name,n=!Boolean(p)||_?null:r+a;return t.$AF0Map[o="bifbz"+o]=function(){return t.onClickHotSearchLabel(e.$original)},{hot_productId:r,hot_productName:a,$LS__temp2:n,_$indexKey:o,$original:e.$original}})):[],x=0<i.length?i.map((function(e,o){var r=void 0===(r=(s=(e={$original:Object(d.internal_get_original)(e)}).$original||{}).product_id)?0:r,a=void 0===(a=s.splitString)?[]:a,n=void 0===(n=s.images)?[]:n,c=void 0===(c=s.name_image)?"":c,s=void 0===(s=s.product_price)?"":s,p=i&&0<i.length?r+"_"+o:null,u=(t.$AF1Map[o="bifcz"+o]=t.clickSearchItem(e.$original),Boolean(c)),l=0<i.length?a.map((function(t,o){var r;return{type:(r=(t={$original:Object(d.internal_get_original)(t)}).$original).type,value:void 0===(r=r.value)?"":r,product_id:e.product_id,splitString:e.splitString,images:e.images,name_image:e.name_image,product_price:e.product_price,$LS__temp6:o=i&&0<i.length?"search-list-"+o:null,$original:t.$original}})):[];return{product_id:r,splitString:a,images:n,name_image:c,product_price:s,$LS__temp4:p,_$indexKey2:o,$LS__temp13:u,$AC__137:l,$original:e.$original}})):[];return!_||0<i.length||d.propsManager.set({height:n,imageStyle:s,src:h,content:l.index_search_no_goods},e,o),Object.assign(this.__state,{anonymousState__temp7:n,anonymousState__temp8:s,anonymousState__temp9:h,anonymousState__temp10:g,anonymousState__temp11:y,loopArray920:k,loopArray921:A,loopArray922:x,$compid__2591:e,isShowSearchResult:_,cdn:r,history:u,hotSeachList:p,searchList:i,langObj:l,shopMonetaryUnit:c,anonymousState__temp14:$,anonymousState__temp15:b}),this.__state}},{key:"$AF0",value:function(t){for(var e,o=arguments.length,r=Array(1<o?o-1:0),a=1;a<o;a++)r[a-1]=arguments[a];return this.$AF0Map[t]&&(e=this.$AF0Map)[t].apply(e,r)}},{key:"$AF1",value:function(t){for(var e,o=arguments.length,r=Array(1<o?o-1:0),a=1;a<o;a++)r[a-1]=arguments[a];return this.$AF1Map[t]&&(e=this.$AF1Map)[t].apply(e,r)}}]),r=u=b,u.$$events=["onClickClearHistory","clickHistorySearchLabel","$AF0","$AF1"],u.$$componentPath="pages/group_meal/_group_meal/search/search_list",e=r,Component(o(0).default.createComponent(e))},910:function(t,e,o){t.exports=o.p+"pages/group_meal/_group_meal/search/search_list.wxml"}},[[3919,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/search/search_list.js");
 		__wxRoute = 'pages/group_meal/_group_meal/shop_info_pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/shop_info_pop/index.js';	define("pages/group_meal/_group_meal/shop_info_pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[338],{2500:function(t,o,e){e(912)},2501:function(t,o,e){},3921:function(t,o,e){e.r(o),e(2500),o=e(5);var n=e.n(o),a=(o=e(6),o=e.n(o),e(3)),s=e.n(a),p=(a=e(9),e.n(a)),_=(a=e(7),a=e.n(a),e(15)),i=e(0),r=e.n(i),u=e(20),c=e(10),h=e(4),m=e(85),l=(e(2501),h.c.hosts.cdn);function f(){var t,o;n()(this,f);for(var e=arguments.length,a=Array(e),p=0;p<e;p++)a[p]=arguments[p];return(o=t=s()(this,(t=f.__proto__||Object.getPrototypeOf(f)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","showShopInfoPop","cdn","langObj","user","cloudShoppingCart"],t.customComponents=[],s()(t,o)}h=i.Component,a()(f,h),o()(f,[{key:"_constructor",value:function(t){p()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).call(this,t),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props.cloudShoppingCart,o=t.showShopInfoPop,e=(h=t.shop).city,n=h.district,a=h.address,s=h.contact_phone,p=void 0===(p=h.business_time_list)?[]:p,_=h.support_takeaway,i="156"===(i=h.country_code),r=c.a.getLang(void 0===(r=(r=this.__props.user).lang)?"":r,"index"),u=(h=Object(m.c)(h)).selfBusinessTime,h=h.takeawayBusinessTime;return(p||[]).forEach((function(t){})),this.$AF0=function(){return t.showShopInfoPop=!1},this.$AF1=function(){return t.showShopInfoPop=!1},p=c.a.template(r.index_shop_address,{shop_address:i?""+e+n+a:""+a}),i=c.a.template(r.index_shop_telephone,{contact_phone:s}),e=c.a.template(r.index_shop_open_time,{open_time:u.join("，")}),n=Boolean(_)?c.a.template(r.index_shop_takeaway_open_time,{open_time:h.join("，")}):null,a=Boolean(_),Object.assign(this.__state,{anonymousState__temp:p,anonymousState__temp2:i,anonymousState__temp3:e,anonymousState__temp4:n,anonymousState__temp5:a,showShopInfoPop:o,cdn:l,langObj:r}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),a=i=f,i.$$events=["$AF0","$AF1"],i.$$componentPath="pages/group_meal/_group_meal/shop_info_pop/index",h=a,h=Object(_.a)([Object(u.inject)("user","cloudShoppingCart"),u.observer],h),Component(e(0).default.createComponent(h))},912:function(t,o,e){t.exports=e.p+"pages/group_meal/_group_meal/shop_info_pop/index.wxml"}},[[3921,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/shop_info_pop/index.js");
 		__wxRoute = 'pages/group_meal/_group_meal/shop_state/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/shop_state/index.js';	define("pages/group_meal/_group_meal/shop_state/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[339],{2502:function(t,o,e){e(913)},2503:function(t,o,e){},3922:function(t,o,e){e.r(o),e(2502),o=e(5);var p=e.n(o),n=(o=e(6),o=e.n(o),e(3)),s=e.n(n),a=(n=e(9),e.n(n)),r=(n=e(7),n=e.n(n),e(15)),i=e(0),c=e.n(i),h=e(20),u=e(18),_=e(28),l=e(4),S=(e(2503),l.c.hosts.cdn),d=l.c.routes,g=_.a.checkIsIPhoneXSeries;function f(){var t,o;p()(this,f);for(var e=arguments.length,n=Array(e),a=0;a<e;a++)n[a]=arguments[a];return(o=t=s()(this,(o=f.__proto__||Object.getPrototypeOf(f)).call.apply(o,[this].concat(n)))).$usedState=["id","isShopStockIsTight","isShopSupportAppointment","openDefaultShop","isVR","cdn","tipText","cloudShoppingCart"],t.handleShopNameClick=function(){var o=t.props.cloudShoppingCart.takeoutAddress;u.b.to(o?d.chooseTakeawayStore+"?isGroupMeal=true":d.groupSelectShop)},t.customComponents=[],s()(t,o)}l=i.Component,n()(f,l),o()(f,[{key:"_constructor",value:function(){a()(f.prototype.__proto__||Object.getPrototypeOf(f.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props.cloudShoppingCart,o=t.isShopStockIsTight,e=t.isShopSupportAppointment,p="";return e?o&&(p="门店可预约商品数量不足"):p="门店当日暂不支持阿喜团餐服务",Object.assign(this.__state,{id:t.shop.id,isShopStockIsTight:o,isShopSupportAppointment:e,openDefaultShop:t.openDefaultShop,isVR:g,cdn:S,tipText:p}),this.__state}}]),i=_=f,_.$$events=["handleShopNameClick"],_.$$componentPath="pages/group_meal/_group_meal/shop_state/index",n=i,n=Object(r.a)([Object(h.inject)("user","cloudShoppingCart"),h.observer],n),Component(e(0).default.createComponent(n))},913:function(t,o,e){t.exports=e.p+"pages/group_meal/_group_meal/shop_state/index.wxml"}},[[3922,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/shop_state/index.js");
 		__wxRoute = 'pages/group_meal/_group_meal/shopping_bag/heytea_item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/shopping_bag/heytea_item.js';	define("pages/group_meal/_group_meal/shopping_bag/heytea_item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[340],{2566:function(t,e,n){n(945)},2567:function(t,e,n){},3955:function(t,e,n){n.r(e),n(2566),e=n(1);var o=n.n(e),a=(e=n(5),n.n(e)),r=(e=n(6),e=n.n(e),n(3)),i=n.n(r),c=(r=n(9),n.n(r)),p=(r=n(7),r=n.n(r),n(15)),u=n(0),d=n.n(u),s=n(20),m=n(4),l=(n(2567),m.c.hosts.cdn);function h(){var t,e;a()(this,h);for(var n=arguments.length,o=Array(n),r=0;r<n;r++)o[r]=arguments[r];return(e=t=i()(this,(e=h.__proto__||Object.getPrototypeOf(h)).call.apply(e,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","$compid__2545","teaSelectImg","productImageUrl","productNameIconUrl","showTrademark","cdn","attrCls","type","productName","attrs","shopMonetaryUnit","currentItemPrice","data","cloudShoppingCart"],t.handleEditCartItem=function(e){var n,o=void 0===(o=((o=(n=t.props||{}).cloudShoppingCart)||{}).modifyShoppingCartAction)?function(){return null}:o,a=(n=n.data).quantity;a-e!=0&&o({optionFrom:0,editType:0<a-e?-1:1,cartItem:{uniqueNo:n.uniqueNo,productId:n.productId,quantity:e}})},t.handleItemAdd=function(e){t.handleEditCartItem(e)},t.handleItemMinus=function(e){t.handleEditCartItem(e)},t.handleBlurInput=function(e){t.handleEditCartItem(e)},t.handleClickSelect=function(){var e=t.props,n=e.data;(0,e.cloudShoppingCart.switchSelectAction)({isChoosed:!n.isChoosed,productId:n.productId,uniqueNo:n.uniqueNo})},t.customComponents=["AdderSubtracter"],i()(t,e)}m=u.Component,r()(h,m),e()(h,[{key:"_constructor",value:function(t){c()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,t),this.$$refs=new d.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(u.genCompid)(t+"$compid__2545"),(t=o()(t,2))[0]),n=(t=t[1],(r=this.__props).data),a=(r=r.cloudShoppingCart).shopMonetaryUnit,r=r.isCanAddPurchase,i=(n=n||{}).isChoosed,c=n.productImageUrl,p=n.productNameIconUrl,d=void 0===(d=n.quantity)?0:d,s=n.productName,m=void 0!==(m=n.showTrademark)&&m,h=n.type,_=n.desc,g=n.originPrice,y=(_=1===h?void 0===_?"":_:function(t){var e;return t?(e="",(e=0<t.length?t.filter((function(t){return 1!==t.type})).reduce((function(t,e){return t+","+(void 0===(e=e.name)?"":e)}),""):e)&&e.slice(1)):""}(n.materials),n=l+(i?"/img/common/round-black-selected.png":"/img/common/round-white-unselected.png"),i="c-shopping-cart-detail-item-lft-attrs"+(0===_.length?" c-shopping-cart-detail-item-lft-attrs-hidden":""),1!==h?l+"/img/common/round_add_normal.png":null),I=1!==h?l+"/img/common/round_minus.png":null;return r=1!==h?!r:null,1!==h&&u.propsManager.set({addImg:y,minusImg:I,count:d,isShowInputTip:!1,invalid:r,onAddAction:this.handleItemAdd,onMinusAction:this.handleItemMinus,onBlurAction:this.handleBlurInput},t,e),Object.assign(this.__state,{anonymousState__temp:y,anonymousState__temp2:I,anonymousState__temp3:r,$compid__2545:t,teaSelectImg:n,productImageUrl:c,productNameIconUrl:p,showTrademark:m,cdn:l,attrCls:i,type:h,productName:s,attrs:_,shopMonetaryUnit:a,currentItemPrice:g}),this.__state}}]),m=r=h,r.$$events=["handleClickSelect"],r.$$componentPath="pages/group_meal/_group_meal/shopping_bag/heytea_item",e=m,e=Object(p.a)([Object(s.inject)("user","cloudShoppingCart"),s.observer],e),Component(n(0).default.createComponent(e))},945:function(t,e,n){t.exports=n.p+"pages/group_meal/_group_meal/shopping_bag/heytea_item.wxml"}},[[3955,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/shopping_bag/heytea_item.js");
 		__wxRoute = 'pages/group_meal/_group_meal/shopping_bag/shopping_bag_base';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/shopping_bag/shopping_bag_base.js';	define("pages/group_meal/_group_meal/shopping_bag/shopping_bag_base.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[341],{2518:function(t,o,e){e(921)},2519:function(t,o,e){},3930:function(t,o,e){e.r(o),e(2518),o=e(16);var n=e.n(o),i=(o=e(1),e.n(o)),a=(o=e(5),e.n(o)),p=(o=e(6),o=e.n(o),e(3)),s=e.n(p),r=(p=e(9),e.n(p)),u=(p=e(7),p=e.n(p),e(15)),g=e(0),h=e.n(g),c=e(20),m=e(18),_=e(22),l=e(10),d=e(14),C=e(4),y=(e(2519),C.c.hosts.cdn);function b(){var t,o;a()(this,b);for(var e=arguments.length,n=Array(e),i=0;i<e;i++)n[i]=arguments[i];return(o=t=s()(this,(o=b.__proto__||Object.getPrototypeOf(b)).call.apply(o,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","$compid__2581","$compid__2582","showCartDetail","cdn","shoppingBagTotalCount","isMeetConditions","deliveryOriginPrice","takeoutAddress","settBtnCss","shopMonetaryUnit","shoppingBagTotalPrice","minTeaCupNum","minFreshNum","btnText","cloudShoppingCart","user","isCartPage"],t.handleSettlementClick=function(o){return function(){t.props.cloudShoppingCart.isAsyncCart||o&&m.b.to(_.a.groupSettlement)}},t.handleGoShoppingCart=function(){m.b.to(_.a.groupCartShopping)},t.customComponents=["AnimatedView","AdapterXrEmpty"],s()(t,o)}C=g.Component,p()(b,C),o()(b,[{key:"_constructor",value:function(){r()(b.prototype.__proto__||Object.getPrototypeOf(b.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new h.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,o=Object(g.genCompid)(t+"$compid__2581"),e=(o=i()(o,2))[0],a=(o=o[1],t=Object(g.genCompid)(t+"$compid__2582"),(t=i()(t,2))[0]),p=(t=t[1],this.__props.cloudShoppingCart),s=(r=this.__props).user,r=r.isCartPage,u=p.shoppingBagTotalPrice,h=p.shopMonetaryUnit,c=p.isShopStockIsTight,m=p.isShopSupportAppointment,_=p.shoppingBagTotalCount,C=p.takeoutAddress,b=p.shoppingCartList,f=void 0===(f=(A=p.shoppingCartResult||{}).freshCount)?0:f,S=void 0===(S=A.teaCount)?0:S,v=void 0===(v=A.deliveryOriginPrice)?0:v,$="number"==typeof($=void 0===($=A.minTeaCupNum)?50:$)?$:50,A="number"==typeof(A=void 0===(A=A.minFreshNum)?100:A)?A:100,x=(l.a.getLang(s=(s=void 0===s?d.a:s).lang,"index"),(s=r)?"选好了("+_+")":"选好了");return r=r&&b&&0<b.length||!c&&m&&b&&0<b.length,m="shopping-bag-base-right "+(!(c=100<=f||$<=S)&&" shopping-bag-base-right-opacity"),b={name:"zoomBoxA",duration:200},f=n()({},{boxShadow:"0px 0px 24px 0px rgba(0, 0, 0, 0.1)"},{display:"flex",flexDirection:"column",width:"100%",position:"absolute",left:0,zIndex:261,backgroundColor:"#FEFFFA"}),S={bottom:{timing:"ease",value:r?0:-216,duration:200}},this.$AF0=function(){return p.showCartDetail=!1},this.$AF1=this.handleSettlementClick(c),g.propsManager.set({animate:b,className:"shopping-bag-view",style:f,transition:S},o,e),g.propsManager.set({isOnlyEmpty:!0,color:"#FEFFFA"},t,a),Object.assign(this.__state,{anonymousState__temp:b,anonymousState__temp2:f,anonymousState__temp3:S,$compid__2581:o,$compid__2582:t,showCartDetail:s,cdn:y,shoppingBagTotalCount:_,isMeetConditions:c,deliveryOriginPrice:v,takeoutAddress:C,settBtnCss:m,shopMonetaryUnit:h,shoppingBagTotalPrice:u,minTeaCupNum:$,minFreshNum:A,btnText:x}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),C=p=b,p.$$events=["handleGoShoppingCart","$AF0","$AF1"],p.$$componentPath="pages/group_meal/_group_meal/shopping_bag/shopping_bag_base",o=C,o=Object(u.a)([Object(c.inject)("user","cloudShoppingCart"),c.observer],o),Component(e(0).default.createComponent(o))},921:function(t,o,e){t.exports=e.p+"pages/group_meal/_group_meal/shopping_bag/shopping_bag_base.wxml"}},[[3930,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/shopping_bag/shopping_bag_base.js");
 		__wxRoute = 'pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail.js';	define("pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[342],{2564:function(t,e,o){o(944)},2565:function(t,e,o){},3954:function(t,e,o){o.r(e),o(2564),e=o(16);var n=o.n(e),a=(e=o(1),o.n(e)),i=(e=o(5),o.n(e)),r=(e=o(6),e=o.n(e),o(3)),s=o.n(r),p=(r=o(9),o.n(r)),l=(r=o(7),r=o.n(r),o(15)),c=o(0),g=o.n(c),u=o(20),h=o(28),_=o(14),d=o(12),m=o(74),f=o(4),C=o(10),v=(o(2565),h.a.checkIsIPhoneXSeries),y=($=h.a.getSysInfo()||{}).statusBarHeight,$=$.screenHeight,b=(v=h.a.setScreenViewHeight(v?190:122,"rpx",!1),h.a.unitPxToRpx($),{height:v+"px"}),S={height:(h=44+y)+"px",paddingTop:y+"px"},k=f.c.hosts.cdn;function A(){var t,e;i()(this,A);for(var o=arguments.length,n=Array(o),a=0;a<o;a++)n[a]=arguments[a];return(e=t=s()(this,(e=A.__proto__||Object.getPrototypeOf(A)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp2","anonymousState__temp3","loopArray894","$compid__2547","anonymousState__temp","cdn","hasCartList","selectedAllImg","shoppingCartList","tea_surplus_stock","fresh_surplus_stock","langObj","cloudShoppingCart","user"],t.onClickAllOrder=function(){var e;(0,(e=(void 0===(e=t.props.cloudShoppingCart)?m.a:e)||{}).switchAllSelectAction)(!(void 0!==(e=(e.shoppingCartResult||{}).isChoosedAll)&&e))},t.onClickClearCart=function(){var e,o=(e=t.props).user,n=(void 0===(e=e.cloudShoppingCart)?m.a:e).clearShoppingCartAction;o=C.a.getLang(e=(o=void 0===o?_.a:o).lang,"index"),!1===t.showClearShippingBagFlag&&(t.showClearShippingBagFlag=!0,d.a.showModal({title:"",content:o.index_clear_shopping_cart+"?",cancelText:o.common_cancel,confirmText:o.common_confirm,confirmColor:"#DBA871",onCancelPress:function(){t.showClearShippingBagFlag=!1},onConfirmPress:function(){t.showClearShippingBagFlag=!1,n()}}))},t.handleTouchMove=function(t){t.preventDefault(),t.stopPropagation()},t.customComponents=["HeaderCustomWrapper","HeyteaItem"],s()(t,e)}$=c.Component,r()(A,$),e()(A,[{key:"_constructor",value:function(t){p()(A.prototype.__proto__||Object.getPrototypeOf(A.prototype),"_constructor",this).call(this,t),this.showClearShippingBagFlag=!1,this.$$refs=new g.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=Object(c.genCompid)(t+"$compid__2547"),o=(e=a()(e,2))[0],i=(e=e[1],void 0===(i=(p=void 0===(p=(l=this.__props).cloudShoppingCart)?m.a:p).shoppingCartList)?[]:i),r=void 0===(r=(s=p.shop||{}).fresh_surplus_stock)?0:r,s=void 0===(s=s.tea_surplus_stock)?0:s,p=(p.shoppingCartResult||{}).isChoosedAll,l=C.a.getLang(l=(l=void 0===(l=l.user)?_.a:l).lang,"index"),u=i&&0<i.length,h=(p=k+(p?"/img/common/round-black-selected.png":"/img/common/round-white-unselected.png"),this._createHeaderLeftData(t+"bibgzzzzzz")()),d=Object(c.internal_inline_style)(n()({},b,{position:"absolute",display:"flex",left:0,top:0,width:"100%",zIndex:260})),f=Object(c.internal_inline_style)({height:"calc(100vh - "+S.height+")"}),v=(this.$AF0=function(){return g.a.navigateBack()},u?i.map((function(e,o){e={$original:Object(c.internal_get_original)(e)};var n=u?e.$original.uniqueNo+e.$original.sort+e.$original.productId:null,i=(o=Object(c.genCompid)(t+"bibhzzzzzz"+o,!0),(o=a()(o,2))[0]);return o=o[1],u&&c.propsManager.set({data:e.$original},o,i),{$LS__temp5:n,$compid__2546:o,$original:e.$original}})):[]);return c.propsManager.set({customHeaderStyle:S,title:"购物袋"},e,o),Object.assign(this.__state,{anonymousState__temp2:d,anonymousState__temp3:f,loopArray894:v,$compid__2547:e,anonymousState__temp:h,cdn:k,hasCartList:u,selectedAllImg:p,shoppingCartList:i,tea_surplus_stock:s,fresh_surplus_stock:r,langObj:l}),this.__state}},{key:"_createHeaderLeftData",value:function(t){var e=this;return function(){return e.$AF1=function(){return g.a.navigateBack()},{cdn:k}}}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),h=v=A,v.$$events=["onClickAllOrder","handleTouchMove","onClickClearCart","$AF0","$AF1"],v.$$componentPath="pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail",y=h,y=Object(l.a)([Object(u.inject)("user","cloudShoppingCart"),u.observer],y),Component(o(0).default.createComponent(y))},944:function(t,e,o){t.exports=o.p+"pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail.wxml"}},[[3954,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/_group_meal/shopping_bag/shopping_bag_detail.js");
 		__wxRoute = 'pages/group_meal/activity/_appointment_modal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/activity/_appointment_modal/index.js';	define("pages/group_meal/activity/_appointment_modal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[343],{2528:function(t,e,n){n(926)},2529:function(t,e,n){},3935:function(t,e,n){n.r(e),n(2528),e=n(2);var a,o=n.n(e),i=(e=n(8),n.n(e)),r=(e=n(16),n.n(e)),c=(e=n(1),n.n(e)),s=(e=n(5),n.n(e)),u=(e=n(6),e=n.n(e),n(3)),p=n.n(u),l=(u=n(9),n.n(u)),d=(u=n(7),u=n.n(u),n(0)),_=n.n(d),h=n(99),f=n(46),m=n(12),g=n(10),y=n(14),$=n(18),b=n(22),v=n(11),A=n(74);function k(){var t,e;s()(this,k);for(var n=arguments.length,a=Array(n),o=0;o<n;o++)a[o]=arguments[o];return(e=t=p()(this,(t=k.__proto__||Object.getPrototypeOf(k)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","state","loopArray925","loopArray926","$compid__2595"],t.customComponents=["SheetModal","SafeBottomView"],p()(t,e)}n(2529),a=_.a.Component,u()(k,a),e()(k,[{key:"_constructor",value:function(t){l()(k.prototype.__proto__||Object.getPrototypeOf(k.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){var t,e,n=this,a=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),s=(a=Object(d.genCompid)(a+"$compid__2595"),(a=c()(a,2))[0]),u=(a=a[1],(l=this.__props).visible),p=l.onClose,l=Object(d.useReducer)((function(t,e){return r()({},t,e)}),{chooseIndex:"left",days:[],times:[],pickerSelected:[0,0]}),_=(l=c()(l,2))[0],k=l[1],F=Object(d.useRef)(new Map),x=Object(d.useRef)(),w=(t=i()(o.a.mark((function t(){var e,a;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,Object(h.i)();case 3:0===(a=t.sent).code&&a.data&&(x.current=a.data,e=[],a.data.forEach((function(t){var n=t.calendar+"("+t.week+")",a=[];t.dayTimeVO.forEach((function(t){a.push(t.startAt+"-"+t.endAt)})),F.current.set(n,a),e.push(n)})),a=F.current.get(e[0]),k({days:e,times:a=a||[]})),t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0);case 10:case"end":return t.stop()}}),t,n,[[0,7]])}))),function(){return t.apply(this,arguments)}),O=(l=function(t){var e=F.current.get(_.days[(t=void 0===(t=t.detail.value)?[0,0]:t)[0]]);k({pickerSelected:t,times:e||[]})},e=i()(o.a.mark((function t(){var e,a,i;return o.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(x.current)return p&&p(),e=_.times[_.pickerSelected[1]],i=(a=x.current[_.pickerSelected[0]]).year+"-"+(a.month<10?"0"+a.month:a.month)+"-"+(a.day<10?"0"+a.day:a.day),A.a.grouponDateWeek=_.days[_.pickerSelected[0]],A.a.grouponDateDay=i,A.a.grouponDateTime=e,m.a.showLoading({title:g.a.getLang(y.a.lang,"group_meal").common_loading}),t.prev=10,t.next=13,Object(h.a)(i);t.next=31;break;case 13:if(404003===t.sent.code)return m.a.showToast({title:"可预约时间发生变化，请重新选择"}),w(),t.abrupt("return");t.next=18;break;case 18:t.next=24;break;case 20:return t.prev=20,t.t0=t.catch(10),m.a.hideLoading(),t.abrupt("return");case 24:if("right"===_.chooseIndex)return m.a.hideLoading(),S(),t.abrupt("return");t.next=28;break;case 28:Object(f.b)().then((function(t){if(!t||!t.latitude||!t.longitude)throw new Error("no location");Object(h.h)({grouponDate:i,location:t.longitude+","+t.latitude}).then((function(e){var n;m.a.hideLoading(),0===e.code&&e.data?(n=e.data.id,A.a.shop=e.data,j({latitude:t.latitude,longitude:t.longitude},n)):m.a.showToast({title:"预约时间内暂无可下单门店，如需下单请联系客服"})})).catch((function(){m.a.showToast({title:"无法获取到最近门店",icon:"none"})}))})).catch((function(){m.a.hideLoading(),j()})),t.next=32;break;case 31:m.a.showToast({title:"请选择预约时间",icon:"none"});case 32:case"end":return t.stop()}}),t,n,[[10,20]])}))),function(){return e.apply(this,arguments)}),j=function(t,e){var n="";t&&(n+="&longitude="+t.longitude+"&latitude="+t.latitude),e&&(n+="&shopId="+e),n=n&&"?"+n,A.a.takeoutAddress=null,$.b.to(b.a.groupMealIndex+n)},S=function(){$.b.to(b.a.shoppingAddress+"?isGroupMeal=true")},L=(Object(d.useEffect)((function(){w()}),[]),this.$AF0=function(){p&&p()},this.$AF1=function(t){t.stopPropagation()},this.$AF2=function(t){t.stopPropagation()},this.$AF3=function(){k({chooseIndex:"left"})},Object(v.c)("/img/group_meal/activity/ic_self_p.png")),C=Object(d.internal_inline_style)({}),P=(this.$AF4=function(){k({chooseIndex:"right"})},Object(v.c)("/img/group_meal/activity/ic_takeaway_p.png")),T=Object(d.internal_inline_style)({});return this.$AF5=l,this.$AF6=function(){p&&p()},this.$AF7=O,l=_.days.map((function(t,e){return{$LS__temp6:"appointment-days-"+e,$original:(t={$original:Object(d.internal_get_original)(t)}).$original}})),O=_.times.map((function(t,e){return{$LS__temp8:"appointment-times-"+e,$original:(t={$original:Object(d.internal_get_original)(t)}).$original}})),d.propsManager.set({cancelable:!0,visible:u,animationType:"slide",onCancel:this.$AF0},a,s),Object.assign(this.__state,{anonymousState__temp:L,anonymousState__temp2:C,anonymousState__temp3:P,anonymousState__temp4:T,state:_,loopArray925:l,loopArray926:O,$compid__2595:a}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){t.stopPropagation()}},{key:"$AF2",value:function(t){t.stopPropagation()}},{key:"$AF3",value:function(t){}},{key:"$AF4",value:function(t){}},{key:"$AF5",value:function(t){}},{key:"$AF6",value:function(t){}},{key:"$AF7",value:function(t){}}]),a=u=k,u.$$events=["$AF1","$AF2","$AF3","$AF4","$AF5","$AF6","$AF7"],u.$$componentPath="pages/group_meal/activity/_appointment_modal/index",e=a,Component(n(0).default.createComponent(e))},926:function(t,e,n){t.exports=n.p+"pages/group_meal/activity/_appointment_modal/index.wxml"}},[[3935,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/activity/_appointment_modal/index.js");
 		__wxRoute = 'pages/group_meal/banner/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/banner/index.js';	define("pages/group_meal/banner/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[345],{2498:function(t,n,e){e(911)},2499:function(t,n,e){},3920:function(t,n,e){e.r(n),e(2498),n=e(5);var o,a=e.n(n),i=(n=e(6),n=e.n(n),e(3)),s=e.n(i),r=(i=e(9),e.n(i)),p=(i=e(7),i=e.n(i),e(0)),c=e.n(p),_=(e(2499),e(30)),l=e(4);function u(){var t,n;a()(this,u);for(var e=arguments.length,o=Array(e),i=0;i<e;i++)o[i]=arguments[i];return(n=t=s()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(o)))).$usedState=["loopArray915","swiperCss","imgUrls","isShow","__fn_on"],t.customComponents=[],s()(t,n)}o=c.a.PureComponent,i()(u,o),n()(u,[{key:"_constructor",value:function(t){r()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.state={isShow:!0},this.$$refs=new c.a.RefsArray}},{key:"componentDidMount",value:function(){var t=this;_.a.getInstance().events.on(l.c.eventNames.bannerAnimation,(function(n){t.state.isShow!==n&&t.setState({isShow:n})}))}},{key:"componentWillUnmount",value:function(){_.a.getInstance().events.off(l.c.eventNames.bannerAnimation)}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props.imgUrls,n="c-index-banner",e=(n+=this.__state.isShow&&0<t.length?" c-index-banner-show":" c-index-banner-hidden",t.map((function(t,n){var e=(t={$original:Object(p.internal_get_original)(t)}).$original;return{image_id:e.image_id,image_url:e.image_url,$original:t.$original}})));return Object.assign(this.__state,{loopArray915:e,swiperCss:n,imgUrls:t}),this.__state}}]),o=i=u,i.$$events=[],i.$$componentPath="pages/group_meal/banner/index",(n=o).defaultProps={imgUrls:[]},Component(e(0).default.createComponent(n))},911:function(t,n,e){t.exports=e.p+"pages/group_meal/banner/index.wxml"}},[[3920,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/banner/index.js");
 		__wxRoute = 'pages/group_meal/select_shop/_shop/item_search_shop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/select_shop/_shop/item_search_shop.js';	define("pages/group_meal/select_shop/_shop/item_search_shop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[347],{2540:function(t,e,o){o(932)},2541:function(t,e,o){},3941:function(t,e,o){o.r(e),o(2540),e=o(5);var n,a=o.n(e),s=(e=o(6),e=o.n(e),o(3)),i=o.n(s),c=(s=o(9),o.n(s)),p=(s=o(7),s=o.n(s),o(0)),r=o.n(p),_=o(14),h=o(10);function u(){var t,e;a()(this,u);for(var o=arguments.length,n=Array(o),s=0;s<o;s++)n[s]=arguments[s];return(e=t=i()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(n)))).$usedState=["distanceWithUnit","hasLocation","data"],t.customComponents=[],i()(t,e)}o(2541),n=r.a.Component,s()(u,n),e()(u,[{key:"_constructor",value:function(t){c()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(o=this.__props).data,e=o.onItemClick,o=o.hasLocation,n=void 0===(a=(t||{}).distance)?0:a,a=(h.a.getLang(a=(_.a||{}).lang,"index"),Object(p.useCallback)((function(){e&&e(t)}),[e,t])),s=Object(p.useMemo)((function(){if(n)return n<1e3?n+"m":(n/1e3).toFixed(1)+"km"}),[n]);return this.$AF0=a,Object.assign(this.__state,{distanceWithUnit:s,hasLocation:o,data:t}),this.__state}},{key:"$AF0",value:function(t){}}]),n=s=u,s.$$events=["$AF0"],s.$$componentPath="pages/group_meal/select_shop/_shop/item_search_shop",e=n,Component(o(0).default.createComponent(e))},932:function(t,e,o){t.exports=o.p+"pages/group_meal/select_shop/_shop/item_search_shop.wxml"}},[[3941,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/select_shop/_shop/item_search_shop.js");
 		__wxRoute = 'pages/group_meal/select_shop/_shop/item_shop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/select_shop/_shop/item_shop.js';	define("pages/group_meal/select_shop/_shop/item_shop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[348],{2530:function(t,e,o){o(927)},2531:function(t,e,o){},3936:function(t,e,o){o.r(e),o(2530),e=o(1);var s,n=o.n(e),a=(e=o(5),o.n(e)),r=(e=o(6),e=o.n(e),o(3)),c=o.n(r),_=(r=o(9),o.n(r)),u=(r=o(7),r=o.n(r),o(0)),p=o.n(u),i=o(11),m=o(21),l=o(14),g=o(10),d=(o(2531),"#F8DC8A"),h="#F18787";function y(){var t,e;a()(this,y);for(var o=arguments.length,s=Array(o),n=0;n<o;n++)s[n]=arguments[n];return(e=t=c()(this,(t=y.__proto__||Object.getPrototypeOf(y)).call.apply(t,[this].concat(s)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","$compid__2583","index","selectIndex","starName","isStar","shopState","ShopState","shopCloseState","shop","distanceWithUnit","showDistance","name","tea_surplus_stock","fresh_surplus_stock","address","openAt","closeAt","takeOrderOrLookText"],t.customComponents=["ShopLabel"],c()(t,e)}s=p.a.Component,r()(y,s),e()(y,[{key:"_constructor",value:function(t){_()(y.prototype.__proto__||Object.getPrototypeOf(y.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(u.genCompid)(t+"$compid__2583"),(t=n()(t,2))[0]),o=(t=t[1],(w=this.__props).shop),s=w.onItemClick,a=w.index,r=void 0===(r=w.selectIndex)?-1:r,c=void 0!==(c=w.isStar)&&c,_=w.starName,p=void 0===(p=w.showDistance)||p,y=w.onCancelStar,S=w.pageType,k=(w=o||{}).name,b=w.distance,f=w.address,O=w.business_time_list,x=void 0===(x=w.tea_surplus_stock)?0:x,w=void 0===(w=w.fresh_surplus_stock)?0:w,A="",C=(O&&O[0]&&O[0].openAt?A=O[0].openAt:o&&o.open_at&&(A=o.open_at),"");O&&O[0]&&O[0].closeAt?C=O[0].closeAt:o&&o.close_at&&(C=o.close_at);var E=(L=g.a.getLang(O=(l.a||{}).lang,"index")).store_tag_forward,j=L.store_tag_rest,v=L.store_tag_busy,P=L.store_tag_takeaway,D=L.store_tag_make_busy,F=L.store_tag_appointment,$=L.store_tag_only_takeaway,M=L.store_make_count_unit,z=L.store_make_count_cup,B=L.store_card_order,T=L.store_card_look,L=L.store_distance_self,N=g.a.getLang(O,"code").take_status_making,I={[m.c.ComingSoon]:[{text:o&&o.closed_label||E,color:"#5D5D5D",fontSize:20,showProgress:!1,backgroundColor:"#EEEEEE"}],[m.c.OutOfService]:[{text:j,color:"#5D5D5D",fontSize:20,showProgress:!1,backgroundColor:"#EEEEEE"}],[m.c.Busy]:[{text:v,color:"#E25E5C",backgroundColor:"#FBE7E7",fontSize:20,showProgress:!0}],[m.c.SupportTakeaway]:[{text:P,color:"#5AA540",backgroundColor:"#EAF3E8",fontSize:20,showProgress:!0}],[m.c.BusySupportPreMade]:[{text:D,color:"#F0B937",backgroundColor:"#FDF8E8",fontSize:16,showProgress:!0}],[m.c.SupportAppointment]:[{text:j,color:"#5D5D5D",fontSize:20,showProgress:!1,backgroundColor:"#EEEEEE"},{text:F,color:"#5AA540",fontSize:20,showProgress:!1,backgroundColor:"#EAF3E8"}],[m.c.TakeawayBusy]:[{text:"",color:"",fontSize:0,showProgress:!0,backgroundColor:""}],[m.c.OnlyTakeaway]:[{text:$,color:"#DBA871",fontSize:20,showProgress:!0,backgroundColor:""}],[m.c.Others]:[{text:"",color:"",fontSize:0,showProgress:!0,backgroundColor:""}]},G=Object(u.useMemo)((function(){return Object(m.g)(o,m.e.takeoutAddress?1:0)}),[o]),J=(Object(u.useMemo)((function(){return(2!==S||G!==m.c.SupportTakeaway&&G!==m.c.OnlyTakeaway)&&I[G]||I[m.c.Others]}),[I,G]),O=Object(u.useMemo)((function(){return G===m.c.ComingSoon||G===m.c.OutOfService?T:B}),[G,T,B]),Object(u.useMemo)((function(){var t;return G===m.c.BusySupportPreMade||G===m.c.Busy?90:(t=o&&o.busy_max_cup_status?Number((1.1*o.busy_max_cup_limit).toFixed(0)):132,(t=o?Number((o.making_cups_count/t*100).toFixed(0)):0)<10?10:t)}),[o,G])),U=(Object(u.useMemo)((function(){return G===m.c.BusySupportPreMade?d:G===m.c.Busy?h:J<=50?"#A5D785":50<J&&J<=90?d:h}),[J,G]),Object(u.useMemo)((function(){var t=1,e=1;return o&&(0<o.making_order_count&&(t=o.making_order_count),0<o.making_cups_count)&&(e=o.making_cups_count),""+t+M+"/"+e+z+N}),[o,z,M]),E=Object(u.useMemo)((function(){if(b)return b<1e3?b+"m":(b/1e3).toFixed(1)+"km"}),[b]),Object(u.useCallback)((function(){o&&s&&s(o,a)}),[s,o,a])),W=(v=Object(u.useCallback)((function(t){t.stopPropagation(),U()}),[U]),P=Object(u.useCallback)((function(){y&&o&&y(o)}),[y,o]),D=Object(u.useMemo)((function(){return((2!==S||G!==m.c.SupportTakeaway&&G!==m.c.OnlyTakeaway?G:m.c.Others)||m.c.Others)===m.c.OutOfService||G===m.c.ComingSoon||G===m.c.SupportAppointment||G===m.c.StopGroupAppointment}),[S,G]),this.$AF0=v,j=a===r?Object(i.c)("/img/choose_store/checked.png",-1):null,this.$AF1=P,F=c?Object(i.c)("/img/index/yellow_star.png",-1):null,$=G===m.c.StopGroupAppointment?Object(u.internal_inline_style)({flex:1}):null,v=Object(i.c)("/img/group_meal/select_shop/ic_shop_date.png",28),P=Object(i.c)(D?"/img/common/address_distance.icon.gray.png":"/img/common/address_distance.icon.png",-1),Object(i.c)(D?"/img/common/store_busy_time_icon0.gray.png":"/img/common/store_busy_time_icon0.png",-1));return L=E&&p?""+(l.a.lang&&-1<l.a.lang.indexOf("zh")?L:"")+E:null,o&&o.shop_labels&&u.propsManager.set({labels:o.shop_labels,shopState:G},t,e),Object.assign(this.__state,{anonymousState__temp:j,anonymousState__temp2:F,anonymousState__temp3:$,anonymousState__temp4:v,anonymousState__temp5:P,anonymousState__temp6:W,anonymousState__temp7:L,$compid__2583:t,index:a,selectIndex:r,starName:_,isStar:c,shopState:G,ShopState:m.c,shopCloseState:D,shop:o,distanceWithUnit:E,showDistance:p,name:k,tea_surplus_stock:x,fresh_surplus_stock:w,address:f,openAt:A,closeAt:C,takeOrderOrLookText:O}),this.__state}},{key:"$AF0",value:function(t){t.stopPropagation()}},{key:"$AF1",value:function(t){}}]),s=r=y,r.$$events=["$AF0","$AF1"],r.$$componentPath="pages/group_meal/select_shop/_shop/item_shop",e=s,Component(o(0).default.createComponent(e))},927:function(t,e,o){t.exports=o.p+"pages/group_meal/select_shop/_shop/item_shop.wxml"}},[[3936,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/select_shop/_shop/item_shop.js");
 		__wxRoute = 'pages/group_meal/select_shop/_shop/no_more';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/select_shop/_shop/no_more.js';	define("pages/group_meal/select_shop/_shop/no_more.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[349],{2536:function(t,o,e){e(930)},2537:function(t,o,e){},3939:function(t,o,e){e.r(o),e(2536),o=e(5);var n=e.n(o),s=(o=e(6),o=e.n(o),e(3)),p=e.n(s),r=(s=e(9),e.n(s)),a=(s=e(7),s=e.n(s),e(0)),_=e.n(a);function c(){var t,o;n()(this,c);for(var e=arguments.length,s=Array(e),r=0;r<e;r++)s[r]=arguments[r];return(o=t=p()(this,(t=c.__proto__||Object.getPrototypeOf(c)).call.apply(t,[this].concat(s)))).$usedState=[],t.customComponents=[],p()(t,o)}e(2537),a=_.a.Component,s()(c,a),o()(c,[{key:"_constructor",value:function(t){r()(c.prototype.__proto__||Object.getPrototypeOf(c.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){return this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},Object.assign(this.__state,{}),this.__state}}]),a=s=c,s.$$events=[],s.$$componentPath="pages/group_meal/select_shop/_shop/no_more",o=a,Component(e(0).default.createComponent(o))},930:function(t,o,e){t.exports=e.p+"pages/group_meal/select_shop/_shop/no_more.wxml"}},[[3939,0,1,2]]]); 
 			}); 	require("pages/group_meal/select_shop/_shop/no_more.js");
 		__wxRoute = 'pages/group_meal/select_shop/_shop/search_shop_modal';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/select_shop/_shop/search_shop_modal.js';	define("pages/group_meal/select_shop/_shop/search_shop_modal.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[350],{2538:function(e,t,n){n(931)},2539:function(e,t,n){},3940:function(e,t,n){n.r(t),n(2538),t=n(2);var a,o=n.n(t),r=(t=n(8),n.n(t)),c=(t=n(1),n.n(t)),s=(t=n(5),n.n(t)),i=(t=n(6),t=n.n(t),n(3)),p=n.n(i),u=(i=n(9),n.n(i)),_=(i=n(7),i=n.n(i),n(19)),m=n(11),l=n(0),h=n.n(l),b=n(99),f=n(74),d=n(26),g=n(14),y=n(10),$=n(18),v=n(46),O=n(12),j=(n(2539),n(29));function S(){var e,t;s()(this,S);for(var n=arguments.length,a=Array(n),o=0;o<n;o++)a[o]=arguments[o];return(t=e=p()(this,(e=S.__proto__||Object.getPrototypeOf(S)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp10","loopArray911","$compid__2579","$compid__2580","visible","keyWords","noData","searchShopList","common_cancel"],e.$AF4Map={},e.customComponents=["HtModal","BottomLine","ItemSearchShop"],p()(e,t)}a=h.a.Component,i()(S,a),t()(S,[{key:"_constructor",value:function(e){u()(S.prototype.__proto__||Object.getPrototypeOf(S.prototype),"_constructor",this).call(this,e),this.$$refs=new h.a.RefsArray}},{key:"_createData",value:function(){var e,t,n=this,a=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),s=Object(l.genCompid)(a+"$compid__2579"),i=(s=c()(s,2))[0],p=(s=s[1],Object(l.genCompid)(a+"$compid__2580")),u=(p=c()(p,2))[0],h=(p=p[1],void 0!==(h=(k=this.__props).visible)&&h),S=k.onCancelClick,k=Object(_.d)(116,!1,!1),A=Object(l.useRef)(),x=Object(l.useState)(""),C=(x=c()(x,2))[0],F=x[1],w=(x=Object(l.useState)([]),(x=c()(x,2))[0]),L=x[1],M=(x=Object(l.useState)(!1),(x=c()(x,2))[0]),T=x[1],z=(x=Object(l.useState)(!1),(x=c()(x,2))[0]),D=x[1],P=(W=y.a.getLang(x=(g.a||{}).lang,"common")).common_cancel,B=W.common_ensure,I=(x=(W=y.a.getLang(x,"index")).store_no_result,W.store_far_tip),J=Object(l.useCallback)((e=r()(o.a.mark((function e(t){var a,r;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,t&&0<t.length)return e.next=4,Object(v.b)();e.next=14;break;case 4:return a={grouponDate:f.a.grouponDateDay},(r=e.sent)?(a.user_location=r.longitude+","+r.latitude,D(!0)):D(!1),a.name=t,e.next=11,Object(b.j)(a);case 11:if(0===(r=e.sent).code&&r.data)return e.abrupt("return",r.data);e.next=14;break;case 14:return e.abrupt("return",void 0);case 17:return e.prev=17,e.t0=e.catch(0),d.a.script(e.t0,"pages/shop/_shop/search_shop_modal",{method:"getShopListBySearch"}),e.abrupt("return",void 0);case 21:case"end":return e.stop()}}),e,n,[[0,17]])}))),function(t){return e.apply(this,arguments)}),[]),R=Object(l.useCallback)((t=r()(o.a.mark((function e(t){var a;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,t){e.next=5;break}return L([]),T(!1),e.abrupt("return");case 5:return e.next=7,J(t);case 7:(a=e.sent)&&0<a.length?(L(a),T(!1)):(L([]),T(!0)),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(0),d.a.script(e.t0,"pages/shop/_shop/search_shop_modal",{method:"refreshList"});case 14:case"end":return e.stop()}}),e,n,[[0,11]])}))),function(e){return t.apply(this,arguments)}),[J]),W=Object(l.useCallback)((function(e){var t=e.detail.value;F(t),A.current&&(clearTimeout(A.current),A.current=void 0),A.current=setTimeout((function(){R(t)}),500)}),[R]),H=Object(l.useCallback)((function(e){A.current&&(clearTimeout(A.current),A.current=void 0),F(e=e.detail.value),R(e)}),[R]),K=Object(l.useCallback)((function(e){L([]),T(!1),F(""),S&&S(),G(e)}),[S]),q=Object(l.useCallback)((function(){L([]),T(!1),F(""),S&&S()}),[S]),E=Object(l.useCallback)((function(){L([]),T(!1),F("")}),[]),G=function(e){1e3<e.distance?O.a.showModal({content:I,cancelText:P,confirmText:B,confirmColor:"#DBA871",onConfirmPress:function(){N(e)}}):N(e)},N=function(e){f.a.setShop(e),j.a.emit("select_shop_confirm",{shopId:e.id}),$.b.back()},Q=Object(_.k)(0),U=(Q=Object(l.internal_inline_style)({marginTop:Q}),Object(m.c)("/img/common/search-icon.png",-1)),V=(this.$AF0=W,this.$AF1=H,this.$AF2=E,W=Object(m.c)("/img/common/image-delete.png",-1),this.$AF3=q,H=M?Object(m.c)("/img/components/modal/modal_default_n.png"):null,E=M?{marginTop:-200}:null,q=M?Object(_.m)(116,"px",!0):null,k=Object(l.internal_inline_style)({height:k}),Object(l.internal_inline_style)({height:"50px"})),X=M?[]:w.map((function(e,t){e={$original:Object(l.internal_get_original)(e)};var o="item-search-shop-"+t,r="bieaz"+t,s=(n.$AF4Map[r]=K,t=Object(l.genCompid)(a+"biebzzzzzz"+t,!0),(t=c()(t,2))[0]);return t=t[1],M||l.propsManager.set({data:e.$original,onItemClick:n.$AF4.bind(n,r),hasLocation:z},t,s),{$LS__temp9:o,_$indexKey:r,$compid__2578:t,$original:e.$original}}));return l.propsManager.set({visible:h,animationType:"none"},s,i),M&&l.propsManager.set({src:H,imageStyle:E,height:q,content:x},p,u),Object.assign(this.__state,{anonymousState__temp:Q,anonymousState__temp2:U,anonymousState__temp3:W,anonymousState__temp4:H,anonymousState__temp5:E,anonymousState__temp6:q,anonymousState__temp7:k,anonymousState__temp10:V,loopArray911:X,$compid__2579:s,$compid__2580:p,visible:h,keyWords:C,noData:M,searchShopList:w,common_cancel:P}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){for(var t,n=arguments.length,a=Array(1<n?n-1:0),o=1;o<n;o++)a[o-1]=arguments[o];return this.$AF4Map[e]&&(t=this.$AF4Map)[e].apply(t,a)}}]),a=i=S,i.$$events=["$AF0","$AF1","$AF2","$AF3"],i.$$componentPath="pages/group_meal/select_shop/_shop/search_shop_modal",t=a,Component(n(0).default.createComponent(t))},931:function(e,t,n){e.exports=n.p+"pages/group_meal/select_shop/_shop/search_shop_modal.wxml"}},[[3940,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/select_shop/_shop/search_shop_modal.js");
 		__wxRoute = 'pages/group_meal/select_shop/_shop/shop_label';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/select_shop/_shop/shop_label.js';	define("pages/group_meal/select_shop/_shop/shop_label.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[351],{2532:function(t,o,e){e(928)},2533:function(t,o,e){},3937:function(t,o,e){e.r(o),e(2532),o=e(5);var n,a=e.n(o),r=(o=e(6),o=e.n(o),e(3)),l=e.n(r),s=(r=e(9),e.n(r)),i=(r=e(7),r=e.n(r),e(0)),p=e.n(i),_=(e(2533),[{channel:"weapp",value:1},{label:"alipay",value:4},{label:"rn",value:2}]);function c(){var t,o;a()(this,c);for(var e=arguments.length,n=Array(e),r=0;r<e;r++)n[r]=arguments[r];return(o=t=l()(this,(t=c.__proto__||Object.getPrototypeOf(c)).call.apply(t,[this].concat(n)))).$usedState=["loopArray913","labels"],t.customComponents=[],l()(t,o)}n=p.a.Component,r()(c,n),o()(c,[{key:"_constructor",value:function(t){s()(c.prototype.__proto__||Object.getPrototypeOf(c.prototype),"_constructor",this).call(this,t),this.$$refs=new p.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(e=this.__props).labels,o=e.shopState,e=t?t.map((function(t,e){var n=function(t){var o=[];return _.forEach((function(e){(e=t&e.value)&&o.push(e)})),o.includes(1)}((t={$original:Object(i.internal_get_original)(t)}).$original.showChannel),a=1===o||2===o||8===o;return{show:n,grayColor:a,$LS__temp2:n?Object(i.internal_inline_style)({borderColor:t.$original.borderColor,opacity:a?.5:1}):null,$LS__temp4:n?Object(i.internal_inline_style)({color:t.$original.copyWritingColor}):null,$original:t.$original}})):[];return Object.assign(this.__state,{loopArray913:e,labels:t}),this.__state}}]),n=r=c,r.$$events=[],r.$$componentPath="pages/group_meal/select_shop/_shop/shop_label",o=n,Component(e(0).default.createComponent(o))},928:function(t,o,e){t.exports=e.p+"pages/group_meal/select_shop/_shop/shop_label.wxml"}},[[3937,0,1,2]]]); 
 			}); 	require("pages/group_meal/select_shop/_shop/shop_label.js");
 		__wxRoute = 'pages/group_meal/select_shop/_shop/shop_skeleton';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/select_shop/_shop/shop_skeleton.js';	define("pages/group_meal/select_shop/_shop/shop_skeleton.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[352],{2534:function(t,o,e){e(929)},2535:function(t,o,e){},3938:function(t,o,e){e.r(o),e(2534),o=e(5);var n,r=e.n(o),s=(o=e(6),o=e.n(o),e(3)),a=e.n(s),p=(s=e(9),e.n(s)),i=(s=e(7),s=e.n(s),e(0)),_=e.n(i);function c(){var t,o;r()(this,c);for(var e=arguments.length,n=Array(e),s=0;s<e;s++)n[s]=arguments[s];return(o=t=a()(this,(t=c.__proto__||Object.getPrototypeOf(c)).call.apply(t,[this].concat(n)))).$usedState=["loopArray912","countArr"],t.customComponents=[],a()(t,o)}e(2535),n=_.a.Component,s()(c,n),o()(c,[{key:"_constructor",value:function(t){p()(c.prototype.__proto__||Object.getPrototypeOf(c.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t,o=void 0===(t=(this.__props||{}).count)?1:t,e=(t=Object(i.useMemo)((function(){return Array(o).fill(o)}),[o])).map((function(t,o){return{$LS__temp2:"ss_"+o,$original:(t={$original:Object(i.internal_get_original)(t)}).$original}}));return Object.assign(this.__state,{loopArray912:e,countArr:t}),this.__state}}]),n=s=c,s.$$events=[],s.$$componentPath="pages/group_meal/select_shop/_shop/shop_skeleton",o=n,_.a.memo(o),Component(e(0).default.createComponent(o))},929:function(t,o,e){t.exports=e.p+"pages/group_meal/select_shop/_shop/shop_skeleton.wxml"}},[[3938,0,1,2]]]); 
 			}); 	require("pages/group_meal/select_shop/_shop/shop_skeleton.js");
 		__wxRoute = 'pages/group_meal/settlement/_settlement/address_alert_confirm/address_alert_confirm';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/settlement/_settlement/address_alert_confirm/address_alert_confirm.js';	define("pages/group_meal/settlement/_settlement/address_alert_confirm/address_alert_confirm.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[354],{2562:function(t,e,n){n(943)},2563:function(t,e,n){},3953:function(t,e,n){n.r(e),n(2562),e=n(5);var a=n.n(e),o=(e=n(6),e=n.n(e),n(3)),s=n.n(o),r=(o=n(9),n.n(o)),i=(o=n(7),o=n.n(o),n(15)),c=n(0),p=n.n(c),_=n(20),u=n(11),m=n(10),d=(n(2563),function(){return m.a.getLang("",0<arguments.length&&void 0!==arguments[0]?arguments[0]:"address")}),l=function(t,e){return m.a.template(t,e)};function h(){var t,e;a()(this,h);for(var n=arguments.length,o=Array(n),r=0;r<n;r++)o[r]=arguments[r];return(e=t=s()(this,(t=h.__proto__||Object.getPrototypeOf(h)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","show","showDistance","address","description","name","sex","phone","distTip","changeAddr","confirm","data","user"],t.handleTouchMove=function(t){t.preventDefault(),t.stopPropagation()},t.customComponents=[],s()(t,e)}c=c.PureComponent,o()(h,c),e()(h,[{key:"_constructor",value:function(){r()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new p.a.RefsArray}},{key:"componentDidMount",value:function(){}},{key:"componentWillUnmount",value:function(){}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=void 0!==(t=(_=this.__props).show)&&t,e=_.changeAddr,n=_.confirm,a=(c=_.data||{}).address,o=c.description,s=c.name,r=c.sex,i=c.phone,c=c.distance,p=(_=1e3<Number(c))?Number(Number(c)/1e3).toFixed(1):c,_=_?l(d().takeaways_alert_distance,{distance:p}):"距您"+p+"m",m=(p=!!c,c=d().takeaways_alert_title,p?Object(u.c)("/img/index/distance_warning.png",-1):null),h=(this.$AF0=function(){e&&e()},d().takeaways_alert_change),f=(this.$AF1=function(){n&&n()},d().takeaways_alert_confirm);return Object.assign(this.__state,{anonymousState__temp:c,anonymousState__temp2:m,anonymousState__temp3:h,anonymousState__temp4:f,show:t,showDistance:p,address:a,description:o,name:s,sex:r,phone:i,distTip:_}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),c=o=h,o.$$events=["handleTouchMove","$AF0","$AF1"],o.$$componentPath="pages/group_meal/settlement/_settlement/address_alert_confirm/address_alert_confirm",e=c,e=Object(i.a)([Object(_.inject)("user","shoppingBagStore"),_.observer],e),Component(n(0).default.createComponent(e))},943:function(t,e,n){t.exports=n.p+"pages/group_meal/settlement/_settlement/address_alert_confirm/address_alert_confirm.wxml"}},[[3953,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/settlement/_settlement/address_alert_confirm/address_alert_confirm.js");
 		__wxRoute = 'pages/group_meal/settlement/_settlement/datetime_modal';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/settlement/_settlement/datetime_modal.js';	define("pages/group_meal/settlement/_settlement/datetime_modal.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[355],{2560:function(t,e,n){n(942)},2561:function(t,e,n){},3952:function(t,e,n){n.r(e),n(2560),e=n(2);var o,a=n.n(e),r=(e=n(8),n.n(e)),i=(e=n(16),n.n(e)),s=(e=n(1),n.n(e)),c=(e=n(5),n.n(e)),p=(e=n(6),e=n.n(e),n(3)),u=n.n(p),l=(p=n(9),n.n(p)),m=(p=n(7),p=n.n(p),n(0)),_=n.n(m),d=n(99),f=n(11);function h(){var t,e;c()(this,h);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=u()(this,(t=h.__proto__||Object.getPrototypeOf(h)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","state","loopArray904","loopArray905","$compid__2561"],t.customComponents=["SheetModal","SafeBottomView"],u()(t,e)}n(74),n(2561),o=_.a.Component,p()(h,o),e()(h,[{key:"_constructor",value:function(t){l()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){var t,e=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=(n=Object(m.genCompid)(n+"$compid__2561"),(n=s()(n,2))[0]),c=(n=n[1],void 0!==(c=(l=this.__props).visible)&&c),p=l.onClose,u=l.onConfirm,l=void 0===(l=l.refresh)?0:l,_=Object(m.useReducer)((function(t,e){return i()({},t,e)}),{days:[],times:[],pickerSelected:[0,0]}),h=(_=s()(_,2))[0],y=_[1],$=Object(m.useRef)(new Map),g=Object(m.useRef)(),v=(t=r()(a.a.mark((function t(){var n,o,r;return a.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,Object(d.i)();case 3:0===(o=t.sent).code&&o.data&&(g.current=o.data,n=[],o.data.forEach((function(t){var e=t.calendar+"("+t.week+")",o=[];t.dayTimeVO.forEach((function(t){o.push(t.startAt+"-"+t.endAt)})),$.current.set(e,o),n.push(e)})),o=(o=$.current.get(n[0]))||[],r=[0,0],y({days:n,times:o}),y({pickerSelected:r})),t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0);case 10:case"end":return t.stop()}}),t,e,[[0,7]])}))),function(){return t.apply(this,arguments)}),A=(_=function(t){var e=$.current.get(h.days[(t=void 0===(t=t.detail.value)?[0,0]:t)[0]]);y({pickerSelected:t,times:e||[]})},function(t){t.stopPropagation(),g.current&&u&&(t=(t=g.current[h.pickerSelected[0]]).year+"-"+(t.month<10?"0"+t.month:t.month)+"-"+(t.day<10?"0"+t.day:t.day),u(h.days[h.pickerSelected[0]],t,h.times[h.pickerSelected[1]]))});return Object(m.useEffect)((function(){v()}),[l]),this.$AF0=function(){p&&p()},this.$AF1=function(){p&&p()},l=Object(f.c)("/img/group_meal/settlement/ic_modal_close.png",-1),this.$AF2=_,this.$AF3=A,_=h.days.map((function(t,e){return{$LS__temp3:"appointment-days-"+e,$original:(t={$original:Object(m.internal_get_original)(t)}).$original}})),A=h.times.map((function(t,e){return{$LS__temp5:"appointment-times-"+e,$original:(t={$original:Object(m.internal_get_original)(t)}).$original}})),m.propsManager.set({animationType:"slide",visible:c,onCancel:this.$AF0},n,o),Object.assign(this.__state,{anonymousState__temp:l,state:h,loopArray904:_,loopArray905:A,$compid__2561:n}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}},{key:"$AF3",value:function(t){t.stopPropagation()}}]),o=p=h,p.$$events=["$AF1","$AF2","$AF3"],p.$$componentPath="pages/group_meal/settlement/_settlement/datetime_modal",e=o,Component(n(0).default.createComponent(e))},942:function(t,e,n){t.exports=n.p+"pages/group_meal/settlement/_settlement/datetime_modal.wxml"}},[[3952,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/settlement/_settlement/datetime_modal.js");
 		__wxRoute = 'pages/group_meal/settlement/_settlement/enterprise_discount/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/settlement/_settlement/enterprise_discount/index.js';	define("pages/group_meal/settlement/_settlement/enterprise_discount/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[356],{2542:function(t,e,o){o(933)},2543:function(t,e,o){},3942:function(t,e,o){o.r(e),o(2542),e=o(5);var n,r=o.n(e),s=(e=o(6),e=o.n(e),o(3)),i=o.n(s),c=(s=o(9),o.n(s)),p=(s=o(7),s=o.n(s),o(0)),a=o.n(p),u=(p=o(20),o(74));function _(){var t,e;r()(this,_);for(var o=arguments.length,n=Array(o),s=0;s<o;s++)n[s]=arguments[s];return(e=t=i()(this,(t=_.__proto__||Object.getPrototypeOf(_)).call.apply(t,[this].concat(n)))).$usedState=["orderDiscountCopywriting","orderDiscountIcon","orderDiscountDesc"],t.customComponents=[],i()(t,e)}o(2543),n=a.a.Component,s()(_,n),e()(_,[{key:"_constructor",value:function(t){c()(_.prototype.__proto__||Object.getPrototypeOf(_.prototype),"_constructor",this).call(this,t),this.$$refs=new a.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(o=(u.a.shop||{}).shop_enterprise_discount_activity_info||{}).orderDiscountIcon,e=void 0===(e=o.orderDiscountCopywriting)?"":e,o=o.orderDiscountDesc;return Object.assign(this.__state,{orderDiscountCopywriting:e,orderDiscountIcon:void 0===t?"":t,orderDiscountDesc:void 0===o?"":o}),this.__state}}]),n=s=_,s.$$events=[],s.$$componentPath="pages/group_meal/settlement/_settlement/enterprise_discount/index",e=n,Object(p.inject)("cloudShoppingCart")(Object(p.observer)(e)),Component(o(0).default.createComponent(e))},933:function(t,e,o){t.exports=o.p+"pages/group_meal/settlement/_settlement/enterprise_discount/index.wxml"}},[[3942,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/settlement/_settlement/enterprise_discount/index.js");
 		__wxRoute = 'pages/group_meal/settlement/_settlement/goods_list';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/settlement/_settlement/goods_list.js';	define("pages/group_meal/settlement/_settlement/goods_list.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[357],{2544:function(t,e,o){o(934)},2545:function(t,e,o){},3943:function(t,e,o){o.r(e),o(2544),e=o(1);var n,a=o.n(e),s=(e=o(5),o.n(e)),i=(e=o(6),e=o.n(e),o(3)),r=o.n(i),p=(i=o(9),o.n(i)),l=(i=o(7),i=o.n(i),o(0)),_=o.n(l),c=o(11);function u(){var t,e;s()(this,u);for(var o=arguments.length,n=Array(o),a=0;a<o;a++)n[a]=arguments[a];return(e=t=r()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(n)))).$usedState=["anonymousState__temp","loopArray907","displayList","isShowMore","isDisplayAll"],t.customComponents=["ItemGoods"],r()(t,e)}o(2545),n=_.a.Component,i()(u,n),e()(u,[{key:"_constructor",value:function(t){p()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=void 0===(e=(n=this.__props).data)?[]:e,o=void 0===(n=n.tablewareInfo)?void 0:n,n=Object(l.useState)(!1),s=(n=a()(n,2))[0],i=n[1],r=function(){i(!s)},p=(e=!(n=e&&2<e.length)||s?e:e.slice(0,2),this.$AF0=r,r=n?Object(c.c)("/img/group_meal/settlement/"+(s?"ic_arrow_up.png":"ic_arrow_down.png"),24):null,e.map((function(e,n){e={$original:Object(l.internal_get_original)(e)},n=Object(l.genCompid)(t+"bidhzzzzzz"+n,!0);var s=(n=a()(n,2))[0];return l.propsManager.set({data:e.$original,tablewareInfo:o},n=n[1],s),{$compid__2565:n,$original:e.$original}})));return Object.assign(this.__state,{anonymousState__temp:r,loopArray907:p,displayList:e,isShowMore:n,isDisplayAll:s}),this.__state}},{key:"$AF0",value:function(t){}}]),n=i=u,i.$$events=["$AF0"],i.$$componentPath="pages/group_meal/settlement/_settlement/goods_list",e=n,Component(o(0).default.createComponent(e))},934:function(t,e,o){t.exports=o.p+"pages/group_meal/settlement/_settlement/goods_list.wxml"}},[[3943,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/settlement/_settlement/goods_list.js");
 		__wxRoute = 'pages/group_meal/settlement/_settlement/item_goods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/settlement/_settlement/item_goods.js';	define("pages/group_meal/settlement/_settlement/item_goods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[358],{2546:function(t,e,o){o(935)},2547:function(t,e,o){},3944:function(t,e,o){o.r(e),o(2546),e=o(5);var n=o.n(e),r=(e=o(6),e=o.n(e),o(3)),a=o.n(r),s=(r=o(9),o.n(r)),p=(r=o(7),r=o.n(r),o(0)),i=o.n(p);function c(){var t,e;n()(this,c);for(var o=arguments.length,r=Array(o),s=0;s<o;s++)r[s]=arguments[s];return(e=t=a()(this,(t=c.__proto__||Object.getPrototypeOf(c)).call.apply(t,[this].concat(r)))).$usedState=["anonymousState__temp","productImageUrl","productName","price","quantity"],t.customComponents=[],a()(t,e)}o(2547),p=i.a.Component,r()(c,p),e()(c,[{key:"_constructor",value:function(t){s()(c.prototype.__proto__||Object.getPrototypeOf(c.prototype),"_constructor",this).call(this,t),this.$$refs=new i.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=(a=this.__props).tablewareInfo,e=void 0===(e=(a=(e=a.data)||{}).productName)?"":e,o=void 0===(o=a.productImageUrl)?"":o,n=void 0===(n=a.price)?0:n,r=void 0===(r=a.quantity)?0:r,a=function(e){var o,n=(t||{}).switchType;return e?(o="",(o=0<e.length?e.filter((function(t){return!(1===t.type&&0===n)})).reduce((function(t,e){return t+","+(void 0===(e=e.name)?"":e)}),""):o)&&o.slice(1)):""}(void 0===(a=a.materials)?[]:a);return Object.assign(this.__state,{anonymousState__temp:a,productImageUrl:o,productName:e,price:n,quantity:r}),this.__state}}]),p=r=c,r.$$events=[],r.$$componentPath="pages/group_meal/settlement/_settlement/item_goods",e=p,Component(o(0).default.createComponent(e))},935:function(t,e,o){t.exports=o.p+"pages/group_meal/settlement/_settlement/item_goods.wxml"}},[[3944,0,1,2]]]); 
 			}); 	require("pages/group_meal/settlement/_settlement/item_goods.js");
 		__wxRoute = 'pages/group_meal/settlement/_settlement/mode_item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/settlement/_settlement/mode_item/index.js';	define("pages/group_meal/settlement/_settlement/mode_item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[359],{2548:function(t,e,o){o(936)},2549:function(t,e,o){},3945:function(t,e,o){o.r(e),o(2548),e=o(5);var n=o.n(e),a=(e=o(6),e=o.n(e),o(3)),l=o.n(a),_=(a=o(9),o.n(a)),s=(a=o(7),a=o.n(a),o(0)),i=o.n(s),r=o(4),p=o(28),m=(o(2549),r.c.hosts.cdn);function u(){var t,e;n()(this,u);for(var o=arguments.length,a=Array(o),_=0;_<o;_++)a[_]=arguments[_];return(e=t=l()(this,(t=u.__proto__||Object.getPrototypeOf(u)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","value","showArrow","cdn","title","tagText","desc","placeholder"],t.customComponents=[],l()(t,e)}r=i.a.Component,a()(u,r),e()(u,[{key:"_constructor",value:function(t){_()(u.prototype.__proto__||Object.getPrototypeOf(u.prototype),"_constructor",this).call(this,t),this.$$refs=new i.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=void 0===(t=(d=this.__props).title)?"":t,e=d.desc,o=void 0===(o=d.titleColor)?"#343434":o,n=void 0===(n=d.tagText)?"":n,a=void 0===(a=d.tagColor)?"#FEFFFA":a,l=void 0===(l=d.tagBgc)?"#DBA871":l,_=d.value,i=void 0===(i=d.valueColor)?"#343434":i,r=d.placeholder,u=void 0===(u=d.placeholderColor)?"#999999":u,c=void 0===(c=d.showArrow)||c,y=d.height,h=d.onClick,d=void 0!==(d=d.blod)&&d,v={},S=(y&&(v={height:p.a.unitRpxToPx(y)+"px"}),y={color:o},d&&(y.fontWeight=600),o=Object(s.internal_inline_style)(v),d=Object(s.internal_inline_style)(y),v=Boolean(n)?Object(s.internal_inline_style)({backgroundColor:l}):null,y=Boolean(n)?Object(s.internal_inline_style)({color:a}):null,this.$AF0=function(){return h&&h()},l=_?Object(s.internal_inline_style)({color:i}):null,a=Object(s.internal_inline_style)({color:u}),i=Boolean(n),u=Boolean(e&&e.length),Boolean(_||r));return Object.assign(this.__state,{anonymousState__temp:o,anonymousState__temp2:d,anonymousState__temp3:v,anonymousState__temp4:y,anonymousState__temp5:l,anonymousState__temp6:a,anonymousState__temp7:i,anonymousState__temp8:u,anonymousState__temp9:S,value:_,showArrow:c,cdn:m,title:t,tagText:n,desc:e,placeholder:r}),this.__state}},{key:"$AF0",value:function(t){}}]),r=a=u,a.$$events=["$AF0"],a.multipleSlots=!0,a.$$componentPath="pages/group_meal/settlement/_settlement/mode_item/index",e=r,i.a.memo(e),Component(o(0).default.createComponent(e))},936:function(t,e,o){t.exports=o.p+"pages/group_meal/settlement/_settlement/mode_item/index.wxml"}},[[3945,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/settlement/_settlement/mode_item/index.js");
 		__wxRoute = 'pages/group_meal/settlement/_settlement/pack_modal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/settlement/_settlement/pack_modal/index.js';	define("pages/group_meal/settlement/_settlement/pack_modal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[360],{2554:function(t,e,n){n(939)},2555:function(t,e,n){},3949:function(t,e,n){n.r(e),n(2554),e=n(5);var o=n.n(e),a=(e=n(6),e=n.n(e),n(3)),i=n.n(a),s=(a=n(9),n.n(a)),c=(a=n(7),a=n.n(a),n(0)),r=n.n(c);function p(){var t,e;o()(this,p);for(var n=arguments.length,a=Array(n),s=0;s<n;s++)a[s]=arguments[s];return(e=t=i()(this,(t=p.__proto__||Object.getPrototypeOf(p)).call.apply(t,[this].concat(a)))).$usedState=["imageUrl","title","content","cancelText","confirmText"],t.customComponents=[],i()(t,e)}n(2555),c=r.a.Component,a()(p,c),e()(p,[{key:"_constructor",value:function(t){s()(p.prototype.__proto__||Object.getPrototypeOf(p.prototype),"_constructor",this).call(this,t),this.$$refs=new r.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.__props||{},e=void 0===(e=t.imageUrl)?"":e,n=void 0===(n=t.title)?"":n,o=void 0===(o=t.content)?"":o,a=void 0===(a=t.cancelText)?"":a,i=void 0===(i=t.confirmText)?"":i,s=t.onConfirm;return this.$AF0=t.onCancel,this.$AF1=s,Object.assign(this.__state,{imageUrl:e,title:n,content:o,cancelText:a,confirmText:i}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),c=a=p,a.$$events=["$AF0","$AF1"],a.$$componentPath="pages/group_meal/settlement/_settlement/pack_modal/index",e=c,r.a.memo(e),Component(n(0).default.createComponent(e))},939:function(t,e,n){t.exports=n.p+"pages/group_meal/settlement/_settlement/pack_modal/index.wxml"}},[[3949,0,1,2]]]); 
 			}); 	require("pages/group_meal/settlement/_settlement/pack_modal/index.js");
 		__wxRoute = 'pages/group_meal/settlement/_settlement/payconfirm_modal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/settlement/_settlement/payconfirm_modal/index.js';	define("pages/group_meal/settlement/_settlement/payconfirm_modal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[361],{2558:function(t,e,n){n(941)},2559:function(t,e,n){},3951:function(t,e,n){n.r(e),n(2558),e=n(1);var o,a=n.n(e),s=(e=n(5),n.n(e)),p=(e=n(6),e=n.n(e),n(3)),i=n.n(p),r=(p=n(9),n.n(p)),_=(p=n(7),p=n.n(p),n(0)),c=n.n(_),m=n(25),l=n(10),u=n(49);function y(){var t,e;s()(this,y);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=i()(this,(t=y.__proto__||Object.getPrototypeOf(y)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","$compid__2562","giftPayment","wxPayment","_i18n"],t.customComponents=["PopUp"],i()(t,e)}n(2559),o=c.a.Component,p()(y,o),e()(y,[{key:"_constructor",value:function(t){r()(y.prototype.__proto__||Object.getPrototypeOf(y.prototype),"_constructor",this).call(this,t),this.$$refs=new c.a.RefsArray}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(_.genCompid)(t+"$compid__2562"),(t=a()(t,2))[0]),n=(t=t[1],(c=this.__props).onColse),o=c.paymentCallBack,s=void 0===(y=c.orderPayment)?0:y,p=void 0===(y=c.useBlance)?0:y,i=void 0===(y=c.unit)?"¥":y,r=Object(u.a)("settlement"),c=Object(_.useMemo)((function(){var t={weapp:r.sett_weapp,alipay:r.sett_alipay},e=Object(m.c)(s,p);return 0<e&&l.a.template(r.sett_need_pay,{unit:i,client:t.weapp||"",price:e})}),[r,s,p,i]),y=Object(_.useMemo)((function(){return s<p?""+i+s:""+i+p}),[p,s,i]);return this.$AF0=n,this.$AF1=o,n=Boolean(c),_.propsManager.set({title:r.sett_balance_title,onColse:this.$AF0},t,e),Object.assign(this.__state,{anonymousState__temp:n,$compid__2562:t,giftPayment:y,wxPayment:c,_i18n:r}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}}]),o=p=y,p.$$events=["$AF1"],p.$$componentPath="pages/group_meal/settlement/_settlement/payconfirm_modal/index",e=o,c.a.memo(e),Component(n(0).default.createComponent(e))},941:function(t,e,n){t.exports=n.p+"pages/group_meal/settlement/_settlement/payconfirm_modal/index.wxml"}},[[3951,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/settlement/_settlement/payconfirm_modal/index.js");
 		__wxRoute = 'pages/group_meal/settlement/_settlement/payment_way/payment_way';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/settlement/_settlement/payment_way/payment_way.js';	define("pages/group_meal/settlement/_settlement/payment_way/payment_way.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[362],{2550:function(e,t,n){n(937)},2551:function(e,t,n){},3255:function(e,t,n){n.r(t),n(2550),n(27),n(16),t=n(2);var a=n.n(t),r=(t=n(8),n.n(t)),o=(t=n(1),n.n(t)),c=(t=n(5),n.n(t)),s=(t=n(6),t=n.n(t),n(3)),i=n.n(s),p=(s=n(9),n.n(s)),A=(s=n(7),s=n.n(s),n(0)),_=n.n(A),u=(n(19),n(17));function m(e){return Object(u.e)(`/api/service-order/payment/creditcard/card/${e.userId}/`+e.currency,{},!1,{business:"获取用户已授权的卡列表"})}function y(e){return Object(u.e)("/api/service-order/vip/creditcard/firstdata/card/"+e,{},!1,{business:"firstData 获取卡列表"})}var d,l,f=n(38),P=n(62),h=n(4),O=(n(22),n(29)),b=(n(2551),h.h.cdn);function v(){var e,t;c()(this,v);for(var n=arguments.length,a=Array(n),r=0;r<n;r++)a[r]=arguments[r];return(t=e=i()(this,(e=v.__proto__||Object.getPrototypeOf(v)).call.apply(e,[this].concat(a)))).$usedState=["anonymousState__temp","$compid__2566","props","currentPayment","cdn","showSelementPayment","_i18n"],e.customComponents=["SelectPayment"],i()(e,t)}(l=l=l||{}).MAIN_LAND="MAIN_LAND",l.HONG_KONG="HONG_KONG",l.AO_MEN="AO_MEN",l.SING_GA_PORE="SING_GA_PORE",l.JAPAN="JAPAN",(l=d=d||{}).WECHAT="wechat",l.ALIPAY="alipay",l.WECHAT_IPAY="wechatIpay",l.ALIPAY_IPAY="alipayIpay",l.CARD_FRIST_DATA="frist_data",l.CARD_WIRE="cardWire",l.CARD_AOMEN_ALIPAY="cardAomenAlipay",l.CARD_AOMEN_ALLPAY_MASTER="cardAomenAllpayMaster",l.ADD_CARD_PAYMENT="ADD_CARD_PAYMENT",l.JAPAN_WECHAT="japanWechat",l.JAPAN_ALIPAY="japanAlipay",l.JAPAN_CARD="japanCard",l.JAPAN_PAYPAY="japanPaypay",l.JAPAN_LINEPAY="japanLinepay",l.JAPAN_APPLEPAY="japanApplepay",l.JAPAN_UNIONPAY="japanUnionpay",l=_.a.Component,s()(v,l),t()(v,[{key:"_constructor",value:function(e){p()(v.prototype.__proto__||Object.getPrototypeOf(v.prototype),"_constructor",this).call(this,e),this.$$refs=new _.a.RefsArray}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(t=Object(A.genCompid)(t+"$compid__2566"),(t=o()(t,2))[0]),c=(t=t[1],this.__props),s=Object(P.a)("common"),i=void 0===(p=(j=c||{}).onCurrentPayment)?function(){}:p,p=void 0===(p=j.onSelect)?function(){}:p,u=j.isAlipayPayment,l=j.userInfo,v=void 0===(C=(j=j.shop||{}).city_code)?"":C,N=void 0===(C=j.country_code)?"":C,D=void 0===(C=j.currency)?"":C,j=Object(A.useState)(!1),w=(j=(C=o()(j,2))[0],C[1]),C=Object(A.useState)({id:"wechat",name:s.common_pay_wx,icon:b+"/img/order/weixin-pay.png"}),g=(C=o()(C,2))[0],S=C[1],E=(C=Object(A.useState)([]),(C=o()(C,2))[0]),I=C[1],$=(C=Object(A.useCallback)(r()(a.a.mark((function t(){var n,r;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,m({userId:Number(l.id),currency:["","¥","HKD","","SGD","TWD","JPY"][D]});case 3:200===(r=e.sent).status&&(n=r.code,r=void 0===(r=r.data)?[]:r,0===n)&&I(r),e.next=10;break;case 7:e.prev=7,e.t0=e.catch(0),f.a.pointScriptError({error:e.t0,page:"src/components/payment_way/payment_way.tsx"});case 10:case"end":return e.stop()}}),t,e,[[0,7]])}))),[D,l]),Object(A.useCallback)(r()(a.a.mark((function t(){var n,r;return a.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,y(["","¥","HKD","","SGD","TWD","JPY"][D]);case 3:200===(r=e.sent).status&&(n=r.code,r=void 0===(r=r.data)?[]:r,0===n)&&I(r),e.next=10;break;case 7:e.prev=7,e.t0=e.catch(0),f.a.pointScriptError({error:e.t0,page:"src/components/payment_way/payment_way.tsx"});case 10:case"end":return e.stop()}}),t,e,[[0,7]])}))),[D])),x=(Object(A.useEffect)((function(){var t;return Object(h.o)(N)&&(e.getFristDataList(),t=O.a.on("FIRST_DATA",(function(n){return Object(h.o)(N)&&e.getFristDataList(),t&&t.remove(),!1}))),Object(h.l)(v)&&e.getWireCardList(),function(){O.a.off("FIRST_DATA")}}),[v,N,C,$]),Object(A.useMemo)((function(){return[{id:d.WECHAT,name:s.common_pay_wx,icon:b+"/img/order/card_weixin.png"}]}),[v,N,E,u,s]));return Object(A.useEffect)((function(){x.length&&(S(x[0]),i(x[0]))}),[x[0].id,u,s]),C=Object(A.useCallback)((function(e){e.id===d.ADD_CARD_PAYMENT&&e.router?_.a.navigateTo({url:e.router}):(S(e),i(e)),w(!1)}),[u]),$=Object(A.useCallback)((function(){c.onBeforeSetPayment&&!c.onBeforeSetPayment()||x.length>=(c.ableSingleWay?1:2)&&w((function(e){return!e}))}),[j,u]),this.$AF0=$,this.$AF1=p,this.$AF2=C,E=Boolean(1<x.length),j&&A.propsManager.set({visible:j,onSelect:this.$AF1,modeOfPaymentList:x,onClose:this.$AF2,currentPayment:g},t,n),Object.assign(this.__state,{anonymousState__temp:E,$compid__2566:t,props:c,currentPayment:g,cdn:b,showSelementPayment:j,_i18n:s}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}}]),l=s=v,s.$$events=["$AF0"],s.$$componentPath="pages/group_meal/settlement/_settlement/payment_way/payment_way",t=l,_.a.memo(t),Component(n(0).default.createComponent(t))},937:function(e,t,n){e.exports=n.p+"pages/group_meal/settlement/_settlement/payment_way/payment_way.wxml"}},[[3255,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/settlement/_settlement/payment_way/payment_way.js");
 		__wxRoute = 'pages/group_meal/settlement/_settlement/payment_way/select_payment';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/settlement/_settlement/payment_way/select_payment.js';	define("pages/group_meal/settlement/_settlement/payment_way/select_payment.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[363],{2552:function(t,e,n){n(938)},2553:function(t,e,n){},3948:function(t,e,n){n.r(e),n(2552),e=n(1);var o,a=n.n(e),i=(e=n(5),n.n(e)),r=(e=n(6),e=n.n(e),n(3)),s=n.n(r),p=(r=n(9),n.n(r)),c=(r=n(7),r=n.n(r),n(0)),u=n.n(c),_=n(4),l=n(62),m=(n(2553),_.h.cdn);function y(){var t,e;i()(this,y);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=s()(this,(t=y.__proto__||Object.getPrototypeOf(y)).call.apply(t,[this].concat(o)))).$usedState=["loopArray906","$compid__2564","cdn","Status","modeOfPaymentList","currentPayment","_i18n"],t.$AF2Map={},t.customComponents=["SheetModal"],s()(t,e)}(_=o=o||{}).NORMAL="normal",_.CLOSE="close",_.MAINTAIN="maintain",_=u.a.Component,r()(y,_),e()(y,[{key:"_constructor",value:function(t){p()(y.prototype.__proto__||Object.getPrototypeOf(y.prototype),"_constructor",this).call(this,t),this.$$refs=new u.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(e=Object(c.genCompid)(e+"$compid__2564"),(e=a()(e,2))[0]),i=(e=e[1],void 0===(s=(_=this.__props||{}).onClose)?function(){}:s),r=_.currentPayment,s=void 0===(s=_.modeOfPaymentList)?[]:s,p=void 0===(u=_.onSelect)?function(){}:u,u=_.visible,_=Object(l.a)("common"),y=(this.$AF0=function(){return i(r)},this.$AF1=function(){return i(r)},s.map((function(e,n){e={$original:Object(c.internal_get_original)(e)};var a="select-payment-item-"+n;return t.$AF2Map[n="bidgz"+n]=function(){return function(t){t.status!==o.MAINTAIN&&(i(t),p(t))}(e.$original)},{$LS__temp2:a,_$indexKey:n,$original:e.$original}})));return c.propsManager.set({visible:u,onCancel:this.$AF0},e,n),Object.assign(this.__state,{loopArray906:y,$compid__2564:e,cdn:m,Status:o,modeOfPaymentList:s,currentPayment:r,_i18n:_}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){for(var e,n=arguments.length,o=Array(1<n?n-1:0),a=1;a<n;a++)o[a-1]=arguments[a];return this.$AF2Map[t]&&(e=this.$AF2Map)[t].apply(e,o)}}]),_=r=y,r.$$events=["$AF1","$AF2"],r.$$componentPath="pages/group_meal/settlement/_settlement/payment_way/select_payment",e=_,u.a.memo(e),Component(n(0).default.createComponent(e))},938:function(t,e,n){t.exports=n.p+"pages/group_meal/settlement/_settlement/payment_way/select_payment.wxml"}},[[3948,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/settlement/_settlement/payment_way/select_payment.js");
 		__wxRoute = 'pages/group_meal/settlement/_settlement/wallet_pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/settlement/_settlement/wallet_pop/index.js';	define("pages/group_meal/settlement/_settlement/wallet_pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[364],{2556:function(t,e,n){n(940)},2557:function(t,e,n){},3950:function(t,e,n){n.r(e),n(2556);var a,o,r=n(2),s=n.n(r),i=(r=n(8),n.n(r)),c=(r=n(1),n.n(r)),p=(r=n(5),n.n(r)),_=(r=n(6),r=n.n(r),n(3)),u=n.n(_),l=(_=n(9),n.n(_)),m=(_=n(7),_=n.n(_),n(0)),f=n.n(m),h=n(25),d=n(47),T=n(31),y=n(38),L=n(12),b=n(4),x=n(49);function g(){var t,e;p()(this,g);for(var n=arguments.length,a=Array(n),o=0;o<n;o++)a[o]=arguments[o];return(e=t=u()(this,(t=g.__proto__||Object.getPrototypeOf(g)).call.apply(t,[this].concat(a)))).$usedState=["anonymousState__temp","$compid__2563","wxPayment","_i18n","mixPayTip","unit","payment"],t.customComponents=["VerifyCode"],u()(t,e)}n(2557),(o=a=a||{}).WALLET_GIFT="WALLET_GIFT",o.WALLET_UN_GIFT="WALLET_UN_GIFT",o.UN_WALLET_GIFT="UN_WALLET_GIFT",o.UN_WALLET_UN_GIFT="UN_WALLET_UN_GIFT",o=f.a.Component,_()(g,o),r()(g,[{key:"_constructor",value:function(t){l()(g.prototype.__proto__||Object.getPrototypeOf(g.prototype),"_constructor",this).call(this,t),this.$$refs=new f.a.RefsArray}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=(e=Object(m.genCompid)(e+"$compid__2563"),(e=c()(e,2))[0]),a=(e=e[1],this.__props),o=Object(x.a)("settlement"),r=a.onColse,p=void 0===(F=a.orderPayment)?0:F,_=void 0===(F=a.orderTotal)?0:F,u=a.userId,l=a.tradeNo,g=a.paymentCallBack,A=a.mixStatus,w=a.unit,F=Object(m.useState)(""),$=(a=c()(F,2))[0],v=a[1],E=(F=Object(m.useMemo)((function(){return A?{WALLET_GIFT:"喜茶钱包+喜卡",WALLET_UN_GIFT:"喜茶钱包",UN_WALLET_GIFT:"喜卡",UN_WALLET_UN_GIFT:""}[A]:""}),[A]),a=Object(m.useMemo)((function(){var t=Object(h.c)(_,p);return 0<t&&"还需"+(o.sett_weapp||"")+"支付"+w+t}),[_,p,o.sett_weapp,o.sett_alipay,w]),Object(m.useMemo)((function(){return _<p?_:p}),[_,p])),O=Object(m.useCallback)(i()(s.a.mark((function e(){var n,a;return s.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,u){t.next=7;break}return f.a.showLoading({title:o.common_paying}),t.next=5,Object(d.p)();case 5:u=t.sent.data.id,f.a.hideLoading();case 7:return f.a.showLoading({title:o.common_paying}),t.next=10,Object(T.Ub)({password:$,paymentChannel:"HEYTEA_ONLINE",tradeNo:String(l),userId:u});case 10:a=t.sent,f.a.hideLoading(),n=a.code,a=a.msg,0!==n?t.next=17:(g&&g(),t.next=28);break;case 17:t.t0=n,t.next=500011===t.t0?20:500011===t.t0||500012===t.t0?23:27;break;case 20:return f.a.showToast({title:a,icon:"none"}),v(""),t.abrupt("break",28);case 23:return r(!1),L.a.showModal({content:{500011:"因密码输错多次，您的喜茶钱包暂被锁定，无法支付，请重新下单",500012:"订单支付失败，喜茶钱包余额不足，请重新下单，并选择其他支付方式"}[n],cancelText:"取消",confirmText:"重新下单",confirmColor:"#DBA871",onConfirmPress:function(){f.a.switchTab({url:b.u.menu})}}),t.abrupt("break",28);case 27:L.a.showModal({title:o.sett_pay_wallet_fail,content:""+o.sett_pay_fail_cause+a,showCancel:!1,confirmText:"确认",confirmColor:"#DBA871"});case 28:t.next=33;break;case 30:t.prev=30,t.t1=t.catch(0),y.a.pointScriptError({error:t.t1,page:"src/pages/index/settlement/index.tsx"});case 33:case"end":return t.stop()}}),e,t,[[0,30]])}))),[$]),k=(Object(m.useEffect)((function(){6===$.length&&O()}),[$,O]),function(t){t.length<7&&v((function(){return t}))}),I=(this.$AF0=function(){return r()},this.$AF1=function(t){t.stopPropagation()},this.$AF2=function(){return r()},Boolean(F.length));return m.propsManager.set({value:$,handleChangeInput:k,isPassword:!0},e,n),Object.assign(this.__state,{anonymousState__temp:I,$compid__2563:e,wxPayment:a,_i18n:o,mixPayTip:F,unit:w,payment:E}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){t.stopPropagation()}},{key:"$AF2",value:function(t){}}]),o=_=g,_.$$events=["$AF0","$AF1","$AF2"],_.$$componentPath="pages/group_meal/settlement/_settlement/wallet_pop/index",r=o,f.a.memo(r),Component(n(0).default.createComponent(r)),n.d(e,"MixWalletWithGiftStatus",(function(){return a}))},940:function(t,e,n){t.exports=n.p+"pages/group_meal/settlement/_settlement/wallet_pop/index.wxml"}},[[3950,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/settlement/_settlement/wallet_pop/index.js");
 		__wxRoute = 'pages/group_meal/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/index.js';	define("pages/group_meal/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[346],{1665:function(e,t,o){o(482)},1666:function(e,t,o){},3259:function(e,t,o){o.r(t),o(1665),t=o(1);var a=o.n(t),n=(t=o(27),o.n(t)),i=(t=o(16),o.n(t)),r=(t=o(2),o.n(t)),s=(t=o(8),o.n(t)),c=(t=o(5),o.n(t)),u=(t=o(6),t=o.n(t),o(3)),p=o.n(u),d=(u=o(9),o.n(u)),l=(u=o(7),u=o.n(u),o(15)),h=o(0),m=o.n(h),_=o(20),g=o(38),f=o(10),v=o(4),b=function(e,t){var o="";return e.forEach((function(e){e.product_ids.includes(t)&&(o=e.activity_name)})),o},S=function(e,t){var o,a=null;return t&&(a=function(e){var t,o=void 0===(t=e.id)?0:t,a=e.categoryAds,n=e.name,i=e.category_image_url;return{categoryAds:void 0===a?[]:a,category_image_url:void 0===i?"":i,id:o,name:void 0===n?"":n,bg_color:e.bg_color,type:"ComboCategory",products:(t=void 0===(t=e.combo_meals)?[]:t).map((function(e,t){var a=void 0===(a=e.combo_meal_no)?"":a,n=void 0===(n=e.name)?"":n,i=void 0===(i=e.desc)?"":i,r=void 0===(r=e.image)?"":r,s=void 0===(s=e.is_support_takeaway)||s,c=e.show_low_price,u=e.show_price,p=e.show_discount,d=e.show_reduce,l=e.stock,h=e.on_sale_time,m=e.start_time,_=e.end_time,g=e.user_left_count,v=e.highest_save,b=e.limit_by_day,S=e.limit_by_order,y=e.activity_no,w=void 0===(w=e.limit_days)?[]:w,k=void 0!==(k=e.appointable)&&k,x=e.appointment_type,C=(e=e.current_time,""+u),M=(c&&(C=c+"+"),c=[],f.a.getLang("","index"));return p&&p<10?c.push(f.a.template(M.combo_meal_discount_label1,{show_discount:p})):d&&0<d?c.push(f.a.template(M.combo_meal_discount_label2,{show_reduce:d})):u&&v&&0<v&&c.push(f.a.template(M.combo_meal_discount_label3,{highest_save:v})),{activity_ids:[],category_id:8888+o,description:i,has_box_fee:0,id:9999+t,combo_meal_no:a,images:[{id:0,url:r}],is_premade:0,is_single:!0,is_sold_out_forever:0,labels:[],name:n,show_trademark:!1,support_takeaway:s?1:0,videos:[],skus:[],specifications:[],price:C,discount_price:void 0,is_combo_product:!0,on_sale_time:h,combo_meal_has_stock:Boolean(l),start_time:m,end_time:_,user_left_count:g,highest_save:v,limit_by_day:b,limit_by_order:S,activity_no:y,show_discount:p,show_reduce:d,show_price:u,limit_days:w,combo_meal_labels:c,appointable:k,appointment_type:x,current_time:e}}))}}(t))&&(o=0<(t=a.products).filter((function(e){return e.combo_meal_has_stock})).length,t=0<t.filter((function(e){return e.on_sale_time})).length,o&&t?e.splice(0,0,a):e.push(a)),{composingProductData:e,cData:a}},y=(t()(w,[{key:"combData",get:function(){return this._combData}},{key:"menu",get:function(){return this._menu}},{key:"productsArr",get:function(){return this._productsArr}},{key:"memberActivities",get:function(){return this._memberActivities}},{key:"actived",get:function(){return this._actived}},{key:"soldOutList",get:function(){return this._soldOutList}}]),w);function w(e,t){c()(this,w);var o=void 0===(o=e.actived)?[]:o,n=e.activities,r=void 0===(r=e.categories)?[]:r,s=(e=e.combo_meal_category,function(e){return e&&e.length?e.reduce((function(e,t){return e.length&&e.some((function(e){return e.type===t.type}))||e.push(t),e}),[]):[]}(n=void 0===n?[]:n));r=function(e,t,o,n,r){for(var s=(r=v.c.isJapan(r=r.country_code))?300:280,c=r?300:280,u=[],p=[],d=0,l={},h=(t=(r=S(e,t)).cData,e=r.composingProductData),m=0;m<h.length;m++){for(var _=(M=h[m]).id,g=M.name,f=void 0===(f=M.bg_color)?"":f,y=void 0===(w=M.products)?[]:w,w=void 0===(w=M.label)?null:w,k=M.categoryAds,x=void 0===(x=M.category_image_url)?"":x,C=void 0===(C=M.gary_category_image_url)?"":C,M=void 0===(M=M.type)?"":M,D=[],T=180*(D=(k=void 0===k?[]:k)&&0<k.length?k.filter((function(e){return(void 0===(e=e.url)?"":e).startsWith("http")})):D).length+60,I=180*D.length+60,O=[],P=!1,$="",L=1,N=!1,R=[],A=0;A<y.length;A+=1){var H=(Oe=y[A]).id,j=Oe.name,B=Oe.description,U=Oe.intro,F=void 0===(F=Oe.images)?[]:F,E=Oe.is_single,V=Oe.is_single_spec,G=void 0!==(G=Oe.is_appointment_sell)&&G,J=Oe.is_join_queue,W=Oe.is_premade,z=Oe.has_box_fee,Y=void 0===(Y=Oe.name_image)?"":Y,q=void 0!==(q=Oe.show_trademark)&&q,K=Oe.labels,Q=void 0===(X=Oe.activity_ids)?[]:X,X=Oe.support_takeaway,Z=Oe.price,ee=Oe.discount_price,te=Oe.is_sold_out_forever,oe=void 0===(oe=Oe.skus)?[]:oe,ae=Oe.tax_rate,ne=Oe.take_self_rate,ie=Oe.un_include_tax_price,re=void 0===(re=Oe.un_include_discount_price)?-1:re,se=void 0===(se=Oe.include_take_self_tax_price)?0:se,ce=void 0!==(ce=Oe.is_combo_product)&&ce,ue=void 0===(ue=Oe.combo_meal_has_stock)||ue,pe=Oe.on_sale_time,de=Oe.start_time,le=Oe.end_time,he=Oe.user_left_count,me=Oe.highest_save,_e=Oe.limit_by_day,ge=Oe.limit_by_order,fe=Oe.activity_no,ve=Oe.combo_meal_no,be=Oe.show_discount,Se=Oe.show_price,ye=Oe.show_reduce,we=Oe.limit_days,ke=Oe.combo_meal_labels,xe=void 0!==(xe=Oe.appointable)&&xe,Ce=Oe.appointment_type,Me=Oe.current_time,De=Oe.product_tags,Te=Boolean(Oe.is_enable),Ie=!1,Oe=(ce&&(Te=ue,Ie=xe),Te&&(N=!0),Q&&0<Q.length&&(()=>{var e,t=a()(Q,1)[0],n=void 0===t?0:t;(t=o.find((function(e){return n===e.id})))&&(e=t.discount_fee,t=t.activity_name,P=!0,Number(e)<=L)&&($=t,L=Number(e))})(),ue=b(n,H),Oe.labels&&0<Oe.labels.length||1!==Oe.support_takeaway);T+=Oe?c:s,H={id:H,category_id:_,activity_ids:Q,category_name:g,name:j,description:B,intro:U,img_url:F&&0<F.length?F[0].url:v.c.hosts.cdn+"/img/common/icon_placeholder.png",images:F,is_single_specification:E,is_single_spec:V,is_join_queue:J,is_premade:W,labels:K,support_takeaway:X,skus:oe,price:Z,has_stock:Te,is_appointment_sell:G,discount_price:ee,is_sold_out_forever:te,has_box_fee:z,name_image:Y,show_trademark:q,combo_meal_labels:[],is_combo_product:!1,is_appointment:Ie,appointable:!1,on_sale_time:!1,product_activity_info:ue,un_include_tax_price:ie,un_include_discount_price:Number(re),include_take_self_tax_price:Number(se),tax_rate:ae,take_self_rate:ne,product_tags:De},ce&&(H=i()({},H,{is_combo_product:!0,on_sale_time:pe,start_time:de,end_time:le,user_left_count:he,highest_save:me,limit_by_day:_e,limit_by_order:ge,activity_no:fe,combo_meal_no:ve,show_discount:be,show_price:Se,show_reduce:ye,limit_days:we,combo_meal_labels:ke,appointable:xe,appointment_type:Ce,current_time:Me})),O.push(H),Te&&G||R.push(H),1<R.length||(I+=Oe?c:s)}k={name:g,data:O,id:_,hasStock:N,categoryAds:D,type:M?"ComboCategory":"CommonCategory",categoryImageUrl:x,grayCategoryImageUrl:C},1<(l[_]=R).length&&(T+=130,I+=130),u.push(k),D={id:_,name:g,label:w,bgColor:f,categoryImageUrl:x,grayCategoryImageUrl:C,height:T,narrowHeight:I,scrollTop:d,isShowMemberActivity:P,activityName:$,hasStock:N,type:M?"ComboCategory":"CommonCategory"},d+=T,p.push(D)}return{menu:p,productsArr:u,cData:t,soldOutList:l}}(r,e,s,n,t),e=r.menu,n=r.productsArr,t=r.cData,r=r.soldOutList,this._actived=o,this._memberActivities=s,this._menu=e,this._productsArr=n,this._combData=t,this._soldOutList=r}var k,x=o(165),C=o(30),M=o(12),D=o(206),T=o(28),I=o(279),O=o(46),P=o(36),$=o(40),L=o(99),N=o(13),R=(o(1666),o(127)),A=o(215),H=o(42),j=o(26),B=T.a.getSysInfo()||{},U=B.screenHeight,F=44+(G=B.statusBarHeight)+72,E=B.windowHeight+72+70-F-172,V=function(e){return e+"px"},G=(G=h.Component,u()(J,G),t()(J,[{key:"_constructor",value:function(e){d()(J.prototype.__proto__||Object.getPrototypeOf(J.prototype),"_constructor",this).call(this,e),this.imgIndexNumber=1,this.menuHashCode=0,this.apiTimeoutFlag=!0,this.$productListRef=Object(h.createRef)(),this.state={loading:!0,curCityNoShop:!1,curShopIsComingSoon:!1,menu:[],ads:[],viewProductsAds:[],adsTotalHeight:0,adsIsInit:!1,license:[],notice:[],orderActivityContents:[],products:[],showNetworkBlockTip:!1,phone:"",menuMaintainResData:null,shopMaintainResData:null,initTakeawayStatus:0,isShowRnPermissionPop:!1,isShowSearch:!1,attachments:null,soldOutList:{},scrollTop:0,openList:!1,enterpriseShopVisible:!1},this.localErrorModalFlag=!1,this.showEnterpriseModalFlag=!0,this.ignoreFetchData=!1,this.shareImgUrl=v.c.shareImgURL,this.shareTitle="",this.menuHashCode=0,this.apiTimeoutFlag=!0,this.comboData=null,this.flage=!1,this.$$refs=new m.a.RefsArray}},{key:"componentDidMount",value:(k=s()(r.a.mark((function e(){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:try{this.fetchData()}catch(e){g.a.pointScriptError({error:e,page:"pages/group_meal/index"})}C.a.getInstance().events.on(v.c.eventNames.refreshMenu,this.refreshMenuHandel);case 2:case"end":return e.stop()}}),e,this)}))),function(){return k.apply(this,arguments)})},{key:"componentWillUnmount",value:function(){C.a.getInstance().events.off(v.c.eventNames.refreshMenu,this.refreshMenuHandel),C.a.getInstance().events.off(v.c.eventNames.bindPhoneModal),this.props.cloudShoppingCart.setShop({})}},{key:"componentDidShow",value:function(){C.a.getInstance().events.trigger(v.c.eventNames.refreshMenuTakeawayState);var e=((e=Object(P.a)().getIndexTakeawayStatus())&&this.setState({initTakeawayStatus:Number(e||0)||0}),this.props.cloudShoppingCart);this.state.loading||this.ignoreFetchData||e.openDefaultShop||this.fetchData()}},{key:"onShareAppMessage",value:function(e){var t,o,a,n={title:this.shareTitle||f.a.getLang("","index").index_share_content,path:v.c.routes.menu,imageUrl:this.shareImgUrl,bgImgUrl:this.shareImgUrl};return"button"===e.from&&(e=P.b.getInstance().shareProductData)&&(n={title:void 0===(t=e.name)?"":t,path:v.c.routes.menu+"?productId="+(void 0===(o=e.productId)?1:o),imageUrl:e=void 0===(a=e.imgUrl)?"":a,bgImgUrl:e}),n}},{key:"componentDidHide",value:function(){this.props.cloudShoppingCart.showCartDetail=!1}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),o=Object(h.genCompid)(t+"$compid__3389"),n=(o=a()(o,2))[0],i=(o=o[1],Object(h.genCompid)(t+"$compid__3390")),r=(i=a()(i,2))[0],s=(i=i[1],Object(h.genCompid)(t+"$compid__3391")),c=(s=a()(s,2))[0],u=(s=s[1],Object(h.genCompid)(t+"$compid__3392")),p=(u=a()(u,2))[0],d=(u=u[1],Object(h.genCompid)(t+"$compid__3393")),l=(d=a()(d,2))[0],m=(d=d[1],Object(h.genCompid)(t+"$compid__3394")),_=(m=a()(m,2))[0],g=(m=m[1],Object(h.genCompid)(t+"$compid__3395")),f=(g=a()(g,2))[0],b=(g=g[1],Object(h.genCompid)(t+"$compid__3396")),S=(b=a()(b,2))[0],y=(b=b[1],Object(h.genCompid)(t+"$compid__3397")),w=(y=a()(y,2))[0],k=(y=y[1],Object(h.genCompid)(t+"$compid__3398")),x=(k=a()(k,2))[0],C=(k=k[1],Object(h.genCompid)(t+"$compid__3399")),M=(C=a()(C,2))[0],D=(C=C[1],Object(h.genCompid)(t+"$compid__3400")),T=(D=a()(D,2))[0],I=(D=D[1],Object(h.genCompid)(t+"$compid__3401")),O=(I=a()(I,2))[0],P=(I=I[1],Object(h.genCompid)(t+"$compid__3402")),$=(P=a()(P,2))[0],L=(P=P[1],t=Object(h.genCompid)(t+"$compid__3403"),(t=a()(t,2))[0]),N=(t=t[1],(ee=this.__state).loading),R=ee.menu,A=ee.ads,H=ee.adsTotalHeight,j=ee.viewProductsAds,B=ee.products,G=ee.notice,J=ee.curCityNoShop,W=ee.showNetworkBlockTip,z=ee.shopMaintainResData,Y=ee.menuMaintainResData,q=void 0!==(q=ee.adsIsInit)&&q,K=ee.isShowRnPermissionPop,Q=ee.isShowSearch,X=ee.soldOutList,Z=ee.openList,ee=ee.enterpriseShopVisible,te=(oe=this.__props||{}).cloudShoppingCart,oe=oe.menuStore,ae=te.shop,ne=!(ne=te.isShopStockIsTight)&&te.isShopSupportAppointment,ie=(te=(A=void 0===A?[]:A).filter((function(e){return"index"===e.position})),A={height:U+72+"px",transform:"translateY(-"+(Z?72:0)+"px)"},V(ne?172:104)),re=(oe=(oe||{}).groupMenuGrayStatus,Object(h.internal_inline_style)({})),se=Object(h.internal_inline_style)({height:U+"px"}),ce=(A=Object(h.internal_inline_style)(A),V(F)),ue=1===oe?V(ne?E:68+E):null,pe=(ne=0===oe?V(ne?E:68+E):null,this.$AF0=function(){e.setState({enterpriseShopVisible:!1})},Boolean(Q));return h.propsManager.set({identityPath:v.c.routes.menu},o,n),h.propsManager.set({title:"阿喜团餐",isShowSearch:Q,handleToggleSearch:this.handleToggleSearch},i,r),h.propsManager.set({isOpen:Z,headerImageHeight:ce},s,c),h.propsManager.set({customHeight:ie},u,p),1===oe&&h.propsManager.set({customHeight:ue,notices:G,menu:R,products:B,viewProductsAds:j,banners:te,adsTotalHeight:H,onProductPositioning:this.onProductPositioning,adsIsInit:q,isParty:!1,soldOutList:X,onOpenList:this.onOpenList},d,l),0===oe&&h.propsManager.set({customHeight:ne,notices:G,menu:R,products:B,viewProductsAds:j,banners:te,adsTotalHeight:H,onProductPositioning:this.onProductPositioning,adsIsInit:q,isParty:!1,soldOutList:X,onOpenList:this.onOpenList},m,_),pe&&h.propsManager.set({products:B,onProductPositioning:this.onProductPositioning,curCityNoShop:J,handleToggleSearch:this.handleToggleSearch},g,f),0<te.length&&h.propsManager.set({imgUrls:te},b,S),1===oe&&h.propsManager.set({isParty:!1,shareImgUrl:this.shareImgUrl,onGrayRetry:this.onGrayRetry},y,w),0===oe&&h.propsManager.set({isParty:!1,shareImgUrl:this.shareImgUrl},k,x),h.propsManager.set({loading:N},C,M),K&&h.propsManager.set({handleCloseRnPremissToSetting:this.handleCloseRnPremissToSetting,handleRedierctChooseStore:this.handleRedierctChooseStore},D,T),W&&h.propsManager.set({onReload:this.networkErrorReloadData},I,O),(z||Y)&&h.propsManager.set({result:z||Y,reFetchData:this.fetchData},P,$),ee&&h.propsManager.set({shop:ae,onClose:this.$AF0},t,L),this.$$refs.pushRefs([{type:"component",id:"cegez",refName:"",fn:this.$productListRef},{type:"component",id:"cegfz",refName:"",fn:this.$productListRef}]),Object.assign(this.__state,{anonymousState__temp:re,anonymousState__temp2:se,anonymousState__temp3:A,anonymousState__temp4:ce,anonymousState__temp5:ue,anonymousState__temp6:ne,anonymousState__temp7:pe,$compid__3389:o,$compid__3390:i,$compid__3391:s,$compid__3392:u,$compid__3393:d,$compid__3394:m,$compid__3395:g,$compid__3396:b,$compid__3397:y,$compid__3398:k,$compid__3399:C,$compid__3400:D,$compid__3401:I,$compid__3402:P,$compid__3403:t,groupMenuGrayStatus:oe,bannerUrls:te}),this.__state}},{key:"$AF0",value:function(e){}}]),u=B=J,B.$$events=[],B.$$componentPath="pages/group_meal/index",u);function J(){var e,t,o=this;c()(this,J);for(var u,d,l,h,_,b,S=arguments.length,w=Array(S),k=0;k<S;k++)w[k]=arguments[k];return(t=e=p()(this,(t=J.__proto__||Object.getPrototypeOf(J)).call.apply(t,[this].concat(w)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","$compid__3389","$compid__3390","$compid__3391","$compid__3392","$compid__3393","$compid__3394","$compid__3395","$compid__3396","$compid__3397","$compid__3398","$compid__3399","$compid__3400","$compid__3401","$compid__3402","$compid__3403","groupMenuGrayStatus","bannerUrls","isShowRnPermissionPop","curCityNoShop","showNetworkBlockTip","shopMaintainResData","menuMaintainResData","enterpriseShopVisible","loading","curShopIsComingSoon","menu","ads","viewProductsAds","adsTotalHeight","adsIsInit","license","notice","orderActivityContents","products","phone","initTakeawayStatus","isShowSearch","attachments","soldOutList","scrollTop","openList","__fn_on","shoppingBagStore","cloudShoppingCart","user","menuStore"],e.config={disableScroll:!0,allowsBounceVertical:"NO",enablePullDownRefresh:!1,navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES",titleBarColor:"#FEFFFA",navigationBarTitleText:"",defaultTitle:""},e.refreshMenuHandel=function(){e.state.loading||e.setState({loading:!0}),e.showEnterpriseModalFlag=!0,e.fetchData()},e.pullDownRefresh=function(){m.a.showLoading({title:f.a.getLang("","index").common_loading}),e.fetchData()},e.fetchData=s()(r.a.mark((function t(){var a,n,i,s,c,u,p,d,l;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:M.a.hideLoading(),a=new Date,n=(p=e.props.cloudShoppingCart).shop,p=p.openDefaultShop,i=(i=e.$router.params||{}).shopId,s=(c=e.props.user).setUserLocation,c=null,u="",t.t0=!0,t.next=t.t0===!Number.isNaN(Number(i))?12:t.t0===(!Number.isNaN(Number(n.id))&&!p)?15:17;break;case 12:return c=Number(i),e.$router.params.shopId="setNull",t.abrupt("break",18);case 15:return c=n.id,t.abrupt("break",18);case 17:return t.abrupt("break",18);case 18:return t.next=20,Object(O.b)({isConfirm:!c});case 20:(p=t.sent)&&(u=(d=void 0===(d=p.longitude)?0:d)+","+(l=void 0===(l=p.latitude)?0:l),s({longitude:d,latitude:l})),t.t1=!0,t.next=t.t1===(""===u&&null===c)?25:t.t1===!c?30:35;break;case 25:return t.next=27,e.getShop({openDefaultShop:!0});case 27:return(d=t.sent)&&(e.getMenu(d.id),e.getNotices(d.id),e.getAds(d.id)),t.abrupt("break",38);case 30:return t.next=32,e.getShop({shopId:c,location:u});case 32:return(l=t.sent)&&(e.getMenu(l.id),e.getNotices(l.id),e.getAds(l.id)),t.abrupt("break",38);case 35:return e.getShop({shopId:c,location:u}).then((function(e){(new Date).getTime(),a.getTime()})),c&&(e.getMenu(c),e.getNotices(c),e.getAds(c)),t.abrupt("break",38);case 38:case"end":return t.stop()}}),t,o)}))),e.networkErrorReloadData=s()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:M.a.showToast({title:f.a.getLang("","index").common_loading,icon:"none",mask:!0}),e.fetchData();case 2:case"end":return t.stop()}}),t,o)}))),e.showNetworkBlock=function(){e.state.showNetworkBlockTip?M.a.showToast({title:f.a.getLang("","index").common_reload_failed,icon:"none"}):e.setState({showNetworkBlockTip:!0})},e.getShop=(b=s()(r.a.mark((function t(a){var n,c,u,p,d,l,h=void 0===(l=a.shopId)?null:l,_=void 0===(l=a.location)?"":l,f=void 0!==(l=a.openDefaultShop)&&l;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.lastShopId!==h&&(e.showEnterpriseModalFlag=!0),e.lastShopId=h,c=(n=(d=e.props).cloudShoppingCart).grouponDateDay,u=n.setOpenDefaultShopId,p=d.shoppingBagStore.shopIsComingSoon,d=(()=>{var t=s()(r.a.mark((function t(){var a,s,d;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,a={grouponDate:c,location:_},h&&(a=i()({},a,{id:h})),f)return t.next=6,Object($.p)({onlyUnauthorizedShop:!0});t.next=9;break;case 6:t.t0=t.sent,t.next=12;break;case 9:return t.next=11,Object(L.h)(a);case 11:t.t0=t.sent;case 12:if(s=t.t0,M.a.hideLoading(),e.setState({shopMaintainResData:0<=[500001,500002,503001].indexOf(Number(s.code))?s:null}),0===s.code)return d=void 0===(d=s.data)?{}:d,f&&u(d.id),e.apiTimeoutFlag=!1,n.setShop(d),e.state.showNetworkBlockTip?e.setState({curCityNoShop:!1,curShopIsComingSoon:!!p,showNetworkBlockTip:!1},(function(){m.a.showTabBar({animation:!1})})):e.setState({curCityNoShop:!1,curShopIsComingSoon:!!p}),N.a.postUserBase({type:"show",data:{shop_id:d.id,shop_name:d.name,action_type:"menu"}}),setTimeout((function(){e.showEnterpriseShopModal()}),500),t.abrupt("return",d);t.next=27;break;case 27:return e.setState({curCityNoShop:1206===s.code,loading:!1}),1206===s.code&&(e.apiTimeoutFlag=!1),-1===[0,1206,1207,1002,401,500001,500002,503001].indexOf(Number(s.code))?e.showNetworkBlock():(m.a.showTabBar({animation:!1}),e.setState({showNetworkBlockTip:!1})),t.abrupt("return",null);case 31:t.next=38;break;case 33:t.prev=33,t.t1=t.catch(0),M.a.hideLoading(),e.showNetworkBlock(),g.a.pointScriptError({error:t.t1,page:"pages/group_meal/index"});case 38:case"end":return t.stop()}}),t,o,[[0,33]])})));return function(){return t.apply(this,arguments)}})(),e.apiTimeoutFlag&&setTimeout((function(){e.apiTimeoutFlag&&(e.apiTimeoutFlag=!1,e.fetchData())}),6e3),t.next=9,d();case 9:return t.abrupt("return",t.sent);case 10:case"end":return t.stop()}}),t,o)}))),function(e){return b.apply(this,arguments)}),e.chunkProducts=function(){var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:[],t=[];try{return e.forEach((function(e){var o=void 0===(o=e.data)?[]:o,a=0<t.length?t[t.length-1]:[];a.reduce((function(e,t){return(void 0===(t=t.data)?[]:t).length+e}),0)+o.length<=30?(a.push(e),0===t.length&&t.push(a)):t.push([e])})),t}catch(t){return Object(I.a)(e,5)}},e.showEnterpriseShopModal=function(){var t=((e.props.cloudShoppingCart||{}).shop||{}).shop_enterprise_discount_activity_info;e.showEnterpriseModalFlag&&t&&t.enterMenuPrompt&&(e.showEnterpriseModalFlag=!1,e.setState({enterpriseShopVisible:!0}))},e.fetchMenuDataV2=(_=s()(r.a.mark((function t(a){var n,i,s,c,u,p,d;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=(c=e.props.cloudShoppingCart).takeoutAddress,c=c.grouponDateDay,i=!!i,t.next=4,Object(R.a)({shopId:a,isTakeaway:Number(i),appointmentDate:c});case 4:if((n=t.sent).data)return s=(i=n.data).dynamic_menu,c=i.static_menu,t.next=9,Object(R.k)(c);t.next=18;break;case 9:return u=t.sent,p=e.menuHashCode,d={categories:[],menu_tab_config_vo:s.menu_tab_config_vo},e.menuHashCode="",s&&(e.menuHashCode=""+u.data_version2+s.version,d.categories=Object(A.a)({staticMenu:u,dynamicMenu:s})),t.abrupt("return",{errorCode:n.code,hasVersionChange:!p||e.menuHashCode!==p,menuData:d});case 18:throw new Error("fetchMenuDataV2 group error "+n.code);case 19:case"end":return t.stop()}}),t,o)}))),function(e){return _.apply(this,arguments)}),e.getMenu=(h=s()(r.a.mark((function t(a){var n,i,s,c,u,p,d;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=(n=e.props.menuStore).fetchGrayStatus,t.next=4,i({shopId:a,isGroup:!0});case 4:if(s={shopId:a,grayRes:i=t.sent,startTime:Date.now(),error:"",syncMenuHandleTime:0,asyncMenuHandleTime:0,fetchCosTime:0,cacheAsyncMenuPromiseResult:"",cosUrl:"",errCode:0,isGroup:!0},t.prev=6,i)return e.menuHashCode="",t.next=11,n.refreshMenu(n.isGroupTakeaway?H.a.GroupTakeaway:H.a.GroupSelf,{failCallback:function(t){s.error=t,e.setState({loading:!1,menuMaintainResData:null,showNetworkBlockTip:!0})},onAsyncMenuLoaded:function(){s.asyncMenuHandleTime=Date.now(),n.groupMenuStaticData&&(s.cacheAsyncMenuPromiseResult=n.groupMenuStaticData.cacheAsyncMenuPromiseResult)}});t.next=32;break;case 11:if(c=t.sent,u=n.groupMenu,p=n.groupMenuStaticData,s.syncMenuHandleTime=Date.now(),s.fetchCosTime=p?p.cosTime:0,s.cosUrl=p?p.cosUrl:"",c)return u&&u.menuCateList&&0<u.menuCateList.length&&(p=u.menuCateList.concat([]),d={},u.menuCateList.map((function(e){d[e.id+""]=e.saleoutProducts.concat([])})),j.a.script("fetch v3 group menu success ","/index/getMenuV3",s),e.setState({loading:!1,menu:u?u.menuCateList:[],products:p,soldOutList:d})),t.abrupt("return");t.next=19;break;case 19:u?(s.errCode=u.errCode,j.a.script("fetch v3 group menu fail ","/index/getMenuV3",s),t.t0=u.errCode,t.next=500001===t.t0||500002===t.t0||503001===t.t0?25:27):t.next=29;break;case 25:return e.setState({loading:!1,menuMaintainResData:{code:u.errCode,data:null,msg:""}}),t.abrupt("break",29);case 27:return e.setState({loading:!1,menuMaintainResData:null}),t.abrupt("break",29);case 29:j.a.script("fetch v3 group menu fail ","/index/getMenuV3",s),t.next=33;break;case 32:e.getMenuV2(a);case 33:t.next=43;break;case 35:t.prev=35,t.t1=t.catch(6),j.a.script("fetch v3 group menu fail ","/index/getMenuV3",{reportFetchV3Menu:s,error:t.t1&&t.t1.toString()}),e.menuHashCode=0,e.setState({loading:!1,menuMaintainResData:null,showNetworkBlockTip:!0}),m.a.hideLoading(),m.a.stopPullDownRefresh(),g.a.pointScriptError({error:t.t1,page:"pages/group_meal/index"});case 43:case"end":return t.stop()}}),t,o,[[6,35]])}))),function(e){return h.apply(this,arguments)}),e.getMenuV2=(l=s()(r.a.mark((function t(a){var i,s,c,u,p,d,l,h,_,v;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,i=(i=e.props.cloudShoppingCart).shop,f.a.getLang("","index"),t.next=6,e.fetchMenuDataV2(a);case 6:s=(u=t.sent).menuData,c=u.errorCode,u=u.hasVersionChange,m.a.stopPullDownRefresh(),m.a.hideLoading(),p=[],t.t0=c,t.next=0===t.t0?17:1125===t.t0?19:1202===t.t0||1703===t.t0?22:500001===t.t0||500002===t.t0||503001===t.t0?26:29;break;case 17:return u?(v=new y(s,i),d=v.menu,l=v.soldOutList,e.comboData=v.combData,h=e.chunkProducts(p=v.productsArr),_=function t(){var o=0<arguments.length&&void 0!==arguments[0]?arguments[0]:1;h.length>o&&e.setState((function(e){(e=e.products||[]).push.apply(e,n()(h[o]))}),(function(){t(o+1),o+1===h.length&&e.$productListRef.current&&e.$productListRef.current.getProductListHeight(p)}))},e.setState({menu:d,products:h[0],loading:!1,menuMaintainResData:null},_),e.setState({soldOutList:l})):(p=(v=e.state.products)||[],e.setState({loading:!1,menuMaintainResData:null})),t.abrupt("break",32);case 19:return e.menuHashCode=0,e.setState({curShopIsComingSoon:!0,menu:[],products:[],loading:!1,menuMaintainResData:null}),t.abrupt("break",32);case 22:return e.menuHashCode=0,e.setState({menu:[],products:[],loading:!1,menuMaintainResData:null}),g.a.pointBusinessError({url:"/api/service-portal/vip/shop/"+a+"/categories",code:""+c,error:"data"}),t.abrupt("break",32);case 26:return e.menuHashCode=0,e.setState({loading:!1,menuMaintainResData:{code:c,data:s,msg:""}}),t.abrupt("break",32);case 29:return e.menuHashCode=0,e.setState({curShopIsComingSoon:!1,menu:[],products:[],loading:!1,menuMaintainResData:null}),t.abrupt("break",32);case 32:t.next=42;break;case 34:t.prev=34,t.t1=t.catch(0),e.menuHashCode=0,e.setState({loading:!1,menuMaintainResData:null,showNetworkBlockTip:!0}),m.a.hideLoading(),m.a.stopPullDownRefresh(),g.a.pointScriptError({error:t.t1,page:"pages/group_meal/index"});case 42:case"end":return t.stop()}}),t,o,[[0,34]])}))),function(e){return l.apply(this,arguments)}),e.getNotices=(d=s()(r.a.mark((function t(a){var n,i,s,c;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,Object($.Y)({shopId:a});case 3:0===(c=t.sent).code&&(n=(c=c.data).notice,i=void 0===(i=c.license)?[]:i,s=void 0===(s=c.activity_texts)?[]:s,c=void 0===(c=c.attachments)?[]:c,e.setState({notice:(n=void 0===n?[]:n)||[],license:i||[],attachments:c,orderActivityContents:s||[]})),t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0),g.a.pointScriptError({error:t.t0,page:"pages/group_meal/index"});case 10:case"end":return t.stop()}}),t,o,[[0,7]])}))),function(e){return d.apply(this,arguments)}),e.getAds=(u=s()(r.a.mark((function t(a){var n,s,c,u,p,d,l,h;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,Object(L.m)({shop_id:a,policyType:1});case 3:if(c=(s=(s=t.sent)||{}).code,n=(s=(void 0===(s=s.data)?{}:s)||{}).hash_code,s=void 0===(s=s.shop_advertise)?[]:s,0===c&&s&&s.filter){if(n===e.adsHash)return t.abrupt("return");t.next=9}else t.next=21;break;case 9:e.adsHash=n,c=0,u=(s||[]).filter((function(e){return"share"===e.position})),e.shareTitle="",e.shareImgUrl=v.c.shareImgURL,0<u.length&&(h=(u=u[u.length-1]).image_url,u=u.content,e.shareImgUrl=h=void 0===h?v.c.shareImgURL:h,e.shareTitle=u||""),0<(p=e.sortAds(s||[])||[]).length&&(T.a.getSysInfo(),T.a.getLayoutRatio(),d=310*T.a.getLayoutRatio(),l=16*T.a.getLayoutRatio(),c=p.reduce((function(e,t){var o=t.image_width,a=void 0===(a=t.image_height)?"611":a;return"swiper"===(void 0===(t=t.view_type)?"":t)||0<Number(void 0===o?"548":o)&&0<Number(a)?e+l+d:e}),0)+l||0),clearTimeout(e.adsTimeOut),h=p.map((function(e){var t=i()({},e);return e&&(t.view_type="extempore"),t})),e.setState({ads:s||[],adsTotalHeight:Math.ceil(c),viewProductsAds:h,adsIsInit:!0}),e.adsTimeOut=setTimeout((function(){e.setState({viewProductsAds:p})}),200);case 21:t.next=26;break;case 23:t.prev=23,t.t0=t.catch(0),g.a.pointScriptError({error:t.t0,page:"pages/group_meal/index"});case 26:case"end":return t.stop()}}),t,o,[[0,23]])}))),function(e){return u.apply(this,arguments)}),e.openSetting=s()(r.a.mark((function t(){var a;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.ignoreFetchData=!0,t.prev=1,t.next=4,D.a.openSetting();case 4:a=t.sent,e.ignoreFetchData=!1,a&&(a.authSetting["scope.userLocation"]||a.authSetting.location)&&setTimeout((function(){e.fetchData()}),500),t.next=13;break;case 9:t.prev=9,t.t0=t.catch(1),g.a.pointScriptError({error:t.t0,page:"pages/group_meal/index"}),e.ignoreFetchData=!1;case 13:case"end":return t.stop()}}),t,o,[[1,9]])}))),e.checkLocalStorageShop=s()(r.a.mark((function t(){var a,n;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n=((a=((a=e.props.shoppingBagStore)||{}).takeoutAddress)||{}).id,m.a.navigateTo(a?{url:v.c.routes.shoppingAddress+"?addressId="+n+"&isGroupMeal=true&isConfirmAfterBack=true"}:{url:v.c.routes.groupSelectShop});case 4:case"end":return t.stop()}}),t,o)}))),e.sortAds=function(){var t=0<arguments.length&&void 0!==arguments[0]?arguments[0]:[],o=[],a={};return e.imgIndexNumber+=1,t.forEach((function(t){var n=t.ad_position_index;"product"===t.position&&(t.view_type="img",a[t.ad_position_index]?(a[t.ad_position_index].list.push(JSON.parse(JSON.stringify(t))),o[a[t.ad_position_index].index].view_type="swiper",o[a[t.ad_position_index].index].img_items=a[t.ad_position_index].list):(o.push(JSON.parse(JSON.stringify(t))),a[t.ad_position_index]={keys:e.imgIndexNumber.toString()+n,index:o.length-1,list:[t]}))})),o},e.onProductPositioning=function(t,o){var n=e.props.shoppingBagStore.setScrollIntoView,i=void 0===(r=(e.state||{}).soldOutList)?{}:r,r=o||"p-index-list-pro-"+t;if(!o&&0!==t){var s=!1,c=0;if((o=e.state.products).map((function(e){e=e.id;var o=(o=(o=i&&i[e]||[])&&o.slice&&o.slice(1)||[])?o.filter((function(e){return e.id===t})):[];(o=a()(o,1)[0])&&0===c&&!o.has_stock&&(s=!0,c=e)})),s)return void C.a.getInstance().events.trigger(v.c.eventNames.openCategorySoldOutMore,{category_id:c,product_id:t})}n(r)},e.handleRedierctChooseStore=function(){e.setState({isShowRnPermissionPop:!1}),m.a.navigateTo({url:v.c.routes.chooseShop})},e.handleCloseRnPremissToSetting=function(){e.setState({isShowRnPermissionPop:!1})},e.handleToggleSearch=function(t){e.setState({isShowSearch:t})},e.onOpenList=function(t){e.state.openList!==t&&e.setState({openList:t||!1})},e.onGrayRetry=function(){e.getMenu(e.props.cloudShoppingCart.shop.id)},e.customComponents=["LoginWrapper","HeaderWrapper","HeaderImage","ShopInfoBox","ProductListGray","ProductList","Search","Banner","ShopInfoPop","ShopState","ProductDetailV3","ProductDetail","ShoppingBagBase","Loading","LocationAccessAllowed","CityNoShopTip","NetworkError","Maintain","EnterpriseShopModal"],p()(e,t)}G.defaultProps={user:x.a.user},G=Object(l.a)([Object(_.inject)("user","shoppingBagStore","activityStore","cloudShoppingCart","menuStore"),_.observer],G),Component(o(0).default.createComponent(G,!0))},482:function(e,t,o){e.exports=o.p+"pages/group_meal/index.wxml"}},[[3259,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/index.js");
 		__wxRoute = 'pages/group_meal/activity/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/activity/index.js';	define("pages/group_meal/activity/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[344],{1667:function(t,e,n){n(483)},1668:function(t,e,n){},3450:function(t,e,n){n.r(e),n(1667),e=n(1);var a,i=n.n(e),o=(e=n(2),n.n(e)),c=(e=n(8),n.n(e)),s=(e=n(5),n.n(e)),r=(e=n(6),e=n.n(e),n(3)),p=n.n(r),l=(r=n(9),n.n(r)),u=(r=n(7),r=n.n(r),n(0)),m=n.n(u),_=n(11),g=n(10),h=n(14),d=n(48),y=n(12),f=n(19),b=n(99),v=n(18),k=n(22),O=n(90),$=(n(1668),n(144));function S(){var t,e,n=this;s()(this,S);for(var a=arguments.length,i=Array(a),r=0;r<a;r++)i[r]=arguments[r];return(e=t=p()(this,(e=S.__proto__||Object.getPrototypeOf(S)).call.apply(e,[this].concat(i)))).config={allowsBounceVertical:"NO"},t.$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","$compid__3283","$compid__3284","imageUrl","appointmentModalVisible"],t.initialize=c()(o.a.mark((function e(){var a;return o.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,y.a.showLoading({title:g.a.getLang(h.a.lang,"group_meal").common_loading}),e.next=4,Object(b.f)();case 4:if(0===(a=e.sent).code&&a.data)return t.setState({imageUrl:a.data.imagePath}),e.abrupt("return");e.next=8;break;case 8:e.next=12;break;case 10:e.prev=10,e.t0=e.catch(0);case 12:y.a.hideLoading(),y.a.showToast({title:"活动图片获取失败",icon:"none"});case 14:case"end":return e.stop()}}),e,n,[[0,10]])}))),t.handleOrderClick=function(){v.b.reset(k.a.code)},t.handleCustomServiceClick=function(){Object($.a)("group")},t.handleMakeGroupClick=function(){h.a.checkLoginPipeline({triggerPath:k.a.groupMealActivity,loginCallBack:function(){t.setState({appointmentModalVisible:!0})}})},t.customComponents=["HtLoginWrapper","SafeBottomView","GroupAppointmentModal"],p()(t,e)}a=m.a.Component,r()(S,a),e()(S,[{key:"_constructor",value:function(t){l()(S.prototype.__proto__||Object.getPrototypeOf(S.prototype),"_constructor",this).call(this,t),this.scrollH=Object(f.d)(144,!1,!1,Object(O.e)()),this.state={imageUrl:void 0,appointmentModalVisible:!1},this.$$refs=new m.a.RefsArray}},{key:"componentDidMount",value:function(){Object(d.b)("阿喜团餐"),this.initialize()}},{key:"onShareAppMessage",value:function(){return{title:"阿喜团餐，点击立即预订",path:"pages/group_meal/activity/index",imageUrl:Object(_.c)("/img/group_meal/activity/img_share.png",-1),bgImgUrl:Object(_.c)("/img/group_meal/activity/share_alipay.png",-1)}}},{key:"_createData",value:function(){var t=this,e=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),n=Object(u.genCompid)(e+"$compid__3283"),a=(n=i()(n,2))[0],o=(n=n[1],e=Object(u.genCompid)(e+"$compid__3284"),(e=i()(e,2))[0]),c=(e=e[1],(s=this.__state).imageUrl),s=s.appointmentModalVisible,r=Boolean(c)?Object(u.internal_inline_style)({width:"100%",height:Object(f.k)(6e3)}):null,p=(this.$AF0=function(){y.a.hideLoading()},this.$AF1=function(){y.a.hideLoading(),y.a.showToast({title:"活动图片获取失败",icon:"none"})},Object(_.c)("/img/group_meal/activity/ic_order.png")),l=Object(u.internal_inline_style)({display:"flex",flexDirection:"column",alignItems:"center"}),m=Object(_.c)("/img/group_meal/activity/ic_custom_service.png");return this.$AF2=function(){t.setState({appointmentModalVisible:!1})},c=Boolean(c),u.propsManager.set({identityPath:k.a.groupMealActivity,subtitle:"登录后可获得团餐专属优惠，享受更好的服务体验"},n,a),u.propsManager.set({visible:s,onClose:this.$AF2},e,o),Object.assign(this.__state,{anonymousState__temp:r,anonymousState__temp2:p,anonymousState__temp3:l,anonymousState__temp4:m,anonymousState__temp5:c,$compid__3283:n,$compid__3284:e}),this.__state}},{key:"$AF0",value:function(t){}},{key:"$AF1",value:function(t){}},{key:"$AF2",value:function(t){}}]),a=r=S,r.$$events=["$AF0","$AF1","handleOrderClick","handleCustomServiceClick","handleMakeGroupClick"],r.$$componentPath="pages/group_meal/activity/index",(e=a).config={allowsBounceVertical:"NO"},Component(n(0).default.createComponent(e,!0))},483:function(t,e,n){t.exports=n.p+"pages/group_meal/activity/index.wxml"}},[[3450,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/activity/index.js");
 		__wxRoute = 'pages/group_meal/select_shop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/select_shop/index.js';	define("pages/group_meal/select_shop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[353],{1669:function(e,t,o){o(484)},1670:function(e,t,o){},3452:function(e,t,o){o.r(t),o(1669),t=o(27);var n,a=o.n(t),i=(t=o(2),o.n(t)),c=(t=o(8),o.n(t)),r=(t=o(16),o.n(t)),s=(t=o(1),o.n(t)),u=(t=o(5),o.n(t)),d=(t=o(6),t=o.n(t),o(3)),p=o.n(d),l=(d=o(9),o.n(d)),h=(d=o(7),d=o.n(d),o(11)),m=o(19),_=o(0),b=o.n(_),f=o(46),g=o(12),y=o(21),x=o(18),v=o(4),k=o(26),O=o(29),$=o(14),A=o(10),j=o(48),S=o(99),C=o(74),F=o(13),L=(o(1670),v.c.routes),M=v.c.hosts;function w(){var e,t;u()(this,w);for(var o=arguments.length,n=Array(o),a=0;a<o;a++)n[a]=arguments[a];return(t=e=p()(this,(e=w.__proto__||Object.getPrototypeOf(w)).call.apply(e,[this].concat(n)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp3","anonymousState__temp4","anonymousState__temp5","state","loopArray1208","$compid__3319","$compid__3320","$compid__3321","hosts","showNoMore","common_search","expandText","undefined","common_no_more"],e.$AF5Map={},e.customComponents=["HtMap","ItemShop","ShopSkeleton","NoMore","SearchShopModal"],p()(e,t)}n=b.a.Component,d()(w,n),t()(w,[{key:"_constructor",value:function(e){l()(w.prototype.__proto__||Object.getPrototypeOf(w.prototype),"_constructor",this).call(this,e),this.$$refs=new b.a.RefsArray}},{key:"_createData",value:function(){var e,t,o=this,n=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),u=Object(_.genCompid)(n+"$compid__3319"),d=(u=s()(u,2))[0],p=(u=u[1],Object(_.genCompid)(n+"$compid__3320")),l=(p=s()(p,2))[0],b=(p=p[1],Object(_.genCompid)(n+"$compid__3321")),w=(b=s()(b,2))[0],E=(b=b[1],(J=A.a.getLang(R=($.a||{}).lang,"index")).store_all_district),I=J.store_map_open,T=J.store_map_off,N=J.store_far_tip,z=(J=A.a.getLang(R,"common")).common_cancel,V=J.common_ensure,R=J.common_search,B=J.common_no_more,D=J.common_loading,G=Object(_.useRef)(),P=Object(_.useRef)(void 0),q=Object(_.useRef)(),J=Object(_.useReducer)((function(e,t){return r()({},e,t)}),{latitude:23.132,longitude:113.266,isExpand:!0,selectAddress:"广州市 "+(E||"--"),shopList:void 0,itemSelectedIndex:0,scrollToIndex:void 0,markers:[],useGoogleMap:!1,searchShopModalVisible:!1}),K=(J=s()(J,2))[0],U=J[1],W=(J=Object(_.useMemo)((function(){var e=K.isExpand?488:0;return Object(m.d)(108+e+90,!1,!1)}),[K.isExpand]),Object(_.useMemo)((function(){return K.isExpand?T:I}),[K.isExpand,T,I])),Y=Object(_.useMemo)((function(){return Boolean(K.shopList)}),[K.shopList]),H=Object(_.useCallback)((function(){K.isExpand=!K.isExpand,U(K)}),[K]),Q=Object(_.useCallback)((e=c()(i.a.mark((function e(t,n,a,c){var r,s;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:e.prev=0,r={grouponDate:C.a.grouponDateDay},t&&(r.country_code=t),n&&(r.city_code=n),a&&(r.district_code=a),c&&$.a.userLocation.longitude&&$.a.userLocation.latitude?(r.user_location=c,e.next=17):e.next=9;break;case 9:if($.a.userLocation.longitude||$.a.userLocation.latitude){e.next=16;break}return e.next=12,Object(f.b)();case 12:(s=e.sent)&&($.a.setUserLocation(s),r.user_location=s.longitude+","+s.latitude),e.next=17;break;case 16:r.user_location=$.a.userLocation.longitude+","+$.a.userLocation.latitude;case 17:return r.user_location||r.city_code||(r.country_code="156",r.city_code="156440100"),e.next=20,Object(S.j)(r);case 20:if((s=e.sent)&&0===s.code&&s.data)return e.abrupt("return",s.data);e.next=23;break;case 23:return e.abrupt("return",void 0);case 26:return e.prev=26,e.t0=e.catch(0),k.a.script(e.t0,"pages/index/shop/choose_shop/tab_select_shop",{method:"getShopList"}),e.abrupt("return",void 0);case 30:case"end":return e.stop()}}),e,o,[[0,26]])}))),function(t,o,n,a){return e.apply(this,arguments)}),[]),X=Object(_.useCallback)((function(e){var t=[],o=[],n=[],a=[],i=[];return e.sort((function(e,t){return e.distance-t.distance})).forEach((function(e){if(-1===e.name.indexOf("测试")){var c=Object(y.g)(e,C.a.takeoutAddress?1:0);if(e.state=c,e.frequently_used)t.push(e);else switch(c){case y.c.Busy:n.push(e);break;case y.c.ComingSoon:i.push(e);break;case y.c.SupportAppointment:case y.c.OutOfService:case y.c.StopGroupAppointment:a.push(e);break;default:o.push(e)}}})),[].concat(t,o).concat(n,a,i)}),[]),Z=Object(_.useCallback)((function(e,t){return e?e.map((function(e,o){return{id:e.id,alpha:1,latitude:Number(e.latitude),longitude:Number(e.longitude),callout:{content:e.name+" >",color:"#343434",fontSize:14,borderRadius:2,borderWidth:0,borderColor:"#FEFFFA",bgColor:"#FEFFFA",padding:8,textAlign:"center",display:t&&t.id===e.id?"ALWAYS":"BYCLICK"},width:Object(m.k)(60),height:Object(m.k)(70),iconPath:Object(h.c)("/img/choose_store/icon-marker-default3.png",-1)}})):[]}),[]),ee=Object(_.useCallback)((function(e){1e3<e.distance?g.a.showModal({content:N,cancelText:z,confirmText:V,confirmColor:"#DBA871",onConfirmPress:function(){te(e)}}):te(e)}),[z,V,N]),te=function(e){C.a.setShop(e),O.a.emit("select_shop_confirm",{shopId:e.id}),x.b.back()},oe=Object(_.useCallback)((function(e){var t=K.shopList?K.shopList.find((function(t){return t.id===e})):void 0;t&&ee(t)}),[ee,K.shopList]),ne=Object(_.useCallback)((function(e){var t=K.shopList?K.shopList.find((function(t){return t.id===e})):void 0;t&&t.latitude&&t.longitude&&(K.latitude=Number(t.latitude),K.longitude=Number(t.longitude),K.scrollToIndex="shop-item-"+t.id,U(K))}),[K]),ae=Object(_.useCallback)((function(e,t){P.current=e,K.itemSelectedIndex=t,K.markers=Z(K.shopList,e),K.longitude=Number(e.longitude),K.latitude=Number(e.latitude),U(K),ee(e)}),[ee,Z,K]),ie=Object(_.useCallback)((function(){x.b.to(P.current?q.current?L.chooseArea+"?cityCode="+P.current.city_code+"&districtCode="+q.current+"&isGroupMeal=true":L.chooseArea+"?cityCode="+P.current.city_code+"&isGroupMeal=true":L.chooseArea)}),[]),ce=function(){K.searchShopModalVisible=!0,U(K)},re=Object(_.useCallback)((t=c()(i.a.mark((function e(t,n,c,r,s,u){var d,p,l;return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,K.markers=[],U(K),g.a.showLoading({title:D}),e.next=6,Q(t,n,c,r);case 6:(p=e.sent)&&0<p.length?(d=X(p),s&&(p=d.find((function(e){return e.id===s})))&&(l=d.indexOf(p),d.splice(l,1),d=[p].concat(a()(d))),0<d.length&&(P.current=d[0],K.useGoogleMap=l=!(!t||"702"!==t),K.markers=Z(d,d[0]),K.selectAddress=u||d[0].city+" "+(c?d[0].district:E||"--"),K.shopList=d,K.itemSelectedIndex=0,U(K),G.current&&clearTimeout(G.current),G.current=setTimeout((function(){g.a.hideLoading(),K.longitude=Number(d[0].longitude),K.latitude=Number(d[0].latitude),K.markers=Z(d,d[0]),K.scrollToIndex="shop-item-"+d[0].id,U(K),G.current=void 0}),1e3))):(g.a.hideLoading(),g.a.showToast({title:"所选地区暂未开通线上团餐服务"}),K.shopList=[],U(K)),e.next=14;break;case 10:e.prev=10,e.t0=e.catch(0),g.a.hideLoading(),k.a.script(e.t0,"pages/index/shop/choose_shop/tab_select_shop",{method:"setShopListChanged"});case 14:case"end":return e.stop()}}),e,o,[[0,10]])}))),function(e,o,n,a,i,c){return t.apply(this,arguments)}),[D,Z,Q,X,K,E]),se=Object(_.useCallback)(c()(i.a.mark((function e(){return i.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,C.a.shop&&0<Object.keys(C.a.shop).length)return e.next=4,re(C.a.shop.country_code,C.a.shop.city_code,void 0,void 0,C.a.shop.id);e.next=5;break;case 4:return e.abrupt("return");case 5:return e.next=7,re();case 7:e.next=12;break;case 9:e.prev=9,e.t0=e.catch(0),k.a.script(e.t0,"pages/index/shop/choose_shop/tab_select_shop",{method:"initialize"});case 12:case"end":return e.stop()}}),e,o,[[0,9]])}))),[]);return Object(_.useEffect)((function(){Object(j.b)("选择门店");var e=O.a.on(v.f.storeSelectArea,(function(e){var t=e.district?e.district.name:E;return e.shop?re(e.country.code,e.city.city_code,void 0,void 0,void 0,e.city.name+" "+t):(q.current=e.district?e.district.code:void 0,re(e.country.code,e.city.city_code,e.district?e.district.code:void 0,void 0,void 0,e.city.name+" "+t)),!0}));return se(),F.a.postUserBase({type:"show",eventId:"1.86.1.1",data:{management_type:y.e.shop.is_takeaway_station?0:1}}),function(){e&&e.remove(),G.current&&clearTimeout(G.current)}}),[]),-1!==K.selectAddress.indexOf("--")&&E&&(K.selectAddress=K.selectAddress.replace("--",E),U(K)),this.$AF0=ie,this.$AF1=ce,ie=Object(h.c)("/img/common/search-icon.png",-1),ce=K.isExpand&&!K.searchShopModalVisible?Object(m.k)(488):null,this.$AF2=oe,this.$AF3=ne,this.$AF4=H,oe=K.isExpand?Object(h.c)("/img/index/menu_icon_shouqi_normal.png",-1):Object(h.c)("/img/index/menu_icon_zhankai_normal.png",-1),ne=Object(_.internal_inline_style)({height:J,backgroundColor:"#F6F6F6",right:0}),this.$AF6=function(){K.searchShopModalVisible=!1,U(K)},H=void 0!==K.shopList?K.shopList.map((function(e,t){e={$original:Object(_.internal_get_original)(e)};var a=void 0!==K.shopList?"shop-item-haha-"+t:null,i="cedfz"+t,c=(o.$AF5Map[i]=ae,Object(_.genCompid)(n+"cedgzzzzzz"+t,!0)),r=(c=s()(c,2))[0];return c=c[1],_.propsManager.set({shop:e.$original,onItemClick:o.$AF5.bind(o,i),index:t,selectIndex:K.itemSelectedIndex},c,r),{$LS__temp7:a,_$indexKey:i,$compid__3318:c,$original:e.$original}})):[],K.isExpand&&!K.searchShopModalVisible&&_.propsManager.set({height:ce,latitude:K.latitude,longitude:K.longitude,markers:K.markers,onCalloutTap:this.$AF2,onMarkerTap:this.$AF3},u,d),_.propsManager.set({count:3},p,l),K.searchShopModalVisible&&_.propsManager.set({visible:K.searchShopModalVisible,onCancelClick:this.$AF6},b,w),Object.assign(this.__state,{anonymousState__temp:ie,anonymousState__temp2:ce,anonymousState__temp3:oe,anonymousState__temp4:ne,anonymousState__temp5:{right:1},state:K,loopArray1208:H,$compid__3319:u,$compid__3320:p,$compid__3321:b,hosts:M,showNoMore:Y,common_search:R,expandText:W,undefined:void 0,common_no_more:B}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){}},{key:"$AF5",value:function(e){for(var t,o=arguments.length,n=Array(1<o?o-1:0),a=1;a<o;a++)n[a-1]=arguments[a];return this.$AF5Map[e]&&(t=this.$AF5Map)[e].apply(t,n)}},{key:"$AF6",value:function(e){}}]),n=d=w,d.$$events=["$AF0","$AF1","$AF4"],d.$$componentPath="pages/group_meal/select_shop/index",t=n,b.a.memo(t),Component(o(0).default.createComponent(t,!0))},484:function(e,t,o){e.exports=o.p+"pages/group_meal/select_shop/index.wxml"}},[[3452,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/select_shop/index.js");
 		__wxRoute = 'pages/group_meal/settlement/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/settlement/index.js';	define("pages/group_meal/settlement/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[365],{1280:function(e,t){e.exports="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAABGdBTUEAALGPC/xhBQAAAAFzUkdCAK7OHOkAAABdUExURUxpcX9/f5mZmZmZmZCQkJmZmZmZmZeXl5mZmZaWlpmZmZmZmZmZmZmZmZmZmZ+fn5iYmJmZmZmZmZiYmJiYmJmZmZmZmZiYmJiYmJmZmZmZmZiYmJmZmZmZmZmZmV8F25wAAAAedFJOUwAEKOEO7WyA9Riwj9hZ5wi6MWFB0Ev7UqOWwSN5PNoN0jAAAAGASURBVHja3ZXbkoJADESFcW7cQS6i7Pn/z9za2rWYKANW+bZ56yGdblMxOf3TqNvSWNsN6VvZZ9M4/qK6TvVBus8dIrQ976QnxgFQZLm110b/ypTx8g1Ab/zjIbUKIIuIpAroB6nZKaDwm/kVjDZ5aUIOVBsMX4C7bFUqRyheXWXgvra9XkbInh87ILDfZlkbaADlk1MNuYQ6cJFDJU1ZUHUgANAGBRRYMT36R1MmqLN0rOsAT6BEQ+/zfA9xomCSLVpOu2HhGkANB7OcQiWQPh2EhtXkAI34CmAloYEh7MF8RLhCF/4iGyfIHAnefTGQHxFmMOFwZUeEDMpwdIojQhEOV+3A7xM8uFo02ewTDDQS9vuEXpb0Di57hAmc+Afl0CdxQlKsjV8lFkngJqB72jQLjBdJWOEwgnleqzdw7UoIBb4cNC8bzlexRTa57WWZahiXl0J1DlRpbLnSS5GkVECRRtb9LbLuffSgLI+DMq8HRXcfnKzPj6I8u/fTP41v7mQrevXFLVcAAAAASUVORK5CYII="},1671:function(e,t,a){a(485)},1672:function(e,t,a){},3234:function(e,t,a){a.r(t),a(1671);var n=a(1),o=a.n(n),r=(n=a(2),a.n(n)),s=(n=a(8),a.n(n)),i=(n=a(5),a.n(n)),c=(n=a(6),n=a.n(n),a(3)),u=a.n(c),l=(c=a(9),a.n(c)),p=(c=a(7),c=a.n(c),a(16)),d=a.n(p),m=(p=a(15),a(0)),_=a.n(m),h=a(20),f=a(48),y=a(167),g=a(45),b=a(25),k=a(12),S=a(11),w=a(74),P=a(4),C=a(99),T=a(47),A=a(38),x=a(32),v=a(109),O=a(31),M=a(18),I=P.c.routes,D="store",B="take_out",L=function(e){return{1109:"暂不支持配送至您选择的地址，敬请谅解",1302:e.sett_order_code_1302,1304:e.sett_order_code_1304,1305:e.sett_order_code_1305,1306:e.sett_order_code_1306,1307:e.sett_order_code_1307,1104:e.sett_order_code_1104,1105:e.sett_order_code_1105,1102:e.sett_order_code_1102,1108:e.sett_order_code_1108,1710:e.sett_order_code_1710,1703:e.sett_order_code_1703,2812:e.sett_order_code_2812,2813:e.sett_order_code_2813,2814:e.sett_order_code_2814,2815:e.sett_order_code_2815,2816:e.sett_order_code_2816,2817:e.sett_order_code_2817,2818:e.sett_order_code_2818,2819:e.sett_order_code_2819,1201:e.sett_order_code_1201,1212:e.sett_order_code_1212,1242:e.sett_order_code_1242}},N=function(e){return{isMakeBusy:{title:e.sett_tip_title_make_busy,content:e.sett_tip_make_busy,cancelText:e.sett_btn_reelect,confirmText:e.sett_btn_cut_store,confirmColor:"#DBA871",onCancelPress:function(){_.a.switchTab({url:I.menu})},onConfirmPress:function(){_.a.redirectTo({url:I.chooseShop})}},isShopBusy:{content:e.sett_tip_store_busy,showCancel:!1,confirmText:e.common_know,confirmColor:"#DBA871"},isManyShop:{title:e.sett_tip_title_affirm_store,content:e.sett_tip_many_shop,cancelText:e.sett_btn_change_store,confirmText:e.sett_btn_isOk_store,confirmColor:"#DBA871",onCancelPress:function(){_.a.redirectTo({url:I.chooseShop})},onConfirmPress:function(){}},isCloseShop:{title:e.common_hint,content:e.sett_tip_close_store,showCancel:!1,confirmText:e.sett_btn_cut_store,confirmColor:"#DBA871",onConfirmPress:function(){_.a.redirectTo({url:I.chooseShop})}},isInvalidShop:{title:"",content:e.sett_tip_invalid_shop,showCancel:!1,confirmText:e.common_know,confirmColor:"#DBA871",onConfirmPress:function(){_.a.switchTab({url:I.menu})}},isAirportStore:{title:e.index_index_confirm_shop,content:e.sett_tip_domestic_airport,cancelText:e.sett_btn_cut_store,confirmText:e.sett_btn_want_order,confirmColor:"#DBA871",onCancelPress:function(){_.a.redirectTo({url:I.chooseShop})}},isHighTrainShop:{title:e.index_index_confirm_shop,content:e.sett_tip_high_speed_station,cancelText:e.sett_btn_cut_store,confirmText:e.sett_btn_want_order,confirmColor:"#DBA871",onCancelPress:function(){_.a.redirectTo({url:I.chooseShop})}},isNoAppointment:{title:e.common_hint,content:e.sett_tip_no_appointment,cancelText:e.index_stay_shop_current,confirmText:e.sett_btn_cut_store},isSkuNoAppointment:{title:e.common_hint,content:"",showCancel:!1,confirmText:e.common_know,confirmColor:"#DBA871"},isAppointmentTimeOver:{title:e.common_hint,content:"抱歉，请调整您预约的取餐时间\n灵感美味新鲜制作，茶饮类需至少提前一天12:00前预订；鲜食类需至少提前两天12:00前预订。",showCancel:!1,confirmText:e.common_know,confirmColor:"#DBA871"},default:{title:"",content:"",showCancel:!1,confirmText:e.common_know,confirmColor:"#DBA871"}}},j=a(29),F=a(10),$=(a(27),a(23),a(101)),W=a(52),E=a(26),R=a(73),G=a(144),U=function(){return F.a.getLang("","settlement")},Z=F.a.template;function z(){return!1}s()(r.a.mark((function e(){var t=this;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise((function(e){k.a.showModal(Object.assign(N(U()).isAirportStore,{onConfirmPress:function(){e(!0)},onCancelPress:function(){t.isParty?_.a.navigateBack():_.a.redirectTo({url:P.u.chooseShop}),e(!1)}}))})));case 1:case"end":return e.stop()}}),e,this)}))),s()(r.a.mark((function e(){var t=this;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise((function(e){k.a.showModal(Object.assign(N(U()).isHighTrainShop,{onConfirmPress:function(){e(!0)},onCancelPress:function(){t.isParty?_.a.navigateBack():_.a.redirectTo({url:P.u.chooseShop}),e(!1)}}))})));case 1:case"end":return e.stop()}}),e,this)}))),V=s()(r.a.mark((function e(t){var a,n,o,s,i,c,u=this;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,a=N(U()),n=L(U()),_.a.showLoading({title:U().common_paying}),e.next=6,Object(C.p)(t);case 6:if(o=e.sent,_.a.hideLoading(),o){e.next=11;break}return _.a.showToast({title:U().common_network_error,icon:"none"}),e.abrupt("return",!1);case 11:0===o.code?e.next=57:(this.isOrderPayment=!1,e.t0=Number(o.code),e.next=1135===e.t0?16:1159===e.t0?18:1201===e.t0?20:1212===e.t0?22:1302===e.t0||1304===e.t0||1305===e.t0||1306===e.t0?24:1307===e.t0?26:1242===e.t0?32:1150===e.t0?34:1151===e.t0?36:1160===e.t0?39:1152===e.t0?41:1153===e.t0?43:1154===e.t0?45:10301===e.t0||10302===e.t0||10303===e.t0||10304===e.t0||10305===e.t0?47:49);break;case 16:return k.a.showModal(Object.assign(a.default,{content:o.msg,onConfirmPress:function(){_.a.navigateBack()}})),e.abrupt("return",!1);case 18:return k.a.showModal(Object.assign(a.default,{title:"配送费信息变更",content:"抱歉给您带来不便，请移步点单页，重新点击结算即可",onConfirmPress:function(){_.a.navigateBack()}})),e.abrupt("return",!1);case 20:return k.a.showModal(a.isCloseShop),e.abrupt("return",!1);case 22:return k.a.showModal(a.isShopBusy),e.abrupt("return",!1);case 24:return k.a.showModal(a.isInvalidShop),e.abrupt("return",!1);case 26:return s=t.products,i="",o.data&&o.data.list&&o.data.list.forEach((function(e){var t=s.find((function(t){return t.productId===e}));t&&(i=i+t.productName+"、")})),i.endsWith("、")&&(i=i.substring(0,i.length-1)),k.a.showModal(Object.assign(a.default,{content:i+"已售罄，可选择其他商品哦~",confirmText:"我知道了",onConfirmPress:function(){_.a.navigateBack()}})),e.abrupt("return",!1);case 32:return k.a.showModal(a.isMakeBusy),e.abrupt("return",!1);case 34:return k.a.showModal(d()({},a.isSkuNoAppointment,{content:Z(U().sett_tip_product_unappoint,{productStr:o.msg}),onConfirmPress:function(){return u.refreshDatetimeModal()}})),e.abrupt("return",!1);case 36:return c="",o.data&&Array.isArray(o.data)?(o.data.forEach((function(e){c=0===Number(e.stock)?""+c+e.skuName+U().sett_sell_out+"，":""+c+e.skuName+U().sett_only_over+e.stock+U().sett_over_jian+"，"})),c=c.slice(0,-1),k.a.showModal({title:U().sett_order_1307_title,content:Z(U().sett_being_not_enough,{pruduct:c}),showCancel:!1,confirmText:U().common_i_know,onConfirmPress:function(){_.a.navigateBack()}})):k.a.showModal(Object.assign(a.default,{content:n[1307],onConfirmPress:function(){_.a.navigateBack()}})),e.abrupt("return",!1);case 39:return k.a.showModal(Object.assign(a.default,{content:"当前门店团餐服务已暂停，换家门店试试～ 了解更多团餐详情，点击联系客服",onConfirmPress:function(){Object(G.a)("group")},onCancelPress:function(){},showCancel:!0,confirmText:"联系客服",cancelText:"关闭"})),e.abrupt("return",!1);case 41:case 43:return k.a.showModal(d()({},a.isNoAppointment,{content:"抱歉，当前门店可预约商品数量少于您的预订量，请返回选择其他门店或联系客服",showCancel:!0,cancelText:"取消",confirmText:"联系客服",onConfirmPress:function(){Object(G.a)("group")},onCancelPress:function(){}})),e.abrupt("return",!1);case 45:return k.a.showModal(d()({},a.isAppointmentTimeOver,{onConfirmPress:function(){u.refreshDatetimeModal()}})),e.abrupt("return",!1);case 47:return k.a.showModal(Object.assign(a.default,{content:"因商品信息变更，请清空购物袋重新选择",onConfirmPress:function(){_.a.navigateBack()}})),e.abrupt("return",!1);case 49:if(1102===o.code)return _.a.showToast({title:n[1102],icon:"none"}),e.abrupt("return",!1);e.next=52;break;case 52:if(1109===o.code)return _.a.showToast({title:n[1109],icon:"none"}),e.abrupt("return",!1);e.next=55;break;case 55:return k.a.showModal(Object.assign(a.default,{content:n[o.code]||o.msg,onConfirmPress:function(){1111===o.code&&_.a.navigateBack()}})),e.abrupt("return",!1);case 57:return e.abrupt("return",o);case 60:e.prev=60,e.t1=e.catch(0),te.bind(this,e.t1)(),E.a.script(e.t1,"src/pages/index/settlement/_utils.ts");case 64:case"end":return e.stop()}}),e,this,[[0,60]])})));var V,Y=function(e){return V.apply(this,arguments)};J=s()(r.a.mark((function e(t,a,n){var o,i,c,u,l=this;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,o=(o=this.props.cloudShoppingCart).takeoutAddress,e.next=5,Object(v.d)(n);case 5:u=(i=e.sent).code,i=i.msg,c=function(e){var t=[],a=Object.keys(e);return Object.values(e).forEach((function(e,n){"accept"===e&&t.push(a[n])})),t},e.t0=u,e.next=0===e.t0?11:1===e.t0?14:2===e.t0?17:3===e.t0?19:21;break;case 11:return u={type:"complete",func:(()=>{var e=s()(r.a.mark((function e(a){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return ae.call(l,{orderNo:t}),e.next=3,Object(R.d)({templateId:c(a)});case 3:case"end":return e.stop()}}),e,l)})));return function(t){return e.apply(this,arguments)}})()},a?o?Object(W.f)(3,u):Object(W.f)(2,u):ae.call(this,{orderNo:t}),e.abrupt("break",21);case 14:return _.a.showToast({title:"取消支付",icon:"none"}),Q.bind(this,t)(),e.abrupt("break",21);case 17:case 19:return _.a.showToast({title:i,icon:"none"}),e.abrupt("break",21);case 21:e.next=26;break;case 23:e.prev=23,e.t1=e.catch(0),E.a.script(e.t1,"src/pages/index/settlement/_utils.ts");case 26:case"end":return e.stop()}}),e,this,[[0,23]])})));var J,H=function(e,t,a){return J.apply(this,arguments)};function q(e){var t=Object.assign({Title:"",TotalFee:0,user:"user",IsTabBar:!0,Path:"/pages/code/code"},e);e.is_daxin&&(t.Title="BF1902904701|喜茶线上支付"),_.a.navigateTo({url:`${P.u.transferIndex}?isPlugin=true&airParam=${JSON.stringify(t)}&pluginUrl=`+(e.is_daxin?P.b.DX:P.b.SD)}),this.setState({isOrderPayment:!1})}function Q(e){this.isOrderPayment=!1,e?_.a.redirectTo({url:P.u.teaOrderDetail+"?orderNo="+e}):_.a.switchTab({url:P.u.code+"?page=current"})}s()(r.a.mark((function e(t,a){var n,o=this;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Object(v.b)({transNo:a.transNo});case 3:n=e.sent,e.t0=Number(n.code),e.next=0===e.t0?7:1===e.t0?10:2===e.t0?14:16;break;case 7:return ae.call(this,{orderNo:t}),ne.bind(this,{orderNo:t,payType:"支付宝支付"})(),e.abrupt("break",18);case 10:return e.next=12,k.a.showToast({title:U().common_pay_cancel,icon:"none",duration:600});case 12:return Q.bind(this,t)(),e.abrupt("break",18);case 14:return k.a.showModal({title:"",content:U().common_pay_fail+"，code = "+n.resultCode,showCancel:!1,onConfirmPress:function(){Q.bind(o,t)()}}),e.abrupt("break",18);case 16:return k.a.showModal({title:"",content:U().common_pay_error+"\n          code = "+n.resultCode,showCancel:!1,onConfirmPress:function(){Q.bind(o,t)()}}),e.abrupt("break",18);case 18:e.next=23;break;case 20:e.prev=20,e.t1=e.catch(0),E.a.script(e.t1,"src/pages/index/settlement/_utils.ts");case 23:case"end":return e.stop()}}),e,this,[[0,20]])}))),K=s()(r.a.mark((function e(t){return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.isOrderPayment=!1,t&&_.a.showToast({title:t,icon:"none"});case 2:case"end":return e.stop()}}),e,this)})));var K,X,ee,te=function(e){return K.apply(this,arguments)},ae=(X=s()(r.a.mark((function e(t){var a,n;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,a=void 0===(a=(n=t||{}).orderNo)?"":a,(void 0===(n=n.showToast)||n)&&_.a.showToast({title:U().common_pay_success,icon:"success"}),this.isOrderPayment=!1,e.next=6,Object(x.a)(P.r.makeOrderInfo);case 6:(n=e.sent)&&0<Object.keys(n).length&&(n.isPaySuccess=!0,Object(x.c)(P.r.makeOrderInfo,n)),_.a.redirectTo({url:P.u.teaOrderDetail+`?orderNo=${a}&newApi=1`,success:function(){Object(x.c)(P.r.isShowReminder,!0)},fail:function(){Object(x.c)(P.r.isShowReminder,"")}}),e.next=14;break;case 11:e.prev=11,e.t0=e.catch(0),E.a.script(e.t0,"src/pages/index/settlement/_utils.ts");case 14:case"end":return e.stop()}}),e,this,[[0,11]])}))),function(e){return X.apply(this,arguments)});function ne(e){try{var t=this.state,a=t.heyteaGoods,n=t.mallGoods.mallCoupons;a.heyTeaCoupons.map((function(e){return e.name})).join(","),n.map((function(e){return e.name})).join(",")}catch(e){E.a.script(e,"src/pages/index/settlement/_utils.ts")}}(ie=ee=ee||{}).WALLET_GIFT="WALLET_GIFT",ie.WALLET_UN_GIFT="WALLET_UN_GIFT",ie.UN_WALLET_GIFT="UN_WALLET_GIFT",ie.UN_WALLET_UN_GIFT="UN_WALLET_UN_GIFT",s()(r.a.mark((function e(t){var a,n,o,s,i,c,u,l=this;return r.a.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=t.callback,n=t.mallGoods,o=(s=(s=this.props.shoppingBagStore)||{}).departmentAddress,s=s.setDepartmentAddress,void 0===o)return e.next=6,Object($.c)();e.next=12;break;case 6:i=(c=(c=e.sent)||{}).code,u=((c=c.data)||{}).id,0===i&&u?(s(c),this.setState({mallAddress:c},(function(){l.getMallFreight()}))):s(null),e.next=13;break;case 12:this.setState({mallAddress:o},(function(){l.getMallFreight()}));case 13:a&&a(n);case 14:case"end":return e.stop()}}),e,this)}))),a(1672);var oe,re,se=a(212),ie=a(33),ce=a.n(ie),ue=(ie=a(1280),a.n(ie)),le=(ie=a(143),a.n(ie)),pe=P.c.hosts.cdn,de=P.c.routes,me=P.c.localStorageKeys,_e=P.c.isSingapore,he=P.c.isChina,fe=P.c.isHKshop,ye=P.c.isAomen,ge=function(){var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:"";return d()({},F.a.getLang(e,"settlement"),F.a.getLang("","remark"),F.a.getLang("","common"))};function be(){var e,t,a=this;i()(this,be);for(var n,o,c,l,p,m=arguments.length,h=Array(m),f=0;f<m;f++)h[f]=arguments[f];return(t=e=u()(this,(t=be.__proto__||Object.getPrototypeOf(be)).call.apply(t,[this].concat(h)))).config={allowsBounceVertical:"NO"},e.$usedState=["anonymousState__temp23","anonymousState__temp24","anonymousState__temp25","anonymousState__temp26","anonymousState__temp27","anonymousState__temp28","anonymousState__temp29","anonymousState__temp30","anonymousState__temp31","loopArray1243","$compid__3454","$compid__3455","$compid__3456","$compid__3457","$compid__3458","$compid__3459","$compid__3460","anonymousState__temp18","anonymousState__temp19","anonymousState__temp20","showPackModal","showWalletInputPop","showPayConfirm","discountListWithModal","shopMonetaryUnit","discountTotal","goodsList","activityList","totalPrice","totalCount","boxPrice","deliveryOriginPrice","isShowBox","isChoosedBag","selectWallet","resetWarningPop","currentPayment","walletWithGiftParams","mixPayInfoStatus","dateTimeModalVisible","phoneInput","heyTeaRemark","refreshDatetimeCount","isShowSecondConfirmationModal","isShowAddresConfrim","confirmBoxVisible","isPackingModalShow","selectPack","selectMode","isTablewareModalShow","isSelectedTableware","tablewareInfo","isPackingModalForceShow","dineTakeoutSwitch","cloudShoppingCart","user","isTakeaway"],e.initSelectPack=s()(r.a.mark((function t(){var n,o,s;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(s=(n=e.props.cloudShoppingCart).takeoutAddress,n=n.packingFeeSelfPickDefaultSelect,o=!1,s)return t.next=6,Object(x.a)(me.dontRemindPackingNextTimeByTakeaway+"weapp");t.next=14;break;case 6:e.setState({selectPack:s={store:2,take_out:1},selectMode:"take_out",isChoosedBag:1===s.take_out}),o=1===s.take_out,t.next=17;break;case 14:e.setState({selectPack:{store:n?1:2,take_out:1},selectMode:"store"}),o=n;case 17:return t.abrupt("return",o);case 18:case"end":return t.stop()}}),t,a)}))),e.initProductsList=function(){e.props.cloudShoppingCart.shoppingCartList.filter((function(e){return 1!==e.type&&e.isChoosed}))},e.handleData=function(t){var a=t.isChooseBox,n=t.deliveryOriginPrice,o=t.tablewareInfo,r=t.products,s=t.dineTakeoutSwitch,i=t.orderTotalFee,c=a?1:2;!e.isTakeaway||e.props.cloudShoppingCart.packingFeeTakeawayDefaultSelect||e.selectedPackingRes||(c=1),e.setState({activityList:t.grouponActivityList||[],totalPrice:t.totalPrice||0,totalCount:t.totalCount||0,boxPrice:t.boxPrice,isShowBox:t.isShowBox,isChoosedBag:a,selectPack:d()({},e.state.selectPack,{[e.state.selectMode]:c}),deliveryOriginPrice:n,tablewareInfo:o,goodsList:r,dineTakeoutSwitch:s,orderTotalFee:i})},e.getHeyTeaWallet=s()(r.a.mark((function t(){var n,o,s,i;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,o=e.state.mixPayInfoStatus,!he((n=e.props.cloudShoppingCart.shop).country_code)||fe(n.city_code)||ye(n.city_code)||0<o.useBlance)return t.abrupt("return");t.next=5;break;case 5:return t.next=7,Object(T.x)();case 7:i=(n=t.sent).data,0===(o=n.code)?(s=(i=i||{}).cashStorage,i=function(e,t){var a=e.balance,n=e.accountState,o=(e=e.passwordState,t.balance),r=(t=t.accountState,ee.UN_WALLET_UN_GIFT),s=0,i={walletBalance:a,giftBalance:o};return 0<a*o&&0==n&&0==t?s=1==e?(r=ee.WALLET_GIFT,Object(b.d)(a,o)):(r=ee.UN_WALLET_GIFT,Number(o)):0<Number(a)&&0==n?1==e&&(r=ee.WALLET_UN_GIFT,s=Number(a)):0<Number(o)&&0==t&&(r=ee.UN_WALLET_GIFT,s=Number(o)),d()({mixStatus:r,useBlance:s},i)}(void 0===s?{}:s,void 0===(s=i.giftCard)?{}:s),e.setState({mixPayInfoStatus:i,selectWallet:0<i.useBlance})):404!==o&&k.a.showToast({title:ge().sett_toast_getWall_error,icon:"none"}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(0),A.a.pointScriptError({error:t.t0,page:"src/pages/group/settlement/index.tsx"});case 15:case"end":return t.stop()}}),t,a,[[0,12]])}))),e.createOrder=s()(r.a.mark((function t(){var n,o,s,i,c,u,l,p,d,m,_,h,f;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return(n=e.props.cloudShoppingCart).shoppingCartList,o=(n.takeoutAddress||{}).id,s=(s=n.shop).id,f=(m=e.state).boxPrice,i=m.isChoosedBag,c=m.totalPrice,u=m.phoneInput,l=m.heyTeaRemark,p=m.goodsList,d=m.dineTakeoutSwitch,m=m.orderTotalFee,_=(_=(_=e.getGroupDiscount()).find((function(e){return e.choosed})))?_.subItems.filter((function(e){return e.choose})).map((function(e){return e.type})):[-1],h={activity_types:_,address_id:o||0,box_fee:f,client:"1",coupon_library_id:"",delivery_activity_id:null,isBox:i,is_takeaway:o?1:0,location:"",phone:u||"",pickup_time_period:n.grouponDateDay+" "+n.grouponDateTime,products:p,region:"CN",shop_id:s,total_fee:c,use_activity:!!_.length,remarks:l,groupVersion:"V2",dineTakeoutSwitch:d,orderTotalFee:m},t.next=12,Y.bind(e)(h);case 12:return t.abrupt("return",f=t.sent);case 14:case"end":return t.stop()}}),t,a)}))),e.getBaseParams=function(){var t=(n=e.props.cloudShoppingCart).shoppingCartList,a=n.baseParams,n=n.grouponDateDay,o=e.state.isChoosedBag;return d()({takeFoodTime:n||"2020-12-27",isChoosedBag:o,products:t},a,{timestamp:(new Date).getTime(),appointDate:n||"2020-12-27"})},e.initSettlement=s()(r.a.mark((function t(){var n,o,s;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.getBaseParams(),s=(o=(o=e.props.cloudShoppingCart)||{}).shoppingCartList,o=((o=(o.shoppingCartResult||{}).tablewareInfo)||{}).switchType,s&&s.filter((function(e){return 1===e.type})),t.next=8,e.initSelectPack();case 8:s=t.sent,n=d()({},n,{isChoosedBag:s,chooseDiscountTypes:[0],tablewareSwitchType:o||0}),e.postSettlementDataRequest(n),e.heyteaRemarkEvent=j.a.on(P.f.heyteaRemark,(function(t){return e.setState({heyTeaRemark:t}),!0}));case 12:case"end":return t.stop()}}),t,a)}))),e.postSettlementDataRequest=(p=s()(r.a.mark((function t(n,o,s){var i,c,u,l;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=(i=e.state.discountListWithModal)&&i.find((function(e){return e.choosed})),c=[0],i={chooseDiscountTypes:i?i.subItems.map((function(e){return e.type})):c},t.next=6,Object(C.q)(d()({},n,i));case 6:if(u=(c=t.sent).data,l=c.msg,0===c.code&&u)return n.tablewareSwitchType&&u&&w.a.updateShoppingCartResultProductsByEditTableware(u.products),t.next=13,e.handleData(u);t.next=17;break;case 13:i.chooseDiscountTypes.includes(0)&&e.getGroupDiscount(!0,u.grouponActivityList),o&&o(),t.next=19;break;case 17:e.paymentFail(l),s&&s();case 19:case"end":return t.stop()}}),t,a)}))),function(e,t,a){return p.apply(this,arguments)}),e.handleShopNameClick=function(){var t=e.props.cloudShoppingCart.takeoutAddress;M.b.to(t?de.shoppingAddress+"?isShowUselessAddress=1&addressId="+(t||{}).id+"&isGroupMeal=true&isConfirmAfterBack=true":de.groupSelectShop)},e.handleAutoCompletePhone=function(){Object(x.a)(me.userInfo).then((function(t){t&&t.phone&&e.setState({phoneInput:t.phone})}))},e.handleDateTimeClick=function(){e.setState({dateTimeModalVisible:!0})},e.handleDatetimeConfirm=function(t,a,n){var o=e.props.cloudShoppingCart;o.grouponDateWeek=t,o.grouponDateDay=a,o.grouponDateTime=n,e.setState({dateTimeModalVisible:!1})},e.handleSelectActivity=function(){var t=e.getBaseParams(),a=(e.state.tablewareInfo||{}).switchType;e.postSettlementDataRequest(d()({},t,{tablewareSwitchType:a}))},e.handleClickPackBag=function(t){var a=(n=e.state).selectMode,n=n.selectPack,o=e.getBaseParams();e.postSettlementDataRequest(d()({},o,{isChoosedBag:1===n[a]}),(function(){t&&t()}))},e.onSelectMixPay=function(t){e.setState({selectWallet:t})},e.openResetPop=function(){e.setState({resetWarningPop:!0})},e.controlResetPop=function(){e.setState({resetWarningPop:!1})},e.onCurrentPayment=function(t){e.setState({currentPayment:t})},e.onClickPaymentOrder=s()(r.a.mark((function t(){var n,o,s,i;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,i=(o=e.state).mixPayInfoStatus,n=o.selectWallet,o=o.totalPrice,s=i.mixStatus,i=i.giftBalance,n&&0<Number(i)){if(s===re.UN_WALLET_GIFT)return e.isOrderPayment=!1,e.setState({showPayConfirm:!0}),t.abrupt("return");t.next=10}else t.next=14;break;case 10:if(s!==re.WALLET_GIFT||Number(i)<o){t.next=14;break}return e.isOrderPayment=!1,e.setState({showPayConfirm:!0}),t.abrupt("return");case 14:e.makingOrder(),t.next=20;break;case 17:t.prev=17,t.t0=t.catch(0),e.paymentFail();case 20:case"end":return t.stop()}}),t,a,[[0,17]])}))),e.onClickPrePayment=s()(r.a.mark((function t(){var n,o,s,i,c,u,l;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(z.bind(e)())return e.paymentFail(),t.abrupt("return");t.next=3;break;case 3:if(n=(u=e.state).confirmBoxVisible,o=u.isChoosedBag,s=u.isShowBox,i=u.isSelectedTableware,c=u.isPackingModalForceShow,u=void 0!==(u=(u.tablewareInfo||{}).isShowOption)&&u,l=(l=e.props.cloudShoppingCart).takeoutAddress,e.isPayClicked=!0,e.setState({isPackingModalShow:!1}),u&&0===i)return e.setState({isTablewareModalShow:!0}),t.abrupt("return");t.next=14;break;case 14:e.isPayClicked=!1;case 15:if(n||!l||!s||o||c){t.next=18;break}return e.setState({confirmBoxVisible:!0}),t.abrupt("return");case 18:e.setState(l?{isShowAddresConfrim:!0,confirmBoxVisible:!1}:{isShowSecondConfirmationModal:!0,confirmBoxVisible:!1});case 19:case"end":return t.stop()}}),t,a)}))),e.onClickUnUseingPack=function(){e.setState({showPackModal:!1},(function(){e.onClickPaymentOrder()}))},e.onClickUseingPack=function(){var t=e.props.cloudShoppingCart.shop,a=Object(P.n)(t.city_code);e.setState({showPackModal:!1},(function(){e.handleClickPackBag((function(){k.a.showToast({title:a?ge().sett_box_fee_modal_loading_SH:ge().sett_box_fee_modal_loading,icon:"none",duration:2e3,mask:!0}),e.onClickPaymentOrder()}))}))},e.giftPaycallback=function(){e.makingOrder()},e.onClosePayConfirm=s()(r.a.mark((function t(){return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.setState({showPayConfirm:!1});case 1:case"end":return t.stop()}}),t,a)}))),e.paymentFail=function(t){e.isOrderPayment=!1,t&&_.a.showToast({title:t,icon:"none"})},e.makingOrder=s()(r.a.mark((function t(){var n,o;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,e.createOrder();case 3:if(n=t.sent){t.next=7;break}return e.isOrderPayment=!1,t.abrupt("return");case 7:o=void 0===(o=(n||{}).data)?{}:o,Object(x.c)(me.makeOrderInfo,{orderId:o&&o.order_id||o.id||"",orderNo:o&&o.order_no||o.no||"",isPaySuccess:!1,menuType:"group",isTakeaway:e.isTakeaway}),Object(x.c)(me.cupSticker,null),Object(x.c)(me.isCurrentOrders,!0),Object(x.c)(me.isGrouponPay,!0),e.postPaymentOrder(o),t.next=19;break;case 15:t.prev=15,t.t0=t.catch(0),e.paymentFail(),A.a.pointScriptError({error:t.t0,page:"src/pages/group/settlement/index.tsx"});case 19:case"end":return t.stop()}}),t,a,[[0,15]])}))),e.postPaymentOrder=(l=s()(r.a.mark((function t(n){var o,s,i,c;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:o=e.props.cloudShoppingCart.shop,c={orderNo:c=(n||{}).order_no,selectWallet:s=(i=e.state).selectWallet,hasWallet:-1!==[re.WALLET_GIFT,re.WALLET_UN_GIFT].indexOf(i=i.mixPayInfoStatus.mixStatus)},s&&(c.trade_type="CENTER"),(fe(o.city_code)||_e(o.country_code)||ye(o.city_code))&&(c.trade_type="IPAY"),e.paymentWidthApplet(c);case 8:case"end":return t.stop()}}),t,a)}))),function(e){return l.apply(this,arguments)}),e.paymentWidthApplet=(c=s()(r.a.mark((function t(n){var o,s,i,c,u,l;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=e.state.selectWallet,k.a.showLoading({title:ge().common_paying}),t.next=4,Object(O.Pb)(n);case 4:if(c=t.sent,k.a.hideLoading(),s=(c=c||{}).code,i=void 0===(i=c.data)?[]:i,c=c.msg,e.orderPaymentResponseDate=i,0!==s)t.next=27;else{if(i.some((function(e){return e.zeroPay})))return e.paymentOrderSuccess({orderNo:n.orderNo}),t.abrupt("return");t.next=12}break;case 12:if(u=i.find((function(e){return"EPAY"===e.payType})))return q.bind(e,u.preCreateData)(),t.abrupt("return");t.next=16;break;case 16:if(o){if(l=i.find((function(e){return"HEYTEA"===e.payType})),i.find((function(e){return"GIFT"===e.payType}))&&!l)return e.giftPayemnt(n.orderNo),t.abrupt("return");t.next=22}else t.next=24;break;case 22:return e.setState({showWalletInputPop:!0,walletWithGiftParams:{tradeNo:l&&l.centerPaymentTradeNo||0,orderNo:l&&l.heyteaGoOrderNo||""}}),t.abrupt("return");case 24:e.paymentClient(i),t.next=29;break;case 27:160002===s?k.a.showToast({title:"商品购买数量超出限购数，请重新下单",icon:"none",duration:3e3}):500001===s&&_.a.showToast({title:"该门店支付异常，您可更换渠道或选择其他门店下单",icon:"none",duration:3e3}),e.paymentFail(c);case 29:case"end":return t.stop()}}),t,a)}))),function(e){return c.apply(this,arguments)}),e.giftPayemnt=function(t){var a=e.state;a.mixPayInfoStatus.giftBalance<Number(a.totalPrice)?(e.onClosePayConfirm(),e.paymentClient()):(e.onClosePayConfirm(),e.paymentOrderSuccess({orderNo:t}))},e.paymentApp=(o=s()(r.a.mark((function t(n){var o,s;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.isOrderPayment=!1,e.state.currentPayment.id===oe.WECHAT)return o=n.find((function(e){return"APP"===e.payType||"JSAPI"===e.payType})),t.next=6,Object(v.d)(o&&o.preCreateData);t.next=9;break;case 6:return e.appPaymentResult(o=t.sent),t.abrupt("return");case 9:return s=n.find((function(e){return"ALIPAY"===e.payType})),t.next=12,Object(v.b)(s&&s.preCreateData);case 12:e.appPaymentResult(s=t.sent);case 14:case"end":return t.stop()}}),t,a)}))),function(e){return o.apply(this,arguments)}),e.paymentClient=function(t){var a=(t=t||e.orderPaymentResponseDate||[]).find((function(e){return"IPAY"===e.payType}));a=(t=t.find((function(e){return"JSAPI"===e.payType}))||a).heyteaGoOrderNo,(t=t.preCreateData)?H.bind(e,a,!0,t)():e.paymentFail(ge().common_pay_error)},e.unpaidRedirectTo=function(t){e.isOrderPayment=!1,t?_.a.redirectTo({url:de.teaOrderDetail+"?orderNo="+t}):_.a.switchTab({url:de.code+"?page=current"})},e.appPaymentResult=function(t){var a=!(1<arguments.length&&void 0!==arguments[1])||arguments[1],n=t.code,o=t.msg;switch(k.a.hideLoading(),n){case-1:e.paymentOrderSuccess({showToast:!1});break;case 0:k.a.showToast({title:ge().common_pay_success,icon:"none"}),e.paymentOrderSuccess();break;case 1:k.a.showToast({title:ge().common_pay_cancel,icon:"none"}).then((function(){a?e.unpaidRedirectTo():e.isOrderPayment=!1}));break;case 2:case 3:e.paymentFail(o)}},e.paymentOrderSuccess=(n=s()(r.a.mark((function t(n){var o,s;return r.a.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,o=void 0===(o=(s=n||{}).orderNo)?"":o,(void 0===(s=s.showToast)||s)&&_.a.showToast({title:ge().common_pay_success,icon:"success"}),e.isOrderPayment=!1,t.next=6,Object(x.a)(me.makeOrderInfo);case 6:(s=t.sent)&&(s.isPaySuccess=!0,Object(x.c)(me.makeOrderInfo,s)),_.a.redirectTo({url:de.teaOrderDetail+"?orderNo="+o+"&newApi=1",success:function(){Object(x.c)(me.isShowReminder,!0)},fail:function(){Object(x.c)(me.isShowReminder,"")}}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(0),A.a.pointScriptError({error:t.t0,page:"src/pages/index/settlement/_utils.ts"});case 14:case"end":return t.stop()}}),t,a,[[0,11]])}))),function(e){return n.apply(this,arguments)}),e.onCloseWalleModal=function(){var t=!(0<arguments.length&&void 0!==arguments[0])||arguments[0];e.setState({showWalletInputPop:!1},s()(r.a.mark((function n(){var o;return r.a.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e.isOrderPayment=!1,t)return a.next=4,Object(x.a)(me.makeOrderInfo);a.next=6;break;case 4:(o=a.sent).orderNo&&!o.isPaySuccess&&e.unpaidRedirectTo(o.orderNo);case 6:case"end":return a.stop()}}),n,a)}))))},e.isEnoughBanlce=function(){var t=e.state;return!(t.mixPayInfoStatus.useBlance<Number(t.totalPrice))},e.walletPayCallBack=function(t){e.isEnoughBanlce()?(e.onCloseWalleModal(!1),e.paymentOrderSuccess({orderNo:t})):(e.onCloseWalleModal(!1),e.paymentClient())},e.onGoRemark=function(){var t=e.props.cloudShoppingCart,a=e.state.heyTeaRemark;t=Boolean(t.takeoutAddress)?B:D,_.a.navigateTo({url:de.remark+"?remark="+a+"&&selectMode="+t})},e.onAntsAboutModal=function(){k.a.showModal({title:"蚂蚁森林能量攻略",content:"您可以在蚂蚁森林首页查看蚂蚁森林能量具体攻略内容",showCancel:!1,confirmText:"我知道了"})},e.refreshDatetimeModal=function(){e.setState((function(e){return{refreshDatetimeCount:e.refreshDatetimeCount+1}}))},e.onNearbyShopModalConfirmPress=function(){e.setState({isShowSecondConfirmationModal:!1}),e.onClickPaymentOrder()},e.onNearbyShopModalCancelPress=function(){e.setState({isShowSecondConfirmationModal:!1}),_.a.navigateBack()},e.onNearbyShopModalClose=function(){e.setState({isShowSecondConfirmationModal:!1})},e.confirmAddress=function(){e.setState({isShowAddresConfrim:!1}),e.onClickPaymentOrder()},e.onPackingOrTablewareModalClose=function(t){var n=e.state,o=n.isShowBox,i=n.isPackingModalForceShow,c=e.props.cloudShoppingCart.packingFeeTakeawayDefaultSelect;e.setState({isPackingModalShow:!1,isTablewareModalShow:!1},s()(r.a.mark((function n(){var s,u;return r.a.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e.isPayClicked&&"tableware"===t&&e.isTakeaway&&o&&!c&&!e.selectedPackingRes&&(e.setState({isPackingModalShow:!0,isPackingModalForceShow:!0}),e.isPayClicked=!1),"tableware"!==t&&i)return e.selectedPackingRes=0,a.next=5,e.initSelectPack();a.next=10;break;case 5:return s=a.sent,u=e.getBaseParams(),u=d()({},u,{isChoosedBag:s,tablewareSwitchType:e.selectedTablewareTypeRes}),e.postSettlementDataRequest(u).then((function(){e.setState({isPackingModalForceShow:!1})})),a.abrupt("return");case 10:case"end":return a.stop()}}),n,a)}))))},e.onPackingModalShow=function(){var t=(a=e).props,a=a.isTakeaway,n=(o=(t=t.cloudShoppingCart).shop).box_fee_vo,o=o.currency,r=(t=t.shoppingCartList,n=void 0===(n=(n||{}).boxFee)?0:n,o=Object(P.v)(o),[]);t.forEach((function(e){e.hasBoxFee&&r.push({productName:e.productName,quantity:e.quantity,boxCount:1})})),t={isTakeaway:a,boxPrice:n,list:r,currency:o,source:"group"},Object(x.c)(me.packageFeeInfo,t),a?_.a.navigateTo({url:de.packageFee}):e.setState({isPackingModalShow:!0,isPackingModalForceShow:!1})},e.handleOnSettlementEntranceItemClick=function(){e.setState({isTablewareModalShow:!0})},e.handleTablewareOrPackingConfirm=function(t,a){t&&(e.selectedPackingRes=t[e.state.selectMode],e.setState({selectPack:t})),a&&(e.selectedTablewareTypeRes=a,e.setState({isSelectedTableware:a})),t=e.getBaseParams(),e.postSettlementDataRequest(d()({},t,{isChoosedBag:1===e.selectedPackingRes,tablewareSwitchType:e.selectedTablewareTypeRes}))},e.$AF4Map={},e.$AF5Map={},e.customComponents=["EnterpriseDiscount","GoodLists","PackingOrTablewareModal","SettlementEntranceItem","ModeItem","PaymentWay","SafeBottomView","PackModal","WalletPop","PayconfirmModal","DatetimeModal","SecondConfirmationModal","AddressAlertConfirm","ContentSheet"],u()(e,t)}(ie=oe=oe||{}).WECHAT="wechat",ie.ALIPAY="alipay",ie.WECHAT_IPAY="wechatIpay",ie.ALIPAY_IPAY="alipayIpay",ie.CARD_WIRE="cardWire",ie.CARD_FRIST_DATA="frist_data",ie.CARD_AOMEN_ALIPAY="cardAomenAlipay",ie.CARD_AOMEN_ALLPAY_MASTER="cardAomenAllpayMaster",ie.ADD_CARD_PAYMENT="ADD_CARD_PAYMENT",ie.JAPAN_WECHAT="japanWechat",ie.JAPAN_ALIPAY="japanAlipay",ie.JAPAN_CARD="japanCard",ie.JAPAN_PAYPAY="japanPaypay",ie.JAPAN_LINEPAY="japanLinepay",ie.JAPAN_APPLEPAY="japanApplepay",ie.JAPAN_UNIONPAY="japanUnionpay",(ie=re=re||{}).WALLET_GIFT="WALLET_GIFT",ie.WALLET_UN_GIFT="WALLET_UN_GIFT",ie.UN_WALLET_GIFT="UN_WALLET_GIFT",ie.UN_WALLET_UN_GIFT="UN_WALLET_UN_GIFT",ie=_.a.Component,c()(be,ie),n()(be,[{key:"_constructor",value:function(e){var t=this;l()(be.prototype.__proto__||Object.getPrototypeOf(be.prototype),"_constructor",this).call(this,e),this.isOrderPayment=!1,this.orderPaymentResponseDate=null,this.selectedTablewareTypeRes=0,this.selectedPackingRes=0,this.isPayClicked=!1,this.onClickPayment=Object(g.a)((function(){var e,a,n;t.isOrderPayment||(t.isOrderPayment=!0,a=(e=t.state).isChoosedBag,n=t.props.cloudShoppingCart.takeoutAddress,!a&&0<Number(e.boxPrice)&&n?t.setState({showPackModal:!0}):t.onClickPaymentOrder())}),1500),this.currentShop=this.props.cloudShoppingCart.shop,this.state={goodsList:[],activityList:[],totalPrice:0,totalCount:0,boxPrice:0,deliveryOriginPrice:0,isShowBox:!1,isChoosedBag:!1,selectWallet:!1,resetWarningPop:!1,showPackModal:!1,showPayConfirm:!1,currentPayment:{id:oe.WECHAT,name:"",icon:""},walletWithGiftParams:{orderNo:"",tradeNo:0},showWalletInputPop:!1,mixPayInfoStatus:{mixStatus:re.UN_WALLET_UN_GIFT,useBlance:0,walletBalance:0,giftBalance:0},dateTimeModalVisible:!1,phoneInput:this.props.user.userInfo.phone,heyTeaRemark:"",refreshDatetimeCount:0,isShowSecondConfirmationModal:!1,isShowAddresConfrim:!1,confirmBoxVisible:!1,isPackingModalShow:!1,selectPack:{store:2,take_out:1},selectMode:"store",isTablewareModalShow:!1,isSelectedTableware:0,tablewareInfo:void 0,isPackingModalForceShow:!1,dineTakeoutSwitch:!1},this.$$refs=new _.a.RefsArray}},{key:"componentDidMount",value:function(){Object(f.b)("订单结算"),this.initSettlement(),this.initProductsList()}},{key:"componentWillUnmount",value:function(){this.heyteaRemarkEvent&&this.heyteaRemarkEvent.remove()}},{key:"componentDidShow",value:function(){var e;this.currentShop.id!==this.props.cloudShoppingCart.shop.id&&(-1!==(e=_.a.getCurrentPages().reverse().findIndex((function(e){return de.groupMealIndex.includes(e.route)})))?M.b.back(e):M.b.back(2))}},{key:"_createHeaderData",value:function(e){var t=this;return function(){var e=(o=t.props.cloudShoppingCart).shop,a=o.takeoutAddress,n=o.grouponDateWeek,o=o.grouponDateTime,r=void 0===(r=(i=a||{}).name)?"":r,s=void 0===(s=i.phone)?"":s,i=void 0===(i=i.complete_address)?"":i,c=void 0===(c=(e||{}).name)?"":c,u=t.state.phoneInput,l=Object(S.c)("/img/group_meal/settlement/ic_arrow_shop_right.png",-1),p=Object(S.c)("/img/group_meal/settlement/ic_address.png",-1);return t.$AF0=function(e){t.setState({phoneInput:e.detail.value})},t.$AF1=function(e){_.a.showLoading({title:ge().sett_toast_get_phone});var a=(e=e.detail).encryptedData,n=e.iv;"getPhoneNumber:ok"===e.errMsg?Object(T.f)({encryptedData:a,iv:n}).then((function(e){_.a.hideLoading(),0===e.code?t.setState({phoneInput:e.data.phone}):_.a.showToast({title:ge().sett_toast_get_phone_fail,icon:"none"})})).catch((function(){_.a.hideLoading()})):_.a.hideLoading()},{anonymousState__temp:l,anonymousState__temp2:p,anonymousState__temp3:Object(S.c)("/img/group_meal/settlement/ic_arrow_right.png"),anonymousState__temp42:Boolean(!a),takeoutAddress:a,phoneInput:u,complete_address:i,name:c,addrName:r,phone:s,shop:e,grouponDateWeek:n,grouponDateTime:o}}}},{key:"_createBodyData",value:function(e){var t=this;return function(){var a=Object(m.genCompid)(e+"$compid__3449"),n=(a=o()(a,2))[0],r=(a=a[1],Object(m.genCompid)(e+"$compid__3450")),s=(r=o()(r,2))[0],i=(r=r[1],Object(m.genCompid)(e+"$compid__3451")),c=(i=o()(i,2))[0],u=(i=i[1],Object(m.genCompid)(e+"$compid__3452")),l=(u=o()(u,2))[0],p=(u=u[1],Object(m.genCompid)(e+"$compid__3453")),d=(p=o()(p,2))[0],_=(p=p[1],(h=t.props).cloudShoppingCart),h=h.user.userInfo,f=_.shop,y=_.shopMonetaryUnit,g=_.takeoutAddress,k=_.packingFeeTakeawayDefaultSelect,S=(N=t.state).goodsList,w=N.boxPrice,P=N.deliveryOriginPrice,C=N.totalPrice,T=N.totalCount,A=N.isShowBox,x=N.heyTeaRemark,v=N.isPackingModalShow,O=N.selectPack,M=N.selectMode,I=N.isSelectedTableware,D=N.tablewareInfo,B=N.isTablewareModalShow,L=N.mixPayInfoStatus.useBlance,N=(N=N.selectWallet?Object(b.c)(C,L):C)<0?0:N,j=(L=ge()).sett_package_fee_option,$=(C=L.sett_ensure_freshness_and_quality_of_hot_or_iced_drinks,L.sett_pack_fee),W=L.sett_box_fee,E=L.sett_delivery_fee,R=L.common_select_please,G=(L=Boolean(g),j),U="";switch(X=O[M]){case 0:G=R,U=" golden";break;case 1:G="¥"+w;break;case 2:G=j,U=" grey"}var Z=pe+"/img/common/more-arrow-right.png",z="settlement-bag-checkbox-check "+(L&&" takeaway"),V=(D||{}).isShowOption,Y={fee:"¥"+w,isTakeout:L,isTableware:B,unit:"¥",dataByLocal:void 0,dataByCloud:D},J=(Y=Object(se.a)(Y,I)).modalKey,H=Y.price,q=Y.titleData,Q=Y.tipContent,K=(Y=Y.entranceSubtitle,t._createGroupDiscountData(e+"cfahzzzzzz")()),X=L?null:ce()(["sett-bag-left-t",X&&"selected"]),ee=(k=B||v?!k:null,ge().sett_remark),te=(_=Boolean(_.takeoutAddress)?ge().remark_no_contact:ge().remark_default,T=F.a.template(ge().sett_total_goods,{goodsQuantity:T}),Boolean(P));return m.propsManager.set({data:S,tablewareInfo:D},a,n),(B||v)&&m.propsManager.set({visible:!0,modalKey:J,titleData:q,titleAlignment:"left",selectMode:M,selectPack:O,selectTableware:I,price:H,tipContent:Q,onTablewareOrPackingConfirm:t.handleTablewareOrPackingConfirm,onClickClose:t.onPackingOrTablewareModalClose,isDefaultNoPackingByTakeaway:k,needLongText:v&&L,isForceShowByPack:!1},r,s),V&&m.propsManager.set({onClick:t.handleOnSettlementEntranceItemClick,tablewareSwitchType:I,subtitleText:Y},i,c),m.propsManager.set({height:100,title:ee,value:x,placeholder:_,onClick:t.onGoRemark},u,l),m.propsManager.set({shop:f,userInfo:h,onCurrentPayment:t.onCurrentPayment},p,d),{anonymousState__temp5:X,anonymousState__temp6:k,anonymousState__temp7:ee,anonymousState__temp8:_,anonymousState__temp9:T,anonymousState__temp43:te,$compid__3449:a,$compid__3450:r,$compid__3451:i,$compid__3452:u,$compid__3453:p,isShowBox:A,takeoutAddress:g,isTakeaway:L,infoIcon2:ue.a,settBagTextColor:U,settBagIcon:Z,settBagIconClass:z,anonymousState__temp4:K,isTablewareModalShow:B,isPackingModalShow:v,isShowOption:V,sett_pack_fee:$,sett_box_fee:W,sett_ensure_freshness_and_quality_of_hot_or_iced_drinks:C,settBagText:G,sett_delivery_fee:E,shopMonetaryUnit:y,deliveryOriginPrice:P,currentPrice:N}}}},{key:"_createFooterData",value:function(e){var t=this;return function(){var e=(c=t.state).totalPrice,a=c.isChoosedBag,n=c.isShowBox,o=c.isPackingModalForceShow,r=c.selectPack,s=t.props.cloudShoppingCart.takeoutAddress,i=c.mixPayInfoStatus.useBlance,c=(c=c.selectWallet?Object(b.c)(e,i):e)<0?0:c;return i=n&&s,{anonymousState__temp10:ce()("settlement-stick-bottom",o&&" zIndex"),anonymousState__temp11:Object(m.internal_inline_style)(Object(y.a)(2)),anonymousState__temp12:i&&a?ge().sett_use_packing:null,anonymousState__temp13:i?ge().sett_nouse_packing:null,anonymousState__temp14:ce()("settlement-stick-bottom-pay",o&&!r.take_out&&"grey"),showPackingText:i,isChoosedBag:a,currentPrice:c}}}},{key:"getGroupDiscount",value:function(e,t){var a=this,n=t||this.state.activityList,o=[],r=n.some((function(e){return 2===e.type&&e.exclusionFreightIs}));return n.forEach((function(t){var s,i={title:t.name,price:t.discountPrice,choose:t.isChoosed,type:t.type,icon:Object(S.c)(2===t.type?"img/group_meal/icon_qiye.png":"img/group_meal/icon_waimai.png")},c={choosed:t.isChoosed,isBest:!1,isMulti:!1,subItems:[i],total:t.discountPrice,id:""+t.type};e&&t.isChoosed&&!a.bestDiscountId&&1<n.length&&(a.bestDiscountId=""+t.type),r||3===t.type?(c.isBest=a.bestDiscountId===c.id,o.push(c)):(s=o.find((function(e){return e.isMulti})))?(s.total=Object(b.d)(s.total,t.discountPrice),s.isBest=a.bestDiscountId===s.id,s.subItems.push(i)):(c.isBest=a.bestDiscountId===c.id,c.isMulti=!0,o.push(c))})),1===o.length&&(o[0].isBest=!1),o}},{key:"_createGropDiscountLineData",value:function(e){var t=this;return function(e){var a=t.props.cloudShoppingCart.shopMonetaryUnit;return{anonymousState__temp15:3===e.type?Object(S.c)("img/paid_member/paid-member-ic2.png"):null,item:e,shopMonetaryUnit:a}}}},{key:"handleShowDiscountModal",value:function(){var e=this;this.setState({discountListWithModal:this.getGroupDiscount()},(function(){e.setState({showDiscountModal:!0})}))}},{key:"handleSwitchDiscount",value:function(e){var t=this.state.discountListWithModal;t&&!t[e].choosed&&this.setState({discountListWithModal:t.map((function(t,a){return t.choosed=e===a,t}))})}},{key:"handleEnterDiscount",value:function(){this.handleSelectActivity(),this.setState({showInitBestTip:!1,showDiscountModal:!1})}},{key:"_createGroupDiscountData",value:function(e){var t=this;return function(){var a=t.getGroupDiscount(),n=a.find((function(e){return e.choosed})),o=void 0===(o=t.state.showInitBestTip)||o,r=n?n.subItems.map((function(a,o){return a={$original:Object(m.internal_get_original)(a)},{$LS__temp17:n&&a.$original.choose?t._createGropDiscountLineData(e+"cfaizzzzzz"+o)(a.$original):null,$original:a.$original}})):[];return{chooseItem:n,loopArray1242:r,discount:a,showInitBestTip:o,arrowRightIconGold:le.a}}}},{key:"_createData",value:function(){var e=this,t=(this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{},this.$prefix),a=Object(m.genCompid)(t+"$compid__3454"),n=(a=o()(a,2))[0],r=(a=a[1],Object(m.genCompid)(t+"$compid__3455")),s=(r=o()(r,2))[0],i=(r=r[1],Object(m.genCompid)(t+"$compid__3456")),c=(i=o()(i,2))[0],u=(i=i[1],Object(m.genCompid)(t+"$compid__3457")),l=(u=o()(u,2))[0],p=(u=u[1],Object(m.genCompid)(t+"$compid__3458")),d=(p=o()(p,2))[0],_=(p=p[1],Object(m.genCompid)(t+"$compid__3459")),h=(_=o()(_,2))[0],f=(_=_[1],Object(m.genCompid)(t+"$compid__3460")),y=(f=o()(f,2))[0],g=(f=f[1],(B=this.__state).dateTimeModalVisible),b=B.refreshDatetimeCount,k=B.isShowSecondConfirmationModal,w=B.isShowAddresConfrim,C=B.showPackModal,T=B.showWalletInputPop,A=B.showPayConfirm,x=B.totalPrice,v=B.showDiscountModal,O=B.discountListWithModal,I=(D=B.mixPayInfoStatus).mixStatus,D=D.useBlance,B=void 0===(B=B.walletWithGiftParams.tradeNo)?0:B,L=(j=(F=this.__props).cloudShoppingCart).shop,N=j.takeoutAddress,j=j.shopMonetaryUnit,F=F.user.userInfo.id,$=Object(P.n)(L.city_code),W=O&&O.find((function(e){return e.choosed})),E=(W=W?W.total:0,this._createHeaderData(t+"cfajzzzzzz")()),R=this._createBodyData(t+"cfbazzzzzz")(),G=this._createFooterData(t+"cfbbzzzzzz")(),U=C?pe+"/img/index/heytea-baowen.png":null,Z=C?$?ge().sett_box_fee_modal_title_SH:ge().sett_box_fee_modal_title:null,z=C?$?ge().sett_box_fee_modal_content_SH:ge().sett_box_fee_modal_content:null,V=C?$?ge().sett_box_fee_modal_cancelText_SH:ge().sett_box_fee_modal_cancelText:null,Y=($=C?$?ge().sett_box_fee_modal_confirmText_SH:ge().sett_box_fee_modal_confirmText:null,T?function(){var t=(Object(m.getStorageSync)(me.makeOrderInfo)||{}).orderNo;e.walletPayCallBack(t)}:null),J=(this.$AF2=function(){e.setState({dateTimeModalVisible:!1})},function(){e.setState({isShowAddresConfrim:!1}),M.b.to(de.shoppingAddress+"?isShowUselessAddress=1&addressId="+(N||{}).id+"&isGroupMeal=true&isConfirmAfterBack=true")}),H=(v=!!v,this.$AF3=function(){e.setState({showDiscountModal:!1})},{backgroundColor:"#f6f6f6"}),q=O?O.map((function(a,n){var o=1<(a={$original:Object(m.internal_get_original)(a)}).$original.subItems.length,r=a.$original.subItems[0].type,s="img/group_meal/g-dis-btn-"+(a.$original.choosed?"s":"n")+".png",i=a.$original.subItems[0],c=o?ce()("g-discount-s-box-multiple-item",a.$original.choosed&&"active"):null,u="cfbdz"+n,l=(e.$AF4Map[u]=function(){e.handleSwitchDiscount(n)},o?Object(S.c)(s):null),p=o?null:ce()("g-discount-s-box-single-item",a.$original.choosed&&"active"),d="cfbez"+n,_=(e.$AF5Map[d]=function(){e.handleSwitchDiscount(n)},o||3!==i.type?null:Object(S.c)("img/paid_member/paid-member-ic2.png")),h=o?null:Object(S.c)(s),f=o?a.$original.subItems.map((function(r,s){return r={$original:Object(m.internal_get_original)(r)},s=o?e._createGropDiscountLineData(t+"cfbczzzzzz"+n+s+n)(r.$original):null,{hasMultiple:a.hasMultiple,key:a.key,btnImg:a.btnImg,oneItem:a.oneItem,$LS__temp22:s,$original:r.$original}})):[];return{hasMultiple:o,key:r,btnImg:s,oneItem:i,$LS__temp33:c,_$indexKey:u,$LS__temp35:l,$LS__temp37:p,_$indexKey2:d,$LS__temp39:_,$LS__temp41:h,$AC__185:f,$original:a.$original}})):[];return C&&m.propsManager.set({imageUrl:U,title:Z,content:z,cancelText:V,confirmText:$,onCancel:this.onClickUnUseingPack,onConfirm:this.onClickUseingPack},a,n),T&&m.propsManager.set({unit:j,orderPayment:D,orderTotal:x,mixStatus:I,onColse:this.onCloseWalleModal,paymentCallBack:Y,userId:F,tradeNo:B},r,s),A&&m.propsManager.set({unit:j,useBlance:D,orderPayment:x,paymentCallBack:this.giftPaycallback,onColse:this.onClosePayConfirm},i,c),m.propsManager.set({visible:g,onClose:this.$AF2,onConfirm:this.handleDatetimeConfirm,refresh:b},u,l),m.propsManager.set({isShow:k,shop:L,onNearbyShopModalConfirmPress:this.onNearbyShopModalConfirmPress,onNearbyShopModalCancelPress:this.onNearbyShopModalCancelPress,onNearbyShopModalClose:this.onNearbyShopModalClose,isGroupMeal:!0},p,d),m.propsManager.set({data:N,show:w,changeAddr:J,confirm:this.confirmAddress},_,h),m.propsManager.set({title:"选择团餐优惠",visible:v,onClickClose:this.$AF3,contentStyle:H},f,y),Object.assign(this.__state,{anonymousState__temp23:U,anonymousState__temp24:Z,anonymousState__temp25:z,anonymousState__temp26:V,anonymousState__temp27:$,anonymousState__temp28:Y,anonymousState__temp29:J,anonymousState__temp30:v,anonymousState__temp31:H,loopArray1243:q,$compid__3454:a,$compid__3455:r,$compid__3456:i,$compid__3457:u,$compid__3458:p,$compid__3459:_,$compid__3460:f,anonymousState__temp18:E,anonymousState__temp19:R,anonymousState__temp20:G,discountListWithModal:O,shopMonetaryUnit:j,discountTotal:W,isTakeaway:this.isTakeaway}),this.__state}},{key:"$AF0",value:function(e){}},{key:"$AF1",value:function(e){}},{key:"$AF2",value:function(e){}},{key:"$AF3",value:function(e){}},{key:"$AF4",value:function(e){for(var t,a=arguments.length,n=Array(1<a?a-1:0),o=1;o<a;o++)n[o-1]=arguments[o];return this.$AF4Map[e]&&(t=this.$AF4Map)[e].apply(t,n)}},{key:"$AF5",value:function(e){for(var t,a=arguments.length,n=Array(1<a?a-1:0),o=1;o<a;o++)n[o-1]=arguments[o];return this.$AF5Map[e]&&(t=this.$AF5Map)[e].apply(t,n)}},{key:"isTakeaway",get:function(){var e=this.props.cloudShoppingCart.takeoutAddress;return Boolean(e&&e.id)}}]),ie=c=be,c.$$events=["handleShopNameClick","$AF0","$AF1","handleDateTimeClick","onPackingModalShow","onClickPrePayment","handleShowDiscountModal","$AF4","$AF5","handleEnterDiscount"],c.$$componentPath="pages/group_meal/settlement/index",(n=ie).config={allowsBounceVertical:"NO"},n=Object(p.a)([Object(h.inject)("user","cloudShoppingCart"),h.observer],n),Component(a(0).default.createComponent(n,!0)),a.d(t,"PaymentId",(function(){return oe}))},485:function(e,t,a){e.exports=a.p+"pages/group_meal/settlement/index.wxml"}},[[3234,0,1,2,3]]]); 
 			}); 	require("pages/group_meal/settlement/index.js");
 		__wxRoute = 'pages/group_meal/shopping_cart/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/group_meal/shopping_cart/index.js';	define("pages/group_meal/shopping_cart/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
(wx.webpackJsonp=wx.webpackJsonp||[]).push([[366],{1673:function(t,e,n){n(486)},1674:function(t,e,n){},3454:function(t,e,n){n.r(e),n(1673),e=n(1);var o,a=n.n(e),p=(e=n(5),n.n(e)),i=(e=n(6),e=n.n(e),n(3)),r=n.n(i),s=(i=n(9),n.n(i)),c=(i=n(7),i=n.n(i),n(15)),l=n(0),_=n.n(l),u=n(20);function h(){var t,e;p()(this,h);for(var n=arguments.length,o=Array(n),a=0;a<n;a++)o[a]=arguments[a];return(e=t=r()(this,(t=h.__proto__||Object.getPrototypeOf(h)).call.apply(t,[this].concat(o)))).$usedState=["anonymousState__temp","$compid__3285","cloudShoppingCart"],t.config={disableScroll:!0,allowsBounceVertical:"NO",enablePullDownRefresh:!1,navigationStyle:"custom",transparentTitle:"always",titlePenetrate:"YES",navigationBarTitleText:"",defaultTitle:""},t.customComponents=["ShoppingBagDetail","ShoppingBagBase"],r()(t,e)}n(1674),o=l.Component,i()(h,o),e()(h,[{key:"_constructor",value:function(){s()(h.prototype.__proto__||Object.getPrototypeOf(h.prototype),"_constructor",this).apply(this,arguments),this.$$refs=new _.a.RefsArray}},{key:"componentDidMount",value:function(){}},{key:"componentDidShow",value:function(){(0,this.props.cloudShoppingCart.getShoppingCartInfo)()}},{key:"_createData",value:function(){this.__state=arguments[0]||this.state||{},this.__props=arguments[1]||this.props||{};var t=this.$prefix,e=(t=Object(l.genCompid)(t+"$compid__3285"),(t=a()(t,2))[0]),n=(t=t[1],Object(l.internal_inline_style)({}));return l.propsManager.set({isCartPage:!0},t,e),Object.assign(this.__state,{anonymousState__temp:n,$compid__3285:t}),this.__state}}]),o=i=h,i.$$events=[],i.$$componentPath="pages/group_meal/shopping_cart/index",e=o,e=Object(c.a)([Object(u.inject)("user","cloudShoppingCart"),u.observer],e),Component(n(0).default.createComponent(e,!0))},486:function(t,e,n){t.exports=n.p+"pages/group_meal/shopping_cart/index.wxml"}},[[3454,0,1,2]]]); 
 			}); 	require("pages/group_meal/shopping_cart/index.js");
 	