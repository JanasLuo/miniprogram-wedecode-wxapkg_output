/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx55=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx55:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx55 || [];
function gz$gwx55_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_1)return __WXML_GLOBAL__.ops_cached.$gwx55_1
__WXML_GLOBAL__.ops_cached.$gwx55_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'cell']],[[4],[[5],[[5],[[7],[3,'size']]],[[9],[[9],[[9],[[8],'center',[[7],[3,'center']]],[[8],'required',[[7],[3,'required']]]],[[8],'borderless',[[2,'!'],[[7],[3,'border']]]]],[[8],'clickable',[[2,'||'],[[7],[3,'isLink']],[[7],[3,'clickable']]]]]]]]]])
Z([3,'van-cell--hover hover-class'])
Z([3,'70'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'icon']])
Z([3,'van-cell__left-icon-wrap'])
Z([3,'van-cell__left-icon'])
Z(z[5])
Z([1,true])
Z([3,'icon'])
Z([3,'van-cell__title title-class'])
Z([[12],[[6],[[7],[3,'computed']],[3,'titleStyle']],[[5],[[9],[[8],'titleWidth',[[7],[3,'titleWidth']]],[[8],'titleStyle',[[7],[3,'titleStyle']]]]]])
Z([[7],[3,'title']])
Z(z[9])
Z([3,'title'])
Z([[2,'||'],[[7],[3,'label']],[[7],[3,'useLabelSlot']]])
Z([3,'van-cell__label label-class'])
Z([[7],[3,'useLabelSlot']])
Z([3,'label'])
Z([[7],[3,'label']])
Z([3,'van-cell__value value-class'])
Z([[2,'||'],[[7],[3,'value']],[[2,'==='],[[7],[3,'value']],[1,0]]])
Z(z[9])
Z([[7],[3,'isLink']])
Z([3,'van-cell__right-icon-wrap right-icon-class'])
Z([3,'van-cell__right-icon'])
Z([[2,'?:'],[[7],[3,'arrowDirection']],[[2,'+'],[[2,'+'],[1,'arrow'],[1,'-']],[[7],[3,'arrowDirection']]],[1,'arrow']])
Z(z[9])
Z([3,'right-icon'])
Z([3,'extra'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_1);return __WXML_GLOBAL__.ops_cached.$gwx55_1
}
function gz$gwx55_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_2)return __WXML_GLOBAL__.ops_cached.$gwx55_2
__WXML_GLOBAL__.ops_cached.$gwx55_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'van-count-down'])
Z([[7],[3,'useSlot']])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx55_2);return __WXML_GLOBAL__.ops_cached.$gwx55_2
}
function gz$gwx55_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_3)return __WXML_GLOBAL__.ops_cached.$gwx55_3
__WXML_GLOBAL__.ops_cached.$gwx55_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showWrapper']])
Z([3,'onOpened'])
Z([3,'onClosed'])
Z([3,'toggle'])
Z([3,'onOpen'])
Z([3,'onClose'])
Z([[7],[3,'closeOnClickOverlay']])
Z([a,[3,'position: absolute;'],[[7],[3,'popupStyle']]])
Z([[2,'?:'],[[7],[3,'transition']],[[7],[3,'duration']],[1,0]])
Z([[7],[3,'overlay']])
Z(z[7][1])
Z([[2,'?:'],[[2,'==='],[[7],[3,'direction']],[1,'down']],[1,'top'],[1,'bottom']])
Z([[7],[3,'rootPortal']])
Z([[7],[3,'safeAreaTabBar']])
Z([[7],[3,'showPopup']])
Z([[7],[3,'options']])
Z([3,'value'])
Z([3,'onOptionTap'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'dropdown-item__option']],[[8],'active',[[2,'==='],[[6],[[7],[3,'item']],[3,'value']],[[7],[3,'value']]]]]])
Z([1,true])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'value']],[[7],[3,'value']]])
Z([3,'van-dropdown-item__icon'])
Z([[7],[3,'activeColor']])
Z([3,'success'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_3);return __WXML_GLOBAL__.ops_cached.$gwx55_3
}
function gz$gwx55_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_4)return __WXML_GLOBAL__.ops_cached.$gwx55_4
__WXML_GLOBAL__.ops_cached.$gwx55_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx55_4);return __WXML_GLOBAL__.ops_cached.$gwx55_4
}
function gz$gwx55_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_5)return __WXML_GLOBAL__.ops_cached.$gwx55_5
__WXML_GLOBAL__.ops_cached.$gwx55_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'arrowDirection']])
Z([[7],[3,'border']])
Z([[7],[3,'center']])
Z([[7],[3,'clickable']])
Z([3,'custom-class van-field'])
Z([[7],[3,'customStyle']])
Z([[7],[3,'leftIcon']])
Z([[7],[3,'isLink']])
Z([[7],[3,'required']])
Z([[7],[3,'size']])
Z([3,'margin-right: 12px;'])
Z([[7],[3,'titleWidth']])
Z([3,'left-icon'])
Z([3,'icon'])
Z([[7],[3,'label']])
Z([1,true])
Z([3,'label'])
Z([3,'title'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'field__body']],[[4],[[5],[[7],[3,'type']]]]]])
Z([3,'onClickInput'])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'field__control']],[[4],[[5],[[5],[[7],[3,'inputAlign']]],[1,'custom']]]]])
Z([3,'input'])
Z([[2,'==='],[[7],[3,'type']],[1,'textarea']])
Z(z[15])
Z([[7],[3,'showClear']])
Z([3,'onClear'])
Z([3,'van-field__clear-root van-field__icon-root'])
Z([[7],[3,'clearIcon']])
Z([3,'onClickIcon'])
Z([3,'van-field__icon-container'])
Z([[2,'||'],[[7],[3,'rightIcon']],[[7],[3,'icon']]])
Z([a,[3,'van-field__icon-root '],[[7],[3,'iconClass']]])
Z([3,'right-icon-class'])
Z(z[30])
Z([3,'right-icon'])
Z(z[13])
Z([3,'button'])
Z([[2,'&&'],[[7],[3,'showWordLimit']],[[7],[3,'maxlength']]])
Z([[7],[3,'errorMessage']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_5);return __WXML_GLOBAL__.ops_cached.$gwx55_5
}
function gz$gwx55_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_6)return __WXML_GLOBAL__.ops_cached.$gwx55_6
__WXML_GLOBAL__.ops_cached.$gwx55_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx55_6);return __WXML_GLOBAL__.ops_cached.$gwx55_6
}
function gz$gwx55_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_7)return __WXML_GLOBAL__.ops_cached.$gwx55_7
__WXML_GLOBAL__.ops_cached.$gwx55_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx55_7);return __WXML_GLOBAL__.ops_cached.$gwx55_7
}
function gz$gwx55_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_8)return __WXML_GLOBAL__.ops_cached.$gwx55_8
__WXML_GLOBAL__.ops_cached.$gwx55_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'&&'],[[2,'!=='],[[7],[3,'info']],[1,null]],[[2,'!=='],[[7],[3,'info']],[1,'']]],[[7],[3,'dot']]])
})(__WXML_GLOBAL__.ops_cached.$gwx55_8);return __WXML_GLOBAL__.ops_cached.$gwx55_8
}
function gz$gwx55_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_9)return __WXML_GLOBAL__.ops_cached.$gwx55_9
__WXML_GLOBAL__.ops_cached.$gwx55_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'search']],[[8],'withaction',[[2,'||'],[[7],[3,'showAction']],[[7],[3,'useActionSlot']]]]]],[3,' custom-class']])
Z([a,[3,'background: '],[[7],[3,'background']]])
Z([[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'search__content']],[[4],[[5],[[7],[3,'shape']]]]]])
Z([[7],[3,'label']])
Z([1,true])
Z([3,'label'])
Z([3,'onBlur'])
Z([3,'onChange'])
Z([3,'onClear'])
Z([3,'onClickInput'])
Z([3,'onSearch'])
Z([3,'onFocus'])
Z([1,false])
Z([3,'van-search__field field-class'])
Z([[7],[3,'clearIcon']])
Z([[7],[3,'clearTrigger']])
Z([[7],[3,'clearable']])
Z([3,'search'])
Z([[7],[3,'cursorSpacing']])
Z([3,'padding: 5px 10px 5px 0; background-color: transparent;'])
Z([[7],[3,'disabled']])
Z([[7],[3,'error']])
Z([[7],[3,'focus']])
Z([[7],[3,'inputAlign']])
Z([3,'input-class'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'useLeftIconSlot']]],[[7],[3,'leftIcon']],[1,'']])
Z([[7],[3,'maxlength']])
Z([[7],[3,'placeholder']])
Z([[7],[3,'placeholderStyle']])
Z([[7],[3,'readonly']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'useRightIconSlot']]],[[7],[3,'rightIcon']],[1,'']])
Z(z[17])
Z([[7],[3,'value']])
Z([[7],[3,'useLeftIconSlot']])
Z([3,'left-icon'])
Z(z[34])
Z([[7],[3,'useRightIconSlot']])
Z([3,'right-icon'])
Z(z[37])
Z([[2,'||'],[[7],[3,'showAction']],[[7],[3,'useActionSlot']]])
Z([3,'van-search__action'])
Z([3,'van-search__action--hover'])
Z([3,'70'])
Z([[7],[3,'useActionSlot']])
Z([3,'action'])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx55_9);return __WXML_GLOBAL__.ops_cached.$gwx55_9
}
function gz$gwx55_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_10)return __WXML_GLOBAL__.ops_cached.$gwx55_10
__WXML_GLOBAL__.ops_cached.$gwx55_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx55_10);return __WXML_GLOBAL__.ops_cached.$gwx55_10
}
function gz$gwx55_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_11)return __WXML_GLOBAL__.ops_cached.$gwx55_11
__WXML_GLOBAL__.ops_cached.$gwx55_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shouldRender']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_11);return __WXML_GLOBAL__.ops_cached.$gwx55_11
}
function gz$gwx55_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_12)return __WXML_GLOBAL__.ops_cached.$gwx55_12
__WXML_GLOBAL__.ops_cached.$gwx55_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[1,'tabs']]]])
Z([3,'onTouchScroll'])
Z([[7],[3,'container']])
Z([[2,'!'],[[7],[3,'sticky']]])
Z([[7],[3,'offsetTop']])
Z([[7],[3,'zIndex']])
Z([a,[[2,'+'],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[1,'tabs--']]],[[7],[3,'type']]],[3,' '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tabs__wrap']],[[8],'scrollable',[[7],[3,'scrollable']]]]],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'line']],[[7],[3,'border']]],[1,'van-hairline--top-bottom'],[1,'']],[3,' wrap-class']])
Z([3,'nav-left'])
Z([a,[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tabs__nav']],[[4],[[5],[[5],[[7],[3,'type']]],[[8],'complete',[[2,'!'],[[7],[3,'ellipsis']]]]]]]],[3,' nav-class']])
Z([[12],[[6],[[7],[3,'computed']],[3,'navStyle']],[[5],[[5],[[7],[3,'color']]],[[7],[3,'type']]]])
Z([[2,'==='],[[7],[3,'type']],[1,'line']])
Z([[7],[3,'tabs']])
Z([3,'index'])
Z([3,'onTap'])
Z([a,[[12],[[6],[[7],[3,'computed']],[3,'tabClass']],[[5],[[5],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]],[[7],[3,'ellipsis']]]],z[6][2],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tab']],[[9],[[9],[[8],'active',[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]],[[8],'disabled',[[6],[[7],[3,'item']],[3,'disabled']]]],[[8],'complete',[[2,'!'],[[7],[3,'ellipsis']]]]]]]])
Z([[7],[3,'index']])
Z([[12],[[6],[[7],[3,'computed']],[3,'tabStyle']],[[5],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'active',[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]],[[8],'ellipsis',[[7],[3,'ellipsis']]]],[[8],'color',[[7],[3,'color']]]],[[8],'type',[[7],[3,'type']]]],[[8],'disabled',[[6],[[7],[3,'item']],[3,'disabled']]]],[[8],'titleActiveColor',[[7],[3,'titleActiveColor']]]],[[8],'titleInactiveColor',[[7],[3,'titleInactiveColor']]]],[[8],'swipeThreshold',[[7],[3,'swipeThreshold']]]],[[8],'scrollable',[[7],[3,'scrollable']]]]]])
Z([[2,'||'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'info']],[1,null]],[[6],[[7],[3,'item']],[3,'dot']]])
Z([3,'van-tab__title__info'])
Z([[6],[[7],[3,'item']],[3,'dot']])
Z([[6],[[7],[3,'item']],[3,'info']])
Z([3,'nav-right'])
Z([3,'onTouchEnd'])
Z(z[22])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([3,'van-tabs__content'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_12);return __WXML_GLOBAL__.ops_cached.$gwx55_12
}
function gz$gwx55_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_13)return __WXML_GLOBAL__.ops_cached.$gwx55_13
__WXML_GLOBAL__.ops_cached.$gwx55_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'custom-class '],[[12],[[6],[[7],[3,'utils']],[3,'bem']],[[5],[[5],[1,'tag']],[[4],[[5],[[5],[[5],[[7],[3,'type']]],[[7],[3,'size']]],[[9],[[9],[[8],'mark',[[7],[3,'mark']]],[[8],'plain',[[7],[3,'plain']]]],[[8],'round',[[7],[3,'round']]]]]]]]])
Z([[12],[[6],[[7],[3,'computed']],[3,'rootStyle']],[[5],[[9],[[9],[[8],'plain',[[7],[3,'plain']]],[[8],'color',[[7],[3,'color']]]],[[8],'textColor',[[7],[3,'textColor']]]]]])
Z([[7],[3,'closeable']])
Z([3,'onClose'])
Z([3,'van-tag__close'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_13);return __WXML_GLOBAL__.ops_cached.$gwx55_13
}
function gz$gwx55_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_14)return __WXML_GLOBAL__.ops_cached.$gwx55_14
__WXML_GLOBAL__.ops_cached.$gwx55_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleRootTap'])
Z([3,'box'])
Z([[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'goodsOpt']],[3,'layoutOpt']],[3,'type']],[1,'list']],[1,'; background: #fff'],[1,'; background: linear-gradient(180deg, #FFF 20vh, #F5F5F5 50vh)']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b8-1']])
Z([3,'b8-2'])
Z([1,4])
Z(z[3])
Z([3,'b8-3'])
Z(z[3])
Z([1,true])
Z([3,'b8-4'])
Z([[2,'!'],[[7],[3,'isEmpty']]])
Z(z[3])
Z([3,'ALL_GOODS_CONFIG'])
Z([3,'b8-5'])
Z(z[9])
Z([3,'van-toast'])
Z([3,'van-notify'])
Z([1,5])
Z(z[3])
Z([3,'b8-10'])
Z([[7],[3,'noAutoAuth']])
Z([[7],[3,'protocolIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_14);return __WXML_GLOBAL__.ops_cached.$gwx55_14
}
function gz$gwx55_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_15)return __WXML_GLOBAL__.ops_cached.$gwx55_15
__WXML_GLOBAL__.ops_cached.$gwx55_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([3,'r-c'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b8-1']]]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b8-1'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b8-11']]]])
Z(z[5])
Z(z[6])
Z([3,'b8-11'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b8-6']]]])
Z(z[5])
Z(z[6])
Z([3,'b8-6'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b8-7']]]])
Z(z[5])
Z([1,false])
Z(z[6])
Z([3,'b8-7'])
Z(z[18])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b8-9']]]])
Z(z[5])
Z(z[6])
Z([3,'b8-9'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b8-0']]])
Z(z[5])
Z(z[6])
Z([3,'b8-0'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b8-13']]]])
Z(z[5])
Z(z[6])
Z([3,'b8-13'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b8-14']]])
Z(z[5])
Z(z[6])
Z([3,'b8-14'])
Z([1,7])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b8-15']]]])
Z(z[5])
Z(z[6])
Z([3,'b8-15'])
Z(z[5])
Z([3,'van-toast'])
Z([1,true])
Z(z[5])
Z([3,'van-dialog'])
Z(z[45])
Z(z[5])
Z(z[44])
Z(z[5])
Z(z[47])
})(__WXML_GLOBAL__.ops_cached.$gwx55_15);return __WXML_GLOBAL__.ops_cached.$gwx55_15
}
function gz$gwx55_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_16)return __WXML_GLOBAL__.ops_cached.$gwx55_16
__WXML_GLOBAL__.ops_cached.$gwx55_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'custom-class'])
Z([[7],[3,'elementStyle']])
Z([[7],[3,'borderAfter']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_16);return __WXML_GLOBAL__.ops_cached.$gwx55_16
}
function gz$gwx55_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_17)return __WXML_GLOBAL__.ops_cached.$gwx55_17
__WXML_GLOBAL__.ops_cached.$gwx55_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'skuData']])
Z([3,'handleSkuClose'])
Z(z[0])
Z([[7],[3,'themeClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_17);return __WXML_GLOBAL__.ops_cached.$gwx55_17
}
function gz$gwx55_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_18)return __WXML_GLOBAL__.ops_cached.$gwx55_18
__WXML_GLOBAL__.ops_cached.$gwx55_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cap-filter-bar theme-class'])
Z([3,'filter'])
Z([[7],[3,'filters']])
Z([[7],[3,'index']])
Z([[2,'>'],[[6],[[7],[3,'filters']],[3,'length']],[1,0]])
Z([3,'handleClick'])
Z([a,[3,'cap-filter-bar__item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'filter']],[3,'type']],[1,'sort']],[1,'cap-filter-bar__item--sort'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentFilter']]],[1,'cap-filter-bar__item--active'],[1,'']]])
Z(z[3])
Z([[2,'==='],[[6],[[7],[3,'filter']],[3,'type']],[1,'sort']])
Z([[7],[3,'isShowLayoutChange']])
Z([3,'handleChangeLayoutType'])
Z([3,'layout-icon'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'currentLayoutType']],[1,'two']],[1,'list-switching'],[1,'list-switch']])
Z([3,'18px'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_18);return __WXML_GLOBAL__.ops_cached.$gwx55_18
}
function gz$gwx55_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_19)return __WXML_GLOBAL__.ops_cached.$gwx55_19
__WXML_GLOBAL__.ops_cached.$gwx55_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'ump-tags-container'])
Z([[2,'>'],[[6],[[7],[3,'normalTags']],[3,'length']],[1,0]])
Z([[7],[3,'normalTags']])
Z([[6],[[7],[3,'colors']],[3,'tagBgColor']])
Z([3,'ump-tag'])
Z([[7],[3,'index']])
Z([1,true])
Z([[6],[[7],[3,'colors']],[3,'tagTextColor']])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx55_19);return __WXML_GLOBAL__.ops_cached.$gwx55_19
}
function gz$gwx55_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_20)return __WXML_GLOBAL__.ops_cached.$gwx55_20
__WXML_GLOBAL__.ops_cached.$gwx55_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showTitle']])
Z([[7],[3,'curTitleConfig']])
Z([3,'title'])
Z([3,'handleLoadMore'])
Z([[2,'!'],[[7],[3,'hasMore']]])
Z([[7],[3,'isLoading']])
Z([3,'handleGoodsBuy'])
Z([3,'handleGoodsItemClick'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'borderRadiusType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buttonText']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buyBtnExpress']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'buyButtonType']])
Z([3,'recommend-list'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'cornerMarkImage']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'cornerMarkType']])
Z([3,'goods-item-corner-mark'])
Z([3,'d'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'goodsMargin']])
Z([[7],[3,'heightStyle']])
Z([3,'cap-recommend'])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'imageFillStyle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'imageRatio']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'layout']])
Z([[7],[3,'recommendList']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'pageMargin']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showBuyButton']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showCornerMark']])
Z([[7],[3,'showLastSelfDefineItem']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showOriginPrice']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showPrice']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showSoldNum']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showSubTitle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showTitle']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'showUmpTags']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'sizeType']])
Z([1,2])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'textAlignType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'textStyleType']])
Z([[6],[[7],[3,'curLayoutConfig']],[3,'umpTagsMaxCount']])
Z([3,'last-item-in-list'])
Z(z[39])
Z([[7],[3,'skuData']])
Z([3,'handleSkuClose'])
Z(z[41])
Z([[7],[3,'themeClass']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_20);return __WXML_GLOBAL__.ops_cached.$gwx55_20
}
function gz$gwx55_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_21)return __WXML_GLOBAL__.ops_cached.$gwx55_21
__WXML_GLOBAL__.ops_cached.$gwx55_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showFloating']])
Z([[7],[3,'showGuide']])
Z([1,99999])
})(__WXML_GLOBAL__.ops_cached.$gwx55_21);return __WXML_GLOBAL__.ops_cached.$gwx55_21
}
function gz$gwx55_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_22)return __WXML_GLOBAL__.ops_cached.$gwx55_22
__WXML_GLOBAL__.ops_cached.$gwx55_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'all-goods__nav-tab'])
Z([a,[3,'padding-top: '],[[7],[3,'navPaddingTop']]])
Z([3,'toHome'])
Z([3,'all-goods__nav-tab-back-btn'])
Z([3,'https://b.yzcdn.cn/goods_share/home_black.png'])
Z([3,'25'])
Z([[7],[3,'hasLoadAll']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_22);return __WXML_GLOBAL__.ops_cached.$gwx55_22
}
function gz$gwx55_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_23)return __WXML_GLOBAL__.ops_cached.$gwx55_23
__WXML_GLOBAL__.ops_cached.$gwx55_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-button'])
Z([3,'prefix'])
Z([[7],[3,'btnText']])
Z([[7],[3,'hasIcon']])
Z([3,'coupon-button__icon'])
Z([[7],[3,'icon']])
Z([3,'suffix'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_23);return __WXML_GLOBAL__.ops_cached.$gwx55_23
}
function gz$gwx55_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_24)return __WXML_GLOBAL__.ops_cached.$gwx55_24
__WXML_GLOBAL__.ops_cached.$gwx55_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChange'])
Z([[2,'||'],[[6],[[7],[3,'themeConfig']],[3,'mainColor']],[1,'#fa1919']])
Z([[7],[3,'disabled']])
Z([3,'18px'])
Z([3,'coupon-checkbox__label'])
Z([[7],[3,'unavailable']])
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_24);return __WXML_GLOBAL__.ops_cached.$gwx55_24
}
function gz$gwx55_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_25)return __WXML_GLOBAL__.ops_cached.$gwx55_25
__WXML_GLOBAL__.ops_cached.$gwx55_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visible']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_25);return __WXML_GLOBAL__.ops_cached.$gwx55_25
}
function gz$gwx55_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_26)return __WXML_GLOBAL__.ops_cached.$gwx55_26
__WXML_GLOBAL__.ops_cached.$gwx55_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'statusData']],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_26);return __WXML_GLOBAL__.ops_cached.$gwx55_26
}
function gz$gwx55_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_27)return __WXML_GLOBAL__.ops_cached.$gwx55_27
__WXML_GLOBAL__.ops_cached.$gwx55_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx55_27);return __WXML_GLOBAL__.ops_cached.$gwx55_27
}
function gz$gwx55_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_28)return __WXML_GLOBAL__.ops_cached.$gwx55_28
__WXML_GLOBAL__.ops_cached.$gwx55_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'coupon-contentbox '],[[7],[3,'disabledClass']],[3,' '],[[7],[3,'unavailableClass']]])
Z([3,'coupon-contentbox__section coupon-contentbox__content'])
Z([3,'C1'])
Z([3,'coupon-contentbox__slot-default'])
Z([[7],[3,'content']])
Z([[7],[3,'disabled']])
Z([[7],[3,'extra']])
Z([[7],[3,'unavailable']])
Z([3,'coupon-contentbox__section coupon-contentbox__wrap'])
Z([3,'C2'])
Z(z[3])
Z([[2,'?:'],[[2,'||'],[[7],[3,'disabled']],[[7],[3,'unavailable']]],[1,''],[1,'coupon-contentbox__description']])
Z([[7],[3,'description']])
Z(z[5])
Z(z[7])
Z([[7],[3,'validEndTime']])
Z([[7],[3,'validStartTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_28);return __WXML_GLOBAL__.ops_cached.$gwx55_28
}
function gz$gwx55_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_29)return __WXML_GLOBAL__.ops_cached.$gwx55_29
__WXML_GLOBAL__.ops_cached.$gwx55_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-box custom-class'])
Z([[7],[3,'boxCls']])
Z([a,[[7],[3,'themeBgStyle']],[3,' '],[[7],[3,'themeBorderStyle']]])
Z([3,'coupon-box__section'])
Z([3,'A'])
Z([3,'C'])
Z([3,'B'])
Z([3,'D'])
Z([[7],[3,'showCollapse']])
Z([[2,'>='],[[7],[3,'collapse']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx55_29);return __WXML_GLOBAL__.ops_cached.$gwx55_29
}
function gz$gwx55_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_30)return __WXML_GLOBAL__.ops_cached.$gwx55_30
__WXML_GLOBAL__.ops_cached.$gwx55_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'coupon-description custom-class '],[[7],[3,'unavailableClass']],[3,' '],[[7],[3,'disabledClass']]])
Z([[7],[3,'valueStyle']])
Z([[2,'&&'],[[7],[3,'computedDescription']],[[6],[[7],[3,'computedDescription']],[3,'length']]])
Z([3,'coupon-description__content'])
Z([[2,'==='],[[6],[[7],[3,'computedDescription']],[3,'length']],[1,1]])
Z([1,true])
Z([[7],[3,'computedDescription']])
Z([3,'*this'])
Z([[2,'!=='],[[2,'+'],[[7],[3,'index']],[1,1]],[[6],[[7],[3,'computedDescription']],[3,'length']]])
Z([[7],[3,'validEndTime']])
Z([[7],[3,'showTimeData']])
Z([[6],[[7],[3,'timeDate']],[3,'days']])
Z([3,'handleCountDownChange'])
Z([3,'coupon-description__countdown'])
Z([[7],[3,'format']])
Z([[7],[3,'time']])
Z(z[5])
Z([[7],[3,'description']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_30);return __WXML_GLOBAL__.ops_cached.$gwx55_30
}
function gz$gwx55_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_31)return __WXML_GLOBAL__.ops_cached.$gwx55_31
__WXML_GLOBAL__.ops_cached.$gwx55_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx55_31);return __WXML_GLOBAL__.ops_cached.$gwx55_31
}
function gz$gwx55_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_32)return __WXML_GLOBAL__.ops_cached.$gwx55_32
__WXML_GLOBAL__.ops_cached.$gwx55_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-discountbox'])
Z([3,'coupon-discountbox__section'])
Z([3,'A1'])
Z([[7],[3,'autoFormatValue']])
Z([[7],[3,'autoWidth']])
Z([3,'coupon-discountbox__slot-default'])
Z([[7],[3,'disabled']])
Z([[7],[3,'maxWidth']])
Z([[7],[3,'prefix']])
Z([[7],[3,'themeClass']])
Z([[7],[3,'unavailable']])
Z([[7],[3,'unit']])
Z([[7],[3,'value']])
Z(z[1])
Z([3,'A2'])
Z(z[5])
Z([[7],[3,'description']])
Z(z[6])
Z([1,true])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx55_32);return __WXML_GLOBAL__.ops_cached.$gwx55_32
}
function gz$gwx55_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_33)return __WXML_GLOBAL__.ops_cached.$gwx55_33
__WXML_GLOBAL__.ops_cached.$gwx55_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'collapse']])
Z([3,'custom-coupon-box-action-class'])
Z([3,'custom-coupon-box-class'])
Z([[7],[3,'disabled']])
Z([[7],[3,'displayType']])
Z([[7],[3,'themeClass']])
Z([[7],[3,'unavailable']])
Z([3,'A'])
Z([[7],[3,'autoFormatValue']])
Z([[6],[[7],[3,'coupon']],[3,'threshold']])
Z(z[3])
Z([[7],[3,'discountPrefix']])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'coupon']],[3,'unit']])
Z([[6],[[7],[3,'coupon']],[3,'value']])
Z([3,'36px'])
Z([3,'topLeft'])
Z(z[5])
Z([[7],[3,'topLeftIcon']])
Z([[2,'!'],[[2,'!'],[[7],[3,'topLeftIcon']]]])
Z(z[16])
Z([[6],[[7],[3,'coupon']],[3,'name']])
Z([[6],[[7],[3,'coupon']],[3,'validTime']])
Z(z[3])
Z([[7],[3,'couponNameSuffix']])
Z([3,'C'])
Z([3,'max-width: 100%;'])
Z(z[5])
Z(z[6])
Z([[6],[[7],[3,'coupon']],[3,'validEndTime']])
Z([[6],[[7],[3,'coupon']],[3,'validStartTime']])
Z([[2,'!'],[[7],[3,'hideBtnWrap']]])
Z([3,'B'])
Z([3,'width: 100%;'])
Z([[7],[3,'isCheckbox']])
Z([3,'handleCheckboxChange'])
Z(z[3])
Z(z[5])
Z(z[6])
Z([[7],[3,'checkboxValue']])
Z([3,'checkbox'])
Z([[6],[[7],[3,'coupon']],[3,'status']])
Z(z[42])
Z([1,true])
Z([3,'handleBtnClick'])
Z([[7],[3,'btnText']])
Z([[7],[3,'btnType']])
Z(z[3])
Z([[7],[3,'btnIcon']])
Z(z[5])
Z(z[6])
Z([3,'btnPrefix'])
Z([3,'prefix'])
Z([3,'btnSuffix'])
Z([3,'suffix'])
Z(z[5])
Z([[7],[3,'getBRUrl']])
Z([[7],[3,'showCheckIn']])
Z([3,'couponExtra'])
Z([3,'D'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_33);return __WXML_GLOBAL__.ops_cached.$gwx55_33
}
function gz$gwx55_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_34)return __WXML_GLOBAL__.ops_cached.$gwx55_34
__WXML_GLOBAL__.ops_cached.$gwx55_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'_opt']],[3,'layoutOpt']],[[6],[[6],[[7],[3,'_opt']],[3,'layoutOpt']],[3,'type']]])
Z([[7],[3,'_opt']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[3])
Z(z[3])
Z([[9],[[9],[[8],'itemClick',[[8],'en',[1,'handleItemClick']]],[[8],'buttonClick',[[8],'en',[1,'showcaseHandleGoodsBuy']]]],[[8],'onItemImageLoaded',[[8],'en',[1,'handleItemImageLoaded']]]])
Z([[7],[3,'kdtId']])
Z([[7],[3,'uuid']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_34);return __WXML_GLOBAL__.ops_cached.$gwx55_34
}
function gz$gwx55_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_35)return __WXML_GLOBAL__.ops_cached.$gwx55_35
__WXML_GLOBAL__.ops_cached.$gwx55_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx55_35);return __WXML_GLOBAL__.ops_cached.$gwx55_35
}
function gz$gwx55_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_36)return __WXML_GLOBAL__.ops_cached.$gwx55_36
__WXML_GLOBAL__.ops_cached.$gwx55_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ump-tags-container'])
Z([[2,'>'],[[6],[[7],[3,'normalTags']],[3,'length']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'normalTags']])
Z(z[2])
Z([3,'_tic'])
Z([3,'ump-tag'])
Z([[6],[[7],[3,'colors']],[3,'tagBgColor']])
Z([1,true])
Z([[6],[[7],[3,'colors']],[3,'tagTextColor']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_36);return __WXML_GLOBAL__.ops_cached.$gwx55_36
}
function gz$gwx55_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_37)return __WXML_GLOBAL__.ops_cached.$gwx55_37
__WXML_GLOBAL__.ops_cached.$gwx55_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'load',[[8],'en',[1,'loadMore']]])
Z([3,'swipe'])
Z([1,false])
Z(z[4])
Z([[7],[3,'loadingMore']])
Z([[7],[3,'layoutConfig']])
Z(z[0])
Z([3,'item'])
Z([[7],[3,'formatRecommendList']])
Z([3,'alias'])
Z(z[7])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'card']])
Z(z[0])
Z(z[1])
Z([[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'cap-card-text-info'])
Z([[7],[3,'showCornerMark']])
Z([3,'card-custom-tags'])
Z(z[0])
Z([1,1])
Z([[6],[[7],[3,'item']],[3,'showDefaultTags']])
Z([[6],[[7],[3,'item']],[3,'showTags']])
Z([[2,'&&'],[[7],[3,'showMoreBtn']],[[7],[3,'listLoaded']]])
Z(z[7])
Z(z[0])
Z(z[1])
Z([3,'showcase-item-more'])
Z([[8],'tap',[[8],'en',[1,'jumpPage']]])
Z(z[0])
Z([3,'showcase-item-more-icon'])
Z([[2,'!'],[[7],[3,'listLoaded']]])
Z(z[7])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx55_37);return __WXML_GLOBAL__.ops_cached.$gwx55_37
}
function gz$gwx55_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_38)return __WXML_GLOBAL__.ops_cached.$gwx55_38
__WXML_GLOBAL__.ops_cached.$gwx55_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showItem']])
Z([3,'showcase-item'])
Z([[7],[3,'showcaseStyle']])
Z([3,'_p'])
Z([3,'showcase-item__more'])
Z([[8],'tap',[[9],[[8],'en',[1,'jumpPage']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'_tic'])
Z([3,'showcase-item__more-icon'])
Z([3,'arrow'])
Z(z[6])
Z(z[3])
Z(z[3])
Z(z[3])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'bizName']])
Z([[7],[3,'buyerId']])
Z([[7],[3,'recommendName']])
Z([[9],[[9],[[9],[[8],'renderSuccess',[[8],'en',[1,'handleLoadedFn']]],[[8],'loadFailed',[[8],'en',[1,'handleLoadedFn']]]],[[8],'itemClick',[[8],'en',[1,'handleItemClick']]]],[[8],'jumpPage',[[8],'en',[1,'jumpPage']]]])
Z([[7],[3,'goodsNumber']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'layoutConfig']])
Z([[7],[3,'loggerParams']])
Z([[7],[3,'loggerSpm']])
Z([[7],[3,'maxGoodsNumber']])
Z([[7],[3,'offlineId']])
Z([[7],[3,'loaded']])
Z([[6],[[7],[3,'item']],[3,'showCornerMark']])
Z(z[6])
Z([3,'20px'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_38);return __WXML_GLOBAL__.ops_cached.$gwx55_38
}
function gz$gwx55_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_39)return __WXML_GLOBAL__.ops_cached.$gwx55_39
__WXML_GLOBAL__.ops_cached.$gwx55_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasGoodsShowcase']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'showcase-popup'])
Z([[7],[3,'customStyle']])
Z([[8],'clickOverlay',[[8],'en',[1,'close']]])
Z([3,'bottom'])
Z([1,true])
Z(z[7])
Z([[7],[3,'show']])
Z([[7],[3,'showComp']])
Z(z[1])
Z(z[2])
Z([3,'showcase-popup__close'])
Z([3,'#c8c9cc'])
Z([[8],'tap',[[8],'en',[1,'close']]])
Z([3,'cross'])
Z([3,'22px'])
Z([3,'showcase-popup__scroll--view'])
Z([3,'item'])
Z([[7],[3,'showcaseItemList']])
Z([3,'bizName'])
Z(z[1])
Z(z[2])
Z(z[2])
Z([[7],[3,'buyerId']])
Z([[9],[[8],'loaded',[[8],'en',[1,'handleLoaded']]],[[8],'itemClick',[[8],'en',[1,'handleItemClick']]]])
Z([[7],[3,'item']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'loggerParams']])
Z([[7],[3,'loggerSpm']])
Z([[7],[3,'offlineId']])
Z([[7],[3,'isEmpty']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_39);return __WXML_GLOBAL__.ops_cached.$gwx55_39
}
function gz$gwx55_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_40)return __WXML_GLOBAL__.ops_cached.$gwx55_40
__WXML_GLOBAL__.ops_cached.$gwx55_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'km__right-icon'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_40);return __WXML_GLOBAL__.ops_cached.$gwx55_40
}
function gz$gwx55_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_41)return __WXML_GLOBAL__.ops_cached.$gwx55_41
__WXML_GLOBAL__.ops_cached.$gwx55_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-coupons-expansion'])
Z([3,'putawayHandle'])
Z([3,'expansion-close'])
Z([3,'#969799'])
Z([3,'cross'])
Z([[2,'&&'],[[6],[[7],[3,'couponData']],[3,'name']],[[2,'==='],[[7],[3,'couponStatus']],[1,'unaccalimed']]])
Z([1,false])
Z([[7],[3,'couponData']])
Z([[7],[3,'themeClass']])
Z([3,'btnPrefix'])
Z([3,'receivedHandle'])
Z([3,'get_coupon'])
Z([3,'var(--ump-icon)'])
Z([3,'main-text'])
Z([3,'expansion-btn'])
Z([[2,'&&'],[[6],[[7],[3,'couponData']],[3,'name']],[[2,'==='],[[7],[3,'couponStatus']],[1,'received']]])
Z([3,'var(--ump-coupon-bg)'])
Z([3,'var(--ump-border)'])
Z([3,'expansion-coupon'])
Z([3,'expansion-coupon__box'])
Z([3,'coupon-denomination'])
Z(z[12])
Z([3,'denomination-value'])
Z(z[12])
Z([3,'denomination-unit'])
Z([3,'expansion-coupon-content'])
Z([[6],[[7],[3,'couponData']],[3,'validTime']])
Z([1,true])
Z([3,'onChange'])
Z([3,'onFinished'])
Z([[2,'-'],[[6],[[7],[3,'couponData']],[3,'validEndTime']],[[7],[3,'curTime']]])
Z(z[27])
Z([[2,'>'],[[6],[[7],[3,'timeData']],[3,'days']],[1,0]])
Z(z[32])
Z([3,'var(--ump-main-bg)'])
Z([3,'useHandle'])
Z([3,'var(--ump-main-text)'])
Z([3,'coupon-content-btn'])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx55_41);return __WXML_GLOBAL__.ops_cached.$gwx55_41
}
function gz$gwx55_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_42)return __WXML_GLOBAL__.ops_cached.$gwx55_42
__WXML_GLOBAL__.ops_cached.$gwx55_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'var(--ump-coupon-bg)'])
Z([3,'search-coupons-putaway'])
Z([3,'0.06'])
Z([3,'putaway-left'])
Z([3,'var(--ump-icon)'])
Z([3,'info'])
Z([[2,'==='],[[7],[3,'couponStatus']],[1,'unaccalimed']])
Z([1,true])
Z([3,'onChange'])
Z([3,'onFinished'])
Z([[2,'-'],[[6],[[7],[3,'couponData']],[3,'validEndTime']],[[7],[3,'curTime']]])
Z(z[7])
Z([[2,'>'],[[6],[[7],[3,'timeData']],[3,'days']],[1,0]])
Z(z[12])
Z([3,'putaway-right'])
Z(z[6])
Z([3,'receivedHandle'])
Z([3,'get_coupon'])
Z([3,'var(--ump-main-bg)'])
Z([3,'var(--ump-main-text)'])
Z([3,'putaway-btn'])
Z(z[7])
Z(z[18])
Z([3,'useHandle'])
Z(z[19])
Z(z[20])
Z([3,'closeHandle'])
Z([3,'putaway-close'])
Z([3,'#969799'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_42);return __WXML_GLOBAL__.ops_cached.$gwx55_42
}
function gz$gwx55_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_43)return __WXML_GLOBAL__.ops_cached.$gwx55_43
__WXML_GLOBAL__.ops_cached.$gwx55_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'search-coupons '],[[2,'?:'],[[7],[3,'iPhoneX']],[1,'iPhone-X'],[1,'']]])
Z([[7],[3,'show']])
Z([a,[3,'not-open '],[[2,'?:'],[[7],[3,'isPutaway']],[1,'putaway'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isClose']],[1,'close'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isExpansion']],[1,'expansion'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isPutaway']]],[[2,'!'],[[7],[3,'isClose']]]],[[7],[3,'isGetCoupon']]])
Z([3,'putawayHandle'])
Z([3,'receivedHandle'])
Z([3,'useHandle'])
Z([[7],[3,'countDownNum']])
Z([[7],[3,'couponData']])
Z([[7],[3,'couponStatus']])
Z([[7],[3,'logParams']])
Z([[7],[3,'searchText']])
Z([[7],[3,'themeClass']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isPutaway']],[[2,'!'],[[7],[3,'isClose']]]],[[7],[3,'isGetCoupon']]])
Z([3,'closeHandle'])
Z(z[5])
Z(z[6])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'van-toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_43);return __WXML_GLOBAL__.ops_cached.$gwx55_43
}
function gz$gwx55_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_44)return __WXML_GLOBAL__.ops_cached.$gwx55_44
__WXML_GLOBAL__.ops_cached.$gwx55_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'isShowProducts']],[[7],[3,'isEmpty']]])
})(__WXML_GLOBAL__.ops_cached.$gwx55_44);return __WXML_GLOBAL__.ops_cached.$gwx55_44
}
function gz$gwx55_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_45)return __WXML_GLOBAL__.ops_cached.$gwx55_45
__WXML_GLOBAL__.ops_cached.$gwx55_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleRootTap'])
Z([[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'goodsOpt']],[3,'layoutOpt']],[3,'type']],[1,'list']],[1,'; background: #fff'],[1,'; background: #F5F5F5']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'showRecommend']],[[7],[3,'isShowProducts']]],[[7],[3,'isSupportGoodsRecommend']]],[[7],[3,'recommendHasData']]])
Z([3,'onAfterload'])
Z([3,'search~rec'])
Z([1,20])
Z([[7],[3,'layoutConfig']])
Z([3,'van-toast'])
Z([3,'van-notify'])
Z([[2,'>'],[[6],[[6],[[7],[3,'goodsOpt']],[3,'items']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'goodsOpt']],[3,'items']])
Z([[7],[3,'keyword']])
Z([[7],[3,'slg']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b27-1']])
Z([3,'b27-9'])
Z([[7],[3,'noAutoAuth']])
Z([[7],[3,'protocolIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_45);return __WXML_GLOBAL__.ops_cached.$gwx55_45
}
function gz$gwx55_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_46)return __WXML_GLOBAL__.ops_cached.$gwx55_46
__WXML_GLOBAL__.ops_cached.$gwx55_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleRootTap'])
Z([[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'goodsOpt']],[3,'layoutOpt']],[3,'type']],[1,'list']],[1,'; background: #fff'],[1,'; background: linear-gradient(180deg, #FFF 20vh, #F5F5F5 50vh)']])
Z([3,'handleSearchClick'])
Z([3,'0'])
Z([3,'1'])
Z([3,'searchChange'])
Z([3,'searchFocus'])
Z([3,'searchDone'])
Z([[7],[3,'focused']])
Z([3,'height: 80rpx; border-radius: 4rpx; border-radius: var(--theme-radius-card, 999px) !important'])
Z([[7],[3,'inputValue']])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'hotSearchKeys']],[[2,'>'],[[6],[[7],[3,'hotSearchKeys']],[3,'length']],[1,0]]],[[6],[[7],[3,'hotSearchKeys']],[1,0]],[1,'搜索商品']])
Z([1,true])
Z([a,[3,'height: 100rpx; padding: 0 30rpx; background: '],[[2,'||'],[[7],[3,'searchbg']],[1,'#F2F2F2']],[3,';']])
Z([3,'round'])
Z([[2,'!'],[[7],[3,'isShowProducts']]])
Z(z[10])
Z(z[15])
Z([3,'onCloseTap'])
Z([3,'search__float'])
Z([[2,'&&'],[[7],[3,'hotSearchKeys']],[[2,'>'],[[6],[[7],[3,'hotSearchKeys']],[3,'length']],[1,0]]])
Z([3,'onSearchKeyTap'])
Z([[7],[3,'hotSearchKeys']])
Z([3,'热门搜索'])
Z([[2,'&&'],[[7],[3,'searchHistory']],[[2,'>'],[[6],[[7],[3,'searchHistory']],[3,'length']],[1,0]]])
Z(z[21])
Z([[7],[3,'searchHistory']])
Z([3,'搜索历史'])
Z([3,'searchHandleClearHistory'])
Z([3,'search-goods__remove-icon'])
Z([3,'km__right-icon'])
Z([3,'#C8C9CC'])
Z([3,'display:block'])
Z([3,'delete'])
Z([3,'14px'])
Z([[7],[3,'isShowProducts']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b27-1']])
Z(z[12])
Z([3,'b27-4'])
Z(z[36])
Z([3,'SERACH_RANTA_CONFIG'])
Z([3,'b27-5'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_46);return __WXML_GLOBAL__.ops_cached.$gwx55_46
}
function gz$gwx55_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_47)return __WXML_GLOBAL__.ops_cached.$gwx55_47
__WXML_GLOBAL__.ops_cached.$gwx55_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([3,'r-c'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b27-1']]]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b27-1'])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b27-6']]]])
Z(z[5])
Z([1,false])
Z(z[6])
Z([3,'b27-6'])
Z(z[19])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b27-8']]]])
Z(z[5])
Z(z[6])
Z([3,'b27-8'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b27-0']]])
Z(z[5])
Z(z[6])
Z([3,'b27-0'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b27-10']]]])
Z(z[5])
Z(z[6])
Z([3,'b27-10'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b27-11']]])
Z(z[5])
Z(z[6])
Z([3,'b27-11'])
Z([1,9])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b27-12']]]])
Z(z[5])
Z(z[6])
Z([3,'b27-12'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b27-13']]]])
Z(z[5])
Z(z[6])
Z([3,'b27-13'])
Z(z[5])
Z([3,'van-toast'])
Z([1,true])
Z(z[5])
Z([3,'van-dialog'])
Z(z[50])
Z(z[5])
Z(z[49])
Z(z[5])
Z(z[52])
})(__WXML_GLOBAL__.ops_cached.$gwx55_47);return __WXML_GLOBAL__.ops_cached.$gwx55_47
}
function gz$gwx55_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_48)return __WXML_GLOBAL__.ops_cached.$gwx55_48
__WXML_GLOBAL__.ops_cached.$gwx55_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b8-5']],[[2,'==='],[[7],[3,'rmId']],[1,'b27-5']]],[[2,'==='],[[7],[3,'rmId']],[1,'b9-6']]])
Z([[7],[3,'goodsOpt']])
Z([3,'showcaseHandleGoodsBuy'])
Z([3,'handleItemClick'])
Z([3,'handleItemImageLoaded'])
Z([[7],[3,'kdt_id']])
Z([[7],[3,'uuid']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_48);return __WXML_GLOBAL__.ops_cached.$gwx55_48
}
function gz$gwx55_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_49)return __WXML_GLOBAL__.ops_cached.$gwx55_49
__WXML_GLOBAL__.ops_cached.$gwx55_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChangeLayoutType'])
Z([3,'handleFilterChange'])
Z([3,'filters'])
Z([[7],[3,'layoutType']])
Z([[7],[3,'filters']])
Z([[7],[3,'isShowLayoutChange']])
Z([3,'theme-border-color'])
Z([[7],[3,'themeClass']])
Z([3,'theme-color'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_49);return __WXML_GLOBAL__.ops_cached.$gwx55_49
}
function gz$gwx55_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_50)return __WXML_GLOBAL__.ops_cached.$gwx55_50
__WXML_GLOBAL__.ops_cached.$gwx55_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleRootTap'])
Z([3,'box'])
Z([[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'goodsOpt']],[3,'layoutOpt']],[3,'type']],[1,'one']],[1,'; background: #fff'],[1,'; background: linear-gradient(180deg, #FFF 20vh, #F5F5F5 50vh)']])
Z([[7],[3,'hasLoaded']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b9-1']])
Z([3,'b9-2'])
Z([1,3])
Z(z[3])
Z([[7],[3,'navBarHeight']])
Z([a,[3,'height: '],[[7],[3,'stickyHeight']],[3,'px']])
Z([[7],[3,'showSearchBar']])
Z(z[4])
Z([3,'b9-4'])
Z([[2,'>'],[[6],[[7],[3,'groupData']],[3,'length']],[1,1]])
Z([3,'tab-container'])
Z([[7],[3,'activeName']])
Z([3,'handleTabChange'])
Z([3,'var(--general, #2f2f34)'])
Z([3,'tabs'])
Z([1,false])
Z([3,'28px'])
Z([3,'custom-nav-class'])
Z([1,1])
Z([3,'#323233'])
Z([3,'#969799'])
Z([[7],[3,'groupData']])
Z([3,'alias'])
Z([[6],[[7],[3,'item']],[3,'alias']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'subtitle']],[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'nav-right'])
Z([3,'showAllGroup'])
Z([3,'icon-show-more'])
Z([[2,'?:'],[[7],[3,'isAllGroupShow']],[1,'arrow-up'],[1,'arrow-down']])
Z(z[19])
Z([3,'dropdown-all-tag'])
Z([1,11])
Z([3,'onCloseDropdown'])
Z([3,'js-dropdown-item'])
Z(z[25])
Z(z[26])
Z([3,'handleClickTag'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'alias']],[[7],[3,'activeName']]],[1,'custom-van-tag tag-active'],[1,'custom-van-tag']])
Z(z[27])
Z([1,true])
Z(z[4])
Z([3,'b9-5'])
Z(z[4])
Z([3,'b9-3'])
Z(z[4])
Z([3,'TAG_CONFIG'])
Z([3,'b9-6'])
Z([[7],[3,'isEmpty']])
Z(z[4])
Z([3,'b9-7'])
Z([3,'van-toast'])
Z([3,'van-notify'])
Z([[7],[3,'noAutoAuth']])
Z([[7],[3,'protocolIndex']])
Z(z[4])
Z([3,'b9-13'])
Z([1,5])
})(__WXML_GLOBAL__.ops_cached.$gwx55_50);return __WXML_GLOBAL__.ops_cached.$gwx55_50
}
function gz$gwx55_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_51)return __WXML_GLOBAL__.ops_cached.$gwx55_51
__WXML_GLOBAL__.ops_cached.$gwx55_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'handleSearch'])
Z([[7],[3,'searchConfig']])
Z(z[0])
Z([3,'border-radius: var(--theme-radius-card, 4rpx) !important'])
Z([3,'搜索商品'])
})(__WXML_GLOBAL__.ops_cached.$gwx55_51);return __WXML_GLOBAL__.ops_cached.$gwx55_51
}
function gz$gwx55_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_52)return __WXML_GLOBAL__.ops_cached.$gwx55_52
__WXML_GLOBAL__.ops_cached.$gwx55_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'iconUrl']])
Z([[7],[3,'listQuery']])
Z([[7],[3,'showShareFloating']])
Z([[7],[3,'totalAlias']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_52);return __WXML_GLOBAL__.ops_cached.$gwx55_52
}
function gz$gwx55_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_53)return __WXML_GLOBAL__.ops_cached.$gwx55_53
__WXML_GLOBAL__.ops_cached.$gwx55_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canShowNavBar']])
Z([[7],[3,'navBarTitle']])
Z([[7],[3,'listQuery']])
Z([[7],[3,'shareFrom']])
Z([[7],[3,'showTab']])
Z([[7],[3,'totalAlias']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_53);return __WXML_GLOBAL__.ops_cached.$gwx55_53
}
function gz$gwx55_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_54)return __WXML_GLOBAL__.ops_cached.$gwx55_54
__WXML_GLOBAL__.ops_cached.$gwx55_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'shopBlockInfo']],[3,'buyerAddress']])
Z([[6],[[7],[3,'shopBlockInfo']],[3,'isRetailShelf']])
Z([[6],[[7],[3,'shopBlockInfo']],[3,'navigationbarConfigData']])
Z([[6],[[7],[3,'shopBlockInfo']],[3,'showServiceDue']])
Z([[6],[[7],[3,'shopBlockInfo']],[3,'showShopStatus']])
Z([[6],[[7],[3,'shopBlockInfo']],[3,'showStoreSwitch']])
Z([[6],[[7],[3,'shopBlockInfo']],[3,'switchPageOptions']])
})(__WXML_GLOBAL__.ops_cached.$gwx55_54);return __WXML_GLOBAL__.ops_cached.$gwx55_54
}
function gz$gwx55_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx55_55)return __WXML_GLOBAL__.ops_cached.$gwx55_55
__WXML_GLOBAL__.ops_cached.$gwx55_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'_tprc']]])
Z([[7],[3,'_pageStyle']])
Z([3,'r-c'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-1']]]])
Z([3,'_tic'])
Z([3,'true'])
Z([3,'b9-1'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-10']]]])
Z(z[5])
Z(z[6])
Z([3,'b9-10'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-8']]]])
Z(z[5])
Z(z[6])
Z([3,'b9-8'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-9']]]])
Z(z[5])
Z([1,false])
Z(z[6])
Z([3,'b9-9'])
Z(z[18])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-12']]]])
Z(z[5])
Z(z[6])
Z([3,'b9-12'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-0']]])
Z(z[5])
Z(z[6])
Z([3,'b9-0'])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-15']]]])
Z(z[5])
Z(z[6])
Z([3,'b9-15'])
Z([[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-16']]])
Z(z[5])
Z(z[6])
Z([3,'b9-16'])
Z([1,8])
Z([[2,'&&'],[[7],[3,'_normal']],[[2,'&&'],[[7],[3,'RM']],[[6],[[7],[3,'RM']],[1,'b9-17']]]])
Z(z[5])
Z(z[6])
Z([3,'b9-17'])
Z(z[5])
Z([3,'van-toast'])
Z([1,true])
Z(z[5])
Z([3,'van-dialog'])
Z(z[45])
Z(z[5])
Z(z[44])
Z(z[5])
Z(z[47])
})(__WXML_GLOBAL__.ops_cached.$gwx55_55);return __WXML_GLOBAL__.ops_cached.$gwx55_55
}
__WXML_GLOBAL__.ops_set.$gwx55=z;
__WXML_GLOBAL__.ops_init.$gwx55=true;
var nv_require=function(){var nnm={"m_./packages/goods-list/components/ump/coupon/description/index.wxml:util":np_6,"p_./packages/goods-list/@vant/weapp/dist/cell/index.wxs":np_0,"p_./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxs":np_1,"p_./packages/goods-list/@vant/weapp/dist/field/index.wxs":np_2,"p_./packages/goods-list/@vant/weapp/dist/sticky/index.wxs":np_3,"p_./packages/goods-list/@vant/weapp/dist/tabs/index.wxs":np_4,"p_./packages/goods-list/@vant/weapp/dist/tag/index.wxs":np_5,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/cell/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/cell/index.wxs'] = nv_require("p_./packages/goods-list/@vant/weapp/dist/cell/index.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_titleStyle(nv_data){return(nv_style([({'nv_max-width':nv_addUnit(nv_data.nv_titleWidth),'nv_min-width':nv_addUnit(nv_data.nv_titleWidth),}),nv_data.nv_titleStyle]))};nv_module.nv_exports = ({nv_titleStyle:nv_titleStyle,});return nv_module.nv_exports;}

f_['./packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml']['utils']();

f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxs'] = nv_require("p_./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxs");
function np_1(){var nv_module={nv_exports:{}};function nv_displayTitle(nv_item){if (nv_item.nv_title){return(nv_item.nv_title)};var nv_match = nv_item.nv_options.nv_filter((function (nv_option){return(nv_option.nv_value === nv_item.nv_value)}));var nv_displayTitle = nv_match.nv_length ? nv_match[(0)].nv_text:'';return(nv_displayTitle)};nv_module.nv_exports = ({nv_displayTitle:nv_displayTitle,});return nv_module.nv_exports;}

f_['./packages/goods-list/@vant/weapp/dist/field/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/field/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/field/index.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/field/index.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/field/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/field/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/field/index.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/field/index.wxs'] = nv_require("p_./packages/goods-list/@vant/weapp/dist/field/index.wxs");
function np_2(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_inputStyle(nv_autosize){if (nv_autosize && nv_autosize.nv_constructor === 'Object'){return(nv_style(({'nv_min-height':nv_addUnit(nv_autosize.nv_minHeight),'nv_max-height':nv_addUnit(nv_autosize.nv_maxHeight),})))};return('')};nv_module.nv_exports = ({nv_inputStyle:nv_inputStyle,});return nv_module.nv_exports;}

f_['./packages/goods-list/@vant/weapp/dist/info/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/info/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/info/index.wxml']['utils']();

f_['./packages/goods-list/@vant/weapp/dist/search/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/search/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/search/index.wxml']['utils']();

f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/sticky/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/sticky/index.wxs'] = nv_require("p_./packages/goods-list/@vant/weapp/dist/sticky/index.wxs");
function np_3(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();var nv_addUnit = nv_require("p_./@vant/weapp/dist/wxs/add-unit.wxs")();function nv_wrapStyle(nv_data){return(nv_style(({nv_transform:nv_data.nv_transform ? 'translate3d(0, ' + nv_data.nv_transform + 'px, 0)':'',nv_top:nv_data.nv_fixed ? nv_addUnit(nv_data.nv_offsetTop):'','nv_z-index':nv_data.nv_zIndex,})))};function nv_containerStyle(nv_data){return(nv_style(({nv_height:nv_data.nv_fixed ? nv_addUnit(nv_data.nv_height):'','nv_z-index':nv_data.nv_zIndex,})))};nv_module.nv_exports = ({nv_wrapStyle:nv_wrapStyle,nv_containerStyle:nv_containerStyle,});return nv_module.nv_exports;}

f_['./packages/goods-list/@vant/weapp/dist/tab/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/tab/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/tab/index.wxml']['utils']();

f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/tabs/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/tabs/index.wxs'] = nv_require("p_./packages/goods-list/@vant/weapp/dist/tabs/index.wxs");
function np_4(){var nv_module={nv_exports:{}};var nv_utils = nv_require("p_./@vant/weapp/dist/wxs/utils.wxs")();var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_tabClass(nv_active,nv_ellipsis){var nv_classes = ['tab-class'];if (nv_active){nv_classes.nv_push('tab-active-class')};if (nv_ellipsis){nv_classes.nv_push('van-ellipsis')};return(nv_classes.nv_join(' '))};function nv_tabStyle(nv_data){var nv_titleColor = nv_data.nv_active ? nv_data.nv_titleActiveColor:nv_data.nv_titleInactiveColor;var nv_ellipsis = nv_data.nv_scrollable && nv_data.nv_ellipsis;if (nv_data.nv_type === 'card'){return(nv_style(({'nv_border-color':nv_data.nv_color,'nv_background-color':!nv_data.nv_disabled && nv_data.nv_active ? nv_data.nv_color:null,nv_color:nv_titleColor || (!nv_data.nv_disabled && !nv_data.nv_active ? nv_data.nv_color:null),'nv_flex-basis':nv_ellipsis ? 88 / nv_data.nv_swipeThreshold + '%':null,})))};return(nv_style(({nv_color:nv_titleColor,'nv_flex-basis':nv_ellipsis ? 88 / nv_data.nv_swipeThreshold + '%':null,})))};function nv_navStyle(nv_color,nv_type){return(nv_style(({'nv_border-color':nv_type === 'card' && nv_color ? nv_color:null,})))};function nv_trackStyle(nv_data){if (!nv_data.nv_animated){return('')};return(nv_style(({nv_left:-100 * nv_data.nv_currentIndex + '%','nv_transition-duration':nv_data.nv_duration + 's','nv_-webkit-transition-duration':nv_data.nv_duration + 's',})))};function nv_lineStyle(nv_data){return(nv_style(({nv_width:nv_utils.nv_addUnit(nv_data.nv_lineWidth),nv_opacity:nv_data.nv_inited ? 1:0,nv_transform:'translateX(' + nv_data.nv_lineOffsetLeft + 'px)','nv_-webkit-transform':'translateX(' + nv_data.nv_lineOffsetLeft + 'px)','nv_background-color':nv_data.nv_color,nv_height:nv_data.nv_lineHeight !== -1 ? nv_utils.nv_addUnit(nv_data.nv_lineHeight):null,'nv_border-radius':nv_data.nv_lineHeight !== -1 ? nv_utils.nv_addUnit(nv_data.nv_lineHeight):null,'nv_transition-duration':!nv_data.nv_skipTransition ? nv_data.nv_duration + 's':null,'nv_-webkit-transition-duration':!nv_data.nv_skipTransition ? nv_data.nv_duration + 's':null,})))};nv_module.nv_exports = ({nv_tabClass:nv_tabClass,nv_tabStyle:nv_tabStyle,nv_trackStyle:nv_trackStyle,nv_lineStyle:nv_lineStyle,nv_navStyle:nv_navStyle,});return nv_module.nv_exports;}

f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxml']={};
f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxml']['utils'] =f_['./@vant/weapp/dist/wxs/utils.wxs'] || nv_require("p_./@vant/weapp/dist/wxs/utils.wxs");
f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxml']['utils']();
f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxml']['computed'] =f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxs'] || nv_require("p_./packages/goods-list/@vant/weapp/dist/tag/index.wxs");
f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxml']['computed']();

f_['./packages/goods-list/@vant/weapp/dist/tag/index.wxs'] = nv_require("p_./packages/goods-list/@vant/weapp/dist/tag/index.wxs");
function np_5(){var nv_module={nv_exports:{}};var nv_style = nv_require("p_./@vant/weapp/dist/wxs/style.wxs")();function nv_rootStyle(nv_data){return(nv_style(({'nv_background-color':nv_data.nv_plain ? '':nv_data.nv_color,nv_color:nv_data.nv_textColor || nv_data.nv_plain ? nv_data.nv_textColor || nv_data.nv_color:'',})))};nv_module.nv_exports = ({nv_rootStyle:nv_rootStyle,});return nv_module.nv_exports;}

f_['./packages/goods-list/components/ump/coupon/description/index.wxml']={};
f_['./packages/goods-list/components/ump/coupon/description/index.wxml']['util'] =nv_require("m_./packages/goods-list/components/ump/coupon/description/index.wxml:util");
function np_6(){var nv_module={nv_exports:{}};nv_module.nv_exports.nv_padZero = (function (nv_num,nv_targetLength){nv_targetLength=undefined===nv_targetLength?2:nv_targetLength;var nv_str = nv_num + '';while(nv_str.nv_length < nv_targetLength){nv_str = '0' + nv_str};return(nv_str)});return nv_module.nv_exports;}

var x=['./packages/goods-list/@vant/weapp/dist/cell/index.wxml','./packages/goods-list/@vant/weapp/dist/count-down/index.wxml','./packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml','./packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml','./packages/goods-list/@vant/weapp/dist/field/index.wxml','./textarea.wxml','./input.wxml','./packages/goods-list/@vant/weapp/dist/field/input.wxml','./packages/goods-list/@vant/weapp/dist/field/textarea.wxml','./packages/goods-list/@vant/weapp/dist/info/index.wxml','./packages/goods-list/@vant/weapp/dist/search/index.wxml','./packages/goods-list/@vant/weapp/dist/sticky/index.wxml','./packages/goods-list/@vant/weapp/dist/tab/index.wxml','./packages/goods-list/@vant/weapp/dist/tabs/index.wxml','./packages/goods-list/@vant/weapp/dist/tag/index.wxml','./packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.wxml','./packages/goods-list/all/index.wxml','./packages/goods-list/common/components/theme-view/index.wxml','./packages/goods-list/components/external-sku/index.wxml','./packages/goods-list/components/filter-bar/index.wxml','./packages/goods-list/components/recommend/components/ump-tags/index.wxml','./packages/goods-list/components/recommend/index.wxml','./packages/goods-list/components/share-floating/index.wxml','./packages/goods-list/components/share-tab/index.wxml','./packages/goods-list/components/ump/coupon/actions/button/index.wxml','./packages/goods-list/components/ump/coupon/actions/checkbox/index.wxml','./packages/goods-list/components/ump/coupon/actions/stamp/index.wxml','./packages/goods-list/components/ump/coupon/actions/status/index.wxml','./packages/goods-list/components/ump/coupon/content/content-body/index.wxml','./packages/goods-list/components/ump/coupon/content/content-box/index.wxml','./packages/goods-list/components/ump/coupon/coupon-box/index.wxml','./packages/goods-list/components/ump/coupon/description/index.wxml','./packages/goods-list/components/ump/coupon/discount-info/discount-body/index.wxml','./packages/goods-list/components/ump/coupon/discount-info/discount-box/index.wxml','./packages/goods-list/components/ump/coupon/index.wxml','./packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.wxml','./packages/goods-list/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.wxml','./packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.wxml','./packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.wxml','./packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.wxml','./packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.wxml','./packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.wxml','./packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.wxml','./packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.wxml','./packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.wxml','./packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.wxml','./packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.wxml','./packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.wxml','./packages/goods-list/search-result/index.wxml','./packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml','./packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml','./packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.wxml','./packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.wxml','./packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.wxml','./packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.wxml','./packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.wxml','./packages/goods-list/tag/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx55_1()
var oB=_mz(z,'view',['bind:tap',0,'class',1,'hoverClass',1,'hoverStayTime',2,'style',3],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'a',['class',6,'customClass',1,'name',2],[],e,s,gg)
_(xC,fE)
}
else{xC.wxVkey=2
var cF=_n('slot')
_rz(z,cF,'name',10,e,s,gg)
_(xC,cF)
}
var hG=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,13,e,s,gg)){oH.wxVkey=1
}
else{oH.wxVkey=2
var oJ=_n('slot')
_rz(z,oJ,'name',15,e,s,gg)
_(oH,oJ)
}
var cI=_v()
_(hG,cI)
if(_oz(z,16,e,s,gg)){cI.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',17,e,s,gg)
var aL=_v()
_(lK,aL)
if(_oz(z,18,e,s,gg)){aL.wxVkey=1
var tM=_n('slot')
_rz(z,tM,'name',19,e,s,gg)
_(aL,tM)
}
else if(_oz(z,20,e,s,gg)){aL.wxVkey=2
}
aL.wxXCkey=1
_(cI,lK)
}
oH.wxXCkey=1
cI.wxXCkey=1
_(oB,hG)
var eN=_n('view')
_rz(z,eN,'class',21,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,22,e,s,gg)){bO.wxVkey=1
}
else{bO.wxVkey=2
var oP=_n('slot')
_(bO,oP)
}
bO.wxXCkey=1
_(oB,eN)
var oD=_v()
_(oB,oD)
if(_oz(z,24,e,s,gg)){oD.wxVkey=1
var xQ=_mz(z,'a',['class',25,'customClass',1,'name',2],[],e,s,gg)
_(oD,xQ)
}
else{oD.wxVkey=2
var oR=_n('slot')
_rz(z,oR,'name',29,e,s,gg)
_(oD,oR)
}
var fS=_n('slot')
_rz(z,fS,'name',30,e,s,gg)
_(oB,fS)
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx55_2()
var hU=_n('view')
_rz(z,hU,'class',0,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,1,e,s,gg)){oV.wxVkey=1
var cW=_n('slot')
_(oV,cW)
}
else{oV.wxVkey=2
}
oV.wxXCkey=1
_(r,hU)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx55_3()
var lY=_v()
_(r,lY)
if(_oz(z,0,e,s,gg)){lY.wxVkey=1
var aZ=_mz(z,'a',['bind:after-enter',1,'bind:after-leave',1,'bind:close',2,'bind:enter',3,'bind:leave',4,'closeOnClickOverlay',5,'customStyle',6,'duration',7,'overlay',8,'overlayStyle',9,'position',10,'rootPortal',11,'safeAreaTabBar',12,'show',13],[],e,s,gg)
var t1=_v()
_(aZ,t1)
var e2=function(o4,b3,x5,gg){
var f7=_mz(z,'b',['bind:tap',17,'class',1,'clickable',2,'data-option',3,'icon',4],[],o4,b3,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,22,o4,b3,gg)){c8.wxVkey=1
var h9=_mz(z,'c',['class',23,'color',1,'name',2],[],o4,b3,gg)
_(c8,h9)
}
c8.wxXCkey=1
c8.wxXCkey=3
_(x5,f7)
return x5
}
t1.wxXCkey=4
_2z(z,15,e2,e,s,gg,t1,'item','index','value')
var o0=_n('slot')
_(aZ,o0)
_(lY,aZ)
}
lY.wxXCkey=1
lY.wxXCkey=3
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx55_4()
var oBB=_n('slot')
_(r,oBB)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx55_5()
var aDB=_mz(z,'van-cell',['arrowDirection',0,'border',1,'center',1,'clickable',2,'customClass',3,'customStyle',4,'icon',5,'isLink',6,'required',7,'size',8,'titleStyle',9,'titleWidth',10],[],e,s,gg)
var oHB=_mz(z,'slot',['name',12,'slot',1],[],e,s,gg)
_(aDB,oHB)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,14,e,s,gg)){tEB.wxVkey=1
}
else{tEB.wxVkey=2
var xIB=_mz(z,'slot',['name',16,'slot',1],[],e,s,gg)
_(tEB,xIB)
}
var oJB=_n('view')
_rz(z,oJB,'class',18,e,s,gg)
var hMB=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var oNB=_n('slot')
_rz(z,oNB,'name',21,e,s,gg)
_(hMB,oNB)
_(oJB,hMB)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,22,e,s,gg)){fKB.wxVkey=1
var cOB=e_[x[4]].j
_ic(x[5],e_,x[4],e,s,fKB,gg);
cOB.pop()
}
else{fKB.wxVkey=2
var oPB=e_[x[4]].j
_ic(x[6],e_,x[4],e,s,fKB,gg);
oPB.pop()
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,24,e,s,gg)){cLB.wxVkey=1
var lQB=_mz(z,'van-icon',['catch:touchstart',25,'class',1,'name',2],[],e,s,gg)
_(cLB,lQB)
}
var aRB=_mz(z,'view',['bind:tap',28,'class',1],[],e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,30,e,s,gg)){tSB.wxVkey=1
var eTB=_mz(z,'van-icon',['class',31,'customClass',1,'name',2],[],e,s,gg)
_(tSB,eTB)
}
var bUB=_n('slot')
_rz(z,bUB,'name',34,e,s,gg)
_(aRB,bUB)
var oVB=_n('slot')
_rz(z,oVB,'name',35,e,s,gg)
_(aRB,oVB)
tSB.wxXCkey=1
tSB.wxXCkey=3
_(oJB,aRB)
var xWB=_n('slot')
_rz(z,xWB,'name',36,e,s,gg)
_(oJB,xWB)
fKB.wxXCkey=1
cLB.wxXCkey=1
cLB.wxXCkey=3
_(aDB,oJB)
var eFB=_v()
_(aDB,eFB)
if(_oz(z,37,e,s,gg)){eFB.wxVkey=1
}
var bGB=_v()
_(aDB,bGB)
if(_oz(z,38,e,s,gg)){bGB.wxVkey=1
}
tEB.wxXCkey=1
eFB.wxXCkey=1
bGB.wxXCkey=1
_(r,aDB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx55_6()
return r
}
e_[x[7]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx55_7()
return r
}
e_[x[8]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx55_8()
var h1B=_v()
_(r,h1B)
if(_oz(z,0,e,s,gg)){h1B.wxVkey=1
}
h1B.wxXCkey=1
return r
}
e_[x[9]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx55_9()
var c3B=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',2,e,s,gg)
var a6B=_v()
_(l5B,a6B)
if(_oz(z,3,e,s,gg)){a6B.wxVkey=1
}
else{a6B.wxVkey=2
var t7B=_n('slot')
_rz(z,t7B,'name',5,e,s,gg)
_(a6B,t7B)
}
var e8B=_mz(z,'a',['bind:blur',6,'bind:change',1,'bind:clear',2,'bind:click-input',3,'bind:confirm',4,'bind:focus',5,'border',6,'class',7,'clearIcon',8,'clearTrigger',9,'clearable',10,'confirmType',11,'cursorSpacing',12,'customStyle',13,'disabled',14,'error',15,'focus',16,'inputAlign',17,'inputClass',18,'leftIcon',19,'maxlength',20,'placeholder',21,'placeholderStyle',22,'readonly',23,'rightIcon',24,'type',25,'value',26],[],e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,33,e,s,gg)){b9B.wxVkey=1
var xAC=_mz(z,'slot',['name',34,'slot',1],[],e,s,gg)
_(b9B,xAC)
}
var o0B=_v()
_(e8B,o0B)
if(_oz(z,36,e,s,gg)){o0B.wxVkey=1
var oBC=_mz(z,'slot',['name',37,'slot',1],[],e,s,gg)
_(o0B,oBC)
}
b9B.wxXCkey=1
o0B.wxXCkey=1
_(l5B,e8B)
a6B.wxXCkey=1
_(c3B,l5B)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,39,e,s,gg)){o4B.wxVkey=1
var fCC=_mz(z,'view',['class',40,'hoverClass',1,'hoverStayTime',2],[],e,s,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,43,e,s,gg)){cDC.wxVkey=1
var hEC=_n('slot')
_rz(z,hEC,'name',44,e,s,gg)
_(cDC,hEC)
}
else{cDC.wxVkey=2
}
cDC.wxXCkey=1
_(o4B,fCC)
}
o4B.wxXCkey=1
_(r,c3B)
return r
}
e_[x[10]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx55_10()
var cGC=_n('slot')
_(r,cGC)
return r
}
e_[x[11]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx55_11()
var lIC=_v()
_(r,lIC)
if(_oz(z,0,e,s,gg)){lIC.wxVkey=1
var aJC=_n('slot')
_(lIC,aJC)
}
lIC.wxXCkey=1
return r
}
e_[x[12]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx55_12()
var eLC=_n('view')
_rz(z,eLC,'class',0,e,s,gg)
var bMC=_mz(z,'b',['bind:scroll',1,'container',1,'disabled',2,'offsetTop',3,'zIndex',4],[],e,s,gg)
var oNC=_n('view')
_rz(z,oNC,'class',6,e,s,gg)
var xOC=_n('slot')
_rz(z,xOC,'name',7,e,s,gg)
_(oNC,xOC)
var oPC=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,10,e,s,gg)){fQC.wxVkey=1
}
var cRC=_v()
_(oPC,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_mz(z,'view',['bind:tap',13,'class',1,'data-index',2,'style',3],[],cUC,oTC,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,17,cUC,oTC,gg)){tYC.wxVkey=1
var eZC=_mz(z,'a',['customClass',18,'dot',1,'info',2],[],cUC,oTC,gg)
_(tYC,eZC)
}
tYC.wxXCkey=1
tYC.wxXCkey=3
_(oVC,aXC)
return oVC
}
cRC.wxXCkey=4
_2z(z,11,hSC,e,s,gg,cRC,'item','index','index')
fQC.wxXCkey=1
_(oNC,oPC)
var b1C=_n('slot')
_rz(z,b1C,'name',21,e,s,gg)
_(oNC,b1C)
_(bMC,oNC)
_(eLC,bMC)
var o2C=_mz(z,'view',['bind:touchcancel',22,'bind:touchend',1,'bind:touchmove',2,'bind:touchstart',3,'class',4],[],e,s,gg)
var x3C=_n('slot')
_(o2C,x3C)
_(eLC,o2C)
_(r,eLC)
return r
}
e_[x[13]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx55_13()
var f5C=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var h7C=_n('slot')
_(f5C,h7C)
var c6C=_v()
_(f5C,c6C)
if(_oz(z,2,e,s,gg)){c6C.wxVkey=1
var o8C=_mz(z,'a',['bind:click',3,'customClass',1,'name',2],[],e,s,gg)
_(c6C,o8C)
}
c6C.wxXCkey=1
c6C.wxXCkey=3
_(r,f5C)
return r
}
e_[x[14]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx55_14()
var o0C=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var tCD=_n('a')
var eDD=_v()
_(tCD,eDD)
if(_oz(z,3,e,s,gg)){eDD.wxVkey=1
var xGD=_mz(z,'i',['rmId',4,'shareFrom',1],[],e,s,gg)
_(eDD,xGD)
}
var bED=_v()
_(tCD,bED)
if(_oz(z,6,e,s,gg)){bED.wxVkey=1
var oHD=_n('g')
_rz(z,oHD,'rmId',7,e,s,gg)
_(bED,oHD)
}
var oFD=_v()
_(tCD,oFD)
if(_oz(z,8,e,s,gg)){oFD.wxVkey=1
var fID=_mz(z,'h',['isShowLayoutChange',9,'rmId',1],[],e,s,gg)
_(oFD,fID)
}
eDD.wxXCkey=1
eDD.wxXCkey=3
bED.wxXCkey=1
bED.wxXCkey=3
oFD.wxXCkey=1
oFD.wxXCkey=3
_(o0C,tCD)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,11,e,s,gg)){lAD.wxVkey=1
var cJD=_v()
_(lAD,cJD)
if(_oz(z,12,e,s,gg)){cJD.wxVkey=1
var hKD=_mz(z,'j',['pageType',13,'rmId',1],[],e,s,gg)
_(cJD,hKD)
}
cJD.wxXCkey=1
cJD.wxXCkey=3
}
else{lAD.wxVkey=2
}
var oLD=_n('l')
_rz(z,oLD,'id',16,e,s,gg)
_(o0C,oLD)
var cMD=_n('m')
_rz(z,cMD,'id',17,e,s,gg)
_(o0C,cMD)
var oND=_n('e')
_rz(z,oND,'source',18,e,s,gg)
_(o0C,oND)
var aBD=_v()
_(o0C,aBD)
if(_oz(z,19,e,s,gg)){aBD.wxVkey=1
var lOD=_n('k')
_rz(z,lOD,'rmId',20,e,s,gg)
_(aBD,lOD)
}
var aPD=_n('f')
_(o0C,aPD)
var tQD=_n('d')
_(o0C,tQD)
var eRD=_n('c')
_(o0C,eRD)
var bSD=_mz(z,'b',['noAutoAuth',21,'zIndex',1],[],e,s,gg)
_(o0C,bSD)
lAD.wxXCkey=1
lAD.wxXCkey=3
aBD.wxXCkey=1
aBD.wxXCkey=3
_(r,o0C)
return r
}
e_[x[15]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx55_15()
var xUD=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var oVD=_n('view')
_rz(z,oVD,'style',2,e,s,gg)
var fWD=_n('view')
_rz(z,fWD,'class',3,e,s,gg)
var cXD=_v()
_(fWD,cXD)
if(_oz(z,4,e,s,gg)){cXD.wxVkey=1
var b7D=_mz(z,'a',['bind:_init',5,'nr',1,'rmId',2],[],e,s,gg)
_(cXD,b7D)
}
var hYD=_v()
_(fWD,hYD)
if(_oz(z,8,e,s,gg)){hYD.wxVkey=1
var o8D=_mz(z,'d',['bind:_init',9,'nr',1,'rmId',2],[],e,s,gg)
_(hYD,o8D)
}
var oZD=_v()
_(fWD,oZD)
if(_oz(z,12,e,s,gg)){oZD.wxVkey=1
var x9D=_mz(z,'e',['bind:_init',13,'nr',1,'rmId',2],[],e,s,gg)
_(oZD,x9D)
}
var c1D=_v()
_(fWD,c1D)
if(_oz(z,16,e,s,gg)){c1D.wxVkey=1
var o0D=_mz(z,'f',['bind:_init',17,'needBindRelation',1,'nr',2,'rmId',3,'showGoodsDetail',4],[],e,s,gg)
_(c1D,o0D)
}
var o2D=_v()
_(fWD,o2D)
if(_oz(z,22,e,s,gg)){o2D.wxVkey=1
var fAE=_mz(z,'g',['bind:_init',23,'nr',1,'rmId',2],[],e,s,gg)
_(o2D,fAE)
}
var l3D=_v()
_(fWD,l3D)
if(_oz(z,26,e,s,gg)){l3D.wxVkey=1
var cBE=_mz(z,'h',['bind:_init',27,'nr',1,'rmId',2],[],e,s,gg)
_(l3D,cBE)
}
var a4D=_v()
_(fWD,a4D)
if(_oz(z,30,e,s,gg)){a4D.wxVkey=1
var hCE=_mz(z,'i',['bind:_init',31,'nr',1,'rmId',2],[],e,s,gg)
_(a4D,hCE)
}
var t5D=_v()
_(fWD,t5D)
if(_oz(z,34,e,s,gg)){t5D.wxVkey=1
var oDE=_mz(z,'j',['bind:_init',35,'nr',1,'rmId',2,'sst',3],[],e,s,gg)
_(t5D,oDE)
}
var e6D=_v()
_(fWD,e6D)
if(_oz(z,39,e,s,gg)){e6D.wxVkey=1
var cEE=_mz(z,'k',['bind:_init',40,'nr',1,'rmId',2],[],e,s,gg)
_(e6D,cEE)
}
cXD.wxXCkey=1
cXD.wxXCkey=3
hYD.wxXCkey=1
hYD.wxXCkey=3
oZD.wxXCkey=1
oZD.wxXCkey=3
c1D.wxXCkey=1
c1D.wxXCkey=3
o2D.wxXCkey=1
o2D.wxXCkey=3
l3D.wxXCkey=1
l3D.wxXCkey=3
a4D.wxXCkey=1
a4D.wxXCkey=3
t5D.wxXCkey=1
t5D.wxXCkey=3
e6D.wxXCkey=1
e6D.wxXCkey=3
_(oVD,fWD)
var oFE=_mz(z,'l',['bind:_init',43,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(oVD,oFE)
var lGE=_mz(z,'m',['bind:_init',46,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(oVD,lGE)
var aHE=_mz(z,'b',['bind:_init',49,'id',1],[],e,s,gg)
_(oVD,aHE)
var tIE=_mz(z,'c',['bind:_init',51,'id',1],[],e,s,gg)
_(oVD,tIE)
_(xUD,oVD)
_(r,xUD)
return r
}
e_[x[16]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx55_16()
var bKE=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var xME=_n('slot')
_(bKE,xME)
var oLE=_v()
_(bKE,oLE)
if(_oz(z,2,e,s,gg)){oLE.wxVkey=1
}
oLE.wxXCkey=1
_(r,bKE)
return r
}
e_[x[17]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx55_17()
var fOE=_v()
_(r,fOE)
if(_oz(z,0,e,s,gg)){fOE.wxVkey=1
var cPE=_mz(z,'a',['bind:close',1,'featureSkuData',1,'themeClass',2],[],e,s,gg)
_(fOE,cPE)
}
fOE.wxXCkey=1
fOE.wxXCkey=3
return r
}
e_[x[18]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx55_18()
var oRE=_n('view')
_rz(z,oRE,'class',0,e,s,gg)
var oTE=_v()
_(oRE,oTE)
var lUE=function(tWE,aVE,eXE,gg){
var oZE=_v()
_(eXE,oZE)
if(_oz(z,4,tWE,aVE,gg)){oZE.wxVkey=1
var x1E=_mz(z,'view',['bindtap',5,'class',1,'data-index',2],[],tWE,aVE,gg)
var o2E=_v()
_(x1E,o2E)
if(_oz(z,8,tWE,aVE,gg)){o2E.wxVkey=1
}
o2E.wxXCkey=1
_(oZE,x1E)
}
oZE.wxXCkey=1
return eXE
}
oTE.wxXCkey=2
_2z(z,2,lUE,e,s,gg,oTE,'filter','index','{{ index }}')
var cSE=_v()
_(oRE,cSE)
if(_oz(z,9,e,s,gg)){cSE.wxVkey=1
var f3E=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var c4E=_mz(z,'a',['name',12,'size',1],[],e,s,gg)
_(f3E,c4E)
_(cSE,f3E)
}
cSE.wxXCkey=1
cSE.wxXCkey=3
_(r,oRE)
return r
}
e_[x[19]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx55_19()
var o6E=_v()
_(r,o6E)
if(_oz(z,0,e,s,gg)){o6E.wxVkey=1
var c7E=_n('view')
_rz(z,c7E,'class',1,e,s,gg)
var o8E=_v()
_(c7E,o8E)
if(_oz(z,2,e,s,gg)){o8E.wxVkey=1
var l9E=_v()
_(o8E,l9E)
var a0E=function(eBF,tAF,bCF,gg){
var xEF=_mz(z,'a',['color',4,'customClass',1,'key',2,'round',3,'textColor',4],[],eBF,tAF,gg)
_(bCF,xEF)
return bCF
}
l9E.wxXCkey=4
_2z(z,3,a0E,e,s,gg,l9E,'item','index','')
}
else{o8E.wxVkey=2
}
o8E.wxXCkey=1
o8E.wxXCkey=3
_(o6E,c7E)
}
o6E.wxXCkey=1
o6E.wxXCkey=3
return r
}
e_[x[20]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx55_20()
var fGF=_v()
_(r,fGF)
if(_oz(z,0,e,s,gg)){fGF.wxVkey=1
var hIF=_n('a')
_rz(z,hIF,'componentData',1,e,s,gg)
_(fGF,hIF)
}
var oJF=_n('slot')
_rz(z,oJF,'name',2,e,s,gg)
_(r,oJF)
var cKF=_mz(z,'e',['bind:load',3,'finished',1,'loading',2],[],e,s,gg)
var oLF=_mz(z,'b',['bind:buy',6,'bind:item-click',1,'borderRadiusType',2,'buttonText',3,'buyBtnExpress',4,'buyButtonType',5,'class',6,'cornerMarkImage',7,'cornerMarkType',8,'goodsMargin',11,'heightStyle',12,'id',13,'imageFillStyle',14,'imageRatio',15,'layout',16,'list',17,'pageMargin',18,'showBuyButton',19,'showCornerMark',20,'showLastSelfDefineItem',21,'showOriginPrice',22,'showPrice',23,'showSoldNum',24,'showSubTitle',25,'showTitle',26,'showUmpTags',27,'sizeType',28,'skeletonNumber',29,'textAlignType',30,'textStyleType',31,'umpTagsMaxCount',32],['wx-goods-item-corner-mark',9,'wx-goods-item-ump-tags',10],e,s,gg)
var lMF=_n('view')
_rz(z,lMF,'slot',39,e,s,gg)
var aNF=_n('slot')
_rz(z,aNF,'name',40,e,s,gg)
_(lMF,aNF)
_(oLF,lMF)
_(cKF,oLF)
_(r,cKF)
var cHF=_v()
_(r,cHF)
if(_oz(z,41,e,s,gg)){cHF.wxVkey=1
var tOF=_mz(z,'c',['bind:close',42,'featureSkuData',1,'themeClass',2],[],e,s,gg)
_(cHF,tOF)
}
fGF.wxXCkey=1
fGF.wxXCkey=3
cHF.wxXCkey=1
cHF.wxXCkey=3
return r
}
e_[x[21]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx55_21()
var bQF=_n('view')
var oRF=_v()
_(bQF,oRF)
if(_oz(z,0,e,s,gg)){oRF.wxVkey=1
}
var xSF=_mz(z,'a',['show',1,'zIndex',1],[],e,s,gg)
_(bQF,xSF)
oRF.wxXCkey=1
_(r,bQF)
return r
}
e_[x[22]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx55_22()
var fUF=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var hWF=_mz(z,'a',['bind:tap',2,'class',1,'name',2,'size',3],[],e,s,gg)
_(fUF,hWF)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,6,e,s,gg)){cVF.wxVkey=1
}
cVF.wxXCkey=1
_(r,fUF)
return r
}
e_[x[23]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx55_23()
var cYF=_n('view')
_rz(z,cYF,'class',0,e,s,gg)
var l1F=_n('slot')
_rz(z,l1F,'name',1,e,s,gg)
_(cYF,l1F)
var oZF=_v()
_(cYF,oZF)
if(_oz(z,2,e,s,gg)){oZF.wxVkey=1
var a2F=_v()
_(oZF,a2F)
if(_oz(z,3,e,s,gg)){a2F.wxVkey=1
var t3F=_mz(z,'a',['customClass',4,'name',1],[],e,s,gg)
_(a2F,t3F)
}
a2F.wxXCkey=1
a2F.wxXCkey=3
}
var e4F=_n('slot')
_rz(z,e4F,'name',6,e,s,gg)
_(cYF,e4F)
oZF.wxXCkey=1
oZF.wxXCkey=3
_(r,cYF)
return r
}
e_[x[24]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx55_24()
var o6F=_mz(z,'a',['bind:change',0,'checkedColor',1,'disabled',1,'iconSize',2,'labelClass',3,'unavailable',4,'value',5],[],e,s,gg)
var x7F=_n('slot')
_(o6F,x7F)
_(r,o6F)
return r
}
e_[x[25]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx55_25()
var f9F=_v()
_(r,f9F)
if(_oz(z,0,e,s,gg)){f9F.wxVkey=1
}
f9F.wxXCkey=1
return r
}
e_[x[26]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx55_26()
var hAG=_v()
_(r,hAG)
if(_oz(z,0,e,s,gg)){hAG.wxVkey=1
}
hAG.wxXCkey=1
return r
}
e_[x[27]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx55_27()
return r
}
e_[x[28]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx55_28()
var oDG=_n('view')
_rz(z,oDG,'class',0,e,s,gg)
var lEG=_n('view')
_rz(z,lEG,'class',1,e,s,gg)
var aFG=_n('slot')
_rz(z,aFG,'name',2,e,s,gg)
_(lEG,aFG)
var tGG=_mz(z,'a',['class',3,'content',1,'disabled',2,'extra',3,'unavailable',4],[],e,s,gg)
_(lEG,tGG)
_(oDG,lEG)
var eHG=_n('view')
_rz(z,eHG,'class',8,e,s,gg)
var bIG=_n('slot')
_rz(z,bIG,'name',9,e,s,gg)
_(eHG,bIG)
var oJG=_mz(z,'b',['class',10,'customClass',1,'description',2,'disabled',3,'unavailable',4,'validEndTime',5,'validStartTime',6],[],e,s,gg)
_(eHG,oJG)
_(oDG,eHG)
_(r,oDG)
return r
}
e_[x[29]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx55_29()
var oLG=_n('view')
_rz(z,oLG,'class',0,e,s,gg)
var cNG=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var hOG=_n('view')
_rz(z,hOG,'class',3,e,s,gg)
var oPG=_n('slot')
_rz(z,oPG,'name',4,e,s,gg)
_(hOG,oPG)
var cQG=_n('slot')
_rz(z,cQG,'name',5,e,s,gg)
_(hOG,cQG)
var oRG=_n('slot')
_rz(z,oRG,'name',6,e,s,gg)
_(hOG,oRG)
_(cNG,hOG)
var lSG=_n('slot')
_rz(z,lSG,'name',7,e,s,gg)
_(cNG,lSG)
_(oLG,cNG)
var fMG=_v()
_(oLG,fMG)
if(_oz(z,8,e,s,gg)){fMG.wxVkey=1
var aTG=_v()
_(fMG,aTG)
if(_oz(z,9,e,s,gg)){aTG.wxVkey=1
}
aTG.wxXCkey=1
}
fMG.wxXCkey=1
_(r,oLG)
return r
}
e_[x[30]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx55_30()
var bWG=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oXG=_v()
_(bWG,oXG)
if(_oz(z,2,e,s,gg)){oXG.wxVkey=1
var xYG=_n('view')
_rz(z,xYG,'class',3,e,s,gg)
var oZG=_v()
_(xYG,oZG)
if(_oz(z,4,e,s,gg)){oZG.wxVkey=1
}
else{oZG.wxVkey=2
var f1G=_v()
_(oZG,f1G)
var c2G=function(o4G,h3G,c5G,gg){
var l7G=_v()
_(c5G,l7G)
if(_oz(z,8,o4G,h3G,gg)){l7G.wxVkey=1
}
l7G.wxXCkey=1
return c5G
}
f1G.wxXCkey=2
_2z(z,6,c2G,e,s,gg,f1G,'item','index','*this')
}
oZG.wxXCkey=1
_(oXG,xYG)
}
else if(_oz(z,9,e,s,gg)){oXG.wxVkey=2
var a8G=_v()
_(oXG,a8G)
if(_oz(z,10,e,s,gg)){a8G.wxVkey=1
var t9G=_v()
_(a8G,t9G)
if(_oz(z,11,e,s,gg)){t9G.wxVkey=1
}
t9G.wxXCkey=1
}
a8G.wxXCkey=1
}
var e0G=_mz(z,'a',['bind:change',12,'class',1,'format',2,'time',3,'useSlot',4],[],e,s,gg)
_(bWG,e0G)
oXG.wxXCkey=1
_(r,bWG)
var eVG=_v()
_(r,eVG)
if(_oz(z,17,e,s,gg)){eVG.wxVkey=1
}
eVG.wxXCkey=1
return r
}
e_[x[31]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx55_31()
return r
}
e_[x[32]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx55_32()
var xCH=_n('view')
_rz(z,xCH,'class',0,e,s,gg)
var oDH=_n('view')
_rz(z,oDH,'class',1,e,s,gg)
var fEH=_n('slot')
_rz(z,fEH,'name',2,e,s,gg)
_(oDH,fEH)
var cFH=_mz(z,'a',['autoFormatValue',3,'autoWidth',1,'class',2,'disabled',3,'maxWidth',4,'prefix',5,'themeClass',6,'unavailable',7,'unit',8,'value',9],[],e,s,gg)
_(oDH,cFH)
_(xCH,oDH)
var hGH=_n('view')
_rz(z,hGH,'class',13,e,s,gg)
var oHH=_n('slot')
_rz(z,oHH,'name',14,e,s,gg)
_(hGH,oHH)
var cIH=_mz(z,'b',['class',15,'description',1,'disabled',2,'isAuthFontSize',3,'unavailable',4],[],e,s,gg)
_(hGH,cIH)
_(xCH,hGH)
_(r,xCH)
return r
}
e_[x[33]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx55_33()
var lKH=_mz(z,'a',['collapse',0,'customActionClass',1,'customClass',1,'disabled',2,'displayType',3,'themeClass',4,'unavailable',5],[],e,s,gg)
var tMH=_n('view')
_rz(z,tMH,'slot',7,e,s,gg)
var eNH=_mz(z,'b',['autoFormatValue',8,'description',1,'disabled',2,'prefix',3,'themeClass',4,'unavailable',5,'unit',6,'value',7],[],e,s,gg)
_(tMH,eNH)
var bOH=_mz(z,'c',['height',16,'position',1,'themeClass',2,'url',3,'visible',4,'width',5],[],e,s,gg)
_(tMH,bOH)
_(lKH,tMH)
var oPH=_mz(z,'d',['content',22,'description',1,'disabled',2,'extra',3,'slot',4,'style',5,'themeClass',6,'unavailable',7,'validEndTime',8,'validStartTime',9],[],e,s,gg)
_(lKH,oPH)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,32,e,s,gg)){aLH.wxVkey=1
var xQH=_mz(z,'view',['slot',33,'style',1],[],e,s,gg)
var oRH=_v()
_(xQH,oRH)
if(_oz(z,35,e,s,gg)){oRH.wxVkey=1
var fSH=_mz(z,'f',['bind:change',36,'disabled',1,'themeClass',2,'unavailable',3,'value',4],[],e,s,gg)
var cTH=_n('slot')
_rz(z,cTH,'name',41,e,s,gg)
_(fSH,cTH)
_(oRH,fSH)
}
else if(_oz(z,42,e,s,gg)){oRH.wxVkey=2
var hUH=_n('g')
_rz(z,hUH,'status',43,e,s,gg)
_(oRH,hUH)
}
else{oRH.wxVkey=3
var oVH=_mz(z,'e',['bind:click-btn',45,'btnText',1,'btnType',2,'disabled',3,'icon',4,'themeClass',5,'unavailable',6],[],e,s,gg)
var cWH=_mz(z,'slot',['name',52,'slot',1],[],e,s,gg)
_(oVH,cWH)
var oXH=_mz(z,'slot',['name',54,'slot',1],[],e,s,gg)
_(oVH,oXH)
_(oRH,oVH)
}
var lYH=_mz(z,'c',['themeClass',56,'url',1,'visible',2],[],e,s,gg)
_(xQH,lYH)
oRH.wxXCkey=1
oRH.wxXCkey=3
oRH.wxXCkey=3
oRH.wxXCkey=3
_(aLH,xQH)
}
var aZH=_mz(z,'slot',['name',59,'slot',1],[],e,s,gg)
_(lKH,aZH)
aLH.wxXCkey=1
aLH.wxXCkey=3
_(r,lKH)
return r
}
e_[x[34]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx55_34()
var e2H=_v()
_(r,e2H)
if(_oz(z,0,e,s,gg)){e2H.wxVkey=1
var b3H=_mz(z,'a',['_opt',1,'bind:_init',1,'bind:button-click',2,'bind:item-click',3,'bind:on-item-image-loaded',4,'data-t',5,'kdtId',6,'uuid',7],[],e,s,gg)
_(e2H,b3H)
}
e2H.wxXCkey=1
e2H.wxXCkey=3
return r
}
e_[x[35]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx55_35()
return r
}
e_[x[36]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx55_36()
var o6H=_n('view')
_rz(z,o6H,'class',0,e,s,gg)
var f7H=_v()
_(o6H,f7H)
if(_oz(z,1,e,s,gg)){f7H.wxVkey=1
var c8H=_v()
_(f7H,c8H)
var h9H=function(cAI,o0H,oBI,gg){
var aDI=_mz(z,'a',['bind:_init',6,'class',1,'color',2,'round',3,'textColor',4],[],cAI,o0H,gg)
_(oBI,aDI)
return oBI
}
c8H.wxXCkey=4
_2z(z,4,h9H,e,s,gg,c8H,'item','index','index')
}
else{f7H.wxVkey=2
}
f7H.wxXCkey=1
f7H.wxXCkey=3
_(r,o6H)
return r
}
e_[x[37]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx55_37()
var eFI=_mz(z,'d',['bind:_init',0,'bind:load',1,'data-t',1,'direction',2,'finished',3,'immediateCheck',4,'loading',5],[],e,s,gg)
var bGI=_mz(z,'a',['_opt',7,'bind:_init',1],[],e,s,gg)
var oJI=_v()
_(bGI,oJI)
var fKI=function(hMI,cLI,oNI,gg){
var oPI=_mz(z,'b',['_opt',12,'bind:_init',1],[],hMI,cLI,gg)
var lQI=_mz(z,'c',['_opt',14,'bind:_init',1,'bind:item-click',2,'data-t',3,'textClass',4],[],hMI,cLI,gg)
var aRI=_v()
_(lQI,aRI)
if(_oz(z,19,hMI,cLI,gg)){aRI.wxVkey=1
}
var tSI=_n('view')
_rz(z,tSI,'slot',20,hMI,cLI,gg)
var eTI=_mz(z,'e',['bind:_init',21,'maxNum',1,'showDefaultTags',2,'showTags',3],[],hMI,cLI,gg)
_(tSI,eTI)
_(lQI,tSI)
aRI.wxXCkey=1
_(oPI,lQI)
_(oNI,oPI)
return oNI
}
oJI.wxXCkey=4
_2z(z,10,fKI,e,s,gg,oJI,'item','index','alias')
var oHI=_v()
_(bGI,oHI)
if(_oz(z,25,e,s,gg)){oHI.wxVkey=1
var bUI=_mz(z,'b',['_opt',26,'bind:_init',1],[],e,s,gg)
var oVI=_mz(z,'view',['bind:tap',28,'class',1,'data-t',2],[],e,s,gg)
var xWI=_mz(z,'i',['bind:_init',31,'class',1],[],e,s,gg)
_(oVI,xWI)
_(bUI,oVI)
_(oHI,bUI)
}
var xII=_v()
_(bGI,xII)
if(_oz(z,33,e,s,gg)){xII.wxVkey=1
var oXI=_mz(z,'b',['_opt',34,'bind:_init',1],[],e,s,gg)
_(xII,oXI)
}
oHI.wxXCkey=1
oHI.wxXCkey=3
xII.wxXCkey=1
xII.wxXCkey=3
_(eFI,bGI)
_(r,eFI)
return r
}
e_[x[38]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx55_38()
var cZI=_v()
_(r,cZI)
if(_oz(z,0,e,s,gg)){cZI.wxVkey=1
var h1I=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var o2I=_mz(z,'view',['bind:tap',3,'class',1,'data-t',2],[],e,s,gg)
var c3I=_mz(z,'a',['bind:_init',6,'class',1,'name',2],[],e,s,gg)
_(o2I,c3I)
_(h1I,o2I)
var o4I=_mz(z,'c',['bind:_init',9,'bind:item-click',1,'bind:jump-page',2,'bind:load-failed',3,'bind:render-success',4,'bizName',5,'buyerId',6,'customRecommendName',7,'data-t',8,'goodsNumber',9,'kdtId',10,'layoutConfig',11,'loggerParams',12,'loggerSpm',13,'maxGoodsNumber',14,'offlineId',15,'show',16,'showCornerMark',17],[],e,s,gg)
_(h1I,o4I)
var l5I=_mz(z,'b',['bind:_init',27,'size',1],[],e,s,gg)
_(h1I,l5I)
_(cZI,h1I)
}
cZI.wxXCkey=1
cZI.wxXCkey=3
return r
}
e_[x[39]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx55_39()
var t7I=_v()
_(r,t7I)
if(_oz(z,0,e,s,gg)){t7I.wxVkey=1
var e8I=_mz(z,'a',['bind:_init',1,'bind:click-overlay',1,'class',2,'customStyle',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var b9I=_v()
_(e8I,b9I)
if(_oz(z,10,e,s,gg)){b9I.wxVkey=1
var o0I=_n('view')
var xAJ=_mz(z,'b',['bind:_init',11,'bind:tap',1,'class',2,'color',3,'data-t',4,'name',5,'size',6],[],e,s,gg)
_(o0I,xAJ)
var oBJ=_n('view')
_rz(z,oBJ,'class',18,e,s,gg)
var cDJ=_v()
_(oBJ,cDJ)
var hEJ=function(cGJ,oFJ,oHJ,gg){
var aJJ=_mz(z,'c',['bind:_init',22,'bind:item-click',1,'bind:loaded',2,'buyerId',3,'data-t',4,'item',5,'kdtId',6,'loggerParams',7,'loggerSpm',8,'offlineId',9],[],cGJ,oFJ,gg)
_(oHJ,aJJ)
return oHJ
}
cDJ.wxXCkey=4
_2z(z,20,hEJ,e,s,gg,cDJ,'item','index','bizName')
var fCJ=_v()
_(oBJ,fCJ)
if(_oz(z,32,e,s,gg)){fCJ.wxVkey=1
}
fCJ.wxXCkey=1
_(o0I,oBJ)
_(b9I,o0I)
}
b9I.wxXCkey=1
b9I.wxXCkey=3
_(t7I,e8I)
}
t7I.wxXCkey=1
t7I.wxXCkey=3
return r
}
e_[x[40]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx55_40()
var eLJ=_n('slot')
_rz(z,eLJ,'name',0,e,s,gg)
_(r,eLJ)
return r
}
e_[x[41]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx55_41()
var oNJ=_n('view')
_rz(z,oNJ,'class',0,e,s,gg)
var fQJ=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cRJ=_mz(z,'c',['color',3,'name',1],[],e,s,gg)
_(fQJ,cRJ)
_(oNJ,fQJ)
var xOJ=_v()
_(oNJ,xOJ)
if(_oz(z,5,e,s,gg)){xOJ.wxVkey=1
var hSJ=_mz(z,'a',['btnIcon',6,'coupon',1,'themeClass',2],[],e,s,gg)
var oTJ=_n('view')
_rz(z,oTJ,'slot',9,e,s,gg)
var cUJ=_mz(z,'d',['bind:next',10,'scene',1],[],e,s,gg)
var oVJ=_mz(z,'e',['bg',12,'color',1,'customClass',2],[],e,s,gg)
_(cUJ,oVJ)
_(oTJ,cUJ)
_(hSJ,oTJ)
_(xOJ,hSJ)
}
var oPJ=_v()
_(oNJ,oPJ)
if(_oz(z,15,e,s,gg)){oPJ.wxVkey=1
var lWJ=_mz(z,'e',['bg',16,'border',1,'customClass',2],[],e,s,gg)
var aXJ=_n('view')
_rz(z,aXJ,'class',19,e,s,gg)
var eZJ=_n('view')
_rz(z,eZJ,'class',20,e,s,gg)
var b1J=_mz(z,'e',['color',21,'customClass',1],[],e,s,gg)
_(eZJ,b1J)
var o2J=_mz(z,'e',['color',23,'customClass',1],[],e,s,gg)
_(eZJ,o2J)
_(aXJ,eZJ)
var x3J=_n('view')
_rz(z,x3J,'class',25,e,s,gg)
var o4J=_v()
_(x3J,o4J)
if(_oz(z,26,e,s,gg)){o4J.wxVkey=1
}
else{o4J.wxVkey=2
var f5J=_mz(z,'b',['bind:change',28,'bind:finish',1,'time',2,'useSlot',3],[],e,s,gg)
var c6J=_v()
_(f5J,c6J)
if(_oz(z,32,e,s,gg)){c6J.wxVkey=1
}
var h7J=_v()
_(f5J,h7J)
if(_oz(z,33,e,s,gg)){h7J.wxVkey=1
}
c6J.wxXCkey=1
h7J.wxXCkey=1
_(o4J,f5J)
}
o4J.wxXCkey=1
o4J.wxXCkey=3
_(aXJ,x3J)
var o8J=_mz(z,'e',['bg',34,'bindtap',1,'color',2,'customClass',3],[],e,s,gg)
_(aXJ,o8J)
var tYJ=_v()
_(aXJ,tYJ)
if(_oz(z,38,e,s,gg)){tYJ.wxVkey=1
}
tYJ.wxXCkey=1
_(lWJ,aXJ)
_(oPJ,lWJ)
}
xOJ.wxXCkey=1
xOJ.wxXCkey=3
oPJ.wxXCkey=1
oPJ.wxXCkey=3
_(r,oNJ)
return r
}
e_[x[42]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx55_42()
var o0J=_mz(z,'b',['bg',0,'customClass',1,'opacity',1],[],e,s,gg)
var lAK=_n('view')
_rz(z,lAK,'class',3,e,s,gg)
var aBK=_n('b')
_rz(z,aBK,'color',4,e,s,gg)
_(lAK,aBK)
var tCK=_n('view')
_rz(z,tCK,'class',5,e,s,gg)
var eDK=_v()
_(tCK,eDK)
if(_oz(z,6,e,s,gg)){eDK.wxVkey=1
}
else{eDK.wxVkey=2
var bEK=_mz(z,'a',['bind:change',8,'bind:finish',1,'time',2,'useSlot',3],[],e,s,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,12,e,s,gg)){oFK.wxVkey=1
}
var xGK=_v()
_(bEK,xGK)
if(_oz(z,13,e,s,gg)){xGK.wxVkey=1
}
oFK.wxXCkey=1
xGK.wxXCkey=1
_(eDK,bEK)
}
eDK.wxXCkey=1
eDK.wxXCkey=3
_(lAK,tCK)
_(o0J,lAK)
var oHK=_n('view')
_rz(z,oHK,'class',14,e,s,gg)
var fIK=_v()
_(oHK,fIK)
if(_oz(z,15,e,s,gg)){fIK.wxVkey=1
var cJK=_mz(z,'c',['bind:next',16,'scene',1],[],e,s,gg)
var hKK=_mz(z,'b',['bg',18,'color',1,'customClass',2],[],e,s,gg)
_(cJK,hKK)
_(fIK,cJK)
}
else{fIK.wxVkey=2
var oLK=_mz(z,'b',['bg',22,'bindtap',1,'color',2,'customClass',3],[],e,s,gg)
_(fIK,oLK)
}
var cMK=_mz(z,'view',['bindtap',26,'class',1],[],e,s,gg)
var oNK=_mz(z,'d',['color',28,'name',1],[],e,s,gg)
_(cMK,oNK)
_(oHK,cMK)
fIK.wxXCkey=1
fIK.wxXCkey=3
fIK.wxXCkey=3
_(o0J,oHK)
_(r,o0J)
return r
}
e_[x[43]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx55_43()
var aPK=_n('view')
_rz(z,aPK,'class',0,e,s,gg)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,1,e,s,gg)){tQK.wxVkey=1
var eRK=_n('view')
_rz(z,eRK,'class',2,e,s,gg)
var bSK=_v()
_(eRK,bSK)
if(_oz(z,3,e,s,gg)){bSK.wxVkey=1
var xUK=_mz(z,'a',['bindonstatus',4,'bindreceived',1,'binduse',2,'countDownNum',3,'couponData',4,'couponStatus',5,'logParams',6,'searchText',7,'themeClass',8],[],e,s,gg)
_(bSK,xUK)
}
var oTK=_v()
_(eRK,oTK)
if(_oz(z,13,e,s,gg)){oTK.wxVkey=1
var oVK=_mz(z,'b',['bindonstatus',14,'bindreceived',1,'binduse',2,'couponData',3,'couponStatus',4,'logParams',5],[],e,s,gg)
_(oTK,oVK)
}
bSK.wxXCkey=1
bSK.wxXCkey=3
oTK.wxXCkey=1
oTK.wxXCkey=3
_(tQK,eRK)
}
var fWK=_n('c')
_rz(z,fWK,'id',20,e,s,gg)
_(aPK,fWK)
tQK.wxXCkey=1
tQK.wxXCkey=3
_(r,aPK)
return r
}
e_[x[44]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx55_44()
var hYK=_v()
_(r,hYK)
if(_oz(z,0,e,s,gg)){hYK.wxVkey=1
}
hYK.wxXCkey=1
return r
}
e_[x[45]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx55_45()
var c1K=_mz(z,'view',['bindtap',0,'style',1],[],e,s,gg)
var o2K=_v()
_(c1K,o2K)
if(_oz(z,2,e,s,gg)){o2K.wxVkey=1
var t5K=_mz(z,'a',['bind:afterload',3,'bizName',1,'goodsNumber',2,'layoutConfig',3],[],e,s,gg)
_(o2K,t5K)
}
var e6K=_n('g')
_rz(z,e6K,'id',7,e,s,gg)
_(c1K,e6K)
var b7K=_n('h')
_rz(z,b7K,'id',8,e,s,gg)
_(c1K,b7K)
var l3K=_v()
_(c1K,l3K)
if(_oz(z,9,e,s,gg)){l3K.wxVkey=1
var o8K=_mz(z,'e',['goodsList',10,'searchText',1,'slg',2],[],e,s,gg)
_(l3K,o8K)
}
var a4K=_v()
_(c1K,a4K)
if(_oz(z,13,e,s,gg)){a4K.wxVkey=1
var x9K=_n('f')
_rz(z,x9K,'rmId',14,e,s,gg)
_(a4K,x9K)
}
var o0K=_n('d')
_(c1K,o0K)
var fAL=_n('c')
_(c1K,fAL)
var cBL=_mz(z,'b',['noAutoAuth',15,'zIndex',1],[],e,s,gg)
_(c1K,cBL)
o2K.wxXCkey=1
o2K.wxXCkey=3
l3K.wxXCkey=1
l3K.wxXCkey=3
a4K.wxXCkey=1
a4K.wxXCkey=3
_(r,c1K)
return r
}
e_[x[46]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx55_46()
var oDL=_mz(z,'view',['bindtap',0,'style',1],[],e,s,gg)
var oFL=_n('b')
var tIL=_n('view')
_rz(z,tIL,'bindtap',2,e,s,gg)
var eJL=_mz(z,'e',[':positionShowMethod',3,':positionType',1,'bind:change',2,'bind:focus',3,'bind:search',4,'focus',5,'inputStyle',6,'keyword',7,'placeholder',8,'readonly',9,'searchStyle',10,'shape',11,'useActionSlot',12,'value',13],[],e,s,gg)
_(tIL,eJL)
_(oFL,tIL)
var lGL=_v()
_(oFL,lGL)
if(_oz(z,17,e,s,gg)){lGL.wxVkey=1
var bKL=_mz(z,'view',['bind:tap',18,'class',1],[],e,s,gg)
var oLL=_v()
_(bKL,oLL)
if(_oz(z,20,e,s,gg)){oLL.wxVkey=1
var oNL=_mz(z,'a',['bind:click',21,'showKeys',1,'title',2],[],e,s,gg)
_(oLL,oNL)
}
var xML=_v()
_(bKL,xML)
if(_oz(z,24,e,s,gg)){xML.wxVkey=1
var fOL=_mz(z,'a',['bind:click',25,'showKeys',1,'title',2],[],e,s,gg)
var cPL=_mz(z,'view',['catch:tap',28,'class',1,'slot',2],[],e,s,gg)
var hQL=_mz(z,'f',['color',31,'customStyle',1,'name',2,'size',3],[],e,s,gg)
_(cPL,hQL)
_(fOL,cPL)
_(xML,fOL)
}
oLL.wxXCkey=1
oLL.wxXCkey=3
xML.wxXCkey=1
xML.wxXCkey=3
_(lGL,bKL)
}
var aHL=_v()
_(oFL,aHL)
if(_oz(z,35,e,s,gg)){aHL.wxVkey=1
var oRL=_v()
_(aHL,oRL)
if(_oz(z,36,e,s,gg)){oRL.wxVkey=1
var cSL=_mz(z,'c',['isShowLayoutChange',37,'rmId',1],[],e,s,gg)
_(oRL,cSL)
}
oRL.wxXCkey=1
oRL.wxXCkey=3
}
lGL.wxXCkey=1
lGL.wxXCkey=3
aHL.wxXCkey=1
aHL.wxXCkey=3
_(oDL,oFL)
var cEL=_v()
_(oDL,cEL)
if(_oz(z,39,e,s,gg)){cEL.wxVkey=1
var oTL=_mz(z,'d',['pageType',40,'rmId',1],[],e,s,gg)
_(cEL,oTL)
}
cEL.wxXCkey=1
cEL.wxXCkey=3
_(r,oDL)
return r
}
e_[x[47]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx55_47()
var aVL=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var tWL=_n('view')
_rz(z,tWL,'style',2,e,s,gg)
var eXL=_n('view')
_rz(z,eXL,'class',3,e,s,gg)
var bYL=_v()
_(eXL,bYL)
if(_oz(z,4,e,s,gg)){bYL.wxVkey=1
var o2L=_mz(z,'a',['bind:_init',5,'nr',1,'rmId',2],[],e,s,gg)
_(bYL,o2L)
}
var oZL=_v()
_(eXL,oZL)
if(_oz(z,8,e,s,gg)){oZL.wxVkey=1
var f3L=_mz(z,'b',['bind:_init',9,'nr',1,'rmId',2],[],e,s,gg)
_(oZL,f3L)
}
var c4L=_n('view')
_rz(z,c4L,'class',12,e,s,gg)
var h5L=_v()
_(c4L,h5L)
if(_oz(z,13,e,s,gg)){h5L.wxVkey=1
var eBM=_mz(z,'c',['bind:_init',14,'nr',1,'rmId',2],[],e,s,gg)
_(h5L,eBM)
}
var o6L=_v()
_(c4L,o6L)
if(_oz(z,17,e,s,gg)){o6L.wxVkey=1
var bCM=_mz(z,'g',['bind:_init',18,'needBindRelation',1,'nr',2,'rmId',3,'showGoodsDetail',4],[],e,s,gg)
_(o6L,bCM)
}
var c7L=_v()
_(c4L,c7L)
if(_oz(z,23,e,s,gg)){c7L.wxVkey=1
var oDM=_mz(z,'h',['bind:_init',24,'nr',1,'rmId',2],[],e,s,gg)
_(c7L,oDM)
}
var o8L=_v()
_(c4L,o8L)
if(_oz(z,27,e,s,gg)){o8L.wxVkey=1
var xEM=_mz(z,'i',['bind:_init',28,'nr',1,'rmId',2],[],e,s,gg)
_(o8L,xEM)
}
var l9L=_v()
_(c4L,l9L)
if(_oz(z,31,e,s,gg)){l9L.wxVkey=1
var oFM=_mz(z,'j',['bind:_init',32,'nr',1,'rmId',2],[],e,s,gg)
_(l9L,oFM)
}
var a0L=_v()
_(c4L,a0L)
if(_oz(z,35,e,s,gg)){a0L.wxVkey=1
var fGM=_mz(z,'k',['bind:_init',36,'nr',1,'rmId',2,'sst',3],[],e,s,gg)
_(a0L,fGM)
}
var tAM=_v()
_(c4L,tAM)
if(_oz(z,40,e,s,gg)){tAM.wxVkey=1
var cHM=_mz(z,'l',['bind:_init',41,'nr',1,'rmId',2],[],e,s,gg)
_(tAM,cHM)
}
h5L.wxXCkey=1
h5L.wxXCkey=3
o6L.wxXCkey=1
o6L.wxXCkey=3
c7L.wxXCkey=1
c7L.wxXCkey=3
o8L.wxXCkey=1
o8L.wxXCkey=3
l9L.wxXCkey=1
l9L.wxXCkey=3
a0L.wxXCkey=1
a0L.wxXCkey=3
tAM.wxXCkey=1
tAM.wxXCkey=3
_(eXL,c4L)
var x1L=_v()
_(eXL,x1L)
if(_oz(z,44,e,s,gg)){x1L.wxVkey=1
var hIM=_mz(z,'d',['bind:_init',45,'nr',1,'rmId',2],[],e,s,gg)
_(x1L,hIM)
}
bYL.wxXCkey=1
bYL.wxXCkey=3
oZL.wxXCkey=1
oZL.wxXCkey=3
x1L.wxXCkey=1
x1L.wxXCkey=3
_(tWL,eXL)
var oJM=_mz(z,'m',['bind:_init',48,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(tWL,oJM)
var cKM=_mz(z,'n',['bind:_init',51,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(tWL,cKM)
var oLM=_mz(z,'e',['bind:_init',54,'id',1],[],e,s,gg)
_(tWL,oLM)
var lMM=_mz(z,'f',['bind:_init',56,'id',1],[],e,s,gg)
_(tWL,lMM)
_(aVL,tWL)
_(r,aVL)
return r
}
e_[x[48]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx55_48()
var tOM=_v()
_(r,tOM)
if(_oz(z,0,e,s,gg)){tOM.wxVkey=1
var ePM=_mz(z,'a',['_opt',1,'bind:button-click',1,'bind:item-click',2,'bind:on-item-image-loaded',3,'kdtId',4,'uuid',5],[],e,s,gg)
_(tOM,ePM)
}
tOM.wxXCkey=1
tOM.wxXCkey=3
return r
}
e_[x[49]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx55_49()
var oRM=_mz(z,'a',['bind:handleChangeLayoutType',0,'bindchange',1,'class',1,'currentLayoutType',2,'filters',3,'isShowLayoutChange',4,'themeBorderColor',5,'themeClass',6,'themeColor',7],[],e,s,gg)
_(r,oRM)
return r
}
e_[x[50]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx55_50()
var oTM=_mz(z,'view',['bindtap',0,'class',1,'style',1],[],e,s,gg)
var fUM=_v()
_(oTM,fUM)
if(_oz(z,3,e,s,gg)){fUM.wxVkey=1
var a2M=_n('a')
var t3M=_v()
_(a2M,t3M)
if(_oz(z,4,e,s,gg)){t3M.wxVkey=1
var e4M=_mz(z,'n',['rmId',5,'shareFrom',1],[],e,s,gg)
_(t3M,e4M)
}
t3M.wxXCkey=1
t3M.wxXCkey=3
_(fUM,a2M)
}
var cVM=_v()
_(oTM,cVM)
if(_oz(z,7,e,s,gg)){cVM.wxVkey=1
var b5M=_n('a')
_rz(z,b5M,'offsetTop',8,e,s,gg)
var o6M=_n('view')
_rz(z,o6M,'style',9,e,s,gg)
var x7M=_v()
_(o6M,x7M)
if(_oz(z,10,e,s,gg)){x7M.wxVkey=1
var c0M=_v()
_(x7M,c0M)
if(_oz(z,11,e,s,gg)){c0M.wxVkey=1
var hAN=_n('l')
_rz(z,hAN,'rmId',12,e,s,gg)
_(c0M,hAN)
}
c0M.wxXCkey=1
c0M.wxXCkey=3
}
var o8M=_v()
_(o6M,o8M)
if(_oz(z,13,e,s,gg)){o8M.wxVkey=1
var oBN=_n('view')
_rz(z,oBN,'class',14,e,s,gg)
var cCN=_mz(z,'e',['active',15,'bind:change',1,'color',2,'customClass',3,'ellipsis',4,'lineWidth',5,'navClass',6,'swipeThreshold',7,'titleActiveColor',8,'titleInactiveColor',9],[],e,s,gg)
var oDN=_v()
_(cCN,oDN)
var lEN=function(tGN,aFN,eHN,gg){
var oJN=_mz(z,'d',['name',27,'title',1],[],tGN,aFN,gg)
_(eHN,oJN)
return eHN
}
oDN.wxXCkey=4
_2z(z,25,lEN,e,s,gg,oDN,'item','index','alias')
var xKN=_n('view')
_rz(z,xKN,'slot',29,e,s,gg)
var oLN=_mz(z,'view',['bindtap',30,'class',1],[],e,s,gg)
var fMN=_n('c')
_rz(z,fMN,'name',32,e,s,gg)
_(oLN,fMN)
_(xKN,oLN)
_(cCN,xKN)
_(oBN,cCN)
var cNN=_mz(z,'f',['closeOnClickOutside',33,'customClass',1,'zIndex',2],[],e,s,gg)
var hON=_mz(z,'g',['bind:close',36,'class',1],[],e,s,gg)
var oPN=_v()
_(hON,oPN)
var cQN=function(lSN,oRN,aTN,gg){
var eVN=_mz(z,'b',['bindtap',40,'customClass',1,'data-key',2,'round',3],[],lSN,oRN,gg)
_(aTN,eVN)
return aTN
}
oPN.wxXCkey=4
_2z(z,38,cQN,e,s,gg,oPN,'item','index','alias')
_(cNN,hON)
_(oBN,cNN)
_(o8M,oBN)
}
var f9M=_v()
_(o6M,f9M)
if(_oz(z,44,e,s,gg)){f9M.wxVkey=1
var bWN=_n('m')
_rz(z,bWN,'rmId',45,e,s,gg)
_(f9M,bWN)
}
x7M.wxXCkey=1
x7M.wxXCkey=3
o8M.wxXCkey=1
o8M.wxXCkey=3
f9M.wxXCkey=1
f9M.wxXCkey=3
_(b5M,o6M)
_(cVM,b5M)
}
var hWM=_v()
_(oTM,hWM)
if(_oz(z,46,e,s,gg)){hWM.wxVkey=1
var oXN=_n('p')
_rz(z,oXN,'rmId',47,e,s,gg)
_(hWM,oXN)
}
var oXM=_v()
_(oTM,oXM)
if(_oz(z,48,e,s,gg)){oXM.wxVkey=1
var xYN=_mz(z,'o',['pageType',49,'rmId',1],[],e,s,gg)
_(oXM,xYN)
}
var cYM=_v()
_(oTM,cYM)
if(_oz(z,51,e,s,gg)){cYM.wxVkey=1
}
var oZM=_v()
_(oTM,oZM)
if(_oz(z,52,e,s,gg)){oZM.wxVkey=1
var oZN=_n('q')
_rz(z,oZN,'rmId',53,e,s,gg)
_(oZM,oZN)
}
var f1N=_n('s')
_rz(z,f1N,'id',54,e,s,gg)
_(oTM,f1N)
var c2N=_n('t')
_rz(z,c2N,'id',55,e,s,gg)
_(oTM,c2N)
var h3N=_mz(z,'h',['noAutoAuth',56,'zIndex',1],[],e,s,gg)
_(oTM,h3N)
var o4N=_n('j')
_(oTM,o4N)
var c5N=_n('i')
_(oTM,c5N)
var l1M=_v()
_(oTM,l1M)
if(_oz(z,58,e,s,gg)){l1M.wxVkey=1
var o6N=_n('r')
_rz(z,o6N,'rmId',59,e,s,gg)
_(l1M,o6N)
}
var l7N=_n('k')
_rz(z,l7N,'source',60,e,s,gg)
_(oTM,l7N)
fUM.wxXCkey=1
fUM.wxXCkey=3
cVM.wxXCkey=1
cVM.wxXCkey=3
hWM.wxXCkey=1
hWM.wxXCkey=3
oXM.wxXCkey=1
oXM.wxXCkey=3
cYM.wxXCkey=1
oZM.wxXCkey=1
oZM.wxXCkey=3
l1M.wxXCkey=1
l1M.wxXCkey=3
_(r,oTM)
return r
}
e_[x[51]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx55_51()
var t9N=_mz(z,'a',['alignLeft',0,'bindtap',1,'componentData',1,'disabled',2,'inputStyle',3,'placeholder',4],[],e,s,gg)
_(r,t9N)
return r
}
e_[x[52]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx55_52()
var bAO=_mz(z,'a',['iconUrl',0,'listQuery',1,'show',1,'totalAlias',2],[],e,s,gg)
_(r,bAO)
return r
}
e_[x[53]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx55_53()
var xCO=_mz(z,'a',['canShowNavBar',0,'groupTitle',1,'listQuery',1,'shareFrom',2,'show',3,'totalAlias',4],[],e,s,gg)
_(r,xCO)
return r
}
e_[x[54]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx55_54()
var fEO=_mz(z,'a',['buyerAddress',0,'isRetailShelf',1,'navigationbarConfigData',1,'showServiceDue',2,'showShopStatus',3,'showStoreSwitch',4,'switchPageOptions',5],[],e,s,gg)
_(r,fEO)
return r
}
e_[x[55]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx55_55()
var hGO=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var oHO=_n('view')
_rz(z,oHO,'style',2,e,s,gg)
var cIO=_n('view')
_rz(z,cIO,'class',3,e,s,gg)
var oJO=_v()
_(cIO,oJO)
if(_oz(z,4,e,s,gg)){oJO.wxVkey=1
var fSO=_mz(z,'a',['bind:_init',5,'nr',1,'rmId',2],[],e,s,gg)
_(oJO,fSO)
}
var lKO=_v()
_(cIO,lKO)
if(_oz(z,8,e,s,gg)){lKO.wxVkey=1
var cTO=_mz(z,'d',['bind:_init',9,'nr',1,'rmId',2],[],e,s,gg)
_(lKO,cTO)
}
var aLO=_v()
_(cIO,aLO)
if(_oz(z,12,e,s,gg)){aLO.wxVkey=1
var hUO=_mz(z,'e',['bind:_init',13,'nr',1,'rmId',2],[],e,s,gg)
_(aLO,hUO)
}
var tMO=_v()
_(cIO,tMO)
if(_oz(z,16,e,s,gg)){tMO.wxVkey=1
var oVO=_mz(z,'f',['bind:_init',17,'needBindRelation',1,'nr',2,'rmId',3,'showGoodsDetail',4],[],e,s,gg)
_(tMO,oVO)
}
var eNO=_v()
_(cIO,eNO)
if(_oz(z,22,e,s,gg)){eNO.wxVkey=1
var cWO=_mz(z,'g',['bind:_init',23,'nr',1,'rmId',2],[],e,s,gg)
_(eNO,cWO)
}
var bOO=_v()
_(cIO,bOO)
if(_oz(z,26,e,s,gg)){bOO.wxVkey=1
var oXO=_mz(z,'h',['bind:_init',27,'nr',1,'rmId',2],[],e,s,gg)
_(bOO,oXO)
}
var oPO=_v()
_(cIO,oPO)
if(_oz(z,30,e,s,gg)){oPO.wxVkey=1
var lYO=_mz(z,'i',['bind:_init',31,'nr',1,'rmId',2],[],e,s,gg)
_(oPO,lYO)
}
var xQO=_v()
_(cIO,xQO)
if(_oz(z,34,e,s,gg)){xQO.wxVkey=1
var aZO=_mz(z,'j',['bind:_init',35,'nr',1,'rmId',2,'sst',3],[],e,s,gg)
_(xQO,aZO)
}
var oRO=_v()
_(cIO,oRO)
if(_oz(z,39,e,s,gg)){oRO.wxVkey=1
var t1O=_mz(z,'k',['bind:_init',40,'nr',1,'rmId',2],[],e,s,gg)
_(oRO,t1O)
}
oJO.wxXCkey=1
oJO.wxXCkey=3
lKO.wxXCkey=1
lKO.wxXCkey=3
aLO.wxXCkey=1
aLO.wxXCkey=3
tMO.wxXCkey=1
tMO.wxXCkey=3
eNO.wxXCkey=1
eNO.wxXCkey=3
bOO.wxXCkey=1
bOO.wxXCkey=3
oPO.wxXCkey=1
oPO.wxXCkey=3
xQO.wxXCkey=1
xQO.wxXCkey=3
oRO.wxXCkey=1
oRO.wxXCkey=3
_(oHO,cIO)
var e2O=_mz(z,'l',['bind:_init',43,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(oHO,e2O)
var b3O=_mz(z,'m',['bind:_init',46,'data-ref',1,'isPageDefault',2],[],e,s,gg)
_(oHO,b3O)
var o4O=_mz(z,'b',['bind:_init',49,'id',1],[],e,s,gg)
_(oHO,o4O)
var x5O=_mz(z,'c',['bind:_init',51,'id',1],[],e,s,gg)
_(oHO,x5O)
_(hGO,oHO)
_(r,hGO)
return r
}
e_[x[56]]={f:m54,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/goods-list/@vant/weapp/dist/cell/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/cell/index.wxml'] = [$gwx55, './packages/goods-list/@vant/weapp/dist/cell/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/cell/index.wxml'] = $gwx55( './packages/goods-list/@vant/weapp/dist/cell/index.wxml' );
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/count-down/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/count-down/index.wxml'] = [$gwx55, './packages/goods-list/@vant/weapp/dist/count-down/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/count-down/index.wxml'] = $gwx55( './packages/goods-list/@vant/weapp/dist/count-down/index.wxml' );
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-item/index.json'] = {"component":true,"usingComponents":{"a":"/@vant/weapp/dist/popup/index","b":"../cell/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml'] = [$gwx55, './packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml'] = $gwx55( './packages/goods-list/@vant/weapp/dist/dropdown-item/index.wxml' );
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-menu/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml'] = [$gwx55, './packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml'] = $gwx55( './packages/goods-list/@vant/weapp/dist/dropdown-menu/index.wxml' );
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/field/index.json'] = {"component":true,"usingComponents":{"van-cell":"../cell/index","van-icon":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"van-icon":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/field/index.wxml'] = [$gwx55, './packages/goods-list/@vant/weapp/dist/field/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/field/index.wxml'] = $gwx55( './packages/goods-list/@vant/weapp/dist/field/index.wxml' );
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/info/index.wxml'] = [$gwx55, './packages/goods-list/@vant/weapp/dist/info/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/info/index.wxml'] = $gwx55( './packages/goods-list/@vant/weapp/dist/info/index.wxml' );
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/search/index.json'] = {"component":true,"usingComponents":{"a":"../field/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/search/index.wxml'] = [$gwx55, './packages/goods-list/@vant/weapp/dist/search/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/search/index.wxml'] = $gwx55( './packages/goods-list/@vant/weapp/dist/search/index.wxml' );
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/sticky/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/sticky/index.wxml'] = [$gwx55, './packages/goods-list/@vant/weapp/dist/sticky/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/sticky/index.wxml'] = $gwx55( './packages/goods-list/@vant/weapp/dist/sticky/index.wxml' );
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/tab/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/tab/index.wxml'] = [$gwx55, './packages/goods-list/@vant/weapp/dist/tab/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/tab/index.wxml'] = $gwx55( './packages/goods-list/@vant/weapp/dist/tab/index.wxml' );
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/tabs/index.json'] = {"component":true,"usingComponents":{"a":"../info/index","b":"../sticky/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/tabs/index.wxml'] = [$gwx55, './packages/goods-list/@vant/weapp/dist/tabs/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/tabs/index.wxml'] = $gwx55( './packages/goods-list/@vant/weapp/dist/tabs/index.wxml' );
		__wxAppCode__['packages/goods-list/@vant/weapp/dist/tag/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/@vant/weapp/dist/tag/index.wxml'] = [$gwx55, './packages/goods-list/@vant/weapp/dist/tag/index.wxml'];else __wxAppCode__['packages/goods-list/@vant/weapp/dist/tag/index.wxml'] = $gwx55( './packages/goods-list/@vant/weapp/dist/tag/index.wxml' );
		__wxAppCode__['packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../@vant/weapp/dist/sticky/index","b":"/packages/async-main/components/account/inject-protocol/index","c":"/pages/common/page-container/components/icon-nav/index","d":"/packages/async-minor/components/bi-list-icon/index","e":"/packages/async-minor/components/shop-pop-manager/index","f":"/custom-tab-bar-v2/index","g":"../../../../../../tag/exensions/search-bar/widgets/search-bar-main/rt/index","h":"../../../../../../tag/exensions/filter-bar/widgets/filter-bar-main/rt/index","i":"../../../../../../tag/exensions/share-tab/widgets/share-tab-main/rt/index","j":"../../../../../../tag/exensions/dc-goods/widgets/dc-goods-main/rt/index","k":"/packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main","l":"/packages/async-main/@vant/weapp/dist/toast/index","m":"/packages/async-main/@vant/weapp/dist/notify/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","d":"_","e":"_","k":"_","l":"_","m":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.wxml'] = [$gwx55, './packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.wxml'];else __wxAppCode__['packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.wxml'] = $gwx55( './packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.wxml' );
		__wxAppCode__['packages/goods-list/all/index.json'] = {"navigationBarTitleText":"","navigationStyle":"custom","usingComponents":{"a":"/packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index","b":"/packages/async-main/@vant/weapp/dist/toast/index","c":"/packages/async-main/@vant/weapp/dist/dialog/index","d":"./../../async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main","e":"./../../async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main","f":"./../../async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget","g":"./../rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase","h":"/ext-tee-wsc-dc/extensions/page-style/rt/Main","i":"./../../async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main","j":"./../rt/wsc-tee-salesman-salesman-share-block-local/rt/Main","k":"./../../async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main","l":"./../../async-tee/@y-open/vt/dist/toast/index","m":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_","d":"_","e":"_","f":"_","i":"_","k":"_","l":"_","m":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/all/index.wxml'] = [$gwx55, './packages/goods-list/all/index.wxml'];else __wxAppCode__['packages/goods-list/all/index.wxml'] = $gwx55( './packages/goods-list/all/index.wxml' );
		__wxAppCode__['packages/goods-list/common/components/theme-view/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/common/components/theme-view/index.wxml'] = [$gwx55, './packages/goods-list/common/components/theme-view/index.wxml'];else __wxAppCode__['packages/goods-list/common/components/theme-view/index.wxml'] = $gwx55( './packages/goods-list/common/components/theme-view/index.wxml' );
		__wxAppCode__['packages/goods-list/components/external-sku/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/components/feature-sku/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/external-sku/index.wxml'] = [$gwx55, './packages/goods-list/components/external-sku/index.wxml'];else __wxAppCode__['packages/goods-list/components/external-sku/index.wxml'] = $gwx55( './packages/goods-list/components/external-sku/index.wxml' );
		__wxAppCode__['packages/goods-list/components/filter-bar/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/@vant/weapp/dist/icon/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/filter-bar/index.wxml'] = [$gwx55, './packages/goods-list/components/filter-bar/index.wxml'];else __wxAppCode__['packages/goods-list/components/filter-bar/index.wxml'] = $gwx55( './packages/goods-list/components/filter-bar/index.wxml' );
		__wxAppCode__['packages/goods-list/components/recommend/components/ump-tags/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/tag/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/recommend/components/ump-tags/index.wxml'] = [$gwx55, './packages/goods-list/components/recommend/components/ump-tags/index.wxml'];else __wxAppCode__['packages/goods-list/components/recommend/components/ump-tags/index.wxml'] = $gwx55( './packages/goods-list/components/recommend/components/ump-tags/index.wxml' );
		__wxAppCode__['packages/goods-list/components/recommend/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-usecenter/components/showcase/title/index","b":"../../../async-minor/components/showcase/captain-components/recommend/index","c":"../../../async-main/components/feature-sku/index","d":"./components/ump-tags/index","e":"../../../async-minor/components/showcase/captain-components/list/index","_":"../../../../components/_/index"},"componentGenerics":{"goods-item-corner-mark":true},"componentPlaceholder":{"a":"_","b":"_","c":"_","e":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/recommend/index.wxml'] = [$gwx55, './packages/goods-list/components/recommend/index.wxml'];else __wxAppCode__['packages/goods-list/components/recommend/index.wxml'] = $gwx55( './packages/goods-list/components/recommend/index.wxml' );
		__wxAppCode__['packages/goods-list/components/share-floating/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/@vant/weapp/dist/overlay/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/share-floating/index.wxml'] = [$gwx55, './packages/goods-list/components/share-floating/index.wxml'];else __wxAppCode__['packages/goods-list/components/share-floating/index.wxml'] = $gwx55( './packages/goods-list/components/share-floating/index.wxml' );
		__wxAppCode__['packages/goods-list/components/share-tab/index.json'] = {"component":true,"usingComponents":{"a":"../../../async-main/@vant/weapp/dist/icon/index","_":"../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/share-tab/index.wxml'] = [$gwx55, './packages/goods-list/components/share-tab/index.wxml'];else __wxAppCode__['packages/goods-list/components/share-tab/index.wxml'] = $gwx55( './packages/goods-list/components/share-tab/index.wxml' );
		__wxAppCode__['packages/goods-list/components/ump/coupon/actions/button/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/actions/button/index.wxml'] = [$gwx55, './packages/goods-list/components/ump/coupon/actions/button/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/actions/button/index.wxml'] = $gwx55( './packages/goods-list/components/ump/coupon/actions/button/index.wxml' );
		__wxAppCode__['packages/goods-list/components/ump/coupon/actions/checkbox/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-main/@vant/weapp/dist/checkbox/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/actions/checkbox/index.wxml'] = [$gwx55, './packages/goods-list/components/ump/coupon/actions/checkbox/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/actions/checkbox/index.wxml'] = $gwx55( './packages/goods-list/components/ump/coupon/actions/checkbox/index.wxml' );
		__wxAppCode__['packages/goods-list/components/ump/coupon/actions/stamp/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/actions/stamp/index.wxml'] = [$gwx55, './packages/goods-list/components/ump/coupon/actions/stamp/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/actions/stamp/index.wxml'] = $gwx55( './packages/goods-list/components/ump/coupon/actions/stamp/index.wxml' );
		__wxAppCode__['packages/goods-list/components/ump/coupon/actions/status/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/actions/status/index.wxml'] = [$gwx55, './packages/goods-list/components/ump/coupon/actions/status/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/actions/status/index.wxml'] = $gwx55( './packages/goods-list/components/ump/coupon/actions/status/index.wxml' );
		__wxAppCode__['packages/goods-list/components/ump/coupon/content/content-body/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/content/content-body/index.wxml'] = [$gwx55, './packages/goods-list/components/ump/coupon/content/content-body/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/content/content-body/index.wxml'] = $gwx55( './packages/goods-list/components/ump/coupon/content/content-body/index.wxml' );
		__wxAppCode__['packages/goods-list/components/ump/coupon/content/content-box/index.json'] = {"component":true,"usingComponents":{"a":"../content-body/index","b":"../../description/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/content/content-box/index.wxml'] = [$gwx55, './packages/goods-list/components/ump/coupon/content/content-box/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/content/content-box/index.wxml'] = $gwx55( './packages/goods-list/components/ump/coupon/content/content-box/index.wxml' );
		__wxAppCode__['packages/goods-list/components/ump/coupon/coupon-box/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/coupon-box/index.wxml'] = [$gwx55, './packages/goods-list/components/ump/coupon/coupon-box/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/coupon-box/index.wxml'] = $gwx55( './packages/goods-list/components/ump/coupon/coupon-box/index.wxml' );
		__wxAppCode__['packages/goods-list/components/ump/coupon/description/index.json'] = {"component":true,"usingComponents":{"a":"../../../../@vant/weapp/dist/count-down/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/description/index.wxml'] = [$gwx55, './packages/goods-list/components/ump/coupon/description/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/description/index.wxml'] = $gwx55( './packages/goods-list/components/ump/coupon/description/index.wxml' );
		__wxAppCode__['packages/goods-list/components/ump/coupon/discount-info/discount-body/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/discount-info/discount-body/index.wxml'] = [$gwx55, './packages/goods-list/components/ump/coupon/discount-info/discount-body/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/discount-info/discount-body/index.wxml'] = $gwx55( './packages/goods-list/components/ump/coupon/discount-info/discount-body/index.wxml' );
		__wxAppCode__['packages/goods-list/components/ump/coupon/discount-info/discount-box/index.json'] = {"component":true,"usingComponents":{"a":"../discount-body/index","b":"../../description/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/discount-info/discount-box/index.wxml'] = [$gwx55, './packages/goods-list/components/ump/coupon/discount-info/discount-box/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/discount-info/discount-box/index.wxml'] = $gwx55( './packages/goods-list/components/ump/coupon/discount-info/discount-box/index.wxml' );
		__wxAppCode__['packages/goods-list/components/ump/coupon/index.json'] = {"component":true,"usingComponents":{"a":"./coupon-box/index","b":"./discount-info/discount-box/index","c":"./actions/stamp/index","d":"./content/content-box/index","e":"./actions/button/index","f":"./actions/checkbox/index","g":"./actions/status/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/components/ump/coupon/index.wxml'] = [$gwx55, './packages/goods-list/components/ump/coupon/index.wxml'];else __wxAppCode__['packages/goods-list/components/ump/coupon/index.wxml'] = $gwx55( './packages/goods-list/components/ump/coupon/index.wxml' );
		__wxAppCode__['packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/dc/goods/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.wxml'] = [$gwx55, './packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.wxml'];else __wxAppCode__['packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.wxml'] = $gwx55( './packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.wxml' );
		__wxAppCode__['packages/goods-list/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.wxml'] = [$gwx55, './packages/goods-list/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-list/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.wxml'] = $gwx55( './packages/goods-list/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.wxml' );
		__wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.wxml'] = [$gwx55, './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.wxml'];else __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.wxml'] = $gwx55( './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.wxml' );
		__wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/captain/layout/layout","b":"/@y/dt/src/captain/layout/layout-item","c":"/@y/dt/src/captain/item-card/index","d":"/@y-open/vt/dist/list/index","e":"./components/ump-tags/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.wxml'] = [$gwx55, './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.wxml'];else __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.wxml'] = $gwx55( './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.wxml' );
		__wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/packages/async-tee/@y-open/vt/native/weapp/loading/index/index","c":"./../goods-recommend/index","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.wxml'] = [$gwx55, './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.wxml'];else __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.wxml'] = $gwx55( './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.wxml' );
		__wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/icon/index","c":"./../components/goods-showcase-item/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.wxml'] = [$gwx55, './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.wxml'];else __wxAppCode__['packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.wxml'] = $gwx55( './packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.wxml' );
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.wxml'] = [$gwx55, './packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.wxml'] = $gwx55( './packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.wxml' );
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../../components/ump/coupon/index","b":"../../../../../../../@vant/weapp/dist/count-down/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","d":"/packages/async-main/components/account/user-authorize/index","e":"../../../../../../../common/components/theme-view/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.wxml'] = [$gwx55, './packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.wxml'] = $gwx55( './packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.wxml' );
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../../@vant/weapp/dist/count-down/index","b":"../../../../../../../common/components/theme-view/index","c":"/packages/async-main/components/account/user-authorize/index","d":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"c":"_","d":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.wxml'] = [$gwx55, './packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.wxml'] = $gwx55( './packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.wxml' );
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.json'] = {"component":true,"usingComponents":{"a":"./components/expansion/index","b":"./components/putaway/index","c":"/packages/async-main/@vant/weapp/dist/toast/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.wxml'] = [$gwx55, './packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.wxml'] = $gwx55( './packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.wxml' );
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.json'] = {"navigationBarTitleText":"商品搜索","usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.wxml'] = [$gwx55, './packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.wxml'] = $gwx55( './packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.wxml' );
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.json'] = {"navigationBarTitleText":"商品搜索","usingComponents":{"a":"../../../../../../components/recommend/index","b":"/packages/async-main/components/account/inject-protocol/index","c":"/pages/common/page-container/components/icon-nav/index","d":"/packages/async-minor/components/bi-list-icon/index","e":"../../../components/search-coupons/index","f":"/packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main","g":"/packages/async-main/@vant/weapp/dist/toast/index","h":"/packages/async-main/@vant/weapp/dist/notify/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_","d":"_","f":"_","g":"_","h":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.wxml'] = [$gwx55, './packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.wxml'] = $gwx55( './packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.wxml' );
		__wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.json'] = {"navigationBarTitleText":"商品搜索","usingComponents":{"a":"../../../components/keys-map/index","b":"../../../../../../@vant/weapp/dist/sticky/index","c":"../../../../../../tag/exensions/filter-bar/widgets/filter-bar-main/rt/index","d":"../../../../../../tag/exensions/dc-goods/widgets/dc-goods-main/rt/index","e":"../../../../../../@vant/weapp/dist/search/index","f":"/packages/async-main/@vant/weapp/dist/icon/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"f":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.wxml'] = [$gwx55, './packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.wxml'] = $gwx55( './packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.wxml' );
		__wxAppCode__['packages/goods-list/search-result/index.json'] = {"navigationBarTitleText":"商品搜索","usingComponents":{"a":"/packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index","b":"/packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index","c":"/packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index","d":"/packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index","e":"/packages/async-main/@vant/weapp/dist/toast/index","f":"/packages/async-main/@vant/weapp/dist/dialog/index","g":"./../../async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget","h":"./../rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase","i":"/ext-tee-wsc-dc/extensions/page-style/rt/Main","j":"./../../async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main","k":"./../rt/wsc-tee-salesman-salesman-share-block-local/rt/Main","l":"./../../async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main","m":"./../../async-tee/@y-open/vt/dist/toast/index","n":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"e":"_","f":"_","g":"_","j":"_","l":"_","m":"_","n":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/search-result/index.wxml'] = [$gwx55, './packages/goods-list/search-result/index.wxml'];else __wxAppCode__['packages/goods-list/search-result/index.wxml'] = $gwx55( './packages/goods-list/search-result/index.wxml' );
		__wxAppCode__['packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml'] = [$gwx55, './packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml'] = $gwx55( './packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.wxml' );
		__wxAppCode__['packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../components/filter-bar/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml'] = [$gwx55, './packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml'] = $gwx55( './packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml' );
		__wxAppCode__['packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../@vant/weapp/dist/sticky/index","b":"../../../../../../@vant/weapp/dist/tag/index","c":"/packages/async-main/@vant/weapp/dist/icon/index","d":"../../../../../../@vant/weapp/dist/tab/index","e":"../../../../../../@vant/weapp/dist/tabs/index","f":"../../../../../../@vant/weapp/dist/dropdown-menu/index","g":"../../../../../../@vant/weapp/dist/dropdown-item/index","h":"/packages/async-main/components/account/inject-protocol/index","i":"/pages/common/page-container/components/icon-nav/index","j":"/packages/async-minor/components/bi-list-icon/index","k":"/packages/async-minor/components/shop-pop-manager/index","l":"../../../../search-bar/widgets/search-bar-main/rt/index","m":"../../../../filter-bar/widgets/filter-bar-main/rt/index","n":"../../../../share-tab/widgets/share-tab-main/rt/index","o":"../../../../dc-goods/widgets/dc-goods-main/rt/index","p":"../../../../shop-block/widgets/shop-block-main/rt/index","q":"/packages/goods-main/rt/wsc-tee-statcenter-cps-recommend-goods-local/rt/Main","r":"/packages/async-feature-ext/rt/ext-tee-wsc-goods-biz-sku-manage-local/rt/Main","s":"/packages/async-main/@vant/weapp/dist/toast/index","t":"/packages/async-main/@vant/weapp/dist/notify/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"c":"_","h":"_","j":"_","k":"_","q":"_","r":"_","s":"_","t":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.wxml'] = [$gwx55, './packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.wxml'] = $gwx55( './packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.wxml' );
		__wxAppCode__['packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-usecenter/components/showcase/search/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.wxml'] = [$gwx55, './packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.wxml'] = $gwx55( './packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.wxml' );
		__wxAppCode__['packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../components/share-floating/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.wxml'] = [$gwx55, './packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.wxml'] = $gwx55( './packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.wxml' );
		__wxAppCode__['packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.json'] = {"component":true,"usingComponents":{"a":"../../../../../../components/share-tab/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.wxml'] = [$gwx55, './packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.wxml'] = $gwx55( './packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.wxml' );
		__wxAppCode__['packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.json'] = {"component":true,"usingComponents":{"a":"/pages/common/page-container/components/shop/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.wxml'] = [$gwx55, './packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.wxml'] = $gwx55( './packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.wxml' );
		__wxAppCode__['packages/goods-list/tag/index.json'] = {"navigationBarTitleText":"","navigationStyle":"custom","usingComponents":{"a":"/packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index","b":"/packages/async-main/@vant/weapp/dist/toast/index","c":"/packages/async-main/@vant/weapp/dist/dialog/index","d":"./../../async-feature-ext/rt/wsc-tee-shop-footer-local/rt/Main","e":"./../../async-feature-ext/rt/wsc-tee-dc-floating-nav-local/rt/Main","f":"./../../async-feature-ext/rt/wsc-tee-salesman-salesman-cube-block-local/widgets/rt/Widget","g":"./../rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase","h":"/ext-tee-wsc-dc/extensions/page-style/rt/Main","i":"./../../async-feature-ext/rt/wsc-tee-dc-feature-user-authorize-popup-local/rt/Main","j":"./../rt/wsc-tee-salesman-salesman-share-block-local/rt/Main","k":"./../../async-feature-ext/rt/wsc-tee-dc-jump-link-local/rt/Main","l":"./../../async-tee/@y-open/vt/dist/toast/index","m":"./../../async-tee/@y-open/vt/dist/dialog/index","_":"../../../components/_/index"},"componentPlaceholder":{"b":"_","c":"_","d":"_","e":"_","f":"_","i":"_","k":"_","l":"_","m":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/index.wxml'] = [$gwx55, './packages/goods-list/tag/index.wxml'];else __wxAppCode__['packages/goods-list/tag/index.wxml'] = $gwx55( './packages/goods-list/tag/index.wxml' );
	
	define("packages/goods-list/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[29],exports.modules={"+w1b":function(e,t,a){a.d(t,"a",function(){return i});var o=a("JnEW"),s=a.n(o);class i{}i.widgets={Main:s.a}},"4U5+":function(e,t,a){a.d(t,"a",function(){return o});var o={tagTextColor:"#ee0a24",tagBgColor:"#ffe2e6"}},"73P+":function(e,t,a){a.d(t,"b",function(){return l}),a.d(t,"a",function(){return c});var o=a("Fcif"),s=a("OK7I"),i=a.n(s),r=a("w2Y9"),n=a.n(r);i()(8);function l(e){return e.map(e=>{var t={alias:e.alias,type:"card",layout:"vertical",theme:"theme",corner:"circle",align:"left",imgOpt:{corner:"circle",src:e.imageUrl},priceOpt:{price:e.price,tagGap:2},useTagsSlot:!0};return Object(o.a)({},e,{card:t})})}function c(e){var{list:t=[],curLength:a=0,bannerOpt:s,recommendName:i}=e;return t.map((e,t)=>{var r=function(e){var{loggerSpm:t,componentIndex:a,index:o,pageRandomNumber:s}=e;return t+"~recService."+(a+1)+"~"+o+"~"+s}(Object(o.a)({index:a+t+1},s)),{itemType:l,algs:c}=e,d={item_id:e.id,item_type:l||"goods",banner_id:r,alg:c,g_kdt_id:e.kdtId,recommend_name:i},h=n.a.add(e.url,{banner_id:r,alg:c});return Object(o.a)({},e,{type:l,bannerId:r,isExtra:"goods"!==l,url:h,loggerParams:d,originPrice:e.origin})})}},BIHN:function(e,t,a){var o=a("Fcif"),s=(a("uky+"),a("esrA")),i="@wsc-shop/search-result-page-setup",r="@wsc-tee-salesman/salesman-cube-block",n="@wsc-tee-statcenter/goods-showcase-block",l="@wsc-tee-decorate/feature-user-authorize-popup",c="@wsc-tee-salesman/salesman-share-block",d=Object(s.a)({a:{p:[{routes:["/packages/goods-list/search-result/index"],containers:[{contentType:"container",contents:[{contentType:"module",contents:[{moduleId:"b27-1",name:"SearchResultTop"}]},{contentType:"module",blockName:"empty-block",contents:[{moduleId:"b27-1",name:"EmptyBlock"}]},{contentType:"module",contents:[{moduleId:"b27-1",name:"SearchResultBottom"},"b27-6","b27-8","b27-0","b27-10","b27-11","b27-12"]},{contentType:"module",blockName:"share-floating-main",contents:[{moduleId:"b27-13",name:"ShareFloatingMain"}]}]}],modules:["b27-2","b27-3","b27-4","b27-5","b27-7","b27-9","b27-14"]}]},m:[["b27-0","@ext-tee-wsc-decorate/page-style",{d:{themeIcon:"b27-7",themeCSS:"b27-7"}},{stage:"pre"}],["b27-1",i,{d:{themeCSS:"b27-7"},w:{FilterBar:["b27-4","FilterBarMain"],DcGoods:["b27-5","DcGoodsMain"],featureSku:["b27-9","Main"]}}],["b27-2","@wsc-shop/share-tab",{d:{showTab:"b27-1",navBarTitle:"b27-1",canShowNavBar:"b27-1",listQuery:"b27-1",totalAlias:"b27-1"}},{properties:{shareFrom:4}}],["b27-3","@wsc-shop/search-bar",null],["b27-4","@wsc-shop/filter-bar",{d:{filters:"b27-1",themeClass:"b27-1"},p:{handleFilterChange:[["b27-1"]],handleChangeLayoutType:[["b27-1"]]}}],["b27-5","@wsc-shop/dc-goods",{d:{goodsOpt:"b27-1",uuid:"b27-1"},p:{handleItemClick:[["b27-1"]],showcaseHandleGoodsBuy:[["b27-1"]],handleChangeLayoutType:[["b27-1"]]}},{properties:{pageType:"SERACH_RANTA_CONFIG"}}],["b27-6",r,{d:{shopBaseInfo:"b27-1"}},{properties:{needBindRelation:!1,showGoodsDetail:!1}}],["b27-7","@ext-tee-wsc-decorate/theme-color",null],["b27-8",n,null],["b27-9","@ext-tee-wsc-goods/biz-sku-manage",{e:{"sku:show":[["b27-1","featureSku:show"]]}}],["b27-10",l,null],["b27-11",c,{d:{kdtId:"@wsc-tee-shop/shop-core~NzurILNk"}},{properties:{sst:9},stage:"pre"}],["b27-12","@wsc-tee-decorate/jump-link",null],["b27-13","@wsc-shop/share-floating",null],["b27-14","@wsc-tee-decorate/dc-goods-tee",null]],e:[["@ext-tee-wsc-decorate/page-style",{d:"pageStyleCSS;2;pageStyleConfig;2;themeIcon;4;themeCSS;4;appStyleConfig;4"}],[i,{d:"cpsConfigKey;2;kdtId;2;shopMetaInfo;2;shopBaseInfo;2;shopBlockInfo;2;showTab;2;navBarTitle;2;canShowNavBar;2;listQuery;2;totalAlias;2;showShareFloating;2;filters;2;themeClass;2;goodsOpt;2;uuid;2;goods_detail;2;listType;2;searchText;2;slg;2;pageBgColor;2;themeTagObj;2;themeCSS;4;themeTag;4",e:"featureSku:show",w:"SearchResultTop;SearchResultBottom;EmptyBlock",wc:"FilterBar;DcGoods;ShopPopManager;ShopBlock;featureSku",p:"handleItemClick;showcaseHandleGoodsBuy;handleFilterChange;handleChangeLayoutType;handleItemImageLoaded",li:"beforePageCreate;beforePageMount;onPageShow;onPullDownRefresh;onReachBottom;onShareAppMessage;onPageScroll"},{framework:"weapp"}],["@wsc-shop/share-tab",{d:"showTab;6;navBarTitle;6;canShowNavBar;6;listQuery;6;totalAlias;6",w:"ShareTabMain",li:""},{framework:"weapp"}],["@wsc-shop/search-bar",{w:"SearchBarMain",li:""},{framework:"weapp"}],["@wsc-shop/filter-bar",{d:"filters;6;themeClass;6;goodsOpt;6",w:"FilterBarMain",wc:"ThemeIcon",pi:"handleFilterChange;handleChangeLayoutType",li:""},{framework:"weapp"}],["@wsc-shop/dc-goods",{d:"goodsOpt;6;uuid;6",w:"DcGoodsMain",pi:"handleItemClick;showcaseHandleGoodsBuy;handleChangeLayoutType;handleItemImageLoaded",cc:"GoodsTee",li:""},{framework:"weapp"}],[r,{d:"salesmanShareData;0;shareInfo;6;goodsPriceInfo;6;currentActivity;4;goodsBaseInfo;4;goodsSkuData;4;shopBaseInfo;4;themeVars;4;customOptionListConfig;4;offlineId;4;isGuideNeedPkgShareUrl;4",e:"share:query;share:optionMenu;salesman:popup:close;salesman:popup:show",el:"floating:nav:update:position",w:"Widget;CubeHeader;CubeTabContainer;CubeTabPoster;CubeTabPromote;AssistantPop;CubeFooter;MainFrame;NewBeginPop;PosterPop;PromoteTip;ShareMask;TaxSignPop",wc:"CubeHeader;CubeTabContainer;CubeTabPoster;CubeTabPromote;UserAuthorize",lc:"checkIsHalfScreen;getUserInfo",p:"setShareInfo",pi:"createOrUpdateIndependentIcon;beforeGenerateSalesmanGoodsPosterEvent;getFeatureAlias;getCurrentPageType;getSharePath",li:"beforePageMount"}],["@ext-tee-wsc-decorate/theme-color",{d:"themeCSS;2;themeColors;2;themeType;2;themeTag;2;themeIcon;2;themeRadius;2;shopStyleSettings;2;kdtId;4",l:"hexToRgb",p:"updateAppStyle"}],[n,{d:"openFloatGoods;2;themeVars;4;kdtId;4;buyerId;4;offlineId;4;shopMetaInfo;4;hasGoodsShowcase;4",el:"goods:showcase",w:"GoodsShowcase"}],["@ext-tee-wsc-goods/biz-sku-manage",{d:"goodsAttributes;2;goodsCombineInfoBizSku;0;offlineId;4;themeVars;4;containerStyle;6;multistore;6;kdtId;6;shopConfig;6;pointsConfig;6;themeTag;6",e:"sku:preview;sku:hide",el:"sku:show;sku:addCart",w:"Main",pi:"sku:beforeAddCartAsync;sku:beforeBuyAsync;sku:afterBuyAsync"}],[l,{}],[c,{d:"kdtId;4",e:"share:query",p:"setShareInfo"}],["@wsc-tee-decorate/jump-link",{l:"jumpToLink",p:"jumpToLink"}],["@wsc-shop/share-floating",{d:"showShareFloating;6;listQuery;6;totalAlias;6",w:"ShareFloatingMain",li:""},{framework:"weapp"}],["@wsc-tee-decorate/dc-goods-tee",{d:"kdtId;4",c:"GoodsTee"}]],f:"weapp"}),h=a("9ZMt"),p=a("rLrQ"),u=a("DXKY"),g=a("VmHG"),m=a("hHpg"),b=a("vf+9"),f=a("HmQ/"),w=a("AqAW"),S=a("Mqpn"),y=a("cH+H"),O=a("TioH"),T=a("hTAu"),I={type:!1},v=a("R18q"),k=a("yUw6"),C=a("QFAZ"),_=a("oNZJ"),x=a("jHjV"),P=getApp(),B=1,L=0,A=null,M=a("iMae"),j=a("d9dF"),G=a("N49k"),N=a("ORrb"),R=a("NV8i"),F=a("GuU7"),D=a("C7Yh"),U=a("Kjyx"),E=a("qwv7"),H=a("+w1b"),V=a("/pw/"),q=a("dHkL"),z={config:d,builtinBundle:{"@ext-tee-wsc-decorate/page-style":p.a,"@wsc-shop/search-result-page-setup":class{constructor(e){var{ctx:t}=e;this.store=Object(g.a)({state:()=>({page:1,themeClass:P.themeClass,loading:!1,needLoadMore:!1,exhibitionTag:!1,inputValue:"",keyword:"",type:"",focused:!1,isLimitSold:!1,limitSoldNum:0,filters:[{title:"综合",value:""},{title:"上新",value:"createdTime"}],orderBy:"",order:"",isEmpty:!1,hotSearchKeys:[],isShowProducts:!0,searchHistory:[],readyFocused:!1,fetchListByHotSearch:!0,isSupportGoodsRecommend:!1,recommendHasData:!0,showRecommend:!1,layoutConfig:{textStyleType:2,borderRadiusType:2,showCornerMark:!1},shareImgUrl:"",uuid:"",slgStatus:!0,slg:"",hot:"",salesman:{},goodsOpt:_.k,design:[],showShareFloating:!1,listQuery:{},totalAlias:[],__query__:"",route:""}),actions:{setVal(e){Object.entries(e).forEach(e=>{var[t,a]=e;Object(x.a)(this,t,a)})},fetchProductList(){var{order:e,loading:t,fetchListByHotSearch:a,hotSearchKeys:s,type:i,orderBy:r,exhibitionTag:n}=this,{page:l,keyword:c}=this;if(!t){a&&!c&&s.length&&(c=s[0],this.setVal({keyword:c,inputValue:c,fetchListByHotSearch:!1})),wx.showToast({title:"加载中",icon:"loading"}),this.setVal({loading:!0,"goodsOpt.loading":!0,isEmpty:!1});var d=Object(k.b)({exhibitionTag:n,type:i,keyword:c,extra:e?{order:e}:{}});P.request({path:"/wscshop/showcase/goods_search/goods.json",method:"GET",query:Object(o.a)({},d,{page:l,order_by:r}),cacheConfig:{forceUpdate:!1,expire:60}}).then(e=>{var t,a,s=1===l?[]:this.goodsOpt.items,i=e.map(e=>e.alias),n=1!==l||(e||[]).length>=20,{isLimitSold:h,limitSoldNum:p}=this,{page:u,needLoadMore:g,isEmpty:m,list:b}=Object(C.a)(e,{page:l,pageSize:d.page_size,isLimitSold:h,limitSoldNum:p,currentList:s,spmType:"search",pageType:"search",layout:3,isUmpInfoShow:!1,needFormatPrice:!1,soldOutGoodsImg:this.soldOutGoodsImg}),f=this.totalAlias.concat(i),w=(null==(t=b[0])||null==(a=t.extraInfo)?void 0:a.slg)||"0",S=m||!g;A.triggerLogger(w,"search"),A.getSalesmanCard(b),wx.hideToast();var y=s.concat(b);this.setVal({loading:!1,isShowProducts:!0,needLoadMore:g,isEmpty:m,page:u,"goodsOpt.loading":!1,showRecommend:S,slg:w,showShareFloating:n,listQuery:Object(o.a)({},d,{page:l,order_by:r}),totalAlias:f,"goodsOpt.items":y}),P.logger.log({et:"callback",ei:"search_callback",en:"搜索反馈",params:{status:e.length>0?B:L,words:c,goods_id:e.map(e=>{var t;return null==e||null==(t=e.actionOpt)?void 0:t.id})}}),A.setGoodsViewLog(b,"search")}).catch(e=>{wx.hideToast(),this.slgStatus&&w.a.trigger("goodsTag:loaded",{slg:"0"}),this.setVal({loading:!1,"goodsOpt.loading":!1,isShowProducts:!0,showRecommend:!0,slgStatus:!1}),Object(m.a)(e.msg||"没有找到商品哦～")})}},handleItemClick(e){A.handleItemClick(e)},showcaseHandleGoodsBuy(e){A.showcaseHandleGoodsBuy(e)},handleFilterChange(e){A.handleFilterChange(e)},handleItemImageLoaded(e){var t;void 0===e&&(e={});var a,{index:o,parentIndex:s}=null==(t=e.detail)?void 0:t.payload;0===o&&0===s&&(null==(a=v.a.mark)||null==a.log||a.log({tag:"search-result",scene:["route"]}))},handleRootTap(e){A.handleRootTap(e)},setGoodsViewLog(e,t){A.setGoodsViewLog(e,t)}}}),t.store=this.store,A=this,this.ctx=t,Object.assign(this,Object(g.d)(this,["themeClass","needLoadMore","keyword","filters","searchHistory","readyFocused","shareImgUrl","uuid","slgStatus","slg","salesman","goodsOpt","listQuery","totalAlias","listType","hot","__query__","route"],{setSelf:!0}),Object(g.b)(this,["setVal","fetchProductList","handleItemImageLoaded"]),b.a,S.a,y.a,f.a,O.a),this.ctx.data.shopBlockInfo={showServiceDue:!1,showStoreSwitch:!1,showShopStatus:!1,switchPageOptions:{},buyerAddress:"",isRetailShelf:!1,navigationbarConfigData:{}},this.store.watch("searchText",e=>{this.ctx.data.searchText=e}),this.store.watch("slg",e=>{this.ctx.data.slg=e}),this.ctx.watch("themeTag",e=>{this.ctx.data.themeTagObj=e}),this.store.watch("showShareFloating",e=>{this.ctx.data.showShareFloating=e})}beforePageCreate(){this.commonBeforePageCreate()}beforePageMount(e){this.filterBarOnLoad(),this.skuOnLoad(),this.commonOnLoad(),this.setVal({exhibitionTag:I.type,__query__:e.query,route:e.route}),P.checkReLaunchShopSelect(),e.query.q?(this.setVal({keyword:decodeURIComponent(e.query.q),inputValue:decodeURIComponent(e.query.q),isShowProducts:!0,type:e.query.type,hot:e.query.hot}),this.fetchProductList()):this.setVal({readyFocused:!0,isShowProducts:!1});try{if(e.query.hot){var t=JSON.parse(decodeURIComponent(e.query.hot));this.setVal({hotSearchKeys:t})}}catch(e){}var a=wx.getStorageSync("search-history");a&&this.setVal({searchHistory:a}),this.getUUid(),this.fetchGoodsRecommend(),this.readyFocused&&this.setVal({focused:!0})}onPageShow(){this.commondOnShow()}onPageHide(){this.commonOnHide()}pageDestroyed(){this.commonOnUnload()}onReachBottom(){this.needLoadMore?this.fetchProductList():u.a.trigger("float-share:show"+Object(T.a)(this))}fetchGoodsRecommend(){P.request({path:"/wscshop/showcase/goods_search/recommend.json"}).then(e=>{var{goods_recommend_search_result:t="0"}=e;1==+t&&this.setVal({isSupportGoodsRecommend:!0})})}onPageScroll(e){e.scrollTop<=0||u.a.trigger("onPageScroll"+Object(T.a)(this),e)}onShareAppMessage(){var{keyword:e,hot:t}=this,a={path:"/packages/goods-list/search-result/index?q="+e+"&hot="+t};return this.shareImgUrl&&(a.imageUrl=this.shareImgUrl),a}},"@wsc-shop/share-tab":M.a,"@wsc-shop/search-bar":j.a,"@wsc-shop/filter-bar":G.a,"@wsc-shop/dc-goods":N.a,"@wsc-tee-salesman/salesman-cube-block":R.a,"@ext-tee-wsc-decorate/theme-color":F.a,"@wsc-tee-statcenter/goods-showcase-block":D.a,"@ext-tee-wsc-goods/biz-sku-manage":U.a,"@wsc-tee-decorate/feature-user-authorize-popup":E.a,"@wsc-tee-salesman/salesman-share-block":H.a,"@wsc-tee-decorate/jump-link":V.a,"@wsc-shop/share-floating":class{constructor(e){var{ctx:t}=e;this.ctx=t}},"@wsc-tee-decorate/dc-goods-tee":q.a}},Q=h.default.getGlobal("ranta-app-runtime"),W=Q.getPageOptions({rantaOptions:Object(o.a)({page:"/packages/goods-list/search-result/index"},z),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:Q,tee:h.default,usedLifecycles:["beforePageMount","beforePageCreate","onPageShow","onPullDownRefresh","onReachBottom","onShareAppMessage","onPageScroll"]});h.default.page({mixins:[W,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},Ba3d:function(e,t,a){a.d(t,"a",function(){return s});var o=a("US/N");function s(e){return Object(o.default)({method:"GET",path:"/wscstatcenter/recommend/getRecommendResultData.json",data:{params:JSON.stringify(e)},errorMsg:"获取推荐商品错误",withCredentials:!0})}},C7Yh:function(e,t,a){a.d(t,"a",function(){return i});var o=a("P1Ym"),s=a.n(o);class i{constructor(e){this.ctx=e.ctx}}i.widgets={GoodsShowcase:s()}},E69o:function(e,t,a){},EpCc:function(e,t,a){},EzHl:function(e,t,a){var o=a("Fcif"),s=(a("SZc0"),a("esrA")),i="@wsc-shop/goods-list-all-page-setup",r="@wsc-tee-salesman/salesman-cube-block",n="@wsc-tee-statcenter/goods-showcase-block",l="@ext-tee-wsc-im/im-message-contact",c="@wsc-tee-decorate/feature-user-authorize-popup",d="@wsc-tee-salesman/salesman-share-block",h=Object(s.a)({a:{p:[{routes:["/packages/goods-list/all/index"],containers:[{contentType:"container",contents:[{contentType:"module",contents:[{moduleId:"b8-1",name:"GoodsListAllPageSetup"},"b8-11","b8-6","b8-7","b8-9","b8-0","b8-13","b8-14","b8-15"]}]}],modules:["b8-2","b8-3","b8-4","b8-5","b8-8","b8-10","b8-12","b8-16"]}]},m:[["b8-0","@ext-tee-wsc-decorate/page-style",{d:{themeIcon:"b8-8",themeCSS:"b8-8"}},{stage:"pre"}],["b8-1",i,{d:{themeCSS:"b8-8"},w:{SearchBar:["b8-3","SearchBarMain"],FilterBar:["b8-4","FilterBarMain"],ShareTab:["b8-2","ShareTabMain"],DcGoods:["b8-5","DcGoodsMain"],featureSku:["b8-10","Main"]}}],["b8-2","@wsc-shop/share-tab",{d:{showTab:"b8-1",navBarTitle:"b8-1",canShowNavBar:"b8-1",listQuery:"b8-1",totalAlias:"b8-1"}},{properties:{shareFrom:4}}],["b8-3","@wsc-shop/search-bar",null],["b8-4","@wsc-shop/filter-bar",{d:{filters:"b8-1",themeClass:"b8-1"},p:{handleFilterChange:[["b8-1"]],handleChangeLayoutType:[["b8-1"]]}}],["b8-5","@wsc-shop/dc-goods",{d:{goodsOpt:"b8-1",uuid:"b8-1"},p:{handleItemClick:[["b8-1"]],showcaseHandleGoodsBuy:[["b8-1"]],handleChangeLayoutType:[["b8-1"]]}},{properties:{pageType:"ALL_GOODS_CONFIG"}}],["b8-6","@wsc-tee-decorate/floating-nav",{w:{FloatingNavBg:"b8-6"}}],["b8-7",r,{d:{shopBaseInfo:"b8-1"}},{properties:{needBindRelation:!1,showGoodsDetail:!1}}],["b8-8","@ext-tee-wsc-decorate/theme-color",null],["b8-9",n,null],["b8-10","@ext-tee-wsc-goods/biz-sku-manage",{d:{themeVars:"b8-1"},e:{"sku:show":[["b8-1","featureSku:show"]]}}],["b8-11","@wsc-tee-shop/footer",null],["b8-12",l,null],["b8-13",c,null],["b8-14",d,{d:{kdtId:"@wsc-tee-shop/shop-core~NzurILNk"}},{properties:{sst:7},stage:"pre"}],["b8-15","@wsc-tee-decorate/jump-link",null],["b8-16","@wsc-tee-decorate/dc-goods-tee",null]],e:[["@ext-tee-wsc-decorate/page-style",{d:"pageStyleCSS;2;pageStyleConfig;2;themeIcon;4;themeCSS;4;appStyleConfig;4"}],[i,{d:"cpsConfigKey;2;kdtId;2;shopMetaInfo;2;shopBaseInfo;2;shopBlockInfo;2;showTab;2;navBarTitle;2;canShowNavBar;2;listQuery;2;totalAlias;2;filters;2;themeClass;2;goodsOpt;2;uuid;2;goods_detail;2;listType;2;pageBgColor;2;themeVars;2;themeTagObj;2;themeCSS;4;themeTag;4",e:"featureSku:show",w:"GoodsListAllPageSetup",wc:"SearchBar;FilterBar;ShareTab;DcGoods;ShopStatus;ShopTopBar;ShopBlock;featureSku",p:"handleItemClick;showcaseHandleGoodsBuy;handleFilterChange;handleChangeLayoutType;handleItemImageLoaded",li:"beforePageCreate;beforePageMount;onPageShow;onReachBottom;onPullDownRefresh;onShareAppMessage;onPageScroll"},{framework:"weapp"}],["@wsc-shop/share-tab",{d:"showTab;6;navBarTitle;6;canShowNavBar;6;listQuery;6;totalAlias;6",w:"ShareTabMain",li:""},{framework:"weapp"}],["@wsc-shop/search-bar",{w:"SearchBarMain",li:""},{framework:"weapp"}],["@wsc-shop/filter-bar",{d:"filters;6;themeClass;6;goodsOpt;6",w:"FilterBarMain",wc:"ThemeIcon",pi:"handleFilterChange;handleChangeLayoutType",li:""},{framework:"weapp"}],["@wsc-shop/dc-goods",{d:"goodsOpt;6;uuid;6",w:"DcGoodsMain",pi:"handleItemClick;showcaseHandleGoodsBuy;handleChangeLayoutType;handleItemImageLoaded",cc:"GoodsTee",li:""},{framework:"weapp"}],["@wsc-tee-decorate/floating-nav",{d:"hasGoodsShowcase;0;openFloatGoods;4;kdtId;4;shopMetaInfo;4;seActivity;4;shopInfo;6;imSourceDetail;6;alias;6;isShowFloatingNav;4",e:"share:show;goods:showcase;floating:nav:update:position;live:popup:show;floating:nav:wish:show;floating:nav:init",el:"submit:act;wish:state:change",w:"FloatingNavBg;SubItem",wc:"LivePopup;FloatingNavBg;SubItem",lc:"checkIsHalfScreen;checkIsOpenByLiveBag;jumpToLink",p:"createOrUpdateIndependentIcon",cc:"MessageContactButton",li:"onPullDownRefresh;onPageScroll"}],[r,{d:"salesmanShareData;0;shareInfo;6;goodsPriceInfo;6;currentActivity;4;goodsBaseInfo;4;goodsSkuData;4;shopBaseInfo;4;themeVars;4;customOptionListConfig;4;offlineId;4;isGuideNeedPkgShareUrl;4",e:"share:query;share:optionMenu;salesman:popup:close;salesman:popup:show",el:"floating:nav:update:position",w:"Widget;CubeHeader;CubeTabContainer;CubeTabPoster;CubeTabPromote;AssistantPop;CubeFooter;MainFrame;NewBeginPop;PosterPop;PromoteTip;ShareMask;TaxSignPop",wc:"CubeHeader;CubeTabContainer;CubeTabPoster;CubeTabPromote;UserAuthorize",lc:"checkIsHalfScreen;getUserInfo",p:"setShareInfo",pi:"createOrUpdateIndependentIcon;beforeGenerateSalesmanGoodsPosterEvent;getFeatureAlias;getCurrentPageType;getSharePath",li:"beforePageMount"}],["@ext-tee-wsc-decorate/theme-color",{d:"themeCSS;2;themeColors;2;themeType;2;themeTag;2;themeIcon;2;themeRadius;2;shopStyleSettings;2;kdtId;4",l:"hexToRgb",p:"updateAppStyle"}],[n,{d:"openFloatGoods;2;themeVars;4;kdtId;4;buyerId;4;offlineId;4;shopMetaInfo;4;hasGoodsShowcase;4",el:"goods:showcase",w:"GoodsShowcase"}],["@ext-tee-wsc-goods/biz-sku-manage",{d:"goodsAttributes;2;goodsCombineInfoBizSku;0;offlineId;4;themeVars;4;containerStyle;6;multistore;6;kdtId;6;shopConfig;6;pointsConfig;6;themeTag;6",e:"sku:preview;sku:hide",el:"sku:show;sku:addCart",w:"Main",pi:"sku:beforeAddCartAsync;sku:beforeBuyAsync;sku:afterBuyAsync"}],["@wsc-tee-shop/footer",{d:"kdtId;4;buyerId;4;isShowStoreInfo;4;pageBgColor;4;miniprogram;4;pageStyleConfig;4",e:"fullguide:show",w:"Main"}],[l,{d:"contact;4",w:"MessageContact",wc:"UserAuthorize",lc:"getUserInfo",c:"MessageContactButton"}],[c,{}],[d,{d:"kdtId;4",e:"share:query",p:"setShareInfo"}],["@wsc-tee-decorate/jump-link",{l:"jumpToLink",p:"jumpToLink"}],["@wsc-tee-decorate/dc-goods-tee",{d:"kdtId;4",c:"GoodsTee"}]],f:"weapp"}),p=a("9ZMt"),u=a("rLrQ"),g=a("DXKY"),m=a("VmHG"),b=a("hHpg"),f=a("vf+9"),w=a("HmQ/"),S=a("Mqpn"),y=a("TioH"),O=a("cH+H"),T=a("z1RG"),I=a("hTAu"),v=a("R18q"),k=a("yUw6"),C=a("QFAZ"),_=a("oNZJ"),x=a("Sipi"),P=a("jHjV"),B=getApp(),L=null,A=a("iMae"),M=a("d9dF"),j=a("N49k"),G=a("ORrb"),N=a("WlwD"),R=a("NV8i"),F=a("GuU7"),D=a("C7Yh"),U=a("Kjyx"),E=a("qnge"),H=a("2Pst"),V=a("qwv7"),q=a("+w1b"),z=a("/pw/"),Q=a("dHkL"),W={config:h,builtinBundle:{"@ext-tee-wsc-decorate/page-style":u.a,"@wsc-shop/goods-list-all-page-setup":class{constructor(e){var{ctx:t}=e;this.store=Object(m.a)({state:()=>({page:1,themeClass:B.themeClass,loading:!1,needLoadMore:!0,isEmpty:!0,searchConfig:{border_style_color:"#fff",border_style_height:40,border_style_method:"0",color:"#f9f9f9",hot_search_keys:[],hot_search_keys_new:[],position_show_method:"1",position_type:"0",show_search_component:"1",text_align_method:"0",text_color:"#999",type:"search",z_index:121},featureSkuData:null,order:"",orderBy:"algPVD30",listQuery:{},filterBarFixed:!1,filterBarFixedTop:0,filters:[{title:"综合",value:"algPVD30"},{title:"上新",value:"createdTime"}],isLimitSold:!1,limitSoldNum:0,salesman:{},shareImgUrl:"",uuid:"",slgStatus:!0,goodsOpt:_.b,showTab:!1,navBarTitle:"",canShowNavBar:!1,totalAlias:[],id:"",__query__:"",route:""}),actions:{setVal(e){Object.entries(e).forEach(e=>{var[t,a]=e;Object(P.a)(this,t,a)})},fetchProductList(){var{loading:e,orderBy:t,order:a,page:s}=this;if(!e){wx.showToast({title:"加载中",icon:"loading"}),this.setVal({loading:!0,"goodsOpt.loading":!0});var i=Object(k.a)({extra:Object(o.a)({page:s,order_by:t},a?{order:a}:{})});return B.request({path:"/wscshop/weapp/goods/all-goods.json",query:i,method:"GET",cacheConfig:{forceUpdate:!1,expire:60}}).then(e=>{var t,a,{showUmpAmbience:r,list:n}=e,l=1==+s?[]:this.goodsOpt.items,c=n.map(e=>e.alias),d=this.totalAlias.concat(c),h=d.length>=20,{isLimitSold:p,limitSoldNum:u}=this,{listData:g,page:m,needLoadMore:b,isEmpty:f,list:w}=Object(C.a)(n,{page:s,pageSize:i.pageSize,isLimitSold:p,limitSoldNum:u,currentList:l,spmType:"ag",pageType:"goods",layout:1,isUmpInfoShow:!!+r,soldOutGoodsImg:this.soldOutGoodsImg});wx.hideToast();var S=this.goodsOpt.items||[];S=g["goodsOpt.items"]?[...g["goodsOpt.items"]]:S.concat(Object.values(g)),this.setVal(Object(o.a)({page:m,needLoadMore:b,isEmpty:f,loading:!1,"goodsOpt.loading":!1,"goodsOpt.itemCardOpt.type":"two"===this.goodsOpt.layoutOpt.type?_.m[+r]:"list",showTab:h,totalAlias:d,canShowNavBar:!0,listQuery:i},g,{"goodsOpt.items":S})),setTimeout(()=>{v.a.markRendered("fs")},0),L.triggerLogger((null==(t=w[0])||null==(a=t.extraInfo)?void 0:a.slg)||"0","ag"),L.getSalesmanCard(w),L.setGoodsViewLog(w,"allpro")}).catch(e=>{wx.hideToast(),this.setVal({loading:!1,"goodsOpt.loading":!1}),Object(b.a)((null==e?void 0:e.msg)||"没有找到商品哦～"),L.triggerLogger("0","ag")})}},handleItemClick(e){L.handleItemClick(e)},showcaseHandleGoodsBuy(e){L.showcaseHandleGoodsBuy(e)},handleFilterChange(e){L.handleFilterChange(e)},handleItemImageLoaded(e){var t;void 0===e&&(e={});var a=Object(x.b)("list_ab_trace_id");a&&B.logger.log({et:"view",ei:"view_list_goods",en:"列表商品曝光",params:{abTraceId:a}});var o,{index:s,parentIndex:i}=null==(t=e.detail)?void 0:t.payload;0===s&&0===i&&(null==(o=v.a.mark)||null==o.log||o.log({tag:"goods-list",scene:["route"]}))},handleRootTap(e){L.handleRootTap(e)}}}),t.store=this.store,L=this,this.ctx=t,Object.assign(this,Object(m.d)(this,["themeClass","loading","needLoadMore","filters","shareImgUrl","uuid","slgStatus","goodsOpt","showTab","listQuery","navBarTitle","canShowNavBar","totalAlias","__query__","route","id"],{setSelf:!0}),Object(m.b)(this,["setVal","fetchProductList","handleItemImageLoaded"]),f.a,S.a,O.a,w.a,y.a),this.ctx.data.themeVars="padding-bottom: constant(env(safe-area-inset-bottom) + 50px);z-index: 141;",this.ctx.data.shopBlockInfo={showServiceDue:!1,showStoreSwitch:!1,showShopStatus:!1,switchPageOptions:{},buyerAddress:"",isRetailShelf:!1,navigationbarConfigData:{}},this.store.watch("showTab",e=>{this.ctx.data.showTab=e}),this.ctx.watch("themeTag",e=>{this.ctx.data.themeTagObj=e})}beforePageCreate(){this.commonBeforePageCreate()}beforePageMount(e){B.checkReLaunchShopSelect(),this.setVal({id:B.getKdtId(),__query__:e.query,route:e.route}),L.getUUid(),this.filterBarOnLoad(),this.skuOnLoad(),this.fetchProductList(),this.commonOnLoad()}onPageShow(){this.filterBarSticky(),this.commondOnShow()}onPageHide(){this.commonOnHide()}pageDestroyed(){this.commonOnUnload()}onReachBottom(){var{needLoadMore:e,loading:t}=this;e||g.a.trigger("float-share:show"+Object(I.a)(this)),(e||t)&&this.fetchProductList()}onPageScroll(e){e.scrollTop<=0||g.a.trigger("onPageScroll"+Object(I.a)(this),e)}filterBarSticky(){T.a.releaseStickyControl(),T.a.setStickyControlCheckItem("searchTop",121),T.a.setStickyControlSubscribe(this.handelScrollTop,this,"FilterBar")}handelScrollTop(e){var{type:t,stickyTop:a=0}=e;"stickyTop"===t&&this.setVal({filterBarFixedTop:a})}handleTabScroll(e){var{isFixed:t}=e.detail;t&&(T.a.checkStickyControlItem("FilterBar")||(t=!1)),T.a.setStickyControlItem("FilterBar",42,t);var{positionTop:a=0}=T.a.getStickyControlItem("FilterBar")||{};this.setVal({filterBarFixedTop:a,filterBarFixed:t})}onShareAppMessage(){var e={path:"/packages/goods-list/all/index",title:"全部商品"};return this.shareImgUrl&&(e.imageUrl=this.shareImgUrl),e}},"@wsc-shop/share-tab":A.a,"@wsc-shop/search-bar":M.a,"@wsc-shop/filter-bar":j.a,"@wsc-shop/dc-goods":G.a,"@wsc-tee-decorate/floating-nav":N.a,"@wsc-tee-salesman/salesman-cube-block":R.a,"@ext-tee-wsc-decorate/theme-color":F.a,"@wsc-tee-statcenter/goods-showcase-block":D.a,"@ext-tee-wsc-goods/biz-sku-manage":U.a,"@wsc-tee-shop/footer":E.a,"@ext-tee-wsc-im/im-message-contact":H.a,"@wsc-tee-decorate/feature-user-authorize-popup":V.a,"@wsc-tee-salesman/salesman-share-block":q.a,"@wsc-tee-decorate/jump-link":z.a,"@wsc-tee-decorate/dc-goods-tee":Q.a}},K=p.default.getGlobal("ranta-app-runtime"),J=K.getPageOptions({rantaOptions:Object(o.a)({page:"/packages/goods-list/all/index"},W),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:K,tee:p.default,usedLifecycles:["onPullDownRefresh","onPageScroll","beforePageMount","beforePageCreate","onPageShow","onReachBottom","onShareAppMessage"]});p.default.page({mixins:[J,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},GuU7:function(e,t,a){a.d(t,"a",function(){return u});var o=a("US/N"),s=a("9ZMt"),i=a("MLLI"),r=a("50K0"),n=a("F6OL"),l=a("3tyi"),c={general:"#f44","main-bg":"#f44","main-text":"#fff","vice-bg":"#f85","vice-text":"#fff","start-bg":"#ff6060","end-bg":"#f44"};function d(e){return"object"!=typeof e||null==e?"":Object.keys(e).map(t=>"--"+t+": "+e[t]).join(";").concat(";")}var h={themeCSS:d(c),themeColors:c,shopStyleSettings:{}};var p={};class u{constructor(e){var{ctx:t}=e;this.ctx=t,this.isSupportCssVar=function(){var{platform:e}=Object(i.b)();if("ios"!==e)return!0;var{system:t}=s.default.$native.getSystemInfoSync();return Object(n.compareVersions)(t.split(" ")[1],"9.3")>-1}(),this.unwatch=null;var{kdtId:a}=t.data;null!=a&&0!=+a&&this.isSupportCssVar?this.prefetchThemeCSS(a):this.setCtxData(h),this.unwatch=t.watch("kdtId",e=>{!this.isSupportCssVar||"number"!=typeof e&&"string"!=typeof e||0==+e||this.update(e)}),this.ctx.process.define("updateAppStyle",()=>{})}prefetchThemeCSS(e){return r.a.getMiniappPrefetchData("shopStyle").then(t=>{if(!t)return this.fetchThemeCSS(e);this.handleThemeCSS(t)}).catch(()=>this.fetchThemeCSS(e))}pageDestroyed(){this.unwatch()}update(e){if(function(e){return("number"==typeof e||"string"==typeof e)&&null!=p[e]}(e))return this.setCtxData(p[e]);this.isUpdating||(this.isUpdating=!0,this.fetchThemeCSS(e).then(t=>{this.isUpdating=!1,p[e]=t,this.setCtxData(t)}).catch(()=>{this.setCtxData(h),this.isUpdating=!1}))}fetchThemeCSS(e){return function(e){var t=null==e?{}:{kdt_id:e};return Object(o.default)({path:"/wscshop/shop/shop_wide_style.json",query:t})}(e).then(e=>this.handleThemeCSS(e))}handleThemeCSS(e){return e?{themeCSS:e.global_theme_vars||e.globalThemeVars||d(e.colors),themeColors:e.colors,themeType:e.type,themeIcon:e.icon,themeTag:e.tag,themeRadius:e.radius,themeButton:e.button,shopStyleSettings:Object(l.a)(e,["colors","radius","tag","icon","button"])}:{}}setCtxData(e){Object.keys(e).forEach(t=>{this.ctx.data[t]=e[t]})}}u.lambdas={hexToRgb:function(e){var t=0,a=0,o=0,s=e=>parseInt(e,16);if(3===(e=e.slice(1)).length||6===e.length)return 3===e.length?(t=17*s(e[0]),a=17*s(e[1]),o=17*s(e[2])):(t=s(e[1])+16*s(e[0]),a=s(e[3])+16*s(e[2]),o=s(e[5])+16*s(e[4])),[t,a,o]}}},HPig:function(e,t,a){},"HmQ/":function(e,t,a){var o=getApp();t.a={getSalesmanCard(e){if(e.length>0&&!this.shareImgUrl&&e.some(e=>e.salesmanRebatePrice||e.salesmanRebateMaxPrice)){var t=e.map(e=>null==e?void 0:e.imgOpt.src).slice(0,2);o.request({path:"/wscgoodslist/weapp-poster/salesman-card.json",method:"POST",data:{imgList:t}}).then(e=>{this.setVal({shareImgUrl:e.value})})}}}},JDRw:function(e,t,a){a.d(t,"d",function(){return o}),a.d(t,"c",function(){return s}),a.d(t,"a",function(){return i}),a.d(t,"b",function(){return r}),a.d(t,"e",function(){return n}),a.d(t,"f",function(){return l});var o="/wscstatcenter/recommend-showcase-page",s=[{title:"店铺热榜",iconUrl:"https://b.yzcdn.cn/public_files/49c98c9a4b9ee7070cda50774423b65e.png",backgroundImage:"https://b.yzcdn.cn/public_files/9fdadc51e3c57aa73cb2a4d35c5f687b.png",showCornerMark:!0,pathSuffix:"ranking",bizName:"g~hotGoods"},{title:"为你推荐",iconUrl:"https://b.yzcdn.cn/public_files/991bcb683a19c3cdb26fe11fbc5c3c79.png",showCornerMark:!1,pathSuffix:"recommend",bizName:"g~mayLike"},{title:"历史足迹",iconUrl:"https://b.yzcdn.cn/public_files/4a96aeb556b1b55dd5341b35db8df464.png",showCornerMark:!1,pathSuffix:"footmark",bizName:"g~history"}],i={"g~hotGoods":"GoodsShowcaseRanking","g~mayLike":"GoodsShowcaseRecommend","g~history":"GoodsShowcaseFootmark"},r=[1,8,9,3],n={1:[/^\/packages\/home\/dashboard/,/^\/packages\/tee-home|ext-home\/dashboard/],3:[/^\/packages\/home\/feature/,/^\/packages\/tee-home|ext-home\/feature/,/^\/packages\/home\/tab/,/^\/packages\/ext-home\/tab\/(one|two|three)/],8:[/^\/packages\/goods(:?-v\d+)?\//,/^pages\/goods\/detail/],9:[/^\/packages\/shop\/goods\/all/,/^\/packages\/shop\/goods\/group/,/^\/packages\/shop\/goods\/tag-list\/index/]},l={1:[/\/(v2|wscshop)\/(showcase\/)?(homepage|home)/],3:[/\/(v2|wscshop)\/(showcase\/)?feature(?!\/goods\/all)/],8:[/\/(v2|wscshop)\/(showcase\/)?(goods|seckill)(\/adv)?/,/\/wscgoods\/(detail|seckill)/,/\/pay\/wscgoods_order/],9:[/\/wscshop\/(tag|allgoods)/,/\/v2\/(showcase\/)?(tag|allgoods)/,/\/feature\/goods\/all/,/\/wscshop\/showcase\/tag/]}},L2rW:function(e,t,a){var o=a("Fcif"),s=(a("onYG"),a("esrA")),i="@wsc-shop/goods-list-tag-page-setup",r="@wsc-tee-statcenter/cps-recommend-goods",n="@wsc-tee-salesman/salesman-cube-block",l="@wsc-tee-statcenter/goods-showcase-block",c="@ext-tee-wsc-im/im-message-contact",d="@wsc-tee-decorate/feature-user-authorize-popup",h="@wsc-tee-salesman/salesman-share-block",p=Object(s.a)({a:{p:[{routes:["/packages/goods-list/tag/index"],containers:[{contentType:"container",contents:[{contentType:"module",contents:[{moduleId:"b9-1",name:"GoodsListTagPageSetup"},"b9-10","b9-8","b9-9","b9-12","b9-0","b9-15","b9-16","b9-17"]}]}],modules:["b9-2","b9-3","b9-4","b9-5","b9-6","b9-7","b9-11","b9-13","b9-14","b9-18"]}]},m:[["b9-0","@ext-tee-wsc-decorate/page-style",{d:{themeIcon:"b9-11",themeCSS:"b9-11"}},{stage:"pre"}],["b9-1",i,{d:{themeCSS:"b9-11"},w:{CpsRecommendGoods:["b9-7","Main"],SearchBar:["b9-4","SearchBarMain"],FilterBar:["b9-5","FilterBarMain"],ShareTab:["b9-2","ShareTabMain"],DcGoods:["b9-6","DcGoodsMain"],ShopBlock:["b9-3","ShopBlockMain"],featureSku:["b9-13","Main"]}}],["b9-2","@wsc-shop/share-tab",{d:{showTab:"b9-1",navBarTitle:"b9-1",canShowNavBar:"b9-1",listQuery:"b9-1",totalAlias:"b9-1"}},{properties:{shareFrom:3}}],["b9-3","@wsc-shop/shop-block",{d:{shopBlockInfo:"b9-1"}}],["b9-4","@wsc-shop/search-bar",null],["b9-5","@wsc-shop/filter-bar",{d:{filters:"b9-1",themeClass:"b9-1"},p:{handleFilterChange:[["b9-1"]]}}],["b9-6","@wsc-shop/dc-goods",{d:{goodsOpt:"b9-1",uuid:"b9-1"},p:{handleItemClick:[["b9-1"]],showcaseHandleGoodsBuy:[["b9-1"]]}},{properties:{pageType:"TAG_CONFIG"}}],["b9-7",r,null],["b9-8","@wsc-tee-decorate/floating-nav",{w:{FloatingNavBg:"b9-8"}}],["b9-9",n,{d:{shopBaseInfo:"b9-1"}},{properties:{needBindRelation:!1,showGoodsDetail:!1}}],["b9-10","@wsc-tee-shop/footer",null],["b9-11","@ext-tee-wsc-decorate/theme-color",null],["b9-12",l,null],["b9-13","@ext-tee-wsc-goods/biz-sku-manage",{e:{"sku:show":[["b9-1","featureSku:show"]]}},{stage:"normal"}],["b9-14",c,null],["b9-15",d,null],["b9-16",h,{d:{kdtId:"@wsc-tee-shop/shop-core~NzurILNk"}},{properties:{sst:8},stage:"pre"}],["b9-17","@wsc-tee-decorate/jump-link",null],["b9-18","@wsc-tee-decorate/dc-goods-tee",null]],e:[["@ext-tee-wsc-decorate/page-style",{d:"pageStyleCSS;2;pageStyleConfig;2;themeIcon;4;themeCSS;4;appStyleConfig;4"}],[i,{d:"cpsConfigKey;2;kdtId;2;shopMetaInfo;2;shopBaseInfo;2;shopBlockInfo;2;showTab;2;navBarTitle;2;canShowNavBar;2;listQuery;2;totalAlias;2;filters;2;themeClass;2;goodsOpt;2;uuid;2;pageBgColor;2;themeTagObj;2;themeCSS;4;themeTag;4;themeColors;4",e:"featureSku:show",w:"GoodsListTagPageSetup",wc:"CpsRecommendGoods;SearchBar;FilterBar;ShareTab;DcGoods;ShopStatus;ShopTopBar;ShopBlock;featureSku",p:"handleItemClick;showcaseHandleGoodsBuy;handleFilterChange;handleItemImageLoaded;handleChangeLayoutType",li:"beforePageCreate;onPageShow;beforePageMount;onPullDownRefresh;onShareAppMessage;onReachBottom;onPageScroll"},{framework:"weapp"}],["@wsc-shop/share-tab",{d:"showTab;6;navBarTitle;6;canShowNavBar;6;listQuery;6;totalAlias;6",w:"ShareTabMain",li:""},{framework:"weapp"}],["@wsc-shop/shop-block",{d:"shopBlockInfo;6",w:"ShopBlockMain",li:""},{framework:"weapp"}],["@wsc-shop/search-bar",{w:"SearchBarMain",li:""},{framework:"weapp"}],["@wsc-shop/filter-bar",{d:"filters;6;themeClass;6;goodsOpt;6",w:"FilterBarMain",wc:"ThemeIcon",pi:"handleFilterChange;handleChangeLayoutType",li:""},{framework:"weapp"}],["@wsc-shop/dc-goods",{d:"goodsOpt;6;uuid;6",w:"DcGoodsMain",pi:"handleItemClick;showcaseHandleGoodsBuy;handleChangeLayoutType;handleItemImageLoaded",cc:"GoodsTee",li:""},{framework:"weapp"}],[r,{d:"cpsConfigKey;4;kdtId;4;buyerId;4",w:"Main"}],["@wsc-tee-decorate/floating-nav",{d:"hasGoodsShowcase;0;openFloatGoods;4;kdtId;4;shopMetaInfo;4;seActivity;4;shopInfo;6;imSourceDetail;6;alias;6;isShowFloatingNav;4",e:"share:show;goods:showcase;floating:nav:update:position;live:popup:show;floating:nav:wish:show;floating:nav:init",el:"submit:act;wish:state:change",w:"FloatingNavBg;SubItem",wc:"LivePopup;FloatingNavBg;SubItem",lc:"checkIsHalfScreen;checkIsOpenByLiveBag;jumpToLink",p:"createOrUpdateIndependentIcon",cc:"MessageContactButton",li:"onPullDownRefresh;onPageScroll"}],[n,{d:"salesmanShareData;0;shareInfo;6;goodsPriceInfo;6;currentActivity;4;goodsBaseInfo;4;goodsSkuData;4;shopBaseInfo;4;themeVars;4;customOptionListConfig;4;offlineId;4;isGuideNeedPkgShareUrl;4",e:"share:query;share:optionMenu;salesman:popup:close;salesman:popup:show",el:"floating:nav:update:position",w:"Widget;CubeHeader;CubeTabContainer;CubeTabPoster;CubeTabPromote;AssistantPop;CubeFooter;MainFrame;NewBeginPop;PosterPop;PromoteTip;ShareMask;TaxSignPop",wc:"CubeHeader;CubeTabContainer;CubeTabPoster;CubeTabPromote;UserAuthorize",lc:"checkIsHalfScreen;getUserInfo",p:"setShareInfo",pi:"createOrUpdateIndependentIcon;beforeGenerateSalesmanGoodsPosterEvent;getFeatureAlias;getCurrentPageType;getSharePath",li:"beforePageMount"}],["@wsc-tee-shop/footer",{d:"kdtId;4;buyerId;4;isShowStoreInfo;4;pageBgColor;4;miniprogram;4;pageStyleConfig;4",e:"fullguide:show",w:"Main"}],["@ext-tee-wsc-decorate/theme-color",{d:"themeCSS;2;themeColors;2;themeType;2;themeTag;2;themeIcon;2;themeRadius;2;shopStyleSettings;2;kdtId;4",l:"hexToRgb",p:"updateAppStyle"}],[l,{d:"openFloatGoods;2;themeVars;4;kdtId;4;buyerId;4;offlineId;4;shopMetaInfo;4;hasGoodsShowcase;4",el:"goods:showcase",w:"GoodsShowcase"}],["@ext-tee-wsc-goods/biz-sku-manage",{d:"goodsAttributes;2;goodsCombineInfoBizSku;0;offlineId;4;themeVars;4;containerStyle;6;multistore;6;kdtId;6;shopConfig;6;pointsConfig;6;themeTag;6",e:"sku:preview;sku:hide",el:"sku:show;sku:addCart",w:"Main",pi:"sku:beforeAddCartAsync;sku:beforeBuyAsync;sku:afterBuyAsync"}],[c,{d:"contact;4",w:"MessageContact",wc:"UserAuthorize",lc:"getUserInfo",c:"MessageContactButton"}],[d,{}],[h,{d:"kdtId;4",e:"share:query",p:"setShareInfo"}],["@wsc-tee-decorate/jump-link",{l:"jumpToLink",p:"jumpToLink"}],["@wsc-tee-decorate/dc-goods-tee",{d:"kdtId;4",c:"GoodsTee"}]],f:"weapp"}),u=a("9ZMt"),g=a("rLrQ"),m=a("VmHG"),b=a("DXKY"),f=a("hHpg"),w=a("f9/1"),S=a("lRMv"),y=a("AqAW"),O=a("umDW"),T=a("Sd3C"),I=a("Mqpn"),v=a("cH+H"),k=a("HmQ/"),C=a("TioH"),_=a("hTAu"),x=a("2wjL"),P=a("vf+9"),B=a("yUw6"),L=a("QFAZ"),A=a("SxGv"),M=a("oNZJ"),j=a("Sipi"),G=a("R18q"),N=a("jHjV"),R=getApp(),F=1,D=null,U=a("iMae"),E=a("d9dF"),H=a("N49k"),V=a("ORrb"),q=a("7ayS"),z=a("WlwD"),Q=a("NV8i"),W=a("qnge"),K=a("GuU7"),J=a("C7Yh"),Z=a("Kjyx"),Y=a("2Pst"),X=a("qwv7"),$=a("+w1b"),ee=a("/pw/"),te=a("dHkL"),ae={config:p,builtinBundle:{"@ext-tee-wsc-decorate/page-style":g.a,"@wsc-shop/goods-list-tag-page-setup":class{constructor(e){var{ctx:t}=e;this.store=Object(m.a)({state:()=>({page:1,id:"",tagParams:{},layout:0,showUmpAmbience:!1,themeClass:R.themeClass,loading:!1,needLoadMore:!0,showSearchBar:!1,isEmpty:!1,listQuery:{},salesman:{},pageQuery:{},featureSkuData:null,order:"",orderBy:"",hasLoaded:!1,filters:[{title:"综合",value:""},{title:"上新",value:"createdTime"}],isLimitSold:!1,limitSoldNum:0,cpsConfigKey:"cps_goods_recommend_goods_group",shareImgUrl:"",activeName:"",soldOutGoodsImg:"",groupData:[],isAllGroupShow:!1,emptyList:!1,navBarHeight:0,searchConfig:{border_style_color:"#fff",border_style_height:40,border_style_method:"0",color:"#f9f9f9",hot_search_keys:[],hot_search_keys_new:[],position_show_method:"1",position_type:"1",show_search_component:"1",text_align_method:"0",text_color:"#999",type:"search",z_index:121},slgStatus:!0,goodsOpt:M.o,uuid:"",showTab:!1,navBarTitle:"",canShowNavBar:!1,totalAlias:[],stickyHeight:0,shop:R.$store.state.shop,__query__:"",route:""}),actions:{setVal(e){Object.entries(e).forEach(e=>{var[t,a]=e;Object(N.a)(this,t,a)})},fetchGroupPage(e){this.id=R.getKdtId(),wx.showToast({title:"加载中",icon:"loading"}),this.fetchAlias(e).then(e=>{this.setVal({tagAlias:e,page:1,loading:!1,needLoadMore:!0}),this.getTagBaseInfo(e)})},fetchAlias(e){return new Promise(t=>{R.getShopInfo().then(a=>{var{chainStoreInfo:s}=a,{isRootShop:i=!1,isMultiOnlineShop:r=!1}=s;if(r){if(i){var n=x.a.add("/"+e.route,e);Object(S.g)(Object(o.a)({},this.options,{redirectUrl:n})).then(a=>{a?this.getAliasPromise(e.query.alias,a).then(e=>{this.setVal({alias:e}),t(e)}):t(e.query.alias)})}else this.getAliasPromise(e.query.alias,R.getKdtId()||a.kdt_id).then(e=>{this.setVal({alias:e}),t(e)});}else t(e.query.alias)})})},getTagBaseInfo(e){this.tagParams=Object(B.c)({alias:e}),R.request({path:"/wscshop/goods-list/tag/base.json",method:"GET",query:Object(o.a)({alias:e},this.tagParams||{}),cacheConfig:{forceUpdate:!1,expire:60}}).then(t=>{var{tagInfo:a,subTag:s}=t,{title:i,subtitle:r,parsedComponents:n}=a,{buy_btn:l,show_title:c,show_ump_ambience:d=0,show_search_bar:h,buy_btn_type:p,size:u,size_type:g,price:m,title:b="",subtitle:f=""}=n[0]||{},w=r||i||f||b||"商品分组",S=[{alias:e,title:"全部"},...s],y=void 0===h||1==+h,O=S.length>1&&y?136:S.length<=1&&!y?40:92;this.setVal({layout:+u,showUmpAmbience:1==+d});var T=Object(A.b)({size:this.layout,buyBtn:l,buyBtnType:p,sizeType:g,price:m,showTitle:c},this.goodsOpt.itemCardOpt,{isTag:!0});this.setVal(Object(o.a)({activeName:e,groupData:S,navBarTitle:w,listQuery:Object(o.a)({alias:e},this.tagParams||{}),isAllGroupShow:!1,pageQuery:{alias:e,title:b,subtitle:f},stickyHeight:O,hasLoaded:!0,showSearchBar:y},T)),t.fetchGoodsSuccess&&t.tagGoods?this.setListData(t.tagGoods):this.fetchProductList()}).catch(e=>{this.setVal({activeName:"",groupData:[],isAllGroupShow:!1})})},setListData(e){var t,a,o,s,i;if(D.triggerLogger(null!=e&&e.list&&(null==e||null==(t=e.list[0])||null==(a=t.extraInfo)?void 0:a.slg)||"0","t"),e.list||1!==this.page){var{page:r}=this,{isLimitSold:n,limitSoldNum:l,goodsOpt:c}=this,{hasMore:d}=e,h=1==+r?[]:c.items,p=e.list.map(e=>e.alias),u=this.totalAlias.concat(p),g=u.length>=20,{listData:m,page:b,needLoadMore:f,isEmpty:w,list:S}=Object(L.a)(e.list||[],{page:r,pageSize:this.tagParams.pageSize,isLimitSold:n,limitSoldNum:l,spmType:"t",pageType:"goods",currentList:h,hasMore:d,loggerParam:{item_type:"goods"},layout:this.layout,isUmpInfoShow:this.showUmpAmbience,needFormatPrice:!1,titleConfig:{layoutType:null==c||null==(o=c.itemCardOpt)?void 0:o.layoutType,showTitle:null==c||null==(s=c.itemCardOpt)?void 0:s.titleOpt,sizeType:null==c||null==(i=c.itemCardOpt)?void 0:i.type},soldOutGoodsImg:this.soldOutGoodsImg}),y=this.goodsOpt.items||[];y=m["goodsOpt.items"]?[...m["goodsOpt.items"]]:y.concat(Object.values(m)),D.getSalesmanCard(S),this.setVal({page:b,needLoadMore:f,isEmpty:w,loading:!1,showTab:g,totalAlias:u,canShowNavBar:!0,"goodsOpt.items":y}),D.setGoodsViewLog(S,"tags")}else this.setVal({isEmpty:!0,loading:!1,"goodsOpt.items":[]})},getAliasPromise:(e,t)=>e?R.request({path:"/wscshop/api/showcase-retail/getRetailSubShopTagInfo.json",data:{source_alias:e,target_kdt_id:t}}).then(e=>e.alias).catch(e=>{throw Object(O.a)("/wscshop/common/error/not-exist",{title:"分组创建中/不存在",method:"redirectTo",query:{kdt_id:R.getKdtId(),type:"tag",redirect_url:Object(T.c)({withSlash:!0,withQuery:!0})}}),e}):new Promise(t=>{t(e)}),fetchProductList(){var{loading:e,page:t,order:a,orderBy:s,activeName:i,groupData:r}=this;if(!e){var n=this.showUmpAmbience||!1;return wx.showToast({title:"加载中",icon:"loading"}),this.setVal({loading:!0}),R.request({path:"/wscshop/goods/goodsByTagAlias.json",data:Object(o.a)({},this.tagParams||{},{page:t,needActivity:n?1:0,needGroupFilter:r.length>1,tagAlias:i,order_by:s},a?{order:a}:{})}).then(e=>{wx.hideToast(),this.setListData(e)}).catch(e=>{wx.hideToast(),this.setVal({loading:!0}),Object(f.a)(e.msg||"没有找到商品哦～"),D.triggerLogger("0","t")})}},handleItemClick(e){D.handleItemClick(e)},showcaseHandleGoodsBuy(e){D.showcaseHandleGoodsBuy(e)},handleFilterChange(e){D.handleFilterChange(e)},handleItemImageLoaded(e){var t;void 0===e&&(e={});var a=Object(j.b)("list_ab_trace_id");a&&R.logger.log({et:"view",ei:"view_list_goods",en:"列表商品曝光",params:{abTraceId:a}});var o,{index:s,parentIndex:i}=null==(t=e.detail)?void 0:t.payload;0===s&&0===i&&(null==(o=G.a.mark)||null==o.log||o.log({tag:"goods-group",scene:["route"]}))},handleRootTap(e){D.handleRootTap(e)}}}),t.store=this.store,D=this,this.ctx=t,Object.assign(this,Object(m.d)(this,["id","themeClass","loading","needLoadMore","pageQuery","filters","shareImgUrl","slgStatus","goodsOpt","uuid","listQuery","showTab","navBarTitle","canShowNavBar","totalAlias","__query__","route"],{setSelf:!0}),P.a,I.a,v.a,k.a,C.a),Object(m.b)(this,["setVal","fetchGroupPage","fetchAlias","fetchProductList","getTagBaseInfo","setListData","handleItemImageLoaded"]),this.ctx.data.cpsConfigKey="cps_goods_recommend_goods_group",this.ctx.data.shopBlockInfo={showServiceDue:!1,showStoreSwitch:!0,showShopStatus:!0,switchPageOptions:{},buyerAddress:"",isRetailShelf:!1,navigationbarConfigData:{}},this.store.watch("showTab",e=>{this.ctx.data.showTab=e}),this.ctx.watch("themeTag",e=>{this.ctx.data.themeTagObj=e})}beforePageCreate(){this.commonBeforePageCreate()}beforePageMount(e){var{navBarHeight:t}=Object(L.b)();this.setVal({navBarHeight:t,__query__:e.query,route:e.route});var{shopMetaInfo:a={}}=R.getShopInfoSync()||{};if(this.ctx.data.shopMetaInfo=JSON.parse(JSON.stringify(a)),a.lock_status===F)return wx.redirectTo({url:"/packages/common/lock/index"});Object(w.checkReLaunchShopSelect)(),this.filterBarOnLoad(),this.skuOnLoad(),this.commonOnLoad(),y.a.on("app:offlineId:change",()=>{this.fetchGroupPage(e)},this),this.fetchGroupPage(e)}onPageShow(){this.commondOnShow()}onPageHide(){this.commonOnHide()}pageDestroyed(){this.commonOnUnload()}onReachBottom(){var{needLoadMore:e,loading:t}=this;e||b.a.trigger("float-share:show"+Object(_.a)(this)),(e||t)&&this.fetchProductList()}onPageScroll(e){e.scrollTop<=0||b.a.trigger("onPageScroll"+Object(_.a)(this),e)}onShareAppMessage(){var{pageQuery:e={}}=this,{alias:t="",title:a="商品分组",subtitle:s="商品分组"}=e,i={path:x.a.add("/packages/goods-list/tag/index",Object(o.a)({alias:t,title:a,subtitle:s},S.i)),title:s||a||"商品分组"};return this.shareImgUrl&&(i.imageUrl=this.shareImgUrl),i}},"@wsc-shop/share-tab":U.a,"@wsc-shop/shop-block":class{constructor(e){var{ctx:t}=e;this.ctx=t}},"@wsc-shop/search-bar":E.a,"@wsc-shop/filter-bar":H.a,"@wsc-shop/dc-goods":V.a,"@wsc-tee-statcenter/cps-recommend-goods":q.a,"@wsc-tee-decorate/floating-nav":z.a,"@wsc-tee-salesman/salesman-cube-block":Q.a,"@wsc-tee-shop/footer":W.a,"@ext-tee-wsc-decorate/theme-color":K.a,"@wsc-tee-statcenter/goods-showcase-block":J.a,"@ext-tee-wsc-goods/biz-sku-manage":Z.a,"@ext-tee-wsc-im/im-message-contact":Y.a,"@wsc-tee-decorate/feature-user-authorize-popup":X.a,"@wsc-tee-salesman/salesman-share-block":$.a,"@wsc-tee-decorate/jump-link":ee.a,"@wsc-tee-decorate/dc-goods-tee":te.a}},oe=u.default.getGlobal("ranta-app-runtime"),se=oe.getPageOptions({rantaOptions:Object(o.a)({page:"/packages/goods-list/tag/index"},ae),pageRuntimeName:"gTXpSNGqMtaS",frameworkAppRuntime:oe,tee:u.default,usedLifecycles:["onPullDownRefresh","onPageScroll","beforePageMount","beforePageCreate","onPageShow","onShareAppMessage","onReachBottom"]});u.default.page({mixins:[se,{data:()=>({_pageStyle:""}),created(){this.$root.setPageStyle=this._setPageStyle},methods:{_setPageStyle(e){var t="";this._pageStyle.endsWith(";")||(t=";"),this._pageStyle=this._pageStyle+t+e}}}]})},Mqpn:function(e,t,a){var o=a("Fcif"),s=a("mQXz"),i=a.n(s),r=a("JIO9"),n=a("Sipi"),l=a("AqAW"),c=getApp();t.a={skuOnLoad(){l.a.on("component:sku:cart",e=>{e&&"add"===e.type&&wx.showToast({title:"添加购物车成功",icon:"none"})})},showcaseHandleGoodsBuy(e){var t,{alias:a,id:s,activityTypes:i,loggerParams:r={}}=(null==e||null==(t=e.detail)?void 0:t.payload)||{},{slg:n,alg:l}=r;c.logger.setContext({slg:n||"",alg_id:l||""},30);var d={goodsIdForBirthday:s,birthdayScene:"WEAAPP_DECORATE_GOODS"};c.isSwitchTab().then(t=>{var r="padding-bottom: "+(t?"calc(env(safe-area-inset-bottom) + 50px)":"calc(safe-area-inset-bottom)")+";z-index: 141;";this.ctx.data.themeVars=r,this.ctx.event.emit("featureSku:show",Object(o.a)({},e.detail.payload,{alias:a,activityTypes:i,goodsId:s},d))})},handleSkuClose(){this.setVal({"featureSkuData.showGoodsSku":!1})},handleItemClick(e){var t,{link:a,loggerParams:s,goodsPreloadOpt:l}=(null==e||null==(t=e.detail)?void 0:t.payload)||{},d=Object(n.b)("list_ab_trace_id");d&&c.logger.log({et:"click",ei:"click_goods_detail",en:"点击商品详情",params:{abTraceId:d}});var{alg:h,slg:p,banner_id:u,rank_no:g,rank_type:m}=s;a.query=i()(a.query,["bannerId"]);var b={};g&&m&&(b={rank_type:m,rank_no:g}),Object(r.a)(a,Object(o.a)({},b,{banner_id:u,abTraceId:d||"",alg:h,slg:p,goodsPreloadOpt:l}))}}},N49k:function(e,t,a){t.a=class{constructor(e){var{ctx:t}=e;this.ctx=t}}},ORrb:function(e,t,a){t.a=class{constructor(e){var{ctx:t}=e;this.ctx=t}}},QFAZ:function(e,t,a){a.d(t,"a",function(){return n}),a.d(t,"b",function(){return l});var o=a("Fcif"),s=a("d6eC"),i=a("1Uvd"),r=a("SxGv");function n(e,t){var{page:a,pageSize:n,currentList:l,isLimitSold:c,limitSoldNum:d,hasMore:h,spmType:p,pageType:u,loggerParam:g={},isUmpInfoShow:m=!1,layout:b,needFormatPrice:f=!0,titleConfig:w,soldOutGoodsImg:S}=t,y=e||[],O=y.some(e=>{var t,a,o=(null==e?void 0:e.rankInfoDTO)&&0!==Object.keys(e.rankInfoDTO).length,s=+(null==e?void 0:e.salesmanRebateMaxPrice)||(null==e||null==(t=e.extension)?void 0:t.openSalesmanBooth),i=+(null==e?void 0:e.guideCommission)||(null==e||null==(a=e.extension)?void 0:a.openGuideBooth);return o||s||(null==e?void 0:e.showRecommendedCard)||i}),T=y.map((e,t)=>{var a=Object(r.a)({goods:e,index:t,isUmpInfoShow:m,layout:b,needFormatPrice:f,showExtra:O,soldOutGoodsImg:S});w&&(a.titleOpt=Object(r.c)(a.titleOpt,w,t));var{totalSoldNum:s,goodsType:n}=a.otherOpt,{rankType:l,rankNo:h}=a.rankOpt,{slg:y="",alg:T=""}=a.extraInfo||{},{id:I}=a.actionOpt,v=p+"."+I+"~"+u+"~"+(t+1)+"~"+Object(i.a)(8);0==+s||c&&+s<d||(a.soldNumOpt={totalSoldNum:s});var k={};return h&&l&&(k={rank_type:l,rank_no:h}),a.actionOpt=Object(o.a)({},a.actionOpt,{loggerParams:Object(o.a)({goods_id:I,banner_id:v,item_id:I,alg:T,slg:y},k,g),goodsType:n}),a.salesmanRebatePrice=e.salesmanRebatePrice,a.salesmanRebateMaxPrice=e.salesmanRebateMaxPrice,a.guideCommission=e.guideCommission,a}),I=1==+a?{"goodsOpt.items":T}:Object(s.a)(T,"goodsOpt.items",l.length),v=!1;return(void 0!==h?h:e.length===n)&&(a++,v=!0),{list:T,listData:I,needLoadMore:v,isEmpty:1===a&&0===T.length,page:a}}function l(){var e=wx.getSystemInfoSync();return{navBarHeight:e.statusBarHeight+44,statusBarHeight:e.statusBarHeight}}},SZc0:function(e){e.exports=JSON.parse("{}")},SxGv:function(e,t,a){a.d(t,"b",function(){return p}),a.d(t,"c",function(){return u}),a.d(t,"a",function(){return f});var o=a("Fcif"),s=a("zMoS"),i=a("jmjq"),r=a.n(i),n=a("oNZJ"),l=a("lCVF"),c=a.n(l),d=a("cqgp");function h(e){var{layout:t,sizeType:a}=e,o=t===n.h.SMALL||a===n.q.SAMPLE&&t!==n.h.LIST?8:12;return{marginTop:o,height:(t===n.h.BIG?22:36)+o}}function p(e,t,a){var s;void 0===a&&(a={});var{titleOpt:i,textAreaOpt:r,priceOpt:l,imgOpt:c}=t,{fill:d}=c,{buyBtnType:p,buyBtn:u,sizeType:g,size:m,showTitle:b,price:f}=e,w=3===m?"one":n.e[m],S=1==+u?n.c[+p]:void 0;null!=(s=a)&&s.isTag&&1==+p&&(S.name="cart-circle-o");var y=3===m?n.d.HORIZONTAL:n.d.VERTICAL,O=n.m[+g],T=function(e,t){var{showTitle:a,layout:s,sizeType:i}=t;if(!a&&s!==n.h.LIST)return null;var{height:r}=h({sizeType:i,layout:s});return Object(o.a)({},e,{titleFontSize:n.p[s],titleLines:s===n.h.BIG?1:2,bgColor:"transparent",height:r+"px"})}(i,{layout:m,showTitle:+b,sizeType:O});return O===n.q.WATERFALL&&(d="width"),{"goodsOpt.itemCardOpt.imgOpt.fill":d,"goodsOpt.itemCardOpt.titleOpt":T,"goodsOpt.itemCardOpt.priceOpt":1==+f?l:void 0,"goodsOpt.itemCardOpt.btnOpt":S,"goodsOpt.itemCardOpt.type":O,"goodsOpt.itemCardOpt.layoutType":w,"goodsOpt.itemCardOpt.layout":y,"goodsOpt.itemCardOpt.textAreaOpt":null,"goodsOpt.layoutOpt.type":w}}function u(e,t,a){if(!t.showTitle)return null;if("hybrid"===t.layoutType&&e){var s={},{marginTop:i,height:r}=h({sizeType:t.sizeType,layout:a%3==0?n.h.BIG:n.h.SMALL});a%3==0&&(s.titleFontSize=n.p[n.h.BIG],s.titleLines=1),Object.assign(e,Object(o.a)({},s,{height:r+"px"}))}return e}function g(e,t,a){void 0===t&&(t="goods"),void 0===a&&(a={});var o={},i={};"groupon"===t&&(i=Object(s.a)(e,"goodsInfo",{})),"period_buy"===t&&(i=Object(s.a)(e,"itemsInfo",{})),"member_goods"===t&&(i=Object(s.a)(e,"goodsItemDTO",{})),"points_goods"===t&&(i=Object(s.a)(e,"generalGoodsInfoDTO",{}));try{if("ump_limitdiscount"===t)o={image:{url:e.imageUrl,width:0,height:0},alias:e.idAlias,price:a.price,title:e.title};else if("bargain"===t)o={image:{url:e.thumbUrl,width:0,height:0},alias:e.alias,price:a.price,title:e.title};else if("ump_seckill"===t)o={image:{url:e.thumbUrl,width:0,height:0},alias:e.goodsAlias,price:a.price,title:i.title};else if("points_goods"===t)o={image:{url:i.generalGoodsImg,width:0,height:0},alias:i.generalGoodsAlias,price:e.price||a.price,title:i.generalGoodsTitle};else if("member_goods"===t)o={image:{url:i.goodsPic,width:0,height:0},alias:i.goodsAlias,price:e.price||a.price,title:i.goodsTitle};else if("groupon"===t||"period_buy"===t)o={image:{url:i.attachmentUrl,width:i.width,height:i.height},alias:i.alias,price:e.price||a.price,title:e.title};else if(e.picture&&"goods"===t){var n=e.picture;"string"==typeof e.picture&&(n=JSON.parse(e.picture)),o={image:n.find(t=>t.url===e.imageUrl),alias:e.alias,price:r()(null==e.activityPrice?e.price:e.activityPrice,!0,!1),title:e.title}}else"goods"===t&&e.imageUrl&&e.width&&e.height&&(o={image:{url:e.imageUrl,width:e.width,height:e.height},alias:e.alias,price:r()(null==e.activityPrice?e.price:e.activityPrice,!0,!1),title:e.title})}catch(e){}return o._assign=!0,o}function m(e,t){var a=function(e){var{rankNo:t,rankType:a}=e.rankInfoDTO||{rankNo:"",rankType:""};return t&&a?{title:"本店"+n.l[a]+"第"+t,titleColor:"var(--icon, #323233)"}:null}(e)||function(e){var{maxCommissionStr:t}=Object(d.a)({profitRange:[e.salesmanRebateMaxPrice],commissionSendType:e.salesmanCommissionSendType,commissionConfigDTO:e.salesmanCommissionConfigDTO,customPointsName:e.customPointsName}),a=!!t;if(a||e.extension&&e.extension.openSalesmanBooth){var o=" ";return a&&(o="最高赚 "+t),{title:o,titleColor:"var(--general, #ff720d)"}}return null}(e)||function(e){var t=+e.salesmanRebatePrice,a=+e.guideCommission;if(e.extension&&e.extension.openGuideBooth||a){var o=" ";if(!t&&a)o="预计赚"+c()(Number(e.guideCommission))+"元";return{title:o,titleColor:"#ff720d"}}return null}(e)||function(e){if(Object(s.a)(e,"showRecommendedCard",!0)){return{title:e.recommendedCard||" ",titleColor:"var(--general, #999999)"}}return null}(e);return a||t?{_assign:!0,list:[Object(o.a)({title:" "},a,{vMargin:4,hMargin:0,bgColor:"transparent",titleFontSize:12,titleLines:1,titleFontWeight:"normal",titleExtraStyle:{"line-height":1}})],align:"left"}:null}function b(e,t){if(t)return function(e){var t=e.map(e=>{var{labelThemeType:t,label:a,preLabel:o,type:s}=e;return"other"===t&&(e.color="#FAAB0C"),{type:t,label:a,preLabel:o,labelType:s}});return(t=t.filter(e=>{var{labelType:t}=e;return t!==n.j})).find(e=>{var{labelType:t}=e;return t&&n.f.includes(t)})&&(t=t.filter(e=>{var{labelType:t}=e;return t&&!n.g.includes(t)})),t}(e);var a,o,s,i=[],r=e.filter(e=>n.i.indexOf(e.type)<0);return a={},o=[],s=[],i=r.map((e,t)=>{if(e.type===n.a.MEET_REDUCTION||e.type===n.a.POSTAGE_FREE){var{postageFreeType:i}=e;if(a[0])return o.push(t),e;0==+i&&(o=[...o,...s]),+i>0&&s.push(t),a[i]?+e.postageFreeThreshold>=a[i].postageFreeThreshold?o.push(t):(o.push(a[i].index),a[i]={postageFreeThreshold:+e.postageFreeThreshold,index:t}):a[i]={postageFreeThreshold:+e.postageFreeThreshold,index:t}}return e}).filter((e,t)=>o.indexOf(t)<0),(i=function(e){return(e=e.filter(e=>{var{type:t}=e;return t!==n.j})).find(e=>{var{type:t}=e;return n.f.includes(t)})&&(e=e.filter(e=>{var{type:t}=e;return!n.g.includes(t)})),e}(r)).unshift(...function(e){return e.filter(e=>n.i.indexOf(e.type)>-1).map(e=>({preLabel:e.preLabel,label:e.priceLabel,type:"primary"}))}(e)),i}function f(e){var{goods:t,index:a=0,isUmpInfoShow:s,layout:i,needFormatPrice:l=!0,showExtra:c=!1,soldOutGoodsImg:d}=e,{imageUrl:h,labelViewModel:p={}}=t,u="";2==+t.soldStatus&&0!=+t.buyWay&&(u="soldout");var f={_assign:!0,src:h,mask:u,keyLabel:void 0,soldOutGoodsImg:d};if(p.labelGroupModels){var w=p.labelGroupModels.find(e=>1===e.type)||{},S=w.labelModels&&w.labelModels[0].name||"";f.keyLabel=S}var y={title:t.title},O=t.extraInfo||{},T=t._originActivityPrice||t.activityPrice||t.price,I={price:l?r()(T,!0,!1):T},v=t._originPrice||t.price,k={price:t.origin||(+t.activityPrice<+v?l?r()(v,!0,!1):v:"")},C=t.activityInfos||[],_=b(C,s),x=3;void 0!==i&&(i===n.h.THREE||i===n.h.SWIPE?x=1:i===n.h.SMALL||i===n.h.LIST?x=2:i===n.h.HYBRID&&(x=a%3==0?3:2));var P={_assign:!0,list:_.slice(0,x)},B="",L={};if(C&&C.length){var{type:A,activityAlias:M,activityId:j}=C[0]||{};"seckill"===A&&(B=M),"helpCut"===A&&(L={activityId:j,umpType:A})}var G={_assign:!0,alias:t.alias,id:t.id,postage:t.postage,isVirtual:t.isVirtual,picture:t.imageUrl,link:Object(o.a)({type:B?"seckill":"goods",alias:B||t.alias},L)},N=m(t,c),R=Object(o.a)({},t.itemRankDTO||t.rankInfoDTO||{}),F={sellPoint:t.sellPoint,totalSoldNum:t.totalSoldNum,goodsType:t.goodsType};return Object(o.a)({imgOpt:f,titleOpt:y,extraInfo:O,priceOpt:I,oPriceOpt:k,actionOpt:G,tagsOpt:P,goodsPreloadOpt:g(t)},t.preSale?{activityOpt:{_assign:!0,text:"预售"}}:{},{extOpt:N,rankOpt:R,otherOpt:F})}},TioH:function(e,t,a){var o=a("Fcif"),s=a("AqAW"),i=a("DXKY"),r=a("Yt9W"),n=a("7sy2"),l=getApp();t.a={commonBeforePageCreate(){this.ctx.data.kdtId=l.getKdtId(),this.ctx.data.shopBaseInfo={kdtId:l.getKdtId()};var{shopMetaInfo:e={}}=l.getShopInfoSync()||{};this.ctx.data.shopMetaInfo=JSON.parse(JSON.stringify(e)),this.store.watch("navBarTitle",e=>{this.ctx.data.navBarTitle=e}),this.store.watch("canShowNavBar",e=>{this.ctx.data.canShowNavBar=e}),this.store.watch("listQuery",e=>{this.ctx.data.listQuery=e}),this.store.watch("filters",e=>{this.ctx.data.filters=e}),this.store.watch("themeClass",e=>{this.ctx.data.themeClass=e}),this.store.watch("totalAlias",e=>{this.ctx.data.totalAlias=e}),this.store.watch("uuid",e=>{this.ctx.data.uuid=e}),this.store.watch("goodsOpt",e=>{this.ctx.data.goodsOpt=e,this.ctx.data.pageBgColor="list"===e.layoutOpt.type?"#fff":"#f7f8fa"},{deep:!0}),this.ctx.process.define("handleItemClick",e=>{this.handleItemClick(e)}),this.ctx.process.define("showcaseHandleGoodsBuy",e=>{this.showcaseHandleGoodsBuy(e)}),this.ctx.process.define("handleFilterChange",e=>{this.handleFilterChange(e)}),this.ctx.process.define("handleItemImageLoaded",e=>{this.handleItemImageLoaded(e)}),this.ctx.process.define("handleChangeLayoutType",e=>{this.setVal(Object(o.a)({},e))})},commonOnLoad(){l._routeStack?l._routeStack.push(this.route):l._routeStack=[this.route]},commondOnShow(){var e=this,t=getCurrentPages()||[{}];i.a.trigger("page:lifetimes:show",{route:this.route}),s.a.once("goodsTag:loaded",function(a,o){var{spmType:s}=void 0===o?{}:o;Object(r.d)(e.route,e.id,a,s,t)}),Object(n.d)({path:this.route,query:this.__query__})},commonOnHide(){i.a.trigger("page:lifetimes:hide",{route:this.route})},commonOnUnload(){var e=(l._routeStack||[]).findIndex(e=>this&&e===this.route);-1!==e&&l._routeStack.splice(e,1),s.a.off(null,null)}}},UC9k:function(e,t,a){var o=a("JDRw");a.d(t,"Biz2Dmc",function(){return o.a}),a.d(t,"HAS_GOODS_SHOWCASE_PAGE_TYPES",function(){return o.b}),a.d(t,"SHOWCASE_ITEM_LIST",function(){return o.c}),a.d(t,"URL_PATTERN_MAP_MINI",function(){return o.e}),a.d(t,"URL_PATTERN_MAP_WEB",function(){return o.f});a("Wag8")},Wag8:function(e,t){},"cH+H":function(e,t,a){var o={ascend:"asc",descend:"desc"},s=getApp();t.a={filterBarOnLoad(){var e=this;s.request({path:"/wscshop/shop/config.json",data:{key:"goods_detail_sales"}}).then(e=>{var{goods_detail_sales:t=null}=e;if(t){var{show:a=0,limit:o=!1,limit_num:i=0}=JSON.parse(t);this.computedFilters(a,o,i)}else s.getShopConfigData().then(e=>{var{buy_record:t=0}=e;this.computedFilters(t,!1,0)})}),s.getShopConfigData().then(function(t){var a;void 0===t&&(t={}),e.soldOutGoodsImg=null==(a=t)?void 0:a.sold_out_goods_flag})},computedFilters(e,t,a){var o=this.filters.slice(),i=s.getOfflineId(),r=s.getOfflineSeparatePrice(),n=0==+i||i&&0==+r;n&&o.splice(1,0,{title:"价格",value:"activityPrice",type:"sort",sortDirection:"ascend"}),1==+e&&o.splice(1,0,{title:"销量",value:"totalSoldNum"}),(1==+e||n)&&this.setVal({filters:o,isLimitSold:t,limitSoldNum:+a,"goodsOpt.itemCardOpt.soldNumOpt":+e?{}:null})},handleFilterChange(e){var{detail:{filter:t}}=e,a=t.value!==this.orderBy||o[t.sortDirection]!==this.order;this.setVal({page:1,orderBy:t.value,totalAlias:a?[]:this.totalAlias,order:o[t.sortDirection]||""}),wx.pageScrollTo({scrollTop:0,duration:0}),this.fetchProductList()}}},cZBx:function(e,t,a){a.d(t,"a",function(){return s});var o=a("US/N");function s(e){return Object(o.default)({method:"GET",path:"/wscstatcenter/recommend/float-goods.json",data:e,errorMsg:"获取商品悬浮窗图标信息错误",config:{noQuery:!0},options:{useCdn:!0}})}},d9dF:function(e,t,a){t.a=class{constructor(e){var{ctx:t}=e;this.ctx=t}}},dHkL:function(e,t,a){a.d(t,"a",function(){return o});class o{}},iMae:function(e,t,a){t.a=class{constructor(e){var{ctx:t}=e;this.ctx=t}}},jS8r:function(e,t,a){a.d(t,"a",function(){return l}),a.d(t,"b",function(){return c});var o=a("Fcif"),s=a("tuFO"),i=a.n(s),r=a("JDRw");function n(e){var{kdtId:t,oid:a,pathSuffix:o}=e;return i()(r.d+"/"+o+"?kdtId="+t+"&oid="+a,"h5",t)}function l(e){var{showcaseItemList:t,kdtId:a,oid:s}=e;return t.map(e=>Object(o.a)({},e,{moreUrl:n({kdtId:a,oid:s,pathSuffix:e.pathSuffix})}))}function c(e,t){var a=0;return Object.keys(e).some(o=>e[o].some(e=>!!e.test(t)&&(a=Number(o),!0))),a}},oNZJ:function(e,t,a){a.d(t,"m",function(){return s}),a.d(t,"q",function(){return i}),a.d(t,"h",function(){return r}),a.d(t,"d",function(){return n}),a.d(t,"c",function(){return l}),a.d(t,"f",function(){return c}),a.d(t,"g",function(){return d}),a.d(t,"a",function(){return h}),a.d(t,"i",function(){return p}),a.d(t,"j",function(){return u}),a.d(t,"p",function(){return g}),a.d(t,"n",function(){return m}),a.d(t,"e",function(){return w}),a.d(t,"b",function(){return O}),a.d(t,"o",function(){return T}),a.d(t,"k",function(){return I}),a.d(t,"l",function(){return v});var o=a("Fcif"),s={0:"card",1:"waterfall",2:"simple",3:"promotion",4:"multi",5:"card2",6:"points",7:"card-shadow",8:"tag-left"},i={WATERFALL:"waterfall",SAMPLE:"simple"},r={BIG:0,SMALL:1,HYBRID:2,LIST:3,THREE:5,SWIPE:6},n={HORIZONTAL:"horizontal",VERTICAL:"vertical"},l={1:{name:"cart-o",type:"icon",size:24},2:{type:"icon",name:"add-o"},3:{corner:"circle",name:"马上抢",theme:"primary",type:"btn"},4:{type:"btn",name:"购买"}},c=["customerDiscount","mergedCustomerDiscount"],d=["seckill","limitTimeDiscount","groupon","tuan","helpCut","helpDepositExpansion","coupon"],h={MEET_REDUCTION:"MEET_REDUCTION",SECKILL:"SECKILL",LIMIT_TIME_DISDCOUNT:"LIMIT_TIME_DISDCOUNT",BALE:"BALE",DEPOSIT_EXPANSION:"DEPOSIT_EXPANSION",HELP_DEPOSIT_EXPANSION:"HELP_DEPOSIT_EXPANSION",GROUPON:"GROUPON",POSTAGE_FREE:"POSTAGE_FREE",SECOND_HALF:"SECOND_HALF",TUAN:"TUAN",CUSTOMER_DISCOUNT:"CUSTOMER_DISCOUNT",MERGED_CUSTOMER_DISCOUNT:"MERGED_CUSTOMER_DISCOUNT",HELP_CUT:"HELP_CUT",COUPON:"COUPON",RECOMMENDED_CARD:"RECOMMENDED_CARD"},p=["SECKILL","GROUPON","LIMIT_TIME_DISDCOUNT","TUAN"],u="recommendedCard",g={[r.BIG]:16,[r.SMALL]:13,[r.HYBRID]:13,[r.LIST]:14,[r.THREE]:13,[r.SWIPE]:13},m=function(e){return void 0===e&&(e={}),{type:"card",layoutType:"two",layout:n.VERTICAL,corner:"rect",imgOpt:{useSkeleton:!0},textAreaOpt:{skeletonList:[{skeletonStyle:"width: 100%;margin: 2px 0 8px 0;--skeleton-row-height: "+(e.oneHeight||20)+"px"},{skeletonStyle:"height: 16px;margin-top: 6px; width: "+(e.twoWidth||100)+"px;"},{skeletonStyle:"width: "+(e.threeWidth||60)+"px;margin: "+(e.threeMargin||"8px 0 12px 0")+";--skeleton-row-height: 20px"}],textAreaHeight:e.areaHeight||98,useSkeleton:!0}}},b={hMargin:0,height:"44px",titleFontSize:13,titleFontWeight:"400",titleLines:2,vMargin:0},f={layoutType:"two",align:"left",btnOpt:l[1],layout:n.VERTICAL,type:"card",corner:"circle",theme:"theme",imgOpt:{fill:"contain",ratio:"1-1",showKeyLabel:!1,needPreload:!0},priceOpt:{fontSize:18,fontWeight:"400",tagGap:2},oPriceOpt:{color:"#c8c9cc",delLine:!0,fontSize:12,tagGap:2},tagsOpt:{textAlign:"left"},titleOpt:b},w={0:"one",1:"two",2:"hybrid",3:"list",5:"three",6:"swipe"},S={type:"two",itemMargin:8,layoutMargin:8},y={type:"goods",isSync:!0,loading:!1,items:[],triggerCreateInit:!0},O=Object(o.a)({},y,{itemCardOpt:f,layoutOpt:S,skeletonOpt:{two:m()}}),T=Object(o.a)({},y,{itemCardOpt:f,layoutOpt:S}),I=(Object(o.a)({},y,{itemCardOpt:Object(o.a)({},f,{titleOpt:Object(o.a)({},b,{height:"48px",titleFontSize:14}),layoutType:"one",layout:n.HORIZONTAL}),layoutOpt:Object(o.a)({},S,{type:"one"}),skeletonOpt:{default:Object(o.a)({},m({oneHeight:16,twoWidth:16,threeWidth:73,threeMargin:"60px 0 12px 0",areaHeight:0}),{layoutType:"one",layout:n.HORIZONTAL})}}),Object(o.a)({},y,{itemCardOpt:f,layoutOpt:Object(o.a)({},S,{type:"two"}),skeletonOpt:{two:m()}})),v={hot_sale:"销量榜",popular:"人气榜",new_arrival:"新品榜"}},onYG:function(e){e.exports=JSON.parse("{}")},"uky+":function(e){e.exports=JSON.parse("{}")},"vf+9":function(e,t,a){var o=a("Fcif"),s=a("XCh3"),i=a("AqAW"),r=a("QLod"),n=a("F9Sv"),l={search:{et:"view",ei:"search_goods_view",en:"商品数据曝光-小程序",pt:"GoodsSearch"},tags:{et:"view",ei:"tags_goods_view",en:"商品数据曝光-小程序",pt:"GoodsTags"},allpro:{et:"view",ei:"all_goods_view",en:"商品数据曝光-小程序",pt:"GoodsAll"}},c=getApp();t.a={getUUid(){var{user:{uuid:e}={}}=c.logger.getGlobal()||{};this.setVal({uuid:e||""})},setGoodsViewLog(e,t){if(void 0===t&&(t="search"),e.length){var a={slg:e[0].extraInfo&&e[0].extraInfo.slg||"",alg_id:e[0].extraInfo&&e[0].extraInfo.alg||""};"search"!==t&&(a.words="",a.words_type=""),c.logger.setContext(a,30),setTimeout(()=>{c.logger.log(Object.assign(l[t],{params:{goods:this.formatData(e)}})),Object(s.a)(Object(s.b)("view",this.formatLoggerList(e)))},1e3)}},formatData(e){var t=e.map(e=>{var t,a;return{goods_id:null==e||null==(t=e.actionOpt)?void 0:t.alias,goods_name:null==e||null==(a=e.titleOpt)?void 0:a.title}});return JSON.stringify(t)},formatLoggerList(e){var t=[];return e.forEach(e=>{var a;t.push(null==e||null==(a=e.actionOpt)?void 0:a.loggerParams)}),t},triggerLogger(e,t){this.slgStatus&&(this.setVal({slgStatus:!1}),setTimeout(()=>{i.a.trigger("goodsTag:loaded",{slg:e},{spmType:t})},0))},handleRootTap(e){if(!this.route){var t=getCurrentPages()||[];this.route=t[t.length-1].route}var a=Object(r.d)(this.route),s=Object(n.a)(e,{supportCustomNav:a});null!==s&&c.logger.log({et:"custom",ei:"hot_click",en:"热力图点击",si:c.getKdtId(),params:Object(o.a)({is_fix:0},s)})}}},yUw6:function(e,t,a){a.d(t,"b",function(){return r}),a.d(t,"c",function(){return n}),a.d(t,"a",function(){return l});var o=a("Fcif"),s=a("8B9M"),i=e=>{var{user:{uuid:t}={}}=e.logger.getGlobal()||{};return t},r=e=>{var t=Object(s.a)(),{keyword:a,exhibitionTag:r=!1,type:n,extra:l={}}=e;return Object(o.a)({page_size:20,page:1,keyword:encodeURIComponent(a),order_by:"",offline_id:t.getOfflineId(),from:"weapp",support_paid_content:!0,json:1,openIndependentPrice:t.getOfflineSeparatePrice(),activityPriceIndependent:1,uuid:i(t),words_type:n,showMultiStagePromotion:r,needGoodsRank:!0},l)},n=e=>{var t=Object(s.a)(),{alias:a}=e||{};return{alias:a,pageSize:20,page:1,order_by:"",offline_id:t.getOfflineId(),json:1,isShowPeriod:1,openIndependentPrice:t.getOfflineSeparatePrice(),activityPriceIndependent:1,uuid:i(t),tagAlias:a,needGoodsRank:!0,supportCombo:!0,excludedComboSubType:"[\"optional_combo\"]"}},l=e=>{var t=Object(s.a)(),{extra:a={}}=e;return Object(o.a)({pageSize:20,page:1,order_by:"algPVD30",json:1,openIndependentPrice:t.getOfflineSeparatePrice(),activityPriceIndependent:1,needGoodsRank:!0,isRetailShop:+(t.globalData.isRetailApp||!1)},a)}}}; 
 			}); 
		__wxRoute = 'packages/goods-list/@vant/weapp/dist/cell/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/@vant/weapp/dist/cell/index.js';	define("packages/goods-list/@vant/weapp/dist/cell/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("tH8Z",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{tH8Z:function(e,l,i){i.r(l);var t=i("GYYO"),r=i("py6f");Object(r.a)({classes:["title-class","label-class","value-class","right-icon-class","hover-class"],mixins:[t.a],props:{title:null,value:null,icon:String,size:String,label:String,center:Boolean,isLink:Boolean,required:Boolean,clickable:Boolean,titleWidth:String,customStyle:String,arrowDirection:String,useLabelSlot:Boolean,border:{type:Boolean,value:!0},titleStyle:String},methods:{onClick(e){this.$emit("click",e.detail),this.jumpLink()}}})}})); 
 			}); 	require("packages/goods-list/@vant/weapp/dist/cell/index.js");
 		__wxRoute = 'packages/goods-list/@vant/weapp/dist/count-down/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/@vant/weapp/dist/count-down/index.js';	define("packages/goods-list/@vant/weapp/dist/count-down/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hLom",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{hLom:function(t,i,e){e.r(i);var s=e("py6f"),a=e("tkH8");function r(t){return setTimeout(t,30)}Object(s.a)({props:{useSlot:Boolean,millisecond:Boolean,time:{type:Number,observer:"reset"},format:{type:String,value:"HH:mm:ss"},autoStart:{type:Boolean,value:!0}},data:{timeData:Object(a.c)(0),formattedTime:"0"},destroyed(){clearTimeout(this.tid),this.tid=null},methods:{start(){this.counting||(this.counting=!0,this.endTime=Date.now()+this.remain,this.tick())},pause(){this.counting=!1,clearTimeout(this.tid)},reset(){this.pause(),this.remain=this.data.time,this.setRemain(this.remain),this.data.autoStart&&this.start()},tick(){this.data.millisecond?this.microTick():this.macroTick()},microTick(){this.tid=r(()=>{this.setRemain(this.getRemain()),0!==this.remain&&this.microTick()})},macroTick(){this.tid=r(()=>{var t=this.getRemain();Object(a.a)(t,this.remain)&&0!==t||this.setRemain(t),0!==this.remain&&this.macroTick()})},getRemain(){return Math.max(this.endTime-Date.now(),0)},setRemain(t){this.remain=t;var i=Object(a.c)(t);this.data.useSlot&&this.$emit("change",i),this.setData({formattedTime:Object(a.b)(this.data.format,i)}),0===t&&(this.pause(),this.$emit("finish"))}}})}})); 
 			}); 	require("packages/goods-list/@vant/weapp/dist/count-down/index.js");
 		__wxRoute = 'packages/goods-list/@vant/weapp/dist/dropdown-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/@vant/weapp/dist/dropdown-item/index.js';	define("packages/goods-list/@vant/weapp/dist/dropdown-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("LsEu",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{LsEu:function(e,t,r){r.r(t);var a=r("NeL/"),o=r("py6f");Object(o.a)({classes:["item-title-class"],field:!0,relation:Object(a.b)("dropdown-menu",function(){this.updateDataFromParent()}),props:{value:{type:null,observer:"rerender"},title:{type:String,observer:"rerender"},disabled:Boolean,titleClass:{type:String,observer:"rerender"},options:{type:Array,value:[],observer:"rerender"},popupStyle:String,useBeforeToggle:{type:Boolean,value:!1},rootPortal:{type:Boolean,value:!1}},data:{transition:!0,showPopup:!1,showWrapper:!1,displayTitle:"",safeAreaTabBar:!1},methods:{rerender(){wx.nextTick(()=>{var e;null===(e=this.parent)||void 0===e||e.updateItemListData()})},updateDataFromParent(){if(this.parent){var{overlay:e,duration:t,activeColor:r,closeOnClickOverlay:a,direction:o,safeAreaTabBar:s}=this.parent.data;this.setData({overlay:e,duration:t,activeColor:r,closeOnClickOverlay:a,direction:o,safeAreaTabBar:s})}},onOpen(){this.$emit("open")},onOpened(){this.$emit("opened")},onClose(){this.$emit("close")},onClosed(){this.$emit("closed"),this.setData({showWrapper:!1})},onOptionTap(e){var{option:t}=e.currentTarget.dataset,{value:r}=t,a=this.data.value!==r;this.setData({showPopup:!1,value:r}),this.$emit("close"),this.rerender(),a&&this.$emit("change",r)},toggle(e,t){void 0===t&&(t={});var{showPopup:r}=this.data;"boolean"!=typeof e&&(e=!r),e!==r&&this.onBeforeToggle(e).then(r=>{var a;r&&(this.setData({transition:!t.immediate,showPopup:e}),e?null===(a=this.parent)||void 0===a||a.getChildWrapperStyle().then(e=>{this.setData({wrapperStyle:e,showWrapper:!0}),this.rerender()}):this.rerender())})},onBeforeToggle(e){var{useBeforeToggle:t}=this.data;return t?new Promise(t=>{this.$emit("before-toggle",{status:e,callback:e=>t(e)})}):Promise.resolve(!0)}}})}})); 
 			}); 	require("packages/goods-list/@vant/weapp/dist/dropdown-item/index.js");
 		__wxRoute = 'packages/goods-list/@vant/weapp/dist/dropdown-menu/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/@vant/weapp/dist/dropdown-menu/index.js';	define("packages/goods-list/@vant/weapp/dist/dropdown-menu/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3HJW",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"3HJW":function(e,t,a){a.r(t);var r=a("py6f"),i=a("NeL/"),o=a("6MKc"),d=[];Object(r.a)({field:!0,classes:["title-class"],relation:Object(i.a)("dropdown-item",function(){this.updateItemListData()}),props:{activeColor:{type:String,observer:"updateChildrenData"},overlay:{type:Boolean,value:!0,observer:"updateChildrenData"},zIndex:{type:Number,value:10},duration:{type:Number,value:200,observer:"updateChildrenData"},direction:{type:String,value:"down",observer:"updateChildrenData"},safeAreaTabBar:{type:Boolean,value:!1},closeOnClickOverlay:{type:Boolean,value:!0,observer:"updateChildrenData"},closeOnClickOutside:{type:Boolean,value:!0}},data:{itemListData:[]},beforeCreate(){var{windowHeight:e}=Object(o.g)();this.windowHeight=e,d.push(this)},destroyed(){d=d.filter(e=>e!==this)},methods:{updateItemListData(){this.setData({itemListData:this.children.map(e=>e.data)})},updateChildrenData(){this.children.forEach(e=>{e.updateDataFromParent()})},toggleItem(e){this.children.forEach((t,a)=>{var{showPopup:r}=t.data;a===e?t.toggle():r&&t.toggle(!1,{immediate:!0})})},close(){this.children.forEach(e=>{e.toggle(!1,{immediate:!0})})},getChildWrapperStyle(){var{zIndex:e,direction:t}=this.data;return Object(o.f)(this,".van-dropdown-menu").then(a=>{var{top:r=0,bottom:i=0}=a,d="down"===t?i:this.windowHeight-r,s="z-index: "+e+";";return s+="down"===t?"top: "+Object(o.b)(d)+";":"bottom: "+Object(o.b)(d)+";"})},onTitleTap(e){var{index:t}=e.currentTarget.dataset;this.children[t].data.disabled||(d.forEach(e=>{e&&e.data.closeOnClickOutside&&e!==this&&e.close()}),this.toggleItem(t))}}})}})); 
 			}); 	require("packages/goods-list/@vant/weapp/dist/dropdown-menu/index.js");
 		__wxRoute = 'packages/goods-list/@vant/weapp/dist/field/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/@vant/weapp/dist/field/index.js';	define("packages/goods-list/@vant/weapp/dist/field/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KF13",Object.assign({},require("~/v.js").modules,{KF13:function(e,a,t){t.r(a);var i=t("6MKc"),l=t("py6f"),s={value:{type:String,observer(e){e!==this.value&&(this.setData({innerValue:e}),this.value=e)}},placeholder:String,placeholderStyle:String,placeholderClass:String,disabled:Boolean,maxlength:{type:Number,value:-1},cursorSpacing:{type:Number,value:50},autoFocus:Boolean,focus:Boolean,cursor:{type:Number,value:-1},selectionStart:{type:Number,value:-1},selectionEnd:{type:Number,value:-1},adjustPosition:{type:Boolean,value:!0},holdKeyboard:Boolean},r={type:{type:String,value:"text"},password:Boolean,confirmType:String,confirmHold:Boolean,alwaysEmbed:Boolean},o={autoHeight:Boolean,fixed:Boolean,showConfirmBar:{type:Boolean,value:!0},disableDefaultPadding:{type:Boolean,value:!0}};Object(l.a)({field:!0,classes:["input-class","right-icon-class","label-class"],props:Object.assign(Object.assign(Object.assign(Object.assign({},s),r),o),{size:String,icon:String,label:String,error:Boolean,center:Boolean,isLink:Boolean,leftIcon:String,rightIcon:String,autosize:null,required:Boolean,iconClass:String,clickable:Boolean,inputAlign:String,customStyle:String,errorMessage:String,arrowDirection:String,showWordLimit:Boolean,errorMessageAlign:String,readonly:{type:Boolean,observer:"setShowClear"},clearable:{type:Boolean,observer:"setShowClear"},clearTrigger:{type:String,value:"focus"},border:{type:Boolean,value:!0},titleWidth:{type:String,value:"6.2em"},clearIcon:{type:String,value:"clear"},extraEventParams:{type:Boolean,value:!1}}),data:{focused:!1,innerValue:"",showClear:!1},created(){this.value=this.data.value,this.setData({innerValue:this.value})},methods:{formatValue(e){var{maxlength:a}=this.data;return-1!==a&&e.length>a?e.slice(0,a):e},onInput(e){var{value:a=""}=e.detail||{},t=this.formatValue(a);return this.value=t,this.setShowClear(),this.emitChange(Object.assign(Object.assign({},e.detail),{value:t}))},onFocus(e){this.focused=!0,this.setShowClear(),this.$emit("focus",e.detail)},onBlur(e){this.focused=!1,this.setShowClear(),this.$emit("blur",e.detail)},onClickIcon(){this.$emit("click-icon")},onClickInput(e){this.$emit("click-input",e.detail)},onClear(){this.setData({innerValue:""}),this.value="",this.setShowClear(),Object(i.k)(()=>{this.emitChange({value:""}),this.$emit("clear","")})},onConfirm(e){var{value:a=""}=e.detail||{};this.value=a,this.setShowClear(),this.$emit("confirm",a)},setValue(e){this.value=e,this.setShowClear(),""===e&&this.setData({innerValue:""}),this.emitChange({value:e})},onLineChange(e){this.$emit("linechange",e.detail)},onKeyboardHeightChange(e){this.$emit("keyboardheightchange",e.detail)},emitChange(e){var a,{extraEventParams:t}=this.data;this.setData({value:e.value});var i=t?Object.assign(Object.assign({},e),{callback:e=>{a=e}}):e.value;return this.$emit("input",i),this.$emit("change",i),a},setShowClear(){var{clearable:e,readonly:a,clearTrigger:t}=this.data,{focused:i,value:l}=this,s=!1;e&&!a&&(s=!!l&&("always"===t||"focus"===t&&i));this.setData({showClear:s})},noop(){}}})}})); 
 			}); 	require("packages/goods-list/@vant/weapp/dist/field/index.js");
 		__wxRoute = 'packages/goods-list/@vant/weapp/dist/info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/@vant/weapp/dist/info/index.js';	define("packages/goods-list/@vant/weapp/dist/info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0OkH",Object.assign({},require("~/v.js").modules,{"0OkH":function(r,e,t){t.r(e);var o=t("py6f");Object(o.a)({props:{dot:Boolean,info:null,customStyle:String}})}})); 
 			}); 	require("packages/goods-list/@vant/weapp/dist/info/index.js");
 		__wxRoute = 'packages/goods-list/@vant/weapp/dist/search/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/@vant/weapp/dist/search/index.js';	define("packages/goods-list/@vant/weapp/dist/search/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("k83E",Object.assign({},require("~/v.js").modules,{k83E:function(e,t,a){a.r(t);var l=a("py6f"),i=a("ECkf");Object(l.a)({field:!0,classes:["field-class","input-class","cancel-class"],props:{value:{type:String,value:""},label:String,focus:Boolean,error:Boolean,disabled:Boolean,readonly:Boolean,inputAlign:String,showAction:Boolean,useActionSlot:Boolean,useLeftIconSlot:Boolean,useRightIconSlot:Boolean,leftIcon:{type:String,value:"search"},rightIcon:String,placeholder:String,placeholderStyle:String,actionText:{type:String,value:"取消"},background:{type:String,value:"#ffffff"},maxlength:{type:Number,value:-1},shape:{type:String,value:"square"},clearable:{type:Boolean,value:!0},clearTrigger:{type:String,value:"focus"},clearIcon:{type:String,value:"clear"},cursorSpacing:{type:Number,value:0}},methods:{onChange(e){Object(i.d)()&&this.setData({value:e.detail}),this.$emit("change",e.detail)},onCancel(){setTimeout(()=>{Object(i.d)()&&this.setData({value:""}),this.$emit("cancel"),this.$emit("change","")},200)},onSearch(e){this.$emit("search",e.detail)},onFocus(e){this.$emit("focus",e.detail)},onBlur(e){this.$emit("blur",e.detail)},onClear(e){this.$emit("clear",e.detail)},onClickInput(e){this.$emit("click-input",e.detail)}}})}})); 
 			}); 	require("packages/goods-list/@vant/weapp/dist/search/index.js");
 		__wxRoute = 'packages/goods-list/@vant/weapp/dist/sticky/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/@vant/weapp/dist/sticky/index.js';	define("packages/goods-list/@vant/weapp/dist/sticky/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("AlC/",Object.assign({},require("~/v.js").modules,{"AlC/":function(e,t,r){r.r(t);var i=r("6MKc"),o=r("py6f"),a=r("6S0u");function s(e){var{vanPageScroller:t=[]}=Object(i.e)();t.forEach(t=>{"function"==typeof t&&t(e)})}var l;Object(o.a)({props:{zIndex:{type:Number,value:99},offsetTop:{type:Number,value:0,observer:"onScroll"},disabled:{type:Boolean,observer:"onScroll"},container:{type:null,observer:"onScroll"},scrollTop:{type:null,observer(e){this.onScroll({scrollTop:e})}}},mixins:[(l=function(e){null==this.data.scrollTop&&this.onScroll(e)},Behavior({attached(){var e=Object(i.e)();if(Object(i.i)(e)){var t=l.bind(this),{vanPageScroller:r=[]}=e;Object(a.c)(e.onPageScroll)&&e.onPageScroll!==s&&r.push(e.onPageScroll.bind(e)),r.push(t),e.vanPageScroller=r,e.onPageScroll=s,this._scroller=t}},detached(){var e=Object(i.e)();if(Object(i.i)(e)&&Object(i.i)(e.vanPageScroller)){var{vanPageScroller:t}=e,r=t.findIndex(e=>e===this._scroller);r>-1&&e.vanPageScroller.splice(r,1),this._scroller=void 0}}}))],data:{height:0,fixed:!1,transform:0},mounted(){this.onScroll()},methods:{onScroll(e){var{scrollTop:t}=void 0===e?{}:e,{container:r,offsetTop:o,disabled:s}=this.data;s?this.setDataAfterDiff({fixed:!1,transform:0}):(this.scrollTop=t||this.scrollTop,"function"!=typeof r?Object(i.f)(this,".van-sticky").then(e=>{Object(a.b)(e)&&(e.width||e.height)&&(o>=e.top?(this.setDataAfterDiff({fixed:!0,height:e.height}),this.transform=0):this.setDataAfterDiff({fixed:!1}))}):Promise.all([Object(i.f)(this,".van-sticky"),this.getContainerRect()]).then(e=>{var[t,r]=e;o+t.height>r.height+r.top?this.setDataAfterDiff({fixed:!1,transform:r.height-t.height}):o>=t.top?this.setDataAfterDiff({fixed:!0,height:t.height,transform:0}):this.setDataAfterDiff({fixed:!1,transform:0})}).catch(()=>{}))},setDataAfterDiff(e){wx.nextTick(()=>{var t=Object.keys(e).reduce((t,r)=>(e[r]!==this.data[r]&&(t[r]=e[r]),t),{});Object.keys(t).length>0&&this.setData(t),this.$emit("scroll",{scrollTop:this.scrollTop,isFixed:e.fixed||this.data.fixed})})},getContainerRect(){var e=this.data.container();return e?new Promise(t=>e.boundingClientRect(t).exec()):Promise.reject(new Error("not found container"))}}})}})); 
 			}); 	require("packages/goods-list/@vant/weapp/dist/sticky/index.js");
 		__wxRoute = 'packages/goods-list/@vant/weapp/dist/tab/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/@vant/weapp/dist/tab/index.js';	define("packages/goods-list/@vant/weapp/dist/tab/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ecUl",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{ecUl:function(e,t,a){a.r(t);var r=a("NeL/"),i=a("py6f");Object(i.a)({relation:Object(r.b)("tabs"),props:{dot:{type:Boolean,observer:"update"},info:{type:null,observer:"update"},title:{type:String,observer:"update"},disabled:{type:Boolean,observer:"update"},titleStyle:{type:String,observer:"update"},name:{type:null,value:""}},data:{active:!1},methods:{getComputedName(){return""!==this.data.name?this.data.name:this.index},updateRender(e,t){var{data:a}=t;this.inited=this.inited||e,this.setData({active:e,shouldRender:this.inited||!a.lazyRender,shouldShow:e||a.animated})},update(){this.parent&&this.parent.updateTabs()}}})}})); 
 			}); 	require("packages/goods-list/@vant/weapp/dist/tab/index.js");
 		__wxRoute = 'packages/goods-list/@vant/weapp/dist/tabs/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/@vant/weapp/dist/tabs/index.js';	define("packages/goods-list/@vant/weapp/dist/tabs/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("XHQJ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{XHQJ:function(e,t,i){i.r(t);var a=i("py6f"),s=i("GQWR"),r=i("6MKc"),n=i("6S0u"),l=i("NeL/");Object(a.a)({mixins:[s.a],classes:["nav-class","tab-class","tab-active-class","line-class","wrap-class"],relation:Object(l.a)("tab",function(){this.updateTabs()}),props:{sticky:Boolean,border:Boolean,swipeable:Boolean,titleActiveColor:String,titleInactiveColor:String,color:String,animated:{type:Boolean,observer(){this.children.forEach((e,t)=>e.updateRender(t===this.data.currentIndex,this))}},lineWidth:{type:null,value:40,observer:"resize"},lineHeight:{type:null,value:-1},active:{type:null,value:0,observer(e){e!==this.getCurrentName()&&this.setCurrentIndexByName(e)}},type:{type:String,value:"line"},ellipsis:{type:Boolean,value:!0},duration:{type:Number,value:.3},zIndex:{type:Number,value:1},swipeThreshold:{type:Number,value:5,observer(e){this.setData({scrollable:this.children.length>e||!this.data.ellipsis})}},offsetTop:{type:Number,value:0},lazyRender:{type:Boolean,value:!0},useBeforeChange:{type:Boolean,value:!1}},data:{tabs:[],scrollLeft:0,scrollable:!1,currentIndex:0,container:null,skipTransition:!0,scrollWithAnimation:!1,lineOffsetLeft:0,inited:!1},mounted(){Object(r.n)(()=>{this.swiping=!0,this.setData({container:()=>this.createSelectorQuery().select(".van-tabs")}),this.resize(),this.scrollIntoView()})},methods:{updateTabs(){var{children:e=[],data:t}=this;this.setData({tabs:e.map(e=>e.data),scrollable:this.children.length>t.swipeThreshold||!t.ellipsis}),this.setCurrentIndexByName(t.active||this.getCurrentName())},trigger(e,t){var{currentIndex:i}=this.data,a=this.getChildData(i,t);Object(n.b)(a)&&this.$emit(e,a)},onTap(e){var{index:t}=e.currentTarget.dataset,i=this.children[t];i.data.disabled?this.trigger("disabled",i):this.onBeforeChange(t).then(()=>{this.setCurrentIndex(t),Object(r.k)(()=>{this.trigger("click")})})},setCurrentIndexByName(e){var{children:t=[]}=this,i=t.filter(t=>t.getComputedName()===e);i.length&&this.setCurrentIndex(i[0].index)},setCurrentIndex(e){var{data:t,children:i=[]}=this;if(!(!Object(n.b)(e)||e>=i.length||e<0))if(Object(r.h)(this,()=>{i.forEach((t,i)=>{var a=i===e;a===t.data.active&&t.inited||t.updateRender(a,this)})}),e!==t.currentIndex){var a=null!==t.currentIndex;this.setData({currentIndex:e}),Object(r.n)(()=>{this.resize(),this.scrollIntoView()}),Object(r.k)(()=>{this.trigger("input"),a&&this.trigger("change")})}else t.inited||this.resize()},getCurrentName(){var e=this.children[this.data.currentIndex];if(e)return e.getComputedName()},resize(){if("line"===this.data.type){var{currentIndex:e,ellipsis:t,skipTransition:i}=this.data;Promise.all([Object(r.d)(this,".van-tab"),Object(r.f)(this,".van-tabs__line")]).then(a=>{var[s=[],r]=a,n=s[e];if(null!=n){var l=s.slice(0,e).reduce((e,t)=>e+t.width,0);l+=(n.width-r.width)/2+(t?0:8),this.setData({lineOffsetLeft:l,inited:!0}),this.swiping=!0,i&&setTimeout(()=>{this.setData({skipTransition:!1})},this.data.duration)}})}},scrollIntoView(){var{currentIndex:e,scrollable:t,scrollWithAnimation:i}=this.data;t&&Promise.all([Object(r.d)(this,".van-tab"),Object(r.f)(this,".van-tabs__nav")]).then(t=>{var[a,s]=t,n=a[e],l=a.slice(0,e).reduce((e,t)=>e+t.width,0);this.setData({scrollLeft:l-(s.width-n.width)/2}),i||Object(r.k)(()=>{this.setData({scrollWithAnimation:!0})})})},onTouchScroll(e){this.$emit("scroll",e.detail)},onTouchStart(e){this.data.swipeable&&(this.swiping=!0,this.touchStart(e))},onTouchMove(e){this.data.swipeable&&this.swiping&&this.touchMove(e)},onTouchEnd(){if(this.data.swipeable&&this.swiping){var{direction:e,deltaX:t,offsetX:i}=this;if("horizontal"===e&&i>=50){var a=this.getAvaiableTab(t);-1!==a&&this.onBeforeChange(a).then(()=>this.setCurrentIndex(a))}this.swiping=!1}},getAvaiableTab(e){for(var{tabs:t,currentIndex:i}=this.data,a=e>0?-1:1,s=a;i+s<t.length&&i+s>=0;s+=a){var r=i+s;if(r>=0&&r<t.length&&t[r]&&!t[r].disabled)return r}return-1},onBeforeChange(e){var{useBeforeChange:t}=this.data;return t?new Promise((t,i)=>{this.$emit("before-change",Object.assign(Object.assign({},this.getChildData(e)),{callback:e=>e?t():i()}))}):Promise.resolve()},getChildData(e,t){var i=t||this.children[e];if(Object(n.b)(i))return{index:i.index,name:i.getComputedName(),title:i.data.title}}}})}})); 
 			}); 	require("packages/goods-list/@vant/weapp/dist/tabs/index.js");
 		__wxRoute = 'packages/goods-list/@vant/weapp/dist/tag/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/@vant/weapp/dist/tag/index.js';	define("packages/goods-list/@vant/weapp/dist/tag/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("4GOl",Object.assign({},require("~/v.js").modules,{"4GOl":function(e,o,r){r.r(o);var t=r("py6f");Object(t.a)({props:{size:String,mark:Boolean,color:String,plain:Boolean,round:Boolean,textColor:String,type:{type:String,value:"default"},closeable:Boolean},methods:{onClose(){this.$emit("close")}}})}})); 
 			}); 	require("packages/goods-list/@vant/weapp/dist/tag/index.js");
 		__wxRoute = 'packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.js';	define("packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("E8vb",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{E8vb:function(t,e,r){r.r(e);var s=r("7/pW"),o=r("VmHG");Object(s.a)({data:{protocolIndex:10001,noAutoAuth:!1},properties:{},observers:{},attached(){Object(o.d)(this,["isEmpty","goodsOpt"]),Object(o.b)(this,["setVal","fetchProductList","handleRootTap"])},methods:{}})}})); 
 			}); 	require("packages/goods-list/all/exensions/page-setup/widgets/goods-list-all-page-setup/rt/index.js");
 		__wxRoute = 'packages/goods-list/common/components/theme-view/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/common/components/theme-view/index.js';	define("packages/goods-list/common/components/theme-view/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HDmz",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{HDmz:function(e,r,t){t.r(r);var a=t("u8kV"),n=t("6i0Q");Object(a.c)({properties:{bg:{type:String,observer:"generateStyle"},opacity:{type:String,value:1,observer:"generateStyle"},color:{type:String,observer:"generateStyle"},border:{type:String,observer:"generateStyle"},borderAfter:{type:String,observer:"generateStyle"},gradient:{type:Boolean,observer:"generateStyle"},reverseGradient:Boolean,gradientDeg:{type:Number,value:0},twillGradient:{type:Number},gradientStart:String,gradientEnd:String,innerStyle:String},data:{elementStyle:"",borderAfterStyle:""},_themeType:0,_colors:[],externalClasses:["custom-class","custom-after-class"],methods:{generateStyle(){if("number"==typeof this._themeType){var e=this._colors,{bg:r,opacity:t,color:a,border:i,borderAfter:o,gradient:g,gradientDeg:s,innerStyle:l,twillGradient:d,reverseGradient:c}=this.data,b=this.data.gradientEnd||e[6],y=this.data.gradientStart||e[5],S="",v="",h="",p="";if(r){var u=this.convertToStyle(r);if(S="background-color: "+u+";",1!=+t){var[m,f,T]=n.a.switchHexToRgb(u);S="background-color: rgba("+m+", "+f+", "+T+", "+t+");"}}if(a)v="color: "+this.convertToStyle(a)+";";if(i)h="border-color: "+this.convertToStyle(i)+";";if(o)p="border-color: "+this.convertToStyle(o);if(g)S="background: "+("linear-gradient("+s+"deg, "+y+", "+b+")")+";";if(c){var[x,k,_]=n.a.switchHexToRgb(e[6]),[w,D,H]=n.a.switchHexToRgb(e[5]);S="background: "+("linear-gradient("+s+"deg, rgba("+x+", "+k+", "+_+", 0.8), rgba("+w+", "+D+", "+H+", 0.8))")+";"}if(d)S="background: "+("linear-gradient(135deg, "+e[6]+" 0, "+e[6]+" 25%, transparent 25%, transparent 50%, "+e[6]+" 50%, "+e[6]+" 75%, transparent 75%, transparent)")+"; background-size: 8px 8px;";var j=S+" "+h+" "+v+" "+l;this.setYZData({elementStyle:j,borderAfterStyle:p})}},convertToStyle:e=>n.a.getThemeColorWithType(e)},created(){n.a.getTheme().then(e=>{this._themeType=+e.type;var{colors:r}=e;this._colors=[r.general,r["main-bg"],r["main-text"],r["vice-bg"],r["vice-text"],r["start-bg"],r["end-bg"]],this.generateStyle()})}})}})); 
 			}); 	require("packages/goods-list/common/components/theme-view/index.js");
 		__wxRoute = 'packages/goods-list/components/external-sku/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/external-sku/index.js';	define("packages/goods-list/components/external-sku/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hlZk",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{hlZk:function(t,e,a){a.r(e);var s=a("rqVN"),h=a("tqDJ"),r=getApp();Object(s.b)({name:"external-sku",properties:{show:{type:Boolean,observer(t){t&&this.data.alias&&this.fetchSkuData()}},alias:String},data:{themeClass:r.themeClass},lifetimes:{attached(){this.on("component:sku:cart",this.handleAddCart)},detached(){this.off("component:sku:cart",this.handleAddCart)}},methods:{fetchSkuData(){var{alias:t}=this.data;Object(h.a)(t).then(t=>{this.setYZData({skuData:t})}).catch(t=>{var{msg:e=""}=t;wx.showToast({title:e||"请求数据失败",icon:"none"})})},handleAddCart(t){"add"==t.type&&wx.showToast({title:"添加购物车成功",icon:"none"})},handleSkuClose(){this.setYZData({"skuData.showGoodsSku":!1}),this.triggerEvent("close")}}})}})); 
 			}); 	require("packages/goods-list/components/external-sku/index.js");
 		__wxRoute = 'packages/goods-list/components/filter-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/filter-bar/index.js';	define("packages/goods-list/components/filter-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RAJs",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{RAJs:function(e,t,r){r.r(t);var i=r("Fcif"),s=r("rqVN");Object(s.b)({externalClasses:["theme-class","theme-color","theme-border-color"],properties:{filters:{type:Object,value:[]},defaultFilter:{type:String,value:0},color:{type:String,value:"#ff4e4d"},currentLayoutType:{type:String,value:"two"},isShowLayoutChange:{type:Boolean,value:!1}},data:{commonFilters:[],currentFilter:0},attached(){this.setYZData({commonFilters:this.data.filters.map(e=>Object(i.a)({},e)),currentFilter:parseInt(this.data.defaultFilter,10)})},methods:{handleClick(e){var{currentTarget:{dataset:{index:t}}}=e;t=parseInt(t,10);var{filters:r,currentFilter:s}=this.data,a=r.slice(),l=Object(i.a)({},r[t]);s===t&&"sort"!==l.type||("sort"===l.type&&(s!==t?this.resetSortDirection(l,t):"descend"===l.sortDirection?(l.sortDirection="ascend",a.splice(t,1,l),this.setYZData({filters:a})):(l.sortDirection="descend",a.splice(t,1,l),this.setYZData({filters:a}))),this.setYZData({currentFilter:t}),this.triggerEvent("change",{filter:l,index:t}))},handleChangeLayoutType(){this.triggerEvent("handleChangeLayoutType")},resetSortDirection(e,t){var r=this.data.filters.slice();e.sortDirection=e.defaultDirection||"ascend",r.splice(t,1,e),this.setYZData({filters:r})}}})}})); 
 			}); 	require("packages/goods-list/components/filter-bar/index.js");
 		__wxRoute = 'packages/goods-list/components/recommend/components/ump-tags/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/recommend/components/ump-tags/index.js';	define("packages/goods-list/components/recommend/components/ump-tags/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("dEtN",{dEtN:function(t,e,o){o.r(e);Component({data:{colors:{tagTextColor:"#ee0a24",tagBgColor:"#ffe2e6"}},properties:{show:{type:Boolean,value:!1},goodsInfo:Object,maxCount:{type:Number,value:1}},observers:{goodsInfo(t){void 0===t&&(t={});var{showDefaultTags:e=[],showTags:o=[]}=t;this.setData({normalTags:o.filter(t=>t).slice(0,this.data.maxCount),defaultTags:e.filter(t=>t).slice(0,this.data.maxCount)})}}})}}); 
 			}); 	require("packages/goods-list/components/recommend/components/ump-tags/index.js");
 		__wxRoute = 'packages/goods-list/components/recommend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/recommend/index.js';	define("packages/goods-list/components/recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aY+m",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"aY+m":function(e,t,a){a.r(t);var i=a("Fcif"),o=a("taYb"),s=a("2wjL"),r=a("8B9M"),n=a("tqDJ"),d=a("GFa9"),l=a("OPDa"),h=a("XCh3"),m=a("jA1y"),c={coupon:(e,t)=>(t.item_id=e.activityId,t),note:(e,t)=>(t.item_id=e.noteId,t)},g={layout:1,size_type:0,border_radius_type:2,image_ratio:1,image_fill_style:1,text_style_type:1,text_align_type:"left",page_margin:16,goods_margin:8,show_title:!0,show_sub_title:!1,show_price:!0,show_origin_price:!1,show_buy_button:!1,show_corner_mark:!1,corner_mark_type:0},u=a("Xq7Z"),p={hot_sale:"销量榜",popular:"人气榜",new_arrival:"新品榜"},y=a("1Uvd"),v=Object(r.a)();Component({behaviors:[],options:{multipleSlots:!0},properties:{bizName:String,goodsNumber:Number,layoutConfig:{type:Object,value:{},observer(e){e&&this.setData({curLayoutConfig:o.a.toCamelCase(e)})}},titleConfig:{type:Object,value:{}},pageRandomNumber:{type:String,value:Object(y.a)(8)},componentIndex:{type:Number,value:0},customRecommendName:{type:String,value:""},hasCustomClickHandler:{type:Boolean,value:!1},handleGoodsItemClick:{type:Function},handleGoodsBuy:{type:Function},showLastSelfDefineItem:{type:Boolean,value:!1},page:{type:Number,value:1},loadMore:{type:Boolean,value:!1},handleLoadMore:{type:Function}},data:{heightStyle:"",isLoading:!1,recommendList:[],curLayoutConfig:{},curTitleConfig:{},showTitle:!1,recommendName:"个性化推荐",themeClass:v.themeClass},attached(){this.initTitle(),this.initList()},ready(){var{sizeType:e,layout:t}=this.data.curLayoutConfig;if(+t===u.g.SMALL&&+e!==u.k.WATERFALL)return this.createSelectorQuery().select(".recommend-list >>> .c-goods-recommend >>> .goods-item").boundingClientRect(e=>{e&&e.height>0?this.setData({heightStyle:"overflow: hidden;height: "+Math.ceil(Number(e.height))+"px;"}):this.setData({heightStyle:"height: auto;"})}).exec();this.setData({heightStyle:"height: auto;"})},methods:{initTitle(){var e=o.a.toCamelCase(this.data.titleConfig||{}),{customRecommendName:t}=this.data,{recommendName:a}=this.data,i={title:e.title,show_method:e.showMethod,sub_title:e.subTitle,backgroundColor:e.backgroundColor};t?a=t:e.title&&e.showTitleComponent&&(a=e.title),this.setData({recommendName:a,curTitleConfig:i,showTitle:e.showTitleComponent||!1})},initList(){var e=Object(i.a)({},g,o.a.toSnakeCase(this.data.layoutConfig));this.setData({curLayoutConfig:o.a.toCamelCase(e)}),this.fetchList(1)},computedExtraRecs(){var{layout:e}=this.data.curLayoutConfig;return 1==+e?"note,coupon":""},fetchList(e){var t,{bizName:a,goodsNumber:r,recommendName:n,loadMore:d}=this.data;(t={page:e,pageSize:r,isMini:!0,bizName:a,buyerId:v.getBuyerId()||0,storeId:v.getOfflineId()||0,extraRecs:this.computedExtraRecs()},Object(m.c)({path:"/wscdeco/goods-api/recommend/list.json",data:t})).then(t=>{var{list:a=[],has_more:r=!1}=t,l=[],m=o.a.toCamelCase(a),g=m.some(e=>e.showRankingInfo),{heightStyle:u}=this.data;if(g&&-1!==u.indexOf("overflow")){var y=u.replace(/[^0-9]/gi,"");u="overflow: hidden;height:"+(+y+20)+"px"}m.map((e,t)=>{var a=this.getBannerId(t+1);e.type=e.itemType,"goods"!==e.type&&(e.isExtra=!0);var{rankNo:o,rankType:r}=e.extendedData||{},d="";o&&r&&(d="本店"+p[r]+"第"+o),e.showExtra=!!d,e.extra=[];var h={};d&&(e.extra.push({text:d,color:"var(--icon, #323233)"}),h={rank_type:r,rank_no:o});var m=Object(i.a)({item_id:e.id,item_type:e.type||"goods",banner_id:a,g_kdt_id:e.kdtId,alg:e.algs,recommend_name:n},h);return c[e.type]&&(m=c[e.type](e,m)),e.loggerParams=m,e.bannerId=a,e.h5Url=s.a.add(e.url,Object(i.a)({alias:e.alias,banner_id:a,alg:e.algs},h)),e.url=s.a.add("/pages/goods/detail/index",Object(i.a)({alias:e.alias,banner_id:a,alg:e.algs},h)),l.push(m),e});var v=this.data.recommendList.concat(m);this.setData({recommendList:v,isLoading:!1,hasMore:r&&d,page:e,heightStyle:u}),Object(h.a)(Object(h.b)("view",l)),this.triggerEvent("afterload",{recommendList:v})}).catch(()=>{this.setData({isLoading:!1})})},handleLoadMore(){this.data.isLoading||this.fetchList(this.data.page+1)},getBannerId(e){var{componentIndex:t,pageRandomNumber:a}=this.data;return l.a.getPageSpmTypeId()+"~recService."+(t+1)+"~"+e+"~"+a},handleGoodsItemClick(e){if(this.data.hasCustomClickHandler)return this.triggerEvent("handleGoodsItemClick",e.detail);var{loggerParams:t=null,url:a="",alias:i,extendedData:o}=e.detail,r=a;if(!/^http[s]?:\/\//.test(a)&&t||(r="/pages/goods/detail/index?alias="+i),o&&o.isKdtUnion){var n=s.a.add(o.cpsPath,{s:o.shortUrl.split("/").pop()});wx.navigateToMiniProgram({appId:o.appid,path:n})}else d.a.navigate({url:r})},handleGoodsBuy(e){if(this.data.hasCustomClickHandler)return this.triggerEvent("handleGoodsBuy",e.detail);var t=e.currentTarget.dataset.alias||e.detail.alias;Object(n.a)(t).then(e=>{this.setData({skuData:e})}).catch(e=>{})},handleSkuClose(){this.setData({"skuData.showGoodsSku":!1})}}})}})); 
 			}); 	require("packages/goods-list/components/recommend/index.js");
 		__wxRoute = 'packages/goods-list/components/share-floating/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/share-floating/index.js';	define("packages/goods-list/components/share-floating/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("g5rP",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{g5rP:function(e,t,a){a.r(t);var s=a("Fcif"),o=a("rqVN"),i=a("BoIy"),r=a("KDJo"),l=a("YeA1"),h=getApp();Object(o.b)({properties:{show:{type:Boolean,value:!1},listQuery:{type:Object},totalAlias:{type:Array,value:[]},iconUrl:{type:String,value:"https://b.yzcdn.cn/goods_share/share-floating.png"}},data:{guideImgUrl:"https://b.yzcdn.cn/goods_share/share_guide.gif",showGuide:!1,showFloating:!1},observers:{show(e){if(e){var t;this.iconController=null==(t=new i.a)?void 0:t.setIcon(this,{priority:80,height:50,cb:[e=>{this.setYZData({bottom:e+"px"})},e=>{this.setYZData({goaway:e})}]});var a=!h.storage.get("share_floating_guide");h.request({path:"/wscshop/shop/shop-meta-info.json",data:{kdt_id:h.getKdtId()}}).then(e=>{var t=Object(r.e)(e),s=t&&a;t&&h.logger.log({et:"view",ei:"view_share_floating",en:"悬浮icon曝光",params:{share_from:5}}),this.setYZData({showFloating:t}),s&&setTimeout(()=>{h.storage.set("share_floating_guide",!0),this.setYZData({showGuide:s})},200)})}}},attached(){},methods:{toVideoList(){var e,t;h.logger.log({et:"view",ei:"click_share_floating",en:"悬浮icon点击",params:{share_from:5}});var a,o=decodeURIComponent((null==(e=this.data.listQuery)?void 0:e.keyword)||"");null!=(t=this.data.listQuery)&&t.order_by||null==(a=this.data.listQuery)||delete a.order_by;Object(l.a)().dmc.navigate("Share",{alias:this.data.totalAlias[0],shareFrom:5,listQuery:encodeURIComponent(JSON.stringify(Object(s.a)({},this.data.listQuery,{keyword:o})))})},onCloseGuide(){this.setYZData({showGuide:!1})}}})}})); 
 			}); 	require("packages/goods-list/components/share-floating/index.js");
 		__wxRoute = 'packages/goods-list/components/share-tab/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/share-tab/index.js';	define("packages/goods-list/components/share-tab/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Ncc1",Object.assign({},require("../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{Ncc1:function(t,a,o){o.r(a);var i=o("rqVN"),e=o("YeA1"),s=o("KDJo"),r=o("QFAZ"),n=o("Sipi"),m=getApp();function c(t){return m.request({path:"/wscshop/shop/shop-meta-info.json",data:{kdt_id:t}})}Object(i.b)({properties:{shareFrom:{type:Number},show:{type:Boolean},groupTitle:{type:String},canShowNavBar:{type:Boolean},listQuery:{type:Object},totalAlias:{type:Array,value:[]}},data:{navBarHeight:"",navPaddingTop:"",navBarTitle:"",showTab:!1,hasLoadAll:!1,abTraceId:"",abTestShow:!1},observers:{show(t){t&&this.setShowTab()},canShowNavBar(t){t&&!this.data.show&&this.setYZData({hasLoadAll:!0})},groupTitle(t){this.setYZData({navBarTitle:t})}},attached(){var{navBarHeight:t,statusBarHeight:a}=Object(r.b)();this.setYZData({navBarHeight:t+"px",navPaddingTop:a+"px",navBarTitle:4===this.data.shareFrom?"全部商品":this.data.groupTitle})},methods:{toHome(){Object(e.a)().dmc.switchTab("Home",{kdt_id:m.getKdtId()})},setShowTab(){var t=m.getKdtId();Promise.all([c(t),m.request({path:"/wscshop/ab-test/get-ab-test.jsonp",data:{key:"goods_shop_video_list"}})]).then(t=>{var[a,o]=t,i=Object(s.e)(a),{abTraceId:r}=o,c=(o.configurations||{}).show;c||Object(n.d)("list_ab_trace_id",r),i&&m.logger.log({et:"view",ei:"view_recommend_tab",en:"推荐tab曝光",params:{share_from:this.data.shareFrom}}),this.setYZData({showTab:i,hasLoadAll:!0,abTraceId:r,abTestShow:c}),i&&c&&Object(e.a)().dmc.navigate("Share",{shareFrom:this.data.shareFrom,alias:this.data.totalAlias[0],listQuery:encodeURIComponent(JSON.stringify(this.data.listQuery)),abTraceId:r})})},onGotoVideoList(){var{shareFrom:t}=this.data;m.logger.log({et:"click",ei:"click_recommend_tab",en:"推荐tab点击",params:{share_from:t}}),Object(e.a)().dmc.navigate("Share",{shareFrom:t,alias:this.data.totalAlias[0],listQuery:encodeURIComponent(JSON.stringify(this.data.listQuery)),abTraceId:this.data.abTestShow?this.data.abTraceId:""})}}})},cqgp:function(t,a,o){var i=function(){return(i=Object.assign||function(t){for(var a,o=1,i=arguments.length;o<i;o++)for(var e in a=arguments[o])Object.prototype.hasOwnProperty.call(a,e)&&(t[e]=a[e]);return t}).apply(this,arguments)};a.a=function(t){var a=t.profitRange,o=void 0===a?[]:a,e=t.commissionSendType,s=void 0===e?0:e,r=t.customPointsName,n=void 0===r?"积分":r,m=t.commissionConfigDTO,c=o[0],h=o[1],d=function(t){var a=t.sendType,o=t.pointsName,i=t.config,e=t.maxCommission,s=t.minCommission,r=!!a;if(r&&i){var n=i.everyMoneyFen,m=void 0===n?0:n,c=i.points,h=void 0===c?0:c;e=parseInt(String(Math.floor(e/m)*h),10),s=parseInt(String(Math.floor(s/m)*h),10)}else e/=100,s/=100;return{maxCommissionStr:r?""+e+o:"¥"+e,minCommissionStr:r?""+s+o:"¥"+s,maxCommissionAmount:e,minCommissionAmount:s}}({sendType:s,pointsName:n,config:m,maxCommission:h=h||c,minCommission:c}),l=d.maxCommissionStr,p=d.minCommissionStr,u=d.maxCommissionAmount,g=u!==d.minCommissionAmount,v={commissionText:"分享后最高赚"+l,commissionRangeText:"分享后预计可赚 "+p+" - "+l,commissionRange:o,maxCommission:u,unit:n,maxCommissionStr:u>0?l:"",isMultiCommission:g};return i(i({},v),{compatibleCommissionText:g?v.commissionRangeText:v.commissionText,compatibleCommission:g?p+" - "+l:l})}},d6eC:function(t,a,o){a.a=function(t,a,o){void 0===a&&(a=""),void 0===o&&(o=0);var i={};return t&&0!==t.length&&"string"==typeof a?(t.forEach((t,e)=>{var s=o+e;i[a?a+"["+s+"]":s]=t}),i):i}}})); 
 			}); 	require("packages/goods-list/components/share-tab/index.js");
 		__wxRoute = 'packages/goods-list/components/ump/coupon/actions/button/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/ump/coupon/actions/button/index.js';	define("packages/goods-list/components/ump/coupon/actions/button/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vvO2",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,o,t){o.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},vvO2:function(e,o,t){t.r(o);var r=t("u8kV"),l=Behavior({properties:{btnType:{type:String,value:"normal",observer(){this.init&&this.init()}},btnText:{type:String,value:""},icon:{type:String,optionalTypes:[Boolean],value:"arrow"}}}),b=t("6SZ0"),a=t("z0hh"),i=[l,b.a,a.a];Object(r.c)({behaviors:i,options:{multipleSlots:!0},data:{btnBoxCls:"",hasIcon:!0},methods:{handleClickBtn(e){var{disabled:o,unavailable:t}=this.data;o||t||this.triggerEvent("click-btn",e)},disabledObserver(){this.init()},init(){var{btnType:e,disabled:o,unavailable:t,icon:r}=this.data,l={"coupon-button__box":!0,"coupon-button__flat":"flat"===e,"coupon-button__disabled":o,"coupon-button__unavailable":t};this.setYZData({hasIcon:!1!==r,btnBoxCls:Object.keys(l).filter(e=>l[e]).join(" ")})}}})},z0hh:function(e,o,t){var r={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};o.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var o=r[e]||{},{mainColor:t,borderColor:l,bgColor:b}=o,a="",i="",n="",s="";t&&l&&b&&(a="color: "+t+";",i="background-color: "+t+";",n="border: 1px solid "+l+";",s="background-color: "+b+";"),this.setYZData({themeConfig:o,themeMainStyle:a,themeBorderStyle:n,themeBgStyle:s,themeMainBgStyle:i}),this.themeClassChange&&this.themeClassChange(o)}}}})}})); 
 			}); 	require("packages/goods-list/components/ump/coupon/actions/button/index.js");
 		__wxRoute = 'packages/goods-list/components/ump/coupon/actions/checkbox/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/ump/coupon/actions/checkbox/index.js';	define("packages/goods-list/components/ump/coupon/actions/checkbox/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("wcJ/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,o,r){o.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},"wcJ/":function(e,o,r){r.r(o);var l=r("u8kV"),t=Behavior({properties:{value:{type:Boolean,value:!1}}}),b=r("6SZ0"),a=r("z0hh"),s=[t,b.a,a.a];Object(l.c)({behaviors:s,externalClasses:["custom-class"],options:{multipleSlots:!0},data:{themeConfig:{}},methods:{handleChange(e){this.triggerEvent("change",e)}}})},z0hh:function(e,o,r){var l={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};o.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var o=l[e]||{},{mainColor:r,borderColor:t,bgColor:b}=o,a="",s="",c="",i="";r&&t&&b&&(a="color: "+r+";",s="background-color: "+r+";",c="border: 1px solid "+t+";",i="background-color: "+b+";"),this.setYZData({themeConfig:o,themeMainStyle:a,themeBorderStyle:c,themeBgStyle:i,themeMainBgStyle:s}),this.themeClassChange&&this.themeClassChange(o)}}}})}})); 
 			}); 	require("packages/goods-list/components/ump/coupon/actions/checkbox/index.js");
 		__wxRoute = 'packages/goods-list/components/ump/coupon/actions/stamp/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/ump/coupon/actions/stamp/index.js';	define("packages/goods-list/components/ump/coupon/actions/stamp/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3Hlo",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"3Hlo":function(e,t,o){o.r(t);var r=o("u8kV"),l=[Behavior({properties:{visible:{type:Boolean,value:!1,observer(){this.init&&this.init()}},position:{type:String,value:"bottomRight",observer(){this.init&&this.init()}},url:{type:String,observer(e){this.setDefaultUrl&&this.setDefaultUrl(e)}},width:{type:String,value:"44px"},height:{type:String,value:"44px"}}}),o("z0hh").a];Object(r.c)({behaviors:l,data:{defaultUrl:"https://img01.yzcdn.cn/public_files/8f1af7ae720f0aa1634d4fd6f93f7cd6.png",cls:"",style:""},methods:{init(){var{position:e,width:t,height:o}=this.data,r=["coupon-stamp","coupon-stamp__pos-"+e];this.setYZData({cls:r.join(" "),style:"width: "+t+"; height: "+o})},themeClassChange(){var{url:e}=this.data;this.setDefaultUrl(e)},setDefaultUrl(e){var{defaultUrl:t,themeConfig:o}=this.data;this.setYZData({defaultUrl:e||o.stamp||t})}}})},z0hh:function(e,t,o){var r={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};t.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var t=r[e]||{},{mainColor:o,borderColor:l,bgColor:i}=t,a="",s="",b="",c="";o&&l&&i&&(a="color: "+o+";",s="background-color: "+o+";",b="border: 1px solid "+l+";",c="background-color: "+i+";"),this.setYZData({themeConfig:t,themeMainStyle:a,themeBorderStyle:b,themeBgStyle:c,themeMainBgStyle:s}),this.themeClassChange&&this.themeClassChange(t)}}}})}})); 
 			}); 	require("packages/goods-list/components/ump/coupon/actions/stamp/index.js");
 		__wxRoute = 'packages/goods-list/components/ump/coupon/actions/status/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/ump/coupon/actions/status/index.js';	define("packages/goods-list/components/ump/coupon/actions/status/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("qx8O",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{qx8O:function(t,e,s){s.r(e);var r=s("u8kV"),o=[Behavior({properties:{status:{type:Number},color:{type:String},statusText:{type:String}}})],a={1:{text:"有效的",color:"#969799"},2:{text:"已使用",color:"#969799"},3:{text:"已过期",color:"#969799"},4:{text:"无效的",color:"#969799"},5:{text:"已锁定",color:"#969799"},6:{text:"已转赠",color:"#969799"}};Object(r.c)({behaviors:o,externalClasses:["custom-class"],options:{multipleSlots:!0},ready(){this.computedData()},data:{style:"",statusData:{}},methods:{computedData(){var{color:t,status:e,statusText:s}=this.data,r=a[e]||{};1===e&&(r={}),s&&(r={text:s});var o=t||r.color;this.setYZData({statusData:r,style:"color: "+o+";"})}}})}})); 
 			}); 	require("packages/goods-list/components/ump/coupon/actions/status/index.js");
 		__wxRoute = 'packages/goods-list/components/ump/coupon/content/content-body/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/ump/coupon/content/content-body/index.js';	define("packages/goods-list/components/ump/coupon/content/content-body/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oBkl",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,a,s){a.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},Lv7G:function(e,a,s){a.a=Behavior({properties:{content:{type:String,value:"extra"},extra:{type:String,value:""}}})},oBkl:function(e,a,s){s.r(a);var r=s("u8kV"),i=s("Lv7G"),t=s("6SZ0"),l=[i.a,t.a];Object(r.c)({behaviors:l,data:{disabledClass:"",unavailableClass:""},methods:{disabledObserver(){var{disabled:e,unavailable:a}=this.data;this.setYZData({disabledClass:e?"coupon-contentbody__disabled":"",unavailableClass:a?"coupon-contentbody__unavailable":""})}}})}})); 
 			}); 	require("packages/goods-list/components/ump/coupon/content/content-body/index.js");
 		__wxRoute = 'packages/goods-list/components/ump/coupon/content/content-box/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/ump/coupon/content/content-box/index.js';	define("packages/goods-list/components/ump/coupon/content/content-box/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("nDx+",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,a,t){a.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},Lv7G:function(e,a,t){a.a=Behavior({properties:{content:{type:String,value:"extra"},extra:{type:String,value:""}}})},S0En:function(e,a,t){a.a=Behavior({properties:{description:{type:String,value:""},validEndTime:{type:Number,optionalTypes:[String],value:0},validStartTime:{type:Number,optionalTypes:[String],value:0},isAuthFontSize:{type:Boolean}}})},"nDx+":function(e,a,t){t.r(a);var i=t("u8kV"),s=t("Lv7G"),r=t("S0En"),l=t("6SZ0"),o=[s.a,r.a,l.a];Object(i.c)({behaviors:o,options:{multipleSlots:!0},properties:{},data:{disabledClass:"",unavailableClass:""},methods:{disabledObserver(){var{disabled:e,unavailable:a}=this.data;this.setYZData({disabledClass:e?"coupon-contentbox__disabled":"",unavailableClass:a?"coupon-contentbox__unavailable":""})}}})}})); 
 			}); 	require("packages/goods-list/components/ump/coupon/content/content-box/index.js");
 		__wxRoute = 'packages/goods-list/components/ump/coupon/coupon-box/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/ump/coupon/coupon-box/index.js';	define("packages/goods-list/components/ump/coupon/coupon-box/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Dmh1",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(o,e,l){e.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},Dmh1:function(o,e,l){l.r(e);var s=l("u8kV"),r=l("6SZ0"),a=l("z0hh"),t=[r.a,a.a];Object(s.c)({behaviors:t,externalClasses:["custom-class","custom-action-class"],options:{multipleSlots:!0},properties:{displayType:{type:String,value:"card",observer:"computedClass"},noBoxshadow:{type:Boolean,observer:"computedClass"},collapse:{type:Number,default:0,observer(){this.computedClass(),this.computedCollapseCls()}}},data:{boxCls:"",collapseCls:"",showCollapse:!1},methods:{disabledObserver(){this.computedClass()},computedClass(){var{displayType:o,noBoxshadow:e,collapse:l,disabled:s,unavailable:r}=this.data,a="flat"===o,t={"coupon-box__box":!0,"coupon-box__flat":a,"coupon-box__card":!a,"coupon-box__disabled":s,"coupon-box__unavailable":r,"coupon-box__no-boxshadow":e,"coupon-box__show-collapse":l>1};this.setYZData({boxCls:Object.keys(t).filter(o=>t[o]).join(" ")})},computedCollapseCls(){var{collapse:o}=this.data,e=o>1,l={"coupon-box__collapse":!0,["coupon-box__collapse-"+Math.min(o||0,3)]:e};this.setYZData({showCollapse:e,collapseCls:Object.keys(l).filter(o=>l[o]).join(" ")})}}})},z0hh:function(o,e,l){var s={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};e.a=Behavior({properties:{themeClass:{type:String,value:"",observer(o){var e=s[o]||{},{mainColor:l,borderColor:r,bgColor:a}=e,t="",b="",c="",p="";l&&r&&a&&(t="color: "+l+";",b="background-color: "+l+";",c="border: 1px solid "+r+";",p="background-color: "+a+";"),this.setYZData({themeConfig:e,themeMainStyle:t,themeBorderStyle:c,themeBgStyle:p,themeMainBgStyle:b}),this.themeClassChange&&this.themeClassChange(e)}}}})}})); 
 			}); 	require("packages/goods-list/components/ump/coupon/coupon-box/index.js");
 		__wxRoute = 'packages/goods-list/components/ump/coupon/description/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/ump/coupon/description/index.js';	define("packages/goods-list/components/ump/coupon/description/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cAuh",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,t,i){t.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},S0En:function(e,t,i){t.a=Behavior({properties:{description:{type:String,value:""},validEndTime:{type:Number,optionalTypes:[String],value:0},validStartTime:{type:Number,optionalTypes:[String],value:0},isAuthFontSize:{type:Boolean}}})},cAuh:function(e,t,i){i.r(t);var a=i("Fcif"),s=i("u8kV"),r=i("S0En"),n=i("6SZ0"),o=i("03az"),d=[r.a,n.a];Object(s.c)({behaviors:d,externalClasses:["custom-class"],options:{multipleSlots:!0},data:{computedDescription:[],time:0,timeDate:{},showTimeData:!1,valueStyle:"",disabledClass:"",unavailableClass:""},ready(){this.initData(),setTimeout(()=>{this.computedFontSize().then(e=>{this.setYZData({valueStyle:"font-size: "+e+";"})})})},methods:{async computedFontSize(){var{isAuthFontSize:e,description:t}=this.data;if(!e||!t)return"12px";var i=(await this.getBoundingClientRectWidth(".coupon-description"))/(await this.getBoundingClientRectWidth(".coupon-description-copy"));if(i>1)return"12px";var a=Math.trunc(12*i);return Math.max(a,10)+"px"},getBoundingClientRectWidth(e){return new Promise(t=>{wx.createSelectorQuery().in(this).select(e).boundingClientRect(function(e){void 0===e&&(e={}),t(e.width||0)}).exec()})},disabledObserver(){var{disabled:e,unavailable:t}=this.data;this.setYZData({disabledClass:e?"coupon-description__disabled":"",unavailableClass:t?"coupon-description__unavailable":""})},handleCountDownChange(e){var{detail:t={}}=e;this.setYZData({showTimeData:!0,timeDate:Object(a.a)({},t)},{immediate:!0})},initData(){this.setYZData({time:this.computedTime(),computedDescription:this.formatDescription()})},formatDescription(){var{description:e,validStartTime:t,validEndTime:i}=this.data;if(e)return e.split("-");if(t&&i&&i-t>1728e5)return[Object(o.b)(Object(o.d)(t),"yyyy.MM.dd")+" "," "+Object(o.b)(Object(o.d)(i),"yyyy.MM.dd")];return""},computedTime(){var{validEndTime:e}=this.data,t=0;if(e){var i=e-+new Date;t=Math.max(0,i)}return t}}})}})); 
 			}); 	require("packages/goods-list/components/ump/coupon/description/index.js");
 		__wxRoute = 'packages/goods-list/components/ump/coupon/discount-info/discount-body/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/ump/coupon/discount-info/discount-body/index.js';	define("packages/goods-list/components/ump/coupon/discount-info/discount-body/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("w/VS",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,t,o){t.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},rHha:function(e,t,o){t.a=Behavior({properties:{value:{type:Number,optionalTypes:[String]},prefix:{type:String,value:""},unit:{type:String,value:"元"},autoWidth:{type:Boolean,value:!0},maxWidth:{type:Number,value:112},autoFormatValue:{type:Boolean,value:!1}}})},"w/VS":function(e,t,o){o.r(t);var a=o("u8kV"),r=o("rHha"),i=o("6SZ0"),l=o("z0hh"),n=[r.a,i.a,l.a];Object(a.c)({behaviors:n,options:{multipleSlots:!0},data:{valueStyle:"",disabledClass:"",unavailableClass:"",money:{}},ready(){this.setYZData({money:this.computedMoney()},{immediate:!0}),setTimeout(()=>{this.computedFontSize().then(e=>{this.setYZData({valueStyle:"font-size: "+e+";"})})})},methods:{computedMoney(){var{autoFormatValue:e,value:t,unit:o}=this.data;return e?function(e){return void 0===e&&(e=0),e/100>=1e4?{value:(e=Math.floor(e/100))/1e4,unit:"万元"}:{value:e/100,unit:"元"}}(t):{value:t,unit:o}},disabledObserver(){var{disabled:e,unavailable:t}=this.data;this.setYZData({disabledClass:e?"coupon-discountbody__disabled":"",unavailableClass:t?"coupon-discountbody__unavailable":""})},async computedFontSize(){var{maxWidth:e}=this.data;e-=24;var t=await this.getBoundingClientRectWidth(".coupon-discountbody"),o=(await this.getBoundingClientRectWidth(".coupon-discountbody__prefix"))+(await this.getBoundingClientRectWidth(".coupon-discountbody__unit")),a=(e-o)/(t-o);if(a>1)return"29px";var r=Math.trunc(29*a);return Math.max(r,12)+"px"},getBoundingClientRectWidth(e){return new Promise(t=>{wx.createSelectorQuery().in(this).select(e).boundingClientRect(function(e){void 0===e&&(e={}),t(e.width||0)}).exec()})}}})},z0hh:function(e,t,o){var a={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};t.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var t=a[e]||{},{mainColor:o,borderColor:r,bgColor:i}=t,l="",n="",s="",d="";o&&r&&i&&(l="color: "+o+";",n="background-color: "+o+";",s="border: 1px solid "+r+";",d="background-color: "+i+";"),this.setYZData({themeConfig:t,themeMainStyle:l,themeBorderStyle:s,themeBgStyle:d,themeMainBgStyle:n}),this.themeClassChange&&this.themeClassChange(t)}}}})}})); 
 			}); 	require("packages/goods-list/components/ump/coupon/discount-info/discount-body/index.js");
 		__wxRoute = 'packages/goods-list/components/ump/coupon/discount-info/discount-box/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/ump/coupon/discount-info/discount-box/index.js';	define("packages/goods-list/components/ump/coupon/discount-info/discount-box/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("AQUn",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,o,r){o.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},AQUn:function(e,o,r){r.r(o);var t=r("u8kV"),l=r("rHha"),a=r("S0En"),i=r("6SZ0"),b=r("z0hh"),n=[l.a,a.a,i.a,b.a];Object(t.c)({behaviors:n,options:{multipleSlots:!0},properties:{},data:{},methods:{}})},S0En:function(e,o,r){o.a=Behavior({properties:{description:{type:String,value:""},validEndTime:{type:Number,optionalTypes:[String],value:0},validStartTime:{type:Number,optionalTypes:[String],value:0},isAuthFontSize:{type:Boolean}}})},rHha:function(e,o,r){o.a=Behavior({properties:{value:{type:Number,optionalTypes:[String]},prefix:{type:String,value:""},unit:{type:String,value:"元"},autoWidth:{type:Boolean,value:!0},maxWidth:{type:Number,value:112},autoFormatValue:{type:Boolean,value:!1}}})},z0hh:function(e,o,r){var t={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};o.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var o=t[e]||{},{mainColor:r,borderColor:l,bgColor:a}=o,i="",b="",n="",s="";r&&l&&a&&(i="color: "+r+";",b="background-color: "+r+";",n="border: 1px solid "+l+";",s="background-color: "+a+";"),this.setYZData({themeConfig:o,themeMainStyle:i,themeBorderStyle:n,themeBgStyle:s,themeMainBgStyle:b}),this.themeClassChange&&this.themeClassChange(o)}}}})}})); 
 			}); 	require("packages/goods-list/components/ump/coupon/discount-info/discount-box/index.js");
 		__wxRoute = 'packages/goods-list/components/ump/coupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/components/ump/coupon/index.js';	define("packages/goods-list/components/ump/coupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QgfV",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"6SZ0":function(e,o,r){o.a=Behavior({properties:{disabled:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}},unavailable:{type:Boolean,value:!1,observer(){this.disabledObserver&&this.disabledObserver()}}}})},QgfV:function(e,o,r){r.r(o);var t=r("u8kV"),l=r("6SZ0"),a=r("z0hh"),b=[l.a,a.a];Object(t.c)({behaviors:b,externalClasses:["custom-coupon-box-class","custom-coupon-box-action-class"],properties:{coupon:{type:Object,value:{}},autoFormatValue:Boolean,displayType:String,collapse:Number,topLeftIcon:String,bottomRightIcon:{type:String,optionalTypes:[Boolean],observer(e){this.setYZData({showCheckIn:!!e,getBRUrl:"string"==typeof e?e:void 0})}},hideBtnWrap:Boolean,discountPrefix:String,couponNameSuffix:String,isCheckbox:{type:Boolean,value:!1},checkboxValue:{type:Boolean,value:!1},btnType:String,btnText:String,btnIcon:{type:String,optionalTypes:[Boolean],value:"arrow"}},options:{multipleSlots:!0},data:{showCheckIn:!1,getBRUrl:""},methods:{handleBtnClick(e){this.triggerEvent("click-btn",e)},handleCheckboxChange(e){this.triggerEvent("checkbox-change",e)}}})},z0hh:function(e,o,r){var t={th0:{mainColor:"#FF4444",borderColor:"#FFD4D4",bgColor:"#FFF8F8",stamp:"https://b.yzcdn.cn/public_files/e3a7a36e71233ec1f14942d28a0dbe29.png"},th1:{mainColor:"#FF5B00",borderColor:"#FFDECC",bgColor:"#FFF8F5",stamp:"https://b.yzcdn.cn/public_files/3f3fe2013b5fb5663a40cd886ec7eee0.png"},th2:{mainColor:"#FF547B",borderColor:"#FFDAE3",bgColor:"#FFF8FA",stamp:"https://b.yzcdn.cn/public_files/e135b90fa38709233c7e30c42b40e59a.png"},th3:{mainColor:"#FF2E2E",borderColor:"#FFD5D5",bgColor:"#FFF7F7",stamp:"https://b.yzcdn.cn/public_files/970f216a1e363dd68c9408b9878bf1f6.png"},th4:{mainColor:"#FF9300",borderColor:"#FFEBD1",bgColor:"#FFFBF5",stamp:"https://b.yzcdn.cn/public_files/d31963f99b999c106e0b54bcc3dd2ed9.png"},th5:{mainColor:"#65C4AA",borderColor:"#C5EFE3",bgColor:"#F5FCFA",stamp:"https://b.yzcdn.cn/public_files/74ffe0d6e2ca9c9d995d4ee15c9a63c1.png"},th6:{mainColor:"#00A630",borderColor:"#C4E9CF",bgColor:"#F5FBF7",stamp:"https://b.yzcdn.cn/public_files/fe61465bed3238436f641412fcac2b05.png"},th7:{mainColor:"#4CBA54",borderColor:"#D5EED7",bgColor:"#F8FCF8",stamp:"https://b.yzcdn.cn/public_files/730bb2ebebbe71efef61124c4d815dc6.png"},th8:{mainColor:"#4A90E2",borderColor:"#C4E0FB",bgColor:"#F5FAFE",stamp:"https://b.yzcdn.cn/public_files/2cf9921d4c877772d8365f9f396405fa.png"},th9:{mainColor:"#B18836",borderColor:"#ECE3D0",bgColor:"#FCFAF7",stamp:"https://b.yzcdn.cn/public_files/833517a976bced482ed2f8cb4d7c4951.png"},th10:{mainColor:"#4A4D52",borderColor:"#D5D5D6",bgColor:"#F8F8F8",stamp:"https://b.yzcdn.cn/public_files/58486e1bee95e2544338d5032d1cdd9a.png"},th11:{mainColor:"#A7904B",borderColor:"#E9E5D5",bgColor:"#FBFBF8",stamp:"https://b.yzcdn.cn/public_files/e309415ffb4a9b6acec0716151d4d0d0.png"},th12:{mainColor:"#884CFF",borderColor:"#E3D5FF",bgColor:"#FAF8FF",stamp:"https://b.yzcdn.cn/public_files/3e71947aa91f4cedc4e15101683a6fe8.png"},th13:{mainColor:"#FA1919",borderColor:"#FEC9C9",bgColor:"#FFF6F6",stamp:"https://b.yzcdn.cn/public_files/0f7ec67bfe06d07694d8342bb1f92cb1.png"}};o.a=Behavior({properties:{themeClass:{type:String,value:"",observer(e){var o=t[e]||{},{mainColor:r,borderColor:l,bgColor:a}=o,b="",n="",c="",s="";r&&l&&a&&(b="color: "+r+";",n="background-color: "+r+";",c="border: 1px solid "+l+";",s="background-color: "+a+";"),this.setYZData({themeConfig:o,themeMainStyle:b,themeBorderStyle:c,themeBgStyle:s,themeMainBgStyle:n}),this.themeClassChange&&this.themeClassChange(o)}}}})}})); 
 			}); 	require("packages/goods-list/components/ump/coupon/index.js");
 		__wxRoute = 'packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.js';	define("packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("WyMi",Object.assign({},require("~/v.js").modules,{WyMi:function(e,t,d){d.r(t);var i={props:{_opt:{type:Object,default:()=>{}},kdtId:{type:Object,default:()=>{}},uuid:{type:String,default:""}},methods:{handleItemClick(e){this.$emit("item-click",e)},showcaseHandleGoodsBuy(e){this.$emit("button-click",e)},handleItemImageLoaded(e){}},ud:!0},u=d("9ZMt");t.default=u.default.component(i)}})); 
 			}); 	require("packages/goods-list/rt/wsc-tee-dc-dc-goods-tee-local/components/GoodsTee.js");
 		__wxRoute = 'packages/goods-list/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.js';	define("packages/goods-list/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("gWs/",Object.assign({},require("~/v.js").modules,{"gWs/":function(t,e,s){s.r(e);var a=s("Fcif"),r=s("YeA1"),i=s("vgcL"),c=s("US/N"),n=s("ONqW"),h=s("w2Y9"),l=s.n(h),u=s("mQXz"),d=s.n(u),o=t=>{var e=d()(Object(a.a)({},t,{path:t.url}),"url");return Object(c.default)(e)},g=[],b={props:{needBindRelation:{type:Boolean,default:!0},sst:Number},data:()=>({shareData:{}}),created(){this.initData()},methods:{logProcess(){(4!==g.length||g.find(t=>t.includes("Err")))&&Object(n.a)().log({et:"custom",ei:"salesman_share_err",en:"分销员业务异常",params:{processLog:g}})},initSalesmanBiz(){(g=[]).push("initSalesmanBiz");try{this.ctx.env.getQueryAsync().then(t=>{g.push("getQueryAsync");var e,s="";try{var a=getApp(),{yzUserId:r}=a.getToken()||{};s=r}catch(t){g.push(("getUserIdErr "+t).slice(0,100))}try{var{route:c}=this.ctx.env,h=l.a.add(c,t),u=Object(n.a)().getLogParams();e={sst:this.sst,gst:Object(i.g)(this.sst),sourceUrl:h},Object(i.f)({request:o,logParams:u,userId:s,url:h})}catch(t){g.push((""+t).slice(0,100))}if(this.needBindRelation)try{g.push("bindSalesman"),Object(i.a)(e)}catch(t){g.push("bindSalesmanErr")}try{g.push("getSalesman"),Object(i.b)({},(t,e)=>{t||(this.shareData=e,this.ctx.event.emit("share:query",Object(i.d)(this.ctx.data.kdtId)))})}catch(t){g.push("getSalesmanErr")}this.logProcess()})}catch(t){this.logProcess()}},initData(){Object(r.e)(this,{setShareInfo:t=>{if(!this.shareData.seller)return t;var e={shareInfo:{link:t.path,title:t.title},kdtId:this.ctx.data.kdtId},s=Object(i.c)(e);return s=d()(Object(a.a)({},s,{path:s.link}),"link"),Object(a.a)({},t,s)}}),Object(r.b)(this,{kdtId:()=>{this.initSalesmanBiz()}})}},ud:!0},p=s("9ZMt");e.default=p.default.component(b)}})); 
 			}); 	require("packages/goods-list/rt/wsc-tee-salesman-salesman-share-block-local/rt/Main.js");
 		__wxRoute = 'packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.js';	define("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ZCLG",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{ZCLG:function(e,a,s){s.r(a);var t=s("4U5+"),r={name:"ump-tags",props:{showTags:{type:Array,default:[]},showDefaultTags:{type:Array,default:[]},maxNum:{type:Number,default:0}},data:()=>({colors:t.a}),computed:{normalTags(){return this.showTags.slice(0,this.maxNum)},defaultTags(){return this.showDefaultTags.slice(0,this.maxNum)}},ud:!0},u=s("9ZMt");a.default=u.default.component(r)}})); 
 			}); 	require("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/components/ump-tags/index.js");
 		__wxRoute = 'packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.js';	define("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UpYf",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{UpYf:function(e,t,a){a.r(t);var s=a("Fcif"),i=a("9ZMt"),r=a("Vg0o"),o=a("OK7I"),m=a.n(o),d=a("NHEX"),n=a.n(d),u=a("Ba3d"),h=a("73P+"),c={name:"goods-recommend",props:{bizName:String,show:{type:Boolean,default:!1},kdtId:{type:Number,default:0},buyerId:{type:Number,default:0},offlineId:{type:Number,default:0},loggerSpm:{type:String,default:".0"},loggerParams:{type:Object,default:{}},goodsNumber:{type:Number,default:6},maxGoodsNumber:{type:Number,default:20},layoutConfig:{type:Object,default:()=>({})},callbackConfig:{type:Object,default:()=>({})},titleConfig:{type:Object,default:()=>({})},pageRandomNumber:{type:String,default:m()(8)},componentIndex:{type:Number,default:0},customRecommendName:{type:String,default:"个性化推荐"},extraParams:{type:Object,default:()=>({})},showCornerMark:{type:Boolean,default:!1}},data(){return{ajaxing:!1,recommendList:[],curTitleConfig:{},showTitle:!1,loadingMore:!1,page:1,hasMore:!0,recommendName:this.customRecommendName,showMoreBtn:!1,listLoaded:!1}},mounted(){this.fetchList()},computed:{finished(){return!this.hasMore||!(this.maxGoodsNumber>0)||this.recommendList.length>=this.maxGoodsNumber},formatRecommendList(){return Object(h.b)(this.recommendList)},uuid(){return n()(this.loggerParams,"user.uuid","")}},methods:{jumpPage(){this.$emit("jump-page",{bizName:this.bizName})},getFetchExtraParams(){var e=Object(s.a)({storeId:this.offlineId,extraRecs:[],isMini:"web"!==i.default.getEnv()},this.extraParams),{storeId:t,extraRecs:a,isMini:r,goodsId:o}=e;return{storeId:t,extraRecs:a,isMini:r,goodsId:o}},fetchList(e){return Object(u.a)({kdtId:this.kdtId,buyerId:this.buyerId,pageNum:e||1,pageSize:this.goodsNumber,bizName:this.bizName,extraParams:this.getFetchExtraParams(),uuid:this.uuid}).then(t=>{var{list:a=[],hasMore:i}=t;this.hasMore=i;var o=Object(h.a)({list:Object(r.mapKeysToCamelCase)(a),curLength:this.recommendList.length,bannerOpt:{loggerSpm:this.loggerSpm,componentIndex:this.componentIndex,pageRandomNumber:this.pageRandomNumber},recommendName:this.recommendName}),m=[...this.recommendList,...o].slice(0,this.maxGoodsNumber).map((e,t)=>Object(s.a)({},e,{index:t}));setTimeout(()=>{this.listLoaded=!0},200),this.showMoreBtn=i&&m.length>=this.goodsNumber,(e||1===this.page)&&this.$emit("render-success",{hasMore:i,recommendList:m}),this.recommendList=m}).catch(()=>{this.$emit("load-failed")})},loadMore(){var e=this.page+1;this.loadingMore=!0,this.fetchList(e).then(()=>{this.loadingMore=!1,this.page=e})},handleItemClick(e){this.$emit("item-click",e)}}};t.default=i.default.component(c)}})); 
 			}); 	require("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-recommend/index.js");
 		__wxRoute = 'packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.js';	define("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("BjTb",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{BjTb:function(e,t,i){i.r(t);var d=i("9ZMt"),o=i("UC9k"),a=i("YeA1"),m={props:["item","kdtId","buyerId","offlineId","loggerSpm","loggerParams"],data:()=>({showItem:!0,showMoreBtn:!1,loaded:!1,maxGoodsNumber:10,goodsNumber:10,recommendName:"智能商品悬浮窗",layoutConfig:{type:"swipe",itemMargin:12}}),computed:{showcaseStyle(){return this.item.backgroundImage?"background-image: url("+this.item.backgroundImage+"); background-size: cover;":""}},methods:{handleLoadedFn(e){void 0===e&&(e={}),this.loaded=!0;var{hasMore:t,recommendList:i=[]}=e;0===i.length&&(this.showItem=!1),this.$emit("loaded",{bizName:this.item.bizName,recommendList:i})},handleItemClick(e){this.$emit("item-click",e)},jumpPage(e){var{bizName:t}=e;Object(a.a)().dmc.navigate(o.Biz2Dmc[t],{kdtId:this.kdtId,oid:this.offlineId})}},ud:!0};t.default=d.default.component(m)}})); 
 			}); 	require("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/components/goods-showcase-item/index.js");
 		__wxRoute = 'packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.js';	define("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/llc",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"/llc":function(e,t,s){s.r(t);var a=s("Fcif"),o=s("9ZMt"),i=s("YeA1"),h=s("cZBx"),r=s("UC9k"),c=s("jS8r"),d={name:"GoodsShowcase",data(){return{hasGoodsShowcase:!1,themeVars:"",kdtId:0,buyerId:0,offlineId:0,shopMetaInfo:{},loggerSpm:this.ctx.logger.getPageSpm(),loggerParams:this.ctx.logger.getLogParams(),show:!1,showComp:!1,showcaseListMap:{},showcaseItemList:Object(c.a)({showcaseItemList:r.SHOWCASE_ITEM_LIST,kdtId:this.kdtId,oid:this.offlineId})}},computed:{isEmpty(){return Object.keys(this.showcaseListMap).length===this.showcaseItemList.length&&Object.values(this.showcaseListMap).every(e=>Array.isArray(e)&&0===e.length)},customStyle(){return"background-color: #f7f8fa;"+this.themeVars}},watch:{shopMetaInfo(e){e&&this.fetchGoodsShowcaseIcon()},showcaseListMap(e){if(Object.keys(e).length===this.showcaseItemList.length){var t=Object.keys(e).reduce((t,s)=>[...t,...e[s].map(e=>e.loggerParams)],[]);this.ctx.logger.log({et:"view",ei:"view",en:"商品曝光",params:{view_objs:t}})}}},created(){var e=this;Object(i.b)(this,["themeVars","kdtId","buyerId","offlineId","shopMetaInfo","hasGoodsShowcase"]),this.ctx.event.listen("goods:showcase",function(t){void 0===t&&(t=!0),e.show=t,t&&(e.showComp=!0)})},methods:{close(){this.show=!1},handleLoaded(e){var{bizName:t,recommendList:s}=e;this.showcaseListMap=Object(a.a)({},this.showcaseListMap,{[t]:s||[]})},handleItemClick(e){var{alias:t,loggerParams:s,imageUrl:a,title:o,width:i,height:h,menberPrice:r}=e,{banner_id:c,alg:d}=s;Object.assign(s,{goods_name:o||"",menberPrice:r||0}),this.ctx.logger.log({et:"click",ei:"open_goods",en:"打开商品详情",params:s}),this.ctx.dmc.navigate("GoodsDetail",{alias:t,banner_id:c,alg:d},{bizParams:{pageType:"GoodsDetail",alias:t,image:{url:a,width:i,height:h},title:o}})},fetchGoodsShowcaseIcon(){var e=Object(c.b)("web"===o.default.getEnv()?r.URL_PATTERN_MAP_WEB:r.URL_PATTERN_MAP_MINI,this.ctx.env.route);if(!(r.HAS_GOODS_SHOWCASE_PAGE_TYPES.indexOf(e)>-1))return!1;Object(h.a)({kdtId:this.kdtId,pageType:e}).then(e=>{var{iconData:t}=e||{};t&&(this.ctx.data.openFloatGoods=!0)})}}};t.default=o.default.component(d)}})); 
 			}); 	require("packages/goods-list/rt/wsc-tee-statcenter-goods-showcase-block-local/rt/GoodsShowcase.js");
 		__wxRoute = 'packages/goods-list/search-result/exensions/page-setup/components/keys-map/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.js';	define("packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("EyD7",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{EyD7:function(e,r,t){t.r(r);var s=t("rqVN");Object(s.b)({options:{multipleSlots:!0},properties:{title:String,showKeys:Array},methods:{onKeyTap(e){var{currentTarget:{dataset:{text:r}}}=e;this.triggerEvent("click",{text:r})}}})}})); 
 			}); 	require("packages/goods-list/search-result/exensions/page-setup/components/keys-map/index.js");
 		__wxRoute = 'packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.js';	define("packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("LuY8",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{LuY8:function(t,e,s){s.r(e);var a=s("rqVN"),r=getApp();Object(a.b)({options:{multipleSlots:!0},properties:{themeClass:String,searchText:String,couponStatus:String,couponData:Object,logParams:Object,countDownNum:Number},data:{timer:null,curTime:new Date().getTime(),themeImage:""},attached(){this.countDown()},detached(){clearInterval(this.data.timer)},methods:{getPopupCloseLog(){return{et:"click",ei:"click_Popup_close",en:"发券弹窗关闭按钮点击",params:this.data.logParams}},putawayHandle(){this.triggerEvent("onstatus"),r.logger&&r.logger.log(this.getPopupCloseLog())},receivedHandle(){this.triggerEvent("received",this.data.countDownNum)},useHandle(){this.triggerEvent("use")},countDown(){var{countDownNum:t}=this.data;this.setYZData({timer:setInterval(()=>{t--,this.setYZData({countDownNum:t}),0===t&&(clearInterval(this.data.timer),this.triggerEvent("onstatus"))},1e3)})},onChange(t){var e=t.detail;e&&(e.hours=e.hours<10?"0"+e.hours:e.hours,e.minutes=e.minutes<10?"0"+e.minutes:e.minutes,e.seconds=e.seconds<10?"0"+e.seconds:e.seconds),this.setYZData({timeData:e})},onFinished(){this.triggerEvent("onstatus")}}})}})); 
 			}); 	require("packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/expansion/index.js");
 		__wxRoute = 'packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.js';	define("packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FwHG",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{FwHG:function(e,t,s){s.r(t);var a=s("rqVN"),i=getApp();Object(a.b)({options:{multipleSlots:!0},properties:{title:String,couponStatus:String,couponData:Object,logParams:Object},data:{curTime:new Date().getTime(),timeData:{},remindClass:"putaway-desc"},ready(){this.remindHandle()},methods:{getCloseLog(){return{et:"click",ei:"click_close",en:"发券浮层关闭按钮点击",params:this.data.logParams}},closeHandle(){this.triggerEvent("onstatus"),i.logger&&i.logger.log(this.getCloseLog())},receivedHandle(){this.triggerEvent("received")},useHandle(){this.triggerEvent("use")},onChange(e){var t=e.detail;t&&(t.hours=t.hours<10?"0"+t.hours:t.hours,t.minutes=t.minutes<10?"0"+t.minutes:t.minutes,t.seconds=t.seconds<10?"0"+t.seconds:t.seconds),this.setYZData({timeData:t})},onFinished(){this.triggerEvent("onstatus")},remindHandle(){this.data.couponData.validEndTime-this.data.curTime>36e5?this.setYZData({remindClass:"putaway-desc"}):this.setYZData({remindClass:"putaway-desc-remind"})}}})}})); 
 			}); 	require("packages/goods-list/search-result/exensions/page-setup/components/search-coupons/components/putaway/index.js");
 		__wxRoute = 'packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.js';	define("packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("jN6c",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{jN6c:function(a,e,t){t.r(e);var s=t("Fcif"),o=t("rqVN"),i=t("9Bnu"),n=t("DXqK"),c=t("rd5n"),d=getApp(),r={0:"card",1:"code"};Object(o.b)({options:{multipleSlots:!0},properties:{searchText:String,goodsList:Array,slg:String},data:{show:!0,isPutaway:!1,isClose:!1,isExpansion:!1,isGetCoupon:!1,themeClass:"th0",isAuthorized:!1,couponStatus:"unaccalimed",couponData:{},couponId:0,couponType:0,alias:0,logParams:{},countDownNum:10,iPhoneX:!1},async attached(){var a=await Object(i.a)(),e=a.mobile&&a.nicknameAndAvatar,t=await d.getShopTheme();this.setYZData({themeClass:t.themeClass,isAuthorized:e,iPhoneX:"iPhone-X"===d.deviceType}),this.showCouponHandle()},methods:{setLogHandle(a){d.logger&&d.logger.log(a)},getViewLog(){return{et:"view",ei:"view",en:"搜索发券弹窗曝光",params:this.data.logParams}},getReceiveLog(){return{et:"click",ei:"click_receive",en:"立即领取按钮点击",params:this.data.logParams}},getUseLog(){return{et:"click",ei:"click_use",en:"去使用按钮点击",params:this.data.logParams}},putawayHandle(){this.setYZData({isPutaway:!0})},closeHandle(){this.setYZData({isClose:!0})},updateCouponData(a,e,t){void 0===t&&(t=!1);var s={value:a.value_copywriting||this.data.couponData.value,unit:a.unit_copywriting||this.data.couponData.unit,name:a.use_threshold_copywriting||this.data.couponData.name};if("unaccalimed"===e){var o=a.start_time,i=a.end_time;s.validTime=Object(n.d)(o,"YYYY.MM.DD")+"-"+Object(n.d)(i,"YYYY.MM.DD")}if("received"===e&&a.validEndTime){var c=a.validStartTime,d=a.validEndTime;s.validTime=Object(n.d)(c,"YYYY.MM.DD")+"-"+Object(n.d)(d,"YYYY.MM.DD"),s.validEndTime=a.validEndTime,a.validEndTime-+new Date<=1728e5&&delete s.validTime}this.setYZData({couponData:s,couponStatus:e}),t&&setTimeout(()=>{this.setYZData({isExpansion:!0,isGetCoupon:!0},500)})},showCouponHandle(){this.data.searchText&&this.getCouponData()},getCouponData(){var a=[];this.data.goodsList.forEach(e=>{var t,s;a.push(null==e||null==(t=e.actionOpt)||null==(s=t.loggerParams)?void 0:s.goods_id)});var e={goodsIdList:a.slice(0,20).join(","),searchKeywords:this.data.searchText,source:"search_rcmd",bizName:"search_rcmd"};d.request({path:"wscshop/ump/coupon/search-coupon.json",query:e}).then(a=>{a&&!a.show&&a.ab_trace_id&&(this.setYZData({logParams:{component:"search_coupon_popup",abTraceId:a.ab_trace_id,slg:this.data.slg}}),this.setLogHandle(this.getViewLog())),a&&a.show?(this.setYZData({alias:a.activity_alias,logParams:{component:"search_coupon_popup",abTraceId:a.ab_trace_id,slg:this.data.slg}}),this.data.isAuthorized?(this.updateCouponData(a,"unaccalimed",!1),this.getCoupons()):this.updateCouponData(a,"unaccalimed",!0),this.setLogHandle(this.getViewLog())):this.setYZData({show:!1})}).catch(a=>{this.setYZData({show:!1})})},receivedHandle(a){a&&a.detail&&this.setYZData({countDownNum:+a.detail<2?3:a.detail}),this.getCoupons(),this.setLogHandle(this.getReceiveLog())},useHandle(){this.useCoupons(),this.setLogHandle(this.getUseLog())},getCoupons(){var a={alias:this.data.alias,source:"search_rcmd",bizName:"search_rcmd"};d.request({path:"wscshop/ump/coupon/receive-search-coupon.json",data:a,method:"POST"}).then(a=>{if(a){var e={validEndTime:+a.valid_end_time,validStartTime:+a.valid_start_time};this.setYZData({couponId:a.coupon_id,couponType:a.coupon_type,isGetCoupon:!1}),this.updateCouponData(Object(s.a)({},e),"received",!0)}else wx.showToast({title:"领取失败",icon:"none"})}).catch(a=>{wx.showToast({title:a.msg||"领取失败",icon:"none"})})},useCoupons(){var a={couponId:this.data.couponId,groupType:r[this.data.couponType],searchKeyword:this.data.searchText};d.request({path:"wscump/coupon/coupon_use_redirect.json",query:a}).then(a=>{a&&(a.h5Url.indexOf("showcase/homepage")>-1?this.setYZData({isClose:!0}):Object(c.b)(a.weappUrl))}).catch(a=>{wx.showToast({title:a.msg||"领取失败",icon:"none"})})}}})},rd5n:function(a,e,t){t.d(e,"b",function(){return c}),t.d(e,"a",function(){return d});t("Fcif");var s=t("taYb"),o=t("2wjL"),i=t("a1Mm"),n=t("GFa9");t("DXqK"),t("1Uvd"),t("xyw3"),t("AqAW"),getApp();s.a.toCamelCase,s.a.toSnakeCase,i.a;function c(a){n.a.navigate({url:a})}function d(a){return void 0===a&&(a={}),o.a.add("/pages/goods/detail/index",a)}}})); 
 			}); 	require("packages/goods-list/search-result/exensions/page-setup/components/search-coupons/index.js");
 		__wxRoute = 'packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.js';	define("packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("PmE5",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{PmE5:function(e,s,t){t.r(s);var r=t("7/pW"),o=t("VmHG");Object(r.a)({options:{styleIsolation:"shared"},data:{},properties:{},observers:{},attached(){Object(o.d)(this,["isEmpty","isShowProducts","goodsOpt"]),Object(o.b)(this,["handleRootTap"])},methods:{}})}})); 
 			}); 	require("packages/goods-list/search-result/exensions/page-setup/widgets/empty-block/rt/index.js");
 		__wxRoute = 'packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.js';	define("packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("uFxa",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{uFxa:function(e,o,t){t.r(o);var s=t("7/pW"),a=t("VmHG");Object(s.a)({options:{styleIsolation:"shared"},data:{protocolIndex:10001,noAutoAuth:!1},properties:{},observers:{},attached(){Object(a.d)(this,["keyword","isShowProducts","isSupportGoodsRecommend","recommendHasData","showRecommend","layoutConfig","slg","goodsOpt","showShareFloating","listQuery","totalAlias"]),Object(a.b)(this,["handleRootTap","setGoodsViewLog"])},methods:{onAfterload(e){var{detail:o}=e,{recommendList:t=[]}=o;t.length<=0?this.setYZData({recommendHasData:!1}):this.setGoodsViewLog(t,"search")}}})}})); 
 			}); 	require("packages/goods-list/search-result/exensions/page-setup/widgets/search-result-bottom/rt/index.js");
 		__wxRoute = 'packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.js';	define("packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Ttd/",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"Ttd/":function(e,s,t){t.r(s);var a=t("7/pW"),r=t("VmHG"),i=getApp();Object(a.a)({options:{styleIsolation:"shared"},data:{},properties:{},observers:{},attached(){Object(r.d)(this,["inputValue","keyword","focused","hotSearchKeys","isShowProducts","searchHistory","goodsOpt"]),Object(r.b)(this,["setVal","fetchProductList","handleRootTap"])},methods:{onCloseTap(){var{items:e=[]}=this.data.goodsOpt;e.length>0&&this.setVal({isShowProducts:!0})},onSearchKeyTap(e){var{detail:{text:s}}=e;s&&(setTimeout(()=>{this.setVal({keyword:s,inputValue:s})},100),this.searchDone({detail:s}))},searchChange(e){var{detail:s=""}=e;this.setVal({inputValue:s})},searchDone(e){var{detail:s=""}=e;this.setVal({keyword:s,page:1}),i.logger.log({et:"click",ei:"search",en:"搜索",params:{words:s}}),this.searchSaveHistory(s),this.fetchProductList()},searchFocus(){this.handleSearchClick(),this.setVal({isShowProducts:!1,focused:!0})},searchSaveHistory(e){if(e){var s=this.data.searchHistory.filter(s=>s!==e);s.unshift(e),s=s.slice(0,10),this.setVal({searchHistory:s}),wx.setStorage({key:"search-history",data:s})}},onCancelFocus(){var{items:e=[]}=this.data.goodsOpt;e.length>0?this.setVal({isShowProducts:!0,focused:!1}):wx.navigateBack()},searchHandleClearHistory(){this.setVal({searchHistory:[]}),wx.removeStorage({key:"search-history"})},handleSearchClick(){wx.redirectTo({url:"/packages/shop/search-page/index?keepWords="+encodeURIComponent(this.data.inputValue)+"&isFromList=1"})}}})}})); 
 			}); 	require("packages/goods-list/search-result/exensions/page-setup/widgets/search-result-top/rt/index.js");
 		__wxRoute = 'packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.js';	define("packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QJL9",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{QJL9:function(e,s,t){t.r(s);var o=t("7/pW"),d=t("oNZJ"),a=t("9mFz"),r=getApp(),i={TAG_CONFIG:d.o,ALL_GOODS_CONFIG:d.b,SERACH_RANTA_CONFIG:d.k};Object(o.a)({data:{kdt_id:r.getKdtId(),uuid:"",goodsOpt:d.b},properties:{pageType:{type:String,observer:"pageTypeChange"}},observers:{},methods:{pageTypeChange(e){this.setYZData({goodsOpt:i[e]})},handleItemImageLoaded(e){void 0===e&&(e={}),this.ctx.process.invoke("handleItemImageLoaded",e)},handleItemClick(e){this.ctx.process.invoke("handleItemClick",e)},showcaseHandleGoodsBuy(e){this.ctx.process.invoke("showcaseHandleGoodsBuy",e)}},attached(){Object(a.b)(this,["uuid","goodsOpt"])}})}})); 
 			}); 	require("packages/goods-list/tag/exensions/dc-goods/widgets/dc-goods-main/rt/index.js");
 		__wxRoute = 'packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.js';	define("packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("lORy",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{lORy:function(t,e,a){a.r(e);var o=a("Fcif"),i=a("7/pW"),s=a("9mFz"),r=a("oNZJ");Object(i.a)({data:{filters:[{title:"综合",value:""},{title:"上新",value:"createdTime"}],layoutType:"two",themeClass:""},properties:{isShowLayoutChange:{type:Boolean,value:!1}},methods:{handleFilterChange(t){this.ctx.process.invoke("handleFilterChange",t)},handleChangeLayoutType(){var t="two"===this.data.goodsOpt.layoutOpt.type;if(this.data.goodsOpt.items.length){this.setYZData({layoutType:t?"one":"two"});var e={};this.data.goodsOpt.isTagPage||(t?e.default=Object(o.a)({},Object(r.n)({oneHeight:16,twoWidth:16,threeWidth:73,threeMargin:"60px 0 12px 0",areaHeight:0}),{layoutType:"one",layout:"horizontal"}):e.two=Object(r.n)());var a=t?{type:"one",itemMargin:16,layoutMargin:12}:{type:"two",itemMargin:8,layoutMargin:8};this.ctx.process.invoke("handleChangeLayoutType",{"goodsOpt.itemCardOpt.type":"card","goodsOpt.itemCardOpt.layout":t?"horizontal":"vertical","goodsOpt.itemCardOpt.layoutType":t?"one":"two","goodsOpt.layoutOpt":Object(o.a)({},this.data.goodsOpt.layoutOpt,a),"goodsOpt.skeletonOpt":e})}}},observers:{},attached(){this.setYZData({commonFilters:this.data.filters.map(t=>Object(o.a)({},t)),currentFilter:parseInt(this.data.defaultFilter,10)}),Object(s.b)(this,["filters","themeClass","goodsOpt"])}})}})); 
 			}); 	require("packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.js");
 		__wxRoute = 'packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.js';	define("packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("PjTC",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{PjTC:function(t,e,a){a.r(e);var o=a("7/pW"),s=a("VmHG"),r=a("9mFz");Object(o.a)({data:{protocolIndex:10001,noAutoAuth:!1,showShopStatus:!0,showServiceDue:!1,isRetailShelf:!1,themeTag:{},themeColors:{},tagStyle:""},properties:{},observers:{},attached(){Object(r.b)(this,["themeTag","themeColors"]),Object(s.d)(this,["isEmpty","showSearchBar","orderBy","hasLoaded","activeName","groupData","isAllGroupShow","navBarHeight","goodsOpt","stickyHeight"]),this.handleTagStyle(),Object(s.b)(this,["setVal","fetchProductList","handleRootTap"])},methods:{showAllGroup(){var{isAllGroupShow:t}=this.data;this.setVal({isAllGroupShow:!t}),this.selectComponent(".js-dropdown-item").toggle(!t)},handleTabChange(t){this.setVal({page:1,activeName:t.detail.name}),setTimeout(()=>{wx.pageScrollTo({scrollTop:0,duration:0}),this.fetchProductList()},0),this.data.isAllGroupShow&&this.showAllGroup()},handleClickTag(t){var{key:e}=t.currentTarget.dataset;this.setVal({page:1,activeName:e}),setTimeout(()=>{wx.pageScrollTo({scrollTop:0,duration:0}),this.fetchProductList()},0),this.showAllGroup()},handleTagStyle(){var{themeTag:t,themeColors:e}=this.data,a=t.plain?e["tag-text"]:"transparent",o=t.plain?"#DCDEE0":"transparent",s=t.plain?"#fff":e["neutral-bg-main"]||"#f7f8fa",r=t.plain?"#fff":e["tag-bg"]||"#f7f8fa";this.setYZData({tagStyle:"--tag-active-border: "+a+"; --tag-border: "+o+"; --tag-bg: "+s+"; --tag-active-bg: "+r})},onCloseDropdown(){var{isAllGroupShow:t}=this.data;t&&this.setVal("isAllGroupShow",!t)}}})}})); 
 			}); 	require("packages/goods-list/tag/exensions/page-setup/widgets/goods-list-tag-page-setup/rt/index.js");
 		__wxRoute = 'packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.js';	define("packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/jyq",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"/jyq":function(e,r,o){o.r(r);var t=o("7/pW");Object(t.a)({data:{searchConfig:{border_style_color:"#f9f9f9",border_style_height:40,border_style_method:"0",color:"#fff",hot_search_keys:[],hot_search_keys_new:[],position_show_method:"1",position_type:"1",show_search_component:"1",text_align_method:"0",text_color:"#999",type:"search",z_index:121}},properties:{},observers:{},attached(){},methods:{}})}})); 
 			}); 	require("packages/goods-list/tag/exensions/search-bar/widgets/search-bar-main/rt/index.js");
 		__wxRoute = 'packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.js';	define("packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("u8LA",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{u8LA:function(e,t,r){r.r(t);var s=r("7/pW"),a=r("9mFz");Object(s.a)({data:{showShareFloating:!1,listQuery:{},totalAlias:[],iconUrl:"https://b.yzcdn.cn/goods_share/share-floating.png"},properties:{cloudConfig:{type:Object,observer:"handleSetIconUrl"}},attached(){Object(a.b)(this,["showShareFloating","listQuery","totalAlias"])},methods:{handleSetIconUrl(e){e&&e.icon&&this.setYZData({iconUrl:e.icon})}}})}})); 
 			}); 	require("packages/goods-list/tag/exensions/share-floating/widgets/share-floating-main/rt/index.js");
 		__wxRoute = 'packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.js';	define("packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Oc+h",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"Oc+h":function(r,a,e){e.r(a);var s=e("7/pW"),t=e("9mFz");Object(s.a)({data:{showTab:!1,navBarTitle:"",canShowNavBar:!1,listQuery:{},totalAlias:[]},properties:{shareFrom:Number},observers:{},attached(){Object(t.b)(this,["showTab","navBarTitle","canShowNavBar","listQuery","totalAlias"])},methods:{}})}})); 
 			}); 	require("packages/goods-list/tag/exensions/share-tab/widgets/share-tab-main/rt/index.js");
 		__wxRoute = 'packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.js';	define("packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/GgF",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"/GgF":function(e,s,r){r.r(s);var t=r("7/pW"),o=r("9mFz"),a=getApp();Object(t.a)({data:{shop:a.$store.state.shop,shopBlockInfo:{}},properties:{},observers:{},attached(){Object(o.b)(this,["shopBlockInfo"])},methods:{}})}})); 
 			}); 	require("packages/goods-list/tag/exensions/shop-block/widgets/shop-block-main/rt/index.js");
 		__wxRoute = 'packages/goods-list/all/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/all/index.js';	define("packages/goods-list/all/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("BKzg",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"/vm6":function(e,a){},"0guW":function(e,a){},"3v4F":function(e,a){},"87nt":function(e,a){},AiY9:function(e,a){},BKzg:function(e,a,t){t.r(a);t("EzHl"),t("HPig")},DLGB:function(e,a){},EYwr:function(e,a){},GZxp:function(e,a){},JIO9:function(e,a,t){t.d(a,"a",function(){return E});var i=t("+I+c"),n=t("Fcif"),o=t("9ZMt"),s=t("US/N"),r=t("hHpg"),l=t("xers"),c=t.n(l),d=t("w2Y9"),u=t.n(d),p=t("tuFO"),g=t.n(p),v=t("4c+U"),m=t("ONqW"),f=e=>{var{videoDynamicParams:a,linkTitle:t}=e;return Object(n.a)({},a,{image_url:null==e?void 0:e.imageUrl,link_title:t})},h=t("YeA1"),b=t("7WUL"),O=t("SVbq"),_=t("tmLU"),j=(t("4jn8"),t("2wjL")),y=t("R18q"),k=o.default.getApp();function w(e){var a=k.getKdtId();Object(_.c)({navigatePath:"retail-shelf",navigateCb:t=>{setTimeout(()=>{y.a.mark.start("retail_shelf_init_"+k.globalData.shelfParams.mode),y.a.mark.start("retail_shelf_config");var i="/"+e+"&prefetchKey="+t+"&prefetchKdtId="+a;o.default.$native.navigateTo({url:i})},150)},prefetchCb:()=>{var a,t=j.a.getAll(e);return a={mode:t.mode},Object(s.default)({path:"retail/h5/miniprogram/shelf-config/getFirstLevelConfigs",method:"POST",data:Object(n.a)({},a,{useSwitch:"v2",supportUnavailableGoods:1})})}})}var C=(e,a)=>{o.default.$native.getSetting({success:t=>{var i=t.authSetting["scope.userLocation"];void 0===i||!0===i?o.default.$native.getLocation({type:"gcj02",fail:()=>{null!=a&&a.handleShowAuthDialog&&a.handleShowAuthDialog()},success:()=>{w(e)}}):!1===i&&w(e)}})},T=(e,a)=>{var{linkType:t,linkUrl:i}=e;[b.d.SELF,b.d.TAKEOUT].includes(t)?(k.globalData.shelfParams={mode:b.e[t]},C(b.f[t],a)):[b.d.SCAN_GO,b.d.FREE_GO].includes(t)?(y.a.mark.start("scan_order_decorate"),o.default.navigate({url:"/"+i})):[b.d.SHELF_GOODS,b.d.SHELF_GROUP].includes(t)?(e=>{var{linkId:a,linkType:t,alias:i,extraData:n={}}=e,o="shelf_goods"===t,s=((e,a,t)=>e&&a&&t?a.includes(1)&&t.includes(1)?0:1:0)(o,n[o?"groupSupportDeliveryType":"deliveryType"],o?n.goodSupportDeliveryType:[1,2,3]),r={mode:s};k.globalData.shelfParams={mode:s},"shelf_goods"===t&&Object.assign(r,{fromShared:1,sharedGoodsIdProp:a,sharedGoodsAliasProp:i}),C(u.a.add(b.g,r))})(e):t===b.d.WX_SCAN_CODE&&(k.logger&&k.logger.log({et:"custom",ei:"click_wx_scan_code",en:"点击扫一扫链接"}),wx.scanCode({success:e=>{e.path?(Object(r.a)({type:"success",message:"识别成功，正在跳转",duration:0}),wx.navigateTo({url:"/"+e.path,complete:()=>{r.a.clear()}})):r.a.fail("仅能扫此商家桌码/店铺码哦")},fail:()=>{r.a.error("识别失败")}}))},x=["type"],S=getApp(),P=["/pages/home/dashboard/index","/pages/goods/cart/index","/pages/usercenter/dashboard/index","/pages-retail/usercenter/dashboard-v2/index"],I=1,L=2,A=(e,a)=>{"web"===o.default.getEnv()?a&&o.default.navigate({url:a}):e&&o.default.navigate({url:e})};var E=function(e,a){void 0===a&&(a={});var t,{dmc:l}=Object(h.a)(),{type:d=""}=e,p="",_=!1,{alias:j,linkType:y="",linkId:k="",linkUrl:w="",linkTitle:C="",extraData:E={},query:U={},goodsAlias:D}=e,{kdtId:G,banner_id:$,imageUrl:M,goodsPreloadOpt:F,title:W}=a,q={kdt_id:G},R={};if($&&(R.banner_id=$),"chat"===(d=y||d)){if("web"===o.default.getEnv()&&a){var H=Object(v.a)(a);H&&l.navigate(u.a.add(H,R))}}else if("homepage"===d)l.switchTab("Home",Object(n.a)({},R,q)).catch(()=>{l.navigate("Home",Object(n.a)({},R,q))});else if("goods"===d&&j){var{image:K={}}=F||{};l.navigate("GoodsDetail",Object(n.a)({alias:j},U,R),{bizParams:{alias:j,image:{url:M||K.url,width:K.width,height:K.height},title:W}})}else if("feature"===d&&j){var{featureSource:N,kdtId:z}=E;if(S.isChainStoreSync()&&N===I&&+z!=+S.getKdtId()&&Object(O.x)({sceneId:O.d.FEATURE,sceneSource:"CUSTOM"}),N===I)return void l.navigate("Feature",Object(n.a)({alias:j,kdtId:z},R));if(N===L){var B=Object(n.a)({alias:j},R),Y=(t=getCurrentPages()).length>0?t[t.length-1].route:"";return Object(O.u)(Y)&&(B.shopAutoEnter=4),void l.navigate("Feature",B)}l.navigate("Feature",Object(n.a)({alias:j},R))}else if("tag"===d){var X=j?{alias:j}:u.a.getAll(w);X.alias&&l.navigate("GoodsTag",Object(n.a)({alias:X.alias,title:C},R))}else if("cart"===d)l.switchTab("Cart",Object(n.a)({},R,q)).catch(()=>{l.navigate("Cart",Object(n.a)({},R,q))});else if("usercenter"===d)l.switchTab("Usercenter",Object(n.a)({},R,q)).catch(()=>{l.navigate("Usercenter",Object(n.a)({},R,q))});else if("shopnote"===d)l.switchTab("Shopnote",Object(n.a)({},R,q)).catch(()=>{l.navigate("Shopnote",Object(n.a)({},R,q))});else if("allgoods"===d)l.navigate("AllGoodsList",Object(n.a)({title:C},R));else if("coupon"===d)l.navigate("CouponDetail",Object(n.a)({id:e.link_id||e.linkId,type:7===(e.coupon_type||e.couponType)?"promocard":""},R));else if("point_card"===d)A("/packages/pointstore/goods-details/index?goods_id="+e.pointGoodsId+"&"+$+"="+$,w);else if("pointsstore"===d)l.navigate("PointGoodsList",Object(n.a)({},R,q));else if("seckill"===d)"web"===o.default.getEnv()&&w?A("",""+w):"web"===o.default.getEnv()?l.navigate("Seckill",Object(n.a)({alias:D,ump_alias:j,ump_type:"seckill",activityType:"seckill"},U,q)):l.navigate("Seckill",Object(n.a)({alias:j},D?{goodsAlias:D}:{},R));else if("bargain"===d)l.navigate("GoodsDetail",Object(n.a)({alias:j,umpType:e.umpType||"",activityId:e.activityId},R));else if("paidcolumn"===d)l.navigate("PaidContentColumn",Object(n.a)({alias:j},R));else if("paidcontent"===d)l.navigate("PaidContentContent",Object(n.a)({alias:j},R));else if("mypaidcontent"===d)l.navigate("PaidContentList",Object(n.a)({},R,q));else if("paidlive"===d)l.navigate("PaidContentLive",Object(n.a)({alias:j},R));else if("allcourse"===d)l.navigate("EduGoodsList",Object(n.a)({},R,q));else if("course"===d||"educourse"===d||"allofflinecourse"===d||"eduappointment"===d||"course_group"===d||"course_category"===d||"edumoments"===d){if("web"===o.default.getEnv())A("",w);else{var J=w.replace(/^http(s)?:\/\/shop\d+-?\d+/,"https://h5");l.navigate("EduWebview",Object(n.a)({targetUrl:J},R))}}else if("link"===d){var{linkUrl:Q}=e;Q&&/mp.weixin.qq.com\/s/.test(Q)&&l.navigate("CommonWebview",Object(n.a)({src:Q},R))}else if("weapplink"===d&&"1"===E.linkType){"/"!==(p=E.myWeappLink)[0]&&(p="/"+p);var V=p.split("?")[0];if(P.indexOf(V)>-1&&(_=!0),0===(p=u.a.remove(p,"shopAutoEnter")).indexOf("/pages/common/blank-page/index")){var Z=u.a.getAll(p);if(Z.weappSharePath){var ee=decodeURIComponent(Z.weappSharePath);ee=u.a.remove(ee,"shopAutoEnter"),Z.weappSharePath=ee,p=u.a.add("/pages/common/blank-page/index",Z)}}if(!c()(a)&&!_){var{banner_id:ae}=a;p=u.a.add(p,{banner_id:ae})}o.default.navigate({url:p}).catch(()=>{wx.reLaunch({url:p})})}else if("weapplink"===d&&"2"===E.linkType)+E.useShortLink||+E.use_short_link?o.default.$native.navigateToMiniProgram({shortLink:E.shortLink||E.short_link}):o.default.$native.navigateToMiniProgram({appId:E.otherWeappAppid||E.other_weapp_appid,path:E.otherWeappLink||E.other_weapp_link});else if("calendar_checkin"===d)l.navigate("Checkin",Object(n.a)({},q,R));else if("zodiac"===d)l.navigate("LuckyLottery",Object(n.a)({alias:j},R));else if("shopnote_detail"===d)l.navigate("ShopnoteDetail",Object(n.a)({noteAlias:j},R));else if("mp_article"===d)l.navigate("MpArticle",Object(n.a)({noteAlias:j},R));else if("hotellist"===d||"recharge_center"===d||"point_coupon"===d||"room_typelist"===d||"combolist"===d)"web"===o.default.getEnv()?A("",w):l.navigate("CommonWebview",Object(n.a)({src:w},R));else if("period_list"===d)l.navigate("PeriodBuyList",Object(n.a)({},q,R));else if("point_store"===d)l.navigate("PointGoodsList",Object(n.a)({},q,R));else if("groupon"===d||"collector_card"===d||"gift_card"===d)w&&o.default.navigate({url:w});else if("weapp_marketing_page"===d||"marketing_page"===d)l.navigate("MarketingPage",Object(n.a)({},q,R,{id:E.id||""}));else if("survey"===d||"guaguale"===d||"history"===d)A("",w);else if("video_number"===d){var te=o.default.$native.getStorageSync("channelsLiveInfo")||"";if(!te)return;var{feedId:ie,nonceId:ne}=JSON.parse(te);o.default.$native.openChannelsLive&&o.default.$native.openChannelsLive({feedId:ie,nonceId:ne,finderUserName:k})}else if("social_fans"===d){var{qrcode:oe}=e,se=g()(u.a.add("/v3/message/live-qrcode/member",{kdtId:G,activitiesId:oe}),"h5",G);o.default.$native.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(se)})}else if("weapp_web_link"===d)A(u.a.add(w,R),u.a.add(w,Object(n.a)({},q,R)));else{if("red-package"===d)return o.default.$native.showRedPackage({url:w}),{};if("member_code"===d)o.default.$native.navigateTo({url:"/packages/member-code/index"});else if("vipcenter"===d)o.default.$native.navigateTo({url:"/packages/shop/levelcenter/free/index"});else if("pay_vipcenter"===d)o.default.$native.navigateTo({url:"/packages/shop/levelcenter/plus/index"});else if("shop_ranking_list"===d){var{tabType:re}=e;if(re){var le=g()(u.a.add("/wscshop/showcase/shop-ranking-list",{type:re}),"h5",G);o.default.$native.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(le)})}}else if("video_number_dynamic"===d){var{}=e,ce=Object(i.a)(e.videoDynamicParams,x);(e=>{var a=f(e);Object(m.a)().log({et:"click",ei:"wxvideo_video_click",en:"视频号动态点击",params:a})})(e),o.default.$native.openChannelsActivity&&o.default.$native.openChannelsActivity(Object(n.a)({},ce,{success:()=>{(e=>{var a=f(e);Object(m.a)().log({et:"custom",ei:"wxvideo_video_jump_success",en:"视频号动态跳转成功",params:a})})(e)},fail:a=>{((e,a)=>{var t=f(e);Object(m.a)().log({et:"custom",ei:"wxvideo_video_jump_fail",en:"视频号动态跳转失败",params:Object(n.a)({},t,{error_msg:null==a?void 0:a.errMsg})})})(e,a)}}))}else if("storelist"===d||"nearby_store_way"===d)o.default.$native.navigateTo({url:"/packages/shop/physical-store/index"});else if("goods_classify"===d)l.navigate("CommonWebview",Object(n.a)({src:w},R));else if(Object.values(b.d).includes(d)){var{context:de}=a;T(e,de)}else["booking_mall","express_mall"].includes(d)&&Object(s.default)({method:"GET",path:"wscdeco/decorate-api/getMallFeatureByType.json",data:{type:d}}).then(e=>{var{alias:a}=e;a?l.navigate("Feature",{alias:a}):Object(r.a)("未启用相关微页面")})}}},JnEW:function(e,a){},"K0L/":function(e,a){},LniI:function(e,a){},ML4D:function(e,a){},MytQ:function(e,a){},P1Ym:function(e,a){},RmQ0:function(e,a){},SlE4:function(e,a){},cqgp:function(e,a,t){var i=function(){return(i=Object.assign||function(e){for(var a,t=1,i=arguments.length;t<i;t++)for(var n in a=arguments[t])Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n]);return e}).apply(this,arguments)};a.a=function(e){var a=e.profitRange,t=void 0===a?[]:a,n=e.commissionSendType,o=void 0===n?0:n,s=e.customPointsName,r=void 0===s?"积分":s,l=e.commissionConfigDTO,c=t[0],d=t[1],u=function(e){var a=e.sendType,t=e.pointsName,i=e.config,n=e.maxCommission,o=e.minCommission,s=!!a;if(s&&i){var r=i.everyMoneyFen,l=void 0===r?0:r,c=i.points,d=void 0===c?0:c;n=parseInt(String(Math.floor(n/l)*d),10),o=parseInt(String(Math.floor(o/l)*d),10)}else n/=100,o/=100;return{maxCommissionStr:s?""+n+t:"¥"+n,minCommissionStr:s?""+o+t:"¥"+o,maxCommissionAmount:n,minCommissionAmount:o}}({sendType:o,pointsName:r,config:l,maxCommission:d=d||c,minCommission:c}),p=u.maxCommissionStr,g=u.minCommissionStr,v=u.maxCommissionAmount,m=v!==u.minCommissionAmount,f={commissionText:"分享后最高赚"+p,commissionRangeText:"分享后预计可赚 "+g+" - "+p,commissionRange:t,maxCommission:v,unit:r,maxCommissionStr:v>0?p:"",isMultiCommission:m};return i(i({},f),{compatibleCommissionText:m?f.commissionRangeText:f.commissionText,compatibleCommission:m?g+" - "+p:p})}},cxMM:function(e,a){},d6eC:function(e,a,t){a.a=function(e,a,t){void 0===a&&(a=""),void 0===t&&(t=0);var i={};return e&&0!==e.length&&"string"==typeof a?(e.forEach((e,n)=>{var o=t+n;i[a?a+"["+o+"]":o]=e}),i):i}},gKWa:function(e,a){},jHjV:function(e,a,t){function i(e,a,t){for(var i=a.split("."),n=e,o=0;o<i.length-1;o++){var s=i[o];Object.prototype.hasOwnProperty.call(n,s)&&"object"==typeof n[s]||(n[s]={}),n=n[s]}n[i[i.length-1]]=t}t.d(a,"a",function(){return i})},jS7c:function(e,a){},lOCs:function(e,a){},n0bX:function(e,a){},oWIT:function(e,a){},rPml:function(e,a){},vXaX:function(e,a){},wHg8:function(e,a){}})); 
 			}); 	require("packages/goods-list/all/index.js");
 		__wxRoute = 'packages/goods-list/search-result/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/search-result/index.js';	define("packages/goods-list/search-result/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("IFOY",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"/vm6":function(e,a){},"0guW":function(e,a){},"3v4F":function(e,a){},"87nt":function(e,a){},AiY9:function(e,a){},DLGB:function(e,a){},IFOY:function(e,a,t){t.r(a);t("BIHN"),t("EpCc")},JIO9:function(e,a,t){t.d(a,"a",function(){return E});var i=t("+I+c"),n=t("Fcif"),o=t("9ZMt"),s=t("US/N"),r=t("hHpg"),l=t("xers"),c=t.n(l),d=t("w2Y9"),u=t.n(d),p=t("tuFO"),g=t.n(p),v=t("4c+U"),m=t("ONqW"),f=e=>{var{videoDynamicParams:a,linkTitle:t}=e;return Object(n.a)({},a,{image_url:null==e?void 0:e.imageUrl,link_title:t})},h=t("YeA1"),b=t("7WUL"),O=t("SVbq"),_=t("tmLU"),j=(t("4jn8"),t("2wjL")),y=t("R18q"),k=o.default.getApp();function w(e){var a=k.getKdtId();Object(_.c)({navigatePath:"retail-shelf",navigateCb:t=>{setTimeout(()=>{y.a.mark.start("retail_shelf_init_"+k.globalData.shelfParams.mode),y.a.mark.start("retail_shelf_config");var i="/"+e+"&prefetchKey="+t+"&prefetchKdtId="+a;o.default.$native.navigateTo({url:i})},150)},prefetchCb:()=>{var a,t=j.a.getAll(e);return a={mode:t.mode},Object(s.default)({path:"retail/h5/miniprogram/shelf-config/getFirstLevelConfigs",method:"POST",data:Object(n.a)({},a,{useSwitch:"v2",supportUnavailableGoods:1})})}})}var C=(e,a)=>{o.default.$native.getSetting({success:t=>{var i=t.authSetting["scope.userLocation"];void 0===i||!0===i?o.default.$native.getLocation({type:"gcj02",fail:()=>{null!=a&&a.handleShowAuthDialog&&a.handleShowAuthDialog()},success:()=>{w(e)}}):!1===i&&w(e)}})},T=(e,a)=>{var{linkType:t,linkUrl:i}=e;[b.d.SELF,b.d.TAKEOUT].includes(t)?(k.globalData.shelfParams={mode:b.e[t]},C(b.f[t],a)):[b.d.SCAN_GO,b.d.FREE_GO].includes(t)?(y.a.mark.start("scan_order_decorate"),o.default.navigate({url:"/"+i})):[b.d.SHELF_GOODS,b.d.SHELF_GROUP].includes(t)?(e=>{var{linkId:a,linkType:t,alias:i,extraData:n={}}=e,o="shelf_goods"===t,s=((e,a,t)=>e&&a&&t?a.includes(1)&&t.includes(1)?0:1:0)(o,n[o?"groupSupportDeliveryType":"deliveryType"],o?n.goodSupportDeliveryType:[1,2,3]),r={mode:s};k.globalData.shelfParams={mode:s},"shelf_goods"===t&&Object.assign(r,{fromShared:1,sharedGoodsIdProp:a,sharedGoodsAliasProp:i}),C(u.a.add(b.g,r))})(e):t===b.d.WX_SCAN_CODE&&(k.logger&&k.logger.log({et:"custom",ei:"click_wx_scan_code",en:"点击扫一扫链接"}),wx.scanCode({success:e=>{e.path?(Object(r.a)({type:"success",message:"识别成功，正在跳转",duration:0}),wx.navigateTo({url:"/"+e.path,complete:()=>{r.a.clear()}})):r.a.fail("仅能扫此商家桌码/店铺码哦")},fail:()=>{r.a.error("识别失败")}}))},S=["type"],x=getApp(),I=["/pages/home/dashboard/index","/pages/goods/cart/index","/pages/usercenter/dashboard/index","/pages-retail/usercenter/dashboard-v2/index"],P=1,A=2,L=(e,a)=>{"web"===o.default.getEnv()?a&&o.default.navigate({url:a}):e&&o.default.navigate({url:e})};var E=function(e,a){void 0===a&&(a={});var t,{dmc:l}=Object(h.a)(),{type:d=""}=e,p="",_=!1,{alias:j,linkType:y="",linkId:k="",linkUrl:w="",linkTitle:C="",extraData:E={},query:U={},goodsAlias:D}=e,{kdtId:F,banner_id:G,imageUrl:$,goodsPreloadOpt:M,title:q}=a,R={kdt_id:F},W={};if(G&&(W.banner_id=G),"chat"===(d=y||d)){if("web"===o.default.getEnv()&&a){var N=Object(v.a)(a);N&&l.navigate(u.a.add(N,W))}}else if("homepage"===d)l.switchTab("Home",Object(n.a)({},W,R)).catch(()=>{l.navigate("Home",Object(n.a)({},W,R))});else if("goods"===d&&j){var{image:H={}}=M||{};l.navigate("GoodsDetail",Object(n.a)({alias:j},U,W),{bizParams:{alias:j,image:{url:$||H.url,width:H.width,height:H.height},title:q}})}else if("feature"===d&&j){var{featureSource:K,kdtId:Y}=E;if(x.isChainStoreSync()&&K===P&&+Y!=+x.getKdtId()&&Object(O.x)({sceneId:O.d.FEATURE,sceneSource:"CUSTOM"}),K===P)return void l.navigate("Feature",Object(n.a)({alias:j,kdtId:Y},W));if(K===A){var B=Object(n.a)({alias:j},W),J=(t=getCurrentPages()).length>0?t[t.length-1].route:"";return Object(O.u)(J)&&(B.shopAutoEnter=4),void l.navigate("Feature",B)}l.navigate("Feature",Object(n.a)({alias:j},W))}else if("tag"===d){var z=j?{alias:j}:u.a.getAll(w);z.alias&&l.navigate("GoodsTag",Object(n.a)({alias:z.alias,title:C},W))}else if("cart"===d)l.switchTab("Cart",Object(n.a)({},W,R)).catch(()=>{l.navigate("Cart",Object(n.a)({},W,R))});else if("usercenter"===d)l.switchTab("Usercenter",Object(n.a)({},W,R)).catch(()=>{l.navigate("Usercenter",Object(n.a)({},W,R))});else if("shopnote"===d)l.switchTab("Shopnote",Object(n.a)({},W,R)).catch(()=>{l.navigate("Shopnote",Object(n.a)({},W,R))});else if("allgoods"===d)l.navigate("AllGoodsList",Object(n.a)({title:C},W));else if("coupon"===d)l.navigate("CouponDetail",Object(n.a)({id:e.link_id||e.linkId,type:7===(e.coupon_type||e.couponType)?"promocard":""},W));else if("point_card"===d)L("/packages/pointstore/goods-details/index?goods_id="+e.pointGoodsId+"&"+G+"="+G,w);else if("pointsstore"===d)l.navigate("PointGoodsList",Object(n.a)({},W,R));else if("seckill"===d)"web"===o.default.getEnv()&&w?L("",""+w):"web"===o.default.getEnv()?l.navigate("Seckill",Object(n.a)({alias:D,ump_alias:j,ump_type:"seckill",activityType:"seckill"},U,R)):l.navigate("Seckill",Object(n.a)({alias:j},D?{goodsAlias:D}:{},W));else if("bargain"===d)l.navigate("GoodsDetail",Object(n.a)({alias:j,umpType:e.umpType||"",activityId:e.activityId},W));else if("paidcolumn"===d)l.navigate("PaidContentColumn",Object(n.a)({alias:j},W));else if("paidcontent"===d)l.navigate("PaidContentContent",Object(n.a)({alias:j},W));else if("mypaidcontent"===d)l.navigate("PaidContentList",Object(n.a)({},W,R));else if("paidlive"===d)l.navigate("PaidContentLive",Object(n.a)({alias:j},W));else if("allcourse"===d)l.navigate("EduGoodsList",Object(n.a)({},W,R));else if("course"===d||"educourse"===d||"allofflinecourse"===d||"eduappointment"===d||"course_group"===d||"course_category"===d||"edumoments"===d){if("web"===o.default.getEnv())L("",w);else{var Q=w.replace(/^http(s)?:\/\/shop\d+-?\d+/,"https://h5");l.navigate("EduWebview",Object(n.a)({targetUrl:Q},W))}}else if("link"===d){var{linkUrl:V}=e;V&&/mp.weixin.qq.com\/s/.test(V)&&l.navigate("CommonWebview",Object(n.a)({src:V},W))}else if("weapplink"===d&&"1"===E.linkType){"/"!==(p=E.myWeappLink)[0]&&(p="/"+p);var X=p.split("?")[0];if(I.indexOf(X)>-1&&(_=!0),0===(p=u.a.remove(p,"shopAutoEnter")).indexOf("/pages/common/blank-page/index")){var Z=u.a.getAll(p);if(Z.weappSharePath){var ee=decodeURIComponent(Z.weappSharePath);ee=u.a.remove(ee,"shopAutoEnter"),Z.weappSharePath=ee,p=u.a.add("/pages/common/blank-page/index",Z)}}if(!c()(a)&&!_){var{banner_id:ae}=a;p=u.a.add(p,{banner_id:ae})}o.default.navigate({url:p}).catch(()=>{wx.reLaunch({url:p})})}else if("weapplink"===d&&"2"===E.linkType)+E.useShortLink||+E.use_short_link?o.default.$native.navigateToMiniProgram({shortLink:E.shortLink||E.short_link}):o.default.$native.navigateToMiniProgram({appId:E.otherWeappAppid||E.other_weapp_appid,path:E.otherWeappLink||E.other_weapp_link});else if("calendar_checkin"===d)l.navigate("Checkin",Object(n.a)({},R,W));else if("zodiac"===d)l.navigate("LuckyLottery",Object(n.a)({alias:j},W));else if("shopnote_detail"===d)l.navigate("ShopnoteDetail",Object(n.a)({noteAlias:j},W));else if("mp_article"===d)l.navigate("MpArticle",Object(n.a)({noteAlias:j},W));else if("hotellist"===d||"recharge_center"===d||"point_coupon"===d||"room_typelist"===d||"combolist"===d)"web"===o.default.getEnv()?L("",w):l.navigate("CommonWebview",Object(n.a)({src:w},W));else if("period_list"===d)l.navigate("PeriodBuyList",Object(n.a)({},R,W));else if("point_store"===d)l.navigate("PointGoodsList",Object(n.a)({},R,W));else if("groupon"===d||"collector_card"===d||"gift_card"===d)w&&o.default.navigate({url:w});else if("weapp_marketing_page"===d||"marketing_page"===d)l.navigate("MarketingPage",Object(n.a)({},R,W,{id:E.id||""}));else if("survey"===d||"guaguale"===d||"history"===d)L("",w);else if("video_number"===d){var te=o.default.$native.getStorageSync("channelsLiveInfo")||"";if(!te)return;var{feedId:ie,nonceId:ne}=JSON.parse(te);o.default.$native.openChannelsLive&&o.default.$native.openChannelsLive({feedId:ie,nonceId:ne,finderUserName:k})}else if("social_fans"===d){var{qrcode:oe}=e,se=g()(u.a.add("/v3/message/live-qrcode/member",{kdtId:F,activitiesId:oe}),"h5",F);o.default.$native.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(se)})}else if("weapp_web_link"===d)L(u.a.add(w,W),u.a.add(w,Object(n.a)({},R,W)));else{if("red-package"===d)return o.default.$native.showRedPackage({url:w}),{};if("member_code"===d)o.default.$native.navigateTo({url:"/packages/member-code/index"});else if("vipcenter"===d)o.default.$native.navigateTo({url:"/packages/shop/levelcenter/free/index"});else if("pay_vipcenter"===d)o.default.$native.navigateTo({url:"/packages/shop/levelcenter/plus/index"});else if("shop_ranking_list"===d){var{tabType:re}=e;if(re){var le=g()(u.a.add("/wscshop/showcase/shop-ranking-list",{type:re}),"h5",F);o.default.$native.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(le)})}}else if("video_number_dynamic"===d){var{}=e,ce=Object(i.a)(e.videoDynamicParams,S);(e=>{var a=f(e);Object(m.a)().log({et:"click",ei:"wxvideo_video_click",en:"视频号动态点击",params:a})})(e),o.default.$native.openChannelsActivity&&o.default.$native.openChannelsActivity(Object(n.a)({},ce,{success:()=>{(e=>{var a=f(e);Object(m.a)().log({et:"custom",ei:"wxvideo_video_jump_success",en:"视频号动态跳转成功",params:a})})(e)},fail:a=>{((e,a)=>{var t=f(e);Object(m.a)().log({et:"custom",ei:"wxvideo_video_jump_fail",en:"视频号动态跳转失败",params:Object(n.a)({},t,{error_msg:null==a?void 0:a.errMsg})})})(e,a)}}))}else if("storelist"===d||"nearby_store_way"===d)o.default.$native.navigateTo({url:"/packages/shop/physical-store/index"});else if("goods_classify"===d)l.navigate("CommonWebview",Object(n.a)({src:w},W));else if(Object.values(b.d).includes(d)){var{context:de}=a;T(e,de)}else["booking_mall","express_mall"].includes(d)&&Object(s.default)({method:"GET",path:"wscdeco/decorate-api/getMallFeatureByType.json",data:{type:d}}).then(e=>{var{alias:a}=e;a?l.navigate("Feature",{alias:a}):Object(r.a)("未启用相关微页面")})}}},JnEW:function(e,a){},"K0L/":function(e,a){},LniI:function(e,a){},MytQ:function(e,a){},P1Ym:function(e,a){},RmQ0:function(e,a){},SlE4:function(e,a){},cqgp:function(e,a,t){var i=function(){return(i=Object.assign||function(e){for(var a,t=1,i=arguments.length;t<i;t++)for(var n in a=arguments[t])Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n]);return e}).apply(this,arguments)};a.a=function(e){var a=e.profitRange,t=void 0===a?[]:a,n=e.commissionSendType,o=void 0===n?0:n,s=e.customPointsName,r=void 0===s?"积分":s,l=e.commissionConfigDTO,c=t[0],d=t[1],u=function(e){var a=e.sendType,t=e.pointsName,i=e.config,n=e.maxCommission,o=e.minCommission,s=!!a;if(s&&i){var r=i.everyMoneyFen,l=void 0===r?0:r,c=i.points,d=void 0===c?0:c;n=parseInt(String(Math.floor(n/l)*d),10),o=parseInt(String(Math.floor(o/l)*d),10)}else n/=100,o/=100;return{maxCommissionStr:s?""+n+t:"¥"+n,minCommissionStr:s?""+o+t:"¥"+o,maxCommissionAmount:n,minCommissionAmount:o}}({sendType:o,pointsName:r,config:l,maxCommission:d=d||c,minCommission:c}),p=u.maxCommissionStr,g=u.minCommissionStr,v=u.maxCommissionAmount,m=v!==u.minCommissionAmount,f={commissionText:"分享后最高赚"+p,commissionRangeText:"分享后预计可赚 "+g+" - "+p,commissionRange:t,maxCommission:v,unit:r,maxCommissionStr:v>0?p:"",isMultiCommission:m};return i(i({},f),{compatibleCommissionText:m?f.commissionRangeText:f.commissionText,compatibleCommission:m?g+" - "+p:p})}},cxMM:function(e,a){},d6eC:function(e,a,t){a.a=function(e,a,t){void 0===a&&(a=""),void 0===t&&(t=0);var i={};return e&&0!==e.length&&"string"==typeof a?(e.forEach((e,n)=>{var o=t+n;i[a?a+"["+o+"]":o]=e}),i):i}},jHjV:function(e,a,t){function i(e,a,t){for(var i=a.split("."),n=e,o=0;o<i.length-1;o++){var s=i[o];Object.prototype.hasOwnProperty.call(n,s)&&"object"==typeof n[s]||(n[s]={}),n=n[s]}n[i[i.length-1]]=t}t.d(a,"a",function(){return i})},jS7c:function(e,a){},lOCs:function(e,a){},oWIT:function(e,a){},rPml:function(e,a){},wHg8:function(e,a){}})); 
 			}); 	require("packages/goods-list/search-result/index.js");
 		__wxRoute = 'packages/goods-list/tag/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-list/tag/index.js';	define("packages/goods-list/tag/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("kf4H",Object.assign({},require("../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"/vm6":function(e,a){},"0guW":function(e,a){},"3v4F":function(e,a){},"87nt":function(e,a){},AiY9:function(e,a){},DLGB:function(e,a){},EYwr:function(e,a){},GZxp:function(e,a){},JIO9:function(e,a,t){t.d(a,"a",function(){return E});var i=t("+I+c"),n=t("Fcif"),o=t("9ZMt"),s=t("US/N"),r=t("hHpg"),l=t("xers"),c=t.n(l),d=t("w2Y9"),u=t.n(d),p=t("tuFO"),g=t.n(p),v=t("4c+U"),f=t("ONqW"),m=e=>{var{videoDynamicParams:a,linkTitle:t}=e;return Object(n.a)({},a,{image_url:null==e?void 0:e.imageUrl,link_title:t})},h=t("YeA1"),b=t("7WUL"),O=t("SVbq"),_=t("tmLU"),j=(t("4jn8"),t("2wjL")),y=t("R18q"),k=o.default.getApp();function w(e){var a=k.getKdtId();Object(_.c)({navigatePath:"retail-shelf",navigateCb:t=>{setTimeout(()=>{y.a.mark.start("retail_shelf_init_"+k.globalData.shelfParams.mode),y.a.mark.start("retail_shelf_config");var i="/"+e+"&prefetchKey="+t+"&prefetchKdtId="+a;o.default.$native.navigateTo({url:i})},150)},prefetchCb:()=>{var a,t=j.a.getAll(e);return a={mode:t.mode},Object(s.default)({path:"retail/h5/miniprogram/shelf-config/getFirstLevelConfigs",method:"POST",data:Object(n.a)({},a,{useSwitch:"v2",supportUnavailableGoods:1})})}})}var C=(e,a)=>{o.default.$native.getSetting({success:t=>{var i=t.authSetting["scope.userLocation"];void 0===i||!0===i?o.default.$native.getLocation({type:"gcj02",fail:()=>{null!=a&&a.handleShowAuthDialog&&a.handleShowAuthDialog()},success:()=>{w(e)}}):!1===i&&w(e)}})},T=(e,a)=>{var{linkType:t,linkUrl:i}=e;[b.d.SELF,b.d.TAKEOUT].includes(t)?(k.globalData.shelfParams={mode:b.e[t]},C(b.f[t],a)):[b.d.SCAN_GO,b.d.FREE_GO].includes(t)?(y.a.mark.start("scan_order_decorate"),o.default.navigate({url:"/"+i})):[b.d.SHELF_GOODS,b.d.SHELF_GROUP].includes(t)?(e=>{var{linkId:a,linkType:t,alias:i,extraData:n={}}=e,o="shelf_goods"===t,s=((e,a,t)=>e&&a&&t?a.includes(1)&&t.includes(1)?0:1:0)(o,n[o?"groupSupportDeliveryType":"deliveryType"],o?n.goodSupportDeliveryType:[1,2,3]),r={mode:s};k.globalData.shelfParams={mode:s},"shelf_goods"===t&&Object.assign(r,{fromShared:1,sharedGoodsIdProp:a,sharedGoodsAliasProp:i}),C(u.a.add(b.g,r))})(e):t===b.d.WX_SCAN_CODE&&(k.logger&&k.logger.log({et:"custom",ei:"click_wx_scan_code",en:"点击扫一扫链接"}),wx.scanCode({success:e=>{e.path?(Object(r.a)({type:"success",message:"识别成功，正在跳转",duration:0}),wx.navigateTo({url:"/"+e.path,complete:()=>{r.a.clear()}})):r.a.fail("仅能扫此商家桌码/店铺码哦")},fail:()=>{r.a.error("识别失败")}}))},x=["type"],S=getApp(),L=["/pages/home/dashboard/index","/pages/goods/cart/index","/pages/usercenter/dashboard/index","/pages-retail/usercenter/dashboard-v2/index"],P=1,I=2,A=(e,a)=>{"web"===o.default.getEnv()?a&&o.default.navigate({url:a}):e&&o.default.navigate({url:e})};var E=function(e,a){void 0===a&&(a={});var t,{dmc:l}=Object(h.a)(),{type:d=""}=e,p="",_=!1,{alias:j,linkType:y="",linkId:k="",linkUrl:w="",linkTitle:C="",extraData:E={},query:U={},goodsAlias:D}=e,{kdtId:G,banner_id:$,imageUrl:M,goodsPreloadOpt:F,title:W}=a,q={kdt_id:G},R={};if($&&(R.banner_id=$),"chat"===(d=y||d)){if("web"===o.default.getEnv()&&a){var N=Object(v.a)(a);N&&l.navigate(u.a.add(N,R))}}else if("homepage"===d)l.switchTab("Home",Object(n.a)({},R,q)).catch(()=>{l.navigate("Home",Object(n.a)({},R,q))});else if("goods"===d&&j){var{image:H={}}=F||{};l.navigate("GoodsDetail",Object(n.a)({alias:j},U,R),{bizParams:{alias:j,image:{url:M||H.url,width:H.width,height:H.height},title:W}})}else if("feature"===d&&j){var{featureSource:K,kdtId:Y}=E;if(S.isChainStoreSync()&&K===P&&+Y!=+S.getKdtId()&&Object(O.x)({sceneId:O.d.FEATURE,sceneSource:"CUSTOM"}),K===P)return void l.navigate("Feature",Object(n.a)({alias:j,kdtId:Y},R));if(K===I){var X=Object(n.a)({alias:j},R),B=(t=getCurrentPages()).length>0?t[t.length-1].route:"";return Object(O.u)(B)&&(X.shopAutoEnter=4),void l.navigate("Feature",X)}l.navigate("Feature",Object(n.a)({alias:j},R))}else if("tag"===d){var J=j?{alias:j}:u.a.getAll(w);J.alias&&l.navigate("GoodsTag",Object(n.a)({alias:J.alias,title:C},R))}else if("cart"===d)l.switchTab("Cart",Object(n.a)({},R,q)).catch(()=>{l.navigate("Cart",Object(n.a)({},R,q))});else if("usercenter"===d)l.switchTab("Usercenter",Object(n.a)({},R,q)).catch(()=>{l.navigate("Usercenter",Object(n.a)({},R,q))});else if("shopnote"===d)l.switchTab("Shopnote",Object(n.a)({},R,q)).catch(()=>{l.navigate("Shopnote",Object(n.a)({},R,q))});else if("allgoods"===d)l.navigate("AllGoodsList",Object(n.a)({title:C},R));else if("coupon"===d)l.navigate("CouponDetail",Object(n.a)({id:e.link_id||e.linkId,type:7===(e.coupon_type||e.couponType)?"promocard":""},R));else if("point_card"===d)A("/packages/pointstore/goods-details/index?goods_id="+e.pointGoodsId+"&"+$+"="+$,w);else if("pointsstore"===d)l.navigate("PointGoodsList",Object(n.a)({},R,q));else if("seckill"===d)"web"===o.default.getEnv()&&w?A("",""+w):"web"===o.default.getEnv()?l.navigate("Seckill",Object(n.a)({alias:D,ump_alias:j,ump_type:"seckill",activityType:"seckill"},U,q)):l.navigate("Seckill",Object(n.a)({alias:j},D?{goodsAlias:D}:{},R));else if("bargain"===d)l.navigate("GoodsDetail",Object(n.a)({alias:j,umpType:e.umpType||"",activityId:e.activityId},R));else if("paidcolumn"===d)l.navigate("PaidContentColumn",Object(n.a)({alias:j},R));else if("paidcontent"===d)l.navigate("PaidContentContent",Object(n.a)({alias:j},R));else if("mypaidcontent"===d)l.navigate("PaidContentList",Object(n.a)({},R,q));else if("paidlive"===d)l.navigate("PaidContentLive",Object(n.a)({alias:j},R));else if("allcourse"===d)l.navigate("EduGoodsList",Object(n.a)({},R,q));else if("course"===d||"educourse"===d||"allofflinecourse"===d||"eduappointment"===d||"course_group"===d||"course_category"===d||"edumoments"===d){if("web"===o.default.getEnv())A("",w);else{var z=w.replace(/^http(s)?:\/\/shop\d+-?\d+/,"https://h5");l.navigate("EduWebview",Object(n.a)({targetUrl:z},R))}}else if("link"===d){var{linkUrl:Q}=e;Q&&/mp.weixin.qq.com\/s/.test(Q)&&l.navigate("CommonWebview",Object(n.a)({src:Q},R))}else if("weapplink"===d&&"1"===E.linkType){"/"!==(p=E.myWeappLink)[0]&&(p="/"+p);var V=p.split("?")[0];if(L.indexOf(V)>-1&&(_=!0),0===(p=u.a.remove(p,"shopAutoEnter")).indexOf("/pages/common/blank-page/index")){var Z=u.a.getAll(p);if(Z.weappSharePath){var ee=decodeURIComponent(Z.weappSharePath);ee=u.a.remove(ee,"shopAutoEnter"),Z.weappSharePath=ee,p=u.a.add("/pages/common/blank-page/index",Z)}}if(!c()(a)&&!_){var{banner_id:ae}=a;p=u.a.add(p,{banner_id:ae})}o.default.navigate({url:p}).catch(()=>{wx.reLaunch({url:p})})}else if("weapplink"===d&&"2"===E.linkType)+E.useShortLink||+E.use_short_link?o.default.$native.navigateToMiniProgram({shortLink:E.shortLink||E.short_link}):o.default.$native.navigateToMiniProgram({appId:E.otherWeappAppid||E.other_weapp_appid,path:E.otherWeappLink||E.other_weapp_link});else if("calendar_checkin"===d)l.navigate("Checkin",Object(n.a)({},q,R));else if("zodiac"===d)l.navigate("LuckyLottery",Object(n.a)({alias:j},R));else if("shopnote_detail"===d)l.navigate("ShopnoteDetail",Object(n.a)({noteAlias:j},R));else if("mp_article"===d)l.navigate("MpArticle",Object(n.a)({noteAlias:j},R));else if("hotellist"===d||"recharge_center"===d||"point_coupon"===d||"room_typelist"===d||"combolist"===d)"web"===o.default.getEnv()?A("",w):l.navigate("CommonWebview",Object(n.a)({src:w},R));else if("period_list"===d)l.navigate("PeriodBuyList",Object(n.a)({},q,R));else if("point_store"===d)l.navigate("PointGoodsList",Object(n.a)({},q,R));else if("groupon"===d||"collector_card"===d||"gift_card"===d)w&&o.default.navigate({url:w});else if("weapp_marketing_page"===d||"marketing_page"===d)l.navigate("MarketingPage",Object(n.a)({},q,R,{id:E.id||""}));else if("survey"===d||"guaguale"===d||"history"===d)A("",w);else if("video_number"===d){var te=o.default.$native.getStorageSync("channelsLiveInfo")||"";if(!te)return;var{feedId:ie,nonceId:ne}=JSON.parse(te);o.default.$native.openChannelsLive&&o.default.$native.openChannelsLive({feedId:ie,nonceId:ne,finderUserName:k})}else if("social_fans"===d){var{qrcode:oe}=e,se=g()(u.a.add("/v3/message/live-qrcode/member",{kdtId:G,activitiesId:oe}),"h5",G);o.default.$native.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(se)})}else if("weapp_web_link"===d)A(u.a.add(w,R),u.a.add(w,Object(n.a)({},q,R)));else{if("red-package"===d)return o.default.$native.showRedPackage({url:w}),{};if("member_code"===d)o.default.$native.navigateTo({url:"/packages/member-code/index"});else if("vipcenter"===d)o.default.$native.navigateTo({url:"/packages/shop/levelcenter/free/index"});else if("pay_vipcenter"===d)o.default.$native.navigateTo({url:"/packages/shop/levelcenter/plus/index"});else if("shop_ranking_list"===d){var{tabType:re}=e;if(re){var le=g()(u.a.add("/wscshop/showcase/shop-ranking-list",{type:re}),"h5",G);o.default.$native.navigateTo({url:"/pages/common/webview-page/index?src="+encodeURIComponent(le)})}}else if("video_number_dynamic"===d){var{}=e,ce=Object(i.a)(e.videoDynamicParams,x);(e=>{var a=m(e);Object(f.a)().log({et:"click",ei:"wxvideo_video_click",en:"视频号动态点击",params:a})})(e),o.default.$native.openChannelsActivity&&o.default.$native.openChannelsActivity(Object(n.a)({},ce,{success:()=>{(e=>{var a=m(e);Object(f.a)().log({et:"custom",ei:"wxvideo_video_jump_success",en:"视频号动态跳转成功",params:a})})(e)},fail:a=>{((e,a)=>{var t=m(e);Object(f.a)().log({et:"custom",ei:"wxvideo_video_jump_fail",en:"视频号动态跳转失败",params:Object(n.a)({},t,{error_msg:null==a?void 0:a.errMsg})})})(e,a)}}))}else if("storelist"===d||"nearby_store_way"===d)o.default.$native.navigateTo({url:"/packages/shop/physical-store/index"});else if("goods_classify"===d)l.navigate("CommonWebview",Object(n.a)({src:w},R));else if(Object.values(b.d).includes(d)){var{context:de}=a;T(e,de)}else["booking_mall","express_mall"].includes(d)&&Object(s.default)({method:"GET",path:"wscdeco/decorate-api/getMallFeatureByType.json",data:{type:d}}).then(e=>{var{alias:a}=e;a?l.navigate("Feature",{alias:a}):Object(r.a)("未启用相关微页面")})}}},JnEW:function(e,a){},"K0L/":function(e,a){},LniI:function(e,a){},ML4D:function(e,a){},MytQ:function(e,a){},P1Ym:function(e,a){},RmQ0:function(e,a){},SlE4:function(e,a){},cqgp:function(e,a,t){var i=function(){return(i=Object.assign||function(e){for(var a,t=1,i=arguments.length;t<i;t++)for(var n in a=arguments[t])Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n]);return e}).apply(this,arguments)};a.a=function(e){var a=e.profitRange,t=void 0===a?[]:a,n=e.commissionSendType,o=void 0===n?0:n,s=e.customPointsName,r=void 0===s?"积分":s,l=e.commissionConfigDTO,c=t[0],d=t[1],u=function(e){var a=e.sendType,t=e.pointsName,i=e.config,n=e.maxCommission,o=e.minCommission,s=!!a;if(s&&i){var r=i.everyMoneyFen,l=void 0===r?0:r,c=i.points,d=void 0===c?0:c;n=parseInt(String(Math.floor(n/l)*d),10),o=parseInt(String(Math.floor(o/l)*d),10)}else n/=100,o/=100;return{maxCommissionStr:s?""+n+t:"¥"+n,minCommissionStr:s?""+o+t:"¥"+o,maxCommissionAmount:n,minCommissionAmount:o}}({sendType:o,pointsName:r,config:l,maxCommission:d=d||c,minCommission:c}),p=u.maxCommissionStr,g=u.minCommissionStr,v=u.maxCommissionAmount,f=v!==u.minCommissionAmount,m={commissionText:"分享后最高赚"+p,commissionRangeText:"分享后预计可赚 "+g+" - "+p,commissionRange:t,maxCommission:v,unit:r,maxCommissionStr:v>0?p:"",isMultiCommission:f};return i(i({},m),{compatibleCommissionText:f?m.commissionRangeText:m.commissionText,compatibleCommission:f?g+" - "+p:p})}},cxMM:function(e,a){},d6eC:function(e,a,t){a.a=function(e,a,t){void 0===a&&(a=""),void 0===t&&(t=0);var i={};return e&&0!==e.length&&"string"==typeof a?(e.forEach((e,n)=>{var o=t+n;i[a?a+"["+o+"]":o]=e}),i):i}},gKWa:function(e,a){},iNgw:function(e,a){},jHjV:function(e,a,t){function i(e,a,t){for(var i=a.split("."),n=e,o=0;o<i.length-1;o++){var s=i[o];Object.prototype.hasOwnProperty.call(n,s)&&"object"==typeof n[s]||(n[s]={}),n=n[s]}n[i[i.length-1]]=t}t.d(a,"a",function(){return i})},jS7c:function(e,a){},kf4H:function(e,a,t){t.r(a);t("L2rW"),t("E69o")},lOCs:function(e,a){},n0bX:function(e,a){},oWIT:function(e,a){},rPml:function(e,a){},vXaX:function(e,a){},wHg8:function(e,a){}})); 
 			}); 	require("packages/goods-list/tag/index.js");
 	