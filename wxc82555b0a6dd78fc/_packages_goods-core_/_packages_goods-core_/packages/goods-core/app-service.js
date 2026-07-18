/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx67=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx67:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx67 || [];
function gz$gwx67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_1)return __WXML_GLOBAL__.ops_cached.$gwx67_1
__WXML_GLOBAL__.ops_cached.$gwx67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isProductLaunch']])
Z([3,'_tic'])
Z([3,'bar-progress'])
Z([[6],[[7],[3,'theme']],[1,'general']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'isWaitSold']]],[1,50],[1,0]])
Z([1,false])
Z([3,'2'])
Z([3,'#dcdee0'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_1);return __WXML_GLOBAL__.ops_cached.$gwx67_1
}
function gz$gwx67_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_2)return __WXML_GLOBAL__.ops_cached.$gwx67_2
__WXML_GLOBAL__.ops_cached.$gwx67_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'opt']],[3,'show']],[[7],[3,'benefitData']]])
Z([[4],[[5],[1,'mobile']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'width:100%;'])
Z([[8],'next',[[8],'en',[1,'becomeFans']]])
Z([[6],[[7],[3,'opt']],[3,'kdtId']])
Z([3,'separate'])
Z([[6],[[7],[3,'benefitStatic']],[3,'actionText']])
Z([[7],[3,'benefitData']])
Z(z[2])
Z(z[3])
Z([[8],'become',[[8],'en',[1,'becomeFans']]])
Z([[6],[[7],[3,'benefitStatic']],[3,'iconText']])
Z([[6],[[7],[3,'benefitStatic']],[3,'identityText']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_2);return __WXML_GLOBAL__.ops_cached.$gwx67_2
}
function gz$gwx67_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_3)return __WXML_GLOBAL__.ops_cached.$gwx67_3
__WXML_GLOBAL__.ops_cached.$gwx67_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'margin-top: 12px'])
Z([[2,'!'],[[6],[[7],[3,'benefitData']],[3,'isFans']]])
Z([3,'_p'])
Z([3,'ub__action'])
Z([[8],'tap',[[8],'en',[1,'become']]])
Z([3,'_tic'])
Z([3,'arrow'])
Z([3,'10'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_3);return __WXML_GLOBAL__.ops_cached.$gwx67_3
}
function gz$gwx67_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_4)return __WXML_GLOBAL__.ops_cached.$gwx67_4
__WXML_GLOBAL__.ops_cached.$gwx67_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'opt']],[3,'show']],[[7],[3,'showContent']]])
Z([a,[1,'new-customer-coupon-block'],[3,' '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'opt']],[3,'showPriceBlock']]],[1,'new-customer-coupon-block--act'],[1,'']]])
Z([3,'coupon-value'])
Z([[7],[3,'isYuanUnit']])
Z([[2,'!'],[[7],[3,'isYuanUnit']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'circ-background'])
Z([3,'height: 144px;width: 144px;position: absolute;'])
Z([[8],'next',[[8],'en',[1,'handleCouponClick']]])
Z([[6],[[7],[3,'opt']],[3,'kdtId']])
Z([3,'get_coupon'])
Z([3,'separate'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_4);return __WXML_GLOBAL__.ops_cached.$gwx67_4
}
function gz$gwx67_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_5)return __WXML_GLOBAL__.ops_cached.$gwx67_5
__WXML_GLOBAL__.ops_cached.$gwx67_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'profit']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_5);return __WXML_GLOBAL__.ops_cached.$gwx67_5
}
function gz$gwx67_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_6)return __WXML_GLOBAL__.ops_cached.$gwx67_6
__WXML_GLOBAL__.ops_cached.$gwx67_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_6);return __WXML_GLOBAL__.ops_cached.$gwx67_6
}
function gz$gwx67_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_7)return __WXML_GLOBAL__.ops_cached.$gwx67_7
__WXML_GLOBAL__.ops_cached.$gwx67_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'timeStr']])
Z([3,'_tic'])
Z([3,'gp--no-hairline'])
Z([3,'gp-title'])
Z([3,'title'])
Z(z[1])
Z([3,'tag-text'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx67_7);return __WXML_GLOBAL__.ops_cached.$gwx67_7
}
function gz$gwx67_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_8)return __WXML_GLOBAL__.ops_cached.$gwx67_8
__WXML_GLOBAL__.ops_cached.$gwx67_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_8);return __WXML_GLOBAL__.ops_cached.$gwx67_8
}
function gz$gwx67_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_9)return __WXML_GLOBAL__.ops_cached.$gwx67_9
__WXML_GLOBAL__.ops_cached.$gwx67_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'show']])
Z([3,'sku-nav'])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'tap',[[9],[[8],'en',[1,'selectSkuNav']],[[8],'args',[[4],[[5],[1,0]]]]]])
Z([[2,'==='],[[6],[[7],[3,'opt']],[3,'current']],[1,0]])
Z([[6],[[7],[3,'opt']],[3,'goodsPic']])
Z([3,'key'])
Z([3,'sku'])
Z([[7],[3,'showSkuPictures']])
Z(z[7])
Z(z[2])
Z(z[3])
Z([[8],'tap',[[9],[[8],'en',[1,'selectSkuNav']],[[8],'args',[[4],[[5],[[2,'+'],[[7],[3,'key']],[[6],[[7],[3,'opt']],[3,'pictureLength']]]]]]]])
Z([[2,'==='],[[2,'+'],[[7],[3,'key']],[[6],[[7],[3,'opt']],[3,'pictureLength']]],[[6],[[7],[3,'opt']],[3,'current']]])
Z([[6],[[7],[3,'sku']],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_9);return __WXML_GLOBAL__.ops_cached.$gwx67_9
}
function gz$gwx67_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_10)return __WXML_GLOBAL__.ops_cached.$gwx67_10
__WXML_GLOBAL__.ops_cached.$gwx67_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_10);return __WXML_GLOBAL__.ops_cached.$gwx67_10
}
function gz$gwx67_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_11)return __WXML_GLOBAL__.ops_cached.$gwx67_11
__WXML_GLOBAL__.ops_cached.$gwx67_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'icon'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx67_11);return __WXML_GLOBAL__.ops_cached.$gwx67_11
}
function gz$gwx67_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_12)return __WXML_GLOBAL__.ops_cached.$gwx67_12
__WXML_GLOBAL__.ops_cached.$gwx67_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showProductLaunch']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_12);return __WXML_GLOBAL__.ops_cached.$gwx67_12
}
function gz$gwx67_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_13)return __WXML_GLOBAL__.ops_cached.$gwx67_13
__WXML_GLOBAL__.ops_cached.$gwx67_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCountDownTime']])
Z([3,'countdown-block'])
Z([[6],[[7],[3,'remainObj']],[3,'day']])
Z([[2,'!'],[[7],[3,'showMilliseconds']]])
Z(z[3])
Z([[7],[3,'showMilliseconds']])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx67_13);return __WXML_GLOBAL__.ops_cached.$gwx67_13
}
function gz$gwx67_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_14)return __WXML_GLOBAL__.ops_cached.$gwx67_14
__WXML_GLOBAL__.ops_cached.$gwx67_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'countdown-process_bar'])
Z([3,'#fff'])
Z([[7],[3,'percentage']])
Z([1,false])
Z([3,'rgba(0,0,0, 0.15)'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_14);return __WXML_GLOBAL__.ops_cached.$gwx67_14
}
function gz$gwx67_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_15)return __WXML_GLOBAL__.ops_cached.$gwx67_15
__WXML_GLOBAL__.ops_cached.$gwx67_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'activity-status '],[[2,'?:'],[[6],[[7],[3,'activity']],[3,'countDownForced']],[1,'activity-status-forced'],[1,'']]])
Z([[6],[[7],[3,'activity']],[3,'isEnd']])
Z([[7],[3,'remainObj']])
Z([[7],[3,'showStockCountDown']])
Z([[7],[3,'activity']])
Z([3,'_tic'])
Z(z[2])
Z(z[5])
Z([[6],[[7],[3,'activity']],[3,'countDownForced']])
Z(z[2])
Z([[7],[3,'showCountDownTime']])
Z([[7],[3,'showMilliseconds']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_15);return __WXML_GLOBAL__.ops_cached.$gwx67_15
}
function gz$gwx67_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_16)return __WXML_GLOBAL__.ops_cached.$gwx67_16
__WXML_GLOBAL__.ops_cached.$gwx67_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'common-popup'])
Z([[7],[3,'closeIcon']])
Z([3,'top-left'])
Z([[7],[3,'nested']])
Z([3,'showModal'])
Z([3,'commonPopRef'])
Z([1,true])
Z([3,'bottom'])
Z(z[8])
Z(z[8])
Z([[7],[3,'showModal']])
Z([[7],[3,'title']])
Z([[2,'!'],[[7],[3,'nested']]])
Z(z[0])
Z(z[1])
Z(z[8])
Z([3,'common-popup__button'])
Z([3,'color: var(--main-text, #fff); background: var(--main-bg, #323233); border: 1px solid var(--main-bg, #323233);'])
Z([[8],'tap',[[8],'en',[1,'handleCloseModal']]])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx67_16);return __WXML_GLOBAL__.ops_cached.$gwx67_16
}
function gz$gwx67_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_17)return __WXML_GLOBAL__.ops_cached.$gwx67_17
__WXML_GLOBAL__.ops_cached.$gwx67_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'danmaku-item '],[[7],[3,'customClass']]])
Z([[7],[3,'selectorId']])
Z([a,[3,'top:'],[[2,'+'],[[7],[3,'top']],[1,'px']],[3,'; left:'],[[2,'+'],[[7],[3,'left']],[1,'px']]])
Z([3,'header'])
Z([[7],[3,'useContentSlot']])
Z([3,'content'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_17);return __WXML_GLOBAL__.ops_cached.$gwx67_17
}
function gz$gwx67_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_18)return __WXML_GLOBAL__.ops_cached.$gwx67_18
__WXML_GLOBAL__.ops_cached.$gwx67_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'bulletKey']])
Z([[2,'+'],[[2,'+'],[1,'text-danmaku '],[[2,'?:'],[[7],[3,'emotionUrl']],[1,'text-danmaku--emo '],[1,' ']]],[[7],[3,'customClass']]])
Z([[8],'update',[[8],'en',[1,'updateBullet']]])
Z([[7],[3,'isPlaying']])
Z([[7],[3,'left']])
Z([[7],[3,'maxTextLength']])
Z([[2,'?:'],[[7],[3,'emotionUrl']],[1,9],[1,0]])
Z([[7],[3,'sourceData']])
Z([[7],[3,'top']])
Z([[7],[3,'emotionUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_18);return __WXML_GLOBAL__.ops_cached.$gwx67_18
}
function gz$gwx67_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_19)return __WXML_GLOBAL__.ops_cached.$gwx67_19
__WXML_GLOBAL__.ops_cached.$gwx67_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'bulletKey']])
Z([[2,'+'],[1,'view-danmaku '],[[7],[3,'customClass']]])
Z([[8],'update',[[8],'en',[1,'updateBullet']]])
Z([[7],[3,'isPlaying']])
Z([[7],[3,'left']])
Z([[7],[3,'maxTextLength']])
Z([[7],[3,'sourceData']])
Z([[7],[3,'top']])
Z([3,'view-danmaku__avatars'])
Z([3,'header'])
Z([[2,'>'],[[6],[[6],[[7],[3,'sourceData']],[3,'extra']],[3,'buyerCount']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx67_19);return __WXML_GLOBAL__.ops_cached.$gwx67_19
}
function gz$gwx67_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_20)return __WXML_GLOBAL__.ops_cached.$gwx67_20
__WXML_GLOBAL__.ops_cached.$gwx67_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'type']],[[7],[3,'ViewAction']]])
Z([3,'_tic'])
Z([3,'_p'])
Z([[7],[3,'bulletKey']])
Z([[7],[3,'themeClass']])
Z([[8],'update',[[8],'en',[1,'updateBullet']]])
Z([[7],[3,'isPlaying']])
Z([[7],[3,'left']])
Z([[7],[3,'maxTextLength']])
Z([[7],[3,'sourceData']])
Z([[7],[3,'top']])
Z(z[1])
Z(z[2])
Z(z[3])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx67_20);return __WXML_GLOBAL__.ops_cached.$gwx67_20
}
function gz$gwx67_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_21)return __WXML_GLOBAL__.ops_cached.$gwx67_21
__WXML_GLOBAL__.ops_cached.$gwx67_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bullet'])
Z([[7],[3,'bullets']])
Z([3,'key'])
Z([3,'_tic'])
Z([3,'_p'])
Z([[6],[[7],[3,'bullet']],[3,'key']])
Z([[8],'update',[[8],'en',[1,'updateBullet']]])
Z([[7],[3,'isPlaying']])
Z([[6],[[7],[3,'bullet']],[3,'left']])
Z([[7],[3,'maxTextLength']])
Z([[6],[[7],[3,'bullet']],[3,'data']])
Z([[6],[[7],[3,'bullet']],[3,'top']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_21);return __WXML_GLOBAL__.ops_cached.$gwx67_21
}
function gz$gwx67_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_22)return __WXML_GLOBAL__.ops_cached.$gwx67_22
__WXML_GLOBAL__.ops_cached.$gwx67_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gbb-wrap'])
Z([[6],[[7],[3,'commonTip']],[3,'text']])
Z([[7],[3,'waitToSoldCountdown']])
Z([3,'goods-bottom-bar goods-bottom-bar__countdown'])
Z([[7],[3,'moreDayText']])
Z([3,'_tic'])
Z([[2,'!='],[[6],[[7],[3,'timeData']],[3,'day']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx67_22);return __WXML_GLOBAL__.ops_cached.$gwx67_22
}
function gz$gwx67_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_23)return __WXML_GLOBAL__.ops_cached.$gwx67_23
__WXML_GLOBAL__.ops_cached.$gwx67_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'risk']],[3,'match']])
Z([3,'#fbe6e9'])
Z([3,'_tic'])
Z([3,'#666'])
Z([1,true])
Z([[6],[[7],[3,'risk']],[3,'note']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_23);return __WXML_GLOBAL__.ops_cached.$gwx67_23
}
function gz$gwx67_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_24)return __WXML_GLOBAL__.ops_cached.$gwx67_24
__WXML_GLOBAL__.ops_cached.$gwx67_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[6],[[7],[3,'opt']],[3,'salableStores']],[3,'length']],[1,0]])
Z([3,'multi-store-recommend'])
Z([3,'_p'])
Z([3,'goods-bottom-bar goods-bottom-bar--space-between'])
Z([[8],'tap',[[8],'en',[1,'showPop']]])
Z([3,'_tic'])
Z([3,'arrow'])
Z(z[5])
Z(z[2])
Z([3,'common-popup'])
Z([[8],'close',[[8],'en',[1,'hidePop']]])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'show']])
Z([1,false])
Z(z[5])
Z(z[2])
Z([3,'available-store__title-icon'])
Z([[8],'tap',[[8],'en',[1,'hidePop']]])
Z([3,'cross'])
Z([3,'22'])
Z([3,'item'])
Z([[6],[[7],[3,'opt']],[3,'salableStores']])
Z([3,'id'])
Z(z[2])
Z([3,'available-store__item'])
Z([[8],'tap',[[9],[[8],'en',[1,'jumpSalesStore']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([[6],[[7],[3,'item']],[3,'distance']])
Z(z[5])
Z([3,'available-store__item-icon'])
Z([3,'location-o'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_24);return __WXML_GLOBAL__.ops_cached.$gwx67_24
}
function gz$gwx67_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_25)return __WXML_GLOBAL__.ops_cached.$gwx67_25
__WXML_GLOBAL__.ops_cached.$gwx67_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'layoutConfig']])
Z([3,'_tic'])
Z([3,'item'])
Z([[7],[3,'recommendGoods']])
Z([3,'alias'])
Z(z[0])
Z(z[1])
Z([[7],[3,'item']])
Z(z[1])
Z([3,'_p'])
Z([[8],'itemClick',[[9],[[8],'en',[1,'handleItemClick']],[[8],'args',[[4],[[5],[[7],[3,'item']]]]]]])
Z([3,'rtw'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_25);return __WXML_GLOBAL__.ops_cached.$gwx67_25
}
function gz$gwx67_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_26)return __WXML_GLOBAL__.ops_cached.$gwx67_26
__WXML_GLOBAL__.ops_cached.$gwx67_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'show']])
Z([a,[3,'mrb '],[[2,'?:'],[[7],[3,'showContent']],[1,'top-round'],[1,'']]])
Z([[7],[3,'layoutStyle']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasRecommendGoods']]],[[7],[3,'hasFetchData']]])
Z([[7],[3,'hasRecommendGoods']])
Z([3,'_p'])
Z([a,[1,'mrb__top'],[3,' '],[[2,'?:'],[[7],[3,'isSoldPending']],[1,'mrb__top--pending'],[1,'']]])
Z([[8],'tap',[[8],'en',[1,'toggleContent']]])
Z(z[4])
Z([3,'_tic'])
Z([a,[3,'mrb__top-arrow '],[[2,'?:'],[[7],[3,'showContent']],[1,'mrb__top-arrow-reverse'],[1,'']]])
Z([3,'arrow'])
Z(z[9])
Z([[7],[3,'recommendGoods']])
Z([[7],[3,'showContent']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_26);return __WXML_GLOBAL__.ops_cached.$gwx67_26
}
function gz$gwx67_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_27)return __WXML_GLOBAL__.ops_cached.$gwx67_27
__WXML_GLOBAL__.ops_cached.$gwx67_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'_p'])
Z([3,'t-c'])
Z([[8],'tap',[[8],'en',[1,'handleClick']]])
Z(z[1])
Z([3,'t-c__close'])
Z([[8],'tap',[[9],[[8],'en',[1,'close']],[[8],'et',[1,'stop']]]])
Z([3,'_tic'])
Z([3,'#999'])
Z([3,'display: block;font-size: 16px'])
Z([3,'cross'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_27);return __WXML_GLOBAL__.ops_cached.$gwx67_27
}
function gz$gwx67_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_28)return __WXML_GLOBAL__.ops_cached.$gwx67_28
__WXML_GLOBAL__.ops_cached.$gwx67_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'goods-buttom-groupon-container'])
Z([[8],'tap',[[8],'en',[1,'openDialog']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'drainageInfo']],[3,'isPromotionEffect']]],[[6],[[7],[3,'drainageInfo']],[3,'isDrainage']]])
Z([3,'_tic'])
Z([1,true])
Z([3,'group-bargin-tip'])
Z(z[5])
Z([3,'group-bargin-tip__icon'])
Z([3,'领取优惠'])
Z([3,'group-bargin-tip__value'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'closeStorage']]],[[6],[[7],[3,'drainageInfo']],[3,'isPromotionEffect']]])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[5])
Z(z[8])
Z(z[10])
Z(z[4])
Z(z[0])
Z(z[8])
Z([[8],'tap',[[8],'en',[1,'setCloseStorage']]])
Z([3,'cross'])
Z([3,'18'])
Z([3,'right-icon'])
Z(z[4])
Z([1,300])
Z([3,'bottom'])
Z(z[5])
Z([[7],[3,'showPop']])
Z(z[29])
Z(z[4])
Z(z[0])
Z([3,'close-btn'])
Z([[8],'tap',[[8],'en',[1,'closePop']]])
Z(z[22])
Z([3,'22'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_28);return __WXML_GLOBAL__.ops_cached.$gwx67_28
}
function gz$gwx67_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_29)return __WXML_GLOBAL__.ops_cached.$gwx67_29
__WXML_GLOBAL__.ops_cached.$gwx67_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'goods-buttom-groupon-container'])
Z([[8],'tap',[[8],'en',[1,'goJoin']]])
Z([[7],[3,'showGrouponTip']])
Z([3,'_tic'])
Z([1,true])
Z([3,'goods-buttom-groupon-tip'])
Z(z[5])
Z([3,'快速凑团'])
Z([3,'goods-buttom-groupon-tip__value'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_29);return __WXML_GLOBAL__.ops_cached.$gwx67_29
}
function gz$gwx67_30(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_30)return __WXML_GLOBAL__.ops_cached.$gwx67_30
__WXML_GLOBAL__.ops_cached.$gwx67_30=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'inSourcingFissionTips']])
Z([3,'ump-tips-inSourcingFission'])
Z([[2,'!'],[[7],[3,'isEnoughCoupon']]])
Z([3,'_p'])
Z([3,'ump-tips-inSourcingFission-more'])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[[5],[1,'show-share-pop']],[1,true]]]]]])
Z([3,'_tic'])
Z([3,'ump-tips-inSourcingFission-icon'])
Z([3,'arrow'])
Z([[7],[3,'showInSourcingSharePop']])
Z(z[6])
Z(z[3])
Z([3,'ump-tips-inSourcingFission-pop'])
Z([1,true])
Z([3,'background: transparent'])
Z([[8],'close',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[[5],[1,'show-share-pop']],[1,false]]]]]])
Z([3,'top'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_30);return __WXML_GLOBAL__.ops_cached.$gwx67_30
}
function gz$gwx67_31(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_31)return __WXML_GLOBAL__.ops_cached.$gwx67_31
__WXML_GLOBAL__.ops_cached.$gwx67_31=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_31);return __WXML_GLOBAL__.ops_cached.$gwx67_31
}
function gz$gwx67_32(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_32)return __WXML_GLOBAL__.ops_cached.$gwx67_32
__WXML_GLOBAL__.ops_cached.$gwx67_32=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'time']])
Z([3,'tip'])
Z([3,'_tic'])
Z([3,'icon'])
Z([[7],[3,'popIcon']])
Z([[2,'<='],[[7],[3,'time']],[1,86400000]])
Z(z[2])
Z([3,'count-down'])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx67_32);return __WXML_GLOBAL__.ops_cached.$gwx67_32
}
function gz$gwx67_33(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_33)return __WXML_GLOBAL__.ops_cached.$gwx67_33
__WXML_GLOBAL__.ops_cached.$gwx67_33=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_33);return __WXML_GLOBAL__.ops_cached.$gwx67_33
}
function gz$gwx67_34(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_34)return __WXML_GLOBAL__.ops_cached.$gwx67_34
__WXML_GLOBAL__.ops_cached.$gwx67_34=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'ump-tips-container'])
Z([3,'_tic'])
Z([[6],[[7],[3,'opt']],[3,'kdtId']])
Z([[6],[[7],[3,'opt']],[3,'query']])
Z([[7],[3,'seActivity']])
Z(z[1])
Z([3,'_p'])
Z([[7],[3,'currentActivity']])
Z([[8],'showSharePop',[[8],'en',[1,'handleShowInSourcingSharePop']]])
Z([[6],[[7],[3,'opt']],[3,'fissionSku']])
Z([[7],[3,'showInSourcingSharePop']])
Z([[7],[3,'showNewCustomerCouponTip']])
Z(z[1])
Z([[7],[3,'buyButtonPop']])
Z([[7],[3,'newCustomerCouponPopIcon']])
Z([[7],[3,'showGroupBargin']])
Z(z[1])
Z(z[7])
Z(z[2])
Z([[7],[3,'goodsPicture']])
Z([[7],[3,'goodsPrice']])
Z([[7],[3,'showGrouponTip']])
Z(z[1])
Z(z[7])
Z(z[2])
Z([[2,'!'],[[6],[[7],[3,'opt']],[3,'isGroupOn']]])
Z(z[1])
Z(z[6])
Z([[6],[[7],[3,'opt']],[3,'buttonUmpTimelimitModel']])
Z([[7],[3,'countDownIcon']])
Z([[8],'tap',[[8],'en',[1,'handleCountdownClick']]])
Z([[6],[[7],[3,'opt']],[3,'isGroupOn']])
Z(z[1])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx67_34);return __WXML_GLOBAL__.ops_cached.$gwx67_34
}
function gz$gwx67_35(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_35)return __WXML_GLOBAL__.ops_cached.$gwx67_35
__WXML_GLOBAL__.ops_cached.$gwx67_35=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_35);return __WXML_GLOBAL__.ops_cached.$gwx67_35
}
function gz$gwx67_36(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_36)return __WXML_GLOBAL__.ops_cached.$gwx67_36
__WXML_GLOBAL__.ops_cached.$gwx67_36=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_36);return __WXML_GLOBAL__.ops_cached.$gwx67_36
}
function gz$gwx67_37(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_37)return __WXML_GLOBAL__.ops_cached.$gwx67_37
__WXML_GLOBAL__.ops_cached.$gwx67_37=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'title'])
Z([[8],'tap',[[8],'en',[1,'toggle']]])
Z([3,'_tic'])
Z([[7],[3,'vanIconClass']])
Z([3,'arrow'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_37);return __WXML_GLOBAL__.ops_cached.$gwx67_37
}
function gz$gwx67_38(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_38)return __WXML_GLOBAL__.ops_cached.$gwx67_38
__WXML_GLOBAL__.ops_cached.$gwx67_38=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_38);return __WXML_GLOBAL__.ops_cached.$gwx67_38
}
function gz$gwx67_39(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_39)return __WXML_GLOBAL__.ops_cached.$gwx67_39
__WXML_GLOBAL__.ops_cached.$gwx67_39=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'priceBarList']])
Z([3,'_tic'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'isEnable']],[[6],[[7],[3,'item']],[3,'price']]])
Z(z[3])
Z([3,'price-calendar-bar__item'])
Z([[7],[3,'item']])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx67_39);return __WXML_GLOBAL__.ops_cached.$gwx67_39
}
function gz$gwx67_40(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_40)return __WXML_GLOBAL__.ops_cached.$gwx67_40
__WXML_GLOBAL__.ops_cached.$gwx67_40=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCategoryBar']])
Z([3,'scb'])
Z([[7],[3,'themeVars']])
Z(z[0])
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([[8],'tap',[[8],'en',[1,'handleShowPopupCategory']]])
Z([1,true])
Z(z[0])
Z(z[4])
Z(z[5])
Z([3,'category'])
Z(z[6])
Z([3,'common-pop'])
Z([[8],'close',[[8],'en',[1,'handleHidePopupCategory']]])
Z([3,'bottom'])
Z(z[8])
Z(z[8])
Z([[7],[3,'showPopupCategory']])
Z(z[5])
Z([3,'common-pop__btn'])
Z([[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]])
Z(z[4])
Z(z[5])
Z([3,'common-pop__db'])
Z([[8],'tap',[[8],'en',[1,'handleHidePopupCategory']]])
Z(z[8])
Z([3,'primary'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_40);return __WXML_GLOBAL__.ops_cached.$gwx67_40
}
function gz$gwx67_41(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_41)return __WXML_GLOBAL__.ops_cached.$gwx67_41
__WXML_GLOBAL__.ops_cached.$gwx67_41=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isFullscreen']])
Z([3,'image-block-navbar'])
Z([a,[3,'top:'],[[2,'+'],[[6],[[7],[3,'navRect']],[3,'top']],[1,'px']],[3,'; height:'],[[2,'+'],[[6],[[7],[3,'navRect']],[3,'height']],[1,'px']]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'allPictures']],[3,'length']],[1,1]],[[2,'||'],[[2,'!'],[[7],[3,'isVideoCurrent']]],[[7],[3,'isVideoStopped']]]])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'image-block__close image-block__close--left'])
Z([[8],'tap',[[9],[[9],[[8],'en',[1,'$emit']],[[8],'et',[1,'stop']]],[[8],'args',[[4],[[5],[1,'close-screen']]]]]])
Z([3,'cross'])
Z([3,'normal-cover'])
Z(z[3])
Z([[2,'&&'],[[6],[[7],[3,'goodsBaseInfo']],[3,'isDisplaySkuPicture']],[[7],[3,'currentSkuKey']]])
})(__WXML_GLOBAL__.ops_cached.$gwx67_41);return __WXML_GLOBAL__.ops_cached.$gwx67_41
}
function gz$gwx67_42(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_42)return __WXML_GLOBAL__.ops_cached.$gwx67_42
__WXML_GLOBAL__.ops_cached.$gwx67_42=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'video-controls'])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'click']]]]]])
Z([[7],[3,'controlsStyle']])
Z([[7],[3,'isShowPlayToggle']])
Z([3,'_tic'])
Z(z[0])
Z(z[0])
Z([3,'video-play__icon'])
Z([[9],[[8],'tap',[[9],[[8],'en',[1,'true']],[[8],'et',[1,'stop']]]],[[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'toggle-play']]]]]]])
Z([[2,'?:'],[[7],[3,'isPlaying']],[1,'pause'],[1,'play']])
Z([3,'video-progress'])
Z([[7],[3,'showTime']])
Z([3,'#fff'])
Z(z[5])
Z(z[0])
Z([3,'slider'])
Z(z[16])
Z([[8],'change',[[8],'en',[1,'onProgressChange']]])
Z([3,'rgba(255, 255, 255, 0.2)'])
Z([1,100])
Z([1,0])
Z([1,0.001])
Z([1,true])
Z([[7],[3,'percentage']])
Z(z[12])
Z([[7],[3,'isShowToggle']])
Z(z[5])
Z(z[0])
Z(z[0])
Z([3,'video-toggle'])
Z([[9],[[8],'tMuted',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'toggle-muted']]]]]],[[8],'tFullscreen',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'toggle-fullscreen']]]]]]])
Z([[7],[3,'isFullscreen']])
Z([[7],[3,'isShowFullToggle']])
Z([[7],[3,'muted']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_42);return __WXML_GLOBAL__.ops_cached.$gwx67_42
}
function gz$gwx67_43(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_43)return __WXML_GLOBAL__.ops_cached.$gwx67_43
__WXML_GLOBAL__.ops_cached.$gwx67_43=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'video-toggle'])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'video-toggle__icon'])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'t-muted']]]]]])
Z([[2,'?:'],[[7],[3,'muted']],[[7],[3,'volumeOff']],[[7],[3,'volumeOn']]])
Z([[7],[3,'isShowFullToggle']])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[8],'tap',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'t-fullscreen']]]]]])
Z([[2,'?:'],[[7],[3,'fullscreen']],[1,'shrink'],[1,'expand-o']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_43);return __WXML_GLOBAL__.ops_cached.$gwx67_43
}
function gz$gwx67_44(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_44)return __WXML_GLOBAL__.ops_cached.$gwx67_44
__WXML_GLOBAL__.ops_cached.$gwx67_44=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_44);return __WXML_GLOBAL__.ops_cached.$gwx67_44
}
function gz$gwx67_45(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_45)return __WXML_GLOBAL__.ops_cached.$gwx67_45
__WXML_GLOBAL__.ops_cached.$gwx67_45=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'package-buy'])
Z([[8],'tap',[[8],'en',[1,'goPackageList']]])
Z([3,'_tic'])
Z([1,false])
Z([3,'discount-packages-container'])
Z(z[3])
Z(z[4])
Z([3,'align-right'])
Z([[7],[3,'isMultiPackage']])
Z([3,'优惠套餐'])
Z([3,'cell-title__class'])
Z(z[9])
Z(z[3])
Z(z[4])
Z([3,'package-buy-lists'])
Z([3,'cell-value__class'])
Z([3,'item'])
Z([[6],[[7],[3,'packageBuy']],[3,'goodsList']])
Z([3,'id'])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'planType']],[1,1]],[[6],[[7],[3,'item']],[3,'showPreference']]])
})(__WXML_GLOBAL__.ops_cached.$gwx67_45);return __WXML_GLOBAL__.ops_cached.$gwx67_45
}
function gz$gwx67_46(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_46)return __WXML_GLOBAL__.ops_cached.$gwx67_46
__WXML_GLOBAL__.ops_cached.$gwx67_46=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cashback-popup'])
Z([3,'_tic'])
Z([[2,'&&'],[[7],[3,'isCashbackPro']],[[7],[3,'isCashbackProStoredValue']]])
Z(z[1])
Z([[7],[3,'isCashbackPro']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_46);return __WXML_GLOBAL__.ops_cached.$gwx67_46
}
function gz$gwx67_47(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_47)return __WXML_GLOBAL__.ops_cached.$gwx67_47
__WXML_GLOBAL__.ops_cached.$gwx67_47=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'estimate-price-intro'])
Z([3,'_p'])
Z([3,'estimate-price-intro__title'])
Z([[8],'tap',[[8],'en',[1,'toggle']]])
Z([3,'discount-detail-block'])
Z([[2,'==='],[[6],[[7],[3,'goodsEstimatePriceData']],[3,'num']],[1,1]])
Z([3,'_tic'])
Z([[7],[3,'vanIconClass']])
Z([3,'arrow'])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[7],[3,'isShowOptimalCoupon']])
Z(z[6])
Z(z[1])
Z([[6],[[7],[3,'estimateCouponShowList']],[1,0]])
Z([[8],'tap',[[8],'en',[1,'handleUmpCouponClick']]])
Z([1,true])
Z([[7],[3,'kdtId']])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx67_47);return __WXML_GLOBAL__.ops_cached.$gwx67_47
}
function gz$gwx67_48(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_48)return __WXML_GLOBAL__.ops_cached.$gwx67_48
__WXML_GLOBAL__.ops_cached.$gwx67_48=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'postageRule']])
Z(z[0])
Z([3,'_tic'])
Z([1,false])
Z([3,'postage-cell'])
Z(z[4])
Z(z[5])
Z(z[6])
Z(z[4])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx67_48);return __WXML_GLOBAL__.ops_cached.$gwx67_48
}
function gz$gwx67_49(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_49)return __WXML_GLOBAL__.ops_cached.$gwx67_49
__WXML_GLOBAL__.ops_cached.$gwx67_49=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'height: 100%'])
Z([[8],'next',[[8],'en',[1,'handleAuthNext']]])
Z([[7],[3,'kdtId']])
Z([3,'get_coupon'])
Z([3,'position: absolute; width: 100%; height: 100%;'])
Z([3,'separate'])
Z([a,[3,'promotion '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'coupon']],[3,'goodsList']],[[2,'>'],[[6],[[6],[[7],[3,'coupon']],[3,'goodsList']],[3,'length']],[1,0]]],[1,'promotion--showcase'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isSuper']],[1,'promotion--vip'],[1,'']]])
Z(z[1])
Z([3,'promotion__inner'])
Z([[8],'tap',[[8],'en',[1,'handlePromotion']]])
Z([3,'promotion__head'])
Z([a,[[2,'?:'],[1,true],[1,'promotion__head-top'],[1,'']],z[8][3],[[2,'?:'],[[7],[3,'isSuper']],[1,'promotion__head-top_vip'],[1,'']]])
Z([[7],[3,'isYuanUnit']])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'unit']],[[2,'!'],[[7],[3,'isYuanUnit']]]])
Z([[6],[[7],[3,'coupon']],[3,'condition']])
Z([[6],[[7],[3,'coupon']],[3,'extraCondition']])
Z([[6],[[7],[3,'coupon']],[3,'tag']])
Z([3,'promotion__content'])
Z(z[0])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'goodsList']],[[2,'>'],[[6],[[6],[[7],[3,'coupon']],[3,'goodsList']],[3,'length']],[1,0]]])
Z([[7],[3,'tagName']])
Z(z[0])
Z(z[22])
Z([[6],[[7],[3,'coupon']],[3,'valid']])
Z([a,[3,'promotion__action '],[[2,'?:'],[[6],[[7],[3,'coupon']],[3,'actionText']],[1,'promotion__action--has-btn'],[1,'']]])
Z([[2,'&&'],[[6],[[7],[3,'coupon']],[3,'actionText']],[[2,'!'],[[6],[[7],[3,'coupon']],[3,'got']]]])
Z([[7],[3,'hasArrow']])
Z([3,'promotion__arrow'])
Z([[7],[3,'isSuper']])
Z(z[0])
Z([3,'#733500'])
Z([3,'arrow'])
Z([3,'18px'])
Z(z[0])
Z([3,'var(--ump-icon, #323233)'])
Z(z[33])
Z([3,'16px'])
Z([[6],[[7],[3,'coupon']],[3,'got']])
Z([[6],[[7],[3,'guideInfo']],[3,'needGuide']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_49);return __WXML_GLOBAL__.ops_cached.$gwx67_49
}
function gz$gwx67_50(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_50)return __WXML_GLOBAL__.ops_cached.$gwx67_50
__WXML_GLOBAL__.ops_cached.$gwx67_50=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'goods-promotion__popup'])
Z([[8],'close',[[8],'en',[1,'closePop']]])
Z([3,'bottom'])
Z([1,true])
Z(z[6])
Z([[7],[3,'show']])
Z([[7],[3,'showComp']])
Z([3,'goods-promotion__popup-wrapper'])
Z(z[6])
Z([[2,'&&'],[[7],[3,'optimalCouponShowList']],[[2,'>'],[[6],[[7],[3,'optimalCouponShowList']],[3,'length']],[1,0]]])
Z([[7],[3,'showEstimatePrice']])
Z(z[0])
Z(z[1])
Z([[8],'triggerCouponClick',[[8],'en',[1,'handleGetCoupon']]])
Z([[7],[3,'estimateCouponShowList']])
Z([[7],[3,'goodsEstimatePriceData']])
Z([[7],[3,'goodsSpe']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'panelSource']])
Z([3,'index'])
Z([3,'coupon'])
Z([[7],[3,'optimalCouponShowList']])
Z(z[22])
Z(z[0])
Z(z[1])
Z([[7],[3,'coupon']])
Z([[8],'tap',[[8],'en',[1,'handleOptimalCouponClick']]])
Z([[7],[3,'index']])
Z(z[6])
Z(z[20])
Z([[7],[3,'showOptimalCouponMoreBtn']])
Z(z[1])
Z([3,'goods-promotion__popup-more'])
Z([[8],'tap',[[8],'en',[1,'unfoldOptimalCouponList']]])
Z(z[0])
Z([3,'#969799'])
Z([3,'goods-promotion__popup-more-icon'])
Z([3,'arrow-down'])
Z([3,'12px'])
Z([[2,'&&'],[[7],[3,'formatedGoodsPromotion']],[[2,'>'],[[6],[[7],[3,'formatedGoodsPromotion']],[3,'length']],[1,0]]])
Z([3,'goods-promotion__popup-cnt-title'])
Z([[7],[3,'hasMemberGuide']])
Z(z[44])
Z(z[0])
Z(z[1])
Z([3,'#999'])
Z([[8],'tap',[[8],'en',[1,'showGuide']]])
Z([3,'question-o'])
Z([3,'14px'])
Z(z[42])
Z(z[22])
Z([3,'promotion'])
Z([[7],[3,'formatedGoodsPromotion']])
Z(z[22])
Z(z[0])
Z(z[1])
Z([[7],[3,'promotion']])
Z([[8],'tap',[[8],'en',[1,'onPromotionClick']]])
Z([[6],[[7],[3,'promotion']],[3,'hasExtraDesc']])
Z(z[30])
Z(z[6])
Z(z[20])
Z([[2,'&&'],[[7],[3,'umpCouponShowList']],[[2,'>'],[[6],[[7],[3,'umpCouponShowList']],[3,'length']],[1,0]]])
Z(z[22])
Z(z[23])
Z([[7],[3,'umpCouponShowList']])
Z(z[22])
Z(z[0])
Z(z[1])
Z(z[28])
Z([[8],'tap',[[8],'en',[1,'handleUmpCouponClick']]])
Z(z[30])
Z(z[6])
Z(z[20])
Z(z[12])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'estimateCouponList']],[[2,'>'],[[6],[[7],[3,'estimateCouponList']],[3,'length']],[1,0]]],[[7],[3,'showEstimatePrice']]])
Z(z[0])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[8],'close',[[8],'en',[1,'hidePopUpMore']]])
Z(z[5])
Z(z[6])
Z(z[6])
Z([[7],[3,'isShowMore']])
Z(z[10])
Z(z[6])
Z([[6],[[7],[3,'moreText']],[3,'isShowMeetReducePostage']])
Z(z[0])
Z(z[20])
Z([[6],[[7],[3,'moreText']],[3,'meetReducePostageData']])
Z(z[0])
Z(z[1])
Z(z[1])
Z(z[3])
Z([[9],[[8],'close',[[8],'en',[1,'hideCashBackRule']]],[[8],'clickOverlay',[[8],'en',[1,'hideCashBackRule']]]])
Z(z[5])
Z(z[6])
Z(z[6])
Z([[7],[3,'showCashBackRulePop']])
Z(z[0])
Z([[7],[3,'cashbackProData']])
Z([[7],[3,'isCashbackPro']])
Z([[7],[3,'promotionActivity']])
Z(z[0])
Z(z[1])
Z(z[1])
Z(z[6])
Z(z[3])
Z([[9],[[8],'close',[[8],'en',[1,'hideGuide']]],[[8],'clickOverlay',[[8],'en',[1,'hideGuide']]]])
Z(z[5])
Z(z[6])
Z(z[6])
Z([[7],[3,'showGuidePop']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_50);return __WXML_GLOBAL__.ops_cached.$gwx67_50
}
function gz$gwx67_51(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_51)return __WXML_GLOBAL__.ops_cached.$gwx67_51
__WXML_GLOBAL__.ops_cached.$gwx67_51=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sku-container'])
Z([[6],[[7],[3,'messagesOpt']],[3,'needPicker']])
Z([3,'_tic'])
Z([3,'bottom'])
Z([1,true])
Z([[7],[3,'showDatePicker']])
Z(z[5])
Z(z[2])
Z([3,'_p'])
Z(z[8])
Z([[9],[[8],'cancel',[[8],'en',[1,'onPickerCancel']]],[[8],'confirm',[[8],'en',[1,'onPickerConfirm']]]])
Z([[6],[[7],[3,'pickerOpts']],[3,'minDate']])
Z([[6],[[7],[3,'pickerOpts']],[3,'title']])
Z([[6],[[7],[3,'pickerOpts']],[3,'type']])
Z([[6],[[7],[3,'pickerOpts']],[3,'value']])
Z([3,'sku-header'])
Z(z[2])
Z(z[8])
Z([[8],'preview',[[8],'en',[1,'onPreview']]])
Z([[7],[3,'headerOpt']])
Z([3,'sku-header__goods-mes'])
Z(z[2])
Z(z[19])
Z([[7],[3,'themeTag']])
Z([3,'sku-price-extra'])
Z(z[2])
Z(z[19])
Z([3,'sku-body'])
Z([3,'sku-group-header'])
Z([[2,'&&'],[[6],[[7],[3,'rowOpt']],[3,'show']],[[7],[3,'showRowSkeleton']]])
Z([[2,'&&'],[[6],[[7],[3,'rowOpt']],[3,'show']],[[7],[3,'showRowBlock']]])
Z(z[2])
Z(z[8])
Z(z[8])
Z([[9],[[8],'preview',[[8],'en',[1,'onPreview']]],[[8],'select',[[8],'en',[1,'onSelect']]]])
Z([[7],[3,'rowOpt']])
Z([[7],[3,'selected']])
Z([3,'sku-group-main'])
Z([[6],[[7],[3,'stepperOpt']],[3,'show']])
Z(z[2])
Z(z[8])
Z(z[8])
Z([[9],[[8],'change',[[8],'en',[1,'onStepperChange']]],[[8],'overLimit',[[8],'en',[1,'onVerLimit']]]])
Z([[7],[3,'stepperOpt']])
Z([[6],[[7],[3,'birtydayInfo']],[3,'customerRelation']])
Z(z[2])
Z(z[8])
Z([[8],'change',[[8],'en',[1,'onBirthdayChange']]])
Z([[7],[3,'birtydayInfo']])
Z([3,'sku-group-footer'])
Z([[6],[[7],[3,'messagesOpt']],[3,'show']])
Z(z[2])
Z(z[8])
Z(z[8])
Z([3,'messages'])
Z([[9],[[8],'dateClick',[[8],'en',[1,'onDateTimeClick']]],[[8],'change',[[8],'en',[1,'onMessageChange']]]])
Z([[7],[3,'messagesOpt']])
Z([[6],[[7],[3,'sku']],[3,'skuId']])
Z([3,'sku-group-goods-detail'])
Z([3,'sku-footer-info'])
Z(z[2])
Z(z[8])
Z(z[8])
Z([[9],[[8],'authClick',[[8],'en',[1,'onSubmit']]],[[8],'userAuthorizeShow',[[8],'en',[1,'onUserAuthorizeShow']]]])
Z([[7],[3,'footerOpt']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_51);return __WXML_GLOBAL__.ops_cached.$gwx67_51
}
function gz$gwx67_52(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_52)return __WXML_GLOBAL__.ops_cached.$gwx67_52
__WXML_GLOBAL__.ops_cached.$gwx67_52=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_52);return __WXML_GLOBAL__.ops_cached.$gwx67_52
}
function gz$gwx67_53(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_53)return __WXML_GLOBAL__.ops_cached.$gwx67_53
__WXML_GLOBAL__.ops_cached.$gwx67_53=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'onClick']]])
Z([3,'_tic'])
Z([1,true])
Z([1,false])
Z([3,'sku-message__input'])
Z(z[3])
Z([[6],[[7],[3,'message']],[3,'name']])
Z([[6],[[7],[3,'message']],[3,'placeholder']])
Z(z[3])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'required']],[1,1]])
Z([[6],[[7],[3,'message']],[3,'type']])
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_53);return __WXML_GLOBAL__.ops_cached.$gwx67_53
}
function gz$gwx67_54(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_54)return __WXML_GLOBAL__.ops_cached.$gwx67_54
__WXML_GLOBAL__.ops_cached.$gwx67_54=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'btnItem'])
Z([[6],[[7],[3,'opt']],[3,'buttons']])
Z(z[0])
Z([[6],[[6],[[7],[3,'btnItem']],[3,'auth']],[3,'authAllowDeny']])
Z([[6],[[6],[[7],[3,'btnItem']],[3,'auth']],[3,'authTypeList']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[7])
Z([3,'sku-actions__inner'])
Z([[6],[[6],[[7],[3,'btnItem']],[3,'auth']],[3,'authStyle']])
Z([[9],[[8],'next',[[9],[[8],'en',[1,'onBtnClick']],[[8],'args',[[4],[[5],[[7],[3,'btnItem']]]]]]],[[8],'authPopupShow',[[8],'en',[1,'onPopupShow']]]])
Z([[6],[[7],[3,'opt']],[3,'kdtId']])
Z([[2,'!'],[[6],[[6],[[7],[3,'btnItem']],[3,'auth']],[3,'notNeedUpdateNicknameAndAvatar']]])
Z([[6],[[6],[[7],[3,'btnItem']],[3,'auth']],[3,'authScene']])
Z([3,'separate'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_54);return __WXML_GLOBAL__.ops_cached.$gwx67_54
}
function gz$gwx67_55(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_55)return __WXML_GLOBAL__.ops_cached.$gwx67_55
__WXML_GLOBAL__.ops_cached.$gwx67_55=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sku-birthday'])
Z([3,'key'])
Z([3,'val'])
Z([[7],[3,'optVals']])
Z(z[1])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'select',[[8],'en',[1,'onSelect']]])
Z([[7],[3,'i']])
Z([[7],[3,'key']])
Z([[7],[3,'val']])
Z([[7],[3,'birthdayKey']])
Z(z[5])
Z([[2,'&&'],[[7],[3,'birthdayKey']],[[7],[3,'isShowBirthdayText']]])
Z([1,true])
Z(z[5])
Z(z[6])
Z([3,'birthday-input'])
Z([[8],'blur',[[8],'en',[1,'onMessage']]])
Z([3,'祝福语'])
Z([3,'100'])
Z([3,'请填写祝福语'])
Z([[7],[3,'birthdayText']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_55);return __WXML_GLOBAL__.ops_cached.$gwx67_55
}
function gz$gwx67_56(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_56)return __WXML_GLOBAL__.ops_cached.$gwx67_56
__WXML_GLOBAL__.ops_cached.$gwx67_56=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'showImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_56);return __WXML_GLOBAL__.ops_cached.$gwx67_56
}
function gz$gwx67_57(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_57)return __WXML_GLOBAL__.ops_cached.$gwx67_57
__WXML_GLOBAL__.ops_cached.$gwx67_57=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'show']])
Z([3,'index'])
Z([3,'message'])
Z([[7],[3,'messageList']])
Z([3,'name'])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'image']])
Z([3,'_tic'])
Z([3,'sku-messages__image-cell'])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'required']],[1,1]])
Z([[6],[[7],[3,'message']],[3,'name']])
Z([3,'6.2em'])
Z([3,'_p'])
Z([a,[3,'sku-messages__image-cell-value '],[[2,'?:'],[[6],[[6],[[7],[3,'messageValues']],[[7],[3,'index']]],[3,'value']],[1,'sku-messages__image-cell--active'],[1,'']]])
Z([[8],'tap',[[9],[[8],'en',[1,'onChoose']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]])
Z(z[6])
Z([3,'photograph'])
Z([3,'18px'])
Z(z[6])
Z([3,'#fff'])
Z([3,'cross'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'date']],[[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'time']]],[[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'datetime']]])
Z(z[6])
Z(z[11])
Z(z[11])
Z([[9],[[8],'dateClick',[[8],'en',[1,'onDateTimeClick']]],[[8],'confirm',[[9],[[8],'en',[1,'onDateTimerPicker']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]]])
Z([[7],[3,'index']])
Z([[7],[3,'message']])
Z([[6],[[6],[[7],[3,'messageValues']],[[7],[3,'index']]],[3,'value']])
Z([[2,'==='],[[6],[[7],[3,'message']],[3,'type']],[1,'idcard']])
Z([1,true])
Z(z[6])
Z(z[11])
Z(z[11])
Z([1,false])
Z([[2,'!'],[[6],[[7],[3,'message']],[3,'multiple']]])
Z([3,'sku-messages_id-card-field'])
Z([[9],[[8],'blur',[[8],'en',[1,'onMessage']]],[[8],'input',[[9],[[8],'en',[1,'onInput']],[[8],'args',[[4],[[5],[[7],[3,'index']]]]]]]])
Z(z[9])
Z([3,'200'])
Z([[6],[[7],[3,'message']],[3,'placeholder']])
Z(z[8])
Z([[6],[[7],[3,'message']],[3,'type']])
Z(z[27])
Z(z[6])
Z(z[29])
Z(z[6])
Z(z[11])
Z(z[11])
Z(z[34])
Z(z[36])
Z(z[9])
Z(z[38])
Z(z[39])
Z(z[8])
Z(z[41])
Z(z[27])
})(__WXML_GLOBAL__.ops_cached.$gwx67_57);return __WXML_GLOBAL__.ops_cached.$gwx67_57
}
function gz$gwx67_58(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_58)return __WXML_GLOBAL__.ops_cached.$gwx67_58
__WXML_GLOBAL__.ops_cached.$gwx67_58=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sku__price'])
Z([3,'sku__price-info'])
Z([[6],[[7],[3,'opt']],[3,'pricePrefix']])
Z([[6],[[7],[3,'opt']],[3,'priceSymbol']])
Z([[6],[[7],[3,'umpTags']],[3,'length']])
Z([3,'_tic'])
Z([1,true])
Z([[7],[3,'umpTags']])
Z([[6],[[7],[3,'normalTags']],[3,'length']])
Z(z[5])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z([[7],[3,'normalTags']])
Z([[6],[[7],[3,'opt']],[3,'oldPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_58);return __WXML_GLOBAL__.ops_cached.$gwx67_58
}
function gz$gwx67_59(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_59)return __WXML_GLOBAL__.ops_cached.$gwx67_59
__WXML_GLOBAL__.ops_cached.$gwx67_59=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'skuRowClass']])
Z([[6],[[7],[3,'skuRow']],[3,'isMultiple']])
Z([a,[1,'sku-row__body'],[3,' '],[[2,'?:'],[[7],[3,'isScroll']],[1,'sku-row__body--scroll'],[1,'']]])
Z([3,'scroll'])
Z(z[3])
Z([[7],[3,'isScroll']])
Z([3,'_p'])
Z([3,'sku-row__body-scroll'])
Z([[8],'scroll',[[8],'en',[1,'onScroll']]])
Z([1,true])
Z([[7],[3,'showIndicator']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_59);return __WXML_GLOBAL__.ops_cached.$gwx67_59
}
function gz$gwx67_60(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_60)return __WXML_GLOBAL__.ops_cached.$gwx67_60
__WXML_GLOBAL__.ops_cached.$gwx67_60=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([a,[3,'sku-row__item '],[[2,'?:'],[[7],[3,'choosed']],[1,'sku-row__item--active'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[7],[3,'choosable']]],[1,'sku-row__item--disabled'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'largeImageMode']],[1,'sku-row__image-item'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'itemPrice']],[1,'sku-row__item--show-price'],[1,'']],[3,' '],[[2,'?:'],[[6],[[7],[3,'multiSkuDecision']],[3,'skuDifferentialPrice']],[1,'sku-row__item--has-price-affect'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'skuValue']],[3,'isHot']],[[6],[[7],[3,'skuValue']],[3,'isStockHot']]],[1,'sku-row__item--has-hot-label'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'multiSkuDecision']],[3,'skuDifferentialPrice']],[[7],[3,'showImage']]],[1,'sku-row__item--has-price-affect-img'],[1,'']]])
Z([[8],'tap',[[8],'en',[1,'onSelect']]])
Z([[7],[3,'lastStyle']])
Z([[7],[3,'showImage']])
Z([[7],[3,'itemPrice']])
Z([[7],[3,'largeImageMode']])
Z([[7],[3,'hotLabel']])
Z([[7],[3,'stockLabel']])
Z([[7],[3,'showSoldOutTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_60);return __WXML_GLOBAL__.ops_cached.$gwx67_60
}
function gz$gwx67_61(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_61)return __WXML_GLOBAL__.ops_cached.$gwx67_61
__WXML_GLOBAL__.ops_cached.$gwx67_61=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'opt']],[3,'tree']],[3,'length']])
Z([3,'index'])
Z([3,'skuTreeItem'])
Z([[6],[[7],[3,'opt']],[3,'tree']])
Z(z[1])
Z([3,'_tic'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([[2,'==='],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'opt']],[3,'tree']],[3,'length']],[1,1]]])
Z([[7],[3,'skuTreeItem']])
Z([3,'i'])
Z([3,'skuValue'])
Z([[6],[[7],[3,'skuTreeItem']],[3,'v']])
Z([3,'id'])
Z(z[5])
Z([3,'_p'])
Z(z[14])
Z([[9],[[8],'preview',[[8],'en',[1,'onPreview']]],[[8],'select',[[8],'en',[1,'onSelect']]]])
Z([[6],[[7],[3,'opt']],[3,'disableSoldoutSku']])
Z([[7],[3,'i']])
Z([[7],[3,'labelData']])
Z([[6],[[7],[3,'skuTreeItem']],[3,'largeImageMode']])
Z([[6],[[7],[3,'opt']],[3,'multiSkuDecision']])
Z([[6],[[7],[3,'priceMap']],[[6],[[7],[3,'skuValue']],[3,'id']]])
Z([[7],[3,'selected']])
Z([[6],[[7],[3,'skuTreeItem']],[3,'kS']])
Z([[7],[3,'skuValue']])
Z([[6],[[7],[3,'skuTreeItem']],[3,'topLength']])
Z([[7],[3,'updateTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_61);return __WXML_GLOBAL__.ops_cached.$gwx67_61
}
function gz$gwx67_62(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_62)return __WXML_GLOBAL__.ops_cached.$gwx67_62
__WXML_GLOBAL__.ops_cached.$gwx67_62=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'sku-stepper-stock '],[[7],[3,'customClass']]])
Z([[6],[[7],[3,'opt']],[3,'showTitle']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[3])
Z([3,'sku__stepper'])
Z([[9],[[8],'overlimit',[[8],'en',[1,'onOverLimit']]],[[8],'change',[[8],'en',[1,'onChange']]]])
Z([[6],[[7],[3,'opt']],[3,'disableStepperInput']])
Z([[6],[[7],[3,'opt']],[3,'disabled']])
Z([3,'stp-input'])
Z([1,true])
Z([[6],[[7],[3,'opt']],[3,'stepperLimit']])
Z([[6],[[7],[3,'opt']],[3,'stepperMinLimit']])
Z([3,'stp-minus'])
Z([3,'stp-plus'])
Z([3,'small'])
Z([[6],[[7],[3,'opt']],[3,'selectedNum']])
Z([[6],[[7],[3,'opt']],[3,'showQuotaText']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_62);return __WXML_GLOBAL__.ops_cached.$gwx67_62
}
function gz$gwx67_63(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_63)return __WXML_GLOBAL__.ops_cached.$gwx67_63
__WXML_GLOBAL__.ops_cached.$gwx67_63=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[6],[[7],[3,'opt']],[3,'hideStock']]])
Z([[6],[[7],[3,'opt']],[3,'selectedText']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_63);return __WXML_GLOBAL__.ops_cached.$gwx67_63
}
function gz$gwx67_64(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_64)return __WXML_GLOBAL__.ops_cached.$gwx67_64
__WXML_GLOBAL__.ops_cached.$gwx67_64=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'tag'])
Z([[7],[3,'tags']])
Z(z[0])
Z([3,'_tic'])
Z([3,'sku__price-tag-wrap'])
Z([[7],[3,'plain']])
Z(z[6])
Z([[7],[3,'round']])
Z([3,'sku__price-tag'])
Z([[6],[[7],[3,'tag']],[3,'containerStyle']])
Z([[6],[[7],[3,'tag']],[3,'preText']])
Z([[6],[[7],[3,'tag']],[3,'text']])
Z([[6],[[7],[3,'tag']],[3,'sufText']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_64);return __WXML_GLOBAL__.ops_cached.$gwx67_64
}
function gz$gwx67_65(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_65)return __WXML_GLOBAL__.ops_cached.$gwx67_65
__WXML_GLOBAL__.ops_cached.$gwx67_65=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_65);return __WXML_GLOBAL__.ops_cached.$gwx67_65
}
function gz$gwx67_66(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_66)return __WXML_GLOBAL__.ops_cached.$gwx67_66
__WXML_GLOBAL__.ops_cached.$gwx67_66=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'dateData'])
Z([[7],[3,'renderDays']])
Z([3,'dateSkuId'])
Z([3,'_p'])
Z([a,[3,'date-calendar-item '],[[2,'?:'],[[2,'==='],[[7],[3,'activeId']],[[6],[[7],[3,'dateData']],[3,'id']]],[1,'date-calendar-item--active'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'dateData']],[3,'date']],[[2,'-'],[1,1]]],[1,'date-calendar-item--empty'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'dateData']],[3,'isEnable']]],[1,'date-calendar-item--disabled'],[1,'']]])
Z([[8],'tap',[[9],[[8],'en',[1,'onItemClick']],[[8],'args',[[4],[[5],[[5],[[7],[3,'dateData']]],[[7],[3,'index']]]]]]])
Z([[6],[[7],[3,'dateData']],[3,'header']])
Z([[6],[[7],[3,'dateData']],[3,'footer']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_66);return __WXML_GLOBAL__.ops_cached.$gwx67_66
}
function gz$gwx67_67(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_67)return __WXML_GLOBAL__.ops_cached.$gwx67_67
__WXML_GLOBAL__.ops_cached.$gwx67_67=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'ecard']])
Z([3,'ecard-extra'])
Z([[7],[3,'showInstructions']])
Z([[6],[[6],[[7],[3,'opt']],[3,'ecard']],[3,'isPriceCalendar']])
Z([[6],[[7],[3,'selectedDate']],[3,'id']])
Z([[7],[3,'activeMonth']])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[7])
Z([[7],[3,'calendarData']])
Z([[9],[[8],'selectMonth',[[8],'en',[1,'onMonthSelect']]],[[8],'selectDate',[[8],'en',[1,'onDateSelect']]]])
Z([[6],[[6],[[7],[3,'opt']],[3,'ecard']],[3,'itemPreOrderTimeStr']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_67);return __WXML_GLOBAL__.ops_cached.$gwx67_67
}
function gz$gwx67_68(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_68)return __WXML_GLOBAL__.ops_cached.$gwx67_68
__WXML_GLOBAL__.ops_cached.$gwx67_68=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'price-calendar'])
Z([3,'_tic'])
Z([1,false])
Z([3,'日期'])
Z([3,'virtual-order-tip-title'])
Z([3,'50px'])
Z([3,'virtual-order-tip'])
Z([[7],[3,'itemPreOrderTimeStr']])
Z([3,'item'])
Z([[6],[[7],[3,'calendarData']],[3,'months']])
Z([3,'name'])
Z([3,'_p'])
Z([3,'price-calendar-header__month'])
Z([[8],'tap',[[9],[[8],'en',[1,'onMonthClick']],[[8],'args',[[4],[[5],[[5],[[7],[3,'item']]],[[7],[3,'months']]]]]]])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'activeMonth']],[3,'name']],[[6],[[7],[3,'item']],[3,'name']]],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'activeMonth']],[3,'name']]],[[2,'==='],[[7],[3,'index']],[1,0]]]])
Z([[2,'&&'],[[7],[3,'activeItem']],[[6],[[6],[[7],[3,'activeItem']],[3,'days']],[3,'length']]])
Z([[7],[3,'activeDateId']])
Z([[7],[3,'activeMonth']])
Z(z[1])
Z(z[11])
Z([[8],'select',[[8],'en',[1,'onCalendarSelect']]])
Z([[7],[3,'activeItem']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_68);return __WXML_GLOBAL__.ops_cached.$gwx67_68
}
function gz$gwx67_69(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_69)return __WXML_GLOBAL__.ops_cached.$gwx67_69
__WXML_GLOBAL__.ops_cached.$gwx67_69=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_69);return __WXML_GLOBAL__.ops_cached.$gwx67_69
}
function gz$gwx67_70(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_70)return __WXML_GLOBAL__.ops_cached.$gwx67_70
__WXML_GLOBAL__.ops_cached.$gwx67_70=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_70);return __WXML_GLOBAL__.ops_cached.$gwx67_70
}
function gz$gwx67_71(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_71)return __WXML_GLOBAL__.ops_cached.$gwx67_71
__WXML_GLOBAL__.ops_cached.$gwx67_71=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'opt']],[3,'goodsAttributes']],[[6],[[6],[[7],[3,'opt']],[3,'goodsAttributes']],[3,'length']]])
Z([3,'index'])
Z([3,'attribute'])
Z([[6],[[7],[3,'opt']],[3,'goodsAttributes']])
Z(z[1])
Z([3,'_tic'])
Z([[2,'==='],[[7],[3,'index']],[1,0]])
Z([[7],[3,'attribute']])
Z([3,'skuValue'])
Z([[6],[[7],[3,'attribute']],[3,'v']])
Z([3,'id'])
Z(z[7])
Z(z[5])
Z([3,'_p'])
Z([[8],'select',[[8],'en',[1,'onSelect']]])
Z([[2,'==='],[[6],[[7],[3,'skuValue']],[3,'textStatus']],[1,0]])
Z([[7],[3,'selectedStr']])
Z([[7],[3,'skuValue']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_71);return __WXML_GLOBAL__.ops_cached.$gwx67_71
}
function gz$gwx67_72(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_72)return __WXML_GLOBAL__.ops_cached.$gwx67_72
__WXML_GLOBAL__.ops_cached.$gwx67_72=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLadderGroupon']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_72);return __WXML_GLOBAL__.ops_cached.$gwx67_72
}
function gz$gwx67_73(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_73)return __WXML_GLOBAL__.ops_cached.$gwx67_73
__WXML_GLOBAL__.ops_cached.$gwx67_73=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'tips']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_73);return __WXML_GLOBAL__.ops_cached.$gwx67_73
}
function gz$gwx67_74(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_74)return __WXML_GLOBAL__.ops_cached.$gwx67_74
__WXML_GLOBAL__.ops_cached.$gwx67_74=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'opt']],[3,'periodBuy']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx67_74);return __WXML_GLOBAL__.ops_cached.$gwx67_74
}
function gz$gwx67_75(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_75)return __WXML_GLOBAL__.ops_cached.$gwx67_75
__WXML_GLOBAL__.ops_cached.$gwx67_75=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'pointInfo']])
Z([3,'_tic'])
Z([3,'pre-icon pre-icon-weapp'])
Z([3,'#646566'])
Z([[6],[[7],[3,'pointInfo']],[3,'icon']])
Z([3,'16px'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_75);return __WXML_GLOBAL__.ops_cached.$gwx67_75
}
function gz$gwx67_76(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_76)return __WXML_GLOBAL__.ops_cached.$gwx67_76
__WXML_GLOBAL__.ops_cached.$gwx67_76=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_76);return __WXML_GLOBAL__.ops_cached.$gwx67_76
}
function gz$gwx67_77(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_77)return __WXML_GLOBAL__.ops_cached.$gwx67_77
__WXML_GLOBAL__.ops_cached.$gwx67_77=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'key'])
Z([3,'item'])
Z([[7],[3,'scoreList']])
Z(z[0])
Z([3,'review-rate__item'])
Z([3,'_tic'])
Z([[6],[[7],[3,'item']],[3,'color']])
Z([3,'star'])
Z([[7],[3,'size']])
Z([[6],[[7],[3,'item']],[3,'isHalf']])
Z(z[5])
Z([[6],[[7],[3,'item']],[3,'voidColor']])
Z([3,'item-half'])
Z(z[7])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx67_77);return __WXML_GLOBAL__.ops_cached.$gwx67_77
}
function gz$gwx67_78(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_78)return __WXML_GLOBAL__.ops_cached.$gwx67_78
__WXML_GLOBAL__.ops_cached.$gwx67_78=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([1,false])
Z([3,'goods-review-cell'])
Z([[8],'tap',[[8],'en',[1,'toEvaluationList']]])
Z([[7],[3,'showLink']])
Z([[2,'||'],[[7],[3,'cellTitle']],[1,'商品评价']])
Z([3,'goods-review-cell__title'])
Z([[2,'||'],[[7],[3,'cellValue']],[1,'暂无评价']])
Z([3,'goods-review-cell__value'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_78);return __WXML_GLOBAL__.ops_cached.$gwx67_78
}
function gz$gwx67_79(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_79)return __WXML_GLOBAL__.ops_cached.$gwx67_79
__WXML_GLOBAL__.ops_cached.$gwx67_79=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'review-detail-container'])
Z(z[0])
Z([3,'_p'])
Z([[8],'tap',[[8],'en',[1,'showEvaluationList']]])
Z([[7],[3,'tags']])
Z([3,'item'])
Z([[7],[3,'list']])
Z([3,'id'])
Z(z[0])
Z(z[3])
Z([3,'review-info'])
Z(z[4])
Z(z[0])
Z([[7],[3,'item']])
Z([[7],[3,'memberLabel']])
Z([[7],[3,'themeTag']])
Z(z[0])
Z(z[3])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([[8],'clickImgOnDisabled',[[8],'en',[1,'showEvaluationList']]])
Z([[6],[[7],[3,'item']],[3,'picturesList']])
Z([[6],[[7],[3,'item']],[3,'specification']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_79);return __WXML_GLOBAL__.ops_cached.$gwx67_79
}
function gz$gwx67_80(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_80)return __WXML_GLOBAL__.ops_cached.$gwx67_80
__WXML_GLOBAL__.ops_cached.$gwx67_80=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'formatedImages']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_80);return __WXML_GLOBAL__.ops_cached.$gwx67_80
}
function gz$gwx67_81(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_81)return __WXML_GLOBAL__.ops_cached.$gwx67_81
__WXML_GLOBAL__.ops_cached.$gwx67_81=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[7],[3,'content']],[[6],[[7],[3,'images']],[3,'length']]])
Z([3,'review-content'])
Z([[7],[3,'content']])
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'review-imgs'])
Z([[8],'clickOnDisabled',[[9],[[8],'en',[1,'$emit']],[[8],'args',[[4],[[5],[1,'click-img-on-disabled']]]]]])
Z([[7],[3,'disablePreview']])
Z([[7],[3,'images']])
Z([[7],[3,'skuDesc']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_81);return __WXML_GLOBAL__.ops_cached.$gwx67_81
}
function gz$gwx67_82(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_82)return __WXML_GLOBAL__.ops_cached.$gwx67_82
__WXML_GLOBAL__.ops_cached.$gwx67_82=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'review-item-user'])
Z([3,'flag__block'])
Z([[7],[3,'memberLevel']])
Z([[7],[3,'memberName']])
Z([[7],[3,'isSvipMember']])
Z([[6],[[7],[3,'item']],[3,'userReBuyModel']])
Z([3,'_tic'])
Z([3,'buy-flag'])
Z([[6],[[7],[3,'themeTag']],[3,'plain']])
Z(z[8])
Z(z[6])
Z([[7],[3,'rateColor']])
Z([1,5])
Z([1,true])
Z([[7],[3,'score']])
Z([[7],[3,'rateSize']])
Z([3,'#DCDEE0'])
Z([3,'star'])
Z([[7],[3,'showDate']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_82);return __WXML_GLOBAL__.ops_cached.$gwx67_82
}
function gz$gwx67_83(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_83)return __WXML_GLOBAL__.ops_cached.$gwx67_83
__WXML_GLOBAL__.ops_cached.$gwx67_83=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'tags']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx67_83);return __WXML_GLOBAL__.ops_cached.$gwx67_83
}
function gz$gwx67_84(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_84)return __WXML_GLOBAL__.ops_cached.$gwx67_84
__WXML_GLOBAL__.ops_cached.$gwx67_84=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCustomerReviews']])
Z([3,'m-goods-review'])
Z([3,'js-nav-review'])
Z([[7],[3,'alias']])
Z([3,'_tic'])
Z([[6],[[7],[3,'review']],[3,'count']])
Z([[7],[3,'kdtId']])
Z([[7],[3,'listParams']])
Z([[7],[3,'rate']])
Z([[2,'>'],[[6],[[6],[[7],[3,'review']],[3,'reviews']],[3,'length']],[1,0]])
Z(z[3])
Z(z[4])
Z([[7],[3,'goodsId']])
Z(z[6])
Z([[6],[[7],[3,'review']],[3,'reviews']])
Z(z[7])
Z([[6],[[7],[3,'shopConfig']],[3,'evaluationMemberLabel']])
Z([[6],[[7],[3,'review']],[3,'tags']])
Z([[7],[3,'themeTag']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_84);return __WXML_GLOBAL__.ops_cached.$gwx67_84
}
function gz$gwx67_85(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_85)return __WXML_GLOBAL__.ops_cached.$gwx67_85
__WXML_GLOBAL__.ops_cached.$gwx67_85=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_85);return __WXML_GLOBAL__.ops_cached.$gwx67_85
}
function gz$gwx67_86(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_86)return __WXML_GLOBAL__.ops_cached.$gwx67_86
__WXML_GLOBAL__.ops_cached.$gwx67_86=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'_p'])
Z([3,'preview'])
Z([[8],'tap',[[9],[[8],'en',[1,'closePop']],[[8],'et',[1,'stop']]]])
Z([a,[3,'margin-top:'],[[2,'+'],[[7],[3,'statusBarHeight']],[1,'px']]])
Z([3,'preview-content'])
Z([[7],[3,'isLoaded']])
Z([[2,'!'],[[7],[3,'isLoaded']]])
})(__WXML_GLOBAL__.ops_cached.$gwx67_86);return __WXML_GLOBAL__.ops_cached.$gwx67_86
}
function gz$gwx67_87(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_87)return __WXML_GLOBAL__.ops_cached.$gwx67_87
__WXML_GLOBAL__.ops_cached.$gwx67_87=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'type']],[1,'copy']])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-5']],[[2,'==='],[[7],[3,'rmId']],[1,'b28-6']]])
Z([[7],[3,'authTypeList']])
Z(z[0])
Z([3,'_p'])
Z([[8],'next',[[8],'en',[1,'onItemClick']]])
Z([[7],[3,'kdtId']])
Z([1,false])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
Z([3,'separate'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_87);return __WXML_GLOBAL__.ops_cached.$gwx67_87
}
function gz$gwx67_88(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_88)return __WXML_GLOBAL__.ops_cached.$gwx67_88
__WXML_GLOBAL__.ops_cached.$gwx67_88=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z(z[1])
Z([3,'取消'])
Z([3,'sp'])
Z([[9],[[8],'close',[[8],'en',[1,'onClose']]],[[8],'cancel',[[8],'en',[1,'onClose']]]])
Z([1,true])
Z([[7],[3,'show']])
Z([[7],[3,'showComp']])
Z([a,[[2,'?:'],[1,true],[1,'sp-header'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'headerOpts']],[3,'alignLeft']]]],[1,'align-left'],[1,'']]])
Z([[6],[[7],[3,'headerOpts']],[3,'iconProps']])
Z(z[0])
Z([[6],[[6],[[7],[3,'headerOpts']],[3,'iconProps']],[3,'color']])
Z([3,'header-icon'])
Z([[6],[[6],[[7],[3,'headerOpts']],[3,'iconProps']],[3,'name']])
Z([[6],[[6],[[7],[3,'headerOpts']],[3,'iconProps']],[3,'size']])
Z([[6],[[7],[3,'headerOpts']],[3,'preText']])
Z([[6],[[7],[3,'headerOpts']],[3,'subText']])
Z(z[0])
Z([[2,'==='],[[6],[[7],[3,'headerOpts']],[3,'hasLogin']],[1,false]])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-5']],[[2,'==='],[[7],[3,'rmId']],[1,'b28-6']]])
Z([[4],[[5],[1,'mobile']]])
Z(z[0])
Z(z[1])
Z([3,'header-link'])
Z([[8],'next',[[8],'en',[1,'toLink']]])
Z([[7],[3,'kdtId']])
Z([3,'@passport-tee/user-authorize~DDdJBmWG'])
Z(z[0])
Z([3,'#979797'])
Z([3,'header-link__arrow'])
Z([3,'arrow'])
Z([3,'12px'])
Z([[2,'&&'],[[6],[[7],[3,'headerOpts']],[3,'hasLogin']],[[6],[[7],[3,'headerOpts']],[3,'linkText']]])
Z(z[1])
Z(z[24])
Z([[8],'tap',[[8],'en',[1,'toLink']]])
Z(z[0])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z([3,'item'])
Z([[7],[3,'topActions']])
Z([3,'name'])
Z(z[20])
Z(z[0])
Z(z[1])
Z([[8],'itemClick',[[8],'en',[1,'onItemClick']]])
Z([[7],[3,'item']])
Z([[7],[3,'rmId']])
Z([[6],[[7],[3,'bottomActions']],[3,'length']])
Z(z[42])
Z([[7],[3,'bottomActions']])
Z(z[44])
Z(z[20])
Z(z[0])
Z(z[1])
Z(z[48])
Z(z[49])
Z(z[50])
})(__WXML_GLOBAL__.ops_cached.$gwx67_88);return __WXML_GLOBAL__.ops_cached.$gwx67_88
}
function gz$gwx67_89(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_89)return __WXML_GLOBAL__.ops_cached.$gwx67_89
__WXML_GLOBAL__.ops_cached.$gwx67_89=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-block'])
Z([[2,'||'],[[2,'==='],[[7],[3,'rmId']],[1,'b7-5']],[[2,'==='],[[7],[3,'rmId']],[1,'b28-6']]])
Z([3,'_tic'])
Z([3,'_p'])
Z(z[3])
Z([[9],[[8],'shareItemClick',[[8],'en',[1,'onItemClick']]],[[8],'close',[[8],'en',[1,'onClose']]]])
Z([[7],[3,'kdtId']])
Z([[7],[3,'popOpts']])
Z([[7],[3,'platform']])
Z([[7],[3,'rmId']])
Z([[7],[3,'sharePopup']])
Z([[7],[3,'alias']])
Z(z[2])
Z(z[3])
Z([[8],'close',[[8],'en',[1,'onClosePoster']]])
Z([[7],[3,'isShareStyle']])
Z(z[6])
Z([[7],[3,'needAddVideoIcon']])
Z([[7],[3,'offlineId']])
Z([[7],[3,'rootKdtId']])
Z([[7],[3,'shareQuery']])
Z([[7],[3,'showPoster']])
Z(z[2])
Z(z[3])
Z([[8],'close',[[8],'en',[1,'onCloseGuide']]])
Z([[7],[3,'showGuide']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_89);return __WXML_GLOBAL__.ops_cached.$gwx67_89
}
function gz$gwx67_90(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_90)return __WXML_GLOBAL__.ops_cached.$gwx67_90
__WXML_GLOBAL__.ops_cached.$gwx67_90=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_p'])
Z([3,'benefit-c'])
Z([[8],'tap',[[8],'en',[1,'togglePop']]])
Z([3,'_tic'])
Z(z[0])
Z([3,'benefit-c__popup'])
Z([[8],'close',[[8],'en',[1,'togglePop']]])
Z([1,true])
Z([3,'bottom'])
Z(z[7])
Z(z[7])
Z([[7],[3,'showPop']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_90);return __WXML_GLOBAL__.ops_cached.$gwx67_90
}
function gz$gwx67_91(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_91)return __WXML_GLOBAL__.ops_cached.$gwx67_91
__WXML_GLOBAL__.ops_cached.$gwx67_91=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shopAddress']])
Z([3,'_tic'])
Z([3,'multi-store-address-icon'])
Z([3,'#999'])
Z([3,'location-o'])
Z([3,'13px'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_91);return __WXML_GLOBAL__.ops_cached.$gwx67_91
}
function gz$gwx67_92(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_92)return __WXML_GLOBAL__.ops_cached.$gwx67_92
__WXML_GLOBAL__.ops_cached.$gwx67_92=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'osp'])
Z([[8],'close',[[8],'en',[1,'handleCloseModal']]])
Z([3,'bottom'])
Z([[7],[3,'show']])
Z(z[5])
Z(z[0])
Z([[7],[3,'multistore']])
Z([[7],[3,'shopConfig']])
Z([[7],[3,'shopInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_92);return __WXML_GLOBAL__.ops_cached.$gwx67_92
}
function gz$gwx67_93(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_93)return __WXML_GLOBAL__.ops_cached.$gwx67_93
__WXML_GLOBAL__.ops_cached.$gwx67_93=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showIm']])
Z([3,'_p'])
Z([3,'operate-button operate-button-im'])
Z([[8],'tap',[[8],'en',[1,'clickContact']]])
Z([3,'im'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_93);return __WXML_GLOBAL__.ops_cached.$gwx67_93
}
function gz$gwx67_94(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_94)return __WXML_GLOBAL__.ops_cached.$gwx67_94
__WXML_GLOBAL__.ops_cached.$gwx67_94=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'shopInfo']],[3,'logo']])
Z([3,'sbi'])
Z([[7],[3,'customStyle']])
Z([3,'shop-info'])
Z([3,'right'])
Z([3,'shop-tags'])
Z([3,'bottom'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_94);return __WXML_GLOBAL__.ops_cached.$gwx67_94
}
function gz$gwx67_95(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_95)return __WXML_GLOBAL__.ops_cached.$gwx67_95
__WXML_GLOBAL__.ops_cached.$gwx67_95=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'hideBlock']]])
Z([3,'shop-block'])
Z([[7],[3,'themeVars']])
Z([3,'_tic'])
Z([[7],[3,'publicBenefitStyle']])
Z([[7],[3,'multistore']])
Z([[7],[3,'shopConfig']])
Z([[7],[3,'shopInfo']])
Z([[7],[3,'showOldShopBadge']])
Z([[7],[3,'theme']])
Z(z[2])
Z([[7],[3,'showPublicBenefit']])
Z([3,'right'])
Z(z[11])
Z([[6],[[7],[3,'staticConfig']],[3,'benefitDesc']])
Z(z[3])
Z(z[3])
Z([3,'_p'])
Z([[8],'followShop',[[8],'en',[1,'followShop']]])
Z(z[11])
Z([[6],[[7],[3,'shopInfo']],[3,'kdtId']])
Z(z[5])
Z([[7],[3,'shopMpInfo']])
Z([[6],[[7],[3,'imConfig']],[3,'showIm']])
Z([[2,'?:'],[[7],[3,'showPublicBenefit']],[1,'bottom'],[1,'right']])
Z([[7],[3,'spm']])
Z([[7],[3,'existsTags']])
Z([3,'shop-tags'])
Z([[2,'==='],[[7],[3,'rmId']],[1,'b7-7']])
Z(z[3])
Z(z[20])
Z([[7],[3,'rmId']])
Z([[7],[3,'showShopBrandTag']])
Z([[7],[3,'showShopOfficialTag']])
Z(z[17])
Z([[8],'tap',[[8],'en',[1,'toggleOldShop']]])
Z([3,'tags'])
Z(z[8])
Z(z[3])
Z(z[17])
Z([[8],'close',[[8],'en',[1,'toggleOldShop']]])
Z(z[5])
Z([[6],[[7],[3,'staticConfig']],[3,'oldShopDesc']])
Z(z[6])
Z(z[7])
Z([[7],[3,'showOldShopPop']])
Z(z[3])
Z(z[20])
Z(z[5])
Z([[7],[3,'physicalStores']])
Z([[7],[3,'retail']])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx67_95);return __WXML_GLOBAL__.ops_cached.$gwx67_95
}
function gz$gwx67_96(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_96)return __WXML_GLOBAL__.ops_cached.$gwx67_96
__WXML_GLOBAL__.ops_cached.$gwx67_96=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'st'])
Z([[7],[3,'showShopBrandTag']])
Z([[7],[3,'showShopOfficialTag']])
Z([3,'tags'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_96);return __WXML_GLOBAL__.ops_cached.$gwx67_96
}
function gz$gwx67_97(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_97)return __WXML_GLOBAL__.ops_cached.$gwx67_97
__WXML_GLOBAL__.ops_cached.$gwx67_97=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_97);return __WXML_GLOBAL__.ops_cached.$gwx67_97
}
function gz$gwx67_98(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_98)return __WXML_GLOBAL__.ops_cached.$gwx67_98
__WXML_GLOBAL__.ops_cached.$gwx67_98=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'trade-records-list'])
Z([3,'list'])
Z([[8],'load',[[8],'en',[1,'getList']]])
Z([[7],[3,'error']])
Z([3,'请求失败，点击重新加载'])
Z([[7],[3,'finished']])
Z([1,false])
Z([[7],[3,'loading']])
Z([1,88])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'list']])
Z(z[11])
Z([[6],[[7],[3,'item']],[3,'avatar']])
Z(z[0])
Z([[6],[[7],[3,'item']],[3,'buyerName']])
Z([1,true])
Z([[6],[[7],[3,'item']],[3,'num']])
Z([[6],[[7],[3,'item']],[3,'payTime']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_98);return __WXML_GLOBAL__.ops_cached.$gwx67_98
}
function gz$gwx67_99(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_99)return __WXML_GLOBAL__.ops_cached.$gwx67_99
__WXML_GLOBAL__.ops_cached.$gwx67_99=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[1,'trade-records-item'],[3,' '],[[2,'?:'],[[7],[3,'hairline']],[1,'trade-records-item--line'],[1,'']]])
Z([3,'_tic'])
Z([[7],[3,'showSwipe']])
Z([[7],[3,'showBuyBtn']])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx67_99);return __WXML_GLOBAL__.ops_cached.$gwx67_99
}
function gz$gwx67_100(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_100)return __WXML_GLOBAL__.ops_cached.$gwx67_100
__WXML_GLOBAL__.ops_cached.$gwx67_100=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([3,'_p'])
Z([3,'trade-records-pop'])
Z([1,true])
Z(z[2])
Z([3,'height: 80%;border-radius: var(--theme-radius-dialog, 16px) var(--theme-radius-dialog, 16px) 0 0;'])
Z([[8],'close',[[8],'en',[1,'onClose']]])
Z([3,'bottom'])
Z(z[3])
Z(z[3])
Z([[7],[3,'show']])
Z(z[10])
Z([3,'records-pop-content'])
Z(z[0])
Z([3,'records-pop-header'])
Z(z[0])
Z([[6],[[7],[3,'goodsBaseInfo']],[3,'id']])
Z([[6],[[7],[3,'shopBaseInfo']],[3,'rootKdtId']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_100);return __WXML_GLOBAL__.ops_cached.$gwx67_100
}
function gz$gwx67_101(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_101)return __WXML_GLOBAL__.ops_cached.$gwx67_101
__WXML_GLOBAL__.ops_cached.$gwx67_101=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showBlock']])
Z([3,'trade-records-block'])
Z([[7],[3,'themeVars']])
Z([3,'_p'])
Z([3,'block-header'])
Z([[8],'tap',[[8],'en',[1,'togglePop']]])
Z([3,'_tic'])
Z([3,'block-header-more__icon'])
Z([3,'arrow'])
Z([3,'14px'])
Z([[2,'>'],[[6],[[7],[3,'tradeRecords']],[3,'length']],[1,0]])
Z([3,'block-body'])
Z([[7],[3,'isShowSwipe']])
Z([[2,'>'],[1,3500],[1,0]])
Z(z[6])
Z(z[3])
Z([3,'true'])
Z([3,'trade-records-swipe'])
Z([3,'0'])
Z([[8],'change',[[8],'en',[1,'onChange']]])
Z([3,'1'])
Z([3,'500'])
Z([3,'#000000'])
Z([3,'rgba(0, 0, 0, .3)'])
Z([1,false])
Z([1,3500])
Z([1,true])
Z([3,'groupIndex'])
Z([3,'tradeRecordsSwipeItem'])
Z([[7],[3,'swipeList']])
Z(z[27])
Z(z[6])
Z([3,'itemIndex'])
Z([3,'record'])
Z([[7],[3,'tradeRecordsSwipeItem']])
Z(z[32])
Z([[6],[[7],[3,'record']],[3,'avatar']])
Z(z[6])
Z(z[3])
Z([[7],[3,'buyBtnText']])
Z([[6],[[7],[3,'record']],[3,'buyerName']])
Z([[8],'touchMainBtn',[[8],'en',[1,'clickButton']]])
Z([[6],[[7],[3,'record']],[3,'num']])
Z([[6],[[7],[3,'record']],[3,'payTime']])
Z([[4],[[5],[[5],[[2,'+'],[[7],[3,'groupIndex']],[1,1]]],[[2,'+'],[[7],[3,'itemIndex']],[1,1]]]])
Z([[7],[3,'showBuyBtn']])
Z([[7],[3,'showSwipe']])
Z(z[6])
Z([3,'index'])
Z(z[33])
Z([[7],[3,'tradeRecords']])
Z(z[48])
Z(z[36])
Z(z[6])
Z(z[40])
Z([[7],[3,'index']])
Z(z[42])
Z(z[43])
Z(z[46])
Z(z[6])
Z(z[3])
Z([[8],'close',[[8],'en',[1,'togglePop']]])
Z([[7],[3,'goodsBaseInfo']])
Z([[7],[3,'shopBaseInfo']])
Z([[7],[3,'showPop']])
})(__WXML_GLOBAL__.ops_cached.$gwx67_101);return __WXML_GLOBAL__.ops_cached.$gwx67_101
}
__WXML_GLOBAL__.ops_set.$gwx67=z;
__WXML_GLOBAL__.ops_init.$gwx67=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml','./packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.wxml','./packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.wxml','./packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.wxml','./packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.wxml','./packages/goods-core/@y/gc/components/base-info-block/points-price/index.wxml','./packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.wxml','./packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.wxml','./packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.wxml','./packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.wxml','./packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.wxml','./packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.wxml','./packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.wxml','./packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.wxml','./packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.wxml','./packages/goods-core/@y/gc/components/common-popup/index.wxml','./packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml','./packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.wxml','./packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.wxml','./packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.wxml','./packages/goods-core/@y/gc/components/danmaku/index.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.wxml','./packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.wxml','./packages/goods-core/@y/gc/components/goods-detail/faq/index.wxml','./packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.wxml','./packages/goods-core/@y/gc/components/goods-detail/price-intro/index.wxml','./packages/goods-core/@y/gc/components/group-block/date-item/index.wxml','./packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.wxml','./packages/goods-core/@y/gc/components/group-block/service-category-block/index.wxml','./packages/goods-core/@y/gc/components/image-block/screen-full/index.wxml','./packages/goods-core/@y/gc/components/image-block/video-controls/index.wxml','./packages/goods-core/@y/gc/components/image-block/video-toggle/index.wxml','./packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.wxml','./packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.wxml','./packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml','./packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.wxml','./packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.wxml','./packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.wxml','./packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.wxml','./packages/goods-core/@y/gc/components/sku/Container.wxml','./packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.wxml','./packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml','./packages/goods-core/@y/gc/components/sku/components/SkuAction.wxml','./packages/goods-core/@y/gc/components/sku/components/SkuBirthday.wxml','./packages/goods-core/@y/gc/components/sku/components/SkuImage.wxml','./packages/goods-core/@y/gc/components/sku/components/SkuMessage.wxml','./packages/goods-core/@y/gc/components/sku/components/SkuPrice.wxml','./packages/goods-core/@y/gc/components/sku/components/SkuRow.wxml','./packages/goods-core/@y/gc/components/sku/components/SkuRowItem.wxml','./packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.wxml','./packages/goods-core/@y/gc/components/sku/components/SkuStepper.wxml','./packages/goods-core/@y/gc/components/sku/components/SkuStock.wxml','./packages/goods-core/@y/gc/components/sku/components/SkuTag.wxml','./packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.wxml','./packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.wxml','./packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.wxml','./packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.wxml','./packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.wxml','./packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.wxml','./packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.wxml','./packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml','./packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml','./packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml','./packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.wxml','./packages/goods-core/index.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.wxml','./packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'a',['bind:_init',1,'class',1,'color',2,'percentage',3,'showPivot',4,'strokeWidth',5,'trackColor',6],[],e,s,gg)
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx67_2()
var fE=_v()
_(r,fE)
if(_oz(z,0,e,s,gg)){fE.wxVkey=1
var cF=_mz(z,'b',['authTypeList',1,'bind:_init',1,'bind:next',2,'customStyle',3,'data-t',4,'kdtId',5,'type',6],[],e,s,gg)
var hG=_mz(z,'a',['actionText',8,'benefitData',1,'bind:_init',2,'bind:become',3,'data-t',4,'iconText',5,'identityText',6],[],e,s,gg)
_(cF,hG)
_(fE,cF)
}
fE.wxXCkey=1
fE.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx67_3()
var cI=_n('view')
_rz(z,cI,'style',0,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,1,e,s,gg)){oJ.wxVkey=1
var lK=_mz(z,'view',['bind:tap',2,'class',1,'data-t',2],[],e,s,gg)
var aL=_mz(z,'a',['bind:_init',5,'name',1,'size',2],[],e,s,gg)
_(lK,aL)
_(oJ,lK)
}
else{oJ.wxVkey=2
}
oJ.wxXCkey=1
oJ.wxXCkey=3
_(r,cI)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx67_4()
var eN=_v()
_(r,eN)
if(_oz(z,0,e,s,gg)){eN.wxVkey=1
var bO=_n('view')
_rz(z,bO,'class',1,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',2,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,3,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,4,e,s,gg)){oR.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
_(bO,oP)
var fS=_mz(z,'a',['bind:_init',5,'bind:next',1,'class',2,'customStyle',3,'data-t',4,'kdtId',5,'scene',6,'type',7],[],e,s,gg)
_(bO,fS)
_(eN,bO)
}
eN.wxXCkey=1
eN.wxXCkey=3
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx67_5()
var hU=_v()
_(r,hU)
if(_oz(z,0,e,s,gg)){hU.wxVkey=1
}
hU.wxXCkey=1
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx67_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx67_7()
var oX=_v()
_(r,oX)
if(_oz(z,0,e,s,gg)){oX.wxVkey=1
var lY=_mz(z,'a',['bind:_init',1,'customClass',1],[],e,s,gg)
var aZ=_mz(z,'view',['class',3,'slot',1],[],e,s,gg)
var t1=_mz(z,'b',['bind:_init',5,'customClass',1,'hairline',2,'plain',3],[],e,s,gg)
_(aZ,t1)
_(lY,aZ)
_(oX,lY)
}
oX.wxXCkey=1
oX.wxXCkey=3
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx67_8()
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx67_9()
var o4=_v()
_(r,o4)
if(_oz(z,0,e,s,gg)){o4.wxVkey=1
var x5=_n('view')
_rz(z,x5,'class',1,e,s,gg)
var o6=_mz(z,'a',['bind:_init',2,'bind:tap',1,'data-t',2,'isActive',3,'url',4],[],e,s,gg)
_(x5,o6)
var f7=_v()
_(x5,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_mz(z,'a',['bind:_init',11,'bind:tap',1,'data-t',2,'isActive',3,'url',4],[],o0,h9,gg)
_(cAB,lCB)
return cAB
}
f7.wxXCkey=4
_2z(z,9,c8,e,s,gg,f7,'sku','key','key')
_(o4,x5)
}
o4.wxXCkey=1
o4.wxXCkey=3
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx67_10()
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx67_11()
var eFB=_mz(z,'a',['bind:_init',0,'customClass',1,'hairline',1,'plain',2],[],e,s,gg)
_(r,eFB)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx67_12()
var oHB=_v()
_(r,oHB)
if(_oz(z,0,e,s,gg)){oHB.wxVkey=1
}
oHB.wxXCkey=1
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx67_13()
var oJB=_v()
_(r,oJB)
if(_oz(z,0,e,s,gg)){oJB.wxVkey=1
var fKB=_n('view')
_rz(z,fKB,'class',1,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,2,e,s,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,3,e,s,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(fKB,oNB)
if(_oz(z,4,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(fKB,cOB)
if(_oz(z,5,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(fKB,oPB)
if(_oz(z,6,e,s,gg)){oPB.wxVkey=1
}
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
cOB.wxXCkey=1
oPB.wxXCkey=1
_(oJB,fKB)
}
oJB.wxXCkey=1
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx67_14()
var aRB=_mz(z,'a',['bind:_init',0,'class',1,'color',1,'percentage',2,'showPivot',3,'trackColor',4],[],e,s,gg)
_(r,aRB)
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx67_15()
var eTB=_n('view')
_rz(z,eTB,'class',0,e,s,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,1,e,s,gg)){bUB.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){bUB.wxVkey=2
var oVB=_n('view')
var xWB=_v()
_(oVB,xWB)
if(_oz(z,3,e,s,gg)){xWB.wxVkey=1
var oXB=_mz(z,'b',['activity',4,'bind:_init',1,'remainObj',2],[],e,s,gg)
_(xWB,oXB)
}
else{xWB.wxVkey=2
var fYB=_mz(z,'a',['bind:_init',7,'countDownForced',1,'remainObj',2,'showCountDownTime',3,'showMilliseconds',4],[],e,s,gg)
_(xWB,fYB)
}
xWB.wxXCkey=1
xWB.wxXCkey=3
xWB.wxXCkey=3
_(bUB,oVB)
}
bUB.wxXCkey=1
bUB.wxXCkey=3
_(r,eTB)
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx67_16()
var h1B=_mz(z,'a',['bind:_init',0,'bind:input',1,'class',1,'closeIcon',2,'closeIconPosition',3,'closeable',4,'data-model-id',5,'data-ref',6,'lockScroll',7,'position',8,'round',9,'safeAreaInsetBottom',10,'value',11],[],e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,13,e,s,gg)){o2B.wxVkey=1
}
var o4B=_n('slot')
_(h1B,o4B)
var c3B=_v()
_(h1B,c3B)
if(_oz(z,14,e,s,gg)){c3B.wxVkey=1
var l5B=_mz(z,'b',['bind:_init',15,'bind:tap',1,'block',2,'customClass',3,'customStyle',4,'data-t',5,'round',6],[],e,s,gg)
_(c3B,l5B)
}
o2B.wxXCkey=1
c3B.wxXCkey=1
c3B.wxXCkey=3
_(r,h1B)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx67_17()
var t7B=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var b9B=_n('slot')
_rz(z,b9B,'name',3,e,s,gg)
_(t7B,b9B)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,4,e,s,gg)){e8B.wxVkey=1
var o0B=_n('slot')
_rz(z,o0B,'name',5,e,s,gg)
_(e8B,o0B)
}
else{e8B.wxVkey=2
}
e8B.wxXCkey=1
_(r,t7B)
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx67_18()
var oBC=_mz(z,'a',['bind:_init',0,'bind:update',1,'bulletKey',1,'customClass',2,'data-t',3,'isPlaying',4,'left',5,'maxTextLength',6,'offsetWidth',7,'sourceData',8,'top',9],[],e,s,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,11,e,s,gg)){fCC.wxVkey=1
}
fCC.wxXCkey=1
_(r,oBC)
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx67_19()
var hEC=_mz(z,'a',['bind:_init',0,'bind:update',1,'bulletKey',1,'customClass',2,'data-t',3,'isPlaying',4,'left',5,'maxTextLength',6,'sourceData',7,'top',8],[],e,s,gg)
var oFC=_mz(z,'view',['class',10,'slot',1],[],e,s,gg)
var cGC=_v()
_(oFC,cGC)
if(_oz(z,12,e,s,gg)){cGC.wxVkey=1
}
cGC.wxXCkey=1
_(hEC,oFC)
_(r,hEC)
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx67_20()
var lIC=_n('view')
var aJC=_v()
_(lIC,aJC)
if(_oz(z,0,e,s,gg)){aJC.wxVkey=1
var tKC=_mz(z,'b',['bind:_init',1,'bind:update',1,'bulletKey',2,'customClass',3,'data-t',4,'isPlaying',5,'left',6,'maxTextLength',7,'sourceData',8,'top',9],[],e,s,gg)
_(aJC,tKC)
}
else{aJC.wxVkey=2
var eLC=_mz(z,'a',['bind:_init',11,'bind:update',1,'bulletKey',2,'customClass',3,'data-t',4,'isPlaying',5,'left',6,'maxTextLength',7,'sourceData',8,'top',9],[],e,s,gg)
_(aJC,eLC)
}
aJC.wxXCkey=1
aJC.wxXCkey=3
aJC.wxXCkey=3
_(r,lIC)
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx67_21()
var oNC=_v()
_(r,oNC)
var xOC=function(fQC,oPC,cRC,gg){
var oTC=_mz(z,'a',['bind:_init',3,'bind:update',1,'bulletKey',2,'data-t',3,'isPlaying',4,'left',5,'maxTextLength',6,'sourceData',7,'top',8],[],fQC,oPC,gg)
_(cRC,oTC)
return cRC
}
oNC.wxXCkey=4
_2z(z,1,xOC,e,s,gg,oNC,'bullet','index','key')
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx67_22()
var oVC=_n('view')
_rz(z,oVC,'class',0,e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,1,e,s,gg)){lWC.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){lWC.wxVkey=2
var aXC=_n('view')
_rz(z,aXC,'class',3,e,s,gg)
var tYC=_v()
_(aXC,tYC)
if(_oz(z,4,e,s,gg)){tYC.wxVkey=1
}
else{tYC.wxVkey=2
var eZC=_v()
_(tYC,eZC)
if(_oz(z,6,e,s,gg)){eZC.wxVkey=1
}
eZC.wxXCkey=1
}
tYC.wxXCkey=1
_(lWC,aXC)
}
lWC.wxXCkey=1
_(r,oVC)
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx67_23()
var o2C=_v()
_(r,o2C)
if(_oz(z,0,e,s,gg)){o2C.wxVkey=1
var x3C=_mz(z,'a',['background',1,'bind:_init',1,'color',2,'mode',3,'text',4],[],e,s,gg)
_(o2C,x3C)
}
o2C.wxXCkey=1
o2C.wxXCkey=3
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx67_24()
var f5C=_v()
_(r,f5C)
if(_oz(z,0,e,s,gg)){f5C.wxVkey=1
var c6C=_n('view')
_rz(z,c6C,'class',1,e,s,gg)
var h7C=_mz(z,'view',['bind:tap',2,'class',1,'data-t',2],[],e,s,gg)
var o8C=_mz(z,'b',['bind:_init',5,'name',1],[],e,s,gg)
_(h7C,o8C)
_(c6C,h7C)
var c9C=_mz(z,'a',['bind:_init',7,'bind:close',1,'customClass',2,'data-t',3,'position',4,'round',5,'show',6,'showButton',7],[],e,s,gg)
var o0C=_mz(z,'b',['bind:_init',15,'bind:tap',1,'class',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(c9C,o0C)
var lAD=_v()
_(c9C,lAD)
var aBD=function(eDD,tCD,bED,gg){
var xGD=_mz(z,'view',['bind:tap',24,'class',1,'data-t',2],[],eDD,tCD,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,27,eDD,tCD,gg)){oHD.wxVkey=1
var fID=_mz(z,'b',['bind:_init',28,'class',1,'name',2],[],eDD,tCD,gg)
_(oHD,fID)
}
oHD.wxXCkey=1
oHD.wxXCkey=3
_(bED,xGD)
return bED
}
lAD.wxXCkey=4
_2z(z,22,aBD,e,s,gg,lAD,'item','index','id')
_(c6C,c9C)
_(f5C,c6C)
}
f5C.wxXCkey=1
f5C.wxXCkey=3
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx67_25()
var hKD=_mz(z,'b',['_opt',0,'bind:_init',1],[],e,s,gg)
var oLD=_v()
_(hKD,oLD)
var cMD=function(lOD,oND,aPD,gg){
var eRD=_mz(z,'c',['_opt',5,'bind:_init',1],[],lOD,oND,gg)
var bSD=_mz(z,'a',['_opt',7,'bind:_init',1,'bind:item-click',2,'data-t',3,'textClass',4],[],lOD,oND,gg)
_(eRD,bSD)
_(aPD,eRD)
return aPD
}
oLD.wxXCkey=4
_2z(z,3,cMD,e,s,gg,oLD,'item','index','alias')
_(r,hKD)
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx67_26()
var xUD=_v()
_(r,xUD)
if(_oz(z,0,e,s,gg)){xUD.wxVkey=1
var oVD=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,3,e,s,gg)){fWD.wxVkey=1
}
var cXD=_v()
_(oVD,cXD)
if(_oz(z,4,e,s,gg)){cXD.wxVkey=1
var hYD=_mz(z,'view',['bind:tap',5,'class',1,'data-t',2],[],e,s,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,8,e,s,gg)){oZD.wxVkey=1
var c1D=_mz(z,'a',['bind:_init',9,'class',1,'name',2],[],e,s,gg)
_(oZD,c1D)
}
oZD.wxXCkey=1
oZD.wxXCkey=3
_(cXD,hYD)
}
var o2D=_mz(z,'b',['bind:_init',12,'recommendGoods',1,'showContent',2],[],e,s,gg)
_(oVD,o2D)
fWD.wxXCkey=1
cXD.wxXCkey=1
cXD.wxXCkey=3
_(xUD,oVD)
}
xUD.wxXCkey=1
xUD.wxXCkey=3
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx67_27()
var a4D=_v()
_(r,a4D)
if(_oz(z,0,e,s,gg)){a4D.wxVkey=1
var t5D=_mz(z,'view',['bind:tap',1,'class',1,'data-t',2],[],e,s,gg)
var e6D=_mz(z,'view',['catch:tap',4,'class',1,'data-t',2],[],e,s,gg)
var b7D=_mz(z,'a',['bind:_init',7,'color',1,'customStyle',2,'name',3],[],e,s,gg)
_(e6D,b7D)
_(t5D,e6D)
_(a4D,t5D)
}
a4D.wxXCkey=1
a4D.wxXCkey=3
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx67_28()
var x9D=_n('view')
var o0D=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var fAE=_v()
_(o0D,fAE)
if(_oz(z,3,e,s,gg)){fAE.wxVkey=1
var hCE=_mz(z,'a',['bind:_init',4,'center',1,'customClass',2,'isLink',3,'rightIconClass',4,'value',5,'valueClass',6],[],e,s,gg)
_(fAE,hCE)
}
var cBE=_v()
_(o0D,cBE)
if(_oz(z,11,e,s,gg)){cBE.wxVkey=1
var oDE=_mz(z,'a',['bind:_init',12,'center',1,'customClass',2,'rightIcon',3,'rightIconClass',4,'valueClass',5],[],e,s,gg)
var cEE=_mz(z,'b',['bind:_init',18,'bind:tap',1,'class',2,'data-t',3,'name',4,'size',5,'slot',6],[],e,s,gg)
_(oDE,cEE)
_(cBE,oDE)
}
fAE.wxXCkey=1
fAE.wxXCkey=3
cBE.wxXCkey=1
cBE.wxXCkey=3
_(x9D,o0D)
var oFE=_mz(z,'c',['bind:_init',25,'duration',1,'position',2,'round',3,'show',4],[],e,s,gg)
var lGE=_v()
_(oFE,lGE)
if(_oz(z,30,e,s,gg)){lGE.wxVkey=1
var aHE=_mz(z,'b',['bind:_init',31,'bind:tap',1,'class',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(lGE,aHE)
}
lGE.wxXCkey=1
lGE.wxXCkey=3
_(x9D,oFE)
_(r,x9D)
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx67_29()
var eJE=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var bKE=_v()
_(eJE,bKE)
if(_oz(z,3,e,s,gg)){bKE.wxVkey=1
var oLE=_mz(z,'a',['bind:_init',4,'center',1,'customClass',2,'isLink',3,'value',4,'valueClass',5],[],e,s,gg)
_(bKE,oLE)
}
bKE.wxXCkey=1
bKE.wxXCkey=3
_(r,eJE)
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
d_[x[29]]={}
var m29=function(e,s,r,gg){
var z=gz$gwx67_30()
var oNE=_v()
_(r,oNE)
if(_oz(z,0,e,s,gg)){oNE.wxVkey=1
var fOE=_n('view')
_rz(z,fOE,'class',1,e,s,gg)
var cPE=_v()
_(fOE,cPE)
if(_oz(z,2,e,s,gg)){cPE.wxVkey=1
var oRE=_mz(z,'view',['bind:tap',3,'class',1,'data-t',2],[],e,s,gg)
var cSE=_mz(z,'a',['bind:_init',6,'class',1,'name',2],[],e,s,gg)
_(oRE,cSE)
_(cPE,oRE)
}
var hQE=_v()
_(fOE,hQE)
if(_oz(z,9,e,s,gg)){hQE.wxVkey=1
var oTE=_mz(z,'b',['bind:_init',10,'bind:close',1,'class',2,'closeable',3,'customStyle',4,'data-t',5,'position',6],[],e,s,gg)
_(hQE,oTE)
}
cPE.wxXCkey=1
cPE.wxXCkey=3
hQE.wxXCkey=1
hQE.wxXCkey=3
_(oNE,fOE)
}
oNE.wxXCkey=1
oNE.wxXCkey=3
return r
}
e_[x[29]]={f:m29,j:[],i:[],ti:[],ic:[]}
d_[x[30]]={}
var m30=function(e,s,r,gg){
var z=gz$gwx67_31()
var aVE=_v()
_(r,aVE)
if(_oz(z,0,e,s,gg)){aVE.wxVkey=1
}
aVE.wxXCkey=1
return r
}
e_[x[30]]={f:m30,j:[],i:[],ti:[],ic:[]}
d_[x[31]]={}
var m31=function(e,s,r,gg){
var z=gz$gwx67_32()
var eXE=_v()
_(r,eXE)
if(_oz(z,0,e,s,gg)){eXE.wxVkey=1
var bYE=_n('view')
_rz(z,bYE,'class',1,e,s,gg)
var x1E=_mz(z,'b',['bind:_init',2,'class',1,'name',2],[],e,s,gg)
_(bYE,x1E)
var oZE=_v()
_(bYE,oZE)
if(_oz(z,5,e,s,gg)){oZE.wxVkey=1
var o2E=_mz(z,'a',['bind:_init',6,'class',1,'time',2],[],e,s,gg)
_(oZE,o2E)
}
else{oZE.wxVkey=2
}
oZE.wxXCkey=1
oZE.wxXCkey=3
_(eXE,bYE)
}
eXE.wxXCkey=1
eXE.wxXCkey=3
return r
}
e_[x[31]]={f:m31,j:[],i:[],ti:[],ic:[]}
d_[x[32]]={}
var m32=function(e,s,r,gg){
var z=gz$gwx67_33()
return r
}
e_[x[32]]={f:m32,j:[],i:[],ti:[],ic:[]}
d_[x[33]]={}
var m33=function(e,s,r,gg){
var z=gz$gwx67_34()
var h5E=_n('view')
_rz(z,h5E,'class',0,e,s,gg)
var c7E=_mz(z,'d',['bind:_init',1,'kdtId',1,'query',2,'seActivity',3],[],e,s,gg)
_(h5E,c7E)
var o8E=_mz(z,'c',['bind:_init',5,'bind:show-share-pop',1,'currentActivity',2,'data-t',3,'fissionSku',4,'showInSourcingSharePop',5],[],e,s,gg)
_(h5E,o8E)
var o6E=_v()
_(h5E,o6E)
if(_oz(z,11,e,s,gg)){o6E.wxVkey=1
var l9E=_mz(z,'f',['bind:_init',12,'buyButtonPop',1,'newCustomerCouponPopIcon',2],[],e,s,gg)
_(o6E,l9E)
}
else if(_oz(z,15,e,s,gg)){o6E.wxVkey=2
var a0E=_mz(z,'g',['bind:_init',16,'currentActivity',1,'kdtId',2,'picture',3,'price',4],[],e,s,gg)
_(o6E,a0E)
}
else if(_oz(z,21,e,s,gg)){o6E.wxVkey=3
var tAF=_mz(z,'b',['bind:_init',22,'currentActivity',1,'kdtId',2],[],e,s,gg)
_(o6E,tAF)
}
else if(_oz(z,25,e,s,gg)){o6E.wxVkey=4
var eBF=_mz(z,'a',['bind:_init',26,'bind:tap',1,'buttonUmpTimelimitModel',2,'countDownIcon',3,'data-t',4,'isGroupOn',5],[],e,s,gg)
_(o6E,eBF)
}
else{o6E.wxVkey=5
var bCF=_mz(z,'e',['bind:_init',32,'currentActivity',1],[],e,s,gg)
_(o6E,bCF)
}
o6E.wxXCkey=1
o6E.wxXCkey=3
o6E.wxXCkey=3
o6E.wxXCkey=3
o6E.wxXCkey=3
o6E.wxXCkey=3
_(r,h5E)
return r
}
e_[x[33]]={f:m33,j:[],i:[],ti:[],ic:[]}
d_[x[34]]={}
var m34=function(e,s,r,gg){
var z=gz$gwx67_35()
return r
}
e_[x[34]]={f:m34,j:[],i:[],ti:[],ic:[]}
d_[x[35]]={}
var m35=function(e,s,r,gg){
var z=gz$gwx67_36()
return r
}
e_[x[35]]={f:m35,j:[],i:[],ti:[],ic:[]}
d_[x[36]]={}
var m36=function(e,s,r,gg){
var z=gz$gwx67_37()
var fGF=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var cHF=_mz(z,'a',['bind:_init',3,'customClass',1,'name',2],[],e,s,gg)
_(fGF,cHF)
_(r,fGF)
return r
}
e_[x[36]]={f:m36,j:[],i:[],ti:[],ic:[]}
d_[x[37]]={}
var m37=function(e,s,r,gg){
var z=gz$gwx67_38()
return r
}
e_[x[37]]={f:m37,j:[],i:[],ti:[],ic:[]}
d_[x[38]]={}
var m38=function(e,s,r,gg){
var z=gz$gwx67_39()
var cKF=_v()
_(r,cKF)
var oLF=function(aNF,lMF,tOF,gg){
var bQF=_v()
_(tOF,bQF)
if(_oz(z,4,aNF,lMF,gg)){bQF.wxVkey=1
var oRF=_mz(z,'a',['bind:_init',5,'class',1,'item',2],[],aNF,lMF,gg)
_(bQF,oRF)
}
bQF.wxXCkey=1
bQF.wxXCkey=3
return tOF
}
cKF.wxXCkey=4
_2z(z,2,oLF,e,s,gg,cKF,'item','index','')
return r
}
e_[x[38]]={f:m38,j:[],i:[],ti:[],ic:[]}
d_[x[39]]={}
var m39=function(e,s,r,gg){
var z=gz$gwx67_40()
var oTF=_v()
_(r,oTF)
if(_oz(z,0,e,s,gg)){oTF.wxVkey=1
var fUF=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var cVF=_v()
_(fUF,cVF)
if(_oz(z,3,e,s,gg)){cVF.wxVkey=1
var oXF=_mz(z,'a',['bind:_init',4,'bind:tap',1,'border',2,'data-t',3,'isLink',4],[],e,s,gg)
_(cVF,oXF)
}
var hWF=_v()
_(fUF,hWF)
if(_oz(z,9,e,s,gg)){hWF.wxVkey=1
var cYF=_mz(z,'c',['bind:_init',10,'bind:close',1,'class',2,'closeable',3,'customClass',4,'data-t',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
var oZF=_mz(z,'view',['catch:tap',20,'class',1,'data-t',2],[],e,s,gg)
var l1F=_mz(z,'b',['bind:_init',23,'bind:tap',1,'customClass',2,'data-t',3,'round',4,'type',5],[],e,s,gg)
_(oZF,l1F)
_(cYF,oZF)
_(hWF,cYF)
}
cVF.wxXCkey=1
cVF.wxXCkey=3
hWF.wxXCkey=1
hWF.wxXCkey=3
_(oTF,fUF)
}
oTF.wxXCkey=1
oTF.wxXCkey=3
return r
}
e_[x[39]]={f:m39,j:[],i:[],ti:[],ic:[]}
d_[x[40]]={}
var m40=function(e,s,r,gg){
var z=gz$gwx67_41()
var t3F=_n('view')
var e4F=_v()
_(t3F,e4F)
if(_oz(z,0,e,s,gg)){e4F.wxVkey=1
var b5F=_n('view')
var o6F=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var x7F=_v()
_(o6F,x7F)
if(_oz(z,3,e,s,gg)){x7F.wxVkey=1
}
var o8F=_mz(z,'a',['bind:_init',4,'catch:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(o6F,o8F)
x7F.wxXCkey=1
_(b5F,o6F)
var f9F=_n('slot')
_rz(z,f9F,'name',9,e,s,gg)
_(b5F,f9F)
_(e4F,b5F)
}
else{e4F.wxVkey=2
var c0F=_n('view')
var hAG=_v()
_(c0F,hAG)
if(_oz(z,10,e,s,gg)){hAG.wxVkey=1
}
var oBG=_v()
_(c0F,oBG)
if(_oz(z,11,e,s,gg)){oBG.wxVkey=1
}
hAG.wxXCkey=1
oBG.wxXCkey=1
_(e4F,c0F)
}
e4F.wxXCkey=1
e4F.wxXCkey=3
_(r,t3F)
return r
}
e_[x[40]]={f:m40,j:[],i:[],ti:[],ic:[]}
d_[x[41]]={}
var m41=function(e,s,r,gg){
var z=gz$gwx67_42()
var oDG=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1,'style',2],[],e,s,gg)
var lEG=_v()
_(oDG,lEG)
if(_oz(z,4,e,s,gg)){lEG.wxVkey=1
var tGG=_mz(z,'a',['bind:_init',5,'bind:tap',1,'catch:tap',2,'class',3,'data-t',4,'name',5],[],e,s,gg)
_(lEG,tGG)
}
var eHG=_n('view')
_rz(z,eHG,'class',11,e,s,gg)
var bIG=_v()
_(eHG,bIG)
if(_oz(z,12,e,s,gg)){bIG.wxVkey=1
}
var xKG=_mz(z,'b',['activeColor',13,'bind:_init',1,'bind:change',2,'class',3,'customClass',4,'data-t',5,'inactiveColor',6,'max',7,'min',8,'step',9,'useButtonSlot',10,'value',11],[],e,s,gg)
_(eHG,xKG)
var oJG=_v()
_(eHG,oJG)
if(_oz(z,25,e,s,gg)){oJG.wxVkey=1
}
bIG.wxXCkey=1
oJG.wxXCkey=1
_(oDG,eHG)
var aFG=_v()
_(oDG,aFG)
if(_oz(z,26,e,s,gg)){aFG.wxVkey=1
var oLG=_mz(z,'c',['bind:_init',27,'bind:t-fullscreen',1,'bind:t-muted',2,'class',3,'data-t',4,'fullscreen',5,'isShowFullToggle',6,'muted',7],[],e,s,gg)
_(aFG,oLG)
}
lEG.wxXCkey=1
lEG.wxXCkey=3
aFG.wxXCkey=1
aFG.wxXCkey=3
_(r,oDG)
return r
}
e_[x[41]]={f:m41,j:[],i:[],ti:[],ic:[]}
d_[x[42]]={}
var m42=function(e,s,r,gg){
var z=gz$gwx67_43()
var cNG=_n('view')
_rz(z,cNG,'class',0,e,s,gg)
var oPG=_mz(z,'a',['bind:_init',1,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(cNG,oPG)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,6,e,s,gg)){hOG.wxVkey=1
var cQG=_mz(z,'a',['bind:_init',7,'bind:tap',1,'class',2,'data-t',3,'name',4],[],e,s,gg)
_(hOG,cQG)
}
hOG.wxXCkey=1
hOG.wxXCkey=3
_(r,cNG)
return r
}
e_[x[42]]={f:m42,j:[],i:[],ti:[],ic:[]}
d_[x[43]]={}
var m43=function(e,s,r,gg){
var z=gz$gwx67_44()
return r
}
e_[x[43]]={f:m43,j:[],i:[],ti:[],ic:[]}
d_[x[44]]={}
var m44=function(e,s,r,gg){
var z=gz$gwx67_45()
var aTG=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var tUG=_mz(z,'b',['bind:_init',3,'border',1,'class',2],[],e,s,gg)
var eVG=_mz(z,'a',['bind:_init',6,'border',1,'class',2,'isLink',3,'title',4,'titleClass',5],[],e,s,gg)
var bWG=_v()
_(eVG,bWG)
if(_oz(z,12,e,s,gg)){bWG.wxVkey=1
}
bWG.wxXCkey=1
_(tUG,eVG)
var oXG=_mz(z,'a',['bind:_init',13,'border',1,'customClass',2,'valueClass',3],[],e,s,gg)
var xYG=_v()
_(oXG,xYG)
var oZG=function(c2G,f1G,h3G,gg){
var c5G=_v()
_(h3G,c5G)
if(_oz(z,20,c2G,f1G,gg)){c5G.wxVkey=1
}
c5G.wxXCkey=1
return h3G
}
xYG.wxXCkey=2
_2z(z,18,oZG,e,s,gg,xYG,'item','index','id')
_(tUG,oXG)
_(aTG,tUG)
_(r,aTG)
return r
}
e_[x[44]]={f:m44,j:[],i:[],ti:[],ic:[]}
d_[x[45]]={}
var m45=function(e,s,r,gg){
var z=gz$gwx67_46()
var l7G=_n('view')
_rz(z,l7G,'class',0,e,s,gg)
var a8G=_v()
_(l7G,a8G)
if(_oz(z,2,e,s,gg)){a8G.wxVkey=1
}
else{a8G.wxVkey=2
var t9G=_v()
_(a8G,t9G)
if(_oz(z,4,e,s,gg)){t9G.wxVkey=1
}
t9G.wxXCkey=1
}
a8G.wxXCkey=1
_(r,l7G)
return r
}
e_[x[45]]={f:m45,j:[],i:[],ti:[],ic:[]}
d_[x[46]]={}
var m46=function(e,s,r,gg){
var z=gz$gwx67_47()
var bAH=_n('view')
_rz(z,bAH,'class',0,e,s,gg)
var xCH=_mz(z,'view',['bind:tap',1,'class',1,'data-t',2],[],e,s,gg)
var oDH=_n('view')
_rz(z,oDH,'class',4,e,s,gg)
var fEH=_v()
_(oDH,fEH)
if(_oz(z,5,e,s,gg)){fEH.wxVkey=1
var cFH=_mz(z,'b',['bind:_init',6,'customClass',1,'name',2],[],e,s,gg)
_(fEH,cFH)
}
else{fEH.wxVkey=2
var hGH=_mz(z,'b',['bind:_init',9,'customClass',1,'name',2],[],e,s,gg)
_(fEH,hGH)
}
fEH.wxXCkey=1
fEH.wxXCkey=3
fEH.wxXCkey=3
_(xCH,oDH)
_(bAH,xCH)
var oBH=_v()
_(bAH,oBH)
if(_oz(z,12,e,s,gg)){oBH.wxVkey=1
var oHH=_mz(z,'a',['bind:_init',13,'bind:tap',1,'coupon',2,'data-t',3,'isGrayText',4,'kdtId',5],[],e,s,gg)
_(oBH,oHH)
}
var cIH=_n('c')
_rz(z,cIH,'bind:_init',19,e,s,gg)
_(bAH,cIH)
oBH.wxXCkey=1
oBH.wxXCkey=3
_(r,bAH)
return r
}
e_[x[46]]={f:m46,j:[],i:[],ti:[],ic:[]}
d_[x[47]]={}
var m47=function(e,s,r,gg){
var z=gz$gwx67_48()
var lKH=_v()
_(r,lKH)
var aLH=function(eNH,tMH,bOH,gg){
var xQH=_n('view')
var oRH=_mz(z,'a',['bind:_init',4,'border',1,'class',2],[],eNH,tMH,gg)
_(xQH,oRH)
var fSH=_mz(z,'a',['bind:_init',7,'border',1,'class',2],[],eNH,tMH,gg)
_(xQH,fSH)
var cTH=_mz(z,'a',['bind:_init',10,'class',1],[],eNH,tMH,gg)
_(xQH,cTH)
_(bOH,xQH)
return bOH
}
lKH.wxXCkey=4
_2z(z,2,aLH,e,s,gg,lKH,'item','index','index')
return r
}
e_[x[47]]={f:m47,j:[],i:[],ti:[],ic:[]}
d_[x[48]]={}
var m48=function(e,s,r,gg){
var z=gz$gwx67_49()
var oVH=_mz(z,'b',['bind:_init',0,'bind:next',1,'customStyle',1,'data-t',2,'kdtId',3,'scene',4,'style',5,'type',6],[],e,s,gg)
var cWH=_n('view')
_rz(z,cWH,'class',8,e,s,gg)
var lYH=_mz(z,'view',['bind:tap',9,'class',1,'data-t',2],[],e,s,gg)
var e2H=_n('view')
_rz(z,e2H,'class',12,e,s,gg)
var x5H=_n('view')
_rz(z,x5H,'class',13,e,s,gg)
var o6H=_v()
_(x5H,o6H)
if(_oz(z,14,e,s,gg)){o6H.wxVkey=1
}
var f7H=_v()
_(x5H,f7H)
if(_oz(z,15,e,s,gg)){f7H.wxVkey=1
}
o6H.wxXCkey=1
f7H.wxXCkey=1
_(e2H,x5H)
var b3H=_v()
_(e2H,b3H)
if(_oz(z,16,e,s,gg)){b3H.wxVkey=1
}
var o4H=_v()
_(e2H,o4H)
if(_oz(z,17,e,s,gg)){o4H.wxVkey=1
}
b3H.wxXCkey=1
o4H.wxXCkey=1
_(lYH,e2H)
var aZH=_v()
_(lYH,aZH)
if(_oz(z,18,e,s,gg)){aZH.wxVkey=1
}
var c8H=_n('view')
_rz(z,c8H,'class',19,e,s,gg)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,21,e,s,gg)){h9H.wxVkey=1
var o0H=_v()
_(h9H,o0H)
if(_oz(z,22,e,s,gg)){o0H.wxVkey=1
}
o0H.wxXCkey=1
}
else{h9H.wxVkey=2
var cAI=_v()
_(h9H,cAI)
if(_oz(z,24,e,s,gg)){cAI.wxVkey=1
}
var oBI=_v()
_(h9H,oBI)
if(_oz(z,25,e,s,gg)){oBI.wxVkey=1
}
cAI.wxXCkey=1
oBI.wxXCkey=1
}
h9H.wxXCkey=1
_(lYH,c8H)
var lCI=_n('view')
_rz(z,lCI,'class',26,e,s,gg)
var aDI=_v()
_(lCI,aDI)
if(_oz(z,27,e,s,gg)){aDI.wxVkey=1
}
else if(_oz(z,28,e,s,gg)){aDI.wxVkey=2
var tEI=_n('view')
_rz(z,tEI,'class',29,e,s,gg)
var eFI=_v()
_(tEI,eFI)
if(_oz(z,30,e,s,gg)){eFI.wxVkey=1
var bGI=_mz(z,'a',['bind:_init',31,'color',1,'name',2,'size',3],[],e,s,gg)
_(eFI,bGI)
}
else{eFI.wxVkey=2
var oHI=_mz(z,'a',['bind:_init',35,'color',1,'name',2,'size',3],[],e,s,gg)
_(eFI,oHI)
}
eFI.wxXCkey=1
eFI.wxXCkey=3
eFI.wxXCkey=3
_(aDI,tEI)
}
aDI.wxXCkey=1
aDI.wxXCkey=3
_(lYH,lCI)
var t1H=_v()
_(lYH,t1H)
if(_oz(z,39,e,s,gg)){t1H.wxVkey=1
}
aZH.wxXCkey=1
t1H.wxXCkey=1
_(cWH,lYH)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,40,e,s,gg)){oXH.wxVkey=1
}
oXH.wxXCkey=1
_(oVH,cWH)
_(r,oVH)
return r
}
e_[x[48]]={f:m48,j:[],i:[],ti:[],ic:[]}
d_[x[49]]={}
var m49=function(e,s,r,gg){
var z=gz$gwx67_50()
var oJI=_n('view')
var fKI=_mz(z,'b',['bind:_init',0,'bind:close',1,'closeable',1,'customClass',2,'data-t',3,'position',4,'round',5,'safeAreaInsetBottom',6,'show',7],[],e,s,gg)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,9,e,s,gg)){cLI.wxVkey=1
var hMI=_mz(z,'scroll-view',['class',10,'scrollY',1],[],e,s,gg)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,12,e,s,gg)){oNI.wxVkey=1
}
var cOI=_v()
_(hMI,cOI)
if(_oz(z,13,e,s,gg)){cOI.wxVkey=1
var oVI=_mz(z,'e',['bind:_init',14,'bind:triggerCouponClick',1,'data-t',2,'estimateCouponShowList',3,'goodsEstimatePriceData',4,'goodsSpe',5,'kdtId',6,'panelSource',7],[],e,s,gg)
_(cOI,oVI)
}
var xWI=_v()
_(hMI,xWI)
var oXI=function(cZI,fYI,h1I,gg){
var c3I=_mz(z,'c',['bind:_init',26,'bind:tap',1,'coupon',2,'data-t',3,'index',4,'isGrayText',5,'kdtId',6],[],cZI,fYI,gg)
_(h1I,c3I)
return h1I
}
xWI.wxXCkey=4
_2z(z,24,oXI,e,s,gg,xWI,'coupon','index','index')
var oPI=_v()
_(hMI,oPI)
if(_oz(z,33,e,s,gg)){oPI.wxVkey=1
var o4I=_mz(z,'view',['bind:tap',34,'class',1,'data-t',2],[],e,s,gg)
var l5I=_mz(z,'a',['bind:_init',37,'color',1,'customClass',2,'name',3,'size',4],[],e,s,gg)
_(o4I,l5I)
_(oPI,o4I)
}
var lQI=_v()
_(hMI,lQI)
if(_oz(z,42,e,s,gg)){lQI.wxVkey=1
var a6I=_n('view')
_rz(z,a6I,'class',43,e,s,gg)
var t7I=_v()
_(a6I,t7I)
if(_oz(z,44,e,s,gg)){t7I.wxVkey=1
}
var e8I=_v()
_(a6I,e8I)
if(_oz(z,45,e,s,gg)){e8I.wxVkey=1
var b9I=_mz(z,'a',['bind:_init',46,'bind:tap',1,'color',2,'data-t',3,'name',4,'size',5],[],e,s,gg)
_(e8I,b9I)
}
t7I.wxXCkey=1
e8I.wxXCkey=1
e8I.wxXCkey=3
_(lQI,a6I)
}
var aRI=_v()
_(hMI,aRI)
if(_oz(z,52,e,s,gg)){aRI.wxVkey=1
var o0I=_v()
_(aRI,o0I)
var xAJ=function(fCJ,oBJ,cDJ,gg){
var oFJ=_mz(z,'c',['bind:_init',57,'bind:tap',1,'coupon',2,'data-t',3,'hasArrow',4,'index',5,'isGrayText',6,'kdtId',7],[],fCJ,oBJ,gg)
_(cDJ,oFJ)
return cDJ
}
o0I.wxXCkey=4
_2z(z,55,xAJ,e,s,gg,o0I,'promotion','index','index')
}
var tSI=_v()
_(hMI,tSI)
if(_oz(z,65,e,s,gg)){tSI.wxVkey=1
}
var cGJ=_v()
_(hMI,cGJ)
var oHJ=function(aJJ,lIJ,tKJ,gg){
var bMJ=_mz(z,'c',['bind:_init',70,'bind:tap',1,'coupon',2,'data-t',3,'index',4,'isGrayText',5,'kdtId',6],[],aJJ,lIJ,gg)
_(tKJ,bMJ)
return tKJ
}
cGJ.wxXCkey=4
_2z(z,68,oHJ,e,s,gg,cGJ,'coupon','index','index')
var eTI=_v()
_(hMI,eTI)
if(_oz(z,77,e,s,gg)){eTI.wxVkey=1
}
var bUI=_v()
_(hMI,bUI)
if(_oz(z,78,e,s,gg)){bUI.wxVkey=1
}
oNI.wxXCkey=1
cOI.wxXCkey=1
cOI.wxXCkey=3
oPI.wxXCkey=1
oPI.wxXCkey=3
lQI.wxXCkey=1
lQI.wxXCkey=3
aRI.wxXCkey=1
aRI.wxXCkey=3
tSI.wxXCkey=1
eTI.wxXCkey=1
bUI.wxXCkey=1
_(cLI,hMI)
}
cLI.wxXCkey=1
cLI.wxXCkey=3
_(oJI,fKI)
var oNJ=_mz(z,'b',['bind:_init',79,'bind:close',1,'closeable',2,'customClass',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var xOJ=_mz(z,'scroll-view',['class',88,'scrollY',1],[],e,s,gg)
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,90,e,s,gg)){oPJ.wxVkey=1
var fQJ=_mz(z,'f',['bind:_init',91,'kdtId',1,'meetReducePostageData',2],[],e,s,gg)
_(oPJ,fQJ)
}
else{oPJ.wxVkey=2
}
oPJ.wxXCkey=1
oPJ.wxXCkey=3
_(oNJ,xOJ)
_(oJI,oNJ)
var cRJ=_mz(z,'b',['bind:_init',94,'bind:click-overlay',1,'bind:close',2,'customClass',3,'data-t',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
var hSJ=_mz(z,'d',['bind:_init',103,'cashbackPro',1,'isCashbackPro',2,'promotionActivity',3],[],e,s,gg)
_(cRJ,hSJ)
_(oJI,cRJ)
var oTJ=_mz(z,'b',['bind:_init',107,'bind:click-overlay',1,'bind:close',2,'closeable',3,'customClass',4,'data-t',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
_(oJI,oTJ)
_(r,oJI)
return r
}
e_[x[49]]={f:m49,j:[],i:[],ti:[],ic:[]}
d_[x[50]]={}
var m50=function(e,s,r,gg){
var z=gz$gwx67_51()
var oVJ=_n('view')
_rz(z,oVJ,'class',0,e,s,gg)
var lWJ=_v()
_(oVJ,lWJ)
if(_oz(z,1,e,s,gg)){lWJ.wxVkey=1
var aXJ=_mz(z,'a',['bind:_init',2,'position',1,'round',2,'show',3],[],e,s,gg)
var tYJ=_v()
_(aXJ,tYJ)
if(_oz(z,6,e,s,gg)){tYJ.wxVkey=1
var eZJ=_mz(z,'b',['bind:_init',7,'bind:cancel',1,'bind:confirm',2,'data-t',3,'minDate',4,'title',5,'type',6,'value',7],[],e,s,gg)
_(tYJ,eZJ)
}
tYJ.wxXCkey=1
tYJ.wxXCkey=3
_(lWJ,aXJ)
}
var b1J=_n('view')
_rz(z,b1J,'class',15,e,s,gg)
var o2J=_mz(z,'c',['bind:_init',16,'bind:preview',1,'data-t',2,'opt',3],[],e,s,gg)
_(b1J,o2J)
var x3J=_n('view')
_rz(z,x3J,'class',20,e,s,gg)
var o4J=_mz(z,'d',['bind:_init',21,'opt',1,'themeTag',2],[],e,s,gg)
_(x3J,o4J)
var f5J=_n('slot')
_rz(z,f5J,'name',24,e,s,gg)
_(x3J,f5J)
var c6J=_mz(z,'g',['bind:_init',25,'opt',1],[],e,s,gg)
_(x3J,c6J)
_(b1J,x3J)
_(oVJ,b1J)
var h7J=_n('view')
_rz(z,h7J,'class',27,e,s,gg)
var tCK=_n('slot')
_rz(z,tCK,'name',28,e,s,gg)
_(h7J,tCK)
var o8J=_v()
_(h7J,o8J)
if(_oz(z,29,e,s,gg)){o8J.wxVkey=1
}
var c9J=_v()
_(h7J,c9J)
if(_oz(z,30,e,s,gg)){c9J.wxVkey=1
var eDK=_mz(z,'e',['bind:_init',31,'bind:preview',1,'bind:select',2,'data-t',3,'opt',4,'selected',5],[],e,s,gg)
_(c9J,eDK)
}
var bEK=_n('slot')
_rz(z,bEK,'name',37,e,s,gg)
_(h7J,bEK)
var o0J=_v()
_(h7J,o0J)
if(_oz(z,38,e,s,gg)){o0J.wxVkey=1
var oFK=_mz(z,'f',['bind:_init',39,'bind:change',1,'bind:over-limit',2,'data-t',3,'opt',4],[],e,s,gg)
_(o0J,oFK)
}
var lAK=_v()
_(h7J,lAK)
if(_oz(z,44,e,s,gg)){lAK.wxVkey=1
var xGK=_mz(z,'i',['bind:_init',45,'bind:change',1,'data-t',2,'opt',3],[],e,s,gg)
_(lAK,xGK)
}
var oHK=_n('slot')
_rz(z,oHK,'name',49,e,s,gg)
_(h7J,oHK)
var aBK=_v()
_(h7J,aBK)
if(_oz(z,50,e,s,gg)){aBK.wxVkey=1
var fIK=_mz(z,'h',['bind:_init',51,'bind:change',1,'bind:date-click',2,'data-ref',3,'data-t',4,'opt',5,'skuId',6],[],e,s,gg)
_(aBK,fIK)
}
var cJK=_n('slot')
_rz(z,cJK,'name',58,e,s,gg)
_(h7J,cJK)
o8J.wxXCkey=1
c9J.wxXCkey=1
c9J.wxXCkey=3
o0J.wxXCkey=1
o0J.wxXCkey=3
lAK.wxXCkey=1
lAK.wxXCkey=3
aBK.wxXCkey=1
aBK.wxXCkey=3
_(oVJ,h7J)
var hKK=_n('slot')
_rz(z,hKK,'name',59,e,s,gg)
_(oVJ,hKK)
var oLK=_mz(z,'j',['bind:_init',60,'bind:auth-click',1,'bind:user-authorize-show',2,'data-t',3,'opt',4],[],e,s,gg)
_(oVJ,oLK)
lWJ.wxXCkey=1
lWJ.wxXCkey=3
_(r,oVJ)
return r
}
e_[x[50]]={f:m50,j:[],i:[],ti:[],ic:[]}
d_[x[51]]={}
var m51=function(e,s,r,gg){
var z=gz$gwx67_52()
return r
}
e_[x[51]]={f:m51,j:[],i:[],ti:[],ic:[]}
d_[x[52]]={}
var m52=function(e,s,r,gg){
var z=gz$gwx67_53()
var lOK=_mz(z,'view',['bind:tap',0,'data-t',1],[],e,s,gg)
var aPK=_mz(z,'a',['bind:_init',2,'center',1,'enableNative',2,'inputClass',3,'isLink',4,'label',5,'placeholder',6,'readonly',7,'required',8,'type',9,'value',10],[],e,s,gg)
_(lOK,aPK)
_(r,lOK)
return r
}
e_[x[52]]={f:m52,j:[],i:[],ti:[],ic:[]}
d_[x[53]]={}
var m53=function(e,s,r,gg){
var z=gz$gwx67_54()
var eRK=_v()
_(r,eRK)
var bSK=function(xUK,oTK,oVK,gg){
var cXK=_mz(z,'a',['allowDeny',4,'authTypeList',1,'bind:_init',2,'bind:auth-popup-show',3,'bind:next',4,'class',5,'customStyle',6,'data-t',7,'kdtId',8,'needUpdateNicknameAndAvatar',9,'scene',10,'type',11],[],xUK,oTK,gg)
_(oVK,cXK)
return oVK
}
eRK.wxXCkey=4
_2z(z,2,bSK,e,s,gg,eRK,'btnItem','index','index')
return r
}
e_[x[53]]={f:m53,j:[],i:[],ti:[],ic:[]}
d_[x[54]]={}
var m54=function(e,s,r,gg){
var z=gz$gwx67_55()
var oZK=_n('view')
_rz(z,oZK,'class',0,e,s,gg)
var o2K=_v()
_(oZK,o2K)
var l3K=function(t5K,a4K,e6K,gg){
var o8K=_mz(z,'b',['bind:_init',5,'bind:select',1,'data-t',2,'index',3,'itemKey',4,'name',5,'selectedKey',6],[],t5K,a4K,gg)
_(e6K,o8K)
return e6K
}
o2K.wxXCkey=4
_2z(z,3,l3K,e,s,gg,o2K,'val','key','key')
var c1K=_v()
_(oZK,c1K)
if(_oz(z,13,e,s,gg)){c1K.wxVkey=1
var x9K=_mz(z,'a',['alwaysEmbed',14,'bind:_init',1,'bind:blur',2,'class',3,'data-t',4,'label',5,'maxlength',6,'placeholder',7,'value',8],[],e,s,gg)
_(c1K,x9K)
}
c1K.wxXCkey=1
c1K.wxXCkey=3
_(r,oZK)
return r
}
e_[x[54]]={f:m54,j:[],i:[],ti:[],ic:[]}
d_[x[55]]={}
var m55=function(e,s,r,gg){
var z=gz$gwx67_56()
var fAL=_v()
_(r,fAL)
if(_oz(z,0,e,s,gg)){fAL.wxVkey=1
}
fAL.wxXCkey=1
return r
}
e_[x[55]]={f:m55,j:[],i:[],ti:[],ic:[]}
d_[x[56]]={}
var m56=function(e,s,r,gg){
var z=gz$gwx67_57()
var hCL=_v()
_(r,hCL)
if(_oz(z,0,e,s,gg)){hCL.wxVkey=1
var oDL=_v()
_(hCL,oDL)
var cEL=function(lGL,oFL,aHL,gg){
var eJL=_n('view')
var bKL=_v()
_(eJL,bKL)
if(_oz(z,5,lGL,oFL,gg)){bKL.wxVkey=1
var oLL=_mz(z,'a',['bind:_init',6,'class',1,'required',2,'title',3,'titleWidth',4],[],lGL,oFL,gg)
var xML=_mz(z,'view',['bind:tap',11,'class',1,'data-t',2],[],lGL,oFL,gg)
var oNL=_mz(z,'b',['bind:_init',14,'name',1,'size',2],[],lGL,oFL,gg)
_(xML,oNL)
var fOL=_mz(z,'b',['bind:_init',17,'color',1,'name',2],[],lGL,oFL,gg)
_(xML,fOL)
_(oLL,xML)
_(bKL,oLL)
}
else if(_oz(z,20,lGL,oFL,gg)){bKL.wxVkey=2
var cPL=_mz(z,'d',['bind:_init',21,'bind:confirm',1,'bind:date-click',2,'data-t',3,'index',4,'message',5,'value',6],[],lGL,oFL,gg)
_(bKL,cPL)
}
else if(_oz(z,28,lGL,oFL,gg)){bKL.wxVkey=3
var hQL=_mz(z,'c',['alwaysEmbed',29,'bind:_init',1,'bind:blur',2,'bind:input',3,'border',4,'center',5,'class',6,'data-t',7,'label',8,'maxlength',9,'placeholder',10,'required',11,'type',12,'value',13],[],lGL,oFL,gg)
_(bKL,hQL)
}
else{bKL.wxVkey=4
var oRL=_mz(z,'c',['alwaysEmbed',44,'bind:_init',1,'bind:blur',2,'bind:input',3,'center',4,'data-t',5,'label',6,'maxlength',7,'placeholder',8,'required',9,'type',10,'value',11],[],lGL,oFL,gg)
_(bKL,oRL)
}
bKL.wxXCkey=1
bKL.wxXCkey=3
bKL.wxXCkey=3
bKL.wxXCkey=3
bKL.wxXCkey=3
_(aHL,eJL)
return aHL
}
oDL.wxXCkey=4
_2z(z,3,cEL,e,s,gg,oDL,'message','index','name')
}
hCL.wxXCkey=1
hCL.wxXCkey=3
return r
}
e_[x[56]]={f:m56,j:[],i:[],ti:[],ic:[]}
d_[x[57]]={}
var m57=function(e,s,r,gg){
var z=gz$gwx67_58()
var oTL=_n('view')
var tWL=_n('view')
_rz(z,tWL,'class',0,e,s,gg)
var bYL=_n('view')
_rz(z,bYL,'class',1,e,s,gg)
var oZL=_v()
_(bYL,oZL)
if(_oz(z,2,e,s,gg)){oZL.wxVkey=1
}
var x1L=_v()
_(bYL,x1L)
if(_oz(z,3,e,s,gg)){x1L.wxVkey=1
}
oZL.wxXCkey=1
x1L.wxXCkey=1
_(tWL,bYL)
var eXL=_v()
_(tWL,eXL)
if(_oz(z,4,e,s,gg)){eXL.wxVkey=1
var o2L=_mz(z,'a',['bind:_init',5,'round',1,'tags',2],[],e,s,gg)
_(eXL,o2L)
}
eXL.wxXCkey=1
eXL.wxXCkey=3
_(oTL,tWL)
var lUL=_v()
_(oTL,lUL)
if(_oz(z,8,e,s,gg)){lUL.wxVkey=1
var f3L=_mz(z,'a',['bind:_init',9,'plain',1,'tags',2],[],e,s,gg)
_(lUL,f3L)
}
var aVL=_v()
_(oTL,aVL)
if(_oz(z,12,e,s,gg)){aVL.wxVkey=1
}
lUL.wxXCkey=1
lUL.wxXCkey=3
aVL.wxXCkey=1
_(r,oTL)
return r
}
e_[x[57]]={f:m57,j:[],i:[],ti:[],ic:[]}
d_[x[58]]={}
var m58=function(e,s,r,gg){
var z=gz$gwx67_59()
var h5L=_n('view')
_rz(z,h5L,'class',0,e,s,gg)
var o6L=_v()
_(h5L,o6L)
if(_oz(z,1,e,s,gg)){o6L.wxVkey=1
}
var o8L=_mz(z,'view',['class',2,'data-ref',1,'id',2],[],e,s,gg)
var l9L=_v()
_(o8L,l9L)
if(_oz(z,5,e,s,gg)){l9L.wxVkey=1
var a0L=_mz(z,'scroll-view',['bind:scroll',6,'class',1,'data-t',2,'scrollX',3],[],e,s,gg)
var tAM=_n('slot')
_(a0L,tAM)
_(l9L,a0L)
}
else{l9L.wxVkey=2
var eBM=_n('slot')
_(l9L,eBM)
}
l9L.wxXCkey=1
_(h5L,o8L)
var c7L=_v()
_(h5L,c7L)
if(_oz(z,10,e,s,gg)){c7L.wxVkey=1
}
o6L.wxXCkey=1
c7L.wxXCkey=1
_(r,h5L)
return r
}
e_[x[58]]={f:m58,j:[],i:[],ti:[],ic:[]}
d_[x[59]]={}
var m59=function(e,s,r,gg){
var z=gz$gwx67_60()
var oDM=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1,'style',2],[],e,s,gg)
var xEM=_v()
_(oDM,xEM)
if(_oz(z,4,e,s,gg)){xEM.wxVkey=1
}
var oFM=_v()
_(oDM,oFM)
if(_oz(z,5,e,s,gg)){oFM.wxVkey=1
}
var fGM=_v()
_(oDM,fGM)
if(_oz(z,6,e,s,gg)){fGM.wxVkey=1
}
var cHM=_v()
_(oDM,cHM)
if(_oz(z,7,e,s,gg)){cHM.wxVkey=1
}
var hIM=_v()
_(oDM,hIM)
if(_oz(z,8,e,s,gg)){hIM.wxVkey=1
}
var oJM=_v()
_(oDM,oJM)
if(_oz(z,9,e,s,gg)){oJM.wxVkey=1
}
xEM.wxXCkey=1
oFM.wxXCkey=1
fGM.wxXCkey=1
cHM.wxXCkey=1
hIM.wxXCkey=1
oJM.wxXCkey=1
_(r,oDM)
return r
}
e_[x[59]]={f:m59,j:[],i:[],ti:[],ic:[]}
d_[x[60]]={}
var m60=function(e,s,r,gg){
var z=gz$gwx67_61()
var oLM=_v()
_(r,oLM)
if(_oz(z,0,e,s,gg)){oLM.wxVkey=1
var lMM=_v()
_(oLM,lMM)
var aNM=function(ePM,tOM,bQM,gg){
var xSM=_mz(z,'a',['bind:_init',5,'isFirst',1,'isLast',2,'skuRow',3],[],ePM,tOM,gg)
var oTM=_v()
_(xSM,oTM)
var fUM=function(hWM,cVM,oXM,gg){
var oZM=_mz(z,'b',['bind:_init',13,'bind:preview',1,'bind:select',2,'data-t',3,'disableSoldoutSku',4,'index',5,'labelData',6,'largeImageMode',7,'multiSkuDecision',8,'price',9,'selectedSku',10,'skuKeyStr',11,'skuValue',12,'topLength',13,'updateTime',14],[],hWM,cVM,gg)
_(oXM,oZM)
return oXM
}
oTM.wxXCkey=4
_2z(z,11,fUM,ePM,tOM,gg,oTM,'skuValue','i','id')
_(bQM,xSM)
return bQM
}
lMM.wxXCkey=4
_2z(z,3,aNM,e,s,gg,lMM,'skuTreeItem','index','index')
}
oLM.wxXCkey=1
oLM.wxXCkey=3
return r
}
e_[x[60]]={f:m60,j:[],i:[],ti:[],ic:[]}
d_[x[61]]={}
var m61=function(e,s,r,gg){
var z=gz$gwx67_62()
var a2M=_n('view')
_rz(z,a2M,'class',0,e,s,gg)
var t3M=_v()
_(a2M,t3M)
if(_oz(z,1,e,s,gg)){t3M.wxVkey=1
}
var b5M=_mz(z,'a',['bind:_init',2,'bind:change',1,'bind:overlimit',2,'class',3,'data-t',4,'disableInput',5,'disabled',6,'inputClass',7,'integer',8,'max',9,'min',10,'minusClass',11,'plusClass',12,'size',13,'value',14],[],e,s,gg)
_(a2M,b5M)
var e4M=_v()
_(a2M,e4M)
if(_oz(z,17,e,s,gg)){e4M.wxVkey=1
}
t3M.wxXCkey=1
e4M.wxXCkey=1
_(r,a2M)
return r
}
e_[x[61]]={f:m61,j:[],i:[],ti:[],ic:[]}
d_[x[62]]={}
var m62=function(e,s,r,gg){
var z=gz$gwx67_63()
var x7M=_n('view')
var o8M=_v()
_(x7M,o8M)
if(_oz(z,0,e,s,gg)){o8M.wxVkey=1
}
var f9M=_v()
_(x7M,f9M)
if(_oz(z,1,e,s,gg)){f9M.wxVkey=1
}
o8M.wxXCkey=1
f9M.wxXCkey=1
_(r,x7M)
return r
}
e_[x[62]]={f:m62,j:[],i:[],ti:[],ic:[]}
d_[x[63]]={}
var m63=function(e,s,r,gg){
var z=gz$gwx67_64()
var hAN=_v()
_(r,hAN)
var oBN=function(oDN,cCN,lEN,gg){
var tGN=_mz(z,'a',['bind:_init',4,'customClass',1,'hairline',2,'plain',3,'round',4],[],oDN,cCN,gg)
var eHN=_mz(z,'view',['class',9,'style',1],[],oDN,cCN,gg)
var bIN=_v()
_(eHN,bIN)
if(_oz(z,11,oDN,cCN,gg)){bIN.wxVkey=1
}
var oJN=_v()
_(eHN,oJN)
if(_oz(z,12,oDN,cCN,gg)){oJN.wxVkey=1
}
var xKN=_v()
_(eHN,xKN)
if(_oz(z,13,oDN,cCN,gg)){xKN.wxVkey=1
}
bIN.wxXCkey=1
oJN.wxXCkey=1
xKN.wxXCkey=1
_(tGN,eHN)
_(lEN,tGN)
return lEN
}
hAN.wxXCkey=4
_2z(z,2,oBN,e,s,gg,hAN,'tag','index','index')
return r
}
e_[x[63]]={f:m63,j:[],i:[],ti:[],ic:[]}
d_[x[64]]={}
var m64=function(e,s,r,gg){
var z=gz$gwx67_65()
var fMN=_v()
_(r,fMN)
if(_oz(z,0,e,s,gg)){fMN.wxVkey=1
}
fMN.wxXCkey=1
return r
}
e_[x[64]]={f:m64,j:[],i:[],ti:[],ic:[]}
d_[x[65]]={}
var m65=function(e,s,r,gg){
var z=gz$gwx67_66()
var hON=_v()
_(r,hON)
var oPN=function(oRN,cQN,lSN,gg){
var tUN=_mz(z,'view',['bind:tap',4,'class',1,'data-t',2],[],oRN,cQN,gg)
var eVN=_v()
_(tUN,eVN)
if(_oz(z,7,oRN,cQN,gg)){eVN.wxVkey=1
}
var bWN=_v()
_(tUN,bWN)
if(_oz(z,8,oRN,cQN,gg)){bWN.wxVkey=1
}
eVN.wxXCkey=1
bWN.wxXCkey=1
_(lSN,tUN)
return lSN
}
hON.wxXCkey=2
_2z(z,2,oPN,e,s,gg,hON,'dateData','index','dateSkuId')
return r
}
e_[x[65]]={f:m65,j:[],i:[],ti:[],ic:[]}
d_[x[66]]={}
var m66=function(e,s,r,gg){
var z=gz$gwx67_67()
var xYN=_v()
_(r,xYN)
if(_oz(z,0,e,s,gg)){xYN.wxVkey=1
var oZN=_n('view')
_rz(z,oZN,'class',1,e,s,gg)
var f1N=_v()
_(oZN,f1N)
if(_oz(z,2,e,s,gg)){f1N.wxVkey=1
}
var c2N=_v()
_(oZN,c2N)
if(_oz(z,3,e,s,gg)){c2N.wxVkey=1
var h3N=_mz(z,'a',['activeDateId',4,'activeMonth',1,'bind:_init',2,'bind:select-date',3,'bind:select-month',4,'calendarData',5,'data-t',6,'itemPreOrderTimeStr',7],[],e,s,gg)
_(c2N,h3N)
}
f1N.wxXCkey=1
c2N.wxXCkey=1
c2N.wxXCkey=3
_(xYN,oZN)
}
xYN.wxXCkey=1
xYN.wxXCkey=3
return r
}
e_[x[66]]={f:m66,j:[],i:[],ti:[],ic:[]}
d_[x[67]]={}
var m67=function(e,s,r,gg){
var z=gz$gwx67_68()
var c5N=_n('view')
_rz(z,c5N,'class',0,e,s,gg)
var l7N=_mz(z,'a',['bind:_init',1,'border',1,'title',2,'titleClass',3,'titleWidth',4,'valueClass',5],[],e,s,gg)
var a8N=_v()
_(l7N,a8N)
if(_oz(z,7,e,s,gg)){a8N.wxVkey=1
}
a8N.wxXCkey=1
_(c5N,l7N)
var t9N=_v()
_(c5N,t9N)
var e0N=function(oBO,bAO,xCO,gg){
var fEO=_mz(z,'view',['bind:tap',11,'class',1,'data-t',2],[],oBO,bAO,gg)
var cFO=_v()
_(fEO,cFO)
if(_oz(z,14,oBO,bAO,gg)){cFO.wxVkey=1
}
cFO.wxXCkey=1
_(xCO,fEO)
return xCO
}
t9N.wxXCkey=2
_2z(z,9,e0N,e,s,gg,t9N,'item','index','name')
var o6N=_v()
_(c5N,o6N)
if(_oz(z,15,e,s,gg)){o6N.wxVkey=1
var hGO=_mz(z,'b',['activeId',16,'activeMonth',1,'bind:_init',2,'bind:select',3,'data-t',4,'dates',5],[],e,s,gg)
_(o6N,hGO)
}
o6N.wxXCkey=1
o6N.wxXCkey=3
_(r,c5N)
return r
}
e_[x[67]]={f:m67,j:[],i:[],ti:[],ic:[]}
d_[x[68]]={}
var m68=function(e,s,r,gg){
var z=gz$gwx67_69()
var cIO=_v()
_(r,cIO)
if(_oz(z,0,e,s,gg)){cIO.wxVkey=1
}
cIO.wxXCkey=1
return r
}
e_[x[68]]={f:m68,j:[],i:[],ti:[],ic:[]}
d_[x[69]]={}
var m69=function(e,s,r,gg){
var z=gz$gwx67_70()
return r
}
e_[x[69]]={f:m69,j:[],i:[],ti:[],ic:[]}
d_[x[70]]={}
var m70=function(e,s,r,gg){
var z=gz$gwx67_71()
var aLO=_v()
_(r,aLO)
if(_oz(z,0,e,s,gg)){aLO.wxVkey=1
var tMO=_v()
_(aLO,tMO)
var eNO=function(oPO,bOO,xQO,gg){
var fSO=_mz(z,'b',['bind:_init',5,'isFirst',1,'skuRow',2],[],oPO,bOO,gg)
var cTO=_v()
_(fSO,cTO)
var hUO=function(cWO,oVO,oXO,gg){
var aZO=_mz(z,'a',['attribute',11,'bind:_init',1,'bind:select',2,'data-t',3,'disabled',4,'selectedStr',5,'skuValue',6],[],cWO,oVO,gg)
_(oXO,aZO)
return oXO
}
cTO.wxXCkey=4
_2z(z,9,hUO,oPO,bOO,gg,cTO,'skuValue','index','id')
_(xQO,fSO)
return xQO
}
tMO.wxXCkey=4
_2z(z,3,eNO,e,s,gg,tMO,'attribute','index','index')
}
aLO.wxXCkey=1
aLO.wxXCkey=3
return r
}
e_[x[70]]={f:m70,j:[],i:[],ti:[],ic:[]}
d_[x[71]]={}
var m71=function(e,s,r,gg){
var z=gz$gwx67_72()
var e2O=_v()
_(r,e2O)
if(_oz(z,0,e,s,gg)){e2O.wxVkey=1
}
e2O.wxXCkey=1
return r
}
e_[x[71]]={f:m71,j:[],i:[],ti:[],ic:[]}
d_[x[72]]={}
var m72=function(e,s,r,gg){
var z=gz$gwx67_73()
var o4O=_v()
_(r,o4O)
if(_oz(z,0,e,s,gg)){o4O.wxVkey=1
}
o4O.wxXCkey=1
return r
}
e_[x[72]]={f:m72,j:[],i:[],ti:[],ic:[]}
d_[x[73]]={}
var m73=function(e,s,r,gg){
var z=gz$gwx67_74()
var o6O=_v()
_(r,o6O)
if(_oz(z,0,e,s,gg)){o6O.wxVkey=1
}
o6O.wxXCkey=1
return r
}
e_[x[73]]={f:m73,j:[],i:[],ti:[],ic:[]}
d_[x[74]]={}
var m74=function(e,s,r,gg){
var z=gz$gwx67_75()
var c8O=_v()
_(r,c8O)
if(_oz(z,0,e,s,gg)){c8O.wxVkey=1
var h9O=_mz(z,'a',['bind:_init',1,'class',1,'color',2,'name',3,'size',4],[],e,s,gg)
_(c8O,h9O)
}
c8O.wxXCkey=1
c8O.wxXCkey=3
return r
}
e_[x[74]]={f:m74,j:[],i:[],ti:[],ic:[]}
d_[x[75]]={}
var m75=function(e,s,r,gg){
var z=gz$gwx67_76()
return r
}
e_[x[75]]={f:m75,j:[],i:[],ti:[],ic:[]}
d_[x[76]]={}
var m76=function(e,s,r,gg){
var z=gz$gwx67_77()
var oBP=_v()
_(r,oBP)
var lCP=function(tEP,aDP,eFP,gg){
var oHP=_n('view')
_rz(z,oHP,'class',4,tEP,aDP,gg)
var oJP=_mz(z,'a',['bind:_init',5,'color',1,'name',2,'size',3],[],tEP,aDP,gg)
_(oHP,oJP)
var xIP=_v()
_(oHP,xIP)
if(_oz(z,9,tEP,aDP,gg)){xIP.wxVkey=1
var fKP=_mz(z,'a',['bind:_init',10,'color',1,'customClass',2,'name',3,'size',4],[],tEP,aDP,gg)
_(xIP,fKP)
}
xIP.wxXCkey=1
xIP.wxXCkey=3
_(eFP,oHP)
return eFP
}
oBP.wxXCkey=4
_2z(z,2,lCP,e,s,gg,oBP,'item','key','key')
return r
}
e_[x[76]]={f:m76,j:[],i:[],ti:[],ic:[]}
d_[x[77]]={}
var m77=function(e,s,r,gg){
var z=gz$gwx67_78()
var hMP=_mz(z,'a',['bind:_init',0,'bind:tap',1,'border',1,'class',2,'data-t',3,'isLink',4,'title',5,'titleClass',6,'value',7,'valueClass',8],[],e,s,gg)
_(r,hMP)
return r
}
e_[x[77]]={f:m77,j:[],i:[],ti:[],ic:[]}
d_[x[78]]={}
var m78=function(e,s,r,gg){
var z=gz$gwx67_79()
var cOP=_mz(z,'b',['bind:_init',0,'class',1],[],e,s,gg)
var oPP=_mz(z,'c',['bind:_init',2,'bind:tap',1,'data-t',2,'tags',3],[],e,s,gg)
_(cOP,oPP)
var lQP=_v()
_(cOP,lQP)
var aRP=function(eTP,tSP,bUP,gg){
var xWP=_mz(z,'a',['bind:_init',9,'bind:tap',1,'class',2,'data-t',3],[],eTP,tSP,gg)
var oXP=_mz(z,'e',['bind:_init',13,'item',1,'memberLabel',2,'themeTag',3],[],eTP,tSP,gg)
_(xWP,oXP)
var fYP=_mz(z,'d',['bind:_init',17,'bind:click-img-on-disabled',1,'content',2,'data-t',3,'images',4,'skuDesc',5],[],eTP,tSP,gg)
_(xWP,fYP)
_(bUP,xWP)
return bUP
}
lQP.wxXCkey=4
_2z(z,7,aRP,e,s,gg,lQP,'item','index','id')
_(r,cOP)
return r
}
e_[x[78]]={f:m78,j:[],i:[],ti:[],ic:[]}
d_[x[79]]={}
var m79=function(e,s,r,gg){
var z=gz$gwx67_80()
var h1P=_v()
_(r,h1P)
if(_oz(z,0,e,s,gg)){h1P.wxVkey=1
}
h1P.wxXCkey=1
return r
}
e_[x[79]]={f:m79,j:[],i:[],ti:[],ic:[]}
d_[x[80]]={}
var m80=function(e,s,r,gg){
var z=gz$gwx67_81()
var c3P=_v()
_(r,c3P)
if(_oz(z,0,e,s,gg)){c3P.wxVkey=1
var o4P=_n('view')
_rz(z,o4P,'class',1,e,s,gg)
var l5P=_v()
_(o4P,l5P)
if(_oz(z,2,e,s,gg)){l5P.wxVkey=1
}
var t7P=_mz(z,'a',['bind:_init',3,'bind:click-on-disabled',1,'class',2,'data-t',3,'disablePreview',4,'images',5],[],e,s,gg)
_(o4P,t7P)
var a6P=_v()
_(o4P,a6P)
if(_oz(z,9,e,s,gg)){a6P.wxVkey=1
}
l5P.wxXCkey=1
a6P.wxXCkey=1
_(c3P,o4P)
}
c3P.wxXCkey=1
c3P.wxXCkey=3
return r
}
e_[x[80]]={f:m80,j:[],i:[],ti:[],ic:[]}
d_[x[81]]={}
var m81=function(e,s,r,gg){
var z=gz$gwx67_82()
var b9P=_n('view')
var xAQ=_n('view')
_rz(z,xAQ,'class',0,e,s,gg)
var oBQ=_n('view')
_rz(z,oBQ,'class',1,e,s,gg)
var fCQ=_v()
_(oBQ,fCQ)
if(_oz(z,2,e,s,gg)){fCQ.wxVkey=1
}
var cDQ=_v()
_(oBQ,cDQ)
if(_oz(z,3,e,s,gg)){cDQ.wxVkey=1
var oFQ=_v()
_(cDQ,oFQ)
if(_oz(z,4,e,s,gg)){oFQ.wxVkey=1
}
oFQ.wxXCkey=1
}
var hEQ=_v()
_(oBQ,hEQ)
if(_oz(z,5,e,s,gg)){hEQ.wxVkey=1
var cGQ=_mz(z,'a',['bind:_init',6,'customClass',1,'hairline',2,'plain',3],[],e,s,gg)
_(hEQ,cGQ)
}
fCQ.wxXCkey=1
cDQ.wxXCkey=1
hEQ.wxXCkey=1
hEQ.wxXCkey=3
_(xAQ,oBQ)
var oHQ=_mz(z,'b',['bind:_init',10,'color',1,'count',2,'readonly',3,'score',4,'size',5,'voidColor',6,'voidIcon',7],[],e,s,gg)
_(xAQ,oHQ)
_(b9P,xAQ)
var o0P=_v()
_(b9P,o0P)
if(_oz(z,18,e,s,gg)){o0P.wxVkey=1
}
o0P.wxXCkey=1
_(r,b9P)
return r
}
e_[x[81]]={f:m81,j:[],i:[],ti:[],ic:[]}
d_[x[82]]={}
var m82=function(e,s,r,gg){
var z=gz$gwx67_83()
var aJQ=_v()
_(r,aJQ)
if(_oz(z,0,e,s,gg)){aJQ.wxVkey=1
}
aJQ.wxXCkey=1
return r
}
e_[x[82]]={f:m82,j:[],i:[],ti:[],ic:[]}
d_[x[83]]={}
var m83=function(e,s,r,gg){
var z=gz$gwx67_84()
var eLQ=_v()
_(r,eLQ)
if(_oz(z,0,e,s,gg)){eLQ.wxVkey=1
var bMQ=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var xOQ=_mz(z,'a',['alias',3,'bind:_init',1,'count',2,'kdtId',3,'listParams',4,'rate',5],[],e,s,gg)
_(bMQ,xOQ)
var oNQ=_v()
_(bMQ,oNQ)
if(_oz(z,9,e,s,gg)){oNQ.wxVkey=1
var oPQ=_mz(z,'b',['alias',10,'bind:_init',1,'goodsId',2,'kdtId',3,'list',4,'listParams',5,'memberLabel',6,'tags',7,'themeTag',8],[],e,s,gg)
_(oNQ,oPQ)
}
oNQ.wxXCkey=1
oNQ.wxXCkey=3
_(eLQ,bMQ)
}
eLQ.wxXCkey=1
eLQ.wxXCkey=3
return r
}
e_[x[83]]={f:m83,j:[],i:[],ti:[],ic:[]}
d_[x[84]]={}
var m84=function(e,s,r,gg){
var z=gz$gwx67_85()
var cRQ=_v()
_(r,cRQ)
if(_oz(z,0,e,s,gg)){cRQ.wxVkey=1
}
cRQ.wxXCkey=1
return r
}
e_[x[84]]={f:m84,j:[],i:[],ti:[],ic:[]}
d_[x[85]]={}
var m85=function(e,s,r,gg){
var z=gz$gwx67_86()
var oTQ=_v()
_(r,oTQ)
if(_oz(z,0,e,s,gg)){oTQ.wxVkey=1
var cUQ=_mz(z,'view',['catch:tap',1,'class',1,'data-t',2,'style',3],[],e,s,gg)
var oVQ=_n('view')
_rz(z,oVQ,'class',5,e,s,gg)
var lWQ=_v()
_(oVQ,lWQ)
if(_oz(z,6,e,s,gg)){lWQ.wxVkey=1
}
var aXQ=_v()
_(oVQ,aXQ)
if(_oz(z,7,e,s,gg)){aXQ.wxVkey=1
}
lWQ.wxXCkey=1
aXQ.wxXCkey=1
_(cUQ,oVQ)
_(oTQ,cUQ)
}
oTQ.wxXCkey=1
return r
}
e_[x[85]]={f:m85,j:[],i:[],ti:[],ic:[]}
d_[x[86]]={}
var m86=function(e,s,r,gg){
var z=gz$gwx67_87()
var eZQ=_n('view')
var b1Q=_v()
_(eZQ,b1Q)
if(_oz(z,1,e,s,gg)){b1Q.wxVkey=1
var o2Q=_v()
_(b1Q,o2Q)
if(_oz(z,2,e,s,gg)){o2Q.wxVkey=1
var x3Q=_mz(z,'a',['authTypeList',3,'bind:_init',1,'bind:next',2,'data-t',3,'kdtId',4,'needUpdateNicknameAndAvatar',5,'rmId',6,'type',7],[],e,s,gg)
_(o2Q,x3Q)
}
o2Q.wxXCkey=1
o2Q.wxXCkey=3
}
else{b1Q.wxVkey=2
}
b1Q.wxXCkey=1
b1Q.wxXCkey=3
_(r,eZQ)
return r
}
e_[x[86]]={f:m86,j:[],i:[],ti:[],ic:[]}
d_[x[87]]={}
var m87=function(e,s,r,gg){
var z=gz$gwx67_88()
var f5Q=_mz(z,'c',['bind:_init',0,'bind:cancel',1,'bind:close',1,'cancelText',2,'class',3,'data-t',4,'round',5,'show',6],[],e,s,gg)
var c6Q=_v()
_(f5Q,c6Q)
if(_oz(z,8,e,s,gg)){c6Q.wxVkey=1
var h7Q=_n('view')
var c9Q=_n('view')
_rz(z,c9Q,'class',9,e,s,gg)
var o0Q=_v()
_(c9Q,o0Q)
if(_oz(z,10,e,s,gg)){o0Q.wxVkey=1
var bER=_mz(z,'d',['bind:_init',11,'color',1,'customClass',2,'name',3,'size',4],[],e,s,gg)
_(o0Q,bER)
}
var lAR=_v()
_(c9Q,lAR)
if(_oz(z,16,e,s,gg)){lAR.wxVkey=1
}
var aBR=_v()
_(c9Q,aBR)
if(_oz(z,17,e,s,gg)){aBR.wxVkey=1
}
var tCR=_v()
_(c9Q,tCR)
if(_oz(z,19,e,s,gg)){tCR.wxVkey=1
var oFR=_v()
_(tCR,oFR)
if(_oz(z,20,e,s,gg)){oFR.wxVkey=1
var xGR=_mz(z,'b',['authTypeList',21,'bind:_init',1,'bind:next',2,'class',3,'data-t',4,'kdtId',5,'rmId',6],[],e,s,gg)
var oHR=_mz(z,'d',['bind:_init',28,'color',1,'customClass',2,'name',3,'size',4],[],e,s,gg)
_(xGR,oHR)
_(oFR,xGR)
}
oFR.wxXCkey=1
oFR.wxXCkey=3
}
var eDR=_v()
_(c9Q,eDR)
if(_oz(z,33,e,s,gg)){eDR.wxVkey=1
var fIR=_mz(z,'view',['bind:tap',34,'class',1,'data-t',2],[],e,s,gg)
var cJR=_mz(z,'d',['bind:_init',37,'color',1,'customClass',2,'name',3,'size',4],[],e,s,gg)
_(fIR,cJR)
_(eDR,fIR)
}
o0Q.wxXCkey=1
o0Q.wxXCkey=3
lAR.wxXCkey=1
aBR.wxXCkey=1
tCR.wxXCkey=1
tCR.wxXCkey=3
eDR.wxXCkey=1
eDR.wxXCkey=3
_(h7Q,c9Q)
var hKR=_v()
_(h7Q,hKR)
var oLR=function(oNR,cMR,lOR,gg){
var tQR=_v()
_(lOR,tQR)
if(_oz(z,45,oNR,cMR,gg)){tQR.wxVkey=1
var eRR=_mz(z,'a',['bind:_init',46,'bind:item-click',1,'data-t',2,'item',3,'rmId',4],[],oNR,cMR,gg)
_(tQR,eRR)
}
tQR.wxXCkey=1
tQR.wxXCkey=3
return lOR
}
hKR.wxXCkey=4
_2z(z,43,oLR,e,s,gg,hKR,'item','index','name')
var o8Q=_v()
_(h7Q,o8Q)
if(_oz(z,51,e,s,gg)){o8Q.wxVkey=1
var bSR=_v()
_(o8Q,bSR)
var oTR=function(oVR,xUR,fWR,gg){
var hYR=_v()
_(fWR,hYR)
if(_oz(z,55,oVR,xUR,gg)){hYR.wxVkey=1
var oZR=_mz(z,'a',['bind:_init',56,'bind:item-click',1,'data-t',2,'item',3,'rmId',4],[],oVR,xUR,gg)
_(hYR,oZR)
}
hYR.wxXCkey=1
hYR.wxXCkey=3
return fWR
}
bSR.wxXCkey=4
_2z(z,53,oTR,e,s,gg,bSR,'item','index','name')
}
o8Q.wxXCkey=1
o8Q.wxXCkey=3
_(c6Q,h7Q)
}
c6Q.wxXCkey=1
c6Q.wxXCkey=3
_(r,f5Q)
return r
}
e_[x[87]]={f:m87,j:[],i:[],ti:[],ic:[]}
d_[x[88]]={}
var m88=function(e,s,r,gg){
var z=gz$gwx67_89()
var o2R=_n('view')
_rz(z,o2R,'class',0,e,s,gg)
var l3R=_v()
_(o2R,l3R)
if(_oz(z,1,e,s,gg)){l3R.wxVkey=1
var a4R=_mz(z,'a',['bind:_init',2,'bind:close',1,'bind:share-item-click',2,'data-t',3,'kdtId',4,'opts',5,'platform',6,'rmId',7,'show',8],[],e,s,gg)
_(l3R,a4R)
}
var t5R=_mz(z,'b',['alias',11,'bind:_init',1,'bind:close',2,'data-t',3,'isShareStyle',4,'kdtId',5,'needAddVideoIcon',6,'offlineId',7,'rootKdtId',8,'shareQuery',9,'show',10],[],e,s,gg)
_(o2R,t5R)
var e6R=_mz(z,'c',['bind:_init',22,'bind:close',1,'data-t',2,'show',3],[],e,s,gg)
_(o2R,e6R)
l3R.wxXCkey=1
l3R.wxXCkey=3
_(r,o2R)
return r
}
e_[x[88]]={f:m88,j:[],i:[],ti:[],ic:[]}
d_[x[89]]={}
var m89=function(e,s,r,gg){
var z=gz$gwx67_90()
var o8R=_mz(z,'view',['bind:tap',0,'class',1,'data-t',1],[],e,s,gg)
var x9R=_mz(z,'a',['bind:_init',3,'bind:close',1,'customClass',2,'data-t',3,'lockScroll',4,'position',5,'round',6,'safeAreaInsetBottom',7,'show',8],[],e,s,gg)
_(o8R,x9R)
_(r,o8R)
return r
}
e_[x[89]]={f:m89,j:[],i:[],ti:[],ic:[]}
d_[x[90]]={}
var m90=function(e,s,r,gg){
var z=gz$gwx67_91()
var fAS=_v()
_(r,fAS)
if(_oz(z,0,e,s,gg)){fAS.wxVkey=1
var cBS=_mz(z,'a',['bind:_init',1,'class',1,'color',2,'name',3,'size',4],[],e,s,gg)
_(fAS,cBS)
}
fAS.wxXCkey=1
fAS.wxXCkey=3
return r
}
e_[x[90]]={f:m90,j:[],i:[],ti:[],ic:[]}
d_[x[91]]={}
var m91=function(e,s,r,gg){
var z=gz$gwx67_92()
var oDS=_mz(z,'a',['bind:_init',0,'bind:close',1,'customClass',1,'data-t',2,'position',3,'show',4],[],e,s,gg)
var cES=_v()
_(oDS,cES)
if(_oz(z,6,e,s,gg)){cES.wxVkey=1
var oFS=_mz(z,'b',['bind:_init',7,'multistore',1,'shopConfig',2,'shopInfo',3],[],e,s,gg)
_(cES,oFS)
}
cES.wxXCkey=1
cES.wxXCkey=3
_(r,oDS)
return r
}
e_[x[91]]={f:m91,j:[],i:[],ti:[],ic:[]}
d_[x[92]]={}
var m92=function(e,s,r,gg){
var z=gz$gwx67_93()
var aHS=_v()
_(r,aHS)
if(_oz(z,0,e,s,gg)){aHS.wxVkey=1
var tIS=_mz(z,'view',['bind:tap',1,'class',1,'data-t',2],[],e,s,gg)
var eJS=_n('slot')
_rz(z,eJS,'name',4,e,s,gg)
_(tIS,eJS)
_(aHS,tIS)
}
aHS.wxXCkey=1
return r
}
e_[x[92]]={f:m92,j:[],i:[],ti:[],ic:[]}
d_[x[93]]={}
var m93=function(e,s,r,gg){
var z=gz$gwx67_94()
var oLS=_v()
_(r,oLS)
if(_oz(z,0,e,s,gg)){oLS.wxVkey=1
var xMS=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oNS=_n('view')
_rz(z,oNS,'class',3,e,s,gg)
var fOS=_n('slot')
_rz(z,fOS,'name',4,e,s,gg)
_(oNS,fOS)
var cPS=_n('slot')
_rz(z,cPS,'name',5,e,s,gg)
_(oNS,cPS)
_(xMS,oNS)
var hQS=_n('slot')
_rz(z,hQS,'name',6,e,s,gg)
_(xMS,hQS)
_(oLS,xMS)
}
oLS.wxXCkey=1
return r
}
e_[x[93]]={f:m93,j:[],i:[],ti:[],ic:[]}
d_[x[94]]={}
var m94=function(e,s,r,gg){
var z=gz$gwx67_95()
var cSS=_v()
_(r,cSS)
if(_oz(z,0,e,s,gg)){cSS.wxVkey=1
var oTS=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var lUS=_mz(z,'b',['bind:_init',3,'customStyle',1,'multistore',2,'shopConfig',3,'shopInfo',4,'showOldShopBadge',5,'theme',6,'themeVars',7],[],e,s,gg)
var aVS=_v()
_(lUS,aVS)
if(_oz(z,11,e,s,gg)){aVS.wxVkey=1
var eXS=_n('view')
_rz(z,eXS,'slot',12,e,s,gg)
var bYS=_v()
_(eXS,bYS)
if(_oz(z,13,e,s,gg)){bYS.wxVkey=1
var oZS=_mz(z,'e',['benefitDesc',14,'bind:_init',1],[],e,s,gg)
_(bYS,oZS)
}
bYS.wxXCkey=1
bYS.wxXCkey=3
_(aVS,eXS)
}
var x1S=_mz(z,'d',['bind:_init',16,'bind:follow-shop',1,'data-t',2,'isIconInBottom',3,'kdtId',4,'multistore',5,'shopMpInfo',6,'showIm',7,'slot',8,'spm',9],[],e,s,gg)
_(lUS,x1S)
var tWS=_v()
_(lUS,tWS)
if(_oz(z,26,e,s,gg)){tWS.wxVkey=1
var o2S=_n('view')
_rz(z,o2S,'slot',27,e,s,gg)
var f3S=_v()
_(o2S,f3S)
if(_oz(z,28,e,s,gg)){f3S.wxVkey=1
var c4S=_mz(z,'a',['bind:_init',29,'kdtId',1,'rmId',2,'showShopBrandTag',3,'showShopOfficialTag',4],[],e,s,gg)
var h5S=_mz(z,'view',['bind:tap',34,'data-t',1,'slot',2],[],e,s,gg)
var o6S=_v()
_(h5S,o6S)
if(_oz(z,37,e,s,gg)){o6S.wxVkey=1
}
o6S.wxXCkey=1
_(c4S,h5S)
_(f3S,c4S)
}
f3S.wxXCkey=1
f3S.wxXCkey=3
_(tWS,o2S)
}
aVS.wxXCkey=1
aVS.wxXCkey=3
tWS.wxXCkey=1
tWS.wxXCkey=3
_(oTS,lUS)
var c7S=_mz(z,'f',['bind:_init',38,'bind:close',1,'data-t',2,'multistore',3,'oldShopDesc',4,'shopConfig',5,'shopInfo',6,'show',7],[],e,s,gg)
_(oTS,c7S)
var o8S=_mz(z,'c',['bind:_init',46,'kdtId',1,'multistore',2,'physicalStores',3,'retail',4,'shopConfig',5],[],e,s,gg)
_(oTS,o8S)
_(cSS,oTS)
}
cSS.wxXCkey=1
cSS.wxXCkey=3
return r
}
e_[x[94]]={f:m94,j:[],i:[],ti:[],ic:[]}
d_[x[95]]={}
var m95=function(e,s,r,gg){
var z=gz$gwx67_96()
var a0S=_n('view')
_rz(z,a0S,'class',0,e,s,gg)
var tAT=_v()
_(a0S,tAT)
if(_oz(z,1,e,s,gg)){tAT.wxVkey=1
}
var eBT=_v()
_(a0S,eBT)
if(_oz(z,2,e,s,gg)){eBT.wxVkey=1
}
var bCT=_n('slot')
_rz(z,bCT,'name',3,e,s,gg)
_(a0S,bCT)
tAT.wxXCkey=1
eBT.wxXCkey=1
_(r,a0S)
return r
}
e_[x[95]]={f:m95,j:[],i:[],ti:[],ic:[]}
d_[x[96]]={}
var m96=function(e,s,r,gg){
var z=gz$gwx67_97()
return r
}
e_[x[96]]={f:m96,j:[],i:[],ti:[],ic:[]}
d_[x[97]]={}
var m97=function(e,s,r,gg){
var z=gz$gwx67_98()
var oFT=_mz(z,'a',['bind:_init',0,'bind:load',1,'class',1,'data-ref',2,'data-t',3,'error',4,'errorText',5,'finished',6,'immediateCheck',7,'loading',8,'offset',9],[],e,s,gg)
var fGT=_v()
_(oFT,fGT)
var cHT=function(oJT,hIT,cKT,gg){
var lMT=_mz(z,'b',['avatar',15,'bind:_init',1,'buyerName',2,'hairline',3,'num',4,'payTime',5],[],oJT,hIT,gg)
_(cKT,lMT)
return cKT
}
fGT.wxXCkey=4
_2z(z,13,cHT,e,s,gg,fGT,'item','index','index')
_(r,oFT)
return r
}
e_[x[97]]={f:m97,j:[],i:[],ti:[],ic:[]}
d_[x[98]]={}
var m98=function(e,s,r,gg){
var z=gz$gwx67_99()
var tOT=_n('view')
_rz(z,tOT,'class',0,e,s,gg)
var ePT=_v()
_(tOT,ePT)
if(_oz(z,2,e,s,gg)){ePT.wxVkey=1
var bQT=_v()
_(ePT,bQT)
if(_oz(z,3,e,s,gg)){bQT.wxVkey=1
}
bQT.wxXCkey=1
}
else{ePT.wxVkey=2
}
ePT.wxXCkey=1
_(r,tOT)
return r
}
e_[x[98]]={f:m98,j:[],i:[],ti:[],ic:[]}
d_[x[99]]={}
var m99=function(e,s,r,gg){
var z=gz$gwx67_100()
var xST=_mz(z,'a',['bind:_init',0,'bind:close',1,'class',1,'closeable',2,'customClass',3,'customStyle',4,'data-t',5,'position',6,'round',7,'safeAreaInsetBottom',8,'show',9],[],e,s,gg)
var oTT=_v()
_(xST,oTT)
if(_oz(z,11,e,s,gg)){oTT.wxVkey=1
var fUT=_n('view')
_rz(z,fUT,'class',12,e,s,gg)
var cVT=_mz(z,'c',['bind:_init',13,'class',1],[],e,s,gg)
_(fUT,cVT)
var hWT=_mz(z,'b',['bind:_init',15,'goodsId',1,'rootKdtId',2],[],e,s,gg)
_(fUT,hWT)
_(oTT,fUT)
}
oTT.wxXCkey=1
oTT.wxXCkey=3
_(r,xST)
return r
}
e_[x[99]]={f:m99,j:[],i:[],ti:[],ic:[]}
d_[x[100]]={}
var m100=function(e,s,r,gg){
var z=gz$gwx67_101()
var cYT=_v()
_(r,cYT)
if(_oz(z,0,e,s,gg)){cYT.wxVkey=1
var oZT=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var a2T=_mz(z,'view',['bind:tap',3,'class',1,'data-t',2],[],e,s,gg)
var t3T=_mz(z,'a',['bind:_init',6,'class',1,'name',2,'size',3],[],e,s,gg)
_(a2T,t3T)
_(oZT,a2T)
var l1T=_v()
_(oZT,l1T)
if(_oz(z,10,e,s,gg)){l1T.wxVkey=1
var e4T=_n('view')
_rz(z,e4T,'class',11,e,s,gg)
var b5T=_v()
_(e4T,b5T)
if(_oz(z,12,e,s,gg)){b5T.wxVkey=1
var o6T=_mz(z,'swiper',['autoplay',13,'bind:_init',1,'bind:change',2,'circular',3,'class',4,'current',5,'data-t',6,'displayMultipleItems',7,'duration',8,'indicatorActiveColor',9,'indicatorColor',10,'indicatorDots',11,'interval',12,'vertical',13],[],e,s,gg)
var x7T=_v()
_(o6T,x7T)
var o8T=function(c0T,f9T,hAU,gg){
var cCU=_n('swiper-item')
_rz(z,cCU,'bind:_init',31,c0T,f9T,gg)
var oDU=_v()
_(cCU,oDU)
var lEU=function(tGU,aFU,eHU,gg){
var oJU=_mz(z,'b',['avatar',36,'bind:_init',1,'bind:touchMainBtn',2,'buyBtnText',3,'buyerName',4,'data-t',5,'num',6,'payTime',7,'position',8,'showBuyBtn',9,'showSwipe',10],[],tGU,aFU,gg)
_(eHU,oJU)
return eHU
}
oDU.wxXCkey=4
_2z(z,34,lEU,c0T,f9T,gg,oDU,'record','itemIndex','itemIndex')
_(hAU,cCU)
return hAU
}
x7T.wxXCkey=4
_2z(z,29,o8T,e,s,gg,x7T,'tradeRecordsSwipeItem','groupIndex','groupIndex')
_(b5T,o6T)
}
else{b5T.wxVkey=2
var xKU=_v()
_(b5T,xKU)
var oLU=function(cNU,fMU,hOU,gg){
var cQU=_mz(z,'b',['avatar',52,'bind:_init',1,'buyerName',2,'index',3,'num',4,'payTime',5,'showSwipe',6],[],cNU,fMU,gg)
_(hOU,cQU)
return hOU
}
xKU.wxXCkey=4
_2z(z,50,oLU,e,s,gg,xKU,'record','index','index')
}
b5T.wxXCkey=1
b5T.wxXCkey=3
b5T.wxXCkey=3
_(l1T,e4T)
}
var oRU=_mz(z,'c',['bind:_init',59,'bind:close',1,'data-t',2,'goodsBaseInfo',3,'shopBaseInfo',4,'show',5],[],e,s,gg)
_(oZT,oRU)
l1T.wxXCkey=1
l1T.wxXCkey=3
_(cYT,oZT)
}
cYT.wxXCkey=1
cYT.wxXCkey=3
return r
}
e_[x[100]]={f:m100,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/progress/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.json'] = {"component":true,"usingComponents":{"a":"./ump-benefit","b":"/@y/ppt/lib/user-authorize/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.json'] = {"component":true,"usingComponents":{"a":"/@y/ppt/lib/user-authorize/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/points-price/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/points-price/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/points-price/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/points-price/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/points-price/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.json'] = {"component":true,"usingComponents":{"a":"./components/SkuNavItem","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/progress/index","_":"../../../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.json'] = {"component":true,"usingComponents":{"a":"./NomalCountDown","b":"./StockCountDown","_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/common-popup/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/button/index.weapp","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/common-popup/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/common-popup/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/common-popup/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/common-popup/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.json'] = {"component":true,"usingComponents":{"a":"./../base","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.json'] = {"component":true,"usingComponents":{"a":"./../base","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.json'] = {"component":true,"usingComponents":{"a":"./components/text","b":"./components/view","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/danmaku/index.json'] = {"component":true,"usingComponents":{"a":"./danmaku-item/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/danmaku/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/danmaku/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/danmaku/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/notice-bar/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/@y-open/vt/dist/icon/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.json'] = {"component":true,"usingComponents":{"a":"/@y/dt/src/captain/item-card/index","b":"/@y/dt/src/captain/layout/layout","c":"/@y/dt/src/captain/layout/layout-item","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"./components/RowRecommendGoods","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/icon/index","c":"/@y-open/vt/dist/popup/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/@y-open/vt/dist/popup/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/count-down/index","b":"/@y-open/vt/dist/icon/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.json'] = {"component":true,"usingComponents":{"a":"./components/Countdown","b":"./components/Groupon","c":"./components/InSourcingFissionCoupon","d":"./components/ShareEncourage","e":"./components/LimitedSeckillPop","f":"./components/NewCustomerCouponPop","g":"./components/GroupBargin","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/faq/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/faq/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/goods-detail/faq/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/faq/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/goods-detail/faq/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/price-intro/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/price-intro/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/goods-detail/price-intro/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/goods-detail/price-intro/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/goods-detail/price-intro/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/group-block/date-item/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/group-block/date-item/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/group-block/date-item/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/group-block/date-item/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/group-block/date-item/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.json'] = {"component":true,"usingComponents":{"a":"./../date-item/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/group-block/service-category-block/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/button/index.weapp","c":"/@y-open/vt/dist/popup/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/group-block/service-category-block/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/group-block/service-category-block/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/group-block/service-category-block/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/group-block/service-category-block/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/image-block/screen-full/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/image-block/screen-full/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/image-block/screen-full/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/image-block/screen-full/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/image-block/screen-full/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/image-block/video-controls/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/packages/async-tee/@y-open/vt/dist/slider/index","c":"./../video-toggle/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/image-block/video-controls/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/image-block/video-controls/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/image-block/video-controls/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/image-block/video-controls/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/image-block/video-toggle/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/image-block/video-toggle/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/image-block/video-toggle/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/image-block/video-toggle/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/image-block/video-toggle/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/cell-group/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.json'] = {"component":true,"usingComponents":{"a":"./PromotionCard","b":"/@y-open/vt/dist/icon/index","c":"/vant/es/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/@y/ppt/lib/user-authorize/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"/@y-open/vt/dist/popup/index","c":"./components/PromotionCard","d":"./components/CashBackRule","e":"./components/EstimatePricePop","f":"./components/MeetReducePostage","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/Container.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"/packages/async-tee/@y-open/vt/dist/datetime-picker/index","c":"./components/SkuImage","d":"./components/SkuPrice","e":"./components/SkuRowWrap","f":"./components/SkuStepper","g":"./components/SkuStock","h":"./components/SkuMessage","i":"./components/SkuBirthday","j":"./components/SkuAction","_":"../../../../../../components/_/index"},"componentPlaceholder":{"b":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/Container.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/Container.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/Container.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/Container.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/DateTimeField.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/DateTimeField.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuAction.json'] = {"component":true,"usingComponents":{"a":"/@y/ppt/lib/user-authorize/index","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuAction.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/SkuAction.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuAction.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/SkuAction.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuBirthday.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","b":"./BirthdayRowItem","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuBirthday.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/SkuBirthday.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuBirthday.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/SkuBirthday.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuImage.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuImage.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/SkuImage.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuImage.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/SkuImage.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuMessage.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/icon/index","c":"/packages/async-tee/@y-open/vt/native/weapp/field/index/index","d":"./DateTimeField","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuMessage.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/SkuMessage.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuMessage.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/SkuMessage.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuPrice.json'] = {"component":true,"usingComponents":{"a":"./SkuTag","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuPrice.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/SkuPrice.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuPrice.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/SkuPrice.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRow.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRow.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/SkuRow.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRow.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/SkuRow.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRowItem.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRowItem.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/SkuRowItem.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRowItem.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/SkuRowItem.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.json'] = {"component":true,"usingComponents":{"a":"./SkuRow","b":"./SkuRowItem","_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuStepper.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/stepper/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuStepper.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/SkuStepper.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuStepper.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/SkuStepper.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuStock.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuStock.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/SkuStock.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuStock.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/SkuStock.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuTag.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/tag/index","_":"../../../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuTag.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/components/SkuTag.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/components/SkuTag.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/components/SkuTag.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.json'] = {"component":true,"usingComponents":{"a":"./price-calendar/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"./../date-calendar/index","_":"../../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.json'] = {"component":true,"usingComponents":{"a":"./Item","b":"./../../components/SkuRow","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.wxml' );
		__wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.wxml'] = [$gwx67, './packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.wxml'] = $gwx67( './packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.wxml' );
		__wxAppCode__['packages/goods-core/index.json'] = {"usingComponents":{"_":"../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/index.wxml'] = [$gwx67, './packages/goods-core/index.wxml'];else __wxAppCode__['packages/goods-core/index.wxml'] = $gwx67( './packages/goods-core/index.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/cell/index","b":"/@y-open/vt/dist/cell-group/index","c":"./ReviewTags","d":"./ReviewItemContent","e":"./ReviewItemHeader","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.json'] = {"component":true,"usingComponents":{"a":"./ReviewImgList","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.json'] = {"component":true,"usingComponents":{"a":"/packages/async-tee/@y-open/vt/dist/tag/index","b":"./Rate","_":"../../../../../components/_/index"},"componentPlaceholder":{"a":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.json'] = {"component":true,"usingComponents":{"a":"./../components/ReviewCell","b":"./../components/ReviewDetail","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.json'] = {"component":true,"usingComponents":{"a":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Main","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.json'] = {"component":true,"usingComponents":{"a":"./ActionItem","b":"/ext-tee-passport/extensions/user-authorize/widgets/rt/Main","c":"/packages/async-tee/@y-open/vt/dist/action-sheet/index","d":"/@y-open/vt/dist/icon/index","_":"../../../../../components/_/index"},"componentPlaceholder":{"c":"_"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"./SharePop","b":"./../components/poster-pop/index","c":"./../components/guide/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"./../shop-base-info/index","_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.json'] = {"component":true,"usingComponents":{"a":"./../widgets/shop-tags/rt/index","b":"./../components/shop-base-info/index","c":"./../components/multi-store-info/index","d":"./../components/operate-btn/index","e":"./../components/benefit-content/index","f":"./../components/old-shop-pop/index","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.json'] = {"component":true,"usingComponents":{"_":"../../../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/list/index","b":"./TradeRecordsItem","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.json'] = {"component":true,"usingComponents":{"_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/popup/index","b":"./PopList","c":"./PopHeader","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.wxml' );
		__wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.json'] = {"component":true,"usingComponents":{"a":"/@y-open/vt/dist/icon/index","b":"./../components/TradeRecordsItem","c":"./../components/TradeRecordsPop","_":"../../../../../components/_/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.wxml'] = [$gwx67, './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.wxml'];else __wxAppCode__['packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.wxml'] = $gwx67( './packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.wxml' );
	
	define("packages/goods-core/c.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";exports.ids=[12],exports.modules={"/ko+":function(t,e,i){i.d(e,"b",function(){return c}),i.d(e,"a",function(){return u});var a=i("Fcif"),r=i("gLTC");function n(t,e,i){var{v:a,kS:r}=t[i];return(a||[]).find(t=>t.id===e[r])}var s=!1;var o=!1;function c(t){var{activityType:e,multiSkuDecision:i,tree:a,list:c,isShowOldPrice:u,selected:l,selectValue:d,lastData:h,isInit:f,skuScene:p}=t,v=function(t,e,i){var a;if((null==t?void 0:t.length)<=1)return(null==(a=t[0])?void 0:a.kS)||"";var r=(t||[]).map(t=>t.kS).filter(t=>!e[t]),n=r.length;return n>1?"":1===n?r.pop():null==i?void 0:i.skuKeyStr}(a,l,d);if(null!=h&&h.finalRow&&v===(null==h?void 0:h.finalRow)&&null!=l&&l[v])return{noUpdate:!0};var{showPriceLabel:m,priceMap:g={}}=function(t){var{multiSkuDecision:e,isShowOldPrice:i,list:a,tree:n,finalRow:s,activityType:o,selected:c,isInit:u,skuScene:l}=t;if(!e.skuDifferentialPrice||!s)return{showPriceLabel:!1};var d={},h=Object.keys(c).filter(t=>t!==s);a.forEach(t=>{h.every(e=>!c[e]||+c[e]==+t[e])&&(d[t[s]]=i?t.oldPrice:t.price)});var f=Object.keys(d),p=n.filter(t=>t.kS===s);return f.length<(null==p?void 0:p.length)&&p.filter(t=>f.indexOf(""+t.id)<0).forEach(t=>{var e=a.find(e=>+e[s]==+t.id);d[t.id]=i?e.oldPrice:e.price}),new Set(Object.values(d)).size>1?(Object(r.e)({is_default:u,show_floor:s,sku_type:l}),{showPriceLabel:!0,priceMap:d}):{showPriceLabel:!1}}({multiSkuDecision:i,tree:a,list:c,isShowOldPrice:u,finalRow:v,activityType:e,selected:l,isInit:f,skuScene:p});return{finalRow:v,showPriceLabel:m,showStockLabel:function(t){var{tree:e,multiSkuDecision:i,selected:a,skuScene:c}=t,u=!1,{stockHotSku:l}=i;if(l&&!s){var d=e.length-1;u=e.slice(0,d).every(t=>a[t.kS]===l[t.kS]),n(e,l,d)&&(u&&!o&&Object(r.f)({is_default:1},c),o=u)}return u}({tree:a,multiSkuDecision:i,selected:l,skuScene:p}),priceMap:g}}function u(t){var{activityType:e,multiSkuDecision:i,tree:o,list:u,isShowOldPrice:l,selected:d,selectValue:h,lastData:f,skuScene:p}=t,v=c({activityType:e,multiSkuDecision:i,tree:o,list:u,isShowOldPrice:l,selected:d,selectValue:h,lastData:f,isInit:!0,skuScene:p}),m=function(t,e,i){void 0===t&&(t=[]);var{hotSku:a,stockHotSku:o}=e,c="",u=!1;return a&&(c=t[0].kS),o&&(u=1===t.length||t.every(t=>{var e;return(null==(e=t.v)?void 0:e.length)<=1}),n(t,o,t.length-1)&&u&&(Object(r.f)({is_default:0},i),s=u)),{hotRow:c,showStockLabel:u}}(o,i,p);return Object(a.a)({},v,m)}},"3Hzb":function(t,e,i){i.d(e,"a",function(){return r});var a=i("ZLeP");function r(t){if(!Array.isArray(t))return[];for(var e=function(t){return t.extra||(t.extra={}),t.extra.emotion=a.b[~~(Math.random()*a.b.length)],t},i=[],r=0;r<t.length;){var n=i.shift();if(r===n||0===r){var s=t[r];s.type!==a.a.ViewAction&&e(s)}if(i.length>0)r++;else{r+=3;var o=Math.ceil(2*Math.random());i=new Array(o).fill(0).map((t,e)=>r+e)}}return t}},"7NcC":function(t,e,i){i.d(e,"d",function(){return s}),i.d(e,"a",function(){return o}),i.d(e,"b",function(){return c}),i.d(e,"c",function(){return u});var a="https://img01.yzcdn.cn/upload_files/2023/",r=a+"08/31/",n=a+"08/30/",s={VIP1:r+"FrDaRV3niuXKbrJzOxRV77I-UbgK.png",VIP2:r+"FiVmNQ72Mk60lO_RnoylvTy-jIiS.png",VIP3:r+"Fp9AyIJUKtF5tCuWAEMmbLw2n6yh.png",VIP4:r+"FtmUfGNDCL-XhDEAzJGKzDWNfHRb.png",VIP5:r+"FtrF-kH7NxDiS5wBdDPt93fyCmZR.png",VIP6:r+"Fuc9fnllOsQpvb3bRiGJIywLREXc.png",VIP7:r+"FuZntcT_xnxOf0uALUOAo-UuPj2P.png",VIP8:r+"FjzXJF3bysE-hIIzorOmAiFBlQVt.png",VIP9:r+"Fh09EJ2UlEM1zP0WaoeyGd4Hbeu9.png",VIP10:r+"FrM6R58X1SzPPHxUygYpA_Nysh2e.png",SVIP1:n+"FmIYswDWvZ8hG7m0HfI1dVE0UXVL.png",SVIP2:n+"FguzTy6P5tTL0mjcFNshGexcAfxH.png",SVIP3:n+"FiGjYW3Kc5c_KK3944HIWvdPXvE5.png",SVIP4:n+"FuAtkZI7aFkoaZu_cDlcuPYr11UG.png",SVIP5:n+"Fv6lKHzTq_4AFk7D98hMQPrhCxVo.png",SVIP6:n+"Fu8DaRszF73sxaskGBhVTjr-mK_D.png",SVIP7:n+"FnQ3xJhDKFvUIuceY3k4M9LE4y-9.png",SVIP8:n+"FifjanIWjOJ7nam1f-i5DD4RiTRI.png",SVIP9:n+"FrCz5eFKowK_aCb6MXgzHkarwYV9.png",SVIP10:n+"FuO7VKhe0cpfKxQWSl5KPY6BYnWV.png"},o="helpCut",c={Vip:1,Svip:2},u=a+"09/01/Fi31X8yPR8n34KUuvHKFOe7HPqke.png"},"7p7D":function(t,e,i){i.d(e,"a",function(){return r});var a=i("US/N"),r=t=>Object(a.default)({path:"/wscgoods/tee-app/goods-selling-point.json",data:t})},"8idp":function(t,e,i){i.d(e,"a",function(){return n});var a=i("Fcif"),r=i("Nvad"),n=t=>t.map(t=>"string"==typeof t?{text:t,isDefaultStyle:!0}:Object(a.a)({isDefaultStyle:!0},t,{text:Object(r.b)(t.text||t.name||"")}))},FSSn:function(t,e,i){i.d(e,"d",function(){return n}),i.d(e,"b",function(){return s}),i.d(e,"a",function(){return o}),i.d(e,"c",function(){return c});var a=i("Fcif"),r=i("US/N"),n=t=>Object(r.default)({path:"/wscgoods/poster/goods.json",data:t,withCredentials:!0}).then(t=>({imgUrl:t})),s=t=>Object(r.requestV2)({path:"/wscgoods/weapp-poster/goods.json",data:t,withCredentials:!0}),o=t=>Object(r.requestV2)({path:"/wscgoods/weapp/get-short-link.json",data:t,withCredentials:!0}),c=t=>Object(r.default)({path:"/wscgoods/poster/card/goods-v2",data:Object(a.a)({},t,{timestamp:+new Date}),withCredentials:!0})},GOJL:function(t,e,i){i.d(e,"b",function(){return r}),i.d(e,"a",function(){return n});var a=i("ONqW"),r=t=>{Object(a.a)().log({et:"view",ei:"new_user_coupon",en:"新人券模块曝光",params:{act_id:t}})},n=t=>{Object(a.a)().log({et:"view",ei:"click_new_user_coupon",en:"点击领券",params:{act_id:t}})}},Hb1V:function(t,e,i){i.d(e,"a",function(){return r}),i.d(e,"d",function(){return n}),i.d(e,"c",function(){return s}),i.d(e,"b",function(){return o});var a=i("3tyi");function r(t){var{goods:e,platform:i,price:a,shareData:r}=t}var n=(t,e,i)=>{if(!t||!e)return!1;var r=i?Object(a.a)(t,i):t,n=i?Object(a.a)(e,i):e;return Object.keys(r).length===Object.keys(n).length&&Object.keys(r).every(t=>r[t]===n[t])},s=(t,e)=>{if(t=(t=t.replace(/\/pages\//,"/packages/")).replace(/\/detail\//,"/share/"),!e)return t;var i=t.split("?");return i[0].replace(/\/share\/.*/,"/share/"+e)+(i[1]?"?"+i[1]:"")},o=["alias","umpAlias","umpType","activityId","activityType","offlineId","shareType"]},JEAk:function(t,e,i){i.d(e,"a",function(){return a});var a=["theme-warm","theme-hot","theme-cold"]},RIHA:function(t,e,i){i.d(e,"b",function(){return n}),i.d(e,"a",function(){return s});var a=1,r=2,n=t=>{var{preferentialType:e,description:i=""}=t,n="",s="";if(e===a){var o=i.match(/\d+(\.\d+)?\S*$/g);n=o?o[0]:"",s=i.replace(n,"")}else e===r&&(s=i.slice(0,1),n=i.slice(1));return{contentNormal:s,contentHighLight:n}},s=function(t){void 0===t&&(t={});var{activityAlias:e,preferentialType:i}=t;return{bizCode:3,bizSubCode:i===r?0:1,activityKey:e}}},S0oj:function(t,e,i){i.d(e,"a",function(){return a});var a={inheritAttrs:!1,mixins:[i("KrsW").b.externalClassesMixin(["custom-class"])],props:{bulletKey:{type:Number,default:0},isPlaying:{type:Boolean,default:!0},top:{type:Number,default:0},left:{type:Number,default:0},sourceData:{type:Object,default:()=>({})},maxTextLength:{type:Number,default:20}},computed:{emotionUrl(){var t;return null==(t=this.sourceData.extra)?void 0:t.emotion}},methods:{updateBullet(t){this.$emit("update",t)}}}},UfCC:function(t,e,i){i.d(e,"a",function(){return n});var a=i("US/N"),r=i("ONqW");function n(t){var{kdtId:e,activityId:i,activityAlias:n,shareTag:s}=t;return Object(r.a)().log({et:"custom",ei:"visit_share_activity",en:"被分享人登录访问",params:{activityId:i,kdtId:e,shareTag:s}}),Object(a.default)({path:"/wscgoods/activity-api/join-share-benefit.json",method:"POST",data:{activityAlias:n,kdtId:e,shareTag:s},withCredentials:!0})}},Wzyf:function(t,e,i){i.d(e,"a",function(){return u}),i.d(e,"b",function(){return l});var a=i("JijB"),r=i.n(a),n=i("w2Y9"),s=i.n(n),o=(i("9ZMt"),i("YeA1")),c=i("+66q"),u=t=>{var{key:e="",title:i="",desc:a="",endAt:n="",startAt:s="",matchIdentityType:o,activityLeadInMembershipInfo:u={}}=t,{goodsListV2:l=[]}=t,d="";if(s&&n)try{n=r()(n.replace(/[-.]/g,"/"),"YYYY.MM.DD"),d=(s=r()(s.replace(/[-.]/g,"/"),"YYYY.MM.DD"))+"-"+n}catch(t){}var h=i||"",f=i||"",p=null,v=!1;if(e===c.h.CASHBACK_PRO){var{cashbackEnd:m,cashbackMethod:g}=t;h="random"===g?"最高返"+m+"%":"返"+m+"%",p="showCashBackRule",v=!0,f=""}else if([c.h.PRESENT,c.h.MEET_SEND].includes(e)){var{presentOutList:y=[]}=t;a="";var b=y.length;y.forEach((t,e)=>{var{presentPrefix:i,presentSuffix:r,chosenPresentsNum:n}=t,s=n?i.concat("送"+n+"种赠品"):i,o="";-1!==s.indexOf("赠品")&&r?o+="、":o+="",a+=""+s+o+r+(e===b-1?"":"；")||""}),v=!0}else /secondHalfDiscount|bale|plusBuy|postage/i.test(e)&&(f="",v=!0);(o||0===o)&&(v=!0);return{disabled:!1,hasShowcase:!1,headValue:h,condition:"",title:a,valid:d,type:e,actionText:"",tag:f,eventName:p,hasExtraDesc:v,goodsList:l.slice(0,3),matchIdentityType:o,activityLeadInMembershipInfo:u}};function l(t,e){var i,{guideType:a,guideTargetAlias:r}=t,n="",c=getCurrentPages(),u=c[c.length-1]||{},l=u.route||"",d={guideType:"goods",kdt_id:e,redirectUrl:s.a.add(l,u.options)};1===a?n=s.a.add("https://h5.youzan.com/wscuser/levelcenter/fill?levelType=1",d):2===a?n=s.a.add("https://cashier.youzan.com/pay/wscuser_paylevel?alias="+r,d):3===a&&(n=s.a.add("https://h5.youzan.com/wscuser/scrm/benefitcard?card_alias="+r,d)),n=s.a.add("pages/common/webview-page/index",{url:n}),null==(i=Object(o.a)())||i.dmc.navigate(n)}},XV13:function(t,e,i){i.d(e,"a",function(){return o});var a=i("Fcif"),r={1:"comment-o"},n={1:"好评内容"},s={1:t=>{var e=t.tags.map(t=>"“"+t+"”").join("");return t.userCount+"人评价"+e}},o=t=>{var{tagType:e}=t;return Object(a.a)({icon:r[e],content:s[e](t),typeName:n[e]},t)}},"YXd/":function(t,e,i){e.a={props:{value:{type:Boolean,default:!1}},data(){return{showModal:this.value}},watch:{value(t){this.showModal=t},showModal(t){this.$emit("input",t)}},methods:{handleCloseModal(){this.showModal=!1,this.$emit("close")}}}},ZLeP:function(t,e,i){i.d(e,"a",function(){return a}),i.d(e,"b",function(){return o});var a,r=i("KEq0"),n=i.n(r);!function(t){t[t.BuyAction=0]="BuyAction",t[t.EvaluateAction=1]="EvaluateAction",t[t.EvaluateContent=2]="EvaluateContent",t[t.ViewAction=3]="ViewAction"}(a||(a={}));var s="https://img01.yzcdn.cn/upload_files",o=[s+"/2021/12/16/FulLhw12J84boO8MoJOP2lCG4pKd.gif",s+"/2021/12/16/FpIOFOVv8XIZO-sbA2qbiJAusISG.gif",s+"/2021/12/16/ForMaFV8rTIiUU5Z-0NDXNajBvC7.gif"].map(t=>n()(t,"!origin.webp"))},aury:function(t,e,i){i.d(e,"a",function(){return a});var a={[1]:"开通免费会员，立享专属优惠",[2]:"开通指定付费会员，立享专属优惠",[3]:"开通权益卡，立享专属优惠"}},bR0K:function(t,e,i){i.d(e,"a",function(){return r});var a=i("Fcif");function r(t){return t.map(t=>Object(a.a)({},t,{alias:t.alias,type:"simple",layout:"vertical",corner:"rect",align:"left",imgOpt:{src:t.imageUrl},titleOpt:{vMargin:0,hMargin:0,titleFontSize:14,titleFontWeight:500,titleExtraStyle:{height:"34px"},title:t.title,titleTags:t.showTags,bgColor:"transparent"},priceOpt:{price:(t.price/100).toFixed(2),tagGap:2,fontWeight:600,decimalFontWeight:600}}))}},bxK3:function(t,e,i){i.d(e,"a",function(){return r});function a(t,e){if(void 0===t&&(t=0),void 0===e&&(e=2),2===e)return t<=9?"0"+t:""+t;if(3===e){if(t<=9)return"00"+t;if(t<=99)return"0"+t}return""+t}function r(t){void 0===t&&(t=0);var e=t,i=Math.floor(e/864e5);e-=864e5*i;var r=Math.floor(e/36e5);e-=36e5*r;var n=Math.floor(e/6e4);e-=6e4*n;var s=Math.floor(e/1e3),o=e-1e3*s;return{days:i,hours:a(r),minutes:a(n),seconds:a(s),milliseconds:a(o,3),remainArr:[i,r,n,s,o]}}},bzce:function(t,e,i){i.d(e,"a",function(){return u}),i.d(e,"b",function(){return l});var a=i("Fcif"),r=i("KEq0"),n=i.n(r),s=(n()("public_files/d33b973450f089c4d3e820ec17ae1fdd.png","small"),{type:"copy",name:"小程序链接",desc:"分享到朋友圈",icon:n()("upload_files/2021/12/23/FqEcC8EgFgzLdVzyxsQE1UyVzqly.png","small")}),o={type:"poster",name:"生成海报",icon:n()("public_files/283714a55084094b31e331a11caa8b13.png","small")},c={type:"native",name:"分享给好友",icon:n()("public_files/a516f2ff09bb59f086dc2b6643b9472b.png","small")},u=[Object(a.a)({},c),s,o],l={baidumini:{name:"百度分享",icon:n()("public_files/58c5718e3497a9f49b7cc34c7978db2c.png","small"),desc:"需好友下载百度App"},ttapp:{name:"分享到抖音",icon:n()("public_files/71c7428fa11ca43c0a1da282acf781bc.png","small")},alipay:{name:"分享到支付宝",icon:n()("public_files/25f6dc47d89621f157a6acdffd4f7240.png","small")},qq:{name:"分享到QQ",icon:n()("public_files/bd382c10134762906254f0fac6cebda4.png","small")}};n()("upload_files/2022/04/06/FmIkakC8t49nzVEtM8pfW3UVfWVk.png","small")},c2Og:function(t,e,i){i.d(e,"a",function(){return r}),i.d(e,"b",function(){return n});var a=i("US/N");function r(t){var{kdtId:e,activityAlias:i}=t;return Object(a.default)({path:"/wscgoods/activity-api/get-share-tag.json",data:{activityAlias:i,kdtId:e}})}function n(t){var{seActivity:e,hasLogin:i,kdtId:a,alias:r}=t,n=i?"":"登录后",{rewardText:s,rewardName:o,rewardTimesLimitText:c,activityId:u,shareNum:l}=e;return{linkText:(c?c+",":"")+" 查看详情",preText:n+"分享"+l+"位好友可得",text:s,textStyle:"position: relative;top: 1px;font-size: 20px;color: #ee0a24;font-weight: 500;",subText:o,alignLeft:!0,iconProps:{size:"18px",color:"#DE373E",name:"https://b.yzcdn.cn/public_files/4be833507d5d019bc3fde956b2588392.png"},link:{pageName:"ShareEncourage",query:{kdtId:a,alias:r,activityId:u}},loggerParams:{share_benefit_id:u},hasLogin:i}}},dLlk:function(t,e,i){i.d(e,"a",function(){return r});var a=i("US/N");function r(t,e,i,r){return void 0===i&&(i=1),void 0===r&&(r=10),Object(a.requestUseCdn)({path:"/wscgoods/getItemTransactionRecords.json",data:{goodsId:t,rootKdtId:e||"",page:i,perpage:r},withCredentials:!0})}},eDYq:function(t,e,i){i.d(e,"a",function(){return n}),i.d(e,"b",function(){return s});for(var a=[],r=0;r<33;r++)a.push(r);var n={0:["每天送达","工作日送达","周末每天送达","隔天送达"],1:["","每周一","每周二","每周三","每周四","每周五","每周六","每周日"],2:a.map(t=>32===t?"每月最后一天":"每月"+t+"号")},s={0:"每天",1:"每周",2:"每月"}},fSjc:function(t,e,i){var a;i.d(e,"b",function(){return n}),i.d(e,"a",function(){return s}),function(t){t[t.AlgorithmBeautify=10]="AlgorithmBeautify",t[t.Cutting=20]="Cutting",t[t.Watermark=30]="Watermark"}(a||(a={}));var r=i("XKO5");function n(t,e,i,r){var n,s,o=t;t&&r&&null!=(n=r.ext)&&n.imageProcessEvents&&(o=function(t){if(t&&Array.isArray(t)){var e=!1,i=!1;return t.forEach(t=>{t===a.AlgorithmBeautify?e=!0:t===a.Watermark&&(i=!0)}),!(e&&!i)&&(!(!i||e)||!(!e||!i)||void 0)}}(null==(s=r.ext)?void 0:s.imageProcessEvents)?t:e);return o}function s(t){var e={};if(t){var{cardType:i,ext:a={}}=t;e.card_type=i;var n=function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];return e.map(t=>(t||[]).filter(t=>Object(r.b)(t)).join(",")).join("|")}(a.imageProcessEvents,a.imageProcessEventExs);n&&(e.img_ps=n)}return e}},gycV:function(t,e,i){i.d(e,"a",function(){return s});var a=i("q29p"),r=i.n(a);function n(t){return new Date(t.getFullYear(),t.getMonth(),t.getDate())}function s(t,e){void 0===e&&(e=new Date);var i=new Date(t),a=i.getTime();if(!a)return"";if(a>=n(e)){var s=e.getTime()-a;switch(!0){case s<0:return r()(i,"YYYY-MM-DD HH:mm:ss");case s<6e4:return"刚刚";case s<36e5:return Math.floor(s/6e4)+" 分钟前";default:return Math.floor(s/36e5)+" 小时前";}}return a>=new Date(n(e)-864e5)?"昨天":a>=function(t){return new Date(t.getFullYear(),0,1)}(e)?r()(i,"MM-DD HH:mm:ss"):r()(i,"YYYY-MM-DD HH:mm:ss")}},jBaK:function(t,e,i){i.d(e,"b",function(){return s}),i.d(e,"a",function(){return o}),i.d(e,"c",function(){return c});var a=i("Fcif"),r=i("lCVF"),n=i.n(r);function s(t,e){var{itemPreOrderModel:i}=e;if(null!=i&&i.day)for(var{monthDataList:a=[]}=t,r=0;r<a.length;r++)for(var{year:n,month:s}=a[r],{days:o}=a[r],c=0;c<o.length;c++){var u=o[c],{isEnable:l,date:d}=u;if(l){var h=i.time.split(":"),f=new Date(n,s-1,d-i.day,h[0],h[1],h[2]);new Date().getTime()>=f.getTime()&&(u.isEnable=0,u.header="",u.footer="")}}}function o(t,e){var i={months:[]};var r=t.nearlyFourMonthMinPriceMap,o=Object.keys(r);return i.months=[],i.monthDataList=o.map(e=>{var[s,o]=e.split("-"),c=r[e],[u,l]=function(e,i){for(var r,s,o=t.ecardPriceCalendarModelMap,c=new Date(e,i,0).getDate(),u=[],l=1/0,d=1;d<=c;d++){var h=o[e+"-"+i+"-"+(d>9?d:"0"+d)],f=(r=h.activityPrice,s=h.originPrice,void 0===r?s:r);n()(f)&&(l=f>l?l:f,f="¥"+n()(f));var p="";h.stockNum>0?p="余"+h.stockNum:0===h.stockNum&&(p="已售罄",h.isEnable=!1),u.push(Object(a.a)({},h,{date:d,activeHeader:h.stockNum<50,header:p,footer:f||"",id:h.stockDate}))}return[l,u]}(s,o);return i.months.push({name:+o,year:+s,price:c,label:-1===c?"已售罄":"¥"+n()(u)+"起"}),{year:s,month:o,days:l}}),i.monthDataList.sort((t,e)=>new Date(t.year,t.month)>new Date(e.year,e.month)?1:-1),s(i,e),i}function c(t,e){for(var i=new Date,a=i.getMonth(),r=i.getFullYear(),o="¥"+n()(t),c={months:[],monthDataList:[]},{months:u,monthDataList:l}=c,d=0;d<4;d++){var h=a+d+1,f=r;h>12&&(h-=12,f+=1);var p=new Date(f,h,0).getDate();u.push({name:h,year:f,price:o,label:o+"起"});var v=[];l.push({year:f,month:h,days:v});for(var m=1;m<=p;m++){var g=new Date(f,h-1,m,23,59,59)>=i;v.push({date:m,isEnable:g,footer:g?o:"",id:"m-"+f+"-"+h+"-"+m})}}return s(c,e),c}},kFjl:function(t,e,i){i.d(e,"a",function(){return o});var a=i("BANk"),r=(i("882d"),i("US/N"));function n(){}function s(t){var{file:e}=t,i=t.success||n,s=t.fail||n,o=t.progress||n;!function(t){var e=t.success||n,i=t.fail||n;Object(r.default)({path:"/wscshop/token/upload-image.json",withCredentials:!0}).then(t=>e(t.token)).catch(i)}({success(r){!function(t){var{file:e,imgFile:i,uploadToken:r,success:s,progress:o,fail:c}=t,u=Object(a.a)({url:"https://up.yzcdn.cn/",filePath:e,fileType:"image",fileName:"file",name:"file",formData:{token:r,"x:skip_save":1},success:t=>{try{t=JSON.parse(t.data)}catch(t){c({type:"yz:uploadFile",code:-99999,msg:"JSON解析错误"})}0==+t.code?s(t.data):c({type:"yz:uploadFile",code:t.code,msg:t.msg})},fail:t=>{c({type:"wx:uploadFile",code:-99999,msg:t.errMsg||t.errorMessage})}});o!==n&&u.onProgressUpdate(o)}({file:e,imgFile:t.imgFile,uploadToken:r,success:i,progress:o,fail:s})},fail(t){s(t)}})}function o(t){return s(t)}},"m0R/":function(t,e,i){i("US/N")},mC8k:function(t,e,i){i.d(e,"a",function(){return n});var a=i("ONqW"),r=()=>{};var n=function(t,e){var i;void 0===e&&(e={observeAll:!0}),i=t.createIntersectionObserver(e);var{observe:n}=i;return i.observe=function(t,e){return void 0===e&&(e=r),n.call(i,t,((t,e)=>function(i){Array.isArray(i)||(i=[i]),i=i.filter(t=>t.intersectionRatio>0);for(var{pushedLogList:r=[]}=e,n=[],s=0;s<i.length;s++){var o,c=i[s];o=c.dataset.viewlog,r.includes(o)||(n.push(c),r.push(o),o&&Object(a.a)().log(JSON.parse(o)))}e.pushedLogList=r,t(n)})(e,i))},i}},vGTa:function(t,e,i){i.d(e,"a",function(){return l});var a=i("Fcif");function r(t,e){return void 0===t&&(t=1),void 0===e&&(e=1e4),t+Math.floor((e-t)*Math.random())}class n{constructor(t){var{key:e=r(),track:i,width:a=0,top:n=0,left:s=9999,startTime:o=0,seen:c=!1,data:u}=t;this.track=i,this.key=e,this.width=a,this.top=n,this.left=s,this.nextKey=void 0,this.startTime=o,this.runtime=0,this.seen=c,this.data=u}set(t){Object.assign(this,Object(a.a)({},t))}setNext(t){this.nextKey=t}hasNext(){return!!this.nextKey}getData(){return{key:this.key,top:this.top,left:this.left,data:this.data}}}class s{constructor(t){this.delay=t,this.timerId=void 0}add(t){clearTimeout(this.timerId),this.timerId=setTimeout(t,this.delay)}clear(){clearTimeout(this.timerId),this.timerId=void 0}exists(){return!!this.timerId}}var o={offsetH:8,offsetV:8,bulletHeight:32,infinite:!1,loop:!1,speed:14,onUpdate:()=>{},onPlayChange:()=>{},onBulletView:()=>{}},c=0,u=1;class l{constructor(t){this.setOptions(t),this.cursor=-1,this.dataSet=[],this.bullets=[],this.isPlaying=!1,this.lastIsPlaying=!1,this.initialized=!1,this.__TRACK_TOP_MAP={},this.__BULLET_META_CACHE={};var e=2*this.options.speed;this.__walkTimer=new s(e),this.__restartTimer=new s(5e3)}setOptions(t){return this.options=Object(a.a)({},o,t),this.options}init(t){var{dataSet:e=[],viewWidth:i=0}=t;if(!this.initialized){if(!Array.isArray(e))throw new Error("[Danmaku] Dataset can't be empty.");this.dataSet=e,this.viewWidth=i;var{offsetV:a,bulletHeight:r}=this.options;this.__TRACK_TOP_MAP={[c]:0,[u]:a+r},this.resetBullets(),this.initialized=!0}}play(){if(!(this.isPlaying||this.dataSet.length<=0)){var t=()=>{if(this.__restartTimer.clear(),-1===this.cursor){if(this.bullets.push(this.prepareNextBullet(c),this.prepareNextBullet(u)),-1===this.cursor)return;return this.walkBullets(),this.emitPlayChange(!0),void this.__walkTimer.add(t)}if(this.bullets.length<=0)return this.resetBullets(),this.emitPlayChange(!1),void(this.options.loop&&this.__restartTimer.add(t));this.walkBullets(),this.__walkTimer.exists()||this.emitPlayChange(!0),this.__walkTimer.add(t)};setTimeout(t,0)}}pause(){this.clearTimers(),this.emitPlayChange(!1)}stop(){this.clearTimers(),this.resetBullets(),this.emitPlayChange(!1)}resume(){this.lastIsPlaying&&this.play()}refresh(t){var{viewWidth:e}=void 0===t?{}:t;this.viewWidth=e||this.viewWidth,this.emitUpdate()}destroy(){this.stop(),this.initialized=!1}clearTimers(){this.__walkTimer.clear(),this.__restartTimer.clear()}resetBullets(){this.bullets.splice(0,this.bullets.length),this.__BULLET_META_CACHE={},this.cursor=-1,this.emitUpdate()}createBullet(t,e){return new n({track:e,top:this.__TRACK_TOP_MAP[e],left:0,data:this.dataSet[t]})}prepareNextBullet(t){if(this.cursor>=this.dataSet.length-1){if(!this.options.infinite)return null;this.cursor=-1}return this.cursor+=1,this.createBullet(this.cursor,t)}updateBullet(t,e){this.__BULLET_META_CACHE[e]=Object(a.a)({},this.__BULLET_META_CACHE[e],t)}restoreBulletsTime(t){var e=Date.now();this.bullets.forEach(i=>{var{runtime:a}=i;if(!t){var r=i.startTime||e;a+=e-r}i.set({runtime:a,startTime:0})})}walkBullets(){for(var{offsetH:t,speed:e}=this.options,i=[],r=[],n=!1,s=Date.now(),o=0;o<this.bullets.length;o++){var c=this.bullets[o],{width:u,startTime:l}=c;u||(({width:u}=this.__BULLET_META_CACHE[c.key]||{}),u&&c.set({width:u})),l||(l=s,c.set({startTime:l}),n=!0);var d=Math.floor((c.runtime+s-l)/e);if(u>0){if(d>u+c.left+t+this.viewWidth+this.viewWidth){n=!0;continue}if(d>=0&&!c.hasNext()){var h=this.prepareNextBullet(c.track);if(h){var f=c.left+u+t;h.set({left:f,runtime:-(f-c.left)*e}),r.push(h),c.setNext(h.key),n=!0}}}!c.seen&&d>=10&&(c.set({seen:!0}),this.emit("onBulletView",Object(a.a)({},c.getData(),{index:o}))),i.push(c)}this.bullets=i.concat(r),n&&this.emitUpdate()}emit(t,e){return Promise.resolve().then(()=>{var i,a;return null==(i=(a=this.options)[t])?void 0:i.call(a,e)})}emitUpdate(){var t=this.bullets.map(t=>t.getData());this.emit("onUpdate",t)}emitPlayChange(t){var e=this.isPlaying;this.lastIsPlaying=e,this.isPlaying=t,this.restoreBulletsTime(t),t!==e&&this.emit("onPlayChange",t)}}},"xJ+J":function(t,e,i){i.d(e,"a",function(){return s}),i.d(e,"b",function(){return o});var a={meetReduce:"满减",meetSend:"实付满赠",present:"赠品",postage:"包邮",cashBack:"返现",cashbackPro:"返现",tuanCashBack:"团购返现",packageBuy:"优惠套餐",bale:"打包一口价",plusBuy:"加价购",supplierMeetReduce:"供货商满减",secondHalfDiscount:"第二件半价"},r=t=>JSON.stringify(t),n=(t,e,i)=>({coupon_name:t.title,discounted_price:t.headValue+t.unit,coupon_conditions:t.condition,index:e+1,source:i,component:"promotion_panel"}),s=(t,e,i)=>{var a=n(t,e,i);return{viewLog:r({et:"view",ei:"coupon_view",en:"优惠券曝光",params:a}),clickLog:{et:"click",ei:"coupon_click",en:"优惠券点击",params:a}}},o=(t,e,i)=>{var n=((t,e,i)=>({promotions_conditions:t.title,promotions_name:t.headValue,promotions_type:a[t.type]||t.type,index:e+1,source:i,component:"promotion_panel"}))(t,e,i);return{viewLog:r({et:"view",ei:"promotions_view",en:"促销活动曝光",params:n}),clickLog:{et:"click",ei:"promotio_click",en:"促销活动点击",params:n}}}},zGtj:function(t,e,i){i.d(e,"a",function(){return a});var a={INIT:0,FLAGSHIP:1,EXCLUSIVE:2,CHAIN:3,BOUTIQUE:4,SHOPPING:5,REJECT:99}}}; 
 			}); 
		__wxRoute = 'packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.js';	define("packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("b1uX",Object.assign({},require("~/v.js").modules,{b1uX:function(t,e,i){i.r(e);var r=i("q29p"),o=i.n(r),u=i("NHEX"),s=i.n(u),a={props:{opt:{type:Object,default:()=>({})}},data:()=>({}),computed:{themeVars(){var t;return(null==(t=this.opt)?void 0:t.themeVars)||""},theme(){var t;return(null==(t=this.opt)?void 0:t.theme)||{}},isWaitSold(){var t;return Boolean(null==(t=this.opt)?void 0:t.goodsActivity.waitToSold)},isProductLaunch:()=>!0,title(){return this.isWaitSold?"[预约中] 预约后商品将加入购物车，及时抢购哦":"[抢购中] 商品火热开售中，尽快加购下单哦"},desc(){var t,e;if(this.isProductLaunch){var i=s()(null==(t=this.opt)?void 0:t.goodsActivity,"waitToSold.startSoldTime"),{endTime:r}=null==(e=this.opt)?void 0:e.umpActivity.productLaunch;return"抢购时间："+o()(i,"YYYY.MM.DD HH:mm:ss")+" 至 "+o()(r,"YYYY.MM.DD HH:mm:ss")}}},created(){},ud:!0},d=i("9ZMt");e.default=d.default.component(a)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/activity-block/goods-new-product-launch/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.js';	define("packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("2meh",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{"2meh":function(t,e,a){a.r(e);var i=a("Fcif"),n=a("US/N"),s=a("9ZMt"),c=a("RIHA"),o=a("ONqW"),r={name:"FansBenefitBlock",props:{iconUrl:String,opt:{type:Object,default:()=>({})}},data:()=>({wecomFansBenefit:null,fansStaticData:{iconText:"店铺粉丝",actionText:"成为粉丝",identityText:"你已成为公众号粉丝"},wecomFansStaticData:{iconText:"加好友",actionText:"加好友",identityText:"你已添加好友"}}),computed:{benefitStatic(){return this.opt.wecomFansBenefit?this.wecomFansStaticData:this.fansStaticData},benefitData(){var{wecomFansBenefit:t,fansBenefit:e}=this.opt,a=t||e;return a?Object(i.a)({isFans:a.isFans},Object(c.b)(a)):null}},methods:{becomeFans(){if(this.opt.wecomFansBenefit)this.becomeWecomFriends();else{var t=this.$getPageQuery();this.$emit("follow",{extraData:Object(i.a)({},Object(c.a)(this.opt.fansBenefit)),feature:Object(i.a)({},t,{goodsAlias:this.opt.alias})})}},becomeWecomFriends(){var t;null==(t=Object(o.a)())||t.log({et:"click",ei:"gadd_click",en:"商品详情腰封企微加好友按钮点击"});var{wecomFansBenefit:{contactWay:e},alias:a,kdtId:i}=this.opt;if(e)return this.$emit("wecomBenefit",e),Object(n.default)({path:"/wscgoods/record-good-to-wecom.json",withCredentials:!0,data:{alias:a,kdtId:i}})}},ud:!0};e.default=s.default.component(r)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.js';	define("packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("jT+a",Object.assign({},require("~/v.js").modules,{"jT+a":function(e,t,i){i.r(t);var r={name:"UmpBenefit",props:{benefitData:Object,iconText:String,actionText:String,identityText:String},methods:{become(){this.$emit("become")}},ud:!0},n=i("9ZMt");t.default=n.default.component(r)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/goods-fans-benefit-block/ump-benefit.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.js';	define("packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+HlD",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{"+HlD":function(t,e,o){o.r(e);var u=o("US/N"),n=o("AGZf"),s=o("GOJL"),c={name:"NewCustomerCoupon",props:{opt:{type:Object,default:()=>({})}},data:()=>({showContent:!0}),computed:{isYuanUnit(){return"元"===this.opt.unit},showDecimal(){return this.opt.value.includes(".")},couponPriceDecimal(){return this.opt.value.split(".")}},watch:{showNewCustomerCoupon(t){var e,{coupon:o={}}=this.umpActivity,{couponPreferenceModels:u=[]}=o;t&&Object(s.b)(null==(e=u[0])?void 0:e.id)}},methods:{handleCouponClick(){this.showContent=!1,Object(s.a)(this.opt.couponId),Object(u.default)({path:"/wscump/new-customer/send.json",data:{activityId:this.opt.couponId}}).then(t=>{null!=t&&t.activityId?Object(n.a)("领取成功"):Object(n.a)(t.msg||"领取失败")}).catch(t=>{Object(n.a)(t.msg||"领取失败")})}},ud:!0},i=o("9ZMt");e.default=i.default.component(c)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/goods-new-customer-coupon-block/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/guide-promote/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.js';	define("packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("1u8j",Object.assign({},require("~/v.js").modules,{"1u8j":function(r,e,u){u.r(e);var t={props:{profit:{type:Number,default:0}},ud:!0},s=u("9ZMt");e.default=s.default.component(t)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/guide-promote/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/points-price/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/points-price/index.js';	define("packages/goods-core/@y/gc/components/base-info-block/points-price/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ciMZ",Object.assign({},require("~/v.js").modules,{ciMZ:function(e,r,t){t.r(r);var u={props:{priceInfo:{type:Object,default:()=>({})}},ud:!0},c=t("9ZMt");r.default=c.default.component(u)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/points-price/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/presale-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.js';	define("packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ApUY",Object.assign({},require("~/v.js").modules,{ApUY:function(e,t,r){r.r(t);var u={props:{opt:{type:Object,default:()=>({})},themeTag:{type:Object,default:()=>({})}},computed:{timeStr(){var e,{shipTimeStr:t="",endTimeStr:r=""}=(null==(e=this.opt)?void 0:e.presale)||{};return""+r+(r?"，":"")+t}},ud:!0},p=r("9ZMt");t.default=p.default.component(u)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/presale-bar/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.js';	define("packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("TEIk",Object.assign({},require("~/v.js").modules,{TEIk:function(e,t,r){r.r(t);var u={name:"SkuNavItem",props:{url:String,isActive:{type:Boolean,default:!1}},methods:{handleSelectSkuNav(){this.$emit("click")}},ud:!0},a=r("9ZMt");t.default=a.default.component(u)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/components/SkuNavItem.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.js';	define("packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+NEW",Object.assign({},require("~/v.js").modules,{"+NEW":function(t,e,u){u.r(e);var r=u("Fcif"),s=u("KEq0"),i=u.n(s),a={name:"SkuNav",props:{opt:{type:Object,default:()=>({})}},computed:{skuPictures(){return this.opt.skuPictures},showSkuPictures(){return this.skuPictures.map(t=>Object(r.a)({},t,{url:i()(t.url,"small")}))}},methods:{selectSkuNav(t){this.$emit("update",t)}},ud:!0},c=u("9ZMt");e.default=c.default.component(a)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/sku-nav-block/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.js';	define("packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("85rM",Object.assign({},require("~/v.js").modules,{"85rM":function(r,e,u){u.r(e);var t=u("9ZMt");e.default=t.default.component({name:"EnjoyBuy",ud:!0})}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/title-block/enjoy-buy/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/title-block/period/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.js';	define("packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("v6/3",Object.assign({},require("~/v.js").modules,{"v6/3":function(e,r,t){t.r(r);var u={name:"Period",props:{themeTag:{type:Object,default:()=>({})}},ud:!0},a=t("9ZMt");r.default=a.default.component(u)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/title-block/period/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.js';	define("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+nuS",Object.assign({},require("~/v.js").modules,{"+nuS":function(t,r,i){i.r(r);var e={props:{goodsActivity:Object,activity:Object},computed:{showProductLaunch(){return"productLaunch"===this.activity.type&&this.activity.reservationNum&&this.goodsActivity.waitToSold},formatNum(){var t=this.activity.reservationNum||0;return t<=999?t:t<=9999?"999+":Math.floor(t/1e4)+"w+"}},ud:!0},o=i("9ZMt");r.default=o.default.component(e)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/product/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.js';	define("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7Fer",Object.assign({},require("~/v.js").modules,{"7Fer":function(o,e,n){n.r(e);var r={name:"NomalCountDown",props:{remainObj:Object,countDownForced:Boolean,showCountDownTime:Boolean,showMilliseconds:Boolean},ud:!0},t=n("9ZMt");e.default=t.default.component(r)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/NomalCountDown.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.js';	define("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ltG6",Object.assign({},require("~/v.js").modules,{ltG6:function(t,e,r){r.r(e);var i={name:"StockCountDown",props:{remainObj:Object,activity:Object},computed:{countDownText(){var{remainDesc:t,day:e,hour:r,minute:i,second:n,milliseconds:o}=this.remainObj;return t+" "+(e?e+"天":"")+" "+r+":"+i+":"+n+"."+o},remainNum(){var t,e;return(null==(t=this.activity)||null==(e=t.spuStock)?void 0:e.stockNum)||0},totalStock(){var t,e;return(null==(t=this.activity)||null==(e=t.spuStock)?void 0:e.totalActivityStockNum)||0},percentage(){return this.totalStock?this.remainNum/this.totalStock*100:0}},ud:!0},n=r("9ZMt");e.default=n.default.component(i)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/StockCountDown.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.js';	define("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("c3UR",Object.assign({},require("~/v.js").modules,{c3UR:function(t,i,e){e.r(i);var n=e("Fcif"),a=e("DXqK"),s=e("+66q"),o=e("YeA1"),c=t=>!!t&&Object.keys(t).length>0,r={name:"ActivityCountDown",props:{goodsActivity:Object,umpPriceInfo:Object,activity:Object,sku:Object,alias:String,showCountDownTime:Boolean,showStockCountDown:Boolean},data(){var{activity:t,goodsActivity:i,umpPriceInfo:e}=this,n=t.nextCountdownEndTime||0,a=+t.current||+Date.now(),s=+Date.now(),o=this.getRemainObj({activity:t,goodsActivity:i,umpPriceInfo:e,currentTime:a,clientNowTime:s,nextCountdownEndTime:n});return{remainObj:o,nextCountdownEndTime:n,currentTime:a,clientNowTime:s,showMilliseconds:0==+o.hour&&!o.day}},watch:{activity(t){t&&c(this.activity)&&!this.activity.isEnd&&(this.nextCountdownEndTime=t.nextCountdownEndTime||0,this.timeRunner())},goodsActivity(t){t&&c(this.activity)&&!this.activity.isEnd&&this.timeRunner()}},created(){this.init()},destroyed(){this.hasDetached=!0,clearTimeout(this.tid),this.tid=null},methods:{init(){this.tid=null,c(this.activity)&&!this.activity.isEnd&&(this.nextCountdownEndTime=this.activity.nextCountdownEndTime||0,this.currentTime=+this.activity.current||+Date.now(),this.clientNowTime=+Date.now(),this.timeRunner())},handleAuctionPriceUpdate(){this.$emit("auctioin-price-update",{umpPriceInfo:this.umpPriceInfo,activity:this.activity})},getRemainObj(t){var{activity:i,goodsActivity:e,umpPriceInfo:o,currentTime:c,clientNowTime:r,nextCountdownEndTime:d}=t,{endTimeAt:u,type:h,countDownDesc:m=""}=i,v=c-r,y=Date.now(),l=u-(y+v),T="";if(h===s.a.HELP_DEPOSIT_EXPANSION){var{joinActivityStatus:w}=i,{preSaleEnd:E,preSaleStart:O,balanceDueStart:A}=e.presale,P=w===s.d.HELPING,p=w===s.d.NOT_PARTICIPATE&&E>y&&O<y;w===s.d.HELPING&&A<y||w===s.d.BALANCE_PAYMENT?T="距支付尾款结束还剩":P?T="距支付尾款开始还剩":p?(T="距定金支付截止还剩",l=E-y):T=m}else T=l>864e5?m.replace("仅剩","还剩"):m;if(h===s.a.AUCTION){var{endAt:D}=i;((t,i)=>{var{endPrice:e}=t,{minPrice:n}=i;return n<=e})(i,o)?(T="距结束还剩",l=D-y):(T="距下次降价",l=d-y)}h===s.a.PRODUCT_LAUNCH&&(T=e.waitToSold?"距预约结束仅剩":"火热开售中");var C=Object(a.c)(l).strData;return Object(n.a)({},C,{remain:l,remainDesc:T,day:+C.day,milliseconds:"0"+C.hundredMilliseconds})},timeRunner(){var{type:t}=this.activity;if(t!==s.a.HELP_DEPOSIT_EXPANSION||this.goodsActivity.presale){clearTimeout(this.tid);var i=this.getRemainObj({activity:this.activity,goodsActivity:this.goodsActivity,umpPriceInfo:this.umpPriceInfo,currentTime:this.currentTime,clientNowTime:this.clientNowTime,nextCountdownEndTime:this.nextCountdownEndTime});if(this.remainObj=i,this.showMilliseconds=0==+i.hour&&!i.day,i.remain<=0){(()=>{if(this.activity.isStarted&&(this.activity.isEnd=!0),t!==s.a.AUCTION||"SOLD_OUT"!==this.activity.status){var i=this.$getPageQuery();Object(o.a)().dmc.navigate("GoodsDetail",Object(n.a)({alias:this.alias},i))}})()}else{var e=i.day?500:50;this.tid=setTimeout(this.timeRunner.bind(this),e)}}}}},d=e("9ZMt");i.default=d.default.component(r)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/base-info-block/ump/goods-activity-banner-block/status/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/common-popup/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/common-popup/index.js';	define("packages/goods-core/@y/gc/components/common-popup/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("LlOG",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{LlOG:function(e,t,r){r.r(t);var n={name:"CommonPop",mixins:[r("YXd/").a],props:{button:{type:String,default:""},title:String,nested:Boolean,styles:{type:String,default:""},closeIcon:{type:String,default:"arrow-left"}},ud:!0},o=r("9ZMt");t.default=o.default.component(n)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/common-popup/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/danmaku/danmaku-item/base';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.js';	define("packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/mg8",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{"/mg8":function(t,e,i){i.r(e);var s={name:"DanmakuBaseItem",mixins:[i("S0oj").a],props:{useContentSlot:{type:Boolean,default:!1},offsetWidth:{type:Number,default:0}},computed:{selectorId(){return"danmaku_item_"+this.bulletKey}},mounted(){var t=this.$watch("isPlaying",()=>{this.update().then(()=>{t(),t=null}).catch(()=>{})},{immediate:!0})},methods:{update(){return this.$_isUpdating?Promise.reject(0):(this.$_isUpdating=!0,this.getRect().then(t=>{var{width:e}=t;return this.updateBullet({key:this.bulletKey,bullet:{width:e}}),this.$_isUpdating=!1,!0}).catch(t=>{throw this.$_isUpdating=!1,t}))},getRect(){return new Promise((t,e)=>{setTimeout(()=>{this.createSelectorQuery().select("#"+this.selectorId).boundingClientRect(i=>{var s=null==i?void 0:i.width;s?t(s):e(0)}).exec()},140)}).then(t=>({width:t+this.offsetWidth}))}},ud:!0},r=i("9ZMt");e.default=r.default.component(s)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/danmaku/danmaku-item/base.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.js';	define("packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("oJS5",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{oJS5:function(e,r,u){u.r(r);var t={name:"DanmakuTextItem",mixins:[u("S0oj").a],ud:!0},a=u("9ZMt");r.default=a.default.component(t)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/text.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.js';	define("packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("GZ0h",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{GZ0h:function(e,r,u){u.r(r);var a={name:"DanmakuViewItem",mixins:[u("S0oj").a],ud:!0},i=u("9ZMt");r.default=i.default.component(a)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/danmaku/danmaku-item/components/view.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/danmaku/danmaku-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.js';	define("packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("NvtD",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{NvtD:function(e,t,a){a.r(t);var r=a("Fcif"),u=a("S0oj"),s=a("JEAk"),n=a("ZLeP"),i={name:"DanmakuItem",mixins:[u.a],data:()=>Object(r.a)({},n.a),computed:{type(){return this.sourceData.type},themeClass:()=>s.a[~~(Math.random()*s.a.length)]},ud:!0},m=a("9ZMt");t.default=m.default.component(i)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/danmaku/danmaku-item/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/danmaku/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/danmaku/index.js';	define("packages/goods-core/@y/gc/components/danmaku/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9JKj",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{"9JKj":function(t,e,i){i.r(e);var a=i("Fcif"),n=i("MLLI"),s=i("KrsW"),o=i("ONqW"),u=i("vGTa"),l=i("3Hzb"),r=i("ZLeP"),d=(i("m0R/"),function(t){void 0===t&&(t=[]);var e={[r.a.BuyAction]:"buy_action_count",[r.a.EvaluateAction]:"evaluate_action_count",[r.a.EvaluateContent]:"evaluate_content_count",[r.a.ViewAction]:"view_action_count"},i=t.reduce((t,i)=>{var{type:a}=i;return t[e[a]]=(t[e[a]]||0)+1,t},{});return Object(a.a)({},i,{total_count:t.length})}),h={name:"Danmaku",mixins:[s.b.externalClassesMixin(["custom-class"])],props:{source:{type:Array,required:!0,default:()=>[]},visible:{type:Boolean,default:!0},offsetTop:{type:Number,default:0},customClass:{type:String},minCount:{type:Number,default:6},maxTextLength:{type:Number,default:20},textProp:{type:String,default:"content"},autoPlay:{type:Boolean,default:!0},opt:{type:Object,default:()=>({})}},data:()=>({bullets:[],initializing:!1,initialized:!1,isPlaying:!1,dataSetCount:0}),computed:{innerStyle(){var t=200*this.dataSetCount+1e4;return["margin-top: "+this.offsetTop+"px","opacity: "+(this.visible?1:0),"--danmaku-distance: -"+t+"px","--danmaku-duration: "+14*t+"ms"].join(";")}},watch:{visible(t){t?this.resume():this.pause()},source:{handler(t){t.length>=this.minCount&&(this.$emit("source",t),this.init())},immediate:!0}},$_danmakuManager:null,destroyed(){this.destroy()},methods:{resolveSource:t=>Promise.resolve().then(()=>"function"==typeof t?t():t||[]),init(){this.initialized||this.initializing||(this.initializing=!0,this.resolveSource(this.source).then(t=>{if(t.length<this.minCount)this.initializing=!1;else{var e=new u.a({onUpdate:this.updateBullets,onPlayChange:this.onPlayChange,onBulletView:this.onBulletView}),i=Object(l.a)(t);e.init({dataSet:i,viewWidth:this.getViewWidth()}),this.$_danmakuManager=e,this.initialized=!0,this.initializing=!1,this.dataSetCount=i.length,this.$emit("init",{dataSet:i});var{goodsId:n}=this.opt;Object(o.a)().log({et:"custom",ei:"goods_danmaku_info",en:"商品弹幕信息",pt:"g",pi:this.opt.goodsId,params:Object(a.a)({},d(i),{goodsId:this.opt.goodsId})})}}).then(()=>{this.autoPlay&&this.play()}).catch(t=>{this.initializing=!1}))},play(){var t;null==(t=this.$_danmakuManager)||t.play()},pause(){var t;null==(t=this.$_danmakuManager)||t.pause()},stop(){var t;null==(t=this.$_danmakuManager)||t.stop()},resume(){var t;null==(t=this.$_danmakuManager)||t.resume()},refresh(){var t;null==(t=this.$_danmakuManager)||t.refresh({viewWidth:this.getViewWidth()})},destroy(){var t;null==(t=this.$_danmakuManager)||t.destroy(),this.$_danmakuManager=null},getViewWidth(){for(var t,e,i=null==(t=this.$refs.danmaku)?void 0:t.$el;i;){var a;if(null!=(a=i)&&a.clientWidth)break;i=i.parentNode}return(null==(e=i)?void 0:e.clientWidth)||Object(n.b)().windowWidth},updateBullet(t){var e;void 0===t&&(t={}),null==(e=this.$_danmakuManager)||e.updateBullet(t.bullet,t.key)},updateBullets(t){this.bullets.splice(0,this.bullets.length,...t)},onPlayChange(t){this.isPlaying=t,this.$emit("play-change",t)},onBulletView(t){var{data:e}=t,{type:i,extra:a={}}=e,{goodsId:n,isVideoCurrent:s,isFullscreen:u}=this.opt,l=!!a.emotion;this.$_hasDanmakuFirstViewed||(Object(o.a)().log({et:"view",ei:"goods_danmaku_view",en:"商品弹幕曝光",pt:"g",pi:n,params:{goodsId:n,type:i,container:s?"video":"img",fullscreen:Number(u),has_emotion:Number(l)}}),Object(o.a)().log({et:"view",ei:"goods_danmaku_first_view",en:"第一条弹幕曝光",pt:"g",pi:n,params:{goodsId:n,type:i,container:s?"video":"img",fullscreen:Number(u)}}),this.$_hasDanmakuFirstViewed=!0),l&&Object(o.a)().log({et:"view",ei:"goods_danmaku_emo_view",en:"弹幕表情-曝光",pt:"g",pi:n,params:{goodsId:n}})}},ud:!0},m=i("9ZMt");e.default=m.default.component(h)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/danmaku/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vzr9",Object.assign({},require("~/v.js").modules,{vzr9:function(t,o,e){e.r(o);var n=e("B9LC"),a=e("9ZMt"),r=e("q29p"),s=e.n(r),i=e("YeA1"),u={name:"GoodsBottomBar",props:{serverStatus:Object,waitToSold:Object,commonTip:{type:Object,default:()=>({})}},data:()=>({timeData:{}}),computed:{countdown(){var{serverStatus:t={},waitToSold:o}=this,{serverDeltaTime:e=0}=t;return null!=o&&o.startSoldTime?{desc:"距离开售仅剩",end:+o.startSoldTime-e}:null},waitToSoldCountdown(){var t=this.countdown;return t&&this.runCountDown(t),t},moreDayText(){var t,o=null==(t=this.waitToSold)?void 0:t.startSoldTime;return o&&!!this.waitToSoldCountdown&&this.waitToSoldCountdown.end-this.serverStatus.clientTimestamp>864e5?"商品将在 "+s()(o,"YYYY-MM-DD HH:mm:ss")+" 开售":""}},methods:{runCountDown(t){var{end:o}=t,e=o-Date.now();e<=0||isNaN(e)||(this.countDown=new n.a(e,{onChange:(t,e)=>{if(o-Date.now()<=0)return this.countDown&&this.countDown.stop&&this.countDown.stop(),this.reload();this.timeData=e||{}}}))},reload(){a.default.$native.startPullDownRefresh()},onNavigate(){var{pageName:t,query:o}=this.commonTip||{};t&&Object(i.a)().dmc.navigate(t,o)}},detached(){this.countDown&&this.countDown.stop&&this.countDown.stop()},ud:!0};o.default=a.default.component(u)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-bar/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5+Nc",Object.assign({},require("~/v.js").modules,{"5+Nc":function(r,e,t){t.r(e);var s={name:"GoodsBottomRisk",props:{risk:Object},ud:!0},o=t("9ZMt");e.default=o.default.component(s)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/goods-bottom-risk/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("npSf",Object.assign({},require("~/v.js").modules,{npSf:function(e,t,o){o.r(t);var s=o("Fcif"),a=o("YeA1"),r={name:"MultiStoreBlock",props:{opt:{type:Object,default:()=>({})}},data:()=>({show:!1,text:"该门店商品已售罄，你可以去其他门店购买"}),methods:{showPop(){this.show=!0},hidePop(){this.show=!1},jumpSalesStore(e){var{query:t}=e;Object(a.a)().dmc.redirectTo("GoodsDetail",Object(s.a)({},t,{alias:this.opt.alias}))}},ud:!0},i=o("9ZMt");t.default=i.default.component(r)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/multi-store-recommend/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+nHg",Object.assign({},require("~/v.js").modules,{"+nHg":function(e,a,o){o.r(a);var t=o("YeA1"),r=o("ONqW"),n={name:"RowRecommendGoods",props:{showContent:{type:Boolean,default:!0},recommendGoods:{type:Array,default:()=>[]}},data:()=>({layoutConfig:{type:"swipe ",itemWidth:160,layoutMargin:12,itemMargin:24}}),methods:{handleItemClick(e){var{alias:a,loggerParams:{alg:o,banner_id:n}}=e;Object(r.a)().log({et:"click",ei:"open_goods",en:"打开商品详情",params:e.loggerParams}),Object(t.a)().dmc.navigate("GoodsDetail",{alias:a,alg:o,banner_id:n})}},ud:!0},i=o("9ZMt");a.default=i.default.component(n)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/components/RowRecommendGoods.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("fslR",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{fslR:function(e,t,o){o.r(t);var s=o("2xJD"),n=o("YehF"),a=o("KDJo"),d=o("US/N"),i=o("OK7I"),h=o.n(i),r=o("ONqW"),c=o("bR0K"),m=["goods_recommend","goods_recommend_goods"],g={none:0,pending:1},l={name:"SoldOutRecommendBlock",props:{recommendBottom:{type:String,default:"0px"},opt:{type:Object,default:()=>({})}},data:()=>({showContent:!1,recommendGoods:[],hasFetchData:!1}),computed:{layoutStyle(){return"bottom: "+this.recommendBottom},hasRecommendGoods(){return this.recommendGoods.length>0},noticeText(){var{showSoldOutButtonType:e=g.none}=this.opt;return["商品已抢完，暂时缺货","已抢空，但还有人未付款，待会儿来看看"][e]},isSoldPending(){return+this.opt.showSoldOutButtonType===g.pending}},watch:{"opt.show":{handler(e){e&&this.checkShopConfig()},immediate:!0}},created(){this.checkShopConfig()},methods:{toggleContent(){this.hasRecommendGoods&&(this.showContent=!this.showContent)},getChannel(){return Object(s.a)(this.shopMetaInfo)?"edu":Object(n.a)(this.shopMetaInfo)?"retail":Object(a.a)(this.shopMetaInfo)?"chain":"wsc"},getScene(){return this.getChannel()+"_goods_detail"},checkShopConfig(){Object(d.default)({path:"/wscstatcenter/cps/queryCpsConfig.json",method:"GET",data:{params:JSON.stringify({configKeys:m})}}).then(e=>{var t=Object.values(e);t.length&&t.every(e=>"1"===e)?this.getRecommendGoods():this.hasFetchData=!0})},getRecommendGoods(){this.loading=!0;var{multistoreId:e,kdtId:t,goodsId:o,alias:s}=this.opt;return Object(d.default)({path:"/wscgoods/postRecommendGoods.json",headers:{"content-type":"application/json"},data:{bizName:"goods_detail_lack",goodsIds:[o],alias:s,kdtId:t,storeId:e,itemSize:20,scene:this.getScene(),channel:this.getChannel()},errorMsg:"获取推荐商品错误",method:"POST",withCredentials:!0}).then(e=>{var t=Object(c.a)(e),o=[];t.forEach((e,t)=>{var s=Object(r.a)().getPageSpm()+"~recService.1~"+(t+1)+"~"+h()(8),{algs:n}=e,a={alg:n,banner_id:s,g_kdt_id:e.kdtId,item_id:e.id,item_type:e.item_type||"goods",recommend_name:"缺货推荐商品"};o.push(a),e.loggerParams=a}),Object(r.a)().log({et:"view",ei:"view",en:"商品曝光",params:{view_objs:o}}),this.recommendGoods=[...t],this.showContent=t.length>0,this.hasFetchData=!0})}},ud:!0},p=o("9ZMt");t.default=p.default.component(l)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/sold-out-recommend/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("9tKQ",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{"9tKQ":function(t,o,e){e.r(o);var i=e("bxK3"),n={name:"Countdown",props:{buttonUmpTimelimitModel:{type:Object,default:()=>({})},isGroupOn:Boolean,countDownIcon:String},data:()=>({countdown:"",show:!1}),computed:{activityName(){var{key:t,umpTitle:o="营销"}=this.buttonUmpTimelimitModel||{};return["bale","secondHalfDiscount"].includes(t)?o:o+"活动"},isCoupon(){var{key:t}=this.buttonUmpTimelimitModel||{};return"coupon"===t}},watch:{buttonUmpTimelimitModel(){this.startCountDown()}},created(){this.startCountDown()},methods:{showBottomCountdown(){return!(!this.buttonUmpTimelimitModel||!this.buttonUmpTimelimitModel.key)&&!this.isGroupOn},startCountDown(){if(this.showBottomCountdown){var{leftTime:t}=this.buttonUmpTimelimitModel,o=t-Date.now();if(!t||o<=0)return this.show=!1,void clearTimeout(this.countdownTimer);this.countdown=this.getCountDownTimeStr(o),this.showBanner(),this.countdownTimer=setTimeout(this.startCountDown,1e3)}},getCountDownTimeStr(t){var{hours:o,minutes:e,seconds:n}=Object(i.a)(t);return o+":"+e+":"+n},handleClick(){this.$emit("click")},showBanner(){this.show=!0},close(){clearTimeout(this.countdownTimer),this.show=!1}},ud:!0},s=e("9ZMt");o.default=s.default.component(n)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Countdown.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("umlx",Object.assign({},require("~/v.js").modules,{umlx:function(e,t,r){r.r(t);var o=r("US/N"),i={name:"GroupBargin",props:{currentActivity:{type:Object},picture:{type:String},price:{type:String},kdtId:{type:Number}},data:()=>({avatarPlaceHolder:"https://img01.yzcdn.cn/upload_files/2023/06/20/Ftb-ExXTx6rtnG2ZGI1PtlhpAwR-.png",closeStorage:!1,showPop:!1}),computed:{drainageInfo(){var{drainageInfo:e={}}=this.currentActivity;return e},weComFriendDecrease(){var{drainageInfo:e={}}=this.currentActivity;return(e.weComFriendDecrease/100).toFixed(2)},preferentialPrice(){var e=this.price.split("起"),t=(Number(e[0])-Number(this.weComFriendDecrease)>0?Number(e[0])-Number(this.weComFriendDecrease):0).toFixed(2);return e.length>1?t+"起":t}},methods:{openDialog(){var e,{drainageInfo:t={}}=this.currentActivity,{isDrainage:r}=t,i=getCurrentPages(),s=i[i.length-1],{options:n}=s,a=s.route+"?";Object.keys(n).forEach(e=>{a+=e+"="+n[e]+"&"}),e=a.substring(0,a.length-1),r&&(this.openPop(),Object(o.default)({method:"POST",data:{channel:2,goodsPictureUrl:this.picture,backUrl:e},path:"/wscump/groupon/record_user.json"}))},setCloseStorage(){sessionStorage.setItem("close-storage",!0),this.closeStorage=!0},openPop(){this.showPop=!0},closePop(){this.showPop=!1}},ud:!0},s=r("9ZMt");t.default=s.default.component(i)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/GroupBargin.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("F+cZ",Object.assign({},require("~/v.js").modules,{"F+cZ":function(t,r,e){e.r(r);var i=e("YeA1"),o={name:"GoodsBottomGrouponTip",props:{currentActivity:{type:Object},kdtId:{type:Number}},data:()=>({avatarPlaceHolder:"https://img01.yzcdn.cn/public_files/7143018bfc43039e852fb01459585d7b.png"}),computed:{firstGrouponGoing(){var{ongoingGroup:t=[]}=this.currentActivity;return t.length?t[0]:{}},showGrouponTip(){var{type:t,ongoingGroup:r=[]}=this.currentActivity;return"groupOn"===t&&r.length>0}},methods:{goJoin(){var{firstGrouponGoing:t,kdtId:r}=this,{groupAlias:e=""}=t,{activityType:o=4}=this.currentActivity||{};Object(i.a)().dmc.navigate("GrouponDetail",{kdt_id:r,alias:e,type:o})}},ud:!0},n=e("9ZMt");r.default=n.default.component(o)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/Groupon.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("TMW2",Object.assign({},require("~/v.js").modules,{TMW2:function(n,i,o){o.r(i);var r=o("+66q"),u={name:"InSourcingFissionCoupon",props:{currentActivity:{type:Object},fissionSku:{type:Object},showInSourcingSharePop:{type:Boolean}},computed:{needCoupon(){if(this.isInSourcingFission){return(()=>{var n,i=this.fissionSku;if(0===(null==i||null==(n=i.list)?void 0:n.length))return i.spuPrice.needInSourcingCouponNum||0;var o=i.list.filter(n=>!n.notJoinActivity&&n.stockNum>0).sort((n,i)=>n.needInSourcingCouponNum-i.needInSourcingCouponNum)[0];return o&&o.needInSourcingCouponNum||0})()}},isEnoughCoupon(){if(this.isInSourcingFission){var{currentActivity:n}=this,{havingInSourcingCouponNum:i}=n;return i>=this.needCoupon}},isInSourcingFission(){var{currentActivity:n}=this;if(!1==!!n||n.type!==r.a.INSOURCING_FISSION)return!1;var{isStart:i,isEnd:o}=n;return!(!i||o)},inSourcingFissionTips(){if(this.isInSourcingFission){var{currentActivity:{havingInSourcingCouponNum:n,hasBuyThreshold:i}}=this;return this.isEnoughCoupon?i?"你有 "+n+" 张内购券，可直接使用内购价购买":"无需内购券，可直接内购价购买":"需使用 "+this.needCoupon+" 张内购券，剩余内购券 "+n+" 张"}},firstGrouponGoing(){var{ongoingGroup:n=[]}=this.currentActivity;return n.length?n[0]:{}}},methods:{},ud:!0},t=o("9ZMt");i.default=t.default.component(u)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/InSourcingFissionCoupon.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Uwpd",Object.assign({},require("~/v.js").modules,{Uwpd:function(t,e,r){r.r(e);var s=r("+66q"),i={name:"LimitedSeckillPop",props:{currentActivity:Object},data:()=>({showPop:!0}),computed:{stockNum(){var{spuStock:t={}}=this.currentActivity||{};return t.stockNum},show(){var{type:t}=this.currentActivity||{};return t===s.a.LIMITED_SECKILL&&this.stockNum&&this.showPop}},created(){setTimeout(()=>{this.showPop=!1},5e3)},ud:!0},o=r("9ZMt");e.default=o.default.component(i)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/LimitedSeckillPop.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7hJv",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"7hJv":function(o,e,t){t.r(e);var n=t("T6h7"),u=t.n(n),r={name:"NewCustomerCouponPop",props:{buyButtonPop:Object,newCustomerCouponPopIcon:String},computed:{time(){var{validStartTime:o,validEndTime:e}=this.buyButtonPop,t=+new Date;return e>t&&t>o?u()(e,t):0},popIcon(){return this.newCustomerCouponPopIcon?this.newCustomerCouponPopIcon:"https://img01.yzcdn.cn/upload_files/2021/08/23/FgOqlu92sQFXNbv06Uu8gKnuizos.png"}},ud:!0},s=t("9ZMt");e.default=s.default.component(r)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/NewCustomerCouponPop.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cBl9",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{cBl9:function(t,e,i){i.r(e);var s=i("AGZf"),a=i("UfCC"),r={name:"ShareEncourage",props:{query:{type:Object},seActivity:{type:Object},kdtId:{type:Number}},data:()=>({isRequested:!1}),watch:{query(){this.handle()},seActivity:{immediate:!0,handler(){this.handle()}}},methods:{handle(){if(!this.isRequested){var t=this.query&&this.query.shareTag,e=this.seActivity&&this.seActivity.activityAlias;t&&e&&(this.isRequested=!0,Object(a.a)({kdtId:this.kdtId,shareTag:this.query.shareTag,activityAlias:this.seActivity.activityAlias,activityId:this.seActivity.activityId}).then(t=>{t&&t.alias&&Object(s.a)("已帮好友获得奖励，分享即得好礼！")}))}}},ud:!0},c=i("9ZMt");e.default=c.default.component(r)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/components/ShareEncourage.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.js';	define("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HlfJ",Object.assign({},require("~/v.js").modules,{HlfJ:function(o,t,r){r.r(t);var i=r("US/N"),e=setTimeout(()=>{},3e3),n={name:"UmpTipsBlock",props:{opt:Object,goodsBaseInfo:Object,goodsPriceInfo:Object,hideGroupBargin:Boolean,newCustomerCouponPopIcon:String,countDownIcon:String},data:()=>({avatarPlaceHolder:"https://img01.yzcdn.cn/public_files/7143018bfc43039e852fb01459585d7b.png",showNewCustomerCouponTip:!1,showInSourcingSharePop:!1,has_wx_unionId:!1,has_mobile:!1}),created(){var{groupType:o}=this.currentActivity;2===o&&this.isProductLaunch&&Object(i.default)({data:{},path:"/wscaccount/api/authorize/data.json"}).then(o=>{var{userInfo:t={},privacyState:r={}}=o;this.has_wx_unionId=!!t.hasUnionId,this.has_mobile=!!r.mobile})},computed:{currentActivity(){return this.opt.currentActivity},goodsPicture(){return this.goodsBaseInfo.picture},goodsCouponPrice(){var{tags:o=[]}=this.goodsPriceInfo,t=o.find(o=>"coupon"===o.umpType);return null==t?void 0:t.text},goodsPrice(){var{maxPrice:o,minPrice:t}=this.goodsPriceInfo,r=this.goodsCouponPrice?this.goodsCouponPrice:(t/100).toFixed(2);return o!==t?r+"起":""+r},firstGrouponGoing(){var{ongoingGroup:o=[]}=this.currentActivity;return o.length?o[0]:{}},seActivity(){return this.opt.seActivity},buyButtonPop(){return this.opt.buyButtonPop},showGrouponTip(){var{type:o,ongoingGroup:t=[]}=this.currentActivity;return"groupOn"===o&&t.length>0&&0!==this.opt.stockNum},isProductLaunch:()=>!0,showGroupBargin(){if(!this.isProductLaunch||!this.has_wx_unionId||!this.has_mobile)return!1;if(this.hideGroupBargin)return!1;var{type:o,groupType:t}=this.currentActivity;return"groupOn"===o&&2===t},showSharePop(){return this.opt.showSharePop}},watch:{buyButtonPop(o){var{valueCopywriting:t}=o;clearTimeout(e),t&&(this.showNewCustomerCouponTip=!0),e=setTimeout(()=>{this.showNewCustomerCouponTip=!1},3e3)},showSharePop(o){this.handleShowInSourcingSharePop(o)}},destroyed(){clearTimeout(e)},methods:{handleCountdownClick(){this.$emit("ump-countdown-click")},handleShowInSourcingSharePop(o){this.showInSourcingSharePop=o}},ud:!0},u=r("9ZMt");t.default=u.default.component(n)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/fix-bottom-block/ump-tips-block/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/goods-detail/faq/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/goods-detail/faq/index.js';	define("packages/goods-core/@y/gc/components/goods-detail/faq/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("i4MZ",Object.assign({},require("~/v.js").modules,{i4MZ:function(e,r,t){t.r(r);var a={name:"faq",props:{faq:Object},ud:!0},u=t("9ZMt");r.default=u.default.component(a)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/goods-detail/faq/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.js';	define("packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("frDh",Object.assign({},require("~/v.js").modules,{frDh:function(r,e,t){t.r(e);var s={props:{haitaoDesc:Object},ud:!0},u=t("9ZMt");e.default=u.default.component(s)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/goods-detail/haitao-notification/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/goods-detail/price-intro/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/goods-detail/price-intro/index.js';	define("packages/goods-core/@y/gc/components/goods-detail/price-intro/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("2cbo",Object.assign({},require("~/v.js").modules,{"2cbo":function(o,t,s){s.r(t);var r={props:{shopName:String,goodsPriceIntro:Object},data:()=>({show:!1}),computed:{vanIconClass(){var o=["icon"];return this.show&&o.push("-rotate"),o.join("")}},methods:{toggle(){this.show=!this.show}},ud:!0},e=s("9ZMt");t.default=e.default.component(r)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/goods-detail/price-intro/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/group-block/date-item/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/group-block/date-item/index.js';	define("packages/goods-core/@y/gc/components/group-block/date-item/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("esF+",Object.assign({},require("~/v.js").modules,{"esF+":function(e,r,t){t.r(r);var s={props:{item:Object},ud:!0},u=t("9ZMt");r.default=u.default.component(s)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/group-block/date-item/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.js';	define("packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("250J",Object.assign({},require("~/v.js").modules,{"250J":function(r,e,t){t.r(e);var s={props:{priceBarList:Array},ud:!0},u=t("9ZMt");e.default=u.default.component(s)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/group-block/price-calendar-bar/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/group-block/service-category-block/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/group-block/service-category-block/index.js';	define("packages/goods-core/@y/gc/components/group-block/service-category-block/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("eHcp",Object.assign({},require("~/v.js").modules,{eHcp:function(e,t,o){o.r(t);var r=o("Fcif"),a=o("zMoS"),i={props:{opt:Object},data:()=>({showPopupCategory:!1}),computed:{showCategoryBar(){var e,t,{showCategoryParam:o}=null==(e=this.opt)?void 0:e.shopConfig;return!!(!(null!=(t=this.opt)&&t.goodsBaseInfo.isOutlink)&&+o&&this.categoryBarTitle)},itemCatePropDetailModel(){var e;return Object(a.a)(null==(e=this.opt)?void 0:e.goodsBaseInfo,"itemCatePropDetailModel",{})},categoryBarTitle(){var e=this.itemCatePropDetailModel.propNameList||[];return 0===e.length?"":e.slice(0,2).join("; ")},categoryBarValue(){return(this.itemCatePropDetailModel.propertiesDetailModels||[]).map(e=>{var t=(e.valNames||[]).join("，");return Object(r.a)({},e,{valNamesStr:t})})},themeVars(){var e;return(null==(e=this.opt)?void 0:e.themeVars)||""}},created(){},methods:{handleShowPopupCategory(){this.showPopupCategory=!0},handleHidePopupCategory(){this.showPopupCategory=!1}},ud:!0},s=o("9ZMt");t.default=s.default.component(i)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/group-block/service-category-block/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/image-block/screen-full/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/image-block/screen-full/index.js';	define("packages/goods-core/@y/gc/components/image-block/screen-full/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("njOs",Object.assign({},require("~/v.js").modules,{njOs:function(e,r,t){t.r(r);var n={name:"ScreenFull",props:{isFullscreen:{type:Boolean},navRect:{type:Object},allPictures:{type:Array},isVideoCurrent:{type:Boolean},isVideoStopped:{type:Boolean},current:{type:Number},goodsBaseInfo:{type:Object},currentSkuKey:{type:String}},ud:!0},o=t("9ZMt");r.default=o.default.component(n)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/image-block/screen-full/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/image-block/video-controls/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/image-block/video-controls/index.js';	define("packages/goods-core/@y/gc/components/image-block/video-controls/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("khkT",Object.assign({},require("~/v.js").modules,{khkT:function(e,t,r){r.r(t);var o={name:"VideoControls",externalClasses:["slider-btn-class"],props:{duration:{type:Number,default:0},currentTime:{type:Number,default:0},muted:Boolean,isFullscreen:Boolean,isPlaying:Boolean,isShowPlayToggle:{type:Boolean,default:!1},isShowFullToggle:{type:Boolean,default:!0},showTime:{type:Boolean,default:!0},isShowToggle:{type:Boolean,default:!0},controlsStyle:{type:String,default:""},sliderBtnStyle:{type:String,default:""}},computed:{currentTimeText(){return this.formatTime(this.currentTime)},durationText(){return this.formatTime(this.duration)},percentage(){if(!(this.duration<=0))return Math.min(this.currentTime/this.duration*100,100)||0}},methods:{padLeft:e=>e<10?"0"+e:""+e,formatTime(e){var t=parseInt(e/60,10),r=Math.round(e%60);return this.padLeft(t)+":"+this.padLeft(r)},onProgressChange(e){this.$emit("progress-change",e)}},ud:!0},a=r("9ZMt");t.default=a.default.component(o)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/image-block/video-controls/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/image-block/video-toggle/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/image-block/video-toggle/index.js';	define("packages/goods-core/@y/gc/components/image-block/video-toggle/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3rmE",Object.assign({},require("~/v.js").modules,{"3rmE":function(e,l,a){a.r(l);var u=a("KEq0"),d=a.n(u),o=d()("public_files/222f5394268abf0a64569edd0da0014b.png","small"),f=d()("public_files/e597ad1bd2f659edbfeb9eadb1f5a017.png","small"),r={name:"VideoToggle",props:{muted:{type:Boolean,default:!1},fullscreen:{type:Boolean,default:!1},isShowFullToggle:{type:Boolean,default:!0}},data:()=>({volumeOn:o,volumeOff:f,imageUrls:[o,f]}),ud:!0},t=a("9ZMt");l.default=t.default.component(r)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/image-block/video-toggle/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.js';	define("packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("NEzm",Object.assign({},require("~/v.js").modules,{NEzm:function(o,t,e){e.r(t);var r={name:"EstimatePriceTip",props:{numPurchase:Number,estimatePrice:String,goodsSpe:Number,showBottomGoodsPromotion:Boolean},computed:{estimatePriceTipClass(){return this.showBottomGoodsPromotion?"action-tips-bottom":"action-tips-top"}},ud:!0},i=e("9ZMt");t.default=i.default.component(r)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/promotion-block/estimate-price-tip/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.js';	define("packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("xlrc",Object.assign({},require("~/v.js").modules,{xlrc:function(e,a,t){t.r(a);var r=t("YeA1"),u={name:"PackageBuy",props:{opt:Object},computed:{packageBuy(){return this.opt.packageBuy},isMultiPackage(){return this.packageBuy&&this.packageBuy.goodsList.length>1}},methods:{goPackageList(){Object(r.a)().dmc.navigate(this.packageBuy.url)}},ud:!0},c=t("9ZMt");a.default=c.default.component(u)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/promotion-block/goods-package-buy/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.js';	define("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("+PuM",Object.assign({},require("~/v.js").modules,{"+PuM":function(a,t,r){r.r(t);var e={name:"CashBackRule",props:{promotionActivity:Object,isCashbackPro:Boolean,cashbackProData:Boolean,cashbackPro:{type:Object,default:()=>({})}},data:()=>({testData:"111"}),computed:{feedbackLimitDays(){if(!this.isCashbackPro)return null;var{promotion:a={}}=this.cashbackPro,{key:t}=a,{feedbackLimitDays:r}=this.promotionActivity[t];return r},isCashbackProStoredValue(){if(!this.isCashbackPro)return null;var{promotion:a={}}=this.cashbackPro,{key:t}=a,{cashbackType:r}=this.promotionActivity[t];return"storedValue"===r},getCashbackProPopupDesc(){if(!this.isCashbackPro)return"";var{promotion:a={}}=this.cashbackPro,{limitType:t,cashbackLimit:r,activityLimit:e}=a,s="";switch(t){case"mix":s="所有在本店支付的订单中前"+e+"笔订单，同时也是你在本店支付的前"+r+"笔订单，";break;case"buyer":s="你在本店支付的前"+r+"笔订单，";break;case"none":default:s="在本店支付";}return s},cashBackProRuleStr(){if(!this.isCashbackPro)return"";var{cashbackProTitle:a,promotion:t={}}=this.cashbackPro,{startTime:r,endTime:e,cashbackStart:s,cashbackEnd:i,cashbackMethod:c}=t,o=s===i?s+"%":s+"%-"+i+"%",h="random"===c?"随机":"",n=r+" 至 "+e+" 期间，"+this.getCashbackProPopupDesc+"可"+h+"获得订单实付金额"+o+"的"+a+"，运费不参与计算";return this.testData=n,n},cashBackRuleStr(){var{promotion:a={}}=this.cashbackPro,{type:t,limit:r,startTime:e,endTime:s,maxCashBack:i}=a,c="";i&&(c=e+"至"+s+"期间，在本店"+(1===r?"首":"前"+r)+"笔订单支付成功，"+("fixed"===t?"可获得":"可随机获得")+"返现；");return this.testData=c,c}},ud:!0},s=r("9ZMt");t.default=s.default.component(e)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.js';	define("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("7LXJ",Object.assign({},require("~/v.js").modules,{"7LXJ":function(t,i,o){o.r(i);var e=o("ONqW"),s="ump",n={props:{goodsSpe:Number,goodsEstimatePriceData:Object,estimateCouponShowList:Array,panelSource:Number,kdtId:Number},data:()=>({show:!1,promotionList:[]}),computed:{vanIconClass(){var t=["estimate-price-intro__icon"];return this.show&&t.push("-rotate"),t.join("")},isCustomerDiscount(){return Object.keys(this.goodsEstimatePriceData).indexOf("customDiscountPromotion")>-1},isTimelimitedDiscount(){return Object.keys(this.goodsEstimatePriceData).indexOf("timeLimitDiscountPromotion")>-1},totalPriceWords(){return this.isTimelimitedDiscount?"限时活动价格共计":this.isCustomerDiscount?"会员价共计":"商品价格共计"},isShowOptimalCoupon(){var{estimatedPriceCoupon:t={}}=this.goodsEstimatePriceData||{},{isHoldCoupon:i=!1}=t;return this.estimateCouponShowList&&this.estimateCouponShowList.length>0&&this.estimateCouponShowList[0].id&&!i}},watch:{goodsEstimatePriceData:{handler(t){var{num:i}=t;Object(e.a)().log({et:"view",ei:1===i?"show_handprice":"show_unit_price",en:1===i?"展示到手价":"展示预估单价",params:{num:i,component:"promotion_panel"}})},immediate:!0,deep:!0}},created(){var{promotionDetailList:t=[]}=this.goodsEstimatePriceData||{};this.promotionList=t.filter(t=>"customerDiscount"!==t.type&&"timelimitedDiscount"!==t.type)},methods:{toggle(){var t;this.show=!this.show;var{num:i}=this.goodsEstimatePriceData,o=(null==(t=this.promotionList)?void 0:t.map(t=>null==t?void 0:t.activityNameTag).join())||"";Object(e.a)().log({et:"click",ei:"click_price_detail",en:"点击优惠明细",params:{num:i,type:o,component:"promotion_panel"}})},handleUmpCouponClick(){var t=this.estimateCouponShowList[0],{id:i}=t,o=s;Object(e.a)().log({et:"click",ei:"best_coupon_click",en:"最优券点击",params:{coupon_conditions:t.condition,coupon_name:t.title,discounted_price:t.headValue,index:1,source:this.panelSource,component:"promotion_panel"}}),this.$emit("triggerCouponClick",{id:i,type:o})}},ud:!0},a=o("9ZMt");i.default=a.default.component(n)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/EstimatePricePop.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.js';	define("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hD6d",Object.assign({},require("~/v.js").modules,{hD6d:function(e,t,a){a.r(t);var r=a("jmjq"),d=a.n(r),i=a("YeA1"),s={DOLLAR:1,PRICE:2},u=0,c={name:"MeetReducePostage",props:{meetReducePostageData:Object,kdtId:Number},computed:{postageRule(){var{preferentialData:e=[],meetType:t}=this.meetReducePostageData;return Object.values(s).includes(t)?e.filter(e=>e.postage).map(e=>{var a,r;return{area:(null==e||null==(a=e.district)?void 0:a.scope)===u?"全国":null==e||null==(r=e.district)?void 0:r.description,type:"支持同城、快递配送",rule:t===s.DOLLAR?"满"+ +d()(e.meet,!0,!1)+"元，免运费":"满"+e.meet+"件，免运费"}}):[]}},methods:{onUrlClick(){var{activityAlias:e}=this.meetReducePostageData;Object(i.a)().dmc.navigate("MeetReduce",{activityId:e,alias:e,kdtId:this.kdtId||0})}},ud:!0},l=a("9ZMt");t.default=l.default.component(c)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/MeetReducePostage.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.js';	define("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("5zVK",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"5zVK":function(e,i,t){t.r(i);var o=t("aury"),u=t("Wzyf"),r={props:{coupon:{type:Object,default:()=>({})},hasArrow:Boolean,index:Number,kdtId:Number},computed:{blockHeight(){var{activityLeadInMembershipInfo:e={}}=this.coupon,{needGuide:i}=e;return i?"132px":this.coupon.goodsList&&this.coupon.goodsList.length>0?"112px":"92px"},isSuper(){var{matchIdentityType:e}=this.coupon;return![3,void 0].includes(e)},tagName(){return this.isSuper?"会员专享":""},guideInfo(){var{activityLeadInMembershipInfo:e={}}=this.coupon,{needGuide:i,guideType:t,guideTargetAlias:u}=e;return{needGuide:i,guideTip:o.a[t],guideType:t,guideTargetAlias:u}},isYuanUnit(){return"元"===this.coupon.unit},showDecimal(){return this.coupon.headValue.includes(".")},couponPriceDecimal(){return this.coupon.headValue.split(".")}},methods:{handleAuthNext(){"open"!==this.$_from?this.$emit("click",this.index):Object(u.b)(this.guideInfo,this.kdtId)},handlePromotion(){this.$_from="promotion"},handleOpen(){this.$_from="open"}},ud:!0},n=t("9ZMt");i.default=n.default.component(r)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/PromotionCard.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.js';	define("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HPqt",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{HPqt:function(t,o,i){i.r(o);var e=i("Fcif"),s=i("9ZMt"),a=i("NHEX"),n=i.n(a),p=i("US/N"),h=i("ONqW"),r=i("+66q"),c=i("YeA1"),u=i("tuFO"),l=i.n(u),d=i("AGZf"),m=i("Wzyf"),C=i("mC8k"),b=i("xJ+J"),v={OPTIMAL:"optimal",UMP:"ump"},P=getApp(),g=!1;function w(t){return{got:t.disabled,hasShowcase:!1,headValue:t.valueCopywriting,unit:t.unitCopywriting,condition:t.useThresholdCopywriting,extraCondition:t.upperLimitCopywriting,title:t.title,valid:t.validTimeCopywriting,key:"",id:t.id,actionText:t.disabled?"已领取":"立即领取",tag:"",disabled:t.disabled,isNewcomerVoucher:t.isNewcomerVoucher}}var k={props:{show:{type:Boolean,default:!1},goodsPromotion:Array,showGoodsCoupon:Boolean,promotionActivity:Object,couponList:Array,kdtId:Number,panelSource:Number,goodsEstimatePriceData:Object,goodsSpe:Number,isCoupon:Boolean,showEstimatePrice:Boolean,templates:Array},data:()=>({optimalCouponList:[],umpCouponList:[],COUPON_TYPE:v,isShowMore:!1,moreText:{},showCashBackRulePop:!1,showGuidePop:!1,isCashback:!1,isCashbackPro:!1,clickPromotion:{},cashbackProData:{},cashbackProTitle:"",estimateCouponList:[],showAllOptimalCoupon:!1,showComp:!1}),computed:{hasCouponActivity(){return!!n()(this,"promotionActivity.coupon")},preferentialPrice(){return n()(this,"promotionActivity.coupon.voucherPreferenceCopyWriting","")},optimalPreferentialPrice(){var t=this.preferentialPrice.match(/￥\d+(\.\d+)?.*/g);return t?t[0]:""},optimalCouponShowList(){if(!this.showGoodsCoupon||!this.hasCouponActivity)return[];return!this.umpCouponShowList.length||this.showAllOptimalCoupon?this.optimalCouponList.map(w):this.optimalCouponList.slice(0,1).map(w)},umpCouponShowList(){if(!this.showGoodsCoupon)return[];if(this.hasCouponActivity){var t=this.optimalCouponList.reduce((t,o)=>(t[o.id]=!0,t),{});return(this.umpCouponList||[]).filter(o=>!t[o.id]).slice(0,20).map(w)}return(this.umpCouponList||[]).slice(0,20).map(w).map((t,o)=>Object(e.a)({},t,Object(b.a)(t,o,this.panelSource)))},estimateCouponShowList(){return this.showGoodsCoupon?(this.estimateCouponList||[]).map(w):[]},showOptimalCouponMoreBtn(){return(this.optimalCouponList||[]).length>1&&this.umpCouponShowList.length&&!this.showAllOptimalCoupon},formatedGoodsPromotion(){return(this.goodsPromotion||[]).map(t=>Object(m.a)(t)).slice(0,4).map((t,o)=>Object(e.a)({},t,Object(b.b)(t,o,this.panelSource)))},hasMemberGuide(){var{formatedGoodsPromotion:t}=this;return!!t.filter(t=>t.matchIdentityType||0===t.matchIdentityType).length}},watch:{couponList(t){this.umpCouponList=t},isCashback(t){t&&(this.cashbackProTitle=this.getCashbackProTitle(this.clickPromotion),this.cashbackProData={promotion:this.clickPromotion,cashbackProTitle:this.cashbackProTitle})},show(t){t?(this.showComp=!0,Object(h.a)().log({et:"view",ei:"promotion_panel_view",en:"优惠促销面板曝光",params:{panel_source:this.panelSource,component:"promotion_panel"}}),setTimeout(()=>{this.intersection=Object(C.a)(this).relativeTo(".goods-promotion__popup-wrapper",{top:-80,bottom:-80,threshold:1}).observe(".J-viewlog")},300)):this.intersection&&this.intersection.disconnect()},goodsEstimatePriceData:{handler(t){this.estimateCouponList=[Object(e.a)({},t.estimatedPriceCoupon)]},immediate:!0,deep:!0}},created(){this.umpCouponList=this.couponList||[],this.optimalCouponList=this.getOptimalCouponList()},methods:{unfoldOptimalCouponList(){this.showAllOptimalCoupon=!0},closePop(){this.showAllOptimalCoupon=!1,this.$emit("close")},openPop(){this.$emit("open")},getOptimalCouponList(){var{coupon:t={}}=this.promotionActivity,{couponPreferenceModels:o=[]}=t;return o.slice(0,20).map(t=>(t.disabled=!1,t))},invokeSubscribeDialog(t,o){var{templates:i=[]}=this,e=P.globalData.wxShopGoodsDetailCoupon;i.length>0&&!e?this.$emit("handleShowSubscribeGuide",{templates:i,index:t,umpType:o}):this.handleCouponClick(t,o)},handleUmpCouponClick(t){this.invokeSubscribeDialog(t,v.UMP)},handleOptimalCouponClick(t){this.invokeSubscribeDialog(t,v.OPTIMAL)},handleCouponClick(t,o){var i=null;(i=o===v.UMP?this.umpCouponShowList[t]:this.optimalCouponShowList[t])&&!i.disabled&&(this.handleGetCoupon({id:i.id,type:o}),i.clickLog&&Object(h.a)().log(i.clickLog))},showPopUpMore(t){this.moreText=t,this.isShowMore=!0},hidePopUpMore(){this.isShowMore=!1},getCashbackProTitle(){var{key:t}=this.clickPromotion,{cashbackType:o}=this.promotionActivity[t];return"storedValue"===o?"储值金返还":"返现"},onPromotionClick(t){var o=this.goodsPromotion[t];if(this.clickPromotion=o,o){var i=this.formatedGoodsPromotion[t],{clickLog:s}=i;Object(h.a)().log(s);var{more:a,url:n,key:p,alias:u}=o;if("cashbackPro"===p||"cashBack"===p)return this.isCashback=!0,this.isCashbackPro="cashbackPro"===p,this.closePop(),this.showCashBackRule(o);if(a){if("postage"===a.key){var l,d=(null==(l=this.promotionActivity)?void 0:l.meetReduce)||{};this.showPopUpMore(Object(e.a)({meetReducePostageData:d},a,{title:"运费详情",isShowMeetReducePostage:!0}))}else this.showPopUpMore(a);}else[r.h.MEET_REDUCE,r.h.PRESENT].includes(p)?this.openActivity("meetReduce","MeetReduce"):p===r.h.MEET_SEND?this.openActivity(p,"MeetReduce"):p===r.h.SECOND_HALF_DISCOUNT?this.openActivity(p,"SecondHalf"):p===r.h.BALE?this.openActivity(p,"PackageBuy"):p===r.h.PLUS_BUY&&this.openActivity(p,"PlusBuy"),[r.h.CARRIAGE_DISCOUNT,r.h.POSTAGE].includes(p)&&(n?Object(c.a)().dmc.navigate(n):u&&Object(c.a)().dmc.navigate("MeetReduce",{activityId:u,alias:u,kdtId:this.kdtId||0}))}},openActivity(t,o){var{activityAlias:i,alias:e,id:s}=this.getAvtivityByType(t);if(i||e||s){var a=i||e||s;Object(c.a)().dmc.navigate(o,{activityId:a,alias:a,kdtId:this.kdtId||0})}},getAvtivityByType(t){return this.promotionActivity[t]||{}},showCashBackRule(){this.showCashBackRulePop=!0},hideCashBackRule(){this.showCashBackRulePop=!1,this.openPop()},showGuide(){this.showGuidePop=!0},hideGuide(){this.showGuidePop=!1},handleGetCoupon(t){var{id:o,type:i}=t;g||(g=!0,Object(p.default)({path:"/wscgoods/getCoupon.json",data:{activityId:o,source:"goods_details_"+(i===v.OPTIMAL?"rcmd_take":"take"),requestId:o+"-"+new Date().getTime(),kdtId:this.kdtId,withCredentials:!0}}).then(()=>{g=!1,this.setCouponDisabled(o,i),d.a.success("恭喜你抢到了")}).catch(t=>{var{msg:i="",code:e}=t;161201051===e?this.getGuideInfo(o,i):(g=!1,Object(d.a)(i||"优惠券领取失败，请稍后重试"))}))},getGuideInfo(t,o){Object(p.default)({path:"/wscump/guide-member/get-guide-info.json",data:{guideType:"coupon",voucherActivityId:t}}).then(i=>{i.needGuide?this.jumpToCouponDetail(t):(Object(d.a)(o||"优惠券领取失败，仅限部分用户领取"),g=!1)}).catch(t=>{var{msg:o=""}=t;Object(d.a)(o||"优惠券领取失败，仅限部分用户领取"),g=!1})},jumpToCouponDetail(t){var{kdtId:o}=this;Object(p.default)({path:"/wscump/coupon/get_alias_by_id.json",data:{id:t,kdtId:o}}).then(t=>{var{alias:i}=t;if(!i)throw new Error;var e=l()("/wscump/coupon/fetch?alias="+i+"&shopAutoEnter=1","h5",o),a="/pages/common/webview-page/index?src="+encodeURIComponent(e);return g=!1,Object(c.a)().dmc.navigate("web"===s.default.getEnv()?e:a)}).catch(t=>{var{msg:o=""}=t;g=!1,Object(d.a)(o||"领取失败，请稍后重试")})},setCouponDisabled(t,o){function i(o){return o.id===t&&(o.disabled=!0),o}o===v.OPTIMAL?this.optimalCouponList&&this.optimalCouponList.length&&(this.optimalCouponList=this.optimalCouponList.map(i)):o===v.UMP&&(this.umpCouponList=this.umpCouponList.map(i),this.estimateCouponList=this.estimateCouponList.map(i))}},ud:!0};o.default=s.default.component(k)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/Container';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/Container.js';	define("packages/goods-core/@y/gc/components/sku/Container.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("/TU8",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{"/TU8":function(e,t,s){s.r(t);var i=s("Fcif"),u=s("42tT"),n=s("Bg0V"),r=s("fSlU"),a=s("gLTC"),o={mixins:[u.a],props:{showRowSkeleton:{type:Boolean,default:!1},show:{type:Boolean,default:!1},showRowBlock:{type:Boolean,default:!0},sku:{type:Object,default:()=>({})},goods:{type:Object,default:()=>({})},safeAreaInsetBottom:{type:Boolean,default:!0},kdtId:Number,initialSku:{type:Object,default:()=>({})},pointsConfig:{type:Object,default:()=>({})},messageConfig:{type:Object,default:()=>({})},multiSkuDecision:{type:Object,default:()=>({})},skuConfig:{type:Object,default:()=>({})},event:{type:Object,default:()=>({})},extraData:{type:Object,default:()=>({})},customStyle:{type:String,default:""},baseConfig:{type:Object,default:()=>({})},themeTag:{type:Object,default:()=>({plain:!1})}},data:()=>({showDatePicker:!1,skeletonInfo:{}}),mounted(){this.$emit("init")},destroyed(){this.clearSkuGlobalData&&this.clearSkuGlobalData()},methods:{emitNumChange(){this.$emit("num-change",this.stepperOpt.selectedNum)},emitSelected(){var e;this.$emit("selected",{selectedSkuComb:this.selectedSkuComb,selectedSkuValues:this.selectedSkuValues,pluginsResult:null==(e=this.extraData)?void 0:e.pluginsResult})},emitPreview(e){this.$emit("preview",e)},onVerLimit(e){this.$emit("over-limit",e)},onDateTimeClick(e){this.pickerOpts=e,this.showDatePicker=!0},onSubmit(e){var{birthdayInfo:t={}}=this.sku;Object(r.a)(e,{sku:this.sku,goods:this.goods,multiSkuDecision:this.multiSkuDecision,selectedSkuComb:this.selectedSkuComb,skuTree:this.rowOpt.tree,selectedNum:this.stepperOpt.selectedNum,selectedSkuEntries:this.selectedSkuEntries,event:this.event,extraData:this.extraData,messageValues:this.messageValues,birthdayVal:Object(i.a)({},this.birthdayVal,{birthdayRelationNetOrderMark:!(null==t||!t.customerRelation)}),isSkuCombSelected:this.isSkuCombSelected,selectedText:this.selectedText}).then(e=>{var{eventName:t,data:s}=e;t&&(Object(a.a)(Object(i.a)({},this.birthdayVal,this.goods)),this.$emit(t,s))})},onPickerCancel(){this.showDatePicker=!1},onPickerConfirm(e){var{type:t,index:s}=this.pickerOpts;"time"!==t&&(e=Object(n.a)(new Date(e),t)),this.$refs.messages.onDateTimerPicker(s,{detail:{value:e}}),this.onPickerCancel()},onUserAuthorizeShow(e){this.$emit("user-authorize-show",e)}},ud:!0},c=s("9ZMt");t.default=c.default.component(o)},"42tT":function(e,t,s){var i=s("nKXO"),u=s.n(i),n=s("Fcif"),r=s("KEq0"),a=s.n(r),o=s("NHEX"),c=s.n(o),l=s("5Xe+"),d=s.n(l),m=s("Nvad");function k(e){return function(t){return Object.prototype.toString.call(t)==="[object "+e+"]"}}var h={isNumber:k("Number"),isString:k("String"),isBoolean:k("Boolean"),isNull:k("Null"),isUndefined:k("Undefined"),isSymbol:k("Symbol"),isFunction:k("Function"),isPureObject:k("Object"),isArray:k("Array")};function S(e,t){void 0===e&&(e=[]),void 0===t&&(t=[]);var s=[];return e.forEach(e=>{t.forEach(t=>{(h.isPureObject(e)&&h.isPureObject(t)&&e.type!==t.type||h.isString(e)&&h.isString(t)&&t!==e||h.isString(t)&&h.isPureObject(e)&&t!==e.text||h.isString(e)&&h.isPureObject(t)&&e!==t.text)&&s.unshift(e)})}),s}function v(e){var{selectedSkuComb:t,sku:s,goods:i}=e,u=s.priceTags||s.tags||[],n=t||s,{priceTitle:r,notShowPriceTitle:a}=n,{priceTags:o=[]}=i||{};if(a)return[...o];var c=[];if(t&&!t.noneSku){if(Array.isArray(r))c=[...S(u,r),...r];else if(r){c=[...S(u,[r]),r]}else c=u;}else c=u;return[...c,...o]}var b=s("Tr24"),f=s("TtQZ"),p=s("dKdR"),g=s("cJj0");function y(e,t){var s=function(e,t){var s=(null==e?void 0:e.limit)||{},{quotaCycle:i,startSaleNum:u}=s,{buyWayText:r,showPeriodText:a}=e;return Object(n.a)({},s,{quotaPeriod:i||0,startSaleNum:u||1,buyWayText:r,showPeriodText:a,quota:t})}(e,t),i=Object(p.b)(s),{hideQuotaText:u}=e;return u?"":i||""}function x(e,t){var{limit:s={}}=e,i=function(e){var{quota:t,singleQuota:s,quotaUsed:i}=e;return!!s&&(!t||t-i>s)}(s),u=function(e,t){return t?null==e?void 0:e.singleQuota:(null==e?void 0:e.quota)||0}(s,i),n=function(e,t){return t?0:(null==e?void 0:e.quotaUsed)||0}(s,i),r=y(e,u),{stepperLimit:a,limitType:o}=function(e,t,s){var i=e-t,u=function(e,t,s){return e>0&&e-t<=s}(e,t,s);return{stepperLimit:u?Math.max(0,i):s,limitType:u?g.b.QUOTA_LIMIT:g.b.STOCK_LIMIT}}(u,n,t);return{quotaText:r,quota:u,quotaUsed:n,stepperLimit:a,limitType:o}}var T=s("9ZMt"),F=s("tS13"),O=s("gBZH");function C(e,t,s){var{authTypeList:i,authScene:u,accountUnionScene:n,skuScene:r}=e;return t||(i||[]).length>0||s?"":u||n||""}function D(e,t,s){return t?[]:s?["mobile"]:e.authTypeList||[]}function j(e,t,s){var{skuScene:i}=s,u=(null==e?void 0:e.isHaitao)&&i!==F.b.ADD_CART,n=function(e,t){if("qq"!==T.default.getEnv())return!1;var{noNeedUnionScene:s}=e;if(void 0!==s)return s;var{accountUnionScene:i}=t;return[O.a.ADD_CART,O.a.NORMAL_BUY].includes(i)}(t,s);return{authScene:C(s,n,u),authTypeList:D(s,n,u)}}function _(e,t,s){var i=!Object(f.g)(null==t?void 0:t.tree),{picture:u}=e,{currentImage:n,selectedText:r,selectedSkuComb:o,pointsConfig:l,extraData:{view:k}}=s,{pricePrefix:h,priceSymbol:S="￥",hideStock:b}=t,{showPrice:p,showOldPrice:g}=function(e){var{sku:t,selectedSkuComb:s,pointsConfig:i,view:u}=e,n=d()(t,["price","oldPrice","minPrice","maxPrice","oldMinPrice","oldMaxPrice","pointsPriceText","pointsPrice","priceRangeTypeStart"]);if(s&&!t.noneSku&&(null==u||!u.showPriceRange)){var{price:r,oldPrice:a,pointsPriceText:o,pointsPrice:c}=s;n={price:r,oldPrice:a,pointsPriceText:o,pointsPrice:c}}var{price:l=-1,showPriceRange:k}=u||{};return-1===l||k||Object.assign(n,u),Object(m.a)(n,null==i?void 0:i.name)}({sku:t,selectedSkuComb:o,pointsConfig:l,view:k}),y=c()(t,"stockUnit","件"),x=c()(t,"stockThreshold",50),T=o?null==o?void 0:o.stockNum:t.stockNum;return{showImage:i,pricePrefix:h,priceSymbol:S,price:Object(m.b)(p),oldPrice:Object(m.b)(g),stockThreshold:x,stockNum:T,stockUnit:y,selectedText:r,hideStock:(null==k?void 0:k.hideStock)||(null==o?void 0:o.hideStock)||b,headerImage:a()(n||u,"small"),tags:(null==k?void 0:k.tags)||v({goods:e,sku:t,selectedSkuComb:o})}}function N(e,t){var{kdtId:s,skuConfig:i,event:u,selectedSkuComb:r}=t,{authAllowDeny:a,skuScene:o,notNeedUpdateNicknameAndAvatar:c}=u,{stockRemindStatus:l,showStockLackReminder:m}=e,{authScene:k,authTypeList:h}=j(e,i,u);return{buttons:(e=>{var{skuScene:t,buyText:s,addCartText:i,previewText:u,disableText:r,customBtnText:a,customBtnStyle:o,isCustomBtnDisabled:c,noNeedUnionScene:l,auth:d,selectedSkuComb:m,stockRemindStatus:k,showStockLackReminder:h}=e,S=[],v={noNeedUnionScene:l,auth:d,disable:!1},b=Object(n.a)({primary:!0,submitAction:F.c.TRADE_SUBMIT,skuScene:F.b.BUY,text:s||"立即购买"},v),f=Object(n.a)({primary:!1,submitAction:F.c.TRADE_SUBMIT,skuScene:F.b.ADD_CART,text:i||"加入购物车"},v);switch(h&&0===(null==m?void 0:m.stockNum)&&(t=F.b.SUBSCRIBE),t){case F.b.ADD_CART:S=[f];break;case F.b.SEL_SKU:S=[f,b];break;case F.b.BUY:b.text=s||"下一步",S=[b];break;case F.b.DISABLE:b.text=r||"此商品限制购买",b.submitAction=F.c.BREAK,b.skuScene=F.b.CUSTOM,b.disable=!0,S=[b];break;case F.b.PREVIEW_SKU:b.text=u||"我知道了",b.submitAction=F.c.BREAK,b.skuScene=F.b.CUSTOM,b.disable=!0,S=[b];break;case F.b.SUBSCRIBE:var{id:p}=m,g=k[p],y=g?"已提醒补货":"缺货中，提醒商家补货";b.text=y,b.submitAction=F.c.SUBSCRIBE,b.skuScene=F.b.SUBSCRIBE,b.disable=g,S=[b];break;case F.b.CUSTOM:b.text=a||"我知道了",b.submitAction=F.c.CUSTOM,b.skuScene=F.b.CUSTOM,b.disable=c,b.customBtnStyle=o,S=[b];}return S})(Object(n.a)({skuScene:o,auth:{authStyle:g.a,authTypeList:h,authScene:k,authAllowDeny:a,notNeedUpdateNicknameAndAvatar:c}},d()(i,["buyText","addCartText","previewText","disableText","customBtnText","customBtnStyle","isCustomBtnDisabled","noNeedUnionScene"]),{stockRemindStatus:l,showStockLackReminder:m,selectedSkuComb:r})),kdtId:s}}var I=s("fSlU");t.a={data:()=>({pickerOpts:{},headerOpt:{},rowOpt:{},messagesOpt:{},birtydayInfo:{},stepperOpt:{},footerOpt:{},selected:{}}),logicData:()=>({hasInit:!1,selectedSkuComb:null,currentImage:"",selectedText:"",skuValue:{},selectTextExtra:{selectValueList:[],unSelectNameList:[]},selectedSkuValues:[],messageValues:[],birthdayVal:{},loggerParams:{},selectedSkuEntries:{keys:[],values:[]}}),watch:{goods:{handler(e,t){var s,i;void 0===t&&(t={}),!((null==e?void 0:e.alias)!==(null==(s=t)?void 0:s.alias)||(null==e?void 0:e.id)!==(null==(i=t)?void 0:i.id))||u.a.isEmpty(t)?this.skuInit():this.resetSku()},immediate:!0},sku:{handler(){this.skuInit()},immediate:!0},skuConfig(){this.updateFooter()},event(e,t){var s,{resetSku:i=!1,resetStepperOnHide:u=!0}=(null==(s=this.event)?void 0:s.skuOptions)||{};((null==e?void 0:e.activityName)!==(null==t?void 0:t.activityName)||i)&&this.resetSku(),u&&this.updateStepper(!0),(null==e?void 0:e.skuScene)!==(null==t?void 0:t.skuScene)&&this.updateFooter()},extraData:{handler(e,t){JSON.stringify(e)!==JSON.stringify(t)&&this.onExtraDataChange(e)},deep:!0},show:{handler(e){var t,s;e&&(this.setSimpleSkuList(null==(t=this.sku)?void 0:t.list),null==(s=this.emitSelected)||s.call(this))},immediate:!0}},methods:{skuInit(){var e;if(!u.a.isEmpty(this.goods)&&!u.a.isEmpty(this.sku)){var t,s,i;this.birtydayInfo=this.sku.birthdayInfo||{},this.messagesOpt=function(e,t){var{messages:s=[]}=e;return{show:!(null==s||!s.length),messages:s,messageConfig:t,needPicker:s.length&&s.some(e=>["date","time","datetime"].indexOf(e.type)>-1)}}(this.sku,this.messageConfig),this.skeletonInfo=(t=this.sku,s=null==t?void 0:t.tree.length,{class:"sku-row-skeleton--"+((i=Object(f.g)(null==t?void 0:t.tree))?NaN:"normal"),height:89*(s-1)+(i?213:89)+"px"}),this.rowOpt=function(e,t,s){var{multiSkuDecision:i,skuScene:u,selected:n,skuValue:r}=s,{tree:a,list:o,isShowOldPrice:c=!1,activityInfo:l,disableSoldoutSku:d=!0}=e,{activityType:m}=l||{},k=Object(b.a)({tree:a,multiSkuDecision:i,list:o,isShowOldPrice:c,skuScene:u,goods:t,activityType:m});return{show:!(null==k||!k.length),tree:k,skuList:o,disableSoldoutSku:d,selectedSku:n,multiSkuDecision:i,skuScene:u,activityType:m,isShowOldPrice:c}}(this.sku,this.goods,{multiSkuDecision:this.multiSkuDecision||{},skuScene:null==(e=this.event)?void 0:e.skuScene,selected:this.selected,skuValue:this.skuValue});var n=Object(f.a)(this.sku,this.initialSku,this.selected);if(JSON.stringify(n)!==JSON.stringify(this.selected)||this.sku.noneSku)return this.selected=n,void this.onSelect({});this.updateView()}},updateHeader(){this.headerOpt=_(this.goods,this.sku,{currentImage:this.currentImage,selectedSkuComb:this.selectedSkuComb,pointsConfig:this.pointsConfig,selectedText:this.selectedText,extraData:this.extraData})},updateFooter(){this.footerOpt=N(this.goods,{kdtId:this.kdtId,skuConfig:this.skuConfig,event:this.event,selectedSkuComb:this.selectedSkuComb})},updateStepper(e){var t;void 0===e&&(e=!1),this.stepperOpt=function(e){var t,s,{selectedNum:i,sku:u,initialSku:n,extraData:{view:r},selectedSkuComb:a,reset:o}=e,{selectedNum:c}=n||{},l=(null==u||null==(t=u.limit)?void 0:t.startSaleNum)||1,d=(null==u||null==(s=u.limit)?void 0:s.quotaCycle)||0,m=null!=c?c:l,k=l<1?1:l,h=a?null==a?void 0:a.stockNum:u.stockNum,S=(null==r?void 0:r.stockNum)||h,{quotaText:v,stepperLimit:b,limitType:f,quota:p,quotaUsed:g}=x(u,S);return{show:!0,showTitle:!0,showQuotaText:!0,selectedNum:o?m:i||m,stepperMinLimit:k,stepperLimit:b,limitType:f,quotaText:v,startSaleNum:l,quota:p,quotaUsed:g,customOverLimit:!0,disableStepperInput:u.disableStepperInput,stepperTitle:(null==r?void 0:r.stepperTitle)||u.stepperTitle,quotaCycle:d}}({selectedNum:this.stepperOpt.selectedNum,sku:this.sku,initialSku:this.initialSku,extraData:this.extraData,selectedSkuComb:this.selectedSkuComb,reset:e}),void 0!==(null==(t=this.baseConfig)?void 0:t.isShowSkuStepper)&&(this.stepperOpt.show=this.baseConfig.isShowSkuStepper)},updateSelectedText(){this.selectedText=function(e){var{selectTextExtra:t,selectedSkuValues:s,selectedSkuComb:i,selected:u,sku:n,extraData:{view:r}}=e,{selectValueList:a=[],unSelectNameList:o=[]}=(null==r?void 0:r.selectTextExtra)||{},c=[...t.selectValueList,...a],l=[...t.unSelectNameList,...o];if(i&&!l.length){var d=[...s.map(e=>e.name||""),...c];return d.length?"已选 "+d.join(" "):""}var m=((null==n?void 0:n.tree)||[]).filter(e=>!u[e.kS]).map(e=>e.k).concat(l);return m.length?"请选择 "+m.join(" "):""}({selectTextExtra:this.selectTextExtra,selectedSkuValues:this.selectedSkuValues,selectedSkuComb:this.selectedSkuComb,selected:this.selected,sku:this.sku,extraData:this.extraData})},updateView(){this.updateSelectedText(),this.updateHeader(),this.updateFooter(),this.updateStepper()},onMessageChange(e){this.messageValues=e},onBirthdayChange(e){this.birthdayVal=e},onStepperChange(e){var t;Object(I.d)(e,{selectedNum:this.stepperOpt.selectedNum,goods:this.goods,selectedSkuComb:this.selectedSkuComb,sku:this.sku,selectedSkuValues:this.selectedSkuValues}),this.stepperOpt.selectedNum=e,null==(t=this.emitNumChange)||t.call(this)},onSelect(e){var t,{selected:s,currentImage:i,selectedSkuEntries:u,isSkuCombSelected:n,selectedSkuComb:r,selectedSkuValues:a}=Object(I.c)(e,{selected:this.selected,goods:this.goods,sku:this.sku});this.skuValue=e,this.selected=s,i&&(this.currentImage=i),this.selectedSkuComb=r,this.selectedSkuEntries=u,this.isSkuCombSelected=n,this.selectedSkuValues=a,this.updateView(),null==(t=this.emitSelected)||t.call(this)},onPreview(e){var t,s=Object(I.b)(e,{goods:this.goods,sku:this.sku,currentImage:this.currentImage});s&&(null==(t=this.emitPreview)||t.call(this,s))},onExtraDataChange(e){var t,{pluginsResultUpdate:s,viewUpdate:i}=e;s&&this.emitSelected(),i&&!u.a.isEmpty(this.sku)&&(null!=(t=e.view)&&t.selectTextExtra&&this.updateSelectedText(),this.updateHeader(),this.updateStepper())},validate(e){var{noToast:t=!1}=e||{};return Object(I.e)({btn:{},sku:this.sku,goods:this.goods,selectedSkuComb:this.selectedSkuComb,skuTree:this.rowOpt.tree,selectedNum:this.stepperOpt.selectedNum,selectedSkuEntries:this.selectedSkuEntries,event:this.event,extraData:this.extraData,messageValues:this.messageValues,isSkuCombSelected:this.isSkuCombSelected,selectedText:this.selectedText,noToast:t})},resetSku(){this.hasInit=!1,this.selectedSkuComb=null,this.isSkuCombSelected=!1,this.currentImage="",this.selectedText="",this.skuValue={},this.selected={},this.selectTextExtra={selectValueList:[],unSelectNameList:[]},this.selectedSkuValues=[],this.messageValues=[],this.skuInit()},clearSkuGlobalData(){T.default.setGlobal("_goodsCommonSkuList",[])},setSimpleSkuList(e){var t=[];if(Array.isArray(e)&&e.length>0){var s=[1,2,3,4,5];t=e.map(e=>{var t={stockNum:e.stockNum,customDisableSell:e.customDisableSell};return s.forEach(s=>{var i="s"+s;void 0!==e[i]&&(t[i]=e[i])}),t})}T.default.setGlobal("_goodsCommonSkuList",t)}}}},"6us3":function(e,t,s){s.d(t,"a",function(){return u}),s.d(t,"b",function(){return n});var i=s("Fcif");function u(e){return(e||[]).map(e=>{var t,{v:s}=e;if(e.largeImageMode){var u=[],n=[];e.v.forEach((e,t)=>{(Math.floor(t/3)%2==0?u:n).push(e)}),s=[...u,...n],t=u.length}return Object(i.a)({},e,{v:s,topLength:t})})}function n(e,t){var s=function(e){var t=[],s=function(e){var{v:s,kS:u,kId:n}=e;s&&s.forEach(e=>{(e.previewImgUrl||e.imgUrl)&&t.push(Object(i.a)({},e,{ks:u,kId:n}))})};for(var u of e)s(u);return t}(e.tree);return{imageList:s,imageUrls:s.map(e=>e.defaultSkuImg?t.picture+"#"+e.id:e.imgUrl)}}},"9Eee":function(e,t,s){s.d(t,"b",function(){return o}),s.d(t,"a",function(){return c}),s.d(t,"c",function(){return l});var i=s("Fcif"),u=s("5Xe+"),n=s.n(u),r=s("TtQZ"),a=s("Bg0V");function o(e){var{isSkuCombSelected:t,sku:s,selectedSkuEntries:u}=e;return t?null!=s&&s.noneSku?Object(i.a)({},n()(s,["price","stockNum","pointsPrice","noneSku"]),{id:s.collectionId}):Object(r.e)(s.list,u):null}function c(e,t){var{couponId:s,pluginsResult:u,module:n,activityName:a,tradeData:o}=e,{selectedSkuEntries:c,skuTree:l}=t||{},d=Object(r.b)(c,l);return{submitAction:null==e?void 0:e.submitAction,skuScene:null==e?void 0:e.skuScene,activityName:a,skuData:o,couponId:s,pluginsResult:u,module:n,extraParams:Object(i.a)({},e,{skuNameForLog:d})}}function l(e){var{btn:t,sku:s,goods:i,selectedSkuComb:u,skuTree:n,selectedNum:r,selectedSkuEntries:o,event:l,extraData:d,messageValues:m,birthdayVal:k}=e,h=l.submitAction||t.submitAction,S=t.skuScene||l.skuScene;return c({couponId:s.couponId,pluginsResult:null==d?void 0:d.pluginsResult,module:null==l?void 0:l.module,activityName:null==l?void 0:l.activityName,submitAction:h,skuScene:S,tradeData:{goodsId:i.id,selectedSkuComb:u,messages:Object(a.c)(m),birthdayVal:k,selectedNum:r||1,cartMessages:Object(a.b)(m,s.messages)}},{skuTree:n,selectedSkuEntries:o})}},Bg0V:function(e,t,s){s.d(t,"a",function(){return n}),s.d(t,"c",function(){return r}),s.d(t,"b",function(){return a});var i=s("JijB"),u=s.n(i);function n(e,t){return void 0===t&&(t="date"),e?"datetime"===t?u()(e,"YYYY-MM-DD HH:mm"):u()(e,"YYYY-MM-DD"):""}function r(e){return e.reduce((e,t,s)=>(e["message_"+s]=t.value,e),{})}function a(e,t){return e.reduce((e,s,i)=>(t[i]&&(e[t[i].name]=s.value),e),{})}},Tr24:function(e,t,s){s.d(t,"b",function(){return u}),s.d(t,"a",function(){return n});s("Fcif"),s("gLTC"),s("lCVF");var i=s("6us3");var u=(e,t)=>{var s=null==e?void 0:e.length,{s1NoAffectPrice:i,s2NoAffectPrice:u}=t;return 1===s?!i:2===s?i&&!u||!i&&u:void 0};function n(e){var{tree:t=[],multiSkuDecision:s,skuScene:u}=e;return Object(i.a)(t)}},TtQZ:function(e,t,s){s.d(t,"g",function(){return r}),s.d(t,"e",function(){return a}),s.d(t,"d",function(){return o}),s.d(t,"h",function(){return c}),s.d(t,"b",function(){return l}),s.d(t,"c",function(){return d}),s.d(t,"f",function(){return m}),s.d(t,"a",function(){return k});var i=s("Fcif"),u=s("xers"),n=s.n(u);function r(e){var t;return!(null==e||null==(t=e[0])||!t.largeImageMode)}var a=(e,t)=>e.find(e=>function(e,t){for(var{keys:s,values:i}=t,u=0;u<s.length;u++){if(+e[s[u]]!=+i[u])return!1}return!0}(e,t))||null,o=(e,t)=>{var{keys:s,values:i}=t;return s.reduce((t,s,u)=>{if(""!==i[s]){var n=e.find(e=>e.kS===s);if(n&&n.v){var r=n.v.find(e=>e.id===+i[u]);r&&(r.skuKeyStr=n.kS,t.push(r))}}return t},[])},c=(e,t,s)=>{if(0===e.length)return!1;var{key:u,valueId:n}=s,r=Object(i.a)({},t,{[u]:n}),a=Object.keys(r).filter(e=>""!==r[e]),o=e.filter(e=>a.every(t=>String(r[t])===String(e[t]))),c=o.reduce((e,t)=>e+=t.stockNum,0),l=o.some(e=>!0!==e.customDisableSell);return c>0&&l},l=(e,t)=>((null==e?void 0:e.keys)||[]).map((s,i)=>{var u=t.find(e=>e.kS===s),n=u.v.find(t=>t.id===e.values[i]);return{k_s:s,k:u.k,k_id:u.kId,v:null==n?void 0:n.name,v_id:null==n?void 0:n.id}});function d(e){return{keys:Object.keys(e),values:Object.values(e)}}function m(e){var{sku:t,selectedSkuEntries:s}=e,{noneSku:i,tree:u}=t;return!(!i&&!((e,t)=>{var s=t.values.filter(Boolean);return e.length===s.length})(u,s))}function k(e,t,s){if(void 0===t&&(t={}),s&&!n()(s))return s;var i={};return e.tree.forEach(s=>{for(var u=s.kS,n=0,r=0;r<s.v.length;r++){var a=s.v[r].id;if(c(e.list,i,{key:u,valueId:a})&&(i[u]=a,n+=1),n>1){i[u]=t[u]||"",t[u]||delete i[u];break}}}),i}},URSu:function(e,t,s){Object.defineProperty(t,"__esModule",{value:!0});var i=s("bb6g"),u=i.__importDefault(s("h9bJ")),n=function(e,t){return void 0===t?e:"object"!=typeof e||null===e?t:(0,u.default)(e)?(s=i.__spreadArray([],e,!0),"object"==typeof t&&Object.keys(t).forEach(function(e){s[e]=n(s[e],t[e])}),s):"object"!=typeof t||null===t?i.__assign(i.__assign({},e),t):(s=i.__assign({},e),i.__spreadArray([],Object.keys(s).concat(Object.keys(t)),!0).reduce(function(e,u){var r;return i.__assign(i.__assign({},e),((r={})[u]=n(s[u],t[u]),r))},{}));var s};t.default=function(){for(var e=[],t=0;t<arguments.length;t++)e[t]=arguments[t];if(0===e.length)return{};if(1===e.length){var s=e[0];return"object"!=typeof s?s:(0,u.default)(s)?i.__spreadArray([],s,!0):i.__assign({},s)}return e.reduce(function(e,t){return null==e?i.__assign(i.__assign({},e),t):"object"!=typeof e?e:n(e,t)})}},cJj0:function(e,t,s){s.d(t,"b",function(){return i}),s.d(t,"a",function(){return u});var i={QUOTA_LIMIT:0,STOCK_LIMIT:1},u="display: block; width: 100%;"},dKdR:function(e,t,s){var i,u;s.d(t,"b",function(){return o}),s.d(t,"a",function(){return c}),function(e){e[e.forever=0]="forever",e[e.days=1]="days",e[e.weeks=2]="weeks",e[e.months=3]="months",e[e.order=4]="order"}(i||(i={})),function(e){e[e.quotaLimit=0]="quotaLimit",e[e.stockLimit=1]="stockLimit"}(u||(u={}));var n={0:"",1:"每天",2:"每周",3:"每月",4:"每单"};function r(e){var{buyWayText:t="购买"}=e;return t&&"string"==typeof t?[t.slice(0,1),t]:["购","购买"]}function a(e){var{singleQuota:t=-1}=e;return t&&t>0?t:-1}function o(e){var{quota:t=0,quotaUsed:s=0,quotaCycle:i=0,quotaUnit:u="件",startSaleNum:o=1,hideQuotaText:c=!1}=e,l=[];o>1&&l.push(""+o+u+"起售");var d=a(e),[m]=r(e),k=!c&&n[i]?n[i]:"";return d>0&&t-s>=d?l.push("一次限"+m+d+u):t>0&&l.push(k+"限"+m+t+u),l.join("，")}function c(e){var{quota:t=0,quotaUsed:s=0,quotaCycle:u=0,quotaUnit:o="件",startSaleNum:c=1,hideQuotaText:l=!1,limitType:d,action:m}=e;if("minus"===m)return c>1?"该商品"+c+o+"起售哦":"至少选择一"+o+"商品";var k=a(e),[h,S]=r(e),v=!l&&n[u]||"";if("plus"===m){if(0===d){if(k>0&&t-s>=k)return"一次最多能"+S+k+o;var b="该商品"+(u===i.order?"":"每人")+v+"限"+h+t+o;return s>0&&(b+="，\n你之前已"+S+"了"+s+o+"。"),b}return"该商品库存不足"}return""}},fSlU:function(e,t,s){s.d(t,"c",function(){return h}),s.d(t,"b",function(){return S}),s.d(t,"d",function(){return v}),s.d(t,"e",function(){return b}),s.d(t,"a",function(){return f});var i=s("Fcif"),u=s("882d"),n=s("tS13"),r=s("AGZf"),a=s("6us3"),o=s("TtQZ"),c=s("9Eee"),l=s("gLTC");function d(e){return /^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))$/i.test(e)}function m(e){e=e.trim();var t=/^((\+86)|(86))?(1)\d{10}$/.test(e),s=/^0[0-9\-]{10,13}$/.test(e),i=/^((\+852)|(852))?(5|6|8|9)\d{7}$/.test(e),u=/^((\+886)|(886)|(0))?9\d{2}-?\d{3}-?\d{3}$/.test(e);return t||s||i||u}function k(e,t){var{isSkuCombSelected:s,selectedText:u,messageValues:n,birthdayVal:r,messages:a,selectedNum:o,extraData:c}=t;return new Promise((t,r)=>{var l={validate:!0,errorMsg:""};if(0===o?l.errorMsg="商品已经无法购买啦":s?s&&(l.errorMsg=function(e){for(var{messageValues:t,messages:s}=e,i=0;i<s.length;i++){var{value:u=""}=t[i]||{},n=s[i];if(""===u){if(1==+n.required)return("image"===n.type?"上传":"填写")+n.name}else{if("tel"===n.type&&!/^\d+(\.\d+)?$/.test(u))return"请填写正确的数字格式留言";if("mobile"===n.type&&!m(u))return"请输入正确的手机号";if("email"===n.type&&!d(u))return"请填写正确的邮箱";if("id_no"===n.type&&(u.length<15||u.length>18))return"请填写正确的身份证号码"}}}({messageValues:n,messages:a})):l.errorMsg=u,l.errorMsg)return l.validate=!1,r(l);var k=Object.values((null==c?void 0:c.invalidMessage)||{});return k.length?(l.validate=!1,l.errorMsg=k[0],r(l)):t(Object(i.a)({},e,{pluginsResult:null==c?void 0:c.pluginsResult}))})}function h(e,t){var{selected:s,goods:u,sku:n}=t,{skuKeyStr:r,id:a,imgUrl:l,defaultSkuImg:d}=e,m="";l&&(m=d?u.picture+"#"+a:l);var k=r?Object(i.a)({},s,{[r]:+s[r]===a?"":a}):s,h=Object(o.c)(k),S=Object(o.f)({sku:n,selectedSkuEntries:h});return{selected:k,currentImage:m,selectedSkuEntries:h,isSkuCombSelected:S,selectedSkuComb:Object(c.b)({isSkuCombSelected:S,sku:n,selectedSkuEntries:h}),selectedSkuValues:Object(o.d)(n.tree,h)}}function S(e,t){var{goods:s,sku:i,currentImage:n}=t,{type:r,id:o}=e,c={},{imageList:l,imageUrls:d}=Object(a.b)(i,s),{previewOnClickImage:m=!0}=i;if("header"===r){var k=[s.picture,...d],h=n||s.picture;c.current=k.findIndex(e=>e===h),c.urls=k}else c.urls=[...d],c.current=l.findIndex(e=>e.id===o);if(!m)return c.imageList=l,c;c.zIndex=5001,Object(u.d)(c)}function v(e,t){var{selectedNum:s,goods:i,selectedSkuComb:u,sku:n,selectedSkuValues:r}=t;Object(l.d)(s,e,i,(null==u?void 0:u.skuId)||(null==n?void 0:n.collectionId),{selectedSkuValues:r,skuTree:n.tree})}function b(e,t){var{btn:s,sku:i,goods:u,selectedSkuComb:n,skuTree:a,selectedNum:o,selectedSkuEntries:l,event:d,extraData:m,messageValues:h,birthdayVal:S,isSkuCombSelected:v,selectedText:b,noToast:f=!1}=e,p=t||Object(c.c)({btn:s,sku:i,goods:u,selectedSkuComb:n,skuTree:a,selectedNum:o,selectedSkuEntries:l,event:d,extraData:m,messageValues:h,birthdayVal:S}),{submitAction:g,skuScene:y}=p;return k({submitAction:g,skuScene:y},{selectedNum:o,extraData:m,isSkuCombSelected:v,selectedText:b,messageValues:h,birthdayVal:S,messages:(null==i?void 0:i.messages)||[]}).then(()=>Promise.resolve(p)).catch(e=>{var{validate:t,errorMsg:s}=e;return!t&&s&&(r.a.clear(),!f&&Object(r.a)({message:s,zIndex:99999})),Promise.reject({validate:t,errorMsg:s})})}function f(e,t){var{sku:s,goods:i,multiSkuDecision:u,selectedSkuComb:r,skuTree:a,selectedNum:o,selectedSkuEntries:d,event:m,extraData:k,messageValues:h,birthdayVal:S,isSkuCombSelected:v,selectedText:f}=t;Object(l.b)(e,{sku:s,goods:i,multiSkuDecision:u,selectedSkuComb:r,skuTree:a,selectedNum:o,selectedSkuEntries:d,event:m});var p=m.submitAction||e.submitAction;if(p===n.c.CUSTOM)return Promise.resolve({eventName:"custom"});if(p===n.c.BREAK)return Promise.reject("break");var g=Object(c.c)({btn:e,sku:s,goods:i,selectedSkuComb:r,skuTree:a,selectedNum:o,selectedSkuEntries:d,event:m,extraData:k,messageValues:h,birthdayVal:S});return p===n.c.SUBSCRIBE?Promise.resolve({eventName:"submit",data:g}):b({btn:e,sku:s,goods:i,selectedSkuComb:r,skuTree:a,selectedNum:o,selectedSkuEntries:d,event:m,extraData:k,messageValues:h,birthdayVal:S,isSkuCombSelected:v,selectedText:f},g).then(()=>Promise.resolve({eventName:"submit",data:g}))}},gLTC:function(e,t,s){s.d(t,"e",function(){return l}),s.d(t,"c",function(){return d}),s.d(t,"f",function(){return m}),s.d(t,"d",function(){return k}),s.d(t,"b",function(){return h}),s.d(t,"a",function(){return S});var i=s("Fcif"),u=s("ONqW"),n=s("tS13"),r=s("gBZH"),a=s("Tr24"),o=s("TtQZ"),c=Object(u.a)();function l(e){c.log({et:"view",ei:"show_price",en:"价格标签曝光",params:Object(i.a)({},e,{component:"sku"})})}function d(e){c.log({et:"click",ei:"click_price",en:"价格标签点击",params:Object(i.a)({},e,{component:"sku"})})}function m(e,t){c.log({et:"view",ei:"show_low_stock",en:"库存紧张标签曝光",params:Object(i.a)({},e,{sku_type:t,component:"sku"})})}function k(e,t,s,u,n){var r,{id:a,title:o}=s,{selectedSkuValues:l,skuTree:d}=n,m={num:t,goods_id:a,goods_name:o,sku_id:u,sku_name:(l||[]).map(e=>{var t=d.find(t=>t.v.some(t=>t.id===e.id));return{k:t.k,k_id:t.kId,k_s:t.kS,v:e.name,v_id:e.id}})};e<t?(r=m,c.log({et:"click",ei:"goods_detail_increase_goods_num",en:"商详增加商品数量",params:Object(i.a)({},r)})):e>t&&function(e){c.log({et:"click",ei:"goods_detail_decrease_goods_num",en:"商详减少商品数量",params:Object(i.a)({},e)})}(m)}function h(e,t){var{sku:s,goods:u,multiSkuDecision:l,selectedSkuComb:d,skuTree:m,selectedNum:k,selectedSkuEntries:h,event:S}=t,v=function(e,t,s){var{multiSkuDecision:u,selectedSkuComb:n,skuTree:r,selectedNum:c,selectedSkuEntries:l,event:d}=s,m={goods_id:null==t?void 0:t.id,goods_name:null==t?void 0:t.title,goods_num:c,sku_id:(null==n?void 0:n.id)||(null==n?void 0:n.skuId)||"",sku_name:[],activity_name:d.activityName};if(e.noneSku)return m;var{hotSku:k,stockHotSku:h,skuDifferentialPrice:S}=u,v=2,b=2,f=2;if(k)v=+k.s1==+(null==n?void 0:n.s1)?0:1;else if(h){var p,g=null==(p=r[r.length-1])?void 0:p.kS;b=+h[g]==+(null==n?void 0:n[g])?0:1}return S&&(Object(a.b)(r,u)?f=0:r.find(e=>e.isShowPrice)&&(f=1)),Object(i.a)({},m,{isshow_hot:v,isshow_low:b,is_show:f,sku_name:Object(o.b)(l,r)})}(s,u,{multiSkuDecision:l,selectedSkuComb:d,skuTree:m,selectedNum:k,selectedSkuEntries:h,event:S}),{skuScene:b,auth:f}=e;if(b&&v){var p,g={et:"click",params:Object(i.a)({},v,{component:"sku"})};b===n.b.BUY?g=Object(i.a)({},g,{ei:"click_order",en:"点击确认下单"}):b===n.b.ADD_CART&&(g=Object(i.a)({},g,{ei:"click_add",en:"点击确认加购"})),c.log(g),f&&f.authScene===r.a.POINTS_BUY&&(p=v,c.log({et:"click",ei:"exchange_goods_by_score",en:"积分兑换商品",params:Object(i.a)({},p)}))}}function S(e){c.log({et:"custom",ei:"birthday_relation_net_msg",en:"生日关系网祝福语",params:Object(i.a)({},e)})}}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/Container.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.js';	define("packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("cbYr",Object.assign({},require("~/v.js").modules,{cbYr:function(e,t,r){r.r(t);var i={props:{name:String,itemKey:String,selectedKey:String},computed:{choosed(){return this.selectedKey===this.itemKey}},methods:{onSelect(){this.$emit("select",{key:this.itemKey,name:this.name})}},ud:!0},s=r("9ZMt");t.default=s.default.component(i)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/BirthdayRowItem.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/DateTimeField';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/DateTimeField.js';	define("packages/goods-core/@y/gc/components/sku/components/DateTimeField.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Fs2Y",Object.assign({},require("~/v.js").modules,{Fs2Y:function(e,t,a){a.r(t);var i={date:"选择年月日",time:"选择时间",datetime:"选择日期时间"},s={props:{message:{type:Object,default:()=>({})},value:{type:String,default:""},index:Number},data(){return{showDatePicker:!1,currentDate:"time"===this.message.type?"":new Date().getTime(),minDate:new Date(new Date().getFullYear()-150,0,1).getTime()}},computed:{title(){var{message:e}=this;return i[e.type]}},watch:{value(e){var t=e.replace(/-/g,"/");switch(this.message.type){case"time":this.currentDate=t;break;case"date":case"datetime":this.currentDate=new Date(t).getTime();}}},methods:{onClick(){var{type:e}=this.message;this.$emit("date-click",{value:this.currentDate,type:e,index:this.index,title:i[e],minDate:"time"===e?"":this.minDate})}}},r=a("9ZMt");t.default=r.default.component(s)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/DateTimeField.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/SkuAction';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/SkuAction.js';	define("packages/goods-core/@y/gc/components/sku/components/SkuAction.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("f68e",Object.assign({},require("~/v.js").modules,{f68e:function(e,t,r){r.r(t);var o={props:{opt:Object},methods:{onBtnClick(e){this.$emit("auth-click",e)},onPopupShow(e){this.$emit("user-authorize-show",e)}},ud:!0},i=r("9ZMt");t.default=i.default.component(o)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/SkuAction.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/SkuBirthday';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/SkuBirthday.js';	define("packages/goods-core/@y/gc/components/sku/components/SkuBirthday.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("RqEb",Object.assign({},require("~/v.js").modules,{RqEb:function(t,e,i){i.r(e);var a={props:{opt:Object,skuId:Number},data:()=>({birthdayText:"",birthdayKey:"",birthdayName:"",isShowBirthdayText:!1}),computed:{optVals(){var{customerRelation:t}=this.opt;return t||{}}},methods:{onSelect(t){var{key:e,name:i}=t,{blessingMessage:a={}}=this.opt;this.birthdayKey=e,this.birthdayName=i,this.birthdayText=a[e]||"",this.isShowBirthdayText=!!a[e],this.$nextTick(()=>{var t;this.baseEvent();var e=null==(t=document)?void 0:t.querySelector(".birthday-input");null==e||e.scrollIntoView()})},baseEvent(){this.$emit("change",{text:this.birthdayText,key:this.birthdayKey,name:this.birthdayName})},onMessage(t){if(void 0!==t){var{value:e=""}=t||{};this.birthdayText=e,this.$nextTick(()=>{this.baseEvent()})}}},ud:!0},s=i("9ZMt");e.default=s.default.component(a)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/SkuBirthday.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/SkuImage';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/SkuImage.js';	define("packages/goods-core/@y/gc/components/sku/components/SkuImage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("fFSP",Object.assign({},require("~/v.js").modules,{fFSP:function(e,r,t){t.r(r);var i={props:{opt:Object},methods:{onImageClick(){this.$emit("preview",{type:"header"})}},ud:!0},s=t("9ZMt");r.default=s.default.component(i)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/SkuImage.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/SkuMessage';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/SkuMessage.js';	define("packages/goods-core/@y/gc/components/sku/components/SkuMessage.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QDSz",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{QDSz:function(e,t,s){s.r(t);var a=s("Fcif"),i=s("9ZMt"),r=s("AGZf"),l=s("NHEX"),u=s.n(l),m=s("882d"),o=s("kFjl"),n={id_no:"请填写身份证号",text:"请填写留言",tel:"请填写数字",email:"请填写邮箱",date:"请选择日期",time:"请选择时间",textarea:"请填写留言",mobile:"请填写手机号"},g={id_no:"idcard",email:"text",tel:"digit",mobile:"digit"},h={props:{opt:Object,skuId:Number},data(){return{messageValues:this.resetMessageValues()}},computed:{messageList(){var{messages:e}=this.opt;return e.map(e=>Object(a.a)({},e,{placeholder:this.getPlaceholder(e),type:this.getType(e),formatter:this.getFormatter(e),required:+e.required}))}},watch:{"opt.messages"(){this.messageValues=this.resetMessageValues()},skuId(e,t){e!==t&&(this.messageValues=this.resetMessageValues())}},created(){this.messageValues=this.resetMessageValues()},methods:{onWebInput(e,t){this.onInput(e,{detail:{value:t.value}})},onInput(e,t){var{detail:{value:s}}=t,{formatter:a}=this.messageList[e],i=a(s);this.$set(this.messageValues,e,{value:i}),this.onMessage()},onDateTimerPicker(e,t){this.onInput(e,t)},onChoose(e){var{value:t}=this.messageValues[e];if(t)return this.$set(this.messageValues,e,{value:""}),void this.onMessage();Object(m.b)({sourceType:["camera","album"],sizeType:["compressed"],count:1}).then(t=>{var s=t.tempFilePaths[0];Object(o.a)({file:s,imgFile:t.tempFiles[0],success:t=>{this.$set(this.messageValues,e,{value:t.attachment_url}),this.onMessage()},fail:e=>{Object(r.a)({message:e.msg||"图片上传失败",zIndex:99999})}})})},onDateTimeClick(e){this.$emit("date-click",e)},onMessage(){this.$emit("change",this.messageValues)},resetMessageValues(){var{messageConfig:e,messages:t}=this.opt,s=u()(e,"initialMessages",{}),a=(t||[]).map(e=>({value:s[e.name]||""}));return this.onMessage(),a},getPlaceholder(e){var t=1==+e.multiple?"textarea":e.type,s=u()(this.opt.messageConfig,"placeholderMap",{});return e.placeholder||s[t]||n[t]},getType:e=>1==+e.multiple?"qq"===i.default.getEnv()?"text":"textarea":g[e.type]?g[e.type]:e.datetime>0?"datetime":e.type,getFormatter:e=>"mobile"===e.type||"tel"===e.type?function(e){return e.replace(/[^\d.]/g,"")}:function(e){return e}}};t.default=i.default.component(h)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/SkuMessage.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/SkuPrice';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/SkuPrice.js';	define("packages/goods-core/@y/gc/components/sku/components/SkuPrice.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("a5+B",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,{"a5+B":function(e,t,r){r.r(t);var a=r("8idp"),i={props:{opt:Object,themeTag:{type:Object,default:()=>({plain:!1})}},computed:{priceSmall(){var{price:e=""}=this.opt,t=((null==e?void 0:e.split("."))||[""])[0].length;return t>5?"sku__price-num-size-"+t:""},umpTags(){var{tags:e}=this.opt;return e?Object(a.a)(e.filter(e=>e.containerStyle)):[]},normalTags(){var{tags:e}=this.opt;return e?Object(a.a)(e.filter(e=>!e.containerStyle)):[]}},ud:!0},s=r("9ZMt");t.default=s.default.component(i)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/SkuPrice.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/SkuRow';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/SkuRow.js';	define("packages/goods-core/@y/gc/components/sku/components/SkuRow.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("HPPE",Object.assign({},require("~/v.js").modules,{HPPE:function(s,r,t){t.r(r);var o=t("aOlM"),e={props:{skuRow:Object,isFirst:Boolean,isLast:Boolean},data:()=>({progress:0}),computed:{skuRowClass(){return"sku-row "+(this.isFirst?"is-first":"")+" "+(this.isLast?"is-last":"")},isScroll(){var{largeImageMode:s}=this.skuRow;return s},showIndicator(){var{v:s=[]}=this.skuRow;return this.isScroll&&s.length>6},width(){if(this.isScroll){var{topLength:s}=this.skuRow;return 116*s-4+"px;"}return"auto;"},indicatorStyle(){return this.showIndicator?"transform: translate3d("+25*this.progress+"px, 0, 0)":""}},methods:{onScroll(s){if(this.showIndicator){var{scrollLeft:r,scrollWidth:t}=s.detail||s.target;this.progress=r/(t-342),Object(o.a)(this.setProgress,30)(r,t)}},setProgress(s,r){this.progress=s/(r-342)}},ud:!0},i=t("9ZMt");r.default=i.default.component(e)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/SkuRow.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/SkuRowItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/SkuRowItem.js';	define("packages/goods-core/@y/gc/components/sku/components/SkuRowItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("vl5V",Object.assign({},require("~/v.js").modules,{TtQZ:function(e,t,u){u.d(t,"g",function(){return l}),u.d(t,"e",function(){return a}),u.d(t,"d",function(){return n}),u.d(t,"h",function(){return o}),u.d(t,"b",function(){return h}),u.d(t,"c",function(){return d}),u.d(t,"f",function(){return k}),u.d(t,"a",function(){return c});var i=u("Fcif"),s=u("xers"),r=u.n(s);function l(e){var t;return!(null==e||null==(t=e[0])||!t.largeImageMode)}var a=(e,t)=>e.find(e=>function(e,t){for(var{keys:u,values:i}=t,s=0;s<u.length;s++){if(+e[u[s]]!=+i[s])return!1}return!0}(e,t))||null,n=(e,t)=>{var{keys:u,values:i}=t;return u.reduce((t,u,s)=>{if(""!==i[u]){var r=e.find(e=>e.kS===u);if(r&&r.v){var l=r.v.find(e=>e.id===+i[s]);l&&(l.skuKeyStr=r.kS,t.push(l))}}return t},[])},o=(e,t,u)=>{if(0===e.length)return!1;var{key:s,valueId:r}=u,l=Object(i.a)({},t,{[s]:r}),a=Object.keys(l).filter(e=>""!==l[e]),n=e.filter(e=>a.every(t=>String(l[t])===String(e[t]))),o=n.reduce((e,t)=>e+=t.stockNum,0),h=n.some(e=>!0!==e.customDisableSell);return o>0&&h},h=(e,t)=>((null==e?void 0:e.keys)||[]).map((u,i)=>{var s=t.find(e=>e.kS===u),r=s.v.find(t=>t.id===e.values[i]);return{k_s:u,k:s.k,k_id:s.kId,v:null==r?void 0:r.name,v_id:null==r?void 0:r.id}});function d(e){return{keys:Object.keys(e),values:Object.values(e)}}function k(e){var{sku:t,selectedSkuEntries:u}=e,{noneSku:i,tree:s}=t;return!(!i&&!((e,t)=>{var u=t.values.filter(Boolean);return e.length===u.length})(s,u))}function c(e,t,u){if(void 0===t&&(t={}),u&&!r()(u))return u;var i={};return e.tree.forEach(u=>{for(var s=u.kS,r=0,l=0;l<u.v.length;l++){var a=u.v[l].id;if(o(e.list,i,{key:s,valueId:a})&&(i[s]=a,r+=1),r>1){i[s]=t[s]||"",t[s]||delete i[s];break}}}),i}},vl5V:function(e,t,u){u.r(t);var i=u("Fcif"),s=u("KEq0"),r=u.n(s),l=u("TtQZ"),a=u("lCVF"),n=u.n(a),o=u("9ZMt"),h=u("Nvad"),d={props:{updateTime:Number,skuValue:{type:Object,default:()=>({})},skuKeyStr:String,largeImageMode:Boolean,index:Number,topLength:Number,disableSoldoutSku:{type:Boolean,default:!0},theme:Object,multiSkuDecision:{type:Object,default:()=>({})},selectedSku:{type:Object,default:()=>({})},price:{type:Number,default:0},labelData:{type:Object,default:()=>({})}},logicData(){return{skuList:this.getSkuList()}},computed:{showSoldOutTag(){return!(!this.skuList.length||!1!==this.disableSoldoutSku)&&!Object(l.h)(this.skuList,this.selectedSku,{key:this.skuKeyStr,valueId:this.skuValue.id})},choosable(){return!1===this.disableSoldoutSku||0!==this.skuList.length&&Object(l.h)(this.skuList,this.selectedSku,{key:this.skuKeyStr,valueId:this.skuValue.id})},lastStyle(){return this.largeImageMode&&(this.index+1)%this.topLength==0?"margin-right: 0px;":""},showImage(){return this.skuImage&&!this.skuValue.defaultSkuImg},skuImage(){return this.skuValue.imgUrl?r()(this.skuValue.imgUrl,"small"):""},choosed(){return this.skuValue.id===+this.selectedSku[this.skuKeyStr]},hotLabel(){var{hotSku:e}=this.multiSkuDecision,t=this.labelData.hotRow===this.skuKeyStr;return this.choosable&&t&&this.skuValue.id===e[this.skuKeyStr]},stockLabel(){var{showStockLabel:e,finalRow:t}=this.labelData,{stockHotSku:u}=this.multiSkuDecision,i=e&&t===this.skuKeyStr;return this.choosable&&i&&this.skuValue.id===u[this.skuKeyStr]},itemPrice(){var{finalRow:e,showPriceLabel:t}=this.labelData;return e===this.skuKeyStr&&t&&this.choosable?Object(h.b)(n()(this.price||0)):""}},watch:{updateTime(){this.skuList=this.getSkuList()}},methods:{onSelect(){if(this.choosable){var e=Object(i.a)({},this.skuValue,{skuKeyStr:this.skuKeyStr});this.$emit("select",e)}},onPreview(){this.$emit("preview",{type:"row-item",id:this.skuValue.id})},getSkuList:()=>o.default.getGlobal("_goodsCommonSkuList")||[]},ud:!0};t.default=o.default.component(d)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/SkuRowItem.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/SkuRowWrap';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.js';	define("packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KhsG",Object.assign({},require("../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{"6us3":function(e,t,i){i.d(t,"a",function(){return r}),i.d(t,"b",function(){return u});var n=i("Fcif");function r(e){return(e||[]).map(e=>{var t,{v:i}=e;if(e.largeImageMode){var r=[],u=[];e.v.forEach((e,t)=>{(Math.floor(t/3)%2==0?r:u).push(e)}),i=[...r,...u],t=r.length}return Object(n.a)({},e,{v:i,topLength:t})})}function u(e,t){var i=function(e){var t=[],i=function(e){var{v:i,kS:r,kId:u}=e;i&&i.forEach(e=>{(e.previewImgUrl||e.imgUrl)&&t.push(Object(n.a)({},e,{ks:r,kId:u}))})};for(var r of e)i(r);return t}(e.tree);return{imageList:i,imageUrls:i.map(e=>e.defaultSkuImg?t.picture+"#"+e.id:e.imgUrl)}}},KhsG:function(e,t,i){i.r(t);var n=i("Fcif"),r=i("+I+c"),u=i("Tr24"),s=i("gLTC"),c=i("/ko+"),o=i("xers"),a=i.n(o),l=i("9ZMt"),d=["noUpdate","priceMap"],k={props:{opt:Object,selected:Object},data:()=>({labelData:{finalRow:"",hotRow:"",showPriceLabel:!1,showStockLabel:!1},priceMap:{},updateTime:Date.now()}),watch:{selected(){this.resolveSkuLabel(!1)},"opt.skuList":{handler(){this.updateTime=Date.now()},deep:!0}},created(){this.resolveSkuLabel(!0)},methods:{isInitShowPrice(){var{tree:e,multiSkuDecision:t={}}=this.opt;return(null==t?void 0:t.skuDifferentialPrice)&&(null==e?void 0:e.length)<3&&Object(u.b)(e,t)},onSelect(e){var t;this.selectValue=e,this.$emit("select",e);var{tree:i}=this.opt;null!=(t=i.find(t=>t.kS===e.skuKeyStr))&&t.isShowPrice&&Object(s.c)({is_default:this.isInitShowPrice()?0:1,show_floor:e.skuKeyStr,sku_type:this.opt.skuScene})},onPreview(e){this.$emit("preview",e)},resolveSkuLabel(e){var{multiSkuDecision:t}=this.opt;if(!a()(t)){var i=e?c.a:c.b,{activityType:u,tree:s,skuList:o,isShowOldPrice:l,scene:k,skuScene:v}=this.opt,f=i({activityType:u,multiSkuDecision:t,tree:s,list:o,isShowOldPrice:l,selected:this.selected,selectValue:this.selectValue,lastData:this.labelData,isInit:e,skuScene:v}),{noUpdate:m,priceMap:h}=f,b=Object(r.a)(f,d);m||(this.labelData=Object(n.a)({},this.labelData,b),this.priceMap=h)}}},ud:!0};t.default=l.default.component(k)},Tr24:function(e,t,i){i.d(t,"b",function(){return r}),i.d(t,"a",function(){return u});i("Fcif"),i("gLTC"),i("lCVF");var n=i("6us3");var r=(e,t)=>{var i=null==e?void 0:e.length,{s1NoAffectPrice:n,s2NoAffectPrice:r}=t;return 1===i?!n:2===i?n&&!r||!n&&r:void 0};function u(e){var{tree:t=[],multiSkuDecision:i,skuScene:r}=e;return Object(n.a)(t)}},TtQZ:function(e,t,i){i.d(t,"g",function(){return s}),i.d(t,"e",function(){return c}),i.d(t,"d",function(){return o}),i.d(t,"h",function(){return a}),i.d(t,"b",function(){return l}),i.d(t,"c",function(){return d}),i.d(t,"f",function(){return k}),i.d(t,"a",function(){return v});var n=i("Fcif"),r=i("xers"),u=i.n(r);function s(e){var t;return!(null==e||null==(t=e[0])||!t.largeImageMode)}var c=(e,t)=>e.find(e=>function(e,t){for(var{keys:i,values:n}=t,r=0;r<i.length;r++){if(+e[i[r]]!=+n[r])return!1}return!0}(e,t))||null,o=(e,t)=>{var{keys:i,values:n}=t;return i.reduce((t,i,r)=>{if(""!==n[i]){var u=e.find(e=>e.kS===i);if(u&&u.v){var s=u.v.find(e=>e.id===+n[r]);s&&(s.skuKeyStr=u.kS,t.push(s))}}return t},[])},a=(e,t,i)=>{if(0===e.length)return!1;var{key:r,valueId:u}=i,s=Object(n.a)({},t,{[r]:u}),c=Object.keys(s).filter(e=>""!==s[e]),o=e.filter(e=>c.every(t=>String(s[t])===String(e[t]))),a=o.reduce((e,t)=>e+=t.stockNum,0),l=o.some(e=>!0!==e.customDisableSell);return a>0&&l},l=(e,t)=>((null==e?void 0:e.keys)||[]).map((i,n)=>{var r=t.find(e=>e.kS===i),u=r.v.find(t=>t.id===e.values[n]);return{k_s:i,k:r.k,k_id:r.kId,v:null==u?void 0:u.name,v_id:null==u?void 0:u.id}});function d(e){return{keys:Object.keys(e),values:Object.values(e)}}function k(e){var{sku:t,selectedSkuEntries:i}=e,{noneSku:n,tree:r}=t;return!(!n&&!((e,t)=>{var i=t.values.filter(Boolean);return e.length===i.length})(r,i))}function v(e,t,i){if(void 0===t&&(t={}),i&&!u()(i))return i;var n={};return e.tree.forEach(i=>{for(var r=i.kS,u=0,s=0;s<i.v.length;s++){var c=i.v[s].id;if(a(e.list,n,{key:r,valueId:c})&&(n[r]=c,u+=1),u>1){n[r]=t[r]||"",t[r]||delete n[r];break}}}),n}},gLTC:function(e,t,i){i.d(t,"e",function(){return l}),i.d(t,"c",function(){return d}),i.d(t,"f",function(){return k}),i.d(t,"d",function(){return v}),i.d(t,"b",function(){return f}),i.d(t,"a",function(){return m});var n=i("Fcif"),r=i("ONqW"),u=i("tS13"),s=i("gBZH"),c=i("Tr24"),o=i("TtQZ"),a=Object(r.a)();function l(e){a.log({et:"view",ei:"show_price",en:"价格标签曝光",params:Object(n.a)({},e,{component:"sku"})})}function d(e){a.log({et:"click",ei:"click_price",en:"价格标签点击",params:Object(n.a)({},e,{component:"sku"})})}function k(e,t){a.log({et:"view",ei:"show_low_stock",en:"库存紧张标签曝光",params:Object(n.a)({},e,{sku_type:t,component:"sku"})})}function v(e,t,i,r,u){var s,{id:c,title:o}=i,{selectedSkuValues:l,skuTree:d}=u,k={num:t,goods_id:c,goods_name:o,sku_id:r,sku_name:(l||[]).map(e=>{var t=d.find(t=>t.v.some(t=>t.id===e.id));return{k:t.k,k_id:t.kId,k_s:t.kS,v:e.name,v_id:e.id}})};e<t?(s=k,a.log({et:"click",ei:"goods_detail_increase_goods_num",en:"商详增加商品数量",params:Object(n.a)({},s)})):e>t&&function(e){a.log({et:"click",ei:"goods_detail_decrease_goods_num",en:"商详减少商品数量",params:Object(n.a)({},e)})}(k)}function f(e,t){var{sku:i,goods:r,multiSkuDecision:l,selectedSkuComb:d,skuTree:k,selectedNum:v,selectedSkuEntries:f,event:m}=t,h=function(e,t,i){var{multiSkuDecision:r,selectedSkuComb:u,skuTree:s,selectedNum:a,selectedSkuEntries:l,event:d}=i,k={goods_id:null==t?void 0:t.id,goods_name:null==t?void 0:t.title,goods_num:a,sku_id:(null==u?void 0:u.id)||(null==u?void 0:u.skuId)||"",sku_name:[],activity_name:d.activityName};if(e.noneSku)return k;var{hotSku:v,stockHotSku:f,skuDifferentialPrice:m}=r,h=2,b=2,S=2;if(v)h=+v.s1==+(null==u?void 0:u.s1)?0:1;else if(f){var p,g=null==(p=s[s.length-1])?void 0:p.kS;b=+f[g]==+(null==u?void 0:u[g])?0:1}return m&&(Object(c.b)(s,r)?S=0:s.find(e=>e.isShowPrice)&&(S=1)),Object(n.a)({},k,{isshow_hot:h,isshow_low:b,is_show:S,sku_name:Object(o.b)(l,s)})}(i,r,{multiSkuDecision:l,selectedSkuComb:d,skuTree:k,selectedNum:v,selectedSkuEntries:f,event:m}),{skuScene:b,auth:S}=e;if(b&&h){var p,g={et:"click",params:Object(n.a)({},h,{component:"sku"})};b===u.b.BUY?g=Object(n.a)({},g,{ei:"click_order",en:"点击确认下单"}):b===u.b.ADD_CART&&(g=Object(n.a)({},g,{ei:"click_add",en:"点击确认加购"})),a.log(g),S&&S.authScene===s.a.POINTS_BUY&&(p=h,a.log({et:"click",ei:"exchange_goods_by_score",en:"积分兑换商品",params:Object(n.a)({},p)}))}}function m(e){a.log({et:"custom",ei:"birthday_relation_net_msg",en:"生日关系网祝福语",params:Object(n.a)({},e)})}}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/SkuRowWrap.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/SkuStepper';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/SkuStepper.js';	define("packages/goods-core/@y/gc/components/sku/components/SkuStepper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("U32u",Object.assign({},require("~/v.js").modules,{U32u:function(t,e,r){r.r(e);var i=r("Fcif"),u=r("KrsW"),n=r("AGZf"),a=r("cJj0"),s=r("dKdR"),o={mixins:[u.b.externalClassesMixin(["custom-class"])],props:{opt:Object},methods:{getStepperValid(t){var{startSaleNum:e,quota:r,quotaUsed:u,limitType:n,customOverLimit:o}=this.opt;if(o)return Object(s.a)(Object(i.a)({},this.opt,{action:t}));if("minus"===t)return e>1?e+"件起售":"至少选择一件";if("plus"===t){var c=u>0?"，你已购买"+u+"件":"";a.b.QUOTA_LIMIT;return"库存不足"}},onOverLimit(t){var e=this.getStepperValid(t);e&&(Object(n.a)({message:e,zIndex:99999}),this.$emit("over-limit",{validate:!1,errorMsg:e}))},onChange(t){var e=parseInt(t,10),{stepperMinLimit:r,stepperLimit:i}=this.opt;e<r||r>i?e=r:e>i&&(e=i),this.$emit("change",e)}},ud:!0},c=r("9ZMt");e.default=c.default.component(o)},cJj0:function(t,e,r){r.d(e,"b",function(){return i}),r.d(e,"a",function(){return u});var i={QUOTA_LIMIT:0,STOCK_LIMIT:1},u="display: block; width: 100%;"},dKdR:function(t,e,r){var i,u;r.d(e,"b",function(){return o}),r.d(e,"a",function(){return c}),function(t){t[t.forever=0]="forever",t[t.days=1]="days",t[t.weeks=2]="weeks",t[t.months=3]="months",t[t.order=4]="order"}(i||(i={})),function(t){t[t.quotaLimit=0]="quotaLimit",t[t.stockLimit=1]="stockLimit"}(u||(u={}));var n={0:"",1:"每天",2:"每周",3:"每月",4:"每单"};function a(t){var{buyWayText:e="购买"}=t;return e&&"string"==typeof e?[e.slice(0,1),e]:["购","购买"]}function s(t){var{singleQuota:e=-1}=t;return e&&e>0?e:-1}function o(t){var{quota:e=0,quotaUsed:r=0,quotaCycle:i=0,quotaUnit:u="件",startSaleNum:o=1,hideQuotaText:c=!1}=t,d=[];o>1&&d.push(""+o+u+"起售");var f=s(t),[m]=a(t),p=!c&&n[i]?n[i]:"";return f>0&&e-r>=f?d.push("一次限"+m+f+u):e>0&&d.push(p+"限"+m+e+u),d.join("，")}function c(t){var{quota:e=0,quotaUsed:r=0,quotaCycle:u=0,quotaUnit:o="件",startSaleNum:c=1,hideQuotaText:d=!1,limitType:f,action:m}=t;if("minus"===m)return c>1?"该商品"+c+o+"起售哦":"至少选择一"+o+"商品";var p=s(t),[l,v]=a(t),h=!d&&n[u]||"";if("plus"===m){if(0===f){if(p>0&&e-r>=p)return"一次最多能"+v+p+o;var q="该商品"+(u===i.order?"":"每人")+h+"限"+l+e+o;return r>0&&(q+="，\n你之前已"+v+"了"+r+o+"。"),q}return"该商品库存不足"}return""}}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/SkuStepper.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/SkuStock';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/SkuStock.js';	define("packages/goods-core/@y/gc/components/sku/components/SkuStock.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("KZ0r",Object.assign({},require("~/v.js").modules,{KZ0r:function(r,e,t){t.r(e);var u={props:{opt:Object},ud:!0},s=t("9ZMt");e.default=s.default.component(u)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/SkuStock.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/components/SkuTag';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/components/SkuTag.js';	define("packages/goods-core/@y/gc/components/sku/components/SkuTag.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("05kt",Object.assign({},require("~/v.js").modules,{"05kt":function(e,t,r){r.r(t);var a={props:{tags:{type:Array,default:()=>[]},round:{type:Boolean,default:!1},plain:{type:Boolean,default:!1}},ud:!0},u=r("9ZMt");t.default=u.default.component(a)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/components/SkuTag.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.js';	define("packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("rGq+",Object.assign({},require("~/v.js").modules,{"rGq+":function(o,t,i){i.r(t);var s=i("+66q"),u={props:{opt:Object},computed:{hasCouponTips(){var{couponSkuPrices:o=[]}=this.opt.couponTips;return o.length>0},showCoupon(){var o=!this.opt.skuId&&!this.opt.noneSku;return this.hasCouponTips&&!o},showNotEnoughCouponTip(){if(!(!this.opt.skuId&&!this.opt.noneSku)){var{type:o}=this.opt.currentActivity||{};if(o!==s.k.INSOURCING_FISSION)return!1;var{skuPrices:t,havingInSourcingCouponNum:i}=this.opt.currentActivity,u=t.find(o=>o.skuId===this.opt.skuId);if(u){var{needInSourcingCouponNum:n}=u;if(i<n*this.opt.skuNum)return n*this.opt.skuNum}}return!1},text(){if(this.hasCouponTips){var{skuId:o}=this.opt,{couponSkuPrices:t=[]}=this.opt.couponTips;if(this.opt.noneSku){var i=t[0].unitCopywriting.replace("折","");return t.length&&" "+t[0].useThresholdAndValueCopywriting+i+" "}if(o){var s,u=t.find(t=>t.skuId===o),n=null==u||null==(s=u.unitCopywriting)?void 0:s.replace("折","");return u&&" "+u.useThresholdAndValueCopywriting+n+"  "}return""}},show(){return this.showCoupon||this.showNotEnoughCouponTip}},watch:{showNotEnoughCouponTip(){this.setValidateMessage()},show(o){this.$emit("visible",o)}},methods:{setValidateMessage(){this.showNotEnoughCouponTip&&this.$emit("change",{name:"couponTips",priority:70,invalidMessage:{couponTips:"内购券不足，请分享活动或商品获取更多内购劵"}})}},ud:!0},n=i("9ZMt");t.default=n.default.component(u)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/extra-components/coupon-tips/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.js';	define("packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("QhJS",Object.assign({},require("~/v.js").modules,{QhJS:function(e,t,r){r.r(t);var a={props:{dates:{type:Object,default:()=>({})},activeMonth:{type:Object,default:()=>({})},activeId:{type:String,default:""}},data:()=>({week:["日","一","二","三","四","五","六"]}),computed:{renderDays(){var{year:e=0,month:t=0,days:r=[]}=this.dates,a=new Date(e,t,0).getDate();if(r.length!==a)throw new Error("传入的日期数据不对");var d=new Date(e+"/"+t+"/"+r[0].date);if("Invalid Date"===d.toString())throw new Error("传入的日期数据不能被格式化");for(var n=d.getDay(),i=[],s=0;s<n;s++)i.push({date:-1,id:-1});return i.concat(r)}},methods:{onItemClick(e,t){var r=this.renderDays.filter((e,r)=>r<t+4&&r>=t);this.$emit("select",{date:e,index:t,nearDateList:r})}},ud:!0},d=r("9ZMt");t.default=d.default.component(a)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/extra-components/ecard/date-calendar/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/extra-components/ecard/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.js';	define("packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("zKK8",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{zKK8:function(t,e,a){a.r(e);var i=a("Fcif"),s=a("AGZf"),c=a("US/N"),r=a("JijB"),n=a.n(r),d=a("jBaK"),h={props:{opt:Object},data(){var t=new Date;return{showInstructions:!1,skuExtraList:[],selectedDate:{},calendarData:{},activeMonth:{year:t.getFullYear(),name:t.getMonth()+1}}},logicData:()=>({requestData:{},cache:{}}),watch:{opt:{handler(){this.init()},immediate:!0},"opt.ecard.isPriceCalendar":{handler(){this.setPluginsData()},immediate:!0}},methods:{init(){var t,{showInstructions:e=!0,ecard:a}=this.opt;this.showInstructions=e&&(null==a||null==(t=a.instructions)?void 0:t.length),this.getDateList()},getDateList(){var t;if(null!=(t=this.opt.ecard)&&t.isPriceCalendar){var{stockDate:e,activityPrice:a,originPrice:i,nearDateList:s,stockNum:c}=this.selectedDate,{goodsId:r,alias:n,activityInfo:d,skuId:h,noneSku:l=!1,price:o,selectedSkuComb:u}=this.opt;(this.lastSelectedSkuComb&&!u||!this.lastSelectedSkuComb&&u||this.lastSelectedSkuComb&&u&&this.lastSelectedSkuComb.skuId!==u.skuId)&&Object.keys(this.selectedDate).length&&this.onDateSelect({}),this.lastSelectedSkuComb=u,l||u?(this.requestData={activityAlias:(null==d?void 0:d.activityAlias)||"",activityType:(null==d?void 0:d.activityType)||0,itemSkuId:h,alias:n,itemId:r},this.fetDateList()):this.fetMockDateList(o)}},fetMockDateList(t){this.calendarData=Object(d.c)(t,this.opt.ecard),this.isRequesting=!1},fetDateList(){var t;if(null!=(t=this.opt.ecard)&&t.isPriceCalendar&&!this.isRequesting){if(this.cache&&this.cache[this.requestData.itemSkuId])return Object(d.b)(this.cache[this.requestData.itemSkuId],this.opt.ecard),void(this.calendarData=this.cache[this.requestData.itemSkuId]);this.isRequesting=!0;var e=new Date;e.setMonth(e.getMonth()+4),e.setDate(0);var a=Object(i.a)({},this.requestData||{},{beginDate:n()(new Date,"YYYY-MM-DD"),endDate:n()(e,"YYYY-MM-DD"),kdtId:this.opt.kdtId});return Object(c.default)({path:"/wscshop/goods-api/list-date.json",methods:"GET",data:a}).then(t=>{this.isRequesting=!1,this.calendarData=Object(d.a)(t,this.opt.ecard),this.cache[this.requestData.itemSkuId]=this.calendarData}).catch(t=>{this.isRequesting=!1,Object(s.a)({message:t.msg,zIndex:99999})})}},onDateSelect(t){this.selectedDate=t,this.setPluginsData()},onMonthSelect(t){var{name:e,year:a}=t;this.activeMonth={name:+e,year:+a}},getValidteMessage(){return this.selectedDate.dateSkuId?{}:{ecard:"亲，请选择要购买的日期"}},setPluginsData(){var t,e;if(null!=(t=this.opt)&&null!=(e=t.ecard)&&e.isPriceCalendar){var a={ecard:null},i={price:-1},{stockNum:s,nearDateList:c,stockDate:r,dateSkuId:n,activityPrice:d,originPrice:h}=this.selectedDate;n&&(a.ecard={appointmentTime:r,dateSkuId:n,nearDateList:c,stockNum:s},i={price:d||h,oldPrice:h||this.opt.oldPrice,stockNum:s}),this.$emit("change",{name:"ecard",priority:40,pluginsResult:a,invalidMessage:this.getValidteMessage(),view:i})}}},ud:!0},l=a("9ZMt");e.default=l.default.component(h)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/extra-components/ecard/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.js';	define("packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("u2TG",Object.assign({},require("~/v.js").modules,{u2TG:function(t,e,a){a.r(e);var r=a("Fcif"),i={props:{itemPreOrderTimeStr:{type:String,default:""},calendarData:{type:Object,default:()=>({})},activeMonth:{type:Object,default:()=>({})},activeDateId:{type:String,default:""}},computed:{activeItem(){var{year:t,name:e}=this.activeMonth;return(this.calendarData.monthDataList||[]).filter(a=>+a.year===t&&+a.month===e).pop()}},methods:{onMonthClick(t){this.$emit("select-month",t)},onCalendarSelect(t){var{nearDateList:e}=t;if(e.length<4){var{year:a,name:i}=this.activeMonth,n=(this.calendarData.monthDataList||[]).filter(t=>+t.year===a&&+t.month===i+1).pop();if(n&&n.days&&n.days.length){var c=4-e.length,s=n.days.slice(0,c);e=e.concat(s)}}this.$emit("select-date",Object(r.a)({},t.date,{nearDateList:e}))}},ud:!0},n=a("9ZMt");e.default=n.default.component(i)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/extra-components/ecard/price-calendar/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.js';	define("packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Y5Kn",Object.assign({},require("~/v.js").modules,{Y5Kn:function(r,e,t){t.r(e);var u={props:{opt:Object},ud:!0},n=t("9ZMt");e.default=n.default.component(u)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/extra-components/estimate-price/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.js';	define("packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("aK1G",Object.assign({},require("~/v.js").modules,{aK1G:function(t,e,s){s.r(e);var i={props:{attribute:Object,skuValue:Object,selectedStr:String,disabled:Boolean},computed:{isChoosed(){var{kId:t}=this.attribute,e=t+":"+this.skuValue.id;return this.selectedStr&&this.selectedStr.indexOf(e)>-1}},methods:{onSelect(){this.disabled||this.$emit("select",{attribute:this.attribute,skuValue:this.skuValue})}},ud:!0},r=s("9ZMt");e.default=r.default.component(i)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/Item.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.js';	define("packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("g5RE",Object.assign({},require("~/v.js").modules,{g5RE:function(t,e,i){i.r(e);var s=i("Fcif"),r=i("US/N"),l=["discount","points","timelimitedDiscount","seckill","luckyDrawGroup","inSourcingFission","helpCut"],d=["seckill","inSourcingFission"],c={props:{opt:Object},data:()=>({selected:{},selectedStr:"",unSelectNameList:[],selectValueList:[],originPrice:{},totalPrice:0,diffPrice:{}}),computed:{skuId(){return this.opt.skuId}},watch:{opt:{handler(){this.init()},immediate:!0},skuId(){var{skuId:t,price:e}=this.opt;this.originPrice[t]||(this.originPrice[t]=e),this.setPluginData()}},methods:{init(){var{goodsId:t,goodsAttributes:e,skuId:i,price:s}=this.opt;t!==this.goodsId&&null!=e&&e.length&&this.resetData(t),this.originPrice[i]||(this.originPrice[i]=s),this.setPluginData()},getUnSelectNameList(){this.unSelectNameList=[],(this.opt.goodsAttributes||[]).forEach(t=>{var{kId:e,k:i}=t,s=this.selected[e];(!s||s.length<1)&&this.unSelectNameList.push(i)})},setSeletedValue(){var t=Object.keys(this.selected).reduce((t,e)=>((this.selected[e]||[]).forEach(i=>{t+=e+":"+i+";"}),t),"");this.selectedStr=t},getUpdatePrice(t){var e,{activityName:i,goodsId:c,skuId:a,kdtId:h}=t;if(this.unSelectNameList.length)return Promise.resolve(-1);var o=l.indexOf(i)>-1,u=Object.values(this.diffPrice).reduce((t,e)=>e?t+e:t,this.originPrice[a]||0);if(!o)return Promise.resolve(u);var n=((null==(e=this.opt)?void 0:e.goodsAttributes)||[]).map(t=>{var e=t.v.filter(e=>(this.selected[t.kId]||"").indexOf(e.id)>-1);return Object(s.a)({},t,{v:e})}),p=this.opt.activityInfo||{},g="";g=d.indexOf(p.activityType)>-1?p.activityAlias:""+(p.activityId||"");var f={type:p.activityType||"",identification:g};return Object(r.default)({path:"/wscgoods/detail-api/calculate-price.json",method:"POST",data:{itemId:c,skuId:a,itemSalePropList:JSON.stringify(n),activity:JSON.stringify(f),kdtId:h}}).then(t=>!t||void 0===t.umpTotalPrice&&void 0===t.pointNum?Promise.resolve(u):Promise.resolve(t.umpTotalPrice||0))},getValidteMessage(){if(this.unSelectNameList.length){var t=(this.opt.goodsAttributes||[]).reduce((t,e)=>(!1!==e.isNecessary&&(t[e.kId]=e.k),t),{}),e=Object.keys(t).filter(t=>!this.selected[t]||this.selected[t].length<1).map(e=>t[e]);if(e.length)return{goodsAttributes:"请选择"+e.join("；")}}return{}},setPluginData(){var t,e;if(null!=(t=this.opt)&&null!=(e=t.goodsAttributes)&&e.length){var{activityName:i,goodsId:s,kdtId:r,skuId:l}=this.opt;this.setSeletedValue(),this.getUnSelectNameList(),this.getUpdatePrice({activityName:i,goodsId:s,kdtId:r,skuId:l}).then(t=>{this.$emit("change",{name:"goodsAttributes",priority:20,pluginsResult:{goodsAttributes:this.selected},invalidMessage:this.getValidteMessage(),view:{price:t,selectTextExtra:{selectValueList:this.selectValueList,unSelectNameList:this.unSelectNameList}}})})}},onSelect(t){var{attribute:e,skuValue:i}=t,{kId:s,isMultiple:r,v:l}=e,{id:d,name:c,price:a}=i,h=this.selected[s];if(h&&0!==h.length){if(h.indexOf(d)>-1)this.totalPrice-=a,this.diffPrice[d]=void 0,this.selected[s].splice(h.indexOf(d),1),this.selectValueList.splice(this.selectValueList.indexOf(c),1);else if(h.length>0&&r)this.selected[s].push(d),this.totalPrice+=a,this.diffPrice[d]=a,this.selectValueList.push(c);else if(h.length>0&&!r){var o=l.filter(t=>t.id===h[0]).pop();this.selected[s]=[d],this.totalPrice=this.totalPrice-o.price+a,this.diffPrice[h[0]]=void 0,this.diffPrice[d]=a,this.selectValueList.splice(this.selectValueList.indexOf(o.name),1),this.selectValueList.push(c)}}else this.selected[s]=[d],this.totalPrice+=a,this.diffPrice[d]=a,this.selectValueList.push(c);this.setPluginData()},resetData(t){var e={},i=[];this.originPrice={},this.totalPrice=0,this.diffPrice={};var r=this.selected;(this.opt.goodsAttributes||[]).forEach(t=>{var s,l=r[t.kId]||(null==(s=this.opt.selected)?void 0:s[t.kId]);t.v&&1===t.v.length&&!l&&(e[t.kId]=[t.v[0].id],i.push(t.v[0].name),this.totalPrice+=t.v[0].price,this.diffPrice[t.v[0].id]=t.v[0].price),l&&l.length&&(e[t.kId]=[],t.v.forEach(s=>{l.indexOf(s.id)>-1&&(i.push(s.name),e[t.kId].push(s.id),this.totalPrice+=s.price,this.diffPrice[s.id]=s.price)}))}),this.selected=Object(s.a)({},e),this.goodsId=t}},ud:!0},a=i("9ZMt");e.default=a.default.component(c)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/extra-components/goods-attributes/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.js';	define("packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("C0vF",Object.assign({},require("~/v.js").modules,{C0vF:function(e,r,i){i.r(r);var t=i("Fcif"),s=i("NHEX"),a=i.n(s),d=i("jmjq"),u=i.n(d),c={props:{opt:Object},data:()=>({isLadderGroupon:!1,ladderList:[],curLadder:-1}),watch:{opt:{handler(){this.init()},immediate:!0}},methods:{init(){this.isLadderGroupon=!!this.opt.ladderGroupOn&&"ladderGroupOn"===this.opt.activityName,this.ladderList=this.getLadderList(),this.setPluginsData()},getLadderList(){var{skuId:e,ladderGroupOn:r,noneSku:i}=this.opt,s=a()(r,"ladderList",{});if(!1==!!e&&!i){var d=(e=>{var r={};return Object.keys(e).forEach(i=>{e[i].forEach(e=>{r[e.scale]?r[e.scale].push(e.skuPrice):r[e.scale]=[e.skuPrice]})}),r})(s);return Object.keys(d).map(e=>{var r=d[e],i=Math.max(...r),t=Math.min(...r);return i===t?{scale:e,skuPriceString:u()(t)}:{scale:e,skuPriceString:u()(t)+"起"}})}var c=s[e];return c&&c.length?c.map(e=>Object(t.a)({},e,{skuPriceString:u()(e.skuPrice)})):[]},getValidteMessage(){return this.isLadderGroupon&&-1===this.curLadder?{ladderGroupOn:"请选择拼团类型"}:{}},setPluginsData(){var{noneSku:e,selectedSkuComb:r,ladderGroupOn:i}=this.opt;if(i)if(this.isLadderGroupon){var t={},s=!e&&null===r,a={showPriceRange:-1===this.curLadder};-1===this.curLadder||s||(t.ladderGroupOn={scale:this.ladderList[this.curLadder].scale},a={price:this.ladderList[this.curLadder].skuPrice,minPrice:this.ladderList[this.curLadder].skuPrice,maxPrice:this.ladderList[this.curLadder].skuPrice,showPriceRange:!1}),this.$emit("change",{name:"ladderGroupOn",priority:50,pluginsResult:t,invalidMessage:this.getValidteMessage(),view:a})}else this.$emit("change",{name:"ladderGroupOn",priority:50,view:{}})},onSelect(e){this.isSelect=!0,this.curLadder===e?this.curLadder=-1:this.curLadder=e,this.setPluginsData()}},ud:!0},n=i("9ZMt");r.default=n.default.component(c)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/extra-components/ladder-groupon/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.js';	define("packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("CF91",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{CF91:function(e,t,i){i.r(t);var s=i("NHEX"),r=i.n(s),u=i("eDYq"),o={name:"PeriodBuyTips",props:{opt:Object},data:()=>({tips:""}),watch:{opt:{handler(){this.setTips()},immediate:!0}},methods:{getPeriodbuyNum(){var e=r()(this.opt,"periodBuy.periodSku",[]);if(1===e.length)return e[0].num;var t="",{selectedId:i=0}=this.opt;return!i||e.length<1||e.some(e=>e.skuId===i&&(t=e.num,!0)),t},setTips(){var{period:e}=this.opt.periodBuy||{},t=this.getPeriodbuyNum();if(t){var i=this.opt.skuNum*t;this.tips=u.b[e]?u.b[e]+"1期，共"+t+"期，共"+i+"件":"共"+t+"期，共"+i+"件"}else this.tips=""}},ud:!0},d=i("9ZMt");t.default=d.default.component(o)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/extra-components/period-buy/Tips.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.js';	define("packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("k0sZ",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{k0sZ:function(e,i,t){t.r(i);var s=t("eDYq"),r={props:{opt:Object},data:()=>({deliverTimeId:"",skuExtraList:[]}),watch:{opt:{handler(){this.setInitData()},immediate:!0}},methods:{setInitData(){var{deliveryTimeList:e=[],period:i=0}=this.opt.periodBuy||{};this.skuExtraList=e.map(e=>({id:e,name:s.a[i][e]})),this.setPluginsData()},getValidteMessage(){return this.opt.periodBuy&&""===this.deliverTimeId?{periodBuy:"请选择配送方式"}:{}},setPluginsData(){var e;if(null!=(e=this.opt)&&e.periodBuy){var i=""!==this.deliverTimeId?{deliverTimeId:this.deliverTimeId}:null,t=[{text:"周期购"},...(this.opt.tags||[])];this.$emit("change",{name:"periodBuy",priority:30,pluginsResult:{periodBuy:i},invalidMessage:this.getValidteMessage(),view:{tags:t,hideStock:!0,stepperTitle:"每期配送数量"}})}},onSelect(e){var i=this.deliverTimeId===e?"":e;this.deliverTimeId=i,this.setPluginsData()}},ud:!0},a=t("9ZMt");i.default=a.default.component(r)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/extra-components/period-buy/index.js");
 		__wxRoute = 'packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.js';	define("packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("hoLk",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,{hoLk:function(t,e,s){s.r(e);var o=s("ONqW"),a=s("7p7D"),i=s("XV13"),n={props:{opt:Object},data:()=>({resultInfo:null}),computed:{pointInfo(){return this.resultInfo?Object(i.a)(this.resultInfo):null}},watch:{opt:{handler(){this.initData()},immediate:!0}},methods:{initData(){this.opt.show&&this.opt.alias&&Object(a.a)({alias:this.opt.alias}).then(t=>{if(t){this.resultInfo=t;var e={userCount:t.userCount,type:this.pointInfo.typeName,tagCount:t.tags.length,tagContent:t.tags,component:"sku"};Object(o.a)().log({et:"view",ei:"goods_sku_selling_point_view",en:"sku面板评价标签曝光",pt:"g",params:e})}}).catch(t=>{})}},ud:!0},u=s("9ZMt");e.default=u.default.component(n)}})); 
 			}); 	require("packages/goods-core/@y/gc/components/sku/extra-components/selling-point/index.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Vj+C",Object.assign({},require("~/v.js").modules,{"Vj+C":function(r,o,e){e.r(o);var t={name:"ReviewRate",props:{count:Number,size:String,score:Number,color:String,voidColor:String},computed:{scoreList(){for(var r=[],o=1;o<=this.count;o++){var e=this.score>o&&this.score<o+1,t=o<=this.score&&!e?this.color:this.voidColor;r.push({color:t,isHalf:e,voidColor:this.color})}return r}},ud:!0},s=e("9ZMt");o.default=s.default.component(t)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/Rate.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("SOdg",Object.assign({},require("~/v.js").modules,{SOdg:function(t,e,a){a.r(e);var i=a("Fcif"),r=a("ONqW"),s=a("YeA1"),u={props:{alias:String,kdtId:Number,count:{type:Number,default:0},rate:{type:Number,default:0},listParams:{type:Object,default:()=>({})}},computed:{cellValue(){return this.count>0?this.rate>0?"好评率："+this.rate+"%":"查看全部":"暂无评价"},cellTitle(){return"商品评价"+(this.count>0?" ("+this.count+")":"")},showLink(){return this.count>0}},methods:{toEvaluationList(){if(Object(r.a)().log({et:"click",ei:"customer_reviews",en:"点击评价"}),0!==this.count){var{alias:t,kdtId:e}=this,a=Object(i.a)({},this.listParams,{showSummaryTag:!0,kdtId:e,alias:t});Object(s.a)().dmc.navigate("GoodsEvaluationList",a)}}},ud:!0},c=a("9ZMt");e.default=c.default.component(u)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewCell.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("o0vd",Object.assign({},require("~/v.js").modules,{o0vd:function(t,e,a){a.r(e);var i=a("Fcif"),s=a("YeA1"),o=a("ONqW"),d={name:"ReviewDetail",props:{list:Array,tags:Array,alias:String,goodsId:Number,kdtId:Number,memberLabel:Number,listParams:Object,themeTag:Object},watch:{"list.length":{immediate:!0,handler(){var t;if((null==(t=this.list)?void 0:t.length)>=2){var{picturesList:e=[],content:a=""}=this.list[1]||{};Object(o.a)().log({et:"view",ei:"goods_eva_second_view",en:"商详第2条评价曝光",pt:"g",pi:this.goodsId,params:{goods_id:this.goodsId,has_image:Number(e.length>0),content_length:a.length}})}}}},methods:{showEvaluationList(t){var{alias:e,kdtId:a}=this,o=Object(i.a)({},this.listParams,{showSummaryTag:!0,kdtId:a,alias:e});t&&t.tagCode&&(o.tagCode=t.tagCode),Object(s.a)().dmc.navigate("GoodsEvaluationList",o)}},ud:!0},r=a("9ZMt");e.default=r.default.component(d)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewDetail.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("uPzk",Object.assign({},require("~/v.js").modules,{uPzk:function(e,r,t){t.r(r);var a=t("882d"),i=t("KEq0"),s=t.n(i),d={props:{images:Array,disablePreview:{type:Boolean,default:!1}},computed:{formatedImages(){return this.images.map(e=>s()(e,"!300x0.jpg"))}},methods:{preview(e){if(this.disablePreview)this.$emit("click-on-disabled");else{var{index:r}=e.target.dataset;(r||0===r)&&Object(a.d)({current:+r,urls:this.images.map(e=>s()(e,"!730x0.jpg"))})}}},ud:!0},u=t("9ZMt");r.default=u.default.component(d)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewImgList.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Ger5",Object.assign({},require("~/v.js").modules,{Ger5:function(e,r,t){t.r(r);var n={name:"ReviewItemContent",props:{content:String,skuDesc:String,images:Array,disablePreview:{type:Boolean,default:!0}},ud:!0},a=t("9ZMt");r.default=a.default.component(n)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemContent.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0o4M",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"0o4M":function(e,r,t){t.r(r);var m=t("7NcC"),s=t("KEq0"),i=t.n(s),a={name:"review-item-header",mixins:[t("KrsW").b.externalClassesMixin(["custom-name-class"])],props:{item:Object,memberLabel:Number,rateSize:{type:String,default:"10px"},rateColor:{type:String,default:"var(--score, #ff5200)"},showDate:{type:Boolean,default:!1},themeTag:{type:Object,default:()=>({})}},data:()=>({svipIcon:i()(m.c,"small")}),computed:{score(){return this.item.score/20},member(){return this.item.userLevelModel},memberLevel(){return 0==+this.memberLabel&&this.member?i()(m.d[this.member.level]||"","small"):""},memberName(){return 1==+this.memberLabel&&this.member&&this.member.levelName||""},isSvipMember(){var e;return(null==(e=this.member)?void 0:e.levelGroup)===m.b.Svip}},ud:!0},l=t("9ZMt");r.default=l.default.component(a)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewItemHeader.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("NoNQ",Object.assign({},require("~/v.js").modules,{NoNQ:function(e,s,t){t.r(s);var a={name:"ReviewTags",mixins:[t("KrsW").b.externalClassesMixin(["custom-tags-class"])],props:{tags:Array,showCount:{type:Boolean,default:!1}},methods:{handleClick(e){this.$emit("click",e)}},ud:!0},r=t("9ZMt");s.default=r.default.component(a)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/components/ReviewTags.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("St4M",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{St4M:function(e,t,i){i.r(t);var a=i("Fcif"),s=i("9ZMt"),r=i("US/N"),o=i("BXdv"),u=i.n(o),n=i("7NcC"),d=i("YeA1"),l=[{name:"",bgClass:"",innerClass:""}],c={name:"goods-review-block",props:{placeholder:String},data(){var{alias:e="",kdtId:t=0,shopConfig:i={},goodsBaseInfo:a={},staticConfig:r={},memberActivity:o={},pageFeature:u={},umpActivityData:{currentActivity:n={}}={}}=s.default.getGlobal("GOODS_DATA")||{};return{alias:e,goodsId:a.id,kdtId:t,rate:0,shopConfig:i,review:{count:0,tags:[],reviews:[]},staticConfig:r,memberActivity:o,currentActivity:n,pageFeature:u,bigButtons:[],disabledBigButton:[],themeTag:{}}},computed:{showCustomerReviews(){return!(!this.shopConfig.showCustomerReviews||!this.alias)},goodsFavorableRate(){return this.shopConfig.goodsFavorableRate},listParams(){var e,t,i,a=!(null!=(e=this.disabledBigButton)&&e.length||null!=(t=this.currentActivity)&&t.isEnd),{type:s,subType:r}=this.currentActivity||{},o=Object.keys(this.memberActivity||{}).join(";"),u=r||s||"",n=u&&o?";":"",{showForbidBuyBtn:d}=this.pageFeature,l=null==(i=this.ctx.lambdas)?void 0:i.getAutoShowSkuParams(this.bigButtons,d),c=this.getGoodsQuery();return{canBuy:Number(a),activity:encodeURIComponent(""+u+n+o),popSku:Number(null==l?void 0:l.canAutoShow)||0,goodsId:this.goodsId,extra:JSON.stringify(c)}}},watch:{showCustomerReviews:{handler(e){e&&this.fetchReviewDetail(this.alias)},immediate:!0}},created(){var e=this;Object(d.b)(this,["alias","kdtId","shopConfig","staticConfig","memberActivity","currentActivity","bigButtons","disabledBigButton","pageFeature","themeTag"]),Object(d.b)(this,{goodsBaseInfo:e=>{this.goodsId=e.id}}),Object(d.e)(this,{getNavItemTop:function(t){return void 0===t&&(t={}),new Promise(i=>{e.createSelectorQuery().select("#js-nav-review").boundingClientRect().exec(e=>{var s=e[0]?e[0].top:0;i(Object(a.a)({},t,{goodsReviewBlock:s}))})})}})},methods:{getGoodsQuery(){var{activityId:e,activityType:t,type:i,umpAlias:a,umpType:s,ump_type:r,ump_alias:o}=this.$getPageQuery(),u={activityId:e,activityType:"helpcut"===i?n.a:i||t,ump_alias:a||o,ump_type:s||r};return Object.keys(u).reduce((e,t)=>(u[t]&&(e[t]=u[t]),e),{})},formatSummaryTags(e){var t=e.tagSummaryModels||[];return{count:e.evaluationTotalCount||0,tags:t.map(e=>{var t=l.find(t=>t.name===e.tagName),i="",s="tag-text__main";return t&&(i=""+t.bgClass,s+=" "+t.innerClass),Object(a.a)({},e,{bgClass:i,innerClass:s})})}},formatReviewData(e){void 0===e&&(e=[]);var t=[],i=!1;return e.slice(0,2).forEach((e,s)=>{var r,o,u=null==(r=e.evaluationModels)?void 0:r.find(e=>1===e.evaluationType);u&&(0===s&&(null==(o=u.picturesList)?void 0:o.length)>0&&(i=!0),s>=1&&i||t.push(Object(a.a)({},e,u)))}),t},fetchReviewDetail(e){Object(r.default)({path:"/wscgoods/tee-app/item/least-top-review-list.json",data:{alias:e,allowSummaryTag:!0,querySize:2},options:{useCdn:!0},withCredentials:!0}).then(e=>{var{reviewList:t=[],itemSummary:i={}}=e||{},s=this.formatSummaryTags(i);this.review=Object(a.a)({},s,{reviews:this.formatReviewData(t)});var{goodsFavorableRate:r}=this;if(r&&r.show&&i.highPraiseRate){var o=u()(100*i.highPraiseRate,2);if(o<+r.rate)return;this.rate=+o}})}},ud:!0};t.default=s.default.component(c)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-goods-review-block-local/rt/GoodsReview.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Moc2",Object.assign({},require("~/v.js").modules,{Moc2:function(e,o,r){r.r(o);var s={name:"share-guide",props:{show:{type:Boolean,default:!1}},methods:{onClose(){this.$emit("close")}},ud:!0},t=r("9ZMt");o.default=t.default.component(s)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/guide/index.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("UZ0f",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,{UZ0f:function(e,t,i){i.r(t);var s=i("Fcif"),a=i("9ZMt"),o=i("MLLI"),d=i("882d"),r=i("AGZf"),h=i("lgMb"),n=i("w2Y9"),g=i.n(n),c=i("FSSn"),l=i("Hb1V"),p={name:"PosterPop",props:{show:Boolean,kdtId:Number,offlineId:Number,rootKdtId:Number,alias:String,shareQuery:{type:Object,default:()=>({})},needAddVideoIcon:Boolean,isShareStyle:Boolean},data:()=>({isLoaded:!1,previewImg:void 0,statusBarHeight:Object(o.b)().statusBarHeight,posterHeight:void 0,skeletonHeight:void 0}),watch:{show(e){e&&this.doGetPoster()},alias(e,t){t&&e!==t&&(this.isLoaded=!1)}},methods:{closePop(){this.$emit("close")},getAppParams(e){var t=this.getPosterParams(),i="/pages/goods/detail/index",o="weapp"===a.default.getEnv()?"pages/common/blank-page/index":i,d=Object(s.a)({},t,{page:this.isShareStyle?Object(l.c)(i):i});t.activityId&&t.type&&(d.activityType="helpcut"===t.type?"helpCut":t.type),this.offlineId&&(d.offlineId=this.offlineId);var r=this.rootKdtId||this.kdtId,h=Object(s.a)({},d,{share_from:"poster",kdtId:String(r),guestKdtId:String(this.kdtId),dcPs:t.dc_ps});return Object(s.a)({},d,{retry:e,kdtId:r,alias:this.alias,page:this.isShareStyle?Object(l.c)(o):o,scene:encodeURIComponent(JSON.stringify(h)),isSupportHideUserInfo:!0,noAuction:!0,autoHeight:1,needAddVideoIcon:this.needAddVideoIcon?1:0})},getWebParams(e){var t=this.getPosterParams(),i=window.location.href,a=g.a.add(this.isShareStyle?Object(l.c)(i,this.alias):i,t),o=Object(s.a)({},t,{retry:e,alias:this.alias,kdtId:this.kdtId,url:encodeURIComponent(a),needAddVideoIcon:this.needAddVideoIcon?1:0});return this.offlineId&&(o.offlineId=this.offlineId),o},doGetPoster(e){(void 0===e&&(e=0),this.isLoaded)||("web"===a.default.getEnv()?Object(c.d)(this.getWebParams(e)):Object(c.b)(this.getAppParams(e))).then(e=>{this.previewImg=e.imgUrl,this.isLoaded=!0}).catch(t=>{0===e?setTimeout(()=>{this.doGetPoster(1)},1e3):(this.closePop(),Object(h.b)(t,{message:"海报生成失败，请稍后重试"}))})},getPosterParams(){var e=this.$getPageQuery(),t=this.toHumpObj(e);return Object(s.a)({},e,t,{share_from:"poster"},{kdtId:this.kdtId},this.shareQuery)},clickSaveImage(){"ant"!==a.default.getEnv()?a.default.$native.downloadFile({url:this.previewImg,success:e=>{this.saveImg(e.tempFilePath)},fail:e=>{Object(r.a)({message:"图片下载失败，请稍后重试",position:"bottom"})}}):this.saveImg(this.previewImg)},saveImg(e){Object(d.e)(e).then(()=>{Object(r.a)({message:"保存成功",position:"bottom"})})},toHump:e=>e.replace(/\_(\w)/g,function(e,t){return t.toUpperCase()}),toHumpObj(e){var t={};for(var i of Object.keys(e))t[this.toHump(i)]=e[i];return t},onPosterLoad(e){this.posterHeight||(this.posterHeight=this.getImageHeight(e.detail)),this.isLoaded=!0},onSkeletonLoad(e){this.skeletonHeight||(this.skeletonHeight=this.getImageHeight(e.detail))},getImageHeight(e){var{width:t=0,height:i=0}=void 0===e?{}:e;if(0!=+t){var{windowWidth:s}=Object(o.b)();return .64*("web"===a.default.getEnv()?Math.max(540,s):s)/t*i||void 0}}},ud:!0};t.default=a.default.component(p)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/components/poster-pop/index.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("3U/6",Object.assign({},require("~/v.js").modules,{"3U/6":function(t,e,i){i.r(e);var r=i("YeA1"),s={props:{item:Object},data:()=>({kdtId:0}),computed:{authTypeList(){return"poster"===this.item.type?["nicknameAndAvatar"]:[]}},created(){Object(r.b)(this,["kdtId"])},methods:{onItemClick(){this.$emit("item-click",this.item)}},ud:!0},d=i("9ZMt");e.default=d.default.component(s)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/ActionItem.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("23nl",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"23nl":function(t,e,s){s.r(e);var i=s("Fcif"),o=s("bzce"),a=s("YeA1"),n={props:{show:Boolean,opts:Object,platform:String,kdtId:Number},data:()=>({showComp:!1,actions:[],isAppSdk:!1}),computed:{headerOpts(){var{text:t=""}=this.opts;return Object(i.a)({},this.opts,{text:t||"立即分享给好友"})},actionsLen(){return this.actions.length},topActions(){return this.actionsLen>5?this.actions.slice(0,3):this.actions},bottomActions(){return this.actionsLen>5?this.actions.slice(0,this.actionsLen):[]}},watch:{show(t){t&&(this.showComp=!0)}},created(){this.getAppSdk()},methods:{onItemClick(t){this.$emit("share-item-click",t)},onClose(){this.$emit("close")},toLink(){var{link:t}=this.opts;t&&Object(a.a)().dmc.navigate(t.pageName,t.query)},getActions(){var t=o.a.map(t=>{var e={};return"native"===t.type&&o.b[this.platform]&&(e=Object(i.a)({},o.b[this.platform])),Object(i.a)({},t,e)});"ttapp"===this.platform&&(t=t.filter(t=>"poster"!==t.type)),this.ctx.process.invokePipe("setShareActions",t).then(t=>{this.actions=t})},getAppSdk(){var t,e;((null==(t=this.ctx)||null==(e=t.lambdas)?void 0:e.getAuthType)||Promise.resolve.bind(Promise))().then(t=>{"appsdk"===t&&(this.isAppSdk=!0),this.getActions()}).catch(()=>{this.getActions()})}},ud:!0},r=s("9ZMt");e.default=r.default.component(n)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/SharePop.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("TUHH",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{TUHH:function(e,t,s){s.r(t);var i=s("Fcif"),a=s("Q56H"),o=s("AGZf"),r=s("mztD"),h=s("lgMb"),d=s("FSSn"),p=s("w2Y9"),c=s.n(p),n=s("mQXz"),l=s.n(n),g=s("YeA1"),u=s("9ZMt"),y=s("ONqW"),f=s("NHEX"),m=s.n(f),v=s("Hb1V"),I=s("fSjc"),S=s("XKO5"),b=s("c2Og"),O={props:{reset:Boolean},data:()=>({kdtId:0,offlineId:0,showPoster:!1,sharePopup:!1,showGuide:!1,shareQuery:{is_share:1,shopAutoEnter:1},popOpts:{},isShareStyle:!1,hasVideo:!1}),logicData:()=>({goods:{},shopMetaInfo:{},goodsPriceInfo:{},env:{},shopConfig:{},shareGoodsId:0,isAppSdk:!1}),computed:{alias(){return this.goods.alias},rootKdtId(){return this.shopMetaInfo.rootKdtId},platform(){return this.env.platform},needAddVideoIcon(){return this.isShareStyle&&this.hasVideo}},watch:{goods(e,t){t.alias&&e.alias!==t.alias&&(this.copyText=""),this.setIsVideo(),this.setGoodsShareData()},shopConfig(){this.isShareStyle=1===this.shopConfig.goodsSharePageStyle},kdtId(){this.setGoodsShareData()},offlineId(){this.offlineId&&(this.shareQuery.oid=this.offlineId,this.setGoodsShareData())},goodsPriceInfo(e){Object(v.a)({goods:this.goods,price:e.price,shareData:this.ctx.data.shareData,platform:this.env.platform})},showPoster(e){this.toggleBodyLocked(e)}},created(){var e=this.ctx.logger.getLogParams();this.shareQuery.dc_ps=m()(e,"context.dc_ps",""),this.shareQuery.from_uuid=m()(e,"user.uuid",""),this.ctx.env.getQueryAsync().then(e=>{var t="";try{var s=getApp(),{yzUserId:i}=s.getToken()||{};t=i}catch(e){processLog.push(("getUserIdErr "+e).slice(0,100))}null!=e&&e.from_params&&t&&(this.shareQuery.guide_second_sharer_id=t)}),this.initListener()},destroyed(){},methods:{initListener(){Object(g.b)(this,["kdtId","goods","offlineId","shopMetaInfo","goodsPriceInfo","env","shopConfig"]),Object(g.b)(this,{seActivity:e=>this.initShareBenefit(e),shopConfig:e=>{this.isShareStyle=1===e.goodsSharePageStyle}}),Object(g.d)(this,{"share:item":e=>{"poster"===e&&(this.showPoster=!0)},"share:show":()=>{this.sharePopup=!0,this.setCopyText()},"share:query":e=>{this.shareQuery=Object(i.a)({},this.shareQuery,e),this.setGoodsShareData()},"share:setPageShareParams":e=>{this.setCloudPageShareParams(e)},"share:pop":e=>{this.popOpts=e},"share:optionMenu":e=>{},goodsSetupInit:e=>{this.onGoodsInit(e)}})},setIsVideo(){this.goods.video&&this.goods.video.videoUrl||this.goods.explainVideo&&this.goods.explainVideo.videoUrl?this.hasVideo=!0:this.hasVideo=!1},onItemClick(e){return"native"===e.type?(Object(y.a)().log({et:"click",ei:"goods_sharefriend",en:"点击分享给好友",si:""}),void this.onClose()):"copy"===e.type?(Object(y.a)().log({et:"click",ei:"share",en:"复制链接"}),this.doCopyText()):void("poster"===e.type&&(Object(y.a)().log({et:"click",ei:"goods_photo",en:"点击生成海报"}),this.showPoster=!0,this.onClose()))},onClose(){this.ctx.event.emit("share:close"),this.sharePopup=!1},onClosePoster(){this.showPoster=!1},setCloudPageShareParams(e){void 0===e&&(e={});var t=Object(i.a)({},this.ctx.data.shareData||{},e,{path:e.url});this.setWeappShareInfo(t)},setGoodsShareData(){var{title:e,subTitle:t,picture:s="",alias:a,pictureWithVideoIcon:o}=this.goods,{path:r}=this.goods;if(this.kdtId&&e&&a){var h;r||(r=this.getSharePath()),h={title:e,desc:t,path:c.a.add(this.isShareStyle?Object(v.c)(r):r,this.shareQuery),imageUrl:o||s};var d=Object(i.a)({},c.a.getAll(h.path),this.shareQuery,{alias:a,kdtId:this.kdtId,offlineId:this.offlineId,videoIconPicture:o||""});this.setWeappShareInfo(h),this.fetchShareCard(d)}},getWeappShareCard(e){return Object(v.d)(e,this.params,v.b)?new Promise(e=>{e(this.weappCardResult)}):(this.params=e,Object(d.c)(e))},setWeappShareInfo(e){this.ctx.data.shareData=e,this.ctx.process.invokePipe("setShareInfo",e).then(e=>{e.path=c.a.remove(e.path,"oid"),this.ctx.data.shareData=e})},fetchShareCard(e){var{title:t,subTitle:s,picture:a,id:o}=this.goods,{path:h}=this.goods;this.getWeappShareCard(e).then(d=>{if(d){var{shareTitle:p,alg:n="",imgUrl:l,share_from:g="",cardImage:u}=d;this.params=e,this.weappCardResult=d;var y=l,f={};try{({imageUrl:y,cardImageQuery:f}=this.getShareImage(l,a,o,u))}catch(e){var m;null==(m=this.ctx.hummer)||m.capture("小程序分享卡片图解析异常",e)}h||(h=this.getSharePath());var I={title:p||t,desc:s,imageUrl:Object(r.a)(y,"!large.png",{toWebp:!1})||a,path:c.a.add(this.isShareStyle?Object(v.c)(h):h,Object(i.a)({},this.shareQuery,f,{alg:n,share_from:g}))};this.setWeappShareInfo(I)}})},onGoodsInit(e){var t,s,i=null==e||null==(t=e.goodsData)||null==(s=t.goods)?void 0:s.id;this.logWeappGoodsLoad(i)},logWeappGoodsLoad(e){this.ctx.env.getQueryAsync().then(t=>{Object(y.a)().log({et:"click",ei:"goods_share_click_load",en:"商品详情分享点击加载",pt:"g",pi:e,params:Object(i.a)({},Object(S.a)(t),{goods_id:e})})})},getShareImage:(e,t,s,i)=>({imageUrl:Object(I.b)(e,t,s,i),cardImageQuery:Object(I.a)(i)}),doCopyText(){var{copyText:e}=this;if(e)return this.setCopyTextToClip();this.setCopyText().then(()=>{this.setCopyTextToClip()}).catch(e=>{Object(h.b)(e,{message:" 链接获取失败，请稍后重试"})})},setCopyText(){return new Promise((e,t)=>{if(this.copyText)return e();if(this.isRequesting)return t();this.isRequesting=!0;var{activityId:s,activityType:a,type:o,umpAlias:r,umpType:h,sl:p,ump_type:c,ump_alias:n}=this.$getPageQuery(),{title:l,alias:g,id:u}=this.goods,y=Object(i.a)({alias:g,goodsId:u,type:this.isShareStyle?"share_goods":"new_goods",activityId:s,activityType:(()=>{if("helpcut"===o)return"helpCut";var e=o||a;return["share_goods","new_goods"].includes(e)?"":e})(),ump_alias:r||n,ump_type:h||c,sl:p},this.shareQuery),f=Object.keys(y).reduce((e,t)=>(y[t]&&(e[t]=y[t]),e),{});return Object(d.a)(f).then(t=>(this.copyText="【"+l+"】"+(null==t?void 0:t.shortLink),this.isRequesting=!1,e())).catch(e=>(this.isRequesting=!1,t(e)))})},setCopyTextToClip(){Object(a.b)(this.copyText).then(()=>{this.onClose()}).catch(()=>{Object(o.a)({message:"复制失败",position:"bottom"})})},onCloseGuide(){this.showGuide=!1},toggleBodyLocked(e){this.ctx.event.emit("page-container:scrollLocked",e)},initShareBenefit(e){if(e){var{activityAlias:t}=e;Object(b.a)({activityAlias:t,kdtId:this.kdtId}).then(e=>{var{alias:t}=e;this.shareQuery=Object(i.a)({},this.shareQuery,{shareTag:t}),this.setGoodsShareData()}),this.ctx.lambdas.hasLogin().then(t=>{this.popOpts=Object(b.b)({seActivity:e,hasLogin:t,kdtId:this.kdtId,alias:this.alias})})}},getSharePath(){var e=this.$getPageQuery(),t="/"+this.$getPageRoute();return c.a.add(t,l()(e,["access_token","app_id","prefetchKey"]))}},ud:!0};t.default=u.default.component(O)},XKO5:function(e,t,s){function i(e){return /^\d+$/.test(""+e)}function a(e){var t,{share_from:s,card_type:a,img_ps:o}=e||{},[r,h]=(t=decodeURIComponent(o||""))&&"string"==typeof t?t.split("|").map(e=>e.split(",").filter(e=>i(e)).map(e=>+e)):[];return{share_from:s,card_type:i(a)?+a:void 0,img_process_types:r,img_process_sub_types:h}}s.d(t,"b",function(){return i}),s.d(t,"a",function(){return a})}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-share-block-local/rt/Widget.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("mWKu",Object.assign({},require("~/v.js").modules,{mWKu:function(e,t,o){o.r(t);var s={props:{benefitDesc:Object},data:()=>({showPop:!1}),methods:{togglePop(){this.showPop=!this.showPop}},ud:!0},r=o("9ZMt");t.default=r.default.component(s)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/benefit-content/index.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("nnbQ",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{nnbQ:function(t,e,s){s.r(e);var i=s("9ZMt"),r=s("noo5"),o=s("YeA1"),d={props:{multistore:Object,retail:Object,shopConfig:Object,kdtId:Number,physicalStores:Object},computed:{shopAddress(){var{id:t,address:e,asyncGetLocationFinished:s}=this.multistore||{},{distance:i,hideStore:o}=this.multistore,d="";return o||!t?"":(i&&s&&(d=Object(r.formatDistance)(i)),e&&(d+=" "+e),d)},multiStoreName(){return this.multistore.id&&!this.retail.address?"其他分店":"线下门店"},showMultiStoreInfo(){var{shopConfig:{hasPhysicalStore:t},multistore:{id:e,openMultiStoreSwitch:s,hideStore:i},physicalStores:r}=this;return!((null==r?void 0:r.shopCount)>0)&&(e?!i&&s:t)}},methods:{gotoPage(){var{id:t}=this.multistore,e=this.retail.addrNess,s=t&&!e?"MultistoreIndex":"PhysicalStoreIndex";Object(o.a)().dmc.navigate(s,{kdt_id:this.kdtId})}},ud:!0};e.default=i.default.component(d)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/multi-store-info/index.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("csAp",Object.assign({},require("~/v.js").modules,{csAp:function(e,o,s){s.r(o);var t={name:"OldShopPop",props:{show:Boolean,shopInfo:Object,shopConfig:Object,multistore:Object,oldShopDesc:Object},computed:{oldShopYears(){return this.shopConfig.shopOperateDurationYears||0},badgeClass(){return"osp__header-badge--"+this.oldShopYears}},methods:{handleCloseModal(){this.$emit("close")}},ud:!0},r=s("9ZMt");o.default=r.default.component(t)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/old-shop-pop/index.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("gTAd",Object.assign({},require("~/v.js").modules,{gTAd:function(e,t,o){o.r(t);var c=o("ONqW"),l=o("YeA1"),i={props:{shopMpInfo:Object,multistore:Object,kdtId:Number,isIconInBottom:{type:Boolean,default:!1},spm:{type:String,default:""},showIm:{type:Boolean,default:!1}},computed:{},methods:{followShop(){Object(c.a)().log({et:"click",ei:"seller_follow",en:"点击关注店铺"}),this.$emit("follow-shop")},clickContact(){Object(c.a)().log({et:"click",ei:"click_contact",en:"点击客服",pt:"g"})},clickShopBtn(){Object(c.a)().log({et:"click",ei:"seller_enter",en:"点击进店逛逛"});Object(l.a)().dmc.switchTab("Home",{})}},ud:!0},n=o("9ZMt");t.default=n.default.component(i)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/operate-btn/index.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("BJ1B",Object.assign({},require("~/v.js").modules,{BJ1B:function(e,o,t){t.r(o);var i=t("ONqW"),l=t("YeA1"),s={props:{shopInfo:{type:Object,default:()=>({})},shopConfig:Object,multistore:Object,customStyle:String,showOldShopBadge:Boolean,themeVars:String},computed:{shopName(){var e=this.shopInfo.name,{name:o,hideStore:t}=this.multistore;return t?e:o||e}},methods:{gotoShop(){Object(l.a)().dmc.switchTab("Home",{})},gotoShopInfo(){Object(l.a)().dmc.navigate("ShopInfo",{kdt_id:this.shopInfo.kdtId})},followShop(){Object(i.a)().log({et:"click",ei:"seller_follow",en:"点击关注店铺"}),this.$emit("follow-shop")},clickShopLogo(){Object(i.a)().log({et:"click",ei:"seller_pic",en:"点击店铺头像"}),this.gotoShop()},clickShopBtn(){Object(i.a)().log({et:"click",ei:"seller_enter",en:"点击进店逛逛"}),this.gotoShop()}},ud:!0},c=t("9ZMt");o.default=c.default.component(s)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/components/shop-base-info/index.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("WFKb",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{WFKb:function(o,e,t){t.r(e);var i=t("YeA1"),s=t("ONqW"),a=t("KEq0"),h=t.n(a),p=t("9ZMt"),r=t("2wjL"),n=t("zGtj"),l={props:{placeholder:String,cloudConfig:{type:Object,default:()=>({})}},data(){var{theme:o="",themeCSS:e="",pageStyleCSS:t="",alias:i="",shopMpInfo:s={},goodsBaseInfo:a={},goodsPriceInfo:h={},shopConfig:r={},multistore:n={},openAppConfig:l={},physicalStores:g={},staticConfig:d={},retail:c={}}=p.default.getGlobal("GOODS_DATA")||{};return{goodsBaseInfo:a,goodsPriceInfo:h,shopConfig:r,multistore:n,theme:o,themeCSS:e,pageStyleCSS:t,shopMpInfo:s,retail:c,openAppConfig:l,alias:i,physicalStores:g,staticConfig:d,showOldShopPop:!1,spm:"",showShopBrandTag:!1,showShopOfficialTag:!1,showOldShopBadge:!1}},logicData(){var{shopBaseInfo:o={}}=p.default.getGlobal("GOODS_DATA")||{};return{shopBaseInfo:o}},computed:{shopBgStyle(){return this.cloudConfig.shopBgColor?"background: "+this.cloudConfig.shopBgColor:""},existsTags(){return this.showOldShopBadge||this.showShopBrandTag||this.showShopOfficialTag},themeVars(){return this.themeCSS+this.pageStyleCSS},hideBlock(){var o,e,t;return!(null==(o=this.openAppConfig)||null==(e=o.appConfig)||!e.hide_shop_link)||!(null!=(t=this.goodsBaseInfo)&&t.showGoodsShopSign)},showPublicBenefit(){return!!Number(this.shopConfig.publicWelfareShopSwitch)},shopInfo(){var{shopBaseInfo:o}=this;return{name:o.name,kdtId:o.kdtId,logo:o.logo}},oldShopImage(){var{shopOperateDurationYears:o=0}=this.shopConfig;o&&o>=20&&(o=20);var e=this.staticConfig.YEAR_TAG;if(!e)return{src:"",width:0};var t=e[o];return{src:t?h()(t.src,"!300x0.jpg"):"",width:t?t.width:0}},actHaiGouIcon(){var{actHaiGouIcon:o}=this.shopConfig,e=Number(o),t=this.staticConfig.ACTHAI_GOU_ICON;return t&&e?h()(t[e],"!100x0.jpg"):""},publicBenefitStyle(){return this.showPublicBenefit?"padding: 12px 0 12px 12px;border-radius: 7px;background: #fff;box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.03);":""},imConfig(){var{kdtId:o,name:e}=this.shopInfo||{},{pictures:t=[],alias:i,title:s,path:a}=this.goodsBaseInfo||{},{price:h}=this.goodsPriceInfo||{},p=t.map(o=>o.url).slice(0,3),n={kdt_id:o,source:"goods",endpoint:"h5",detail:JSON.stringify({name:s,alias:i,price:h,imgs:p}),shopName:e,price:h};n.endpoint="mmp";var l=r.a.add(a,{imFrom:"GOODS",alias:i,price:h});return{sourceParam:JSON.stringify(n),title:s,picture:p[0],path:l,showIm:this.isWxvideoFastBuy}}},watch:{showPublicBenefit(o){o&&Object(s.a)().log({et:"view",ei:"view_public_benefit",en:"有赞公益曝光"})}},created(){var o;this.spm=null==(o=this.ctx.logger)?void 0:o.getSpm(),Object(i.e)(this,{toggleOldShop:this.toggleOldShop}),Object(i.b)(this,["goodsBaseInfo","goodsPriceInfo","shopBaseInfo","multistore","theme","themeCSS","pageStyleCSS","shopMpInfo","retail","alias","physicalStores","staticConfig","isWxvideoFastBuy","openAppConfig"]),Object(i.b)(this,{shopConfig:o=>{this.shopConfig=o;var{brandCertType:e=0,principalCertType:t=0,shopOperateDurationTagSwitch:i=0,shopOperateDurationYears:s=0}=this.shopConfig,{FLAGSHIP:a,EXCLUSIVE:h,BOUTIQUE:p,SHOPPING:r,CHAIN:l}=n.a;this.showShopOfficialTag=2===t||5===t,this.showOldShopBadge=s>0&&1==+i,this.showShopBrandTag=-1!==[a,h,p,r,l].indexOf(e),this.ctx.cloud.emit("onShopTagsChange",{showShopOfficialTag:this.showShopOfficialTag,showOldShopBadge:this.showOldShopBadge,showShopBrandTag:this.showShopBrandTag,shopOperateDurationYears:s})}})},methods:{followShop(){this.ctx.event.emit("follow:show")},toggleOldShop(){this.showOldShopPop=!this.showOldShopPop},onContactBack(o){null!=o&&o.path&&Object(i.a)().dmc.navigate(r.a.add(o.path,null==o?void 0:o.query))}},ud:!0};e.default=p.default.component(l)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/rt/Widget.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("Bnfa",Object.assign({},require("~/v.js").modules,{Bnfa:function(o,a,e){e.r(a);var t=e("YeA1"),n={name:"ShopTags",props:{showShopBrandTag:Boolean,showShopOfficialTag:Boolean,kdtId:String},computed:{},methods:{gotoShopInfo(){Object(t.a)().dmc.navigate("ShopInfo",{kdt_id:this.kdtId})}},ud:!0},d=e("9ZMt");a.default=d.default.component(n)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-shop-block-local/widgets/shop-tags/rt/index.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("VRaI",Object.assign({},require("~/v.js").modules,{VRaI:function(e,r,a){a.r(r);var t=a("9ZMt");r.default=t.default.component({name:"TradeRecordsHeader",ud:!0})}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopHeader.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("b3Pu",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{b3Pu:function(t,i,s){s.r(i);s("AGZf");var e=s("dLlk"),o={name:"TradeRecordsList",props:{goodsId:Number,rootKdtId:Number},data:()=>({list:[],pageNo:0,loading:!1,finished:!1,error:!1}),watch:{loading:"checkList",finished:"checkList"},mounted(){setTimeout(()=>{this.getList()},300)},methods:{getList(t){var{pageNo:i=this.pageNo+1}=void 0===t?{}:t;this.goodsId?this.loading||(this.loading=!0,Object(e.a)(this.goodsId,this.rootKdtId,i).then(t=>{var{list:s=[],hasNext:e=!1}=t||{};this.list=this.list.concat(s),this.pageNo=i,this.finished=!e,this.loading=!1}).catch(t=>{this.error=!0,this.loading=!1})):this.finished=!0},checkList(){this.$nextTick(()=>{var t;null==(t=this.$refs.list)||null==t.check||t.check()})}},ud:!0},d=s("9ZMt");i.default=d.default.component(o)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/PopList.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("FgU7",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{FgU7:function(e,t,a){a.r(t);var r=a("KEq0"),i=a.n(r),s=a("gycV"),n=a("q29p"),u=a.n(n),m=i()("public_files/08d3d75bf4079a955f673d5f6aabab65.png","small"),o={name:"TradeRecordsItem",inheritAttrs:!1,externalClasses:["custom-class"],props:{buyerName:String,avatar:{type:String,default:m},num:{type:Number,default:0},payTime:Number,hairline:{type:Boolean,default:!1},showBuyBtn:{type:Boolean,default:!1},position:{type:Array,default:()=>[]},buyBtnText:String,showSwipe:{type:Boolean,default:!1}},computed:{relativePayTime(){var e=Object(s.a)(this.payTime);return this.showSwipe?this.formatPayTime(e,this.payTime):e},avatarUrl(){return i()(this.avatar,"small")},lastStyle(){return this.showBuyBtn?"margin-right: 12px;":""},recordsPayTime(){var e=Object(s.a)(this.payTime);return this.formatPayTime(e,this.payTime)}},methods:{palceOrder(){this.$emit("touchMainBtn",this.position)},formatPayTime:(e,t)=>/\d{1,2}:\d{1,2}:\d{1,2}$/.test(e)?u()(t,"MM月DD日"):e},ud:!0},l=a("9ZMt");t.default=l.default.component(o)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsItem.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("ud+V",Object.assign({},require("~/v.js").modules,{"ud+V":function(e,o,t){t.r(o);var s=t("ONqW"),r={name:"TradeRecordsPop",props:{show:{type:Boolean,default:!1},shopBaseInfo:{type:Object,default:()=>({})},goodsBaseInfo:{type:Object,default:()=>({})}},watch:{show(e){var o;e&&(null==(o=this.logger)||o.log({en:"成交记录模块-弹窗-曝光",ei:"trade_records_pop_view",et:"view",pt:"g",params:{goodsId:this.goodsBaseInfo.id}}))}},created(){this.logger=Object(s.a)()},methods:{onClose(){this.$emit("close",!1)}},ud:!0},a=t("9ZMt");o.default=a.default.component(r)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/components/TradeRecordsPop.js");
 		__wxRoute = 'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.js';	define("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";var r=require("~/r");r("0bAs",Object.assign({},require("../../../c.js").modules,require("~/v.js").modules,{"0bAs":function(t,e,i){i.r(e);var s=i("YeA1"),o=i("ONqW"),r=i("dLlk"),n=i("tS13"),h=0,l=1,a="points",c={name:"TradeRecordsBlock",data:()=>({showPop:!1,shopBaseInfo:{},goodsBaseInfo:{},shopConfig:{},featureSwitch:{},originRecords:[],totalCount:0,buyBtnText:"",recordsBuyButton:[],currentActivity:{},orderBuyBtn:{},initHeight:75,swipeList:[],isRecordsPageVisible:!0,isRecordsBlockInView:!0,showSwipe:!0,themeCSS:"",pageStyleCSS:""}),logicData:()=>({hasLogBuyView:!1}),computed:{isConfigOpen(){var{showBuyRecord:t,goodsDetailBuyRecord:e=null}=this.shopConfig,i=t?[h,l]:[];if(e)try{i=JSON.parse(e)||i}catch(t){}return i.indexOf(h)>-1},isReachCount(){var t=this.shopConfig.goodsDetailBuyRecordMin;return t&&this.totalCount>=t},showBlock(){return this.isConfigOpen&&this.isReachCount},itemId(){var t;return null==(t=this.goodsBaseInfo)?void 0:t.id},isPageReady(){return!!(this.showBlock&&this.tradeRecords.length&&this.isShowSwipe)},isShowSwipe(){var{type:t=""}=this.currentActivity,e=!["ladderGroupOn","groupOn","tuan","luckyDrawGroup","inSourcingFission"].includes(t);return this.showBlock&&e},showBuyBtn(){var{orderBuyBtn:t}=this;if(t.disabled)return!1;var{name:e="",activityName:i=""}=t;return["homepage","soldout-reminder","wait-sold-eminder","not-display","soldout","limit-buy"].indexOf(e)<0&&["presentExchange","limitedSeckill"].indexOf(i)<0},isBlockVisible(){return this.isRecordsBlockInView&&this.isRecordsPageVisible},height(){return 1===this.tradeRecords.length?35:this.initHeight},tradeRecords(){return this.isShowSwipe?this.originRecords:this.originRecords.slice(0,3)},themeVars(){return this.themeCSS+this.pageStyleCSS}},watch:{showBlock(t){var e;(this.ctx.event.emit("trade-records-block:show",t),t)&&(null==(e=this.logger)||e.log({en:"成交记录模块-曝光",ei:"trade_records_block_view",et:"view",pt:"g",params:{goodsId:this.itemId}}))},isPageReady(t){t&&(this.$nextTick(()=>{this.bindObserver()}),this.showBuyBtn&&this.isBlockVisible&&this.logBuyBtnView(),this.isShowSwipe&&this.isBlockVisible&&this.logTradeRecordsView())}},created(){this.logger=Object(o.a)(),Object(s.b)(this,["shopConfig","goodsBaseInfo","shopBaseInfo","featureSwitch","currentActivity","themeCSS","pageStyleCSS"]),Object(s.b)(this,{recordsBuyButton:t=>{var e=t.filter(t=>t.activityName===a&&t.btnActive===n.a.OPEN_SKU).pop();e||(e=t.map(t=>t).pop());var{name:i="",skuScene:s=""}=e||{};this.buyBtnText="add-cart"===i&&s===n.b.ADD_CART?"去加购":"去下单",this.orderBuyBtn=e}})},mounted(){this.fetchData()},destroyed(){this.unbindObserver()},methods:{togglePop(){this.showPop=!this.showPop,this.lockPageScroll(this.showPop)},fetchData(){var t,e=this;this.itemId&&Object(r.a)(this.itemId,null==(t=this.shopBaseInfo)?void 0:t.rootKdtId).then(function(t){void 0===t&&(t={}),e.totalCount=t.totalItems||0,e.originRecords=t.list||[],e.swipeList=e.setTwoDimensionalArray(t.list,2)})},lockPageScroll(t){this.ctx.event.emit("page-container:scrollLocked",t)},clickButton(t){var{orderBuyBtn:e}=this;this.ctx.event.emit("records-sku:show",e),this.logBuyBtnClick(t)},bindObserver(){this.unbindObserver();this.$_blockObserver=this.createIntersectionObserver({thresholds:[0,.5,1]}),this.$_blockObserver.relativeToViewport().observe("#js-trade-records",t=>{this.isRecordsBlockInView=t.intersectionRatio>=.5})},unbindObserver(){var t;null==(t=this.$_blockObserver)||t.disconnect(),this.$_blockObserver=null},onChange(){this.showBuyBtn&&this.logBuyBtnView()},setTwoDimensionalArray(t,e){var i=t[0];t.length>1&&t.length%2!=0&&t.push(i);for(var s=[],o=0;o<t.length;o+=e)s.push(t.slice(o,o+e));return s},logTradeRecordsView(){var t;null==(t=this.logger)||t.log({et:"view",ei:"view_shop_list",en:"新购买记录曝光",pt:"g",params:{goodsId:this.itemId,count:this.totalCount.toString(),component:"shop_list"}})},logBuyBtnView(){var t;this.hasLogBuyView||(null==(t=this.logger)||t.log({et:"view",ei:"view_goto_buy",en:"去下单曝光",params:{count:this.totalCount.toString(),goodsId:this.itemId,list_count:this.tradeRecords.length,component:"shop_list"}}),this.hasLogBuyView=!0)},logBuyBtnClick(t){var e,i;null==(e=this.logger)||e.log({en:"去下单点击",ei:"click_goto_buy",et:"click",pt:"g",params:{count:null==(i=this.totalCount)?void 0:i.toString(),goodsId:this.itemId,list_count:this.tradeRecords.length,position:t,component:"shop_list"}})}},ud:!0},d=i("9ZMt");e.default=d.default.component(c)}})); 
 			}); 	require("packages/goods-core/rt/ext-tee-wsc-goods-trade-records-block-local/rt/Main.js");
 		__wxRoute = 'packages/goods-core/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'packages/goods-core/index.js';	define("packages/goods-core/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
Page({}) 
 			}); 	require("packages/goods-core/index.js");
 	